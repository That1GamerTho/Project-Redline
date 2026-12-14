import {readFile,writeFile,mkdir} from 'node:fs/promises'
const here=p=>new URL(p,import.meta.url)
const map=JSON.parse(await readFile(here('packs.json'),'utf8'))
if(map.shared)throw Error('A shared bank is already configured.')
const samples=await Promise.all([900,1800,3000,4400,6000,7600].map(async(rpm,i)=>{
 const name=i?'loop_'+i+'_0.wav':'loop_0.wav'
 const response=await fetch('https://raw.githubusercontent.com/yashimosh/border-run/main/public/sfx/engine/'+name)
 const data=Buffer.from(await response.arrayBuffer())
 if(!response.ok||data.toString('ascii',0,4)!=='RIFF'||data.toString('ascii',8,12)!=='WAVE')throw Error(name+' unavailable')
 return [rpm,data]
}))
await mkdir(here('engines/shared/'),{recursive:true})
for(const [rpm,data] of samples)await writeFile(here('engines/shared/'+rpm+'.wav'),data)
await writeFile(here('packs.json'),JSON.stringify({...map,shared:'wav'},null,2))
console.log('Saved six shared loops.')
