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
    <div className="bg-white flex justify-center items-center h-80 w-3xl rounded-3xl">
      <LectureItem
        lecture={lecture}
        status={lessonsProgress[lecture.id] ?? "unopened"}
        onStatusChange={(status) => onStatusChange(lecture.id, status)}
      />
    </div>
  );
}
