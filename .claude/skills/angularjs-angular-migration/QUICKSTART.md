# Quick Start Guide - AngularJS to Angular 19 Migration Skill

## 🚀 Get Started in 3 Steps

### Step 1: Add Your AngularJS Files (2 minutes)

Copy your AngularJS source files to the reference directory:

```bash
# Create directory for your module
mkdir -p .claude/skills/angularjs-angular-migration/reference/customer/controllers
mkdir -p .claude/skills/angularjs-angular-migration/reference/customer/templates

# Copy your AngularJS files
cp /path/to/old/project/personCustomerAS.controller.js .claude/skills/angularjs-angular-migration/reference/customer/controllers/
cp /path/to/old/project/personCustomerAS.tpl.html .claude/skills/angularjs-angular-migration/reference/customer/templates/
```

**Or** simply tell Claude where the files are located if they're already in your project.

### Step 2: Activate the Skill (30 seconds)

In your Claude Code session, use the skill command:

```
/skill angularjs-angular-migration
```

Or simply reference it in your prompt:

```
Using the angularjs-angular-migration skill, migrate the component personCustomerAS
```

### Step 3: Request Migration (1 minute)

Ask Claude to migrate your component with a clear prompt:

```
Migrate the advanced search form "personCustomerAS" from the customer module.

Source controller: .claude/skills/angularjs-angular-migration/reference/customer/controllers/personCustomerAS.controller.js
Source template: .claude/skills/angularjs-angular-migration/reference/customer/templates/personCustomerAS.tpl.html
Target path: ./Cs_Ts_Operational/projects/base-shared/src/lib/modules/customer/advancedsearch/personCustomer/

Create both the TypeScript component and HTML template.
```

**That's it!** Claude will analyze your AngularJS code and create the Angular 19 component.

## 📋 Migration Prompt Template

Copy and customize this template for quick migrations:

```
Migrate the [COMPONENT_TYPE] "[COMPONENT_NAME]" from the [MODULE] module.

Source controller: .claude/skills/angularjs-angular-migration/reference/[MODULE]/controllers/[COMPONENT_NAME].controller.js
Source template: .claude/skills/angularjs-angular-migration/reference/[MODULE]/templates/[COMPONENT_NAME].tpl.html
Target path: ./Cs_Ts_Operational/projects/base-shared/src/lib/modules/[MODULE]/[COMPONENT_TYPE_DIR]/[COMPONENT_NAME]/

Create both the TypeScript component and HTML template.
```

**Replace:**
- `[COMPONENT_TYPE]`: "advanced search form", "transaction form", or "object viewer"
- `[COMPONENT_NAME]`: e.g., "personCustomerAS", "updateCustomerTF"
- `[MODULE]`: e.g., "customer", "collection", "debitcard"
- `[COMPONENT_TYPE_DIR]`: "advancedsearch", "transactions", or "navigation"

## 🎯 Real Examples

### Example 1: Advanced Search Migration

```
Migrate the advanced search form "nonFinancialOperationAS" from the customer module.

Source files are in the repository root:
- Controller: ./nonFinancialOperationAS.controller.js
- Template: ./nonFinancialOperationAS.tpl.html

Target path: ./Cs_Ts_Operational/projects/base-shared/src/lib/modules/customer/advancedsearch/nonFinancialOperation/

Create both TypeScript and HTML files.
```

### Example 2: Transaction Form Migration

```
Migrate the transaction form "updatePersonCustomer" from the customer module.

Source:
- Controller: .claude/skills/angularjs-angular-migration/reference/customer/controllers/updatePersonCustomerTF.controller.js
- Template: .claude/skills/angularjs-angular-migration/reference/customer/templates/updatePersonCustomerTF.tpl.html

Target: ./Cs_Ts_Operational/projects/base-shared/src/lib/modules/customer/transactions/updatePersonCustomer/
```

### Example 3: Multiple Components

