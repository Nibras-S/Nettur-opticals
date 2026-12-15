"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, CameraOff, X } from "lucide-react";

type FaceLandmark = { x: number; y: number; z?: number };
type DetectedFace = { keypoints: FaceLandmark[] };
type FaceLandmarkerInstance = {
  estimateFaces: (
    input: HTMLVideoElement | HTMLCanvasElement,
    config: { flipHorizontal: boolean },
  ) => Promise<DetectedFace[]>;
};
type TensorFlowRuntime = {
  setBackend: (backend: "webgl" | "wasm") => Promise<boolean>;
  ready: () => Promise<void>;
  wasm?: { setWasmPaths: (path: string) => void };
};
type FaceLandmarksRuntime = {
  SupportedModels: { MediaPipeFaceMesh: unknown };
  createDetector: (
    model: unknown,
    config: { runtime: "tfjs"; maxFaces: number; refineLandmarks: boolean },
  ) => Promise<FaceLandmarkerInstance>;
};

const TFJS_CORE_ASSETS = [
  "https://cdn.jsdelivr.net/npm/@tensorflow/tfjs-core@4.22.0/dist/tf-core.min.js",
  "https://cdn.jsdelivr.net/npm/@tensorflow/tfjs-converter@4.22.0/dist/tf-converter.min.js",
  "https://cdn.jsdelivr.net/npm/@tensorflow-models/face-detection@1.0.3/dist/face-detection.min.js",
  "https://cdn.jsdelivr.net/npm/@tensorflow-models/face-landmarks-detection@1.0.6/dist/face-landmarks-detection.min.js",
];
const TFJS_BACKEND_ASSETS = {
  webgl: "https://cdn.jsdelivr.net/npm/@tensorflow/tfjs-backend-webgl@4.22.0/dist/tf-backend-webgl.min.js",
  wasm: "https://cdn.jsdelivr.net/npm/@tensorflow/tfjs-backend-wasm@4.22.0/dist/tf-backend-wasm.min.js",
} as const;
const TFJS_WASM_PATH = "https://cdn.jsdelivr.net/npm/@tensorflow/tfjs-backend-wasm@4.22.0/dist/";

declare global {
  interface Window {
    tf?: TensorFlowRuntime;
    faceLandmarksDetection?: FaceLandmarksRuntime;
    __netturLoadedScripts?: Map<string, Promise<void>>;
    __netturFaceLandmarkerFast?: Promise<FaceLandmarkerInstance>;
  }
}

function loadExternalScript(src: string): Promise<void> {
  if (!window.__netturLoadedScripts) {
    window.__netturLoadedScripts = new Map();
  }
  const existing = window.__netturLoadedScripts.get(src);
  if (existing) return existing;

  const pending = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.onload = () => resolve();
    script.onerror = () => {
      window.__netturLoadedScripts?.delete(src);
      reject(new Error("Could not load the face tracking library. Check your internet connection and try again."));
    };
    document.head.appendChild(script);
  });
  window.__netturLoadedScripts.set(src, pending);
  return pending;
}

function isAppleMobileBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  return /iPad|iPhone|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

