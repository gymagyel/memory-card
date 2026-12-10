
function Card({ pokemon, onCardClick }) {
  return (
    <div className="card" onClick={() => onCardClick(pokemon.id)}>
      <img src={pokemon.image} alt={pokemon.name} />
      <h3>{pokemon.name}</h3>
    </div>
  );
}

export default Card;
