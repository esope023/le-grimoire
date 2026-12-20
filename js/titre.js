/* Le Grimoire — écran titre animé (dessiné en code, environ 3 secondes) */
(function () {
  "use strict";

  // Étoiles du ciel : positions fixes pour que l'image soit toujours la même.
  const ETOILES = [
    [60, 60, 2.2], [130, 120, 1.4], [210, 40, 1.8], [300, 90, 1.2], [420, 30, 1.6], [470, 110, 2.4], [650, 210, 1.4],
    [690, 60, 1.8], [40, 220, 1.6], [110, 300, 1.2], [620, 320, 1.6], [680, 400, 1.2], [30, 420, 1.8], [250, 250, 1.1],
    [520, 240, 1.3], [160, 200, 1.0], [380, 260, 1.0], [560, 40, 1.2], [20, 130, 1.0], [700, 280, 1.0]
  ];
  // Fenêtres du château qui s'allument une à une : [x, y, largeur, hauteur]
  const FENETRES = [
    [352, 300, 16, 26], [190, 410, 14, 22], [510, 420, 14, 22], [272, 450, 12, 18],
    [440, 460, 12, 18], [330, 380, 12, 20], [378, 380, 12, 20], [230, 500, 14, 20], [478, 505, 14, 20]
  ];

  function html() {
    const etoiles = ETOILES.map(([x, y, r], i) =>
      `<circle class="t-etoile" cx="${x}" cy="${y}" r="${r}" style="animation-delay:${(i * 0.04).toFixed(2)}s, ${(0.8 + (i % 7) * 0.37).toFixed(2)}s"/>`).join("");
    const fenetres = FENETRES.map(([x, y, w, h], i) =>
      `<rect class="t-fenetre" x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" style="animation-delay:${(1.0 + i * 0.11).toFixed(2)}s"/>`).join("");
    const etincelles = [[-40, 0.0], [10, 0.5], [44, 1.0], [-14, 1.4], [26, 1.9]].map(([dx, d]) =>
      `<path class="t-etincelle" d="M${360 + dx} 596 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z" style="animation-delay:${(2.3 + d).toFixed(2)}s"/>`).join("");
    const crenaux = Array.from({ length: 11 }, (_, i) => `<rect x="${206 + i * 29}" y="438" width="16" height="16"/>`).join("");

    return `
      <button class="t-plein" data-action="commencer" data-defaut aria-label="Le Grimoire. Touche pour commencer">
        <svg class="t-scene" width="720" height="720" viewBox="0 0 720 720" aria-hidden="true">
          <g fill="#EBC06A">${etoiles}</g>
          <g class="t-lune"><circle cx="626" cy="236" r="50" fill="#EBC06A" opacity="0.10"/><path d="M636 196 a40 40 0 1 0 31 65 a33 33 0 1 1 -31 -65 z" fill="#F2E3C0"/></g>

          <g class="t-chateau" fill="#2A2650">
            <rect x="200" y="452" width="320" height="160"/>
            ${crenaux}
            <rect x="170" y="370" width="60" height="242"/><path d="M162 372 L200 290 L238 372 Z"/>
            <rect x="490" y="380" width="60" height="232"/><path d="M482 382 L520 302 L558 382 Z"/>
            <rect x="255" y="420" width="40" height="192"/><path d="M249 422 L275 368 L301 422 Z"/>
            <rect x="425" y="430" width="40" height="182"/><path d="M419 432 L445 380 L471 432 Z"/>
            <rect x="310" y="280" width="100" height="332"/><path d="M300 282 L360 196 L420 282 Z"/>
            <path d="M360 196 V176" stroke="#2A2650" stroke-width="3"/><path d="M360 176 l16 6 -16 6 z" fill="#7A3B6E"/>
            <path d="M338 612 V560 a22 22 0 0 1 44 0 V612 Z" fill="#14122A"/>
            <g fill="#3A3466">${FENETRES.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}"/>`).join("")}</g>
            <g fill="#EBC06A">${fenetres}</g>
          </g>
          <path d="M0 720 V604 Q180 584 360 600 Q540 584 720 604 V720 Z" fill="#14122A"/>

          <g class="t-livre">
            <ellipse class="t-halo" cx="360" cy="626" rx="110" ry="34" fill="#EBC06A"/>
            <g class="t-page-g"><path d="M360 606 Q316 594 262 600 L262 652 Q316 646 360 660 Z" fill="#F2E3C0" stroke="#C9953F" stroke-width="3" stroke-linejoin="round"/>
              <path d="M282 614 Q316 609 344 616 M282 626 Q316 621 344 628 M282 638 Q316 633 344 640" stroke="#C9B48A" stroke-width="2" fill="none"/></g>
            <g class="t-page-d"><path d="M360 606 Q404 594 458 600 L458 652 Q404 646 360 660 Z" fill="#F2E3C0" stroke="#C9953F" stroke-width="3" stroke-linejoin="round"/>
              <path d="M376 616 Q404 609 438 614 M376 628 Q404 621 438 626 M376 640 Q404 633 438 638" stroke="#C9B48A" stroke-width="2" fill="none"/></g>
            <rect class="t-couverture" x="318" y="600" width="84" height="62" rx="6" fill="#7A3B6E" stroke="#C9953F" stroke-width="3"/>
            <g fill="#EBC06A">${etincelles}</g>
          </g>

          <g class="t-titre">
            <text x="360" y="120" text-anchor="middle" font-family="Cinzel" font-weight="800" font-size="76" fill="#EBC06A" letter-spacing="1">Le Grimoire</text>
            <text x="360" y="162" text-anchor="middle" font-family="Andika" font-size="26" fill="#E9DFC8">L'école des apprentis sorciers</text>
          </g>
        </svg>
        <span class="t-invite">Touche pour commencer</span>
      </button>`;
  }

  window.Titre = { html };
})();
