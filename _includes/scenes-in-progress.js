
for (const [id,src,alt] of [
 ['collegian-wired-video','lacc-journalism.png','A camera and microphone with the question “Are you familiar with LACC’s journalism program?”'],
 ['joshua-alexander','joshua-alexander.png','Joshua Alexander holding his artwork in Chinatown.'],
 ['leaving','leaving-2026.png','Jayce Cuenca holding a microphone and raising one finger.']
]) {
 const item = project(id)
 if (item) item.images = [{src,alt}]
}
const scenesInterview = {
 id:'scenes-in-progress', cat:'Video', title:'Juel Taylor and Tony Rettenmaier on Creative Inspiration',
 info:'Scenes in Progress · LACC VAMA Gallery · April 2025', author:'Jayce Cuenca', duration:'1:57',
 video:'scenes-in-progress', body:'',
 images:[{src:'scenes-in-progress.jpg',alt:'Tony Rettenmaier and Juel Taylor smiling during their interview at Los Angeles City College.'}],
 desc:'Juel Taylor was studying art when a classmate helped him discover filmmaking. For Tony Rettenmaier, inspiration can come from watching an artist paint a scene from The Wizard of Oz. In this interview with Jayce Cuenca, the two screenwriters and producers discuss how a chance meeting at a gallery can lead to a first storyboard or even a new career.'
}
posts.splice(Math.max(0,posts.findIndex(p=>p.cat==='Video')),0,scenesInterview)
let scenesMedia
async function loadScenes(button) {
 const player = $('scenesPlayer')
 const status = $('scenesStatus')
 button.disabled = true
 status.textContent = 'Loading interview…'
 try {
  if (!scenesMedia) scenesMedia = Promise.all(Array.from({length:7},async (_,i)=>{
   const response=await fetch('scenes-in-progress.part0'+i+'?v=gold')
   if(!response.ok) throw Error('Missing video part')
   return response.arrayBuffer()
  })).then(parts=>{
   const film=new Blob(parts,{type:'video/mp4'})
   if(film.size!==41848630) throw Error('Incomplete video')
   return URL.createObjectURL(film)
  })
  player.src=await scenesMedia
 } catch {
  scenesMedia=null
  status.textContent='The interview could not load. Please try again.'
  button.disabled=false
  return
 }
 if(!player.isConnected)return
 button.hidden=true
 player.controls=true
 status.textContent=''
 try{await player.play()}catch{status.textContent='Press play to start the interview.'}
}
function scenesPlayerMarkup(p){
 return `<figure class="artistFilm"><div style="position:relative">
 <video id="scenesPlayer" playsinline aria-label="Interview with Juel Taylor and Tony Rettenmaier" poster="scenes-in-progress.jpg" style="width:100%;height:auto;aspect-ratio:16/9;cursor:auto" onloadedmetadata="this.style.cssText=''"></video>
 <button id="scenesPlay" onclick="loadScenes(this)" style="position:absolute;bottom:6%;left:50%;transform:translateX(-50%);background:#111;color:white;border:1px solid white;padding:.75em 1.1em;border-radius:2em;white-space:nowrap">▶ Play interview · 1:57</button></div>
 <figcaption><div id="scenesStatus" role="status"></div><small>Scenes in Progress: A Visual Journey of Motion Picture Process</small><p>${esc(p.desc)}</p>
 <p>Taylor and Rettenmaier co-wrote <em>They Cloned Tyrone</em>, which Taylor directed. Both contributed to the screenplay for <em>Space Jam: A New Legacy</em>. Taylor also co-wrote <em>Creed II</em>.</p>
 <p>Filmed at Los Angeles City College’s VAMA Gallery in April 2025. The exhibition was presented by Art Directors Guild Local 800.</p></figcaption></figure>`
}
function projectContent(p){
 if(p.id==='scenes-in-progress')return scenesPlayerMarkup(p)