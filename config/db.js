const sql = require("mssql")

const poolPromise = sql.connect({
    server:process.env.DB_SERVER,
    database:process.env.DB_NAME,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    options:{trustServerCertificate:true}
})

poolPromise
.then(()=>console.log("database connected "))
.catch((error)=>console.log("error in data base to connect",error.message))

module.exports={sql,poolPromise}