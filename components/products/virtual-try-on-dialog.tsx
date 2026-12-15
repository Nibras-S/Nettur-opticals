"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, CameraOff, X } from "lucide-react";

type FaceMeshInstance = {
  setOptions: (options: Record<string, unknown>) => void;
  onResults: (callback: (results: FaceMeshResults) => void) => void;
  send: (input: { image: HTMLVideoElement }) => Promise<void>;
  close: () => void;
};

type FaceMeshResults = {
  multiFaceLandmarks?: Array<Array<{ x: number; y: number }>>;
};

const FACE_MESH_CDN = "https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@0.4.1633559619/";

declare global {
  interface Window {
    FaceMesh?: new (options: {
      locateFile: (file: string) => string;
    }) => FaceMeshInstance;
    __netturFaceMeshScript?: Promise<void>;
  }
}

function loadFaceMesh(): Promise<void> {
  if (window.FaceMesh) return Promise.resolve();
  if (window.__netturFaceMeshScript) return window.__netturFaceMeshScript;

  const pendingScript = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `${FACE_MESH_CDN}face_mesh.js`;
    script.async = true;
    script.onload = () => (window.FaceMesh ? resolve() : reject(new Error("Face tracker did not load.")));
    script.onerror = () => reject(new Error("Face tracker could not be downloaded."));
    document.head.appendChild(script);
  });
  window.__netturFaceMeshScript = pendingScript;

  return pendingScript.catch((error: unknown) => {
    window.__netturFaceMeshScript = undefined;
    throw error;
  });
}

type Props = {
  open: boolean;
  title: string;
  image: string;
  choices: Array<{ index: number; name: string; image: string }>;
  selectedIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
};

