// shared data + page chrome for the "Things I love" variations
window.LOVES = [
  { key: 'music', label: 'Music', verb: 'I listen to', color: 'var(--lime)', items: [
    ['flume', 'Flume', 'Artist'], ['droeloe', 'Droeloe', 'Artist'], ['roy-knox', 'Roy Knox', 'Artist'],
    ['romanceplanet', 'RomancePlanet', 'Artist'], ['ncs', 'NCS', 'Label']] },
  { key: 'games', label: 'Games', verb: 'I play', color: 'var(--pink)', items: [
    ['inside', 'Inside', 'Game'], ['teardown', 'Teardown', 'Game'], ['ultimate-chicken-horse', 'Ultimate Chicken Horse', 'Game'],
    ['tricky-towers', 'Tricky Towers', 'Game'], ['witch-it', 'Witch It', 'Game']] },
  { key: 'shows', label: 'Shows and movies', verb: 'I watch', color: 'var(--violet)', items: [
    ['adventure-time', 'Adventure Time', 'Show'], ['rick-and-morty', 'Rick and Morty', 'Show'], ['black-mirror', 'Black Mirror', 'Show'],
    ['arcane', 'Arcane', 'Show'], ['ready-player-one', 'Ready Player One', 'Movie']] },
].map(g => ({ ...g, items: g.items.map(([f, n, t]) => ({ f, n, t, src: `/planets/${f}.jpg` })) }));

const NAMES = location.pathname.includes('/spines/') ? ['Full bleed', 'Switcher', 'Shutter', 'On scroll', 'Bands', 'Mix'] : ['Sentence', 'Spines', 'Decks', 'Name wall', 'Stickers'];
const cur = +location.pathname.match(/(\d)\.html$/)[1];
const nav = document.createElement('nav');
nav.className = 'vnav';
nav.innerHTML = NAMES.map((n, i) => `<a href="${i + 1}.html"${i + 1 === cur ? ' class="on"' : ''}>${i + 1 === cur ? `${i + 1} ${n}` : i + 1}</a>`).join('');
document.body.appendChild(nav);
