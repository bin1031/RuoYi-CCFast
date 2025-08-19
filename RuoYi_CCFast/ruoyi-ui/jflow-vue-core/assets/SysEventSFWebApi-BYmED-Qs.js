var T=Object.defineProperty;var m=(n,r,e)=>r in n?T(n,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[r]=e;var c=(n,r,e)=>m(n,typeof r!="symbol"?r+"":r,e);var a=(n,r,e)=>new Promise((t,l)=>{var p=s=>{try{u(e.next(s))}catch(i){l(i)}},S=s=>{try{u(e.throw(s))}catch(i){l(i)}},u=s=>s.done?t(s.value):Promise.resolve(s.value).then(p,S);u((e=e.apply(n,r)).next())});import{n as A,U as D,h as P,cW as d,i as g,j as y,B as h}from"./entry/index-CEUR48pE-1755333736758.js";import{SysEventAttr as o}from"./SysEvent-BAwUG57V.js";import{SFProc as f}from"./SFProc-C3i_Gx2f.js";import"./vue-BCFGkJ-A.js";import"./antd-0zMMSKla.js";import"./SFParaSln-Df554exu.js";class b extends A{constructor(e){super("TS.Sys.SysEventSFWebApi");c(this,"Help",`  
  ### 帮助  
  
  #### POST模式  
  - 输入完整的URL，例如: \`http://ccbpm.cn:9090?xx=@FK_Flow&xx=@WebUser.No&xx=@WebUser.Name&...\`  
    （注意：这里只展示了部分参数，实际使用时需要包含所有必要的参数）  
  - 全量模式会对表单的全部字段数据进行格式封装，例如JSON格式：  
    \`\`\`json  
    {  
      "AtPara": "",  
      "SQR": "admin",  
      "Rec": "admin",  
      "RDT": "2024-05-14",  
      ...  
    }  
    \`\`\`  
  - Java接口定义规则：  
    \`\`\`java  
    @PostMapping("/ceshi")  
    @ResponseBody  
    public Object ceshi(@RequestBody Map<String, Object> map, String token, String nodeId) {  
      // 方法实现  
    }  
    \`\`\`  
  - .NET接口定义规则：  
    \`\`\`csharp  
    [HttpPost]  
    public object ceshi([FromBody] dynamic data, string token, string workId) {  
      // 方法实现  
    }  
    \`\`\`  
  
  #### GET模式  
  - 输入完整的URL，与POST模式类似，但通常不包含请求体。  
  
  ### 返回值格式  
  - 成功时：  
    \`\`\`json  
    {  
      "message": "执行成功",  
      "code": 200,  
      "data": "",  
      "msg": "具体执行成功的消息（可选）"  
    }  
    \`\`\`  
  - 失败时：  
    \`\`\`json  
    {  
      "message": "执行失败",  
      "code": 500,  
      "data": "",  
      "msg": "具体执行失败的消息"  
    }  
    \`\`\`  
`);e&&(this.MyPK=e)}get HisUAC(){const e=new D;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new P("Sys_FrmEvent","服务事件");e.AddMyPK(),e.AddTBString(o.RefPKVal,null,"关键值",!1,!0,0,100,10),e.AddTBString(o.EventID,null,"事件标记",!0,!0,0,100,150),e.AddTBString(o.EventName,null,"事件名称",!0,!0,0,100,150),e.AddTBString(o.EventDoType,null,"执行标记",!0,!0,0,100,100),e.AddTBString(o.EventDoTypeT,null,"执行标记T",!1,!0,0,100,100),e.AddTBString("FrmID",null,"表单ID",!0,!0,0,100,10),e.AddTBString("FlowNo",null,"流程编号",!0,!0,0,5,10),e.AddTBInt("NodeID",0,"节点ID",!0,!0),e.AddGroupAttr("WebAPI配置"),e.AddDDLStringEnum("RequestMethod","Get","请求模式","@GET=GET@POST=POST",!0,"",!1,0),e.AddDDLStringEnum("ParaDTModel","1","数据格式","@0=From格式@1=JSON格式",!0,this.HelpParaModel),e.AddTBString("DoDoc",null,"接口地址",!0,!1,0,200,600,!0,d.Help_APISelectStatement),e.AddTBStringDoc("PostDoc",null,"POST内容",!0,!1,!0,d.Help_PostDoc),e.AddTBStringDoc("HeaderDoc",null,"Header内容",!0,!1,!0,d.Help_HeaderDoc),e.AddGroupAttr("测试设置"),e.AddTBString("TestParas",null,"测试参数",!0,!1,0,1e3,600,!0,d.Help_TestParas),e.AddTBString("Remark",null,"备注",!0,!1,0,100,20,!0);const t=new g;return t.Title="测试实例",t.ClassMethod="DoTest",t.RefMethodType=y.Func,t.IsCanBatch=!1,t.IsForEns=!0,t.Icon="icon-link",e.AddRefMethod(t),this._enMap=e,this._enMap}DoTest(){return a(this,null,function*(){try{const e=new h("BP.Sys.FrmEvent");return e.setPK(this.MyPK),yield e.RetrieveFromDBSources(),(yield e.DoMethodReturnString("ToTestWebApi")).data}catch(e){return e}})}GenerParas(){return a(this,null,function*(){const e=new f(this.DoDoc);yield e.Retrieve();const t=this.MyPK;return yield e.AddSln(t,this.FrmID)})}beforeInsert(){return a(this,null,function*(){return Promise.resolve(!0)})}beforeUpdateInsertAction(){return a(this,null,function*(){return Promise.resolve(!0)})}}export{b as SysEventSFWebApi};
