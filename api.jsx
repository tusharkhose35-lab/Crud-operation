import react from 'react'
import axios from 'axios'

const BaseUrl = "https://68c104cb0b196b9ce1c59dfb.mockapi.io/api/users/crud";

 export const adduser=(user)=> axios.post(BaseUrl, user);
 export const deleteuser=(id)=> axios.delete(`${BaseUrl}/${id}`);
export const getAll=()=>axios.get(BaseUrl);
export const updateuser=(id,users)=> axios.put(`${BaseUrl}/${id}` ,users);
export const getUserById=(id)=>axios.get(`${BaseUrl}/${id}`)