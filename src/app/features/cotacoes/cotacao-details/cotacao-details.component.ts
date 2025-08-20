import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDividerModule } from '@angular/material/divider';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogModule } from '@angular/material/dialog';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Subject, takeUntil } from 'rxjs';

export interface CotacaoDetalhes {
  id: string;
  numero: string;
  titulo: string;
  categoria: string;
  status: 'rascunho' | 'ativa' | 'finalizada' | 'cancelada';
  dataVencimento: Date;
  dataCriacao: Date;
  valorEstimado: number;
  descricao: string;
  hotel: {
    nome: string;
    cnpj: string;
    endereco: string;
  };
  itens: ItemCotacao[];
  propostas: Proposta[];
  fornecedoresSelecionados: string[];
  observacoes?: string;
}

export interface ItemCotacao {
  id: string;
  descricao: string;
  categoria: string;
  quantidade: number;
  unidade: string;
  especificacoes?: string;
  valorEstimado?: number;
}

export interface Proposta {
  id: string;
  fornecedorId: string;
  fornecedorNome: string;
  fornecedorRating: number;
  dataEnvio: Date;
  status: 'pendente' | 'enviada' | 'aceita' | 'rejeitada';
  valorTotal: number;
  prazoEntrega: number;
  condicoesPagamento: string;
  observacoes?: string;
  itens: ItemProposta[];
  documentos?: string[];
  validadeOferta: Date;
}

export interface ItemProposta {
  itemId: string;
  valorUnitario: number;
  valorTotal: number;
  marca?: string;
  modelo?: string;
  observacoes?: string;
}

