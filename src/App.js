import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "/images/1.jpeg",
  "/images/2.jpeg",
  "/images/3.jpeg",
  "/images/4.jpeg",
  "/images/5.jpeg",
  "/images/6.jpeg",
];

export default function App() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Header */}
      <header className="p-6 flex justify-between items-center border-b border-gray-800 backdrop-blur sticky top-0 z-50">
        <h1 className="text-2xl font-bold tracking-wide">Sulav Rawal</h1>
        <a
          href="mailto:contact@example.com"
          className="px-5 py-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl shadow-lg hover:scale-105 transition"
        >
          Book Now
        </a>
      </header>

      {/* Hero */}
      <section className="text-center py-20 px-6 relative overflow-hidden">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold mb-6"
        >
          Private • Elegant • Discreet
        </motion.h2>
        <p className="text-gray-400 max-w-xl mx-auto text-lg">
          Premium companionship experiences designed with sophistication,
          comfort, and complete privacy in mind.
        </p>
      </section>

      {/* Gallery */}
      <section className="px-6 py-12">
        <h3 className="text-3xl mb-8 text-center">Gallery</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="relative cursor-pointer"
              onClick={() => setSelected(img)}
            >
              <img
                src={img}
                alt="gallery"
                className="rounded-2xl object-cover h-60 w-full"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition rounded-2xl flex items-center justify-center">
                <span className="text-white text-sm">View</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
            onClick={() => setSelected(null)}
          >
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selected}
              alt="preview"
              className="max-h-[85%] rounded-2xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Services */}
      <section className="px-6 py-16 bg-gradient-to-b from-gray-900 to-black">
        <h3 className="text-3xl mb-10 text-center">Services</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Dinner Companion",
              desc: "Refined company for upscale dining experiences, offering charm, conversation, and a graceful presence.",
            },
            {
              title: "Travel Partner",
              desc: "Discreet companionship for business or leisure travel, ensuring comfort and enjoyable moments.",
            },
            {
              title: "Private Time",
              desc: "Personalized experiences tailored to your preferences in a respectful and relaxed setting.",
            },
          ].map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-6 border border-gray-700 rounded-2xl bg-black/40 backdrop-blur shadow-lg"
            >
              <h4 className="text-xl mb-3 font-semibold">{s.title}</h4>
              <p className="text-gray-400">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-16 text-center">
        <h3 className="text-3xl mb-4">Make an Inquiry</h3>
        <p className="text-gray-400 mb-6">
          Discretion and privacy are our top priorities. Reach out for bookings.
        </p>
        <a
          href="mailto:contact@example.com"
          className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl shadow-xl hover:scale-105 transition"
        >
          Contact Now
        </a>
      </section>

      {/* Footer */}
      <footer className="p-6 border-t border-gray-800 text-center text-gray-500 text-sm">
        © 2026 Sulav Rawal • Discreet & Confidential
      </footer>
    </div>
  );
}
