package com.ruoyi.blsj.controller;

import java.util.List;
import org.apache.shiro.authz.annotation.RequiresPermissions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import com.ruoyi.common.annotation.Log;
import com.ruoyi.common.enums.BusinessType;
import com.ruoyi.blsj.domain.MrsPatient;
import com.ruoyi.blsj.service.IMrsPatientService;
import com.ruoyi.common.core.controller.BaseController;
import com.ruoyi.common.core.domain.AjaxResult;
import com.ruoyi.common.utils.poi.ExcelUtil;
import com.ruoyi.common.core.page.TableDataInfo;

/**
 * 患者信息Controller
 * 
 * @author ruoyi
 * @date 2023-09-28
 */
@Controller
@RequestMapping("/blsj/patient")
public class MrsPatientController extends BaseController
{
    private String prefix = "blsj/patient";

    @Autowired
    private IMrsPatientService mrsPatientService;

    @RequiresPermissions("blsj:patient:view")
    @GetMapping()
    public String patient()
    {
        return prefix + "/patient";
    }

    /**
     * 查询患者信息列表
     */
    @RequiresPermissions("blsj:patient:list")
    @PostMapping("/list")
    @ResponseBody
    public TableDataInfo list(MrsPatient mrsPatient)
    {
        startPage();
        List<MrsPatient> list = mrsPatientService.selectMrsPatientList(mrsPatient);
        return getDataTable(list);
    }

    /**
     * 导出患者信息列表
     */
    @RequiresPermissions("blsj:patient:export")
    @Log(title = "患者信息", businessType = BusinessType.EXPORT)
    @PostMapping("/export")
    @ResponseBody
    public AjaxResult export(MrsPatient mrsPatient)
    {
        List<MrsPatient> list = mrsPatientService.selectMrsPatientList(mrsPatient);
        ExcelUtil<MrsPatient> util = new ExcelUtil<MrsPatient>(MrsPatient.class);
        return util.exportExcel(list, "患者信息数据");
    }

    /**
     * 新增患者信息
     */
    @GetMapping("/add")
    public String add()
    {
        return prefix + "/add";
    }

    /**
     * 新增保存患者信息
     */
    @RequiresPermissions("blsj:patient:add")
    @Log(title = "患者信息", businessType = BusinessType.INSERT)
    @PostMapping("/add")
    @ResponseBody
    public AjaxResult addSave(MrsPatient mrsPatient)
    {
        return toAjax(mrsPatientService.insertMrsPatient(mrsPatient));
    }

    /**
     * 修改患者信息
     */
    @RequiresPermissions("blsj:patient:edit")
    @GetMapping("/edit/{id}")
    public String edit(@PathVariable("id") Long id, ModelMap mmap)
    {
        MrsPatient mrsPatient = mrsPatientService.selectMrsPatientById(id);
        mmap.put("mrsPatient", mrsPatient);
        return prefix + "/edit";
    }

    /**
     * 修改保存患者信息
     */
    @RequiresPermissions("blsj:patient:edit")
    @Log(title = "患者信息", businessType = BusinessType.UPDATE)
    @PostMapping("/edit")
    @ResponseBody
    public AjaxResult editSave(MrsPatient mrsPatient)
    {
        return toAjax(mrsPatientService.updateMrsPatient(mrsPatient));
    }

    /**
     * 删除患者信息
     */
    @RequiresPermissions("blsj:patient:remove")
    @Log(title = "患者信息", businessType = BusinessType.DELETE)
    @PostMapping( "/remove")
    @ResponseBody
    public AjaxResult remove(String ids)
    {
        return toAjax(mrsPatientService.deleteMrsPatientByIds(ids));
    }
}
