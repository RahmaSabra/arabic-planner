import type { Section } from "../types/section";

type SectionNavProps = {
  onSectionChange: (section: Section) => void;
};

export default function SectionNav({ onSectionChange }: SectionNavProps) {
  return (
    <div className="flex flex-row md:flex-col gap-1 md:gap-2 mx-2">
      <button
        className="section-button glass"
        onClick={() => onSectionChange("nahw")}
      >
        النحو
      </button>
      <button
        className="section-button glass"
        onClick={() => onSectionChange("balagha")}
      >
        البلاغة
      </button>
      <button
        className="section-button glass"
        onClick={() => onSectionChange("nosoos")}
      >
        النصوص
      </button>
      <button
        className="section-button glass"
        onClick={() => onSectionChange("ta3beer")}
      >
        التعبير
      </button>
      <button
        className="section-button glass"
        onClick={() => onSectionChange("qessa")}
      >
        القصة
      </button>
      <button
        className="section-button glass"
        onClick={() => onSectionChange("notq-emlaa")}
      >
        النطق والإملاء
      </button>
    </div>
  );
}
