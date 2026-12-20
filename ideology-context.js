/* Historical context for the app's editorial taxonomy. Historical traditions are not claimed to be identical to our model-defined shades. */
const HISTORY_SOURCES={
 liberal:["Stanford Encyclopedia: Liberalism","https://plato.stanford.edu/entries/liberalism/"],
 republic:["Stanford Encyclopedia: Republicanism","https://plato.stanford.edu/Entries/republicanism/"],
 conservative:["Stanford Encyclopedia: Conservatism","https://plato.stanford.edu/entries/conservatism/"],
 socialist:["Stanford Encyclopedia: Socialism","https://plato.stanford.edu/entries/socialism/"],
 socialdem:["Oxford Bibliographies: European Social Democracy","https://academic.oup.com/reference/62402/reference-article-abstract/555456429"],
 anarchist:["Stanford Encyclopedia: Anarchism","https://plato.stanford.edu/entries/anarchism/"],
 libertarian:["Stanford Encyclopedia: Libertarianism","https://plato.stanford.edu/entries/libertarianism/"],
 green:["Cambridge History: Green Political Theory","https://www.cambridge.org/core/books/abs/cambridge-history-of-twentiethcentury-political-thought/green-political-theory/FBBCEE97C3F97DD003BE8DC33FF073D7"],
 nationalist:["Stanford Encyclopedia: Nationalism","https://plato.stanford.edu/entries/nationalism/index.html"],
 world:["OpenStax: Nationalism, Liberalism and Conservatism","https://openstax.org/books/world-history-volume-2/pages/7-4-nationalism-liberalism-conservatism-and-the-political-order"],
 federal:["Stanford Encyclopedia: Federalism","https://plato.stanford.edu/archives/spr2026/entries/federalism/"],
 realism:["Stanford Encyclopedia: Political Realism","https://plato.stanford.edu/entries/realism-intl-relations/"],
 ordoliberal:["ifo Institute: History of Ordoliberalism","https://www.ifo.de/en/cesifo/publications/2023/working-paper/renaissance-ordoliberalism-1970s-and-1980s"],
 expertise:["Encyclopedia: Technocracy","https://www.mdpi.com/2673-8392/5/4/194"],
 authoritarian:["Cambridge World History: Communism and Fascism","https://www.cambridge.org/core/books/abs/cambridge-world-history/communism-and-fascism/53239684CEF298D0D192E81E430506C6"]
};
const FAMILY_HISTORY={
 "Liberalism":["17th–19th centuries","Liberal traditions grew out of arguments over religious toleration, individual liberty, constitutional rule and limits on government. Over time, disputes over property, participation and social opportunity created different liberal traditions.","liberal","world"],
 "Conservatism":["Late 18th–19th centuries","Modern conservatism crystallised in response to revolutionary upheaval. Its traditions emphasise continuity, inherited institutions and gradual change, but differ over markets, democracy, religion and national identity.","conservative","world"],
 "Social democracy & socialism":["19th century","Industrialisation and the labour movement fostered competing theories of social ownership, equality and worker power. Electoral reformers, democratic socialists and decentralised socialist traditions developed different routes to those goals.","socialist","socialdem"],
 "Libertarianism & anarchism":["19th–20th centuries","Arguments against coercive power connected very different traditions of voluntary association and individual liberty. They diverged over property, markets and whether any state could be justified.","anarchist","libertarian"],
 "Green politics":["19th-century roots; 1960s–1980s movements","Conservation and criticism of industrial society preceded the rise of modern environmental movements and Green parties. The tradition includes differing views on economic growth, technology and social organisation.","green"],
 "Centrism & governance":["Multiple historical roots","This is an editorial grouping in Poli, not a single historic ideology. It brings together institutional pragmatism, reform, federalism, expert-led governance and competing approaches to international cooperation.","federal","expertise"],
 "Nationalism & authoritarianism":["19th–20th centuries; distinct traditions","Modern nationalism grew around national self-determination and political community. Authoritarian movements and revolutionary one-party regimes arose from other, sometimes overlapping traditions. This broad catalog group does not equate civic nationalism with authoritarianism.","nationalist","authoritarian"]
};
const BRANCH_HISTORY={
 "Civic & constitutional":["Enlightenment and republican traditions","The branch combines constitutional limits on power and individual rights with civic participation, equality under law and shared citizenship. Republican ideas about active citizenship have older roots than modern liberalism.","republic","liberal"],
 "Social & progressive":["Late 19th and early 20th centuries","Social liberals argued that legal freedom alone was insufficient when poverty and unequal opportunity restricted people’s choices. Progressive variants place greater weight on reform and equal access to institutions.","liberal"],
 "Market & innovation":["Classical political economy; 20th-century market reform","Classical liberal economic thought and later market-oriented reform traditions emphasised enterprise. Ordoliberalism in 1930s and 1940s Germany developed the case for strong rules protecting competition; modern innovation-oriented models extend these debates.","liberal","ordoliberal"],
 "Internationalist":["19th-century cooperation; modern international institutions","Liberal international thought emphasises cooperation and institutional restraints on conflict. Federal approaches ask when shared authority is preferable to treaties between independent governments.","realism","federal"],
 "Liberal & constitutional":["19th-century constitutional politics","This branch brings conservative concern for continuity together with constitutional government and liberal rights. Its modern models differ in how strongly they prioritise free markets or social tradition.","conservative","liberal"],
 "Traditional & communitarian":["Post-revolutionary conservatism","Critiques of abrupt change placed emphasis on inherited practices, obligations and community. Later variants balance those concerns differently against collective welfare and constitutional government.","conservative"],
 "National & protectionist":["19th-century national movements","National self-government and conservative continuity need not imply the same economics. This catalog branch connects national priorities with differing approaches to trade, community and institutions.","nationalist","world"],
 "Reformist left":["Late 19th-century labour movements","Social-democratic movements grew through trade unions and electoral parties. Reformist models pursue social protection and redistribution through democratic institutions rather than a single required form of collective ownership.","socialdem","socialist"],
 "Democratic socialism":["19th-century socialist traditions","Democratic socialist thought combines social control of productive resources with democratic decision-making. Debates over markets, public ownership and worker control are central to its internal variety.","socialist"],
 "Libertarian left":["19th-century labour and anti-authoritarian traditions","Decentralised socialism and syndicalist currents challenge both concentrated private ownership and centralised state control. Local or workplace institutions play different roles in these traditions.","socialist","anarchist"],
 "Market libertarian":["19th-century individualism; 20th-century libertarian theory","Market-oriented libertarians emphasise freedom of exchange, individual rights and limits on coercion. Their approaches range from a strictly limited state to market-based alternatives to state authority.","libertarian"],
 "Anarchist left":["19th-century socialist and anarchist movements","Anarchist socialist traditions emphasised self-government and resistance to hierarchical authority. Cooperative ownership, mutual exchange and communal organisation offer different alternatives to centralised rule.","anarchist","socialist"],
 "Ecological":["Conservation and modern Green movements","Ecological political thought includes conservationist roots, criticism of industrial growth and later environmental activism. Different shades disagree about technological solutions, markets and the importance of local community.","green"],
 "Pragmatic & institutional":["Constitutional reform traditions","This model-defined branch groups preferences for institutional problem-solving and negotiated reform rather than a single inherited doctrine. Federal and subsidiarity-oriented models also debate how authority should be distributed.","federal"],
 "Expertise & development":["Industrial era and 20th-century administration","Technocratic ideas emerged alongside industrialisation and the growing role of specialised knowledge. Development-oriented alternatives vary between expert influence within democracy and more concentrated administrative authority.","expertise"],
 "International relations":["Classical and modern strategic thought","Realist approaches stress power, security and national interests, while internationalist and federal approaches explore the role of cooperation and common institutions. Poli models alternative combinations rather than treating them as one tradition.","realism","federal"],
 "National collectivism":["19th-century national self-determination","National identity can be based on shared citizenship and can combine with redistributive or market economics. These civic and economic variations have distinct implications for individual freedom and political authority.","nationalist"],
 "Authoritarian right":["Disparate historical roots; interwar radical movements","This branch groups models favouring more concentrated political power, including historically distinct monarchist and extreme authoritarian currents. Fascism arose as a specifically modern radical movement; these models are not interchangeable.","authoritarian"],
 "Revolutionary state socialism":["19th-century socialist ideas; 1917 and after","Revolutionary Marxist movements sought systemic economic transformation. In the 20th century, Leninist one-party states adopted centralised political and economic institutions, distinct from democratic and decentralised socialist alternatives.","authoritarian","socialist"]
};
function contextSources(keys){return '<div class="history-sources">'+[...new Set(keys)].filter(k=>HISTORY_SOURCES[k]).map(k=>'<a href="'+esc(HISTORY_SOURCES[k][1])+'" target="_blank" rel="noopener noreferrer">'+esc(HISTORY_SOURCES[k][0])+' ↗</a>').join("")+'</div>'}
function ideologicalHistory(model,compact=false){
 const {best,familyBranches}=model,family=FAMILY_HISTORY[best.family],branch=BRANCH_HISTORY[best.branch];
 const step=(title,label,record)=>record?'<article class="lineage-step"><small>'+esc(title)+'</small><h4>'+esc(label)+'</h4><span class="lineage-era">'+esc(record[0])+'</span><p>'+esc(record[1])+'</p>'+contextSources(record.slice(2))+'</article>':"";
 const parent=best.parent&&best.parent!==best.name?best.parent:null;
 return '<div class="ideology-story"><h3>Historical lineage</h3><div class="ideology-lineage">'+step("Tradition",best.family,family)+step("Branch",best.branch,branch)+'<article class="lineage-step shade-lineage"><small>Your closest shade</small><h4>'+esc(best.name)+'</h4><span class="lineage-era">'+(parent?'Modeled variant of '+esc(parent):"Contemporary reference model")+'</span><p>'+esc(best.description||IDEO_TEXT[best.name]||"Closest overall modeled tradition.")+'</p><p class="muted">This is an editorial reference point, not proof of membership in a historical movement.</p></article></div>'+(!compact&&familyBranches.length>1?'<details class="section"><summary>How the other branches developed</summary><div class="ideology-branch-histories">'+familyBranches.filter(b=>b.branch!==best.branch).map(b=>step("Related branch",b.branch,BRANCH_HISTORY[b.branch])).join("")+'</div></details>':"")+'</div>';
}
const MOTTO_CONTEXT={
 b0:"Solidarity across national borders",b1:"Priority for national interests",c0:"The influence of social conditions",e0:"Ecological limits and environmental care",j0:"Rehabilitation and reintegration",j1:"Punishment and public order",m1:"Economic autonomy and market freedom",p0:"Collective economic ownership",p1:"Private ownership and enterprise",s1:"Social continuity and tradition",t0:"Fundamental political change"
};
function ideologyMotto(r=result){
 const scores=Object.fromEntries(Object.entries(r.axis).map(([k,a])=>[k,a.map(n=>n/100)]));
 const motto=flagMotto(scores,r.bonus);
 return '<div class="ideology-motto"><div class="motto-head"><div><small>Your three-word motto</small><h3>'+esc(motto.slogan)+'</h3></div>'+tabAction("flag","Your flag")+'</div><div class="motto-explanation">'+motto.entries.map(x=>'<div><b>'+esc(x.word)+'</b><p>'+esc(x.name?MOTTO_CONTEXT[x.name]:"Neutral fallback; no measured motto signal")+'</p>'+(x.name?'<small>'+pct(x.value*100)+' on the corresponding original pole</small>':'')+'</div>').join("")+'</div><p class="muted">The PolitiScales motto is a symbolic summary of your original eight value axes, not a new ideological score.</p></div>';
}
function affinityTriangleModel(model){
 const primary=model.best,ally=model.allies[0]?.top,distant=model.distant.find(p=>p.name!==primary.name&&p.name!==ally?.name);
 if(!ally||!distant)return null;
 const anchors=[primary,ally,distant],points=[[160,25],[27,210],[293,210]];
 const inverse=anchors.map(p=>1/Math.max(1,100-p.score)**2),sum=inverse.reduce((x,y)=>x+y,0);
 const shares=inverse.map(v=>v/sum),position=points.reduce((p,d,i)=>[p[0]+shares[i]*d[0],p[1]+shares[i]*d[1]],[0,0]);
 return {anchors,points,position};
}
function affinityTriangle(model){
 const triangle=affinityTriangleModel(model);if(!triangle)return "";
 const {anchors,points,position:[x,y]}=triangle;
 const colors=anchors.map(p=>IDEOLOGY_TREE.find(t=>t[0]===p.family)?.[1]||"#607b82");
 const labels=["Closest shade","Closest distinct family","Most distant shade"];
 const svg='<svg class="affinity-triangle-svg" viewBox="0 0 320 236" role="img" aria-label="'+esc("Relative proximity: "+anchors.map(p=>p.name+" "+scoreLabel(p)).join(", "))+'"><polygon points="'+points.map(p=>p.join(",")).join(" ")+'" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/><path d="M93.5 117.5 L226.5 117.5 L160 210 Z" stroke="var(--line)" stroke-dasharray="4 5" fill="none"/>'+points.map(([px,py],i)=>'<line x1="'+px+'" y1="'+py+'" x2="'+x.toFixed(2)+'" y2="'+y.toFixed(2)+'" stroke="'+colors[i]+'" stroke-width="1.5" stroke-dasharray="4 4" opacity=".8"/><circle cx="'+px+'" cy="'+py+'" r="14" fill="'+colors[i]+'" stroke="var(--paper)" stroke-width="2"/><text x="'+px+'" y="'+(py+4)+'" fill="white" text-anchor="middle" font-size="12" font-weight="750">'+(i+1)+'</text>').join("")+'<circle cx="'+x.toFixed(2)+'" cy="'+y.toFixed(2)+'" r="13" fill="var(--paper)" stroke="var(--accent)" stroke-width="3"/><circle cx="'+x.toFixed(2)+'" cy="'+y.toFixed(2)+'" r="6" fill="var(--accent)"/><text x="'+Math.max(35,Math.min(285,x))+'" y="'+Math.max(12,y-19)+'" text-anchor="middle" class="triangle-you" font-weight="750" font-size="13">YOU</text></svg>';
 return '<div class="ideology-proximity"><h3>Your ideological triangle</h3><div class="triangle-layout"><div class="triangle-plot">'+svg+'</div><div class="triangle-legend">'+anchors.map((p,i)=>infoLink(p,'<span class="triangle-index" style="background:'+colors[i]+'">'+(i+1)+'</span><span class="triangle-name"><small>'+esc(labels[i])+'</small><b>'+esc(p.name)+'</b><small>'+esc(p.family+' / '+p.branch)+'</small></span><strong>'+scoreLabel(p)+'</strong>',"triangle-legend-row")).join("")+'</div></div><p class="muted">The marker is pulled towards the three references by inverse squared distance from their affinity scores. It shows relative proximity, not a second political compass, literal geometric distance or percentages of identity.</p></div>';
}
function ideologicalEvidence(r,p){
 const vec=vectorFor(r);
 const rows=MAIN_AXES.map(a=>{const x=vec[a[0]],y=p.vector[a[0]];return Number.isFinite(x)&&Number.isFinite(y)?{a,x,y,d:Math.abs(x-y)}:null}).filter(Boolean);
 const pole=(a,v)=>Math.abs(v)<.08?"Balanced":a[v<0?1:2];
 const common=rows.filter(q=>Math.abs(q.x)>=.12&&Math.abs(q.y)>=.12&&Math.sign(q.x)===Math.sign(q.y)).sort((a,b)=>a.d-b.d).slice(0,3);
 const different=[...rows].filter(q=>q.d>=.16).sort((a,b)=>b.d-a.d).slice(0,3);
 return {common:common.map(q=>({axis:AX_META[q.a[0]][0],text:pole(q.a,q.x)})),different:different.map(q=>{
  const your=pole(q.a,q.x),ref=pole(q.a,q.y);
  return {axis:AX_META[q.a[0]][0],text:your===ref?(your+"; "+(Math.abs(q.x)>Math.abs(q.y)?"your inclination is stronger":"the reference leans more strongly")):("You: "+your+" · reference: "+ref)};
 })};
}
function ideologyOverlap(model,compact=false){
 const alt=model.familyBranches.find(b=>b.branch!==model.best.branch)?.top||model.leading?.shades.find(p=>p.name!==model.best.name);
 const choices=[["Your closest shade",model.best],["Related branch or shade",alt],["Closest cross-family tradition",model.allies[0]?.top]].filter(([,p])=>p);
 const list=(items,empty)=>items.length?'<ul>'+items.map(x=>'<li><b>'+esc(x.axis)+'</b><span>'+esc(x.text)+'</span></li>').join("")+'</ul>':'<p class="muted">'+esc(empty)+'</p>';
 return '<div class="ideology-overlap"><h3>Where you overlap and differ</h3><div class="ideology-comparison-grid">'+choices.filter(([title])=>!compact||title!=="Related branch or shade").map(([label,p])=>{const e=ideologicalEvidence(result,p);return '<article class="ideology-comparison-card"><div class="comparison-card-title"><div><small>'+esc(label)+'</small><h4>'+esc(p.name)+'</h4><p>'+esc(p.family+' / '+p.branch)+'</p></div><strong>'+scoreLabel(p)+'</strong></div><div class="overlap-difference"><div><h5>Shared tendencies</h5>'+list(e.common,"No clear shared pole in the available answers.")+'</div><div><h5>Largest differences</h5>'+list(e.different,"No substantial difference on the available broad axes.")+'</div></div>'+infoLink(p,'Compare all measured values →',"plain text-link comparison-link")+'</article>'}).join("")+'</div><p class="muted">Based on shared broad values only. Unmeasured answers are omitted; comparisons do not infer positions from a political label.</p></div>';
}
