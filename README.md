# ToDo List - Frontend System

Aplicação web de gerenciamento de tarefas e produtividade desenvolvida em **React**, focada em arquitetura modular, design tokens centralizados, gerenciamento de estado assíncrono e validação de formulários.

---

##  Paleta de Cores & Design Tokens

A identidade visual utiliza tokens semânticos centralizados para garantir consistência e facilitada manutenção.

### 1. Cores da Marca e Apoio

| Cor | HEX | Token | Uso |
|---|---|---|---|
| Laranja Claro 2 | `#f9f5ec` | `--background` | Fundo principal da aplicação |
| Laranja Claro | `#f6c9b3` | `--primary` | Ações principais e elementos de destaque |
| Laranja Escuro | `#e19f7d` | `--primary-dark` | Hover, foco e estados pressionados |
| Laranja Muito Escuro | `#ff5700` | `--primary-dark-2` | Destaques de alta prioridade |
| Turquesa Claro | `#7c9b97` | `--secondary` | Ações secundárias e elementos de apoio |
| Turquesa Escuro | `#4e7671` | `--secondary-dark` | Hover e elementos secundários ativos |

### 2. Tokens Semânticos em CSS Variables

```css
:root {
  /* Cores de Fundo e Superfície */
  --background: #f9f5ec;
  --surface: #ffffff;
  --surface-raised: #ffffff;

  /* Textos e Contrastes */
  --on-surface: #2d3748;
  --on-surface-muted: #718096;
  --outline: #e2e8f0;

  /* Cores da Marca */
  --primary: #f6c9b3;
  --primary-dark: #e19f7d;
  --primary-dark-2: #ff5700;
  --secondary: #7c9b97;
  --secondary-dark: #4e7671;

  /* Estados e Feedbacks */
  --success: #38a169;
  --warning: #dd6b20;
  --danger: #e53e3e;
  --accent: #319795;
}

Tipografia, Espaçamentos e Efeitos#
*Tipografia*
Display / Títulos: Fredoka

Corpo / UI: Nunito Sans & Open Sans

*Espaçamentos*
Escala base de 4px (--space-1: 4px até --space-20: 80px).

Contêiner Máximo: 1200px (--container-max)

Contêiner Estreito: 600px (--container-narrow)

Efeitos & Bordas (Claymorphism Soft)
Radii: --radius-sm (16px), --radius-md (24px), --radius-lg (32px), --radius-pill (999px)

Sombras: --shadow-sm, --shadow-md, --shadow-lg

Animações: Transição base de 200ms (--duration-base) com curva cubic-bezier(0.4, 0, 0.2, 1).

*Responsividade (Breakpoints)*
Mobile: < 768px

Tablet: 768px

Desktop / Celular Grande: >= 1024px

*Arquitetura da Aplicação*
Páginas (/src/pages)
Página	Descrição
LandingPage.jsx	Página de apresentação pública do produto com hero, benefícios, funcionalidades e CTA.
LoginPage.jsx	Autenticação de usuários com validação de credenciais.
RegisterPage.jsx	Cadastro de novos usuários no sistema.
RecuperarSenhaPage.jsx	Fluxo de recuperação e redefinição de acesso.
DashboardPage.jsx	Visão geral rápida com resumo estatístico e tarefas recentes.
TasksPage.jsx	Gerenciamento completo de tarefas (criação, edição, exclusão e ordenação).
AnalyticsPage.jsx	Indicadores de produtividade, taxa de conclusão e gráficos por prioridade.
About.jsx	Informações institucionais e detalhes sobre a plataforma.
NotFoundPage.jsx	Trata rotas inexistentes (Erro 404).

*Componentes (/src/components)*
Formatação e UI Base
Button.jsx: Botão reutilizável com variantes (primary, ghost, etc.) e suporte a estado de carregamento.

Input.jsx: Campo de entrada com rótulo, tratamento de erros e integração ao React Hook Form.

Select.jsx: Campo de seleção customizado para prioridades e filtros.

Card.jsx: Superfície padronizada com suporte a sombras e bordas do design system.

Badge.jsx / PriorityBadge.jsx: Identificadores visuais de status e níveis de prioridade.

StatCard.jsx: Exibição de métricas e estatísticas numéricas.

Modal.jsx / TermosDeUsoModal.jsx: Janelas sobrepostas para confirmações e termos legais.

*Estrutura e Layout*
AuthenticatedLayout.jsx: Layout protegido contendo barra lateral e área de conteúdo.

PublicLayout.jsx: Layout para páginas públicas com cabeçalho simples.

Header.jsx & SideBar.jsx: Componentes de navegação principal da área logada.

PageStateBoundary.jsx: Trata estados universais de carregando, erro e exibição de conteúdo.

RouteErrorBoundary.jsx: Captura falhas inesperadas na renderização das rotas.

EmptyState.jsx: Feedback visual quando não há dados a exibir.

*Seções da Landing Page*
LandingHero.jsx, LandingBenefits.jsx, LandingFeatures.jsx, LandingCTA.jsx, LandingFooter.jsx.

*Tarefas e Ações*
TaskForm.jsx: Formulário de criação e edição com validação via Zod e React Hook Form.

TaskList.jsx & TaskCard.jsx: Listagem e cartões individuais de cada tarefa com ações rápidas.

TaskFilters.jsx: Barramento de pesquisa por texto, filtro de status/prioridade e ordenação.

LoginForm.jsx, RegisterForm.jsx, RecuperarSenhaForm.jsx: Formulários de autenticação.

*Hooks Customizados (/src/hooks)*
useAsync.js: Gerencia requisições assíncronas tratando estados de dados, carregando, erro e recarregamento manual com prevenção de state leaks.

useTasks.js: Aplica filtros de busca, ordenação e filtros de status/prioridade sobre a lista de tarefas.

useCriarTask.js: Encapsula a criação de novas tarefas no repositório.

useAtualizarTask.js: Gerencia atualizações e alternância de status de tarefas.

useExcluirTask.js: Lida com a remoção de tarefas.

*Contexto & Serviços (/src/context, /src/services)*
AuthContext.jsx & AuthStorage.js: Provê o estado global de autenticação, login, logout e persistência da sessão.

mockStorage.js: Camada de simulação de banco de dados no localStorage, garantindo integridade de arrays e registros.

taskService.js: API service para CRUD de tarefas.

usuarioService.js: API service para gestão e autenticação de usuários.