function login(){
    let usuario = document.getElementById("usuario").value
    let senha = document.getElementById("senha").value

    if(usuario === "admin" && senha === "admin"){
        location.href = "home.html"
    }else{
        alert("Usuário ou senha incorretos!")
    }
}