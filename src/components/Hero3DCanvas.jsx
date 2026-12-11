import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * WebGL Three.js luxury atelier backdrop:
 * - Sculpted undulating burgundy silk ribbon banners reacting to scroll & pointer
 * - Interlocking rotating golden couture filigree rings behind the 3D garment stage
 * - Rising luminous zari gold particles
 */
export default function Hero3DCanvas({ scrollProgressRef, pointerRef, activeIndex = 0 }) {
  const containerRef = useRef(null);
  const activeIndexRef = useRef(activeIndex);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    let frameId;
    let scene;
    let camera;

    try {
      scene = new THREE.Scene();
      const width = container.clientWidth || 800;
      const height = container.clientHeight || 600;

      camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0, 8.5);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Warm boutique lighting
      const ambient = new THREE.AmbientLight(0xfff4ea, 1.3);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xffdfb8, 2.2);
      keyLight.position.set(4, 5, 6);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0x8e1d34, 3.0, 20);
      rimLight.position.set(-4, 1, 4);
      scene.add(rimLight);

      // Create soft feathered alpha texture so 3D silk ribbons have no sharp rectangular borders
      const alphaCanvas = document.createElement('canvas');
      alphaCanvas.width = 256;
      alphaCanvas.height = 128;
      const actx = alphaCanvas.getContext('2d');
      const vGrad = actx.createLinearGradient(0, 0, 0, 128);
      vGrad.addColorStop(0, '#000000');
      vGrad.addColorStop(0.24, '#ffffff');
      vGrad.addColorStop(0.76, '#ffffff');
      vGrad.addColorStop(1, '#000000');
      actx.fillStyle = vGrad;
      actx.fillRect(0, 0, 256, 128);
      const hGrad = actx.createLinearGradient(0, 0, 256, 0);
      hGrad.addColorStop(0, '#000000');
      hGrad.addColorStop(0.22, 'rgba(0,0,0,0)');
      hGrad.addColorStop(0.82, 'rgba(0,0,0,0)');
      hGrad.addColorStop(1, '#000000');
      actx.fillStyle = hGrad;
      actx.fillRect(0, 0, 256, 128);
      const silkAlphaMap = new THREE.CanvasTexture(alphaCanvas);

      // 1. Sculpted 3D Silk Ribbon Wave (feathered edges, positioned on right stage)
      const ribbonGeo = new THREE.PlaneGeometry(11, 2.3, 72, 18);
      const basePositions = ribbonGeo.attributes.position.array.slice();
      const ribbonMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#631229'),
        emissive: new THREE.Color('#25050d'),
        roughness: 0.34,
        metalness: 0.15,
        clearcoat: 0.55,
        clearcoatRoughness: 0.28,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
        alphaMap: silkAlphaMap,
        depthWrite: false,
      });
      const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
      ribbonMesh.position.set(2.3, -0.3, -1.6);
      ribbonMesh.rotation.z = 0.22;
      ribbonMesh.rotation.x = -0.18;
      scene.add(ribbonMesh);

      // Secondary sheer champagne-gold silk veil ribbon
      const veilGeo = new THREE.PlaneGeometry(10, 1.4, 56, 12);
      const veilBase = veilGeo.attributes.position.array.slice();
      const veilMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#d6aa76'),
        emissive: new THREE.Color('#4a2d15'),
        roughness: 0.4,
        metalness: 0.45,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.24,
        alphaMap: silkAlphaMap,
        depthWrite: false,
      });
      const veilMesh = new THREE.Mesh(veilGeo, veilMat);
      veilMesh.position.set(2.6, 0.7, -2.4);
      veilMesh.rotation.z = -0.16;
      scene.add(veilMesh);

      // 2. Interlocking 3D Couture Filigree Rings behind garment showcase
      const ringGroup = new THREE.Group();
      ringGroup.position.set(1.75, 0.05, -1.6);

      const goldRingMat = new THREE.MeshStandardMaterial({
        color: 0xd4aa72,
        metalness: 0.78,
        roughness: 0.24,
        transparent: true,
        opacity: 0.36,
      });

      const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.82, 0.016, 16, 110), goldRingMat);
      const innerRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.48, 0.011, 16, 100),
        new THREE.MeshStandardMaterial({
          color: 0x731a34,
          metalness: 0.5,
          roughness: 0.35,
          transparent: true,
          opacity: 0.28,
        })
      );
      innerRing.rotation.x = 0.28;
      ringGroup.add(outerRing, innerRing);
      scene.add(ringGroup);

      // 3. Floating Zari Gold Dust Particles
      const particleCount = 110;
      const pPos = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        pPos[i * 3] = (Math.random() - 0.35) * 11;
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 4.5;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0xdcb47e,
        size: 0.065,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      const outfitColors = [
        new THREE.Color('#631229'), // Royal Maroon
        new THREE.Color('#8A5B47'), // Ivory Rose-Gold Accent
        new THREE.Color('#13503A'), // Emerald Royal
        new THREE.Color('#8D1E36'), // Patola Crimson
      ];

      const clock = new THREE.Clock();

      const animate = () => {
        frameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        const scrollP = scrollProgressRef?.current ?? 0;
        const ptr = pointerRef?.current ?? { x: 0, y: 0 };

        // Smoothly morph silk ribbon tint toward active outfit
        const targetCol = outfitColors[activeIndexRef.current % outfitColors.length];
        ribbonMat.color.lerp(targetCol, 0.04);

        // Undulate primary silk ribbon in 3D with scroll torque
        const pos = ribbonGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const bx = basePositions[i * 3];
          const by = basePositions[i * 3 + 1];
          const wave =
            Math.sin(bx * 0.72 + t * 1.15 + scrollP * 7.5) * 0.48 +
            Math.cos(by * 1.3 + t * 0.9) * 0.16;
          const depthTwist = Math.sin(bx * 0.45 - t * 0.8 + scrollP * 5.0) * 0.75;
          pos.setZ(i, depthTwist + wave * 0.5);
          pos.setY(i, by + wave * 0.55);
        }
        pos.needsUpdate = true;
        ribbonGeo.computeVertexNormals();

        // Undulate champagne veil ribbon
        const vPos = veilGeo.attributes.position;
        for (let i = 0; i < vPos.count; i++) {
          const bx = veilBase[i * 3];
          const by = veilBase[i * 3 + 1];
          const w = Math.cos(bx * 0.8 - t * 1.0 + scrollP * 6.0) * 0.38;
          vPos.setZ(i, w);
          vPos.setY(i, by + Math.sin(bx * 0.6 + t) * 0.25);
        }
        vPos.needsUpdate = true;

        // Rotate couture rings softly without flipping edge-on across frame edges
        ringGroup.rotation.y = Math.sin(scrollP * Math.PI * 2) * 0.38 + ptr.x * 0.24 + Math.sin(t * 0.4) * 0.08;
        ringGroup.rotation.x = ptr.y * 0.2 + Math.cos(scrollP * Math.PI * 2) * 0.12;
        outerRing.rotation.z = t * 0.12 + scrollP * 2.0;
        innerRing.rotation.z = -t * 0.18 - scrollP * 2.6;

        // Position ring center on desktop right half vs centered on mobile
        const isNarrow = (container.clientWidth || 800) < 900;
        ringGroup.position.x = THREE.MathUtils.lerp(
          ringGroup.position.x,
          isNarrow ? 0 : 1.75 + ptr.x * 0.22,
          0.08
        );
        ringGroup.position.y = THREE.MathUtils.lerp(
          ringGroup.position.y,
          isNarrow ? -0.35 : 0.1 - ptr.y * 0.18,
          0.08
        );

        // Gently float zari particles
        const pa = particleGeo.attributes.position;
        for (let i = 0; i < particleCount; i++) {
          let py = pa.getY(i) + 0.004;
          if (py > 3.5) py = -3.5;
          pa.setY(i, py);
        }
        pa.needsUpdate = true;
        particles.rotation.y = t * 0.03 + scrollP * 0.8;

        renderer.render(scene, camera);
      };

      animate();

      const handleResize = () => {
        if (!container || !renderer || !camera) return;
        const w = container.clientWidth || 800;
        const h = container.clientHeight || 600;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(frameId);
        ribbonGeo.dispose();
        ribbonMat.dispose();
        veilGeo.dispose();
        veilMat.dispose();
        silkAlphaMap.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        renderer.dispose();
      };
    } catch {
      // Graceful fallback if WebGL context is disabled
    }
  }, [scrollProgressRef, pointerRef]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden [mask-image:radial-gradient(ellipse_75%_60%_at_50%_70%,black_20%,transparent_82%)] lg:[mask-image:linear-gradient(to_right,transparent_0%,transparent_46%,black_64%,black_100%)]"
      aria-hidden="true"
    />
  );
}
