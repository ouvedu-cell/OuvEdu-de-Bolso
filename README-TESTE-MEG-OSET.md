# OuvEdu de Bolso — versão de teste MEG OSET

## Abrir no VS Code
1. Extraia a pasta `ouvedu-de-bolso-publicacao`.
2. Abra essa pasta no VS Code.
3. Abra `index.html` com a extensão Live Server (ou sirva a pasta com um servidor HTTP local).
4. Acesse o cartão **MEG OSET — Conectando Escola e Ouvidoria**. O menu **Campanhas** foi mantido como último cartão.

## Observações
- O módulo MEG OSET foi integrado à navegação existente e utiliza a identidade visual do OuvEdu.
- As respostas e o progresso do curso são salvos no `localStorage` do navegador.
- O Service Worker inclui a página MEG OSET no cache offline após a primeira carga.
- A validação de texto é uma primeira camada de teste, baseada em preenchimento e especificidade mínima; ainda precisa ser calibrada com respostas reais.
- Esta versão não é ainda um executável Windows/Electron. É o projeto web/PWA existente, aberto localmente no VS Code.
- O botão de impressão do encerramento permite usar a opção “Salvar como PDF” do navegador.

## Menu Campanhas
A página de entrada de Campanhas foi incluída como último item do menu. O ZIP original recebido não continha os conteúdos/páginas de campanhas; a página informa essa ausência sem inventar materiais. Quando os arquivos forem fornecidos, podem ser adicionados ao diretório `campanhas/`.


## Manual de referência MEG OSET
O PDF oficial está em `meg-oset/materiais/MEG-OSET.pdf`. Na tela inicial do módulo há opções para abrir o documento no navegador e baixá-lo. O arquivo também foi incluído no cache do Service Worker para consulta offline após a instalação/atualização do aplicativo.
