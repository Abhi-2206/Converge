import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 11.5;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.position.set(2.4, 0.2, 0);
    scene.add(group);

    // Central geodesic core
    const coreGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xff5a36,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Inner glowing ring
    const ringGeo = new THREE.TorusGeometry(3.25, 0.018, 12, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x8b72ff,
      transparent: true,
      opacity: 0.42,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.36;
    ringMesh.rotation.y = Math.PI * 0.14;
    group.add(ringMesh);

    // Outer orbital ring
    const outerRingGeo = new THREE.TorusGeometry(4.35, 0.012, 12, 140);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0xff8a65,
      transparent: true,
      opacity: 0.24,
    });
    const outerRingMesh = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRingMesh.rotation.x = -Math.PI * 0.28;
    outerRingMesh.rotation.z = Math.PI * 0.2;
    group.add(outerRingMesh);

    // Converging particle field
    const particleCount = 950;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorCoral = new THREE.Color(0xff5a36);
    const colorViolet = new THREE.Color(0x7c5cff);
    const colorAlabaster = new THREE.Color(0xf5f3ee);

    for (let i = 0; i < particleCount; i += 1) {
      const t = (i / particleCount) * Math.PI * 8;
      const stream = i % 2 === 0 ? 1 : -1;
      const radius = 1.8 + (i / particleCount) * 4.4;
      const jitter = (Math.random() - 0.5) * 0.65;

      positions[i * 3] = Math.cos(t) * radius * stream + jitter;
      positions[i * 3 + 1] = Math.sin(t * 0.7) * (1.2 + radius * 0.38) + jitter;
      positions[i * 3 + 2] = Math.sin(t) * radius * 0.75 + jitter;

      const paletteColor =
        i % 5 === 0 ? colorAlabaster : stream === 1 ? colorCoral : colorViolet;
      colors[i * 3] = paletteColor.r;
      colors[i * 3 + 1] = paletteColor.g;
      colors[i * 3 + 2] = paletteColor.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    group.add(particles);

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
      group.position.x = width < 768 ? 0 : 2.4;
    };

    handleResize();
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        coreMesh.rotation.y = elapsed * 0.16;
        coreMesh.rotation.x = elapsed * 0.09;
        ringMesh.rotation.z = elapsed * 0.12;
        outerRingMesh.rotation.z = -elapsed * 0.08;
        particles.rotation.y = elapsed * 0.055;

        group.rotation.y += (pointer.x * 0.25 - group.rotation.y) * 0.04;
        group.rotation.x += (-pointer.y * 0.16 - group.rotation.x) * 0.04;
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

      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
    />
  );
}
