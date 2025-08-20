import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';
import { SupabaseService } from './supabase.service';
import { Cotacao, CotacaoCreateDto, Proposta } from '../models';

@Injectable({
  providedIn: 'root'
})
export class CotacaoService {
  constructor(private supabase: SupabaseService) {}

  // Buscar todas as cotações do usuário
  getCotacoes(): Observable<Cotacao[]> {
    return from(
      this.supabase.select('cotacoes', `
        *,
        categoria:categorias(*),
        user:users(*),
        propostas:propostas(count)
      `).then(({ data, error }) => {
        if (error) throw error;
        return (data || []) as unknown as Cotacao[];
      })
    );
  }

  // Buscar cotação por ID
  getCotacaoById(id: string): Observable<Cotacao> {
    return from(
      this.supabase.select('cotacoes', `
        *,
        categoria:categorias(*),
        user:users(*),
        items:cotacao_items(*),
        propostas:propostas(
          *,
          fornecedor:fornecedores(*)
        )
      `, { id }).then(({ data, error }) => {
        if (error) throw error;
        return data?.[0] as unknown as Cotacao;
      })
    );
  }

  // Criar nova cotação
  createCotacao(cotacao: CotacaoCreateDto): Observable<Cotacao> {
    return from(
      this.supabase.insert('cotacoes', {
        ...cotacao,
        user_id: this.supabase.user?.id,
        status: 'rascunho'
      }).then(({ data, error }) => {
        if (error) throw error;
        return data?.[0] as unknown as Cotacao;
      })
    );
  }

  // Atualizar cotação
  updateCotacao(id: string, updates: Partial<Cotacao>): Observable<Cotacao> {
    return from(
      this.supabase.update('cotacoes', updates, { id }).then(({ data, error }) => {
        if (error) throw error;
        return data?.[0] as unknown as Cotacao;
      })
    );
  }

  // Publicar cotação
  publicarCotacao(id: string): Observable<Cotacao> {
    return this.updateCotacao(id, { 
      status: 'publicada',
      prazo_propostas: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 dias
    });
  }

  // Buscar propostas de uma cotação
  getPropostasByCotacao(cotacaoId: string): Observable<Proposta[]> {
    return from(
      this.supabase.select('propostas', `
        *,
        fornecedor:fornecedores(*)
      `, { cotacao_id: cotacaoId }).then(({ data, error }) => {
        if (error) throw error;
        return (data || []) as unknown as Proposta[];
      })
    );
  }

  // Aceitar proposta
  aceitarProposta(propostaId: string): Observable<Proposta> {
    return from(
      this.supabase.update('propostas', 
        { status: 'aceita' }, 
        { id: propostaId }
      ).then(({ data, error }) => {
        if (error) throw error;
        return data?.[0] as unknown as Proposta;
      })
    );
  }

  // Rejeitar proposta
  rejeitarProposta(propostaId: string): Observable<Proposta> {
    return from(
      this.supabase.update('propostas', 
        { status: 'rejeitada' }, 
        { id: propostaId }
      ).then(({ data, error }) => {
        if (error) throw error;
        return data?.[0] as unknown as Proposta;
      })
    );
  }

  // Buscar métricas do dashboard
  getDashboardMetrics(): Observable<any> {
    return from(
      Promise.all([
        this.supabase.select('cotacoes', 'count', { status: 'em_andamento' }),
        this.supabase.select('propostas', 'count'),
        this.supabase.select('fornecedores', 'count', { ativo: true })
      ]).then(([cotacoes, propostas, fornecedores]) => {
        return {
          cotacoesAtivas: cotacoes.count || 0,
          cotacoesFinalizadas: propostas.count || 0,
          fornecedoresAtivos: fornecedores.count || 0,
          economiaTotal: 125000 // Mock data
        };
      })
    );
  }
}