# CÍVIX Prestacontas - Guia de Implantação Local (Docker)

Este guia descreve os passos para rodar o sistema **CÍVIX** em servidores internos da Prefeitura.

## 📋 Pré-requisitos
- **Hardware**: Mínimo 8GB RAM, 4 CPUs, 20GB SSD disponível.
- **Software**: Docker 24.0+ e Docker Compose V2+.
- **Rede**: Porta 3000 (app) e 8000 (api) liberadas no firewall interno.

## 🚀 Início Rápido

1. **Configurar Variáveis**:
   ```bash
   cp .env.example .env
   # Gere segredos fortes para JWT_SECRET e POSTGRES_PASSWORD no .env
   ```

2. **Subir Infraestrutura**:
   ```bash
   docker compose up -d
   ```

3. **Acesso**:
   - Frontend: `http://ip-do-servidor:3000`
   - API Gateway: `http://ip-do-servidor:8000`

## ⚙️ Configuração Inicial

### 1. Criação do Primeiro Usuário
Acesse o banco de dados via `docker exec` e execute os scripts SQL localizados em `supabase/migrations` para criar a estrutura e o primeiro usuário `SUPER_ADMIN`.

### 2. Integração AUDESP
No painel de configurações (dentro do sistema), informe o usuário e senha do **Portal de Sistemas do TCE-SP** para habilitar o barramento automático.

## 💾 Backup e Manutenção

### Backup de Dados
Execute periodicamente para garantir a segurança das parcerias:
```bash
docker exec -t supabase-db pg_dumpall -c -U postgres > backup_civix_$(date +%Y%m%d).sql
```

## 🛠️ Solução de Problemas
- **Erro de Conexão (502)**: Verifique se o serviço `supabase-kong` está rodando.
- **Problemas de Login**: Garanta que o `JWT_SECRET` no Auth e no REST sejam idênticos.
- **Falha no OCR**: Verifique a conectividade do servidor com `googleapis.com`.
