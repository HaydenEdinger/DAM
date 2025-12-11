"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Asset } from "@/lib/asset-data"
import {
  MoreHorizontal,
  Download,
  Share2,
  Pencil,
  Trash2,
  Star,
  Eye,
  Copy,
  FileImage,
  FileVideo,
  FileText,
  FileAudio,
  Layers,
} from "lucide-react"

interface AssetCardProps {
  asset: Asset
  isSelected: boolean
  onSelect: (id: string) => void
  onTagClick: (tag: string) => void
  viewMode: "grid" | "list"
}

const typeIcons = {
  image: FileImage,
  video: FileVideo,
  document: FileText,
  audio: FileAudio,
  design: Layers,
}

const statusColors = {
  approved: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  pending: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  "in-progress": "bg-blue-500/20 text-blue-400 border-blue-500/30",
}

export function AssetCard({ asset, isSelected, onSelect, onTagClick, viewMode }: AssetCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const TypeIcon = typeIcons[asset.type]

  if (viewMode === "list") {
    return (
      <div
        className={cn(
          "flex items-center gap-4 p-3 rounded-lg border border-border bg-card hover:bg-secondary/50 transition-colors cursor-pointer group",
          isSelected && "border-primary bg-primary/5",
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex items-center gap-3">
          <Checkbox
            checked={isSelected}
            onCheckedChange={() => onSelect(asset.id)}
            className="border-muted-foreground data-[state=checked]:bg-primary"
          />
          <div className="w-12 h-12 rounded-md overflow-hidden bg-secondary relative flex-shrink-0">
            <Image src={asset.thumbnail || "/placeholder.svg"} alt={asset.name} fill className="object-cover" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <TypeIcon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span className="font-medium truncate">{asset.name}</span>
            <Badge variant="outline" className={cn("text-xs border", statusColors[asset.status])}>
              {asset.status}
            </Badge>
          </div>
          <div className="flex items-center gap-2 mt-1">
            {asset.tags.slice(0, 3).map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs cursor-pointer hover:bg-secondary/80"
                onClick={(e) => {
                  e.stopPropagation()
                  onTagClick(tag)
                }}
              >
                {tag}
              </Badge>
            ))}
            {asset.tags.length > 3 && <span className="text-xs text-muted-foreground">+{asset.tags.length - 3}</span>}
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <span className="w-20">{asset.size}</span>
          <span className="w-24">{asset.lastModified}</span>
          <span className="w-24 truncate">{asset.author}</span>
        </div>

        <AssetActions asset={asset} />
      </div>
    )
  }

  return (
    <div
      className={cn(
        "group relative rounded-xl border border-border bg-card overflow-hidden hover:border-primary/50 transition-all cursor-pointer",
        isSelected && "border-primary ring-1 ring-primary",
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[4/3] bg-secondary">
        <Image src={asset.thumbnail || "/placeholder.svg"} alt={asset.name} fill className="object-cover" />

        <div
          className={cn(
            "absolute inset-0 bg-black/60 flex items-center justify-center gap-2 transition-opacity",
            isHovered ? "opacity-100" : "opacity-0",
          )}
        >
          <Button size="icon" variant="secondary" className="h-9 w-9">
            <Eye className="w-4 h-4" />
          </Button>
          <Button size="icon" variant="secondary" className="h-9 w-9">
            <Download className="w-4 h-4" />
          </Button>
          <Button size="icon" variant="secondary" className="h-9 w-9">
            <Share2 className="w-4 h-4" />
          </Button>
        </div>

        <div className="absolute top-3 left-3">
          <Checkbox
            checked={isSelected}
            onCheckedChange={() => onSelect(asset.id)}
            className={cn(
              "border-white/50 bg-black/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-opacity",
              isHovered || isSelected ? "opacity-100" : "opacity-0",
            )}
          />
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-2">
          <Badge variant="outline" className={cn("text-xs border backdrop-blur-sm", statusColors[asset.status])}>
            {asset.status}
          </Badge>
        </div>

        <div className="absolute bottom-3 left-3">
          <div className={cn("flex items-center gap-1.5 px-2 py-1 rounded-md bg-black/50 backdrop-blur-sm")}>
            <TypeIcon className="w-3.5 h-3.5 text-white/80" />
            <span className="text-xs text-white/80 capitalize">{asset.type}</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-medium truncate text-card-foreground">{asset.name}</h3>
            <p className="text-sm text-muted-foreground mt-0.5">
              {asset.size} • {asset.lastModified}
            </p>
          </div>
          <AssetActions asset={asset} />
        </div>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {asset.tags.slice(0, 3).map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="text-xs cursor-pointer hover:bg-secondary/80"
              onClick={(e) => {
                e.stopPropagation()
                onTagClick(tag)
              }}
            >
              {tag}
            </Badge>
          ))}
          {asset.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{asset.tags.length - 3}
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}

function AssetActions({ asset }: { asset: Asset }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem>
          <Eye className="w-4 h-4 mr-2" />
          Preview
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Download className="w-4 h-4 mr-2" />
          Download
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Share2 className="w-4 h-4 mr-2" />
          Share
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Copy className="w-4 h-4 mr-2" />
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Star className="w-4 h-4 mr-2" />
          Add to Favorites
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Pencil className="w-4 h-4 mr-2" />
          Edit Details
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive focus:text-destructive">
          <Trash2 className="w-4 h-4 mr-2" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
