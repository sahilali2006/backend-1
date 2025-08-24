 let email = document.querySelector('.email')
  let pass = document.querySelector('.pass')
 let btn = document.querySelector('.btn')
let p = document.querySelector('p')
  
 console.log(email.value)
btn.addEventListener('click', function () {
    if (email.value.length > 10 && pass.value.length > 8 ) {
      alert('You are loged IN')

      btn.addEventListener('click', function () {
         window.location.href = "/profile"; 
      })
    
    }
    else{
        alert('Somthing went wrong')
    }
})