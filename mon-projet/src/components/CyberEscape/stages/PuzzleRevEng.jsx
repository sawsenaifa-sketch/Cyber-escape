import React, { useState, useRef, useEffect } from 'react';

export default function PuzzleRevEng({ onSolve }) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [executable, setExecutable] = useState(false);
  const [cmdInput, setCmdInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'sys', text: 'Kali-2046 TTY2 — ELF64 Reverse Engineering Lab' },
    { type: 'sys', text: 'Binary "vault_keygen_2046" loaded. Type "help" for tools.' },
  ]);
  const termEndRef = useRef(null);

  useEffect(() => {
    termEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const downloadBinary = () => {
    const elfHeader = new Uint8Array([0x7f, 0x45, 0x4c, 0x46, 0x02, 0x01, 0x01, 0x00]);
    const asmDump = new TextEncoder().encode(
      '\n// ELF64 Disassembly: check_key()\n' +
        '// XOR_KEY = 0x2A (42)\n' +
        '// TARGET_HEX = 445f435e43444c455178197c1978791975671e797e1e78751e1c57\n'
    );
    const data = new Uint8Array(elfHeader.length + asmDump.length);
    data.set(elfHeader, 0);
    data.set(asmDump, elfHeader.length);

    const blob = new Blob([data], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vault_keygen_2046';
    a.click();
    URL.revokeObjectURL(url);
  };

  const runCommand = (e) => {
    e.preventDefault();
    const raw = cmdInput.trim();
    if (!raw) return;

    const newLines = [{ type: 'cmd', text: `agent@2046:~/rev$ ${raw}` }];
    const cmd = raw.toLowerCase();

    if (cmd === 'help') {
      newLines.push({
        type: 'out',
        text: 'Commands: ls -la, chmod +x <bin>, ./<bin>, strings <bin>, objdump -d <bin>, python3 -c "...", clear',
      });
    } else if (cmd === 'clear') {
      setHistory([]);
      setCmdInput('');
      return;
    } else if (cmd === 'ls' || cmd === 'ls -la') {
      const perms = executable ? '-rwxr-xr-x' : '-rw-r--r--';
      newLines.push({ type: 'out', text: `${perms} 1 root 2046  16.4K  vault_keygen_2046` });
    } else if (cmd === 'chmod +x vault_keygen_2046') {
      setExecutable(true);
      newLines.push({ type: 'out', text: '[+] Execution permission (+x) granted to vault_keygen_2046.' });
    } else if (cmd.startsWith('./vault_keygen_2046')) {
      if (!executable) {
        newLines.push({ type: 'err', text: 'bash: ./vault_keygen_2046: Permission denied' });
      } else if (raw.includes('nuitinfo{R3V3RS3_M4ST3R_46}')) {
        newLines.push({ type: 'success', text: '[ACCESS GRANTED] Valid Master Key!' });
      } else {
        newLines.push({
          type: 'out',
          text: 'Usage: ./vault_keygen_2046 <KEY>\n[!] Error: Invalid key. Inspect check_key() via objdump.',
        });
      }
    } else if (cmd === 'strings vault_keygen_2046') {
      newLines.push({
        type: 'out',
        text: 'Usage: ./vault_keygen_2046 <KEY>\n[ACCESS GRANTED]\ncheck_key\nXOR_ROUTINE_0x2A',
      });
    } else if (cmd.includes('objdump') && cmd.includes('vault_keygen_2046')) {
      newLines.push({
        type: 'out',
        text:
          '00001149 <check_key>:\n' +
          '  1152: mov eax, [rbp-0x4]\n' +
          '  1158: xor eax, 0x2a        ; XOR each byte with 0x2A (42)\n' +
          '  1160: cmp eax, [rodata+i]  ; Target Hex:\n' +
          '  445f435e43444c455178197c1978791975671e797e1e78751e1c57',
      });
    } else if (
      raw.includes('python3') &&
      raw.includes('0x2a') &&
      raw.includes('445f435e43444c455178197c1978791975671e797e1e78751e1c57')
    ) {
      newLines.push({
        type: 'success',
        text: 'nuitinfo{R3V3RS3_M4ST3R_46}',
      });
    } else {
      newLines.push({
        type: 'err',
        text: 'sh: invalid syntax or missing flag. Type "help" for reverse engineering commands.',
      });
    }

    setHistory((prev) => [...prev, ...newLines]);
    setCmdInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === 'nuitinfo{R3V3RS3_M4ST3R_46}') {
      onSolve();
    } else {
      setError('❌ Clé maître invalide. Désassemble vault_keygen_2046 et inverse le XOR.');
    }
  };

  return (
    <div className="ce-box">
      <h3>⚙️ ÉNIGME 5/5 : REVERSE ENGINEERING (+200 PTS)</h3>

      <div className="ce-split-layout">
        {/* 2/3 Gauche : Briefing + Validation */}
        <div className="ce-split-left">
          <p style={{ marginTop: 0 }}>
            Le verrou final du noyau est protégé par le binaire compilé <strong>vault_keygen_2046</strong>. Rends-le exécutable, désassemble sa fonction <code>check_key()</code> dans le terminal et inverse son algorithme <strong>XOR</strong> pour reconstituer le flag :
          </p>

          <div style={{ margin: '12px 0' }}>
            <button
              type="button"
              onClick={downloadBinary}
              className="ce-btn"
              style={{ background: '#ff7eb3', color: '#000', fontSize: '0.82rem' }}
            >
              📥 TÉLÉCHARGER vault_keygen_2046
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
          <div className="ce-term-header">root@kali-2046:~/rev</div>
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
              placeholder="chmod +x / objdump / ..."
              value={cmdInput}
              onChange={(e) => setCmdInput(e.target.value)}
            />
          </form>
        </div>
      </div>
    </div>
  );
}