// ==============================
// Progression 12 – FETCH API + DOM
// ==============================

// ----------------------------------------------------
// 1. ให้เขียนฟังก์ชัน renderItems(items)
//    เพื่อสร้าง <li> แบบ dynamic ด้วย document.createElement()
//    โดยกำหนด .className, .textContent, .dataset.id
//    และนำไปแปะใน <ul id="list">
// ----------------------------------------------------
function renderItems(items) {
    const ul = document.getElementById("list")
    ul.innerHTML = "" // clear

    items.forEach(item => {
        const li = document.createElement("li")
        li.className = "list-item"
        li.textContent = item.title
        li.dataset.id = item.id

        ul.appendChild(li)
    })
}


// ----------------------------------------------------
// 2. ให้เขียนฟังก์ชัน getUsers()
//    เพื่อ fetch ข้อมูลจาก https://jsonplaceholder.typicode.com/users
//    โดยต้องใช้ async/await + try–catch ให้ถูกต้อง
// ----------------------------------------------------
async function getUsers() {
    try {
        const url = "https://jsonplaceholder.typicode.com/users"
        const response = await fetch(url)
        const data = await response.json()
        return data; // array of users
    } catch (err) {
        console.error("Fetch Users Error:", err)
        return []
    }
}

// ----------------------------------------------------
// 3. ให้สร้างฟังก์ชัน CRUD (จำลองไฟล์ utility)
//    ฟังก์ชันที่ต้องมี:
//    - getAll()
//    - createItem(data)
//    - updateItem(id, data)
//    - deleteItem(id)
//    ให้ใช้ Fetch API + async/await ทุกฟังก์ชัน
// ----------------------------------------------------
import { getAll, createItem, updateItem, deleteItem } from './utility.js';

// GET (all)
await getAll()

// POST
await createItem({ title: "New Item" })

// PUT
await updateItem(1, { title: "Updated Title" })

// DELETE
await deleteItem()

// ----------------------------------------------------
// 4. ให้เขียนฟังก์ชัน loadFromEnv()
//    เพื่อดึง URL จาก process.env.BASE_URL (สมมติว่ามี .env แล้ว)
//    แล้ว fetch ข้อมูลมา console.log()
// ----------------------------------------------------
async function loadFromEnv() {
    try {
        const url = process.env.BASE_URL
        const res = await fetch(url)
        const data = await res.json()
        console.log("Data from ENV:", data)
    } catch (err) {
        console.error("ENV Fetch Error:", err)
    }
}

// ----------------------------------------------------
// 5. ให้เขียนฟังก์ชัน renderCard(item)
//    เพื่อสร้าง UI card แบบ dynamic
//    โครงสร้างที่ต้องได้:
//    <div class="card" data-id="...">
//        <p>...</p>
//        <button class="edit-btn">edit</button>
//        <button class="delete-btn">delete</button>
//    </div>
// ----------------------------------------------------
function renderCard(item) {
    const card = document.createElement("div")
    card.className = "card"
    card.dataset.id = item.id

    const p = document.createElement("p")
    p.textContent = item.title;

    const editBtn = document.createElement("button")
    editBtn.className = "edit-btn"
    editBtn.textContent = "edit"

    const deleteBtn = document.createElement("button")
    deleteBtn.className = "delete-btn"
    deleteBtn.textContent = "delete"

    card.appendChild(p)
    card.appendChild(editBtn)
    card.appendChild(deleteBtn)

    return card;
}

document.body.appendChild(renderCard({ id: 10, title: "Hello World" }));

