const express = require("express")
const route = express.Router()
const villagesHandler = require('./VillageHandler')

route.post('/addVillage',villagesHandler.addVillage)
route.put('/updateVillage/:villageId',villagesHandler.updateVillage)
route.get('/getVillage',villagesHandler.getVillage)
route.get('/getAllVillages',villagesHandler.getAllVillages)

module.exports = route