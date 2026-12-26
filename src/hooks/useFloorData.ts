import { onMounted, reactive, toValue, computed, onUnmounted, shallowRef, type MaybeRefOrGetter } from "vue"
import floor2data from "@/assets/floordata.json"



export default function useFloorData(fnum: MaybeRefOrGetter<string>) {
    let timer:any = null
    const INTERVAL_MS = 60_000   // 1 分钟

    const raw = shallowRef<Record<string, any>>(floor2data)
    const floorKey = computed(() => toValue(fnum) || '2')
    const floordata = computed(() => raw.value[floorKey.value] ?? {})
    const length = computed(() => Object.keys(floordata.value).length)

    function getFloorData() {
        console.log("数据更新了")
        raw.value = { ...raw.value }   // 静态 JSON 仅触发刷新；接接口时改为 await fetch 后赋值
        
    }


    const startTimer = () => {
        getFloorData()
        timer = setInterval(getFloorData, INTERVAL_MS)
        
    }

    onMounted(() => {
        startTimer()
    });

    onUnmounted(() => {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    })

    return { floordata, length }
}