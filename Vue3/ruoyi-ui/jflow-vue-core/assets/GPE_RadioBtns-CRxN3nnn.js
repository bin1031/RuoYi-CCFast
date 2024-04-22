var R=Object.defineProperty;var B=(a,i,t)=>i in a?R(a,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[i]=t;var c=(a,i,t)=>(B(a,typeof i!="symbol"?i+"":i,t),t);var p=(a,i,t)=>new Promise((r,s)=>{var n=o=>{try{e(t.next(o))}catch(g){s(g)}},d=o=>{try{e(t.throw(o))}catch(g){s(g)}},e=o=>o.done?r(o.value):Promise.resolve(o.value).then(n,d);e((t=t.apply(a,i)).next())});import{f as A,e as m,a as E,g as F,b as l}from"./Map-DTegMGFL.js";import{PageBaseGroupEdit as M}from"./PageBaseGroupEdit-CI9JuRQD.js";import{f as u}from"./entry/index-Cd3mirsX-1713775451301.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-DaPlIJbU.js";import"./vue-D_JyjWda.js";import"./antd-C_yzycpo.js";import"./Config-DX-PNn_l.js";import"./UAC-Bf0Kp6Qe.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityMyPK-CpIVflHZ.js";import"./Entities-CpXplQzw.js";import"./EntityNoName-VgCDnIhS.js";import"./BSEntity-CuNDulLz.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class H extends M{constructor(){super("GPE_RadioBtns");c(this,"Desc0",`
  #### 帮助
   - 不启用：不对其它控件进行控制。
   - 选项联动控件，就是选择一个Item,对其他控件实现隐藏，显示，设置特定的值的功能。
   - 比如: 请假表单的请假类型，选择病假，让其上传病例，填写所在医院，请事假就不需要显示附件上传与所在医院控件。
  #### 选择病假-效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtns.png "屏幕截图.png") 
  #### 选择事假-效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtns1.png "屏幕截图.png") 
  `);c(this,"Desc1",`

  #### 帮助
  - 就是选择一个Item,对其他控件实现隐藏，显示，设置特定的值的功能。
  - 点击设置进入详细设置.
  - 配置图例1
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtnsSetting.png "屏幕截图.png") 
  - 配置图例2
   ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtnsSetting1.png "屏幕截图.png") 
  - 运行图例
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtns.png "屏幕截图.png") 
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtns1.png "屏幕截图.png") 

  `);this.PageTitle="选项联动控件"}Init(){return p(this,null,function*(){const{loadComponent:t}=u();this.entity=new A,this.KeyOfEn=m.DoWay,yield this.entity.InitDataForMapAttr("RBAction",this.GetRequestVal("PKVal")),this.AddGroup("A","选项联动控件"),this.Blank("0","不启用",this.Desc0),this.SelfComponent("1","启用设置",t("/@/WF/Admin/FrmLogic/Views/RadioBtns.vue"),{EnClassID:this.EnClassID,PKVal:this.PKVal,enable:!1})})}BtnClick(t,r,s){return p(this,null,function*(){if(t=="0"||r=="0"||s=="0")return;const n=new E(this.PKVal);yield n.Retrieve(),new F().Retrieve("FK_MapData",n.FK_MapData),new l().Retrieve(m.FK_MapData,n.FK_MapData,m.ExtModel,"RBAction",m.ExtType,"RBActionAttr")})}AfterSave(t,r){return p(this,null,function*(){})}}export{H as GPE_RadioBtns};
