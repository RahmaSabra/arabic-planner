export type LessonStatus = "لم يبدأ" | "بدأ" | "انتهى";

export type TaskProgress = {
  watch: LessonStatus;
  practice: LessonStatus;
};

export type LessonProgress = Record<string, TaskProgress>;
