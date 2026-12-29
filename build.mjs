import { mkdir, copyFile, rm } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of ['index.html', 'style.css', 'about.css', 'showcase.css', 'minimal.css', 'neural-path.js', 'app.js', 'about.js', 'showcase.js', 'featured.js', 'content.js', 'mark.svg', 'neural-art.js', 'profile.jpg']) await copyFile(file, 'dist/' + file);
console.log('Built static site in dist/');
