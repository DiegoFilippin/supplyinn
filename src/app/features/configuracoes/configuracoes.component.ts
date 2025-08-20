import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatListModule } from '@angular/material/list';
import { MatChipsModule } from '@angular/material/chips';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

interface NotificationSettings {
  emailCotacoes: boolean;
  emailPropostas: boolean;
  emailRelatorios: boolean;
  pushCotacoes: boolean;
  pushPropostas: boolean;
  smsUrgente: boolean;
}

interface IntegrationSettings {
  apiApoioCotacoes: boolean;
  apiKey: string;
  webhookUrl: string;
  syncFrequency: string;
}

interface SecuritySettings {
  twoFactorAuth: boolean;
  sessionTimeout: number;
  passwordExpiry: number;
  ipRestriction: boolean;
  allowedIps: string[];
}

@Component({
  selector: 'app-configuracoes',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTabsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatSlideToggleModule,
    MatDividerModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatListModule,
    MatChipsModule,
    MatAutocompleteModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './configuracoes.component.html',
  styleUrl: './configuracoes.component.scss'
})
export class ConfiguracoesComponent implements OnInit {
  perfilForm!: FormGroup;
  hotelForm!: FormGroup;
  notificacoesForm!: FormGroup;
  integracoesForm!: FormGroup;
  segurancaForm!: FormGroup;
  
  loading = false;
  selectedTabIndex = 0;

  // Opções para selects
  cargos = [
    { value: 'gerente', label: 'Gerente de Compras' },
    { value: 'coordenador', label: 'Coordenador' },
    { value: 'analista', label: 'Analista de Compras' },
    { value: 'diretor', label: 'Diretor' }
  ];

  categorias = [
    { value: 'resort', label: 'Resort' },
    { value: 'hotel-urbano', label: 'Hotel Urbano' },
    { value: 'pousada', label: 'Pousada' },
    { value: 'hotel-fazenda', label: 'Hotel Fazenda' },
    { value: 'apart-hotel', label: 'Apart Hotel' }
  ];

  frequenciaSync = [
    { value: '15min', label: 'A cada 15 minutos' },
    { value: '30min', label: 'A cada 30 minutos' },
    { value: '1h', label: 'A cada hora' },
    { value: '6h', label: 'A cada 6 horas' },
    { value: '24h', label: 'Diariamente' }
  ];

  timeoutOptions = [
    { value: 30, label: '30 minutos' },
    { value: 60, label: '1 hora' },
    { value: 120, label: '2 horas' },
    { value: 240, label: '4 horas' },
    { value: 480, label: '8 horas' }
  ];

  departamentos = [
    { value: 'compras', label: 'Compras' },
    { value: 'financeiro', label: 'Financeiro' },
    { value: 'operacoes', label: 'Operações' },
    { value: 'administracao', label: 'Administração' },
    { value: 'manutencao', label: 'Manutenção' }
  ];

