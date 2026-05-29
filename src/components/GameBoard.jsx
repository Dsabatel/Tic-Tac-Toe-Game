const initialGameBoard = [
    [null, null, null],
    [null, null, null],
    [null, null, null],
];
// activePlayerSymbol
export default function GameBoard({  onSelectSquare, turns }) {
    let gameBoard = initialGameBoard;

    // If turns is an empty array,
    // this loop won't execute. 
    for (const turn of turns) {// This is called derived state, we are deriving the game board from the turns, we don't need to store the game board in the state, we can derive it from the turns.
        const { square, player } = turn;
        const { rowIndex, colIndex  } = square;

        gameBoard[rowIndex][colIndex] = player;
    }

    // const [gameBoard, setGameBoard] = useState(initialGameBoard);

    // function handleSelectSquare(rowIndex, colIndex) {
    //     setGameBoard((prevGameBoard) => {
    //         const updatedBoard = [...prevGameBoard.map(innerArray => [...innerArray])];
    //         updatedBoard[rowIndex][colIndex] = activePlayerSymbol;
    //         return updatedBoard;
    //     });

    //     onSelectSquare();
    // }

    return (
        <ol id="game-board">
            {gameBoard.map((row, rowIndex) => <li key={rowIndex}>
                <ol>
                    {row.map((playerSymbol, colIndex) => 
                    <li key={colIndex}>
                        {/*() => handleSelectSquare(rowIndex, colIndex)*/}
                        <button onClick={() => onSelectSquare(rowIndex, colIndex)} disabled={playerSymbol !== null}>
                            {playerSymbol}
                        </button>
                    </li>)}
                </ol>
            </li>)}
        </ol>
    );
}