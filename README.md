# ToDo List - Frontend System

Aplicação web de gerenciamento de tarefas e produtividade desenvolvida em **React** e **Vite**, integrada a uma API REST (**FastAPI**), com arquitetura modular, design tokens centralizados, gerenciamento de estado assíncrono e validação de formulários.

---

## Paleta de Cores & Design Tokens

A identidade visual utiliza tokens semânticos centralizados em `src/styles/tokens/colors.css` para garantir consistência, contraste equilibrado e facilidade de manutenção.

### 1. Cores da Marca e Apoio

| Elemento | HEX | Token | Uso |
|---|---|---|---|
| Creme Editorial | `#f5f0e6` | `--background` | Fundo principal da aplicação |
| Bege Suave | `#efe8de` | `--surface` | Cards, painéis e áreas de conteúdo base |
| Areia Rosada | `#eddfd7` | `--surface-raised` | Barra lateral, modais e dropdowns |
| Verde-Petróleo Profundo | `#2a4d46` | `--on-surface` | Títulos, textos principais e ações de destaque |
| Cinza-Sálvia | `#6b706a` | `--on-surface-muted` | Descrições, subtítulos e metadados |
| Âmbar Quente | `#e99f15` | `--primary` | Ações principais e destaques |
| Verde-Petróleo Médio | `#328d7b` | `--primary-pressed` | Hover, foco e links ativos |
| Marfim Elevado | `#fcfaf6` | `--card-elevated` | Cartões elevados do Painel, Tarefas e Analytics |
| Borda Sutil | `#dfd5c5` | `--border-subtle` | Contornos suaves de cartões, inputs e divisores |

### 2. Tokens Semânticos e Superfícies Suaves (*Tinted Surfaces*)

```css
:root {
  /* Cores de Fundo e Superfície */
  --background: #f5f0e6;
  --surface: #efe8de;
  --surface-raised: #eddfd7;
  --on-surface: #2a4d46;
  --on-surface-muted: #6b706a;
  --outline: #febc39;

  /* Cores da Marca */
  --primary: #e99f15;
  --primary-pressed: #328d7b;
  --secondary: #9adef5;
  --secondary-pressed: #e19f7d;
  --accent: #f3c267;

  /* Estados e Feedbacks */
  --success: #00f81d;
  --warning: #f3c267;
  --danger: #e2777a;

  /* Tokens Adicionais para Cartões Suaves (Tinted Surfaces) */
  --card-elevated: #fcfaf6;
  --border-subtle: #dfd5c5;

  --stat-neutral-bg: #faf7f2;
  --stat-neutral-border: #dfd5c5;
  --stat-neutral-accent: #2a4d46;

  --stat-primary-bg: #fdf5e4;
  --stat-primary-border: #edd39c;
  --stat-primary-accent: #b87408;

  --stat-success-bg: #e8f5ec;
  --stat-success-border: #b6dfc2;
  --stat-success-accent: #1e6b3b;

  --stat-danger-bg: #fbeeed;
  --stat-danger-border: #ebc2bf;
  --stat-danger-accent: #b33639;
}