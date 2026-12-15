/* CAK3D 10: the data the laptop shows.
 * Projects come from the CAK3D_Creations hub catalog (cak3dcreations.vercel.app);
 * sites and papers mirror cak3d-pc-inner-site/src/constants/cak3d.ts (keep in sync). */
(function () {
    'use strict';
    var GITHUB = 'https://github.com/real-CAK3D';
    /* Every build has its own page (and its install / flash / download links) on the
     * CAK3D_Creations hub. Projects link to their live site or that page, never to source. */
    var HUB = 'https://cak3dcreations.vercel.app';
    var hub = function (slug) { return HUB + '/app.html?id=' + slug; };

    var links = {
        site: 'https://real-cak3d.github.io/',
        hub: HUB,
        flasher: HUB + '/flash.html',
        github: GITHUB,
        discord: 'https://discord.gg/mahQZmTZxJ',
        cak3dBotDiscord: 'https://discord.gg/6NFd2cx9KU',
        zBotDiscord: 'http://www.discord.gg/8J5F9KjkS6',
        instagram: 'http://www.instagram.com/real_cak3d',
        x: 'https://x.com/_CAK3D_',
        youtube: 'https://youtube.com/@real_cak3d',
        spotify: 'https://open.spotify.com/user/rastaman_420',
        paypal: 'https://paypal.me/CAK3D',
        buyMeACoffee: 'https://buymeacoffee.com/CAK3D',
        patreon: 'https://www.patreon.com/CAK3D',
        nitrado: 'https://server.nitrado.net/eng/donations/donate2/5301837/0',
        stats: 'https://stats.hyo.dev/stats/real-CAK3D'
    };

    /* Who CAK3D is, what they build with and where it runs (terminal: cat about.txt) */
    var profile = {
        name: 'CAK3D',
        display: '꧁ᙅᗣҜӠᙃ꧂',
        brand: 'CAK3D_Creations',
        bio: [
            'I like to code, mostly whipping up custom Discord bots and tweaking DayZ servers for fun.',
            'On my free time I lightweight-overnight-hike the Appalachian Trail. And I FIX CAR FOR MONIES ! !',
            'Music production on a Boss RC-505 + MacBook, festivals, a Subaru WRX, gaming, projection mapping, CAD and GIMP.',
            'Self taught. High school diploma.'
        ],
        languages: ['JavaScript', 'TypeScript', 'Python', 'HTML/CSS', 'C++', 'C', 'Kotlin', 'Shell/Bash', 'PowerShell', 'SQL (PostgreSQL / PLpgSQL)', 'Java', 'GLSL (shaders)'],
        tools: ['Node.js', 'NPM', 'Discord.js', 'React', 'Vite', 'Three.js', 'Electron', 'Android (Kotlin)', 'Arduino / ESP-IDF / PlatformIO', 'Git', 'GitHub', 'GitHub Actions', 'VS Code', 'Claude Code', 'Unity', 'Unreal Engine', 'DayZ Editor', 'Blender', 'GIMP', 'CAD', 'OpenAL', 'IFTTT'],
        platforms: ['Web / PWA', 'Android', 'Windows', 'macOS', 'Linux', 'Raspberry Pi', 'ESP32 (LilyGo T-Embed CC1101, CYD, watch)', 'Discord'],
        services: ['Vercel', 'GitHub Pages', 'GitHub Releases', 'Supabase', 'Tailscale', 'Nitrado', 'Discord', 'MongoDB', 'Heroku'],
        hardware: ['GMK Tec M7 NUCbox (AMD)', 'Raspberry Pi', 'Flipper Zero', 'LilyGo T-Embed CC1101 Plus', 'ESP32 boards', 'Cheap Yellow Display', 'Boss RC-505', 'MacBook'],
        experience: [
            ['Music Production', '15+ yrs'], ['Event Promotion', '10+ yrs'], ['Mechanic', '8 yrs'],
            ['Development', '5 yrs'], ['Programming', '3 yrs'], ['CAD', '3 yrs']
        ]
    };

    var featured = [
        { name: 'CAK3DBot', description: 'A Discord server bot for the ꧁ᙃᥲყ Z ᙅᗣҜӠᙃ꧂ Discord and DayZ servers. Livonia and Sakhal are up and running, with Chernarus on the way.', platforms: 'Discord', url: links.cak3dBotDiscord, hub: hub('cak3dbot') },
        { name: 'ZBot', description: "The all-seeing, all-doing powerhouse that keeps the God's of Z's server running day in and day out. Backup bot for CAK3DBot.", platforms: 'Discord', url: links.zBotDiscord },
        { name: 'Sullivan Connect', description: 'Your trusty shop companion — a Discord bot built for the technicians at an auto shop, streamlining the day-to-day of the location.', platforms: 'Discord', url: hub('sullivan-connect'), hub: hub('sullivan-connect') },
        { name: 'The ᙃᥲყⱿZ ᙅᗣҜӠᙃ Nitrado Servers', description: 'DayZ servers tuned for glitch-free, immersive, realistic survival. Expect some struggle with a nice relaxing accomplished feel.', url: links.nitrado }
    ];

    /* The current CAK3D_Creations catalog, in the hub's order (RF & Sensing, Field & Everyday,
     * Games & Pets, Music & Media, 3D & Sim). Descriptions are the hub's own. */
    var apps = [
        { name: 'Flocked Up', description: 'Crow-themed standalone Flipper-style firmware for the LilyGo T-Embed CC1101 Plus — sub-GHz, Wi-Fi, BLE, NFC and IR with a fluid pixel-art crow, part of the Flying Flocks fleet.', platforms: 'ESP32', category: 'RF & Sensing', url: 'https://cak3dcreations.vercel.app/flash.html', hub: hub('flocked-up') },
        { name: 'Flying Flocks', description: 'Drive and the invisible lights up — Wi-Fi, Bluetooth, sub-GHz, cameras, mesh and aircraft, mapped live and scored. Runs on a fleet of ESP32-C5 "Biscuit" boards or just the phone.', platforms: 'Android · ESP32', category: 'RF & Sensing', url: hub('flying-flocks'), hub: hub('flying-flocks') },
        { name: 'What the Flock!', description: 'Spot Flock Safety plate cameras on the road — detector firmware on a XIAO ESP32-S3 plus a phone app with camera-aware navigation.', platforms: 'Android · Web · ESP32', category: 'RF & Sensing', url: hub('what-the-flock'), hub: hub('what-the-flock') },
        { name: 'MaurCAK3D', description: 'An ESP32 Marauder fork for the XIAO ESP32-C5 that joins the Flying Flocks fleet over BLE — Wi-Fi recon that streams straight onto your map, no cable.', platforms: 'ESP32', category: 'RF & Sensing', url: 'https://cak3dcreations.vercel.app/flash.html', hub: hub('maurcak3d') },
        { name: 'wtBLEep', description: 'A dual-band Wi-Fi + sub-GHz sensor node for the Flying Flocks fleet — a XIAO ESP32-C5 with a CC1101 that sees the 5 GHz networks other boards miss and listens across 315–915 MHz.', platforms: 'ESP32', category: 'RF & Sensing', url: 'https://cak3dcreations.vercel.app/flash.html', hub: hub('wtbleep') },
        { name: 'Hu-Motian', description: 'A human radar: an ESP32 + 24 GHz mmWave sensor with a live 3D room where jointed figures walk, sit and lie down where it senses you.', platforms: 'Web · ESP32', category: 'RF & Sensing', url: 'https://hu-motian.vercel.app', hub: hub('hu-motian') },
        { name: 'CAK3Dvision', description: 'A spy-satellite view of the planet with real data — flights, ships, satellites, weather, quakes and public cameras on a photorealistic 3D globe. CAK3D\'s home-hosted build of God\'s Eye View.', platforms: 'Web · Windows', category: 'RF & Sensing', url: hub('cak3dvision'), hub: hub('cak3dvision') },
        { name: 'CAK3Dmap', description: 'A live world map of breaking events — conflicts, protests and disasters plotted as they happen, colour-coded by threat level, with country intel and military bases one click away.', platforms: 'Web', category: 'RF & Sensing', url: 'https://cak3dmap.vercel.app', hub: hub('cak3dmap') },
        { name: 'Spac3-Gh0st', description: 'A windowed Pi hacker-companion with a Pwnagotchi-style face — passive Wi-Fi/BT/LAN awareness and a 10-theme glass dashboard for your own lab.', platforms: 'Raspberry Pi · Web', category: 'RF & Sensing', url: hub('spac3-gh0st'), hub: hub('spac3-gh0st') },
        { name: 'Shelf & Stock', description: 'Your whole kitchen in your pocket — every cabinet, the fridge and the garage, a smart shopping list, meal planning, and recipes from what you already have.', platforms: 'Web · Android', category: 'Field & Everyday', url: 'https://shelfandstock.vercel.app', hub: hub('shelf-stock') },
        { name: 'Home Inventory', description: 'Find any box on the shelf: photograph the whole storage wall, then "blender → Section 7 › Box 41" and it lights up on a map of the shelves.', platforms: 'Web · Android', category: 'Field & Everyday', url: 'https://home-inventory-37.vercel.app', hub: hub('home-inventory') },
        { name: 'MapPI3', description: 'A phone-first trail companion — plan, launch and navigate hikes with offline route packs and OSM trail geometry, headed for a Raspberry Pi field kit.', platforms: 'Android · Web · Raspberry Pi', category: 'Field & Everyday', url: hub('mappi3'), hub: hub('mappi3') },
        { name: 'GTA-Watch', description: 'A GTA-style minimap and turn-by-turn watch on an ESP32-S3 AMOLED, with an Android companion app.', platforms: 'ESP32 · Android', category: 'Field & Everyday', url: hub('gta-watch'), hub: hub('gta-watch') },
        { name: 'TorqueClock', description: 'A phone-first mechanic shift and job timer — clock jobs, tally the day, and keep the shop running on time.', platforms: 'Android · Web', category: 'Field & Everyday', url: hub('torqueclock'), hub: hub('torqueclock') },
        { name: 'Arachnotes', description: 'Give it any text and an animated spider crawls it keyword by keyword, sorts the keywords into topics, and spins it into a study guide, flashcards, a keyword map and cited notes.', platforms: 'Android · Web', category: 'Field & Everyday', url: 'https://arachnotes-web.vercel.app', hub: hub('arachnotes') },
        { name: 'Cell-u-Lure', description: 'See and control any of your linked Android phones from any other — a floating bubble opens a live view of another phone, and you can tap, swipe and type on it.', platforms: 'Android', category: 'Field & Everyday', url: hub('cell-u-lure'), hub: hub('cell-u-lure') },
        { name: 'AlarmMEing', description: 'An Android alarm clock built for every-other-week schedules — custody weeks, rotating shifts, A/B school weeks — that stock clock apps can\'t handle.', platforms: 'Android', category: 'Field & Everyday', url: hub('alarmmeing'), hub: hub('alarmmeing') },
        { name: 'CAK3D360', description: 'A free, private family locator — live GPS, places with arrive and leave alerts, SOS, chat, and voice and video calls, on phones, tablets and PCs.', platforms: 'Web · Android', category: 'Field & Everyday', url: 'https://cak3d360.vercel.app', hub: hub('cak3d360') },
        { name: 'CAK3D-Creations Shop', description: 'The CAK3D-Creations storefront — the business side of the workshop, being built into an online shop for CAK3D builds and gear.', platforms: 'Web', category: 'Field & Everyday', wip: true, url: 'https://cak3d-creations.vercel.app', hub: hub('cak3d-creations-shop') },
        { name: 'Onstell', description: 'A cross-platform software KVM in early development — make several computers feel like one desk, with the pointer, keyboard and clipboard following whichever screen you are on.', platforms: 'Windows · macOS · Linux', category: 'Field & Everyday', wip: true, url: hub('onstell'), hub: hub('onstell') },
        { name: 'Sullivan Connect App', description: 'Sullivan Connect, grown from a Discord bot into a full app — inventory and employee management for the workplace, on phone or browser.', platforms: 'Android · Web', category: 'Field & Everyday', wip: true, url: hub('sullivan-connect-app'), hub: hub('sullivan-connect-app') },
        { name: 'Scanimal', description: 'A tamagotchi-style pocket buddy you raise by scanning the world — feed it barcodes, QR codes and NFC tags, take it on walks, and let it sniff Wi-Fi, Bluetooth and cell towers on a pulsing radar.', platforms: 'Android', category: 'Games & Pets', url: hub('scanimal'), hub: hub('scanimal') },
        { name: 'Pokédex', description: 'A real-life Kanto-style Pokédex for your phone — walk a real map to find and catch all 1025 Pokémon, scan them in AR, and raise your buddy TamaPoke-style.', platforms: 'Android · Web', category: 'Games & Pets', url: hub('pokedex'), hub: hub('pokedex') },
        { name: 'ZeeT Chat', description: 'Hang out with your friends — video and voice rooms, private chats and a group wall, plus study, workout and game sessions together.', platforms: 'Web', category: 'Games & Pets', url: 'https://zeetchat.vercel.app', hub: hub('zeet-chat') },
        { name: 'CYD Buddy', description: 'A desk-buddy face for the CYD (ESP32 "Cheap Yellow Display") — animated eyes, moods and touch reactions, with its own life stats, menus and an SD-card phrase bank.', platforms: 'ESP32', category: 'Games & Pets', url: hub('cyd-buddy'), hub: hub('cyd-buddy') },
        { name: 'Foldman', description: 'A walkman for the Galaxy Z Fold — folded it\'s a portable cassette player, unfolded it lays down into a deck with real latching keys and VU needles. Free radio, podcasts, YouTube audio and Spotify, six skins. A fork of deveshrai\'s Foldman.', platforms: 'Android', category: 'Music & Media', url: hub('foldman'), hub: hub('foldman') },
        { name: 'Classipod', description: 'The classic click-wheel music player on your phone — spin to scroll, Cover Flow, your own library — now with a free Online menu: radio, podcasts, YouTube audio and Spotify control. A fork of Aditya R\'s Classipod.', platforms: 'Android', category: 'Music & Media', url: hub('classipod'), hub: hub('classipod') },
        { name: 'NostalgiaVue', description: 'A 1980s–2000s TV set in your browser — remote, channel guide, static and 770+ channels surfing archive.org, YouTube and your own clips.', platforms: 'Web · Windows', category: 'Music & Media', url: 'https://nostalgiavue.vercel.app', hub: hub('nostalgiavue') },
        { name: 'The Corner Chronicle', description: 'A newsstand on your home screen — every paper on the rack with its own cover and an unread badge, ringing when a new issue lands.', platforms: 'Web', category: 'Music & Media', url: hub('the-corner-chronicle'), hub: hub('the-corner-chronicle') },
        { name: 'Platform of Things', description: 'A first-person 3D portfolio world — walk through CAK3D\'s bots, servers, apps, the garage and the trail, each its own little place.', platforms: 'Web', category: '3D & Sim', url: 'https://real-cak3d.github.io/platform-of-things/', hub: hub('platform-of-things') },
        { name: 'Tiny Truck', description: 'Drive a little truck around a 3D world of CAK3D\'s work — physics, dust, and big name-letters in the landing zone.', platforms: 'Web', category: '3D & Sim', url: 'https://cak3d-truck.vercel.app', hub: hub('tiny-truck') },
        { name: '3D PC', description: 'An explorable 3D computer — boot it up, sit at the desk and poke around the machine.', platforms: 'Web', category: '3D & Sim', url: 'https://cak3d-pc.vercel.app', hub: hub('3d-pc') },
        { name: 'CAK3Dhole', description: 'Your notes as a galaxy — a black hole sits in the middle, every note orbits it as a star, and light bends around it. Runs on your GPU, fully on your computer.', platforms: 'Web · Windows · macOS · Linux', category: '3D & Sim', url: 'https://cak3dhole.vercel.app', hub: hub('cak3dhole') },
        { name: 'theZen', description: 'A 3D zen garden for your phone — rake real-feeling sand with your finger, arrange bonsai, stones, bridges and lanterns, and read the day\'s quotes carved into stone.', platforms: 'Web', category: '3D & Sim', url: 'https://thezen.vercel.app', hub: hub('thezen') },
        { name: 'CAK3D Build', description: 'Ideas, built as machines — a gallery of interactive isometric figures you hover, drag and type to work, including my own ESP32 multi-radio handheld. Made with Ryan\'s Anatomy skill.', platforms: 'Web', category: '3D & Sim', url: 'https://cak3dbuild.vercel.app', hub: hub('cak3d-build') },
        { name: 'NeuroLab', description: 'A browser mission-control dashboard for a living clean-room facility simulation — persistent state and live snapshots.', platforms: 'Web', category: '3D & Sim', url: hub('neurolab'), hub: hub('neurolab') }
    ];

    var sites = [
        { name: 'real-cak3d.github.io', url: links.site, note: 'Host site for CAK3D projects and applications' },
        { name: 'CAK3D_Creations', url: HUB, note: 'Every build, with its install / flash page' },
        { name: 'Firmware Flasher', url: links.flasher, note: 'Flash CAK3D firmware from the browser' },
        { name: 'CAK3D-Creations Shop', url: 'https://cak3d-creations.vercel.app', note: 'The storefront (work in progress)' },
        { name: 'Arachnotes', url: 'https://arachnotes-web.vercel.app' },
        { name: 'CAK3Dmap', url: 'https://cak3dmap.vercel.app', note: 'Live global threat map' },
        { name: 'Platform of Things', url: 'https://real-cak3d.github.io/platform-of-things/', note: 'Walk through it in 3D' },
        { name: 'Tiny Truck', url: 'https://cak3d-truck.vercel.app', note: 'Drive around in 3D' },
        { name: 'Shelf & Stock', url: 'https://shelfandstock.vercel.app' },
        { name: 'Home Inventory', url: 'https://home-inventory-37.vercel.app' },
        { name: 'IbbyAutoWorks', url: 'https://ibbyautoworks.github.io/', note: 'Mobile Auto Service' },
        { name: 'Ibby: Request Service', url: 'https://ibbyautoworks.vercel.app/request', note: 'Book a mobile repair' },
        { name: "Zayne's Birthday", url: 'https://zaynes-birthday.vercel.app' },
        { name: 'MyPetID', url: 'https://mypetid.vercel.app/' }
    ];

    var NEWSSTAND_URL = 'https://terminal-vnic.tailac984b.ts.net:8444';
    var papers = [
        { id: 'double-wide', name: 'The Double Wide', when: 'Daily', motto: "All the news that's fit to roll", by: 'Ganja', color: '#e07a24', ink: '#1b1510' },
        { id: 're-up', name: 'The Re-Up', when: 'Daily', motto: 'What the Garden needs', by: 'Ganja', color: '#f5eedb', ink: '#9c2a1c' },
        { id: 'dime-bags', name: 'Dime Bags', when: 'Nightly', motto: "Tonight's lines · last night's results", by: 'Disco Stu', color: '#1f4a2a', ink: '#e8d9a8' },
        { id: 'crossword-times', name: 'The Crossword Times', when: 'Daily + extras', motto: 'Pencils down at midnight', by: 'the Garden', color: '#ffffff', ink: '#111111' },
        { id: 'sunday-smoke', name: 'The Sunday Smoke', when: 'Sundays', motto: 'The whole week, rolled up', by: 'Ganja', color: '#6a4a8a', ink: '#f6e9ff' },
        { id: 'roach-clips', name: 'Roach Clips', when: 'Tuesdays + nightly', motto: 'Clip it · Try it · Keep it', by: 'B.I.G', color: '#c43d3d', ink: '#ffffff' },
        { id: 'trail-mix', name: 'Trail Mix', when: 'Monthly · the 1st', motto: 'Salty, sweet, a little nutty', by: 'Maple & Herbie', color: '#8a6a3a', ink: '#fff6e0' },
        { id: 'dab', name: 'DAB', when: 'Monthly', motto: "The Garden's humor magazine", by: 'the whole Garden', color: '#ffd23d', ink: '#2a1200' },
        { id: 'hashish', name: 'HASHISH', when: 'Monthly · the 15th', motto: 'Centerfold · interview · strain of the month', by: 'Disco Stu', color: '#3a2618', ink: '#e0b42b' },
        { id: 'seed-catalog', name: 'The Seed Catalog', when: 'New packs monthly', motto: 'Plant an idea, grow a project', by: 'B.I.G & CHRONIC', color: '#4f8a3a', ink: '#ffffff' },
        { id: 'perennial', name: 'The Perennial', when: 'Grows every month', motto: 'Comes back every year, deeper rooted', by: 'the Garden', color: '#2f6b4f', ink: '#d9ffe2' },
        { id: 'baked-goods', name: 'Baked Goods', when: 'New recipes Saturdays', motto: 'Tried, tested & fresh out of the oven', by: 'CHRONIC', color: '#c9a070', ink: '#3a1a00' },
        { id: 'green-thumb', name: 'The Green Thumb', when: 'Always on the shelf', motto: 'Every device, app & login', by: 'the agents', color: '#5bd16a', ink: '#0d1f12' },
        { id: 'yearbook', name: "The Garden '26", when: 'Yearly', motto: 'Stay rad, never change', by: 'the Class of 2026', color: '#7a3fd1', ink: '#ffffff' }
    ];

    /* Room photos that ship with the site (static/images) */
    var pictures = [
        { name: 'The room.jpg', src: '../images/preview-new.jpg' },
        { name: 'The room (classic).jpg', src: '../images/preview.jpg' },
        { name: 'Room preview.jpg', src: '../images/preview-image.jpg' }
    ];

    /* Browser home page quick links */
    var quickLinks = [
        { name: 'CAK3D', url: 'https://real-cak3d.github.io/', emoji: '🌿' },
        { name: 'The PC', url: 'https://cak3d-inner-pc.vercel.app/', emoji: '🖥️' },
        { name: 'Tiny Truck', url: 'https://cak3d-truck.vercel.app/', emoji: '🛻' },
        { name: 'Platform of Things', url: 'https://real-cak3d.github.io/platform-of-things/', emoji: '🧊' },
        { name: 'CAK3D_Creations', url: 'https://cak3dcreations.vercel.app/', emoji: '🧰' },
        { name: 'Arachnotes', url: 'https://arachnotes-web.vercel.app/', emoji: '🕷️' },
        { name: 'CAK3Dmap', url: 'https://cak3dmap.vercel.app/', emoji: '🗺️' },
        { name: 'Home Inventory', url: 'https://home-inventory-37.vercel.app/', emoji: '📦' },
        { name: 'MyPetID', url: 'https://mypetid.vercel.app/', emoji: '🐾' },
        { name: 'IbbyAutoWorks', url: 'https://ibbyautoworks.github.io/', emoji: '🔧' },
        { name: "Zayne's Birthday", url: 'https://zaynes-birthday.vercel.app/', emoji: '🎂' },
        { name: 'the-realzayne', url: 'https://the-realzayne.github.io/', emoji: '⭐' }
    ];

    /* The room TV's lineup, same order as Entertainment.lineup() (tune value = index) */
    var channels = [
        { name: 'STATIC', kind: 'static' },
        { name: 'OFF THE AIR', kind: 'bars' },
        { name: 'TOON TOWN', kind: 'video', key: 'cartoons', label: function (c) { return c.title; } },
        { name: 'WDWN NEWS', kind: 'news' },
        { name: 'WEATHER', kind: 'weather' },
        { name: 'GNBC MARKETS', kind: 'markets' },
        { name: 'GARDEN MTV', kind: 'youtube', key: 'mtv', label: function (c) { return (c.artist ? c.artist + ' · ' : '') + c.title; } },
        { name: 'CHOPPER 7', kind: 'youtube', key: 'chases', label: function (c) { return 'LIVE · ' + c.title; } },
        { name: 'GARDEN KITCHEN', kind: 'youtube', key: 'kitchen', label: function (c) { return (c.show ? c.show + ' · ' : '') + c.title; } },
        { name: 'COMMERCIALS', kind: 'video', key: 'ads', label: function (c) { return 'COMMERCIAL BREAK · ' + c.title; } },
        { name: 'THE LATE MOVIE', kind: 'video', key: 'movies', label: function (c) { return c.title; } },
        { name: 'THE FIREPLACE', kind: 'youtube', key: 'fire', label: function (c) { return c.title; } },
        { name: '[ADULT SWIM]', kind: 'youtube', key: 'aswim', label: function (c) { return (c.show ? c.show + ' · ' : '') + c.title; } },
        { name: 'LECTURE HALL', kind: 'youtube', key: 'lectures', label: function (c) { return (c.show ? c.show + ' · ' : '') + c.title; } },
        { name: 'JOE ROGAN', kind: 'youtube', key: 'jre', label: function (c) { return c.title; } },
        { name: 'THREE STOOGES', kind: 'video', key: 'stooges', label: function (c) { return c.title; } },
        { name: 'ANTIQUES ROADSHOW', kind: 'youtube', key: 'roadshow', label: function (c) { return c.title; } },
        { name: 'CAK3D FM', kind: 'fm' },
        { name: 'JELLYFIN', kind: 'jellyfin' }
    ];

    window.CAK3D_DATA = {
        GITHUB: GITHUB,
        HUB: HUB,
        hub: hub,
        links: links,
        profile: profile,
        featured: featured,
        apps: apps,
        sites: sites,
        papers: papers,
        pictures: pictures,
        NEWSSTAND_URL: NEWSSTAND_URL,
        JELLYFIN_URL: 'https://nukebox.tailac984b.ts.net:8096/web/',
        INNER_PC_URL: 'https://cak3d-inner-pc.vercel.app/',
        quickLinks: quickLinks,
        channels: channels
    };
})();
