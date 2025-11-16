# AngularJS to Angular 19 Migration Skill

## Purpose

This skill helps migrate AngularJS components (controllers, templates) to Angular 19 components using the @arca/greentech framework. It focuses on migrating:
- Advanced Search forms
- Transaction forms
- Object Viewer templates

## Migration Context

### Source Application (AngularJS)
- **Framework**: AngularJS 1.x with custom directives (arcajs-*)
- **Architecture**: Controllers + Templates
- **DI**: AngularJS dependency injection ($scope, $state, $log, etc.)
- **Components**: Custom arcajs-* directives (arcajs-combo-box, arcajs-date-time, etc.)
- **Configuration**: JSON files defining navigation and behaviors

### Target Application (Angular 19)
- **Framework**: Angular 19 + Angular Material 19
- **Architecture**: Standalone components with TypeScript
- **Forms**: Reactive Forms (FormGroup, FormControl)
- **Components**: @arca/greentech framework components (gt-*)
- **Configuration**: TypeScript config files
- **Base Classes**: GtBaseSharedComponent
- **Interfaces**: GtIFormBeforeRequest, GtIFormAfterRequest, etc.

## Component Mapping Reference

### AngularJS → Angular 19 Framework Components

| AngularJS Directive | Angular 19 Component | Module |
|---------------------|---------------------|---------|
| `arcajs-combo-box` | `<gt-combobox-options-parameter>` or `<gt-combobox-options-monitor>` | GtComboBoxModule |
| `arcajs-date-time` | `<gt-datetime>` | GtDateTimeModule |
| `arcajs-text-input` | `<gt-textinput>` | GtTextInputModule |
| `arcajs-checkbox` | `<gt-checkbox-group>` | GtCheckboxGroupModule |
| `arcajs-radio-button` | `<gt-radiobutton-group>` | GtRadioButtonGroupModule |
| `arcajs-validation` | Built into Angular form validation | ReactiveFormsModule |
| `arcajs-at-least-one-required` | `<gt-at-least-one-required>` | GtAtLeastOneRequiredComponent |
| `panel` | `<mat-card-subtitle>` + `<mat-divider>` | MatCardSubtitle, MatDividerModule |

### AngularJS Controller Concepts → Angular Component

| AngularJS | Angular 19 | Notes |
|-----------|-----------|-------|
| `$scope` | Component properties | Remove $scope, use class properties |
| `$state.params` | `this.inputParameter?.params` | Accessed via GtBaseSharedComponent |
| `$log` | `console.log` or Logger service | Direct console or use framework logger |
| `TransactionModal` | Framework dialog services | Use @arca/greentech dialog components |
| `vm = this` | Not needed | Use class properties directly |
| `$scope.isSubmitForm` | `transformRequest()` method | Implement GtIFormBeforeRequest interface |
| `ng-model` | `formControlName` | Use Reactive Forms |
| `ng-required` | `Validators.required` | Add to FormControl |

### Form Pattern Migration

**AngularJS Pattern:**
```javascript
function MyCtrl($scope, $log, $state) {
    var vm = this;
    $scope.object = $state.params.targetObject;

    $scope.isSubmitForm = function() {
        // validation logic
        return true/false;
    }
}
```

**Angular 19 Pattern:**
```typescript
export class MyComponent extends GtBaseSharedComponent implements OnInit, GtIFormBeforeRequest {
    form!: FormGroup;
    inputParameter?: GtFormInputParameter;

    override ngOnInit() {
        this.createForm();
        this.loadInputParameter();
    }

    private loadInputParameter(): void {
        // Access params from this.inputParameter?.params
    }

    private createForm(): void {
        this.form = new FormGroup({
            fieldName: new FormControl(undefined, [Validators.required])
        });
    }

    transformRequest(rawObject: Record<string, any>): void {
        // Transform logic before submit
    }
}
```

## Migration Steps

When asked to migrate a component, follow these steps:

### 1. Identify Source Files
- Controller file: `*.controller.js` or minified JS
- Template file: `*.tpl.html`
- Configuration: JSON config (if available)

