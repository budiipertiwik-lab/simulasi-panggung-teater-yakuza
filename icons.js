// Ikon garis (SVG) untuk UI: gaya mengikuti aurabrov2 (garis krem, aksen oranye).
const svgI=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const IK={bulb:svgI('<path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.2 1.6-1.2 2.5h-4.6c0-.9-.4-1.7-1.2-2.5z"/>'),
 mic:svgI('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
 box:svgI('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>'),
 keluar:svgI('<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h9"/>'),
 menu:svgI('<path d="M4 7h16M4 12h16M4 17h16"/>'),
 undo:svgI('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),
 full:svgI('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
 minus:svgI('<circle cx="12" cy="12" r="8"/><path d="M8 12h8"/>'),
 plus:svgI('<circle cx="12" cy="12" r="8"/><path d="M8 12h8M12 8v8"/>'),
 sun:svgI('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
 moon:svgI('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>')};
Object.assign(IK,{
 mic:svgI('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6"/>'),
 box:svgI('<rect x="3.5" y="7.5" width="17" height="12.5" rx="2.5"/><path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2"/><path d="M3.5 12.5h17" stroke="#FC6F20"/>'),
 adegan:svgI('<path d="M3.5 9.5 19.5 5.5l.9 3.2-16 4.1z"/><path d="M3.5 9.5v9.5a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5v-6.5" /><path d="M7.5 7.8l2.6 5.8M12.5 6.6l2.6 5.8" stroke="#FC6F20"/>'),
 save:svgI('<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M8 3.5v5h8v-5"/><rect x="8" y="13" width="8" height="5" rx="1" stroke="#FC6F20"/>'),
 power:svgI('<path d="M12 3v8"/><path d="M7.2 6.6a7.5 7.5 0 1 0 9.6 0"/>'),
 trash:svgI('<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>'),
 eye:svgI('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3" stroke="#FC6F20"/>'),
 sun:svgI('<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" stroke="#FC6F20"/>'),
 moon:svgI('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
 bulb:svgI('<circle cx="12" cy="9.5" r="6.2"/><path d="M9.5 15.5h5M10.3 19h3.4" stroke="#FC6F20"/><path d="M10 15.5v-1.2M14 15.5v-1.2"/>')});
