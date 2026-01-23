import { Link } from "react-router-dom";
import { useRef, useEffect } from "react";
import birdImage from "../assets/bird.png";

const landingPages = [
  {
    id: 1,
    title: "Projects",
    description:
      "It's just something I like to do by myself or with others. :)",
    preview: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
    path: "/projectShowCase",
  },
  {
    id: 2,
    title: "Process",
    description: "How I got here. The philosophy behind the pixels.",
    preview: "linear-gradient(135deg, #0a0a0a 0%, #1f1f1f 50%, #0a0a0a 100%)",
    path: "/aboutMe",
  },
];

export default function Directory() {
  const birdRef = useRef(null);

  // Magnetic effect for bird mascot - works across the page
  useEffect(() => {
    const bird = birdRef.current;
    if (!bird) return;

    const magnetRadius = 300; // pixels - how close cursor needs to be
    const magnetStrength = 0.25; // how strongly it pulls (0-1)

    const handleMouseMove = (e) => {
      const rect = bird.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Calculate distance from cursor to bird center
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

      if (distance < magnetRadius) {
        // Ease the effect based on distance (stronger when closer)
        const strength = (1 - distance / magnetRadius) * magnetStrength;
        const deltaX = distanceX * strength;
        const deltaY = distanceY * strength;

        bird.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      } else {
        bird.style.transform = "translate(0, 0)";
      }
    };

    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white noise-bg vignette">
      {/* Header */}
      <header className="border-b border-white/10 px-4 sm:px-6 lg:px-8 py-4 sm:py-6 relative z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-4 sm:gap-6">
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-lg flex items-center justify-center ">
              <span className="text-black font-bold text-lg sm:text-xl">F</span>
            </div>
            <span className="text-lg sm:text-xl font-semibold tracking-tight">
              fuji.dev
            </span>
          </Link>
          <span className="text-xs text-white/30 tracking-widest uppercase">
            Portfolio
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 relative z-10">
        {/* Hero - Left aligned with bird inline */}
        <div className="mb-8 sm:mb-10 flex flex-col lg:flex-row lg:items-center gap-6 sm:gap-8">
          <div className="flex-1">
            <h1 className="text-fluid-hero font-light tracking-tight mb-3 sm:mb-4 leading-[1.15] font-bytebounce">
              Engineer | Designer | Developer | Builder
            </h1>
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm sm:text-base lg:text-lg mb-3 sm:mb-4">
              <a
                href="https://www.linkedin.com/in/joshua-chow-3a235a1aa/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <span className="text-white/20">|</span>
              <a
                href="https://github.com/jchow687"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"
              >
                Github
              </a>
              <span className="text-white/20">|</span>
              <a
                href="https://open.spotify.com/user/31hqpcuxlf5zwwcsg6e4vtr3k7ea?si=a616611495424a0e"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"
              >
                Spotify
              </a>
              <span className="text-white/20">|</span>
              <span className="text-white/40">Discord: joshiepoopie</span>
            </div>
            <p className="text-white/40 text-fluid-base mb-4 sm:mb-6 leading-relaxed max-w-3xl">
              Joshua Chow — San Francisco Bay Area
            </p>
            <p className="text-white/30 text-sm sm:text-base font-bytebounce">
              Computer Science @ UCSC · Technology Information Management
            </p>
          </div>

          {/* Bird mascot with magnetic effect */}
          <div className="magnetic-container cursor-pointer shrink-0">
            <img
              ref={birdRef}
              src={birdImage}
              alt="Bird mascot"
              className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl object-contain bg-white border-2 sm:border-4 border-white p-1.5 sm:p-2 magnetic"
            />
          </div>
        </div>

        {/* Cards - Rhombus style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 max-w-4xl">
          {landingPages.map((page) => (
            <Link
              key={page.id}
              to={page.path}
              className="group block card-hover"
            >
              <div
                className="border border-white/10 overflow-hidden bg-white/[0.02] transition-all duration-300 group-hover:border-white/20"
                style={{
                  transform: "skewX(-4deg)",
                  borderRadius: "4px",
                }}
              >
                {/* Content - counter-skew to keep text straight */}
                <div
                  className="p-5 sm:p-6 lg:p-8"
                  style={{ transform: "skewX(4deg)" }}
                >
                  <div className="flex items-baseline justify-between mb-2 sm:mb-3">
                    <h3 className="text-xl sm:text-2xl font-medium tracking-tight group-hover:text-white transition-colors">
                      {page.title}
                    </h3>
                    <span className="text-[10px] text-white/25 tracking-widest uppercase">
                      0{page.id}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/40 leading-relaxed mb-4 sm:mb-6">
                    {page.description}
                  </p>
                  <div className="flex items-center text-xs text-white/30 group-hover:text-white/60 transition-colors tracking-wide">
                    <span>Click me :D</span>
                    <svg
                      className="w-3 h-3 ml-1.5 transform group-hover:translate-x-0.5 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer Note - More understated */}
        <div className="mt-8 sm:mt-10 lg:mt-12 pt-4 sm:pt-6 border-t border-white/5">
          <p className="text-xs text-white/25 tracking-wide">
            Design is how it works.
          </p>
        </div>
      </main>
    </div>
  );
}
