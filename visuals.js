/* Independent visual report and interpretive models. No 12Axes code or assets. */
const AX_META={
 x:["Redistribution","Redistribution: progressive taxes on income, wealth and inheritance and transfers that narrow the gap between rich and poor.","Market outcomes: low or flat taxes, with incomes and wealth mostly left as the market sets them. Equal opportunity is shown separately as a tag.","#b0645a","⚖"],
 integ:["Integration between countries","Sovereign cooperation: independent states cooperate through treaties they can leave, without shared lawmaking.","Federation: countries pool sovereignty in binding unions, regionally (midway on this scale) or both regionally and worldwide. The Federalism tag shows the level.","#5f8fa8","↔"],
 trade:["Trade and supply security","Protection and autonomy: shield domestic industry with tariffs and other trade barriers, and secure essential supplies of defence, technology, energy, food and basic goods even at some cost. This is a combined tendency; traditional protectionism and each sector appear as tags.","Open markets: prices and sourcing are left to competitive markets, with cross-border trade as free as possible.","#548eb5","↔"],
 resilience:["Strategic supply resilience","Rely more on competitive markets for essential supplies.","Maintain secure and diversified access to essential defence, critical technology, energy and basic food supplies. This is a combined tendency; sector preferences can differ.","#6f8b86","▦"],
 ...STRATEGY_META,
 ideodip:DIPLOMACY_META,
 u:["Integration between countries","Cooperation among sovereign governments without independent binding regional authority.","Binding regional institutions and optionally a regional federation; no worldwide federation is required.","#557f95","▧"],
 a:["Worldwide institutions","Global agreements remain subject to each participating country's consent.","Permanent global institutions can exercise delegated binding authority, potentially through a worldwide federation; no regional federation is required.","#5a729e","◎"],
 q:["Collective defence","Defence partners retain separate national command and procurement structures.","Defence partners can pool forces, procurement and defined command powers.","#8a935b","▲"],
 n:["Foreign policy integration","Countries retain independent diplomatic decision-making.","Regional partners may share defined diplomatic authority and representation.","#567b93","↔"],
 h:["Official languages","Official administration prioritises historical or heritage languages.","Official languages can be chosen for accessibility or as a common working language, even if not historically native.","#a576b5","Aa"],
 o:["Migration admission","Admission for long-term migration is more selective or restricted.","Legal migration and residency pathways are broadly accessible.","#b77d63","↗"],
 c:["Identity, gender & human nature","Constructivism emphasises upbringing, social expectations and the possibility that gender identity or other personal characteristics can change. It sees social influences as central to gender roles and differences between people, and tends to let gender identity decide in documents and sport.","Essentialism gives greater weight to biological influences and relatively stable personal traits, and tends to let sex at birth decide in documents and sport. Neither pole determines the view of same-sex couples.","#9a77bd","◈"],
 j:["Criminal justice","Priority is prevention, rehabilitation and reintegration.","Priority is deterrence, punishment and accountability.","#af854c","⚖"],
 s:["Social rights & traditions","Progressivism favours changing inherited social norms and recognising equal civil rights, for example same-sex civil marriage and adoption or nonbinary legal recognition. It does not imply a particular belief about biology.","Conservatism gives greater weight to traditional family roles, established moral norms and inherited institutions. Personal moral disapproval counts moderately, support for criminal penalties counts strongly. This is a policy and social-values axis, not a measure of beliefs about biological sex or gender identity.","#9c6994","✦"],
 b:["International outlook","Cooperation and common interests across borders take priority.","National interests and national identity take priority.","#526eaa","◎"],
 p:["Ownership","Productive assets should be collectively or publicly owned.","Private property and enterprise are central to the economy.","#ba8d53","$"],
 m:["Markets","The state should actively regulate market outcomes.","The market should generally operate with fewer restrictions.","#438f83","↗"],
 e:["Environment & growth","Ecological constraints should take priority over increasing production.","Economic growth and industrial production should take priority.","#6b975a","❋"],
 t:["Political change","Fundamental restructuring is preferable to gradual adjustments.","Existing institutions should be improved through incremental reform.","#c57654","⇄"],
 g:["Domestic state structure","Within a sovereign country, power is distributed across local and subnational institutions.","Within a sovereign country, the national government should make key decisions.","#8677a7","▦"],
 d:["Political institutions","Decisions should concentrate in a leader or expert authority.","Competition, representation and institutional checks matter.","#4a969b","✓"],
 l:["Civil liberties","Public order and security justify greater state discretion.","Civil liberties and procedural protections constrain state power.","#5d85ba","◇"],
 i:["Cultural integration","Shared civic norms and integration should take priority.","Multiple cultural identities and institutions should coexist.","#bb6f79","◉"],
 f:["Defence","Military restraint and peaceful alternatives take priority.","Military readiness and credible deterrence matter.","#8b9159","▲"],
 v:["Overseas military engagement","Prefer restraint across distinct direct-combat scenarios.","Greater willingness to use military force abroad across distinct scenarios; see Strategy for the different reasons.","#b37054","↯"],
 w:["Trade","Protect domestic industries or control cross-border flows.","Open trade and cross-border economic integration take priority.","#548eb5","↔"],
 r:["Religion & state","Religion has a role in public institutions and political norms.","State institutions should remain secular and religiously neutral.","#b68555","☼"],
 k:["Innovation","Adopt emerging technologies only gradually and cautiously.","Invest in innovation, scientific progress and new technologies.","#597eb4","✧"]
};
const FOCUS=[["Institutions",["g","d","l","t"]],["Society",["c","j","s","i","r","h","o"]],["Economy",["p","m","e","w"]],["Foreign policy",["b","f","v","q","n"]],["Technology",["e","k"]],["Integration",["u","a","q","n","h","i","o"]]];
const IDEO_TEXT={
"Civic liberalism":"Representative institutions, equal civic rights, private enterprise and national cohesion can reinforce one another. It generally favours constitutional reform, open markets and participation in public life.",
"Social liberalism":"Individual liberty is strengthened by education, public services, social protections and equal opportunities.",
"Classical liberalism":"Individual autonomy, limited government, private property, free exchange and constitutional constraints form the core.",
"Liberal conservatism":"Combines market economics and constitutional liberty with respect for inherited institutions and gradual change.",
"Ordoliberalism":"Competitive markets depend on a legal framework that protects competition and prevents concentrations of economic power.",
"Christian democracy":"Democratic institutions and a social market economy are combined with Christian social ethics and community solidarity.",
"Social democracy":"Democratic reform, collective bargaining and social protections are used to make a market economy more equitable.",
"Democratic socialism":"Political democracy is joined with democratic or collective ownership and economic equality.",
"Green politics":"Environmental sustainability, ecological limits, participation and social justice sit at the centre.",
"Libertarianism":"Prioritises individual liberty and voluntary associations, with a sharply limited role for the state.",
"Anarcho-communism":"Seeks stateless, voluntary cooperation and shared ownership in place of state and capitalist institutions.",
"Marxism–Leninism":"A revolutionary tradition that emphasises a party-led state and social ownership of productive assets.",
"National conservatism":"Prioritises national sovereignty, cultural continuity and the preservation of traditional institutions.",
"Progressive liberalism":"Combines civil liberty with social reform, equal rights and policies that address structural disadvantages.",
"Technoliberalism":"Links political and economic freedom to scientific innovation, entrepreneurship and technological development.",
"Developmentalism":"Prioritises industrial transformation and economic development, often through coordinated public policy.",
"Civic republicanism":"Citizenship, self-government, public responsibility and freedom from domination are central concerns.",
"Political realism":"Treats security, national interest and power as important constraints on foreign policy.",
"Federalism":"Distributes constitutional authority across levels of government to balance shared rule and regional self-rule.",
"Social nationalism":"Combines national solidarity with stronger collective economic policies and domestic priorities.",
"Pacifism":"Seeks peaceful conflict resolution and limits the use of military force.",
"Monarchism":"Favours a monarchy as a central political or constitutional institution.",
"Fascism":"An authoritarian ultranationalist ideology that rejects liberal pluralism and subordinates individual rights to a unified state.",
"Traditional conservatism":"Emphasises continuity, established institutions, duties and the gradual evolution of political life.",
"Neoconservatism":"Combines market-oriented policies and conservative institutions with an active foreign-policy outlook.",
"Liberal internationalism":"Promotes international institutions, cooperation, open exchange and a rules-based international order.",
"Third Way":"Seeks a synthesis of market competition with public investment, social inclusion and pragmatic reform.",
"Market environmentalism":"Uses property rights, market incentives and innovation to address environmental challenges.",
"Technocracy":"Places weight on technical expertise and evidence-based administration in political decision-making.",
"Pragmatic centrism":"Approaches political choices through practical reform and compromise rather than rigid ideological commitments.",
"Protectionist conservatism":"Combines traditional institutions and national sovereignty with economic protection of domestic industries.",
"Libertarian socialism":"Supports social ownership and equality while rejecting centralised authoritarian control.",
"Democratic federal socialism":"Combines democratic and collective economic institutions with decentralised political power.",
"Industrial liberalism":"Combines private enterprise, technological modernisation and industrial growth with political liberalism."
};
const BIO_NAMES={"Dalai Lama":"14th Dalai Lama","Hibatullah Akhundzada":"Hibatullah Akhundzada","Kim Il Sung":"Kim Il Sung","Joseph II":"Joseph II, Holy Roman Emperor","Domingo F. Sarmiento":"Domingo Faustino Sarmiento","Fukuzawa Yukichi":"Fukuzawa Yukichi","Tomáš G. Masaryk":"Tomáš Masaryk","Shinzo Abe":"Shinzo Abe","Junichiro Koizumi":"Junichiro Koizumi","George Kennan":"George F. Kennan","Montesquieu":"Montesquieu","Lorenzo de' Medici":"Lorenzo de' Medici","Wu Jinglian":"Wu Jinglian","Lee Teng-hui":"Lee Teng-hui","Averroes":"Averroes"};
const PERSON_NOTES={"Domingo F. Sarmiento":"Argentine president and education reformer","Fukuzawa Yukichi":"Japanese educator and modernisation thinker","Mark Rutte":"Dutch liberal politician","Gabriel Attal":"French politician","Édouard Philippe":"French politician","Junichiro Koizumi":"Japanese reformist prime minister","Shinzo Abe":"Japanese prime minister","Václav Havel":"Czech playwright and president","Tomáš G. Masaryk":"Czechoslovak statesman and philosopher","Petr Fiala":"Czech political scientist and politician","Kaja Kallas":"Estonian political leader","Friedrich Hayek":"Economist and political philosopher","John Stuart Mill":"Liberal political philosopher","Adam Smith":"Scottish political economist","Marie Curie":"Pioneer of radioactivity research","Benjamin Franklin":"American statesman and inventor","Winston Churchill":"British wartime statesman","John Maynard Keynes":"Economist and advocate of macroeconomic intervention","Milton Friedman":"Market-oriented economist","Angela Merkel":"German stateswoman","Ludwig Erhard":"German advocate of the social market economy","Lee Kuan Yew":"Singaporean founding prime minister","Charles de Gaulle":"French statesman","Hannah Arendt":"Political theorist","Alexis de Tocqueville":"Analyst of democracy and civil society","Rachel Carson":"Environmental author and scientist","Elinor Ostrom":"Scholar of collective resource governance","Amartya Sen":"Economist and philosopher","Jane Jacobs":"Urbanist and author","Karl Popper":"Philosopher of science and the open society","Johan Norberg":"Author on globalisation and economic freedom"};
Object.assign(PERSON_NOTES,{"Francis Fukuyama":"Political scientist and author","Donald Tusk":"Polish and European political leader","Camillo Cavour":"Italian statesman and architect of unification","Paul Volcker":"American central banker","Mary Wollstonecraft":"Writer and advocate of women's rights","George Kennan":"American diplomat and international relations thinker","Raymond Aron":"French sociologist and political thinker","Nelson Mandela":"South African anti-apartheid leader and president","Olof Palme":"Swedish social democratic prime minister","Margaret Thatcher":"British conservative prime minister","Dwight D. Eisenhower":"American president and former allied commander","Dag Hammarskjöld":"Swedish diplomat and United Nations secretary-general","Wangari Maathai":"Kenyan environmental campaigner and public figure","Ada Lovelace":"Mathematician and computing pioneer","Tim Berners-Lee":"Inventor of the World Wide Web","Pericles":"Athenian political leader","Cicero":"Roman statesman and political thinker","Lorenzo de' Medici":"Florentine statesman and patron of the arts","Averroes":"Philosopher and physician of medieval al-Andalus","Niccolò Machiavelli":"Florentine diplomat and political theorist","Thomas Paine":"Political pamphleteer and advocate of republicanism","Edmund Burke":"Political philosopher and parliamentarian","Simone de Beauvoir":"French philosopher and writer","Karel Čapek":"Czech writer and dramatist","Alex Karp":"Technology executive","Wu Jinglian":"Chinese economist and market reform advocate","Lee Teng-hui":"Taiwanese politician and president","Nelson Rockefeller":"American politician and philanthropist"});
// Contemporary figures: everyone alive today plus a few leaders and dissidents active into the 2000s who have since died.
const RECENT_PEOPLE=new Set(["Shinzo Abe","Alexei Navalny","Hugo Chávez","Liu Xiaobo","Roh Moo-hyun","Lee Teng-hui","John McCain","Madeleine Albright","Kofi Annan","Jacques Chirac","Wolfgang Schäuble","Václav Havel"]);
const MODERN_PEOPLE=new Set(CATALOG.filter(p=>p.kind==="person"&&(p.living||RECENT_PEOPLE.has(p.name))).map(p=>p.name));
const REGION_DATA=[
 ["Andalusia","Spain",{"m":0,"p":0.5,"t":1,"d":1,"l":1,"g":-0.5}],
 ["Community of Madrid","Spain",{"p":1,"m":0.5,"w":1,"g":-0.5,"s":0}],
 ["Catalonia","Spain",{"g":-1,"s":-0.5,"w":1,"p":0.5}],
 ["Flanders","Netherlands",{"g":-1,"s":0,"i":-0.5,"m":0.5}],
 ["Saxony","Germany",{"g":-1,"s":0.5,"i":-0.5,"f":0.5}],
 ["Bavaria","Germany",{"g":-1,"s":0.5,"p":1,"m":0.5,"r":0}],
 ["Scotland","United Kingdom",{"g":-1,"s":-0.5,"m":-0.5,"p":0.5}],
 ["Quebec","Canada",{"g":-1,"i":-0.5,"s":-0.5,"r":1}],
 ["California","United States",{"s":-1,"m":-0.5,"k":1,"g":-1,"i":1}],
 ["Texas","United States",{"s":1,"m":1,"p":1,"r":-0.5,"g":-1}],
 ["Tokyo","Japan",{"k":1,"w":1,"s":0,"p":1,"g":0}],
 ["Lombardy","Italy",{"p":1,"m":0.5,"g":-0.5,"i":-0.5}]
];
for(const [name,parent,change] of REGION_DATA){let base=CATALOG.find(p=>p.kind==="country"&&p.name===parent);if(base){CATALOG.push({kind:"region",name,parent:name==="Flanders"?"Belgium":parent,icon:name==="Flanders"?"🇧🇪":base.icon,vector:{...base.vector,...change}})}}
const H_PARTIES=[
 ["Union of Right Forces (Russia)","🇷🇺","Classical liberalism"],
 ["Whig Party (United Kingdom)","🇬🇧","Classical liberalism"],
 ["Federalist Party (United States)","🇺🇸","Civic republicanism"],
 ["Radical Party (French Third Republic)","🇫🇷","Social liberalism"],
 ["Italian Liberal Party (historic)","🇮🇹","Liberal conservatism"],
 ["Social Democratic Workers’ Party (historic Austria)","🇦🇹","Democratic socialism"],
 ["Constitutional Democratic Party (Imperial Russia)","🇷🇺","Social liberalism"]
];
for(const [name,icon,anchor] of H_PARTIES){const p=CATALOG.find(p=>p.kind==="ideology"&&p.name===anchor);if(p)CATALOG.push({kind:"historicparty",name,icon,vector:{...p.vector}})}
const HISTORY_FLAGS={"French Third Republic":"fr","Weimar Republic":"de","West Germany":"de","United Kingdom under Churchill":"gb","United States under Clinton":"us","Postwar economic growth Japan":"jp","Vichy France":"fr","First Czechoslovak Republic":"cz","Meiji Japan":"jp"};
const WIKI_TITLES=[...CATALOG.filter(p=>p.kind==="person").map(p=>BIO_NAMES[p.name]||p.name),...new Set(CATALOG.filter(p=>(p.kind==="party"||p.kind==="historicparty")&&typeof PARTY_WIKI!=="undefined"&&PARTY_WIKI[p.name]).map(p=>PARTY_WIKI[p.name]))];
const PORTRAITS=new Map();let portraitPromise=null;
function portraitHTML(p,klass=""){
 if(!p)return "";
 const initials=esc(p.name.split(/\s+/).slice(0,2).map(x=>x[0]).join(""));
 if(p.kind==="fiction")return '<span class="media-thumb fiction-thumb '+klass+'" aria-label="Fictional character"><span class="fiction-symbol" aria-hidden="true">▤</span><span class="fiction-initials">'+initials+'</span></span>';
 const wiki= p.kind==="person"? (BIO_NAMES[p.name]||p.name):null;
 if(wiki)return '<span class="media-thumb person-photo '+klass+'" data-portrait="'+esc(wiki)+'"><span class="initials">'+initials+'</span><img hidden alt="'+esc(p.name)+' portrait" decoding="async" loading="lazy"></span>';
 const hist=historyFlagUrl(p);if(hist)return '<span class="media-thumb flag-thumb '+klass+'"><span class="initials">'+initials+'</span><img alt="'+esc(p.name)+' flag" loading="lazy" decoding="async" src="'+hist+'" onerror="this.hidden=true"></span>';
 const code=flagCode(p);
 if((p.kind==="party"||p.kind==="historicparty")&&code){const name=p.name.split(" (")[0],short=name==="Moderate Party"?"M":name.length<=8?name:name.split(/\s+/).filter(w=>w.length>2).map(w=>w[0]).slice(0,4).join("");const logo=typeof PARTY_WIKI!=="undefined"?PARTY_WIKI[p.name]:null;return '<span class="media-thumb party-thumb '+klass+'"'+(logo?' data-portrait="'+esc(logo)+'"':'')+'><span class="party-monogram">'+esc(short)+'</span>'+(logo?'<img class="party-logo" hidden alt="'+esc(name)+' logo" decoding="async" loading="lazy">':'')+'<img class="party-flag" alt="Country flag" loading="lazy" decoding="async" src="https://flagcdn.com/w80/'+code+'.png" onerror="this.hidden=true"></span>'}
 if(code)return '<span class="media-thumb flag-thumb '+klass+'"><span class="initials">'+esc(p.icon||initials)+'</span><img alt="'+esc((p.kind==="region"?p.parent:p.name)+" flag")+'" loading="lazy" decoding="async" src="https://flagcdn.com/w320/'+code+'.png" onerror="this.hidden=true"></span>';
 return '<span class="media-thumb symbol-thumb '+klass+'"><span class="initials">'+initials+'</span></span>';
}
function flagCode(p){if(p.kind==="regime")return HISTORY_FLAGS[p.name]||null;if(p.icon){const cp=[...p.icon].map(x=>x.codePointAt(0)-127462);if(cp.length===2&&cp.every(x=>x>=0&&x<26))return String.fromCharCode(...cp.map(x=>97+x));}return null}
function photoSource(p){const wiki=BIO_NAMES[p.name]||p.name,entry=PORTRAITS.get(wiki);return entry?.file?"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(entry.file.replace(/ /g,"_")):"https://en.wikipedia.org/wiki/"+encodeURIComponent(wiki.replace(/ /g,"_"))}
function applyPortraits(){for(const el of document.querySelectorAll("[data-portrait]")){const p=PORTRAITS.get(el.dataset.portrait),im=el.querySelector("img");if(p?.src&&im&&!im.getAttribute("src")){im.onerror=()=>{im.hidden=true;el.classList.remove("has-photo")};im.onload=()=>{im.hidden=false;el.classList.add("has-photo")};im.hidden=false;im.src=p.src;}}}
function loadPortraits(){
 if(!document.querySelector("[data-portrait]"))return;
 applyPortraits();
 if(portraitPromise)return;
 // The cache records which titles were already looked up, so people added to the catalogue later are still fetched.
 let tried=new Set();
 try{const saved=JSON.parse(localStorage.getItem("poli.portraits.v4")||"null");if(saved?.date>Date.now()-7*864e5){for(const [k,v] of saved.items)PORTRAITS.set(k,v);tried=new Set(saved.tried||[]);applyPortraits()}}catch{}
 const missing=WIKI_TITLES.filter(t=>!tried.has(t));
 if(!missing.length){portraitPromise=Promise.resolve();return}
 // The same list of names is fetched regardless of answers; scores and rankings are not transmitted.
 const chunks=[];for(let i=0;i<missing.length;i+=20)chunks.push(missing.slice(i,i+20));
 portraitPromise=Promise.allSettled(chunks.map(async names=>{
  const u=new URL("https://en.wikipedia.org/w/api.php");
  u.search=new URLSearchParams({action:"query",format:"json",formatversion:"2",origin:"*",redirects:"1",prop:"pageimages",piprop:"thumbnail|name",pithumbsize:"640",pilicense:"free",pilimit:"50",titles:names.join("|")});
  const response=await fetch(u,{credentials:"omit",referrerPolicy:"no-referrer"});if(!response.ok)throw Error("Images unavailable");
  const data=await response.json(),q=data.query||{},pages=q.pages||[],redirects=new Map([...(q.normalized||[]),...(q.redirects||[])].map(x=>[x.from,x.to]));
  for(const name of names){let title=name;for(let i=0;i<5&&redirects.has(title);i++)title=redirects.get(title);const page=pages.find(x=>x.title===title);if(page?.thumbnail?.source)PORTRAITS.set(name,{src:page.thumbnail.source,file:page.pageimage});}
  applyPortraits();
   for(const n of names)tried.add(n);
})).then(()=>{try{localStorage.setItem("poli.portraits.v4",JSON.stringify({date:Date.now(),items:[...PORTRAITS],tried:[...tried]}))}catch{}});
}
const CATEGORY_NAMES={ideology:"Ideology",person:"Personality",country:"Present-day country",regime:"Historical state",region:"Region",party:"Current party",historicparty:"Historical party",fiction:"Fictional character"};
function profileIndex(p){return CATALOG.findIndex(x=>x.kind===p.kind&&x.name===p.name)}
function profileNote(p){return p.kind==="fiction"?p.work+" · "+p.description:p.kind==="person"?[...new Set([PERSON_NOTES[p.name]||p.role||"Public figure",thinkerNote(p.name)].filter(Boolean))].join(" · "):p.kind==="ideology"?shadeDescription(p):p.kind==="regime"?"Historical reference · "+(p.year<0?Math.abs(p.year)+" BCE":p.year):p.kind==="region"?p.parent:CATEGORY_NAMES[p.kind]||""}
function scoreLabel(p){return Number.isFinite(p.score)?Math.round(p.score)+"%":"Not measured"}
function infoLink(p,content,cl=""){return '<button class="visual-link '+cl+'" data-focus="'+esc(JSON.stringify(p.focus||[]))+'" onclick="showProfile('+profileIndex(p)+',this.dataset.focus)" aria-label="View '+esc(p.name)+'">'+content+'</button>'}
function displayAxis(a,compact=false,raw=false){let m=raw&&a[0]==="v"?PEACE_META:AX_META[a[0]],v=raw?result.axis[a[0]]:mainPair(result,a[0]);if(raw&&a[0]==="v")a=PEACE_AXIS;if(!v)return compact?"":'<article class="axis-detail unmeasured" style="--accent:'+m[3]+'"><div class="axis-detail-head"><span class="axis-symbol">'+m[4]+'</span><div><h3>'+esc(m[0])+'</h3></div><b>Not measured</b></div><div class="bar-label"><span>'+esc(a[1])+'</span><span>'+esc(a[2])+'</span></div><p>Not measured in this test.</p><details><summary>What both sides mean</summary><p><b>'+esc(a[1])+':</b> '+esc(m[1])+'</p><p><b>'+esc(a[2])+':</b> '+esc(m[2])+'</p></details></article>';const [l,r]=v,n=Math.max(0,100-l-r),i=l>r?1:2,dominant=Math.abs(l-r)<8?"Balanced":a[i],strength=Math.max(l,r),net=Math.abs(l-r),desc=Math.abs(l-r)<8?"Neither pole clearly dominates your answers.":m[i];let label=net>=55?"Strong lean":net>=25?"Clear lean":net>=8?"Mild lean":"Balanced";
 if(compact)return '<button class="dominant-axis" onclick="switchTab(\'axes\')" aria-label="'+esc(m[0]+": "+dominant)+'"><span class="axis-symbol" style="--accent:'+m[3]+'">'+m[4]+'</span><span class="axis-name"><b>'+esc(dominant)+'</b><small>'+esc(m[0])+'</small></span><span class="mini-track"><i style="width:'+strength+'%;background:'+m[3]+'"></i></span><strong>'+pct(strength)+'</strong></button>';
 return '<article class="axis-detail" style="--accent:'+m[3]+'"><div class="axis-detail-head"><span class="axis-symbol">'+m[4]+'</span><div><h3>'+esc(m[0])+'</h3><span class="muted">'+esc(label)+'</span></div><b>'+esc(dominant)+'</b></div><div class="bar-label"><span class="'+(net>=8&&i===1?"preferred-pole":"")+'">'+esc(a[1])+'</span><span class="'+(net>=8&&i===2?"preferred-pole":"")+'">'+esc(a[2])+'</span></div><div class="axis-triple" title="Left / neutral / right"><i style="width:'+l+'%;background:#a76f65"></i><i style="width:'+n+'%;background:var(--neutral)"></i><i style="width:'+r+'%;background:'+m[3]+'"></i></div><div class="axis-percent"><b>'+pct(l)+'</b><span>'+pct(n)+' neutral</span><b>'+pct(r)+'</b></div><p>'+esc(desc)+'</p><details><summary>What both sides mean</summary><p><b>'+esc(a[1])+':</b> '+esc(m[1])+'</p><p><b>'+esc(a[2])+':</b> '+esc(m[2])+'</p></details></article>';
}
function closestAxes(p,focus=[],opposite=false){const vec=vectorFor(result);let list=AXES.filter(a=>vec[a[0]]!=null&&Number.isFinite(p.vector[a[0]])&&(!focus.length||focus.includes(a[0]))).map(a=>{let k=a[0],x=vec[k],y=p.vector[k];return {a,d:Math.abs(x-y),x,y}});list.sort((a,b)=>opposite?b.d-a.d:a.d-b.d);return list.slice(0,3).map(({a,x,y})=>{const side=Math.abs(x)<.08?"Balanced "+AX_META[a[0]][0].toLowerCase():a[x<0?1:2];return side})}
function visualRow(p,i,label=""){if(!p)return "";return '<div class="visual-row">'+infoLink(p,portraitHTML(p,"row-media")+'<div class="visual-row-name">'+(label?'<small>'+esc(label)+'</small>':"")+'<b>'+esc(p.name)+'</b><small>'+esc(p.kind==="fiction"?p.work+" · "+Object.keys(p.vector).filter(k=>vectorFor(result)[k]!=null).length+" shared indicators":profileNote(p).slice(0,80))+'</small></div><div class="visual-row-score"><strong>'+scoreLabel(p)+'</strong><span class="rankbar"><i style="width:'+(p.score??0)+'%"></i></span></div>')+'</div>'}
function sectionHead(title,subtitle="",action=""){return '<div class="visual-section-head"><div><h2>'+esc(title)+'</h2>'+(subtitle?'<p>'+esc(subtitle)+'</p>':"")+'</div>'+action+'</div>'}
function allAction(kind){return rankAction(kind)}
const ARCHETYPES=[
 ["Civic reformer","Civic republicanism","You envision improvement through public institutions, civic responsibility and practical reform.","Civic commonwealth","A society focused on accountable institutions and public service.",0],
 ["Market navigator","Classical liberalism","You value enterprise, individual initiative and rules that let markets function.","Open trading republic","A commercially connected society with private enterprise and predictable rules.",1],
 ["Community builder","Social democracy","You place weight on cooperation, shared institutions and the social conditions for opportunity.","Cooperative federation","A society with public services, strong communities and democratic coordination.",2],
 ["Constitutional guardian","Liberal conservatism","You balance institutional continuity, rights and order, favouring gradual change.","Constitutional republic","A society governed through stable institutions and established civic traditions.",3],
 ["Innovation architect","Technoliberalism","You see innovation, productivity and science as instruments of improving society.","Research commonwealth","A society that invests in science, infrastructure and experimentation.",4],
 ["International mediator","Liberal internationalism","You value diplomacy, open exchange and cooperation across borders.","Connected federation","A society oriented towards cooperation, trade and international institutions.",5],
 ["Steward of continuity","National conservatism","You place importance on sovereignty, national cohesion and cultural continuity.","Sovereign commonwealth","A society built around national institutions and shared cultural continuity.",6],
 ["Economic organiser","Democratic socialism","You put collective economic arrangements and the distribution of resources at the centre.","Social republic","A society with substantial collective ownership and coordinated economic planning.",7]
];
function artStyle(pos){return "--art-x:"+((pos%4)/3*100)+"%;--art-y:"+(Math.floor(pos/4)*100)+"%"}
function archetypes(){let arr=ARCHETYPES.map(a=>({a,score:similarity(result,CATALOG.find(p=>p.kind==="ideology"&&p.name===a[1]))})).sort((a,b)=>b.score-a.score);return {first:arr[0],ally:arr[1],opposite:arr.at(-1)}}
const ARCHETYPE_EMOJI=["🏛️","🧭","🤝","⚖️","💡","🌐","🛡️","⚙️"];
const COUNTRY_EMOJI=["🏛️","⚓","🏘️","🏙️","🔬","🌍","🏰","🏭"];
function narrativeArt(label,title,body,pos,sub=""){
 const country=label==="Ideal society"||label==="Imagined country";
 return '<article class="narrative-card modern-narrative"><div class="narrative-icon"><span aria-hidden="true">'+(country?COUNTRY_EMOJI[pos]:ARCHETYPE_EMOJI[pos])+'</span></div><div class="narrative-text"><small class="narrative-label">'+esc(label)+'</small><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p>'+(sub?'<small>'+esc(sub)+'</small>':"")+'</div></article>';
}
function archetypeCards(){let a=archetypes(),p=a.first.a,b=a.ally.a,c=a.opposite.a;return '<div class="narrative-grid">'+narrativeArt("Your archetype",p[0],p[2],p[5],pct(a.first.score)+" modeled affinity")+narrativeArt("Related archetype",b[0],b[2],b[5],pct(a.ally.score)+" modeled affinity")+narrativeArt("Most different",c[0],c[2],c[5],pct(a.opposite.score)+" modeled affinity")+'</div>'}
const FAMILIES=IDEOLOGY_TREE.map(([family,color])=>[family,CATALOG.filter(p=>p.kind==="ideology"&&p.family===family&&!p.referenceOnly).map(p=>p.name),color]);
function familyScores(){return FAMILIES.map(([name,keys,color])=>({name,color,score:Math.max(...keys.map(k=>similarity(result,byName("ideology",k))))})).sort((a,b)=>b.score-a.score)}
function spectrum(){let f=familyScores();return '<div class="spectrum-grid"><div class="radial-wrap"><canvas id="spectrum-canvas" height="420" width="420" aria-label="Political family affinities"></canvas><div class="radial-center"><b>'+pct(f[0].score)+'</b><span>'+esc(f[0].name)+'</span></div></div><div class="spectrum-list">'+f.map(x=>'<div class="spectrum-line"><div><span class="legend-dot" style="background:'+x.color+'"></span><button class="plain" data-rank="'+esc(JSON.stringify({kind:"ideology",focus:[],filter:"family:"+x.name,title:x.name}))+'" onclick="openRanking(this.dataset.rank)">'+esc(x.name)+'</button><strong>'+pct(x.score)+'</strong></div><span class="spectrum-track"><i style="background:'+x.color+';width:'+x.score+'%"></i></span></div>').join("")+'</div></div>'}
function paintSpectrum(){const c=$("spectrum-canvas");if(!c)return;const ctx=c.getContext("2d");ctx.clearRect(0,0,420,420);const f=FAMILIES.map(([name])=>familyScores().find(x=>x.name===name));f.forEach((v,i)=>{let a=-Math.PI/2+i*2*Math.PI/f.length,b=a+2*Math.PI/f.length-.045;for(const [r,alpha] of [[202,.15],[74+128*v.score/100,1]]){ctx.beginPath();ctx.arc(210,210,r,a+.025,b);ctx.arc(210,210,74,b,a+.025,true);ctx.closePath();ctx.globalAlpha=alpha;ctx.fillStyle=v.color;ctx.fill()}});ctx.globalAlpha=1}
// Vertical compass: civil liberties against security first dominate. Democracy counts less, because a democrat may still want a strong state, and a strong defence reads as authority.
function authorityScore(v){const parts=[["l",.55],["d",.25],["f",-.2]].filter(([k])=>Number.isFinite(v[k]));if(!parts.length)return null;const w=parts.reduce((a,[,x])=>a+Math.abs(x),0);return parts.reduce((a,[k,x])=>a+v[k]*x,0)/w}
// Horizontal compass: left and right are mostly about taxes, transfers, public services and regulation. Ownership counts less, because accepting private firms does not by itself place anyone on the right.
function economicScore(v){const parts=[["x",.4],["m",.4],["p",.2]].filter(([k])=>Number.isFinite(v[k]));if(!parts.length)return null;return parts.reduce((a,[k,w])=>a+v[k]*w,0)/parts.reduce((a,[,w])=>a+w,0)}
function compassCoordinates(r=result){
 const v=vectorFor(r);
 const econ=economicScore(v),lib=authorityScore(v),justice=Number.isFinite(v.j)?v.j:null;
 if(econ===null||(lib===null&&justice===null))return null;
 const clamp=x=>Math.max(0,Math.min(1,x));
 return {x:clamp(.5+.46*econ),y:clamp(.5+.299*(lib??0)-.28*(justice??0))};
}
function visualCompass(){
 const c=compassCoordinates();
 if(!c)return '<p class="muted">Not enough measured economic and institutional values for a compass position.</p>';
 return '<div class="compass-shell"><div class="compass-label top">Authority</div><div class="compass-label left">Left</div><div class="compass-plot"><span aria-label="Your position" class="compass-marker" style="left:'+Math.max(3,Math.min(97,c.x*100))+'%;top:'+Math.max(3,Math.min(97,c.y*100))+'%"></span></div><div class="compass-label right">Right</div><div class="compass-label bottom">Liberty</div></div><p class="muted">Redistribution, regulation and public services, and to a lesser degree ownership, horizontally; civil liberties, democracy and criminal justice vertically.</p>';
}
// A three-corner view of the classic compass, omitting the lower-left green quadrant.
const POLITICAL_TRIANGLE_CORNERS=[
 {name:"Equality",detail:"Economic equality",color:"#c96866",point:[25,218]},
 {name:"Authority",detail:"Concentrated authority",color:"#5b91bd",point:[160,30]},
 {name:"Liberty",detail:"Individual liberty",color:"#c2a145",point:[295,218]}
];
function compassTriangleWeights(c){
 const {x,y}=c;
 const raw=[(1-x)*(1-y),x*(1-y),x*y],sum=raw.reduce((a,b)=>a+b,0);
 return sum>1e-10?raw.map(v=>v/sum):[.5,0,.5];
}
function politicalTriangleModel(r=result){
 const c=compassCoordinates(r);if(!c)return null;
 const weights=compassTriangleWeights(c),points=POLITICAL_TRIANGLE_CORNERS.map(p=>p.point);
 const marker=points.reduce((p,d,i)=>[p[0]+weights[i]*d[0],p[1]+weights[i]*d[1]],[0,0]);
 const alignment=weights.map((weight,i)=>({weight,...POLITICAL_TRIANGLE_CORNERS[i]})).sort((a,b)=>b.weight-a.weight);
 return {marker,points,weights,alignment,omitted:(1-c.x)*c.y};
}
function politicalTriangle(){
 const t=politicalTriangleModel();if(!t)return '<p class="muted">Not enough measured values for this projection.</p>';
 const [x,y]=t.marker,pts=t.points.map(p=>p.join(",")).join(" ");
 const [left,top,right]=t.points,mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],center=[160,(218+218+30)/3];
 const lines=[.2,.4,.6,.8].map(q=>{
  const [a,b,c]=t.points,lerp=(p,r)=>[p[0]+q*(r[0]-p[0]),p[1]+q*(r[1]-p[1])].join(",");
  return '<path d="M'+lerp(a,b)+' L'+lerp(a,c)+' M'+lerp(b,a)+' L'+lerp(b,c)+' M'+lerp(c,a)+' L'+lerp(c,b)+'" fill="none" stroke="#435361" stroke-opacity=".23" stroke-width=".8"/>';
 }).join("");
 const regions=POLITICAL_TRIANGLE_CORNERS.map((p,i)=>{
  const a=p.point,b=t.points[(i+1)%3],c=t.points[(i+2)%3];
  return '<polygon points="'+[a,mid(a,b),center,mid(a,c)].map(v=>v.join(",")).join(" ")+'" fill="'+p.color+'" opacity=".65"/>';
 }).join("");
 const [primary,ally,opposite]=t.alignment,balanced=primary.weight-opposite.weight<.065,tied=ally.weight-opposite.weight<.045;
 const alignment=balanced?'<b>Balanced alignment</b><p>All three corners are almost equally distant in this projection.</p>':tied?'<b>Nearest corner: '+esc(primary.name)+'</b><p>The other two corners are too close to distinguish a clear secondary alignment.</p>':'<b>Alliance pattern</b><div class="triangle-alignment-row"><span style="--corner:'+primary.color+'">'+esc(primary.name)+'</span><i>+</i><span style="--corner:'+ally.color+'">'+esc(ally.name)+'</span></div><div class="triangle-opposes"><small>Opposing corner</small> <span style="--corner:'+opposite.color+'">'+esc(opposite.name)+'</span></div>';
 return '<svg class="political-triangle-svg" viewBox="0 0 320 257" role="img" aria-label="Three-corner political compass: equality, authority and liberty"><polygon points="'+pts+'" fill="#eee7d9" stroke="var(--line)" stroke-width="1"/>'+regions+'<polygon points="'+[mid(left,top),mid(top,right),mid(right,left)].map(p=>p.join(",")).join(" ")+'" fill="#fff" opacity=".38"/>'+lines+'<rect x="'+(x-6).toFixed(2)+'" y="'+(y-6).toFixed(2)+'" width="12" height="12" rx="2" fill="#243f55" stroke="white" stroke-width="1.7"/><text class="corner-label" x="160" y="16" text-anchor="middle">Authority</text><text class="corner-label" x="11" y="239" text-anchor="start">Equality</text><text class="corner-label" x="309" y="239" text-anchor="end">Liberty</text></svg><div class="triangle-alignment">'+alignment+'<small>Relative corner proximity; not an endorsement or a prediction of real alliances.</small></div><p class="muted">The green quadrant of the classic compass is omitted and the remaining three weights are normalised. This is a relative projection of the same answers, not a separate measurement.</p>';
}
function compassPair(){return '<div class="compass-pair"><article><h3>Classic compass</h3>'+visualCompass()+'</article><article><h3>Three-corner compass</h3>'+politicalTriangle()+'</article></div>'}
function profileFeature(p,label){return infoLink(p,portraitHTML(p,"feature-photo")+'<div class="feature-copy"><small>'+esc(label)+'</small><strong class="featured-percent">'+scoreLabel(p)+'</strong><h3>'+esc(p.name)+'</h3><p>'+esc(profileNote(p))+'</p></div>',"profile-feature")}
function countryGroup(kind,label){const list=rank(result,kind);if(!list.length)return "";const top=list[0];return '<article class="geo-group"><div class="geo-top">'+infoLink(top,portraitHTML(top,"country-big")+'<div><small>'+esc(label)+'</small><h3>'+esc(top.name)+'</h3><b>'+scoreLabel(top)+'</b></div>')+'</div><div class="geo-dims">'+[["Institutions",FOCUS[0][1]],["Society",FOCUS[1][1]],["Economy",FOCUS[2][1]]].map(([label,keys])=>visualRow(rank(result,kind,keys)[0],0,label)).join("")+'</div></article>'}
function distantChips(kind,n=3){return rank(result,kind).slice(-n).reverse().map(p=>infoLink(p,esc(p.name)+" · "+scoreLabel(p),"distance-chip")).join("")}
function visualWorld(){return '<div class="world-grid"><div class="map-area"><canvas id="world-canvas" width="960" height="480" aria-label="Model-based compatibility map"></canvas><span id="map-status" class="muted">Loading geographic map…</span><div class="map-legend"><span>Lower affinity</span><i></i><span>Higher affinity</span><span class="map-unmodelled">Unmodelled</span></div><p class="muted">Only countries in the comparison catalog are coloured. Borders are Natural Earth reference geography, not a political statement.</p></div><div class="world-leaders">'+sectionHead("Present-day countries","Top 5 overall",rankAction("country"))+rankingPreview("country")+'</div></div>'}
let worldTopology=null,worldFetch=null;
const MAP_NAMES={"United States of America":"United States","Czech Republic":"Czechia","South Korea":"South Korea","Korea":"South Korea","Taiwan":"Taiwan","United Kingdom":"United Kingdom","Russian Federation":"Russia"};
function paintWorld(){const c=$("world-canvas");if(!c)return;let ctx=c.getContext("2d");ctx.clearRect(0,0,960,480);if(!worldTopology){if(!worldFetch)worldFetch=fetch("https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json",{referrerPolicy:"no-referrer"}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(t=>{worldTopology=t;paintWorld()}).catch(()=>{if($("map-status"))$("map-status").textContent="Map data unavailable. The country ranking remains available."});return}
 const palette=reportPalette(result),t=worldTopology, scores=new Map(rank(result,"country").map(p=>[p.name,p.score]));const arcs=t.arcs.map(a=>{let x=0,y=0;return a.map(([dx,dy])=>{x+=dx;y+=dy;return [x*t.transform.scale[0]+t.transform.translate[0],y*t.transform.scale[1]+t.transform.translate[1]]})});
 // Rings that cross the 180° meridian (Russia's Chukotka, Fiji) are unwrapped into continuous longitudes and drawn on both edges, so they no longer leave lines across the map.
 const ringPoints=r=>{const out=[];r.forEach(n=>{const pts=n<0?[...arcs[~n]].reverse():arcs[n];for(const [lon,lat] of pts){let L=lon;if(out.length){const prev=out[out.length-1][0];while(L-prev>180)L-=360;while(prev-L>180)L+=360}out.push([L,lat])}});return out};
 const ring=(r)=>{const pts=ringPoints(r),lons=pts.map(p=>p[0]),shifts=[0];if(Math.max(...lons)>180)shifts.push(-360);if(Math.min(...lons)<-180)shifts.push(360);for(const sh of shifts){pts.forEach(([lon,lat],i)=>{const xx=18+(lon+sh+180)/360*924,yy=12+(85-lat)/150*445;if(i===0)ctx.moveTo(xx,yy);else ctx.lineTo(xx,yy)});ctx.closePath()}};
 ctx.save();ctx.beginPath();ctx.rect(18,0,924,480);ctx.clip();
 const geoms=t.objects.countries.geometries;ctx.lineWidth=.55;
 for(const g of geoms){const name=g.properties?.name;if(name==="Antarctica")continue;const score=scores.get(MAP_NAMES[name]||name);let z=score==null?null:Math.max(0,Math.min(1,(score-35)/65));ctx.fillStyle=z==null?"#dce2e0":mixHex(palette.base,"#f1f1ec",1-z);ctx.strokeStyle="#f8faf6";ctx.beginPath();const polys=g.type==="Polygon"?[g.arcs]:g.arcs;for(const poly of polys)for(const r of poly)ring(r);ctx.fill("evenodd");ctx.stroke()}
 ctx.restore();
 if($("map-status"))$("map-status").textContent="";
}
function tabAction(tab,label="Explore"){return '<button class="plain text-link" onclick="switchTab(\''+tab+'\')">'+esc(label)+' →</button>'}
function previewRankBlock(kind,title,filter="",n=3){return '<div class="overview-rank-block"><h3>'+esc(title)+'</h3>'+rankingPreview(kind,[],filter,n)+'</div>'}
function overviewAxis(a){return displayAxis(a,false).replace('class="axis-detail','class="axis-detail overview-axis-card')}
function overviewStrategy(){
 return '<section class="card section overview-strategy">'+sectionHead("Policy strategies","Your leading policy model in each area.",tabAction("strategy","Explore strategy"))+'<div class="strategy-preview-grid">'+STRATEGY_MODELS.map((g,i)=>{const best=strategyRank(result,g)[0];return '<button class="strategy-preview-card" onclick="openStrategy('+i+')"><small>'+esc(g[0])+'</small>'+(best?'<div class="strategy-preview-title"><b>'+esc(best.name)+'</b><strong>'+pct(best.score)+'</strong></div><p>'+esc(best.description)+'</p><span>'+best.coverage+' / '+best.total+' dimensions compared'+(best.coverage<best.total?' · provisional':'')+'</span>'+(()=>{const rs=strategyRank(result,g),far=rs.length>1?rs.at(-1):null;return far?'<div class="strategy-preview-opposite"><small>Most different</small><span>'+esc(far.name)+'</span><em>'+pct(far.score)+'</em></div>':""})():'<b>Not enough measured answers</b><span>Complete more questions to compare this policy area.</span>')+'</button>'}).join("")+'</div></section>';
}
function oppositeDoctrineHTML(rs){const far=rs.length>1?rs.at(-1):null;if(!far)return "";return '<div class="opposite-doctrine"><small class="tag-label">Most different doctrine</small><div class="opposite-doctrine-title"><b>'+esc(far.name)+'</b><strong>'+pct(far.score)+'</strong></div><p>'+esc(far.description)+'</p></div>'}
function openStrategy(i){switchTab("strategy");const el=$("strategy-"+i);if(el)el.scrollIntoView({block:"start",behavior:"smooth"})}
function overviewCabinet(){return '<section class="card section">'+sectionHead("Ideal cabinet","Highest role-specific affinities, not qualifications for office.",tabAction("government","Full cabinet"))+'<div class="overview-cabinet-grid">'+cabinetSelections().map(({seat,preferred})=>infoLink(preferred,portraitHTML(preferred,"cabinet-preview-photo")+'<div><small>'+esc(seat)+'</small><b>'+esc(preferred.name)+'</b></div><strong>'+scoreLabel(preferred)+'</strong>',"cabinet-preview")).join("")+'</div></section>'}
function overviewHistory(){return '<section class="card section">'+sectionHead("Ideas through history","Closest available model from each era.",tabAction("history","Full history"))+'<div class="overview-history-grid">'+historyMatches().map(({label,records})=>'<article class="overview-history-era"><small>'+esc(label)+'</small>'+(records.length?visualRow(records[0],0):'<p class="muted">No comparable reference.</p>')+'</article>').join("")+'</div></section>'}
function overviewCompare(){
 const models=["ideology","person","country"].map(k=>rank(result,k)[0]).filter(p=>p&&Number.isFinite(p.score));
 return '<section class="card section">'+sectionHead("Compare profiles","Largest differences from your closest matches.",tabAction("compare","Compare any profile"))+'<div class="overview-compare-grid">'+models.map(p=>{const e=ideologicalEvidence(result,p);return '<article class="overview-compare-card"><div class="comparison-card-title">'+portraitHTML(p,"compare-preview-photo")+'<div><small>'+esc(CATEGORY_NAMES[p.kind])+'</small><h4>'+esc(p.name)+'</h4></div><strong>'+scoreLabel(p)+'</strong></div>'+(e.different.length?'<ul>'+e.different.map(d=>'<li><b>'+esc(d.axis)+'</b><span>'+esc(d.text)+'</span></li>').join("")+'</ul>':'<p class="muted">No substantial differences measured.</p>')+'<button class="plain text-link" onclick="openComparison('+profileIndex(p)+')">Compare values →</button></article>'}).join("")+'</div></section>';
}
function visualOverview(){
 const model=ideologyTreeModel(),ideology=model.best,person=rank(result,"person")[0];
 const books=BOOKS.map(([author,title,year])=>{const p=byName("person",author);return {p,author,title,year,score:p?similarity(result,p):null}}).filter(x=>Number.isFinite(x.score)).sort((a,b)=>b.score-a.score).slice(0,3);
 return '<section class="atlas-intro"><div class="atlas-main"><span class="report-kicker">'+esc(ideology.family+" / "+ideology.branch)+' · '+scoreLabel(ideology)+' affinity</span><h2>'+esc(identityName(result,ideology))+'</h2><p class="shade-description">'+esc(shadeIntro(ideology))+'</p>'+lowMatchNote(ideology)+supportedTraitTags(result)+'<button class="inverse-button" onclick="switchTab(\'ideology\')">Explore ideology →</button></div><div class="atlas-person">'+profileFeature(person,"Closest real-world personality")+tabAction("personalities","Personalities")+'</div><div class="atlas-flag">'+flagCard()+'</div></section>'+
 '<section class="card section overview-values">'+sectionHead("Your values",measuredMain(result).length+" of "+MAIN_AXES.length+" core political axes measured.",tabAction("axes","All values"))+'<div class="overview-axis-groups">'+groupedAxesHTML(overviewAxis,"overview-axis-list")+'</div></section>'+overviewStrategy()+
 '<section class="card section compass-full">'+sectionHead("Political compasses","Classic axes and a three-corner view without the green quadrant.",tabAction("axes","Explore values"))+compassPair()+'</section>'+
 ideologyNetwork(true)+overviewPhilosophy()+
 '<section class="card section world-compatibility">'+sectionHead("Countries & regions","Present-day, historical and regional compatibility.",tabAction("countries","Countries"))+visualWorld()+'<div class="two section">'+previewRankBlock("regime","Historical states","",3)+previewRankBlock("region","Regions","",3)+'</div></section>'+
 '<section class="card section">'+sectionHead("Personalities","Real people and separate story-based character comparisons.",tabAction("personalities","Personalities"))+'<div class="three">'+previewRankBlock("person","Contemporary","modern",3)+previewRankBlock("person","Historical","historical",3)+previewRankBlock("fiction","Fictional characters","",3)+'</div></section>'+
 '<section class="card section">'+sectionHead("Political parties","Current and historical political organisations.",tabAction("parties","Parties"))+'<div class="two">'+previewRankBlock("party","Current parties","",3)+previewRankBlock("historicparty","Historical parties","",3)+'</div></section>'+
 '<section class="section overview-archetypes">'+sectionHead("Political archetype","Your archetype, closest ally and counterpart.",tabAction("archetype","Explore archetypes"))+archetypeCards()+'</section>'+
 overviewCabinet()+overviewHistory()+
 '<section class="card section">'+sectionHead("Books to explore","Authors whose modeled positions are similar.",tabAction("books","Reading"))+'<div class="three">'+books.map(b=>'<div class="overview-book"><small>'+esc(b.author)+'</small><b>'+esc(b.title)+'</b><span>'+pct(b.score)+' author affinity</span></div>').join("")+'</div></section>'+
 overviewCompare()+'<div class="method-strip">Affinities use editorial reference vectors, not polling or scientific measurements. <button class="plain text-link" onclick="about()">Read methodology →</button></div>';
}
function personalitiesPage(){const people=rank(result,"person"),modern=people.find(p=>MODERN_PEOPLE.has(p.name)),historical=people.find(p=>!MODERN_PEOPLE.has(p.name));const dims=[["Political institutions",FOCUS[0][1]],["Social values",FOCUS[1][1]],["Economic values",FOCUS[2][1]]];const fictional=filteredRanking({kind:"fiction",focus:[]});return sectionHead("Personalities","Contemporary and historical figures, followed by separate fictional character interpretations.")+'<div class="people-features">'+(modern?profileFeature(modern,"Closest contemporary personality"):"")+(historical?profileFeature(historical,"Closest historical personality"):"")+'</div><div class="two section">'+rankingCard("person","Contemporary personalities",[],"modern",5)+rankingCard("person","Historical personalities",[],"historical",5)+'</div><section class="section">'+sectionHead("Similarities by dimension","Only shared measured positions in the selected area are compared.")+'<div class="three">'+dims.map(([label,keys])=>rankingCard("person",label,keys,"",3)).join("")+'</div></section><section class="card section">'+sectionHead("Fictional characters","Heroes and morally complex characters from books, films and television. Partial story-based interpretations, not inferred full ideologies.",rankAction("fiction"))+(fictional.length?'<div class="fiction-feature-grid">'+fictional.slice(0,6).map(p=>infoLink(p,'<div class="fiction-feature-top">'+portraitHTML(p,"fiction-feature-icon")+'<strong>'+scoreLabel(p)+'</strong></div><h3>'+esc(p.name)+'</h3><small>'+esc(p.work)+'</small><p>'+esc(p.description)+'</p><span class="muted small">'+Object.keys(p.vector).filter(k=>vectorFor(result)[k]!=null).length+' shared indicators</span>',"fiction-feature-card")).join("")+'</div>':'<p class="muted">At least four shared measured dimensions are needed to compare a fictional character.</p>')+'<p class="muted section">Fictional scores should not be compared directly to real-world personality scores. Unknown positions are omitted, and the portrayals are editorial interpretations, not canonical political platforms.</p></section><div class="distance-box"><div class="section-title"><h3>Most different real personalities</h3>'+rankAction("person",[],"","See ranking","furthest","Most different personalities")+'</div>'+distantChips("person")+'</div>'}
function partiesPage(){const party=rank(result,"party")[0],historic=rank(result,"historicparty")[0],dims=[["Political institutions",FOCUS[0][1]],["Social values",FOCUS[1][1]],["Economic values",FOCUS[2][1]]];return sectionHead("Political parties","Comparisons across countries and eras, not voting recommendations.")+'<div class="people-features">'+profileFeature(party,"Closest current party")+profileFeature(historic,"Closest historical party")+'</div><div class="two section">'+rankingCard("party","Current parties",[],"",5)+rankingCard("historicparty","Historical parties",[],"",5)+'</div><section class="section">'+sectionHead("Current parties by dimension","Compare only the measured positions within each area.")+'<div class="three">'+dims.map(([label,keys])=>rankingCard("party",label,keys,"",3)).join("")+'</div></section><section class="section">'+sectionHead("Historical parties by dimension","Historical models remain illustrative.")+'<div class="three">'+dims.map(([label,keys])=>rankingCard("historicparty",label,keys,"",3)).join("")+'</div></section><div class="distance-box"><div class="section-title"><h3>Most different parties</h3>'+rankAction("party",[],"","See ranking","furthest","Most different current parties")+'</div>'+distantChips("party")+'</div><div class="distance-box"><div class="section-title"><h3>Most different historical parties</h3>'+rankAction("historicparty",[],"","See ranking","furthest","Most different historical parties")+'</div>'+distantChips("historicparty")+'</div>'}
function archetypePage(){return sectionHead("Political archetypes","Symbolic interpretations, not additional ideological measurements.")+archetypeCards()+'<section class="card section"><p>For political families, branches and measured layers rather than symbolic interpretations, open '+tabAction("ideology","Ideology")+'.</p></section>'}
function axesPage(){return '<section class="card section compass-full">'+sectionHead("Political compasses","Classic axes and a three-corner view without the green quadrant.")+compassPair()+'</section>'+visualAxes()}

function visualAxes(){return '<div class="card">'+sectionHead("Your "+MAIN_AXES.length+" core political axes","Broad tendencies ordered by theme. More specific policy answers refine the Strategy section.")+groupedAxesHTML(a=>displayAxis(a),"axis-details-grid")+'</div>'+'<div class="card section">'+sectionHead("How your positions interact","These pairs can coexist; they are not contradictions.")+'<details><summary>Show detailed policy comparisons</summary>'+tensions()+'</details></div>'}
function visualReading(){const ranked=BOOKS.map(([author,title,year])=>{const p=byName("person",author);return {p,author,title,year,score:p?similarity(result,p):null}}).filter(x=>x.score!==null).sort((a,b)=>b.score-a.score);return sectionHead("Books to explore","Reading by the catalog’s closest authors. The book’s actual argument is not separately scored.")+'<div class="book-grid">'+ranked.slice(0,12).map((b,i)=>'<article class="book-card"><div class="book-top">'+portraitHTML(b.p,"book-photo")+'<div><small>Author affinity</small><strong>'+pct(b.score)+'</strong><b>'+esc(b.author)+'</b></div></div><div class="book-body"><span class="book-mark">▤</span><h3>'+esc(b.title)+'</h3><p>'+b.year+'</p><a class="secondary" target="_blank" rel="noopener noreferrer" href="https://openlibrary.org/search?q='+encodeURIComponent(b.title+" "+b.author)+'">Find book ↗</a></div></article>').join("")+'</div><details class="card section"><summary>Books that may challenge your perspective</summary>'+ranked.slice(-5).reverse().map(b=>'<p><b>'+esc(b.title)+'</b> · '+esc(b.author)+'</p>').join("")+'</details>'}
function visualProfile(p,focus=[]){const score=similarity(result,p,focus),desc=profileNote(p),same=closestAxes(p,focus),diff=closestAxes(p,focus,true);return '<div class="detail-profile">'+portraitHTML(p,"dialog-photo")+'<div><small>'+esc(CATEGORY_NAMES[p.kind]||p.kind)+'</small><h2>'+esc(p.name)+'</h2><strong>'+(Number.isFinite(score)?pct(score):'Not measured')+(focus.length?' thematic affinity':' overall affinity')+'</strong><p>'+esc(desc)+'</p></div></div><div class="detail-why"><h3>Why this match?</h3><p>Closest dimensions in the editorial model: '+same.map(esc).join(", ")+'. Largest differences are on: '+diff.map(esc).join(", ")+'.</p><p class="muted">Similarity measures modeled responses, not personal agreement with every action. Compared on '+AXES.filter(a=>vectorFor(result)[a[0]]!=null&&Number.isFinite(p.vector[a[0]])&&(!focus.length||focus.includes(a[0]))).length+' shared measured dimensions.</p>'+(p.kind==="fiction"?'<p class="muted">This is a selective interpretation of themes depicted in the story, not a complete political platform or endorsement. At least four shared dimensions are required for an overall score.</p>':"")+(p.kind==="person"?'<a href="'+esc(photoSource(p))+'" target="_blank" rel="noopener">Portrait attribution / public biography ↗</a>':"")+'</div><details class="profile-compare" '+(focus.length?'open':'')+'><summary>Compare measured axes</summary>'+comparisonHtml(p,focus)+'</details>'}
function afterVisualRender(){loadPortraits();paintSpectrum();paintWorld()}

function genericDemo(){const r={axis:{c:[24,55],j:[37,35],s:[47,27],b:[63,18],p:[18,72],m:[27,52],x:[38,40],e:[30,56],t:[9,78],g:[32,48],d:[12,79],l:[29,57],i:[54,31],f:[24,63],v:[43,35],w:[18,74],r:[14,73],k:[15,76],u:[18,72],a:[55,29],q:[13,78],n:[19,68],h:[20,70],o:[52,28],aid:[5,90],defend:[22,64],dem:[10,82],ideodip:[15,75],regime:[76,12],interest:[89,4],sanction:[12,79],depend:[8,85],source:[78,12],defindustry:[4,91],criticaltech:[8,87],energy:[21,74],food:[44,43],consumer:[81,10]},bonus:{civilservice:.67,sectortax:.67,invrelief:.67,tariffcut:.67,ethutil:.42,ethrawls:.83,ethrights:.67,ethharm:.5,ethtrad:.33,irreal:.42,irinst:.83,irconstr:.58,irpower:.33,irengl:.67,irmarx:.33,irfem:.5,defallies:.33,defunion:.67,politappoint:.33,overthrow:.67,srcfood:.83,srcenergy:.17,srcdef:.17,srctech:.17,cmarket:.83,allytariff:.17,mona:.15,anar:.05,techgov:.48,directdem:.62,presexec:.25,nuclearweapons:.7,nuclearenergy:.75,femi:.75,vega:.6,sscrim:0,ssmoral:.17,x_ssm:.83,x_gendrec:.67,transsport:.33,x_abortion:.83,x_assisted:.67,cannabis:.67,drugdecrim:.5,eqopp:.72},mode:"demo",questionnaire:20,answered:null};openResult(r)}
function visualFooter(){return '<p class="visual-footnote">Political affinities are illustrative estimates. Country flags from Flagpedia, portraits from Wikimedia Commons, world map from Natural Earth / world-atlas, and symbolic archetype icons. Fictional characters use partial story-based models.</p>'}
function showLegacyImport(){const el=$("import-url");if(el)el.focus()}
function importTwelve(){try{const u=new URL($("import-twelve").value.trim()),params=u.searchParams, mappings={est:["g",true],rep:["d",false],pod:["l",true],imi:["i",true],dip:["f",false],int:["b",true],eco:["p",true],con:["m",true],com:["w",true],rel:["r",false],mor:["s",true],tec:["k",false]};const axis={};for(const [key,[k,reverse]] of Object.entries(mappings)){if(!params.has(key))throw Error("The link is missing the "+key+" score.");let n=Number(params.get(key));if(!Number.isFinite(n)||n<0||n>100)throw Error("Invalid score");n=Math.round(n);axis[k]=reverse?[n,100-n]:[100-n,n]}let bonus={},mode="12axes crosswalk";if($("combine-import")?.checked){const prior=read("saved",[]).find(x=>validResult(x)&&LEGACY_KEYS.every(k=>x.axis[k])&&x.mode!=="12axes crosswalk");if(!prior)throw Error("Import or complete PolitiScales first, then combine the results.");for(const k of LEGACY_KEYS)axis[k]=[...prior.axis[k]];bonus=prior.bonus||{};mode="combined imports"}const r={axis,bonus,mode,answered:null};recordResult(r);openResult(r)}catch(e){$("import-twelve-error").textContent=e.message||"Paste a complete 12axes result URL."}}

function exportLoad(url){return new Promise(resolve=>{if(!url)return resolve(null);const im=new Image();let done=false;const finish=v=>{if(!done){done=true;resolve(v)}};if(/^https?:/.test(url))im.crossOrigin="anonymous";im.onload=()=>finish(im);im.onerror=()=>finish(null);im.src=url;setTimeout(()=>finish(null),3000)})}
function drawCover(ctx,im,x,y,w,h){if(!im)return;const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;const scale=Math.max(w/iw,h/ih),sw=w/scale,sh=h/scale;ctx.drawImage(im,(iw-sw)/2,Math.max(0,(ih-sh)*.32),sw,sh,x,y,w,h)}
async function saveAtlasImage(){
 // A shareable one-page summary drawn on a canvas: header with ideology, government form and flag; values as two-pole scales;
 // closest matches, compass and strategies in the middle; countries, personalities and party on the right.
 const R=result,status=$("share-status");if(status)status.textContent="Preparing the result image…";
 const ranked=rank(R,"ideology"),lead=baseIdeology(R,ranked),ideos=[lead,...ranked.filter(p=>p!==lead)].slice(0,4),person=rank(R,"person")[0],people=rank(R,"person").slice(1,4),party=rank(R,"party")[0],places=[rank(R,"country")[0],rank(R,"regime")[0],rank(R,"region")[0]].filter(Boolean);
 const fam=CATALOG.find(p=>p.kind==="ideology"&&p.name===ideos[0].name)?.family||"",gov=governmentForm(R),arch=archetypes(),pal=reportPalette(R);
 const groups=MAIN_GROUPS.map(([label,keys])=>[label,keys.map(mainAxisSpec).filter(a=>mainPair(R,a[0]))]).filter(([,a])=>a.length);
 const strategies=STRATEGY_MODELS.map(g=>[g[0],strategyRank(R,g)[0]]).filter(([,b])=>b);
 const psrc=p=>p&&PORTRAITS.get(BIO_NAMES[p.name]||p.name)?.src,flagurl=p=>p&&(historyFlagUrl(p)||(flagCode(p)?"https://flagcdn.com/w320/"+flagCode(p)+".png":null)),logo=p=>p&&typeof PARTY_WIKI!=="undefined"&&PORTRAITS.get(PARTY_WIKI[p.name])?.src;
 const [heroImg,partyLogo,partyFlag,...more]=await Promise.all([exportLoad(psrc(person)),exportLoad(logo(party)),exportLoad(flagurl(party)),...places.map(p=>exportLoad(flagurl(p))),...people.map(p=>exportLoad(psrc(p)))]);
 const placeImgs=more.slice(0,places.length),peopleImgs=more.slice(places.length);
 const W=1600,M=28,G=16,colA=520,colB=500,colC=W-2*M-colA-colB-2*G,xA=M,xB=xA+colA+G,xC=xB+colB+G,top=M+214+G;
 const rowH=46,headH=44,valuesH=92+groups.reduce((n,[,a])=>n+headH+a.length*rowH,0)+8;
 const H=Math.max(top+valuesH,top+1180)+58;
 const c=document.createElement("canvas");c.width=W;c.height=H;const ctx=c.getContext("2d");
 const ink=pal.deep,paper="#fbfaf5",sub="#5c6b70",line="#e2e5e1",font="Inter,system-ui,-apple-system,Segoe UI,sans-serif";
 const rect=(x,y,w,h,col,r=14)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=col;ctx.fill()};
 const text=(s,x,y,sz,col=ink,wt=500,max,align="left")=>{ctx.fillStyle=col;ctx.textAlign=align;ctx.font=wt+" "+sz+"px "+font;ctx.fillText(String(s),x,y,max);ctx.textAlign="left"};
 const lines=(s,width,sz,wt=500)=>{ctx.font=wt+" "+sz+"px "+font;const out=[];let l="";for(const w of String(s).split(/\s+/)){const n=l?l+" "+w:w;if(ctx.measureText(n).width>width&&l){out.push(l);l=w}else l=n}if(l)out.push(l);return out};
 const wrap=(s,x,y,width,sz,col=sub,max=3,wt=500,lh=1.3)=>{let ls=lines(s,width,sz,wt);if(ls.length>max){ls=ls.slice(0,max);ls[max-1]=ls[max-1].replace(/\s*\S*$/,"")+"…"}ls.forEach((l,i)=>text(l,x,y+i*sz*lh,sz,col,wt));return ls.length*sz*lh};
 const card=(x,y,w,h,title,dark)=>{rect(x,y,w,h,dark?(pal.hero||ink):paper,16);if(!dark){ctx.fillStyle=pal.accent;ctx.beginPath();ctx.roundRect(x,y,w,5,[16,16,0,0]);ctx.fill()}if(title)text(title.toUpperCase(),x+22,y+34,13,dark?pal.light:pal.accent,700)};
 const initials=n=>n.split(/\s+/).filter(w=>/^[A-ZÀ-Ž]/.test(w)).map(w=>w[0]).slice(0,2).join("");
 const fitImage=(im,x,y,w,h,bg="#e6ebe8")=>{rect(x,y,w,h,bg,10);if(!im)return false;const sc=Math.min(w/im.naturalWidth,h/im.naturalHeight),dw=im.naturalWidth*sc,dh=im.naturalHeight*sc;ctx.drawImage(im,x+(w-dw)/2,y+(h-dh)/2,dw,dh);return true};
 const photo=(im,name,x,y,w,h)=>{ctx.save();ctx.beginPath();ctx.roundRect(x,y,w,h,10);ctx.clip();if(im)drawCover(ctx,im,x,y,w,h);else{ctx.fillStyle="#dfe6e3";ctx.fillRect(x,y,w,h);text(initials(name),x+w/2,y+h/2+Math.min(w,h)*.14,Math.min(w,h)*.36,pal.accent,800,undefined,"center")}ctx.restore()};
 // The whole image takes the colours of the resulting ideology family, as the report does.
 const bgGrad=ctx.createLinearGradient(0,0,0,H);bgGrad.addColorStop(0,pal.soft||"#eef2f0");bgGrad.addColorStop(1,mixHex(pal.soft||"#eef2f0",pal.light||"#c9d3d0",.35));ctx.fillStyle=bgGrad;ctx.fillRect(0,0,W,H);
 // Header
 {const hg=ctx.createLinearGradient(M,M,W-M,M+214);hg.addColorStop(0,pal.heroTop||ink);hg.addColorStop(1,pal.hero||ink);rect(M,M,W-2*M,214,hg,20)}
 text("poli",M+34,M+44,22,"#fff",800);ctx.font="800 22px "+font;const pw=ctx.measureText("poli").width;text("/",M+34+pw+5,M+44,22,pal.light||"#3fb58e",800);text("scale",M+34+pw+22,M+44,22,"#cfd9de",500);
 text(identityName(R,ideos[0]),M+34,M+112,50,"#fff",800,W-2*M-420);
 text((fam?fam+" · ":"")+pct(ideos[0].score)+" affinity · "+measuredMain(R).length+" values measured",M+34,M+148,20,"#c9d6de",500,W-2*M-420);
 let chipX=M+34;for(const t of [gov.title,...(gov.parts||[]).slice(0,2),arch.first.a[0]]){ctx.font="600 15px "+font;const w=ctx.measureText(t).width+26;rect(chipX,M+166,w,32,"rgba(255,255,255,.12)",16);text(t,chipX+13,M+187,15,"#fff",600);chipX+=w+8;if(chipX>W-2*M-430)break}
 const flag=document.createElement("canvas");flag.width=512;flag.height=256;const norms=Object.fromEntries(Object.entries(R.axis).map(([k,a])=>[k,a.map(n=>n/100)]));const made=makeFlag(flag,norms,R.bonus);
 ctx.save();ctx.beginPath();ctx.roundRect(W-M-34-320,M+24,320,160,8);ctx.clip();ctx.drawImage(flag,W-M-34-320,M+24,320,160);ctx.restore();
 text(made.slogan,W-M-34-160,M+206,17,"#fff",700,320,"center");
 // Column A: values
 card(xA,top,colA,valuesH,"Your values");text("Where you stand between the two poles of each value",xA+22,top+58,14,sub);
 let y=top+82;for(const [label,axs] of groups){text(label,xA+22,y+22,14,pal.accent,700);ctx.fillStyle=line;ctx.fillRect(xA+22,y+30,colA-44,1);y+=headH;
  for(const a of axs){const [l,r]=mainPair(R,a[0]),m=AX_META[a[0]]||[a[0],"","","#777","•"],net=(r-l)/100,bal=Math.abs(r-l)<8,pole=bal?"Balanced":(net>0?a[2]:a[1]);
   rect(xA+22,y+4,30,30,m[3],8);text(m[4],xA+37,y+25,15,"#fff",700,undefined,"center");
   text(pole,xA+64,y+18,16,ink,700,236);text(m[0],xA+64,y+36,12,sub,500,236);
   const tx=xA+300,tw=136,ty=y+19;rect(tx,ty-3,tw,6,"#e4e8e5",3);ctx.fillStyle="#b8c2bd";ctx.fillRect(tx+tw/2-.5,ty-8,1,16);
   const px=tx+tw/2+net*tw/2;ctx.fillStyle=m[3];ctx.fillRect(Math.min(px,tx+tw/2),ty-3,Math.abs(px-tx-tw/2),6);ctx.beginPath();ctx.arc(px,ty,7,0,7);ctx.fillStyle=m[3];ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle="#fff";ctx.stroke();
   text(bal?"–":pct(Math.abs(r-l)),xA+colA-22,y+24,15,ink,700,undefined,"right");y+=rowH}}
 // Column B: closest personality, ideologies, compass, strategies
 let yB=top;card(xB,yB,colB,236,"Closest personality",true);photo(heroImg,person.name,xB+22,yB+52,138,162);
 text(pct(person.score),xB+178,yB+96,40,"#fff",800);const nh=wrap(person.name,xB+178,yB+130,colB-200,22,"#fff",2,700);wrap(profileNote(person),xB+178,yB+134+nh,colB-200,14,"#c9d6de",3);yB+=236+G;
 card(xB,yB,colB,210,"Closest ideologies");ranked.slice(0,4).forEach((p,i)=>{const yy=yB+66+i*36;text(p.name,xB+22,yy,16,ink,i?500:700,330);text(pct(p.score),xB+colB-22,yy,16,ink,700,undefined,"right");rect(xB+22,yy+8,colB-44,5,"#e4e8e5",3);rect(xB+22,yy+8,(colB-44)*p.score/100,5,pal.accent,3)});yB+=210+G;
 card(xB,yB,colB,292,"Political compass");const cs=196,cx=xB+30,cy=yB+70;
 [["#e19a9a",0,0],["#7fb2cc",1,0],["#94c79a",0,1],["#e6cf7e",1,1]].forEach(([col,i,j])=>{ctx.fillStyle=col;ctx.fillRect(cx+i*cs/2,cy+j*cs/2,cs/2,cs/2)});ctx.strokeStyle=ink;ctx.lineWidth=1.5;ctx.strokeRect(cx,cy,cs,cs);ctx.beginPath();ctx.moveTo(cx+cs/2,cy);ctx.lineTo(cx+cs/2,cy+cs);ctx.moveTo(cx,cy+cs/2);ctx.lineTo(cx+cs,cy+cs/2);ctx.stroke();
 const cc=compassCoordinates(R);if(cc){const dx=cx+Math.max(.03,Math.min(.97,cc.x))*cs,dy=cy+Math.max(.03,Math.min(.97,cc.y))*cs;rect(dx-8,dy-8,16,16,ink,4);ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.strokeRect(dx-8,dy-8,16,16)}
 text("Authority",cx+cs/2,cy-8,11,sub,700,undefined,"center");text("Liberty",cx+cs/2,cy+cs+16,11,sub,700,undefined,"center");text("Left",cx-4,cy+cs/2+4,11,sub,700,undefined,"right");text("Right",cx+cs+4,cy+cs/2+4,11,sub,700);
 const ix=cx+cs+48;text("ARCHETYPE",ix,yB+96,12,sub,700);wrap(arch.first.a[0],ix,yB+118,colB-(ix-xB)-22,18,ink,2,700);text("GOVERNMENT FORM",ix,yB+176,12,sub,700);wrap(gov.title,ix,yB+198,colB-(ix-xB)-22,18,ink,2,700);yB+=292+G;
 const sh=64+strategies.length*50;card(xB,yB,colB,sh,"Policy strategies");strategies.forEach(([g,b],i)=>{const yy=yB+62+i*50;text(g,xB+22,yy,12,sub,600,colB-110);text(b.name,xB+22,yy+21,16,ink,700,colB-110);text(pct(b.score),xB+colB-22,yy+21,16,pal.accent,700,undefined,"right")});yB+=sh+G;
 // Column C: places, personalities, party
 let yC=top;const placeH=64+places.length*88;card(xC,yC,colC,placeH,"Countries & history");
 places.forEach((p,i)=>{const yy=yC+54+i*88;fitImage(placeImgs[i],xC+22,yy,96,64);if(!placeImgs[i])text(p.icon||"◈",xC+70,yy+42,26,ink,500,undefined,"center");text(["Present-day country","Historical state","Region"][["country","regime","region"].indexOf(p.kind)]||"",xC+134,yy+16,12,sub,600);wrap(p.name,xC+134,yy+38,colC-230,17,ink,2,700);text(pct(p.score),xC+colC-22,yy+38,18,pal.accent,700,undefined,"right")});yC+=placeH+G;
 const peopleH=64+people.length*92;card(xC,yC,colC,peopleH,"Also close to you");
 people.forEach((p,i)=>{const yy=yC+54+i*92;photo(peopleImgs[i],p.name,xC+22,yy,64,74);text(p.name,xC+100,yy+20,17,ink,700,colC-190);wrap(profileNote(p),xC+100,yy+42,colC-190,13,sub,2);text(pct(p.score),xC+colC-22,yy+20,17,pal.accent,700,undefined,"right")});yC+=peopleH+G;
 card(xC,yC,colC,196,"Closest party",true);if(partyLogo)fitImage(partyLogo,xC+22,yC+52,120,90,"#fff");else fitImage(partyFlag,xC+22,yC+52,120,80,"#2b4157");
 text(pct(party.score),xC+160,yC+90,36,"#fff",800);wrap(party.name,xC+160,yC+120,colC-182,18,"#fff",2,700);text("Illustrative comparison, not a voting recommendation.",xC+22,yC+176,12,"#c9d6de",500,colC-44);
 // Footer
 text("poli / scale · lukaszdrazila.github.io/poli · Illustrative estimates from your answers, not a scientific measurement",M,H-22,13,sub,500,W-2*M);
 try{saveCanvas(c,"poli-scale-result.png");if(status)status.textContent="Result image downloaded."}catch{if(status)status.textContent="Some images blocked the export. Try again after the images load."}
}

