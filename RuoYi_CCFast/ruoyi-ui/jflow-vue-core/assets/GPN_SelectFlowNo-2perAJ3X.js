import{Sj as e,_A as t,aM as n,nM as r,qr as i,xj as a}from"./mobile-app-B7PGQM-Z.js";import"./RptSearchFKEnum-B8rvn9Ja.js";import{t as o}from"./RptPage-CMdrt1E-.js";var s=class extends e{constructor(){super(`GPN_SelectFlowNo`),this.PageTitle=`选择流程`}async GenerSorts(){return[]}async Init(){this.AddGroup(`A`,`选择流程`),this.SelectItemsByGroupList(`SelectFlowNo`,`选择流程`,this.SelectFlowNo_Help,!1,r.srcFlowSorts,r.srcFlows,!1)}async Save_TextBox_X(e,r,s){let c=this.RequestVal(`PageID`),l=new i(s);await l.Retrieve();let u=new o(c);await u.Retrieve(),u.FlowNo=s,u.FlowName=l.Name,await u.Update();let d=t.UrlGPN(`GPN_WindowFlow`,`&FlowNo=`+s+`&PageID=`+c);return new a(n.GoToUrl,d)}SelectFlowNo_Help=`
#### 选择流程
- **功能说明**: 从流程库中选择一个流程，用于大屏数据展示
- **操作步骤**:
  1. 从流程分类树中选择流程分类
  2. 从流程列表中选择具体的流程
  3. 系统自动关联流程到大屏配置
- **注意事项**: 
  - 只能选择已存在的流程
  - 选择流程后，大屏会显示该流程的相关数据
  - 可以在大屏配置中进一步设置展示方式
`};export{s as GPN_SelectFlowNo};