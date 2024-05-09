var F=Object.defineProperty;var E=(i,r,t)=>r in i?F(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var a=(i,r,t)=>(E(i,typeof r!="symbol"?r+"":r,t),t);var u=(i,r,t)=>new Promise((n,m)=>{var l=o=>{try{e(t.next(o))}catch(s){m(s)}},p=o=>{try{e(t.throw(o))}catch(s){m(s)}},e=o=>o.done?n(o.value):Promise.resolve(o.value).then(l,p);e((t=t.apply(i,r)).next())});import{f as A,e as h,g as d}from"./Map-DaJJGl-W.js";import{PageBaseGroupEdit as g}from"./PageBaseGroupEdit-Bitqs7Cb.js";import{GPEAutoFullDLL as f}from"./GPEAutoFullDLL-CDEqRjba.js";import{GloComm as c}from"./GloComm-DbmZApo7.js";import{GPNReturnObj as L,GPNReturnType as D}from"./PageBaseGroupNew-C1f2Dqas.js";import{GPEAutoFullDDLSFTable as w}from"./GPEAutoFullDDLSFTable-BQpNE26T.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./UAC-BLq0l7mQ.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./EntityNoName-0NWMTgM7.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-BJaEdL3h.js";import"./Help-B-ydULcp.js";import"./FrmTrack-BN2ze9dg.js";import"./DBAccess-Doz6vvk5.js";class $ extends g{constructor(){super("GPE_AutoFullDLL");a(this,"Desc1",`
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
  
  `);this.PageTitle="设置显示过滤"}Init(){return u(this,null,function*(){this.entity=new A,this.KeyOfEn=h.DoWay,this.Btns=[{pageNo:"2",list:["字典维护"]}],yield this.entity.InitDataForMapAttr("AutoFullDLL",this.GetRequestVal("PKVal")),this.AddGroup("A","设置显示过滤"),this.Blank("0","不启用",this.Desc0),this.AddEntity("1","自定义设置",new f,this.Desc1),this.AddEntity("2","绑定字典表",new w,this.Desc2)})}AfterSave(t,n){if(t==n)throw new Error("Method not implemented.")}BtnClick(t,n,m){return u(this,null,function*(){var l;if(m=="字典属性"){const p=(l=this.entity)==null?void 0:l.Doc;if(!p){alert("请选择绑定的字典，然后执行保存按钮.");return}const e=new d(p);yield e.Retrieve();const o=e.GetParaString("EnName",""),s=c.UrlEn(o,e.No);return new L(D.OpenUrlByDrawer75,s)}if(m=="字典维护"){const p=c.UrlSearch("TS.FrmUI.SFTable");return new L(D.OpenUrlByDrawer75,p)}if(t==n||t===m)throw new Error("Method not implemented.")})}}export{$ as GPE_AutoFullDLL};
