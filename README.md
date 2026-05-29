# Desafio DDD — Implementação de Repository e Testes

Implementação da camada de infraestrutura de uma aplicação de vendas, completando o
`OrderRepository` para que ele cumpra integralmente o contrato definido em
`OrderRepositoryInterface` (que estende `RepositoryInterface<Order>`).

Projeto baseado no repositório template do curso Full Cycle:
<https://github.com/devfullcycle/fc-ddd-patterns>

## O que foi implementado

O `OrderRepository`
(`src/infrastructure/order/repository/sequilize/order.repository.ts`) passa a
implementar `OrderRepositoryInterface` e todos os seus métodos:

| Método      | Descrição |
|-------------|-----------|
| `create`    | Persiste o pedido e seus itens (já existente no template). |
| `find`      | Recupera um pedido pelo `id`, reconstruindo a entidade `Order` e seus `OrderItem`. Lança `Error("Order not found")` quando não existe. |
| `findAll`   | Recupera todos os pedidos com seus respectivos itens. |
| `update`    | Atualiza um pedido sincronizando seus itens (remove os antigos, insere os atuais e recalcula o total) dentro de uma transação. |

O método `update` usa uma transação do Sequelize para garantir que a remoção dos
itens antigos, a inserção dos novos e a atualização do total sejam atômicas.

## Testes

Os testes ficam em
`src/infrastructure/order/repository/sequilize/order.repository.spec.ts` e cobrem:

- criação de um pedido;
- busca de um pedido pelo `id`;
- erro ao buscar um pedido inexistente;
- listagem de todos os pedidos;
- atualização de um pedido alterando a quantidade de um item;
- atualização de um pedido adicionando um novo item.

Os testes usam SQLite em memória, garantindo que os dados são realmente
gravados e lidos através da interface pública do repositório.

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 16+ recomendada)
- npm

## Instalação

```bash
npm install
```

## Rodando os testes

```bash
npm test
```

O script `test` executa primeiro a verificação de tipos (`tsc --noEmit`) e, em
seguida, toda a suíte de testes com o Jest. Ao final, todos os testes devem
passar (verdes).