/* One overall ideology model, shared by Overview and Ideology. */
// The headline name is composed: the closest model of the person's political tradition, preceded by federation and, where the tradition's name
// does not already say it, an economic left or right. So "Global federal left liberalism" rather than a model named after federation alone.
function integrationQualifier(r){const v=vectorFor(r);if(Number.isFinite(v.d)&&v.d<=-.2)return "";return (v.a??0)>=.5?"Global federal":(v.u??0)>=.5?"Regional federal":""}
function economicQualifier(r,base){if(!["Liberalism","Conservatism"].includes(base.family)||/left|right|social|classical|libertarian|market|christian|welfare|green|ordo|centr/i.test(base.name))return "";
 const e=economicScore(vectorFor(r));return e===null?"":e<=-.25?"left":e>=.25?"right":""}
function identityName(r,base){const words=[integrationQualifier(r),economicQualifier(r,base)].filter(Boolean);if(!words.length)return base.name;
 const name=/^(Marx|Christian|Nordic|Soviet|Islamic|Confucian|Gaull|Maoi|Lenin|Trotsk|European|Atlantic|Bolivar|Nasser|Kemal|Peron|Georg|Buddhist|Hindu|Arab|African|Latin|Asian)/.test(base.name)?base.name:base.name[0].toLowerCase()+base.name.slice(1);
 const text=words.join(" ")+" "+name;return text[0].toUpperCase()+text.slice(1)}
