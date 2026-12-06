import LectureItem from "./LectureItem";

const lecture = {
  id: "nahw-01",
  title: "الأسماء الخمسة",
  url: "https://bassthalk.com/userprofile/courses/course/1731/sections/4675/video/909631",
};

export default function LectureList() {
  return (
    <div className="bg-white flex justify-center items-center h-80 w-3xl rounded-3xl">
      <LectureItem lecture={lecture} />
    </div>
  );
}
