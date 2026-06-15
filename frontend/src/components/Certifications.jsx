import { motion } from "framer-motion";
import { ExternalLink, Award } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { certifications } from "@/data/portfolio";

const Certifications = () => {
  return (
    <section id="certifications" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Certifications"
          subtitle="Professional certifications and credentials that validate my expertise."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="group h-full rounded-2xl border border-border bg-card overflow-hidden hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300">
                {/* Top gradient bar */}
                <div className={`h-2 bg-gradient-to-r ${cert.gradient}`} />

                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <img
                      src={cert.certificateUrl}
                      alt={cert.title}
                      loading="lazy"
                      className="rounded-md h-50 w-full"
                    />
                  </div>

                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                    {cert.title}
                  </h3>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Award className="h-4 w-4" />
                    <span>{cert.issuer}</span>
                  </div>

                  <p className="text-xs text-muted-foreground bg-secondary/50 inline-block px-3 py-1 rounded-full">
                    {cert.date}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
