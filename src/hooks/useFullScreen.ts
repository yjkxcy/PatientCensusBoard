// src/composables/useFullscreen.js
import { ref, onMounted, onUnmounted } from 'vue'
import screenfull from 'screenfull'

export function useFullscreen() {
  const isFullscreen = ref(false)
  const isEnabled = ref(false)

  // 状态更新函数
  const updateFullscreenStatus = () => {
    if (screenfull.isEnabled) {
      isFullscreen.value = screenfull.isFullscreen
    }
  }

  // 切换全屏
  const toggleFullscreen = () => {
    if (!screenfull.isEnabled) {
      alert('您的浏览器不支持全屏模式')
      return
    }
    screenfull.toggle()
  }

  // 进入全屏
  const enterFullscreen = () => {
    if (!screenfull.isEnabled) {
      alert('您的浏览器不支持全屏模式')
      return
    }
    screenfull.request()
  }

  // 退出全屏
  const exitFullscreen = () => {
    if (!screenfull.isEnabled) {
      return
    }
    screenfull.exit()
  }

  // 生命周期钩子
  onMounted(() => {
    if (screenfull.isEnabled) {
      isEnabled.value = true
      screenfull.on('change', updateFullscreenStatus)
      // 初始化状态
      isFullscreen.value = screenfull.isFullscreen
    }
  })

  onUnmounted(() => {
    if (screenfull.isEnabled) {
      screenfull.off('change', updateFullscreenStatus)
    }
  })

  return {
    isFullscreen,
    isEnabled,
    toggleFullscreen,
    enterFullscreen,
    exitFullscreen
  }
}