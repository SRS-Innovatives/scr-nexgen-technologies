"use client";

const capabilities = [
  {
    title: "Build",
    description: "Products with purpose",
    className: "left-[2%] top-[34%]",
  },
  {
    title: "Engineer",
    description: "Solutions that scale",
    className: "right-[2%] top-[25%]",
  },
  {
    title: "Innovate",
    description: "Ideas into reality",
    className: "left-[6%] bottom-[24%]",
  },
  {
    title: "Evolve",
    description: "Continuously improve",
    className: "right-[5%] bottom-[23%]",
  },
];

const pillars = [
  {
    number: "01",
    title: "SaaS Products",
    description: "Software built for real needs.",
    color: "text-[#805bf5]",
    background: "bg-[#f0eaff]",
  },
  {
    number: "02",
    title: "Custom Solutions",
    description: "Web, mobile and cloud.",
    color: "text-[#2699d4]",
    background: "bg-[#e9f5ff]",
  },
  {
    number: "03",
    title: "Innovation",
    description: "Ideas into new possibilities.",
    color: "text-[#fa806d]",
    background: "bg-[#fff0e9]",
  },
];

const layerStyle = {
  transition: "transform 220ms cubic-bezier(.2,.7,.3,1)",
};

function RibbonArtwork() {
  return (
    <svg
      id="hero-ribbon-svg"
      viewBox="0 0 1440 800"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        {/* Main purple gradient */}
        <linearGradient
          id="ribbonPurple"
          x1="50"
          y1="300"
          x2="1390"
          y2="570"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#B89AF7" stopOpacity=".12" />
          <stop offset=".2" stopColor="#A182F4" stopOpacity=".62" />
          <stop offset=".48" stopColor="#9975EF" stopOpacity=".45" />
          <stop offset=".72" stopColor="#B69AF2" stopOpacity=".56" />
          <stop offset="1" stopColor="#C3A5F4" stopOpacity=".12" />
        </linearGradient>

        {/* Ribbon fade around headline */}
        <linearGradient id="ribbonTextFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity=".8" />
          <stop offset=".25" stopColor="white" stopOpacity=".48" />
          <stop offset=".48" stopColor="white" stopOpacity=".19" />
          <stop offset=".68" stopColor="white" stopOpacity=".32" />
          <stop offset="1" stopColor="white" stopOpacity=".8" />
        </linearGradient>

        <linearGradient
          id="ribbonPeach"
          x1="700"
          y1="450"
          x2="1400"
          y2="300"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#E6B4ED" stopOpacity=".08" />
          <stop offset=".45" stopColor="#F4B5A9" stopOpacity=".48" />
          <stop offset="1" stopColor="#C4A1F4" stopOpacity=".12" />
        </linearGradient>

        <linearGradient
          id="ribbonLight"
          x1="100"
          y1="180"
          x2="1300"
          y2="600"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#E5D9FF" stopOpacity=".12" />
          <stop offset=".35" stopColor="#C4A9FA" stopOpacity=".6" />
          <stop offset=".7" stopColor="#D4B8F4" stopOpacity=".4" />
          <stop offset="1" stopColor="#B99AF3" stopOpacity=".1" />
        </linearGradient>

        <linearGradient
          id="ribbonEdge"
          x1="100"
          y1="250"
          x2="1350"
          y2="650"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#A68AF0" />
          <stop offset=".5" stopColor="#BDA3F3" />
          <stop offset="1" stopColor="#E5B6D9" />
        </linearGradient>

        <filter id="ribbonGlow" x="-20%" y="-30%" width="140%" height="160%">
          <feGaussianBlur stdDeviation="25" />
        </filter>

        <filter id="ribbonSoft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>

        <mask id="ribbonCenterFade">
          <rect width="1440" height="800" fill="url(#ribbonTextFade)" />
        </mask>

        {/* Animated left-to-right reveal with a curved leading edge */}
        <mask
          id="ribbonRevealMask"
          maskUnits="userSpaceOnUse"
          maskContentUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="1440"
          height="800"
        >
          <path fill="white" d="M 0 0 H 0 C 80 180 80 620 0 800 H 0 Z">
            <animate
              attributeName="d"
              from="M 0 0 H 0 C 80 180 80 620 0 800 H 0 Z"
              to="M 0 0 H 1440 C 1520 180 1520 620 1440 800 H 0 Z"
              dur="1.2s"
              begin="0s"
              fill="freeze"
              calcMode="spline"
              keyTimes="0;1"
              keySplines="0.42 0 0.58 1"
            />
          </path>
        </mask>
      </defs>

      {/* The entire artwork is revealed together */}
      <g mask="url(#ribbonRevealMask)">
        {/* Rear atmospheric layers */}
        <g id="ribbon-back" style={layerStyle}>
          {/* Atmospheric glow */}
          <path
            d="
              M -80 420
              C 100 150 260 155 430 315
              C 610 485 740 620 920 535
              C 1110 445 1220 180 1500 215
            "
            stroke="#A98AF4"
            strokeWidth="125"
            opacity=".16"
            filter="url(#ribbonGlow)"
          />

          {/* Rear translucent ribbon */}
          <path
            d="
              M -100 440
              C 80 195 230 160 410 315
              C 590 470 700 625 890 555
              C 1080 485 1190 215 1370 190
              C 1440 180 1500 210 1540 260
            "
            stroke="url(#ribbonLight)"
            strokeWidth="110"
            strokeLinecap="round"
            opacity=".65"
            mask="url(#ribbonCenterFade)"
          />
        </g>

        {/* Main purple ribbon */}
        <g id="ribbon-main" style={layerStyle}>
          <path
            d="
              M -100 500
              C 65 235 220 180 390 330
              C 570 490 685 665 870 605
              C 1060 545 1175 280 1350 225
              C 1420 205 1490 245 1540 290
            "
            stroke="url(#ribbonPurple)"
            strokeWidth="88"
            strokeLinecap="round"
            opacity=".88"
            mask="url(#ribbonCenterFade)"
          />
        </g>

        {/* Inner flowing fold */}
        <g id="ribbon-fold" style={layerStyle}>
          <path
            d="
              M -80 350
              C 100 135 260 120 445 285
              C 630 450 750 560 915 490
              C 1090 420 1190 170 1390 160
            "
            stroke="url(#ribbonLight)"
            strokeWidth="48"
            strokeLinecap="round"
            opacity=".65"
            mask="url(#ribbonCenterFade)"
          />
        </g>

        {/* Peach transition */}
        <g id="ribbon-peach" style={layerStyle}>
          <path
            d="
              M 620 565
              C 800 630 945 595 1090 465
              C 1220 350 1310 265 1460 260
            "
            stroke="url(#ribbonPeach)"
            strokeWidth="48"
            strokeLinecap="round"
            opacity=".65"
          />
        </g>

        {/* Fine contours and highlight */}
        <g id="ribbon-details" style={layerStyle}>
          {/* Fine upper contour */}
          <path
            d="
              M 35 380
              C 185 175 320 165 475 300
              C 655 455 760 555 930 475
              C 1115 390 1200 175 1380 180
            "
            stroke="url(#ribbonEdge)"
            strokeWidth="1.5"
            opacity=".7"
          />

          {/* Fine lower contour */}
          <path
            d="
              M 290 650
              C 490 730 700 735 900 650
              C 1080 575 1220 510 1400 470
            "
            stroke="#B69AF3"
            strokeWidth="1.2"
            opacity=".55"
          />

          {/* Soft highlight */}
          <path
            d="
              M 30 470
              C 180 230 270 220 430 355
              C 600 500 720 640 890 585
              C 1080 525 1200 260 1390 210
            "
            stroke="#FFFFFF"
            strokeWidth="2"
            opacity=".5"
          />
        </g>

        {/* Orbital points */}
        <g id="ribbon-orbits" style={layerStyle}>
          <circle cx="145" cy="265" r="5" fill="#8661F2" />
          <circle cx="1280" cy="175" r="5" fill="#8661F2" />
          <circle cx="310" cy="660" r="5" fill="#8661F2" />
          <circle cx="1195" cy="565" r="5" fill="#8661F2" />
        </g>
      </g>
    </svg>
  );
}

