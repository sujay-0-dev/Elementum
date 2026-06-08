import fs from 'fs';
import path from 'path';

const publicDir = path.join(process.cwd(), 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir);
}

const imagesToCopy = [
  { src: '/home/sujay-barman/.gemini/antigravity/brain/23e73776-551c-44b2-a479-071b9d236d88/saas_dashboard_preview_1780927633467.png', dest: 'saas_dashboard_preview.png' },
  { src: '/home/sujay-barman/.gemini/antigravity/brain/23e73776-551c-44b2-a479-071b9d236d88/agency_team_photo_1780927648467.png', dest: 'agency_team_photo.png' },
  { src: '/home/sujay-barman/.gemini/antigravity/brain/23e73776-551c-44b2-a479-071b9d236d88/team_avatar_1_1780926603556.png', dest: 'team_avatar_1.png' },
  { src: '/home/sujay-barman/.gemini/antigravity/brain/23e73776-551c-44b2-a479-071b9d236d88/team_avatar_2_1780926619026.png', dest: 'team_avatar_2.png' },
  { src: '/home/sujay-barman/.gemini/antigravity/brain/23e73776-551c-44b2-a479-071b9d236d88/team_avatar_3_1780926633200.png', dest: 'team_avatar_3.png' }
];

imagesToCopy.forEach(img => {
  if (fs.existsSync(img.src)) {
    fs.copyFileSync(img.src, path.join(publicDir, img.dest));
    console.log(`Copied ${img.dest}`);
  } else {
    console.log(`File not found: ${img.src}`);
  }
});
