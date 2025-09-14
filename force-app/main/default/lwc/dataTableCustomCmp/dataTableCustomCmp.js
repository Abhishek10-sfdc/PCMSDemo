import { LightningElement,wire } from 'lwc';
import getContacts from '@salesforce/apex/ContactController.getContacts';

const columns = [
    { label: 'Name', type:'customName', typeAttributes:{
        Name:{fieldName:'Name'}
    }},
    { label: 'Account Name', fieldName: 'accLink',type: 'url', 
        typeAttributes:{
        label: {fieldName:'accName'},
        target: '_blank'
        } 
    },
    { label: 'Phone', fieldName: 'Phone', type: 'phone' },
    { label: 'Email', fieldName: 'Email', type: 'email' },
    { label: 'Rank', fieldName: 'Rank__c', type: 'customRank' ,typeAttributes:{
        RankIcon:{fieldName:'rankIcon'}
    }},
    { label: 'Image', type: 'customPicture',typeAttributes:{
        Image:{fieldName:'Image__c'}
    },
    cellAttributes:{
        alignment: "center"
    } }
];

export default class DataTableCustomCmp extends LightningElement {

    contacts=[];
        columns=columns;
    
        @wire(getContacts)
        contactsData({data,error}){
            if(data){
                this.contacts=data;
                this.contacts=data.map(item=>{
                    let accName=item.Account.Name;
                    let accLink='/'+item.AccountId;
                    let cssClass='slds-text-color_success';
                    let rankIcon= item.Rank__c<=3 ? 'custom:custom11':'';
                    return {...item,accName,accLink,cssClass,rankIcon}
                })
            }
            else{
                console.error(error);
            }
    }
}