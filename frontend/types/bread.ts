export interface Bread {
  id: number
  name: string
  category: string
  price: number
  stock: number
  imageUrl: string | null
  description: string | null
  isActive: boolean
  deletedBy: string | null
  deletedAt: string | null
}
