const ListGroup = () => {
  let cidades = [
    "São Paulo",
    "Rio de Janeiro",
    "Belo Horizonte",
    "Salvador",
    "Fortaleza",
  ];

  cidades = [];

  return (
    <>
      <h1>Cidades</h1>
      {cidades.length === 0 && <p>Nenhuma cidade encontrada</p>}
      <ul className="list-group">
        {cidades.map((cidade) => (
          <li key={cidade} className="list-group-item">
            {cidade}
          </li>
        ))}
      </ul>
    </>
  );
};

export default ListGroup;
