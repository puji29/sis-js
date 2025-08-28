import axios from "axios"

const api = axios.create({
    baseURL: 'http://localhost:4000',
    timeout:10000,
    headers:{
        'Content-Type': 'application/json'
    }
})

export const registerUser = (name,kelas) =>{
   return api.post("/users",{
        name:name,
        kelas: kelas
    })
}