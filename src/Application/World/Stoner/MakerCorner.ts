import * as THREE from 'three';
import { menu } from './ContextMenu';
import Application from '../../Application';
import { canvasTexture, CM, inspectable, mat, RoundedBoxGeometry, shadows } from './props';
import { ROOM } from './Room';
import { hub, StashItem } from './stash';

/**
 * CAK3D's electronics bench on the back wall above the desk: a pegboard and two
 * floating shelves holding the real hardware CAK3D tinkers with — a Raspberry Pi
 * 5, ESP32 devboards running the Marauder and the Hu-Motian radar, thumb-sized
 * Seeed XIAO boards (Biscuit, What the Flock!), a couple of Meshtastic LoRa nodes
 * (a Wio Tracker and a XIAO + LoRa), and the Cheap Yellow Display. Each board is
 * modelled with its real tells — a screen, an antenna, a GPIO header, an RF can,
 * a USB-C port — so you can pick it out. Click one to look, click again (or
 * right-click) to open the project it runs on the PC.
 */

type Board = {
    name: string;
    sub: string; // the chip, printed on the silkscreen
    w: number; // real board size, cm
    d: number;
    color: string; // PCB color
    led?: string; // a lit status LED
    open?: StashItem; // what clicking it opens
    note?: string; // a right-click quip
    screen?: 'cyd' | 'wio'; // a display covering most of the top
    antenna?: boolean; // a LoRa whip antenna
    gpio?: boolean; // a 40-pin header (the Pi)
    ports?: boolean; // USB / Ethernet blocks (the Pi)
    shield?: boolean; // an RF can over the radio (ESP32 modules)
    usbc?: boolean; // a USB-C connector on the near edge
    tiny?: boolean; // a thumb-sized XIAO: castellated gold edges
};

const BOARDS: Board[] = [
    {
        name: 'Raspberry Pi 5',
        sub: 'Pi 5 · 8GB',
        w: 8.5,
        d: 5.6,
        color: '#1f7a3f',
        led: '#ff3b30',
        gpio: true,
        ports: true,
        open: { name: 'MapPI3', description: 'Trail mapping on the Pi 5.', language: 'Android · Web · Pi', url: 'http://mappi3.tailac984b.ts.net/', repo: hub('mappi3') },
    },
    {
        name: 'Cheap Yellow Display',
        sub: 'ESP32-2432S028R',
        w: 8.6,
        d: 5,
        color: '#c7a01a',
        led: '#ffcf4d',
        screen: 'cyd',
        usbc: true,
        open: { name: 'CYD Buddy', description: 'A desk-buddy face for the CYD (ESP32 "Cheap Yellow Display") — animated eyes, moods and touch reactions.', language: 'ESP32', url: hub('cyd-buddy') },
    },
    {
        name: 'ESP32 Marauder',
        sub: 'ESP32 DevKit v1',
        w: 5.5,
        d: 2.8,
        color: '#161a22',
        led: '#3d8bff',
        shield: true,
        usbc: true,
        open: { name: 'ESP32 Marauder', description: "justcallmekoko's ESP32 WiFi/BLE toolkit. Display-only here.", url: 'https://github.com/justcallmekoko/ESP32Marauder', repo: 'https://github.com/justcallmekoko/ESP32Marauder' },
    },
    {
        name: 'Hu-Motian radar',
        sub: 'ESP32 + LD2410B',
        w: 5.5,
        d: 2.8,
        color: '#2a1030',
        led: '#c040ff',
        shield: true,
        usbc: true,
        open: { name: 'Hu-Motian', description: 'A human radar: an ESP32 + 24 GHz mmWave sensor with a live 3D room where jointed figures walk, sit and lie down where it senses you.', language: 'Web · ESP32', url: 'https://hu-motian.vercel.app', repo: hub('hu-motian') },
    },
    {
        name: 'Wio Tracker',
        sub: 'Meshtastic · LoRa',
        w: 5.2,
        d: 2.6,
        color: '#141821',
        led: '#5bff8a',
        screen: 'wio',
        antenna: true,
        usbc: true,
        open: { name: 'Meshtastic', description: 'Off-grid LoRa mesh. The Wio Tracker node (screen, out of its case).', url: 'https://client.meshtastic.org/', repo: 'https://meshtastic.org/' },
    },
    {
        name: 'XIAO + LoRa',
        sub: 'XIAO ESP32 · SX1262',
        w: 2.1,
        d: 1.75,
        color: '#101014',
        led: '#ffd23d',
        antenna: true,
        tiny: true,
        usbc: true,
        note: 'The second Meshtastic node: a thumb-sized Seeed XIAO with a LoRa expansion.',
    },
    {
        name: 'Biscuit',
        sub: 'Seeed XIAO ESP32',
        w: 2.1,
        d: 1.75,
        color: '#101014',
        led: '#ff9b3d',
        tiny: true,
        usbc: true,
        open: { name: 'Biscuit', description: 'Biscuit firmware on a Seeed XIAO ESP32 (yattsu/biscuit).', url: 'https://github.com/yattsu/biscuit', repo: 'https://github.com/yattsu/biscuit' },
    },
    {
        name: 'What the Flock!',
        sub: 'XIAO ESP32-S3 Sense',
        w: 2.1,
        d: 1.75,
        color: '#101014',
        led: '#5bd1ff',
        tiny: true,
        usbc: true,
        open: { name: 'What the Flock!', description: 'Spot Flock Safety plate cameras on the road — detector firmware on a XIAO ESP32-S3 plus a phone app with camera-aware navigation.', language: 'Android · Web · ESP32', url: hub('what-the-flock') },
    },
];

