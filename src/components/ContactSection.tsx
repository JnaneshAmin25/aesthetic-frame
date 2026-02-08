import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Send } from "lucide-react";
import AnimatedText from "./AnimatedText";
import FadeIn from "./FadeIn";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const lineRef = useRef(null);
  const lineInView = useInView(lineRef, { once: true, margin: "-100px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding section-spacing bg-secondary">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <span className="editorial-label mb-4 block">Contact</span>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Left side - headline */}
          <div className="md:col-span-5">
            <AnimatedText
              as="h2"
              className="text-4xl md:text-5xl lg:text-6xl font-display leading-[1.1] mb-8"
              delay={0.1}
            >
              Let's Create Together
            </AnimatedText>

            <FadeIn delay={0.3}>
              <p className="text-sm text-muted-foreground leading-relaxed mb-10 max-w-sm">
                Whether it's a wedding, a brand shoot, or a cinematic project — 
                I'd love to hear about your vision. Let's turn it into something beautiful.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="space-y-4">
                <div>
                  <span className="editorial-label block mb-1">Email</span>
                  <a href="mailto:hello@arialens.com" className="text-sm font-body hover:text-accent transition-colors">
                    hello@arialens.com
                  </a>
                </div>
                <div>
                  <span className="editorial-label block mb-1">Instagram</span>
                  <a href="#" className="text-sm font-body hover:text-accent transition-colors">
                    @arialens.studio
                  </a>
                </div>
                <div>
                  <span className="editorial-label block mb-1">Location</span>
                  <p className="text-sm font-body">New York, NY</p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right side - form */}
          <div className="md:col-span-7 md:pl-8">
            <FadeIn delay={0.3}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="editorial-label block mb-2">Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent border-b border-border py-3 text-sm font-body 
                                 focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/50"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label className="editorial-label block mb-2">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent border-b border-border py-3 text-sm font-body 
                                 focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/50"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="editorial-label block mb-2">Subject</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-transparent border-b border-border py-3 text-sm font-body 
                               focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/50"
                    placeholder="What's this about?"
                    required
                  />
                </div>

                <div>
                  <label className="editorial-label block mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full bg-transparent border-b border-border py-3 text-sm font-body resize-none
                               focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/50"
                    placeholder="Tell me about your project..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="group flex items-center gap-3 mt-4 font-body text-sm tracking-[0.15em] uppercase 
                             hover:gap-5 transition-all duration-300"
                >
                  Send Message
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
