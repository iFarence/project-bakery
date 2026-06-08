import type { HttpContext } from '@adonisjs/core/http'
import Comment from '#models/comment'
import Post from '#models/post'

export default class CommentsController {
  async index({ params, response }: HttpContext) {
    try {
      const post = await Post.findByOrFail('slug', params.slug)
      const comments = await Comment.query()
        .where('post_id', post.id)
        .where('status', 'approved')
        .orderBy('created_at', 'asc')

      return response.json(
        comments.map((c) => ({
          id: c.id,
          body: c.body,
          createdAt: c.createdAt,
          user: { name: c.username ?? 'Anonim' },
        }))
      )
    } catch (error) {
      const err = error as Error
      return response.status(500).json({ message: err.message })
    }
  }

  async store({ params, request, response }: HttpContext) {
    try {
      const post = await Post.findByOrFail('slug', params.slug)
      const body = request.input('body', '').trim()
      const username = request.input('username', '').trim()
      const email = request.input('email', '').trim()

      if (!username) {
        return response.status(400).json({ message: 'Username wajib diisi.' })
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return response.status(400).json({ message: 'Email tidak valid.' })
      }
      if (!body || body.length < 3) {
        return response.status(400).json({ message: 'Komentar terlalu pendek.' })
      }

      const comment = await Comment.create({
        postId: post.id,
        userId: null,
        username,
        email,
        body,
        status: 'pending',
      })

      return response
        .status(201)
        .json({ message: 'Komentar dikirim, menunggu persetujuan admin.', id: comment.id })
    } catch (error) {
      const err = error as Error
      return response.status(500).json({ message: err.message })
    }
  }

  async adminIndex({ response }: HttpContext) {
    try {
      const comments = await Comment.query().preload('post').orderBy('created_at', 'desc')

      return response.json(
        comments.map((c) => ({
          id: c.id,
          body: c.body,
          status: c.status,
          createdAt: c.createdAt,
          user: { name: c.username ?? 'Anonim', email: c.email ?? '-' },
          post: { title: c.post.title, slug: c.post.slug },
        }))
      )
    } catch (error) {
      const err = error as Error
      return response.status(500).json({ message: err.message })
    }
  }

  async updateStatus({ params, request, response }: HttpContext) {
    try {
      const comment = await Comment.findOrFail(params.id)
      const status = request.input('status') as 'approved' | 'rejected'

      if (!['approved', 'rejected'].includes(status)) {
        return response.status(400).json({ message: 'Status tidak valid.' })
      }

      comment.status = status
      await comment.save()

      return response.json({
        message: `Komentar ${status}.`,
        id: comment.id,
        status: comment.status,
      })
    } catch (error) {
      const err = error as Error
      return response.status(500).json({ message: err.message })
    }
  }

  async destroy({ params, response }: HttpContext) {
    try {
      const comment = await Comment.findOrFail(params.id)
      await comment.delete()
      return response.json({ message: 'Komentar dihapus.' })
    } catch (error) {
      const err = error as Error
      return response.status(500).json({ message: err.message })
    }
  }
}
