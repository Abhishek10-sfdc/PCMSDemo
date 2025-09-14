public class ApexReqRestCallout {
    
    public static void getReqresUserList(){
        
        HTTP httpObj=new HTTP();
        HTTPRequest reqObj=new HTTPRequest();
        
        reqObj.setEndpoint(label.ReqresEndpoint+'api/users?');
        reqObj.setMethod('GET');
        reqObj.setHeader('Content-Type','application/json');
        reqObj.setHeader('x-api-key','reqres-free-v1');
        
        HTTPResponse respObj=new HTTPResponse();
        respObj=httpObj.send(reqObj);
        if(respObj.getStatusCode()==200){
            responseJSON jsonResp=(responseJSON) JSON.deserialize(respObj.getBody(),responseJSON.class);
            
            if(jsonResp?.data?.size()>0){
                List<dataItem> dataList=new List<dataItem>();
                dataList=jsonResp.data;
                for(dataItem dataRec:dataList){
                    System.debug('dataRec::::'+dataRec);
                }
            }
        }else{
            
        }
    }
    
    public class responseJSON{
	public Integer page;	//1
	public Integer per_page;	//6
	public Integer total;	//12
	public Integer total_pages;	//2
	public List<dataItem> data;
	public supportItem support;
    }
    
	public class dataItem {
		public Integer id;	//1
		public String email;	//george.bluth@reqres.in
		public String first_name;	//George
		public String last_name;	//Bluth
		public String avatar;	//https://reqres.in/img/faces/1-image.jpg
	}
    
	public class supportItem {
		public String url;	//https://contentcaddy.io?utm_source=reqres&utm_medium=json&utm_campaign=referral
		public String text;	//Tired of writing endless social media content? Let Content Caddy generate it for you.
	}
}