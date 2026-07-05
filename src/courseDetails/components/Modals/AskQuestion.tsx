"use client";

import React, { useState } from "react";
import Modal from "@/src/shared/components/Modal";
import Button from "@/src/shared/components/Button";
import CloseButton from "@/src/shared/components/CloseButton";

type AskQuestionProps = {
    isOpen: boolean;
    onClose: () => void;
    onSubmit?: (question: string) => void;
};

const AskQuestion = ({ isOpen, onClose, onSubmit }: AskQuestionProps) => {
    const [question, setQuestion] = useState("");

    const handleSubmit = () => {
        if (!question.trim()) return;

        onSubmit?.(question);

        setQuestion("");
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <div className="mx-auto w-full space-y-4 max-w-105 rounded-2xl bg-white p-6 shadow-xl">
                <CloseButton onClose={onClose} />

                <textarea
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Type your question here..."
                    className="min-h-40 w-full resize-none rounded-xl border border-gray-200 p-4 text-sm outline-none transition focus:border-brand-primary"
                />

                <Button
                    type="button"
                    onClick={handleSubmit}
                    className="mt-4 w-full"
                    disabled={!question.trim()}
                >
                    Send Question
                </Button>
            </div>
        </Modal>
    );
};

export default AskQuestion;