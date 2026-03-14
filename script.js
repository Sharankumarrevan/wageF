let rows = JSON.parse(localStorage.getItem("wages")) || []

const tableBody = document.getElementById("tableBody")

// Add new wage
document.getElementById("addBtn").onclick = () => {
window.location.href = "wage-form.html"
}

function renderTable(){

tableBody.innerHTML = ""

rows.forEach((row,index)=>{

const tr = document.createElement("tr")

tr.innerHTML = `

<td>${index+1}</td>
<td>${row.state}</td>
<td>${row.zone}</td>
<td>${row.effectiveFrom}</td>
<td>${row.skill}</td>
<td>${row.salaryCount}</td>
<td>${row.country}</td>

<td class="actions">

<button class="icon-btn edit-btn" data-index="${index}">✏</button>

<button class="icon-btn delete-btn" data-index="${index}">🗑</button>

<button class="icon-btn view-btn" data-index="${index}">👁</button>

</td>

`

tableBody.appendChild(tr)

})

}

tableBody.addEventListener("click",(e)=>{

const editBtn = e.target.closest(".edit-btn")
const deleteBtn = e.target.closest(".delete-btn")
const viewBtn = e.target.closest(".view-btn")

if(editBtn){

const index = editBtn.dataset.index

window.location.href = "wage-form.html?edit=" + index

}

if(deleteBtn){

const index = deleteBtn.dataset.index

rows.splice(index,1)

localStorage.setItem("wages",JSON.stringify(rows))

renderTable()

}

if(viewBtn){

const index = viewBtn.dataset.index

window.location.href = "wage-form.html?view=" + index

}

})

renderTable()