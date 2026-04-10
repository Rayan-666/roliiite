const { createCanvas, loadImage } = require('canvas');
const path = require('path');
const fs = require('fs');

const config = JSON.parse(fs.readFileSync('./image_config.json', 'utf8'));

async function generatePointsImage(username, rank, points, avatarURL) {
  const templatePath = path.join(__dirname, 'img', config.points.template);
  const image = await loadImage(templatePath);
  const canvas = createCanvas(image.width, image.height);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(image, 0, 0);

  if (avatarURL) {
    try {
      const formattedURL = avatarURL
        .replace(/\.(webp|gif)(\?|$)/, '.png$2')
        .replace('?size=', '?format=png&size=');

      const avatar = await loadImage(formattedURL);
      const radius = config.points.avatar_radius || 80;
      const x = config.points.x_avatar || 290;
      const y = config.points.y_avatar || 180;

      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(avatar, x - radius, y - radius, radius * 2, radius * 2);
      ctx.restore();
    } catch {}
  }

  ctx.fillStyle = config.points.colortext;
  ctx.font = `${config.points.sizetext} Arial`;
  ctx.textAlign = 'center';
  ctx.fillText(username, config.points.x_username, config.points.y_username);
  ctx.fillText(`المركز: #${rank}`, config.points.x_rank, config.points.y_rank);
  ctx.fillText(`النقاط: ${points}`, config.points.x_points, config.points.y_points);

  return canvas.toBuffer();
}

module.exports = { generatePointsImage };