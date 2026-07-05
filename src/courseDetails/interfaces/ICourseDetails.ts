export type CourseMaterialType = "pdf" | "video" | "quiz";
import { StudentLevel } from "./ILeaderBoard";
import { LeaderBoardStudent } from "./ILeaderBoard";
export interface ICourseDetails {
  name: string;
  previewUrl: string;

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

  comments: ICourseComment[];

  weeks: ICourseWeek[];
  student?: LeaderBoardStudent;
}

export interface ICourseComment {
  studentName: string;
  date: string;
  imageUrl: string;
  comment: string;
}

export interface ICourseWeek {
  id: number;
  title: string;
  isLocked: boolean;
  elements: ICourseElement[];
}

export interface ICourseElement {
  id: number;
  title: string;
  type: CourseMaterialType;
  url: string;
  duration?: number;
  isLocked: boolean;
  quizInfo?: {
    questions: number;
    minutes: number;
  };
}