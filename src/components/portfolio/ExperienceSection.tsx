
import { motion } from "framer-motion";

const experiences = [
  {
    period: "Jul 2026 – Present",
    role: "Teaching Fellow (Research)",
    organization: "Plaksha University",
    location: "Mohali, India",
    supervisor: "",
    description:
      "Assisting with teaching and coursework across undergraduate and postgraduate programmes, including Fundamentals of Computational Thinking (FM111), Search Methods in AI, Python Programming, and Program Analysis for Modern Software Tools.",
  },
  {
    period: "Oct 2025 – Jun 2026",
    role: "Data Science Intern",
    organization: "Western Digital",
    location: "Bengaluru, India",
    supervisor: "Global Operations – Big Data & IoT, under Caren Kee (Director)",
    description:
      "Worked on industrial data analytics, predictive modelling, and AI-assisted diagnostics for global operations.",
  },
  {
    period: "May 2025 – Jul 2025",
    role: "Research Fellow",
    organization: "Indian Institute of Science (IISc)",
    location: "Bengaluru, India",
    supervisor: "Honorary Prof. N. Balakrishnan",
    description:
      "Investigated class-imbalance handling in cybersecurity data, statistically validated improvements in evaluation metrics through hypothesis testing, and explored explainable AI.",
  },
  {
    period: "2025 – 2026",
    role: "Undergraduate Researcher",
    organization: "Indian Institute of Information Technology (IIIT)",
    location: "Bhagalpur, India",
    supervisor: "Prof. Pradeep Kumar Biswal, Head of CSE",
    description:
      "Worked on AeroVision, an aerial surveillance system integrating YOLOv8, camera-motion compensation, and Kalman-filter-based tracking for human detection, tracking, and behaviour analysis using drone imagery.",
  },
  {
    period: "May 2024 – Jul 2024",
    role: "Research Intern",
    organization: "Indian Institute of Technology (IIT)",
    location: "Patna, India",
    supervisor: "Dr. Rahul Mishra",
    description:
      "Developed Wi-Fi RSSI-based approaches for device-free human activity recognition and indoor tracking, focusing on posture and movement classification.",
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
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
            Research & Professional Experience
          </h2>

          <div className="space-y-10">
            {experiences.map((item, index) => (
              <motion.div
                key={`${item.organization}-${item.role}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="grid grid-cols-1 gap-2 md:grid-cols-[190px_1fr] md:gap-8"
              >
                <p className="pt-1 text-sm text-gray-500">
                  {item.period}
                </p>

                <div>
                  <h3 className="text-base font-semibold text-gray-900">
                    {item.role}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-gray-700">
                    {item.organization}
                    <span className="font-normal text-gray-500">
                      {" "}· {item.location}
                    </span>
                  </p>

                  {item.supervisor && (
                    <p className="mt-1 text-sm text-gray-500">
                      {item.supervisor}
                    </p>
                  )}

                  <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
