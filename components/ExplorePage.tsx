'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Toggle } from "@/components/ui/toggle"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Grid, List, Filter, X, Heart, Share2, ExternalLink } from 'lucide-react'

// Mock data for NFTs
const mockNFTs = [
  { id: 1, name: 'Cosmic Dreamer #1', price: 0.5, category: 'Art', creator: 'Alice', likes: 120, image: '/placeholder.svg?height=200&width=200', description: 'A mesmerizing journey through the cosmos.', attributes: [{ trait_type: 'Background', value: 'Nebula' }, { trait_type: 'Character', value: 'Astronaut' }] },
  { id: 2, name: 'Starry Samurai #42', price: 1.2, category: 'Collectible', creator: 'Bob', likes: 89, image: '/placeholder.svg?height=200&width=200', description: 'A futuristic samurai warrior under the starry night.', attributes: [{ trait_type: 'Weapon', value: 'Laser Katana' }, { trait_type: 'Armor', value: 'Neon' }] },
  { id: 3, name: 'Neon Horizon', price: 0.8, category: 'Photography', creator: 'Charlie', likes: 56, image: '/placeholder.svg?height=200&width=200', description: 'A breathtaking view of a neon-lit cityscape.', attributes: [{ trait_type: 'Time', value: 'Night' }, { trait_type: 'City', value: 'Neo Tokyo' }] },
  { id: 4, name: 'Digital Whisper', price: 0.3, category: 'Music', creator: 'David', likes: 34, image: '/placeholder.svg?height=200&width=200', description: 'An ethereal audio experience in the digital realm.', attributes: [{ trait_type: 'Genre', value: 'Ambient' }, { trait_type: 'Duration', value: '3:42' }] },
  { id: 5, name: 'Cyberpunk Oasis', price: 2.0, category: 'Virtual World', creator: 'Eve', likes: 210, image: '/placeholder.svg?height=200&width=200', description: 'A lush digital oasis in the heart of a cyberpunk metropolis.', attributes: [{ trait_type: 'Size', value: '1000x1000' }, { trait_type: 'Inhabitants', value: 'Androids' }] },
  { id: 6, name: 'Quantum Pixel', price: 0.7, category: 'Art', creator: 'Frank', likes: 78, image: '/placeholder.svg?height=200&width=200', description: 'A mind-bending exploration of quantum mechanics through pixel art.', attributes: [{ trait_type: 'Resolution', value: '64x64' }, { trait_type: 'Colors', value: '16' }] },
]

