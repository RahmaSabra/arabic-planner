import LectureItem from "./LectureItem";
import type { LessonProgress, LessonStatus } from "../types/lesson";

const lecture = {
  id: "nahw-01",
  title: "الأسماء الخمسة",
  url: "https://bassthalk.com/userprofile/courses/course/1731/sections/4675/video/909631",
};
type LectureListProps = {
  onStatusChange: (id: string, status: LessonStatus) => void;
  lessonsProgress: LessonProgress;
};

export default function LectureList({
  onStatusChange,
  lessonsProgress,
}: LectureListProps) {
  return (
    <div className="glass glass-texture w-fit px-4 md:px-12 py-2  md:py-4 flex flex-col justify-between items-center">
      <LectureItem
        lecture={lecture}
        status={lessonsProgress[lecture.id] ?? "لم يبدأ"}
        onStatusChange={(status) => onStatusChange(lecture.id, status)}
      />
    </div>
  );
}
