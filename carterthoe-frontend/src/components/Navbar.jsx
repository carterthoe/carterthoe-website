import { NavLink } from 'react-router-dom';

export function Navbar() {
  return (
    <header className="bg-brand-green">
      <nav className="flex justify-between items-center">
        {/* Logo */}
        <div className="">
          <NavLink to="/" end className="font-sekuya text-white hover:text-brand-beige">
            Carter Thoe
          </NavLink>
        </div>
        {/* Navigation Buttons */}
        <div className="md:static absolute bg-brand-green md:w-[80vw] md:min-h-fitmin-h-[60vh] top-[-100%] left-0 top-[9%] w-full flex items-center px-5">
          <ul className="flex md:flex-row flex-col md:items-center md:gap-[4vw] gap-8">
            <li>
              <NavLink to="/" end className="text-sm/6 font-red-hat-mono text-white hover:text-brand-beige">Home</NavLink>
            </li>
            <li>
              <NavLink to="/" end className="text-sm/6 font-red-hat-mono text-white hover:text-brand-beige">Computer Science</NavLink>
            </li>
            <li>
              <NavLink to="/" end className="text-sm/6 font-red-hat-mono text-white hover:text-brand-beige">Marketing</NavLink>
            </li>
          </ul>
        </div>
        {/* Contact */}
        <div className="">
          <a href="#" className="text-sm/6 font-red-hat-mono text-white">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}