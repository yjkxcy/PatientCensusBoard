import { onMounted, reactive, ref, computed, onUnmounted } from "vue"
import floor2data from "@/assets/floordata.json"


export default function () {
    let timer:any = null




    function setdata() {
        return floor2data["2"]
    }

    const floordata = floor2data["2"]



    const startTimer = () => {
        setdata()
        timer = setInterval(setdata, 3600000)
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




    function getFloorData() {
        return floordata
    }

    return { floordata }
}