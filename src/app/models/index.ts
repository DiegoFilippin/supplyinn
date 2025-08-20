// Exportar todos os modelos
export * from './hotel.model';

// Tipos utilitários
export type StatusCotacao = 'rascunho' | 'publicada' | 'em_andamento' | 'finalizada' | 'cancelada';
export type StatusProposta = 'pendente' | 'aceita' | 'rejeitada';
export type UserRole = 'comprador' | 'administrador';

// Interfaces para dashboard
export interface DashboardMetrics {
  cotacoesAtivas: number;
  cotacoesFinalizadas: number;
  fornecedoresAtivos: number;
  economiaTotal: number;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string[];
    borderColor?: string[];
  }[];
}