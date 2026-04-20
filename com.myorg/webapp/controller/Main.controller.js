sap.ui.define(["./BaseController", "sap/m/MessageBox"], function (BaseController, MessageBox) {
	"use strict";

	return BaseController.extend("com.myorg.controller.Main", {
		sayHello: function () {
			MessageBox.show("Hola como estan, nos vamos de fiesta!!");
		}
	});
});
