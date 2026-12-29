export interface Profile {
  fullName: string
  role: string
  experienceSince: number
  summary: string
  about: string[]
  currentFocus: {
    description: string
  }

  photo: { src: string; width: number; height: number } | null

  cv: string | null

  draft: string[]
}
