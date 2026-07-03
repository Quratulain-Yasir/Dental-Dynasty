"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const reviews = [
  {
    name: "Rezwana Hussain",
    time: "5 months ago",
    rating: 5,
    text: "I have been looking for a good dental clinic for quite some time and I am so happy I found Dynasty Dental. Dr. Niyalish is a very kind and professional dentist who did what he is good at to a level of perfection that amazed me. Nice and clean great atmosphere and the latest technology available here like how it is in England. I felt absolutely no pain in any of the procedures.",
    service: "Multiple Procedures",
  },
  {
    name: "Majid Ali",
    time: "3 months ago",
    rating: 5,
    text: "I visited Dynasty Dental Solution for scaling and polishing. The doctor was very friendly and did the work with great patience. I really liked how they sanitized the tools right in front of me, and the clinic was very clean. The quality of work was excellent. Definitely a reliable place.",
    service: "Scaling & Polishing",
  },
  {
    name: "Farooq CA",
    time: "a month ago",
    rating: 5,
    text: "I was first advised to have my wisdom tooth extracted back in 2017, but I kept delaying it due to concerns about clinic hygiene. A few days ago, I visited Dr. Niyalish and was completely satisfied with the hygiene standards. Dr. Niyalish handled it so smoothly and professionally that I didn\'t even realize when the tooth was removed.",
    service: "Surgical Extraction",
  },
  {
    name: "Anisa Javaid",
    time: "a month ago",
    rating: 5,
    text: "I cannot thank Dr. M Niyalish enough for the incredible work they did on my teeth. I came in for a Root canal with crown and the results are amazing. The attention to detail, expertise, and personalised care were stellar. If you need a trustworthy dentist, this is the place to go.",
    service: "Root Canal + Crown",
  },
  {
    name: "Waqas Maqsood",
    time: "4 months ago",
    rating: 5,
    text: "Yesterday was quite stressful as my son broke his tooth after a fall. From the moment we arrived, the doctor was incredibly professional and handled the situation with great care. He not only fixed my son\'s tooth perfectly but also took the time to explain the procedure. The environment was clean and hygienic.",
    service: "Emergency Filling",
  },
  {
    name: "Huda Khan",
    time: "6 months ago",
    rating: 5,
    text: "I had my tooth extraction at Dynasty Dental Solutions, and I must say, it was an amazing experience. The doctor is extremely polite, gentle, and professional, making the entire procedure completely pain-free. The clinic is very clean, well-maintained, and organized. I felt 0 pain during the extraction. Truly a five-star experience!",
    service: "Tooth Extraction",
  },
  {
    name: "Aisha Asghar",
    time: "a month ago",
    rating: 5,
    text: "Had a root canal and scaling done at Dynasty Dental Solutions and it was a breeze! Dr. Niyalish was super skilled and gentle, minimal pain. Staff were friendly and explained everything. Prices were reasonable too. Highly recommend for quality care.",
    service: "Root Canal + Scaling",
  },
  {
    name: "Sana Nazar",
    time: "10 months ago",
    rating: 5,
    text: "Dr. Niyalish is truly exceptional, a perfect combination of professionalism, skill and compassion. From the moment you step into his clinic, he makes you feel at ease with his kind behavior and patient listening. He explains every procedure in simple words. I got services regarding root canal, crown and filling.",
    service: "Root Canal + Crown",
  },
  {
    name: "Adeel Rana",
    time: "a year ago",
    rating: 5,
    text: "I came from Dubai to get treatment from him and I am very satisfied. He did a great job and his team is very professional. The clinic environment is outstanding and the sterilization protocols are up to the mark. Highly recommended for anyone seeking quality dental care.",
    service: "Full Mouth Treatment",
  },
  {
    name: "Faiza Waleed",
    time: "a year ago",
    rating: 5,
    text: "I usually don\'t give reviews but Dr. Niyalish is really the best dentist and very cooperative person. I had the worst toothache, already had gone through root canal treatment but that was not done properly. Took my treatment from him and finally giving him 5 stars based on my experience. Highly professional and highly recommended.",
    service: "Re-Root Canal",
  },
  {
    name: "Kiran Sohail",
    time: "a year ago",
    rating: 5,
    text: "We recently visited some other dentist for our 10-year-old kid. She had a bad experience. Someone referred us to Dr. Niyalish. We visited for our kid\'s tooth extraction. We had an exceptional experience. My daughter felt zero pain from injection to extraction. Very polite and qualified Dr. Highly recommend for any KIDS procedure.",
    service: "Kids Tooth Extraction",
  },
  {
    name: "Poco X3 Pro",
    time: "a year ago",
    rating: 5,
    text: "Dr. Muhammad Niyalish Sarmad is truly a master of their craft. They took the time to explain every step of my treatment in detail, ensuring I felt comfortable and informed. I\'ve never experienced such gentle hands during a dental visit — absolutely pain-free! Now I can freely smile.",
    service: "Composite Filling",
  },
];

export default function Testimonials() {
  const [showAll, setShowAll] = useState(false);
  const visibleReviews = showAll ? reviews : reviews.slice(0, 6);

  return (
    <section id="testimonials" className="bg-[#F4F9FF] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 justify-center mb-3">
            <div className="w-8 h-0.5 bg-[#2E86C1]" />
            <span className="text-[#2E86C1] text-sm font-medium tracking-wide uppercase">
              Testimonials
            </span>
            <div className="w-8 h-0.5 bg-[#2E86C1]" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1A1A2E] leading-tight">
            What Our <span className="text-[#1B4F72]">Patients Say</span>
          </h2>
          <p className="text-[#4A5568] mt-4 max-w-xl mx-auto text-base leading-relaxed">
            Real reviews from real patients. 5-star rated on Google with 254+ reviews.
          </p>

          {/* RATING BADGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-3 mt-6 bg-white rounded-full px-6 py-3 shadow-sm border border-gray-100"
          >
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className="w-5 h-5 text-yellow-400 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-[#1A1A2E] font-bold text-sm">5.0</span>
            <span className="text-gray-400 text-sm">·</span>
            <span className="text-[#4A5568] text-sm">254+ Google Reviews</span>
          </motion.div>
        </motion.div>

        {/* REVIEWS GRID */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visibleReviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:border-[#2E86C1]/20 transition-all duration-300 flex flex-col"
            >
              {/* HEADER */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {/* AVATAR */}
                  <div className="w-10 h-10 rounded-full bg-[#1B4F72] flex items-center justify-center text-white font-bold text-sm">
                    {review.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <h4 className="text-[#1A1A2E] font-semibold text-sm">
                      {review.name}
                    </h4>
                    <p className="text-gray-400 text-xs">{review.time}</p>
                  </div>
                </div>
                {/* GOOGLE ICON */}
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              </div>

              {/* STARS */}
              <div className="flex gap-0.5 mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <svg
                    key={j}
                    className="w-4 h-4 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* REVIEW TEXT */}
              <p className="text-[#4A5568] text-sm leading-relaxed flex-1">
                "{review.text}"
              </p>

              {/* SERVICE TAG */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <span className="inline-block bg-[#F4F9FF] text-[#1B4F72] text-xs font-medium px-3 py-1 rounded-full">
                  {review.service}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* VIEW MORE BUTTON */}
        {reviews.length > 6 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-center mt-12"
          >
            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-white border border-[#1B4F72] text-[#1B4F72] text-sm font-semibold px-8 py-3 rounded-full hover:bg-[#1B4F72] hover:text-white transition-colors duration-200"
            >
              {showAll ? "Show Less Reviews" : `View All ${reviews.length} Reviews`}
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}