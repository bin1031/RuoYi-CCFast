var P=Object.defineProperty;var H=(g,w,t)=>w in g?P(g,w,{enumerable:!0,configurable:!0,writable:!0,value:t}):g[w]=t;var a=(g,w,t)=>H(g,typeof w!="symbol"?w+"":w,t);var T=(g,w,t)=>new Promise((i,n)=>{var s=o=>{try{l(t.next(o))}catch(e){n(e)}},N=o=>{try{l(t.throw(o))}catch(e){n(e)}},l=o=>o.done?i(o.value):Promise.resolve(o.value).then(s,N);l((t=t.apply(g,w)).next())});import{X as K,r as B,G as m,k as c,B as W,H as _}from"./entry/index-D1KiW6Ye-1772173619516.js";import{WinTarget as V,WinTargetAttr as r,WinTargetOpenModel as h,WinTargetType as G}from"./WinTarget-BCjP5F9h.js";import{GLDBView as F}from"./GLDBView-CiGaOjRy.js";import{b as L}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";import"./MapData-LaKCjg3t.js";import"./EnumLab-CsLi93T0.js";import"./GL_VSTOFrm-DwaRVRs6.js";import"./MapDtl-Cv0K0k9Z.js";import"./PageBaseGenerList-BdgZ5cNc.js";import"./GPE_GenerDBSrcSearch-B2Q2vwxP.js";import"./GenerDBSrc-BZCNG-GA.js";import"./PageBaseGroupEdit-XA5NiGIs.js";import"./Help-D0bDMZWg.js";class Q extends K{constructor(){super("GPN_WinTarget");a(this,"HelpViewNoPage",`
#### 不分页视图
- 创建一个不分页的列表视图
- 适用于数据量较小的场景
- 数据将全部加载并展示

#### 使用步骤
1. 输入编号和名称
2. 选择要展示的表单或实体
3. 系统将自动生成视图配置
  `);a(this,"HelpViewNoPage_SelectFrm",`
#### 选择表单/实体
- 选择要在视图中展示的数据来源
- 可以是表单库中的表单或已创建的实体
  `);a(this,"HelpRpt2DLowCode",`
#### 二维交叉报表
- 创建一个二维交叉统计报表
- 适用于简单的分组统计场景
- 支持行列交叉分析

#### 使用步骤
1. 输入编号和名称
2. 选择数据来源表单或实体
3. 在报表设计器中配置行列字段
  `);a(this,"HelpRpt2DLowCode_SelectFrm",`
#### 选择表单/实体
- 选择报表的数据来源
- 数据源需要包含可用于分组的字段
  `);a(this,"HelpRpt3DLowCode",`
#### 三维交叉报表
- 创建一个三维交叉统计报表
- 适用于多维度分析场景
- 支持行、列、值三个维度

#### 使用步骤
1. 输入编号和名称
2. 选择数据来源表单或实体
3. 在报表设计器中配置三个维度
  `);a(this,"HelpRpt3DLowCode_SelectFrm",`
#### 选择表单/实体
- 选择报表的数据来源
- 数据源需要包含可用于分组和统计的字段
  `);a(this,"HelpGL",`
#### GL通用列表组件
- 基于高代码实体类创建通用列表
- 需要提前在代码中创建实体类
- 支持丰富的列表功能

#### 前置条件
- 已创建继承自 GenerList 的实体类
- 实体类已在 ClassFactoryOfGenerList 中注册
  `);a(this,"HelpGL_EnName",`
#### 选择实体
- 从已注册的GenerList实体中选择
- 如果列表为空，请先创建实体类
  `);a(this,"HelpGL_Paras",`
#### 可选参数
- 附加到URL的参数
- 格式：&Key1=Value1&Key2=Value2
- 支持动态参数：{PKVal}、{Key} 等
  `);a(this,"HelpSearch",`
#### Search查询组件
- 基于高代码实体类创建查询列表
- 需要提前在代码中创建实体类
- 支持搜索、筛选、分页

#### 前置条件
- 已创建继承自 EntityNoName 或类似基类的实体类
- 实体类已在 ClassFactory 中注册
  `);a(this,"HelpSearch_EnName",`
#### 选择实体
- 从已注册的实体中选择
- 如果列表为空，请先创建实体类
  `);a(this,"HelpSearch_Paras",`
