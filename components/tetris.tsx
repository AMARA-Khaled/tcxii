"use client"

import { useState, useEffect, useCallback, useRef } from "react"

const BOARD_WIDTH = 10
const BOARD_HEIGHT = 20
const INITIAL_SPEED = 500

type TetrominoType = "I" | "O" | "T" | "S" | "Z" | "J" | "L"

const TETROMINOES: Record<TetrominoType, { shape: number[][]; color: string }> = {
    I: {
        shape: [[1, 1, 1, 1]],
        color: "bg-cyan-400",
    },
    O: {
        shape: [
            [1, 1],
            [1, 1],
        ],
        color: "bg-yellow-400",
    },
    T: {
        shape: [
            [0, 1, 0],
            [1, 1, 1],
        ],
        color: "bg-purple-500",
    },
    S: {
        shape: [
            [0, 1, 1],
            [1, 1, 0],
        ],
        color: "bg-green-500",
    },
    Z: {
        shape: [
            [1, 1, 0],
            [0, 1, 1],
        ],
        color: "bg-red-500",
    },
    J: {
        shape: [
            [1, 0, 0],
            [1, 1, 1],
        ],
        color: "bg-blue-500",
    },
    L: {
        shape: [
            [0, 0, 1],
            [1, 1, 1],
        ],
        color: "bg-orange-500",
    },
}

type Piece = {
    type: TetrominoType
    shape: number[][]
    x: number
    y: number
    color: string
}

type Cell = { filled: boolean; color: string } | null

