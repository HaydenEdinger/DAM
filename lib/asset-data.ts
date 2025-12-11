export interface Asset {
  id: string
  name: string
  type: "image" | "video" | "document" | "audio" | "design"
  thumbnail: string
  tags: string[]
  size: string
  lastModified: string
  author: string
  status: "approved" | "pending" | "in-progress"
}

export interface TagGroup {
  id: string
  name: string
  color: string
  tags: string[]
}

export const tagGroups: TagGroup[] = [
  {
    id: "1",
    name: "Project",
    color: "bg-blue-500",
    tags: ["Marketing", "Product", "Brand", "Social Media", "Website"],
  },
  {
    id: "2",
    name: "File Type",
    color: "bg-emerald-500",
    tags: ["Photography", "Illustration", "Video", "Document", "3D"],
  },
  {
    id: "3",
    name: "Status",
    color: "bg-amber-500",
    tags: ["Approved", "Pending Review", "In Progress", "Archived"],
  },
  {
    id: "4",
    name: "Campaign",
    color: "bg-rose-500",
    tags: ["Q1 Launch", "Summer Sale", "Holiday", "Rebrand", "Event"],
  },
]

export const allTags = tagGroups.flatMap((group) => group.tags)

export const sampleAssets: Asset[] = [
  {
    id: "1",
    name: "Hero Banner Design",
    type: "design",
    thumbnail: "/modern-hero-banner-design.jpg",
    tags: ["Marketing", "Website", "Approved", "Q1 Launch"],
    size: "2.4 MB",
    lastModified: "2 hours ago",
    author: "Sarah Chen",
    status: "approved",
  },
  {
    id: "2",
    name: "Product Showcase Video",
    type: "video",
    thumbnail: "/product-video-thumbnail.png",
    tags: ["Product", "Video", "In Progress", "Summer Sale"],
    size: "124 MB",
    lastModified: "1 day ago",
    author: "Mike Johnson",
    status: "in-progress",
  },
  {
    id: "3",
    name: "Brand Guidelines PDF",
    type: "document",
    thumbnail: "/brand-guidelines-document.jpg",
    tags: ["Brand", "Document", "Approved", "Rebrand"],
    size: "8.2 MB",
    lastModified: "3 days ago",
    author: "Emily Davis",
    status: "approved",
  },
  {
    id: "4",
    name: "Social Media Templates",
    type: "design",
    thumbnail: "/social-media-template-design.jpg",
    tags: ["Social Media", "Illustration", "Pending Review"],
    size: "15.6 MB",
    lastModified: "5 hours ago",
    author: "Alex Turner",
    status: "pending",
  },
  {
    id: "5",
    name: "Office Photography Set",
    type: "image",
    thumbnail: "/office-photography-modern.jpg",
    tags: ["Website", "Photography", "Approved"],
    size: "45.2 MB",
    lastModified: "1 week ago",
    author: "Jessica Lee",
    status: "approved",
  },
  {
    id: "6",
    name: "Event Promo Video",
    type: "video",
    thumbnail: "/event-promo-video-thumbnail.jpg",
    tags: ["Marketing", "Video", "Event", "Pending Review"],
    size: "256 MB",
    lastModified: "2 days ago",
    author: "Chris Martin",
    status: "pending",
  },
  {
    id: "7",
    name: "3D Product Renders",
    type: "design",
    thumbnail: "/3d-product-render.png",
    tags: ["Product", "3D", "In Progress", "Q1 Launch"],
    size: "89 MB",
    lastModified: "4 hours ago",
    author: "David Kim",
    status: "in-progress",
  },
  {
    id: "8",
    name: "Holiday Campaign Assets",
    type: "image",
    thumbnail: "/holiday-campaign-design.jpg",
    tags: ["Marketing", "Photography", "Holiday", "Archived"],
    size: "32.1 MB",
    lastModified: "2 weeks ago",
    author: "Sarah Chen",
    status: "approved",
  },
  {
    id: "9",
    name: "UI Component Library",
    type: "design",
    thumbnail: "/ui-component-library-design-system.jpg",
    tags: ["Product", "Illustration", "Approved", "Rebrand"],
    size: "12.8 MB",
    lastModified: "6 hours ago",
    author: "Emily Davis",
    status: "approved",
  },
  {
    id: "10",
    name: "Team Headshots",
    type: "image",
    thumbnail: "/professional-team-headshots.jpg",
    tags: ["Website", "Photography", "Approved"],
    size: "28.4 MB",
    lastModified: "5 days ago",
    author: "Jessica Lee",
    status: "approved",
  },
  {
    id: "11",
    name: "Podcast Episode Audio",
    type: "audio",
    thumbnail: "/podcast-waveform.png",
    tags: ["Marketing", "Pending Review"],
    size: "67 MB",
    lastModified: "1 day ago",
    author: "Mike Johnson",
    status: "pending",
  },
  {
    id: "12",
    name: "Annual Report Design",
    type: "document",
    thumbnail: "/annual-report-design.jpg",
    tags: ["Brand", "Document", "In Progress"],
    size: "18.9 MB",
    lastModified: "3 hours ago",
    author: "Alex Turner",
    status: "in-progress",
  },
]
