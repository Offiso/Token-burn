/**
 * Reads CSS custom property values from :root via getComputedStyle.
 */

const root = () => document.documentElement;
const style = () => getComputedStyle(root());

export function getToken(name) {
  return style().getPropertyValue(name).trim();
}

export function setToken(name, value) {
  root().style.setProperty(name, value);
}

export function removeToken(name) {
  root().style.removeProperty(name);
}

export function chartPalette(count = 6) {
  const colors = [];
  const alphas = [];
  for (let i = 1; i <= count; i++) {
    colors.push(getToken(`--color-chart-${i}`));
    alphas.push(getToken(`--color-chart-${i}-alpha`));
  }
  return { colors, alphas };
}

export function getTokens(names) {
  const s = style();
  const result = {};
  for (const name of names) {
    result[name] = s.getPropertyValue(name).trim();
  }
  return result;
}
