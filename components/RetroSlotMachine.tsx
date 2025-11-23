'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Zap, Gem, Star, Hexagon, Triangle, Cpu, DollarSign, AlertTriangle } from 'lucide-react'

const symbols = [
  { icon: <Zap className="h-12 w-12" />, value: 1 },
  { icon: <Gem className="h-12 w-12" />, value: 2 },
  { icon: <Star className="h-12 w-12" />, value: 3 },
  { icon: <Hexagon className="h-12 w-12" />, value: 4 },
  { icon: <Triangle className="h-12 w-12" />, value: 5 },
  { icon: <Cpu className="h-12 w-12" />, value: 10 },
]

export function RetroSlotMachineComponent() {
  const [reels, setReels] = useState([0, 0, 0])
  const [spinning, setSpinning] = useState(false)
  const [bet, setBet] = useState(0.01)
  const [balance, setBalance] = useState(1)
  const [message, setMessage] = useState('')
  const [jackpot, setJackpot] = useState(5)
  const [lastWin, setLastWin] = useState(0)

  const spinReels = () => {
    if (balance < bet) {
      setMessage('Insufficient balance!')
      return
    }

    setSpinning(true)
    setMessage('')
    setBalance(prevBalance => prevBalance - bet)
    setJackpot(prevJackpot => prevJackpot + (bet * 0.1))

    const newReels = reels.map(() => Math.floor(Math.random() * symbols.length))
    
    const animationDuration = 2000
    const intervalDuration = 100
    let elapsed = 0

    const intervalId = setInterval(() => {
      elapsed += intervalDuration
      setReels(reels.map(() => Math.floor(Math.random() * symbols.length)))

      if (elapsed >= animationDuration) {
        clearInterval(intervalId)
        setReels(newReels)
        setSpinning(false)
        checkWin(newReels)
      }
    }, intervalDuration)
  }

  const checkWin = (finalReels: number[]) => {
    if (finalReels[0] === finalReels[1] && finalReels[1] === finalReels[2]) {
      const winAmount = bet * (symbols[finalReels[0]].value * 10)
      setBalance(prevBalance => prevBalance + winAmount)
      setLastWin(winAmount)
      setMessage(`You won ${winAmount.toFixed(2)} ETH!`)

      if (symbols[finalReels[0]].value === 10) {
        setBalance(prevBalance => prevBalance + jackpot)
        setLastWin(prevLastWin => prevLastWin + jackpot)
        setMessage(prevMessage => `${prevMessage} JACKPOT! You won an additional ${jackpot.toFixed(2)} ETH!`)
        setJackpot(5)
      }
    } else {
      setLastWin(0)
      setMessage('Better luck next time!')
    }
  }

  useEffect(() => {
    if (balance <= 0) {
      setMessage('Game over! Reload to play again.')
    }
  }, [balance])

  return (
    <Card className="w-full max-w-md mx-auto bg-[#1a092d] border-4 border-[#f7ea5c] text-[#f7ea5c] relative overflow-hidden van-gogh-bg">
      <div className="absolute inset-0 z-0 opacity-25 swirl-overlay"></div>
      <CardHeader className="border-b-2 border-[#f7ea5c]">
        <CardTitle className="text-3xl font-bold text-center retro-text starry-text">Starry Slots</CardTitle>
        <CardDescription className="text-center text-[#5e9bff]">Spin under the cosmic sky!</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-center space-x-4 mb-6 mt-4">
          {reels.map((reelIndex, index) => (
            <motion.div
              key={index}
              className="w-24 h-24 bg-[#0c0517] border-2 border-[#f7ea5c] rounded-lg flex items-center justify-center overflow-hidden relative"
              animate={spinning ? { y: [0, -20, 0], transition: { yoyo: Infinity, duration: 0.2 } } : {}}
            >
              <div className="absolute inset-0 swirl-overlay opacity-50"></div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={reelIndex}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.2 }}
                  className="text-[#f7ea5c] relative z-10"
                >
                  {symbols[reelIndex].icon}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-[#0c0517] bg-opacity-50 p-2 rounded-lg border border-[#f7ea5c]">
            <Label htmlFor="bet" className="text-sm mb-1 block retro-text text-[#f7ea5c]">Bet Amount (ETH)</Label>
            <Input
              id="bet"
              type="number"
              value={bet}
              onChange={(e) => setBet(Math.max(0.01, parseFloat(e.target.value)))}
              step="0.01"
              min="0.01"
              className="w-full bg-[#0c0517] border-[#f7ea5c] text-[#f7ea5c]"
              disabled={spinning}
            />
          </div>
          <div className="bg-[#0c0517] bg-opacity-50 p-2 rounded-lg border border-[#f7ea5c]">
            <p className="text-sm mb-1 retro-text text-[#f7ea5c]">Balance</p>
            <p className="text-xl font-bold text-[#5e9bff]">{balance.toFixed(2)} ETH</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-[#0c0517] bg-opacity-50 p-2 rounded-lg border border-[#f7ea5c]">
            <p className="text-sm mb-1 retro-text text-[#f7ea5c]">Jackpot</p>
            <p className="text-xl font-bold text-[#ff9b5e]">{jackpot.toFixed(2)} ETH</p>
          </div>
          <div className="bg-[#0c0517] bg-opacity-50 p-2 rounded-lg border border-[#f7ea5c]">
            <p className="text-sm mb-1 retro-text text-[#f7ea5c]">Last Win</p>
            <p className="text-xl font-bold text-[#5eff9b]">{lastWin.toFixed(2)} ETH</p>
          </div>
        </div>
        <Button
          className="w-full starry-btn relative overflow-hidden group"
          onClick={spinReels}
          disabled={spinning || balance <= 0}
        >
          <span className="relative z-10 flex items-center justify-center">
            {spinning ? (
              <motion.span
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              >
                Spinning...
              </motion.span>
            ) : (
              <>
                <DollarSign className="mr-2 h-4 w-4" />
                Spin
              </>
            )}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-[#ff9b5e] via-[#5e9bff] to-[#5eff9b] opacity-75 group-hover:animate-shimmer"></div>
        </Button>
        <AnimatePresence>
          {message && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-4 text-center text-lg font-bold starry-text"
            >
              {message}
            </motion.p>
          )}
        </AnimatePresence>
      </CardContent>
      <CardFooter className="flex justify-center border-t-2 border-[#f7ea5c]">
        <p className="text-sm text-[#5e9bff]">Powered by Starry Night Technology</p>
      </CardFooter>

      <style jsx global>{`
        .van-gogh-bg {
          background-image: 
            linear-gradient(to right, rgba(26, 9, 45, 0.7), rgba(26, 9, 45, 0.7)),
            url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%231a092d"/><path d="M0 0c20 0 20 20 40 20s20-20 40-20v20c-20 0-20 20-40 20s-20-20-40-20z" fill="%23f7ea5c" opacity="0.1"/></svg>');
          background-size: cover, 100px 100px;
        }

        .swirl-overlay {
          background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><path d="M0 0c20 0 20 20 40 20s20-20 40-20v20c-20 0-20 20-40 20s-20-20-40-20z" fill="%23f7ea5c" opacity="0.1"/></svg>');
          background-size: 100px 100px;
          animation: swirlAnimation 10s linear infinite;
        }

        @keyframes swirlAnimation {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 100px 100px;
          }
        }

        .starry-text {
          text-shadow: 0 0 5px #f7ea5c, 0 0 10px #f7ea5c, 0 0 15px #f7ea5c, 0 0 20px #f7ea5c;
        }

        .starry-btn {
          background: #1a092d;
          border: 2px solid #f7ea5c;
          color: #f7ea5c;
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 2px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .starry-btn:hover {
          background: #f7ea5c;
          color: #1a092d;
        }

        .starry-btn:disabled {
          background: #0c0517;
          border-color: #5e9bff;
          color: #5e9bff;
        }

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        .animate-shimmer {
          animation: shimmer 3s linear infinite;
          background-size: 200% 100%;
        }
      `}</style>
    </Card>
  )
}