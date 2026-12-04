import React, { useState, useEffect } from 'react';

export default function PuzzleWebSec({ onSolve }) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // Stocke le jeton côté client dans le LocalStorage du navigateur
    localStorage.setItem('vault_token', 'nuitinfo{AMAN_2046_KEY}');

    return () => {
      // Nettoie le jeton une fois l'étape terminée ou quittée
      localStorage.removeItem('vault_token');
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === 'nuitinfo{AMAN_2046_KEY}') {
      localStorage.removeItem('vault_token');
      onSolve();
    } else {
      setError('❌ Jeton refusé par le coffre.');
    }
  };

  return (
    <div className="ce-box" id="vault-gate">
      <h3>🌐 ÉNIGME 3/3 : WEB SECURITY (+50 PTS)</h3>
      <p>
        Pour éviter de se reconnecter à chaque redémarrage, le développeur a sauvegardé son jeton d'accès directement dans le stockage local du navigateur (<strong>Local Storage</strong>). Retrouve-le pour déverrouiller le coffre :
      </p>

      <div className="ce-code-block" style={{ fontSize: '0.88rem', letterSpacing: '1px' }}>
        <div>🔒 MODULE : <strong>#vault-gate</strong></div>
        <div style={{ color: '#ffea00', marginTop: '4px' }}>
          STORAGE_KEY : <strong>vault_token</strong> (Exposed)
        </div>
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
  );
}