import { motion } from "framer-motion";
import { Users, RotateCw, EyeOff, ShieldAlert, Smartphone, BarChart3, Bot } from "lucide-react";

const challenges = [
  { icon: Users, title: "Long Queues & Waiting", desc: "Customers face unpredictable wait times and crowded branches, leading to frustration." },
  { icon: RotateCw, title: "Multiple Trips", desc: "Lack of clear requirements often forces customers to make repeat visits for simple requests." },
  { icon: EyeOff, title: "Limited Visibility", desc: "No real-time insight into branch load or service duration estimates before arrival." },
  { icon: ShieldAlert, title: "Inconsistent Experience", desc: "Varied plan recommendations and lack of clarity on billing questions." },
];

const solutions = [
  { icon: Smartphone, title: "Unified App Experience", desc: "One seamless app to book, check-in, reschedule, and manage services instantly." },
  { icon: BarChart3, title: "Real-Time Intelligence", desc: 'Live wait times and "Fastest Branch" suggestions to optimize visits.' },
  { icon: Bot, title: "AI Care Assistant", desc: "Instant answers, personalized plan guidance, and smart billing explanations." },
];

const impacts = [
  { value: "-30%", label: "Wait Time" },
  { value: "+50%", label: "CSAT Score" },
  { value: "-20%", label: "Congestion" },
];

const ChallengeSection = () => (
  <section className="relative">
    <div className="grid lg:grid-cols-2 min-h-screen">
      {/* Left - dark side */}
      <div className="gradient-dark text-dark-foreground p-12 lg:p-20 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5 text-destructive" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold">The Challenge</h2>
          </div>
          <div className="w-12 h-1 bg-destructive rounded-full mb-10" />
        </motion.div>

        <div className="space-y-8">
          {challenges.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4"
            >
              <div className="w-12 h-12 rounded-full border border-white/15 flex items-center justify-center shrink-0">
                <c.icon className="w-5 h-5 text-destructive/70" />
              </div>
              <div>
                <h3 className="font-bold text-lg">{c.title}</h3>
                <p className="text-sm text-dark-foreground/60 mt-1">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right - light side */}
      <div className="bg-background p-12 lg:p-20 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-teal-muted flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold">Our Solution</h2>
          </div>
          <div className="w-12 h-1 gradient-teal rounded-full mb-10" />
        </motion.div>

        <div className="space-y-8 mb-12">
          {solutions.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 flex gap-4 items-start"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-muted flex items-center justify-center shrink-0">
                <s.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg">{s.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full gradient-teal text-primary-foreground text-sm font-semibold mb-5">
            Expected Impact
          </span>
          <div className="grid grid-cols-3 gap-4">
            {impacts.map((imp) => (
              <div key={imp.label} className="glass-card p-5 text-center">
                <p className="text-3xl font-extrabold text-gradient-teal">{imp.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{imp.label}</p>
                <div className="w-full h-1 gradient-teal rounded-full mt-3" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default ChallengeSection;
