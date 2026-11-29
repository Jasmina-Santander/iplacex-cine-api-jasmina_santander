import { ObjectId } from 'mongodb'
import client from '../common/db.js'

const peliculaCollection = client.db('cine-db').collection('peliculas')

async function handleInsertPeliculaRequest(req, res) {
  const { nombre, generos, anioEstreno } = req.body

  const nuevaPelicula = {
    nombre,
    generos: Array.isArray(generos) ? generos : [],
    anioEstreno: Number(anioEstreno)
  }

  await peliculaCollection
    .insertOne(nuevaPelicula)
    .then((data) => {
      if (!data || !data.insertedId) {
        return res.status(400).json({ mensaje: 'No se pudo registrar la pelicula' })
      }
      return res.status(201).json({
        mensaje: 'Pelicula registrada correctamente',
        id: data.insertedId,
        data
      })
    })
    .catch((e) => {
      return res.status(500).json({
        mensaje: 'Error al registrar la pelicula',
        error: e.message
      })
    })
}

async function handleGetPeliculasRequest(req, res) {
  await peliculaCollection
    .find({})
    .toArray()
    .then((data) => {
      return res.status(200).json(data)
    })
    .catch((e) => {
      return res.status(500).json({
        mensaje: 'Error al obtener las peliculas',
        error: e.message
      })
    })
}

async function handleGetPeliculaByIdRequest(req, res) {
  const { id } = req.params

  try {
    const oid = ObjectId.createFromHexString(id)

    await peliculaCollection
      .findOne({ _id: oid })
      .then((data) => {
        if (!data) {
          return res.status(404).json({ mensaje: 'Pelicula no encontrada' })
        }
        return res.status(200).json(data)
      })
      .catch((e) => {
        return res.status(500).json({
          mensaje: 'Error al buscar la pelicula',
          error: e.message
        })
      })
  } catch (e) {
    return res.status(400).json({ mensaje: 'Id mal formado' })
  }
}

async function handleUpdatePeliculaByIdRequest(req, res) {
  const { id } = req.params

  try {
    const oid = ObjectId.createFromHexString(id)
    const { nombre, generos, anioEstreno } = req.body

    const camposActualizar = {}
    if (nombre !== undefined) camposActualizar.nombre = nombre
    if (generos !== undefined) camposActualizar.generos = Array.isArray(generos) ? generos : []
    if (anioEstreno !== undefined) camposActualizar.anioEstreno = Number(anioEstreno)

    await peliculaCollection
      .updateOne({ _id: oid }, { $set: camposActualizar })
      .then((data) => {
        if (!data || data.matchedCount === 0) {
          return res.status(404).json({ mensaje: 'Pelicula no encontrada' })
        }
        if (data.modifiedCount === 0) {
          return res.status(200).json({ mensaje: 'No hubo cambios en la pelicula', data })
        }
        return res.status(200).json({ mensaje: 'Pelicula actualizada correctamente', data })
      })
      .catch((e) => {
        return res.status(500).json({
          mensaje: 'Error al actualizar la pelicula',
          error: e.message
        })
      })
  } catch (e) {
    return res.status(400).json({ mensaje: 'Id mal formado' })
  }
}

async function handleDeletePeliculaByIdRequest(req, res) {
  const { id } = req.params

  try {
    const oid = ObjectId.createFromHexString(id)

    await peliculaCollection
      .deleteOne({ _id: oid })
      .then((data) => {
        if (!data || data.deletedCount === 0) {
          return res.status(404).json({ mensaje: 'Pelicula no encontrada' })
        }
        return res.status(200).json({ mensaje: 'Pelicula eliminada correctamente', data })
      })
      .catch((e) => {
        return res.status(500).json({
          mensaje: 'Error al eliminar la pelicula',
          error: e.message
        })
      })
  } catch (e) {
    return res.status(400).json({ mensaje: 'Id mal formado' })
  }
}

export default {
  handleInsertPeliculaRequest,
  handleGetPeliculasRequest,
  handleGetPeliculaByIdRequest,
  handleUpdatePeliculaByIdRequest,
  handleDeletePeliculaByIdRequest
}