async function createFaceLandmarker(forceWasm = false): Promise<FaceLandmarkerInstance> {
  if (!forceWasm && window.__netturFaceLandmarkerFast) return window.__netturFaceLandmarkerFast;
  if (forceWasm) window.__netturFaceLandmarkerFast = undefined;

  const backends: ReadonlyArray<"webgl" | "wasm"> =
    forceWasm || isAppleMobileBrowser() ? ["wasm", "webgl"] : ["webgl", "wasm"];

  const pendingLandmarker = (async () => {
    await Promise.all([
      ...TFJS_CORE_ASSETS.map(loadExternalScript),
      loadExternalScript(TFJS_BACKEND_ASSETS[backends[0]]),
    ]);
    if (!window.tf || !window.faceLandmarksDetection) {
      throw new Error("The face tracking library did not initialize. Reload the page and try again.");
    }
    let lastBackendError: unknown;
    for (const backend of backends) {
      try {
        await loadExternalScript(TFJS_BACKEND_ASSETS[backend]);
        if (backend === "wasm") {
          if (!window.tf.wasm) throw new Error("The WASM backend did not initialize.");
          window.tf.wasm.setWasmPaths(TFJS_WASM_PATH);
        }
        const backendReady = await window.tf.setBackend(backend);
        if (!backendReady) throw new Error(`${backend.toUpperCase()} face tracking is unavailable.`);
        await window.tf.ready();
        const detector = await window.faceLandmarksDetection.createDetector(
          window.faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh,
          { runtime: "tfjs", maxFaces: 1, refineLandmarks: false },
        );
        const warmupCanvas = document.createElement("canvas");
        warmupCanvas.width = 128;
        warmupCanvas.height = 128;
        await detector.estimateFaces(warmupCanvas, { flipHorizontal: false }).catch(() => undefined);
        return detector;
      } catch (error) {
        lastBackendError = error;
      }
    }
    const detail = lastBackendError instanceof Error ? ` ${lastBackendError.message}` : "";
    throw new Error(`Fast face tracking could not start. Enable browser graphics acceleration or use a browser with WebAssembly support.${detail}`);
  })();
  window.__netturFaceLandmarkerFast = pendingLandmarker;
  try {
    return await pendingLandmarker;
  } catch (error) {
    window.__netturFaceLandmarkerFast = undefined;
    throw error;
  }
}

type Props = {
  open: boolean;
  title: string;
  price: string;
  image: string;
  choices: Array<{ index: number; name: string; image: string }>;
  selectedIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
};

