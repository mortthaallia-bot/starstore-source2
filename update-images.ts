import { db } from './src/db/index.ts';
import { products } from './src/db/schema.ts';
import { eq } from 'drizzle-orm';

const logoMap: Record<string, string> = {
  'chatgpt': 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',
  'gemini-pro': 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg',
  'grok': 'https://upload.wikimedia.org/wikipedia/commons/c/ce/X_logo_2023.svg',
  'claude': 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Anthropic_logo.svg',
  'perplexity': 'https://upload.wikimedia.org/wikipedia/commons/2/22/Perplexity_AI_logo.svg',
  'adobe-cc': 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Adobe_Creative_Cloud_rainbow_icon.svg',
  'canva-pro': 'https://upload.wikimedia.org/wikipedia/commons/0/08/Canva_icon_2021.svg',
  'capcut-pro': 'https://upload.wikimedia.org/wikipedia/commons/6/62/CapCut_logo.svg',
  'photoshop': 'https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg',
  'illustrator': 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Illustrator_CC_icon.svg',
  'premiere-pro': 'https://upload.wikimedia.org/wikipedia/commons/4/40/Adobe_Premiere_Pro_CC_icon.svg',
  'netflix': 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
  'shahid': 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Shahid_VOD_logo.png',
  'disney-plus': 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg',
  'tod': 'https://play-lh.googleusercontent.com/97mXNIf2qT9yvAFT2p-lB2N_D1q0Oa63mH96v4-10QW_X98c-QyM4wO5j2p_H5V_GQs=w240-h480-rw',
  'osn': 'https://upload.wikimedia.org/wikipedia/commons/5/52/OSN%2B_Logo.svg',
  'youtube-premium': 'https://upload.wikimedia.org/wikipedia/commons/d/dd/YouTube_Premium_logo.svg',
  'spotify': 'https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg'
};

async function update() {
  for (const [slug, url] of Object.entries(logoMap)) {
    await db.update(products).set({ imageUrl: url }).where(eq(products.slug, slug));
  }
  console.log('Images updated');
  process.exit(0);
}
update().catch(console.error);
