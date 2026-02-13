# CÍVIX PrestaContas - Checklist de Implantação

Este documento detalha os passos críticos para migrar o sistema do modo demonstração para o ambiente produtivo oficial da Prefeitura.

## 🏗️ Pré-Deploy (Infraestrutura)
- [ ] **Docker Engine**: Versão 24.0+ instalada no servidor Linux.
- [ ] **DNS**: Domínio (ex: `prestacontas.municipio.sp.gov.br`) apontado para o IP do servidor.
- [ ] **SSL**: Certificado Let's Encrypt ou institucional configurado no Nginx.
- [ ] **Recursos**: Mínimo 8GB RAM e 4 vCPUs dedicados.

## 🔐 Segurança e Credenciais
- [ ] **AUDESP**: Obter usuário/senha do barramento do TCE-SP (Ambiente Piloto e Produção).
- [ ] **Gemini API**: Chave obtida no Google AI Studio com faturamento habilitado.
- [ ] **Supabase**: JWT_SECRET e POSTGRES_PASSWORD alterados para strings de alta entropia.
- [ ] **Vault**: Credenciais AUDESP salvas de forma criptografada no banco de dados.

## 🚀 Fluxo de Implantação
1. **Provisionamento**: `docker compose up -d`.
2. **Banco de Dados**: 
   - Executar scripts em `supabase/migrations` em ordem sequencial.
   - Executar `supabase/seed.sql` para criar o Tenant inicial.
3. **GoTrue (Auth)**:
   - Configurar o link da Edge Function `custom_access_token_hook` nas configurações de Auth do Supabase.
4. **Frontend**:
   - Compilar build de produção: `npm run build`.
   - Garantir que `VITE_SUPABASE_URL` aponte para o gateway Kong.

## 🧪 Homologação (QA)
- [ ] Realizar login com usuário SUPER_ADMIN.
- [ ] Cadastrar uma OSC de teste e anexar documentos.
- [ ] Gerar uma parceria (Ato Inicial) e transmitir ao AUDESP Piloto.
- [ ] Executar o Wizard de Prestação de Contas completo.
- [ ] Verificar logs na Trilha de Auditoria.

## 📡 Monitoramento e Backup
- [ ] **Backups**: Configurar tarefa CRON para exportação integral semanal via `backupService`.
- [ ] **Logs**: Integrar logs do Docker com sistema de visualização (ex: ELK ou Grafana Loki).
- [ ] **Uptime**: Configurar alerta de disponibilidade para a porta 8000 (API) e 3000 (App).

---
*CÍVIX v4.1.0 - Transformando a gestão pública através da transparência.*
