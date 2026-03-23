import Card from "./components/CardFuncionarios.jsx";

function App() {
    const funcionarios = [
        {
            id: 1,
            nome: "João Silva",
            cargo: "Desenvolvedor Front-end",
            dataAdmissao: "01/05/2020",
            foto: "https://randomuser.me/api/portraits/men/1.jpg"
        },
        {
            id: 2,
            nome: "Maria Oliveira",
            cargo: "Designer Gráfico",
            dataAdmissao: "14/03/2019",
            foto: "https://randomuser.me/api/portraits/women/2.jpg"
        },
        {
            id: 3,
            nome: "Carlos Santos",
            cargo: "Gerente de Projetos",
            dataAdmissao: "10/07/2018",
            foto: "https://randomuser.me/api/portraits/men/3.jpg"
        }
    ];

    return (
        <> 
            <h1>Lista de Funcionários</h1>

            {funcionarios.map(funcionario => (
                <Card 
                    key={funcionario.id}
                    image={funcionario.foto}
                    nome={funcionario.nome}
                    tipo={funcionario.cargo}
                />
            ))}
        </>
    );
}

export default App;