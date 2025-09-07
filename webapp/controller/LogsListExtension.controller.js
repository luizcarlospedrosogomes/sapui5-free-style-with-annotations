sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function(Controller) {
    "use strict";
    return Controller.extend("my.hybrid.controller.LogsListExtension", {
        onAdvancedPress: function(oEvent) {
            // navegação customizada
            const oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("LogsObjectPage", {
                key: "123456" // exemplo
            });
        }
    });
});
