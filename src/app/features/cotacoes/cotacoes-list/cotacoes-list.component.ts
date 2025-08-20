import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatBadgeModule } from '@angular/material/badge';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { CotacaoService } from '../../../services/cotacao.service';
import { Cotacao, StatusCotacao } from '../../../models';

@Component({
  selector: 'app-cotacoes-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatChipsModule,
    MatMenuModule,
    MatTooltipModule,
    MatBadgeModule,
    MatProgressSpinnerModule,
    MatDividerModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './cotacoes-list.component.html',
  styleUrl: './cotacoes-list.component.scss'
})
export class CotacoesListComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = [
    'numero',
    'titulo',
    'categoria',
    'status',
    'dataVencimento',
    'propostas',
    'valorEstimado',
    'actions'
  ];

  dataSource = new MatTableDataSource<Cotacao>([]);
  searchControl = new FormControl('');
  statusFilter = new FormControl('');
  categoriaFilter = new FormControl('');

  statusOptions = [
    { value: '', label: 'Todos os Status' },
    { value: 'rascunho', label: 'Rascunho' },
    { value: 'publicada', label: 'Publicada' },
    { value: 'em_andamento', label: 'Em Andamento' },
    { value: 'finalizada', label: 'Finalizada' },
    { value: 'cancelada', label: 'Cancelada' }
  ];

  categoriaOptions = [
    { value: '', label: 'Todas as Categorias' },
    { value: 'produtos_limpeza', label: 'Produtos de Limpeza' },
    { value: 'equipamentos', label: 'Equipamentos' },
    { value: 'alimentos', label: 'Alimentos & Bebidas' },
    { value: 'moveis', label: 'Móveis' },
    { value: 'textil', label: 'Têxtil' },
    { value: 'manutencao', label: 'Manutenção' }
  ];

  isLoading = false;
  totalCotacoes = 0;

  constructor(private cotacaoService: CotacaoService) {}

  ngOnInit(): void {
    this.loadCotacoes();
    this.setupFilters();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  private loadCotacoes(): void {
    this.isLoading = true;
    
    // Dados mock para demonstração
    const mockCotacoes: Cotacao[] = [
      {
        id: '1',
        numero: 'COT-2024-001',
        user_id: 'user-1',
        categoria_id: 'produtos_limpeza',
        titulo: 'Produtos de Limpeza - Janeiro 2024',
        descricao: 'Cotação para produtos de limpeza do primeiro trimestre',
        status: 'publicada',
        created_at: new Date('2024-01-15'),
        updated_at: new Date('2024-01-15'),
        dataVencimento: new Date('2024-02-15'),
        dataCriacao: new Date('2024-01-15'),
        hotelId: 'hotel-1',
        criadoPor: 'user-1',
        itens: [],
        valorEstimado: 15000,
        observacoes: 'Entrega urgente necessária'
      },
      {
        id: '2',
        numero: 'COT-2024-002',
        user_id: 'user-1',
        categoria_id: 'equipamentos',
        titulo: 'Equipamentos de Cozinha',
        descricao: 'Renovação de equipamentos da cozinha principal',
        status: 'em_andamento',
        created_at: new Date('2024-01-18'),
        updated_at: new Date('2024-01-18'),
        dataVencimento: new Date('2024-02-20'),
        dataCriacao: new Date('2024-01-18'),
        hotelId: 'hotel-1',
        criadoPor: 'user-1',
        itens: [],
        valorEstimado: 45000
      },
      {
        id: '3',
        numero: 'COT-2024-003',
        user_id: 'user-1',
        categoria_id: 'moveis',
        titulo: 'Móveis para Quartos - Ala Norte',
        descricao: 'Substituição de móveis dos quartos da ala norte',
        status: 'finalizada',
        created_at: new Date('2024-01-10'),
        updated_at: new Date('2024-01-10'),
        dataVencimento: new Date('2024-01-30'),
        dataCriacao: new Date('2024-01-10'),
        hotelId: 'hotel-1',
        criadoPor: 'user-1',
        itens: [],
        valorEstimado: 32000
      },
      {
        id: '4',
        numero: 'COT-2024-004',
        user_id: 'user-1',
        categoria_id: 'alimentos',
        titulo: 'Alimentos e Bebidas - Fevereiro',
        descricao: 'Suprimentos para restaurante e bar',
        status: 'rascunho',
        created_at: new Date('2024-01-20'),
        updated_at: new Date('2024-01-20'),
        dataVencimento: new Date('2024-02-25'),
        dataCriacao: new Date('2024-01-20'),
        hotelId: 'hotel-1',
        criadoPor: 'user-1',
        itens: [],
        valorEstimado: 18500
      },
      {
        id: '5',
        numero: 'COT-2024-005',
        user_id: 'user-1',
        categoria_id: 'textil',
        titulo: 'Têxtil - Roupas de Cama e Banho',
        descricao: 'Renovação completa de enxoval',
        status: 'publicada',
        created_at: new Date('2024-01-22'),
        updated_at: new Date('2024-01-22'),
        dataVencimento: new Date('2024-03-01'),
        dataCriacao: new Date('2024-01-22'),
        hotelId: 'hotel-1',
        criadoPor: 'user-1',
        itens: [],
        valorEstimado: 25000
      }
    ];

    setTimeout(() => {
      this.dataSource.data = mockCotacoes;
      this.totalCotacoes = mockCotacoes.length;
      this.isLoading = false;
    }, 1000);
  }

  private setupFilters(): void {
    // Filtro de busca
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(value => {
        this.applyFilters();
      });

    // Filtros de status e categoria
    this.statusFilter.valueChanges.subscribe(() => this.applyFilters());
    this.categoriaFilter.valueChanges.subscribe(() => this.applyFilters());
  }

  private applyFilters(): void {
    this.dataSource.filterPredicate = (data: Cotacao, filter: string) => {
      const searchTerm = this.searchControl.value?.toLowerCase() || '';
      const statusFilter = this.statusFilter.value || '';
      const categoriaFilter = this.categoriaFilter.value || '';

      const matchesSearch = !searchTerm || 
        data.titulo.toLowerCase().includes(searchTerm) ||
        data.numero?.toLowerCase().includes(searchTerm) ||
        data.descricao?.toLowerCase().includes(searchTerm);

      const matchesStatus = !statusFilter || data.status === statusFilter;
      const matchesCategoria = !categoriaFilter || data.categoria_id === categoriaFilter;

      return matchesSearch && matchesStatus && matchesCategoria;
    };

    this.dataSource.filter = 'trigger';
  }

  getStatusColor(status: StatusCotacao): string {
    const colors = {
      'rascunho': 'warn',
      'publicada': 'primary',
      'em_andamento': 'accent',
      'finalizada': 'primary',
      'cancelada': 'warn'
    };
    return colors[status] || 'primary';
  }

  getStatusLabel(status: StatusCotacao): string {
    const labels = {
      'rascunho': 'Rascunho',
      'publicada': 'Publicada',
      'em_andamento': 'Em Andamento',
      'finalizada': 'Finalizada',
      'cancelada': 'Cancelada'
    };
    return labels[status] || status;
  }

  getCategoriaLabel(categoria: string): string {
    const labels: { [key: string]: string } = {
      'produtos_limpeza': 'Produtos de Limpeza',
      'equipamentos': 'Equipamentos',
      'alimentos': 'Alimentos & Bebidas',
      'moveis': 'Móveis',
      'textil': 'Têxtil',
      'manutencao': 'Manutenção'
    };
    return labels[categoria] || categoria;
  }

  isVencimentoProximo(dataVencimento: Date): boolean {
    const hoje = new Date();
    const diffTime = dataVencimento.getTime() - hoje.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3 && diffDays >= 0;
  }

  isVencida(dataVencimento: Date): boolean {
    const hoje = new Date();
    return dataVencimento < hoje;
  }

  getPropostasCount(cotacaoId: string): number {
    // Mock - em produção viria do serviço
    const mockCounts: { [key: string]: number } = {
      '1': 5,
      '2': 3,
      '3': 8,
      '4': 0,
      '5': 2
    };
    return mockCounts[cotacaoId] || 0;
  }

  duplicarCotacao(cotacao: Cotacao): void {
    console.log('Duplicando cotação:', cotacao.numero);
    // Implementar lógica de duplicação
  }

  cancelarCotacao(cotacao: Cotacao): void {
    console.log('Cancelando cotação:', cotacao.numero);
    // Implementar lógica de cancelamento
  }

  exportarCotacao(cotacao: Cotacao): void {
    console.log('Exportando cotação:', cotacao.numero);
    // Implementar lógica de exportação
  }

  getStatusCount(status: StatusCotacao): number {
    return this.dataSource.data.filter(cotacao => cotacao.status === status).length;
  }

  clearFilters(): void {
    this.searchControl.setValue('');
    this.statusFilter.setValue('');
    this.categoriaFilter.setValue('');
  }
}