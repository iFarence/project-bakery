import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Post from '#models/post'
// import User from '#models/user'

export default class Comment extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare postId: number

  @column()
  declare userId: number | null

  @column()
  declare username: string | null

  @column()
  declare email: string | null

  @column()
  declare body: string

  @column()
  declare status: 'pending' | 'approved' | 'rejected'

  @belongsTo(() => Post)
  declare post: BelongsTo<typeof Post>

  // @belongsTo(() => User)
  // declare user: BelongsTo<typeof User>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
