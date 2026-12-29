import { mkdir, copyFile, rm } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of ['index.html', 'style.css', 'about.css', 'showcase.css', 'app.js', 'about.js', 'showcase.js', 'gallery.js', 'content.js', 'mark.svg', 'brain.js', 'profile.jpg']) await copyFile(file, 'dist/' + file);
console.log('Built static site in dist/');
