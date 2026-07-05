"use client";

import CommentItem from "./CommentItem";
import CommentBox from "./CommentBox";

type CourseComment = {
  studentName: string;
  date: string;
  imageUrl: string;
  comment: string;
};

type CommentsProps = {
  comments: CourseComment[];
};

const Comments = ({ comments }: CommentsProps) => {
  return (
    <section id="comments">
      <h2 className="mb-4 text-xl font-bold text-gray-900 sm:mb-6 sm:text-2xl lg:text-3xl">
        Comments
      </h2>

      <div>
        {comments.map((comment, index) => (
          <CommentItem key={index} comment={comment} />
        ))}
      </div>

      <CommentBox
        onSubmit={(comment) => {
          console.log(comment);
        }}
      />
    </section>
  );
};

export default Comments;
