# Publicar o primeiro lançamento no GitHub

Autorizado pelo Studio Keppi em 17/12/2026. **Ainda não publicado.**

## Passo indispensável na conta GitHub

1. Acesse https://github.com/new estando logado como **StudioKeppi**.
2. Owner: StudioKeppi. Nome: **Kepveil**. Visibilidade: **Public**.
3. **Não** marque criação de README, .gitignore ou LICENSE (todos já estão neste pacote).
4. Clique em **Create repository**.

Após o repositório vazio existir, a integração conectada ao GitHub poderá gravar os 28+ arquivos por API e validar o resultado. Não envie os arquivos `.har`, o pacote `PACOTE_FINAL_PRIVADO.zip` ou qualquer dado pessoal.

## Publicar release após o código

Ao enviar o código completo à branch `main`, o GitHub Actions deverá iniciar o lançamento automaticamente se estiver habilitado com permissão de escrita. O workflow executa os testes, empacota os arquivos da extensão e gera a tag/Release `v6.6.0` com ZIP instalável, usando somente o `GITHUB_TOKEN` interno. Também é possível usar **Actions → Publicar Release v6.6.0 → Run workflow**. Se já houver release, não sobrescreve.

Página esperada após publicação:
https://github.com/StudioKeppi/Kepveil/releases/tag/v6.6.0

## Segurança

- Licença: direitos reservados; código público para inspeção, sem autorização geral para cópias/reuso.
- Não adicione relatórios HAR reais ao projeto.
- Verifique o resultado de Actions e o pacote anexo antes de compartilhar publicamente.
