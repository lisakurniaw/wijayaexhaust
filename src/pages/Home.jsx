import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Gallery from '../components/Gallery';
import TechSpecs from '../components/TechSpecs';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <div className="bg-background-dark min-h-screen">
            <Navbar />
            <Hero />
            <Stats />
            <Gallery />
            <TechSpecs />
            <Contact />
            <Footer />
        </div>
    );
};

export default Home;
