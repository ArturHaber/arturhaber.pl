import type { Locale } from '@/types/common'
import { getDictionary } from '@/i18n/getDictionary'
import Detail from '@/components/privacy/Detail'

export default function Page({ locale }: { locale: Locale }) {
  return <Detail dictionary={getDictionary(locale)} />
}
