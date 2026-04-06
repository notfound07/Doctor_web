import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Send, MapPin, Phone, Mail, Loader2 } from "lucide-react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function ContactSection() {
  const [ref, visible] = useScrollAnimation(0.1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim() || form.name.trim().length < 2) errs.name = "Name is required (min 2 characters)";
    if (!form.email.trim() && !form.phone.trim()) errs.contact = "Please provide an email or phone number";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email address";
    if (!form.message.trim() || form.message.trim().length < 5) errs.message = "Message is required (min 5 characters)";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await axios.post(`${BACKEND_URL}/api/contact`, {
        name: form.name.trim(),
        email: form.email.trim() || null,
        phone: form.phone.trim() || null,
        message: form.message.trim(),
      });
      toast.success("Message sent successfully!", {
        description: "We'll get back to you soon.",
      });
      setForm({ name: "", email: "", phone: "", message: "" });
      setErrors({});
    } catch (err) {
      const detail = err.response?.data?.detail || "Something went wrong. Please try again.";
      toast.error("Failed to send message", { description: detail });
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (errors.contact && (field === "email" || field === "phone")) {
      setErrors((prev) => ({ ...prev, contact: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-white"
      data-testid="contact-section"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-up ${visible ? "visible" : ""}`}
      >
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-[0.2em] text-[#0284C7] font-medium mb-3">
            Get In Touch
          </p>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-medium text-[#0F172A] tracking-tight"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Contact Us
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Info */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div>
              <h3 className="text-lg font-medium text-[#0F172A] mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>
                Visit Our Clinic
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Have questions or want to schedule an appointment? Fill out the form and we'll respond within 24 hours.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#3B82F6]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#0F172A]">Address</p>
                  <p className="text-sm text-[#475569]">123 Health Street, Medical District<br />New York, NY 10001</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[#3B82F6]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#0F172A]">Phone</p>
                  <p className="text-sm text-[#475569]">(555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-[#3B82F6]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#0F172A]">Email</p>
                  <p className="text-sm text-[#475569]">info@medicare-clinic.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-[#F9FAFB] border border-[#E2E8F0] p-6 sm:p-8 space-y-5"
              data-testid="contact-form"
            >
              <div>
                <Label htmlFor="name" className="text-[#0F172A] font-medium mb-1.5 block">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="John Doe"
                  className="h-11 bg-white border-[#E2E8F0] focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent rounded-xl"
                  data-testid="contact-input-name"
                />
                {errors.name && <p className="text-sm text-red-500 mt-1" data-testid="error-name">{errors.name}</p>}
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="email" className="text-[#0F172A] font-medium mb-1.5 block">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="john@example.com"
                    className="h-11 bg-white border-[#E2E8F0] focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent rounded-xl"
                    data-testid="contact-input-email"
                  />
                  {errors.email && <p className="text-sm text-red-500 mt-1" data-testid="error-email">{errors.email}</p>}
                </div>
                <div>
                  <Label htmlFor="phone" className="text-[#0F172A] font-medium mb-1.5 block">
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="(555) 123-4567"
                    className="h-11 bg-white border-[#E2E8F0] focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent rounded-xl"
                    data-testid="contact-input-phone"
                  />
                </div>
              </div>
              {errors.contact && <p className="text-sm text-red-500 -mt-2" data-testid="error-contact">{errors.contact}</p>}

              <div>
                <Label htmlFor="message" className="text-[#0F172A] font-medium mb-1.5 block">
                  Message *
                </Label>
                <Textarea
                  id="message"
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  placeholder="Tell us how we can help you..."
                  rows={5}
                  className="bg-white border-[#E2E8F0] focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent rounded-xl resize-none"
                  data-testid="contact-input-message"
                />
                {errors.message && <p className="text-sm text-red-500 mt-1" data-testid="error-message">{errors.message}</p>}
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="btn-lift w-full rounded-full bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white h-12 text-base"
                data-testid="contact-submit-button"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
