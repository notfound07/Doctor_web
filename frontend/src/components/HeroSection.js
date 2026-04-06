import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Shield, Heart } from "lucide-react";

const HIGHLIGHTS = [
  { icon: Clock, label: "Mon - Sat, 9am - 7pm" },
  { icon: Shield, label: "Certified Specialists" },
  { icon: Heart, label: "Patient-First Care" },
];

export default function HeroSection() {
  const [ref, visible] = useScrollAnimation(0.1);

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20"
      data-testid="hero-section"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1764727291644-5dcb0b1a0375?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MDV8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGxvYmJ5JTIwYnJpZ2h0fGVufDB8fHx8MTc3NTQ2Nzc3MHww&ixlib=rb-4.1.0&q=85')`,
        }}
      />
      <div className="hero-gradient absolute inset-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-24">
        <div
          ref={ref}
          className={`max-w-2xl animate-fade-up ${visible ? "visible" : ""}`}
        >
          <p className="text-sm uppercase tracking-[0.2em] text-[#0284C7] font-medium mb-4">
            Your Trusted Healthcare Partner
          </p>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-light text-[#0F172A] tracking-tight leading-tight mb-6"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Quality Care,{" "}
            <span className="font-semibold text-[#1E3A8A]">Close to Home</span>
          </h1>

          <p className="text-base sm:text-lg text-[#475569] leading-relaxed mb-8 max-w-lg">
            Comprehensive medical consultations and treatments delivered with
            compassion. Walk in or schedule an appointment — we're here for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button
              onClick={scrollToContact}
              className="btn-lift rounded-full bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white px-8 h-12 text-base"
              data-testid="hero-cta-button"
            >
              Book an Appointment
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
            <Button
              onClick={() =>
                document
                  .querySelector("#services")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              variant="outline"
              className="rounded-full border-[#E2E8F0] text-[#475569] hover:text-[#1E3A8A] hover:border-[#3B82F6] px-8 h-12 text-base"
              data-testid="hero-services-button"
            >
              Our Services
            </Button>
          </div>

          {/* Highlights */}
          <div className="flex flex-wrap gap-6">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-[#475569]">
                <div className="w-8 h-8 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-[#3B82F6]" />
                </div>
                <span className="text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
