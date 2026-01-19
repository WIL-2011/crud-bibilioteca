const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let carros = [];
let id = 1;

function perguntar(texto, callback) {
  rl.question(texto, callback);
}

function acharIndicePorId(id){
  for (let i = 0; i < carros.length; i++){
    if(carros[i].id ){
      return[i];
    }
  }
}

function cadastrarCarro() {
  console.log("\nCadastrar Carro");

  perguntar("Marca: ", (marca) => {
    perguntar("Modelo: ", (modelo) => {
      perguntar("Ano: ", (anoStr) => {
        perguntar("Placa: ", (placa) => {

          marca = marca.trim();
          modelo = modelo.trim();
          placa = placa.trim().toUpperCase();
          const ano = Number(anoStr);

          if (!marca || !modelo || !placa || Number.isNaN(ano)) {
            console.log("ERRO: Dados inválidos!");
            return menu();
          }

          for (let i = 0; i < carros.length; i++) {
            if (carros[i].placa === placa) {
              console.log("ERRO: Placa já cadastrada!");
              return menu();
            }
          }

          const carro = {
            id : id++,
            marca: marca,
            modelo: modelo,
            ano: ano,
            placa: placa,
        }

        carros.push(carro)
        id++
        console.log("carro cadastrado com sucesso! ID: ", carro.id);

          menu();
        });
      });
    });
  });
}

function listarCarro() {
  if (carros.length === 0) {
    console.log("Nenhum carro cadastrado.");
    return menu();
  }

    for(let i = 0; i < carros.length; i++){
      const c = carros[i];
      console.log(
          "ID: ", c.id,
          "| Marca: ", c.marca,
          "| Modelo: ", c.modelo,
          "| Ano: ", c.ano,
          "| Placa: ", c.placa,
      )
  }

  menu();
}
function deletarCarro() {
  console.log("Deletar Carro");

  perguntar("Digite o ID: ", (idStr) => {
    const id = Number(idStr);
    if(Number.isNaN(id)){
      console.log("Erro: ID invalido chinelão");
      return menu();
    }

    const posicao = acharIndicePorId(id);

    if(posicao === -1){
      console.log("carro não encontrado");
      return menu();
    }
    carros.splice(posicao, 1);
    console.log("Deletado com sucesso");
    menu();

  })
}
function VisulialisarCarro() {
  console.log("visulizar carro")

  perguntar("Digite o ID:", (idStr) => {
    const ID = Number(idStr);
    if (Number.isNaN(ID)) {
      console.log("Erro: ID inval, vacilao");
      return menu();
    }
    const posicao = acharIndicePorId(ID);

    if (posicao === -1) {
      console.log("Carro nao encontrado");
      return menu();
    }

    const carro = carros [posicao];

    console,log(
      'ID:', carro.ID,
      '|Marca:', carro.marca,
      '|Modelo:', carro.modelo,
      '|Ano:', carro.ano,
      '|Placa:', carro.placa,
    )
    menu();
  });
  


function editarCarro() {
  console.log("Editar Carro");

  perguntar("Digite o ID: ", (idStr) => {
    const id = Number(idStr);
    if(Number.isNaN(id)){
      console.log("Erro: ID invalido chinelão");
      return menu();
    }

    const posicao = acharIndicePorId(id);

    if(posicao === -1){
      console.log("carro não encontrado");
      return menu();
    }

    const carro = carros[posicao];

    perguntar(`Nova marca (${carro.marca})`, (novaMarca) => {
      perguntar(`Novo modelo (${carro.modelo})`, (novoModelo) => {
        perguntar(`Novo ano (${carro.ano})`, (novoAno) => {
          perguntar(`Nova placa (${carro.placa})`, (novaPlaca) => {
            novaMarca = novaMarca.trim();
            novoModelo = novoModelo.trim();0
            novoAno = novoAno.trim();
            novaPlaca = novaPlaca.trim().toUpperCase();
            

            if (novaMarca) {
              carro.marca = novaMarca;
            }

            if (novoModelo) {
              carro.modelo = novoModelo;
            }

            if(novoAno){

            if (Number.isNaN(novoAno)) {
              console.log("ERRO, letra não é número!! chinelão")

              return menu();
            }
            carro.ano = novoAno;
          }

            if(novaPlaca) {
              
              for (let i = 0; i < carros.length; i++){
                if(carros[i].placa === novaPlaca){
                  console.log("ERRO!! placa existente, chinelão");
                  return menu();
                }
              }

              carro.placa = novaPlaca;
            }
            console.log("Carro atualizado!");
            menu();
          })
        })
      })
    })
   

  })
}

function menu() {
  console.log("\n=============================");
  console.log("CRUD - LOCADORA DE CARROS");    
    console.log("=============================");
    console.log("1) Cadastrar carro");           
    console.log("2) Listar carros");              
    console.log("3) Vizualizar carro (por ID)");     
    console.log("4) Editar carro");              
    console.log("5) Deletar um carro");          
    console.log("0) Sair");                      
    console.log("=============================");

 
  perguntar("Escolha uma opção: ", (opcao) => {
    opcao = opcao.trim();
    switch(opcao){
        case "1":
            cadastrarCarro();
            break;
        case "2":
            listarCarro();
            break;
        case "3": 
            visualizarCarro();
            break;
        case "4":
            editarCarro();
            break;
        case "5": 
            deletarCarro();
            break;
        case "0":
            console.log("saindo ..");
            rl.close();
            break;
        default:
            console.log("opção invalida");
            menu();
            break;    

    }

});
}

menu();
