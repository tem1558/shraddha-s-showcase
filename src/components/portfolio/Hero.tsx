
import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import { Linkedin, Github, Mail, GraduationCap } from "lucide-react";

const Hero = () => {
  const socialLinks = [
    { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
    { icon: Github, href: personalInfo.github, label: "GitHub" },
    {
      icon: GraduationCap,
      href: personalInfo.googleScholar,
      label: "Google Scholar",
    },
    { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
  ];

  return (
    <section id="home" className="bg-background">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)] gap-8 md:gap-12 lg:gap-16 items-center">

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex justify-center md:justify-start"
          >
            <div className="w-40 h-48 sm:w-48 sm:h-56 md:w-[220px] md:h-[260px] lg:w-[240px] lg:h-[280px] overflow-hidden rounded-sm">
              <img
                src="/Profile.jpeg"
                alt={personalInfo.name}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="min-w-0 text-center md:text-left"
          >
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground mb-5">
              {personalInfo.name}
            </h1>

            <div className="max-w-3xl space-y-4 text-[15px] sm:text-base leading-7 text-muted-foreground">
              <p>
                I graduated in 2026 with a B.Tech (Honours) in Computer
                Science and Engineering from the Indian Institute of
                Information Technology Bhagalpur, India. My research
                interests lie at the intersection of machine learning,
                ubiquitous computing, wireless and RF sensing, Wi-Fi
                sensing, IoT, multimodal learning, and computer vision.
                I enjoy exploring how wireless signals, embedded sensors,
                and intelligent systems can be used for human activity
                recognition, monitoring, tracking, and real-world
                applications.
              </p>

              <p>
                My academic journey has resulted in three research
                publications across machine learning, IoT, and
                intelligent sensing systems. Along the way, I have
                had the opportunity to work with{" "}
                <a
                  href="https://en.wikipedia.org/wiki/Narayanaswamy_Balakrishnan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline decoration-transparent underline-offset-4 hover:decoration-current transition-all"
                >
                  Honorary Prof. N. Balakrishnan (Balki)
                </a>{" "}
                at IISc Bengaluru and{" "}
                <a
                  href="https://sites.google.com/view/rahulmishracse/home?pli=1&authuser=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline decoration-transparent underline-offset-4 hover:decoration-current transition-all"
                >
                  Dr. Rahul Mishra
                </a>{" "}
                at IIT Patna.
              </p>

              <p>
                I am currently working as a Teaching Fellow (Research)
                at Plaksha University, Mohali, India.
              </p>


<p>
  Beyond academia, I enjoy playing badminton, practising Bharatanatyam,
  and participating in sports. They are my favourite ways to unwind,
  recharge, and take a refreshing break from work.
</p>

            </div>

            {/* Social Links */}
            <div className="flex gap-5 mt-7 justify-center md:justify-start">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Icon size={20} strokeWidth={1.7} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
