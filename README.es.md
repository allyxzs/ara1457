# ARA 1457 · Diario de Manchas Solares

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demostración de ARA 1457 Diario de Manchas Solares](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1457" width="96" align="left">

**Un diario para tus propios conteos de manchas solares — número de
Wolf R = 10g + f, tendencia y fase del ciclo solar, calculados
localmente bajo un gran disco solar manchado.**

ARA 1457 convierte entradas de diario (fecha, grupos de manchas `g`,
manchas individuales `f`) en el clásico número de Wolf `R = 10g + f`,
con media/máximo, días activos y sin manchas, la racha más larga sin
manchas, tendencia por regresión lineal simple y fase cualitativa del
ciclo. Todo corre en tu máquina: sin cuenta, sin telemetría, sin red
externa, cero dependencias (solo la biblioteca estándar de Node 22+,
TypeScript con type stripping nativo).

<br clear="left">

![Página del disco solar con el número de Wolf más reciente](assets/print.png)

## Qué hace

- **Número de Wolf por entrada** — `R = 10g + f`, el clásico número
  relativo de manchas, con validación (fechas reales, enteros no
  negativos, nada de manchas sin grupo, sin fechas duplicadas).
- **Estadísticas del diario** — R medio y máximo (con fecha), medias de
  grupos/manchas, días activos, días sin manchas y la racha más larga
  sin manchas.
- **Tendencia** — regresión por mínimos cuadrados de R en el tiempo,
  reportada por 30 días y etiquetada subiendo / bajando / estable.
- **Fase cualitativa del ciclo** — mínimo / baja / moderada / alta /
  de pico, a partir del R medio de tu diario.
- **Página trilingüe del disco solar** — interfaz completa en inglés
  (predeterminado), portugués y español, con selector EN/PT/ES visible y
  preferencia guardada en `localStorage`. El héroe es un gran disco
  solar cuyas manchas se ubican determinísticamente desde la última
  entrada; añade una entrada en el formulario y todo se recalcula.

![Número de Wolf R en el tiempo, generado por el agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

```console
$ ./bin/ara1457 demo
ARA 1457 Sunspot Diary — demo (fictional diary) (2026-12-17)
Entries: 21 · 2026-11-27 → 2026-12-17
Wolf number R=10g+f · mean 63.38 · max 118 on 2026-12-13 · min 0
Active days 19 · spotless days 2 · longest spotless streak 2
Trend rising (+168.08 R per 30 days) · cycle phase (qualitative): moderate
```

La demo es una serie ficticia fija, con fecha de referencia fija
(2026-12-17), totalmente offline y determinística.

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo de TypeScript). Sin instalación.

```console
./bin/ara1457 demo                            # demo offline
./bin/ara1457 demo --json                     # demo en JSON
./bin/ara1457 diary exemplo/registro.json     # analizar tu archivo de diario
./bin/ara1457 diary archivo.json --json       # análisis completo en JSON
./bin/ara1457 grafico                         # imprime assets/grafico.svg
./bin/ara1457 serve                           # página en http://127.0.0.1:14570/
./bin/ara1457 --version
make check                                    # pruebas + diff del gráfico + demo + ejemplo
```

JSON de entrada: un arreglo de entradas, o `{"entries":[...]}`. Cada
entrada: `date` (AAAA-MM-DD), `groups` (g), `spots` (f), `note`
opcional (`g`/`f` se aceptan como alias).

## API (solo local)

El servidor escucha únicamente en **127.0.0.1:14570**.

| Ruta | Descripción |
|---|---|
| `GET /` | Página trilingüe del disco solar (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1457","porta":14570}` |
| `GET /api/demo` | Análisis de la demo determinística en JSON |
| `POST /api/diary` | Cuerpo `{"entries":[...]}` → análisis completo del diario |

## Pruebas

```console
node --test tests/*.test.ts   # o: make test
```

Cubren el número de Wolf, estadísticas, tendencia por regresión, fase
del ciclo, validación, determinismo de la demo/gráfico, la API HTTP y el
contrato trilingüe (mismas claves i18n en EN/PT/ES, selector, inglés
predeterminado, `localStorage`, los tres README enlazándose entre sí).

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1`, sin cuenta,
sin telemetría, sin CDN y sin ninguna solicitud externa. Tu diario nunca
sale de tu máquina.

## Límites honestos

Observación amateur / educativa solamente — esto **no** es un pronóstico
oficial del clima espacial y no reemplaza a los observatorios solares ni
a las agencias oficiales del clima espacial. Los conteos dependen de tu
instrumento, del seeing y del método, así que tu R diferirá de las
series oficiales. La fase del ciclo es una etiqueta cualitativa desde la
media de tu diario, no una predicción del ciclo. **Nunca mires el Sol
sin filtros solares adecuados.**

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
