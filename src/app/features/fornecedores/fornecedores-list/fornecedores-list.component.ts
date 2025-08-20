import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterModule } from '@angular/router';

export interface Fornecedor {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  categoria: string;
  rating: number;
  totalCotacoes: number;
  cotacoesAceitas: number;
  tempoMedioResposta: number; // em horas
  ultimaAtividade: Date;
  status: 'ativo' | 'inativo' | 'pendente';
  endereco: {
    cidade: string;
    estado: string;
    pais: string;
  };
  especialidades: string[];
  certificacoes: string[];
  avaliacaoMedia: number;
  totalAvaliacoes: number;
}

@Component({
  selector: 'app-fornecedores-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatChipsModule,
    MatBadgeModule,
    MatMenuModule,
    MatProgressSpinnerModule,
    MatPaginatorModule,
    MatDividerModule,
    MatTooltipModule,
    RouterModule
  ],
  templateUrl: './fornecedores-list.component.html',
  styleUrl: './fornecedores-list.component.scss'
})
export class FornecedoresListComponent implements OnInit {
  fornecedores: Fornecedor[] = [];
  fornecedoresFiltrados: Fornecedor[] = [];
  loading = false;
  
  // Controles de filtro
  searchControl = new FormControl('');
  categoriaControl = new FormControl('todos');
  statusControl = new FormControl('todos');
  ratingControl = new FormControl('todos');
  
  categorias = [
    'Alimentos e Bebidas',
    'Limpeza e Higiene',
    'Rouparia e Lavanderia',
    'Móveis e Decoração',
    'Tecnologia',
    'Manutenção',
    'Serviços Gerais'
  ];
  
  statusOptions = [
    { value: 'todos', label: 'Todos os Status' },
    { value: 'ativo', label: 'Ativo' },
    { value: 'inativo', label: 'Inativo' },
    { value: 'pendente', label: 'Pendente' }
  ];
  
  ratingOptions = [
    { value: 'todos', label: 'Todas as Avaliações' },
    { value: '5', label: '5 Estrelas' },
    { value: '4', label: '4+ Estrelas' },
    { value: '3', label: '3+ Estrelas' },
    { value: '2', label: '2+ Estrelas' }
  ];
  
  // Paginação
  pageSize = 12;
  currentPage = 0;
  totalFornecedores = 0;
  
  ngOnInit(): void {
    this.loadFornecedores();
    this.setupFilters();
  }
  
