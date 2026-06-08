import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'breads'

  async up() {
    this.schema.alterTable(this.tableName, (table) => {
      table.string('deleted_by').nullable()
      table.timestamp('deleted_at').nullable()
    })
  }

  async down() {
    this.schema.alterTable(this.tableName, (table) => {
      table.dropColumn('deleted_by')
      table.dropColumn('deleted_at')
    })
  }
}
