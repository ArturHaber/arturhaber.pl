export interface ApiSuccess<T> {
  data: T
}

export interface ApiError<V = unknown> {
  error: {
    status: number
    title: string
    detail: string
    violations: V[]
  }
}

export type ApiResponse<T, V = unknown> = ApiSuccess<T> | ApiError<V>
