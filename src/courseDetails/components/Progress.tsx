"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type ProgressProps = {
  percentage?: number;
  label?: string;
};

const Progress = ({ percentage = 63, label = "You" }: ProgressProps) => {
  const progress = Math.min(100, Math.max(0, percentage));

  const containerRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const markerRef = useRef<HTMLDivElement | null>(null);
  const percentRef = useRef<HTMLParagraphElement | null>(null);

  const [counter, setCounter] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (
      !containerRef.current ||
      !barRef.current ||
      !markerRef.current ||
      !percentRef.current
    ) {
      return;
    }

    const counterObj = { value: 0 };

    const ctx = gsap.context(() => {
      gsap.set(barRef.current, { width: "0%" });
      gsap.set(markerRef.current, { left: "0%" });
      gsap.set(percentRef.current, { left: "0%" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          once: true,
        },
      });

      tl.to(
        barRef.current,
        {
          width: `${progress}%`,
          duration: 1.2,
          ease: "power3.out",
        },
        0,
      );

      tl.to(
        markerRef.current,
        {
          left: `${progress}%`,
          duration: 1.2,
          ease: "power3.out",
        },
        0,
      );

      tl.to(
        percentRef.current,
        {
          left: `${progress}%`,
          duration: 1.2,
          ease: "power3.out",
        },
        0,
      );

      tl.to(
        counterObj,
        {
          value: progress,
          duration: 1.2,
          ease: "power3.out",
          onUpdate: () => {
            setCounter(Math.round(counterObj.value));
          },
        },
        0,
      );
    }, containerRef);

    return () => ctx.revert();
  }, [progress]);

  return (
    <div ref={containerRef} className="w-full py-4 sm:py-8">
      <div className="relative w-full">
        <div
          ref={markerRef}
          className="absolute -top-13 flex -translate-x-1/2 flex-col items-center"
        >
          <div className="text-brand-primary flex size-6 items-center justify-center rounded-full border-4 border-gray-300 bg-white text-[10px] font-medium sm:size-8 sm:text-xs">
            {label}
          </div>

          <div className="mt-1 h-0 w-0 border-t-10 border-r-[7px] border-l-[7px] border-t-gray-300 border-r-transparent border-l-transparent" />
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
          <div ref={barRef} className="h-full rounded-full bg-[#6ABD8A]" />
        </div>

        <p
          ref={percentRef}
          className="text-brand-primary absolute mt-2 -translate-x-1/2 text-base font-medium sm:text-lg"
        >
          {counter}%
        </p>
      </div>
    </div>
  );
};

export default Progress;
