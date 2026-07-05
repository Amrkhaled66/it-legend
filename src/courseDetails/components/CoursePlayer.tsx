"use client";

import React from "react";
import { Icon } from "@iconify/react";
import { useCoursePlayer } from "../hooks/useCoursePlayer";

type CoursePlayerProps = {
  previewUrl: string;
  onWideModeChange?: (isWide: boolean) => void;
};

const CoursePlayer = ({ previewUrl, onWideModeChange }: CoursePlayerProps) => {
  const {
    videoRef,
    playerContainerRef,
    stickyWrapperRef,
    isSticky,
    isWideMode,
    isFullscreen,
    isMobile,
    handleMaximize,
    handleWideMode,
  } = useCoursePlayer({ onWideModeChange });

  const PlayerControls = () => (
    <div className="bg-opacity-60 flex items-center justify-end gap-2 bg-gray-900 p-2">
      {/* Maximize button */}
      <button
        onClick={handleMaximize}
        type="button"
        className="flex items-center justify-center rounded p-2 text-white transition hover:bg-gray-700"
        title={isFullscreen ? "Exit Fullscreen" : "Maximize"}
        aria-label={isFullscreen ? "Exit Fullscreen" : "Maximize"}
      >
        <Icon
          icon={
            isFullscreen ? "solar:minimize-linear" : "solar:maximize-4-linear"
          }
          width={18}
          height={18}
        />
      </button>

      {/* Wide mode button (desktop only) */}
      {!isMobile && (
        <button
          onClick={handleWideMode}
          type="button"
          className={`flex items-center justify-center rounded p-2 transition ${
            isWideMode
              ? "bg-brand-primary text-white"
              : "text-white hover:bg-gray-700"
          }`}
          title={isWideMode ? "Exit Wide Mode" : "Wide Mode"}
          aria-label={isWideMode ? "Exit Wide Mode" : "Wide Mode"}
        >
          <Icon
            icon={
              isWideMode
                ? "solar:align-left-linear"
                : "solar:align-horizontal-center-linear"
            }
            width={18}
            height={18}
          />
        </button>
      )}
    </div>
  );

  return (
    <>
      {isMobile && (
        <div
          ref={stickyWrapperRef}
          className={`fixed right-0 left-0 z-40 transition-all duration-300 ${
            isSticky ? "top-0 shadow-lg" : "-top-full"
          }`}
        >
          <div className="aspect-video w-full bg-black">
            <video
              ref={videoRef}
              src={previewUrl}
              controls
              playsInline
              className="h-full w-full"
            />
            <PlayerControls />
          </div>
        </div>
      )}

      <section
        ref={playerContainerRef}
        className={`relative transition-all duration-500 ease-out ${
          isWideMode ? "w-full" : ""
        } space-y-4 sm:space-y-6 md:space-y-4`}
      >
        <div
          className={`aspect-video w-full overflow-hidden rounded-lg bg-black transition-transform duration-500 ease-out ${
            isSticky && isMobile ? "pointer-events-none opacity-0" : ""
          } ${isWideMode ? "scale-100" : "scale-100"}`}
        >
          {!isMobile && (
            <div className="relative h-full w-full">
              <video
                ref={videoRef}
                src={previewUrl}
                controls
                playsInline
                className="h-full w-full object-contain"
              />
              <PlayerControls />
            </div>
          )}
        </div>

        {!isMobile && (
          <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-100 p-3">
            <div className="text-sm font-medium text-gray-700">
              Player Options
            </div>
            <button
              onClick={handleWideMode}
              type="button"
              className={`flex items-center gap-2 rounded-lg px-4 py-2 transition-all ${
                isWideMode
                  ? "bg-brand-primary hover:bg-brand-primary/90 text-white"
                  : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
              }`}
              title={isWideMode ? "Exit Wide Mode" : "Enable Wide Mode"}
            >
              <Icon
                icon={
                  isWideMode
                    ? "solar:align-left-linear"
                    : "solar:align-horizontal-center-linear"
                }
                width={18}
                height={18}
              />
              <span className="text-sm font-medium">
                {isWideMode ? "Exit Wide" : "Wide Mode"}
              </span>
            </button>
          </div>
        )}

        {isSticky && isMobile && <div className="pointer-events-none mb-4" />}
      </section>
    </>
  );
};

export default CoursePlayer;
