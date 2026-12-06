import { useState } from "react";
import type { Section } from "./types/section";
import SectionNav from "./components/SectionNav";
import LectureList from "./components/LectureList";

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>("nahw");
  return (
    <div className="flex flex-col gap-4 justify-center items-center h-screen">
      <SectionNav
        onSectionChange={setActiveSection}
        activeSection={activeSection}
      />

      <LectureList />
    </div>
  );
}
