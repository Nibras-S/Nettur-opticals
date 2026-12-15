import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export type FacePoint3D = { x: number; y: number; z?: number };

export type TryOn3DHandle = {
  loadModel: (url: string) => Promise<void>;
  updatePose: (
    landmarks: FacePoint3D[],
    videoWidth: number,
    videoHeight: number,
    frameScale: number,
  ) => void;
  clearPose: () => void;
  setMode: (mode: "ar" | "360") => void;
  resize: (width: number, height: number) => void;
  render360Frame: () => void;
  dispose: () => void;
};

function createHeadOccluder(): THREE.Mesh {
  const geometry = new THREE.SphereGeometry(0.45, 24, 24);
  geometry.scale(0.95, 1.25, 1.15);
  const material = new THREE.MeshBasicMaterial({
    colorWrite: false,
    depthWrite: true,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(0, -0.05, -0.44);
  mesh.renderOrder = 0;
  return mesh;
}

function normalizeGlassesModel(rawScene: THREE.Object3D): THREE.Group {
  const wrapper = new THREE.Group();
  rawScene.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(rawScene);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());

  const maxWidth = Math.max(size.x, 0.0001);
  const normalizeScale = 1 / maxWidth;

  rawScene.scale.multiplyScalar(normalizeScale);
  rawScene.position.set(
    -center.x * normalizeScale,
    -center.y * normalizeScale,
    -(box.max.z - size.z * 0.12) * normalizeScale,
  );

  rawScene.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.renderOrder = 1;
      const mesh = child as THREE.Mesh;
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => {
          m.depthTest = true;
        });
      } else if (mesh.material) {
        mesh.material.depthTest = true;
      }
    }
  });

  wrapper.add(rawScene);
  wrapper.renderOrder = 1;
  return wrapper;
}

