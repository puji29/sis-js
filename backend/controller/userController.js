const { newUser,findUsers } = require("../usecase/userUsecase");

const createHandler = async(req,res)=>{
    try {
        const newDataUser = {
            name:req.body.name,
            kelas:req.body.kelas,
        }

        const result = await newUser(newDataUser)

        res.status(201).json({
            message: "add user succesfully",
            data: result.rows

        })
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

const findHandler = async(req,res)=>{
    try {
        const users = await findUsers()
        console.log(users)
        res.status(200).json({
            message: "data ditemukan",
            data: users.rows
        })
    } catch (error) {
        res.status(500).json({message: error.message})
    }

}

module.exports={
    createHandler,
    findHandler
}