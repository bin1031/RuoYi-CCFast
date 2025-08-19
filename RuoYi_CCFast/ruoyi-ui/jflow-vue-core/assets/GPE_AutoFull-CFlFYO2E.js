var A=Object.defineProperty;var c=(n,a,t)=>a in n?A(n,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[a]=t;var p=(n,a,t)=>c(n,typeof a!="symbol"?a+"":a,t);var s=(n,a,t)=>new Promise((i,o)=>{var r=e=>{try{u(t.next(e))}catch(l){o(l)}},F=e=>{try{u(t.throw(e))}catch(l){o(l)}},u=e=>e.done?i(e.value):Promise.resolve(e.value).then(r,F);u((t=t.apply(n,a)).next())});import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-CB69mUf7.js";import{ba as d,o as E}from"./entry/index-CEUR48pE-1755333736758.js";import{M as g,a as m}from"./MapExt-CPOFzNmJ.js";import"./Help-D0bDMZWg.js";import"./vue-BCFGkJ-A.js";import"./antd-0zMMSKla.js";class W extends h{constructor(){super("GPE_AutoFull");p(this,"Desc1",` 
  #### 帮助
  说明：自动计算就是对字段之前进行数学基本计算。可以对主表的字段进行计算，也可以对从表的字段进行计算。
  #### 应用场景
  定货时，有单位，有数量，自动求合计。
  #### 效果图
   - 主表计算-效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhuyanshi.png "屏幕截图.png") 
   - 从表计算-效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullcongBiaodan.png "屏幕截图.png")  
  `);p(this,"Desc2",` 
  #### 帮助
  1. 如果是主表: 就是主表字段之间的计算，比如: @A+@B
  2. 如果是从表: 表达式就是列之间的计算,比如: @DanJia*@ShuLiang
  3. 仅仅支持数值类型的计算，比如：float,int,decimal类型的数据字段。
  4. 字段表达式不区分大小写，比如: @DanJia*@ShuLiang与@danjia*@shuliang是一样的
  #### 主表自动计算-图例
  - 配置图例1
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhu.png "屏幕截图.png") 
  - 配置图例2
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhu1.png "屏幕截图.png") 
  - 运行效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhuyanshi.png "屏幕截图.png") 
  #### 从表自动计算-图例

  - 配置图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullCong1.png "屏幕截图.png") 


  - 运行效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullcongBiaodan.png "屏幕截图.png") 
....`);this.PageTitle="自动计算"}Init(){return s(this,null,function*(){this.entity=new g,this.KeyOfEn=m.DoWay;const t=this.GetRequestVal("PKVal"),i=new d(t);yield i.Retrieve();const o=new g,r="AutoFull";o.MyPK=i.MyPK+"_"+r,(yield o.RetrieveFromDBSources())==0&&(o.FK_MapData=i.FK_MapData,o.DoWay=0,o.ExtType=r,o.AttrOfOper=i.KeyOfEn,o.Tag1=1,yield o.Insert()),this.entity=o,this.AddGroup("A","自动计算"),this.Blank("0","禁用",this.Desc1),this.SingleTB("1","启用自动计算",m.Tag,this.Desc2,"格式:@DanJia*@JinE",E.AppString)})}AfterSave(t,i){if(t==i)throw new Error("Method not implemented.")}BtnClick(t,i,o){if(t==i||t===o)throw new Error("Method not implemented.")}}export{W as GPE_AutoFull};
