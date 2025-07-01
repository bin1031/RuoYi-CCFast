var h=Object.defineProperty;var g=(t,i,e)=>i in t?h(t,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[i]=e;var m=(t,i,e)=>g(t,typeof i!="symbol"?i+"":i,e);var s=(t,i,e)=>new Promise((o,a)=>{var n=l=>{try{p(e.next(l))}catch(r){a(r)}},c=l=>{try{p(e.throw(l))}catch(r){a(r)}},p=l=>l.done?o(l.value):Promise.resolve(l.value).then(n,c);p((e=e.apply(t,i)).next())});import{M,a as u}from"./MapExt-D2-K-Irg.js";import{PageBaseGroupEdit as S}from"./PageBaseGroupEdit-D4g2cVVi.js";import{SysEnumMains as E}from"./SysEnumMain-DE_8gTLB.js";import{cF as C}from"./entry/index-CRUJf3SL-1751357610276.js";import"./Help-D0bDMZWg.js";import"./vue-BGZ6ssbR.js";import"./antd-rNwP4Z5g.js";import"./SysEnum-DZ-ewYop.js";class I extends S{constructor(){super("GPE_MultipleChoiceSmall");m(this,"Desc0",`
  #### 帮助
   - 就是用户录入相对固定的文本时，在文本框里提前输入相关的选项，可以直接进行多选操作。
  #### 应用场景
   - 比如，请假类型，出行方式等
  #### 效果图
  - 按文本输入的值
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall1.png "屏幕截图.png")
  - 按系统外键表计算
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "屏幕截图.png")

  `);m(this,"Desc1",`
  #### 说明
  值用逗号分开,比如: 飞机,火车,轮船,火箭,其他 
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmallPeizhi.png "屏幕截图.png")
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall1.png "屏幕截图.png")
  
  `);m(this,"Desc2",`
  #### 说明
  系统用枚举值作为该字段的多选.
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "屏幕截图.png")
  
  `);m(this,"Desc3",`
  #### 说明
  系统用系统外键作为该字段的多选.
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "屏幕截图.png")
  
  `);this.PageTitle="小范围多选"}Init(){return s(this,null,function*(){this.entity=new M,this.KeyOfEn=u.DoWay,yield this.entity.InitDataForMapAttr("MultipleChoiceSmall",this.GetRequestVal("PKVal")),this.AddGroup("A","小范围多选"),this.Blank("0","不设置",this.Desc0),this.SingleTB("1","按文本输入的值","Tag1",this.Desc1,""),this.SingleDDLEntities("2","按照枚举值","Tag1",this.Desc2,new E,!1),this.SingleDDLEntities("3","按照系统外键表计算","Tag1",this.Desc3,new C,!1),this.SingleTBSQL("4","按照SQL计算","Tag4","查询sql返回No,Name两列")})}AfterSave(e,o){if(e==o)throw new Error("Method not implemented.")}BtnClick(e,o,a){if(e==o||e===a)throw new Error("Method not implemented.")}}export{I as GPE_MultipleChoiceSmall};
