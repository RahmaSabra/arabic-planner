import type { Section } from "../types/section";

type SectionNavProps = {
  onSectionChange: (section: Section) => void;
};

export default function SectionNav({ onSectionChange }: SectionNavProps) {
  return (
    <div className="flex flex-row md:flex-col gap-1 md:gap-2 mx-2">
      <button
        className="glass rounded-md p-0.5 md:p-1 text-sm md:text-lg cursor-pointer"
        onClick={() => onSectionChange("nahw")}
      >
        النحو
      </button>
      <button
        className="glass rounded-md p-0.5 md:p-1 text-sm md:text-lg cursor-pointer"
        onClick={() => onSectionChange("balagha")}
      >
        البلاغة
      </button>
      <button
        className="glass rounded-md p-0.5 md:p-1 text-sm md:text-lg cursor-pointer"
        onClick={() => onSectionChange("nosoos")}
      >
        النصوص
      </button>
      <button
        className="glass rounded-md p-0.5 md:p-1 text-sm md:text-lg cursor-pointer"
        onClick={() => onSectionChange("ta3beer")}
      >
        التعبير
      </button>
      <button
        className="glass rounded-md p-0.5 md:p-1 text-sm md:text-lg cursor-pointer"
        onClick={() => onSectionChange("qessa")}
      >
        القصة
      </button>
      <button
        className="glass rounded-md p-0.5 md:p-1 text-sm md:text-lg cursor-pointer"
        onClick={() => onSectionChange("notq-emlaa")}
      >
        النطق والإملاء
      </button>
    </div>
  );
}
