const LINKS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/ilia-choumitzky/" },
  { name: "GitHub", href: "https://github.com/WoZe-Dev" },
  { name: "CV", href: "/cv.pdf" },
];

export default function Footer() {
  return (
    <footer className="bg-white px-5 pb-10 pt-8 text-center dark:bg-black">
      <ul className="flex justify-center gap-6 text-sm">
        {LINKS.map(({ name, href }) => (
          <li key={href}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2.5 text-neutral-600 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
        © {new Date().getFullYear()} Ilia Choumitzky
      </p>
    </footer>
  );
}
