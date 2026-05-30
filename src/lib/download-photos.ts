import JSZip from 'jszip'

export type DownloadablePhoto = {
  id: string
  src: string
  alt: string
}

function safeFilename(name: string) {
  return name.replace(/[<>:"/\\|?*]/g, '_').replace(/\s+/g, '_').slice(0, 80) || 'photo'
}

function extFromBlob(blob: Blob) {
  if (blob.type === 'image/png') return 'png'
  if (blob.type === 'image/webp') return 'webp'
  if (blob.type === 'image/jpeg') return 'jpg'
  return 'jpg'
}

async function fetchPhotoBlob(src: string): Promise<Blob> {
  const res = await fetch(src)
  if (!res.ok) {
    throw new Error(`fetch failed: ${res.status}`)
  }
  return res.blob()
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.setTimeout(() => URL.revokeObjectURL(url), 2000)
}

/** 将多张照片打包为 ZIP，一次下载（避免浏览器拦截连续多次下载） */
export async function downloadPhotosAsZip(
  photos: DownloadablePhoto[],
  zipBaseName = '所选照片'
) {
  if (photos.length === 0) return

  if (photos.length === 1) {
    const photo = photos[0]
    const blob = await fetchPhotoBlob(photo.src)
    triggerBlobDownload(blob, `${safeFilename(photo.alt)}.${extFromBlob(blob)}`)
    return
  }

  const zip = new JSZip()
  const usedNames = new Set<string>()

  const results = await Promise.all(
    photos.map(async (photo, index) => {
      try {
        const blob = await fetchPhotoBlob(photo.src)
        const ext = extFromBlob(blob)
        let base = `${String(index + 1).padStart(2, '0')}-${safeFilename(photo.alt)}`
        while (usedNames.has(`${base}.${ext}`)) {
          base = `${base}_${photo.id}`
        }
        const filename = `${base}.${ext}`
        usedNames.add(filename)
        return { filename, blob } as const
      } catch {
        return null
      }
    })
  )

  const added = results.filter((r): r is { filename: string; blob: Blob } => r !== null)
  if (added.length === 0) {
    throw new Error('无法获取图片资源，请稍后重试')
  }

  for (const { filename, blob } of added) {
    zip.file(filename, blob)
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' })
  const stamp = new Date().toISOString().slice(0, 10)
  triggerBlobDownload(zipBlob, `${zipBaseName}-${stamp}.zip`)
}
