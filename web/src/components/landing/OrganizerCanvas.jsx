import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useSmoothScroll } from '../../animations/SmoothScrollProvider';

export default function OrganizerCanvas() {
  const containerRef = useRef(null);
  const { scrollStateRef } = useSmoothScroll();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 3.2, 8.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const cols = 38;
    const rows = 22;
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const colorBlue = new THREE.Color(0x0052ff);
    const colorWhite = new THREE.Color(0xffffff);

    let ptr = 0;
    for (let ix = 0; ix < cols; ix += 1) {
      for (let iz = 0; iz < rows; iz += 1) {
        const x = (ix - cols / 2) * 0.42;
        const z = (iz - rows / 2) * 0.42;
        positions[ptr * 3] = x;
        positions[ptr * 3 + 1] = 0;
        positions[ptr * 3 + 2] = z;

        const c = (ix + iz) % 3 === 0 ? colorBlue : colorWhite;
        colors[ptr * 3] = c.r;
        colors[ptr * 3 + 1] = c.g;
        colors[ptr * 3 + 2] = c.b;
        ptr += 1;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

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
    };

    handleResize();
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const velocityBoost = Math.min(Math.abs(scrollStateRef.current?.velocity || 0), 20) * 0.02;

      if (!prefersReducedMotion) {
        const posAttr = geometry.attributes.position;
        let idx = 0;
        for (let ix = 0; ix < cols; ix += 1) {
          for (let iz = 0; iz < rows; iz += 1) {
            const y =
              Math.sin((ix + elapsed * 2.1) * 0.28) * (0.34 + velocityBoost) +
              Math.cos((iz + elapsed * 1.6) * 0.32) * 0.28;
            posAttr.array[idx * 3 + 1] = y;
            idx += 1;
          }
        }
        posAttr.needsUpdate = true;

        points.rotation.y += (pointer.x * 0.14 - points.rotation.y) * 0.04;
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
      geometry.dispose();
      material.dispose();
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
      className="pointer-events-none absolute inset-0 z-0 opacity-75"
    />
  );
}
