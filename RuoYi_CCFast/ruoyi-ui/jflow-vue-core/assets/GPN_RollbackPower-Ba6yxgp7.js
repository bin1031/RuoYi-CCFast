import{GM as e,XM as t,dP as n,fP as r,rF as i,ti as a}from"./mobile-app-CtoiDAbU.js";var o=class extends r{constructor(){super(`GPN_RollbackPower`),this.PageTitle=`回滚权限`,this.ForEntityClassID=`TS.AttrFlow.RollbackPower`}async GenerSorts(){return Promise.resolve([])}async Init(){this.AddGroup(`A`,`回滚权限`),this.AddBlank(`0`,`管理员`,this.Desc0),this.AddIcon(`icon-user`,`0`),this.AddBlank(`1`,`流程参与人`,this.Desc1),this.AddIcon(`icon-people`,`1`),this.AddBlank(`2`,`指定节点处理人`,this.Desc2),this.AddIcon(`icon-directions`,`2`),this.AddBlank(`3`,`指定角色`,this.Desc3),this.AddIcon(`icon-badge`,`3`),this.AddBlank(`4`,`指定人员`,this.Desc4),this.AddIcon(`icon-user-follow`,`4`)}async Save_TextBox_X(r,o,s,c,l){let u=r||`0`,d=this.RequestVal(`RefPKVal`),f=``;f=u===`0`||u===`1`?`TS.AttrFlow.RollbackPowerAdmin`:u===`2`?`TS.AttrFlow.RollbackPowerNodes`:u===`3`?`TS.AttrFlow.RollbackPowerStations`:`TS.AttrFlow.RollbackPowerEmps`;let p=new a;return p.MyPK=t.GenerGUID(),p.SetValByKey(`FlowNo`,d),p.SetValByKey(`RuleType`,u),p.SetValByKey(`Note`,this.GetPageName(u)+`可以回滚流程`),p.SetPara(`EnName`,f),await p.Insert(),new n(i.GoToUrl,e.UrlEn(f,p.MyPK))}Desc0=`
#### 帮助说明
- **配置说明**：选择此项时，仅系统管理员拥有回滚流程实例的权限，其他用户不可进行回滚操作。
- **如何设置**：在下方选择“管理员”选项，系统将自动将回滚权限限定为管理员。
- **如何执行回滚**：管理员可进入“已完成”列表，打开需要回滚的工作，在工具栏中点击“回滚”按钮，按照提示进行操作，流程将回退到指定的节点或状态。
`;Desc1=`
#### 帮助说明
- **配置说明**：选择此项时，流程的发起人、当前处理人以及所有历史处理人都具备回滚流程实例的权限。
- **如何设置**：在下方选择“流程参与人”选项，系统会自动识别并授权相关人员回滚权限。
- **如何执行回滚**：拥有权限的人员可在“已完成”列表或待办任务中，打开相关工作后，在工具栏中看到“回滚”按钮，点击后按照提示完成流程回滚操作。
`;Desc2=`
#### 帮助说明
- **配置说明**：选择此项后，仅被指定节点的处理人可以对流程进行回滚。
- **如何设置**：在下方的节点列表中勾选允许进行回滚的节点，系统会将节点处理人（节点的最新处理人）自动获得回滚权限。
- **如何执行回滚**：获得权限的节点处理人，在“已完成”或待办中进入相应的流程，工具栏将提供“回滚”按钮，按提示操作即可回滚流程。
`;Desc3=`
#### 帮助说明
- **配置说明**：选择此项后，只有被选定的角色下的人员能够回滚流程实例。
- **如何设置**：在下方列表里选择对应角色，系统会授予该角色的人员回滚权限。
- **如何执行回滚**：具备权限的人员在“已完成”列表或待办任务中，打开流程后可见“回滚”按钮，点击执行回滚操作。
`;Desc4=`
#### 帮助说明
- **配置说明**：选择此项后，只有下方所选的指定人员可以回滚流程实例。
- **如何设置**：在人员选择列表中勾选需要授权的人员，系统会仅对这些人员分配回滚权限。
- **如何执行回滚**：被授权用户可在“已完成”列表或相关任务页面，打开对应工作，按工具栏中的“回滚”按钮进行回滚操作。
`};export{o as GPN_RollbackPower};