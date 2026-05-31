'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

import sliceImg2 from '@/assets/62.png'
import sliceImg3 from '@/assets/61.png'
import { imgGroup2259 as BASE_IMAGE_SRC } from '@/assets/figma-assets'
import {
  NODE_TARGET_Y,
  PYRAMID_BASE_CORNERS,
  type PyramidBaseCornerKey,
} from '@/lib/pyramid-corner-details'

/**
 * 解构三角锥 — 3D Canvas 版（金色 / 香槟金质感）
 *
 * 开场动画顺序：
 *   ① 先只显示三角形底座
 *   ② 开始旋转
 *   ③ 三条棱线由底向上渐次生长
 *   ④ 中轴从底部向上延伸直到顶点（含顶端箭头）
 *   ⑤ 两个中间三角形截面（贴切面图）浮现
 *   ⑥ 粒子开始聚拢上升
 * 动画结束后进入稳定态：自动旋转 / 拖拽旋转；滚轮缩放由 enableZoom 控制（默认关闭）。
 * 五个文字标签跟随各自 3D 锚点投影，可点击高亮并触发 onSelect 回调。
 */

export type PyramidNodeKey = 'axis' | 'topic' | 'essence' | 'trend' | 'model'

export interface PyramidLabelDef {
  key: PyramidNodeKey
  text: string
}

const LABELS: PyramidLabelDef[] = [
  { key: 'axis', text: '战略中轴' },
  { key: 'topic', text: '战略课题' },
  { key: 'essence', text: '需求本质' },
  { key: 'trend', text: '时代趋势' },
  { key: 'model', text: '商业模式' },
]

/**
 * 底图：一张「半圆」切图，铺在锥底当地面。
 * 注意：资源已迁移至阿里云 OSS（见 src/assets/figma-assets.ts），
 * 不再使用 figma.com/api/mcp/asset 临时链接。
 * WebGL 贴图可能加载失败 —— 失败时会自动回退到程序化金色圆盘。
 * 想长期稳定：把这张图另存到 src/assets/base.png，然后把下面这行改成
 *   import baseImg from '@/assets/base.png'  →  BASE_IMAGE_SRC = baseImg.src
 */

// ── 开场动画时间轴（秒）────────────────────────────────────
const T_ROTATE = 0.8 // 开始旋转
const T_EDGE = 1.1 // 棱线开始生长
const T_AXIS = 2.5 // 中轴开始向上延伸
const T_SECTION = 3.8 // 截面浮现
const T_PARTICLE = 4.9 // 粒子开始聚拢
const T_LABEL = 4.6 // 标签淡入

export interface Pyramid3DProps {
  /** 点击某个标签时触发，回传节点 key 与文字 */
  onSelect?: (node: PyramidNodeKey, text: string) => void
  /** 选中节点并打开弹窗；传 null 表示关闭弹窗并收起侧栏 */
  onPyramidNodeSelect?: (node: PyramidNodeKey | null, text: string) => void
  /** 舞台收起时同步取消底角高亮（与弹窗关闭动画一致） */
  layoutActive?: boolean
  /** 首页展示：略增高画布，给底角标签留出空间 */
  showcase?: boolean
  /** 嵌入卡片等窄容器时使用，隐藏标签并缩小高度 */
  compact?: boolean
  /** 是否允许滚轮缩放，默认 false（不拦截页面滚动） */
  enableZoom?: boolean
  /** 动画结束后是否自动旋转；showcase 默认 true，其他场景默认 true */
  autoSpin?: boolean
  /** 跳过开场构建动画，直接展示完整锥体 */
  skipIntro?: boolean
  /** 相机 / 构图微调（首页 showcase 会与 DEFAULT_SHOWCASE_VIEW 合并） */
  viewConfig?: Partial<PyramidViewConfig>
}

/** 首页三角锥视角参数 — 可在 StrategicHomePage 里覆盖任意字段手动微调 */
export interface PyramidViewConfig {
  /** 容器高度（px） */
  height: number
  /** 相机 Y = H × cameraY（需大于 lookAtY 才有俯视感） */
  cameraY: number
  /** 相机 Z 距离（越小锥体越大） */
  cameraZ: number
  /** 注视点 Y = H × lookAtY（通常低于 cameraY） */
  lookAtY: number
  /** 模型组 Y 偏移（负值下移，给顶部标签留空） */
  groupOffsetY: number
  /** 稳定态绕 Y 轴角度（弧度），0 ≈ 正面 */
  rotationY: number
  /** 动画结束后是否自转 */
  autoSpin: boolean
  /** 模型整体缩放 */
  scale: number
  /** 透视 FOV（越小锥体越大） */
  fov: number
}

