'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

import sliceImg1 from '@/assets/1.png'
import sliceImg2 from '@/assets/2.png'
import sliceImg3 from '@/assets/3.png'

/**
 * 解构三角锥 — 3D Canvas 版（金色 / 香槟金质感）
 *
 * 由 glowing_pyramid.html 的 Three.js 方案演化而来：
 *  - 半透明金色锥体 + 流光棱线
 *  - 三层水平截面（贴图来自 1/2/3.png 三张切面图）
 *  - 金色底座圆盘 + 同心光环 + 网格
 *  - 自动旋转 / 拖拽旋转 / 滚轮缩放
 *  - 5 个文字标签跟随 3D 锚点投影，可点击高亮并触发 onSelect 回调
 */

export type PyramidNodeKey =
  | 'axis'
  | 'topic'
  | 'essence'
  | 'trend'
  | 'model'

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
 * 注意：figma.com/api/mcp/asset 链接是临时的、且通常没有 CORS 头，
 * WebGL 贴图可能加载失败 —— 失败时会自动回退到程序化金色圆盘。
 * 想长期稳定：把这张图另存到 src/assets/base.png，然后把下面这行改成
 *   import baseImg from '@/assets/base.png'  →  BASE_IMAGE_SRC = baseImg.src
 */
const BASE_IMAGE_SRC =
  'https://www.figma.com/api/mcp/asset/1b6cc167-84da-49d0-8cfd-dd201be220c9'

interface Pyramid3DProps {
  /** 点击某个标签时触发，回传节点 key 与文字 */
  onSelect?: (node: PyramidNodeKey, text: string) => void
}

