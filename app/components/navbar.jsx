// "use client";

// import { useState, useRef, useEffect } from "react";
// import Link from "next/link";
// import { gsap } from "gsap";

// export default function Navbar() {

//     const [open, setOpen] = useState(false);
//     const [darkUI,setDarkUI] = useState(false);

//     const blobRef = useRef(null);
//     const linksContainerRef = useRef(null);
//     const linksRef = useRef([]);
//     const overlayRef = useRef(null);

//     const links = [
//         { name: "Home", href: "/" },
//         { name: "About", href: "#about" },
//         { name: "Technologies", href: "#technologies" },
//         { name: "Product", href: "#product" },
//         { name: "Team", href: "#team" }
//     ];

//     useEffect(() => {

//         if (open) {

//             gsap.to(blobRef.current, {
//                 width: 520,
//                 paddingLeft: 32,
//                 paddingRight: 60,
//                 duration: 0.6,
//                 ease: "elastic.out(1,0.75)"
//             });

//             gsap.to(overlayRef.current, {
//                 opacity: 1,
//                 backdropFilter: "blur(6px)",
//                 duration: 0.4
//             });

//             gsap.to(linksContainerRef.current, {
//                 opacity: 1,
//                 duration: 0.2
//             });

//             gsap.fromTo(
//                 linksRef.current,
//                 { opacity: 0, x: 30 },
//                 { opacity: 1, x: 0, stagger: 0.08, duration: 0.4, delay: 0.15 }
//             );

//         } else {

//             gsap.to(blobRef.current, {
//                 width: 60,
//                 paddingLeft: 0,
//                 paddingRight: 0,
//                 duration: 0.5,
//                 ease: "power3.inOut"
//             });

//             gsap.to(overlayRef.current, {
//                 opacity: 0,
//                 duration: 0.3
//             });

//             gsap.to(linksContainerRef.current, {
//                 opacity: 0,
//                 duration: 0.2
//             });

//         }

//     }, [open]);

//     useEffect(() => {

// const handleScroll = () => {
//   if(window.scrollY > 200){
//     setDarkUI(true);
//   } else {
//     setDarkUI(false);
//   }
// };

// window.addEventListener("scroll",handleScroll);

// return () => window.removeEventListener("scroll",handleScroll);

// },[]);

//     return (

//         <>

//             {/* PAGE BLUR */}

//             <div
//                 ref={overlayRef}
//                 className="fixed inset-0 opacity-0 pointer-events-none z-40"
//             />

//             <header className="fixed top-6 left-0 w-full z-50">

//                 <div className="flex items-center justify-between px-12">

//                     {/* LOGO */}

//                     <img
//                         src="https://www.cstcs.in/Images/Cambrian_Logo.png"
//                         className="h-8 mix-blend-difference"
//                     />

//                     {/* GLASS BLOB */}

//                     <div
//                         ref={blobRef}
//                         className="
// relative
// flex items-center
// justify-end
// overflow-hidden
// rounded-full

// bg-gradient-to-b
// from-white/30
// to-white/5

// backdrop-blur-3xl
// border border-white/30

// shadow-[0_8px_30px_rgba(0,0,0,0.15)]

// hover:brightness-110
// transition

// h-[60px]
// w-[60px]
// "

//                     >

//                         {/* GLASS HIGHLIGHT */}

//                         <div
//                             className="
// absolute inset-0
// rounded-full
// bg-gradient-to-b
// from-white/40
// to-transparent
// opacity-40
// pointer-events-none
// "
//                         />

//                         {/* LINKS */}

//                         <div
//                             ref={linksContainerRef}
//                             className="flex gap-8 text-sm font-medium whitespace-nowrap text-white mr-12 opacity-0"
//                         >

//                             {links.map((link, i) => (

//                                 <Link
//   key={link.name}
//   href={link.href}
//   ref={(el)=>linksRef.current[i]=el}
//   className="opacity-0"
//   onClick={() => setOpen(false)}
// >
//   {link.name}
// </Link>

//                             ))}

//                         </div>

//                         {/* MENU BUTTON */}

//                         <button
//                             onClick={() => setOpen(!open)}
//                             className="absolute right-4 top-1/2 -translate-y-1/2 w-[26px] h-[18px]"

//                         >