export default function Tetris() {
    const [board, setBoard] = useState<Cell[][]>(() =>
        Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(null))
    )
    const [currentPiece, setCurrentPiece] = useState<Piece | null>(null)
    const [isPlaying, setIsPlaying] = useState(false)
    const [isGameOver, setIsGameOver] = useState(false)
    const [score, setScore] = useState(0)
    const gameLoopRef = useRef<NodeJS.Timeout | null>(null)
    const touchStartRef = useRef<{ x: number; y: number } | null>(null)

    const getRandomPiece = useCallback((): Piece => {
        const types: TetrominoType[] = ["I", "O", "T", "S", "Z", "J", "L"]
        const type = types[Math.floor(Math.random() * types.length)]
        const tetromino = TETROMINOES[type]
        return {
            type,
            shape: tetromino.shape,
            x: Math.floor((BOARD_WIDTH - tetromino.shape[0].length) / 2),
            y: 0,
            color: tetromino.color,
        }
    }, [])

    const checkCollision = useCallback(
        (piece: Piece, boardState: Cell[][], offsetX = 0, offsetY = 0): boolean => {
            for (let y = 0; y < piece.shape.length; y++) {
                for (let x = 0; x < piece.shape[y].length; x++) {
                    if (piece.shape[y][x]) {
                        const newX = piece.x + x + offsetX
                        const newY = piece.y + y + offsetY
                        if (
                            newX < 0 ||
                            newX >= BOARD_WIDTH ||
                            newY >= BOARD_HEIGHT ||
                            (newY >= 0 && boardState[newY][newX])
                        ) {
                            return true
                        }
                    }
                }
            }
            return false
        },
        []
    )

    const rotatePiece = useCallback((piece: Piece): number[][] => {
        const rotated: number[][] = []
        for (let x = 0; x < piece.shape[0].length; x++) {
            rotated.push([])
            for (let y = piece.shape.length - 1; y >= 0; y--) {
                rotated[x].push(piece.shape[y][x])
            }
        }
        return rotated
    }, [])

    const mergePieceToBoard = useCallback((piece: Piece, boardState: Cell[][]): Cell[][] => {
        const newBoard = boardState.map((row) => [...row])
        for (let y = 0; y < piece.shape.length; y++) {
            for (let x = 0; x < piece.shape[y].length; x++) {
                if (piece.shape[y][x] && piece.y + y >= 0) {
                    newBoard[piece.y + y][piece.x + x] = {
                        filled: true,
                        color: piece.color,
                    }
                }
            }
        }
        return newBoard
    }, [])

    const clearLines = useCallback((boardState: Cell[][]): { newBoard: Cell[][]; linesCleared: number } => {
        const newBoard = boardState.filter((row) => row.some((cell) => !cell))
        const linesCleared = BOARD_HEIGHT - newBoard.length
        while (newBoard.length < BOARD_HEIGHT) {
            newBoard.unshift(Array(BOARD_WIDTH).fill(null))
        }
        return { newBoard, linesCleared }
    }, [])

    const resetGame = useCallback(() => {
        setBoard(Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(null)))
        setCurrentPiece(getRandomPiece())
        setScore(0)
        setIsGameOver(false)
        setIsPlaying(true)
    }, [getRandomPiece])

    const moveDown = useCallback(() => {
        if (!currentPiece || isGameOver) return

        if (checkCollision(currentPiece, board, 0, 1)) {
            if (currentPiece.y <= 0) {
                setIsGameOver(true)
                setIsPlaying(false)
                return
            }

            const newBoard = mergePieceToBoard(currentPiece, board)
            const { newBoard: clearedBoard, linesCleared } = clearLines(newBoard)
            
            setBoard(clearedBoard)
            setScore((prev) => prev + linesCleared * 100 + 10)
            
            const newPiece = getRandomPiece()
            if (checkCollision(newPiece, clearedBoard)) {
                setIsGameOver(true)
                setIsPlaying(false)
            } else {
                setCurrentPiece(newPiece)
            }
        } else {
            setCurrentPiece((prev) => prev ? { ...prev, y: prev.y + 1 } : null)
        }
    }, [currentPiece, board, isGameOver, checkCollision, mergePieceToBoard, clearLines, getRandomPiece])

    const moveLeft = useCallback(() => {
        if (!currentPiece || isGameOver) return
        if (!checkCollision(currentPiece, board, -1, 0)) {
            setCurrentPiece((prev) => prev ? { ...prev, x: prev.x - 1 } : null)
        }
    }, [currentPiece, board, isGameOver, checkCollision])

    const moveRight = useCallback(() => {
        if (!currentPiece || isGameOver) return
        if (!checkCollision(currentPiece, board, 1, 0)) {
            setCurrentPiece((prev) => prev ? { ...prev, x: prev.x + 1 } : null)
        }
    }, [currentPiece, board, isGameOver, checkCollision])

    const rotate = useCallback(() => {
        if (!currentPiece || isGameOver) return
        const rotatedShape = rotatePiece(currentPiece)
        const rotatedPiece = { ...currentPiece, shape: rotatedShape }
        if (!checkCollision(rotatedPiece, board)) {
            setCurrentPiece(rotatedPiece)
        }
    }, [currentPiece, board, isGameOver, rotatePiece, checkCollision])

    // Game loop
    useEffect(() => {
        if (isPlaying && !isGameOver) {
            gameLoopRef.current = setInterval(moveDown, INITIAL_SPEED)
        }
        return () => {
            if (gameLoopRef.current) {
                clearInterval(gameLoopRef.current)
            }
        }
    }, [isPlaying, isGameOver, moveDown])

    // Keyboard controls
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === " " || e.code === "Space") {
                e.preventDefault()
                if (gameLoopRef.current) {
                    clearInterval(gameLoopRef.current)
                }
                resetGame()
                return
            }

            if (!isPlaying || isGameOver) return

            if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
                e.preventDefault()
            }

            switch (e.key) {
                case "ArrowLeft":
                    moveLeft()
                    break
                case "ArrowRight":
                    moveRight()
                    break
                case "ArrowDown":
                    moveDown()
                    break
                case "ArrowUp":
                    rotate()
                    break
            }
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [isPlaying, isGameOver, resetGame, moveLeft, moveRight, moveDown, rotate])

    // Global touch event handling
    useEffect(() => {
        if (!isPlaying) return

        const preventScroll = (e: TouchEvent) => {
            e.preventDefault()
        }

        document.addEventListener("touchstart", preventScroll, { passive: false })
        document.addEventListener("touchmove", preventScroll, { passive: false })
        document.addEventListener("touchend", preventScroll, { passive: false })

        return () => {
            document.removeEventListener("touchstart", preventScroll)
            document.removeEventListener("touchmove", preventScroll)
            document.removeEventListener("touchend", preventScroll)
        }
    }, [isPlaying])

    // Global swipe detection
    useEffect(() => {
        if (!isPlaying || isGameOver) return

        const handleGlobalTouchStart = (e: TouchEvent) => {
            touchStartRef.current = {
                x: e.touches[0].clientX,
                y: e.touches[0].clientY,
            }
        }

        const handleGlobalTouchEnd = (e: TouchEvent) => {
            if (!touchStartRef.current) return

            const touchEnd = {
                x: e.changedTouches[0].clientX,
                y: e.changedTouches[0].clientY,
            }

            const deltaX = touchEnd.x - touchStartRef.current.x
            const deltaY = touchEnd.y - touchStartRef.current.y

            const minSwipeDistance = 30

            if (Math.abs(deltaX) > Math.abs(deltaY)) {
                if (Math.abs(deltaX) > minSwipeDistance) {
                    if (deltaX > 0) {
                        moveRight()
                    } else {
                        moveLeft()
                    }
                }
            } else {
                if (Math.abs(deltaY) > minSwipeDistance) {
                    if (deltaY > 0) {
                        moveDown()
                    } else {
                        rotate()
                    }
                }
            }

            touchStartRef.current = null
        }

        document.addEventListener("touchstart", handleGlobalTouchStart)
        document.addEventListener("touchend", handleGlobalTouchEnd)

        return () => {
            document.removeEventListener("touchstart", handleGlobalTouchStart)
            document.removeEventListener("touchend", handleGlobalTouchEnd)
        }
    }, [isPlaying, isGameOver, moveLeft, moveRight, moveDown, rotate])

    // Local touch handlers
    const handleTouchStart = (e: React.TouchEvent) => {
        e.preventDefault()
        e.stopPropagation()
        touchStartRef.current = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY,
        }
    }

    const handleTouchMove = (e: React.TouchEvent) => {
        e.preventDefault()
        e.stopPropagation()
    }

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (!touchStartRef.current) return

        e.preventDefault()
        e.stopPropagation()

        if (!isPlaying || isGameOver) {
            if (gameLoopRef.current) {
                clearInterval(gameLoopRef.current)
            }
            resetGame()
            touchStartRef.current = null
            return
        }

        const touchEnd = {
            x: e.changedTouches[0].clientX,
            y: e.changedTouches[0].clientY,
        }

        const deltaX = touchEnd.x - touchStartRef.current.x
        const deltaY = touchEnd.y - touchStartRef.current.y

        const minSwipeDistance = 30

        if (Math.abs(deltaX) > Math.abs(deltaY)) {
            if (Math.abs(deltaX) > minSwipeDistance) {
                if (deltaX > 0) {
                    moveRight()
                } else {
                    moveLeft()
                }
            }
        } else {
            if (Math.abs(deltaY) > minSwipeDistance) {
                if (deltaY > 0) {
                    moveDown()
                } else {
                    rotate()
                }
            }
        }

        touchStartRef.current = null
    }

    // Render the board with current piece
    const renderBoard = () => {
        const displayBoard = board.map((row) => [...row])
        
        if (currentPiece) {
            for (let y = 0; y < currentPiece.shape.length; y++) {
                for (let x = 0; x < currentPiece.shape[y].length; x++) {
                    if (currentPiece.shape[y][x] && currentPiece.y + y >= 0) {
                        displayBoard[currentPiece.y + y][currentPiece.x + x] = {
                            filled: true,
                            color: currentPiece.color,
                        }
                    }
                }
            }
        }

        return displayBoard
    }

    const displayBoard = renderBoard()

    return (
        <div className="flex flex-col items-center justify-center w-full h-full">
            <div
                className="relative w-full h-full bg-gray-900 touch-none flex items-center justify-center crt-screen overflow-hidden"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                {/* Scanlines overlay */}
                <div className="absolute inset-0 scanlines opacity-30 pointer-events-none z-20" />
                {/* Static noise overlay */}
                <div className="absolute inset-0 tv-static pointer-events-none z-20" />
                {/* Screen flicker */}
                <div className="absolute inset-0 tv-flicker pointer-events-none z-20" />

                {/* Game Over Screen */}
                {isGameOver && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900 z-10 h-sync">
                        <span className="text-red-500 text-lg md:text-2xl font-bold mb-2 crt-text">GAME OVER</span>
                        <span className="text-white text-sm md:text-base crt-text">Score: {score}</span>
                        <span className="text-gray-400 text-xs mt-2 crt-text">Press Space or Tap to Restart</span>
                    </div>
                )}

                {/* Start overlay */}
                {!isPlaying && !isGameOver && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900 z-10 h-sync">
                        <span className="text-[#F95356] text-sm md:text-lg font-bold crt-text">TETRIS</span>
                        <span className="text-gray-400 text-xs mt-1 crt-text">Press Space or Tap to Play</span>
                    </div>
                )}

                {/* Game Area */}
                {(isPlaying || isGameOver) && !isGameOver && (
                    <div className="relative w-full h-full h-sync flex flex-col items-center justify-center">
                        {/* Score display */}
                        <div className="absolute top-1 left-1 text-xs text-white z-10 crt-text">Score: {score}</div>
                        
                        {/* Tetris Board */}
                        <div 
                            className="grid gap-[1px] bg-gray-800"
                            style={{
                                gridTemplateColumns: `repeat(${BOARD_WIDTH}, 1fr)`,
                                width: '50%',
                                aspectRatio: `${BOARD_WIDTH} / ${BOARD_HEIGHT}`,
                                maxHeight: '90%',
                            }}
                        >
                            {displayBoard.flat().map((cell, index) => (
                                <div
                                    key={index}
                                    className={`${cell?.filled ? cell.color : "bg-gray-900"} rounded-sm`}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}