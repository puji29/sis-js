const { addUser,getUsers } = require("../repository/userRepository");

const newUser = async(newDataUser) =>{
    try {
        const result = await addUser(newDataUser)

        return result
    } catch (error) {
        console.log(error)
        throw error
    }
}

const findUsers = async()=>{
    try {
        const users = await getUsers()

        return users
    } catch (error) {
        
    }
}

module.exports = {
    newUser,
    findUsers
}