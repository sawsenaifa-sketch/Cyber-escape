import React, { useState, useRef, useEffect } from 'react';

export default function PuzzleStego({ onSolve }) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [cmdInput, setCmdInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'sys', text: 'Kali-2046 TTY1 — Steganography Forensic Shell' },
    { type: 'sys', text: 'Type "help" to list available forensic utilities.' },
  ]);
  const termEndRef = useRef(null);

  useEffect(() => {
    termEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const downloadArtifact = () => {
    // Génère un vrai fichier PNG 1x1 + trailer binaire contenant le flag encodé en Base64
    const validPngHeader = new Uint8Array([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
      0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
      0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
      0x08, 0x02, 0x00, 0x00, 0x00, 0x90, 0x77, 0x53,
      0xde, 0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e,
      0x44, 0xae, 0x42, 0x60, 0x82,
    ]);
    const hiddenTrailer = new TextEncoder().encode(
      '\n[EMBEDDED_ARCHIVE_2046]\nAUTHOR=PHANTOM\nPAYLOAD_B64=bnVpdGluZm97SElEREVOX1BJWEVMU18yMDQ2fQ==\n'
    );
    const combined = new Uint8Array(validPngHeader.length + hiddenTrailer.length);
    combined.set(validPngHeader, 0);
    combined.set(hiddenTrailer, validPngHeader.length);

    const blob = new Blob([combined], { type: 'image/png' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'musee_2046_artifact.png';
    a.click();
    URL.revokeObjectURL(url);
  };

  const runCommand = (e) => {
    e.preventDefault();
    const raw = cmdInput.trim();
    if (!raw) return;

    const newLines = [{ type: 'cmd', text: `agent@2046:~/stego$ ${raw}` }];
    const cmd = raw.toLowerCase();

    if (cmd === 'help') {
      newLines.push({
        type: 'out',
        text: 'Commands: ls, file <f>, exiftool <f>, strings <f>, binwalk <f>, echo "<b64>" | base64 -d, clear',
      });
    } else if (cmd === 'clear') {
      setHistory([]);
      setCmdInput('');
      return;
    } else if (cmd === 'ls' || cmd === 'ls -la') {
      newLines.push({ type: 'out', text: '-rw-r--r-- 1 root 2046  142B  musee_2046_artifact.png' });
    } else if (cmd === 'file musee_2046_artifact.png') {
      newLines.push({ type: 'out', text: 'musee_2046_artifact.png: PNG image data, 1 x 1, 8-bit/color RGB' });
    } else if (cmd === 'exiftool musee_2046_artifact.png') {
      newLines.push({
        type: 'out',
        text: 'File Type: PNG | Dimensions: 1x1\n[!] Warning: 84 trailing bytes detected after IEND chunk!',
      });
    } else if (cmd.startsWith('binwalk') && cmd.includes('musee_2046_artifact.png')) {
      newLines.push({
        type: 'out',
        text: 'DECIMAL   HEXADECIMAL   DESCRIPTION\n0         0x0           PNG image, 1 x 1\n45        0x2D          ASCII / Base64 hidden trailer detected',
      });
    } else if (cmd.startsWith('strings') && cmd.includes('musee_2046_artifact.png')) {
      newLines.push({
        type: 'out',
        text: 'IHDR\nIEND\n[EMBEDDED_ARCHIVE_2046]\nAUTHOR=PHANTOM\nPAYLOAD_B64=bnVpdGluZm97SElEREVOX1BJWEVMU18yMDQ2fQ==',
      });
    } else if (raw.includes('base64 -d') && raw.includes('bnVpdGluZm97SElEREVOX1BJWEVMU18yMDQ2fQ==')) {
      newLines.push({
        type: 'success',
        text: 'nuitinfo{HIDDEN_PIXELS_2046}',
      });
    } else {
      newLines.push({
        type: 'err',
        text: `sh: command error or missing argument. Try "help" or inspect musee_2046_artifact.png`,
      });
    }

    setHistory((prev) => [...prev, ...newLines]);
    setCmdInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === 'nuitinfo{HIDDEN_PIXELS_2046}') {
      onSolve();
    } else {
      setError('❌ Flag incorrect. Inspecte les octets cachés de l’image dans le terminal.');
    }
  };

  return (
    <div className="ce-box">
      <h3>🖼️ ÉNIGME 4/5 : STEGANOGRAPHY (+100 PTS)</h3>

      <div className="ce-split-layout">
        {/* 2/3 Gauche : Briefing + Validation */}
        <div className="ce-split-left">
          <p style={{ marginTop: 0 }}>
            Une image d’archive (<strong>musee_2046_artifact.png</strong>) semble vide, mais sa taille dépasse les spécifications PNG. Utilise le terminal à droite pour extraire et décoder le flux caché après la fin du fichier :
          </p>

          <div style={{ margin: '12px 0' }}>
            <button
              type="button"
              onClick={downloadArtifact}
              className="ce-btn"
              style={{ background: '#35f2e8', color: '#000', fontSize: '0.82rem' }}
            >
              📥 TÉLÉCHARGER musee_2046_artifact.png
            </button>
          </div>

          <form onSubmit={handleSubmit} className="ce-form">
            <input
              type="text"
              className="ce-input"
              placeholder="nuitinfo{...}"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setError('');
              }}
            />
            <button type="submit" className="ce-btn">VALIDER</button>
          </form>

          {error && <p className="ce-error">{error}</p>}
        </div>

        {/* 1/3 Droite : Terminal Intégré */}
        <div className="ce-split-terminal">
          <div className="ce-term-header">root@kali-2046:~/stego</div>
          <div className="ce-term-body">
            {history.map((line, i) => (
              <div key={i} className={`ce-term-line ce-term-${line.type}`}>
                {line.text}
              </div>
            ))}
            <div ref={termEndRef} />
          </div>
          <form onSubmit={runCommand} className="ce-term-input-row">
            <span className="ce-term-prompt">$</span>
            <input
              type="text"
              className="ce-term-input"
              placeholder="ls / strings / ..."
              value={cmdInput}
              onChange={(e) => setCmdInput(e.target.value)}
            />
          </form>
        </div>
      </div>
    </div>
  );
}