package bp.pub;

import bp.da.DataType;
import bp.en.Attr;
import bp.en.Attrs;
import bp.en.Entities;
import bp.en.Entity;
import com.alibaba.fastjson2.JSONObject;

import java.io.File;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;

public class RTFPrintUtil {

    public String createDocByEntity(String className, String pkVal, String subDtlListStr) {
        try {
            // Retrieve Entity
            Entity en = bp.en.ClassFactory.GetEn(className);
            if (en == null) {
                return "err@Class " + className + " not found.";
            }
            en.setPKVal(pkVal);
            if (en.RetrieveFromDBSources() == 0) {
                return "err@Data not found for " + className + " with PK=" + pkVal;
            }

            // Path for RTF Template
            String templateName = className + ".rtf";
            String templatePath = bp.difference.SystemConfig.getPathOfDataUser() + "UploadFile/RTF/" + templateName;

            File templateFile = new File(templatePath);
            if (!templateFile.exists()) {
                return "err@Template not found: " + templatePath;
            }



            // 重新整理明细表列表
            ArrayList<Entities> dtlEnsList = new ArrayList<>();
            if (!DataType.IsNullOrEmpty(subDtlListStr)) {
                com.alibaba.fastjson.JSONArray subDtlList = com.alibaba.fastjson.JSONArray.parseArray(subDtlListStr);
                for (int i = 0; i < subDtlList.size(); i++) {
                    com.alibaba.fastjson.JSONObject dtlObj = subDtlList.getJSONObject(i);
                    String dtlClassName = dtlObj.getString("className");
                    String refKey = dtlObj.getString("refKey");
                    if (!DataType.IsNullOrEmpty(dtlClassName) && !DataType.IsNullOrEmpty(refKey)) {
                        Entities dtlEns = bp.en.ClassFactory.GetEns(dtlClassName);
                        if (dtlEns != null) {
                            dtlEns.Retrieve(refKey, pkVal);
                            dtlEnsList.add(dtlEns);
                        }
                    }
                }
            }

            // Output path
            String file = className + "_" + pkVal + "_" + bp.web.WebUser.getNo() + "_rtf2_" + System.currentTimeMillis() + ".doc";
            String saveDir = bp.difference.SystemConfig.getPathOfDataUser() + "Entity/RTFPrint/" + className + "/";
            String relativeUrl = "/DataUser/Entity/RTFPrint/" + className + "/";

            File dir = new File(saveDir);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            // 读取模板并且替换变量
            String tempFilePath = saveDir + file;
            String rtfStr = this.readRtfTemplateKeepLines(templatePath);
//            String rtfStr = bp.da.Cache.GetBillStr(templatePath, false, className);
            StringBuilder str = new StringBuilder(rtfStr);

            // 获取参数
            Attrs attrs = en.getEnMap().getAttrs();
            List<String> paras = new ArrayList<>();
            for(Attr p : attrs) {
                paras.add(p.getKey());
            }
            // 1. 替换主表标记
            for (String para : paras) {
                if (DataType.IsNullOrEmpty(para) || para.contains(".") || para.equals("IDX")) {
                    continue; // 跳过空或明细表标记
                }

                try {
                    String val = en.GetValStringByKey(para);
                    if (val == null) val = "";

                    // 处理多选字典或特殊映射（如有需要）
                    bp.en.Map map = en.getEnMap();
                    bp.en.Attr attr = map.GetAttrByKey(para);
                    if (attr != null && attr.getMyDataType() == DataType.AppBoolean) {
                        int v = en.GetValIntByKey(para);
                        val = v == 1 ? "是" : "否";
                    } else if (attr != null && attr.getItIsEnum()) {
                        val = en.GetValRefTextByKey(para);
                    }
                    val = this.encodeRtfText(val);
                    str = new StringBuilder(str.toString().replace("<" + para + ">", val));
                } catch (Exception ex) {
                    // 忽略无法解析的参数
                }
            }

            // 2. 替换从表标记
            for (Entities dtls : dtlEnsList) {
                Entity dtl = dtls.getNewEntity();
                String tableName = dtl.getEnMap().getPhysicsTable();
                if (str.indexOf(tableName) == -1) {
                    continue;
                }

                int pos_rowKey = str.indexOf("<" + tableName + ".") + 1;
                int row_start = -1, row_end = -1;
                if (pos_rowKey != -1) {
                    row_start = str.substring(0, pos_rowKey).lastIndexOf("\\nestrow");
                    if (row_start == -1) row_start = str.substring(0, pos_rowKey).lastIndexOf("\\row");
                    row_end = str.substring(pos_rowKey).indexOf("\\nestrow");
                    if (row_end == -1) row_end = str.substring(pos_rowKey).indexOf("\\row");
                }

                if (row_start == -1 || row_end == -1) {
                    continue; //如果没有发现标记.
                }

                // 获得row的数据 (提取需要循环的行模板)
                String row = str.substring(row_start, pos_rowKey + row_end);
                str = new StringBuilder(str.toString().replace(row, ""));

                bp.en.Map map = dtls.getNewEntity().getEnMap();
                for(int i = 0; i < dtls.size(); i++) {
                    String rowData = row;
                    dtl = dtls.get(i);
                    // 替换序号
                    int rowIdx = i + 1;
                    rowData = rowData.replace("<IDX>", String.valueOf(rowIdx));

                    for (bp.en.Attr attr : map.getAttrs()) {
                        String key = attr.getKey();
                        String dataVal = "";

                        switch (attr.getMyDataType()) {
                            case DataType.AppDouble:
                            case DataType.AppFloat:
                                dataVal = dtl.GetValStringByKey(key);
                                break;
                            case DataType.AppMoney:
                                dataVal = dtl.GetValDecimalByKey(key, 2).toString();
                                break;
                            case DataType.AppInt:
                                if (attr.getItIsEnum()) {
                                    dataVal = dtl.GetValStrByKey(key);
                                    rowData = rowData.replace("<" + tableName + "." + key + "Text>", this.encodeRtfText(dtl.GetValRefTextByKey(key)));
                                } else {
                                    dataVal = dtl.GetValStrByKey(key);
                                }
                                break;
                            default:
                                dataVal = dtl.GetValStrByKey(key);
                                break;
                        }
                        rowData = rowData.replace("<" + tableName + "." + key + ">", this.encodeRtfText(dataVal));
                    }
                    str = str.insert(row_start, rowData);
                    row_start += rowData.length();
                }
                // 去掉表头绑定标记（如果有的话）
                str = new StringBuilder(str.toString().replace("<Dtl." + tableName + ">", ""));
            }

            // 3. 从表合计处理
            for (Entities dtls : dtlEnsList) {
                Entity dtl = dtls.getNewEntity();
                String dtlEnName = dtl.toString();
                String shortName = dtlEnName.substring(dtlEnName.lastIndexOf(".") + 1);
                bp.en.Map map = dtl.getEnMap();
                for (bp.en.Attr attr : map.getAttrs()) {
                    String key = "<" + shortName + "." + attr.getKey() + ".SUM>";
                    if (str.indexOf(key) != -1 && attr.getItIsNum()) {
                        str = new StringBuilder(str.toString().replace(key, dtls.GetSumDecimalByKey(attr.getKey()).toString()));
                    }
                    key = "<" + shortName + "." + attr.getKey() + ".SUM.RMB>";
                    if (str.indexOf(key) != -1 && attr.getItIsNum()) {
                        String value = new java.text.DecimalFormat("##0.00").format(dtls.GetSumFloatByKey(attr.getKey()));
                        str = new StringBuilder(str.toString().replace(key, value));
                    }
                    key = "<" + shortName + "." + attr.getKey() + ".SUM.RMBDX>";
                    if (str.indexOf(key) != -1 && attr.getItIsNum()) {
                        str = new StringBuilder(str.toString().replace(key, this.encodeRtfText(DataType.ParseFloatToCache(dtls.GetSumFloatByKey(attr.getKey())))));
                    }
                }
            }

            // 4. 清理残余的无效标签
            str = new StringBuilder(str.toString().replaceAll("<[a-zA-Z0-9_.-]+>", ""));

            // 5. 写入文件
            this.writeRtfKeepBytes(str.toString(), tempFilePath);
            JSONObject result = new JSONObject();
            String fileUrl = relativeUrl + file;
            result.put("url", fileUrl);
            return result.toJSONString();
        } catch (Exception ex) {
            return "err@" + ex.getMessage();
        }
    }

