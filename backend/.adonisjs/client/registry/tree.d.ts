/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  bread: {
    categories: typeof routes['bread.categories']
    index: typeof routes['bread.index']
    store: typeof routes['bread.store']
    show: typeof routes['bread.show']
    update: typeof routes['bread.update']
    destroy: typeof routes['bread.destroy']
    toggleActive: typeof routes['bread.toggle_active']
    restore: typeof routes['bread.restore']
  }
  auth: {
    login: typeof routes['auth.login']
  }
  userAuth: {
    register: typeof routes['user_auth.register']
    login: typeof routes['user_auth.login']
    me: typeof routes['user_auth.me']
  }
  gallery: {
    index: typeof routes['gallery.index']
    upload: typeof routes['gallery.upload']
    update: typeof routes['gallery.update']
    destroy: typeof routes['gallery.destroy']
  }
  posts: {
    index: typeof routes['posts.index']
    show: typeof routes['posts.show']
    store: typeof routes['posts.store']
    update: typeof routes['posts.update']
    destroy: typeof routes['posts.destroy']
    showById: typeof routes['posts.show_by_id']
  }
  comments: {
    index: typeof routes['comments.index']
    store: typeof routes['comments.store']
    adminIndex: typeof routes['comments.admin_index']
    updateStatus: typeof routes['comments.update_status']
    destroy: typeof routes['comments.destroy']
  }
  contacts: {
    index: typeof routes['contacts.index']
    store: typeof routes['contacts.store']
    update: typeof routes['contacts.update']
    destroy: typeof routes['contacts.destroy']
  }
}
