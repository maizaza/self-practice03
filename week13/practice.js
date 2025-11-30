// ==============================
// Progression 13 – DOM / Edit Form / CRUD
// ==============================

// ----------------------------------------------------
// 1. ให้เขียนฟังก์ชัน renderCard(item)
//    เพื่อสร้างการ์ดแบบ dynamic ตามข้อมูลที่รับเข้ามา
//    แต่ละ card ต้องมี:
//       <p> สำหรับข้อความ
//       <button class="edit-btn">Edit</button>
//       <button class="delete-btn">Delete</button>
//    และต้องใส่ item.id ลงใน dataset.id ของ card
// ----------------------------------------------------
function renderCard(item) {
    const card = document.createElement("div")
    card.className = "card"
    card.dataset.id = item.id

    const p = document.createElement("p")
    p.textContent = item.text

    const editBtn = document.createElement("button")
    editBtn.className = "edit-btn"
    editBtn.textContent = "Edit"

    const deleteBtn = document.createElement("button")
    deleteBtn.className = "delete-btn"
    deleteBtn.textContent = "Delete"

    // event
    editBtn.addEventListener("click", () => loadEditForm(item))
    deleteBtn.addEventListener("click", () => openDeleteDialog(item.id))

    card.appendChild(p)
    card.appendChild(editBtn)
    card.appendChild(deleteBtn)

    return card
}

// ----------------------------------------------------
// 2. ให้เขียนฟังก์ชัน loadEditForm(item)
//    เพื่อดึงข้อมูลเก่าใส่ลงในฟอร์มสำหรับแก้ไข
//    โดยต้อง:
//       - ใส่ค่า item.text ลงใน input.value
//       - ใส่ item.id ลงใน hidden input เช่น #editId.value
// ----------------------------------------------------
function loadEditForm(item) {
    const textInput = document.querySelector("#textInput")
    const idInput = document.querySelector("#editId") // hidden input

    textInput.value = item.text
    idInput.value = item.id
}

// ----------------------------------------------------
// 3. ให้เขียนฟังก์ชัน handleSubmit(event)
//    โฟลว์:
//       - ป้องกัน reload ด้วย event.preventDefault()
//       - ถ้ามีค่าใน hidden id -> เป็นโหมด Update ให้เรียก updateItem()
//       - ถ้า hidden id ว่าง -> เป็นโหมด Add ให้เรียก createItem()
//       - หลังบันทึกเสร็จให้เคลียร์ฟอร์ม และ reload UI
// ----------------------------------------------------
async function handleSubmit(event) {
    event.preventDefault()

    const textInput = document.querySelector("#textInput")
    const idInput = document.querySelector("#editId")

    const text = textInput.value.trim()
    const id = idInput.value.trim()

    if (!text) return alert("กรุณากรอกข้อมูล")

    // update
    if (id) {
        const updatedItem = await updateItem(id, { text })
        updateCardInDOM(updatedItem)
    } else {
        // create
        const newItem = await createItem({ text })
        addCardToDOM(newItem)
    }

    // clear
    textInput.value = ""
    idInput.value = ""
}

function addCardToDOM(item) {
    const list = document.querySelector("#list");
    const card = renderCard(item);
    list.appendChild(card);
}

// ----------------------------------------------------
// 4. ให้เขียนฟังก์ชัน updateCardInDOM(updatedItem)
//    ใช้ querySelector("[data-id='...']") เพื่อหา card เดิม
//    แล้วอัปเดตข้อความ p.textContent ใหม่
//    ระวัง: ถ้า querySelector ไม่เจอ ให้ console.error() ไว้
// ----------------------------------------------------
function updateCardInDOM(updatedItem) {
    const card = document.querySelector(`[data-id='${updatedItem.id}']`)
    if (!card) {
        console.error("updateCardInDOM: card not found for id", updatedItem.id)
        return
    }

    const p = card.querySelector("p")
    p.textContent = updatedItem.text
}

// ----------------------------------------------------
// 5. ให้เขียนฟังก์ชัน openDeleteDialog(id)
//    โฟลว์ dialog:
//       - เปิด dialog
//       - ปุ่ม OK -> เรียก deleteItem(id) + ปิด dialog
//       - ปุ่ม Cancel -> ปิด dialog เฉยๆ
//    ต้องแน่ใจว่าหา id ปุ่ม OK / Cancel ถูกต้อง
// ----------------------------------------------------
function openDeleteDialog(id) {
    const dialog = document.querySelector("#confirmDialog")
    const btnOK = document.querySelector("#confirmOK")
    const btnCancel = document.querySelector("#confirmCancel")

    dialog.showModal()

    const handleOK = async () => {
        await deleteItem(id)

        // ลบ DOM card
        const card = document.querySelector(`[data-id='${id}']`)
        if (card) card.remove()

        dialog.close()

        // cleanup listener (ป้องกันซ้อน)
        btnOK.removeEventListener("click", handleOK)
        btnCancel.removeEventListener("click", handleCancel)
    };

    const handleCancel = () => {
        dialog.close()
        btnOK.removeEventListener("click", handleOK)
        btnCancel.removeEventListener("click", handleCancel)
    };

    btnOK.addEventListener("click", handleOK)
    btnCancel.addEventListener("click", handleCancel)
}