import { useState } from "react";
import { ArrowRight } from "lucide-react";
import AnimatedText from "./AnimatedText";
import FadeIn from "./FadeIn";
import GradientHoverText from "./GradientHoverText";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = "918762522830";
    const text = `*New Enquiry*%0A%0A*Name:* ${encodeURIComponent(formData.name)}%0A*Email:* ${encodeURIComponent(formData.email)}%0A*Subject:* ${encodeURIComponent(formData.subject)}%0A*Message:* ${encodeURIComponent(formData.message)}`;
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="section-padding section-spacing relative overflow-hidden">
      {/* Background gradient accent */}
      <div className="absolute top-0 left-0 w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, #4F04B7, #FF5900, transparent)" }}
      />
      {/* <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full opacity-[0.04]"
        style={{ background: "radial-gradient(circle, #4F04B7, transparent)" }}
      /> */}

      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <span className="editorial-label mb-4 block">Contact</span>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Left side */}
          <div className="md:col-span-5">
            <AnimatedText
              as="h2"
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-[1.1] mb-8"
              delay={0.1}
            >
              Let's Create Together
            </AnimatedText>

            <FadeIn delay={0.3}>
              <p className="text-sm text-muted-foreground leading-relaxed mb-10 max-w-sm">
                Whether it's event coverage, a brand shoot, or a cinematic project — I'd love to hear about your vision. Let's turn it into something extraordinary.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="space-y-4">
                <div>
                  <span className="editorial-label block mb-1">Phone</span>
                  <a href="tel:+918762522830" className="text-sm font-body hover:text-accent transition-colors">
                    +91 87625 22830
                  </a>
                </div>
                <div>
                  <span className="editorial-label block mb-1">Email</span>
                  <a href="mailto:suveerah007@gmail.com" className="text-sm font-body hover:text-accent transition-colors">
                    suveerah007@gmail.com
                  </a>
                </div>
                <div>
                  <span className="editorial-label block mb-1">Location</span>
                  <p className="text-sm font-body">Gundibail, Udupi — 576102</p>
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
                      className="w-full bg-transparent border-b border-border py-3 text-base font-body 
                                 focus:outline-none transition-colors placeholder:text-muted-foreground/50 appearance-none"
                      style={{ borderImage: "linear-gradient(90deg, hsl(var(--border)), hsl(var(--border))) 1" }}
                      onFocus={(e) => {
                        (e.target as HTMLElement).style.borderImage = "linear-gradient(90deg, #4F04B7, #FF5900) 1";
                      }}
                      onBlur={(e) => {
                        (e.target as HTMLElement).style.borderImage = "linear-gradient(90deg, hsl(var(--border)), hsl(var(--border))) 1";
                      }}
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
                      className="w-full bg-transparent border-b border-border py-3 text-base font-body 
                                 focus:outline-none transition-colors placeholder:text-muted-foreground/50 appearance-none"
                      style={{ borderImage: "linear-gradient(90deg, hsl(var(--border)), hsl(var(--border))) 1" }}
                      onFocus={(e) => {
                        (e.target as HTMLElement).style.borderImage = "linear-gradient(90deg, #4F04B7, #FF5900) 1";
                      }}
                      onBlur={(e) => {
                        (e.target as HTMLElement).style.borderImage = "linear-gradient(90deg, hsl(var(--border)), hsl(var(--border))) 1";
                      }}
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
                    className="w-full bg-transparent border-b border-border py-3 text-base font-body 
                               focus:outline-none transition-colors placeholder:text-muted-foreground/50 appearance-none"
                    style={{ borderImage: "linear-gradient(90deg, hsl(var(--border)), hsl(var(--border))) 1" }}
                    onFocus={(e) => {
                      (e.target as HTMLElement).style.borderImage = "linear-gradient(90deg, #4F04B7, #FF5900) 1";
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLElement).style.borderImage = "linear-gradient(90deg, hsl(var(--border)), hsl(var(--border))) 1";
                    }}
                    placeholder="What's this about?"
                    required
                    autoComplete="off"
                  />
                </div>

                <div>
                  <label className="editorial-label block mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full bg-transparent border-b border-border py-3 text-sm font-body resize-none
                               focus:outline-none transition-colors placeholder:text-muted-foreground/50 appearance-none"
                    style={{ borderImage: "linear-gradient(90deg, hsl(var(--border)), hsl(var(--border))) 1" }}
                    onFocus={(e) => {
                      (e.target as HTMLElement).style.borderImage = "linear-gradient(90deg, #4F04B7, #FF5900) 1";
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLElement).style.borderImage = "linear-gradient(90deg, hsl(var(--border)), hsl(var(--border))) 1";
                    }}
                    placeholder="Tell me about your project..."
                    required
                    autoComplete="off"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex items-center gap-3 mt-4 px-6 py-3 rounded-full text-sm font-body font-medium
                             text-white hover:gap-5 transition-all duration-300"
                  style={{ background: "linear-gradient(135deg, #4F04B7, #FF5900)" }}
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
