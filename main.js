const inputNum = document.getElementById("input-number")
const addNumBtn = document.querySelector(".add-number")
const tableList = document.querySelector(".mult-table-list")
const displayTable = document.getElementById("display-table")

let num;

function createTable() {
    // clear the old table
    tableList.innerHTML = ""

    for (let i = 0; i <= 10; i++) {
        const result = num * i

        tableList.innerHTML += `<li>${num} x ${i} = ${result}</li>`
        displayTable.classList.add("wrapper")
    }
}

function handleTask() {
    num = Number(inputNum.value) // convert to number
    if (!num && num !== 0)  return; // ignore empty input
    createTable()
    inputNum.value = ""
}

addNumBtn.addEventListener("click", handleTask)

inputNum.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        handleTask()
    }
})