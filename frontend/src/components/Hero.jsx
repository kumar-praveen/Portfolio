import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, Download, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { personalInfo } from "@/data/portfolio";
import {
  SiReact,
  SiNodedotjs,
  SiPython,
  SiMysql,
  SiGithub,
  SiInstagram,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Delay typing to reduce main-thread work during initial paint/LCP
  const [startTyping, setStartTyping] = useState(false);

  const floatingIcons = [SiReact, SiNodedotjs, SiMysql, SiPython];

  useEffect(() => {
    const t = setTimeout(() => setStartTyping(true), 700);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!startTyping) return;

    const currentRole = personalInfo.roles[roleIndex];
    const speed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const next = currentRole.substring(0, text.length + 1);
        setText(next);

        if (next === currentRole) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        const next = currentRole.substring(0, text.length - 1);
        setText(next);

        if (next === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [startTyping, text, isDeleting, roleIndex]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const socialIcons = [
    { icon: SiGithub, href: personalInfo.social.github, label: "Github" },
    { icon: FaLinkedin, href: personalInfo.social.linkedin, label: "LinkedIn" },
    { icon: Mail, href: personalInfo.social.email, label: "Email" },
    {
      icon: SiInstagram,
      href: personalInfo.social.instagram,
      label: "Instagram",
    },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden pt-20"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-125 h-125 bg-linear-to-br from-primary/15 to-orange-900/15 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-100 h-100 bg-linear-to-tr from-fuchsia-500/10 to-primary/10 rounded-full blur-3xl animate-pulse-slow delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-linear-to-r from-primary/5 to-violet-500/5 rounded-full blur-3xl" />

        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full"
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 20}%`,
            }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Available for work
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg text-muted-foreground mb-2"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 tracking-tight"
            >
              <span className="gradient-text">{personalInfo.name}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground/80 mb-6 h-10"
            >
              <span>{text}</span>
              <span className="inline-block w-0.5 h-7 bg-primary ml-1 animate-pulse" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-8 text-base md:text-lg leading-relaxed"
            >
              {personalInfo.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8"
            >
              <Button size="lg" onClick={() => scrollToSection("contact")}>
                <Mail className="mr-2 h-4 w-4" />
                Get In Touch
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => window.open(personalInfo.resumeUrl, "_blank")}
              >
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex gap-3 justify-center lg:justify-start"
            >
              {socialIcons.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-secondary/50 text-muted-foreground hover:text-primary hover:bg-primary/10 hover:scale-110 transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right side (IMPORTANT: no opacity=0, no delay) */}
          <motion.div
            className="flex-1 flex justify-center"
            initial={{ scale: 0.98 }} // transform-only animation is OK for LCP
            animate={{ scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Animated rings */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-6 rounded-full border-2 border-dashed border-violet-500/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-12 rounded-full border-2 border-dashed border-fuchsia-500/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />

              {/* Center element */}
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                <div className="w-44 h-44 md:w-56 md:h-56 rounded-2xl p-0.5 overflow-hidden">
                  <img
                    src="/Praveen1.webp"
                    alt="Praveen"
                    width={224}
                    height={224}
                    className="w-full h-full rounded-full object-cover"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
              </div>

              {/* Floating tech badges */}
              {floatingIcons.map((Icon, i) => (
                <motion.div
                  key={i}
                  className="absolute w-12 h-12 rounded-xl bg-card border border-border shadow-lg flex items-center justify-center text-xl"
                  style={{
                    top: `${[10, 5, 75, 80][i]}%`,
                    left: `${[0, 80, 85, 5][i]}%`,
                  }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                >
                  <Icon />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{
            opacity: { delay: 1.5 },
            y: { duration: 2, repeat: Infinity },
          }}
          onClick={() => scrollToSection("about")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors"
        >
          <ChevronDown className="h-8 w-8" />
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
