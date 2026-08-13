/**
 * Setup script — copies UI_images to public/images and verifies the project structure.
 * Run with: node setup.mjs
 */
import { cpSync, mkdirSync, existsSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const srcDir = join(__dirname, 'UI_images');
const enhDir = join(__dirname, 'UI_images', 'Enhancement_img');
const destDir = join(__dirname, 'public', 'images');

console.log('🌴 Hacker House Goa 2026 — Setup\n');

// Copy main images
if (existsSync(srcDir)) {
  mkdirSync(destDir, { recursive: true });
  
  const mainFiles = ['GOA1.png', 'GOA2.png', 'GOA3.png', 'GOA4.png', 'GOA5.png', 'GOA6.png'];
  for (const file of mainFiles) {
    const src = join(srcDir, file);
    const dest = join(destDir, file);
    if (existsSync(src)) {
      cpSync(src, dest);
      console.log(`  ✓ Copied ${file}`);
    } else {
      console.log(`  ⚠ Missing ${file}`);
    }
  }
  console.log('\n✅ Main images copied to public/images/');
} else {
  console.log('⚠ UI_images directory not found.');
}

// Copy enhancement images
if (existsSync(enhDir)) {
  const enhDestDir = join(destDir, 'enhance');
  mkdirSync(enhDestDir, { recursive: true });
  
  const enhFiles = readdirSync(enhDir).filter(f => f.endsWith('.png'));
  // Rename to clean filenames
  const renameMap = {
    'Screenshot 2026-08-13 204729.png': 'neon-palm.png',
    'Screenshot 2026-08-13 210055.png': 'hh-goa-hero.png',
    'Screenshot 2026-08-13 210114.png': 'generated-card.png',
    'Screenshot 2026-08-13 210121.png': 'card-ref.png',
    'Screenshot 2026-08-13 210142.png': 'builder-card-sample.png',
    'Screenshot 2026-08-13 210147.png': 'id-detail-1.png',
    'Screenshot 2026-08-13 210151.png': 'id-detail-2.png',
    'Screenshot 2026-08-13 210158.png': 'id-detail-3.png',
    'Screenshot 2026-08-13 210203.png': 'barcode-ref.png',
    'Screenshot 2026-08-13 210208.png': 'glow-ring.png',
    'Screenshot 2026-08-13 210216.png': 'tropical-leaves.png',
    'Screenshot 2026-08-13 210220.png': 'palm-silhouette.png',
    'Screenshot 2026-08-13 210224.png': 'neon-goa-lines.png',
    'Screenshot 2026-08-13 210226.png': 'sunset-gradient.png',
    'Screenshot 2026-08-13 210229.png': 'grid-texture.png',
    'Screenshot 2026-08-13 210241.png': 'hh-branding.png',
    'Screenshot 2026-08-13 210311.png': 'workspace-sunset.png',
    'Screenshot 2026-08-13 210318.png': 'beach-beanbags.png',
  };
  
  for (const file of enhFiles) {
    const src = join(enhDir, file);
    const cleanName = renameMap[file] || file.replace(/\s+/g, '-').toLowerCase();
    const dest = join(enhDestDir, cleanName);
    if (existsSync(src)) {
      cpSync(src, dest);
      console.log(`  ✓ Enhancement: ${cleanName}`);
    }
  }
  console.log('\n✅ Enhancement images copied to public/images/enhance/');
}

// Copy palm tree image from root
const palmSrc = join(__dirname, 'image.png');
if (existsSync(palmSrc)) {
  mkdirSync(destDir, { recursive: true });
  cpSync(palmSrc, join(destDir, 'palm-tree.png'));
  console.log('  ✓ Copied palm-tree.png');
} else {
  console.log('  ⚠ image.png not found in project root');
}

console.log('\n📦 Run: npm install');
console.log('🚀 Run: npm run dev\n');

