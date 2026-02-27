var P=Object.defineProperty;var H=(R,w,t)=>w in R?P(R,w,{enumerable:!0,configurable:!0,writable:!0,value:t}):R[w]=t;var r=(R,w,t)=>H(R,typeof w!="symbol"?w+"":w,t);var S=(R,w,t)=>new Promise((i,o)=>{var s=n=>{try{l(t.next(n))}catch(e){o(e)}},N=n=>{try{l(t.throw(n))}catch(e){o(e)}},l=n=>n.done?i(n.value):Promise.resolve(n.value).then(s,N);l((t=t.apply(R,w)).next())});import{X as F,r as E,G as m,k as y,B as W,H as _}from"./entry/index-D1KiW6Ye-1772173619516.js";import{WinTargetAttr as a,WinTargetOpenModel as B,WinTargetType as C,WinTarget as G}from"./WinTarget-BCjP5F9h.js";import{GLDBView as f}from"./GLDBView-CiGaOjRy.js";import{WinTargetForDtl as D}from"./WinTargetForDtl-BXq6YvJV.js";import{b as K}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";import"./MapData-LaKCjg3t.js";import"./EnumLab-CsLi93T0.js";import"./GL_VSTOFrm-DwaRVRs6.js";import"./MapDtl-Cv0K0k9Z.js";import"./PageBaseGenerList-BdgZ5cNc.js";import"./GPE_GenerDBSrcSearch-B2Q2vwxP.js";import"./GenerDBSrc-BZCNG-GA.js";import"./PageBaseGroupEdit-XA5NiGIs.js";import"./Help-D0bDMZWg.js";class Z extends F{constructor(){super("GPN_WinTargetForDtl");r(this,"HelpViewNoPage",`
#### 不分页视图
- 创建一个不分页的列表视图
- 适用于数据量较小的场景
- 数据将全部加载并展示

#### 使用步骤
1. 输入编号和名称
2. 选择要展示的表单或实体
3. 系统将自动生成视图配置
  `);r(this,"HelpViewNoPage_SelectFrm",`
#### 选择表单/实体
- 选择要在视图中展示的数据来源
- 可以是表单库中的表单或已创建的实体
  `);r(this,"HelpRpt2DLowCode",`
#### 二维交叉报表
- 创建一个二维交叉统计报表
- 适用于简单的分组统计场景
- 支持行列交叉分析

#### 使用步骤
1. 输入编号和名称
2. 选择数据来源表单或实体
3. 在报表设计器中配置行列字段
  `);r(this,"HelpRpt2DLowCode_SelectFrm",`
#### 选择表单/实体
- 选择报表的数据来源
- 数据源需要包含可用于分组的字段
  `);r(this,"HelpRpt3DLowCode",`
#### 三维交叉报表
- 创建一个三维交叉统计报表
- 适用于多维度分析场景
- 支持行、列、值三个维度

#### 使用步骤
1. 输入编号和名称
2. 选择数据来源表单或实体
3. 在报表设计器中配置三个维度
  `);r(this,"HelpRpt3DLowCode_SelectFrm",`
#### 选择表单/实体
- 选择报表的数据来源
- 数据源需要包含可用于分组和统计的字段
  `);r(this,"HelpGL",`
#### GL通用列表组件
- 基于高代码实体类创建通用列表
- 需要提前在代码中创建实体类
- 支持丰富的列表功能

#### 前置条件
- 已创建继承自 GenerList 的实体类
- 实体类已在 ClassFactoryOfGenerList 中注册
  `);r(this,"HelpGL_EnName",`
#### 选择实体
- 从已注册的GenerList实体中选择
- 如果列表为空，请先创建实体类
  `);r(this,"HelpGL_Paras",`
#### 可选参数
- 附加到URL的参数
- 格式：&Key1=Value1&Key2=Value2
- 支持动态参数：{PKVal}、{Key} 等
  `);r(this,"HelpSearch",`
#### Search查询组件
- 基于高代码实体类创建查询列表
- 需要提前在代码中创建实体类
- 支持搜索、筛选、分页

#### 前置条件
- 已创建继承自 EntityNoName 或类似基类的实体类
- 实体类已在 ClassFactory 中注册
  `);r(this,"HelpSearch_EnName",`
#### 选择实体
- 从已注册的实体中选择
- 如果列表为空，请先创建实体类
  `);r(this,"HelpSearch_Paras",`
