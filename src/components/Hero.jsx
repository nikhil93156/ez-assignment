// Imported assets
import MandalaGraphic from '../assets/HeroMandala.png';
import Vlogo from '../assets/VLogo.png';

const Hero = () => {
  return (
    <section
      // ✅ Responsive vertical padding that adapts to navbar height
      className="w-full flex items-center relative 
                 pt-32 sm:pt-36 md:pt-40 lg:pt-28 
                 pb-12 sm:pb-16 md:pb-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {/* Grid layout — single column on mobile, two columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Mandala + Logo */}
          <div className="md:col-span-5 flex justify-center md:justify-start order-1 md:order-none">
            <div
              // ✅ Ensures proper scaling for all screen sizes
              className="relative w-full max-w-[18rem] sm:max-w-[22rem] md:max-w-md lg:max-w-[35rem] 
                         aspect-square flex items-center justify-center mt-8 md:mt-0"
            >
              <img
                src={MandalaGraphic}
                alt="Hero Mandala"
                className="absolute inset-0 w-full h-full object-contain opacity-80"
              />

              <div className="flex items-center justify-center relative z-10 mt-8">
                <img
                  src={Vlogo}
                  alt="V Logo"
                  className="w-32 sm:w-40 md:w-56 lg:w-[20rem] h-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Text */}
          <div className="md:col-span-7 text-center md:text-left order-2 md:order-none mt-8 md:mt-0">
            
            {/* Title */}
            <div
              className="font-['Island_Moments'] text-[#0F3255] mb-6 
                         text-3xl sm:text-4xl md:text-5xl lg:text-[3.5vw] 
                         leading-snug md:leading-tight"
            >
              <div>Varnan is where stories find</div>
              <div>their voice and form</div>
            </div>

            {/* Sub-Headline */}
            <p
              className="font-['Halant'] text-[#F15D2B] font-medium tracking-widest 
                         text-base sm:text-lg md:text-2xl lg:text-3xl 
                         mb-8 sm:mb-10"
            >
              Films • Brands • Art
            </p>

            {/* Body Text */}
            <p
              className="max-w-xl text-[#252729] font-['Instrument_Sans'] 
                         text-sm sm:text-base md:text-lg lg:text-[1.125rem] 
                         leading-relaxed mx-auto md:mx-0"
            >
              Since 2009, V’ve been telling stories — stories of people,
              their journeys, and the places that shape them. Some begin in
              polished boardrooms, others in humble village squares. But every
              story starts the same way — by listening with intention. V believes
              it takes trust, patience, and an eye for the unseen to capture what
              truly matters. V doesn’t just tell stories — V honors them.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Scroll Bar */}
      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 
                   w-[8rem] sm:w-[10rem] md:w-[12rem] h-2 
                   bg-[#FDD0C1] rounded-full hidden md:block"
      ></div>
    </section>
  );
};

export default Hero;
