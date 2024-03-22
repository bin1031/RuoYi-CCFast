var c=Object.defineProperty;var D=(r,i,t)=>i in r?c(r,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[i]=t;var a=(r,i,t)=>(D(r,typeof i!="symbol"?i+"":i,t),t);var l=(r,i,t)=>new Promise((o,e)=>{var m=p=>{try{n(t.next(p))}catch(s){e(s)}},d=p=>{try{n(t.throw(p))}catch(s){e(s)}},n=p=>p.done?o(p.value):Promise.resolve(p.value).then(m,d);n((t=t.apply(r,i)).next())});import{a as F,b as u}from"./MapExt-lF73L-GZ.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-BS6iQcqG.js";import{GPEDateFieldInputRole as g}from"./GPEDateFieldInputRole-BhJoX7x-.js";import{MapAttr as h}from"./MapAttr-D95kUl-i.js";import"./UAC-CQQW0w-B.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityMyPK-mZ7_lwI_.js";import"./Entities-B_wY8bsy.js";import"./SFTable-C-uGSGg9.js";import"./EntityNoName-BfU375Wb.js";import"./SFDBSrc-DogFmeGs.js";import"./BSEntity-NhA5yziU.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";import"./Events-BFY56zvK.js";class tt extends E{constructor(){super("GPE_DateFieldInputRole");a(this,"Desc0",` 
  #### 帮助
   - 不限制，对于日期型数据，不做任何限制。
   - 不能输入历史日期：不是输入之前的日期，只能输入当前日期以及未来日期。
   - 只能输入指定运算符(如大于等于)指定字段的日期，比如请假结束日期，就不能小于请假开始日期。
  #### 应用场景
   - 多数用于对日期有要求的字段，比如请假单，销假单，疫情信息上报日期等。
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DateFieldInputRole/Img/DateFiledInptRole.png "日期限制.png") 
  `);a(this,"Desc1",`
  #### 帮助 
  1. 历史日期禁止输入。
  2. 比如请假日期从,对于当前人员来说,不能输入历史日期。
....`);a(this,"Desc2",` 
  #### 帮助
  1. 比如: 请假日期到，不能大于请假日期从。
  2. 用于限制一个时间点要大于指定字段的时间点。
  #### 配置图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DateFieldInputRole/Img/DateFiledInptRoleSetting.png "日期限制.png") 
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DateFieldInputRole/Img/DateFiledInptRole.png "日期限制.png") 
`);this.PageTitle="输入值限制"}Init(){return l(this,null,function*(){this.KeyOfEn=F.DoWay;const t=this.GetRequestVal("PKVal"),o=new h(t);yield o.Retrieve();const e=new u,m="DateFieldInputRole";e.MyPK=o.MyPK+"_"+m,(yield e.RetrieveFromDBSources())==0&&(e.FK_MapData=o.FK_MapData,e.DoWay=0,e.ExtType=m,e.AttrOfOper=o.KeyOfEn,e.Tag1=1,yield e.Insert()),this.entity=e,this.AddGroup("A","日期输入值限制"),this.Blank("0","不限制",this.Desc0),this.Blank("1","不能输入历史日期,只能输入当前日期以及未来日期.",this.Desc1),this.AddEntity("2","只能输入指定运算符(如大于等于)指定字段的日期",new g,this.Desc2)})}AfterSave(t,o){if(t==o)throw new Error("Method not implemented.")}BtnClick(t,o,e){if(t==o||t===e)throw new Error("Method not implemented.")}}export{tt as GPE_DateFieldInputRole};
