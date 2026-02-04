import express from 'express'
import { controler } from '../controllers/controler.js'

const routeres = express.Router()
routeres.post("/datarouter", controler)

export default routeres;
//http://localhost:5000/api/create/datarouter
