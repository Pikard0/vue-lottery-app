# Vue Lottery App - FSD

Лабораторна робота №6: Feature-Sliced Design, Pinia та UI-обгортки.

## Архітектура

```mermaid
flowchart TB
  app[app] --> pages[pages]
  pages --> widgets[widgets]
  pages --> features[features]
  pages --> entities[entities]
  widgets --> features
  widgets --> entities
  features --> entities
  entities --> shared[shared]
  app --> shared
```

Залежності спрямовані тільки вниз: app -> pages -> widgets/features -> entities -> shared.
