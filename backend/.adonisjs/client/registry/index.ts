/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

const placeholder: any = {}

const routes = {
  'bread.categories': {
    methods: ["GET","HEAD"],
    pattern: '/breads/categories',
    tokens: [{"old":"/breads/categories","type":0,"val":"breads","end":""},{"old":"/breads/categories","type":0,"val":"categories","end":""}],
    types: placeholder as Registry['bread.categories']['types'],
  },
  'bread.index': {
    methods: ["GET","HEAD"],
    pattern: '/breads',
    tokens: [{"old":"/breads","type":0,"val":"breads","end":""}],
    types: placeholder as Registry['bread.index']['types'],
  },
  'bread.store': {
    methods: ["POST"],
    pattern: '/breads',
    tokens: [{"old":"/breads","type":0,"val":"breads","end":""}],
    types: placeholder as Registry['bread.store']['types'],
  },
  'bread.show': {
    methods: ["GET","HEAD"],
    pattern: '/breads/:id',
    tokens: [{"old":"/breads/:id","type":0,"val":"breads","end":""},{"old":"/breads/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['bread.show']['types'],
  },
  'bread.update': {
    methods: ["POST"],
    pattern: '/breads/:id/update',
    tokens: [{"old":"/breads/:id/update","type":0,"val":"breads","end":""},{"old":"/breads/:id/update","type":1,"val":"id","end":""},{"old":"/breads/:id/update","type":0,"val":"update","end":""}],
    types: placeholder as Registry['bread.update']['types'],
  },
  'bread.destroy': {
    methods: ["DELETE"],
    pattern: '/breads/:id',
    tokens: [{"old":"/breads/:id","type":0,"val":"breads","end":""},{"old":"/breads/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['bread.destroy']['types'],
  },
  'bread.toggle_active': {
    methods: ["POST"],
    pattern: '/breads/:id/toggle',
    tokens: [{"old":"/breads/:id/toggle","type":0,"val":"breads","end":""},{"old":"/breads/:id/toggle","type":1,"val":"id","end":""},{"old":"/breads/:id/toggle","type":0,"val":"toggle","end":""}],
    types: placeholder as Registry['bread.toggle_active']['types'],
  },
  'bread.restore': {
    methods: ["POST"],
    pattern: '/breads/:id/restore',
    tokens: [{"old":"/breads/:id/restore","type":0,"val":"breads","end":""},{"old":"/breads/:id/restore","type":1,"val":"id","end":""},{"old":"/breads/:id/restore","type":0,"val":"restore","end":""}],
    types: placeholder as Registry['bread.restore']['types'],
  },
  'auth.login': {
    methods: ["POST"],
    pattern: '/login',
    tokens: [{"old":"/login","type":0,"val":"login","end":""}],
    types: placeholder as Registry['auth.login']['types'],
  },
  'user_auth.register': {
    methods: ["POST"],
    pattern: '/user/register',
    tokens: [{"old":"/user/register","type":0,"val":"user","end":""},{"old":"/user/register","type":0,"val":"register","end":""}],
    types: placeholder as Registry['user_auth.register']['types'],
  },
  'user_auth.login': {
    methods: ["POST"],
    pattern: '/user/login',
    tokens: [{"old":"/user/login","type":0,"val":"user","end":""},{"old":"/user/login","type":0,"val":"login","end":""}],
    types: placeholder as Registry['user_auth.login']['types'],
  },
  'user_auth.me': {
    methods: ["GET","HEAD"],
    pattern: '/user/me',
    tokens: [{"old":"/user/me","type":0,"val":"user","end":""},{"old":"/user/me","type":0,"val":"me","end":""}],
    types: placeholder as Registry['user_auth.me']['types'],
  },
  'gallery.index': {
    methods: ["GET","HEAD"],
    pattern: '/gallery',
    tokens: [{"old":"/gallery","type":0,"val":"gallery","end":""}],
    types: placeholder as Registry['gallery.index']['types'],
  },
  'gallery.upload': {
    methods: ["POST"],
    pattern: '/gallery/upload',
    tokens: [{"old":"/gallery/upload","type":0,"val":"gallery","end":""},{"old":"/gallery/upload","type":0,"val":"upload","end":""}],
    types: placeholder as Registry['gallery.upload']['types'],
  },
  'gallery.update': {
    methods: ["POST"],
    pattern: '/gallery/:id/update',
    tokens: [{"old":"/gallery/:id/update","type":0,"val":"gallery","end":""},{"old":"/gallery/:id/update","type":1,"val":"id","end":""},{"old":"/gallery/:id/update","type":0,"val":"update","end":""}],
    types: placeholder as Registry['gallery.update']['types'],
  },
  'gallery.destroy': {
    methods: ["DELETE"],
    pattern: '/gallery/:id',
    tokens: [{"old":"/gallery/:id","type":0,"val":"gallery","end":""},{"old":"/gallery/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['gallery.destroy']['types'],
  },
  'posts.index': {
    methods: ["GET","HEAD"],
    pattern: '/posts',
    tokens: [{"old":"/posts","type":0,"val":"posts","end":""}],
    types: placeholder as Registry['posts.index']['types'],
  },
  'posts.show': {
    methods: ["GET","HEAD"],
    pattern: '/posts/:slug',
    tokens: [{"old":"/posts/:slug","type":0,"val":"posts","end":""},{"old":"/posts/:slug","type":1,"val":"slug","end":""}],
    types: placeholder as Registry['posts.show']['types'],
  },
  'posts.store': {
    methods: ["POST"],
    pattern: '/posts',
    tokens: [{"old":"/posts","type":0,"val":"posts","end":""}],
    types: placeholder as Registry['posts.store']['types'],
  },
  'posts.update': {
    methods: ["POST"],
    pattern: '/posts/:id/update',
    tokens: [{"old":"/posts/:id/update","type":0,"val":"posts","end":""},{"old":"/posts/:id/update","type":1,"val":"id","end":""},{"old":"/posts/:id/update","type":0,"val":"update","end":""}],
    types: placeholder as Registry['posts.update']['types'],
  },
  'posts.destroy': {
    methods: ["DELETE"],
    pattern: '/posts/:id',
    tokens: [{"old":"/posts/:id","type":0,"val":"posts","end":""},{"old":"/posts/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['posts.destroy']['types'],
  },
  'posts.show_by_id': {
    methods: ["GET","HEAD"],
    pattern: '/posts/by-id/:id',
    tokens: [{"old":"/posts/by-id/:id","type":0,"val":"posts","end":""},{"old":"/posts/by-id/:id","type":0,"val":"by-id","end":""},{"old":"/posts/by-id/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['posts.show_by_id']['types'],
  },
  'comments.index': {
    methods: ["GET","HEAD"],
    pattern: '/posts/:slug/comments',
    tokens: [{"old":"/posts/:slug/comments","type":0,"val":"posts","end":""},{"old":"/posts/:slug/comments","type":1,"val":"slug","end":""},{"old":"/posts/:slug/comments","type":0,"val":"comments","end":""}],
    types: placeholder as Registry['comments.index']['types'],
  },
  'comments.store': {
    methods: ["POST"],
    pattern: '/posts/:slug/comments',
    tokens: [{"old":"/posts/:slug/comments","type":0,"val":"posts","end":""},{"old":"/posts/:slug/comments","type":1,"val":"slug","end":""},{"old":"/posts/:slug/comments","type":0,"val":"comments","end":""}],
    types: placeholder as Registry['comments.store']['types'],
  },
  'comments.admin_index': {
    methods: ["GET","HEAD"],
    pattern: '/admin/comments',
    tokens: [{"old":"/admin/comments","type":0,"val":"admin","end":""},{"old":"/admin/comments","type":0,"val":"comments","end":""}],
    types: placeholder as Registry['comments.admin_index']['types'],
  },
  'comments.update_status': {
    methods: ["PATCH"],
    pattern: '/admin/comments/:id',
    tokens: [{"old":"/admin/comments/:id","type":0,"val":"admin","end":""},{"old":"/admin/comments/:id","type":0,"val":"comments","end":""},{"old":"/admin/comments/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['comments.update_status']['types'],
  },
  'comments.destroy': {
    methods: ["DELETE"],
    pattern: '/admin/comments/:id',
    tokens: [{"old":"/admin/comments/:id","type":0,"val":"admin","end":""},{"old":"/admin/comments/:id","type":0,"val":"comments","end":""},{"old":"/admin/comments/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['comments.destroy']['types'],
  },
  'contacts.index': {
    methods: ["GET","HEAD"],
    pattern: '/contacts',
    tokens: [{"old":"/contacts","type":0,"val":"contacts","end":""}],
    types: placeholder as Registry['contacts.index']['types'],
  },
  'contacts.store': {
    methods: ["POST"],
    pattern: '/contacts',
    tokens: [{"old":"/contacts","type":0,"val":"contacts","end":""}],
    types: placeholder as Registry['contacts.store']['types'],
  },
  'contacts.update': {
    methods: ["PUT"],
    pattern: '/contacts/:id',
    tokens: [{"old":"/contacts/:id","type":0,"val":"contacts","end":""},{"old":"/contacts/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['contacts.update']['types'],
  },
  'contacts.destroy': {
    methods: ["DELETE"],
    pattern: '/contacts/:id',
    tokens: [{"old":"/contacts/:id","type":0,"val":"contacts","end":""},{"old":"/contacts/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['contacts.destroy']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
