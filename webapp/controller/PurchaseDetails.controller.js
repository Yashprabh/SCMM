
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function(Controller, MessageToast) {
    "use strict";

    return Controller.extend("purchase.controller.PurchaseDetails", {

        onRowSelect: function(oEvent) {

            
            // Get the pressed item
            const oItem = oEvent.getSource();
            if (!oItem) {
                sap.m.MessageToast.show("No item found.");
                return;
            }

            // Get binding context from the item
            const oCtx = oItem.getBindingContext("purchase");
            if (!oCtx) {
                sap.m.MessageToast.show("No binding context found.");
                return;
            }

            // Get PO number
            const sEbeln = oCtx.getProperty("Ebeln");

            // Navigate to ItemDetails with PO number
            this.getOwnerComponent().getRouter().navTo("itemdetails", { Ebeln: sEbeln });
        },
     async onCreatePoh() {
			this._createDialog ??= await this.loadFragment({
				name: "purchase.view.Fragments.CreatePoh",
                controller: this
			});
            if(this._createDialog)
			this._createDialog.open();
		},
        onSubmitpoh(){
            let newData = {};
            newData.Ebeln = this.byId('idEbeln1').getValue();
            newData.Bukrs = this.byId('idBukrs1').getValue();
            newData.Bstyp = this.byId('idBstyp1').getValue();
            newData.Bsart = this.byId('idBsart1').getValue();  
            newData.Lifnr = this.byId('idLifnr1').getValue();
            newData.Ekgrp = this.byId('idEkgrp1').getValue();
            newData.Kdatb = new Date(this.byId('idKdatb1').getValue());
            newData.Kdate = new Date(this.byId('idKdate1').getValue());
            let odataModel = this.getOwnerComponent().getModel('purchase');

            odataModel.create("/PurchaseOrderHeaderSet", newData, {

                success:()=>{alert('Success');
                    this.CreateDialog.close();
                    this.clearForm();
                },
                error:()=>{alert('Error');}
            })
        },
          
        onCloseDialogpoh(){
            this._createDialog.close();
        },
        onDelete(){
            let otable = this.byId("purchaseTable");
            let aselectItem = otable.getSelectedItems();
            let oModel = this.getOwnerComponent().getModel('purchase');
            if (aselectItem.length === 0) {
                MessageToast.show("No items selected for deletion.");
                return;
            }
            oModel.setUseBatch(false); 

            aselectItem.forEach(function(oItem) {
                let odatadel = oItem.getBindingContext("purchase").getPath();
            oModel.remove(odatadel,{
                success:()=>
                    sap.m.MessageToast.show("Deleted"),
                error:()=>
                    sap.m.MessageToast.show("Delete Failed")
            });
        })
},
async onUpdate(){
            let otable = this.byId("purchaseTable");
            let aselectItem = otable.getSelectedItems();

            if (aselectItem.length !==1) {
                MessageToast.show("Select Any one Record for Update");
                return;
            }
            let Context =  aselectItem[0].getBindingContext("purchase");
           let data = Context.getObject();
            this.UpdateDialog ??= await this.loadFragment({
				name: "purchase.view.Fragments.UpdatePoH"
			});
            this.byId("upEbeln").setValue(data.Ebeln);
            this.byId("upBukrs").setValue(data.Bukrs);
            this.byId("upBstyp").setValue(data.Bstyp);
            this.byId("upBsart").setValue(data.Bsart);  
            this.byId("upLifnr").setValue(data.Lifnr);
            this.byId("upEkgrp").setValue(data.Ekgrp);
            this.byId("upKdatb").setValue(data.Kdatb);
            this.byId("upKdate").setValue(data.Kdate);

            this.UpdateDialog.open();
        },
        onUpClose(){
            this.UpdateDialog.close();
        },
        onUpSubmit(){
             let exData = {};
            exData.Ebeln = this.byId('upEbeln').getValue();
            exData.Bukrs = this.byId('upBukrs').getValue();
            exData.Bstyp = this.byId('upBstyp').getValue();
            exData.Bsart = this.byId('upBsart').getValue();  
            exData.Lifnr = this.byId('upLifnr').getValue();
            exData.Ekgrp = this.byId('upEkgrp').getValue();
            exData.Kdatb = new Date(this.byId('upKdatb').getValue());
            exData.Kdate = new Date(this.byId('upKdate').getValue());
            let odataModel = this.getOwnerComponent().getModel('purchase');
            odataModel.setUseBatch(false);
            let idpath = "/PurchaseOrderHeaderSet('" + exData.Ebeln + "')";
            odataModel.update(idpath, exData, {

                success:()=>{alert('Success');
                    odataModel.refresh(true);
                    this.UpdateDialog.close();
                    this.clearForm(); 
                },
                error:()=>{alert('Error');}
            })
        },
    });
});