/* Very subtle lines that pass in front of the headline */
function RibbonTextOverlay() {
  return (
    <svg
      viewBox="0 0 1440 800"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="textOverlayGradient"
          x1="100"
          y1="200"
          x2="1350"
          y2="600"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#9471E9" stopOpacity=".05" />
          <stop offset=".45" stopColor="#A78AF0" stopOpacity=".2" />
          <stop offset=".75" stopColor="#D6A7E8" stopOpacity=".18" />
          <stop offset="1" stopColor="#F1B6A9" stopOpacity=".05" />
        </linearGradient>
      </defs>

      <path
        d="
          M 50 390
          C 210 185 340 195 510 345
          C 700 515 820 560 1000 435
          C 1160 320 1280 205 1420 220
        "
        stroke="url(#textOverlayGradient)"
        strokeWidth="2"
        opacity=".8"
      />
    </svg>
  );
}

function CapabilityLabel({ title, description, className }) {
  return (
    <div
      className={`absolute z-30 hidden items-start gap-3 sm:flex ${className}`}
    >
      <span className="mt-1 h-[30px] w-[3px] shrink-0 rounded-full bg-[#8966F3]" />

      <div>
        <h3 className="text-[14px] font-bold tracking-[-0.3px] text-[#202032]">
          {title}
        </h3>

        <p className="mt-0.5 whitespace-nowrap text-[12px] text-[#777789]">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  const handlePointerMove = (event) => {
    if (event.pointerType !== "mouse") return;

    const section = event.currentTarget;
    const svg = section.querySelector("#hero-ribbon-svg");

    if (!svg) return;

    const rect = section.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    const moveLayer = (id, xStrength, yStrength) => {
      const layer = svg.querySelector(`#${id}`);

      if (!layer) return;

      layer.style.transform = `translate(${x * xStrength}px, ${y * yStrength}px)`;
    };

    moveLayer("ribbon-back", -25, -14);
    moveLayer("ribbon-main", 38, 22);
    moveLayer("ribbon-fold", -48, 26);
    moveLayer("ribbon-peach", 55, -24);
    moveLayer("ribbon-details", 60, 30);
    moveLayer("ribbon-orbits", -35, 20);
  };

  const handlePointerLeave = (event) => {
    const svg = event.currentTarget.querySelector("#hero-ribbon-svg");

    if (!svg) return;

    const layerIds = [
      "ribbon-back",
      "ribbon-main",
      "ribbon-fold",
      "ribbon-peach",
      "ribbon-details",
      "ribbon-orbits",
    ];

    layerIds.forEach((id) => {
      const layer = svg.querySelector(`#${id}`);

      if (layer) {
        layer.style.transform = "translate(0px, 0px)";
      }
    });
  };

  return (
    <main className="overflow-hidden">
      <section
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative isolate flex min-h-[760px] h-[calc(100svh-76px)] flex-col overflow-hidden bg-[#FCFAF8]"
      >
        {/* Ambient background */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-[10%] top-[20%] h-[420px] w-[420px] rounded-full bg-[#FFE9DD]/25 blur-[130px]" />

          <div className="absolute -right-[10%] top-[10%] h-[480px] w-[480px] rounded-full bg-[#E7DCFF]/30 blur-[140px]" />
        </div>

        {/* Ribbon behind the text */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <RibbonArtwork />
        </div>

        {/* Main composition */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 sm:px-10 lg:px-[7.2%]">
          {/* Headline and CTA */}
          <div className="relative z-20 mx-auto w-full max-w-[1050px] pt-[76px] text-center sm:pt-[88px]">
            {/* Eyebrow */}
            <div className="mb-9 flex items-center justify-center gap-4">
              <span className="hidden h-px w-14 bg-[#B8A0F8] sm:block" />

              <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[2.5px] text-[#444154]">
                <span>Products</span>
                <span className="text-[#B6A9D5]">/</span>
                <span>Engineering</span>
                <span className="text-[#B6A9D5]">/</span>
                <span>Innovation</span>
              </div>

              <span className="hidden h-px w-14 bg-[#B8A0F8] sm:block" />
            </div>

            {/* Main heading */}
            <h1
              className="relative z-20 text-[clamp(40px,5.1vw,76px)] font-semibold leading-[1.12] tracking-[-0.055em] text-[#191928]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              <span className="block">We turn real-world</span>

              <span className="block">problems into</span>

              <span className="block pb-[0.12em] leading-[1.18]">
                <span className="bg-gradient-to-r from-[#7655F1] via-[#A17BE9] to-[#B98AD9] bg-clip-text text-transparent">
                  meaningful technology
                </span>
                <span className="text-[#191928]">.</span>
              </span>
            </h1>

            {/* Supporting text */}
            <p className="mx-auto mt-5 max-w-[610px] text-[15px] leading-[1.9] text-[#777789] sm:text-[16px]">
              We build our own software products, engineer digital solutions for
              businesses, and explore ideas that move technology forward.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#products"
                className="group inline-flex h-[53px] items-center gap-6 rounded-full bg-[#211D3E] px-7 text-[13px] font-semibold text-white shadow-[0_8px_25px_rgba(37,29,71,0.12)] transition duration-300 hover:-translate-y-1 hover:bg-[#7655F1]"
              >
                Explore our products
                <span className="text-[18px] transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="#services"
                className="inline-flex h-[53px] items-center gap-5 rounded-full border border-[#BDB4CC] bg-white/65 px-7 text-[13px] font-semibold text-[#29273A] transition duration-300 hover:-translate-y-1 hover:border-[#7655F1] hover:bg-white"
              >
                What we build
                <span className="text-[17px] text-[#7655F1]">↗</span>
              </a>
            </div>
          </div>

          {/* Fine overlay above the headline */}
          <div className="pointer-events-none absolute inset-0 z-[25] opacity-100">
            <RibbonTextOverlay />
          </div>

          {/* Floating labels */}
          <div className="pointer-events-none absolute inset-0 z-30">
            {capabilities.map((item) => (
              <CapabilityLabel
                key={item.title}
                title={item.title}
                description={item.description}
                className={item.className}
              />
            ))}
          </div>

          {/* Bottom capability strip */}
          <div className="relative z-40 mx-auto mb-5 mt-auto grid w-full max-w-[1240px] shrink-0 grid-cols-1 border-y border-[#E9E3ED] bg-[#FCFAF8]/80 backdrop-blur-[4px] sm:grid-cols-3">
            {pillars.map((item, index) => (
              <a
                key={item.number}
                href={
                  index === 0
                    ? "#products"
                    : index === 1
                      ? "#services"
                      : "#about"
                }
                className={`group flex min-h-[100px] items-center gap-5 px-6 py-5 transition-colors hover:bg-white/70 sm:px-8 ${
                  index !== 2 ? "sm:border-r sm:border-[#E5DEEA]" : ""
                } ${
                  index !== 0 ? "border-t border-[#E9E3ED] sm:border-t-0" : ""
                }`}
              >
                <span
                  className={`flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[13px] text-[15px] font-bold ${item.color} ${item.background}`}
                >
                  {item.number}
                </span>

                <div className="min-w-0">
                  <h3 className="text-[16px] font-bold tracking-[-0.5px] text-[#202032]">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-[13px] text-[#777789]">
                    {item.description}
                  </p>
                </div>

                <span className="ml-auto text-[15px] text-[#AAA5B4] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#7655F1]">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
