## 🧾 Orçamento de Serviço

## Resumo

Aplicativo móvel para criação, edição, visualização e compartilhamento de orçamentos de serviço. Permite adicionar serviços com quantidades e preços, aplicar descontos, filtrar e ordenar orçamentos, duplicar registros e gerar/compartilhar PDFs.

Principais funcionalidades

- Criar e editar orçamentos (título, cliente, itens, desconto, status)
- Adicionar/remover serviços com quantidade e preço
- Filtros e ordenação por status e data
- Duplicar orçamentos e cálculo automático de subtotal/desconto/total
- Persistência local usando AsyncStorage
- Exportar/compartilhar orçamentos em PDF

![Screenshots](./screenshots.png)

## Tecnologias

- 🧭 Expo (SDK) — fluxo e builds nativos
- ⚛️ React Native + TypeScript
- 🧾 expo-print / expo-sharing — gerar e compartilhar PDF
- 🔁 @react-navigation/\* — navegação
- 📦 @react-native-async-storage/async-storage — persistência local
- 🔢 uuid / react-native-get-random-values — IDs únicos
- 🖼️ react-native-svg — ícones vetoriais

## Pré-requisitos

- Node.js (v16+ recomendado)
- pnpm (o repositório usa `pnpm`)
- Expo CLI (opcional, mas útil): `pnpm exec expo-cli` ou `npm i -g expo-cli`
- Android Studio / Xcode se quiser rodar no emulador/simulador

## Como baixar

```bash
git clone <seu-repo> && cd orcamentodeservico
```

## Instalação

```bash
pnpm install
```

## Executando o projeto

- Iniciar o servidor de desenvolvimento (dev client):

```bash
pnpm start
```

- Rodar em um dispositivo Android conectado ou emulador:

```bash
pnpm android
```

- Rodar no iOS (macOS + Xcode):

```bash
pnpm ios
```

- Rodar no navegador (web):

```bash
pnpm web
```

## Observações

- `pnpm start` executa `expo start --dev-client` (o projeto usa dev client). Para instalar em dispositivo físico é necessário instalar o app gerado pelo Expo dev client ou usar `expo run:android/ios`.
- Builds nativos exigem configuração de ambiente Android/iOS (Java, Android SDK, Xcode etc.).

## Estrutura principal

- `src/screens` — telas da aplicação
- `src/components` — componentes reutilizáveis
- `src/helpers` — utilitários (formatadores, cálculos)
- `src/storage` — lógica de persistência local
