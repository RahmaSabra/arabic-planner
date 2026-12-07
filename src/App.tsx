import { useState } from "react";
import type { Section } from "./types/section";
import type { LessonProgress, LessonStatus } from "./types/lesson";
import SectionNav from "./components/SectionNav";
import LectureList from "./components/LectureList";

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
    <div className="flex flex-col gap-4 justify-center items-center h-screen">
      <SectionNav
        onSectionChange={setActiveSection}
        activeSection={activeSection}
      />

      <LectureList
        lessonsProgress={lessonsProgress}
        onStatusChange={updateLessonStatus}
      />
    </div>
  );
}