#### 可选参数
- 附加到URL的参数
- 格式：&XB=@Key 意思是：XB是字段名, @Key=选择值比如：男.
- 调用规则是:Search.vue?EnName=TS.Demo.Student&XB=男
  `);a(this,"HelpEn",`
#### En实体卡片
- 基于高代码实体类创建详情卡片
- 展示单条数据的详细信息
- 需要传入主键值

#### 前置条件
- 已创建实体类
- 实体类已在 ClassFactory 中注册
  `);a(this,"HelpEn_EnName",`
#### 选择实体
- 从已注册的实体中选择
  `);a(this,"HelpEn_Paras",`
#### 可选参数
- 必须包含主键参数：&PKVal={PKVal}
- {PKVal} 将在运行时替换为实际的主键值
  `);a(this,"HelpRpt2D",`
#### 2维报表
- 基于高代码实体类创建二维报表
- 需要提前创建 Rpt2D 实体类
- 支持自定义报表逻辑

#### 前置条件
- 已创建继承自 Rpt2DBase 的实体类
- 实体类已在 ClassFactoryOfRpt2D 中注册
  `);a(this,"HelpRpt2D_EnName",`
#### 选择实体
- 从已注册的Rpt2D实体中选择
  `);a(this,"HelpRpt2D_Paras",`
#### 可选参数
- 附加到报表URL的参数
  `);a(this,"HelpRpt3D",`
#### 3维报表
- 基于高代码实体类创建三维报表
- 需要提前创建 Rpt3D 实体类
- 支持复杂的多维分析

#### 前置条件
- 已创建继承自 Rpt3DBase 的实体类
- 实体类已在 ClassFactoryOfRpt3D 中注册
  `);a(this,"HelpRpt3D_EnName",`
#### 选择实体
- 从已注册的Rpt3D实体中选择
  `);a(this,"HelpRpt3D_Paras",`
