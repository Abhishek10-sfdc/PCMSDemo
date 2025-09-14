import { LightningElement, wire, api } from 'lwc';
import getAccContacts from '@salesforce/apex/ContactController.getAccContacts';
import { updateRecord } from 'lightning/uiRecordApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';
const columns = [
    { label: 'First Name', fieldName: 'FirstName',editable: true },
    { label: 'Last Name', fieldName: 'LastName',editable: true },
    { label: 'Title', fieldName: 'Title', type: 'url' },
    { label: 'Phone', fieldName: 'Phone', type: 'phone' },
    { label: 'Email', fieldName: 'Email', type: 'email',editable: true }
];

export default class EditableDataTableCmp extends LightningElement {

    @api recordId;
    columns=columns;
    contactData=[];
    contactRefresh;
    draftValues;

    @wire(getAccContacts,{accKeyId:"$recordId"})
    contactOutput(result){
        this.contactRefresh=result;
        if(result.data){
            this.contactData=result.data;  
        }else{
            console.error(result.error);
        }
    }

    async saveHandler(event){
        const int=10;
        int=99;
        let draftValuesData=event.detail.draftValues;

        let fieldsArray= draftValuesData.map(item=>{
            let fieldInput={...item}
            return {fields: fieldInput}
        })

     
        this.draftValues=[];
        let updateOutput= fieldsArray.map(item=>  updateRecord(item));
    
        await Promise.all(updateOutput);

        const evt = new ShowToastEvent({
            title: 'Success',
            message:'Contacts Update Successfully!',
            vairant:'success'
        });
        this.dispatchEvent(evt);
        
        await refreshApex(this.contactRefresh);
    }

}