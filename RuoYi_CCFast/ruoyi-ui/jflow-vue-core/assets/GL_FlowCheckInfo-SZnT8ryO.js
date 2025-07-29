var i=(a,s,o)=>new Promise((t,e)=>{var h=n=>{try{r(o.next(n))}catch(l){e(l)}},p=n=>{try{r(o.throw(n))}catch(l){e(l)}},r=n=>n.done?t(n.value):Promise.resolve(n.value).then(h,p);r((o=o.apply(a,s)).next())});import{PageBaseGenerList as w,GenerListPageShowModel as c}from"./PageBaseGenerList-tgjlRf2L.js";import{B as f,p as y,G as m,k as u}from"./entry/index-UGeOqSxJ-1753747838344.js";import{aa as I}from"./antd-BDYKjsnJ.js";import{l as d,d as C}from"./vue-Csu46N3s.js";class L extends w{constructor(){super("GL_FlowCheckInfo"),this.PageTitle="流程检查"}Init(){return i(this,null,function*(){const s=this.RequestVal("FlowNo");this.GroupFields="NodeName",this.LabFields="InfoType",this.HisGLShowModel=c.Table,this.BtnOfToolbar="帮助,测试运行",this.Columns=[{Key:"NodeID",Name:"节点ID",IsShow:!1,width:"10%"},{Key:"NodeName",Name:"节点名称",IsShow:!0,width:"30%"},{Key:"ChekOption",Name:"检查内容",IsShow:!0,width:"35%"},{Key:"Msg",Name:"信息",IsShow:!0,width:"10%"},{Key:"InfoType",Name:"状态",IsShow:!0,width:"15%"}];const o=new f("BP.WF.Flow",s);yield o.Retrieve();const t=yield o.DoMethodReturnString("DoCheck");t.forEach(e=>{e.InfoType=="警告"&&(e.InfoType="@警告=yellow"),e.InfoType=="信息"&&(e.InfoType="@信息=green"),e.InfoType=="错误"&&(e.InfoType="@错误=red")}),this.Data=t})}LinkFieldClick(s){return i(this,null,function*(){})}BtnClick(s,o){return i(this,null,function*(){if(s=="帮助"){const t=`
        <div>
          <h2>说明：</h2>
          <p>1. 检测局限性：请注意，由于内外部环境的复杂性，我们的质检程序无法百分之百确保流程设计中不存在任何问题。</p>
          <p>2. 问题分级：质检程序将检测到的问题分为以下三个级别，以便您更好地理解和处理：</p>
          <ul>
            <li><strong style="color: green">信息</strong>：记录节点检测信息，不影响流程运转。</li>
            <li><strong style="color: #dada88">警告</strong>：较严重问题，根据实际情况进行调整，建议注意但不一定立即修改，不影响流程运转。</li>
            <li><strong style="color: red">错误</strong>：严重问题，必须<span style="color: red">立即修改</span>，否则可能影响流程运转。</li>
          </ul>
          <p>3. 错误处理：对于"错误"级别的问题，它们代表程序运行中的实际错误，必须立即进行修正以确保流程设计的准确性和有效性。</p>
          <p>4. 自动更正：CCBPM系统具备自动更正功能，能够识别并自动修复系统设置中的错误部分，减轻您的工作负担。</p>
          <p>5.数据表结构修复：此外，CCBPM还具备自动修复数据表结构的能力，确保数据的一致性和完整性，进一步提升流程设计的稳定性和可靠性。</p>
        </div>
      `,e=C({render(){return d("div",{innerHTML:t})}});I.success({title:"CCBPMP流程设计检测报告",content:d(e),width:window.innerWidth*.5});return}if(s=="测试运行"){const t=this.RequestVal("FlowNo"),e=y.UrlGenerList("GL_FlowTester","&FlowNo="+t);return new m(u.Replace,e)}})}}export{L as GL_FlowCheckInfo};
