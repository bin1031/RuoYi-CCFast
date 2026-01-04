package bp.tools;

import bp.da.DataTable;
import bp.da.DataRow;
import bp.da.DataColumn;
import bp.da.DataColumnCollection;
import org.dom4j.Document;
import org.dom4j.Element;
import org.dom4j.io.SAXReader;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

/**
 * YIX文件解析工具类
 * 用于解析标签配置文件(.yix)，提取ValueTextEntity元素并转换为DataTable
 * 
 * @author Auto Generated
 */
public class YixFileParser {
    
    /**
     * 解析YIX文件（XML字符串），获取所有ValueTextEntity的DataTable集合
     * 
     * @param xml XML字符串内容
     * @return 包含所有ValueTextEntity数据的DataTable
     * @throws Exception
     */
    public static DataTable parseValueTextEntities(String xml) throws Exception {
        DataTable dataTable = new DataTable("ValueTextEntity");
        DataColumnCollection columns = new DataColumnCollection(dataTable);
        
        // 定义列
        String[] columnNames = {
            "TextType", "SerialNoName", "DateTimeFormat", 
            "TextValue", "DataSourceName", "PlugInName", "DayOffset"
        };
        
        for (String colName : columnNames) {
            if (!columns.contains(colName)) {
                columns.Add(new DataColumn(colName));
            }
        }
        dataTable.Columns = columns;
        

        SAXReader reader = new SAXReader();
        Document document = reader.read(new ByteArrayInputStream(xml.getBytes("UTF-8")));
        Element root = document.getRootElement();
        
        // 递归查找所有ValueTextEntity节点（不使用XPath，避免依赖问题）
        List<Element> valueTextEntities = new java.util.ArrayList<Element>();
        findValueTextEntities(root, valueTextEntities);
        
        // 遍历每个ValueTextEntity
        for (Element entity : valueTextEntities) {
            DataRow row = dataTable.NewRow();
            
            // 获取所有子元素的值
            @SuppressWarnings("unchecked")
            Iterator<Element> iterator = entity.elementIterator();
            
            // 先处理子元素
            while (iterator.hasNext()) {
                Element child = iterator.next();
                String childName = child.getName();
                String childValue = child.getTextTrim();
                
                // 处理CDATA内容
                if ((childValue == null || childValue.isEmpty()) && child.getText() != null) {
                    childValue = child.getText().trim();
                }
                if (childValue == null) {
                    childValue = "";
                }
                
                if (columns.contains(childName)) {
                    row.setValue(childName, childValue);
                }
            }
            
            // 处理属性（如果有）
            @SuppressWarnings("unchecked")
            Iterator<org.dom4j.Attribute> attrIterator = entity.attributeIterator();
            while (attrIterator.hasNext()) {
                org.dom4j.Attribute attr = attrIterator.next();
                String attrName = attr.getName();
                String attrValue = attr.getValue();
                
                if (columns.contains(attrName)) {
                    row.setValue(attrName, attrValue);
                }
            }
            
            // 确保所有列都有值（即使是空字符串）
            for (String colName : columnNames) {
                if (row.getValue(colName) == null) {
                    row.setValue(colName, "");
                }
            }
            
            dataTable.Rows.add(row);
        }
        
        return dataTable;
    }
    
    /**
     * 解析YIX文件（文件路径），获取所有ValueTextEntity的DataTable集合
     * 
     * @param yixFilePath YIX文件路径
     * @return 包含所有ValueTextEntity数据的DataTable
     * @throws Exception
     */
    public static DataTable parseValueTextEntitiesFromFile(String yixFilePath) throws Exception {
        File file = new File(yixFilePath);
        if (!file.exists()) {
            throw new RuntimeException("YIX文件不存在: " + yixFilePath);
        }
        
        // 读取文件内容
        java.io.FileInputStream fis = new java.io.FileInputStream(file);
        byte[] buffer = new byte[(int) file.length()];
        fis.read(buffer);
        fis.close();
        String xml = new String(buffer, "UTF-8");
        
        return parseValueTextEntities(xml);
    }
    
