// Personal Google Apps Script. Enable Calendar API v3 and set explicit scopes as in Setup.
function doPost(e){
 const reply=x=>ContentService.createTextOutput(JSON.stringify(x)).setMimeType(ContentService.MimeType.JSON);
 try{
 const p=PropertiesService.getScriptProperties(), secret=p.getProperty('KEY');
 if(!secret||!/^[a-f0-9]{64}$/.test(secret)||e.postData.length>512)throw 0;
 const q=JSON.parse(e.postData.contents);
 if(typeof q.key!=='string'||q.key.length!==64)throw 0;
 let diff=0;for(let i=0;i<64;i++)diff|=secret.charCodeAt(i)^q.key.charCodeAt(i);
 if(diff||!/^\d{4}-\d\d-\d\d$/.test(q.day))throw 0;
 const start=Date.parse(q.day+'T00:00:00+09:00');
 if(!(Math.abs(start-Date.now())<100*86400000))throw 0;
 const range={timeMin:new Date(start).toISOString(),timeMax:new Date(start+14*86400000).toISOString()};
 const opts={...range,singleEvents:true,maxResults:2500,fields:'nextPageToken,items(summary,start,end,status)'};
 let events=[];
 do{
 const res=Calendar.Events.list('primary',opts);
 for(const a of res.items||[])if(a.status!=='cancelled'&&a.start&&a.end)events.push([a.start.dateTime||a.start.date,a.end.dateTime||a.end.date,a.summary||'Untitled']);
 opts.pageToken=res.nextPageToken;
 }while(opts.pageToken);
 const id=p.getProperty('WORK');let work='off';
 if(id)try{
 const c=Calendar.Freebusy.query({...range,items:[{id}]}).calendars[id];
 if(!c||c.errors?.length||!c.busy)throw 0;
 for(const b of c.busy)events.push([b.start,b.end,'Busy',1]);
 work='on';
 }catch(_){work='unavailable'}
 return reply({events,work});
 }catch(_){return reply({error:true})}
}