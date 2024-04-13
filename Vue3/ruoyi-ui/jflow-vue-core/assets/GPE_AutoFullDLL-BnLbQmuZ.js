var F=Object.defineProperty;var E=(i,r,t)=>r in i?F(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var a=(i,r,t)=>(E(i,typeof r!="symbol"?r+"":r,t),t);var u=(i,r,t)=>new Promise((n,m)=>{var l=o=>{try{e(t.next(o))}catch(s){m(s)}},p=o=>{try{e(t.throw(o))}catch(s){m(s)}},e=o=>o.done?n(o.value):Promise.resolve(o.value).then(l,p);e((t=t.apply(i,r)).next())});import{f as A,e as h,S as d}from"./Map-CV7g1c7m.js";import{PageBaseGroupEdit as g}from"./PageBaseGroupEdit-DMFJHAQk.js";import{GPEAutoFullDLL as f}from"./GPEAutoFullDLL-COT_bRV3.js";import{GloComm as c}from"./GloComm-Bf03pjTs.js";import{GPNReturnObj as L,GPNReturnType as D}from"./PageBaseGroupNew-C_RT4dOi.js";import{GPEAutoFullDDLSFTable as w}from"./GPEAutoFullDDLSFTable-J0fexY5G.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-Co6YmCWq.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./UAC-VFI77870.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./Entities-Cvq59Y9g.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./FrmTrack-Crc_RKAG.js";import"./DBAccess-CKvFHTuI.js";class mt extends g{constructor(){super("GPE_AutoFullDLL");a(this,"Desc1",`
  #### 帮助
  - 该SQL必须返回No,Name 两个列。
  - 支持ccbpm表达式。
  - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
  #### 应用场景
   - 选择一个会议主持人，从本部门中选择。
  #### 配置图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDLL/Img/AutoFullDLLSetting.png "屏幕截图.png")
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDLL/Img/AutoFullDLL.png "屏幕截图.png")
  `);a(this,"Desc0",`
  #### 帮助
   - 不启用，不启用过滤功能。
   - 启用过滤功能，应用SQL语句等，得到系统返回值。对数据进行过滤处理。
   - 比如，选取主讲人，选取班主任。
   - 加载的时候填充的数据.
  
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDLL/Img/AutoFullDLL.png "屏幕截图.png") 
  
  `);a(this,"Desc2",`
  #### 帮助
   - 绑定字典表的显示过滤.
   - 您可以维护字典表.
  
  `);this.PageTitle="设置显示过滤"}Init(){return u(this,null,function*(){this.entity=new A,this.KeyOfEn=h.DoWay,this.Btns=[{pageNo:"2",list:["字典维护"]}],yield this.entity.InitDataForMapAttr("AutoFullDLL",this.GetRequestVal("PKVal")),this.AddGroup("A","设置显示过滤"),this.Blank("0","不启用",this.Desc0),this.AddEntity("1","自定义设置",new f,this.Desc1),this.AddEntity("2","绑定字典表",new w,this.Desc2)})}AfterSave(t,n){if(t==n)throw new Error("Method not implemented.")}BtnClick(t,n,m){return u(this,null,function*(){var l;if(m=="字典属性"){const p=(l=this.entity)==null?void 0:l.Doc;if(!p){alert("请选择绑定的字典，然后执行保存按钮.");return}const e=new d(p);yield e.Retrieve();const o=e.GetParaString("EnName",""),s=c.UrlEn(o,e.No);return new L(D.OpenUrlByDrawer75,s)}if(m=="字典维护"){const p=c.UrlSearch("TS.FrmUI.SFTable");return new L(D.OpenUrlByDrawer75,p)}if(t==n||t===m)throw new Error("Method not implemented.")})}}export{mt as GPE_AutoFullDLL};
