var a=Object.defineProperty;var d=(o,i,t)=>i in o?a(o,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[i]=t;var n=(o,i,t)=>(d(o,typeof i!="symbol"?i+"":i,t),t);var u=(o,i,t)=>new Promise((m,p)=>{var s=r=>{try{e(t.next(r))}catch(l){p(l)}},F=r=>{try{e(t.throw(r))}catch(l){p(l)}},e=r=>r.done?m(r.value):Promise.resolve(r.value).then(s,F);e((t=t.apply(o,i)).next())});import{f as A,e as c}from"./Map-CV7g1c7m.js";import{PageBaseGroupEdit as g}from"./PageBaseGroupEdit-DMFJHAQk.js";import{GPEAutoFullDtlField as E}from"./GPEAutoFullDtlField-DRbvqyIr.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-Co6YmCWq.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./UAC-VFI77870.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./Entities-Cvq59Y9g.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class U extends g{constructor(){super("GPE_AutoFullDtlField");n(this,"Desc0",`
  #### 帮助
   - 不启用：不对主表字段进行从表列的数学计算。
   - 对从表列求值：当前是主表字段，对从表的列进行求和、平均、最大、最小计算. 
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFull.png "屏幕截图.png") 
  `);n(this,"Desc1",`

  #### 帮助
  - 当前是主表字段，对从表的列进行求和、平均、最大、最小计算.  
  - 点击设置进入详细设置.
  - 配置图例1
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFullBiaodan.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFullBiaodan2.png "屏幕截图.png") 

  - 运行图例
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFull.png "屏幕截图.png") 

  `);this.PageTitle="对从表列求值"}Init(){return u(this,null,function*(){this.entity=new A,this.KeyOfEn=c.DoWay,yield this.entity.InitDataForMapAttr("NumEnterLimit",this.GetRequestVal("PKVal")),this.AddGroup("A","对从表列求值"),this.Blank("0","不启用",this.Desc0),this.AddEntity("1","启用设置",new E,this.Desc1)})}AfterSave(t,m){if(t==m)throw new Error("Method not implemented.")}BtnClick(t,m,p){if(t==m||t===p)throw new Error("Method not implemented.")}}export{U as GPE_AutoFullDtlField};
