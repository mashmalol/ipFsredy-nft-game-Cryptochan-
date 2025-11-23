'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Package, Coffee, Cpu, Hexagon, Gem, Pizza, IceCream, Candy } from 'lucide-react'

interface Item {
  id: string
  name: string
  price: number
  type: 'nft' | 'consumable'
  icon: React.ReactNode
}

const items: Item[] = [
  { id: 'nft1', name: 'Starry Samurai', price: 0.1, type: 'nft', icon: <Cpu className="h-6 w-6" /> },
  { id: 'nft2', name: 'Cosmic City', price: 0.2, type: 'nft', icon: <Hexagon className="h-6 w-6" /> },
  { id: 'nft3', name: 'Swirling Dreams', price: 0.15, type: 'nft', icon: <Gem className="h-6 w-6" /> },
  { id: 'con1', name: 'Sunflower Boost', price: 0.01, type: 'consumable', icon: <Coffee className="h-6 w-6" /> },
  { id: 'con2', name: 'Starry Pizza', price: 0.02, type: 'consumable', icon: <Pizza className="h-6 w-6" /> },
  { id: 'con3', name: 'Cosmic Ice Cream', price: 0.015, type: 'consumable', icon: <IceCream className="h-6 w-6" /> },
  { id: 'con4', name: 'Swirling Candy', price: 0.005, type: 'consumable', icon: <Candy className="h-6 w-6" /> },
  { id: 'con5', name: 'Palette Pack', price: 0.02, type: 'consumable', icon: <Package className="h-6 w-6" /> },
]