function baseIdeology(r,shades){const v=vectorFor(r);if(Number.isFinite(v.d)&&v.d<=-.2)return shades[0];const composed=!!integrationQualifier(r);
 return shades.find(p=>!(INTEGRATION_NAME.test(p.name)&&(composed||Math.max(p.vector.u??0,p.vector.a??0)>=.6)))||shades[0]}
function ideologyTreeModel(r=result){
 const shades=rank(r,"ideology").filter(p=>Number.isFinite(p.score)),best=shades.length?baseIdeology(r,shades):null;
 if(!best)return null;
 const branches=[];
 for(const p of shades){
  let b=branches.find(x=>x.family===p.family&&x.branch===p.branch);
  if(!b){b={family:p.family,branch:p.branch,color:IDEOLOGY_TREE.find(x=>x[0]===p.family)?.[1]||"#607b82",top:p,shades:[]};branches.push(b)}
  b.shades.push(p);
 }
 const uniqueBy=(list,key)=>{const seen=new Set();return list.filter(p=>{const k=key(p);if(seen.has(k))return false;seen.add(k);return true})};
 const familyBranches=branches.filter(b=>b.family===best.family);
 const leading=familyBranches.find(b=>b.branch===best.branch);
 const neighbouringBranches=branches.filter(b=>b.family!==best.family);
 const allies=uniqueBy(neighbouringBranches,b=>b.family);
 const distant=uniqueBy([...shades].reverse(),p=>p.family+"|"+p.branch);
 const families=familyScores();
 return {best,branches,familyBranches,leading,neighbouringBranches,allies,distant,families,farFamily:families.at(-1)};
}
function broadIdentityTags(r=result){
 const keys=["d","l","t","g","p","m","s","i","r","b","u","a","w","k"];
 const signals=keys.map(k=>identitySignal(r,k)).filter(x=>x&&x.lean>=12);
 return signals.map(x=>({name:x.name,label:x.label,lean:x.lean,k:x.k}));
}
function overallIdentityText(r=result){
 const parts=headlineComposition(r);
 const clauses=parts.length?["Your measured positions bring together "+listWords(parts)+"."]:[];
 const contexts=IDENTITY_LAYERS.filter(l=>["Economic model","Society, citizenship & culture","National, regional & global outlook"].includes(l.title));
 for(const layer of contexts){const text=layerInteraction(r,layer);if(text)clauses.push(text)}
 return clauses.slice(0,3).join(" ")||"The closest modeled shade is a reference point, not a complete political identity.";
}
function ideologicalBranchLine(b){
 return '<div class="branch-line"><button class="plain branch-open" data-rank="'+esc(JSON.stringify({kind:"ideology",focus:[],filter:"branch:"+b.family+"|"+b.branch,title:b.family+" / "+b.branch}))+'" onclick="openRanking(this.dataset.rank)"><span><small>'+esc(b.family)+'</small><b>'+esc(b.branch)+'</b></span><strong>'+scoreLabel(b.top)+'</strong></button><div class="spectrum-track"><i style="width:'+b.top.score+'%;background:'+b.color+'"></i></div></div>';
}
function shadeTile(p,best){
 return infoLink(p,'<small>'+esc(p.name===best.name?"Closest shade · "+ideologicalBand(p):ideologicalBand(p))+'</small><b>'+esc(p.name)+'</b><strong>'+scoreLabel(p)+'</strong><p class="shade-tile-description">'+esc(shadePrimary(p))+'</p><span class="rankbar"><i style="width:'+p.score+'%"></i></span>',"shade-card "+(p.name===best.name?"closest-shade":""));
}
function ideologyRelationship(p){
 return infoLink(p,'<span class="relationship-copy"><small>'+esc(p.family)+'</small><b>'+esc(p.branch)+'</b><span class="relationship-shade">'+esc(p.name)+'</span></span><span class="relationship-score">'+scoreLabel(p)+'</span>',"relationship-row");
}
function broadContrasts(r,p){
 const vec=vectorFor(r);
 return MAIN_AXES.map(a=>{
  const k=a[0],x=vec[k],y=p.vector[k];
  return Number.isFinite(x)&&Number.isFinite(y)?{a,x,y,d:Math.abs(x-y)}:null
 }).filter(Boolean).sort((a,b)=>b.d-a.d).slice(0,3).map(({a,x,y})=>{
  const side=v=>Math.abs(v)<.08?"Balanced":a[v<0?1:2];
  return esc(AX_META[a[0]][0])+': '+esc(side(x))+' / '+esc(side(y));
 });
}
// V20: one government-form reading from the political-institutions axis and the institutional preferences.
function governmentForm(r=result){
 const v=vectorFor(r),b=r.bonus||{},d=v.d,num=x=>Number.isFinite(x),hi=x=>num(x)&&x>=.67,lo=x=>num(x)&&x<=.33;
 const legacy=!(r.questionnaire>=20);
 const mona=b.mona,pres=b.presexec,tech=b.techgov,direct=b.directdem,anar=b.anar,force=b.unionforce,theo=num(v.r)&&v.r<=-.5;
 const crown=hi(mona)?(legacy&&num(b.monapower)?b.monapower:num(d)?Math.max(0,Math.min(1,.5-d)):null):null;
 const parts=[];let title,kind,text;
 if(!num(d)){title="Government form not measured";kind="unknown";text="Answer the political-institutions statements to see how you would organise power."}
 else if(hi(anar)&&d>=0){title="Stateless self-government";kind="stateless";text="You prefer voluntary self-governing associations to a state with concentrated authority."}
 else if(d>=.5){kind="democracy";
  const exec=hi(pres)?"presidential":lo(pres)?"parliamentary":num(pres)?"semi-presidential":null;
  if(hi(mona)){title=exec==="presidential"?"Constitutional monarchy with a strong elected executive":"Parliamentary monarchy";text="A hereditary, mainly ceremonial head of state alongside democratic government. The crown does not change how power is exercised."}
  else{title=exec?exec[0].toUpperCase()+exec.slice(1)+(lo(mona)?" republic":" democracy"):"Representative democracy";
   text=exec==="presidential"?"A separately elected executive with its own mandate, checked by an independent legislature and courts.":exec==="parliamentary"?"A government that depends on the confidence of an elected parliament.":exec?"Executive power shared between a directly elected president and a government answerable to parliament.":"Competitive elections and institutional checks. Your preferred executive type was not measured."}
  if(hi(direct))parts.push("Strong direct democracy");
  if(hi(tech))parts.push("Expert-led institutions");}
 else if(d>-.2){kind="hybrid";
  if(hi(mona)){title="Constitutional monarchy with strong crown powers";text="A monarch with substantive executive powers, constrained by a constitution and representative institutions."}
  else if(hi(tech)){title="Technocratic guided democracy";text="Elections exist, but specialists hold decisive authority over major policy."}
  else if(hi(pres)){title="Strong-executive limited democracy";text="A powerful single executive with elections but weaker checks and balances."}
  else{title="Limited democracy";text="Elected institutions combined with substantial concentrations of executive or administrative power."}}
 else{kind="authoritarian";
  if(hi(mona)){title=theo?"Theocratic absolute monarchy":"Absolute monarchy";text=theo?"A hereditary ruler whose authority is legitimised by religion, without effective elected constraints.":"A hereditary ruler holds ultimate governing power without effective elected constraints."}
  else if(theo){title="Theocratic authoritarian state";text="Religious authorities hold political power without competitive elections or independent checks."}
  else if(hi(tech)){title="Technocratic authoritarian rule";text="Unelected experts or administrators govern without competitive elections."}
  else if(hi(pres)){title="Personalist autocracy";text="Power concentrated in a single leader with few independent checks."}
  else{title="Authoritarian state";text="Political power is concentrated, with limited electoral competition and civil liberties."}}
 if(hi(direct)&&kind!=="democracy"&&kind!=="unknown")parts.push("Support for direct votes");
 // The same levels and thresholds as the Federalism tag, so the header never claims more than the tag below it.
 {const net=k=>{const x=r.axis?.[k];return x?(x[1]-x[0])/100:null},u=net("u"),w=net("a"),regional=u!==null&&u>=.2,worldwide=w!==null&&w>=.2;
  if(regional)parts.push(u>=.5?"Regional federation":"Binding regional union");
  if(worldwide)parts.push(num(d)&&d<=-.2?"Worldwide authoritarian authority":w>=.5?"World federation":"Binding global rules");
  if(regional||worldwide){if(hi(force))parts.push("Union by force or revolution");else if(lo(force))parts.push("Union only by consent");}}
 if(!hi(mona)&&lo(mona)&&kind!=="democracy"&&kind!=="unknown")parts.push("Republic");
 return {title,kind,text,parts,crown,inputs:{d,mona,pres,tech,direct,anar,force}};
}
function governmentFormLine(r=result){const g=governmentForm(r);if(g.kind==="unknown")return "";return '<div class="government-form-line"><small>Government form</small><b>'+esc(g.title)+'</b>'+(g.parts.length?'<span>'+esc(g.parts.join(" · "))+'</span>':"")+'</div>'}
const POLICY_TAGS={nuclearweapons:V17_NEW_TRAITS.nuclearweapons,nuclearenergy:V17_NEW_TRAITS.nuclearenergy};
function positionTags(r=result){const v=vectorFor(r),econ=economicScore(v),out=[];
 if(econ!==null)out.push(econ<=-.25?"Economically left":econ>=.25?"Economically right":"Economically centre");
 for(const [k,low,high] of [["s","Socially progressive","Socially conservative"],["l","Security first","Civil liberties"],["e","Ecology first","Production first"],["b","Internationalist","National priority"],["f","Pacifist","Defence-minded"]]){const x=v[k];if(Number.isFinite(x)&&Math.abs(x)>=.5)out.push(x<0?low:high)}
 if(domesticStructureLabel(r)==="Domestic federation")out.push("Domestic federation");
 return out}
