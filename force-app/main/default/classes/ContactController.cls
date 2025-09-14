public with sharing class ContactController {
    
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContacts(){
        try {
            return [SELECT Id,Name,Phone,Email,Image__c,Rank__c,AccountId,Account.Name FROM Contact WHERE AccountId!=null];
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    } 

    @AuraEnabled(cacheable=true)
    public static List<Contact> getAccContacts(Id accKeyId){
        try{
            return [SELECT Id,FirstName,LastName,Title,Email,Phone FROM Contact WHERE AccountId=:accKeyId];
        }catch(exception ex){
            throw new AuraHandledException(ex.getMessage());
        }
    }
}