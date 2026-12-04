import React, { useState } from 'react';

export default function PuzzleForensics({ onSolve }) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const downloadPcap = () => {
    const httpPayload =
      'POST /auth HTTP/1.1\r\n' +
      'Host: musee-humanite-2046.tn\r\n' +
      'User-Agent: PhantomSniffer/2.4\r\n' +
      'Content-Type: application/x-www-form-urlencoded\r\n' +
      'Content-Length: 36\r\n\r\n' +
      'usr=ghost&key=nuitinfo{SNIFFED_2046}';

    const encoder = new TextEncoder();
    const payloadBytes = encoder.encode(httpPayload);

    // En-tête Ethernet (14) + IPv4 (20) + TCP (20) = 54 octets
    const ethIpTcp = new Uint8Array([
      // Ethernet Header (14 bytes)
      0x00, 0x1a, 0x2b, 0x3c, 0x4d, 0x5e,
      0xaa, 0xbb, 0xcc, 0xdd, 0xee, 0xff,
      0x08, 0x00,
      // IPv4 Header (20 bytes)
      0x45, 0x00,
      ((40 + payloadBytes.length) >> 8) & 0xff, (40 + payloadBytes.length) & 0xff,
      0x1a, 0x2b, 0x40, 0x00, 0x40, 0x06, 0x00, 0x00,
      172, 16, 8, 99,   // Source IP: 172.16.8.99
      10, 0, 0, 5,      // Dest IP: 10.0.0.5
      // TCP Header (20 bytes)
      0xc3, 0x50, 0x00, 0x50, // Src Port 50000 -> Dst Port 80 (HTTP)
      0x00, 0x00, 0x00, 0x01,
      0x00, 0x00, 0x00, 0x01,
      0x50, 0x18, 0xff, 0xff,
      0x00, 0x00, 0x00, 0x00
    ]);

    const frameLen = ethIpTcp.length + payloadBytes.length;
    const totalBuffer = new Uint8Array(24 + 16 + frameLen);
    const view = new DataView(totalBuffer.buffer);

    // Global PCAP Header (24 bytes - Little Endian)
    view.setUint32(0, 0xa1b2c3d4, true); // Magic number Wireshark
    view.setUint16(4, 2, true);          // Major version
    view.setUint16(6, 4, true);          // Minor version
    view.setInt32(8, 0, true);           // GMT to local correction
    view.setUint32(12, 0, true);         // Accuracy of timestamps
    view.setUint32(16, 65535, true);     // Snaplen
    view.setUint32(20, 1, true);         // Network: LINKTYPE_ETHERNET

    // Packet Header (16 bytes)
    view.setUint32(24, 1796284800, true); // Timestamp sec
    view.setUint32(28, 409200, true);     // Timestamp usec
    view.setUint32(32, frameLen, true);   // Incl len
    view.setUint32(36, frameLen, true);   // Orig len

    totalBuffer.set(ethIpTcp, 40);
    totalBuffer.set(payloadBytes, 40 + ethIpTcp.length);

    const blob = new Blob([totalBuffer], { type: 'application/vnd.tcpdump.pcap' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'capture_2046.pcap';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === 'nuitinfo{SNIFFED_2046}') {
      onSolve();
    } else {
      setError('❌ Flag invalide. Analyse le fichier capture_2046.pcap avec Wireshark.');
    }
  };

  return (
    <div className="ce-box">
      <h3>📡 ÉNIGME 2/3 : NETWORK FORENSICS (+30 PTS)</h3>
      <p>
        Nos sondes ont capturé le trafic réseau de l'attaquant. Télécharge le fichier de capture et inspecte-le avec <strong>Wireshark</strong> pour extraire le flag caché :
      </p>

      <div style={{ textAlign: 'center', margin: '16px 0' }}>
        <button type="button" onClick={downloadPcap} className="ce-btn" style={{ background: '#00ffff', color: '#000' }}>
          📥 TÉLÉCHARGER capture_2046.pcap
        </button>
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