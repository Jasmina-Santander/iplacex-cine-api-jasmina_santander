import { ObjectId } from 'mongodb'

export const Actor = {
  _id: ObjectId,
  idPelicula: '',
  nombre: '',
  edad: 0,
  estaRetirado: false,
  premios: []
}