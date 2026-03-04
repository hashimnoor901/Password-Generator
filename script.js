function generatePassword(lenOfPsw){
  let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()"
  
  let password=""

  for(let i=0;i<lenOfPsw;i++){
    let randomIndex = Math.floor(Math.random()*chars.length)
    password+=chars[randomIndex]
  }

  return password
}

const generateBtn = document.getElementById("generate-btn")
const output = document.getElementById("password-output")
const lengthInput = document.getElementById("length")
const copyBtn = document.getElementById("copy-btn")

generateBtn.addEventListener("click",()=>{
  const len = Number(lengthInput.value)
  const password = generatePassword(len)
  output.value = password
})

copyBtn.addEventListener("click",()=>{
  navigator.clipboard.writeText(output.value)
  alert("Password copied!")
})