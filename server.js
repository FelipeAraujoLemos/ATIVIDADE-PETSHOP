const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Dados Iniciais
// Aluno: Felipe Araújo Lemos
let pets = [
    {
        id: 1,
        nome: "Rex",
        especie: "Cachorro",
        raca: "Labrador",
        subraca: "",
        idade: 4,
        corPelo: "Amarelo",
        tipoSanguineo: "DEA 1.1+",
        detalhesNascimento: "Sem complicações registradas",
        tutor: "Carlos Silva"
    },
    {
        id: 2,
        nome: "Mimi",
        especie: "Gato",
        raca: "Siamês",
        subraca: "",
        idade: 2,
        corPelo: "Branco e cinza",
        tipoSanguineo: "Tipo A",
        detalhesNascimento: "Resgatada ainda filhote",
        tutor: "Ana Souza"
    }
];

let proximoId = 3;

// Rota inicial
app.get("/", (req, res) => {
    res.json({
        mensagem: "API Petshop em execução - Felipe Araújo Lemos",
        endpoints: [
            "GET /pets",
            "GET /pets/quantidade",
            "GET /pets/especie/:tipo",
            "GET /pets/tutor/:nome",
            "GET /pets/:id",
            "POST /pets",
            "PUT /pets/:id",
            "PATCH /pets/:id",
            "DELETE /pets/:id"
        ]
    });
});

// 1. Listar todos os pets (Atividade 1)
app.get("/pets", (req, res) => {
    res.status(200).json(pets);
});

// 2. Retornar a quantidade total de pets (Desafio Final 2)
app.get('/pets/quantidade', (req, res) => {
    res.json({
        total: pets.length
    });
});

// 3. Buscar pets por espécie (Atividade 8)
app.get('/pets/especie/:tipo', (req, res) => {
    const tipo = req.params.tipo.toLowerCase();
    const resultado = pets.filter(p => p.especie.toLowerCase() === tipo);
    res.json(resultado);
});

// 4. Buscar pet pelo nome do tutor (Desafio Final 1)
app.get('/pets/tutor/:nome', (req, res) => {
    const nomeTutor = req.params.nome.toLowerCase();
    const resultado = pets.filter(p => p.tutor.toLowerCase().includes(nomeTutor));
    res.json(resultado);
});

// 5. Buscar pet por ID (Atividade 2)
app.get("/pets/:id", (req, res) => {
    const id = Number(req.params.id);
    const pet = pets.find(p => p.id === id);

    if (!pet) {
        return res.status(404).json({ erro: "Pet não encontrado" });
    }

    res.status(200).json(pet);
});

// 6. Criar novo pet (Atividade 3, 7 e 9)
app.post("/pets", (req, res) => {
    const { nome, especie, raca, subraca, idade, corPelo, tipoSanguineo, detalhesNascimento, tutor } = req.body;

    // Atividade 9: Validar se o tutor foi enviado
    if (!tutor) {
        return res.status(400).json({ erro: "Tutor é obrigatório" });
    }

    // Validar outros campos obrigatórios
    if (!nome || !especie || !raca) {
        return res.status(400).json({ erro: "Campos obrigatórios: nome, especie e raca" });
    }

    // Atividade 7: Validar idade negativa
    if (idade !== undefined && idade < 0) {
        return res.status(400).json({ erro: "Idade inválida" });
    }

    const novoPet = {
        id: proximoId++,
        nome,
        especie,
        raca,
        subraca: subraca || "",
        idade: idade || null,
        corPelo: corPelo || "",
        tipoSanguineo: tipoSanguineo || "",
        detalhesNascimento: detalhesNascimento || "",
        tutor
    };

    pets.push(novoPet);
    res.status(201).json(novoPet);
});

// 7. Atualizar pet inteiro (Atividade 4)
app.put("/pets/:id", (req, res) => {
    const id = Number(req.params.id);
    const indice = pets.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({ erro: "Pet não encontrado" });
    }

    const petAtualizado = {
        id,
        nome: req.body.nome,
        especie: req.body.especie,
        raca: req.body.raca,
        subraca: req.body.subraca || "",
        idade: req.body.idade || null,
        corPelo: req.body.corPelo || "",
        tipoSanguineo: req.body.tipoSanguineo || "",
        detalhesNascimento: req.body.detalhesNascimento || "",
        tutor: req.body.tutor
    };

    pets[indice] = petAtualizado;
    res.status(200).json(petAtualizado);
});

// 8. Atualizar parcialmente um pet (Atividade 5)
app.patch("/pets/:id", (req, res) => {
    const id = Number(req.params.id);
    const pet = pets.find(p => p.id === id);

    if (!pet) {
        return res.status(404).json({ erro: "Pet não encontrado" });
    }

    Object.assign(pet, req.body);
    res.status(200).json(pet);
});

// 9. Remover pet (Atividade 6 e 10)
app.delete("/pets/:id", (req, res) => {
    const id = Number(req.params.id);
    const indice = pets.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({ erro: "Pet não encontrado" });
    }

    const petRemovido = pets.splice(indice, 1);

    // Resposta conforme Atividade 10
    res.status(200).json({
        mensagem: "Pet removido",
        id: id
    });
});

app.listen(PORT, () => {
    console.log(`API Petshop rodando em http://localhost:${PORT}`);
    console.log(`Desenvolvido por: Felipe Araújo Lemos`);
});