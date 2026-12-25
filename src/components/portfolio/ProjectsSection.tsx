import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Design and Development of Quadcopter for Surveillance and Inspection",
    description:
      "Built a low-cost quadcopter as an alternative to fixed CCTV using onboard vision. Implemented optical-flow and Kalman-based stabilization with real-time human/activity detection and an alert module.",
    period: "2025",
    image: "/drone.png",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7397128228605411329/?originTrackingId=D72Gxi4suXlVegoL4zWBEA%3D%3D",
  },
  {
    id: 2,
    title: "Agentic AI Finance Assistant",
    description:
      "Developed a multi-agent system retrieving live stock data, indicators, and analyst signals through API orchestration. Automated a financial reasoning pipeline with an interactive dashboard.",
    period: "2024",
    image: "/agent.jpeg",
    github: "https://github.com/shraddha1558/Mr.-Finance-Agents",
  },
  {
    id: 3,
    title: "EcoWatch: AI-Powered Cleanliness Monitoring Dashboard",
    description:
      "Built a monitoring platform with low-light waste detection, real-time alert logging, privacy-preserving video analytics, structured storage, and dim-light optimisation.",
    period: "2024",
    image: "/cv.png",
    github: "https://github.com/dopTrashTrackers/model-train",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="bg-background py-20">
    <div className="mx-auto max-w-6xl px-6 sm:px-10">
      <div className="mb-10">
        <h2 className="text-3xl font-semibold tracking-tight">Selected Projects</h2>
        <p className="mt-3 text-muted-foreground">
          Applied work across sensing, computer vision, and intelligent systems.
        </p>
      </div>

      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            className="overflow-hidden border border-border bg-card"
          >
            <div className="aspect-video overflow-hidden bg-secondary">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>
            <div className="p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {project.period}
                </span>
                <div className="flex gap-3">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub repository">
                      <Github size={17} className="text-muted-foreground hover:text-primary" />
                    </a>
                  )}
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" aria-label="Project link">
                      <ExternalLink size={17} className="text-muted-foreground hover:text-primary" />
                    </a>
                  )}
                </div>
              </div>
              <h3 className="text-lg font-semibold leading-6">{project.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {project.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
