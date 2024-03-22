var p=Object.defineProperty;var s=(r,o,t)=>o in r?p(r,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[o]=t;var i=(r,o,t)=>(s(r,typeof o!="symbol"?o+"":o,t),t);import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-BS6iQcqG.js";import{Node as d,NodeAttr as c}from"./Node-CAUAMIBI.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Help-B-ydULcp.js";import"./UAC-CQQW0w-B.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityNodeID-DXloSGM-.js";import"./Entities-B_wY8bsy.js";class S extends n{constructor(){super("GPE_CCWriteRole");i(this,"Desc0",`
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
