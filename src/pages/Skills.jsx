import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaPython,
  FaCode,
} from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";
import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostman,
} from "react-icons/si";
import ScrollReveal from "../components/ScrollReveal";

const skills = [
  {
    category: "Frontend",
    items: [
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "React.js", icon: <FaReact /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "REST APIs", icon: <FaNodeJs /> },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "MySQL", icon: <SiMysql /> },
    ],
  },
  {
    category: "Programming Languages",
    items: [
      { name: "Python", icon: <FaPython /> },
      { name: "C", icon: <FaCode /> },
      { name: "C++", icon: <FaCode /> },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Postman", icon: <SiPostman /> },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-slate-950 text-white py-10 2xl:py-20 3xl:py-24 overflow-x-clip"
    >
      <div className="max-w-7xl 2xl:max-w-[96rem] 3xl:max-w-[112rem] mx-auto px-6 lg:px-8 2xl:px-12">
        <div className="text-center mb-16 2xl:mb-20">
          <ScrollReveal direction="up" distance={20} duration={950} delay={0}>
            <p className="text-green-400 uppercase tracking-widest font-semibold 2xl:text-lg">
              Technical Skills
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={26} duration={1050} delay={220}>
            <h2 className="text-4xl md:text-5xl 2xl:text-6xl 3xl:text-7xl font-bold mt-4">
              Technologies I Work With
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={22} duration={1000} delay={440}>
            <p className="text-slate-400 mt-5 max-w-3xl 2xl:max-w-4xl 2xl:text-xl mx-auto">
              A collection of technologies and tools I use to build modern,
              scalable, and high-performance web applications.
            </p>
          </ScrollReveal>
        </div>

        <div className="space-y-12 2xl:space-y-16">
          {skills.map((group) => (
            <div key={group.category}>
              <ScrollReveal
                direction="left"
                distance={24}
                duration={950}
                delay={0}
              >
                <h3 className="text-2xl 2xl:text-3xl font-semibold text-green-400 mb-6 2xl:mb-8">
                  {group.category}
                </h3>
              </ScrollReveal>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 2xl:gap-6 gap-5">
                {group.items.map((skill, skillIndex) => (
                  <ScrollReveal
                    key={skill.name}
                    direction="up"
                    distance={24}
                    duration={950}
                    delay={160 + skillIndex * 140}
                    className="h-full"
                  >
                    <div className="group h-full bg-slate-900 border border-slate-800 rounded-xl p-6 2xl:p-8 flex flex-col items-center justify-center gap-3 2xl:gap-4 transition-all duration-300 hover:border-green-400 hover:-translate-y-2 hover:shadow-lg hover:shadow-green-500/20">
                      <div className="text-4xl 2xl:text-5xl text-green-400 transition-all duration-300 group-hover:scale-125 group-hover:rotate-6">
                        {skill.icon}
                      </div>

                      <p className="text-slate-300 font-medium text-center 2xl:text-lg">
                        {skill.name}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
