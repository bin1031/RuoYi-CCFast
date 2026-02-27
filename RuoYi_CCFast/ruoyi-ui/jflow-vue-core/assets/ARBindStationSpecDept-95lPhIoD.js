var u=Object.defineProperty;var S=(r,e,t)=>e in r?u(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var s=(r,e,t)=>S(r,typeof e!="symbol"?e+"":e,t);var p=(r,e,t)=>new Promise((a,o)=>{var l=i=>{try{c(t.next(i))}catch(D){o(D)}},n=i=>{try{c(t.throw(i))}catch(D){o(D)}},c=i=>i.done?a(i.value):Promise.resolve(i.value).then(l,n);c((t=t.apply(r,e)).next())});import{y as d,U as f,h as m}from"./entry/index-D1KiW6Ye-1772173619516.js";import{EntityNodeID as P}from"./EntityNodeID-BY6_fOZc.js";import{NodeStations as I,NodeStation as g}from"./NodeStation-ORT2WcNv.js";import{NodeFormType as N}from"./EnumLab-CsLi93T0.js";import{PageBaseGroupEdit as R}from"./PageBaseGroupEdit-XA5NiGIs.js";import{N as y}from"./BtnLab-B_NsLuN3.js";class A extends R{constructor(){super("GPE_ARDeptModel");s(this,"Help0",`
  #### (上一节点)发送人所有的部门
  - **定义**：使用上一节点发送人所属的所有部门集合，与当前节点绑定的部门集合求交集
  - **计算方式**：系统会查找上一节点发送人所属的所有部门，然后与当前节点绑定的部门集合求交集
  - **适用场景**：需要根据上一节点发送人的部门限定接收人范围的场景
  - **注意事项**：会查找发送人所属的所有部门，不仅仅是登录部门
    `);s(this,"Help1",`
  #### (上一节点)发送人登录部门
  - **定义**：使用上一节点发送人登录的部门，与当前节点绑定的部门集合求交集
  - **计算方式**：系统会使用上一节点发送人登录的部门，然后与当前节点绑定的部门集合求交集
  - **适用场景**：需要根据上一节点发送人登录部门限定接收人范围的场景
  - **注意事项**：只使用发送人登录的部门，不包括其他部门
  `);s(this,"Desc2",`
  #### (上一节点)发送人使用部门
  - **定义**：使用上一节点发送人使用的部门，与当前节点绑定的部门集合求交集
  - **计算方式**：系统会使用上一节点发送人使用的部门，然后与当前节点绑定的部门集合求交集
  - **适用场景**：需要根据上一节点发送人使用部门限定接收人范围的场景
  - **注意事项**：使用的是发送人使用的部门，可能与登录部门不同
  `);s(this,"Desc3",`
  #### (开始节点)发起人使用部门
  - **定义**：使用开始节点发起人使用的部门，与当前节点绑定的部门集合求交集
  - **计算方式**：系统会使用开始节点发起人使用的部门，然后与当前节点绑定的部门集合求交集
  - **适用场景**：需要根据流程发起人使用部门限定接收人范围的场景
  - **注意事项**：使用的是发起人使用的部门，不是当前节点的发送人部门
  `);s(this,"Desc10",`
  #### 指定节点提交人的使用部门
  - **定义**：使用指定节点的提交人使用的部门，与当前节点绑定的部门集合求交集
  - **配置方式**：需要选择指定的节点，系统会使用该节点提交人使用的部门
  - **适用场景**：需要根据指定节点的处理人部门限定接收人范围的场景
  - **注意事项**：使用的是指定节点提交人使用的部门，不是所有部门
  `);s(this,"Desc11",`
  #### 指定节点提交人的所有部门
  - **定义**：使用指定节点的提交人所属的所有部门集合，与当前节点绑定的部门集合求交集
  - **配置方式**：需要选择指定的节点，系统会使用该节点提交人所属的所有部门
  - **适用场景**：需要根据指定节点的处理人所有部门限定接收人范围的场景
  - **注意事项**：会查找指定节点提交人所属的所有部门
  `);s(this,"Desc12",`
  #### 指定节点提交人的主部门
  - **定义**：使用指定节点的提交人的主部门，与当前节点绑定的部门集合求交集
  - **配置方式**：需要选择指定的节点，系统会使用该节点提交人的主部门
  - **适用场景**：需要根据指定节点的处理人主部门限定接收人范围的场景
  - **注意事项**：使用的是指定节点提交人的主部门，不是所有部门
  `);s(this,"Desc20",`
  #### 字段(参数)值是人员编号-主部门
  - **定义**：使用表单字段中人员的主部门，与当前节点绑定的部门集合求交集
  - **配置方式**：需要选择表单字段（该字段存储的是人员编号），系统会查找该人员的主部门
  - **适用场景**：需要根据表单中指定人员的主部门限定接收人范围的场景
  - **注意事项**：字段中存储的必须是人员编号，系统会查找该人员的主部门
  `);s(this,"Desc21",`
  #### 字段(参数)值是人员编号-所有部门
  - **定义**：使用表单字段中人员所属的所有部门集合，与当前节点绑定的部门集合求交集
  - **配置方式**：需要选择表单字段（该字段存储的是人员编号），系统会查找该人员所属的所有部门
  - **适用场景**：需要根据表单中指定人员的所有部门限定接收人范围的场景
  - **注意事项**：字段中存储的必须是人员编号，系统会查找该人员所属的所有部门
  `);s(this,"Desc22",`
  #### 字段(参数)值是部门编号
  - **定义**：表单字段中直接存储的就是部门编号，直接使用该部门与当前节点绑定的部门集合求交集
  - **配置方式**：需要选择表单字段（该字段存储的是部门编号），系统直接使用该部门
  - **适用场景**：表单中直接指定了部门编号，需要直接使用该部门的场景
  - **注意事项**：字段中存储的必须是部门编号，不是部门名称
  `);s(this,"Desc23",`
  #### 系统参数值是部门编号
  - **定义**：使用系统参数中的部门编号，与当前节点绑定的部门集合求交集
  - **配置方式**：需要输入系统参数名称（该参数存储的是部门编号），系统会使用该部门
  - **适用场景**：需要根据系统参数中的部门限定接收人范围的场景
  - **注意事项**：
    - 系统参数需要通过 Flow_SavePara() 方法保存到流程中
    - 系统参数存储在 WF_GenerWorkFlow 表的 AtPara 字段中
    - 参数值必须是部门编号
  `);s(this,"Desc1",`
  #### 说明
   - 指定节点的处理人作为本步骤的身份.
   - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow1.png "屏幕截图")
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi1.png "屏幕截图")
      `);this.PageTitle="部门集合范围"}Init(){return p(this,null,function*(){this.entity=new h,this.KeyOfEn="ARDeptModel";const t=new y(this.PKVal);yield t.Retrieve();const a=t.FK_Flow;this.AddGroup("A","按发送节点发送人计算"),this.Blank("0","(上一节点)发送人所有的部门",this.Help0),this.Blank("1","(上一节点)发送人登录部门",this.Help1),this.Blank("2","(上一节点)发送人使用部门",this.Desc2),this.Blank("3","(开始节点)发起人使用部门",this.Desc3),this.AddGroup("B","按指定节点提交人计算");const o=d.SQLOfNodesAcceptRole(a);this.SelectItemsByList("10","指定节点提交人的使用部门",this.Desc10,!1,o,"ARDeptPara",""),this.SelectItemsByList("11","指定节点提交人的所有部门",this.Desc11,!1,o,"ARDeptPara",""),this.SelectItemsByList("12","指定节点提交人的主部门",this.Desc12,!1,o,"ARDeptPara",""),this.AddGroup("C","按表单字段计算");let l="ND"+Number.parseInt(a)+"Rpt";t.FormType===N.RefOneFrmTree&&(l=t.NodeFrmID);const n=d.SQLOfMapAttrsGener(l);this.SelectItemsByList("20","字段(参数)值是人员编号-主部门",this.Desc20,!1,n,"ARDeptPara",""),this.SelectItemsByList("21","字段(参数)值是人员编号-所有部门",this.Desc21,!1,n,"ARDeptPara",""),this.SelectItemsByList("22","字段(参数)值是部门编号",this.Desc22,!1,n,"ARDeptPara",""),this.SingleTB("23","系统参数值是部门编号","ARDeptPara",this.Desc23,"请输入系统参数")})}AfterSave(t,a){}BtnClick(t,a,o){}}const E=Object.freeze(Object.defineProperty({__proto__:null,GPE_ARDeptModel:A},Symbol.toStringTag,{value:"Module"}));class h extends P{constructor(e){super("TS.WF.ARBindStationSpecDept"),e&&(this.NodeID=e)}get HisUAC(){const e=new f;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new m("WF_Node","按指定的部门集合与设置的角色交集计算");return e.AddTBIntPK("NodeID",0,"节点ID",!0),e.AddTBString("ARDeptModel",null,"部门规则",!1,!1,0,100,100,!0),e.AddTBString("ARDeptPara",null,"参数",!1,!1,0,100,100,!0),e.AddTBString("NodeStations",null,"角色",!0,!1,0,100,100,!0),e.SetPopGroupList("NodeStations",d.srcStationTypes,d.srcStations,!0,"800px","500px","选择角色","icon-people","1"),e.AddDDLSysEnum("DGModel56",0,"递归模式",!0,!0,"DGModel56","@0=递归并累加@1=递归不累加@2=不递归",`
    #### 帮助
    - 指定的部门集合递归模式.
    - 0=递归并累加,递归到根节点,并把找到的人累加起来.
    - 1=递归不累加,向根节点递归,如果找到人,就不在递归了.
    - 2=不递归, 仅仅按照指定的部门寻找.
    `,!0),e.AddTBString("ARDeptPara",null,"参数",!1,!1,0,100,100,!0),e.AddTBAtParas(4e3),e.ParaFields=",ARDeptModel,ARDeptPara,DGModel56,",e.AddRM_GPE(new A,"icon-drop"),this._enMap=e,this._enMap}afterUpdate(){return p(this,null,function*(){return yield new I().Delete("FK_Node",this.NodeID),typeof this.NodeStations!="string"||this.NodeStations.split(",").forEach(a=>p(this,null,function*(){const o=new g;o.FK_Node=this.NodeID,o.FK_Station=a,o.MyPK=this.NodeID+"_"+a,yield o.Insert()})),Promise.resolve(!0)})}}const L=Object.freeze(Object.defineProperty({__proto__:null,ARBindStationSpecDept:h},Symbol.toStringTag,{value:"Module"}));export{h as A,A as G,E as a,L as b};
