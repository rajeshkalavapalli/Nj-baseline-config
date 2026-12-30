require("dotenv").config();
const {sql, poolPromise} = require('./config/db.js')
const express = require("express")
const cors = require("cors");


const states = require("./controller/State") 
const districts = require("./controller/District")
const AddVillages = require('./controller/Villages')

const app = express()
app.use(express.json());
app.use(cors())

app.use('/api',states)
app.use('/api',districts)
app.use('/api',AddVillages)



const PORT = process.env.PORT || 5000

app.listen(PORT,()=>{
    console.log("server running sucessfully", PORT)
})

