# Documento de Arquitetura Técnica - SupplyINN Hotel Procurement

## 1. Design da Arquitetura

```mermaid
graph TD
    A[Navegador do Usuário] --> B[Aplicação Frontend Angular]
    B --> C[Supabase SDK]
    B --> D[API Apoio Cotações]
    C --> E[Serviços Supabase]
    
    subgraph "Camada Frontend"
        B
    end
    
    subgraph "Camada de Serviços"
        E
        D
    end
    
    subgraph "Serviços Supabase"
        E --> F[PostgreSQL Database]
        E --> G[Authentication]
        E --> H[Real-time Subscriptions]
        E --> I[Storage]
    end
    
    subgraph "Serviços Externos"
        D
    end
```

## 2. Descrição das Tecnologias

- **Frontend**: Angular@17 + Angular Material@17 + TailwindCSS@3 + TypeScript@5
- **Backend**: Supabase (PostgreSQL + Auth + Real-time + Storage)
- **Integração Externa**: API REST Apoio Cotações
- **Build Tool**: Angular CLI + Vite
- **Charts**: Chart.js ou ng2-charts
- **Icons**: Lucide Angular ou Angular Material Icons

## 3. Definições de Rotas

| Rota | Propósito |
|------|----------|
| /dashboard | Dashboard principal com widgets de resumo e métricas |
| /cotacoes | Página de gestão de cotações com lista e filtros |
| /cotacoes/nova | Formulário para criar nova cotação |
| /cotacoes/:id | Detalhes de uma cotação específica com propostas |
| /fornecedores | Diretório de fornecedores com filtros e avaliações |
| /fornecedores/:id | Perfil detalhado do fornecedor |
| /relatorios | Dashboards de relatórios e análises |
| /configuracoes | Configurações da empresa e usuário |
| /login | Página de autenticação |
| /perfil | Perfil do usuário logado |

## 4. Definições de API

### 4.1 APIs Principais

**Autenticação de usuário**
```
POST /auth/login
```

Request:
| Nome do Parâmetro | Tipo | Obrigatório | Descrição |
|-------------------|------|-------------|----------|
| email | string | true | Email do usuário |
| password | string | true | Senha do usuário |

Response:
| Nome do Parâmetro | Tipo | Descrição |
|-------------------|------|----------|
| access_token | string | Token JWT para autenticação |
| user | object | Dados do usuário |

**Gestão de Cotações**
```
GET /api/cotacoes
POST /api/cotacoes
GET /api/cotacoes/:id
PUT /api/cotacoes/:id
```

**Integração Apoio Cotações**
```
POST /api/apoio/cotacoes
GET /api/apoio/propostas/:cotacao_id
```

Request (Nova Cotação):
| Nome do Parâmetro | Tipo | Obrigatório | Descrição |
|-------------------|------|-------------|----------|
| titulo | string | true | Título da cotação |
| descricao | string | true | Descrição detalhada |
| categoria | string | true | Categoria do produto/serviço |
| quantidade | number | true | Quantidade solicitada |
| prazo_entrega | date | true | Data limite para entrega |
| especificacoes | object | false | Especificações técnicas |

Response:
| Nome do Parâmetro | Tipo | Descrição |
|-------------------|------|----------|
| id | string | ID único da cotação |
| status | string | Status atual da cotação |
| created_at | timestamp | Data de criação |

Exemplo:
```json
{
  "titulo": "Amenities para quartos - Shampoo e Condicionador",
  "descricao": "Shampoo e condicionador para amenities dos quartos, fragrância neutra",
  "categoria": "amenities",
  "quantidade": 500,
  "prazo_entrega": "2024-02-15",
  "especificacoes": {
    "volume": "30ml",
    "tipo_embalagem": "frasco_plastico",
    "fragrancia": "neutra"
  }
}
```

## 5. Diagrama da Arquitetura do Servidor

```mermaid
graph TD
    A[Cliente / Frontend Angular] --> B[Camada de Serviços Angular]
    B --> C[Supabase Client SDK]
    B --> D[HTTP Client (Apoio API)]
    C --> E[Supabase Backend]
    D --> F[API Apoio Cotações]
    
    subgraph "Frontend Angular"
        B
        G[Components]
        H[Services]
        I[Guards]
        J[Interceptors]
    end
    
    subgraph "Supabase Backend"
        E --> K[PostgreSQL]
        E --> L[Auth Service]
        E --> M[Real-time]
        E --> N[Storage]
    end
```

## 6. Modelo de Dados

### 6.1 Definição do Modelo de Dados

