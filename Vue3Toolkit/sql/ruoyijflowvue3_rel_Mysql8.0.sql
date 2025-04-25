/*
 Navicat Premium Dump SQL

 Source Server         : mysql
 Source Server Type    : MySQL
 Source Server Version : 8040 (8.0.40)
 Source Host           : localhost:3306
 Source Schema         : ruoyijflowvue3_rel

 Target Server Type    : MySQL
 Target Server Version : 8040 (8.0.40)
 File Encoding         : 65001

 Date: 20/04/2025 00:34:22
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for demo_banji
-- ----------------------------
DROP TABLE IF EXISTS `demo_banji`;
CREATE TABLE `demo_banji`  (
                               `No` varchar(3) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                               `Name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                               `BZR` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '班主任',
                               PRIMARY KEY (`No`) USING BTREE,
                               INDEX `Demo_BanJi_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of demo_banji
-- ----------------------------
INSERT INTO `demo_banji` VALUES ('001', '一年级1班', '张三');
INSERT INTO `demo_banji` VALUES ('002', '一年级2班', '李四');
INSERT INTO `demo_banji` VALUES ('003', '一年级3班', '王五');
INSERT INTO `demo_banji` VALUES ('004', '一年级4班', '赵六');
INSERT INTO `demo_banji` VALUES ('005', '一年级5班', '孙钱');
INSERT INTO `demo_banji` VALUES ('006', '一年级6班', '刘备');

-- ----------------------------
-- Table structure for demo_city
-- ----------------------------
DROP TABLE IF EXISTS `demo_city`;
CREATE TABLE `demo_city`  (
                              `No` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                              `Name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                              `Names` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                              `Grade` int(11) NULL DEFAULT NULL,
                              `ShengFen` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                              `FK_PQ` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of demo_city
-- ----------------------------
INSERT INTO `demo_city` VALUES ('5303', '云南省曲靖市', '曲靖', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('5304', '云南省玉溪市', '玉溪', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('5305', '云南省保山市', '保山', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('5306', '云南省昭通市', '昭通', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('5307', '云南省丽江市', '丽江', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('5308', '云南省思茅市', '思茅', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('5309', '云南省临沧市', '临沧', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('5323', '云南省楚雄彝族自治州', '楚雄', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('5325', '云南省红河哈尼族彝族自治州', '红河', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('5326', '云南省文山壮族苗族自治州', '文山', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('5328', '云南省西双版纳傣族自治州', '西双版纳', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('5329', '云南省大理白族自治州', '大理', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('5331', '云南省德宏傣族景颇族自治州', '德宏', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('5333', '云南省怒江僳僳族自治州', '怒江僳', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('5334', '云南省迪庆藏族自治州', '迪庆', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('5081', '重庆市江津市', '江津市', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5082', '重庆市合川市', '合川市', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5083', '重庆市永川市', '永川市', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5084', '重庆市南川市', '南川市', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5401', '西藏拉萨市', '拉萨', 2, '54', 'XN');
INSERT INTO `demo_city` VALUES ('5103', '四川省自贡市', '自贡', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5003', '重庆市渝中区', '渝中区', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5104', '四川省攀枝花市', '攀枝花', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5004', '重庆市大渡口区', '大渡口区', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('6201', '甘肃省兰州市', '兰州', 2, '62', 'XB');
INSERT INTO `demo_city` VALUES ('6202', '甘肃省嘉峪关市', '嘉峪关', 2, '62', 'XB');
INSERT INTO `demo_city` VALUES ('6203', '甘肃省金昌市', '金昌', 2, '62', 'XB');
INSERT INTO `demo_city` VALUES ('6204', '甘肃省白银市', '白银', 2, '62', 'XB');
INSERT INTO `demo_city` VALUES ('6205', '甘肃省天水市', '天水', 2, '62', 'XB');
INSERT INTO `demo_city` VALUES ('6206', '甘肃省武威市', '武威', 2, '62', 'XB');
INSERT INTO `demo_city` VALUES ('6207', '甘肃省张掖市', '张掖', 2, '62', 'XB');
INSERT INTO `demo_city` VALUES ('6208', '甘肃省平凉市', '平凉', 2, '62', 'XB');
INSERT INTO `demo_city` VALUES ('6209', '甘肃省酒泉市', '酒泉', 2, '62', 'XB');
INSERT INTO `demo_city` VALUES ('6210', '甘肃省庆阳市', '庆阳', 2, '62', 'XB');
INSERT INTO `demo_city` VALUES ('6211', '甘肃省庆阳市市辖区', '庆阳辖区', 2, '62', 'XB');
INSERT INTO `demo_city` VALUES ('6212', '甘肃省陇南市', '陇南', 2, '62', 'XB');
INSERT INTO `demo_city` VALUES ('6229', '甘肃省临夏回族自治州', '临夏', 2, '62', 'XB');
INSERT INTO `demo_city` VALUES ('6230', '甘肃省甘南藏族自治州', '甘南', 2, '62', 'XB');
INSERT INTO `demo_city` VALUES ('6231', '甘肃省合作市', '合作', 2, '62', 'XB');
INSERT INTO `demo_city` VALUES ('6301', '青海省西宁市', '西宁', 2, '63', 'XB');
INSERT INTO `demo_city` VALUES ('6321', '青海省海东地区', '海东', 2, '63', 'XB');
INSERT INTO `demo_city` VALUES ('6322', '青海省海北藏族自治州', '海北州', 2, '63', 'XB');
INSERT INTO `demo_city` VALUES ('6323', '青海省黄南藏族自治州', '黄南州', 2, '63', 'XB');
INSERT INTO `demo_city` VALUES ('6325', '青海省海南藏族自治州', '海南州', 2, '63', 'XB');
INSERT INTO `demo_city` VALUES ('6326', '青海省果洛藏族自治州', '果洛州', 2, '63', 'XB');
INSERT INTO `demo_city` VALUES ('6327', '青海省玉树藏族自治州', '玉树州', 2, '63', 'XB');
INSERT INTO `demo_city` VALUES ('6328', '青海省海西蒙古族藏族自治州', '海西州', 2, '63', 'XB');
INSERT INTO `demo_city` VALUES ('5105', '四川省泸州市', '泸州', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5005', '重庆市江北区', '江北区', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5106', '四川省德阳市', '德阳', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5006', '重庆市沙坪坝区', '沙坪坝区', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5107', '四川省绵阳市', '绵阳', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5007', '重庆市九龙坡区', '九龙坡区', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5108', '四川省广元市', '广元', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5008', '重庆市南岸区', '南岸区', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5109', '四川省遂宁市', '遂宁', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5009', '重庆市北碚区', '北碚区', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5110', '四川省内江市', '内江', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5010', '重庆市万盛区', '万盛区', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5111', '四川省内江市市辖区', '内江辖区', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5011', '重庆市双桥区', '双桥区', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5112', '四川省内江市市中区', '内江中区', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5012', '重庆市渝北区', '渝北区', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5113', '四川省南充市', '南充', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5013', '重庆市巴南区', '巴南区', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5114', '四川省眉山市', '眉山', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5014', '重庆市黔江区', '黔江区', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5115', '四川省宜宾市', '宜宾', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5015', '重庆市长寿区', '长寿区', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5116', '四川省广安市', '广安', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5117', '四川省达州市', '达州', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5118', '四川省雅安市', '雅安', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5119', '四川省巴中市', '巴中', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5120', '四川省资阳市', '资阳', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5121', '四川省资阳市市辖区', '资阳辖区', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5122', '四川省资阳市雁江区', '资阳雁江区', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5132', '四川省阿坝藏族羌族自治州', '阿坝', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5421', '西藏昌都地区', '昌都', 2, '54', 'XN');
INSERT INTO `demo_city` VALUES ('5422', '西藏山南地区', '山南', 2, '54', 'XN');
INSERT INTO `demo_city` VALUES ('5423', '西藏日喀则地区', '日喀则', 2, '54', 'XN');
INSERT INTO `demo_city` VALUES ('5424', '西藏那曲地区', '那曲', 2, '54', 'XN');
INSERT INTO `demo_city` VALUES ('5425', '西藏阿里地区', '阿里', 2, '54', 'XN');
INSERT INTO `demo_city` VALUES ('5426', '西藏林芝地区', '林芝', 2, '54', 'XN');
INSERT INTO `demo_city` VALUES ('6101', '陕西省西安市', '西安', 2, '61', 'XB');
INSERT INTO `demo_city` VALUES ('6102', '陕西省铜川市', '铜川', 2, '61', 'XB');
INSERT INTO `demo_city` VALUES ('6103', '陕西省宝鸡市', '宝鸡', 2, '61', 'XB');
INSERT INTO `demo_city` VALUES ('6104', '陕西省咸阳市', '咸阳', 2, '61', 'XB');
INSERT INTO `demo_city` VALUES ('6105', '陕西省渭南市', '渭南', 2, '61', 'XB');
INSERT INTO `demo_city` VALUES ('6106', '陕西省延安市', '延安', 2, '61', 'XB');
INSERT INTO `demo_city` VALUES ('6107', '陕西省汉中市', '汉中', 2, '61', 'XB');
INSERT INTO `demo_city` VALUES ('6108', '陕西省榆林市', '榆林', 2, '61', 'XB');
INSERT INTO `demo_city` VALUES ('6109', '陕西省安康市', '安康', 2, '61', 'XB');
INSERT INTO `demo_city` VALUES ('6110', '陕西省商洛市', '商洛', 2, '61', 'XB');
INSERT INTO `demo_city` VALUES ('5133', '四川省甘孜藏族自治州', '甘孜', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5134', '四川省凉山彝族自治州', '凉山', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5201', '贵州省贵阳市', '贵阳', 2, '52', 'XN');
INSERT INTO `demo_city` VALUES ('5202', '贵州省六盘水市', '六盘水', 2, '52', 'XN');
INSERT INTO `demo_city` VALUES ('5203', '贵州省遵义市', '遵义', 2, '52', 'XN');
INSERT INTO `demo_city` VALUES ('5204', '贵州省安顺市', '安顺', 2, '52', 'XN');
INSERT INTO `demo_city` VALUES ('5222', '贵州省铜仁地区', '铜仁地区', 2, '52', 'XN');
INSERT INTO `demo_city` VALUES ('5022', '重庆市綦江县', '綦江县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5223', '贵州省黔西南布依族苗族自治州', '黔西南', 2, '52', 'XN');
INSERT INTO `demo_city` VALUES ('5023', '重庆市潼南县', '潼南县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5224', '贵州省毕节地区', '毕节地区', 2, '52', 'XN');
INSERT INTO `demo_city` VALUES ('5024', '重庆市铜梁县', '铜梁县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5025', '重庆市大足县', '大足县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5226', '贵州省黔东南苗族侗族自治州', '黔东南', 2, '52', 'XN');
INSERT INTO `demo_city` VALUES ('5026', '重庆市荣昌县', '荣昌县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5227', '贵州省黔南布依族苗族自治州', '黔南', 2, '52', 'XN');
INSERT INTO `demo_city` VALUES ('5027', '重庆市璧山县', '璧山县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5028', '重庆市梁平县', '梁平县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5029', '重庆市城口县', '城口县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5030', '重庆市丰都县', '丰都县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5031', '重庆市垫江县', '垫江县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5032', '重庆市武隆县', '武隆县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5033', '重庆市忠县', '市忠县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5034', '重庆市开县', '市开县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5035', '重庆市云阳县', '云阳县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5036', '重庆市奉节县', '奉节县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5037', '重庆市巫山县', '巫山县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5038', '重庆市巫溪县', '巫溪县', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5040', '重庆市石柱土家族自治县', '石柱', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5041', '重庆市秀山土家族苗族自治县', '秀山', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5042', '重庆市酉阳土家族苗族自治县', '酉阳', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5043', '重庆市彭水苗族土家族自治县', '彭水', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5301', '云南省昆明市', '昆明', 2, '53', 'XN');
INSERT INTO `demo_city` VALUES ('3506', '福建省漳州市', '漳州', 2, '35', 'HD');
INSERT INTO `demo_city` VALUES ('3507', '福建省南平市', '南平', 2, '35', 'HD');
INSERT INTO `demo_city` VALUES ('3508', '福建省龙岩市', '龙岩', 2, '35', 'HD');
INSERT INTO `demo_city` VALUES ('3509', '福建省宁德市', '宁德', 2, '35', 'HD');
INSERT INTO `demo_city` VALUES ('3601', '江西省南昌市', '南昌', 2, '36', 'HD');
INSERT INTO `demo_city` VALUES ('3602', '江西省景德镇市', '景德镇', 2, '36', 'HD');
INSERT INTO `demo_city` VALUES ('3603', '江西省萍乡市', '萍乡', 2, '36', 'HD');
INSERT INTO `demo_city` VALUES ('3604', '江西省九江市', '九江', 2, '36', 'HD');
INSERT INTO `demo_city` VALUES ('3605', '江西省新余市', '新余', 2, '36', 'HD');
INSERT INTO `demo_city` VALUES ('3606', '江西省鹰潭市', '鹰潭', 2, '36', 'HD');
INSERT INTO `demo_city` VALUES ('3607', '江西省赣州市', '赣州', 2, '36', 'HD');
INSERT INTO `demo_city` VALUES ('3608', '江西省吉安市', '吉安', 2, '36', 'HD');
INSERT INTO `demo_city` VALUES ('3609', '江西省宜春市', '宜春', 2, '36', 'HD');
INSERT INTO `demo_city` VALUES ('1410', '山西省临汾市', '临汾', 2, '14', 'HB');
INSERT INTO `demo_city` VALUES ('1411', '山西省吕梁市', '吕梁', 2, '14', 'HB');
INSERT INTO `demo_city` VALUES ('6401', '宁夏银川市', '银川市', 2, '64', 'XB');
INSERT INTO `demo_city` VALUES ('6402', '宁夏石嘴山市', '嘴山', 2, '64', 'XB');
INSERT INTO `demo_city` VALUES ('6403', '宁夏吴忠市', '吴忠市', 2, '64', 'XB');
INSERT INTO `demo_city` VALUES ('6404', '宁夏固原市', '固原市', 2, '64', 'XB');
INSERT INTO `demo_city` VALUES ('6405', '宁夏中卫市', '中卫市', 2, '64', 'XB');
INSERT INTO `demo_city` VALUES ('6501', '新疆乌鲁木齐市', '乌鲁木齐', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6502', '新疆克拉玛依市', '克拉玛依', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6521', '新疆克拉玛依市吐鲁番地区', '吐鲁番', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6522', '新疆哈密地区', '哈密', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6523', '新疆昌吉回族自治州', '昌吉', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6527', '新疆博尔塔拉蒙古自治州', '博尔塔拉州', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6528', '新疆巴音郭楞蒙古自治州', '巴音郭楞州', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6529', '新疆阿克苏地区', '阿克苏', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6530', '新疆克孜勒苏柯尔克孜自治州', '克孜勒苏柯尔克孜州', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6531', '新疆喀什地区', '喀什', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6532', '新疆和田地区', '和田', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6542', '新疆塔城地区', '塔城', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6540', '新疆伊宁市', '伊宁', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6543', '新疆奎屯市', '奎屯市', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6591', '新疆石河子市', '石河子', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6592', '新疆阿拉尔市', '阿拉尔', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6593', '新疆图木舒克市', '图木舒克', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('6594', '新疆五家渠市', '五家渠', 2, '65', 'XB');
INSERT INTO `demo_city` VALUES ('2204', '吉林省辽源市', '辽源', 2, '22', 'DB');
INSERT INTO `demo_city` VALUES ('2205', '吉林省通化市', '通化', 2, '22', 'DB');
INSERT INTO `demo_city` VALUES ('4504', '广西梧州市', '梧州市', 2, '45', 'ZN');
INSERT INTO `demo_city` VALUES ('4505', '广西北海市', '北海市', 2, '45', 'ZN');
INSERT INTO `demo_city` VALUES ('4506', '广西防城港市', '城港', 2, '45', 'ZN');
INSERT INTO `demo_city` VALUES ('4507', '广西钦州市', '钦州市', 2, '45', 'ZN');
INSERT INTO `demo_city` VALUES ('4508', '广西贵港市', '贵港市', 2, '45', 'ZN');
INSERT INTO `demo_city` VALUES ('4509', '广西玉林市', '玉林市', 2, '45', 'ZN');
INSERT INTO `demo_city` VALUES ('4510', '广西百色市', '百色市', 2, '45', 'ZN');
INSERT INTO `demo_city` VALUES ('4511', '广西贺州市', '贺州市', 2, '45', 'ZN');
INSERT INTO `demo_city` VALUES ('4512', '广西河池市', '河池市', 2, '45', 'ZN');
INSERT INTO `demo_city` VALUES ('4513', '广西来宾市', '来宾市', 2, '45', 'ZN');
INSERT INTO `demo_city` VALUES ('4514', '广西崇左市', '崇左市', 2, '45', 'ZN');
INSERT INTO `demo_city` VALUES ('4601', '海南省海口市', '海口', 2, '46', 'ZN');
INSERT INTO `demo_city` VALUES ('4602', '海南省三亚市', '三亚', 2, '46', 'ZN');
INSERT INTO `demo_city` VALUES ('4691', '海南省五指山市', '五指山', 2, '46', 'ZN');
INSERT INTO `demo_city` VALUES ('4692', '海南省琼海市', '琼海', 2, '46', 'ZN');
INSERT INTO `demo_city` VALUES ('4693', '海南省儋州市', '儋州', 2, '46', 'ZN');
INSERT INTO `demo_city` VALUES ('4695', '海南省文昌市', '文昌', 2, '46', 'ZN');
INSERT INTO `demo_city` VALUES ('4696', '海南省万宁市', '万宁', 2, '46', 'ZN');
INSERT INTO `demo_city` VALUES ('4697', '海南省东方市', '东方', 2, '46', 'ZN');
INSERT INTO `demo_city` VALUES ('5101', '四川省成都市', '成都', 2, '51', 'XN');
INSERT INTO `demo_city` VALUES ('5001', '重庆市万州区', '万州区', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('5002', '重庆市涪陵区', '涪陵区', 2, '50', 'AA');
INSERT INTO `demo_city` VALUES ('3505', '福建省泉州市', '泉州', 2, '35', 'HD');
INSERT INTO `demo_city` VALUES ('2206', '吉林省白山市', '白山', 2, '22', 'DB');
INSERT INTO `demo_city` VALUES ('2207', '吉林省松原市', '松原', 2, '22', 'DB');
INSERT INTO `demo_city` VALUES ('2208', '吉林省白城市', '白城', 2, '22', 'DB');
INSERT INTO `demo_city` VALUES ('2224', '吉林省延边朝鲜族自治州', '延边', 2, '22', 'DB');
INSERT INTO `demo_city` VALUES ('2301', '黑龙江省哈尔滨市', '哈尔滨', 2, '23', 'DB');
INSERT INTO `demo_city` VALUES ('2302', '黑龙江省齐齐哈尔市', '齐齐哈尔', 2, '23', 'DB');
INSERT INTO `demo_city` VALUES ('2303', '黑龙江省鸡西市', '鸡西', 2, '23', 'DB');
INSERT INTO `demo_city` VALUES ('2304', '黑龙江省鹤岗市', '鹤岗', 2, '23', 'DB');
INSERT INTO `demo_city` VALUES ('2305', '黑龙江省双鸭山市', '双鸭山', 2, '23', 'DB');
INSERT INTO `demo_city` VALUES ('2306', '黑龙江省大庆市', '大庆', 2, '23', 'DB');
INSERT INTO `demo_city` VALUES ('2307', '黑龙江省伊春市', '伊春', 2, '23', 'DB');
INSERT INTO `demo_city` VALUES ('3610', '江西省抚州市', '抚州', 2, '36', 'HD');
INSERT INTO `demo_city` VALUES ('3611', '江西省上饶市', '上饶', 2, '36', 'HD');
INSERT INTO `demo_city` VALUES ('3701', '山东省杭州市', '杭州', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('3702', '山东省青岛市', '青岛', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('3703', '山东省淄博市', '淄博', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('3704', '山东省枣庄市', '枣庄', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('3705', '山东省东营市', '东营', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('3706', '山东省烟台市', '烟台', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('3707', '山东省潍坊市', '潍坊', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('3708', '山东省济宁市', '济宁', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('3709', '山东省泰安市', '泰安', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('3710', '山东省威海市', '威海', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('3711', '山东省日照市', '日照', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('3712', '山东省莱芜市', '莱芜', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('3713', '山东省临沂市', '临沂', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('3714', '山东省德州市', '德州', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('2308', '黑龙江省佳木斯市', '佳木斯', 2, '23', 'DB');
INSERT INTO `demo_city` VALUES ('2309', '黑龙江省七台河市', '七台河', 2, '23', 'DB');
INSERT INTO `demo_city` VALUES ('2310', '黑龙江省牡丹江市', '牡丹江', 2, '23', 'DB');
INSERT INTO `demo_city` VALUES ('2311', '黑龙江省黑河市', '黑河', 2, '23', 'DB');
INSERT INTO `demo_city` VALUES ('2312', '黑龙江省绥化市', '绥化', 2, '23', 'DB');
INSERT INTO `demo_city` VALUES ('2327', '黑龙江省大兴安岭地区', '大兴安岭地区', 2, '23', 'DB');
INSERT INTO `demo_city` VALUES ('3101', '上海市黄浦区', '黄浦区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3103', '上海市卢湾区', '卢湾区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3104', '上海市徐汇区', '徐汇区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3105', '上海市长宁区', '长宁区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3106', '上海市静安区', '静安区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3107', '上海市普陀区', '普陀区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3108', '上海市闸北区', '闸北区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3109', '上海市虹口区', '虹口区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3110', '上海市杨浦区', '杨浦区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3112', '上海市闵行区', '闵行区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3113', '上海市宝山区', '宝山区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3114', '上海市嘉定区', '嘉定区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3115', '上海市浦东新区', '浦东新区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3116', '上海市金山区', '金山区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3117', '上海市松江区', '松江区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3118', '上海市青浦区', '青浦区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3119', '上海市南汇区', '南汇区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3120', '上海市奉贤区', '奉贤区', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3130', '上海市崇明县', '崇明县', 2, '31', 'AA');
INSERT INTO `demo_city` VALUES ('3201', '江苏省南京市', '南京', 2, '32', 'HD');
INSERT INTO `demo_city` VALUES ('3202', '江苏省无锡市', '无锡', 2, '32', 'HD');
INSERT INTO `demo_city` VALUES ('3203', '江苏省徐州市', '徐州', 2, '32', 'HD');
INSERT INTO `demo_city` VALUES ('3204', '江苏省常州市', '常州', 2, '32', 'HD');
INSERT INTO `demo_city` VALUES ('3205', '江苏省苏州市', '苏州', 2, '32', 'HD');
INSERT INTO `demo_city` VALUES ('3206', '江苏省南通市', '南通', 2, '32', 'HD');
INSERT INTO `demo_city` VALUES ('3207', '江苏省连云港市', '连云港', 2, '32', 'HD');
INSERT INTO `demo_city` VALUES ('3208', '江苏省淮安市', '淮安', 2, '32', 'HD');
INSERT INTO `demo_city` VALUES ('3209', '江苏省盐城市', '盐城', 2, '32', 'HD');
INSERT INTO `demo_city` VALUES ('3210', '江苏省扬州市', '扬州', 2, '32', 'HD');
INSERT INTO `demo_city` VALUES ('3211', '江苏省镇江市', '镇江', 2, '32', 'HD');
INSERT INTO `demo_city` VALUES ('3212', '江苏省泰州市', '泰州', 2, '32', 'HD');
INSERT INTO `demo_city` VALUES ('3213', '江苏省宿迁市', '宿迁', 2, '32', 'HD');
INSERT INTO `demo_city` VALUES ('3301', '浙江省杭州市', '杭州', 2, '33', 'HD');
INSERT INTO `demo_city` VALUES ('3302', '浙江省宁波市', '宁波', 2, '33', 'HD');
INSERT INTO `demo_city` VALUES ('3303', '浙江省温州市', '温州', 2, '33', 'HD');
INSERT INTO `demo_city` VALUES ('3304', '浙江省嘉兴市', '嘉兴', 2, '33', 'HD');
INSERT INTO `demo_city` VALUES ('3305', '浙江省湖州市', '湖州', 2, '33', 'HD');
INSERT INTO `demo_city` VALUES ('3306', '浙江省绍兴市', '绍兴', 2, '33', 'HD');
INSERT INTO `demo_city` VALUES ('3307', '浙江省金华市', '金华', 2, '33', 'HD');
INSERT INTO `demo_city` VALUES ('3308', '浙江省衢州市', '衢州', 2, '33', 'HD');
INSERT INTO `demo_city` VALUES ('3309', '浙江省舟山市', '舟山', 2, '33', 'HD');
INSERT INTO `demo_city` VALUES ('3310', '浙江省台州市', '台州', 2, '33', 'HD');
INSERT INTO `demo_city` VALUES ('3311', '浙江省丽水市', '丽水', 2, '33', 'HD');
INSERT INTO `demo_city` VALUES ('3401', '安徽省合肥市', '合肥', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3402', '安徽省芜湖市', '芜湖', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3403', '安徽省蚌埠市', '蚌埠', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3404', '安徽省淮南市', '淮南', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3405', '安徽省马鞍山市', '马鞍山', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3406', '安徽省淮北市', '淮北', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3407', '安徽省铜陵市', '铜陵', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3408', '安徽省安庆市', '安庆', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3410', '安徽省黄山市', '黄山', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3411', '安徽省滁州市', '滁州', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3412', '安徽省阜阳市', '阜阳', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3413', '安徽省宿州市', '宿州', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3414', '安徽省巢湖市', '巢湖', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3415', '安徽省六安市', '六安', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3416', '安徽省亳州市', '亳州', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3417', '安徽省池州市', '池州', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3418', '安徽省宣城市', '宣城', 2, '34', 'HD');
INSERT INTO `demo_city` VALUES ('3501', '福建省福州市', '福州', 2, '35', 'HD');
INSERT INTO `demo_city` VALUES ('3502', '福建省厦门市', '厦门', 2, '35', 'HD');
INSERT INTO `demo_city` VALUES ('3503', '福建省莆田市', '莆田', 2, '35', 'HD');
INSERT INTO `demo_city` VALUES ('3504', '福建省三明市', '三明', 2, '35', 'HD');
INSERT INTO `demo_city` VALUES ('4503', '广西桂林市', '桂林市', 2, '45', 'ZN');
INSERT INTO `demo_city` VALUES ('4116', '河南省周口市', '周口', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('4117', '河南省驻马店市', '驻马店', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('4201', '湖北省武汉市', '武汉', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4202', '湖北省黄石市', '黄石', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4203', '湖北省十堰市', '十堰', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4205', '湖北省宜昌市', '宜昌', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4206', '湖北省襄樊市', '襄樊', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4207', '湖北省鄂州市', '鄂州', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4208', '湖北省荆门市', '荆门', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4209', '湖北省孝感市', '孝感', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4210', '湖北省荆州市', '荆州', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4211', '湖北省荆州市市辖区', '荆州辖区', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4212', '湖北省咸宁市', '咸宁', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4213', '湖北省随州市', '随州', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4228', '湖北省恩施土家族苗族自治州', '恩施', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4290', '湖北省省直辖行政单位', '直辖行政单位', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4294', '湖北省仙桃市', '仙桃', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4295', '湖北省潜江市', '潜江', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4296', '湖北省天门市', '天门', 2, '42', '');
INSERT INTO `demo_city` VALUES ('4301', '湖南省长沙市', '长沙', 2, '43', 'ZN');
INSERT INTO `demo_city` VALUES ('4302', '湖南省株洲市', '株洲', 2, '43', 'ZN');
INSERT INTO `demo_city` VALUES ('4303', '湖南省湘潭市', '湘潭', 2, '43', 'ZN');
INSERT INTO `demo_city` VALUES ('4304', '湖南省衡阳市', '衡阳', 2, '43', 'ZN');
INSERT INTO `demo_city` VALUES ('4305', '湖南省邵阳市', '邵阳', 2, '43', 'ZN');
INSERT INTO `demo_city` VALUES ('4306', '湖南省岳阳市', '岳阳', 2, '43', 'ZN');
INSERT INTO `demo_city` VALUES ('4307', '湖南省常德市', '常德', 2, '43', 'ZN');
INSERT INTO `demo_city` VALUES ('4308', '湖南省张家界市', '张家界', 2, '43', 'ZN');
INSERT INTO `demo_city` VALUES ('4309', '湖南省益阳市', '益阳', 2, '43', 'ZN');
INSERT INTO `demo_city` VALUES ('4310', '湖南省郴州市', '郴州', 2, '43', 'ZN');
INSERT INTO `demo_city` VALUES ('4311', '湖南省永州市', '永州', 2, '43', 'ZN');
INSERT INTO `demo_city` VALUES ('4312', '湖南省郴州市北湖区', '郴州北湖区', 2, '43', 'ZN');
INSERT INTO `demo_city` VALUES ('4313', '湖南省郴州市苏仙区', '郴州苏仙区', 2, '43', 'ZN');
INSERT INTO `demo_city` VALUES ('4331', '湖南省湘西土家族苗族自治州', '湘西', 2, '43', 'ZN');
INSERT INTO `demo_city` VALUES ('4401', '广东省广州市', '广州', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('1526', '内蒙古乌兰察布盟', '乌兰察布盟', 2, '15', 'HB');
INSERT INTO `demo_city` VALUES ('1529', '内蒙古阿拉善盟', '阿拉善盟', 2, '15', 'HB');
INSERT INTO `demo_city` VALUES ('2101', '辽宁省沈阳市', '沈阳', 2, '21', 'DB');
INSERT INTO `demo_city` VALUES ('2102', '辽宁省大连市', '大连', 2, '21', 'DB');
INSERT INTO `demo_city` VALUES ('1412', '山西省临汾市尧都区', '临汾尧都区', 2, '14', 'HB');
INSERT INTO `demo_city` VALUES ('1501', '内蒙古呼和浩特市', '呼和浩特', 2, '15', 'HB');
INSERT INTO `demo_city` VALUES ('1502', '内蒙古包头市', '包头', 2, '15', 'HB');
INSERT INTO `demo_city` VALUES ('1503', '内蒙古乌海市', '乌海', 2, '15', 'HB');
INSERT INTO `demo_city` VALUES ('1504', '内蒙古赤峰市', '赤峰', 2, '15', 'HB');
INSERT INTO `demo_city` VALUES ('1505', '内蒙古通辽市', '通辽', 2, '15', 'HB');
INSERT INTO `demo_city` VALUES ('1506', '内蒙古鄂尔多斯市', '鄂尔多斯', 2, '15', 'HB');
INSERT INTO `demo_city` VALUES ('1507', '内蒙古呼伦贝尔市', '呼伦贝尔', 2, '15', 'HB');
INSERT INTO `demo_city` VALUES ('1508', '内蒙古巴彦淖尔市', '巴彦淖尔', 2, '15', 'HB');
INSERT INTO `demo_city` VALUES ('1509', '内蒙古乌兰察布市', '乌兰察布', 2, '15', 'HB');
INSERT INTO `demo_city` VALUES ('1522', '内蒙古兴安盟', '兴安盟', 2, '15', 'HB');
INSERT INTO `demo_city` VALUES ('1525', '内蒙古锡林郭勒盟', '锡林郭勒盟', 2, '15', 'HB');
INSERT INTO `demo_city` VALUES ('1308', '河北省承德市', '承德', 2, '13', 'HB');
INSERT INTO `demo_city` VALUES ('1309', '河北省沧州市', '沧州', 2, '13', 'HB');
INSERT INTO `demo_city` VALUES ('1310', '河北省廊坊市', '廊坊', 2, '13', 'HB');
INSERT INTO `demo_city` VALUES ('1311', '河北省衡水市', '衡水', 2, '13', 'HB');
INSERT INTO `demo_city` VALUES ('1401', '山西省太原市', '太原', 2, '14', 'HB');
INSERT INTO `demo_city` VALUES ('1402', '山西省大同市', '大同', 2, '14', 'HB');
INSERT INTO `demo_city` VALUES ('1403', '山西省阳泉市', '阳泉', 2, '14', 'HB');
INSERT INTO `demo_city` VALUES ('1404', '山西省长治市', '长治', 2, '14', 'HB');
INSERT INTO `demo_city` VALUES ('1405', '山西省晋城市', '晋城', 2, '14', 'HB');
INSERT INTO `demo_city` VALUES ('1406', '山西省朔州市', '朔州', 2, '14', 'HB');
INSERT INTO `demo_city` VALUES ('1407', '山西省晋中市', '晋中', 2, '14', 'HB');
INSERT INTO `demo_city` VALUES ('1408', '山西省运城市', '运城', 2, '14', 'HB');
INSERT INTO `demo_city` VALUES ('1409', '山西省忻州市', '忻州', 2, '14', 'HB');
INSERT INTO `demo_city` VALUES ('3715', '山东省聊城市', '聊城', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('4103', '河南省洛阳市', '洛阳', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('4104', '河南省平顶山市', '平顶山', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('4105', '河南省安阳市', '安阳', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('4106', '河南省鹤壁市', '鹤壁', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('4107', '河南省新乡市', '新乡', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('4108', '河南省焦作市', '焦作', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('4109', '河南省濮阳市', '濮阳', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('4110', '河南省许昌市', '许昌', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('4111', '河南省漯河市', '漯河', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('4112', '河南省三门峡市', '三门峡', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('4113', '河南省南阳市', '南阳', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('3716', '山东省滨州市', '滨州', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('3717', '山东省荷泽市', '荷泽', 2, '37', 'HD');
INSERT INTO `demo_city` VALUES ('4101', '河南省郑州市', '郑州', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('4102', '河南省开封市', '开封', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('4402', '广东省韶关市', '韶关', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4403', '广东省深圳市', '深圳', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4404', '广东省珠海市', '珠海', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4405', '广东省汕头市', '汕头', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4406', '广东省佛山市', '佛山', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4407', '广东省江门市', '江门', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4408', '广东省湛江市', '湛江', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4409', '广东省茂名市', '茂名', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4412', '广东省肇庆市', '肇庆', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4413', '广东省惠州市', '惠州', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4414', '广东省梅州市', '梅州', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4415', '广东省汕尾市', '汕尾', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4416', '广东省河源市', '河源', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4417', '广东省阳江市', '阳江', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4418', '广东省清远市', '清远', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4419', '广东省东莞市', '东莞', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4420', '广东省中山市', '中山', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4451', '广东省潮州市', '潮州', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4452', '广东省揭阳市', '揭阳', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4453', '广东省云浮市', '云浮', 2, '44', 'ZN');
INSERT INTO `demo_city` VALUES ('4501', '广西南宁市', '南宁市', 2, '45', 'ZN');
INSERT INTO `demo_city` VALUES ('4502', '广西柳州市', '柳州市', 2, '45', 'ZN');
INSERT INTO `demo_city` VALUES ('1101', '北京市东城区', '东城', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1102', '北京市西城区', '西城', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1103', '北京市崇文区', '崇文', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1104', '北京市宣武区', '宣武', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1105', '北京市朝阳区', '朝阳', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1106', '北京市丰台区', '丰台', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1107', '北京市石景山区', '石景山', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1108', '北京市海淀区', '海淀', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1109', '北京市门头沟区', '门头沟', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1111', '北京市房山区', '房山', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1112', '北京市通州区', '通州', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1113', '北京市顺义区', '顺义', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1114', '北京市昌平区', '昌平', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1115', '北京市大兴区', '大兴', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1116', '北京市怀柔区', '怀柔', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1117', '北京市平谷区', '平谷', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1128', '北京市密云县', '密云', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1129', '北京市延庆县', '延庆', 2, '11', 'AA');
INSERT INTO `demo_city` VALUES ('1201', '天津市和平区', '和平区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1202', '天津市河东区', '河东区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1203', '天津市河西区', '河西区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1204', '天津市南开区', '南开区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1205', '天津市河北区', '河北区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1206', '天津市红桥区', '红桥区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1207', '天津市塘沽区', '塘沽区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1208', '天津市汉沽区', '汉沽区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1209', '天津市大港区', '大港区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1210', '天津市东丽区', '东丽区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1211', '天津市西青区', '西青区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1212', '天津市津南区', '津南区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1213', '天津市北辰区', '北辰区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1214', '天津市武清区', '武清区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1215', '天津市宝坻区', '宝坻区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1221', '天津市宁河县', '宁河区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1223', '天津市静海县', '静海区', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1225', '天津市蓟县', '蓟县', 2, '12', 'AA');
INSERT INTO `demo_city` VALUES ('1301', '河北省石家庄市', '石家庄', 2, '13', 'HB');
INSERT INTO `demo_city` VALUES ('1302', '河北省唐山市', '唐山', 2, '13', 'HB');
INSERT INTO `demo_city` VALUES ('1303', '河北省秦皇岛市', '秦皇岛', 2, '13', 'HB');
INSERT INTO `demo_city` VALUES ('1304', '河北省邯郸市', '邯郸', 2, '13', 'HB');
INSERT INTO `demo_city` VALUES ('1305', '河北省邢台市', '邢台', 2, '13', 'HB');
INSERT INTO `demo_city` VALUES ('1306', '河北省保定市', '保定', 2, '13', 'HB');
INSERT INTO `demo_city` VALUES ('1307', '河北省张家口市', '张家口', 2, '13', 'HB');
INSERT INTO `demo_city` VALUES ('4114', '河南省商丘市', '商丘', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('4115', '河南省信阳市', '信阳', 2, '41', 'ZN');
INSERT INTO `demo_city` VALUES ('2103', '辽宁省鞍山市', '鞍山', 2, '21', 'DB');
INSERT INTO `demo_city` VALUES ('2104', '辽宁省抚顺市', '抚顺', 2, '21', 'DB');
INSERT INTO `demo_city` VALUES ('2105', '辽宁省本溪市', '本溪', 2, '21', 'DB');
INSERT INTO `demo_city` VALUES ('2106', '辽宁省丹东市', '丹东', 2, '21', 'DB');
INSERT INTO `demo_city` VALUES ('2107', '辽宁省锦州市', '锦州', 2, '21', 'DB');
INSERT INTO `demo_city` VALUES ('2108', '辽宁省营口市', '营口', 2, '21', 'DB');
INSERT INTO `demo_city` VALUES ('2109', '辽宁省阜新市', '阜新', 2, '21', 'DB');
INSERT INTO `demo_city` VALUES ('2110', '辽宁省辽阳市', '辽阳', 2, '21', 'DB');
INSERT INTO `demo_city` VALUES ('2111', '辽宁省盘锦市', '盘锦市', 2, '21', 'DB');
INSERT INTO `demo_city` VALUES ('2112', '辽宁省铁岭市', '铁岭', 2, '21', 'DB');
INSERT INTO `demo_city` VALUES ('2113', '辽宁省朝阳市', '朝阳', 2, '21', 'DB');
INSERT INTO `demo_city` VALUES ('2114', '辽宁省葫芦岛市', '葫芦岛市', 2, '21', 'DB');
INSERT INTO `demo_city` VALUES ('2201', '吉林省长春市', '长春', 2, '22', 'DB');
INSERT INTO `demo_city` VALUES ('2202', '吉林省吉林市', '吉林', 2, '22', 'DB');
INSERT INTO `demo_city` VALUES ('2203', '吉林省四平市', '四平', 2, '22', 'DB');

-- ----------------------------
-- Table structure for demo_customer
-- ----------------------------
DROP TABLE IF EXISTS `demo_customer`;
CREATE TABLE `demo_customer`  (
                                  `No` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                  `Name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                  `Linker` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                  `Tel` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                  `Addr` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                  `RDT` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of demo_customer
-- ----------------------------
INSERT INTO `demo_customer` VALUES ('001', '新疆天业', '张三', '18945611111', '杭州.高新区.碧桂园F19', '');
INSERT INTO `demo_customer` VALUES ('002', '大连华信', '李四', '17904562222', '杭州.高新区.碧桂园F19', '');
INSERT INTO `demo_customer` VALUES ('003', '中科软股份', '王五', '17145933333', '杭州.高新区.碧桂园F19', '');
INSERT INTO `demo_customer` VALUES ('004', '浙商银行', '赵六', '17304584444', '杭州.高新区.碧桂园F19', '');
INSERT INTO `demo_customer` VALUES ('005', '国家铁路局', '孙钱', '17345788888', '杭州.高新区.碧桂园F19', '');
INSERT INTO `demo_customer` VALUES ('006', '浪潮集团', '甲乙丙', '19045999999', '杭州.高新区.碧桂园F19', '');

-- ----------------------------
-- Table structure for demo_kemu
-- ----------------------------
DROP TABLE IF EXISTS `demo_kemu`;
CREATE TABLE `demo_kemu`  (
                              `No` varchar(3) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                              `Name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                              PRIMARY KEY (`No`) USING BTREE,
                              INDEX `Demo_KeMu_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of demo_kemu
-- ----------------------------
INSERT INTO `demo_kemu` VALUES ('001', '语文');
INSERT INTO `demo_kemu` VALUES ('002', '数学');
INSERT INTO `demo_kemu` VALUES ('003', '英语');
INSERT INTO `demo_kemu` VALUES ('004', '体育');
INSERT INTO `demo_kemu` VALUES ('005', '信息科学');

-- ----------------------------
-- Table structure for demo_pq
-- ----------------------------
DROP TABLE IF EXISTS `demo_pq`;
CREATE TABLE `demo_pq`  (
                            `No` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                            `Name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of demo_pq
-- ----------------------------
INSERT INTO `demo_pq` VALUES ('AA', '城市');
INSERT INTO `demo_pq` VALUES ('DB', '东北');
INSERT INTO `demo_pq` VALUES ('HB', '华北');
INSERT INTO `demo_pq` VALUES ('HD', '华东');
INSERT INTO `demo_pq` VALUES ('XB', '西北');
INSERT INTO `demo_pq` VALUES ('XN', '西南');
INSERT INTO `demo_pq` VALUES ('ZN', '中南');
INSERT INTO `demo_pq` VALUES ('ZZ', '香澳台');

-- ----------------------------
-- Table structure for demo_product
-- ----------------------------
DROP TABLE IF EXISTS `demo_product`;
CREATE TABLE `demo_product`  (
                                 `No` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                 `Name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                 `GuiGe` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of demo_product
-- ----------------------------
INSERT INTO `demo_product` VALUES ('001', 'CCFlow业务协同', '.net,.netcore');
INSERT INTO `demo_product` VALUES ('002', 'CCFlow工作流引擎', '.net,.netcore');
INSERT INTO `demo_product` VALUES ('003', 'CCFlow表单引擎', '.net,.netcore');
INSERT INTO `demo_product` VALUES ('004', 'JFlow业务协同', 'java');
INSERT INTO `demo_product` VALUES ('005', 'JFlow工作流引擎', 'java');
INSERT INTO `demo_product` VALUES ('006', 'JFlow表单引擎', 'java');

-- ----------------------------
-- Table structure for demo_qingjia
-- ----------------------------
DROP TABLE IF EXISTS `demo_qingjia`;
CREATE TABLE `demo_qingjia`  (
                                 `OID` int(11) NOT NULL,
                                 `QingJiaRenNo` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '请假人编号',
                                 `QingJiaRenName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '请假人名称',
                                 `QingJiaRenDeptNo` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '请假人部门编号',
                                 `QingJiaRenDeptName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '请假人部门名称',
                                 `QingJiaYuanYin` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '请假原因',
                                 `QingJiaTianShu` float(11, 2) NULL DEFAULT 0.00 COMMENT '请假天数',
  `NoteBM` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门经理意见',
  `NoteZJL` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '总经理意见',
  `NoteRL` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '人力资源意见',
  PRIMARY KEY (`OID`) USING BTREE,
  INDEX `Demo_QingJia_OID`(`OID`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of demo_qingjia
-- ----------------------------

-- ----------------------------
-- Table structure for demo_resume
-- ----------------------------
DROP TABLE IF EXISTS `demo_resume`;
CREATE TABLE `demo_resume`  (
                                `OID` int(11) NOT NULL,
                                `RefPK` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '人员',
                                `NianYue` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '年月',
                                `GongZuoDanWei` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '工作单位',
                                `ZhengMingRen` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '证明人',
                                `BeiZhu` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                                `QT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '其他',
                                PRIMARY KEY (`OID`) USING BTREE,
                                INDEX `Demo_Resume_OID`(`OID`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of demo_resume
-- ----------------------------

-- ----------------------------
-- Table structure for demo_shengfen
-- ----------------------------
DROP TABLE IF EXISTS `demo_shengfen`;
CREATE TABLE `demo_shengfen`  (
                                  `No` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                  `Name` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                  `Names` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                  `JC` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                  `FK_PQ` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of demo_shengfen
-- ----------------------------
INSERT INTO `demo_shengfen` VALUES ('11', '北京', '北京市', '京', 'AA');
INSERT INTO `demo_shengfen` VALUES ('12', '天津', '天津市', '津', 'AA');
INSERT INTO `demo_shengfen` VALUES ('13', '河北', '河北省', '冀', 'HB');
INSERT INTO `demo_shengfen` VALUES ('14', '山西', '山西省', '晋', 'HB');
INSERT INTO `demo_shengfen` VALUES ('15', '内蒙', '内蒙古自治区', '蒙', 'HB');
INSERT INTO `demo_shengfen` VALUES ('21', '辽宁', '辽宁省', '辽', 'DB');
INSERT INTO `demo_shengfen` VALUES ('22', '吉林', '吉林省', '吉', 'DB');
INSERT INTO `demo_shengfen` VALUES ('23', '黑龙江', '黑龙江省', '黑', 'DB');
INSERT INTO `demo_shengfen` VALUES ('31', '上海', '上海市', '沪', 'AA');
INSERT INTO `demo_shengfen` VALUES ('32', '江苏', '江苏省', '苏', 'HD');
INSERT INTO `demo_shengfen` VALUES ('33', '浙江', '浙江省', '浙', 'HD');
INSERT INTO `demo_shengfen` VALUES ('34', '安徽', '安徽省', '皖', 'HD');
INSERT INTO `demo_shengfen` VALUES ('35', '福建', '福建省', '闽', 'HD');
INSERT INTO `demo_shengfen` VALUES ('36', '江西', '江西省', '赣', 'HD');
INSERT INTO `demo_shengfen` VALUES ('37', '山东', '山东省', '鲁', 'HD');
INSERT INTO `demo_shengfen` VALUES ('41', '河南', '河南省', '豫', 'ZN');
INSERT INTO `demo_shengfen` VALUES ('42', '湖北', '湖北省', '鄂', 'ZN');
INSERT INTO `demo_shengfen` VALUES ('43', '湖南', '湖南省', '湘', 'ZN');
INSERT INTO `demo_shengfen` VALUES ('44', '广东', '广东省', '粤', 'ZN');
INSERT INTO `demo_shengfen` VALUES ('45', '广西', '广西壮族自治区', '桂', 'ZN');
INSERT INTO `demo_shengfen` VALUES ('46', '海南', '海南省', '琼', 'ZN');
INSERT INTO `demo_shengfen` VALUES ('50', '重庆', '重庆市', '渝', 'AA');
INSERT INTO `demo_shengfen` VALUES ('51', '四川', '四川省', '川', 'XN');
INSERT INTO `demo_shengfen` VALUES ('52', '贵州', '贵州省', '贵', 'XN');
INSERT INTO `demo_shengfen` VALUES ('53', '云南', '云南省', '云', 'XN');
INSERT INTO `demo_shengfen` VALUES ('54', '西藏', '西藏自治区', '藏', 'XN');
INSERT INTO `demo_shengfen` VALUES ('61', '陕西', '陕西省', '陕', 'XB');
INSERT INTO `demo_shengfen` VALUES ('62', '甘肃', '甘肃省', '甘', 'XB');
INSERT INTO `demo_shengfen` VALUES ('63', '青海', '青海省', '青', 'XB');
INSERT INTO `demo_shengfen` VALUES ('64', '宁夏', '宁夏回族自治区', '宁', 'XB');
INSERT INTO `demo_shengfen` VALUES ('65', '新疆', '新疆维吾尔自治区', '新', 'XB');
INSERT INTO `demo_shengfen` VALUES ('71', '台湾', '台湾省', '台', 'ZZ');
INSERT INTO `demo_shengfen` VALUES ('81', '香港', '香港特别行政区', '港', 'ZZ');
INSERT INTO `demo_shengfen` VALUES ('82', '澳门', '澳门特别行政区', '澳', 'ZZ');

-- ----------------------------
-- Table structure for demo_student
-- ----------------------------
DROP TABLE IF EXISTS `demo_student`;
CREATE TABLE `demo_student`  (
                                 `No` varchar(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '学号',
                                 `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                 `PWD` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '登录密码',
                                 `Addr` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '地址',
                                 `Age` int(11) NULL DEFAULT 0 COMMENT '年龄',
                                 `Tel` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '电话',
                                 `Email` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '邮件',
                                 `RegDate` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '注册日期',
                                 `IsDuShengZi` int(11) NULL DEFAULT 0 COMMENT '是否是独生子？',
                                 `IsJiBing` int(11) NULL DEFAULT 0 COMMENT '是否有重大疾病？',
                                 `IsPianYuanShanQu` int(11) NULL DEFAULT 0 COMMENT '是否偏远山区？',
                                 `IsTeKunSheng` int(11) NULL DEFAULT 0 COMMENT '是否是特困生？',
                                 `ZZMM` int(11) NULL DEFAULT 0 COMMENT '整治面貌',
                                 `XB` int(11) NULL DEFAULT 0 COMMENT '性别',
                                 `FK_BanJi` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '班级',
                                 `Note` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '备注',
                                 `MyFileName` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '简历',
                                 `MyFilePath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'MyFilePath',
                                 `MyFileExt` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'MyFileExt',
                                 `WebPath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'WebPath',
                                 `MyFileH` int(11) NULL DEFAULT 0 COMMENT 'MyFileH',
                                 `MyFileW` int(11) NULL DEFAULT 0 COMMENT 'MyFileW',
                                 `MyFileSize` float(11, 2) NULL DEFAULT 0.00 COMMENT 'MyFileSize',
  PRIMARY KEY (`No`) USING BTREE,
  INDEX `Demo_Student_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of demo_student
-- ----------------------------
INSERT INTO `demo_student` VALUES ('0001', '熊大', '123', '山东.杭州.高新区', 12, '88890089', 's001@ccbpm.cn', NULL, 0, 0, 0, 0, 0, 1, '001', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0002', '熊二', '123', '山东.杭州.高新区', 14, '88890080', 's002@ccbpm.cn', NULL, 0, 0, 0, 0, 1, 1, '001', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0003', '光头强', '123', '山东.杭州.高新区', 28, '88890081', 's003@ccbpm.cn', NULL, 0, 0, 0, 0, 2, 1, '001', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0004', '大白', '123', '山东.杭州.高新区', 8, '888900892', 's004@ccbpm.cn', NULL, 0, 0, 0, 0, 3, 1, '002', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0005', '翠花', '123', '山东.杭州.高新区', 28, '888900892', 's004@ccbpm.cn', NULL, 0, 0, 0, 0, 0, 0, '002', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0006', '嘟嘟', '123', '山东.杭州.高新区', 8, '888900892', 's004@ccbpm.cn', NULL, 0, 0, 0, 0, 1, 0, '002', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0007', '大马猴', '123', '山东.杭州.高新区', 48, '888900892', 's004@ccbpm.cn', NULL, 0, 0, 0, 0, 2, 0, '003', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0008', '二狗子', '123', '山东.杭州.高新区', 8, '888900892', 's004@ccbpm.cn', NULL, 0, 0, 0, 0, 3, 0, '003', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0009', '拖拖', '123', '山东.杭州.高新区', 48, '888900892', 's004@ccbpm.cn', NULL, 0, 0, 0, 0, 0, 0, '003', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0010', '小狐狸', '123', '山东.杭州.高新区', 81, '888900892', 's004@ccbpm.cn', NULL, 0, 0, 0, 0, 1, 0, '004', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0011', '萝卜头', '123', '山东.杭州.高新区', 58, '888900892', 's004@ccbpm.cn', NULL, 0, 0, 0, 0, 2, 0, '004', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0012', '蹦蹦', '123', '山东.杭州.高新区', 45, '888900892', 's004@ccbpm.cn', NULL, 0, 0, 0, 0, 3, 1, '004', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0013', '吉吉', '123', '山东.杭州.高新区', 38, '888900892', 's004@ccbpm.cn', NULL, 0, 0, 0, 0, 0, 1, '005', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0014', '毛毛', '123', '山东.杭州.高新区', 98, '888900892', 's004@ccbpm.cn', NULL, 0, 0, 0, 0, 0, 0, '005', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0015', '嘟嘟', '123', '山东.杭州.高新区', 12, '888900892', 's004@ccbpm.cn', NULL, 0, 0, 0, 0, 1, 0, '005', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0016', '图图', '123', '山东.杭州.高新区', 24, '888900892', 's004@ccbpm.cn', NULL, 0, 0, 0, 0, 1, 1, '005', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);
INSERT INTO `demo_student` VALUES ('0017', '团子', '123', '山东.杭州.高新区', 56, '888900892', 's004@ccbpm.cn', NULL, 0, 0, 0, 0, 2, 1, '006', NULL, NULL, NULL, NULL, NULL, 0, 0, 0.00);

-- ----------------------------
-- Table structure for demo_studentkemu
-- ----------------------------
DROP TABLE IF EXISTS `demo_studentkemu`;
CREATE TABLE `demo_studentkemu`  (
                                     `FK_Student` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '学生',
                                     `FK_KeMu` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '科目',
                                     PRIMARY KEY (`FK_Student`, `FK_KeMu`) USING BTREE,
                                     INDEX `Demo_StudentKeMu_FK_Student_FK_KeMu`(`FK_Student`, `FK_KeMu`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of demo_studentkemu
-- ----------------------------

-- ----------------------------
-- Table structure for frm_bbs
-- ----------------------------
DROP TABLE IF EXISTS `frm_bbs`;
CREATE TABLE `frm_bbs`  (
                            `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'No',
                            `Name` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '标题',
                            `ParentNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '父节点',
                            `WorkID` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '工作ID/OID',
                            `Docs` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '内容',
                            `Rec` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                            `RecName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                            `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录日期时间',
                            `DeptNo` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门编号',
                            `DeptName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                            `FrmID` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                            `FrmName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单名称(可以为空)',
                            `MyFileName` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '附件或图片',
                            `MyFilePath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'MyFilePath',
                            `MyFileExt` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'MyFileExt',
                            `WebPath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'WebPath',
                            `MyFileH` int(11) NULL DEFAULT 0 COMMENT 'MyFileH',
                            `MyFileW` int(11) NULL DEFAULT 0 COMMENT 'MyFileW',
                            `MyFileSize` float(11, 2) NULL DEFAULT 0.00 COMMENT 'MyFileSize',
  PRIMARY KEY (`No`) USING BTREE,
  INDEX `Frm_BBS_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of frm_bbs
-- ----------------------------

-- ----------------------------
-- Table structure for frm_collection
-- ----------------------------
DROP TABLE IF EXISTS `frm_collection`;
CREATE TABLE `frm_collection`  (
                                   `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                   `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '方法名',
                                   `MethodID` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '方法ID',
                                   `MethodModel` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '方法模式',
                                   `Tag1` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag1',
                                   `Mark` varchar(900) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                   `FrmID` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                   `FlowNo` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                                   `Icon` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图标',
                                   `Docs` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '方法内容',
                                   `IsEnable` int(11) NULL DEFAULT 1 COMMENT '是否启用？',
                                   `Idx` int(11) NULL DEFAULT 0 COMMENT 'Idx',
                                   `RefMethodType` int(11) NULL DEFAULT 0 COMMENT '页面打开方式',
                                   `PopHeight` int(11) NULL DEFAULT 0 COMMENT '弹窗高度',
                                   `PopWidth` int(11) NULL DEFAULT 0 COMMENT '弹窗宽度',
                                   `WarningMsg` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '功能执行警告信息',
                                   `MsgSuccess` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '成功提示信息',
                                   `MsgErr` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '失败提示信息',
                                   `WhatAreYouTodo` int(11) NULL DEFAULT 0 COMMENT '执行完毕后干啥？',
                                   `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
                                   `GroupID` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '分组ID',
                                   `MethodDocTypeOfFunc` int(11) NULL DEFAULT 0 COMMENT '内容类型',
                                   `ShowModel` int(11) NULL DEFAULT 0 COMMENT '显示方式',
                                   PRIMARY KEY (`No`) USING BTREE,
                                   INDEX `Frm_Collection_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of frm_collection
-- ----------------------------

-- ----------------------------
-- Table structure for frm_dbrole
-- ----------------------------
DROP TABLE IF EXISTS `frm_dbrole`;
CREATE TABLE `frm_dbrole`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `FrmID` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                               `DBRole` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '规则',
                               `MarkID` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '权限标记',
                               `MarkName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '权限标记',
                               `Docs` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '控制内容',
                               `Objs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '字段',
                               `IsEnable` int(11) NULL DEFAULT 1 COMMENT 'IsEnable',
                               `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
                               PRIMARY KEY (`MyPK`) USING BTREE,
                               INDEX `Frm_DBRole_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of frm_dbrole
-- ----------------------------

-- ----------------------------
-- Table structure for frm_deptcreate
-- ----------------------------
DROP TABLE IF EXISTS `frm_deptcreate`;
CREATE TABLE `frm_deptcreate`  (
                                   `FrmID` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '表单',
                                   `FK_Dept` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '可以创建部门',
                                   PRIMARY KEY (`FrmID`, `FK_Dept`) USING BTREE,
                                   INDEX `Frm_DeptCreate_FrmID_FK_Dept`(`FrmID`, `FK_Dept`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of frm_deptcreate
-- ----------------------------

-- ----------------------------
-- Table structure for frm_dictflow
-- ----------------------------
DROP TABLE IF EXISTS `frm_dictflow`;
CREATE TABLE `frm_dictflow`  (
                                 `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                 `FrmID` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                 `FlowNo` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                                 `Label` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '功能标签',
                                 `IsShowListRight` int(11) NULL DEFAULT 0 COMMENT '是否显示在列表右边',
                                 `Idx` int(11) NULL DEFAULT 0 COMMENT 'Idx',
                                 PRIMARY KEY (`MyPK`) USING BTREE,
                                 INDEX `Frm_DictFlow_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of frm_dictflow
-- ----------------------------

-- ----------------------------
-- Table structure for frm_empcreate
-- ----------------------------
DROP TABLE IF EXISTS `frm_empcreate`;
CREATE TABLE `frm_empcreate`  (
                                  `FrmID` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '表单',
                                  `FK_Emp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '人员',
                                  PRIMARY KEY (`FrmID`, `FK_Emp`) USING BTREE,
                                  INDEX `Frm_EmpCreate_FrmID_FK_Emp`(`FrmID`, `FK_Emp`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of frm_empcreate
-- ----------------------------

-- ----------------------------
-- Table structure for frm_func
-- ----------------------------
DROP TABLE IF EXISTS `frm_func`;
CREATE TABLE `frm_func`  (
                             `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                             `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '方法名',
                             `FuncID` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '方法ID',
                             `Icon` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图标',
                             `FuncSrc` int(11) NULL DEFAULT 0 COMMENT '功能来源',
                             `DTSName` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '功能内容',
                             `Docs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '功能说明',
                             `WarningMsg` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '独立方法警告信息',
                             `MethodDocTypeOfFunc` int(11) NULL DEFAULT 0 COMMENT '内容类型',
                             `MethodDoc_Url` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'URL执行内容',
                             `MsgSuccess` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '成功提示信息',
                             `MsgErr` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '失败提示信息',
                             `IsHavePara` int(11) NULL DEFAULT 0 COMMENT '是否含有参数?',
                             PRIMARY KEY (`No`) USING BTREE,
                             INDEX `Frm_Func_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of frm_func
-- ----------------------------

-- ----------------------------
-- Table structure for frm_generbill
-- ----------------------------
DROP TABLE IF EXISTS `frm_generbill`;
CREATE TABLE `frm_generbill`  (
                                  `WorkID` int(11) NOT NULL DEFAULT 0 COMMENT 'WorkID',
                                  `FK_FrmTree` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '单据类别',
                                  `FrmID` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '单据ID',
                                  `FrmName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '单据名称',
                                  `BillNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '单据编号',
                                  `Title` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                                  `BillSta` int(11) NULL DEFAULT 0 COMMENT '状态(简)',
                                  `BillState` int(11) NULL DEFAULT 0 COMMENT '单据状态',
                                  `Starter` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '创建人',
                                  `StarterName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '创建人名称',
                                  `Sender` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送人',
                                  `CurrCheckerNos` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '当前审核人编号s',
                                  `CurrCheckerNames` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '当前审核人名称s',
                                  `CurrIdx` int(11) NULL DEFAULT 0 COMMENT '当前审核人步骤',
                                  `Msg` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '信息',
                                  `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录日期',
                                  `SendDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '单据活动时间',
                                  `DeptNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门',
                                  `DeptName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门名称',
                                  `PRI` int(11) NULL DEFAULT 1 COMMENT '优先级',
                                  `SDTOfNode` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '节点应完成时间',
                                  `SDTOfFlow` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '单据应完成时间',
                                  `PFrmID` varchar(3) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '父单据编号',
                                  `PWorkID` int(11) NULL DEFAULT 0 COMMENT '父单据ID',
                                  `TSpan` int(11) NULL DEFAULT 0 COMMENT '时间段',
                                  `AtPara` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '参数(单据运行设置临时存储的参数)',
                                  `Emps` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '参与人',
                                  `EmpOfAll` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '所有人员',
                                  `GUID` varchar(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'GUID',
                                  `FK_NY` varchar(7) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '年月',
                                  PRIMARY KEY (`WorkID`) USING BTREE,
                                  INDEX `Frm_GenerBill_WorkID`(`WorkID`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of frm_generbill
-- ----------------------------

-- ----------------------------
-- Table structure for frm_generworker
-- ----------------------------
DROP TABLE IF EXISTS `frm_generworker`;
CREATE TABLE `frm_generworker`  (
                                    `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                    `Idx` int(11) NULL DEFAULT 0 COMMENT '节点步骤',
                                    `WorkID` int(11) NULL DEFAULT 0 COMMENT 'WorkID',
                                    `EmpNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '处理人编号',
                                    `EmpName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '处理人名称',
                                    `PassSta` int(11) NULL DEFAULT 0 COMMENT '状态',
                                    `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录日期',
                                    `SendDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '审核日期',
                                    `DeptNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门No',
                                    `DeptName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门名称',
                                    `FrmID` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                    `CheckerNote` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '审核意见',
                                    `AtPara` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '参数',
                                    `OrgNo` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                                    PRIMARY KEY (`MyPK`) USING BTREE,
                                    INDEX `Frm_GenerWorker_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of frm_generworker
-- ----------------------------

-- ----------------------------
-- Table structure for frm_groupmethod
-- ----------------------------
DROP TABLE IF EXISTS `frm_groupmethod`;
CREATE TABLE `frm_groupmethod`  (
                                    `No` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                    `FrmID` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                    `Name` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标签',
                                    `Icon` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Icon',
                                    `OrgNo` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                                    `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序号',
                                    `AtPara` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'AtPara',
                                    PRIMARY KEY (`No`) USING BTREE,
                                    INDEX `Frm_GroupMethod_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of frm_groupmethod
-- ----------------------------

-- ----------------------------
-- Table structure for frm_method
-- ----------------------------
DROP TABLE IF EXISTS `frm_method`;
CREATE TABLE `frm_method`  (
                               `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                               `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '方法名',
                               `MethodID` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '方法ID',
                               `GroupID` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '分组ID',
                               `MethodModel` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '方法模式',
                               `Tag1` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag1',
                               `Mark` varchar(900) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                               `FrmID` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                               `FlowNo` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                               `Icon` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图标',
                               `Docs` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '方法内容',
                               `RefMethodType` int(11) NULL DEFAULT 0 COMMENT '方法类型',
                               `IsMyBillToolBar` int(11) NULL DEFAULT 1 COMMENT '是否显示在MyBill.htm工具栏上',
                               `IsMyBillToolExt` int(11) NULL DEFAULT 0 COMMENT '是否显示在MyBill.htm工具栏右边的更多按钮里',
                               `IsSearchBar` int(11) NULL DEFAULT 0 COMMENT '是否显示在Search.htm工具栏上(用于批处理)',
                               `PopHeight` int(11) NULL DEFAULT 0 COMMENT '弹窗高度',
                               `PopWidth` int(11) NULL DEFAULT 0 COMMENT '弹窗宽度',
                               `WarningMsg` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '功能执行警告信息',
                               `MsgSuccess` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '成功提示信息',
                               `MsgErr` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '失败提示信息',
                               `WhatAreYouTodo` int(11) NULL DEFAULT 0 COMMENT '执行完毕后干啥？',
                               `MethodDocTypeOfFunc` int(11) NULL DEFAULT 0 COMMENT '内容类型',
                               `DTSDataWay` int(11) NULL DEFAULT 0 COMMENT '同步相同字段数据方式',
                               `DTSSpecFiels` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '要同步的字段',
                               `DTSWhenFlowOver` int(11) NULL DEFAULT 0 COMMENT '流程结束后同步？',
                               `DTSWhenNodeOver` int(11) NULL DEFAULT 0 COMMENT '节点发送成功后同步？',
                               `IsEnable` int(11) NULL DEFAULT 1 COMMENT '是否启用？',
                               `IsList` int(11) NULL DEFAULT 0 COMMENT '是否显示在列表?',
                               `IsHavePara` int(11) NULL DEFAULT 0 COMMENT '是否含有参数?',
                               `Idx` int(11) NULL DEFAULT 0 COMMENT 'Idx',
                               `PrintFileType` int(11) NULL DEFAULT 0 COMMENT '打印方式',
                               `MyFileName` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '附件或图片',
                               `MyFilePath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'MyFilePath',
                               `MyFileExt` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'MyFileExt',
                               `WebPath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'WebPath',
                               `MyFileH` int(11) NULL DEFAULT 0 COMMENT 'MyFileH',
                               `MyFileW` int(11) NULL DEFAULT 0 COMMENT 'MyFileW',
                               `MyFileSize` float(11, 2) NULL DEFAULT 0.00 COMMENT 'MyFileSize',
  `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
  `ShowModel` int(11) NULL DEFAULT 0 COMMENT '显示方式',
  `MethodDoc_Url` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '连接URL',
  `SQLScript` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'SQL脚本内容',
  `JSScript` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'JS脚本内容',
  `TSScript` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'TS脚本内容',
  `BtnDoneText` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '执行按钮',
  PRIMARY KEY (`No`) USING BTREE,
  INDEX `Frm_Method_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of frm_method
-- ----------------------------

-- ----------------------------
-- Table structure for frm_stationcreate
-- ----------------------------
DROP TABLE IF EXISTS `frm_stationcreate`;
CREATE TABLE `frm_stationcreate`  (
                                      `FrmID` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '表单',
                                      `FK_Station` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '可以创建角色',
                                      PRIMARY KEY (`FrmID`, `FK_Station`) USING BTREE,
                                      INDEX `Frm_StationCreate_FrmID_FK_Station`(`FrmID`, `FK_Station`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of frm_stationcreate
-- ----------------------------

-- ----------------------------
-- Table structure for frm_stationdept
-- ----------------------------
DROP TABLE IF EXISTS `frm_stationdept`;
CREATE TABLE `frm_stationdept`  (
                                    `FK_Frm` varchar(190) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '单据编号',
                                    `FK_Station` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '工作角色',
                                    `FK_Dept` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '部门',
                                    PRIMARY KEY (`FK_Frm`, `FK_Station`, `FK_Dept`) USING BTREE,
                                    INDEX `Frm_StationDept_FK_Frm_FK_Station_FK_Dept`(`FK_Frm`, `FK_Station`, `FK_Dept`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of frm_stationdept
-- ----------------------------

-- ----------------------------
-- Table structure for frm_toolbarbtn
-- ----------------------------
DROP TABLE IF EXISTS `frm_toolbarbtn`;
CREATE TABLE `frm_toolbarbtn`  (
                                   `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                   `BtnID` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '按钮ID',
                                   `BtnLab` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标签',
                                   `FrmID` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                   `Icon` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图标',
                                   `PopHeight` int(11) NULL DEFAULT 0 COMMENT '弹窗高度',
                                   `PopWidth` int(11) NULL DEFAULT 0 COMMENT '弹窗宽度',
                                   `IsEnable` int(11) NULL DEFAULT 1 COMMENT '是否启用？',
                                   `Idx` int(11) NULL DEFAULT 0 COMMENT 'Idx',
                                   PRIMARY KEY (`MyPK`) USING BTREE,
                                   INDEX `Frm_ToolbarBtn_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of frm_toolbarbtn
-- ----------------------------

-- ----------------------------
-- Table structure for frm_track
-- ----------------------------
DROP TABLE IF EXISTS `frm_track`;
CREATE TABLE `frm_track`  (
                              `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                              `FrmID` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                              `FrmName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单名称(可以为空)',
                              `ActionType` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型',
                              `ActionTypeText` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型(名称)',
                              `WorkID` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '工作ID/OID',
                              `Msg` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '消息',
                              `Rec` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                              `RecName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                              `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录日期时间',
                              `FK_Dept` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门编号',
                              `DeptName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                              `FID` int(11) NULL DEFAULT 0 COMMENT 'FID',
                              `FlowNo` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程ID',
                              `FlowName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程名称',
                              `NodeID` int(11) NULL DEFAULT 0 COMMENT '节点ID',
                              `NodeName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '节点名称',
                              `WorkIDOfFlow` int(11) NULL DEFAULT 0 COMMENT '工作ID/OID',
                              `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
                              PRIMARY KEY (`MyPK`) USING BTREE,
                              INDEX `Frm_Track_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of frm_track
-- ----------------------------

-- ----------------------------
-- Table structure for gen_table
-- ----------------------------
DROP TABLE IF EXISTS `gen_table`;
CREATE TABLE `gen_table`  (
                              `table_id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '编号',
                              `table_name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '表名称',
                              `table_comment` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '表描述',
                              `sub_table_name` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '关联子表的表名',
                              `sub_table_fk_name` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '子表关联的外键名',
                              `class_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '实体类名称',
                              `tpl_category` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'crud' COMMENT '使用的模板（crud单表操作 tree树表操作）',
                              `tpl_web_type` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '前端模板类型（element-ui模版 element-plus模版）',
                              `package_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '生成包路径',
                              `module_name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '生成模块名',
                              `business_name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '生成业务名',
                              `function_name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '生成功能名',
                              `function_author` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '生成功能作者',
                              `gen_type` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '生成代码方式（0zip压缩包 1自定义路径）',
                              `gen_path` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '/' COMMENT '生成路径（不填默认项目路径）',
                              `options` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '其它生成选项',
                              `create_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '创建者',
                              `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
                              `update_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '更新者',
                              `update_time` datetime NULL DEFAULT NULL COMMENT '更新时间',
                              `remark` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                              PRIMARY KEY (`table_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '代码生成业务表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of gen_table
-- ----------------------------

-- ----------------------------
-- Table structure for gen_table_column
-- ----------------------------
DROP TABLE IF EXISTS `gen_table_column`;
CREATE TABLE `gen_table_column`  (
                                     `column_id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '编号',
                                     `table_id` bigint(20) NULL DEFAULT NULL COMMENT '归属表编号',
                                     `column_name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '列名称',
                                     `column_comment` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '列描述',
                                     `column_type` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '列类型',
                                     `java_type` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'JAVA类型',
                                     `java_field` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'JAVA字段名',
                                     `is_pk` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '是否主键（1是）',
                                     `is_increment` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '是否自增（1是）',
                                     `is_required` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '是否必填（1是）',
                                     `is_insert` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '是否为插入字段（1是）',
                                     `is_edit` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '是否编辑字段（1是）',
                                     `is_list` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '是否列表字段（1是）',
                                     `is_query` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '是否查询字段（1是）',
                                     `query_type` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'EQ' COMMENT '查询方式（等于、不等于、大于、小于、范围）',
                                     `html_type` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '显示类型（文本框、文本域、下拉框、复选框、单选框、日期控件）',
                                     `dict_type` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '字典类型',
                                     `sort` int(11) NULL DEFAULT NULL COMMENT '排序',
                                     `create_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '创建者',
                                     `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
                                     `update_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '更新者',
                                     `update_time` datetime NULL DEFAULT NULL COMMENT '更新时间',
                                     PRIMARY KEY (`column_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '代码生成业务表字段' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of gen_table_column
-- ----------------------------

-- ----------------------------
-- Table structure for gis_basicinfo
-- ----------------------------
DROP TABLE IF EXISTS `gis_basicinfo`;
CREATE TABLE `gis_basicinfo`  (
                                  `No` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '图斑编号',
                                  `TBBH` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图斑编号',
                                  `OBJECTID` int(11) NULL DEFAULT 0 COMMENT 'objectid',
                                  `HCQS` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '核查期数',
                                  `ISHC` int(11) NULL DEFAULT 0 COMMENT '是否核查',
                                  `DKStaT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图斑状态',
                                  `QuXianNo` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '市区县',
                                  `QuXianNoT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '市区县名称',
                                  `XiangZhenNo` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '乡镇',
                                  `XiangZhenNoT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '乡镇名称',
                                  `SJLY` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据来源',
                                  `ZZZL` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '种类',
                                  `TXMJ` float(11, 2) NULL DEFAULT 0.00 COMMENT '图形面积(亩)',
  `JDMJ` float(11, 2) NULL DEFAULT 0.00 COMMENT '基地面积(亩)',
  `ZHMJ` float(11, 2) NULL DEFAULT 0.00 COMMENT '种植(亩)',
  `JDMC` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '基地名称',
  `JDBH` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '基地编号',
  `JDFZE` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '基地负责人',
  `LXFS` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '联系方式',
  `JDZB` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '基地坐标',
  `TDWYQRJDH` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '土地所有权人及电话',
  `ZGQRJDH` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '资格权人及电话',
  `JYQRJDH` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '经营权人及电话',
  `ZZRJDH` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '种植人及电话',
  `CLJH` float(11, 2) NULL DEFAULT 0.00 COMMENT '产量计划',
  `ShuoShuSX` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '所属市县',
  PRIMARY KEY (`No`) USING BTREE,
  INDEX `GIS_BasicInfo_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gis_basicinfo
-- ----------------------------

-- ----------------------------
-- Table structure for gis_hechaqishu
-- ----------------------------
DROP TABLE IF EXISTS `gis_hechaqishu`;
CREATE TABLE `gis_hechaqishu`  (
                                   `No` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                   `Name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '核查期数',
                                   PRIMARY KEY (`No`) USING BTREE,
                                   INDEX `GIS_HeChaQiShu_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gis_hechaqishu
-- ----------------------------

-- ----------------------------
-- Table structure for gis_quxian
-- ----------------------------
DROP TABLE IF EXISTS `gis_quxian`;
CREATE TABLE `gis_quxian`  (
                               `No` varchar(3) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                               `Name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                               PRIMARY KEY (`No`) USING BTREE,
                               INDEX `GIS_QuXian_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gis_quxian
-- ----------------------------

-- ----------------------------
-- Table structure for gis_xiangzhen
-- ----------------------------
DROP TABLE IF EXISTS `gis_xiangzhen`;
CREATE TABLE `gis_xiangzhen`  (
                                  `No` varchar(3) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                  `Name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                  PRIMARY KEY (`No`) USING BTREE,
                                  INDEX `GIS_XiangZhen_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gis_xiangzhen
-- ----------------------------

-- ----------------------------
-- Table structure for goview_projectdatas
-- ----------------------------
DROP TABLE IF EXISTS `goview_projectdatas`;
CREATE TABLE `goview_projectdatas`  (
                                        `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                        `ProjectId` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '项目ID',
                                        `CreateTime` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '创建时间',
                                        `CreateUserId` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '创建用户',
                                        `Content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '内容',
                                        PRIMARY KEY (`MyPK`) USING BTREE,
                                        INDEX `goview_projectdatas_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of goview_projectdatas
-- ----------------------------

-- ----------------------------
-- Table structure for goview_projects
-- ----------------------------
DROP TABLE IF EXISTS `goview_projects`;
CREATE TABLE `goview_projects`  (
                                    `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                    `ProjectName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '项目名称',
                                    `State` int(11) NULL DEFAULT 0 COMMENT '项目状态',
                                    `CreateTime` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '创建时间',
                                    `CreateUserId` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '创建用户ID',
                                    `isDelete` int(11) NULL DEFAULT 0 COMMENT '是否删除',
                                    `Remarks` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                                    `indexImage` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图片索引',
                                    `isTemplate` int(11) NULL DEFAULT 0 COMMENT '是否模板',
                                    PRIMARY KEY (`MyPK`) USING BTREE,
                                    INDEX `goview_projects_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of goview_projects
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_deptmenu
-- ----------------------------
DROP TABLE IF EXISTS `gpm_deptmenu`;
CREATE TABLE `gpm_deptmenu`  (
                                 `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                 `FK_Menu` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '菜单',
                                 `FK_Dept` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门',
                                 `IsChecked` int(11) NULL DEFAULT 1 COMMENT '是否选中',
                                 PRIMARY KEY (`MyPK`) USING BTREE,
                                 INDEX `GPM_DeptMenu_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_deptmenu
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_empmenu
-- ----------------------------
DROP TABLE IF EXISTS `gpm_empmenu`;
CREATE TABLE `gpm_empmenu`  (
                                `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                `FK_Menu` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '菜单',
                                `FK_Emp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '人员',
                                `FK_App` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '系统编号',
                                `IsChecked` int(11) NULL DEFAULT 1 COMMENT '是否选中',
                                PRIMARY KEY (`MyPK`) USING BTREE,
                                INDEX `GPM_EmpMenu_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_empmenu
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_group
-- ----------------------------
DROP TABLE IF EXISTS `gpm_group`;
CREATE TABLE `gpm_group`  (
                              `No` varchar(3) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                              `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                              `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序',
                              PRIMARY KEY (`No`) USING BTREE,
                              INDEX `GPM_Group_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_group
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_groupdept
-- ----------------------------
DROP TABLE IF EXISTS `gpm_groupdept`;
CREATE TABLE `gpm_groupdept`  (
                                  `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                  `FK_Group` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '权限组',
                                  `FK_Dept` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门',
                                  PRIMARY KEY (`MyPK`) USING BTREE,
                                  INDEX `GPM_GroupDept_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_groupdept
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_groupemp
-- ----------------------------
DROP TABLE IF EXISTS `gpm_groupemp`;
CREATE TABLE `gpm_groupemp`  (
                                 `FK_Group` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '权限组',
                                 `FK_Emp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '人员',
                                 PRIMARY KEY (`FK_Group`, `FK_Emp`) USING BTREE,
                                 INDEX `GPM_GroupEmp_FK_Group_FK_Emp`(`FK_Group`, `FK_Emp`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_groupemp
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_groupmenu
-- ----------------------------
DROP TABLE IF EXISTS `gpm_groupmenu`;
CREATE TABLE `gpm_groupmenu`  (
                                  `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                  `FK_Group` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '权限组',
                                  `FK_Menu` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '菜单',
                                  `IsChecked` int(11) NULL DEFAULT 1 COMMENT '是否选中',
                                  PRIMARY KEY (`MyPK`) USING BTREE,
                                  INDEX `GPM_GroupMenu_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_groupmenu
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_groupstation
-- ----------------------------
DROP TABLE IF EXISTS `gpm_groupstation`;
CREATE TABLE `gpm_groupstation`  (
                                     `FK_Group` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '权限组',
                                     `FK_Station` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '角色',
                                     PRIMARY KEY (`FK_Group`, `FK_Station`) USING BTREE,
                                     INDEX `GPM_GroupStation_FK_Group_FK_Station`(`FK_Group`, `FK_Station`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_groupstation
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_menu
-- ----------------------------
DROP TABLE IF EXISTS `gpm_menu`;
CREATE TABLE `gpm_menu`  (
                             `No` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                             `FrmID` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                             `FlowNo` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                             `Icon` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图标',
                             `UrlExt` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                             `IsMyBillToolBar` int(11) NULL DEFAULT 1 COMMENT '是否显示在MyDict.htm工具栏上',
                             `IsMyBillToolExt` int(11) NULL DEFAULT 0 COMMENT '是否显示在MyDict.htm工具栏右边的更多按钮里',
                             `IsSearchBar` int(11) NULL DEFAULT 0 COMMENT '是否显示在 SearchDict.htm工具栏上(用于批处理)',
                             `DTSDataWay` int(11) NULL DEFAULT 0 COMMENT '同步相同字段数据方式',
                             `DTSSpecFiels` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '要同步的字段',
                             `DTSWhenFlowOver` int(11) NULL DEFAULT 0 COMMENT '流程结束后同步？',
                             `DTSWhenNodeOver` int(11) NULL DEFAULT 0 COMMENT '节点发送成功后同步？',
                             `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '名称',
                             `MenuModel` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '菜单模式',
                             `Mark` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '标记',
                             `Tag1` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL,
                             `OpenWay` int(11) NULL DEFAULT 1 COMMENT '打开方式',
                             `Alias` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '别名',
                             `path` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'path',
                             `UrlPath` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'vue文件路径',
                             `IframeOpenType` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'inner' COMMENT 'iframe打开方式',
                             `IframeOpenTypeT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'inner' COMMENT 'iframe打开方式',
                             `MobileUrlExt` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '移动端连接',
                             `IsEnable` int(11) NULL DEFAULT 1 COMMENT '是否启用?',
                             `SystemNo` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'SystemNo',
                             `ModuleNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '隶属模块编号',
                             `ModuleNoText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '隶属模块编号',
                             `ListModel` int(11) NULL DEFAULT 0 COMMENT '列表模式',
                             `OrgNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'OrgNo',
                             `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序号',
                             `ShareOrgSln` int(11) NULL DEFAULT 0 COMMENT '组织共享方案',
                             `AtPara` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'AtPara',
                             `NameFT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '繁体',
                             `NameEN` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '英文',
                             `NameJA` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '日文',
                             `NameVI` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '越南',
                             `Title` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '报表标题',
                             `Tag4` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '分析项目名称',
                             `TagInt1` int(11) NULL DEFAULT 0 COMMENT '合计位置?',
                             `Tag0` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '数据源SQL',
                             `Tag2` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '维度2SQL',
                             `Tag3` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '维度3SQL',
                             `ModuleNoT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '隶属模块编号',
                             `EnName` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '对应的实体类',
                             PRIMARY KEY (`No`) USING BTREE,
                             INDEX `GPM_Menu_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_menu
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_menudtl
-- ----------------------------
DROP TABLE IF EXISTS `gpm_menudtl`;
CREATE TABLE `gpm_menudtl`  (
                                `No` varchar(90) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                `RefMenuNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '菜单编号',
                                `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '条件标签',
                                `Tag1` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标识',
                                `UrlExt` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'SQL/标记/枚举值',
                                `Idx` int(11) NULL DEFAULT 0 COMMENT 'Idx',
                                `Icon` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'Icon',
                                `Model` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '模式',
                                PRIMARY KEY (`No`) USING BTREE,
                                INDEX `GPM_MenuDtl_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_menudtl
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_module
-- ----------------------------
DROP TABLE IF EXISTS `gpm_module`;
CREATE TABLE `gpm_module`  (
                               `No` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                               `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                               `SystemNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '隶属系统',
                               `Icon` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Icon',
                               `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序',
                               `IsEnable` int(11) NULL DEFAULT 1 COMMENT 'IsEnable',
                               `OrgNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织编号',
                               `ChildDisplayModel` int(11) NULL DEFAULT 0 COMMENT 'ChildDisplayModel',
                               `ShareOrgSln` int(11) NULL DEFAULT 0 COMMENT '组织共享方案',
                               `NameFT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '繁体',
                               `NameEN` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '英文',
                               `NameJA` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '日文',
                               `NameVI` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '越南',
                               PRIMARY KEY (`No`) USING BTREE,
                               INDEX `GPM_Module_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_module
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_powercenter
-- ----------------------------
DROP TABLE IF EXISTS `gpm_powercenter`;
CREATE TABLE `gpm_powercenter`  (
                                    `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                    `CtrlObj` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '控制对象(SystemMenus)',
                                    `CtrlPKVal` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '控制对象ID',
                                    `CtrlGroup` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '隶属分组(可为空)',
                                    `CtrlModel` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '控制模式',
                                    `IDs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '主键s(Stas,Depts等)',
                                    `IDNames` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'IDNames',
                                    `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '编号',
                                    `Idx` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Idx',
                                    PRIMARY KEY (`MyPK`) USING BTREE,
                                    INDEX `GPM_PowerCenter_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_powercenter
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_stationmenu
-- ----------------------------
DROP TABLE IF EXISTS `gpm_stationmenu`;
CREATE TABLE `gpm_stationmenu`  (
                                    `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                    `FK_Menu` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '菜单',
                                    `FK_Station` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '角色',
                                    `IsChecked` int(11) NULL DEFAULT 1 COMMENT '是否选中',
                                    PRIMARY KEY (`MyPK`) USING BTREE,
                                    INDEX `GPM_StationMenu_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_stationmenu
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_system
-- ----------------------------
DROP TABLE IF EXISTS `gpm_system`;
CREATE TABLE `gpm_system`  (
                               `No` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                               `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                               `IsEnable` int(11) NULL DEFAULT 1 COMMENT '启用?',
                               `Icon` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图标',
                               `OrgNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织编号',
                               `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序',
                               `SystemType` int(11) NULL DEFAULT 0 COMMENT '系统类型',
                               `Docs` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '尾部内容',
                               `Todolist_EmpWorks` int(11) NULL DEFAULT 0 COMMENT '待办',
                               `Todolist_Draft` int(11) NULL DEFAULT 0 COMMENT '草稿',
                               `Todolist_Complete` int(11) NULL DEFAULT 0 COMMENT '已完成',
                               `Todolist_ReturnNum` int(11) NULL DEFAULT 0 COMMENT '退回',
                               `Todolist_CCWorks` int(11) NULL DEFAULT 0 COMMENT '抄送',
                               `Todolist_OverWorkNum` int(11) NULL DEFAULT 0 COMMENT '逾期',
                               `Todolist_UnRead` int(11) NULL DEFAULT 0 COMMENT '未阅',
                               `Todolist_HungupNum` int(11) NULL DEFAULT 0 COMMENT '挂起',
                               `ShareOrgSln` int(11) NULL DEFAULT 0 COMMENT '组织共享方案',
                               `FK_Stations` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '角色ids',
                               `AtPara` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'AtPara',
                               `AppNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '应用编号',
                               `NameFT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '繁体',
                               `NameEN` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '英文',
                               `NameJA` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '日文',
                               `NameVI` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '越南',
                               PRIMARY KEY (`No`) USING BTREE,
                               INDEX `GPM_System_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_system
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_window
-- ----------------------------
DROP TABLE IF EXISTS `gpm_window`;
CREATE TABLE `gpm_window`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `EmpNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '用户编号',
                               `WindowTemplateNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '模板编号',
                               `Docs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '内容',
                               `IsEnable` int(11) NULL DEFAULT 0 COMMENT '是否可见?',
                               `Idx` int(11) NULL DEFAULT 0 COMMENT '排序',
                               `OrgNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                               PRIMARY KEY (`MyPK`) USING BTREE,
                               INDEX `GPM_Window_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_window
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_windowtemplate
-- ----------------------------
DROP TABLE IF EXISTS `gpm_windowtemplate`;
CREATE TABLE `gpm_windowtemplate`  (
                                       `No` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                       `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                                       `ColSpan` int(11) NULL DEFAULT 1 COMMENT '占的列数',
                                       `WinDocModel` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '内容类型',
                                       `Icon` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Icon',
                                       `PageID` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                       `MoreLab` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '更多标签',
                                       `MoreUrl` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '更多链接',
                                       `MoreLinkModel` int(11) NULL DEFAULT 0 COMMENT '打开方式',
                                       `PopW` int(11) NULL DEFAULT 500 COMMENT 'Pop宽度',
                                       `PopH` int(11) NULL DEFAULT 400 COMMENT 'Pop高度',
                                       `Docs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '内容表达式',
                                       `Idx` int(11) NULL DEFAULT 0 COMMENT '默认的排序',
                                       `IsDel` int(11) NULL DEFAULT 1 COMMENT '用户是否可删除',
                                       `IsEnable` int(11) NULL DEFAULT 0 COMMENT '是否禁用?',
                                       `OrgNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                                       `LabOfFZ` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '分子标签',
                                       `SQLOfFZ` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '分子表达式',
                                       `LabOfFM` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '分母标签',
                                       `SQLOfFM` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '分子表达式',
                                       `LabOfRate` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '率标签',
                                       `IsPie` int(11) NULL DEFAULT 0 COMMENT '饼图?',
                                       `IsLine` int(11) NULL DEFAULT 0 COMMENT '折线图?',
                                       `IsZZT` int(11) NULL DEFAULT 0 COMMENT '柱状图?',
                                       `IsRing` int(11) NULL DEFAULT 0 COMMENT '显示环形图?',
                                       `IsRate` int(11) NULL DEFAULT 0 COMMENT '百分比扇形图?',
                                       `DefaultChart` int(11) NULL DEFAULT 0 COMMENT '默认显示图形',
                                       `C0Ens` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '列0外键数据(可选)',
                                       `C1Ens` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '列1外键数据(可选)',
                                       `C2Ens` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '列2外键数据(可选)',
                                       `C3Ens` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '列3外键数据(可选)',
                                       `DBSrc` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据源',
                                       `DBType` int(11) NULL DEFAULT 0 COMMENT '数据源类型',
                                       `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
                                       PRIMARY KEY (`No`) USING BTREE,
                                       INDEX `GPM_WindowTemplate_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_windowtemplate
-- ----------------------------

-- ----------------------------
-- Table structure for gpm_windowtemplatedtl
-- ----------------------------
DROP TABLE IF EXISTS `gpm_windowtemplatedtl`;
CREATE TABLE `gpm_windowtemplatedtl`  (
                                          `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                          `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标签',
                                          `FontColor` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '颜色',
                                          `Exp0` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表达式0',
                                          `Exp1` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表达式1',
                                          `DBSrc` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据源',
                                          `WindowsShowType` int(11) NULL DEFAULT 0 COMMENT '显示类型',
                                          `RefPK` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'RefPK',
                                          `DBType` int(11) NULL DEFAULT 0 COMMENT '数据源类型',
                                          `UrlExt` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '链接/函数',
                                          `Idx` int(11) NULL DEFAULT 0 COMMENT 'Idx',
                                          PRIMARY KEY (`MyPK`) USING BTREE,
                                          INDEX `GPM_WindowTemplateDtl_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of gpm_windowtemplatedtl
-- ----------------------------

-- ----------------------------
-- Table structure for nd10rpt
-- ----------------------------
DROP TABLE IF EXISTS `nd10rpt`;
CREATE TABLE `nd10rpt`  (
                            `OID` int(11) NOT NULL,
                            `HCTBBH` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '核查图斑编号',
                            `BatchNum` int(11) NULL DEFAULT 0 COMMENT '拆分号',
                            `ObjectId` int(11) NULL DEFAULT 0 COMMENT 'ObjectId',
                            `SCJDTBBH` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '蔬菜基地图斑编号',
                            `SQL_HeChaQiShu` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '核查期数',
                            `SQL_HeChaQiShuT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '核查期数',
                            `JDBH` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '基地编号',
                            `JDMC` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '基地名称',
                            `GEOMETRY` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '基地坐标',
                            `JDTBMJ` float(11, 2) NULL DEFAULT 0.00 COMMENT '基地图斑面积(亩)',
  `HCTBMJ` float(11, 2) NULL DEFAULT 0.00 COMMENT '核查图斑面积(亩)',
  `SQL_ShiQuXian` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '市区县编号',
  `SQL_ShiQuXianT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '市区县名称',
  `SQL_XiangZhen` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '乡镇编号',
  `SQL_XiangZhenT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '乡镇名称',
  `ShuoShuSX` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '所属市县',
  `DKSta` int(11) NULL DEFAULT 0 COMMENT '图斑状态',
  PRIMARY KEY (`OID`) USING BTREE,
  INDEX `ND10Rpt_OID`(`OID`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of nd10rpt
-- ----------------------------

-- ----------------------------
-- Table structure for nd1rpt
-- ----------------------------
DROP TABLE IF EXISTS `nd1rpt`;
CREATE TABLE `nd1rpt`  (
                           `Title` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                           `ZJLSP_Note` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '审核意见',
                           `BMJLSP_Note` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '审核意见',
                           `ShenQingRen` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '申请人',
                           `ShenQingRiJi` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '申请日期',
                           `ZJLSP_Checker` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '审核人',
                           `BMJLSP_Checker` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '审核人',
                           `ZJLSP_RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '审核日期',
                           `BMJLSP_RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '审核日期',
                           `ShenQingRenBuMen` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '申请人部门',
                           `OID` int(11) NOT NULL,
                           `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '更新时间',
                           `FID` int(11) NULL DEFAULT 0 COMMENT 'FID',
                           `CDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '活动时间',
                           `Rec` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发起人',
                           `Emps` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '参与者',
                           `FK_Dept` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '操作员部门',
                           `FK_NY` varchar(7) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '年月',
                           `MyNum` int(11) NULL DEFAULT 1 COMMENT '个数',
                           `QingJiaRiQiCong` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '请假日期从',
                           `Dao` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到',
                           `QingJiaTianShu` float NULL DEFAULT NULL COMMENT '请假天数',
                           `QingJiaYuanYin` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '请假原因',
                           `GUID` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'GUID',
                           `PEmp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '调起子流程的人员',
                           `PrjNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '项目编号',
                           `WFSta` int(11) NULL DEFAULT 0 COMMENT '状态',
                           `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '参数',
                           `BillNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '单据编号',
                           `PFlowNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '父流程编号',
                           `PNodeID` int(11) NULL DEFAULT 0 COMMENT '父流程启动的节点',
                           `PWorkID` int(11) NULL DEFAULT 0 COMMENT '父流程WorkID',
                           `PrjName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '项目名称',
                           `WFState` int(11) NULL DEFAULT 0 COMMENT '流程状态',
                           `FlowEmps` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '参与人',
                           `FlowEnder` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '结束人',
                           `FK_DeptName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '操作员部门名称',
                           `FlowDaySpan` float NULL DEFAULT NULL COMMENT '流程时长(天)',
                           `FlowEndNode` int(11) NULL DEFAULT 0 COMMENT '结束节点',
                           `FlowStarter` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发起人',
                           `FlowEnderRDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '结束时间',
                           `FlowStartRDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发起时间',
                           PRIMARY KEY (`OID`) USING BTREE,
                           INDEX `ND1Rpt_OID`(`OID`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of nd1rpt
-- ----------------------------
INSERT INTO `nd1rpt` VALUES ('集团总部 - admin 在 2025-04-18 09:54 发起', '', '', 'admin', '2025-04-18', '', 'admin', '', '2025-04-18 09:54', '集团总部', 135699599, '2025-04-18 09:54:31', 0, '2025-04-18', 'admin', '', '100', '2025-04', 1, '', '', 0, '', '', '', '', 0, 'undefined', '', '', 0, 0, '', 2, '@admin,admin@admin@', 'admin', '集团总部', 0, 103, 'admin', '2025-04-18 09:54:40', '2025-04-18 09:54:31');
INSERT INTO `nd1rpt` VALUES ('研发部门 - 若依 在 2025-04-19 16:18 发起', '', '', '若依', '2025-04-19', '', '', '', '', '研发部门', 1339222942, '2025-04-19', 0, '2025-04-19', 'admin', '', '103', '2025-04', 1, '', '', 0, '', '', '', '', 2, '', '', '', 0, 0, '', 0, '@admin,若依@', 'admin', '研发部门', 0, 101, 'admin', '2025-04-19 16:18', '2025-04-19 16:18');

-- ----------------------------
-- Table structure for nd1track
-- ----------------------------
DROP TABLE IF EXISTS `nd1track`;
CREATE TABLE `nd1track`  (
                             `MyPK` bigint(20) NULL DEFAULT NULL,
                             `ActionType` int(11) NULL DEFAULT 0 COMMENT '类型',
                             `ActionTypeText` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型(名称)',
                             `FID` int(11) NULL DEFAULT 0 COMMENT '流程ID',
                             `WorkID` int(11) NULL DEFAULT 0 COMMENT '工作ID',
                             `NDFrom` int(11) NULL DEFAULT 0 COMMENT '从节点',
                             `NDFromT` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '从节点(名称)',
                             `NDTo` int(11) NULL DEFAULT 0 COMMENT '到节点',
                             `NDToT` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到节点(名称)',
                             `EmpFrom` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '从人员',
                             `EmpFromT` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '从人员(名称)',
                             `EmpTo` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到人员',
                             `EmpToT` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到人员(名称)',
                             `RDT` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '日期',
                             `WorkTimeSpan` float(11, 2) NULL DEFAULT 0.00 COMMENT '时间流程时长(天)',
  `Msg` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '消息',
  `NodeData` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '节点数据(日志信息)',
  `Tag` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '参数',
  `Exer` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '执行人',
  INDEX `WF_Track_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of nd1track
-- ----------------------------
INSERT INTO `nd1track` VALUES (568252995033104384, 1, '发送', 0, 135699599, 101, '填写请假申请单', 102, '部门经理审批', 'admin', 'admin', 'admin', 'admin', '2025-04-18 09:54:31', 0.00, '', '@DeptNo=100@DeptName=集团总部', 'null@SendNode=101@SheBei=PC', 'admin');
INSERT INTO `nd1track` VALUES (568253029975851008, 1, '发送', 0, 135699599, 102, '部门经理审批', 103, '总经理审批', 'admin', 'admin', 'yuwen', '钰雯', '2025-04-18 09:54:39', 0.00, '审核意见:', '@DeptNo=100@DeptName=集团总部', 'null@SendNode=102@SheBei=PC', 'admin');

-- ----------------------------
-- Table structure for oa_bbs
-- ----------------------------
DROP TABLE IF EXISTS `oa_bbs`;
CREATE TABLE `oa_bbs`  (
                           `No` varchar(59) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                           `Name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                           `Docs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '内容',
                           `BBSPRI` int(11) NULL DEFAULT 0 COMMENT '重要性',
                           `BBSSta` int(11) NULL DEFAULT 0 COMMENT '状态',
                           `BBSType` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型',
                           `Rec` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                           `RecName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                           `RecDeptNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人部门',
                           `RelerName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发布人',
                           `RelDeptName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发布单位',
                           `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发布日期',
                           `NianYue` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '隶属年月',
                           `ReadTimes` int(11) NULL DEFAULT 0 COMMENT '读取次数',
                           `Reader` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '读取人',
                           `MyFileNum` int(11) NULL DEFAULT 0 COMMENT '附件',
                           PRIMARY KEY (`No`) USING BTREE,
                           INDEX `OA_BBS_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of oa_bbs
-- ----------------------------

-- ----------------------------
-- Table structure for oa_bbstype
-- ----------------------------
DROP TABLE IF EXISTS `oa_bbstype`;
CREATE TABLE `oa_bbstype`  (
                               `No` varchar(3) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                               `Name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                               PRIMARY KEY (`No`) USING BTREE,
                               INDEX `OA_BBSType_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of oa_bbstype
-- ----------------------------

-- ----------------------------
-- Table structure for oa_info
-- ----------------------------
DROP TABLE IF EXISTS `oa_info`;
CREATE TABLE `oa_info`  (
                            `No` varchar(59) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                            `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                            `Docs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '内容',
                            `InfoPRI` int(11) NULL DEFAULT 0 COMMENT '重要性',
                            `InfoType` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型',
                            `InfoSta` int(11) NULL DEFAULT 0 COMMENT '状态',
                            `Rec` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                            `RecName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                            `RecDeptNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人部门',
                            `RelerName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发布人',
                            `RelDeptName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发布单位',
                            `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发布日期',
                            `NianYue` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '隶属年月',
                            `ReadTimes` int(11) NULL DEFAULT 0 COMMENT '读取次数',
                            `Reader` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '读取人',
                            `MyFileName` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '附件或图片',
                            `MyFilePath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'MyFilePath',
                            `MyFileExt` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'MyFileExt',
                            `WebPath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'WebPath',
                            `MyFileH` int(11) NULL DEFAULT 0 COMMENT 'MyFileH',
                            `MyFileW` int(11) NULL DEFAULT 0 COMMENT 'MyFileW',
                            `MyFileSize` float(11, 2) NULL DEFAULT 0.00 COMMENT 'MyFileSize',
  PRIMARY KEY (`No`) USING BTREE,
  INDEX `OA_Info_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of oa_info
-- ----------------------------

-- ----------------------------
-- Table structure for oa_infotype
-- ----------------------------
DROP TABLE IF EXISTS `oa_infotype`;
CREATE TABLE `oa_infotype`  (
                                `No` varchar(3) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                `Name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                PRIMARY KEY (`No`) USING BTREE,
                                INDEX `OA_InfoType_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of oa_infotype
-- ----------------------------

-- ----------------------------
-- Table structure for oa_kmdtl
-- ----------------------------
DROP TABLE IF EXISTS `oa_kmdtl`;
CREATE TABLE `oa_kmdtl`  (
                             `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                             `Name` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                             `Docs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '内容',
                             `RefTreeNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '关联树编号',
                             `KnowledgeNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '知识编号',
                             `Foucs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '关注者(多个人用都好分开)',
                             `IsDel` int(11) NULL DEFAULT 0 COMMENT 'IsDel',
                             `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织编号',
                             `Rec` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                             `RecName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人名称',
                             `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录时间',
                             `Idx` int(11) NULL DEFAULT 0 COMMENT 'Idx',
                             `MyFileNum` int(11) NULL DEFAULT 0 COMMENT '附件',
                             PRIMARY KEY (`No`) USING BTREE,
                             INDEX `OA_KMDtl_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of oa_kmdtl
-- ----------------------------

-- ----------------------------
-- Table structure for oa_kmtree
-- ----------------------------
DROP TABLE IF EXISTS `oa_kmtree`;
CREATE TABLE `oa_kmtree`  (
                              `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                              `Name` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                              `ParentNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '父节点编号',
                              `KnowledgeNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '知识编号',
                              `FileType` int(11) NULL DEFAULT 1 COMMENT '文件类型',
                              `Idx` int(11) NULL DEFAULT 0 COMMENT 'Idx',
                              `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织编号',
                              `Rec` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                              `RecName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人名称',
                              `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录时间',
                              `IsDel` int(11) NULL DEFAULT 0 COMMENT 'IsDel',
                              PRIMARY KEY (`No`) USING BTREE,
                              INDEX `OA_KMTree_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of oa_kmtree
-- ----------------------------

-- ----------------------------
-- Table structure for oa_knowledge
-- ----------------------------
DROP TABLE IF EXISTS `oa_knowledge`;
CREATE TABLE `oa_knowledge`  (
                                 `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                 `Name` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                 `ImgUrl` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '路径',
                                 `Title` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '标题',
                                 `Docs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '描述',
                                 `KnowledgeSta` int(11) NULL DEFAULT 0 COMMENT '状态',
                                 `Emps` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '参与人',
                                 `Foucs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '关注的人(多个人用逗号分开)',
                                 `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织编号',
                                 `Rec` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                                 `RecName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人名称',
                                 `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录时间',
                                 PRIMARY KEY (`No`) USING BTREE,
                                 INDEX `OA_Knowledge_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of oa_knowledge
-- ----------------------------

-- ----------------------------
-- Table structure for oa_notepad
-- ----------------------------
DROP TABLE IF EXISTS `oa_notepad`;
CREATE TABLE `oa_notepad`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                               `Docs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '内容',
                               `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                               `Rec` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                               `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录时间',
                               `NianYue` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'NianYue',
                               `IsStar` int(11) NULL DEFAULT 0 COMMENT '是否标星',
                               PRIMARY KEY (`MyPK`) USING BTREE,
                               INDEX `OA_Notepad_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of oa_notepad
-- ----------------------------

-- ----------------------------
-- Table structure for oa_schedule
-- ----------------------------
DROP TABLE IF EXISTS `oa_schedule`;
CREATE TABLE `oa_schedule`  (
                                `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                                `DTStart` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '开始时间',
                                `DTEnd` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '结束时间',
                                `TimeStart` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'TimeStart',
                                `TimeEnd` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'TimeEnd',
                                `ChiXuTime` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '持续时间',
                                `DTAlert` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '提醒时间',
                                `Repeats` int(11) NULL DEFAULT 0 COMMENT '重复',
                                `Local` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '位置',
                                `MiaoShu` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '描述',
                                `NianYue` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '隶属年月',
                                `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                                `Rec` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                                `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录时间',
                                PRIMARY KEY (`MyPK`) USING BTREE,
                                INDEX `OA_Schedule_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of oa_schedule
-- ----------------------------

-- ----------------------------
-- Table structure for oa_task
-- ----------------------------
DROP TABLE IF EXISTS `oa_task`;
CREATE TABLE `oa_task`  (
                            `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                            `Title` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                            `Docs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '内容',
                            `ParentNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '父节点ID',
                            `IsSubTask` int(11) NULL DEFAULT 0 COMMENT '是否是子任务',
                            `TaskPRI` int(11) NULL DEFAULT 0 COMMENT '优先级',
                            `TaskSta` int(11) NULL DEFAULT 0 COMMENT '状态',
                            `DTFrom` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '日期从',
                            `DTTo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到',
                            `ManagerEmpNo` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '负责人',
                            `ManagerEmpName` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '负责人名称',
                            `RefEmpsNo` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '参与人编号',
                            `RefEmpsName` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '参与人名称',
                            `RefLabelNo` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标签标号',
                            `RefLabelName` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标签名称',
                            `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织编号',
                            `Rec` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                            `RecName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人名称',
                            `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录时间',
                            PRIMARY KEY (`MyPK`) USING BTREE,
                            INDEX `OA_Task_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of oa_task
-- ----------------------------

-- ----------------------------
-- Table structure for oa_workchecker
-- ----------------------------
DROP TABLE IF EXISTS `oa_workchecker`;
CREATE TABLE `oa_workchecker`  (
                                   `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                   `RefPK` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'RefPK',
                                   `Doc` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Doc',
                                   `Cent` int(11) NULL DEFAULT 0 COMMENT '评分',
                                   `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                                   `Rec` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                                   `RecName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                                   `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录时间',
                                   PRIMARY KEY (`MyPK`) USING BTREE,
                                   INDEX `OA_WorkChecker_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of oa_workchecker
-- ----------------------------

-- ----------------------------
-- Table structure for oa_workrec
-- ----------------------------
DROP TABLE IF EXISTS `oa_workrec`;
CREATE TABLE `oa_workrec`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `WorkRecModel` int(11) NULL DEFAULT 0 COMMENT '模式',
                               `Doc1` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '本日内容',
                               `Doc2` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '明日内容',
                               `Doc3` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '遇到的问题',
                               `HeiJiHour` float(11, 2) NULL DEFAULT 0.00 COMMENT '合计小时',
  `NumOfItem` int(11) NULL DEFAULT 0 COMMENT '项目数',
  `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织编号',
  `Rec` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
  `RecName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人名称',
  `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录时间',
  `RiQi` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '隶属日期',
  `NianYue` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '年月',
  `NianDu` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '年度',
  PRIMARY KEY (`MyPK`) USING BTREE,
  INDEX `OA_WorkRec_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of oa_workrec
-- ----------------------------

-- ----------------------------
-- Table structure for oa_workrecdtl
-- ----------------------------
DROP TABLE IF EXISTS `oa_workrecdtl`;
CREATE TABLE `oa_workrecdtl`  (
                                  `MyPK` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                  `RefPK` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'RefPK',
                                  `PrjName` varchar(90) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '项目名称',
                                  `Doc` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '内容',
                                  `Result` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '结果',
                                  `Hour` int(11) NULL DEFAULT 0 COMMENT '小时',
                                  `Minute` int(11) NULL DEFAULT 0 COMMENT '分钟',
                                  `HeiJiHour` float(11, 2) NULL DEFAULT 0.00 COMMENT '合计小时',
  `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织编号',
  `Rec` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
  `RecName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人名称',
  `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录时间',
  `RiQi` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '隶属日期',
  `NianYue` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '年月',
  `NianDu` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '年度',
  `WeekNum` int(11) NULL DEFAULT 0 COMMENT '周次',
  PRIMARY KEY (`MyPK`) USING BTREE,
  INDEX `OA_WorkRecDtl_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of oa_workrecdtl
-- ----------------------------

-- ----------------------------
-- Table structure for oa_workshare
-- ----------------------------
DROP TABLE IF EXISTS `oa_workshare`;
CREATE TABLE `oa_workshare`  (
                                 `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                 `EmpNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                                 `EmpName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人名称',
                                 `ShareToEmpNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人名称',
                                 `ShareToEmpName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人名称',
                                 `ShareState` int(11) NULL DEFAULT 0 COMMENT '状态0=关闭,1=分享',
                                 `OrgNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织编号',
                                 PRIMARY KEY (`MyPK`) USING BTREE,
                                 INDEX `OA_WorkShare_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of oa_workshare
-- ----------------------------

-- ----------------------------
-- Table structure for port_org
-- ----------------------------
DROP TABLE IF EXISTS `port_org`;
CREATE TABLE `port_org`  (
                             `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '账号OrgNo',
                             `CorpID` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'CorpID',
                             `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '简称',
                             `NameFull` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '全称',
                             `Adminer` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '管理员帐号',
                             `AdminerName` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '管理员',
                             `Addr` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '地址',
                             `GUID` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'GUID',
                             `DTReg` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '起始日期',
                             `DTEnd` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '停用日期',
                             `RegIP` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '注册的IP',
                             `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '注册日期',
                             `RegFrom` int(11) NULL DEFAULT 0 COMMENT '注册来源',
                             `WXUseSta` int(11) NULL DEFAULT 0 COMMENT '状态@0=未安装1=使用中@2=卸载.',
                             `UrlFrom` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '网站来源',
                             `DB` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DB',
                             `AgentName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '授权方企业名称，即企业简称',
                             `AgentId` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '授权方应用id',
                             `PermanentCode` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '企业微信永久授权码',
                             `AccessToken` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '授权方（企业）access_token',
                             `AccessTokenExpiresIn` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '授权方（企业）access_token失效时间',
                             `CorpUserMax` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '授权方企业用户规模',
                             `CorpAgentMax` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '授权方企业应用数上限',
                             `CorpFullName` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '授权方企业的主体名称',
                             `SubjectType` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '企业类型，1. 企业; 2. 政府以及事业单位; 3. 其他组织, 4.团队号',
                             `VerifiedEndTime` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '认证到期时间',
                             `CorpScale` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '企业规模。当企业未设置该属性时，值为空',
                             `CorpIndustry` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '企业所属行业。当企业未设置该属性时，值为空',
                             `CorpSubIndustry` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '企业所属子行业。当企业未设置该属性时，值为空',
                             `Location` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '企业所在地信息, 为空时表示未知',
                             `OrgSta` int(11) NULL DEFAULT 1 COMMENT '组织状态',
                             `FlowNums` int(11) NULL DEFAULT 0 COMMENT '流程模板数',
                             `FrmNums` int(11) NULL DEFAULT 0 COMMENT '表单模板数',
                             `Users` int(11) NULL DEFAULT 0 COMMENT '用户数',
                             `Depts` int(11) NULL DEFAULT 0 COMMENT '部门数',
                             `GWFS` int(11) NULL DEFAULT 0 COMMENT '运行中流程',
                             `GWFSOver` int(11) NULL DEFAULT 0 COMMENT '完成流程',
                             `ParentNo` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'ParentNo',
                             `ParentName` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'ParentName',
                             `PrivateKey` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'PrivateKey',
                             `SSOUrl` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                             `JieMi` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'None' COMMENT '解密方式',
                             `JieMiT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'None' COMMENT '解密方式',
                             `KeyOfJieMi` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '盐值',
                             `Idx` int(11) NULL DEFAULT 0 COMMENT '排序',
                             PRIMARY KEY (`No`) USING BTREE,
                             INDEX `Port_Org_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of port_org
-- ----------------------------

-- ----------------------------
-- Table structure for port_orgadminer
-- ----------------------------
DROP TABLE IF EXISTS `port_orgadminer`;
CREATE TABLE `port_orgadminer`  (
                                    `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                    `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织',
                                    `FK_Emp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '管理员账号',
                                    `EmpName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '管理员名称',
                                    `FlowSorts` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '管理的流程目录',
                                    `FrmTrees` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '管理的表单目录',
                                    PRIMARY KEY (`MyPK`) USING BTREE,
                                    INDEX `Port_OrgAdminer_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of port_orgadminer
-- ----------------------------

-- ----------------------------
-- Table structure for port_orgadminerflowsort
-- ----------------------------
DROP TABLE IF EXISTS `port_orgadminerflowsort`;
CREATE TABLE `port_orgadminerflowsort`  (
                                            `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                            `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织',
                                            `FK_Emp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '管理员',
                                            `RefOrgAdminer` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织管理员',
                                            `FlowSortNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程目录',
                                            PRIMARY KEY (`MyPK`) USING BTREE,
                                            INDEX `Port_OrgAdminerFlowSort_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of port_orgadminerflowsort
-- ----------------------------

-- ----------------------------
-- Table structure for port_orgadminerfrmtree
-- ----------------------------
DROP TABLE IF EXISTS `port_orgadminerfrmtree`;
CREATE TABLE `port_orgadminerfrmtree`  (
                                           `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                           `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织',
                                           `FK_Emp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '管理员',
                                           `RefOrgAdminer` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织管理员',
                                           `FrmTreeNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单目录',
                                           PRIMARY KEY (`MyPK`) USING BTREE,
                                           INDEX `Port_OrgAdminerFrmTree_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of port_orgadminerfrmtree
-- ----------------------------

-- ----------------------------
-- Table structure for port_stationtype
-- ----------------------------
DROP TABLE IF EXISTS `port_stationtype`;
CREATE TABLE `port_stationtype`  (
                                     `No` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                     `Name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                     `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序',
                                     PRIMARY KEY (`No`) USING BTREE,
                                     INDEX `Port_StationType_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of port_stationtype
-- ----------------------------
INSERT INTO `port_stationtype` VALUES ('1', '高层', 0);
INSERT INTO `port_stationtype` VALUES ('2', '中层', 0);
INSERT INTO `port_stationtype` VALUES ('3', '基层', 0);

-- ----------------------------
-- Table structure for port_team
-- ----------------------------
DROP TABLE IF EXISTS `port_team`;
CREATE TABLE `port_team`  (
                              `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                              `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                              `TeamTypeNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型',
                              `ParentNo` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'ParentNo',
                              `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序',
                              PRIMARY KEY (`No`) USING BTREE,
                              INDEX `Port_Team_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of port_team
-- ----------------------------
INSERT INTO `port_team` VALUES ('001', '用户组', '76e6ad61fa284a7a86edfda247fa053c', '0', 0);

-- ----------------------------
-- Table structure for port_teamemp
-- ----------------------------
DROP TABLE IF EXISTS `port_teamemp`;
CREATE TABLE `port_teamemp`  (
                                 `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                 `TeamNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '用户组',
                                 `EmpNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '人员',
                                 `TeamName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组名称',
                                 `StationNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '角色名称',
                                 `StationNoT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '角色名称T',
                                 PRIMARY KEY (`MyPK`) USING BTREE,
                                 INDEX `Port_TeamEmp_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of port_teamemp
-- ----------------------------

-- ----------------------------
-- Table structure for port_teamtype
-- ----------------------------
DROP TABLE IF EXISTS `port_teamtype`;
CREATE TABLE `port_teamtype`  (
                                  `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                  `Name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                  `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序',
                                  PRIMARY KEY (`No`) USING BTREE,
                                  INDEX `Port_TeamType_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of port_teamtype
-- ----------------------------
INSERT INTO `port_teamtype` VALUES ('76e6ad61fa284a7a86edfda247fa053c', '类型1', 0);

-- ----------------------------
-- Table structure for port_token
-- ----------------------------
DROP TABLE IF EXISTS `port_token`;
CREATE TABLE `port_token`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `EmpNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '人员编号',
                               `EmpName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '人员名称',
                               `DeptNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门编号',
                               `DeptName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门名称',
                               `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织编号',
                               `OrgName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织名称',
                               `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录日期',
                               `SheBei` int(11) NULL DEFAULT 0 COMMENT '0=PC,1=移动',
                               PRIMARY KEY (`MyPK`) USING BTREE,
                               INDEX `Port_Token_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of port_token
-- ----------------------------

-- ----------------------------
-- Table structure for port_user
-- ----------------------------
DROP TABLE IF EXISTS `port_user`;
CREATE TABLE `port_user`  (
                              `No` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '手机号/ID',
                              `Name` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '姓名',
                              `Pass` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '密码',
                              `FK_Dept` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门',
                              `Token` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Token',
                              `Tel` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '电话',
                              `Email` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '邮箱',
                              `PinYin` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '拼音',
                              `OrgNo` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                              `OrgName` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgName',
                              `unionid` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'unionid',
                              `OpenID` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '小程序的OpenID',
                              `OpenID2` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '公众号的OpenID',
                              `RefreshToken` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '公众号的RefreshToken(用于过期时刷新微信服务号的access_token)',
                              `Idx` int(11) NULL DEFAULT 0 COMMENT '序号',
                              PRIMARY KEY (`No`) USING BTREE,
                              INDEX `Port_User_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of port_user
-- ----------------------------

-- ----------------------------
-- Table structure for pub_ny
-- ----------------------------
DROP TABLE IF EXISTS `pub_ny`;
CREATE TABLE `pub_ny`  (
                           `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                           `Name` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL,
                           PRIMARY KEY (`No`) USING BTREE,
                           INDEX `Pub_NY_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of pub_ny
-- ----------------------------

-- ----------------------------
-- Table structure for sys_config
-- ----------------------------
DROP TABLE IF EXISTS `sys_config`;
CREATE TABLE `sys_config`  (
                               `config_id` int(5) NOT NULL AUTO_INCREMENT COMMENT '参数主键',
                               `config_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '参数名称',
                               `config_key` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '参数键名',
                               `config_value` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '参数键值',
                               `config_type` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'N' COMMENT '系统内置（Y是 N否）',
                               `create_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '创建者',
                               `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
                               `update_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '更新者',
                               `update_time` datetime NULL DEFAULT NULL COMMENT '更新时间',
                               `remark` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                               PRIMARY KEY (`config_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 7 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '参数配置表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_config
-- ----------------------------
INSERT INTO `sys_config` VALUES (1, '主框架页-默认皮肤样式名称', 'sys.index.skinName', 'skin-blue', 'Y', 'admin', '2025-04-18 10:20:50', '', NULL, '蓝色 skin-blue、绿色 skin-green、紫色 skin-purple、红色 skin-red、黄色 skin-yellow');
INSERT INTO `sys_config` VALUES (2, '用户管理-账号初始密码', 'sys.user.initPassword', '123456', 'Y', 'admin', '2025-04-18 10:20:50', '', NULL, '初始化密码 123456');
INSERT INTO `sys_config` VALUES (3, '主框架页-侧边栏主题', 'sys.index.sideTheme', 'theme-dark', 'Y', 'admin', '2025-04-18 10:20:50', '', NULL, '深色主题theme-dark，浅色主题theme-light');
INSERT INTO `sys_config` VALUES (4, '账号自助-验证码开关', 'sys.account.captchaEnabled', 'true', 'Y', 'admin', '2025-04-18 10:20:50', '', NULL, '是否开启验证码功能（true开启，false关闭）');
INSERT INTO `sys_config` VALUES (5, '账号自助-是否开启用户注册功能', 'sys.account.registerUser', 'false', 'Y', 'admin', '2025-04-18 10:20:50', '', NULL, '是否开启注册用户功能（true开启，false关闭）');
INSERT INTO `sys_config` VALUES (6, '用户登录-黑名单列表', 'sys.login.blackIPList', '', 'Y', 'admin', '2025-04-18 10:20:50', '', NULL, '设置登录IP黑名单限制，多个匹配项以;分隔，支持匹配（*通配、网段）');

-- ----------------------------
-- Table structure for sys_databank
-- ----------------------------
DROP TABLE IF EXISTS `sys_databank`;
CREATE TABLE `sys_databank`  (
                                 `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                 `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '方法名',
                                 `Docs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '内容',
                                 `MD5` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '加密值',
                                 PRIMARY KEY (`No`) USING BTREE,
                                 INDEX `Sys_DataBank_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_databank
-- ----------------------------

-- ----------------------------
-- Table structure for sys_dept
-- ----------------------------
DROP TABLE IF EXISTS `sys_dept`;
CREATE TABLE `sys_dept`  (
                             `dept_id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '部门id',
                             `parent_id` bigint(20) NULL DEFAULT 0 COMMENT '父部门id',
                             `ancestors` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '祖级列表',
                             `dept_name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '部门名称',
                             `order_num` int(4) NULL DEFAULT 0 COMMENT '显示顺序',
                             `leader` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '负责人',
                             `phone` varchar(11) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '联系电话',
                             `email` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '邮箱',
                             `status` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '部门状态（0正常 1停用）',
                             `specer` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '分管领导账号',
                             `del_flag` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '删除标志（0代表存在 2代表删除）',
                             `create_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '创建者',
                             `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
                             `update_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '更新者',
                             `update_time` datetime NULL DEFAULT NULL COMMENT '更新时间',
                             PRIMARY KEY (`dept_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1100 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '部门表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_dept
-- ----------------------------
INSERT INTO `sys_dept` VALUES (100, 0, '0', '集团总部', 0, 'admin', '15888888888', 'ry@qq.com', '0', NULL, '0', 'admin', '2022-01-03 19:49:11', '', NULL);
INSERT INTO `sys_dept` VALUES (1001, 100, '0,100', '集团市场部', 1, 'admin', '15888888888', 'ry@qq.com', '0', NULL, '0', 'admin', '2022-01-03 19:49:11', 'admin', '2023-03-07 14:39:43');
INSERT INTO `sys_dept` VALUES (1002, 100, '0,100', '集团研发部', 2, 'admin', '15888888888', 'ry@qq.com', '0', NULL, '0', 'admin', '2022-01-03 19:49:11', 'admin', '2023-03-07 14:40:01');
INSERT INTO `sys_dept` VALUES (1003, 100, '0,100,101', '集团服务部', 1, 'admin', '15888888888', 'ry@qq.com', '0', NULL, '0', 'admin', '2022-01-03 19:49:11', 'admin', '2023-03-07 14:43:08');
INSERT INTO `sys_dept` VALUES (1004, 100, '0,100,101', '集团财务部', 2, 'zhanghaicheng', '15888888888', 'ry@qq.com', '0', NULL, '0', 'admin', '2022-01-03 19:49:11', 'admin', '2023-04-04 14:06:01');
INSERT INTO `sys_dept` VALUES (1005, 100, '0,100,101', '集团人力资源部', 3, 'admin', '15888888888', 'ry@qq.com', '0', NULL, '0', 'admin', '2022-01-03 19:49:11', 'admin', '2023-03-07 14:44:07');
INSERT INTO `sys_dept` VALUES (1060, 100, '0,100,101', '南方分公司', 4, 'admin', '15888888888', 'ry@qq.com', '0', NULL, '0', 'admin', '2022-01-03 19:49:11', 'admin', '2023-03-07 14:44:24');
INSERT INTO `sys_dept` VALUES (1061, 1060, '0,100,101', '市场部', 5, 'admin', '15888888888', 'ry@qq.com', '0', NULL, '0', 'admin', '2022-01-03 19:49:11', 'admin', '2023-03-07 14:44:44');
INSERT INTO `sys_dept` VALUES (1062, 1060, '0,100,102', '财务部', 1, 'admin', '15888888888', 'ry@qq.com', '0', NULL, '0', 'admin', '2022-01-03 19:49:11', '', NULL);
INSERT INTO `sys_dept` VALUES (1063, 1060, '0,100,102', '销售部', 2, 'admin', '15888888888', 'ry@qq.com', '0', NULL, '0', 'admin', '2022-01-03 19:49:11', '', NULL);
INSERT INTO `sys_dept` VALUES (1070, 100, '0,100', '北方分公司', 3, '', '', '', '0', NULL, '0', 'admin', '2023-03-07 14:45:08', 'admin', '2023-03-07 14:45:21');
INSERT INTO `sys_dept` VALUES (1071, 1070, '0,100', '市场部', 3, '', '', '', '0', NULL, '0', 'admin', '2023-03-07 14:45:08', 'admin', '2023-03-07 14:45:21');
INSERT INTO `sys_dept` VALUES (1072, 1070, '0,100', '财务部', 3, '', '', '', '0', NULL, '0', 'admin', '2023-03-07 14:45:08', 'admin', '2023-03-07 14:45:21');
INSERT INTO `sys_dept` VALUES (1073, 1070, '0,100', '销售部', 3, '', '', '', '0', NULL, '0', 'admin', '2023-03-07 14:45:08', 'admin', '2023-03-07 14:45:21');
INSERT INTO `sys_dept` VALUES (1099, 100, '0,100', '外来单位', 3, '', '', '', '0', NULL, '0', 'admin', '2023-03-07 14:45:08', 'admin', '2023-03-07 14:45:21');

-- ----------------------------
-- Table structure for sys_dict_data
-- ----------------------------
DROP TABLE IF EXISTS `sys_dict_data`;
CREATE TABLE `sys_dict_data`  (
                                  `dict_code` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '字典编码',
                                  `dict_sort` int(4) NULL DEFAULT 0 COMMENT '字典排序',
                                  `dict_label` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '字典标签',
                                  `dict_value` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '字典键值',
                                  `dict_type` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '字典类型',
                                  `css_class` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '样式属性（其他样式扩展）',
                                  `list_class` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表格回显样式',
                                  `is_default` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'N' COMMENT '是否默认（Y是 N否）',
                                  `status` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '状态（0正常 1停用）',
                                  `create_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '创建者',
                                  `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
                                  `update_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '更新者',
                                  `update_time` datetime NULL DEFAULT NULL COMMENT '更新时间',
                                  `remark` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                                  PRIMARY KEY (`dict_code`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 30 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '字典数据表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_dict_data
-- ----------------------------
INSERT INTO `sys_dict_data` VALUES (1, 1, '男', '0', 'sys_user_sex', '', '', 'Y', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '性别男');
INSERT INTO `sys_dict_data` VALUES (2, 2, '女', '1', 'sys_user_sex', '', '', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '性别女');
INSERT INTO `sys_dict_data` VALUES (3, 3, '未知', '2', 'sys_user_sex', '', '', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '性别未知');
INSERT INTO `sys_dict_data` VALUES (4, 1, '显示', '0', 'sys_show_hide', '', 'primary', 'Y', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '显示菜单');
INSERT INTO `sys_dict_data` VALUES (5, 2, '隐藏', '1', 'sys_show_hide', '', 'danger', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '隐藏菜单');
INSERT INTO `sys_dict_data` VALUES (6, 1, '正常', '0', 'sys_normal_disable', '', 'primary', 'Y', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '正常状态');
INSERT INTO `sys_dict_data` VALUES (7, 2, '停用', '1', 'sys_normal_disable', '', 'danger', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '停用状态');
INSERT INTO `sys_dict_data` VALUES (8, 1, '正常', '0', 'sys_job_status', '', 'primary', 'Y', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '正常状态');
INSERT INTO `sys_dict_data` VALUES (9, 2, '暂停', '1', 'sys_job_status', '', 'danger', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '停用状态');
INSERT INTO `sys_dict_data` VALUES (10, 1, '默认', 'DEFAULT', 'sys_job_group', '', '', 'Y', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '默认分组');
INSERT INTO `sys_dict_data` VALUES (11, 2, '系统', 'SYSTEM', 'sys_job_group', '', '', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '系统分组');
INSERT INTO `sys_dict_data` VALUES (12, 1, '是', 'Y', 'sys_yes_no', '', 'primary', 'Y', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '系统默认是');
INSERT INTO `sys_dict_data` VALUES (13, 2, '否', 'N', 'sys_yes_no', '', 'danger', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '系统默认否');
INSERT INTO `sys_dict_data` VALUES (14, 1, '通知', '1', 'sys_notice_type', '', 'warning', 'Y', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '通知');
INSERT INTO `sys_dict_data` VALUES (15, 2, '公告', '2', 'sys_notice_type', '', 'success', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '公告');
INSERT INTO `sys_dict_data` VALUES (16, 1, '正常', '0', 'sys_notice_status', '', 'primary', 'Y', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '正常状态');
INSERT INTO `sys_dict_data` VALUES (17, 2, '关闭', '1', 'sys_notice_status', '', 'danger', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '关闭状态');
INSERT INTO `sys_dict_data` VALUES (18, 99, '其他', '0', 'sys_oper_type', '', 'info', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '其他操作');
INSERT INTO `sys_dict_data` VALUES (19, 1, '新增', '1', 'sys_oper_type', '', 'info', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '新增操作');
INSERT INTO `sys_dict_data` VALUES (20, 2, '修改', '2', 'sys_oper_type', '', 'info', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '修改操作');
INSERT INTO `sys_dict_data` VALUES (21, 3, '删除', '3', 'sys_oper_type', '', 'danger', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '删除操作');
INSERT INTO `sys_dict_data` VALUES (22, 4, '授权', '4', 'sys_oper_type', '', 'primary', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '授权操作');
INSERT INTO `sys_dict_data` VALUES (23, 5, '导出', '5', 'sys_oper_type', '', 'warning', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '导出操作');
INSERT INTO `sys_dict_data` VALUES (24, 6, '导入', '6', 'sys_oper_type', '', 'warning', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '导入操作');
INSERT INTO `sys_dict_data` VALUES (25, 7, '强退', '7', 'sys_oper_type', '', 'danger', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '强退操作');
INSERT INTO `sys_dict_data` VALUES (26, 8, '生成代码', '8', 'sys_oper_type', '', 'warning', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '生成操作');
INSERT INTO `sys_dict_data` VALUES (27, 9, '清空数据', '9', 'sys_oper_type', '', 'danger', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '清空操作');
INSERT INTO `sys_dict_data` VALUES (28, 1, '成功', '0', 'sys_common_status', '', 'primary', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '正常状态');
INSERT INTO `sys_dict_data` VALUES (29, 2, '失败', '1', 'sys_common_status', '', 'danger', 'N', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '停用状态');

-- ----------------------------
-- Table structure for sys_dict_type
-- ----------------------------
DROP TABLE IF EXISTS `sys_dict_type`;
CREATE TABLE `sys_dict_type`  (
                                  `dict_id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '字典主键',
                                  `dict_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '字典名称',
                                  `dict_type` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '字典类型',
                                  `status` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '状态（0正常 1停用）',
                                  `create_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '创建者',
                                  `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
                                  `update_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '更新者',
                                  `update_time` datetime NULL DEFAULT NULL COMMENT '更新时间',
                                  `remark` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                                  PRIMARY KEY (`dict_id`) USING BTREE,
                                  UNIQUE INDEX `dict_type`(`dict_type`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 11 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '字典类型表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_dict_type
-- ----------------------------
INSERT INTO `sys_dict_type` VALUES (1, '用户性别', 'sys_user_sex', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '用户性别列表');
INSERT INTO `sys_dict_type` VALUES (2, '菜单状态', 'sys_show_hide', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '菜单状态列表');
INSERT INTO `sys_dict_type` VALUES (3, '系统开关', 'sys_normal_disable', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '系统开关列表');
INSERT INTO `sys_dict_type` VALUES (4, '任务状态', 'sys_job_status', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '任务状态列表');
INSERT INTO `sys_dict_type` VALUES (5, '任务分组', 'sys_job_group', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '任务分组列表');
INSERT INTO `sys_dict_type` VALUES (6, '系统是否', 'sys_yes_no', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '系统是否列表');
INSERT INTO `sys_dict_type` VALUES (7, '通知类型', 'sys_notice_type', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '通知类型列表');
INSERT INTO `sys_dict_type` VALUES (8, '通知状态', 'sys_notice_status', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '通知状态列表');
INSERT INTO `sys_dict_type` VALUES (9, '操作类型', 'sys_oper_type', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '操作类型列表');
INSERT INTO `sys_dict_type` VALUES (10, '系统状态', 'sys_common_status', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '登录状态列表');

-- ----------------------------
-- Table structure for sys_docfile
-- ----------------------------
DROP TABLE IF EXISTS `sys_docfile`;
CREATE TABLE `sys_docfile`  (
                                `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                `FileName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                `FileSize` int(11) NULL DEFAULT 0 COMMENT '大小',
                                `FileType` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '文件类型',
                                `D1` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'D1',
                                `D2` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'D2',
                                `D3` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'D3',
                                PRIMARY KEY (`MyPK`) USING BTREE,
                                INDEX `Sys_DocFile_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_docfile
-- ----------------------------

-- ----------------------------
-- Table structure for sys_encfg
-- ----------------------------
DROP TABLE IF EXISTS `sys_encfg`;
CREATE TABLE `sys_encfg`  (
                              `No` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '实体名称',
                              `UIRowStyleGlo` int(11) NULL DEFAULT 0 COMMENT '表格数据行风格(应用全局)',
                              `IsEnableDouclickGlo` int(11) NULL DEFAULT 1 COMMENT '是否启动双击打开(应用全局)?',
                              `IsEnableFocusField` int(11) NULL DEFAULT 0 COMMENT '是否启用焦点字段?',
                              `FocusField` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '焦点字段',
                              `IsEnableRefFunc` int(11) NULL DEFAULT 0 COMMENT '是否启用相关功能列?',
                              `IsEnableOpenICON` int(11) NULL DEFAULT 0 COMMENT '是否启用打开图标?',
                              `PosRefFuncMobile` int(11) NULL DEFAULT 0 COMMENT '(移动端)相关功能显示位置',
                              `IsJM` int(11) NULL DEFAULT 0 COMMENT '是否是加密存储?',
                              `IsSelectMore` int(11) NULL DEFAULT 0 COMMENT '是否下拉查询条件多选?',
                              `MoveToShowWay` int(11) NULL DEFAULT 0 COMMENT '移动到显示方式',
                              `TableCol` int(11) NULL DEFAULT 0 COMMENT '实体表单显示列数',
                              `IsShowIcon` int(11) NULL DEFAULT 0 COMMENT '是否显示项目图标',
                              `KeyLabel` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '关键字Label',
                              `KeyPlaceholder` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '关键字提示',
                              `PageSize` int(11) NULL DEFAULT 10 COMMENT '页面显示的条数',
                              `FontSize` int(11) NULL DEFAULT 14 COMMENT '页面字体大小',
                              `EditerType` int(11) NULL DEFAULT 0 COMMENT '大块文本编辑器',
                              `IsCond` int(11) NULL DEFAULT 0 COMMENT '退出后是否清空查询条件?',
                              `OrderBy` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '查询排序字段',
                              `IsDeSc` int(11) NULL DEFAULT 1 COMMENT '是否降序排序?',
                              `FJSavePath` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '附加保存路径',
                              `FJWebPath` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '附件Web路径',
                              `Datan` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '字段数据分析方式',
                              `UI` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'UI设置',
                              `ColorSet` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '颜色设置',
                              `FieldSet` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '字段求和/平均设置',
                              `ForamtFunc` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '字段格式化函数',
                              `Drill` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据钻取',
                              `MobileFieldShowModel` int(11) NULL DEFAULT 0 COMMENT '移动端列表字段显示方式',
                              `MobileShowContent` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '移动端列表字段设置',
                              `BtnsShowLeft` int(11) NULL DEFAULT 0 COMMENT '按钮显示到左边?',
                              `IsImp` int(11) NULL DEFAULT 1 COMMENT '是否显示导入?',
                              `ImpIdGenerateMode` int(11) NULL DEFAULT 0 COMMENT '导入数据ID生成规则',
                              `ImpFuncUrl` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '导入功能Url',
                              `IsExp` int(11) NULL DEFAULT 0 COMMENT '是否显示导出',
                              `IsGroup` int(11) NULL DEFAULT 1 COMMENT '是否显示分析按钮（在查询工具栏里）?',
                              `IsEnableLazyload` int(11) NULL DEFAULT 1 COMMENT '是否启用懒加载？（对树结构实体有效）?',
                              `BtnLab1` varchar(70) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '集合:自定义按钮标签1',
                              `BtnJS1` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '集合:Url/Javasccript',
                              `BtnLab2` varchar(70) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '集合:自定义按钮标签2',
                              `BtnJS2` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '集合:Url/Javasccript',
                              `BtnLab3` varchar(70) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '集合:自定义按钮标签3',
                              `BtnJS3` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '集合:Url/Javasccript',
                              `EnBtnLab1` varchar(70) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '实体:自定义按钮标签1',
                              `EnBtnJS1` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '实体:Url/Javasccript',
                              `EnBtnLab2` varchar(70) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '实体:自定义按钮标签2',
                              `EnBtnJS2` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '实体:Url/Javasccript',
                              `SearchUrlOpenType` int(11) NULL DEFAULT 0 COMMENT '双击/单击行打开内容',
                              `IsRefreshParentPage` int(11) NULL DEFAULT 1 COMMENT '关闭后是否刷新本页面',
                              `UrlExt` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '要打开的Url(PC)',
                              `MobileUrlExt` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '要打开的Url(移动端)',
                              `DoubleOrClickModel` int(11) NULL DEFAULT 0 COMMENT '双击/单击行弹窗模式',
                              `OpenModel` int(11) NULL DEFAULT 0 COMMENT '打开方式',
                              `OpenModelFunc` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '弹窗方法',
                              `WinCardW` int(11) NULL DEFAULT 0 COMMENT '宽度',
                              `WinCardH` int(11) NULL DEFAULT 2 COMMENT '高度',
                              `AtPara` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'AtPara',
                              `PanelIconSize` int(11) NULL DEFAULT 1 COMMENT 'ICON大小',
                              `EnableMobileSelect` int(11) NULL DEFAULT 1 COMMENT '是否启用移动端选择?',
                              `IconEnumAttr` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '枚举Icon图标字段',
                              `IsEnableEnumColor` int(11) NULL DEFAULT 0 COMMENT '是否启用枚举颜色?',
                              `EnumColorField` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '枚举颜色字段',
                              `FieldGroupDisplayMode` int(11) NULL DEFAULT 1 COMMENT '字段分组显示模式',
                              `ShowNumIdx` int(11) NULL DEFAULT 0 COMMENT '是否显示数字索引',
                              `EnablePrint` int(11) NULL DEFAULT 0 COMMENT '启用打印?（前端实现）',
                              `IsRpt` int(11) NULL DEFAULT 1 COMMENT '是否显示报表按钮(在查询工具栏里)?',
                              `IsBigScreen` int(11) NULL DEFAULT 0 COMMENT '是否显示大屏按钮(在查询工具栏里)?',
                              `ShowColModel` int(11) NULL DEFAULT 0 COMMENT '显示列',
                              `ShowCols` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '显示列s',
                              `HideAttrModel` int(11) NULL DEFAULT 0 COMMENT '字段隐藏规则',
                              `HideAttrs` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '字段隐藏s',
                              `HideMethodModel` int(11) NULL DEFAULT 0 COMMENT '方法隐藏规则',
                              `HideMethods` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '方法隐藏s',
                              `MHideAttrModel` int(11) NULL DEFAULT 0 COMMENT '字段隐藏规则',
                              `MHideAttrs` varchar(900) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '字段隐藏s',
                              `MHideMethodModel` int(11) NULL DEFAULT 0 COMMENT '方法隐藏规则',
                              `MHideMethods` varchar(900) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '方法隐藏s',
                              PRIMARY KEY (`No`) USING BTREE,
                              INDEX `Sys_EnCfg_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_encfg
-- ----------------------------
INSERT INTO `sys_encfg` VALUES ('TS.WF.FD.FlowJiJian', 0, 1, 0, '', 0, 0, 0, 0, 0, 0, 0, 0, '', '', 20, 14, 0, 0, '', 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 0, NULL, 0, 1, 0, '', 0, 1, 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 0, 1, '', '', 0, 6, '', 0, 2, NULL, 1, 1, '', 0, '', 1, 0, 0, 1, 0, 0, '', 0, '', 0, '', 0, '', 0, '');
INSERT INTO `sys_encfg` VALUES ('TS.WorkOpt.Send', 0, 1, 0, '', 0, 0, 0, 0, 0, 0, 0, 0, '', '', 20, 14, 0, 0, '', 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 0, NULL, 0, 1, 0, '', 0, 1, 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 0, 1, '', '', 0, 6, '', 0, 2, NULL, 1, 1, '', 0, '', 1, 0, 0, 1, 0, 0, '', 0, '', 0, '', 0, '', 0, '');

-- ----------------------------
-- Table structure for sys_enum
-- ----------------------------
DROP TABLE IF EXISTS `sys_enum`;
CREATE TABLE `sys_enum`  (
                             `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                             `Lab` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标签',
                             `EnumKey` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                             `IntKey` int(11) NULL DEFAULT 0 COMMENT 'Val',
                             `Lang` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '语言',
                             `OrgNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                             `StrKey` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'StrKey',
                             `RefPK` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'RefPK',
                             `ValColor` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '颜色',
                             `NameFT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '繁体',
                             `NameEN` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '英文',
                             `NameJA` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '日文',
                             `NameVI` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '越南',
                             PRIMARY KEY (`MyPK`) USING BTREE,
                             INDEX `Sys_Enum_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_enum
-- ----------------------------
INSERT INTO `sys_enum` VALUES ('AlertType_CH_0', '短信', 'AlertType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AlertType_CH_1', '邮件', 'AlertType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AlertType_CH_2', '邮件与短信', 'AlertType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AlertType_CH_3', '系统(内部)消息', 'AlertType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AlertWay_CH_0', '不接收', 'AlertWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AlertWay_CH_1', '短信', 'AlertWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AlertWay_CH_2', '邮件', 'AlertWay', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AlertWay_CH_3', '内部消息', 'AlertWay', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AlertWay_CH_4', 'QQ消息', 'AlertWay', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AlertWay_CH_5', 'RTX消息', 'AlertWay', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AlertWay_CH_6', 'MSN消息', 'AlertWay', 6, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AllSubFlowOverRole_CH_0', '不处理', 'AllSubFlowOverRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AllSubFlowOverRole_CH_1', '当前流程自动运行下一步', 'AllSubFlowOverRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AllSubFlowOverRole_CH_2', '结束当前流程', 'AllSubFlowOverRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ApiParaModel_CH_0', '常量', 'ApiParaModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ApiParaModel_CH_1', '业务单元', 'ApiParaModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ApiParaStore_CH_0', '存储到Cookies(比如:token)', 'ApiParaStore', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ApiParaStore_CH_1', '(不存储)即时计算', 'ApiParaStore', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AppType_CH_0', '外部Url连接', 'AppType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AppType_CH_1', '本地可执行文件', 'AppType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthCtrlWay_CH_0', 'PK-主键', 'AthCtrlWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthCtrlWay_CH_1', 'FID-干流程ID', 'AthCtrlWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthCtrlWay_CH_2', 'PWorkID-父流程ID', 'AthCtrlWay', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthCtrlWay_CH_3', '仅能查看自己上传的附件', 'AthCtrlWay', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthCtrlWay_CH_4', 'WorkID-按照WorkID计算(对流程节点表单有效)', 'AthCtrlWay', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthCtrlWay_CH_5', 'P2WorkID', 'AthCtrlWay', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthCtrlWay_CH_6', 'P3WorkID', 'AthCtrlWay', 6, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthEditModel_CH_0', '只读', 'AthEditModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthEditModel_CH_1', '可编辑全部区域', 'AthEditModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthEditModel_CH_2', '可编辑非数据标签区域', 'AthEditModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthEditType_CH_0', 'Office插件', 'AthEditType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthEditType_CH_1', 'WPS插件', 'AthEditType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthSaveWay_CH_0', '保存到web服务器', 'AthSaveWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthSaveWay_CH_1', '保存到数据库', 'AthSaveWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthSaveWay_CH_2', 'ftp服务器', 'AthSaveWay', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthSaveWay_CH_3', '保存到对象存储OSS', 'AthSaveWay', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthSingleRole_CH_0', '不使用模板', 'AthSingleRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthSingleRole_CH_1', '使用上传模板', 'AthSingleRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthSingleRole_CH_2', '使用上传模板自动加载数据标签', 'AthSingleRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthUploadWay_CH_0', '继承模式', 'AthUploadWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AthUploadWay_CH_1', '协作模式', 'AthUploadWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AuthorWay_CH_0', '不授权', 'AuthorWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AuthorWay_CH_1', '全部流程授权', 'AuthorWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AuthorWay_CH_2', '指定流程授权', 'AuthorWay', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AuthType_CH_0', '全部流程', 'AuthType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AuthType_CH_1', '指定流程', 'AuthType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('AuthType_CH_2', '指定流程+部门', 'AuthType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BackCopyRole_CH_0', '不反填', 'BackCopyRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BackCopyRole_CH_1', '字段自动匹配', 'BackCopyRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BackCopyRole_CH_2', '按照设置的格式', 'BackCopyRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BackCopyRole_CH_3', '混合模式', 'BackCopyRole', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BBSPRI_CH_0', '普通', 'BBSPRI', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BBSPRI_CH_1', '紧急', 'BBSPRI', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BBSPRI_CH_2', '火急', 'BBSPRI', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BBSSta_CH_0', '发布中', 'BBSSta', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BBSSta_CH_1', '禁用', 'BBSSta', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BillFrmType_CH_0', '经典表单', 'BillFrmType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BillFrmType_CH_1', '自由表单', 'BillFrmType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BillFrmType_CH_8', '开发者表单', 'BillFrmType', 8, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BillNoFormatTime_CH_0', '创建时', 'BillNoFormatTime', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BillNoFormatTime_CH_1', '提交时', 'BillNoFormatTime', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BillState_CH_0', '空白', 'BillState', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BillState_CH_1', '草稿', 'BillState', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BillState_CH_100', '归档', 'BillState', 100, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BillState_CH_2', '编辑中', 'BillState', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BillSta_CH_0', '运行中', 'BillSta', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BillSta_CH_1', '已完成', 'BillSta', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('BillSta_CH_2', '其他', 'BillSta', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CancelRole_CH_0', '上一步可以撤销', 'CancelRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CancelRole_CH_1', '不能撤销', 'CancelRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CancelRole_CH_2', '上一步与开始节点可以撤销', 'CancelRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CancelRole_CH_3', '指定的节点可以撤销', 'CancelRole', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCRoleExcType_CH_0', '按表单字段计算', 'CCRoleExcType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCRoleExcType_CH_1', '按人员计算', 'CCRoleExcType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCRoleExcType_CH_2', '按角色计算', 'CCRoleExcType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCRoleExcType_CH_3', '按部门计算', 'CCRoleExcType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCRoleExcType_CH_4', '按SQL计算', 'CCRoleExcType', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCRoleExcType_CH_5', '按接受人规则计算', 'CCRoleExcType', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCRole_CH_0', '不能抄送', 'CCRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCRole_CH_1', '手工抄送', 'CCRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCRole_CH_2', '自动抄送', 'CCRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCRole_CH_3', '手工与自动', 'CCRole', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCRole_CH_4', '按表单SysCCEmps字段计算', 'CCRole', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCRole_CH_5', '在发送前打开抄送窗口', 'CCRole', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCSta_CH_0', '未读', 'CCSta', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCSta_CH_1', '已读', 'CCSta', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCSta_CH_2', '已回复', 'CCSta', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CCSta_CH_3', '删除', 'CCSta', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CHAlertRole_CH_0', '不提示', 'CHAlertRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CHAlertRole_CH_1', '每天1次', 'CHAlertRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CHAlertRole_CH_2', '每天2次', 'CHAlertRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CHAlertWay_CH_0', '邮件', 'CHAlertWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CHAlertWay_CH_1', '短信', 'CHAlertWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CHAlertWay_CH_2', 'CCIM即时通讯', 'CHAlertWay', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ChartType_CH_0', '几何图形', 'ChartType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ChartType_CH_1', '肖像图片', 'ChartType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CHRole_CH_0', '禁用', 'CHRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CHRole_CH_1', '启用', 'CHRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CHRole_CH_2', '只读', 'CHRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CHRole_CH_3', '启用并可以调整流程应完成时间', 'CHRole', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CHSta_CH_0', '及时完成', 'CHSta', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CHSta_CH_1', '按期完成', 'CHSta', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CHSta_CH_2', '逾期完成', 'CHSta', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CHSta_CH_3', '超期完成', 'CHSta', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CodeStruct_CH_0', '编号名称类型', 'CodeStruct', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CodeStruct_CH_1', '树结构类型', 'CodeStruct', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ColSpanAttrDT_CH_1', '跨1个单元格', 'ColSpanAttrDT', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ColSpanAttrDT_CH_2', '跨2个单元格', 'ColSpanAttrDT', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ColSpanAttrDT_CH_3', '跨3个单元格', 'ColSpanAttrDT', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ColSpanAttrDT_CH_4', '跨4个单元格', 'ColSpanAttrDT', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ColSpanAttrDT_CH_5', '跨5个单元格', 'ColSpanAttrDT', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ColSpanAttrDT_CH_6', '跨6个单元格', 'ColSpanAttrDT', 6, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ColSpanAttrString_CH_1', '跨1个单元格', 'ColSpanAttrString', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ColSpanAttrString_CH_2', '跨2个单元格', 'ColSpanAttrString', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ColSpanAttrString_CH_3', '跨3个单元格', 'ColSpanAttrString', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ColSpanAttrString_CH_4', '跨4个单元格', 'ColSpanAttrString', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CondModel_CH_0', '由连接线条件控制', 'CondModel', 0, 'CH', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT INTO `sys_enum` VALUES ('CondModel_CH_1', '按照用户选择计算', 'CondModel', 1, 'CH', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT INTO `sys_enum` VALUES ('CondModel_CH_2', '发送按钮旁下拉框选择', 'CondModel', 2, 'CH', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT INTO `sys_enum` VALUES ('CtrlEnableType_CH_0', '禁用(隐藏)', 'CtrlEnableType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CtrlEnableType_CH_1', '启用', 'CtrlEnableType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CtrlEnableType_CH_2', '只读', 'CtrlEnableType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CtrlWay_CH_0', '单个', 'CtrlWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CtrlWay_CH_1', '多个', 'CtrlWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('CtrlWay_CH_2', '指定', 'CtrlWay', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DBListDBType_CH_0', '数据库查询SQL', 'DBListDBType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DBListDBType_CH_1', '执行Url返回Json', 'DBListDBType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DBListDBType_CH_2', '执行存储过程', 'DBListDBType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DBSrcType_CH_0', '当前表单数据', 'DBSrcType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DBSrcType_CH_1', '指定SQL数据源', 'DBSrcType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DefaultChart_CH_0', '饼图', 'DefaultChart', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DefaultChart_CH_1', '折线图', 'DefaultChart', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DefaultChart_CH_2', '柱状图', 'DefaultChart', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DefaultChart_CH_3', '显示环形图', 'DefaultChart', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DefValType_CH_0', '默认值为空', 'DefValType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DefValType_CH_1', '按照设置的默认值设置', 'DefValType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DelEnable_CH_0', '不能删除', 'DelEnable', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DelEnable_CH_1', '逻辑删除', 'DelEnable', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DelEnable_CH_2', '记录日志方式删除', 'DelEnable', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DelEnable_CH_3', '彻底删除', 'DelEnable', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DelEnable_CH_4', '让用户决定删除方式', 'DelEnable', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DeleteWay_CH_0', '不能删除', 'DeleteWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DeleteWay_CH_1', '删除所有', 'DeleteWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DeleteWay_CH_2', '只能删除自己上传的', 'DeleteWay', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DictSrcType_CH_0', '本地的类', 'DictSrcType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DictSrcType_CH_1', '创建表', 'DictSrcType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DictSrcType_CH_2', '表或视图', 'DictSrcType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DictSrcType_CH_3', 'SQL查询表', 'DictSrcType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DictSrcType_CH_4', 'WebServices', 'DictSrcType', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DictSrcType_CH_5', '微服务Handler外部数据源', 'DictSrcType', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DictSrcType_CH_6', 'JavaScript外部数据源', 'DictSrcType', 6, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DictSrcType_CH_7', '系统字典表', 'DictSrcType', 7, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DictSrcType_CH_8', 'WebApi接口', 'DictSrcType', 8, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DirType_CH_0', '目录', 'DirType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DirType_CH_1', '系统', 'DirType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DKSta_CH_0', '未提交123', 'DKSta', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DKSta_CH_1', '已提交', 'DKSta', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DKSta_CH_2', '已审核', 'DKSta', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DocType_CH_0', '正式公文', 'DocType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DocType_CH_1', '便函', 'DocType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DoubleOrClickModel_CH_0', '双击行弹窗', 'DoubleOrClickModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DoubleOrClickModel_CH_1', '单击行弹窗', 'DoubleOrClickModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('Draft_CH_0', '无(不设草稿)', 'Draft', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('Draft_CH_1', '保存到待办', 'Draft', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('Draft_CH_2', '保存到草稿箱', 'Draft', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DtlAddRecModel_CH_0', '按设置的数量初始化空白行', 'DtlAddRecModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DtlAddRecModel_CH_1', '用按钮增加空白行', 'DtlAddRecModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DtlOpenType_CH_0', '操作员', 'DtlOpenType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DtlOpenType_CH_1', 'WorkID-流程ID', 'DtlOpenType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DtlOpenType_CH_2', 'FID-干流程ID', 'DtlOpenType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DtlOpenType_CH_3', 'PWorkID-父流程WorkID', 'DtlOpenType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DtlSaveModel_CH_0', '自动存盘(失去焦点自动存盘)', 'DtlSaveModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DtlSaveModel_CH_1', '手动存盘(保存按钮触发存盘)', 'DtlSaveModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DtlVer_CH_0', '2017传统版', 'DtlVer', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DTSDataWay_CH_0', '不同步', 'DTSDataWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DTSDataWay_CH_1', '同步全部的相同字段的数据', 'DTSDataWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DTSDataWay_CH_2', '同步指定字段的数据', 'DTSDataWay', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DTSearchWay_CH_0', '不启用', 'DTSearchWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DTSearchWay_CH_1', '按日期', 'DTSearchWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DTSearchWay_CH_2', '按日期时间', 'DTSearchWay', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DTSWay_CH_0', '不考核', 'DTSWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DTSWay_CH_1', '按照时效考核', 'DTSWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('DTSWay_CH_2', '按照工作量考核', 'DTSWay', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EditerType_CH_0', '无编辑器', 'EditerType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EditerType_CH_1', 'Sina编辑器0', 'EditerType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EditerType_CH_2', 'FKEditer', 'EditerType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EditerType_CH_3', 'KindEditor', 'EditerType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EditerType_CH_4', '百度的UEditor', 'EditerType', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EditModel_CH_0', '表格模式', 'EditModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EditModel_CH_1', '经典表单', 'EditModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EditModel_CH_2', '开发者表单', 'EditModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EnsExpModel_CH_0', '不导出', 'EnsExpModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EnsExpModel_CH_1', '通用导出', 'EnsExpModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EnsExpModel_CH_2', '按照约定的Rtf模版导出(\\DataUser\\TempleteOfExp\\EnName.rtf)', 'EnsExpModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EnsExpModel_CH_3', '按照约定的excel模版导出(\\DataUser\\TempleteOfExp\\EnName.xlsx)', 'EnsExpModel', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EntityEditModel_CH_0', '表格', 'EntityEditModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EntityEditModel_CH_1', '行编辑', 'EntityEditModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EntityShowModel_CH_0', '表格', 'EntityShowModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EntityShowModel_CH_1', '树干模式', 'EntityShowModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EntityType_CH_0', '独立表单', 'EntityType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EntityType_CH_1', '单据', 'EntityType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EntityType_CH_100', '数据源实体', 'EntityType', 100, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EntityType_CH_2', 'Dict实体', 'EntityType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EntityType_CH_3', 'Tree实体', 'EntityType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EntityType_CH_5', 'EntityNoName实体', 'EntityType', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EnumType_CH_0', 'Int类型枚举', 'EnumType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EnumType_CH_1', 'String类型枚举', 'EnumType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EnumUIContralType_CH_1', '下拉框', 'EnumUIContralType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EnumUIContralType_CH_2', '复选框', 'EnumUIContralType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EnumUIContralType_CH_3', '单选按钮', 'EnumUIContralType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EventType_CH_0', '禁用', 'EventType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EventType_CH_1', '执行URL', 'EventType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('EventType_CH_2', '执行CCFromRef.js', 'EventType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ExcType_CH_0', '超链接', 'ExcType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ExcType_CH_1', '函数', 'ExcType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ExpType_CH_3', '按照SQL计算', 'ExpType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ExpType_CH_4', '按照参数计算', 'ExpType', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FieldGroupDisplayMode_CH_1', 'tab', 'FieldGroupDisplayMode', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FieldGroupDisplayMode_CH_2', 'group-bar', 'FieldGroupDisplayMode', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FileType_CH_0', '普通附件', 'FileType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FileType_CH_1', '图片文件', 'FileType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FJOpen_CH_0', '关闭附件', 'FJOpen', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FJOpen_CH_1', '操作员', 'FJOpen', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FJOpen_CH_2', '工作ID', 'FJOpen', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FJOpen_CH_3', '流程ID', 'FJOpen', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowBBSRole_CH_0', '禁用', 'FlowBBSRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowBBSRole_CH_1', '启用', 'FlowBBSRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowBBSRole_CH_2', '只读', 'FlowBBSRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowDevModel_CH_0', '专业模式', 'FlowDevModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowDevModel_CH_1', '极简模式', 'FlowDevModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowDevModel_CH_2', '累加模式', 'FlowDevModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowDevModel_CH_3', '绑定单表单', 'FlowDevModel', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowDevModel_CH_4', '绑定多表单', 'FlowDevModel', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowDevModel_CH_5', 'SDK表单', 'FlowDevModel', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowDevModel_CH_6', '嵌入式表单', 'FlowDevModel', 6, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowDevModel_CH_7', '物联网流程', 'FlowDevModel', 7, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowRunWay_CH_0', '手工启动', 'FlowRunWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowRunWay_CH_1', '指定人员按时启动', 'FlowRunWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowRunWay_CH_2', '数据集按时启动', 'FlowRunWay', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowRunWay_CH_3', '触发式启动', 'FlowRunWay', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowSingleState_CH_0', '未审核', 'FlowSingleState', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowSingleState_CH_100', '成功完成', 'FlowSingleState', 100, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowSingleState_CH_200', '中间完成', 'FlowSingleState', 200, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FlowSingleState_CH_3', '审核中', 'FlowSingleState', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FLRole_CH_0', '按接受人', 'FLRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FLRole_CH_1', '按部门', 'FLRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FLRole_CH_2', '按岗位', 'FLRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmDBRemarkEnable_CH_0', '禁用', 'FrmDBRemarkEnable', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmDBRemarkEnable_CH_1', '可编辑', 'FrmDBRemarkEnable', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmDBRemarkEnable_CH_2', '不可编辑', 'FrmDBRemarkEnable', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmShowType_CH_0', '普通方式', 'FrmShowType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmShowType_CH_1', '页签方式', 'FrmShowType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmSln_CH_0', '默认方案', 'FrmSln', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmSln_CH_1', '只读方案', 'FrmSln', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmSln_CH_2', '自定义方案', 'FrmSln', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmTrackSta_CH_0', '禁用', 'FrmTrackSta', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmTrackSta_CH_1', '显示轨迹图', 'FrmTrackSta', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmTrackSta_CH_2', '显示轨迹表', 'FrmTrackSta', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmType_CH_0', '经典表单', 'FrmType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmType_CH_1', '自由表单', 'FrmType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmType_CH_10', '章节表单', 'FrmType', 10, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmType_CH_11', '累加表单', 'FrmType', 11, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmType_CH_3', '嵌入式表单', 'FrmType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmType_CH_4', 'Word表单', 'FrmType', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmType_CH_5', '在线编辑模式Excel表单', 'FrmType', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmType_CH_6', 'VSTO模式Excel表单', 'FrmType', 6, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmType_CH_7', '实体类组件', 'FrmType', 7, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmType_CH_8', '开发者表单', 'FrmType', 8, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmType_CH_9', 'Wps表单', 'FrmType', 9, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmUrlShowWay_CH_0', '不显示', 'FrmUrlShowWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmUrlShowWay_CH_1', '自动大小', 'FrmUrlShowWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmUrlShowWay_CH_2', '指定大小', 'FrmUrlShowWay', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FrmUrlShowWay_CH_3', '新窗口', 'FrmUrlShowWay', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FTCSta_CH_0', '禁用', 'FTCSta', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FTCSta_CH_1', '只读', 'FTCSta', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FTCSta_CH_2', '可设置人员', 'FTCSta', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FTCWorkModel_CH_0', '简洁模式', 'FTCWorkModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FTCWorkModel_CH_1', '高级模式', 'FTCWorkModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FuncSrc_CH_0', '自定义', 'FuncSrc', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FuncSrc_CH_1', '系统内置', 'FuncSrc', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCAth_CH_0', '不启用', 'FWCAth', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCAth_CH_1', '多附件', 'FWCAth', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCAth_CH_2', '单附件(暂不支持)', 'FWCAth', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCAth_CH_3', '图片附件(暂不支持)', 'FWCAth', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCIsShowReturnMsg_CH_0', '不显示', 'FWCIsShowReturnMsg', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCIsShowReturnMsg_CH_1', '退回到的节点显示', 'FWCIsShowReturnMsg', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCIsShowReturnMsg_CH_2', '显示全部退回信息', 'FWCIsShowReturnMsg', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCMsgShow_CH_0', '都显示', 'FWCMsgShow', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCMsgShow_CH_1', '仅显示自己的意见', 'FWCMsgShow', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCOrderModel_CH_0', '按审批时间先后排序', 'FWCOrderModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCOrderModel_CH_1', '按照接受人员列表先后顺序(官职大小)', 'FWCOrderModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCShowModel_CH_0', '表格方式', 'FWCShowModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCShowModel_CH_1', '自由模式', 'FWCShowModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCShowModel_CH_2', '轨迹时间轴模式', 'FWCShowModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCSta_CH_0', '禁用', 'FWCSta', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCSta_CH_1', '启用', 'FWCSta', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCSta_CH_2', '只读', 'FWCSta', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCType_CH_0', '审核组件', 'FWCType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCType_CH_1', '日志组件', 'FWCType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCType_CH_2', '周报组件', 'FWCType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCType_CH_3', '月报组件', 'FWCType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCVer_CH_0', '1个节点1个人保留1个意见', 'FWCVer', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('FWCVer_CH_1', '保留节点历史意见(默认)', 'FWCVer', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('GuestFlowRole_CH_0', '不参与', 'GuestFlowRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('GuestFlowRole_CH_1', '开始节点参与', 'GuestFlowRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('GuestFlowRole_CH_2', '中间节点参与', 'GuestFlowRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('HelpRole_CH_0', '禁用', 'HelpRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('HelpRole_CH_1', '启用', 'HelpRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('HelpRole_CH_2', '强制提示', 'HelpRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('HelpRole_CH_3', '选择性提示', 'HelpRole', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('HuiQianLeaderRole_CH_0', '只有一个组长', 'HuiQianLeaderRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('HuiQianLeaderRole_CH_1', '最后一个组长发送', 'HuiQianLeaderRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('HuiQianLeaderRole_CH_2', '任意组长可以发送', 'HuiQianLeaderRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('HuiQianRole_CH_0', '不启用', 'HuiQianRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('HuiQianRole_CH_1', '协作(同事)模式', 'HuiQianRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('HuiQianRole_CH_4', '组长(领导)模式', 'HuiQianRole', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IMEnable_CH_0', '禁用', 'IMEnable', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IMEnable_CH_1', '启用', 'IMEnable', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ImgSrcType_CH_0', '本地', 'ImgSrcType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ImgSrcType_CH_1', 'URL', 'ImgSrcType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ImpIdGenerateMode_CH_0', '按照数字递增', 'ImpIdGenerateMode', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ImpIdGenerateMode_CH_1', 'GUID', 'ImpIdGenerateMode', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ImpModel_CH_0', '不导入', 'ImpModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ImpModel_CH_1', '按配置模式导入', 'ImpModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ImpModel_CH_2', '按照xls文件模版导入', 'ImpModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('InfoPRI_CH_0', '普通', 'InfoPRI', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('InfoPRI_CH_1', '紧急', 'InfoPRI', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('InfoPRI_CH_2', '火急', 'InfoPRI', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('InfoSta_CH_0', '发布中', 'InfoSta', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('InfoSta_CH_1', '禁用', 'InfoSta', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('InvokeTime_CH_0', '发送时', 'InvokeTime', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('InvokeTime_CH_1', '工作到达时', 'InvokeTime', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsAutoSendSLSubFlowOver_CH_0', '不处理', 'IsAutoSendSLSubFlowOver', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsAutoSendSLSubFlowOver_CH_1', '让同级子流程自动运行下一步', 'IsAutoSendSLSubFlowOver', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsAutoSendSLSubFlowOver_CH_2', '结束同级子流程', 'IsAutoSendSLSubFlowOver', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsBackTracking_CH_0', '不允许原路返回', 'IsBackTracking', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsBackTracking_CH_1', '由退回人决定', 'IsBackTracking', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsBackTracking_CH_2', '强制原路返回', 'IsBackTracking', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsCanStart_CH_0', '不启用', 'IsCanStart', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsCanStart_CH_1', '独立启动', 'IsCanStart', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsEnableRefFunc_CH_0', '不显示', 'IsEnableRefFunc', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsEnableRefFunc_CH_1', '显示右侧', 'IsEnableRefFunc', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ISHC_CH_0', '未核查123', 'ISHC', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ISHC_CH_1', '已核查', 'ISHC', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsKillEtcThread_CH_0', '不删除其它的子线程', 'IsKillEtcThread', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsKillEtcThread_CH_1', '删除其它的子线程', 'IsKillEtcThread', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsKillEtcThread_CH_2', '由子线程退回人决定是否删除', 'IsKillEtcThread', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsSigan_CH_0', '无', 'IsSigan', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsSigan_CH_1', '图片签名', 'IsSigan', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsSigan_CH_2', '山东CA', 'IsSigan', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsSigan_CH_3', '广东CA', 'IsSigan', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsSigan_CH_4', '图片盖章', 'IsSigan', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsSupperText_CH_0', 'YYYY-MM-dd', 'IsSupperText', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsSupperText_CH_1', 'YYYY-MM-ddHH', 'IsSupperText', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsSupperText_CH_2', 'YYYY-MM-ddHH:mm', 'IsSupperText', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsSupperText_CH_3', 'YYYY-MM-ddHH:mm:ss', 'IsSupperText', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsSupperText_CH_4', 'YYYY-MM', 'IsSupperText', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsSupperText_CH_5', 'HH:mm', 'IsSupperText', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsSupperText_CH_6', 'HH:mm:ss', 'IsSupperText', 6, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsSupperText_CH_7', 'MM-dd', 'IsSupperText', 7, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsSupperText_CH_8', 'YYYY', 'IsSupperText', 8, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('IsSupperText_CH_9', 'MM', 'IsSupperText', 9, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('JMCD_CH_0', '一般', 'JMCD', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('JMCD_CH_1', '保密', 'JMCD', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('JMCD_CH_2', '秘密', 'JMCD', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('JMCD_CH_3', '机密', 'JMCD', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('JumpWay_CH_0', '不能跳转', 'JumpWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('JumpWay_CH_1', '只能向后跳转', 'JumpWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('JumpWay_CH_2', '只能向前跳转', 'JumpWay', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('JumpWay_CH_3', '任意节点跳转', 'JumpWay', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('JumpWay_CH_4', '按指定规则跳转', 'JumpWay', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('KnowledgeSta_CH_0', '公开', 'KnowledgeSta', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('KnowledgeSta_CH_1', '私有', 'KnowledgeSta', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('LGType_CH_0', '普通', 'LGType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('LGType_CH_1', '枚举', 'LGType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('LGType_CH_2', '外键', 'LGType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('LGType_CH_3', '打开系统页面', 'LGType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ListModel_CH_0', '编辑模式', 'ListModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ListModel_CH_1', '视图模式', 'ListModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ListShowModel_CH_0', '表格', 'ListShowModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ListShowModel_CH_1', '卡片', 'ListShowModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ListShowModel_CH_2', '自定义Url', 'ListShowModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MethodDocTypeOfFunc_CH_0', 'SQL', 'MethodDocTypeOfFunc', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MethodDocTypeOfFunc_CH_1', 'URL', 'MethodDocTypeOfFunc', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MethodDocTypeOfFunc_CH_2', 'JavaScript', 'MethodDocTypeOfFunc', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MethodDocTypeOfFunc_CH_3', '业务单元', 'MethodDocTypeOfFunc', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MobileColorType_CH_0', '蓝色', 'MobileColorType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MobileColorType_CH_1', '橙色', 'MobileColorType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MobileColorType_CH_2', '绿色', 'MobileColorType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MobileFieldShowModel_CH_0', '默认设置', 'MobileFieldShowModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MobileFieldShowModel_CH_1', '设置显示字段', 'MobileFieldShowModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MobileFieldShowModel_CH_2', '设置模板', 'MobileFieldShowModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MobileShowModel_CH_0', '新页面显示模式', 'MobileShowModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MobileShowModel_CH_1', '列表模式', 'MobileShowModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MobileShowModel_CH_2', '主页面平铺模式', 'MobileShowModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('Model_CH_0', '普通', 'Model', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('Model_CH_1', '固定行', 'Model', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MoreLinkModel_CH_0', '新窗口', 'MoreLinkModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MoreLinkModel_CH_1', '本窗口', 'MoreLinkModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MoreLinkModel_CH_2', '覆盖新窗口', 'MoreLinkModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MoveToShowWay_CH_0', '不显示', 'MoveToShowWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MoveToShowWay_CH_1', '下拉列表0', 'MoveToShowWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MoveToShowWay_CH_2', '平铺', 'MoveToShowWay', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MsgCtrl_CH_0', '不发送', 'MsgCtrl', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MsgCtrl_CH_1', '按设置的下一步接受人自动发送（默认）', 'MsgCtrl', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MsgCtrl_CH_2', '由本节点表单系统字段(IsSendEmail,IsSendSMS)来决定', 'MsgCtrl', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MsgCtrl_CH_3', '由SDK开发者参数(IsSendEmail,IsSendSMS)来决定', 'MsgCtrl', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MyDataType_CH_1', '字符串String', 'MyDataType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MyDataType_CH_2', '整数类型Int', 'MyDataType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MyDataType_CH_3', '浮点类型AppFloat', 'MyDataType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MyDataType_CH_4', '判断类型Boolean', 'MyDataType', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MyDataType_CH_5', '双精度类型Double', 'MyDataType', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MyDataType_CH_6', '日期型Date', 'MyDataType', 6, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MyDataType_CH_7', '时间类型Datetime', 'MyDataType', 7, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MyDataType_CH_8', '金额类型AppMoney', 'MyDataType', 8, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MyDeptRole_CH_0', '仅部门领导可以查看', 'MyDeptRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MyDeptRole_CH_1', '部门下所有的人都可以查看', 'MyDeptRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('MyDeptRole_CH_2', '本部门里指定角色的人可以查看', 'MyDeptRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('NextRole_CH_0', '禁用', 'NextRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('NextRole_CH_1', '相同节点', 'NextRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('NextRole_CH_2', '相同流程', 'NextRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('NextRole_CH_3', '相同的人', 'NextRole', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('NextRole_CH_4', '不限流程', 'NextRole', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('NodeType_CH_0', '用户节点', 'NodeType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('NodeType_CH_1', '路由节点', 'NodeType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('NoGenerModel_CH_0', '自定义', 'NoGenerModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('NoGenerModel_CH_1', '流水号', 'NoGenerModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('NoGenerModel_CH_2', '标签的全拼', 'NoGenerModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('NoGenerModel_CH_3', '标签的简拼', 'NoGenerModel', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('NoGenerModel_CH_4', '按GUID生成', 'NoGenerModel', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('NoteEnable_CH_0', '禁用', 'NoteEnable', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('NoteEnable_CH_1', '启用', 'NoteEnable', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('NoteEnable_CH_2', '只读', 'NoteEnable', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('OfficeBtnEnable_CH_0', '不可用', 'OfficeBtnEnable', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('OfficeBtnEnable_CH_1', '可编辑', 'OfficeBtnEnable', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('OfficeBtnEnable_CH_2', '不可编辑', 'OfficeBtnEnable', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('OfficeBtnLocal_CH_0', '工具栏上', 'OfficeBtnLocal', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('OfficeBtnLocal_CH_1', '表单标签(divID=GovDocFile)', 'OfficeBtnLocal', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('OfficeFileType_CH_0', 'word文件', 'OfficeFileType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('OfficeFileType_CH_1', 'WPS文件', 'OfficeFileType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('OpenModel_CH_0', '弹窗-强制关闭', 'OpenModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('OpenModel_CH_1', '新窗口打开-winopen模式', 'OpenModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('OpenModel_CH_2', '弹窗-非强制关闭', 'OpenModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('OpenModel_CH_3', '执行指定的方法.', 'OpenModel', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('OpenModel_CH_4', '流程设计器打开模式', 'OpenModel', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('OpenWay_CH_0', '新窗口', 'OpenWay', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('OpenWay_CH_1', '本窗口', 'OpenWay', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('OpenWay_CH_2', '覆盖新窗口', 'OpenWay', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PanelIconSize_CH_0', '小', 'PanelIconSize', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PanelIconSize_CH_1', '中', 'PanelIconSize', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PanelIconSize_CH_2', '大', 'PanelIconSize', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ParaDataType_CH_1', 'String', 'ParaDataType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ParaDataType_CH_2', 'Int', 'ParaDataType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ParaDataType_CH_3', 'Float', 'ParaDataType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ParentFlowSendNextStepRole_CH_0', '不处理', 'ParentFlowSendNextStepRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ParentFlowSendNextStepRole_CH_1', '该子流程运行结束', 'ParentFlowSendNextStepRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ParentFlowSendNextStepRole_CH_2', '该子流程运行到指定节点', 'ParentFlowSendNextStepRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PicUploadType_CH_0', '拍照上传或者相册上传', 'PicUploadType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PicUploadType_CH_1', '只能拍照上传', 'PicUploadType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PopValFormat_CH_0', 'No(仅编号)', 'PopValFormat', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PopValFormat_CH_1', 'Name(仅名称)', 'PopValFormat', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PopValFormat_CH_2', 'No,Name(编号与名称,比如zhangsan,张三;lisi,李四;)', 'PopValFormat', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PosRefFuncMobile_CH_0', '不显示', 'PosRefFuncMobile', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PosRefFuncMobile_CH_1', '显示底部', 'PosRefFuncMobile', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PosRefFuncMobile_CH_2', '显示左', 'PosRefFuncMobile', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PowerCtrlType_CH_0', '角色', 'PowerCtrlType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PowerCtrlType_CH_1', '人员', 'PowerCtrlType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PreplaceWokerEnable_CH_0', '不启用', 'PreplaceWokerEnable', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PreplaceWokerEnable_CH_1', '单独启用', 'PreplaceWokerEnable', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PreplaceWokerEnable_CH_2', '发送前打开', 'PreplaceWokerEnable', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PreplaceWokerEnable_CH_3', '发送于单独启用', 'PreplaceWokerEnable', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PRIEnable_CH_0', '不启用', 'PRIEnable', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PRIEnable_CH_1', '只读', 'PRIEnable', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PRIEnable_CH_2', '编辑', 'PRIEnable', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PrintOpenModel_CH_0', '下载本地', 'PrintOpenModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PrintOpenModel_CH_1', '在线打开', 'PrintOpenModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PrintPDFModle_CH_0', '全部打印', 'PrintPDFModle', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PrintPDFModle_CH_1', '单个表单打印(针对树形表单)', 'PrintPDFModle', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PRI_CH_0', '低', 'PRI', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PRI_CH_1', '中', 'PRI', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('PRI_CH_2', '高', 'PRI', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('QRCodeRole_CH_0', '无', 'QRCodeRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('QRCodeRole_CH_1', '查看流程表单-无需权限', 'QRCodeRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('QRCodeRole_CH_2', '查看流程表单-需要登录', 'QRCodeRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('QRCodeRole_CH_3', '外部账户协作模式处理工作', 'QRCodeRole', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('QRModel_CH_0', '不生成', 'QRModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('QRModel_CH_1', '生成二维码', 'QRModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RBShowModel_CH_0', '竖向', 'RBShowModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RBShowModel_CH_3', '横向', 'RBShowModel', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReadReceipts_CH_0', '不回执', 'ReadReceipts', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReadReceipts_CH_1', '自动回执', 'ReadReceipts', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReadReceipts_CH_2', '由上一节点表单字段决定', 'ReadReceipts', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReadReceipts_CH_3', '由SDK开发者参数决定', 'ReadReceipts', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReadRole_CH_0', '不控制', 'ReadRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReadRole_CH_1', '未阅读阻止发送', 'ReadRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReadRole_CH_2', '未阅读做记录', 'ReadRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RefBillRole_CH_0', '不启用', 'RefBillRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RefBillRole_CH_1', '非必须选择关联单据', 'RefBillRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RefBillRole_CH_2', '必须选择关联单据', 'RefBillRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RefMethodTypeLink_CH_0', '模态窗口打开', 'RefMethodTypeLink', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RefMethodTypeLink_CH_1', '新窗口打开', 'RefMethodTypeLink', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RefMethodTypeLink_CH_2', '右侧窗口打开', 'RefMethodTypeLink', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RefMethodTypeLink_CH_4', '转到新页面', 'RefMethodTypeLink', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RefWorkModel_CH_0', '禁用', 'RefWorkModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RefWorkModel_CH_1', '静态Html脚本', 'RefWorkModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RefWorkModel_CH_2', '静态框架Url', 'RefWorkModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RefWorkModel_CH_3', '动态Url', 'RefWorkModel', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RefWorkModel_CH_4', '动态Html脚本', 'RefWorkModel', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('Repeat_CH_0', '永不', 'Repeat', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('Repeat_CH_1', '每年', 'Repeat', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('Repeat_CH_2', '每月', 'Repeat', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReturnOneNodeRole_CH_0', '不启用', 'ReturnOneNodeRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReturnOneNodeRole_CH_1', '按照[退回信息填写字段]作为退回意见直接退回', 'ReturnOneNodeRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReturnOneNodeRole_CH_2', '按照[审核组件]填写的信息作为退回意见直接退回', 'ReturnOneNodeRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReturnRole_CH_0', '不能退回', 'ReturnRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReturnRole_CH_1', '只能退回上一个节点', 'ReturnRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReturnRole_CH_2', '可以退回任意节点', 'ReturnRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReturnRole_CH_3', '退回指定的节点', 'ReturnRole', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReturnRole_CH_4', '只能退回开始节点', 'ReturnRole', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReturnSendModel_CH_0', '从退回节点正常执行', 'ReturnSendModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReturnSendModel_CH_1', '直接发送到当前节点', 'ReturnSendModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ReturnSendModel_CH_2', '直接发送到当前节点的下一个节点', 'ReturnSendModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RowOpenModel_CH_0', '新窗口打开', 'RowOpenModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RowOpenModel_CH_1', '弹出窗口打开,关闭后刷新列表', 'RowOpenModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RowOpenModel_CH_2', '弹出窗口打开,关闭后不刷新列表', 'RowOpenModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RowOpenMode_CH_0', '新窗口打开', 'RowOpenMode', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RowOpenMode_CH_1', '在本窗口打开', 'RowOpenMode', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RowOpenMode_CH_2', '弹出窗口打开,关闭后不刷新列表', 'RowOpenMode', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RowOpenMode_CH_3', '弹出窗口打开,关闭后刷新列表', 'RowOpenMode', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RowSpanAttrString_CH_1', '跨1个行', 'RowSpanAttrString', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RowSpanAttrString_CH_2', '跨2行', 'RowSpanAttrString', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RowSpanAttrString_CH_3', '跨3行', 'RowSpanAttrString', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('Rpt3SumModel_CH_0', '不显示', 'Rpt3SumModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('Rpt3SumModel_CH_1', '底部', 'Rpt3SumModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('Rpt3SumModel_CH_2', '头部', 'Rpt3SumModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RptModel_CH_0', '左边', 'RptModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('RptModel_CH_1', '顶部', 'RptModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SaveModel_CH_0', '仅节点表', 'SaveModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SaveModel_CH_1', '节点表与Rpt表', 'SaveModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ScripRole_CH_0', '禁用', 'ScripRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ScripRole_CH_1', '按钮启用', 'ScripRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ScripRole_CH_2', '发送启用', 'ScripRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SearchDictOpenType_CH_0', 'MyDictFrameWork.htm实体与实体相关功能编辑器', 'SearchDictOpenType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SearchDictOpenType_CH_1', 'MyDict.htm实体编辑器', 'SearchDictOpenType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SearchDictOpenType_CH_2', 'MyBill.htm单据编辑器', 'SearchDictOpenType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SearchDictOpenType_CH_9', '自定义URL', 'SearchDictOpenType', 9, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SearchUrlOpenType_CH_0', 'En.htm实体与实体相关功能编辑器', 'SearchUrlOpenType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SearchUrlOpenType_CH_1', 'EnOnly.htm实体编辑器', 'SearchUrlOpenType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SearchUrlOpenType_CH_2', '/CCForm/FrmGener.htm经典表单解析器', 'SearchUrlOpenType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SearchUrlOpenType_CH_3', '/CCForm/FrmGener.htm自由表单解析器', 'SearchUrlOpenType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SearchUrlOpenType_CH_9', '自定义URL', 'SearchUrlOpenType', 9, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SendModel_CH_0', '给当前人员设置开始节点待办', 'SendModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SendModel_CH_1', '发送到下一个节点', 'SendModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SFOpenType_CH_0', '工作查看器', 'SFOpenType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SFOpenType_CH_1', '流程轨迹', 'SFOpenType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SFShowCtrl_CH_0', '可以看所有的子流程', 'SFShowCtrl', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SFShowCtrl_CH_1', '仅仅可以看自己发起的子流程', 'SFShowCtrl', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SFShowModel_CH_0', '表格方式', 'SFShowModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SFShowModel_CH_1', '自由模式', 'SFShowModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SFSta_CH_0', '禁用', 'SFSta', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SFSta_CH_1', '启用', 'SFSta', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SFSta_CH_2', '只读', 'SFSta', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SharingType_CH_0', '共享', 'SharingType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SharingType_CH_1', '私有', 'SharingType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ShowModel_CH_0', '按钮', 'ShowModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ShowModel_CH_1', '超链接', 'ShowModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ShowType_CH_0', '显示', 'ShowType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ShowType_CH_1', 'PC折叠', 'ShowType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ShowType_CH_2', '隐藏', 'ShowType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SigantureEnabel_CH_0', '不签名', 'SigantureEnabel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SigantureEnabel_CH_1', '图片签名', 'SigantureEnabel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SigantureEnabel_CH_2', '写字板', 'SigantureEnabel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SigantureEnabel_CH_3', '电子签名', 'SigantureEnabel', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SigantureEnabel_CH_4', '电子盖章', 'SigantureEnabel', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SigantureEnabel_CH_5', '电子签名+盖章', 'SigantureEnabel', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SkipTime_CH_0', '上一个节点发送时', 'SkipTime', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SkipTime_CH_1', '当前节点工作打开时', 'SkipTime', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SQLType_CH_0', '方向条件', 'SQLType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SQLType_CH_1', '接受人规则', 'SQLType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SQLType_CH_2', '下拉框数据过滤', 'SQLType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SQLType_CH_3', '级联下拉框', 'SQLType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SQLType_CH_4', 'PopVal开窗返回值', 'SQLType', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SQLType_CH_5', '人员选择器人员选择范围', 'SQLType', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SubFlowModel_CH_0', '下级子流程', 'SubFlowModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SubFlowModel_CH_1', '同级子流程', 'SubFlowModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SubFlowShowType_CH_0', '平铺模式显示', 'SubFlowShowType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SubFlowShowType_CH_1', '合并模式显示', 'SubFlowShowType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SubFlowSta_CH_0', '禁用', 'SubFlowSta', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SubFlowSta_CH_1', '启用', 'SubFlowSta', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SubFlowSta_CH_2', '只读', 'SubFlowSta', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SubFlowType_CH_0', '手动启动子流程', 'SubFlowType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SubFlowType_CH_1', '触发启动子流程', 'SubFlowType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SubFlowType_CH_2', '延续子流程', 'SubFlowType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SubmitSFEnable_CH_0', '禁用', 'SubmitSFEnable', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SubmitSFEnable_CH_1', '部门身份', 'SubmitSFEnable', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('SubmitSFEnable_CH_2', '部门与角色身份', 'SubmitSFEnable', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TabType_CH_0', '本地表或视图', 'TabType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TabType_CH_1', '通过一个SQL确定的一个外部数据源', 'TabType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TabType_CH_2', '通过WebServices获得的一个数据源', 'TabType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('Target_CH_0', '新窗口', 'Target', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('Target_CH_1', '本窗口', 'Target', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('Target_CH_2', '父窗口', 'Target', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TaskPRI_CH_0', '高', 'TaskPRI', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TaskPRI_CH_1', '中', 'TaskPRI', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TaskPRI_CH_2', '低', 'TaskPRI', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TaskSta_CH_0', '未完成', 'TaskSta', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TaskSta_CH_1', '已完成', 'TaskSta', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TemplateFileModel_CH_0', 'rtf模版', 'TemplateFileModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TemplateFileModel_CH_1', 'VSTO模式的word模版', 'TemplateFileModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TemplateFileModel_CH_2', 'VSTO模式的Excel模版', 'TemplateFileModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TemplateFileModel_CH_3', 'Wps模板', 'TemplateFileModel', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TextModel_CH_0', '普通文本', 'TextModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TextModel_CH_1', '密码框', 'TextModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TextModel_CH_2', '大文本', 'TextModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TextModel_CH_3', '富文本', 'TextModel', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ThreadKillRole_CH_0', '不能删除', 'ThreadKillRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ThreadKillRole_CH_1', '手工删除', 'ThreadKillRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ThreadKillRole_CH_2', '自动删除', 'ThreadKillRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ToobarExcType_CH_0', '超链接', 'ToobarExcType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ToobarExcType_CH_1', '函数', 'ToobarExcType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TrackOrderBy_CH_0', '按照时间先后顺序', 'TrackOrderBy', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TrackOrderBy_CH_1', '倒序(新发生的在前面)', 'TrackOrderBy', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TSpan_CH_0', '本周', 'TSpan', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TSpan_CH_1', '上周', 'TSpan', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TSpan_CH_2', '上上周', 'TSpan', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('TSpan_CH_3', '更早', 'TSpan', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('UIRowStyleGlo_CH_0', '无风格', 'UIRowStyleGlo', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('UIRowStyleGlo_CH_1', '交替风格', 'UIRowStyleGlo', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('UIRowStyleGlo_CH_2', '鼠标移动', 'UIRowStyleGlo', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('UIRowStyleGlo_CH_3', '交替并鼠标移动', 'UIRowStyleGlo', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('UploadFileCheck_CH_0', '不控制', 'UploadFileCheck', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('UploadFileCheck_CH_1', '上传附件个数不能为0', 'UploadFileCheck', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('UploadFileCheck_CH_2', '每个类别下面的个数不能为0', 'UploadFileCheck', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('UploadFileNumCheck_CH_0', '不用校验', 'UploadFileNumCheck', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('UploadFileNumCheck_CH_1', '不能为空', 'UploadFileNumCheck', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('UploadFileNumCheck_CH_2', '每个类别下不能为空', 'UploadFileNumCheck', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('UrlSrcType_CH_0', '自定义', 'UrlSrcType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('UrlSrcType_CH_1', '地图', 'UrlSrcType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('UrlSrcType_CH_2', '流程轨迹表', 'UrlSrcType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('UrlSrcType_CH_3', '流程轨迹图', 'UrlSrcType', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('USSWorkIDRole_CH_0', '仅生成一个WorkID', 'USSWorkIDRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('USSWorkIDRole_CH_1', '按接受人生成WorkID', 'USSWorkIDRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFStateApp_CH_10', '批处理', 'WFStateApp', 10, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFStateApp_CH_2', '运行中', 'WFStateApp', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFStateApp_CH_3', '已完成', 'WFStateApp', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFStateApp_CH_4', '挂起', 'WFStateApp', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFStateApp_CH_5', '退回', 'WFStateApp', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFStateApp_CH_6', '转发', 'WFStateApp', 6, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFStateApp_CH_7', '删除', 'WFStateApp', 7, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFStateApp_CH_8', '加签', 'WFStateApp', 8, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFStateApp_CH_9', '冻结', 'WFStateApp', 9, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFState_CH_0', '空白', 'WFState', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFState_CH_1', '草稿', 'WFState', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFState_CH_10', '批处理', 'WFState', 10, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFState_CH_11', '加签回复状态', 'WFState', 11, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFState_CH_2', '运行中', 'WFState', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFState_CH_3', '已完成', 'WFState', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFState_CH_4', '挂起', 'WFState', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFState_CH_5', '退回', 'WFState', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFState_CH_6', '转发', 'WFState', 6, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFState_CH_7', '删除', 'WFState', 7, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFState_CH_8', '加签', 'WFState', 8, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFState_CH_9', '冻结', 'WFState', 9, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFSta_CH_0', '运行中', 'WFSta', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFSta_CH_1', '已完成', 'WFSta', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WFSta_CH_2', '其他', 'WFSta', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WhatAreYouTodo_CH_0', '关闭提示窗口', 'WhatAreYouTodo', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WhatAreYouTodo_CH_1', '关闭提示窗口并刷新', 'WhatAreYouTodo', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WhatAreYouTodo_CH_2', '转入到Search.htm页面上去', 'WhatAreYouTodo', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WhenOverSize_CH_0', '不处理', 'WhenOverSize', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WhenOverSize_CH_1', '向下顺增行', 'WhenOverSize', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WhenOverSize_CH_2', '次页显示', 'WhenOverSize', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WhoExeIt_CH_0', '操作员执行', 'WhoExeIt', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WhoExeIt_CH_1', '机器执行', 'WhoExeIt', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WhoExeIt_CH_2', '混合执行', 'WhoExeIt', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WhoIsPK_CH_0', 'WorkID是主键', 'WhoIsPK', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WhoIsPK_CH_1', 'FID是主键(干流程的WorkID)', 'WhoIsPK', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WhoIsPK_CH_2', '父流程ID是主键', 'WhoIsPK', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WhoIsPK_CH_3', '延续流程ID是主键', 'WhoIsPK', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WhoIsPK_CH_4', 'P2WorkID是主键', 'WhoIsPK', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WhoIsPK_CH_5', 'P3WorkID是主键', 'WhoIsPK', 5, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WinCardH_CH_0', '75%', 'WinCardH', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WinCardH_CH_1', '50%', 'WinCardH', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WinCardH_CH_2', '100%', 'WinCardH', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WinCardH_CH_3', '85%', 'WinCardH', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WinCardH_CH_4', '25%', 'WinCardH', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WinCardW_CH_0', '75%', 'WinCardW', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WinCardW_CH_1', '50%', 'WinCardW', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WinCardW_CH_2', '100%', 'WinCardW', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WinCardW_CH_3', '25%', 'WinCardW', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WindowsDBType_CH_0', '数据库查询SQL', 'WindowsDBType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WindowsDBType_CH_1', '执行Url返回Json', 'WindowsDBType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WindowsDBType_CH_2', '执行\\DataUser\\JSLab\\Windows.js的函数.', 'WindowsDBType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WindowsShowType_CH_0', '饼图', 'WindowsShowType', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WindowsShowType_CH_1', '柱图', 'WindowsShowType', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WindowsShowType_CH_2', '折线图', 'WindowsShowType', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WindowsShowType_CH_4', '简单Table', 'WindowsShowType', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WorkRecModel_CH_0', '日志', 'WorkRecModel', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WorkRecModel_CH_1', '周报', 'WorkRecModel', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('WorkRecModel_CH_2', '月报', 'WorkRecModel', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('XB_CH_0', '女', 'XB', 0, 'CH', '', '', '', '#FF0000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('XB_CH_1', '男', 'XB', 1, 'CH', '', '', '', '#00FF00', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('YBFlowReturnRole_CH_0', '不能退回', 'YBFlowReturnRole', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('YBFlowReturnRole_CH_1', '退回到父流程的开始节点', 'YBFlowReturnRole', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('YBFlowReturnRole_CH_2', '退回到父流程的任何节点', 'YBFlowReturnRole', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('YBFlowReturnRole_CH_3', '退回父流程的启动节点', 'YBFlowReturnRole', 3, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('YBFlowReturnRole_CH_4', '可退回到指定的节点', 'YBFlowReturnRole', 4, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ZZMM_CH_0', '群中', 'ZZMM', 0, 'CH', '', '', '', '#FF0000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ZZMM_CH_1', '团员', 'ZZMM', 1, 'CH', '', '', '', '#00FF00', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ZZMM_CH_2', '党员', 'ZZMM', 2, 'CH', '', '', '', '#0000FF', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('ZZMM_CH_3', '无党派人士', 'ZZMM', 3, 'CH', '', '', '', '#000000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('实体表单显示列数_CH_0', '4列', '实体表单显示列数', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('实体表单显示列数_CH_1', '6列', '实体表单显示列数', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('经典表单显示方式_CH_0', '4列', '经典表单显示方式', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('经典表单显示方式_CH_1', '6列', '经典表单显示方式', 1, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('经典表单显示方式_CH_2', '上下模式3列', '经典表单显示方式', 2, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('表单展示方式_CH_0', '普通方式', '表单展示方式', 0, 'CH', '', '', '', '#000', '', '', '', '');
INSERT INTO `sys_enum` VALUES ('表单展示方式_CH_1', '页签方式', '表单展示方式', 1, 'CH', '', '', '', '#000', '', '', '', '');

-- ----------------------------
-- Table structure for sys_enummain
-- ----------------------------
DROP TABLE IF EXISTS `sys_enummain`;
CREATE TABLE `sys_enummain`  (
                                 `No` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                 `Name` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                 `CfgVal` varchar(1500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '配置信息',
                                 `Lang` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '语言',
                                 `EnumKey` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `OrgNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                                 `IsHaveDtl` int(11) NULL DEFAULT 0 COMMENT '是否有子集?',
                                 `EnumType` int(11) NULL DEFAULT 0 COMMENT '枚举类型',
                                 `IsEnableColor` int(11) NULL DEFAULT 1 COMMENT '使用颜色',
                                 `AtPara` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'AtPara',
                                 `Idx0` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val0` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx1` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val1` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx2` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val2` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx3` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val3` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx4` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val4` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx5` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val5` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx6` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val6` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx7` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val7` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx8` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val8` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx9` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val9` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx10` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val10` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx11` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val11` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx12` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val12` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx13` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val13` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx14` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val14` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx15` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val15` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx16` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val16` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx17` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val17` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx18` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val18` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx19` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val19` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx20` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val20` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx21` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val21` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx22` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val22` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx23` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val23` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx24` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val24` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx25` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val25` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx26` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val26` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx27` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val27` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx28` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val28` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 `Idx29` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnumKey',
                                 `Val29` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                                 PRIMARY KEY (`No`) USING BTREE,
                                 INDEX `Sys_EnumMain_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_enummain
-- ----------------------------
INSERT INTO `sys_enummain` VALUES ('XB', '', '@0=女@1=男', 'CH', 'XB', '', 0, 0, 1, '@EnName=TS.FrmUI.SysEnumMainInt', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '');
INSERT INTO `sys_enummain` VALUES ('ZZMM', '', '@0=群中@1=团员@2=党员@3=无党派人士', 'CH', 'ZZMM', '', 0, 0, 1, '@EnName=TS.FrmUI.SysEnumMainInt', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '');

-- ----------------------------
-- Table structure for sys_enver
-- ----------------------------
DROP TABLE IF EXISTS `sys_enver`;
CREATE TABLE `sys_enver`  (
                              `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                              `FrmID` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '实体类',
                              `Name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '实体名',
                              `EnPKValue` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '主键值',
                              `EnVer` int(11) NULL DEFAULT 0 COMMENT '版本号',
                              `RecNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '修改人账号',
                              `RecName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '修改人名称',
                              `MyNote` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                              `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '创建日期',
                              PRIMARY KEY (`MyPK`) USING BTREE,
                              INDEX `Sys_EnVer_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_enver
-- ----------------------------

-- ----------------------------
-- Table structure for sys_enverdtl
-- ----------------------------
DROP TABLE IF EXISTS `sys_enverdtl`;
CREATE TABLE `sys_enverdtl`  (
                                 `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                 `RefPK` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '关联版本主键',
                                 `FrmID` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'FrmID',
                                 `EnPKValue` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EnPKValue',
                                 `AttrKey` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '字段',
                                 `AttrName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '字段名',
                                 `LGType` int(11) NULL DEFAULT 0 COMMENT '逻辑类型',
                                 `BindKey` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '外部数据源',
                                 `MyVal` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '数据值',
                                 PRIMARY KEY (`MyPK`) USING BTREE,
                                 INDEX `Sys_EnVerDtl_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_enverdtl
-- ----------------------------

-- ----------------------------
-- Table structure for sys_filemanager
-- ----------------------------
DROP TABLE IF EXISTS `sys_filemanager`;
CREATE TABLE `sys_filemanager`  (
                                    `OID` int(11) NOT NULL,
                                    `AttrFileName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '指定名称',
                                    `AttrFileNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '指定编号',
                                    `EnName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '关联的表',
                                    `RefVal` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '主键值',
                                    `WebPath` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Web路径',
                                    `MyFileName` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '文件名称',
                                    `MyFilePath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'MyFilePath',
                                    `MyFileExt` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'MyFileExt',
                                    `MyFileH` int(11) NULL DEFAULT 0 COMMENT 'MyFileH',
                                    `MyFileW` int(11) NULL DEFAULT 0 COMMENT 'MyFileW',
                                    `MyFileSize` float(11, 2) NULL DEFAULT 0.00 COMMENT 'MyFileSize',
  `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '上传时间',
  `Rec` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '上传人',
  `Doc` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '内容',
  PRIMARY KEY (`OID`) USING BTREE,
  INDEX `Sys_FileManager_OID`(`OID`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_filemanager
-- ----------------------------

-- ----------------------------
-- Table structure for sys_formtree
-- ----------------------------
DROP TABLE IF EXISTS `sys_formtree`;
CREATE TABLE `sys_formtree`  (
                                 `No` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
                                 `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                 `ParentNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '父节点编号',
                                 `Idx` int(11) NULL DEFAULT 0 COMMENT 'Idx',
                                 `OrgNo` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                 `ShortName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '简称',
                                 `DomainExt` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '域/系统编号',
                                 `DirType` int(11) NULL DEFAULT NULL COMMENT '目录类型',
                                 `Icon` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'Icon',
                                 PRIMARY KEY (`No`) USING BTREE,
                                 INDEX `Sys_FormTree_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_formtree
-- ----------------------------
INSERT INTO `sys_formtree` VALUES ('1', '表单树', '0', 0, '', NULL, NULL, NULL, '');
INSERT INTO `sys_formtree` VALUES ('101', '流程独立表单', '1', 0, '', NULL, NULL, NULL, '');
INSERT INTO `sys_formtree` VALUES ('102', '常用信息管理', '1', 0, '', NULL, NULL, NULL, '');
INSERT INTO `sys_formtree` VALUES ('103', '常用单据', '1', 0, '', NULL, NULL, NULL, '');

-- ----------------------------
-- Table structure for sys_frmattachment
-- ----------------------------
DROP TABLE IF EXISTS `sys_frmattachment`;
CREATE TABLE `sys_frmattachment`  (
                                      `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                      `FK_MapData` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                      `NoOfObj` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '附件编号',
                                      `FK_Node` int(11) NULL DEFAULT 0 COMMENT '节点控制(对sln有效)',
                                      `AthRunModel` int(11) NULL DEFAULT 0 COMMENT '运行模式',
                                      `AthSaveWay` int(11) NULL DEFAULT 0 COMMENT '保存方式',
                                      `Name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                      `Exts` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '要求上传的格式',
                                      `NumOfUpload` int(11) NULL DEFAULT 0 COMMENT '最小上传数量',
                                      `TopNumOfUpload` int(11) NULL DEFAULT 99 COMMENT '最大上传数量',
                                      `FileMaxSize` int(11) NULL DEFAULT 10240 COMMENT '附件最大限制(KB)',
                                      `UploadFileNumCheck` int(11) NULL DEFAULT 0 COMMENT '上传校验方式',
                                      `Sort` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类别(可为空)',
                                      `H` float(11, 2) NULL DEFAULT 150.00 COMMENT 'H',
  `IsUpload` int(11) NULL DEFAULT 1 COMMENT '是否可以上传',
  `IsVisable` int(11) NULL DEFAULT 1 COMMENT '是否可见',
  `FileType` int(11) NULL DEFAULT 0 COMMENT '附件类型',
  `ReadRole` int(11) NULL DEFAULT 0 COMMENT '阅读规则',
  `PicUploadType` int(11) NULL DEFAULT 0 COMMENT '图片附件上传方式',
  `DeleteWay` int(11) NULL DEFAULT 1 COMMENT '附件删除规则(0=不能删除1=删除所有2=只能删除自己上传的',
  `IsDownload` int(11) NULL DEFAULT 1 COMMENT '是否可以下载',
  `IsAutoSize` int(11) NULL DEFAULT 1 COMMENT '自动控制大小',
  `IsNote` int(11) NULL DEFAULT 1 COMMENT '是否增加备注',
  `IsExpCol` int(11) NULL DEFAULT 0 COMMENT '是否启用扩展列',
  `IsShowTitle` int(11) NULL DEFAULT 1 COMMENT '是否显示标题列',
  `UploadType` int(11) NULL DEFAULT 0 COMMENT '上传类型0单个1多个2指定',
  `IsIdx` int(11) NULL DEFAULT 0 COMMENT '是否排序',
  `CtrlWay` int(11) NULL DEFAULT 4 COMMENT '控制呈现控制方式0=PK,1=FID,2=ParentID',
  `AthUploadWay` int(11) NULL DEFAULT 0 COMMENT '控制上传控制方式0=继承模式,1=协作模式.',
  `DataRefNoOfObj` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据引用组件ID',
  `AthEditType` int(11) NULL DEFAULT 0 COMMENT '在线编辑方式',
  `AtPara` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'AtPara',
  `GroupID` int(11) NULL DEFAULT 0 COMMENT 'GroupID',
  `GUID` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'GUID',
  `IsEnableTemplate` int(11) NULL DEFAULT 0 COMMENT '是否启用模板下载?',
  `OpenDesc` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '上传说明',
  `IsTurn2Html` int(11) NULL DEFAULT 0 COMMENT '是否转换成html(方便手机浏览)',
  `MyFileNum` int(11) NULL DEFAULT 0 COMMENT '附件模板',
  `IsToHeLiuHZ` int(11) NULL DEFAULT 1 COMMENT '该附件是否要汇总到合流节点上去？(对子线程节点有效)',
  `IsHeLiuHuiZong` int(11) NULL DEFAULT 1 COMMENT '是否是合流节点的汇总附件组件？(对合流节点有效)',
  `AthSingleRole` int(11) NULL DEFAULT 0 COMMENT '模板规则',
  `AthEditModel` int(11) NULL DEFAULT 0 COMMENT '在线编辑模式',
  PRIMARY KEY (`MyPK`) USING BTREE,
  INDEX `Sys_FrmAttachment_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_frmattachment
-- ----------------------------

-- ----------------------------
-- Table structure for sys_frmattachmentdb
-- ----------------------------
DROP TABLE IF EXISTS `sys_frmattachmentdb`;
CREATE TABLE `sys_frmattachmentdb`  (
                                        `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                        `FK_MapData` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'FK_MapData',
                                        `FK_FrmAttachment` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '附件主键',
                                        `NoOfObj` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '附件标识',
                                        `RefPKVal` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '实体主键',
                                        `FID` int(11) NULL DEFAULT 0 COMMENT 'FID',
                                        `NodeID` int(11) NULL DEFAULT 0 COMMENT '节点ID',
                                        `Sort` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类别',
                                        `FileFullName` varchar(700) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '文件路径',
                                        `FileName` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                        `FileExts` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '扩展',
                                        `FileSize` float(11, 2) NULL DEFAULT 0.00 COMMENT '文件大小',
  `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录日期',
  `Rec` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
  `RecName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人名字',
  `FK_Dept` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '所在部门',
  `FK_DeptName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '所在部门名称',
  `MyNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '备注',
  `IsRowLock` int(11) NULL DEFAULT 0 COMMENT '是否锁定行',
  `Idx` int(11) NULL DEFAULT 0 COMMENT '排序',
  `UploadGUID` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '上传GUID',
  `AtPara` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'AtPara',
  PRIMARY KEY (`MyPK`) USING BTREE,
  INDEX `Sys_FrmAttachmentDB_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_frmattachmentdb
-- ----------------------------

-- ----------------------------
-- Table structure for sys_frmbtn
-- ----------------------------
DROP TABLE IF EXISTS `sys_frmbtn`;
CREATE TABLE `sys_frmbtn`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `FK_MapData` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                               `Lab` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '标签',
                               `X` float(11, 2) NULL DEFAULT 5.00 COMMENT 'X',
  `Y` float(11, 2) NULL DEFAULT 5.00 COMMENT 'Y',
  `IsView` int(11) NULL DEFAULT 0 COMMENT '是否可见',
  `IsEnable` int(11) NULL DEFAULT 0 COMMENT '是否起用',
  `UAC` int(11) NULL DEFAULT 0 COMMENT '控制类型',
  `UACContext` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '控制内容',
  `EventType` int(11) NULL DEFAULT 0 COMMENT '事件类型',
  `EventContext` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '事件内容',
  `MsgOK` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '运行成功提示',
  `MsgErr` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '运行失败提示',
  `BtnID` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '按钮ID',
  `GroupID` int(11) NULL DEFAULT 0 COMMENT '所在分组',
  PRIMARY KEY (`MyPK`) USING BTREE,
  INDEX `Sys_FrmBtn_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_frmbtn
-- ----------------------------

-- ----------------------------
-- Table structure for sys_frmdbremark
-- ----------------------------
DROP TABLE IF EXISTS `sys_frmdbremark`;
CREATE TABLE `sys_frmdbremark`  (
                                    `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                    `FrmID` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                    `RefPKVal` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'PKVal',
                                    `Field` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '字段',
                                    `Remark` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                                    `RecNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                                    `RecName` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '字段',
                                    `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录时间',
                                    PRIMARY KEY (`MyPK`) USING BTREE,
                                    INDEX `Sys_FrmDBRemark_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_frmdbremark
-- ----------------------------

-- ----------------------------
-- Table structure for sys_frmdbver
-- ----------------------------
DROP TABLE IF EXISTS `sys_frmdbver`;
CREATE TABLE `sys_frmdbver`  (
                                 `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                 `FrmID` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                 `RefPKVal` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '主键值',
                                 `ChangeFields` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '修改的字段',
                                 `ChangeNum` int(11) NULL DEFAULT 0 COMMENT '修改的字段数量',
                                 `TrackID` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'TrackID',
                                 `RecNo` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                                 `RecName` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '用户名',
                                 `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录时间',
                                 `Ver` int(11) NULL DEFAULT 0 COMMENT '版本号',
                                 `KeyOfEn` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '章节字段有效',
                                 PRIMARY KEY (`MyPK`) USING BTREE,
                                 INDEX `Sys_FrmDBVer_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_frmdbver
-- ----------------------------

-- ----------------------------
-- Table structure for sys_frmeledb
-- ----------------------------
DROP TABLE IF EXISTS `sys_frmeledb`;
CREATE TABLE `sys_frmeledb`  (
                                 `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                 `FK_MapData` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'FK_MapData',
                                 `EleID` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'EleID',
                                 `RefPKVal` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'RefPKVal',
                                 `FID` int(11) NULL DEFAULT 0 COMMENT 'FID',
                                 `Tag1` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag1',
                                 `Tag2` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag2',
                                 `Tag3` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag3',
                                 `Tag4` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag4',
                                 `Tag5` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag5',
                                 `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
                                 PRIMARY KEY (`MyPK`) USING BTREE,
                                 INDEX `Sys_FrmEleDB_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_frmeledb
-- ----------------------------

-- ----------------------------
-- Table structure for sys_frmevent
-- ----------------------------
DROP TABLE IF EXISTS `sys_frmevent`;
CREATE TABLE `sys_frmevent`  (
                                 `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                 `EventSource` int(11) NULL DEFAULT 0 COMMENT '事件类型',
                                 `EventID` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '事件标记',
                                 `RefFlowNo` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '关联的流程编号',
                                 `RefPKVal` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '关联主键',
                                 `FrmID` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                 `FlowNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                                 `NodeID` int(11) NULL DEFAULT 0 COMMENT '节点ID',
                                 `EventDoType` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '事件执行类型',
                                 `EventDoTypeT` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '事件执行类型T',
                                 `FK_DBSrc` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据源',
                                 `DoDoc` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '执行内容',
                                 `MsgOK` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '成功执行提示',
                                 `MsgError` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '异常信息提示',
                                 `MsgCtrl` int(11) NULL DEFAULT 0 COMMENT '消息发送控制',
                                 `MailEnable` int(11) NULL DEFAULT 1 COMMENT '是否启用邮件发送？(如果启用就要设置邮件模版，支持ccflow表达式。)',
                                 `MailTitle` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '邮件标题模版',
                                 `MailDoc` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '邮件内容模版',
                                 `SMSEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用短信发送？(如果启用就要设置短信模版，支持ccflow表达式。)',
                                 `SMSDoc` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '短信内容模版',
                                 `MobilePushEnable` int(11) NULL DEFAULT 1 COMMENT '是否推送到手机、pad端。',
                                 `RequestMethod` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '请求模式',
                                 `ParaMoel` int(11) NULL DEFAULT 0 COMMENT '参数模式',
                                 `ParaDocs` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '自定义数据内容',
                                 `ParaDTModel` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据格式',
                                 `PostDoc` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'POST内容',
                                 `HeaderDoc` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Header内容',
                                 `TestParas` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '测试数据',
                                 `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
                                 PRIMARY KEY (`MyPK`) USING BTREE,
                                 INDEX `Sys_FrmEvent_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_frmevent
-- ----------------------------

-- ----------------------------
-- Table structure for sys_frmimg
-- ----------------------------
DROP TABLE IF EXISTS `sys_frmimg`;
CREATE TABLE `sys_frmimg`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `FK_MapData` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                               `KeyOfEn` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                               `ImgAppType` int(11) NULL DEFAULT 0 COMMENT '应用类型',
                               `UIWidth` float(11, 2) NULL DEFAULT 0.00 COMMENT '宽度',
  `UIHeight` float(11, 2) NULL DEFAULT 0.00 COMMENT '高度',
  `ImgURL` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'ImgURL',
  `ImgPath` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'ImgPath',
  `LinkURL` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'LinkURL',
  `LinkTarget` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'LinkTarget',
  `GUID` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'GUID',
  `Tag0` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '参数',
  `ImgSrcType` int(11) NULL DEFAULT 0 COMMENT '图片来源0=本地,1=URL',
  `IsEdit` int(11) NULL DEFAULT 0 COMMENT '是否可以编辑',
  `Name` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '中文名称',
  `EnPK` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '英文名称',
  `ColSpan` int(11) NULL DEFAULT 0 COMMENT '单元格数量',
  `LabelColSpan` int(11) NULL DEFAULT 1 COMMENT '文本单元格数量',
  `RowSpan` int(11) NULL DEFAULT 1 COMMENT '行数',
  `GroupID` int(11) NULL DEFAULT 0 COMMENT '显示的分组',
  `GroupIDText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '显示的分组',
  PRIMARY KEY (`MyPK`) USING BTREE,
  INDEX `Sys_FrmImg_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_frmimg
-- ----------------------------

-- ----------------------------
-- Table structure for sys_frmimgath
-- ----------------------------
DROP TABLE IF EXISTS `sys_frmimgath`;
CREATE TABLE `sys_frmimgath`  (
                                  `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                  `FK_MapData` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                  `CtrlID` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '控件ID',
                                  `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '中文名称',
                                  `IsEdit` int(11) NULL DEFAULT 1 COMMENT '是否可编辑',
                                  `IsRequired` int(11) NULL DEFAULT 0 COMMENT '是否必填项',
                                  `GUID` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'GUID',
                                  `H` float(11, 2) NULL DEFAULT 200.00 COMMENT 'H',
  `W` float(11, 2) NULL DEFAULT 160.00 COMMENT 'W',
  `GroupID` int(11) NULL DEFAULT 0 COMMENT '显示的分组',
  `GroupIDText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '显示的分组',
  `ColSpan` int(11) NULL DEFAULT 0 COMMENT '单元格数量',
  `LabelColSpan` int(11) NULL DEFAULT 1 COMMENT '文本单元格数量',
  `RowSpan` int(11) NULL DEFAULT 1 COMMENT '行数',
  PRIMARY KEY (`MyPK`) USING BTREE,
  INDEX `Sys_FrmImgAth_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_frmimgath
-- ----------------------------

-- ----------------------------
-- Table structure for sys_frmimgathdb
-- ----------------------------
DROP TABLE IF EXISTS `sys_frmimgathdb`;
CREATE TABLE `sys_frmimgathdb`  (
                                    `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                    `FK_MapData` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                    `FK_FrmImgAth` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图片附件编号',
                                    `RefPKVal` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '实体主键',
                                    `FileFullName` varchar(700) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '文件全路径',
                                    `FileName` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                    `FileExts` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '扩展名',
                                    `FileSize` float(11, 2) NULL DEFAULT 0.00 COMMENT '文件大小',
  `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录日期',
  `Rec` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
  `RecName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人名字',
  `MyNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '备注',
  PRIMARY KEY (`MyPK`) USING BTREE,
  INDEX `Sys_FrmImgAthDB_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_frmimgathdb
-- ----------------------------

-- ----------------------------
-- Table structure for sys_frmprintdb
-- ----------------------------
DROP TABLE IF EXISTS `sys_frmprintdb`;
CREATE TABLE `sys_frmprintdb`  (
                                   `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                   `FrmID` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                   `FrmName` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单名称',
                                   `WorkID` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '实例ID',
                                   `FrmPrintTemplateID` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '模板ID',
                                   `FrmPrintTemplateName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '模板名称',
                                   `RTFFileName` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '文件名称',
                                   `RecNo` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '打印人ID',
                                   `RecName` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '打印人名称',
                                   `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '打印日期',
                                   `FileExt` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '文件后缀',
                                   `State` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '状态',
                                   PRIMARY KEY (`MyPK`) USING BTREE,
                                   INDEX `Sys_FrmPrintDB_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_frmprintdb
-- ----------------------------

-- ----------------------------
-- Table structure for sys_frmprinttemplate
-- ----------------------------
DROP TABLE IF EXISTS `sys_frmprinttemplate`;
CREATE TABLE `sys_frmprinttemplate`  (
                                         `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                         `FrmID` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                         `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '模板名称',
                                         `TemplateFileModel` int(11) NULL DEFAULT 0 COMMENT '模版模式',
                                         `PrintFileType` int(11) NULL DEFAULT 0 COMMENT '生成的文件类型',
                                         `TempFilePath` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '模板路径',
                                         `NodeID` int(11) NULL DEFAULT 0 COMMENT '节点ID',
                                         `FlowNo` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '流程编号',
                                         `FileModel` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '模板类型',
                                         `PrintOpenModel` int(11) NULL DEFAULT 0 COMMENT '生成的文件打开方式',
                                         `AthSaveWay` int(11) NULL DEFAULT 0 COMMENT '实例的保存方式',
                                         `QRModel` int(11) NULL DEFAULT 0 COMMENT '二维码生成方式',
                                         `IsEnable` int(11) NULL DEFAULT 1 COMMENT '是否启用?',
                                         `Idx` int(11) NULL DEFAULT 0 COMMENT 'Idx',
                                         `AtPara` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'AtPara',
                                         PRIMARY KEY (`MyPK`) USING BTREE,
                                         INDEX `Sys_FrmPrintTemplate_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_frmprinttemplate
-- ----------------------------

-- ----------------------------
-- Table structure for sys_frmprinttemplatedbsrc
-- ----------------------------
DROP TABLE IF EXISTS `sys_frmprinttemplatedbsrc`;
CREATE TABLE `sys_frmprinttemplatedbsrc`  (
                                              `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                              `FrmID` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                              `FrmName` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单名称',
                                              `FrmPrintTemplateID` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '模板ID',
                                              `DBTypeID` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据源类型ID',
                                              `DBTypeName` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型名称',
                                              `FrmRefPKModel` int(11) NULL DEFAULT 0 COMMENT '关联主键',
                                              `FrmRefPKAttrKey` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '主键(宿主表的字段)',
                                              `FrmRefPKAttrName` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '主键名称',
                                              `RefFrmID` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '单据/实体ID',
                                              `RefFrmName` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '单据/实体名称',
                                              `DBSrc` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据源',
                                              `SQLSelect` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '查询表达式',
                                              `Idx` int(11) NULL DEFAULT 0 COMMENT 'Idx',
                                              `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
                                              PRIMARY KEY (`MyPK`) USING BTREE,
                                              INDEX `Sys_FrmPrintTemplateDBSrc_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_frmprinttemplatedbsrc
-- ----------------------------

-- ----------------------------
-- Table structure for sys_frmrb
-- ----------------------------
DROP TABLE IF EXISTS `sys_frmrb`;
CREATE TABLE `sys_frmrb`  (
                              `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                              `FK_MapData` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                              `KeyOfEn` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '字段',
                              `EnumKey` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '枚举值',
                              `Lab` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标签',
                              `IntKey` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'IntKey',
                              `UIIsEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
                              `Script` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '要执行的脚本',
                              `FieldsCfg` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '配置信息@FieldName=Sta',
                              `SetVal` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '设置的值',
                              `Tip` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '选择后提示的信息',
                              `AtPara` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'AtPara',
                              PRIMARY KEY (`MyPK`) USING BTREE,
                              INDEX `Sys_FrmRB_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_frmrb
-- ----------------------------

-- ----------------------------
-- Table structure for sys_frmsln
-- ----------------------------
DROP TABLE IF EXISTS `sys_frmsln`;
CREATE TABLE `sys_frmsln`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `FK_Flow` varchar(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                               `FK_Node` int(11) NULL DEFAULT 0 COMMENT '节点',
                               `FK_MapData` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                               `KeyOfEn` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '字段',
                               `Name` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '字段名',
                               `EleType` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型',
                               `UIIsEnable` int(11) NULL DEFAULT 1 COMMENT '是否可用',
                               `UIVisible` int(11) NULL DEFAULT 1 COMMENT '是否可见',
                               `IsSigan` int(11) NULL DEFAULT 0 COMMENT '是否签名',
                               `IsNotNull` int(11) NULL DEFAULT 0 COMMENT '是否为空',
                               `RegularExp` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '正则表达式',
                               `IsWriteToFlowTable` int(11) NULL DEFAULT 0 COMMENT '是否写入流程表',
                               `IsWriteToGenerWorkFlow` int(11) NULL DEFAULT 0 COMMENT '是否写入流程注册表',
                               `DefVal` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '默认值',
                               PRIMARY KEY (`MyPK`) USING BTREE,
                               INDEX `Sys_FrmSln_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_frmsln
-- ----------------------------

-- ----------------------------
-- Table structure for sys_glovar
-- ----------------------------
DROP TABLE IF EXISTS `sys_glovar`;
CREATE TABLE `sys_glovar`  (
                               `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '键',
                               `Name` varchar(120) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                               `Val` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '值',
                               `GroupKey` varchar(120) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '分组值',
                               `Note` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '说明',
                               `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序号',
                               PRIMARY KEY (`No`) USING BTREE,
                               INDEX `Sys_GloVar_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_glovar
-- ----------------------------
INSERT INTO `sys_glovar` VALUES ('0', '选择系统约定默认值', NULL, 'DefVal', NULL, 0);
INSERT INTO `sys_glovar` VALUES ('@FK_ND', '当前年度', NULL, 'DefVal', NULL, 0);
INSERT INTO `sys_glovar` VALUES ('@FK_YF', '当前月份', NULL, 'DefVal', NULL, 0);
INSERT INTO `sys_glovar` VALUES ('@WebUser.DeptLeader', '部门领导DeptLeader', NULL, 'DefVal', NULL, 0);
INSERT INTO `sys_glovar` VALUES ('@WebUser.EmpLeader', '直属领导EmpLeader', NULL, 'DefVal', NULL, 0);
INSERT INTO `sys_glovar` VALUES ('@WebUser.FK_Dept', '登录人员部门编号', NULL, 'DefVal', NULL, 0);
INSERT INTO `sys_glovar` VALUES ('@WebUser.FK_DeptFullName', '登录人员部门全称', NULL, 'DefVal', NULL, 0);
INSERT INTO `sys_glovar` VALUES ('@WebUser.FK_DeptName', '登录人员部门名称', NULL, 'DefVal', NULL, 0);
INSERT INTO `sys_glovar` VALUES ('@WebUser.Name', '登录人员名称', NULL, 'DefVal', NULL, 0);
INSERT INTO `sys_glovar` VALUES ('@WebUser.No', '登录人员账号', NULL, 'DefVal', NULL, 0);
INSERT INTO `sys_glovar` VALUES ('@WebUser.OrgName', '登录人员组织名称', NULL, 'DefVal', NULL, 0);
INSERT INTO `sys_glovar` VALUES ('@WebUser.OrgNo', '登录人员组织', NULL, 'DefVal', NULL, 0);
INSERT INTO `sys_glovar` VALUES ('@yyyy年MM月dd日', '当前日期(yyyy年MM月dd日)', NULL, 'DefVal', NULL, 0);
INSERT INTO `sys_glovar` VALUES ('@yyyy年MM月dd日HH时mm分', '当前日期(yyyy年MM月dd日HH时mm分)', NULL, 'DefVal', NULL, 0);
INSERT INTO `sys_glovar` VALUES ('@yy年MM月dd日', '当前日期(yy年MM月dd日)', NULL, 'DefVal', NULL, 0);
INSERT INTO `sys_glovar` VALUES ('@yy年MM月dd日HH时mm分', '当前日期(yy年MM月dd日HH时mm分)', NULL, 'DefVal', NULL, 0);

-- ----------------------------
-- Table structure for sys_groupenstemplate
-- ----------------------------
DROP TABLE IF EXISTS `sys_groupenstemplate`;
CREATE TABLE `sys_groupenstemplate`  (
                                         `OID` int(11) NOT NULL,
                                         `EnName` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表称',
                                         `Name` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '报表名',
                                         `EnsName` varchar(90) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '报表类名',
                                         `OperateCol` varchar(90) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '操作属性',
                                         `Attrs` varchar(90) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '运算属性',
                                         `Rec` varchar(90) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                                         PRIMARY KEY (`OID`) USING BTREE,
                                         INDEX `Sys_GroupEnsTemplate_OID`(`OID`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_groupenstemplate
-- ----------------------------

-- ----------------------------
-- Table structure for sys_groupfield
-- ----------------------------
DROP TABLE IF EXISTS `sys_groupfield`;
CREATE TABLE `sys_groupfield`  (
                                   `OID` int(11) NOT NULL,
                                   `Lab` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标签',
                                   `FrmID` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                   `CtrlType` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '控件类型',
                                   `CtrlID` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '控件ID',
                                   `IsZDPC` int(11) NULL DEFAULT 0 COMMENT '是否折叠(PC)',
                                   `IsZDMobile` int(11) NULL DEFAULT 0 COMMENT '是否折叠(Mobile)',
                                   `ShowType` int(11) NULL DEFAULT 0 COMMENT '分组显示模式',
                                   `ParentOID` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '父级',
                                   `Icon` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图标',
                                   `Idx` int(11) NULL DEFAULT 99 COMMENT '顺序号',
                                   `GUID` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'GUID',
                                   `Show46Col` int(11) NULL DEFAULT 0 COMMENT '显示46列',
                                   `AtPara` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'AtPara',
                                   `NameFT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '繁体',
                                   `NameEN` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '英文',
                                   `NameJA` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '日文',
                                   `NameVI` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '越南',
                                   PRIMARY KEY (`OID`) USING BTREE,
                                   INDEX `Sys_GroupField_OID`(`OID`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_groupfield
-- ----------------------------
INSERT INTO `sys_groupfield` VALUES (100, '填写请假申请单', 'ND101', '', '', 0, 0, 0, '', '', 1, '', 0, '', '', '', '', '');
INSERT INTO `sys_groupfield` VALUES (101, '流程信息', 'ND1Rpt', '', '', 0, 0, 0, '', '', 2, '', 0, '', '', '', '', '');
INSERT INTO `sys_groupfield` VALUES (102, '填写请假申请单', 'ND102', '', '', 0, 0, 0, '', '', 1, '', 0, '', '', '', '', '');
INSERT INTO `sys_groupfield` VALUES (103, '部门经理审批', 'ND102', '', '', 0, 0, 0, '', '', 2, '', 0, '', '', '', '', '');
INSERT INTO `sys_groupfield` VALUES (104, '填写请假申请单', 'ND103', '', '', 0, 0, 0, '', '', 1, '', 0, '', '', '', '', '');
INSERT INTO `sys_groupfield` VALUES (105, '部门经理审批', 'ND103', '', '', 0, 0, 0, '', '', 2, '', 0, '', '', '', '', '');
INSERT INTO `sys_groupfield` VALUES (106, '总经理审批', 'ND103', '', '', 0, 0, 0, '', '', 3, '', 0, '', '', '', '', '');
INSERT INTO `sys_groupfield` VALUES (107, '填写请假申请单', 'ND104', '', '', 0, 0, 0, '', '', 1, '', 0, '', '', '', '', '');
INSERT INTO `sys_groupfield` VALUES (108, '部门经理审批', 'ND104', '', '', 0, 0, 0, '', '', 2, '', 0, '', '', '', '', '');
INSERT INTO `sys_groupfield` VALUES (109, '总经理审批', 'ND104', '', '', 0, 0, 0, '', '', 3, '', 0, '', '', '', '', '');

-- ----------------------------
-- Table structure for sys_job
-- ----------------------------
DROP TABLE IF EXISTS `sys_job`;
CREATE TABLE `sys_job`  (
                            `job_id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '任务ID',
                            `job_name` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL DEFAULT '' COMMENT '任务名称',
                            `job_group` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL DEFAULT 'DEFAULT' COMMENT '任务组名',
                            `invoke_target` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '调用目标字符串',
                            `cron_expression` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'cron执行表达式',
                            `misfire_policy` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '3' COMMENT '计划执行错误策略（1立即执行 2执行一次 3放弃执行）',
                            `concurrent` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '1' COMMENT '是否并发执行（0允许 1禁止）',
                            `status` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '状态（0正常 1暂停）',
                            `create_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '创建者',
                            `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
                            `update_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '更新者',
                            `update_time` datetime NULL DEFAULT NULL COMMENT '更新时间',
                            `remark` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '备注信息',
                            PRIMARY KEY (`job_id`, `job_name`, `job_group`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 4 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '定时任务调度表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_job
-- ----------------------------
INSERT INTO `sys_job` VALUES (1, '系统默认（无参）', 'DEFAULT', 'ryTask.ryNoParams', '0/10 * * * * ?', '3', '1', '1', 'admin', '2025-04-18 10:20:50', '', NULL, '');
INSERT INTO `sys_job` VALUES (2, '系统默认（有参）', 'DEFAULT', 'ryTask.ryParams(\'ry\')', '0/15 * * * * ?', '3', '1', '1', 'admin', '2025-04-18 10:20:50', '', NULL, '');
INSERT INTO `sys_job` VALUES (3, '系统默认（多参）', 'DEFAULT', 'ryTask.ryMultipleParams(\'ry\', true, 2000L, 316.50D, 100)', '0/20 * * * * ?', '3', '1', '1', 'admin', '2025-04-18 10:20:50', '', NULL, '');

-- ----------------------------
-- Table structure for sys_job_log
-- ----------------------------
DROP TABLE IF EXISTS `sys_job_log`;
CREATE TABLE `sys_job_log`  (
                                `job_log_id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '任务日志ID',
                                `job_name` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '任务名称',
                                `job_group` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '任务组名',
                                `invoke_target` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '调用目标字符串',
                                `job_message` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '日志信息',
                                `status` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '执行状态（0正常 1失败）',
                                `exception_info` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '异常信息',
                                `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
                                PRIMARY KEY (`job_log_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '定时任务调度日志表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_job_log
-- ----------------------------

-- ----------------------------
-- Table structure for sys_logininfor
-- ----------------------------
DROP TABLE IF EXISTS `sys_logininfor`;
CREATE TABLE `sys_logininfor`  (
                                   `info_id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '访问ID',
                                   `user_name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '用户账号',
                                   `ipaddr` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '登录IP地址',
                                   `login_location` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '登录地点',
                                   `browser` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '浏览器类型',
                                   `os` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '操作系统',
                                   `status` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '登录状态（0成功 1失败）',
                                   `msg` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '提示消息',
                                   `login_time` datetime NULL DEFAULT NULL COMMENT '访问时间',
                                   PRIMARY KEY (`info_id`) USING BTREE,
                                   INDEX `idx_sys_logininfor_s`(`status`) USING BTREE,
                                   INDEX `idx_sys_logininfor_lt`(`login_time`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 127 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '系统访问记录' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_logininfor
-- ----------------------------
INSERT INTO `sys_logininfor` VALUES (100, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '登录成功', '2025-04-18 10:26:34');
INSERT INTO `sys_logininfor` VALUES (101, 'admin', '127.0.0.1', '内网IP', 'Chrome 12', 'Windows 10', '1', '用户不存在/密码错误', '2025-04-19 13:59:11');
INSERT INTO `sys_logininfor` VALUES (102, 'admin', '127.0.0.1', '内网IP', 'Chrome 12', 'Windows 10', '0', '登录成功', '2025-04-19 13:59:23');
INSERT INTO `sys_logininfor` VALUES (103, 'admin', '127.0.0.1', '内网IP', 'Chrome 12', 'Windows 10', '1', '用户不存在/密码错误', '2025-04-19 14:33:20');
INSERT INTO `sys_logininfor` VALUES (104, 'admin', '127.0.0.1', '内网IP', 'Chrome 12', 'Windows 10', '0', '登录成功', '2025-04-19 14:33:32');
INSERT INTO `sys_logininfor` VALUES (105, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '1', '用户不存在/密码错误', '2025-04-19 15:47:31');
INSERT INTO `sys_logininfor` VALUES (106, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '登录成功', '2025-04-19 15:47:41');
INSERT INTO `sys_logininfor` VALUES (107, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '退出成功', '2025-04-19 15:55:41');
INSERT INTO `sys_logininfor` VALUES (108, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '1', '用户不存在/密码错误', '2025-04-19 15:55:46');
INSERT INTO `sys_logininfor` VALUES (109, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '1', '验证码错误', '2025-04-19 15:55:55');
INSERT INTO `sys_logininfor` VALUES (110, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '登录成功', '2025-04-19 15:56:00');
INSERT INTO `sys_logininfor` VALUES (111, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '退出成功', '2025-04-19 15:57:45');
INSERT INTO `sys_logininfor` VALUES (112, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '1', '用户不存在/密码错误', '2025-04-19 15:57:51');
INSERT INTO `sys_logininfor` VALUES (113, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '1', '用户不存在/密码错误', '2025-04-19 15:58:29');
INSERT INTO `sys_logininfor` VALUES (114, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '1', '用户不存在/密码错误', '2025-04-19 15:58:41');
INSERT INTO `sys_logininfor` VALUES (115, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '登录成功', '2025-04-19 16:04:38');
INSERT INTO `sys_logininfor` VALUES (116, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '登录成功', '2025-04-19 20:29:20');
INSERT INTO `sys_logininfor` VALUES (117, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '退出成功', '2025-04-19 20:29:33');
INSERT INTO `sys_logininfor` VALUES (118, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '登录成功', '2025-04-19 20:29:46');
INSERT INTO `sys_logininfor` VALUES (119, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '退出成功', '2025-04-19 20:30:36');
INSERT INTO `sys_logininfor` VALUES (120, 'yuwen', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '登录成功', '2025-04-19 20:30:45');
INSERT INTO `sys_logininfor` VALUES (121, 'yuwen', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '退出成功', '2025-04-19 20:30:59');
INSERT INTO `sys_logininfor` VALUES (122, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '登录成功', '2025-04-19 20:31:18');
INSERT INTO `sys_logininfor` VALUES (123, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '退出成功', '2025-04-19 20:32:08');
INSERT INTO `sys_logininfor` VALUES (124, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '登录成功', '2025-04-19 20:36:26');
INSERT INTO `sys_logininfor` VALUES (125, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '登录成功', '2025-04-19 23:15:07');
INSERT INTO `sys_logininfor` VALUES (126, 'admin', '127.0.0.1', '内网IP', 'Chrome 13', 'Windows 10', '0', '登录成功', '2025-04-19 23:54:53');

-- ----------------------------
-- Table structure for sys_mapattr
-- ----------------------------
DROP TABLE IF EXISTS `sys_mapattr`;
CREATE TABLE `sys_mapattr`  (
                                `MyPK` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
                                `FK_MapData` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                `KeyOfEn` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                `Name` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                `DefVal` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL,
                                `DefValType` int(11) NULL DEFAULT 1 COMMENT '默认值类型',
                                `UIContralType` int(11) NULL DEFAULT 0 COMMENT '控件',
                                `MyDataType` int(11) NULL DEFAULT 1 COMMENT '数据类型',
                                `LGType` int(11) NULL DEFAULT 0 COMMENT '逻辑类型',
                                `UIWidth` float(11, 2) NULL DEFAULT 100.00 COMMENT '宽度',
  `UIHeight` float(11, 2) NULL DEFAULT 23.00 COMMENT '高度',
  `MinLen` int(11) NULL DEFAULT 0 COMMENT '最小长度',
  `MaxLen` int(11) NULL DEFAULT 300 COMMENT '最大长度',
  `UIBindKey` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '绑定的信息',
  `UIRefKey` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '绑定的Key',
  `UIRefKeyText` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '绑定的Text',
  `ExtIsSum` int(11) NULL DEFAULT 0 COMMENT '是否显示合计(对从表有效)',
  `UIVisible` int(11) NULL DEFAULT 1 COMMENT '是否可见',
  `UIIsEnable` int(11) NULL DEFAULT 1 COMMENT '是否启用',
  `UIIsLine` int(11) NULL DEFAULT 0 COMMENT '是否单独栏显示',
  `UIIsInput` int(11) NULL DEFAULT 0 COMMENT '是否必填字段',
  `TextModel` int(11) NULL DEFAULT 0 COMMENT 'TextModel',
  `IsSupperText` int(11) NULL DEFAULT 0 COMMENT '是否是大文本',
  `FontSize` int(11) NULL DEFAULT 0 COMMENT '字体大小',
  `IsSigan` int(11) NULL DEFAULT 0 COMMENT '签字？',
  `GUID` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'GUID',
  `EditType` int(11) NULL DEFAULT 0 COMMENT '编辑类型',
  `Tag` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL,
  `Tag1` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标识1',
  `Tag2` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
  `Tag3` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标识3',
  `Tip` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL,
  `ColSpan` int(11) NULL DEFAULT 1 COMMENT '单元格数量',
  `LabelColSpan` int(11) NULL DEFAULT 1 COMMENT '文本单元格数量',
  `RowSpan` int(11) NULL DEFAULT 1 COMMENT '行数',
  `GroupID` int(11) NULL DEFAULT 0 COMMENT '显示的分组',
  `IsEnableInAPP` int(11) NULL DEFAULT 1 COMMENT '是否在移动端中显示',
  `CSSCtrl` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'CSSCtrl自定义样式',
  `CSSLabel` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'CSSLabel标签样式',
  `Idx` int(11) NULL DEFAULT 0 COMMENT '序号',
  `ICON` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'ICON',
  `EnableAG` int(11) NULL DEFAULT 0 COMMENT '自动生成编号',
  `AGPrefixRule` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '编号前缀',
  `AGCustomPrefix` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '自定义前缀',
  `AGRule` int(11) NULL DEFAULT 1 COMMENT '编号规则',
  `ExtDefVal` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '系统默认值',
  `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
  `NameFT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '繁体',
  `NameEN` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '英文',
  `NameJA` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '日文',
  `NameVI` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '越南',
  `GroupIDText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '显示的分组',
  `CSSCtrlText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '自定义样式',
  `DefValText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '默认值(选中)',
  `RBShowModel` int(11) NULL DEFAULT 3 COMMENT '单选按钮的展现方式',
  `TagT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '组件类型',
  `MyFileName` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '模板',
  `MyFilePath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'MyFilePath',
  `MyFileExt` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'MyFileExt',
  `WebPath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'WebPath',
  `MyFileH` int(11) NULL DEFAULT 0 COMMENT 'MyFileH',
  `MyFileW` int(11) NULL DEFAULT 0 COMMENT 'MyFileW',
  `MyFileSize` float(11, 2) NULL DEFAULT 0.00 COMMENT 'MyFileSize',
  `NumMin` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '最小值',
  `NumMax` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '最大值',
  `NumStepLength` float(11, 2) NULL DEFAULT 1.00 COMMENT '步长',
  `NumScale` int(11) NULL DEFAULT 2 COMMENT '小数位数',
  `ExtDefValText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '系统默认值',
  `CSSLabelText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '标签样式',
  PRIMARY KEY (`MyPK`) USING BTREE,
  INDEX `Sys_MapAttr_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_mapattr
-- ----------------------------
INSERT INTO `sys_mapattr` VALUES ('ND101_CDT', 'ND101', 'CDT', '发起时间', '@RDT', 0, 0, 7, 0, 145.00, 23.00, 0, 300, '', '', '', 0, 0, 0, 0, 0, 0, 2, 0, 0, '', 1, '1', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1001, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND101_Dao', 'ND101', 'Dao', '到', '', 0, 0, 6, 0, 125.00, 23.00, 0, 10, '', '', '', 0, 1, 1, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1008, '0', 0, 'userNo', '', 1, '0', '@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND101_Emps', 'ND101', 'Emps', 'Emps', '', 0, 0, 1, 0, 100.00, 23.00, 0, 8000, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1003, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND101_FID', 'ND101', 'FID', 'FID', '0', 0, 0, 2, 0, 100.00, 23.00, 0, 300, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1000, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND101_FK_Dept', 'ND101', 'FK_Dept', '操作员部门', '', 0, 1, 1, 2, 100.00, 23.00, 0, 100, 'BP.Port.Depts', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1004, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND101_FK_NY', 'ND101', 'FK_NY', '年月', '', 0, 0, 1, 0, 100.00, 23.00, 0, 7, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1005, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND101_OID', 'ND101', 'OID', 'OID', '0', 0, 0, 2, 0, 100.00, 23.00, 0, 300, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 2, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 999, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND101_QingJiaRiQiCong', 'ND101', 'QingJiaRiQiCong', '请假日期从', '', 0, 0, 6, 0, 125.00, 23.00, 0, 10, '', '', '', 0, 1, 1, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1007, '0', 0, 'userNo', '', 1, '0', '@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND101_QingJiaTianShu', 'ND101', 'QingJiaTianShu', '请假天数', '0', 0, 0, 3, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 1, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1009, '0', 0, 'userNo', '', 1, '0', '@IsSum=0@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND101_QingJiaYuanYin', 'ND101', 'QingJiaYuanYin', '请假原因', '', 0, 0, 1, 0, 100.00, 123.00, 0, 50, '', '', '', 0, 1, 1, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 4, 1, 1, 100, 1, '0', '0', 1010, '0', 0, 'userNo', '', 1, '0', '@IsRichText=0@FontSize=12@IsSupperText=0', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND101_RDT', 'ND101', 'RDT', '更新时间', '@RDT', 0, 0, 7, 0, 145.00, 23.00, 0, 300, '', '', '', 0, 0, 0, 0, 0, 0, 2, 0, 0, '', 1, '1', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 999, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND101_Rec', 'ND101', 'Rec', '发起人', '@WebUser.No', 0, 0, 1, 0, 100.00, 23.00, 0, 32, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1002, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND101_ShenQingRen', 'ND101', 'ShenQingRen', '申请人', '@WebUser.Name', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1, '0', 0, 'userNo', '', 1, '0', '@IsRichText=0@FontSize=12@IsSupperText=0', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND101_ShenQingRenBuMen', 'ND101', 'ShenQingRenBuMen', '申请人部门', '@WebUser.DeptName', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 3, 1, 1, 100, 1, '0', '0', 3, '0', 0, 'userNo', '', 1, '0', '@FontSize=12@IsRichText=0@IsSupperText=0', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND101_ShenQingRiJi', 'ND101', 'ShenQingRiJi', '申请日期', '@RDT', 0, 0, 6, 0, 125.00, 23.00, 0, 10, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 2, '0', 0, 'userNo', '', 1, '0', '@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND101_Title', 'ND101', 'Title', '标题', '', 0, 0, 1, 0, 251.00, 23.00, 0, 200, '', '', '', 0, 0, 1, 1, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', -1, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_BMJLSP_Checker', 'ND102', 'BMJLSP_Checker', '审核人', '@WebUser.No', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 1, '', 0, '', '', '', '', '', 1, 1, 1, 103, 1, '0', '0', 2, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_BMJLSP_Note', 'ND102', 'BMJLSP_Note', '审核意见', '', 0, 0, 1, 0, 100.00, 69.00, 0, 4000, '', '', '', 0, 1, 1, 1, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 4, 1, 1, 103, 1, '0', '0', 1, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_BMJLSP_RDT', 'ND102', 'BMJLSP_RDT', '审核日期', '@RDT', 0, 0, 7, 0, 145.00, 23.00, 0, 300, '', '', '', 0, 1, 0, 0, 0, 0, 2, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 103, 1, '0', '0', 3, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_CDT', 'ND102', 'CDT', '发起时间', '', 0, 0, 7, 0, 145.00, 23.00, 0, 20, '', '', '', 0, 0, 0, 0, 0, 0, 1, 0, 0, '', 1, '1', '', '', '', '', 1, 1, 1, 102, 1, '0', '0', 1001, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_Dao', 'ND102', 'Dao', '到', '', 0, 0, 6, 0, 125.00, 23.00, 0, 10, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 102, 1, '0', '0', 1008, '0', 0, 'userNo', '', 1, '0', '@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_Emps', 'ND102', 'Emps', 'Emps', '', 0, 0, 1, 0, 100.00, 23.00, 0, 8000, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 102, 1, '0', '0', 1003, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_FID', 'ND102', 'FID', 'FID', '0', 0, 0, 2, 0, 100.00, 23.00, 0, 300, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 102, 1, '0', '0', 1000, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_FK_Dept', 'ND102', 'FK_Dept', '操作员部门', '', 0, 1, 1, 2, 100.00, 23.00, 0, 100, 'BP.Port.Depts', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 102, 1, '0', '0', 1004, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_FK_NY', 'ND102', 'FK_NY', '年月', '', 0, 0, 1, 0, 100.00, 23.00, 0, 7, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 102, 1, '0', '0', 1005, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_OID', 'ND102', 'OID', 'OID', '0', 0, 0, 2, 0, 100.00, 23.00, 0, 300, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 2, '', '', '', '', '', 1, 1, 1, 102, 1, '0', '0', 999, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_QingJiaRiQiCong', 'ND102', 'QingJiaRiQiCong', '请假日期从', '', 0, 0, 6, 0, 125.00, 23.00, 0, 10, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 102, 1, '0', '0', 1007, '0', 0, 'userNo', '', 1, '0', '@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_QingJiaTianShu', 'ND102', 'QingJiaTianShu', '请假天数', '0', 0, 0, 3, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 102, 1, '0', '0', 1009, '0', 0, 'userNo', '', 1, '0', '@IsSum=0@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_QingJiaYuanYin', 'ND102', 'QingJiaYuanYin', '请假原因', '', 0, 0, 1, 0, 100.00, 123.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 4, 1, 1, 102, 1, '0', '0', 1010, '0', 0, 'userNo', '', 1, '0', '@IsRichText=0@FontSize=12@IsSupperText=0', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_RDT', 'ND102', 'RDT', '更新时间', '', 0, 0, 7, 0, 145.00, 23.00, 0, 20, '', '', '', 0, 0, 0, 0, 0, 0, 1, 0, 0, '', 1, '1', '', '', '', '', 1, 1, 1, 102, 1, '0', '0', 999, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_Rec', 'ND102', 'Rec', '发起人', '', 0, 0, 1, 0, 100.00, 23.00, 0, 32, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 102, 1, '0', '0', 1002, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_ShenQingRen', 'ND102', 'ShenQingRen', '申请人', '', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 102, 1, '0', '0', 1, '0', 0, 'userNo', '', 1, '0', '@IsRichText=0@FontSize=12@IsSupperText=0', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_ShenQingRenBuMen', 'ND102', 'ShenQingRenBuMen', '申请人部门', '', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 3, 1, 1, 102, 1, '0', '0', 3, '0', 0, 'userNo', '', 1, '0', '@FontSize=12@IsRichText=0@IsSupperText=0', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_ShenQingRiJi', 'ND102', 'ShenQingRiJi', '申请日期', '', 0, 0, 6, 0, 125.00, 23.00, 0, 10, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 102, 1, '0', '0', 2, '0', 0, 'userNo', '', 1, '0', '@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND102_Title', 'ND102', 'Title', '标题', '', 0, 0, 1, 0, 251.00, 23.00, 0, 200, '', '', '', 0, 0, 0, 1, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 102, 1, '0', '0', -1, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_BMJLSP_Checker', 'ND103', 'BMJLSP_Checker', '审核人', '', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 1, '', 0, '', '', '', '', '', 1, 1, 1, 105, 1, '0', '0', 2, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_BMJLSP_Note', 'ND103', 'BMJLSP_Note', '审核意见', '', 0, 0, 1, 0, 100.00, 69.00, 0, 4000, '', '', '', 0, 1, 0, 1, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 4, 1, 1, 105, 1, '0', '0', 1, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_BMJLSP_RDT', 'ND103', 'BMJLSP_RDT', '审核日期', '', 0, 0, 7, 0, 145.00, 23.00, 0, 20, '', '', '', 0, 1, 0, 0, 0, 0, 2, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 105, 1, '0', '0', 3, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_CDT', 'ND103', 'CDT', '发起时间', '', 0, 0, 7, 0, 145.00, 23.00, 0, 20, '', '', '', 0, 0, 0, 0, 0, 0, 1, 0, 0, '', 1, '1', '', '', '', '', 1, 1, 1, 104, 1, '0', '0', 1001, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_Dao', 'ND103', 'Dao', '到', '', 0, 0, 6, 0, 125.00, 23.00, 0, 10, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 104, 1, '0', '0', 1008, '0', 0, 'userNo', '', 1, '0', '@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_Emps', 'ND103', 'Emps', 'Emps', '', 0, 0, 1, 0, 100.00, 23.00, 0, 8000, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 104, 1, '0', '0', 1003, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_FID', 'ND103', 'FID', 'FID', '0', 0, 0, 2, 0, 100.00, 23.00, 0, 300, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 104, 1, '0', '0', 1000, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_FK_Dept', 'ND103', 'FK_Dept', '操作员部门', '', 0, 1, 1, 2, 100.00, 23.00, 0, 100, 'BP.Port.Depts', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 104, 1, '0', '0', 1004, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_FK_NY', 'ND103', 'FK_NY', '年月', '', 0, 0, 1, 0, 100.00, 23.00, 0, 7, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 104, 1, '0', '0', 1005, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_OID', 'ND103', 'OID', 'OID', '0', 0, 0, 2, 0, 100.00, 23.00, 0, 300, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 2, '', '', '', '', '', 1, 1, 1, 104, 1, '0', '0', 999, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_QingJiaRiQiCong', 'ND103', 'QingJiaRiQiCong', '请假日期从', '', 0, 0, 6, 0, 125.00, 23.00, 0, 10, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 104, 1, '0', '0', 1007, '0', 0, 'userNo', '', 1, '0', '@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_QingJiaTianShu', 'ND103', 'QingJiaTianShu', '请假天数', '0', 0, 0, 3, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 104, 1, '0', '0', 1009, '0', 0, 'userNo', '', 1, '0', '@IsSum=0@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_QingJiaYuanYin', 'ND103', 'QingJiaYuanYin', '请假原因', '', 0, 0, 1, 0, 100.00, 123.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 4, 1, 1, 104, 1, '0', '0', 1010, '0', 0, 'userNo', '', 1, '0', '@IsRichText=0@FontSize=12@IsSupperText=0', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_RDT', 'ND103', 'RDT', '更新时间', '', 0, 0, 7, 0, 145.00, 23.00, 0, 20, '', '', '', 0, 0, 0, 0, 0, 0, 1, 0, 0, '', 1, '1', '', '', '', '', 1, 1, 1, 104, 1, '0', '0', 999, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_Rec', 'ND103', 'Rec', '发起人', '', 0, 0, 1, 0, 100.00, 23.00, 0, 32, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 104, 1, '0', '0', 1002, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_ShenQingRen', 'ND103', 'ShenQingRen', '申请人', '', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 104, 1, '0', '0', 1, '0', 0, 'userNo', '', 1, '0', '@IsRichText=0@FontSize=12@IsSupperText=0', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_ShenQingRenBuMen', 'ND103', 'ShenQingRenBuMen', '申请人部门', '', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 3, 1, 1, 104, 1, '0', '0', 3, '0', 0, 'userNo', '', 1, '0', '@FontSize=12@IsRichText=0@IsSupperText=0', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_ShenQingRiJi', 'ND103', 'ShenQingRiJi', '申请日期', '', 0, 0, 6, 0, 125.00, 23.00, 0, 10, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 104, 1, '0', '0', 2, '0', 0, 'userNo', '', 1, '0', '@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_Title', 'ND103', 'Title', '标题', '', 0, 0, 1, 0, 251.00, 23.00, 0, 200, '', '', '', 0, 0, 0, 1, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 104, 1, '0', '0', -1, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_ZJLSP_Checker', 'ND103', 'ZJLSP_Checker', '审核人', '@WebUser.No', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 1, '', 0, '', '', '', '', '', 1, 1, 1, 106, 1, '0', '0', 2, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_ZJLSP_Note', 'ND103', 'ZJLSP_Note', '审核意见', '', 0, 0, 1, 0, 100.00, 69.00, 0, 4000, '', '', '', 0, 1, 1, 1, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 4, 1, 1, 106, 1, '0', '0', 1, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND103_ZJLSP_RDT', 'ND103', 'ZJLSP_RDT', '审核日期', '@RDT', 0, 0, 7, 0, 145.00, 23.00, 0, 300, '', '', '', 0, 1, 0, 0, 0, 0, 2, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 106, 1, '0', '0', 3, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_BMJLSP_Checker', 'ND104', 'BMJLSP_Checker', '审核人', '', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 1, '', 0, '', '', '', '', '', 1, 1, 1, 108, 1, '0', '0', 2, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_BMJLSP_Note', 'ND104', 'BMJLSP_Note', '审核意见', '', 0, 0, 1, 0, 100.00, 69.00, 0, 4000, '', '', '', 0, 1, 0, 1, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 4, 1, 1, 108, 1, '0', '0', 1, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_BMJLSP_RDT', 'ND104', 'BMJLSP_RDT', '审核日期', '', 0, 0, 7, 0, 145.00, 23.00, 0, 20, '', '', '', 0, 1, 0, 0, 0, 0, 2, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 108, 1, '0', '0', 3, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_CDT', 'ND104', 'CDT', '发起时间', '', 0, 0, 7, 0, 145.00, 23.00, 0, 20, '', '', '', 0, 0, 0, 0, 0, 0, 1, 0, 0, '', 1, '1', '', '', '', '', 1, 1, 1, 107, 1, '0', '0', 1001, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_Dao', 'ND104', 'Dao', '到', '', 0, 0, 6, 0, 125.00, 23.00, 0, 10, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 107, 1, '0', '0', 1008, '0', 0, 'userNo', '', 1, '0', '@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_Emps', 'ND104', 'Emps', 'Emps', '', 0, 0, 1, 0, 100.00, 23.00, 0, 8000, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 107, 1, '0', '0', 1003, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_FID', 'ND104', 'FID', 'FID', '0', 0, 0, 2, 0, 100.00, 23.00, 0, 300, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 107, 1, '0', '0', 1000, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_FK_Dept', 'ND104', 'FK_Dept', '操作员部门', '', 0, 1, 1, 2, 100.00, 23.00, 0, 100, 'BP.Port.Depts', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 107, 1, '0', '0', 1004, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_FK_NY', 'ND104', 'FK_NY', '年月', '', 0, 0, 1, 0, 100.00, 23.00, 0, 7, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 107, 1, '0', '0', 1005, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_OID', 'ND104', 'OID', 'OID', '0', 0, 0, 2, 0, 100.00, 23.00, 0, 300, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 2, '', '', '', '', '', 1, 1, 1, 107, 1, '0', '0', 999, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_QingJiaRiQiCong', 'ND104', 'QingJiaRiQiCong', '请假日期从', '', 0, 0, 6, 0, 125.00, 23.00, 0, 10, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 107, 1, '0', '0', 1007, '0', 0, 'userNo', '', 1, '0', '@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_QingJiaTianShu', 'ND104', 'QingJiaTianShu', '请假天数', '0', 0, 0, 3, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 107, 1, '0', '0', 1009, '0', 0, 'userNo', '', 1, '0', '@IsSum=0@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_QingJiaYuanYin', 'ND104', 'QingJiaYuanYin', '请假原因', '', 0, 0, 1, 0, 100.00, 123.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 4, 1, 1, 107, 1, '0', '0', 1010, '0', 0, 'userNo', '', 1, '0', '@IsRichText=0@FontSize=12@IsSupperText=0', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_RDT', 'ND104', 'RDT', '更新时间', '', 0, 0, 7, 0, 145.00, 23.00, 0, 20, '', '', '', 0, 0, 0, 0, 0, 0, 1, 0, 0, '', 1, '1', '', '', '', '', 1, 1, 1, 107, 1, '0', '0', 999, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_Rec', 'ND104', 'Rec', '发起人', '', 0, 0, 1, 0, 100.00, 23.00, 0, 32, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 107, 1, '0', '0', 1002, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_ShenQingRen', 'ND104', 'ShenQingRen', '申请人', '', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 107, 1, '0', '0', 1, '0', 0, 'userNo', '', 1, '0', '@IsRichText=0@FontSize=12@IsSupperText=0', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_ShenQingRenBuMen', 'ND104', 'ShenQingRenBuMen', '申请人部门', '', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 3, 1, 1, 107, 1, '0', '0', 3, '0', 0, 'userNo', '', 1, '0', '@FontSize=12@IsRichText=0@IsSupperText=0', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_ShenQingRiJi', 'ND104', 'ShenQingRiJi', '申请日期', '', 0, 0, 6, 0, 125.00, 23.00, 0, 10, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 107, 1, '0', '0', 2, '0', 0, 'userNo', '', 1, '0', '@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_Title', 'ND104', 'Title', '标题', '', 0, 0, 1, 0, 251.00, 23.00, 0, 200, '', '', '', 0, 0, 0, 1, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 107, 1, '0', '0', -1, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_ZJLSP_Checker', 'ND104', 'ZJLSP_Checker', '审核人', '', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 1, '', 0, '', '', '', '', '', 1, 1, 1, 109, 1, '0', '0', 2, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_ZJLSP_Note', 'ND104', 'ZJLSP_Note', '审核意见', '', 0, 0, 1, 0, 100.00, 69.00, 0, 4000, '', '', '', 0, 1, 0, 1, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 4, 1, 1, 109, 1, '0', '0', 1, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND104_ZJLSP_RDT', 'ND104', 'ZJLSP_RDT', '审核日期', '', 0, 0, 7, 0, 145.00, 23.00, 0, 20, '', '', '', 0, 1, 0, 0, 0, 0, 2, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 109, 1, '0', '0', 3, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_AtPara', 'ND1Rpt', 'AtPara', '参数', '', 1, 0, 1, 0, 100.00, 23.00, 0, 4000, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 103, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_BillNo', 'ND1Rpt', 'BillNo', '单据编号', '', 1, 0, 1, 0, 100.00, 23.00, 0, 100, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 103, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_BMJLSP_Checker', 'ND1Rpt', 'BMJLSP_Checker', '审核人', '', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 1, '', 0, '', '', '', '', '', 1, 1, 1, 103, 1, '0', '0', 2, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_BMJLSP_Note', 'ND1Rpt', 'BMJLSP_Note', '审核意见', '', 0, 0, 1, 0, 100.00, 69.00, 0, 4000, '', '', '', 0, 1, 0, 1, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 4, 1, 1, 103, 1, '0', '0', 1, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_BMJLSP_RDT', 'ND1Rpt', 'BMJLSP_RDT', '审核日期', '', 0, 0, 7, 0, 145.00, 23.00, 0, 20, '', '', '', 0, 1, 0, 0, 0, 0, 2, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 103, 1, '0', '0', 3, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_CDT', 'ND1Rpt', 'CDT', '活动时间', '', 0, 0, 7, 0, 145.00, 23.00, 0, 20, '', '', '', 0, 0, 0, 0, 0, 0, 1, 0, 0, '', 1, '1', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1001, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_Dao', 'ND1Rpt', 'Dao', '到', '', 0, 0, 6, 0, 125.00, 23.00, 0, 10, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1008, '0', 0, 'userNo', '', 1, '0', '@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_Emps', 'ND1Rpt', 'Emps', '参与者', '', 0, 0, 1, 0, 100.00, 23.00, 0, 8000, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1003, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_FID', 'ND1Rpt', 'FID', 'FID', '0', 0, 0, 2, 0, 100.00, 23.00, 0, 300, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1000, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_FK_Dept', 'ND1Rpt', 'FK_Dept', '操作员部门', '', 0, 0, 1, 0, 100.00, 23.00, 0, 100, 'BP.Port.Depts', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 101, 1, '0', '0', 1004, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_FK_DeptName', 'ND1Rpt', 'FK_DeptName', '操作员部门名称', '', 1, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 103, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_FK_NY', 'ND1Rpt', 'FK_NY', '年月', '', 0, 0, 1, 0, 100.00, 23.00, 0, 7, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 101, 1, '0', '0', 1005, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_FlowDaySpan', 'ND1Rpt', 'FlowDaySpan', '流程时长(天)', '0', 1, 0, 3, 0, 100.00, 23.00, 0, 300, '', '', '', 0, 1, 1, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 101, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_FlowEmps', 'ND1Rpt', 'FlowEmps', '参与人', '', 1, 0, 1, 0, 100.00, 23.00, 0, 1000, '', '', '', 0, 1, 0, 1, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 101, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_FlowEnder', 'ND1Rpt', 'FlowEnder', '结束人', '', 1, 0, 1, 0, 100.00, 23.00, 0, 100, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 101, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_FlowEnderRDT', 'ND1Rpt', 'FlowEnderRDT', '结束时间', '', 1, 0, 7, 0, 145.00, 23.00, 0, 300, '', '', '', 0, 1, 0, 0, 0, 0, 2, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 101, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_FlowEndNode', 'ND1Rpt', 'FlowEndNode', '结束节点', '0', 1, 0, 2, 0, 100.00, 23.00, 0, 300, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 101, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_FlowStarter', 'ND1Rpt', 'FlowStarter', '发起人', '', 1, 0, 1, 0, 100.00, 23.00, 0, 100, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 101, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_FlowStartRDT', 'ND1Rpt', 'FlowStartRDT', '发起时间', '', 1, 0, 7, 0, 145.00, 23.00, 0, 300, '', '', '', 0, 1, 0, 0, 0, 0, 2, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 101, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_GUID', 'ND1Rpt', 'GUID', 'GUID', '', 1, 0, 1, 0, 100.00, 23.00, 0, 32, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 103, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_OID', 'ND1Rpt', 'OID', 'OID', '0', 0, 0, 2, 0, 100.00, 23.00, 0, 300, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 2, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 999, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_PEmp', 'ND1Rpt', 'PEmp', '调起子流程的人员', '', 1, 0, 1, 0, 100.00, 23.00, 0, 100, '', '', '', 0, 1, 0, 1, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 103, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_PFlowNo', 'ND1Rpt', 'PFlowNo', '父流程编号', '', 1, 0, 1, 0, 100.00, 23.00, 0, 100, '', '', '', 0, 1, 0, 1, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 101, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_PNodeID', 'ND1Rpt', 'PNodeID', '父流程启动的节点', '0', 1, 0, 2, 0, 100.00, 23.00, 0, 300, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 103, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_PrjName', 'ND1Rpt', 'PrjName', '项目名称', '', 1, 0, 1, 0, 100.00, 23.00, 0, 100, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 103, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_PrjNo', 'ND1Rpt', 'PrjNo', '项目编号', '', 1, 0, 1, 0, 100.00, 23.00, 0, 100, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 103, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_PWorkID', 'ND1Rpt', 'PWorkID', '父流程WorkID', '0', 1, 0, 2, 0, 100.00, 23.00, 0, 300, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 101, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_QingJiaRiQiCong', 'ND1Rpt', 'QingJiaRiQiCong', '请假日期从', '', 0, 0, 6, 0, 125.00, 23.00, 0, 10, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1007, '0', 0, 'userNo', '', 1, '0', '@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_QingJiaTianShu', 'ND1Rpt', 'QingJiaTianShu', '请假天数', '0', 0, 0, 3, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1009, '0', 0, 'userNo', '', 1, '0', '@IsSum=0@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_QingJiaYuanYin', 'ND1Rpt', 'QingJiaYuanYin', '请假原因', '', 0, 0, 1, 0, 100.00, 123.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 4, 1, 1, 100, 1, '0', '0', 1010, '0', 0, 'userNo', '', 1, '0', '@IsRichText=0@FontSize=12@IsSupperText=0', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_RDT', 'ND1Rpt', 'RDT', '更新时间', '', 0, 0, 7, 0, 145.00, 23.00, 0, 20, '', '', '', 0, 0, 0, 0, 0, 0, 1, 0, 0, '', 1, '1', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 999, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_Rec', 'ND1Rpt', 'Rec', '发起人', '', 0, 0, 1, 0, 100.00, 23.00, 0, 32, '', '', '', 0, 0, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1002, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_ShenQingRen', 'ND1Rpt', 'ShenQingRen', '申请人', '', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 1, '0', 0, 'userNo', '', 1, '0', '@IsRichText=0@FontSize=12@IsSupperText=0', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_ShenQingRenBuMen', 'ND1Rpt', 'ShenQingRenBuMen', '申请人部门', '', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 3, 1, 1, 100, 1, '0', '0', 3, '0', 0, 'userNo', '', 1, '0', '@FontSize=12@IsRichText=0@IsSupperText=0', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_ShenQingRiJi', 'ND1Rpt', 'ShenQingRiJi', '申请日期', '', 0, 0, 6, 0, 125.00, 23.00, 0, 10, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', 2, '0', 0, 'userNo', '', 1, '0', '@FontSize=12', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_Title', 'ND1Rpt', 'Title', '标题', '', 0, 0, 1, 0, 251.00, 23.00, 0, 200, '', '', '', 0, 0, 0, 1, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 100, 1, '0', '0', -1, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_WFSta', 'ND1Rpt', 'WFSta', '状态', '', 1, 1, 2, 1, 100.00, 23.00, 0, 1000, 'WFSta', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 103, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_WFState', 'ND1Rpt', 'WFState', '流程状态', '', 1, 1, 2, 1, 100.00, 23.00, 0, 1000, 'WFState', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 0, '', 1, '', '', '', '', '', 1, 1, 1, 101, 1, '0', '0', 418095121, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_ZJLSP_Checker', 'ND1Rpt', 'ZJLSP_Checker', '审核人', '', 0, 0, 1, 0, 100.00, 23.00, 0, 50, '', '', '', 0, 1, 0, 0, 0, 0, 0, 0, 1, '', 0, '', '', '', '', '', 1, 1, 1, 103, 1, '0', '0', 2, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_ZJLSP_Note', 'ND1Rpt', 'ZJLSP_Note', '审核意见', '', 0, 0, 1, 0, 100.00, 69.00, 0, 4000, '', '', '', 0, 1, 0, 1, 0, 0, 0, 0, 0, '', 0, '', '', '', '', '', 4, 1, 1, 103, 1, '0', '0', 1, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');
INSERT INTO `sys_mapattr` VALUES ('ND1Rpt_ZJLSP_RDT', 'ND1Rpt', 'ZJLSP_RDT', '审核日期', '', 0, 0, 7, 0, 145.00, 23.00, 0, 20, '', '', '', 0, 1, 0, 0, 0, 0, 1, 0, 0, '', 0, '', '', '', '', '', 1, 1, 1, 103, 1, '0', '0', 3, '0', 0, 'userNo', '', 1, '0', '', '', '', '', '', '0', '0', '0', 3, '0', '', '', '', '', 0, 0, 0.00, '', '', 1.00, 2, '0', '0');

-- ----------------------------
-- Table structure for sys_mapdata
-- ----------------------------
DROP TABLE IF EXISTS `sys_mapdata`;
CREATE TABLE `sys_mapdata`  (
                                `No` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
                                `Name` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                `FormEventEntity` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '事件实体',
                                `EnPK` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '实体主键',
                                `PTable` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                `PTableModel` int(11) NULL DEFAULT 0 COMMENT '表存储模式',
                                `UrlExt` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                `Dtls` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '从表',
                                `FrmW` int(11) NULL DEFAULT 900 COMMENT 'FrmW',
                                `TableCol` int(11) NULL DEFAULT 0 COMMENT '经典表单显示的列',
                                `Tag` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag',
                                `FK_FormTree` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                `FrmType` int(11) NULL DEFAULT 0 COMMENT '表单类型',
                                `FrmShowType` int(11) NULL DEFAULT 0 COMMENT '表单展示方式',
                                `EntityType` int(11) NULL DEFAULT 0 COMMENT '业务类型',
                                `IsEnableJs` int(11) NULL DEFAULT 0 COMMENT '是否启用自定义js函数？',
                                `AppType` int(11) NULL DEFAULT 0 COMMENT '应用类型',
                                `DBSrc` varchar(600) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                `BodyAttr` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单Body属性',
                                `ShowColModel` int(11) NULL DEFAULT 0 COMMENT 'ShowColModel',
                                `Note` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL,
                                `Designer` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                `DesignerUnit` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                `DesignerContact` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                `Idx` int(11) NULL DEFAULT 100 COMMENT '顺序号',
                                `GUID` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                `Ver` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '版本号',
                                `Icon` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                `FlowCtrls` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程控件',
                                `FlowNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'FlowNo',
                                `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
                                `OrgNo` varchar(34) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                                `DBType` int(11) NULL DEFAULT 0 COMMENT '数据源类型',
                                `ExpEn` varchar(600) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '实体数据源',
                                `ExpList` varchar(600) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '列表数据源',
                                `MainTable` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '列表数据源主表',
                                `MainTablePK` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '列表数据源主表主键',
                                `ExpCount` varchar(600) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '列表总数',
                                `RowOpenModel` int(11) NULL DEFAULT 2 COMMENT '行记录打开模式',
                                `SearchDictOpenType` int(11) NULL DEFAULT 0 COMMENT '双击行打开内容',
                                `PopHeight` int(11) NULL DEFAULT 500 COMMENT '弹窗高度',
                                `PopWidth` int(11) NULL DEFAULT 760 COMMENT '弹窗宽度',
                                `EntityEditModel` int(11) NULL DEFAULT 0 COMMENT '编辑模式',
                                `BillNoFormat` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '实体编号规则',
                                `SortColumns` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '排序字段',
                                `ColorSet` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '颜色设置',
                                `FieldSet` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '字段求和求平均设置',
                                `ForamtFunc` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '字段格式化函数',
                                `IsSelectMore` int(11) NULL DEFAULT 1 COMMENT '是否下拉查询条件多选?',
                                `BillNoFormatTime` int(11) NULL DEFAULT 0 COMMENT '生成时间',
                                `TitleRole` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '标题生成规则',
                                `RowColorSet` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '表格行颜色设置',
                                `RefDict` varchar(190) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '单据关联的实体',
                                `BillCheckTag` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'BillCheckTag',
                                `BillCheckModel` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'None' COMMENT '单据审核模式',
                                `BtnRefBill` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '关联单据' COMMENT '关联单据',
                                `RefBillRole` int(11) NULL DEFAULT 0 COMMENT '关联单据工作模式',
                                `RefBill` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '关联单据ID',
                                `HidenField` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '隐藏查询条件',
                                `Tag0` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'Tag0',
                                `Tag1` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'Tag1',
                                `Tag2` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'Tag2',
                                `TableStyle` int(11) NULL DEFAULT 0 COMMENT '表格内容展示类型',
                                `ShowCols` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'ShowCols',
                                `NoGenerModel` int(11) NULL DEFAULT 0 COMMENT '序号',
                                `EntityShowModel` int(11) NULL DEFAULT 0 COMMENT '展示模式',
                                `IsTemplate` int(11) NULL DEFAULT 0 COMMENT '是否是表单模版',
                                `FK_Flow` varchar(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '流程编号',
                                `RightViewWay` int(11) NULL DEFAULT 0 COMMENT '报表查看权限控制方式',
                                `RightViewTag` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '报表查看权限控制Tag',
                                `RightDeptWay` int(11) NULL DEFAULT 0 COMMENT '部门数据查看控制方式',
                                `RightDeptTag` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '部门数据查看控制Tag',
                                `DBURL` int(11) NULL DEFAULT 0 COMMENT 'DBURL',
                                `URL` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'Url',
                                `TemplaterVer` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '模版编号',
                                `DBSave` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'Excel数据文件存储',
                                `MyFileName` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '表单模版',
                                `MyFilePath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'MyFilePath',
                                `MyFileExt` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'MyFileExt',
                                `WebPath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'WebPath',
                                `MyFileH` int(11) NULL DEFAULT 0 COMMENT 'MyFileH',
                                `MyFileW` int(11) NULL DEFAULT 0 COMMENT 'MyFileW',
                                `MyFileSize` float(11, 2) NULL DEFAULT 0.00 COMMENT 'MyFileSize',
  `RefWorkModel` int(11) NULL DEFAULT 0 COMMENT '工作模式',
  `RefBlurField` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '失去焦点字段',
  `RefUrl` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '连接',
  `RefHtml` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '静态Html脚本',
  `HtmlTemplateFile` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL,
  `ShareSln` int(11) NULL DEFAULT NULL COMMENT '表单共享方案',
  PRIMARY KEY (`No`) USING BTREE,
  INDEX `Sys_MapData_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_mapdata
-- ----------------------------
INSERT INTO `sys_mapdata` VALUES ('ND101', '填写请假申请单', '', '', 'ND1Rpt', 0, '', '', 900, 0, '', '', 0, 0, 0, 0, 0, 'local', '', 0, '', '', '', '', 100, '', '2020-04-05 18:22:56', 'icon-doc', '', '', '@IsHaveCA=0@Ver=1', '', 0, '', '', '', '', '', 2, 0, 500, 760, 0, '', '', '', '', '', 1, 0, '', '', '', '', 'None', '关联单据', 0, '', '', '', NULL, '', 0, '', 0, 0, 0, '', 0, NULL, 0, NULL, 0, '', '', '', '', '', '', '', 0, 0, 0.00, 0, '', '', NULL, NULL, NULL);
INSERT INTO `sys_mapdata` VALUES ('ND102', '部门经理审批', '', '', 'ND1Rpt', 0, '', '', 900, 0, '', '', 0, 0, 0, 0, 0, 'local', '', 0, '', '', '', '', 100, '', '2020-04-05 20:44:37', 'icon-doc', '', '', '@IsHaveCA=0@Ver=1', '', 0, '', '', '', '', '', 2, 0, 500, 760, 0, '', '', '', '', '', 1, 0, '', '', '', '', 'None', '关联单据', 0, '', '', '', NULL, '', 0, '', 0, 0, 0, '', 0, NULL, 0, NULL, 0, '', '', '', '', '', '', '', 0, 0, 0.00, 0, '', '', NULL, NULL, NULL);
INSERT INTO `sys_mapdata` VALUES ('ND103', '总经理审批', '', '', 'ND1Rpt', 0, '', '', 900, 0, '', '', 0, 0, 0, 0, 0, 'local', '', 0, '', '', '', '', 100, '', '2020-04-05 20:45:03', 'icon-doc', '', '', '@IsHaveCA=0@Ver=1', '', 0, '', '', '', '', '', 2, 0, 500, 760, 0, '', '', '', '', '', 1, 0, '', '', '', '', 'None', '关联单据', 0, '', '', '', NULL, '', 0, '', 0, 0, 0, '', 0, NULL, 0, NULL, 0, '', '', '', '', '', '', '', 0, 0, 0.00, 0, '', '', NULL, NULL, NULL);
INSERT INTO `sys_mapdata` VALUES ('ND104', '反馈给申请人', '', '', 'ND1Rpt', 0, '', '', 900, 0, '', '', 0, 0, 0, 0, 0, 'local', '', 0, '', '', '', '', 100, '', '2020-04-05 20:45:19', 'icon-doc', '', '', '@IsHaveCA=0@Ver=1', '', 0, '', '', '', '', '', 2, 0, 500, 760, 0, '', '', '', '', '', 1, 0, '', '', '', '', 'None', '关联单据', 0, '', '', '', NULL, '', 0, '', 0, 0, 0, '', 0, NULL, 0, NULL, 0, '', '', '', '', '', '', '', 0, 0, 0.00, 0, '', '', NULL, NULL, NULL);
INSERT INTO `sys_mapdata` VALUES ('ND1Rpt', '请假流程-经典表单-演示', '', '', 'ND1Rpt', 0, '', '', 900, 0, '', '', 1, 0, 0, 0, 0, 'local', '', 0, '', '', '', '', 100, '', '2020-04-05 20:52:19', 'icon-doc', '', '', '@IsHaveCA=0@Ver=1', '', 0, '', '', '', '', '', 2, 0, 500, 760, 0, '', '', '', '', '', 1, 0, '', '', '', '', 'None', '关联单据', 0, '', '', '', NULL, '', 0, '', 0, 0, 0, '', 0, NULL, 0, NULL, 0, '', '', '', '', '', '', '', 0, 0, 0.00, 0, '', '', NULL, NULL, NULL);

-- ----------------------------
-- Table structure for sys_mapdataver
-- ----------------------------
DROP TABLE IF EXISTS `sys_mapdataver`;
CREATE TABLE `sys_mapdataver`  (
                                   `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                   `Ver` int(11) NULL DEFAULT 0 COMMENT '版本号',
                                   `IsRel` int(11) NULL DEFAULT 0 COMMENT '是否主版本?',
                                   `RowNumExt` int(11) NULL DEFAULT 0 COMMENT '行数',
                                   `FrmID` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                   `AttrsNum` int(11) NULL DEFAULT 0 COMMENT '字段数',
                                   `DtlsNum` int(11) NULL DEFAULT 0 COMMENT '从表数',
                                   `AthsNum` int(11) NULL DEFAULT 0 COMMENT '附件数',
                                   `ExtsNum` int(11) NULL DEFAULT 0 COMMENT '逻辑数',
                                   `Rec` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人ID',
                                   `RecName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人名称',
                                   `RecNote` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                                   `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录时间',
                                   PRIMARY KEY (`MyPK`) USING BTREE,
                                   INDEX `Sys_MapDataVer_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_mapdataver
-- ----------------------------

-- ----------------------------
-- Table structure for sys_mapdtl
-- ----------------------------
DROP TABLE IF EXISTS `sys_mapdtl`;
CREATE TABLE `sys_mapdtl`  (
                               `No` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                               `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '描述',
                               `Alias` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '别名',
                               `FK_MapData` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '主表',
                               `PTable` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '物理表',
                               `GroupField` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '分组字段',
                               `RefPK` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '关联的主键',
                               `FEBD` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '映射的事件实体类',
                               `Model` int(11) NULL DEFAULT 0 COMMENT '工作模式',
                               `DtlVer` int(11) NULL DEFAULT 0 COMMENT '使用版本',
                               `RowsOfList` int(11) NULL DEFAULT 0 COMMENT '初始化行数',
                               `IsEnableGroupField` int(11) NULL DEFAULT 0 COMMENT '是否启用分组字段',
                               `IsShowSum` int(11) NULL DEFAULT 1 COMMENT '是否显示合计？',
                               `IsShowIdx` int(11) NULL DEFAULT 1 COMMENT '是否显示序号？',
                               `IsCopyNDData` int(11) NULL DEFAULT 1 COMMENT '是否允许Copy数据',
                               `IsHLDtl` int(11) NULL DEFAULT 0 COMMENT '是否是合流汇总',
                               `IsReadonly` int(11) NULL DEFAULT 0 COMMENT '是否只读？',
                               `IsShowTitle` int(11) NULL DEFAULT 1 COMMENT '是否显示标题？',
                               `IsView` int(11) NULL DEFAULT 1 COMMENT '是否可见',
                               `IsInsert` int(11) NULL DEFAULT 1 COMMENT '是否可以插入行？',
                               `IsDelete` int(11) NULL DEFAULT 1 COMMENT '是否可以删除行',
                               `IsUpdate` int(11) NULL DEFAULT 1 COMMENT '是否可以更新？',
                               `IsBatchUpdate` int(11) NULL DEFAULT 1 COMMENT '是否可以批量更新？',
                               `IsCopyThisData` int(11) NULL DEFAULT 0 COMMENT '是否可以复制行数据？',
                               `IsEnablePass` int(11) NULL DEFAULT 0 COMMENT '是否启用通过审核功能?',
                               `IsEnableAthM` int(11) NULL DEFAULT 0 COMMENT '是否启用多附件',
                               `IsCopyFirstData` int(11) NULL DEFAULT 0 COMMENT '是否复制第一行数据？',
                               `InitDBAttrs` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '行初始化字段',
                               `WhenOverSize` int(11) NULL DEFAULT 0 COMMENT '列表数据显示格式',
                               `DtlOpenType` int(11) NULL DEFAULT 1 COMMENT '数据开放类型',
                               `ListShowModel` int(11) NULL DEFAULT 0 COMMENT '列表数据显示格式',
                               `EditModel` int(11) NULL DEFAULT 0 COMMENT '行数据显示格式',
                               `UrlDtl` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '自定义Url',
                               `ColAutoExp` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '列字段计算',
                               `MobileShowModel` int(11) NULL DEFAULT 0 COMMENT '移动端数据显示格式',
                               `MobileShowField` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '移动端列表显示字段',
                               `H` float(11, 2) NULL DEFAULT 350.00 COMMENT '高度',
  `FrmW` float(11, 2) NULL DEFAULT 900.00 COMMENT '表单宽度',
  `FrmH` float(11, 2) NULL DEFAULT 1200.00 COMMENT '表单高度',
  `NumOfDtl` int(11) NULL DEFAULT 0 COMMENT '最小从表集合',
  `IsEnableLink` int(11) NULL DEFAULT 0 COMMENT '是否启用超链接',
  `LinkLabel` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '超连接标签',
  `LinkTarget` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '连接目标',
  `LinkUrl` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '连接URL',
  `IsEnableLink2` int(11) NULL DEFAULT 0 COMMENT '是否启用超链接',
  `LinkLabel2` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '超连接标签',
  `LinkTarget2` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '连接目标',
  `LinkUrl2` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '连接URL',
  `FilterSQLExp` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
  `OrderBySQLExp` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
  `FK_Node` int(11) NULL DEFAULT 0 COMMENT '节点(用户独立表单权限控制)',
  `ShowCols` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '显示的列',
  `Btns` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '头部按钮',
  `IsExp` int(11) NULL DEFAULT 1 COMMENT 'IsExp',
  `ImpModel` int(11) NULL DEFAULT 0 COMMENT '导入规则',
  `ImpSQLSearch` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL,
  `ImpSQLInit` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL,
  `ImpSQLFullOneRow` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL,
  `ImpSQLNames` varchar(900) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '字段中文名',
  `IsImp` int(11) NULL DEFAULT 0 COMMENT 'IsImp',
  `GUID` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'GUID',
  `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL,
  `ExcType` int(11) NULL DEFAULT 0 COMMENT '执行类型',
  `ExcType2` int(11) NULL DEFAULT 0 COMMENT '执行类型',
  `SubThreadWorker` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '子线程处理人字段',
  `SubThreadWorkerText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '子线程处理人字段',
  `DtlOpenPara` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'DtlOpenPara',
  PRIMARY KEY (`No`) USING BTREE,
  INDEX `Sys_MapDtl_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_mapdtl
-- ----------------------------

-- ----------------------------
-- Table structure for sys_mapext
-- ----------------------------
DROP TABLE IF EXISTS `sys_mapext`;
CREATE TABLE `sys_mapext`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `RefPKVal` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'RefPKVal',
                               `FK_MapData` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                               `ExtModel` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型1',
                               `ExtType` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型2',
                               `DoWay` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '执行方式',
                               `AttrOfOper` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '操作的Attr',
                               `AttrsOfActive` varchar(900) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '激活的字段',
                               `Doc` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '内容',
                               `Tag` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag',
                               `Tag1` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag1',
                               `Tag2` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag2',
                               `Tag3` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag3',
                               `Tag4` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag4',
                               `Tag5` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag5',
                               `Tag6` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag5',
                               `H` int(11) NULL DEFAULT 500 COMMENT '高度',
                               `W` int(11) NULL DEFAULT 400 COMMENT '宽度',
                               `IsLazy` int(11) NULL DEFAULT 0 COMMENT '是否懒加载?',
                               `DBType` int(11) NULL DEFAULT 0 COMMENT '数据类型',
                               `FK_DBSrc` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据源',
                               `PRI` int(11) NULL DEFAULT 0 COMMENT 'PRI/顺序号',
                               `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '参数',
                               `TagT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tagt',
                               `Tag1T` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag1',
                               `IsLoadFull` int(11) NULL DEFAULT 1 COMMENT '加载页面时是否自动填充',
                               PRIMARY KEY (`MyPK`) USING BTREE,
                               INDEX `Sys_MapExt_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_mapext
-- ----------------------------

-- ----------------------------
-- Table structure for sys_mapframe
-- ----------------------------
DROP TABLE IF EXISTS `sys_mapframe`;
CREATE TABLE `sys_mapframe`  (
                                 `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                 `FK_MapData` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                 `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                 `UrlSrcType` int(11) NULL DEFAULT 0 COMMENT 'URL来源',
                                 `FrameURL` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'FrameURL',
                                 `URL` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'URL',
                                 `W` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '宽度',
                                 `H` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '高度',
                                 `IsAutoSize` int(11) NULL DEFAULT 1 COMMENT '是否自动设置大小',
                                 `EleType` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型',
                                 `GUID` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'GUID',
                                 `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序号',
                                 PRIMARY KEY (`MyPK`) USING BTREE,
                                 INDEX `Sys_MapFrame_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_mapframe
-- ----------------------------

-- ----------------------------
-- Table structure for sys_menu
-- ----------------------------
DROP TABLE IF EXISTS `sys_menu`;
CREATE TABLE `sys_menu`  (
  `menu_id` bigint NOT NULL AUTO_INCREMENT COMMENT '菜单ID',
  `menu_name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '菜单名称',
  `parent_id` bigint NULL DEFAULT 0 COMMENT '父菜单ID',
  `order_num` int NULL DEFAULT 0 COMMENT '显示顺序',
  `path` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '路由地址',
  `component` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组件路径',
  `query` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '路由参数',
  `route_name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '路由名称',
  `is_frame` int NULL DEFAULT 1 COMMENT '是否为外链（0是 1否）',
  `is_cache` int NULL DEFAULT 0 COMMENT '是否缓存（0缓存 1不缓存）',
  `menu_type` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '菜单类型（M目录 C菜单 F按钮）',
  `visible` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '菜单状态（0显示 1隐藏）',
  `status` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '菜单状态（0正常 1停用）',
  `perms` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '权限标识',
  `icon` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '#' COMMENT '菜单图标',
  `create_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '创建者',
  `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
  `update_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '更新者',
  `update_time` datetime NULL DEFAULT NULL COMMENT '更新时间',
  `remark` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '备注',
  `ccfastMenuId` varchar(120) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'ccfast菜单',
  `ccfastMenuModel` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'ccfast菜单模式',
  PRIMARY KEY (`menu_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1081 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '菜单权限表' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_menu
-- ----------------------------
INSERT INTO `sys_menu` VALUES (1, '系统管理', 0, 11, 'system', NULL, '', '', 1, 0, 'M', '0', '0', '', 'system', 'admin', '2025-04-18 10:20:50', 'admin', '2025-04-20 00:09:01', '系统管理目录', NULL, NULL);
INSERT INTO `sys_menu` VALUES (2, '系统监控', 0, 22, 'monitor', NULL, '', '', 1, 0, 'M', '0', '0', '', 'monitor', 'admin', '2025-04-18 10:20:50', 'admin', '2025-04-20 00:09:06', '系统监控目录', NULL, NULL);
INSERT INTO `sys_menu` VALUES (3, '系统工具', 0, 33, 'tool', NULL, '', '', 1, 0, 'M', '0', '0', '', 'tool', 'admin', '2025-04-18 10:20:50', 'admin', '2025-04-20 00:09:10', '系统工具目录', NULL, NULL);
INSERT INTO `sys_menu` VALUES (4, '驰骋官网', 0, 44, 'https://ccflow.org/', NULL, '', '', 0, 0, 'M', '0', '0', '', 'guide', 'admin', '2025-04-18 10:20:50', 'admin', '2025-04-20 00:09:15', '若依官网地址', NULL, NULL);
INSERT INTO `sys_menu` VALUES (100, '用户管理', 1, 1, 'user', 'system/user/index', '', '', 1, 0, 'C', '0', '0', 'system:user:list', 'user', 'admin', '2025-04-18 10:20:50', '', NULL, '用户管理菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (101, '角色管理', 1, 2, 'role', 'system/role/index', '', '', 1, 0, 'C', '0', '0', 'system:role:list', 'peoples', 'admin', '2025-04-18 10:20:50', '', NULL, '角色管理菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (102, '菜单管理', 1, 3, 'menu', 'system/menu/index', '', '', 1, 0, 'C', '0', '0', 'system:menu:list', 'tree-table', 'admin', '2025-04-18 10:20:50', '', NULL, '菜单管理菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (103, '部门管理', 1, 4, 'dept', 'system/dept/index', '', '', 1, 0, 'C', '0', '0', 'system:dept:list', 'tree', 'admin', '2025-04-18 10:20:50', '', NULL, '部门管理菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (104, '岗位管理', 1, 5, 'post', 'system/post/index', '', '', 1, 0, 'C', '0', '0', 'system:post:list', 'post', 'admin', '2025-04-18 10:20:50', '', NULL, '岗位管理菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (105, '字典管理', 1, 6, 'dict', 'system/dict/index', '', '', 1, 0, 'C', '0', '0', 'system:dict:list', 'dict', 'admin', '2025-04-18 10:20:50', '', NULL, '字典管理菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (106, '参数设置', 1, 7, 'config', 'system/config/index', '', '', 1, 0, 'C', '0', '0', 'system:config:list', 'edit', 'admin', '2025-04-18 10:20:50', '', NULL, '参数设置菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (107, '通知公告', 1, 8, 'notice', 'system/notice/index', '', '', 1, 0, 'C', '0', '0', 'system:notice:list', 'message', 'admin', '2025-04-18 10:20:50', '', NULL, '通知公告菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (108, '日志管理', 1, 9, 'log', '', '', '', 1, 0, 'M', '0', '0', '', 'log', 'admin', '2025-04-18 10:20:50', '', NULL, '日志管理菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (109, '在线用户', 2, 1, 'online', 'monitor/online/index', '', '', 1, 0, 'C', '0', '0', 'monitor:online:list', 'online', 'admin', '2025-04-18 10:20:50', '', NULL, '在线用户菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (110, '定时任务', 2, 2, 'job', 'monitor/job/index', '', '', 1, 0, 'C', '0', '0', 'monitor:job:list', 'job', 'admin', '2025-04-18 10:20:50', '', NULL, '定时任务菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (111, '数据监控', 2, 3, 'druid', 'monitor/druid/index', '', '', 1, 0, 'C', '0', '0', 'monitor:druid:list', 'druid', 'admin', '2025-04-18 10:20:50', '', NULL, '数据监控菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (112, '服务监控', 2, 4, 'server', 'monitor/server/index', '', '', 1, 0, 'C', '0', '0', 'monitor:server:list', 'server', 'admin', '2025-04-18 10:20:50', '', NULL, '服务监控菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (113, '缓存监控', 2, 5, 'cache', 'monitor/cache/index', '', '', 1, 0, 'C', '0', '0', 'monitor:cache:list', 'redis', 'admin', '2025-04-18 10:20:50', '', NULL, '缓存监控菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (114, '缓存列表', 2, 6, 'cacheList', 'monitor/cache/list', '', '', 1, 0, 'C', '0', '0', 'monitor:cache:list', 'redis-list', 'admin', '2025-04-18 10:20:50', '', NULL, '缓存列表菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (115, '表单构建', 3, 1, 'build', 'tool/build/index', '', '', 1, 0, 'C', '0', '0', 'tool:build:list', 'build', 'admin', '2025-04-18 10:20:50', '', NULL, '表单构建菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (116, '代码生成', 3, 2, 'gen', 'tool/gen/index', '', '', 1, 0, 'C', '0', '0', 'tool:gen:list', 'code', 'admin', '2025-04-18 10:20:50', '', NULL, '代码生成菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (117, '系统接口', 3, 3, 'swagger', 'tool/swagger/index', '', '', 1, 0, 'C', '0', '0', 'tool:swagger:list', 'swagger', 'admin', '2025-04-18 10:20:50', '', NULL, '系统接口菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (500, '操作日志', 108, 1, 'operlog', 'monitor/operlog/index', '', '', 1, 0, 'C', '0', '0', 'monitor:operlog:list', 'form', 'admin', '2025-04-18 10:20:50', '', NULL, '操作日志菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (501, '登录日志', 108, 2, 'logininfor', 'monitor/logininfor/index', '', '', 1, 0, 'C', '0', '0', 'monitor:logininfor:list', 'logininfor', 'admin', '2025-04-18 10:20:50', '', NULL, '登录日志菜单', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1000, '用户查询', 100, 1, '', '', '', '', 1, 0, 'F', '0', '0', 'system:user:query', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1001, '用户新增', 100, 2, '', '', '', '', 1, 0, 'F', '0', '0', 'system:user:add', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1002, '用户修改', 100, 3, '', '', '', '', 1, 0, 'F', '0', '0', 'system:user:edit', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1003, '用户删除', 100, 4, '', '', '', '', 1, 0, 'F', '0', '0', 'system:user:remove', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1004, '用户导出', 100, 5, '', '', '', '', 1, 0, 'F', '0', '0', 'system:user:export', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1005, '用户导入', 100, 6, '', '', '', '', 1, 0, 'F', '0', '0', 'system:user:import', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1006, '重置密码', 100, 7, '', '', '', '', 1, 0, 'F', '0', '0', 'system:user:resetPwd', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1007, '角色查询', 101, 1, '', '', '', '', 1, 0, 'F', '0', '0', 'system:role:query', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1008, '角色新增', 101, 2, '', '', '', '', 1, 0, 'F', '0', '0', 'system:role:add', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1009, '角色修改', 101, 3, '', '', '', '', 1, 0, 'F', '0', '0', 'system:role:edit', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1010, '角色删除', 101, 4, '', '', '', '', 1, 0, 'F', '0', '0', 'system:role:remove', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1011, '角色导出', 101, 5, '', '', '', '', 1, 0, 'F', '0', '0', 'system:role:export', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1012, '菜单查询', 102, 1, '', '', '', '', 1, 0, 'F', '0', '0', 'system:menu:query', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1013, '菜单新增', 102, 2, '', '', '', '', 1, 0, 'F', '0', '0', 'system:menu:add', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1014, '菜单修改', 102, 3, '', '', '', '', 1, 0, 'F', '0', '0', 'system:menu:edit', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1015, '菜单删除', 102, 4, '', '', '', '', 1, 0, 'F', '0', '0', 'system:menu:remove', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1016, '部门查询', 103, 1, '', '', '', '', 1, 0, 'F', '0', '0', 'system:dept:query', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1017, '部门新增', 103, 2, '', '', '', '', 1, 0, 'F', '0', '0', 'system:dept:add', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1018, '部门修改', 103, 3, '', '', '', '', 1, 0, 'F', '0', '0', 'system:dept:edit', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1019, '部门删除', 103, 4, '', '', '', '', 1, 0, 'F', '0', '0', 'system:dept:remove', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1020, '岗位查询', 104, 1, '', '', '', '', 1, 0, 'F', '0', '0', 'system:post:query', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1021, '岗位新增', 104, 2, '', '', '', '', 1, 0, 'F', '0', '0', 'system:post:add', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1022, '岗位修改', 104, 3, '', '', '', '', 1, 0, 'F', '0', '0', 'system:post:edit', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1023, '岗位删除', 104, 4, '', '', '', '', 1, 0, 'F', '0', '0', 'system:post:remove', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1024, '岗位导出', 104, 5, '', '', '', '', 1, 0, 'F', '0', '0', 'system:post:export', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1025, '字典查询', 105, 1, '#', '', '', '', 1, 0, 'F', '0', '0', 'system:dict:query', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1026, '字典新增', 105, 2, '#', '', '', '', 1, 0, 'F', '0', '0', 'system:dict:add', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1027, '字典修改', 105, 3, '#', '', '', '', 1, 0, 'F', '0', '0', 'system:dict:edit', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1028, '字典删除', 105, 4, '#', '', '', '', 1, 0, 'F', '0', '0', 'system:dict:remove', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1029, '字典导出', 105, 5, '#', '', '', '', 1, 0, 'F', '0', '0', 'system:dict:export', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1030, '参数查询', 106, 1, '#', '', '', '', 1, 0, 'F', '0', '0', 'system:config:query', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1031, '参数新增', 106, 2, '#', '', '', '', 1, 0, 'F', '0', '0', 'system:config:add', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1032, '参数修改', 106, 3, '#', '', '', '', 1, 0, 'F', '0', '0', 'system:config:edit', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1033, '参数删除', 106, 4, '#', '', '', '', 1, 0, 'F', '0', '0', 'system:config:remove', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1034, '参数导出', 106, 5, '#', '', '', '', 1, 0, 'F', '0', '0', 'system:config:export', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1035, '公告查询', 107, 1, '#', '', '', '', 1, 0, 'F', '0', '0', 'system:notice:query', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1036, '公告新增', 107, 2, '#', '', '', '', 1, 0, 'F', '0', '0', 'system:notice:add', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1037, '公告修改', 107, 3, '#', '', '', '', 1, 0, 'F', '0', '0', 'system:notice:edit', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1038, '公告删除', 107, 4, '#', '', '', '', 1, 0, 'F', '0', '0', 'system:notice:remove', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1039, '操作查询', 500, 1, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:operlog:query', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1040, '操作删除', 500, 2, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:operlog:remove', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1041, '日志导出', 500, 3, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:operlog:export', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1042, '登录查询', 501, 1, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:logininfor:query', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1043, '登录删除', 501, 2, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:logininfor:remove', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1044, '日志导出', 501, 3, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:logininfor:export', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1045, '账户解锁', 501, 4, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:logininfor:unlock', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1046, '在线查询', 109, 1, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:online:query', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1047, '批量强退', 109, 2, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:online:batchLogout', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1048, '单条强退', 109, 3, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:online:forceLogout', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1049, '任务查询', 110, 1, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:job:query', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1050, '任务新增', 110, 2, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:job:add', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1051, '任务修改', 110, 3, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:job:edit', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1052, '任务删除', 110, 4, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:job:remove', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1053, '状态修改', 110, 5, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:job:changeStatus', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1054, '任务导出', 110, 6, '#', '', '', '', 1, 0, 'F', '0', '0', 'monitor:job:export', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1055, '生成查询', 116, 1, '#', '', '', '', 1, 0, 'F', '0', '0', 'tool:gen:query', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1056, '生成修改', 116, 2, '#', '', '', '', 1, 0, 'F', '0', '0', 'tool:gen:edit', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1057, '生成删除', 116, 3, '#', '', '', '', 1, 0, 'F', '0', '0', 'tool:gen:remove', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1058, '导入代码', 116, 4, '#', '', '', '', 1, 0, 'F', '0', '0', 'tool:gen:import', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1059, '预览代码', 116, 5, '#', '', '', '', 1, 0, 'F', '0', '0', 'tool:gen:preview', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);
INSERT INTO `sys_menu` VALUES (1060, '生成代码', 116, 6, '#', '', '', '', 1, 0, 'F', '0', '0', 'tool:gen:code', '#', 'admin', '2025-04-18 10:20:50', '', NULL, '', NULL, NULL);

-- ----------------------------
-- Table structure for sys_notice
-- ----------------------------
DROP TABLE IF EXISTS `sys_notice`;
CREATE TABLE `sys_notice`  (
                               `notice_id` int(4) NOT NULL AUTO_INCREMENT COMMENT '公告ID',
                               `notice_title` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '公告标题',
                               `notice_type` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '公告类型（1通知 2公告）',
                               `notice_content` longblob NULL COMMENT '公告内容',
                               `status` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '公告状态（0正常 1关闭）',
                               `create_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '创建者',
                               `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
                               `update_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '更新者',
                               `update_time` datetime NULL DEFAULT NULL COMMENT '更新时间',
                               `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                               PRIMARY KEY (`notice_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 3 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '通知公告表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_notice
-- ----------------------------
INSERT INTO `sys_notice` VALUES (1, '温馨提醒：2018-07-01 若依新版本发布啦', '2', 0xE696B0E78988E69CACE58685E5AEB9, '0', 'admin', '2025-04-18 10:20:50', '', NULL, '管理员');
INSERT INTO `sys_notice` VALUES (2, '维护通知：2018-07-01 若依系统凌晨维护', '1', 0xE7BBB4E68AA4E58685E5AEB9, '0', 'admin', '2025-04-18 10:20:50', '', NULL, '管理员');

-- ----------------------------
-- Table structure for sys_oper_log
-- ----------------------------
DROP TABLE IF EXISTS `sys_oper_log`;
CREATE TABLE `sys_oper_log`  (
                                 `oper_id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '日志主键',
                                 `title` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '模块标题',
                                 `business_type` int(2) NULL DEFAULT 0 COMMENT '业务类型（0其它 1新增 2修改 3删除）',
                                 `method` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '方法名称',
                                 `request_method` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '请求方式',
                                 `operator_type` int(1) NULL DEFAULT 0 COMMENT '操作类别（0其它 1后台用户 2手机端用户）',
                                 `oper_name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '操作人员',
                                 `dept_name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '部门名称',
                                 `oper_url` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '请求URL',
                                 `oper_ip` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '主机地址',
                                 `oper_location` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '操作地点',
                                 `oper_param` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '请求参数',
                                 `json_result` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '返回参数',
                                 `status` int(1) NULL DEFAULT 0 COMMENT '操作状态（0正常 1异常）',
                                 `error_msg` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '错误消息',
                                 `oper_time` datetime NULL DEFAULT NULL COMMENT '操作时间',
                                 `cost_time` bigint(20) NULL DEFAULT 0 COMMENT '消耗时间',
                                 PRIMARY KEY (`oper_id`) USING BTREE,
                                 INDEX `idx_sys_oper_log_bt`(`business_type`) USING BTREE,
                                 INDEX `idx_sys_oper_log_s`(`status`) USING BTREE,
                                 INDEX `idx_sys_oper_log_ot`(`oper_time`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 22 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '操作日志记录' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_oper_log
-- ----------------------------
INSERT INTO `sys_oper_log` VALUES (1, '菜单管理', 1, 'com.ruoyi.web.controller.system.SysMenuController.add()', 'POST', 1, 'admin', '研发部门', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"createBy\":\"admin\",\"icon\":\"dashboard\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuName\":\"JFLOW应用\",\"menuType\":\"M\",\"orderNum\":2,\"params\":{},\"parentId\":0,\"path\":\"/jflow\",\"status\":\"0\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-19 14:34:15', 33);
INSERT INTO `sys_oper_log` VALUES (2, '菜单管理', 2, 'com.ruoyi.web.controller.system.SysMenuController.edit()', 'PUT', 1, 'admin', '研发部门', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"createTime\":\"2025-04-19 14:34:15\",\"icon\":\"dashboard\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuId\":1061,\"menuName\":\"JFLOW应用\",\"menuType\":\"M\",\"orderNum\":0,\"params\":{},\"parentId\":0,\"path\":\"/jflow\",\"perms\":\"\",\"routeName\":\"\",\"status\":\"0\",\"updateBy\":\"admin\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-19 14:34:26', 34);
INSERT INTO `sys_oper_log` VALUES (3, '菜单管理', 1, 'com.ruoyi.web.controller.system.SysMenuController.add()', 'POST', 1, 'admin', '研发部门', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"component\":\"workflow/CommonPort\",\"createBy\":\"admin\",\"icon\":\"education\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuName\":\"发起\",\"menuType\":\"C\",\"orderNum\":1,\"params\":{},\"parentId\":1061,\"path\":\"/wf/start\",\"query\":\"{\\\"action\\\":\\\"start\\\"}\",\"routeName\":\"/wf/start\",\"status\":\"0\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-19 14:38:41', 26);
INSERT INTO `sys_oper_log` VALUES (4, '菜单管理', 2, 'com.ruoyi.web.controller.system.SysMenuController.edit()', 'PUT', 1, 'admin', '研发部门', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"component\":\"workflow/CommonPort\",\"createTime\":\"2025-04-19 14:38:41\",\"icon\":\"education\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuId\":1062,\"menuName\":\"发起\",\"menuType\":\"C\",\"orderNum\":1,\"params\":{},\"parentId\":1061,\"path\":\"/wf/start\",\"perms\":\"\",\"query\":\"{\\\"action\\\":\\\"发起\\\"}\",\"routeName\":\"/wf/start\",\"status\":\"0\",\"updateBy\":\"admin\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-19 14:42:52', 20);
INSERT INTO `sys_oper_log` VALUES (5, '菜单管理', 2, 'com.ruoyi.web.controller.system.SysMenuController.edit()', 'PUT', 1, 'admin', '研发部门', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"component\":\"workflow/CommonPort\",\"createTime\":\"2025-04-19 14:38:41\",\"icon\":\"education\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuId\":1062,\"menuName\":\"发起\",\"menuType\":\"C\",\"orderNum\":1,\"params\":{},\"parentId\":1061,\"path\":\"/wf/start\",\"perms\":\"\",\"query\":\"{\\\"action\\\":\\\"start\\\"}\",\"routeName\":\"/wf/start\",\"status\":\"0\",\"updateBy\":\"admin\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-19 15:05:01', 27);
INSERT INTO `sys_oper_log` VALUES (6, '菜单管理', 1, 'com.ruoyi.web.controller.system.SysMenuController.add()', 'POST', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"component\":\"workflow/CommonPort\",\"createBy\":\"admin\",\"icon\":\"time\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuName\":\"待办\",\"menuType\":\"C\",\"orderNum\":2,\"params\":{},\"parentId\":1061,\"path\":\"/wf/todo\",\"query\":\"{\\\"action\\\":\\\"todo\\\"}\",\"status\":\"0\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:03:26', 78);
INSERT INTO `sys_oper_log` VALUES (7, '菜单管理', 1, 'com.ruoyi.web.controller.system.SysMenuController.add()', 'POST', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"component\":\"workflow/CommonPort\",\"createBy\":\"admin\",\"icon\":\"job\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuName\":\"在途\",\"menuType\":\"C\",\"orderNum\":3,\"params\":{},\"parentId\":1061,\"path\":\"/wf/runing\",\"query\":\"{\\\"action\\\":\\\"runing\\\"}\",\"status\":\"0\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:04:29', 29);
INSERT INTO `sys_oper_log` VALUES (8, '菜单管理', 1, 'com.ruoyi.web.controller.system.SysMenuController.add()', 'POST', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"component\":\"workflow/CommonPort\",\"createBy\":\"admin\",\"icon\":\"time\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuName\":\"抄送\",\"menuType\":\"C\",\"orderNum\":4,\"params\":{},\"parentId\":1061,\"path\":\"/wf/cc\",\"query\":\"{\\\"action\\\":\\\"cc\\\"}\",\"status\":\"0\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:05:24', 25);
INSERT INTO `sys_oper_log` VALUES (9, '菜单管理', 1, 'com.ruoyi.web.controller.system.SysMenuController.add()', 'POST', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"component\":\"workflow/CommonPort\",\"createBy\":\"admin\",\"icon\":\"select\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuName\":\"近期\",\"menuType\":\"C\",\"orderNum\":5,\"params\":{},\"parentId\":1061,\"path\":\"/wf/recent\",\"query\":\"{\\\"action\\\":\\\"recent\\\"}\",\"status\":\"0\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:06:20', 28);
INSERT INTO `sys_oper_log` VALUES (10, '菜单管理', 2, 'com.ruoyi.web.controller.system.SysMenuController.edit()', 'PUT', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"createTime\":\"2025-04-18 10:20:50\",\"icon\":\"guide\",\"isCache\":\"0\",\"isFrame\":\"0\",\"menuId\":4,\"menuName\":\"驰骋官网\",\"menuType\":\"M\",\"orderNum\":4,\"params\":{},\"parentId\":0,\"path\":\"https://ccflow.org/\",\"perms\":\"\",\"query\":\"\",\"routeName\":\"\",\"status\":\"0\",\"updateBy\":\"admin\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:07:18', 30);
INSERT INTO `sys_oper_log` VALUES (11, '菜单管理', 1, 'com.ruoyi.web.controller.system.SysMenuController.add()', 'POST', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"component\":\"workflow/CommonPort\",\"createBy\":\"admin\",\"icon\":\"online\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuName\":\"完结\",\"menuType\":\"C\",\"orderNum\":7,\"params\":{},\"parentId\":1061,\"path\":\"/wf/complete\",\"query\":\"{\\\"action\\\":\\\"complete\\\"}\",\"status\":\"0\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:08:19', 22);
INSERT INTO `sys_oper_log` VALUES (12, '菜单管理', 2, 'com.ruoyi.web.controller.system.SysMenuController.edit()', 'PUT', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"createTime\":\"2025-04-18 10:20:50\",\"icon\":\"system\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuId\":1,\"menuName\":\"系统管理\",\"menuType\":\"M\",\"orderNum\":11,\"params\":{},\"parentId\":0,\"path\":\"system\",\"perms\":\"\",\"query\":\"\",\"routeName\":\"\",\"status\":\"0\",\"updateBy\":\"admin\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:09:01', 20);
INSERT INTO `sys_oper_log` VALUES (13, '菜单管理', 2, 'com.ruoyi.web.controller.system.SysMenuController.edit()', 'PUT', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"createTime\":\"2025-04-18 10:20:50\",\"icon\":\"monitor\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuId\":2,\"menuName\":\"系统监控\",\"menuType\":\"M\",\"orderNum\":22,\"params\":{},\"parentId\":0,\"path\":\"monitor\",\"perms\":\"\",\"query\":\"\",\"routeName\":\"\",\"status\":\"0\",\"updateBy\":\"admin\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:09:06', 27);
INSERT INTO `sys_oper_log` VALUES (14, '菜单管理', 2, 'com.ruoyi.web.controller.system.SysMenuController.edit()', 'PUT', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"createTime\":\"2025-04-18 10:20:50\",\"icon\":\"tool\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuId\":3,\"menuName\":\"系统工具\",\"menuType\":\"M\",\"orderNum\":33,\"params\":{},\"parentId\":0,\"path\":\"tool\",\"perms\":\"\",\"query\":\"\",\"routeName\":\"\",\"status\":\"0\",\"updateBy\":\"admin\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:09:11', 24);
INSERT INTO `sys_oper_log` VALUES (15, '菜单管理', 2, 'com.ruoyi.web.controller.system.SysMenuController.edit()', 'PUT', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"createTime\":\"2025-04-18 10:20:50\",\"icon\":\"guide\",\"isCache\":\"0\",\"isFrame\":\"0\",\"menuId\":4,\"menuName\":\"驰骋官网\",\"menuType\":\"M\",\"orderNum\":44,\"params\":{},\"parentId\":0,\"path\":\"https://ccflow.org/\",\"perms\":\"\",\"query\":\"\",\"routeName\":\"\",\"status\":\"0\",\"updateBy\":\"admin\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:09:15', 27);
INSERT INTO `sys_oper_log` VALUES (16, '菜单管理', 1, 'com.ruoyi.web.controller.system.SysMenuController.add()', 'POST', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"createBy\":\"admin\",\"icon\":\"dashboard\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuName\":\"JFLOW管理\",\"menuType\":\"M\",\"orderNum\":1,\"params\":{},\"parentId\":0,\"path\":\"/wf/manage\",\"status\":\"0\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:10:00', 24);
INSERT INTO `sys_oper_log` VALUES (17, '菜单管理', 1, 'com.ruoyi.web.controller.system.SysMenuController.add()', 'POST', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"component\":\"workflow/CommonPort\",\"createBy\":\"admin\",\"icon\":\"tree-table\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuName\":\"流程\",\"menuType\":\"C\",\"orderNum\":1,\"params\":{},\"parentId\":1068,\"path\":\"/wf/flowList\",\"query\":\"{\\\"action\\\":\\\"flowList\\\"}\",\"status\":\"0\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:11:01', 23);
INSERT INTO `sys_oper_log` VALUES (18, '菜单管理', 1, 'com.ruoyi.web.controller.system.SysMenuController.add()', 'POST', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"component\":\"workflow/CommonPort\",\"createBy\":\"admin\",\"icon\":\"chart\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuName\":\"表单\",\"menuType\":\"C\",\"orderNum\":2,\"params\":{},\"parentId\":1068,\"path\":\"/wf/formList\",\"query\":\"{\\\"action\\\":\\\"formList\\\"}\",\"status\":\"0\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:11:38', 23);
INSERT INTO `sys_oper_log` VALUES (19, '菜单管理', 1, 'com.ruoyi.web.controller.system.SysMenuController.add()', 'POST', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"createBy\":\"admin\",\"icon\":\"drag\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuName\":\"JFLOW低代码\",\"menuType\":\"M\",\"orderNum\":2,\"params\":{},\"parentId\":0,\"path\":\"/wf/ddm\",\"status\":\"0\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:12:15', 22);
INSERT INTO `sys_oper_log` VALUES (20, '菜单管理', 1, 'com.ruoyi.web.controller.system.SysMenuController.add()', 'POST', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"component\":\"workflow/CommonPort\",\"createBy\":\"admin\",\"icon\":\"redis\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuName\":\"数据源\",\"menuType\":\"C\",\"orderNum\":4,\"params\":{},\"parentId\":1068,\"path\":\"/wf/dbList\",\"query\":\"{\\\"action\\\":\\\"dbList\\\"}\",\"status\":\"0\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:13:46', 25);
INSERT INTO `sys_oper_log` VALUES (21, '菜单管理', 1, 'com.ruoyi.web.controller.system.SysMenuController.add()', 'POST', 1, 'admin', '集团总部', '/system/menu', '127.0.0.1', '内网IP', '{\"children\":[],\"component\":\"workflow/CommonPort\",\"createBy\":\"admin\",\"icon\":\"date\",\"isCache\":\"0\",\"isFrame\":\"1\",\"menuName\":\"我的流程\",\"menuType\":\"C\",\"orderNum\":1,\"params\":{},\"parentId\":1071,\"path\":\"/wf/flow\",\"query\":\"{\\\"action\\\":\\\"flow\\\",\\\"id\\\":\\\"01\\\"}\",\"status\":\"0\",\"visible\":\"0\"}', '{\"msg\":\"操作成功\",\"code\":200}', 0, NULL, '2025-04-20 00:20:44', 44);

-- ----------------------------
-- Table structure for sys_post
-- ----------------------------
DROP TABLE IF EXISTS `sys_post`;
CREATE TABLE `sys_post`  (
                             `post_id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '岗位ID',
                             `post_code` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '岗位编码',
                             `post_name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '岗位名称',
                             `post_sort` int(4) NOT NULL COMMENT '显示顺序',
                             `status` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '状态（0正常 1停用）',
                             `create_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '创建者',
                             `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
                             `update_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '更新者',
                             `update_time` datetime NULL DEFAULT NULL COMMENT '更新时间',
                             `station_type` int(11) NULL DEFAULT 0 COMMENT '类型',
                             `remark` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                             PRIMARY KEY (`post_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 14 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '岗位信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_post
-- ----------------------------
INSERT INTO `sys_post` VALUES (1, 'ceo', '总经理', 1, '0', 'admin', '2022-01-03 19:49:13', 'admin', '2023-03-07 14:46:04', 2, '');
INSERT INTO `sys_post` VALUES (2, 'se', '市场部经理', 2, '0', 'admin', '2022-01-03 19:49:13', 'admin', '2023-03-07 14:46:13', 2, '');
INSERT INTO `sys_post` VALUES (3, 'hr', '研发部经理', 3, '0', 'admin', '2022-01-03 19:49:13', 'admin', '2023-03-07 14:46:20', 2, '');
INSERT INTO `sys_post` VALUES (5, 'kfjl', '客服部经理', 4, '0', 'admin', '2023-03-07 14:46:38', '', NULL, 2, NULL);
INSERT INTO `sys_post` VALUES (6, 'cwbjl', '财务部经理', 6, '0', 'admin', '2023-03-07 14:46:52', '', NULL, 2, NULL);
INSERT INTO `sys_post` VALUES (7, 'rlzybjl', '人力资源部经理', 2, '0', 'admin', '2023-03-07 14:47:08', '', NULL, 7, NULL);
INSERT INTO `sys_post` VALUES (8, 'xsryg', '销售人员岗', 8, '0', 'admin', '2023-03-07 14:47:20', '', NULL, 3, NULL);
INSERT INTO `sys_post` VALUES (9, 'cxyg', '程序员岗', 10, '0', 'admin', '2023-03-07 14:47:31', '', NULL, 3, NULL);
INSERT INTO `sys_post` VALUES (10, 'jsfwg', '技术服务岗', 11, '0', 'admin', '2023-03-07 14:47:41', '', NULL, 3, NULL);
INSERT INTO `sys_post` VALUES (11, 'cng', '出纳岗', 12, '0', 'admin', '2023-03-07 14:47:52', '', NULL, 3, NULL);
INSERT INTO `sys_post` VALUES (12, 'rlzyzlg', '人力资源助理岗', 3, '0', 'admin', '2023-03-07 14:48:05', '', NULL, 13, NULL);
INSERT INTO `sys_post` VALUES (13, 'wlryg', '外来人员岗', 14, '0', 'admin', '2023-03-07 14:48:16', '', NULL, 3, NULL);

-- ----------------------------
-- Table structure for sys_role
-- ----------------------------
DROP TABLE IF EXISTS `sys_role`;
CREATE TABLE `sys_role`  (
                             `role_id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '角色ID',
                             `role_name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '角色名称',
                             `role_key` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '角色权限字符串',
                             `role_sort` int(4) NOT NULL COMMENT '显示顺序',
                             `data_scope` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '1' COMMENT '数据范围（1：全部数据权限 2：自定数据权限 3：本部门数据权限 4：本部门及以下数据权限）',
                             `menu_check_strictly` tinyint(1) NULL DEFAULT 1 COMMENT '菜单树选择项是否关联显示',
                             `dept_check_strictly` tinyint(1) NULL DEFAULT 1 COMMENT '部门树选择项是否关联显示',
                             `status` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '角色状态（0正常 1停用）',
                             `del_flag` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '删除标志（0代表存在 2代表删除）',
                             `create_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '创建者',
                             `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
                             `update_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '更新者',
                             `update_time` datetime NULL DEFAULT NULL COMMENT '更新时间',
                             `remark` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                             PRIMARY KEY (`role_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 3 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '角色信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_role
-- ----------------------------
INSERT INTO `sys_role` VALUES (1, '超级管理员', 'admin', 1, '1', 1, 1, '0', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '超级管理员');
INSERT INTO `sys_role` VALUES (2, '普通角色', 'common', 2, '2', 1, 1, '0', '0', 'admin', '2025-04-18 10:20:50', '', NULL, '普通角色');

-- ----------------------------
-- Table structure for sys_role_dept
-- ----------------------------
DROP TABLE IF EXISTS `sys_role_dept`;
CREATE TABLE `sys_role_dept`  (
                                  `role_id` bigint(20) NOT NULL COMMENT '角色ID',
                                  `dept_id` bigint(20) NOT NULL COMMENT '部门ID',
                                  PRIMARY KEY (`role_id`, `dept_id`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '角色和部门关联表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_role_dept
-- ----------------------------
INSERT INTO `sys_role_dept` VALUES (2, 100);
INSERT INTO `sys_role_dept` VALUES (2, 101);
INSERT INTO `sys_role_dept` VALUES (2, 105);

-- ----------------------------
-- Table structure for sys_role_menu
-- ----------------------------
DROP TABLE IF EXISTS `sys_role_menu`;
CREATE TABLE `sys_role_menu`  (
                                  `role_id` bigint(20) NOT NULL COMMENT '角色ID',
                                  `menu_id` bigint(20) NOT NULL COMMENT '菜单ID',
                                  PRIMARY KEY (`role_id`, `menu_id`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '角色和菜单关联表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_role_menu
-- ----------------------------
INSERT INTO `sys_role_menu` VALUES (2, 1);
INSERT INTO `sys_role_menu` VALUES (2, 2);
INSERT INTO `sys_role_menu` VALUES (2, 3);
INSERT INTO `sys_role_menu` VALUES (2, 4);
INSERT INTO `sys_role_menu` VALUES (2, 100);
INSERT INTO `sys_role_menu` VALUES (2, 101);
INSERT INTO `sys_role_menu` VALUES (2, 102);
INSERT INTO `sys_role_menu` VALUES (2, 103);
INSERT INTO `sys_role_menu` VALUES (2, 104);
INSERT INTO `sys_role_menu` VALUES (2, 105);
INSERT INTO `sys_role_menu` VALUES (2, 106);
INSERT INTO `sys_role_menu` VALUES (2, 107);
INSERT INTO `sys_role_menu` VALUES (2, 108);
INSERT INTO `sys_role_menu` VALUES (2, 109);
INSERT INTO `sys_role_menu` VALUES (2, 110);
INSERT INTO `sys_role_menu` VALUES (2, 111);
INSERT INTO `sys_role_menu` VALUES (2, 112);
INSERT INTO `sys_role_menu` VALUES (2, 113);
INSERT INTO `sys_role_menu` VALUES (2, 114);
INSERT INTO `sys_role_menu` VALUES (2, 115);
INSERT INTO `sys_role_menu` VALUES (2, 116);
INSERT INTO `sys_role_menu` VALUES (2, 117);
INSERT INTO `sys_role_menu` VALUES (2, 500);
INSERT INTO `sys_role_menu` VALUES (2, 501);
INSERT INTO `sys_role_menu` VALUES (2, 1000);
INSERT INTO `sys_role_menu` VALUES (2, 1001);
INSERT INTO `sys_role_menu` VALUES (2, 1002);
INSERT INTO `sys_role_menu` VALUES (2, 1003);
INSERT INTO `sys_role_menu` VALUES (2, 1004);
INSERT INTO `sys_role_menu` VALUES (2, 1005);
INSERT INTO `sys_role_menu` VALUES (2, 1006);
INSERT INTO `sys_role_menu` VALUES (2, 1007);
INSERT INTO `sys_role_menu` VALUES (2, 1008);
INSERT INTO `sys_role_menu` VALUES (2, 1009);
INSERT INTO `sys_role_menu` VALUES (2, 1010);
INSERT INTO `sys_role_menu` VALUES (2, 1011);
INSERT INTO `sys_role_menu` VALUES (2, 1012);
INSERT INTO `sys_role_menu` VALUES (2, 1013);
INSERT INTO `sys_role_menu` VALUES (2, 1014);
INSERT INTO `sys_role_menu` VALUES (2, 1015);
INSERT INTO `sys_role_menu` VALUES (2, 1016);
INSERT INTO `sys_role_menu` VALUES (2, 1017);
INSERT INTO `sys_role_menu` VALUES (2, 1018);
INSERT INTO `sys_role_menu` VALUES (2, 1019);
INSERT INTO `sys_role_menu` VALUES (2, 1020);
INSERT INTO `sys_role_menu` VALUES (2, 1021);
INSERT INTO `sys_role_menu` VALUES (2, 1022);
INSERT INTO `sys_role_menu` VALUES (2, 1023);
INSERT INTO `sys_role_menu` VALUES (2, 1024);
INSERT INTO `sys_role_menu` VALUES (2, 1025);
INSERT INTO `sys_role_menu` VALUES (2, 1026);
INSERT INTO `sys_role_menu` VALUES (2, 1027);
INSERT INTO `sys_role_menu` VALUES (2, 1028);
INSERT INTO `sys_role_menu` VALUES (2, 1029);
INSERT INTO `sys_role_menu` VALUES (2, 1030);
INSERT INTO `sys_role_menu` VALUES (2, 1031);
INSERT INTO `sys_role_menu` VALUES (2, 1032);
INSERT INTO `sys_role_menu` VALUES (2, 1033);
INSERT INTO `sys_role_menu` VALUES (2, 1034);
INSERT INTO `sys_role_menu` VALUES (2, 1035);
INSERT INTO `sys_role_menu` VALUES (2, 1036);
INSERT INTO `sys_role_menu` VALUES (2, 1037);
INSERT INTO `sys_role_menu` VALUES (2, 1038);
INSERT INTO `sys_role_menu` VALUES (2, 1039);
INSERT INTO `sys_role_menu` VALUES (2, 1040);
INSERT INTO `sys_role_menu` VALUES (2, 1041);
INSERT INTO `sys_role_menu` VALUES (2, 1042);
INSERT INTO `sys_role_menu` VALUES (2, 1043);
INSERT INTO `sys_role_menu` VALUES (2, 1044);
INSERT INTO `sys_role_menu` VALUES (2, 1045);
INSERT INTO `sys_role_menu` VALUES (2, 1046);
INSERT INTO `sys_role_menu` VALUES (2, 1047);
INSERT INTO `sys_role_menu` VALUES (2, 1048);
INSERT INTO `sys_role_menu` VALUES (2, 1049);
INSERT INTO `sys_role_menu` VALUES (2, 1050);
INSERT INTO `sys_role_menu` VALUES (2, 1051);
INSERT INTO `sys_role_menu` VALUES (2, 1052);
INSERT INTO `sys_role_menu` VALUES (2, 1053);
INSERT INTO `sys_role_menu` VALUES (2, 1054);
INSERT INTO `sys_role_menu` VALUES (2, 1055);
INSERT INTO `sys_role_menu` VALUES (2, 1056);
INSERT INTO `sys_role_menu` VALUES (2, 1057);
INSERT INTO `sys_role_menu` VALUES (2, 1058);
INSERT INTO `sys_role_menu` VALUES (2, 1059);
INSERT INTO `sys_role_menu` VALUES (2, 1060);

-- ----------------------------
-- Table structure for sys_rptdept
-- ----------------------------
DROP TABLE IF EXISTS `sys_rptdept`;
CREATE TABLE `sys_rptdept`  (
                                `FK_Rpt` varchar(15) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '报表',
                                `FK_Dept` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '部门',
                                PRIMARY KEY (`FK_Rpt`, `FK_Dept`) USING BTREE,
                                INDEX `Sys_RptDept_FK_Rpt_FK_Dept`(`FK_Rpt`, `FK_Dept`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_rptdept
-- ----------------------------

-- ----------------------------
-- Table structure for sys_rptemp
-- ----------------------------
DROP TABLE IF EXISTS `sys_rptemp`;
CREATE TABLE `sys_rptemp`  (
                               `FK_Rpt` varchar(15) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '报表',
                               `FK_Emp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '人员',
                               PRIMARY KEY (`FK_Rpt`, `FK_Emp`) USING BTREE,
                               INDEX `Sys_RptEmp_FK_Rpt_FK_Emp`(`FK_Rpt`, `FK_Emp`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_rptemp
-- ----------------------------

-- ----------------------------
-- Table structure for sys_rptstation
-- ----------------------------
DROP TABLE IF EXISTS `sys_rptstation`;
CREATE TABLE `sys_rptstation`  (
                                   `FK_Rpt` varchar(15) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '报表',
                                   `FK_Station` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '角色',
                                   PRIMARY KEY (`FK_Rpt`, `FK_Station`) USING BTREE,
                                   INDEX `Sys_RptStation_FK_Rpt_FK_Station`(`FK_Rpt`, `FK_Station`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_rptstation
-- ----------------------------

-- ----------------------------
-- Table structure for sys_rpttemplate
-- ----------------------------
DROP TABLE IF EXISTS `sys_rpttemplate`;
CREATE TABLE `sys_rpttemplate`  (
                                    `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                    `EnsName` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类名',
                                    `FK_Emp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '操作员',
                                    `D1` varchar(90) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'D1',
                                    `D2` varchar(90) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'D2',
                                    `D3` varchar(90) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'D3',
                                    `AlObjs` varchar(90) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '要分析的对象',
                                    `Height` int(11) NULL DEFAULT 600 COMMENT 'Height',
                                    `Width` int(11) NULL DEFAULT 800 COMMENT 'Width',
                                    `IsSumBig` int(11) NULL DEFAULT 0 COMMENT '是否显示大合计',
                                    `IsSumLittle` int(11) NULL DEFAULT 0 COMMENT '是否显示小合计',
                                    `IsSumRight` int(11) NULL DEFAULT 0 COMMENT '是否显示右合计',
                                    `PercentModel` int(11) NULL DEFAULT 0 COMMENT '比率显示方式',
                                    PRIMARY KEY (`MyPK`) USING BTREE,
                                    INDEX `Sys_RptTemplate_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_rpttemplate
-- ----------------------------

-- ----------------------------
-- Table structure for sys_serial
-- ----------------------------
DROP TABLE IF EXISTS `sys_serial`;
CREATE TABLE `sys_serial`  (
                               `CfgKey` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'CfgKey',
                               `IntVal` int(11) NULL DEFAULT 0 COMMENT '属性',
                               PRIMARY KEY (`CfgKey`) USING BTREE,
                               INDEX `Sys_Serial_CfgKey`(`CfgKey`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_serial
-- ----------------------------
INSERT INTO `sys_serial` VALUES ('OID', 109);
INSERT INTO `sys_serial` VALUES ('UpdataCCFlowVer', 2025041809);
INSERT INTO `sys_serial` VALUES ('Ver', 2);

-- ----------------------------
-- Table structure for sys_sfapipara
-- ----------------------------
DROP TABLE IF EXISTS `sys_sfapipara`;
CREATE TABLE `sys_sfapipara`  (
                                  `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                  `DBSrcNo` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据源',
                                  `AttrKey` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '列英文名',
                                  `AttrName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '列中文名',
                                  `ApiParaModel` int(11) NULL DEFAULT 0 COMMENT '模式',
                                  `ApiParaStore` int(11) NULL DEFAULT 0 COMMENT '存储位置',
                                  `DataType` int(11) NULL DEFAULT 1 COMMENT '数据类型',
                                  `ExpDoc` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '常量表达式',
                                  PRIMARY KEY (`MyPK`) USING BTREE,
                                  INDEX `Sys_SFApiPara_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_sfapipara
-- ----------------------------
INSERT INTO `sys_sfapipara` VALUES ('9b37e86807c241acb104d9e2c0023efc', 'localWebApi', 'Token', '(loalWebApi数据源)获取Token', 1, 0, 1, 'bp.App.Demo.BuessUnit_LocalWebApi_GenerToken');
INSERT INTO `sys_sfapipara` VALUES ('d097522b19c241e7a70703fba7f585a5', 'Weather', 'Key', '(天气预报API)获取Key', 1, 0, 1, 'bp.App.Demo.Weather.BuessUnit_WeatherWebApi_GenerKey');

-- ----------------------------
-- Table structure for sys_sfcolumn
-- ----------------------------
DROP TABLE IF EXISTS `sys_sfcolumn`;
CREATE TABLE `sys_sfcolumn`  (
                                 `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                 `RefPKVal` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '实体主键',
                                 `AttrKey` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '列英文名',
                                 `AttrName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '列中文名',
                                 `DataType` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据类型',
                                 `DataTypeT` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据类型T',
                                 PRIMARY KEY (`MyPK`) USING BTREE,
                                 INDEX `Sys_SFColumn_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_sfcolumn
-- ----------------------------

-- ----------------------------
-- Table structure for sys_sfcolumnsln
-- ----------------------------
DROP TABLE IF EXISTS `sys_sfcolumnsln`;
CREATE TABLE `sys_sfcolumnsln`  (
                                    `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                    `RefPKVal` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '实体主键',
                                    `FrmID` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单',
                                    `AttrKey` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '列英文名',
                                    `AttrName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '列中文名',
                                    `IsEnable` int(11) NULL DEFAULT 1 COMMENT '启用?',
                                    `DataType` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '列中文名',
                                    `ToField` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '转换列名',
                                    PRIMARY KEY (`MyPK`) USING BTREE,
                                    INDEX `Sys_SFColumnSln_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_sfcolumnsln
-- ----------------------------

-- ----------------------------
-- Table structure for sys_sfdbsrc
-- ----------------------------
DROP TABLE IF EXISTS `sys_sfdbsrc`;
CREATE TABLE `sys_sfdbsrc`  (
                                `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                `Name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                `DBSrcType` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型',
                                `DBSrcTypeT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型',
                                `DBName` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据库名称/Oracle保持为空',
                                `ConnString` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '连接串/URL',
                                `WebApiResultModel` int(11) NULL DEFAULT 0 COMMENT '数据对象标准转换模式',
                                `WebApiResultObjEnName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '业务单元名称',
                                `WebApiResultObjEnNameT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '业务单元名称',
                                `AtPara` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'AtPara',
                                PRIMARY KEY (`No`) USING BTREE,
                                INDEX `Sys_SFDBSrc_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_sfdbsrc
-- ----------------------------
INSERT INTO `sys_sfdbsrc` VALUES ('local', '本机数据源', 'local', 'local', '', '', 0, '', '', '');
INSERT INTO `sys_sfdbsrc` VALUES ('localWebApi', '本机WebApi', 'WebApi', 'local', '', 'http://127.0.0.1:8089/jflow-web', 0, '', '', '@EnName=TS.Sys.SFDBSrcWebApi');
INSERT INTO `sys_sfdbsrc` VALUES ('Weather', '天气预报-和风API', 'WebApi', 'local', '', 'https://devapi.qweather.com/v7/weather', 1, 'bp.App.Demo.Weather.BuessUnit_ResultObj_WeatherWebApi', 'ResultObj:天气预报数据结果转换', '@EnName=TS.Sys.SFDBSrcWebApi');

-- ----------------------------
-- Table structure for sys_sfpara
-- ----------------------------
DROP TABLE IF EXISTS `sys_sfpara`;
CREATE TABLE `sys_sfpara`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `RefPKVal` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '实体主键',
                               `ParaKey` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '参数标记',
                               `ParaName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '参数名称',
                               `DataType` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据类型',
                               `IsSys` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '获取类型',
                               `Exp` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表达式',
                               `Idx` int(11) NULL DEFAULT 0 COMMENT '序号',
                               PRIMARY KEY (`MyPK`) USING BTREE,
                               INDEX `Sys_SFPara_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_sfpara
-- ----------------------------

-- ----------------------------
-- Table structure for sys_sfproc
-- ----------------------------
DROP TABLE IF EXISTS `sys_sfproc`;
CREATE TABLE `sys_sfproc`  (
                               `No` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '表英文名称',
                               `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表中文名称',
                               `FK_SFDBSrc` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据源',
                               `RequestMethod` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '请求模式',
                               `RequestMethodT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '请求模式',
                               `ConnString` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Host',
                               `SelectStatement` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '表达式',
                               `HeaderDoc` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '头部表达式',
                               `PostDoc` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Body表达式',
                               `ParamAlia` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '参数别名',
                               `ExpNote` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表达式说明',
                               `TestParas` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '测试用例',
                               `MsOfOK` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '执行成功提示',
                               `MsOfErr` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '执行失败提示',
                               `Remark` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                               `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '创建日期',
                               `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织编号',
                               `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
                               PRIMARY KEY (`No`) USING BTREE,
                               INDEX `Sys_SFProc_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_sfproc
-- ----------------------------
INSERT INTO `sys_sfproc` VALUES ('Batch_Delete', '删除', 'localWebApi', 'Get', 'Get', '', '/WF/API/Batch_Delete?token=@Token&workIDs=@WorkIDs', '', '', '', '', '@WorkIDs=', '', '', '', '', '', '@EnName=TS.FrmUI.SFProcWebApi');
INSERT INTO `sys_sfproc` VALUES ('ChenagePass', '修改密码', 'local', 'Get', 'Get', '', 'UPDATE Port_Emp SET Pas11s=~@Password~ WHERE No=~@Key~ AND 1=2', '', '', '', '', '', '', '', '', '', '', '@EnName=TS.FrmUI.SFProcSQL');
INSERT INTO `sys_sfproc` VALUES ('CreateBlankWorkID', '创建workID', 'localWebApi', 'Get', 'Get', '', '/WF/API/Node_CreateBlankWorkID?token=@Token&flowNo=@FlowNo', '', '', '', '', '@FlowNo=001', '', '', '', '', '', '@EnName=TS.FrmUI.SFProcWebApi');
INSERT INTO `sys_sfproc` VALUES ('DeleteMsgByWorkID', '删除流程消息提示', 'local', 'Get', 'Get', '', 'DELETE FROM Sys_SMS WHERE WorkID=~@Key~ ', '', '', '', '', '', '', '', '', '', '', '@EnName=TS.FrmUI.SFProcSQL');
INSERT INTO `sys_sfproc` VALUES ('DisEmp', '禁用人员登录', 'local', 'Get', 'Get', '', 'UPDATE Port_Emp SET EmpSta=1 WHERE No=~@Key~ ', '', '', '', '', '', '', '', '', '', '', '@EnName=TS.FrmUI.SFProcSQL');
INSERT INTO `sys_sfproc` VALUES ('Flow_DoFlowOver', '结束', 'localWebApi', 'Get', 'Get', '', '/WF/API/Flow_DoFlowOver?token=@Token&workIDs=@WorkIDs&stopFlowType=@StopFlowType', '', '', '', '', '@WorkIDs=@StopFlowType=1', '', '', '', '', '', '@EnName=TS.FrmUI.SFProcWebApi');
INSERT INTO `sys_sfproc` VALUES ('Flow_DoUnSend', '撤销', 'localWebApi', 'Get', 'Get', '', '/WF/API/Flow_DoUnSend?token=@Token&workIDs=@WorkIDs', '', '', '', '', '@WorkIDs=', '', '', '', '', '', '@EnName=TS.FrmUI.SFProcWebApi');
INSERT INTO `sys_sfproc` VALUES ('KickOutUserOnline', '踢出人员登录', 'local', 'Get', 'Get', '', 'DELETE FROM Port_Token WHERE EmpNo=~@Key~ ', '', '', '', '', '', '', '', '', '', '', '@EnName=TS.FrmUI.SFProcSQL');
INSERT INTO `sys_sfproc` VALUES ('Node_ReturnWork', '退回', 'localWebApi', 'Get', 'Get', '', '/WF/API/Node_ReturnWork?token=@Token&workID=@WorkID&returnToNodeIDStr=@ReturnToNodeIDStr&returnToEmp=@ReturnToEmp&msg=@Msg&isBackToThisNode=@IsBackToThisNode', '', '', '', '', '@WorkID=@ReturnToNodeIDStr=@ReturnToEmp=admin@Paras=@Msg=@IsBackToThisNode', '', '', '', '', '', '@EnName=TS.FrmUI.SFProcWebApi');
INSERT INTO `sys_sfproc` VALUES ('Node_SendWork', '发送', 'localWebApi', 'Get', 'Get', '', '/WF/API/Node_SendWork?token=@Token&workID=@WorkID&toNodeIDStr=@ToNodeIDStr&toEmps=@ToEmps&paras=@Paras&checkNote=@CheckNote', '', '', '', '', '@WorkID=@ToNodeIDStr=@ToEmps=admin@Paras=@CheckNote=审核通过', '', '', '', '', '', '@EnName=TS.FrmUI.SFProcWebApi');
INSERT INTO `sys_sfproc` VALUES ('Node_Shift', '移交', 'localWebApi', 'Get', 'Get', '', '/WF/API/Node_Shift?token=@Token&workID=@WorkID&toEmpNo=@ToEmpNo&msg=@Msg', '', '', '', '', '@WorkID=@ToEmpNo=yuwen@Msg=有事外出', '', '', '', '', '', '@EnName=TS.FrmUI.SFProcWebApi');
INSERT INTO `sys_sfproc` VALUES ('Port_SendMessage', '发送消息', 'localWebApi', 'Get', 'Get', '', '/WF/API/Port_SendMessage?token=@Token&toEmpNo=@ToEmpNo&title=@Title&message=@Message', '', '', '', '', '@ToEmpNo=admin@Title=消息发送测试@Message=消息测试xxxxxx', '', '', '', '', '', '@EnName=TS.FrmUI.SFProcWebApi');
INSERT INTO `sys_sfproc` VALUES ('UnDisEmp', '启用人员登录', 'local', 'Get', 'Get', '', 'UPDATE Port_Emp SET EmpSta=0 WHERE No=~@Key~ ', '', '', '', '', '', '', '', '', '', '', '@EnName=TS.FrmUI.SFProcSQL');

-- ----------------------------
-- Table structure for sys_sfsearch
-- ----------------------------
DROP TABLE IF EXISTS `sys_sfsearch`;
CREATE TABLE `sys_sfsearch`  (
                                 `No` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '表英文名称',
                                 `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表中文名称',
                                 `FK_SFDBSrc` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据源',
                                 `DBSrcType` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据表类型',
                                 `ResultNum` int(11) NULL DEFAULT 0 COMMENT '返回行数',
                                 `ConnString` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'ConnString',
                                 `RequestMethod` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '请求模式',
                                 `RequestMethodT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '请求模式',
                                 `SelectStatement` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表达式',
                                 `HeaderDoc` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '头部表达式',
                                 `PostDoc` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Body表达式',
                                 `ParamAlia` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '参数别名',
                                 `ExpNote` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表达式说明',
                                 `TestParas` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '测试用例',
                                 `JsonNode` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Json根节点',
                                 `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '创建日期',
                                 `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织编号',
                                 `IsPara` int(11) NULL DEFAULT 0 COMMENT 'IsPara',
                                 `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
                                 PRIMARY KEY (`No`) USING BTREE,
                                 INDEX `Sys_SFSearch_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_sfsearch
-- ----------------------------
INSERT INTO `sys_sfsearch` VALUES ('BJCityWeather', '北京天气预报', 'Weather', '', 0, '', 'Get', 'Get', '3d?location=101010100&key=@Key', '', '', '', '', '', '', '', '', 0, '@EnName=TS.FrmUI.SFSearchWebApi');
INSERT INTO `sys_sfsearch` VALUES ('CClist', '抄送', 'localWebApi', '', 0, '', 'Get', 'Get', '/WF/API/DB_CCList?token=@Token', '', '', '', '', '', '', '', '', 0, '@EnName=TS.FrmUI.SFSearchWebApi');
INSERT INTO `sys_sfsearch` VALUES ('Emp', '人员实体', 'local', '', 0, '', 'Get', 'Get', 'SELECT No as EmpNo,Name as EmpName,Tel,Email FROM Port_Emp WHERE No=~@Key~', '', '', '', '', '@Key=yuwen', '', '', '', 0, '@EnName=TS.FrmUI.SFSearchSQL');
INSERT INTO `sys_sfsearch` VALUES ('Emps', '人员集合', 'local', '', 1, '', 'Get', 'Get', 'SELECT No as EmpNo,Name as EmpName,Tel,Email FROM Port_Emp WHERE FK_Dept=~@Key~', '', '', '', '', '@Key=1001', '', '', '', 0, '@EnName=TS.FrmUI.SFSearchSQL');
INSERT INTO `sys_sfsearch` VALUES ('JNCityWeather', '济南天气预报', 'Weather', '', 0, '', 'Get', 'Get', '3d?location=101120101&key=@Key', '', '', '', '', '', '', '', '', 0, '@EnName=TS.FrmUI.SFSearchWebApi');
INSERT INTO `sys_sfsearch` VALUES ('MyDeptStations', '我的部门岗位', 'local', '', 1, '', 'Get', 'Get', 'SELECT A.FK_Dept as DeptNo, B.Name as DeptName, A.FK_Station AS StationNo, C.Name as StationName FROM Port_DeptEmpStation A, Port_Dept B, Port_Station C WHERE A.FK_Dept=B.No AND A.FK_Station=C.No AND A.FK_Emp=~@WebUser.No~', '', '', '', '', '', '', '', '', 0, '@EnName=TS.FrmUI.SFSearchSQL');
INSERT INTO `sys_sfsearch` VALUES ('Runinglist', '在途', 'localWebApi', '', 0, '', 'Get', 'Get', '/WF/API/DB_Runing?token=@Token', '', '', '', '', '', '', '', '', 0, '@EnName=TS.FrmUI.SFSearchWebApi');
INSERT INTO `sys_sfsearch` VALUES ('SpecCity', '指定城市', 'Weather', '', 0, '', 'Get', 'Get', '3d?location=@location&key=@Key', '', '', '', '', '@location=101120101', '', '', '', 0, '@EnName=TS.FrmUI.SFSearchWebApi');
INSERT INTO `sys_sfsearch` VALUES ('Student', '学生实体', 'local', '', 0, '', 'Get', 'Get', 'SELECT No as StudentNo,Name as StudentName,Tel,Email,Age,FK_BanJi FROM Demo_Student WHERE No=~@Key~', '', '', '', '', '@Key=0001', '', '', '', 0, '@EnName=TS.FrmUI.SFSearchSQL');
INSERT INTO `sys_sfsearch` VALUES ('Students', '学生集合', 'local', '', 1, '', 'Get', 'Get', 'SELECT No as StudentNo,Name as StudentName,Tel,Email,Age,FK_BanJi FROM Demo_Student WHERE FK_BanJi=~@Key~', '', '', '', '', '@Key=001', '', '', '', 0, '@EnName=TS.FrmUI.SFSearchSQL');
INSERT INTO `sys_sfsearch` VALUES ('Todolist', '待办', 'localWebApi', '', 0, '', 'Get', 'Get', '/WF/API/DB_Todolist?token=@Token', '', '', '', '', '', '', '', '', 0, '@EnName=TS.FrmUI.SFSearchWebApi');

-- ----------------------------
-- Table structure for sys_sftable
-- ----------------------------
DROP TABLE IF EXISTS `sys_sftable`;
CREATE TABLE `sys_sftable`  (
                                `No` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '表英文名称',
                                `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表中文名称',
                                `DBSrcType` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据表类型',
                                `IsPara` int(11) NULL DEFAULT 0 COMMENT '参数个数',
                                `CodeStruct` int(11) NULL DEFAULT 0 COMMENT '字典表类型',
                                `RootVal` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '根节点值',
                                `FK_Val` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '默认创建的字段名',
                                `TableDesc` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表描述',
                                `DefVal` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '默认值',
                                `NoGenerModel` int(11) NULL DEFAULT 1 COMMENT '编号生成规则',
                                `FK_SFDBSrc` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据源',
                                `SrcTable` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据源表',
                                `ColumnValue` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '显示的值(编号列)',
                                `ColumnText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '显示的文字(名称列)',
                                `ParentValue` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '父级值(父级列)',
                                `SelectStatement` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL,
                                `PostDoc` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'POST内容',
                                `HeaderDoc` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Header内容',
                                `ParamAlia` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '参数别名',
                                `JsonNode` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '根节点',
                                `RequestMethod` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'RequestMethod',
                                `FieldNo` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'FieldNo',
                                `FieldName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'FieldName',
                                `FieldParentNo` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'FieldParentNo',
                                `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '加入日期',
                                `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织编号',
                                `TestParas` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '测试参数',
                                `AtPara` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'AtPara',
                                PRIMARY KEY (`No`) USING BTREE,
                                INDEX `Sys_SFTable_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_sftable
-- ----------------------------
INSERT INTO `sys_sftable` VALUES ('City', '全部城市', 'SQL', 0, 0, '', '', '', '', 1, 'local', '', '', '', '', 'SELECT No,Name FROM Demo_City', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', '', '@EnName=TS.FrmUI.SFTableSQLNoName');
INSERT INTO `sys_sftable` VALUES ('CityPara', '城市(根据省份)', 'SQL', 1, 0, '', '', '', '', 1, 'local', '', '', '', '', 'SELECT No,Name FROM Demo_City WHERE ShengFen=~@Key~', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', '@Key=50', '@EnName=TS.FrmUI.SFTableSQLNoName');
INSERT INTO `sys_sftable` VALUES ('Demo_SFTable_City', '城市', 'WebApi', 1, 0, '100', '', '', '', 1, 'localWebApi', '', '', '', '', '/WF/API/Demo_SFTable_City?token=@Token&shengFenNo=@ShengFenNo', '', '', 'ShengFenNo=Key,SF,SFNo,', '', 'Get', 'BianHao', 'MingCheng', '', '2025-04-18 09:53', '', '@ShengFenNo=53', '@EnName=TS.FrmUI.SFTableWebApiNoName');
INSERT INTO `sys_sftable` VALUES ('Demo_SFTable_Depts', '部门', 'WebApi', 0, 1, '100', '', '', '', 1, 'localWebApi', '', '', '', '', '/WF/API/Demo_SFTable_Depts?token=@Token', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', '', '@EnName=TS.FrmUI.SFTableWebApiTree');
INSERT INTO `sys_sftable` VALUES ('Demo_SFTable_EmpsByDeptNo', '根据部门编号获得人员', 'WebApi', 1, 0, '100', '', '', '', 1, 'localWebApi', '', '', '', '', '/WF/API/Demo_SFTable_EmpsByDeptNo?token=@Token&deptNo=@DeptNo', '', '', 'DeptNo=FK_Dept', '', 'Get', '', '', '', '2025-04-18 09:53', '', '@DeptNo=100', '@EnName=TS.FrmUI.SFTableWebApiNoName');
INSERT INTO `sys_sftable` VALUES ('Demo_SFTable_MyDeptEmps', '我部门的同事', 'WebApi', 0, 0, '', '', '', '', 1, 'localWebApi', '', '', '', '', '/WF/API/Demo_SFTable_MyDeptEmps?token=@Token', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', '', '@EnName=TS.FrmUI.SFTableWebApiNoName');
INSERT INTO `sys_sftable` VALUES ('Demo_SFTable_MyDepts', '我的部门', 'WebApi', 0, 0, '', '', '', '', 1, 'localWebApi', '', '', '', '', '/WF/API/Demo_SFTable_MyDepts?token=@Token', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', '', '@EnName=TS.FrmUI.SFTableWebApiNoName');
INSERT INTO `sys_sftable` VALUES ('Demo_SFTable_MyStations', '我的岗位', 'WebApi', 0, 0, '', '', '', '', 1, 'localWebApi', '', '', '', '', '/WF/API/Demo_SFTable_MyStations?token=@Token', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', '', '@EnName=TS.FrmUI.SFTableWebApiTree');
INSERT INTO `sys_sftable` VALUES ('Demo_SFTable_ShengFen', '省份', 'WebApi', 0, 0, '100', '', '', '', 1, 'localWebApi', '', '', '', '', '/WF/API/Demo_SFTable_ShengFen?token=@Token', '', '', '', '', 'Get', 'BianHao', 'MingCheng', '', '2025-04-18 09:53', '', '', '@EnName=TS.FrmUI.SFTableWebApiNoName');
INSERT INTO `sys_sftable` VALUES ('DeptEmps', '人员', 'SQL', 1, 0, '', '', '', '', 1, 'local', '', '', '', '', 'SELECT No,Name FROM Port_Emp WHERE FK_Dept=~@Key~', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', ' @Key=100', '@EnName=TS.FrmUI.SFTableSQLNoName');
INSERT INTO `sys_sftable` VALUES ('Depts', '部门', 'SQL', 0, 1, '', '', '', '', 1, 'local', '', '', '', '', 'SELECT No,Name,ParentNo FROM Port_Dept ', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', '', '@EnName=TS.FrmUI.SFTableSQLTree');
INSERT INTO `sys_sftable` VALUES ('MyDeptEmps', '我部门的同事', 'SQL', 0, 0, '', '', '', '', 1, 'local', '', '', '', '', 'SELECT No,Name FROM Port_Emp WHERE FK_Dept=~@WebUser.DeptNo~', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', '', '@EnName=TS.FrmUI.SFTableSQLNoName');
INSERT INTO `sys_sftable` VALUES ('MyDepts', '我的部门', 'SQL', 0, 0, '', '', '', '', 1, 'local', '', '', '', '', 'SELECT A.No,A.Name FROM Port_Dept A, Port_DeptEmp B WHERE A.No=B.FK_Dept AND B.FK_Emp=~@WebUser.No~ ', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', '', '@EnName=TS.FrmUI.SFTableSQLNoName');
INSERT INTO `sys_sftable` VALUES ('MyStations', '我的岗位', 'SQL', 0, 0, '', '', '', '', 1, 'local', '', '', '', '', 'SELECT A.No,A.Name FROM Port_Station A, Port_DeptEmpStation B WHERE A.No=B.FK_Station AND B.FK_Emp=~@WebUser.No~ ', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', '', '@EnName=TS.FrmUI.SFTableSQLNoName');
INSERT INTO `sys_sftable` VALUES ('MySubDepts', '我的子部门树', 'SQL', 0, 1, '', '', '', '', 1, 'local', '', '', '', '', 'SELECT No,Name,ParentNo FROM Port_Dept WHERE ParentNo=~@WebUser.DeptNo~ OR No=~@WebUser.DeptNo~ ', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', '', '@EnName=TS.FrmUI.SFTableSQLTree');
INSERT INTO `sys_sftable` VALUES ('PianQu', '片区', 'SQL', 0, 0, '', '', '', '', 1, 'local', '', '', '', '', 'SELECT No,Name FROM Demo_PQ ', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', '', '@EnName=TS.FrmUI.SFTableSQLNoName');
INSERT INTO `sys_sftable` VALUES ('PianQuPara', '省份(根据片区)', 'SQL', 1, 0, '', '', '', '', 1, 'local', '', '', '', '', 'SELECT No,Name FROM Demo_ShengFen WHERE FK_PQ=~@Key~', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', '@Key=DB', '@EnName=TS.FrmUI.SFTableSQLNoName');
INSERT INTO `sys_sftable` VALUES ('ShengFen', '全部省份', 'SQL', 0, 0, '', '', '', '', 1, 'local', '', '', '', '', 'SELECT No,Name FROM Demo_ShengFen', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', '', '@EnName=TS.FrmUI.SFTableSQLNoName');
INSERT INTO `sys_sftable` VALUES ('SubDepts', '子部门', 'SQL', 1, 0, '', '', '', '', 1, 'local', '', '', '', '', 'SELECT No,Name,ParentNo FROM Port_Dept WHERE ParentNo=~@Key~', '', '', '', '', 'Get', '', '', '', '2025-04-18 09:53', '', ' @Key=100', '@EnName=TS.FrmUI.SFTableSQLNoName');

-- ----------------------------
-- Table structure for sys_sftabledtl
-- ----------------------------
DROP TABLE IF EXISTS `sys_sftabledtl`;
CREATE TABLE `sys_sftabledtl`  (
                                   `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                   `FK_SFTable` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '外键表ID',
                                   `BH` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'BH',
                                   `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                   `ParentNo` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '父节点ID',
                                   `OrgNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                                   `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序号',
                                   PRIMARY KEY (`MyPK`) USING BTREE,
                                   INDEX `Sys_SFTableDtl_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_sftabledtl
-- ----------------------------

-- ----------------------------
-- Table structure for sys_sms
-- ----------------------------
DROP TABLE IF EXISTS `sys_sms`;
CREATE TABLE `sys_sms`  (
                            `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                            `Sender` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送人(可以为空)',
                            `SendTo` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送给(可以为空)',
                            `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '写入时间',
                            `Mobile` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '手机号(可以为空)',
                            `MobileSta` int(11) NULL DEFAULT 0 COMMENT '消息状态',
                            `MobileInfo` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '短信信息',
                            `Email` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Email(可以为空)',
                            `EmailSta` int(11) NULL DEFAULT 0 COMMENT 'EmaiSta消息状态',
                            `EmailTitle` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                            `EmailDoc` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '内容',
                            `SendDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送时间',
                            `IsRead` int(11) NULL DEFAULT 0 COMMENT '是否读取?',
                            `IsAlert` int(11) NULL DEFAULT 0 COMMENT '是否提示?',
                            `WorkID` int(11) NULL DEFAULT 0 COMMENT 'WorkID',
                            `MsgFlag` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '消息标记(用于防止发送重复)',
                            `MsgType` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '消息类型(CC抄送,Todolist待办,Return退回,Etc其他消息...)',
                            `AtPara` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'AtPara',
                            PRIMARY KEY (`MyPK`) USING BTREE,
                            INDEX `Sys_SMS_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_sms
-- ----------------------------
INSERT INTO `sys_sms` VALUES ('1d3c1109d469436eac00189abfd742b5', 'admin', 'yuwen', '2025-04-18 09:54', '0531-82374939', 0, '有新工作{集团总部 - admin 在 2025-04-18 09:54 发起}需要您处理, 发送人:admin, admin,打开http://127.0.0.1:8089/jflow-web/WF/Do.htm?DoType=OF&Token=b868a23b1ab74a94bf63921898c8f1f0_135699599_yuwen_102 .', 'yuwen@ccflow.org', 0, '新工作{集团总部 - admin 在 2025-04-18 09:54 发起},发送人admin,admin', '有新工作{集团总部 - admin 在 2025-04-18 09:54 发起}需要您处理, 发送人:admin, admin,打开http://127.0.0.1:8089/jflow-web/WF/Do.htm?DoType=OF&Token=b868a23b1ab74a94bf63921898c8f1f0_135699599_yuwen_102 .', '', 0, 0, 135699599, 'WKAlt103_135699599', 'SendSuccess', '@FK_Flow=001@WorkID=135699599@NodeID=102@FK_Node=102@OpenUrl=http://127.0.0.1:8089/jflow-web/WF/Do.htm?DoType=OF&Token=b868a23b1ab74a94bf63921898c8f1f0_135699599_yuwen_102@PushModel=Email');

-- ----------------------------
-- Table structure for sys_user
-- ----------------------------
DROP TABLE IF EXISTS `sys_user`;
CREATE TABLE `sys_user`  (
                             `user_id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '用户ID',
                             `dept_id` bigint(20) NULL DEFAULT NULL COMMENT '部门ID',
                             `user_name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '用户账号',
                             `nick_name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '用户昵称',
                             `user_type` varchar(2) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '00' COMMENT '用户类型（00系统用户）',
                             `email` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '用户邮箱',
                             `phonenumber` varchar(11) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '手机号码',
                             `sex` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '用户性别（0男 1女 2未知）',
                             `avatar` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '头像地址',
                             `password` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '密码',
                             `status` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '帐号状态（0正常 1停用）',
                             `del_flag` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '删除标志（0代表存在 2代表删除）',
                             `login_ip` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '最后登录IP',
                             `login_date` datetime NULL DEFAULT NULL COMMENT '最后登录时间',
                             `create_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '创建者',
                             `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
                             `update_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '更新者',
                             `update_time` datetime NULL DEFAULT NULL COMMENT '更新时间',
                             `remark` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                             `under_leader` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '直属领导账号',
                             `under_leaderName` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '直属领导名称',
                             PRIMARY KEY (`user_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 15 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '用户信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_user
-- ----------------------------
INSERT INTO `sys_user` VALUES (1, 100, 'admin', '驰骋BMP超管', '00', '6666@163.com', '15888888888', '0', '/profile/avatar/2023/10/24/blob_20231024153507A001.png', '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', '0', '0', '127.0.0.1', '2025-04-19 23:54:53', 'admin', '2023-08-13 20:49:44', '', '2025-04-19 23:54:53', '管理员', NULL, NULL);
INSERT INTO `sys_user` VALUES (2, 100, 'yuwen', '钰雯', '00', 'ry@qq.com', '15666666666', '1', '', '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', '0', '0', '127.0.0.1', '2025-04-19 20:30:45', 'admin', '2023-08-13 20:49:44', '', '2025-04-19 20:30:45', '测试员', NULL, NULL);
INSERT INTO `sys_user` VALUES (3, 1001, 'zhanghaicheng', '张海成', '00', 'ry@qq.com', '15666666666', '1', '', '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', '0', '0', '127.0.0.1', '2023-08-13 20:49:44', 'admin', '2023-08-13 20:49:44', '', NULL, '测试员', NULL, NULL);
INSERT INTO `sys_user` VALUES (4, 1001, 'zhangyifan', '张一帆', '00', 'ry@qq.com', '15666666666', '1', '', '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', '0', '0', '127.0.0.1', '2023-08-13 20:49:44', 'admin', '2023-08-13 20:49:44', '', NULL, '测试员', NULL, NULL);
INSERT INTO `sys_user` VALUES (5, 1001, 'zhoushengyu', '周升雨', '00', 'ry@qq.com', '15666666666', '1', '', '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', '0', '0', '127.0.0.1', '2023-08-13 20:49:44', 'admin', '2023-08-13 20:49:44', '', NULL, '测试员', NULL, NULL);
INSERT INTO `sys_user` VALUES (6, 1002, 'qifenglin', '祁凤林', '00', 'ry@qq.com', '15666666666', '1', '', '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', '0', '0', '127.0.0.1', '2023-08-13 20:49:44', 'admin', '2023-08-13 20:49:44', '', NULL, '测试员', NULL, NULL);
INSERT INTO `sys_user` VALUES (7, 1002, 'zhoutianjiao', '周天娇', '00', 'ry@qq.com', '15666666666', '1', '', '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', '0', '0', '127.0.0.1', '2023-08-13 20:49:44', 'admin', '2023-08-13 20:49:44', '', NULL, '测试员', NULL, NULL);
INSERT INTO `sys_user` VALUES (8, 1003, 'guoxiangbin', '郭祥斌', '00', 'ry@qq.com', '15666666666', '1', '', '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', '0', '0', '127.0.0.1', '2023-08-13 20:49:44', 'admin', '2023-08-13 20:49:44', '', NULL, '测试员', NULL, NULL);
INSERT INTO `sys_user` VALUES (9, 1003, 'fuhui', '福惠', '00', 'ry@qq.com', '15666666666', '1', '', '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', '0', '0', '127.0.0.1', '2023-08-13 20:49:44', 'admin', '2023-08-13 20:49:44', '', NULL, '测试员', NULL, NULL);
INSERT INTO `sys_user` VALUES (10, 1004, 'yangyilei', '杨依雷', '00', 'ry@qq.com', '15666666666', '1', '', '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', '0', '0', '127.0.0.1', '2023-08-13 20:49:44', 'admin', '2023-08-13 20:49:44', '', NULL, '测试员', NULL, NULL);
INSERT INTO `sys_user` VALUES (11, 1004, 'guobaogeng', '郭宝庚', '00', 'ry@qq.com', '15666666666', '1', '', '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', '0', '0', '127.0.0.1', '2023-08-13 20:49:44', 'admin', '2023-08-13 20:49:44', '', NULL, '测试员', NULL, NULL);
INSERT INTO `sys_user` VALUES (12, 1005, 'liping', '李萍', '00', 'ry@qq.com', '15666666666', '1', '', '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', '0', '0', '127.0.0.1', '2023-08-13 20:49:44', 'admin', '2023-08-13 20:49:44', '', NULL, '测试员', NULL, NULL);
INSERT INTO `sys_user` VALUES (13, 1005, 'liyan', '李言', '00', 'ry@qq.com', '15666666666', '1', '', '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', '0', '0', '127.0.0.1', '2023-08-13 20:49:44', 'admin', '2023-08-13 20:49:44', '', NULL, '测试员', NULL, NULL);
INSERT INTO `sys_user` VALUES (14, 1099, 'Guest', '外来人员', '00', 'ry@qq.com', '15666666666', '1', '', '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', '0', '0', '127.0.0.1', '2023-08-13 20:49:44', 'admin', '2023-08-13 20:49:44', '', NULL, '测试员', NULL, NULL);

-- ----------------------------
-- Table structure for sys_user_post
-- ----------------------------
DROP TABLE IF EXISTS `sys_user_post`;
CREATE TABLE `sys_user_post`  (
                                  `user_id` bigint(20) NOT NULL COMMENT '用户ID',
                                  `post_id` bigint(20) NOT NULL COMMENT '岗位ID',
                                  PRIMARY KEY (`user_id`, `post_id`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '用户与岗位关联表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_user_post
-- ----------------------------
INSERT INTO `sys_user_post` VALUES (2, 1);
INSERT INTO `sys_user_post` VALUES (3, 2);
INSERT INTO `sys_user_post` VALUES (4, 7);
INSERT INTO `sys_user_post` VALUES (5, 7);
INSERT INTO `sys_user_post` VALUES (6, 3);
INSERT INTO `sys_user_post` VALUES (7, 8);
INSERT INTO `sys_user_post` VALUES (8, 4);
INSERT INTO `sys_user_post` VALUES (9, 10);
INSERT INTO `sys_user_post` VALUES (10, 5);
INSERT INTO `sys_user_post` VALUES (11, 10);
INSERT INTO `sys_user_post` VALUES (12, 6);
INSERT INTO `sys_user_post` VALUES (13, 11);
INSERT INTO `sys_user_post` VALUES (14, 12);

-- ----------------------------
-- Table structure for sys_user_role
-- ----------------------------
DROP TABLE IF EXISTS `sys_user_role`;
CREATE TABLE `sys_user_role`  (
                                  `user_id` bigint(20) NOT NULL COMMENT '用户ID',
                                  `role_id` bigint(20) NOT NULL COMMENT '角色ID',
                                  PRIMARY KEY (`user_id`, `role_id`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '用户和角色关联表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of sys_user_role
-- ----------------------------
INSERT INTO `sys_user_role` VALUES (1, 1);
INSERT INTO `sys_user_role` VALUES (2, 2);

-- ----------------------------
-- Table structure for sys_userloglevel
-- ----------------------------
DROP TABLE IF EXISTS `sys_userloglevel`;
CREATE TABLE `sys_userloglevel`  (
                                     `No` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                     `Name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                     PRIMARY KEY (`No`) USING BTREE,
                                     INDEX `Sys_UserLogLevel_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_userloglevel
-- ----------------------------

-- ----------------------------
-- Table structure for sys_userlogt
-- ----------------------------
DROP TABLE IF EXISTS `sys_userlogt`;
CREATE TABLE `sys_userlogt`  (
                                 `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                 `EmpNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '用户账号',
                                 `EmpName` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '用户名',
                                 `RDT` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录日期',
                                 `IP` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'IP',
                                 `Docs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '说明',
                                 `LogFlag` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型',
                                 `LevelText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '级别',
                                 PRIMARY KEY (`MyPK`) USING BTREE,
                                 INDEX `Sys_UserLogT_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_userlogt
-- ----------------------------
INSERT INTO `sys_userlogt` VALUES ('0125d8638f6e441d85dd8abe33ca2e7d', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapAttr WHERE FK_MapData= ~ND1Rpt~ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('02ee398e8bdb40ffaa55c1c0e84748d1', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('03feddfecf8f490e81ef57b02a0d941e', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('048cec55f6c444abb1ca46e8b8901f71', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('04905eead21f42819b306afa6bb5aae2', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('04c7a4b59e7b4a548bf9d6ddb5462d2e', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('0585f41f97784f0fbc480ec8d4bb39e7', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('060b1e50ecac494580e8e9257eaf1198', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_NodeEmp WHERE   FK_Node IN (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('08405a1a42f844cdae2e0801a20c4927', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('086e02cc05414ab385b47607dd5e86c2', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('0912ff4ea88f4255b65fef20c0f3c2dd', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('0b7d33cd22ba41bf9592dd8a41213ce4', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('0c6f2b3a0ae94d1b9c5ca5d12f050655', '', '', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Port_Dept', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('0cc6ccd2f7ac47f1bd4ebe0046fbaa31', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('0d4f4290c1fb43c2bd9df634934d5274', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('0fd1ab550bdb4c98bb13c8d64e4f4e24', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('10ac3ba3747b490396c1e4eccc0ac5af', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_GroupField WHERE FrmID= ~ND1Rpt~ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1237cac3064040779cdeb8bae51bd5a9', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('12b57fea271f464c8c59d0e0ff93924c', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:\n\n\nDELETE FROM Demo_PQ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1374ef87de7a4f3d8e82b02d568cba34', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('13843d16c7bd4117b404eaf38b543139', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\n\nDELETE FROM Sys_GloVar WHERE GroupKey=~DefVal~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('143fa845b7d4403ba5b35571ba774dc5', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1447ce578f4b43fcb3ca46c2aa016971', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('146f3d1b984f4a2c86c2a5ffc9bfdbb1', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('14f6a120a9714c50be0aeda757d79eaf', '', '', '2025-04-18 09:50', '', '执行的SQL:DELETE FROM AA', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('16b0ddcbdae842ae91d21e430c4b280f', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('16cc8b95b6ce4c0689a5977bfa24d256', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE  FROM WF_LabNote WHERE FK_Flow=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('16f516e48fe2481b88c0654769e37a84', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM  Sys_FrmEvent WHERE RefFlowNo=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('17c7b2f029f440bebf244ade226a384d', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~BillFileType~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1866ed86d1c443a99d19ed3422ea66a9', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('18d21eed70e1440abd2d3a3cbacce6ba', '', '', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Port_Emp', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('18fdc4f5fa544869ba63d42b167281d5', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_GenerWorkerlist WHERE FK_Flow=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1a3e8b2ebe4d49539d413cef25ff8cf2', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1a8791fc046b4ebb9e0f0c520156b39c', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1ab1e2a2025341ce9b0f29f995e6df91', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:\n\nDELETE FROM Demo_Student', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1afebcdd3f5341f18718a92e3f678655', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1b1cfe7c901846fcae316cad571e4cca', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1c8a49e949e240c59f72fb8afcf6f407', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1d045cc97030411cbfbde567f5dc828f', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1d085fe25784452d931a3157d8c66e7d', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~SrcType~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1d57f7a6468543519f2a2d6bbb75481d', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1dbcc6d6474444689b15cd24d582a694', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1e47f92104a24b18bb5af38b7805d5b7', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_FrmImg WHERE FK_MapData= ~ND1Rpt~ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1e5e5c7b32ba4f9887d190e3c6a781d8', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1ec07aca841d4ebca1082207dfa7fcb9', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1faa505ea48445daaeb7caff9e5bec23', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1fdad34dafa14f0eaca7fa1adafd6783', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1fdb513daa124fa09cace13b8e9984bf', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('1fece099b1be4a42929b5161e9a00f0a', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('2058008fb63d47fca75f046bcbc5c36c', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_SelectAccper   WHERE FK_Node in (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('2288a079745a4ca48b91750bd036507a', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_SelectAccper WHERE   FK_Node IN (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('228d69ef965d456d99a6918ad9ab7814', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('22cec125257949688ee5c580d910b92e', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE  FROM WF_Node WHERE FK_Flow=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('23b33603e61a48c897ef0d2efe1b6698', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('23f632987c624240bd309dd6ba0f3cb5', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM Sys_FrmPrintTemplate WHERE  NodeID in (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('243482cd61c347d78aec05272b31a0a4', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_GenerWorkFlow WHERE FK_Flow=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('24d29181926749dbbe7d4c7327036576', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('254cb6a34c3946c4a6f6e00496b154cc', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_FrmEvent WHERE FrmID= ~ND1Rpt~ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('26d21f346fb64067a62b1d27568e6735', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('28480d4bf4a649a2bcf8fc69bf89e726', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('29ad85f68ccd42b399a46efc77109659', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('2b3959b20ae8426d9b4882f319e4e2ea', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_RememberMe   WHERE FK_Node in (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('2beb7af1e8b545b8ad7486d1d11b98f8', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('2cd46f3a4fb8489ab8e8f21ab0bee7b0', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('2d3a6cd786e244e8a373fffb6ef8ea62', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~DBSrcType~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('2e791456e12e433f86e797ee8102ae17', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_Cond WHERE RefFlowNo=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('2ea30ebb6300482dadbe1d319421b869', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\n\nDELETE FROM Sys_Enum WHERE EnumKey =~OpenModel~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('2ea53c3699de445590842b248f17881f', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('2f7b82bf4b7349fbac66ddae5dbf5a8e', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_Flow WHERE WF_Flow.No=:No', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('2fcbd4c643104175a5d70b320c118717', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapExt WHERE DoWay=~0~ or DoWay=~None~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('304c656b4bd347ddba4a08caa49b70a0', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_CCList WHERE FlowNo=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('307a163dda6f4ba09f29c1c72733b369', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('308f2efbc028461e8fa903d16282ea46', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('30c89447ffff40bebb4886010f22fa20', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_GenerWorkerlist WHERE FK_Flow=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('31bd8eee40e74ac680816172e203a898', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('32102ff88b5842cfbf4a7ef9dc995467', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('321fb6112cf1458d9c7cafa3575962f9', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~FrmTrackSta~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3583b42d33f142f686a907f43ed98247', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('35cab7752c6c48b5bf7367d66895dfa2', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_CCList WHERE FlowNo=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('372cc0649fb74d49b92fb2b091af2b8a', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapFrame WHERE FK_MapData= ~ND1Rpt~ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('378fbb00f9624f858ffe4bd99d9f05ca', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\n\nDELETE FROM Sys_MapAttr WHERE KeyOfEn=~MyNum~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3810aac2361d4bb9805d1b107aa284fc', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('382278448118483e92430df718d356a9', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3881c577d5c946858d673a450de6714e', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('39a1eedd2f864dc2a33d50ef72e75157', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3a63583cd22e4716ab68bca069b3945e', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_RememberMe   WHERE FK_Node in (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3a6b161bf95747e7ac55571c8ad86f6c', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3a8599403b484c0988a6214f87dbdebb', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3b9070479eef4d9c94e9c4937a9b5ea6', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3c2522579b734dda97f1a133d8f09c13', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3c2845c499104115a2c331b849056136', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_GenerWorkerlist WHERE FK_Node IN (SELECT NodeID From WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3d89488129374390a444b5e17ff42bcc', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3d9e1cea5f6d4715939837df409432ee', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3ddfd1419ff4402a8fb9d330faf60d0c', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_SMS WHERE WorkID=135699599', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3e5d19c933af4fb889373e0f6817924e', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3ea4bc7ceae44622a44d6f29c0d07109', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3f0f3f1b47024851b8dce380ea47f02c', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_GroupField WHERE CtrlType=~FWC~ and CTRLID is null', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('3f159f6a2c3946a2a3025a83ce1e4bcc', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('42e1e4b0d1114c068ae4f581788a7c82', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('42eeb940674f405ca06704104b2387cb', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\n\nDELETE FROM Sys_Enum where enumkey=~SearchUrlOpenType~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('430bd7840a5b4d0bbed74dadd0ec7c07', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:\n\n\nDELETE FROM Demo_Customer', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4584728896d54ba6bf476f7ea6a80f27', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('45b2ef24a62d417fb48a4c1b18169db0', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4614c27c1d014397adb3ad8f79a4df05', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapData WHERE Sys_MapData.No=:No', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('46c031902e2c4c10beecb29835b46562', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('46fc51de573748618fce567e8e3e5955', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_FrmRB WHERE FK_MapData= ~ND1Rpt~ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('48ca9674e6d244b0955d30a57621b67f', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('48f4467ef62f4345b5dab4f9364b0da7', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4a82bd9601124328a5dbc9c3667b4c9b', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_CCList WHERE FlowNo=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4a9eed8c551341b1b0ed53064cfd2a5e', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\n\nDELETE FROM Sys_Enum WHERE EnumKey =~SelectorModel~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4abaed9e61cc4012aca90db585b8fe9e', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4ac9edbc435c450cbb428654c793b707', '', '', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Port_DeptEmp', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4ada6b8eb1014c5e95e58f3380fa07c7', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4b7522879baa4b79a8e340648e99b125', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~EventDoType~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4b8cc283572d45c39e13ffd6b012951e', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4c91d803d185421598898aea3614cea4', 'admin', '若依', '2025-04-19 16:18', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapExt WHERE DoWay=~0~ or DoWay=~None~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4c9292b3ca3f416bbf684ab82ff42bc9', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_RememberMe   WHERE FK_Node in (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4d48288927b84c0ab8fb5c5575d9f0f8', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4da0bc0e2db544e8aa64f98f5662e571', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_GenerWorkerlist WHERE WorkID=:WorkID AND FK_Node =:FK_Node', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4e5822e5ae4b4622bde802e8682a21ac', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4e71296192a34866b8b754952d67d4ad', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4e7de45233134f70bcbc7548d16f49b6', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('4ebe6c82ad404f329f0d4bdbc01944a0', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_GroupField WHERE CtrlType=~FWC~ and CTRLID is null', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('51ba4a61f2cb403f91acba1a3dadcb23', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('52c2a0a8bd3241409fa9e4c9b64abd08', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('585e9c844b394f2fa92269f96bfd0c71', '', '', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Port_DeptEmp', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('58622fa43ed349178dce7b6c5123aa7d', '', '', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Port_Dept', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('58da5f116f8a4367ac059478cfb3504a', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_Direction  WHERE Node NOT IN (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~) AND FK_Flow=~001~ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('59f857bacc024aa09be0a0650233d572', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('5a2efd091cb748d899f02143b71f0248', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('5b1efc6eeec04b96a1de6a9b2547fa5a', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('5b9ffa880f1647ce9ef02810f7be63bf', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('5c090a36816342e2911e4584ebc40cce', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('5ca08c16a80940938f694f4f2da4fa3d', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~FormType~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('5d13a282b11b4b87b1c31b6ae0318a69', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_Direction  WHERE ToNode NOT IN (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~) AND FK_Flow=~001~ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('5e1cbee132524aeb80957bf79e67a27d', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_FrmBtn WHERE FK_MapData= ~ND1Rpt~ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('5e70223826e4486f8ed5a830d83682c0', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_Direction WHERE FK_Flow=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('5ef29d130a89419fac68845edd412bcd', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_GroupField WHERE FrmID=~ND1Rpt~ AND  OID NOT IN (SELECT GroupID FROM Sys_MapAttr WHERE FK_MapData = ~ND1Rpt~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('5f738027c8404125943503ff763ba023', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('600aa5005d3a4ab496de07bd6e39eac6', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('605f3a4a814f44c2a95d3a6f73131cea', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('61ea443512724d13ac4478676139bf62', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('628634c9bd024930902e98a44d97d67f', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_Direction WHERE Node=ToNode', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6302bdce10084994be96f300bd4e9e22', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~CodeStruct~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('630eb53f870a4cfcaa98b42b2d796e1c', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6320c3ada51c44d8a4ecdcd50f4e0c83', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('63d41beb6d524955a04e1bf406c70d3d', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('641fe7cbce8a4868a8835d411cc61552', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapAttr WHERE FK_MapData=~ND104~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('648fe9f79a2741f8b97e80d027862cb9', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~NodeFormType~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('65a74fad6e024abf833208383c3e24ef', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('65ef3d4d2d184b11b7fb54f7f2ad01c6', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('663b5c55d47b43879db3745af2b3fbe0', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('665afa1d281d49b49d810ec341dfa9f5', '', '', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Port_StationType', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('66ef430ce1334f31b93f05edbafd0072', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_FrmSln WHERE FK_MapData= ~ND1Rpt~ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('677ae5152e94425bbb1b5e1cbb21d9c9', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('678a5a88484340d7be7e65f34af0d57d', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~BlockModel~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('689208256bce4de8b96237dd9792b66f', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('68984917f831455b806092381bc05810', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~FrmEnableRole~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('69875ddfdb4446d09298546e24866adc', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6a0034f22dbe4feda20dda23cc11b226', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6a2885abcf9c4500858b4f693ae4a54e', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6b1b2e25f4f948f0900b3eb7e3ba2921', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapDtl WHERE FK_MapData=~ND1Rpt~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6c882e2e371a436d916bc32613fe3d1a', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey IN (~DeliveryWay~,~RunModel~,~OutTimeDeal~,~FlowAppType~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6d18ecb658f14b7c9da00e3397b35005', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6dae450ea45f4ef79cffa6cc3452db23', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6db0099f76c346589e409b9115959ac1', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~FTCSta~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6db404fe09d54027a77be071eff55e02', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6eafd9be4ef94da2afe9f21504d38174', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6f36d835f63b48b39e62a78981a69a60', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6f7e5de1db9f48298dcbed0ac50e8d21', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_TransferCustom   WHERE FK_Node in (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6fc0aa09129a4c1185c83a7192d5dd4b', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6fd4e98c40ba4d1a8014ae3e7d14a22a', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_CCList WHERE FlowNo=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('6fdc2ef99ae144dd9d75d7408a958691', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('7147e87dcc3f4b37892f3da2aebbfc43', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_CCRole WHERE NodeID in (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('73494ac7585343ad9f3ef024ea0db70e', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('735594c10f394d0b8a9896f1c358db7e', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_FlowSort ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('73774b78af384c84977d9891eeb0a0a0', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('75cbc9ad401b47148557f16d8fd72e48', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('77b4709f49904cd8a041e70f9f244684', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_NodeDept WHERE   FK_Node IN (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('784b14add8a9465eaee33fe1cc7c726f', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_NodeEmp  WHERE   FK_Node IN (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('787fbbc3ca5742bc8c3283dceba61fb2', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('79686263219c4f509bf8d76ed8a40a20', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('7ac2c5a250d343f3bb0d10765acea50d', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~CondModel~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('7ac566040012481096d6745aa8295adf', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_SelectAccper   WHERE FK_Node in (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('7af17add09cf4bfe9333cbe789599405', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('7b166383a9b6462a9965789e67cf2164', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~SelectAccepterEnable~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('7b654eff0f5f4192abb124ade75dbcfc', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('7bc1a085576840038c9f1dc1c6d67044', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:\n\n\nDELETE FROM Demo_Product', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('7c3e8008579448c798ccefd2e2bc8dbc', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_CH WHERE FK_Flow=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('7cce5aef148d41298b35207838e6b944', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('7d515b89bd4a4d7baf490e8c06af222c', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('7e093cea43f74640b27ce5ae81c4ebd5', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('7fcf0016644d42119cd8c0efaabe4d3b', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8046ec9c4c22497eb99fd752f4c43f1d', '', '', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Port_DeptEmpStation', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('804d63973099495ca3ae66d239997b57', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('81043240f0c943a7966604666a2ef5a9', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('812e8b1d33e64ab7ae6c390d6fb27a89', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~RunModel~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('81a634187a8747aea826ccfc1a48ebdb', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('81afa963591840e3936c6db35aac25de', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('821ce545434f462a9279acb453913770', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_CH WHERE FK_Flow=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('821f0238f6b44040988e269c7731154e', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('825f1842e19243c38fca7efaf89d55ad', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapAttr WHERE FK_MapData=~ND102~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8260b7743d494d9388305bb8daf22c6d', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_NodeStation WHERE FK_Node IN (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8393b0eaaab8413ead3aef89721fd6ef', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_GroupField WHERE CtrlType=~FWC~ and CTRLID is null', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8395dd1006c649ffa39b9de964ca7e01', 'admin', '若依', '2025-04-19 16:18', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapExt WHERE DoWay=~0~ or DoWay=~None~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('854e5624d1194a6b87f57b4ffb5ddf61', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey IN (~TodolistModel~,~CCStaWay~,~TWay~ )', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('85582efe3e6246a4842988876208e0fd', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8598494ce47c484b97b5ea21bc25e325', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapExt WHERE FK_MapData= ~ND1Rpt~ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8728051090784880bb126e72a8ebc3a9', '', '', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Port_Emp', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('88180c12c9264a9997df98d9a12ada2c', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM Sys_FrmSln WHERE FK_Flow=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8a0fd72079fe4a8fafb802ef5b7602de', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8a92648dc23143d88738a97ffbf758fb', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8b3bf033bca9496f83e75d9baee47824', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8b7e2c9e875e47ee830c1d93c83ad8d4', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Demo_BanJi', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8b83cea9a3264c26af0ea7818dea072f', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8bd745d5f7034030b22f851d4c492e4d', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8d277380a71a424c815f40791228cb17', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_GenerWorkFlow WHERE FK_Flow=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8d8110a0dd2d449083f8a9876e4833ba', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8e067fe4d19b40e8936525c5ad0874e9', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~FrmType~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8e914e89a4a54fc5a391ad19e797c486', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8ea05460115545d7bf5b6592d4de33cc', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('8ea6bbdeac5f4a7eb77e2c8b5de95cdc', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('909cabb8d7ad451c923b546c6dc47a38', '', '', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Port_Station', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('90d1f7a5c47f436c90ff1493a66c141c', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_GenerWorkerlist WHERE WorkID=:WorkID AND FK_Node =:FK_Node', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('90e11cc1cd7d4eb68b2e22c489210eb7', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('9145b76255c24a4385a514ea641c3f67', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~EventDoType~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('92ba7e7154cf492eb8d54b77726d6963', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('930032001f954be2a26f28bb995758c5', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM  WF_Cond WHERE FK_Flow=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('931918e3bc644d72aef0a89a919b2744', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('947cbb573bef4600b520e97b99f7933b', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('94f0dbd57a21462795b15f763e16bd01', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('95088b5206fa451c9c41b48124a69b52', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~EditModel~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('950c2937c294460f82c293b7ddd50dc7', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('951832cafa59453591e04634a9192dc1', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_GenerWorkerlist WHERE IsPass=0 AND FK_Node=:FK_Node AND WorkID=:WorkID AND FK_Emp <> :FK_Emp', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('986d1e5cd4f643b28490f9796744961f', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapAttr WHERE KeyOfEn NOT IN (SELECT A.* FROM (SELECT distinct KeyOfEn FROM Sys_MapAttr WHERE FK_MapData IN (~ND101~,~ND102~,~ND103~,~ND104~)) AS A ) AND FK_MapData=~ND1Rpt~ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('9899dc744077412e985542d792117e65', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_GenerWorkFlow WHERE FK_Node IN (SELECT NodeID From WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('98b7f2bc5b2d49049353623c739b3f68', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapExt WHERE DoWay=~0~ or DoWay=~None~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('98d76252355a4e82b72fda77260762eb', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('9a45a51d38a542c4b16093741a6fa320', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('9a59f83dac5d411da93299110a179b40', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('9af7c301d1bf4b93b8d49af05871cdc6', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_GenerWorkFlow WHERE FK_Flow=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('9ba9e890d2fd4834ae2e67babc49f8cd', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_NodeSubFlow WHERE FK_Flow=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('9ca81e2fd33542dea4df1e1f78ae58ef', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('9d480d3df66d4aae91dedc0e43e88c96', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('9d8df47f33734baca8fe00624877044f', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('9e89124dbc3b4fb9a30f301d8f95ecc7', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('9ef84fb790b045b792c94c21af61915d', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('9f7e62b728544246a3099cad01a888fc', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_GenerWorkerlist WHERE WorkID=:WorkID AND FK_Node =:FK_Node', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a033ae32f352462f876e300a829a4209', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_PushMsg WHERE FlowNo=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a05a8cf661dd4182b0800371ddcf1ed7', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a0947b52d50748fca425716e56687f3f', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a13e229050ec4065bae08499021ab5cc', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~NodeFormType~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a1402c3cd7184d62839be9bbca4de0d2', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a3216830f3ed40a08bd0854273c083db', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a3257fd274bb4af38ab12934394ddb57', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a35fc7d0fbc3471a9e6a2164f007b983', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~RefMethodWinOpenModel~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a3d3e7057fd348a2943f2dcdc1dccddc', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_FrmSln WHERE FK_MapData NOT IN (SELECT No from Sys_MapData)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a410c63497f447159ae2a23725f652a8', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a4347bce26df4666a9c5ba04d7ff708d', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a45c2e68d8774e248f196bc8a6802932', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_TransferCustom   WHERE FK_Node in (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a599e0a4d2954b30b63f730c7c147633', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a5c1eceb1ad74dfeac6c5455d04bf153', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapAttr WHERE FK_MapData=~ND101~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a701aed7cb894c4da8b1dd9e31e6f86a', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_NodeReturn WHERE   FK_Node IN (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a7140c3f6a964c9c90244d85c36cdb9f', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a790ebbe7a744c7496e9433f4f1d9630', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a7ae86780fa2414a9965c1e353fa6f08', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_SelectAccper   WHERE FK_Node in (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a869a15347564cd2bf8877fb23167191', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_NodeStation WHERE   FK_Node IN (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a8f9bfec06644171bfe32603050603db', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Demo_City ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a99bf52b973443cdac7c9d70a4de417c', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('a9bbc728eaf64ff8811eb98f9713bc1e', '', '', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Port_Station', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('aca4fd1c43bd4d258f82f27109493847', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('aeb3c33641104c30953ac5d54dbde7e3', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('af22ae7d9119410ab31eb7973754127d', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b05b1be26f3145e98430b320828510a1', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b1b2a0af82c747f1a86726992473c70f', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b1c7635fb4a84bed8b9b0fe13caf88b9', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b24b3496deb842e99623cb5f4f4820dc', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b2f0ea2fa43e4d5cbf1ccf5ec21ad92b', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b31a012d8ba0480fb8fcb153c806a950', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b347461a2bf5432c8b3a2e1f9b74e423', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b55e0f6c88d241898b73d57f57158b31', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_TransferCustom   WHERE FK_Node in (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b586377286b4430fa487a12d4c87f5c7', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b5aede654a46415ab6b204adef288ba3', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b66696b063e846bc83298b7e27fbcac6', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b7ac89d7fc554a648157d5c57acd5c93', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b7b09da1262e45e28db46f167384a755', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b7f0e8c2d6314c87aed03f687c28450c', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b823b1deed4f41f9b898bba133cd5ccd', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b85bb213dcf642d580f561909d76f891', '', '', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Port_StationType', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b8e4e3cb1f5e47509dbcaba4ed549bd5', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b929d743e39f4a34908710844060f8a1', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:delete  from Sys_Enum WHERE EnumKey in (~PrintFileType~,~EventDoType~,~FormType~,~BatchRole~,~StartGuideWay~,~NodeFormType~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b99e68ef253b4602907cb4e896a6d7bb', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_FrmNode WHERE FK_Frm=~ND1Rpt~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('b9eeb97c83404a2b8557e955f961412a', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('ba2733a0920f413fae40375fc0c0121a', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~StartGuideWay~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('ba6139dd97d348f58ba3c2231172387f', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('ba6346fc7e6f4ad58790f58013ef9e3e', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('bb4e8bfd63a442a38cb32c38a2b391b6', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('bb7793b66d814e65a0924334f8269d24', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapExt WHERE DoWay=~0~ or DoWay=~None~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('bc6f103257914dcba7504ee67e9ff4d7', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('bd0670e30bf441568ba0d3455747c649', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('bf9e9da636994b1ab069c7f27ffd5ee2', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('bfc2954114104626b0671ba09352d8a7', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_CH WHERE FK_Flow=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('bfeb9cf97db24e3b8df008ea18d0bac7', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c082e92e226c4277b74fcdf8865f8f51', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c0e80421e9534214946c9cc91c79cc8f', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~BatchRole~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c21814158a3e4803be105f5f4c3874b3', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c2a78bbbdea24fe6b1aa36085337d96a', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c2e36a94485a4a999d6f44211aa7c19c', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c3151a10274341bda27d88c895e7692c', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c31a23a5b33f4b76baff336a6b39d091', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c33475c09b0f4860907909b777d0472e', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:\n\n\nDELETE FROM Demo_KeMu', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c48a2c8f567043b7acea00cfbb163e86', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\n\nDELETE FROM Sys_Enum WHERE EnumKey =~RefMethodType~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c49a31b167d64b3d9f40a77b93f54a05', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c49b6bae61f04cdeb8c71a27fd201c46', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c51bda3be95b415793ac6117952f6cfb', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c55ee3c308304667b933f9a602615051', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c5d5003d000e48deb9667d5d1ebbdf0e', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\n\nDELETE FROM Sys_Enum WHERE EnumKey =~ShowWhere~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c85a955d34e24403913276491a41fdc3', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c9184a71d169457fad2674110921b81e', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~StartGuideWay~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c9864f54bae54e2e8b85ccc435879a3a', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('c98fad000c054b5b88a2cfb0d2bc7be2', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('cb1f89a7ff8a4ea39405186bd8173dc4', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('cb4b3f8537d345518f8060018d930e91', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~AthRunModel~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('cbe052f98dcb41f095bc9bb0764ce793', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('cc1b116b6d224d0f958e8bd746a3ac73', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('ccc64b434dc449478768e4cba24c63cc', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~StartLimitRole~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('cd103f0db8d0410ca47c8c252e2c3b15', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('cff030fd932443478a4bd7fa1fe9fd6b', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d03efa2afdef470a80951db9fea79ff8', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~SrcType~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d2605f9ea3e24d728895f993f79f8486', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d2924992738f4db78f0f636aa502a3f8', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d2a14c569bfd4b7cbe1dc6301a0e8a67', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d4523bd95bf94fdc81c3f62e514d3bfe', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d454e61c715c4d7ea7b89fcd8ed5f615', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d4bffe557c7745b4b523aa772804596d', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d52ac08dc6ce442facb6cf5155c8a6b0', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_SMS WHERE WorkID=135699599', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d5aee7d570184482b9e2580ddd3ce369', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~TBModel~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d69ab12717da478b830946e66c6b9dd4', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d7107094b586499d8d0c9ca74e2d023d', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d74f4c3e16c24ea3a80aa636688b7876', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d7acd881b73544439d1c1fed5c686d69', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d83caa25612d495597e4b49070dd3853', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_FrmImgAth WHERE FK_MapData= ~ND1Rpt~ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d8d499d9b4674dc28b6ae8e1c9cd0d27', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~FrmType~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d8db1a65285e4fd390ac3c7e13fb1f0b', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d936b7648db34c4788d96f56c5e70efc', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d9602bdea48946c48a6cff4ffba81fcf', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_NodeStation WHERE FK_Node IN (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('d9b853902f074c10be8b0f6a5c63cd8d', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('da79e3e183e940deb2e96e8bb795a5c3', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('dab8af33117b441292f60dd8415cad18', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('dab97079957d4a49b9b7767247495dd7', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_GenerWorkerlist WHERE IsPass=0 AND FK_Node=:FK_Node AND WorkID=:WorkID AND FK_Emp <> :FK_Emp', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('dae19e158e884891a91ac8adea7cb774', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_NodeToolbar WHERE   FK_Node IN (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('dc1f1f0025ef48a5bc14386200b26392', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Demo_ShengFen ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('dd174a1dc5034a5e853c13bbaf893f35', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('dd46af4b4ea149a7a52697fd42219bc7', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('de7eaffc62254315b1bffde3d3d29e45', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('dfbdf0bc6ef848efbd1d128d1781c943', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('e1755c7816c44cc6a2063fc2287df570', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('e2b86fb25d3c4273b46423350ce10595', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('e2e5297808d54fdeaa9566ad7a9b4236', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~FrmType~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('e424bc6a772a43efa7208f0028d51be0', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('e4f552a3bd3a4590a8a8a8f26dfa55ed', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('e50e7c80b78a4c81888acd871f8aa168', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~WebOfficeEnable~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('e609c88435c94494bf228e9a73bcc8b7', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('e6944e420c6b4e008bee96de1eb797e0', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey IN (~SelectorModel~,~CtrlWayAth~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('e72ae0a218f4427f96a44d3805f93ed8', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('e857c32d5eff4423a865973b3ba2463d', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('ea08c13e309541e995c9dc3f8678ca49', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('eacdb86a5d2048718b44dc65fcf2183d', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('eae83f74ec344b9390d2ae67b8b9d949', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('ebbf98e6c91b4cc1b45b864dd6f04cf5', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('ed56db5d85cc4cfd96382213d346c961', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_CCRole WHERE FlowNo=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('ed67964e48674f2f8e135e9629856a18', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_GroupField WHERE CtrlType=~FWC~ and CTRLID is null', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('ee663f2de5754764a8d65319d9374960', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('ee92c31a09904295b3bfadab3fd40619', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('eef4e5be9c1e48c6b05fabd071e47f61', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_FrmNode WHERE FK_Node IN (SELECT NodeID FROM WF_Node WHERE FK_Flow=~001~)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('ef6afc9ab99b4d3c8b5f39ae5638019b', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~CondModel~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('f02bcefe4f2a4fce88872ce4cf2baaf2', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_FrmAttachment WHERE FK_MapData= ~ND1Rpt~ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('f0bc0613d0294e15b11dfb186b27d546', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM WF_CCList WHERE FlowNo=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('f1202ad82ab54f5c9c7844366c3fe76d', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('f19388d13e3746c9b41586a89f94e0e6', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_GenerWorkerlist WHERE FK_Flow=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('f2612c45b0b8478ca727c9c08fc37707', 'admin', 'admin', '2025-04-18 09:53', '0:0:0:0:0:0:0:1', '执行的SQL:\nDELETE FROM Sys_Enum WHERE EnumKey =~FWCType~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('f37bea2a384f41afb83b37034cbfab34', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_CCList WHERE FlowNo=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('f4069021a9044dadbb2378e45a45262e', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('f47456e193414277ad0b3e232b9ea91c', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('f53dcca3c4c246b4a1b95fc0d3fe21fe', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('f54e06d104374060847ed3460037d989', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('f5b3277dcc504cec8feca869f9b903da', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('f6787420122e4bec99c7b69d35ff3994', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('f96065f1d22b463eb2843ea0f9d80fd6', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_CCList WHERE FlowNo=~001~', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('f98b4cc5f01d413ebdb009fd6913e679', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('fa8d22a8305640fd862e68fd8a362179', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM WF_RememberMe WHERE FK_Node =:FK_Node', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('fab0b19ee92241359040f117e532fdf6', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_FormTree ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('faec7e8876b74ad2b8f6a7b0338b50aa', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('fbd2a8d6f9ee4ef19d42f7e9352e8c3c', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('fc197a6520834055960a3fa949f759d1', 'admin', 'admin', '2025-04-18 09:54', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('fdbda7c8dbdd43e79046f4bff67ec6e9', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL: DELETE FROM Sys_GroupField WHERE FrmID NOT IN(SELECT NO FROM Sys_MapData)', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('fdbf7c01a05f42ffa2a54f7aaf3774b4', 'admin', 'admin', '2025-04-18 09:50', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_Enum WHERE EnumKey=:p', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('ffa1832faf7f4a79bb12ae54b093b85d', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapData WHERE No=~ND1Rpt~ ', '执行删除操作', '');
INSERT INTO `sys_userlogt` VALUES ('ffbbc3908de44da78f7cde53bcfba129', 'admin', 'admin', '2025-04-18 09:51', '0:0:0:0:0:0:0:1', '执行的SQL:DELETE FROM Sys_MapAttr WHERE FK_MapData=~ND103~', '执行删除操作', '');

-- ----------------------------
-- Table structure for sys_userlogtype
-- ----------------------------
DROP TABLE IF EXISTS `sys_userlogtype`;
CREATE TABLE `sys_userlogtype`  (
                                    `No` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                    `Name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                    PRIMARY KEY (`No`) USING BTREE,
                                    INDEX `Sys_UserLogType_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_userlogtype
-- ----------------------------

-- ----------------------------
-- Table structure for sys_userregedit
-- ----------------------------
DROP TABLE IF EXISTS `sys_userregedit`;
CREATE TABLE `sys_userregedit`  (
                                    `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                    `EnsName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '实体类名称',
                                    `EmpNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '工作人员',
                                    `Attrs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '属性s',
                                    `FrmID` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '实体',
                                    `AttrKey` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                    `LB` int(11) NULL DEFAULT 0 COMMENT '类别',
                                    `CurValue` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '文本',
                                    `CfgKey` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                    `FK_Emp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '人员',
                                    `Vals` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                    `GenerSQL` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'GenerSQL',
                                    `Paras` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'Paras',
                                    `NumKey` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '分析的Key',
                                    `OrderBy` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'OrderBy',
                                    `OrderWay` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'OrderWay',
                                    `SearchKey` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'SearchKey',
                                    `MVals` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'MVals',
                                    `IsPic` int(11) NULL DEFAULT 0 COMMENT '是否图片',
                                    `DTFrom` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '查询时间从',
                                    `DTTo` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '到',
                                    `DTSearchKey` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '日期查询字段',
                                    `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'OrgNo',
                                    `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
                                    PRIMARY KEY (`MyPK`) USING BTREE,
                                    INDEX `Sys_UserRegedit_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of sys_userregedit
-- ----------------------------

-- ----------------------------
-- Table structure for wf_accepterrole
-- ----------------------------
DROP TABLE IF EXISTS `wf_accepterrole`;
CREATE TABLE `wf_accepterrole`  (
                                    `OID` int(11) NOT NULL,
                                    `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'null',
                                    `FK_Node` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '节点',
                                    `FK_Mode` int(11) NULL DEFAULT 0 COMMENT '模式类型',
                                    `Tag0` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag0',
                                    `Tag1` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag1',
                                    `Tag2` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag2',
                                    `Tag3` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag3',
                                    `Tag4` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag4',
                                    `Tag5` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag5',
                                    PRIMARY KEY (`OID`) USING BTREE,
                                    INDEX `WF_AccepterRole_OID`(`OID`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_accepterrole
-- ----------------------------

-- ----------------------------
-- Table structure for wf_auth
-- ----------------------------
DROP TABLE IF EXISTS `wf_auth`;
CREATE TABLE `wf_auth`  (
                            `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                            `Auther` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '授权人',
                            `AutherName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '授权人',
                            `AuthType` int(11) NULL DEFAULT 0 COMMENT '授权方式',
                            `AutherToEmpNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '授权给谁?',
                            `AutherToEmpName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '授权给谁?',
                            `FlowNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                            `FlowName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程名称',
                            `FlowNoT` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程名称',
                            `TakeBackDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '取回日期',
                            `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录日期',
                            PRIMARY KEY (`MyPK`) USING BTREE,
                            INDEX `WF_Auth_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_auth
-- ----------------------------

-- ----------------------------
-- Table structure for wf_autorpt
-- ----------------------------
DROP TABLE IF EXISTS `wf_autorpt`;
CREATE TABLE `wf_autorpt`  (
                               `No` varchar(2) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                               `DTOfExe` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '最近执行时间',
                               `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                               `StartDT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发起时间点',
                               `ToEmpOfSQLs` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '通知的人员SQL',
                               `Dots` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '执行的时间点(系统写入)',
                               PRIMARY KEY (`No`) USING BTREE,
                               INDEX `WF_AutoRpt_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_autorpt
-- ----------------------------

-- ----------------------------
-- Table structure for wf_autorptdtl
-- ----------------------------
DROP TABLE IF EXISTS `wf_autorptdtl`;
CREATE TABLE `wf_autorptdtl`  (
                                  `OID` int(11) NOT NULL,
                                  `Name` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                                  `SQLExp` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'SQL表达式(返回一个数字)',
                                  `UrlExp` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Url表达式',
                                  `BeiZhu` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                                  `AutoRptNo` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '任务ID',
                                  PRIMARY KEY (`OID`) USING BTREE,
                                  INDEX `WF_AutoRptDtl_OID`(`OID`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_autorptdtl
-- ----------------------------

-- ----------------------------
-- Table structure for wf_cclist
-- ----------------------------
DROP TABLE IF EXISTS `wf_cclist`;
CREATE TABLE `wf_cclist`  (
                              `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                              `Title` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                              `Sta` int(11) NULL DEFAULT 0 COMMENT '状态',
                              `FlowNo` varchar(5) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                              `FlowName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                              `NodeIDWork` int(11) NULL DEFAULT 0 COMMENT '节点',
                              `NodeName` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '节点名称',
                              `WorkID` int(11) NULL DEFAULT 0 COMMENT '工作ID',
                              `FID` int(11) NULL DEFAULT 0 COMMENT 'FID',
                              `CCTo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '抄送给',
                              `CCToName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '抄送给(人员名称)',
                              `DeptNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '被抄送人部门',
                              `DeptName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '被抄送人部门',
                              `ReadDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '阅读时间',
                              `PFlowNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '父流程编号',
                              `PWorkID` int(11) NULL DEFAULT 0 COMMENT '父流程WorkID',
                              `InEmpWorks` int(11) NULL DEFAULT 0 COMMENT '是否加入待办列表',
                              `RecEmpNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '抄送人员',
                              `RecEmpName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '抄送人员',
                              `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '抄送日期',
                              `DomainExt` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DomainExt',
                              `OrgNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                              `NodeIDCC` int(11) NULL DEFAULT 0 COMMENT '抄送到节点ID',
                              `NodeIDCCName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '抄送到节点名称',
                              `CDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                              PRIMARY KEY (`MyPK`) USING BTREE,
                              INDEX `WF_CCList_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_cclist
-- ----------------------------

-- ----------------------------
-- Table structure for wf_ccrole
-- ----------------------------
DROP TABLE IF EXISTS `wf_ccrole`;
CREATE TABLE `wf_ccrole`  (
                              `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                              `NodeID` int(11) NULL DEFAULT 0 COMMENT '节点',
                              `FlowNo` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                              `CCRoleExcType` int(11) NULL DEFAULT 0 COMMENT '执行类型',
                              `CCStaWay` int(11) NULL DEFAULT 0 COMMENT 'CCStaWay',
                              `EnIDs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '执行内容1',
                              `Tag2` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '执行内容2',
                              `Idx` int(11) NULL DEFAULT 0 COMMENT 'Idx',
                              `EnIDsT` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '执行内容1',
                              `Tag2T` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '执行内容1',
                              `AtPara` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'AtPara',
                              PRIMARY KEY (`MyPK`) USING BTREE,
                              INDEX `WF_CCRole_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_ccrole
-- ----------------------------

-- ----------------------------
-- Table structure for wf_ch
-- ----------------------------
DROP TABLE IF EXISTS `wf_ch`;
CREATE TABLE `wf_ch`  (
                          `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                          `WorkID` int(11) NULL DEFAULT 0 COMMENT '工作ID',
                          `FID` int(11) NULL DEFAULT 0 COMMENT 'FID',
                          `Title` varchar(900) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                          `FK_Flow` varchar(900) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                          `FK_FlowT` varchar(900) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                          `FK_Node` int(11) NULL DEFAULT 0 COMMENT '节点',
                          `FK_NodeT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '节点名称',
                          `Sender` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送人',
                          `SenderT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送人名称',
                          `FK_Emp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '当事人',
                          `FK_EmpT` varchar(900) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                          `GroupEmps` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '相关当事人',
                          `GroupEmpsNames` varchar(900) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '相关当事人名称',
                          `GroupEmpsNum` int(11) NULL DEFAULT 1 COMMENT '相关当事人数量',
                          `DTFrom` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '任务下达时间',
                          `DTTo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '任务处理时间',
                          `SDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '应完成日期',
                          `FK_Dept` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                          `FK_DeptT` varchar(900) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                          `FK_NY` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                          `DTSWay` int(11) NULL DEFAULT 0 COMMENT '考核方式',
                          `TimeLimit` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '规定限期',
                          `OverMinutes` float(11, 2) NULL DEFAULT 0.00 COMMENT '逾期分钟',
  `UseDays` float(11, 2) NULL DEFAULT 0.00 COMMENT '实际使用天',
  `OverDays` float(11, 2) NULL DEFAULT 0.00 COMMENT '逾期天',
  `CHSta` int(11) NULL DEFAULT 0 COMMENT '状态',
  `WeekNum` int(11) NULL DEFAULT 0 COMMENT '第几周',
  `Points` float(11, 2) NULL DEFAULT 0.00 COMMENT '总扣分',
  `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
  PRIMARY KEY (`MyPK`) USING BTREE,
  INDEX `WF_CH_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_ch
-- ----------------------------
INSERT INTO `wf_ch` VALUES ('102_135699599_0_admin', 135699599, 0, '集团总部 - admin 在 2025-04-18 09:54 发起', '001', '请假流程-经典表单-演示', 102, '部门经理审批', 'admin', 'admin', 'admin', 'admin', ',admin,', 'admin,admin;', 1, '2025-04-18 09:54:31', '2025-04-18 09:54:40', '2025-04-19 09:54:31', '100', '集团总部', '2025-04', 1, '1', -1439.00, 0.00, 0.00, 0, 15, 0.00, NULL);

-- ----------------------------
-- Table structure for wf_cheval
-- ----------------------------
DROP TABLE IF EXISTS `wf_cheval`;
CREATE TABLE `wf_cheval`  (
                              `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                              `Title` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                              `FK_Flow` varchar(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                              `FlowName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程名称',
                              `WorkID` int(11) NULL DEFAULT 0 COMMENT '工作ID',
                              `FK_Node` int(11) NULL DEFAULT 0 COMMENT '评价节点',
                              `NodeName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '停留节点',
                              `Rec` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '评价人',
                              `RecName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '评价人名称',
                              `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '评价日期',
                              `EvalEmpNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '被考核的人员编号',
                              `EvalEmpName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '被考核的人员名称',
                              `EvalCent` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '评价分值',
                              `EvalNote` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '评价内容',
                              `FK_Dept` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门',
                              `DeptName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门名称',
                              `FK_NY` varchar(7) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '年月',
                              PRIMARY KEY (`MyPK`) USING BTREE,
                              INDEX `WF_CHEval_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_cheval
-- ----------------------------

-- ----------------------------
-- Table structure for wf_chnode
-- ----------------------------
DROP TABLE IF EXISTS `wf_chnode`;
CREATE TABLE `wf_chnode`  (
                              `WorkID` int(11) NULL DEFAULT 0 COMMENT 'WorkID',
                              `FK_Node` int(11) NULL DEFAULT 0 COMMENT '节点',
                              `NodeName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '节点名称',
                              `FK_Emp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '处理人',
                              `FK_EmpT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '处理人名称',
                              `StartDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '计划开始时间',
                              `EndDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '计划结束时间',
                              `GT` int(11) NULL DEFAULT 0 COMMENT '工天',
                              `Scale` float(11, 2) NULL DEFAULT 0.00 COMMENT '阶段占比',
  `TotalScale` float(11, 2) NULL DEFAULT 0.00 COMMENT '总进度',
  `ChanZhi` float(11, 2) NULL DEFAULT 0.00 COMMENT '产值',
  `AtPara` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'AtPara',
  `MyPK` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'MyPK',
  PRIMARY KEY (`MyPK`) USING BTREE,
  INDEX `WF_CHNode_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_chnode
-- ----------------------------

-- ----------------------------
-- Table structure for wf_cond
-- ----------------------------
DROP TABLE IF EXISTS `wf_cond`;
CREATE TABLE `wf_cond`  (
                            `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                            `RefPKVal` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '关联主键',
                            `RefFlowNo` varchar(5) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                            `FK_Node` int(11) NULL DEFAULT 0 COMMENT '节点ID',
                            `CondType` int(11) NULL DEFAULT 0 COMMENT '条件类型',
                            `FK_Flow` varchar(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程',
                            `SubFlowNo` varchar(5) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '子流程编号',
                            `ToNodeID` int(11) NULL DEFAULT 0 COMMENT 'ToNodeID（对方向条件有效）',
                            `ToNodeName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到节点',
                            `DataFrom` int(11) NULL DEFAULT 0 COMMENT '条件数据来源',
                            `DataFromText` varchar(80) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '条件数据来源T',
                            `FK_Attr` varchar(80) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '属性',
                            `AttrKey` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '属性键',
                            `AttrName` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '中文名称',
                            `FK_Operator` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '运算符号',
                            `OperatorValue` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '要运算的值',
                            `OperatorValueT` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '要运算的值T',
                            `Note` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                            `FK_DBSrc` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'SQL的数据来源',
                            `AtPara` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'AtPara',
                            `Idx` int(11) NULL DEFAULT 0 COMMENT '优先级',
                            `JSFX` int(11) NULL DEFAULT 0 COMMENT '计算方向',
                            `FrmID` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                            `FrmName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单名称',
                            `SpecOperWay` int(11) NULL DEFAULT 0 COMMENT '指定人员方式',
                            `SpecOperPara` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT ' 指定人员方式的参数',
                            `Tag1` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag1',
                            PRIMARY KEY (`MyPK`) USING BTREE,
                            INDEX `WF_Cond_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_cond
-- ----------------------------

-- ----------------------------
-- Table structure for wf_deptflowsearch
-- ----------------------------
DROP TABLE IF EXISTS `wf_deptflowsearch`;
CREATE TABLE `wf_deptflowsearch`  (
                                      `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                      `FK_Emp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '操作员',
                                      `FK_Flow` varchar(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                                      `FK_Dept` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门编号',
                                      PRIMARY KEY (`MyPK`) USING BTREE,
                                      INDEX `WF_DeptFlowSearch_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_deptflowsearch
-- ----------------------------

-- ----------------------------
-- Table structure for wf_direction
-- ----------------------------
DROP TABLE IF EXISTS `wf_direction`;
CREATE TABLE `wf_direction`  (
                                 `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                 `FK_Flow` varchar(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程',
                                 `Node` int(11) NULL DEFAULT 0 COMMENT '从节点',
                                 `ToNode` int(11) NULL DEFAULT 0 COMMENT '到节点',
                                 `ToNodeName` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到达节点名称',
                                 `GateWay` int(11) NULL DEFAULT 0 COMMENT '网关显示?',
                                 `Vertices` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '路径数据',
                                 `FromPort` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '出发点连接桩位置',
                                 `ToPort` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到达点连接桩位置',
                                 `NodeType` int(11) NULL DEFAULT 0 COMMENT 'ToNode类型0=工作,1=路由,2=抄送,3=子流程,4=结束',
                                 `Des` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '描述',
                                 `Idx` int(11) NULL DEFAULT 0 COMMENT '计算优先级顺序',
                                 PRIMARY KEY (`MyPK`) USING BTREE,
                                 INDEX `WF_Direction_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_direction
-- ----------------------------
INSERT INTO `wf_direction` VALUES ('001_101_102', '001', 101, 102, '部门经理审批', 0, '', '', '', 0, '', 0);
INSERT INTO `wf_direction` VALUES ('001_102_103', '001', 102, 103, '总经理审批', 0, '', '', '', 0, '', 0);
INSERT INTO `wf_direction` VALUES ('001_103_104', '001', 103, 104, '反馈给申请人', 0, '', '', '', 0, '', 0);

-- ----------------------------
-- Table structure for wf_directionstation
-- ----------------------------
DROP TABLE IF EXISTS `wf_directionstation`;
CREATE TABLE `wf_directionstation`  (
                                        `FK_Direction` int(11) NOT NULL DEFAULT 0 COMMENT '节点',
                                        `FK_Station` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '工作角色',
                                        PRIMARY KEY (`FK_Direction`, `FK_Station`) USING BTREE,
                                        INDEX `WF_DirectionStation_FK_Direction_FK_Station`(`FK_Direction`, `FK_Station`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_directionstation
-- ----------------------------

-- ----------------------------
-- Table structure for wf_doctemplate
-- ----------------------------
DROP TABLE IF EXISTS `wf_doctemplate`;
CREATE TABLE `wf_doctemplate`  (
                                   `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'No',
                                   `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                   `FilePath` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '模板路径',
                                   `FK_Node` int(11) NULL DEFAULT 0 COMMENT '节点ID',
                                   `FK_Flow` varchar(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                                   PRIMARY KEY (`No`) USING BTREE,
                                   INDEX `WF_DocTemplate_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_doctemplate
-- ----------------------------

-- ----------------------------
-- Table structure for wf_emp
-- ----------------------------
DROP TABLE IF EXISTS `wf_emp`;
CREATE TABLE `wf_emp`  (
                           `No` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'No',
                           `Name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Name',
                           `UseSta` int(11) NULL DEFAULT 1 COMMENT '用户状态0禁用,1正常.',
                           `Tel` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tel',
                           `FK_Dept` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'FK_Dept',
                           `Stas` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '角色s',
                           `Depts` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门s',
                           `Msg` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '消息',
                           `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                           `SPass` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图片签名密码',
                           `Author` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '授权人',
                           `AuthorDate` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '授权日期',
                           `Token` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Token',
                           `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
                           `StartFlows` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '可以发起的流程',
                           `UserID` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'UserID',
                           `Email` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '邮件',
                           `FrmStyle` int(11) NULL DEFAULT 0 COMMENT '表单风格',
                           `SysLang` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'CH' COMMENT '系统语言',
                           `SysLangT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'CH' COMMENT '系统语言',
                           `EM_SeverType` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'IMAP' COMMENT '服务器类型',
                           `EM_SeverTypeT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'IMAP' COMMENT '服务器类型',
                           `EM_Email` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '邮件账号',
                           `EM_Pass` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '密码',
                           `EM_IMAP_SeverIP` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'IMAP服务器',
                           `EM_IMAP_Port` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '端口',
                           `EM_IMAP_SSL` int(11) NULL DEFAULT 0 COMMENT 'SSL',
                           `EM_SMTP_SeverIP` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'SMTP服务器',
                           `EM_SMTP_Port` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '端口',
                           `EM_SMTP_SSL` int(11) NULL DEFAULT 0 COMMENT 'SSL',
                           `EM_SMTP_SenderName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '发件人名称',
                           `EM_SMTP_SenderSigner` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '签名',
                           PRIMARY KEY (`No`) USING BTREE,
                           INDEX `WF_Emp_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_emp
-- ----------------------------
INSERT INTO `wf_emp` VALUES ('admin', 'admin', 1, '', '', '', '', '', '', '', '', '', '', '@Token_PC=dbe6e2e1d25048279ed171bbdd7e2109@Online=1@Token_admin_DT=2025-04-18 14:54:19@Token_admin=397898e643a843d083c5e5be39f2e80a@Token_PC_DT=2025-04-20 04:54:53', '{\"Start\":[{\"No\":\"001\",\"Name\":\"请假流程-经典表单-演示\",\"IsBatchStart\":0,\"Icon\":\"icon-plane\",\"FK_FlowSort\":\"101\",\"FK_FlowSortText\":\"日常办公类\",\"DomainExt\":\"\",\"MobileColorType\":0,\"IsStartInMobile\":1,\"Idx\":0,\"WorkModel\":0,\"SortIdx\":0,\"FlowMark\":\"\"}],\"Sort\":[{\"No\":\"101\",\"Name\":\"日常办公类\",\"DomainExt\":\"\",\"MobileColorType\":0}]}', '', '', 0, 'CH', 'CH', 'IMAP', 'IMAP', '', '', '', '', 0, '', '', 0, '', NULL);
INSERT INTO `wf_emp` VALUES ('fuhui', '福惠', 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', '', '', 0, 'CH', 'CH', 'IMAP', 'IMAP', '', '', '', '', 0, '', '', 0, '', NULL);
INSERT INTO `wf_emp` VALUES ('Guest', '外来人员', 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', '', '', 0, 'CH', 'CH', 'IMAP', 'IMAP', '', '', '', '', 0, '', '', 0, '', NULL);
INSERT INTO `wf_emp` VALUES ('guobaogeng', '郭宝庚', 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', '', '', 0, 'CH', 'CH', 'IMAP', 'IMAP', '', '', '', '', 0, '', '', 0, '', NULL);
INSERT INTO `wf_emp` VALUES ('guoxiangbin', '郭祥斌', 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', '', '', 0, 'CH', 'CH', 'IMAP', 'IMAP', '', '', '', '', 0, '', '', 0, '', NULL);
INSERT INTO `wf_emp` VALUES ('liping', '李萍', 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', '', '', 0, 'CH', 'CH', 'IMAP', 'IMAP', '', '', '', '', 0, '', '', 0, '', NULL);
INSERT INTO `wf_emp` VALUES ('liyan', '李言', 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', '', '', 0, 'CH', 'CH', 'IMAP', 'IMAP', '', '', '', '', 0, '', '', 0, '', NULL);
INSERT INTO `wf_emp` VALUES ('qifenglin', '祁凤林', 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', '', '', 0, 'CH', 'CH', 'IMAP', 'IMAP', '', '', '', '', 0, '', '', 0, '', NULL);
INSERT INTO `wf_emp` VALUES ('yangyilei', '杨依雷', 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', '', '', 0, 'CH', 'CH', 'IMAP', 'IMAP', '', '', '', '', 0, '', '', 0, '', NULL);
INSERT INTO `wf_emp` VALUES ('yuwen', '钰雯', 1, '', '', '', '', '', '', '', '', '', '', '@Online=1@Token_PC=5610d1697f3248f5ab715124f7b08039@Token_PC_DT=2025-04-20 01:30:45', '', '', '', 0, 'CH', 'CH', 'IMAP', 'IMAP', '', '', '', '', 0, '', '', 0, '', NULL);
INSERT INTO `wf_emp` VALUES ('zhanghaicheng', '张海成', 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', '', '', 0, 'CH', 'CH', 'IMAP', 'IMAP', '', '', '', '', 0, '', '', 0, '', NULL);
INSERT INTO `wf_emp` VALUES ('zhangyifan', '张一帆', 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', '', '', 0, 'CH', 'CH', 'IMAP', 'IMAP', '', '', '', '', 0, '', '', 0, '', NULL);
INSERT INTO `wf_emp` VALUES ('zhoushengyu', '周升雨', 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', '', '', 0, 'CH', 'CH', 'IMAP', 'IMAP', '', '', '', '', 0, '', '', 0, '', NULL);
INSERT INTO `wf_emp` VALUES ('zhoutianjiao', '周天娇', 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', '', '', 0, 'CH', 'CH', 'IMAP', 'IMAP', '', '', '', '', 0, '', '', 0, '', NULL);

-- ----------------------------
-- Table structure for wf_flow
-- ----------------------------
DROP TABLE IF EXISTS `wf_flow`;
CREATE TABLE `wf_flow`  (
                            `No` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
                            `FK_FlowSort` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                            `FK_FlowSortText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类别',
                            `Name` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                            `FlowMark` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程标记',
                            `FlowEventEntity` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程事件实体',
                            `TitleRole` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题生成规则',
                            `TitleRoleNodes` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '生成标题的节点',
                            `IsCanStart` int(11) NULL DEFAULT 1 COMMENT '可以独立启动否？(独立启动的流程可以显示在发起流程列表里)',
                            `IsFullSA` int(11) NULL DEFAULT 0 COMMENT '是否自动计算未来的处理人？',
                            `GuestFlowRole` int(11) NULL DEFAULT 0 COMMENT '外部用户参与流程规则',
                            `Draft` int(11) NULL DEFAULT 0 COMMENT '草稿规则',
                            `SysType` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '系统类型',
                            `Tester` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发起测试人',
                            `ChartType` int(11) NULL DEFAULT 1 COMMENT '节点图形类型',
                            `Idx` int(11) NULL DEFAULT 0 COMMENT '显示顺序号(在发起列表中)',
                            `Icon` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图标',
                            `CreateDate` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '创建日期',
                            `Creater` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                            `IsBatchStart` int(11) NULL DEFAULT 0 COMMENT '是否可以批量发起流程？(如果是就要设置发起的需要填写的字段,多个用逗号分开)',
                            `BatchStartFields` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                            `IsResetData` int(11) NULL DEFAULT 0 COMMENT '是否启用开始节点数据重置按钮？已经取消)',
                            `IsLoadPriData` int(11) NULL DEFAULT 0 COMMENT '是否自动装载上一笔数据？',
                            `IsDBTemplate` int(11) NULL DEFAULT 1 COMMENT '是否启用数据模版？',
                            `IsStartInMobile` int(11) NULL DEFAULT 1 COMMENT '是否可以在手机里启用？(如果发起表单特别复杂就不要在手机里启用了)',
                            `IsMD5` int(11) NULL DEFAULT 0 COMMENT '是否是数据防止篡改(MD5数据加密防篡改)',
                            `IsJM` int(11) NULL DEFAULT 0 COMMENT '是否是数据加密流程(把所有字段加密存储)',
                            `IsEnableDBVer` int(11) NULL DEFAULT 0 COMMENT '是否是启用数据版本控制',
                            `PTable` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程数据存储表',
                            `BillNoFormat` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '单据编号格式',
                            `BuessFields` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '关键业务字段',
                            `AdvEmps` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '高级查询人员',
                            `IsTruckEnable` int(11) NULL DEFAULT 1 COMMENT '是否显示轨迹图',
                            `IsTimeBaseEnable` int(11) NULL DEFAULT 1 COMMENT '是否显示时间轴',
                            `IsTableEnable` int(11) NULL DEFAULT 1 COMMENT '是否显示时间表',
                            `SubFlowShowType` int(11) NULL DEFAULT 0 COMMENT '子流程轨迹图显示模式',
                            `TrackOrderBy` int(11) NULL DEFAULT 0 COMMENT '排序方式',
                            `FlowRunWay` int(11) NULL DEFAULT 0 COMMENT '运行方式',
                            `WorkModel` int(11) NULL DEFAULT 0 COMMENT 'WorkModel',
                            `RunObj` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '运行内容',
                            `Note` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '备注',
                            `RunSQL` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '流程结束执行后执行的SQL',
                            `NumOfBill` int(11) NULL DEFAULT 0 COMMENT '是否有单据',
                            `NumOfDtl` int(11) NULL DEFAULT 0 COMMENT 'NumOfDtl',
                            `FlowAppType` int(11) NULL DEFAULT 0 COMMENT '流程类型',
                            `SDTOfFlowRole` int(11) NULL DEFAULT 0 COMMENT '流程计划完成日期计算规则',
                            `SDTOfFlowRoleSQL` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '流程计划完成日期计算规则SQL',
                            `FlowDevModel` int(11) NULL DEFAULT 0 COMMENT '设计模式',
                            `FrmUrl` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '表单信息',
                            `DRCtrlType` int(11) NULL DEFAULT 0 COMMENT '部门查询权限控制方式',
                            `IsToParentNextNode` int(11) NULL DEFAULT 0 COMMENT '子流程运行到该节点时，让父流程自动运行到下一步',
                            `StartLimitRole` int(11) NULL DEFAULT 0 COMMENT '启动限制规则',
                            `StartLimitPara` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '规则内容',
                            `StartLimitAlert` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '限制提示',
                            `StartLimitWhen` int(11) NULL DEFAULT 0 COMMENT '提示时间',
                            `StartGuideWay` int(11) NULL DEFAULT 0 COMMENT '前置导航方式',
                            `StartGuideLink` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '右侧的连接',
                            `StartGuideLab` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '连接标签',
                            `StartGuidePara1` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '参数1',
                            `StartGuidePara2` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '参数2',
                            `StartGuidePara3` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '参数3',
                            `Ver` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '版本号',
                            `OrgNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'OrgNo',
                            `DevModelType` int(11) NULL DEFAULT 0 COMMENT '设计模式',
                            `DevModelPara` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '设计模式参数',
                            `AtPara` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'AtPara',
                            `DTSWay` int(11) NULL DEFAULT 0 COMMENT '同步方式',
                            `DTSSpecNodes` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '同步字段',
                            `TestSysPara` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '流程系统参数',
                            `TestFrmPara` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '表单填充数据',
                            `MyFileName` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'sss',
                            `MyFilePath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'MyFilePath',
                            `MyFileExt` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'MyFileExt',
                            `WebPath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'WebPath',
                            `MyFileH` int(11) NULL DEFAULT 0 COMMENT 'MyFileH',
                            `MyFileW` int(11) NULL DEFAULT 0 COMMENT 'MyFileW',
                            `MyFileSize` float(11, 2) NULL DEFAULT 0.00 COMMENT 'MyFileSize',
  `MyDeptRole` int(11) NULL DEFAULT 0 COMMENT '本部门发起的流程',
  `PStarter` int(11) NULL DEFAULT 1 COMMENT '发起人可看(必选)',
  `PWorker` int(11) NULL DEFAULT 1 COMMENT '参与人可看(必选)',
  `PCCer` int(11) NULL DEFAULT 1 COMMENT '被抄送人可看(必选)',
  `PAnyOne` int(11) NULL DEFAULT 0 COMMENT '任何人可见',
  `PMyDept` int(11) NULL DEFAULT 1 COMMENT '本部门人可看',
  `PPMyDept` int(11) NULL DEFAULT 1 COMMENT '直属上级部门可看',
  `PPDept` int(11) NULL DEFAULT 1 COMMENT '上级部门可看',
  `PSameDept` int(11) NULL DEFAULT 1 COMMENT '平级部门可看',
  `PSpecDept` int(11) NULL DEFAULT 1 COMMENT '指定部门可看',
  `PSpecDeptExt` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '部门编号',
  `PSpecSta` int(11) NULL DEFAULT 1 COMMENT '指定的角色可看',
  `PSpecStaExt` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '角色编号',
  `PSpecGroup` int(11) NULL DEFAULT 1 COMMENT '指定的权限组可看',
  `PSpecGroupExt` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '权限组',
  `PSpecEmp` int(11) NULL DEFAULT 1 COMMENT '指定的人员可看',
  `PSpecEmpExt` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '指定的人员编号',
  `ShareSln` int(11) NULL DEFAULT NULL COMMENT '流程共享方案',
  `FK_FlowSortT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '类别',
  `BatchListCount` int(11) NULL DEFAULT 0 COMMENT 'BatchListCount',
  `BatStartRole` int(11) NULL DEFAULT 0 COMMENT 'BatStartRole',
  `DeadLineRole` int(11) NULL DEFAULT 0 COMMENT 'DeadLineRole',
  `DesignTime` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
  `BuessFieldRole` int(11) NULL DEFAULT 0 COMMENT '业务字段规则',
  `BuessFieldNames` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '名称',
  PRIMARY KEY (`No`) USING BTREE,
  INDEX `WF_Flow_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_flow
-- ----------------------------
INSERT INTO `wf_flow` VALUES ('001', '101', '', '请假流程-经典表单-演示', '', '', '', '', 1, 0, 0, 0, '', 'admin', 1, 0, 'icon-plane', '', 'admin', 0, '', 0, 0, 0, 1, 0, 0, 0, '', '', '', '', 1, 1, 1, 0, 0, 0, 0, '', '', '', 0, 0, 0, 0, '', 0, '', 0, 0, 0, '', '', 0, 0, '', '', '', '', '', '2025-04-18 09:54:19', '', 0, '', '@featureOpened=1@panelOpened=0@DTSSpecNodes=@BuessFields=', 0, '', '', '', '', '', '', '', 0, 0, 0.00, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, '', 1, '', 1, '', 1, '', NULL, '', 0, 0, 0, '', 0, '');

-- ----------------------------
-- Table structure for wf_floworg
-- ----------------------------
DROP TABLE IF EXISTS `wf_floworg`;
CREATE TABLE `wf_floworg`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `FlowNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程',
                               `OrgNo` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到组织',
                               PRIMARY KEY (`MyPK`) USING BTREE,
                               INDEX `WF_FlowOrg_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_floworg
-- ----------------------------

-- ----------------------------
-- Table structure for wf_flowsort
-- ----------------------------
DROP TABLE IF EXISTS `wf_flowsort`;
CREATE TABLE `wf_flowsort`  (
                                `No` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                `ParentNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '父节点No',
                                `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                `ShortName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '简称',
                                `OrgNo` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '组织编号(0为系统组织)',
                                `DomainExt` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '域/系统编号',
                                `Idx` int(11) NULL DEFAULT 0 COMMENT '目录显示顺序(发起列表)',
                                `DirType` int(11) NULL DEFAULT 0 COMMENT '目录类型',
                                `MobileColorType` int(11) NULL DEFAULT 0 COMMENT '移动端颜色类型',
                                `WebHost` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '系统根路径',
                                `TokenPiv` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '系统私钥',
                                `TokenPublie` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '系统公钥',
                                `CallBack` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '系统回调审批态的url全路径',
                                `RequestMethod` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'POST' COMMENT '请求模式',
                                `RequestMethodT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'POST' COMMENT '请求模式',
                                `ParaDTModel` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '1' COMMENT '数据格式',
                                `ParaDTModelT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '1' COMMENT '数据格式',
                                `CallMaxNum` int(11) NULL DEFAULT 5 COMMENT '最大回调次数',
                                `ApiParas` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '参数格式',
                                `ApiNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '备注',
                                `Icon` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'Icon',
                                PRIMARY KEY (`No`) USING BTREE,
                                INDEX `WF_FlowSort_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_flowsort
-- ----------------------------
INSERT INTO `wf_flowsort` VALUES ('1', '0', '流程树', '', '0', '', 0, 0, 0, '', '', '', '', 'POST', 'POST', '1', '1', 5, NULL, NULL, '');
INSERT INTO `wf_flowsort` VALUES ('101', '1', '日常办公类', '', '0', '', 0, 0, 0, '', '', '', '', 'POST', 'POST', '1', '1', 5, NULL, NULL, '');
INSERT INTO `wf_flowsort` VALUES ('102', '1', '财务类', '', '0', '', 0, 0, 0, '', '', '', '', 'POST', 'POST', '1', '1', 5, NULL, NULL, '');
INSERT INTO `wf_flowsort` VALUES ('103', '1', '人力资源类', '', '0', '', 0, 0, 0, '', '', '', '', 'POST', 'POST', '1', '1', 5, NULL, NULL, '');

-- ----------------------------
-- Table structure for wf_flowtab
-- ----------------------------
DROP TABLE IF EXISTS `wf_flowtab`;
CREATE TABLE `wf_flowtab`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `Name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标签',
                               `FK_Flow` varchar(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                               `Mark` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标记',
                               `Tip` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tip',
                               `IsEnable` int(11) NULL DEFAULT 1 COMMENT 'IsEnable',
                               `UrlExt` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'url链接',
                               `Icon` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Icon',
                               `OrgNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                               `Idx` int(11) NULL DEFAULT 0 COMMENT 'Idx',
                               PRIMARY KEY (`MyPK`) USING BTREE,
                               INDEX `WF_FlowTab_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_flowtab
-- ----------------------------

-- ----------------------------
-- Table structure for wf_frmnode
-- ----------------------------
DROP TABLE IF EXISTS `wf_frmnode`;
CREATE TABLE `wf_frmnode`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `FK_Node` int(11) NULL DEFAULT 0 COMMENT '要作用的节点ID',
                               `FK_Frm` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                               `FrmSln` int(11) NULL DEFAULT 0 COMMENT '表单控制方案',
                               `FK_Flow` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                               `FrmType` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '表单类型',
                               `IsPrint` int(11) NULL DEFAULT 0 COMMENT '是否可以打印',
                               `IsEnableLoadData` int(11) NULL DEFAULT 0 COMMENT '是否启用装载填充事件',
                               `IsDefaultOpen` int(11) NULL DEFAULT 0 COMMENT '是否默认打开',
                               `IsCloseEtcFrm` int(11) NULL DEFAULT 0 COMMENT '打开时是否关闭其它的页面？',
                               `IsEnableFWC` int(11) NULL DEFAULT 0 COMMENT '是否启用审核组件？',
                               `SFSta` int(11) NULL DEFAULT 0 COMMENT '是否启用父子流程组件？',
                               `IsEnableSF` int(11) NULL DEFAULT 0 COMMENT '是否启用父子流程组件？',
                               `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序号',
                               `WhoIsPK` int(11) NULL DEFAULT 0 COMMENT '谁是主键？',
                               `Is1ToN` int(11) NULL DEFAULT 0 COMMENT '是否1变N？',
                               `HuiZong` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '子线程要汇总的数据表',
                               `FrmEnableRole` int(11) NULL DEFAULT 0 COMMENT '表单启用规则',
                               `FrmEnableExp` varchar(900) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '启用的表达式',
                               `TempleteFile` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '模版文件',
                               `IsEnable` int(11) NULL DEFAULT 1 COMMENT '是否显示',
                               `FrmNameShow` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '表单显示名字',
                               `CheckField` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '签批字段',
                               `BillNoField` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '单据编号字段',
                               `BillNoFieldText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '单据编号对应字段',
                               `CheckFieldText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '签批字段',
                               PRIMARY KEY (`MyPK`) USING BTREE,
                               INDEX `WF_FrmNode_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_frmnode
-- ----------------------------

-- ----------------------------
-- Table structure for wf_frmnodefieldremove
-- ----------------------------
DROP TABLE IF EXISTS `wf_frmnodefieldremove`;
CREATE TABLE `wf_frmnodefieldremove`  (
                                          `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                          `FrmID` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                          `NodeID` int(11) NULL DEFAULT 0 COMMENT '节点编号',
                                          `FlowNo` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                                          `Fields` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '字段',
                                          `ExpType` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表达式类型',
                                          `Exp` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表达式',
                                          PRIMARY KEY (`MyPK`) USING BTREE,
                                          INDEX `WF_FrmNodeFieldRemove_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_frmnodefieldremove
-- ----------------------------

-- ----------------------------
-- Table structure for wf_frmorg
-- ----------------------------
DROP TABLE IF EXISTS `wf_frmorg`;
CREATE TABLE `wf_frmorg`  (
                              `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                              `FrmID` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '表单',
                              `OrgNo` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到组织',
                              PRIMARY KEY (`MyPK`) USING BTREE,
                              INDEX `WF_FrmOrg_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_frmorg
-- ----------------------------

-- ----------------------------
-- Table structure for wf_generworkerlist
-- ----------------------------
DROP TABLE IF EXISTS `wf_generworkerlist`;
CREATE TABLE `wf_generworkerlist`  (
                                       `WorkID` int(11) NOT NULL DEFAULT 0 COMMENT '工作ID',
                                       `FK_Emp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '人员',
                                       `FK_Node` int(11) NOT NULL DEFAULT 0 COMMENT '节点ID',
                                       `FID` int(11) NULL DEFAULT 0 COMMENT '流程ID',
                                       `EmpName` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '人员名称',
                                       `NodeName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '节点名称',
                                       `FK_Flow` varchar(5) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程',
                                       `StaNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '岗位编号',
                                       `FK_Dept` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门',
                                       `SDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '应完成日期',
                                       `DTOfWarning` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '警告日期',
                                       `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录时间(接受工作日期)',
                                       `CDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '完成时间',
                                       `IsEnable` int(11) NULL DEFAULT 1 COMMENT '是否可用',
                                       `IsRead` int(11) NULL DEFAULT 0 COMMENT '是否读取',
                                       `IsPass` int(11) NULL DEFAULT 0 COMMENT '是否通过(对合流节点有效)',
                                       `WhoExeIt` int(11) NULL DEFAULT 0 COMMENT '谁执行它',
                                       `Sender` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送人',
                                       `PRI` int(11) NULL DEFAULT 1 COMMENT '优先级',
                                       `DTOfHungup` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '挂起时间',
                                       `DTOfUnHungup` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '预计解除挂起时间',
                                       `GuestNo` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '外部用户编号',
                                       `GuestName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '外部用户名称',
                                       `Idx` int(11) NULL DEFAULT 1 COMMENT 'Idx',
                                       `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
                                       PRIMARY KEY (`WorkID`, `FK_Emp`, `FK_Node`) USING BTREE,
                                       INDEX `WF_GenerWorkerlist_WorkID_FK_Emp_FK_Node`(`WorkID`, `FK_Emp`, `FK_Node`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_generworkerlist
-- ----------------------------
INSERT INTO `wf_generworkerlist` VALUES (135699599, 'admin', 101, 0, 'admin', '填写请假申请单', '001', '', '100', '', '2025-04-18 09:54', '2025-04-18 09:54:19', '2025-04-18 09:54:31', 1, 1, 1, 0, 'admin,admin', 1, '', '', '', '', 1, '@DeptName=集团总部');
INSERT INTO `wf_generworkerlist` VALUES (135699599, 'admin', 102, 0, 'admin', '部门经理审批', '001', '', '100', '2025-04-19 09:54:31', '2025-04-19 09:54', '2025-04-18 09:54:31', '2025-04-18 09:54:39', 1, 1, 1, 0, 'admin,admin', 1, '', '', '', '', 1, '@DeptName=集团总部');
INSERT INTO `wf_generworkerlist` VALUES (135699599, 'yuwen', 103, 0, '钰雯', '总经理审批', '001', '', '100', '2025-04-19 09:54:39', '2025-04-19 09:54', '2025-04-18 09:54:39', '2025-04-18 09:54', 1, 0, 0, 0, 'admin,admin', 1, '', '', '', '', 1, '@DeptName=集团总部');
INSERT INTO `wf_generworkerlist` VALUES (1339222942, 'admin', 101, 0, '若依', '填写请假申请单', '001', '', '103', '2025-04-19 16:18', '2025-04-19 16:18', '2025-04-19 16:18:31', '2025-04-19 16:18', 1, 1, 0, 0, '', 1, '', '', '', '', 1, '@DeptName=研发部门');

-- ----------------------------
-- Table structure for wf_generworkflow
-- ----------------------------
DROP TABLE IF EXISTS `wf_generworkflow`;
CREATE TABLE `wf_generworkflow`  (
                                     `WorkID` int(11) NOT NULL DEFAULT 0 COMMENT 'WorkID',
                                     `FID` int(11) NULL DEFAULT 0 COMMENT '流程ID',
                                     `FK_FlowSort` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                     `SysType` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '系统类别',
                                     `FK_Flow` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                     `FlowName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程名称',
                                     `Title` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                                     `WFSta` int(11) NULL DEFAULT 0 COMMENT '状态',
                                     `WFState` int(11) NULL DEFAULT 0 COMMENT '状态',
                                     `Starter` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发起人',
                                     `StarterName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发起人名称',
                                     `Sender` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送人',
                                     `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录日期',
                                     `HungupTime` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '挂起日期',
                                     `SendDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程活动时间',
                                     `FK_Node` int(11) NULL DEFAULT 0 COMMENT '节点',
                                     `NodeName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '节点名称',
                                     `FK_Dept` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门',
                                     `DeptName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门名称',
                                     `PRI` int(11) NULL DEFAULT 1 COMMENT '优先级',
                                     `SDTOfNode` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '节点应完成时间',
                                     `SDTOfFlow` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程应完成时间',
                                     `SDTOfFlowWarning` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程预警时间',
                                     `PFlowNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '父流程编号',
                                     `PWorkID` int(11) NULL DEFAULT 0 COMMENT '父流程ID',
                                     `PNodeID` int(11) NULL DEFAULT 0 COMMENT '父流程调用节点',
                                     `PFID` int(11) NULL DEFAULT 0 COMMENT '父流程调用的PFID',
                                     `PEmp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '子流程的调用人',
                                     `GuestNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '客户编号',
                                     `GuestName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '客户名称',
                                     `BillNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '单据编号',
                                     `TodoEmps` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '待办人员',
                                     `TodoEmpsNum` int(11) NULL DEFAULT 0 COMMENT '待办人员数量',
                                     `TaskSta` int(11) NULL DEFAULT 0 COMMENT '共享状态',
                                     `AtPara` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '参数',
                                     `Emps` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '参与人',
                                     `GUID` varchar(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'GUID',
                                     `FK_NY` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                     `WeekNum` int(11) NULL DEFAULT 0 COMMENT '周次',
                                     `TSpan` int(11) NULL DEFAULT 0 COMMENT '时间间隔',
                                     `TodoSta` int(11) NULL DEFAULT 0 COMMENT '待办状态',
                                     `DomainExt` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '域/系统编号',
                                     `PrjNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'PrjNo',
                                     `PrjName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'PrjNo',
                                     `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                                     `FlowNote` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程备注',
                                     PRIMARY KEY (`WorkID`) USING BTREE,
                                     INDEX `WF_GenerWorkFlow_WorkID`(`WorkID`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_generworkflow
-- ----------------------------
INSERT INTO `wf_generworkflow` VALUES (135699599, 0, '101', '', '001', '请假流程-经典表单-演示', '集团总部 - admin 在 2025-04-18 09:54 发起', 0, 2, 'admin', 'admin', 'admin,admin;', '2025-04-18 09:54:31', '', '2025-04-18 09:54', 103, '总经理审批', '100', '集团总部', 1, '2025-04-19 09:54', '', '', '', 0, 0, 0, '', '', '', '', 'yuwen,钰雯;', 1, 0, '@ScripNodeID=0@LastTruckID=568253029975851008@ScripMsg=@ThreadCount=0@CreateRDT=2025-04-18 09:54:19@IsCanBatch=0', '@admin,admin@', '', '2025-04', 0, 0, 0, '', '', '', '', '');
INSERT INTO `wf_generworkflow` VALUES (1339222942, 0, '101', '', '001', '请假流程-经典表单-演示', '研发部门 - 若依 在 2025-04-19 16:18 发起', 2, 0, 'admin', '若依', '', '2025-04-19 16:18:47', '', '', 101, '填写请假申请单', '103', '研发部门', 1, '2025-04-19 16:18', '', '', '', 0, 0, 0, '', '', '', '', '', 0, 0, '@CreateRDT=2025-04-19 16:18:47', '', '', '2025-04', 0, 0, 0, '', '', '', '', '');

-- ----------------------------
-- Table structure for wf_labnote
-- ----------------------------
DROP TABLE IF EXISTS `wf_labnote`;
CREATE TABLE `wf_labnote`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `Name` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'null',
                               `FK_Flow` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程',
                               `X` int(11) NULL DEFAULT 0 COMMENT 'X坐标',
                               `Y` int(11) NULL DEFAULT 0 COMMENT 'Y坐标',
                               PRIMARY KEY (`MyPK`) USING BTREE,
                               INDEX `WF_LabNote_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_labnote
-- ----------------------------

-- ----------------------------
-- Table structure for wf_node
-- ----------------------------
DROP TABLE IF EXISTS `wf_node`;
CREATE TABLE `wf_node`  (
                            `NodeID` int(11) NOT NULL DEFAULT 0 COMMENT '节点ID',
                            `Mark` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                            `WaitIframeMsg` int(11) NULL DEFAULT 0 COMMENT '是否等待嵌入式表单消息',
                            `AllowMultipleEditors` int(11) NULL DEFAULT 0 COMMENT '是否允许多人编辑',
                            `FK_Flow` varchar(5) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                            `FlowName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程名',
                            `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                            `WhoExeIt` int(11) NULL DEFAULT 0 COMMENT '谁执行它',
                            `ReadReceipts` int(11) NULL DEFAULT 0 COMMENT '已读回执',
                            `DeliveryParas` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '访问规则设置',
                            `CancelRole` int(11) NULL DEFAULT 0 COMMENT '撤销规则',
                            `CancelDisWhenRead` int(11) NULL DEFAULT 0 COMMENT '对方已经打开就不能撤销',
                            `IsOpenOver` int(11) NULL DEFAULT 0 COMMENT '已阅即完成?',
                            `IsSendDraftSubFlow` int(11) NULL DEFAULT 0 COMMENT '是否发送草稿子流程?',
                            `IsResetAccepter` int(11) NULL DEFAULT 0 COMMENT '可逆节点时重新计算接收人?',
                            `IsGuestNode` int(11) NULL DEFAULT 0 COMMENT '是否是外部用户执行的节点(非组织结构人员参与处理工作的节点)?',
                            `IsYouLiTai` int(11) NULL DEFAULT 0 COMMENT '该节点是否是游离态',
                            `FocusField` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '焦点字段',
                            `FWCSta` int(11) NULL DEFAULT 0 COMMENT '节点状态',
                            `FWCAth` int(11) NULL DEFAULT 0 COMMENT '审核附件是否启用',
                            `DeliveryWay` int(11) NULL DEFAULT 0 COMMENT '接受人规则',
                            `SelfParas` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                            `Step` int(11) NULL DEFAULT 0 COMMENT '步骤(无计算意义)',
                            `Tip` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '操作提示',
                            `NodeType` int(11) NULL DEFAULT 0 COMMENT '节点类型',
                            `RunModel` int(11) NULL DEFAULT 0 COMMENT '运行模式',
                            `PassRate` float(11, 2) NULL DEFAULT 100.00 COMMENT '通过率',
  `ThreadIsCanDel` int(11) NULL DEFAULT 1 COMMENT '是否可以删除子线程(当前节点已经发送出去的线程，并且当前节点是分流，或者分合流有效，在子线程退回后的操作)？',
  `ThreadIsCanAdd` int(11) NULL DEFAULT 1 COMMENT '是否可以增加子线程(当前节点已经发送出去的线程，并且当前节点是分流，或者分合流有效)？',
  `ThreadIsCanShift` int(11) NULL DEFAULT 0 COMMENT '是否可以移交子线程(当前节点已经发送出去的线程，并且当前节点是分流，或者分合流有效，在子线程退回后的操作)？',
  `USSWorkIDRole` int(11) NULL DEFAULT 0 COMMENT '异表单子线程WorkID生成规则',
  `IsSendBackNode` int(11) NULL DEFAULT 0 COMMENT '是否是发送返回节点(发送当前节点,自动发送给该节点的发送人,发送节点.)?',
  `AutoJumpRole0` int(11) NULL DEFAULT 0 COMMENT '处理人就是发起人',
  `AutoJumpRole1` int(11) NULL DEFAULT 0 COMMENT '处理人已经出现过',
  `AutoJumpRole2` int(11) NULL DEFAULT 0 COMMENT '处理人与上一步相同',
  `AutoJumpRole3` int(11) NULL DEFAULT 0 COMMENT '未来节点处理人已经出现过(只针对计算未来处理人的节点使用)',
  `WhenNoWorker` int(11) NULL DEFAULT 0 COMMENT '(是)找不到人就跳转,(否)提示错误.',
  `AutoJumpExp` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表达式',
  `SkipTime` int(11) NULL DEFAULT 0 COMMENT '执行跳转事件',
  `SelfFormEnRoot` int(11) NULL DEFAULT 0 COMMENT 'SelfFormEnRoot',
  `SendLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送按钮标签',
  `SendJS` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '按钮JS函数',
  `DelayedSendLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '延期发送按钮标签',
  `DelayedSendEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `SaveLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '保存按钮标签',
  `SaveEnable` int(11) NULL DEFAULT 1 COMMENT '是否启用',
  `CCLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '抄送按钮标签',
  `CCRole` int(11) NULL DEFAULT 0 COMMENT '抄送规则',
  `QRCodeLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '二维码标签',
  `QRCodeRole` int(11) NULL DEFAULT 0 COMMENT '二维码规则',
  `ShiftLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '移交按钮标签',
  `ShiftEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `DelLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '删除按钮标签',
  `DelEnable` int(11) NULL DEFAULT 0 COMMENT '删除规则',
  `EndFlowLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '结束流程按钮标签',
  `EndFlowEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `ShowParentFormLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '查看父流程按钮标签',
  `ShowParentFormEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `FixFlow` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '冻结按钮标签',
  `FixEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `OfficeBtnLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '公文按钮标签',
  `OfficeBtnEnable` int(11) NULL DEFAULT 0 COMMENT '文件状态',
  `OfficeFileType` int(11) NULL DEFAULT 0 COMMENT '文件类型',
  `OfficeBtnLocal` int(11) NULL DEFAULT 0 COMMENT '按钮位置',
  `OfficeTrackLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '公文版本',
  `DownVSTOLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '下载VSTO插件',
  `DownVSTOEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `OfficeTrackEnalbe` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `DownGovLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '下载公文',
  `DownGovEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `KKViewLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'KK在线预览',
  `KKViewEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `TrackLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '轨迹按钮标签',
  `TrackEnable` int(11) NULL DEFAULT 1 COMMENT '是否启用',
  `HungLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '挂起按钮标签',
  `HungEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `SearchLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '查询按钮标签',
  `SearchEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `TCLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流转自定义',
  `TCEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `FrmDBVerLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据版本',
  `FrmDBVerEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `FrmDBRemarkLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据批阅',
  `FrmDBRemarkEnable` int(11) NULL DEFAULT 0 COMMENT '数据批阅',
  `PRILab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '重要性',
  `PRIEnable` int(11) NULL DEFAULT 0 COMMENT '重要性规则',
  `CHLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '节点时限',
  `CHRole` int(11) NULL DEFAULT 0 COMMENT '时限规则',
  `AllotLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '分配按钮标签',
  `AllotEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `FocusLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '关注',
  `FocusEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `ConfirmLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '确认按钮标签',
  `ConfirmEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `ListLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '列表按钮标签',
  `ListEnable` int(11) NULL DEFAULT 1 COMMENT '是否启用',
  `BatchLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '批量审核标签',
  `BatchEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `NoteLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注标签',
  `NoteEnable` int(11) NULL DEFAULT 0 COMMENT '启用规则',
  `HelpLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '帮助标签',
  `HelpRole` int(11) NULL DEFAULT 0 COMMENT '帮助显示规则',
  `ScripLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '小纸条标签',
  `ScripRole` int(11) NULL DEFAULT 0 COMMENT '小纸条显示规则',
  `FlowBBSLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '评论标签',
  `FlowBBSRole` int(11) NULL DEFAULT 0 COMMENT '评论规则',
  `IMLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '即时通讯标签',
  `IMEnable` int(11) NULL DEFAULT 0 COMMENT '即时通讯规则',
  `NextLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '下一条',
  `NextRole` int(11) NULL DEFAULT 0 COMMENT '获得规则',
  `ThreadLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '子线程按钮标签',
  `ThreadEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `ThreadKillRole` int(11) NULL DEFAULT 0 COMMENT '子线程删除方式',
  `JumpWayLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '跳转按钮标签',
  `JumpWay` int(11) NULL DEFAULT 0 COMMENT '跳转规则',
  `JumpToNodes` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '可跳转的节点',
  `ChangeDeptLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '切换部门标签',
  `ChangeDeptEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用切换组织/部门',
  `SubmitSF` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '提交身份',
  `SubmitSFEnable` int(11) NULL DEFAULT 0 COMMENT '提交身份',
  `TZWorkerLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '调整未来处理人',
  `TZWorkerEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用调整未来处理人?',
  `TZWorkerRole` int(11) NULL DEFAULT 0 COMMENT '调整规则',
  `PreplaceWokerLab` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '预置处理人',
  `PreplaceWokerEnable` int(11) NULL DEFAULT 0 COMMENT '规则',
  `ShowParentFormEnableMyView` int(11) NULL DEFAULT 0 COMMENT '查看父流程是否启用',
  `TrackEnableMyView` int(11) NULL DEFAULT 1 COMMENT '轨迹是否启用',
  `FrmDBVerMyView` int(11) NULL DEFAULT 0 COMMENT '数据版本是否启用',
  `FrmDBRemarkEnableMyView` int(11) NULL DEFAULT 0 COMMENT '数据批阅',
  `PressLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '催办',
  `PressEnable` int(11) NULL DEFAULT 1 COMMENT '是否启用',
  `RollbackLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '回滚',
  `RollbackEnable` int(11) NULL DEFAULT 1 COMMENT '是否启用',
  `ShowParentFormEnableMyCC` int(11) NULL DEFAULT 0 COMMENT '查看父流程是否启用',
  `TrackEnableMyCC` int(11) NULL DEFAULT 1 COMMENT '轨迹是否启用',
  `FrmDBVerMyCC` int(11) NULL DEFAULT 0 COMMENT '数据版本是否启用',
  `ReturnLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '退回按钮标签',
  `ReturnRole` int(11) NULL DEFAULT 0 COMMENT '退回规则',
  `ReturnAlert` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '被退回后信息提示',
  `IsBackTracking` int(11) NULL DEFAULT 0 COMMENT '是否可以原路返回',
  `IsBackResetAccepter` int(11) NULL DEFAULT 0 COMMENT '原路返回后是否自动计算接收人.',
  `IsKillEtcThread` int(11) NULL DEFAULT 0 COMMENT '子线程退回,其它子线程删除规则',
  `ReturnCHEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用退回考核规则',
  `ReturnOneNodeRole` int(11) NULL DEFAULT 0 COMMENT '单节点退回规则',
  `ReturnField` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '退回信息填写字段',
  `ReturnReasonsItems` varchar(999) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '退回原因',
  `PrintHtmlLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '打印Html标签',
  `PrintHtmlEnable` int(11) NULL DEFAULT 0 COMMENT '(打印Html)是否启用',
  `PrintHtmlMyView` int(11) NULL DEFAULT 0 COMMENT '(打印Html)显示在查看器工具栏?',
  `PrintHtmlMyCC` int(11) NULL DEFAULT 0 COMMENT '(打印Html)显示在抄送工具栏?',
  `PrintPDFLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '打印pdf标签',
  `PrintPDFEnable` int(11) NULL DEFAULT 0 COMMENT '(打印pdf)是否启用',
  `PrintPDFAndBBSEnable` int(11) NULL DEFAULT 0 COMMENT '(打印pdf)是否打印评论',
  `PrintPDFMyView` int(11) NULL DEFAULT 0 COMMENT '(打印pdf)显示在查看器工具栏?',
  `PrintPDFMyCC` int(11) NULL DEFAULT 0 COMMENT '(打印pdf)显示在抄送工具栏?',
  `PrintPDFModle` int(11) NULL DEFAULT 0 COMMENT 'PDF打印规则',
  `ShuiYinModle` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'PDF水印内容',
  `PrintZipLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '打包下载zip标签',
  `PrintZipEnable` int(11) NULL DEFAULT 0 COMMENT '(打包下载zip)是否启用',
  `PrintZipMyView` int(11) NULL DEFAULT 0 COMMENT '(打包下载zip)显示在查看器工具栏?',
  `PrintZipMyCC` int(11) NULL DEFAULT 0 COMMENT '(打包下载zip)显示在抄送工具栏?',
  `PrintDocLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '打印rtf按钮标签',
  `PrintDocEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `HuiQianLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '按钮标签',
  `HuiQianRole` int(11) NULL DEFAULT 0 COMMENT '加签模式',
  `AddLeaderLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '加组长',
  `AddLeaderEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `HuiQianLeaderRole` int(11) NULL DEFAULT 0 COMMENT '组长加签规则',
  `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL,
  `TAlertRole` int(11) NULL DEFAULT 0 COMMENT '逾期提醒规则',
  `TAlertWay` int(11) NULL DEFAULT 0 COMMENT '逾期提醒方式',
  `WAlertRole` int(11) NULL DEFAULT 0 COMMENT '预警提醒规则',
  `WAlertWay` int(11) NULL DEFAULT 0 COMMENT '预警提醒方式',
  `TCent` float(11, 2) NULL DEFAULT 2.00 COMMENT '扣分(每延期1小时)',
  `CHWay` int(11) NULL DEFAULT 0 COMMENT '考核方式',
  `IsEval` int(11) NULL DEFAULT 0 COMMENT '是否工作质量考核',
  `OutTimeDeal` int(11) NULL DEFAULT 0 COMMENT '超时处理方式',
  `FWCLab` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '审核信息' COMMENT '显示标签',
  `FWCType` int(11) NULL DEFAULT 0 COMMENT '审核组件',
  `FWCShowModel` int(11) NULL DEFAULT 2 COMMENT '工作模式',
  `FWCTimeModel` int(11) NULL DEFAULT 0 COMMENT '时序模式',
  `FWCNodeName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '节点意见名称',
  `FWCOpLabel` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '审核' COMMENT '操作名词(审核/审阅/批示)',
  `FWCDefInfo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '默认审核信息',
  `SigantureEnabel` int(11) NULL DEFAULT 0 COMMENT '签名方式',
  `IsChangeFWCTime` int(11) NULL DEFAULT 0 COMMENT '是否可以重新编辑审核时间？',
  `FWCIsFullInfo` int(11) NULL DEFAULT 1 COMMENT '如果用户未审核是否按照默认意见填充？',
  `FWCFields` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '审批格式字段',
  `FWCVer` int(11) NULL DEFAULT 1 COMMENT '审核意见保存规则',
  `NodeFrmID` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
  `CheckField` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '签批字段',
  `CheckFieldText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '签批字段',
  `FWCView` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '审核意见立场',
  `FWCOrderModel` int(11) NULL DEFAULT 0 COMMENT '协作模式下操作员显示顺序',
  `FWCMsgShow` int(11) NULL DEFAULT 0 COMMENT '审核意见显示方式',
  `FWC_H` float(11, 2) NULL DEFAULT 0.00 COMMENT '审核组件高度',
  `FWCIsShowReturnMsg` int(11) NULL DEFAULT 0 COMMENT '退回信息显示规则',
  `FWCTrackEnable` int(11) NULL DEFAULT 1 COMMENT '轨迹图是否显示？',
  `FWCListEnable` int(11) NULL DEFAULT 1 COMMENT '历史审核信息是否显示？(否,仅出现意见框)',
  `FWCIsShowAllStep` int(11) NULL DEFAULT 0 COMMENT '在轨迹表里是否显示所有的步骤？',
  `FWCIsShowTruck` int(11) NULL DEFAULT 0 COMMENT '是否显示未审核的轨迹？',
  `Icon` varchar(70) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '节点ICON图片路径',
  `NodeWorkType` int(11) NULL DEFAULT 0 COMMENT '节点类型',
  `SubThreadType` int(11) NULL DEFAULT 0 COMMENT 'SubThreadType',
  `FrmAttr` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'FrmAttr',
  `FlowNo` int(11) NULL DEFAULT 0 COMMENT '流程编号',
  `UIWidth` int(11) NULL DEFAULT 140 COMMENT '宽度',
  `UIHeight` int(11) NULL DEFAULT 30 COMMENT '高度',
  `UIAngle` int(11) NULL DEFAULT 0 COMMENT '旋转角度',
  `SFSta` int(11) NULL DEFAULT 0 COMMENT '父子流程组件',
  `SubFlowX` int(11) NULL DEFAULT 0 COMMENT '子流程设计器位置X',
  `SubFlowY` int(11) NULL DEFAULT 0 COMMENT '子流程设计器位置Y',
  `TimeLimit` float(11, 2) NULL DEFAULT 2.00 COMMENT '限期(天)',
  `TWay` int(11) NULL DEFAULT 0 COMMENT '时间计算方式',
  `WarningDay` float(11, 2) NULL DEFAULT 1.00 COMMENT '工作预警(天)',
  `DoOutTime` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '超时处理内容',
  `DoOutTimeCond` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '执行超时的条件',
  `Doc` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '描述',
  `TeamReturner` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '协作退回人',
  `NodeFrmIDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '节点表单名',
  `CCWriteTo` int(11) NULL DEFAULT 0 COMMENT '抄送数据写入规则',
  `SaveModel` int(11) NULL DEFAULT 0 COMMENT '保存模式',
  `IsCanDelFlow` int(11) NULL DEFAULT 0 COMMENT '是否可以删除流程',
  `TodolistModel` int(11) NULL DEFAULT 0 COMMENT '多人处理规则',
  `TeamLeaderConfirmRole` int(11) NULL DEFAULT 0 COMMENT '组长确认规则',
  `TeamLeaderConfirmDoc` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '组长确认设置内容',
  `IsHandOver` int(11) NULL DEFAULT 0 COMMENT '是否可以移交',
  `BlockModel` int(11) NULL DEFAULT 0 COMMENT '阻塞模式',
  `BlockExp` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '阻塞表达式',
  `BlockAlert` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '被阻塞提示信息',
  `CondModel` int(11) NULL DEFAULT 0 COMMENT '方向条件控制规则',
  `BatchRole` int(11) NULL DEFAULT 0 COMMENT '批处理',
  `FormType` int(11) NULL DEFAULT 1 COMMENT '表单类型',
  `FormUrl` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'http://' COMMENT '表单URL',
  `FormUrlMobile` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'http://' COMMENT '表单URL(移动端)',
  `TurnToDeal` int(11) NULL DEFAULT 0 COMMENT '转向处理',
  `TurnToDealDoc` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '发送后提示信息',
  `NodePosType` int(11) NULL DEFAULT 0 COMMENT '位置',
  `HisStas` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '角色',
  `HisDeptStrs` varchar(600) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '部门',
  `HisToNDs` varchar(80) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '转到的节点',
  `HisBillIDs` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '单据IDs',
  `HisSubFlows` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'HisSubFlows',
  `PTable` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '物理表',
  `GroupStaNDs` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '角色分组节点',
  `X` int(11) NULL DEFAULT 0 COMMENT 'X坐标',
  `Y` int(11) NULL DEFAULT 0 COMMENT 'Y坐标',
  `RefOneFrmTreeType` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '独立表单类型',
  `CutEnderEmp` int(11) NULL DEFAULT 0 COMMENT '去掉最后一个接受人',
  `SF_H` float(11, 2) NULL DEFAULT 300.00 COMMENT '高度',
  `SFLab` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '子流程' COMMENT '显示标签',
  `SFShowModel` int(11) NULL DEFAULT 0 COMMENT '显示方式',
  `SFShowCtrl` int(11) NULL DEFAULT 0 COMMENT '显示控制方式',
  `AllSubFlowOverRole` int(11) NULL DEFAULT 0 COMMENT '所有子流程结束规则',
  `SFCaption` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '启动子流程' COMMENT '连接标题',
  `SFDefInfo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '可启动的子流程编号(多个用逗号分开)',
  `SFFields` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '审批格式字段',
  `SFOpenType` int(11) NULL DEFAULT 0 COMMENT '打开子流程显示',
  `FrmTrackLab` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '轨迹' COMMENT '显示标签',
  `FrmTrackSta` int(11) NULL DEFAULT 0 COMMENT '组件状态',
  `FrmTrack_H` float(11, 2) NULL DEFAULT 300.00 COMMENT '高度',
  `FTCLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '流转自定义' COMMENT '显示标签',
  `FTCSta` int(11) NULL DEFAULT 0 COMMENT '组件状态',
  `FTCWorkModel` int(11) NULL DEFAULT 0 COMMENT '工作模式',
  `FTC_H` float(11, 2) NULL DEFAULT 300.00 COMMENT '高度',
  `SelectorModel` int(11) NULL DEFAULT 0 COMMENT '显示方式',
  `FK_SQLTemplate` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'SQL模版',
  `FK_SQLTemplateText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'SQL模版',
  `IsAutoLoadEmps` int(11) NULL DEFAULT 1 COMMENT '是否自动加载上一次选择的人员？',
  `IsSimpleSelector` int(11) NULL DEFAULT 0 COMMENT '是否单项选择(只能选择一个人)？',
  `IsEnableDeptRange` int(11) NULL DEFAULT 0 COMMENT '是否启用部门搜索范围限定(对使用通用人员选择器有效)？',
  `IsEnableStaRange` int(11) NULL DEFAULT 0 COMMENT '是否启用角色搜索范围限定(对使用通用人员选择器有效)？',
  `IsEnableLoadDefaulEmps` int(11) NULL DEFAULT 0 COMMENT '是否加载默认的人员(对使用通用人员选择器有效)？',
  `SelectorP1` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '分组参数:可以为空,比如:SELECT No,Name,ParentNo FROM  Port_Dept',
  `SelectorP2` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '操作员数据源:比如:SELECT No,Name,FK_Dept FROM  Port_Emp',
  `SelectorP3` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '默认选择的数据源:比如:SELECT FK_Emp FROM  WF_GenerWorkerList WHERE FK_Node=102 AND WorkID=@WorkID',
  `SelectorP4` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '强制选择的数据源:比如:SELECT FK_Emp FROM  WF_GenerWorkerList WHERE FK_Node=102 AND WorkID=@WorkID',
  `IsTask` int(11) NULL DEFAULT 1 COMMENT '允许分配工作否?',
  `IsExpSender` int(11) NULL DEFAULT 1 COMMENT '本节点接收人不允许包含上一步发送人',
  `IsRM` int(11) NULL DEFAULT 1 COMMENT '是否启用投递路径自动记忆功能?',
  `NodeStations` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '绑定的岗位',
  `NodeStationsT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '绑定的岗位t',
  `NodeEmps` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '绑定的人员',
  `NodeEmpsT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '绑定的人员t',
  `NodeDepts` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '绑定的部门',
  `NodeDeptsT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '绑定的部门t',
  `ARDeptModel` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '部门集合范围',
  `ARStaModel` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '角色集合范围',
  `ShenFenModel` int(11) NULL DEFAULT 0 COMMENT '身份规则',
  `AiLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'Ai助理' COMMENT 'Ai助理',
  `AiAssistant` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `DownGovPDFLab` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '下载公文正文(pdf)' COMMENT '下载公文正文(pdf)',
  `DownGovPDFEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
  `FrmSummaryNames` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '字段名称',
  `GovDocSta` int(11) NULL DEFAULT 0 COMMENT '公文组件',
  `CancelNodes` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '可撤销的节点',
  `IsShowReturnNodeInToolbar` int(11) NULL DEFAULT 0 COMMENT '退回节点是否现在工具栏',
  `StartLimitRole` int(11) NULL DEFAULT 0 COMMENT 'StartLimitRole',
  `NodeFrmRef` int(11) NULL DEFAULT 0 COMMENT 'NodeFrmRef',
  `QiangBanSendAfterRole` int(11) NULL DEFAULT 0 COMMENT '抢办处理',
  `GenerWorkerListDelRole` int(11) NULL DEFAULT 0 COMMENT '协作模式删除待办',
  `ShenFenVal` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '身份规则-参数',
  `XieZuoOverRole` int(11) NULL DEFAULT 0 COMMENT '协作完成规则',
  `XieZuoOverRate` int(11) NULL DEFAULT 0 COMMENT '协作完成阈值',
  `TeamleaderConfirm` int(11) NULL DEFAULT 0 COMMENT '组长确认规则',
  `TeamleaderCfmVal` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '参数',
  PRIMARY KEY (`NodeID`) USING BTREE,
  INDEX `WF_Node_NodeID`(`NodeID`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_node
-- ----------------------------
INSERT INTO `wf_node` VALUES (101, '', 0, 0, '001', '请假流程-经典表单-演示', '填写请假申请单', 0, 0, '', 0, 0, 0, 0, 0, 0, 0, '', 0, 0, 4, '', 1, '', 0, 0, 100.00, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, '', 0, 0, '发送', '', '延期发送', 0, '保存', 1, '抄送', 0, '二维码', 0, '移交', 0, '删除', 0, '结束流程', 0, '查看父流程', 0, '冻结', 0, '打开公文', 0, 0, 0, '公文版本', '下载VSTO插件', 0, 0, '下载公文', 0, 'KK在线预览', 0, '轨迹', 1, '挂起', 0, '查询', 0, '流转自定义', 0, '数据版本', 0, '数据批阅', 0, '重要性', 0, '节点时限', 0, '分配', 0, '关注', 0, '确认', 0, '列表', 1, '批量审核', 0, '备注', 0, '帮助提示', 0, '小纸条', 0, '评论', 0, '即时通讯', 0, '下一条', 0, '子线程', 0, 0, '跳转', 0, '', '切换部门', 0, '提交身份', 0, '调整未来处理人', 0, 0, '预置处理人', 0, 0, 1, 0, 0, '催办', 1, '回滚', 1, 0, 1, 0, '退回', 0, '', 1, 0, 0, 0, 0, '', '', '打印Html', 0, 0, 0, '打印pdf', 0, 0, 0, 0, 0, '', '打包下载', 0, 0, 0, '打印单据', 0, '会签', 0, '加主持人', 0, 0, '@IsYouLiTai=0', 0, 0, 0, 0, 2.00, 0, 0, 0, '审核信息', 0, 2, 0, '', '审核', '', 0, 0, 1, '', 0, '', '', '', '', 0, 0, 0.00, 0, 1, 1, 0, 0, '审核.png', 1, 0, '', 0, 140, 30, 0, 0, 0, 0, 2.00, 0, 1.00, '', '', '', '', '', 0, 0, 0, 0, 0, '', 0, 0, '', '', 2, 0, 0, 'http://', 'http://', 0, '', 0, '', '', '@102', '', '', '', '@101@102@104', 52, 46, '', 0, 300.00, '子流程', 0, 0, 0, '启动子流程', '', '', 0, '轨迹', 0, 300.00, '流转自定义', 0, 0, 300.00, 5, '', '', 1, 0, 0, 0, 0, '', '', '', '', 1, 1, 1, '', '', '', '', '', '', '', '', 0, 'Ai助理', 0, '下载公文正文(pdf)', 0, '', 0, NULL, 0, 0, 0, 0, 0, '', 0, 0, 0, '');
INSERT INTO `wf_node` VALUES (102, '', 0, 0, '001', '请假流程-经典表单-演示', '部门经理审批', 0, 0, '', 0, 0, 0, 0, 0, 0, 0, '审核意见:@BMJLSP_Note', 0, 0, 4, '', 2, '', 0, 0, 100.00, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, '', 0, 0, '发送', '', '延期发送', 0, '保存', 1, '抄送', 0, '二维码', 0, '移交', 0, '删除', 0, '结束流程', 0, '查看父流程', 0, '冻结', 0, '打开公文', 0, 0, 0, '公文版本', '下载VSTO插件', 0, 0, '下载公文', 0, 'KK在线预览', 0, '轨迹', 1, '挂起', 0, '查询', 0, '流转自定义', 0, '数据版本', 0, '数据批阅', 0, '重要性', 0, '节点时限', 0, '分配', 0, '关注', 0, '确认', 0, '列表', 1, '批量审核', 0, '备注', 0, '帮助提示', 0, '小纸条', 0, '评论', 0, '即时通讯', 0, '下一条', 0, '子线程', 0, 0, '跳转', 0, '', '切换部门', 0, '提交身份', 0, '调整未来处理人', 0, 0, '预置处理人', 0, 0, 1, 0, 0, '催办', 1, '回滚', 1, 0, 1, 0, '退回', 1, '', 1, 0, 0, 0, 0, '', '', '打印Html', 0, 0, 0, '打印pdf', 0, 0, 0, 0, 0, '', '打包下载', 0, 0, 0, '打印单据', 0, '会签', 0, '加主持人', 0, 0, '@IsYouLiTai=0', 0, 0, 0, 0, 2.00, 1, 0, 0, '审核信息', 0, 2, 0, '', '审核', '', 0, 0, 1, '', 0, '', '', '', '', 0, 0, 0.00, 0, 1, 1, 0, 0, '审核.png', 0, 0, '', 0, 140, 30, 0, 0, 0, 0, 1.00, 1, 1.00, '', '', '', '', '', 0, 0, 0, 0, 0, '', 0, 0, '', '', 2, 0, 0, 'http://', 'http://', 0, '', 1, '', '', '@103', '', '', '', '@101@102@104', 244, 221, '', 0, 300.00, '子流程', 0, 0, 0, '启动子流程', '', '', 0, '轨迹', 0, 300.00, '流转自定义', 0, 0, 300.00, 5, '', '', 1, 0, 0, 0, 0, '', '', '', '', 1, 1, 1, '', '', '', '', '', '', '', '', 0, 'Ai助理', 0, '下载公文正文(pdf)', 0, '', 0, NULL, 0, 0, 0, 0, 0, '', 0, 0, 0, '');
INSERT INTO `wf_node` VALUES (103, '', 0, 0, '001', '请假流程-经典表单-演示', '总经理审批', 0, 0, '', 0, 0, 0, 0, 0, 0, 0, '审核意见:@ZJLSP_Note', 0, 0, 14, '', 3, '', 0, 0, 100.00, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, '', 0, 0, '发送', '', '延期发送', 0, '保存', 1, '抄送', 0, '二维码', 0, '移交', 0, '删除', 0, '结束流程', 0, '查看父流程', 0, '冻结', 0, '打开公文', 0, 0, 0, '公文版本', '下载VSTO插件', 0, 0, '下载公文', 0, 'KK在线预览', 0, '轨迹', 1, '挂起', 0, '查询', 0, '流转自定义', 0, '数据版本', 0, '数据批阅', 0, '重要性', 0, '节点时限', 0, '分配', 0, '关注', 0, '确认', 0, '列表', 1, '批量审核', 0, '备注', 0, '帮助提示', 0, '小纸条', 0, '评论', 0, '即时通讯', 0, '下一条', 0, '子线程', 0, 0, '跳转', 0, '', '切换部门', 0, '提交身份', 0, '调整未来处理人', 0, 0, '预置处理人', 0, 0, 1, 0, 0, '催办', 1, '回滚', 1, 0, 1, 0, '退回', 1, '', 1, 0, 0, 0, 0, '', '', '打印Html', 0, 0, 0, '打印pdf', 0, 0, 0, 0, 0, '', '打包下载', 0, 0, 0, '打印单据', 0, '会签', 0, '加主持人', 0, 0, '@IsYouLiTai=0', 0, 0, 0, 0, 2.00, 1, 0, 0, '审核信息', 0, 2, 0, '', '审核', '', 0, 0, 1, '', 1, '', '', '', '', 0, 0, 0.00, 0, 1, 1, 0, 0, '审核.png', 0, 0, '', 0, 140, 30, 0, 0, 0, 0, 1.00, 1, 1.00, '', '', '', '', '', 0, 0, 0, 0, 0, '', 0, 0, '', '', 2, 0, 0, 'http://', 'http://', 0, '', 1, '@01', '@01', '@104', '', '', '', '@103', 421, 84, '', 0, 300.00, '子流程', 0, 0, 0, '启动子流程', '', '', 0, '轨迹', 0, 300.00, '流转自定义', 0, 0, 300.00, 5, '', '', 1, 0, 0, 0, 0, '', '', '', '', 1, 1, 1, '', '', '', '', '', '', '', '', 0, 'Ai助理', 0, '下载公文正文(pdf)', 0, '', 0, NULL, 0, 0, 0, 0, 0, '', 0, 0, 0, '');
INSERT INTO `wf_node` VALUES (104, '', 0, 0, '001', '请假流程-经典表单-演示', '反馈给申请人', 0, 0, '', 0, 0, 0, 0, 0, 0, 0, '', 0, 0, 7, '', 4, '', 0, 0, 100.00, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, '', 0, 0, '发送', '', '延期发送', 0, '保存', 1, '抄送', 0, '二维码', 0, '移交', 0, '删除', 0, '结束流程', 0, '查看父流程', 0, '冻结', 0, '打开公文', 0, 0, 0, '公文版本', '下载VSTO插件', 0, 0, '下载公文', 0, 'KK在线预览', 0, '轨迹', 1, '挂起', 0, '查询', 0, '流转自定义', 0, '数据版本', 0, '数据批阅', 0, '重要性', 0, '节点时限', 0, '分配', 0, '关注', 0, '确认', 0, '列表', 1, '批量审核', 0, '备注', 0, '帮助提示', 0, '小纸条', 0, '评论', 0, '即时通讯', 0, '下一条', 0, '子线程', 0, 0, '跳转', 0, '', '切换部门', 0, '提交身份', 0, '调整未来处理人', 0, 0, '预置处理人', 0, 0, 1, 0, 0, '催办', 1, '回滚', 1, 0, 1, 0, '退回', 1, '', 1, 0, 0, 0, 0, '', '', '打印Html', 0, 0, 0, '打印pdf', 0, 0, 0, 0, 0, '', '打包下载', 0, 0, 0, '打印单据', 0, '会签', 0, '加主持人', 0, 0, '@IsYouLiTai=0', 0, 0, 0, 0, 2.00, 1, 0, 0, '审核信息', 0, 2, 0, '', '审核', '', 0, 0, 1, '', 1, '', '', '', '', 0, 0, 0.00, 0, 1, 1, 0, 0, '审核.png', 0, 0, '', 0, 140, 30, 0, 0, 0, 0, 1.00, 1, 1.00, '', '', '', '', '', 0, 0, 0, 0, 0, '', 0, 0, '', '', 2, 0, 0, 'http://', 'http://', 0, '', 2, '', '', '', '', '', '', '@101@102@104', 580, 190, '', 0, 300.00, '子流程', 0, 0, 0, '启动子流程', '', '', 0, '轨迹', 0, 300.00, '流转自定义', 0, 0, 300.00, 5, '', '', 1, 0, 0, 0, 0, '', '', '', '', 1, 1, 1, '', '', '', '', '', '', '', '', 0, 'Ai助理', 0, '下载公文正文(pdf)', 0, '', 0, NULL, 0, 0, 0, 0, 0, '', 0, 0, 0, '');

-- ----------------------------
-- Table structure for wf_nodecancel
-- ----------------------------
DROP TABLE IF EXISTS `wf_nodecancel`;
CREATE TABLE `wf_nodecancel`  (
                                  `FK_Node` int(11) NOT NULL DEFAULT 0 COMMENT '节点',
                                  `CancelTo` int(11) NOT NULL DEFAULT 0 COMMENT '撤销到',
                                  PRIMARY KEY (`FK_Node`, `CancelTo`) USING BTREE,
                                  INDEX `WF_NodeCancel_FK_Node_CancelTo`(`FK_Node`, `CancelTo`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_nodecancel
-- ----------------------------

-- ----------------------------
-- Table structure for wf_nodedept
-- ----------------------------
DROP TABLE IF EXISTS `wf_nodedept`;
CREATE TABLE `wf_nodedept`  (
                                `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                `FK_Node` int(11) NULL DEFAULT 0 COMMENT '节点',
                                `FK_Dept` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门',
                                PRIMARY KEY (`MyPK`) USING BTREE,
                                INDEX `WF_NodeDept_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_nodedept
-- ----------------------------

-- ----------------------------
-- Table structure for wf_nodeemp
-- ----------------------------
DROP TABLE IF EXISTS `wf_nodeemp`;
CREATE TABLE `wf_nodeemp`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `FK_Node` int(11) NULL DEFAULT 0 COMMENT '节点ID',
                               `FK_Emp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到人员',
                               PRIMARY KEY (`MyPK`) USING BTREE,
                               INDEX `WF_NodeEmp_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_nodeemp
-- ----------------------------

-- ----------------------------
-- Table structure for wf_nodereturn
-- ----------------------------
DROP TABLE IF EXISTS `wf_nodereturn`;
CREATE TABLE `wf_nodereturn`  (
                                  `FK_Node` int(11) NOT NULL DEFAULT 0 COMMENT '节点',
                                  `ReturnTo` int(11) NOT NULL DEFAULT 0 COMMENT '退回到',
                                  PRIMARY KEY (`FK_Node`, `ReturnTo`) USING BTREE,
                                  INDEX `WF_NodeReturn_FK_Node_ReturnTo`(`FK_Node`, `ReturnTo`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_nodereturn
-- ----------------------------

-- ----------------------------
-- Table structure for wf_nodestation
-- ----------------------------
DROP TABLE IF EXISTS `wf_nodestation`;
CREATE TABLE `wf_nodestation`  (
                                   `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                   `FK_Node` int(11) NULL DEFAULT 0 COMMENT '节点',
                                   `FK_Station` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '工作角色',
                                   `OrgNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'OrgNo',
                                   PRIMARY KEY (`MyPK`) USING BTREE,
                                   INDEX `WF_NodeStation_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_nodestation
-- ----------------------------
INSERT INTO `wf_nodestation` VALUES ('103_01', 103, '01', '');

-- ----------------------------
-- Table structure for wf_nodesubflow
-- ----------------------------
DROP TABLE IF EXISTS `wf_nodesubflow`;
CREATE TABLE `wf_nodesubflow`  (
                                   `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                   `FK_Flow` varchar(5) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '主流程编号',
                                   `FK_Node` int(11) NULL DEFAULT 0 COMMENT '主流程节点',
                                   `SubFlowType` int(11) NULL DEFAULT 0 COMMENT '子流程类型',
                                   `SubFlowModel` int(11) NULL DEFAULT 0 COMMENT '子流程模式',
                                   `ParentFlowSendNextStepRole` int(11) NULL DEFAULT 0 COMMENT '父流程自动运行到下一步规则',
                                   `ParentFlowOverRole` int(11) NULL DEFAULT 0 COMMENT '父流程结束规则',
                                   `SubFlowNodeID` int(11) NULL DEFAULT 0 COMMENT '指定子流程节点ID',
                                   `IsAutoSendSLSubFlowOver` int(11) NULL DEFAULT 0 COMMENT '同级子流程结束规则',
                                   `SubFlowNo` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '子流程编号',
                                   `SubFlowName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '子流程名称',
                                   `StartOnceOnly` int(11) NULL DEFAULT 0 COMMENT '仅能被调用1次',
                                   `IsEnableSpecFlowStart` int(11) NULL DEFAULT 0 COMMENT '指定的流程启动后,才能启动该子流程(请在文本框配置子流程).',
                                   `SpecFlowStart` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '子流程编号',
                                   `SpecFlowStartNote` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                                   `IsEnableSpecFlowOver` int(11) NULL DEFAULT 0 COMMENT '指定的流程结束后,才能启动该子流程(请在文本框配置子流程).',
                                   `SpecFlowOver` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '子流程编号',
                                   `SpecFlowOverNote` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
                                   `ExpType` int(11) NULL DEFAULT 0 COMMENT '表达式类型',
                                   `CondExp` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '条件表达式',
                                   `YBFlowReturnRole` int(11) NULL DEFAULT 0 COMMENT '退回方式',
                                   `ReturnToNode` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '要退回的节点',
                                   `SendModel` int(11) NULL DEFAULT 0 COMMENT '自动触发的子流程发送方式',
                                   `SubFlowStartModel` int(11) NULL DEFAULT 0 COMMENT '启动模式',
                                   `SubFlowCopyFields` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '父流程字段对应子流程字段',
                                   `BackCopyRole` int(11) NULL DEFAULT 0 COMMENT '子流程结束后数据字段反填规则',
                                   `ParentFlowCopyFields` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '子流程字段对应父流程字段',
                                   `SubFlowSta` int(11) NULL DEFAULT 1 COMMENT '状态',
                                   `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序',
                                   `X` int(11) NULL DEFAULT 0 COMMENT 'X',
                                   `Y` int(11) NULL DEFAULT 0 COMMENT 'Y',
                                   `SubFlowHidTodolist` int(11) NULL DEFAULT 0 COMMENT '批量发送后是否隐藏父流程待办',
                                   `InvokeTime` int(11) NULL DEFAULT 0 COMMENT '调用时间',
                                   `CompleteReStart` int(11) NULL DEFAULT 0 COMMENT '该子流程运行结束后才可以重新发起.',
                                   `IsEnableSQL` int(11) NULL DEFAULT 0 COMMENT '按照指定的SQL配置.',
                                   `SpecSQL` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'SQL语句',
                                   `IsEnableSameLevelNode` int(11) NULL DEFAULT 0 COMMENT '按照指定平级子流程节点完成后启动.',
                                   `SameLevelNode` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '平级子流程节点',
                                   `DBSrcDoc` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT 'SQL内容',
                                   `DBSrcType` int(11) NULL DEFAULT 0 COMMENT '数据源类型',
                                   `SubFlowLab` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '启动文字标签',
                                   `SubFlowShowModel` int(11) NULL DEFAULT 0 COMMENT '展现模式',
                                   `IsSubFlowGuide` int(11) NULL DEFAULT 0 COMMENT '是否启用子流程批量发起前置导航',
                                   `SubFlowGuideSQL` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '子流程前置导航配置SQL',
                                   `SubFlowGuideGroup` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '分组的SQL',
                                   `SubFlowGuideEnNoFiled` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '实体No字段',
                                   `SubFlowGuideEnNameFiled` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '实体Name字段',
                                   `YanXuToNode` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '延续到的节点',
                                   `ReturnToNodeText` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '要退回的节点',
                                   PRIMARY KEY (`MyPK`) USING BTREE,
                                   INDEX `WF_NodeSubFlow_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_nodesubflow
-- ----------------------------

-- ----------------------------
-- Table structure for wf_nodeteam
-- ----------------------------
DROP TABLE IF EXISTS `wf_nodeteam`;
CREATE TABLE `wf_nodeteam`  (
                                `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                `FK_Node` int(11) NULL DEFAULT 0 COMMENT '节点',
                                `FK_Team` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '用户组',
                                PRIMARY KEY (`MyPK`) USING BTREE,
                                INDEX `WF_NodeTeam_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_nodeteam
-- ----------------------------

-- ----------------------------
-- Table structure for wf_nodetoolbar
-- ----------------------------
DROP TABLE IF EXISTS `wf_nodetoolbar`;
CREATE TABLE `wf_nodetoolbar`  (
                                   `OID` int(11) NOT NULL,
                                   `FK_Node` int(11) NULL DEFAULT 0 COMMENT '节点',
                                   `Title` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                                   `ExcType` int(11) NULL DEFAULT 0 COMMENT '执行类型',
                                   `UrlExt` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '连接/函数',
                                   `Target` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '目标',
                                   `IsMyFlow` int(11) NULL DEFAULT 0 COMMENT '工作处理器',
                                   `IsMyTree` int(11) NULL DEFAULT 0 COMMENT '流程树',
                                   `IsMyView` int(11) NULL DEFAULT 0 COMMENT '工作查看器',
                                   `IsMyCC` int(11) NULL DEFAULT 0 COMMENT '抄送工具栏',
                                   `IconPath` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'ICON路径',
                                   `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序',
                                   `MyFileName` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图标',
                                   `MyFilePath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'MyFilePath',
                                   `MyFileExt` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'MyFileExt',
                                   `WebPath` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'WebPath',
                                   `MyFileH` int(11) NULL DEFAULT 0 COMMENT 'MyFileH',
                                   `MyFileW` int(11) NULL DEFAULT 0 COMMENT 'MyFileW',
                                   `MyFileSize` float(11, 2) NULL DEFAULT 0.00 COMMENT 'MyFileSize',
  PRIMARY KEY (`OID`) USING BTREE,
  INDEX `WF_NodeToolbar_OID`(`OID`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_nodetoolbar
-- ----------------------------

-- ----------------------------
-- Table structure for wf_part
-- ----------------------------
DROP TABLE IF EXISTS `wf_part`;
CREATE TABLE `wf_part`  (
                            `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                            `FlowNo` varchar(5) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                            `NodeID` int(11) NULL DEFAULT 0 COMMENT '节点ID',
                            `PartType` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型',
                            `Tag0` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag0',
                            `Tag1` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag1',
                            `Tag2` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag2',
                            `Tag3` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag3',
                            `Tag4` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag4',
                            `Tag5` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag5',
                            `Tag6` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag6',
                            `Tag7` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag7',
                            `Tag8` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag8',
                            `Tag9` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag9',
                            PRIMARY KEY (`MyPK`) USING BTREE,
                            INDEX `WF_Part_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_part
-- ----------------------------

-- ----------------------------
-- Table structure for wf_powermodel
-- ----------------------------
DROP TABLE IF EXISTS `wf_powermodel`;
CREATE TABLE `wf_powermodel`  (
                                  `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                  `Model` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '模块',
                                  `PowerFlag` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '权限标识',
                                  `PowerFlagName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '权限标记名称',
                                  `PowerCtrlType` int(11) NULL DEFAULT 0 COMMENT '控制类型',
                                  `EmpNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '人员编号',
                                  `EmpName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '人员名称',
                                  `StaNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '角色编号',
                                  `StaName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '角色名称',
                                  `FlowNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                                  `FrmID` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表单ID',
                                  PRIMARY KEY (`MyPK`) USING BTREE,
                                  INDEX `WF_PowerModel_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_powermodel
-- ----------------------------

-- ----------------------------
-- Table structure for wf_pushmsg
-- ----------------------------
DROP TABLE IF EXISTS `wf_pushmsg`;
CREATE TABLE `wf_pushmsg`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `FlowNo` varchar(5) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程',
                               `NodeID` int(11) NULL DEFAULT 0 COMMENT '节点',
                               `EventNo` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '事件类型',
                               `PushWayNo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '推送方式编号',
                               `PushWayName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '推送方式名称',
                               `PushDoc` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '推送保存内容',
                               `Tag` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Tag',
                               `IsEnableSMS` int(11) NULL DEFAULT 1 COMMENT '短消息发送方式',
                               `SMSField` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '短消息字段',
                               `SMSDoc` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '短消息内容模版',
                               `SMSNodes` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'SMS节点s',
                               `SMSPushModel` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '短消息发送设置',
                               `IsEnableEmail` int(11) NULL DEFAULT 1 COMMENT '启用邮件?',
                               `MailAddress` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '邮件字段',
                               `MailTitle` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '邮件标题模版',
                               `MailDoc` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '邮件内容模版',
                               `MailNodes` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'Mail节点s',
                               `BySQL` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '按照SQL计算',
                               `ByEmps` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送给指定的人员',
                               `PushWayExp1` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表达式1',
                               `PushWayExp2` varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表达式2',
                               `AtPara` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'AtPara',
                               PRIMARY KEY (`MyPK`) USING BTREE,
                               INDEX `WF_PushMsg_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_pushmsg
-- ----------------------------

-- ----------------------------
-- Table structure for wf_rememberme
-- ----------------------------
DROP TABLE IF EXISTS `wf_rememberme`;
CREATE TABLE `wf_rememberme`  (
                                  `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                  `FK_Node` int(11) NULL DEFAULT 0 COMMENT '节点',
                                  `FK_Emp` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '当前操作人员',
                                  `Objs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '分配人员',
                                  `ObjsExt` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '分配人员Ext',
                                  `Emps` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '所有的工作人员',
                                  `EmpsExt` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '工作人员Ext',
                                  PRIMARY KEY (`MyPK`) USING BTREE,
                                  INDEX `WF_RememberMe_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_rememberme
-- ----------------------------

-- ----------------------------
-- Table structure for wf_returnwork
-- ----------------------------
DROP TABLE IF EXISTS `wf_returnwork`;
CREATE TABLE `wf_returnwork`  (
                                  `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                  `WorkID` int(11) NULL DEFAULT 0 COMMENT 'WorkID',
                                  `FID` int(11) NULL DEFAULT 0 COMMENT 'FID',
                                  `ReturnNode` int(11) NULL DEFAULT 0 COMMENT '退回节点',
                                  `ReturnNodeName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '退回节点名称',
                                  `Returner` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '退回人',
                                  `ReturnerName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '退回人名称',
                                  `ReturnToNode` int(11) NULL DEFAULT 0 COMMENT '退回到的节点',
                                  `ReturnToEmp` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '退回给',
                                  `BeiZhu` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '退回原因',
                                  `RDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '退回日期',
                                  `IsBackTracking` int(11) NULL DEFAULT 0 COMMENT '是否要原路返回',
                                  PRIMARY KEY (`MyPK`) USING BTREE,
                                  INDEX `WF_ReturnWork_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_returnwork
-- ----------------------------

-- ----------------------------
-- Table structure for wf_selectaccper
-- ----------------------------
DROP TABLE IF EXISTS `wf_selectaccper`;
CREATE TABLE `wf_selectaccper`  (
                                    `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                    `FK_Node` int(11) NULL DEFAULT 0 COMMENT '接受人节点',
                                    `NodeName` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '接受人节点名称',
                                    `WorkID` int(11) NULL DEFAULT 0 COMMENT 'WorkID',
                                    `FK_Emp` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'FK_Emp',
                                    `EmpName` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '接收人名称',
                                    `FK_Dept` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门编号',
                                    `DeptName` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门名称',
                                    `AccType` int(11) NULL DEFAULT 0 COMMENT '类型(@0=接受人@1=抄送人)',
                                    `Rec` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '记录人',
                                    `Info` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '办理意见信息',
                                    `IsRemember` int(11) NULL DEFAULT 0 COMMENT '以后发送是否按本次计算',
                                    `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序号(可以用于流程队列审核模式)',
                                    `Tag` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '维度信息Tag',
                                    `TimeLimit` int(11) NULL DEFAULT 0 COMMENT '时限-天',
                                    `TSpanHour` float(11, 2) NULL DEFAULT 0.00 COMMENT '时限-小时',
  `NodeIdx` int(11) NULL DEFAULT 0 COMMENT '节点的顺序',
  `ADT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到达日期(计划)',
  `SDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '应完成日期(计划)',
  `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
  PRIMARY KEY (`MyPK`) USING BTREE,
  INDEX `WF_SelectAccper_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_selectaccper
-- ----------------------------

-- ----------------------------
-- Table structure for wf_sqltemplate
-- ----------------------------
DROP TABLE IF EXISTS `wf_sqltemplate`;
CREATE TABLE `wf_sqltemplate`  (
                                   `No` varchar(3) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '编号',
                                   `SQLType` int(11) NULL DEFAULT 0 COMMENT '模版SQL类型',
                                   `DBSrc` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据源',
                                   `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'SQL说明',
                                   `Docs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'SQL模版',
                                   PRIMARY KEY (`No`) USING BTREE,
                                   INDEX `WF_SQLTemplate_No`(`No`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_sqltemplate
-- ----------------------------

-- ----------------------------
-- Table structure for wf_syncdata
-- ----------------------------
DROP TABLE IF EXISTS `wf_syncdata`;
CREATE TABLE `wf_syncdata`  (
                                `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                `FlowNo` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                                `SyncType` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '同步类型',
                                `SyncTypeT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '同步类型',
                                `Note` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '备注/说明',
                                `APIUrl` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'API链接URL',
                                `DBSrc` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据库链接URL',
                                `DBSrcT` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据源',
                                `PTable` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '数据表',
                                `PTableName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '表名',
                                `TablePKName` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '主键',
                                `TablePKType` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '主键类型',
                                `FrmID` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '源表单ID',
                                `FrmName` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '名称',
                                `AtPara` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT 'AtPara',
                                PRIMARY KEY (`MyPK`) USING BTREE,
                                INDEX `WF_SyncData_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_syncdata
-- ----------------------------

-- ----------------------------
-- Table structure for wf_syncdatafield
-- ----------------------------
DROP TABLE IF EXISTS `wf_syncdatafield`;
CREATE TABLE `wf_syncdatafield`  (
                                     `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                     `FlowNo` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                                     `RefPKVal` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '关键内容',
                                     `AttrKey` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '业务字段',
                                     `AttrName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '字段名',
                                     `AttrType` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型',
                                     `ToFieldKey` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '同步到字段',
                                     `ToFieldName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '字段名',
                                     `ToFieldType` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '类型',
                                     `IsSync` int(11) NULL DEFAULT 0 COMMENT '同步?',
                                     `TurnFunc` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '转换函数',
                                     PRIMARY KEY (`MyPK`) USING BTREE,
                                     INDEX `WF_SyncDataField_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_syncdatafield
-- ----------------------------

-- ----------------------------
-- Table structure for wf_task
-- ----------------------------
DROP TABLE IF EXISTS `wf_task`;
CREATE TABLE `wf_task`  (
                            `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                            `FK_Flow` varchar(5) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程编号',
                            `Starter` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发起人',
                            `ToNode` int(11) NULL DEFAULT 0 COMMENT '到达的节点',
                            `ToEmps` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到达人员',
                            `Paras` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '参数',
                            `TaskSta` int(11) NULL DEFAULT 0 COMMENT '任务状态',
                            `Msg` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '消息',
                            `StartDT` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发起时间',
                            `RDT` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '插入数据时间',
                            PRIMARY KEY (`MyPK`) USING BTREE,
                            INDEX `WF_Task_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_task
-- ----------------------------

-- ----------------------------
-- Table structure for wf_transfercustom
-- ----------------------------
DROP TABLE IF EXISTS `wf_transfercustom`;
CREATE TABLE `wf_transfercustom`  (
                                      `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                                      `WorkID` int(11) NULL DEFAULT 0 COMMENT 'WorkID',
                                      `FK_Node` int(11) NULL DEFAULT 0 COMMENT '节点ID',
                                      `NodeName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '节点名称',
                                      `Worker` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '处理人(多个人用逗号分开)',
                                      `WorkerName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '处理人(多个人用逗号分开)',
                                      `SubFlowNo` varchar(3) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '要经过的子流程编号',
                                      `PlanDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '计划完成日期',
                                      `TodolistModel` int(11) NULL DEFAULT 0 COMMENT '多人工作处理模式',
                                      `IsEnable` int(11) NULL DEFAULT 0 COMMENT '是否启用',
                                      `Idx` int(11) NULL DEFAULT 0 COMMENT '顺序号',
                                      PRIMARY KEY (`MyPK`) USING BTREE,
                                      INDEX `WF_TransferCustom_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_transfercustom
-- ----------------------------

-- ----------------------------
-- Table structure for wf_workflowdeletelog
-- ----------------------------
DROP TABLE IF EXISTS `wf_workflowdeletelog`;
CREATE TABLE `wf_workflowdeletelog`  (
                                         `OID` int(11) NOT NULL,
                                         `FID` int(11) NULL DEFAULT 0 COMMENT 'FID',
                                         `FK_Dept` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '部门',
                                         `Title` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                                         `FlowStarter` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发起人',
                                         `FlowStartRDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发起时间',
                                         `FK_Flow` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '流程',
                                         `FlowEnderRDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '最后处理时间',
                                         `FlowEndNode` int(11) NULL DEFAULT 0 COMMENT '停留节点',
                                         `FlowDaySpan` float(11, 2) NULL DEFAULT 0.00 COMMENT '流程时长(天)',
  `FlowEmps` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '参与人',
  `Oper` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '删除人员',
  `OperDept` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '删除人员部门',
  `OperDeptName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '删除人员名称',
  `DeleteNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '删除原因',
  `DeleteDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '删除日期',
  PRIMARY KEY (`OID`) USING BTREE,
  INDEX `WF_WorkFlowDeleteLog_OID`(`OID`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_workflowdeletelog
-- ----------------------------

-- ----------------------------
-- Table structure for wf_workopt
-- ----------------------------
DROP TABLE IF EXISTS `wf_workopt`;
CREATE TABLE `wf_workopt`  (
                               `MyPK` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '主键MyPK',
                               `WorkID` int(11) NULL DEFAULT 0 COMMENT '工作ID',
                               `NodeID` int(11) NULL DEFAULT 0 COMMENT '节点ID',
                               `ToNodeID` int(11) NULL DEFAULT 0 COMMENT '到达的节点ID',
                               `EmpNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '操作员',
                               `FlowNo` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'FlowNo',
                               `SendEmps` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送到人员',
                               `SendEmpsT` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送到人员',
                               `SendDepts` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送到部门',
                               `SendDeptsT` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送到部门',
                               `SendStations` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                               `SendStationsT` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送到角色',
                               `SendDeptLeaders` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到部门领导',
                               `SendDeptLeadersT` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到部门领导T',
                               `SendNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '小纸条',
                               `CCEmps` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '抄送到人员',
                               `CCEmpsT` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '抄送到人员',
                               `CCDepts` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '抄送到部门',
                               `CCDeptsT` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '抄送到部门',
                               `CCStations` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '抄送到角色',
                               `CCStationsT` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '抄送到部门',
                               `CCNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '抄送说明',
                               `Title` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '标题',
                               `NodeName` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '当前节点',
                               `ToNodeName` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '到达节点',
                               `StarterName` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发起人',
                               `StartRDT` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发起日期',
                               `TodoEmps` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '当前处理人',
                               `SenderName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送人',
                               `SendRDT` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '发送日期',
                               `SendSDT` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '限期',
                               `ShiftTo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
                               `ShiftNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL,
                               `IsJiaoJi` int(11) NULL DEFAULT 0 COMMENT '是否求角色与部门的交集?',
                               `EmpName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '操作员',
                               `UseTimeFlow` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '流程耗时',
                               `UseTimeNode` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '' COMMENT '节点耗时',
                               PRIMARY KEY (`MyPK`) USING BTREE,
                               INDEX `WF_WorkOpt_MyPK`(`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of wf_workopt
-- ----------------------------
INSERT INTO `wf_workopt` VALUES ('admin_101_102_135699599', 135699599, 101, 102, 'admin', '', 'admin', 'admin', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '集团总部 - admin 在 2025-04-18 09:54 发起', '填写请假申请单', '部门经理审批', 'admin', '2025-04-18 09:54:26', '', '', '无', '无', NULL, NULL, 0, 'admin', '00天 00时00分00秒', '-00天 00时00分00秒');

-- ----------------------------
-- View structure for port_dept
-- ----------------------------
DROP VIEW IF EXISTS `port_dept`;
CREATE ALGORITHM = UNDEFINED SQL SECURITY DEFINER VIEW `port_dept` AS select `d`.`dept_id` AS `No`,`d`.`dept_name` AS `Name`,'' AS `NameOfPath`,`d`.`parent_id` AS `ParentNo`,'' AS `Idx`,'' AS `OrgNo`,`d`.`leader` AS `Leader`,'' AS `DeptType`,`d`.`specer` AS `specer` from `sys_dept` `d`;

-- ----------------------------
-- View structure for port_deptemp
-- ----------------------------
DROP VIEW IF EXISTS `port_deptemp`;
CREATE ALGORITHM = UNDEFINED SQL SECURITY DEFINER VIEW `port_deptemp` AS select concat(`sd`.`dept_id`,'_',`uu`.`user_name`) AS `MyPK`,`sd`.`dept_id` AS `FK_Dept`,`uu`.`user_name` AS `FK_Emp`,'' AS `OrgNo`,`sd`.`dept_name` AS `DeptName` from (`sys_user` `uu` join `sys_dept` `sd`) where (`uu`.`dept_id` = `sd`.`dept_id`);

-- ----------------------------
-- View structure for port_deptempstation
-- ----------------------------
DROP VIEW IF EXISTS `port_deptempstation`;
CREATE ALGORITHM = UNDEFINED SQL SECURITY DEFINER VIEW `port_deptempstation` AS select concat(`sd`.`dept_id`,'_',`uu`.`user_name`,'_',`sp`.`post_id`) AS `MyPK`,`sd`.`dept_id` AS `FK_Dept`,`sp`.`post_id` AS `FK_Station`,`uu`.`user_name` AS `FK_Emp`,'' AS `OrgNo` from ((`sys_user` `uu` join `sys_dept` `sd`) join `sys_user_post` `sp`) where ((`uu`.`user_id` = `sp`.`user_id`) and (`uu`.`dept_id` = `sd`.`dept_id`));

-- ----------------------------
-- View structure for port_deptstation
-- ----------------------------
DROP VIEW IF EXISTS `port_deptstation`;
CREATE ALGORITHM = UNDEFINED SQL SECURITY DEFINER VIEW `port_deptstation` AS select `sd`.`dept_id` AS `FK_Dept`,`sp`.`post_id` AS `FK_Station` from ((`sys_user` `uu` join `sys_dept` `sd`) join `sys_user_post` `sp`) where ((`uu`.`user_id` = `sp`.`user_id`) and (`uu`.`dept_id` = `sd`.`dept_id`));

-- ----------------------------
-- View structure for port_emp
-- ----------------------------
DROP VIEW IF EXISTS `port_emp`;
CREATE ALGORITHM = UNDEFINED SQL SECURITY DEFINER VIEW `port_emp` AS select `u`.`user_name` AS `UserID`,`u`.`user_name` AS `No`,`u`.`nick_name` AS `Name`,`u`.`password` AS `Pass`,concat(`u`.`dept_id`,'') AS `FK_Dept`,'' AS `SID`,`u`.`phonenumber` AS `Tel`,`u`.`email` AS `Email`,'' AS `PinYin`,'' AS `SignType`,'' AS `Idx`,'' AS `UserType`,'' AS `OrgNo`,'' AS `Token`,`u`.`under_leader` AS `Leader`,`u`.`under_leaderName` AS `LeaderName`,'0' AS `EmpSta`,'' AS `OpenID` from `sys_user` `u`;

-- ----------------------------
-- View structure for port_station
-- ----------------------------
DROP VIEW IF EXISTS `port_station`;
CREATE ALGORITHM = UNDEFINED SQL SECURITY DEFINER VIEW `port_station` AS select concat(`p`.`post_id`,'') AS `No`,`p`.`post_name` AS `Name`,`p`.`station_type` AS `FK_StationType`,'' AS `OrgNo`,`p`.`post_sort` AS `idx` from `sys_post` `p`;

-- ----------------------------
-- View structure for v_flowstarterbpm
-- ----------------------------
DROP VIEW IF EXISTS `v_flowstarterbpm`;
CREATE ALGORITHM = UNDEFINED SQL SECURITY DEFINER VIEW `v_flowstarterbpm` AS select `a`.`FK_Flow` AS `FK_Flow`,`a`.`FlowName` AS `FlowName`,`c`.`FK_Emp` AS `FK_Emp`,`c`.`OrgNo` AS `OrgNo` from ((`wf_node` `a` join `wf_nodestation` `b`) join `port_deptempstation` `c`) where ((`a`.`NodePosType` = 0) and (`a`.`NodeID` = `b`.`FK_Node`) and (`b`.`FK_Station` = `c`.`FK_Station`) and ((`a`.`DeliveryWay` = 0) or (`a`.`DeliveryWay` = 14))) union select `a`.`FK_Flow` AS `FK_Flow`,`a`.`FlowName` AS `FlowName`,`c`.`FK_Emp` AS `FK_Emp`,`c`.`OrgNo` AS `OrgNo` from ((`wf_node` `a` join `wf_nodedept` `b`) join `port_deptemp` `c`) where ((`a`.`NodePosType` = 0) and (`a`.`NodeID` = `b`.`FK_Node`) and (`b`.`FK_Dept` = `c`.`FK_Dept`) and (`a`.`DeliveryWay` = 1)) union select `a`.`FK_Flow` AS `FK_Flow`,`a`.`FlowName` AS `FlowName`,`b`.`FK_Emp` AS `FK_Emp`,`c`.`OrgNo` AS `OrgNo` from ((`wf_node` `a` join `wf_nodeemp` `b`) join `port_emp` `c`) where ((`a`.`NodePosType` = 0) and (`a`.`NodeID` = `b`.`FK_Node`) and (`a`.`DeliveryWay` = 3) and (convert(`b`.`FK_Emp` using utf8mb4) = `c`.`No`)) union select `a`.`FK_Flow` AS `FK_Flow`,`a`.`FlowName` AS `FlowName`,`b`.`No` AS `FK_Emp`,`b`.`OrgNo` AS `OrgNo` from ((`wf_node` `a` join `port_emp` `b`) join `wf_flow` `c`) where ((`a`.`NodePosType` = 0) and (`a`.`DeliveryWay` = 4) and (`a`.`FK_Flow` = `c`.`No`) and ((convert(`b`.`OrgNo` using utf8) = `c`.`OrgNo`) or (isnull(`b`.`OrgNo`) and isnull(`c`.`OrgNo`)))) union select `a`.`FK_Flow` AS `FK_Flow`,`a`.`FlowName` AS `FlowName`,`e`.`FK_Emp` AS `FK_Emp`,`e`.`OrgNo` AS `OrgNo` from (((`wf_node` `a` join `wf_nodedept` `b`) join `wf_nodestation` `c`) join `port_deptempstation` `e`) where ((`a`.`NodePosType` = 0) and (`a`.`NodeID` = `b`.`FK_Node`) and (`a`.`NodeID` = `c`.`FK_Node`) and (`b`.`FK_Dept` = `e`.`FK_Dept`) and (`c`.`FK_Station` = `e`.`FK_Station`) and (`a`.`DeliveryWay` = 9)) union select `a`.`FK_Flow` AS `FK_Flow`,`a`.`FlowName` AS `FlowName`,`c`.`No` AS `FK_Emp`,`b`.`OrgNo` AS `OrgNo` from ((`wf_node` `a` join `wf_floworg` `b`) join `port_emp` `c`) where ((`a`.`FK_Flow` = `b`.`FlowNo`) and ((`b`.`OrgNo` = convert(`c`.`OrgNo` using utf8)) or (isnull(`b`.`OrgNo`) and isnull(`c`.`OrgNo`))) and ((`a`.`DeliveryWay` = 22) or (`a`.`DeliveryWay` = 51)));

-- ----------------------------
-- View structure for v_myflowdata
-- ----------------------------
DROP VIEW IF EXISTS `v_myflowdata`;
CREATE ALGORITHM = UNDEFINED SQL SECURITY DEFINER VIEW `v_myflowdata` AS select `a`.`WorkID` AS `WorkID`,`a`.`FID` AS `FID`,`a`.`FK_FlowSort` AS `FK_FlowSort`,`a`.`SysType` AS `SysType`,`a`.`FK_Flow` AS `FK_Flow`,`a`.`FlowName` AS `FlowName`,`a`.`Title` AS `Title`,`a`.`WFSta` AS `WFSta`,`a`.`WFState` AS `WFState`,`a`.`Starter` AS `Starter`,`a`.`StarterName` AS `StarterName`,`a`.`Sender` AS `Sender`,`a`.`RDT` AS `RDT`,`a`.`HungupTime` AS `HungupTime`,`a`.`SendDT` AS `SendDT`,`a`.`FK_Node` AS `FK_Node`,`a`.`NodeName` AS `NodeName`,`a`.`FK_Dept` AS `FK_Dept`,`a`.`DeptName` AS `DeptName`,`a`.`PRI` AS `PRI`,`a`.`SDTOfNode` AS `SDTOfNode`,`a`.`SDTOfFlow` AS `SDTOfFlow`,`a`.`SDTOfFlowWarning` AS `SDTOfFlowWarning`,`a`.`PFlowNo` AS `PFlowNo`,`a`.`PWorkID` AS `PWorkID`,`a`.`PNodeID` AS `PNodeID`,`a`.`PFID` AS `PFID`,`a`.`PEmp` AS `PEmp`,`a`.`GuestNo` AS `GuestNo`,`a`.`GuestName` AS `GuestName`,`a`.`BillNo` AS `BillNo`,`a`.`TodoEmps` AS `TodoEmps`,`a`.`TodoEmpsNum` AS `TodoEmpsNum`,`a`.`TaskSta` AS `TaskSta`,`a`.`AtPara` AS `AtPara`,`a`.`Emps` AS `Emps`,`a`.`GUID` AS `GUID`,`a`.`FK_NY` AS `FK_NY`,`a`.`WeekNum` AS `WeekNum`,`a`.`TSpan` AS `TSpan`,`a`.`TodoSta` AS `TodoSta`,`a`.`DomainExt` AS `DomainExt`,`a`.`PrjNo` AS `PrjNo`,`a`.`PrjName` AS `PrjName`,`a`.`OrgNo` AS `OrgNo`,`a`.`FlowNote` AS `FlowNote`,`b`.`EmpNo` AS `MyEmpNo` from (`wf_generworkflow` `a` join `wf_powermodel` `b`) where ((`a`.`FK_Flow` = `b`.`FlowNo`) and (`b`.`PowerCtrlType` = 1) and (`a`.`WFState` >= 2)) union select `a`.`WorkID` AS `WorkID`,`a`.`FID` AS `FID`,`a`.`FK_FlowSort` AS `FK_FlowSort`,`a`.`SysType` AS `SysType`,`a`.`FK_Flow` AS `FK_Flow`,`a`.`FlowName` AS `FlowName`,`a`.`Title` AS `Title`,`a`.`WFSta` AS `WFSta`,`a`.`WFState` AS `WFState`,`a`.`Starter` AS `Starter`,`a`.`StarterName` AS `StarterName`,`a`.`Sender` AS `Sender`,`a`.`RDT` AS `RDT`,`a`.`HungupTime` AS `HungupTime`,`a`.`SendDT` AS `SendDT`,`a`.`FK_Node` AS `FK_Node`,`a`.`NodeName` AS `NodeName`,`a`.`FK_Dept` AS `FK_Dept`,`a`.`DeptName` AS `DeptName`,`a`.`PRI` AS `PRI`,`a`.`SDTOfNode` AS `SDTOfNode`,`a`.`SDTOfFlow` AS `SDTOfFlow`,`a`.`SDTOfFlowWarning` AS `SDTOfFlowWarning`,`a`.`PFlowNo` AS `PFlowNo`,`a`.`PWorkID` AS `PWorkID`,`a`.`PNodeID` AS `PNodeID`,`a`.`PFID` AS `PFID`,`a`.`PEmp` AS `PEmp`,`a`.`GuestNo` AS `GuestNo`,`a`.`GuestName` AS `GuestName`,`a`.`BillNo` AS `BillNo`,`a`.`TodoEmps` AS `TodoEmps`,`a`.`TodoEmpsNum` AS `TodoEmpsNum`,`a`.`TaskSta` AS `TaskSta`,`a`.`AtPara` AS `AtPara`,`a`.`Emps` AS `Emps`,`a`.`GUID` AS `GUID`,`a`.`FK_NY` AS `FK_NY`,`a`.`WeekNum` AS `WeekNum`,`a`.`TSpan` AS `TSpan`,`a`.`TodoSta` AS `TodoSta`,`a`.`DomainExt` AS `DomainExt`,`a`.`PrjNo` AS `PrjNo`,`a`.`PrjName` AS `PrjName`,`a`.`OrgNo` AS `OrgNo`,`a`.`FlowNote` AS `FlowNote`,`c`.`No` AS `MyEmpNo` from (((`wf_generworkflow` `a` join `wf_powermodel` `b`) join `port_emp` `c`) join `port_deptempstation` `d`) where ((`a`.`FK_Flow` = `b`.`FlowNo`) and (`b`.`PowerCtrlType` = 0) and (`c`.`No` = `d`.`FK_Emp`) and (`b`.`StaNo` = `d`.`FK_Station`) and (`a`.`WFState` >= 2));

-- ----------------------------
-- View structure for wf_empworks
-- ----------------------------
DROP VIEW IF EXISTS `wf_empworks`;
CREATE ALGORITHM = UNDEFINED SQL SECURITY DEFINER VIEW `wf_empworks` AS select `a`.`PRI` AS `PRI`,`a`.`WorkID` AS `WorkID`,`b`.`IsRead` AS `IsRead`,`a`.`Starter` AS `Starter`,`a`.`StarterName` AS `StarterName`,`a`.`WFState` AS `WFState`,`a`.`FK_Dept` AS `FK_Dept`,`a`.`DeptName` AS `DeptName`,`b`.`FK_Dept` AS `TodoEmpDeptNo`,`a`.`FK_Flow` AS `FK_Flow`,`a`.`FlowName` AS `FlowName`,`a`.`PWorkID` AS `PWorkID`,`a`.`PFlowNo` AS `PFlowNo`,`b`.`FK_Node` AS `FK_Node`,`b`.`NodeName` AS `NodeName`,`a`.`Title` AS `Title`,`a`.`RDT` AS `RDT`,`b`.`RDT` AS `ADT`,`b`.`SDT` AS `SDT`,`b`.`FK_Emp` AS `FK_Emp`,`b`.`FID` AS `FID`,`a`.`FK_FlowSort` AS `FK_FlowSort`,`a`.`SysType` AS `SysType`,`a`.`SDTOfNode` AS `SDTOfNode`,`a`.`SendDT` AS `SendDT`,`a`.`GuestNo` AS `GuestNo`,`a`.`GuestName` AS `GuestName`,`a`.`BillNo` AS `BillNo`,`a`.`TodoEmps` AS `TodoEmps`,`a`.`TodoEmpsNum` AS `TodoEmpsNum`,`a`.`TodoSta` AS `TodoSta`,`a`.`TaskSta` AS `TaskSta`,`a`.`FlowNote` AS `FlowNote`,0 AS `ListType`,`a`.`Sender` AS `Sender`,`a`.`AtPara` AS `AtPara`,`a`.`DomainExt` AS `DomainExt`,`a`.`OrgNo` AS `OrgNo`,`c`.`Idx` AS `FlowIdx`,`d`.`Idx` AS `FlowSortIdx` from (((`wf_generworkflow` `a` join `wf_generworkerlist` `b`) join `wf_flow` `c`) join `wf_flowsort` `d`) where ((`b`.`IsEnable` = 1) and (`b`.`IsPass` = 0) and (`a`.`WorkID` = `b`.`WorkID`) and (`a`.`FK_Node` = `b`.`FK_Node`) and (`a`.`WFState` <> 0) and (`b`.`WhoExeIt` <> 1) and (`a`.`FK_Flow` = `c`.`No`) and (`a`.`FK_FlowSort` = `d`.`No`) and (`c`.`FK_FlowSort` = `d`.`No`)) union select `a`.`PRI` AS `PRI`,`a`.`WorkID` AS `WorkID`,`b`.`Sta` AS `IsRead`,`a`.`Starter` AS `Starter`,`a`.`StarterName` AS `StarterName`,2 AS `WFState`,`a`.`FK_Dept` AS `FK_Dept`,`a`.`DeptName` AS `DeptName`,'' AS `TodoEmpDeptNo`,`a`.`FK_Flow` AS `FK_Flow`,`a`.`FlowName` AS `FlowName`,`a`.`PWorkID` AS `PWorkID`,`a`.`PFlowNo` AS `PFlowNo`,`b`.`NodeIDCC` AS `FK_Node`,`b`.`NodeIDCCName` AS `NodeName`,`a`.`Title` AS `Title`,`a`.`RDT` AS `RDT`,`b`.`RDT` AS `ADT`,`b`.`RDT` AS `SDT`,`b`.`CCTo` AS `FK_Emp`,`b`.`FID` AS `FID`,`a`.`FK_FlowSort` AS `FK_FlowSort`,`a`.`SysType` AS `SysType`,`a`.`SDTOfNode` AS `SDTOfNode`,`a`.`SendDT` AS `SendDT`,`a`.`GuestNo` AS `GuestNo`,`a`.`GuestName` AS `GuestName`,`a`.`BillNo` AS `BillNo`,`a`.`TodoEmps` AS `TodoEmps`,`a`.`TodoEmpsNum` AS `TodoEmpsNum`,0 AS `TodoSta`,0 AS `TaskSta`,`a`.`FlowNote` AS `FlowNote`,1 AS `ListType`,`b`.`RecEmpNo` AS `Sender`,concat('@IsCC=1','@NodeIDWork=',`b`.`NodeIDWork`,`a`.`AtPara`) AS `AtPara`,`a`.`DomainExt` AS `DomainExt`,`a`.`OrgNo` AS `OrgNo`,`c`.`Idx` AS `FlowIdx`,`d`.`Idx` AS `FlowSortIdx` from (((`wf_generworkflow` `a` join `wf_cclist` `b`) join `wf_flow` `c`) join `wf_flowsort` `d`) where ((`a`.`WorkID` = `b`.`WorkID`) and (`b`.`Sta` <= 1) and (`b`.`InEmpWorks` = 1) and (`a`.`WFState` <> 0) and (`a`.`FK_Flow` = `c`.`No`) and (`a`.`FK_FlowSort` = `d`.`No`) and (`c`.`FK_FlowSort` = `d`.`No`));

-- ----------------------------
-- View structure for wf_todolist
-- ----------------------------
DROP VIEW IF EXISTS `wf_todolist`;
CREATE ALGORITHM = UNDEFINED SQL SECURITY DEFINER VIEW `wf_todolist` AS select concat(`a`.`WorkID`,'_',`b`.`FK_Emp`) AS `MyPK`,`a`.`WorkID` AS `WorkID`,`a`.`WorkID` AS `OID`,`a`.`Title` AS `Title`,`a`.`StarterName` AS `StarterName`,`a`.`RDT` AS `RDT`,`a`.`NodeName` AS `NodeName`,`a`.`TodoEmps` AS `TodoEmps`,`a`.`SendDT` AS `SendDT`,`a`.`Sender` AS `Sender`,`a`.`FK_Flow` AS `FlowNo`,`a`.`FlowName` AS `FlowName`,`b`.`FK_Emp` AS `EmpNo`,`a`.`OrgNo` AS `OrgNo` from (`wf_generworkflow` `a` join `wf_generworkerlist` `b`) where ((`a`.`WorkID` = `b`.`WorkID`) and (`a`.`FK_Node` = `b`.`FK_Node`) and (`b`.`IsEnable` = 1) and (`b`.`IsPass` = 0));

SET FOREIGN_KEY_CHECKS = 1;
