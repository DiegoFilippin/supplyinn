import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule, MatSidenav } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';
import { RouterModule } from '@angular/router';
import { SupabaseService } from './services/supabase.service';
import { User } from '@supabase/supabase-js';
import { Hotel } from './models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MatToolbarModule,
    MatSidenavModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    MatMenuModule,
    MatBadgeModule,
    MatDividerModule,
    RouterModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  @ViewChild('sidenav') sidenav!: MatSidenav;
  
  title = 'supplyinn-hotel-procurement';
  sidenavOpened = true;
  notificationCount = 3;
  currentUser: User | null = null;
  currentHotel: Hotel | null = null;

  constructor(
    private supabaseService: SupabaseService,
    private router: Router
  ) {}

  ngOnInit() {
    // Subscrever ao estado do usuário
    this.supabaseService.currentUser$.subscribe(user => {
      this.currentUser = user;
      if (!user) {
        this.router.navigate(['/login']);
      } else {
        this.loadUserHotel();
      }
    });

    // Ajustar sidebar baseado no tamanho da tela
    this.checkScreenSize();
    window.addEventListener('resize', () => this.checkScreenSize());
  }

  toggleSidenav() {
    this.sidenavOpened = !this.sidenavOpened;
  }

  getUserInitials(): string {
    if (!this.currentUser?.user_metadata?.['nome']) {
      return 'Usuário';
    }
    const names = this.currentUser.user_metadata['nome'].split(' ');
    return names.length > 1 
      ? names[0][0] + names[names.length - 1][0]
      : names[0][0];
  }

  async logout() {
    await this.supabaseService.signOut();
    this.router.navigate(['/login']);
  }

  private checkScreenSize() {
    if (window.innerWidth < 768) {
      this.sidenavOpened = false;
    } else {
      this.sidenavOpened = true;
    }
  }

  private async loadUserHotel() {
    // Mock data para o hotel do usuário
    this.currentHotel = {
      id: '1',
      nome: 'Hotel Exemplo',
      cnpj: '12.345.678/0001-90',
      endereco: 'Rua das Flores, 123',
      cidade: 'São Paulo',
      estado: 'SP',
      cep: '01234-567',
      telefone: '(11) 3333-4444',
      email: 'contato@hotelexemplo.com',
      responsavel: 'João Silva',
      categoria: 'Luxo',
      estrelas: 5,
      quartos: 150,
      funcionarios: 80,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
  }
}