export default function Pyramid3D({ onSelect }: Pyramid3DProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const labelRefs = useRef<(HTMLButtonElement | null)[]>([])
  // 由动画循环写入：把每个锚点投影到屏幕坐标，再更新对应标签的位置/可见度
  const updateLabelsRef = useRef<(() => void) | null>(null)
  // 由点击处理写入：高亮某个节点对应的 3D 元素
  const highlightRef = useRef<((key: PyramidNodeKey | null) => void) | null>(null)

  const [active, setActive] = useState<PyramidNodeKey | null>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    let width = mount.clientWidth
    let height = mount.clientHeight || 520

    // ── 渲染器 ──────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    mount.appendChild(renderer.domElement)
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.cursor = 'grab'

    // ── 场景 / 相机 ─────────────────────────────────────────
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x05060f, 0.02)

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 300)
    camera.position.set(0, 6.5, 21)
    camera.lookAt(0, 4, 0)

    // ── 几何常量 ────────────────────────────────────────────
    const BASE_R = 3.2
    const H = 8.5
    // 让一个「面」朝向相机（前侧两个底点对应 时代趋势 / 商业模式）
    const ANG = -Math.PI / 2

    const tv = (r: number, y: number, i: number) => {
      const a = ANG + i * ((2 * Math.PI) / 3)
      return new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a))
    }

    const BV = [tv(BASE_R, 0, 0), tv(BASE_R, 0, 1), tv(BASE_R, 0, 2)]
    const APEX = new THREE.Vector3(0, H, 0)

    const G = new THREE.Group()
    G.position.y = -1.5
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
          opacity: 0.18,
          side: THREE.DoubleSide,
        }),
      )
      const m = new THREE.Mesh(geo, mat)
      m.castShadow = true
      faces.push(m)
      G.add(m)
    })

    // 底面三角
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
      const mat = track(
        new THREE.MeshPhongMaterial({
          color: 0x4a3a1c,
          transparent: true,
          opacity: 0.32,
          side: THREE.DoubleSide,
        }),
      )
      G.add(new THREE.Mesh(geo, mat))
    }

    // ── 2. 三层水平截面（贴图来自 1/2/3.png）──────────────────
    const sliceTextures = [sliceImg1.src, sliceImg2.src, sliceImg3.src]
    const loader = new THREE.TextureLoader()
    const LAYER_Y = [H * 0.18, H * 0.44, H * 0.7]
    const sliceMeshes: THREE.Mesh[] = []

    LAYER_Y.forEach((y, li) => {
      const r = BASE_R * (1 - y / H)
      const v = [0, 1, 2].map((i) => tv(r, y, i))

      const tex = track(loader.load(sliceTextures[li]))
      tex.colorSpace = THREE.SRGBColorSpace

      const geo = track(new THREE.BufferGeometry())
      geo.setAttribute(
        'position',
        new THREE.BufferAttribute(
          new Float32Array([
            v[0].x, y, v[0].z,
            v[1].x, y, v[1].z,
            v[2].x, y, v[2].z,
          ]),
          3,
        ),
      )
      // UV：把切面图映射到三角形上
      geo.setAttribute(
        'uv',
        new THREE.BufferAttribute(new Float32Array([0.5, 1, 0, 0, 1, 0]), 2),
      )
      geo.computeVertexNormals()

      const mat = track(
        new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          opacity: 0.92,
          side: THREE.DoubleSide,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      )
      const mesh = new THREE.Mesh(geo, mat)
      sliceMeshes.push(mesh)
      G.add(mesh)

      // 截面边框
      const ep: number[] = []
      for (let i = 0; i < 3; i++) {
        const a = v[i]
        const b = v[(i + 1) % 3]
        ep.push(a.x, y, a.z, b.x, y, b.z)
      }
      const eGeo = track(new THREE.BufferGeometry())
      eGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ep), 3))
      const eMat = track(
        new THREE.LineBasicMaterial({
          color: GOLD_BRIGHT,
          transparent: true,
          opacity: 0.7,
          blending: THREE.AdditiveBlending,
        }),
      )
      G.add(new THREE.LineSegments(eGeo, eMat))
    })

    // ── 3. 底图（半圆切图 → 镜像成完整椭圆）+ 同心光环 + 网格 ──
    // 暗色衬底圆盘，提供深度并作为底图加载失败时的回退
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

    // 底图椭圆：底图是「半圆」，用两块沿直径镜像的平面拼成完整椭圆
    const BASE_W = BASE_R * 3.0 // 椭圆长轴方向尺寸
    const BASE_D = BASE_R * 2.0 // 椭圆短轴（透视进深）尺寸
    const groundGroup = new THREE.Group()
    groundGroup.position.y = 0.015 // 略高于衬底，避免 z-fighting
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
        // 上半（原图）
        const half = new THREE.Mesh(geo, mat)
        half.rotation.x = -Math.PI / 2
        groundGroup.add(half)
        // 下半（沿直径镜像 → 拼成完整椭圆）
        const halfMirror = new THREE.Mesh(geo, mat)
        halfMirror.rotation.x = -Math.PI / 2
        halfMirror.scale.z = -1 // 镜像进深方向，补齐另一半
        groundGroup.add(halfMirror)
        // 底图加载成功后，衬底盘调暗收敛
        ;(baseDisc.material as THREE.MeshPhongMaterial).opacity = 0.25
      },
      undefined,
      () => {
        // 加载失败（链接过期 / 跨域被拦）：保留程序化金色衬底圆盘
        console.warn('[Pyramid3D] 底图加载失败，已回退到程序化圆盘底座。建议把图另存为 src/assets/base.png 后本地引用。')
      },
    )

    ;[1.5, 1.32, 1.14].forEach((mult, ri) => {
      const ring = new THREE.Mesh(
        track(new THREE.TorusGeometry(BASE_R * mult, 0.05 - ri * 0.01, 8, 96)),
        track(
          new THREE.MeshPhongMaterial({
            color: GOLD,
            emissive: ri === 0 ? 0x4a3414 : 0x2a1d0a,
            shininess: 220,
          }),
        ),
      )
      ring.rotation.x = Math.PI / 2
      G.add(ring)
    })

    const grid = new THREE.GridHelper(26, 20, 0x6e4f24, 0x241a0c)
    grid.position.y = G.position.y + 0.01
    ;(grid.material as THREE.Material).transparent = true
    ;(grid.material as THREE.Material).opacity = 0.35
    scene.add(grid)

    // ── 4. 中轴线 + 顶端箭头 ─────────────────────────────────
    const axisMat = track(
      new THREE.MeshPhongMaterial({
        color: 0xfff3df,
        emissive: 0x6e4f24,
        shininess: 300,
      }),
    )
    const axisMesh = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.04, 0.04, H + 2.2, 8)),
      axisMat,
    )
    axisMesh.position.set(0, H / 2 + 0.1, 0)
    G.add(axisMesh)

    const arrowMat = track(
      new THREE.MeshPhongMaterial({ color: 0xfff3df, emissive: 0x7a5a26 }),
    )
    const arrowBody = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.08, 0.08, 0.45, 8)),
      arrowMat,
    )
    arrowBody.position.y = H + 0.22
    G.add(arrowBody)
    const arrowHead = new THREE.Mesh(
      track(new THREE.ConeGeometry(0.23, 0.8, 8)),
      arrowMat,
    )
    arrowHead.position.y = H + 0.84
    G.add(arrowHead)

    // ── 5. 流光棱线（自定义 Shader）─────────────────────────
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

    BV.forEach((startV, idx) => {
      const curve = new THREE.LineCurve3(startV.clone(), APEX.clone())
      const time = { value: 0 }
      const phase = { value: idx / 3.0 }
      shaderUniforms.push({ time })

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
      G.add(
        new THREE.Mesh(track(new THREE.TubeGeometry(curve, 50, 0.055, 8, false)), innerMat),
      )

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
      G.add(
        new THREE.Mesh(track(new THREE.TubeGeometry(curve, 50, 0.22, 8, false)), outerMat),
      )
    })

    // 底边框
    {
      const ep: number[] = []
      for (let i = 0; i < 3; i++) {
        const a = BV[i]
        const b = BV[(i + 1) % 3]
        ep.push(a.x, 0, a.z, b.x, 0, b.z)
      }
      const eGeo = track(new THREE.BufferGeometry())
      eGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ep), 3))
      G.add(
        new THREE.LineSegments(
          eGeo,
          track(
            new THREE.LineBasicMaterial({
              color: GOLD,
              transparent: true,
              opacity: 0.6,
              blending: THREE.AdditiveBlending,
            }),
          ),
        ),
      )
    }

    // ── 6. 锚点标记球（标签对应的 3D 位置）──────────────────
    const anchorLocal: Record<PyramidNodeKey, THREE.Vector3> = {
      axis: new THREE.Vector3(0, H + 1.25, 0),
      topic: APEX.clone().lerp(BV[2], 0.5), // 左前棱中点
      essence: APEX.clone().lerp(BV[1], 0.5), // 右前棱中点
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
      const mk = new THREE.Mesh(track(new THREE.SphereGeometry(0.13, 16, 16)), mat)
      mk.position.copy(anchorLocal[key])
      markers[key] = mk
      G.add(mk)
    })

    // ── 7. 金色粒子上升 ─────────────────────────────────────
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
    G.add(
      new THREE.Points(
        pGeo,
        track(
          new THREE.PointsMaterial({
            color: 0xffd98a,
            size: 0.07,
            transparent: true,
            opacity: 0.7,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          }),
        ),
      ),
    )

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

    // ── 9. 交互（拖拽 / 缩放 / 自动旋转）────────────────────
    let isDragging = false
    let lastX = 0
    let lastY = 0
    let autoSpin = true
    let spinTimer: ReturnType<typeof setTimeout> | null = null
    const cvs = renderer.domElement

    const onDown = (x: number, y: number) => {
      isDragging = true
      autoSpin = false
      if (spinTimer) clearTimeout(spinTimer)
      lastX = x
      lastY = y
      cvs.style.cursor = 'grabbing'
    }
    const onMove = (x: number, y: number) => {
      if (!isDragging) return
      G.rotation.y += (x - lastX) * 0.013
      G.rotation.x = Math.max(-0.5, Math.min(0.5, G.rotation.x + (y - lastY) * 0.009))
      lastX = x
      lastY = y
    }
    const onUp = () => {
      isDragging = false
      cvs.style.cursor = 'grab'
      spinTimer = setTimeout(() => {
        autoSpin = true
      }, 2800)
    }

    const md = (e: MouseEvent) => onDown(e.clientX, e.clientY)
    const mm = (e: MouseEvent) => onMove(e.clientX, e.clientY)
    const mu = () => onUp()
    const ml = () => {
      isDragging = false
    }
    const wheel = (e: WheelEvent) => {
      camera.position.z = Math.max(11, Math.min(34, camera.position.z + e.deltaY * 0.02))
      e.preventDefault()
    }
    const ts = (e: TouchEvent) => onDown(e.touches[0].clientX, e.touches[0].clientY)
    const tm = (e: TouchEvent) => {
      if (!isDragging) return
      onMove(e.touches[0].clientX, e.touches[0].clientY)
      e.preventDefault()
    }
    const te = () => onUp()

    cvs.addEventListener('mousedown', md)
    cvs.addEventListener('mousemove', mm)
    cvs.addEventListener('mouseup', mu)
    cvs.addEventListener('mouseleave', ml)
    cvs.addEventListener('wheel', wheel, { passive: false })
    cvs.addEventListener('touchstart', ts, { passive: true })
    cvs.addEventListener('touchmove', tm, { passive: false })
    cvs.addEventListener('touchend', te)

    // ── 标签投影更新 ────────────────────────────────────────
    const proj = new THREE.Vector3()
    updateLabelsRef.current = () => {
      LABELS.forEach(({ key }, idx) => {
        const el = labelRefs.current[idx]
        if (!el) return
        markers[key].getWorldPosition(proj)
        proj.project(camera)
        const visible = proj.z < 1
        const sx = (proj.x * 0.5 + 0.5) * width
        const sy = (-proj.y * 0.5 + 0.5) * height
        el.style.transform = `translate(-50%, -50%) translate(${sx}px, ${sy}px)`
        el.style.opacity = visible ? '1' : '0'
        el.style.pointerEvents = visible ? 'auto' : 'none'
      })
    }

    // ── 高亮控制 ────────────────────────────────────────────
    let highlighted: PyramidNodeKey | null = null
    highlightRef.current = (key) => {
      highlighted = key
    }

    // ── 动画循环 ────────────────────────────────────────────
    let clock = 0
    let raf = 0
    const animate = () => {
      raf = requestAnimationFrame(animate)
      clock += 0.016
      if (autoSpin) G.rotation.y += 0.006
      shaderUniforms.forEach((u) => {
        u.time.value = clock
      })
      innerLight.intensity = 2.4 + Math.sin(clock * 1.9) * 0.7
      topLight.intensity = 1.4 + Math.sin(clock * 1.3 + 1.2) * 0.4

      // 标记球：选中项放大并强烈脉动
      LABELS.forEach(({ key }) => {
        const mk = markers[key]
        const isOn = key === highlighted
        const pulse = isOn ? 1.6 + Math.sin(clock * 6) * 0.45 : 1
        mk.scale.setScalar(pulse)
        ;(mk.material as THREE.MeshBasicMaterial).opacity = isOn ? 1 : 0.85
      })
      // 选中棱线/截面的轻微高亮（让对应面更亮）
      faces.forEach((f, i) => {
        const m = f.material as THREE.MeshPhongMaterial
        m.opacity = highlighted ? 0.13 : 0.18
        void i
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
      width = mount.clientWidth
      height = mount.clientHeight || 520
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    const ro = new ResizeObserver(onResize)
    ro.observe(mount)

    // ── 清理 ────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(raf)
      if (spinTimer) clearTimeout(spinTimer)
      ro.disconnect()
      cvs.removeEventListener('mousedown', md)
      cvs.removeEventListener('mousemove', mm)
      cvs.removeEventListener('mouseup', mu)
      cvs.removeEventListener('mouseleave', ml)
      cvs.removeEventListener('wheel', wheel)
      cvs.removeEventListener('touchstart', ts)
      cvs.removeEventListener('touchmove', tm)
      cvs.removeEventListener('touchend', te)
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      if (cvs.parentNode === mount) mount.removeChild(cvs)
      updateLabelsRef.current = null
      highlightRef.current = null
    }
  }, [])

  const handleClick = (key: PyramidNodeKey, text: string) => {
    const next = active === key ? null : key
    setActive(next)
    highlightRef.current?.(next)
    if (next) onSelect?.(key, text)
  }

  return (
    <div className="relative mx-auto h-[520px] w-full max-w-[640px]">
      <div ref={mountRef} className="absolute inset-0" />
      {LABELS.map(({ key, text }, idx) => (
        <button
          key={key}
          type="button"
          ref={(el) => {
            labelRefs.current[idx] = el
          }}
          onClick={() => handleClick(key, text)}
          className={`absolute left-0 top-0 select-none whitespace-nowrap rounded-md px-2 py-1 text-[19px] font-medium leading-none transition-all duration-200 ${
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
        </button>
      ))}
    </div>
  )
}
