'use client'
import {useEffect,useRef,useState} from 'react'
import {sky} from './sky'

function Star({className=''}) {
 return <svg aria-hidden="true" className={'star '+className} viewBox="0 0 40 60"><path fill="currentColor" d="M20 0Q21 28 40 30Q21 32 20 60Q19 32 0 30Q19 28 20 0"/></svg>
}
export default function Home(){
 const canvas=useRef(),show=useRef()
 const [name,setName]=useState('')
 const [draft,setDraft]=useState('')
 const field=useRef(), wish=useRef()
 function openWish(event){
   event.preventDefault()
   const visitor=draft.trim().replace(/\s+/g,' ')
   if(!visitor) return field.current.focus()
   setName(visitor)
   if(!paused)show.current?.celebrate()
 }
 useEffect(()=>{
   if(name) wish.current?.focus({preventScroll:true})
   else if(draft)field.current?.focus()
 },[name])
 const [paused,pause]=useState(false)
 useEffect(()=>{
   const scene=sky(canvas.current)
   show.current=scene
   pause(scene.paused)
   return scene.destroy
 },[])
 return <main onClick={e=>{if(!e.target.closest('button,form'))show.current?.burst(e.clientX,e.clientY)}}>
   <canvas ref={canvas} aria-hidden="true"/>
   <button className="motion" aria-label={paused?'Play fireworks':'Pause fireworks'} onClick={()=>pause(show.current.toggle())}>
    <svg viewBox="0 0 24 24" width="18" fill="currentColor"><path d={paused?'M7 4L20 12L7 20Z':'M6 5h4v14H6zM14 5h4v14h-4z'}/></svg>
   </button>
   <article key={name} className={name?"opened":"intro"}>
    <div className="portrait"><img src="/me.webp" alt="Soumyodeep Dolui"/><Star/><Star/></div>
    {!name ? <>
     <h1>A New Year’s Wish</h1>
     <div className="divider"><Star/></div>
     <form onSubmit={openWish}>
       <label htmlFor="visitor">What’s your name?</label>
       <input ref={field} id="visitor" required maxLength={60} autoComplete="given-name" placeholder="Your name" dir="auto" value={draft} onChange={e=>setDraft(e.target.value)}/>
       <button className="celebrate" disabled={!draft.trim()}>Reveal my wish <span aria-hidden="true">✦</span></button>
     </form>
     <div className="signature">Soumyodeep Dolui</div>
    </> : <>
    <h1>Happy New Year
     <span className="year"><Star/><span>2027</span><Star/></span>
    </h1>
    <div className="divider"><Star/></div>
    <p ref={wish} tabIndex={-1}><strong>Dear <bdi>{name}</bdi>,</strong> may 2027 bring you good health, more time with the people you love, and plenty of reasons to celebrate.</p>
    <div className="signature">Soumyodeep Dolui</div>
    <button className="celebrate" onClick={()=>{show.current.celebrate();pause(false)}}>
      <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 21 4-13 9 9zM6 12l6 6m0-9c4-4-2-4 2-7m2 10c4-4 4 2 6-2M16 8l3-3M7 3l1 1m12 12h1"/><circle cx="21" cy="3" r=".6"/></svg>
      Celebrate
    </button>
    <button className="change" onClick={()=>setName('')}>Change name</button>
    </>}
   </article>
 </main>
}
