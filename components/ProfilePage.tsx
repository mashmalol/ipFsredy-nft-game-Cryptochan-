'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Edit2, Save } from 'lucide-react'

// Mock data for the user's NFTs
const mockNFTs = [
  { id: 1, name: 'Cosmic Dreamer #1', image: '/placeholder.svg?height=100&width=100' },
  { id: 2, name: 'Starry Samurai #42', image: '/placeholder.svg?height=100&width=100' },
  { id: 3, name: 'Neon Horizon', image: '/placeholder.svg?height=100&width=100' },
  { id: 4, name: 'Digital Whisper', image: '/placeholder.svg?height=100&width=100' },
]

export function ProfilePageComponent() {
  const [isEditing, setIsEditing] = useState(false)
  const [bio, setBio] = useState("Crypto enthusiast and NFT collector exploring the digital frontier.")
  const [decoration, setDecoration] = useState("🌟🚀👾")

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card className="bg-[#0c0517] border-2 border-[#f7ea5c] text-[#f7ea5c]">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-3xl font-bold retro-text">User Profile</CardTitle>
            <Button
              variant="outline"
              className="retro-btn"
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? <Save className="mr-2 h-4 w-4" /> : <Edit2 className="mr-2 h-4 w-4" />}
              {isEditing ? 'Save' : 'Edit'}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0">
              <Avatar className="w-32 h-32 border-4 border-[#f7ea5c]">
                <AvatarImage src="/placeholder.svg?height=128&width=128" alt="Profile Picture" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </div>
            <div className="flex-grow space-y-4">
              <div>
                <h2 className="text-xl font-bold mb-2 retro-text">CryptoNaut_42</h2>
                <p className="text-sm">Wallet: 0x1234...5678</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 retro-text">Bio</h3>
                {isEditing ? (
                  <Textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full bg-[#0c0517] border-[#f7ea5c] text-[#f7ea5c]"
                  />
                ) : (
                  <p>{bio}</p>
                )}
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 retro-text">Decoration</h3>
                {isEditing ? (
                  <Input
                    value={decoration}
                    onChange={(e) => setDecoration(e.target.value)}
                    className="w-full bg-[#0c0517] border-[#f7ea5c] text-[#f7ea5c]"
                  />
                ) : (
                  <p className="text-2xl">{decoration}</p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-2xl font-bold mb-4 retro-text">My NFTs</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {mockNFTs.map((nft) => (
                <motion.div
                  key={nft.id}
                  className="bg-[#1a092d] p-4 rounded-lg border border-[#f7ea5c]"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img src={nft.image} alt={nft.name} className="w-full h-24 object-cover rounded-md mb-2" />
                  <p className="text-sm font-semibold truncate">{nft.name}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-2xl font-bold mb-4 retro-text">Achievements</h3>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="bg-[#1a092d] text-[#f7ea5c]">Early Adopter</Badge>
              <Badge variant="secondary" className="bg-[#1a092d] text-[#f7ea5c]">NFT Collector</Badge>
              <Badge variant="secondary" className="bg-[#1a092d] text-[#f7ea5c]">Crypto Enthusiast</Badge>
              <Badge variant="secondary" className="bg-[#1a092d] text-[#f7ea5c]">Digital Artist</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}