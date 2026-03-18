import { useState } from "react";
import logo from "@/assets/logo.jpg";
import { Shield, FileCheck, Scale, Users, ArrowRight, Globe, BookOpen, Landmark, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactForm = () => {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [sending, setSending] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({ title: "Please enter a valid email address", variant: "destructive" });
      return;
    }

    const subject = encodeURIComponent(`Enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${form.company.trim()}\n\n${message}`
    );
    window.location.href = `mailto:contact@finteco.co.uk?subject=${subject}&body=${body}`;
    toast({ title: "Opening your email client…" });
    setForm({ name: "", email: "", company: "", message: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-xl p-6 border border-border space-y-4">
      <h3 className="text-lg font-semibold text-foreground mb-2">Send us a message</h3>
      <Input
        placeholder="Your name *"
        maxLength={100}
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <Input
        type="email"
        placeholder="Email address *"
        maxLength={255}
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <Input
        placeholder="Company name"
        maxLength={100}
        value={form.company}
        onChange={(e) => setForm({ ...form, company: e.target.value })}
      />
      <Textarea
        placeholder="Your message *"
        maxLength={1000}
        rows={4}
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
      />
      <Button type="submit" className="w-full rounded-full">
        Send Message <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </form>
  );
};

const services = [
  {
    icon: Shield,
    title: "FCA Application Support",
    description:
      "Navigate the UK's Financial Conduct Authority registration process for stablecoin issuers and service providers.",
  },
  {
    icon: FileCheck,
    title: "AML/KYC Frameworks",
    description:
      "Build robust Anti-Money Laundering and Know Your Customer programs tailored to stablecoin operations.",
  },
  {
    icon: Scale,
    title: "Regulatory Strategy",
    description:
      "Stay ahead of evolving UK stablecoin regulation including the Financial Services and Markets Act provisions.",
  },
  {
    icon: Landmark,
    title: "Safeguarding Compliance",
    description: "Ensure your reserve backing and custody arrangements meet UK prudential requirements.",
  },
  {
    icon: Globe,
    title: "Cross-Border Frameworks",
    description: "Navigate international regulatory interplay for stablecoins operating across UK and global markets.",
  },
  {
    icon: BookOpen,
    title: "Ongoing Compliance Monitoring",
    description: "Continuous regulatory surveillance and reporting to maintain your authorisation and good standing.",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Company logo" className="h-10 w-10 object-contain" />
            <span className="font-bold text-lg text-foreground tracking-tight">Finteco</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#services" className="hover:text-foreground transition-colors">
              Services
            </a>
            <a href="#contact" className="hover:text-foreground transition-colors">
              Contact
            </a>
          </div>
          <Button size="sm" className="rounded-full">
            Get Started <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-8">
            <Shield className="h-4 w-4" />
            UK Stablecoin Regulation Specialists
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-foreground leading-tight tracking-tight mb-6">
            Navigate UK Stablecoin
            <span className="text-primary"> Compliance</span> with Confidence
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Expert regulatory guidance for stablecoin issuers, exchanges, and payment providers operating under the UK's
            evolving digital asset framework.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="rounded-full text-base px-8">
              Book a Consultation <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full text-base px-8">
              View Our Services
            </Button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-6 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Comprehensive compliance solutions purpose-built for the UK stablecoin ecosystem.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="bg-card rounded-xl p-6 border border-border hover:border-primary/40 hover:shadow-lg transition-all group"
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <s.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 bg-primary/5">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <Users className="h-12 w-12 text-primary mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Ready to Get Compliant?</h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Whether you're launching a new stablecoin or adapting to UK regulatory changes, our team is here to guide
              you every step of the way.
            </p>
            <div className="flex items-center gap-3 text-muted-foreground">
              <Mail className="h-5 w-5 text-primary" />
              <a href="mailto:contact@finteco.co.uk" className="hover:text-foreground transition-colors">
                contact@finteco.co.uk
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Company logo" className="h-8 w-8 object-contain" />
            <span className="font-semibold text-foreground">Finteco</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Finteco. All rights reserved. Registered in Northern Ireland.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
