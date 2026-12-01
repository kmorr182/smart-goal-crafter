import type { ThemeColor } from 'serious-component-library'

export interface BadgeImageData {
  label: string
  year: number
  themeColor: ThemeColor
}

const IMAGE_SIZE = 600

/** Canvas can't read `var(--...)` directly. This bridges it via a throwaway, never-visible element
 * read with getComputedStyle. The brand tile palette is the same in every theme, so this is
 * safe to call regardless of the page's current light/dark state. */
function resolveThemeColor(themeColor: ThemeColor): string {
  const probe = document.createElement('span')
  probe.style.color = `var(--ruk-color-tile-${themeColor})`
  probe.style.position = 'fixed'
  probe.style.visibility = 'hidden'
  document.body.appendChild(probe)
  const resolved = getComputedStyle(probe).color
  probe.remove()
  return resolved
}

function drawPlaceholderStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, color: string) {
  const points = 5
  const innerRadius = radius * 0.45
  ctx.beginPath()
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? radius : innerRadius
    const angle = (Math.PI / points) * i - Math.PI / 2
    const x = cx + r * Math.cos(angle)
    const y = cy + r * Math.sin(angle)
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const words = text.split(' ')
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word
    if (line && ctx.measureText(testLine).width > maxWidth) {
      lines.push(line)
      line = word
    } else {
      line = testLine
    }
  }
  if (line) lines.push(line)
  const startY = y - ((lines.length - 1) * lineHeight) / 2
  lines.forEach((l, i) => ctx.fillText(l, x, startY + i * lineHeight))
}

/** Renders badge data onto a detached offscreen canvas and resolves a PNG Blob. The placeholder
 * glyph (a drawn star) and layout here are deliberately simple, per-badge art comes later, and
 * BADGES (src/data/badges.ts) is the one place that'll need to change to use it. */
export async function generateBadgeImage(data: BadgeImageData): Promise<Blob> {
  const canvas = document.createElement('canvas')
  canvas.width = IMAGE_SIZE
  canvas.height = IMAGE_SIZE
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D context is not available')

  const backgroundColor = resolveThemeColor(data.themeColor)
  ctx.fillStyle = backgroundColor
  ctx.fillRect(0, 0, IMAGE_SIZE, IMAGE_SIZE)

  drawPlaceholderStar(ctx, IMAGE_SIZE / 2, IMAGE_SIZE / 2 - 60, 110, '#ffffff')

  ctx.textAlign = 'center'
  ctx.fillStyle = '#ffffff'
  ctx.font = "bold 44px 'Karla', system-ui, sans-serif"
  wrapText(ctx, data.label, IMAGE_SIZE / 2, IMAGE_SIZE / 2 + 140, IMAGE_SIZE - 80, 52)

  ctx.font = "28px 'Karla', system-ui, sans-serif"
  ctx.fillText(`Goal Bingo · ${data.year}`, IMAGE_SIZE / 2, IMAGE_SIZE - 60)

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob)
      else reject(new Error('Could not generate the badge image'))
    }, 'image/png')
  })
}

/** Convenience wrapper for the Web Share API path, which needs a File rather than a Blob. */
export async function generateBadgeImageFile(data: BadgeImageData, filename: string): Promise<File> {
  const blob = await generateBadgeImage(data)
  return new File([blob], filename, { type: 'image/png' })
}
