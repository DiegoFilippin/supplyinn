# Documento de Requisitos do Produto - SupplyINN Hotel Procurement

## 1. Visão Geral do Produto

SupplyINN é uma plataforma web moderna de cotações (e-procurement) desenvolvida especificamente para o setor hoteleiro. A plataforma oferece uma interface limpa, minimalista e profissional que permite aos compradores de hotéis criar e gerenciar solicitações de cotações de forma eficiente, conectando-se com mais de 35.000 fornecedores através da integração com a plataforma Apoio Cotações.

O produto resolve o problema da gestão manual e descentralizada de cotações no setor hoteleiro, oferecendo uma solução digital que otimiza o processo de procurement e melhora a eficiência operacional dos hotéis.

## 2. Funcionalidades Principais

### 2.1 Papéis de Usuário

| Papel | Método de Registro | Permissões Principais |
|-------|-------------------|----------------------|
| Comprador Hotel | Registro por convite/empresa | Criar cotações, gerenciar fornecedores, visualizar relatórios, aprovar compras |
| Administrador Hotel | Configuração inicial | Todas as permissões + gestão de usuários e configurações da empresa |

### 2.2 Módulos de Funcionalidades

Nossa plataforma de procurement hoteleiro consiste nas seguintes páginas principais:

1. **Dashboard Principal**: widgets de resumo, gráficos de performance, notificações importantes, acesso rápido às funcionalidades.
2. **Gestão de Cotações**: lista de cotações ativas, histórico, filtros avançados, criação de novas cotações.
3. **Nova Cotação**: formulário de criação, seleção de categorias, especificações de produtos/serviços, definição de prazos.
4. **Detalhes da Cotação**: visualização completa, propostas recebidas, comparação de fornecedores, chat com fornecedores.
5. **Fornecedores**: diretório de fornecedores, avaliações, histórico de transações, gestão de relacionamento.
6. **Relatórios**: análises de gastos, performance de fornecedores, economia gerada, dashboards customizáveis.
7. **Configurações**: perfil da empresa, preferências de cotação, integrações, gestão de usuários.

### 2.3 Detalhes das Páginas

| Nome da Página | Nome do Módulo | Descrição da Funcionalidade |
|----------------|----------------|-----------------------------|
| Dashboard Principal | Widget de Resumo | Exibir métricas principais: cotações ativas, economia do mês, fornecedores ativos |
| Dashboard Principal | Gráficos de Performance | Visualizar tendências de gastos, comparação mensal, categorias mais cotadas |
| Dashboard Principal | Notificações | Mostrar alertas de cotações vencendo, novas propostas, aprovações pendentes |
| Dashboard Principal | Acesso Rápido | Botões para criar nova cotação, buscar fornecedores, ver relatórios |
| Gestão de Cotações | Lista de Cotações | Exibir todas as cotações com status, filtros por data, categoria, fornecedor |
| Gestão de Cotações | Filtros Avançados | Filtrar por status, categoria, valor, data, fornecedor específico |
| Nova Cotação | Formulário de Criação | Inserir detalhes do produto/serviço, quantidade, especificações técnicas |
| Nova Cotação | Seleção de Categorias | Escolher categoria (alimentos, bebidas, amenities, equipamentos, serviços) |
| Nova Cotação | Configurações de Prazo | Definir prazo para recebimento de propostas, data de entrega desejada |
| Detalhes da Cotação | Visualização Completa | Mostrar todos os detalhes da cotação, anexos, especificações |
| Detalhes da Cotação | Propostas Recebidas | Listar todas as propostas com preços, prazos, condições |
| Detalhes da Cotação | Comparação de Fornecedores | Tabela comparativa de propostas, ranking por critérios |
| Detalhes da Cotação | Chat com Fornecedores | Sistema de mensagens para esclarecimentos e negociação |
| Fornecedores | Diretório | Listar fornecedores cadastrados com filtros por categoria, localização |
| Fornecedores | Avaliações | Sistema de rating e comentários sobre fornecedores |
| Fornecedores | Histórico de Transações | Visualizar compras anteriores, performance, pontualidade |
| Relatórios | Análise de Gastos | Gráficos de gastos por categoria, período, fornecedor |
| Relatórios | Performance de Fornecedores | Métricas de qualidade, pontualidade, competitividade |
| Relatórios | Economia Gerada | Cálculo de economia através do processo de cotação |
| Configurações | Perfil da Empresa | Dados do hotel, contatos, preferências de comunicação |
| Configurações | Integrações | Configurar conexão com Apoio Cotações, outros sistemas |
| Configurações | Gestão de Usuários | Adicionar/remover usuários, definir permissões |

