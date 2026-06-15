import { motion } from "framer-motion";
import { MapPin, Mail, Calendar, Briefcase, Download } from "lucide-react";
import { Button } from "./ui/Button";
import SectionHeading from "./SectionHeading";
import { personalInfo } from "@/data/portfolio";

const About = () => {
  const details = [
    { icon: MapPin, label: "Location", value: personalInfo.location },
    { icon: Mail, label: "Email", value: personalInfo.email },
    { icon: Briefcase, label: "Technical Journey", value: "3+ Years" },
    { icon: Calendar, label: "Availability", value: "Full-time / Freelance" },
  ];

  return (
    <section id="about" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="About Me"
          subtitle="Get to know me better — my background, what drives me, and what I bring to the table."
        />

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Image / Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0"
          >
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-xl">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 via-orange-500/20 to-orange-500/20 flex items-center justify-center">
                  <span className="text-8xl">👨‍💻</span>
                </div>
              </div>
              {/* Decorative offset */}
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl border-2 border-primary/10 -z-10" />
              {/* Experience badge */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground rounded-2xl p-4 shadow-xl shadow-primary/25"
              >
                <div className="text-2xl font-bold">3+</div>
                <div className="text-xs opacity-90">Years of hands-on learning</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <h3 className="text-2xl font-bold mb-4">
              A passionate{" "}
              <span className="gradient-text">
                Full-Stack Developer & Data Analyst
              </span>{" "}
              who transforms ideas and data into impactful digital solutions
            </h3>

            <p className="text-muted-foreground leading-relaxed mb-6">
              {personalInfo.longBio}
            </p>

            {/* Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {details.map((detail) => (
                <div
                  key={detail.label}
                  className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <detail.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {detail.label}
                    </p>
                    <p className="text-sm font-medium">{detail.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button
              size="lg"
              onClick={() => window.open(personalInfo.resumeUrl, "_blank")}
            >
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </Button>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
        >
          {personalInfo.stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300"
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
