# Diagrams (Mermaid source)

## 1. Sitemap
```mermaid
flowchart TB
  V[Visitor] --> N["Sticky header: KK / RU / EN / 中文, dark mode, Cmd+K palette, terminal"]
  N --> P1
  subgraph P1 [One-page site, top part]
    direction LR
    H[Hero] --> NOW[Now] --> ED[Education] --> CO[Courses] --> PR[Projects]
  end
  P1 --> P2
  subgraph P2 [One-page site, bottom part]
    direction LR
    AC[Achievements] --> LA[Languages] --> BK[Books] --> HO[Hobbies] --> ME[Me / Not me] --> GA[Game] --> BL[Bucket list + Dream Map] --> CT[Contact] --> FT[Footer]
  end
  N -.-> E404[404.html]
```

## 2. Language switching (UML sequence)
```mermaid
sequenceDiagram
  actor U as Visitor
  participant S as Language switcher
  participant H as useLanguage hook
  participant L as localStorage
  participant I as i18n.ts
  participant D as document
  U->>S: clicks "KK"
  S->>H: setLang("kk")
  H->>L: save adina-lang = kk
  H->>I: getStrings("kk")
  I-->>H: Strings (all texts)
  H->>D: html lang="kk", title and meta description
  H-->>U: every section re-renders in Kazakh
```

## 3. Architecture
```mermaid
flowchart LR
  subgraph Browser
    A[index.html] --> M[main.tsx] --> APP[App.tsx]
    APP --> H[hooks: useLanguage, useDarkMode, useInView, usePrefersReducedMotion]
    APP --> C[components: Nav, Hero, Now, Education, Courses, Projects, Achievements, Languages, Bookshelf, Hobbies, MeNotMe, Game, BucketList/DreamMap, Contact, Footer, CommandPalette, Terminal]
    H --> I[i18n.ts: KK / RU / EN / ZH strings]
    C --> I
    C --> D[data/images.ts: Unsplash URLs + own photos]
    H --> LS[(localStorage: language, theme)]
  end
  subgraph Hosting
    HT[InfinityFree htdocs over HTTPS: index.html, 404.html, assets/*.css, assets/*.js, images]
  end
  HT -->|static files| A
  C -->|mailto link| MAIL[Visitor's email app]
  D -->|https| UNS[images.unsplash.com]
```
