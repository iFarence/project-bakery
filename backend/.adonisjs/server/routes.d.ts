import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'bread.categories': { paramsTuple?: []; params?: {} }
    'bread.index': { paramsTuple?: []; params?: {} }
    'bread.store': { paramsTuple?: []; params?: {} }
    'bread.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bread.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bread.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bread.toggle_active': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bread.restore': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'auth.login': { paramsTuple?: []; params?: {} }
    'user_auth.register': { paramsTuple?: []; params?: {} }
    'user_auth.login': { paramsTuple?: []; params?: {} }
    'user_auth.me': { paramsTuple?: []; params?: {} }
    'gallery.index': { paramsTuple?: []; params?: {} }
    'gallery.upload': { paramsTuple?: []; params?: {} }
    'gallery.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'gallery.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'posts.index': { paramsTuple?: []; params?: {} }
    'posts.show': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'posts.store': { paramsTuple?: []; params?: {} }
    'posts.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'posts.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'posts.show_by_id': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.index': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'comments.store': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'comments.admin_index': { paramsTuple?: []; params?: {} }
    'comments.update_status': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'contacts.index': { paramsTuple?: []; params?: {} }
    'contacts.store': { paramsTuple?: []; params?: {} }
    'contacts.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'contacts.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  GET: {
    'bread.categories': { paramsTuple?: []; params?: {} }
    'bread.index': { paramsTuple?: []; params?: {} }
    'bread.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'user_auth.me': { paramsTuple?: []; params?: {} }
    'gallery.index': { paramsTuple?: []; params?: {} }
    'posts.index': { paramsTuple?: []; params?: {} }
    'posts.show': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'posts.show_by_id': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.index': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'comments.admin_index': { paramsTuple?: []; params?: {} }
    'contacts.index': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'bread.categories': { paramsTuple?: []; params?: {} }
    'bread.index': { paramsTuple?: []; params?: {} }
    'bread.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'user_auth.me': { paramsTuple?: []; params?: {} }
    'gallery.index': { paramsTuple?: []; params?: {} }
    'posts.index': { paramsTuple?: []; params?: {} }
    'posts.show': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'posts.show_by_id': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.index': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'comments.admin_index': { paramsTuple?: []; params?: {} }
    'contacts.index': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'bread.store': { paramsTuple?: []; params?: {} }
    'bread.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bread.toggle_active': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bread.restore': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'auth.login': { paramsTuple?: []; params?: {} }
    'user_auth.register': { paramsTuple?: []; params?: {} }
    'user_auth.login': { paramsTuple?: []; params?: {} }
    'gallery.upload': { paramsTuple?: []; params?: {} }
    'gallery.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'posts.store': { paramsTuple?: []; params?: {} }
    'posts.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.store': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'contacts.store': { paramsTuple?: []; params?: {} }
  }
  DELETE: {
    'bread.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'gallery.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'posts.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'contacts.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PATCH: {
    'comments.update_status': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PUT: {
    'contacts.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}