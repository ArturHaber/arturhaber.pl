import { NextResponse } from 'next/server'
import type { ApiError, ApiSuccess } from '@/types/api'

export const apiSuccess = <T>(data: T, { status = 200 } = {}) => NextResponse.json<ApiSuccess<T>>({ data }, { status })

export const apiError = <V = unknown>(status: number, title: string, detail: string, violations: V[] = []) =>
  NextResponse.json<ApiError<V>>({ error: { status, title, detail, violations } }, { status })
