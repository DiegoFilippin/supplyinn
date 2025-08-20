import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

export interface RelatorioMetrica {
  titulo: string;
  valor: string | number;
  variacao: number;
  icone: string;
  cor: 'primary' | 'success' | 'warning' | 'info';
}

export interface DadosGrafico {
  labels: string[];
  datasets: any[];
}

@Component({
  selector: 'app-relatorios',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    MatTabsModule,
    MatProgressSpinnerModule,
    MatDividerModule,
    MatChipsModule,
    MatMenuModule
  ],
  templateUrl: './relatorios.component.html',
  styleUrl: './relatorios.component.scss'
})
export class RelatoriosComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('cotacoesChart') cotacoesChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('economiaChart') economiaChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('fornecedoresChart') fornecedoresChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('categoriasChart') categoriasChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('tempoChart') tempoChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('performanceChart') performanceChartRef!: ElementRef<HTMLCanvasElement>;

  private charts: Chart[] = [];
  loading = false;

  // Controles de filtro
  periodoControl = new FormControl('30');
  dataInicioControl = new FormControl();
  dataFimControl = new FormControl();
  categoriaControl = new FormControl('todas');

  // Opções de filtro
  periodosOptions = [
    { value: '7', label: 'Últimos 7 dias' },
    { value: '30', label: 'Últimos 30 dias' },
    { value: '90', label: 'Últimos 3 meses' },
    { value: '365', label: 'Último ano' },
    { value: 'custom', label: 'Período personalizado' }
  ];

  categorias = [
    'Alimentos e Bebidas',
    'Limpeza e Higiene',
    'Rouparia e Lavanderia',
    'Móveis e Decoração',
    'Tecnologia',
    'Manutenção'
  ];

  // Métricas principais
  metricas: RelatorioMetrica[] = [
    {
      titulo: 'Total Economizado',
      valor: 'R$ 125.430',
      variacao: 15.2,
      icone: 'savings',
      cor: 'success'
    },
    {
      titulo: 'Cotações Realizadas',
      valor: 248,
      variacao: 8.5,
      icone: 'assignment',
      cor: 'primary'
    },
    {
      titulo: 'Fornecedores Ativos',
      valor: 67,
      variacao: 12.3,
      icone: 'business',
      cor: 'info'
    },
    {
      titulo: 'Tempo Médio Processo',
      valor: '3.2 dias',
      variacao: -18.7,
      icone: 'schedule',
      cor: 'warning'
    }
  ];

  ngOnInit(): void {
    this.loadRelatorioData();
    this.setupFilters();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.initializeCharts();
    }, 100);
  }

  ngOnDestroy(): void {
    this.charts.forEach(chart => chart.destroy());
  }

  loadRelatorioData(): void {
    this.loading = true;
    
    // Simular carregamento de dados
    setTimeout(() => {
      this.loading = false;
    }, 1000);
  }

  setupFilters(): void {
    this.periodoControl.valueChanges.subscribe(() => {
      this.loadRelatorioData();
      this.updateCharts();
    });
    
    this.categoriaControl.valueChanges.subscribe(() => {
      this.loadRelatorioData();
      this.updateCharts();
    });
  }

  initializeCharts(): void {
    this.createCotacoesChart();
    this.createEconomiaChart();
    this.createFornecedoresChart();
    this.createCategoriasChart();
    this.createTempoChart();
    this.createPerformanceChart();
  }

  createCotacoesChart(): void {
    const ctx = this.cotacoesChartRef.nativeElement.getContext('2d');
    if (ctx) {
      const chart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
          datasets: [{
            label: 'Cotações Criadas',
            data: [32, 45, 38, 52, 41, 48],
            borderColor: '#2563EB',
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            tension: 0.4,
            fill: true
          }, {
            label: 'Cotações Finalizadas',
            data: [28, 38, 35, 47, 38, 44],
            borderColor: '#10B981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            tension: 0.4,
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'top'
            },
            title: {
              display: true,
              text: 'Evolução das Cotações'
            }
          },
          scales: {
            y: {
              beginAtZero: true
            }
          }
        }
      });
      this.charts.push(chart);
    }
  }

  createEconomiaChart(): void {
    const ctx = this.economiaChartRef.nativeElement.getContext('2d');
    if (ctx) {
      const chart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
          datasets: [{
            label: 'Economia (R$)',
            data: [15420, 18750, 22100, 19800, 25300, 21650],
            backgroundColor: [
              '#10B981',
              '#059669',
              '#047857',
              '#065F46',
              '#064E3B',
              '#022C22'
            ],
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            },
            title: {
              display: true,
              text: 'Economia Mensal'
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: function(value) {
                  return 'R$ ' + value.toLocaleString();
                }
              }
            }
          }
        }
      });
      this.charts.push(chart);
    }
  }

  createFornecedoresChart(): void {
    const ctx = this.fornecedoresChartRef.nativeElement.getContext('2d');
    if (ctx) {
      const chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Ativos', 'Inativos', 'Pendentes'],
          datasets: [{
            data: [67, 12, 8],
            backgroundColor: [
              '#10B981',
              '#EF4444',
              '#F59E0B'
            ],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom'
            },
            title: {
              display: true,
              text: 'Status dos Fornecedores'
            }
          }
        }
      });
      this.charts.push(chart);
    }
  }

  createCategoriasChart(): void {
    const ctx = this.categoriasChartRef.nativeElement.getContext('2d');
    if (ctx) {
      const chart = new Chart(ctx, {
        type: 'polarArea',
        data: {
          labels: [
            'Alimentos',
            'Limpeza',
            'Rouparia',
            'Móveis',
            'Tecnologia',
            'Manutenção'
          ],
          datasets: [{
            data: [35, 28, 22, 18, 15, 12],
            backgroundColor: [
              '#2563EB',
              '#10B981',
              '#F59E0B',
              '#EF4444',
              '#8B5CF6',
              '#06B6D4'
            ],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'right'
            },
            title: {
              display: true,
              text: 'Cotações por Categoria'
            }
          }
        }
      });
      this.charts.push(chart);
    }
  }

  createTempoChart(): void {
    const ctx = this.tempoChartRef.nativeElement.getContext('2d');
    if (ctx) {
      const chart = new Chart(ctx, {
        type: 'radar',
        data: {
          labels: [
            'Criação',
            'Envio',
            'Resposta',
            'Análise',
            'Aprovação',
            'Finalização'
          ],
          datasets: [{
            label: 'Tempo Atual (dias)',
            data: [0.5, 0.8, 2.1, 1.2, 0.9, 0.3],
            borderColor: '#2563EB',
            backgroundColor: 'rgba(37, 99, 235, 0.2)',
            pointBackgroundColor: '#2563EB'
          }, {
            label: 'Meta (dias)',
            data: [0.3, 0.5, 1.5, 1.0, 0.7, 0.2],
            borderColor: '#10B981',
            backgroundColor: 'rgba(16, 185, 129, 0.2)',
            pointBackgroundColor: '#10B981'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'top'
            },
            title: {
              display: true,
              text: 'Tempo por Etapa do Processo'
            }
          },
          scales: {
            r: {
              beginAtZero: true,
              max: 3
            }
          }
        }
      });
      this.charts.push(chart);
    }
  }

  createPerformanceChart(): void {
    const ctx = this.performanceChartRef.nativeElement.getContext('2d');
    if (ctx) {
      const chart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Fornecedor A', 'Fornecedor B', 'Fornecedor C', 'Fornecedor D', 'Fornecedor E'],
          datasets: [{
            label: 'Taxa de Aceitação (%)',
            data: [95, 87, 92, 78, 89],
            backgroundColor: '#10B981',
            yAxisID: 'y'
          }, {
            label: 'Tempo Resposta (h)',
            data: [2.1, 4.5, 1.8, 6.2, 3.1],
            backgroundColor: '#F59E0B',
            type: 'line',
            yAxisID: 'y1'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'top'
            },
            title: {
              display: true,
              text: 'Performance dos Fornecedores'
            }
          },
          scales: {
            y: {
              type: 'linear',
              display: true,
              position: 'left',
              max: 100
            },
            y1: {
              type: 'linear',
              display: true,
              position: 'right',
              grid: {
                drawOnChartArea: false
              }
            }
          }
        }
      });
      this.charts.push(chart);
    }
  }

  updateCharts(): void {
    // Atualizar dados dos gráficos baseado nos filtros
    this.charts.forEach(chart => {
      chart.update();
    });
  }

  exportarRelatorio(): void {
    console.log('Exportar relatório');
  }

  agendarRelatorio(): void {
    console.log('Agendar relatório');
  }

  compartilharRelatorio(): void {
    console.log('Compartilhar relatório');
  }

  isPeriodoCustom(): boolean {
    return this.periodoControl.value === 'custom';
  }

  getVariacaoIcon(variacao: number): string {
    return variacao >= 0 ? 'trending_up' : 'trending_down';
  }

  getVariacaoColor(variacao: number): string {
    return variacao >= 0 ? 'success' : 'warn';
  }
}