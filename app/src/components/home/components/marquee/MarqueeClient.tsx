'use client'

import { Splide, SplideSlide } from '@/_helpers/client/splide'
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll'
import '@splidejs/react-splide/css/core'

interface Props {
  items: string[]
}

const SPEED = 0.35

export default function MarqueeClient({ items }: Props) {
  const words = items.length < 8 ? [...items, ...items] : items

  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-line py-6 select-none md:py-8">
      <Splide
        extensions={{ AutoScroll }}
        options={{
          type: 'loop',
          drag: 'free',
          autoWidth: true,
          arrows: false,
          pagination: false,
          keyboard: false,
          gap: 0,
          autoScroll: { speed: SPEED, pauseOnHover: false, pauseOnFocus: false },
          reducedMotion: { autoScroll: false },
        }}
        tag="div"
      >
        {words.map((word, index) => (
          <SplideSlide key={`${word}-${index}`}>
            <span className="flex items-center font-serif text-statement leading-none whitespace-nowrap italic">
              <span className="px-6 md:px-10">{word}</span>
              <span className="text-accent not-italic">✦</span>
            </span>
          </SplideSlide>
        ))}
      </Splide>
    </div>
  )
}
