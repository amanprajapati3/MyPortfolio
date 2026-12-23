import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";

const contactCards = [
  {
    title: "Email",
    value: "amanprajapati9871@gmail.com",
    icon: Mail,
  },
  {
    title: "Phone",
    value: "+91 7217814501",
    icon: Phone,
  },
  {
    title: "Location",
    value: "Haryana, India",
    icon: MapPin,
  },
];

const availableFor = [
  "Full Stack MERN Development",
  "Shopify Development",
  "E-Commerce Websites",
  "Business Websites",
  "Website Optimization & SEO",
];

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mvzyeqdr";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus({ type: "success", message: "Message sent successfully. I'll get back to you soon." });
        form.reset();
      } else {
        const data = await response.json().catch(() => null);
        const errorMessage =
          data?.errors?.map((err) => err.message).join(", ") || "Something went wrong. Please try again.";
        setStatus({ type: "error", message: errorMessage });
      }
    } catch {
      setStatus({ type: "error", message: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-slate-950 text-white py-24 2xl:py-32 3xl:py-36 overflow-x-clip">
      <div className="max-w-7xl 2xl:max-w-[96rem] 3xl:max-w-[112rem] mx-auto px-6 lg:px-8 2xl:px-12">
        <div className="text-center mb-16 2xl:mb-20">
          <ScrollReveal direction="up" distance={20} duration={950} delay={0}>
            <p className="text-green-400 uppercase tracking-widest font-semibold 2xl:text-lg">Contact</p>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={26} duration={1050} delay={220}>
            <h2 className="text-4xl md:text-5xl 2xl:text-6xl 3xl:text-7xl font-bold mt-4">Let&apos;s Build Something Amazing</h2>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={22} duration={1000} delay={440}>
            <p className="text-slate-400 mt-5 max-w-3xl 2xl:max-w-4xl 2xl:text-xl mx-auto">
              Have a project idea, freelance opportunity, or business inquiry? Feel free to reach out and I&apos;ll get back to you as soon as possible.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 2xl:gap-16">
          <div className="space-y-6 2xl:space-y-8">
            {contactCards.map((item, index) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} direction="left" distance={28} duration={1000} delay={120 + index * 180}>
                  <div className="group bg-slate-900 border border-slate-800 rounded-2xl p-6 2xl:p-8 transition-all duration-300 hover:border-green-400/70 hover:-translate-y-1 hover:shadow-lg hover:shadow-green-500/10">
                    <div className="flex items-center gap-4 2xl:gap-6">
                      <Icon className="text-green-400 transition-transform duration-300 group-hover:scale-110" size={24} />
                      <div>
                        <h3 className="font-semibold 2xl:text-xl">{item.title}</h3>
                        <p className="text-slate-400 2xl:text-lg">{item.value}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}

            <ScrollReveal direction="left" distance={28} duration={1050} delay={660}>
              <div className="bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-500/20 rounded-2xl p-6 2xl:p-8">
                <h3 className="text-xl 2xl:text-2xl font-bold mb-3">Available For</h3>

                <ul className="space-y-2 text-slate-300 2xl:text-lg">
                  {availableFor.map((service) => (
                    <li key={service}>• {service}</li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="right" distance={30} duration={1050} delay={220}>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 2xl:p-10">
              <form onSubmit={handleSubmit} className="space-y-5 2xl:space-y-6">
                <ScrollReveal direction="up" distance={18} duration={900} delay={340}>
                  <div>
                    <label className="block mb-2 text-slate-300 2xl:text-lg">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-4 py-3 2xl:px-5 2xl:py-4 2xl:text-lg bg-slate-950 border border-slate-700 rounded-lg focus:outline-none focus:border-green-400"
                      placeholder="Enter your name"
                    />
                  </div>
                </ScrollReveal>

                <ScrollReveal direction="up" distance={18} duration={900} delay={480}>
                  <div>
                    <label className="block mb-2 text-slate-300 2xl:text-lg">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 2xl:px-5 2xl:py-4 2xl:text-lg bg-slate-950 border border-slate-700 rounded-lg focus:outline-none focus:border-green-400"
                      placeholder="Enter your email"
                    />
                  </div>
                </ScrollReveal>

                <ScrollReveal direction="up" distance={18} duration={900} delay={620}>
                  <div>
                    <label className="block mb-2 text-slate-300 2xl:text-lg">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      className="w-full px-4 py-3 2xl:px-5 2xl:py-4 2xl:text-lg bg-slate-950 border border-slate-700 rounded-lg focus:outline-none focus:border-green-400"
                      placeholder="Project discussion"
                    />
                  </div>
                </ScrollReveal>

                <ScrollReveal direction="up" distance={18} duration={900} delay={760}>
                  <div>
                    <label className="block mb-2 text-slate-300 2xl:text-lg">Message</label>
                    <textarea
                      rows="6"
                      name="message"
                      required
                      className="w-full px-4 py-3 2xl:px-5 2xl:py-4 2xl:text-lg bg-slate-950 border border-slate-700 rounded-lg focus:outline-none focus:border-green-400 resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>
                </ScrollReveal>

                <ScrollReveal direction="up" distance={18} duration={950} delay={900}>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 2xl:px-8 2xl:py-4 2xl:text-lg bg-green-500 text-slate-950 font-semibold rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-green-500/30 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    <Send size={18} />
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </ScrollReveal>

                {status.message && (
                  <p
                    className={`text-sm 2xl:text-base text-center ${
                      status.type === "success" ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {status.message}
                  </p>
                )}
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
