import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * CustomCursor — replaces the default OS cursor on desktop with an animated
 * gradient dot that reacts to hoverable elements.
 */
export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show custom cursor on desktop
    if (window.innerWidth < 768) return;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    // Detect when hovering interactive elements
    const handleHoverIn = (e) => {
      const el = e.target.closest('a, button, [role="button"], input, textarea, select, label');
      if (el) setHovering(true);
    };
    const handleHoverOut = (e) => {
      const el = e.target.closest('a, button, [role="button"], input, textarea, select, label');
      if (el) setHovering(false);
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    document.addEventListener('mouseover', handleHoverIn);
    document.addEventListener('mouseout', handleHoverOut);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      document.removeEventListener('mouseover', handleHoverIn);
      document.removeEventListener('mouseout', handleHoverOut);
    };
  }, []);

  // Smooth trailing dot
  useEffect(() => {
    let frame;
    const animate = () => {
      setTrail(prev => ({
        x: prev.x + (pos.x - prev.x) * 0.12,
        y: prev.y + (pos.y - prev.y) * 0.12,
      }));
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [pos]);

  if (!visible) return null;

  return (
    <>
      {/* Main cursor dot */}
      <div
        style={{
          position: 'fixed',
          left: pos.x - 6,
          top: pos.y - 6,
          width: hovering ? 16 : 12,
          height: hovering ? 16 : 12,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #a855f7, #06b6d4)',
          pointerEvents: 'none',
          zIndex: 9999,
          transform: 'translate(0,0)',
          transition: 'width 0.2s, height 0.2s',
          mixBlendMode: 'screen',
        }}
      />
      {/* Trailing ring */}
      <div
        style={{
          position: 'fixed',
          left: trail.x - 18,
          top: trail.y - 18,
          width: hovering ? 48 : 36,
          height: hovering ? 48 : 36,
          borderRadius: '50%',
          border: `1.5px solid ${hovering ? '#a855f7' : 'rgba(168,85,247,0.4)'}`,
          pointerEvents: 'none',
          zIndex: 9998,
          transition: 'width 0.2s, height 0.2s, border-color 0.2s',
        }}
      />
    </>
  );
}
