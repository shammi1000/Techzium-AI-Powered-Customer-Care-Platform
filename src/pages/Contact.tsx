import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const contactInfo = [
  { icon: Mail, label: "Email", value: "hello@techzium.com" },
  { icon: Phone, label: "Phone", value: "+974 4000 0000" },
  { icon: MapPin, label: "Office", value: "Doha, Qatar" },
];

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }
    toast({ title: "Message sent!", description: "We'll get back to you within 24 hours." });
    setForm({ name: "", email: "", company: "", message: "" });
  };

  return (
    <>
      <Navbar />
      <main className="pt-16 overflow-hidden">
        {/* Hero */}
        <section className="py-24 bg-background relative">
          <div className="absolute -left-40 bottom-0 w-96 h-96 rounded-full bg-teal-muted opacity-40" />
          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-0.5 gradient-teal rounded-full" />
                <span className="text-primary font-semibold text-sm uppercase tracking-wider">Contact Us</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
                Let's Build the{" "}
                <span className="text-gradient-teal">Future Together</span>
              </h1>
              <p className="text-xl text-muted-foreground mt-6 max-w-xl leading-relaxed">
                Ready to transform your customer care experience? Book a demo or drop us a message.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Form + Info */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-[1fr_380px] gap-12 max-w-5xl mx-auto">
              <motion.form
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onSubmit={handleSubmit}
                className="glass-card p-8 md:p-10 space-y-6"
              >
                <h2 className="text-2xl font-bold mb-2">Book a Demo</h2>
                <p className="text-muted-foreground text-sm mb-6">Fill out the form and our team will reach out within 24 hours.</p>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                      placeholder="Your name"
                      maxLength={100}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                      placeholder="you@company.com"
                      maxLength={255}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1.5 block">Company</label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="Your company name"
                    maxLength={100}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-1.5 block">Message *</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                    placeholder="Tell us about your needs..."
                    maxLength={1000}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-full gradient-teal text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </motion.form>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="space-y-6"
              >
                {contactInfo.map((c) => (
                  <div key={c.label} className="glass-card p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-teal-muted flex items-center justify-center shrink-0">
                      <c.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{c.label}</p>
                      <p className="font-semibold">{c.value}</p>
                    </div>
                  </div>
                ))}

                <div className="dark-card p-6">
                  <h4 className="font-bold text-dark-foreground mb-2">Pilot Program</h4>
                  <p className="text-sm text-dark-foreground/60 leading-relaxed">
                    Join our pilot deployment in Muscat, Oman. Early partners get priority onboarding and custom integrations.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
