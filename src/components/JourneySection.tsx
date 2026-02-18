import { motion } from "framer-motion";
import { CheckSquare, History, Crown, Shield } from "lucide-react";

const journeySteps = [
  {
    num: "01",
    icon: CheckSquare,
    title: "One-Tap Actions",
    desc: "Check-In or Reschedule instantly. No calls needed.",
  },
  {
    num: "02",
    icon: History,
    title: "Smart History",
    desc: "Track past visits and rate service quality.",
  },
  {
    num: "03",
    icon: Crown,
    title: "Loyalty Program",
    desc: "Earn points and redeem rewards directly in-app.",
  },
  {
    num: "04",
    icon: Shield,
    title: "Secure Profile",
    desc: "Manage preferences, privacy, and notifications.",
  },
];

const JourneySection = () => (
  <section className="py-24 bg-background relative overflow-hidden">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="text-xl">🧭</span>
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">User Experience</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold">Seamless Journey & Loyalty</h2>
        <p className="text-muted-foreground mt-4 text-lg max-w-xl mx-auto">
          From booking to rewards, enjoy a unified and intuitive experience.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {journeySteps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-7 text-center relative group hover:shadow-lg transition-all"
          >
            <span className="absolute top-3 right-4 text-5xl font-extrabold text-primary/5 group-hover:text-primary/10 transition-colors">
              {step.num}
            </span>
            <div className="w-14 h-14 rounded-2xl bg-teal-muted flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
              <step.icon className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">{step.title}</h3>
            <p className="text-sm text-muted-foreground">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default JourneySection;