@Component({
  selector: 'app-cotacao-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatTabsModule,
    MatTableModule,
    MatProgressBarModule,
    MatDividerModule,
    MatMenuModule,
    MatSnackBarModule,
    MatDialogModule,
    MatBadgeModule,
    MatTooltipModule
  ],
  templateUrl: './cotacao-details.component.html',
  styleUrl: './cotacao-details.component.scss'
})
export class CotacaoDetailsComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  cotacao: CotacaoDetalhes | null = null;
  loading = true;
  selectedTab = 0;
  
  // Colunas da tabela de comparação
  displayedColumns: string[] = ['item', 'especificacao', 'quantidade'];
  displayedPropostasColumns: string[] = ['fornecedor', 'valor', 'prazo', 'pagamento', 'acoes'];
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}
  
  ngOnInit(): void {
    this.route.params.pipe(
      takeUntil(this.destroy$)
    ).subscribe(params => {
      const id = params['id'];
      this.loadCotacaoDetails(id);
    });
  }
  
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  
  private loadCotacaoDetails(id: string): void {
    this.loading = true;
    
    // Simular carregamento de dados
    setTimeout(() => {
      this.cotacao = this.getMockCotacao(id);
      this.setupComparacaoColumns();
      this.loading = false;
    }, 1000);
  }
  
  private getMockCotacao(id: string): CotacaoDetalhes {
    return {
      id,
      numero: 'COT-2024-001',
      titulo: 'Equipamentos de Cozinha - Hotel Luxo',
      categoria: 'Equipamentos',
      status: 'ativa',
      dataVencimento: new Date('2024-02-15'),
      dataCriacao: new Date('2024-01-15'),
      valorEstimado: 45000,
      descricao: 'Cotação para aquisição de equipamentos de cozinha industrial para renovação do restaurante principal.',
      hotel: {
        nome: 'Hotel Luxo Palace',
        cnpj: '12.345.678/0001-90',
        endereco: 'Av. Atlântica, 1000 - Copacabana, Rio de Janeiro'
      },
      itens: [
        {
          id: '1',
          descricao: 'Fogão Industrial 6 Bocas',
          categoria: 'Equipamentos',
          quantidade: 2,
          unidade: 'unidade',
          especificacoes: 'Aço inox, queimadores de alta potência',
          valorEstimado: 8000
        },
        {
          id: '2',
          descricao: 'Geladeira Industrial 4 Portas',
          categoria: 'Refrigeração',
          quantidade: 1,
          unidade: 'unidade',
          especificacoes: 'Capacidade 1200L, temperatura -2°C a +8°C',
          valorEstimado: 12000
        },
        {
          id: '3',
          descricao: 'Forno Combinado',
          categoria: 'Equipamentos',
          quantidade: 1,
          unidade: 'unidade',
          especificacoes: 'Capacidade 10 GN 1/1, vapor e calor seco',
          valorEstimado: 25000
        }
      ],
      propostas: [
        {
          id: '1',
          fornecedorId: 'f1',
          fornecedorNome: 'Equipamentos Hoteleiros Ltda',
          fornecedorRating: 4.8,
          dataEnvio: new Date('2024-01-20'),
          status: 'enviada',
          valorTotal: 42500,
          prazoEntrega: 15,
          condicoesPagamento: '30% entrada, 70% em 30 dias',
          validadeOferta: new Date('2024-02-20'),
          itens: [
            { itemId: '1', valorUnitario: 7500, valorTotal: 15000 },
            { itemId: '2', valorUnitario: 11000, valorTotal: 11000 },
            { itemId: '3', valorUnitario: 16500, valorTotal: 16500 }
          ]
        },
        {
          id: '2',
          fornecedorId: 'f2',
          fornecedorNome: 'Cozinha Profissional S.A.',
          fornecedorRating: 4.5,
          dataEnvio: new Date('2024-01-22'),
          status: 'enviada',
          valorTotal: 44800,
          prazoEntrega: 20,
          condicoesPagamento: '50% entrada, 50% na entrega',
          validadeOferta: new Date('2024-02-22'),
          itens: [
            { itemId: '1', valorUnitario: 8000, valorTotal: 16000 },
            { itemId: '2', valorUnitario: 12300, valorTotal: 12300 },
            { itemId: '3', valorUnitario: 16500, valorTotal: 16500 }
          ]
        },
        {
          id: '3',
          fornecedorId: 'f3',
          fornecedorNome: 'Inox Master Equipamentos',
          fornecedorRating: 4.2,
          dataEnvio: new Date('2024-01-25'),
          status: 'enviada',
          valorTotal: 41200,
          prazoEntrega: 25,
          condicoesPagamento: 'À vista com 5% desconto',
          validadeOferta: new Date('2024-02-25'),
          itens: [
            { itemId: '1', valorUnitario: 7200, valorTotal: 14400 },
            { itemId: '2', valorUnitario: 10800, valorTotal: 10800 },
            { itemId: '3', valorUnitario: 16000, valorTotal: 16000 }
          ]
        }
      ],
      fornecedoresSelecionados: ['f1', 'f2', 'f3'],
      observacoes: 'Priorizar fornecedores com certificação ISO e garantia mínima de 2 anos.'
    };
  }
  
  private setupComparacaoColumns(): void {
    if (this.cotacao?.propostas) {
      this.displayedColumns = ['item', 'especificacao', 'quantidade'];
      this.cotacao.propostas.forEach(proposta => {
        this.displayedColumns.push(proposta.fornecedorNome);
      });
    }
  }
  
  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'rascunho': 'warn',
      'ativa': 'primary',
      'finalizada': 'accent',
      'cancelada': 'warn'
    };
    return colors[status] || 'primary';
  }
  
  getStatusIcon(status: string): string {
    const icons: { [key: string]: string } = {
      'rascunho': 'edit',
      'ativa': 'schedule',
      'finalizada': 'check_circle',
      'cancelada': 'cancel'
    };
    return icons[status] || 'help';
  }
  
  getPropostaStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'pendente': 'warn',
      'enviada': 'primary',
      'aceita': 'accent',
      'rejeitada': 'warn'
    };
    return colors[status] || 'primary';
  }
  
  getMelhorProposta(): Proposta | null {
    if (!this.cotacao?.propostas) return null;
    
    return this.cotacao.propostas.reduce((melhor, atual) => {
      if (!melhor) return atual;
      return atual.valorTotal < melhor.valorTotal ? atual : melhor;
    }, null as Proposta | null);
  }
  
  getValorItemProposta(itemId: string, proposta: Proposta): number {
    const item = proposta.itens.find(i => i.itemId === itemId);
    return item?.valorTotal || 0;
  }
  
  getMenorValorItem(itemId: string): number {
    if (!this.cotacao?.propostas) return 0;
    
    const valores = this.cotacao.propostas.map(proposta => 
      this.getValorItemProposta(itemId, proposta)
    ).filter(valor => valor > 0);
    
    return valores.length > 0 ? Math.min(...valores) : 0;
  }
  
  aceitarProposta(proposta: Proposta): void {
    proposta.status = 'aceita';
    this.snackBar.open(`Proposta de ${proposta.fornecedorNome} aceita!`, 'Fechar', {
      duration: 3000
    });
  }
  
  rejeitarProposta(proposta: Proposta): void {
    proposta.status = 'rejeitada';
    this.snackBar.open(`Proposta de ${proposta.fornecedorNome} rejeitada!`, 'Fechar', {
      duration: 3000
    });
  }
  
  solicitarEsclarecimento(proposta: Proposta): void {
    this.snackBar.open(`Solicitação de esclarecimento enviada para ${proposta.fornecedorNome}`, 'Fechar', {
      duration: 3000
    });
  }
  
  exportarComparacao(): void {
    this.snackBar.open('Comparação exportada com sucesso!', 'Fechar', {
      duration: 3000
    });
  }
  
  editarCotacao(): void {
    this.router.navigate(['/cotacoes/editar', this.cotacao?.id]);
  }
  
  duplicarCotacao(): void {
    this.snackBar.open('Cotação duplicada com sucesso!', 'Fechar', {
      duration: 3000
    });
  }
  
  cancelarCotacao(): void {
    if (this.cotacao) {
      this.cotacao.status = 'cancelada';
      this.snackBar.open('Cotação cancelada!', 'Fechar', {
        duration: 3000
      });
    }
  }
  
  finalizarCotacao(): void {
    if (this.cotacao) {
      this.cotacao.status = 'finalizada';
      this.snackBar.open('Cotação finalizada!', 'Fechar', {
        duration: 3000
      });
    }
  }
  
  voltarParaLista(): void {
    this.router.navigate(['/cotacoes']);
  }
}