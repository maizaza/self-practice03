// ==============================
// Progression 14 – Date / Time / Async
// ==============================

// ----------------------------------------------------
// 1. ให้เขียนฟังก์ชัน formatLocal(dateString)
//    รับค่า dateString (เช่น "2024-05-01")
//    แล้วให้แปลงเป็นวันที่แบบ local โดยใช้ Intl.DateTimeFormat()
//    รูปแบบ: day: "2-digit", month: "long", year: "numeric"
//    ส่งคืนผลลัพธ์เป็น string
// ----------------------------------------------------
function formatLocal(dateString) {
    const date = new Date(dateString)
    const formatter = new Intl.DateTimeFormat("th-TH", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    })
    return formatter.format(date)
}

// ----------------------------------------------------
// 2. ให้เขียนฟังก์ชัน compareUTCvsLocal(dateString)
//    รับ dateString ที่มีหรือไม่มี "Z" ตัวท้าย
//    - แสดงเวลา local
//    - แสดงเวลา UTC (ใช้ toISOString())
//    ให้ return object ดังนี้:
//    {
//       local: "...",
//       utc: "..."
//    }
// ----------------------------------------------------
function compareUTCvsLocal(dateString) {
    const date = new Date(dateString)

    return {
        local: date.toString(),
        utc: date.toISOString()
    }
}

// ----------------------------------------------------
// 3. ให้เขียนฟังก์ชัน getUserTimeInfo()
//    ใช้ Intl.DateTimeFormat().resolvedOptions()
//    เพื่อดึง locale, timeZone, calendar
//    จากเครื่องผู้ใช้ แล้วคืนค่าเป็น object
// ----------------------------------------------------
function getUserTimeInfo() {
    const opts = new Intl.DateTimeFormat().resolvedOptions()
    return {
        locale: opts.locale,
        timeZone: opts.timeZone,
        calendar: opts.calendar,
        numberingSystem: opts.numberingSystem
    }
}

// ----------------------------------------------------
// 4. ให้เขียน async function fetchQuotes()
//    ติดต่อ JSON Server endpoint เช่น http://localhost:5000/quotes
//    โดยให้ใช้:
//       - async/await
//       - try–catch
//    และ return array ที่ได้จาก server
// ----------------------------------------------------
async function fetchQuotes() {
    try {
        const res = await fetch("http://localhost:5000/quotes");
        const data = await res.json()
        return data
    } catch (err) {
        console.error("Fetch Quotes Error:", err)
        return []
    }
}

// ----------------------------------------------------
// 5. ให้แยกฟังก์ชัน setDelay(ms)
//    ให้คืนค่า Promise ที่ resolve หลัง ms มิลลิวินาที
//    แล้วให้เขียน async function testDelay()
//    เพื่อทดสอบลำดับ asynchronous:
//       console.log("Start")
//       รอ 2 วินาที
//       console.log("After 2s")
//       รอ 1 วินาที
//       console.log("After 3s total")
// ----------------------------------------------------
function setDelay(ms) {
    return new Promise(resolve => {
        setTimeout(() => resolve(), ms)
    })
}

async function testDelay() {
    console.log("Start")

    await setDelay(2000)
    console.log("After 2s")

    await setDelay(1000)
    console.log("After 3s total")
}

// TEST
console.log(formatLocal("2024-05-01"));
console.log(compareUTCvsLocal("2024-05-01T10:00:00"));
console.log(getUserTimeInfo());
fetchQuotes().then(console.log);
testDelay();