    private String encodeRtfText(String value) {
        if (DataType.IsNullOrEmpty(value)) {
            return "";
        }
        String normalized = value.replace("\r\n", "\n").replace("\r", "\n");
        StringBuilder result = new StringBuilder(normalized.length() * 4);
        for (int i = 0; i < normalized.length(); i++) {
            char c = normalized.charAt(i);
            if (c == '\\' || c == '{' || c == '}') {
                result.append('\\').append(c);
                continue;
            }
            if (c == '\n') {
                result.append(" \\par ");
                continue;
            }
            if (c <= 0x7F) {
                result.append(c);
                continue;
            }
            // Use RTF unicode escape so Chinese text is independent from current font/codepage.
            result.append("\\u").append((short) c).append('?');
        }
        return result.toString();
    }

    private String readRtfTemplateKeepLines(String templatePath) throws IOException {
        byte[] bytes = Files.readAllBytes(Paths.get(templatePath));
        // Keep source bytes 1:1 so RTF line/control boundaries are not altered by charset conversion.
        return new String(bytes, StandardCharsets.ISO_8859_1);
    }

    private void writeRtfKeepBytes(String content, String filePath) throws IOException {
        Files.write(Paths.get(filePath), content.getBytes(StandardCharsets.ISO_8859_1));
    }
}
