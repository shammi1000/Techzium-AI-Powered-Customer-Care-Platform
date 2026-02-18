import { motion } from "framer-motion";
import { CalendarCheck, Bot, Clock, Zap } from "lucide-react";
import phoneMockup from "@/assets/phone-mockup-hero.png";

const features = [
  { icon: CalendarCheck, title: "Smart Booking", desc: "Book visits instantly" },
  { icon: Bot, title: "AI Assistant", desc: "24/7 instant help" },
  { icon: Clock, title: "Wait Times", desc: "Live branch tracking" },
  { icon: Zap, title: "Fastest Branch", desc: "Route optimization" },
];

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden bg-background">
    {/* Decorative circle */}
    <div className="absolute -right-40 top-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-teal-muted opacity-50" />
    
    <div className="container mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center relative z-10">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg gradient-teal flex items-center justify-center text-primary-foreground font-bold text-sm">
            QT
          </div>
          <span className="text-muted-foreground font-medium">Qatar Telecom</span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
          Customer Care{" "}
          <span className="text-gradient-teal">Reimagined</span>
        </h1>

        <div className="w-16 h-1 gradient-teal rounded-full mt-6 mb-6" />

        <p className="text-xl text-muted-foreground max-w-md leading-relaxed">
          AI-powered assistance. Faster service. Zero waiting time.
        </p>

        <div className="grid grid-cols-2 gap-5 mt-10 max-w-md">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-muted flex items-center justify-center">
                <f.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm">{f.title}</p>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-dark text-dark-foreground text-sm font-medium"
        >
          <span className="w-2 h-2 rounded-full gradient-teal" />
          Pilot Deployment: <span className="text-gradient-teal font-bold">Muscat, Oman</span>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex justify-center"
      >
        <img
          src={phoneMockup}
          alt="Customer Care App"
          className="w-full max-w-sm drop-shadow-2xl"
        />
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
