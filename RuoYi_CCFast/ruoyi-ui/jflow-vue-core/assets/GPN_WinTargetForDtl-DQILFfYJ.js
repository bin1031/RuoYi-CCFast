import"./wf-app-BffwM3uj.js";import{Ru as e,Sj as t,_A as n,aM as r,nR as i,rj as a,xj as o}from"./mobile-app-B7PGQM-Z.js";import"./GL_VSTOFrm-DIpkFlpD.js";import{GLDBView as s}from"./GLDBView-C4kOJfGB.js";import{i as c,n as l,r as u}from"./WinTarget-DqhtdoIe.js";import{t as d}from"./WinTargetForDtl-CfM1rAmK.js";var f=class extends t{GenerSorts(e){return Promise.resolve([])}constructor(){super(`GPN_WinTargetForDtl`),this.PageTitle=`新建详情窗体配置`}async Init(){let t=this.RequestVal(`MyPK`),r=new d(t);if(await r.RetrieveFromDBSources(),r.TargetModel===`GL`){this.AddGroup(`E`,`当前绑定：GL通用列表，实体为：${r.TargetEnName}`,``,`可视化配置，无需编写代码`),this.AddFunction(`DeleteIt`,`删除详情`,this.DeleteIt);return}else if(r.TargetModel===`Search`){this.AddGroup(`E`,`当前绑定：Search查询列表，实体为：${r.TargetEnName}`,``,`可视化配置，无需编写代码`),this.AddFunction(`DeleteIt`,`删除详情`,this.DeleteIt);return}else if(r.TargetModel==`ViewNoPage`){let e=n.UrlEn(`TS.CCBill.GLDBView`,r.TargetEnName);this.AddGroup(`E`,`当前绑定：不分页视图，实体为：${r.TargetEnName}`,``,`可视化配置，无需编写代码`),this.AddGoToUrl(`EditIt`,`编辑详情`,e,``),this.AddFunction(`DeleteIt`,`删除详情`,this.DeleteIt);return}this.AddGroup(`A`,`配置详情-低代码`,``,`可视化配置，无需编写代码`),this.TextBox2_NameNo(`ViewNoPage`,`不分页视图`,this.HelpViewNoPage,`WinTarget_${t}_`,`编号`,`名称`,``),this.AddIcon(`icon-list`,`ViewNoPage`),this.AddGroup(`B`,`配置详情-高代码`,``,`基于TS实体类配置，需要提前创建实体类`),this.TextBox2_NameNo(`GL`,`GL通用列表组件`,this.HelpGL,`WinTarget_${t}_`,`编号`,`名称`,``),this.SelectItemsByList(`GL.EnName`,`选择实体`,this.HelpGL_EnName,!1,`GPNMenuExt.GenerEnsList.GL`),this.AddIcon(`icon-grid`,`GL`),this.TextBox2_NameNo(`Search`,`Search查询组件`,this.HelpSearch,`WinTarget_${t}_`,`编号`,`名称`,``),this.AddTableByOptions({no:`Search.EnName`,name:`选择实体`,columns:e.TableCols(),helpDocs:`选择实体(单选)`,IsMultiSelect:!1,srcOfList:await e.GenerEnsList(`Entity`)}),this.TextBox1_Name(`Search.EnName.Paras`,`可选参数`,this.HelpSearch_Paras,`参数`,`&1=1`),this.AddIcon(`icon-magnifier`,`Search`)}async DeleteIt(){let e=new d(this.RequestVal(`MyPK`));return await e.RetrieveFromDBSources(),e.TargetModel=``,await e.Update(),new o(r.Close,`删除成功`)}async Save_TextBox_X(e,t,i,f,p){if(e===`Search.EnName.Paras`)return await this.SaveSearchTarget(i);let m=parseInt(this.RequestVal(`OpenModel`)||`1`),h=new d(this.RequestVal(`MyPK`));if(await h.RetrieveFromDBSources(),h.TargetModel=i,h.SetValByKey(l.OpenModel,m),h.SetValByKey(l.WinW,m===u.Drawer?60:800),h.SetValByKey(l.WinH,500),e===`ViewNoPage`||e===`Rpt2DLowCode`||e===`Rpt3DLowCode`){if(h.SetValByKey(l.TargetType,c.LowCode),e===`ViewNoPage`){let e=new s;if(e.No=f,e.Name=i,await e.IsExits()==1)return new o(r.Error,`ID已经存在`);e.FK_FrmSort=t,e.SetPara(`DBViewSrcModel`,`Search`),await e.Insert(),h.TargetModel=`ViewNoPage`,h.TargetEnName=f,await h.Update();let c=new a(`BP.CCBill.SearchBillView`);c.setPK(e.No),await c.Retrieve(),await c.DoMethodReturnString(`CheckGLGenerList`);let l=n.UrlEn(`TS.CCBill.GLDBView`,e.No);return new o(r.GoToUrl,l)}else e===`Rpt2DLowCode`?(h.SetValByKey(l.TargetUrl,`/WF/Comm/Rpt2D?EnName={EnName}`),h.SetValByKey(l.Tag1,`Rpt2DLowCode`)):e===`Rpt3DLowCode`&&(h.SetValByKey(l.TargetUrl,`/WF/Comm/Rpt3D?EnName={EnName}`),h.SetValByKey(l.Tag1,`Rpt3DLowCode`));return}if(e===`GL.EnName`)return h.TargetModel=`GenerList`,h.TargetEnName=this.RequestVal(`tb1`,`GL.EnName`),await h.Update(),new o(r.Message,`创建成功`)}NormalizeParas(e){let t=(e||``).trim();return t?`&`+t.replace(/^\?/g,``).replace(/^&+/g,``):``}async SaveSearchTarget(e){let t=this.RequestVal(`MyPK`),n=this.RequestVal(`tb1`,`Search.EnName`);if(!t)return new o(r.Error,`缺少详情窗体标识`);if(!n)return new o(r.Error,`请先选择实体`);let a=parseInt(this.RequestVal(`OpenModel`)||`1`),s=this.NormalizeParas(e),f=new d(t),p=await f.RetrieveFromDBSources()>0;return p||(f.MyPK=t,f.Name=this.RequestVal(`tb2`,`Search`)||t),f.TargetModel=`Search`,f.TargetEnName=n,f.SetValByKey(l.OpenModel,a),f.SetValByKey(l.WinW,a===u.Drawer?60:800),f.SetValByKey(l.WinH,500),f.SetValByKey(l.TargetType,c.HighCode),f.SetValByKey(l.EnName,n),f.SetValByKey(l.Paras,s),f.SetValByKey(l.Tag1,`Search`),f.SetValByKey(l.TargetUrl,`/WF/Comm/Search?EnName=`+n+s),p?await f.Update():await f.Insert(),i.success(`创建成功`),new o(r.CloseAndReload,`创建成功`)}HelpViewNoPage=`
#### 不分页视图
- 创建一个不分页的列表视图
- 适用于数据量较小的场景
- 数据将全部加载并展示

#### 使用步骤
1. 输入编号和名称
2. 选择要展示的表单或实体
3. 系统将自动生成视图配置
  `;HelpViewNoPage_SelectFrm=`
#### 选择表单/实体
- 选择要在视图中展示的数据来源
- 可以是表单库中的表单或已创建的实体
  `;HelpRpt2DLowCode=`
#### 二维交叉报表
- 创建一个二维交叉统计报表
- 适用于简单的分组统计场景
- 支持行列交叉分析

#### 使用步骤
1. 输入编号和名称
2. 选择数据来源表单或实体
3. 在报表设计器中配置行列字段
  `;HelpRpt2DLowCode_SelectFrm=`
#### 选择表单/实体
- 选择报表的数据来源
- 数据源需要包含可用于分组的字段
  `;HelpRpt3DLowCode=`
#### 三维交叉报表
- 创建一个三维交叉统计报表
- 适用于多维度分析场景
- 支持行、列、值三个维度

#### 使用步骤
1. 输入编号和名称
2. 选择数据来源表单或实体
3. 在报表设计器中配置三个维度
  `;HelpRpt3DLowCode_SelectFrm=`
#### 选择表单/实体
- 选择报表的数据来源
- 数据源需要包含可用于分组和统计的字段
  `;HelpGL=`
#### GL通用列表组件
- 基于高代码实体类创建通用列表
- 需要提前在代码中创建实体类
- 支持丰富的列表功能

#### 前置条件
- 已创建继承自 GenerList 的实体类
- 实体类已在 ClassFactoryOfGenerList 中注册
  `;HelpGL_EnName=`
#### 选择实体
- 从已注册的GenerList实体中选择
- 如果列表为空，请先创建实体类
  `;HelpGL_Paras=`
#### 可选参数
- 附加到URL的参数
- 格式：&Key1=Value1&Key2=Value2
- 支持动态参数：{PKVal}、{Key} 等
  `;HelpSearch=`
#### Search查询组件
- 基于高代码实体类创建查询列表
- 需要提前在代码中创建实体类
- 支持搜索、筛选、分页

#### 前置条件
- 已创建继承自 EntityNoName 或类似基类的实体类
- 实体类已在 ClassFactory 中注册
  `;HelpSearch_EnName=`
#### 选择实体
- 从已注册的实体中选择
- 如果列表为空，请先创建实体类
  `;HelpSearch_Paras=`
#### 可选参数
- 附加到URL的参数
- 格式：&Key1=Value1&Key2=Value2
  `;HelpEn=`
#### En实体卡片
- 基于高代码实体类创建详情卡片
- 展示单条数据的详细信息
- 需要传入主键值

#### 前置条件
- 已创建实体类
- 实体类已在 ClassFactory 中注册
  `;HelpEn_EnName=`
#### 选择实体
- 从已注册的实体中选择
  `;HelpEn_Paras=`
#### 可选参数
- 必须包含主键参数：&PKVal={PKVal}
- {PKVal} 将在运行时替换为实际的主键值
  `;HelpRpt2D=`
#### 2维报表
- 基于高代码实体类创建二维报表
- 需要提前创建 Rpt2D 实体类
- 支持自定义报表逻辑

#### 前置条件
- 已创建继承自 Rpt2DBase 的实体类
- 实体类已在 ClassFactoryOfRpt2D 中注册
  `;HelpRpt2D_EnName=`
#### 选择实体
- 从已注册的Rpt2D实体中选择
  `;HelpRpt2D_Paras=`
#### 可选参数
- 附加到报表URL的参数
  `;HelpRpt3D=`
#### 3维报表
- 基于高代码实体类创建三维报表
- 需要提前创建 Rpt3D 实体类
- 支持复杂的多维分析

#### 前置条件
- 已创建继承自 Rpt3DBase 的实体类
- 实体类已在 ClassFactoryOfRpt3D 中注册
  `;HelpRpt3D_EnName=`
#### 选择实体
- 从已注册的Rpt3D实体中选择
  `;HelpRpt3D_Paras=`
#### 可选参数
- 附加到报表URL的参数
  `};export{f as GPN_WinTargetForDtl};