import { motion } from "framer-motion";
import { Clock, PieChart, FileText, Zap, Lightbulb, MapPin, Languages } from "lucide-react";
import phoneMockup from "@/assets/phone-mockup-ai.png";

const capabilities = [
  { icon: Clock, title: "Best Time to Visit", desc: "Predicts traffic and suggests slots with minimal wait times." },
  { icon: PieChart, title: "Plan Insights", desc: "Analyzes data usage to recommend cost-saving upgrades." },
  { icon: FileText, title: "Smart Billing", desc: "Line-item explanations for high bills and usage spikes." },
  { icon: Zap, title: "Instant Actions", desc: 'Shortcuts to "Upgrade Plan" or "Pay Bill" directly in chat.' },
];

const enhancements = [
  { icon: Lightbulb, title: "Proactive Tip", desc: "Tuesday mornings have 40% shorter wait times at your preferred branch." },
  { icon: MapPin, title: "Branch ETA", desc: "Real-time navigation and estimated arrival." },
  { icon: Languages, title: "Multilingual", desc: "Full Arabic and English support." },
];

const AISection = () => (
  <section className="py-24 bg-background relative overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Phone mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center order-2 lg:order-1"
        >
          <img
            src={phoneMockup}
            alt="AI Care Assistant"
            className="w-full max-w-xs drop-shadow-2xl"
          />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-1 lg:order-2"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">✨</span>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">AI-Powered</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Meet Your{" "}
            <span className="text-gradient-teal">AI Care Assistant</span>
          </h2>

          <p className="text-muted-foreground mt-4 text-lg max-w-lg">
            Beyond simple FAQs—get predictive insights, personalized recommendations, and instant resolutions.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-10">
            {capabilities.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-5"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-muted flex items-center justify-center mb-3">
                  <c.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-bold text-sm">{c.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{c.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="glass-card p-5 mt-6">
            <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-3">Smart Enhancements</p>
            <div className="grid sm:grid-cols-3 gap-3">
              {enhancements.map((e) => (
                <div key={e.title} className="flex items-start gap-2">
                  <e.icon className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold">{e.title}</p>
                    <p className="text-xs text-muted-foreground">{e.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AISection;
