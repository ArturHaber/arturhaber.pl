import type { Locale } from '@/types/common'
import Detail from '@/components/home/Detail'

export default function Page({ locale }: { locale: Locale }) {
  return <Detail locale={locale} />
}
