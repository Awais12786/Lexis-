export default function MediaMarquee() {
  const logos = [
    "TikTok", "Roku", "CBS News", "X", "YouTube", 
    "Google Play", "ABC", "Amazon Music", "Facebook", "Apple Podcasts", "Fox"
  ];

  // Duplicate array to achieve flawless, gaps-free infinite scrolling
  const infiniteLogos = [...logos, ...logos];

  return (
    <section className="w-full bg-surface py-10 overflow-hidden relative">
      {/* Premium Visual Fade Masking Layers */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" />

      {/* Main Marquee Wrapper */}
      <div className="flex w-max relative overflow-hidden">
        <div className="flex space-x-16 px-4 animate-marquee whitespace-nowrap">
          {infiniteLogos.map((logo, index) => (
            <span
              key={index}
              className="text-2xl md:text-3xl font-extrabold text-slate-400/80 hover:text-slate-900 transition-colors duration-300 select-none tracking-wide cursor-default"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}