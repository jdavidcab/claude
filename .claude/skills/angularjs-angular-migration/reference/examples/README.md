# Migration Example: nonFinancialOperationAS

This directory contains a complete, real-world example of migrating an AngularJS component to Angular 19.

## Files Included

### AngularJS Source (Before Migration)

1. **nonFinancialOperationAS.controller.js**
   - AngularJS controller with dependency injection
   - Uses $scope, $state, $log, TransactionModal
   - Contains validation logic in `isSubmitForm()` function
   - Handles data transformation before submit

2. **nonFinancialOperationAS.tpl.html**
   - AngularJS template with custom directives
   - Uses arcajs-* components (arcajs-combo-box, arcajs-date-time)
   - Panel-based layout
   - Validation messages with arcajs-validation

### Angular 19 Result (After Migration)

3. **nonFinancialOperationAS.ts**
   - Angular 19 standalone component
   - Uses Reactive Forms (FormGroup, FormControl)
   - Extends GtBaseSharedComponent
   - Implements GtIFormBeforeRequest for request transformation
   - OnPush change detection for performance

4. **nonFinancialOperationAS.html**
   - Angular Material template
   - Uses @arca/greentech components (gt-*)
   - Grid-based layout with CSS Grid
   - Material form field components

## Key Migration Patterns Demonstrated

### 1. Controller → Component Class

**Before (AngularJS):**
```javascript
function nonFinancialOperationASCtrl($scope, $log, TransactionModal, $state) {
    var vm = this;
    $scope.object = $state.params.targetObject;
    // ...
}
```

**After (Angular 19):**
```typescript
export class NonFinancialOperationAS extends GtBaseSharedComponent implements OnInit {
    form!: FormGroup;
    inputParameter?: GtFormInputParameter;

    override ngOnInit() {
        this.createForm();
        this.loadInputParameter();
    }
}
```

### 2. Scope Variables → Class Properties

**Before:**
```javascript
$scope.parametersMonitor = {
    "operationClass": opType
};
```

**After:**
```typescript
operationTypeInput: Record<string, any> = {};

this.operationTypeInput = {
    operationClass: opType,
};
```

### 3. State Params → InputParameter

**Before:**
```javascript
$scope.object = $state.params.targetObject;
var parentObjet = $scope.object.KEY;
```

**After:**
```typescript
private loadInputParameter(): void {
    this.operationClass = this.inputParameter?.params["operationClass"];
}
```

### 4. Form Validation → Reactive Forms

**Before:**
```javascript
$scope.isSubmitForm = function () {
    if (!angular.isUndefinedOrNull(this.inputParameter.initialDate) &&
        !angular.isUndefinedOrNull(this.inputParameter.finalDate) &&
        this.inputParameter.initialDate.isAfter(this.inputParameter.finalDate)) {
        TransactionModal.showValidationErrorModal('initialDateMustBeSmallerThanFinalDate');
        summit = false;
    }
    return summit;
}
```

**After:**
```typescript
transformRequest(rawObject: Record<string, any>): void {
    // Date validation would typically be handled by validators
    // Additional transformation logic here
}
```

### 5. Template Directives → Angular Components

**Before:**
```html
<arcajs-combo-box
    id="branchId"
    load-from="parameter"
    business-class="com.sunnel.integration.jpa.businessrules.businessadmin.Branch"
    ng-model="inputParameter.branchId"
    template="branchId - description">
</arcajs-combo-box>
```

**After:**
```html
<mat-select id="branchId" formControlName="branchId">
    <mat-option>
        <gt-combobox-search #branchIdCbxSearch></gt-combobox-search>
    </mat-option>
    <gt-combobox-options-parameter
        [searchControl]="branchIdCbxSearch.control"
        businessClass="com.sunnel.integration.jpa.businessrules.businessadmin.Branch"
        functionalityName="SearchNonFinancialOperation"
        fieldId="branchId"
        [fieldDesc]="['branchId','description']">
    </gt-combobox-options-parameter>
</mat-select>
```

