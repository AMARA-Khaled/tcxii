"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import agendaData from "@/data/agenda.json";

const MARQUEE_TEXT = "LEARNING BY DOING";
const AUTO_SWITCH_INTERVAL = 8000; // 8 seconds

// Marquee band component
const MarqueeBand = ({
  direction = "left",
  speed = 15,
  opacity = 0.35,
}: {
  direction?: "left" | "right";
  speed?: number;
  opacity?: number;
}) => {
  const text = `${MARQUEE_TEXT} • `.repeat(10);

  return (
    <div className="overflow-hidden whitespace-nowrap py-2">
      <div
        className={`inline-flex ${direction === "left" ? "animate-scroll-left" : "animate-scroll-right"}`}
        style={{
          animationDuration: `${speed}s`,
        }}
      >
        <span
          className="text-3xl md:text-4xl lg:text-6xl font-black tracking-tight"
          style={{
            fontFamily: "'UnisonPro', sans-serif",
            opacity,
            color: "white",
            WebkitTextStroke: "2px rgba(255,255,255,0.3)",
          }}
        >
          {text}
        </span>
        <span
          className="text-3xl md:text-4xl lg:text-6xl font-black tracking-tight"
          style={{
            fontFamily: "'UnisonPro', sans-serif",
            opacity,
            color: "white",
            WebkitTextStroke: "2px rgba(255,255,255,0.3)",
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};

// Day button component (post-it style)
const DayButton = ({
  day,
  isActive,
  onClick,
}: {
  day: { id: number; title: string };
  isActive: boolean;
  onClick: () => void;
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        relative px-2 py-1 md:px-3 md:py-1.5 text-[10px] md:text-sm font-bold tracking-wide transition-all duration-200
        transform hover:scale-105 hover:-rotate-1
        ${isActive
          ? "bg-[#87CEEB] text-black shadow-lg scale-105 -rotate-2"
          : "bg-[#a8e6cf] text-black/80 hover:bg-[#87CEEB]"
        }
      `}
      style={{
        fontFamily: "'Jura', sans-serif",
        clipPath: "polygon(0 0, 100% 0, 100% 85%, 95% 100%, 0 100%)",
        boxShadow: isActive
          ? "3px 3px 10px rgba(0,0,0,0.4)"
          : "2px 2px 5px rgba(0,0,0,0.2)",
      }}
    >
      {day.title} <span className="hidden md:inline">→</span>
    </button>
  );
};

// TV Screen content component
const TVContent = ({
  day,
  isChanging,
}: {
  day: (typeof agendaData.days)[0];
  isChanging: boolean;
}) => {
  const leftColumnEvents = day.events.filter((e) => !e.column || e.column === 1).slice(0, 6);
  const rightColumnEvents = day.events.filter((e) => e.column === 2).slice(0, 6);

  return (
    <div
      className={`relative w-full h-full p-1.5 md:p-5 lg:p-6 flex flex-col justify-center ${isChanging ? "channel-change" : ""}`}
    >
      {/* Date header */}
      <div className="text-center mb-1 md:mb-4">
        <p
          className="text-[#888] text-[11px] md:text-lg lg:text-xl tracking-widest crt-text"
          style={{ fontFamily: "'Jura', sans-serif" }}
        >
          {day.date}
        </p>
        <div className="mt-0.5 md:mt-2">
          <span
            className="inline-block bg-[#ff2d2d] text-white text-[10px] md:text-base px-2 md:px-4 py-0.5 md:py-1 font-bold tracking-wider"
            style={{ fontFamily: "'Jura', sans-serif" }}
          >
            {day.title}
          </span>
        </div>
      </div>

      {/* Events grid */}
      <div className="grid grid-cols-2 gap-x-1 md:gap-x-6 lg:gap-x-10 gap-y-0.5 md:gap-y-2.5 text-white">
        {/* Left column */}
        <div className="space-y-0.5 md:space-y-2.5">
          {leftColumnEvents.map((event, idx) => (
            <div key={idx} className="flex items-start gap-1 md:gap-2 crt-text">
              <span
                className="text-[#ff2d2d] font-bold text-[8px] md:text-base lg:text-lg shrink-0 leading-tight"
                style={{ fontFamily: "'Jura', sans-serif" }}
              >
                {event.time}
              </span>
              <span
                className="text-white text-[8px] md:text-base lg:text-lg font-medium leading-tight whitespace-nowrap overflow-hidden text-ellipsis max-w-full"
                style={{ fontFamily: "'Jura', sans-serif" }}
              >
                {event.title}
              </span>
            </div>
          ))}
        </div>

        {/* Right column */}
        <div className="space-y-0.5 md:space-y-2.5">
          {rightColumnEvents.map((event, idx) => (
            <div key={idx} className="flex items-start gap-1 md:gap-2 crt-text">
              <span
                className="text-[#ff2d2d] font-bold text-[8px] md:text-base lg:text-lg shrink-0 leading-tight"
                style={{ fontFamily: "'Jura', sans-serif" }}
              >
                {event.time}
              </span>
              <span
                className="text-white text-[8px] md:text-base lg:text-lg font-medium leading-tight whitespace-nowrap overflow-hidden text-ellipsis max-w-full"
                style={{ fontFamily: "'Jura', sans-serif" }}
              >
                {event.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Agenda = () => {
  const [activeDay, setActiveDay] = useState(0);
  const [isChanging, setIsChanging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const changeDay = useCallback((newDay: number) => {
    if (newDay === activeDay) return;
    setIsChanging(true);
    setTimeout(() => {
      setActiveDay(newDay);
      setTimeout(() => setIsChanging(false), 400);
    }, 50);
  }, [activeDay]);

  // Auto-rotation
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const nextDay = (activeDay + 1) % agendaData.days.length;
      changeDay(nextDay);
    }, AUTO_SWITCH_INTERVAL);

    return () => clearInterval(interval);
  }, [activeDay, isPaused, changeDay]);

  const handleDayClick = (index: number) => {
    setIsPaused(true);
    changeDay(index);
    // Resume auto-rotation after 15 seconds of inactivity
    setTimeout(() => setIsPaused(false), 15000);
  };

  return (
    <section className="relative w-full h-screen bg-[#003fef] text-white overflow-visible flex items-center">
      {/* Scrolling text bands background */}
      <div className="absolute inset-0 flex flex-col justify-center pointer-events-none select-none z-10">
        <MarqueeBand direction="left" speed={40} opacity={0.08} />
        <MarqueeBand direction="right" speed={28} opacity={0.12} />
        <MarqueeBand direction="left" speed={35} opacity={0.06} />
        <MarqueeBand direction="right" speed={37} opacity={0.1} />
        <MarqueeBand direction="left" speed={45} opacity={0.07} />
        {/* Additional lines */}
        <MarqueeBand direction="right" speed={32} opacity={0.09} />
        <MarqueeBand direction="left" speed={38} opacity={0.05} />
        <MarqueeBand direction="right" speed={42} opacity={0.08} />
        <MarqueeBand direction="left" speed={30} opacity={0.06} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 md:px-12">
        {/* Title */}
        <div className="text-center mb-8 md:mb-16 relative z-30">
          <h2
            className="text-4xl md:text-6xl lg:text-7xl font-black inline-block relative"
            style={{ fontFamily: "'UnisonPro', sans-serif" }}
          >
            AGENDA
            <div className="absolute -bottom-2 left-0 right-0 h-3 md:h-4 bg-[#FF3333] -rotate-1 -z-10"></div>
          </h2>
        </div>

        {/* TV Container */}
        <div className="relative flex justify-center items-center">
          {/* TV Frame */}
          <div className="relative w-full max-w-[500px] md:max-w-[650px] lg:max-w-[800px] mt-12 md:mt-0">
            {/* Day selection buttons - positioned top right like post-its */}
            <div className="absolute -top-12 left-0 right-0 flex justify-center gap-2 md:left-auto md:right-[-80px] md:top-4 md:flex-col md:gap-1 z-30">
              {agendaData.days.map((day, index) => (
                <DayButton
                  key={day.id}
                  day={day}
                  isActive={activeDay === index}
                  onClick={() => handleDayClick(index)}
                />
              ))}
            </div>

            {/* TV Image Container */}
            <div className="relative">
              {/* Background Layer - Behind TV */}
              {/* Large background to ensure the screen hole is completely covered */}
              <div className="absolute inset-[4%] z-0 crt-screen rounded-[2rem]">
                {/* Scanlines overlay */}
                <div className="absolute inset-0 scanlines opacity-30" />
                {/* Static noise overlay */}
                <div className="absolute inset-0 tv-static" />
                {/* Screen flicker */}
                <div className="absolute inset-0 tv-flicker" />
              </div>

              {/* Content Layer - Positioned for text alignment */}
              <div
                className="absolute z-0 overflow-hidden top-[12%] left-[12%] w-[50%] h-[66%] rounded-lg"
              >
                {/* Actual content */}
                <div className="relative w-full h-full h-sync">
                  <TVContent
                    day={agendaData.days[activeDay]}
                    isChanging={isChanging}
                  />
                </div>

                {/* Screen reflection/glare */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)",
                  }}
                />

                {/* Screen edge shadow */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    boxShadow: "inset 0 0 30px rgba(0,0,0,0.5)",
                    borderRadius: "12px",
                  }}
                />
              </div>

              <Image
                src="/images/tv.png"
                alt="Retro TV"
                width={700}
                height={550}
                className="w-full h-auto relative z-10 pointer-events-none"
                priority
              />
            </div>
          </div>
        </div>

        {/* Channel indicator */}
        <div className="flex justify-center mt-6 gap-2">
          {agendaData.days.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDayClick(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${activeDay === index
                ? "bg-[#ff2d2d] scale-125"
                : "bg-white/30 hover:bg-white/50"
                }`}
              aria-label={`Go to day ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};