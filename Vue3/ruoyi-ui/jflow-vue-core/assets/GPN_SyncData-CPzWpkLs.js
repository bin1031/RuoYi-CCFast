var O=Object.defineProperty;var I=(n,i,e)=>i in n?O(n,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[i]=e;var m=(n,i,e)=>I(n,typeof i!="symbol"?i+"":i,e);var S=(n,i,e)=>new Promise((s,a)=>{var o=t=>{try{c(e.next(t))}catch(l){a(l)}},D=t=>{try{c(e.throw(t))}catch(l){a(l)}},c=t=>t.done?s(t.value):Promise.resolve(t.value).then(o,D);c((e=e.apply(n,i)).next())});import{SyncData as N}from"./SyncData-BrIc1ZA5.js";import{SyncDataField as R}from"./SyncDataField-BWENoGSb.js";import{bb as w,B,G as d,l as p,D as P}from"./entry/index-C_RM7np7-1736749489674.js";import{GloComm as f}from"./GloComm-CLviCZho.js";import"./DBAccess-09yUeO86.js";import"./SFTable-CVRf2lVj.js";import"./SFDBSrc-EUpGZjhG.js";import"./vue-CFLg8W-6.js";import"./antd-Bx0gJLvA.js";import"./SFPara-BpQKt-U1.js";import"./SFColumn-379yQWjj.js";import"./MapAttr-DpxWWG8_.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./FrmTrack-Drld-fOL.js";class W extends w{constructor(){super("GPN_SyncData");m(this,"APIOfSystem",`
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
  `);m(this,"APIOfSelf",`
 ### 帮助
 - 请输入API地址。
 - 格式为: \`http://xxx.xxx.xxxx\`

 ### 写入数据说明
- 系统会把流程的\`主表数据\`、\`从表数据\`、\`从表附件数据\`、\`表格附件附件数据\`形成一个JSON传入到您的接口里。
- 您需要接收这个JSON数据实体来处理它。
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
`);m(this,"DBSrc",`
  #### 帮助
  - 数据源：就是链接数据库的工具.
  - 如果没有您的数据源，需要在系统管理里创建一个数据源.
`);m(this,"DBSrcTable",`
  #### 帮助
  - 选择要同步数据的表.
  - 注意不能选择视图
  - 完成之后就需要设置字段的同步对应关系.

`);this.PageTitle="新建数据同步",this.ForEntityClassID="TS.AttrFlow.SyncData"}Init(){return S(this,null,function*(){this.AddGroup("A","新建数据同步"),this.AddBlank("APIOfSystem","同步到内置的API接口",this.APIOfSystem),this.TextBox1_Name("APIOfSelf","同步到API接口",this.APIOfSelf,"输入API","http://","请输入API接口地址"),this.SelectItemsByList("DBSrc","数据源",this.DBSrc,!1,"SELECT No,Name FROM Sys_SFDBSrc"),this.SelectItemsByList("DBSrc.Table","表",this.DBSrcTable,!1,this.DBSrc_GenerTables),this.SelectItemsByList("DBSrc.Table.PKField","表的主键",this.DBSrcTable,!1,this.DBSrc_GenerTable_PKField,!0,!0),this.SelectItemsByList("DBSrc.Table.PKField.Fields","要同步的字段",this.DBSrcTable,!0,this.DBSrc_GenerTable_PKField,!0,!0);const s=this.RequestVal("RefPKVal"),a="ND"+Number(s)+"Rpt",o=`
    SELECT DISTINCT A.FK_Frm as No, B.Name as Name FROM WF_FrmNode A,Sys_MapData B WHERE A.FK_Flow=${s} AND A.FK_Frm=B.No
     UNION
    SELECT '${a}' as No, '${a}流程业务表' as Name FROM Port_Emp where No='admin' 
    `;this.SelectItemsByList("DBSrc.Table.PKField.Fields.Frm","数据源表单",this.HelpUn,!1,o),this.AddGroup("B","数据源管理"),this.AddBlank("AdminDBSrc","数据源维护",""),this.AddBlank("AdminDBSrc.ToUrl","修改","")})}GenerSorts(){return S(this,null,function*(){return Promise.resolve([])})}DBSrc_GenerTables(){return S(this,null,function*(){const e=this.RequestVal("tb1","DBSrc"),s=new B("BP.Sys.SFDBSrc",e);yield s.Retrieve();const a=yield s.DoMethodReturnJSON("GetTablesJson");return JSON.stringify(a)})}DBSrc_GenerTable_PKField(){return S(this,null,function*(){const e=this.RequestVal("tb1","DBSrc"),s=this.RequestVal("tb1","DBSrc.Table"),a=new B("BP.Sys.SFDBSrc",e);yield a.Retrieve();const o=yield a.DoMethodReturnJSON("GetTableFieldsJson",s);return JSON.stringify(o)})}Save_TextBox_X(e,s,a,o,D){return S(this,null,function*(){if(e=="AdminDBSrc"||e=="AdminDBSrc.ToUrl"){const t="/@/WF/Comm/Search.vue?EnName=TS.Sys.SFDBSrc";return new d(p.GoToUrl,t)}const c=this.RequestVal("RefPKVal");if(console.warn("未使用的变量:",s,D),a==="APIOfSystem"){const t=new N;t.FlowNo=c,t.SyncType="APIOfSystem",t.SyncTypeT="系统内置的API",t.Note=a+o,t.DBSrc=a,t.SetPara("EnName","TS.AttrFlow.SyncDataByAPI"),yield t.Insert();const l="/@/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.MyPK;return new d(p.GoToUrl,l)}if(e==="APIOfSelf"){const t=new N;t.FlowNo=c,t.SyncType="APIOfSelf",t.Note="同步到API接口："+a,t.APIUrl=a,t.PTable="无",t.PTableName="无",t.TablePKName="无",t.TablePKType="无",t.FrmID="无",t.FrmName="无",t.SetPara("EnName","TS.AttrFlow.SyncDataByAPI"),yield t.Insert();const l=f.UrlEnOnly(t.GetParaString("EnName",""),t.MyPK);return new d(p.GoToUrl,l)}if(e!=="DBSrc"&&!(e=="DBSrc.Table"||e==="DBSrc.Table.PKField"||e=="DBSrc.Table.PKField.Fields")){if(e==="DBSrc.Table.PKField.Fields.Frm"){const t=new N;t.FlowNo=c,t.SyncType="DBSrc",t.SyncTypeT="数据源",t.Note="把流程数据同步到数据源上:"+this.RequestVal("tb1","DBSrc"),t.DBSrc=this.RequestVal("tb1","DBSrc"),t.DBSrcT=this.RequestVal("tb2","DBSrc"),t.Src=this.RequestVal("tb1","DBSrc"),t.SetPara("EnName","TS.AttrFlow.SyncDataByDBSrc"),t.PTable=this.RequestVal("tb1","DBSrc.Table"),t.PTableName=this.RequestVal("tb2","DBSrc.Table"),t.FrmID=this.RequestVal("tb1","DBSrc.Table.PKField.Fields.Frm"),t.FrmName=this.RequestVal("tb2","DBSrc.Table.PKField.Fields.Frm");const l=this.RequestVal("tb1","DBSrc.Table.PKField").split("=");t.TablePKName=l[0],t.TablePKType=l[1],yield t.Insert();const F=this.RequestVal("tb1","DBSrc.Table.PKField.Fields").split(","),A=this.RequestVal("tb2","DBSrc.Table.PKField.Fields").split(","),r=new R;for(let b=0;b<F.length;b++){const y=F[b],T=y.split("=")[0],u=y.split("=")[1].toLowerCase();T==t.TablePKName||(r.MyPK=t.PKVal+"_"+T,(yield r.IsExits())==!0)||(r.RefPKVal=t.PKVal,r.AttrKey=T,r.AttrName=A[b],u.includes("int")==!0&&(r.AttrType=P.AppFloat,r.AttrTypeT="数值"),u.includes("char")==!0&&(r.AttrType=P.AppString,r.AttrTypeT="文本"),u.includes("int")==!0&&(r.AttrType=P.AppInt,r.AttrTypeT="整形"),r.FrmID=t.FrmID,r.FlowNo=this.RefPKVal,yield r.Insert())}const h=f.UrlEnOnly(t.GetParaString("EnName",""),t.MyPK);return new d(p.GoToUrl,h)}alert("没有判断的页面类型:["+e+"]")}})}}export{W as GPN_SyncData};
