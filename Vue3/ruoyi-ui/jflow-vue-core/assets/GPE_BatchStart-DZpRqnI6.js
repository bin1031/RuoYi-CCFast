var e=Object.defineProperty;var s=(r,i,t)=>i in r?e(r,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[i]=t;var p=(r,i,t)=>(s(r,typeof i!="symbol"?i+"":i,t),t);import{D as n}from"./DataType-QDvYkfRq.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-DJxJQPEY.js";import{Flow as a}from"./Flow-BE3PTuCu.js";import"./entry/index-BvUlg1FH-1713174065496.js";import"./vue-D_JyjWda.js";import"./antd-7b27jOKk.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BBjqhsU8.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./EntityNoName-ClodctWX.js";import"./Entities-DkC7Cymy.js";import"./UAC-BR8jbjer.js";import"./Map-CexQFNKc.js";import"./Attrs-CvPMgDdJ.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DvATCnSZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CrU9U6J3.js";import"./EnMapExt-CVSC0tuD.js";import"./EntityMyPK-0N56e8Vg.js";import"./BSEntity-R1GjI7o5.js";import"./Events-D9tOL1Ad.js";class H extends h{constructor(){super("GPE_BatchStart");p(this,"Desc0",` 
  #### 帮助
   - 不启动：不启动流程的批量发起。
   - 启用批量发起:一次批量发起多个流程。
 
     
    `);p(this,"Desc1",` 
  #### 帮助
   
    
    `);this.PageTitle="批量发起"}Init(){this.entity=new a,this.KeyOfEn="BatchListCount",this.AddGroup("A","批量发起"),this.Blank("0","不启用",this.Desc0),this.SingleTB("1","启用批量发起","BatchListCount",this.Desc1,"一次发起多少条记录",n.AppString)}AfterSave(t,o){if(t==o)throw new Error("Method not implemented.")}BtnClick(t,o,m){if(t==o||t===m)throw new Error("Method not implemented.")}}export{H as GPE_BatchStart};
