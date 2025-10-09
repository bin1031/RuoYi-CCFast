<template>
  <div class="go-project">
    <n-layout has-sider position="absolute">
      <n-space vertical>
        <project-layout-sider></project-layout-sider>
      </n-space>
      <n-layout>
        <layout-header-pro></layout-header-pro>
        <n-layout
          id="go-project-content-top"
          class="content-top"
          position="absolute"
          :native-scrollbar="false"
        >
          <n-layout-content>
            <layout-transition-main>
              <router-view></router-view>
            </layout-transition-main>
          </n-layout-content>
        </n-layout>
      </n-layout>
    </n-layout>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { ProjectLayoutSider } from './layout/components/ProjectLayoutSider'
import { LayoutHeaderPro } from '@/layout/components/LayoutHeaderPro'
import { LayoutTransitionMain } from '@/layout/components/LayoutTransitionMain/index'
import { useSystemStore } from '@/store/modules/systemStore/systemStore'
import { SystemStoreUserInfoEnum, SystemStoreEnum } from '@/store/modules/systemStore/systemStore.d'
import { goDialog,loginCheck } from '@/utils'
import { loginByTokenApi } from '@/api/path'


const systemStore = useSystemStore()

const saveUser = () => {
  // @ts-ignore
  // const token = window.route.params.token;
  // if (!loginCheck(token)) {
       loginToken()
    // }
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
  saveUser()
})

// 提示
// goDialog({
//   message: '不要在官方后端上发布任何私密数据，任何人都看得到并进行删除！！！！',
//   isMaskClosable: true,
//   closeNegativeText: true,
//   transformOrigin: 'center',
//   onPositiveCallback: () => {}
// })
</script>

<style lang="scss" scoped>
@include go(project) {
  .content-top {
    top: $--header-height;
    margin-top: 1px;
  }
}
</style>
