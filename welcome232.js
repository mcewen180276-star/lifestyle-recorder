(function(){
'use strict';
const C=window.FTDistributionCore,cfg=window.FTReleaseConfig||{},$=id=>document.getElementById(id),handle=C.friendHash(location.hash),repo=C.repository(cfg.androidRepository);
const web=new URL('index.html',location.href);if(handle){web.hash='friend='+handle;$('invited').hidden=false;$('inviter').textContent='@'+handle;$('copyHandle').onclick=async()=>{try{await navigator.clipboard.writeText(handle);$('copyResult').textContent=' Copied.'}catch{prompt('Copy username:',handle)}}}else web.hash='';$('web').href=web.href;
const release=C.releaseURL(repo);if(release){$('releases').href=release;$('releases').hidden=false}
C.latest(repo).then(r=>{
 $('apk').href=r.url;$('apk').removeAttribute('aria-disabled');$('apk').removeAttribute('tabindex');$('apk').textContent='Download Android V'+r.version;$('apkStatus').textContent='Signed APK · '+(r.size/1048576).toFixed(1)+' MB';
}).catch(e=>{$('apk').textContent='Android download not yet available';$('apkStatus').textContent=(e.message||'Download unavailable.')+' You can still use the web app.'});
})();
