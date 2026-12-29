// English text of the four home-page article teasers (BRIEF §5.5), keyed by article slug.
// The full articles are translated in the articles phase; until then these are teasers only.
export const HOME_ARTICLES_EN: Record<string, { title: string; excerpt: string }> = {
  'epimedium-icariin': {
    title: 'Epimedium (Icariin)',
    excerpt: 'What double-blind clinical studies examined on epimedium extract in postmenopausal women, and what they reported about bone health.',
  },
  'selenium-selenomethionine': {
    title: 'Selenium',
    excerpt: 'The trace mineral at the heart of the body’s antioxidant system – what studies have measured on selenomethionine, its organic form.',
  },
  elderberry: {
    title: 'Black Elderberry',
    excerpt: 'Dark elderberry fruits and the studies that examined them around long flights and the winter season – and what they reported.',
  },
  'olive-polyphenols': {
    title: 'Olive Polyphenols',
    excerpt: 'Hydroxytyrosol and oleuropein are the compounds that made the olive one of the most researched plants in nutrition – get to know them.',
  },
}
