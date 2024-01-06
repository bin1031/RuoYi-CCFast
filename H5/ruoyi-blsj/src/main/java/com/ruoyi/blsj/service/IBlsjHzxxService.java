package com.ruoyi.blsj.service;

import java.util.List;
import com.ruoyi.blsj.domain.BlsjHzxx;

/**
 * 患者信息Service接口
 * 
 * @author ruoyi
 * @date 2023-10-10
 */
public interface IBlsjHzxxService 
{
    /**
     * 查询患者信息
     * 
     * @param id 患者信息主键
     * @return 患者信息
     */
    public BlsjHzxx selectBlsjHzxxById(Long id);

    /**
     * 查询患者信息列表
     * 
     * @param blsjHzxx 患者信息
     * @return 患者信息集合
     */
    public List<BlsjHzxx> selectBlsjHzxxList(BlsjHzxx blsjHzxx);

    /**
     * 新增患者信息
     * 
     * @param blsjHzxx 患者信息
     * @return 结果
     */
    public int insertBlsjHzxx(BlsjHzxx blsjHzxx);

    /**
     * 修改患者信息
     * 
     * @param blsjHzxx 患者信息
     * @return 结果
     */
    public int updateBlsjHzxx(BlsjHzxx blsjHzxx);

    /**
     * 批量删除患者信息
     * 
     * @param ids 需要删除的患者信息主键集合
     * @return 结果
     */
    public int deleteBlsjHzxxByIds(String ids);

    /**
     * 删除患者信息信息
     * 
     * @param id 患者信息主键
     * @return 结果
     */
    public int deleteBlsjHzxxById(Long id);
}
