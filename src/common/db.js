import dns from 'node:dns'
import { MongoClient, ServerApiVersion } from 'mongodb'

dns.setServers(['1.1.1.1', '8.8.8.8'])

const uri = 'mongodb+srv://jasssantander_db_user:ExpztcJd4pmLwSeU@cluster-express.0rv1yqq.mongodb.net/'

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true
  }
})

export default client