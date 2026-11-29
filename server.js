import express from 'express'
import cors from 'cors'
import client from './src/common/db.js'
import peliculaRoutes from './src/pelicula/routes.js'
import actorRoutes from './src/actor/routes.js'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
  return res.status(200).send('Bienvenido al cine Iplacex')
})

app.use('/api', peliculaRoutes)
app.use('/api', actorRoutes)

client.connect()
  .then(() => {
    console.log('Conexión exitosa a MongoDB Atlas')
    try {
      app.listen(PORT, () => {
        console.log(`Servidor Express corriendo en http://localhost:${PORT}`)
      })
    } catch (serverError) {
      console.error('Error al iniciar el servidor Express:', serverError)
    }
  })
  .catch((dbError) => {
    console.error('Error al conectar a MongoDB Atlas:', dbError)
  })