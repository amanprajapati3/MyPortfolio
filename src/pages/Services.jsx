import { useRef, useState, useEffect, useCallback } from "react";
import { Code2, ShoppingCart, Store, Layout, Database, Search } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";

const services = [
  {
    title: "Full Stack Development",
    icon: <Code2 size={40} />,
    description: "Building scalable web applications using React.js, Node.js, Express.js, and MongoDB with modern architecture and best practices.",
  },
  {
    title: "E-Commerce Development",
    icon: <ShoppingCart size={40} />,
    description: "Developing feature-rich online stores with authentication, product management, cart systems, and order processing.",
  },
  {
    title: "Shopify Development",
    icon: <Store size={40} />,
    description: "Custom Shopify theme development, Liquid customization, section building, store optimization, and feature implementation.",
  },
  {
    title: "Frontend Development",
    icon: <Layout size={40} />,
    description: "Creating responsive, interactive, and user-friendly interfaces using React.js, Tailwind CSS, and modern UI techniques.",
  },
  {
    title: "API Integration",
    icon: <Database size={40} />,
    description: "Integrating third-party APIs, payment gateways, authentication systems, analytics tools, and backend services.",
  },
  {
    title: "SEO & Performance",
    icon: <Search size={40} />,
    description: "On-page SEO optimization, Google Search Console setup, Google Tag Manager integration, and website performance improvements.",
  },
];

const Services = () => {
  const sliderRef = useRef(null);
  const slideRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveDot = useCallback(() => {
    const container = sliderRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.left + containerRect.width / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;
      const slideRect = slide.getBoundingClientRect();
      const slideCenter = slideRect.left + slideRect.width / 2;
      const distance = Math.abs(containerCenter - slideCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  }, []);

  useEffect(() => {
    const container = sliderRef.current;
    if (!container) return;

    let rafId = null;
    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveDot);
    };

    updateActiveDot();
    container.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      container.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [updateActiveDot]);

  const scrollToService = (index) => {
    const slide = slideRefs.current[index];
    if (slide) {
      slide.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      setActiveIndex(index);
    }
  };

  return (
    <section id="services" className="bg-slate-950 text-white py-10 2xl:py-20 3xl:py-24 overflow-x-clip">
      <div className="max-w-7xl 2xl:max-w-[96rem] 3xl:max-w-[112rem] mx-auto px-6 lg:px-8 2xl:px-12">
        <div className="text-center mb-16 2xl:mb-20">
          <ScrollReveal direction="up" distance={20} duration={950} delay={0}>
            <p className="text-green-400 uppercase tracking-widest font-semibold 2xl:text-lg">Services</p>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={26} duration={1050} delay={220}>
            <h2 className="text-4xl md:text-5xl 2xl:text-6xl 3xl:text-7xl font-bold mt-4">What I Can Build For You</h2>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={22} duration={1000} delay={440}>
            <p className="text-slate-400 mt-5 max-w-3xl 2xl:max-w-4xl 2xl:text-xl mx-auto">
              From full-stack web applications to Shopify stores and performance optimization, I help businesses create modern, scalable, and user-focused digital experiences.
            </p>
          </ScrollReveal>
        </div>

        <div className="sm:hidden">
          <div
            ref={sliderRef}
            className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {services.map((service, index) => (
              <div
                key={service.title}
                ref={(el) => {
                  slideRefs.current[index] = el;
                }}
                className="min-w-[300px]"
              >
                <ScrollReveal direction="up" distance={26} duration={1000} delay={120 + index * 140} className="h-full">
                  <div className="group h-full bg-slate-900 border border-slate-800 rounded-2xl p-7 transition-all duration-300 hover:border-green-400 hover:-translate-y-2 hover:shadow-xl hover:shadow-green-500/10">
                    <div className="text-green-400 mb-6 transition-all duration-300 group-hover:scale-110">{service.icon}</div>
                    <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{service.description}</p>
                  </div>
                </ScrollReveal>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2.5 mt-4" role="tablist" aria-label="Services slides">
            {services.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={service.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to ${service.title}`}
                  onClick={() => scrollToService(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${isActive ? "w-7 bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.75)]" : "w-2.5 bg-slate-700 hover:bg-slate-500"}`}
                />
              );
            })}
          </div>
        </div>

        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-8 2xl:gap-10">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} direction="up" distance={26} duration={1000} delay={140 + index * 170} className="h-full">
              <div className="group h-full bg-slate-900 border border-slate-800 rounded-2xl p-8 2xl:p-10 transition-all duration-300 hover:border-green-400 hover:-translate-y-2 hover:shadow-xl hover:shadow-green-500/10">
                <div className="text-green-400 mb-6 transition-all duration-300 group-hover:scale-110">{service.icon}</div>
                <h3 className="text-2xl 2xl:text-3xl font-semibold mb-4">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed 2xl:text-lg">{service.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-20 2xl:mt-28">
          <ScrollReveal direction="up" distance={28} duration={1050} delay={0}>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 2xl:p-14 text-center">
              <ScrollReveal direction="up" distance={20} duration={950} delay={200}>
                <h3 className="text-3xl 2xl:text-5xl font-bold">Have a Project in Mind?</h3>
              </ScrollReveal>

              <ScrollReveal direction="up" distance={20} duration={1000} delay={420}>
                <p className="text-slate-400 mt-4 max-w-2xl 2xl:max-w-3xl 2xl:text-xl mx-auto">
                  Whether you need a MERN stack application, Shopify store customization, or a modern business website, I&apos;m ready to help bring your ideas to life.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" distance={18} duration={950} delay={640}>
                <a href="#contact" className="inline-block mt-8 px-8 py-3 2xl:px-10 2xl:py-4 2xl:text-lg bg-green-500 text-slate-950 font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/30">
                  Let&apos;s Work Together
                </a>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Services;
