import { useState } from "react";
import arrow from "../assets/icons/arrow.svg";

type LectureListProps = {
  lecture: {
    id: string;
    title: string;
    url: string;
  };
};

export default function LectureList({ lecture }: LectureListProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <div>
      <div className="flex flex-row justify-between items-center]">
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
        <div>
          <button>
            <a href={lecture.url}>المشاهده</a>
          </button>
        </div>
      )}
    </div>
  );
}
