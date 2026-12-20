/* Share FitTogether / Android update checks. Keeps the existing app origin and storage untouched. */
(function(root){
'use strict';
const C=root.FTDistributionCore, cfg=root.FTReleaseConfig||{}, repo=C.repository(cfg.androidRepository), native=location.hostname==='appassets.androidplatform.net', current='2.3.2';
const $=id=>document.getElementById(id), html=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state='Not checked yet.', latest=null, running=null, lastCheck=0, page='Home';
function invitation(handle=''){return C.shareURL(cfg,location,handle)}
function shareMessage(handle=''){let link=invitation(handle);return link?('Join me on FitTogether! '+(handle?'My username is @'+handle+'. ':'')+link):(handle?'FitTogether @'+handle:'FitTogether — ask me for the download link.')}
async function shareText(text){
 if(root.FitNative?.sharePublicText){root.FitNative.sharePublicText(text);return true}
 if(navigator.share){try{await navigator.share({title:'FitTogether',text});return true}catch(e){if(e?.name==='AbortError')return true}}
 try{if(navigator.clipboard){await navigator.clipboard.writeText(text);return true}}catch{}
 if(typeof prompt==='function')prompt('Copy and share this link:',text);return false;
}
function renderStatus(){
 const s=$('ftReleaseStatus');if(s)s.textContent=state;
 const d=$('ftReleaseDownload');if(d){d.hidden=!(native&&latest&&C.compare(latest.version,current)>0);if(!d.hidden)d.href=latest.url}
 const old=$('ftReleaseNotice');if(old)old.remove();
 if(page==='Home'&&native&&latest&&C.compare(latest.version,current)>0&&$('main')){
  $('main').insertAdjacentHTML('afterbegin','<div id="ftReleaseNotice" class="tile"><strong>FitTogether '+html(latest.version)+' is available</strong><p><a class="ftDistLink" href="'+html(latest.url)+'">Download update</a></p></div>');
 }
}
async function check(force=false){
 if(running)return running;
 if(!force&&lastCheck&&Date.now()-lastCheck<6*3600000){renderStatus();return latest}
 state='Checking for a published update…';renderStatus();
 running=(async()=>{try{
   const r=await C.latest(repo);latest=r;lastCheck=Date.now();
   const order=C.compare(r.version,current);
   state=order>0?'Version '+r.version+' is available.':order===0?'You are up to date (V'+current+').':'Installed version V'+current+' is newer than the public download.';
   return r;
  }catch(e){state=e.message||'Update check unavailable.';latest=null;lastCheck=Date.now();return null}finally{running=null;renderStatus()}})();
 return running;
}
function share(){return shareText(shareMessage())}
function openWelcome(){const url=invitation();if(url)location.href=url}
function renderMore(){
 const link=invitation(), releases=C.releaseURL(repo);
 let content='<div class="ftDistRow"><button type="button" onclick="FTDistribution.share()">Share FitTogether</button>'+(link?'<a class="ftDistLink" href="'+html(link)+'">Download &amp; getting started</a>':'')+'</div>';
 if(native)content+='<p>Installed: V'+current+'</p><p id="ftReleaseStatus" role="status">'+html(state)+'</p><div class="ftDistRow"><button type="button" onclick="FTDistribution.check(true)">Check for updates</button><a class="ftDistLink" id="ftReleaseDownload" hidden>Download update</a></div>'+(releases?'<a href="'+html(releases)+'">View published versions</a>':'')+'<p class="muted">Download opens in your browser. Install over the current app, not by uninstalling.</p>';
 else content+='<p class="muted">Web app V7.2.2 · refresh this page to get a published web update.</p>';
 $('main')?.insertAdjacentHTML('beforeend',card('Share & app updates',content));renderStatus();
}
const base=show;show=function(p){page=p;base(p);if(p==='More centre')renderMore();else if(p==='Home')renderStatus()};
root.FTDistribution={invitation,shareMessage,shareText,share,check,openWelcome};
const style=document.createElement('style');style.textContent='.ftDistRow{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.ftDistRow button,.ftDistLink{width:auto;flex:0 1 auto}.ftDistLink{display:inline-block;padding:8px 12px;border:1px solid currentColor;border-radius:8px;text-decoration:none;font-weight:600}.ftDistLink[hidden]{display:none!important}';document.head.append(style);
if(native){setTimeout(()=>check(),1200);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()})}
})(window);