export function createTryOn3D(canvas: HTMLCanvasElement): TryOn3DHandle {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 4000);
  camera.position.set(0, 0, 500);

  const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
  keyLight.position.set(120, 220, 320);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xf6f0e6, 0.85);
  fillLight.position.set(-180, -80, 220);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffffff, 0.7);
  rimLight.position.set(0, 160, -240);
  scene.add(rimLight);

  const headAnchor = new THREE.Group();
  headAnchor.visible = false;
  scene.add(headAnchor);

  const occluder = createHeadOccluder();
  headAnchor.add(occluder);

  const inspectGroup = new THREE.Group();
  inspectGroup.visible = false;
  scene.add(inspectGroup);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.minDistance = 1.0;
  controls.maxDistance = 5.5;
  controls.enabled = false;

  const loader = new GLTFLoader();
  let currentArModel: THREE.Group | null = null;
  let currentInspectModel: THREE.Group | null = null;
  let mode: "ar" | "360" = "ar";
  let lastArWidth = 0;
  let lastArHeight = 0;
  let hasSmoothed = false;
  let smoothedScale = 1;
  const smoothedPos = new THREE.Vector3();
  const smoothedQuat = new THREE.Quaternion();

  const tempLeft = new THREE.Vector3();
  const tempRight = new THREE.Vector3();
  const tempBridge = new THREE.Vector3();
  const tempNoseBottom = new THREE.Vector3();
  const xAxis = new THREE.Vector3();
  const rawUp = new THREE.Vector3();
  const yAxis = new THREE.Vector3();
  const zAxis = new THREE.Vector3();
  const rotMatrix = new THREE.Matrix4();
  const targetQuat = new THREE.Quaternion();
  const targetPos = new THREE.Vector3();

  const toWorld = (pt: FacePoint3D, w: number, h: number, out: THREE.Vector3) => {
    out.set(pt.x - w / 2, -(pt.y - h / 2), -(pt.z ?? 0));
    return out;
  };

  const applyCameraForMode = (width: number, height: number) => {
    const safeW = Math.max(1, width);
    const safeH = Math.max(1, height);
    renderer.setSize(safeW, safeH, false);
    camera.aspect = safeW / safeH;

    if (mode === "ar") {
      lastArWidth = safeW;
      lastArHeight = safeH;
      camera.fov = 45;
      camera.near = 1;
      camera.far = 4000;
      const camZ = (safeH / 2) / Math.tan(THREE.MathUtils.degToRad(45 / 2));
      camera.position.set(0, 0, camZ);
      camera.lookAt(0, 0, 0);
      controls.enabled = false;
      occluder.visible = true;
      inspectGroup.visible = false;
    } else {
      camera.fov = 38;
      camera.near = 0.05;
      camera.far = 100;
      const dist = camera.aspect < 1
        ? Math.min(4.8, 1.95 / Math.max(camera.aspect, 0.42))
        : 1.95;
      camera.position.set(dist * 0.36, dist * 0.14, dist * 0.92);
      controls.target.set(0, 0, -0.15);
      controls.enabled = true;
      controls.update();
      headAnchor.visible = false;
      occluder.visible = false;
      inspectGroup.visible = true;
    }
    camera.updateProjectionMatrix();
  };

  return {
    async loadModel(url: string) {
      const gltf = await loader.loadAsync(url);
      if (currentArModel) {
        headAnchor.remove(currentArModel);
      }
      if (currentInspectModel) {
        inspectGroup.remove(currentInspectModel);
      }
      const arModel = normalizeGlassesModel(gltf.scene);
      const inspectModel = arModel.clone(true);
      currentArModel = arModel;
      currentInspectModel = inspectModel;
      headAnchor.add(arModel);
      inspectGroup.add(inspectModel);
      hasSmoothed = false;
      if (mode === "360") {
        renderer.render(scene, camera);
      }
    },

    setMode(nextMode: "ar" | "360") {
      mode = nextMode;
      if (nextMode === "ar" && lastArWidth > 0 && lastArHeight > 0) {
        applyCameraForMode(lastArWidth, lastArHeight);
      } else {
        const rect = canvas.getBoundingClientRect();
        applyCameraForMode(rect.width || canvas.width || 400, rect.height || canvas.height || 300);
      }
      renderer.render(scene, camera);
    },

    resize(width: number, height: number) {
      applyCameraForMode(width, height);
      if (mode === "360") {
        renderer.render(scene, camera);
      }
    },

    updatePose(landmarks: FacePoint3D[], videoWidth: number, videoHeight: number, frameScale: number) {
      if (mode !== "ar" || !currentArModel) return;
      if (lastArWidth !== videoWidth || lastArHeight !== videoHeight) {
        applyCameraForMode(videoWidth, videoHeight);
      }
      const left = landmarks[33];
      const right = landmarks[263];
      const bridge = landmarks[168];
      const noseBottom = landmarks[2];
      if (!left || !right || !bridge || !noseBottom) {
        headAnchor.visible = false;
        renderer.render(scene, camera);
        return;
      }

      toWorld(left, videoWidth, videoHeight, tempLeft);
      toWorld(right, videoWidth, videoHeight, tempRight);
      toWorld(bridge, videoWidth, videoHeight, tempBridge);
      toWorld(noseBottom, videoWidth, videoHeight, tempNoseBottom);

      xAxis.copy(tempRight).sub(tempLeft);
      const eyeDistance = xAxis.length();
      if (eyeDistance < 1) return;
      xAxis.divideScalar(eyeDistance);

      rawUp.copy(tempBridge).sub(tempNoseBottom).normalize();
      zAxis.crossVectors(xAxis, rawUp).normalize();
      yAxis.crossVectors(zAxis, xAxis).normalize();

      rotMatrix.makeBasis(xAxis, yAxis, zAxis);
      targetQuat.setFromRotationMatrix(rotMatrix);

      targetPos.copy(tempBridge).addScaledVector(yAxis, -eyeDistance * 0.04);
      const targetScale = eyeDistance * 1.52 * frameScale;

      if (!hasSmoothed) {
        smoothedPos.copy(targetPos);
        smoothedQuat.copy(targetQuat);
        smoothedScale = targetScale;
        hasSmoothed = true;
      } else {
        const smoothing = 0.42;
        smoothedPos.lerp(targetPos, smoothing);
        smoothedQuat.slerp(targetQuat, smoothing);
        smoothedScale += (targetScale - smoothedScale) * smoothing;
      }

      headAnchor.position.copy(smoothedPos);
      headAnchor.quaternion.copy(smoothedQuat);
      headAnchor.scale.setScalar(smoothedScale);
      headAnchor.visible = true;

      renderer.render(scene, camera);
    },

    clearPose() {
      hasSmoothed = false;
      headAnchor.visible = false;
      if (mode === "ar") {
        renderer.render(scene, camera);
      }
    },

    render360Frame() {
      if (mode !== "360") return;
      controls.update();
      renderer.render(scene, camera);
    },

    dispose() {
      controls.dispose();
      occluder.geometry.dispose();
      (occluder.material as THREE.Material).dispose();
      renderer.dispose();
    },
  };
}
