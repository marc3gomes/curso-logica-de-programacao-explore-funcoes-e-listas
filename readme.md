# 🎲 Jogo da Sorte — Lógica de Programação (Funções e Listas)

Projeto desenvolvido acompanhando o curso “Lógica de programação: explore funções e listas”.
O objetivo é praticar funções (parâmetros, retorno, booleanos) e listas/arrays manipulando a interface com JavaScript em um mini-jogo de adivinhação de números.

> Resumo do jogo: o sistema sorteia um número secreto dentro de um intervalo. O jogador chuta números, recebe pistas (maior/menor) e o jogo conta tentativas. É possível reiniciar a partida e, opcionalmente, evitar repetir números já sorteados usando uma lista.

---

## 📚 Sumário

- Demonstração
- Tecnologias
- Como rodar localmente
- Estrutura do projeto
- Como jogar
- Lógica do jogo
- Aprendizados do curso
- Roadmap / Próximos passos
- Contribuição
- Créditos
- Autor
- Licença

---

## 🧰 Tecnologias

- HTML5, CSS3
- JavaScript (ES6+) — manipulação do DOM, funções e arrays

Projeto estático (sem build). Não há dependências externas obrigatórias.

---

## 🖥️ Como rodar localmente

Opção A — Abrir direto

1. Faça o clone ou download do repositório.
2. Abra o arquivo index.html no navegador.

Opção B — VS Code (Live Server)

1. Instale a extensão “Live Server” no VS Code.
2. Clique com o botão direito no arquivo index.html e selecione “Open with Live Server”.

---

## 🗂️ Estrutura do projeto

.
├─ index.html (página principal)
├─ style.css (estilos opcionais)
├─ app.js | script.js (lógica do jogo: funções + listas)
└─ assets/ (imagens, ícones, screenshots — opcional)

Observação: o arquivo principal de script pode se chamar app.js ou script.js, conforme o seu repositório.

---

## 🎮 Como jogar

1. Clique em “Iniciar” (se aplicável) para sortear o número secreto.
2. Digite seu palpite e confirme.
3. Leia o feedback: “é maior” / “é menor” / “acertou!”.
4. Acompanhe o contador de tentativas.
5. Clique em “Reiniciar” para começar outra rodada.

---

## 🧠 Lógica do jogo

Principais funções (sugestão)

- gerarNumeroSecreto(min, max): retorna um inteiro no intervalo [min, max].
- verificarChute(chute): compara o palpite com o número secreto e atualiza a interface.
- exibirMensagem(texto): escreve dicas e resultados no DOM.
- limparCampo(): reseta o input do palpite.
- reiniciarJogo(): reseta contador, sorteia novo número e limpa mensagens.

Uso de listas (arrays)

- numerosSorteados: guarda números já usados para evitar repetição.
- adicionarNumeroSorteado(n): inclui o número atual na lista.
- limitarRepeticoes(tamanhoMaximo): se desejar, controla quantos números “não repetidos” podem ser usados antes de limpar a lista.

Regras comuns

- Intervalo padrão (por exemplo, 1..100) — ajustável.
- Incremento do contador de tentativas a cada palpite válido.
- Bloqueio do input após acerto, até o “Reiniciar”.

---

## 📘 Aprendizados do curso

- Funções: parâmetros, retorno e uso de booleanos em estruturas de decisão.
- Manipulação do DOM: leitura/escrita de elementos e mensagens na tela.
- Listas/Arrays: criação, push, verificação de presença e uso para limitar repetições.
- Publicação: prática de deploy simples (GitHub Pages ou Vercel).

Excelente para quem está começando ou reforçando base de JavaScript e lógica.

---

## 🗺️ Roadmap / Próximos passos

- Acessibilidade: foco visível e aria-live para mensagens de status.
- Validação: impedir chutes fora do intervalo; normalizar entradas.
- Dificuldade: níveis fácil/médio/difícil (altera intervalo e tentativas).
- Histórico: lista dos palpites já feitos.
- Animações sutis (CSS) ao exibir dicas e acertos.
- Testes: extrair funções puras e cobrir com testes (por exemplo, Vitest).
- Tema claro/escuro.
- LocalStorage: melhor tentativa, partidas jogadas etc.

---

## 🤝 Contribuição

1. Faça um fork do projeto.
2. Crie um branch: git checkout -b feature/minha-feature
3. Commit: git commit -m "feat: descrição objetiva da mudança"
4. Push: git push origin feature/minha-feature
5. Abra um Pull Request.

---

## 🙏 Créditos

Conteúdo inspirado no curso [“Lógica de programação: explore funções e listas”](https://cursos.alura.com.br/course/logica-programacao-funcoes-listas) da Alura (instrutores Guilherme Lima e Mônica Mazzochi Hillman).
Recomenda-se seguir a trilha completa para consolidar fundamentos de JavaScript e lógica.

---

## ✍️ Autor

Alura - Criador
Marcelo Gomes — Mantenedor do repositório.

---

## 📄 Licença

Projeto com fins educacionais.
Se desejar, adicione uma licença (por exemplo, MIT) na raiz como LICENSE.
