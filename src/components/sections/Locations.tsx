"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Locations() {
  const [mapLoaded, setMapLoaded] = useState(false);

  const clinic = {
    name: "Dynasty Dental Solutions",
    address: "Shop No 2, E Block Market, Eden Valley Canal Road, Faisalabad, Pakistan",
    phone: "+92 306 1521205",
    hours: "Open 24 Hours, 7 Days a Week",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.2183679362065!2d73.14851537422746!3d31.43565475132507!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39226fbca4b27a93%3A0x4b80d25bca489c88!2sDynasty%20Dental%20Solutions!5e0!3m2!1sen!2s!4v1782548504094!5m2!1sen!2s"  ,
    directionsUrl:
      "https://www.google.com/maps/dir//Dynasty+Dental+Solutions,+Shop+No+2,+E+Block+Market,+Eden+Valley+Canal+Road,+Faisalabad",
  };

  return (
    <section id="locations" className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-14 origin-bottom"
        >
          <div className="inline-flex items-center gap-2 justify-center mb-3">
            <div className="w-8 h-0.5 bg-[#2E86C1]" />
            <span className="text-[#2E86C1] text-sm font-medium tracking-wide uppercase">
              Find Us
            </span>
            <div className="w-8 h-0.5 bg-[#2E86C1]" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1A1A2E] leading-tight">
            Our <span className="text-[#1B4F72]">Location</span>
          </h2>
          <p className="text-[#4A5568] mt-4 max-w-xl mx-auto text-base leading-relaxed">
            Visit us at Eden Valley Canal Road, Faisalabad. We are open 24/7 for your dental care needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* MAP — takes 2 columns */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 relative"
          >
            <div className="relative w-full h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-[#F4F9FF]">
              {!mapLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 border-4 border-[#2E86C1] border-t-transparent rounded-full animate-spin" />
                    <span className="text-[#4A5568] text-sm">Loading map...</span>
                  </div>
                </div>
              )}
              <iframe
                src={clinic.embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: mapLoaded ? "none" : "opacity(0)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setMapLoaded(true)}
                className="transition-opacity duration-500"
                title="Dynasty Dental Solutions Location"
              />
            </div>
          </motion.div>

          {/* INFO CARD — takes 1 column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col gap-6"
          >
            <div className="bg-[#F4F9FF] rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-[#1B4F72] rounded-xl flex items-center justify-center text-white text-xl">
                  🏥
                </div>
                <div>
                  <h3 className="text-[#1A1A2E] font-bold text-lg">{clinic.name}</h3>
                  <p className="text-[#2E86C1] text-xs font-medium">Main Branch</p>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <span className="text-[#2E86C1] mt-0.5">📍</span>
                  <p className="text-[#4A5568] text-sm leading-relaxed">
                    {clinic.address}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[#2E86C1]">📞</span>
                  <a
                    href={`tel:${clinic.phone.replace(/\s/g, "")}`}
                    className="text-[#1A1A2E] text-sm font-medium hover:text-[#2E86C1] transition-colors"
                  >
                    {clinic.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[#2E86C1]">🕐</span>
                  <span className="text-[#4A5568] text-sm">{clinic.hours}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[#2E86C1]">⭐</span>
                  <span className="text-[#4A5568] text-sm">
                    <span className="text-yellow-500">★★★★★</span> 5.0 (254+ Reviews)
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 mt-6">
                <a
                  href={clinic.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#1B4F72] hover:bg-[#2E86C1] text-white text-sm font-semibold px-5 py-3 rounded-xl text-center transition-colors duration-200"
                >
                  Get Directions
                </a>
                <a
                  href={`https://wa.me/923061521205?text=Hi%2C%20I%20want%20to%20book%20an%20appointment`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white border border-[#1B4F72] hover:bg-[#1B4F72] hover:text-white text-[#1B4F72] text-sm font-semibold px-5 py-3 rounded-xl text-center transition-colors duration-200"
                >
                  Book Appointment
                </a>
              </div>
            </div>

            {/* LANDMARKS */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h4 className="text-[#1A1A2E] font-semibold text-sm mb-3">
                Nearby Landmarks
              </h4>
              <ul className="flex flex-col gap-2 text-sm text-[#4A5568]">
                <li className="flex items-center gap-2">
                  <span className="text-[#2E86C1]">•</span>
                  Near Eden Cash & Carry
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#2E86C1]">•</span>
                  Eden Valley Canal Road
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#2E86C1]">•</span>
                  E Block Market
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}