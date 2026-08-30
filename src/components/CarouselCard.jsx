import gsap from "@/libs/gsap";
import TextReveal from "./TextReveal";
import { useRef, useEffect } from "react";
import useViewTransition from "@/hooks/useViewTransition";

const CARD_W = 240;
const CARD_H = 300;
const SCALE = 1.2;

const CarouselCard = ({ project, isActive, onHoverStart }) => {
  const cardRef = useRef(null);
  const imgRef = useRef(null);
  const isFirstRender = useRef(true);

  const numberRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const getResponsiveDimensions = () => {
      if (typeof window === "undefined") return { width: CARD_W, height: CARD_H };
      if (window.innerWidth < 640) return { width: 180, height: 240 };
      if (window.innerWidth < 1024) return { width: 220, height: 280 };
      return { width: CARD_W, height: CARD_H };
    };

    const { width, height } = getResponsiveDimensions();

    if (isFirstRender.current) {
      isFirstRender.current = false;
      if (!isActive) return;
    }

    if (isActive) {
      gsap.to(cardRef.current, {
        width: width * SCALE,
        height: height * SCALE,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });

      gsap.to(imgRef.current, {
        scale: 1,
        duration: 0.42,
        ease: "power3.out",
        overwrite: "auto",
      });

      numberRef.current?.play();
      titleRef.current?.play();
    } else {
      gsap.to(cardRef.current, {
        width,
        height,
        duration: 0.25,
        ease: "power3.out",
        overwrite: "auto",
      });

      gsap.to(imgRef.current, {
        scale: 1.6,
        duration: 0.25,
        ease: "power3.out",
        overwrite: "auto",
      });

      numberRef.current?.reverse();
      titleRef.current?.reverse();
    }
  }, [isActive]);

  const { navigateTo } = useViewTransition();

  const handleClick = () => {
    navigateTo(`/project/${project.slug}`);
  };

  return (
    <div
      ref={cardRef}
      onClick={handleClick}
      onMouseEnter={onHoverStart}
      style={{
        width: CARD_W,
        height: CARD_H,
        flexShrink: 0,
        overflow: "visible",
        cursor: "pointer",
      }}
      className="relative rounded-[1.25rem] border border-black/10 bg-white shadow-sm"
    >
      {/* Title Panel */}

      <div
        style={{ bottom: "calc(100% + 1.5rem)" }}
        className="titlePanel absolute left-0 pointer-events-none flex flex-col gap-[0.8rem]"
      >
        <TextReveal
          ref={numberRef}
          duration="0.25"
          trigger="manual"
          splitBy="chars"
        >
          <h3 className="text-[1.2rem] text-[#010101]">{project.number}</h3>
        </TextReveal>
        <TextReveal
          ref={titleRef}
          duration="0.25"
          trigger="manual"
          splitBy="words"
        >
          <h3 className="text-[1.2rem] text-[#010101]">{project.title}</h3>
        </TextReveal>
      </div>

      <div className="imageDiv absolute h-full w-full overflow-hidden ">
        <img
          style={{ transformOrigin: "center center", userSelect: "none" }}
          className="h-full scale-[1.6] w-full  object-cover "
          ref={imgRef}
          src={project.coverImage}
          alt={project.title}
        />
      </div>
    </div>
  );
};

export default CarouselCard;