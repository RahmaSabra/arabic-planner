import LectureItem from "./LectureItem";
import type { LessonProgress, LessonStatus, Lecture } from "../types/lesson";

type LectureListProps = {
  lectures: Lecture[];
  onStatusChange: (
    lectureId: string,
    taskId: "watch" | "practice",
    status: LessonStatus,
  ) => void;
  lessonsProgress: LessonProgress;
};

export default function LectureList({
  lectures,
  onStatusChange,
  lessonsProgress,
}: LectureListProps) {
  return (
    <div className="glass overflow-y-auto no-scrollbar max-h-150 glass-texture w-fit px-4 md:px-12 py-2 md:py-4 flex flex-col gap-3 justify-between items-center">
      {lectures.map((lecture) => {
        const progress = lessonsProgress[lecture.id] ?? {
          watch: "لم يبدأ",
          practice: "لم يبدأ",
        };

        return (
          <LectureItem
            key={lecture.id}
            lecture={lecture}
            watchStatus={progress.watch}
            practiceStatus={progress.practice}
            onStatusChange={(taskId, status) =>
              onStatusChange(lecture.id, taskId, status)
            }
          />
        );
      })}
    </div>
  );
}
