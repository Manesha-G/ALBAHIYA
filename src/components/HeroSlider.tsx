import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import restaurantInterior from "figma:asset/bef829e6e51370e60397905466dc9f7e7f122ae6.png";
import deliveryService from "figma:asset/e392c129a369c53f1f9f9613d88280ac0e9c4a45.png";
import teamStorefront from "figma:asset/375ebc4541398fbf5e48214d0bf367f53d8cb27f.png";

interface HeroSliderProps {
  title: string;
  subtitle: string;
  description?: string;
  showButtons?: boolean;
  onMenuClick?: () => void;
  onReservationClick?: () => void;
}

export function HeroSlider({
  title,
  subtitle,
  description,
  showButtons = false,
  onMenuClick,
  onReservationClick,
}: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const slides = [
    {
      image: restaurantInterior,
      alt: "AL-BAHIYA Restaurant Interior - Dining Experience",
    },
    {
      image: deliveryService,
      alt: "AL-BAHIYA Delivery Service Team",
    },
    {
      image: teamStorefront,
      alt: "AL-BAHIYA Team at Storefront",
    },
  ];

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length,
    );
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1500 ease-in-out ${
              index === currentSlide
                ? "opacity-100"
                : "opacity-0"
            }`}
          >
            <ImageWithFallback
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover scale-105"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/60"></div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute top-1/2 left-8 transform -translate-y-1/2 z-20">
        <button
          onClick={prevSlide}
          className="bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full p-3 transition-all duration-300 border border-white/20"
        >
          <ChevronLeft className="w-4 h-4 text-white" />
        </button>
      </div>

      <div className="absolute top-1/2 right-8 transform -translate-y-1/2 z-20">
        <button
          onClick={nextSlide}
          className="bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full p-3 transition-all duration-300 border border-white/20"
        >
          <ChevronRight className="w-4 h-4 text-white" />
        </button>
      </div>

      {/* Play/Pause Control */}
      <div className="absolute bottom-8 right-8 z-20">
        <button
          onClick={togglePlayPause}
          className="bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full p-3 transition-all duration-300 border border-white/20"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-white" />
          ) : (
            <Play className="w-4 h-4 text-white" />
          )}
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-8 h-1 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-white"
                : "bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extralight mb-6 tracking-wide leading-tight">
          {title}
        </h1>
        <p className="text-base sm:text-lg md:text-xl mb-8 opacity-80 font-light tracking-wider max-w-2xl mx-auto uppercase text-center">
          {subtitle}
        </p>
        {description && (
          <p className="text-sm sm:text-base mb-10 opacity-70 max-w-xl mx-auto font-light leading-relaxed tracking-wide">
            {description}
          </p>
        )}
        {showButtons && (
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={onMenuClick}
              className="bg-transparent border border-white/40 text-white hover:border-white hover:bg-white hover:text-gray-900 px-10 py-4 text-sm font-extralight tracking-[0.2em] uppercase transition-all duration-500"
            >
              View Menu
            </button>
            <button
              onClick={onReservationClick}
              className="bg-transparent border border-white/40 text-white hover:border-white hover:bg-white hover:text-gray-900 px-10 py-4 text-sm font-extralight tracking-[0.2em] uppercase transition-all duration-500"
            >
              Book Table
            </button>
          </div>
        )}
      </div>
    </section>
  );
}