import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { LessonStatus } from "../types/lesson";
import timerComplete from "../assets/sounds/timer-complete.mp3";
import restart from "../assets/icons/restart.svg";
import BackgroundDecorations from "../components/BackgroundDecorations";

type TimerProps = {
  onStatusChange: (
    lectureId: string,
    taskId: "watch" | "practice",
    status: LessonStatus,
  ) => void;
};
export default function Timer({ onStatusChange }: TimerProps) {
  const { lectureId } = useParams();
  const [secondsLeft, setSecondsLeft] = useState(1800);
  const [selectedDuration, setSelectedDuration] = useState(30);
  const [isRunning, setIsRunning] = useState(false);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  const handleDurationChange = (duration: number) => {
    setIsRunning(false);
    setSelectedDuration(duration);
    setSecondsLeft(duration * 60);
  };

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  useEffect(() => {
    if (secondsLeft === 0) {
      setIsRunning(false);

      const audio = new Audio(timerComplete);
      audio.play();

      if (lectureId) {
        onStatusChange(lectureId, "practice", "انتهى");
      }
    }
  }, [secondsLeft, lectureId, onStatusChange]);

  return (
    <div className="relative flex min-h-screen flex-col gap-4 justify-center items-center">
      <BackgroundDecorations />

      <main className="relative z-10 flex flex-col gap-4 justify-center items-center w-full">
        <div className="flex flex-col justify-center items-center gap-4 glass-texture px-6 md:px-4 py-8 md:py-12 rounded-4xl w-4/5 md:w-1/2">
          <div className="flex flex-row justify-around glass rounded-full w-full md:w-2/3 p-1 md:mb-4">
            <div
              className={
                selectedDuration == 20
                  ? " bg-[#9280d5]/75 rounded-full px-1 md:px-4 py-0.5 md:py-2 cursor-pointer text-base md:text-lg text-center"
                  : "px-1 md:px-4 py-0.5 md:py-2 cursor-pointer text-base md:text-lg text-center"
              }
              onClick={() => handleDurationChange(20)}
            >
              ٢٠ دقيقة
            </div>
            <div
              className={
                selectedDuration == 30
                  ? " bg-[#9280d5]/75 rounded-full px-1 md:px-4 py-0.5 md:py-2 cursor-pointer text-base md:text-lg text-center"
                  : "px-1 md:px-4 py-0.5 md:py-2 cursor-pointer text-base md:text-lg text-center"
              }
              onClick={() => handleDurationChange(30)}
            >
              ٣٠ دقيقة
            </div>
            <div
              className={
                selectedDuration == 40
                  ? " bg-[#9280d5]/75 rounded-full px-1 md:px-4 py-0.5 md:py-2 cursor-pointer text-base md:text-lg text-center"
                  : "px-1 md:px-4 py-0.5 md:py-2 cursor-pointer text-base md:text-lg text-center"
              }
              onClick={() => handleDurationChange(40)}
            >
              ٤٠ دقيقة
            </div>
          </div>

          <p className="text-8xl md:text-[12rem]">
            {String(minutes).padStart(2, "0")}
            <span className="relative -top-10">:</span>
            {String(seconds).padStart(2, "0")}
          </p>

          <div className="flex flex-row gap-3">
            <button
              className="rounded-full bg-[#9280d5] px-12 md:px-16 py-2 md:py-4 text-xl md:text-2xl cursor-pointer"
              onClick={() => setIsRunning((prev) => !prev)}
            >
              {isRunning ? "ايقاف" : "بدأ"}
            </button>

            <button
              className="glass rounded-full px-2 md:px-4 py-2 md:py-4 cursor-pointer"
              onClick={() => {
                setIsRunning(false);
                setSecondsLeft(selectedDuration * 60);

                if (lectureId) {
                  onStatusChange(lectureId, "practice", "لم يبدأ");
                }
              }}
            >
              <img src={restart} alt="restart button" width={30} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
