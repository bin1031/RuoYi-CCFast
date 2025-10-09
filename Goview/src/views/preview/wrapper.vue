<template>
  <preview :key="key"></preview>
</template>

<script setup lang="ts">
import { getSessionStorageInfo } from './utils'
import type { ChartEditStorageType } from './index.d'
import { SavePageEnum } from '@/enums/editPageEnum'
import { setSessionStorage } from '@/utils'
import { StorageEnum } from '@/enums/storageEnum'
import { ref } from 'vue'
import { onMounted } from 'vue'
import Preview from './index.vue'

import { loginCheck } from '@/utils'
import { loginByTokenApi } from '@/api/path'
import { useSystemStore } from '@/store/modules/systemStore/systemStore'
import { SystemStoreUserInfoEnum, SystemStoreEnum } from '@/store/modules/systemStore/systemStore.d'

let key = ref(Date.now())

// 数据变更 -> 组件销毁重建
try {
  const listenerArr = [SavePageEnum.JSON, SavePageEnum.CHART_TO_PREVIEW]
  listenerArr.forEach((saveEvent: string) => {
    if (!window.opener || !window.opener.addEventListener) return
    window.opener.addEventListener(saveEvent, async (e: any) => {
      const localStorageInfo: ChartEditStorageType = (await getSessionStorageInfo()) as unknown as ChartEditStorageType
      setSessionStorage(StorageEnum.GO_CHART_STORAGE_LIST, [{ ...e.detail, id: localStorageInfo.id }])
      key.value = Date.now()
    })
  })
} catch (error) {
  console.log(error)
}


const systemStore = useSystemStore()
const saveUser = () => {
  if (!loginCheck()) {
       loginToken()
    }
}
const t = window['$t']
const loginToken=async ()=>{
  // @ts-ignore
  const token = window.route.params.token;
  if(token){
    const res = await loginByTokenApi({ token: token })
    if(res && res.data) {
      const { tokenValue, tokenName } = res.data.token
      const { nickname, username, id } = res.data.userinfo
      // 存储到 pinia 
      systemStore.setItem(SystemStoreEnum.USER_INFO, {
        [SystemStoreUserInfoEnum.USER_TOKEN]: tokenValue,
        [SystemStoreUserInfoEnum.TOKEN_NAME]: tokenName,
        [SystemStoreUserInfoEnum.USER_ID]: id,
        [SystemStoreUserInfoEnum.USER_NAME]: username,
        [SystemStoreUserInfoEnum.NICK_NAME]: nickname,
        t
      })
    }
    
  }

}
onMounted(() => {
  //saveUser()
})
</script>
