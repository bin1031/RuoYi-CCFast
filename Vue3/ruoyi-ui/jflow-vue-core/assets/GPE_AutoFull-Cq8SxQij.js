var A=Object.defineProperty;var c=(p,i,t)=>i in p?A(p,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):p[i]=t;var u=(p,i,t)=>(c(p,typeof i!="symbol"?i+"":i,t),t);var l=(p,i,t)=>new Promise((r,o)=>{var e=m=>{try{n(t.next(m))}catch(a){o(a)}},F=m=>{try{n(t.throw(m))}catch(a){o(a)}},n=m=>m.done?r(m.value):Promise.resolve(m.value).then(e,F);n((t=t.apply(p,i)).next())});import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-B6J7GWKq.js";import{D as E}from"./DataType-C5GXGwio.js";import{b as s,a as g}from"./MapExt-DHy7bX1T.js";import{MapAttr as d}from"./MapAttr-BjRgq8GX.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Help-B-ydULcp.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./UAC-CJnUDkUl.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./EntityMyPK-BnqUziEV.js";import"./Entities-DavnJT3l.js";import"./SFTable-CcWQpMtW.js";import"./EntityNoName-EBlid65I.js";import"./SFDBSrc-iKD5cDmp.js";import"./BSEntity-BTZV6UXd.js";import"./Events-BFY56zvK.js";class Z extends h{constructor(){super("GPE_AutoFull");u(this,"Desc1",` 
  #### 帮助
  说明：自动计算就是对字段之前进行数学基本计算。可以对主表的字段进行计算，也可以对从表的字段进行计算。
  #### 应用场景
  定货时，有单位，有数量，自动求合计。
  #### 效果图
   - 主表计算-效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhuyanshi.png "屏幕截图.png") 
   - 从表计算-效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullcongBiaodan.png "屏幕截图.png")  
  `);u(this,"Desc2",` 
  #### 帮助
  1. 如果是主表: 就是主表字段之间的计算，比如: @A+@B
  2. 如果是从表: 表达式就是列之间的计算,比如: @DanJia*@ShuLiang
  3. 仅仅支持数值类型的计算，比如：float,int,decimal类型的数据字段。
  #### 主表自动计算-图例
  - 配置图例1
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhu.png "屏幕截图.png") 
  - 配置图例2
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhu1.png "屏幕截图.png") 
  - 运行效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhuyanshi.png "屏幕截图.png") 
  #### 从表自动计算-图例

  - 配置图例
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullCong1.png "屏幕截图.png") 


  - 运行效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullcongBiaodan.png "屏幕截图.png") 
....`);this.PageTitle="自动计算"}Init(){return l(this,null,function*(){this.entity=new s,this.KeyOfEn=g.DoWay;const t=this.GetRequestVal("PKVal"),r=new d(t);yield r.Retrieve();const o=new s,e="AutoFull";o.MyPK=r.MyPK+"_"+e,(yield o.RetrieveFromDBSources())==0&&(o.FK_MapData=r.FK_MapData,o.DoWay=0,o.ExtType=e,o.AttrOfOper=r.KeyOfEn,o.Tag1=1,yield o.Insert()),this.entity=o,this.AddGroup("A","自动计算"),this.Blank("0","禁用",this.Desc1),this.SingleTB("1","启用自动计算",g.Tag,this.Desc2,"格式:@DanJia*@JinE",E.AppString)})}AfterSave(t,r){if(t==r)throw new Error("Method not implemented.")}BtnClick(t,r,o){if(t==r||t===o)throw new Error("Method not implemented.")}}export{Z as GPE_AutoFull};
