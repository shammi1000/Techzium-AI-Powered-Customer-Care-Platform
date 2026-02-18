import { motion } from "framer-motion";
import { CreditCard, Smartphone, Receipt, TrendingUp, Wifi, Gauge, ShoppingBag, Wrench } from "lucide-react";

const services = [
  { icon: Smartphone, name: "New SIM Card", time: "15 min", price: null },
  { icon: CreditCard, name: "SIM Replacement", time: "10 min", price: "20 QAR" },
  { icon: Receipt, name: "Bill Payment", time: "10 min", price: null },
  { icon: TrendingUp, name: "Plan Upgrade", time: "20 min", price: null },
  { icon: Wifi, name: "Internet Setup", time: "30 min", price: "100 QAR" },
  { icon: Gauge, name: "Speed Upgrade", time: "15 min", price: null },
  { icon: ShoppingBag, name: "Device Purchase", time: "25 min", price: null },
  { icon: Wrench, name: "Device Repair", time: "45 min", price: "50 QAR" },
];

const ServicesSection = () => (
  <section className="py-24 bg-background relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-teal-muted opacity-30 -translate-y-1/2 translate-x-1/2" />

    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-0.5 gradient-teal rounded-full" />
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Service Catalog</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold">Key Services at a Glance</h2>
        <p className="text-muted-foreground mt-4 text-lg max-w-xl mx-auto">
          Manage everything from your phone. Clear durations and transparent pricing.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
        {services.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="glass-card p-6 hover:shadow-md transition-shadow group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-muted flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <s.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold">{s.name}</h3>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                🕐 {s.time}
              </span>
              {s.price && (
                <span className="text-xs px-2 py-0.5 rounded-full border border-primary/30 text-primary font-medium">
                  {s.price}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
