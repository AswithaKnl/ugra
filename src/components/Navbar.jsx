// components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/loogo.svg";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About Us", id: "aboutus" },
    { name: "Services", id: "services" },
    { name: "Industries", id: "industries" },
    { name: "Outsourcing", id: "outsourcing" },
    { name: "Career", id: "career" },
    { name: "Contact Us", id: "contact" },
  ];

  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      setScrolled(window.scrollY > 20);

      if (isHomePage) {
        for (let i = navItems.length - 1; i >= 0; i--) {
          const section = document.getElementById(navItems[i].id);
          if (section && section.offsetTop <= scrollPosition) {
            setActiveSection(navItems[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  const handleNavClick = (id) => {
    if (isHomePage) {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        navigate(id === "home" ? "/" : `/${id}`);
      }
    } else {
      navigate(id === "home" ? "/" : `/${id}`);
    }

    setIsOpen(false);
  };

  return (
    <>
      <div
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 p-4 ${
          scrolled ? "bg-[#ebeeee]" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto flex justify-between items-center bg-[#ebeeee] p-4 rounded-lg">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/">
              <img src={logo} alt="Logo" className="h-10 w-auto" loading="lazy" />
            </Link>
          </div>

          {/* Desktop nav */}
          <ul className="hidden md:flex space-x-10 text-[16px] font-medium text-[#222222]">
            {navItems.map((item) => (
              <li key={item.id}>
                {isHomePage ? (
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`transition ${
                      activeSection === item.id ? "text-[#043c3f] font-bold" : ""
                    }`}
                  >
                    {item.name}
                  </button>
                ) : (
                  <Link
                    to={item.id === "home" ? "/" : `/${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`transition ${
                      (item.id === "home" && location.pathname === "/") ||
                      location.pathname === `/${item.id}`
                        ? "text-[#043c3f] font-bold"
                        : ""
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* CTA Button - Desktop */}
          <div className="hidden md:flex">
            <Link
              to="/contact"
              className="hover:bg-[#043c3f] border border-[#c1d3cf] text-[#043c3f] hover:text-white font-semibold text-sm px-6 py-2 rounded transition text-[16px]"
            >
              Get in Touch
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden" onClick={() => setIsOpen(true)}>
            <svg
              className="w-6 h-6 text-[#222222]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40">
          <div className="fixed top-0 left-0 w-64 h-full bg-[#ebeeee] shadow-lg p-6 flex flex-col gap-4">
            <button onClick={() => setIsOpen(false)} className="self-start mb-4">
              <svg
                className="w-6 h-6 text-[#222222]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <ul className="flex flex-col space-y-4 text-[16px] font-medium text-[#222222]">
              {navItems.map((item) => (
                <li key={item.id}>
                  {isHomePage ? (
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className={`transition ${
                        activeSection === item.id ? "text-[#043c3f] font-bold" : ""
                      }`}
                    >
                      {item.name}
                    </button>
                  ) : (
                    <Link
                      to={item.id === "home" ? "/" : `/${item.id}`}
                      onClick={() => handleNavClick(item.id)}
                      className={`transition ${
                        (item.id === "home" && location.pathname === "/") ||
                        location.pathname === `/${item.id}`
                          ? "text-[#043c3f] font-bold"
                          : ""
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            {/* CTA Button - Mobile */}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-6 inline-block text-center hover:bg-[#043c3f] border border-[#c1d3cf] text-[#043c3f] hover:text-white font-semibold text-sm px-6 py-2 rounded transition text-[16px]"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
