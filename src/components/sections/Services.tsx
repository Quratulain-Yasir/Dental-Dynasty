"use client";
import { motion } from "framer-motion";

const services = [
  {
    icon: "🦷",
    title: "Teeth Whitening",
    description:
      "Brighten your smile with professional whitening treatments that deliver visible results in a single visit.",
  },
  {
    icon: "😁",
    title: "Braces & Invisible Aligners",
    description:
      "Straighten your teeth comfortably with traditional braces or modern clear aligners — your choice.",
  },
  {
    icon: "✨",
    title: "Hollywood Smile & Veneers",
    description:
      "Achieve the perfect celebrity smile with custom veneers and smile makeover treatments.",
  },
  {
    icon: "🔬",
    title: "Root Canal Treatment",
    description:
      "Pain-free RCT procedures using modern equipment so you keep your natural tooth without the discomfort.",
  },
  {
    icon: "🦴",
    title: "Dental Implants",
    description:
      "Replace missing teeth permanently with natural-looking implants that function just like real teeth.",
  },
  {
    icon: "👑",
    title: "Zirconia Crown & Bridge",
    description:
      "Restore damaged or missing teeth with premium zirconia crowns and bridges for a natural finish.",
  },
  {
    icon: "🧹",
    title: "Scaling & Polishing",
    description:
      "Deep clean your teeth professionally — tools sanitized in front of you in a neat, clean environment.",
  },
  {
    icon: "💎",
    title: "CAD CAM & Smile Makeover",
    description:
      "Advanced digital dentistry for precision restorations and complete smile transformations.",
  },
  {
    icon: "🩺",
    title: "Surgical Extraction & Cyst Removal",
    description:
      "Safe and precise surgical procedures including wisdom tooth removal and cyst removal surgery.",
  },
  {
    icon: "🎨",
    title: "Composite & Laser Filling",
    description:
      "Tooth-colored composite fillings and direct composite veneering for a seamless, natural look.",
  },
  {
    icon: "🦷",
    title: "Denture & Apicoectomy",
    description:
      "Custom-fitted dentures and specialized root-end surgery for complete dental restoration.",
  },
  {
    icon: "💫",
    title: "Extraction & Crown",
    description:
      "Simple and surgical extractions followed by crown placement for long-term oral health.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
      // Reset URL hash without jumping
      window.history.pushState(null, "", window.location.pathname);
    }
  };

  return (
    <section id="services" className="bg-[#F4F9FF] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADER — Heading grows from bottom to top */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-16 origin-bottom"
        >
          <p className="text-[#2E86C1] text-xs font-semibold uppercase tracking-[0.3em] mb-3">
            Our Services
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1A1A2E] leading-tight">
            Comprehensive{" "}
            <span className="text-[#2E86C1]">Dental Care</span>
          </h2>
          <p className="text-[#4A5568] mt-4 max-w-xl mx-auto text-base leading-relaxed">
            All dental procedures done in a neat and clean environment —
            open 24 hours, 7 days a week in Faisalabad.
          </p>
        </motion.div>

        {/* CARDS GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="group bg-white border border-gray-200 rounded-2xl p-6 flex flex-col gap-4 hover:border-[#2E86C1]/50 hover:bg-[#F4F9FF] transition-all duration-300"
            >
              {/* ICON BOX */}
              <div className="w-12 h-12 bg-[#F4F9FF] border border-[#2E86C1]/30 rounded-xl flex items-center justify-center text-2xl group-hover:bg-[#2E86C1]/10 transition-colors duration-300">
                {service.icon}
              </div>

              {/* TITLE */}
              <h3 className="text-[#1A1A2E] font-semibold text-base leading-snug">
                {service.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-[#4A5568] text-sm leading-relaxed flex-1">
                {service.description}
              </p>
              <button
                onClick={handleSmoothScroll}
                className="mt-2 inline-block text-center bg-[#1B4F72] hover:bg-[#2E86C1] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors duration-200 cursor-pointer"
              >
                Book Now
              </button>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}