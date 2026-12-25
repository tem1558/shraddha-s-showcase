
import { motion } from "framer-motion";

const news = [
  {
    date: "September 2026",
    text: "Graduated with a B.Tech (Honours) in Computer Science and Engineering from the Indian Institute of Information Technology Bhagalpur.",
  },
  {
    date: "July 2026",
    text: "Joined Plaksha University, Mohali, as a Teaching Fellow, contributing to undergraduate and postgraduate teaching in computer science and artificial intelligence.",
    current: true,
  },
  {
    date: "June 2026",
    text: "Completed a Data Science Internship with Western Digital's Global Operations team, working on industrial data analytics, predictive modelling, and AI-assisted diagnostics.",
  },
  {
    date: "May 2026",
    text: "Selected for the $1,000 Student Travel Grant to participate in the N2Women Workshop at ACM MobiSys 2026.",
  },
  {
    date: "April 2026",
    text: "Hosted and organised TEDxIIIT Bhagalpur, contributing to the planning and execution of the event.",
  },
  {
    date: "January 2026",
    text: "Presented E-Care at the AAAI EGSAI Workshop in Singapore, receiving the Best Undergraduate Student Poster Award.",
  },
  {
  date: "May 2025",
  text: "Selected for the Focus Area Science and Technology (FAST) Fellowship, jointly supported by the Indian Academy of Sciences, INSA, and NASI.",
},
  {
    date: "January 2025",
    text: "Recognised as a Grand Finalist in the Smart India Hackathon 2024 (Software Edition), a national-level innovation competition.",
  },
  {
    date: "September 2024",
    text: "Received the M. V. Chauhan Best Paper Award at the IEEE India Council All India Student Paper Contest for research on Wi-Fi RSSI-based sensing, tracking, and activity recognition.",
  },
];

const NewsSection = () => (
  <section id="news" className="border-y border-border bg-background py-16">
    <div className="mx-auto max-w-6xl px-6 sm:px-10">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold tracking-tight">News</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Selected academic, research, and professional updates.
        </p>
      </div>

      <div className="divide-y divide-border">
        {news.map((item, index) => (
          <motion.article
            key={item.date}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.04 }}
            className="grid gap-2 py-5 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-8"
          >
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <time>{item.date}</time>
              {item.current && (
                <span className="text-[10px] uppercase tracking-wider text-emerald-700">
                  Current
                </span>
              )}
            </div>

            <p className="max-w-3xl text-[15px] leading-7 text-foreground/90">
              {item.text}
            </p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default NewsSection;
