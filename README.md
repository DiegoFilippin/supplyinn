# SupplyINN - Plataforma de E-Procurement Hoteleiro

![Angular](https://img.shields.io/badge/Angular-17.3.0-red)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4.2-blue)
![Material Design](https://img.shields.io/badge/Material%20Design-17.3.0-purple)
![Supabase](https://img.shields.io/badge/Supabase-2.39.0-green)
![Express.js](https://img.shields.io/badge/Express.js-4.21.2-yellow)

## 📋 Sobre o Projeto

O **SupplyINN** é uma plataforma moderna de e-procurement desenvolvida especificamente para o setor hoteleiro. A solução oferece um sistema completo de gestão de cotações, fornecedores e compras, proporcionando maior eficiência e controle nos processos de aquisição.

### 🎯 Principais Funcionalidades

- **Gestão de Cotações**: Criação, acompanhamento e análise de cotações
- **Cadastro de Fornecedores**: Gerenciamento completo da base de fornecedores
- **Dashboard Analítico**: Visualização de métricas e indicadores de performance
- **Sistema de Autenticação**: Login seguro com integração Supabase
- **Relatórios Personalizados**: Geração de relatórios detalhados
- **Interface Responsiva**: Design adaptável para desktop e mobile

## 🚀 Tecnologias Utilizadas

### Frontend
- **Angular 17.3.0** - Framework principal
- **Angular Material 17.3.0** - Componentes UI
- **TypeScript 5.4.2** - Linguagem de programação
- **TailwindCSS 3.4.17** - Framework CSS
- **Chart.js 4.4.0** - Gráficos e visualizações
- **Lucide Angular 0.344.0** - Ícones

### Backend
- **Express.js 4.21.2** - Servidor Node.js
- **Supabase 2.39.0** - Backend-as-a-Service
- **CORS 2.8.5** - Controle de acesso
- **dotenv 17.2.1** - Variáveis de ambiente

### Ferramentas de Desenvolvimento
- **Angular CLI 17.3.0** - Interface de linha de comando
- **ESLint 8.57.0** - Linting de código
- **Karma & Jasmine** - Testes unitários
- **Concurrently 9.2.0** - Execução paralela de scripts
- **Nodemon 3.1.10** - Auto-reload do servidor

## 📦 Instalação

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Conta no Supabase

### Passos para Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/DiegoFilippin/supplyinn.git
   cd supplyinn
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente**
   ```bash
   cp .env.example .env
   ```
   
   Edite o arquivo `.env` com suas configurações do Supabase:
   ```env
   SUPABASE_URL=sua_url_do_supabase
   SUPABASE_ANON_KEY=sua_chave_anonima
   ```

4. **Configure o banco de dados**
   ```bash
   # Execute as migrações do Supabase
   npx supabase db push
   ```

## 🏃‍♂️ Executando o Projeto

### Desenvolvimento

```bash
# Executa frontend e backend simultaneamente
npm run dev

# Ou execute separadamente:
# Frontend (porta 4200)
npm start

# Backend (porta 3000)
npm run server:dev
```

### Produção

```bash
# Build do projeto
npm run build

# Os arquivos serão gerados na pasta dist/
```

## 📁 Estrutura do Projeto

```
supplyinn/
├── src/
│   ├── app/
│   │   ├── components/          # Componentes reutilizáveis
│   │   ├── core/               # Serviços principais
│   │   ├── features/           # Módulos de funcionalidades
│   │   │   ├── auth/          # Autenticação
│   │   │   ├── cotacoes/      # Gestão de cotações
│   │   │   ├── dashboard/     # Dashboard principal
│   │   │   ├── fornecedores/  # Gestão de fornecedores
│   │   │   └── relatorios/    # Relatórios
│   │   ├── guards/            # Guards de rota
│   │   ├── models/            # Interfaces e tipos
│   │   ├── services/          # Serviços da aplicação
│   │   └── shared/            # Módulos compartilhados
│   ├── assets/                # Recursos estáticos
│   └── environments/          # Configurações de ambiente
├── api/                       # Backend Express.js
│   ├── routes/               # Rotas da API
│   └── server.ts             # Servidor principal
├── supabase/                 # Configurações do Supabase
│   └── migrations/           # Migrações do banco
└── dist/                     # Build de produção
```

## 🔧 Configuração do Ambiente

### Supabase Setup

1. Crie um projeto no [Supabase](https://supabase.com)
2. Configure as tabelas necessárias usando as migrações em `supabase/migrations/`
3. Obtenha a URL e a chave anônima do projeto
4. Configure as variáveis de ambiente

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# Supabase
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_ANON_KEY=sua_chave_anonima

# API
API_PORT=3000
API_URL=http://localhost:3000

# Frontend
NG_PORT=4200
```

## 🧪 Testes

```bash
# Testes unitários
npm test

# Testes com coverage
npm run test:coverage

# Testes e2e
npm run e2e
```

## 📊 Scripts Disponíveis

- `npm start` - Inicia o servidor de desenvolvimento Angular
- `npm run build` - Build de produção
- `npm run dev` - Executa frontend e backend simultaneamente
- `npm run server:dev` - Inicia apenas o backend
- `npm test` - Executa testes unitários
- `npm run lint` - Executa linting do código

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Diego Filippin**
- GitHub: [@DiegoFilippin](https://github.com/DiegoFilippin)
- LinkedIn: [Diego Filippin](https://linkedin.com/in/diego-filippin)

## 🆘 Suporte

Se você encontrar algum problema ou tiver dúvidas, por favor:

1. Verifique as [Issues existentes](https://github.com/DiegoFilippin/supplyinn/issues)
2. Crie uma nova issue se necessário
3. Entre em contato através do LinkedIn

---

⭐ Se este projeto foi útil para você, considere dar uma estrela no repositório!
