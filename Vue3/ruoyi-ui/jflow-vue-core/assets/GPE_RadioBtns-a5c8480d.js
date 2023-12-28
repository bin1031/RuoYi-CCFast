var R=Object.defineProperty;var B=(n,a,t)=>a in n?R(n,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[a]=t;var c=(n,a,t)=>(B(n,typeof a!="symbol"?a+"":a,t),t);var p=(n,a,t)=>new Promise((e,o)=>{var s=i=>{try{r(t.next(i))}catch(g){o(g)}},d=i=>{try{r(t.throw(i))}catch(g){o(g)}},r=i=>i.done?e(i.value):Promise.resolve(i.value).then(s,d);r((t=t.apply(n,a)).next())});import{a as A,M as m,b as E}from"./MapExt-1de51b77.js";import{PageBaseGroupEdit as F}from"./PageBaseGroupEdit-287607fe.js";import{MapAttr as M,MapAttrs as l}from"./MapAttr-b9cf931d.js";import{ag as u}from"./index-68beeb37.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";import"./Events-141c34ea.js";class W extends F{constructor(){super("GPE_RadioBtns");c(this,"Desc0",`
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

  `);this.PageTitle="选项联动控件"}Init(){return p(this,null,function*(){const{loadComponent:t}=u();this.entity=new A,this.KeyOfEn=m.DoWay,yield this.entity.InitDataForMapAttr("RBAction",this.GetRequestVal("PKVal")),this.AddGroup("A","选项联动控件"),this.Blank("0","不启用",this.Desc0),this.SelfComponent("1","启用设置",t("/@/WF/Admin/FrmLogic/Views/RadioBtns.vue"),{EnClassID:this.EnClassID,PKVal:this.PKVal,enable:!1})})}BtnClick(t,e,o){return p(this,null,function*(){if(t=="0"||e=="0"||o=="0")return;const s=new M(this.PKVal);yield s.Retrieve(),new l().Retrieve("FK_MapData",s.FK_MapData),new E().Retrieve(m.FK_MapData,s.FK_MapData,m.ExtModel,"RBAction",m.ExtType,"RBActionAttr")})}AfterSave(t,e){return p(this,null,function*(){})}}export{W as GPE_RadioBtns};
