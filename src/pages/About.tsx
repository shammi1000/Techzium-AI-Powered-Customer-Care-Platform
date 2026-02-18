import { motion } from "framer-motion";
import { Target, Eye, Users, Award, Globe, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const stats = [
  { value: "50+", label: "Team Members" },
  { value: "3", label: "Countries" },
  { value: "1M+", label: "Users Served" },
  { value: "99.9%", label: "Uptime" },
];

const values = [
  { icon: Users, title: "Customer First", desc: "Every decision starts with how it impacts the end user experience." },
  { icon: Award, title: "Excellence", desc: "We set the bar high and continually push boundaries in telecom innovation." },
  { icon: Globe, title: "Local Expertise", desc: "Deep understanding of Gulf region telecom needs and cultural nuances." },
  { icon: Zap, title: "Innovation", desc: "Leveraging AI and cutting-edge tech to transform customer care." },
];

const team = [
  { name: "Ahmed Al-Rashid", role: "CEO & Founder", initials: "AR" },
  { name: "Sara Al-Thani", role: "CTO", initials: "ST" },
  { name: "Khalid Mansoor", role: "Head of AI", initials: "KM" },
  { name: "Fatima Noor", role: "VP Product", initials: "FN" },
];

const About = () => (
  <>
    <Navbar />
    <main className="pt-16 overflow-hidden">
      {/* Hero */}
      <section className="py-24 bg-background relative">
        <div className="absolute -left-40 top-20 w-96 h-96 rounded-full bg-teal-muted opacity-40" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-0.5 gradient-teal rounded-full" />
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">About Us</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Transforming Telecom{" "}
              <span className="text-gradient-teal">Customer Care</span>
            </h1>
            <p className="text-xl text-muted-foreground mt-6 max-w-xl leading-relaxed">
              Techzium was founded with a single mission: eliminate wait times and empower telecom customers with AI-driven self-service tools.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 gradient-dark text-dark-foreground">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl font-extrabold text-gradient-teal">{s.value}</p>
                <p className="text-sm text-dark-foreground/60 mt-2">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10"
          >
            <div className="w-14 h-14 rounded-2xl bg-teal-muted flex items-center justify-center mb-6">
              <Target className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To revolutionize telecom customer service across the Gulf region through intelligent automation, eliminating frustrating wait times and putting customers in control of their experience.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10"
          >
            <div className="w-14 h-14 rounded-2xl bg-teal-muted flex items-center justify-center mb-6">
              <Eye className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              A world where every telecom interaction is instant, personal, and effortless — powered by AI that truly understands customer needs and delivers solutions in real-time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-extrabold">Our Core Values</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-teal-muted flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-bold mb-2">{v.title}</h4>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-extrabold">Leadership Team</h2>
            <p className="text-muted-foreground mt-4">The people driving the future of telecom customer care.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {team.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 text-center"
              >
                <div className="w-16 h-16 rounded-full gradient-teal flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-lg">
                  {t.initials}
                </div>
                <h4 className="font-bold">{t.name}</h4>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default About;
