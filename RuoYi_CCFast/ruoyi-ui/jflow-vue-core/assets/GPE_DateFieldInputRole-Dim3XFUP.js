var d=Object.defineProperty;var D=(a,i,t)=>i in a?d(a,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[i]=t;var p=(a,i,t)=>D(a,typeof i!="symbol"?i+"":i,t);var m=(a,i,t)=>new Promise((o,e)=>{var r=n=>{try{s(t.next(n))}catch(l){e(l)}},c=n=>{try{s(t.throw(n))}catch(l){e(l)}},s=n=>n.done?o(n.value):Promise.resolve(n.value).then(r,c);s((t=t.apply(a,i)).next())});import{a as F,M as u}from"./MapExt-Di_QsW8L.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-DWljQyYg.js";import{GPEDateFieldInputRole as g}from"./GPEDateFieldInputRole-DxiUaRzz.js";import{bc as h}from"./entry/index-B6rqEUac-1763899207088.js";import"./Help-D0bDMZWg.js";import"./vue-D0O2LKXO.js";import"./antd-BlWSGu0I.js";class P extends E{constructor(){super("GPE_DateFieldInputRole");p(this,"Desc0",` 
  #### 帮助
   - 不限制，对于日期型数据，不做任何限制。
   - 不能输入历史日期：不是输入之前的日期，只能输入当前日期以及未来日期。
   - 只能输入指定运算符(如大于等于)指定字段的日期，比如请假结束日期，就不能小于请假开始日期。
  #### 应用场景
   - 多数用于对日期有要求的字段，比如请假单，销假单，疫情信息上报日期等。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DateFieldInputRole/Img/DateFiledInptRole.png "日期限制.png") 
  `);p(this,"Desc1",`
  #### 帮助 
  1. 历史日期禁止输入。
  2. 比如请假日期从,对于当前人员来说,不能输入历史日期。
....`);p(this,"Desc2",` 
  #### 帮助
  1. 比如: 请假日期到，不能大于请假日期从。
  2. 用于限制一个时间点要大于指定字段的时间点。
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DateFieldInputRole/Img/DateFiledInptRoleSetting.png "日期限制.png") 
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DateFieldInputRole/Img/DateFiledInptRole.png "日期限制.png") 
`);this.PageTitle="输入值限制"}Init(){return m(this,null,function*(){this.KeyOfEn=F.DoWay;const t=this.GetRequestVal("PKVal"),o=new h(t);yield o.Retrieve();const e=new u,r="DateFieldInputRole";e.MyPK=o.MyPK+"_"+r,(yield e.RetrieveFromDBSources())==0&&(e.FK_MapData=o.FK_MapData,e.DoWay=0,e.ExtType=r,e.AttrOfOper=o.KeyOfEn,e.Tag1=1,yield e.Insert()),this.entity=e,this.AddGroup("A","日期输入值限制"),this.Blank("0","不限制",this.Desc0),this.Blank("1","不能输入历史日期,只能输入当前日期以及未来日期.",this.Desc1),this.AddEntity("2","只能输入指定运算符(如大于等于)指定字段的日期",new g,this.Desc2)})}AfterSave(t,o){if(t==o)throw new Error("Method not implemented.")}BtnClick(t,o,e){if(t==o||t===e)throw new Error("Method not implemented.")}}export{P as GPE_DateFieldInputRole};
