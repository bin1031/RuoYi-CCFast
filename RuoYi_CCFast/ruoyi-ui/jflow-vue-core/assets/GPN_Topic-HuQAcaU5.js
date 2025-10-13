var P=Object.defineProperty;var T=(s,r,t)=>r in s?P(s,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[r]=t;var u=(s,r,t)=>T(s,typeof r!="symbol"?r+"":r,t);var c=(s,r,t)=>new Promise((a,o)=>{var p=e=>{try{n(t.next(e))}catch(i){o(i)}},d=e=>{try{n(t.throw(e))}catch(i){o(i)}},n=e=>e.done?a(e.value):Promise.resolve(e.value).then(p,d);n((t=t.apply(s,r)).next())});import{Info as f}from"./Info-C8LERoQd.js";import{P as m,H as h,G,i as _}from"./entry/index-LSLZDryC-1760315960165.js";import"./InfoType-DRynCX5J.js";import"./vue-DTi-L95t.js";import"./antd-Dt_EHnxm.js";class A extends m{constructor(){super("GPN_Topic");u(this,"Desc1",`
  #### 帮助
  - 专题是指生成一类的文章的统称, 首先通过专题生成标题列表.
  - 比如: 对工作流宣传的专题,

  #### Demo1:
  我想编写一批驰骋BPM，工作流引擎方面的软文，该软件的特点请搜集网络知识，要求标题具有一定的吸引人阅读。

  我想做关于驰骋低代码方面的软文，请你给我一些软文标题，要求能够吸引人去点击阅读，充满技术特征。

  #### Demo2:
  我想编写一批驰骋BPM，工作流引擎方面的软文，该软件的特点请搜集网络知识，要求标题具有一定的吸引人阅读。

    `);this.PageTitle="新建专题",this.ForEntityClassID="TS.CCOA.CCInfo.Topic"}Init(){this.AddGroup("A","输入专题"),this.Table("Topic","确认文章标题内容",this.HelpTodo,!0,this.GenerDtls)}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}GenerDtls(){return c(this,null,function*(){const t=new h("BP.WF.HttpHandler.WF_Admin_AI"),a=this.RequestVal("tb1","Topic");t.AddPara("Words",a);const o=yield t.DoMethodReturnString("Info_GenerInfos");return o.includes("err@")==!0?(alert(o),null):JSON.stringify(o)})}Save_TextBox_X(t,a,o,p,d){return c(this,null,function*(){if(t=="Topic"){const n=p.split(",");for(let e=0;e<n.length;e++){const i=n[e],l=new f;l.Name=i,l.TopicNo=this.RefPKVal,yield l.Insert()}return new G(_.Message,"插入成功.")}})}}export{A as GPN_Topic};
