const express= require ('express')
const app=  express()
const port=3002
//webserver:
app.use(express.static("Frontend"))
app.listen(port,function(){
    console.log("successfully running at http://localhost:" +port)   
})