function supportedTraitTags(r=result){
 if(!(r.questionnaire>=8))return "";
 const g=governmentForm(r),tags=Object.entries(POLICY_TAGS).filter(([k])=>Number.isFinite(r.bonus?.[k])&&r.bonus[k]>.5);
 const chips=[...(g.kind!=="unknown"?['<span class="government-chip" title="Government form">'+esc(g.title)+'</span>']:[]),...g.parts.map(x=>'<span title="Government form">'+esc(x)+'</span>'),...[["moral","Moral view"],["ir","IR view"]].flatMap(([g,label])=>{const lead=leadTraditions(r,g);return lead.length?['<span class="tradition-chip" title="'+(g==="moral"?"Tradition of moral and political philosophy":"Theory of international relations")+'">'+label+': '+esc(lead.slice(0,2).map(t=>t[2]).join(" · "))+'</span>']:[]}),...positionTags(r).map(x=>'<span title="A clearly held position">'+esc(x)+'</span>')];
 return chips.length?'<div class="intro-trait-tags" aria-label="Government form and additional preferences">'+chips.join("")+'</div>':"";
}
function traitTagPanel(r=result,compact=false){
 const render=([k,[name,description]],labels)=>{
  const v=r.bonus?.[k],measured=Number.isFinite(v)&&v>=0&&v<=1;
  const stance=!measured?"Not measured":labels?(v>=.67?labels[1]:v<=.33?labels[0]:"Mixed / neutral"):v>=.67?"Supportive":v<=.33?"Opposed":"Mixed / neutral";
  return '<article class="ideology-trait '+(!measured?"unmeasured-trait":"")+'"><div class="ideology-trait-head"><b>'+esc(name)+'</b><strong>'+esc(!measured?"Not measured":pct(v*100))+'</strong></div>'+(measured?'<span class="trait-track"><i style="width:'+Math.round(v*100)+'%"></i></span>':"")+'<small>'+esc(stance)+(measured&&r.coverage?.[k]===1?' · one statement':"")+'</small>'+(!compact?'<p>'+esc(description)+'</p>':"")+'</article>';
 };
 const g=governmentForm(r);
 const govRows=[["mona",ALL_TRAITS.mona,["Republic","Monarchy"]],["presexec",ALL_TRAITS.presexec,["Parliamentary","Presidential"]],["techgov",ALL_TRAITS.techgov],["directdem",ALL_TRAITS.directdem],["anar",ALL_TRAITS.anar],["unionforce",ALL_TRAITS.unionforce,["By consent","By force"]]].filter(([k])=>!(k==="unionforce"&&!Number.isFinite(r.bonus?.[k])));
 const head='<div class="government-form-card government-'+g.kind+'"><small>Government form</small><h3>'+esc(g.title)+'</h3><p>'+esc(g.text)+'</p>'+(g.parts.length?'<div class="identity-tags">'+g.parts.map(x=>'<span>'+esc(x)+'</span>').join("")+'</div>':"")+(!compact?'<p class="muted">Read together from the political-institutions axis (concentrated power ↔ democracy), monarchy, executive type, technocracy, direct democracy and anarchism'+(Number.isFinite(r.bonus?.unionforce)?', plus how political unions should be formed':'')+'. Crown powers follow from the political-institutions axis. A ceremonial monarchy in a democracy is shown here but does not change your ideology.</p>':"")+'</div>';
 return '<div class="ideology-traits"><h3>Government form and additional tags</h3>'+head+'<div class="ideology-trait-grid">'+govRows.map(([k,spec,labels])=>render([k,spec],labels)).join("")+Object.entries(POLICY_TAGS).map(e=>render(e)).join("")+'</div>'+(!compact?'<p class="muted">0% opposition, 50% mixed or neutral, 100% endorsement. Missing answers are not inferred from your ideology.</p>':'')+'</div>';
}
// V21: detailed indicators and preferences shown as tags under the core value they belong to.
const AXIS_TAGS={
 d:[["t","mona","Monarchy",["Republic","Monarchy"]],["t","presexec","Executive",["Parliamentary","Presidential"]],["t","techgov","Technocracy"],["t","directdem","Direct democracy"],["t","anar","Anarchism"]],
 s:[["c","ss","Same-sex couples"],["m",["x_gendrec","transsport"],"Sex and gender rules",["Birth sex first","Gender identity first"]],["t","x_abortion","Abortion",["Only in exceptional cases","Generally legal"]],["t","x_assisted","Assisted dying",["Oppose","Allow"]],["t","femi","Gender equality",["Roles may differ","Equal in principle"]]],
 l:[["t","cannabis","Cannabis",["Keep illegal","Legalise"]],["t","drugdecrim","Drug possession",["Criminal offence","Health issue"]]],
 i:[["a","h","Official language"]],
 trade:[["g","circle","Economic security"],["t","tariffcut","Tariffs outside security",["Keep them","Lower them"]],["def","defallies","Defence supplies"],["a","w","Traditional protection"],["a","depend","Authoritarian suppliers"],["a","consumer","Basic goods"],["a","defindustry","Defence industry"],["a","criticaltech","Critical technology"],["a","energy","Energy"],["a","food","Staple food"]],
 e:[["t","vega","Animal-welfare rules",["Affordability first","Stricter rules"]],["t","nuclearenergy","Nuclear energy"]],
 x:[["t","eqopp","Equal opportunity",["Not a state task","Actively equalise"]]],
 integ:[["f","fed","Federalism"],["a","n","Foreign policy"]],
 ideodip:[["a","dem","Democracy abroad"],["a","sanction","Sanctions"]],
 f:[["a","q","Defence"],["t","nuclearweapons","Nuclear deterrence"]],
 v:[["a","aid","Military aid"],["a","defend","Defending an attacked country"],["a","regime","Regime change"],["a","interest","National-interest force"]]
};
// With whom essential supplies are secured: at home, within a common market, with allies, or through open trade. Sectors that differ are listed.
function economicCircle(r){const f=Number.isFinite,net=k=>{const x=k==="resilience"||k==="trade"?mainPair(r,k):r.axis?.[k];return x?(x[1]-x[0])/100:null},b=k=>f(r.bonus?.[k])?2*r.bonus[k]-1:null;
 const src=net("source"),cm=b("cmarket"),at=b("allytariff"),res=net("resilience"),w=net("w");if(src===null&&cm===null)return null;
 const tariffs=at!==null&&at>=.3?" · tariffs also on allies":at!==null&&at<=-.3&&w!==null&&w<=-.2?" · no tariffs on allies":"";
 if(res!==null&&res<=-.2)return (w!==null&&w<=-.2)||(at!==null&&at>=.3)?"Tariff protection only"+tariffs:"Open trade";
 const sectors=SOURCE_SECTORS.map(([k,axis,name])=>({name,v:b(k),need:net(axis)})).filter(s=>s.v!==null&&!(s.need!==null&&s.need<=-.2));
 const home=sectors.filter(s=>s.v>=.3),out=sectors.filter(s=>s.v<=-.3),lean=sectors.length?sectors.reduce((x,s)=>x+s.v,0)/sectors.length:src??0;
 const partner=cm!==null&&cm>=.3?"Common-market resilience":cm!==null&&cm<=-.3?"Allied resilience":"Resilience with partners",names=a=>a.map(s=>s.name.toLowerCase()).join(", ");
 if(sectors.length&&home.length&&home.length===out.length)return "Mixed by sector · national: "+names(home)+tariffs;
 if(lean>=.2)return "National self-reliance"+(out.length?" · with partners: "+names(out):"")+tariffs;
 if(lean>-.2&&!home.length&&!(cm!==null&&Math.abs(cm)>=.3))return "Balanced home and partner supply"+tariffs;
 return partner+(home.length?" · national: "+names(home):"")+tariffs}
