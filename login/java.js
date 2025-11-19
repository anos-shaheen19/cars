var signup = document.querySelector('.sign_up');
var signin = document.querySelector('.signin')
var div    = document.querySelector('.div');
var cont    = document.querySelector('.cont'); 

signup.addEventListener( "click",
    
    ()=> {
         div.classList.add('dev');  
    }
)
signin.addEventListener( "click" , 
    ()=>{
        cont.classList.add('dec')   
})
signin.addEventListener( "click" , 
    ()=>{
        cont.classList.remove('dec')   
})

signin.addEventListener( "click",
    ()=>{
        div.classList.remove('dev');
    }
)