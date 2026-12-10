import Card from './Card';

function CardGrid({ pokemon , onCardClick}) {
  const cards = pokemon.map((pokemon) => {
    return <Card key={pokemon.id} pokemon={pokemon} onCardClick={onCardClick}/>;
    
  });

 return (
    <div className="card-grid">
      {cards}
    </div>

 )
  
}


export default CardGrid;