/**
 * Inner (unfolded) screen = hacker-themed launcher for CAK3D's real ESP32 /
 * Seeed XIAO projects. Everything here is DISPLAY + LINKS ONLY. Nothing runs a
 * real scan or network action; the "status" readouts are generated locally for
 * looks, and "launch" just opens the project's page or a web UI.
 *
 * Fields come from the projects' READMEs and their CAK3D_Creations hub pages
 * (cak3dcreations.vercel.app). CAK3D's own builds link to their hub page; the
 * upstream projects CAK3D runs (Marauder, Biscuit, Meshtastic) link upstream.
 *
 * Tool = {
 *   id, name, tag, hw (hardware), color, glyph,
 *   page (url, project page), pageLabel, launch (url, web UI or project page), launchLabel,
 *   desc (what it is), features [..], status [{k,v}..],
 *   radar?: true   // WhatTheFlock gets a flock-radar visual
 * }
 */
(function (global) {
  var HUB = 'https://cak3dcreations.vercel.app';
  var hub = function (slug) { return HUB + '/app.html?id=' + slug; };
  var tools = [
    {
      id: 'whattheflock', name: 'What the Flock!', tag: 'flock radar', color: '#35e07a',
      glyph: 'radar',
      hw: 'Seeed XIAO ESP32-S3 Sense + piezo (GPIO3), LED (GPIO21), microSD, optional GPS',
      page: hub('what-the-flock'),
      launch: hub('what-the-flock'), launchLabel: 'Get the app + firmware',
      desc: 'Phone app + firmware that spots Flock Safety ALPR cameras and other surveillance on the road. Built on the open-source Flock You detector by colonelpanichacks (MIT). The XIAO runs passive 2.4 GHz promiscuous-mode receive only — no AP, no transmit — hopping channels 11/6/1 and matching a firmware-derived OUI set.',
      features: [
        'Passive promiscuous Wi-Fi sniff (no transmit), channel-hop 250 ms dwell',
        '34-OUI union signature set (community + firmware-extracted prefixes)',
        'microSD CRC-validated logging, USB CDC JSON lines to a Flask dashboard',
        'Installable web app: live detections, maps, camera-aware routes, HUD',
        'Android wrapper (Capacitor): USB serial, background GPS, TTS alerts'
      ],
      status: [
        { k: 'mode', v: 'passive RX' }, { k: 'channels', v: '11 / 6 / 1' },
        { k: 'dwell', v: '250 ms' }, { k: 'OUIs', v: '34' }
      ],
      radar: true
    },
    {
      id: 'flockedup', name: 'Flocked Up', tag: 'sub-GHz firmware', color: '#b24bff',
      glyph: 'spark',
      hw: 'LilyGo T-Embed CC1101 Plus (ESP32-S3, CC1101 sub-GHz, PN532 NFC, IR, rotary encoder, SD)',
      page: hub('flocked-up'),
      launch: HUB + '/flash.html', launchLabel: 'Flash it',
      desc: 'Crow-themed standalone Flipper-style firmware for the LilyGo T-Embed CC1101 Plus — sub-GHz, Wi-Fi, BLE, NFC and IR with a fluid pixel-art crow, part of the Flying Flocks fleet. Every transmit path is gated behind an on-device Authorize screen, and RF jamming is refused outright.',
      features: [
        'CC1101 sub-GHz scan + decode (TPMS, weather, PT2262/EV1527 remotes), waterfall, free-tune dial',
        'Capture replay + .fu scripts: Flipper .sub/.ir, macros (no RF jamming, refused by design)',
        'Wi-Fi + BLE recon feeding the Flying Flocks app, Wi-Fi clock & weather',
        'NFC (PN532) + IR read / send, BLE & USB health heartbeat',
        'SD browser + animated pixel-art crow UI under bmorcelli’s Launcher'
      ],
      status: [
        { k: 'radio', v: 'CC1101' }, { k: 'fleet', v: 'Flying Flocks' },
        { k: 'tx', v: 'Authorize-gated' }, { k: 'mascot', v: 'crow' }
      ]
    },
    {
      id: 'maurcak3d', name: 'MaurCAK3D', tag: 'Wi-Fi recon firmware', color: '#5bc8b0',
      glyph: 'wifi',
      hw: 'Seeed XIAO ESP32-C5 (dual-band Wi-Fi, BLE)',
      page: hub('maurcak3d'),
      launch: HUB + '/flash.html', launchLabel: 'Flash it',
      desc: 'An ESP32 Marauder fork for the XIAO ESP32-C5 that joins the Flying Flocks fleet over BLE — Wi-Fi recon that streams straight onto your map, no cable. Built on justcallmekoko’s ESP32 Marauder.',
      features: [
        'ESP32 Marauder Wi-Fi recon: scan APs & stations, probe/packet sniff',
        'Biscuit BLE bridge: joins the Flying Flocks fleet wirelessly',
        'DATA:HEALTH telemetry in the app’s Fleet Health view',
        'USB or BLE: the same newline protocol over a cable or over the air'
      ],
      status: [
        { k: 'board', v: 'XIAO C5' }, { k: 'bridge', v: 'BLE' },
        { k: 'fleet', v: 'Flying Flocks' }, { k: 'link', v: 'display only' }
      ]
    },
    {
      id: 'wtbleep', name: 'wtBLEep', tag: 'dual-band + sub-GHz node', color: '#4fd1ff',
      glyph: 'bt',
      hw: 'Seeed XIAO ESP32-C5 + CC1101 (2.4 / 5 GHz Wi-Fi, 315–915 MHz)',
      page: hub('wtbleep'),
      launch: HUB + '/flash.html', launchLabel: 'Flash it',
      desc: 'A dual-band Wi-Fi + sub-GHz sensor node for the Flying Flocks fleet — a XIAO ESP32-C5 with a CC1101 that sees the 5 GHz networks other boards miss and listens across 315–915 MHz.',
      features: [
        'Dual-band Wi-Fi scan: 2.4 and 5 GHz access points',
        'Sub-GHz sweep across 315, 433, 868 and 915 MHz',
        'Raw decode of tyre sensors, 433 MHz weather stations and keyfobs',
        'BLE or USB: speaks the Biscuit protocol, joins the fleet like any board'
      ],
      status: [
        { k: 'wifi', v: '2.4 + 5 GHz' }, { k: 'sub-GHz', v: '315–915' },
        { k: 'led', v: 'none (dark is normal)' }, { k: 'link', v: 'display only' }
      ]
    },
    {
      id: 'humotian', name: 'Hu-Motian', tag: 'human radar', color: '#3987e5',
      glyph: 'pin',
      hw: 'ESP32 + HLK-LD2410B 24 GHz mmWave presence sensor',
      page: hub('hu-motian'),
      launch: 'https://hu-motian.vercel.app', launchLabel: 'Open the 3D room',
      desc: 'A human radar: an ESP32 + 24 GHz mmWave sensor with a live 3D room where jointed figures walk, sit and lie down where it senses you.',
      features: [
        '24 GHz mmWave presence sensing on an ESP32',
        'Live 3D room in the browser',
        'Jointed figures that walk, sit and lie down',
        'Camera-free: motion, not video'
      ],
      status: [
        { k: 'sensor', v: 'LD2410B' }, { k: 'band', v: '24 GHz' },
        { k: 'view', v: '3D room' }, { k: 'camera', v: 'none' }
      ]
    },
    {
      id: 'espwatch', name: 'GTA-Watch', tag: 'GTA minimap watch', color: '#7cf0ff',
      glyph: 'watch',
      hw: 'Waveshare ESP32-S3-Touch-AMOLED-2.06 (ESP32-S3R8, 410×502 AMOLED, AXP2101 PMU, QMI8658 IMU)',
      page: hub('gta-watch'),
      launch: hub('gta-watch'), launchLabel: 'Get the firmware + app',
      desc: 'GTA V-style minimap + turn-by-turn navigation for a Waveshare AMOLED watch, with a Kotlin/Compose + MapLibre Android companion. PlatformIO / Arduino 3.x / LVGL 9.3 / NimBLE. Heading-up radar from real OpenStreetMap data streamed over BLE, hill-shaded elevation, GPS route line, battery rings.',
      features: [
        'LVGL 9.3 minimap radar, heading-up, OSM roads/water/parks over BLE',
        'Turn cards with ETA, distance, gas cost; watch wakes before each turn',
        'Android companion: Map/Places/Watch/Settings, companion pairing',
        'OTA: phone updates watch firmware over Bluetooth (~1 min)',
        'Free data: OpenStreetMap/Overpass, OpenFreeMap, OSRM, Open-Meteo'
      ],
      status: [
        { k: 'lvgl', v: '9.3' }, { k: 'link', v: 'NimBLE' },
        { k: 'psram', v: '8 MB octal' }, { k: 'flash', v: '32 MB' }
      ]
    },
    {
      id: 'cydbuddy', name: 'CYD Buddy', tag: 'desk buddy face', color: '#ffd23d',
      glyph: 'eyes',
      hw: 'CYD / ESP32-2432S028R (ESP32 Dev Module, ILI9341 TFT, SD card)',
      page: hub('cyd-buddy'),
      launch: hub('cyd-buddy'), launchLabel: 'Get the firmware',
      desc: 'Firmware for a Cheap Yellow Display desk-buddy face: animated eyes, moods, touch reactions, corner menus, Wi-Fi setup, serial commands and an SD-card phrase bank, all on the CYD itself. It can dock to Spac3-Gh0st telemetry and sync time + Open-Meteo weather.',
      features: [
        'Touch personality: boop, pet, tickle, eye-poke, idle, sleepy, wake',
        'Mood system + life/lifecycle stats (health, hunger, boot/death counters)',
        'On-screen Wi-Fi setup, time/date/weather via Open-Meteo',
        'SD phrase bank (/cydbuddy/phrases.csv), serial bridge: say/event/stats',
        'Docks to Spac3-Gh0st over an Ollama/spac3 host URL'
      ],
      status: [
        { k: 'display', v: 'ILI9341' }, { k: 'mood', v: 'chill' },
        { k: 'health', v: '92.0' }, { k: 'sd', v: 'ready' }
      ]
    },
    {
      id: 'scanimal', name: 'Scanimal', tag: 'scan-to-raise pet', color: '#ff9b3d',
      glyph: 'paw',
      hw: 'Android phone (sensors: Wi-Fi, Bluetooth, cell, GPS, NFC, camera)',
      page: hub('scanimal'),
      launch: hub('scanimal'), launchLabel: 'Get the app',
      desc: 'A tamagotchi-style pocket buddy you raise by scanning the world: barcodes, QR, shipping labels, tickets and NFC. It sniffs Wi-Fi / Bluetooth / cell towers with a pulsing radar, stargazes GPS satellites and meets nearby Scanimals. Rule-based phrase brain, no AI service, no account, all on-device.',
      features: [
        'Feed by scanning codes (offline); Open Food Facts product lookup optional',
        'Radar for Wi-Fi/Bluetooth/cell with vibration, GPS satellite stargazing',
        '11 species, life sim vitals/traits, lives, 85 achievements',
        'Walks: GPS distance, sessions, step counter',
        'Meets other Scanimals nearby'
      ],
      status: [
        { k: 'species', v: 'Alien' }, { k: 'level', v: '12' },
        { k: 'radar', v: 'sweeping' }, { k: 'lives', v: '3 / 5' }
      ]
    },
    {
      id: 'mappi3', name: 'MapPI3', tag: 'trail companion', color: '#4aa8ff',
      glyph: 'map',
      hw: 'Phone-first web app; future Raspberry Pi Zero 2 WH field kit',
      page: hub('mappi3'), pageLabel: 'Get the app',
      launch: 'https://map-pi-zeta.vercel.app', launchLabel: 'Open web app',
      desc: 'Mobile-first trail companion for planning, launching and navigating hikes around Maine / Lewiston-Auburn / Grafton Notch / Route 26. Leaflet + OpenStreetMap views, OSM/Overpass geometry for priority Grafton routes, local accounts and offline route packs. Not a replacement for paper maps or emergency services.',
      features: [
        'Area → mountain/cluster → trail drill-down search, near-me ranking',
        'OSM/Overpass geometry (Speck Pond, Table Rock, Old Speck/Eyebrow, AT)',
        'Launch checklist: sunrise/sunset, turn-around, water/calorie/battery',
        'Local accounts (CAK3D, tiny-Z, Guest), completion log',
        'Supabase-ready (browser-safe keys only)'
      ],
      status: [
        { k: 'ver', v: 'V1.2.29' }, { k: 'region', v: 'Maine' },
        { k: 'routes', v: 'OSM' }, { k: 'gps', v: 'HTTPS req' }
      ]
    },
    {
      id: 'spac3ghost', name: 'Spac3-Gh0st', tag: 'Pi cyberdeck', color: '#b96bff',
      glyph: 'ghost',
      hw: 'Raspberry Pi 5 (CrowPi GPS/sensors); also runs on Windows/macOS/Linux',
      page: hub('spac3-gh0st'),
      launch: 'http://hack-safe.tailac984b.ts.net:8765/', launchLabel: 'Open dashboard (Tailscale)',
      desc: 'A windowed Raspberry Pi 5 hacker-companion inspired by Pwnagotchi’s face, voice and plugin/event model. For CAK3D-owned home/lab networks only: passive Wi-Fi/Bluetooth/LAN awareness, Pi service checks, CrowPi sensor display and an owned-lab passive capture lifecycle. No deauth automation, evil-twin, credential upload or cracking. GPLv3 (adapts Pwnagotchi face/voice concepts).',
      features: [
        'Glass UI, 10 themes, live vitals sparklines, command palette (Ctrl/Cmd+K)',
        'Native plugins: memtemp, sensor_reactor, session_stats, logtail, watchdog',
        'Cross-platform metrics; /api/health liveness endpoint',
        'God’s Eye View globe (optional Google Maps / Cesium ion keys)',
        'Binds to loopback or Tailscale only — never a public address'
      ],
      status: [
        { k: 'ver', v: '2.10.0' }, { k: 'face', v: '(◕‿◕)' },
        { k: 'health', v: '/api/health' }, { k: 'bind', v: 'tailnet' }
      ]
    },
    {
      id: 'marauder', name: 'ESP32 Marauder', tag: 'firmware console', color: '#ff4d6d',
      glyph: 'chip',
      hw: 'ESP32 / ESP32-S3 boards (CYD 2432S028, multiboard S3, T-Embed CC1101) — flashed v1.14–1.17 bins on disk',
      page: 'https://github.com/justcallmekoko/ESP32Marauder',
      launch: 'https://github.com/justcallmekoko/ESP32Marauder', launchLabel: 'Open firmware repo',
      desc: 'ESP32 Marauder is justcallmekoko’s open-source Wi-Fi/Bluetooth research firmware. CAK3D runs it on several boards (CYD, multiboard S3, LilyGo T-Embed CC1101) and keeps the official builds on disk. This tile is a display-only shortcut to the upstream project — it does not run any firmware or network action here.',
      features: [
        'Upstream open-source firmware by justcallmekoko (link only here)',
        'Flashed builds on disk: v1.14, v1.16, v1.17 (CYD / multiboard S3 / T-Embed)',
        'MarauderMobile companion APK kept alongside',
        'This console is a link + status mock — no live device control',
        'For CAK3D’s own lab hardware and security education'
      ],
      status: [
        { k: 'build', v: 'v1.17.0' }, { k: 'board', v: 'multi-S3' },
        { k: 'link', v: 'display only' }, { k: 'device', v: 'not attached' }
      ]
    },
    {
      id: 'biscuit', name: 'Biscuit', tag: 'e-paper cyberdeck', color: '#e0a33d',
      glyph: 'cookie',
      hw: 'Xteink X4 — ESP32-C3 (RISC-V 160MHz), 16MB flash, 4.26" 800×480 e-ink, 7 buttons, Wi-Fi 2.4GHz, BLE 5.0, microSD',
      page: 'https://github.com/yattsu/biscuit',
      launch: 'https://github.com/yattsu/biscuit', launchLabel: 'Open firmware repo',
      desc: 'Biscuit is open-source firmware by yattsu (MIT), forked from CrossPoint Reader, that turns the ~$70 Xteink X4 e-ink reader into a tile-dashboard “smart device”: full e-reader plus passive Wi-Fi/BLE scanning, ESP-NOW mesh chat, crypto/network utilities and games — all with the battery life of e-ink. CAK3D runs it on an ESP32-C3 X4. This tile is a display-only shortcut to the upstream project.',
      features: [
        'Tile dashboard: Recon, Comms, Tools, Games, Reader, Settings',
        'Passive Wi-Fi / BLE scanning and wardriving (listen-only)',
        'ESP-NOW Mesh Chat — no Wi-Fi needed, ~200 m, multi-hop relay',
        'E-reader (ebooks, OPDS, reading stats) on a sunlight-readable 4.26" panel',
        '7 physical buttons, microSD storage, USB-C serial + power'
      ],
      status: [
        { k: 'soc', v: 'ESP32-C3' }, { k: 'flash', v: '16 MB' },
        { k: 'display', v: 'e-ink 1-bit' }, { k: 'link', v: 'display only' }
      ]
    },
    {
      id: 'meshtastic', name: 'Meshtastic', tag: 'LoRa mesh', color: '#2f9e5e',
      glyph: 'mesh', mesh: true,
      hw: 'LoRa mesh nodes — CAK3D runs it on a Seeed XIAO ESP32-S3 (fw 2.7.26, region US) and a DIY V1 build; typical nodes: LILYGO T-Beam, T-LoRa V2.1, Heltec',
      page: 'https://github.com/meshtastic/firmware', pageLabel: 'Firmware (upstream)',
      launch: 'https://client.meshtastic.org', launchLabel: 'Open web client',
      desc: 'Meshtastic is open-source, off-grid LoRa mesh messaging (meshtastic.org). Low-power radios form a self-healing, multi-hop mesh for encrypted text, position and telemetry with no phone network or internet. Phones connect to a node over Bluetooth, USB or Wi-Fi. CAK3D flashed it on a Seeed XIAO ESP32-S3 (target seeed-xiao-s3, region US).',
      features: [
        'Encrypted text + position over LoRa, fully off-grid',
        'Self-healing multi-hop mesh, long range at very low power',
        'Phone app connects over BLE / USB / Wi-Fi; optional MQTT gateway',
        'Runs on many boards (T-Beam, T-LoRa, Heltec, XIAO S3, DIY V1)',
        'Web client flashes and manages nodes from the browser'
      ],
      status: [
        { k: 'region', v: 'US' }, { k: 'fw', v: '2.7.26' },
        { k: 'channel', v: 'LongFast' }, { k: 'nodes', v: '5 online' }
      ]
    }
  ];

  global.CAK3D_TOOLS = tools;
})(window);
