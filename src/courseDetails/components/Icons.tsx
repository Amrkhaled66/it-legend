"use client";

import { useState, Activity } from "react";
import { Icon } from "@iconify/react";
import LeaderBoardModal from "./Modals/LeaderBoard";
import { LeaderBoardStudent } from "../interfaces/ILeaderBoard";
import scrollToSection from "@/src/shared/utils/scrollToSection";
import AskQuestion from "./Modals/AskQuestion";

type ModalType = "leaderboard" | "askQuestion" | null;
type IconItem = {
  id: number;
  icon: string;
  label: string;
  action: () => void;
};

const Icons = ({
  courseName,
  student,
}: {
  courseName: string;
  student: LeaderBoardStudent | undefined;
}) => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const icons: IconItem[] = [
    {
      id: 1,
      icon: "solar:chat-round-dots-linear",
      label: "Comments",
      action: () => scrollToSection("#comments"),
    },
    {
      id: 2,
      icon: "solar:notebook-bookmark-linear",
      label: "Curriculum",
      action: () => scrollToSection("#curriculum"),
    },
    {
      id: 3,
      icon: "solar:ranking-linear",
      label: "Leaderboard",
      action: () => setActiveModal("leaderboard"),
    },
    {
      id: 4,
      icon: "solar:question-circle-linear",
      label: "Ask Question",
      action: () => setActiveModal("askQuestion"),
    },
  ];

  return (
    <section>
      <div className="flex items-center gap-2 sm:gap-4">
        {icons.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={item.action}
            aria-label={item.label}
            className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white transition hover:bg-gray-100 sm:size-9"
          >
            <Icon icon={item.icon} className="size-4 sm:size-5" />
          </button>
        ))}
      </div>
      {activeModal === "leaderboard" && (
        <LeaderBoardModal
          courseName={courseName}
          studentLevel={student?.level || "normal"}
          isOpen={true}
          onClose={() => setActiveModal(null)}
        />
      )}

      <Activity mode={activeModal === "askQuestion" ? "visible" : "hidden"}>
        <AskQuestion
          isOpen={activeModal === "askQuestion"}
          onClose={() => setActiveModal(null)}
        />
      </Activity>
    </section>
  );
};

export default Icons;