#### 可选参数
- 附加到URL的参数
- 格式：&Key1=Value1&Key2=Value2
  `);r(this,"HelpEn",`
#### En实体卡片
- 基于高代码实体类创建详情卡片
- 展示单条数据的详细信息
- 需要传入主键值

#### 前置条件
- 已创建实体类
- 实体类已在 ClassFactory 中注册
  `);r(this,"HelpEn_EnName",`
#### 选择实体
- 从已注册的实体中选择
  `);r(this,"HelpEn_Paras",`
#### 可选参数
- 必须包含主键参数：&PKVal={PKVal}
- {PKVal} 将在运行时替换为实际的主键值
  `);r(this,"HelpRpt2D",`
#### 2维报表
- 基于高代码实体类创建二维报表
- 需要提前创建 Rpt2D 实体类
- 支持自定义报表逻辑

#### 前置条件
- 已创建继承自 Rpt2DBase 的实体类
- 实体类已在 ClassFactoryOfRpt2D 中注册
  `);r(this,"HelpRpt2D_EnName",`
#### 选择实体
- 从已注册的Rpt2D实体中选择
  `);r(this,"HelpRpt2D_Paras",`
#### 可选参数
- 附加到报表URL的参数
  `);r(this,"HelpRpt3D",`
#### 3维报表
- 基于高代码实体类创建三维报表
- 需要提前创建 Rpt3D 实体类
- 支持复杂的多维分析

#### 前置条件
- 已创建继承自 Rpt3DBase 的实体类
- 实体类已在 ClassFactoryOfRpt3D 中注册
  `);r(this,"HelpRpt3D_EnName",`
#### 选择实体
- 从已注册的Rpt3D实体中选择
  `);r(this,"HelpRpt3D_Paras",`
