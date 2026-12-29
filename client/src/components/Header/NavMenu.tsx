import { NavLink } from "react-router";
import { getLinks } from "../../data/links";

function NavMenu({ isOpen }: { isOpen: boolean }) {
  return (
    <nav
      id="huvudmeny"
      className={`${isOpen ? "block" : "hidden"} w-full text-white sm:block sm:w-auto`}
    >
      <ul className="mt-3 flex flex-col gap-2 rounded-lg bg-gray-900 p-4 sm:mt-0 sm:flex-row sm:gap-2 sm:bg-transparent sm:p-0">
        {getLinks().map((link) => (
          <li key={link.href}>
            <NavLink
              to={link.href}
              end
              className={({ isActive }) =>
                `block rounded-lg px-3 py-1 hover:bg-gray-800 ${isActive ? "bg-gray-800" : ""}`
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavMenu;

