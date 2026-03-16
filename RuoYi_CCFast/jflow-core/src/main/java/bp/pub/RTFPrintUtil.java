package bp.pub;

import bp.da.DataType;
import bp.en.Attr;
import bp.en.Attrs;
import bp.en.Entities;
import bp.en.Entity;
import bp.en.UIContralType;
import com.alibaba.fastjson2.JSONObject;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.Base64;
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
                    if (this.isImageAttr(attr)) {
                        String imageRtf = this.buildImageRtf(val, attr);
                        if (imageRtf != null) {
                            str = new StringBuilder(str.toString().replace("<" + para + ">", imageRtf));
                            continue;
                        }
                    }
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
                        String replacement = this.encodeRtfText(dataVal);
                        if (this.isImageAttr(attr)) {
                            String imageRtf = this.buildImageRtf(dataVal, attr);
                            if (imageRtf != null) {
                                replacement = imageRtf;
                            }
                        }
                        rowData = rowData.replace("<" + tableName + "." + key + ">", replacement);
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

    private boolean isImageAttr(Attr attr) {
        if (attr == null) {
            return false;
        }
        UIContralType uiContralType = attr.getUIContralType();
        return uiContralType == UIContralType.HandWriting || uiContralType == UIContralType.FrmImgAth;
    }

    private String buildImageRtf(String value, Attr attr) {
        if (DataType.IsNullOrEmpty(value)) {
            return null;
        }

        String normalizedValue = value.trim();
        try {
            if (normalizedValue.startsWith("data:image/")) {
                return this.buildImageRtfFromBase64(normalizedValue, attr);
            }

            String filePath = this.resolveImageFilePath(normalizedValue);
            if (DataType.IsNullOrEmpty(filePath)) {
                return null;
            }

            File imageFile = new File(filePath);
            if (!imageFile.exists() || !imageFile.isFile()) {
                return null;
            }

            BufferedImage image = ImageIO.read(imageFile);
            if (image == null) {
                return null;
            }

            String hex = RTFEngine.ImageTo16String(imageFile.getAbsolutePath());
            if (DataType.IsNullOrEmpty(hex)) {
                return null;
            }

            return this.toRtfPict(hex, image.getWidth(), image.getHeight(), this.getRtfImageType(imageFile.getName(), null), attr);
        } catch (Exception ex) {
            return null;
        }
    }

    private String buildImageRtfFromBase64(String value, Attr attr) throws IOException {
        int commaIdx = value.indexOf(',');
        if (commaIdx <= 0 || commaIdx == value.length() - 1) {
            return null;
        }

        String meta = value.substring(0, commaIdx).toLowerCase();
        String base64 = value.substring(commaIdx + 1);
        byte[] bytes = Base64.getDecoder().decode(base64);
        BufferedImage image = ImageIO.read(new ByteArrayInputStream(bytes));
        if (image == null) {
            return null;
        }

        return this.toRtfPict(this.bytesToHex(bytes), image.getWidth(), image.getHeight(), this.getRtfImageType(null, meta), attr);
    }

    private String resolveImageFilePath(String value) {
        String normalized = value.replace("\\", "/").trim();
        if (normalized.startsWith("\"") && normalized.endsWith("\"") && normalized.length() > 1) {
            normalized = normalized.substring(1, normalized.length() - 1);
        }

        try {
            normalized = java.net.URLDecoder.decode(normalized, StandardCharsets.UTF_8.name());
        } catch (UnsupportedEncodingException ex) {
            // UTF-8 is always expected to exist; keep original value if decoding unexpectedly fails.
        }

        if (normalized.startsWith("http://") || normalized.startsWith("https://")) {
            int dataUserIdx = normalized.indexOf("/DataUser/");
            if (dataUserIdx >= 0) {
                normalized = normalized.substring(dataUserIdx);
            }
        }

        String dataUserPath = bp.difference.SystemConfig.getPathOfDataUser().replace("\\", "/");
        if (normalized.startsWith(dataUserPath)) {
            return normalized;
        }

        if (normalized.startsWith("/DataUser/")) {
            return dataUserPath + normalized.substring("/DataUser/".length());
        }

        if (normalized.startsWith("DataUser/")) {
            return dataUserPath + normalized.substring("DataUser/".length());
        }

        File directFile = new File(normalized);
        if (directFile.exists()) {
            return directFile.getAbsolutePath();
        }

        return dataUserPath + normalized.replaceFirst("^/+", "");
    }

    private String bytesToHex(byte[] bytes) {
        StringBuilder hex = new StringBuilder(bytes.length * 2 + bytes.length / 32 + 8);
        for (int i = 0; i < bytes.length; i++) {
            if (i % 32 == 0) {
                hex.append('\n');
            }
            int num = bytes[i] & 0xFF;
            hex.append(Character.forDigit((num >> 4) & 0x0F, 16));
            hex.append(Character.forDigit(num & 0x0F, 16));
        }
        return hex.toString();
    }

    private String getRtfImageType(String fileName, String meta) {
        String lower = "";
        if (!DataType.IsNullOrEmpty(fileName)) {
            lower = fileName.toLowerCase();
        } else if (!DataType.IsNullOrEmpty(meta)) {
            lower = meta.toLowerCase();
        }

        if (lower.contains("png")) {
            return "\\pngblip";
        }
        return "\\jpegblip";
    }

    private String toRtfPict(String hex, int width, int height, String imageType, Attr attr) {
        if (DataType.IsNullOrEmpty(hex) || width <= 0 || height <= 0) {
            return null;
        }

        int[] targetSize = this.resolveTargetImageSize(width, height, attr);
        StringBuilder pict = new StringBuilder(hex.length() + 96);
        pict.append("\n");
        pict.append("{\\pict");
        pict.append(imageType);
        pict.append("\\picw").append(width);
        pict.append("\\pich").append(height);
        pict.append("\\picscalex100");
        pict.append("\\picscaley100");
        pict.append("\\picwgoal").append(targetSize[0] * 15);
        pict.append("\\pichgoal").append(targetSize[1] * 15);
        pict.append(hex).append("}");
        pict.append("\n");
        return pict.toString();
    }

    private int[] resolveTargetImageSize(int width, int height, Attr attr) {
        int maxWidth = 160;
        int maxHeight = 90;

        if (attr != null) {
            if (attr.getUIWidth() > 20) {
                maxWidth = Math.round(attr.getUIWidth());
            }

            int configuredHeight = attr.getUIHeight() > 0 ? attr.getUIHeight() / 10 : 0;
            if (configuredHeight > 20) {
                maxHeight = configuredHeight;
            }

            if (attr.getUIContralType() == UIContralType.HandWriting) {
                maxWidth = Math.max(maxWidth, 180);
                maxHeight = Math.max(maxHeight, 60);
            }
        }

        double scale = Math.min(1D, Math.min((double) maxWidth / width, (double) maxHeight / height));
        int targetWidth = Math.max(1, (int) Math.round(width * scale));
        int targetHeight = Math.max(1, (int) Math.round(height * scale));
        return new int[]{targetWidth, targetHeight};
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
