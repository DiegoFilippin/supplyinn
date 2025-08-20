import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';
import { SupabaseService } from './supabase.service';
import { Fornecedor } from '../models';

@Injectable({
  providedIn: 'root'
})
export class FornecedorService {
  constructor(private supabase: SupabaseService) {}

  // Buscar todos os fornecedores
  getFornecedores(): Observable<Fornecedor[]> {
    return from(
      this.supabase.select('fornecedores', '*', { ativo: true })
        .then(({ data, error }) => {
          if (error) throw error;
          return (data || []) as unknown as Fornecedor[];
        })
    );
  }

  // Buscar fornecedor por ID
  getFornecedorById(id: string): Observable<Fornecedor> {
    return from(
      this.supabase.select('fornecedores', '*', { id })
        .then(({ data, error }) => {
          if (error) throw error;
          return data?.[0] as unknown as Fornecedor;
        })
    );
  }

  // Buscar fornecedores por categoria
  getFornecedoresByCategoria(categoriaId: string): Observable<Fornecedor[]> {
    return from(
      this.supabase.select('fornecedores', '*', { 
        categoria_id: categoriaId,
        ativo: true 
      }).then(({ data, error }) => {
        if (error) throw error;
        return (data || []) as unknown as Fornecedor[];
      })
    );
  }

  // Buscar fornecedores com filtros
  searchFornecedores(filters: {
    nome?: string;
    categoria?: string;
    cidade?: string;
    rating?: number;
  }): Observable<Fornecedor[]> {
    return from(
      this.supabase.client
        .from('fornecedores')
        .select('*')
        .eq('ativo', true)
        .ilike('nome', `%${filters.nome || ''}%`)
        .gte('rating', filters.rating || 0)
        .then(({ data, error }) => {
          if (error) throw error;
          return data || [];
        })
    );
  }

  // Avaliar fornecedor
  avaliarFornecedor(fornecedorId: string, rating: number, comentario?: string): Observable<any> {
    return from(
      this.supabase.insert('avaliacoes_fornecedores', {
        fornecedor_id: fornecedorId,
        user_id: this.supabase.user?.id,
        rating,
        comentario,
        created_at: new Date().toISOString()
      }).then(({ data, error }) => {
        if (error) throw error;
        return data?.[0];
      })
    );
  }

  // Buscar avaliações de um fornecedor
  getAvaliacoesFornecedor(fornecedorId: string): Observable<any[]> {
    return from(
      this.supabase.select('avaliacoes_fornecedores', `
        *,
        user:users(nome)
      `, { fornecedor_id: fornecedorId })
        .then(({ data, error }) => {
          if (error) throw error;
          return data || [];
        })
    );
  }

  // Adicionar fornecedor aos favoritos
  adicionarFavorito(fornecedorId: string): Observable<any> {
    return from(
      this.supabase.insert('fornecedores_favoritos', {
        fornecedor_id: fornecedorId,
        user_id: this.supabase.user?.id
      }).then(({ data, error }) => {
        if (error) throw error;
        return data?.[0];
      })
    );
  }

  // Remover fornecedor dos favoritos
  removerFavorito(fornecedorId: string): Observable<any> {
    return from(
      this.supabase.delete('fornecedores_favoritos', {
        fornecedor_id: fornecedorId,
        user_id: this.supabase.user?.id
      }).then(({ data, error }) => {
        if (error) throw error;
        return data;
      })
    );
  }

  // Buscar fornecedores favoritos do usuário
  getFornecedoresFavoritos(): Observable<Fornecedor[]> {
    return from(
      this.supabase.select('fornecedores_favoritos', `
        fornecedor:fornecedores(*)
      `, { user_id: this.supabase.user?.id })
        .then(({ data, error }) => {
          if (error) throw error;
          return (data?.map((item: any) => item.fornecedor) || []) as unknown as Fornecedor[];
        })
    );
  }

  // Integração com API Apoio Cotações (mock)
  buscarFornecedoresApoio(categoria: string, cidade?: string): Observable<any[]> {
    // Mock da integração com API externa
    return from(
      new Promise<any[]>(resolve => {
        setTimeout(() => {
          resolve([
            {
              id: 'ext_1',
              nome: 'Fornecedor Apoio 1',
              categoria,
              cidade: cidade || 'São Paulo',
              rating: 4.5,
              telefone: '(11) 99999-9999',
              email: 'contato@fornecedor1.com',
              externo: true
            },
            {
              id: 'ext_2',
              nome: 'Fornecedor Apoio 2',
              categoria,
              cidade: cidade || 'Rio de Janeiro',
              rating: 4.2,
              telefone: '(21) 88888-8888',
              email: 'contato@fornecedor2.com',
              externo: true
            }
          ]);
        }, 1000);
      })
    );
  }
}