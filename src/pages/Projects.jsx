import React, { useRef } from "react";
import ScrollReveal from "../components/ScrollReveal";

const Projects = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const projects = [
    {
      title: "Client E-Commerce Platform",
      category: "MERN Stack",
      description: "Full-stack e-commerce platform with authentication, admin dashboard, product management, order management, and responsive design.",
      image: "/Ecommrce-website.png",
      liveUrl: "https://delhi-shoes-ecommerce.vercel.app/",
      githubUrl: "https://github.com/amanprajapati3/Delhi-Shoes-ecommerce.git",
    },
    {
      title: "Movie Book",
      category: "Full Stack",
      description: "Full-stack Movie plateform where user can see latest movies trailer, info, and also book ticket.",
      image: "/Movie-book.png",
      liveUrl: "https://movie-book-eta.vercel.app/",
      githubUrl: "https://github.com/amanprajapati3/MovieBook.git",
    },
    {
      title: "News Hub",
      category: "Frontend Project",
      description: "This is News Hub website where You can read latest news all around the world and economy with different categories.",
      image: "/NewsHub.png",
      liveUrl: "https://news-hub-swart-three.vercel.app/",
      githubUrl: "https://github.com/amanprajapati3/NewsHub.git",
    },
    {
      title: "Apex Consultancy",
      category: "Client Project",
      description: "Professional consultancy website focused on business growth, services, and lead generation.",
      image: "/consultancy.png",
      liveUrl: "https://consultancy-website-nu.vercel.app/",
      githubUrl: "https://github.com/amanprajapati3/Consultancy-Website",
    },
    {
      title: "Hotel Management Website",
      category: "Frontend Project",
      description: "Modern hotel website with room showcase, booking interface, and responsive design.",
      image: "/Hotel-management.png",
      liveUrl: "https://my-hotel-management-seven.vercel.app/",
      githubUrl: "https://github.com/amanprajapati3/HotelManagement",
    },
    {
      title: "Aquafix",
      category: "Full Stack",
      description: "Modern water purification and industrial solutions website with product showcases and responsive design.",
      image: "/aquafix.png",
      liveUrl: "https://aquafix-industry.vercel.app/",
      githubUrl: "https://github.com/amanprajapati3/Aquafix-Industry.git",
    },
    {
      title: "PawFect",
      category: "Full Stack",
      description: "Modern pet care website featuring veterinary services, team profiles, and pet-focused solutions.",
      image: "/pawfect.png",
      liveUrl: "https://pawfect-three.vercel.app/",
      githubUrl: "https://github.com/amanprajapati3/Pawfect.git",
    },
    {
      title: "Travelix",
      category: "Full Stack",
      description: "Modern travel website with destination discovery, tour packages, and engaging travel experiences.",
      image: "/travel.png",
      liveUrl: "https://travelix-opal.vercel.app/",
      githubUrl: "https://github.com/amanprajapati3/travelix.git",
    },
    {
      title: "Helping Hearts",
      category: "Full Stack",
      description: "Modern NGO website focused on social initiatives, community support, and meaningful impact.",
      image: "/ngo1.png",
      liveUrl: "https://ngo-ten-steel.vercel.app/",
      githubUrl: "https://github.com/amanprajapati3/NGO.git",
    },
    {
      title: "Ngo Website",
      category: "Full Stack",
      description: "Responsive NGO website designed to showcase social causes, initiatives, and community programs.",
      image: "/ngo2.png",
      liveUrl: "https://ngo5.vercel.app/",
      githubUrl: "https://github.com/amanprajapati3/ngo5.git",
    },
    {
      title: "Ngo2 Website",
      category: "Full Stack",
      description: "Modern nonprofit website featuring social initiatives, community engagement, and responsive layouts.",
      image: "/ngo3.png",
      liveUrl: "https://ngo-2-two.vercel.app/",
      githubUrl: "https://github.com/amanprajapati3/NGO2.git",
    },
  ];

  return (
    <section className="bg-slate-950 text-white py-10 2xl:py-20 3xl:py-24 overflow-hidden">
      <div className="max-w-7xl 2xl:max-w-[96rem] 3xl:max-w-[112rem] mx-auto px-6 lg:px-8 2xl:px-12">
        <div className="text-center mb-16 2xl:mb-20 relative">
          <p className="text-green-400 uppercase tracking-widest font-semibold 2xl:text-lg">
            My Work
          </p>

          <h2 className="text-4xl md:text-5xl 2xl:text-6xl 3xl:text-7xl font-bold mt-4">
            Featured Projects
          </h2>

          <p className="text-slate-400 mt-5 max-w-3xl 2xl:max-w-4xl 2xl:text-xl mx-auto">
            A collection of full-stack applications, client projects, and modern web experiences built using MERN Stack, Shopify, and frontend technologies.
          </p>

          <div className="hidden md:flex absolute right-0 bottom-0 gap-3">
            <button
              onClick={() => scroll("left")}
              className="p-3 2xl:p-4 rounded-full bg-slate-900 border border-slate-800 text-green-400 hover:bg-slate-800 hover:border-green-400 transition-all duration-300 shadow-lg"
              aria-label="Scroll Left"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 2xl:h-7 2xl:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-3 2xl:p-4 rounded-full bg-slate-900 border border-slate-800 text-green-400 hover:bg-slate-800 hover:border-green-400 transition-all duration-300 shadow-lg"
              aria-label="Scroll Right"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 2xl:h-7 2xl:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <ScrollReveal direction="bottom">
          <div
            ref={scrollRef}
            className="flex gap-8 2xl:gap-10 overflow-x-auto pb-6 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {projects.map((project, index) => (
              <div
                key={index}
                className="min-w-[350px] md:min-w-[420px] 2xl:min-w-[500px] 3xl:min-w-[560px] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden snap-start transition-all duration-300 hover:border-green-400 hover:-translate-y-2 hover:shadow-xl hover:shadow-green-500/10 flex flex-col justify-between"
              >
                <div>
                  <div className="bg-slate-800 flex items-center justify-center border-b border-slate-700 h-56 2xl:h-72 3xl:h-80 overflow-hidden">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                  </div>

                  <div className="p-6 2xl:p-8">
                    <span className="text-green-400 text-sm 2xl:text-base font-medium">
                      {project.category}
                    </span>

                    <h3 className="text-2xl 2xl:text-3xl font-bold mt-2">
                      {project.title}
                    </h3>

                    <p className="text-slate-400 mt-4 leading-relaxed 2xl:text-lg">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 2xl:p-8 pt-0 flex gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 2xl:px-6 2xl:py-3 2xl:text-lg bg-green-500 text-slate-950 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                  >
                    Live Demo
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 2xl:px-6 2xl:py-3 2xl:text-lg border border-slate-700 rounded-lg hover:border-green-400 hover:text-green-400 transition-all duration-300"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal direction="left">
          <div className="text-center mt-8 md:hidden">
            <p className="text-slate-500 text-sm">
              Swipe horizontally to explore more projects →
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Projects;
