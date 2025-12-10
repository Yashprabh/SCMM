sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator"
  
], function(Controller , MessageToast, Filter,FilterOperator) {
    "use strict";

    return Controller.extend("purchase.controller.VendorDetails", {
        onInit() {
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("vendordetails").attachMatched(this.onRouteMatched, this);
        },
        
        onRouteMatched(oEvent) {
            // Get the vendor account from the URL parameters
            const sLifnr = oEvent.getParameter("arguments").Lifnr;
            const sSupplierPath = `/SupplierSet('${sLifnr}')`;
            let oModel = this.getOwnerComponent().getModel("purchase");
            var that = this;
            oModel.read(sSupplierPath,{
                success: (oData)=>{
                    that.getView().setModel(new sap.ui.model.json.JSONModel(oData), "myVendorModel");
                    alert('Welcome');
                },
                error:(oError)=>{
                    alert('No Data Found');
                }
            })
           
            
            // Create filter to show only suppliers for this vendor
            // const aFilters = [
            //     new Filter("Lifnr", FilterOperator.EQ, sLifnr)
            // ];
                
            // Apply filter to the supplier data
            // this.getView().bindElement(sSupplierPath);
            
            // MessageToast.show("Showing supplier details for: " + sLifnr);
            
            // Update page title
            //this.getView().byId("suppliersPage").setTitle("Supplier Details - " + sLifnr);
        },
    });
});


