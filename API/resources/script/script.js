async function loaData(cepUsuario) {
    const RESPONSE = await featch(`https://viacep.com.br/ws/${cepUsuario}/json/`);
    if(!RESPONSE.ok){
        console.log(RESPONSE.status);
        return false;
    }
    return RESPONSE.json();
}

// COMO MOSTRAR AS INFORMAÇÕES NO JAVASCRIPT
let cep = Number(prompt("Digite o seu cep:"));

dados = await loaData(cep)

let body = document.querySelector("body");

body.innerHTML = `


<h1>Dados da pesquisa</h1>
<ul> 
    <li>$(dados.cep)</li>
    <li>$(dados.logradouro)</li>
    <li>$(dados.bairro)</li>
    <li>$(dados.localidade)</li>
    <li>$(dados.uf)</li>
    <li>$(dados.estado)</li>
    <li>$(dados.regiao)</li>
    <li>$(dados.ddd)</li>
</ul>


`
