
import { motion } from "framer-motion";

const publications = [
  {
    year: "2026",
    venue: "AAAI EGSAI",
    status: "Presented",
    title:
      "E-Care: Camera-Free Elderly Activity Monitoring via WiFi RSSI, Audio Sensing, and Context-Aware AI Feedback",
    details:
      "The 40th Association for the Advancement of Artificial Intelligence, Singapore.",
    award: "Best Undergraduate Student Poster Award",
    link: "https://drive.google.com/file/d/190x7YdmfhaGwnpt7IR2MNtLukSiDsZrO/view?usp=sharing",
  },
  {
    year: "2026",
    venue: "IEEE ICIIS",
    status: "Accepted",
    title:
      "AeroVision: An Intelligent Aerial Surveillance for Motion-Compensated Human Behavior and Crowd Monitoring",
    details:
      "The 20th IEEE International Conference on Image Information Systems (ICIIS).",
    award: "",
    link: "",
  },
  {
    year: "2025",
    venue: "IEEE CICT",
    status: "Published",
    title:
      "IntelliSense: A Vision-Driven Sensor Framework with Modeling for Indoor CO Emission Detection",
    details:
      "The 9th IEEE International Conference on Information and Communication Technology.",
    award: "",
    link: "https://ieeexplore.ieee.org/abstract/document/11399039",
  },
  {
    year: "2024",
    venue: "IEEE INDICON",
    status: "Published",
    title:
      "When You Come In, You Sit, Stand, or Walk: Leveraging RSSI for Tracking and Control in Ubiquitous Systems",
    details:
      "21st IEEE India Council International Conference, IIT Kharagpur.",
    award: "Best Paper Award · IEEE India Council",
    link: "https://ieeexplore.ieee.org/abstract/document/10958530",
  },
];

export default function PublicationsSection() {
  return (
    <section
      id="publications"
      className="border-y border-gray-200 py-16"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-12 text-2xl font-semibold tracking-tight text-gray-900">
            Selected Publications
          </h2>

          <div className="space-y-10">
            {publications.map((paper, index) => (
              <motion.div
                key={`${paper.year}-${paper.venue}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="grid grid-cols-1 gap-2 md:grid-cols-[190px_1fr] md:gap-8"
              >
                <p className="pt-1 text-sm text-gray-500">
                  {paper.year}
                </p>

                <div>
                  <p className="text-sm font-medium text-gray-700">
                    {paper.venue}
                    <span className="font-normal text-gray-500">
                      {" "}· {paper.status}
                    </span>
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="text-base font-semibold leading-7 text-gray-900">
                      {paper.title}
                    </h3>

                    {paper.award && (
                      <span className="text-xs font-medium text-amber-700">
                        ★ {paper.award}
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-sm leading-7 text-gray-600">
                    {paper.details}
                  </p>

                  {paper.link && (
                    <a
                      href={paper.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:border-gray-900 hover:bg-gray-900 hover:text-white"
                    >
                      View Paper ↗
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
