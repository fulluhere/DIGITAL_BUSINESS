
import './App.css';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import dashboard from './pages/dashboard/dashboard.module.css';
import Layout from './components/Layouts/Layout';
function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout/>}>
            <Route path="dashboard" element={<dashboard/>}>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
