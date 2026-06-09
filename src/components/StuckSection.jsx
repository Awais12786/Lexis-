import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const marqueeItems = [
  "Timing Intelligence",
  "Cycle Analytics",
  "Pattern Recognition",
  "Business Strategy",
  "Holistica Institute",
  "Timing Intelligence",
  "Cycle Analytics",
  "Pattern Recognition",
  "Business Strategy",
  "Holistica Institute",
];

export default function StuckSection() {
  return (
    <section
      id="strategy"
      className="pt-8 md:pt-12 pb-16 md:pb-32 bg-primary overflow-hidden text-surface"
    >
      <div className="overflow-hidden mb-10 md:mb-16 py-2">
        {/* Duration ko 150 kar diya hai ultra-smooth aur slow speed k liye */}
        <motion.div
          className="flex whitespace-nowrap font-oswald italic text-2xl md:text-4xl uppercase tracking-tighter text-secondary-container items-center w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 150 }}
          style={{ willChange: "transform" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="px-6 md:px-10">{item}</span>
              <span className="text-xl md:text-2xl">•</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <ScrollReveal>
            <h3 className="text-4xl md:text-6xl font-oswald leading-[1.1] mb-8 uppercase">
              FREQUENTLY ASKED QUESTIONS
            </h3>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <ul className="space-y-6 mb-12">
              <li className="flex flex-col items-start gap-2">
                <h4 className="text-xl md:text-2xl font-bold flex items-center gap-2">
                  <span className="text-secondary-container text-2xl">◆</span>
                  Timing Intelligence vs Financial Forecasting?
                </h4>
                <p className="text-lg md:text-xl opacity-80 leading-relaxed ml-8">
                  While financial forecasting looks at past performance to predict future metrics, timing intelligence leverages macro cycle data to determine the optimal moment for strategic execution.
                </p>
              </li>
              <li className="flex flex-col items-start gap-2">
                <h4 className="text-xl md:text-2xl font-bold flex items-center gap-2">
                  <span className="text-secondary-container text-2xl">◆</span>
                  How to apply for the Wellness Practitioners Alliance?
                </h4>
                <p className="text-lg md:text-xl opacity-80 leading-relaxed ml-8">
                  Applications are currently open for alternative health practitioners, naturopaths, and therapists. Reach out via the contact form to begin the alignment framework process.
                </p>
              </li>
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <a
              href="#experience"
              className="inline-block bg-secondary text-white px-8 md:px-10 py-3 md:py-4 rounded-full text-base md:text-lg font-bold hover:scale-105 transition-transform uppercase"
            >
              View Experience
            </a>
          </ScrollReveal>
        </div>
        <ScrollReveal direction="right" distance={40}>
          <div className="relative flex justify-center mt-10 md:mt-0">
            <img
              alt="Lexis Johnson - FAQ"
              className="w-full max-w-md aspect-square object-cover rounded-xl shadow-2xl"
              src="https://static.vecteezy.com/system/resources/thumbnails/077/817/774/small/portrait-of-businesswoman-in-office-with-smile-laptop-and-planning-online-research-for-creative-project-at-digital-agency-internet-website-and-networking-happy-woman-and-computer-for-email-review-photo.jpg"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
