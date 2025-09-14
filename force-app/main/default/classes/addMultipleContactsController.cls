public with sharing class addMultipleContactsController {
    

    @AuraEnabled
    public static contactResposnseWrapper saveContacts(List<Contact> conList){
        contactResposnseWrapper conRespWrapper=new contactResposnseWrapper();
        try {
            insert conList;
            conRespWrapper.isSuccess=true;
        } catch (Exception e) {
            //throw new AuraHandledException(e.getMessage());
            conRespWrapper.isSuccess=false;
            conRespWrapper.errorMessage=e.getMessage();
        }
        return conRespWrapper;
    }

    public class contactResposnseWrapper{
        @AuraEnabled
        public boolean isSuccess{get;set;}
        @AuraEnabled
        public string errorMessage{get;set;}
    }
}