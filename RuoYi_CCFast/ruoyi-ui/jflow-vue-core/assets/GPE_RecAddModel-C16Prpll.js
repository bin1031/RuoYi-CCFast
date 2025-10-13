var a=Object.defineProperty;var l=(t,e,r)=>e in t?a(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r;var i=(t,e,r)=>l(t,typeof e!="symbol"?e+"":e,r);import{c as s}from"./GPE_Welcome-CxLjoISs.js";import{PageBaseGroupEdit as o}from"./PageBaseGroupEdit-Ccfb3zj2.js";import"./entry/index-LSLZDryC-1760315960165.js";import"./vue-DTi-L95t.js";import"./antd-Dt_EHnxm.js";import"./Help-D0bDMZWg.js";class m extends o{constructor(){super("GPE_RecAddModel");i(this,"Desc0",`
  #### 帮助
  - 关键字查询是接受用户输入一个关键字，在整个报表的显示列中使用like查询(外键、枚举、数值类型的除外)
  - 关键字搜索提示, 默认为:请输入关键字...
  #### 效果图
  -  ![输入图片说明](./resource/CCBill/SearchCond/SearchKey.png "屏幕截图.png")  
 `);i(this,"Desc1",`
  #### 帮助
  - 选择特定字段，在报表中根据 like 模糊查询
  #### 配置图
  ![输入图片说明](./resource/CCBill/SearchCond/StringSearchKeysetting.png "屏幕截图.png")  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/StringSearchKey.png "屏幕截图.png")  
  `);this.PageTitle="记录增加模式"}AfterSave(r,n){if(r==n)return null}BtnClick(r,n,c){}Init(){this.entity=new s,this.KeyOfEn="RecAddModel",this.AddGroup("A","按照微信"),this.Blank("0","增加一次","一个微信ID只能增加一次"),this.Blank("Day","每天1次","一个微信ID，每天可以填写一次."),this.Blank("Week","每周1次","一个微信ID，每周可，以填写一次."),this.Blank("Week2","每2周","一个微信ID，每2周，可以填写一次."),this.Blank("M","每月","一个微信ID，每月可以填写一次."),this.Blank("JD","每极度","一个微信ID，每季度可以填写一次."),this.Blank("HalfYear","半年","一个微信ID，每半年可以填写一次."),this.Blank("Year","年度","一个微信ID，每年可以填写一次.")}}export{m as GPE_RecAddModel};
