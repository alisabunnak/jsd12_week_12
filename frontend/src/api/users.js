import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:3002/api/v2/users', withCredentials: true })

export const getUsers  = ()          => api.get('/')
export const createUser = (data)     => api.post('/', data)
export const updateUser = (id, data) => api.put(`/${id}`, data)
export const deleteUser = (id)       => api.delete(`/${id}`)
