import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"

// cube pre-fractured into 28 Voronoi cells in Blender (scripts/fracture_cube.py);
// each shard's origin is its own centre, so it can be flung and spun via its
// node transform alone. the assembled cube is 2 units wide, centred on 0
const MODEL_URL = "/models/cube-shards.glb"

const CAMERA_Z = 11.2
const FOV = 35
const VIEW_H = 2 * CAMERA_Z * Math.tan(THREE.MathUtils.degToRad(FOV / 2))

// how far apart the shards sit once a page is scrolled into its content
const EXPLODED = 3.4

type Pose = { x: number; y: number; size: number } // viewport fractions; size = cube edge / viewport height

function poses(home: boolean, w: number): { rest: Pose; end: Pose } {
  // phones: the cube owns the empty top of the hero, copy sits below it
  if (w < 768)
    return {
      rest: home ? { x: 0.6, y: 0.27, size: 0.17 } : { x: 0.86, y: 0.16, size: 0.075 },
      end: { x: 0.74, y: 0.34, size: 0.13 },
    }
  return {
    rest: home ? { x: 0.76, y: 0.4, size: 0.41 } : { x: 0.83, y: 0.25, size: 0.17 },
    end: { x: 0.79, y: 0.42, size: 0.28 },
  }
}

type Shard = {
  node: THREE.Object3D
  home: THREE.Vector3
  dir: THREE.Vector3
  reach: number
  axis: THREE.Vector3
  spin: number
  push: number // current cursor-driven opening
}

const randomUnit = () =>
  new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1).normalize()
const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
const smooth = (n: number) => n * n * (3 - 2 * n)
const damp = THREE.MathUtils.damp
const mix = THREE.MathUtils.lerp

// a dark studio with a few hard strip lights. the shell is near-black metal,
// so what it reflects is the only thing that makes its facets readable
function studioEnvironment(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene()
  const geometry = new THREE.PlaneGeometry(1, 1)
  const materials: THREE.Material[] = []
  const strip = (color: number, power: number, pos: [number, number, number], w: number, h: number) => {
    const material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })
    material.color.set(color).multiplyScalar(power)
    materials.push(material)
    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.set(...pos)
    mesh.scale.set(w, h, 1)
    mesh.lookAt(0, 0, 0)
    room.add(mesh)
  }
  strip(0xffffff, 9, [2, 8, 3], 7, 2)
  strip(0xff2a1f, 12, [-8, 1, 3], 3, 9)
  strip(0xff1a14, 7, [7, -4, 4], 7, 2)
  strip(0xffffff, 3, [8, 3, 5], 1, 7)
  strip(0x661010, 3, [0, 0, 10], 9, 9)
  const pmrem = new THREE.PMREMGenerator(renderer)
  const target = pmrem.fromScene(room, 0.02)
  pmrem.dispose()
  geometry.dispose()
  materials.forEach((m) => m.dispose())
  return target
}

