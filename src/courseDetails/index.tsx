"use client";

import { useState } from "react";
import Breadcrumb from "./components/Breadcrumb";
import CoursePlayer from "./components/CoursePlayer";
import Icons from "./components/Icons";
import Materils from "./components/Materils";
import Comments from "./components/comments/Comments";
import Progress from "./components/Progress";

import courseData from "./data/courseData";
import Weeks from "./components/Weeks/Weeks";

const index = () => {
  const [isPlayerWide, setIsPlayerWide] = useState(true);

  return (
    <div className="container mx-auto space-y-4 px-3 py-4 sm:space-y-6 sm:px-0 sm:py-8">
      <Breadcrumb />

      <h1 className="text-xl font-bold tracking-wider sm:text-2xl lg:text-3xl">
        {courseData.name}
      </h1>

      <div
        className={`grid gap-6 transition-all duration-500 ease-out ${
          isPlayerWide
            ? "grid-cols-1"
            : "grid-cols-1 lg:grid-cols-[1.75fr_1fr] lg:gap-14"
        }`}
      >
        {/* Player + Icons: full width in wide mode, left column otherwise */}
        <div className="space-y-6 transition-all duration-500 ease-out md:space-y-4">
          <CoursePlayer
            previewUrl={courseData.previewUrl}
            onWideModeChange={setIsPlayerWide}
          />
          <Icons student={courseData.student} courseName={courseData.name} />

          {/* In non-wide mode, this stays stacked under the player in the left column */}
          {!isPlayerWide && (
            <>
              <Materils materials={courseData.materials} />
              <Comments comments={courseData.comments} />
            </>
          )}
        </div>

        {/* Non-wide mode: sidebar beside the player (original behavior) */}
        {!isPlayerWide && (
          <div className="space-y-6 transition-all duration-500 ease-out">
            <Progress percentage={courseData.student?.progress} />
            <Weeks weeks={courseData.weeks} />
          </div>
        )}

        {/* Wide mode: YouTube-style two-column row BELOW the full-width player */}
        {isPlayerWide && (
          <div className="grid grid-cols-1 gap-6 transition-all duration-500 ease-out lg:grid-cols-[1.75fr_1fr] lg:gap-14">
            <div className="space-y-6">
              <Materils materials={courseData.materials} />
              <Comments comments={courseData.comments} />
            </div>
            <div className="space-y-6">
              <Progress percentage={courseData.student?.progress} />
              <Weeks weeks={courseData.weeks} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default index;