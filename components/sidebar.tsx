"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { tagGroups, type TagGroup } from "@/lib/asset-data"
import {
  Search,
  FolderOpen,
  Clock,
  Star,
  Trash2,
  ChevronDown,
  ChevronRight,
  Plus,
  Settings,
  HelpCircle,
  Layers,
} from "lucide-react"

interface SidebarProps {
  selectedTags: string[]
  onTagToggle: (tag: string) => void
  onClearTags: () => void
}

export function Sidebar({ selectedTags, onTagToggle, onClearTags }: SidebarProps) {
  const [expandedGroups, setExpandedGroups] = useState<string[]>(tagGroups.map((g) => g.id))
  const [searchQuery, setSearchQuery] = useState("")

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) => (prev.includes(groupId) ? prev.filter((id) => id !== groupId) : [...prev, groupId]))
  }

  const filteredTagGroups = tagGroups
    .map((group) => ({
      ...group,
      tags: group.tags.filter((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
    }))
    .filter((group) => group.tags.length > 0)

  return (
    <aside className="w-64 border-r border-border bg-sidebar flex flex-col h-screen">
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Layers className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-semibold text-lg">AssetHub</span>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-sidebar-accent border-none"
          />
        </div>
      </div>

      <ScrollArea className="flex-1 px-2">
        <div className="py-2">
          <nav className="space-y-1">
            <Button variant="ghost" className="w-full justify-start gap-2 text-sidebar-foreground">
              <FolderOpen className="w-4 h-4" />
              All Assets
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start gap-2 text-muted-foreground hover:text-sidebar-foreground"
            >
              <Clock className="w-4 h-4" />
              Recent
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start gap-2 text-muted-foreground hover:text-sidebar-foreground"
            >
              <Star className="w-4 h-4" />
              Favorites
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start gap-2 text-muted-foreground hover:text-sidebar-foreground"
            >
              <Trash2 className="w-4 h-4" />
              Trash
            </Button>
          </nav>
        </div>

        <div className="py-4">
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Smart Tags</span>
            {selectedTags.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="h-6 text-xs text-primary hover:text-primary"
                onClick={onClearTags}
              >
                Clear ({selectedTags.length})
              </Button>
            )}
          </div>

          <div className="space-y-1">
            {filteredTagGroups.map((group) => (
              <TagGroupSection
                key={group.id}
                group={group}
                expanded={expandedGroups.includes(group.id)}
                onToggle={() => toggleGroup(group.id)}
                selectedTags={selectedTags}
                onTagToggle={onTagToggle}
              />
            ))}
          </div>
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-border space-y-1">
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-muted-foreground hover:text-sidebar-foreground"
        >
          <Settings className="w-4 h-4" />
          Settings
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-muted-foreground hover:text-sidebar-foreground"
        >
          <HelpCircle className="w-4 h-4" />
          Help & Support
        </Button>
      </div>
    </aside>
  )
}

interface TagGroupSectionProps {
  group: TagGroup
  expanded: boolean
  onToggle: () => void
  selectedTags: string[]
  onTagToggle: (tag: string) => void
}

function TagGroupSection({ group, expanded, onToggle, selectedTags, onTagToggle }: TagGroupSectionProps) {
  const selectedCount = group.tags.filter((tag) => selectedTags.includes(tag)).length

  return (
    <div>
      <Button
        variant="ghost"
        className="w-full justify-start gap-2 text-sidebar-foreground h-8 px-2"
        onClick={onToggle}
      >
        {expanded ? (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        )}
        <div className={cn("w-2 h-2 rounded-full", group.color)} />
        <span className="flex-1 text-left text-sm">{group.name}</span>
        {selectedCount > 0 && (
          <Badge variant="secondary" className="h-5 px-1.5 text-xs">
            {selectedCount}
          </Badge>
        )}
      </Button>

      {expanded && (
        <div className="ml-6 space-y-0.5 mt-1">
          {group.tags.map((tag) => (
            <div
              key={tag}
              className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-sidebar-accent cursor-pointer"
              onClick={() => onTagToggle(tag)}
            >
              <Checkbox
                checked={selectedTags.includes(tag)}
                className="border-muted-foreground data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <span className="text-sm text-muted-foreground">{tag}</span>
            </div>
          ))}
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start gap-2 text-muted-foreground hover:text-sidebar-foreground h-7 px-2"
          >
            <Plus className="w-3 h-3" />
            <span className="text-xs">Add tag</span>
          </Button>
        </div>
      )}
    </div>
  )
}