#### 可选参数
- 附加到报表URL的参数
  `);this.PageTitle="新建详情窗体配置",this.ForEntityClassID="TS.CCFast.Windows.WinTarget"}GenerSorts(t){return Promise.resolve([])}Init(){return T(this,null,function*(){const t=this.RequestVal("No"),i=new V(t);if(yield i.RetrieveFromDBSources(),!(i.TargetModel==""||i.TargetModel=="None")){const n=this.RequestVal("No"),s=new V(n);yield s.RetrieveFromDBSources();const N=s.TargetModel=="ViewNoPage"?B.UrlEn("TS.CCBill.GLDBView",s.TargetEnName):B.UrlEn("TS.CCFast.Windows.WinTarget",n);this.AddGroup("E","编辑详情","","可视化配置，无需编写代码"),this.AddGoToUrl("EditIt","编辑详情",N,"")}this.AddGroup("A","配置详情-低代码","","可视化配置，无需编写代码"),this.TextBox2_NameNo("ViewNoPage","不分页视图",this.HelpViewNoPage,"WinTarget_","编号","名称",""),this.AddIcon("icon-list","ViewNoPage"),this.AddGroup("B","配置详情-高代码","","基于TS实体类配置，需要提前创建实体类"),this.TextBox2_NameNo("GL","GL通用列表组件",this.HelpGL,"WinTarget_","编号","名称",""),this.SelectItemsByList("GL.EnName","选择实体",this.HelpGL_EnName,!1,"GPNMenuExt.GenerEnsList.GL"),this.AddIcon("icon-grid","GL")})}Save_TextBox_X(t,i,n,s,N){return T(this,null,function*(){const l=parseInt(this.RequestVal("OpenModel")||"1"),o=this.RequestVal("No"),e=new V(o);if(yield e.RetrieveFromDBSources(),e.TargetModel=n,e.SetValByKey(r.OpenModel,l),e.SetValByKey(r.WinW,l===h.Drawer?60:800),e.SetValByKey(r.WinH,500),t==="ViewNoPage"){const p=new F;if(p.No=s,p.Name=n,(yield p.IsExits())==!0)return new m(c.Error,"ID已经存在");p.FK_FrmSort=i,p.SetPara("DBViewSrcModel","Search"),yield p.Insert(),e.TargetModel="ViewNoPage",e.TargetEnName=s,yield e.Update();const u=new W("BP.CCBill.SearchBillView");u.setPK(p.No),yield u.Retrieve(),yield u.DoMethodReturnString("CheckGLGenerList");const d=B.UrlEn("TS.CCBill.GLDBView",p.No);return new m(c.GoToUrl,d)}if(t==="GL.EnName")return e.TargetModel="GenerList",e.TargetEnName=this.RequestVal("tb1","GL.EnName"),yield e.Update(),new m(c.Message,"创建成功")})}Save_SelectItems(t,i,n){return T(this,null,function*(){const s=t.substring(0,t.lastIndexOf(".")),N=this.RequestVal("tb1",s),l=this.RequestVal("tb2",s);if(!N||!l)return new m(c.Error,"请先填写编号和名称");const o=parseInt(this.RequestVal("OpenModel")||"1"),e=new V;e.No=N,e.Name=l,e.SetValByKey(r.OpenModel,o),e.SetValByKey(r.WinW,o===h.Drawer?60:800),e.SetValByKey(r.WinH,500),e.SetValByKey(r.TargetType,G.LowCode),e.SetValByKey(r.EnName,n),s==="ViewNoPage"?(e.SetValByKey(r.TargetUrl,"/WF/Comm/Search?EnName="+n),e.SetValByKey(r.Tag1,"ViewNoPage")):s==="Rpt2DLowCode"?(e.SetValByKey(r.TargetUrl,"/WF/Comm/Rpt2D?EnName="+n),e.SetValByKey(r.Tag1,"Rpt2DLowCode")):s==="Rpt3DLowCode"&&(e.SetValByKey(r.TargetUrl,"/WF/Comm/Rpt3D?EnName="+n),e.SetValByKey(r.Tag1,"Rpt3DLowCode"));try{return(yield e.RetrieveFromDBSources())>0?new m(c.Error,"编号["+N+"]已存在，请使用其他编号"):(yield e.Insert(),L.success("创建成功："+l),new m(c.CloseAndReload,"创建成功"))}catch(p){return new m(c.Error,"创建失败："+p.message)}})}Save_HighCode(t,i,n,s,N){return T(this,null,function*(){const l=t.split(".");if(l.length<3)return new m(c.Error,"页面ID格式错误");const o=l[0],e=o,p=o+".EnName",E=this.RequestVal("tb1",e),u=this.RequestVal("tb2",e),d=this.RequestVal("tb1",p),S=n||"";if(!E||!u)return new m(c.Error,"请先填写编号和名称");if(!d)return new m(c.Error,"请先选择实体");const C=parseInt(this.RequestVal("OpenModel")||"1"),y=new V;y.No=E,y.Name=u,y.SetValByKey(r.OpenModel,C),y.SetValByKey(r.WinW,C===h.Drawer?60:800),y.SetValByKey(r.WinH,500),y.SetValByKey(r.TargetType,G.HighCode),y.SetValByKey(r.EnName,d),y.SetValByKey(r.Paras,S),y.SetValByKey(r.Tag1,o);let R="";switch(o){case"GL":R="/WF/Comm/GenerList?EnName="+d+S;break;case"Search":R="/WF/Comm/Search?EnName="+d+S;break;case"En":R="/WF/Comm/En?EnName="+d+S;break;case"Rpt2D":R="/WF/Comm/Rpt2D?EnName="+d+S;break;case"Rpt3D":R="/WF/Comm/Rpt3D?EnName="+d+S;break}y.SetValByKey(r.TargetUrl,R);try{return(yield y.RetrieveFromDBSources())>0?new m(c.Error,"编号["+E+"]已存在，请使用其他编号"):(yield y.Insert(),L.success("创建成功："+u),new m(c.CloseAndReload,"创建成功"))}catch(D){return new m(c.Error,"创建失败："+D.message)}})}static GenerEnsList(t){return T(this,null,function*(){try{const i=new _("BP.WF.HttpHandler.WF_Comm");i.AddPara("ComponentType",t);const n=yield i.DoMethodReturnJson("Gener_GetEntitiesByType");return n&&Array.isArray(n)?JSON.stringify(n):"[]"}catch(i){return console.error("获取实体列表失败:",i),"[]"}})}}export{Q as GPN_WinTarget};
