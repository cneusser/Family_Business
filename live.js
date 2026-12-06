/* Shared logic for polls, word cloud and quiz statistics. No names, no cookies:
   each browser gets a random id so that a changed answer replaces the earlier one. */
(function(){
const CFG = window.FB_CONFIG || {endpoint:'', site:''};
const LS = {get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}, set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function rid(){return Array.from({length:16},()=> 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random()*36)]).join('')}
let device = LS.get('fb_device', null); if(!device){device = rid(); LS.set('fb_device', device)}
const remote = !!CFG.endpoint;

/* ---- local backend (demo mode): same interface as the web app ---- */
const local = {
  vote(p,c,d){const db=LS.get('fb_local',{}); (db[p]=db[p]||{})[d]=c; LS.set('fb_local',db); return Promise.resolve({ok:true})},
  res(p){const db=LS.get('fb_local',{}); const rows=Object.values(db[p]||{}); const counts=Object.create(null);
    rows.forEach(c=>String(c).split(',').filter(Boolean).forEach(t=>counts[t]=(counts[t]||0)+1)); return Promise.resolve({ok:true,n:rows.length,counts})},
  reset(p){const db=LS.get('fb_local',{}); delete db[p]; LS.set('fb_local',db); return Promise.resolve({ok:true})}
};
function call(params){
  const qs = Object.keys(params).map(k=>k+'='+encodeURIComponent(params[k])).join('&');
  return fetch(CFG.endpoint+'?'+qs,{method:'GET',cache:'no-store'}).then(r=>r.json());
}
const api = {
  remote, device, rid,
  vote(p,c,d){return remote ? call({a:'vote',p:p,c:c,d:d||device}) : local.vote(p,c,d||device)},
  res(p){return remote ? call({a:'res',p:p}) : local.res(p)},
  reset(p,key){return remote ? call({a:'reset',p:p,k:key||''}) : local.reset(p)},
  mine(p,v){ if(v===undefined) return LS.get('fb_mine_'+p,null); LS.set('fb_mine_'+p,v) }
};

/* ---- content ---- */
const LOGOS = [['aldi','Aldi'],['walmart','Walmart'],['peugeot','Peugeot'],['swarovski','Swarovski'],['tata','Tata'],['cargill','Cargill'],['roche','Roche'],['bmw','BMW'],['volkswagen','Volkswagen'],['arcelormittal','ArcelorMittal'],['koch','Koch Industries'],['ford','Ford'],['loreal','L’Oréal'],['comcast','Comcast'],['berkshire','Berkshire Hathaway'],['reliance','Reliance Industries'],['schwarz','Schwarz Group (Lidl, Kaufland)'],['metro','Metro']];
const POLLS = [
 {id:'hook',type:'logos',slide:'Slide 2',q:'Which of these firms is a family business?',sub:'Tap every firm you consider a family business. Then submit.',
  why:'All of them, under at least one common definition. Behind each firm stands a family that controls a decisive share of the votes: from about one third (Comcast) to practically all of them (Schwarz Group).'},
 {id:'own',slide:'Slide 6',q:'Which kind of firm would you rather work for?',o:['Family-controlled firm','Widely held listed firm','State-owned enterprise'],right:-1,
  why:'There is no right answer. Note the reasons you hear: horizon, security, career, values. We come back to them in chapter 3.'},
 {id:'vw',slide:'Slide 15',q:'Is Volkswagen a family business?',o:['Yes','No','It depends'],right:2,
  why:'It depends on the definition. Ownership control: yes, the Porsche and Piëch families hold 53.3% of the votes. Management by the family: no. Intention of continuity: yes. Under our working definition Volkswagen is a family business.'},
 {id:'bakery',slide:'Slide 15',q:'The bakery next door: one owner, no successor in sight. A family business?',o:['Yes','No','It depends'],right:2,
  why:'Owner-managed, yes. But the element of continuity across generations is missing. A borderline case, and a reminder that small does not mean family business.'},
 {id:'crit',slide:'Slide 17',q:'Which criterion should decide whether a firm is a family business?',o:['Ownership','Management','Generations','Self-image of the firm'],right:-1,
  why:'Research uses all four, in different combinations. Three recur: ownership, management and continuity. Every added criterion makes the group smaller.'},
 {id:'m1',slide:'Slide 29',q:'Myth or fact: "Family firms are more profitable than other firms."',o:['Fact','Myth'],right:1,
  why:'Not tenable as a general statement. Meta-analyses find no or only small effects; institutions and the kind of family involvement decide.'},
 {id:'m2',slide:'Slide 29',q:'Myth or fact: "Only 3% of family firms reach the fourth generation."',o:['Fact','Myth'],right:1,
  why:'A rule of thumb from about 200 Illinois manufacturers (Ward 1987). It measures the continuity of one firm, not the continuity of the family as owner.'},
 {id:'close',slide:'Slide 42',q:'What should remain family in a family business?',o:['Ownership','Leadership','Values and name','Nothing in particular'],right:-1,
  why:'An open question. Your answer is your own definition of a family business.'}
];
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function demoBanner(el){ if(!remote && el){ const b=document.createElement('div'); b.className='banner'; b.textContent='Demo mode: no live backend is connected. Votes are counted on this device only (tap an answer to count a raised hand).'; el.prepend(b) } }
window.FB = {api, POLLS, LOGOS, esc, demoBanner, CFG};
})();
