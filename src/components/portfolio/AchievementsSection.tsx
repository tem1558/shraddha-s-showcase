
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

const achievements = [

{
  year: "2026",
  title: "$1,000 Student Travel Grant",
  description: "N2Women Workshop · ACM MobiSys 2026",
},

  {
    year: "2026",
    title: "Best Undergraduate Student Poster Award",
    description: "AAAI EGSAI Workshop, Singapore",
  },
  {
    year: "2025",
    title: "HPAIR Delegate",
    description: "Harvard Project for Asian and International Relations, Tokyo",
  },
  {
    year: "2025",
    title: "FAST Fellowship $320 USD",
    description: "Indian Academy of Sciences, INSA and NASI",
  },
  {
    year: "2024",
    title: "Best Paper Award",
    description: "IEEE India Council · INDICON",
  },
  {
    year: "2024",
    title: "Smart India Hackathon Winner",
    description: "National Grand Finale · Software Edition",
  },
  {
    year: "2020",
    title: "Top 0.1% in CBSE Class X",
    description: "CBSE Board Examination",
  },
];

const AchievementsSection = () => {
  return (
    <section
      id="achievements"
      className="border-y border-gray-200 py-16"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-10">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
              Achievements & Recognition
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Awards, fellowships, and academic distinctions.
            </p>
          </div>

          <div className="space-y-0">
            {achievements.map((item, index) => (
              <motion.div
                key={`${item.year}-${item.title}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                }}
                className="grid grid-cols-1 gap-2 border-b border-gray-100 py-5 first:pt-0 last:border-0 md:grid-cols-[190px_1fr] md:gap-8"
              >
                <p className="pt-1 text-sm tabular-nums text-gray-500">
                  {item.year}
                </p>

                <div className="flex items-start gap-3">
                  <Trophy
                    size={17}
                    strokeWidth={1.6}
                    className="mt-1 shrink-0 text-gray-400"
                  />

                  <div>
                    <h3 className="text-sm font-semibold leading-6 text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AchievementsSection;
