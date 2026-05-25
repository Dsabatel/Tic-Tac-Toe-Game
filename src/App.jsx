import Player from './components/Player.jsx';

function App() {


  return (
    <main>
      <div id="game-container">
        <ol id="players">
          {/*This are isoleted instances, if you press the button in one of them,
           it will edit that player's name*/}
          <Player initialName="Player 1" symbol="X" />
          <Player initialName="Player 2" symbol="O" />
        </ol>
        GAME BOARD
      </div>
      LOG
    </main>
  )
}

export default App
