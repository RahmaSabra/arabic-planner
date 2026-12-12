import { useState } from "react";
import type { Section } from "../types/section";
import type { LessonProgress, LessonStatus } from "../types/lesson";
import syllabus from "../data/data.json";
import SectionNav from "../components/SectionNav";
import LectureList from "../components/LectureList";
import BackgroundDecorations from "../components/BackgroundDecorations";

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>("nahw");
  const [lessonsProgress, setLessonsProgress] = useState<LessonProgress>({});
  const activeSectionData = syllabus.course.lectures.find(
    (subject) => subject.id === activeSection,
  );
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
        <>
          <SectionNav
            onSectionChange={setActiveSection}
            activeSection={activeSection}
          />

          <LectureList
            lectures={activeSectionData?.lectures ?? []}
            lessonsProgress={lessonsProgress}
            onStatusChange={updateLessonStatus}
          />
        </>
      </main>
    </div>
  );
}
