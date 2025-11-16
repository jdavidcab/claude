# Reference Files Directory

Place your AngularJS reference files here to help Claude with migrations.

## Recommended Structure

### Option 1: By Module (Recommended)

```
reference/
├── customer/
│   ├── controllers/
│   │   ├── personCustomerAS.controller.js
│   │   ├── companyCustomerAS.controller.js
│   │   └── updateCustomerTF.controller.js
│   ├── templates/
│   │   ├── personCustomerAS.tpl.html
│   │   ├── companyCustomerAS.tpl.html
│   │   └── updateCustomerTF.tpl.html
│   └── configs/
│       ├── customer-advancedsearch.json
│       ├── customer-transactions.json
│       └── customer-navigation.json
│
├── collection/
│   ├── controllers/
│   ├── templates/
│   └── configs/
│
├── debitcard/
│   ├── controllers/
│   ├── templates/
│   └── configs/
│
└── ... other modules
```

### Option 2: By Type

```
reference/
├── frameworks/
│   ├── arcajs-combo-box.min.js
│   ├── arcajs-date-time.min.js
│   └── ... other framework components
│
├── fuentes/
│   ├── all-controllers.min.js (if bundled)
│   └── or individual controller files
│
└── configs/
    └── all JSON configuration files
```

## What to Include

### Controllers (Required)
- All `.controller.js` files for components you want to migrate
- Both minified and unminified versions (unminified preferred)

### Templates (Required)
- All `.tpl.html` template files
- These define the UI structure

### Configurations (Recommended)
- JSON files that define:
  - Advanced search configurations
  - Transaction configurations
  - Navigation trees
  - Monitor definitions

### Framework Files (Optional)
- Minified framework JavaScript
- Helps Claude understand custom directives like:
  - arcajs-combo-box
  - arcajs-date-time
  - arcajs-validation
  - etc.

## Quick Start

1. **Copy files from your old AngularJS project:**
   ```bash
   # Example: Copy customer module
   cp -r /path/to/old/project/modules/customer/controllers/* ./customer/controllers/
   cp -r /path/to/old/project/modules/customer/templates/* ./customer/templates/
   cp -r /path/to/old/project/config/customer/* ./customer/configs/
   ```

2. **Organize consistently:**
   - Keep the same structure for all modules
   - Use descriptive names
   - Include both controller and template for each component

3. **Start migrating:**
   ```
   Migrate the advanced search "personCustomerAS" from customer module.
   Source: .claude/skills/angularjs-angular-migration/reference/customer/
   Target: ./Cs_Ts_Operational/projects/base-shared/src/lib/modules/customer/advancedsearch/personCustomer/
   ```

## Example Files Already in Root

Check the repository root for example migration files:
- `nonFinancialOperationAS.controller.js`
- `nonFinancialOperationAS.tpl.html`
- `nonFinancialOperationAS.ts` (migrated)
- `nonFinancialOperationAS.html` (migrated)

## Notes

- **File formats**: JavaScript (controller), HTML (template), JSON (config)
- **Naming**: Keep original AngularJS naming for easy reference
- **Organization**: Choose one structure and stick with it
- **Git**: Update `.gitignore` if you don't want to commit these files
