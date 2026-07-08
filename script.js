function login(){
    let usuario = document.getElementById("usuario").value
    let senha = document.getElementById("senha").value

    if(usuario === "admin" && senha === "admin"){
        alert("Login bem-sucedido!")
    }else{
        alert("Usuário ou senha incorretos!")
    }
}