export function createCubeScene(canvas: HTMLCanvasElement, path: string, onReady: () => void) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  // throws when WebGL is unavailable — the caller treats that as "no cube"
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "low-power" })
  // black + mix-blend-mode: screen on the canvas = transparent, without the
  // fringing an alpha buffer gives around glowing edges
  renderer.setClearColor(0x000000, 1)
  // neutral keeps reds red; ACES bleaches bright crimson to peach
  renderer.toneMapping = THREE.NeutralToneMapping
  let quality = Math.min(window.devicePixelRatio, 2)

  const scene = new THREE.Scene()
  const env = studioEnvironment(renderer)
  scene.environment = env.texture
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60)
  camera.position.z = CAMERA_Z

  const pivot = new THREE.Group()
  scene.add(pivot)
  const core = new THREE.PointLight(0xff1d12, 10, 0, 1.4)
  pivot.add(core)

  // a hot red key from the front right, so one face is always clearly red
  const key = new THREE.DirectionalLight(0xff2418, 9)
  key.position.set(6, 1.5, 7)
  scene.add(key)

  const shards: Shard[] = []
  let disposed = false
  let ready = false

  new GLTFLoader().load(MODEL_URL, (gltf) => {
    if (disposed) return
    gltf.scene.traverse((node) => {
      const mesh = node as THREE.Mesh
      if (!mesh.isMesh) return
      const material = mesh.material as THREE.MeshStandardMaterial
      if (material.name === "ShardCore") {
        // pure red with nothing else mixed in: any green or blue here, or a white
        // reflection on top, and the bright parts wash out to pink
        material.color.set(0x8a0000)
        material.emissive.set(0xff0d06)
        material.emissiveIntensity = 0.62
        material.metalness = 0
        material.roughness = 1
        material.envMapIntensity = 0
      }
      if (material.name === "ShardShell") {
        material.roughness = 0.38
        material.metalness = 0.55
        material.color.set(0x5c0b0b)
      }
      // a multi-material shard exports as a group; animate whichever node owns the transform
      const owner = node.parent && node.parent !== gltf.scene ? node.parent : node
      if (shards.some((s) => s.node === owner)) return
      const at = owner.position.clone()
      shards.push({
        node: owner,
        home: at,
        dir: at.clone().normalize().addScaledVector(randomUnit(), 0.4).normalize(),
        reach: 0.6 + Math.random() * 0.8,
        axis: randomUnit(),
        spin: (Math.random() * 2 - 1) * 1.6,
        push: 0,
      })
    })
    pivot.add(gltf.scene)
    ready = true
    onReady()
    if (still) wake()
  })

  let isHome = path === "/"
  // pages whose content sits on solid cards can afford brighter debris around them
  const hasDeck = (p: string) => ["/", "/experience", "/projects"].includes(p)
  let isDeck = hasDeck(path)
  let layout = poses(isHome, window.innerWidth)
  let footer: HTMLElement | null = null

  const resize = () => {
    renderer.setPixelRatio(quality)
    renderer.setSize(window.innerWidth, window.innerHeight, false)
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    layout = poses(isHome, window.innerWidth)
    wake()
  }

  // starts blown apart at screen centre, under the loader flares, and pulls
  // itself together into the resting pose
  let spread = still ? 0 : 5
  let spreadVel = 0
  let kick = 0 // extra burst from clicks and page changes; always decays
  let x = still ? layout.rest.x : 0.5
  let y = still ? layout.rest.y : 0.5
  let size = layout.rest.size
  let opacity = 0

  const restRot = new THREE.Euler(0.42, 0.62, 0)
  const rot = new THREE.Vector3()
  const rotVel = new THREE.Vector3()
  const impulse = (strength: number) => {
    if (!still) rotVel.addScaledVector(randomUnit(), strength)
  }

  const pointer = new THREE.Vector2(9, 9)
  const ray = new THREE.Raycaster()
  const nearest = new THREE.Vector3()
  const shardWorld = new THREE.Vector3()
  let travelled = 0
  let lastX = 0
  let lastY = 0

  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return
    pointer.set((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2)
    travelled += Math.min(80, Math.hypot(e.clientX - lastX, e.clientY - lastY))
    lastX = e.clientX
    lastY = e.clientY
    if (travelled > 90) {
      impulse(0.55)
      travelled = 0
    }
    active()
  }
  const onLeave = () => pointer.set(9, 9)
  const onDown = () => {
    impulse(2)
    if (!still) kick = Math.min(kick + 0.9, 1.4)
    active()
  }
  // a card landed on the deck: the debris jolts
  const onPulse = () => {
    if (still) return
    kick = Math.min(kick + 0.45, 1.4)
    impulse(1.1)
    active()
  }
  let lastScroll = window.scrollY
  const onScroll = () => {
    impulse(Math.min(0.5, Math.abs(window.scrollY - lastScroll) * 0.006))
    lastScroll = window.scrollY
    active()
    if (still) wake()
  }

  let raf = 0
  let last = 0
  let activeUntil = performance.now() + 4000
  let slowFrames = 0
  const active = () => {
    activeUntil = performance.now() + 2500
  }

  const frame = (now: number) => {
    raf = still ? 0 : requestAnimationFrame(frame)
    const elapsed = now - last
    // only the slow drift is left once nobody is touching anything: half rate is plenty
    if (!still && now > activeUntil && elapsed < 30) return
    last = now
    const dt = Math.min(0.05, elapsed / 1000)

    // weak GPU: trade resolution for smoothness, once per sustained slow spell
    slowFrames = elapsed > 34 && elapsed < 400 && now < activeUntil ? slowFrames + 1 : 0
    if (slowFrames > 40 && quality > 0.75) {
      quality = Math.max(0.75, quality * 0.7)
      slowFrames = 0
      renderer.setPixelRatio(quality)
      renderer.setSize(window.innerWidth, window.innerHeight, false)
    }

    const vh = window.innerHeight
    const scrolled = smooth(clamp01(window.scrollY / (vh * (isHome ? 0.85 : 0.6))))
    // fade well ahead of the break-up, so pieces are already faint when they cross text
    const dimmed = clamp01(scrolled * 2.5)
    footer ??= document.querySelector("footer")
    const box = footer?.getBoundingClientRect()
    // only counts once there is something to scroll, or short pages would start finished
    // and a phone-width page with a short footer has no free space to rebuild it in
    const room = box && (window.innerWidth >= 768 || box.height > vh * 0.5)
    const finale = box && room && window.scrollY > 0 ? smooth(clamp01((vh - box.top) / Math.min(box.height, vh))) : 0

    const goal = still || !ready ? spread : EXPLODED * scrolled * (1 - finale)
    // slightly underdamped so the pieces slam shut instead of fading shut
    spreadVel += ((goal - spread) * 26 - spreadVel * 7.6) * dt
    spread = Math.max(0, spread + spreadVel * dt)
    kick = damp(kick, 0, 2.6, dt)

    const drift = still ? 0 : 1
    const { rest, end } = layout
    const mid = { x: 0.6, y: 0.5, size: rest.size }
    const px = mix(mix(rest.x, mid.x, scrolled), end.x, finale) + Math.sin(now * 0.00022) * 0.012 * drift
    const py = mix(mix(rest.y, mid.y, scrolled), end.y, finale) + Math.cos(now * 0.00017) * 0.018 * drift
    const pull = still ? 1000 : 3.2
    if (ready) {
      x = damp(x, px, pull, dt)
      y = damp(y, py, pull, dt)
      size = damp(size, mix(rest.size, end.size, finale), pull, dt)
      opacity = damp(opacity, mix(mix(1, isDeck ? 0.22 : 0.07, dimmed), 0.95, finale), still ? 1000 : 4, dt)
    }

    pivot.position.set((x - 0.5) * VIEW_H * camera.aspect, (0.5 - y) * VIEW_H, 0)
    pivot.scale.setScalar((size * VIEW_H) / 2)

    rotVel.addScaledVector(rot, -3.4 * dt).multiplyScalar(Math.exp(-1.9 * dt))
    rot.addScaledVector(rotVel, dt)
    pivot.rotation.set(restRot.x + rot.x, restRot.y + rot.y + spread * 0.12, restRot.z + rot.z)
    pivot.updateMatrixWorld()

    ray.setFromCamera(pointer, camera)
    const reachOfCursor = pivot.scale.x * 1.15
    for (const s of shards) {
      shardWorld.copy(s.home).applyMatrix4(pivot.matrixWorld)
      ray.ray.closestPointToPoint(shardWorld, nearest)
      const near = Math.exp(-((nearest.distanceTo(shardWorld) / reachOfCursor) ** 2) * 2.2)
      s.push = still ? 0 : damp(s.push, near * 0.5, 7, dt)
      const out = (spread + kick) * s.reach + s.push
      s.node.position.copy(s.home).addScaledVector(s.dir, out)
      s.node.quaternion.setFromAxisAngle(s.axis, out * s.spin * 0.7)
    }
    core.intensity = 2 + Math.min(spread + kick, 2) * 3

    canvas.style.opacity = opacity.toFixed(3)
    renderer.render(scene, camera)
  }

  function wake() {
    if (!raf && !disposed) raf = requestAnimationFrame(frame)
  }

  window.addEventListener("pointermove", onMove, { passive: true })
  document.documentElement.addEventListener("pointerleave", onLeave)
  window.addEventListener("pointerdown", onDown, { passive: true })
  window.addEventListener("scroll", onScroll, { passive: true })
  window.addEventListener("resize", resize)
  window.addEventListener("cube:pulse", onPulse)
  resize()

  return {
    setPage(path: string) {
      isHome = path === "/"
      isDeck = hasDeck(path)
      layout = poses(isHome, window.innerWidth)
      if (!still) kick = 1.1
      impulse(1.6)
      active()
      wake()
    },
    dispose() {
      disposed = true
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", resize)
      window.removeEventListener("cube:pulse", onPulse)
      scene.traverse((o) => {
        const m = o as THREE.Mesh
        if (!m.isMesh) return
        m.geometry.dispose()
        ;(m.material as THREE.Material).dispose()
      })
      env.dispose()
      renderer.dispose()
    },
  }
}
