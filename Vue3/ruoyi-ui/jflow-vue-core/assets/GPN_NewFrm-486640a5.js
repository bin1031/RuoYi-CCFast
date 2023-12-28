var w=Object.defineProperty;var u=(o,e,t)=>e in o?w(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var m=(o,e,t)=>(u(o,typeof e!="symbol"?e+"":e,t),t);var c=(o,e,t)=>new Promise((d,n)=>{var N=r=>{try{s(t.next(r))}catch(a){n(a)}},l=r=>{try{s(t.throw(r))}catch(a){n(a)}},s=r=>r.done?d(r.value):Promise.resolve(r.value).then(N,l);s((t=t.apply(o,e)).next())});import{FrmSorts as x}from"./FrmSort-26db2d32.js";import T from"./GloFrm-cdaedda5.js";import{fc as B,eZ as D,ad as F,H as P}from"./index-68beeb37.js";import{windowOpen as A}from"./windowOpen-635abe1b.js";import"./EntityTree-6e9638ce.js";import"./assign-960eb551.js";import"./_createAssigner-bd5a8e39.js";class W extends B{constructor(){super("GPN_NewFrm");m(this,"Docs1",`
  
  #### 帮助 
   - 该表单是固定格式的表单,可以展现4列6列展现.</li> 
   - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手.</li> 
   - 缺点:展示样式固定.</li>
        `);m(this,"Docs2",`
 
  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.</li>
   - 优点:格式灵活,展现效果随心所欲.</li>
   - 缺点:业务人员入手需要一定的学习成本.</li>
   - 适用于:效果</li>
    
  `);m(this,"Docs10",`
  
  #### 帮助
   - 依托于傻瓜表单设计器进行设计.</li>
   - 一个分组就是章.</li>
   - 每个字段都是大块文本,就是节.</li>
    
  `);this.PageTitle="新建表单"}Init(){return c(this,null,function*(){this.AddGroup("A","内置表单模式"),this.TextBox3_NameNoNote("0","傻瓜表单",this.Docs1,"Frm_","表单ID","表单名称","存储表(默认与ID相同)",""),this.TextBox3_NameNoNote("8","开发者表单",this.Docs2,"Frm_","表单ID","表单名称","存储表(默认与ID相同)",""),this.TextBox3_NameNoNote("10","章节表单",this.Docs10,"Frm_","表单ID","表单名称","存储表(默认与ID相同)",""),this.AddGroup("B","文件支持表单"),this.TextBox3_NameNoNote("9","Wps表单",this.Docs1,"Frm_","表单ID","表单名称","存储表",""),this.AddGroup("C","其他表单"),this.TextBox2_NameNo("3","嵌入式表单",this.Docs1,"Frm_","表单ID","表单名称",""),this.TextBox2_NameNo("7","实体类组件",this.Docs1,"Frm_","实体类EnName","表单名称","")})}GenerSorts(){return c(this,null,function*(){const t=new x;return yield t.Init(),yield t.RetrieveAll(),t})}Save_TextBox_X(t,d,n,N,l){return c(this,null,function*(){const s=n,r=N,a=l;if(s==""||r=="")throw new Error("@请输入必填的字段.");const i=new P("BP.WF.HttpHandler.WF_Admin_CCFormDesigner");i.AddPara("TB_No",r),i.AddPara("TB_Name",s),i.AddPara("TB_PTable",a),i.AddPara("DDL_FrmType",t),i.AddPara("FK_FrmSort",d);const _=yield i.DoMethodReturnString("NewFrmGuide_Create");if(typeof _=="string"){A(_,s);return}const p=_;if(typeof p=="string"&&p.includes("err@")==!0)return new D(F.Error,p);yield T.CheckForm(r);const h="/#/WF/Designer/Form?FrmID="+r;return new D(F.OpenUrlByNewWindow,h)})}}export{W as GPN_NewFrm};
