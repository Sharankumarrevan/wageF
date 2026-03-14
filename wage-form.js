const params = new URLSearchParams(window.location.search)

const editIndex = params.get("edit")
const viewIndex = params.get("view")

let rows = JSON.parse(localStorage.getItem("wages")) || []

const state = document.getElementById("state")
const zone = document.getElementById("zone")
const effectiveFrom = document.getElementById("effectiveFrom")
const skill = document.getElementById("skill")
const salaryCount = document.getElementById("salaryCount")
const country = document.getElementById("country")

const salaryCode = document.getElementById("salaryCode")
const salaryName = document.getElementById("salaryName")

const wageConfigBtn = document.getElementById("wageConfigBtn")
const salaryHeadBtn = document.getElementById("salaryHeadBtn")

const wageConfigSection = document.getElementById("wageConfigSection")
const salaryHeadSection = document.getElementById("salaryHeadSection")

const continueBtn = document.getElementById("continueBtn")
const backBtn = document.getElementById("backBtn")
const saveBtn = document.getElementById("saveBtn")


/* ---------- DEFAULT ---------- */

salaryHeadSection.style.display = "none"


/* ---------- SIDEBAR ---------- */

wageConfigBtn.onclick = () => {

wageConfigSection.style.display = "block"
salaryHeadSection.style.display = "none"

wageConfigBtn.classList.add("active")
salaryHeadBtn.classList.remove("active")

}

salaryHeadBtn.onclick = () => {

wageConfigSection.style.display = "none"
salaryHeadSection.style.display = "block"

salaryHeadBtn.classList.add("active")
wageConfigBtn.classList.remove("active")

}


/* ---------- CONTINUE ---------- */

continueBtn.onclick = () => {

wageConfigSection.style.display = "none"
salaryHeadSection.style.display = "block"

salaryHeadBtn.classList.add("active")
wageConfigBtn.classList.remove("active")

}


/* ---------- BACK ---------- */

backBtn.onclick = () => {

salaryHeadSection.style.display = "none"
wageConfigSection.style.display = "block"

wageConfigBtn.classList.add("active")
salaryHeadBtn.classList.remove("active")

}


/* ---------- EDIT MODE ---------- */

if(editIndex !== null){

const row = rows[editIndex]

state.value = row.state
zone.value = row.zone
effectiveFrom.value = row.effectiveFrom
skill.value = row.skill
salaryCount.value = row.salaryCount
country.value = row.country

salaryCode.value = row.salaryCode || ""
salaryName.value = row.salaryName || ""

}


/* ---------- VIEW MODE ---------- */

if(viewIndex !== null){

const row = rows[viewIndex]

state.value = row.state
zone.value = row.zone
effectiveFrom.value = row.effectiveFrom
skill.value = row.skill
salaryCount.value = row.salaryCount
country.value = row.country

salaryCode.value = row.salaryCode || ""
salaryName.value = row.salaryName || ""

state.disabled = true
zone.disabled = true
effectiveFrom.disabled = true
skill.disabled = true
salaryCount.disabled = true
country.disabled = true

salaryCode.disabled = true
salaryName.disabled = true

saveBtn.style.display = "none"

}


/* ---------- SAVE ---------- */

saveBtn.onclick = () => {

const data = {

state: state.value,
zone: zone.value,
effectiveFrom: effectiveFrom.value,
skill: skill.value,
salaryCount: salaryCount.value,
country: country.value,

salaryCode: salaryCode.value,
salaryName: salaryName.value

}

if(editIndex !== null){
rows[editIndex] = data
}else{
rows.push(data)
}

localStorage.setItem("wages", JSON.stringify(rows))

window.location.href = "index.html"

}