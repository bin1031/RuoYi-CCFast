<template >
  <n-space vertical>
    <n-select v-model:value="RadioSelectvalue" :options="selectSourceData" />
  </n-space>
  <setting-item-box :alone="true">
    <template #name>
     参数
      <n-tooltip trigger="hover">
        <template #trigger>
          <n-icon size="21" :depth="3">
            <help-outline-icon></help-outline-icon>
          </n-icon>
        </template>
       内容格式: @key=val@key1=val1
      </n-tooltip>
    </template>
    <n-input
        v-model:value="paras"
        type="textarea"
        placeholder="内容格式: @key=val@key1=val1"
    />
  </setting-item-box>
  <setting-item-box :alone="true">
    <template #name>
      频率
      <n-tooltip trigger="hover">
        <template #trigger>
          <n-icon size="21" :depth="3">
            <help-outline-icon></help-outline-icon>
          </n-icon>
        </template>
        数据更新间隔（秒），为 0 只会初始化
      </n-tooltip>
    </template>
    <n-input-number v-model:value="requestInterval" clearable />
  </setting-item-box>
  <setting-item-box :alone="true">
    <template #name>
      测试
      <n-tooltip trigger="hover">
        <template #trigger>
          <n-icon size="21" :depth="3">
            <help-outline-icon></help-outline-icon>
          </n-icon>
        </template>
        默认赋值给 dataset 字段
      </n-tooltip>
    </template>
    <n-button type="primary" ghost @click="sendHandle">
      <template #icon>
        <n-icon>
          <flash-icon />
        </n-icon>
      </template>
      发送请求
    </n-button>
  </setting-item-box>

  <!-- 底部数据展示 -->
  <chart-data-matching-and-show :show="showMatching && !loading" :ajax="true"></chart-data-matching-and-show>


</template >
<script lang="ts" setup>
import { ref, computed, watch, toRef, toRefs, toRaw, reactive } from 'vue'
import { customizeHttp } from '@/api/http'
import { icon } from '@/plugins'
import {useTargetData} from "@/views/chart/ContentConfigurations/components/hooks/useTargetData.hook";
import {getLocalStorage, isArray} from "@/utils";
import {StorageEnum} from "@/enums/storageEnum";
import {dataSrcListApi, dataSrcApi} from "@/api/path";
import {ChartList} from "@/views/project/mtTemplate";
import { SettingItemBox } from '@/components/Pages/ChartItemSetting'
import { SystemStoreUserInfoEnum, SystemStoreEnum } from '@/store/modules/systemStore/systemStore.d'
const { HelpOutlineIcon, FlashIcon, PulseIcon, FishIcon } = icon.ionicons5
import { newFunctionHandle } from '@/utils'

import {
  ChartDataMatchingAndShow
} from "@/views/chart/ContentConfigurations/components/ChartData/components/ChartDataMatchingAndShow/index";
import { number } from 'echarts/core';



const { targetData, chartEditStore } = useTargetData()

// 目标静态/接口数据
const selectSourceData = ref<any>([])

const RadioSelectvalue=ref(null)
const paras=ref(null)
const requestInterval=ref(0)
const loading = ref(false)
const showMatching = ref(false)

let token = ''

//初始化数据源及选择的数据源
const onload = async () => {
  try {
    debugger
    //选择了数据源
    if(targetData.value.option.select && targetData.value.option.select !=undefined && targetData.value.option.select !=""){
      RadioSelectvalue.value=targetData.value.option.select.split("(==)")[0];
      paras.value=targetData.value.option.select.split("(==)")[1];
     
      if (typeof targetData.value.request.requestInterval === 'number') {
                requestInterval.value=targetData.value.request.requestInterval;
      }
    }
// 获取 token
    const info = getLocalStorage(StorageEnum.GO_SYSTEM_STORE)
    if (info) {
      const userInfo = info[SystemStoreEnum.USER_INFO]
      token =  userInfo[SystemStoreUserInfoEnum.USER_TOKEN]
    }
    const res = await dataSrcListApi({
      token:token
    })
    console.info(res)
    if (res && res.data) {
      debugger
      console.info(res.data)

      let rarr=[];
       if (typeof res.data === 'string') {
               rarr=JSON.parse(res.data);
      }else{
        rarr=res.data;
      }
      let db="";
      let sData=[];
      for(var i=0;i<rarr.length;i++){
        let obj=rarr[i];
        let sobj= {
              label: '',
              value: '',
              disabled: false
            }
        let sobj2= {
          label: '',
          value: '',
        }
        if(db==""){
          db=obj.fk_sfdbsrc;
          sobj.label=obj.dbname;
          sobj.value=obj.fk_sfdbsrc;
          sobj.disabled=true;
          sData.push(sobj)

          sobj2.label=obj.name;
          sobj2.value=obj.no;
          sData.push(sobj2)

        }else if(db!=obj.fk_sfdbsrc){
          db=obj.fk_sfdbsrc;
          sobj.label=obj.dbname;
          sobj.value=obj.fk_sfdbsrc;
          sobj.disabled=true;
          sData.push(sobj)

          sobj2.label=obj.name;
          sobj2.value=obj.no;
          sData.push(sobj2)
        }else{
          sobj2.label=obj.name;
          sobj2.value=obj.no;
          sData.push(sobj2)
        }
      }
      selectSourceData.value=sData;

    }

  } catch (error) {
    console.error(error);
  }
}

// 发送请求
const sendHandle = async () => {
  if (!RadioSelectvalue.value) {
    window.$message.warning('请先选择一个数据源！')
    return;
  }
  loading.value = true
  targetData.value.option.select=RadioSelectvalue.value+"(==)"+paras.value;
  targetData.value.request.requestInterval=requestInterval.value;
  try {
    const res = await dataSrcApi({
      token:token,searchID:RadioSelectvalue.value,paras:paras.value
    })
    loading.value = false
    debugger
    if (res && res.data) {
      console.info(res.data)
      if(res.code!=200){
        let rdata=JSON.stringify(res.data);
        window.$message.error(rdata)
        showMatching.value = true
        return;
      }else{
        if (!res?.data && !targetData.value.filter) {
          window['$message'].warning('您的数据不符合默认格式，请配置过滤器！')
          showMatching.value = true
          return
        }
        targetData.value.option.dataset = newFunctionHandle(res?.data, res, targetData.value.filter)
        showMatching.value = true
        return
      }
    }
  } catch (error) {
    console.error(error);
    loading.value = false
    window['$message'].warning('数据异常，请检查参数！')
  }
}
watch(
    () => targetData.value?.option?.dataset,
    (
        newData?: {
          source: any
          dimensions: any
        } | null
    ) => {
      onload();
    },
    {
      immediate: true
    }
)
</script>

