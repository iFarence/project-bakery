import type { HttpContext } from '@adonisjs/core/http'
import { unlink, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import app from '@adonisjs/core/services/app'
import Gallery from '#models/gallery'

const GALLERY_DIR = app.publicPath('gallery')

export default class GalleryController {
  private async ensureDir() {
    if (!existsSync(GALLERY_DIR)) {
      await mkdir(GALLERY_DIR, { recursive: true })
    }
  }

  async index({ response }: HttpContext) {
    const galleries = await Gallery.query().orderBy('created_at', 'asc')
    return response.json(galleries)
  }

  async upload({ request, response }: HttpContext) {
    await this.ensureDir()

    const name = request.input('name', '').trim()
    if (!name) return response.badRequest({ message: 'Nama foto wajib diisi' })

    const image = request.file('image', {
      size: '5mb',
      extnames: ['jpg', 'jpeg', 'png', 'webp'],
    })

    if (!image) return response.badRequest({ message: 'No file uploaded' })
    if (!image.isValid) return response.badRequest({ errors: image.errors })

    const filename = `${randomUUID()}.${image.extname}`
    await image.move(GALLERY_DIR, { name: filename, overwrite: true })

    const gallery = await Gallery.create({ name, filename })
    return response.json(gallery)
  }

  async update({ params, request, response }: HttpContext) {
    const gallery = await Gallery.find(params.id)
    if (!gallery) return response.notFound({ message: 'Foto tidak ditemukan' })

    const name = request.input('name', '').trim()
    if (name) gallery.name = name

    const image = request.file('image', {
      size: '5mb',
      extnames: ['jpg', 'jpeg', 'png', 'webp'],
    })

    if (image) {
      if (!image.isValid) return response.badRequest({ errors: image.errors })

      const oldPath = join(GALLERY_DIR, gallery.filename)
      if (existsSync(oldPath)) await unlink(oldPath)

      const filename = `${randomUUID()}.${image.extname}`
      await image.move(GALLERY_DIR, { name: filename, overwrite: true })
      gallery.filename = filename
    }

    await gallery.save()
    return response.json(gallery)
  }

  async destroy({ params, response }: HttpContext) {
    const gallery = await Gallery.find(params.id)
    if (!gallery) return response.notFound({ message: 'Foto tidak ditemukan' })

    const filepath = join(GALLERY_DIR, gallery.filename)
    if (existsSync(filepath)) await unlink(filepath)

    await gallery.delete()
    return response.json({ deleted: params.id })
  }
}
