export interface Experience {
  id: string
  role: string
  location: string

  startDate: string

  endDate: string | null
  description: string
  technologies: string[]
  draft: boolean
}
