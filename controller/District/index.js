const express = require("express")
const route = express.Router()
const districtHandler = require("./districtHandler")

route.get('/allDistricts', districtHandler.getAllDistricts);



module.exports = route;


