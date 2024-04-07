var c=Object.defineProperty;var g=(o,t,e)=>t in o?c(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var s=(o,t,e)=>(g(o,typeof t!="symbol"?t+"":t,e),e);var h=(o,t,e)=>new Promise((r,n)=>{var m=i=>{try{l(e.next(i))}catch(d){n(d)}},S=i=>{try{l(e.throw(i))}catch(d){n(d)}},l=i=>i.done?r(i.value):Promise.resolve(i.value).then(m,S);l((e=e.apply(o,t)).next())});import{G as F}from"./DataType-DpTs4Ny-.js";import{Cond as a,CondAttr as p}from"./Cond-CA0QAfxw.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-CUb8Z-Oh.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./UAC-DLBlKWjS.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./EntityMyPK-D0wMUuTS.js";import"./Entities-4-e8iIgz.js";import"./EntityNoName-C09S8NE-.js";import"./DBAccess-D5vxlfsn.js";import"./Node-2ZXNXprW.js";import"./EntityNodeID-F9BNU81t.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class J extends A{constructor(){super("GPE_CondShenFenStation");s(this,"Desc0",`
  #### 说明
   - 默认为该模式。
   - 提交人员登录部门就是，条件的判断参数.
    `);s(this,"Desc1",`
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
  
  `);s(this,"Desc2",`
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
      `);this.PageTitle="岗位条件人员身份"}Init(){return h(this,null,function*(){this.entity=new a,this.KeyOfEn=p.SpecOperWay;const e=new a(this.PKVal);yield e.Retrieve(),this.AddGroup("A","按发送节点提交人计算"),this.Blank("0","发送人登录部门下所有岗位",this.HelpUn),this.Blank("1","发送人的所有部门的岗位",this.HelpUn),this.Blank("2","发送人选择部门+岗位",this.HelpUn),this.AddGroup("B","按指定节点提交人计算");const r=`SELECT NodeID No,Name FROM WF_Node WHERE FK_Flow='${e.FK_Flow}'`;this.SingleDDLSQL("10","指定节点提交人的使用部门下所有岗位",p.SpecOperPara,this.HelpUn,r,!1),this.SingleDDLSQL("11","指定节点提交人的所有部门的岗位",p.SpecOperPara,this.HelpUn,r,!1);const n="ND"+parseInt(e.FK_Flow)+"Rpt",m=F.SQLOfMapAttrsGener(n);this.AddGroup("C","按表单字段人员计算"),this.SingleDDLSQL("20","字段(参数)人员的主部门下所有的岗位",p.SpecOperPara,this.HelpUn,m,!1),this.SingleDDLSQL("21","字段(参数)人员的所有部门的岗位",p.SpecOperPara,this.HelpUn,m,!1),this.SingleDDLSQL("22","字段(参数)就是岗位编号",p.SpecOperPara,this.HelpUn,m,!1)})}AfterSave(e,r){if(e==r)throw new Error("Method not implemented.")}BtnClick(e,r,n){if(e==r||e===n)throw new Error("Method not implemented.")}}export{J as GPE_CondShenFenStation};
