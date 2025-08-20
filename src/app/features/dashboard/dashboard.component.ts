import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { RouterModule } from '@angular/router';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { CotacaoService } from '../../services/cotacao.service';
import { DashboardMetrics } from '../../models';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatGridListModule,
    MatProgressBarModule,
    MatChipsModule,
    RouterModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('cotacoesChart') cotacoesChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('economiaChart') economiaChartRef!: ElementRef<HTMLCanvasElement>;

  metrics: DashboardMetrics = {
    cotacoesAtivas: 0,
    cotacoesFinalizadas: 0,
    fornecedoresAtivos: 0,
    economiaTotal: 0
  };

  recentActivities = [
    {
      type: 'cotacao',
      icon: 'request_quote',
      title: 'Nova cotação criada: Produtos de Limpeza',
      time: 'há 2 horas'
    },
    {
      type: 'proposta',
      icon: 'description',
      title: 'Proposta recebida de Fornecedor ABC',
      time: 'há 4 horas'
    },
    {
      type: 'fornecedor',
      icon: 'business',
      title: 'Novo fornecedor cadastrado: Hotel Supplies Ltd',
      time: 'há 6 horas'
    },
    {
      type: 'cotacao',
      icon: 'check_circle',
      title: 'Cotação finalizada: Equipamentos de Cozinha',
      time: 'há 1 dia'
    }
  ];

  private cotacoesChart?: Chart;
  private economiaChart?: Chart;

  constructor(private cotacaoService: CotacaoService) { }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  ngAfterViewInit(): void {
    this.initializeCharts();
  }

  private loadDashboardData(): void {
    // Simular carregamento de dados do dashboard
    this.cotacaoService.getDashboardMetrics().subscribe({
      next: (metrics) => {
        this.metrics = metrics;
      },
      error: (error) => {
        console.error('Erro ao carregar métricas do dashboard:', error);
      }
    });
  }

  private initializeCharts(): void {
    this.createCotacoesChart();
    this.createEconomiaChart();
  }

  private createCotacoesChart(): void {
    const ctx = this.cotacoesChartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    const config: ChartConfiguration = {
      type: 'line',
      data: {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
        datasets: [
          {
            label: 'Cotações Criadas',
            data: [12, 19, 15, 25, 22, 30],
            borderColor: '#2563EB',
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            tension: 0.4,
            fill: true
          },
          {
            label: 'Cotações Finalizadas',
            data: [8, 15, 12, 20, 18, 25],
            borderColor: '#10B981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            tension: 0.4,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
          },
          tooltip: {
            mode: 'index',
            intersect: false,
          }
        },
        scales: {
          x: {
            display: true,
            title: {
              display: true,
              text: 'Mês'
            }
          },
          y: {
            display: true,
            title: {
              display: true,
              text: 'Quantidade'
            },
            beginAtZero: true
          }
        },
        interaction: {
          mode: 'nearest',
          axis: 'x',
          intersect: false
        }
      }
    };

    this.cotacoesChart = new Chart(ctx, config);
  }

  private createEconomiaChart(): void {
    const ctx = this.economiaChartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    const config: ChartConfiguration = {
      type: 'doughnut',
      data: {
        labels: ['Produtos de Limpeza', 'Equipamentos', 'Alimentos', 'Móveis', 'Outros'],
        datasets: [
          {
            data: [35000, 28000, 22000, 18000, 12000],
            backgroundColor: [
              '#2563EB',
              '#10B981',
              '#F59E0B',
              '#06B6D4',
              '#8B5CF6'
            ],
            borderWidth: 2,
            borderColor: '#ffffff'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              usePointStyle: true
            }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const value = context.parsed as number;
                const data = context.dataset.data as number[];
                const total = data.reduce((a: number, b: number) => a + b, 0);
                const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : '0';
                return context.label + ': R$ ' + value.toLocaleString('pt-BR') + ' (' + percentage + '%)';
              }
            }
          }
        }
      }
    };

    this.economiaChart = new Chart(ctx, config);
  }

  ngOnDestroy(): void {
    if (this.cotacoesChart) {
      this.cotacoesChart.destroy();
    }
    if (this.economiaChart) {
      this.economiaChart.destroy();
    }
  }
}