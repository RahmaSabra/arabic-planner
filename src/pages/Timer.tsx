import { useState } from "react";
import restart from "../assets/icons/restart.svg";
import pause from "../assets/icons/pause.svg";

export default function Timer() {
  const [secondsLeft, setSecondsLeft] = useState(1800);
  const [selectedDuration, setSelectedDuration] = useState(20);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <div className="flex flex-col justify-center items-center gap-4 glass-texture px-6 md:px-4 py-8 md:py-12 rounded-4xl w-4/5 md:w-1/2">
      <div className="flex flex-row justify-around glass rounded-full w-full md:w-2/3 p-1 md:mb-4">
        <div
          className={
            selectedDuration == 20
              ? " bg-[#9280d5]/75 rounded-full px-1 md:px-4 py-0.5 md:py-2 cursor-pointer text-base md:text-lg text-center"
              : "px-1 md:px-4 py-0.5 md:py-2 cursor-pointer text-base md:text-lg text-center"
          }
          onClick={() => setSelectedDuration(20)}
        >
          ٢٠ دقيقة
        </div>
        <div
          className={
            selectedDuration == 30
              ? " bg-[#9280d5]/75 rounded-full px-1 md:px-4 py-0.5 md:py-2 cursor-pointer text-base md:text-lg text-center"
              : "px-1 md:px-4 py-0.5 md:py-2 cursor-pointer text-base md:text-lg text-center"
          }
          onClick={() => setSelectedDuration(30)}
        >
          ٣٠ دقيقة
        </div>
        <div
          className={
            selectedDuration == 40
              ? " bg-[#9280d5]/75 rounded-full px-1 md:px-4 py-0.5 md:py-2 cursor-pointer text-base md:text-lg text-center"
              : "px-1 md:px-4 py-0.5 md:py-2 cursor-pointer text-base md:text-lg text-center"
          }
          onClick={() => setSelectedDuration(40)}
        >
          ٤٠ دقيقة
        </div>
      </div>

      <p className="text-9xl md:text-[12rem]">
        {minutes}:{seconds}
      </p>

      <button className="rounded-full bg-[#9280d5] px-12 md:px-16 py-2 md:py-4 text-xl md:text-2xl cursor-pointer">
        ابدأ
      </button>
      <div className="flex flex-row gap-3">
        <button className="glass rounded-full p-1 cursor-pointer">
          <img src={restart} alt="restart button" width={30} />
        </button>
        <button className="glass rounded-full p-1 cursor-pointer">
          <img src={pause} alt="pause button" width={30} />
        </button>
      </div>
    </div>
  );
}
