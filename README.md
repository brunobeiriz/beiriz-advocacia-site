# beiriz.adv.br

Site institucional estático de Beiriz Advocacia. O código do site fica em `site/` (mesma estrutura do servidor):

- `site/index.html`, `site/privacidade.html`
- `site/assets/` (CSS, JS, logotipos e fotos)

## Como publicar

1. Edite os arquivos em `site/` e envie para a branch `main`.
2. No GitHub: **Actions > Publicar no FTP > Run workflow**, informando `main` e digitando `PUBLICAR`.
3. A rotina faz, nesta ordem: **backup** dos arquivos atuais do servidor (guardado 90 dias), **envio** só dos arquivos de `site/` e **conferência** do que ficou no ar.

Nada é apagado no servidor. As pastas `controladoria/` e `massafalida/`, que ficam na mesma conta de FTP, não são tocadas.

## Segredos necessários (Settings > Secrets and variables > Actions)

`FTP_HOST` (ftp.beiriz.adv.br), `FTP_USER` e `FTP_PASS` (conta FTP do beiriz.adv.br).

## Restaurar um backup

Baixe o artefato `backup-beiriz-...` da execução desejada (Actions) e envie os arquivos de volta ao servidor.
