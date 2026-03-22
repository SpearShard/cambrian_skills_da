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

import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import Link from "next/link";

const links = [
  { id: "01", name: "Core", href: "/" },
  { id: "02", name: "Vision", href: "#about" },
  { id: "03", name: "Labs", href: "#technologies" },
  { id: "04", name: "Tattva", href: "#product" },
];

export default function TailwindGlassNav() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    if (open) {
      gsap.to(containerRef.current, {
        width: "400px",
        height: "340px",
        duration: 0.8,
        ease: "expo.out",
      });

      gsap.fromTo(linksRef.current, 
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, delay: 0.3, ease: "power4.out" }
      );
    } else {
      gsap.to(containerRef.current, {
        width: "140px",
        height: "52px",
        duration: 0.6,
        ease: "power4.inOut"
      });
    }
  }, [open]);

  return (
    // Ensure fonts are loaded in your layout.js or via @next/font
    <header className="fixed top-0 left-0 w-full z-[100] p-10 flex justify-between items-start font-sans">
      
      {/* LOGO: Clean, high-contrast black for the light layout */}
      <div className="pt-2">
        <Link href="/" className="group flex flex-col">
          <span className="text-[9px] font-mono tracking-[0.5em] text-black/30 mb-1">CAMBRIAN</span>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-medium tracking-tighter text-black uppercase">Skills</span>
            <span className="text-xl font-extralight italic text-black/40">DA</span>
          </div>
        </Link>
      </div>

      {/* THE PILL: Balanced for a white background */}
      <div
        ref={containerRef}
        className={`
          relative overflow-hidden
          bg-white/80 backdrop-blur-3xl 
          border border-black/[0.06]
          shadow-[0_20px_50px_rgba(0,0,0,0.05)]
          flex flex-col origin-top-right transition-all duration-500
          ${open ? "rounded-[32px]" : "rounded-[26px]"}
        `}
      >
        {/* PILL TRIGGER */}
        <button 
          onClick={() => setOpen(!open)}
          className="absolute top-0 right-0 w-[140px] h-[52px] flex items-center justify-between px-6 group"
        >
          <span className="text-[10px] font-mono tracking-widest text-black/40 group-hover:text-black transition-colors">
            {open ? "CLOSE" : "MENU"}
          </span>
          <div className="flex flex-col gap-1.5 items-end">
             <span className={`h-[1px] bg-black transition-all duration-500 ${open ? 'w-4 rotate-45 translate-y-[2px]' : 'w-5'}`} />
             <span className={`h-[1px] bg-black transition-all duration-500 ${open ? 'w-4 -rotate-45 -translate-y-[4.5px]' : 'w-3'}`} />
          </div>
        </button>

        {/* CONTENT (Only rendered when expanding) */}
        {open && (
          <nav className="mt-20 px-10 flex flex-col gap-6">
            {links.map((link, i) => (
              <Link
                key={link.id}
                href={link.href}
                ref={el => linksRef.current[i] = el}
                onClick={() => setOpen(false)}
                className="group flex items-center gap-6 py-2 border-b border-black/[0.03] hover:border-black/10 transition-colors"
              >
                <span className="text-[10px] font-mono text-black/20 group-hover:text-cyan-600 transition-colors">
                  {link.id}
                </span>
                <span className="text-4xl font-extralight tracking-tighter text-black/60 group-hover:text-black group-hover:pl-4 transition-all duration-700">
                  {link.name}
                </span>
              </Link>
            ))}
            
            <div className="mt-6 flex justify-between items-center opacity-30">
                <span className="text-[8px] font-mono tracking-widest uppercase italic">Node: 03-22-26</span>
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
