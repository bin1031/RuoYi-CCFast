var p=Object.defineProperty;var s=(r,o,t)=>o in r?p(r,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[o]=t;var i=(r,o,t)=>(s(r,typeof o!="symbol"?o+"":o,t),t);import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-Bitqs7Cb.js";import{Node as d,NodeAttr as c}from"./Node-Bhlxd_Co.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-BJaEdL3h.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Help-B-ydULcp.js";import"./UAC-BLq0l7mQ.js";import"./Map-DaJJGl-W.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./EntityNoName-0NWMTgM7.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";import"./EntityNodeID-DygLI5Aj.js";class K extends n{constructor(){super("GPE_CCWriteRole");i(this,"Desc0",`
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
  `);this.PageTitle="抄送写入规则"}Init(){this.entity=new d,this.KeyOfEn=c.CCWriteTo,this.AddGroup("A","+抄送写入规则"),this.Blank("0","写入抄送列表",this.Desc0),this.Blank("1","写入待办",this.Desc1),this.Blank("2","写入待办+抄送列表",this.Desc2)}AfterSave(t,e){if(t==e)throw new Error("Method not implemented.")}BtnClick(t,e,m){if(t==e||t===m)throw new Error("Method not implemented.")}}export{K as GPE_CCWriteRole};
