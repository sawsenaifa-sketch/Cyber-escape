import React, { useState } from 'react';

// Matrices 16x16 pour dessiner les vrais avatars pixel-art sur le SVG ET sur le PNG téléchargé
const AVATAR_MATRICES = {
  hacker: [
    '................',
    '................',
    '....DDDDDDDD....',
    '...DMMMMMMMMD...',
    '..DMMSSSSSSMMD..',
    '..DMSSSSSSSSMD..',
    '..DMSSAAAAASSMD.',
    '..DMSSAWAWASSMD.',
    '..DMSSSSSSSSMD..',
    '..DMSSSSSSSSMD..',
    '...DSSSSSSSSd...',
    '...DDDDDDDDDD...',
    '..DDDDAAAADDDD..',
    '.DDDDDDDDDDDDDD.',
    '.DDDDDDDDDDDDDD.',
    '................',
  ],
  cyborg: [
    '................',
    '....GGGGGGGG....',
    '...GGGGGGGGGG...',
    '..LLLLLLDDDDDD..',
    '..LLLLLLDDDDDD..',
    '..LLAAAAAAAADD..',
    '..LLAAWWWWWWDD..',
    '..LLLLLLDDDDDD..',
    '..LLLLSSDDDDDD..',
    '...LLLLDDDDDD...',
    '....LLLLDDDD....',
    '..DDDDDDDDDDDD..',
    '.DDDAADDDDDDDDD.',
    '.DDDAADDDDDDDDD.',
    '.DDDDDDDDDDDDDD.',
    '................',
  ],
  robot: [
    '.......AA.......',
    '.......AA.......',
    '.......GG.......',
    '...LLLLLLLLLL...',
    '..LLLLLLLLLLLL..',
    '.ALLSSSSSSSSLLA.',
    '.ALLSSAAWWAASSLA',
    '.ALLSSAAWWAASSLA',
    '.ALLSSSSSSSSLLA.',
    '..LLLLSWWWWSLL..',
    '...LLLLLLLLLL...',
    '.....GGGGGG.....',
    '...LLLLAAAALLL..',
    '...LLLLAAAALLL..',
    '...LLLLLLLLLL...',
    '................',
  ],
  glitch: [
    '................',
    '..CCCCCCCC......',
    '.CCCCCCCCMMMM...',
    '.CCDDDDDDDDMM...',
    '.CCDDAAWDDDMM...',
    '.CCDDDDDDDDMM...',
    'AAADDDDDDDDMM...',
    '.CCDDDDDDWWMM...',
    '.CCDDDDDDDDAAA..',
    '.CCDDDDDDDDMM...',
    '..CDDDDDDDDMM...',
    '...DDDDDDDD.....',
    '..DDDDDDDDDD....',
    '.DDDDAAAADDDD...',
    '.DDDDDDDDDDDD...',
    '................',
  ],
};

function drawPixelMatrix(ctx, matrix, x0, y0, pixelSize, accent) {
  const palette = {
    '.': null,
    'D': '#1e1b4b',
    'M': '#312e81',
    'S': '#090514',
    'A': accent,
    'W': '#ffffff',
    'G': '#64748b',
    'L': '#cbd5e1',
    'C': '#00f0ff',
  };

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      const char = matrix[row][col];
      const color = palette[char];
      if (color) {
        ctx.fillStyle = color;
        ctx.fillRect(x0 + col * pixelSize, y0 + row * pixelSize, pixelSize, pixelSize);
      }
    }
  }
}

function PixelAvatarSvg({ id, accent }) {
  const matrix = AVATAR_MATRICES[id];
  const palette = {
    '.': null,
    'D': '#1e1b4b',
    'M': '#312e81',
    'S': '#090514',
    'A': accent,
    'W': '#ffffff',
    'G': '#64748b',
    'L': '#cbd5e1',
    'C': '#00f0ff',
  };

  return (
    <svg viewBox="0 0 16 16" width="64" height="64" shapeRendering="crispEdges">
      <rect width="16" height="16" fill="#090514" />
      {matrix.map((rowStr, r) =>
        rowStr.split('').map((ch, c) => {
          const fill = palette[ch];
          if (!fill) return null;
          return <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill={fill} />;
        })
      )}
    </svg>
  );
}

