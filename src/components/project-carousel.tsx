"use client";

import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

interface ProjectCarouselProps {
  images: string[];
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export function ProjectCarousel({
  images,
  isOpen,
  onClose,
  title,
}: ProjectCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  if (!isOpen || !mounted) return null;

  const carouselContent = (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-10"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative max-w-6xl w-full h-full flex flex-col items-center justify-center gap-4"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button - Optimized for Mobile */}
          <button
            onClick={onClose}
            className="absolute top-2 right-2 sm:-top-12 sm:-right-4 p-3 text-white hover:bg-white/10 rounded-full transition-colors z-[10001]"
            aria-label="Fechar"
          >
            <X size={28} />
          </button>

          {/* Main Visual Container */}
          <div className="relative w-full flex-1 flex items-center justify-center overflow-hidden rounded-2xl group">
            <motion.img
              key={currentIndex}
              src={images[currentIndex]}
              alt={`${title} - imagem ${currentIndex + 1}`}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="max-w-full max-h-full object-contain shadow-2xl"
              draggable={false}
            />

            {/* Navigation Arrows - Better Positioning for Mobile */}
            {images.length > 1 && (
              <>
                <div className="absolute inset-y-0 left-0 flex items-center p-2 sm:p-4">
                  <button
                    onClick={handlePrev}
                    className="p-2 sm:p-4 rounded-full bg-black/40 text-white hover:bg-black/60 transition-all border border-white/10 backdrop-blur-sm"
                  >
                    <ChevronLeft size={24} className="sm:w-8 sm:h-8" />
                  </button>
                </div>
                <div className="absolute inset-y-0 right-0 flex items-center p-2 sm:p-4">
                  <button
                    onClick={handleNext}
                    className="p-2 sm:p-4 rounded-full bg-black/40 text-white hover:bg-black/60 transition-all border border-white/10 backdrop-blur-sm"
                  >
                    <ChevronRight size={24} className="sm:w-8 sm:h-8" />
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Footer / Caption */}
          <div className="flex flex-col items-center gap-3 py-2 bg-black/50 backdrop-blur-sm rounded-2xl px-6 border border-white/5">
            <h3 className="text-white font-semibold text-lg sm:text-xl">{title}</h3>
            <div className="flex gap-1.5 sm:gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    currentIndex === idx ? "bg-white w-6" : "bg-white/20 w-3"
                  }`}
                />
              ))}
            </div>
            <p className="text-white/60 text-xs sm:text-sm font-medium">
              {currentIndex + 1} de {images.length}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );

  return createPortal(carouselContent, document.body);
}
