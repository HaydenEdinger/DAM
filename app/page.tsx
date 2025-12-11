"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { AssetGallery } from "@/components/asset-gallery"

export default function AssetLibraryPage() {
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  const handleClearTags = () => {
    setSelectedTags([])
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar selectedTags={selectedTags} onTagToggle={handleTagToggle} onClearTags={handleClearTags} />
      <AssetGallery selectedTags={selectedTags} onTagToggle={handleTagToggle} />
    </div>
  )
}
