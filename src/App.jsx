
import { useState } from 'react';
import Header from './components/Header';
import Scoreboard from './components/Scoreboard';
import CardGrid from './components/CardGrid';
import pikachuImage from './assets/pokemon/pikachu.png';
import bulbasaurImage from './assets/pokemon/bulbasaur.png';
import charmanderImage from './assets/pokemon/charmander.png';
import eeveeImage from './assets/pokemon/eevee.png';
import gengarImage from './assets/pokemon/gengar.png';
import jigglypuffImage from './assets/pokemon/jigglypuff.png';
import lucarioImage from './assets/pokemon/lucario.png';
import meowthImage from './assets/pokemon/meowth.png';
import mewImage from './assets/pokemon/mew.png';
import psyduckImage from './assets/pokemon/psyduck.png';
import snorlaxImage from './assets/pokemon/snorlax.png';
import squirtleImage from './assets/pokemon/squirtle.png';

const pokemon = [
  {
    id: 1,
    name: "Pikachu",
    image: pikachuImage,
  },
  {
    id: 2,
    name: "Bulbasaur",
    image: bulbasaurImage,
  },
  {
    id: 3,
    name: "Charmander",
    image: charmanderImage,
  },
  {
    id: 4,
    name: "Eevee",
    image: eeveeImage,
  },
  {
    id: 5,
    name: "Gengar",
    image: gengarImage,
  },{
    id: 6,
    name: "Jigglypuff",
    image: jigglypuffImage,
  },{
    id: 7,
    name: "Lucario",
    image: lucarioImage,
  },{
    id: 8,
    name: "Meowth",
    image: meowthImage,
  },{
    id: 9,
    name: "Mew",
    image: mewImage,
  },{
    id: 10,
    name: "Psyduck",
    image: psyduckImage,
  },
  {
    id: 11,
    name: "Snorlax",
    image: snorlaxImage,
  },
  {
    id: 12,
    name: "Squirtle",
    image: squirtleImage,
  },

];
function App() {
const [gameOver, setGameOver] = useState(false);
const [score, setScore] = useState(0);
const [bestScore, setBestScore] = useState(0);
const [clickedCards, setClickedCards] = useState([]);
const [shuffledPokemon, setShuffledPokemon] = useState(pokemon);

function handleClick(id) {
  if (gameOver) return;
    if (clickedCards.includes(id)) {
    setGameOver(true);
  } else {
    setClickedCards([...clickedCards, id]);
    setScore(score + 1);
    if (score + 1 > bestScore) {
  setBestScore(score + 1);
}
  }

  
    shuffleCards();
}

  function restartGame() {
  setScore(0);
  setClickedCards([]);
  setGameOver(false);
}
function shuffleCards() {
  const shuffled = [...shuffledPokemon];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    const temp = shuffled[i];
    shuffled[i] = shuffled[randomIndex];
    shuffled[randomIndex] = temp;
  }

  setShuffledPokemon(shuffled);
}
  return (
    <>
      <Header />
     
      <Scoreboard score={score} bestScore={bestScore} />
      
{gameOver && (
  <div className="game-over">
    <h2>Game Over!</h2>
    <p>Well played! Try again to beat your best score.</p>
    <button onClick={restartGame}>Play Again</button>
  </div>
)}  

 <CardGrid pokemon={shuffledPokemon} onCardClick={handleClick}/>
    </>
  );
}

export default App;