## 3. Processo Principal

**Fluxo do Comprador do Hotel:**

1. O comprador acessa o dashboard e visualiza o resumo das cotações ativas
2. Para criar uma nova cotação, acessa a página "Nova Cotação"
3. Preenche os detalhes do produto/serviço necessário, seleciona a categoria e define prazos
4. A cotação é enviada automaticamente via API para a plataforma Apoio Cotações
5. Os fornecedores recebem a solicitação e enviam suas propostas através da Apoio
6. As propostas aparecem na página "Detalhes da Cotação" para análise
7. O comprador compara as propostas, pode negociar via chat e seleciona a melhor opção
8. Após aprovação, o pedido é finalizado e o processo é registrado no histórico
9. Relatórios são atualizados automaticamente com as novas informações

```mermaid
graph TD
    A[Dashboard Principal] --> B[Nova Cotação]
    A --> C[Gestão de Cotações]
    B --> D[Detalhes da Cotação]
    C --> D
    D --> E[Fornecedores]
    D --> F[Chat/Negociação]
    F --> G[Aprovação/Finalização]
    A --> H[Relatórios]
    A --> I[Configurações]
    G --> H
```

## 4. Design da Interface do Usuário

### 4.1 Estilo de Design

- **Cores Primárias**: Azul profissional (#2563EB), Branco (#FFFFFF), Cinza claro (#F8FAFC)
- **Cores Secundárias**: Cinza médio (#64748B), Verde para sucesso (#10B981), Laranja para alertas (#F59E0B)
- **Estilo de Botões**: Bordas arredondadas (8px), sombras sutis, efeitos hover suaves
- **Tipografia**: Inter ou similar, tamanhos 14px (corpo), 16px (subtítulos), 24px+ (títulos)
- **Layout**: Grid baseado em cards, navegação superior fixa, sidebar retrátil
- **Ícones**: Lucide ou Heroicons, relacionados à hotelaria (🏨 hotel, 🛏️ cama, 🍽️ talheres, 📦 produtos)

### 4.2 Visão Geral do Design das Páginas

| Nome da Página | Nome do Módulo | Elementos da UI |
|----------------|----------------|----------------|
| Dashboard Principal | Widget de Resumo | Cards brancos com bordas sutis, ícones coloridos, números grandes em azul |
| Dashboard Principal | Gráficos | Charts responsivos com paleta azul/verde, tooltips interativos |
| Dashboard Principal | Notificações | Lista com ícones de status, cores de prioridade (verde/laranja/vermelho) |
| Nova Cotação | Formulário | Campos organizados em steps, validação em tempo real, botões de ação em laranja |
| Gestão de Cotações | Tabela | Tabela responsiva com filtros, badges de status coloridos, ações por linha |
| Detalhes da Cotação | Comparação | Tabela comparativa com destaque para melhor proposta, botões de ação |
| Fornecedores | Cards | Grid de cards com foto, rating em estrelas, badges de categoria |
| Relatórios | Dashboards | Gráficos interativos, filtros de data, exportação em PDF/Excel |
| Configurações | Formulários | Seções organizadas em tabs, switches para configurações, botões de salvar |

### 4.3 Responsividade

A plataforma é desenvolvida com abordagem mobile-first, garantindo experiência otimizada em tablets e smartphones. Inclui navegação touch-friendly, menus colapsáveis e reorganização automática de widgets em telas menores.