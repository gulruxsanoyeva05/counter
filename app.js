let counter = document.getElementById('counter')
let plus = document.getElementById('plus')
let minus = document.getElementById('minus')
  let x =0
plus.addEventListener('click', () =>{
x=x+1
counter.innerHTML=x

   
})
minus.addEventListener('click', ()=>{
x=x-1
counter.innerHTML=x

})


let ranglar = document.getElementById('ramglar')
let kvadrat = document.getElementById('kvadrat')
let rang1 =document.getElementById('rang1')
let rang2 =document.getElementById('rang2')
let rang3 =document.getElementById('rang3')
let rang4 =document.getElementById('rang4')
let rang5 =document.getElementById('rang5')
let rang6 =document.getElementById('rang6')
let rang7 =document.getElementById('rang7')
let rang8 =document.getElementById('rang8')
let rang9 =document.getElementById('rang9')
let rang10 =document.getElementById('rang10')

rang1.addEventListener('click', () =>{
  kvadrat.style.backgroundColor='red'
    
})
rang2.addEventListener('click', () =>{
  kvadrat.style.backgroundColor='green'
    
})
rang3.addEventListener('click', () =>{
  kvadrat.style.backgroundColor='black'
    
})
rang4.addEventListener('click', () =>{
  kvadrat.style.backgroundColor='yellow'
    
})
rang5.addEventListener('click', () =>{
  kvadrat.style.backgroundColor='purple'
    
})
rang6.addEventListener('click', () =>{
  kvadrat.style.backgroundColor='brown'
})
rang7.addEventListener('click', () =>{
  kvadrat.style.backgroundColor='blue'
})
rang8.addEventListener('click', () =>{
  kvadrat.style.backgroundColor='pink'
})
rang9.addEventListener('click', () =>{
  kvadrat.style.backgroundColor='grey'    
})
rang10.addEventListener('click', () =>{
  kvadrat.style.backgroundColor='peru'  
})