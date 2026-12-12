/**
 * What lives on and in the desk. Edit freely: `model` picks a gadget, and
 * anything without one is a floppy disk. Picking something from a drawer
 * loads it on the PC (floppies get inserted into the drive first).
 */
export type StashModel = 'pi' | 'cyd' | 'gameboy' | 'watch' | 'stopwatch' | 'card';

export type StashItem = {
    name: string;
    description?: string;
    language?: string;
    url?: string; // live site / app (or its CAK3D_Creations page when it has no site)
    repo?: string; // its CAK3D_Creations page, when `url` is a live site
    color?: string; // label color
    model?: StashModel;
};

/** Every build's own page on the CAK3D_Creations hub (install / flash / download links live there) */
export const HUB = 'https://cak3dcreations.vercel.app';
export const hub = (slug: string) => `${HUB}/app.html?id=${slug}`;

/**
 * Top drawer: gadgets first, then a stack of floppies (the drawer holds three
 * rows of six). `language` is what's printed on the label: the platforms.
 */
export const apps: StashItem[] = [
    { name: 'MapPI3', description: 'A phone-first trail companion — plan, launch and navigate hikes with offline route packs and OSM trail geometry, headed for a Raspberry Pi field kit.', language: 'Android · Web · Pi', url: 'http://mappi3.tailac984b.ts.net/', repo: hub('mappi3'), model: 'pi' },
    { name: 'Scanimal', description: 'A tamagotchi-style pocket buddy you raise by scanning the world — feed it barcodes, QR codes and NFC tags, take it on walks, and let it sniff Wi-Fi, Bluetooth and cell towers on a pulsing radar.', language: 'Android', url: hub('scanimal'), model: 'cyd' },
    { name: 'Pokédex', description: 'A real-life Kanto-style Pokédex for your phone — walk a real map to find and catch all 1025 Pokémon, scan them in AR, and raise your buddy TamaPoke-style.', language: 'Android · Web', url: hub('pokedex'), model: 'gameboy' },
    { name: 'GTA-Watch', description: 'A GTA-style minimap and turn-by-turn watch on an ESP32-S3 AMOLED, with an Android companion app.', language: 'ESP32 · Android', url: hub('gta-watch'), model: 'watch' },
    { name: 'Flocked Up', description: 'Crow-themed standalone Flipper-style firmware for the LilyGo T-Embed CC1101 Plus — sub-GHz, Wi-Fi, BLE, NFC and IR, part of the Flying Flocks fleet.', language: 'ESP32', url: `${HUB}/flash.html`, repo: hub('flocked-up'), color: '#b24bff' },
    { name: 'Flying Flocks', description: 'Drive and the invisible lights up — Wi-Fi, Bluetooth, sub-GHz, cameras, mesh and aircraft, mapped live and scored.', language: 'Android · ESP32', url: hub('flying-flocks'), color: '#e8a838' },
    { name: 'What the Flock!', description: 'Spot Flock Safety plate cameras on the road — detector firmware on a XIAO ESP32-S3 plus a phone app with camera-aware navigation.', language: 'Android · Web · ESP32', url: hub('what-the-flock'), color: '#a855f7' },
    { name: 'MaurCAK3D', description: 'An ESP32 Marauder fork for the XIAO ESP32-C5 that joins the Flying Flocks fleet over BLE.', language: 'ESP32', url: `${HUB}/flash.html`, repo: hub('maurcak3d'), color: '#5bc8b0' },
    { name: 'wtBLEep', description: 'A dual-band Wi-Fi + sub-GHz sensor node for the Flying Flocks fleet.', language: 'ESP32', url: `${HUB}/flash.html`, repo: hub('wtbleep'), color: '#4fd1ff' },
    { name: 'Hu-Motian', description: 'A human radar: an ESP32 + 24 GHz mmWave sensor with a live 3D room where jointed figures walk, sit and lie down where it senses you.', language: 'Web · ESP32', url: 'https://hu-motian.vercel.app', repo: hub('hu-motian'), color: '#3987e5' },
    { name: 'CAK3Dvision', description: 'A spy-satellite view of the planet with real data — flights, ships, satellites, weather, quakes and public cameras on a photorealistic 3D globe.', language: 'Web · Windows', url: hub('cak3dvision'), color: '#4fe3ff' },
    { name: 'Spac3-Gh0st', description: 'A windowed Pi hacker-companion with a Pwnagotchi-style face — passive Wi-Fi/BT/LAN awareness and a 10-theme glass dashboard for your own lab.', language: 'Pi · Web', url: 'http://hack-safe.tailac984b.ts.net:8765/', repo: hub('spac3-gh0st'), color: '#36ff7a' },
    { name: 'Arachnotes', description: 'Give it any text and an animated spider crawls it keyword by keyword, and spins it into a study guide, flashcards, a keyword map and cited notes.', language: 'Android · Web', url: 'https://arachnotes-web.vercel.app', repo: hub('arachnotes'), color: '#a35bff' },
    { name: 'Cell-u-Lure', description: 'See and control any of your linked Android phones from any other.', language: 'Android', url: hub('cell-u-lure'), color: '#2fbf71' },
    { name: 'CYD Buddy', description: 'A desk-buddy face for the CYD (ESP32 "Cheap Yellow Display") — animated eyes, moods and touch reactions.', language: 'ESP32', url: hub('cyd-buddy'), color: '#ffd23d' },
    { name: 'Foldman', description: "A walkman for the Galaxy Z Fold. A fork of deveshrai's Foldman.", language: 'Android', url: hub('foldman'), color: '#f0722b' },
    { name: 'Classipod', description: "The classic click-wheel music player on your phone. A fork of Aditya R's Classipod.", language: 'Android', url: hub('classipod'), color: '#cfd6dd' },
    { name: 'NeuroLab', description: 'A browser mission-control dashboard for a living clean-room facility simulation.', language: 'Web', url: hub('neurolab'), color: '#ff5bd1' },
    { name: 'Onstell', description: 'A cross-platform software KVM in early development (work in progress).', language: 'Win · Mac · Linux', url: hub('onstell'), color: '#c3a6ff' },
    { name: 'CAK3DBot', description: 'A Discord server bot for the ꧁ᙃᥲყ Z ᙅᗣҜӠᙃ꧂ Discord and DayZ servers (work in progress).', language: 'Discord', url: 'https://discord.gg/6NFd2cx9KU', repo: hub('cak3dbot'), color: '#5865f2' },
    { name: 'Sullivan Connect', description: 'Sullivan Connect, grown from a Discord bot into a full app — inventory and employee management for the workplace (work in progress).', language: 'Android · Web', url: hub('sullivan-connect-app'), color: '#5b8cff' },
];