  idiomas = [
    { value: 'pt-BR', label: 'Português (Brasil)' },
    { value: 'en-US', label: 'English (US)' },
    { value: 'es-ES', label: 'Español' },
    { value: 'fr-FR', label: 'Français' }
  ];

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initializeForms();
    this.loadCurrentSettings();
  }

  initializeForms(): void {
    // Formulário de Perfil
    this.perfilForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      telefone: ['', [Validators.required]],
      cargo: ['', [Validators.required]],
      departamento: [''],
      foto: ['']
    });

    // Formulário do Hotel
    this.hotelForm = this.fb.group({
      nomeHotel: ['', [Validators.required]],
      cnpj: ['', [Validators.required]],
      categoria: ['', [Validators.required]],
      endereco: ['', [Validators.required]],
      cidade: ['', [Validators.required]],
      estado: ['', [Validators.required]],
      cep: ['', [Validators.required]],
      telefone: ['', [Validators.required]],
      email: ['', [Validators.email]],
      website: [''],
      numeroQuartos: ['', [Validators.min(1)]],
      numeroFuncionarios: ['', [Validators.min(1)]]
    });

    // Formulário de Notificações
    this.notificacoesForm = this.fb.group({
      emailCotacoes: [true],
      emailPropostas: [true],
      emailRelatorios: [false],
      pushCotacoes: [true],
      pushPropostas: [true],
      smsUrgente: [false]
    });

    // Formulário de Integrações
    this.integracoesForm = this.fb.group({
      apiApoioCotacoes: [false],
      apiKey: [''],
      webhookUrl: [''],
      syncFrequency: ['1h']
    });

    // Formulário de Segurança
    this.segurancaForm = this.fb.group({
      senhaAtual: ['', [Validators.required]],
      novaSenha: ['', [Validators.minLength(8)]],
      confirmarSenha: [''],
      twoFactorAuth: [false],
      sessionTimeout: [120],
      passwordExpiry: [90],
      ipRestriction: [false],
      allowedIps: ['']
    });
  }

  loadCurrentSettings(): void {
    // Simular carregamento de configurações atuais
    this.loading = true;
    
    setTimeout(() => {
      // Mock data
      this.perfilForm.patchValue({
        nome: 'João Silva',
        email: 'joao.silva@hotelexemplo.com',
        telefone: '(11) 99999-9999',
        cargo: 'gerente',
        departamento: 'Compras'
      });

      this.hotelForm.patchValue({
        nomeHotel: 'Hotel Exemplo',
        cnpj: '12.345.678/0001-90',
        categoria: 'hotel-urbano',
        endereco: 'Rua das Flores, 123',
        cidade: 'São Paulo',
        estado: 'SP',
        cep: '01234-567',
        telefone: '(11) 3333-4444',
        email: 'contato@hotelexemplo.com',
        website: 'www.hotelexemplo.com',
        numeroQuartos: 150,
        numeroFuncionarios: 80
      });

      this.loading = false;
    }, 1000);
  }

  onSavePerfil(): void {
    if (this.perfilForm.valid) {
      this.loading = true;
      
      setTimeout(() => {
        this.loading = false;
        this.snackBar.open('Perfil atualizado com sucesso!', 'Fechar', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
      }, 1000);
    } else {
      this.markFormGroupTouched(this.perfilForm);
    }
  }

  onSaveHotel(): void {
    if (this.hotelForm.valid) {
      this.loading = true;
      
      setTimeout(() => {
        this.loading = false;
        this.snackBar.open('Dados do hotel atualizados com sucesso!', 'Fechar', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
      }, 1000);
    } else {
      this.markFormGroupTouched(this.hotelForm);
    }
  }

  onSaveNotificacoes(): void {
    this.loading = true;
    
    setTimeout(() => {
      this.loading = false;
      this.snackBar.open('Preferências de notificação salvas!', 'Fechar', {
        duration: 3000,
        panelClass: ['success-snackbar']
      });
    }, 1000);
  }

  onSaveIntegracoes(): void {
    if (this.integracoesForm.valid) {
      this.loading = true;
      
      setTimeout(() => {
        this.loading = false;
        this.snackBar.open('Configurações de integração salvas!', 'Fechar', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
      }, 1000);
    } else {
      this.markFormGroupTouched(this.integracoesForm);
    }
  }

  onSaveSeguranca(): void {
    if (this.segurancaForm.valid) {
      const { novaSenha, confirmarSenha } = this.segurancaForm.value;
      
      if (novaSenha && novaSenha !== confirmarSenha) {
        this.snackBar.open('As senhas não coincidem!', 'Fechar', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        return;
      }
      
      this.loading = true;
      
      setTimeout(() => {
        this.loading = false;
        this.snackBar.open('Configurações de segurança atualizadas!', 'Fechar', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
      }, 1000);
    } else {
      this.markFormGroupTouched(this.segurancaForm);
    }
  }

  onTestIntegration(): void {
    this.loading = true;
    
    setTimeout(() => {
      this.loading = false;
      this.snackBar.open('Conexão testada com sucesso!', 'Fechar', {
        duration: 3000,
        panelClass: ['success-snackbar']
      });
    }, 2000);
  }

  onUploadFoto(event: any): void {
    const file = event.target.files[0];
    if (file) {
      // Simular upload
      this.snackBar.open('Foto atualizada com sucesso!', 'Fechar', {
        duration: 3000,
        panelClass: ['success-snackbar']
      });
    }
  }

  onExportSettings(): void {
    this.snackBar.open('Configurações exportadas!', 'Fechar', {
      duration: 3000
    });
  }

  onImportSettings(): void {
    this.snackBar.open('Funcionalidade em desenvolvimento', 'Fechar', {
      duration: 3000
    });
  }

  onResetSettings(): void {
    if (confirm('Tem certeza que deseja restaurar as configurações padrão?')) {
      this.initializeForms();
      this.snackBar.open('Configurações restauradas!', 'Fechar', {
        duration: 3000
      });
    }
  }

  markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(formGroup: FormGroup, fieldName: string): string {
    const control = formGroup.get(fieldName);
    if (control?.hasError('required')) {
      return 'Este campo é obrigatório';
    }
    if (control?.hasError('email')) {
      return 'E-mail inválido';
    }
    if (control?.hasError('minlength')) {
      return `Mínimo de ${control.errors?.['minlength']?.requiredLength} caracteres`;
    }
    if (control?.hasError('min')) {
      return `Valor mínimo: ${control.errors?.['min']?.min}`;
    }
    return '';
  }
}