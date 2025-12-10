


"use client"

import { useState, useEffect, useCallback, useRef } from "react"

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT"
type Position = { x: number; y: number }

const GRID_SIZE = 15
const INITIAL_SPEED = 150

export default function Snake() {
    const [snake, setSnake] = useState<Position[]>([{ x: 7, y: 7 }])
    const [food, setFood] = useState<Position>({ x: 10, y: 10 })
    const [direction, setDirection] = useState<Direction>("RIGHT")
    const [isPlaying, setIsPlaying] = useState(false)
    const [isGameOver, setIsGameOver] = useState(false)
    const [score, setScore] = useState(0)
    const gameLoopRef = useRef<NodeJS.Timeout | null>(null)
    const directionRef = useRef<Direction>("RIGHT")
    const touchStartRef = useRef<{ x: number; y: number } | null>(null)

    const generateFood = useCallback((): Position => {
        let newFood: Position
        do {
            newFood = {
                x: Math.floor(Math.random() * GRID_SIZE),
                y: Math.floor(Math.random() * GRID_SIZE),
            }
        } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y))
        return newFood
    }, [snake])

    const resetGame = useCallback(() => {
        setSnake([{ x: 7, y: 7 }])
        setFood({ x: 10, y: 10 })
        setDirection("RIGHT")
        directionRef.current = "RIGHT"
        setScore(0)
        setIsGameOver(false)
        setIsPlaying(true)
    }, [])

    const checkCollision = useCallback((head: Position, snakeBody: Position[]): boolean => {
        // Wall collision
        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
            return true
        }
        // Self collision (exclude the head)
        for (let i = 1; i < snakeBody.length; i++) {
            if (head.x === snakeBody[i].x && head.y === snakeBody[i].y) {
                return true
            }
        }
        return false
    }, [])

    const moveSnake = useCallback(() => {
        setSnake(prevSnake => {
            const head = { ...prevSnake[0] }
            const currentDirection = directionRef.current

            switch (currentDirection) {
                case "UP":
                    head.y -= 1
                    break
                case "DOWN":
                    head.y += 1
                    break
                case "LEFT":
                    head.x -= 1
                    break
                case "RIGHT":
                    head.x += 1
                    break
            }

            if (checkCollision(head, prevSnake)) {
                setIsGameOver(true)
                setIsPlaying(false)
                return prevSnake
            }

            const newSnake = [head, ...prevSnake]

            // Check if food is eaten
            if (head.x === food.x && head.y === food.y) {
                setScore(prev => prev + 10)
                setFood(generateFood())
            } else {
                newSnake.pop()
            }

            return newSnake
        })
    }, [food, checkCollision, generateFood])

    // Game loop
    useEffect(() => {
        if (isPlaying && !isGameOver) {
            gameLoopRef.current = setInterval(moveSnake, INITIAL_SPEED)
        }
        return () => {
            if (gameLoopRef.current) {
                clearInterval(gameLoopRef.current)
            }
        }
    }, [isPlaying, isGameOver, moveSnake])

    // Keyboard controls
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Space to start/reset game
            if (e.key === " " || e.code === "Space") {
                e.preventDefault()
                if (gameLoopRef.current) {
                    clearInterval(gameLoopRef.current)
                }
                resetGame()
                return
            }

            if (!isPlaying) return

            // Prevent page scrolling when arrow keys are pressed during gameplay
            if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
                e.preventDefault()
            }

            switch (e.key) {
                case "ArrowUp":
                    if (directionRef.current !== "DOWN") {
                        directionRef.current = "UP"
                        setDirection("UP")
                    }
                    break
                case "ArrowDown":
                    if (directionRef.current !== "UP") {
                        directionRef.current = "DOWN"
                        setDirection("DOWN")
                    }
                    break
                case "ArrowLeft":
                    if (directionRef.current !== "RIGHT") {
                        directionRef.current = "LEFT"
                        setDirection("LEFT")
                    }
                    break
                case "ArrowRight":
                    if (directionRef.current !== "LEFT") {
                        directionRef.current = "RIGHT"
                        setDirection("RIGHT")
                    }
                    break
            }
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [isPlaying, resetGame])

    // Global touch event handling to prevent page scroll while playing
    useEffect(() => {
        if (!isPlaying) return

        const preventScroll = (e: TouchEvent) => {
            e.preventDefault()
        }

        // Add passive: false to allow preventDefault
        document.addEventListener("touchstart", preventScroll, { passive: false })
        document.addEventListener("touchmove", preventScroll, { passive: false })
        document.addEventListener("touchend", preventScroll, { passive: false })

        return () => {
            document.removeEventListener("touchstart", preventScroll)
            document.removeEventListener("touchmove", preventScroll)
            document.removeEventListener("touchend", preventScroll)
        }
    }, [isPlaying])

    // Global swipe detection for mobile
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
                // Horizontal swipe
                if (Math.abs(deltaX) > minSwipeDistance) {
                    if (deltaX > 0 && directionRef.current !== "LEFT") {
                        directionRef.current = "RIGHT"
                        setDirection("RIGHT")
                    } else if (deltaX < 0 && directionRef.current !== "RIGHT") {
                        directionRef.current = "LEFT"
                        setDirection("LEFT")
                    }
                }
            } else {
                // Vertical swipe
                if (Math.abs(deltaY) > minSwipeDistance) {
                    if (deltaY > 0 && directionRef.current !== "UP") {
                        directionRef.current = "DOWN"
                        setDirection("DOWN")
                    } else if (deltaY < 0 && directionRef.current !== "DOWN") {
                        directionRef.current = "UP"
                        setDirection("UP")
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
    }, [isPlaying, isGameOver])

    // Touch/Swipe controls for game area (start/reset and swipe during gameplay)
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

        // If not playing or game over, start/reset game on tap
        if (!isPlaying || isGameOver) {
            if (gameLoopRef.current) {
                clearInterval(gameLoopRef.current)
            }
            resetGame()
            touchStartRef.current = null
            return
        }

        // Handle swipe during gameplay
        const touchEnd = {
            x: e.changedTouches[0].clientX,
            y: e.changedTouches[0].clientY,
        }

        const deltaX = touchEnd.x - touchStartRef.current.x
        const deltaY = touchEnd.y - touchStartRef.current.y

        const minSwipeDistance = 30

        if (Math.abs(deltaX) > Math.abs(deltaY)) {
            // Horizontal swipe
            if (Math.abs(deltaX) > minSwipeDistance) {
                if (deltaX > 0 && directionRef.current !== "LEFT") {
                    directionRef.current = "RIGHT"
                    setDirection("RIGHT")
                } else if (deltaX < 0 && directionRef.current !== "RIGHT") {
                    directionRef.current = "LEFT"
                    setDirection("LEFT")
                }
            }
        } else {
            // Vertical swipe
            if (Math.abs(deltaY) > minSwipeDistance) {
                if (deltaY > 0 && directionRef.current !== "UP") {
                    directionRef.current = "DOWN"
                    setDirection("DOWN")
                } else if (deltaY < 0 && directionRef.current !== "DOWN") {
                    directionRef.current = "UP"
                    setDirection("UP")
                }
            }
        }

        touchStartRef.current = null
    }

    return (
        <div className="flex flex-col items-center justify-center w-full h-full">
            {/* Game Screen - fits the TV */}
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
                        <span className="text-[#003FEF] text-sm md:text-lg font-bold crt-text">SNAKE</span>
                        <span className="text-gray-400 text-xs mt-1 crt-text">Press Space or Tap to Play</span>
                    </div>
                )}

                {/* Game Area */}
                {(isPlaying || isGameOver) && !isGameOver && (
                    <div className="relative w-full h-full h-sync">
                        {/* Score display */}
                        <div className="absolute top-1 left-1 text-xs text-white z-10 crt-text">Score: {score}</div>
                        
                        {/* Snake */}
                        {snake.map((segment, index) => (
                            <div
                                key={index}
                                className={`absolute ${index === 0 ? "bg-green-400" : "bg-green-600"} rounded-sm`}
                                style={{
                                    width: `calc(${100 / GRID_SIZE}% - 2px)`,
                                    height: `calc(${100 / GRID_SIZE}% - 2px)`,
                                    left: `${(segment.x / GRID_SIZE) * 100}%`,
                                    top: `${(segment.y / GRID_SIZE) * 100}%`,
                                }}
                            />
                        ))}

                        {/* Food */}
                        <div
                            className="absolute bg-red-500 rounded-full"
                            style={{
                                width: `calc(${100 / GRID_SIZE}% - 2px)`,
                                height: `calc(${100 / GRID_SIZE}% - 2px)`,
                                left: `${(food.x / GRID_SIZE) * 100}%`,
                                top: `${(food.y / GRID_SIZE) * 100}%`,
                            }}
                        />
                    </div>
                )}
            </div>
        </div>
    )
}