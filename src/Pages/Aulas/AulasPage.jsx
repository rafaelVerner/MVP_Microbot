import {useNavigate} from "react-router-dom";
import react from "react";
import "./AulasPage.css";
import MenuLateral from "../../Components/Menu.jsx";

function AulasPage({ cursoSelected, cursoData }) {
    const navigate = useNavigate();

    const cursoAtual = cursoData.find(
        curso => curso.kit === cursoSelected.kit
    );

    const [idAulaAtual, setIdAulaAtual] = react.useState(1);

    // Reúne todas as aulas em uma única lista
    const todasAulas = cursoAtual.modulos.flatMap(
        modulo => modulo.aulas
    );

    // Encontra a aula selecionada e sua posição
    const indiceAtual = todasAulas.findIndex(
        aula => aula.id === idAulaAtual
    );

    const aulaAtual = todasAulas[indiceAtual];
    const videoId = aulaAtual?.link;

    // Navegação entre aulas
    function proximaAula() {
        if (indiceAtual < todasAulas.length - 1) {
            setIdAulaAtual(todasAulas[indiceAtual + 1].id);
        }
    }

    function aulaAnterior() {
        if (indiceAtual > 0) {
            setIdAulaAtual(todasAulas[indiceAtual - 1].id);
        }
    }

    return (
        <div className="aulas-page">

            <MenuLateral
                cursoAtual={cursoAtual}
                setIdAulaAtual={setIdAulaAtual}
                aulaAtual={aulaAtual}
            />

            <div className="aula-container">

                <nav>
                    <div className="logo-container" onClick={()=> navigate("/")}>
                        <img
                            src="/src/Assets/Logos/MicrobotLogo.png"
                            alt="Logo"
                        />
                    </div>
                </nav>

                <div className="aula-conteudo">

                    <h2>{aulaAtual?.titulo}</h2>

                    <div className="video-container">
                        {videoId ? (
                            <iframe
                                src={`https://www.youtube.com/embed/${videoId}`}
                                title={aulaAtual.titulo}
                                allowFullScreen
                            />
                        ) : (
                            <div className="video-indisponivel">
                                Aula não disponível
                            </div>
                        )}
                    </div>

                    <div className="aula-navegacao">

                        <button
                            onClick={aulaAnterior}
                            disabled={indiceAtual <= 0}
                        >
                            Aula anterior
                        </button>

                        <button
                            onClick={proximaAula}
                            disabled={indiceAtual >= todasAulas.length - 1}
                        >
                            Próxima aula
                        </button>

                    </div>

                </div>
            </div>
        </div>
    );
}

export default AulasPage;
