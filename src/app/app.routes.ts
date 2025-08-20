import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'cotacoes',
    loadComponent: () => import('./features/cotacoes/cotacoes-list/cotacoes-list.component').then(m => m.CotacoesListComponent)
  },
  {
    path: 'cotacoes/nova',
    loadComponent: () => import('./features/cotacoes/cotacao-form/cotacao-form.component').then(m => m.CotacaoFormComponent)
  },
  {
    path: 'cotacoes/:id',
    loadComponent: () => import('./features/cotacoes/cotacao-details/cotacao-details.component').then(m => m.CotacaoDetailsComponent)
  },
  {
    path: 'fornecedores',
    loadComponent: () => import('./features/fornecedores/fornecedores-list/fornecedores-list.component').then(m => m.FornecedoresListComponent)
  },
  {
    path: 'relatorios',
    loadComponent: () => import('./features/relatorios/relatorios.component').then(m => m.RelatoriosComponent)
  },
  {
    path: 'configuracoes',
    loadComponent: () => import('./features/configuracoes/configuracoes.component').then(m => m.ConfiguracoesComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },

  {
    path: '**',
    redirectTo: '/dashboard'
  }
];