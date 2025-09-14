import { LightningElement,wire,track,api } from 'lwc';
import GENDER_FIELD from '@salesforce/schema/Contact.GenderIdentity';
import CONTACT_OBJECT from '@salesforce/schema/Contact';
import { getObjectInfo,getPicklistValues } from 'lightning/uiObjectInfoApi';
import ShowToastEvent from 'lightning/platformShowToastEvent';
import saveContacts  from '@salesforce/apex/addMultipleContactsController.saveContacts';

export default class AddMultipleContacts extends LightningElement {

    @track contacts=[];
    @api recordId

    @wire(getObjectInfo,{objectApiName:CONTACT_OBJECT})
    contactObjectInfo

    @wire(getPicklistValues,{recordTypeId:'$contactObjectInfo.data.defaultRecordTypeId',fieldApiName:GENDER_FIELD})
    genderPicklistInfo

    get genderPicklistOptions(){
        return this.genderPicklistInfo?.data?.values;
    }

    addContactHandler(event){
        this.contacts.push({
            tempId: Date.now()
        })
    }

    deleteContactHandler(event){
        let conTempId=event.target.dataset.tempId;
        this.contacts=this.contacts.filter(con=>con.tempId!=conTempId);
    }

    inputHandler(event){
        let conTempId=event.target.dataset.tempId;
        let contactRow=this.contacts.find(con=>con.tempId==conTempId);
        contactRow[event.target.name]=event.target.value;
    }

    async saveHandler(event){
        const allValid=this.checkValidation();
        if(allValid){
            this.contacts.forEach(item=>item.AccountId=this.recordId);
            let response= await saveContacts({conList: this.contacts})
            console.log('++++++++++++++++++++++++++++++++++++++++++++',response);
            if(response){
                this.showToastMessage('Success','Contacts saved successfully','success');
            }
            else{
                this.showToastMessage('Error',response.errorMessage,'error');
            }

        }
        else{
            this.showToastMessage('Error','Please check the below issues','error');
        }

    }

    checkValidation(){
        let isValid=true;
        let inputs=this.template.querySelectorAll('lightning-input','lightning-combobox')

        inputs.forEach(item=>{
            if(!item.checkValidity()){
                item.reportValidity();
                isValid=false;
            }
        })
        return isValid;
    }

    showToastMessage(title, message, variant) {
        const evt = new ShowToastEvent({
            title: title,
            message: message,
            variant: variant // 'success', 'error', 'warning', 'info'
        });
        this.dispatchEvent(evt);
    }

}