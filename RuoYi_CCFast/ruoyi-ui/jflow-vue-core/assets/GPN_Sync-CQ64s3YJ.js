var d=Object.defineProperty;var h=(S,r,e)=>r in S?d(S,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):S[r]=e;var s=(S,r,e)=>h(S,typeof r!="symbol"?r+"":r,e);var o=(S,r,e)=>new Promise((i,n)=>{var c=l=>{try{t(e.next(l))}catch(y){n(y)}},a=l=>{try{t(e.throw(l))}catch(y){n(y)}},t=l=>l.done?i(l.value):Promise.resolve(l.value).then(c,a);t((e=e.apply(S,r)).next())});import{X as u,y as N,B as b,H as f,d1 as F,G as p,k as m}from"./entry/index-D1KiW6Ye-1772173619516.js";import{S as O}from"./GPE_AutoSync-DFz2nDJf.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./PageBaseGroupEdit-XA5NiGIs.js";import"./Help-D0bDMZWg.js";class M extends u{constructor(){super("GPN_Sync");s(this,"SyncName_Help",`
#### 同步名称
- **功能**：创建一条“数据同步”的配置记录。
- **填写说明**：
  - **名称**：展示用名称，例如：日报同步、客户主数据同步
  - **编号**：唯一标识（建议英文/数字/下划线），后续在列表与配置页中以此定位
- **注意事项**：编号必须唯一；若重复会提示更换编号。
`);s(this,"Query_Help",`
#### 选择查询
- **功能**：选择一个查询（SFSearch）作为“源数据”。
- **说明**：同步会按查询定义取数，后续把结果写入目标表/目标实体。
`);s(this,"SyncModel_Help",`
#### 同步模式
- **同步到数据库表**：把查询结果同步写入到一个数据库表（适合做离线报表/中间表/集成表）。
- **同步到后端实体**：把结果写入后端实体对应的表（适合与后端模型直接对接）。
- **同步到前端实体**：把结果写入前端实体（通常用于前端缓存/本地存储类场景，需结合实际实现方式）。
`);s(this,"SyncType_Help",`
#### 同步方式
- **清空方式**：同步前清空目标，再全量写入（适合全量同步）。
- **追加方式**：不清空目标，按规则追加/更新（适合增量同步；是否去重取决于“主键字段”与后续规则）。
`);s(this,"Target_Help",`
#### 表/实体
- **当“同步到数据库表”**：这里选择数据库表名。
- **当“同步到后端实体”**：这里选择后端实体（EnName）。
- **当“同步到前端实体”**：这里选择前端实体（classId）。
`);s(this,"PKField_Help",`
#### 主键字段
- **功能**：用于标识每条同步记录的唯一性。
- **用途**：
  - 清空方式：主要用于生成/校验目标结构
  - 追加方式：用于判断插入/更新（增量同步的关键）
- **示例**：OID、MyPK、No、BillNo 等。
`);s(this,"APIOfSystem",`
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
  `);s(this,"APIOfSelf",`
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
`);s(this,"DBSrc",`
  #### 帮助
  - 数据源：就是链接数据库的工具.
  - 如果没有您的数据源，需要在系统管理里创建一个数据源.
`);s(this,"DBSDBSrcOperarc",`
  #### 帮助
  - 新增：根据设置的同步字段进行插入（同步字段必须包含新增数据主键）。
  - 修改：根据同步的主键值修改其他的同步字段.
  - 删除：根据设置的同步主键字段进行删除。
`);s(this,"DBSrcTable",`
  #### 帮助
  - 选择要同步数据的表.
  - 注意不能选择视图
  - 完成之后就需要设置字段的同步对应关系.

`);this.PageTitle="新建数据同步",this.ForEntityClassID="TS.AttrFlow.SyncData"}Init(){return o(this,null,function*(){this.AddGroup("A","新建数据同步"),this.TextBox2_NameNo("Sync","同步名称",this.SyncName_Help,"","编号","名称",""),this.SelectItemsByGroupList("Sync.SFSearch","查询",this.Query_Help,!1,N.srcDBSrc,N.srcDBSFSearch);let e=[{No:0,Name:"同步到数据库表"},{No:1,Name:"同步到后端实体"},{No:2,Name:"同步到前端实体"}];this.SelectItemsByList("Sync.SFSearch.SyncModel","同步模式",this.SyncModel_Help,!1,JSON.stringify(e)),e=[{No:0,Name:"清空方式"},{No:1,Name:"追加方式"}],this.SelectItemsByList("Sync.SFSearch.SyncModel.SyncType","同步方式",this.SyncType_Help,!1,JSON.stringify(e)),this.SelectItemsByList("Sync.SFSearch.SyncModel.SyncType.EnName","表/实体",this.Target_Help,!1,()=>o(this,null,function*(){return yield this.DBSrc_GenerTables()})),this.TextBox1_Name("Sync.SFSearch.SyncModel.SyncType.EnName.PKField","主键字段",this.PKField_Help,"主键字段","","例如：OID / MyPK / No")})}GenerSorts(){return o(this,null,function*(){return Promise.resolve([])})}DBSrc_GenerTables(){return o(this,null,function*(){const e=this.RequestVal("tb1","Sync.SFSearch.SyncModel");if(e==0){const i=this.RefPKVal||this.RequestVal("RefPKVal"),n=new b("BP.Sys.SFDBSrc",i);yield n.Retrieve();const c=yield n.DoMethodReturnJSON("GetTablesJson");return JSON.stringify(c)}if(e==1){const n=yield new f("BP.WF.HttpHandler.WF_Comm").DoMethodReturnJson("GetEns"),c=Object.keys(n||{});return JSON.stringify(c.filter(a=>a.startsWith("BP.WF")==!1&&a.startsWith("BP.Port")==!1&&a.startsWith("BP.Sys")==!1&&a.startsWith("BP.CCFast")==!1&&a.startsWith("BP.CCBill")==!1&&a.startsWith("BP.CCOA")==!1&&a.startsWith("BP.Template")==!1&&a.startsWith("BP.En")==!1).map(a=>({No:a,Name:`${n[a]}`})))}if(e==2)return JSON.stringify(F.map(i=>({No:i.classId,Name:`${i.desc}(${i.classId})`})))})}Save_TextBox_X(e,i,n,c,a){return o(this,null,function*(){const t=new O;if(e=="Sync")return t.No=c,(yield t.RetrieveFromDBSources())==1?new p(m.Error,"同步编号["+c+"]已经存在，请更换编号"):void 0;if(e!="Sync.SFSearch.SyncModel.SyncType.EnName.PKField")return;t.No=this.RequestVal("tb2","Sync"),t.Name=this.RequestVal("tb1","Sync"),t.DBSrcNo=this.RefPKVal||this.RequestVal("RefPKVal"),t.SFSearchNo=this.RequestVal("tb1","Sync.SFSearch"),t.SFSearchName=this.RequestVal("tb2","Sync.SFSearch"),t.SyncModel=this.RequestVal("tb1","Sync.SFSearch.SyncModel"),t.SyncType=this.RequestVal("tb1","Sync.SFSearch.SyncModel.SyncType"),t.EnTableName=this.RequestVal("tb1","Sync.SFSearch.SyncModel.SyncType.EnName"),t.PKName=n,yield t.Insert();const l="/@/WF/Comm/En.vue?EnName=TS.FrmUI.Sync&PKVal="+t.No;return new p(m.GoToUrl,l)})}}export{M as GPN_Sync};
