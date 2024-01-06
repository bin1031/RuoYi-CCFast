package com.ruoyi.blsj.service.impl;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.ruoyi.blsj.mapper.MrsPatientMapper;
import com.ruoyi.blsj.domain.MrsPatient;
import com.ruoyi.blsj.service.IMrsPatientService;
import com.ruoyi.common.core.text.Convert;

/**
 * 患者信息Service业务层处理
 * 
 * @author ruoyi
 * @date 2023-09-28
 */
@Service
public class MrsPatientServiceImpl implements IMrsPatientService 
{
    @Autowired
    private MrsPatientMapper mrsPatientMapper;

    /**
     * 查询患者信息
     * 
     * @param id 患者信息主键
     * @return 患者信息
     */
    @Override
    public MrsPatient selectMrsPatientById(Long id)
    {
        return mrsPatientMapper.selectMrsPatientById(id);
    }

    /**
     * 查询患者信息列表
     * 
     * @param mrsPatient 患者信息
     * @return 患者信息
     */
    @Override
    public List<MrsPatient> selectMrsPatientList(MrsPatient mrsPatient)
    {
        return mrsPatientMapper.selectMrsPatientList(mrsPatient);
    }

    /**
     * 新增患者信息
     * 
     * @param mrsPatient 患者信息
     * @return 结果
     */
    @Override
    public int insertMrsPatient(MrsPatient mrsPatient)
    {
        return mrsPatientMapper.insertMrsPatient(mrsPatient);
    }

    /**
     * 修改患者信息
     * 
     * @param mrsPatient 患者信息
     * @return 结果
     */
    @Override
    public int updateMrsPatient(MrsPatient mrsPatient)
    {
        return mrsPatientMapper.updateMrsPatient(mrsPatient);
    }

    /**
     * 批量删除患者信息
     * 
     * @param ids 需要删除的患者信息主键
     * @return 结果
     */
    @Override
    public int deleteMrsPatientByIds(String ids)
    {
        return mrsPatientMapper.deleteMrsPatientByIds(Convert.toStrArray(ids));
    }

    /**
     * 删除患者信息信息
     * 
     * @param id 患者信息主键
     * @return 结果
     */
    @Override
    public int deleteMrsPatientById(Long id)
    {
        return mrsPatientMapper.deleteMrsPatientById(id);
    }

	@Override
	public List<Map<String, Object>> searchKey(Map<String,Object> map) {
		return mrsPatientMapper.searchKey(map);
	}

	@Override
	public Map<String, Object> searchById(String id) {
		return mrsPatientMapper.searchById(id);
	}

	@Override
	public List<Map<String, Object>> searchUserKey(String key) {
		return mrsPatientMapper.searchUserKey(key);
	}

	@Override
	public Map<String, Object> searchUserById(String id) {
		return mrsPatientMapper.searchUserById(id);
	}
}
