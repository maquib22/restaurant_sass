// Only known design tokens are exposed to the restaurant configuration.
const themeProperties = {
  brand: '--green',
  brandDark: '--green-dark',
  surface: '--cream',
  ink: '--ink',
  muted: '--muted',
  border: '--line',
  accent: '--orange',
  bodyFont: '--font-restaurant-body',
  displayFont: '--font-restaurant-display',
};

export function restaurantThemeStyles(theme = {}) {
  if (!theme || typeof theme !== 'object' || Array.isArray(theme)) return {};

  return Object.fromEntries(
    Object.entries(themeProperties)
      .filter(([key]) => typeof theme[key] === 'string' && theme[key].trim())
      .map(([key, property]) => [property, theme[key].trim()]),
  );
}
