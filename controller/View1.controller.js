sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/m/StandardListItem",
    "sap/m/MessageToast"
], function (Controller, Fragment, StandardListItem, MessageToast) {
    "use strict";

    return Controller.extend("naruto.client.controller.View1", {

        onInit: function () { },

        onOpenDialog: function () {
            const oView = this.getView();

            if (!this._oDialog) {
                Fragment.load({
                    id: oView.getId(),
                    name: "naruto.client.fragments.AddParts",
                    controller: this
                }).then(dialog => {
                    this._oDialog = dialog;
                    oView.addDependent(dialog);
                    dialog.open();
                });
            } else {
                this._oDialog.open();
            }
        },


        onValueHelpName: function () {
            this._openValueHelp("Name");
        },

        onValueHelpRating: function () {
            this._openValueHelp("Rating");
        },

        _openValueHelp: function (sField) {
            const oView = this.getView();
            this._currentField = sField;

            if (!this._valueHelpDialog) {
                Fragment.load({
                    name: "naruto.client.fragments.AddPartsValueHelp",
                    controller: this
                }).then(oDialog => {
                    this._valueHelpDialog = oDialog;
                    oView.addDependent(oDialog);
                    this._bindValueHelp(sField);
                });
            } else {
                this._bindValueHelp(sField);
            }
        },

        _bindValueHelp: function (sField) {
            this._valueHelpDialog.setTitle("Select " + sField);

            this._valueHelpDialog.bindAggregation("items", {
                path: "/Products",
                template: new StandardListItem({
                    title: "{" + sField + "}"
                }),
                events: {
                    dataReceived: () => {
                        this._valueHelpDialog.open();
                    }
                }
            });
        },

        onValueSelected: function (oEvent) {
            var sValue = oEvent.getParameter("selectedItem").getTitle();

            if (this._currentField === "Name") {
                this.byId("NameInput").setValue(sValue);
            } else if (this._currentField === "Rating") {
                this.byId("RatingInput").setValue(sValue);
            }

            this._valueHelpDialog.close();
        },

        onValueHelpCancel: function () {
            this._valueHelpDialog.close();
        },


        onOkPress: function () {
            const oModel = this.getView().getModel();
            const aData = oModel.getProperty("/Products");

            const sName = this.byId("NameInput").getValue();
            const sRating = this.byId("RatingInput").getValue();

            if (!sName || !sRating) {
                MessageToast.show("Please fill both fields!");
                return;
            }

            aData.push({
                Name: sName,
                Rating: sRating
            });

            oModel.setProperty("/Products", aData);

            MessageToast.show("Product Added!");

            this.byId("NameInput").setValue("");
            this.byId("RatingInput").setValue("");

            this._oDialog.close();
        },

//     onOkPress: function () {
//     const oModel = this.getView().getModel();
//     const sName = this.byId("NameInput").getValue();
//     const sRating = this.byId("RatingInput").getValue();

//     if (!sName || !sRating) {
//         MessageToast.show("Please fill both fields!");
//         return;
//     }

//     oModel.create("/Products", {
//         Name: sName,
//         Rating: sRating
//     }, {
//         success: () => {
//             MessageToast.show("Product Added!");
//             this.byId("NameInput").setValue("");
//             this.byId("RatingInput").setValue("");
//             this._oDialog.close();
//         },
//         error: () => {
//             MessageToast.show("Failed to add!");
//         }
//     });
// },

        onCancelPress: function () {
            this._oDialog.close();
        }

    });
});
