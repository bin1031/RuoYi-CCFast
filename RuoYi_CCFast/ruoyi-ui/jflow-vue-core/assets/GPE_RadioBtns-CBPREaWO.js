var R=Object.defineProperty;var B=(s,a,t)=>a in s?R(s,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[a]=t;var p=(s,a,t)=>B(s,typeof a!="symbol"?a+"":a,t);var m=(s,a,t)=>new Promise((e,o)=>{var i=n=>{try{r(t.next(n))}catch(g){o(g)}},d=n=>{try{r(t.throw(n))}catch(g){o(g)}},r=n=>n.done?e(n.value):Promise.resolve(n.value).then(i,d);r((t=t.apply(s,a)).next())});import{M as A,a as c,b as l}from"./MapExt-5x8moZ35.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-CLMTjP9h.js";import{A as F,bc as M,bu as u}from"./entry/index-DY8n7aG7-1763381859104.js";import"./Help-D0bDMZWg.js";import"./vue-D0O2LKXO.js";import"./antd-BlWSGu0I.js";class L extends E{constructor(){super("GPE_RadioBtns");p(this,"Desc0",`
  #### 帮助
   - 不启用：不对其它控件进行控制。
   - 选项联动控件，就是选择一个Item,对其他控件实现隐藏，显示，设置特定的值的功能。
   - 比如: 请假表单的请假类型，选择病假，让其上传病例，填写所在医院，请事假就不需要显示附件上传与所在医院控件。
  #### 选择病假-效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtns.png "屏幕截图.png") 
  #### 选择事假-效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtns1.png "屏幕截图.png") 
  `);p(this,"Desc1",`

  #### 帮助
  - 就是选择一个Item,对其他控件实现隐藏，显示，设置特定的值的功能。
  - 点击设置进入详细设置.
  - 配置图例1
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtnsSetting.png "屏幕截图.png") 
  - 配置图例2
   ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtnsSetting1.png "屏幕截图.png") 
  - 运行图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtns.png "屏幕截图.png") 
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RadioBtns/Img/RadioBtns1.png "屏幕截图.png") 

  `);p(this,"helpDocs","");this.PageTitle="选项联动控件"}Init(){return m(this,null,function*(){const{loadComponent:t}=F();this.entity=new A,this.KeyOfEn=c.DoWay,yield this.entity.InitDataForMapAttr("RBAction",this.GetRequestVal("PKVal")),this.AddGroup("A","选项联动控件"),this.Blank("0","不启用",this.Desc0),this.SelfComponent("1","启用设置",t("/@/WF/Admin/FrmLogic/Views/RadioBtns.vue"),{EnClassID:this.EnClassID,PKVal:this.PKVal,enable:!1},this.helpDocs)})}BtnClick(t,e,o){return m(this,null,function*(){if(t=="0"||e=="0"||o=="0")return;const i=new M(this.PKVal);yield i.Retrieve(),new u().Retrieve("FK_MapData",i.FK_MapData),new l().Retrieve(c.FK_MapData,i.FK_MapData,c.ExtModel,"RBAction",c.ExtType,"RBActionAttr")})}AfterSave(t,e){return m(this,null,function*(){})}}export{L as GPE_RadioBtns};
