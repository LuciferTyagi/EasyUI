import { faReact } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useRef, useState } from "react";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

import { motion } from "motion/react";
// import TestimonialSlider from "../";
import AnimatedHeading from "../../Hooks/AnimatedHeading.jsx";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { ScrollTrigger } from "gsap/all";
import ComponentRequestDialog from "../../ui/navigation/NavItems.jsx";
import { wordArray } from "../../Utils/Constant.js";
import TestimonialSlider from "../TestimonialCard.jsx";
const FlipAnimation = ({ children }) => {
  return (
    <motion.span
      initial="initial"
      whileHover="hovered"
      className="text-white bg--300 mr-2 relative overflow-hidden whitespace-nowrap text-2xl"
    >
      <motion.div
        variants={{
          initial: { y: 0 },
          hovered: { y: "-100%" },
        }}
      >
        {children}
      </motion.div>
      <motion.div
        className="absolute inset-0"
        variants={{
          initial: { y: "100%" },
          hovered: { y: 0 },
        }}
      >
        {children}
      </motion.div>
    </motion.span>
  );
};
const HeroSection = () => {
  gsap.registerPlugin(SplitText, ScrollTrigger);
  const headingRef = useRef(null);
  const splitRef = useRef(null);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const arrowRef = useRef(null);

  useGSAP(() => {
    const btn = buttonRef.current;
    const arrow = arrowRef.current;

    const tl = gsap.timeline({ paused: true });
    tl.to(btn, { scale: 1.05, duration: 0.25, ease: "power2.out" }, 0);
    tl.to(arrow, { x: 6, duration: 0.25, ease: "power2.out" }, 0);

    const handleEnter = () => tl.play();
    const handleLeave = () => tl.reverse();

    btn.addEventListener("mouseenter", handleEnter);
    btn.addEventListener("mouseleave", handleLeave);

    return () => {
      btn.removeEventListener("mouseenter", handleEnter);
      btn.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  useEffect(() => {
    // 3. Guard: ensure the ref is attached
    if (!headingRef.current) return;

    // 4. Split the text into characters
    splitRef.current = new SplitText(headingRef.current, { type: "chars" });
    const chars = splitRef.current.chars;

    // 5. Animate from off-screen
    gsap.from(chars, {
      yPercent: 50,
      duration: 0.8,
      ease: "back.out",
      stagger: 0.02,
    });

    // 6. Cleanup on unmount
    return () => {
      splitRef.current.revert();
      splitRef.current = null;
    };
  }, []);
  const handleOpenDialog = () => {
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
  };
  return (
    <section className="Hero-Section bg-pink-400 w-full  px-4 py-20 font-inter">
      <div className="Hero-Section-Info&Card w-full  max-w-[1400px]  mx-auto flex flex-col xl:grid xl:grid-cols-2 xl:gap-10  bg-red-200  ">
        <div className="Hero-Section-Info flex flex-col items-start bg-green-300">
          <button
            ref={buttonRef}
            onClick={handleOpenDialog}
            className="Request-Buttom flex items-center gap-2 bg-neutral-100 rounded-full p-3 ring-1 ring-[#00000060] "
          >
            <span className="text-xs">Request For Components</span>
            <FontAwesomeIcon
              ref={arrowRef}
              icon={faArrowRight}
              className="size-3"
            />
          </button>
          <h1 className="font-bold text-4xl md:text-7xl text-[#3F3F46] my-4 ">
            EasyUI, Effortless<br></br> UI For{" "}
            <AnimatedHeading words={wordArray} />
          </h1>

          <h3
            ref={headingRef}
            className="split text-base sm:text-xl text-[#000000] my-4 max-w-xl"
          >
            Easy UI provides ready-to-use UI components that integrate
            seamlessly into your projects—no need to build from scratch or
            install any external libraries.
          </h3>
          <div className="Hero-Buttons flex flex-col sm:flex-row   gap-4 w-full">
            <button className="Component-Button w-full bg-slate-900 p-4 rounded-2xl sm:w-52">
              <a href="#" className="text-white ">
                Browse Components
              </a>
            </button>
            <button className="GetStarted-Button w-full sm:sm:w-52 bg-white-900 p-4 rounded-2xl hover:shadow-lg transition duration-200 shadow-[-20px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]">
              <a href="#" className="text-black/60 ">
                Get Started
              </a>
            </button>
          </div>
          <div className="Build-Using flex gap-4 bg--300 text-sm mt-8 opacity-60">
            <div className="flex gap-1 md:gap-2 items-center">
              <FontAwesomeIcon icon={faReact} className="size-4 md:size-10" />
              <span className="font-semibold text--700">React.js</span>
            </div>
            <div className="flex gap-1 md:gap-2 items-center">
              <img
                src="/images/tailwind.svg"
                alt="css"
                className="size-4 md:size-10"
              />
              <span className="font-semibold text--700">TailwindCSS</span>
            </div>
          </div>
        </div>

        <div className="Hero-Section-Card sm:max-w-[450px] lg:max-w-[500px] xl:max-w-[100%] xl:mx-0  mx-auto mt-20 xl:mt-0 bg-yellow-300">
          <div className="Hover-Me bg-[#1d1c20] border border-white/[0.08]  relative overflow-hidden w-full rounded-xl p-4">
            <h2 className="text-white mb-4">
              Accelerate Your Development Workflow
            </h2>
            <p className="text-[#a9a9a9] text-sm">
              Save time with ready-to-use React components, optimized for
              performance and accessibility.
            </p>
            <div className="Hover-Me-Animation h-20 xl:h-40 flex items-center text-white">
              <FlipAnimation>Hover</FlipAnimation>
              <FlipAnimation>Me</FlipAnimation>
              <FlipAnimation>Here</FlipAnimation>
              <FlipAnimation>!</FlipAnimation>
            </div>
          </div>
          <div className="flex items-center justify-center mt-5 bg-green-400 px-4">
            <TestimonialSlider />
          </div>
        </div>
      </div>

      <ComponentRequestDialog open={open} onClose={handleCloseDialog} />
    </section>
  );
};

export default HeroSection;