export function ExplorePageComponent() {
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('All')
  const [priceRange, setPriceRange] = useState([0, 5])
  const [sortBy, setSortBy] = useState('name')
  const [isGridView, setIsGridView] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [showOnlyLiked, setShowOnlyLiked] = useState(false)
  const [selectedCreators, setSelectedCreators] = useState<string[]>([])
  const [selectedNFT, setSelectedNFT] = useState<typeof mockNFTs[0] | null>(null)
  const itemsPerPage = 6

  const [likedNFTs, setLikedNFTs] = useState<number[]>([])

  const toggleLike = (id: number) => {
    setLikedNFTs(prev => 
      prev.includes(id) ? prev.filter(nftId => nftId !== id) : [...prev, id]
    )
  }

  const filteredNFTs = mockNFTs.filter(nft => 
    nft.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (category === 'All' || nft.category === category) &&
    nft.price >= priceRange[0] && nft.price <= priceRange[1] &&
    (!showOnlyLiked || likedNFTs.includes(nft.id)) &&
    (selectedCreators.length === 0 || selectedCreators.includes(nft.creator))
  ).sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name)
    if (sortBy === 'price-asc') return a.price - b.price
    if (sortBy === 'price-desc') return b.price - a.price
    if (sortBy === 'likes') return b.likes - a.likes
    return 0
  })

  const pageCount = Math.ceil(filteredNFTs.length / itemsPerPage)
  const displayedNFTs = filteredNFTs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const uniqueCreators = Array.from(new Set(mockNFTs.map(nft => nft.creator)))

  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, category, priceRange, showOnlyLiked, selectedCreators])

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center retro-text starry-text">Explore the Cosmic Marketplace</h1>
      
      <Tabs defaultValue="browse" className="w-full mb-8">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="browse">Browse</TabsTrigger>
          <TabsTrigger value="advanced">Advanced Search</TabsTrigger>
        </TabsList>
        <TabsContent value="browse">
          <div className="flex flex-wrap gap-4 items-center">
            <Input
              type="text"
              placeholder="Search NFTs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-grow bg-[#0c0517] border-[#f7ea5c] text-[#f7ea5c]"
            />
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-[180px] bg-[#0c0517] border-[#f7ea5c] text-[#f7ea5c]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Categories</SelectItem>
                <SelectItem value="Art">Art</SelectItem>
                <SelectItem value="Collectible">Collectible</SelectItem>
                <SelectItem value="Photography">Photography</SelectItem>
                <SelectItem value="Music">Music</SelectItem>
                <SelectItem value="Virtual World">Virtual World</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px] bg-[#0c0517] border-[#f7ea5c] text-[#f7ea5c]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="likes">Most Liked</SelectItem>
              </SelectContent>
            </Select>
            <Toggle
              aria-label="Toggle grid view"
              pressed={isGridView}
              onPressedChange={setIsGridView}
              className="bg-[#0c0517] border-[#f7ea5c] text-[#f7ea5c]"
            >
              {isGridView ? <Grid className="h-4 w-4" /> : <List className="h-4 w-4" />}
            </Toggle>
          </div>
        </TabsContent>
        <TabsContent value="advanced">
          <div className="space-y-4">
            <div>
              <h2 className="text-xl mb-2 retro-text">Price Range (ETH)</h2>
              <Slider
                min={0}
                max={5}
                step={0.1}
                value={priceRange}
                onValueChange={setPriceRange}
                className="w-full"
              />
              <div className="flex justify-between mt-2">
                <span>{priceRange[0]} ETH</span>
                <span>{priceRange[1]} ETH</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="show-liked"
                checked={showOnlyLiked}
                onCheckedChange={(checked) => setShowOnlyLiked(checked as boolean)}
              />
              <label
                htmlFor="show-liked"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Show only liked NFTs
              </label>
            </div>
            <div>
              <h2 className="text-xl mb-2 retro-text">Filter by Creator</h2>
              <div className="flex flex-wrap gap-2">
                {uniqueCreators.map(creator => (
                  <Badge
                    key={creator}
                    variant={selectedCreators.includes(creator) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => setSelectedCreators(prev => 
                      prev.includes(creator) 
                        ? prev.filter(c => c !== creator) 
                        : [...prev, creator]
                    )}
                  >
                    {creator}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <AnimatePresence>
        <motion.div 
          className={`grid gap-6 ${isGridView ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}
          layout
        >
          {displayedNFTs.map((nft) => (
            <motion.div key={nft.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Card className="bg-[#0c0517] border-2 border-[#f7ea5c] text-[#f7ea5c] overflow-hidden">
                <CardHeader>
                  <CardTitle>{nft.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <img src={nft.image} alt={nft.name} className="w-full h-48 object-cover rounded-md mb-4" />
                  <p>Category: {nft.category}</p>
                  <p>Creator: {nft.creator}</p>
                  <p>Price: {nft.price} ETH</p>
                  <p>Likes: {nft.likes}</p>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="retro-btn" onClick={() => setSelectedNFT(nft)}>View Details</Button>
                    </DialogTrigger>
                    <DialogContent className="bg-[#0c0517] border-2 border-[#f7ea5c] text-[#f7ea5c]">
                      <DialogHeader>
                        <DialogTitle>{selectedNFT?.name}</DialogTitle>
                        <DialogDescription>
                          <img src={selectedNFT?.image} alt={selectedNFT?.name} className="w-full h-64 object-cover rounded-md mb-4" />
                          <p className="mb-2">{selectedNFT?.description}</p>
                          <p>Creator: {selectedNFT?.creator}</p>
                          <p>Price: {selectedNFT?.price} ETH</p>
                          <p>Likes: {selectedNFT?.likes}</p>
                          <h3 className="font-bold mt-4 mb-2">Attributes:</h3>
                          <div className="flex flex-wrap gap-2">
                            {selectedNFT?.attributes.map((attr, index) => (
                              <Badge key={index} variant="secondary" className="bg-[#1a092d] text-[#f7ea5c]">
                                {attr.trait_type}: {attr.value}
                              </Badge>
                            ))}
                          </div>
                        </DialogDescription>
                      </DialogHeader>
                      <div className="flex justify-between mt-4">
                        <Button
                          variant="outline"
                          className="retro-btn"
                          onClick={() => toggleLike(selectedNFT?.id || 0)}
                        >
                          <Heart className={`mr-2 h-4 w-4 ${likedNFTs.includes(selectedNFT?.id || 0) ? 'fill-current' : ''}`} />
                          {likedNFTs.includes(selectedNFT?.id || 0) ? 'Unlike' : 'Like'}
                        </Button>
                        <Button className="retro-btn">
                          <Share2 className="mr-2 h-4 w-4" />
                          Share
                        </Button>
                        <Button className="retro-btn">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View on IPFS
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button
                    variant="outline"
                    className={`retro-btn ${likedNFTs.includes(nft.id) ? 'bg-[#f7ea5c] text-[#0c0517]' : ''}`}
                    onClick={() => toggleLike(nft.id)}
                  >
                    <Heart className={`mr-2 h-4 w-4 ${likedNFTs.includes(nft.id) ? 'fill-current' : ''}`} />
                    {likedNFTs.includes(nft.id) ? 'Unlike' : 'Like'}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex justify-center">
        <div className="join">
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((page) => (
            <Button
              key={page}
              className={`join-item retro-btn ${currentPage === page ? 'bg-[#f7ea5c] text-[#0c0517]' : ''}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </Button>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .retro-text {
          font-family: 'Press Start 2P', cursive;
          text-shadow: 2px 2px 0px #ff00ff, -2px -2px 0px #00ffff;
        }
        .starry-text {
          background: linear-gradient(45deg, #ff00ff, #00ffff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .retro-btn {
          background: linear-gradient(45deg, #ff00ff, #00ffff);
          border: none;
          color: #0c0517;
          font-family: 'Press Start 2P', cursive;
          font-size: 12px;
          text-transform: uppercase;
          padding: 8px 16px;
          transition: all 0.3s ease;
        }
        .retro-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 0 10px #ff00ff, 0 0 20px #00ffff;
        }
      `}</style>
    </div>
  )
}