/* FitTogether public distribution — no authentication or health-record access. */
(function(root){
'use strict';
const REPO=/^[A-Za-z0-9_-]+\/[A-Za-z0-9_.-]+$/, HANDLE=/^[a-z0-9_]{3,24}$/, ASSET='FitTogether.apk';
function repository(value){return typeof value==='string'&&REPO.test(value)&&!value.split('/').some(p=>p==='.'||p==='..')?value:''}
function version(value){const m=String(value||'').match(/^v?(0|[1-9][0-9]{0,5})\.(0|[1-9][0-9]{0,5})\.(0|[1-9][0-9]{0,5})$/);return m?m.slice(1).map(Number):null}
function compare(a,b){const x=version(a),y=version(b);if(!x||!y)throw Error('Unknown version.');for(let i=0;i<3;i++){if(x[i]!==y[i])return Math.sign(x[i]-y[i])}return 0}
function pageBase(config,loc){
 let u;
 try{
  if(loc&&loc.protocol==='https:'&&loc.hostname!=='appassets.androidplatform.net'){
   u=new URL('./',loc.href);
  }else{u=new URL(config?.webBase||'')}
  if(u.protocol!=='https:'||u.username||u.password||u.hostname==='appassets.androidplatform.net')return '';
  u.search='';u.hash='';
  if(!u.pathname.endsWith('/'))u.pathname+='/';
  return u.href;
 }catch{return ''}
}
function shareURL(config,loc,handle=''){
 const base=pageBase(config,loc);if(!base)return '';
 const u=new URL('welcome.html',base);if(HANDLE.test(handle))u.hash='friend='+handle;return u.href;
}
function friendHash(hash){return String(hash||'').match(/^#friend=([a-z0-9_]{3,24})$/)?.[1]||''}
function releaseURL(repo){repo=repository(repo);return repo?'https://github.com/'+repo+'/releases':''}
function apiURL(repo){repo=repository(repo);return repo?'https://api.github.com/repos/'+repo+'/releases?per_page=100':''}
function decodeRelease(repo,data){
 repo=repository(repo);
 if(!repo||!data||data.draft!==false||data.prerelease!==false||typeof data.tag_name!=='string'||!data.tag_name.startsWith('android-v')||!version(data.tag_name.slice(8)))throw Error('Not a public stable Android release.');
 const tag=String(data.tag_name), expected='https://github.com/'+repo+'/releases/download/'+tag+'/'+ASSET;
 const asset=(Array.isArray(data.assets)?data.assets:[]).find(a=>a.name===ASSET&&a.state==='uploaded'&&a.browser_download_url===expected&&Number.isSafeInteger(a.size)&&a.size>0);
 if(!asset)throw Error('The latest release does not contain the signed Android download.');
 return Object.freeze({version:version(tag.slice(8)).join('.'),url:expected,size:asset.size,notes:typeof data.body==='string'?data.body.slice(0,6000):'',published:Number.isFinite(Date.parse(data.published_at))?new Date(data.published_at).toISOString():''});
}
function selectLatest(repo,rows){
 if(!Array.isArray(rows))throw Error('Unexpected update service response.');
 let newest=null;for(const row of rows){try{const r=decodeRelease(repo,row);if(!newest||compare(r.version,newest.version)>0)newest=r}catch{}}
 if(!newest)throw Error('No public Android APK release yet.');return newest;
}
async function latest(repo,fetcher=root.fetch?.bind(root)){
 const url=apiURL(repo);if(!url)throw Error('Android download address is not configured.');
 const ctrl=new AbortController(),t=setTimeout(()=>ctrl.abort(),10000);
 try{const r=await fetcher(url,{method:'GET',headers:{Accept:'application/vnd.github+json'},cache:'no-store',credentials:'omit',redirect:'error',signal:ctrl.signal});if(r.status===404)throw Error('No public APK release yet.');if(r.status===403||r.status===429)throw Error('Update service is busy. Try again later.');if(!r.ok)throw Error('Could not check releases.');return selectLatest(repo,await r.json())}catch(e){if(e.name==='AbortError')throw Error('Update check timed out.');if(e instanceof TypeError)throw Error('Offline or update service unavailable.');throw e}finally{clearTimeout(t)}
}
const api={repository,version,compare,pageBase,shareURL,friendHash,releaseURL,apiURL,decodeRelease,selectLatest,latest};
root.FTDistributionCore=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
