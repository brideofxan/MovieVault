function getLinks() {
  return links
}

const links = [
  { href: '/', label: 'Alla' },
  { href: '/films', label: 'Filmer' },
  { href: '/series', label: 'Serier' },
  { href: '/kids', label: 'Barn' },
  { href: '/news', label: 'Nytt' },
  { href: '/coming-soon', label: 'Kommer Snart' },
]

export { getLinks }