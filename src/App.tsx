import { useState } from "react";
import type { Section } from "./types/section";
import type { LessonProgress, LessonStatus } from "./types/lesson";
import SectionNav from "./components/SectionNav";
import LectureList from "./components/LectureList";
import BackgroundDecorations from "./components/BackgroundDecorations";
import Timer from "./pages/Timer";

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>("nahw");
  const [lessonsProgress, setLessonsProgress] = useState<LessonProgress>({});
  const [displayTimer, setDisplayTimer] = useState(true);

  const updateLessonStatus = (
    lectureId: string,
    taskId: "watch" | "practice",
    status: LessonStatus,
  ) => {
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
  };

  return (
    <div className="relative flex min-h-screen flex-col gap-4 justify-center items-center">
      <BackgroundDecorations />

      <main className="relative z-10 flex flex-col gap-4 justify-center items-center w-full">
        {displayTimer && <Timer />}
        {displayTimer == false && (
          <>
            <SectionNav
              onSectionChange={setActiveSection}
              activeSection={activeSection}
            />

            <LectureList
              lessonsProgress={lessonsProgress}
              onStatusChange={updateLessonStatus}
            />
          </>
        )}
      </main>
    </div>
  );
}
