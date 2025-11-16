# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Structure

This is an **Angular 19 monorepo** with two main projects:

1. **Gt_Ts_Framework_ngjs_ngts/** - Angular library (`@arca/greentech`) providing reusable framework components
2. **Cs_Ts_Operational/** - Multi-project Angular application consuming the framework

### Gt_Ts_Framework_ngjs_ngts (Framework Library)

The framework is published as `@arca/greentech` and contains:

- **Core Services**: Configuration, HTTP, Authentication, Authorization, Session, i18n, Logging, Audit
- **Base UI Components**: Form components, data grids, carousels, dialogs, etc.
- **Operational Components**: Specialized layouts, navigation, search, transactions, monitors, wizards

**Key Framework Modules**:
- `projects/arca/greentech/authentication/` - Token-based auth with multi-entity support
- `projects/arca/greentech/authorization/` - Module and functionality-level permissions
- `projects/arca/greentech/components/` - Reusable UI components
- `projects/arca/greentech/components/checkbox-group` - Checkbox group component
- `projects/arca/greentech/components/combobox` - Select component with different ways to load data
- `projects/arca/greentech/components/datatime` - Date and time picker component
- `projects/arca/greentech/components/form` - Main form component
- `projects/arca/greentech/components/form-validators` - Form custom validators
- `projects/arca/greentech/components/formfield` - Custom form input field component
- `projects/arca/greentech/components/loading` - Custom loading component
- `projects/arca/greentech/components/radiobutton-group` - Custom radio button group component
- `projects/arca/greentech/components/textinput` - Custom text input component
- `projects/arca/greentech/components/timepicker` - Custom time picker component
- `projects/arca/greentech/components/datagrid` - Custom base data grid component
- `projects/arca/greentech/components/operational/` - Operational layouts and features
- `projects/arca/greentech/components/operational/bufferinformation` - Custom component to manage data adding, editing, modifying, deleting.
- `projects/arca/greentech/components/operational/card-label` - Component to display labels in cards.
- `projects/arca/greentech/components/operational/currencyinputs` - Component to display currency inputs.
- `projects/arca/greentech/components/operational/filtersearch` - Component to display filter information and search.
- `projects/arca/greentech/components/operational/formbutton` - Component to display form using a button to trigger the action.
- `projects/arca/greentech/components/operational/maingrid` - Component to display main grid, use datagrid component.
- `projects/arca/greentech/components/operational/maingrid-wrapper` - Component to wrap a main grid.
- `projects/arca/greentech/components/operational/maskinput` - Component to display mask input.
- `projects/arca/greentech/components/operational/monitorbutton` - Component to display main grid using a button to trigger the action.
- `projects/arca/greentech/components/operational/objectviewer` - Component to display information in the dashboard.
- `projects/arca/greentech/components/operational/panelbutton` - Component to display a panel with a button to trigger the action.
- `projects/arca/greentech/components/operational/searchform` - Component base to display filter information and search.
- `projects/arca/greentech/components/operational/tabsaccordionforms` - Component that manages multiple tabs, each containing multiple accordion forms.
- `projects/arca/greentech/components/operational/transactionform` - Component to display a transaction form.
- `projects/arca/greentech/components/operational/wizardform` - Component to display a wizard forms.
- `projects/arca/greentech/configuration/` - JSON-based configuration management with lodash merging
- `projects/arca/greentech/exceptions/` - Handle exceptions and errors
- `projects/arca/greentech/http/` - Generic RESTful resource services with serialization
- `projects/arca/greentech/i18n/` - Multi-language support (en, es, pt) via @ngx-translate
- `projects/arca/greentech/log/` - Logging service with different log levels
- `projects/arca/greentech/session/` - Strategy-based session storage (localStorage/sessionStorage)

### Cs_Ts_Operational (Application)

**Hierarchical Project Structure** (inheritance chain):
```
base → region → ph (Client-specific)
```

Each level has:
- **Application project** (e.g., `projects/base/`) - Angular app with routing, environment configs, assets
- **Shared library** (e.g., `projects/base-shared/`) - Business logic, module configs, transactions, searches

**Business Modules** (in `projects/base-shared/src/lib/modules/`):
- **customer/** - Customer management (cards, contracts, real estate, phones, files)
- **collection/** - Collection portfolio management
- **welcomepage/** - Landing page module

Each module contains:
- `/config/` - TypeScript configs defining navigation trees, transactions, monitors, searches
- `/navigation/` - Navigation components (object viewers)
- `/transactions/` - Transaction form components
- `/advancedsearch/` - Advanced search components
- `/monitorButtons/` - Monitor action buttons

## Build Commands

### Framework (run from Gt_Ts_Framework_ngjs_ngts/)

```bash
# Build framework library
npm run build

# Build and copy to Operational project
npm run cs_operational_build

# Watch mode (development)
npm run watch

# Run tests
npm test

# Lint with auto-fix
npm run lint

# Publish to npm
npm run publish
```

### Application (run from Cs_Ts_Operational/)

```bash
# Build base application
npm run build-base

# Build region application
npm run build-region

# Build ph (country-specific) application
npm run build-ph

# Serve base application (dev server on port 4201)
npm run start-base

# Serve region application (port 4201)
npm run start-region

# Serve ph application (port 4201)
npm run start-ph

# Run tests
npm test

# Watch mode
npm run watch
```

### Shared Library Build Order

**IMPORTANT**: Shared libraries must be built before their dependent projects:
- `base-shared` must be built before `base`, `region`, or `ph`
- `region-shared` must be built before `region` or `ph`
- The npm scripts handle this automatically via chained commands

### Build Output

- Framework builds to: `Gt_Ts_Framework_ngjs_ngts/dist/arca/greentech/`
- Application builds to: `Cs_Ts_Operational/dist/Parameter/`
- Framework auto-copy scripts copy to: `Cs_Ts_Operational/dist/arca/greentech/`

## Architecture Patterns

### Configuration-Driven UI

The entire application is **configuration-first**. UI structure, navigation, forms, and features are defined in TypeScript configuration files, not hardcoded in components.

**Module Configuration** (`app.systemmodules.config.ts`):
```typescript
const moduleConfig: OperationalModuleConfig = {
    id: "moduleId",
    systemModuleId: 518,
    route: "/module",
    quickSearch: QUICK_SEARCH_CONFIG,
    monitors: MONITORS_CONFIG,
    navigation: NAVIGATION_CONFIG,
    advancedSearch: ADVANCED_SEARCH_CONFIG,
    transactions: TRANSACTION_CONFIG,
};
```

**Navigation Trees** (`config/navigation.config.ts`):
- Hierarchical parent-child relationships
- Context-aware navigation with bottom-up/top-down conditions
- Dynamic component loading based on config paths
- Integration with object viewers

**Transaction Forms** (`config/transactions.config.ts`):
- Define POST/PUT operations
- Specify form components to load dynamically
- Configure validators, interceptors, and reload behavior

**Monitors** (`config/monitors.config.ts`):
- Data grid configurations for search results
- Column definitions, sorting, pagination
- Monitor buttons for quick actions

**Search Configurations**:
- `quicksearch.config.ts` - Fast lookup by specific fields
- `advancedsearch.config.ts` - Complex multi-field filtering with dynamic filter components

### Hierarchical Project Inheritance

Projects inherit and override:
- **base** - Foundation with core modules and base configurations
- **region** - Extends base with regional assets/translations (inherits base assets via angular.json)
- **ph** - Client-specific variant (inherits both base and region assets)

Asset inheritance is configured in `angular.json` using glob patterns that copy assets from parent projects.

### Lazy Loading

All business modules use Angular lazy loading:
```typescript
{
    path: "customer",
    loadChildren: () => import("./modules/customer/customer.module")
        .then((m) => m.CustomerModule),
}
```

Transaction forms and advanced search components are also loaded dynamically at runtime based on configuration.

### Service Layer Architecture

**Multi-layered services**:
1. **Generic HTTP Resource Service** (`http.resource.service.ts`) - CRUD operations for any entity
2. **Module-specific HTTP Services** - Extend generic service with business logic
3. **Business Services** - Orchestrate multiple HTTP calls, manage state
4. **Component Services** - UI-specific logic

### Session & Authentication Flow

1. User logs in → receives JWT token
2. Token stored via `auth.token.storage.service.ts`
3. If multi-entity user → entity selection dialog
4. Authorization service checks module/functionality permissions
5. Session service maintains state (localStorage/sessionStorage strategy)
6. On session timeout → re-authentication dialog

### Observable/Reactive Programming

Heavy use of RxJS throughout:
- HTTP calls return Observables
- Event service for app-wide communication
- State management via BehaviorSubjects
- Stream-based data flow in data grids

## Key Technical Decisions

### Why Configuration Files Are So Large

Navigation configs can be 5000+ lines because they define:
- Complete hierarchical navigation trees
- Parent-child relationships
- Context conditions (when to show/hide nodes)
- Object viewer mappings
- Monitor integrations
- All navigation metadata

This is intentional - it centralizes all navigation logic in one place instead of scattering it across many component files.

### Dynamic Component Loading

Transaction forms and search components are loaded via Angular's dynamic imports based on configuration paths:
```typescript
component: () => import("./transactions/UpdateCustomer").then(m => m.UpdateCustomerComponent)
```

This enables:
- Configuration-driven feature loading
- Reduced initial bundle size
- Easier feature toggling
- Runtime extensibility

### Multiple Projects for Multi-Tenancy

The base → region → ph hierarchy supports:
- Regional customizations without forking
- Client-specific features and translations
- Shared codebase with overrides
- Separate build outputs per deployment target

### Framework as Separate Package

`@arca/greentech` is built as a standalone library package because:
- Shared across multiple applications (Operational, Parameter, etc.)
- Independent versioning and release cycle
- Enables framework updates without application code changes
- Published to npm for distribution

## Working with Modules

### Adding a New Business Module

1. Create module structure in `projects/base-shared/src/lib/modules/your-module/`
2. Create configuration files in `/config/`:
   - `navigation.config.ts` - Navigation tree
   - `monitors.config.ts` - Monitor definitions
   - `transactions.config.ts` - Transaction forms
   - `quicksearch.config.ts` (optional) - Quick search
   - `advancedsearch.config.ts` (optional) - Advanced search
3. Add module config to `app.systemmodules.config.ts`
4. Add lazy route to `app.modules.routes.ts`
5. Create module entry point and routing module

### Adding a Transaction

1. Create transaction component in `/transactions/`
2. Add transaction config entry:
```typescript
{
    id: "transactionId",
    systemTransactionId: 123,
    type: "POST", // or "PUT"
    component: () => import("./transactions/YourTransaction").then(m => m.YourTransactionComponent),
}
```
3. Transaction component receives context via root-layout service
4. Use framework's form components and validators

### Adding an Advanced Search

1. Create search component in `/advancedsearch/`
2. Add search config with filter components
3. Link to monitor for results display
4. Search components inherit from framework base search

## Framework Components

When building UI, use framework components from `@arca/greentech`:

**Forms**:
- `<gt-form>` - Base form wrapper
- `<gt-textinput>` - Text input with validation
- `<gt-combobox>` - Dropdown/select
- `<gt-datetime>` - Date/time picker
- `<gt-checkbox-group>` - Checkbox group
- `<gt-radiobutton-group>` - Radio button group

**Data Display**:
- `<gt-datagrid>` - Advanced data grid with sorting, pagination, selection
- `<gt-maingrid>` - Main grid layout
- `<gt-carousel>` - Carousel/slider

**Operational Layouts**:
- Components in `@arca/greentech/components/operational/layout/`
- Use root-layout as base for module pages
- Extend layout components for custom behaviors

## Configuration Files

### Framework Configuration

Located in `Cs_Ts_Operational/projects/base/src/assets/config/`:

**fw.default.config.json**:
- Default language
- Locale settings (date/time/currency formats)
- Frontend/backend format specifications

**environment.config.json**:
- Base URL for API calls
- Toolbar/header information
- Deployment metadata

### Environment Files

Each project has environment configs:
- `projects/base/src/environments/environment.ts` - Development
- `projects/base/src/environments/environment.prod.ts` - Production

File replacements configured in `angular.json` based on build configuration.

## Internationalization (i18n)

Translation files in `projects/base/src/assets/i18n/`:
- `en.json` - English
- `es.json` - Spanish (default)
- `pt.json` - Portuguese

Languages configured in `fw.default.config.json`. Override translations in region/country projects by placing files in same path - they merge at build time via asset glob patterns.

## Testing

Both framework and application use Karma + Jasmine:

```bash
# Run all tests
npm test

# Framework tests
cd Gt_Ts_Framework_ngjs_ngts
npm test

# Application tests (specify project)
cd Cs_Ts_Operational
ng test base
ng test base-shared
ng test region
ng test region-shared
ng test ph
```

Test files are colocated with source: `*.spec.ts`

## Dependencies

**Key dependencies**:
- Angular 19.0.0
- Angular Material 19.0.2
- RxJS 7.8.0
- @ngx-translate 16.0.4
- Lodash 4.17.21
- Moment 2.29.0
- ngx-mask 19.0.7

**Framework is peer dependency** in application's package.json.

## Git Workflow

This repository is not currently a git repository (no .git directory). If you need to initialize version control, standard git practices apply for Angular monorepos.
