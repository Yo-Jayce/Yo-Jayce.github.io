
for (const [id,src,alt] of [
 ['collegian-wired-video','lacc-journalism.png','A camera and microphone with the question “Are you familiar with LACC’s journalism program?”'],
 ['joshua-alexander','joshua-alexander.png','Joshua Alexander holding his artwork in Chinatown.'],
 ['leaving','leaving-2026.png','Jayce Cuenca holding a microphone and raising one finger.']
]) {
 const item = project(id)
 if (item) item.images = [{src,alt}]
}
const scenesInterview = {
 id:'scenes-in-progress', cat:'Video', title:'They Cloned Tyrone',
 info:'Scenes in Progress · LACC VAMA Gallery · April 2025', author:'Jayce Cuenca', duration:'1:57',
 video:'scenes-in-progress', body:'',
 images:[{src:'tyrone/banner.jpg',alt:"The poster for They Cloned Tyrone fades into a photograph of Tony Rettenmaier, Brian Vincent Rhodes and Juel Taylor beside Rhodes’s storyboards for They Cloned Tyrone."}],
 galleryImages:[
 {
  "src": "tyrone/5096.jpg",
  "alt": "Tony Rettenmaier, Brian Vincent Rhodes and Juel Taylor beside Rhodes’s storyboards for They Cloned Tyrone."
 },
 {
  "src": "tyrone/5084.jpg",
  "alt": "Rhodes and Taylor beside the framed storyboard panels."
 },
 {
  "src": "tyrone/5032.jpg",
  "alt": "Rettenmaier and Taylor study production designs on the gallery wall."
 },
 {
  "src": "tyrone/5160.jpg",
  "alt": "The exhibition title appears in English and Spanish at the entrance."
 },
 {
  "src": "tyrone/5079.jpg",
  "alt": "Art Directors Guild representatives welcome visitors to the Da Vinci Gallery."
 },
 {
  "src": "tyrone/4953.jpg",
  "alt": "Visitors move between the framed artwork and a mural in progress."
 },
 {
  "src": "tyrone/4930.jpg",
  "alt": "A visitor takes in a wall of set drawings and production stills."
 },
 {
  "src": "tyrone/5028.jpg",
  "alt": "Two visitors lean in for a closer look at architectural details."
 },
 {
  "src": "tyrone/4934.jpg",
  "alt": "Gallery visitors examine the designs up close."
 },
 {
  "src": "tyrone/5091.jpg",
  "alt": "An artist works on the Scarecrow beside the Tin Man."
 },
 {
  "src": "tyrone/5013.jpg",
  "alt": "Two artists pause beside their pastel drawing of The Wizard of Oz."
 },
 {
  "src": "tyrone/4939.jpg",
  "alt": "Guests sign in and chat near the entrance."
 },
 {
  "src": "tyrone/5033.jpg",
  "alt": "Conversations fill the space between exhibits."
 },
 {
  "src": "tyrone/5157.jpg",
  "alt": "Guests gather beneath the Scenes in Progress lettering."
 },
 {
  "src": "tyrone/5163.jpg",
  "alt": "A view across the gallery from the storyboard display."
 }
],
 desc:'Tony Rettenmaier, Juel Taylor and storyboard illustrator Brian Vincent Rhodes',
 interviewIntro:'Juel Taylor was studying art when a classmate helped him discover filmmaking. For Tony Rettenmaier, inspiration can come from watching an artist paint a scene from The Wizard of Oz. In this interview with Jayce Cuenca, the two screenwriters and producers discuss how a chance meeting at a gallery can lead to a first storyboard or even a new career.'
}
posts.splice(Math.max(0,posts.findIndex(p=>p.cat==='Video')),0,scenesInterview)
const featuredOrder = [
 'enforcers',
 'la-press-club',
 'scenes-in-progress',
 'fight-oligarchy',
 'the-yellow-wallpaper',
 'real-women-have-curves',
 'collegian',
 'june-8'
]
slides.splice(0, slides.length, ...featuredOrder.map(project).filter(p=>p?.images.length))
let scenesMedia
async function loadScenes(button) {
 const player = $('scenesPlayer')
 const status = $('scenesStatus')
 button.disabled = true
 status.textContent = 'Loading interview…'
 try {
  if (!scenesMedia) scenesMedia = Promise.all(Array.from({length:7},async (_,i)=>{
   const response=await fetch('tyrone/interview-gold.part0'+i)
   if(!response.ok) throw Error('Missing video part')
   return response.arrayBuffer()
  })).then(parts=>{
   const film=new Blob(parts,{type:'video/mp4'})
   if(film.size!==24872898) throw Error('Incomplete video')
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
 return `<figure class="artistFilm scenesFeature"><div style="position:relative">
 <video id="scenesPlayer" onclick="if(!this.controls)document.getElementById('scenesPlay').click()" playsinline aria-label="Interview with Juel Taylor and Tony Rettenmaier" poster="tyrone/player.jpg?v=ff761b0d" style="width:100%;height:auto;aspect-ratio:16/9;cursor:pointer" onloadedmetadata="this.style.cssText=''"></video>
 <button id="scenesPlay" onclick="loadScenes(this)" style="position:absolute;bottom:6%;left:4%;font-size:clamp(10px,1.4vw,16px);background:#111;color:white;border:1px solid white;padding:.75em 1.1em;border-radius:2em;white-space:nowrap">▶ Play interview</button></div>
 <div class="scenesArtwork">
  <img class="scenesCredits" src="tyrone/selected-writing-credits.png" width="677" height="434" alt="Selected writing credits. Juel Taylor and Tony Rettenmaier: They Cloned Tyrone and Space Jam: A New Legacy. Juel Taylor: Creed II.">
  <a href="tyrone/brian-vincent-rhodes-storyboard.png" target="_blank" rel="noopener" aria-label="Open Brian Vincent Rhodes’s full-size storyboard in a new tab"><img src="tyrone/brian-vincent-rhodes-storyboard.png" width="2047" height="1296" alt="Six storyboard panels from They Cloned Tyrone showing a woman tossing a hat."></a>
  <span>Storyboard by Brian Vincent Rhodes</span>
 </div>
 <figcaption><div id="scenesStatus" role="status"></div><small>Scenes in Progress: A Visual Journey of Motion Picture Process</small><p>${esc(p.interviewIntro)}</p>
 <p>Taylor and Rettenmaier co-wrote <em>They Cloned Tyrone</em>, which Taylor directed. Both contributed to the screenplay for <em>Space Jam: A New Legacy</em>. Taylor also co-wrote <em>Creed II</em>.</p>
 <p>As lead storyboard artist on <em>They Cloned Tyrone</em>, Brian Vincent Rhodes worked with Taylor to draw the film’s complex action and visual effects sequences shot by shot. At the gallery, visitors could compare his sketches with frames from the finished film. Rhodes also drew storyboards for the animated features <em>Spies in Disguise</em> and <em>Nimona</em>.</p>
 <p><a class="boardsLink" href="https://www.brianvincentrhodes.com/work/liveactionstoryboards" target="_blank" rel="noopener noreferrer">View Brian Vincent Rhodes’s live-action storyboards ↗</a></p>
 <p>Filmed at Los Angeles City College’s VAMA Gallery in April 2025. The exhibition was presented by Art Directors Guild Local 800.</p></figcaption></figure><section class="scenesGallery"><h2>Scenes in Progress</h2>${gallery(p)}</section>`
}
function projectContent(p){
 if(p.id==='scenes-in-progress'){
  photos=p.galleryImages
  return scenesPlayerMarkup(p)
 }