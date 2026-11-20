import React, { useEffect, useState } from 'react';
import eventBus from '../EventBus';
import { Certificate, wallSlots } from '../../World/Stoner/certificateList';

/** The certificate you clicked on the wall, readable up close: what was built, with a link to it */
const CertificatePanel: React.FC = () => {
    const [cert, setCert] = useState<Certificate | null>(null);

    useEffect(() => {
        eventBus.on('openCertificate', (d: { id: string }) => setCert(wallSlots().find((c) => c.id === d.id) || null));
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setCert(null);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    if (!cert) return null;
    return (
        <div id="prevent-click" style={styles.backdrop} onMouseDown={(e) => e.target === e.currentTarget && setCert(null)}>
            <div style={styles.card} role="dialog" aria-label={`${cert.title}: ${cert.awardedTo}`}>
                <button style={styles.close} onMouseDown={() => setCert(null)} aria-label="Close">
                    ✕
                </button>
                <div style={styles.inner}>
                    <p style={styles.kicker}>{cert.done ? cert.title : 'Reserved frame'}</p>
                    {cert.done ? <p style={styles.small}>This certifies that</p> : null}
                    <h2 style={styles.name}>{cert.awardedTo}</h2>
                    <p style={styles.for}>{cert.forWhat}</p>
                    <p style={styles.summary}>{cert.summary}</p>
                    {cert.highlights.length ? (
                        <ul style={styles.list}>
                            {cert.highlights.map((h) => (
                                <li key={h} style={styles.item}>
                                    <span style={styles.star}>★</span> {h}
                                </li>
                            ))}
                        </ul>
                    ) : null}
                    {cert.stack ? <p style={styles.stack}>{cert.stack}</p> : null}
                    <div style={styles.footer}>
                        <span>
                            <span style={styles.sign}>CAK3D</span>
                            <br />
                            <span style={styles.small}>CAK3D Creations{cert.issued ? ` · ${cert.issued}` : ''}</span>
                        </span>
                        {cert.url ? (
                            <a href={cert.url} target="_blank" rel="noopener noreferrer" style={styles.button}>
                                {cert.urlLabel || 'Visit the site'} ›
                            </a>
                        ) : null}
                    </div>
                </div>
            </div>
        </div>
    );
};

const serif = 'Georgia, "Times New Roman", serif';
const text: React.CSSProperties = { fontFamily: serif, color: '#1f3a2c', textTransform: 'none', letterSpacing: 'normal', fontWeight: 400 };
const styles: { [k: string]: React.CSSProperties } = {
    backdrop: { position: 'fixed', inset: 0, zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: 'rgba(10, 4, 20, 0.55)' },
    card: { position: 'relative', width: 'min(640px, 100%)', maxHeight: '90vh', overflowY: 'auto', background: 'radial-gradient(circle at 50% 40%, #fbf5e4, #e8d9b5)', border: '10px solid #b8902c', outline: '2px solid #1f3a2c', outlineOffset: -18, borderRadius: 4, boxShadow: '0 20px 60px rgba(0,0,0,.6)', color: '#1f3a2c', fontFamily: serif },
    inner: { padding: '34px 34px 26px', textAlign: 'center' },
    close: { position: 'absolute', top: 10, right: 12, width: 36, height: 36, border: 0, background: 'none', fontSize: 20, color: '#1f3a2c', cursor: 'pointer' },
    kicker: { ...text, margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase' },
    small: { ...text, margin: '6px 0 0', fontStyle: 'italic', fontSize: 14, color: '#4a4434' },
    name: { ...text, fontWeight: 700, margin: '6px 0 4px', fontSize: 'clamp(26px, 6vw, 38px)', fontStyle: 'italic', color: '#7a1f1f', borderBottom: '2px solid #b8902c', paddingBottom: 6 },
    for: { ...text, margin: '10px 0 0', fontWeight: 700, fontSize: 18 },
    summary: { ...text, margin: '14px 0 0', fontSize: 15, lineHeight: 1.5, textAlign: 'left' },
    list: { listStyle: 'none', margin: '14px 0 0', padding: 0, textAlign: 'left', display: 'grid', gap: 7 },
    item: { ...text, fontSize: 14, lineHeight: 1.45 },
    star: { color: '#b8902c' },
    stack: { ...text, margin: '14px 0 0', fontSize: 13, color: '#5a5240' },
    footer: { marginTop: 22, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', textAlign: 'left' },
    sign: { ...text, fontFamily: '"Brush Script MT", "Segoe Script", cursive', fontSize: 30 },
    button: { display: 'inline-block', padding: '10px 18px', background: '#1f3a2c', color: '#fbf5e4', borderRadius: 999, textDecoration: 'none', fontFamily: 'system-ui, sans-serif', fontWeight: 700, fontSize: 15 },
};

export default CertificatePanel;
