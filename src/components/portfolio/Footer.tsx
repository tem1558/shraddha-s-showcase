
import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import {
  Mail,
  Linkedin,
  GraduationCap,
  Github,
  Download,
} from "lucide-react";

const Footer = () => {
  const links = [
    { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
    { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
    {
      icon: GraduationCap,
      href: personalInfo.googleScholar,
      label: "Google Scholar",
    },
    { icon: Github, href: personalInfo.github, label: "GitHub" },
  ];

  const lastUpdated =
    import.meta.env.VITE_LAST_UPDATED || new Date().toISOString();

  const formattedDate = new Date(lastUpdated).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <footer id="contact" className="border-t border-gray-200 py-10">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-start">
            {/* Left: Contact information */}
            <div className="max-w-xl">
              <h2 className="text-xl font-semibold tracking-tight text-gray-900">
                Get in Touch
              </h2>

              <p className="mt-2 max-w-lg text-sm leading-6 text-gray-500">
                For research collaborations, academic opportunities, and
                professional enquiries.
              </p>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                {links.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={label === "Email" ? undefined : "_blank"}
                    rel={label === "Email" ? undefined : "noopener noreferrer"}
                    className="inline-flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-gray-950"
                  >
                    <Icon size={15} strokeWidth={1.7} />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Resume */}
            <div className="md:pt-1">
              <a
                href={personalInfo.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-700 transition-colors hover:border-gray-900 hover:text-gray-950"
              >
                <Download size={15} />
                Download CV
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-9 flex flex-col justify-between gap-3 border-t border-gray-200 pt-5 text-xs text-gray-400 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
              <span>
                © {new Date().getFullYear()} {personalInfo.name}. All rights
                reserved.
              </span>
              <span className="hidden sm:inline">·</span>
          
            </div>

            <span>
              Last updated:{" "}
              <time dateTime={lastUpdated}>{formattedDate}</time>
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