// stand the boards up on the shelf, leaning back on the pegboard (near vertical, component side to the room)
const TILT = 1.28;
const PB = { w: 3200, h: 2000 };

export default class MakerCorner {
    application: Application;
    scene: THREE.Scene;
    leds: { mat: THREE.MeshBasicMaterial; base: THREE.Color; phase: number }[] = [];

    constructor() {
        this.application = new Application();
        this.scene = this.application.scene;
        this.build();
    }

    build() {
        const g = new THREE.Group();
        // on the back wall, above the left half of the desk (the monitor is around x 0)
        g.position.set(-2250, 0, ROOM.back + 40);

        // pegboard: a tan perforated panel
        const peg = canvasTexture(256, 160, (ctx, w, h) => {
            ctx.fillStyle = '#d7b982';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#9c8352';
            for (let y = 8; y < h; y += 14) for (let x = 8; x < w; x += 14) {
                ctx.beginPath();
                ctx.arc(x, y, 2.4, 0, Math.PI * 2);
                ctx.fill();
            }
        });
        peg.wrapS = peg.wrapT = THREE.RepeatWrapping;
        peg.repeat.set(10, 6);
        const board = new THREE.Mesh(new THREE.BoxGeometry(PB.w, PB.h, 30), new THREE.MeshStandardMaterial({ map: peg, roughness: 0.8 }));
        board.position.set(0, 1500, 0);
        g.add(board);

        // a title strip across the top of the pegboard
        const title = new THREE.Mesh(
            new THREE.PlaneGeometry(PB.w, 320),
            new THREE.MeshStandardMaterial({
                map: canvasTexture(1024, 128, (ctx, w, h) => {
                    ctx.fillStyle = '#1b1b22';
                    ctx.fillRect(0, 0, w, h);
                    ctx.fillStyle = '#5bff8a';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.font = 'bold 72px "Courier New", monospace';
                    ctx.fillText('CAK3D MAKER BENCH', w / 2, h / 2);
                }),
                roughness: 0.5,
            })
        );
        title.position.set(0, 2380, 20);
        g.add(title);

        this.hangTools(g);

        // two floating shelves holding the boards
        const shelfY = [820, 1680];
        const shelfMat = mat.std('#3a2a1a', 0.6);
        for (const y of shelfY) {
            const shelf = new THREE.Mesh(new RoundedBoxGeometry(PB.w - 200, 60, 460, 2, 20), shelfMat);
            shelf.position.set(0, y, 250);
            g.add(shelf);
            for (const bx of [-1, 1]) {
                const bracket = new THREE.Mesh(new THREE.BoxGeometry(40, 200, 400), shelfMat);
                bracket.position.set(bx * (PB.w / 2 - 300), y - 120, 230);
                g.add(bracket);
            }
        }
        // the shelf top surface the boards stand on
        this.row(g, BOARDS.slice(0, 4), shelfY[1] + 30, 250);
        this.row(g, BOARDS.slice(4), shelfY[0] + 30, 250);

        this.scene.add(shadows(g, true, false));
    }

