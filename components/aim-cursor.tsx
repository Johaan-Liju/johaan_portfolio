'use client'

import { useEffect, useState } from 'react'
import Crosshair from '@/components/reactbits/crosshair'

// Aimbot-style crosshair: only on mouse/trackpad devices, touch keeps the native behaviour
export function AimCursor() {
  const [finePointer, setFinePointer] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setFinePointer(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  if (!finePointer) return null

  return (
    <Crosshair
      color="#2ee6a6"
      lockColor="#ff3b5c"
      aimAssist
      outline
      hideCursor
      gap={5}
      armLength={8}
      thickness={2}
      opacity={0.95}
      smoothing={0.2}
      showCoordinates={false}
    />
  )
}
