// to send an http message we should use a class provided by JS called XMLHttpRequest()
const xhr = new XMLHttpRequest();

xhr.addEventListener('load', () => {
  console.log(xhr.response)
})

// to set up this request we use
xhr.open('GET', 'https://supersimplebackend.dev');
xhr.send();