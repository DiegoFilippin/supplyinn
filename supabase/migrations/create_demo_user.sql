<input matInput [formControl]="searchControl" placeholder="Digite para buscar..."><input matInput [formControl]="searchControl" placeholder="Digite para buscar...">-- Criar usuário de demonstração para o sistema SupplyINN
-- Email: admin@supplyinn.com
-- Senha: 123456

INSERT INTO users (email, name, password) 
VALUES (
  'admin@supplyinn.com',
  'Administrador SupplyINN',
  '123456'
)
ON CONFLICT (email) DO UPDATE SET
  name = EXCLUDED.name,
  password = EXCLUDED.password,
  updated_at = now();

-- Garantir permissões para as tabelas
GRANT SELECT, INSERT, UPDATE, DELETE ON users TO authenticated;
GRANT SELECT ON users TO anon;