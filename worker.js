// Cloudflare Worker: المفتاح محفوظ في متغير سري باسم GEMINI_KEY
const ORIGIN='https://hmimi25.github.io';
const PROMPT='انسخ جدول النقاط المكتوب بخط اليد في الصورة حرفيا دون أي تصحيح أو حساب أو ترتيب. حافظ على ترتيب الأعمدة من اليمين إلى اليسار وعلى الأسطر والفواصل العشرية كما هي. الخانة الفارغة "" وغير المقروءة "؟" ولا تخمّن. أجب بـ JSON فقط: {"headers":[],"rows":[[]]}';
export default{async fetch(req,env){
 const h={'Access-Control-Allow-Origin':ORIGIN,'Content-Type':'application/json'};
 const fail=(s,m)=>new Response(JSON.stringify({error:{message:m}}),{status:s,headers:h});
 if(req.method!=='POST'||req.headers.get('Origin')!==ORIGIN)return fail(403,'غير مسموح');
 const data=await req.text();
 if(data.length>6e6)return fail(413,'الصورة كبيرة جدا');
 const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent',{method:'POST',
  headers:{'Content-Type':'application/json','x-goog-api-key':env.GEMINI_KEY},
  body:JSON.stringify({contents:[{parts:[{text:PROMPT},{inline_data:{mime_type:'image/jpeg',data}}]}],generationConfig:{responseMimeType:'application/json'}})});
 return new Response(r.body,{status:r.status,headers:h});
}};
