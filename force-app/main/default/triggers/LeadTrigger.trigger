trigger LeadTrigger on Lead (before insert,after insert,before update,after update) {

    if(trigger.IsBefore && trigger.IsInsert){
        for(Lead leadRec:Trigger.new){
            System.debug('Lead Formaula Before Insert-'+leadRec.Lead_Source_Rating__c);
        }
    }
    
    if(trigger.IsAfter && trigger.IsInsert){
        for(Lead leadRec:Trigger.new){
            System.debug('Lead Formaula After Insert-'+leadRec.Lead_Source_Rating__c);
        }
    }
    
    if(trigger.IsBefore && trigger.IsUpdate){
        for(Lead leadRec:Trigger.new){
            System.debug('Lead Formaula Before Update-'+leadRec.Lead_Source_Rating__c);
        }
    }
    
    if(trigger.IsAfter && trigger.IsUpdate){
        for(Lead leadRec:Trigger.new){
            System.debug('Lead Formaula After Update-'+leadRec.Lead_Source_Rating__c);
        }
    }
}