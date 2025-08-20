import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatStepperModule, MatStepper } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';

import { CotacaoService } from '../../../services/cotacao.service';
import { FornecedorService } from '../../../services/fornecedor.service';
import { CotacaoCreateDto, CotacaoItemCreateDto, Fornecedor } from '../../../models';
import { Observable, startWith, map } from 'rxjs';

@Component({
  selector: 'app-cotacao-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatTableModule,
    MatCheckboxModule,
    MatChipsModule,
    MatAutocompleteModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatProgressBarModule,
    MatDividerModule,
    MatTooltipModule
  ],
  templateUrl: './cotacao-form.component.html',
  styleUrl: './cotacao-form.component.scss'
})
export class CotacaoFormComponent implements OnInit {
  @ViewChild('stepper') stepper!: MatStepper;

  // Forms para cada step
  informacoesBasicasForm!: FormGroup;
  itensForm!: FormGroup;
  fornecedoresForm!: FormGroup;
  revisaoForm!: FormGroup;

  // Opções para selects
  categoriaOptions = [
    { value: 'produtos_limpeza', label: 'Produtos de Limpeza' },
    { value: 'equipamentos', label: 'Equipamentos' },
    { value: 'alimentos', label: 'Alimentos & Bebidas' },
    { value: 'moveis', label: 'Móveis' },
    { value: 'textil', label: 'Têxtil' },
    { value: 'manutencao', label: 'Manutenção' }
  ];

  unidadeOptions = [
    { value: 'un', label: 'Unidade' },
    { value: 'kg', label: 'Quilograma' },
    { value: 'l', label: 'Litro' },
    { value: 'm', label: 'Metro' },
    { value: 'm2', label: 'Metro Quadrado' },
    { value: 'cx', label: 'Caixa' },
    { value: 'pct', label: 'Pacote' },
    { value: 'dz', label: 'Dúzia' }
  ];

  // Dados para fornecedores
  fornecedoresDisponiveis: Fornecedor[] = [];
  fornecedoresSelecionados: Fornecedor[] = [];
  filteredFornecedores!: Observable<Fornecedor[]>;

  // Estados do componente
  isLoading = false;
  isSaving = false;
  currentStep = 0;
  minDate = new Date();
  selectedCategoria: any = null;

