---
title: React web vs React Native
topic: react
seniority: mid
tags: [react-native, cross-platform]
order: 4
updated: 2026-11-30
references:
  - React Native - Core Components | https://reactnative.dev/docs/intro-react-native-components | Official
  - Expo Router docs | https://docs.expo.dev/router/introduction/ | Expo
---

They share the component model and hooks. Everything else is different enough to reset your assumptions.

## 1. No DOM, no CSS files

You render native components: `<View>`, `<Text>`, `<ScrollView>`. Styling is via a JS `StyleSheet` API, which is a subset of CSS. Flexbox is the default. No grid, no media queries, no cascade.

Component libraries do not port. You pick a React Native-specific library: Tamagui, Gluestack, NativeBase, or build your own.

## 2. Navigation is a separate concern

No URL bar. Use React Navigation or Expo Router. Screens are stack / tab / drawer, not routes. Deep linking takes real config.

Back button behavior on Android is manual. iOS swipe-back is manual. Every navigation gesture is something you decide.

## 3. Platform differences are real

iOS and Android differ on things you cannot ignore: navigation back gesture, system fonts, modal presentation, permissions model, haptics.

You will write `Platform.select(...)` branches. Some APIs that are sync on web are async on native (fetching image dimensions, measuring a component). You handle app lifecycle events (background / foreground) that do not exist in a tab.

## Bonus pitfalls to mention in interviews

- No browser dev tools. Use Flipper or React DevTools standalone.
- Native module updates require a new app build. Over-the-air updates via CodePush or Expo Updates only cover JS.
- The ecosystem is thinner. Fewer third-party libraries, some unmaintained. "There is a library for that" is not reliably true.
