(function () {

	'use strict';

	angular
		.module('arcajs.sunnel.frontend')
		.controller('nonFinancialOperationASCtrl', nonFinancialOperationASCtrl);

	nonFinancialOperationASCtrl.$inject = ['$scope', '$log', 'TransactionModal', '$state'];
	function nonFinancialOperationASCtrl($scope, $log, TransactionModal, $state) {

		/* jshint validthis: true */
		var vm = this;
		var summit = false;

		var opType;
		$scope.object = $state.params.targetObject;

		var parentObjet = $scope.object.KEY;

		if (!angular.isUndefined(parentObjet)) {
			if( parentObjet == "SearchCardOutParameter") {
				opType = "T";
			}
			if( parentObjet == "SearchPersonCustomerOutParameter") {
				opType = "C";
			}
			if( parentObjet == "SearchAccountOutParameter") {
				opType = "L";
			}
			if( parentObjet == "SearchCreditAccountOutParameter") {
				opType = "L";
			}
			if( parentObjet == "SearchLoyaltyAccountOutParameter") {
				opType = "L";
			}
			if( parentObjet == "SearchDebitAccountOutParameter") {
				opType = "L";
			}
			
		}


		$scope.parametersMonitor = {
			"operationClass": opType
		};

		$scope.isSubmitForm = function () {

			if (!angular.isUndefinedOrNull(this.inputParameter.initialDate) &&
				!angular.isUndefinedOrNull(this.inputParameter.finalDate) &&
				this.inputParameter.initialDate.isAfter(this.inputParameter.finalDate)) {
				TransactionModal.showValidationErrorModal('initialDateMustBeSmallerThanFinalDate');
				summit = false;
			} else {
				if (!angular.isUndefined(this.inputParameter.branchId)) {
					this.inputParameter.branchId = this.inputParameter.branchId.branchId;
				}
				if (!angular.isUndefined(this.inputParameter.operationTypeId)) {
					this.inputParameter.operationTypeId = this.inputParameter.operationTypeId.operationTypeId;
				}
				if (!angular.isUndefined(this.inputParameter.operationClass)) {
					if (this.inputParameter.operationClass === "'CUSTOMEROPERATION'") {
						this.inputParameter.card = null;
						this.inputParameter.accountId = null;
						this.inputParameter.creditLineId = null;
					} else if (this.inputParameter.operationClass === "'INACTIVECARDOPERATION'") {
						this.inputParameter.customerId = null;
						this.inputParameter.accountId = null;
						this.inputParameter.creditLineId = null;
					} else if (this.inputParameter.operationClass === "'CARDOPERATION'") {
						this.inputParameter.customerId = null;
						this.inputParameter.accountId = null;
						this.inputParameter.creditLineId = null;
					} else if (this.inputParameter.operationClass === "'ACCOUNTOPERATION'") {
						this.inputParameter.customerId = null;
					} else if (this.inputParameter.operationClass === "'DEBITACCOUNTOPERATION'") {
						this.inputParameter.customerId = null;
					}
				}

				summit = true;
			}
			return summit;
		}

	}

})();