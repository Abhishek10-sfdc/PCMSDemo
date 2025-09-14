import { LightningElement, track, api, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import ACCOUNTNAME_FIELD from '@salesforce/schema/Account.Name';
import ANNUALREVENUE_FIELD from '@salesforce/schema/Account.AnnualRevenue';
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';

export default class AddAccountWithContacts extends LightningElement {

    @track accounts=[];
    @track contacts=[];

    isAddAccFormVisible=false;
    isUpdateAccFormVisible=false;
    isContactFormVisible=false;
    accUpdateTempId='';
    accNameExistingValue='';
    annualRevenueExistingValue='';
    industryExistingValue='';
    fields = [ACCOUNTNAME_FIELD, ANNUALREVENUE_FIELD, INDUSTRY_FIELD];

    showAddAccountFormHandler(){
        this.isAddAccFormVisible=!(this.isAddAccFormVisible);
    }

    showUpdateAccountFormHandler(){
        this.isUpdateAccFormVisible=!(this.isUpdateAccFormVisible);
        this.accUpdateTempId='';
        this.accNameExistingValue='';
        this.annualRevenueExistingValue='';
        this.industryExistingValue='';
    }

    showAddContactFormHandler(){
        this.isContactFormVisible=!(this.isContactFormVisible);
        this.accUpdateTempId='';
        this.contacts=[];
    }

    addAccountSubmitHandler(){
        let tempId=Date.now();
        const inputData= (id) => this.template.querySelector(`[data-id="${id}"]`)?.value
        
        this.accounts.push({
            "tempId": tempId,
            "Name": inputData("Name"),
            "AnnualRevenue": inputData("AnnualRevenue"),
            "Industry": inputData("Industry"), 
            "contacts":[]
        })
        
        this.isAddAccFormVisible=false;
    }

    editAccountHandler(event){
        this.accUpdateTempId=event.target.dataset.accId;
        this.isUpdateAccFormVisible=true;

        const accRow=this.accounts.find(acc=>acc.tempId==this.accUpdateTempId);
        this.accNameExistingValue=accRow.Name;
        this.annualRevenueExistingValue=accRow.AnnualRevenue;
        this.industryExistingValue=accRow.Industry;
    }

    updateAccountSubmitHandler(){

        const accRow=this.accounts.find(acc=>acc.tempId==this.accUpdateTempId);
        const inputData= (id) => this.template.querySelector(`[data-id="${id}"]`)?.value
        accRow.Name=inputData("Name");
        accRow.AnnualRevenue=inputData("AnnualRevenue");
        accRow.Industry=inputData("Industry");

        this.isUpdateAccFormVisible=false;
        this.accUpdateTempId='';
    }

    contactFormHandler(event){
        this.isContactFormVisible=true
        this.accUpdateTempId=event.target.dataset.accId;
        const accRow=this.accounts.find(acc=>acc.tempId==this.accUpdateTempId);
        this.contacts=accRow.contacts;
        this.contacts.push({
            conTempId: Date.now(),
            AccountId: this.accUpdateTempId
        })
    }

    addContactHandler(event){
         this.contacts.push({
            conTempId: Date.now(),
            AccountId: this.accUpdateTempId
        })
    }

    contactInputHandler(event){
        let contactTempId=event.target.dataset.tempId;
        let conRow=this.contacts.find(con=>con.conTempId==contactTempId);
        console.log('event.target.name',event.target.name);
        console.log('event.target.value',event.target.value);
        //if(conRow){
            conRow[event.target.name]=event.target.value;
        //}
        console.log('this.contacts',JSON.stringify(this.contacts));
    }

    contactSubmitHandler(){
        console.log('contactSubmitHandler');
        let allValid=this.checkContactData();
        console.log('allValid'+allValid);
        if(allValid){
            const accRow=this.accounts.find(acc=>acc.tempId==this.accUpdateTempId);
            accRow.contacts=this.contacts;
            this.isContactFormVisible=false;
            this.accUpdateTempId='';
            this.contacts=[];
        }
    }

    checkContactData(){
        let isValid=true;
        console.log('isValid'+isValid);
        const inputs=this.template.querySelectorAll(`lightning-input[data-key="${this.accUpdateTempId}"]`);
        console.log('inputs'+inputs);
        inputs.forEach(item=>{
            if(!item.checkValidity()){
                item.reportValidity();
                isValid=false;
            }
        })
        return isValid;
    }

    deleteContactHandler(event){
        let contactTempId=event.target.dataset.conTempId;
        this.contacts=this.contacts.filter(con=>con.conTempId!=contactTempId);
    }
}