function Perfil() {
  const nomeAluno = "Vinícius Faleiro";
  const curso = "Técnico em Informática";
  const matriculaAtiva = true;

  const disciplinas = [
    "Algoritmos",
    "Banco de Dados",
    "Redes",
    "Desenvolvimento Web",
  ];

  return (
    <div>
      {}
      <h1>{nomeAluno}</h1>
      <p>Curso: {curso}</p>

      {}
      <p>
        {matriculaAtiva
          ? "Status: Matrícula Ativa"
          : "Status: Matrícula Trancada"}
      </p>

      {}
      <h3>Disciplinas em Curso:</h3>
      <ul>
        {disciplinas.map((materia, index) => (
          <li key={index}>{materia}</li>
        ))}
      </ul>
    </div>
  );
}

export default Perfil;
