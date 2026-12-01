# ROTA STUDY — plataforma GCM Parnaíba

Versão 4: matriz de estudos verificada com o Edital nº 001/2026 da IGEDUC, divisão do conteúdo em 187 unidades (74 preservadas da versão anterior + 113 desdobramentos), navegação por disciplina e planejamento diário que considera os pesos oficiais.

## Fonte

[Edital oficial IGEDUC](https://www.igeduc.org.br/informacoes/190), Anexo II, pp. 27–29. Veja [AUDITORIA_EDITAL.md](./AUDITORIA_EDITAL.md) para a correspondência e limitações.

## Publicação Netlify

Site estático. Branch `main`; sem comando de build; publicar a pasta `.`. Manter o **site Netlify existente** para preservar endereço e armazenamento local.

## Arquivos

- `index.html`: entrada e manifesto.
- `styles.css`: interface responsiva minimalista.
- `data.js`: trilha detalhada e questões demonstrativas.
- `app.js`: interface, planejamento, armazenamento, questões, avaliações e backup.
- `sw.js`, `icon.svg`, `manifest.webmanifest`: PWA/offline.

## Limitações atuais

O conteúdo não é curso completo. Os 187 nomes são unidades pedagógicas; algumas têm sobreposição porque os 74 originais foram preservados. O banco de 20 questões é demonstrativo e NÃO foi apresentado pela IGEDUC. Não há conteúdo completo por tópico, banco oficial de 60 questões, sincronização na nuvem, contas ou classificação entre alunos.

## Proteção de dados

O progresso fica salvo por origem/domínio no navegador do usuário com `rota-study-state`. Exportar o backup JSON antes de limpar o navegador ou alterar domínio. A atualização não migra dados para servidor e não envia anotações ao GitHub.
