var F=Object.defineProperty;var E=(i,r,t)=>r in i?F(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var a=(i,r,t)=>(E(i,typeof r!="symbol"?r+"":r,t),t);var u=(i,r,t)=>new Promise((n,m)=>{var s=o=>{try{e(t.next(o))}catch(l){m(l)}},p=o=>{try{e(t.throw(o))}catch(l){m(l)}},e=o=>o.done?n(o.value):Promise.resolve(o.value).then(s,p);e((t=t.apply(i,r)).next())});import{b as A,a as h}from"./MapExt-lF73L-GZ.js";import{PageBaseGroupEdit as d}from"./PageBaseGroupEdit-BS6iQcqG.js";import{GPEAutoFullDLL as g}from"./GPEAutoFullDLL-DmG5azLr.js";import{SFTable as f}from"./SFTable-C-uGSGg9.js";import{GloComm as c}from"./GloComm-W7B2VZs4.js";import{GPNReturnObj as L,GPNReturnType as D}from"./PageBaseGroupNew-BOCbk3bG.js";import{GPEAutoFullDDLSFTable as w}from"./GPEAutoFullDDLSFTable-CyHym_lt.js";import"./UAC-CQQW0w-B.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityMyPK-mZ7_lwI_.js";import"./Entities-B_wY8bsy.js";import"./MapAttr-D95kUl-i.js";import"./Events-BFY56zvK.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";import"./SFDBSrc-DogFmeGs.js";import"./EntityNoName-BfU375Wb.js";import"./BSEntity-NhA5yziU.js";import"./FrmTrack-FrdbTF7t.js";import"./DBAccess-5fTp1u51.js";class st extends d{constructor(){super("GPE_AutoFullDLL");a(this,"Desc1",`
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
  
  `);this.PageTitle="设置显示过滤"}Init(){return u(this,null,function*(){this.entity=new A,this.KeyOfEn=h.DoWay,this.Btns=[{pageNo:"2",list:["字典维护"]}],yield this.entity.InitDataForMapAttr("AutoFullDLL",this.GetRequestVal("PKVal")),this.AddGroup("A","设置显示过滤"),this.Blank("0","不启用",this.Desc0),this.AddEntity("1","自定义设置",new g,this.Desc1),this.AddEntity("2","绑定字典表",new w,this.Desc2)})}AfterSave(t,n){if(t==n)throw new Error("Method not implemented.")}BtnClick(t,n,m){return u(this,null,function*(){var s;if(m=="字典属性"){const p=(s=this.entity)==null?void 0:s.Doc;if(!p){alert("请选择绑定的字典，然后执行保存按钮.");return}const e=new f(p);yield e.Retrieve();const o=e.GetParaString("EnName",""),l=c.UrlEn(o,e.No);return new L(D.OpenUrlByDrawer75,l)}if(m=="字典维护"){const p=c.UrlSearch("TS.FrmUI.SFTable");return new L(D.OpenUrlByDrawer75,p)}if(t==n||t===m)throw new Error("Method not implemented.")})}}export{st as GPE_AutoFullDLL};
