import { getLinks } from '../data/links'

function NavMenu({ isOpen }: { isOpen: boolean }) {
    return (
        <nav
            id="huvudmeny"
            className={`${isOpen ? 'block' : 'hidden'} w-full md:block md:w-auto text-white`}
        >
            <ul className="flex flex-col gap-2 mt-3 rounded-lg bg-gray-900 p-4 md:flex-row md:gap-2 md:mt-0 md:bg-transparent md:p-0">
                {getLinks().map((link) => (
                    <li key={link.href}>
                        <a
                            href={link.href}
                            className="block px-3 py-1 rounded-lg hover:bg-gray-800 active:bg-gray-800"
                        >
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

    export default NavMenu; 