//                             <div className="relative w-full h-full">

//                                 <span
//                                     className={`absolute left-0 w-full h-[2px] bg-white transition duration-300 ${open ? "top-1/2 rotate-45" : "top-0"
//                                         }`}
//                                 />

//                                 <span
//                                     className={`absolute left-0 w-full h-[2px] bg-white transition duration-300 ${open ? "opacity-0" : "top-1/2 -translate-y-1/2"
//                                         }`}
//                                 />

//                                 <span
//                                     className={`absolute left-0 w-full h-[2px] bg-white transition duration-300 ${open ? "top-1/2 -rotate-45" : "bottom-0"
//                                         }`}
//                                 />

//                             </div>

//                         </button>

//                     </div>

//                 </div>

//             </header>

//         </>

//     );
// }















// "use client";

// import { useState, useRef, useEffect } from "react";
// import { usePathname } from "next/navigation";
// import Link from "next/link";
// import { gsap } from "gsap";

// function parseCssColor(color) {
//     const values = color?.match(/[\d.]+/g);
//     if (!values || values.length < 3) return null;
//     const [r, g, b, a = "1"] = values.map(Number);
//     if ([r, g, b, a].some(Number.isNaN)) return null;
//     return { r, g, b, a };
// }

// function getPerceivedLuminance({ r, g, b }) {
//     return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
// }

// function getBackdropColor(element) {
//     let node = element;

//     while (node && node !== document.documentElement) {
//         const style = window.getComputedStyle(node);
//         const bgColor = parseCssColor(style.backgroundColor);

//         if (bgColor && bgColor.a > 0.05) {
//             return bgColor;
//         }

//         if (style.backgroundImage && style.backgroundImage !== "none") {
//             const match = style.backgroundImage.match(/rgba?\([^)]+\)/i);
//             if (match) {
//                 const gradientColor = parseCssColor(match[0]);
//                 if (gradientColor) return gradientColor;
//             }
//         }

//         node = node.parentElement;
//     }

//     return parseCssColor(window.getComputedStyle(document.body).backgroundColor) ?? {
//         r: 255,
//         g: 255,
//         b: 255,
//         a: 1
//     };
// }

// export default function Navbar() {

//     const [open, setOpen] = useState(false);
//     const [darkUI, setDarkUI] = useState(false);
//     const logoUrl = "/cambrian-logo.png";
//     const pathname = usePathname();

//     const blobRef = useRef(null);
//     const linksContainerRef = useRef(null);
//     const linksRef = useRef([]);
//     const overlayRef = useRef(null);

//     const links = [
//         { name: "Home", href: "/" },
//         { name: "About", href: "#about" },
//         { name: "Technologies", href: "#technologies" },
//         { name: "Product", href: "#product" },
//         { name: "Team", href: "#team" }
//     ];

//     useEffect(() => {

//         if (open) {

//             gsap.to(blobRef.current, {
//                 width: 520,
//                 paddingLeft: 32,
//                 paddingRight: 60,
//                 duration: 0.6,
//                 ease: "elastic.out(1,0.75)"
//             });

//             gsap.to(overlayRef.current, {
//                 opacity: 1,
//                 backdropFilter: "blur(6px)",
//                 duration: 0.4
//             });

//             gsap.to(linksContainerRef.current, {
//                 opacity: 1,
//                 duration: 0.2
//             });

//             gsap.fromTo(
//                 linksRef.current,
//                 { opacity: 0, x: 30 },
//                 { opacity: 1, x: 0, stagger: 0.08, duration: 0.4, delay: 0.15 }
//             );

//         } else {

//             gsap.to(blobRef.current, {
//                 width: 60,
//                 paddingLeft: 0,
//                 paddingRight: 0,
//                 duration: 0.5,
//                 ease: "power3.inOut"
//             });

//             gsap.to(overlayRef.current, {
//                 opacity: 0,
//                 duration: 0.3
//             });

//             gsap.to(linksContainerRef.current, {
//                 opacity: 0,
//                 duration: 0.2
//             });

//         }

//     }, [open]);

//     useEffect(() => {
//         const updateLogoContrast = () => {
//             const sampleX = Math.min(90, window.innerWidth - 1);
//             const sampleY = Math.min(40, window.innerHeight - 1);
//             const elementUnderLogo = document.elementFromPoint(sampleX, sampleY);
//             if (!elementUnderLogo) return;

