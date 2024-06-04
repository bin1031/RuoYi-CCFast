var R=Object.defineProperty;var B=(n,a,t)=>a in n?R(n,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[a]=t;var c=(n,a,t)=>(B(n,typeof a!="symbol"?a+"":a,t),t);var p=(n,a,t)=>new Promise((i,o)=>{var e=s=>{try{r(t.next(s))}catch(g){o(g)}},d=s=>{try{r(t.throw(s))}catch(g){o(g)}},r=s=>s.done?i(s.value):Promise.resolve(s.value).then(e,d);r((t=t.apply(n,a)).next())});import{aU as A,aT as m,ax as E,aW as F,aI as l,e as M}from"./entry/index-DWGGoYRS-1717460562400.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-CpQYhv2v.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";import"./Help-B-ydULcp.js";class W extends u{constructor(){super("GPE_RadioBtns");c(this,"Desc0",`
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

  `);this.PageTitle="选项联动控件"}Init(){return p(this,null,function*(){const{loadComponent:t}=M();this.entity=new A,this.KeyOfEn=m.DoWay,yield this.entity.InitDataForMapAttr("RBAction",this.GetRequestVal("PKVal")),this.AddGroup("A","选项联动控件"),this.Blank("0","不启用",this.Desc0),this.SelfComponent("1","启用设置",t("/@/WF/Admin/FrmLogic/Views/RadioBtns.vue"),{EnClassID:this.EnClassID,PKVal:this.PKVal,enable:!1})})}BtnClick(t,i,o){return p(this,null,function*(){if(t=="0"||i=="0"||o=="0")return;const e=new E(this.PKVal);yield e.Retrieve(),new F().Retrieve("FK_MapData",e.FK_MapData),new l().Retrieve(m.FK_MapData,e.FK_MapData,m.ExtModel,"RBAction",m.ExtType,"RBActionAttr")})}AfterSave(t,i){return p(this,null,function*(){})}}export{W as GPE_RadioBtns};
