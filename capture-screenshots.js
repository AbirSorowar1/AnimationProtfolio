const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const projects = [
  {
    name: 'ramadan-tracker',
    url: 'https://ramadan-tracker-nine.vercel.app/',
  },
  {
    name: 'disney-clone',
    url: 'https://disney-plus-two-plum.vercel.app/',
  },
  {
    name: 'todo-pro',
    url: 'https://office-todo-ohld.vercel.app/',
  },
  {
    name: 'pharmacy-system',
    url: 'http://pharmecy-managment-system.vercel.app/',
  },
  {
    name: 'club-system',
    url: 'https://club-managment-system.vercel.app/login',
  },
  {
    name: 'energy-forecast',
    url: 'https://capstoneprojectb-400.streamlit.app/',
  },
  {
    name: 'courses-platform',
    url: 'https://abirsorowar1.github.io/Boomdevs_First_Project/',
  },
  {
    name: 'bmi-calculator',
    url: 'https://abirsorowar1.github.io/office_4_BMI_Cal/',
  },
  {
    name: 'blog-platform',
    url: 'https://blog-wrting.vercel.app/',
  },
  {
    name: 'super-shop',
    url: 'https://super-shop-delta.vercel.app/',
  },
];

const imagesDir = path.join(__dirname, 'public', 'images');

// Using Screenshot API
async function captureScreenshot(project) {
  return new Promise((resolve, reject) => {
    // Using screenshotapi.net free tier
    const encodedUrl = encodeURIComponent(project.url);
    const apiUrl = `https://shot.screenshotapi.net/screenshot?token=free&url=${encodedUrl}&width=1280&height=720`;

    console.log(`Capturing screenshot for ${project.name}...`);

    https.get(apiUrl, (response) => {
      if (response.statusCode !== 200) {
        console.log(`⚠️ Could not capture ${project.name}. Status: ${response.statusCode}`);
        resolve(false);
        return;
      }

      const fileName = path.join(imagesDir, `${project.name}.webp`);
      const fileStream = fs.createWriteStream(fileName);

      response.pipe(fileStream);

      fileStream.on('finish', () => {
        fileStream.close();
        console.log(`✅ Downloaded: ${project.name}.webp`);
        resolve(true);
      });

      fileStream.on('error', (err) => {
        fs.unlink(fileName, () => {
          console.log(`❌ Error saving ${project.name}:`, err.message);
          resolve(false);
        });
      });
    }).on('error', (err) => {
      console.log(`❌ Error fetching ${project.name}:`, err.message);
      resolve(false);
    });
  });
}

async function main() {
  console.log('🚀 Starting screenshot capture...\n');

  for (const project of projects) {
    await captureScreenshot(project);
    // Add delay between requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  console.log('\n✅ Screenshot capture complete!');
}

main().catch(console.error);
