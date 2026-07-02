async function getWikiImage(title) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&titles=${encodeURIComponent(title)}&format=json&pithumbsize=500`;
  const res = await fetch(url);
  const json = await res.json();
  const pages = json.query.pages;
  const pageId = Object.keys(pages)[0];
  return pages[pageId].thumbnail ? pages[pageId].thumbnail.source : null;
}

async function main() {
  const pages = [
    'Claude_(language_model)',
    'Canva',
    'CapCut',
    'Midjourney',
    'Adobe_Inc.',
    'Adobe_Photoshop',
    'Adobe_Illustrator',
    'Adobe_Premiere_Pro',
    'Netflix',
    'Shahid_(streaming_service)',
    'Disney+',
    'OSN',
    'YouTube',
    'Spotify'
  ];
  for (const p of pages) {
    const url = await getWikiImage(p);
    console.log(p, url);
  }
}
main();
