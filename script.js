const menuToggle=document.querySelector('.menu-toggle');const mainNav=document.querySelector('#mainNav');if(menuToggle&&mainNav){menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});mainNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation')}))}document.querySelector('#year').textContent=new Date().getFullYear();
async function loadArtistContent(){
  try{
    const response=await fetch('/data/site.json',{cache:'no-store'});
    if(!response.ok)return;
    const content=await response.json();
    document.querySelectorAll('[data-content]').forEach(node=>{
      const key=node.dataset.content;
      if(content[key]!==undefined)node.textContent=content[key];
    });
    document.querySelectorAll('[data-content-href]').forEach(node=>{
      const key=node.dataset.contentHref;
      if(content[key])node.href=content[key];
    });
    document.querySelectorAll('[data-content-src]').forEach(node=>{
      const key=node.dataset.contentSrc;
      if(content[key])node.src=content[key];
    });
  }catch(error){console.warn('Artist content could not be loaded.',error)}
}
loadArtistContent();


// Keep the footer year current and enhance in-page navigation.
const yearNode=document.querySelector('#year');
if(yearNode)yearNode.textContent=String(new Date().getFullYear());


// Native share with a clipboard fallback.
const shareButton=document.querySelector('#shareArtist');
const shareFeedback=document.querySelector('#shareFeedback');
if(shareButton){
  shareButton.addEventListener('click',async()=>{
    const shareData={title:'Eva Diorz | More Than Music',text:'Discover the music and follow Eva Diorz.',url:window.location.href};
    try{
      if(navigator.share){await navigator.share(shareData);if(shareFeedback)shareFeedback.textContent='Thanks for sharing Eva Diorz.';}
      else if(navigator.clipboard){await navigator.clipboard.writeText(shareData.url);if(shareFeedback)shareFeedback.textContent='Website link copied. Share it with a friend.';}
      else if(shareFeedback){shareFeedback.textContent='Copy the website address from your browser to share.';}
    }catch(error){if(error.name!=='AbortError'&&shareFeedback)shareFeedback.textContent='You can share the website using your browser menu.';}
  });
}


// Progressive page polish: reading progress and graceful image fallbacks.
const progressBar=document.querySelector('#readingProgress');
function updateReadingProgress(){
  if(!progressBar)return;
  const scrollable=document.documentElement.scrollHeight-window.innerHeight;
  const percent=scrollable>0?(window.scrollY/scrollable)*100:0;
  progressBar.style.width=Math.min(100,Math.max(0,percent))+'%';
}
window.addEventListener('scroll',updateReadingProgress,{passive:true});
updateReadingProgress();
document.querySelectorAll('.hero-portrait,.artist-portrait,.release-art img').forEach(image=>{
  image.addEventListener('error',()=>{image.hidden=true;}, {once:true});
});