export const DEFAULT_SHOWCASE_VIEW: PyramidViewConfig = {
  height: 440,
  cameraY: 0.9,
  cameraZ: 13.2,
  lookAtY: 0.26,
  /** 正值上移模型，给底部椭圆地盘留出可视空间 */
  groupOffsetY: 0.12,
  rotationY: 0,
  autoSpin: true,
  scale: 1.0,
  fov: 48,
}

const ROTATE_DURATION = 1.1
const DRAG_THRESHOLD_PX = 5
const PICK_RADIUS_PX = 56

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3)
}

function snapRotation(target: number, current: number) {
  const twoPi = Math.PI * 2
  let diff = target - (current % twoPi)
  if (diff > Math.PI) diff -= twoPi
  if (diff < -Math.PI) diff += twoPi
  return current + diff
}

export default function Pyramid3D({
  onSelect,
  onPyramidNodeSelect,
  layoutActive = false,
  showcase = false,
  compact = false,
  enableZoom = false,
  autoSpin: autoSpinProp,
  skipIntro = false,
  viewConfig,
}: Pyramid3DProps) {
  const showcaseView = showcase
    ? {
        ...DEFAULT_SHOWCASE_VIEW,
        ...viewConfig,
        ...(autoSpinProp !== undefined ? { autoSpin: autoSpinProp } : {}),
      }
    : null
  const allowAutoSpin = autoSpinProp ?? showcaseView?.autoSpin ?? true
  const wrapperRef = useRef<HTMLDivElement>(null)
  const mountRef = useRef<HTMLDivElement>(null)
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([])
  const updateLabelsRef = useRef<(() => void) | null>(null)
  const highlightRef = useRef<((key: PyramidNodeKey | null) => void) | null>(null)
  const rotateToNodeRef = useRef<
    ((key: PyramidNodeKey) => Promise<void>) | null
  >(null)
  const resetSpinRef = useRef<(() => void) | null>(null)
  const handleClickRef = useRef<
    (key: PyramidNodeKey, text: string) => void | Promise<void>
  >(() => {})
  const onSelectRef = useRef(onSelect)
  onSelectRef.current = onSelect
  const onPyramidNodeSelectRef = useRef(onPyramidNodeSelect)
  onPyramidNodeSelectRef.current = onPyramidNodeSelect

  const [active, setActive] = useState<PyramidNodeKey | null>(null)
  const activeRef = useRef<PyramidNodeKey | null>(null)
  activeRef.current = active
  const prevLayoutActiveRef = useRef(layoutActive)

  const handleClick = (key: PyramidNodeKey, text: string) => {
    if (activeRef.current === key) {
      activeRef.current = null
      setActive(null)
      highlightRef.current?.(null)
      onPyramidNodeSelectRef.current?.(null, text)
      return
    }

    activeRef.current = key
    setActive(key)
    highlightRef.current?.(key)
    onPyramidNodeSelectRef.current?.(key, text)
    onSelect?.(key, text)
    void rotateToNodeRef.current?.(key)
  }

  handleClickRef.current = handleClick

  useEffect(() => {
    const wasActive = prevLayoutActiveRef.current
    prevLayoutActiveRef.current = layoutActive
    if (wasActive && !layoutActive && active !== null) {
      activeRef.current = null
      setActive(null)
      highlightRef.current?.(null)
      resetSpinRef.current?.()
    }
  }, [layoutActive, active])

  useEffect(() => {
    const wrapper = wrapperRef.current
    const mount = mountRef.current
    if (!wrapper || !mount) return

    const measure = () => {
      const measuredWidth =
        mount.clientWidth || mount.parentElement?.clientWidth || 0
      const measuredHeight = mount.clientHeight || 0
      return {
        width: measuredWidth || (compact ? 320 : 640),
        height: measuredHeight || (compact ? 170 : showcase ? showcaseView!.height : 440),
      }
    }

    let width = measure().width
    let height = measure().height

    // ── 渲染器 ──────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    mount.appendChild(renderer.domElement)
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.cursor = 'grab'

    // ── 场景 / 相机 ─────────────────────────────────────────
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x05060f, 0.02)

    const camera = new THREE.PerspectiveCamera(
      showcaseView?.fov ?? 46,
      width / height,
      0.1,
      300,
    )
    // ── 几何常量 ────────────────────────────────────────────
    const BASE_R = 4.2
    // 正四面体比例：底面与三个侧面均为正三角形，避免锥体过尖
    const H = BASE_R * Math.SQRT2

    if (showcaseView) {
      camera.position.set(0, H * showcaseView.cameraY, showcaseView.cameraZ)
      camera.lookAt(0, H * showcaseView.lookAtY, 0)
    } else {
      camera.position.set(0, H * 0.36, 14.8)
      camera.lookAt(0, H * 0.4, 0)
    }
    const ANG = -Math.PI / 2 // 让一个面朝向相机

    const tv = (r: number, y: number, i: number) => {
      const a = ANG + i * ((2 * Math.PI) / 3)
      return new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a))
    }

    const BV = [tv(BASE_R, 0, 0), tv(BASE_R, 0, 1), tv(BASE_R, 0, 2)]
    const APEX = new THREE.Vector3(0, H, 0)

    const G = new THREE.Group()
    if (showcaseView) {
      G.position.y = showcaseView.groupOffsetY
      G.rotation.y = showcaseView.rotationY
      G.scale.setScalar(showcaseView.scale)
    } else {
      G.position.y = compact ? 0 : 0.35
    }
    scene.add(G)

    const shaderUniforms: { time: { value: number } }[] = []
    const disposables: { dispose: () => void }[] = []
    const track = <T extends THREE.BufferGeometry | THREE.Material | THREE.Texture>(
      o: T,
    ): T => {
      disposables.push(o)
      return o
    }

    const GOLD = 0xd9ad68
    const GOLD_BRIGHT = 0xffe9c0
    const GOLD_DEEP = 0x6e4f24
    const loader = new THREE.TextureLoader()

    // ── 1. 锥体三个侧面（半透明金玻璃）────────────────────────
    const faces: THREE.Mesh[] = []
    ;([[0, 1], [1, 2], [2, 0]] as const).forEach(([i, j]) => {
      const a = BV[i]
      const b = BV[j]
      const c = APEX
      const geo = track(new THREE.BufferGeometry())
      geo.setAttribute(
        'position',
        new THREE.BufferAttribute(
          new Float32Array([a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z]),
          3,
        ),
      )
      geo.computeVertexNormals()
      const mat = track(
        new THREE.MeshPhongMaterial({
          color: GOLD,
          emissive: 0x3a2a12,
          specular: GOLD_BRIGHT,
          shininess: 90,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
        }),
      )
      const m = new THREE.Mesh(geo, mat)
      m.castShadow = true
      faces.push(m)
      G.add(m)
    })

    // 底面三角（不透明实心金面）
    const baseTriMat = track(
      new THREE.MeshPhongMaterial({
        color: 0x7a5c2c,
        emissive: 0x2a1d0a,
        specular: 0xd9ad68,
        shininess: 50,
        side: THREE.DoubleSide,
      }),
    )
    {
      const geo = track(new THREE.BufferGeometry())
      geo.setAttribute(
        'position',
        new THREE.BufferAttribute(
          new Float32Array([
            BV[0].x, 0, BV[0].z,
            BV[1].x, 0, BV[1].z,
            BV[2].x, 0, BV[2].z,
          ]),
          3,
        ),
      )
      geo.computeVertexNormals()
      const m = new THREE.Mesh(geo, baseTriMat)
      m.position.y = 0.03 // 略抬离底盘，避免共面闪烁
      G.add(m)
    }

    // 底面三角描边（随底座一起出现）
    const baseEdgeMat = track(
      new THREE.LineBasicMaterial({
        color: GOLD_BRIGHT,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
      }),
    )
    {
      const ep: number[] = []
      for (let i = 0; i < 3; i++) {
        const a = BV[i]
        const b = BV[(i + 1) % 3]
        ep.push(a.x, 0, a.z, b.x, 0, b.z)
      }
      const eGeo = track(new THREE.BufferGeometry())
      eGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ep), 3))
      G.add(new THREE.LineSegments(eGeo, baseEdgeMat))
    }

    // ── 2. 两个中间三角形截面（贴切面图，从中心展开浮现）──────
    const SECTIONS = [
      { y: H * 0.3, tex: sliceImg3.src }, // 较低、较大
      { y: H * 0.56, tex: sliceImg2.src }, // 较高、较小
    ]
    const sectionGroups: THREE.Group[] = []
    const sectionMats: THREE.Material[] = []
    SECTIONS.forEach(({ y, tex: texSrc }) => {
      const r = BASE_R * (1 - y / H)
      // 顶点相对截面中心（中心在轴上 (0,0,0)，组再整体抬到 y）
      const v = [0, 1, 2].map((i) => tv(r, 0, i))
      const grp = new THREE.Group()
      grp.position.y = y
      grp.scale.setScalar(0.0001)
      G.add(grp)
      sectionGroups.push(grp)

      const tex = track(loader.load(texSrc))
      tex.colorSpace = THREE.SRGBColorSpace
      const geo = track(new THREE.BufferGeometry())
      geo.setAttribute(
        'position',
        new THREE.BufferAttribute(
          new Float32Array([
            v[0].x, 0, v[0].z,
            v[1].x, 0, v[1].z,
            v[2].x, 0, v[2].z,
          ]),
          3,
        ),
      )
      geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0.5, 1, 0, 0, 1, 0]), 2))
      geo.computeVertexNormals()
      const mat = track(
        new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      )
      sectionMats.push(mat)
      grp.add(new THREE.Mesh(geo, mat))

      // 截面边框
      const ep: number[] = []
      for (let i = 0; i < 3; i++) {
        const a = v[i]
        const b = v[(i + 1) % 3]
        ep.push(a.x, 0, a.z, b.x, 0, b.z)
      }
      const eGeo = track(new THREE.BufferGeometry())
      eGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ep), 3))
      const eMat = track(
        new THREE.LineBasicMaterial({
          color: GOLD_BRIGHT,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
        }),
      )
      sectionMats.push(eMat)
      grp.add(new THREE.LineSegments(eGeo, eMat))
    })

    // ── 3. 底图（半圆切图 → 镜像成完整椭圆）+ 同心光环 + 网格 ──
    const baseDisc = new THREE.Mesh(
      track(new THREE.CircleGeometry(BASE_R * 1.5, 96)),
      track(
        new THREE.MeshPhongMaterial({
          color: 0x2a2010,
          emissive: 0x140d04,
          transparent: true,
          opacity: 0.55,
          side: THREE.DoubleSide,
        }),
      ),
    )
    baseDisc.rotation.x = -Math.PI / 2
    baseDisc.receiveShadow = true
    G.add(baseDisc)

    const BASE_W = BASE_R * 3.0
    const BASE_D = BASE_R * 2.0
    const groundGroup = new THREE.Group()
    groundGroup.position.y = 0.015
    G.add(groundGroup)

    new THREE.TextureLoader().load(
      BASE_IMAGE_SRC,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace
        const mat = track(
          new THREE.MeshBasicMaterial({
            map: tex,
            transparent: true,
            depthWrite: false,
            side: THREE.DoubleSide,
            blending: THREE.AdditiveBlending,
          }),
        )
        const geo = track(new THREE.PlaneGeometry(BASE_W, BASE_D))
        const half = new THREE.Mesh(geo, mat)
        half.rotation.x = -Math.PI / 2
        groundGroup.add(half)
        const halfMirror = new THREE.Mesh(geo, mat)
        halfMirror.rotation.x = -Math.PI / 2
        halfMirror.scale.z = -1
        groundGroup.add(halfMirror)
        ;(baseDisc.material as THREE.MeshPhongMaterial).opacity = 0.25
      },
      undefined,
      () => {
        console.warn(
          '[Pyramid3D] 底图加载失败，已回退到程序化圆盘底座。建议把图另存为 src/assets/base.png 后本地引用。',
        )
      },
    )

    const grid = new THREE.GridHelper(26, 20, 0x6e4f24, 0x241a0c)
    grid.position.y = G.position.y + 0.01
    ;(grid.material as THREE.Material).transparent = true
    ;(grid.material as THREE.Material).opacity = 0.35
    scene.add(grid)

    // ── 4. 中轴线 + 顶端箭头（装进 axisGroup，从底向上生长）────
    const axisGroup = new THREE.Group()
    axisGroup.scale.y = 0.0001
    G.add(axisGroup)

    const axisMat = track(
      new THREE.MeshPhongMaterial({ color: 0xfff3df, emissive: 0x6e4f24, shininess: 300 }),
    )
    // 从底面 y=0 起、到顶端略上方，避免向下穿透底座
    const axisMesh = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.03, 0.03, H + 0.25, 8)),
      axisMat,
    )
    axisMesh.position.set(0, (H + 0.25) / 2, 0)
    axisGroup.add(axisMesh)

    const arrowMat = track(
      new THREE.MeshPhongMaterial({ color: 0xfff3df, emissive: 0x7a5a26 }),
    )
    const arrowBody = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.06, 0.06, 0.18, 8)),
      arrowMat,
    )
    arrowBody.position.y = H + 0.12
    axisGroup.add(arrowBody)
    const arrowHead = new THREE.Mesh(track(new THREE.ConeGeometry(0.17, 0.35, 8)), arrowMat)
    arrowHead.position.y = H + 0.4
    axisGroup.add(arrowHead)

    // ── 5. 流光棱线（自定义 Shader，细管，从底向上生长）────────
    const GLOW_VS = /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `
    const makeFS = (outer: boolean) => /* glsl */ `
      uniform float time;
      uniform float phase;
      uniform vec3 col1;
      uniform vec3 col2;
      varying vec2 vUv;
      void main() {
        float t = fract(vUv.x - time * 0.42 + phase);
        float d1 = (t - 0.15) * 8.0;
        float d2 = (t - 0.58) * 11.0;
        float b1 = exp(-(d1 * d1));
        float b2 = exp(-(d2 * d2)) * 0.55;
        ${outer ? '' : 'float d3 = (t - 0.82) * 16.0; float b3 = exp(-(d3 * d3)) * 0.35;'}
        float g = clamp(b1 + b2 ${outer ? '' : '+ b3'}, 0.0, 1.0);
        gl_FragColor = vec4(mix(col2, col1, g), ${outer ? 'g * 0.22' : '0.35 + g * 0.65'});
      }
    `

    // 每条棱线放进一个 group，scale.y 由动画从 0 长到 1（底座固定，向顶点生长）
    const edgeGroups: THREE.Group[] = []
    BV.forEach((startV, idx) => {
      const curve = new THREE.LineCurve3(startV.clone(), APEX.clone())
      const time = { value: 0 }
      const phase = { value: idx / 3.0 }
      shaderUniforms.push({ time })

      const grp = new THREE.Group()
      grp.scale.y = 0.0001
      G.add(grp)
      edgeGroups.push(grp)

      const innerMat = track(
        new THREE.ShaderMaterial({
          uniforms: {
            time,
            phase,
            col1: { value: new THREE.Color(GOLD_BRIGHT) },
            col2: { value: new THREE.Color(GOLD_DEEP) },
          },
          vertexShader: GLOW_VS,
          fragmentShader: makeFS(false),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      )
      grp.add(new THREE.Mesh(track(new THREE.TubeGeometry(curve, 48, 0.028, 8, false)), innerMat))

      const outerMat = track(
        new THREE.ShaderMaterial({
          uniforms: {
            time,
            phase,
            col1: { value: new THREE.Color(0xc89a52) },
            col2: { value: new THREE.Color(0x140d04) },
          },
          vertexShader: GLOW_VS,
          fragmentShader: makeFS(true),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      )
      grp.add(new THREE.Mesh(track(new THREE.TubeGeometry(curve, 48, 0.11, 8, false)), outerMat))
    })

    // ── 6. 锚点标记球（标签对应的 3D 位置）──────────────────
    const anchorLocal: Record<PyramidNodeKey, THREE.Vector3> = {
      axis: new THREE.Vector3(0, H + 0.75, 0), // 顶端
      topic: APEX.clone().lerp(BV[2], 0.5), // 左前棱中点
      essence: BV[0].clone(), // 后侧底角（第三个底部支点）
      trend: BV[2].clone(), // 前左底点
      model: BV[1].clone(), // 前右底点
    }

    const markers: Record<PyramidNodeKey, THREE.Mesh> = {} as Record<
      PyramidNodeKey,
      THREE.Mesh
    >
    LABELS.forEach(({ key }) => {
      const mat = track(
        new THREE.MeshBasicMaterial({
          color: GOLD_BRIGHT,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
        }),
      )
      const mk = new THREE.Mesh(track(new THREE.SphereGeometry(0.12, 16, 16)), mat)
      mk.position.copy(anchorLocal[key])
      markers[key] = mk
      G.add(mk)
    })

    // ── 7. 金色粒子（聚拢上升，开场后期淡入）────────────────
    const PCOUNT = 380
    const pData: { angle: number; fracR: number; speed: number; yOff: number }[] = []
    const pPos = new Float32Array(PCOUNT * 3)
    for (let i = 0; i < PCOUNT; i++) {
      const angle = Math.random() * Math.PI * 2
      const fracR = Math.sqrt(Math.random()) * 0.78
      const speed = 0.35 + Math.random() * 1.1
      const yOff = Math.random() * H
      pData.push({ angle, fracR, speed, yOff })
      const r = BASE_R * (1 - yOff / H) * fracR
      pPos[i * 3] = r * Math.cos(angle)
      pPos[i * 3 + 1] = yOff
      pPos[i * 3 + 2] = r * Math.sin(angle)
    }
    const pGeo = track(new THREE.BufferGeometry())
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    const pMat = track(
      new THREE.PointsMaterial({
        color: 0xffd98a,
        size: 0.07,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    )
    G.add(new THREE.Points(pGeo, pMat))

    // ── 8. 光源 ─────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0x2a2415, 1.4))
    const sun = new THREE.DirectionalLight(0xffe9c0, 2.0)
    sun.position.set(8, 18, 10)
    sun.castShadow = true
    sun.shadow.mapSize.set(2048, 2048)
    Object.assign(sun.shadow.camera, {
      near: 0.5,
      far: 55,
      left: -14,
      right: 14,
      top: 20,
      bottom: -5,
    })
    scene.add(sun)
    const innerLight = new THREE.PointLight(0xffb860, 2.8, 16)
    innerLight.position.set(0, H * 0.38, 0)
    G.add(innerLight)
    const topLight = new THREE.PointLight(0xffd98a, 1.6, 10)
    topLight.position.set(0, H, 0)
    G.add(topLight)

    let labelIntro = 0
    const proj = new THREE.Vector3()
    let rotateAnim: {
      from: number
      to: number
      start: number
      resolve: () => void
    } | null = null

    // ── 9. 交互（拖拽 / 缩放 / 点击拾取 / 自动旋转）────────────
    let isDragging = false
    let pointerDown = false
    let dragStarted = false
    let downX = 0
    let downY = 0
    let lastX = 0
    let lastY = 0
    let autoSpin = true
    let userInterrupted = false
    let spinTimer: ReturnType<typeof setTimeout> | null = null
    const cvs = renderer.domElement
    const enableDrag = !showcase
    const enableLabelClick =
      !compact &&
      (!showcase ||
        !!onSelectRef.current || !!onPyramidNodeSelectRef.current)
    const enablePick = enableLabelClick && showcase
    cvs.style.cursor = enableDrag ? 'grab' : enablePick ? 'pointer' : 'default'
    cvs.style.touchAction = enableDrag || enableZoom ? 'none' : 'auto'
    cvs.style.pointerEvents = enableDrag || enableZoom ? 'auto' : 'none'

    const cancelRotateAnim = () => {
      if (!rotateAnim) return
      rotateAnim.resolve()
      rotateAnim = null
    }

    resetSpinRef.current = () => {
      cancelRotateAnim()
      isDragging = false
      pointerDown = false
      dragStarted = false
      userInterrupted = false
      autoSpin = true
      if (spinTimer) clearTimeout(spinTimer)
      spinTimer = null
      cvs.style.cursor = 'grab'
    }

    const pickNodeAt = (clientX: number, clientY: number): PyramidNodeKey | null => {
      if (labelIntro < 0.9) return null
      const rect = cvs.getBoundingClientRect()
      const px = clientX - rect.left
      const py = clientY - rect.top
      let bestKey: PyramidNodeKey | null = null
      let bestDist = Infinity

      LABELS.forEach(({ key }) => {
        markers[key].getWorldPosition(proj)
        proj.project(camera)
        if (proj.z >= 1) return
        const sx = (proj.x * 0.5 + 0.5) * width
        const sy = (-proj.y * 0.5 + 0.5) * height
        const dist = Math.hypot(px - sx, py - sy)
        if (dist <= PICK_RADIUS_PX && dist < bestDist) {
          bestDist = dist
          bestKey = key
        }
      })

      return bestKey
    }

    const beginDrag = () => {
      if (dragStarted) return
      dragStarted = true
      isDragging = true
      cancelRotateAnim()
      autoSpin = false
      userInterrupted = true
      if (spinTimer) clearTimeout(spinTimer)
      cvs.style.cursor = 'grabbing'
    }

    const applyDrag = (x: number, y: number) => {
      G.rotation.y += (x - lastX) * 0.016
      G.rotation.x = Math.max(-0.5, Math.min(0.5, G.rotation.x + (y - lastY) * 0.01))
      lastX = x
      lastY = y
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      pointerDown = true
      dragStarted = false
      downX = e.clientX
      downY = e.clientY
      lastX = e.clientX
      lastY = e.clientY
      wrapper.setPointerCapture(e.pointerId)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!pointerDown) return
      if (!dragStarted) {
        const moved = Math.hypot(e.clientX - downX, e.clientY - downY)
        if (moved < DRAG_THRESHOLD_PX) return
        beginDrag()
      }
      applyDrag(e.clientX, e.clientY)
    }

    const onPointerUp = (e: PointerEvent) => {
      if (!pointerDown) return
      if (wrapper.hasPointerCapture(e.pointerId)) {
        wrapper.releasePointerCapture(e.pointerId)
      }
      pointerDown = false

      if (dragStarted) {
        isDragging = false
        dragStarted = false
        cvs.style.cursor = 'grab'
        if (spinTimer) clearTimeout(spinTimer)
        spinTimer = setTimeout(() => {
          autoSpin = true
        }, 2800)
        return
      }

      const picked = pickNodeAt(e.clientX, e.clientY)
      if (picked) {
        const label = LABELS.find((l) => l.key === picked)
        if (label) void handleClickRef.current(label.key, label.text)
      }
    }

    const onPointerCancel = (e: PointerEvent) => {
      if (wrapper.hasPointerCapture(e.pointerId)) {
        wrapper.releasePointerCapture(e.pointerId)
      }
      pointerDown = false
      isDragging = false
      dragStarted = false
      cvs.style.cursor = 'grab'
    }

    const wheel = (e: WheelEvent) => {
      camera.position.z = Math.max(9, Math.min(30, camera.position.z + e.deltaY * 0.02))
      e.preventDefault()
    }

    const onPickPointerUp = (e: PointerEvent) => {
      if (e.button !== 0) return
      const picked = pickNodeAt(e.clientX, e.clientY)
      if (picked) {
        const label = LABELS.find((l) => l.key === picked)
        if (label) void handleClickRef.current(label.key, label.text)
      }
    }

    if (enableDrag) {
      wrapper.addEventListener('pointerdown', onPointerDown)
      wrapper.addEventListener('pointermove', onPointerMove)
      wrapper.addEventListener('pointerup', onPointerUp)
      wrapper.addEventListener('pointercancel', onPointerCancel)
    } else if (enablePick && compact) {
      // 窄容器无 HTML 标签，用拾取；全尺寸由标签 onClick 处理，避免重复触发导致弹窗闪关
      wrapper.addEventListener('pointerup', onPickPointerUp)
    }
    if (enableZoom) {
      cvs.addEventListener('wheel', wheel, { passive: false })
    }

    // ── 高亮控制 ────────────────────────────────────────────
    let highlighted: PyramidNodeKey | null = null
    highlightRef.current = (key) => {
      highlighted = key
    }

    // ── 标签投影更新（随锥体旋转，不做屏幕位移）────────────────
    updateLabelsRef.current = () => {
      LABELS.forEach(({ key }, idx) => {
        const el = labelRefs.current[idx]
        if (!el) return
        markers[key].getWorldPosition(proj)
        proj.project(camera)
        const visible = proj.z < 1 && labelIntro > 0.01
        const sx = (proj.x * 0.5 + 0.5) * width
        const sy = (-proj.y * 0.5 + 0.5) * height
        el.style.transform = `translate(-50%, -50%) translate(${sx}px, ${sy}px)`
        el.style.opacity = visible ? String(labelIntro) : '0'
        el.style.pointerEvents =
          visible && labelIntro > 0.9 && enableLabelClick ? 'auto' : 'none'
      })
    }

    // ── 缓动 ────────────────────────────────────────────────
    const smooth = (e0: number, e1: number, x: number) => {
      const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)))
      return t * t * (3 - 2 * t)
    }

    // ── 节点旋转动画（转到右侧商业模式位）────────────────────
    rotateToNodeRef.current = (key) =>
      new Promise((resolve) => {
        cancelRotateAnim()
        const targetY = snapRotation(NODE_TARGET_Y[key], G.rotation.y)
        if (Math.abs(targetY - G.rotation.y) < 0.02) {
          resolve()
          return
        }
        autoSpin = false
        userInterrupted = true
        if (spinTimer) clearTimeout(spinTimer)
        rotateAnim = {
          from: G.rotation.y,
          to: targetY,
          start: clock,
          resolve,
        }
      })

    // ── 动画循环 ────────────────────────────────────────────
    let clock = skipIntro ? 99 : 0
    let raf = 0
    const animate = () => {
      raf = requestAnimationFrame(animate)
      clock += 0.016

      // ① 底座描边淡入（底面不透明，开场即在）
      const baseIn = smooth(0, 0.6, clock)
      baseEdgeMat.opacity = baseIn * 0.7

      // ② 旋转：底角 snap 动画 / 开场自转 / 拖拽后恢复自转
      if (rotateAnim && !isDragging) {
        const t = Math.min(1, (clock - rotateAnim.start) / ROTATE_DURATION)
        const eased = easeOutCubic(t)
        G.rotation.y = rotateAnim.from + (rotateAnim.to - rotateAnim.from) * eased
        if (t >= 1) {
          G.rotation.y = rotateAnim.to
          rotateAnim.resolve()
          rotateAnim = null
        }
      } else if (!userInterrupted && allowAutoSpin) {
        if (clock > T_ROTATE) G.rotation.y += 0.006
      } else if (autoSpin && !isDragging && allowAutoSpin) {
        G.rotation.y += 0.006
      }

      // ③ 棱线由底向上生长（三条错峰）+ 侧面渐显
      edgeGroups.forEach((grp, idx) => {
        const g = smooth(T_EDGE + idx * 0.28, T_EDGE + idx * 0.28 + 0.9, clock)
        grp.scale.y = Math.max(0.0001, g)
      })
      const faceIn = smooth(T_EDGE + 0.4, T_EDGE + 1.8, clock)
      faces.forEach((f) => {
        const m = f.material as THREE.MeshPhongMaterial
        m.opacity = (highlighted ? 0.13 : 0.18) * faceIn
      })

      // ④ 中轴从底向上延伸到顶点
      axisGroup.scale.y = Math.max(0.0001, smooth(T_AXIS, T_AXIS + 1.0, clock))

      // ⑤ 两个截面从中心展开浮现
      sectionGroups.forEach((grp, idx) => {
        const s = smooth(T_SECTION + idx * 0.4, T_SECTION + idx * 0.4 + 0.7, clock)
        grp.scale.setScalar(Math.max(0.0001, s))
      })
      const sectionOpacity = smooth(T_SECTION, T_SECTION + 1.1, clock)
      sectionMats.forEach((m) => {
        m.opacity = (m instanceof THREE.LineBasicMaterial ? 0.7 : 0.95) * sectionOpacity
      })

      // ⑥ 粒子聚拢淡入
      pMat.opacity = smooth(T_PARTICLE, T_PARTICLE + 1.2, clock) * 0.7

      // 标签淡入
      labelIntro = smooth(T_LABEL, T_LABEL + 1.0, clock)

      // 流光 / 灯光呼吸
      shaderUniforms.forEach((u) => {
        u.time.value = clock
      })
      innerLight.intensity = 2.4 + Math.sin(clock * 1.9) * 0.7
      topLight.intensity = 1.4 + Math.sin(clock * 1.3 + 1.2) * 0.4

      // 标记球：选中放大脉动
      LABELS.forEach(({ key }) => {
        const mk = markers[key]
        const isOn = key === highlighted
        const pulse = isOn ? 1.6 + Math.sin(clock * 6) * 0.45 : 1
        mk.scale.setScalar(pulse)
        ;(mk.material as THREE.MeshBasicMaterial).opacity = (isOn ? 1 : 0.85) * labelIntro
      })

      // 粒子上升
      const pos = pGeo.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < PCOUNT; i++) {
        const p = pData[i]
        const y = (p.yOff + clock * p.speed * 0.5) % H
        const r = BASE_R * (1 - y / H) * p.fracR
        pos.array[i * 3] = r * Math.cos(p.angle)
        pos.array[i * 3 + 1] = y
        pos.array[i * 3 + 2] = r * Math.sin(p.angle)
      }
      pos.needsUpdate = true

      renderer.render(scene, camera)
      updateLabelsRef.current?.()
    }
    animate()

    // ── 自适应尺寸 ──────────────────────────────────────────
    const onResize = () => {
      if (!mount) return
      const next = measure()
      if (next.width <= 0 || next.height <= 0) return
      width = next.width
      height = next.height
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    const ro = new ResizeObserver(onResize)
    ro.observe(mount)
    if (mount.parentElement) ro.observe(mount.parentElement)

    // 首次布局可能尚未完成，延迟再量一次避免 canvas 被缩成 0 宽
    requestAnimationFrame(() => {
      onResize()
      requestAnimationFrame(onResize)
    })

    // ── 清理 ────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(raf)
      if (spinTimer) clearTimeout(spinTimer)
      ro.disconnect()
      if (enableDrag) {
        wrapper.removeEventListener('pointerdown', onPointerDown)
        wrapper.removeEventListener('pointermove', onPointerMove)
        wrapper.removeEventListener('pointerup', onPointerUp)
        wrapper.removeEventListener('pointercancel', onPointerCancel)
      } else if (enablePick && compact) {
        wrapper.removeEventListener('pointerup', onPickPointerUp)
      }
      if (enableZoom) {
        cvs.removeEventListener('wheel', wheel)
      }
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      if (cvs.parentNode === mount) mount.removeChild(cvs)
      updateLabelsRef.current = null
      highlightRef.current = null
      rotateToNodeRef.current = null
      resetSpinRef.current = null
    }
  }, [compact, showcase, enableZoom, autoSpinProp, skipIntro, viewConfig])

  return (
    <div
      ref={wrapperRef}
      style={showcase ? { height: showcaseView!.height } : undefined}
      className={`relative mx-auto w-full ${
        showcase ? '' : 'touch-none'
      } ${
        compact
          ? 'h-[170px] max-w-full'
          : showcase
            ? 'max-w-[640px] overflow-visible pb-2'
            : 'h-[440px] max-w-[640px]'
      }`}
    >
      <div
        ref={mountRef}
        className="absolute inset-0"
      />
      {!compact &&
        LABELS.map(({ key, text }, idx) => (
          <span
            key={key}
            ref={(el) => {
              labelRefs.current[idx] = el
            }}
            role="button"
            tabIndex={0}
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation()
              void handleClick(key, text)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                void handleClick(key, text)
              }
            }}
            className={`absolute left-0 top-0 z-10 cursor-pointer select-none whitespace-nowrap rounded-md px-2 py-1 text-[19px] font-medium leading-none transition-[color,background-color,box-shadow,scale] duration-200 ${
              active === key
                ? 'scale-110 bg-[#b4885d]/15 text-[#ffeede] shadow-[0_0_18px_rgba(255,222,170,0.45)] ring-1 ring-[#ffd98a]/60'
                : 'text-transparent hover:scale-105'
            }`}
            style={{
              backgroundImage:
                active === key ? undefined : 'linear-gradient(90deg,#ffeede,#b4885d)',
              WebkitBackgroundClip: active === key ? undefined : 'text',
              backgroundClip: active === key ? undefined : 'text',
              textShadow: '0 3px 3px rgba(0,0,0,0.25)',
              willChange: 'transform, opacity',
            }}
          >
            {text}
          </span>
        ))}
    </div>
  )
}