export default function VirtualTryOnDialog({
  open,
  title,
  price,
  image,
  choices,
  selectedIndex,
  onSelect,
  onClose,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inferenceCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const trackerRef = useRef<FaceLandmarkerInstance | null>(null);
  const animationRef = useRef<number | null>(null);
  const lastVideoTimeRef = useRef(-1);
  const lastInferenceTimeRef = useRef(0);
  const smoothedRef = useRef<{ x: number; y: number; width: number; angle: number } | null>(null);
  const frameScaleRef = useRef(1);
  const frameRef = useRef<HTMLImageElement | null>(null);
  const openRef = useRef(open);
  const onCloseRef = useRef(onClose);
  openRef.current = open;
  onCloseRef.current = onClose;
  const [status, setStatus] = useState<"idle" | "starting" | "running" | "error">("idle");
  const [hint, setHint] = useState("Your camera stays on this device. The preview is for style only.");
  const [cameraFacing, setCameraFacing] = useState<"user" | "environment">("user");
  const [frameScale, setFrameScale] = useState(1);

  useEffect(() => {
    const frame = new Image();
    frame.onload = () => {
      frameRef.current = frame;
    };
    frame.src = image;
    if (frame.complete && frame.naturalWidth) {
      frameRef.current = frame;
    }
    return () => {
      frameRef.current = null;
    };
  }, [image]);

  useEffect(() => {
    if (!open) return;
    void createFaceLandmarker().catch(() => undefined);
  }, [open]);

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
      trackerRef.current = null;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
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
    setHint("Opening the camera and preparing accelerated face tracking. First load may take a few seconds.");
    frameScaleRef.current = 1;
    setFrameScale(1);

    if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
    animationRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    const canvas = canvasRef.current;
    if (canvas) canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Camera access requires a supported browser and a secure HTTPS connection.");
      }

      const trackerPromise = createFaceLandmarker();
      void trackerPromise.catch(() => undefined);

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: facing }, width: { ideal: 960 }, height: { ideal: 720 } },
      });

      if (!openRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      if (!videoRef.current || !canvasRef.current) {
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

      let tracker: FaceLandmarkerInstance;
      try {
        tracker = await trackerPromise;
      } catch (error) {
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        video.srcObject = null;
        throw error;
      }
      if (!openRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        video.srcObject = null;
        return;
      }

      trackerRef.current = tracker;
      lastVideoTimeRef.current = -1;
      lastInferenceTimeRef.current = 0;
      setStatus("running");
      setHint("Center your face in the camera to see the frame preview.");

      const render = async () => {
        const currentVideo = videoRef.current;
        const currentTracker = trackerRef.current;
        if (!currentVideo || !currentTracker || !streamRef.current) return;

        const canvas = canvasRef.current;
        const width = currentVideo.videoWidth;
        const height = currentVideo.videoHeight;
        const now = performance.now();
        if (
          canvas &&
          currentVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
          currentVideo.currentTime !== lastVideoTimeRef.current &&
          now - lastInferenceTimeRef.current >= 67
        ) {
          lastVideoTimeRef.current = currentVideo.currentTime;
          lastInferenceTimeRef.current = now;
          if (!width || !height) {
            animationRef.current = requestAnimationFrame(render);
            return;
          }
          if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
          }

          const context = canvas.getContext("2d");
          if (!context) return;

          try {
            // Draw the video frame to an offscreen 2D canvas first: iOS WebKit's WebGL
            // texImage2D(HTMLVideoElement) can return blank frames, and downscaling speeds up inference.
            const maxInferenceDim = 360;
            const scale = Math.min(1, maxInferenceDim / Math.max(width, height));
            const infWidth = Math.max(1, Math.round(width * scale));
            const infHeight = Math.max(1, Math.round(height * scale));
            if (!inferenceCanvasRef.current) {
              inferenceCanvasRef.current = document.createElement("canvas");
            }
            const infCanvas = inferenceCanvasRef.current;
            if (infCanvas.width !== infWidth || infCanvas.height !== infHeight) {
              infCanvas.width = infWidth;
              infCanvas.height = infHeight;
            }
            const infContext = infCanvas.getContext("2d", { willReadFrequently: true });
            if (!infContext) return;
            infContext.drawImage(currentVideo, 0, 0, infWidth, infHeight);

            const faces = await currentTracker.estimateFaces(infCanvas, { flipHorizontal: false });
            if (trackerRef.current !== currentTracker || !streamRef.current) return;
            context.clearRect(0, 0, width, height);

            const face = faces[0];
            const landmarks = face?.keypoints;
            const left = landmarks?.[33];
            const right = landmarks?.[263];
            const frame = frameRef.current;
            if (!face) {
              smoothedRef.current = null;
              setHint("We can’t see your face clearly yet. Move a little closer, face the camera, and use brighter light so your eyes are visible.");
            } else if (!left || !right) {
              smoothedRef.current = null;
              setHint("Face found, but eye points are missing. Look toward the camera and try again.");
            } else if (!frame?.complete || !frame.naturalWidth) {
              smoothedRef.current = null;
              setHint("Face found, but this frame image did not load. Choose another frame colour or reload the page.");
            } else {
              const scaleX = width / infWidth;
              const scaleY = height / infHeight;
              const leftX = left.x * scaleX;
              const leftY = left.y * scaleY;
              const rightX = right.x * scaleX;
              const rightY = right.y * scaleY;
              const eyeDistance = Math.hypot(rightX - leftX, rightY - leftY);
              const target = {
                x: (leftX + rightX) / 2,
                y: (leftY + rightY) / 2,
                width: eyeDistance * 2.05 * frameScaleRef.current,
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
            }
          } catch (error) {
            setStatus("error");
            setHint(error instanceof Error ? error.message : "Face tracking stopped. Close and reopen try-on.");
            trackerRef.current = null;
            streamRef.current?.getTracks().forEach((track) => track.stop());
            streamRef.current = null;
            currentVideo.srcObject = null;
            context.clearRect(0, 0, width, height);
            return;
          }
        }
        if (streamRef.current) animationRef.current = requestAnimationFrame(() => void render());
      };
      animationRef.current = requestAnimationFrame(() => void render());
    } catch (error) {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      trackerRef.current = null;
      if (videoRef.current) videoRef.current.srcObject = null;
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
              <p>{status === "starting" ? "Loading face tracking…" : status === "error" ? "Camera unavailable" : "Your camera preview will appear here."}</p>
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
        {status === "running" && (
          <label className="tryon-size-control">
            <span>Adjust frame size</span>
            <input
              type="range"
              min="0.75"
              max="1.25"
              step="0.01"
              value={frameScale}
              aria-label="Adjust the visual frame size"
              onChange={(event) => {
                frameScaleRef.current = Number(event.currentTarget.value);
                setFrameScale(Number(event.currentTarget.value));
              }}
            />
          </label>
        )}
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
        <div className="tryon-product-card">
          <img src={image} alt="" />
          <div>
            <strong>{title}</strong>
            <span>{price}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
