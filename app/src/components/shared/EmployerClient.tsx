'use client'

import { useEffect, useState } from 'react'
import { employersService } from '@/_services/client/employers.service'
import type { Locale } from '@/types/common'

interface Props {
  id: string
  locale: Locale
}

export default function EmployerClient({ id, locale }: Props) {
  const [name, setName] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    employersService
      .get(locale)
      .then((employers) => active && setName(employers[id] ?? null))
      .catch(() => undefined)

    return () => {
      active = false
    }
  }, [id, locale])

  return <>{name}</>
}
