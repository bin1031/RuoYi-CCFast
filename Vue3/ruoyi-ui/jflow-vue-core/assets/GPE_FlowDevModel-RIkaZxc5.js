var n=Object.defineProperty;var a=(o,r,t)=>r in o?n(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var i=(o,r,t)=>(a(o,typeof r!="symbol"?r+"":r,t),t);import{G as m,D as s}from"./DataType-Co6YmCWq.js";import{PageBaseGroupEdit as l}from"./PageBaseGroupEdit-DMFJHAQk.js";import{Flow as F,FlowAttr as e}from"./Flow-D0TBTmod.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./EntityNoName-BwMautX2.js";import"./Entities-Cvq59Y9g.js";import"./UAC-VFI77870.js";import"./Map-CV7g1c7m.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";class H extends l{constructor(){super("GPE_FlowDevModel");i(this,"Profession",`
  #### 帮助
   - 专业模式也是2020年以前版本模式，如果2020年以前设置的流程都是专业模式。
   - 专业模式就是任何节点的表单方案都可单独定制，它适应与更复杂的环境配置，但是也给配置人员提高了复杂难度。
   - 对于老客户，如果您已经习惯了，熟悉了2020年以前的版本设置，建议使用专业模式。
   - 我们改造这些模式的目的，就是为了简化操作，降低使用者的门槛。
   - 
  
  `);i(this,"JiJian",`
  #### 帮助 
    
   - 极简模式是采用经典表单+审核组件实现流程审核的一种模式。
   - 开始节点填写申请，以后的节点都是审批，我们把这样的模式称为极简模式。
   - 在极简模式下，每个节点右键上有一个审核组件状态（启用，禁用，只读）。  #### 配置图
  ![输入图片说明](/resource/WF/Admin/AttrFlow/Limit/Img/LimitSetting.png "屏幕截图.png")
    `);i(this,"RefFrm",`
   #### 帮助
   - 表单库的表单称为独立表单，每个表单都可以与任何流程的任何节点绑定。
   - 一个表单类似于一个车厢，停留在仓库里，只有他在被绑定到节点上才可以使用。
   - 每个节点就类似于火车头，一个火车头可以挂多个车厢，也可以挂一个车厢。
   - 一个节点挂一个表单，我们称为单表单流程，多个表单称为表单树流程。
   - 表单的权限控制: 一个节点挂接一个表单有权限控制，控制整体表单只读、可见、可编辑，可控制每个表单元素的状态特征。

    `);i(this,"FrmTree",`
   #### 帮助 
   - 表单库的表单称为独立表单，每个表单都可以与任何流程的任何节点绑定。
   - 一个表单类似于一个车厢，停留在仓库里，只有他在被绑定到节点上才可以使用。
   - 每个节点就类似于火车头，一个火车头可以挂多个车厢，也可以挂一个车厢。
   - 一个节点挂一个表单，我们称为单表单流程，多个表单称为表单树流程。
   - 表单的权限控制: 一个节点挂接一个表单有权限控制，控制整体表单只读、可见、可编辑，可控制每个表单元素的状态特征。
   
   `);i(this,"SDKFrm",`
   #### 帮助  
   - SDK表单就是ccbpm把界面的展现完全交给了开发人员处理,开发人员只要设计一个表单,增加一个发送按钮,调用ccbpm的发送API就可以完成。
   - 表单的渲染，都是由开发人员完成，对流程的操作调用不同的接口即可。
   - 这种模式适应于比较复杂的表单但是ccform又满足不了用户的要求的情况下使用sdk表单。
   - 关于该表单的调用接口可以参考：流程属性\\开发接口。
   
    `);i(this,"QianRuFrm",`
   #### 帮助  
     
   - 您可以定义一个页面，绑定到该节点上。
   - 该页面里面有一个Save() 的 function ，当用户点击框架外面的工具栏上的【保存】按钮或者【发送】按钮，就会触发这个函数。
   - 您需要在Save()的function里完成数据完整性效验与数据保存。
   - 如果保存成功就return true, 保存失败就return false. 比如:当用户执行发送的时候，首先执行保存，保存成功后在执行发送，保存失败后，就阻止发送。
   - 您输入的Url可以有参数，但是系统会把所有的参数附件到该url后面。
   - 例如:/SDKFlowDemo/QingJia/SDKQianRuFangShiForm.htm 。
   - 比如:您配置的url为 http://xxxx:222:/abc.htm 系统实际的Url为 http://xxxx:222:/abc.htm?FK_Flow=xxx&FK_Node=xxx&WorkID=xxx&UserNo=xxx&Token=xxx
   - 系统会把当前流程环境中的变量与参数都传递到您的自定义页面上来，您可以根据这些参数来展示，保存数据，控制数据只读，可编辑。
   - 如果使用绝对路径可以使用ccbpm的全局变量@SDKFromServHost ，比如: @SDKFromServHost/MyFile.htm
    
     `);this.PageTitle="设计模式"}Init(){this.entity=new F,this.KeyOfEn=e.DevModelType,this.AddGroup("A","内置表单模式"),this.Blank("Profession","专业模式",this.Profession),this.Blank("JiJian","极简模式",this.JiJian),this.AddGroup("B","绑定表单库模式"),this.SelectItemsByGroupList("RefFrm","绑表单库的表单",this.RefFrm,!1,m.srcFrmTree,m.srcFrmList,e.DevModelPara),this.SelectItemsByGroupList("FrmTree","表单树",this.FrmTree,!0,m.srcFrmTree,m.srcFrmList,e.DevModelPara),this.AddGroup("C","自定义表单模式"),this.SingleTB("SDKFrm","SDK表单",e.DevModelPara,this.SDKFrm,"请输入表单URL",s.AppString),this.SingleTB("QianRuFrm","嵌入式表单",e.DevModelPara,this.QianRuFrm,"请输入表单URL",s.AppString)}AfterSave(t,p){if(t==p)throw new Error("Method not implemented.")}BtnClick(t,p,h){}}export{H as GPE_FlowDevModel};
