var m=Object.defineProperty;var e=(i,r,t)=>r in i?m(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var o=(i,r,t)=>(e(i,typeof r!="symbol"?r+"":r,t),t);import{F as s}from"./FrmDict-CXFHekAr.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-DJxJQPEY.js";import"./EntityNoName-ClodctWX.js";import"./DataType-QDvYkfRq.js";import"./entry/index-BvUlg1FH-1713174065496.js";import"./vue-D_JyjWda.js";import"./antd-7b27jOKk.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BBjqhsU8.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Entities-DkC7Cymy.js";import"./UAC-BR8jbjer.js";import"./Map-CexQFNKc.js";import"./Attrs-CvPMgDdJ.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DvATCnSZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CrU9U6J3.js";import"./EnMapExt-CVSC0tuD.js";import"./EntityMyPK-0N56e8Vg.js";import"./BSEntity-R1GjI7o5.js";import"./Events-D9tOL1Ad.js";import"./FrmAdm-C25UvyDy.js";import"./MapData-CVCP6a3V.js";import"./EnumLab-s73159Ri.js";import"./GloComm-CRxm1SOw.js";import"./FrmTrack-CHKH1T_D.js";import"./DBAccess-D20YhwGf.js";import"./SysEvent-BqLT0GJ2.js";import"./Collection-DQ0njr-Q.js";import"./PG_Group2Method-BH0XmjII.js";import"./PageBasePanelGroup-CVK01DYr.js";import"./PageBaseGroupNew-DW_6QNYN.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./GroupMethod-PE3ts1gU.js";import"./PCenter-5fP5u_Pz.js";import"./PowerCenter-CvT44Lh2.js";import"./Method-8_UGz3YZ.js";import"./SearchFKEnum-CPGze5W2.js";import"./GPE_ActiveDDL-DXuNd3IO.js";import"./GPEActiveDDLSFTable-BkUue_DQ.js";import"./GPEActiveDDLSelfSetting-DOwilpL4.js";import"./Help-B-ydULcp.js";import"./GPE_AutoFullDLL-Bhk_hLf2.js";import"./GPEAutoFullDLL-BCRb_lrC.js";import"./GPEAutoFullDDLSFTable-BgE-N61s.js";import"./DBRole-Z9VdnkeB.js";import"./RecReadonly-Ci3KOupB.js";import"./GPE_FrmType-BgaeFXzF.js";class hr extends n{constructor(){super("GPE_SearchKey");o(this,"Desc0",`
  #### 帮助
  - 关键字查询是接受用户输入一个关键字，在整个报表的显示列中使用like查询(外键、枚举、数值类型的除外)
  - 关键字搜索提示, 默认为:请输入关键字...
  #### 效果图
  -  ![输入图片说明](/src/resource/CCBill/SearchCond/SearchKey.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 选择特定字段，在报表中根据 like 模糊查询
  #### 配置图
  ![输入图片说明](/src/resource/CCBill/SearchCond/StringSearchKeysetting.png "屏幕截图.png")  
  #### 效果图
  ![输入图片说明](/src/resource/CCBill/SearchCond/StringSearchKey.png "屏幕截图.png")  
  `);this.PageTitle="关键字查询"}AfterSave(t,p){if(t==p)return null}BtnClick(t,p,c){}Init(){this.entity=new s,this.KeyOfEn="IsSearchKey",this.AddGroup("A","关键字查询"),this.Blank("0","不设置","不设置"),this.Blank("1","全部关键字查询",this.Desc0)}}export{hr as GPE_SearchKey};