export default function VirtualTryOnDialog({
  open,
  title,
  image,
  choices,
  selectedIndex,
  onSelect,
  onClose,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const trackerRef = useRef<FaceMeshInstance | null>(null);
  const animationRef = useRef<number | null>(null);
  const inFlightRef = useRef(false);
  const lastVideoTimeRef = useRef(-1);
  const smoothedRef = useRef<{ x: number; y: number; width: number; angle: number } | null>(null);
  const frameRef = useRef<HTMLImageElement | null>(null);
  const openRef = useRef(open);
  const onCloseRef = useRef(onClose);
  openRef.current = open;
  onCloseRef.current = onClose;
  const [status, setStatus] = useState<"idle" | "starting" | "running" | "error">("idle");
  const [hint, setHint] = useState("Your camera stays on this device. The preview is for style only.");
  const [cameraFacing, setCameraFacing] = useState<"user" | "environment">("user");

  useEffect(() => {
    const frame = new Image();
    frame.src = image;
    frame.onload = () => {
      frameRef.current = frame;
    };
    return () => {
      frameRef.current = null;
    };
  }, [image]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    return () => {
      if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
      trackerRef.current?.close();
      trackerRef.current = null;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      inFlightRef.current = false;
      const video = videoRef.current;
      if (video) video.srcObject = null;
      const canvas = canvasRef.current;
      if (canvas) canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
      smoothedRef.current = null;
      setStatus("idle");
    };
  }, [open]);

  const startCamera = async (facing: "user" | "environment" = cameraFacing) => {
    setStatus("starting");
    setHint("Starting camera and loading face tracking…");

    if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
    animationRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    trackerRef.current?.close();
    trackerRef.current = null;
    inFlightRef.current = false;
    if (videoRef.current) videoRef.current.srcObject = null;
    const canvas = canvasRef.current;
    if (canvas) canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Camera access requires a supported browser and a secure HTTPS connection.");
      }

      await loadFaceMesh();
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: facing }, width: { ideal: 960 }, height: { ideal: 720 } },
      });

      if (!openRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      const FaceMeshConstructor = window.FaceMesh;
      if (!FaceMeshConstructor || !videoRef.current || !canvasRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        throw new Error("This browser could not start the face tracker.");
      }

      streamRef.current = stream;
      setCameraFacing(facing);
      const video = videoRef.current;
      video.srcObject = stream;
      await video.play();
      if (!openRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        video.srcObject = null;
        return;
      }

      const tracker = new FaceMeshConstructor({
        locateFile: (file) => `${FACE_MESH_CDN}${file}`,
      });
      tracker.setOptions({
        maxNumFaces: 1,
        refineLandmarks: true,
        minDetectionConfidence: 0.65,
        minTrackingConfidence: 0.65,
      });
      tracker.onResults((results) => {
        const canvas = canvasRef.current;
        const currentVideo = videoRef.current;
        if (!canvas || !currentVideo) return;

        const width = currentVideo.videoWidth;
        const height = currentVideo.videoHeight;
        if (!width || !height) return;
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }

        const context = canvas.getContext("2d");
        if (!context) return;
        context.clearRect(0, 0, width, height);

        const landmarks = results.multiFaceLandmarks?.[0];
        const left = landmarks?.[33];
        const right = landmarks?.[263];
        const frame = frameRef.current;
        if (!left || !right || !frame?.complete || !frame.naturalWidth) {
          smoothedRef.current = null;
          setHint("Center your face in the camera to see the frame preview.");
          return;
        }

        const leftX = left.x * width;
        const leftY = left.y * height;
        const rightX = right.x * width;
        const rightY = right.y * height;
        const eyeDistance = Math.hypot(rightX - leftX, rightY - leftY);
        const target = {
          x: (leftX + rightX) / 2,
          y: (leftY + rightY) / 2,
          width: eyeDistance * 2.05,
          angle: Math.atan2(rightY - leftY, rightX - leftX),
        };
        const previous = smoothedRef.current;
        const smoothing = 0.38;
        const current = previous
          ? {
              x: previous.x + (target.x - previous.x) * smoothing,
              y: previous.y + (target.y - previous.y) * smoothing,
              width: previous.width + (target.width - previous.width) * smoothing,
              angle: previous.angle + (target.angle - previous.angle) * smoothing,
            }
          : target;
        smoothedRef.current = current;

        const frameHeight = current.width * (frame.naturalHeight / frame.naturalWidth);
        context.save();
        context.translate(current.x, current.y - frameHeight * 0.05);
        context.rotate(current.angle);
        context.drawImage(frame, -current.width / 2, -frameHeight / 2, current.width, frameHeight);
        context.restore();
        setHint("Move your head gently to preview the frame. This is a style preview, not a fit measurement.");
      });
      trackerRef.current = tracker;
      inFlightRef.current = false;
      lastVideoTimeRef.current = -1;
      setStatus("running");
      setHint("Center your face in the camera to see the frame preview.");

      const render = async () => {
        const currentVideo = videoRef.current;
        const currentTracker = trackerRef.current;
        if (!currentVideo || !currentTracker || !streamRef.current) return;
        if (
          currentVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
          currentVideo.currentTime !== lastVideoTimeRef.current &&
          !inFlightRef.current
        ) {
          lastVideoTimeRef.current = currentVideo.currentTime;
          inFlightRef.current = true;
          try {
            await currentTracker.send({ image: currentVideo });
          } catch {
            setHint("Face tracking paused. Try closing and reopening the camera.");
          } finally {
            inFlightRef.current = false;
          }
        }
        if (streamRef.current) animationRef.current = requestAnimationFrame(render);
      };
      animationRef.current = requestAnimationFrame(render);
    } catch (error) {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      trackerRef.current?.close();
      trackerRef.current = null;
      setStatus("error");
      setHint(error instanceof Error ? error.message : "Could not start the camera. Check camera permission and try again.");
    }
  };

  if (!open) return null;

  return (
    <div className="tryon-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="tryon-dialog" role="dialog" aria-modal="true" aria-labelledby="tryon-title">
        <header className="tryon-dialog-header">
          <div>
            <span className="tryon-eyebrow">VIRTUAL TRY-ON</span>
            <h2 id="tryon-title">See {title} on you.</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close virtual try-on">
            <X size={21} />
          </button>
        </header>

        <div className="tryon-preview-wrap">
          <video ref={videoRef} className="tryon-video" autoPlay playsInline muted aria-label="Camera preview" />
          <canvas ref={canvasRef} className="tryon-overlay" aria-hidden="true" />
          {status !== "running" && (
            <div className="tryon-empty-state">
              {status === "error" ? <CameraOff size={25} /> : <Camera size={25} />}
              <p>{status === "starting" ? "Getting things ready…" : status === "error" ? "Camera unavailable" : "Your camera preview will appear here."}</p>
            </div>
          )}
          <p className="tryon-live-label">{status === "running" ? "LIVE PREVIEW" : "CAMERA OFF"}</p>
        </div>

        <div className="tryon-dialog-footer">
          <p aria-live="polite">{hint}</p>
          <div className="tryon-actions">
            {status === "running" ? (
              <button className="tryon-secondary-btn" type="button" onClick={() => void startCamera(cameraFacing === "user" ? "environment" : "user")}>
                Switch camera
              </button>
            ) : (
              <button className="tryon-start-btn" type="button" onClick={() => void startCamera()} disabled={status === "starting"}>
                <Camera size={16} />
                <span>{status === "starting" ? "Starting…" : status === "error" ? "Try again" : "Start camera"}</span>
              </button>
            )}
          </div>
        </div>
        {choices.length > 1 && (
          <div className="tryon-colour-picker">
            <span>Frame colour</span>
            <div role="group" aria-label="Choose frame colour">
              {choices.map((choice) => (
                <button
                  key={`${choice.name}-${choice.index}`}
                  type="button"
                  aria-pressed={selectedIndex === choice.index}
                  className={selectedIndex === choice.index ? "is-selected" : ""}
                  onClick={() => onSelect(choice.index)}
                >
                  {choice.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
