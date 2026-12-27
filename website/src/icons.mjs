const paths = {
  bag:'<path d="M4.5 7.5h15l1 14h-17zM8 9V6a4 4 0 0 1 8 0v3"/>',
  save:'<path d="M5 3h14v18l-7-5-7 5z"/>',
  download:'<path d="M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
  zoom:'<circle cx="10.6" cy="10.6" r="7.5"/><path d="m16.1 16.1 5 5M7.5 10.6h6.2"/><path d="M10.6 7.5v6.2"/>',
  upload:'<path d="M12 16V3m-5 5 5-5 5 5M3 15v5h18v-5"/>',
  reset:'<path d="M4 10a8.3 8.3 0 1 1 1.1 7M4 4v6h6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  prev: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
  next: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
  search: '<circle cx="10.6" cy="10.6" r="7.5"/><path d="m16.1 16.1 5 5"/>',
  globe: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M2.5 12h19M4 6.7a20 20 0 0 0 16 0M4 17.3a20 20 0 0 1 16 0"/>',
  menu: '<path d="M1 6h22M1 12h22M1 18h22"/>',
  cube: '<path d="M12 1.8 22 7.3v10L12 23 2 17.3v-10zM2 7.3l10 5.6 10-5.6M12 13v10M7 4.5l10 5.6"/>',
  note: '<path d="M4 2h11l5 5v15H4zM15 2v5h5M8 11h8m-8 4h8"/>',
  arrow: '<path d="M1 12h21M15 5l7 7-7 7"/>',
  close: '<path d="m4 4 16 16M4 20 20 4"/>',
  minus: '<path d="M5 12h14"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  check:'<path d="m4 11 5.5 5.5 10-10"/>'
}
export const icon = key => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths[key]}</svg>`

// Inline links should not depend on the platform's emoji font.
export const linkArrow = (external=false) => `<svg aria-hidden="true" width="1em" height="1em" style="vertical-align:-.14em" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="${external?'M3 13 13 3M4 3h9v9':'M1 8h14M10 3l5 5-5 5'}"/></svg>`

// Original line drawing, also used on the dark footer.
export const brand = `<a class="brand" href="/" aria-label="TinCaviar · Home"><svg class="fish" viewBox="0 0 148 39" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
<path stroke-width="1.9" d="M2 21C17 21 25 7 56 7c26-1 48 12 66 13 6 0 12-10 23-11-3 3-10 9-11 13 1 6 5 10 7 13-7-2-12-7-17-10-10-2-18 2-26 2l6 5c-5 0-11-1-15-5l-43 1 3 7c-5 0-10-3-15-8L12 25 2 21Z"/>
<path stroke-width="1.4" d="M88 11 99 5l9 12M22 15l4 4 7 1M30 14c6 4 4 9-1 12m6 0c5-4 4-9 0-13m3-2c18-3 39 2 54 5m-51 8c24-3 50-1 77-1m6-1 18-11m-13 12 9 9M9 22l10 1m-4 2-1 4m5-4v4M35 9l8-5 1 4 8-5 1 4 8-5 1 5 8-4 1 5 7-3 1 4 6-2 2 4M39 24l5 4M70 28l7 6-1-6"/>
<path stroke-width="2.1" d="m40 17 4-2 4 2 4-2 4 2 4-2 4 2 4-1 4 2 4-1 4 2 4-1 4 2 4-1 4 2 4-1 4 1"/><circle cx="26" cy="16" r="1.6" fill="currentColor"/>
</svg><span>TinCaviar</span></a>`
