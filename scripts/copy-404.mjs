import { copyFileSync } from 'node:fs';

const outputDir = 'dist/steffaneraposo-portfolio/browser';

copyFileSync(`${outputDir}/404/index.html`, `${outputDir}/404.html`);
console.log('Copied 404/index.html to 404.html');
