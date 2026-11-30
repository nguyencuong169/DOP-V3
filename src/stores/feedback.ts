import { defineStore } from 'pinia'
import { ref } from 'vue'
export const useFeedbackStore=defineStore('feedback',()=>{
 const message=ref('')
 let timer:ReturnType<typeof setTimeout>|undefined
 function show(value:string,duration=2200){message.value=value;if(timer)clearTimeout(timer);timer=setTimeout(()=>message.value='',duration)}
 function clear(){message.value='';if(timer)clearTimeout(timer)}
 return {message,show,clear}
})
