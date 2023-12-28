var u=Object.defineProperty;var A=(n,i,e)=>i in n?u(n,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[i]=e;var r=(n,i,e)=>(A(n,typeof i!="symbol"?i+"":i,e),e);var I=(n,i,e)=>new Promise((l,a)=>{var c=o=>{try{s(e.next(o))}catch(t){a(t)}},p=o=>{try{s(e.throw(o))}catch(t){a(t)}},s=o=>o.done?l(o.value):Promise.resolve(o.value).then(c,p);s((e=e.apply(n,i)).next())});import{MapAttr as N}from"./MapAttr-b9cf931d.js";import{fc as D,eZ as h,ad as m}from"./index-68beeb37.js";import"./Events-141c34ea.js";class G extends D{constructor(){super("GPN_Component");r(this,"FieldAth",`
  #### 帮助
  - 字段附件; 
  #### 数据存储.
    `);r(this,"NewIntEnum",`
  #### 帮助
  - 填写格式1: 团员,党员,群众
  - 系统解析为: 0是团员， 1是党员，2是群众.
  - 填写格式2: @0=团员@1=党员@2=群众
  - 系统解析为: 10是团员， 20是党员，30是群众，这样就可以自己定义枚举值.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
    `);r(this,"Docs1",`
  #### 帮助 
   - 该表单是固定格式的表单,可以展现4列6列展现.
   - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手.
   - 缺点:展示样式固定.
  `);r(this,"Docs2",`

  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
    
  `);this.PageTitle="新建组件"}Init(){this.AddGroup("B","通用组件"),this.TextBox2_NameNo("id_card_upload","身份证",this.FieldAth,"Card","组件ID","组件名称","身份证1"),this.AddIcon("icon-user","id_card_upload"),this.TextBox3_NameNoNote("img","图片",this.FieldAth,"Img","组件ID","图片名称","图片URL","通用图片"),this.AddIcon("icon-picture","img"),this.TextBox2_NameNo("button","按钮",this.FieldAth,"Btn","组件ID","组件名称","按钮1"),this.AddIcon("icon-drop","button"),this.TextBox2_NameNo("link","超链接",this.FieldAth,"Link","字段ID","连接标签","我的连接"),this.AddIcon("icon-link","img"),this.TextBox2_NameNo("map","地图",this.FieldAth,"Map","字段ID","名称","我的地图"),this.AddIcon("icon-map","map"),this.TextBox2_NameNo("iframe","框架",this.FieldAth,"Iframe","字段ID","名称","我的框架"),this.AddIcon("icon-loop","iframe"),this.TextBox2_NameNo("locate","定位",this.FieldAth,"Locate","字段ID","名称","定位组件"),this.AddIcon("icon-location-pin","locate"),this.TextBox2_NameNo("html","大块说明",this.FieldAth,"HTML","字段ID","名称","大块说明"),this.AddIcon("icon-doc","html"),this.TextBox2_NameNo("rate","评分",this.FieldAth,"Score","字段ID","名称","评分"),this.AddIcon("icon-like","rate"),this.AddGroup("C","流程组件"),this.TextBox2_NameNo("signCheck","签批组件",this.FieldAth,"WorkCheck","字段ID","名称","签批组件"),this.TextBox2_NameNo("Progress","流程进度图",this.HelpUn,"Progress","字段ID","名称","流程进度图"),this.TextBox1_Name("GovDoc","公文组件",this.HelpUn,"GovDoc","公文正文"),this.AddIcon("icon-check","signCheck"),this.AddIcon("icon-check","Progress")}GenerSorts(){return I(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,l,a,c,p){return I(this,null,function*(){if(e==="AthField"){const s=this.RequestVal("FrmID"),o=this.RequestVal("GroupField"),t=new N;if(t.GroupID=o,t.FK_MapData=s,t.MyPK=s+"_"+c,yield t.IsExits())return new h(m.Message,"附件ID已经存在");t.KeyOfEn=c,t.Name=a,yield t.Insert();const d="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrEnum&PKVal="+t.MyPK;return new h(m.GoToUrl,d)}if(e==="GovDoc"){const s=this.RequestVal("FrmID"),o=this.RequestVal("GroupField"),t=new N;if(t.GroupID=o,t.FK_MapData=s,t.MyPK=s+"_GovDoc",t.UIHeight=22,t.UIIsLine=1,t.Tag=0,yield t.IsExits())return new h(m.Message,"正文已经存在");t.KeyOfEn="GovDoc",t.UIContralType=110,t.Name=a,t.SetPara("EnName","TS.FrmUI.MapAttrGovDocFile"),yield t.Insert();const d="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrGovDocFile&PKVal="+t.MyPK;return new h(m.GoToUrl,d)}})}}export{G as GPN_Component};
