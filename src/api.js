// src/api.js
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000/api/', // Backend API yolu
})

export default api

// Neden?: Tüm veri isteklerini buradan yollayacağız, baseURL sayesinde tekrar tekrar /api/ yazmamıza gerek kalmayacak.