    row(g: THREE.Group, boards: Board[], shelfTop: number, z: number) {
        const span = 2850;
        const step = span / boards.length;
        boards.forEach((b, i) => {
            const x = -span / 2 + step * (i + 0.5);
            g.add(this.board(b, x, shelfTop, z));
        });
    }

    /** One board, modelled with its real tells, stood up on the shelf */
    board(b: Board, x: number, shelfTop: number, z: number) {
        const grp = new THREE.Group();
        // scale so the thumb-sized boards still read, without blowing the big ones up
        const SCALE = THREE.MathUtils.clamp(6 / Math.max(b.w, b.d), 1, 2.8);
        const W = b.w * CM * SCALE;
        const D = b.d * CM * SCALE;
        const TH = 0.22 * CM;
        const dark = mat.std('#0b0b0f', 0.5);
        const gold = mat.std('#c9a84a', 0.35, 0.8);
        const silver = mat.std('#c4c8d0', 0.3, 0.9);

        // the PCB, with a silkscreen label on the top face (+y)
        const label = canvasTexture(256, Math.max(96, Math.round((256 * b.d) / b.w)), (ctx, w, h) => {
            ctx.fillStyle = b.color;
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = 'rgba(255,255,255,0.08)';
            for (let i = 0; i < 5; i++) ctx.fillRect(Math.random() * w, Math.random() * h, w * 0.3, 1.5);
            if (!b.screen) {
                ctx.fillStyle = '#e8e8ee';
                ctx.textAlign = 'center';
                ctx.font = `bold ${Math.round(h * 0.16)}px "Courier New", monospace`;
                ctx.fillText(b.name.toUpperCase().slice(0, 18), w / 2, h * 0.86);
                ctx.font = `${Math.round(h * 0.12)}px "Courier New", monospace`;
                ctx.fillStyle = '#9be69b';
                ctx.fillText(b.sub, w / 2, h * 0.97);
            }
        });
        const faces = [mat.std(b.color, 0.6), mat.std(b.color, 0.6), new THREE.MeshStandardMaterial({ map: label, roughness: 0.55 }), mat.std(b.color, 0.6), mat.std(b.color, 0.6), mat.std(b.color, 0.6)];
        const pcb = new THREE.Mesh(new THREE.BoxGeometry(W, TH, D), faces);
        pcb.position.y = TH / 2;
        grp.add(pcb);
        const topY = TH; // the component side

        if (b.tiny) {
            // castellated gold pads down the two long edges
            for (const sx of [-1, 1]) {
                const edge = new THREE.Mesh(new THREE.BoxGeometry(0.25 * CM, TH, D * 0.82), gold);
                edge.position.set(sx * (W / 2 - 0.12 * CM), TH / 2, 0);
                grp.add(edge);
            }
        }
        if (b.shield) {
            // an RF can (brushed metal box) over the radio
            const can = new THREE.Mesh(new RoundedBoxGeometry(W * 0.5, 0.45 * CM, D * 0.7, 1, 0.08 * CM), silver);
            can.position.set(-W * 0.18, topY + 0.22 * CM, 0);
            grp.add(can);
        }
        if (b.screen) {
            // a glass display covering most of the board
            const sw = W * 0.9;
            const sh = D * 0.82;
            const bezel = new THREE.Mesh(new THREE.BoxGeometry(sw, 0.08 * CM, sh), dark);
            bezel.position.set(0, topY + 0.04 * CM, 0);
            const face = new THREE.Mesh(new THREE.PlaneGeometry(sw * 0.9, sh * 0.86), new THREE.MeshBasicMaterial({ map: this.screenTex(b.screen) }));
            face.rotation.x = -Math.PI / 2;
            face.position.set(0, topY + 0.09 * CM, 0);
            grp.add(bezel, face);
        }
        if (b.gpio) {
            // a black 2x20 header block along the top long edge
            const header = new THREE.Mesh(new THREE.BoxGeometry(W * 0.82, 0.5 * CM, 0.5 * CM), dark);
            header.position.set(0, topY + 0.25 * CM, -D / 2 + 0.45 * CM);
            grp.add(header);
            // the big BCM SoC can in the middle
            const soc = new THREE.Mesh(new RoundedBoxGeometry(1.4 * CM, 0.3 * CM, 1.4 * CM, 1, 0.05 * CM), silver);
            soc.position.set(-W * 0.05, topY + 0.15 * CM, D * 0.05);
            grp.add(soc);
        }
        if (b.ports) {
            // the Pi's stacked USB + Ethernet on the near edge
            const usb = (xoff: number, c: string) => {
                const m = new THREE.Mesh(new THREE.BoxGeometry(1.1 * CM, 0.7 * CM, 1.5 * CM), mat.std(c, 0.4, 0.8));
                m.position.set(xoff, topY + 0.35 * CM, D / 2 - 0.5 * CM);
                grp.add(m);
            };
            usb(W / 2 - 0.9 * CM, '#2a2a2e');
            usb(W / 2 - 2.2 * CM, '#1e3a6e');
        }
        if (b.usbc) {
            // a USB-C connector on the near edge (rests toward the shelf once tilted)
            const port = new THREE.Mesh(new RoundedBoxGeometry(0.9 * CM, 0.32 * CM, 0.4 * CM, 1, 0.12 * CM), silver);
            port.position.set(b.gpio || b.ports ? -W / 2 + 0.6 * CM : 0, topY + 0.12 * CM, D / 2 - 0.1 * CM);
            grp.add(port);
        }
        if (b.antenna) {
            // a u.FL pigtail into a short black LoRa whip, angled up off a corner
            const ant = new THREE.Group();
            const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * CM, 0.22 * CM, 0.5 * CM, 10), dark);
            const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.1 * CM, 0.1 * CM, 5.5 * CM, 10), dark);
            rod.position.y = 3 * CM;
            const tip = new THREE.Mesh(new THREE.SphereGeometry(0.16 * CM, 10, 8), dark);
            tip.position.y = 5.7 * CM;
            ant.add(base, rod, tip);
            ant.position.set(W / 2 - 0.4 * CM, topY, -D / 2 + 0.4 * CM);
            ant.rotation.x = 0.25;
            grp.add(ant);
        }
        if (b.led) {
            const ledMat = new THREE.MeshBasicMaterial({ color: b.led });
            const led = new THREE.Mesh(new THREE.BoxGeometry(0.18 * CM, 0.14 * CM, 0.18 * CM), ledMat);
            led.position.set(-W / 2 + 0.5 * CM, topY + 0.07 * CM, D / 2 - 0.5 * CM);
            grp.add(led);
            this.leds.push({ mat: ledMat, base: new THREE.Color(b.led), phase: Math.random() * Math.PI * 2 });
        }

        // stand it up, component side to the room, resting its bottom edge on the shelf and leaning on the pegboard
        grp.rotation.x = TILT;
        const reach = (D / 2) * Math.sin(TILT) + TH;
        grp.position.set(x, shelfTop + reach, z - (D / 2) * Math.cos(TILT) + 0.6 * CM);

        // a small dark stand foot behind it, so it clearly leans rather than floats
        const foot = new THREE.Mesh(new THREE.BoxGeometry(W * 0.5, 0.5 * CM, 1.4 * CM), mat.std('#15151a', 0.6));
        foot.position.set(x, shelfTop + 0.25 * CM, z + 1.1 * CM);
        const holder = new THREE.Group();
        holder.add(grp, foot);

        inspectable(holder, new THREE.Vector3(0, 0.3, 1));
        holder.userData.menuTitle = b.name;
        const open = () => {
            const stash = this.application.world.deskStash;
            if (stash && b.open) stash.loadOnPc(b.open, 'desk');
        };
        const items: { label: string; run?: () => void; say?: string }[] = [{ label: 'Look closer', run: () => this.application.world.deskStash.inspect(holder) }];
        if (b.open) {
            holder.userData.onClick = open;
            items.push({ label: `Open ${b.open.name}`, run: open });
        }
        items.push({ label: 'Read the silkscreen', say: b.note || `${b.name} — ${b.sub}.` });
        menu(holder, items);
        return holder;
    }

    /** The little screen a board shows */
    screenTex(kind: 'cyd' | 'wio') {
        return canvasTexture(128, 96, (ctx, w, h) => {
            ctx.fillStyle = '#05080c';
            ctx.fillRect(0, 0, w, h);
            if (kind === 'cyd') {
                // CYD Buddy's face: two eyes on a dark screen
                ctx.fillStyle = '#5bd1ff';
                for (const ex of [w * 0.34, w * 0.66]) {
                    ctx.beginPath();
                    ctx.arc(ex, h * 0.45, 12, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.strokeStyle = '#5bd1ff';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(w / 2, h * 0.6, 16, 0.1 * Math.PI, 0.9 * Math.PI);
                ctx.stroke();
            } else {
                // Wio Tracker: a Meshtastic node list
                ctx.fillStyle = '#5bff8a';
                ctx.font = 'bold 13px "Courier New", monospace';
                ctx.fillText('MESH  3 nodes', 6, 16);
                ctx.fillStyle = '#9be69b';
                ctx.font = '11px "Courier New", monospace';
                ctx.fillText('!a1b2  -72dB', 6, 36);
                ctx.fillText('!c3d4  -88dB', 6, 52);
                ctx.fillText('CAK3D  ok', 6, 72);
            }
        });
    }

    /** Tools hung on the pegboard */
    hangTools(g: THREE.Group) {
        const steel = mat.std('#b8bcc4', 0.3, 0.9);
        const handle = (c: string) => mat.std(c, 0.5);

        const iron = new THREE.Group();
        const ironHandle = new THREE.Mesh(new THREE.CylinderGeometry(1.2 * CM, 1 * CM, 10 * CM, 12), handle('#1e5bb8'));
        ironHandle.rotation.z = Math.PI / 2;
        const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.15 * CM, 0.5 * CM, 6 * CM, 10), steel);
        tip.rotation.z = Math.PI / 2;
        tip.position.x = 7.5 * CM;
        iron.add(ironHandle, tip);
        iron.position.set(1080, 1490, 55);
        iron.rotation.z = -0.35;
        g.add(iron);

        const tool = (x: number, c: string, open: number) => {
            const t = new THREE.Group();
            for (const s of [-1, 1]) {
                const arm = new THREE.Mesh(new RoundedBoxGeometry(1.2 * CM, 11 * CM, 0.8 * CM, 1, 0.3 * CM), handle(c));
                arm.position.y = -3 * CM;
                arm.rotation.z = s * open;
                const jaw = new THREE.Mesh(new THREE.ConeGeometry(0.8 * CM, 6 * CM, 8), steel);
                jaw.position.y = 5 * CM;
                jaw.rotation.z = -s * open * 0.5;
                const half = new THREE.Group();
                half.add(arm, jaw);
                t.add(half);
            }
            t.position.set(x, 1500, 55);
            g.add(t);
        };
        tool(-1000, '#c42b2b', 0.12);
        tool(-640, '#ffd23d', 0.16);

        const dmm = new THREE.Mesh(new RoundedBoxGeometry(11 * CM, 16 * CM, 3 * CM, 2, 1 * CM), mat.std('#e0a21a', 0.5));
        const dmmScreen = new THREE.Mesh(
            new THREE.PlaneGeometry(8 * CM, 4 * CM),
            new THREE.MeshBasicMaterial({
                map: canvasTexture(128, 64, (ctx, w, h) => {
                    ctx.fillStyle = '#9fd9a0';
                    ctx.fillRect(0, 0, w, h);
                    ctx.fillStyle = '#123';
                    ctx.textAlign = 'right';
                    ctx.font = 'bold 34px "Courier New", monospace';
                    ctx.fillText('4.20', w - 8, 44);
                }),
            })
        );
        dmmScreen.position.set(0, 4 * CM, 1.6 * CM);
        dmm.add(dmmScreen);
        dmm.position.set(1340, 1040, 65);
        dmm.rotation.z = 0.1;
        g.add(dmm);

        const solder = new THREE.Mesh(new THREE.TorusGeometry(4 * CM, 1.6 * CM, 10, 24), mat.std('#8a8f99', 0.4, 0.7));
        solder.rotation.x = Math.PI / 2;
        solder.position.set(-1250, 1050, 75);
        g.add(solder);
    }

    update() {
        const t = this.application.time.elapsed;
        for (const l of this.leds) {
            const k = 0.55 + 0.45 * Math.sin(t * 0.004 + l.phase);
            l.mat.color.copy(l.base).multiplyScalar(0.6 + k * 0.6);
        }
    }
}
