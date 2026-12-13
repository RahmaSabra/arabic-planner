import { useCallback, useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Timer from "./pages/Timer";
import type { LessonProgress, LessonStatus } from "./types/lesson";

export default function App() {
  const [lessonsProgress, setLessonsProgress] = useState<LessonProgress>(() => {
    const savedProgress = localStorage.getItem("lessonsProgress");

    return savedProgress ? JSON.parse(savedProgress) : {};
  });

  const updateLessonStatus = useCallback(
    (lectureId: string, taskId: "watch" | "practice", status: LessonStatus) => {
      setLessonsProgress((prev) => ({
        ...prev,
        [lectureId]: {
          ...(prev[lectureId] ?? {
            watch: "لم يبدأ",
            practice: "لم يبدأ",
          }),
          [taskId]: status,
        },
      }));
    },
    [],
  );

  useEffect(() => {
    localStorage.setItem("lessonsProgress", JSON.stringify(lessonsProgress));
  }, [lessonsProgress]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            lessonsProgress={lessonsProgress}
            onStatusChange={updateLessonStatus}
          />
        }
      />

      <Route
        path="/timer/:lectureId"
        element={<Timer onStatusChange={updateLessonStatus} />}
      />
    </Routes>
  );
}
