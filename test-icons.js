async function main() {
  const urls = [
    'https://cdn.simpleicons.org/chatgpt',
    'https://cdn.simpleicons.org/openai',
    'https://cdn.simpleicons.org/canva',
    'https://cdn.simpleicons.org/capcut',
    'https://cdn.simpleicons.org/claude',
    'https://cdn.simpleicons.org/midjourney',
    'https://cdn.simpleicons.org/perplexity',
    'https://cdn.simpleicons.org/cursor',
    'https://cdn.simpleicons.org/netflix',
    'https://cdn.simpleicons.org/disneyplus',
    'https://cdn.simpleicons.org/youtube',
    'https://cdn.simpleicons.org/spotify',
    'https://cdn.simpleicons.org/adobe',
    'https://cdn.simpleicons.org/adobephotoshop',
    'https://cdn.simpleicons.org/adobeillustrator',
    'https://cdn.simpleicons.org/adobepremierepro',
  ];
  for (const u of urls) {
    try {
      const res = await fetch(u);
      console.log(u, res.status);
    } catch (e) {
      console.log(u, 'error');
    }
  }
}
main();