#### 可选参数
- 附加到报表URL的参数
  `);this.PageTitle="新建详情窗体配置"}GenerSorts(t){return Promise.resolve([])}Init(){return S(this,null,function*(){const t=this.RequestVal("MyPK"),i=new D(t);if(yield i.RetrieveFromDBSources(),!(i.TargetModel==""||i.TargetModel=="None")){const o=this.RequestVal("MyPK"),s=new D(o);yield s.RetrieveFromDBSources();const N=s.TargetModel=="ViewNoPage"?E.UrlEn("TS.CCBill.GLDBView",s.TargetEnName):E.UrlEn("TS.CCFast.Windows.WinTargetForDtl",no);this.AddGoToUrl("EditIt","编辑详情",N,"")}this.AddGroup("A","配置详情-低代码","","可视化配置，无需编写代码"),this.TextBox2_NameNo("ViewNoPage","不分页视图",this.HelpViewNoPage,"WinTarget_","编号","名称",""),this.AddIcon("icon-list","ViewNoPage"),this.AddGroup("B","配置详情-高代码","","基于TS实体类配置，需要提前创建实体类"),this.TextBox2_NameNo("GL","GL通用列表组件",this.HelpGL,"WinTarget_","编号","名称",""),this.SelectItemsByList("GL.EnName","选择实体",this.HelpGL_EnName,!1,"GPNMenuExt.GenerEnsList.GL"),this.AddIcon("icon-grid","GL")})}Save_TextBox_X(t,i,o,s,N){return S(this,null,function*(){const l=parseInt(this.RequestVal("OpenModel")||"1"),n=this.RequestVal("MyPK"),e=new D(n);if(yield e.RetrieveFromDBSources(),e.TargetModel=o,e.SetValByKey(a.OpenModel,l),e.SetValByKey(a.WinW,l===B.Drawer?60:800),e.SetValByKey(a.WinH,500),t==="ViewNoPage"||t==="Rpt2DLowCode"||t==="Rpt3DLowCode"){if(e.SetValByKey(a.TargetType,C.LowCode),t==="ViewNoPage"){const p=new f;if(p.No=s,p.Name=o,(yield p.IsExits())==!0)return new m(y.Error,"ID已经存在");p.FK_FrmSort=i,p.SetPara("DBViewSrcModel","Search"),yield p.Insert(),e.TargetModel="ViewNoPage",e.TargetEnName=s,yield e.Update();const V=new W("BP.CCBill.SearchBillView");V.setPK(p.No),yield V.Retrieve(),yield V.DoMethodReturnString("CheckGLGenerList");const d=E.UrlEn("TS.CCBill.GLDBView",p.No);return new m(y.GoToUrl,d)}else t==="Rpt2DLowCode"?(e.SetValByKey(a.TargetUrl,"/WF/Comm/Rpt2D?EnName={EnName}"),e.SetValByKey(a.Tag1,"Rpt2DLowCode")):t==="Rpt3DLowCode"&&(e.SetValByKey(a.TargetUrl,"/WF/Comm/Rpt3D?EnName={EnName}"),e.SetValByKey(a.Tag1,"Rpt3DLowCode"));return}if(t==="GL.EnName")return e.TargetModel="GenerList",e.TargetEnName=this.RequestVal("tb1","GL.EnName"),yield e.Update(),new m(y.Message,"创建成功")})}Save_SelectItems(t,i,o){return S(this,null,function*(){const s=t.substring(0,t.lastIndexOf(".")),N=this.RequestVal("tb1",s),l=this.RequestVal("tb2",s);if(!N||!l)return new m(y.Error,"请先填写编号和名称");const n=parseInt(this.RequestVal("OpenModel")||"1"),e=new G;e.No=N,e.Name=l,e.SetValByKey(a.OpenModel,n),e.SetValByKey(a.WinW,n===B.Drawer?60:800),e.SetValByKey(a.WinH,500),e.SetValByKey(a.TargetType,C.LowCode),e.SetValByKey(a.EnName,o),s==="ViewNoPage"?(e.SetValByKey(a.TargetUrl,"/WF/Comm/Search?EnName="+o),e.SetValByKey(a.Tag1,"ViewNoPage")):s==="Rpt2DLowCode"?(e.SetValByKey(a.TargetUrl,"/WF/Comm/Rpt2D?EnName="+o),e.SetValByKey(a.Tag1,"Rpt2DLowCode")):s==="Rpt3DLowCode"&&(e.SetValByKey(a.TargetUrl,"/WF/Comm/Rpt3D?EnName="+o),e.SetValByKey(a.Tag1,"Rpt3DLowCode"));try{return(yield e.RetrieveFromDBSources())>0?new m(y.Error,"编号["+N+"]已存在，请使用其他编号"):(yield e.Insert(),K.success("创建成功："+l),new m(y.CloseAndReload,"创建成功"))}catch(p){return new m(y.Error,"创建失败："+p.message)}})}Save_HighCode(t,i,o,s,N){return S(this,null,function*(){const l=t.split(".");if(l.length<3)return new m(y.Error,"页面ID格式错误");const n=l[0],e=n,p=n+".EnName",T=this.RequestVal("tb1",e),V=this.RequestVal("tb2",e),d=this.RequestVal("tb1",p),g=o||"";if(!T||!V)return new m(y.Error,"请先填写编号和名称");if(!d)return new m(y.Error,"请先选择实体");const L=parseInt(this.RequestVal("OpenModel")||"1"),c=new G;c.No=T,c.Name=V,c.SetValByKey(a.OpenModel,L),c.SetValByKey(a.WinW,L===B.Drawer?60:800),c.SetValByKey(a.WinH,500),c.SetValByKey(a.TargetType,C.HighCode),c.SetValByKey(a.EnName,d),c.SetValByKey(a.Paras,g),c.SetValByKey(a.Tag1,n);let u="";switch(n){case"GL":u="/WF/Comm/GenerList?EnName="+d+g;break;case"Search":u="/WF/Comm/Search?EnName="+d+g;break;case"En":u="/WF/Comm/En?EnName="+d+g;break;case"Rpt2D":u="/WF/Comm/Rpt2D?EnName="+d+g;break;case"Rpt3D":u="/WF/Comm/Rpt3D?EnName="+d+g;break}c.SetValByKey(a.TargetUrl,u);try{return(yield c.RetrieveFromDBSources())>0?new m(y.Error,"编号["+T+"]已存在，请使用其他编号"):(yield c.Insert(),K.success("创建成功："+V),new m(y.CloseAndReload,"创建成功"))}catch(h){return new m(y.Error,"创建失败："+h.message)}})}static GenerEnsList(t){return S(this,null,function*(){try{const i=new _("BP.WF.HttpHandler.WF_Comm");i.AddPara("ComponentType",t);const o=yield i.DoMethodReturnJson("Gener_GetEntitiesByType");return o&&Array.isArray(o)?JSON.stringify(o):"[]"}catch(i){return console.error("获取实体列表失败:",i),"[]"}})}}export{Z as GPN_WinTargetForDtl};