```mermaid
erDiagram
    HOTELS ||--o{ USERS : has
    USERS ||--o{ COTACOES : creates
    COTACOES ||--o{ PROPOSTAS : receives
    FORNECEDORES ||--o{ PROPOSTAS : submits
    COTACOES ||--o{ COTACAO_ITEMS : contains
    CATEGORIAS ||--o{ COTACOES : categorizes
    
    HOTELS {
        uuid id PK
        string nome
        string cnpj
        string endereco
        string telefone
        string email
        timestamp created_at
    }
    
    USERS {
        uuid id PK
        uuid hotel_id FK
        string email
        string nome
        string cargo
        string role
        timestamp created_at
    }
    
    COTACOES {
        uuid id PK
        uuid user_id FK
        uuid categoria_id FK
        string titulo
        text descricao
        string status
        date prazo_entrega
        timestamp prazo_propostas
        jsonb especificacoes
        decimal valor_estimado
        timestamp created_at
        timestamp updated_at
    }
    
    COTACAO_ITEMS {
        uuid id PK
        uuid cotacao_id FK
        string nome_item
        integer quantidade
        string unidade
        text especificacoes
        decimal valor_unitario_estimado
    }
    
    PROPOSTAS {
        uuid id PK
        uuid cotacao_id FK
        uuid fornecedor_id FK
        decimal valor_total
        integer prazo_entrega_dias
        text observacoes
        string status
        jsonb detalhes_proposta
        timestamp created_at
    }
    
    FORNECEDORES {
        uuid id PK
        string nome
        string cnpj
        string email
        string telefone
        text endereco
        jsonb categorias
        decimal rating
        integer total_avaliacoes
        boolean ativo
        timestamp created_at
    }
    
    CATEGORIAS {
        uuid id PK
        string nome
        string codigo
        text descricao
        string icone
        boolean ativa
    }
```

### 6.2 Linguagem de Definição de Dados (DDL)

**Tabela de Hotéis (hotels)**
```sql
-- Criar tabela
CREATE TABLE hotels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome VARCHAR(255) NOT NULL,
    cnpj VARCHAR(18) UNIQUE NOT NULL,
    endereco TEXT,
    telefone VARCHAR(20),
    email VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar índices
CREATE INDEX idx_hotels_cnpj ON hotels(cnpj);
CREATE INDEX idx_hotels_nome ON hotels(nome);
```

**Tabela de Usuários (users)**
```sql
-- Criar tabela
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    hotel_id UUID REFERENCES hotels(id),
    email VARCHAR(255) UNIQUE NOT NULL,
    nome VARCHAR(255) NOT NULL,
    cargo VARCHAR(100),
    role VARCHAR(50) DEFAULT 'comprador' CHECK (role IN ('comprador', 'administrador')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar índices
CREATE INDEX idx_users_hotel_id ON users(hotel_id);
CREATE INDEX idx_users_email ON users(email);
```

**Tabela de Categorias (categorias)**
```sql
-- Criar tabela
CREATE TABLE categorias (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome VARCHAR(100) NOT NULL,
    codigo VARCHAR(50) UNIQUE NOT NULL,
    descricao TEXT,
    icone VARCHAR(50),
    ativa BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Dados iniciais
INSERT INTO categorias (nome, codigo, descricao, icone) VALUES
('Alimentos e Bebidas', 'alimentos_bebidas', 'Produtos alimentícios e bebidas para restaurante e room service', 'utensils'),
('Amenities', 'amenities', 'Produtos de higiene e cortesia para quartos', 'gift'),
('Equipamentos', 'equipamentos', 'Equipamentos e mobiliário para hotel', 'settings'),
('Limpeza', 'limpeza', 'Produtos e equipamentos de limpeza', 'spray'),
('Serviços', 'servicos', 'Serviços terceirizados e manutenção', 'tool'),
('Tecnologia', 'tecnologia', 'Equipamentos de TI e telecomunicações', 'monitor');
```

**Tabela de Cotações (cotacoes)**
```sql
-- Criar tabela
CREATE TABLE cotacoes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    categoria_id UUID REFERENCES categorias(id),
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'rascunho' CHECK (status IN ('rascunho', 'publicada', 'em_andamento', 'finalizada', 'cancelada')),
    prazo_entrega DATE,
    prazo_propostas TIMESTAMP WITH TIME ZONE,
    especificacoes JSONB,
    valor_estimado DECIMAL(12,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar índices
CREATE INDEX idx_cotacoes_user_id ON cotacoes(user_id);
CREATE INDEX idx_cotacoes_categoria_id ON cotacoes(categoria_id);
CREATE INDEX idx_cotacoes_status ON cotacoes(status);
CREATE INDEX idx_cotacoes_created_at ON cotacoes(created_at DESC);
```

**Permissões Supabase**
```sql
-- Permissões básicas para role anon
GRANT SELECT ON categorias TO anon;

-- Permissões completas para role authenticated
GRANT ALL PRIVILEGES ON hotels TO authenticated;
GRANT ALL PRIVILEGES ON users TO authenticated;
GRANT ALL PRIVILEGES ON cotacoes TO authenticated;
GRANT ALL PRIVILEGES ON categorias TO authenticated;
GRANT ALL PRIVILEGES ON propostas TO authenticated;
GRANT ALL PRIVILEGES ON fornecedores TO authenticated;
```