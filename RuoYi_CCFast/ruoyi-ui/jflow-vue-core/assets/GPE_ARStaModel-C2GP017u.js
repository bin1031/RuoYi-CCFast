var h=Object.defineProperty;var u=(o,e,t)=>e in o?h(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var a=(o,e,t)=>u(o,typeof e!="symbol"?e+"":e,t);var l=(o,e,t)=>new Promise((r,s)=>{var c=n=>{try{p(t.next(n))}catch(A){s(A)}},i=n=>{try{p(t.throw(n))}catch(A){s(A)}},p=n=>n.done?r(n.value):Promise.resolve(n.value).then(c,i);p((t=t.apply(o,e)).next())});import{U as D,h as f,y as d}from"./entry/index-D1KiW6Ye-1772173619516.js";import{EntityNodeID as m}from"./EntityNodeID-BY6_fOZc.js";import{PageBaseGroupEdit as I}from"./PageBaseGroupEdit-XA5NiGIs.js";import{N}from"./BtnLab-B_NsLuN3.js";import{NodeDepts as P,NodeDept as R}from"./NodeDept-q8TL2loO.js";class S extends m{constructor(e){super("TS.WF.ARBindStationSpecSta"),e&&(this.NodeID=e)}get HisUAC(){const e=new D;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new f("WF_Node","按指定的岗位集合与设置的部门交集计算");return e.AddTBIntPK("NodeID",0,"节点ID",!0),e.AddTBString("ARStaModel",null,"部门规则",!1,!1,0,100,100,!0),e.AddTBString("ARStaPara",null,"参数",!1,!1,0,100,100,!0),e.AddTBString("NodeDepts",null,"部门",!0,!1,0,500,100,!0),e.SetPopTree("NodeDepts",d.srcDepts,d.srcDeptRoot,!0,"300px","500px","选择部门","icon-people"),e.AddTBAtParas(4e3),e.ParaFields=",ARStaModel,ARStaPara,",e.AddRM_GPE(new g,"icon-drop"),this._enMap=e,this._enMap}afterUpdate(){return l(this,null,function*(){return yield new P().Delete("FK_Node",this.NodeID),typeof this.NodeDepts!="string"||this.NodeDepts.split(",").forEach(r=>l(this,null,function*(){const s=new R;s.FK_Node=this.NodeID,s.FK_Dept=r,s.MyPK=this.NodeID+"_"+r,yield s.Insert()})),Promise.resolve(!0)})}}const G=Object.freeze(Object.defineProperty({__proto__:null,ARBindStationSpecSta:S},Symbol.toStringTag,{value:"Module"}));class g extends I{constructor(){super("GPE_ARStaModel");a(this,"Help0",`
  #### 发送人所有的角色
  - **定义**：使用发送人所属的所有角色集合，与当前节点绑定的角色集合求交集
  - **计算方式**：系统会查找发送人所属的所有角色，然后与当前节点绑定的角色集合求交集
  - **适用场景**：需要根据发送人的角色限定接收人范围的场景
  - **注意事项**：会查找发送人所属的所有角色，不仅仅是登录部门的角色
    `);a(this,"Help1",`
  #### 发送人使用的角色
  - **定义**：使用发送人登录部门下的角色集合，与当前节点绑定的角色集合求交集
  - **计算方式**：系统会查找发送人登录部门下的角色，然后与当前节点绑定的角色集合求交集
  - **适用场景**：需要根据发送人登录部门的角色限定接收人范围的场景
  - **注意事项**：只查找发送人登录部门的角色，不包括其他部门的角色
  `);a(this,"Desc10",`
  #### 指定节点提交人的使用角色
  - **定义**：使用指定节点的提交人使用的角色集合，与当前节点绑定的角色集合求交集
  - **配置方式**：需要选择指定的节点，系统会使用该节点提交人使用的角色
  - **适用场景**：需要根据指定节点的处理人角色限定接收人范围的场景
  - **注意事项**：使用的是指定节点提交人使用的角色，不是所有角色
  `);a(this,"Desc11",`
  #### 指定节点提交人的所有角色
  - **定义**：使用指定节点的提交人所属的所有角色集合，与当前节点绑定的角色集合求交集
  - **配置方式**：需要选择指定的节点，系统会使用该节点提交人所属的所有角色
  - **适用场景**：需要根据指定节点的处理人所有角色限定接收人范围的场景
  - **注意事项**：会查找指定节点提交人所属的所有角色
  `);a(this,"Desc20",`
  #### 字段(参数)值是人员编号-所有角色
  - **定义**：使用表单字段中人员所属的所有角色集合，与当前节点绑定的角色集合求交集
  - **配置方式**：需要选择表单字段（该字段存储的是人员编号），系统会查找该人员所属的所有角色
  - **适用场景**：需要根据表单中指定人员的所有角色限定接收人范围的场景
  - **注意事项**：字段中存储的必须是人员编号，系统会查找该人员所属的所有角色
  `);a(this,"Desc21",`
  #### 字段(参数)值是角色编号
  - **定义**：表单字段中直接存储的就是角色编号，直接使用该角色与当前节点绑定的角色集合求交集
  - **配置方式**：需要选择表单字段（该字段存储的是角色编号），系统直接使用该角色
  - **适用场景**：表单中直接指定了角色编号，需要直接使用该角色的场景
  - **注意事项**：字段中存储的必须是角色编号，不是角色名称
  `);a(this,"Desc1",`
  #### 说明
   - 指定节点的处理人作为本步骤的身份.
   - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow1.png "屏幕截图")
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi1.png "屏幕截图")
      `);a(this,"Desc2",`
  #### 说明
  - 选择的字段存储的是作为人员身份(该字段里存储的是账号)
  - 指定节点表单的字段作为本步骤的本步骤的身份.
  - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow2.png "屏幕截图")
  #### 表单图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingBiaodan2.png "屏幕截图")
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi2.png "屏幕截图")
      `);this.PageTitle="角色集合范围"}Init(){return l(this,null,function*(){this.entity=new S,this.KeyOfEn="ARStaModel";const t=new N(this.PKVal);yield t.Retrieve();const r=t.FK_Flow;this.AddGroup("A","按发送节点发送人计算"),this.Blank("0","发送人所有的角色",this.Help0),this.Blank("1","发送人使用的角色",this.Help1),this.AddGroup("B","按指定节点提交人计算");const s=d.SQLOfNodesOfFlow(r);this.SelectItemsByList("10","指定节点提交人的使用角色",this.Desc10,!1,s,"ARStaPara",""),this.SelectItemsByList("11","指定节点提交人的所有角色",this.Desc11,!1,s,"ARStaPara",""),this.AddGroup("C","按表单字段计算");const c="ND"+parseInt(r)+"Rpt",i=d.SQLOfMapAttrsGener(c);this.SelectItemsByList("20","字段(参数)值是人员编号-所有角色",this.Desc20,!1,i,"ARStaPara",""),this.SelectItemsByList("21","字段(参数)值是角色编号",this.Desc21,!1,i,"ARStaPara","")})}AfterSave(t,r){}BtnClick(t,r,s){}}const T=Object.freeze(Object.defineProperty({__proto__:null,GPE_ARStaModel:g},Symbol.toStringTag,{value:"Module"}));export{S as A,g as G,G as a,T as b};
