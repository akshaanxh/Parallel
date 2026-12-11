import React, { useState, useEffect } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';

export const ChessBoardGame = ({ 
    gameState, 
    onMove, 
    mySymbol, 
    isMyTurn, 
    statusMessage, 
    onGameEnd,
    onOfferDraw,
    drawStatusMessage
}) => {
    const [game, setGame] = useState(new Chess());
    const [optionSquares, setOptionSquares] = useState({});
    const [selectedSquare, setSelectedSquare] = useState(null);
    
    // Promotion state
    const [pendingPromotion, setPendingPromotion] = useState(null); // { from, to }
    
    // Timer state
    const [whiteTime, setWhiteTime] = useState(null);
    const [blackTime, setBlackTime] = useState(null);

    // Sync board from incoming gameState
    useEffect(() => {
        const newGame = new Chess();
        if (gameState && gameState.fen && gameState.fen !== 'start') {
            try { newGame.load(gameState.fen); } catch(e) { console.error('FEN load error:', e); }
        }
        setGame(newGame);
        // Clear any selection when board updates from opponent
        setSelectedSquare(null);
        setOptionSquares({});
        setPendingPromotion(null);

        if (gameState) {
            if (gameState.whiteTime !== undefined) setWhiteTime(gameState.whiteTime);
            if (gameState.blackTime !== undefined) setBlackTime(gameState.blackTime);
        }
    }, [gameState]);

    // Timer countdown
    useEffect(() => {
        if (whiteTime === null || blackTime === null) return;
        if (game.isGameOver()) return;

        const interval = setInterval(() => {
            if (game.turn() === 'w') {
                setWhiteTime(prev => {
                    if (prev <= 1) { onGameEnd && onGameEnd(mySymbol === 'X' ? 'my_timeout' : 'opponent_timeout'); return 0; }
                    return prev - 1;
                });
            } else {
                setBlackTime(prev => {
                    if (prev <= 1) { onGameEnd && onGameEnd(mySymbol === 'O' ? 'my_timeout' : 'opponent_timeout'); return 0; }
                    return prev - 1;
                });
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [game.turn(), whiteTime, blackTime, mySymbol, onGameEnd, game]);

    // Detect checkmate/draw
    useEffect(() => {
        if (game.isCheckmate()) {
            const winnerIsWhite = game.turn() === 'b';
            const amIWhite = mySymbol === 'X';
            onGameEnd && onGameEnd(winnerIsWhite === amIWhite ? 'me' : 'opponent');
        } else if (game.isDraw()) {
            onGameEnd && onGameEnd('draw');
        }
    }, [game, mySymbol, onGameEnd]);

    const formatTime = (seconds) => {
        if (seconds === null) return null;
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    // Determine whose turn it is based on the engine, not socket state
    const amIWhite = mySymbol === 'X';
    const myColor = amIWhite ? 'w' : 'b';
    const isMyTurnNow = game.turn() === myColor;

    const showMoveOptions = (square) => {
        const moves = game.moves({ square, verbose: true });
        if (moves.length === 0) {
            setOptionSquares({});
            return false;
        }
        const newSquares = {};
        moves.forEach(move => {
            const targetPiece = game.get(move.to);
            const isCapture = targetPiece !== null || move.flags.includes('e');
            if (isCapture) {
                // Red tint on the entire tile for captures
                newSquares[move.to] = { background: 'rgba(239, 68, 68, 0.45)' };
            } else {
                // Solid black dot for normal moves
                newSquares[move.to] = {
                    background: 'radial-gradient(circle, rgba(0, 0, 0, 0.65) 22%, transparent 23%)',
                    borderRadius: '50%',
                };
            }
        });
        newSquares[square] = { background: 'rgba(255, 255, 0, 0.4)' };
        setOptionSquares(newSquares);
        return true;
    };

    // Execute a move (used for normal moves and after promotion choice)
    const executeMove = (from, to, promotionPiece) => {
        const gameCopy = new Chess(game.fen());
        try {
            const move = gameCopy.move({ from, to, promotion: promotionPiece || undefined });
            if (move) {
                setGame(gameCopy);
                onMove({ fen: gameCopy.fen(), whiteTime, blackTime });
            }
        } catch (e) {
            console.error('Move error:', e);
        }
        setSelectedSquare(null);
        setOptionSquares({});
    };

    // Handle promotion piece choice from dialog
    const handlePromotionChoice = (piece) => {
        if (!pendingPromotion) return;
        executeMove(pendingPromotion.from, pendingPromotion.to, piece);
        setPendingPromotion(null);
    };

    // Click handler — receives { piece, square } from react-chessboard v5
    const handleSquareClick = (clickData) => {
        const square = typeof clickData === 'object' ? clickData.square : clickData;
        if (!square) return;

        if (pendingPromotion) return; // Block clicks while promotion dialog is open
        if (!isMyTurnNow) return;
        
        const clickedPiece = game.get(square);

        // No piece selected yet — try to select one
        if (!selectedSquare) {
            if (clickedPiece && clickedPiece.color === myColor) {
                setSelectedSquare(square);
                showMoveOptions(square);
            }
            return;
        }

        // If clicking another own piece, switch selection
        if (clickedPiece && clickedPiece.color === myColor) {
            setSelectedSquare(square);
            showMoveOptions(square);
            return;
        }

        // Check if this is a promotion move
        const movingPiece = game.get(selectedSquare);
        const isPromotion = movingPiece && movingPiece.type === 'p' && 
            ((myColor === 'w' && square[1] === '8') || (myColor === 'b' && square[1] === '1'));

        if (isPromotion) {
            // Validate move is legal before showing dialog
            const testGame = new Chess(game.fen());
            try {
                const testMove = testGame.move({ from: selectedSquare, to: square, promotion: 'q' });
                if (testMove) {
                    setPendingPromotion({ from: selectedSquare, to: square });
                    return; // Wait for user choice
                }
            } catch(e) {}
            setSelectedSquare(null);
            setOptionSquares({});
            return;
        }

        // Normal move
        executeMove(selectedSquare, square, undefined);
    };

    const isCheck = game.inCheck();
    const isMate = game.isCheckmate();
    const isDraw = game.isDraw();
    const boardOrientation = amIWhite ? 'white' : 'black';
    
    let displayMessage = '';
    if (drawStatusMessage) {
        displayMessage = drawStatusMessage;
    } else if (isMate) {
        displayMessage = game.turn() === myColor ? 'You got Checkmated 😢' : 'You Won by Checkmate! 🎉';
    } else if (isDraw) {
        displayMessage = 'Draw! 🤝';
    } else if (isCheck) {
        displayMessage = game.turn() === myColor ? '🚨 YOU ARE IN CHECK!' : '🚨 OPPONENT IN CHECK!';
    } else {
        displayMessage = isMyTurnNow ? '👇 YOUR TURN' : '⏳ OPPONENT\'S TURN...';
    }

    const oppTime = amIWhite ? formatTime(blackTime) : formatTime(whiteTime);
    const myTime = amIWhite ? formatTime(whiteTime) : formatTime(blackTime);
    const isOppTurn = game.turn() !== myColor;

    const promotionPieces = [
        { piece: 'q', label: '♛', name: 'Queen' },
        { piece: 'r', label: '♜', name: 'Rook' },
        { piece: 'b', label: '♝', name: 'Bishop' },
        { piece: 'n', label: '♞', name: 'Knight' },
    ];

    return (
        <div
            className="flex flex-col flex-1 p-2.5 sm:p-4 items-center justify-center relative h-full overflow-hidden rounded-[14px]"
            style={{ backgroundColor: 'var(--panel)' }}
        >
             {statusMessage && (
                 <div className="absolute inset-0 flex items-center justify-center z-10 f-px text-sm rounded-[14px]" style={{ backgroundColor: 'var(--scrim)', color: 'var(--ink)' }}>
                     {statusMessage}
                 </div>
             )}
             
             {/* PROMOTION DIALOG */}
             {pendingPromotion && (
                  <div className="absolute inset-0 flex items-center justify-center z-30 rounded-[14px]" style={{ backgroundColor: 'var(--scrim)' }}>
                      <div
                          className="rounded-[18px] p-5 text-center"
                          style={{
                              backgroundColor: 'var(--panel)',
                              border: 'var(--b) solid var(--acc-line)',
                              boxShadow: '0 4px 0 0 var(--sh)',
                          }}
                      >
                          <div className="f-px mb-3" style={{ color: 'var(--acc)' }}>PROMOTE PAWN</div>
                          <div className="flex gap-2.5">
                              {promotionPieces.map(({ piece, label, name }) => (
                                  <button
                                      key={piece}
                                      type="button"
                                      onClick={() => handlePromotionChoice(piece)}
                                      className="arc-btn w-14 h-14 text-3xl p-0"
                                      title={name}
                                  >
                                      {label}
                                  </button>
                              ))}
                          </div>
                      </div>
                  </div>
             )}

             <div className="w-full flex justify-between items-center mb-2 max-w-[270px] sm:max-w-[330px]">
                  <h3 className="text-base sm:text-lg font-extrabold m-0" style={{ color: 'var(--ink)' }}>
                      chess
                  </h3>
                  <div
                      className="f-px text-[10px] px-2.5 py-1 rounded-lg"
                      style={
                          isCheck || isMate
                              ? { backgroundColor: 'var(--coral)', color: 'var(--dark)', border: '1.5px solid var(--dark)' }
                              : isMyTurnNow
                              ? { backgroundColor: 'var(--lime)', color: 'var(--dark)', border: '1.5px solid var(--dark)' }
                              : { backgroundColor: 'var(--panel-2)', color: 'var(--dim)', border: '1.5px solid var(--line-2)' }
                      }
                  >
                      {displayMessage}
                  </div>
              </div>
              
              <div className="w-full max-w-[270px] sm:max-w-[330px] flex flex-col gap-1.5 mx-auto">
                   {oppTime && (
                       <div
                           className="self-end f-mono text-xs sm:text-sm font-bold px-2.5 py-1 rounded-lg"
                           style={
                               isOppTurn
                                   ? { backgroundColor: 'var(--sun)', color: 'var(--dark)', border: '1.5px solid var(--dark)' }
                                   : { backgroundColor: 'var(--panel-2)', color: 'var(--dim)', border: '1.5px solid var(--line-2)' }
                           }
                       >
                           {oppTime}
                       </div>
                   )}
                   <div
                       className="rounded-[12px] overflow-hidden"
                       style={{
                           border: 'var(--b) solid var(--acc-line)',
                           boxShadow: '0 4px 0 0 var(--sh)',
                       }}
                   >
                       <Chessboard 
                          options={{
                              position: game.fen(),
                              onSquareClick: handleSquareClick,
                              squareStyles: optionSquares,
                              boardOrientation: boardOrientation,
                              allowDragging: false,
                              darkSquareStyle: { backgroundColor: '#86a915' },
                              lightSquareStyle: { backgroundColor: '#f3eee3' },
                          }}
                       />
                   </div>
                   
                   {/* Bottom Control Bar containing Clocks and Draw Button */}
                   <div className="w-full flex justify-between items-center mt-1.5">
                       {myTime ? (
                           <div
                               className="f-mono text-xs sm:text-sm font-bold px-2.5 py-1 rounded-lg"
                               style={
                                   isMyTurnNow
                                       ? { backgroundColor: 'var(--lime)', color: 'var(--dark)', border: '1.5px solid var(--dark)' }
                                       : { backgroundColor: 'var(--panel-2)', color: 'var(--dim)', border: '1.5px solid var(--line-2)' }
                               }
                           >
                               {myTime}
                           </div>
                       ) : (
                           <div
                               className="f-px text-[10px] px-2 py-1 rounded-lg"
                               style={{ backgroundColor: 'var(--panel-2)', color: 'var(--dim)', border: '1.5px solid var(--line-2)' }}
                           >
                               unlimited
                           </div>
                       )}
                       
                       {onOfferDraw && !game.isGameOver() && (
                           <button 
                               type="button"
                               onClick={onOfferDraw}
                               className="arc-btn px-3 py-1 text-xs"
                           >
                               🤝 offer draw
                           </button>
                       )}
                   </div>
              </div>
        </div>
    );
};

export default ChessBoardGame;
