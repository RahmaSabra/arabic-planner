import clsx from "clsx";
import type { Section } from "../types/section";

type SectionNavProps = {
  onSectionChange: (section: Section) => void;
  activeSection: Section;
};

export default function SectionNav({
  onSectionChange,
  activeSection,
}: SectionNavProps) {
  return (
    <div className="flex flex-row gap-1 md:gap-2.5 mx-2 glass-texture py-2 px-4 rounded-2xl">
      <button
        className={clsx(
          "section-button",
          activeSection === "nahw" ? "glass" : "border border-transparent",
        )}
        onClick={() => onSectionChange("nahw")}
      >
        النحو
      </button>
      <button
        className={clsx(
          "section-button",
          activeSection === "balagha" ? "glass" : "border border-transparent",
        )}
        onClick={() => onSectionChange("balagha")}
      >
        البلاغة
      </button>
      <button
        className={clsx(
          "section-button",
          activeSection === "nosoos" ? "glass" : "border border-transparent",
        )}
        onClick={() => onSectionChange("nosoos")}
      >
        النصوص
      </button>
      <button
        className={clsx(
          "section-button",
          activeSection === "ta3beer" ? "glass" : "border border-transparent",
        )}
        onClick={() => onSectionChange("ta3beer")}
      >
        التعبير
      </button>
      <button
        className={clsx(
          "section-button",
          activeSection === "qessa" ? "glass" : "border border-transparent",
        )}
        onClick={() => onSectionChange("qessa")}
      >
        القصة
      </button>
      <button
        className={clsx(
          "section-button",
          activeSection === "notq-emlaa"
            ? "glass"
            : "border border-transparent",
        )}
        onClick={() => onSectionChange("notq-emlaa")}
      >
        الإملاء
      </button>
    </div>
  );
}