const AVATARS = [
  { id: 'hacker', name: 'HACKER' },
  { id: 'cyborg', name: 'CYBORG' },
  { id: 'robot', name: 'BOT-46' },
  { id: 'glitch', name: 'GLITCH' },
];

const THEMES = [
  { id: 'cyan', accent: '#35f2e8', bg: 'linear-gradient(135deg, #0b132b 0%, #1c2541 55%, #090514 100%)' },
  { id: 'pink', accent: '#ff7eb3', bg: 'linear-gradient(135deg, #2b0927 0%, #4a0e4e 55%, #12041c 100%)' },
  { id: 'green', accent: '#00ff88', bg: 'linear-gradient(135deg, #041f14 0%, #0b3d28 55%, #03120b 100%)' },
  { id: 'gold', accent: '#ffea00', bg: 'linear-gradient(135deg, #291704 0%, #4d2c06 55%, #140b02 100%)' },
];

export default function FinalScreen({ score, timeLeft, onRestart }) {
  const [pseudo, setPseudo] = useState('AGENT_2046');
  const [avatarIdx, setAvatarIdx] = useState(0);
  const [themeIdx, setThemeIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50 });
  const [downloaded, setDownloaded] = useState(false);

  const currentAvatar = AVATARS[avatarIdx];
  const currentTheme = THEMES[themeIdx];

  const mins = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const secs = (timeLeft % 60).toString().padStart(2, '0');
  const rank = score >= 100 ? 'ARCHITECTE ÉLITE' : score >= 50 ? 'GARDIEN CYBER' : 'RECRUE 2046';

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (py - 0.5) * -14,
      y: (px - 0.5) * 14,
      glareX: px * 100,
      glareY: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });
  };

  const randomizeCard = () => {
    setAvatarIdx((prev) => (prev + 1) % AVATARS.length);
    setThemeIdx((prev) => (prev + 1) % THEMES.length);
  };

  const downloadPngBadge = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 720;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');

    // Fond sombre rétro
    ctx.fillStyle = '#0d071c';
    ctx.fillRect(0, 0, 720, 400);

    // Grille subtile
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 720; x += 24) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 400); ctx.stroke();
    }
    for (let y = 0; y < 400; y += 24) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(720, y); ctx.stroke();
    }

    // Bordure néon
    ctx.strokeStyle = currentTheme.accent;
    ctx.lineWidth = 6;
    ctx.strokeRect(14, 14, 692, 372);

    // En-tête carte
    ctx.fillStyle = currentTheme.accent;
    ctx.fillRect(14, 14, 692, 46);
    ctx.fillStyle = '#090514';
    ctx.font = 'bold 20px "Courier New", monospace';
    ctx.fillText('MUSÉE DES RÉUSSITES (2006–2046) // PASS OFFICIEL', 32, 44);

    // Cadre avatar pixel-art
    ctx.fillStyle = '#090514';
    ctx.fillRect(36, 84, 160, 184);
    ctx.strokeStyle = currentTheme.accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 84, 160, 184);

    // Dessiner le vrai avatar pixel-art (16x16 * 9px = 144x144)
    drawPixelMatrix(ctx, AVATAR_MATRICES[currentAvatar.id], 44, 92, 9, currentTheme.accent);

    // Nom de l'avatar sous le pixel-art
    ctx.fillStyle = currentTheme.accent;
    ctx.font = 'bold 15px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(currentAvatar.name, 116, 256);
    ctx.textAlign = 'left';

    // Puce électronique dorée
    ctx.fillStyle = '#fcbf49';
    ctx.fillRect(36, 286, 56, 38);
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 286, 56, 38);
    ctx.beginPath();
    ctx.moveTo(36, 305); ctx.lineTo(92, 305);
    ctx.moveTo(64, 286); ctx.lineTo(64, 324);
    ctx.stroke();

    // Infos Agent
    const displayName = (pseudo.trim() || 'AGENT_2046').toUpperCase();
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 15px "Courier New", monospace';
    ctx.fillText('IDENTIFIANT AGENT :', 224, 112);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 32px "Courier New", monospace';
    ctx.fillText(displayName.slice(0, 16), 224, 148);

    ctx.fillStyle = currentTheme.accent;
    ctx.font = 'bold 18px "Courier New", monospace';
    ctx.fillText(`RANG : ${rank}`, 224, 186);

    ctx.fillStyle = '#ffea00';
    ctx.font = 'bold 19px "Courier New", monospace';
    ctx.fillText(`SCORE : ${score}/100 PTS  |  CHRONO : ${mins}:${secs}`, 224, 224);

    // Code-barres décoratif
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (let i = 0; i < 44; i++) {
      const w = i % 3 === 0 ? 5 : 2;
      ctx.fillRect(224 + i * 10, 286, w, 38);
    }

    // Pied de carte
    ctx.fillStyle = currentTheme.accent;
    ctx.font = 'bold 14px "Courier New", monospace';
    ctx.fillText('VERIFIED BY NUIT DE L’INFO 2026 // SYSTEM RESTORED', 36, 362);

    const link = document.createElement('a');
    link.download = `badge-${displayName.toLowerCase()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div className="ce-box">
      <h3 style={{ color: currentTheme.accent, borderColor: currentTheme.accent, textAlign: 'center' }}>
        🏆 ACCÈS RESTAURÉ — GÉNÈRE TON PASS 2046
      </h3>

      {/* Carte Holographique Interactive */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="ce-holo-card"
        style={{
          background: currentTheme.bg,
          borderColor: currentTheme.accent,
          boxShadow: `0 0 18px ${currentTheme.accent}55, 5px 5px 0px #000`,
          transform: `perspective(600px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        <div
          className="ce-holo-glare"
          style={{
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.28), transparent 60%)`,
          }}
        />

        <div className="ce-holo-header" style={{ background: currentTheme.accent }}>
          <span>🏛️ MUSÉE 2006–2046 // ID PASS</span>
          <span>#{score}PTS</span>
        </div>

        <div className="ce-holo-content">
          <div className="ce-holo-avatar-box" style={{ borderColor: currentTheme.accent }}>
            <PixelAvatarSvg id={currentAvatar.id} accent={currentTheme.accent} />
            <span className="ce-holo-avatar-tag" style={{ color: currentTheme.accent }}>
              {currentAvatar.name}
            </span>
          </div>

          <div className="ce-holo-details">
            <div className="ce-holo-rank" style={{ color: currentTheme.accent }}>
              ★ {rank}
            </div>
            <div className="ce-holo-name">
              {(pseudo.trim() || 'AGENT_2046').toUpperCase()}
            </div>
            <div className="ce-holo-stats">
              <span>⏱️ {mins}:{secs}</span>
              <span>🛡️ 3/3 LOCKS</span>
            </div>
            <div className="ce-holo-barcode">|||| ||| || |||| | ||| |||| ||</div>
          </div>
        </div>
      </div>

      {/* Contrôles de personnalisation rapides */}
      <div className="ce-card-controls">
        <input
          type="text"
          maxLength={16}
          className="ce-input"
          placeholder="TON PSEUDO / ÉQUIPE..."
          value={pseudo}
          onChange={(e) => setPseudo(e.target.value)}
          style={{ textTransform: 'uppercase', padding: '6px 10px' }}
        />

        <button
          type="button"
          className="ce-btn"
          onClick={() => setAvatarIdx((i) => (i + 1) % AVATARS.length)}
        >
          👾 AVATAR
        </button>

        <button
          type="button"
          className="ce-btn"
          onClick={() => setThemeIdx((i) => (i + 1) % THEMES.length)}
        >
          🎨 THÈME
        </button>

        <button
          type="button"
          className="ce-btn"
          onClick={randomizeCard}
          title="Aléatoire"
        >
          🎲
        </button>
      </div>

      {/* Actions finales */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '12px', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={downloadPngBadge}
          className="ce-btn"
          style={{ background: currentTheme.accent, color: '#000' }}
        >
          {downloaded ? '✅ BADGE TÉLÉCHARGÉ !' : '📥 TÉLÉCHARGER MON BADGE PNG'}
        </button>
        <button type="button" onClick={onRestart} className="ce-btn">
          🔄 REJOUER
        </button>
      </div>
    </div>
  );
}