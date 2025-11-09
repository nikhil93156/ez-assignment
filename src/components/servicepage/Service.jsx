import React from 'react';
import { Link } from 'react-router-dom';
import ART_CURATION_IMAGE from '../../assets/Art-Curation.png';
import FILM_PRODUCTION_IMAGE from '../../assets/filmproduction.png';
import Branding_Image from '../../assets/branding.png'
import BottomServiceDesign from '../../assets/bottomServiceDesign.png' // Replace with actual path



const IMAGE_PATHS = {
    // Replace these placeholder strings with your actual imported image variables
    FILM_PRODUCTION: FILM_PRODUCTION_IMAGE , // Placeholder
    BRANDING: Branding_Image,             // Placeholder
    ART_CURATION: ART_CURATION_IMAGE,       // Placeholder
    DECORATIVE_BORDER: BottomServiceDesign, // Placeholder for the bottom lace
};

// Custom colors derived from the design
const PRIMARY_TEXT_COLOR = '#0F3255'; // Dark Navy/Blue
const DARK_STROKE_COLOR = '#233959'; // Dark color for the underline

const Service = () => {
    const serviceCards = [
        { 
         
            path: '/film-production', // Added specific link as requested
            image: IMAGE_PATHS.FILM_PRODUCTION 
        },
        { 
          
            path: '/branding', 
            image: IMAGE_PATHS.BRANDING 
        },
        { 
           
            path: '/art-curation', 
            image: IMAGE_PATHS.ART_CURATION 
        },
    ];

    return (
        // Section: Full width, relative for absolute elements
        <section
            className="w-full flex flex-col items-center relative font-sans md:overflow-auto lg:overflow-hidden"
            // Ensure padding accommodates the fixed navbar and looks good vertically
            style={{ 
                minHeight: '100vh',  // Light pinkish base background color
                paddingTop: '5rem',      // Desktop/Large Screen Padding
                paddingBottom: '0',
            }}
        >
            {/* 1. Background Pattern Simulation (Speckled Texture - Inherited from About Us) */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" aria-hidden="true">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: 'radial-gradient(circle, #fcfcfc 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                        opacity: 0.8,
                    }}
                />
            </div>
            
            {/* 2. Content Container */}
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-150px)]">

                {/* Title and Decorative Underline */}
                <div className="lg:mb-8 md:mb-20 text-center max-w-xl px-4">
                    <h2 
                        className="text-2xl sm:text-xl lg:text-3xl font-light italic" 
                        style={{ color: PRIMARY_TEXT_COLOR }}
                    >
                        The storyboard reveals the breadth of our craft.
                    </h2>
                    {/* Decorative Stroke/Underline */}
                    <div className="mx-auto w-40 h-2 mt-4" style={{ backgroundColor: DARK_STROKE_COLOR }} />
                </div>

                {/* Service Cards Container (Responsive Grid/Flex) */}
                <div className="  flex flex-col lg:flex-row justify-center items-center lg:items-end gap-10 md:gap-12 lg:gap-8 xl:gap-16">
                    {serviceCards.map((card, index) => (
                        <div 
                            key={card.index} 
                            // Individual card alignment and rotation
                            className={`relative transform 
                                ${index === 0 ? 'rotate-[-5deg] lg:translate-y-8' : ''} 
                                ${index === 1 ? 'rotate-0' : ''} 
                                ${index === 2 ? 'rotate-[3deg] lg:translate-y-4' : ''} 
                                max-w-xs w-full transition-transform duration-300 hover:scale-[1.02]`}
                        >
                            {/* Paper Tape Decorations (Absolute positioning on the card) */}
                            <div className="absolute top-[-15px] left-[15%] w-12 h-4 bg-gray-300 opacity-70 transform rotate-[-10deg] shadow-md z-30" />
                            <div className="absolute top-[-18px] right-[20%] w-12 h-4 bg-gray-300 opacity-70 transform rotate-[10deg] shadow-md z-30" />

                            {/* Card Content: The "Polaroid" look */}
                            <Link to={card.path} className="block bg-white shadow-xl border border-gray-200 relative z-20">
                                
                                {/* Image Container (Approximate 4:3 or 1:1 ratio for images) */}
                                <div className=" w-full overflow-hidden bg-gray-100">
                                    <img 
                                        // 🚨 PLACE IMAGE HERE: Use the path from IMAGE_PATHS
                                        src={card.image} 
                                        alt={card.title} 
                                        className="w-full h-70 object-cover" 
                                        // Optional: Add object-position if images are cut off oddly
                                    />
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* 3. Decorative Bottom Border (Lace/Mehndi pattern) */}
            <div className="w-full   relative">
                <img 
                    // 🚨 PLACE DECORATIVE BORDER IMAGE HERE: Use the path from IMAGE_PATHS
                    src={IMAGE_PATHS.DECORATIVE_BORDER} 
                    alt="Decorative bottom lace border" 
                    className="w-full h-auto object-cover" 
                    // Ensures the lace pattern repeats horizontally if it's designed that way, 
                    // but for a single image, object-cover stretches it.
                    style={{ minHeight: '50px' }} 
                />
            </div>
        </section>
    );
};

export default Service;