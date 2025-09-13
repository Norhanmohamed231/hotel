let btn = document.querySelector('#btn')

btn.onclick =function(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    })
}


window.onscroll = function(){
        if(scrollY>=500){
            btn.style.display = 'block'
        }else{
            btn.style.display = 'none'
        }
    }
//dark mode
let btn1 = document.querySelector('#btn1');
btn1.onclick = dark;

function dark(){
    document.body.classList.toggle('dark');

    if(document.body.classList.contains('dark')){
         btn1.innerText = 'Light';
    } else {
         btn1.innerText = 'Dark';
    }
}


//form validation
let form = document.getElementById("contact-form");
let userName = document.getElementById("name");
let email = document.getElementById("email");
let subject = document.getElementById("subject");
let textarea = document.getElementById("textarea");

// showError
function showError(input, msg) {
  let message = input.parentElement.querySelector(".message");
  message.innerText = msg;
  message.classList.remove("d-none");
}

// clearError
function clearError(input) {
  let message = input.parentElement.querySelector(".message");
  message.innerText = "";
  message.classList.add("d-none");
}

// email regex
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener("submit", (e) => {
  let isValid = true;

  // userName
  if (userName.value.trim().length < 3) {
    showError(userName, "User name must be at least 3 characters");
    isValid = false;
  } else {
    clearError(userName);
  }

  // email
  if (!isValidEmail(email.value.trim())) {
    showError(email, "Enter a valid email");
    isValid = false;
  } else {
    clearError(email);
  }

  // subject
  if (subject.value.trim() === "") {
    showError(subject, "Subject is required");
    isValid = false;
  } else {
    clearError(subject);
  }

  // message
  if (textarea.value.trim().length < 10) {
    showError(textarea, "Message must be at least 10 characters");
    isValid = false;
  } else {
    clearError(textarea);
  }

  if (!isValid) e.preventDefault();
});
