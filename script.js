let inp1 = document.querySelector('.input1')
let inp2 = document.querySelector('.input2')
let btn = document.querySelector('button')

btn.addEventListener('click', () => {
  fetch('https://696257ded9d64c761907a009.mockapi.io/demaster')
    .then(response => response.json())
    .then(data => {
      let user = data.find(
        item => item.name === inp1.value && item.password === inp2.value
      )

      if (user) {
        alert('Hush kelibsiz')
      } else {
        alert('Parol notogri')
      }
    })
})
