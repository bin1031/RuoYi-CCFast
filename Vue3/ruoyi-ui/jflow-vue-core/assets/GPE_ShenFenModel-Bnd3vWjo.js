var d=Object.defineProperty;var A=(o,t,e)=>t in o?d(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var p=(o,t,e)=>(A(o,typeof t!="symbol"?t+"":t,e),e);var h=(o,t,e)=>new Promise((r,n)=>{var m=i=>{try{c(e.next(i))}catch(l){n(l)}},F=i=>{try{c(e.throw(i))}catch(l){n(l)}},c=i=>i.done?r(i.value):Promise.resolve(i.value).then(m,F);c((e=e.apply(o,t)).next())});import{G as g}from"./DataType-Co6YmCWq.js";import{PageBaseGroupEdit as S}from"./PageBaseGroupEdit-DMFJHAQk.js";import{Node as a,NodeAttr as s}from"./Node-DfSEIlHf.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./UAC-VFI77870.js";import"./Map-CV7g1c7m.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./Entities-Cvq59Y9g.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./EntityNodeID-BPeB02RG.js";class U extends S{constructor(){super("GPE_ShenFenModel");p(this,"Desc3",`
  #### 说明
   - 获取当前人员信息的是按照指定的部门与指定的角色的交集计算.
   - 指定的部门是从流程表单的字段获取的.
   - 流程的系统参数存储在 表:WF_GenerWorkFlow 字段: AtPara 中.
   #### 其他
   - 表单ID:  NDxxxRpt, 字段存储在 Sys_MapAttr 表.
    `);p(this,"Desc4",`
  #### 说明
   - 获取当前人员信息的是按照指定的部门与指定的角色的交集计算.
   - 指定的部门是从ccbpm的系统参数获取的.
   - 在流程运行的过程中系统参数，是通过 Flow_SavePara() 的方法保存到ccbpm中的.
   - 流程的系统参数存储在 表:WF_GenerWorkFlow 字段:AtPara 中.
   #### 其他
   - 请阅读ccbpm的接口方法，保存参数.

    `);p(this,"Desc0",`
  #### 说明
   - 上一步的发送人作为接收人。
   - 默认为该模式。
    `);p(this,"Desc1",`
  #### 说明
   - 指定节点的处理人作为本步骤的身份.
   - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow1.png "屏幕截图")
  #### 配置图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi1.png "屏幕截图")
      `);p(this,"Desc2",`
  #### 说明
  - 选择的字段存储的是作为人员身份(该字段里存储的是账号)
  - 指定节点表单的字段作为本步骤的本步骤的身份.
  - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow2.png "屏幕截图")
  #### 表单图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingBiaodan2.png "屏幕截图")
  #### 配置图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi2.png "屏幕截图")
      `);this.PageTitle="人员身份规则"}Init(){return h(this,null,function*(){this.entity=new a,this.KeyOfEn=s.ShenFenModel,this.AddGroup("A","按组织结构绑定"),this.Blank("0"," 当前人员的身份（默认）",this.Desc0);const e=new a(this.PKVal);yield e.Retrieve();const r=e.FK_Flow;this.SelectItemsByList("1","指定节点的人员身份",this.Desc1,!1,`SELECT NodeID No,Name FROM WF_Node WHERE FK_Flow='${r}' `,s.ShenFenVal);const n="ND"+parseInt(e.FK_Flow)+"Rpt";let m=g.SQLOfMapAttrsGener(n);m=m.replace("MyPK","KeyOfEn"),this.SelectItemsByList("2","按表单字段值(人员编号)作为人员身份",this.Desc2,!1,m,s.ShenFenVal),this.SelectItemsByList("3","按表单字段值(部门编号)作为人员身份",this.Desc3,!1,m,s.ShenFenVal),this.SingleTB("4","按系统参数(部门编号)作为人员身份",s.ShenFenVal,this.Desc4,"请输入系统参数")})}AfterSave(e,r){if(e==r)throw new Error("Method not implemented.")}BtnClick(e,r,n){if(e==r||e===n)throw new Error("Method not implemented.")}}export{U as GPE_ShenFenModel};
