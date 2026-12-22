function getLinks() {
  return links
}

const links = [
  { href: '/', label: 'Alla' },
  { href: '/movie', label: 'Film' },
  { href: '/show', label: 'Serie' },
  { href: '/kid', label: 'Barn' },
  { href: '/news', label: 'Nytt' },
  { href: '/coming-soon', label: 'Kommer Snart' },
]

export { getLinks }