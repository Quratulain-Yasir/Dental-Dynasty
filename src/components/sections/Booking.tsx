"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const services = [
  "Teeth Whitening",
  "Braces & Invisible Aligners",
  "Hollywood Smile & Veneers",
  "Root Canal Treatment",
  "Dental Implants",
  "Zirconia Crown & Bridge",
  "Scaling & Polishing",
  "CAD CAM & Smile Makeover",
  "Surgical Extraction & Cyst Removal",
  "Composite & Laser Filling",
  "Denture & Apicoectomy",
  "Extraction & Crown",
];

export default function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?\d{10,15}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Enter a valid phone number";
    }
    if (!formData.service) newErrors.service = "Please select a service";
    if (!formData.date) newErrors.date = "Please select a preferred date";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Build WhatsApp message
    const whatsappMsg = encodeURIComponent(
      `Hi, I want to book an appointment at Dynasty Dental Solutions.%0A%0A` +
        `*Name:* ${formData.name}%0A` +
        `*Phone:* ${formData.phone}%0A` +
        `*Service:* ${formData.service}%0A` +
        `*Preferred Date:* ${formData.date}%0A` +
        (formData.message ? `*Message:* ${formData.message}%0A` : "")
    );

    const whatsappUrl = `https://wa.me/923061521205?text=${whatsappMsg}`;

    // Open WhatsApp
    window.open(whatsappUrl, "_blank");
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: "", phone: "", service: "", date: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="booking" className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* LEFT — Info & Trust */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-8"
          >
            {/* TAG */}
            <div className="inline-flex items-center gap-2 w-fit">
              <div className="w-8 h-0.5 bg-[#2E86C1]" />
              <span className="text-[#2E86C1] text-sm font-medium tracking-wide uppercase">
                Book Appointment
              </span>
            </div>

            {/* HEADING */}
            <h2 className="text-4xl lg:text-5xl font-bold text-[#1A1A2E] leading-[1.1] tracking-tight">
              Ready to Get Your{" "}
              <span className="text-[#1B4F72]">Perfect Smile?</span>
            </h2>

            <p className="text-[#4A5568] text-base leading-relaxed max-w-md">
              Fill out the form and we will confirm your appointment via WhatsApp.
              Our team is available 24/7 to assist you.
            </p>

            {/* CONTACT CARDS */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 p-4 bg-[#F4F9FF] rounded-xl">
                <div className="w-12 h-12 bg-[#1B4F72] rounded-xl flex items-center justify-center text-white text-xl">
                  📞
                </div>
                <div>
                  <p className="text-[#1A1A2E] font-semibold text-sm">Call Us</p>
                  <a
                    href="tel:+923061521205"
                    className="text-[#2E86C1] text-sm hover:underline"
                  >
                    +92 306 1521205
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-[#F4F9FF] rounded-xl">
                <div className="w-12 h-12 bg-[#1B4F72] rounded-xl flex items-center justify-center text-white text-xl">
                  📍
                </div>
                <div>
                  <p className="text-[#1A1A2E] font-semibold text-sm">Visit Us</p>
                  <p className="text-[#4A5568] text-sm">
                    Shop No 2, E Block Market, Eden Valley Canal Road, Faisalabad
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-[#F4F9FF] rounded-xl">
                <div className="w-12 h-12 bg-[#1B4F72] rounded-xl flex items-center justify-center text-white text-xl">
                  🕐
                </div>
                <div>
                  <p className="text-[#1A1A2E] font-semibold text-sm">Working Hours</p>
                  <p className="text-[#4A5568] text-sm">Open 24 Hours, 7 Days a Week</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-[#F4F9FF] rounded-3xl p-8 lg:p-10 border border-gray-100"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                  ✅
                </div>
                <h3 className="text-[#1A1A2E] font-bold text-xl mb-2">
                  Opening WhatsApp...
                </h3>
                <p className="text-[#4A5568] text-sm">
                  Your appointment details are ready to send.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* NAME */}
                <div>
                  <label className="text-[#1A1A2E] text-sm font-medium mb-1.5 block">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#1A1A2E] placeholder-gray-400 outline-none transition-all duration-200 ${
                      errors.name
                        ? "border-red-400 focus:border-red-500"
                        : "border-gray-200 focus:border-[#2E86C1] focus:ring-2 focus:ring-[#2E86C1]/20"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                {/* PHONE */}
                <div>
                  <label className="text-[#1A1A2E] text-sm font-medium mb-1.5 block">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 0306 1521205"
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#1A1A2E] placeholder-gray-400 outline-none transition-all duration-200 ${
                      errors.phone
                        ? "border-red-400 focus:border-red-500"
                        : "border-gray-200 focus:border-[#2E86C1] focus:ring-2 focus:ring-[#2E86C1]/20"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>

                {/* SERVICE */}
                <div>
                  <label className="text-[#1A1A2E] text-sm font-medium mb-1.5 block">
                    Select Service <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#1A1A2E] outline-none transition-all duration-200 appearance-none cursor-pointer ${
                      errors.service
                        ? "border-red-400 focus:border-red-500"
                        : "border-gray-200 focus:border-[#2E86C1] focus:ring-2 focus:ring-[#2E86C1]/20"
                    }`}
                  >
                    <option value="" disabled>
                      Choose a service...
                    </option>
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="text-red-500 text-xs mt-1">{errors.service}</p>
                  )}
                </div>

                {/* DATE */}
                <div>
                  <label className="text-[#1A1A2E] text-sm font-medium mb-1.5 block">
                    Preferred Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split("T")[0]}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#1A1A2E] outline-none transition-all duration-200 ${
                      errors.date
                        ? "border-red-400 focus:border-red-500"
                        : "border-gray-200 focus:border-[#2E86C1] focus:ring-2 focus:ring-[#2E86C1]/20"
                    }`}
                  />
                  {errors.date && (
                    <p className="text-red-500 text-xs mt-1">{errors.date}</p>
                  )}
                </div>

                {/* MESSAGE */}
                <div>
                  <label className="text-[#1A1A2E] text-sm font-medium mb-1.5 block">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Any specific concerns or requests..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm text-[#1A1A2E] placeholder-gray-400 outline-none focus:border-[#2E86C1] focus:ring-2 focus:ring-[#2E86C1]/20 transition-all duration-200 resize-none"
                  />
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="w-full bg-[#1B4F72] hover:bg-[#2E86C1] text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <span>Book Appointment via WhatsApp</span>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                <p className="text-center text-gray-400 text-xs">
                  By booking, you agree to our terms. We will confirm via WhatsApp.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}