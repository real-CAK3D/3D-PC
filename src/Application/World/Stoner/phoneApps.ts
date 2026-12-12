/**
 * What's on the phone on the couch arm. Web apps open right on the phone (and
 * can be installed from a real phone by scanning the QR code); Android apps
 * link to their page on the CAK3D_Creations hub, which has the install link.
 */
export type PhoneApp = {
    name: string;
    kind: 'web' | 'android';
    color: string;
    icon: string; // a character or emoji for the home screen
    url: string; // the web app, or the hub page with the install link
    note?: string;
};

export const HUB = 'https://cak3dcreations.vercel.app';
const hub = (slug: string) => `${HUB}/app.html?id=${slug}`;

export const phoneApps: PhoneApp[] = [
    { name: 'Arachnotes', kind: 'android', color: '#a35bff', icon: '🕷', url: hub('arachnotes'), note: 'Also on the web at arachnotes-web.vercel.app' },
    { name: 'Scanimal', kind: 'android', color: '#ff9b3d', icon: '🐾', url: hub('scanimal') },
    { name: 'Pokédex', kind: 'android', color: '#e3350d', icon: '◓', url: hub('pokedex') },
    { name: 'Flying Flocks', kind: 'android', color: '#e8a838', icon: '🐦', url: hub('flying-flocks') },
    { name: 'Foldman', kind: 'android', color: '#f0722b', icon: '📼', url: hub('foldman') },
    { name: 'TorqueClock', kind: 'android', color: '#ff5b5b', icon: '⏱', url: hub('torqueclock') },
    { name: 'Shelf & Stock', kind: 'web', color: '#c9a24a', icon: '🥫', url: 'https://shelfandstock.vercel.app' },
    { name: 'Home Inventory', kind: 'web', color: '#2bb85a', icon: '📦', url: 'https://home-inventory-37.vercel.app' },
    { name: 'CAK3Dmap', kind: 'web', color: '#ff4d4d', icon: '🌐', url: 'https://cak3dmap.vercel.app' },
    { name: 'ZeeT Chat', kind: 'web', color: '#8b5cf6', icon: '💜', url: 'https://zeetchat.vercel.app' },
    { name: 'theZen', kind: 'web', color: '#d9c7a3', icon: '🪨', url: 'https://thezen.vercel.app' },
    { name: 'CAK3D Creations', kind: 'web', color: '#5bd16a', icon: '🌿', url: HUB, note: 'Every build, with its install page' },
    { name: 'real-cak3d', kind: 'web', color: '#b04dff', icon: '꧁', url: 'https://real-cak3d.github.io/' },
    { name: 'MyPetID', kind: 'web', color: '#3d6aff', icon: '🐶', url: 'https://mypetid.vercel.app/' },
    { name: 'TheRealZayne', kind: 'web', color: '#3dd6ff', icon: '🎧', url: 'https://the-realzayne.github.io/', note: 'Gamer, music producer, creator' },
    { name: "Zayne's B-day", kind: 'web', color: '#ffd23d', icon: '🎂', url: 'https://zaynes-birthday.vercel.app' },
    { name: 'Corner Chronicle', kind: 'web', color: '#e07a24', icon: '📰', url: 'https://terminal-vnic.tailac984b.ts.net:8444/', note: 'Tailscale only' },
];
