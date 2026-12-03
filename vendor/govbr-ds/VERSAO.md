# Design System gov.br: subconjunto usado pelo painel

- Pacote: `@govbr-ds/core` **3.7.0** (SERPRO), licença **MIT** (arquivo `LICENSE` nesta pasta).
- Origem: registro npm (`npm pack @govbr-ds/core@3.7.0`), obtido em 17/10/2026 para a landing de treinamento do
  Transferegov. Os arquivos desta pasta foram copiados daquela pasta `vendor/govbr-ds/` em 02/12/2026 e conferidos
  byte a byte (iguais).
- SHA-256 do `.tgz` do pacote: `2B8F13B0A1427F101F9F7AA81751B1BAFE829E17305B1727FC2A0E3326781247`

## O que está aqui

Arquivos de `dist/` do pacote, sem alteração (CSS compilado e minificado):

| Arquivo aqui | Origem no pacote | Uso no painel | SHA-256 |
|---|---|---|---|
| `tokens-ds.min.css` | `dist/core-tokens.min.css` | cores, espaçamentos, tipografia, foco | `6969858c2b1a00e089d5d81edfd6b2d0e961f13b8ee0d5a293bb42e9a575fbc3` |
| `button.min.css` | `dist/components/button/button.min.css` | botões (copiar, exportar, contraste) | `cc4523feb6c856622905c8b663f20ae3065fecf5a0fb5164d2b321526bc077c3` |
| `message.min.css` | `dist/components/message/message.min.css` | aviso de governança (IA e LGPD) | `960a157d91144626459f930daa062da04226146a8c1659b4056469e9f178dc96` |
| `skiplink.min.css` | `dist/components/skiplink/skiplink.min.css` | atalhos de acessibilidade | `7d2de07e6da48f2570d0f9fcab939101ccf3f05ba535dd487f6897ec06647b3d` |
| `LICENSE` | `LICENSE` | licença MIT | `876cb7eb3bad21621e4b607758f240a887820b0c20802d25151d6c34ed776fe8` |

O JavaScript do DS (`core.min.js`) não é usado: o comportamento do painel fica em `../../js/app.js`.

## O que não foi usado, e por quê

- **Tag do DS (`br-tag`):** não está nesta pasta. O painel não mostra selos de situação desde a D-019.
- **Accordion do DS:** os blocos recolhíveis usam `<details>` nativo (teclado e leitor de tela nativos, sem JavaScript).
- **Ícones Font Awesome:** não vêm no pacote. O painel usa ícones SVG próprios (sprite no `index.html`).
- **Fonte Rawline:** não vem no pacote e a licença de distribuição não foi localizada. Usa-se a Raleway
  (ver `../../fonts/LEIA-ME.txt`).
- **Barra de acessibilidade do portal gov.br e VLibras:** não fazem parte do pacote; o endereço vigente do VLibras não foi
  confirmado. Ficam como pendência (README do projeto, seção do painel).

## Como atualizar

Baixar a nova versão com `npm pack @govbr-ds/core@<versão>`, copiar os mesmos arquivos de `dist/`, atualizar este arquivo
(versão, data, hashes) e rodar de novo os testes (`node --test "tests/painel/*.test.mjs"`) e a verificação nas larguras de
320 a 1440 px.
