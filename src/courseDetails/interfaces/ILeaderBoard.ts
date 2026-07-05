export type LeaderBoardStudent = {
  id: number;
  name: string;
  progress: number;
  level: StudentLevel;
};
export type StudentLevel = "excellent" | "good" | "normal" | "needsWork";

export type LeaderBoardProps = {
  isOpen: boolean;
  onClose: () => void;
  courseName: string;
  studentLevel: StudentLevel;
};