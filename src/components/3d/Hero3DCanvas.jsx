import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, RefreshCw, Eye, Orbit, Zap } from 'lucide-react';

export default function Hero3DCanvas({ height = '450px' }) {
  const containerRef = useRef(null);
  const [shapeMode, setShapeMode] = useState('sphere'); // 'sphere' | 'torus' | 'particles' | 'cubes'
  const [isWireframe, setIsWireframe] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [activeTheme, setActiveTheme] = useState('cyan'); // cyan, purple, green, orange

  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const mainMeshRef = useRef(null);
  const innerMeshRef = useRef(null);
  const particlesMeshRef = useRef(null);
  const cubesGroupRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const heightPx = container.clientHeight || 450;

    // 1. Create Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(60, width / heightPx, 0.1, 1000);
    camera.position.z = 6;

    // 2. Create Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, heightPx);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    rendererRef.current = renderer;

    container.appendChild(renderer.domElement);

    // 3. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x3b82f6, 3, 20);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xa855f7, 3, 20);
    pointLight2.position.set(-5, -5, -2);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0x10b981, 2, 20);
    pointLight3.position.set(0, 5, -5);
    scene.add(pointLight3);

    // 4. Create Main Geometries
    // A) Sphere
    const sphereGeo = new THREE.IcosahedronGeometry(2, 2);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      wireframe: true,
      roughness: 0.2,
      metalness: 0.8,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.4,
    });
    const mainMesh = new THREE.Mesh(sphereGeo, sphereMat);
    mainMeshRef.current = mainMesh;
    scene.add(mainMesh);

    // Inner Glowing Core
    const innerGeo = new THREE.SphereGeometry(1.1, 32, 32);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      roughness: 0.1,
      metalness: 0.9,
      emissive: 0x7e22ce,
      emissiveIntensity: 0.8,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    innerMeshRef.current = innerMesh;
    scene.add(innerMesh);

    // B) Starfield Particles
    const particleCount = 700;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorPalette = [
      new THREE.Color(0x60a5fa),
      new THREE.Color(0xc084fc),
      new THREE.Color(0x34d399),
      new THREE.Color(0xfb923c),
    ];

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 16;
      positions[i + 1] = (Math.random() - 0.5) * 16;
      positions[i + 2] = (Math.random() - 0.5) * 16;

      const randomColor = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i] = randomColor.r;
      colors[i + 1] = randomColor.g;
      colors[i + 2] = randomColor.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });

    const particlesMesh = new THREE.Points(particleGeo, particleMat);
    particlesMeshRef.current = particlesMesh;
    scene.add(particlesMesh);

    // C) Floating Cubes Matrix Group
    const cubesGroup = new THREE.Group();
    cubesGroupRef.current = cubesGroup;
    const cubeGeo = new THREE.BoxGeometry(0.4, 0.4, 0.4);
    for (let i = 0; i < 15; i++) {
      const cubeMat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0x06b6d4 : 0xec4899,
        wireframe: true,
      });
      const cube = new THREE.Mesh(cubeGeo, cubeMat);
      cube.position.set(
        (Math.random() - 0.5) * 7,
        (Math.random() - 0.5) * 7,
        (Math.random() - 0.5) * 7
      );
      cube.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      cubesGroup.add(cube);
    }
    cubesGroup.visible = false;
    scene.add(cubesGroup);

    // 5. Mouse Interaction Tracking
    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      mouseRef.current.targetX = x;
      mouseRef.current.targetY = y;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 6. Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerp
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Camera parallax response
      camera.position.x = mouseRef.current.x * 0.8;
      camera.position.y = mouseRef.current.y * 0.8;
      camera.lookAt(0, 0, 0);

      // Rotate Objects
      if (mainMeshRef.current) {
        mainMeshRef.current.rotation.y = elapsedTime * 0.3 * speed;
        mainMeshRef.current.rotation.x = elapsedTime * 0.15 * speed;
      }
      if (innerMeshRef.current) {
        innerMeshRef.current.rotation.y = -elapsedTime * 0.5 * speed;
        innerMeshRef.current.rotation.z = elapsedTime * 0.2 * speed;
        // Pulse scale
        const pulse = 1 + Math.sin(elapsedTime * 2) * 0.08;
        innerMeshRef.current.scale.set(pulse, pulse, pulse);
      }
      if (particlesMeshRef.current) {
        particlesMeshRef.current.rotation.y = elapsedTime * 0.05 * speed;
      }
      if (cubesGroupRef.current && cubesGroupRef.current.visible) {
        cubesGroupRef.current.rotation.y = elapsedTime * 0.2 * speed;
        cubesGroupRef.current.children.forEach((c, idx) => {
          c.rotation.x += 0.01 * (idx % 3 + 1);
          c.rotation.y += 0.015 * (idx % 2 + 1);
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    // 7. Handle Resize
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight || 450;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Handle shape mode changes dynamically
  useEffect(() => {
    if (!mainMeshRef.current || !innerMeshRef.current || !cubesGroupRef.current) return;

    if (shapeMode === 'sphere') {
      mainMeshRef.current.geometry.dispose();
      mainMeshRef.current.geometry = new THREE.IcosahedronGeometry(2, 2);
      mainMeshRef.current.visible = true;
      innerMeshRef.current.visible = true;
      cubesGroupRef.current.visible = false;
    } else if (shapeMode === 'torus') {
      mainMeshRef.current.geometry.dispose();
      mainMeshRef.current.geometry = new THREE.TorusKnotGeometry(1.4, 0.45, 120, 16);
      mainMeshRef.current.visible = true;
      innerMeshRef.current.visible = true;
      cubesGroupRef.current.visible = false;
    } else if (shapeMode === 'particles') {
      mainMeshRef.current.visible = false;
      innerMeshRef.current.visible = true;
      cubesGroupRef.current.visible = false;
    } else if (shapeMode === 'cubes') {
      mainMeshRef.current.visible = false;
      innerMeshRef.current.visible = false;
      cubesGroupRef.current.visible = true;
    }
  }, [shapeMode]);

  // Handle wireframe toggle
  useEffect(() => {
    if (mainMeshRef.current) {
      mainMeshRef.current.material.wireframe = isWireframe;
    }
  }, [isWireframe]);

  // Handle theme color switching
  useEffect(() => {
    if (!mainMeshRef.current || !innerMeshRef.current) return;
    const colorsMap = {
      cyan: { main: 0x06b6d4, inner: 0x3b82f6 },
      purple: { main: 0xa855f7, inner: 0xec4899 },
      green: { main: 0x10b981, inner: 0x06b6d4 },
      orange: { main: 0xf97316, inner: 0xeab308 },
    };
    const c = colorsMap[activeTheme] || colorsMap.cyan;
    mainMeshRef.current.material.color.setHex(c.main);
    innerMeshRef.current.material.color.setHex(c.inner);
    innerMeshRef.current.material.emissive.setHex(c.inner);
  }, [activeTheme]);

  return (
    <div className="relative w-full rounded-3xl overflow-hidden bg-slate-950/80 border border-slate-800 shadow-2xl group">
      {/* 3D WebGL Canvas Container */}
      <div ref={containerRef} style={{ height }} className="w-full relative cursor-grab active:cursor-grabbing" />

      {/* Floating 3D Floating Tech Badges (Overlayed in 3D Perspective) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {/* Badge 1: Top Left */}
        <div className="absolute top-8 left-8 p-3 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-cyan-500/30 text-cyan-400 text-xs font-bold shadow-lg shadow-cyan-500/10 flex items-center gap-2 animate-pulse pointer-events-auto hover:scale-110 transition-transform">
          <Zap className="w-4 h-4 text-cyan-400" />
          <span>850+ Coding Problems</span>
        </div>

        {/* Badge 2: Top Right */}
        <div className="absolute top-12 right-8 p-3 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-purple-500/30 text-purple-300 text-xs font-bold shadow-lg shadow-purple-500/10 flex items-center gap-2 pointer-events-auto hover:scale-110 transition-transform">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span>AI Interview Simulator</span>
        </div>

        {/* Badge 3: Bottom Left */}
        <div className="absolute bottom-16 left-12 p-3 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-emerald-500/30 text-emerald-400 text-xs font-bold shadow-lg shadow-emerald-500/10 flex items-center gap-2 pointer-events-auto hover:scale-110 transition-transform">
          <Orbit className="w-4 h-4 text-emerald-400" />
          <span>ATS Resume Analyzer</span>
        </div>

        {/* Badge 4: Bottom Right */}
        <div className="absolute bottom-20 right-12 p-3 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-amber-500/30 text-amber-300 text-xs font-bold shadow-lg shadow-amber-500/10 flex items-center gap-2 pointer-events-auto hover:scale-110 transition-transform">
          <RefreshCw className="w-4 h-4 text-amber-400 animate-spin" />
          <span>GATE PYQs 2015-2025</span>
        </div>
      </div>

      {/* 3D Control Bar Toolbar */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-slate-700/80 shadow-2xl flex flex-wrap items-center gap-3 z-30 text-xs text-slate-300">
        <span className="font-semibold text-slate-400 flex items-center gap-1.5 border-r border-slate-700 pr-3">
          <Eye className="w-3.5 h-3.5 text-accent-400" />
          <span>3D View Controls</span>
        </span>

        {/* Shape Switcher */}
        <div className="flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl">
          {[
            { id: 'sphere', label: 'Sphere' },
            { id: 'torus', label: 'Torus' },
            { id: 'particles', label: 'Orb' },
            { id: 'cubes', label: 'Matrix' },
          ].map((mode) => (
            <button
              key={mode.id}
              onClick={() => setShapeMode(mode.id)}
              className={`px-2.5 py-1 rounded-lg transition-all font-medium ${
                shapeMode === mode.id
                  ? 'bg-accent-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        {/* Wireframe Toggle */}
        <button
          onClick={() => setIsWireframe(!isWireframe)}
          className={`px-2.5 py-1 rounded-xl font-medium border transition-all ${
            isWireframe
              ? 'bg-accent-500/20 text-accent-300 border-accent-500/40'
              : 'bg-slate-800 text-slate-400 border-slate-700'
          }`}
        >
          {isWireframe ? 'Wireframe: ON' : 'Solid Mesh'}
        </button>

        {/* Color Palette Switcher */}
        <div className="flex items-center gap-1 border-l border-slate-700 pl-3">
          {[
            { id: 'cyan', bg: 'bg-cyan-500' },
            { id: 'purple', bg: 'bg-purple-500' },
            { id: 'green', bg: 'bg-emerald-500' },
            { id: 'orange', bg: 'bg-amber-500' },
          ].map((th) => (
            <button
              key={th.id}
              onClick={() => setActiveTheme(th.id)}
              className={`w-4 h-4 rounded-full ${th.bg} transition-transform ${
                activeTheme === th.id ? 'ring-2 ring-white scale-125' : 'opacity-60 hover:opacity-100'
              }`}
            />
          ))}
        </div>

        {/* Spin Speed Selector */}
        <button
          onClick={() => setSpeed((prev) => (prev >= 2 ? 0.5 : prev + 0.5))}
          className="px-2 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-mono text-[11px]"
        >
          Speed: {speed}x
        </button>
      </div>
    </div>
  );
}
