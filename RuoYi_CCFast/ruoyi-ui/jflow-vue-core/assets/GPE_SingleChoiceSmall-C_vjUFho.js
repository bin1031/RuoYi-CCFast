var S=Object.defineProperty;var h=(l,i,e)=>i in l?S(l,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[i]=e;var o=(l,i,e)=>h(l,typeof i!="symbol"?i+"":i,e);var r=(l,i,e)=>new Promise((n,m)=>{var s=t=>{try{a(e.next(t))}catch(g){m(g)}},c=t=>{try{a(e.throw(t))}catch(g){m(g)}},a=t=>t.done?n(t.value):Promise.resolve(t.value).then(s,c);a((e=e.apply(l,i)).next())});import{M as p,a as u}from"./MapExt-CwK-eRK4.js";import{PageBaseGroupEdit as C}from"./PageBaseGroupEdit-BVt_K_J6.js";import{SysEnumMains as E}from"./SysEnumMain-Caqze1hk.js";import{O as d}from"./entry/index-HS4fR-_V-1762592299580.js";import"./Help-D0bDMZWg.js";import"./vue-DTi-L95t.js";import"./antd-DI4oMVqw.js";import"./SysEnum-CR_Jf--c.js";class I extends C{constructor(){super("GPE_SingleChoiceSmall");o(this,"Desc0",`
  #### 帮助
   - 就是用户录入相对固定的文本时，在文本框里提前输入相关的选项，可以直接进行单项选择。
  #### 应用场景
   - 比如，请假类型，出行方式等
  #### 效果图
  - 按文本输入的值
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall1.png "屏幕截图.png")
  - 按系统外键表计算
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall.png "屏幕截图.png")
  `);o(this,"Desc1",`
  #### 说明
   - 值用逗号分开,比如: 飞机,火车,轮船,火箭,其他
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmallPeizhi.png "屏幕截图.png") 
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall1.png "屏幕截图.png")
  
  `);o(this,"Desc2",`
  #### 说明
   - 系统用枚举值作为该字段的单选
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall.png "屏幕截图.png")

  `);o(this,"Desc3",`
  #### 说明
   - 系统用系统外键作为该字段的单选
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall.png "屏幕截图.png")
  
  `);this.PageTitle="小范围单选"}Init(){return r(this,null,function*(){this.entity=new p,this.KeyOfEn=u.DoWay,yield this.entity.InitDataForMapAttr("SingleChoiceSmall",this.GetRequestVal("PKVal")),this.AddGroup("A","小范围单选"),this.Blank("0","不设置",this.Desc0),this.SingleTB("1","按文本输入的值","Tag1",this.Desc1,""),this.SingleDDLEntities("2","按照枚举值","Tag1",this.Desc2,new E,!1),this.SingleDDLSQL("3","按照系统外键表计算","Tag1",this.Desc3,d.SQLOfChoiceSmall,!1),this.SingleTBSQL("4","按照SQL计算","Tag4","查询sql返回No,Name两列")})}AfterSave(e,n){if(e==n)throw new Error("Method not implemented.")}BtnClick(e,n,m){if(e==n||e===m)throw new Error("Method not implemented.")}}export{I as GPE_SingleChoiceSmall};
