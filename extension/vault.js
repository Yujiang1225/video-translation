// Only extension pages and its worker can open this database.
const vault = (() => {
  const db=new Promise((resolve,reject)=>{
    const req=indexedDB.open('tingye-settings',1)
    req.onupgradeneeded=()=>req.result.createObjectStore('secrets')
    req.onsuccess=()=>resolve(req.result)
    req.onerror=()=>reject(req.error)
  })
  async function access(op,value){
    const connection=await db
    return new Promise((resolve,reject)=>{
      const tx=connection.transaction('secrets',op==='get'?'readonly':'readwrite')
      const table=tx.objectStore('secrets')
      const r=op==='put'?table.put(value,'deepseek'):table[op]('deepseek')
      tx.oncomplete=()=>resolve(r.result)
      tx.onabort=()=>reject(tx.error)
    })
  }
  return {
    async save(value){
      if(!/^sk-[\w-]{12,}$/.test(value))throw Error('请核对密钥格式。')
      const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt'])
      const iv=crypto.getRandomValues(new Uint8Array(12))
      const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(value))
      await access('put',{key,iv,data})
      await chrome.storage.local.set({studyReady:true})
    },
    async read(){
      const row=await access('get')
      if(!row)return ''
      const result=await crypto.subtle.decrypt({name:'AES-GCM',iv:row.iv},row.key,row.data)
      return new TextDecoder().decode(result)
    },
    async clear(){
      await access('delete')
      await chrome.storage.local.remove('studyReady')
    }
  }
})()
