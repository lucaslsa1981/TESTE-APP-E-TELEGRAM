# TESTE – App Portal DRA/PCCE (versão de teste)

Versão de teste publicada em lucaslsa1981.github.io/TESTE-APP-E-TELEGRAM. Nomes, ícone (faixa TESTE) e cache (teste-dra-v1) próprios de teste; os nomes definitivos ficam reservados para a versão oficial.

Versão 1 – 21/12/2026. O app abre o Portal (Apps Script) em tela cheia, com o ícone DRA na tela inicial do celular. Ele não guarda dados: login Google, senha do Portal e permissões continuam como estão.

## Arquivos (publicar todos na raiz do repositório)
index.html · manifest.webmanifest · sw.js · icon-192.png · icon-512.png · icon-maskable-512.png · apple-touch-icon.png · favicon.png

## Publicar no GitHub Pages (uma vez)
1. Crie a conta em github.com (ou entre, se já tiver uma).
2. Crie um repositório: botão **+** › **New repository** › nome `portal-dra` › **Public** › **Create repository**.
3. No repositório: **Add file** › **Upload files** › arraste os arquivos (não a pasta; o LEIA-ME é opcional) › **Commit changes**.
4. **Settings** › **Pages** › em *Build and deployment*: Source **Deploy from a branch**, Branch **main** e **/(root)** › **Save**.
5. Depois de 1 a 2 minutos, o endereço aparece no alto da página do Pages: `https://SEU-USUARIO.github.io/portal-dra/`.
6. Envie esse endereço aos usuários. Eles o abrem no celular e seguem as instruções da própria página para instalar.

## Atualizar
Envie os arquivos novos pelo mesmo **Upload files**. Os celulares recebem a atualização sozinhos na abertura seguinte. Ao mudar ícones ou sw.js, aumente o número em `CACHE = 'portal-dra-v1'` (sw.js).

## Se o endereço do Portal mudar
Troque a linha `var PORTAL = '…/exec';` no index.html. Enquanto o Portal for atualizado por *Gerenciar implantações › Editar › Nova versão*, o endereço não muda.

## Observações
- No GitHub gratuito, o Pages exige repositório público. Ficam visíveis apenas esta página e o link do Portal, sem dados. O acesso continua exigindo conta Google cadastrada e senha do Portal.
- O aviso do Google "Este aplicativo foi criado por um usuário do Google Apps Script" continua aparecendo no alto do Portal. Ele não pode ser retirado por código.
- iPhone: a primeira entrada no app pede o login Google mesmo que o Safari já esteja logado, porque o app instalado guarda a sessão em separado.
