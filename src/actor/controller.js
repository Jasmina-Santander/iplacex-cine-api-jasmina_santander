import { ObjectId } from 'mongodb'
import client from '../common/db.js'

const actorCollection = client.db('cine-db').collection('actores')
const peliculaCollection = client.db('cine-db').collection('peliculas')

async function handleInsertActorRequest(req, res) {
  const { idPelicula, nombre, edad, estaRetirado, premios } = req.body

  try {
    const peliculaOid = ObjectId.createFromHexString(idPelicula)
    const peliculaExiste = await peliculaCollection.findOne({ _id: peliculaOid })

    if (!peliculaExiste) {
      return res.status(404).json({ mensaje: 'La pelicula asociada no existe' })
    }

    const nuevoActor = {
      idPelicula,
      nombre,
      edad: Number(edad),
      estaRetirado: Boolean(estaRetirado),
      premios: Array.isArray(premios) ? premios : []
    }

    await actorCollection
      .insertOne(nuevoActor)
      .then((data) => {
        if (!data || !data.insertedId) {
          return res.status(400).json({ mensaje: 'No se pudo registrar el actor' })
        }
        return res.status(201).json({
          mensaje: 'Actor registrado correctamente',
          id: data.insertedId,
          data
        })
      })
      .catch((e) => {
        return res.status(500).json({
          mensaje: 'Error al registrar el actor',
          error: e.message
        })
      })
  } catch (e) {
    return res.status(400).json({ mensaje: 'idPelicula mal formado' })
  }
}

async function handleGetActoresRequest(req, res) {
  await actorCollection
    .find({})
    .toArray()
    .then((data) => {
      return res.status(200).json(data)
    })
    .catch((e) => {
      return res.status(500).json({
        mensaje: 'Error al obtener los actores',
        error: e.message
      })
    })
}

async function handleGetActorByIdRequest(req, res) {
  const { id } = req.params

  try {
    const oid = ObjectId.createFromHexString(id)

    await actorCollection
      .findOne({ _id: oid })
      .then((data) => {
        if (!data) {
          return res.status(404).json({ mensaje: 'Actor no encontrado' })
        }
        return res.status(200).json(data)
      })
      .catch((e) => {
        return res.status(500).json({
          mensaje: 'Error al buscar el actor',
          error: e.message
        })
      })
  } catch (e) {
    return res.status(400).json({ mensaje: 'Id mal formado' })
  }
}

async function handleGetActoresByPeliculaIdRequest(req, res) {
  const { id } = req.params

  await actorCollection
    .find({ idPelicula: id })
    .toArray()
    .then((data) => {
      return res.status(200).json(data)
    })
    .catch((e) => {
      return res.status(500).json({
        mensaje: 'Error al obtener actores por pelicula',
        error: e.message
      })
    })
}

async function handleUpdateActorByIdRequest(req, res) {
  const { id } = req.params

  try {
    const oid = ObjectId.createFromHexString(id)
    const { idPelicula, nombre, edad, estaRetirado, premios } = req.body

    const camposActualizar = {}
    if (idPelicula !== undefined) camposActualizar.idPelicula = idPelicula
    if (nombre !== undefined) camposActualizar.nombre = nombre
    if (edad !== undefined) camposActualizar.edad = Number(edad)
    if (estaRetirado !== undefined) camposActualizar.estaRetirado = Boolean(estaRetirado)
    if (premios !== undefined) camposActualizar.premios = Array.isArray(premios) ? premios : []

    await actorCollection
      .updateOne({ _id: oid }, { $set: camposActualizar })
      .then((data) => {
        if (!data || data.matchedCount === 0) {
          return res.status(404).json({ mensaje: 'Actor no encontrado' })
        }
        if (data.modifiedCount === 0) {
          return res.status(200).json({ mensaje: 'No hubo cambios en el actor', data })
        }
        return res.status(200).json({ mensaje: 'Actor actualizado correctamente', data })
      })
      .catch((e) => {
        return res.status(500).json({
          mensaje: 'Error al actualizar el actor',
          error: e.message
        })
      })
  } catch (e) {
    return res.status(400).json({ mensaje: 'Id mal formado' })
  }
}

async function handleDeleteActorByIdRequest(req, res) {
  const { id } = req.params

  try {
    const oid = ObjectId.createFromHexString(id)

    await actorCollection
      .deleteOne({ _id: oid })
      .then((data) => {
        if (!data || data.deletedCount === 0) {
          return res.status(404).json({ mensaje: 'Actor no encontrado' })
        }
        return res.status(200).json({ mensaje: 'Actor eliminado correctamente', data })
      })
      .catch((e) => {
        return res.status(500).json({
          mensaje: 'Error al eliminar el actor',
          error: e.message
        })
      })
  } catch (e) {
    return res.status(400).json({ mensaje: 'Id mal formado' })
  }
}

export default {
  handleInsertActorRequest,
  handleGetActoresRequest,
  handleGetActorByIdRequest,
  handleGetActoresByPeliculaIdRequest,
  handleUpdateActorByIdRequest,
  handleDeleteActorByIdRequest
}