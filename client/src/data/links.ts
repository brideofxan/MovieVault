function getLinks() {
  return links;
}

// TODO: Ändra placeholder länk till riktig länk, vi har inte bestämt vad sidan ska heta ännu
const links = [
  { href: "/all", label: "Alla" },
  { href: "/movies", label: "Filmer" },
  { href: "/shows", label: "Serier" },
  { href: "/kid", label: "Barn" },
  { href: "/news", label: "Nytt" },
  { href: "/coming-soon", label: "Kommer Snart" },
];

export { getLinks };