```
Migrate the following advanced search forms from the customer module:
1. personCustomerAS
2. companyCustomerAS
3. cardCustomerAS

Source directory: .claude/skills/angularjs-angular-migration/reference/customer/
Target base: ./Cs_Ts_Operational/projects/base-shared/src/lib/modules/customer/advancedsearch/

Do them one at a time, starting with personCustomerAS.
```

## 📁 Minimal Setup (If Files Are Elsewhere)

If your AngularJS files are already somewhere in your project or you want to provide them directly:

**Option A: Direct Content**
```
Migrate this AngularJS controller to Angular 19:

[Paste controller content here]

Template:
[Paste template content here]

Target: ./Cs_Ts_Operational/projects/base-shared/src/lib/modules/customer/advancedsearch/componentName/
```

**Option B: Existing Paths**
```
Migrate the component at:
- Controller: /path/in/project/controller.js
- Template: /path/in/project/template.html

To: ./Cs_Ts_Operational/projects/base-shared/src/lib/modules/customer/advancedsearch/componentName/
```

## ✅ What You'll Get

After requesting a migration, Claude will create:

1. **[ComponentName]AS.component.ts** or **[ComponentName]TF.component.ts**
   - Full TypeScript component class
   - Reactive forms setup
   - All business logic migrated
   - Proper imports and decorators

2. **[ComponentName]AS.html** or **[ComponentName]TF.html**
   - Angular Material template
   - @arca/greentech components
   - Proper form bindings

3. **Migration Notes**
   - Explanation of changes made
   - Special cases handled
   - Recommendations for testing

## 🔍 Verify Migration

After migration, check that:

```bash
# Compile the project
cd Cs_Ts_Operational
npm run build-base

# Or start dev server
npm run start-base
```

Test in the browser:
1. Navigate to the module
2. Open the migrated component
3. Verify all fields display correctly
4. Test form submission
5. Check data loading (ComboBoxes, etc.)

## 💡 Tips for Best Results

1. **One component at a time**: Migrate incrementally for easier review
2. **Provide context**: Mention if the component has special logic
3. **Reference examples**: Point to similar already-migrated components
4. **Iterate**: Start simple, then add complex logic

## 🆘 Common Issues & Solutions

### Issue: "Can't find reference file"
**Solution**:
```bash
# Verify file exists
ls -la .claude/skills/angularjs-angular-migration/reference/customer/controllers/

# Or provide full path
Migrate using controller at ./full/path/to/controller.js
```

### Issue: "ComboBox not loading data"
**Solution**: Specify if it should use `parameter` or `monitor`:
```
Note: The operationType combobox loads from a monitor endpoint, not from parameters.
```

### Issue: "Business logic missing"
**Solution**: Highlight specific logic:
```
Pay special attention to lines 45-80 which handle conditional field clearing based on operationClass.
```

## 📚 Learn More

- **Full Documentation**: See `README.md` in the skill directory
- **Skill Details**: Check `skill.md` for all migration patterns
- **Examples**: Review `reference/examples/` for complete migration example

## 🎓 Example Session

```
You: /skill angularjs-angular-migration

Claude: The angularjs-angular-migration skill is now active. I'm ready to help you migrate AngularJS components to Angular 19. What would you like to migrate?

You: Migrate personCustomerAS from customer module.
Controller: .claude/skills/angularjs-angular-migration/reference/customer/controllers/personCustomerAS.controller.js
Template: .claude/skills/angularjs-angular-migration/reference/customer/templates/personCustomerAS.tpl.html
Target: ./Cs_Ts_Operational/projects/base-shared/src/lib/modules/customer/advancedsearch/personCustomer/

Claude: [Analyzes files and creates TypeScript component and HTML template]

You: Great! Now add validation that ensures documentNumber is required when documentType is selected.

Claude: [Updates the component with the additional validation logic]
```

---

**Ready to start?** Follow Step 1 above and begin migrating! 🚀
