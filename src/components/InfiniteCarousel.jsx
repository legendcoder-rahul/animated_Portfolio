"use client";
import { useEffect, useRef, useState } from "react";
import CarouselCard from "./CarouselCard";
import gsap from "@/libs/gsap";
import SectionHeader from "./SectionHeader";

const CARD_W = 240;
const CARD_H = 300;
const SCALE = 1.2;
const CARD_GAP = 24;

const DURATION = 25;

const TRACK_H = CARD_H * SCALE;

const InfiniteCarousel = ({ projects }) => {
  const trackRef = useRef(null);
  const tweenRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const getResponsiveCardWidth = () => {
      if (typeof window === "undefined") return CARD_W;
      if (window.innerWidth < 640) return 180;
      if (window.innerWidth < 1024) return 220;
      return CARD_W;
    };

    const singleWidth = projects.length * (getResponsiveCardWidth() + CARD_GAP);

    tweenRef.current = gsap.to(trackRef.current, {
      x: -singleWidth,
      ease: "none",
      duration: DURATION,
      repeat: -1,
    });

    return () => tweenRef.current?.kill();
  }, [projects]);

  const doubled = [...projects, ...projects];

  const handleMouseEnterCard = (index) => {
    setHoveredIndex(index);
    tweenRef.current?.pause();
  };

  const handleMouseLeaveTrack = () => {
    setHoveredIndex(null);
    tweenRef.current?.play();
  };

  return (
    <div className="bg-[var(--color-bg)] text-[var(--color-text)] pt-16 md:pt-24">

      {/* Section Header */}
      <SectionHeader
        label="All Projects"
        title="Explore More"
        subtitle="Browse through all my projects — hover to pause, click to explore."
        number={`0${projects.length}`}
      />

      <div
        style={{
          padding: `${TRACK_H * 0.5}px 0 24px`,
        }}
        className="overflow-hidden px-2 sm:px-4"
        onMouseLeave={handleMouseLeaveTrack}
      >
        <div
          ref={trackRef}
          style={{
            gap: `${CARD_GAP}px`,
            width: "max-content",
            height: `${TRACK_H}px`,
          }}
          className="track flex items-center"
        >
          {doubled.map((project, i) => (
            <CarouselCard
              key={i}
              project={project}
              isActive={hoveredIndex === i}
              onHoverStart={() => handleMouseEnterCard(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfiniteCarousel;