import { BrowserRouter, Routes, Route } from "react-router-dom";
import WorkloadPage from "./pages/WorkloadPage";
import ResultsPage from "./pages/ResultsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WorkloadPage />} />
        <Route path="/reports/:publicId" element={<ResultsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;