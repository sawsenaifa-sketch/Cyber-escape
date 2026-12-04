import React, { useState } from 'react';

export default function PuzzleCrypto({ onSolve }) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === 'nuitinfo{MUSEE2046}') {
      onSolve();
    } else {
      setError('❌ Clé invalide. Format attendu : nuitinfo{...}');
    }
  };

  return (
    <div className="ce-box">
      <h3>🔐 ÉNIGME 1/3 : CRYPTOGRAPHY (+20 PTS)</h3>
      <p>
        La clé d'entrée du pare-feu a été encodée en <strong>Base64</strong>. Déchiffrez cette chaîne :
      </p>
      <div className="ce-code-block" style={{ textAlign: 'center', fontSize: '1.05rem', letterSpacing: '1px' }}>
        bnVpdGluZm97TVVTRUUyMDQ2fQ==
      </div>

      <form onSubmit={handleSubmit} className="ce-input-row">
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
  );
}