"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import Button from "@/src/shared/components/Button";

type CommentBoxProps = {
  onSubmit?: (comment: string) => void;
};

const CommentBox = ({ onSubmit }: CommentBoxProps) => {
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    if (!comment.trim()) return;

    onSubmit?.(comment);
    setComment("");
  };

  return (
    <div className="mt-4 sm:mt-8">
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Write a comment"
        className="focus:border-brand-primary border-gray-300 min-h-24 w-full resize-y rounded-md border bg-white p-3 text-xs text-gray-700 transition outline-none placeholder:text-gray-400 sm:min-h-40 sm:p-5 sm:text-sm"
      />

      <Button
        type="button"
        onClick={handleSubmit}
        disabled={!comment.trim()}
        className="mt-4 flex items-center gap-2 px-4 py-2 text-xs sm:mt-6 sm:px-6 sm:py-3 sm:text-sm!"
      >
        Submit Review
        <Icon icon="solar:arrow-right-linear" width={18} height={18} />
      </Button>
    </div>
  );
};

export default CommentBox;
