"use client";

import React from "react";
import { Icon } from "@iconify/react";
import Modal from "@/src/shared/components/Modal";
import { defaultStudents as students, motivationalMessages } from "@/src/courseDetails/data/LeaderBoard";
import { LeaderBoardProps } from "../../interfaces/ILeaderBoard";
import CloseButton from "@/src/shared/components/CloseButton";
const LeaderBoard = ({
    isOpen,
    onClose,
    courseName,
    studentLevel,
}: LeaderBoardProps) => {
    const message = motivationalMessages[studentLevel][0];

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <div className="mx-auto w-full max-w-90 max-h-[90vh] overflow-auto rounded-3xl bg-white px-5 py-6 shadow-xl">
                <CloseButton onClose={onClose} />

                <div className="text-center">
                    <p className="text-sm font-medium text-[#07006b]">{courseName}</p>
                    <h2 className="mt-2 text-base font-bold text-[#07006b]">
                        Leaderboard
                    </h2>
                </div>

                <div className="mt-6 flex items-center gap-3 rounded-md bg-[#f4f9fb] px-4 py-3">
                    <p className="flex-1 text-right text-sm leading-7 text-[#07006b]">
                        {message}
                    </p>

                    <span className="text-4xl">💪</span>
                </div>

                <div className="mt-8 rounded-3xl bg-[#f6fafb] px-5 py-5">
                    <div className="space-y-4">
                        {students.map((student, index) => (
                            <div
                                key={student.id}
                                className="flex items-center justify-between rounded-md border border-gray-100 bg-white px-4 py-3 shadow-sm"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eef3f5] text-xs font-bold text-[#07006b]">
                                        {index + 1}
                                    </span>

                                    <span className="text-sm font-medium text-gray-700">
                                        {student.name}
                                    </span>
                                </div>

                                <span className="text-xs font-semibold text-gray-500">
                                    {student.progress}%
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export default LeaderBoard;