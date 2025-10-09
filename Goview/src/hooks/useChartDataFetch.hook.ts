import { ref, toRefs, toRaw, watch } from 'vue'
import type VChart from 'vue-echarts'
import { customizeHttp } from '@/api/http'
import { useChartDataPondFetch } from '@/hooks/'
import { CreateComponentType, ChartFrameEnum } from '@/packages/index.d'
import { useChartEditStore } from '@/store/modules/chartEditStore/chartEditStore'
import { RequestDataTypeEnum } from '@/enums/httpEnum'
import {isPreview, newFunctionHandle, intervalUnitHandle, getLocalStorage} from '@/utils'
import { setOption } from '@/packages/public/chart'
import {StorageEnum} from "@/enums/storageEnum";
import { SystemStoreUserInfoEnum, SystemStoreEnum } from '@/store/modules/systemStore/systemStore.d'
import {dataSrcApi} from "@/api/path";

// 获取类型
type ChartEditStoreType = typeof useChartEditStore

/**
 * setdata 数据监听与更改
 * @param targetComponent
 * @param useChartEditStore 若直接引会报错，只能动态传递
 * @param updateCallback 自定义更新函数
 */
export const useChartDataFetch = (
  targetComponent: CreateComponentType,
  useChartEditStore: ChartEditStoreType,
  updateCallback?: (...args: any) => any
) => {
  const vChartRef = ref<typeof VChart | null>(null)
  let fetchInterval: any = 0
  debugger
  // 数据池
  const { addGlobalDataInterface } = useChartDataPondFetch()

  // 组件类型
  const { chartFrame } = targetComponent.chartConfig

  // eCharts 组件配合 vChart 库更新方式
  const echartsUpdateHandle = (dataset: any) => {
    if (chartFrame === ChartFrameEnum.ECHARTS) {
      if (vChartRef.value) {
        setOption(vChartRef.value, { dataset: dataset })
      }
    }
  }
  //获取token
  let token = ''
  const info = getLocalStorage(StorageEnum.GO_SYSTEM_STORE)
  if (info) {
    const userInfo = info[SystemStoreEnum.USER_INFO]
    token =  userInfo[SystemStoreUserInfoEnum.USER_TOKEN]
  }
  const requestIntervalFn = () => {
    const chartEditStore = useChartEditStore()

    // 全局数据
    const {
      requestOriginUrl,
      requestIntervalUnit: globalUnit,
      requestInterval: globalRequestInterval
    } = toRefs(chartEditStore.getRequestGlobalConfig)

    // 目标组件
    const {
      requestDataType,
      requestUrl,
      requestIntervalUnit: targetUnit,
      requestInterval: targetInterval
    } = toRefs(targetComponent.request)
    //数据源选择的数据
    const {
      select,
    } = toRefs(targetComponent.option)


    // 非请求类型
    if (requestDataType.value !== RequestDataTypeEnum.AJAX && requestDataType.value !== RequestDataTypeEnum.DataSrc) return

    try {
      // 处理地址
      // @ts-ignore
      if (requestUrl?.value) {
        // requestOriginUrl 允许为空
        const completePath = requestOriginUrl && requestOriginUrl.value + requestUrl.value
        if (!completePath) return

        clearInterval(fetchInterval)

        const fetchFn = async () => {
          console.log("ddddddddddddddd")
          debugger
          let res;
          //数据源的处理
          if(requestDataType.value==RequestDataTypeEnum.DataSrc){
             res = await dataSrcApi({
              token:token,searchID:select.value.split("(==)")[0],paras:select.value.split("(==)")[1]
            })
          }else {
             res = await customizeHttp(toRaw(targetComponent.request), toRaw(chartEditStore.getRequestGlobalConfig))
          }
            if (res) {
              try {
                const filter = targetComponent.filter
                const { data } = res
                echartsUpdateHandle(newFunctionHandle(data, res, filter))
                // 更新回调函数
                if (updateCallback) {
                  updateCallback(newFunctionHandle(data, res, filter))
                }
              } catch (error) {
                console.error(error)
              }
            }
        }

        // 普通初始化与组件交互处理监听
        watch(
          () => targetComponent.request.requestParams,
          () => {
            fetchFn()
          },
          {
            immediate: true,
            deep: true
          }
        )
        debugger
        // 定时时间
        const time = targetInterval && targetInterval.value ? targetInterval.value : globalRequestInterval.value
        // 单位
        const unit = targetInterval && targetInterval.value ? targetUnit.value : globalUnit.value
        // 开启轮询
        if (time) {
          fetchInterval = setInterval(fetchFn, intervalUnitHandle(time, unit))
        } else {
          fetchFn()
        }
      }
      // eslint-disable-next-line no-empty
    } catch (error) {
      console.log(error)
    }
  }
  debugger
  if (isPreview()) {
    targetComponent.request.requestDataType === RequestDataTypeEnum.Pond
      ? addGlobalDataInterface(targetComponent, useChartEditStore, (newData: any) => {
          echartsUpdateHandle(newData)
          if (updateCallback) updateCallback(newData)
        })
      : requestIntervalFn()
  } else {
    requestIntervalFn()
  }
  return { vChartRef }
}
