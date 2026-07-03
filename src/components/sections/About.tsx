"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const highlights = [
  {
    icon: "🧼",
    title: "Sterile & Sanitized",
    desc: "Every tool is sanitized right in front of you. Our clinic maintains hospital-grade cleanliness.",
  },
  {
    icon: "😊",
    title: "Pain-Free Procedures",
    desc: "Advanced techniques and gentle care ensure you feel comfortable — no pain, no anxiety.",
  },
  {
    icon: "🏥",
    title: "UK-Standard Technology",
    desc: "Latest dental equipment and digital diagnostics matching international clinic standards.",
  },
  {
    icon: "⭐",
    title: "254+ Happy Patients",
    desc: "5-star rated on Google. Real reviews from real patients who trust us with their smiles.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT — Doctor Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative w-full h-[520px] rounded-[2rem] overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80"
                alt="Dr. Muhammad Niyalish - Dynasty Dental Solutions"
                fill
                className="object-cover"
              />
            </div>

            {/* Floating Badge — Experience */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-6 -right-4 bg-[#1B4F72] text-white rounded-2xl px-6 py-4 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
                  🎓
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="font-bold text-lg">BDS, RDS</span>
                  <span className="text-white/80 text-xs">Ex-House Surgeon</span>
                </div>
              </div>
            </motion.div>

            {/* Floating Badge — Rating */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -top-4 -left-4 bg-white shadow-xl rounded-2xl px-5 py-3 border border-gray-100"
            >
              <div className="flex items-center gap-2">
                <span className="text-yellow-500 text-lg">★★★★★</span>
                <span className="text-[#1A1A2E] font-bold text-sm">5.0</span>
                <span className="text-gray-400 text-xs">(254 reviews)</span>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT — Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            {/* TAG */}
            <div className="inline-flex items-center gap-2 w-fit">
              <div className="w-8 h-0.5 bg-[#2E86C1]" />
              <span className="text-[#2E86C1] text-sm font-medium tracking-wide uppercase">
                About Us
              </span>
            </div>

            {/* HEADING */}
            <h2 className="text-4xl lg:text-5xl font-bold text-[#1A1A2E] leading-[1.1] tracking-tight">
              Meet{" "}
              <span className="text-[#1B4F72]">Dr. Muhammad Niyalish</span>
            </h2>

            {/* CREDENTIALS */}
            <p className="text-[#2E86C1] font-medium text-sm">
              BDS, RDS · Ex-House Surgeon, ALLIED Hospital Faisalabad
            </p>

            {/* DESCRIPTION */}
            <p className="text-[#4A5568] text-base leading-relaxed">
              At Dynasty Dental Solutions, we believe every patient deserves world-class dental care 
              in a comfortable, stress-free environment. Led by Dr. Muhammad Niyalish, our clinic 
              combines clinical expertise with the latest technology to deliver results that speak 
              for themselves — from routine checkups to complete smile makeovers.
            </p>

            <p className="text-[#4A5568] text-base leading-relaxed">
              Located in the heart of Faisalabad, we are open 24 hours a day, 7 days a week. 
              Whether you need emergency dental care or a scheduled cosmetic procedure, 
              our team is here to help you smile with confidence.
            </p>

            {/* HIGHLIGHTS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.4 }}
                  className="flex gap-3 p-4 rounded-xl bg-[#F4F9FF] hover:bg-[#E8F2FF] transition-colors duration-300"
                >
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl shadow-sm shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-[#1A1A2E] font-semibold text-sm">{item.title}</h4>
                    <p className="text-[#4A5568] text-xs leading-relaxed mt-0.5">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 mt-2">
              <Link
                href="#booking"
                className="bg-[#1B4F72] text-white text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-[#2E86C1] transition-colors duration-200"
              >
                Book Appointment
              </Link>
              <Link
                href="#services"
                className="border border-[#1B4F72] text-[#1B4F72] text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-[#1B4F72] hover:text-white transition-colors duration-200"
              >
                Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}