### 2. Analyze Controller Logic
Extract from the controller:
- **Injected dependencies**: What services are used?
- **Scope variables**: What data is managed?
- **State params**: What context is received?
- **Validation logic**: What's in `isSubmitForm()` or similar?
- **Data transformations**: How is data prepared before submit?
- **Initial values**: What are the default values?

### 3. Analyze Template
Identify:
- **Form fields**: All input fields and their types
- **Validators**: Required fields, custom validators
- **ComboBoxes**: Are they loaded from "parameter" or "monitor"?
  - `load-from="parameter"` → Use `<gt-combobox-options-parameter>`
  - `load-from="monitor"` → Use `<gt-combobox-options-monitor>`
- **Business classes**: Note the business-class attributes
- **Service paths**: Note any servicePath attributes
- **Field dependencies**: Fields that depend on other fields
- **Conditional logic**: ng-if, ng-show, ng-required with conditions

### 4. Create Component TypeScript File

**Required imports:**
```typescript
import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, OnInit } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatInputModule } from "@angular/material/input";
import { GtFormConfig, GtFormInputParameter, GtFormModule, GtIFormBeforeRequest } from "@arca/greentech/components/form";
import { GtBaseSharedComponent } from "@arca/greentech/components/operational/shared";
import { I18nModule } from "@arca/greentech/i18n";
import { UtilitiesModule } from "@arca/greentech/utilities";
// Add other modules as needed based on components used
```

**Component structure:**
```typescript
@Component({
    templateUrl: "./[componentName].html",
    styleUrls: ["../../[module].component.scss"],
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        I18nModule,
        GtFormModule,
        UtilitiesModule,
        // Add other modules
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class [ComponentName] extends GtBaseSharedComponent implements OnInit, GtIFormBeforeRequest {
    form!: FormGroup;
    inputParameter?: GtFormInputParameter;

    override ngOnInit() {
        this.createForm();
        this.loadInputParameter();
    }

    private createForm(): void {
        this.form = new FormGroup({
            // Add form controls
        });
    }

    private loadInputParameter(): void {
        // Load params from this.inputParameter?.params
    }

    transformRequest(rawObject: Record<string, any>): void {
        // Transform data before submit (replaces isSubmitForm)
    }
}
```

### 5. Create Component HTML Template

**Template structure:**
```html
<div [formGroup]="form" class="parent-grid-container">
    <!-- Add validators if needed -->
    <gt-at-least-one-required
        [form]="form"
        [fields]="['field1', 'field2']">
    </gt-at-least-one-required>

    <!-- Section headers -->
    <mat-card-subtitle>
        {{"sectionTitle" | translate | uppercase}}
        <mat-divider></mat-divider>
    </mat-card-subtitle>

    <!-- Form fields grid -->
    <div class="grid-container middle-gap">
        <!-- Add form fields here -->
    </div>
</div>
```

**ComboBox from Parameter:**
```html
<gt-matformfield>
    <mat-select
        id="fieldId"
        name="fieldId"
        formControlName="fieldId"
        placeholder="{{ 'fieldLabel' | translate }}">
        <mat-option>
            <gt-combobox-search #fieldIdSearch></gt-combobox-search>
        </mat-option>
        <gt-combobox-options-parameter
            [searchControl]="fieldIdSearch.control"
            businessClass="com.package.ClassName"
            functionalityName="FunctionalityName"
            fieldId="fieldId"
            [orderByField]="'fieldId'"
            [fieldDesc]="['fieldId','description']"
        ></gt-combobox-options-parameter>
    </mat-select>
</gt-matformfield>
```

**ComboBox from Monitor:**
```html
<gt-matformfield>
    <mat-select
        id="fieldId"
        name="fieldId"
        formControlName="fieldId"
        placeholder="{{ 'fieldLabel' | translate }}">
        <mat-option>
            <gt-combobox-search #fieldIdSearch></gt-combobox-search>
        </mat-option>
        <gt-combobox-options-monitor
            [inputParameter]="inputParamObject"
            [searchControl]="fieldIdSearch.control"
            servicePath="/Service/Path/endpoint"
            functionalityName="FunctionalityName"
            fieldId="fieldId"
            fieldDesc="fieldDescription">
        </gt-combobox-options-monitor>
    </mat-select>
</gt-matformfield>
```

