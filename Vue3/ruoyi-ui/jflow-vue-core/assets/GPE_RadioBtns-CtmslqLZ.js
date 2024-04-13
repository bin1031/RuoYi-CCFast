var R=Object.defineProperty;var B=(o,i,t)=>i in o?R(o,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[i]=t;var c=(o,i,t)=>(B(o,typeof i!="symbol"?i+"":i,t),t);var e=(o,i,t)=>new Promise((n,p)=>{var r=a=>{try{s(t.next(a))}catch(g){p(g)}},d=a=>{try{s(t.throw(a))}catch(g){p(g)}},s=a=>a.done?n(a.value):Promise.resolve(a.value).then(r,d);s((t=t.apply(o,i)).next())});import{f as A,e as m,a as E,g as F,b as l}from"./Map-CV7g1c7m.js";import{PageBaseGroupEdit as M}from"./PageBaseGroupEdit-DMFJHAQk.js";import{f as u}from"./entry/index-DYiKYbb9-1712995621163.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-Co6YmCWq.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./UAC-VFI77870.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./Entities-Cvq59Y9g.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class Y extends M{constructor(){super("GPE_RadioBtns");c(this,"Desc0",`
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

  `);this.PageTitle="选项联动控件"}Init(){return e(this,null,function*(){const{loadComponent:t}=u();this.entity=new A,this.KeyOfEn=m.DoWay,yield this.entity.InitDataForMapAttr("RBAction",this.GetRequestVal("PKVal")),this.AddGroup("A","选项联动控件"),this.Blank("0","不启用",this.Desc0),this.SelfComponent("1","启用设置",t("/@/WF/Admin/FrmLogic/Views/RadioBtns.vue"),{EnClassID:this.EnClassID,PKVal:this.PKVal,enable:!1})})}BtnClick(t,n,p){return e(this,null,function*(){if(t=="0"||n=="0"||p=="0")return;const r=new E(this.PKVal);yield r.Retrieve(),new F().Retrieve("FK_MapData",r.FK_MapData),new l().Retrieve(m.FK_MapData,r.FK_MapData,m.ExtModel,"RBAction",m.ExtType,"RBActionAttr")})}AfterSave(t,n){return e(this,null,function*(){})}}export{Y as GPE_RadioBtns};
