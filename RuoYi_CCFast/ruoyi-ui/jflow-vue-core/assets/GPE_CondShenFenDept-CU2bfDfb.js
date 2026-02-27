var S=Object.defineProperty;var D=(r,s,e)=>s in r?S(r,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[s]=e;var t=(r,s,e)=>D(r,typeof s!="symbol"?s+"":s,e);var h=(r,s,e)=>new Promise((n,a)=>{var o=c=>{try{p(e.next(c))}catch(l){a(l)}},g=c=>{try{p(e.throw(c))}catch(l){a(l)}},p=c=>c.done?n(c.value):Promise.resolve(c.value).then(o,g);p((e=e.apply(r,s)).next())});import{y as m}from"./entry/index-D1KiW6Ye-1772173619516.js";import{Cond as d,CondAttr as i}from"./Cond-fzVhKTWb.js";import{PageBaseGroupEdit as F}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./BtnLab-B_NsLuN3.js";import"./EntityNodeID-BY6_fOZc.js";import"./Help-D0bDMZWg.js";class w extends F{constructor(){super("GPE_CondShenFenDept");t(this,"Desc0",`
  #### 发送人登录的部门
  - **定义**：默认为该模式，以发送人登录的部门作为条件的判断参数
  - **计算方式**：系统会使用发送人当前登录的部门作为条件判断的基础
  - **适用场景**：需要根据发送人所在部门计算审批人的场景
  - **注意事项**：部门信息来自发送人的登录部门，不是主部门
    `);t(this,"Desc1",`
  #### 发送人的所有部门
  - **定义**：以发送人所属的所有部门作为条件的判断参数
  - **计算方式**：系统会使用发送人所属的所有部门作为条件判断的基础
  - **适用场景**：发送人可能属于多个部门，需要查找所有部门的场景
  - **注意事项**：会查找发送人所属的所有部门，不仅仅是登录部门
  #### 应用场景示例
  - 如下图，设备维修申请人，为公司不同部门，当设备部人员检查后，认定该设备可以维护并给出报价，这时审批权就交还给申请部门的领导
  - 那么在转向条件就设置为按角色选择，也就是把各部门领导角色的人选择出来，再确认申请人的部门，这样，具有审批权的接收人就是申请人的部门领导
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/Cond2020/Img/CondShenFenModel.png "屏幕截图")
  #### 配置图
  - 选择新增方向条件
  ![输入图片说明](./resource/WF/Admin/Cond2020/Img/CondShenFenModelSetting.png "屏幕截图")
  - 选择人员身份
  ![输入图片说明](./resource/WF/Admin/Cond2020/Img/CondShenFenModelSetting2.png "屏幕截图")
      `);t(this,"Desc2",`
  #### 发送人使用的部门
  - **定义**：以发送人使用的部门作为条件的判断参数
  - **计算方式**：系统会使用发送人当前使用的部门作为条件判断的基础
  - **适用场景**：需要根据发送人使用的部门计算审批人的场景
  - **注意事项**：使用的是发送人的使用部门，可能与登录部门不同
      `);t(this,"Desc3",`
  #### 发送人使用部门的父级
  - **定义**：以发送人使用部门的父级部门作为条件的判断参数
  - **计算方式**：系统会查找发送人使用部门的上级部门作为条件判断的基础
  - **适用场景**：需要根据发送人部门的上级部门计算审批人的场景
  - **注意事项**：查找的是使用部门的父级部门，如果不存在父级则可能报错
    `);t(this,"Desc10",`
  #### 指定节点提交人的使用部门
  - **定义**：以指定节点的提交人使用的部门作为条件的判断参数
  - **配置方式**：需要选择指定的节点，系统会使用该节点提交人使用的部门
  - **适用场景**：需要根据指定节点的处理人部门计算审批人的场景
  - **注意事项**：使用的是指定节点提交人的使用部门，不是登录部门
  `);t(this,"Desc11",`
  #### 指定节点提交人的所有部门
  - **定义**：以指定节点的提交人所属的所有部门作为条件的判断参数
  - **配置方式**：需要选择指定的节点，系统会使用该节点提交人所属的所有部门
  - **适用场景**：指定节点的处理人可能属于多个部门，需要查找所有部门的场景
  - **注意事项**：会查找指定节点提交人所属的所有部门
  `);t(this,"Desc12",`
  #### 指定节点提交人的主部门
  - **定义**：以指定节点的提交人的主部门作为条件的判断参数
  - **配置方式**：需要选择指定的节点，系统会使用该节点提交人的主部门
  - **适用场景**：需要根据指定节点的处理人主部门计算审批人的场景
  - **注意事项**：使用的是指定节点提交人的主部门，不是所有部门
  `);t(this,"Desc20",`
  #### 字段(参数)值是人员编号-主部门
  - **定义**：以表单字段中人员的主部门作为条件的判断参数
  - **配置方式**：需要选择表单字段（该字段存储的是人员编号），系统会查找该人员的主部门
  - **适用场景**：需要根据表单中指定人员的主部门计算审批人的场景
  - **注意事项**：字段中存储的必须是人员编号，系统会查找该人员的主部门
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow2.png "屏幕截图")
  #### 表单图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingBiaodan2.png "屏幕截图")
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi2.png "屏幕截图")
      `);t(this,"Desc21",`
  #### 字段(参数)值是人员编号-所有部门
  - **定义**：以表单字段中人员所属的所有部门作为条件的判断参数
  - **配置方式**：需要选择表单字段（该字段存储的是人员编号），系统会查找该人员所属的所有部门
  - **适用场景**：表单中指定人员可能属于多个部门，需要查找所有部门的场景
  - **注意事项**：字段中存储的必须是人员编号，系统会查找该人员所属的所有部门
      `);t(this,"Desc22",`
  #### 字段(参数)值是部门编号
  - **定义**：表单字段中直接存储的就是部门编号，直接使用该部门作为判断参数
  - **配置方式**：需要选择表单字段（该字段存储的是部门编号），系统直接使用该部门
  - **适用场景**：表单中直接指定了部门编号，需要直接使用该部门的场景
  - **注意事项**：字段中存储的必须是部门编号，不是部门名称
      `);t(this,"Desc23",`
  #### 系统参数值是部门编号
  - **定义**：以系统参数中的部门编号作为条件的判断参数
  - **配置方式**：需要输入系统参数名称（该参数存储的是部门编号），系统会使用该部门
  - **适用场景**：需要根据系统参数中的部门计算审批人的场景
  - **注意事项**：
    - 系统参数需要通过 Flow_SavePara() 方法保存到流程中
    - 系统参数存储在 WF_GenerWorkFlow 表的 AtPara 字段中
    - 参数值必须是部门编号
  #### 其他说明
  - 获取当前人员信息是按照指定的部门与指定的角色的交集计算
  - 指定的部门是从ccbpm的系统参数获取的
  - 在流程运行的过程中系统参数，是通过 Flow_SavePara() 的方法保存到ccbpm中的
  - 流程的系统参数存储在 表:WF_GenerWorkFlow 字段:AtPara 中
  - 请阅读ccbpm的接口方法，保存参数
    `);this.PageTitle="人员身份"}Init(){return h(this,null,function*(){this.entity=new d,this.KeyOfEn=i.SpecOperWay;const e=new d(this.PKVal);yield e.Retrieve(),this.AddGroup("A","按发送节点提交人计算"),this.Blank("0"," 发送人登录的部门",this.Desc0),this.Blank("1"," 发送人的所有部门",this.Desc1),this.Blank("2"," 发送人使用的部门",this.Desc2),this.Blank("3"," 发送人使用部门的父级",this.Desc3),this.AddGroup("B","按指定节点提交人计算");const n=m.SQLOfNodesOfFlow(e.FK_Flow);this.SelectItemsByList("10","指定节点提交人的使用部门",this.Desc10,!1,n,i.SpecOperPara,"Tag1"),this.SelectItemsByList("11","指定节点提交人的所有部门",this.Desc11,!1,n,i.SpecOperPara,"Tag1"),this.SelectItemsByList("12","指定节点提交人的主部门",this.Desc12,!1,n,i.SpecOperPara,"Tag1"),this.AddGroup("C","按表单字段人员计算");const a="ND"+parseInt(e.FK_Flow)+"Rpt",o=m.SQLOfMapAttrsGener(a);this.SelectItemsByList("20","字段(参数)值是人员编号-主部门",this.Desc20,!1,o,i.SpecOperPara,"Tag1"),this.SelectItemsByList("21","字段(参数)值是人员编号-所有部门",this.Desc21,!1,o,i.SpecOperPara,"Tag1"),this.SelectItemsByList("22","字段(参数)值是部门编号",this.Desc22,!1,o,i.SpecOperPara,"Tag1"),this.SingleTB("23","系统参数值是部门编号",i.SpecOperPara,this.Desc23,"请输入系统参数")})}AfterSave(e,n){}BtnClick(e,n,a){}}export{w as GPE_CondShenFenDept};
