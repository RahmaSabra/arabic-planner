import { useState } from "react";
import type { Section } from "./types/section";
import type { LessonProgress, LessonStatus } from "./types/lesson";
import SectionNav from "./components/SectionNav";
import LectureList from "./components/LectureList";
import BackgroundDecorations from "./components/BackgroundDecorations";

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>("nahw");
  const [lessonsProgress, setLessonsProgress] = useState<LessonProgress>({});

  function updateLessonStatus(id: string, status: LessonStatus) {
    setLessonsProgress((prev) => ({
      ...prev,
      [id]: status,
    }));
  }

  return (
    <div className="relative flex min-h-screen flex-col gap-4 justify-center items-center">
      <BackgroundDecorations />

      <main className="relative z-10 flex flex-col gap-4 justify-center items-center">
        <SectionNav
          onSectionChange={setActiveSection}
          activeSection={activeSection}
        />

        <LectureList
          lessonsProgress={lessonsProgress}
          onStatusChange={updateLessonStatus}
        />
      </main>
    </div>
  );
}
