import React, { useMemo } from 'react';

const MILESTONES = [
  { cx: '8%',  cy: '82%', icon: '🗺️', label: 'Plan',       sub: 'Strategy & Outcomes' },
  { cx: '26%', cy: '65%', icon: '🏗️', label: 'Architect',  sub: 'Design & Workflow' },
  { cx: '47%', cy: '50%', icon: '⚙️', label: 'Build',      sub: 'MVP & Product' },
  { cx: '67%', cy: '34%', icon: '🎯', label: 'Validate',   sub: 'Test & Confirm' },
  { cx: '87%', cy: '18%', icon: '🚀', label: 'Go Live',    sub: 'SSL · Domain · Deploy' },
];

const PATH = 'M 60 480 C 180 430, 320 370, 430 300 C 540 230, 610 190, 720 150 C 830 110, 960 65, 1160 20';

export default function HeroBg() {
  const stars = useMemo(() =>
    Array.from({ length: 70 }, (_, i) => ({
      id: i,
      left: `${(i * 137.5) % 100}%`,
      top:  `${(i * 97.3)  % 100}%`,
      size: `${(i % 3) + 1}px`,
      delay: `${(i * 0.13) % 4}s`,
      dur:   `${((i * 0.17) % 3) + 2}s`,
    })), []
  );

  return (
    <div style={{
      position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0,
      background: 'linear-gradient(160deg, #0a0618 0%, #0d0a1e 45%, #060412 100%)',
      maxWidth: '100%',
    }}>

      {/* Radial glow blobs */}
      <div style={{ position: 'absolute', inset: 0, background:
        'radial-gradient(ellipse at 15% 85%, rgba(109,40,217,0.4) 0%, transparent 50%),' +
        'radial-gradient(ellipse at 85% 10%, rgba(8,145,178,0.3) 0%, transparent 45%),' +
        'radial-gradient(ellipse at 55% 55%, rgba(60,20,120,0.35) 0%, transparent 60%)',
      }} />

      {/* Stars */}
      <style>{`
        @keyframes twinkle {
          0%,100% { opacity:0.15; transform:scale(1); }
          50%      { opacity:1;    transform:scale(1.5); }
        }
        @keyframes orb-move {
          0%   { transform: translate(0,0) scale(1); }
          100% { transform: translate(35px,25px) scale(1.12); }
        }
        @keyframes dot-glow {
          0%,100% { opacity:0.6; r:4; }
          50%      { opacity:1;   r:7; }
        }
        @keyframes milestone-bob {
          0%,100% { transform: translate(-50%,-50%) translateY(0px); }
          50%      { transform: translate(-50%,-50%) translateY(-8px); }
        }
      `}</style>

      {stars.map(s => (
        <div key={s.id} style={{
          position: 'absolute', left: s.left, top: s.top,
          width: s.size, height: s.size,
          background: '#fff', borderRadius: '50%',
          animation: `twinkle ${s.dur} ${s.delay} ease-in-out infinite`,
        }} />
      ))}

      {/* Glowing orbs */}
      {[
        { w:500, h:500, top:'-120px', left:'-120px', bg:'rgba(109,40,217,0.25)', dur:'14s' },
        { w:420, h:420, bottom:'-80px', right:'8%',  bg:'rgba(8,145,178,0.2)',   dur:'18s' },
        { w:320, h:320, top:'25%', right:'22%',       bg:'rgba(167,139,250,0.15)',dur:'11s' },
      ].map((o, i) => (
        <div key={i} style={{
          position: 'absolute', width: o.w, height: o.h,
          top: o.top, left: o.left, bottom: o.bottom, right: o.right,
          background: o.bg, borderRadius: '50%',
          filter: 'blur(80px)', pointerEvents: 'none',
          animation: `orb-move ${o.dur} ease-in-out infinite alternate`,
        }} />
      ))}

      {/* SVG — path + nodes */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        viewBox="0 0 1200 520"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="pg" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#6d28d9" stopOpacity="0.3" />
            <stop offset="35%"  stopColor="#7c3aed" stopOpacity="0.9" />
            <stop offset="65%"  stopColor="#0891b2" stopOpacity="1"   />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.7" />
          </linearGradient>
          <filter id="gl" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="b" />
            <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="gls" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="16" result="b" />
            <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Thick glow shadow */}
        <path d={PATH} fill="none" stroke="url(#pg)" strokeWidth="22" filter="url(#gls)" opacity="0.6" />
        {/* Main path */}
        <path d={PATH} fill="none" stroke="url(#pg)" strokeWidth="3.5" filter="url(#gl)" />

        {/* Travelling dot */}
        <circle r="5" fill="#c4b5fd" filter="url(#gl)" opacity="0.95">
          <animateMotion dur="6s" repeatCount="indefinite" path={PATH} />
        </circle>

        {/* Node circles on path */}
        {[
          { x:60,   y:480 },
          { x:370,  y:330 },
          { x:610,  y:200 },
          { x:820,  y:128 },
          { x:1080, y:38  },
        ].map((pt, i) => (
          <g key={i}>
            <circle cx={pt.x} cy={pt.y} r="30" fill="rgba(109,40,217,0.12)" filter="url(#gl)" />
            <circle cx={pt.x} cy={pt.y} r="20" fill="rgba(12,8,32,0.9)" stroke="url(#pg)" strokeWidth="1.5" />
          </g>
        ))}
      </svg>

      {/* Milestone labels */}
      {MILESTONES.map((m, i) => (
        <div key={i} className="hero-milestone" style={{
          position: 'absolute', left: m.cx, top: m.cy,
          transform: 'translate(-50%, -50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
          pointerEvents: 'none',
          animation: `milestone-bob ${3.5 + i * 0.4}s ease-in-out infinite`,
        }}>
          <div style={{
            fontSize: '1.3rem', width: '44px', height: '44px',
            background: 'rgba(12,8,32,0.88)',
            border: '1.5px solid rgba(167,139,250,0.55)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 18px rgba(109,40,217,0.7), 0 0 36px rgba(109,40,217,0.25)',
          }}>{m.icon}</div>
          <span style={{
            fontSize: '0.72rem', fontWeight: 700, color: '#e2d9ff',
            textShadow: '0 0 12px rgba(167,139,250,0.9)', whiteSpace: 'nowrap',
          }}>{m.label}</span>
          <span style={{
            fontSize: '0.6rem', color: 'rgba(167,139,250,0.6)', whiteSpace: 'nowrap',
          }}>{m.sub}</span>
        </div>
      ))}

      {/* Left-side overlay so text stays readable */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(105deg, rgba(7,5,15,0.85) 0%, rgba(7,5,15,0.5) 42%, rgba(7,5,15,0.05) 100%)',
      }} />
    </div>
  );
}
