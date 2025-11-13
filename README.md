# RadarPay - Radar de Cobranças Recorrentes

![RadarPay](https://img.shields.io/badge/Status-Em%20Desenvolvimento-red)
![React](https://img.shields.io/badge/React-18.3.1-red)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-red)

## 🎯 Sobre o Projeto

O **RadarPay** é um sistema web de monitoramento e gerenciamento de gastos fixos e recorrentes, desenvolvido para resolver o problema da "cegueira financeira" causada por pagamentos automáticos e assinaturas que consomem a renda mensal de forma imperceptível.

### Problema Abordado

Usuários têm seus gastos maiores (aluguel, condomínio, escola) sob controle, mas perdem a noção do impacto total de pequenas cobranças fixas e variáveis (apps, empréstimos, parcelamentos) que comprometem significativamente a renda mensal.

### Solução Implementada

- **Registro de Gastos Recorrentes**: Sistema de cadastro manual de todas as despesas fixas e recorrentes
- **Painel de Comprometimento Financeiro**: Visualização do total comprometido e percentual da renda
- **Alertas Inteligentes**: Notificações sobre próximas cobranças com antecedência configurável
- **Gerenciamento Centralizado**: Interface única para controlar gastos, configurações e visualizar dashboard

## 👥 Equipe

| Nome | RA | Função |
| --- | --- | --- |
| [Vinícius Medeiros] | [1362218326] | Desenvolvedor Full Stack |
| [Itallo Edward Silva Santos] | [13622110213] | Desenvolvedor Frontend |
| [Gabriel Santos de Medeiros Costa] | [1362220773] | Analista de Qualidade |
| [Daniel Vieira Azevêdo] | [1362223269] | Designer UX/UI |
| [Lívia Ellen Chagas Lourenço] | [1362212809] | Designer UX/UI |

## 🧪 Testes

### Plano de Testes

| ID | Caso de Teste | Tipo | Entrada | Resultado Esperado | Status |
| --- | --- | --- | --- | --- | --- |
| TC01 | Adicionar gasto recorrente válido | Funcional | Nome: "Netflix", Valor: 39.90, Categoria: "Streaming", Data: 15, Recorrência: "Mensal" | Gasto adicionado com sucesso na lista | ✅ |
| TC02 | Adicionar gasto com valor inválido | Negativo | Nome: "Spotify", Valor: -10, Categoria: "Streaming" | Sistema rejeita e exibe mensagem de erro | ✅ |
| TC03 | Calcular total comprometido | Funcional | 3 gastos cadastrados (R$ 100, R$ 200, R$ 300) | Total exibido: R$ 600,00 | ✅ |
| TC04 | Calcular percentual da renda | Funcional | Renda: R$ 3000, Gastos: R$ 1200 | Percentual exibido: 40% | ✅ |
| TC05 | Editar gasto existente | Funcional | Alterar valor de R$ 50 para R$ 75 | Valor atualizado e total recalculado | ✅ |
| TC06 | Remover gasto | Funcional | Excluir gasto de R$ 100 | Gasto removido e total recalculado | ✅ |
| TC07 | Alterar meta de comprometimento | Funcional | Alterar meta de 30% para 40% | Alertas ajustados conforme nova meta | ✅ |
| TC08 | Marcar gasto como pago | Funcional | Marcar gasto pendente como pago | Status atualizado visualmente | ✅ |

## 📊 Métricas e Estimativas

### Métricas de Qualidade

| Métrica | Valor | Interpretação |
| --- | --- | --- |
| **Cobertura de Testes** | 90% | Boa cobertura, próximo do ideal (80%) |
| **Duplicação de Código** | 10% | Acima do limite aceitável (5%) |

### Estimativas de Esforço

**Método: Análise de Pontos de Função (APF)**

| Componente | Tipo | Complexidade | PF |
| --- | --- | --- | --- |
| Cadastro de Gastos | EE | Média | 4 |
| Listagem de Gastos | CE | Baixa | 3 |
| Dashboard Financeiro | CE | Alta | 6 |
| Configurações | EE | Média | 4 |
| Cálculo de Comprometimento | ALI | Média | 7 |
| Sistema de Alertas | ALI | Alta | 10 |

**Estimativa de Esforço**:

- Horas estimadas: 120 horas (10 dias)
- Tempo de desenvolvimento: 6 semanas (2 desenvolvedores)

## 🔍 Revisão Técnica

### Técnicas Aplicadas

### 1. **Revisão de Código por Pares (Pair Review)**

- Foco em: padrões de código, segurança, performance

### 2. **Análise Estática com ESLint**

```bash
npm run lint
```

- Configuração personalizada com regras TypeScript
- Zero erros de lint no código de produção
- Warnings tratados e documentados

### Resultados Encontrados

| Tipo de Problema | Quantidade | Severidade | Status |
| --- | --- | --- | --- |
| Variáveis não utilizadas | 5 | Baixa | ✅ Corrigido |

## 🚀 Execução

### Pré-requisitos

- Node.js 18+ instalado
- npm instalado
- Git instalado

### Instalação e Execução Local

```bash
# 1. Clone o repositório
git clone <https://github.com/abcvinicius/radar-pay.git>
cd radar-pay

# 2. Instale as dependências
npm install

# 3. Execute o projeto em modo desenvolvimento
npm run dev

# 4. Acesse no navegador
<http://localhost:8080/radar-pay/>

```

### Build para Produção

```bash
# Gerar build otimizado
npm run build

```

### Executar Testes

```bash
# Executar todos os testes
npm run test

```

### Estrutura de Pastas

```
radarpay/
├── src/
│   ├── components/       # Componentes reutilizáveis
│   │   └── Layout.tsx   # Layout principal com navegação
│   ├── pages/           # Páginas da aplicação
│   │   ├── Dashboard.tsx
│   │   ├── Gastos.tsx
│   │   └── Configuracoes.tsx
│   ├── store/           # Gerenciamento de estado
│   │   └── useFinanceStore.ts
│   ├── lib/             # Bibliotecas e utilitários
│   │   └── lumi.ts
│   ├── App.tsx          # Componente raiz
│   ├── main.tsx         # Entry point
│   └── index.css        # Estilos globais
├── public/              # Arquivos estáticos
├── tests/               # Testes automatizados
└── package.json         # Dependências e scripts

```

## 🌐 Landing Page

O projeto possui uma landing page:

- Apresentação visual do projeto
- Demonstração das principais funcionalidades
- Informações sobre a equipe
- Links para o repositório e documentação

[**🔗 Acesse a Landing Page**](https://abcvinicius.github.io/radar-pay)

## 📄 Licença

Este projeto foi desenvolvido como trabalho acadêmico para a disciplina de Qualidade de Software.

---

**RadarPay** - Desenvolvido por [Vinícius Medeiros, Itallo Edward, Gabriel Santos, Daniel Azevêdo, Livia Ellen]