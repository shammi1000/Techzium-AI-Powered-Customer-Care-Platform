import { motion } from "framer-motion";
import { CreditCard, Smartphone, Receipt, TrendingUp, Wifi, Gauge, ShoppingBag, Wrench, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  {
    icon: Smartphone,
    name: "New SIM Card",
    time: "15 min",
    price: "Free",
    desc: "Get a new SIM card activated instantly. Choose your number, pick a plan, and walk out connected.",
    features: ["Instant activation", "Number selection", "Plan bundling", "eSIM support"],
  },
  {
    icon: CreditCard,
    name: "SIM Replacement",
    time: "10 min",
    price: "20 QAR",
    desc: "Lost or damaged SIM? We'll transfer your number to a fresh card with zero downtime.",
    features: ["Same number retention", "Data backup", "Quick verification", "eSIM migration"],
  },
  {
    icon: Receipt,
    name: "Bill Payment",
    time: "10 min",
    price: "Free",
    desc: "Pay bills in-app or in-store. Set up auto-pay and never miss a payment again.",
    features: ["Auto-pay setup", "Split payments", "Payment history", "Receipt download"],
  },
  {
    icon: TrendingUp,
    name: "Plan Upgrade",
    time: "20 min",
    price: "Free",
    desc: "Upgrade your plan with AI-recommended options based on your actual usage patterns.",
    features: ["AI recommendations", "Usage analysis", "No downtime", "Instant switch"],
  },
  {
    icon: Wifi,
    name: "Internet Setup",
    time: "30 min",
    price: "100 QAR",
    desc: "Full home internet setup including router configuration and speed optimization.",
    features: ["Router config", "Speed optimization", "Mesh setup", "Parental controls"],
  },
  {
    icon: Gauge,
    name: "Speed Upgrade",
    time: "15 min",
    price: "Free",
    desc: "Boost your internet speed. Our team will optimize your connection for peak performance.",
    features: ["Speed test", "Line optimization", "Hardware check", "Performance guarantee"],
  },
  {
    icon: ShoppingBag,
    name: "Device Purchase",
    time: "25 min",
    price: "Varies",
    desc: "Browse and purchase the latest devices with installment plans and trade-in options.",
    features: ["Installment plans", "Trade-in value", "Device insurance", "Data transfer"],
  },
  {
    icon: Wrench,
    name: "Device Repair",
    time: "45 min",
    price: "50 QAR+",
    desc: "Expert device repair with genuine parts and warranty on all repairs performed.",
    features: ["Genuine parts", "Repair warranty", "Loaner devices", "Express repair"],
  },
];

const Services = () => (
  <>
    <Navbar />
    <main className="pt-16 overflow-hidden">
      {/* Hero */}
      <section className="py-24 bg-background relative">
        <div className="absolute -right-40 top-10 w-96 h-96 rounded-full bg-teal-muted opacity-40" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-0.5 gradient-teal rounded-full" />
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Services</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Everything You Need,{" "}
              <span className="text-gradient-teal">One Platform</span>
            </h1>
            <p className="text-xl text-muted-foreground mt-6 max-w-xl leading-relaxed">
              From SIM cards to device repairs — manage all your telecom needs with transparent pricing and real-time ETAs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="space-y-8 max-w-5xl mx-auto">
            {services.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-8 grid md:grid-cols-[auto_1fr_auto] gap-8 items-start"
              >
                <div className="w-16 h-16 rounded-2xl bg-teal-muted flex items-center justify-center shrink-0">
                  <s.icon className="w-8 h-8 text-primary" />
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-2">{s.name}</h3>
                  <p className="text-muted-foreground mb-4">{s.desc}</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-right space-y-2 shrink-0">
                  <div className="text-xs text-muted-foreground">🕐 {s.time}</div>
                  <div className="text-sm font-bold text-primary">{s.price}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default Services;
