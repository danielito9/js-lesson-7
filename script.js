const input = document.querySelector("input")
const div = document.querySelector(".list")
const btn = document.querySelector("button")
const btnShowMasive = document.querySelector(".show__masive")
let array = []
const reverseAll = function(e){
    if (!input.value.trim()) return alert("Error")
        const h3 = document.createElement("h3")
        const inputReverse = input.value
        const strMassive = inputReverse.split("").reverse().join("")   
        h3.innerText = strMassive
        div.append(h3)
        let text = input.value
        array.push({text: text})
            btnShowMasive.addEventListener("click", function(e){
                array.map(function(el){
                    const h2 = document.createElement("h2")
                    h2.innerText = el.text.split("").reverse().join("")
                    div.append(h2)
                })
            })
        input.value = ""
}
btn.addEventListener("click", reverseAll)
input.addEventListener("keydown", function(e){
    if(e.key === 'Enter') 
    {
       creatTodo()
    }
})

