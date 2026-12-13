import clsx from "clsx";
import { Link } from "react-router-dom";

import { useState } from "react";
import type { LessonStatus } from "../types/lesson";
import restart from "../assets/icons/restart.svg";
import playCircle from "../assets/icons/play-cricle.svg";
import completedIcon from "../assets/icons/completed.svg";

type TaskProps = {
  taskType: "watch" | "practice";
  icon: string;
  title: string;
  status: LessonStatus;
  onStatusChange: (status: LessonStatus) => void;
  url: string;
};

export default function Task({
  taskType,
  icon,
  title,
  status,
  onStatusChange,
  url,
}: TaskProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const canOpenMenu = taskType === "watch" || status !== "لم يبدأ";
  const isInternal = url.startsWith("/");

  return (
    <div className="flex flex-row justify-between items-center text-sm md:text-base glass px-2 md:px-3 py-1 rounded-md mt-2">
      <div className="flex flex-row gap-1 text-sm md:text-lg font-semibold">
        <img src={icon} alt="" width={20} />
        <p>{title}</p>
      </div>

      <div className="relative">
        {menuOpen && canOpenMenu && (
          <div className="absolute bottom-full left-0 z-50 flex flex-col w-max px-2 py-1 rounded-xl bg-[#9280d5]/75 font-bold text-xs md:text-base mb-3">
            {taskType === "watch" ? (
              status === "انتهى" ? (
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
                <div className="flex flex-col gap-0.5">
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
                    <img src={completedIcon} alt="completed icon" width={20} />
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
              ) : status === "بدأ" ? (
                <div className="flex flex-col gap-0.5">
                  <div className="flex flex-row gap-0.5">
                    <img src={completedIcon} alt="completed icon" width={20} />
                    <button
                      className="whitespace-nowrap border-b border-white pb-0.5 cursor-pointer"
                      onClick={() => {
                        onStatusChange("انتهى");
                        setMenuOpen(false);
                      }}
                    >
                      إنهاء الدرس
                    </button>
                  </div>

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
                </div>
              ) : null
            ) : status !== "لم يبدأ" ? (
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
            ) : null}

            <div
              className="absolute -bottom-3 -translate-x-1
                w-0 h-0
                border-l-12 border-l-transparent
                border-r-12 border-r-transparent
                border-t-12 border-t-[#9280d5]/75
                left-[15%]"
            ></div>
          </div>
        )}

        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className={clsx(
            "px-3 rounded-full font-extralight text-xs md:text-sm",
            status === "لم يبدأ"
              ? "border border-red-600 text-red-600"
              : status === "بدأ"
                ? "border border-yellow-500 text-yellow-500"
                : "border border-green-500 text-green-500",
          )}
        >
          {status}
        </button>
      </div>

      {isInternal ? (
        <Link
          to={url}
          onClick={() => onStatusChange("بدأ")}
          className="glass rounded-full px-3"
        >
          ابدأ
        </Link>
      ) : (
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          onClick={() => onStatusChange("بدأ")}
          className="glass rounded-full px-3"
        >
          ابدأ
        </a>
      )}
    </div>
  );
}
