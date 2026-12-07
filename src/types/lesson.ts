export type LessonStatus = "unopened" | "opened" | "finished";

export type LessonProgress = {
  [lessonId: string]: LessonStatus;
};
