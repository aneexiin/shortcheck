import React,{useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Input,BlobSource,ALL_FORMATS} from 'mediabunny'
import {ScanLine,Upload,LockKeyhole,Play,Pause,Volume2,VolumeX,Heart,MessageCircle,Send,Bookmark,Music2,ThumbsUp,ThumbsDown,Share2,Plus,ChevronLeft,Search,Ellipsis,Grid2X2,Layers,Maximize,RotateCcw} from 'lucide-react'
import Scene from './scene'
import './style.css'

const platforms=['TikTok','Reels','Shorts']
const clock=(s:number)=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
function App(){
 const [en,lang]=useState(!navigator.language.startsWith('ru'))
 const t=(ru:string,eng:string)=>en?eng:ru
 const [file,select]=useState<File|null>(null),[error,fail]=useState(false)
 const [time,seek]=useState(0),[duration,length]=useState(12),[playing,play]=useState(false),[mute,silence]=useState(true)
 const [size,dimensions]=useState([0,0]),[fps,rate]=useState(0)
 const [safe,zones]=useState(false),[ui,controls]=useState(true),[cover,grid]=useState(false),[tall,screen]=useState(false)
 const [caption,edit]=useState(''),[drag,highlight]=useState(false)
 const input=useRef<HTMLInputElement>(null),video=useRef<HTMLVideoElement>(null)
 const views=useRef<(HTMLCanvasElement|null)[]>([])
 const ratio=tall?9/19.5:9/16
 function draw(){
  const v=video.current!
  if(v.readyState<2||!v.videoWidth)return
  for(const canvas of views.current){
   if(!canvas)continue
   const scale=Math.max(canvas.width/v.videoWidth,canvas.height/v.videoHeight)
   const w=v.videoWidth*scale,h=v.videoHeight*scale
   canvas.getContext('2d')!.drawImage(v,(canvas.width-w)/2,(canvas.height-h)/2,w,h)
  }
 }
 useEffect(()=>{draw()},[tall,cover])
 useEffect(()=>{
  if(!file)return
  const v=video.current!,src=URL.createObjectURL(file)
  v.src=src
  const media=new Input({formats:ALL_FORMATS,source:new BlobSource(file)})
  let active=true
  ;(async()=>{
   const track=await media.getPrimaryVideoTrack()
   const stat=await track?.computePacketStats(180)
   if(active&&stat&&Number.isFinite(stat.averagePacketRate))rate(stat.averagePacketRate)
  })().catch(()=>{}).finally(()=>media.dispose())
  return ()=>{active=false;v.pause();v.removeAttribute('src');v.load();URL.revokeObjectURL(src)}
 },[file])
 useEffect(()=>{
  if(!playing)return
  const v=video.current!
  let id=0,last=performance.now(),at=time,active=true
  if(file)v.play().catch(()=>{if(active){fail(true);play(false)}})
  function tick(now:number){
   if(file){draw();at=v.currentTime}else at=(at+(now-last)/1000)%12
   last=now;seek(at);id=requestAnimationFrame(tick)
  }
  id=requestAnimationFrame(tick)
  return ()=>{active=false;cancelAnimationFrame(id);v.pause()}
 },[playing,file])
 function load(f:File|null){
  play(false);seek(0);rate(0);dimensions([0,0]);length(f?0:12);fail(false);select(f)
 }
 const ready=!!duration&&!error
 const stats=file?[size[0]?size.join(' × '):'…',fps?'≈ '+Number(fps.toFixed(2))+' FPS':'—',(file.size/1e6).toFixed(2)+' MB',duration?(file.size*8/duration/1e6).toFixed(2)+' Mbps':'—']:[]
 return <>
 <Scene/>
 <div className="shell" onDragOver={e=>{e.preventDefault();highlight(true)}} onDragLeave={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))highlight(false)}} onDrop={e=>{e.preventDefault();highlight(false);if(e.dataTransfer.files[0])load(e.dataTransfer.files[0])}}>
 {drag&&<div className="drop">{t('Отпусти видео здесь','Drop video here')}</div>}
 <header><b><ScanLine/>ShortCheck</b><span className="privacy"><LockKeyhole size={15}/>{t('Файлы остаются на устройстве','Files stay on your device')}</span>
 <button onClick={()=>lang(!en)}>{en?'RU':'EN'}</button>
 <button className="primary" onClick={()=>input.current?.click()}><Upload size={17}/>{t('Выбрать видео','Open video')}</button>
 <input hidden type="file" accept="video/*" ref={input} onChange={e=>{if(e.target.files?.[0])load(e.target.files[0]);e.target.value=''}}/>
 </header>
 <main>
 <div className="heading"><h1>{t('Предпросмотр','Preview studio')}</h1>
 <div className="tabs">{[t('Лента','Feed'),t('Обложки','Covers')].map((s,i)=><button key={i} aria-pressed={cover===!!i} onClick={()=>{grid(!!i);play(false)}}>{i?<Grid2X2/>:<Layers/>}{s}</button>)}</div></div>
 <div className="tools">
 <button disabled={cover} aria-pressed={ui&&!cover} onClick={()=>controls(!ui)}><i/>{t('Интерфейс','Platform UI')}</button>
 <button disabled={cover} aria-pressed={safe&&!cover} onClick={()=>zones(!safe)}><i/>{t('Безопасные зоны','Safe zones')}</button>
 <button disabled={cover} onClick={()=>screen(!tall)}><Maximize/>{tall?'9:19.5':'9:16'}</button>
 <input aria-label={t('Подпись','Caption')} placeholder={t('Подпись к ролику…','Video caption…')} value={caption} maxLength={100} onChange={e=>edit(e.target.value)}/>
 </div>
 <video hidden ref={video} playsInline muted={mute} onLoadedMetadata={e=>{
 const v=e.currentTarget
 if(!v.videoWidth||!Number.isFinite(v.duration)||v.duration<=0){fail(true);return}
 dimensions([v.videoWidth,v.videoHeight]);length(v.duration)
 }} onError={e=>{if(e.currentTarget.hasAttribute('src')){fail(true);play(false)}}} onLoadedData={draw} onSeeked={draw} onEnded={()=>{play(false);seek(duration);draw()}}/>
 {error?<p role="alert">{t('Браузер не открыл видео. Попробуй MP4 с кодеком H.264.','Cannot open video. Try an H.264 MP4.')}</p>:
 <section>{platforms.map((name,i)=>{
 const actions=i===2?[ThumbsUp,ThumbsDown,MessageCircle,Share2]:[Heart,MessageCircle,i?Send:Bookmark,i?Ellipsis:Share2]
 const r=cover?(i===2?9/16:3/4):ratio
 return <article key={name}>
 <h2><strong>{['♪','◎','▶'][i]}</strong>{name}{cover&&<small>{i===2?'9:16':'3:4'}</small>}</h2>
 <div className="phone" style={{aspectRatio:r}}>
 {file?<canvas width="540" height={Math.round(540/r)} ref={c=>{views.current[i]=c}}/>:
 <svg className="art" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" style={{transform:'scale('+(1+.035*(1-Math.cos(time*Math.PI/6)))+')'}}><use href="#valley"/></svg>}
 {!cover&&ui&&<div className="overlay">
 <div className="top">{i?<ChevronLeft/>:<Plus/>}{[t('Для вас','For You'),'Reels','Shorts'][i]}<Search/></div>
 <aside>{!i&&<div className="avatar">S</div>}{actions.map((Icon,j)=><div key={j}><Icon fill={i||j>2?'none':'white'}/>{i===1&&j===3?'':i===2&&j===1?'': ['12.8K','246','814','65'][j]}</div>)}</aside>
 <footer>{i!==0&&<div className="avatar">S</div>} @shortcheck<p>{caption||t('Идеальный момент ✨','Perfect timing ✨')}</p><Music2/> {t('Оригинальный звук','Original audio')}</footer>
 </div>}
 {!cover&&safe&&<div className="safe" style={{top:[13,12,14][i]+'%',bottom:[26,24,28][i]+'%'}}>SAFE</div>}
 </div></article>})}</section>}
 <div className="player">
 <button disabled={!ready} aria-label={playing?'Pause':'Play'} onClick={()=>play(!playing)}>{playing?<Pause/>:<Play fill="currentColor"/>}</button>
 <span>{clock(time)} / {clock(duration)}</span>
 <input aria-label="Timeline" type="range" min="0" max={duration} step=".01" disabled={!ready} value={time} onChange={e=>{const x=+e.target.value;play(false);seek(x);if(file)video.current!.currentTime=x}}/>
 {file&&<button aria-label="Mute" aria-pressed={mute} onClick={()=>silence(!mute)}>{mute?<VolumeX/>:<Volume2/>}</button>}
 </div>
 <div className="details">{file?<><b title={file.name}>{file.name}</b>{stats.map((s,i)=><span key={i}>{s}</span>)}<button onClick={()=>load(null)}><RotateCcw/> {t('Демо','Demo')}</button></>:<><em>DEMO</em>{t('Перетащи своё видео сюда или выбери файл','Drop a video here or choose a file')}</>}</div>
 <p className="note">{cover?t('Пример центральной обрезки текущего кадра.','Approximate center crops of the current frame.'):t('Макеты примерные. Зоны зависят от устройства и длины подписи. Видео заполняет экран с обрезкой по центру.','Approximate layouts. Safe zones vary by device and caption length. Video is center-cropped to fill.')}</p>
 </main></div></>
}
createRoot(document.getElementById('root')!).render(<App/>)
