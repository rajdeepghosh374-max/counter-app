const count = document.querySelector('.count')
const minusBtn = document.querySelector('.minus-btn')
const plusBtn = document.querySelector('.plus-btn')
const InputField=document.querySelector('input')
const resetBtn=document.querySelector('.reset-btn')

minusBtn.addEventListener('click', () => {
    const countValue = parseInt(count.innerText)
    const InputValue = parseInt(InputField.value);
    count.innerText=countValue-InputValue
})
plusBtn.addEventListener('click', () => {
    const countValue = parseInt(count.innerText)
    const InputValue = parseInt(InputField.value);
    count.innerText=countValue+InputValue
})
resetBtn.addEventListener('click', () => {
count.innerText=0
})