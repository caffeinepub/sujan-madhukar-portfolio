import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Award,
  ChevronRight,
  Code2,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Lock,
  Mail,
  Menu,
  Shield,
  Terminal,
  Wifi,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitMessage } from "./hooks/useQueries";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certs", href: "#certs" },
  { label: "Contact", href: "#contact" },
];

const SKILLS = [
  {
    icon: Code2,
    title: "Languages",
    items: ["Python", "Bash", "C", "Java", "SQL", "PowerShell"],
  },
  {
    icon: Terminal,
    title: "Tools & Frameworks",
    items: [
      "Kali Linux",
      "Burp Suite",
      "Metasploit",
      "Nmap",
      "Wireshark",
      "OWASP ZAP",
    ],
  },
  {
    icon: Shield,
    title: "Expertise",
    items: [
      "Penetration Testing",
      "Network Security",
      "Cryptography",
      "SOC Analysis",
      "OSINT",
      "Forensics",
    ],
  },
];

const PROJECTS = [
  {
    title: "Network Vulnerability Scanner",
    filepath: "~/projects/net-vuln-scan",
    description:
      "A Python-based tool for automated scanning of open ports, service enumeration, and CVE detection across network ranges. Supports multi-threading and generates detailed HTML reports.",
    tags: ["Python", "Nmap", "CVE", "CLI"],
    icon: Wifi,
    github: "https://github.com/sujanmadhukar",
  },
  {
    title: "Phishing Awareness Platform",
    filepath: "~/projects/phish-aware",
    description:
      "A full-stack web application to simulate phishing campaigns and provide real-time training feedback to users. Includes analytics dashboard and email template engine.",
    tags: ["Python", "Flask", "React", "Security"],
    icon: Mail,
    github: "https://github.com/sujanmadhukar",
  },
  {
    title: "CTF Challenge Writeups",
    filepath: "~/projects/ctf-writeups",
    description:
      "A curated collection of Capture The Flag solutions spanning web exploitation, reverse engineering, binary exploitation, and cryptography challenges from major competitions.",
    tags: ["CTF", "RE", "Web Exploit", "Crypto"],
    icon: Lock,
    github: "https://github.com/sujanmadhukar",
  },
];

const CERTS = [
  {
    name: "CompTIA Security+",
    issuer: "CompTIA",
    abbr: "SEC+",
    color: "from-red-900/40 to-red-800/20",
  },
  {
    name: "Certified Ethical Hacker",
    issuer: "EC-Council",
    abbr: "CEH",
    color: "from-orange-900/40 to-orange-800/20",
  },
  {
    name: "eJPT",
    issuer: "eLearnSecurity",
    abbr: "eJPT",
    color: "from-teal-900/40 to-teal-800/20",
  },
  {
    name: "Google Cybersecurity",
    issuer: "Google / Coursera",
    abbr: "GCC",
    color: "from-blue-900/40 to-blue-800/20",
  },
];

function TerminalDots() {
  return (
    <div className="flex gap-1.5">
      <span className="w-3 h-3 rounded-full bg-red-500/80" />
      <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
      <span className="w-3 h-3 rounded-full bg-green-500/80" />
    </div>
  );
}

function TerminalHeader({ path }: { path: string }) {
  return (
    <div className="terminal-header flex items-center gap-3 px-4 py-2.5 rounded-t-lg">
      <TerminalDots />
      <span className="font-mono text-xs text-muted-foreground ml-2">
        {path}
      </span>
    </div>
  );
}

