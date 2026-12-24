import { ref } from 'vue'
import axios from "axios";

export default function () {
  const serverTime = ref(formatLocalTime())

  async function getServerTime() {
    try {
      const response = await axios.get(
        `http://localhost:3000`,
      );
      // console.log(response.data)
      serverTime.value = response.data;   
    } catch (error) {
      console.log(error);
    }
  }

  function formatLocalTime() {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')

  return `${year}-${month}-${day} ${hours}:${minutes}`
}

  setInterval(() => {
    serverTime.value = formatLocalTime()
  }, 60000)

  return {
    serverTime
  }
}


