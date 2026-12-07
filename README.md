# Minha primeira aplicação React

## Sobre o projeto

Este projeto foi desenvolvido com o objetivo de praticar os conceitos iniciais de React, utilizando JSX, componentes funcionais, props, Fragments e renderização de listas.

## Tecnologias utilizadas

- React
- Vite
- JavaScript
- HTML
- CSS

## Componentes desenvolvidos

- **App:** responsável pela organização da aplicação.
- **Header:** apresenta o cabeçalho da página.
- **Footer:** apresenta o rodapé.
- **Card:** recebe informações através de props.
- **Lista:** recebe um array e renderiza seus elementos utilizando o método map().

## Como executar o projeto

1. Clone o repositório.
2. Execute `npm install` para instalar as dependências.
3. Execute `npm run dev` para iniciar a aplicação.

## Reflexão

**Qual é a diferença entre a abordagem imperativa e a declarativa?**

Na abordagem imperativa, utilizada no JavaScript puro, precisamos informar passo a passo como os elementos da página devem ser criados, modificados ou removidos, manipulando diretamente o DOM.

Na abordagem declarativa, utilizada pelo React, descrevemos como a interface deve aparecer de acordo com os dados da aplicação. O React fica responsável por realizar as atualizações necessárias na interface.

**Por que o Virtual DOM otimiza a performance?**

O Virtual DOM é uma representação da interface mantida em memória. Quando ocorre uma atualização, o React compara as representações da interface para identificar o que mudou e aplica as alterações necessárias ao DOM real.

Esse processo pode reduzir manipulações desnecessárias do DOM e tornar as atualizações mais eficientes, embora não garanta que o React seja sempre mais rápido que o JavaScript puro.

## Objetivo de aprendizagem

Compreender a componentização, a reutilização de código e a diferença entre a programação imperativa e declarativa no desenvolvimento de interfaces web.
