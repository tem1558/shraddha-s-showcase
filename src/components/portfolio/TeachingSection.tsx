import { motion } from "framer-motion";

const teaching = [
  {
    term: "Fall 2026",
    courses: [
      {
        name: "Search Methods in AI",
        level: "Undergraduate",
        role: "Teaching support",
      },
      {
        name: "Python Programming",
        level: "M.S. in Artificial Intelligence",
        role: "Teaching support",
      },
      {
        name: "Program Analysis in Modern Systems",
        level: "Undergraduate · Modular course",
        role: "Teaching Assistant",
      },
    ],
  },
  {
    term: "Spring 2027",
    courses: [
      {
        name: "Machine Learning and Pattern Recognition",
        level: "Course offering",
        role: "Teaching",
      },
    ],
  },
];

const TeachingSection = () => (
  <section id="teaching" className="bg-background py-20">
    <div className="mx-auto max-w-6xl px-6 sm:px-10">
      <div className="mb-12">
        <h2 className="text-3xl font-semibold tracking-tight">Teaching</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Teaching and instructional contributions at Plaksha University,
          across undergraduate and postgraduate programmes.
        </p>
      </div>

      <div className="space-y-12">
        {teaching.map((term, index) => (
          <motion.div
            key={term.term}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="grid gap-5 border-t border-border pt-6 md:grid-cols-[170px_1fr]"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              {term.term}
            </h3>
            <div className="divide-y divide-border">
              {term.courses.map((course) => (
                <div
                  key={course.name}
                  className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-start"
                >
                  <div>
                    <h4 className="text-lg font-medium text-foreground">
                      {course.name}
                    </h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {course.level}
                    </p>
                  </div>
                  <span className="text-sm text-muted-foreground">{course.role}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TeachingSection;
