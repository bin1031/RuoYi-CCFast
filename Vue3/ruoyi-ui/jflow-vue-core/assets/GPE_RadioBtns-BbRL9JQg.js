var R=Object.defineProperty;var B=(o,i,t)=>i in o?R(o,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[i]=t;var c=(o,i,t)=>(B(o,typeof i!="symbol"?i+"":i,t),t);var e=(o,i,t)=>new Promise((p,n)=>{var a=r=>{try{s(t.next(r))}catch(g){n(g)}},d=r=>{try{s(t.throw(r))}catch(g){n(g)}},s=r=>r.done?p(r.value):Promise.resolve(r.value).then(a,d);s((t=t.apply(o,i)).next())});import{b as A,a as m,M as E}from"./MapExt-DHy7bX1T.js";import{PageBaseGroupEdit as F}from"./PageBaseGroupEdit-B6J7GWKq.js";import{MapAttr as M,MapAttrs as l}from"./MapAttr-BjRgq8GX.js";import{af as u}from"./entry/index-BPOj_xeY-1710129341684.js";import"./UAC-CJnUDkUl.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./EntityMyPK-BnqUziEV.js";import"./Entities-DavnJT3l.js";import"./SFTable-CcWQpMtW.js";import"./EntityNoName-EBlid65I.js";import"./SFDBSrc-iKD5cDmp.js";import"./BSEntity-BTZV6UXd.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";import"./Events-BFY56zvK.js";class tt extends F{constructor(){super("GPE_RadioBtns");c(this,"Desc0",`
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

  `);this.PageTitle="选项联动控件"}Init(){return e(this,null,function*(){const{loadComponent:t}=u();this.entity=new A,this.KeyOfEn=m.DoWay,yield this.entity.InitDataForMapAttr("RBAction",this.GetRequestVal("PKVal")),this.AddGroup("A","选项联动控件"),this.Blank("0","不启用",this.Desc0),this.SelfComponent("1","启用设置",t("/@/WF/Admin/FrmLogic/Views/RadioBtns.vue"),{EnClassID:this.EnClassID,PKVal:this.PKVal,enable:!1})})}BtnClick(t,p,n){return e(this,null,function*(){if(t=="0"||p=="0"||n=="0")return;const a=new M(this.PKVal);yield a.Retrieve(),new l().Retrieve("FK_MapData",a.FK_MapData),new E().Retrieve(m.FK_MapData,a.FK_MapData,m.ExtModel,"RBAction",m.ExtType,"RBActionAttr")})}AfterSave(t,p){return e(this,null,function*(){})}}export{tt as GPE_RadioBtns};