//             const bgColor = getBackdropColor(elementUnderLogo);
//             const luminance = getPerceivedLuminance(bgColor);

//             // On lighter backdrops use dark logo, on darker backdrops use white logo.
//             setDarkUI(luminance > 0.58);
//         };

//         const raf = window.requestAnimationFrame(updateLogoContrast);
//         window.addEventListener("scroll", updateLogoContrast, { passive: true });
//         window.addEventListener("resize", updateLogoContrast);

//         return () => {
//             window.cancelAnimationFrame(raf);
//             window.removeEventListener("scroll", updateLogoContrast);
//             window.removeEventListener("resize", updateLogoContrast);
//         };
//     }, [pathname]);

    

//     return (

//         <>

//             {/* PAGE BLUR */}

//             <div
//                 ref={overlayRef}
//                 className="fixed inset-0 opacity-0 pointer-events-none z-40"
//             />

//             <header className="fixed top-6 left-0 w-full z-50">

//                 <div className="flex items-center justify-between px-12">

//                     {/* LOGO */}

//                     <img
//   src={logoUrl}
//   alt="Cambrian SkillsDA logo"
//   className={`h-8 w-auto transition ${darkUI ? "brightness-0" : "brightness-0 invert"}`}
// />

//                     {/* GLASS BLOB */}

//                     <div
//                         ref={blobRef}
//                         className="
// relative
// flex items-center
// justify-end
// overflow-hidden
// rounded-full
// bg-white
// border border-white/70
// mix-blend-difference
// text-black
// shadow-[0_8px_30px_rgba(0,0,0,0.2)]
// transition
// hover:brightness-110
// h-[40px]
// w-[20px] 
// "

//                     >

//                         {/* GLASS HIGHLIGHT */}

//                         <div
//                             className="
// absolute inset-0
// rounded-full
// bg-gradient-to-b
// from-black/20
// to-transparent
// opacity-50
// pointer-events-none
// "
//                         />

//                         {/* LINKS */}

//                         <div
//                             ref={linksContainerRef}
//                             className="flex gap-8 text-sm font-medium whitespace-nowrap mr-12 opacity-0 text-black"
//                         >

//                             {links.map((link, i) => (

//                                 <Link
//   key={link.name}
//   href={link.href}
//   ref={(el)=>linksRef.current[i]=el}
//   className="opacity-0"
//   onClick={() => setOpen(false)}
// >
//   {link.name}
// </Link>

//                             ))}

//                         </div>

//                         {/* MENU BUTTON */}

//                         <button
//                             onClick={() => setOpen(!open)}
//                             className="absolute right-4 top-1/2 -translate-y-1/2 w-[25px] h-[18px]"

//                         >

//                             <div className="relative w-full h-full">

// <span
// className={`absolute left-0 w-full h-[2px] bg-black transition duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`}
// />

// <span
// className={`absolute left-0 w-full h-[2px] bg-black transition duration-300 ${open ? "opacity-0" : "top-1/2 -translate-y-1/2"}`}
// />

// <span
// className={`absolute left-0 w-full h-[2px] bg-black transition duration-300 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`}
// />

// </div>

//                         </button>

//                     </div>

//                 </div>

//             </header>

//         </>

//     );
// }

















"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import Image from "next/image";

const links = [
  { id: "01", name: "About", href: "#about" },
  { id: "02", name: "Vision", href: "#vision" },
  { id: "03", name: "Technology", href: "#technology" },
  { id: "04", name: "Product", href: "#product" },
  { id: "05", name: "Team", href: "#team" },
  { id: "06", name: "Contact", href: "#contact" },
];

