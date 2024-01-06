package com.ruoyi.blsj.service;

import java.util.List;
import java.util.Map;

import com.ruoyi.blsj.domain.MrsPatient;

/**
 * 患者信息Service接口
 * 
 * @author ruoyi
 * @date 2023-09-28
 */
public interface IMrsPatientService 
{
    /**
     * 查询患者信息
     * 
     * @param id 患者信息主键
     * @return 患者信息
     */
    public MrsPatient selectMrsPatientById(Long id);

    /**
     * 查询患者信息列表
     * 
     * @param mrsPatient 患者信息
     * @return 患者信息集合
     */
    public List<MrsPatient> selectMrsPatientList(MrsPatient mrsPatient);

    /**
     * 新增患者信息
     * 
     * @param mrsPatient 患者信息
     * @return 结果
     */
    public int insertMrsPatient(MrsPatient mrsPatient);

    /**
     * 修改患者信息
     * 
     * @param mrsPatient 患者信息
     * @return 结果
     */
    public int updateMrsPatient(MrsPatient mrsPatient);

    /**
     * 批量删除患者信息
     * 
     * @param ids 需要删除的患者信息主键集合
     * @return 结果
     */
    public int deleteMrsPatientByIds(String ids);

    /**
     * 删除患者信息信息
     * 
     * @param id 患者信息主键
     * @return 结果
     */
    public int deleteMrsPatientById(Long id);

	public List<Map<String, Object>> searchKey(Map<String,Object> map);

	public Map<String, Object> searchById(String id);

	public List<Map<String, Object>> searchUserKey(String key);

	public Map<String, Object> searchUserById(String id);
}
