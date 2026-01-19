const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let chuteiras = [];
let proximoId = 1;

function perguntar(texto, callback) {
  rl.question(texto, callback);
}

function acharIndicePorId(id) {
  for (let i = 0; i < chuteiras.length; i++) {
    if (chuteiras[i].id === id) {
      return i;
    }
  }
  return -1;
}

function cadastrarChuteira() {
  console.log("\nCadastrar Chuteira");

  perguntar("Marca: ", (marca) => {
    perguntar("Modelo: ", (modelo) => {
      perguntar("Ano: ", (anoStr) => {
        perguntar("Número: ", (numero) => {

          marca = marca.trim();
          modelo = modelo.trim();
          numero = numero.trim().toUpperCase();
          const ano = Number(anoStr);

          if (!marca || !modelo || !numero || Number.isNaN(ano)) {
            console.log("ERRO: Dados inválidos!");
            return menu();
          }

          for (let c of chuteiras) {
            if (c.numero === numero) {
              console.log("ERRO: Número já cadastrado!");
              return menu();
            }
          }

          const novaChuteira = {
            id: proximoId++,
            marca,
            modelo,
            ano,
            numero
          };

          chuteiras.push(novaChuteira);
          console.log("Chuteira cadastrada com sucesso! ID:", novaChuteira.id);
          menu();
        });
      });
    });
  });
}

function listarChuteiras() {
  if (chuteiras.length === 0) {
    console.log("Nenhuma chuteira cadastrada.");
    return menu();
  }

  for (let c of chuteiras) {
    console.log(
      `ID: ${c.id} | Marca: ${c.marca} | Modelo: ${c.modelo} | Ano: ${c.ano} | Número: ${c.numero}`
    );
  }

  menu();
}

function visualizarChuteira() {
  console.log("\nVisualizar Chuteira");

  perguntar("Digite o ID: ", (idStr) => {
    const id = Number(idStr);

    if (Number.isNaN(id)) {
      console.log("Erro: ID inválido");
      return menu();
    }

    const posicao = acharIndicePorId(id);

    if (posicao === -1) {
      console.log("Chuteira não encontrada");
      return menu();
    }

    const c = chuteiras[posicao];
    console.log(
      `ID: ${c.id} | Marca: ${c.marca} | Modelo: ${c.modelo} | Ano: ${c.ano} | Número: ${c.numero}`
    );

    menu();
  });
}

function editarChuteira() {
  console.log("\nEditar Chuteira");

  perguntar("Digite o ID: ", (idStr) => {
    const id = Number(idStr);

    if (Number.isNaN(id)) {
      console.log("Erro: ID inválido");
      return menu();
    }

    const posicao = acharIndicePorId(id);

    if (posicao === -1) {
      console.log("Chuteira não encontrada");
      return menu();
    }

    const c = chuteiras[posicao];

    perguntar(`Nova marca (${c.marca}): `, (novaMarca) => {
      perguntar(`Novo modelo (${c.modelo}): `, (novoModelo) => {
        perguntar(`Novo ano (${c.ano}): `, (novoAnoStr) => {
          perguntar(`Novo número (${c.numero}): `, (novoNumero) => {

            if (novaMarca.trim()) c.marca = novaMarca.trim();
            if (novoModelo.trim()) c.modelo = novoModelo.trim();

            if (novoAnoStr.trim()) {
              const novoAno = Number(novoAnoStr);
              if (Number.isNaN(novoAno)) {
                console.log("Ano inválido");
                return menu();
              }
              c.ano = novoAno;
            }

            if (novoNumero.trim()) {
              const numeroUpper = novoNumero.trim().toUpperCase();

              for (let ch of chuteiras) {
                if (ch.numero === numeroUpper && ch.id !== c.id) {
                  console.log("Número já existe!");
                  return menu();
                }
              }

              c.numero = numeroUpper;
            }

            console.log("Chuteira atualizada com sucesso!");
            menu();
          });
        });
      });
    });
  });
}

function deletarChuteira() {
  console.log("\nDeletar Chuteira");

  perguntar("Digite o ID: ", (idStr) => {
    const id = Number(idStr);

    if (Number.isNaN(id)) {
      console.log("Erro: ID inválido");
      return menu();
    }

    const posicao = acharIndicePorId(id);

    if (posicao === -1) {
      console.log("Chuteira não encontrada");
      return menu();
    }

    chuteiras.splice(posicao, 1);
    console.log("Chuteira deletada com sucesso!");
    menu();
  });
}

function menu() {
  console.log("\n=============================");
  console.log("CRUD - LOJA DE CHUTEIRAS");
  console.log("=============================");
  console.log("1) Cadastrar chuteira");
  console.log("2) Listar chuteiras");
  console.log("3) Visualizar chuteira");
  console.log("4) Editar chuteira");
  console.log("5) Deletar chuteira");
  console.log("0) Sair");
  console.log("=============================");

  perguntar("Escolha uma opção: ", (opcao) => {
    switch (opcao.trim()) {
      case "1":
        cadastrarChuteira();
        break;
      case "2":
        listarChuteiras();
        break;
      case "3":
        visualizarChuteira();
        break;
      case "4":
        editarChuteira();
        break;
      case "5":
        deletarChuteira();
        break;
      case "0":
        console.log("Saindo...");
        rl.close();
        break;
      default:
        console.log("Opção inválida!");
        menu();
    }
  });
}

menu();
