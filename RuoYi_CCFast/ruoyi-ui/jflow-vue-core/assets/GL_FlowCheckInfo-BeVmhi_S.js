var r=(h,o,n)=>new Promise((t,e)=>{var s=i=>{try{l(n.next(i))}catch(a){e(a)}},d=i=>{try{l(n.throw(i))}catch(a){e(a)}},l=i=>i.done?t(i.value):Promise.resolve(i.value).then(s,d);l((n=n.apply(h,o)).next())});import{PageBaseGenerList as c,GenerListPageShowModel as w}from"./PageBaseGenerList-QJyjOO6p.js";import{g as f,B as y,q as u,G as m,k as I}from"./entry/index-DvfQ_1dU-1755742809327.js";import{a3 as C}from"./antd-DgRu8-Aq.js";import{l as p,d as g}from"./vue-DIUZ-5Ar.js";class F extends c{OnTextBlur(o){}constructor(){super("GL_FlowCheckInfo"),this.PageTitle="流程检查"}Init(){return r(this,null,function*(){const o=this.RequestVal("FlowNo");this.GroupFields="NodeName",this.LabFields="InfoType",this.HisGLShowModel=w.Table;const{VITE_GLOB_HIDE_HELP_DOCS:n}=f();n?this.BtnOfToolbar="测试运行":this.BtnOfToolbar="帮助,测试运行",this.Columns=[{Key:"NodeID",Name:"节点ID",IsShow:!1,width:"10%"},{Key:"NodeName",Name:"节点名称",IsShow:!0,width:"30%"},{Key:"ChekOption",Name:"检查内容",IsShow:!0,width:"35%"},{Key:"Msg",Name:"信息",IsShow:!0,width:"10%"},{Key:"InfoType",Name:"状态",IsShow:!0,width:"15%"}];const t=new y("BP.WF.Flow",o);yield t.Retrieve();const e=yield t.DoMethodReturnString("DoCheck");e.forEach(s=>{s.InfoType=="警告"&&(s.InfoType="@警告=yellow"),s.InfoType=="信息"&&(s.InfoType="@信息=green"),s.InfoType=="错误"&&(s.InfoType="@错误=red")}),this.Data=e})}LinkFieldClick(o){return r(this,null,function*(){})}BtnClick(o,n){return r(this,null,function*(){if(o=="帮助"){const t=`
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
      `,e=g({render(){return p("div",{innerHTML:t})}});C.success({title:"CCBPMP流程设计检测报告",content:p(e),width:window.innerWidth*.5});return}if(o=="测试运行"){const t=this.RequestVal("FlowNo"),e=u.UrlGenerList("GL_FlowTester","&FlowNo="+t);return new m(I.Replace,e)}})}}export{F as GL_FlowCheckInfo};
