import ScrollReveal from "../components/ScrollReveal";

const About = () => {
  return (
    <section className="bg-slate-950 text-white pt-16 pb-10 2xl:pt-24 2xl:pb-16 3xl:pt-32 3xl:pb-20">
      <div className="max-w-7xl 2xl:max-w-[96rem] 3xl:max-w-[112rem] mx-auto px-6 lg:px-8 2xl:px-12">
        <div className="text-center mb-16 2xl:mb-20">
          <p className="text-green-400 font-semibold tracking-widest uppercase 2xl:text-lg">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl 2xl:text-6xl 3xl:text-7xl font-bold mt-4">
            Passionate About Building
            <span className="text-green-400"> Modern Web Experiences</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 2xl:gap-20 items-center">
          <ScrollReveal direction="left">
            <div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 2xl:p-10 3xl:p-12">
                <h3 className="text-2xl 2xl:text-3xl font-bold mb-6 text-green-400">
                  Who I Am
                </h3>

                <p className="text-slate-300 leading-relaxed mb-4 2xl:text-lg 3xl:text-xl">
                  Hi, I'm <span className="text-white font-semibold">Aman Prajapati</span>,
                  a Full Stack Developer specializing in the MERN stack and Shopify
                  development.
                </p>

                <p className="text-slate-300 leading-relaxed mb-4 2xl:text-lg 3xl:text-xl">
                  I have completed my Bachelor of Computer Applications (BCA)
                  and enjoy creating modern, responsive, and scalable web
                  applications that deliver real business value.
                </p>

                <p className="text-slate-300 leading-relaxed 2xl:text-lg 3xl:text-xl">
                  My experience includes developing full-stack e-commerce
                  platforms, blogging systems, business websites, Shopify store
                  customizations, and client projects using modern web
                  technologies.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="grid sm:grid-cols-2 gap-6 2xl:gap-8">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 2xl:p-8">
                <h4 className="text-green-400 font-semibold mb-2 2xl:text-lg">
                  Education
                </h4>
                <p className="text-white font-medium 2xl:text-lg">
                  Bachelor of Computer Applications
                </p>
                <p className="text-slate-400 mt-2 2xl:text-base">BCA Graduate</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 2xl:p-8">
                <h4 className="text-green-400 font-semibold mb-2 2xl:text-lg">
                  Experience
                </h4>
                <p className="text-white font-medium 2xl:text-lg">
                  Full Stack Development
                </p>
                <p className="text-slate-400 mt-2 2xl:text-base">
                  MERN & Client Projects
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 2xl:p-8">
                <h4 className="text-green-400 font-semibold mb-2 2xl:text-lg">
                  Specialization
                </h4>
                <p className="text-white font-medium 2xl:text-lg">
                  MERN Stack Development
                </p>
                <p className="text-slate-400 mt-2 2xl:text-base">
                  React, Node, Express, MongoDB
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 2xl:p-8">
                <h4 className="text-green-400 font-semibold mb-2 2xl:text-lg">
                  Additional Skills
                </h4>
                <p className="text-white font-medium 2xl:text-lg">
                  Shopify Development
                </p>
                <p className="text-slate-400 mt-2 2xl:text-base">
                  Liquid, Theme Customization
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal direction="bottom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 2xl:gap-10 mt-16 2xl:mt-24">
            <div className="text-center">
              <h3 className="text-3xl 2xl:text-5xl font-bold text-green-400">MERN</h3>
              <p className="text-slate-400 2xl:text-lg mt-1">Stack</p>
            </div>

            <div className="text-center">
              <h3 className="text-3xl 2xl:text-5xl font-bold text-green-400">Shopify</h3>
              <p className="text-slate-400 2xl:text-lg mt-1">Developer</p>
            </div>

            <div className="text-center">
              <h3 className="text-3xl 2xl:text-5xl font-bold text-green-400">BCA</h3>
              <p className="text-slate-400 2xl:text-lg mt-1">Graduate</p>
            </div>

            <div className="text-center">
              <h3 className="text-3xl 2xl:text-5xl font-bold text-green-400">Full Stack</h3>
              <p className="text-slate-400 2xl:text-lg mt-1">Developer</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default About;
