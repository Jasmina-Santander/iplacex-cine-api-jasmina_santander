import { ObjectId } from 'mongodb'

export const Pelicula = {
  _id: ObjectId,
  nombre: '',
  generos: [],
  anioEstreno: 0
}