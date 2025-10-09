import { ref, reactive } from 'vue'
import { goDialog, httpErrorHandle,getLocalStorage } from '@/utils'
import { DialogEnum } from '@/enums/pluginEnum'
import { projectListApi, deleteProjectApi, changeProjectReleaseApi,setTemplateHandleApi } from '@/api/path'
import { Chartype, ChartList } from '../../../index.d'
import { ResultEnum } from '@/enums/httpEnum'
import { StorageEnum } from '@/enums/storageEnum'
import { useSystemStore } from '@/store/modules/systemStore/systemStore'
import { SystemStoreUserInfoEnum, SystemStoreEnum } from '@/store/modules/systemStore/systemStore.d'



// 数据初始化
export const useDataListInit = () => {

  const systemStore = useSystemStore()
  const loading = ref(true)

  const paginat = reactive({
    // 当前页数
    page: 1,
    // 每页值
    limit: 12,
    // 总数
    count: 10
  })
  const list = ref<ChartList>([])

  // 数据请求
  const fetchList = async () => {
    loading.value = true
    let token = ''
    // 获取 token
    const info = getLocalStorage(StorageEnum.GO_SYSTEM_STORE)
    if (info) {
      const userInfo = info[SystemStoreEnum.USER_INFO]
      token =  userInfo[SystemStoreUserInfoEnum.USER_TOKEN] 
    }
    const res = await projectListApi({
      page: paginat.page,
      limit: paginat.limit,
      token:token
    })
    if (res && res.data) {
      const { count } = res as any // 这里的count与data平级，不在Response结构中
      paginat.count = count
      //JSON.parse(res.data).map
      // @ts-ignore
      list.value = JSON.parse(res.data).map(e => {
        const { id, projectName, state, createTime, indexImage, createUserId } = e
        return {
          id: id,
          title: projectName,
          createId: createUserId,
          time: createTime,
          image: systemStore.getFetchInfo.OSSUrl+'/'+indexImage,
          release: state !== -1
        }
      })
      setTimeout(() => {
        loading.value = false
      }, 500)
      return
    }
    httpErrorHandle()
  }

  // 修改页数
  const changePage = (_page: number) => {
    paginat.page = _page
    fetchList()
  }

  // 修改大小
  const changeSize = (_size: number) => {
    paginat.limit = _size
    fetchList()
  }

  // 删除处理
  const deleteHandle = (cardData: Chartype) => {
    goDialog({
      type: DialogEnum.DELETE,
      promise: true,
      onPositiveCallback: () =>
        new Promise(res => {
          res(
            deleteProjectApi({
              ids: cardData.id
            })
          )
        }),
      promiseResCallback: (res: any) => {
        if (res.code === ResultEnum.SUCCESS) {
          window['$message'].success(window['$t']('global.r_delete_success'))
          fetchList()
          return
        }
        httpErrorHandle()
      }
    })
  }

  // 发布处理
  const releaseHandle = async (cardData: Chartype, index: number) => {
    const { id, release } = cardData
    const res = await changeProjectReleaseApi({
      id: id,
      // [-1未发布, 1发布]
      state: !release ? 1 : -1
    })
    if (res && res.code === ResultEnum.SUCCESS) {
      list.value = []
      fetchList()
      // 发布 -> 未发布
      if (release) {
        window['$message'].success(window['$t']('global.r_unpublish_success'))
        return
      }
      // 未发布 -> 发布
      window['$message'].success(window['$t']('global.r_publish_success'))
      return
    }
    httpErrorHandle()
  }
    // 设置模板
  const setTemplateHandle = async (cardData: Chartype, index: number) => {
      const { id, isTemplate } = cardData
      const res = await setTemplateHandleApi({
        id: id,
        // [-1未发布, 1发布]
        isTemplate: !isTemplate ? 1 : -1
      })
      if (res && res.code === ResultEnum.SUCCESS) {
        list.value = []
        fetchList()
        // 发布 -> 未发布
        if (isTemplate) {
          window['$message'].success(window['$t']('global.r_untemplet_success'))
          return
        }
        // 未发布 -> 发布
        window['$message'].success(window['$t']('global.r_templet_success'))
        return
      }
      httpErrorHandle()
    }

  // 立即请求
  fetchList()

  return {
    loading,
    paginat,
    list,
    fetchList,
    releaseHandle,
    setTemplateHandle,
    changeSize,
    changePage,
    deleteHandle
  }
}
