import LectureItem from "./LectureItem";
import type { LessonProgress, LessonStatus } from "../types/lesson";

const lecture = {
  id: "nahw-01",
  title: "الأسماء الخمسة",
  url: "https://bassthalk.com/userprofile/courses/course/1731/sections/4675/video/909631",
};

type LectureListProps = {
  onStatusChange: (
    lectureId: string,
    taskId: "watch" | "practice",
    status: LessonStatus,
  ) => void;
  lessonsProgress: LessonProgress;
};

export default function LectureList({
  onStatusChange,
  lessonsProgress,
}: LectureListProps) {
  const progress = lessonsProgress[lecture.id] ?? {
    watch: "لم يبدأ",
    practice: "لم يبدأ",
  };

  return (
    <div className="glass glass-texture w-fit px-4 md:px-12 py-2 md:py-4 flex flex-col justify-between items-center">
      <LectureItem
        lecture={lecture}
        watchStatus={progress.watch}
        practiceStatus={progress.practice}
        onStatusChange={(taskId, status) =>
          onStatusChange(lecture.id, taskId, status)
        }
      />
    </div>
  );
}
