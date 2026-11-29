import { onMounted, onBeforeUnmount, ref } from 'vue'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** One visible, capped-DPR renderer per scene. Suspends work when offscreen. */
export function useThreeScene(container, { variant = 'hero' } = {}) {
  const supported = ref(true)
  let renderer, scene, camera, frame, observer, resizeObserver, context
  let visible = false
  let needsRender = true
  const pointer = new THREE.Vector2()
  const cleanups = []
  const resources = new Set()

  onMounted(() => {
    const el = container.value
    if (!el) return
    const mobile = window.matchMedia('(max-width: 767px)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl2', {
        alpha: true,
        antialias: !mobile,
        powerPreference: 'low-power'
      })
      if (!gl) {
        supported.value = false
        return
      }
      renderer = new THREE.WebGLRenderer({
        canvas,
        context: gl,
        alpha: true,
        antialias: !mobile,
        powerPreference: 'low-power'
      })
    } catch {
      supported.value = false
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.75))
    renderer.setClearColor(0x050816, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.domElement.setAttribute('aria-hidden', 'true')
    el.appendChild(renderer.domElement)
    const onContextLost = (event) => {
      event.preventDefault()
      supported.value = false
      visible = false
      renderer.domElement.style.display = 'none'
    }
    renderer.domElement.addEventListener('webglcontextlost', onContextLost)
    cleanups.push(() => renderer.domElement.removeEventListener('webglcontextlost', onContextLost))
    scene = new THREE.Scene()
    camera = new THREE.PerspectiveCamera(36, 1, 0.1, 65)
    camera.position.set(0, 0, variant === 'hero' ? 9.2 : 10.4)

    if (variant === 'hero') {
      const environment = new RoomEnvironment()
      const pmrem = new THREE.PMREMGenerator(renderer)
      const envTarget = pmrem.fromScene(environment, 0.04)
      scene.environment = envTarget.texture
      environment.dispose()
      pmrem.dispose()
      cleanups.push(() => envTarget.dispose())
    }

    const root = new THREE.Group()
    scene.add(root)
    const sculpture = new THREE.Group()
    root.add(sculpture)
    const geo = (value) => {
      resources.add(value)
      return value
    }
    const mat = (value) => {
      resources.add(value)
      return value
    }

    if (variant === 'hero') {
      const material = mat(
        new THREE.MeshPhysicalMaterial({
          color: '#c1b1ff',
          metalness: 0.95,
          roughness: 0.17,
          iridescence: 0.95,
          iridescenceIOR: 1.4,
          iridescenceThicknessRange: [100, 500],
          clearcoat: 1,
          clearcoatRoughness: 0.12,
          envMapIntensity: 2.8
        })
      )
      const knot = new THREE.Mesh(
        geo(new THREE.TorusKnotGeometry(1.22, 0.4, mobile ? 128 : 240, mobile ? 24 : 40, 2, 3)),
        material
      )
      knot.rotation.set(0.3, -0.4, -0.35)
      sculpture.add(knot)
      const darkMaterial = mat(
        new THREE.MeshPhysicalMaterial({
          color: '#343370',
          metalness: 0.95,
          roughness: 0.21,
          envMapIntensity: 1.4
        })
      )
      const core = new THREE.Mesh(geo(new THREE.SphereGeometry(0.53, 32, 24)), darkMaterial)
      sculpture.add(core)

      // Hairline orbital paths balance the sculptural, reflective core.
      const orbitMaterial = mat(
        new THREE.MeshBasicMaterial({ color: '#b7a5f7', transparent: true, opacity: 0.28 })
      )
      const orbit = new THREE.Mesh(geo(new THREE.TorusGeometry(2.14, 0.006, 6, 160)), orbitMaterial)
      orbit.rotation.set(1.03, -0.37, -0.25)
      root.add(orbit)
      const orbit2 = new THREE.Mesh(
        geo(new THREE.TorusGeometry(2.48, 0.0035, 5, 180)),
        mat(new THREE.MeshBasicMaterial({ color: '#7796cb', transparent: true, opacity: 0.18 }))
      )
      orbit2.rotation.set(0.85, 0.55, -0.6)
      root.add(orbit2)
      const satelliteMaterial = mat(
        new THREE.MeshPhysicalMaterial({
          color: '#9e95eb',
          metalness: 0.85,
          roughness: 0.2,
          envMapIntensity: 2
        })
      )
      const satelliteGeometry = geo(new THREE.IcosahedronGeometry(0.105, 2))
      for (let i = 0; i < 4; i++) {
        const satellite = new THREE.Mesh(satelliteGeometry, satelliteMaterial)
        const a = (i * Math.PI) / 2 + 0.4
        satellite.position.set(Math.cos(a) * 2.35, Math.sin(a) * 1.65, Math.sin(a * 2) * 0.5)
        root.add(satellite)
      }
    } else if (variant === 'finale') {
      // A lightweight closing sculpture; no environment-map render is needed.
      const crystal = new THREE.Mesh(
        geo(new THREE.IcosahedronGeometry(1.5, 0)),
        mat(
          new THREE.MeshStandardMaterial({
            color: '#9782d8',
            metalness: 0.48,
            roughness: 0.26,
            flatShading: true
          })
        )
      )
      crystal.rotation.set(0.3, 0.2, -0.2)
      sculpture.add(crystal)
      const cage = new THREE.LineSegments(
        geo(new THREE.EdgesGeometry(geo(new THREE.IcosahedronGeometry(1.78, 0)))),
        mat(new THREE.LineBasicMaterial({ color: '#cbb6ff', transparent: true, opacity: 0.5 }))
      )
      sculpture.add(cage)
      const ring = new THREE.Mesh(
        geo(new THREE.TorusGeometry(2.22, 0.008, 6, 100)),
        mat(new THREE.MeshBasicMaterial({ color: '#b0a3e8', transparent: true, opacity: 0.45 }))
      )
      ring.rotation.set(1.1, -0.4, -0.3)
      root.add(ring)
    } else {
      const wire = new THREE.LineSegments(
        geo(new THREE.WireframeGeometry(geo(new THREE.IcosahedronGeometry(1.68, 2)))),
        mat(new THREE.LineBasicMaterial({ color: '#8e78ed', transparent: true, opacity: 0.19 }))
      )
      sculpture.add(wire)
      const globe = new THREE.Mesh(
        geo(new THREE.SphereGeometry(1.64, 40, 32)),
        mat(
          new THREE.MeshPhysicalMaterial({
            color: '#242242',
            roughness: 0.38,
            metalness: 0.4,
            transparent: true,
            opacity: 0.44,
            envMapIntensity: 0.6
          })
        )
      )
      sculpture.add(globe)
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(
          geo(new THREE.TorusGeometry(2.1 + i * 0.25, 0.005, 5, 160)),
          mat(
            new THREE.MeshBasicMaterial({
              color: i === 1 ? '#b898ff' : '#6b86d1',
              transparent: true,
              opacity: 0.25
            })
          )
        )
        ring.rotation.set(1.08 + i * 0.35, i * 0.6, i * 0.45)
        root.add(ring)
      }
    }

    scene.add(new THREE.AmbientLight('#bdb5f7', 1.2))
    const key = new THREE.DirectionalLight('#f5eeff', 5)
    key.position.set(-3, 4, 5)
    scene.add(key)
    const rim = new THREE.PointLight('#8973ff', 35, 15, 2)
    rim.position.set(-3, 0, 2)
    scene.add(rim)
    const cyan = new THREE.PointLight('#50c8ff', 30, 14, 2)
    cyan.position.set(3, -1.5, 2)
    scene.add(cyan)
    const lower = new THREE.PointLight('#d6a7ff', 18, 10, 2)
    lower.position.set(0, -3, 3)
    scene.add(lower)

    const particleCount = mobile ? 90 : 310
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2
    }
    const particleGeometry = geo(new THREE.BufferGeometry())
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particles = new THREE.Points(
      particleGeometry,
      mat(
        new THREE.PointsMaterial({
          color: '#b7b4e6',
          size: 0.015,
          transparent: true,
          opacity: 0.55,
          sizeAttenuation: true
        })
      )
    )
    scene.add(particles)

    const resize = () => {
      const { width, height } = el.getBoundingClientRect()
      if (!width || !height) return
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
      const factor = width < 480 ? 0.83 : 1
      root.scale.setScalar(factor)
      needsRender = true
    }
    resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(el)
    resize()
    const onMove = (event) => {
      if (reducedMotion) return
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    cleanups.push(() => window.removeEventListener('pointermove', onMove))
    observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        needsRender = true
      },
      { rootMargin: '100px' }
    )
    observer.observe(el)
    const onVisibility = () => {
      visible =
        !document.hidden &&
        el.getBoundingClientRect().bottom > 0 &&
        el.getBoundingClientRect().top < window.innerHeight
    }
    document.addEventListener('visibilitychange', onVisibility)
    cleanups.push(() => document.removeEventListener('visibilitychange', onVisibility))

    if (!reducedMotion) {
      context = gsap.context(() => {
        gsap.to(camera.position, {
          z: variant === 'hero' ? 7.5 : 8.8,
          y: variant === 'hero' ? 0.8 : -0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section'),
            start: 'top top',
            end: 'bottom top',
            scrub: 1.3
          }
        })
      }, el)
    }
    let elapsed = 0,
      last = 0,
      lastRender = 0
    const animate = (now) => {
      frame = requestAnimationFrame(animate)
      if (!visible || document.hidden || (reducedMotion && !needsRender)) {
        last = now
        return
      }
      if (now - lastRender < 1000 / (mobile ? 30 : 45)) return
      lastRender = now
      const delta = Math.min((now - (last || now)) / 1000, 0.05)
      last = now
      if (!reducedMotion) elapsed += delta
      sculpture.rotation.y = elapsed * (variant === 'hero' ? 0.12 : 0.065)
      sculpture.rotation.z = Math.sin(elapsed * 0.18) * 0.075
      sculpture.position.y = Math.sin(elapsed * 0.55) * 0.09
      root.rotation.y += (pointer.x * 0.11 - root.rotation.y) * 0.025
      root.rotation.x += (pointer.y * 0.06 - root.rotation.x) * 0.025
      particles.rotation.y = elapsed * 0.007
      camera.lookAt(0, 0, 0)
      renderer.render(scene, camera)
      needsRender = false
    }
    frame = requestAnimationFrame(animate)
  })

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    observer?.disconnect()
    resizeObserver?.disconnect()
    context?.revert()
    cleanups.forEach((cleanup) => cleanup())
    resources.forEach((resource) => resource.dispose())
    renderer?.dispose()
    renderer?.domElement.remove()
  })
  return { supported }
}
