import React, { useRef, useState } from 'react';

/**
 * Tilt3DCard - Wraps any element with realistic 3D tilt, specular glare reflection,
 * and 3D depth pop-out effects on mouse hover.
 */
export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 15,
  perspective = 1000,
  scale = 1.03,
  glare = true,
  ...props
}) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({});
  const [glareStyle, setGlareStyle] = useState({});

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate cursor position relative to card center (-0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    // Calculate tilt rotation
    const rotateX = -mouseY * maxTilt * 2;
    const rotateY = mouseX * maxTilt * 2;

    setStyle({
      transform: `perspective(${perspective}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`,
      transition: 'transform 100ms cubic-bezier(0.03, 0.98, 0.52, 0.99)',
    });

    if (glare) {
      const angle = Math.atan2(e.clientY - (rect.top + height / 2), e.clientX - (rect.left + width / 2)) * (180 / Math.PI);
      const opacity = Math.min(Math.hypot(mouseX, mouseY) * 1.5, 0.4);
      setGlareStyle({
        background: `radial-gradient(circle at ${(mouseX + 0.5) * 100}% ${(mouseY + 0.5) * 100}%, rgba(255, 255, 255, ${opacity}), transparent 70%)`,
        opacity: 1,
      });
    }
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
      transition: 'transform 500ms ease-out',
    });
    setGlareStyle({
      opacity: 0,
      transition: 'opacity 500ms ease-out',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transform-gpu ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        ...style,
      }}
      {...props}
    >
      {/* 3D Content Container */}
      <div style={{ transformStyle: 'preserve-3d' }}>
        {children}
      </div>

      {/* Dynamic 3D Glare Reflection Layer */}
      {glare && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden z-20"
          style={{
            ...glareStyle,
            mixBlendMode: 'overlay',
          }}
        />
      )}
    </div>
  );
}
