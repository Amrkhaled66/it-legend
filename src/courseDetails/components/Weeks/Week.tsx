"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { ICourseElement } from "../../interfaces/ICourseDetails";
import PdfModal from "@/src/courseDetails/components/Modals/PdfModals";

type ElementType = "pdf" | "video" | "quiz";

export type WeekData = {
  id: number;
  title: string;
  isLocked: boolean;
  elements: ICourseElement[];
};

type WeekProps = {
  week: WeekData;
  defaultOpen?: boolean;
};

const elementIcon: Record<ElementType, string> = {
  pdf: "solar:document-text-linear",
  video: "solar:play-circle-linear",
  quiz: "solar:question-circle-linear",
};

const Week = ({ week, defaultOpen = true }: WeekProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const [selectedPdf, setSelectedPdf] = useState<{
    title: string;
    url: string;
  } | null>(null);

  return (
    <>
      <div className="rounded-lg border border-gray-200 bg-white p-3 drop-shadow-sm sm:p-5">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex w-full items-start justify-between text-left"
        >
          <div>
            <h3 className="text-base font-semibold text-gray-900 sm:text-lg">
              {week.title}
            </h3>

            <p className="mt-2 text-xs leading-5 text-gray-500 sm:text-sm">
              Advanced story telling techniques for writers: Personas,
              Characters & Plots
            </p>
          </div>

          <Icon
            icon={
              isOpen
                ? "solar:alt-arrow-up-linear"
                : "solar:alt-arrow-down-linear"
            }
            width={20}
            height={20}
            className="text-gray-500"
          />
        </button>

        <div
          className={`mt-3 divide-y divide-gray-200 overflow-hidden border-t border-gray-200 transition-all duration-300 sm:mt-5 ${
            isOpen ? "max-h-200" : "max-h-0"
          }`}
        >
          {week.elements.map((element) => {
            const content = (
              <div className="flex items-center justify-between gap-2 py-2 sm:gap-4 sm:py-3">
                <div className="flex items-center gap-2">
                  <Icon
                    icon={elementIcon[element.type]}
                    width={14}
                    height={14}
                    className="text-gray-500 sm:size-4"
                  />

                  <span className="text-xs font-medium text-gray-600 sm:text-sm">
                    {element.title}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                  {element.type === "quiz" && (
                    <>
                      <span className="bg-emerald-50 px-1 py-0.5 text-[8px] font-semibold text-emerald-500 uppercase sm:px-2 sm:py-1 sm:text-[10px]">
                        {element.quizInfo?.questions || 0} Q
                      </span>

                      {element.quizInfo?.minutes && (
                        <span className="bg-red-50 px-1 py-0.5 text-[8px] font-semibold text-red-400 uppercase sm:px-2 sm:py-1 sm:text-[10px]">
                          {element.quizInfo.minutes} Minutes
                        </span>
                      )}
                    </>
                  )}

                  <Icon
                    icon={
                      element.isLocked
                        ? "solar:lock-keyhole-minimalistic-linear"
                        : "solar:lock-keyhole-unlocked-linear"
                    }
                    width={14}
                    height={14}
                    className="text-gray-500"
                  />
                </div>
              </div>
            );

            if (element.isLocked || !element.url) {
              return (
                <div key={element.id} className="cursor-not-allowed opacity-80">
                  {content}
                </div>
              );
            }

            if (element.type === "pdf") {
              return (
                <button
                  key={element.id}
                  type="button"
                  onClick={() =>
                    setSelectedPdf({
                      title: element.title,
                      url: element.url,
                    })
                  }
                  className="block w-full text-left"
                >
                  {content}
                </button>
              );
            }

            return (
              <Link key={element.id} href={element.url} className="block">
                {content}
              </Link>
            );
          })}
        </div>
      </div>

      <PdfModal
        isOpen={!!selectedPdf}
        onClose={() => setSelectedPdf(null)}
        pdfUrl={selectedPdf?.url || ""}
        title={selectedPdf?.title}
      />
    </>
  );
};

export default Week;
