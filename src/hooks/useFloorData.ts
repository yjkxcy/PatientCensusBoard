import {
  shallowRef,
  computed,
  onMounted,
  onUnmounted,
  toValue,
  type MaybeRefOrGetter,
} from 'vue'
import axios from 'axios'
import type { FloorData, BedSlot } from '@/types'

const PAGE_SIZE = 20
const INTERVAL_MS = 60_000   // 1 分钟
const API_BASE = 'http://localhost:3000'      // Vite 代理到 http://localhost:3000

export default function useFloorData(fnum?: MaybeRefOrGetter<string>) {
  const floordata = shallowRef<FloorData>({})
  const length = computed(() => Object.keys(floordata.value).length)
  const error = shallowRef<Error | null>(null)

  let start = 0                                // 下一段起始下标
  let timer: ReturnType<typeof setInterval> | null = null
  let inFlight = false
  let controller: AbortController | null = null

  async function getFloorData() {
    if (inFlight) return                       // 防止请求重叠
    inFlight = true
    controller?.abort()
    controller = new AbortController()

    try {
      const floor = encodeURIComponent(fnum ? String(toValue(fnum)) : '2')
      // 拿全量数组后前端切片，不依赖 json-server 的 _start/_limit
      const { data: list } = await axios.get<BedSlot[]>(`${API_BASE}/${floor}`, {
        signal: controller.signal,
        headers: { 'Cache-Control': 'no-cache' },
      })

      if (!Array.isArray(list)) {
        throw new Error(`期望床位数组，实际收到 ${typeof list}: ${String(list).slice(0, 120)}`)
      }
      if (list.length === 0) {
        floordata.value = {}
        start = 0
        return
      }
      if (start >= list.length) start = 0      // 到末尾先回到第一条，避免整除时空页

      const page = list.slice(start, start + PAGE_SIZE)
      floordata.value = Object.fromEntries(page.map(b => [b.id, b]))
      start += PAGE_SIZE
      error.value = null
    } catch (e) {
      if (!axios.isCancel(e)) {
        error.value = e instanceof Error ? e : new Error(String(e))
        console.error('获取床位数据失败:', error.value)
      }
    } finally {
      inFlight = false
    }
  }

  onMounted(() => {
    getFloorData()
    timer = setInterval(getFloorData, INTERVAL_MS)
  })

  onUnmounted(() => {
    if (timer !== null) {
      clearInterval(timer)
      timer = null
    }
    controller?.abort()
  })

  return { floordata, length, error, reload: getFloorData }
}
