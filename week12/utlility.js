const BASE_URL = "http://localhost:5000/items"

// GET (all)
async function getAll() {
    try {
        const res = await fetch(BASE_URL)
        return await res.json()
    } catch (err) {
        console.error("GET Error:", err)
        return []
    }
}

// POST
async function createItem(data) {
    try {
        const res = await fetch(BASE_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        return await res.json()
    } catch (err) {
        console.error("POST Error:", err)
    }
}

// PUT
async function updateItem(id, data) {
    try {
        const res = await fetch(`${BASE_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        return await res.json()
    } catch (err) {
        console.error("PUT Error:", err)
    }
}

// DELETE
async function deleteItem(id) {
    try {
        const res = await fetch(`${BASE_URL}/${id}`, {
            method: "DELETE"
        })
        return await res.json()
    } catch (err) {
        console.error("DELETE Error:", err)
    }
}

export default {
    getAll,
    createItem,
    updateItem,
    deleteItem
}