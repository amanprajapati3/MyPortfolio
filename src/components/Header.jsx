import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const progressBarRef = useRef(null);
  const rafIdRef = useRef(null);
  const currentProgressRef = useRef(0);

  useEffect(() => {
    const updateFrame = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 20);

      const documentHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const targetProgress =
        documentHeight > 0 ? Math.min(Math.max(scrollTop / documentHeight, 0), 1) : 0;

      // Exponential smoothing (lerp) so momentum/touch scrolls glide instead of snapping
      currentProgressRef.current +=
        (targetProgress - currentProgressRef.current) * 0.22;

      if (Math.abs(targetProgress - currentProgressRef.current) < 0.0005) {
        currentProgressRef.current = targetProgress;
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${currentProgressRef.current})`;
      }

      // Detect active section on scroll
      const scrollPosition = scrollTop + 120;
      for (const link of navLinks) {
        const sectionId = link.href.slice(1);
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection((prev) => (prev === sectionId ? prev : sectionId));
            break;
          }
        }
      }

      if (currentProgressRef.current !== targetProgress) {
        rafIdRef.current = requestAnimationFrame(updateFrame);
      } else {
        rafIdRef.current = null;
      }
    };

    const handleScroll = () => {
      if (!rafIdRef.current) {
        rafIdRef.current = requestAnimationFrame(updateFrame);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    rafIdRef.current = requestAnimationFrame(updateFrame);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  const handleLinkClick = (href, closeMobile = false) => {
    setActiveSection(href.slice(1));
    if (closeMobile) setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/95 backdrop-blur-md shadow-lg shadow-green-500/10 py-3"
          : "bg-slate-950/80 backdrop-blur-sm py-5"
      }`}
    >
      <div className="max-w-7xl 2xl:max-w-[96rem] 3xl:max-w-[112rem] mx-auto px-5 lg:px-8 2xl:px-12">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={() => handleLinkClick("#hero", true)}
            className="text-2xl md:text-3xl 2xl:text-4xl font-bold text-white"
          >
            Aman
            <span className="text-green-400">.dev</span>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8 2xl:gap-12">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={`relative font-medium 2xl:text-lg transition-all duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-green-400 after:transition-all after:duration-300 ${
                    isActive
                      ? "text-green-400 after:w-full"
                      : "text-slate-300 hover:text-green-400 after:w-0 hover:after:w-full"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={() => handleLinkClick("#contact")}
              className="px-5 py-2.5 2xl:px-7 2xl:py-3 2xl:text-lg rounded-lg bg-green-500 text-slate-950 font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/40"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-96 pt-5" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-3 pb-5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href, true)}
                  className={`px-3 py-2 rounded-lg font-medium transition-all duration-300 border-l-2 ${
                    isActive
                      ? "text-green-400 bg-green-500/10 border-green-400"
                      : "text-slate-300 border-transparent hover:text-green-400 hover:bg-slate-900/60"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}

            <a
              href="#contact"
              onClick={() => handleLinkClick("#contact", true)}
              className="w-fit mt-2 px-5 py-2.5 rounded-lg bg-green-500 text-slate-950 font-semibold"
            >
              Hire Me
            </a>
          </div>
        </div>
      </div>

      {/* Smooth GPU Scroll Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-slate-800 overflow-hidden">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left will-change-transform bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </header>
  );
};

export default Header;