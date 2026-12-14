// Optional self-hosting. Run with Node 18+ before publishing.
import {mkdir,readFile,writeFile} from 'node:fs/promises'
const local=name=>new URL(name,import.meta.url)
const map=JSON.parse(await readFile(local('packs.json'),'utf8'))
const saved=new Set(map.recordings||[])
await mkdir(local('recordings/'),{recursive:true})
for(const [author,ids] of [[5820033,[401552,401556,401555,401551]],[4168822,[273334]],[6823432,[754777]],[2396512,[651534]]]){
 for(const id of ids){
  try{
   const path=Math.floor(id/1000)+'/'+id+'_'+author+'-hq.mp3'
   const response=await fetch('https://cdn.freesound.org/previews/'+path,{signal:AbortSignal.timeout(30000)})
   if(!response.ok)throw Error('HTTP '+response.status)
   const bytes=Buffer.from(await response.arrayBuffer())
   if(bytes.length<2000||!(bytes.toString('ascii',0,3)==='ID3'||(bytes[0]===255&&(bytes[1]&224)===224)))throw Error('Invalid MP3')
   await writeFile(local('recordings/'+id+'.mp3'),bytes)
   saved.add(id)
   console.log('Saved',id,bytes.length)
  }catch(e){console.error(id,e.message);process.exitCode=1}
 }
}
if(saved.size)await writeFile(local('packs.json'),JSON.stringify({...map,recordings:[...saved]},null,2))
