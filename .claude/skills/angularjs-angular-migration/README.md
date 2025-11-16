# AngularJS to Angular 19 Migration Skill - Setup Guide

## Overview

This skill helps Claude Code assist with migrating AngularJS components to Angular 19 using the @arca/greentech framework.

## Directory Structure

```
.claude/skills/angularjs-angular-migration/
├── skill.md                    # Main skill instructions for Claude
├── README.md                   # This file - setup guide
└── reference/                  # Reference files from old AngularJS project
    ├── frameworks/            # Minified JS files of framework components
    ├── fuentes/               # Minified JS files of application (fuentes)
    └── configs/               # JSON configuration files
```

## Setup Steps

### 1. Add AngularJS Reference Files

To help Claude understand the old AngularJS code, add your reference files:

#### a) Framework Files (Optional but recommended)
Place minified JavaScript files of your AngularJS framework in:
```
.claude/skills/angularjs-angular-migration/reference/frameworks/
```

Example:
```
frameworks/
├── arcajs-combo-box.min.js
├── arcajs-date-time.min.js
├── arcajs-form.min.js
└── ... other framework components
```

#### b) Fuentes Files (Required for migration)
Place minified JavaScript files of your AngularJS application in:
```
.claude/skills/angularjs-angular-migration/reference/fuentes/
```

Example:
```
fuentes/
├── customer/
│   ├── personCustomerAS.controller.js
│   ├── nonFinancialOperationAS.controller.js
│   └── ... other controllers
├── collection/
│   └── ... controllers
└── ... other modules
```

#### c) JSON Configuration Files (Recommended)
Place JSON configuration files that define navigation and behaviors:
```
.claude/skills/angularjs-angular-migration/reference/configs/
```

Example:
```
configs/
├── modules/
│   ├── customer/
│   │   ├── customer-advancedsearch.json
│   │   ├── customer-transactions.json
│   │   └── customer-navigation.json
│   └── ... other modules
└── ... other config files
```

### 2. Organize by Module (Recommended Structure)

For easier navigation, organize files by module matching your new Angular 19 structure:

```
reference/
├── customer/
│   ├── controllers/
│   │   ├── personCustomerAS.controller.js
│   │   └── nonFinancialOperationAS.controller.js
│   ├── templates/
│   │   ├── personCustomerAS.tpl.html
│   │   └── nonFinancialOperationAS.tpl.html
│   └── configs/
│       ├── customer-advancedsearch.json
│       └── customer-transactions.json
├── collection/
│   └── ... same structure
└── ... other modules
```

### 3. Include Template Files

If you have the original HTML templates (not minified), include them too:
```
reference/[module]/templates/
├── componentName.tpl.html
└── ...
```

## How to Use the Skill

### Basic Usage

Once you've added the reference files, you can ask Claude to migrate components:

```
Migrate the advanced search form "personCustomerAS" from the customer module and create it in ./Cs_Ts_Operational/projects/base-shared/src/lib/modules/customer/advancedsearch/personCustomer/
```

### Detailed Migration Request

For better results, provide:
- Component name
- Module name
- Component type (Advanced Search, Transaction Form, Object Viewer)
- Target path in the new project

Example:
```
Migrate the transaction form "updateCustomerTF" from the customer module.
- Source controller: reference/customer/controllers/updateCustomerTF.controller.js
- Source template: reference/customer/templates/updateCustomerTF.tpl.html
- Target path: ./Cs_Ts_Operational/projects/base-shared/src/lib/modules/customer/transactions/updateCustomer/
```

### Migration with Context

If you need Claude to understand specific framework components:
```
Review the arcajs-combo-box implementation in reference/frameworks/arcajs-combo-box.min.js, then migrate the "searchCustomer" advanced search form.
```

## What Claude Will Do

When you invoke this skill, Claude will:

1. **Analyze** the AngularJS controller and template
2. **Identify** all components, validators, and logic
3. **Map** AngularJS concepts to Angular 19 equivalents
4. **Create** the TypeScript component class
5. **Create** the Angular template HTML
6. **Explain** the migration decisions made

## Expected Output

Claude will generate:

1. **Component TypeScript file** (`[name]AS.component.ts` or `[name]TF.component.ts`)
   - Proper imports
   - Reactive form setup
   - Data transformation logic
   - Lifecycle hooks