**DateTime field:**
```html
<gt-datetime
    id="dateField"
    name="dateField"
    label="dateLabel"
    formControlName="dateField"
    [startDateType]="currentDate"
    [required]="someCondition"
></gt-datetime>
```

### 6. Handle Special Cases

**Conditional Required Fields:**
```typescript
// In controller: ng-required="inputParameter.otherField"
// In Angular:
[required]="form.controls['otherField'].value"
```

**Date Validation (initialDate < finalDate):**
```typescript
transformRequest(rawObject: Record<string, any>): void {
    const initialDate = this.form.get('initialDate')?.value;
    const finalDate = this.form.get('finalDate')?.value;

    if (initialDate && finalDate && initialDate > finalDate) {
        // Show validation error
        throw new Error('initialDateMustBeSmallerThanFinalDate');
    }
}
```

**Data Transformation Before Submit:**
```typescript
transformRequest(rawObject: Record<string, any>): void {
    // Extract IDs from objects
    if (rawObject.branchId?.branchId) {
        rawObject.branchId = rawObject.branchId.branchId;
    }

    // Conditional nullification
    if (this.someCondition === 'VALUE1') {
        rawObject.field1 = null;
        rawObject.field2 = null;
    }
}
```

## File Naming Conventions

- Component TS: `[name]AS.component.ts` for Advanced Search, `[name]TF.component.ts` for Transaction Forms
- Template: `[name]AS.html` or `[name]TF.html`
- Place in: `./Cs_Ts_Operational/projects/base-shared/src/lib/modules/[module]/advancedsearch/[name]/` or `.../transactions/[name]/`

## Example Migration Reference

See files in repository root:
- **Source AngularJS**: `nonFinancialOperationAS.controller.js`, `nonFinancialOperationAS.tpl.html`
- **Migrated Angular 19**: `nonFinancialOperationAS.ts`, `nonFinancialOperationAS.html`

These files demonstrate the complete migration pattern from AngularJS to Angular 19.

## Important Notes

1. **Always use Reactive Forms** (FormGroup, FormControl), never Template-driven forms
2. **Standalone components** - all components must be standalone: true
3. **ChangeDetection.OnPush** - always use for better performance
4. **Extend GtBaseSharedComponent** - provides inputParameter access
5. **Implement interfaces** - GtIFormBeforeRequest for transformRequest, GtIFormAfterRequest for post-submit
6. **Import only needed modules** - keep imports lean
7. **Translation keys** - reuse the same keys from AngularJS
8. **Form validation** - use Angular validators, not custom validation directives
9. **No routing changes** - framework handles routing, not the components
10. **Dynamic loading** - components are loaded dynamically via configuration

## Testing Checklist

After migration, verify:
- [ ] Component compiles without errors
- [ ] All form fields are present and properly bound
- [ ] Validators work correctly (required, custom)
- [ ] ComboBoxes load data properly
- [ ] Data transformation logic works (transformRequest)
- [ ] Translation keys display correctly
- [ ] Component integrates with configuration files
- [ ] Dynamic loading works from configuration

## Common Pitfalls

1. **Forgetting to add FormControl** to the FormGroup for every field
2. **Wrong ComboBox component** - using parameter when should be monitor or vice versa
3. **Missing imports** - not importing all required modules
4. **Incorrect property access** - trying to use $scope or $state instead of class properties
5. **Not handling null/undefined** - use optional chaining (?.)
6. **Validation in wrong place** - should be in transformRequest, not separate method
7. **Hard-coded values** - should use translation keys
8. **Missing STARTDATE_TYPE** - for datetime components, define currentDate property

## Workflow

When user requests migration:
1. Ask for the component name and module if not provided
2. Look for source files (controller.js and .tpl.html) in provided paths or ask user to provide content
3. Analyze both controller and template
4. Create TypeScript component following the pattern
5. Create HTML template following the pattern
6. Explain the migration decisions made
7. Provide the file paths where components should be created
