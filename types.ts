import { LucideIcon } from 'lucide-react'

export interface ServiceCardProps {
  title: string
  description: string
  Icon: LucideIcon
  gradient?: string
}

export interface FeatureProps {
  text: string
}

export interface StatProps {
  title: string
  description: string
  Icon?: LucideIcon
  iconUrl?: string
}

export interface DetailCardProps {
  title: string
  items: string[]
  Icon: LucideIcon
}
