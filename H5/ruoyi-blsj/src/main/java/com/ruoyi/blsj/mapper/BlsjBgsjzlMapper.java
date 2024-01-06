package com.ruoyi.blsj.mapper;

import java.util.List;
import java.util.Map;

import com.ruoyi.blsj.domain.BlsjBgsjzl;

/**
 * 报告事件资料Mapper接口
 * 
 * @author ruoyi
 * @date 2023-10-09
 */
public interface BlsjBgsjzlMapper 
{
    /**
     * 查询报告事件资料
     * 
     * @param id 报告事件资料主键
     * @return 报告事件资料
     */
    public BlsjBgsjzl selectBlsjBgsjzlById(Long id);

    /**
     * 查询报告事件资料列表
     * 
     * @param blsjBgsjzl 报告事件资料
     * @return 报告事件资料集合
     */
    public List<BlsjBgsjzl> selectBlsjBgsjzlList(BlsjBgsjzl blsjBgsjzl);

    /**
     * 新增报告事件资料
     * 
     * @param blsjBgsjzl 报告事件资料
     * @return 结果
     */
    public int insertBlsjBgsjzl(BlsjBgsjzl blsjBgsjzl);

    /**
     * 修改报告事件资料
     * 
     * @param blsjBgsjzl 报告事件资料
     * @return 结果
     */
    public int updateBlsjBgsjzl(BlsjBgsjzl blsjBgsjzl);

    /**
     * 删除报告事件资料
     * 
     * @param id 报告事件资料主键
     * @return 结果
     */
    public int deleteBlsjBgsjzlById(Long id);

    /**
     * 批量删除报告事件资料
     * 
     * @param ids 需要删除的数据主键集合
     * @return 结果
     */
    public int deleteBlsjBgsjzlByIds(String[] ids);

	public void updateBlsjBgsjzlByWorkId(BlsjBgsjzl blsjBgsjzl);

	public List<Map<String, Object>> selectTjlbReport1(BlsjBgsjzl blsjBgsjzl);

	public List<Map<String, Object>> selectTjlbReport2(BlsjBgsjzl blsjBgsjzl);

	public List<Map<String, Object>> selectTjlbReport3(BlsjBgsjzl blsjBgsjzl);

	public List<Map<String, Object>> selectTjlbReport4(BlsjBgsjzl blsjBgsjzl);
}