/** Bottom drawer: the stopwatch and the invite, then the websites on floppy */
export const sites: StashItem[] = [
    { name: 'TorqueClock', description: 'A phone-first mechanic shift and job timer — clock jobs, tally the day, and keep the shop running on time.', language: 'Android · Web', url: hub('torqueclock'), model: 'stopwatch' },
    { name: 'real-cak3d.github.io', description: 'Host Site for CAK3D Projects and Applications', url: 'https://real-cak3d.github.io/', color: '#a35bff' },
    { name: 'CAK3D_Creations', description: 'Every build, with its install / flash / download page.', url: HUB, color: '#5bd16a' },
    { name: 'CAK3D-Creations Shop', description: 'The CAK3D-Creations storefront (work in progress).', url: 'https://cak3d-creations.vercel.app', repo: hub('cak3d-creations-shop'), color: '#e9b949' },
    { name: 'Tiny Truck', description: "Drive a little truck around a 3D world of CAK3D's work.", url: 'https://cak3d-truck.vercel.app', repo: hub('tiny-truck'), color: '#ff5b2a' },
    { name: 'Platform of Things', description: "A first-person 3D portfolio world — walk through CAK3D's bots, servers, apps, the garage and the trail.", url: 'https://real-cak3d.github.io/platform-of-things/', repo: hub('platform-of-things'), color: '#2ab8ff' },
    { name: 'CAK3Dmap', description: 'A live world map of breaking events, colour-coded by threat level.', url: 'https://cak3dmap.vercel.app', repo: hub('cak3dmap'), color: '#ff4d4d' },
    { name: 'CAK3Dhole', description: 'Your notes as a galaxy around a black hole.', url: 'https://cak3dhole.vercel.app', repo: hub('cak3dhole'), color: '#ffb45c' },
    { name: 'theZen', description: 'A 3D zen garden for your phone.', url: 'https://thezen.vercel.app', repo: hub('thezen'), color: '#d9c7a3' },
    { name: 'NostalgiaVue', description: 'A 1980s–2000s TV set in your browser.', url: 'https://nostalgiavue.vercel.app', repo: hub('nostalgiavue'), color: '#63ff6e' },
    { name: 'ZeeT Chat', description: 'Hang out with your friends — video and voice rooms, private chats and a group wall.', url: 'https://zeetchat.vercel.app', repo: hub('zeet-chat'), color: '#8b5cf6' },
    { name: 'Shelf & Stock', description: 'Your whole kitchen in your pocket.', url: 'https://shelfandstock.vercel.app', repo: hub('shelf-stock'), color: '#c9a24a' },
    { name: 'IbbyAutoWorks', description: 'Mobile Auto Service', url: 'https://ibbyautoworks.github.io/', color: '#ff9b3d' },
    { name: "Zayne's 14th", description: "You're invited! Zayne's turning 14.", url: 'https://zaynes-birthday.vercel.app', model: 'card' },
    { name: 'TheRealZayne', description: 'Gamer, music producer, content creator, and outdoor enthusiast.', url: 'https://the-realzayne.github.io/', color: '#3dd6ff' },
];

/** The paper stacks on the desk */
export const newsStand: StashItem = {
    name: 'The Corner Chronicle',
    description: "The NewsStand: every one of the Garden's papers on one rack.",
    language: 'Web',
    url: 'https://terminal-vnic.tailac984b.ts.net:8444/',
    repo: hub('the-corner-chronicle'),
};

/** The binders on the desk */
export const homeInventory: StashItem = {
    name: 'HomeInventory',
    description: 'Everything in the house, filed away in the binders.',
    language: 'Web · Android',
    url: 'https://home-inventory-37.vercel.app',
    repo: hub('home-inventory'),
};

/** The paper sitting on the desk, from The Corner Chronicle (NewsStand) */
export const doubleWide: StashItem = {
    name: 'The Double Wide',
    description:
        "All the news that's fit to roll. The daily paper on The Corner Chronicle's rack, written by Ganja.",
    language: 'Web',
    url: 'https://terminal-vnic.tailac984b.ts.net:8444/double-wide/',
    repo: hub('the-corner-chronicle'),
};
