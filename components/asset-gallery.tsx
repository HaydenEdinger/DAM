"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AssetCard } from "@/components/asset-card"
import { sampleAssets } from "@/lib/asset-data"
import { Search, Grid3X3, List, Upload, FolderPlus, X, Download, Trash2, Tag } from "lucide-react"

interface AssetGalleryProps {
  selectedTags: string[]
  onTagToggle: (tag: string) => void
}

type SortOption = "name" | "date" | "size" | "type"
type FilterType = "all" | "image" | "video" | "document" | "audio" | "design"

export function AssetGallery({ selectedTags, onTagToggle }: AssetGalleryProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState<SortOption>("date")
  const [filterType, setFilterType] = useState<FilterType>("all")
  const [selectedAssets, setSelectedAssets] = useState<string[]>([])

  const filteredAssets = useMemo(() => {
    let assets = [...sampleAssets]

    // Filter by search query
    if (searchQuery) {
      assets = assets.filter(
        (asset) =>
          asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          asset.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
      )
    }

    // Filter by selected tags
    if (selectedTags.length > 0) {
      assets = assets.filter((asset) => selectedTags.some((tag) => asset.tags.includes(tag)))
    }

    // Filter by type
    if (filterType !== "all") {
      assets = assets.filter((asset) => asset.type === filterType)
    }

    // Sort
    assets.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name)
        case "size":
          return Number.parseFloat(a.size) - Number.parseFloat(b.size)
        case "type":
          return a.type.localeCompare(b.type)
        default:
          return 0
      }
    })

    return assets
  }, [searchQuery, selectedTags, filterType, sortBy])

  const handleSelectAsset = (id: string) => {
    setSelectedAssets((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]))
  }

  const handleSelectAll = () => {
    if (selectedAssets.length === filteredAssets.length) {
      setSelectedAssets([])
    } else {
      setSelectedAssets(filteredAssets.map((a) => a.id))
    }
  }

  const clearSelection = () => setSelectedAssets([])

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <header className="px-6 py-4 border-b border-border bg-background">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold">Asset Library</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {filteredAssets.length} assets {selectedTags.length > 0 && `• Filtered by ${selectedTags.length} tags`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <FolderPlus className="w-4 h-4" />
              New Folder
            </Button>
            <Button className="gap-2 bg-primary hover:bg-primary/90">
              <Upload className="w-4 h-4" />
              Upload
            </Button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search assets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-secondary border-none"
            />
          </div>

          <Select value={filterType} onValueChange={(v) => setFilterType(v as FilterType)}>
            <SelectTrigger className="w-32 bg-secondary border-none">
              <SelectValue placeholder="All types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              <SelectItem value="image">Images</SelectItem>
              <SelectItem value="video">Videos</SelectItem>
              <SelectItem value="document">Documents</SelectItem>
              <SelectItem value="audio">Audio</SelectItem>
              <SelectItem value="design">Designs</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
            <SelectTrigger className="w-32 bg-secondary border-none">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Last modified</SelectItem>
              <SelectItem value="name">Name</SelectItem>
              <SelectItem value="size">Size</SelectItem>
              <SelectItem value="type">Type</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center border border-border rounded-lg p-0.5">
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("list")}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Active tag filters */}
        {selectedTags.length > 0 && (
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {selectedTags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="gap-1 cursor-pointer hover:bg-secondary/80"
                onClick={() => onTagToggle(tag)}
              >
                {tag}
                <X className="w-3 h-3" />
              </Badge>
            ))}
          </div>
        )}
      </header>

      {/* Selection toolbar */}
      {selectedAssets.length > 0 && (
        <div className="px-6 py-3 bg-primary/10 border-b border-primary/20 flex items-center gap-4">
          <Button variant="ghost" size="sm" className="gap-2" onClick={handleSelectAll}>
            {selectedAssets.length === filteredAssets.length ? "Deselect all" : "Select all"}
          </Button>
          <span className="text-sm font-medium">{selectedAssets.length} selected</span>
          <div className="flex-1" />
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Tag className="w-4 h-4" />
            Add Tags
          </Button>
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Download
          </Button>
          <Button variant="outline" size="sm" className="gap-2 text-destructive hover:text-destructive bg-transparent">
            <Trash2 className="w-4 h-4" />
            Delete
          </Button>
          <Button variant="ghost" size="sm" onClick={clearSelection}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* Asset grid/list */}
      <div className="flex-1 overflow-auto p-6">
        {filteredAssets.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-medium text-lg">No assets found</h3>
            <p className="text-muted-foreground mt-1 max-w-sm">
              Try adjusting your search or filters to find what you're looking for.
            </p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredAssets.map((asset) => (
              <AssetCard
                key={asset.id}
                asset={asset}
                isSelected={selectedAssets.includes(asset.id)}
                onSelect={handleSelectAsset}
                onTagClick={onTagToggle}
                viewMode="grid"
              />
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center gap-4 px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              <div className="w-16" />
              <div className="flex-1">Name</div>
              <div className="w-20">Size</div>
              <div className="w-24">Modified</div>
              <div className="w-24">Author</div>
              <div className="w-8" />
            </div>
            {filteredAssets.map((asset) => (
              <AssetCard
                key={asset.id}
                asset={asset}
                isSelected={selectedAssets.includes(asset.id)}
                onSelect={handleSelectAsset}
                onTagClick={onTagToggle}
                viewMode="list"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
