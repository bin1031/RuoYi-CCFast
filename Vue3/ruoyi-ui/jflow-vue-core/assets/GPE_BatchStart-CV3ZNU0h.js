var e=Object.defineProperty;var s=(r,i,t)=>i in r?e(r,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[i]=t;var p=(r,i,t)=>(s(r,typeof i!="symbol"?i+"":i,t),t);import{D as n}from"./DataType-C5GXGwio.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-B6J7GWKq.js";import{Flow as a}from"./Flow-BepmKY5u.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";import"./EntityNoName-EBlid65I.js";import"./Entities-DavnJT3l.js";import"./UAC-CJnUDkUl.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./BSEntity-BTZV6UXd.js";class q extends h{constructor(){super("GPE_BatchStart");p(this,"Desc0",` 
  #### 帮助
   - 不启动：不启动流程的批量发起。
   - 启用批量发起:一次批量发起多个流程。
 
     
    `);p(this,"Desc1",` 
  #### 帮助
   
    
    `);this.PageTitle="批量发起"}Init(){this.entity=new a,this.KeyOfEn="BatchListCount",this.AddGroup("A","批量发起"),this.Blank("0","不启用",this.Desc0),this.SingleTB("1","启用批量发起","BatchListCount",this.Desc1,"一次发起多少条记录",n.AppString)}AfterSave(t,o){if(t==o)throw new Error("Method not implemented.")}BtnClick(t,o,m){if(t==o||t===m)throw new Error("Method not implemented.")}}export{q as GPE_BatchStart};
