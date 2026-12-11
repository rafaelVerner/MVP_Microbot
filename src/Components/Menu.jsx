import "./MenuStyle.css";
import react from "react";
import {ChevronDown} from "lucide-react";

function MenuLateral({cursoAtual, setIdAulaAtual, aulaAtual}){
    const [modulosOpen, setModulosOpen] = react.useState([]);
    const [aulaAberta, setAulaAberta] = react.useState(0);


    return( 
        <div className="menu-lateral">
            <div className="menu-header">
                <h2>{cursoAtual.titulo}</h2>
            </div>
            <div className="menu-modulos">
                {cursoAtual.modulos.map((modulo, index) => (
                  <div key={index} className="modulo-container">
                    <button className="modulo-button" key={index} onClick={() => {
                        if (modulosOpen.includes(index)) {
                            setModulosOpen(modulosOpen.filter(i => i !== index));
                        } else {
                            setModulosOpen([...modulosOpen, index]);
                        };
                        
                      }} style={{ border: modulosOpen.includes(index) ? "2px solid #EEB902 " : "2px solid transparent" }}>
                      <h3>{modulo.titulo}</h3>
                      <ChevronDown className={modulosOpen.includes(index) ? "seta aberta" : "seta"} size={20}/>
                    </button>
                        <ul className="aulas-list">
                            {modulosOpen.includes(index) ? modulo.aulas.map((aula, aulaIndex) => (
                                <li  key={aulaIndex}>
                                    <button className= "aula-item" onClick={() => {
                                        setIdAulaAtual(aula.id);
                                        setAulaAberta(aula.id);
                                    }} style={{ border: aulaAberta === aula.id ? "2px solid #FF0000  ": "2px solid transparent"}}>
                                      {aula.titulo}
                                    </button>
                                </li>
                            )) : null}
                        </ul>
                  </div>  
                )
              )}

            </div>
        </div>
    )
}

export default MenuLateral;