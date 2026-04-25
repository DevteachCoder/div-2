`use strict`

const btn = document.querySelector('#btn');

// btn.addEventListener('click', ()=> {
//     alert('click')
// })
// btn.addEventListener('click', ()=> {
//     alert('click-2')
// })

// btn.addEventListener('mouseenter',()=>{
//     alert('hover')
// })

// btn.addEventListener('mouseenter',(event)=>{
//     // alert('hover')
//     event.target.remove()
// })

// let i = 0
// const deleteElemt = (event)=> {
//     event.target.remove()
// }


// btn.addEventListener('click',()=>{})

const link = document.querySelector('a')

link.addEventListener('click',(event)=>{
    event.preventDefault()
    alert('link')
})
// iteratsiya qilib keyin hodisa qo'shamiz
const btns = document.querySelectorAll('button')
btns.forEach(item=>{   
    item.addEventListener('click',()=>{
        console.log(1)
    })
})