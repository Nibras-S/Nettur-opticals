"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, Box, Camera, CameraOff, RefreshCw, Rotate3d, X, ZoomIn, ZoomOut } from "lucide-react";
import { createTryOn3D, type TryOn3DHandle } from "@/lib/tryon-3d";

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

const DEMO_3D_MODELS = [
  { id: "glasses-04", label: "3D Frame A", url: "/models/demo/glasses-04/scene.gltf" },
  { id: "glasses-07", label: "3D Frame B", url: "/models/demo/glasses-07/scene.gltf" },
] as const;

type Props = {
  open: boolean;
  title: string;
  price: string;
  image: string;
  model3d?: string;
  initialMode?: "2d" | "3d" | "360";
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
  model3d,
  initialMode,
  choices,
  selectedIndex,
  onSelect,
  onClose,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const threeCanvasRef = useRef<HTMLCanvasElement>(null);
  const tryOn3DRef = useRef<TryOn3DHandle | null>(null);
  const inferenceCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const trackerRef = useRef<FaceLandmarkerInstance | null>(null);
  const animationRef = useRef<number | null>(null);
  const lastVideoTimeRef = useRef(-1);
  const lastInferenceTimeRef = useRef(0);
  const smoothedRef = useRef<{ x: number; y: number; width: number; angle: number } | null>(null);
  const frameRef = useRef<HTMLImageElement | null>(null);
  const openRef = useRef(open);
  const onCloseRef = useRef(onClose);
  openRef.current = open;
  onCloseRef.current = onClose;
  const [status, setStatus] = useState<"idle" | "starting" | "running" | "error">("idle");
  const [hint, setHint] = useState("Your camera stays on this device. The preview is for style only.");
  const [cameraFacing, setCameraFacing] = useState<"user" | "environment">("user");
  const [cameraZoom, setCameraZoom] = useState(1);
  const [viewMode, setViewMode] = useState<"2d" | "3d" | "360">(initialMode ?? (model3d ? "3d" : "2d"));
  const [demoModelUrl, setDemoModelUrl] = useState<string>(model3d ?? DEMO_3D_MODELS[0].url);
  const [modelLoading, setModelLoading] = useState(false);
  const viewModeRef = useRef(viewMode);
  viewModeRef.current = viewMode;
  const activeModelUrl = model3d ?? demoModelUrl;

  useEffect(() => {
    if (open && initialMode) {
      setViewMode(initialMode);
    }
  }, [open, initialMode]);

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
      tryOn3DRef.current?.dispose();
      tryOn3DRef.current = null;
      smoothedRef.current = null;
      setStatus("idle");
    };
  }, [open]);

  useEffect(() => {
    if (!open || viewMode === "2d") {
      tryOn3DRef.current?.clearPose();
      return;
    }
    const threeCanvas = threeCanvasRef.current;
    if (!threeCanvas) return;
    if (!tryOn3DRef.current) {
      tryOn3DRef.current = createTryOn3D(threeCanvas);
    }
    const handle = tryOn3DRef.current;
    handle.setMode(viewMode === "360" ? "360" : "ar");

    let cancelled = false;
    setModelLoading(true);
    void handle
      .loadModel(activeModelUrl)
      .then(() => {
        if (!cancelled) setModelLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setModelLoading(false);
          setHint("Could not load the 3D frame model. Try 2D mode or reload.");
        }
      });

    let raf360: number | null = null;
    if (viewMode === "360") {
      const tick360 = () => {
        handle.render360Frame();
        raf360 = requestAnimationFrame(tick360);
      };
      raf360 = requestAnimationFrame(tick360);
    }

    return () => {
      cancelled = true;
      if (raf360 !== null) cancelAnimationFrame(raf360);
    };
  }, [open, viewMode, activeModelUrl]);

  const startCamera = async (facing: "user" | "environment" = cameraFacing) => {
    setStatus("starting");
    setHint("Opening the camera and preparing accelerated face tracking. First load may take a few seconds.");
    setCameraZoom(1);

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
            if (viewModeRef.current === "3d") {
              tryOn3DRef.current?.resize(width, height);
            }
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
              tryOn3DRef.current?.clearPose();
              setHint("We can’t see your face clearly yet. Move a little closer, face the camera, and use brighter light so your eyes are visible.");
            } else if (!left || !right) {
              smoothedRef.current = null;
              tryOn3DRef.current?.clearPose();
              setHint("Face found, but eye points are missing. Look toward the camera and try again.");
            } else if (viewModeRef.current === "3d") {
              const scaleX = width / infWidth;
              const scaleY = height / infHeight;
              const scaledLandmarks = (landmarks ?? []).map((pt) => ({
                x: pt.x * scaleX,
                y: pt.y * scaleY,
                z: (pt.z ?? 0) * scaleX,
              }));
              tryOn3DRef.current?.updatePose(scaledLandmarks, width, height, 1);
              setHint("Turn your head left or right to test 3D AR with temple occlusion.");
            } else if (viewModeRef.current === "360") {
              tryOn3DRef.current?.clearPose();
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

  if (!open || typeof document === "undefined") return null;

  const isImmersive = viewMode === "3d" || viewMode === "360";

  return createPortal(
    <div
      className={isImmersive ? "tryon-backdrop tryon-backdrop--immersive" : "tryon-backdrop"}
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section
        className={isImmersive ? "tryon-dialog tryon-dialog--immersive" : "tryon-dialog"}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tryon-title"
      >
        {!isImmersive && (
          <header className="tryon-dialog-header">
            <div>
              <span className="tryon-eyebrow">VIRTUAL TRY-ON</span>
              <h2 id="tryon-title">See {title} on you.</h2>
            </div>
            <button className="icon-button" type="button" onClick={onClose} aria-label="Close virtual try-on">
              <X size={21} />
            </button>
          </header>
        )}

        <div className="tryon-preview-wrap">
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: viewMode === "360" ? "none" : `scale(${cameraZoom})`,
              transformOrigin: "center center",
              transition: "transform 80ms linear",
            }}
          >
            <video
              ref={videoRef}
              className="tryon-video"
              autoPlay
              playsInline
              muted
              aria-label="Camera preview"
              style={{ opacity: viewMode === "360" ? 0 : 1 }}
            />
            <canvas
              ref={canvasRef}
              className="tryon-overlay"
              aria-hidden="true"
              style={{ display: viewMode === "2d" ? "block" : "none" }}
            />
            <canvas
              ref={threeCanvasRef}
              className="tryon-overlay"
              aria-hidden={viewMode === "2d"}
              style={{
                display: viewMode === "2d" ? "none" : "block",
                transform: viewMode === "360" ? "none" : undefined,
                pointerEvents: viewMode === "360" ? "auto" : "none",
                background: viewMode === "360" ? "radial-gradient(ellipse at 50% 42%, #faf8f3, #e4e1d8 78%)" : undefined,
              }}
            />
          </div>
          {viewMode !== "360" && status !== "running" && (
            <div className="tryon-empty-state" style={isImmersive ? { color: "#fff" } : undefined}>
              {status === "error" ? <CameraOff size={25} /> : <Camera size={25} />}
              <p>{status === "starting" ? "Loading face tracking…" : status === "error" ? "Camera unavailable" : "Your camera preview will appear here."}</p>
            </div>
          )}
          {viewMode !== "2d" && modelLoading && (
            <div className="tryon-empty-state" style={{ pointerEvents: "none", color: viewMode === "360" ? undefined : "#fff" }}>
              <Box size={25} />
              <p>Loading 3D frame model…</p>
            </div>
          )}
          {!isImmersive && (
            <p className="tryon-live-label">
              {status === "running" ? "LIVE PREVIEW" : "CAMERA OFF"}
            </p>
          )}
        </div>

        {isImmersive ? (
          <>
            <div className="tryon-immersive-top">
              <button
                className="tryon-immersive-circle-btn"
                type="button"
                onClick={onClose}
                aria-label="Close virtual try-on"
              >
                <ArrowLeft size={20} />
              </button>
              <span className="tryon-immersive-badge" id="tryon-title">
                {viewMode === "360" ? "360° View · Drag to rotate" : status === "running" ? "3D AR Live" : "3D AR"}
              </span>
              {viewMode === "3d" && status === "running" ? (
                <button
                  className="tryon-immersive-circle-btn"
                  type="button"
                  onClick={() => void startCamera(cameraFacing === "user" ? "environment" : "user")}
                  aria-label="Switch camera"
                >
                  <RefreshCw size={18} />
                </button>
              ) : (
                <span style={{ width: 42 }} aria-hidden="true" />
              )}
            </div>

            {viewMode === "3d" && status === "running" && (
              <label className="tryon-immersive-zoom">
                <ZoomIn size={14} aria-hidden="true" />
                <input
                  type="range"
                  min="1"
                  max="1.8"
                  step="0.01"
                  value={cameraZoom}
                  aria-label="Zoom camera preview"
                  onChange={(event) => setCameraZoom(Number(event.currentTarget.value))}
                />
                <ZoomOut size={14} aria-hidden="true" />
                <span>Zoom</span>
              </label>
            )}

            <div className="tryon-immersive-bottom">
              {viewMode === "3d" && (
                <div className="tryon-immersive-hint-row">
                  <p aria-live="polite" style={{ margin: 0 }}>{hint}</p>
                  {status !== "running" && (
                    <button
                      className="tryon-start-btn"
                      type="button"
                      onClick={() => void startCamera()}
                      disabled={status === "starting"}
                      style={{ flex: "0 0 auto" }}
                    >
                      <Camera size={15} />
                      <span>{status === "starting" ? "Starting…" : status === "error" ? "Try again" : "Start camera"}</span>
                    </button>
                  )}
                </div>
              )}

              {!model3d && (
                <div className="tryon-immersive-pills" role="group" aria-label="Choose 3D test model">
                  {DEMO_3D_MODELS.map((demo) => (
                    <button
                      key={demo.id}
                      type="button"
                      aria-pressed={demoModelUrl === demo.url}
                      className={demoModelUrl === demo.url ? "is-selected" : ""}
                      onClick={() => setDemoModelUrl(demo.url)}
                    >
                      {demo.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="tryon-immersive-card">
                <img src={image} alt="" />
                <div>
                  <strong>{title}</strong>
                  <span>{price}</span>
                </div>
              </div>

              <div className="tryon-immersive-tabs" role="group" aria-label="Try-on mode">
                <button
                  type="button"
                  aria-pressed={false}
                  onClick={() => setViewMode("2d")}
                >
                  <Camera size={17} />
                  <span>2D Frame</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === "360"}
                  className={viewMode === "360" ? "is-selected" : ""}
                  onClick={() => setViewMode("360")}
                >
                  <Rotate3d size={17} />
                  <span>360° view</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === "3d"}
                  className={viewMode === "3d" ? "is-selected" : ""}
                  onClick={() => setViewMode("3d")}
                >
                  <Box size={17} />
                  <span>AR Try on</span>
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="tryon-colour-picker" style={{ paddingTop: 12, paddingBottom: 4 }}>
              <span>Try-on mode</span>
              <div role="group" aria-label="Try-on mode">
                <button
                  type="button"
                  aria-pressed={false}
                  onClick={() => setViewMode("2d")}
                >
                  2D Frame
                </button>
                <button
                  type="button"
                  aria-pressed={false}
                  onClick={() => setViewMode("3d")}
                >
                  <Box size={13} style={{ display: "inline", marginRight: 5, verticalAlign: "-2px" }} />
                  3D AR (Beta)
                </button>
                <button
                  type="button"
                  aria-pressed={false}
                  onClick={() => setViewMode("360")}
                >
                  <Rotate3d size={13} style={{ display: "inline", marginRight: 5, verticalAlign: "-2px" }} />
                  360° View
                </button>
              </div>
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
                <span>Zoom</span>
                <input
                  type="range"
                  min="1"
                  max="1.8"
                  step="0.01"
                  value={cameraZoom}
                  aria-label="Zoom camera preview"
                  onChange={(event) => {
                    setCameraZoom(Number(event.currentTarget.value));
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
          </>
        )}
      </section>
    </div>,
    document.body,
  );
}
