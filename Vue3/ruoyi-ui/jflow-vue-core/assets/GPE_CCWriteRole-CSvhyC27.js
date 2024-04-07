var p=Object.defineProperty;var s=(r,o,t)=>o in r?p(r,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[o]=t;var i=(r,o,t)=>(s(r,typeof o!="symbol"?o+"":o,t),t);import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-CUb8Z-Oh.js";import{Node as d,NodeAttr as c}from"./Node-2ZXNXprW.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./DataType-DpTs4Ny-.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Help-B-ydULcp.js";import"./UAC-DLBlKWjS.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./EntityNodeID-F9BNU81t.js";import"./Entities-4-e8iIgz.js";class S extends n{constructor(){super("GPE_CCWriteRole");i(this,"Desc0",`
  #### 说明
  - 显示在抄送列表.
  - 抄送是一个单独功能页面.
  #### 关于待办的分类
  - 待办有如下类别: 发送的、退回的、抄送的、移交的、加签的
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/AttrNode/CCRole/Img/cc.png "屏幕截图")
 `);i(this,"Desc1",`
  #### 说明
  - 出现了抄送的工作让其与待办放在一起,待办理表里也可以查看抄送信息.
  #### 关于待办的分类
  - 待办有如下类别: 发送的、退回的、抄送的、移交的、加签的
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/AttrNode/CCRole/Img/todolist.png "屏幕截图")
 `);i(this,"Desc2",`
  #### 说明
  - 抄送的信息显示在待办与抄送列表都存在.
  #### 关于待办的分类
  - 待办有如下类别: 发送的、退回的、抄送的、移交的、加签的
  `);this.PageTitle="抄送写入规则"}Init(){this.entity=new d,this.KeyOfEn=c.CCWriteTo,this.AddGroup("A","+抄送写入规则"),this.Blank("0","写入抄送列表",this.Desc0),this.Blank("1","写入待办",this.Desc1),this.Blank("2","写入待办+抄送列表",this.Desc2)}AfterSave(t,e){if(t==e)throw new Error("Method not implemented.")}BtnClick(t,e,m){if(t==e||t===m)throw new Error("Method not implemented.")}}export{S as GPE_CCWriteRole};
