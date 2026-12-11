import axios from "axios";

const BASE_URL = "https://eventconnect-hkaz.onrender.com"

// get all providers

export const getAllProvidersAPI = async ()=>{
    return await axios.get(`${BASE_URL}/providers`)
}

// add new provider
export const addProviderAPI = async (providerData) => {
  return await axios.post(`${BASE_URL}/providers`, providerData);
};


// Update provider

// UPDATE provider
export const updateProviderAPI = async (id, providerData) => {
  return await axios.put(`${BASE_URL}/providers/${id}`, providerData)
}


// delete provider
export const deleteProviderAPI = async (id) => {
  return await axios.delete(`${BASE_URL}/providers/${id}`)
}