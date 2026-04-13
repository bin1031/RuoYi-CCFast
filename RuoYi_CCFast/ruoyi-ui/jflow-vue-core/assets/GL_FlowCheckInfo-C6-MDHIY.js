import{Az as e,CH as t,EH as n,GM as r,SD as i,VN as a,dP as o,kL as s,rF as c,wD as l}from"./mobile-app-CtoiDAbU.js";var u=class extends l{OnTextBlur(e){}constructor(){super(`GL_FlowCheckInfo`),this.PageTitle=`流程检查`}async Init(){let e=this.RequestVal(`FlowNo`);this.GroupFields=`NodeName`,this.LabFields=`InfoType`,this.HisGLShowModel=i.Table;let{VITE_GLOB_HIDE_HELP_DOCS:t}=s();t?this.BtnOfToolbar=`测试运行`:this.BtnOfToolbar=`帮助,测试运行`,this.Columns=[{Key:`NodeID`,Name:`节点ID`,IsShow:!1,width:`10%`},{Key:`NodeName`,Name:`节点名称`,IsShow:!0,width:`30%`},{Key:`ChekOption`,Name:`检查内容`,IsShow:!0,width:`35%`},{Key:`Msg`,Name:`信息`,IsShow:!0,width:`10%`},{Key:`InfoType`,Name:`状态`,IsShow:!0,width:`15%`}];let n=new a(`BP.WF.Flow`,e);await n.Retrieve();let r=await n.DoMethodReturnString(`DoCheck`);r.forEach(e=>{e.InfoType==`警告`&&(e.InfoType=`@警告=yellow`),e.InfoType==`信息`&&(e.InfoType=`@信息=green`),e.InfoType==`错误`&&(e.InfoType=`@错误=red`)}),this.Data=r}async LinkFieldClick(e){}async BtnClick(i,a){if(i==`帮助`){let r=t({render(){return n(`div`,{innerHTML:`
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
      `})}});e.success({title:`CCBPMP流程设计检测报告`,content:n(r),width:window.innerWidth*.5});return}if(i==`测试运行`){let e=this.RequestVal(`FlowNo`),t=r.UrlGenerList(`GL_FlowTester`,`&FlowNo=`+e);return new o(c.Replace,t)}}};export{u as GL_FlowCheckInfo};