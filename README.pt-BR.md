# ARA 1457 · Diário de Manchas Solares

[English](README.md) · **Português** · [Español](README.es.md)

![Demonstração do ARA 1457 Diário de Manchas Solares](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1457" width="96" align="left">

**Um diário para as suas próprias contagens de manchas solares — número
de Wolf R = 10g + f, tendência e fase do ciclo solar, calculados
localmente sob um grande disco solar manchado.**

O ARA 1457 transforma entradas de diário (data, grupos de manchas `g`,
manchas individuais `f`) no clássico número de Wolf `R = 10g + f`, com
média/máximo, dias ativos e sem manchas, a maior sequência sem manchas,
tendência por regressão linear simples e fase qualitativa do ciclo. Tudo
roda na sua máquina: sem conta, sem telemetria, sem rede externa, zero
dependências (só a biblioteca padrão do Node 22+, TypeScript com type
stripping nativo).

<br clear="left">

![Página do disco solar com o número de Wolf mais recente](assets/print.png)

## O que ele faz

- **Número de Wolf por entrada** — `R = 10g + f`, o clássico número
  relativo de manchas, com validação (datas reais, inteiros não
  negativos, nada de manchas sem grupo, sem datas duplicadas).
- **Estatísticas do diário** — R médio e máximo (com data), médias de
  grupos/manchas, dias ativos, dias sem manchas e a maior sequência
  sem manchas.
- **Tendência** — regressão por mínimos quadrados de R no tempo,
  reportada por 30 dias e rotulada subindo / descendo / estável.
- **Fase qualitativa do ciclo** — mínimo / baixa / moderada / alta /
  de pico, a partir do R médio do seu diário.
- **Página trilíngue do disco solar** — interface completa em inglês
  (padrão), português e espanhol, com seletor EN/PT/ES visível e
  preferência salva em `localStorage`. O herói é um grande disco solar
  cujas manchas são posicionadas deterministicamente a partir da última
  entrada; adicione uma entrada no formulário e tudo recalcula.

![Número de Wolf R no tempo, gerado pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1457 demo
ARA 1457 Sunspot Diary — demo (fictional diary) (2026-12-17)
Entries: 21 · 2026-11-27 → 2026-12-17
Wolf number R=10g+f · mean 63.38 · max 118 on 2026-12-13 · min 0
Active days 19 · spotless days 2 · longest spotless streak 2
Trend rising (+168.08 R per 30 days) · cycle phase (qualitative): moderate
```

A demo é uma série fictícia fixa, com data de referência fixa
(2026-12-17), totalmente offline e determinística.

## Como rodar

Requer Node 22+ (type stripping nativo de TypeScript). Sem instalação.

```console
./bin/ara1457 demo                            # demo offline
./bin/ara1457 demo --json                     # demo em JSON
./bin/ara1457 diary exemplo/registro.json     # analisar seu arquivo de diário
./bin/ara1457 diary arquivo.json --json       # análise completa em JSON
./bin/ara1457 grafico                         # imprime assets/grafico.svg
./bin/ara1457 serve                           # página em http://127.0.0.1:14570/
./bin/ara1457 --version
make check                                    # testes + diff do gráfico + demo + exemplo
```

JSON de entrada: um array de entradas, ou `{"entries":[...]}`. Cada
entrada: `date` (AAAA-MM-DD), `groups` (g), `spots` (f), `note`
opcional (`g`/`f` são aceitos como apelidos).

## API (só local)

O servidor escuta apenas em **127.0.0.1:14570**.

| Rota | Descrição |
|---|---|
| `GET /` | Página trilíngue do disco solar (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1457","porta":14570}` |
| `GET /api/demo` | Análise da demo determinística em JSON |
| `POST /api/diary` | Corpo `{"entries":[...]}` → análise completa do diário |

## Testes

```console
node --test tests/*.test.ts   # ou: make test
```

Cobrem o número de Wolf, estatísticas, tendência por regressão, fase do
ciclo, validação, determinismo da demo/gráfico, a API HTTP e o contrato
trilíngue (mesmas chaves i18n em EN/PT/ES, seletor, inglês padrão,
`localStorage`, os três READMEs linkando entre si).

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1`, sem conta, sem
telemetria, sem CDN e sem nenhuma requisição externa. Seu diário nunca
sai da sua máquina.

## Limites honestos

Observação amadora / educacional apenas — isto **não** é uma previsão
oficial de clima espacial e não substitui observatórios solares nem
agências oficiais de clima espacial. As contagens dependem do seu
instrumento, do seeing e do método, então seu R vai diferir das séries
oficiais. A fase do ciclo é um rótulo qualitativo a partir da média do
seu diário, não uma previsão do ciclo. **Nunca olhe para o Sol sem
filtros solares adequados.**

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
