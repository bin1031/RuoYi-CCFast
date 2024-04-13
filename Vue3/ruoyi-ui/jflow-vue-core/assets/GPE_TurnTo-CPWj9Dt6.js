var n=Object.defineProperty;var s=(r,t,o)=>t in r?n(r,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):r[t]=o;var i=(r,t,o)=>(s(r,typeof t!="symbol"?t+"":t,o),o);import{PageBaseGroupEdit as c}from"./PageBaseGroupEdit-DMFJHAQk.js";import{Node as T,NodeAttr as m}from"./Node-DfSEIlHf.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./DataType-Co6YmCWq.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Help-B-ydULcp.js";import"./UAC-VFI77870.js";import"./Map-CV7g1c7m.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./Entities-Cvq59Y9g.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./EntityNodeID-BPeB02RG.js";class C extends c{constructor(){super("GPE_TurnTo");i(this,"Desc0",`
  #### 帮助
   - 默认为不设置，按照机器自动生成的语言提示，这是标准的信息提示。
   - 比如：您的当前的工作已经处理完成。下一步工作自动启动，已经提交给xxx处理。 
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/AttrNode/TurnTo/Img/Turn.png "屏幕截图.png")
 `);i(this,"Desc1",`
  #### 帮助
   - 按照您定义的信息格式，提示给已经操作完成的用户。
   - 比如：您的申请已经发送至XXX 进行审批。 
   - 该自定义信息支持ccbpm的表达式，具体可参考右侧帮助文档。
   - 发送后系统变量如下:
   - 您可以设置为: 当前工作提交给:【 @VarAcceptersName 】处理。
   - 例如：您的请假申请单，已经提交给 @VarAcceptersName ，提交到： @VarToNodeName , 请假了@QingJiaTianTianShu天。
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/AttrNode/TurnTo/Img/TurnTo.png "屏幕截图.png")
`);i(this,"Desc2",`
  #### 帮助
  
   - 按照您定义的url转向，可处理较为复杂的业务逻辑处理。
   - 比如：URL为MyFlow.htm页面或www.baidu.com。
   - 该URL支持ccbpm参数形式，具体传值参考右侧帮助。
   - 启动子流程实例: /WF/MyFlow.htm?FK_Flow=003&PFlowNo=002
  `);i(this,"Desc3",`
  #### 帮助
  - 发送成功后直接关闭.
  `);i(this,"Desc4",`
  #### 帮助
   - 按照设置的条件转向。
   - 该功能将要取消.
  `);this.PageTitle="发送后转向"}Init(){this.entity=new T,this.Icon="icon-directions",this.KeyOfEn=m.TurnToDeal,this.AddGroup("A","+转向规则"),this.Blank("0","提示ccflow默认信息",this.Desc0),this.SingleTB("1","提示指定信息",m.TurnToDealDoc,this.Desc1,"请输入提示信息"),this.SingleTB("2","转向指定的URL",m.TurnToDealDoc,this.Desc2,"请输入转向URL"),this.Blank("3","发送完毕就关闭，不提示任何信息.",this.Desc3)}AfterSave(o,e){if(o==e)throw new Error("Method not implemented.")}BtnClick(o,e,p){if(o==e||o===p)throw new Error("Method not implemented.")}}export{C as GPE_TurnTo};
