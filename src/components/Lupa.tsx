import { useEffect, useState } from 'react'
import { useT } from '../prefs'
import FocusLens from './FocusLens'

type Props = {
  src: string
  alt: string
  className?: string
  /** Alto máximo de la imagen (en el visor). Sin él, ocupa el ancho disponible. */
  altoMax?: string
  radio?: number
}

/** Focus Lens de React Bits, con la proporción real de cada captura. */
export function Lupa({ src, alt, className, altoMax, radio = 12 }: Props) {
  const t = useT()
  const [proporcion, setProporcion] = useState(16 / 10)

  useEffect(() => {
    const img = new Image()
    img.onload = () => setProporcion(img.naturalWidth / img.naturalHeight)
    img.src = src
  }, [src])

  return (
    <FocusLens
      src={src}
      alt={alt}
      label={`${alt}. ${t({ es: 'Fijar la lupa', en: 'Pin the magnifier' })}`}
      width={altoMax ? `min(100vw - 2rem, 72rem, ${altoMax} * ${proporcion})` : '100%'}
      aspectRatio={String(proporcion)}
      radius={radio}
      diameter={190}
      zoom={2.4}
      showBadge={false}
      className={className}
    />
  )
}
