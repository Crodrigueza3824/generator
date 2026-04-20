sap.ui.define(function () {
	"use strict";

	return {
		name: "QUnit test suite for the UI5 Application: com.myorg",
		defaults: {
			page: "ui5://test-resources/com/myorg/Test.qunit.html?testsuite={suite}&test={name}",
			qunit: {
				version: 2
			},
			sinon: {
				version: 1
			},
			ui5: {
				language: "EN",
				theme: "sap_horizon"
			},
			coverage: {
				only: "com/myorg/",
				never: "test-resources/com/myorg/"
			},
			loader: {
				paths: {
					"com/myorg": "../"
				}
			}
		},
		tests: {
			"unit/unitTests": {
				title: "Unit tests for com.myorg"
			},
			"integration/opaTests": {
				title: "Integration tests for com.myorg"
			}
		}
	};
});