  loadFornecedores(): void {
    this.loading = true;
    
    // Mock data - em produção viria do serviço
    setTimeout(() => {
      this.fornecedores = [
        {
          id: '1',
          nome: 'Distribuidora Alimentos Premium',
          email: 'contato@alimentospremium.com',
          telefone: '(11) 3456-7890',
          categoria: 'Alimentos e Bebidas',
          rating: 4.8,
          totalCotacoes: 45,
          cotacoesAceitas: 38,
          tempoMedioResposta: 2.5,
          ultimaAtividade: new Date('2024-01-15'),
          status: 'ativo',
          endereco: {
            cidade: 'São Paulo',
            estado: 'SP',
            pais: 'Brasil'
          },
          especialidades: ['Carnes Premium', 'Frutos do Mar', 'Vinhos'],
          certificacoes: ['ISO 9001', 'HACCP', 'Orgânico'],
          avaliacaoMedia: 4.8,
          totalAvaliacoes: 156
        },
        {
          id: '2',
          nome: 'Clean Solutions Hotelaria',
          email: 'vendas@cleansolutions.com',
          telefone: '(11) 2345-6789',
          categoria: 'Limpeza e Higiene',
          rating: 4.6,
          totalCotacoes: 32,
          cotacoesAceitas: 28,
          tempoMedioResposta: 1.8,
          ultimaAtividade: new Date('2024-01-14'),
          status: 'ativo',
          endereco: {
            cidade: 'Rio de Janeiro',
            estado: 'RJ',
            pais: 'Brasil'
          },
          especialidades: ['Produtos Ecológicos', 'Equipamentos', 'Consultoria'],
          certificacoes: ['ISO 14001', 'Green Seal'],
          avaliacaoMedia: 4.6,
          totalAvaliacoes: 89
        },
        {
          id: '3',
          nome: 'Têxtil Hoteleiro Luxo',
          email: 'comercial@textilluxo.com',
          telefone: '(11) 4567-8901',
          categoria: 'Rouparia e Lavanderia',
          rating: 4.9,
          totalCotacoes: 28,
          cotacoesAceitas: 26,
          tempoMedioResposta: 3.2,
          ultimaAtividade: new Date('2024-01-13'),
          status: 'ativo',
          endereco: {
            cidade: 'Blumenau',
            estado: 'SC',
            pais: 'Brasil'
          },
          especialidades: ['Roupas de Cama', 'Toalhas Premium', 'Uniformes'],
          certificacoes: ['OEKO-TEX', 'GOTS'],
          avaliacaoMedia: 4.9,
          totalAvaliacoes: 67
        },
        {
          id: '4',
          nome: 'TechHotel Soluções',
          email: 'suporte@techhotel.com',
          telefone: '(11) 5678-9012',
          categoria: 'Tecnologia',
          rating: 4.4,
          totalCotacoes: 18,
          cotacoesAceitas: 15,
          tempoMedioResposta: 4.1,
          ultimaAtividade: new Date('2024-01-12'),
          status: 'ativo',
          endereco: {
            cidade: 'Campinas',
            estado: 'SP',
            pais: 'Brasil'
          },
          especialidades: ['Sistemas PMS', 'Wi-Fi Empresarial', 'Automação'],
          certificacoes: ['ISO 27001', 'Microsoft Partner'],
          avaliacaoMedia: 4.4,
          totalAvaliacoes: 43
        },
        {
          id: '5',
          nome: 'Móveis & Design Hotel',
          email: 'projetos@moveisdesign.com',
          telefone: '(11) 6789-0123',
          categoria: 'Móveis e Decoração',
          rating: 4.7,
          totalCotacoes: 22,
          cotacoesAceitas: 19,
          tempoMedioResposta: 5.5,
          ultimaAtividade: new Date('2024-01-11'),
          status: 'ativo',
          endereco: {
            cidade: 'Bento Gonçalves',
            estado: 'RS',
            pais: 'Brasil'
          },
          especialidades: ['Móveis Sob Medida', 'Decoração', 'Iluminação'],
          certificacoes: ['FSC', 'Design Award'],
          avaliacaoMedia: 4.7,
          totalAvaliacoes: 78
        },
        {
          id: '6',
          nome: 'Manutenção Express',
          email: 'atendimento@manutencaoexpress.com',
          telefone: '(11) 7890-1234',
          categoria: 'Manutenção',
          rating: 4.2,
          totalCotacoes: 35,
          cotacoesAceitas: 29,
          tempoMedioResposta: 1.2,
          ultimaAtividade: new Date('2024-01-10'),
          status: 'ativo',
          endereco: {
            cidade: 'São Paulo',
            estado: 'SP',
            pais: 'Brasil'
          },
          especialidades: ['Elétrica', 'Hidráulica', 'Ar Condicionado'],
          certificacoes: ['NR-10', 'CREA'],
          avaliacaoMedia: 4.2,
          totalAvaliacoes: 124
        }
      ];
      
      this.totalFornecedores = this.fornecedores.length;
      this.aplicarFiltros();
      this.loading = false;
    }, 1000);
  }
  
  setupFilters(): void {
    this.searchControl.valueChanges.subscribe(() => this.aplicarFiltros());
    this.categoriaControl.valueChanges.subscribe(() => this.aplicarFiltros());
    this.statusControl.valueChanges.subscribe(() => this.aplicarFiltros());
    this.ratingControl.valueChanges.subscribe(() => this.aplicarFiltros());
  }
  