function federalismLabel(r){const net=k=>{const x=r.axis?.[k];return x?(x[1]-x[0])/100:null},u=net("u"),g=net("a");if(u===null&&g===null)return null;
 const reg=u===null?null:u>=.5?"Regional federation":u>=.2?"Binding regional union":u<=-.2?"Regional cooperation by treaty":"Mixed on regional union";
 const glo=g===null?null:g>=.5?"World federation":g>=.2?"Binding global rules":g<=-.2?"Global cooperation by consent":"Mixed on global institutions";
 const f=r.bonus?.unionforce,how=Number.isFinite(f)&&(u>=.2||g>=.2)?(f>=.67?" · by force":f<=.33?" · by consent":""):"";
 return [reg,glo].filter(Boolean).join(" · ")+how}
function defenceSupplyLabel(r){const home=r.bonus?.defallies,union=r.bonus?.defunion,f=Number.isFinite;if(!f(home)&&!f(union))return null;
 if(f(home)&&home>=.67)return "Own production only";
 if(f(union)&&union>=.67)return "Union partners first";
 if(f(union)&&union<=.33)return "Any close ally";
 return f(home)&&home<=.33?"Allies accepted":"Mixed"}
function sameSexLabel(r){const base=sameSexPolicy(r),v=r.bonus?.ssmoral;return base&&Number.isFinite(v)&&v>=.67&&base!=="Criminalise"?base+" · personal disapproval":base}
function sameSexPolicy(r){const c=r.bonus?.sscrim,m=r.bonus?.x_ssm,f=Number.isFinite;if(!f(c)&&!f(m))return null;if(f(c)&&c>=.67)return "Criminalise";if(f(m)&&m>=.67)return "Marriage and adoption";if(f(m)&&m<=.33)return f(c)&&c<=.33?"Legal, without marriage":"No marriage";if(f(m))return "Partial rights";return c<=.33?"Not a crime":"Mixed"}
function axisTagChip([type,k,name,poles],r=result){
 if(type==="c"){const label=k==="ss"?sameSexLabel(r):null;return label?'<span class="axis-tag axis-tag-strong" title="Combines marriage and adoption statements with the separate question on criminalisation."><small>'+esc(name)+'</small>'+esc(label)+'</span>':""}
 if(type==="trad"){const held=heldTraditions(r,k);return held.length?'<span class="axis-tag axis-tag-strong" title="Traditions of thought supported by your answers."><small>'+esc(name)+'</small>'+esc(held.map(t=>t[2]).join(" · "))+'</span>':""}
 if(type==="wr"){const label=womensRightsLabel(r);return label?'<span class="axis-tag axis-tag-strong" title="Whether women’s rights rest on biological sex, and whether they conflict with the rights of trans women. Gender-critical and trans-inclusive feminism are two feminist views of this question."><small>'+esc(name)+'</small>'+esc(label)+'</span>':""}
 if(type==="dom"){const label=domesticStructureLabel(r);return label?'<span class="axis-tag axis-tag-strong" title="Whether the country itself should be a federation, and how much is left to its regions."><small>'+esc(name)+'</small>'+esc(label)+'</span>':""}
 if(type==="def"){const label=defenceSupplyLabel(r);return label?'<span class="axis-tag axis-tag-strong" title="Where weapons and ammunition should come from: own production only, partners in the same union first, or any close ally."><small>'+esc(name)+'</small>'+esc(label)+'</span>':""}
 if(type==="f"){const label=federalismLabel(r);return label?'<span class="axis-tag axis-tag-strong" title="Combines regional and worldwide integration with whether unions form by consent or by force."><small>'+esc(name)+'</small>'+esc(label)+'</span>':""}
 if(type==="g"){const label=economicCircle(r);return label?'<span class="axis-tag axis-tag-strong" title="With whom essential supplies should be secured: at home, within a common market, with allies, or through open trade. Sectors where your answer differs are listed."><small>'+esc(name)+'</small>'+esc(label)+'</span>':""}
 if(type==="m"){const vs=k.map(x=>r.bonus?.[x]).filter(Number.isFinite);if(!vs.length)return "";const v=vs.reduce((x,y)=>x+y,0)/vs.length,word=v>=.67?poles[1]:v<=.33?poles[0]:"Mixed";return '<span class="axis-tag '+(v>=.67||v<=.33?"axis-tag-strong":"")+'" title="Combines legal gender change and trans women in women\'s sport."><small>'+esc(name)+'</small>'+esc(word)+' · '+pct((v<.5?1-v:v)*100)+'</span>'}
 if(type==="a"){const pair=r.axis?.[k],ax=AXES.find(x=>x[0]===k);if(!pair||!ax)return "";const [l,p]=pair,net=p-l;const word=Math.abs(net)<8?"Balanced":ax[net>0?2:1];return '<span class="axis-tag" title="'+esc(ax[1]+" / "+ax[2])+'"><small>'+esc(name)+'</small>'+esc(word)+(Math.abs(net)>=8?' · '+pct(Math.max(l,p)):"")+'</span>'}
 const v=r.bonus?.[k];if(!Number.isFinite(v))return "";const word=poles?(v>=.67?poles[1]:v<=.33?poles[0]:"Mixed"):(v>=.67?"Supports":v<=.33?"Opposes":"Mixed");
 return '<span class="axis-tag '+(v>=.67||(poles&&v<=.33)?"axis-tag-strong":"")+'" title="'+esc((ALL_TRAITS[k]||[name,name])[1])+'"><small>'+esc(name)+'</small>'+esc(word)+' · '+pct((poles&&v<.5?1-v:v)*100)+'</span>';
}
function axisTagsHTML(k,r=result){
 const chips=(AXIS_TAGS[k]||[]).map(t=>axisTagChip(t,r)).filter(Boolean);
 const gov=k==="d"?governmentFormLine(r):"";
 return gov||chips.length?'<div class="axis-tags">'+gov+(chips.length?'<div class="axis-tag-list">'+chips.join("")+'</div>':"")+'</div>':"";
}
const _displayAxisV19=displayAxis;
displayAxis=function(a,compact=false,raw=false){const h=_displayAxisV19(a,compact,raw);if(compact||raw||!mainPair(result,a[0]))return h;const extra=axisTagsHTML(a[0]),i=h.lastIndexOf("<details>");return !extra||i<0?h:h.slice(0,i)+extra+h.slice(i)};
function lowMatchNote(p){const v=Object.values(vectorFor(result)).filter(Number.isFinite),strength=v.length?v.reduce((a,x)=>a+Math.abs(x),0)/v.length:0;return p&&Number.isFinite(p.score)&&p.score<LOW_MATCH_SCORE&&strength>=.35?'<p class="low-match-note">Your combination of positions is unusual: no modeled ideology matches it closely, so treat the closest shade as a partial reference.</p>':""}
function ideologyNetwork(compact=false){
 const model=ideologyTreeModel();if(!model)return "";
 const {best,branches,familyBranches,leading,allies,distant,farFamily}=model;
 const action=compact?tabAction("ideology","Full ideology"):"";
 const path='<div class="ideology-tree-path"><div><small>Family</small><b>'+esc(best.family)+'</b><small>'+scoreLabel(best)+' best-model affinity</small></div><span aria-hidden="true">›</span><div><small>Leading branch</small><b>'+esc(best.branch)+'</b></div><span aria-hidden="true">›</span><div><small>Closest shade</small><b>'+esc(best.name)+'</b><small>'+esc(ideologicalBand(best))+'</small></div></div>';
 const familyBlock='<div class="ideology-family-spectrum"><h3>Family affinities</h3>'+spectrum()+'</div>';
 const branchBlock='<div class="ideology-relations-panel"><div class="section-title"><h3>Branches within your family</h3>'+rankAction("ideology",[],"family:"+best.family,"Explore family","closest",best.family)+'</div>'+familyBranches.slice(0,compact?3:familyBranches.length).map(ideologicalBranchLine).join("")+'</div>';
 const shadeBlock='<div class="ideology-relations-panel"><div class="section-title"><h3>Shades of your leading branch</h3>'+rankAction("ideology",[],"branch:"+best.family+"|"+best.branch,"Explore shades","closest",best.branch)+'</div><div class="shade-grid">'+(leading?.shades||[best]).slice(0,compact?3:6).map(p=>shadeTile(p,best)).join("")+'</div></div>';
 const closestFamily=familyScores().find(f=>f.name!==best.family);
 const familySummary=(f,label)=>f?'<div class="relationship-family"><small>'+esc(label)+'</small><div><b><i style="background:'+f.color+'"></i>'+esc(f.name)+'</b><strong>'+pct(f.score)+'</strong></div></div>':"";
 const allianceBlock='<div class="ideology-relations-panel ideology-allies"><div class="section-title"><h3>Closest allied traditions</h3>'+rankAction("ideology",[],"cross-family","Explore neighbours","closest","Neighbouring ideologies")+'</div>'+familySummary(closestFamily,"Highest-scoring other family")+allies.slice(0,compact?3:5).map(b=>ideologyRelationship(b.top)).join("")+'</div>';
 const farBlock='<div class="ideology-relations-panel ideology-opposites"><div class="section-title"><h3>Most distant traditions</h3>'+rankAction("ideology",[],"","Explore opposites","furthest","Most different ideologies")+'</div>'+familySummary(farFamily,"Lowest-scoring family")+distant.slice(0,compact?3:5).map(ideologyRelationship).join("")+'</div>';
 const detailTree=!compact?'<details class="ideology-explore-tree"><summary>Explore all families and branches</summary><div class="two section">'+IDEOLOGY_TREE.map(([family,color])=>'<article class="ideology-family"><h3 style="border-left:4px solid '+color+';padding-left:12px">'+esc(family)+'</h3>'+branches.filter(b=>b.family===family).map(ideologicalBranchLine).join("")+'</article>').join("")+'</div></details>':"";
 return '<section id="ideology-map" class="card section ideology-map ideology-overall">'+sectionHead("Your ideological identity","Family, branches and related shades.",action)+path+
 ideologicalHistory(model,compact)+ideologyMotto(result)+familyBlock+
 '<div class="ideology-relations-grid">'+branchBlock+shadeBlock+'</div>'+detailTree+
 '<div class="proximity-group"><h3>Ideological relationships</h3>'+'<div class="ideology-relations-grid">'+allianceBlock+farBlock+'</div></div>'+
 '<p class="muted ideology-method-note">Family and branch scores refer to their best-matching shade. Affinities are not percentages of identity or predictions of real political alliances.</p>'+'</section>';

}

