import { useState } from "react";
import clsx from "clsx";
import type { LessonStatus } from "../types/lesson";
import arrow from "../assets/icons/arrow.svg";
import book from "../assets/icons/book.svg";
import playCircle from "../assets/icons/play-cricle.svg";
import clock from "../assets/icons/clock.svg";
import completedIcon from "../assets/icons/completed.svg";
import restart from "../assets/icons/restart.svg";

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
  const [menuOpen, setMenuOpen] = useState(false);
  const isMenuOpen = isExpanded && menuOpen;
  return (
    <div className="glass w-xs md:w-xl rounded-lg px-3 py-1">
      <div className="flex flex-row justify-between items-center">
        <div className="flex flex-row gap-1">
          <img src={book} alt="book icon" width={15} />
          <h1 className="text-lg md:text-xl font-extrabold">{lecture.title}</h1>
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
        <div className="flex flex-row justify-between text-sm md:text-base glass px-2 md:px-3 py-1 rounded-md mt-2">
          <div className="flex flex-row gap-1 text-base md:text-lg font-semibold">
            <img src={playCircle} alt="play icon" width={20} />
            <p>المشاهده</p>
          </div>
          <div className="relative">
            {isMenuOpen && (
              <div className="absolute bottom-full left-0 z-50 flex flex-col w-max px-2 py-1 rounded-xl glass-texture font-bold mb-1.5">
                {status === "انتهى" || status === "بدأ" ? (
                  <div className="flex flex-row gap-0.5">
                    <img src={restart} alt="restart icon" width={20} />
                    <button
                      className="whitespace-nowrap cursor-pointer"
                      onClick={() => {
                        onStatusChange("لم يبدأ");
                        setMenuOpen(false);
                      }}
                    >
                      إعادة البدء
                    </button>
                  </div>
                ) : status === "لم يبدأ" ? (
                  <div className="flex flex-col">
                    <div className="flex flex-row gap-0.5">
                      <img src={playCircle} alt="play icon" width={20} />
                      <button
                        className="whitespace-nowrap border-b border-white pb-0.5 cursor-pointer"
                        onClick={() => {
                          onStatusChange("بدأ");
                          setMenuOpen(false);
                        }}
                      >
                        بدأ الدرس
                      </button>
                    </div>
                    <div className="flex flex-row gap-0.5">
                      <img
                        src={completedIcon}
                        alt="completed icon"
                        width={20}
                      />
                      <button
                        className="whitespace-nowrap cursor-pointer"
                        onClick={() => {
                          onStatusChange("انتهى");
                          setMenuOpen(false);
                        }}
                      >
                        إنهاء الدرس
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            )}

            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className={clsx(
                "px-2 rounded-full font-extralight text-xs md:text-sm",
                status === "لم يبدأ"
                  ? "border border-red-600 text-red-600"
                  : status === "بدأ"
                    ? "border border-yellow-500 text-yellow-500"
                    : "border border-green-400 text-green-400",
              )}
            >
              {status}
            </button>
          </div>

          <a
            href={lecture.url}
            target="_blank"
            rel="noreferrer"
            onClick={() => onStatusChange("بدأ")}
            className="glass rounded-full px-3"
          >
            ابدأ
          </a>
        </div>
      )}
    </div>
  );
}
