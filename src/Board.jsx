import { useState } from "react";
import Square from "./Square";

export default function Board() {
    const [board, setBoard] = useState(
        [
            null,null,null,
            null,null,null,
            null,null,null
        ]
    );
    const [turn,setTurn] = useState('X');
    const [gameOver,setGameOver] = useState(false);
    const isGameOver = (currentBoard) => {
        if ((currentBoard[0] !== null && currentBoard[0] === currentBoard[4] && currentBoard[0] === currentBoard[8]) || 
            (currentBoard[2] !== null && currentBoard[2] === currentBoard[4] && currentBoard[2] === currentBoard[6])) return true;
        
        for (let i = 0; i < 3; i++) {
            if (currentBoard[i] !== null && currentBoard[i] === currentBoard[i+3] && currentBoard[i] === currentBoard[i+6]) return true;
        }
        for (let i = 0; i < 7; i += 3) {
            if (currentBoard[i] !== null && currentBoard[i] === currentBoard[i+1] && currentBoard[i] === currentBoard[i+2]) return true;
        }
        return false;
    };
    


    const handleClick = (index) => {
        if (gameOver || board[index] !==null) return;
        const nextBoard =[...board];
        nextBoard[index] = turn;
        setBoard(nextBoard);
        
        if(isGameOver(nextBoard)){
            setGameOver(true);
            return;
        }
        setTurn(turn==='X' ? 'O':'X');
        
    }



    return (
        <div className="game">
            <div className="display">
                {gameOver===true? `winner is:${turn}` : `next player is:${turn}` }
            </div>
            <div className="board-wrapper">
                {board.map((content, index) => (
                    <Square 
                        key={index} 
                        content={content} 
                        onClick={() => handleClick(index)} 
                    />
                ))}
            </div>
        </div>
    )
}