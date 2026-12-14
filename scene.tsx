import React from 'react'
// Original layered alpine landscape. Reuse the same illustration across all previews.
export default function Scene(){
 let seed=79
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 return <svg style={{position:'absolute',width:0,height:0}} aria-hidden="true">
 <defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stopColor="#382878"/><stop offset=".23" stopColor="#ad5494"/><stop offset=".44" stopColor="#ff835b"/><stop offset=".58" stopColor="#ffd679"/><stop offset="1" stopColor="#522464"/></linearGradient>
 <radialGradient id="glow"><stop stopColor="#ffdf72"/><stop offset="1" stopColor="#ff7a42" stopOpacity="0"/></radialGradient>
 <path id="pine" d="M0 0L-4 17L-2 16L-7 28L-4 26L-10 38L-6 36L-12 48H12L6 36L10 38L4 26L7 28L2 16L4 17Z"/>
 <symbol id="valley" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
 <path fill="url(#sky)" d="M0 0H360V640H0Z"/>
 <circle cx="181" cy="271" r="175" fill="url(#glow)"/>
 {Array.from({length:50},(_,i)=><circle key={i} cx={rand()*360} cy={rand()*148} r={rand()*.95} fill="white" opacity=".6"/>)}
 {Array.from({length:26},(_,i)=><ellipse key={i} cx={rand()*420-30} cy={105+rand()*154} rx={10+rand()*85} ry={rand()*4} fill="#ffb388" opacity=".29"/>)}
 <circle cx="181" cy="269" r="57" fill="#fff3ac"/>
 {[0,1,2].map((i)=><path key={i} transform={'translate('+[115,140,130][i]+' '+[180,162,192][i]+') scale(.67)'} d="M-12 0Q-5 -2 0 5Q5 -2 12 0Q4 1 0 9Z" fill="#462051"/>)}
 {['#d05a61','#a34163','#71305c','#421f50','#251839','#101225'].map((color,j)=>{
 const y=(x:number)=>332+j*27-Math.abs(x-172)*(.55+j*.018)+25*Math.sin(x/46+j*2)+11*Math.cos(x/17+j)
 const points=Array.from({length:93},(_,i)=>[i*4,y(i*4)+rand()*8])
 return <g key={j} fill={color}><polygon points={'0,640 '+points.join(' ')+' 370,640'}/>
 {j>1&&points.map(([x,h],i)=><use key={i} href="#pine" transform={'translate('+x+' '+(h+13)+') scale('+((.15+rand()*.05*j)*(1+Math.abs(x-180)/105))+') translate(0 -48)'}/>)}</g>})}
 <path d="M180 411Q268 415 185 434T184 477Q385 522 0 610V640H316Q421 514 201 467Q127 451 199 436T180 411" fill="#543051"/>
 <path d="M180 411Q268 415 185 434T184 477Q385 522 0 610" fill="none" stroke="#ff9767" strokeWidth="3"/>
 <path d="M192 472Q393 525 115 640" fill="none" strokeDasharray="15 18" stroke="#ffd296" strokeWidth="4"/>
 {[0,1].map(i=><g key={i} fill="#0b0d1d" transform={i?'translate(360) scale(-1 1)':''}><use href="#pine" transform="translate(22 247) scale(6)"/><use href="#pine" transform="translate(68 346) scale(3.2)"/></g>)}
 </symbol></defs></svg>
}
