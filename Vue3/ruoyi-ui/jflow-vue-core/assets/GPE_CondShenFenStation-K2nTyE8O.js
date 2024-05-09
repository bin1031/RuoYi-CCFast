var c=Object.defineProperty;var g=(r,t,e)=>t in r?c(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var m=(r,t,e)=>(g(r,typeof t!="symbol"?t+"":t,e),e);var d=(r,t,e)=>new Promise((i,p)=>{var s=o=>{try{l(e.next(o))}catch(a){p(a)}},S=o=>{try{l(e.throw(o))}catch(a){p(a)}},l=o=>o.done?i(o.value):Promise.resolve(o.value).then(s,S);l((e=e.apply(r,t)).next())});import{G as F}from"./entry/index-BSHCvnYS-1715227668914.js";import{Cond as h,CondAttr as n}from"./Cond-CZmoV0t6.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-Bitqs7Cb.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./UAC-BLq0l7mQ.js";import"./Map-DaJJGl-W.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./EntityNoName-0NWMTgM7.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";import"./DBAccess-Doz6vvk5.js";import"./Node-Bhlxd_Co.js";import"./EntityNodeID-DygLI5Aj.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-BJaEdL3h.js";import"./Help-B-ydULcp.js";class V extends A{constructor(){super("GPE_CondShenFenStation");m(this,"Desc0",`
  #### 说明
   - 默认为该模式。
   - 提交人员登录部门就是，条件的判断参数.
    `);m(this,"Desc1",`
  #### 说明
   - 指定节点的处理人作为本步骤的身份。
   - 如下图，设备维修申请人，为公司不同部门，当设备部人员检查后，认定该设备可以维护并给出报价，这时审批权就交还给申请部门的领导。
   - 那么在转向条件就设置为按角色选择，也就是把各部门领导角色的人选择出来，再确认申请人的部门，这样，具有审批权的接收人就是申请人的部门领导。
  #### 流程图
  ![输入图片说明](/resource/WF/Admin/Cond2020/Img/CondShenFenModel.png "屏幕截图")
  #### 配置图
  - 选择新增方向条件
  ![输入图片说明](/resource/WF/Admin/Cond2020/Img/CondShenFenModelSetting.png "屏幕截图")
  - 选择人员身份
  ![输入图片说明](/resource/WF/Admin/Cond2020/Img/CondShenFenModelSetting2.png "屏幕截图")
  
  `);m(this,"Desc2",`
  #### 说明
  - 选择的字段存储的是作为人员身份(该字段里存储的是账号)
  - 指定节点表单的字段作为本步骤的本步骤的身份。
  - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow2.png "屏幕截图")
  #### 表单图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingBiaodan2.png "屏幕截图")
  #### 配置图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi2.png "屏幕截图")
      `);this.PageTitle="岗位条件人员身份"}Init(){return d(this,null,function*(){this.entity=new h,this.KeyOfEn=n.SpecOperWay;const e=new h(this.PKVal);yield e.Retrieve(),this.AddGroup("A","按发送节点提交人计算"),this.Blank("0","发送人登录部门下所有岗位",this.HelpUn),this.Blank("1","发送人的所有部门的岗位",this.HelpUn),this.Blank("2","发送人选择部门+岗位",this.HelpUn),this.AddGroup("B","按指定节点提交人计算");const i=`SELECT NodeID No,Name FROM WF_Node WHERE FK_Flow='${e.FK_Flow}'`;this.SingleDDLSQL("10","指定节点提交人的使用部门下所有岗位",n.SpecOperPara,this.HelpUn,i,!1),this.SingleDDLSQL("11","指定节点提交人的所有部门的岗位",n.SpecOperPara,this.HelpUn,i,!1),this.SingleDDLSQL("24","指定节点提交人的使用部门所使用的岗位",n.SpecOperPara,this.HelpUn,i,!1);const p="ND"+parseInt(e.FK_Flow)+"Rpt",s=F.SQLOfMapAttrsGener(p);this.AddGroup("C","按表单字段人员计算"),this.SingleDDLSQL("20","字段(参数)人员的主部门下所有的岗位",n.SpecOperPara,this.HelpUn,s,!1),this.SingleDDLSQL("21","字段(参数)人员的所有部门的岗位",n.SpecOperPara,this.HelpUn,s,!1),this.SingleDDLSQL("22","字段(参数)就是岗位编号",n.SpecOperPara,this.HelpUn,s,!1)})}AfterSave(e,i){if(e==i)throw new Error("Method not implemented.")}BtnClick(e,i,p){if(e==i||e===p)throw new Error("Method not implemented.")}}export{V as GPE_CondShenFenStation};