function FloatingTerminal({
  lines,
  className,
}: { lines: string[]; className?: string }) {
  return (
    <div
      className={`rounded-lg border border-border bg-black/60 backdrop-blur-md glow-border overflow-hidden ${
        className ?? ""
      }`}
    >
      <div className="terminal-header flex items-center gap-2 px-3 py-2">
        <TerminalDots />
        <span className="font-mono text-xs text-muted-foreground">bash</span>
      </div>
      <div className="p-3 font-mono text-xs space-y-1">
        {lines.map((line) => (
          <p
            key={line}
            className={
              line.startsWith("$")
                ? "text-primary"
                : line.startsWith("[+]")
                  ? "text-green-400"
                  : line.startsWith("[!]")
                    ? "text-yellow-400"
                    : "text-muted-foreground"
            }
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

function SectionHeading({ title, accent }: { title: string; accent: string }) {
  return (
    <div className="text-center mb-16">
      <h2 className="font-mono text-3xl md:text-4xl font-bold tracking-widest uppercase text-foreground">
        {title}{" "}
        <span className="text-primary glow-text">
          {"// "}
          {accent}
        </span>
      </h2>
      <div className="mt-4 flex items-center justify-center gap-3">
        <div className="h-px w-24 bg-gradient-to-r from-transparent to-primary/60" />
        <div className="w-2 h-2 rounded-full bg-primary glow-pulse" />
        <div className="h-px w-24 bg-gradient-to-l from-transparent to-primary/60" />
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const submitMutation = useSubmitMessage();

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    setActiveSection(href.replace("#", ""));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    try {
      await submitMutation.mutateAsync(formData);
      toast.success(
        "Message transmitted successfully! I'll get back to you soon.",
      );
      setFormData({ name: "", email: "", message: "" });
    } catch {
      toast.error("Transmission failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background cyber-grid-bg relative overflow-x-hidden">
      <div className="fixed inset-0 scanline pointer-events-none z-50" />
      <Toaster richColors position="top-right" />

      {/* NAV */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              handleNavClick("#home");
              window.location.hash = "home";
            }}
            className="flex items-center gap-2 group"
            data-ocid="nav.link"
          >
            <div className="w-8 h-8 border border-primary/60 rounded flex items-center justify-center glow-border group-hover:shadow-cyber-glow transition-all">
              <Terminal className="w-4 h-4 text-primary" />
            </div>
            <span className="font-mono text-sm font-bold tracking-widest uppercase text-foreground group-hover:text-primary transition-colors">
              SUJAN MADHUKAR
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                data-ocid="nav.link"
                className={`font-mono text-xs tracking-wider uppercase transition-colors hover:text-primary relative pb-0.5 ${
                  activeSection === link.href.replace("#", "")
                    ? "text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary glow-text"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="md:hidden text-muted-foreground hover:text-primary transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            data-ocid="nav.toggle"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-border/50 bg-background/95 overflow-hidden"
            >
              <nav className="flex flex-col px-4 py-4 gap-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    data-ocid="nav.link"
                    className="font-mono text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors py-1"
                  >
                    <ChevronRight className="inline w-3 h-3 mr-1" />
                    {link.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="min-h-screen flex items-center pt-16 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto w-full py-16 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
            </div>
            <div className="relative z-10 float-anim">
              <div className="w-72 h-80 rounded-2xl overflow-hidden border border-primary/30 glow-border shadow-cyber-glow-lg">
                <img
                  src="/assets/generated/hero-hacker.dim_600x700.png"
                  alt="Cybersecurity hacker"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -left-4 z-20 w-56"
            >
              <FloatingTerminal
                lines={[
                  "$ nmap -sV 192.168.1.0/24",
                  "[+] Port 22/tcp open ssh",
                  "[+] Port 80/tcp open http",
                  "[!] CVE-2023-4911 found",
                ]}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute -top-6 -right-4 z-20 w-48"
            >
              <FloatingTerminal
                lines={[
                  "$ hashcat -m 0 hash.txt",
                  "[+] MD5 cracked: p@ss123",
                  "$ sqlmap -u target.com",
                ]}
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">
                <span className="text-muted-foreground">{"// "}</span>Hello,
                World! I am
              </p>
              <h1 className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight">
                SUJAN
                <br />
                <span className="text-primary glow-text">MADHUKAR</span>
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-px w-8 bg-primary" />
              <h2 className="font-mono text-base md:text-lg text-primary tracking-widest uppercase">
                Ethical Hacker &amp; Security Researcher
              </h2>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              Cybersecurity student passionate about penetration testing,
              network security, and building defenses that hold. I break systems
              to understand how to protect them — CTF competitor, aspiring red
              teamer, and lifelong learner.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                data-ocid="hero.primary_button"
                className="font-mono text-xs tracking-widest uppercase bg-primary text-primary-foreground hover:opacity-90 shadow-cyber-glow transition-all duration-300"
                onClick={() => {
                  const link = document.createElement("a");
                  link.href = "/assets/cv.pdf";
                  link.download = "Sujan_Madhukar_CV.pdf";
                  link.click();
                }}
              >
                <Download className="w-4 h-4 mr-2" />
                DOWNLOAD CV
              </Button>
              <Button
                variant="outline"
                data-ocid="hero.secondary_button"
                asChild
                className="font-mono text-xs tracking-widest uppercase border-primary/50 text-primary hover:bg-primary/10 hover:border-primary transition-all duration-300"
              >
                <a href="#contact">
                  <Mail className="w-4 h-4 mr-2" />
                  CONTACT ME
                </a>
              </Button>
            </div>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://github.com/sujanmadhukar"
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-ocid="hero.link"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/sujanmadhukar"
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-ocid="hero.link"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                AVAILABLE FOR OPPORTUNITIES
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading title="ABOUT" accent="ME" />
          <div className="grid md:grid-cols-5 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:col-span-3 space-y-5"
            >
              <p className="text-muted-foreground leading-relaxed">
                I&apos;m{" "}
                <span className="text-primary font-semibold">
                  Sujan Madhukar
                </span>
                , a cybersecurity student dedicated to mastering the art and
                science of digital defense. My journey started with curiosity
                about how systems fail — and evolved into a systematic pursuit
                of offensive and defensive security techniques.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I specialize in penetration testing, vulnerability research, and
                network forensics. When I&apos;m not chasing flags in CTF
                competitions, I&apos;m building security tools, studying threat
                intelligence reports, or earning certifications to validate my
                skills.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My goal: to contribute to a safer digital world by thinking like
                an attacker and defending like a guardian.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-4">
                {[
                  { label: "CTF Challenges", value: "50+" },
                  { label: "Certifications", value: "4" },
                  { label: "Projects", value: "10+" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center border border-border rounded-lg p-4 bg-card/50 glow-border"
                  >
                    <div className="font-mono text-2xl font-bold text-primary glow-text">
                      {stat.value}
                    </div>
                    <div className="font-mono text-xs text-muted-foreground uppercase tracking-wider mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="md:col-span-2"
            >
              <div className="rounded-lg border border-border bg-card/50 overflow-hidden glow-border">
                <TerminalHeader path="~/about/profile.sh" />
                <div className="p-5 font-mono text-xs space-y-2">
                  {[
                    { key: "name", val: '"Sujan Madhukar"' },
                    { key: "role", val: '"Cybersecurity Student"' },
                    { key: "location", val: '"India"' },
                    { key: "focus", val: '"Penetration Testing"' },
                    { key: "status", val: '"Open to opportunities"' },
                  ].map(({ key, val }) => (
                    <p key={key}>
                      <span className="text-primary">{key}</span>
                      <span className="text-muted-foreground"> = </span>
                      <span className="text-yellow-300/80">{val}</span>
                    </p>
                  ))}
                  <p className="text-muted-foreground">---</p>
                  <p>
                    <span className="text-green-400">echo</span>{" "}
                    <span className="text-muted-foreground">$name</span>
                  </p>
                  <p className="text-foreground">
                    Sujan Madhukar<span className="cursor-blink">_</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading title="SKILLS" accent="TECHNOLOGIES" />
          <div className="grid md:grid-cols-3 gap-6">
            {SKILLS.map((skill, i) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-lg border border-border bg-card/50 overflow-hidden glow-border glow-border-hover transition-all duration-300"
                data-ocid={`skills.card.${i + 1}`}
              >
                <TerminalHeader
                  path={`~/skills/${skill.title.toLowerCase().replace(/ /g, "-")}.txt`}
                />
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded border border-primary/40 flex items-center justify-center bg-primary/10">
                      <skill.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-mono text-sm font-bold tracking-widest uppercase text-foreground">
                      {skill.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <Badge
                        key={item}
                        variant="secondary"
                        className="font-mono text-xs border border-primary/20 bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading title="PROJECTS" accent="PORTFOLIO" />
          <div className="grid md:grid-cols-3 gap-6">
            {PROJECTS.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-lg border border-border bg-card/50 overflow-hidden glow-border glow-border-hover transition-all duration-300 flex flex-col"
                data-ocid={`projects.card.${i + 1}`}
              >
                <TerminalHeader path={project.filepath} />
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-9 h-9 rounded border border-primary/40 flex items-center justify-center bg-primary/10 flex-shrink-0 mt-0.5">
                      <project.icon className="w-4 h-4 text-primary" />
                    </div>
                    <h3 className="font-mono text-sm font-bold tracking-wide text-foreground leading-snug">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="font-mono text-xs border-primary/25 text-primary/80"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 font-mono text-xs text-primary hover:text-foreground transition-colors group mt-auto"
                    data-ocid={`projects.link.${i + 1}`}
                  >
                    <Github className="w-3.5 h-3.5" />
                    VIEW ON GITHUB
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certs" className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading title="CERTIFICATIONS" accent="BADGES" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CERTS.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`rounded-lg border border-border bg-gradient-to-br ${cert.color} backdrop-blur glow-border glow-border-hover transition-all duration-300 p-6 flex flex-col items-center text-center gap-3`}
                data-ocid={`certs.card.${i + 1}`}
              >
                <div className="w-16 h-16 rounded-full border-2 border-primary/40 flex items-center justify-center bg-primary/10 glow-border">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <div className="font-mono text-lg font-bold text-primary glow-text tracking-wider">
                    {cert.abbr}
                  </div>
                  <div className="font-mono text-xs font-semibold text-foreground tracking-wide mt-1">
                    {cert.name}
                  </div>
                  <div className="font-mono text-xs text-muted-foreground mt-1">
                    {cert.issuer}
                  </div>
                </div>
                <Badge className="font-mono text-xs bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30">
                  VERIFIED
                </Badge>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <SectionHeading title="CONTACT" accent="GET IN TOUCH" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-lg border border-border bg-card/50 overflow-hidden glow-border"
          >
            <TerminalHeader path="~/contact/send_message.sh" />
            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-4"
              data-ocid="contact.panel"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-mono text-xs text-muted-foreground uppercase tracking-widest block mb-1.5"
                >
                  {"// "} NAME
                </label>
                <Input
                  id="contact-name"
                  data-ocid="contact.input"
                  placeholder="enter your name..."
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, name: e.target.value }))
                  }
                  className="font-mono text-sm bg-input border-border/70 text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-primary/30"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="font-mono text-xs text-muted-foreground uppercase tracking-widest block mb-1.5"
                >
                  {"// "} EMAIL
                </label>
                <Input
                  id="contact-email"
                  type="email"
                  data-ocid="contact.input"
                  placeholder="enter your email..."
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, email: e.target.value }))
                  }
                  className="font-mono text-sm bg-input border-border/70 text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-primary/30"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="font-mono text-xs text-muted-foreground uppercase tracking-widest block mb-1.5"
                >
                  {"// "} MESSAGE
                </label>
                <Textarea
                  id="contact-message"
                  data-ocid="contact.textarea"
                  placeholder="enter your message..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, message: e.target.value }))
                  }
                  className="font-mono text-sm bg-input border-border/70 text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-primary/30 resize-none"
                />
              </div>
              <Button
                type="submit"
                disabled={submitMutation.isPending}
                data-ocid="contact.submit_button"
                className="w-full font-mono text-xs tracking-widest uppercase bg-primary text-primary-foreground hover:opacity-90 shadow-cyber-glow transition-all duration-300"
              >
                {submitMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    TRANSMITTING...
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4 mr-2" />
                    SEND MESSAGE
                  </>
                )}
              </Button>
              {submitMutation.isSuccess && (
                <p
                  className="font-mono text-xs text-green-400 text-center"
                  data-ocid="contact.success_state"
                >
                  [+] Message transmitted successfully!
                </p>
              )}
              {submitMutation.isError && (
                <p
                  className="font-mono text-xs text-red-400 text-center"
                  data-ocid="contact.error_state"
                >
                  [!] Transmission failed. Please retry.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/50 bg-background/80 backdrop-blur py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="font-mono text-xs text-muted-foreground tracking-widest">
              <span className="text-primary">[STATUS: SECURE]</span>
              {" // "}
              <span className="text-green-400">PORTFOLIO: ONLINE</span>
              {" // "}
              <span className="text-primary">
                YEAR: {new Date().getFullYear()}
              </span>
            </div>
            <div className="font-mono text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()}. Built with{" "}
              <span className="text-red-400">&hearts;</span> using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                className="text-primary hover:text-foreground transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