export default function SovereignNav() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const linksRef = useRef([]);
  const buttonRef = useRef(null);

  // We use a Master Timeline approach to ensure the close is a mirror of the open
  const animateNav = useCallback((isOpen) => {
    const tl = gsap.timeline({ defaults: { ease: "expo.inOut" } });

    if (isOpen) {
      // OPENING
      tl.to(containerRef.current, {
        width: "440px",
        duration: 0.6,
        ease: "expo.out"
      })
      .to(containerRef.current, {
        height: "500px",
        borderRadius: "32px",
        duration: 0.7,
      }, "-=0.3")
      .to(contentRef.current, {
        opacity: 1,
        y: 0,
        pointerEvents: "auto",
        duration: 0.4,
      }, "-=0.5")
      .fromTo(linksRef.current, 
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.05, duration: 0.6, ease: "power4.out" },
        "-=0.4"
      );
    } else {
      // CLOSING - Symmetrical and Smooth
      tl.to(linksRef.current, {
        x: 20,
        opacity: 0,
        stagger: 0.02,
        duration: 0.3,
        ease: "power2.in"
      })
      .to(contentRef.current, {
        opacity: 0,
        y: 15,
        duration: 0.3,
        pointerEvents: "none"
      }, "-=0.2")
      .to(containerRef.current, {
        height: "52px",
        duration: 0.6,
      }, "-=0.1")
      .to(containerRef.current, {
        width: "140px",
        borderRadius: "26px",
        duration: 0.5,
      }, "-=0.4");
    }
  }, []);

  useEffect(() => {
    animateNav(open);
  }, [open, animateNav]);

  const toggleNav = () => setOpen(!open);

  // MAGNETIC PHYSICS
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.35;
    const y = (clientY - (top + height / 2)) * 0.35;
    gsap.to(buttonRef.current, { x, y, duration: 0.4 });
  };

  const handleMouseLeave = () => {
    gsap.to(buttonRef.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
  };

  return (
    <header className="fixed top-0 left-0 w-full z-[100] p-8 md:p-12 flex justify-between items-start pointer-events-none font-sans">
      
      {/* LOGO SECTION */}
      <div className="pt-2 pointer-events-auto">
        <Link href="/" className="group flex flex-col gap-1 transition-transform active:scale-95">
          <div className="flex items-center gap-2">
            <Image
              src="/cambrian-logo.png"   
              alt="Cambrian Logo"
              width={120}          
              height={40}         
              priority             
              className="grayscale group-hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </Link>
      </div>

      {/* THE NAV PILL */}
      <div
        ref={containerRef}
        className="relative overflow-hidden bg-white/95 backdrop-blur-3xl  shadow-[0_30px_90px_-20px_rgba(0,0,0,0.12)] flex flex-col pointer-events-auto"
        style={{ width: "140px", height: "52px", borderRadius: "26px" }}
      >
        {/* MAGNETIC TRIGGER */}
        <button 
          ref={buttonRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={toggleNav}
          className="absolute top-0 right-0 w-[140px] h-[52px] flex items-center justify-between px-7 z-50 group"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] text-zinc-900 font-bold uppercase">
            {open ? "Close" : "Index"}
          </span>
          <div className="flex flex-col gap-1.5 items-end">
             <span className={`h-[1.5px] bg-zinc-900 transition-all duration-500 ${open ? 'w-5 rotate-45 translate-y-[3.5px]' : 'w-5'}`} />
             <span className={`h-[1.5px] bg-zinc-900 transition-all duration-500 ${open ? 'w-5 -rotate-45 -translate-y-[3.5px]' : 'w-3'}`} />
          </div>
        </button>

        {/* NAVIGATION CONTENT */}
        <div 
          ref={contentRef} 
          className="mt-24 px-10 opacity-0 pointer-events-none translate-y-4"
        >
          <nav className="flex flex-col">
            {links.map((link, i) => (
              <Link
                key={link.id}
                href={link.href}
                ref={el => (linksRef.current[i] = el)}
                onClick={() => setOpen(false)} // This triggers the useEffect -> animateNav(false)
                className="group relative flex items-center justify-between py-2 border-b border-zinc-100 last:border-0"
              >
                <div className="flex items-center gap-6">
                  <span className="text-[10px] font-mono text-zinc-300 font-bold">({link.id})</span>
                  <span className="text-4xl font-light tracking-tighter text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-3 transition-all duration-500">
                    {link.name}
                  </span>
                </div>
                <div className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-blue-600">
                      <path d="M5 12H19M19 12L13 6M19 12L13 18" strokeLinecap="round" strokeLinejoin="round"/>
                   </svg>
                </div>
              </Link>
            ))}
          </nav>

          {/* SYSTEM FOOTER */}
          
        </div>
      </div>
    </header>
  );
}