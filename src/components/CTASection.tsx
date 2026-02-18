import { motion } from "framer-motion";
import { CalendarCheck, FileText, Phone, Globe, Mail, Search, Laptop, Rocket } from "lucide-react";

const nextSteps = [
  { icon: Search, title: "Discovery Workshop", desc: "Requirements gathering (1-2 days)" },
  { icon: Laptop, title: "Clickable Prototype", desc: "Validation with your data (2 weeks)" },
  { icon: Rocket, title: "Phased Rollout", desc: "Training & Pilot Launch" },
];

const CTASection = () => (
  <section className="gradient-dark text-dark-foreground">
    <div className="container mx-auto px-6 py-24">
      <div className="grid lg:grid-cols-2 gap-16">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg gradient-teal flex items-center justify-center text-primary-foreground font-bold text-sm">
              QT
            </div>
            <span className="text-dark-foreground/60 font-medium">TechZium Solutions</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Transforming Ideas Into{" "}
            <span className="text-gradient-teal">Digital Excellence</span>
          </h2>

          <p className="text-dark-foreground/60 mt-6 text-lg max-w-lg">
            Ready to revolutionize customer care in Oman? Let's build the future of telecom service together.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl gradient-teal text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
              <CalendarCheck className="w-5 h-5" />
              Book a Demo
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-dark-foreground font-semibold hover:bg-white/5 transition-colors">
              <FileText className="w-5 h-5" />
              Request Proposal
            </button>
          </div>

          <div className="flex flex-wrap gap-6 mt-12 text-sm text-dark-foreground/50">
            <span className="flex items-center gap-2"><Globe className="w-4 h-4" /> www.techziumsolutions.com</span>
            <span className="flex items-center gap-2"><Mail className="w-4 h-4" /> hello@techzium.com</span>
            <span className="flex items-center gap-2"><Phone className="w-4 h-4" /> +974 4400 0000</span>
          </div>
        </motion.div>

        {/* Right - Rollout & Next Steps */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="dark-card p-8 mb-8">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Rocket className="w-5 h-5 text-primary" />
              Rollout Strategy: Oman
            </h3>
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full gradient-teal" />
                <span className="text-xs mt-2 font-medium">Muscat (Pilot)</span>
              </div>
              <div className="flex-1 h-px bg-white/20 relative">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-r border-t border-white/20 rotate-45" />
              </div>
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-white/20" />
                <span className="text-xs mt-2 text-dark-foreground/50">Sohar & Salalah</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6">Next Steps</h3>
            <div className="space-y-6">
              {nextSteps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-full border border-white/15 flex items-center justify-center shrink-0 relative">
                    <step.icon className="w-5 h-5 text-primary" />
                    {i < nextSteps.length - 1 && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-px h-6 bg-white/10" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold">{step.title}</h4>
                    <p className="text-sm text-dark-foreground/50 mt-0.5">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default CTASection;
