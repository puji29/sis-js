const express = require('express')
const cors = require('cors')
const userRouter = require('./router/userRouter')
const port = 4000


app = express()

app.use(express.json())
app.use(cors())
app.use(userRouter)

app.get('/', (req,res) => {
    res.send('Hello word')
})

app.listen(port, () =>{
    console.log(`Server run in port:${port}`)
})
