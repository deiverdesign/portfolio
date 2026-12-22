# Textos do site: onde editar

**Regra: edite `web/src/content/site-copy.json`. É a fonte oficial.**

## Como funciona
- Cada texto tem uma **chave** (o nome interno, ex.: `intuit.hero.title`) e uma versão `en` e `pt`.
- O site lê esse arquivo direto. Mudou o JSON, mudou o site.
- O Git guarda o histórico: dá para ver quem mudou o quê e voltar atrás.

## Antes de subir uma mudança
```bash
npm run check-site-copy
```
Confere se toda chave tem EN e PT, e se o status é válido (`aprovado`, `revisar` ou `decidir`).

## Planilha (opcional, só para leitura)
Se quiser revisar os textos numa planilha:
```bash
npm run export-site-copy -- ~/Desktop/site-copy.xlsx
```
A planilha é uma **cópia**. Editar nela não muda o site. Para aplicar uma revisão, passe os textos ao JSON.

## Importação (planilha → JSON) está desativada
`scripts/import-site-copy.py` apagaria os textos atuais com os da planilha. Só roda com `--sobrescrever-json`, e só em emergência, com uma planilha confirmada como atual.

## Regra das chaves
Uma chave não pode ser o começo de outra (ex.: `aster.hero.disclaimer` e `aster.hero.disclaimer.tooltip`). Use hífen: `aster.hero.disclaimer-tooltip`.
