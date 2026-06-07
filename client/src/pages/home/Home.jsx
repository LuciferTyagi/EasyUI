import React from "react";

import ExampleComponent from "../../Components/ExampleComponent";
import Testimonial from "../../Components/Testimonial";
import Footer from "../../Components/Footer";
import HeroSection from "../../Components/home/HeroSection";

const Home = () => {
  return (
    <main>
      <HeroSection />
      <ExampleComponent />
      <Testimonial />
      <Footer />
    </main>
  );
};

export default Home;
