import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import Sonicstream from "../assets/sonicstream.png";
import Homeservice from "../assets/homeservice.png";

const projects = [
  {
    title: "HomeEase – Home Service Booking Website",
    thumbnail: Homeservice,
    description:
      "A full-stack coding platform where users can book various home services.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "Tailwind CSS", "React Router"],
    github: "https://github.com/rajsingh73/Home-service-Booking",
  },
  {
    title: "SonicStream – Music App",
    thumbnail: Sonicstream,
    description:
      "A React-based music application, use jamendo API for fetch songs",
    tech: ["React.js", "Redux", "JavaScript", "REST APIs", "Tailwind CSS", "Axios", "React Router", "Jemendo API"],
    github: "https://github.com/rajsingh73/Music-system",
  },
];

const Projects = () => (
  <SectionWrapper id="projects">
    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-foreground">
      Featured <span className="gradient-text">Projects</span>
    </h2>
    <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
      Some of the projects I've built recently
    </p>

    <div className="grid md:grid-cols-2 gap-8">
      {projects.map((project, i) => (
        <motion.div
          key={project.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, duration: 0.5 }}
          className="group rounded-xl bg-card border border-border overflow-hidden hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/5"
        >
          {/* Thumbnail container - fixed styling */}
          <div className="relative h-48 w-full overflow-hidden bg-muted">
            <img
              src={project.thumbnail}
              alt={`${project.title} thumbnail`}
              className="w-full h-full object-cover transition-transform duration-300 "
            />
          </div>
          <div className="p-6">
            <h3 className="font-bold text-lg text-foreground mb-2">{project.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.tech.map((t) => (
                <span key={t} className="px-2 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-mono">
                  {t}
                </span>
              ))}
            </div>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <Github size={16} /> View on GitHub <ExternalLink size={14} />
            </a>
          </div>
        </motion.div>
      ))}
    </div>

    <div className="text-center mt-10">
      <a
        href="https://github.com/rajsingh73"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border hover:bg-secondary transition-colors text-foreground font-medium"
      >
        View More Projects <ExternalLink size={16} />
      </a>
    </div>
  </SectionWrapper>
);

export default Projects;