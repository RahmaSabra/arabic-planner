import { useState } from "react";
import type { LessonStatus } from "../types/lesson";
import arrow from "../assets/icons/arrow.svg";

type LectureListProps = {
  lecture: {
    id: string;
    title: string;
    url: string;
  };
  status: LessonStatus;
  onStatusChange: (status: LessonStatus) => void;
};

export default function LectureList({
  lecture,
  status,
  onStatusChange,
}: LectureListProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <div>
      <div className="flex flex-row justify-between items-center">
        <h1>{lecture.title}</h1>
        <button onClick={() => setIsExpanded((prev) => !prev)}>
          <img
            src={arrow}
            alt="Toggle"
            className={`transition-transform duration-300 w-6 ${isExpanded ? "rotate-180" : "rotate-0"}`}
          />
        </button>
      </div>
      {isExpanded && (
        <div className="flex flex-row justify-between">
          <div className="flex flex-row">
            <p>المشاهده</p>
          </div>

          <select
            value={status}
            onChange={(e) => onStatusChange(e.target.value as LessonStatus)}
          >
            <option value="unopened">Unopened</option>
            <option value="opened">Opened</option>
            <option value="finished">Finished</option>
          </select>

          <button>
            <a
              href={lecture.url}
              target="_blank"
              rel="noreferrer"
              onClick={() => onStatusChange("opened")}
            >
              ابدأ
            </a>
          </button>
        </div>
      )}
    </div>
  );
}
