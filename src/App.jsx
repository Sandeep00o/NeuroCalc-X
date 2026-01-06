import { Routes, Route } from "react-router-dom";
import Landing from "./Landing";
import Calculator from "./Calculator";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/app" element={<Calculator />} />
    </Routes>
  );
}
