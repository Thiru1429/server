import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import routes from './routes/routes.js'
import dbconnect from './config/dbconnect.js'


dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())
app.use("/api/create", routes)
dbconnect()
const ported = process.env.PORT || 5000
app.listen(ported, () => {
    console.log(`server connected http://localhost:${ported}`);

})

//http://localhost/5000/api/create