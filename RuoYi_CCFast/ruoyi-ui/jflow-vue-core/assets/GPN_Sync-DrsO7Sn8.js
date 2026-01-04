var p=Object.defineProperty;var h=(i,r,t)=>r in i?p(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var l=(i,r,t)=>h(i,typeof r!="symbol"?r+"":r,t);var o=(i,r,t)=>new Promise((n,s)=>{var S=e=>{try{m(t.next(e))}catch(c){s(c)}},a=e=>{try{m(t.throw(e))}catch(c){s(c)}},m=e=>e.done?n(e.value):Promise.resolve(e.value).then(S,a);m((t=t.apply(i,r)).next())});import{V as u,y as N,B as b,H as f,d3 as F,G as y,k as d}from"./entry/index-BxABNOAN-1767487484436.js";import{S as O}from"./GPE_AutoSync-CUI5KL9K.js";import"./vue-3QyFLXOr.js";import"./antd-D6ttgieH.js";import"./PageBaseGroupEdit-DtM3K1mU.js";import"./Help-D0bDMZWg.js";class g extends u{constructor(){super("GPN_Sync");l(this,"APIOfSystem",`
  #### 帮助
  - 选择同步模式: ccbpm提供了三种同步模式.
  - 请仔细阅读每种模式.
  #### 同步到数据源
  - 选择一个数据源,如果列表里没有就配置一个数据源.
  - 选择要同步的表
  - 之后流程字段与表字段的同步关系.
  #### 同步到自定义的API
  - 输入一个API 地址.
  - 系统就会把流程运行的数据同步到这个地址里面去.
  #### 同步到内置的API
  - 系统提供一个内置的API接口，按照设置的同步时间点,系统就会数据写入到这个接口里面去.
  - 您可以重写这个接口，把后把数据写入到指定的位置.
  `);l(this,"APIOfSelf",`
 ### 帮助
 - 请输入API地址。
 - 格式为: \`http://xxx.xxx.xxxx\`

 ### 写入数据说明
- 系统会把流程的\`主表数据\`、\`从表数据\`、\`从表附件数据\`、\`表格附件附件数据\`形成一个JSON传入到您的接口里。
- 您需要接收这个JSON数据实体来处理它。
- 审核立场(FWCView),值表示的含义
  - -2: 没有启用审核组件或者没有配置审核立场，
  - -1: 启用审核组件配置审核立场但没有选择审核立场，
  - 其他值:就是选择的立场
- 下面是JSON示例：

\`\`\`json
{
  "mainTable": {
    "Emps": "",
    "FK_DeptName": "集团总部",
    "FK_NY": "2024-11",
    "SQDept": "集团总部",
    "SQR": "admin",
    "SQRQ": "2024-11-20",
    "ChuFaShiQiDong": "4324",
    "QingJiaYuanYin": "6565",
    "QingJiaLeiXing": "1",
    "FWCView":"1", 
    "oid": "1853315159"
  },
  "dtls": [
    {
      "dtlNo": "ND401MingXiBiao",
      "dtl": [
        {
          "dtlData": {
            "ZiDuan1": "666",
            "ZiDuan2": "777",
            "Idx": "0"
          },
          "dtlAths": []
        }
      ]
    }
  ],
  "aths": [
    {
      "attachmentid": "ND401_QJCLTJ",
      "athdb": {
        "fileFullName": "D%3A%5CJFlow2024%5Cjflow-web%5Csrc%5Cmain%5Cwebapp%5CDataUser%2FUploadFile%5CND401%5C%2F1853315159%2Fbe4b3ad8a85740df950bd029bf46d055.pdf",
        "fileName": "NewPortableDocument1.pdf",
        "sort": "",
        "fileExts": "pdf",
        "rdt": "11-20 10:42",
        "myPK": "be4b3ad8a85740df950bd029bf46d055",
        "refPKVal": "1853315159",
        "rec": "admin",
        "recName": "admin",
        "fk_dept": "100",
        "fk_deptName": "集团总部"
      }
    }
  ]
}
\`\`\`

#### JSON说明
- \`mainTable\` 为主表数据，包含表单中字段值和系统字段值。
- \`dtls\` 为从表数据集合。
- \`aths\` 为附件数据集合，需要注意的是附件全路径（\`fileFullName\`）使用了URL编码，接收到后需要做解码处理。

#### URL解码 NetCore
\`\`\`c#
System.Net.WebUtility.UrlDecode(fileFullName);
\`\`\`
#### URL解码 JAVA
\`\`\`java
import cn.hutool.json.JSONObject;
import cn.hutool.json.JSONUtil;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.SortedMap;
import java.util.TreeMap;
/**
 * Java接收API的例子
 * 注：以下代码仅供参考
 */
@RestController
public class TestController {

    @PostMapping("/testReceive")
    @ResponseBody
    public Object testReceive(@RequestBody Map<String,Object> map){
        System.out.println(map);
        JSONObject obj = JSONUtil.parseObj(map);
        JSONObject mainTable = obj.getJSONObject("mainTable"); //主表数据
        JSONArray dtls = obj.getJSONArray("dtls"); //从表数据集合
        JSONArray aths = obj.getJSONArray("aths"); //附件数据集合
        if(!aths.isEmpty()){
            String fileFullName = aths.getJSONObject(0).getJSONObject("athdb").getStr("fileFullName");
            java.net.URLDecoder.decode(fileFullName, "UTF-8"); //URL解码
        }
        SortedMap<Object, Object> sortedMap = new TreeMap<Object, Object>() {
            private static final long serialVersionUID = 1L;
            {
                put("message", "执行成功");
                put("code", 200);
                put("data", JSONUtil.toJsonStr(JSONUtil.parseObj(map)));
                put("msg", "");
            }};
        return JSONUtil.toJsonStr(sortedMap);
    }
}
\`\`\`
`);l(this,"DBSrc",`
  #### 帮助
  - 数据源：就是链接数据库的工具.
  - 如果没有您的数据源，需要在系统管理里创建一个数据源.
`);l(this,"DBSDBSrcOperarc",`
  #### 帮助
  - 新增：根据设置的同步字段进行插入（同步字段必须包含新增数据主键）。
  - 修改：根据同步的主键值修改其他的同步字段.
  - 删除：根据设置的同步主键字段进行删除。
`);l(this,"DBSrcTable",`
  #### 帮助
  - 选择要同步数据的表.
  - 注意不能选择视图
  - 完成之后就需要设置字段的同步对应关系.

`);this.PageTitle="新建数据同步",this.ForEntityClassID="TS.AttrFlow.SyncData"}Init(){return o(this,null,function*(){this.AddGroup("A","新建数据同步"),this.TextBox2_NameNo("Sync","同步名称","","","编号","名称",""),this.SelectItemsByGroupList("Sync.SFSearch","查询","",!0,N.srcDBSrc,N.srcDBSFSearch);let t=[{No:0,Name:"同步到数据库表"},{No:1,Name:"同步到后端实体"},{No:2,Name:"同步到前端实体"}];this.SelectItemsByList("Sync.SFSearch.SyncModel","同步模式","",!1,JSON.stringify(t)),t=[{No:0,Name:"清空方式"},{No:1,Name:"追加方式"}],this.SelectItemsByList("Sync.SFSearch.SyncModel.SyncType","同步方式","",!1,JSON.stringify(t)),this.SelectItemsByList("Sync.SFSearch.SyncModel.SyncType.EnName","表/实体","",!1,this.DBSrc_GenerTables),this.TextBox1_Name("Sync.SFSearch.SyncModel.SyncType.EnName.PKField","主键","","","")})}GenerSorts(){return o(this,null,function*(){return Promise.resolve([])})}DBSrc_GenerTables(){return o(this,null,function*(){const t=this.RequestVal("tb1","Sync.SFSearch.SyncModel");if(t==0){const n=this.RequestVal("RefPKVal"),s=new b("BP.Sys.SFDBSrc",n);yield s.Retrieve();const S=yield s.DoMethodReturnJSON("GetTablesJson");return JSON.stringify(S)}if(t==1){const s=yield new f("BP.WF.HttpHandler.WF_Comm").DoMethodReturnString("GetEns"),S=Object.keys(s);return JSON.stringify(S.filter(a=>a.startsWith("BP.WF")==!1&&a.startsWith("BP.Port")==!1&&a.startsWith("BP.Sys")==!1&&a.startsWith("BP.CCFast")==!1&&a.startsWith("BP.CCBill")==!1&&a.startsWith("BP.CCOA")==!1&&a.startsWith("BP.Template")==!1&&a.startsWith("BP.En")==!1).map(a=>({No:a,Name:`${s[a]}`})))}if(t==2)return JSON.stringify(F.map(n=>({No:n.classId,Name:`${n.desc}(${n.classId})`})))})}Save_TextBox_X(t,n,s,S,a,m){return o(this,null,function*(){const e=new O;if(t=="Sync"&&(e.No=S,(yield e.RetrieveFromDBSources())==1))return new y(d.Error,"同步名称["+s+"]已经存在，请重命名");if(t!="Sync.SFSearch.SyncModel.SyncType.EnName.PKField")return;e.No=this.RequestVal("tb2","Sync"),e.Name=this.RequestVal("tb1","Sync"),e.DBSrcNo=this.RequestVal("RefPKVal"),e.SFSearchNo=this.RequestVal("tb1","Sync.SFSearch"),e.SFSearchName=this.RequestVal("tb2","Sync.SFSearch"),e.SyncModel=this.RequestVal("tb1","Sync.SFSearch.SyncModel"),e.SyncType=this.RequestVal("tb1","Sync.SFSearch.SyncModel.SyncType"),e.EnName=this.RequestVal("tb1","Sync.SFSearch.SyncModel.SyncType.EnName"),e.PKName=s,yield e.Insert();const c="/@/WF/Comm/En.vue?EnName=TS.FrmUI.Sync&PKVal="+e.No;return new y(d.GoToUrl,c)})}}export{g as GPN_Sync};
