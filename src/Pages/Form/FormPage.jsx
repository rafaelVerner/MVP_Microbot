import react from 'react';
import './FormPage.css';
import kitsData from "../../data/kits.data.js";
import {useNavigate} from "react-router-dom";


function FormPage({ setCursoSelected }) {
    const [escola, setEscola] = new react.useState("");
    const [kitSelected, setKitSelected] = new react.useState("Sem Kit");
    const [cargaHoraria, setCargaHoraria] = new react.useState("");
    const [nivel, setNivel] = new react.useState("iniciante");

    const navigate = useNavigate();

    const border = {border: "3px solid transparent", borderRadius: "10px" , background:"linear-gradient(#fff, #fff) padding-box, linear-gradient(135deg, #F45D01, #EEB902) border-box"};

    return (
        <div className="form-page">
            <div className="overlay"></div>
            <div className="form-header">
                <h1>Formulário de material</h1>
            </div>
            <div className="form-container">
                    <div className="form-inputs">
                        <h3>Tipo de escola: </h3>
                        <button type="button" onClick={()=>{setEscola("Publica")}} style={escola === "Publica" ? border: {}}  >Pública</button>
                        <button type="button" onClick={() => {setEscola("Particular")}} style={escola === "Particular" ? border: {}}>Particular</button>
                    </div>
                    <div className='form-inputs'>
                        <h3>Escolha o kit que será trabalhado:</h3>
                    </div>
                    <div className='form-inputs'> 
                        {kitsData.map((kit, index) =>{
                                return(
                                    <div className='kit-button' key={index} onClick={()=>{setKitSelected(kit.Nome)}} style={kit.Nome === kitSelected ? border: {}}>
                                        <img src={kit.Img} alt={kit.Nome} />
                                    </div>
                                );  
                            })
                        }
                    </div>
                    
                    <div className='form-inputs'>
                        <h3>Carga horária:</h3>
                    </div>
                    <div className='form-inputs horario'>
                        <button type="button" onClick={()=>{setCargaHoraria("1h")}} style={cargaHoraria === "1h" ? border : {}}>1h</button>
                        <button type="button" onClick={()=>{setCargaHoraria("1h30")}} style={cargaHoraria === "1h30" ? border : {}}>1h30</button>
                        <button type="button" onClick={()=>{setCargaHoraria("1h50")}} style={cargaHoraria === "1h50" ? border : {}}>1h50</button>
                        <button type="button" onClick={()=>{setCargaHoraria("2h")}} style={cargaHoraria === "2h" ? border : {}}>2h</button>
                    </div> 
                    <div className='form-inputs'>
                        <h3>Nível de experiência: </h3>
                        <select name="nivel" id="nivel" required="true">
                            <option value="iniciante">Iniciante</option>
                            <option value="intermediário">Intermediário</option>
                            <option value="avançado">Avançado</option>
                        </select>
                    </div> 
                    <div className='form-inputs submit'>
                        <button type="button" onClick={()=>{
                            setCursoSelected({
                                escola: escola,
                                kit: kitSelected,   
                                cargaHoraria: cargaHoraria,
                                nivel: nivel
                            });
                            navigate("/aulas")
                        }}>Enviar</button>
                    </div>      
                </div>
        </div>
    )
}

export default FormPage;