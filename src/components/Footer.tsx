import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="gradient-dark text-dark-foreground py-16">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg gradient-teal flex items-center justify-center text-primary-foreground font-bold text-sm">
              QT
            </div>
            <span className="font-bold text-lg">Techzium</span>
          </div>
          <p className="text-sm text-dark-foreground/60 leading-relaxed">
            AI-powered customer care solutions for telecom operators in the Gulf region.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Navigation</h4>
          <ul className="space-y-2 text-sm text-dark-foreground/60">
            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-dark-foreground/60">
            <li>New SIM Card</li>
            <li>Bill Payment</li>
            <li>Plan Upgrade</li>
            <li>Internet Setup</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-dark-foreground/60">
            <li>hello@techzium.com</li>
            <li>+974 4000 0000</li>
            <li>Doha, Qatar</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs text-dark-foreground/40">
        © {new Date().getFullYear()} Techzium. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
