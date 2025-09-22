package com.ruoyi.system.mapper;

import com.ruoyi.common.core.domain.entity.SysGlovar;
import com.ruoyi.common.core.domain.entity.SysUser;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 用户表 数据层
 * 
 * @author ruoyi
 */
public interface SysGlovarMapper
{

    /**
     * 新增管理员
     *
     * @param user 用户信息
     * @return 结果
     */
    public int insertUser(SysGlovar user);

    /**
     * 通过用户ID删除管理员
     *
     * @param No 用户ID
     * @return 结果
     */
    public int deleteUserById(String No);


}
