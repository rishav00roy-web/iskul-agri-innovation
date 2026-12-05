import {defineTheme} from '@astryxdesign/core/theme';
import {themePalette} from '@astryxdesign/core/palette';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';

/** ISKUL AGRI INNOVATION brand: forest and leaf green, cream, sky blue, soil brown, serif headings. */
export const agriTheme = defineTheme({
  name: 'agri',
  extends: neutralTheme,
  palette: themePalette({accent: '#25793f', neutral: '#6f6a58', info: '#1b6ea8', recipe: 'astryx-oklch-v2'}),
  typography: {
    body: {family: 'system-ui', fallbacks: '-apple-system, "Segoe UI", Roboto, Arial, sans-serif'},
    heading: {family: 'Iowan Old Style', fallbacks: '"Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif'},
  },
  radius: {base: 8, multiplier: 1.6},
  tokens: {
    '--color-accent': ['#25793f', '#25793f'],
    '--color-on-accent': ['#ffffff', '#ffffff'],
    '--color-background-body': ['#fffdf8', '#fffdf8'],
    '--color-background-surface': ['#ffffff', '#ffffff'],
    '--color-background-muted': ['#f6f1e5', '#f6f1e5'],
    '--color-border-control': ['#857f6c', '#857f6c'],
  },
});
export const colorModes = ['light'];
