import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, OnInit } from "@angular/core";
import {
    FormControl,
    FormGroup,
    ReactiveFormsModule,
    Validators,
} from "@angular/forms";
import { MatInputModule } from "@angular/material/input";
import {
    GtFormConfig,
    GtFormInputParameter,
    GtFormModule,
    GtIFormBeforeRequest,
} from "@arca/greentech/components/form";
import { GtTextInputModule } from "@arca/greentech/components/textinput";
import { I18nModule } from "@arca/greentech/i18n";
import { GtBaseSharedComponent } from "@arca/greentech/components/operational/shared";
import { UtilitiesModule } from "@arca/greentech/utilities";
import {
    GtDateTimeModule,
    STARTDATE_TYPE,
} from "@arca/greentech/components/datetime";
import { MatDividerModule } from "@angular/material/divider";
import { MatCardSubtitle } from "@angular/material/card";
import { GtFormFieldModule } from "@arca/greentech/components/formfield";
import { GtComboBoxModule } from "@arca/greentech/components/combobox";
import { MatSelectModule } from "@angular/material/select";
import { GtAtLeastOneRequiredComponent } from "@arca/greentech/components/form-validators";

@Component({
    templateUrl: "./nonFinancialOperationAS.html",
    styleUrls: ["../../customer.component.scss"],
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatDividerModule,
        MatCardSubtitle,
        MatSelectModule,
        I18nModule,
        GtFormModule,
        MatInputModule,
        GtTextInputModule,
        UtilitiesModule,
        GtDateTimeModule,
        GtComboBoxModule,
        GtFormFieldModule,
        GtAtLeastOneRequiredComponent,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NonFinancialOperationAS
    extends GtBaseSharedComponent
    implements OnInit, GtIFormBeforeRequest
{
    config!: GtFormConfig;
    form!: FormGroup;
    inputParameter?: GtFormInputParameter;

    operationTypeInput: Record<string, any> = {};
    currentDate: STARTDATE_TYPE = STARTDATE_TYPE.CURRENT_DATE;

    private operationClass: string | undefined = undefined;

    override ngOnInit() {
        this.createForm();
        this.loadInputParameter();
        this.loadOperationType();
    }

    private loadInputParameter(): void {
        this.operationClass = this.inputParameter?.params["operationClass"];
    }

    private loadOperationType(): void {
        let opType;
        if (this.operationClass) {
            if (this.operationClass === "'CUSTOMEROPERATION'") {
                opType = "'CUSTOMER'";
            } else if (this.operationClass === "'INACTIVECARDOPERATION'") {
                opType = "'CARD'";
            } else if (this.operationClass === "'CARDOPERATION'") {
                opType = "'CARD'";
            } else if (this.operationClass === "'ACCOUNTOPERATION'") {
                opType = "'ACCOUNT'";
            } else if (this.operationClass === "'DEBITACCOUNTOPERATION'") {
                opType = "'ACCOUNT'";
            } else if (this.operationClass === "'CONTRACTOPERATION'") {
                opType = "'CUSTOMERCONTRACT'";
            }
        }

        this.operationTypeInput = {
            operationClass: opType,
        };
    }

    private createForm(): void {
        if (!this.form) {
            this.form = new FormGroup({});
        }
        this.form.setControl(
            "branchId",
            new FormControl(undefined, [Validators.required]),
        );
        this.form.setControl(
            "initialDate",
            new FormControl(undefined, [Validators.required]),
        );
        this.form.setControl(
            "finalDate",
            new FormControl(undefined, [Validators.required]),
        );
    }

    transformRequest(rawObject: Record<string, any>): void {
        if (this.operationClass) {
            if (this.operationClass === "CUSTOMEROPERATION") {
                rawObject["card"] = null;
                rawObject["accountId"] = null;
                rawObject["creditLineId"] = null;
            } else if (this.operationClass === "INACTIVECARDOPERATION") {
                rawObject["customerId"] = null;
                rawObject["accountId"] = null;
                rawObject["creditLineId"] = null;
            } else if (this.operationClass === "CARDOPERATION") {
                rawObject["customerId"] = null;
                rawObject["accountId"] = null;
                rawObject["creditLineId"] = null;
            } else if (this.operationClass === "ACCOUNTOPERATION") {
                rawObject["customerId"] = null;
            } else if (this.operationClass === "DEBITACCOUNTOPERATION") {
                rawObject["customerId"] = null;
            }
        }
    }
}
