type RGBColor = [number, number, number]

enum ColorName {
  Red = 'Красный',
  Green = 'Зелёный',
  Blue = 'Синий'
}

const colors: Record<ColorName, RGBColor> = {
  [ColorName.Red]: [255, 0, 0],
  [ColorName.Green]: [0, 128, 0],
  [ColorName.Blue]: [0, 0, 255]
}

function rgbToHex(rgb: RGBColor): string {
  return '#' + rgb.map(channel => channel.toString(16).padStart(2, '0')).join('')
}

function getColor(name: ColorName): { rgb: RGBColor; hex: string } {
  const rgb: RGBColor = [...colors[name]]
  return { rgb, hex: rgbToHex(rgb) }
}

console.log(ColorName.Green, getColor(ColorName.Green))

export {}
