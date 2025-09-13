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


