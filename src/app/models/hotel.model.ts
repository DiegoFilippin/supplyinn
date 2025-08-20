export interface Hotel {
  id: string;
  nome: string;
  cnpj: string;
  endereco: string;
  cidade: string;
  estado: string;
  cep: string;
  telefone: string;
  email: string;
  responsavel: string;
  categoria: string;
  estrelas: number;
  quartos: number;
  funcionarios: number;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  hotel_id: string;
  email: string;
  nome: string;
  cargo?: string;
  role: 'comprador' | 'administrador';
  created_at: Date;
  updated_at: Date;
}

export interface Categoria {
  id: string;
  nome: string;
  codigo: string;
  descricao?: string;
  icone?: string;
  ativa: boolean;
  created_at: Date;
}

export interface Cotacao {
  id: string;
  numero?: string;
  user_id: string;
  categoria_id: string;
  titulo: string;
  descricao: string;
  status: 'rascunho' | 'publicada' | 'em_andamento' | 'finalizada' | 'cancelada';
  prazo_entrega?: Date;
  prazo_propostas?: Date;
  especificacoes?: any;
  valor_estimado?: number;
  created_at: Date;
  updated_at: Date;
  categoria?: Categoria;
  user?: User;
  propostas?: Proposta[];
  items?: CotacaoItem[];
  // Propriedades para compatibilidade com mock data
  dataVencimento?: Date;
  dataCriacao?: Date;
  hotelId?: string;
  criadoPor?: string;
  itens?: any[];
  valorEstimado?: number;
  observacoes?: string;
}

export interface CotacaoItem {
  id: string;
  cotacao_id: string;
  nome_item: string;
  quantidade: number;
  unidade: string;
  especificacoes?: string;
  valor_unitario_estimado?: number;
}

export interface Proposta {
  id: string;
  cotacao_id: string;
  fornecedor_id: string;
  valor_total: number;
  prazo_entrega_dias: number;
  observacoes?: string;
  status: 'pendente' | 'aceita' | 'rejeitada';
  detalhes_proposta?: any;
  created_at: Date;
  fornecedor?: Fornecedor;
}

export interface Fornecedor {
  id: string;
  nome: string;
  cnpj: string;
  email: string;
  telefone?: string;
  endereco?: string;
  categorias?: string[];
  rating: number;
  total_avaliacoes: number;
  ativo: boolean;
  created_at: Date;
}

// DTOs para formulários
export interface CotacaoCreateDto {
  titulo: string;
  descricao: string;
  categoria_id: string;
  prazo_entrega?: Date;
  prazo_propostas?: Date;
  especificacoes?: any;
  valor_estimado?: number;
  items: CotacaoItemCreateDto[];
}

export interface CotacaoItemCreateDto {
  nome_item: string;
  quantidade: number;
  unidade: string;
  especificacoes?: string;
  valor_unitario_estimado?: number;
}