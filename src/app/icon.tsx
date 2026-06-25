import { ImageResponse } from 'next/og'

export const size = { width: 128, height: 128 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 128,
          height: 128,
          background: '#1C1B18',
          borderRadius: 24,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          paddingLeft: 20,
          paddingBottom: 6,
        }}
      >
        {/* Monogram */}
        <div
          style={{
            color: '#F5F2EC',
            fontSize: 54,
            fontFamily: 'Georgia, serif',
            letterSpacing: 3,
            lineHeight: 1,
            fontWeight: 400,
          }}
        >
          AB
        </div>
        {/* Terracotta accent bar */}
        <div
          style={{
            width: 42,
            height: 5,
            background: '#C85C2D',
            marginTop: 9,
          }}
        />
      </div>
    ),
    size,
  )
}
