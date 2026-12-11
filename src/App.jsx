import {useState} from "react";
import FormPage from './Pages/Form/FormPage.jsx';
import AulasPage from './Pages/Aulas/AulasPage.jsx';
import './App.css'
import { BrowserRouter, Routes, Route} from "react-router-dom";
import CursoData from "./data/curso.data.js";

function App() {
  const [cursoSelected, setCursoSelected] = useState({});
  return(
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<FormPage setCursoSelected={setCursoSelected} />} />
          <Route path="/aulas" element={<AulasPage cursoSelected={cursoSelected} cursoData={CursoData} />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App