function groupedAxesHTML(render,grid,onlyMeasured=false){return MAIN_GROUPS.map(([label,keys])=>{const axes=keys.map(mainAxisSpec).filter(a=>!onlyMeasured||mainPair(result,a[0]));if(!axes.length)return "";return '<section class="axis-theme"><h3>'+esc(label)+'</h3><div class="'+grid+'">'+axes.map(render).join("")+'</div></section>'}).join("")}
function strategicReport(){const rows=STRATEGY_MODELS.map(group=>[group,strategyRank(result,group)]);if(!rows.some(([,rs])=>rs.length))return '<section class="card section">'+sectionHead("Policy strategies","These policy models need at least two measured dimensions in their group.")+'</section>';
return '<section class="card section">'+sectionHead("Your policy strategies","Independent policy profiles refine your broad ideology. Individual issues are details, not extra main axes. Open a model to compare specific policy preferences and alternatives.")+'<div class="strategy-grid">'+rows.map(([group,rs],i)=>{if(!rs.length)return '<article id="strategy-'+i+'" class="axis-detail"><h3>'+esc(group[0])+'</h3><p class="muted">Not enough measured dimensions in this result.</p></article>';const lead=rs[0];return '<article id="strategy-'+i+'" class="strategy-profile"><small class="tag-label">'+esc(group[0])+'</small><div class="strategy-title"><h3>'+esc(lead.name)+'</h3><strong>'+pct(lead.score)+'</strong></div><p>'+esc(lead.description)+'</p>'+(group[0]==="Regional and global integration"&&!(result.questionnaire>=12)?'<p class="muted">Earlier answers measured binding international institutions, not support for a world federation directly.</p>':'')+'<p class="muted">'+lead.coverage+' of '+lead.total+' dimensions compared'+(lead.coverage<lead.total?" · provisional":"")+'.</p><details class="strategy-details"><summary>Specific policy preferences</summary><div class="strategy-mini">'+group[1].filter(k=>result.axis[k]&&(k!=="v"||result.questionnaire>=9)).map(k=>{const axis=AXES.find(a=>a[0]===k);return displayAxis(axis,false,true)}).join("")+'</div></details><details><summary>All policy models</summary>'+rs.map(p=>'<div class="strategy-rank"><div><b>'+esc(p.name)+'</b><strong>'+pct(p.score)+'</strong></div><span class="rankbar"><i style="width:'+p.score+'%"></i></span><p>'+esc(p.description)+'</p></div>').join("")+'</details>'+oppositeDoctrineHTML(rs)+'</article>'}).join("")+'</div><p class="muted">These are independent modeled policy combinations. They do not assert that a real ideology, person or party takes every listed position. Sector resilience can be achieved through trusted partners; it does not necessarily mean national self-sufficiency.</p></section>'+strategyLayerDetails()}

function mixHex(a,b,t){const n=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const x=n(a),y=n(b);return "#"+x.map((v,i)=>Math.round(v*(1-t)+y[i]*t).toString(16).padStart(2,"0")).join("")}
function reportPalette(r){const best=rank(r,"ideology")[0],family=best?.family||"Centrism & governance",base=IDEOLOGY_TREE.find(x=>x[0]===family)?.[1]||"#227d78";return {family,base,hero:mixHex(base,"#122533",.55),heroTop:mixHex(base,"#132a37",.24),deep:mixHex(base,"#101a25",.7),accent:mixHex(base,"#111925",.23),light:mixHex(base,"#ffffff",.48),soft:mixHex(base,"#ffffff",.91),darkSoft:mixHex(base,"#14232e",.75),bg:mixHex(base,"#f7f5ef",.9)}}
function applyReportPalette(r){const palette=reportPalette(r);for(const [k,v] of Object.entries(palette))if(k!=="family")app.style.setProperty("--report-"+k,v);app.dataset.family=palette.family}
function institutionalTraits(){return '<section class="card section">'+traitTagPanel(result,false)+'</section>'}
function reportQuality(r){const covered=Object.keys(r.axis).length,total=AXES.length,main=measuredMain(r).length;if(r.mode==="quick"&&r.answered){return '<p class="report-coverage">Quick estimate: '+main+' of '+MAIN_AXES.length+' broad values and '+covered+' of '+total+' policy indicators measured. Single-item indicators are preliminary; Standard or Complete tests refine them. Unmeasured answers are excluded, not treated as neutral.</p>'}if(covered<total)return '<p class="report-coverage">Partial profile: '+covered+' of '+total+' policy indicators available. Unmeasured positions are excluded from matching, not treated as neutral.</p>';return '<p class="report-coverage">'+covered+' of '+total+' policy indicators measured. '+(Object.values(r.coverage||{}).some(v=>v===1)?'Single-statement indicators are preliminary. ':'')+'Results are exploratory, not a validated psychological measure.</p>'}

const RANK_CATEGORIES=[["ideology","Ideologies"],["person","Personalities"],["country","Present-day countries"],["regime","Historical states"],["region","Regions"],["party","Current parties"],["historicparty","Historical parties"],["fiction","Fictional characters"]];
let activeRanking=null;
function rankingTitle(kind){return RANK_CATEGORIES.find(x=>x[0]===kind)?.[1]||kind}
function rankAction(kind,focus=[],filter="",label="See ranking",direction="closest",title=""){const data={kind,focus,filter,direction,title:title||rankingTitle(kind)};return '<button class="plain text-link ranking-action" data-rank="'+esc(JSON.stringify(data))+'" onclick="openRanking(this.dataset.rank)">'+esc(label)+' <span aria-hidden="true">→</span></button>'}
function filteredRanking(opts){let list=rank(result,opts.kind,opts.focus||[]).filter(p=>Number.isFinite(p.score));if(opts.filter==="modern")list=list.filter(p=>MODERN_PEOPLE.has(p.name));else if(opts.filter==="historical")list=list.filter(p=>!MODERN_PEOPLE.has(p.name));else if(opts.filter?.startsWith("family:"))list=list.filter(p=>p.family===opts.filter.slice(7));else if(opts.filter?.startsWith("branch:")){const [family,branch]=opts.filter.slice(7).split("|");list=list.filter(p=>p.family===family&&p.branch===branch)}else if(opts.filter==="cross-family")list=list.filter(p=>p.family!==rank(result,"ideology")[0]?.family);if(opts.direction==="furthest")list.reverse();return list}
function rankingPreview(kind,focus=[],filter="",count=5,direction="closest"){const rs=filteredRanking({kind,focus,filter,direction});return rs.length?rs.slice(0,count).map((p,i)=>visualRow(p,i)).join(""):'<p class="muted">No shared measured dimensions for this ranking.</p>'}
function rankingCard(kind,title,focus=[],filter="",count=5,direction="closest"){return '<article class="card rank-preview">'+sectionHead(title,"",rankAction(kind,focus,filter,"See ranking",direction,title))+rankingPreview(kind,focus,filter,count,direction)+'</article>'}
function openRanking(raw){let opts;try{opts=typeof raw==="string"?JSON.parse(raw):raw}catch{return}if(!RANK_CATEGORIES.some(x=>x[0]===opts.kind))return;activeRanking={...opts,query:"",limit:10};let d=$("ranking-dialog");if(!d){d=document.createElement("dialog");d.id="ranking-dialog";d.className="detail-dialog ranking-dialog";document.body.appendChild(d)}d.style.setProperty("--accent",reportPalette(result).accent);d.innerHTML='<header class="ranking-head"><div class="section-title"><div><small class="tag-label">'+esc(opts.direction==="furthest"?"Most different":"Affinity ranking")+'</small><h2>'+esc(opts.title||rankingTitle(opts.kind))+'</h2></div><button class="secondary" onclick="document.getElementById(\'ranking-dialog\').close()">Close</button></div><p class="muted">'+(opts.focus?.length?'Only measured dimensions in this category: '+esc(opts.focus.map(k=>AX_META[k]?.[0]||k).join(" · ")):opts.kind==="fiction"?"Story-based interpretations on at least four shared indicators; unknown positions are excluded.":"Overall model affinity, with related indicators downweighted.")+'</p><input class="field" id="ranking-search" type="search" aria-label="Search this ranking" placeholder="Search this ranking" oninput="activeRanking.query=this.value;activeRanking.limit=10;renderRankingList()"></header><div id="ranking-results" class="ranking-results"></div>';renderRankingList();if(!d.open)d.showModal();d.scrollTop=0;loadPortraits()}
function renderRankingList(){if(!activeRanking||!$("ranking-results"))return;const all=filteredRanking(activeRanking),query=activeRanking.query.trim().toLowerCase(),list=all.map((p,i)=>({p,i})).filter(({p})=>[p.name,p.family,p.branch,profileNote(p)].filter(Boolean).join(" ").toLowerCase().includes(query));const shown=list.slice(0,activeRanking.limit);$("ranking-results").innerHTML='<p class="muted ranking-count">'+(shown.length?1:0)+'–'+shown.length+' of '+list.length+' matching profiles</p>'+shown.map(({p,i})=>'<div class="ranking-position"><span class="rank-index">'+(i+1)+'</span>'+visualRow(p,i)+'</div>').join("")+(list.length>shown.length?'<button class="secondary ranking-more" onclick="activeRanking.limit+=10;renderRankingList()">Show 10 more</button>':'')+(!shown.length?'<p class="empty">No results match this search.</p>':'');loadPortraits()}
function worldCompatibility(){const dims=[["Political institutions",FOCUS[0][1]],["Social values",FOCUS[1][1]],["Economic values",FOCUS[2][1]]];return '<section class="section card world-compatibility">'+sectionHead("Countries, regions & world compatibility","Overall affinity first, followed by separate political, social and economic comparisons.")+visualWorld()+'<div class="two section">'+rankingCard("regime","Historical states",[],"",5)+rankingCard("region","Regions",[],"",5)+'</div><h3 class="section">Compatibility by dimension</h3><div class="geography-dimensions">'+[["country","Present-day countries"],["regime","Historical states"],["region","Regions"]].map(([kind,title])=>'<details class="geo-ranking-group" '+(kind==="country"?"open":"")+'><summary>'+title+'</summary><div class="three">'+dims.map(([label,keys])=>rankingCard(kind,label,keys,"",3)).join("")+'</div></details>').join("")+'</div><div class="distance-box"><div class="section-title"><h3>Furthest present-day countries</h3>'+rankAction("country",[],"","See ranking","furthest","Furthest present-day countries")+'</div>'+distantChips("country")+'</div><div class="distance-box"><div class="section-title"><h3>Furthest historical states</h3>'+rankAction("regime",[],"","See ranking","furthest","Furthest historical states")+'</div>'+distantChips("regime")+'</div></section>'}




