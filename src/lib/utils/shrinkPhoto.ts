const MAX_SIDE = 1600

/** Phone photos are huge. A smaller JPEG uploads quickly and is plenty for the 3D service. */
export async function shrinkPhoto(file: File): Promise<Blob> {
  const image = await createImageBitmap(file)
  const scale = Math.min(1, MAX_SIDE / Math.max(image.width, image.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(image.width * scale)
  canvas.height = Math.round(image.height * scale)
  const context = canvas.getContext('2d')
  if (!context) throw new Error('This browser cannot read the photo.')
  // Transparent PNGs would otherwise turn black in JPEG.
  context.fillStyle = '#fff'
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.drawImage(image, 0, 0, canvas.width, canvas.height)
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      blob => (blob ? resolve(blob) : reject(new Error('This photo could not be read.'))),
      'image/jpeg',
      0.9
    )
  })
}