    /**
     * 解析YIX文件，获取所有ValueTextEntity的DataTable集合（带父元素信息）
     * 
     * @param yixFilePath YIX文件路径
     * @return 包含所有ValueTextEntity数据及父元素信息的DataTable
     * @throws Exception
     */
    public static DataTable parseValueTextEntitiesWithParent(String yixFilePath) throws Exception {
        DataTable dataTable = new DataTable("ValueTextEntity");
        DataColumnCollection columns = new DataColumnCollection(dataTable);
        
        // 定义列（包含父元素信息）
        String[] columnNames = {
            "ParentType", "ObjectId", "ShowName", "ShowIndex",
            "TextType", "SerialNoName", "DateTimeFormat", 
            "TextValue", "DataSourceName", "PlugInName", "DayOffset"
        };
        
        for (String colName : columnNames) {
            if (!columns.contains(colName)) {
                columns.Add(new DataColumn(colName));
            }
        }
        dataTable.Columns = columns;
        
        // 读取XML文件
        File file = new File(yixFilePath);
        if (!file.exists()) {
            throw new RuntimeException("YIX文件不存在: " + yixFilePath);
        }
        
        SAXReader reader = new SAXReader();
        Document document = reader.read(file);
        Element root = document.getRootElement();
        
        // 查找DrawItems下的所有子元素（BarCode, QRCode, DataMatrix等）
        Element drawItems = root.element("DrawItems");
        if (drawItems != null) {
            @SuppressWarnings("unchecked")
            Iterator<Element> drawItemIterator = drawItems.elementIterator();
            
            while (drawItemIterator.hasNext()) {
                Element drawItem = drawItemIterator.next();
                String parentType = drawItem.getName(); // BarCode, QRCode, DataMatrix等
                
                // 获取父元素的ObjectId和ShowName
                String objectId = getElementText(drawItem, "ObjectId");
                String showName = getElementText(drawItem, "ShowName");
                String showIndex = getElementText(drawItem, "ShowIndex");
                
                // 查找该元素下的ValueTextEntity
                Element textValue = drawItem.element("TextValue");
                if (textValue != null) {
                    Element valueTextEntity = textValue.element("ValueTextEntity");
                    if (valueTextEntity != null) {
                        DataRow row = dataTable.NewRow();
                        
                        // 设置父元素信息
                        row.setValue("ParentType", parentType);
                        row.setValue("ObjectId", objectId);
                        row.setValue("ShowName", showName);
                        row.setValue("ShowIndex", showIndex);
                        
                        // 设置ValueTextEntity的子元素值
                        setElementValues(valueTextEntity, row, columns);
                        
                        // 确保所有列都有值
                        for (String colName : columnNames) {
                            if (row.getValue(colName) == null) {
                                row.setValue(colName, "");
                            }
                        }
                        
                        dataTable.Rows.add(row);
                    }
                }
            }
        }
        
        return dataTable;
    }
    
    /**
     * 递归查找所有ValueTextEntity节点（不使用XPath，避免依赖问题）
     */
    @SuppressWarnings("unchecked")
    private static void findValueTextEntities(Element element, List<Element> resultList) {
        if (element == null) {
            return;
        }
        
        // 如果当前元素是ValueTextEntity，添加到结果列表
        if ("ValueTextEntity".equals(element.getName())) {
            resultList.add(element);
            return; // ValueTextEntity不应该包含子ValueTextEntity，所以直接返回
        }
        
        // 递归遍历子元素
        Iterator<Element> iterator = element.elementIterator();
        while (iterator.hasNext()) {
            Element child = iterator.next();
            findValueTextEntities(child, resultList);
        }
    }
    
    /**
     * 获取元素的文本内容
     */
    private static String getElementText(Element parent, String elementName) {
        Element element = parent.element(elementName);
        return element != null ? element.getTextTrim() : "";
    }
    
    /**
     * 设置ValueTextEntity元素的值到DataRow
     */
    private static void setElementValues(Element entity, DataRow row, DataColumnCollection columns) {
        @SuppressWarnings("unchecked")
        Iterator<Element> iterator = entity.elementIterator();
        
        while (iterator.hasNext()) {
            Element child = iterator.next();
            String childName = child.getName();
            
            // 获取文本内容，优先使用getTextTrim()，如果为空则尝试getStringValue()
            String childValue = child.getTextTrim();
            if (childValue == null || childValue.isEmpty()) {
                // 尝试获取CDATA内容
                String text = child.getText();
                if (text != null) {
                    childValue = text.trim();
                } else {
                    childValue = "";
                }
            }
            
            if (columns.contains(childName)) {
                row.setValue(childName, childValue);
            }
        }
    }
}

