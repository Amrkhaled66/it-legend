import Image from "next/image";

type CourseComment = {
  studentName: string;
  date: string;
  imageUrl: string;
  comment: string;
};

type CommentItemProps = {
  comment: CourseComment;
};

const CommentItem = ({ comment }: CommentItemProps) => {
  return (
    <div className="flex gap-2 border-b border-gray-200 py-2 last:border-b-0 sm:gap-4 sm:py-3">
      <div className="relative size-10 shrink-0 overflow-hidden rounded-full bg-gray-100 sm:size-14">
        <Image
          src={comment.imageUrl}
          alt={comment.studentName}
          fill
          className="object-cover"
          loading="lazy"
        />
      </div>

      <div className="min-w-0">
        <h3 className="truncate text-sm font-semibold text-gray-700 sm:text-base">
          {comment.studentName}
        </h3>

        <p className="mt-1 text-xs font-medium text-gray-400 sm:text-sm">
          {comment.date}
        </p>

        <p className="mt-2 max-w-2xl text-xs leading-6 text-gray-500 sm:text-sm sm:leading-7">
          {comment.comment}
        </p>
      </div>
    </div>
  );
};

export default CommentItem;
