import UnicornScene from "unicornstudio-react";
import Ribbons from './Ribbons';

import { useEffect, useState } from "react";
function App() {
  // Loader UI only, no JS logic
  const images = [
    "/images/1.png",
    "/images/2.png",
    "/images/3.png",
    "/images/4.png",
    "/images/1.png",
    "/images/2.png",
    "/images/3.png",
    "/images/4.png",
  ];

  // Device/resolution check
  const [unsupported, setUnsupported] = useState(false);
  useEffect(() => {
    function checkDevice() {
      // Check for small screens or touch devices
      const isSmall = window.innerWidth < 1024;
      const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 1;
      setUnsupported(isSmall || isTouch);
    }
    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  if (unsupported) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f4f4f4" }}>
        <div style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 28, color: "#222", marginBottom: 16 }}>Not supported device/resolution</h2>
          <p style={{ fontSize: 18, color: "#555" }}>This app is only for PC/laptop devices.<br />Please open on a desktop for the best experience.</p>
        </div>
      </div>
    );
  }

  return (
    <main className="overflow-hidden h-full">
      <div className="absolute w-screen h-screen mix-blend-lighten">
        <Ribbons
          baseThickness={30}
          colors={['#000']}
          speedMultiplier={.4}
          maxAge={500}
        />
      </div>
      <div className="fixed inset-0 bg-[#f4f4f4] flex items-center justify-center z-100 loader-ui-css-only">
        <div className="absolute left-32 bottom-70 flex flex-col items-start">
          <div className="w-48 h-1 bg-gray-300 rounded-full mb-4 overflow-hidden">
            <div className="h-full bg-gray-600 rounded-full loader-progress-bar" />
          </div>
          <p className="text-gray-600 font-medium text-lg tracking-wide">loading your experience</p>
        </div>
        <div className="relative flex items-center justify-center loader-stack">
          {images.map((src, idx) => (
            <div
              key={idx}
              className={`loader-layer loader-layer-${idx + 1} absolute`}
            >
              <img
                src={src}
                alt={`Loading layer ${idx + 1}`}
                className="object-cover"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>

      <UnicornScene className="!absolute -z-10 !h-[110vh]" projectId="ogk1ZSAnHQxg8VbxiFeW" />
      <div className="px-12 h-full flex flex-col ">
        <nav className="flex justify-between px-7 pt-11.25">
          <div className="flex items-center gap-2">
            <img className="h-9" src="/logo/logo.svg" alt="" />
            <h1 className="text-3xl tracking-tighter">aliens tattoo</h1>
          </div>
          <ul className="flex items-center gap-7 tracking-[-0.015em] text-lg font-medium">
            <li>
              <a href="#">home</a>
            </li>
            <li>
              <a href="#">why we are special</a>
            </li>
            <li>
              <a href="#">samples</a>
            </li>
            <li>
              <a href="#">book an appointment</a>
            </li>
          </ul>
        </nav>
        <section className="flex items-end flex-1">
          <div className="w-full">
            <p className=" text-[1.4rem] max-w-[34rem] mb-9.5 leading-10.5">
              India’s most premium tattoo studio & some random stuff about us and how
              ⠀<span className="font-edwards text-dark-green text-5xl"><span>aliens</span><span className="text-2xl">⠀</span><span>Tattoo</span></span>⠀
              is the one which you should choose.
            </p>

            <a href="https://www.alienstattoo.com/">
              <svg className="mix-blend-darken hover:brightness-105 hover:scale-105 transition-transform duration-200 " width="534" height="152" viewBox="0 0 534 152" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#texture)">
                  <rect x="23" y="23" width="488" height="106" fill="#93C65D" />
                </g>
                <text
                  fill="black"
                  xmlSpace="preserve"
                  style={{ whiteSpace: "pre" }}
                  fontFamily="Helvetica Now Display"
                  fontSize="50"
                  fontWeight="bold"
                  letterSpacing="-0.03em"
                >
                  <tspan x="68" y="94.75">book appointment</tspan>
                </text>
                <defs>
                  <filter
                    id="texture"
                    x="0"
                    y="0"
                    width="534"
                    height="152"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                  >
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                    <feTurbulence type="fractalNoise" baseFrequency="0.015 0.009" numOctaves="3" seed="2">
                      <animate attributeName="seed" values="2;1000" dur="200s" repeatCount="indefinite" />
                    </feTurbulence>
                    <feDisplacementMap in="shape" scale="25" xChannelSelector="R" yChannelSelector="G" result="displacedImage" width="100%" height="100%" />
                  </filter>
                </defs>
              </svg>
            </a>

            <div className="flex justify-between w-full text-[17rem] leading-63 h-63 tracking-[-0.06em] pointer-events-none">
              <div className="">we're</div>
              <div className="mix-blend-color-burn text-dark-green">aliens*</div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
