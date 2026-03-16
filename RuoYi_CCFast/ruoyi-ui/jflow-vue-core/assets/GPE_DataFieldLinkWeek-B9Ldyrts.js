import{BT as e,VT as t,Wv as n,nM as r}from"./mobile-app-B7PGQM-Z.js";var i=class extends n{constructor(){super(`GPE_DataFieldLinkWeek`),this.PageTitle=`日期联动获取周次`}async Init(){this.entity=new e,this.KeyOfEn=t.DoWay,await this.entity.InitDataForMapAttr(`DataFieldLinkWeek`,this.GetRequestVal(`PKVal`)),this.AddGroup(`A`,`求周次`),this.Blank(`0`,`禁用`,this.Desc0),this.SingleDDLSQL(`1`,`选择文本字段`,t.Tag,this.Desc0,r.SQLOfGpeSearchKey(this.entity.FK_MapData),!1)}BtnClick(e,t,n){}async AfterSave(e,t){}Desc0=`
  #### 禁用周联动计算
  `;Desc1=`
  #### 启用周联动计算设置
  - 对文本字段获取周次。
  `};export{i as GPE_DataFieldLinkWeek};