2. **Component HTML template** (`[name]AS.html` or `[name]TF.html`)
   - Angular Material components
   - @arca/greentech framework components
   - Proper form bindings

3. **Migration notes**
   - Decisions made during migration
   - Special cases handled
   - Testing recommendations

## File Placement

Created files will be placed according to your project structure:

- **Advanced Search**: `./Cs_Ts_Operational/projects/base-shared/src/lib/modules/[module]/advancedsearch/[componentName]/`
- **Transaction Forms**: `./Cs_Ts_Operational/projects/base-shared/src/lib/modules/[module]/transactions/[componentName]/`
- **Object Viewers**: `./Cs_Ts_Operational/projects/base-shared/src/lib/modules/[module]/navigation/[componentName]/`

## Tips for Best Results

### 1. Provide Clear Context
The more context you provide, the better the migration:
- Reference to similar already-migrated components
- Specific business logic requirements
- Known edge cases

### 2. One Component at a Time
Migrate components one at a time for better quality and easier review.

### 3. Review Generated Code
Always review the generated code to ensure:
- All business logic is preserved
- Validators are correctly applied
- ComboBox sources are correct (parameter vs monitor)
- Translation keys are accurate

### 4. Test Incrementally
After each migration:
- Compile the code
- Test in the browser
- Verify data loading
- Check form submission

### 5. Iterate on Complex Components
For complex components with heavy business logic:
- Start with the basic structure
- Add business logic incrementally
- Test each addition

## Example Migration Flow

### Step 1: Prepare Reference Files
```bash
# Copy AngularJS files to reference directory
cp /path/to/old/project/customer/personCustomerAS.controller.js .claude/skills/angularjs-angular-migration/reference/customer/controllers/
cp /path/to/old/project/customer/personCustomerAS.tpl.html .claude/skills/angularjs-angular-migration/reference/customer/templates/
```

### Step 2: Request Migration
```
Migrate the advanced search "personCustomerAS" from the customer module.
Source files are in .claude/skills/angularjs-angular-migration/reference/customer/
Target: ./Cs_Ts_Operational/projects/base-shared/src/lib/modules/customer/advancedsearch/personCustomer/
```

### Step 3: Review and Test
Claude will create the files. Review them and test:
```bash
cd Cs_Ts_Operational
npm run start-base
# Test the component in the browser
```

### Step 4: Iterate if Needed
If adjustments are needed:
```
The personCustomerAS component needs to also handle the case when operationClass is 'SPECIAL'. Update the transformRequest method.
```

## Troubleshooting

### Issue: Claude can't find the reference files
**Solution**: Use absolute paths or verify files are in the correct directory:
```bash
ls -la .claude/skills/angularjs-angular-migration/reference/
```

### Issue: Migration doesn't include all business logic
**Solution**: Point Claude to specific parts of the controller:
```
Review lines 45-80 of the controller which handle special validation logic, and include this in the migration.
```

### Issue: ComboBox not loading data correctly
**Solution**: Check if it should use parameter or monitor:
- `load-from="parameter"` → Use `<gt-combobox-options-parameter>`
- `load-from="monitor"` or has `servicePath` → Use `<gt-combobox-options-monitor>`

### Issue: Validators not working
**Solution**: Ensure FormControl has validators:
```typescript
this.form.setControl(
    'fieldName',
    new FormControl(undefined, [Validators.required])
);
```

## Reference Examples

The repository root contains a complete migration example:
- `nonFinancialOperationAS.controller.js` - Original AngularJS controller
- `nonFinancialOperationAS.tpl.html` - Original AngularJS template
- `nonFinancialOperationAS.ts` - Migrated Angular 19 component
- `nonFinancialOperationAS.html` - Migrated Angular 19 template

Study these to understand the migration pattern.

## Next Steps

1. ✅ Add your AngularJS reference files to the `reference/` directory
2. ✅ Organize them by module for easier access
3. ✅ Start migrating components one at a time
4. ✅ Build up a library of migrated components
5. ✅ Use migrated components as reference for future migrations

## Support

If you encounter issues or need to adjust the skill behavior:
1. Edit `.claude/skills/angularjs-angular-migration/skill.md`
2. Add more examples or clarify instructions
3. Include specific patterns unique to your application

---

**Happy migrating!** 🚀
