const express = require("express")
const route = express.Router()
const stateHandler = require("./SatateHandler")

route.get('/states', stateHandler.getStates);



module.exports = route


