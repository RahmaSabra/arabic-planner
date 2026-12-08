export type LessonStatus = "بدأ" | "لم يبدأ" | "انتهى";

export type LessonProgress = {
  [lessonId: string]: LessonStatus;
};
