import * as THREE from 'three';
import Application from '../../Application';
import UIEventBus from '../../UI/EventBus';
import { canvasTexture, inspectable, mat, shadows, woodTexture } from './props';
import { menu } from './ContextMenu';
import { ROOM } from './Room';
import { Certificate, wallSlots } from './certificateList';

// The wall to the right of the door, facing into the room
const WALL = { x: 4200, z: ROOM.front, rows: [2850, 1800] };
const FRAME = { w: 1150, h: 880, depth: 70, border: 70 };
const GAP_X = 1400; // centre to centre

/**
 * A wall of framed certificates by the door, one per finished build (see
 * certificates.ts). Click once to walk up to the wall, click a certificate to
 * read it. Empty frames hang as "reserved" blanks for the next build.
 */
export default class Certificates {
    application: Application;
    scene: THREE.Scene;
    group = new THREE.Group();

    constructor() {
        this.application = new Application();
        this.scene = this.application.scene;
        const front = new THREE.Vector3(0, 0.12, -1);

        wallSlots().forEach((cert, i) => {
            const frame = this.frame(cert);
            const col = i % 2;
            const row = Math.floor(i / 2);
            frame.position.set(WALL.x + (col === 0 ? GAP_X / 2 : -GAP_X / 2), WALL.rows[row], WALL.z - FRAME.depth / 2 - 10);
            frame.rotation.y = Math.PI; // face into the room
            frame.rotation.z = (i % 3 === 1 ? 1 : i % 3 === 2 ? -1 : 0) * 0.006; // hung by hand
            this.group.add(frame);

            // first click walks up to the wall; a click on a certificate then opens it
            frame.userData.onClick = () => UIEventBus.dispatch('openCertificate', { id: cert.id });
            frame.userData.anywhere = true;
            inspectable(frame, front); // a close look at this one certificate
            menu(frame, () => [
                { label: cert.done ? 'Read the certificate' : 'Read it', run: () => UIEventBus.dispatch('openCertificate', { id: cert.id }) },
                ...(cert.url ? [{ label: cert.urlLabel || 'Visit the site', run: () => window.open(cert.url, '_blank', 'noopener') }] : []),
            ]);
        });

        this.group.add(this.plaque());
        this.scene.add(shadows(this.group, true, false));
    }

    /** A wooden frame with a gold inner edge around the certificate */
    frame(cert: Certificate) {
        const g = new THREE.Group();
        const wood = new THREE.MeshStandardMaterial({ map: woodTexture('#2c1b10'), roughness: 0.55 });
        const { w, h, depth, border } = FRAME;
        const bar = (bw: number, bh: number, x: number, y: number) => {
            const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, depth), wood);
            m.position.set(x, y, 0);
            g.add(m);
        };
        bar(w, border, 0, h / 2 - border / 2);
        bar(w, border, 0, -h / 2 + border / 2);
        bar(border, h - border * 2, -w / 2 + border / 2, 0);
        bar(border, h - border * 2, w / 2 - border / 2, 0);

        // gold fillet just inside the wood
        const gold = mat.std('#c9a227', 0.35, 0.8);
        const inner = { w: w - border * 2, h: h - border * 2 };
        const fillet = (fw: number, fh: number, x: number, y: number) => {
            const m = new THREE.Mesh(new THREE.BoxGeometry(fw, fh, 16), gold);
            m.position.set(x, y, depth / 2 - 18);
            g.add(m);
        };
        fillet(inner.w, 14, 0, inner.h / 2 - 7);
        fillet(inner.w, 14, 0, -inner.h / 2 + 7);
        fillet(14, inner.h, -inner.w / 2 + 7, 0);
        fillet(14, inner.h, inner.w / 2 - 7, 0);

        // the certificate itself (slightly lit so it reads in the purple room)
        const tex = certificateTexture(cert);
        const paper = new THREE.Mesh(
            new THREE.PlaneGeometry(inner.w - 28, inner.h - 28),
            new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.32 })
        );
        paper.position.z = depth / 2 - 30;
        g.add(paper);

        // backing board
        const back = new THREE.Mesh(new THREE.BoxGeometry(w - 20, h - 20, 10), mat.std('#1a120b', 0.9));
        back.position.z = -depth / 2 + 5;
        g.add(back);
        return g;
    }

    /** A small brass plate above the frames */
    plaque() {
        const tex = canvasTexture(1024, 160, (ctx, w, h) => {
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0, '#e6c56a');
            grad.addColorStop(0.5, '#b8902c');
            grad.addColorStop(1, '#8a6a1c');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#5b4510';
            ctx.lineWidth = 6;
            ctx.strokeRect(12, 12, w - 24, h - 24);
            ctx.fillStyle = '#2a1e05';
            ctx.textAlign = 'center';
            ctx.font = '700 64px Georgia, "Times New Roman", serif';
            ctx.fillText('BUILT  &  DELIVERED', w / 2, 92);
            ctx.font = 'italic 30px Georgia, serif';
            ctx.fillText('CAK3D Creations', w / 2, 136);
        });
        const m = new THREE.Mesh(
            new THREE.BoxGeometry(1500, 234, 24),
            [mat.std('#8a6a1c', 0.4, 0.8), mat.std('#8a6a1c', 0.4, 0.8), mat.std('#8a6a1c', 0.4, 0.8), mat.std('#8a6a1c', 0.4, 0.8), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35, metalness: 0.6, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.25 }), mat.std('#8a6a1c', 0.4, 0.8)]
        );
        m.position.set(WALL.x, WALL.rows[0] + FRAME.h / 2 + 300, WALL.z - 22);
        m.rotation.y = Math.PI;
        return m;
    }
}

