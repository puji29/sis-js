const { pool } = require("../config/db");

const addUser = async (NewDataUser) =>{
    const { name, kelas} = NewDataUser

    const result = await pool.query("INSERT INTO users (name,kelas) VALUES ($1,$2) RETURNING *",[name,kelas])

    return result
}

const getUsers = async()=>{
    const users = await pool.query("SELECT * FROM users")
    console.log(users.rows)
    return users
}
module.exports = {
    addUser,
    getUsers
}