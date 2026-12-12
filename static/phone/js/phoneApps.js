/**
 * Cover-screen apps for the CAK3D UI phone. Copied from
 * src/Application/World/Stoner/phoneApps.ts (same fields), plus a few harmless
 * built-in stubs (Phone, Messages, Camera, Settings, Music) the room adds.
 *
 * PhoneApp = {
 *   name:  string
 *   kind:  'web' | 'android' | 'stub'
 *   color: string
 *   icon:  string   // a character/emoji for the home screen (we also draw our own glyphs)
 *   url:   string   // the web app, or the CAK3D_Creations hub page with the install link
 *   note?: string
 *   builtin?: 'phone' | 'messages' | 'camera' | 'settings' | 'music'
 * }
 */
(function (global) {
  var HUB = 'https://cak3dcreations.vercel.app';
  var hub = function (slug) { return HUB + '/app.html?id=' + slug; };

  var phoneApps = [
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

    // Built-in CAK3D UI stubs (not from phoneApps.ts; fun + harmless)
    { name: 'Phone', kind: 'stub', builtin: 'phone', color: '#30c75e', icon: '📞', url: '' },
    { name: 'Messages', kind: 'stub', builtin: 'messages', color: '#1aa3ff', icon: '💬', url: '' },
    { name: 'Camera', kind: 'stub', builtin: 'camera', color: '#555b66', icon: '📷', url: '' },
    { name: 'Music', kind: 'stub', builtin: 'music', color: '#1ed760', icon: '🎵', url: '' },
    { name: 'Settings', kind: 'stub', builtin: 'settings', color: '#8a93a0', icon: '⚙', url: '' }
  ];

  global.CAK3D_PHONE_APPS = phoneApps;
})(window);
