var F=Object.defineProperty;var E=(o,e,t)=>e in o?F(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var m=(o,e,t)=>(E(o,typeof e!="symbol"?e+"":e,t),t);var p=(o,e,t)=>new Promise((a,n)=>{var u=r=>{try{i(t.next(r))}catch(l){n(l)}},s=r=>{try{i(t.throw(r))}catch(l){n(l)}},i=r=>r.done?a(r.value):Promise.resolve(r.value).then(u,s);i((t=t.apply(o,e)).next())});import{aU as A,aT as h,aV as d,aq as c,ar as L}from"./entry/index-DWGGoYRS-1717460562400.js";import{PageBaseGroupEdit as g}from"./PageBaseGroupEdit-CpQYhv2v.js";import{GPEAutoFullDLL as w}from"./GPEAutoFullDLL-2B56dHmr.js";import{GloComm as D}from"./GloComm-B8Kshjnl.js";import{GPEAutoFullDDLSFTable as f}from"./GPEAutoFullDDLSFTable-cEBUVsWT.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";import"./Help-B-ydULcp.js";import"./FrmTrack-mZPJJXjQ.js";import"./DBAccess-Ddd0_14Y.js";class W extends g{constructor(){super("GPE_AutoFullDLL");m(this,"Desc1",`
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
  `);m(this,"Desc0",`
  #### 帮助
   - 不启用，不启用过滤功能。
   - 启用过滤功能，应用SQL语句等，得到系统返回值。对数据进行过滤处理。
   - 比如，选取主讲人，选取班主任。
   - 加载的时候填充的数据.
  
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDLL/Img/AutoFullDLL.png "屏幕截图.png") 
  
  `);m(this,"Desc2",`
  #### 帮助
   - 绑定字典表的显示过滤.
   - 您可以维护字典表.
  
  `);this.PageTitle="设置显示过滤"}Init(){return p(this,null,function*(){this.entity=new A,this.KeyOfEn=h.DoWay,this.Btns=[{pageNo:"2",list:["字典维护"]}],yield this.entity.InitDataForMapAttr("AutoFullDLL",this.GetRequestVal("PKVal")),this.AddGroup("A","设置显示过滤"),this.Blank("0","不启用",this.Desc0),this.AddEntity("1","自定义设置",new w,this.Desc1),this.AddEntity("2","绑定字典表",new f,this.Desc2)})}AfterSave(t,a){if(t==a)throw new Error("Method not implemented.")}BtnClick(t,a,n){return p(this,null,function*(){var u;if(n=="字典属性"){const s=(u=this.entity)==null?void 0:u.Doc;if(!s){alert("请选择绑定的字典，然后执行保存按钮.");return}const i=new d(s);yield i.Retrieve();const r=i.GetParaString("EnName",""),l=D.UrlEn(r,i.No);return new c(L.OpenUrlByDrawer75,l)}if(n=="字典维护"){const s=D.UrlSearch("TS.FrmUI.SFTable");return new c(L.OpenUrlByDrawer75,s)}if(t==a||t===n)throw new Error("Method not implemented.")})}}export{W as GPE_AutoFullDLL};