/* Layered political identity, generated only from measured response pairs, not from assumptions about a matched ideology. */
const LAYER_SIGNALS={
 d:["concentrated authority","democratic accountability"],g:["domestic decentralisation","centralised national administration"],l:["security-first authority","civil liberties"],t:["systemic transformation","gradual institutional reform"],
 p:["collective ownership","private enterprise"],m:["active market regulation","market autonomy"],w:["ordinary trade protection","open trade"],e:["ecological limits","productive growth"],k:["technology precaution","technological innovation"],
 i:["shared civic culture","cultural pluralism"],o:["selective admission","open legal migration"],s:["socially progressive rights and norms","traditional social norms"],r:["religious public institutions","secular institutions"],h:["language heritage","functional official-language choice"],
 b:["international solidarity","national priority"],u:["sovereign cooperation","binding regional integration"],a:["voluntary global cooperation","binding global institutions"],q:["separate national defence","integrated allied defence"],n:["independent diplomacy","shared regional diplomacy"],
 f:["military restraint","defence readiness"],v:["restraint in overseas combat","willingness to intervene abroad"],ideodip:["regime-neutral diplomacy","values-based diplomacy"],dem:["limited democratic conditionality","democratic solidarity"],aid:["restraint in military aid","military aid to attacked countries"],defend:["restraint in foreign combat","collective self-defence abroad"],depend:["regime-neutral sourcing","reduced authoritarian dependence"],source:["trusted-partner capacity","domestic capacity"],resilience:["market-led essential supplies","strategic supply resilience"],x:["redistribution and progressive taxes","market outcomes with low taxes"],integ:["sovereign cooperation between states","regional or worldwide federation"],trade:["trade protection and strategic autonomy","open markets and free trade"],
 j:["rehabilitative justice","punitive justice"],c:["socially shaped identity and traits","stable or innate identity and traits"]
};
const IDENTITY_LAYERS=[
 {title:"Constitution & public power",keys:["d","l","t","g"],context:"Regime type, individual rights, institutional change and the distribution of domestic authority are independent choices."},
 {title:"Economic model",keys:["p","m","w"],context:"Private ownership does not automatically imply minimal regulation or free trade in every sector."},
 {title:"Society, citizenship & culture",keys:["i","s","r","o","h"],context:"A shared civic identity can coexist with secular, socially progressive or open admission policies. Cultural integration and admission are not the same."},
 {title:"National, regional & global outlook",keys:["b","u","a","q","n"],context:"National priorities and shared international institutions can coexist. Regional integration concerns authority shared between countries; global institutions concern worldwide binding cooperation. Neither indicator alone proves support for a full federation."},
 {title:"Defence & diplomatic approach",keys:["f","v","ideodip","dem","aid","defend"],context:"Defence readiness, direct self-defence abroad, values-based diplomacy and peaceful democratic solidarity describe different motivations and tools."},
 {title:"Innovation, growth & resilience",keys:["k","e","resilience","depend","source"],context:"Technological optimism, ecological priorities and secure access to essentials are separate. Shared allied production can provide resilience without national self-sufficiency."},
 {title:"Justice & social reasoning",keys:["j","c"],context:"Attitudes to punishment and explanations of human behaviour are separate from social rights: a belief in stable or biological traits can coexist with progressive family and civil-rights policies."}
];
function identitySignal(r,k){const pair=mainPair(r,k),labels=LAYER_SIGNALS[k];if(!pair||!labels)return null;const [left,right]=pair,net=right-left,neutral=100-left-right,lean=Math.abs(net);let name=lean<8?"Balanced "+(AX_META[k]?.[0]||k).toLowerCase():labels[net>0?1:0];return {k,name,pair,net,neutral,lean,label:AX_META[k]?.[0]||k,direction:net>0?1:0,labels}}
function headlineComposition(r){const keys=["p","i","b","u","a","r","t","k","f","s","g","d","l"];let s=keys.map(k=>identitySignal(r,k)).filter(x=>x&&x.lean>=12);const required=s.filter(x=>["b","u","a"].includes(x.k));let selected=[...required,...s.filter(x=>!required.includes(x)).sort((a,b)=>b.lean-a.lean)].slice(0,6);return selected.map(x=>x.name)}
function listWords(a){return a.length>1?a.slice(0,-1).join(", ")+" and "+a.at(-1):a[0]||""}
function identityLayerHTML(r,layer){const signals=layer.keys.map(k=>identitySignal(r,k)).filter(Boolean);const missing=layer.keys.filter(k=>!identitySignal(r,k));const clear=signals.filter(x=>x.lean>=8);const prominent=clear.slice(0,4);let description=signals.length?(prominent.length?"Your answers lean towards "+listWords(prominent.map(x=>x.name))+".":"Your measured answers do not clearly favour either pole in this area."):"These positions were not measured in your available results.";if(layer.title==="National, regional & global outlook"){const n=signals.find(x=>x.k==="b"),regional=signals.find(x=>x.k==="u"),global=signals.find(x=>x.k==="a");description=[n?(n.lean>=8?"On cross-border priorities, you lean towards "+n.name+".":"Your national versus international priorities are mixed."):"National versus international priorities are unmeasured.",regional?(regional.lean>=8?"For regional governance you favour "+regional.name+".":"Regional governance is balanced."):"Regional integration is not measured.",global?(global.lean>=8?"For worldwide governance you favour "+global.name+".":"Global governance is balanced."):"Global institutional authority is not measured."].join(" ")}
 const evidence=signals.map(x=>'<div class="identity-evidence"><div><b>'+esc(x.label)+'</b><small>'+esc(x.name)+'</small></div><div><span class="identity-evidence-track"><i style="width:'+x.pair[0]+'%;background:#a76f65"></i><i style="width:'+x.neutral+'%;background:var(--neutral)"></i><i style="width:'+x.pair[1]+'%;background:var(--accent)"></i></span><small>'+x.pair[0]+'% / '+x.neutral+'% / '+x.pair[1]+'%</small></div></div>').join("");
 return '<article class="card identity-layer"><div class="identity-layer-head"><h3>'+esc(layer.title)+'</h3><span class="muted small">'+signals.length+' / '+layer.keys.length+' measured</span></div><div class="identity-tags">'+prominent.map(x=>'<span>'+esc(x.name)+'</span>').join("")+'</div><p>'+esc(description)+'</p>'+(layerInteraction(r,layer)?'<p class="layer-interaction">'+esc(layerInteraction(r,layer))+'</p>':'')+'<p class="muted">'+esc(layer.context)+'</p>'+(signals.length?'<details><summary>Evidence from your answers</summary>'+evidence+'<p class="muted small">Left / neutral / right response percentages. These are not percentages of identity.</p></details>':"")+(missing.length?'<p class="identity-missing">Unmeasured: '+esc(missing.map(k=>AX_META[k]?.[0]||k).join(", "))+'</p>':"")+'</article>'}
function ideologyPage(){const model=ideologyTreeModel(),best=model.best;return '<section class="card ideology-intro-card"><div class="identity-anchor ideology-page-title"><div><small>'+esc(best.family+" / "+best.branch)+'</small><h2>'+esc(identityName(result,best))+'</h2><p>'+esc(shadeIntro(best))+'</p>'+lowMatchNote(best)+supportedTraitTags(result)+'</div><strong>'+scoreLabel(best)+'</strong></div>'+'</section>'+ideologyNetwork(false)}


function strategyLayerDetails(){return '<section class="card section"><details><summary>How your political positions interact</summary><p class="muted">Detailed responses and combinations by policy area. Your overall identity and alliances are in Ideology.</p><div class="identity-layer-grid section">'+IDENTITY_LAYERS.map(l=>identityLayerHTML(result,l)).join("")+'</div></details></section>'}

function layerInteraction(r,layer){const signal=k=>identitySignal(r,k),lean=(k,dir,min=16)=>{const s=signal(k);return !!s&&s.net*dir>=min};const measured=k=>!!signal(k);let extras=[];
 if(layer.title==="Constitution & public power"){if(lean("d",1)&&lean("g",1))extras.push("Your preference for democratic accountability coexists with stronger central national institutions; centralisation here is not a preference for authoritarian rule.");if(lean("d",1)&&lean("t",1))extras.push("Democratic government and gradual reform reinforce each other in your answers.")}
 if(layer.title==="Economic model"){if(lean("p",1)&&lean("m",-1))extras.push("You combine private enterprise with public regulation, rather than treating market ownership and deregulation as the same position.");if(lean("p",1)&&lean("m",1))extras.push("You combine private ownership with greater market autonomy.");const p=signal("p"),m=signal("m");if(p&&m&&p.lean-m.lean>=25&&m.lean<25)extras.push("Your preference on ownership is much clearer than your position on the amount of market regulation.");if(lean("w",1)&&lean("p",1))extras.push("Your preference for private enterprise is paired with openness to ordinary international trade.")}
 if(layer.title==="Society, citizenship & culture"){if(lean("i",-1)&&lean("r",1))extras.push("A common civic culture in your answers is secular rather than based on religious public authority.");if(lean("i",-1)&&lean("o",1))extras.push("You favour accessible migration alongside expectations of integration into a common civic culture.");if(lean("i",-1)&&lean("o",-1))extras.push("You combine selective admission with common civic expectations for those admitted.");if(lean("s",-1)&&lean("i",-1))extras.push("Support for social change coexists with a preference for shared civic norms.")}
 if(layer.title==="National, regional & global outlook"){if(lean("b",1)&&(lean("u",1)||lean("a",1)))extras.push("This is a national-priority outlook combined with support for delegated international authority, not a contradiction.");if(lean("u",1)&&lean("a",-1))extras.push("You favour regional integration more than binding global institutions, a region-first rather than worldwide institutional approach.");if(lean("u",-1)&&lean("a",1))extras.push("You prefer independent states at the regional level while accepting stronger global institutions.");if(lean("b",-1)&&(lean("u",-1)||lean("a",-1)))extras.push("International solidarity in your answers does not necessarily mean transferring political authority to shared institutions.")}
 if(layer.title==="Defence & diplomatic approach"){if(lean("f",1)&&lean("v",-1))extras.push("Your support for defence readiness coexists with a restrained approach to using armed forces abroad.");if(lean("ideodip",1)&&lean("dem",-1))extras.push("You favour value-driven diplomacy without giving democracy itself special priority.");if(lean("aid",1)&&lean("defend",-1))extras.push("You distinguish supporting a country under attack through military aid from directly entering its war.")}
 if(layer.title==="Innovation, growth & resilience"){if(lean("k",1)&&lean("e",-1))extras.push("Technological innovation is paired with a preference for ecological limits, rather than growth at any environmental cost.");if(lean("resilience",1)&&lean("source",-1))extras.push("Your security-of-supply preference relies on trusted partners rather than requiring exclusively domestic production.")}
 return extras.join(" ")}


