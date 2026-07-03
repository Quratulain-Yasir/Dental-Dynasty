"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const trustAvatars = [
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
];

const collageImages = [
  {
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&q=80",
    alt: "Patient smile transformation 1",
  } , {
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&q=80",
    alt: "Patient smile transformation 1",
  },
  {
    src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=400&q=80",
    alt: "Patient smile transformation 3",
  },
  {
    src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?w=400&q=80",
    alt: "Patient smile transformation 4",
  },
];

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleSmoothScroll = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
      window.history.pushState(null, "", window.location.pathname);
    }
  };

  return (
    <section id="home" className="min-h-screen bg-[#F4F9FF] flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* LEFT — TEXT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-6"
        >
          {/* TAG */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 w-fit"
          >
            <div className="w-8 h-0.5 bg-[#2E86C1]" />
            <span className="text-[#2E86C1] text-sm font-medium tracking-wide">
              Trusted Dental Care
            </span>
          </motion.div>

          {/* HEADING */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#1A1A2E] leading-[1.05] tracking-tight"
          >
            Your Smile&apos;s
            <br />
            <span className="text-[#2E86C1] italic font-bold">
              Trusted
            </span>{" "}
            Care.
          </motion.h1>

          {/* SUBTEXT */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-[#4A5568] text-base lg:text-lg leading-relaxed max-w-md"
          >
            Whether it is a routine checkup or a complete smile makeover —
            our expert team ensures you leave with confidence, comfort, and
            a healthier smile.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => handleSmoothScroll("booking")}
              className="bg-[#1B4F72] text-white text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-[#2E86C1] transition-colors duration-200 cursor-pointer"
            >
              Book Appointment Now
            </button>
            <button
              onClick={() => handleSmoothScroll("services")}
              className="border border-[#1B4F72] text-[#1B4F72] text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-[#1B4F72] hover:text-white transition-colors duration-200 flex items-center gap-2 cursor-pointer"
            >
              View Services
            </button>
          </motion.div>

          {/* TRUST ROW — avatars + patient count */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex items-center gap-4 mt-2"
          >
            {/* AVATAR STACK */}
            <div className="flex items-center">
              {trustAvatars.map((src, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-white overflow-hidden -ml-2 first:ml-0"
                  style={{ zIndex: trustAvatars.length - i }}
                >
                  <Image
                    src={src}
                    alt={`Patient ${i + 1}`}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
              {/* PLUS CIRCLE */}
              <div className="w-10 h-10 rounded-full border-2 border-white bg-[#1B4F72] flex items-center justify-center -ml-2 text-white text-xs font-bold">
                +
              </div>
            </div>

            {/* COUNT TEXT */}
            <div className="flex flex-col leading-tight">
              <span className="text-[#1A1A2E] font-bold text-lg">25K+</span>
              <span className="text-[#4A5568] text-sm">Patients Treated</span>
            </div>
          </motion.div>
        </motion.div>

{/* RIGHT — 4 PICTURE COLLAGE */}
<motion.div
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: 0.4, duration: 0.7 }}
  className="relative w-full h-[350px] sm:h-[450px] lg:h-[520px] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]"
>
  {/* COLLAGE GRID */}
  <div className="grid grid-cols-2 gap-2 sm:gap-3 h-full">
    {collageImages.map((img, i) => (
      <div
        key={i}
        className={`relative overflow-hidden ${
          i === 0
            ? "rounded-tl-[1.5rem] sm:rounded-tl-[2rem]"
            : i === 1
            ? "rounded-tr-[1.5rem] sm:rounded-tr-[2rem]"
            : i === 2
            ? "rounded-bl-[1.5rem] sm:rounded-bl-[2rem]"
            : "rounded-br-[1.5rem] sm:rounded-br-[2rem]"
        }`}
      >
        <Image
          src={img.src}
          alt={img.alt}
          fill
          className="object-cover hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 1024px) 50vw, 25vw"
        />
      </div>
    ))}
  </div>

  {/* FLOATING BADGE — top right (moved inside) */}
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.8, duration: 0.5 }}
    className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-white shadow-lg rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 sm:gap-3"
  >
    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#F4F9FF] rounded-lg sm:rounded-xl flex items-center justify-center text-lg sm:text-xl">
      🦷
    </div>
    <div className="flex flex-col leading-tight">
      <span className="text-[#1A1A2E] font-bold text-xs sm:text-sm">No. 1</span>
      <span className="text-[#4A5568] text-[10px] sm:text-xs">Top Dental Clinic</span>
    </div>
  </motion.div>

  {/* FLOATING BADGE — bottom left (moved inside) */}
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.9, duration: 0.5 }}
    className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-white shadow-lg rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 sm:gap-3"
  >
    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#1B4F72] rounded-lg sm:rounded-xl flex items-center justify-center text-white text-base sm:text-lg">
      ✓
    </div>
    <div className="flex flex-col leading-tight">
      <span className="text-[#1A1A2E] font-bold text-xs sm:text-sm">
        Dynasty Dental
      </span>
      <span className="text-[#4A5568] text-[10px] sm:text-xs">
        Certified Care Center
      </span>
    </div>
  </motion.div>
</motion.div>

      </div>
    </section>
  );
}