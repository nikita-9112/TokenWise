
import { BrowserRouter, Routes, Route } from "react-router-dom";
import WorkloadPage from "./pages/WorkloadPage";

function App() {
  return (
    // <BrowserRouter>
    //   <Routes>
    //     <Route path="/" element={<WorkloadPage />} />
    //   </Routes>
    // </BrowserRouter>
  
    // <div>
    //   <WorkloadPage />
    // </div>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WorkloadPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
