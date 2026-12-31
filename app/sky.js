const tau=Math.PI*2, rand=Math.random
const gold=['#ffac4a','#ffe197','#fff7d5'], blue=['#608eff','#9bcfff','#f0fbff']
export function sky(canvas){
 const ctx=canvas.getContext('2d')
 let w,h,stars,blooms=[],frame,last=performance.now(),time=0
 let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
 function flower(x,y,r,colors,start,repeat=false){
   const rays=Array.from({length:175},(_,i)=>{
     const a=tau*(i+rand()*.8)/175, v=(.27+.73*Math.sqrt(rand()))*r
     return {dx:v*Math.cos(a),dy:v*Math.sin(a),color:colors[i%3],seed:rand()}
   })
   return {x,y,r,rays,start,repeat}
 }
 function resize(){
   w=innerWidth; h=innerHeight
   const d=Math.min(devicePixelRatio,2)
   canvas.width=w*d;canvas.height=h*d;ctx.scale(d,d)
   stars=Array.from({length:Math.floor(w*h/1350)},()=>[rand()*w,rand()*h,rand()**5,rand()*tau])
   const m=w<700, size=Math.min(w,h*1.65)
   blooms=[[.13,.24,.18,gold,1.1],[.87,.19,.15,blue,1.65],[.95,.55,.115,gold,.7],[.06,.68,.135,blue,2],[.76,.82,.09,gold,3.3],[.26,.08,.07,blue,3.8]].map(([x,y,r,c,t])=>flower(x*w,y*h,size*r*(m?1.45:1),c,time-t,true))
   draw()
 }
 function draw(){
   ctx.clearRect(0,0,w,h)
   ctx.globalCompositeOperation='lighter'
   for(const [x,y,s,p] of stars){
     const size=.45+s*1.35
     ctx.fillStyle=p>2?'#ffcf86':'#92bbff'
     ctx.globalAlpha=.46+.32*Math.sin(p+time*(1+s))
     ctx.beginPath();ctx.arc(x,y,size,0,tau);ctx.fill()
     if(s>.74){
       ctx.globalAlpha*=.16
       ctx.beginPath();ctx.arc(x,y,size*3,0,tau);ctx.fill()
     }
   }
   blooms=blooms.filter(b=>b.repeat||time-b.start<3.6)
   for(const {x,y,r,rays,start,repeat} of blooms){
     const t=(time-start)%(repeat?4.3:6)
     if(t<0||t>3.5)continue
     const reach=1-Math.exp(-2.1*t),fade=Math.min(1,(3.5-t)/2)
     const glow=ctx.createRadialGradient(x,y,0,x,y,r)
     glow.addColorStop(0,rays[0].color);glow.addColorStop(1,'transparent')
     ctx.globalAlpha=.17*fade;ctx.fillStyle=glow;ctx.fillRect(x-r,y-r,r*2,r*2)
     for(const {dx,dy,color,seed} of rays){
       const a=x+dx*reach,b=y+dy*reach+r*t*t*(.032+.015*seed)
       const trail=Math.min(reach,(.05+seed*.38)*Math.exp(-.78*t))
       ctx.strokeStyle=ctx.fillStyle=color
       ctx.globalAlpha=fade*(.35+.6*seed)
       ctx.lineWidth=.55+seed*.65
       ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(a-dx*trail,b-dy*trail-t*r*.012);ctx.stroke()
       ctx.globalAlpha=fade*(.64+.35*Math.sin(seed*200+t*12))
       for(let j=0;j<5;j++){
         const k=j*(.019+seed*.047),s=(1-j*.15)*(1.1+seed)
         ctx.fillRect(a-dx*k,b-dy*k-r*t*k*.19,s,s)
       }
     }
   }
   ctx.globalAlpha=1
 }
 function tick(now){
   time+=Math.min(.05,(now-last)/1000); last=now;draw()
   frame=requestAnimationFrame(tick)
 }
 function toggle(){
   paused=!paused
   if(paused)cancelAnimationFrame(frame)
   else {last=performance.now();frame=requestAnimationFrame(tick)}
   return paused
 }
 function burst(x,y,delay=0){
   if(paused)return
   if(blooms.length>=22)blooms.splice(6,1)
   blooms.push(flower(x,y,Math.min(w*.28,h*.24),[blue,gold,['#ff7088','#ffb488','#fff6da']][Math.floor(rand()*3)],time+delay))
 }
 function celebrate(){
   if(paused)toggle()
   for(let i=0;i<10;i++)burst(w*(i%2?.73+.24*rand():.27*rand()),h*(.06+.82*rand()),.16*i)
 }
 resize();window.addEventListener('resize',resize)
 if(!paused)frame=requestAnimationFrame(tick)
 return {paused,toggle,burst,celebrate,destroy(){cancelAnimationFrame(frame);window.removeEventListener('resize',resize)}}
}
