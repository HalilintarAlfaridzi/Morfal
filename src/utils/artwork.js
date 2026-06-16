const toDataUri = (svg) => `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;

const createTextRows = (title, subtitle, brand) => `
  <g>
    <text x="68" y="90" fill="rgba(248,245,239,0.9)" font-family="Inter, sans-serif" font-size="18" letter-spacing="5" font-weight="700">${brand}</text>
    <text x="68" y="136" fill="#F8F5EF" font-family="Playfair Display, serif" font-size="42" font-weight="700">${title}</text>
    <text x="68" y="173" fill="rgba(248,245,239,0.7)" font-family="Inter, sans-serif" font-size="18">${subtitle}</text>
  </g>
`;

const createShoeShape = (shoeFill, highlightFill, accentFill, variant) => {
  const transform = variant === "detail" ? "translate(70 34) scale(1.12)" : variant === "angle" ? "translate(40 16) rotate(-8 420 350) scale(1.02)" : "translate(18 18) rotate(-6 420 350)";

  return `
    <g transform="${transform}" filter="url(#shadow)">
      <path d="M180 418c56-46 125-72 207-80 86-8 164 6 227 42l82 45c19 10 31 30 30 51-1 29-24 52-53 54H253c-31 0-59-11-83-31l-55-45c-17-14-16-40 1-54z" fill="${shoeFill}" />
      <path d="M209 391c53-33 121-52 203-56 83-4 161 8 236 37 16 6 29 18 34 34-31 4-65 5-102 3-74-4-148-5-223-2-67 2-107 2-118-1-22-7-31-6-30-15z" fill="${highlightFill}" opacity="0.9" />
      <path d="M231 441h421c19 0 34 15 34 34v6c0 13-10 23-23 23H242c-28 0-51-8-70-25l-24-20c-6-5-1-18 8-18h75z" fill="${accentFill}" opacity="0.9" />
      <path d="M301 374c14-8 29-13 48-16" stroke="rgba(248,245,239,0.65)" stroke-width="8" stroke-linecap="round" />
      <path d="M363 365c19-4 39-5 61-4" stroke="rgba(248,245,239,0.5)" stroke-width="7" stroke-linecap="round" />
      <path d="M427 368c18 0 37 1 58 4" stroke="rgba(248,245,239,0.42)" stroke-width="6" stroke-linecap="round" />
      <circle cx="274" cy="431" r="6" fill="rgba(248,245,239,0.8)" />
      <circle cx="297" cy="426" r="6" fill="rgba(248,245,239,0.8)" />
      <circle cx="321" cy="421" r="6" fill="rgba(248,245,239,0.8)" />
    </g>
  `;
};

export function buildArtwork({ title, subtitle, brand, backgroundFrom, backgroundTo, shoeFill, highlightFill, accentFill, badgeFill, variant = "hero" }) {
  const offset = variant === "detail" ? "M 0 0 L 0 700 L 900 700 L 900 0 Z" : "M 0 0 L 0 700 L 900 700 L 900 0 Z";
  const shoe = createShoeShape(shoeFill, highlightFill, accentFill, variant);
  const textBlock = `
    <g opacity="0.95">
      <circle cx="760" cy="112" r="86" fill="${badgeFill}" opacity="0.36" />
      <circle cx="792" cy="146" r="28" fill="rgba(248,245,239,0.16)" />
      <path d="M90 508c72 40 168 60 285 60h240c73 0 131-14 172-42" stroke="rgba(248,245,239,0.16)" stroke-width="2" stroke-linecap="round" />
      ${createTextRows(title, subtitle, brand)}
    </g>
  `;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 700" fill="none">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="900" y2="700" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="${backgroundFrom}" />
          <stop offset="1" stop-color="${backgroundTo}" />
        </linearGradient>
        <linearGradient id="glow" x1="130" y1="90" x2="740" y2="610" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="rgba(255,255,255,0.26)" />
          <stop offset="1" stop-color="rgba(255,255,255,0.02)" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="24" stdDeviation="24" flood-color="rgba(17,17,17,0.32)" />
        </filter>
      </defs>
      <rect width="900" height="700" fill="url(#bg)" />
      <rect width="900" height="700" fill="url(#glow)" />
      <path d="M0 556c115-56 207-81 343-84 106-3 204 11 286 46 80 34 161 44 271 29v153H0V556z" fill="rgba(255,255,255,0.05)" />
      <circle cx="176" cy="152" r="115" fill="rgba(255,255,255,0.06)" />
      <circle cx="796" cy="196" r="168" fill="rgba(176,141,87,0.15)" />
      ${shoe}
      ${textBlock}
      <path d="${offset}" fill="none" />
    </svg>
  `;

  return toDataUri(svg);
}

export function buildProductArtworkSet(config) {
  return {
    hero: buildArtwork({ ...config, variant: "hero" }),
    angle: buildArtwork({ ...config, variant: "angle" }),
    detail: buildArtwork({ ...config, variant: "detail" })
  };
}

export function buildCategoryArtwork(config) {
  return buildArtwork({ ...config, variant: "hero" });
}