export function VendingMachineComponent() {
  const [selectedItem, setSelectedItem] = useState<Item | null>(null)
  const [inputCode, setInputCode] = useState('')
  const [message, setMessage] = useState('')
  const [userItems, setUserItems] = useState<Item[]>([])

  const handleSelectItem = (item: Item) => {
    setSelectedItem(item)
    setMessage('')
  }

  const handlePurchase = () => {
    if (selectedItem) {
      setMessage(`Purchasing ${selectedItem.name} for ${selectedItem.price} ETH...`)
      setTimeout(() => {
        setMessage(`Successfully purchased ${selectedItem.name}!`)
        setUserItems([...userItems, selectedItem])
        setSelectedItem(null)
        setInputCode('')
      }, 2000)
    } else {
      setMessage('Please select an item first.')
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 p-4">
      <Card className="w-full max-w-md mx-auto bg-gray-800 border-8 border-yellow-500 text-green-400 shadow-lg shadow-blue-500/50 relative overflow-hidden retro-vending-machine">
        <div className="absolute inset-0 bg-scanline pointer-events-none"></div>
        <div className="absolute inset-0 bg-glitch pointer-events-none"></div>
        <CardHeader className="border-b-4 border-yellow-500">
          <CardTitle className="text-2xl font-bold text-center retro-text glitch" data-text="Retro Crypto Vending">Retro Crypto Vending</CardTitle>
        </CardHeader>
        <CardContent className="p-4 relative flex flex-col gap-4">
          <div className="bg-gray-900 rounded-lg p-4 border-2 border-green-500 crt-screen">
            <Tabs defaultValue="nft" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-transparent mb-2">
                <TabsTrigger value="nft" className="retro-text text-green-500 data-[state=active]:bg-green-500 data-[state=active]:text-gray-900">NFTs</TabsTrigger>
                <TabsTrigger value="consumable" className="retro-text text-green-500 data-[state=active]:bg-green-500 data-[state=active]:text-gray-900">Consumables</TabsTrigger>
              </TabsList>
              <TabsContent value="nft">
                <ScrollArea className="h-[200px] w-full rounded border-2 border-green-500 p-2">
                  {items.filter(item => item.type === 'nft').map(item => (
                    <motion.div
                      key={item.id}
                      className={`flex items-center justify-between p-2 mb-2 rounded cursor-pointer ${
                        selectedItem?.id === item.id ? 'bg-green-500 text-gray-900' : 'bg-gray-800'
                      }`}
                      whileHover={{ scale: 1.05, boxShadow: '0 0 8px rgb(34, 197, 94)' }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSelectItem(item)}
                    >
                      <div className="flex items-center">
                        {item.icon}
                        <span className="ml-2">{item.name}</span>
                      </div>
                      <span>{item.price} ETH</span>
                    </motion.div>
                  ))}
                </ScrollArea>
              </TabsContent>
              <TabsContent value="consumable">
                <ScrollArea className="h-[200px] w-full rounded border-2 border-green-500 p-2">
                  {items.filter(item => item.type === 'consumable').map(item => (
                    <motion.div
                      key={item.id}
                      className={`flex items-center justify-between p-2 mb-2 rounded cursor-pointer ${
                        selectedItem?.id === item.id ? 'bg-green-500 text-gray-900' : 'bg-gray-800'
                      }`}
                      whileHover={{ scale: 1.05, boxShadow: '0 0 8px rgb(34, 197, 94)' }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSelectItem(item)}
                    >
                      <div className="flex items-center">
                        {item.icon}
                        <span className="ml-2">{item.name}</span>
                      </div>
                      <span>{item.price} ETH</span>
                    </motion.div>
                  ))}
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </div>
          
          <div className="bg-gray-900 rounded-lg p-4 border-2 border-yellow-500">
            <Label htmlFor="code" className="text-lg mb-2 block retro-text text-yellow-500">Enter Code</Label>
            <div className="flex space-x-2">
              <Input
                id="code"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                className="bg-gray-800 border-yellow-500 text-yellow-500 placeholder-yellow-500 placeholder-opacity-50"
                placeholder="Enter item code"
              />
              <Button
                variant="outline"
                className="retro-btn border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-gray-900 cracked-button"
                onClick={() => {
                  const item = items.find(i => i.id === inputCode)
                  if (item) {
                    handleSelectItem(item)
                  } else {
                    setMessage('Invalid code. Please try again.')
                  }
                }}
              >
                Submit
              </Button>
            </div>
          </div>
          
          <div className="bg-gray-900 rounded-lg p-4 border-2 border-blue-500">
            <h3 className="text-xl font-bold mb-2 retro-text text-blue-500">Selected Item</h3>
            {selectedItem ? (
              <motion.div 
                className="bg-gray-800 p-4 rounded border-2 border-blue-500"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-lg">{selectedItem.name}</p>
                <p>Price: {selectedItem.price} ETH</p>
              </motion.div>
            ) : (
              <p className="text-blue-500">No item selected</p>
            )}
          </div>
          
          <Button
            className="retro-btn relative overflow-hidden group cracked-button"
            onClick={handlePurchase}
            disabled={!selectedItem}
          >
            <span className="relative z-10">Purchase</span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-green-500 to-blue-500 opacity-75 group-hover:animate-pulse"></div>
          </Button>
          
          {message && (
            <motion.p 
              className="text-center text-green-400 retro-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {message}
            </motion.p>
          )}
          
          <div className="bg-gray-900 rounded-lg p-4 border-2 border-blue-500">
            <h3 className="text-xl font-bold mb-2 retro-text text-blue-500">Your Showcase</h3>
            <ScrollArea className="h-[100px]">
              <div className="grid grid-cols-3 gap-2">
                {userItems.map((item, index) => (
                  <motion.div
                    key={`${item.id}-${index}`}
                    className="bg-gray-800 p-2 rounded border border-blue-500 flex flex-col items-center justify-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {item.icon}
                    <p className="text-xs mt-1 text-center">{item.name}</p>
                  </motion.div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </CardContent>
      </Card>

      <style jsx global>{`
        .retro-vending-machine {
          font-family: 'Press Start 2P', cursive;
        }

        .retro-text {
          text-shadow: 2px 2px 0px #ff00ff, -2px -2px 0px #00ffff;
        }

        .crt-screen {
          box-shadow: inset 0 0 10px #0f0, 0 0 20px #0f0;
        }

        .bg-scanline {
          background: linear-gradient(
            to bottom,
            rgba(255, 255, 255, 0),
            rgba(255, 255, 255, 0) 50%,
            rgba(0, 0, 0, 0.2) 50%,
            rgba(0, 0, 0, 0.2)
          );
          background-size: 100% 4px;
          animation: scanline 10s linear infinite;
        }

        .bg-glitch {
          background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAABhGlDQ1BJQ0MgcHJvZmlsZQAAKJF9kT1Iw0AcxV9TpSIVBzuIOGSoThZERRylikWwUNoKrTqYXPohNGlIUlwcBdeCgx+LVQcXZ10dXAVB8APE0clJ0UVK/F9SaBHjwXE/3t173L0DhGaVqWbPBKBqlpFOxMVcflUMvCKIfoQxICJTLCYXs/Asr3/4+HoX41ne5/4cfWrBYoBPJJ5lhmkTbxBPb9oG533iCCvJKvE58ZhJFyR+5Lri8RvnossCz4yYmfQ8cYRYLHaw0sGsZGrEU8QxVdMpX8h5rHLe4qxVa6z9T/7CUEFdyXCd5hgSWEQSKYiQUUcFVViI0aqRYiJN+1EP/5DjT5FLJlcFjBwLqEGD5Prh/+B3t1ZhcsJLCseB7hfH+RgFArtAq+E438eO0zoBAjvA5dax39oAZj9Jr7e19BHQvwVcXLc0ZQ+43AEGngzZlF3JT0vI54H3M/qmLNB/C/Ssub219nH6AKSpq+QNcHAIjBYoe93j3d3tvf17ptnfD+VQcqDZBxhsAAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAC4jAAAuIwF4pT92AAAAB3RJTUUH5QkPDTYuPtaP6QAAABl0RVh0Q29tbWVudABDcmVhdGVkIHdpdGggR0lNUFeBDhcAAAFNSURBVGhD7ZjLDoMgEEXB+Ej9/y+sT4wLF01jCcNAkSHcszMhF2eEgK7rOhAkBEJCIKQfQmr1ZOyce1r3m1L6vGMhCiF4Nj4KUUoJxpgwxoQQwu89KkRrLYwx0fd9MMaE1vr3jIW0bStCCDHGiLZtxRjzfMZCqqoSYYyJMUaUUuL+jIVYa4VSKvq+D0qpx/NRiFJKGGOiqqpQSoXW+vGMhTRNE8aYGIYhKKWiaZrnMxYCACGEoJQKALg/YyFVVYk1RjyeH0JqtdlsNjl2ux3O5zOu1ysu1wvO5zOOxyP2+z12ux3KsgQAZFmGPM+RpinSNIVlWViWBcuyYJomDMOAruswDAOu60LXdTiOA9d14fs+giBAGIYIwxBxHCNJEqRpirIsUdc1mqZBXdeYpgnzPGNZFmzbhnVdsW0b9n3Hvu84jgPH8QXCQiAkBEJCICQEQkIg5A/5AjOZOVuAf+BpAAAAAElFTkSuQmCC');
          opacity: 0.02;
          animation: glitch 0.2s infinite;
        }

        .cracked-button {
          position: relative;
          overflow: hidden;
        }

        .cracked-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.2),
            transparent
          );
          transition: 0.5s;
        }

        .cracked-button:hover::before {
          left: 100%;
        }

        @keyframes scanline {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 0 100%;
          }
        }

        @keyframes glitch {
          0% {
            transform: translate(0);
          }
          20% {
            transform: translate(-2px, 2px);
          }
          40% {
            transform: translate(-2px, -2px);
          }
          60% {
            transform: translate(2px, 2px);
          }
          80% {
            transform: translate(2px, -2px);
          }
          100% {
            transform: translate(0);
          }
        }
      `}</style>
    </div>
  )
}