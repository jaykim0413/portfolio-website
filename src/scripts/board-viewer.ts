/** Interactive 3D board. Loaded only after someone asks for it, because three.js is large. */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export type View = 'angle' | 'front' | 'back';
interface Options {
  model: string;
  /** Called with a part reference such as U1, or null when nothing is selected. */
  onSelect: (ref: string | null) => void;
}

/** Camera directions. The electronics face +z and the buttons face -z. */
const directions: Record<View, [number, number, number]> = {
  angle: [-0.5, -0.38, 1],
  front: [0, 0, 1],
  back: [0, 0, -1],
};

export async function createViewer(stage: HTMLElement, { model, onSelect }: Options) {
  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(model);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const canvas = renderer.domElement;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(28, 1, 1, 1000);
  const lamp = new THREE.DirectionalLight(0xffffff, 0.7);
  lamp.position.set(-1.2, 1.6, 0.6);
  camera.add(lamp);
  scene.add(camera, gltf.scene);

  const parts = new Map<string, THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>[]>();
  gltf.scene.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    let named: THREE.Object3D | null = node;
    while (named && !named.name) named = named.parent;
    const ref = (named?.name ?? '').split('__')[0];
    if (ref.startsWith('Board')) {
      // Matte, so the solder mask stays dark when it faces the light.
      node.material.roughness = 0.75;
      node.material.envMapIntensity = 0.45;
      if (node.material.map) node.material.map.anisotropy = renderer.capabilities.getMaxAnisotropy();
    }
    node.material.side = THREE.FrontSide;
    if (!ref || ref.startsWith('Board')) return;
    node.userData.ref = ref;
    node.material = node.material.clone();
    // Push steep walls back a little, or walls seen edge-on show through the board from the other side.
    node.material.polygonOffset = true;
    node.material.polygonOffsetFactor = 1.5;
    parts.set(ref, [...(parts.get(ref) ?? []), node]);
  });

  const size = new THREE.Box3().setFromObject(gltf.scene).getSize(new THREE.Vector3());
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableDamping = !matchMedia('(prefers-reduced-motion: reduce)').matches;

  let queued = false;
  const draw = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      controls.update();
      // Keep the depth range tight around the board, which is thin compared with its distance.
      const distance = camera.position.length();
      const reach = size.length() / 2;
      camera.near = Math.max(1, distance - reach);
      camera.far = distance + reach;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    });
  };
  controls.addEventListener('change', draw);

  /** Distance at which the whole board fits the stage. */
  const fit = () => {
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    return 1.12 * Math.max(size.y / 2 / half, size.x / 2 / half / camera.aspect) + size.z / 2;
  };
  const show = (view: View) => {
    camera.position.set(...directions[view]).setLength(fit() * (view === 'angle' ? 1.12 : 1));
    controls.target.set(0, 0, 0);
    controls.minDistance = fit() * 0.12;
    controls.maxDistance = fit() * 1.6;
    draw();
  };
  const turn = (degrees: number) => {
    camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(degrees));
    draw();
  };

  const select = (ref: string | null) => {
    for (const [name, meshes] of parts) {
      for (const { material } of meshes) material.emissive.set(name === ref ? 0x8a6a1c : 0);
    }
    onSelect(ref);
    draw();
  };
  let pressed: [number, number] = [0, 0];
  canvas.addEventListener('pointerdown', (event) => (pressed = [event.clientX, event.clientY]));
  canvas.addEventListener('pointerup', (event) => {
    if (Math.hypot(event.clientX - pressed[0], event.clientY - pressed[1]) > 5) return;
    const box = canvas.getBoundingClientRect();
    const point = new THREE.Vector2(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      1 - ((event.clientY - box.top) / box.height) * 2,
    );
    const ray = new THREE.Raycaster();
    ray.setFromCamera(point, camera);
    select(ray.intersectObject(gltf.scene, true)[0]?.object.userData.ref ?? null);
  });

  stage.append(canvas);
  let placed = false;
  new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = stage;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (!placed) show('angle');
    placed = true;
    draw();
  }).observe(stage);

  return { show, turn, select };
}
