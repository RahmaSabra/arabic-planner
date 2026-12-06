import { useState } from "react";
import type { Section } from "./types/section";
import SectionNav from "./components/SectionNav";

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>("nahw");
  return (
    <div className="flex justify-center items-center h-screen">
      <SectionNav
        onSectionChange={setActiveSection}
        activeSection={activeSection}
      />
    </div>
  );
}
