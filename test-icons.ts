const https = require('https');
const checkUrl = (url) => new Promise((resolve) => {
  https.get(url, (res) => resolve(res.statusCode)).on('error', () => resolve(0));
});

const urls = [
  'https://cdn.simpleicons.org/chatgpt/10A37F',
  'https://cdn.simpleicons.org/openai',
  'https://cdn.simpleicons.org/canva',
  'https://cdn.simpleicons.org/capcut',
  'https://cdn.simpleicons.org/claude',
  'https://cdn.simpleicons.org/midjourney',
  'https://cdn.simpleicons.org/perplexity',
];
async function main() {
  for (const u of urls) {
    console.log(u, await checkUrl(u));
  }
}
main();
