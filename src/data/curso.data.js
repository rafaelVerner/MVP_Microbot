
const cursos = [
    {   id: 1,
        titulo: "Curso de Arduino",
        kit: "Arduino",
        modulos: [
            {   
                id: 1,
                titulo: "Introdução à Robótica",
                aulas:[
                    {id: 1, titulo: "O que é Robótica?", link: "skKOANQ8B4Q"},
                    {id: 2, titulo: "Componentes Eletrônicos", link: "sv9dDtYnE1g"},
                ]
                
            },
            {
                id: 2,
                titulo: "Sensores e Atuadores",
                aulas:[
                    {id: 3, titulo: "Sensores", link: "vEdYjAbzrAE"},
                    {id: 4, titulo: "Atuadores", link: "_HdCp7Qqb9s"},
                ]
            },
            {
                id: 3,
                titulo: "Projetos Práticos",
                aulas:[
                    {id: 5, titulo: "Projeto 1: Robô Seguidor de Linha", link: "fN8_KqWGTA4"},
                    {id: 6,titulo: "Projeto 2: Sensor de Distância", link: "9Wv2p0D06gU"},
                ]
            }

        ]
        
    },
{
    id: 2,
    titulo: "Curso de Micro:bit",
    kit: "MicroBit",
    modulos: [
        {
            id: 4,
            titulo: "Introdução ao Micro:bit",
            aulas: [
                { id: 7, titulo: "Conhecendo a Placa Micro:bit", link: "" },
                { id: 8, titulo: "Componentes e Sensores Integrados", link: "" }
            ]
        },
        {
            id: 5,
            titulo: "Programação com Micro:bit",
            aulas: [
                { id: 9, titulo: "Introdução ao MakeCode", link: "" },
                { id: 10, titulo: "Entradas e Saídas", link: "" }
            ]
        },
        {
            id: 6,
            titulo: "Projetos Práticos",
            aulas: [
                { id: 11, titulo: "Projeto 1: Jogo de Reação", link: "" },
                { id: 12, titulo: "Projeto 2: Alarme Inteligente", link: "" }
            ]
        }
    ]
},
{
    id: 3,
    titulo: "Curso de LEGO Education",
    kit: "LegoEdu",
    modulos: [
        {
            id: 7,
            titulo: "Introdução à Robótica com LEGO",
            aulas: [
                { id: 13, titulo: "Conhecendo o Kit LEGO Education", link: "" },
                { id: 14, titulo: "Estrutura e Montagem de Robôs", link: "" }
            ]
        },
        {
            id: 8,
            titulo: "Programação e Automação",
            aulas: [
                { id: 15, titulo: "Introdução à Programação LEGO", link: "" },
                { id: 16, titulo: "Sensores e Motores", link: "" }
            ]
        },
        {
            id: 9,
            titulo: "Projetos Práticos",
            aulas: [
                { id: 17, titulo: "Projeto 1: Robô Automatizado", link: "" },
                { id: 18, titulo: "Projeto 2: Sistema de Transporte", link: "" }
            ]
        }
    ]
},
{
    id: 4,
    titulo: "Curso de Robótica sem Kit",
    kit: "Sem Kit",
    modulos: [
        {
            id: 10,
            titulo: "Fundamentos da Robótica",
            aulas: [
                { id: 19, titulo: "O que é Robótica?", link: "" },
                { id: 20, titulo: "Lógica e Pensamento Computacional", link: "" }
            ]
        },
        {
            id: 11,
            titulo: "Programação e Simulação",
            aulas: [
                { id: 21, titulo: "Introdução à Programação em Blocos", link: "" },
                { id: 22, titulo: "Simulação de Circuitos Eletrônicos", link: "" }
            ]
        },
        {
            id: 12,
            titulo: "Projetos Práticos",
            aulas: [
                { id: 23, titulo: "Projeto 1: Semáforo Virtual", link: "" },
                { id: 24, titulo: "Projeto 2: Robô Virtual", link: "" }
            ]
        }
    ]
}

]


export default cursos;