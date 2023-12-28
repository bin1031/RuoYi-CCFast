<template>
  <i-frame :src="url" />
</template>
<script>
import iFrame from "@/components/iFrame/index";
export default {
  name: "WFRencentStart",
  components: { iFrame },
  data() {
    return {
      url: `${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/WF/GenerList?EnName=GL_RecentStart`
    };
  },
};
</script>
