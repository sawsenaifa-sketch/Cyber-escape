import React from 'react';

export default function LandingPage({ onNext }) {
  return (
    <div className="ce-box" style={{ textAlign: 'center' }}>
      <h3>⚠️ ALERTE SYSTÈME — ACCÈS BLOQUÉ</h3>
      <p>
        Quelqu'un a verrouillé les archives du{' '}
        <strong>Musée des Réussites de l'Humanité (2006–2046)</strong> et nos souvenirs commencent à disparaître.
      </p>
      <p>
        On a besoin de toi pour reprendre le contrôle avant qu'il ne soit trop tard.
      </p>
      <button onClick={onNext} className="ce-btn" style={{ marginTop: '15px' }}>
        ENTRER DANS LE SYSTÈME {'>'}
      </button>
    </div>
  );
}