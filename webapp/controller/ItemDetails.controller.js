
sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator"
], function (Controller, MessageToast, Filter, FilterOperator) {
  "use strict";

  return Controller.extend("purchase.controller.ItemDetails", {
    onInit: function () {
      const oRouter = this.getOwnerComponent().getRouter();
      oRouter.getRoute("itemdetails").attachMatched(this.onRouteMatched, this);
    },

    onRouteMatched(oEvent) {
      const sEbeln = oEvent.getParameter("arguments").Ebeln;

      if (!sEbeln) {
        MessageToast.show("No document number found in route.");
        return;
      }

      // Create filter
      const aFilters = [
        new Filter("Ebeln", FilterOperator.EQ, sEbeln) // Match your OData property name
      ];

      // Apply filter to table binding
      const oTable = this.getView().byId("customerinfo");
      const oBinding = oTable.getBinding("items"); // or "rows" for sap.ui.table.Table

      if (oBinding) {
        oBinding.filter(aFilters);
        MessageToast.show("Showing items for document: " + sEbeln);
      } else {
        console.error("Binding not found on itemsTable.");
      }

      // Update page title
      //this.getView().byId("itemsPage").setTitle("Purchase Items - " + sEbeln);
     
    },
    //  onRowSelect: function(oEvent) {
    //         // Get the pressed item
    //         const oItem = oEvent.getSource();
    //         if (!oItem) {
    //             sap.m.MessageToast.show("No vendor found.");
    //             return;
    //         }

    //         // Get binding context from the item
    //         const oCtx = oItem.getBindingContext("purchase");
    //         if (!oCtx) {
    //             sap.m.MessageToast.show("No binding context found.");
    //             return;
    //         }

    //         // Get PO number
    //         const sMfrnr = oCtx.getProperty("Mfrnr");

    //         // Navigate to ItemDetails with PO number
    //         this.getOwnerComponent().getRouter().navTo("vendordetails", { Mfrnr: sMfrnr });

    onRowSelect(oEvent) {
            // Get the binding context of the pressed item
            const oBindingContext = oEvent.getSource().getBindingContext("purchase");
            
            if (!oBindingContext) {
                MessageToast.show("No binding context found");
                return;
            }
            
            // Get Mfrnr (Receiver) which is the supplier account for this item
            const sLifnr = oBindingContext.getProperty("Mfrnr");
            console.log("Selected Item Data:", oBindingContext.getObject());
            console.log("Mfrnr (Supplier) value:", sLifnr);
            
            if (!sLifnr) {
                MessageToast.show("No supplier account found for this item");
                return;
            }
            
            MessageToast.show("Navigating to supplier: " + sLifnr);
            
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("vendordetails", {
                Lifnr: sLifnr
            });
        }
      
      
      
  });
});


    // onRouteMatched: function (oEvent) {
    //   const sEbeln = oEvent.getParameter("arguments").Ebeln;
    //   const oTable = this.byId("customerinfo");
    //   const oBinding = oTable.getBinding("items");                // binding to 'purchase' model as per XML
    //     let oModel = this.getOwnerComponent().getModel("purchase");
    // oModel.read("/PurchaseOrderItemSet", {
    //             success: (res)=>{
    //                 const oData = res.results
    //                 const filteredArray = oData.filter(items => items.Ebeln === sEbeln)
    //                 console.log(filteredArray)
    //                 const oModel2 = new sap.ui.model.json.JSONModel()
    //                 this.getView().setModel(oModel2, "filteredArray");
    //                 // console.log(oModel2);
    //                 const oTable = this.byId("customerinfo")
    //                 oTable.bindItems({
    //                     path: "filteredArray>/",
    //                     template: this.byId("itemsColumnListItems")
    //                 })
    //             },
    //             error:()=>{
    //                 alert("an error")
    //             }
    //         })

    // //   // Apply OData filter to only load items for the given PO
    // //   const aFilters = [ new Filter("Ebeln", FilterOperator.EQ, sEbeln) ];
    // //   oBinding.filter(aFilters);

   
    // }

 
