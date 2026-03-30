import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const certs = [
  { title: "GFG 160", link: "https://www.geeksforgeeks.org/certificate/389f76ea5724e5f9cab2d188d1e0478f" },
  { title: "Cloud Computing – NPTEL", link: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS11S153730230504247203" },
  { title: "Java Programming", link: "https://lpucolab438.examly.io/certificate/U2FsdGVkX1%2B8bxsmcC0%2F5H2O%2F4pqh73g3da2DfNGPcQ%3D" },
  { title: "Soft Skills", link: "https://www.geeksforgeeks.org/certificate/9039180fe7a94dce9f809cefc47e305f" },
];

const Certifications = () => (
  <SectionWrapper id="certifications">
    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-foreground">
      <span className="gradient-text">Certifications</span>
    </h2>
    <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
      Professional certifications and training
    </p>

    <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
      {certs.map((cert, i) => (
        <motion.a
          key={cert.title}
          href={cert.link}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className="flex items-start gap-4 p-5 rounded-xl bg-card border border-border hover:border-primary/50 transition-all group hover:shadow-lg hover:shadow-primary/5"
        >
          <div className="p-2 rounded-lg gradient-bg flex-shrink-0 mt-0.5">
            <Award size={20} className="text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
              {cert.title}
            </h3>
            <span className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              View Certificate <ExternalLink size={12} />
            </span>
          </div>
        </motion.a>
      ))}
    </div>
  </SectionWrapper>
);

export default Certifications;
