import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Stethoscope, HeartPulse, Pill } from "lucide-react";

const SERVICES = [
  {
    icon: Stethoscope,
    title: "General Checkup",
    description:
      "Comprehensive health screenings and preventive care to keep you at your best. Includes vitals, blood work review, and wellness assessment.",
    image:
      "https://images.unsplash.com/photo-1758691462123-8a17ae95d203?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwyfHxtZWRpY2FsJTIwY29uc3VsdGF0aW9uJTIwc3RldGhvc2NvcGV8ZW58MHx8fHwxNzc1NDY3NzYyfDA&ixlib=rb-4.1.0&q=85",
    alt: "Doctor checking patient blood pressure",
  },
  {
    icon: HeartPulse,
    title: "Consultation",
    description:
      "One-on-one consultations to discuss your symptoms, medical history, and treatment options. We listen first, then advise.",
    image:
      "https://images.unsplash.com/photo-1758691462666-6470b740f544?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjh8MHwxfHNlYXJjaHwyfHxjYXJpbmclMjBkb2N0b3IlMjB3aXRoJTIwcGF0aWVudHxlbnwwfHx8fDE3NzU0Njc3NjJ8MA&ixlib=rb-4.1.0&q=85",
    alt: "Doctor consulting with patient",
  },
  {
    icon: Pill,
    title: "Basic Treatments",
    description:
      "From minor infections to chronic condition management, we provide effective treatment plans with follow-up support.",
    image:
      "https://images.unsplash.com/photo-1758691463198-dc663b8a64e4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwY29uc3VsdGF0aW9uJTIwc3RldGhvc2NvcGV8ZW58MHx8fHwxNzc1NDY3NzYyfDA&ixlib=rb-4.1.0&q=85",
    alt: "Doctor writing treatment notes",
  },
];

export default function ServicesSection() {
  const [ref, visible] = useScrollAnimation(0.1);

  return (
    <section
      id="services"
      className="py-20 sm:py-28 bg-[#F9FAFB]"
      data-testid="services-section"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-up ${visible ? "visible" : ""}`}
      >
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-[0.2em] text-[#0284C7] font-medium mb-3">
            What We Offer
          </p>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-medium text-[#0F172A] tracking-tight"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Our Medical Services
          </h2>
        </div>

        <div className={`grid md:grid-cols-3 gap-8 stagger-children ${visible ? "visible" : ""}`}>
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="glass-card group rounded-3xl bg-white/70 backdrop-blur-xl border border-white/40 overflow-hidden shadow-sm"
                data-testid={`service-card-${service.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="service-img-wrapper h-52">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#3B82F6]" />
                    </div>
                    <h3
                      className="text-xl font-medium text-[#0F172A]"
                      style={{ fontFamily: "Outfit, sans-serif" }}
                    >
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
