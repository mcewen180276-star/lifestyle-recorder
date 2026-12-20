/* FitTogether group conversation. Uses the existing Firebase account, never personal profile storage. */
(function(root){
'use strict';
const PAGE=30, REFRESH_MS=25000, MAX=1000;
const PREFIX='projects/fittogether-ccbf2/databases/(default)/documents/';
const validId=id=>typeof id==='string'&&/^[a-f0-9]{32}$/.test(id);
const field=s=>({stringValue:s});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function query(groupId,after=null){
  if(!validId(groupId))throw Error('Invalid group.');
  const sq={from:[{collectionId:'messages'}],orderBy:[{field:{fieldPath:'createdAt'},direction:'DESCENDING'},{field:{fieldPath:'__name__'},direction:'DESCENDING'}],limit:PAGE};
  if(after)sq.startAt={values:[{timestampValue:after.createdAt},{referenceValue:after.path}],before:false};
  return {structuredQuery:sq};
}
function decode(doc,gid){
  const f=doc?.fields||{}, name=doc?.name||'',id=name.split('/').pop();
  if(!validId(id)||name!==PREFIX+'groups/'+gid+'/messages/'+id)return null;
  const m={id,path:name,body:f.body?.stringValue,author:f.author?.stringValue,display:f.display?.stringValue,kind:f.kind?.stringValue,createdAt:f.createdAt?.timestampValue};
  if(typeof m.body!=='string'||typeof m.author!=='string'||typeof m.display!=='string'||!['message','announcement'].includes(m.kind)||!Number.isFinite(Date.parse(m.createdAt)))return null;
  return m;
}
function createWrite(gid,id,uid,display,body,kind){
  if(!validId(gid)||!validId(id)||!uid||!display||display.length>60||!body.trim()||body.length>MAX||!['message','announcement'].includes(kind))throw Error('Check your message.');
  return {update:{name:PREFIX+'groups/'+gid+'/messages/'+id,fields:{author:field(uid),display:field(display),body:field(body),kind:field(kind)}},updateTransforms:[{fieldPath:'createdAt',setToServerValue:'REQUEST_TIME'}],currentDocument:{exists:false}};
}
const core={PAGE,REFRESH_MS,MAX,query,decode,createWrite,esc};
if(typeof module!=='undefined'&&module.exports)module.exports=core;
if(!root.document)return;
const $=id=>document.getElementById(id);
let state=null;
function alive(s){return state===s&&s.isActive()&&!!$('ftChatPanel')}
function close(){if(state){clearTimeout(state.timer);state=null}}
function status(s,text){if(alive(s))$('ftChatStatus').textContent=text}
function errorText(e){let v=String(e?.message||e);return /permission|insufficient|denied/i.test(v)?'Messages are unavailable. Check your membership and that the current Firebase rules have been published.':/fetch|network|offline/i.test(v)?'Connection unavailable. Try again when online.':v}
function controls(s){
  if(!alive(s))return;
  for(const id of ['ftChatSend','ftChatRefresh','ftChatOlder','ftChatRecent','ftChatBody','ftChatKind']){const el=$(id);if(el)el.disabled=s.sending||((id==='ftChatSend'||id==='ftChatRefresh'||id==='ftChatOlder'||id==='ftChatRecent')&&s.loading)||(id==='ftChatOlder'&&!s.more)||(id==='ftChatRecent'&&!s.cursor)}
  const n=$('ftChatBody')?.value.length||0;$('ftChatCount').textContent=n+' / '+MAX;
}
function bubble(s,m){
  let t=new Date(m.createdAt).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  const mine=m.author===s.uid,announcement=m.kind==='announcement';
  return '<article class="ftChatBubble'+(mine?' ftChatMine':'')+(announcement?' ftChatAnnouncement':'')+'"><header><strong>'+esc(m.display)+(mine?' (you)':'')+'</strong><small>'+esc(t)+'</small></header>'+(announcement?'<strong class="ftChatAnnouncementLabel">Admin announcement</strong>':'')+'<div class="ftChatText" dir="auto">'+esc(m.body)+'</div>'+((mine||s.admin)?'<button type="button" class="ftChatDelete" aria-label="Delete message" onclick="FTGroupChat.remove(\''+m.id+'\')">Delete</button>':'')+'</article>';
}
function render(s,force=false){
  if(!alive(s))return;
  const list=$('ftChatList'), key=s.rows.map(m=>m.id).join('|')+'|'+(s.cursor?.id||'');
  if(force||key!==s.renderKey){
    const nearBottom=list.scrollHeight-list.scrollTop-list.clientHeight<90, first=s.renderKey===null;
    list.innerHTML=s.rows.length?[...s.rows].reverse().map(m=>bubble(s,m)).join(''):'<p class="ftChatEmpty">No messages on this page. Start a conversation!</p>';
    if(first||force||nearBottom)list.scrollTop=list.scrollHeight;
    s.renderKey=key;
  }
  $('ftChatPage').textContent=s.cursor?'Older messages':'Latest messages';
  controls(s);
}
function schedule(s){
  clearTimeout(s.timer);
  if(alive(s)&&!s.cursor)s.timer=setTimeout(()=>{if(!alive(s))return;if(document.hidden||s.sending||s.loading){schedule(s);return}load(s,s.cursor,false)},REFRESH_MS);
}
async function load(s,cursor=null,manual=true){
  if(!alive(s)||s.loading)return false;
  s.loading=true;clearTimeout(s.timer);controls(s);
  if(manual)status(s,'Loading messages…');
  try{
    const result=await s.api('/groups/'+s.gid+':runQuery','POST',query(s.gid,cursor));
    if(!alive(s))return false;
    if(!Array.isArray(result))throw Error('Unexpected message response.');
    let rows=result.map(r=>decode(r.document,s.gid)).filter(Boolean);
    const changedPage=(s.cursor?.id||'')!==(cursor?.id||'');
    s.cursor=cursor;s.rows=rows;s.more=rows.length===PAGE;
    render(s,changedPage);
    if(!cursor&&!document.hidden&&rows[0])root.FTConnect?.markRead('group:'+s.gid,rows[0].createdAt);
    status(s,'Updated '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}));
    return true;
  }catch(e){if(alive(s)&&e.code===403){s.rows=[];s.more=false;render(s,true);$('ftChatList').textContent='This conversation is no longer available.';}status(s,errorText(e));return false}
  finally{s.loading=false;controls(s);schedule(s)}
}
async function send(){
  const s=state;if(!s||!alive(s)||s.sending||s.loading)return;
  const raw=$('ftChatBody').value,body=raw.trim(),kind=s.admin&&$('ftChatKind')?.value==='announcement'?'announcement':'message';
  if(!body||body.length>MAX){status(s,'Enter a message of 1–'+MAX+' characters.');return}
  if(!s.pending||s.pending.body!==body||s.pending.kind!==kind)s.pending={id:s.rid(),body,kind};
  const p=s.pending;s.sending=true;clearTimeout(s.timer);controls(s);status(s,'Sending…');
  try{
    try{await s.api(':commit','POST',{writes:[createWrite(s.gid,p.id,s.uid,s.display,body,kind)]})}
    catch(e){
      // If a connection failed after the server committed, confirm the exact message instead of duplicating it.
      let existing;try{existing=decode(await s.api('/groups/'+s.gid+'/messages/'+p.id),s.gid)}catch{}
      if(!existing||existing.author!==s.uid||existing.body!==body||existing.kind!==kind)throw e;
    }
    if(!alive(s))return;
    s.pending=null;$('ftChatBody').value='';if($('ftChatKind'))$('ftChatKind').value='message';
    status(s,'Message sent.');
    const refreshed=await load(s,null,false);
    if(alive(s)){status(s,refreshed?'Message sent.':'Message sent; refresh to see it.');$('ftChatList').scrollTop=$('ftChatList').scrollHeight}
  }catch(e){status(s,errorText(e)+' Your draft is still here.')}
  finally{s.sending=false;controls(s);schedule(s)}
}
async function remove(id){
  const s=state,m=s?.rows.find(r=>r.id===id);
  if(!s||!alive(s)||s.sending||s.loading||!m||!(s.admin||m.author===s.uid)||!confirm('Delete this message from the group?'))return;
  s.sending=true;clearTimeout(s.timer);controls(s);
  try{
    await s.api(':commit','POST',{writes:[{delete:PREFIX+'groups/'+s.gid+'/messages/'+id}]});
    if(alive(s)){s.rows=s.rows.filter(r=>r.id!==id);render(s);await load(s,s.cursor,false);status(s,'Message deleted.')}
  }catch(e){status(s,errorText(e))}
  finally{s.sending=false;controls(s);schedule(s)}
}
function back(){const s=state;if(!s||!alive(s))return;const draft=$('ftChatBody').value.trim();if((s.sending||draft)&&!confirm(s.sending?'A message is sending. Leave this screen?':'Leave this conversation and discard your unsent draft?'))return;close();s.back()}
function open(opts){
  close();const s=state={...opts,rows:[],cursor:null,more:false,loading:false,sending:false,pending:null,renderKey:null,timer:null};
  opts.shell('<section id="ftChatPanel"><div class="ftChatBar"><button type="button" onclick="FTGroupChat.back()">← Group</button><button type="button" id="ftChatRefresh" onclick="FTGroupChat.refresh()">Refresh</button></div><h3>'+esc(opts.name)+' · Messages</h3><p class="ftChatHint">Visible to members of this group. Your private health log is not shared. Messages are not end-to-end encrypted.</p><p id="ftChatStatus" role="status" aria-live="polite">Loading messages…</p><div class="ftChatBar"><button id="ftChatOlder" type="button" onclick="FTGroupChat.older()" disabled>Older messages</button><small id="ftChatPage">Latest messages</small><button id="ftChatRecent" type="button" onclick="FTGroupChat.recent()" disabled>Latest</button></div><div id="ftChatList" class="ftChatList" aria-label="Group messages"></div><label for="ftChatBody">Message</label>'+(opts.admin?'<select id="ftChatKind" aria-label="Message type"><option value="message">Group message</option><option value="announcement">Admin announcement</option></select>':'')+'<textarea id="ftChatBody" rows="3" maxlength="'+MAX+'" oninput="FTGroupChat.input()" placeholder="Share an update or some encouragement"></textarea><div class="ftChatBar"><small id="ftChatCount">0 / '+MAX+'</small><button type="button" id="ftChatSend" onclick="FTGroupChat.send()">Send message</button></div></section>');
  if(opts.draft&&$('ftChatBody')){$('ftChatBody').value=String(opts.draft).slice(0,MAX);controls(s);}
  return load(s);
}
root.FTGroupChat={open,close,back,send,remove,input:()=>state&&controls(state),refresh:()=>state&&load(state,state.cursor),older:()=>state?.more&&state.rows.length&&load(state,state.rows[state.rows.length-1]),recent:()=>state&&load(state,null)};
document.addEventListener('visibilitychange',()=>{if(state&&alive(state)&&!document.hidden&&!state.cursor&&!state.sending&&!state.loading)load(state,null,false)});
const css=document.createElement('style');
css.textContent='.ftChatBar{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}.ftChatBar button{width:auto;flex:0 1 auto;margin:3px 0}.ftChatBar small{font-size:12px}.ftChatHint{font-size:12px;opacity:.8;margin:5px 0 10px}.ftChatList{height:clamp(220px,43vh,490px);overflow:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:7px;padding:8px 2px;margin:8px 0;border-top:1px solid #8884;border-bottom:1px solid #8884}.ftChatBubble{max-width:91%;align-self:flex-start;border:1px solid #8885;border-radius:10px;padding:8px 10px;overflow-wrap:anywhere;background:#8881;flex:0 0 auto}.ftChatMine{align-self:flex-end;border-color:#188c7866;background:#188c7818}.ftChatAnnouncement{align-self:stretch;max-width:100%;border-left:4px solid #d79c32;background:#d79c3214}.ftChatBubble header{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap;margin-bottom:4px;background:none;position:static;padding:0;color:inherit;box-shadow:none}.ftChatBubble header strong{font-size:13px}.ftChatBubble small{font-size:11px;opacity:.75}.ftChatText{white-space:pre-wrap;font-size:14px;line-height:1.4}.ftChatAnnouncementLabel{display:block;font-size:12px;margin:3px 0}.ftChatDelete{font-size:11px!important;padding:3px 7px!important;min-height:0!important;width:auto!important;margin:5px 0 0!important;background:transparent!important;color:inherit!important;border:1px solid #8885!important}.ftChatEmpty{margin:auto;text-align:center;font-size:13px}#ftChatPanel textarea{width:100%;resize:vertical}#ftChatStatus{font-size:12px;margin:5px 0;min-height:1.2em}';
document.head.appendChild(css);
})(typeof window!=='undefined'?window:globalThis);
