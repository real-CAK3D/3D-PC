/*
 * The certificate wall by the door: one framed certificate per finished build.
 * Add a build by adding an entry here (it fills the next empty frame); the wall
 * has room for four. Entries without `done` hang as "reserved" blanks.
 */
export type Certificate = {
    id: string;
    done: boolean;
    title: string; // e.g. "Certificate of Completion"
    awardedTo: string; // the client or project
    forWhat: string; // one line under the name
    summary: string; // a few sentences shown on the card
    highlights: string[]; // what was built
    stack?: string; // what it's built with
    issued?: string; // e.g. "November 2026"
    url?: string; // the live site
    urlLabel?: string;
};

export const CERTIFICATES: Certificate[] = [
    {
        id: 'dube-family-creations',
        done: true,
        title: 'Certificate of Completion',
        awardedTo: 'Dube Family Creations',
        forWhat: 'Full e-commerce website & shop dashboard',
        summary:
            'A complete online store for a veteran-owned family shop making laser-engraved and handmade goods, built so the owners can run everything themselves from their phones: products, orders, customers and the whole look of the site.',
        highlights: [
            'Storefront with sizes, designs, 3D and 360° previews, and Stripe checkout (cards, Apple Pay, Google Pay)',
            'Private owner dashboard: orders, shipping labels, QR order codes, packing slips, inventory and expenses',
            'Discounts: promo codes, military & first-responder discount, bulk pricing, gift cards',
            'Chat that answers customers on its own (with a built-in AI meaning model), plus live chat with the owners',
            'Team chat, phone notifications and an app-icon badge when installed on the home screen',
            'Seasonal holiday banners, 18 color themes, 6 layouts, and every word editable from the dashboard',
        ],
        stack: 'Next.js · TypeScript · Stripe · Supabase · Vercel',
        issued: 'November 2026',
        url: 'https://bdubetest.vercel.app',
        urlLabel: 'Visit the shop',
    },
    {
        id: 'spac3-gh0st',
        done: true,
        title: 'Certificate of Completion',
        awardedTo: 'Spac3-Gh0st',
        forWhat: 'Raspberry Pi 5 hacker-companion & home-lab dashboard',
        summary:
            'A Pwnagotchi-inspired companion for the Raspberry Pi 5 with a Pwnagotchi-style face and moods, keeping watch over a home lab: Wi-Fi, Bluetooth and network awareness, Pi health and services, GPS and sensors, all from a glass-style dashboard that works on the Pi or any device on the tailnet. Built for owned networks only, with no attack automation.',
        highlights: [
            'Pwnagotchi-style face with moods and status lines that react to CPU heat, motion, light and weather',
            'Passive Wi-Fi, Bluetooth and LAN awareness, known-network vault and WiGLE export',
            'Pi health: vitals with live sparklines, UPS power, service watchdog for SSH, Tailscale, Jellyfin and gpsd',
            'CrowPi GPS map and sensor panel, camera watch with YOLO vision history',
            "God's Eye View 3D globe, Meshtastic gateways over Wi-Fi and Bluetooth",
            '25+ native plugins, Pwnagotchi plugin compatibility, 10 themes and a Ctrl+K command palette',
        ],
        stack: 'Python · Raspberry Pi 5 · JavaScript · Tailscale · GPLv3',
        issued: 'October 2026',
        url: 'https://cak3dcreations.vercel.app/app.html?id=spac3-gh0st',
        urlLabel: 'See it on CAK3D_Creations',
    },
    {
        id: 'arachnotes',
        done: true,
        title: 'Certificate of Completion',
        awardedTo: 'Arachnotes',
        forWhat: 'Reading & study app for Android and the web',
        summary:
            'Give it any text and an animated spider crawls it keyword by keyword, sorts the keywords into topics, and spins it into a study guide, flashcards, a keyword map and cited notes. Keyword finding, topics, the map and citations all run on the device.',
        highlights: [
            'Reads almost anything: web pages, PDFs, EPUBs, Office files, subtitles, code and photos of pages',
            'Topics and keywords sorted live by the spider, with how sure it is',
            'Study material: study guide, spaced-repetition flashcards, keyword map, timeline and outline',
            'Real citations in APA, MLA or Chicago, plus Zotero and BibTeX export',
            'Ask the text questions, with an optional AI, including a free one that runs on your device',
            'No accounts: move crawls between devices with a code',
        ],
        url: 'https://arachnotes-web.vercel.app',
        urlLabel: 'Open Arachnotes',
    },
    {
        id: 'flying-flocks',
        done: true,
        title: 'Certificate of Completion',
        awardedTo: 'Flying Flocks',
        forWhat: 'Multi-band wardriving app & ESP32 RF fleet',
        summary:
            'The home base for the whole fleet. The phone alone already wardrives Wi-Fi and Bluetooth; add ESP32-C5 "Biscuit" boards (or the Flocked Up T-Embed) and every radio streams onto one shared, scored, living map.',
        highlights: [
            'Multi-band wardriving: Wi-Fi APs & stations, Bluetooth/BLE, sub-GHz and plate cameras, all geo-tagged',
            'ESP32-C5 "Biscuit" fleet or phone-only: external boards feed the same map over USB',
            'Fleet Health + triangulation: per-board telemetry, and a signal heard by two boards points at where it is',
            'Live online layer: sightings sync to a shared map with leaderboards and territory',
            'ESP Marauder support, plus the Flocked Up, MaurCAK3D and wtBLEep firmware joining the fleet',
        ],
        url: 'https://cak3dcreations.vercel.app/app.html?id=flying-flocks',
        urlLabel: 'See it on CAK3D_Creations',
    },
];

/** Always four frames: the finished builds first, then reserved blanks. */
export function wallSlots(): Certificate[] {
    const done = CERTIFICATES.filter((c) => c.done).slice(0, 4);
    const blanks = Array.from({ length: 4 - done.length }, (_, i) => ({
        id: `reserved-${i + 1}`,
        done: false,
        title: 'Reserved',
        awardedTo: 'Your project here',
        forWhat: 'Saved for the next build',
        summary: 'This frame is waiting for the next finished build. Got something you want made? Reach out through CAK3D Creations.',
        highlights: [],
    }));
    return [...done, ...blanks];
}
