'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Upload, Zap } from 'lucide-react'

export function MintNftPopup({ onClose }: { onClose: () => void }) {
  const [nftName, setNftName] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [royalties, setRoyalties] = useState(10)
  const [isLimited, setIsLimited] = useState(false)
  const [edition, setEdition] = useState(1)
  const [attributes, setAttributes] = useState([{ trait_type: '', value: '' }])
  const [previewImage, setPreviewImage] = useState<string | null>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviewImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddAttribute = () => {
    setAttributes([...attributes, { trait_type: '', value: '' }])
  }

  const handleAttributeChange = (index: number, key: 'trait_type' | 'value', value: string) => {
    const newAttributes = [...attributes]
    newAttributes[index][key] = value
    setAttributes(newAttributes)
  }

  const handleMint = () => {
    // Here you would typically interact with a smart contract to mint the NFT
    console.log('Minting NFT:', { nftName, description, category, royalties, isLimited, edition, attributes })
    // After minting, you might want to close the popup or show a success message
    onClose()
  }

  return (
    <Card className="w-full max-w-4xl mx-auto bg-[#0c0517] border-2 border-[#f7ea5c] text-[#f7ea5c]">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center retro-text">Mint Your Cosmic NFT</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="nft-image" className="block mb-2 retro-text">NFT Image</Label>
              <div className="flex items-center justify-center w-full h-48 border-2 border-dashed border-[#f7ea5c] rounded-lg overflow-hidden">
                {previewImage ? (
                  <img src={previewImage} alt="NFT Preview" className="w-full h-full object-cover" />
                ) : (
                  <Label htmlFor="nft-image" className="cursor-pointer flex flex-col items-center justify-center">
                    <Upload className="w-12 h-12 mb-2" />
                    <span className="text-sm">Upload Image</span>
                  </Label>
                )}
                <Input id="nft-image" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </div>
            </div>
            <div>
              <Label htmlFor="nft-name" className="block mb-2 retro-text">NFT Name</Label>
              <Input
                id="nft-name"
                value={nftName}
                onChange={(e) => setNftName(e.target.value)}
                className="w-full bg-[#1a092d] border-[#f7ea5c] text-[#f7ea5c]"
                placeholder="Enter NFT name"
              />
            </div>
            <div>
              <Label htmlFor="nft-description" className="block mb-2 retro-text">Description</Label>
              <Textarea
                id="nft-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#1a092d] border-[#f7ea5c] text-[#f7ea5c]"
                placeholder="Describe your NFT"
                rows={4}
              />
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <Label htmlFor="nft-category" className="block mb-2 retro-text">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-full bg-[#1a092d] border-[#f7ea5c] text-[#f7ea5c]">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="art">Art</SelectItem>
                  <SelectItem value="music">Music</SelectItem>
                  <SelectItem value="collectible">Collectible</SelectItem>
                  <SelectItem value="game">Game Asset</SelectItem>
                  <SelectItem value="meme">Meme</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="block mb-2 retro-text">Royalties (%)</Label>
              <Slider
                value={[royalties]}
                onValueChange={(value) => setRoyalties(value[0])}
                max={25}
                step={1}
                className="w-full"
              />
              <div className="text-center mt-2">{royalties}%</div>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="limited-edition" className="retro-text">Limited Edition</Label>
              <Switch
                id="limited-edition"
                checked={isLimited}
                onCheckedChange={setIsLimited}
              />
            </div>
            {isLimited && (
              <div>
                <Label htmlFor="edition-number" className="block mb-2 retro-text">Edition Number</Label>
                <Input
                  id="edition-number"
                  type="number"
                  value={edition}
                  onChange={(e) => setEdition(parseInt(e.target.value))}
                  className="w-full bg-[#1a092d] border-[#f7ea5c] text-[#f7ea5c]"
                  min={1}
                />
              </div>
            )}
          </div>
        </div>
        <div>
          <Label className="block mb-2 retro-text">Attributes</Label>
          {attributes.map((attr, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <Input
                value={attr.trait_type}
                onChange={(e) => handleAttributeChange(index, 'trait_type', e.target.value)}
                placeholder="Trait"
                className="flex-1 bg-[#1a092d] border-[#f7ea5c] text-[#f7ea5c]"
              />
              <Input
                value={attr.value}
                onChange={(e) => handleAttributeChange(index, 'value', e.target.value)}
                placeholder="Value"
                className="flex-1 bg-[#1a092d] border-[#f7ea5c] text-[#f7ea5c]"
              />
            </div>
          ))}
          <Button onClick={handleAddAttribute} variant="outline" className="w-full mt-2 retro-btn">
            Add Attribute
          </Button>
        </div>
        <div className="flex justify-end space-x-4">
          <Button onClick={onClose} variant="outline" className="retro-btn">Cancel</Button>
          <Button onClick={handleMint} className="retro-btn">
            <Zap className="w-4 h-4 mr-2" />
            Mint NFT
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}