var p=Object.defineProperty;var l=(i,r,t)=>r in i?p(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var m=(i,r,t)=>(l(i,typeof r!="symbol"?r+"":r,t),t);import{FrmNode as s,FrmNodeAttr as S}from"./FrmNode-DcG4tmIO.js";import{GloComm as g}from"./GloComm-DQxw9lJE.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-6O7bUXcT.js";import{GPNReturnObj as F,GPNReturnType as d}from"./PageBaseGroupNew-DfUdnV5x.js";import"./UAC-CDxo8lnT.js";import"./entry/index-CQmH7rRW-1713343369009.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Map-R7LKWN_C.js";import"./Attrs-BfoAXiGu.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-D4WUbkqR.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-Dz9IKQHU.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-CewCwZkY.js";import"./Attr-BHMeXQ49.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-5S60Bf7R.js";import"./EnMapExt-CUbHpOJ7.js";import"./EntityMyPK-DhpZMrPv.js";import"./Entities-Dh922teF.js";import"./EntityNoName-Dlr8WPKc.js";import"./BSEntity-BP3vbkx3.js";import"./Events-D9tOL1Ad.js";import"./FrmTrack-V1rmfEvX.js";import"./DBAccess-BDE-304E.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class J extends A{constructor(){super("GPE_FrmCtrlSln");m(this,"Desc0",`
  #### 帮助
   - 视频教程: https://drive.weixin.qq.com/s?k=AOsAZQczAAYgmfqbFS
   - 定义: 表单权限方案就是，一个表单在不同的节点上，需要控制不同的权限，我们称为表单权限方案.
   - 比如: 开始节点可编辑，第2个节点只读，第3个节点部门字段可编辑. 这样的场景，可以使用权限方案来定义.
   #### 默认方案
   - 按照在设计表单时的表单权限, 呈现给操作者.

  #### 参考流程
   - 演示流程: 014.立项审批流程.
   - 该流程绑定多个表单,在每个节点，绑定的表单权限不同。
     1401节点，绑定的表单为默认方案，可以编辑。
     1402节点，绑定的表单为只读方案，接收人只可以查看表单，不可以对表单字段内容进行编辑。
     1403节点，绑定的表单为自定义表单权限，接收人可以根据设定的表单元素对表单进行编辑，包括表单内的字段，从表，附件等。
     1404节点，绑定的表单位为只读方案。
  #### 配置图
   - ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Sln5/Img/FrmCtrlSlnSetting1.png "屏幕截图.png") 
   - ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Sln5/Img/FrmCtrlSlnSetting4.png "屏幕截图.png")     
   - ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Sln5/Img/FrmCtrlSlnSetting2.png "屏幕截图.png")   
   - ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Sln5/Img/FrmCtrlSlnSetting3.png "屏幕截图.png")   
    `);m(this,"Desc1",`
  #### 帮助
   - 视频教程: https://drive.weixin.qq.com/s?k=AOsAZQczAAYgmfqbFS
   - 只读：表单元素只有只读功能，不能修改数据。
   - 场景: 项目申报流程中，第1个节点填写申报单、第2个节点评审委员评审，就不可以编辑表单,我们就设置只读方案.

      `);m(this,"Desc2",`
  #### 帮助
   - 自定义：对于表单里的每个元素，可以进行个性化的设置。
   - 可以自定义的元素: 基本字段、组件、从表、一般附件、图片附件.
   - 
  #### 配置图
   -  ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Sln5/Img/FrmCtrlSlnSetting.png "屏幕截图.png") 
      `);this.PageTitle="表单权限方案"}Init(){this.entity=new s,this.KeyOfEn=S.FrmSln,this.AddGroup("A","表单权限方案"),this.Blank("0","默认方案",this.Desc0),this.Blank("1","只读方案",this.Desc1),this.Blank("2","自定义表单元素权限",this.Desc1),this.Btns=[{pageNo:"2",list:["设置权限"]}]}AfterSave(t,o){if(t==o)throw new Error("Method not implemented.")}BtnClick(t,o,n){if(t=="2"&&n==="设置权限"){const e=g.UrlEn("TS.AttrNode.FrmNodeCtrlSln",this.entity.PKVal);return new F(d.OpenUrlByDrawer75,e,"设置权限")}}}export{J as GPE_FrmCtrlSln};