  // Colunas da tabela de itens
  displayedColumns = ['descricao', 'quantidade', 'unidade', 'valorEstimado', 'observacoes', 'actions'];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private cotacaoService: CotacaoService,
    private fornecedorService: FornecedorService,
    private snackBar: MatSnackBar
  ) {
    this.initializeForms();
  }

  ngOnInit(): void {
    this.loadFornecedores();
    this.setupFornecedorFilter();
  }

  private initializeForms(): void {
    // Step 1: Informações Básicas
    this.informacoesBasicasForm = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(5)]],
      descricao: ['', [Validators.required, Validators.minLength(10)]],
      categoria: ['', Validators.required],
      dataVencimento: ['', Validators.required],
      observacoes: ['']
    });

    // Step 2: Itens da Cotação
    this.itensForm = this.fb.group({
      itens: this.fb.array([], Validators.required)
    });

    // Step 3: Seleção de Fornecedores
    this.fornecedoresForm = this.fb.group({
      fornecedorSearch: [''],
      enviarParaTodos: [false],
      observacoesFornecedores: ['']
    });

    // Step 4: Revisão
    this.revisaoForm = this.fb.group({
      confirmarEnvio: [false, Validators.requiredTrue]
    });

    // Adicionar primeiro item por padrão
    this.addItem();
  }

  private loadFornecedores(): void {
    this.isLoading = true;
    this.fornecedorService.getFornecedores().subscribe({
      next: (fornecedores) => {
        this.fornecedoresDisponiveis = fornecedores;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erro ao carregar fornecedores:', error);
        this.isLoading = false;
        this.snackBar.open('Erro ao carregar fornecedores', 'Fechar', { duration: 3000 });
      }
    });
  }

  private setupFornecedorFilter(): void {
    this.filteredFornecedores = this.fornecedoresForm.get('fornecedorSearch')!.valueChanges.pipe(
      startWith(''),
      map(value => this._filterFornecedores(value || ''))
    );
  }

  private _filterFornecedores(value: string): Fornecedor[] {
    const filterValue = value.toLowerCase();
    return this.fornecedoresDisponiveis.filter(fornecedor => 
      fornecedor.nome.toLowerCase().includes(filterValue) ||
      (fornecedor.categorias && fornecedor.categorias.some(cat => cat.toLowerCase().includes(filterValue)))
    );
  }

  // Gerenciamento de itens
  get itensArray(): FormArray {
    return this.itensForm.get('itens') as FormArray;
  }

  createItemForm(): FormGroup {
    return this.fb.group({
      descricao: ['', [Validators.required, Validators.minLength(3)]],
      quantidade: [1, [Validators.required, Validators.min(1)]],
      unidade: ['un', Validators.required],
      valorEstimado: [0, [Validators.min(0)]],
      observacoes: ['']
    });
  }

  addItem(): void {
    this.itensArray.push(this.createItemForm());
  }

  removeItem(index: number): void {
    if (this.itensArray.length > 1) {
      this.itensArray.removeAt(index);
    }
  }

  // Gerenciamento de fornecedores
  addFornecedor(fornecedor: Fornecedor): void {
    if (!this.fornecedoresSelecionados.find(f => f.id === fornecedor.id)) {
      this.fornecedoresSelecionados.push(fornecedor);
      this.fornecedoresForm.get('fornecedorSearch')?.setValue('');
    }
  }

  removeFornecedor(fornecedor: Fornecedor): void {
    this.fornecedoresSelecionados = this.fornecedoresSelecionados.filter(f => f.id !== fornecedor.id);
  }

  // Navegação entre steps
  nextStep(): void {
    if (this.isCurrentStepValid()) {
      this.stepper.next();
      this.currentStep++;
    }
  }

  previousStep(): void {
    this.stepper.previous();
    this.currentStep--;
  }

  goToStep(step: number): void {
    this.stepper.selectedIndex = step;
    this.currentStep = step;
  }

  private isCurrentStepValid(): boolean {
    switch (this.currentStep) {
      case 0:
        return this.informacoesBasicasForm.valid;
      case 1:
        return this.itensForm.valid && this.itensArray.length > 0;
      case 2:
        return this.fornecedoresSelecionados.length > 0 || this.fornecedoresForm.get('enviarParaTodos')?.value;
      case 3:
        return this.revisaoForm.valid;
      default:
        return false;
    }
  }

  // Cálculos
  getValorTotalEstimado(): number {
    return this.itensArray.controls.reduce((total, item) => {
      const quantidade = item.get('quantidade')?.value || 0;
      const valorEstimado = item.get('valorEstimado')?.value || 0;
      return total + (quantidade * valorEstimado);
    }, 0);
  }

  // Submissão do formulário
  onSubmit(): void {
    if (this.isFormValid()) {
      this.isSaving = true;

      const cotacaoData: CotacaoCreateDto = {
        titulo: this.informacoesBasicasForm.get('titulo')?.value,
        descricao: this.informacoesBasicasForm.get('descricao')?.value,
        categoria_id: this.informacoesBasicasForm.get('categoria')?.value,
        prazo_propostas: this.informacoesBasicasForm.get('dataVencimento')?.value,
        items: this.itensArray.value.map((item: any) => ({
          nome_item: item.descricao,
          quantidade: item.quantidade,
          unidade: item.unidade,
          especificacoes: item.observacoes,
          valor_unitario_estimado: item.valorEstimado
        } as CotacaoItemCreateDto))
      };

      this.cotacaoService.createCotacao(cotacaoData).subscribe({
        next: (cotacao) => {
          this.isSaving = false;
          this.snackBar.open('Cotação criada com sucesso!', 'Fechar', { 
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.router.navigate(['/cotacoes', cotacao.id]);
        },
        error: (error) => {
          this.isSaving = false;
          console.error('Erro ao criar cotação:', error);
          this.snackBar.open('Erro ao criar cotação. Tente novamente.', 'Fechar', { 
            duration: 3000,
            panelClass: ['error-snackbar']
          });
        }
      });
    }
  }

  private isFormValid(): boolean {
    return this.informacoesBasicasForm.valid && 
           this.itensForm.valid && 
           this.itensArray.length > 0 &&
           (this.fornecedoresSelecionados.length > 0 || this.fornecedoresForm.get('enviarParaTodos')?.value) &&
           this.revisaoForm.valid;
  }

  // Utilitários
  getCategoriaLabel(categoria: string): string {
    const option = this.categoriaOptions.find(opt => opt.value === categoria);
    return option ? option.label : categoria;
  }

  getUnidadeLabel(unidade: string): string {
    const option = this.unidadeOptions.find(opt => opt.value === unidade);
    return option ? option.label : unidade;
  }

  onCancel(): void {
    this.router.navigate(['/cotacoes']);
  }

  saveDraft(): void {
    // Implementar salvamento como rascunho
    this.snackBar.open('Rascunho salvo!', 'Fechar', { duration: 2000 });
  }

  displayFornecedor(fornecedor: Fornecedor): string {
    return fornecedor ? fornecedor.nome : '';
  }

  trackByFornecedor(index: number, fornecedor: Fornecedor): any {
    return fornecedor ? fornecedor.id : index;
  }
}