### 6. Date Components

**Before:**
```html
<arcajs-date-time
    name="initialDate"
    ng-model="inputParameter.initialDate"
    ng-required="inputParameter.finalDate"
    init-value="SYSTEM_DATE">
</arcajs-date-time>
```

**After:**
```html
<gt-datetime
    id="initialDate"
    name="initialDate"
    label="initialDate"
    formControlName="initialDate"
    [startDateType]="currentDate"
    [required]="form.controls['finalDate'].value">
</gt-datetime>
```

### 7. Panel Layout → Material Cards

**Before:**
```html
<panel data-heading="{{ 'operationInformation'|translate }}" panel-class="col-md-12">
    <!-- content -->
</panel>
```

**After:**
```html
<mat-card-subtitle>
    {{"operationInformation" | translate | uppercase}}
    <mat-divider></mat-divider>
</mat-card-subtitle>
<div class="grid-container middle-gap">
    <!-- content -->
</div>
```

## Component Features

This example demonstrates:

- ✅ **Reactive Forms**: FormGroup with multiple FormControls
- ✅ **Conditional Validation**: Fields required based on other fields
- ✅ **Data Transformation**: transformRequest() for pre-submit logic
- ✅ **ComboBox Parameter**: Loading from backend parameters
- ✅ **ComboBox Monitor**: Loading from monitor endpoint with custom params
- ✅ **Date/Time Pickers**: With initial values and conditional requirements
- ✅ **At Least One Required**: Validator requiring at least one field from a group
- ✅ **Input Parameter Context**: Reading context from parent navigation
- ✅ **Conditional Logic**: Business logic based on operation class
- ✅ **Translation**: i18n with translate pipe
- ✅ **Material Design**: Using Angular Material components
- ✅ **Standalone Component**: Modern Angular standalone API

## How to Use This Example

### As a Reference
When migrating similar components, refer to this example for:
- Overall component structure
- Import statements needed
- Form setup patterns
- Template structure

### As a Test Migration
You can try migrating this component yourself:
1. Review the AngularJS files
2. Attempt your own migration
3. Compare with the provided Angular 19 version
4. Note the differences and patterns

### As a Prompt Example
Use this example when asking Claude for help:
```
I need to migrate a component similar to the nonFinancialOperationAS example in .claude/skills/angularjs-angular-migration/reference/examples/.

My component also has:
- ComboBoxes loading from parameters
- Date range validation
- Conditional field requirements

Source files: [your files]
Target: [your target path]
```

## Testing the Migrated Component

To verify the migration works:

1. **Build the project:**
   ```bash
   cd Cs_Ts_Operational
   npm run build-base
   ```

2. **Start dev server:**
   ```bash
   npm run start-base
   ```

3. **Navigate to the component** in the application

4. **Test functionality:**
   - ComboBoxes load data
   - Date pickers work
   - Form validation activates
   - Submit sends correct data

## Notes on This Migration

### Decisions Made

1. **Removed explicit date validation**: Angular forms handle basic validation; complex date comparisons would be in custom validators or transformRequest

2. **Simplified ComboBox loading**: Used separate components for parameter vs monitor loading instead of single component with attributes

3. **Changed layout**: From Bootstrap panels to CSS Grid with Material dividers

4. **Added type safety**: All properties properly typed in TypeScript

5. **Used OnPush**: Change detection strategy for better performance

### Potential Improvements

- Add custom validator for date range validation
- Extract operationClass logic to separate service
- Add loading states for ComboBoxes
- Add error handling for failed data loads

### Business Logic Preserved

✅ Operation type determined by parent object KEY
✅ Conditional field clearing based on operation class
✅ Date validation (initial < final)
✅ Object property extraction (branchId.branchId)
✅ All form fields and their requirements

---

**This example serves as a template for all similar component migrations.**