/** The certificate drawn on parchment: border, title, name, what for, seal and signature */
export function certificateTexture(c: Certificate) {
    return canvasTexture(1400, 1000, (ctx, w, h) => {
        // parchment
        const bg = ctx.createRadialGradient(w / 2, h / 2, 100, w / 2, h / 2, w * 0.75);
        bg.addColorStop(0, c.done ? '#fbf5e4' : '#efe9da');
        bg.addColorStop(1, c.done ? '#e8d9b5' : '#d9d1bd');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // double border with corner diamonds
        const ink = c.done ? '#1f3a2c' : '#8b8577';
        const gold = c.done ? '#b8902c' : '#b5ab95';
        ctx.strokeStyle = gold;
        ctx.lineWidth = 14;
        ctx.strokeRect(40, 40, w - 80, h - 80);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 3;
        ctx.strokeRect(66, 66, w - 132, h - 132);
        ctx.fillStyle = gold;
        [[66, 66], [w - 66, 66], [66, h - 66], [w - 66, h - 66]].forEach(([x, y]) => {
            ctx.beginPath();
            ctx.moveTo(x, y - 22);
            ctx.lineTo(x + 22, y);
            ctx.lineTo(x, y + 22);
            ctx.lineTo(x - 22, y);
            ctx.closePath();
            ctx.fill();
        });

        ctx.textAlign = 'center';
        ctx.fillStyle = ink;
        if (!c.done) {
            ctx.font = '700 92px Georgia, "Times New Roman", serif';
            ctx.fillText('RESERVED', w / 2, h / 2 - 20);
            ctx.font = 'italic 44px Georgia, serif';
            ctx.fillText('for the next build', w / 2, h / 2 + 50);
            ctx.setLineDash([18, 14]);
            ctx.strokeStyle = ink;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(w / 2 - 300, h / 2 + 140);
            ctx.lineTo(w / 2 + 300, h / 2 + 140);
            ctx.stroke();
            ctx.setLineDash([]);
            return;
        }

        ctx.font = '700 84px Georgia, "Times New Roman", serif';
        ctx.fillText(c.title.toUpperCase(), w / 2, 200);
        ctx.font = 'italic 38px Georgia, serif';
        ctx.fillText('This certifies that', w / 2, 290);

        // the name, as large as fits
        let size = 100;
        ctx.font = `italic 700 ${size}px Georgia, serif`;
        while (ctx.measureText(c.awardedTo).width > w - 260 && size > 50) {
            size -= 4;
            ctx.font = `italic 700 ${size}px Georgia, serif`;
        }
        ctx.fillStyle = '#7a1f1f';
        ctx.fillText(c.awardedTo, w / 2, 410);
        ctx.strokeStyle = gold;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(220, 440);
        ctx.lineTo(w - 220, 440);
        ctx.stroke();

        ctx.fillStyle = ink;
        ctx.font = '36px Georgia, serif';
        ctx.fillText('has been built and delivered:', w / 2, 510);
        ctx.font = '700 46px Georgia, serif';
        wrap(ctx, c.forWhat, w / 2, 575, w - 300, 54);
        if (c.stack) {
            ctx.font = '28px Georgia, serif';
            ctx.fillStyle = '#5a5240';
            ctx.fillText(c.stack, w / 2, 690);
        }

        // gold seal with a star
        const sx = 230;
        const sy = h - 200;
        ctx.fillStyle = '#c9a227';
        ctx.beginPath();
        for (let i = 0; i < 32; i++) {
            const r = i % 2 ? 92 : 104;
            const a = (i / 32) * Math.PI * 2;
            ctx.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#a8841b';
        ctx.beginPath();
        ctx.arc(sx, sy, 74, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f3dc8a';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const r = i % 2 ? 22 : 52;
            const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
            ctx.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();

        // signature and date
        ctx.fillStyle = ink;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2;
        const line = (x: number, label: string, value: string, font: string) => {
            ctx.beginPath();
            ctx.moveTo(x - 200, h - 175);
            ctx.lineTo(x + 200, h - 175);
            ctx.stroke();
            ctx.font = font;
            ctx.fillText(value, x, h - 190);
            ctx.font = '26px Georgia, serif';
            ctx.fillText(label, x, h - 140);
        };
        line(w / 2 + 80, 'CAK3D Creations', 'CAK3D', 'italic 52px "Brush Script MT", "Segoe Script", cursive');
        line(w - 300, 'Issued', c.issued || '', '34px Georgia, serif');
    });
}

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number) {
    const words = text.split(' ');
    let line = '';
    for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > max && line) {
            ctx.fillText(line, x, y);
            line = word;
            y += lh;
        } else line = test;
    }
    if (line) ctx.fillText(line, x, y);
}
