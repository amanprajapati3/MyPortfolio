import ScrollReveal from "../components/ScrollReveal";

const stats = [
  { value: "11+", label: "Projects" },
  { value: "10+", label: "Client Websites" },
  { value: "MERN", label: "Stack" },
  { value: "Shopify", label: "Experience" },
];

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-screen bg-slate-950 text-white flex items-center relative overflow-x-clip overflow-y-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 2xl:w-96 2xl:h-96 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-72 h-72 2xl:w-96 2xl:h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl 2xl:max-w-[96rem] 3xl:max-w-[112rem] pt-28 2xl:pt-36 mx-auto px-4 lg:px-8 2xl:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-12 2xl:gap-20 items-center">
          {/* Left Content — each element reveals one by one */}
          <div>
            <ScrollReveal direction="up" distance={22} duration={950} delay={0}>
              <div className="inline-flex items-center px-4 py-2 border border-green-500/30 rounded-full bg-green-500/10 mb-6">
                <span className="text-green-400 text-sm 2xl:text-base font-medium">
                  Full Stack Developer
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={28} duration={1050} delay={220}>
              <h1 className="text-5xl 2xl:text-6xl 3xl:text-7xl font-bold leading-tight">
                Building
                <span className="text-green-400"> Modern </span>
                Web Applications
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={24} duration={1050} delay={460}>
              <p className="mt-6 text-slate-400 text-base 2xl:text-xl leading-relaxed max-w-2xl 2xl:max-w-3xl">
                I develop responsive, scalable, and user-focused web
                applications using Next.js, React.js, Node.js, Express.js,
                MongoDB, and Shopify. From business websites to
                full-stack e-commerce platforms, I transform ideas
                into production-ready solutions.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={22} duration={950} delay={700}>
              <div className="flex flex-wrap gap-4 mt-8">
                <a
                  href="#projects"
                  className="px-6 py-3 2xl:px-8 2xl:py-4 2xl:text-lg bg-green-500 text-slate-950 font-semibold rounded-lg hover:scale-105 transition-all duration-300"
                >
                  View Projects
                </a>

                <a
                  href="#contact"
                  className="px-6 py-3 2xl:px-8 2xl:py-4 2xl:text-lg border border-slate-700 rounded-lg hover:border-green-400 hover:text-green-400 transition-all duration-300"
                >
                  Hire Me
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Side — Code Card */}
          <ScrollReveal
            direction="left"
            distance={32}
            duration={1150}
            delay={380}
            className="flex justify-center"
          >
            <div className="w-full max-w-md 2xl:max-w-xl 3xl:max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-800">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>

              <div className="p-6 font-mono text-sm 2xl:text-base 3xl:text-lg">
                <p className="text-green-400">const developer = {"{"}</p>
                <p className="ml-4 text-slate-300">name: "Aman Prajapati",</p>
                <p className="ml-4 text-slate-300">role: "Full Stack Developer",</p>
                <p className="ml-4 text-slate-300">
                  stack: ["React", "Next", "Node", "Express", "MongoDB"],
                </p>
                <p className="ml-4 text-slate-300">experience: "Client Projects",</p>
                <p className="ml-4 text-slate-300">status: "Available for Work"</p>
                <p className="text-green-400">{"}"}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Stats — each card/item loads one by one */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {stats.map((stat, index) => (
            <ScrollReveal
              key={stat.label}
              direction="up"
              distance={26}
              duration={950}
              delay={520 + index * 220}
              className="text-center"
            >
              <h3 className="text-3xl 2xl:text-5xl font-bold text-green-400">{stat.value}</h3>
              <p className="text-slate-400 2xl:text-lg mt-1">{stat.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;