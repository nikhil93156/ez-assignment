import React from 'react';
import mountainGraphic from '../../assets/cocola-mountain.png'; 
import mountain from '../../assets/mountain.png';

const AboutUs = () => {
    // Custom colors derived from the image
    const PRIMARY_TEXT_COLOR = '#0F3255'; // Dark Navy/Blue
    const ACCENT_COLOR = '#F15D2B';     // Deep Orange/Coral
    const CARD_BG_COLOR = '#FFF7E6';    // Light Yellow/Off-White

    const stats = [
        { count: '85+', label: 'Projects' },
        { count: '50+', label: 'Happy Clients' },
        { count: '10+', label: 'Experts Team' },
    ];

    // Define the scattered logos using a structured approach for cleaner rendering
    const scatteredLogos = [
        { name: 'TED', style: { top: '10%', left: '50%', transform: 'translateX(-50%) rotate(2deg)', fontWeight: 800, fontSize: '1.5rem' } }, // Top Center
        { name: 'Coca-Cola', style: { top: '25%', left: '10%', transform: 'rotate(-10deg)', fontSize: '1.25rem' } }, // Top Left
        { name: 'ARTON', style: { top: '18%', right: '10%', transform: 'rotate(15deg)', fontSize: '1.25rem' } }, // Top Right
        { name: 'DF DesignFra', style: { bottom: '20%', left: '-10%', transform: 'rotate(-90deg)', fontWeight: 800, fontSize: '1.25rem' } }, // Bottom Left (Rotated)
        { name: 'TED', style: { bottom: '5%', right: '-5%', transform: 'rotate(90deg)', fontWeight: 800, fontSize: '1.25rem' } }, // Bottom Right (Rotated)
    ];

    return (
        <section
            // Responsive sizing and background
            className="h-full w-full flex items-start md:items-center relative font-sans lg:overflow-hidden py-16 md:py-20 lg:py-24"
            style={{ minHeight: '100vh' }} // Light pinkish base background
        >
            
            {/* 1. Background Pattern Simulation (Speckled Texture) */}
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

            {/* 2. Content Container (Centered & Responsive) */}
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-5 w-full relative z-10">

                {/* Grid layout: stacked on mobile, split 5/7 on desktop */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 lg:gap-20 h-full">

                    {/* LEFT COLUMN: Intro Text and Stats (md:col-span-5) */}
                    <div className="md:col-span-5 flex flex-col justify-center order-2 md:order-1 pt-10 md:pt-0 mt-40">

                        <h3 className="text-xl lg:text-2xl font-normal text-gray-700 mb-6 md:mb-10 text-center md:text-left">
                            A montage of familiar faces and names.
                        </h3>

                        <div className="max-w-md mx-auto md:mx-0 text-sm lg:text-base text-gray-600 leading-relaxed text-center md:text-left mb-12">
                            <p className="mb-4">
                                Some stories come from the biggest names. Others begin with **bold, rising voices.**
                            </p>
                            <p>
                                We've been fortunate to walk alongside both - **listening, creating, and building stories that matter.**
                            </p>
                        </div>

                        {/* Statistics Cards (Responsive Alignment and Rotation) */}
                        <div className="flex justify-center md:justify-start space-x-4 lg:space-x-6 w-full">
                            {stats.map((stat, index) => (
                                <div
                                    key={stat.label}
                                    className={`p-4 sm:p-6 text-center shadow-lg rounded-lg transition-transform duration-300
                                        ${index === 0 ? '-rotate-6 translate-y-0' : index === 2 ? 'rotate-6 translate-y-1' : 'rotate-0 translate-y-2'}`}
                                    style={{ 
                                        minWidth: '100px', 
                                        maxWidth: '120px',
                                        border: `1px solid ${ACCENT_COLOR}30`,
                                        backgroundColor: CARD_BG_COLOR,
                                    }}
                                >
                                    <p className="text-3xl sm:text-4xl font-bold" style={{ color: ACCENT_COLOR }}>
                                        {stat.count}
                                    </p>
                                    <p className="text-xs sm:text-sm font-medium text-gray-700 mt-1">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Quote and Graphics (md:col-span-7) */}
                    <div className="md:col-span-7 flex flex-col items-center justify-center text-center md:text-left order-1 md:order-2 ">

                        {/* Large Script Quote */}
                        <div 
                            className="mb-12 md:mb-16 max-w-xl w-full mt-15 lg:mt-67" 
                            style={{ 
                                fontFamily: 'Playfair Display, Georgia, serif', 
                                lineHeight: '1.4',
                                textAlign: 'center' 
                            }}
                        >
                            <p className="italic text-xl sm:text-xl lg:text-xl" style={{ color: PRIMARY_TEXT_COLOR, fontWeight: 300 }}>
                                Every project is more than just a brief -
                            </p>
                            <p className="italic text-xl sm:text-1xl lg:text-xl my-3" style={{ color: PRIMARY_TEXT_COLOR, fontWeight: 300 }}>
                                it's a new chapter waiting to be written.
                            </p>
                            <p className="italic text-xl sm:text-xl lg:text-xl mt-6" style={{ color: PRIMARY_TEXT_COLOR, fontWeight: 300 }}>
                                Together, we've crafted tales that **inspire,**
                            </p>
                            <p className="italic text-xl sm:text-xl lg:text-xl mt-2" style={{ color: PRIMARY_TEXT_COLOR, fontWeight: 300 }}>
                                **connect, and endure.**
                            </p>
                        </div>
                        
                        {/* 3. Mountain/Logo Graphic Container */}
                        {/* The container size is controlled by h-64/md:h-80/lg:h-96 and max-w-lg */}
                        <div className="relative  w-full max-w-lg  md:h-80 lg:h-91 mx-auto">
                            

                            {/* The Main Mountain Graphic (z-index 20: In the Foreground) */}
                            <img
                                src={mountain}
                                alt="Stylized mountain graphic with sun and trees"
                                className="absolute lg:bottom-31 left-1/2 transform -translate-x-1/2 w-[80%] h-auto object-contain z-20"
                            />

                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;