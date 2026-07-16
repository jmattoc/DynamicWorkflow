import type { ElementType } from 'react'

/**
 * Normaliza imports de íconos MUI cuando el bundler entrega módulos ESM.
 */
export function resolveMuiIcon(iconModule: unknown): ElementType {
  const candidate = iconModule as { default?: ElementType } | ElementType | null | undefined

  if (typeof candidate === 'function' || typeof candidate === 'object') {
    const defaultExport = (candidate as { default?: ElementType })?.default
    return (defaultExport ?? candidate) as ElementType
  }

  return 'span'
}
