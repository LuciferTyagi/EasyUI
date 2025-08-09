// NavItem.jsx (create a reusable nav item)
import React, { useRef } from "react";
import gsap from "gsap";

const NavItem = ({ href, label }) => {
  const itemRef = useRef();

  const handleMouseMove = (e) => {
    const item = itemRef.current;
    const rect = item.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    // Move slightly based on proximity to center
    gsap.to(item, {
      x: (relX - rect.width / 2) * 0.2,
      y: (relY - rect.height / 2) * 0.2,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(itemRef.current, {
      x: 0,
      y: 0,
      duration: 0.4,
      ease: "elastic.out(1, 0.4)",
    });
  };

  return (
    <li
      ref={itemRef}
      className="nav-item text-[#00000060] hover:text-black cursor-pointer px-2 py-1"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <a href={href}>{label}</a>
    </li>
  );
};

export default NavItem;
