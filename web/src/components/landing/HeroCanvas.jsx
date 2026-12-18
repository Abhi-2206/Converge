import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useSmoothScroll } from '../../animations/SmoothScrollProvider';

export default function HeroCanvas() {
  const containerRef = useRef(null);
  const { scrollStateRef } = useSmoothScroll();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 11.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const stage = new THREE.Group();
    scene.add(stage);

    // 1. Inner architectural icosahedron in deep ink black
    const innerGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x09090b,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    stage.add(innerMesh);

    // 2. Sculptural torus knot in cobalt blue
    const knotGeo = new THREE.TorusKnotGeometry(2.35, 0.04, 180, 12, 2, 3);
    const knotMat = new THREE.MeshBasicMaterial({
      color: 0x0052ff,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    stage.add(knotMesh);

    // 3. Precision outer orbital rings (Black + Blue)
    const ring1Geo = new THREE.TorusGeometry(3.45, 0.015, 8, 160);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x09090b,
      transparent: true,
      opacity: 0.28,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.12;
    stage.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(4.2, 0.014, 8, 180);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x0052ff,
      transparent: true,
      opacity: 0.38,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.3;
    ring2.rotation.z = Math.PI * 0.22;
    stage.add(ring2);

    // 4. Parametric 1,600-point convergence wave
    const particleCount = 1600;
    const basePositions = new Float32Array(particleCount * 3);
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorBlack = new THREE.Color(0x09090b);
    const colorBlue = new THREE.Color(0x0052ff);

    for (let i = 0; i < particleCount; i += 1) {
      const ratio = i / particleCount;
      const angle = ratio * Math.PI * 14;
      const stream = i % 2 === 0 ? 1 : -1;
      const radius = 1.6 + ratio * 3.6;

      const x = Math.cos(angle) * radius * stream;
      const y = Math.sin(angle * 0.5) * (1.1 + ratio * 1.9);
      const z = Math.sin(angle) * radius * 0.72;

      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const c = i % 3 === 0 ? colorBlack : colorBlue;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.048,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    stage.add(particles);

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      stage.position.x = width < 1024 ? 0 : 2.65;
      stage.position.y = width < 1024 ? 1.4 : 0.1;
      const baseScale = width < 768 ? 0.72 : 1;
      stage.scale.setScalar(baseScale);
    };

    handleResize();
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const scrollProgress = scrollStateRef.current?.progress || 0;
      const scrollVelocity = Math.min(Math.abs(scrollStateRef.current?.velocity || 0), 25);
      const velocityBoost = scrollVelocity * 0.015;

      if (!prefersReducedMotion) {
        const heroScroll = Math.min(scrollProgress * 4.5, 1.35);

        innerMesh.rotation.y = elapsed * 0.22 + heroScroll * 1.4;
        innerMesh.rotation.x = elapsed * 0.14;

        knotMesh.rotation.y = -elapsed * 0.16 - heroScroll * 1.1;
        knotMesh.rotation.z = elapsed * 0.11;

        ring1.rotation.z = elapsed * 0.18 + heroScroll * 0.8;
        ring2.rotation.z = -elapsed * 0.14 - heroScroll * 0.6;

        particles.rotation.y = elapsed * 0.07 + heroScroll * 0.9;

        // Subtle wave undulation driven by time + Lenis scroll velocity
        const posAttr = particlesGeo.attributes.position;
        for (let i = 0; i < particleCount; i += 1) {
          const ix = i * 3;
          const bx = basePositions[ix];
          const by = basePositions[ix + 1];
          const bz = basePositions[ix + 2];
          const wave = Math.sin(elapsed * 1.3 + i * 0.03) * (0.08 + velocityBoost);
          posAttr.array[ix] = bx * (1 + heroScroll * 0.18);
          posAttr.array[ix + 1] = by + wave;
          posAttr.array[ix + 2] = bz * (1 + heroScroll * 0.18);
        }
        posAttr.needsUpdate = true;

        // Smooth pointer inertia + scroll elevation
        stage.rotation.y += (pointer.x * 0.28 - stage.rotation.y) * 0.05;
        stage.rotation.x += (-pointer.y * 0.18 - stage.rotation.x) * 0.05;
        camera.position.z = 11.5 - heroScroll * 1.6;
      }

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      innerGeo.dispose();
      innerMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollStateRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-95"
    />
  );
}
