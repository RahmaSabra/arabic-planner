import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Timer from "./pages/Timer";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Timer" element={<Timer />} />
    </Routes>
  );
}
