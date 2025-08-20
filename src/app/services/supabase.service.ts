import { Injectable } from '@angular/core';
import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  private supabase: SupabaseClient;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    this.supabase = createClient(
      environment.supabase.url,
      environment.supabase.anonKey
    );

    // Verificar sessão persistida no localStorage
    this.initializeSession();

    // Escutar mudanças de autenticação
    this.supabase.auth.onAuthStateChange((event, session) => {
      this.currentUserSubject.next(session?.user ?? null);
    });
  }

  private initializeSession() {
    // Verificar se há uma sessão salva no localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        this.currentUserSubject.next(user);
      } catch (error) {
        localStorage.removeItem('currentUser');
      }
    }

    // Verificar sessão atual do Supabase
    this.supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        this.currentUserSubject.next(session.user);
        localStorage.setItem('currentUser', JSON.stringify(session.user));
      }
    });
  }

  get client() {
    return this.supabase;
  }

  get user() {
    return this.currentUserSubject.value;
  }

  // Métodos de autenticação
  async signIn(email: string, password: string) {
    try {
      // Autenticar contra a tabela users customizada
      const { data: users, error } = await this.supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .eq('password', password)
        .single();

      if (error || !users) {
        return { data: null, error: { message: 'Credenciais inválidas' } };
      }

      // Simular um usuário autenticado
      const mockUser = {
        id: users.id,
        email: users.email,
        aud: 'authenticated',
        created_at: new Date().toISOString(),
        app_metadata: {},
        user_metadata: {
          name: users.name
        },
        role: '',
        updated_at: new Date().toISOString(),
        email_confirmed_at: new Date().toISOString(),
        phone_confirmed_at: null,
        confirmation_sent_at: null,
        recovery_sent_at: null,
        email_change_sent_at: null,
        new_email: null,
        invited_at: null,
        action_link: null,
        email_change: null,
        phone_change: null,
        phone: null,
        confirmed_at: new Date().toISOString(),
        email_change_confirm_status: 0,
        banned_until: null,
        reauthentication_sent_at: null,
        is_sso_user: false,
        deleted_at: null,
        is_anonymous: false
      };

      // Atualizar o estado do usuário e salvar no localStorage
      this.currentUserSubject.next(mockUser as unknown as User);
      localStorage.setItem('currentUser', JSON.stringify(mockUser));

      return { data: { user: mockUser }, error: null };
    } catch (error) {
      return { data: null, error: { message: 'Erro ao fazer login' } };
    }
  }

  async signUp(email: string, password: string, userData?: any) {
    const { data, error } = await this.supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData
      }
    });
    return { data, error };
  }

  async signOut() {
    // Limpar localStorage e estado do usuário
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    
    const { error } = await this.supabase.auth.signOut();
    return { error };
  }

  async resetPassword(email: string) {
    const { data, error } = await this.supabase.auth.resetPasswordForEmail(email);
    return { data, error };
  }

  // Métodos genéricos para CRUD
  async select(table: string, columns = '*', filters?: any) {
    let query = this.supabase.from(table).select(columns);
    
    if (filters) {
      Object.keys(filters).forEach(key => {
        query = query.eq(key, filters[key]);
      });
    }
    
    return await query;
  }

  async insert(table: string, data: any) {
    return await this.supabase.from(table).insert(data);
  }

  async update(table: string, data: any, filters: any) {
    let query = this.supabase.from(table).update(data);
    
    Object.keys(filters).forEach(key => {
      query = query.eq(key, filters[key]);
    });
    
    return await query;
  }

  async delete(table: string, filters: any) {
    let query = this.supabase.from(table).delete();
    
    Object.keys(filters).forEach(key => {
      query = query.eq(key, filters[key]);
    });
    
    return await query;
  }

  // Método para upload de arquivos
  async uploadFile(bucket: string, path: string, file: File) {
    return await this.supabase.storage.from(bucket).upload(path, file);
  }

  // Método para obter URL pública de arquivo
  getPublicUrl(bucket: string, path: string) {
    return this.supabase.storage.from(bucket).getPublicUrl(path);
  }

  // Método para subscrever a mudanças em tempo real
  subscribe(table: string, callback: (payload: any) => void, filters?: any) {
    let subscription = this.supabase
      .channel(`public:${table}`)
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: table,
          filter: filters ? Object.keys(filters).map(key => `${key}=eq.${filters[key]}`).join(',') : undefined
        }, 
        callback
      )
      .subscribe();
    
    return subscription;
  }
}