  aplicarFiltros(): void {
    let filtrados = [...this.fornecedores];
    
    // Filtro de busca
    const searchTerm = this.searchControl.value?.toLowerCase() || '';
    if (searchTerm) {
      filtrados = filtrados.filter(f => 
        f.nome.toLowerCase().includes(searchTerm) ||
        f.email.toLowerCase().includes(searchTerm) ||
        f.categoria.toLowerCase().includes(searchTerm) ||
        f.especialidades.some(e => e.toLowerCase().includes(searchTerm))
      );
    }
    
    // Filtro de categoria
    const categoria = this.categoriaControl.value;
    if (categoria && categoria !== 'todos') {
      filtrados = filtrados.filter(f => f.categoria === categoria);
    }
    
    // Filtro de status
    const status = this.statusControl.value;
    if (status && status !== 'todos') {
      filtrados = filtrados.filter(f => f.status === status);
    }
    
    // Filtro de rating
    const rating = this.ratingControl.value;
    if (rating && rating !== 'todos') {
      const minRating = parseInt(rating);
      filtrados = filtrados.filter(f => f.rating >= minRating);
    }
    
    this.fornecedoresFiltrados = filtrados;
    this.totalFornecedores = filtrados.length;
    this.currentPage = 0;
  }
  
  getFornecedoresPaginados(): Fornecedor[] {
    const startIndex = this.currentPage * this.pageSize;
    return this.fornecedoresFiltrados.slice(startIndex, startIndex + this.pageSize);
  }
  
  onPageChange(event: any): void {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
  }
  
  getStatusColor(status: string): string {
    switch (status) {
      case 'ativo': return 'success';
      case 'inativo': return 'warn';
      case 'pendente': return 'accent';
      default: return 'primary';
    }
  }
  
  getStatusIcon(status: string): string {
    switch (status) {
      case 'ativo': return 'check_circle';
      case 'inativo': return 'cancel';
      case 'pendente': return 'schedule';
      default: return 'help';
    }
  }
  
  getRatingStars(rating: number): string[] {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push('star');
    }
    
    if (hasHalfStar) {
      stars.push('star_half');
    }
    
    while (stars.length < 5) {
      stars.push('star_border');
    }
    
    return stars;
  }
  
  getFornecedoresAtivos(): number {
    return this.fornecedores.filter(f => f.status === 'ativo').length;
  }
  
  getTaxaAceitacao(fornecedor: Fornecedor): number {
    return fornecedor.totalCotacoes > 0 
      ? (fornecedor.cotacoesAceitas / fornecedor.totalCotacoes) * 100 
      : 0;
  }
  
  getTempoRespostaTexto(horas: number): string {
    if (horas < 1) {
      return `${Math.round(horas * 60)}min`;
    } else if (horas < 24) {
      return `${horas.toFixed(1)}h`;
    } else {
      return `${Math.round(horas / 24)}d`;
    }
  }
  
  convidarFornecedor(): void {
    // Implementar convite de novo fornecedor
    console.log('Convidar novo fornecedor');
  }
  
  exportarFornecedores(): void {
    // Implementar exportação
    console.log('Exportar lista de fornecedores');
  }
  
  verDetalhes(fornecedor: Fornecedor): void {
    // Navegar para detalhes do fornecedor
    console.log('Ver detalhes:', fornecedor.nome);
  }
  
  editarFornecedor(fornecedor: Fornecedor): void {
    // Editar fornecedor
    console.log('Editar fornecedor:', fornecedor.nome);
  }
  
  alterarStatus(fornecedor: Fornecedor): void {
    // Alterar status do fornecedor
    const novoStatus = fornecedor.status === 'ativo' ? 'inativo' : 'ativo';
    fornecedor.status = novoStatus;
    console.log(`Status alterado para: ${novoStatus}`);
  }
  
  enviarMensagem(fornecedor: Fornecedor): void {
    // Enviar mensagem para fornecedor
    console.log('Enviar mensagem para:', fornecedor.nome);
  }
}