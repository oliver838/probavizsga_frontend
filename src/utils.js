import axios from "axios"

const baseURL = "http://localhost:8000/restaurant/"

export const getCategories = async (setCategories)=>{
    const resp = await axios.get(baseURL+"categories")
    setCategories(resp.data)
}

export const getFoodsByCateg = async (setFoods,categoryId)=>{
    const resp = await axios.get(baseURL+"foodsByCateg/"+categoryId)
    setFoods(resp.data);
}

export const foodsBySearch = async (setFoods,word)=>{
    const resp = await axios.get(baseURL+"foodsBySearch/"+word)
    setFoods(resp.data)
}

export const getBooks = async ()=>{
    const resp = await axios.get(baseURL)
    return resp
}

export const readBooks = async (setBooks)=>{
    const resp = await axios.get(baseURL)
    setBooks(resp.data)
}

export const createBook = async (newBook)=>{
    const resp = await axios.post(baseURL, newBook)
    return resp.data
}

export const deleteBook = async (id)=> {
    const resp = await axios.delete(baseURL+id)
    return resp.data
}

export const updateBook = async (id, updatedData)=> {
    const resp = await axios.put(baseURL+id,updatedData)
    return resp.data
}