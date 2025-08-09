// Logo.jsx
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Logo = () => {
  const logoScope = useRef();
  const logoImgRef = useRef();
  const logoTextRef = useRef();

  useGSAP(
    () => {
      const tl = gsap.timeline();
      tl.from(logoImgRef.current, {
        scale: 0,
        duration: 0.6,
        ease: "back.out(1.7)",
      }).from(
        logoTextRef.current,
        {
          x: 40,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.3" // start slightly before logo finishes
      );
    },
    { scope: logoScope }
  );

  return (
    <a
      ref={logoScope}
      href="/"
      className="Company-LOGO flex items-center gap-3 cursor-pointer"
    >
      <img
        ref={logoImgRef}
        src="/images/E-2.png"
        alt="logo"
        width={60}
        className=""
      />
      <h1 ref={logoTextRef} className="text-2xl font-bold">
        Easy UI
      </h1>
    </a>
  );
};

export default Logo;
