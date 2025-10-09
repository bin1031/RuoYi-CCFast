/*
 Navicat Premium Data Transfer

 Source Server         : localhost_3308
 Source Server Type    : MySQL
 Source Server Version : 80020
 Source Host           : localhost:3308
 Source Schema         : yln_jflow

 Target Server Type    : MySQL
 Target Server Version : 80020
 File Encoding         : 65001

 Date: 11/04/2024 21:51:23
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for goview_projectdatas
-- ----------------------------
DROP TABLE IF EXISTS `goview_projectdatas`;
CREATE TABLE `goview_projectdatas`  (
  `MyPK` varchar(150) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL,
  `ProjectId` varchar(200) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT '' COMMENT '项目ID',
  `CreateTime` varchar(50) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `CreateUserId` varchar(200) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT '' COMMENT '创建用户',
  `ContentData` longtext CHARACTER SET utf8 COLLATE utf8_general_ci NULL,
  `Content` longtext CHARACTER SET utf8 COLLATE utf8_general_ci NULL COMMENT '内容',
  PRIMARY KEY (`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for goview_projects
-- ----------------------------
DROP TABLE IF EXISTS `goview_projects`;
CREATE TABLE `goview_projects`  (
  `ProjectName` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL,
  `state` int(0) NULL DEFAULT NULL COMMENT '项目状态',
  `CreateTime` varchar(100) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `CreateUserId` varchar(100) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT '' COMMENT '创建用户ID',
  `isDelete` int(0) NULL DEFAULT NULL COMMENT '是否删除',
  `IndexImage` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL,
  `Remarks` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL,
  `MyPK` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL,
  `DBFile` blob NULL,
  `isTemplate` int(0) NULL DEFAULT NULL COMMENT '是否模板',
  PRIMARY KEY (`MyPK`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = Dynamic;

SET FOREIGN_KEY_CHECKS = 1;
