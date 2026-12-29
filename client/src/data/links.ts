function getLinks() {
  return links;
}

const links = [
  // { href: '/', label: 'Alla' },
  { href: "/movies", label: "Filmer" },
  { href: "/shows", label: "Serier" },
  { href: "/kid", label: "Barn" },
  { href: "/news", label: "Nytt" },
  { href: "/coming-soon", label: "Kommer Snart" },
];

export { getLinks };

