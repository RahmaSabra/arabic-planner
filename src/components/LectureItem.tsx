import { useState } from "react";
import Task from "./Task";
import type { LessonStatus } from "../types/lesson";
import arrow from "../assets/icons/arrow.svg";
import book from "../assets/icons/book.svg";
import playCircle from "../assets/icons/play-cricle.svg";
import clock from "../assets/icons/clock.svg";

type LectureListProps = {
  lecture: {
    id: string;
    title: string;
    url: string;
  };
  watchStatus: LessonStatus;
  practiceStatus: LessonStatus;

  onStatusChange: (taskId: "watch" | "practice", status: LessonStatus) => void;
};

export default function LectureList({
  lecture,
  watchStatus,
  practiceStatus,
  onStatusChange,
}: LectureListProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="glass w-75 md:w-xl rounded-lg px-3 py-1">
      <div className="flex flex-row justify-between items-center">
        <div className="flex flex-row gap-1">
          <img src={book} alt="book icon" width={15} />
          <h1 className="text-md md:text-xl font-extrabold">{lecture.title}</h1>
        </div>

        <button onClick={() => setIsExpanded((prev) => !prev)}>
          <img
            src={arrow}
            alt="Toggle"
            className={`transition-transform duration-300 w-6 ${isExpanded ? "rotate-180" : "rotate-0"} invert`}
          />
        </button>
      </div>
      {isExpanded && (
        <div className="flex flex-col">
          <Task
            icon={playCircle}
            title="المشاهده"
            status={watchStatus}
            onStatusChange={(status) => onStatusChange("watch", status)}
            url={lecture.url}
          />
          <Task
            icon={clock}
            title="التطبيق"
            status={practiceStatus}
            onStatusChange={(status) => onStatusChange("practice", status)}
            url="#"
          />
        </div>
      )}
    </div>
  );
}
