"use client";
import { Icon } from "@iconify/react";

type MaterialsProps = {
  materials: {
    duration: number;
    lessons: number;
    enrolled: number;
    language: string;
    rating: number;
    reviewsCount: number;
    quizzesCount: number;
    certificatesCount: number;
  };
};

const Materils = ({ materials }: MaterialsProps) => {
  const materialItems = [
    {
      label: "Duration",
      value: `${materials.duration} weeks`,
      icon: "solar:clock-circle-linear",
    },
    {
      label: "Lessons",
      value: materials.lessons,
      icon: "solar:book-linear",
    },
    {
      label: "Enrolled",
      value: `${materials.enrolled} students`,
      icon: "solar:user-check-linear",
    },
    {
      label: "Language",
      value: materials.language,
      icon: "solar:global-linear",
    },
    {
      label: "Rating",
      value: materials.rating,
      icon: "solar:star-linear",
    },
    {
      label: "Reviews",
      value: materials.reviewsCount,
      icon: "solar:chat-round-dots-linear",
    },
    {
      label: "Quizzes",
      value: materials.quizzesCount,
      icon: "solar:question-circle-linear",
    },
    {
      label: "Certificates",
      value: materials.certificatesCount,
      icon: "solar:diploma-linear",
    },
  ];

  return (
    <section>
      <h2 className="mb-3 text-xl font-bold text-gray-900 sm:mb-4 sm:text-2xl lg:text-3xl">
        Course Materials
      </h2>

      <div className="rounded-md bg-white px-3 py-4 drop-shadow-md sm:py-7 md:px-8">
        <div className="grid grid-cols-1 gap-x-4 gap-y-2 sm:gap-x-16 md:grid-cols-2">
          {materialItems.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between border-b border-gray-200 py-2 last:border-b sm:py-4 md:nth-last-[-n+2]:border-b-0"
            >
              <div className="flex items-center gap-2 sm:gap-4">
                <Icon
                  icon={item.icon}

                  className="size-4 sm:size-5"
                />

                <span className="text-sm font-medium text-gray-700 sm:text-base">
                  {item.label}:
                </span>
              </div>

              <span className="text-sm font-semibold text-gray-900 sm:text-base">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Materils;
