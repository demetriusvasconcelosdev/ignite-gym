# Ignite Gym 2.0

Open workouts from deep links and schedule local training reminders.

## Run locally

Install dependencies with `npm install`. Run `npm run check` for TypeScript and `npx expo start` to launch the Metro server. Use `npx expo run:android` to build the development client.

Use a development build and ignitegym://workout/Remada. Reminders run locally. Remote push delivery needs a provider and credentials. Records are stored locally on this device.

## Project structure

The native screen in src/ui consumes workouts rules from src/domain. The state hook accepts a storage contract and uses AsyncStorage through the infrastructure adapter.

## Verification

Run `node --test tests/*.mjs` on Node 24 and `npm run check`.

<!-- fluxo -->
## Fluxo da aplicação

Escolha Supino e conclua o treino. O histórico passa a mostrar o exercício com data e hora.

_Capturas da interface com React Native Web. Recursos nativos do dispositivo não foram exercitados._

| Seleção de exercícios | Treino de supino no histórico |
| --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Seleção de exercícios"> | <img src="docs/fluxo/2.png" width="310" alt="Treino de supino no histórico"> |
<!-- /fluxo -->
