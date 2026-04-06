import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Award, Users, CalendarCheck } from "lucide-react";

const STATS = [
  { icon: Users, value: "5,000+", label: "Happy Patients" },
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: CalendarCheck, value: "98%", label: "Satisfaction Rate" },
];

export default function AboutSection() {
  const [ref, visible] = useScrollAnimation(0.1);

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-white"
      data-testid="about-section"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-up ${visible ? "visible" : ""}`}
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1758691463582-11aea602cd4a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwyfHxkb2N0b3IlMjBvZmZpY2UlMjBjbGVhbnxlbnwwfHx8fDE3NzU0Njc3NzB8MA&ixlib=rb-4.1.0&q=85"
                alt="Smiling doctor standing with arms crossed"
                className="w-full h-[400px] lg:h-[520px] object-cover"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-2 sm:right-4 bg-white/90 backdrop-blur-xl rounded-2xl p-5 shadow-lg border border-[#E2E8F0]">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center">
                  <Award className="w-5 h-5 text-[#3B82F6]" />
                </div>
                <div>
                  <p className="text-xl font-semibold text-[#0F172A]" style={{ fontFamily: "Outfit, sans-serif" }}>
                    Board Certified
                  </p>
                  <p className="text-xs text-[#475569]">General Practice</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#0284C7] font-medium mb-3">
              About Our Practice
            </p>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-medium text-[#0F172A] tracking-tight mb-6"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Dedicated to Your Health <br />& Well-being
            </h2>
            <p className="text-base text-[#475569] leading-relaxed mb-4">
              With over 15 years of experience in general practice, Dr. Sarah
              Mitchell and her team are committed to providing personalized,
              evidence-based care for patients of all ages.
            </p>
            <p className="text-base text-[#475569] leading-relaxed mb-8">
              Our clinic combines modern medical expertise with a warm,
              patient-first approach. From routine checkups to specialized
              consultations, we ensure every visit is thorough, transparent, and
              tailored to your needs.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {STATS.map(({ icon: Icon, value, label }) => (
                <div key={label} className="text-center p-4 rounded-2xl bg-[#F9FAFB] border border-[#E2E8F0]">
                  <Icon className="w-5 h-5 text-[#3B82F6] mx-auto mb-2" />
                  <p className="text-xl font-semibold text-[#0F172A]" style={{ fontFamily: "Outfit, sans-serif" }}>
                    {value}
                  </p>
                  <p className="text-xs text-[#475569] mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
