import { motion } from "framer-motion";

const googleFonts =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,400;1,500&family=Jost:wght@300;400&display=swap";

export default function SilkinHero() {
  return (
    <>
      <link rel="stylesheet" href={googleFonts} />

      <section
        className="relative w-full min-h-[620px] flex items-center justify-center overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at 65% 38%, #bf6120 0%, #9a3d10 28%, #6b2209 55%, #3e1005 80%, #2a0a03 100%)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 25% 75%, rgba(160,72,18,0.4) 0%, transparent 55%)",
          }}
        />

        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-20 max-w-4xl mx-auto w-full">
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-white mb-4"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: "clamp(1.85rem, 4.8vw, 3.2rem)",
              lineHeight: 1.25,
              letterSpacing: "0.005em",
            }}
          >
            Looking for a trusted bulk
            <br />
            supplier of premium towels?
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="text-white/75 mb-10"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: "clamp(0.8rem, 1.6vw, 0.9rem)",
              letterSpacing: "0.025em",
            }}
          >
            Silkin Export delivers luxury, consistency, and worldwide reach.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.36 }}
            whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.15)" }}
            whileTap={{ scale: 0.97 }}
            className="px-9 py-3 rounded-full border border-white/60 text-white cursor-pointer"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: "0.82rem",
              letterSpacing: "0.06em",
              background: "rgba(255,255,255,0.07)",
              transition: "background 0.2s ease",
            }}
          >
            Get In Touch
          </motion.button>
        </div>
      </section>
    </>
  );
}