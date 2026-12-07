import { ImageResponse } from 'next/og'

export const alt = 'Artur Haber – Frontend Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 80,
        background: '#f4f1ea',
        color: '#171614',
      }}
    >
      <div style={{ display: 'flex', fontSize: 24, letterSpacing: 4, textTransform: 'uppercase', color: '#5c5850' }}>
        arturhaber.pl
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 128, lineHeight: 1, letterSpacing: -4 }}>Artur Haber</div>
        <div style={{ display: 'flex', width: 480, height: 3, background: '#8a671a', marginTop: 36 }} />
        <div style={{ fontSize: 44, marginTop: 36, color: '#5c5850' }}>Frontend Developer</div>
      </div>
    </div>,
    size,
  )
}
