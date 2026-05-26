import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Programs from "../components/Programs";
import Campus from "../components/Campus";
import Testimonials from "../components/Testimonials";
import Events from "../components/Events";
import Partners from "../components/Partners";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <Hero />
      <Programs />
      <Campus />
      <Testimonials />
      <Events />
      <Partners />
      <CallToAction />
      <Footer />
    </div>
  );
};

export default HomePage;
