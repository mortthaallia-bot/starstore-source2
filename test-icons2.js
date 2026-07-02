async function main() {
  const urls = [
    'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/openai.svg',
    'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/chatgpt.svg',
    'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/canva.svg',
    'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/capcut.svg',
    'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/midjourney.svg',
    'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/disneyplus.svg',
    'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/adobe.svg',
    'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/adobephotoshop.svg',
    'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/adobeillustrator.svg',
    'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/adobepremierepro.svg',
    'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/x.svg',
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
