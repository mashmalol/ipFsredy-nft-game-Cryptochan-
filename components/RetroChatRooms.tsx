'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PlusCircle, Share2, Zap, Radio, Dice1Icon as Dice, Bot } from 'lucide-react'

const RetroChatRooms: React.FC = () => {
  const [activeRoom, setActiveRoom] = useState('general')
  const [message, setMessage] = useState('')
  const [rooms, setRooms] = useState([
    { id: 'general', name: 'General', type: 'public' },
    { id: 'trading', name: 'NFT Trading', type: 'public' },
    { id: 'art', name: 'Cyberpunk Art', type: 'public' },
  ])
  const [messages, setMessages] = useState<{ room: string; sender: string; text: string; type: string }[]>([
    { room: 'general', sender: 'System', text: 'Welcome to the General chat!', type: 'text' },
    { room: 'trading', sender: 'System', text: 'Discuss NFT trades here.', type: 'text' },
    { room: 'art', sender: 'System', text: 'Share your cyberpunk art inspirations!', type: 'text' },
  ])
  const [newRoomName, setNewRoomName] = useState('')
  const [selectedNFT, setSelectedNFT] = useState<string | null>(null)
  const [isCreateRoomOpen, setIsCreateRoomOpen] = useState(false)
  const [isSharingNFT, setIsSharingNFT] = useState(false)

  // Mock user data
  const currentUser = {
    name: 'CyberPunk42',
    avatar: '/placeholder.svg?height=40&width=40',
  }

  // Mock NFT data
  const userNFTs = [
    { id: 'nft1', name: 'Neon Samurai', image: '/placeholder.svg?height=100&width=100' },
    { id: 'nft2', name: 'Cyber City', image: '/placeholder.svg?height=100&width=100' },
    { id: 'nft3', name: 'Digital Dreams', image: '/placeholder.svg?height=100&width=100' },
  ]

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim() || selectedNFT) {
      const newMessage = {
        room: activeRoom,
        sender: currentUser.name,
        text: message,
        type: selectedNFT ? 'nft' : 'text',
      }
      if (selectedNFT) {
        newMessage.text = `Shared NFT: ${selectedNFT}`
      }
      setMessages([...messages, newMessage])
      setMessage('')
      setSelectedNFT(null)
      setIsSharingNFT(false)
    }
  }

  const createRoom = () => {
    if (newRoomName.trim()) {
      const newRoom = {
        id: newRoomName.toLowerCase().replace(/\s+/g, '-'),
        name: newRoomName,
        type: 'user-created',
      }
      setRooms([...rooms, newRoom])
      setNewRoomName('')
      setIsCreateRoomOpen(false)
    }
  }

  const rollDice = () => {
    const result = Math.floor(Math.random() * 6) + 1
    const diceMessage = {
      room: activeRoom,
      sender: currentUser.name,
      text: `🎲 Rolled a ${result}`,
      type: 'system',
    }
    setMessages([...messages, diceMessage])
  }

  const generateCyberpunkQuote = () => {
    const quotes = [
      "The sky above the port was the color of television, tuned to a dead channel.",
      "It's not the age of technology, it's the age of information.",
      "The future is already here — it's just not very evenly distributed.",
      "The street finds its own uses for things.",
    ]
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)]
    const quoteMessage = {
      room: activeRoom,
      sender: 'CyberBot',
      text: `"${randomQuote}"`,
      type: 'system',
    }
    setMessages([...messages, quoteMessage])
  }

  useEffect(() => {
    // Simulate receiving a message every 30 seconds
    const interval = setInterval(() => {
      const randomMessage = {
        room: activeRoom,
        sender: 'RandomUser',
        text: 'Hey, check out this cool NFT I found!',
        type: 'text',
      }
      setMessages((prevMessages) => [...prevMessages, randomMessage])
    }, 30000)

    return () => clearInterval(interval)
  }, [activeRoom])

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 retro-text glitch" data-text="Retro Chat Rooms">Retro Chat Rooms</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold retro-text">Rooms</h2>
            <Dialog open={isCreateRoomOpen} onOpenChange={setIsCreateRoomOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="icon" className="retro-btn">
                  <PlusCircle className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-[#000033] border-[#00ff00] text-[#00ff00]">
                <DialogHeader>
                  <DialogTitle className="retro-text">Create New Room</DialogTitle>
                </DialogHeader>
                <Input
                  value={newRoomName}
                  onChange={(e) => setNewRoomName(e.target.value)}
                  placeholder="Room Name"
                  className="bg-black border-[#00ff00] text-[#00ff00] mb-4"
                />
                <Button onClick={createRoom} variant="outline" className="retro-btn w-full">
                  Create Room
                </Button>
              </DialogContent>
            </Dialog>
          </div>
          <ScrollArea className="h-[400px]">
            {rooms.map((room) => (
              <motion.button
                key={room.id}
                className={`block w-full text-left p-2 mb-2 rounded ${
                  activeRoom === room.id ? 'bg-[#00ff00] text-black' : 'bg-[#000033] text-[#00ff00]'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveRoom(room.id)}
              >
                {room.name}
                {room.type === 'user-created' && <span className="ml-2 text-xs">(User)</span>}
              </motion.button>
            ))}
          </ScrollArea>
        </div>
        
        <div className="w-full md:w-3/4 bg-[#000033] border-2 border-[#00ff00] p-4 rounded-lg">
          <ScrollArea className="h-96 mb-4 p-2 bg-black">
            {messages
              .filter((msg) => msg.room === activeRoom)
              .map((msg, index) => (
                <div key={index} className="mb-2">
                  <span className="text-[#00ff00] font-bold">{msg.sender}: </span>
                  {msg.type === 'nft' ? (
                    <div className="inline-block bg-[#001100] p-2 rounded">
                      <img src="/placeholder.svg?height=50&width=50" alt="NFT" className="inline-block mr-2" />
                      {msg.text}
                    </div>
                  ) : (
                    <span className={msg.type === 'system' ? 'italic' : ''}>{msg.text}</span>
                  )}
                </div>
              ))}
          </ScrollArea>
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-grow bg-black border-[#00ff00] text-[#00ff00]"
            />
            <Button type="submit" variant="outline" className="retro-btn">
              Send
            </Button>
          </form>
          <div className="mt-4 flex gap-2">
            <Dialog open={isSharingNFT} onOpenChange={setIsSharingNFT}>
              <DialogTrigger asChild>
                <Button variant="outline" className="retro-btn">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share NFT
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-[#000033] border-[#00ff00] text-[#00ff00]">
                <DialogHeader>
                  <DialogTitle className="retro-text">Share NFT</DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-3 gap-4">
                  {userNFTs.map((nft) => (
                    <motion.div
                      key={nft.id}
                      className={`p-2 rounded cursor-pointer ${
                        selectedNFT === nft.name ? 'bg-[#00ff00] text-black' : 'bg-[#000033]'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedNFT(nft.name)}
                    >
                      <img src={nft.image} alt={nft.name} className="w-full h-auto mb-2" />
                      <p className="text-center text-sm">{nft.name}</p>
                    </motion.div>
                  ))}
                </div>
                <Button
                  onClick={handleSendMessage}
                  variant="outline"
                  className="retro-btn w-full mt-4"
                  disabled={!selectedNFT}
                >
                  Share Selected NFT
                </Button>
              </DialogContent>
            </Dialog>
            <Button variant="outline" className="retro-btn" onClick={rollDice}>
              <Dice className="h-4 w-4 mr-2" />
              Roll Dice
            </Button>
            <Button variant="outline" className="retro-btn" onClick={generateCyberpunkQuote}>
              <Bot className="h-4 w-4 mr-2" />
              Cyberpunk Quote
            </Button>
          </div>
        </div>
      </div>

      <Tabs defaultValue="online" className="mt-8">
        <TabsList className="bg-[#000033] border-[#00ff00]">
          <TabsTrigger value="online" className="retro-text">Online Users</TabsTrigger>
          <TabsTrigger value="radio" className="retro-text">Cyberpunk Radio</TabsTrigger>
        </TabsList>
        <TabsContent value="online" className="bg-[#000033] border-2 border-[#00ff00] p-4 rounded-lg">
          <h3 className="text-xl font-bold mb-4 retro-text">Online Users</h3>
          <div className="flex flex-wrap gap-4">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="flex items-center gap-2">
                <Avatar>
                  <AvatarImage src={`/placeholder.svg?height=40&width=40&text=User${i + 1}`} />
                  <AvatarFallback>U{i + 1}</AvatarFallback>
                </Avatar>
                <span className="retro-text">User{i + 1}</span>
              </div>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="radio" className="bg-[#000033] border-2 border-[#00ff00] p-4 rounded-lg">
          <h3 className="text-xl font-bold mb-4 retro-text">Cyberpunk Radio</h3>
          <div className="flex items-center gap-4">
            <Radio className="h-8 w-8 text-[#00ff00]" />
            <div>
              <p className="retro-text">Now Playing: Synthetic Dreams by NeonWave</p>
              <audio controls className="mt-2">
                <source src="/path-to-audio-file.mp3" type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default RetroChatRooms