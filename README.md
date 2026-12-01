# ROTA STUDY — GCM Parnaíba

Plataforma de estudos, versão V3 minimalista para a Guarda Municipal de Parnaíba.

## Publicação via Netlify
- Tipo: **site estático**.
- Branch: `main`.
- Build command: **deixe vazio** (não há compilação).
- Publish directory: `.` (raiz do repositório).
- Vincule este repositório ao **site existente** da Netlify, não crie outro, para preservar o endereço e armazenamento já usados.

## Arquivos
- `index.html`: documento inicial.
- `styles.css`: visual minimalista responsivo.
- `data.js`: mapa inicial e questões demonstrativas.
- `app.js`: planejamento rotativo diário com metas estáveis, revisões espaçadas, avaliações, navegação e armazenamento local.
- `manifest.webmanifest`, `sw.js`, `icon.svg`: PWA básico / uso offline.

## Limites da versão
Esta é uma versão demonstrativa. Os 74 tópicos ainda exigem conferência integral com o Anexo II e eventuais aditivos do edital. O banco inclui 20 questões demonstrativas, não uma coleção completa de questões oficiais. Ainda não há contas, sincronização na nuvem, aulas completas ou ranking real.

## Persistência
As anotações, questões e metas ficam armazenadas no **navegador/dispositivo**, não no GitHub ou Netlify. Faça backup na tela **Ajustes → Exportar** antes de alterar domínios ou limpar dados. Publicações no mesmo domínio normalmente preservam os dados locais, mas nenhum backup automático está configurado.

## Manutenção
Atualize `sw.js` e seu identificador de cache ao lançar versões importantes de arquivos estáticos. O service worker da versão inicial usa rede primeiro, com cache como fallback quando offline. Não suba senhas nem informações pessoais ao repositório (atualmente público).

## Atualização V3: planejamento guiado
- Agenda as dez disciplinas em rodízio; com os cinco dias padrão, cada uma entra no plano semanal.
- Mantém as três metas diárias estáveis durante o dia, mesmo após concluir uma delas.
- Respeita dias de descanso; permite replanejamento do dia enquanto nenhuma meta foi concluída.
- Após estudar, programa revisões em intervalos progressivos; o usuário confirma cada revisão.
- O simulado previsto no dia só é concluído ao finalizar as questões.
- Reaproveita os dados locais da V2 (mesma chave de armazenamento), sem migração destrutiva.
- Minutos associados a metas são **estimados**, não medidos por cronômetro.

O conteúdo do edital e o banco de questões continuam demonstrativos e dependem de validação em fontes oficiais.
