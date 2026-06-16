import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiRedux,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiDjango,
  SiPostman,
  SiGraphql,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiFirebase,
  SiGit,
  SiDocker,
  SiVercel,
  SiFigma,
  SiLinux,
  SiNumpy,
  SiPandas,
  SiGithub,
  SiVsco,
} from "react-icons/si";
import SectionHeading from "./SectionHeading";
import { skillCategories } from "@/data/portfolio";
import { X } from "lucide-react";
import { FaRegFileExcel, FaChartPie } from "react-icons/fa";
import { BsBarChartFill } from "react-icons/bs";
import { FaCss } from "react-icons/fa6";
import { TbApi } from "react-icons/tb";

const iconMap = {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiHtml5,
  X,
  SiTailwindcss,
  SiRedux,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiDjango,
  SiPostman,
  SiGraphql,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiFirebase,
  SiGit,
  SiDocker,
  SiVercel,
  SiFigma,
  SiLinux,
  SiNumpy,
  SiPandas,
  SiGithub,
  SiVsco,
  FaRegFileExcel,
  BsBarChartFill,
  FaChartPie,
  FaCss,
  TbApi,
};

const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Skills & Technologies"
          subtitle="The tools and technologies I use to bring ideas to life."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="p-6 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {category.skills.map((skill, skillIndex) => {
                  const IconComponent = iconMap[skill.icon];
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: catIndex * 0.1 + skillIndex * 0.05,
                      }}
                      className="group flex items-center gap-2.5 p-3 rounded-xl bg-secondary/50 hover:bg-primary/10 hover:scale-105 transition-all duration-200 cursor-default"
                    >
                      {IconComponent && (
                        <IconComponent className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                      )}
                      <span className="text-sm font-medium truncate">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
