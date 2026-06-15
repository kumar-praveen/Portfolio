import { Mail, Heart, X, Plus } from "lucide-react";
import { personalInfo, navLinks } from "@/data/portfolio";
import { SiGithub, SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: SiGithub, href: personalInfo.social.github, label: "GitHub" },
    { icon: FaLinkedin, href: personalInfo.social.linkedin, label: "LinkedIn" },
    { icon: Mail, href: personalInfo.social.email, label: "Email" },
    { icon: SiInstagram, href: personalInfo.social.instagram, label: "Instagram" },
  ];

  const scrollToSection = (href) => {
    document.getElementById(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <button
              onClick={() => scrollToSection("home")}
              className="text-2xl font-bold gradient-text mb-4 inline-block"
            >
              {"<PK />"}
            </button>
            <p className="text-muted-foreground text-sm max-w-xs">
              Building modern web applications and transforming data into
              meaningful insights that drive better decisions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors text-left py-1"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-secondary text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            © {currentYear} {personalInfo.name}. Made with
            <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500" />
            and React
          </p>
          <p className="text-xs text-muted-foreground">
            Designed & Built by {personalInfo.name}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
