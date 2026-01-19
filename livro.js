const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let livros = [];
let id = 1;

function perguntar(texto, callback) {

    rl.question(texto, callback);

}

function acharIndicePorId(id) {

    for (let i = 0; i < livros.length; i++) {

        if (livros[i].id === id) {

            return i;
        }
    }
    return -1;
}

// 1) CADASTRAR LIVRO
function cadastrarLivro() {

    console.log("\nCadastrar Livro");

    perguntar("Título: ", (titulo) => {

        perguntar("Autor: ", (autor) => {

            perguntar("Ano: ", (anoStr) => {

                perguntar("Disponível (s/n): ", (disp) => {


                    titulo = titulo.trim();

                    autor = autor.trim();

                    const ano = Number(anoStr);

                    const disponivel = disp.trim().toLowerCase() === "s";

                    if (!titulo || !autor || Number.isNaN(ano)) {

                        console.log("ERRO: Dados inválidos!");

                        return menu();
                    }

                    livros.push({
                        id: id++,
                        titulo,
                        autor,
                        ano,
                        disponivel,

                    });

                    console.log("Livro cadastrado com sucesso!");
                    menu();
                });

            });

        });

    });

}

// 2) LISTAR LIVROS
function listarLivros() {
    if (livros.length === 0) {

        console.log("Nenhum livro cadastrado.");

        return menu();
    }

    console.log("\nLista de Livros:");

    for (let l of livros) {

        console.log(

            "ID:", l.id,
            "| Título:", l.titulo,
            "| Autor:", l.autor,
            "| Ano:", l.ano,
            "| Disponível:", l.disponivel ? "Sim" : "Não"
        );
    }
    menu();
}

// 3) BUSCAR LIVRO POR ID
function buscarLivroPorId() {

    perguntar("\nDigite o ID: ", (idStr) => {

        const ID = Number(idStr);

        if (Number.isNaN(ID)) {

            console.log("ID inválido");

            return menu();
        }

        const pos = acharIndicePorId(ID);

        if (pos === -1) {

            console.log("Livro não encontrado");

            return menu();
        }

        console.log(livros[pos]);

        menu();
    });
}

// 4) EDITAR LIVRO
function editarLivro() {

    perguntar("\nDigite o ID: ", (idStr) => {

        const ID = Number(idStr);

        const pos = acharIndicePorId(ID);

        if (pos === -1) {

            console.log("Livro não encontrado");

            return menu();
        }

        const livro = livros[pos];

        perguntar(`Novo título (${livro.titulo}): `, (t) => {

            perguntar(`Novo autor (${livro.autor}): `, (a) => {

                perguntar(`Novo ano (${livro.ano}): `, (y) => {

                    if (t.trim()) livro.titulo = t.trim();

                    if (a.trim()) livro.autor = a.trim();

                    if (y.trim() && !Number.isNaN(Number(y))) livro.ano = Number(y);

                    console.log("Livro atualizado!");
                    menu();
                });

            });

        });

    });

}


// 5) DELETAR LIVRO
function deletarLivro() {

    perguntar("\nDigite o ID: ", (idStr) => {

        const ID = Number(idStr);

        const pos = acharIndicePorId(ID);

        if (pos === -1) {

            console.log("Livro não encontrado");

            return menu();
        }

        livros.splice(pos, 1);

        console.log("Livro deletado!");

        menu();
    });
}

// 6) EMPRESTAR LIVRO
function emprestarLivro() {

    perguntar("\nDigite o ID do livro: ", (idStr) => {

        const ID = Number(idStr);

        const pos = acharIndicePorId(ID);

        if (pos === -1) {

            console.log("Livro não encontrado");

            return menu();
        }

        const livro = livros[pos];

        if (!livro.disponivel) {

            console.log("Livro já emprestado!");

            return menu();
        }

        perguntar("Nome do aluno: ", (aluno) => {

            perguntar("Dias de empréstimo: ", (diasStr) => {

                const dias = Number(diasStr);

                livro.disponivel = false;
                livro.emprestimo = { aluno, dias };

                console.log("Livro emprestado com sucesso!");
                menu();
            });

        });

    });

}

// 7) DEVOLVER LIVRO
function devolverLivro() {

    perguntar("\nDigite o ID: ", (idStr) => {

        const ID = Number(idStr);


        const pos = acharIndicePorId(ID);


        if (pos === -1) {

            console.log("Livro não encontrado");


            return menu();

        }

        livros[pos].disponivel = true;

        livros[pos].emprestimo = null;

        console.log("Livro devolvido!");

        menu();
    });

}


// 8) LISTAR EMPRÉSTIMOS
function listarEmprestimo() {

    console.log("\nLivros emprestados:");

    const emprestados = livros.filter(l => !l.disponivel);



    if (emprestados.length === 0) {

        console.log("Nenhum empréstimo ativo.");

        return menu();


    }

    for (let l of emprestados) {


        console.log(
            "ID:", l.id,
            "| Título:", l.titulo,
            "| Aluno:", l.emprestimo.aluno,
            "| Dias:", l.emprestimo.dias
        );
    }
    menu();
}

// 9) LISTAR EMPRESTIMOS ATIVOS

function listarEmprestimosAtivos() {

    console.log("\nEmpréstimos ativos:");

    const emprestados = livros.filter(l => !l.disponivel);

    if (emprestados.length === 0) {

        console.log("Nenhum empréstimo ativo.");

        return menu();
    }

    for (let l of emprestados) {

        console.log(

            `ID: ${l.id} | Título: ${l.titulo} | Aluno: ${l.emprestimo.aluno} | Dias: ${l.emprestimo.dias}`
        );
    }

    menu();
}


// MENU
function menu() {
    console.log("\n=============================");
    console.log("CRUD - LIVROS");
    console.log("=============================");
    console.log("1) Cadastrar livro");
    console.log("2) Listar livro");
    console.log("3) Vizualizar livro (por ID)");
    console.log("4) Editar livro");
    console.log("5) Deletar livro");
    console.log("6) emprestar livro");
    console.log("7) devolver livro");
    console.log("8)listar emprestimos");
    console.log("9)listar emprestimos ativos");
    console.log("10) Sair");
    console.log("=============================");

    perguntar("Opção: ", (op) => {
        switch (op) {


            case "1":
                cadastrarLivro();
                break;

            case "2":
                listarLivros();
                break;

            case "3":
                buscarLivroPorId();
                break;

            case "4":
                editarLivro();
                break;

            case "5":
                deletarLivro();
                break;

            case "6":
                emprestarLivro();
                break;

            case "7":
                devolverLivro();
                break;

            case "8":
                listarEmprestimo();
                break;

            case "9":
                listarEmprestimosAtivos();
                break

            case "10":
                rl.close(); break;
            default: console.log("Opção inválida"); menu();
        }

    });

}


menu();
