import { useState } from "react";
import type { Section } from "../types/section";
import type { LessonProgress, LessonStatus } from "../types/lesson";
import syllabus from "../data/data.json";
import SectionNav from "../components/SectionNav";
import LectureList from "../components/LectureList";
import BackgroundDecorations from "../components/BackgroundDecorations";

type HomeProps = {
  lessonsProgress: LessonProgress;
  onStatusChange: (
    lectureId: string,
    taskId: "watch" | "practice",
    status: LessonStatus,
  ) => void;
};

export default function Home({ lessonsProgress, onStatusChange }: HomeProps) {
  const [activeSection, setActiveSection] = useState<Section>("nahw");
  const activeSectionData = syllabus.course.lectures.find(
    (subject) => subject.id === activeSection,
  );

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
            onStatusChange={onStatusChange}
          />
        </>
      </main>
    </div>
  );
}
