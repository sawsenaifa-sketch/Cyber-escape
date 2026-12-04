import React from 'react';

export default function MissionBriefing({ onStart }) {
  return (
    <div className="ce-box" style={{ textAlign: 'center' }}>
      <h3>👋 BIENVENUE DANS LE SYSTÈME</h3>
      <p>
        Le pirate a verrouillé l'accès au musée derrière <strong>5 pare-feux</strong> : cryptographie, analyse réseau, sécurité web, stéganographie et rétro-ingénierie.
      </p>
      <p>
        Débloque chaque verrou en entrant le flag au format <strong>nuitinfo&#123;...&#125;</strong>.
      </p>
      <p style={{ color: '#ffea00', fontSize: '0.88rem', marginTop: '14px' }}>
        ⏳ Tu as 15 minutes pour accumuler les 400 points et restaurer les archives.
      </p>
      <button type="button" onClick={onStart} className="ce-btn" style={{ marginTop: '12px' }}>
        COMMENCER {'>'}
      </button>
    </div>
  );
}