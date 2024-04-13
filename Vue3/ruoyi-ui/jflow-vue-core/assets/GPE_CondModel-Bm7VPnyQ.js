var s=Object.defineProperty;var d=(r,t,o)=>t in r?s(r,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):r[t]=o;var i=(r,t,o)=>(d(r,typeof t!="symbol"?t+"":t,o),o);import{GloComm as c}from"./GloComm-Bf03pjTs.js";import{Node as h,NodeAttr as p}from"./Node-DfSEIlHf.js";import{PageBaseGroupEdit as l}from"./PageBaseGroupEdit-DMFJHAQk.js";import{GPNReturnObj as g,GPNReturnType as u}from"./PageBaseGroupNew-C_RT4dOi.js";import"./FrmTrack-Crc_RKAG.js";import"./UAC-VFI77870.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./Map-CV7g1c7m.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-Co6YmCWq.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./Entities-Cvq59Y9g.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./DBAccess-CKvFHTuI.js";import"./EntityNodeID-BPeB02RG.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class L extends l{constructor(){super("GPE_CondModel");i(this,"Desc0",` 
  #### 帮助
   - 该模式需要为每一跟连接线设置方向条件。
   - ccbpm在发送的时候会检查这些条件,如果条件成立就转向这个节点。
   - 该模式是让ccbpm自动为您计算要发送到的节点。
  #### 效果图
   - ![输入图片说明](/resource/WF/Admin/Img/CondModel0.png "屏幕截图.png")
   - 请在右边要到达的节点设置方向条件。
   `);i(this,"Desc1",`
  #### 帮助
   - 视频教程: https://drive.weixin.qq.com/s?k=AOsAZQczAAYgmfqbFS
   - 用户发送的时候，在发送按钮旁边有一个下拉框，该下拉框是ccbpm为您计算出来的可以发送到的节点。
   - 由操作者来决定要发送到那个节点上去。
   - 如果您选择的节点的接收人规则是由上一步发送人员来选择的，系统就会弹出接受人按钮。
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/Img/CondModel1.png "屏幕截图.png") 
  
  `);i(this,"Desc2",`
  #### 帮助
   - 该模式多用于分合流节点。
   - 在异表单的合流节点上配置该模式，合流节点的操作员发送后，就转到该页面上，选择到达的节点。

   #### 图例
   - ![输入图片说明](/resource/WF/Admin/Img/CondModel2.png "屏幕截图.png") 
   - 也可以用于协作模式下的节点,到达的节点是需要最后一个人审核,由最后一个人选择到达的节点与接受人。
  `);i(this,"Desc3",`
  #### 帮助
   - 用户发送的时候，在发送按钮有选择按钮，是ccbpm为您计算出来的可以发送到的节点。
   - 是由操作者来决定要发送到那个节点上去。
   - 如果您选择的节点的接收人规则是由上一步发送人员来选择的，系统就会弹出接受人按钮。 
  
  `);this.PageTitle="转向规则"}Init(){this.entity=new h,this.KeyOfEn="CondModel",this.Icon="icon-directions",this.Btns=[{pageNo:"0",list:["优先级"]}],this.AddGroup("A","自动计算"),this.Blank("0","由连接线条件控制",this.Desc0),this.AddGroup("B","主观选择"),this.SingleCheckBox("2","下拉框模式","退回节点是否现在工具栏?",p.IsShowReturnNodeInToolbar,this.Desc1),this.SingleCheckBox("3","按钮模式","退回节点是否现在工具栏?",p.IsShowReturnNodeInToolbar,this.Desc3),this.Blank("1"," 发送后手工选择到达节点与接受人",this.Desc2)}AfterSave(o,e){if(o==e)throw new Error("Method not implemented.")}BtnClick(o,e,m){if(m=="优先级"){this.RefPKVal;const n=c.UrlEn("TS.WF.Template.NodeDir",this.entity.NodeID);return new g(u.OpenUrlByDrawer75,n)}if(o==e||o===m)throw new Error("Method not implemented.")}}export{L as GPE_CondModel};