// Short descriptions for every personality without one, shown under the name in rankings and profiles.
Object.assign(PERSON_NOTES,{
 "Montesquieu":"French Enlightenment thinker of the separation of powers",
 "Joseph Stalin":"Soviet dictator who built a totalitarian one-party state",
 "Adolf Hitler":"Nazi dictator of Germany, responsible for the Holocaust and the Second World War in Europe",
 "Benito Mussolini":"Founder of Italian Fascism and dictator of Italy",
 "Vladimir Lenin":"Bolshevik revolutionary and founder of the Soviet state",
 "Leon Trotsky":"Bolshevik leader and theorist of permanent revolution",
 "Mao Zedong":"Founder of the People's Republic of China and its Communist leader",
 "Francisco Franco":"Nationalist dictator of Spain after the Civil War",
 "António de Oliveira Salazar":"Authoritarian leader of Portugal's Estado Novo",
 "Augusto Pinochet":"Chilean military dictator who imposed market reforms",
 "Kim Il Sung":"Founder of North Korea's hereditary communist dictatorship",
 "Pol Pot":"Khmer Rouge leader responsible for the Cambodian genocide",
 "Nicolae Ceaușescu":"Communist dictator of Romania, overthrown in 1989",
 "Josip Broz Tito":"Leader of socialist Yugoslavia and the Non-Aligned Movement",
 "Ruhollah Khomeini":"Leader of the Iranian Revolution and founder of the Islamic Republic",
 "Saddam Hussein":"Ba'athist dictator of Iraq",
 "Louis XIV":"French 'Sun King', symbol of absolute monarchy",
 "Joseph II":"Habsburg emperor and enlightened reformer",
 "Frederick the Great":"Prussian king, military reformer and enlightened absolutist",
 "John Locke":"English philosopher of natural rights and government by consent",
 "Thomas Hobbes":"English philosopher who argued for an absolute sovereign to secure peace",
 "Jean-Jacques Rousseau":"Philosopher of the social contract and popular sovereignty",
 "Immanuel Kant":"German philosopher of moral autonomy and perpetual peace",
 "Karl Marx":"Philosopher and economist, founder of Marxism",
 "Friedrich Engels":"Co-author with Marx of The Communist Manifesto",
 "Rosa Luxemburg":"Revolutionary Marxist and critic of authoritarian socialism",
 "Antonio Gramsci":"Italian Marxist theorist of cultural hegemony",
 "Eduard Bernstein":"German theorist of reformist social democracy",
 "Peter Kropotkin":"Russian anarchist and theorist of mutual aid",
 "Mikhail Bakunin":"Russian revolutionary anarchist",
 "Pierre-Joseph Proudhon":"French anarchist who asked 'What is property?'",
 "Murray Rothbard":"American economist and founder of anarcho-capitalism",
 "Robert Nozick":"American philosopher of the minimal state",
 "Ayn Rand":"Novelist and philosopher of rational self-interest",
 "John Rawls":"American philosopher of justice as fairness",
 "Isaiah Berlin":"British philosopher of liberty and value pluralism",
 "Michael Oakeshott":"British conservative philosopher of tradition and practice",
 "Roger Scruton":"British conservative philosopher",
 "Carl Schmitt":"German jurist and critic of liberal democracy",
 "Thomas Piketty":"French economist of inequality and wealth",
 "Murray Bookchin":"American theorist of social ecology and municipalism",
 "Arne Næss":"Norwegian philosopher of deep ecology",
 "Peter Singer":"Australian ethicist of animal liberation and effective altruism",
 "Naomi Klein":"Canadian author and critic of corporate globalisation",
 "Frantz Fanon":"Anti-colonial psychiatrist and theorist of decolonisation",
 "Hans Morgenthau":"Founder of classical realism in international relations",
 "Henry Kissinger":"US Secretary of State and practitioner of realpolitik",
 "Zbigniew Brzezinski":"US National Security Adviser and geostrategist",
 "Joseph Nye":"American scholar who coined 'soft power'",
 "Samuel P. Huntington":"American political scientist of the 'clash of civilizations'",
 "Robert Kagan":"American foreign-policy writer on US power",
 "Altiero Spinelli":"Italian founding figure of European federalism",
 "Jean Monnet":"French architect of European integration",
 "Robert Schuman":"French statesman who launched the European Coal and Steel Community",
 "Konrad Adenauer":"First Chancellor of West Germany",
 "Willy Brandt":"West German Chancellor known for Ostpolitik",
 "Clement Attlee":"British Prime Minister who built the postwar welfare state",
 "Tony Blair":"British Labour Prime Minister of the Third Way",
 "Franklin D. Roosevelt":"US President of the New Deal and the Second World War",
 "Ronald Reagan":"US President of tax cuts, deregulation and Cold War pressure",
 "Gro Harlem Brundtland":"Norwegian Prime Minister and champion of sustainable development",
 "Václav Klaus":"Czech Prime Minister and President, market reformer and Eurosceptic",
 "Emmanuel Macron":"French President and advocate of European sovereignty",
 "Mahatma Gandhi":"Leader of India's non-violent independence movement",
 "Jawaharlal Nehru":"First Prime Minister of India",
 "Sun Yat-sen":"Founding father of the Republic of China",
 "Mustafa Kemal Atatürk":"Founder of the secular Turkish Republic",
 "Simón Bolívar":"Leader of South American independence",
 "Julius Nyerere":"First President of Tanzania and theorist of African socialism",
 "Kwame Nkrumah":"First President of Ghana and Pan-Africanist",
 "Gamal Abdel Nasser":"Egyptian President and leader of Arab nationalism",
 "Fidel Castro":"Leader of the Cuban Revolution and communist Cuba",
 "Che Guevara":"Argentine-born Marxist revolutionary",
 "Ho Chi Minh":"Vietnamese communist revolutionary leader",
 "Deng Xiaoping":"Chinese leader who opened the economy to markets",
 "Park Chung-hee":"South Korean military ruler of rapid industrialisation",
 "Juan Perón":"Argentine President and founder of Peronism",
 "George Washington":"First President of the United States",
 "Thomas Jefferson":"Author of the US Declaration of Independence",
 "Alexander Hamilton":"First US Treasury Secretary and federalist",
 "Abraham Lincoln":"US President who preserved the Union and ended slavery",
 "Napoleon Bonaparte":"French emperor and military conqueror",
 "Otto von Bismarck":"Chancellor who unified Germany and founded social insurance",
 "Catherine the Great":"Enlightened empress of Russia",
 "Peter the Great":"Tsar who modernised and Westernised Russia",
 "Itō Hirobumi":"First Prime Minister of Japan and author of the Meiji constitution",
 "Edvard Beneš":"Czechoslovak President and co-founder of the republic",
 "Milan Rastislav Štefánik":"Slovak astronomer, general and co-founder of Czechoslovakia",
 "Klement Gottwald":"First communist President of Czechoslovakia",
 "Alexander Dubček":"Leader of the Prague Spring",
 "Józef Piłsudski":"Polish independence leader and authoritarian statesman",
 "Mikhail Gorbachev":"Last Soviet leader, reformer of glasnost and perestroika",
 "Ludwig von Mises":"Austrian School economist and defender of free markets",
 "Jacques Delors":"European Commission President who built the single market",
 "Simone Veil":"French minister, Holocaust survivor and first elected President of the European Parliament",
 "Golda Meir":"Prime Minister of Israel",
 "Ursula von der Leyen":"President of the European Commission",
 "Mario Draghi":"Former ECB President and Italian Prime Minister",
 "Volodymyr Zelenskyy":"President of Ukraine during the Russian invasion",
 "Pedro Sánchez":"Socialist Prime Minister of Spain",
 "Keir Starmer":"Labour Prime Minister of the United Kingdom",
 "Friedrich Merz":"CDU leader and German Chancellor",
 "Giorgia Meloni":"Prime Minister of Italy, leader of Brothers of Italy",
 "Viktor Orbán":"Hungarian Prime Minister and advocate of 'illiberal democracy'",
 "Javier Milei":"Libertarian President of Argentina",
 "Luiz Inácio Lula da Silva":"Workers' Party President of Brazil",
 "Narendra Modi":"Prime Minister of India, leader of the BJP",
 "Xi Jinping":"General Secretary of the Chinese Communist Party",
 "Vladimir Putin":"President of Russia",
 "Bernie Sanders":"American democratic socialist senator",
 "Jacinda Ardern":"Former Labour Prime Minister of New Zealand",
 "Sanna Marin":"Former Social Democratic Prime Minister of Finland",
 "Karel Kramář":"First Prime Minister of Czechoslovakia and national democrat",
 "Antonín Švehla":"Agrarian leader and interwar Czechoslovak Prime Minister",
 "Jan Masaryk":"Czechoslovak Foreign Minister and diplomat",
 "Ferdinand Peroutka":"Czech journalist and liberal democrat",
 "Jan Patočka":"Czech philosopher and Charter 77 spokesman",
 "Madeleine Albright":"Czech-born US Secretary of State",
 "Karel Schwarzenberg":"Czech Foreign Minister and TOP 09 founder",
 "Miloš Zeman":"Former Czech Prime Minister and President",
 "Milan Kundera":"Czech-French novelist",
 "George Orwell":"English writer of Nineteen Eighty-Four and Animal Farm",
 "Aldous Huxley":"English writer of Brave New World",
 "Albert Camus":"French-Algerian writer and philosopher of revolt",
 "Max Weber":"German sociologist of bureaucracy, authority and politics",
 "Joseph Schumpeter":"Economist of innovation and creative destruction",
 "John Kenneth Galbraith":"American Keynesian economist",
 "Joseph Stiglitz":"Nobel economist and critic of market fundamentalism",
 "Mariana Mazzucato":"Economist of the entrepreneurial state",
 "Noam Chomsky":"Linguist and left-libertarian critic of US foreign policy",
 "Robert Putnam":"American political scientist of social capital",
 "Michael Sandel":"American communitarian philosopher",
 "Martha Nussbaum":"American philosopher of capabilities and justice",
 "Thomas Sowell":"American free-market economist",
 "Steven Pinker":"Psychologist and defender of Enlightenment progress",
 "Václav Smil":"Czech-Canadian scientist of energy and material realities",
 "Bjørn Lomborg":"Danish author who questions climate-policy priorities",
 "Greta Thunberg":"Swedish climate activist",
 "Fareed Zakaria":"American journalist and foreign-affairs commentator",
 "Alexei Navalny":"Russian opposition leader who died in prison",
 "Aung San Suu Kyi":"Burmese democracy leader and Nobel laureate",
 "Tsai Ing-wen":"Former President of Taiwan",
 "Shigeru Yoshida":"Postwar Prime Minister who shaped Japan's security doctrine",
 "Konstantinos Karamanlis":"Greek statesman who restored democracy and joined the EC",
 "Lech Wałęsa":"Leader of Solidarity and President of Poland",
 "Plato":"Greek philosopher of the ideal state ruled by philosophers",
 "Aristotle":"Greek philosopher of politics, ethics and the mixed constitution",
 "Confucius":"Chinese philosopher of virtue, hierarchy and good government",
 "Laozi":"Chinese sage of Daoism and minimal government",
 "Ibn Khaldun":"North African historian of social cohesion and the rise and fall of states",
 "Thomas Aquinas":"Medieval theologian of natural law",
 "Hugo Grotius":"Dutch founder of international law",
 "Baruch Spinoza":"Dutch philosopher of tolerance and free thought",
 "David Hume":"Scottish philosopher and sceptic",
 "Voltaire":"French Enlightenment writer and champion of tolerance",
 "Jeremy Bentham":"English founder of utilitarianism",
 "G. W. F. Hegel":"German philosopher of history and the state",
 "Auguste Comte":"French founder of positivism and sociology",
 "Herbert Spencer":"English philosopher of evolution and the minimal state",
 "John Dewey":"American philosopher of democracy and education",
 "Jürgen Habermas":"German philosopher of deliberative democracy",
 "Jan Amos Komenský":"Czech educator and philosopher, 'teacher of nations'",
 "Augustus":"First Roman emperor",
 "Marcus Aurelius":"Roman emperor and Stoic philosopher",
 "Cyrus the Great":"Founder of the Achaemenid Persian Empire",
 "Ashoka":"Indian emperor who renounced war and promoted Buddhism",
 "Qin Shi Huang":"First emperor of a unified China",
 "Charlemagne":"Frankish king and first medieval Western emperor",
 "Charles IV, Holy Roman Emperor":"King of Bohemia and Holy Roman Emperor who made Prague an imperial capital",
 "George of Poděbrady":"Hussite King of Bohemia who proposed a European peace union",
 "Akbar":"Mughal emperor known for religious tolerance",
 "Elizabeth I":"Queen of England",
 "Suleiman the Magnificent":"Ottoman sultan at the height of the empire",
 "Maria Theresa":"Habsburg ruler and reformer",
 "Emperor Meiji":"Emperor during Japan's rapid modernisation",
 "Queen Victoria":"Queen of the United Kingdom and Empress of India",
 "Genghis Khan":"Founder of the Mongol Empire",
 "Jan Hus":"Czech church reformer burned at the stake in 1415",
 "Martin Luther":"German leader of the Protestant Reformation",
 "Oliver Cromwell":"Lord Protector of the English Commonwealth",
 "Maximilien Robespierre":"Jacobin leader of the French Revolution's Terror",
 "Giuseppe Mazzini":"Italian republican and nationalist",
 "Giuseppe Garibaldi":"General of Italian unification",
 "Lajos Kossuth":"Leader of the Hungarian revolution of 1848",
 "Toussaint Louverture":"Leader of the Haitian Revolution",
 "Frederick Douglass":"American abolitionist and writer",
 "Emmeline Pankhurst":"Leader of the British suffragette movement",
 "Martin Luther King Jr.":"Leader of the American civil rights movement",
 "Benjamin Disraeli":"British Conservative Prime Minister of one-nation conservatism",
 "William Ewart Gladstone":"British Liberal Prime Minister",
 "Theodore Roosevelt":"US President of progressive reform and conservation",
 "Woodrow Wilson":"US President who proposed the League of Nations",
 "John F. Kennedy":"US President during the Cuban Missile Crisis",
 "Lyndon B. Johnson":"US President of the Great Society and civil rights laws",
 "Richard Nixon":"US President who opened relations with China",
 "Helmut Schmidt":"Social Democratic Chancellor of West Germany",
 "Helmut Kohl":"Chancellor of German reunification",
 "François Mitterrand":"Socialist President of France",
 "Pierre Trudeau":"Liberal Prime Minister of Canada",
 "Indira Gandhi":"Prime Minister of India",
 "Benazir Bhutto":"Prime Minister of Pakistan",
 "Kim Dae-jung":"South Korean President of the Sunshine Policy",
 "Ellen Johnson Sirleaf":"President of Liberia and Nobel laureate",
 "Barack Obama":"44th President of the United States",
 "Joe Biden":"46th President of the United States",
 "Donald Trump":"45th and 47th President of the United States",
 "Recep Tayyip Erdoğan":"President of Turkey",
 "Andrej Babiš":"Czech Prime Minister and founder of ANO",
 "Petr Pavel":"President of the Czech Republic and former NATO general",
 "Zuzana Čaputová":"Former President of Slovakia",
 "Robert Fico":"Prime Minister of Slovakia, leader of Smer"
});

// Descriptions supplied with later catalogue additions.
if(typeof PERSON_NOTES_EXTRA!=="undefined")for(const [k,v] of Object.entries(PERSON_NOTES_EXTRA))if(!PERSON_NOTES[k])PERSON_NOTES[k]=v;

// Flags for historical states: the present-day flag where it is the same design, otherwise the historical flag from Wikimedia Commons.
Object.assign(HISTORY_FLAGS,{"Tokugawa Japan":"jp","Revolutionary France (Jacobin)":"fr","First French Empire":"fr","Victorian Britain":"gb","Swiss Confederation (1848)":"ch","Kemalist Turkey":"tr","Swedish folkhemmet":"se","Maoist China":"cn","Chile under Allende":"cl","Chile under Pinochet":"cl","Singapore under Lee Kuan Yew":"sg","Czechoslovak Socialist Republic":"cz","Russian Provisional Government":"ru","Imperial Japan (1930s)":"jp","United States under the New Deal":"us","Fifth Republic under de Gaulle":"fr","Czechoslovakia during the Prague Spring":"cz","Czech and Slovak Federative Republic":"cz"});
const HISTORY_FLAG_FILES={"Roman Republic":"Vexilloid of the Roman Empire.svg","Roman Empire under Augustus":"Vexilloid of the Roman Empire.svg","Republic of Venice":"Flag of the Most Serene Republic of Venice.svg","Florentine Republic":"Flag of the Republic of Florence.svg","Dutch Republic":"Prinsenvlag.svg","United States in the Federalist era":"Flag of the United States (1795–1818).svg","Kingdom of Sardinia (constitutional era)":"Flag of the Kingdom of Sardinia (1848).svg","Soviet Union":"Flag of the Soviet Union.svg","East Germany":"Flag of East Germany.svg","France under Louis XIV":"Royal Standard of the King of France.svg","Prussia under Frederick the Great":"Flag of the Kingdom of Prussia (1803–1892).svg","Byzantine Empire":"Byzantine imperial flag, 14th century.svg","Holy Roman Empire":"Banner of the Holy Roman Emperor (after 1400).svg","Polish–Lithuanian Commonwealth":"Banner of the Polish-Lithuanian Commonwealth.svg","Ottoman Empire":"Flag of the Ottoman Empire (1844–1922).svg","Qing China":"Flag of China (1889–1912).svg","German Empire under Bismarck":"Flag of the German Empire.svg","Austria-Hungary":"Flag of Austria-Hungary (1869-1918).svg","Fascist Italy":"Flag of Italy (1861–1946).svg","Francoist Spain":"Flag of Spain (1945–1977).svg","Yugoslavia under Tito":"Flag of the Socialist Federal Republic of Yugoslavia.svg","Achaemenid Persia":"Standard of Cyrus the Great.svg","Kingdom of Bohemia under Charles IV":"Flag of Bohemia.svg","Republic of Ragusa":"Flag of the Republic of Ragusa.svg","Habsburg Spain":"Flag of Cross of Burgundy.svg","Paris Commune":"Red flag.svg","Revolutionary Catalonia":"Anarchist flag.svg","Free Territory (Makhnovia)":"Black flag.svg","Apartheid South Africa":"Flag of South Africa (1928–1994).svg","Democratic Kampuchea":"Flag of Democratic Kampuchea.svg"};
function historyFlagUrl(p){const f=p&&p.kind==="regime"&&HISTORY_FLAG_FILES[p.name];return f?"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(f.replace(/ /g,"_"))+"?width=320":null}
// V37 tags
(AXIS_TAGS.x??=[]).push(["t","sectortax","Sector taxes",["One rate for all sectors","Extra tax on high-profit sectors"]],["t","invrelief","Investment tax breaks",["Same rules for all","Support them"]]);
(AXIS_TAGS.d??=[]).push(["t","civilservice","Civil service",["Flexible agencies","Permanent career service"]],["t","politappoint","Senior officials",["Protected from political replacement","Replaceable by government"]]);
(AXIS_TAGS.t??=[]).push(["t","overthrow","Against dictatorship",["Negotiated transition","Break with the regime"]]);

// V42: traditions of thought.
(AXIS_TAGS.d??=[]).push(["trad","moral","Moral reasoning"]);(AXIS_TAGS.ideodip??=[]).push(["trad","ir","View of international relations"]);
function rankedTraditions(r,group){return TRADITIONS.filter(t=>t[1]===group&&Number.isFinite(r.bonus?.[t[0]])).map(t=>{
 const x=r.bonus.irpower,b=t[0]!=="irreal"||!Number.isFinite(x)?null:x>=.6?REALISM_BRANCHES.offensive:x<=.4?REALISM_BRANCHES.defensive:null;
 return {score:r.bonus[t[0]],t:b?[t[0],t[1],b[0],b[1],b[2]]:t}}).sort((a,b)=>b.score-a.score)}
function heldTraditions(r,group){return rankedTraditions(r,group).filter(x=>x.score>=.6).map(x=>x.t)}
// The best supported tradition of a group, or several when they are tied.
function leadTraditions(r,group){const all=rankedTraditions(r,group),top=all[0]?.score??0;return top>=.6?all.filter(x=>x.score>=top-.001).map(x=>x.t):[]}
function thinkerNote(name){const branch=Object.values(REALISM_BRANCHES).find(b=>b[2].includes(name));if(branch)return branch[0];const t=TRADITIONS.filter(x=>x[4].includes(name)).map(x=>x[2]);return t.length?t.join(", "):""}
const TRADITION_GROUPS=[["moral","Moral & political philosophy","How you judge whether a policy is right."],["ir","International relations theory","How you think world politics works."]];
const traditionsMeasured=r=>TRADITIONS.some(t=>Number.isFinite(r.bonus?.[t[0]]));
function traditionPeople(t){return '<div class="tradition-people">'+t[4].map(n=>byName("person",n)).filter(Boolean).map(p=>infoLink(p,esc(p.name),"tradition-person")).join("")+'</div>'}
function traditionsUnmeasured(){return '<p class="muted">This is measured in the Standard and Complete tests. If you took the test in this browser, you can continue with the remaining questions.</p>'}
function philosophyPage(r=result){
 const head=sectionHead("Philosophy","Separate from your ideology: a liberal, a conservative or a socialist can hold any of these views.");
 if(!traditionsMeasured(r))return '<section class="card section">'+head+traditionsUnmeasured()+'</section>';
 return head+'<div class="two">'+TRADITION_GROUPS.map(([g,title,sub])=>{const all=rankedTraditions(r,g),lead=leadTraditions(r,g);
  return '<section class="card tradition-group"><small>'+esc(sub)+'</small><h3>'+esc(title)+'</h3>'+(lead.length?lead.map(t=>'<div class="tradition tradition-lead"><h2>'+esc(t[2])+'</h2><p>'+esc(t[3])+'</p>'+traditionPeople(t)+'</div>').join(""):'<p class="muted">None of these views clearly stands out in your answers.</p>')+
  '<div class="tradition-ranking">'+all.map(({t,score})=>'<details class="tradition-row"><summary><span>'+esc(t[2])+'</span><strong>'+pct(score*100)+'</strong><span class="rankbar"><i style="width:'+Math.round(score*100)+'%"></i></span></summary><p class="muted">'+esc(t[3])+'</p>'+traditionPeople(t)+'</details>').join("")+'</div></section>'}).join("")+'</div>'}
function overviewPhilosophy(r=result){return '<section class="card section overview-philosophy">'+sectionHead("Philosophy","Your moral view and your view of world politics, separate from ideology.",tabAction("philosophy","Explore philosophy"))+
 (traditionsMeasured(r)?'<div class="two">'+TRADITION_GROUPS.map(([g,title])=>{const lead=leadTraditions(r,g);return '<div class="tradition"><small>'+esc(title)+'</small><h3>'+(lead.length?esc(lead.slice(0,2).map(t=>t[2]).join(" · ")):"No clear preference")+'</h3>'+(lead.length?'<p class="muted">'+esc(lead[0][3])+'</p>'+traditionPeople(lead[0]):"")+'</div>'}).join("")+'</div>':traditionsUnmeasured())+'</section>'}

// V43: domestic state structure. A federation is a specific guarantee; otherwise the decentralisation value says how much is left to regions.
(AXIS_TAGS.g??=[]).push(["dom","domfed","State structure"]);
function domesticStructureLabel(r){const v=r.bonus?.domfed,x=r.axis?.g,net=x?(x[1]-x[0])/100:null;
 if(Number.isFinite(v)&&v>=.67)return "Domestic federation";
 const unitary=Number.isFinite(v)&&v<=.33;
 if(net!==null&&net<=-.2)return unitary?"Decentralised unitary state":Number.isFinite(v)?"Decentralised":"Decentralised regions";
 if(net!==null&&net>=.2)return "Centralised state";
 return unitary?"Unitary state":Number.isFinite(v)?"Mixed":null}

// V44: view of women's rights. The feminist schools are named only for people who also support equality of women and men.
(AXIS_TAGS.s??=[]).push(["wr","womensex","Women’s rights"]);
function womensRightsLabel(r){const sex=r.bonus?.womensex,open=r.bonus?.womenincl,f=Number.isFinite;if(!f(sex)||!f(open))return null;
 const feminist=f(r.bonus?.femi)&&r.bonus.femi>=.67;
 if(sex>=.67&&open<=.33)return feminist?"Gender-critical feminism":"Based on biological sex";
 if(sex<=.33&&open>=.67)return feminist?"Trans-inclusive feminism":"Gender identity included";
 if(sex>=.67&&open>=.67)return "Sex-based, no conflict with trans rights";
 if(sex>=.67)return "Partly based on biological sex";
 if(open>=.67)return "No conflict with trans rights";
 if(open<=.33)return "Conflict with trans rights seen";
 return "Mixed"}
