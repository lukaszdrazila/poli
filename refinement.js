/* Independent diplomacy and institutional-form preferences; fixed representative sampling order. */
const DIPLOMACY_AXIS=["ideodip","Regime-neutral diplomacy","Values-based diplomacy","Whether international partnerships and influence should reflect your preferred political values."];
const DIPLOMACY_META=["Political values in diplomacy","Choose foreign partners on practical interests regardless of their political doctrine.","Give weight to partners sharing your preferred political principles and peacefully promote those principles abroad.","#62859e","◇"];
const DIPLOMACY_QUESTIONS=[{"question":"Foreign partnerships should mainly be based on practical interests, not the political beliefs of partner governments.","help":"Think of cooperation on trade or security with a country whose political system you disagree with.","answer":0,"valuesYes":[{"axis":"ideodip0","value":3}],"valuesNo":[{"axis":"ideodip1","value":3}]},{"question":"A country should be willing to work closely with governments that have very different political values.","help":"For example, choosing a useful partner even when it follows a different political ideology.","answer":0,"valuesYes":[{"axis":"ideodip0","value":3}],"valuesNo":[{"axis":"ideodip1","value":3}]},{"question":"Foreign aid should usually focus on practical needs rather than encouraging other countries to adopt one's preferred political system.","help":"Think of funding education or infrastructure without asking the recipient to change its political institutions.","answer":0,"valuesYes":[{"axis":"ideodip0","value":3}],"valuesNo":[{"axis":"ideodip1","value":3}]},{"question":"A country's foreign policy should generally avoid promoting its own ideology abroad.","help":"For example, allowing other countries to choose their political systems without trying to influence that choice.","answer":0,"valuesYes":[{"axis":"ideodip0","value":3}],"valuesNo":[{"axis":"ideodip1","value":3}]},{"question":"A country should give special weight to partnerships with governments that share its political values.","help":"This applies to whichever principles you favour, whether democratic, socialist, religious, monarchist or another system.","answer":0,"valuesYes":[{"axis":"ideodip1","value":3}],"valuesNo":[{"axis":"ideodip0","value":3}]},{"question":"Foreign policy should sometimes put political principles ahead of immediate economic or security benefits.","help":"Think of rejecting an otherwise useful partnership because of a fundamental disagreement about political values.","answer":0,"valuesYes":[{"axis":"ideodip1","value":3}],"valuesNo":[{"axis":"ideodip0","value":3}]},{"question":"Countries should peacefully promote the political principles they believe in abroad.","help":"For example, supporting political institutions or movements that share one's preferred form of government.","answer":0,"valuesYes":[{"axis":"ideodip1","value":3}],"valuesNo":[{"axis":"ideodip0","value":3}]},{"question":"A shared political outlook is an important basis for long-term international partnerships.","help":"Think of a group of countries with similar political principles cooperating, rather than choosing partners purely on practical interests.","answer":0,"valuesYes":[{"axis":"ideodip1","value":3}],"valuesNo":[{"axis":"ideodip0","value":3}]}];
const TRAIT_QUESTIONS=[{"trait":"mona","positive":true,"question":"A hereditary monarch can provide a head of state who stands above party politics.","help":"Think of the role of a hereditary head of state, whatever powers you would give the office.","answer":0,"valuesYes":[{"axis":"mona","value":3}],"valuesNo":[]},{"trait":"mona","positive":false,"question":"The position of head of state should not be inherited.","help":"For example, a republic with an elected or appointed president rather than a hereditary monarch.","answer":0,"valuesYes":[],"valuesNo":[{"axis":"mona","value":3}]},{"trait":"mona","positive":true,"question":"Hereditary succession is a legitimate way to choose a head of state.","help":"This asks about the institution of monarchy itself. How much power it should have is measured separately.","answer":0,"valuesYes":[{"axis":"mona","value":3}],"valuesNo":[]},{"trait":"mona","positive":false,"question":"A country should be a republic, whether its monarch holds great or very little political power.","help":"Think of whether any hereditary head of state should be replaced by a nonhereditary one.","answer":0,"valuesYes":[],"valuesNo":[{"axis":"mona","value":3}]},{"trait":"anar","positive":true,"question":"Society could govern itself through voluntary communities without a permanent state.","help":"Anarchism here means replacing the state with self-governing associations, not simply having weaker government.","answer":0,"valuesYes":[{"axis":"anar","value":3}],"valuesNo":[]},{"trait":"anar","positive":false,"question":"A permanent state is necessary to protect rights and enforce common rules.","help":"Think of whether courts and public authority need to exist even in a very decentralised society.","answer":0,"valuesYes":[],"valuesNo":[{"axis":"anar","value":3}]},{"trait":"anar","positive":true,"question":"Voluntary associations should eventually replace most functions of the state.","help":"For example, communities organising services and resolving disputes without a central government.","answer":0,"valuesYes":[{"axis":"anar","value":3}],"valuesNo":[]},{"trait":"anar","positive":false,"question":"Even highly decentralised societies need some permanent common political authority.","help":"Think of an authority that can make and enforce shared rules across communities.","answer":0,"valuesYes":[],"valuesNo":[{"axis":"anar","value":3}]},{"trait":"techgov","positive":true,"question":"Technical experts should have substantial decision-making power in areas that require specialist knowledge.","help":"For example, independent specialists setting policy in a complex technical field.","answer":0,"valuesYes":[{"axis":"techgov","value":3}],"valuesNo":[]},{"trait":"techgov","positive":false,"question":"Appointed experts should advise political leaders rather than make major political decisions themselves.","help":"Think of experts providing analysis while elected representatives retain final authority.","answer":0,"valuesYes":[],"valuesNo":[{"axis":"techgov","value":3}]},{"trait":"techgov","positive":true,"question":"Some complex public policies are better decided by qualified specialists than through ordinary political debate.","help":"For example, a highly technical policy being decided by an expert body.","answer":0,"valuesYes":[{"axis":"techgov","value":3}],"valuesNo":[]},{"trait":"techgov","positive":false,"question":"Major political choices should remain accountable to the public even when experts disagree with voters.","help":"Think of preserving democratic oversight of expert agencies.","answer":0,"valuesYes":[],"valuesNo":[{"axis":"techgov","value":3}]},{"trait":"directdem","positive":true,"question":"Citizens should decide important political issues directly through referendums more often.","help":"Think of people voting on a major policy themselves instead of leaving the final decision to parliament.","answer":0,"valuesYes":[{"axis":"directdem","value":3}],"valuesNo":[]},{"trait":"directdem","positive":false,"question":"Most major policy decisions should be made by elected representatives rather than direct popular votes.","help":"Think of parliament debating and deciding complex policy questions.","answer":0,"valuesYes":[],"valuesNo":[{"axis":"directdem","value":3}]},{"trait":"directdem","positive":true,"question":"Citizens should be able to propose major policy changes and bring them to a public vote.","help":"For example, allowing a citizen initiative to trigger a referendum after collecting sufficient support.","answer":0,"valuesYes":[{"axis":"directdem","value":3}],"valuesNo":[]},{"trait":"directdem","positive":false,"question":"Direct popular votes should be reserved mainly for exceptional constitutional decisions.","help":"Think of relying on representative government for ordinary policy decisions.","answer":0,"valuesYes":[],"valuesNo":[{"axis":"directdem","value":3}]}];
const INSTITUTIONAL_TRAITS={mona:["Monarchy","Preference for a hereditary head of state, including constitutional monarchy."],anar:["Anarchism","Preference for replacing the state with voluntary self-governing associations."],techgov:["Technocracy","Preference for specialist decision-making power rather than merely expert advice."],directdem:["Direct democracy","Preference for citizens deciding more policy directly, rather than only through elected representatives."]};
const QUESTION_ORDER={"c":[[0,2,1,3],[1,0,3,2]],"j":[[0,1,3,2],[0,2,1,3]],"s":[[1,0,2,3],[0,2,1,3]],"b":[[0,1,3,2],[0,2,1,3]],"p":[[0,1,2,3],[0,1,3,2]],"m":[[0,2,1,3],[0,2,3,1]],"e":[[0,1,3,2],[2,1,3,0]],"t":[[0,1,2,3],[0,1,3,2]],"g":[[0,2,1,3],[0,2,1,3]],"d":[[0,2,1,3],[0,1,2,3]],"l":[[0,1,2,3],[0,1,3,2]],"i":[[1,2,0,3],[0,1,3,2]],"f":[[0,2,1,3],[0,2,1,3]],"v":[[1,2,0,3],[0,3,1,2]],"w":[[0,2,1,3],[0,2,3,1]],"r":[[0,1,3,2],[0,3,1,2]],"k":[[0,2,1,3],[0,1,2,3]],"u":[[0,2,1,3],[1,2,0,3]],"a":[[0,1,3,2],[0,2,1,3]],"q":[[0,2,1,3],[1,2,0,3]],"n":[[0,1,2,3],[1,2,0,3]],"h":[[0,2,1,3],[1,3,0,2]],"o":[[0,2,1,3],[2,1,0,3]],"aid":[[0,2,1,3],[0,2,1,3]],"defend":[[0,3,1,2],[0,3,1,2]],"dem":[[0,2,1,3],[0,2,1,3]],"regime":[[0,2,1,3],[1,2,0,3]],"interest":[[0,3,1,2],[0,2,1,3]],"sanction":[[0,2,1,3],[0,1,3,2]],"depend":[[0,2,1,3],[0,3,2,1]],"defindustry":[[0,2,3,1],[0,2,1,3]],"criticaltech":[[0,1,2,3],[0,1,2,3]],"food":[[0,1,2,3],[0,1,2,3]],"consumer":[[0,1,2,3],[0,1,2,3]],"energy":[[0,1,2,3],[0,1,2,3]],"source":[[0,1,2,3],[0,1,2,3]],"ideodip":[[0,3,1,2],[0,2,1,3]]};

/* Additional institutional preferences remain distinct from the main axes. */
const FORM_TRAIT_ANCHORS={"Monarchism":{mona:1,anar:0},"Absolute monarchism":{mona:1,anar:0},"Constitutional monarchism":{mona:1,anar:0},"Civic republicanism":{mona:0,anar:0},"Secular republican liberalism":{mona:0},"Anarcho-communism":{anar:1,mona:0},"Anarcho-capitalism":{anar:1,mona:0},"Social anarchism":{anar:1,mona:0},"Technocracy":{techgov:1},"Democratic technocracy":{techgov:.8},"Direct democracy":{directdem:1}};
const monarchBase=CATALOG.find(p=>p.kind==="ideology"&&p.name==="Liberal conservatism");
if(monarchBase&&!CATALOG.some(p=>p.kind==="ideology"&&p.name==="Constitutional monarchism"))CATALOG.push({...monarchBase,name:"Constitutional monarchism",parent:monarchBase.name,description:"A hereditary head of state constrained by a constitution, with elected government and independent institutions.",vector:{...monarchBase.vector,d:.85,l:.75}});
AXIS_GROUPS.find(([name])=>name==="International cooperation & integration")[1].splice(4,0,"ideodip");
STRATEGY_AXES.find(a=>a[0]==="dem").splice(1,2,"Little emphasis on democracy abroad","Democratic solidarity");
STRATEGY_META.dem[1]="Democratic governance and human rights are not the principal criteria for foreign partnerships.";
const foreignDoctrine=STRATEGY_MODELS[0];
foreignDoctrine[1].push("ideodip");foreignDoctrine[3].push("ideodip");
[.9,.9,.95,.8,-.4,.4,-.7,-.6,.35,-1].forEach((value,i)=>foreignDoctrine[2][i][2].push(value));
foreignDoctrine[2].push(["Ideological internationalism","Supports closer ties with governments or movements sharing preferred political principles, whether democratic or not; distinguishes political alignment from armed regime change.",[.3,.3,.2,-.25,-.2,-.7,-.6,-.7,.5,1]]);

// Distinct conventional family palettes, not a judgment of the result.
IDEOLOGY_TREE.find(x=>x[0]==="Social democracy & socialism")[1]="#ae5260";
IDEOLOGY_TREE.find(x=>x[0]==="Conservatism")[1]="#845777";
IDEOLOGY_TREE.find(x=>x[0]==="Nationalism & authoritarianism")[1]="#9c7048";

/* V9: focused questions with stable older IDs. */
const REVISED_QUESTIONS=[{"question":"Even during severe violence against civilians abroad, outside armed forces should ordinarily avoid direct involvement unless the attacked country requests collective defence.","help":"Consider a conflict in which the operation would protect civilians, not conquer territory, overthrow the government or secure resources.","answer":0,"v9":true,"valuesYes":[{"axis":"v0","value":3}],"valuesNo":[{"axis":"v1","value":3}]},{"question":"International peace missions should rely on unarmed observers and mediation rather than armed enforcement when no country is asking for protection against invasion.","help":"This is about enforcing peace or protecting civilians, not supplying weapons to an attacked country.","answer":0,"v9":true,"valuesYes":[{"axis":"v0","value":3}],"valuesNo":[{"axis":"v1","value":3}]},{"question":"An internationally authorised armed mission may be justified to protect civilians from grave violence without seeking to change the government.","help":"For example, a mission to protect civilians or enforce a ceasefire when peaceful efforts have failed.","answer":0,"v9":true,"valuesYes":[{"axis":"v1","value":3}],"valuesNo":[{"axis":"v0","value":3}]},{"question":"Countries should sometimes contribute troops to a neutral international peace-enforcement mission even when they have no direct national security interest.","help":"The goal is limited peace enforcement rather than defending an ally, regime change or gaining influence.","answer":0,"v9":true,"valuesYes":[{"axis":"v1","value":3}],"valuesNo":[{"axis":"v0","value":3}]},{"question":"A country's diplomatic partnerships should not give special preference to democratic rather than nondemocratic governments solely because of their form of government.","help":"This tests whether democracy specifically deserves preference, not whether foreign policy should reflect any values.","answer":0,"v9":true,"valuesYes":[{"axis":"dem0","value":3}],"valuesNo":[{"axis":"dem1","value":3}]},{"question":"Peaceful support for competitive elections abroad should not be a priority of foreign policy.","help":"This is specifically about democratic institutions, not military intervention or promoting other political principles.","answer":0,"v9":true,"valuesYes":[{"axis":"dem0","value":3}],"valuesNo":[{"axis":"dem1","value":3}]},{"question":"Even if two prospective partners offer equivalent trade and security benefits, I would prefer the one with competitive elections and accountable government.","help":"Assume their other foreign-policy interests and reliability are equal.","answer":0,"v9":true,"valuesYes":[{"axis":"dem1","value":3}],"valuesNo":[{"axis":"dem0","value":3}]},{"question":"A country should be willing to support independent election monitoring and democratic institutions abroad through peaceful programmes.","help":"Consider nonmilitary assistance requested locally, independently of support for any particular political party.","answer":0,"v9":true,"valuesYes":[{"axis":"dem1","value":3}],"valuesNo":[{"axis":"dem0","value":3}]},{"question":"When two foreign partners are equally useful and reliable, sharing our political principles should not determine which one we choose.","help":"The principles could be democratic, socialist, religious, monarchist or any other doctrine. This is not a question about democracy specifically.","answer":0,"v9":true,"valuesYes":[{"axis":"ideodip0","value":3}],"valuesNo":[{"axis":"ideodip1","value":3}]},{"question":"Foreign policy should avoid promoting our preferred political values when doing so would offer no practical benefit.","help":"Think of diplomacy and cultural cooperation, not armed intervention.","answer":0,"v9":true,"valuesYes":[{"axis":"ideodip0","value":3}],"valuesNo":[{"axis":"ideodip1","value":3}]},{"question":"In international partnerships, sharing political principles is valuable in its own right even if another partner offers better economic terms.","help":"The principles are whatever political outlook you personally support.","answer":0,"v9":true,"valuesYes":[{"axis":"ideodip1","value":3}],"valuesNo":[{"axis":"ideodip0","value":3}]},{"question":"A country should sometimes use peaceful diplomacy to encourage its preferred political principles abroad even when no immediate material advantage follows.","help":"This does not imply democracy, sanctions or force; it measures ideological commitment.","answer":0,"v9":true,"valuesYes":[{"axis":"ideodip1","value":3}],"valuesNo":[{"axis":"ideodip0","value":3}]},{"question":"Even close defence partners should retain separate national command structures in peacetime.","help":"You can still support an alliance and military spending without supporting integrated command.","answer":0,"v9":true,"valuesYes":[{"axis":"q0","value":3}],"valuesNo":[{"axis":"q1","value":3}]},{"question":"Countries in a defence partnership should normally purchase military equipment through their own procurement agencies.","help":"Assume shared procurement could reduce cost; this is about who decides, not whether spending should rise.","answer":0,"v9":true,"valuesYes":[{"axis":"q0","value":3}],"valuesNo":[{"axis":"q1","value":3}]},{"question":"Defence partners should establish permanent joint command structures for agreed military operations.","help":"The participating countries can retain national forces while giving an agreed command shared responsibilities.","answer":0,"v9":true,"valuesYes":[{"axis":"q1","value":3}],"valuesNo":[{"axis":"q0","value":3}]},{"question":"Allied countries should pool some military procurement and maintain jointly funded capabilities.","help":"This concerns operational integration, not the creation of a federal political union.","answer":0,"v9":true,"valuesYes":[{"axis":"q1","value":3}],"valuesNo":[{"axis":"q0","value":3}]},{"question":"Even within a close regional union, governments should retain final control over diplomatic recognition and official foreign-policy positions.","help":"Countries can still coordinate voluntarily; this concerns binding diplomatic decision-making.","answer":0,"v9":true,"valuesYes":[{"axis":"n0","value":3}],"valuesNo":[{"axis":"n1","value":3}]},{"question":"Regional partners should maintain separate diplomatic representation abroad even where a common mission is feasible.","help":"Imagine several neighbouring countries with similar interests, not subdivisions of one country.","answer":0,"v9":true,"valuesYes":[{"axis":"n0","value":3}],"valuesNo":[{"axis":"n1","value":3}]},{"question":"Independent countries should be able to delegate defined diplomatic decisions to a common regional institution.","help":"A shared body could adopt agreed positions without every national government deciding anew.","answer":0,"v9":true,"valuesYes":[{"axis":"n1","value":3}],"valuesNo":[{"axis":"n0","value":3}]},{"question":"A regional partnership should be able to maintain joint diplomatic missions abroad.","help":"This is foreign-policy integration, not a question about whether regional institutions should control education, taxes or defence.","answer":0,"v9":true,"valuesYes":[{"axis":"n1","value":3}],"valuesNo":[{"axis":"n0","value":3}]},{"question":"Tariffs are justified to shield ordinary domestic producers against lower-priced foreign goods.","help":"Assume the goods are not vital to national security and meet the same safety standards. Think of imports from countries outside any tariff-free area your country belongs to.","answer":0,"v9":true,"valuesYes":[{"axis":"w0","value":3}],"valuesNo":[{"axis":"w1","value":3}]},{"question":"Countries should generally reserve the right to restrict ordinary imports to protect existing jobs.","help":"Exclude emergency supplies, sanctions and other specific security exceptions. Think of imports from countries outside any tariff-free area your country belongs to.","answer":0,"v9":true,"valuesYes":[{"axis":"w0","value":3}],"valuesNo":[{"axis":"w1","value":3}]},{"question":"Governments should favour domestic producers of ordinary commercial goods even when imported alternatives meet the same standards.","help":"This asks about general commercial protection, not crisis resilience or military equipment.","answer":0,"v9":true,"valuesYes":[{"axis":"w0","value":3}],"valuesNo":[{"axis":"w1","value":3}]},{"question":"Trade agreements should give governments broad authority to protect domestic industries from normal competition.","help":"Assume trading partners meet agreed labour, safety and environmental requirements.","answer":0,"v9":true,"valuesYes":[{"axis":"w0","value":3}],"valuesNo":[{"axis":"w1","value":3}]},{"question":"Countries should generally reduce barriers to ordinary international trade.","help":"Strategic supply-chain exceptions may still be appropriate; assess normal trade.","answer":0,"v9":true,"valuesYes":[{"axis":"w1","value":3}],"valuesNo":[{"axis":"w0","value":3}]},{"question":"Consumers should be able to buy safe foreign goods without extra tariffs designed only to protect domestic businesses.","help":"This excludes targeted sanctions or essential security-related purchasing rules. Think of imports from countries outside any tariff-free area your country belongs to.","answer":0,"v9":true,"valuesYes":[{"axis":"w1","value":3}],"valuesNo":[{"axis":"w0","value":3}]},{"question":"Access to foreign markets usually matters more than shielding domestic firms from ordinary competition.","help":"Think of routine commercial exchanges, not crisis-sensitive supply chains.","answer":0,"v9":true,"valuesYes":[{"axis":"w1","value":3}],"valuesNo":[{"axis":"w0","value":3}]},{"question":"Trade agreements should limit discriminatory tariffs on ordinary goods and services.","help":"Different countries can retain proportionate safety, environmental and security standards.","answer":0,"v9":true,"valuesYes":[{"axis":"w1","value":3}],"valuesNo":[{"axis":"w0","value":3}]},{"question":"For essential imports, supplier diversification should depend on interruption risk rather than whether the supplier country has a democratic or authoritarian system.","help":"Assume two suppliers have comparable reliability and risk of coercion; focus on the political system itself.","answer":0,"v9":true,"valuesYes":[{"axis":"depend0","value":3}],"valuesNo":[{"axis":"depend1","value":3}]},{"question":"A dependable supplier in an authoritarian country should not be excluded from essential trade merely because of its form of government.","help":"This is not about ignoring actual sanctions, quality problems or concrete risks.","answer":0,"v9":true,"valuesYes":[{"axis":"depend0","value":3}],"valuesNo":[{"axis":"depend1","value":3}]},{"question":"When alternative essential suppliers are equally reliable, countries should prefer those not controlled by authoritarian governments.","help":"This is a specific preference about the political character of supply dependencies.","answer":0,"v9":true,"valuesYes":[{"axis":"depend1","value":3}],"valuesNo":[{"axis":"depend0","value":3}]},{"question":"Countries should pay some additional cost to reduce strategically important dependencies on authoritarian governments even when ordinary trade continues.","help":"This is selective diversification, not a general tariff policy or a demand for domestic production.","answer":0,"v9":true,"valuesYes":[{"axis":"depend1","value":3}],"valuesNo":[{"axis":"depend0","value":3}]}];
const REVISED_KEYS=new Set(["v","dem","ideodip","q","n","w","depend"]);
const SHORT_FACETS=new Set(["v","dem","ideodip","q","n","depend","h","aid","defend","regime","interest","sanction","source","defindustry","criticaltech","energy","food","consumer"]);
const PEACE_AXIS=["v","Restrained peace enforcement","Armed peace enforcement","Limited foreign military missions to protect civilians or enforce peace, independent of collective self-defence, changing governments or power projection."];
const PEACE_META=["Peace enforcement & civilian protection","Prefer unarmed mediation and humanitarian assistance to armed peace enforcement.","Allow limited armed missions for protecting civilians or enforcing peace, without seeking regime change or national advantage.","#748b98","◇"];
const AXIS_WEIGHTS={u:1,q:.35,n:.35,i:1,h:.4,o:1};
function axisWeight(k){return AXIS_WEIGHTS[k]??1}
const DOCTRINE_WEIGHTS={aid:.75,defend:.75,dem:.5,ideodip:.5,q:.6,v:1,regime:1,interest:1,defindustry:.25,criticaltech:.25,energy:.25,food:.25,consumer:.4};

const ADDITIONAL_DOCTRINES=[["Governance and constitutional design",["d","g","l","t"],[["Constitutional reformism","Competitive elections, legal checks and gradual institutional reform, with a balance between central and local powers.",[0.95,0,0.8,0.85]],["Decentralised participatory government","Strong democratic accountability, local autonomy and civil liberties, with an openness to significant institutional change.",[1,-1,0.9,0.15]],["Centralised constitutional government","Democratic national institutions, uniform public standards and legal constraints on state power.",[0.9,0.95,0.7,0.75]],["Managerial centralisation","Centralised decision-making and continuity, prioritising administrative capacity over competitive or decentralised decision-making.",[-0.4,0.9,-0.15,0.65]],["Transformative democratic reform","Democratic accountability and civil liberties combined with a willingness to replace failing institutions.",[0.9,-0.1,0.7,-0.9]],["Security-centred executive","Executive discretion, concentrated authority and public order, with limited institutional checks.",[-0.85,0.85,-0.9,0.25]]]],["Economic policy",["p","m","w","e"],[["Competitive social market","Private enterprise and open trade combined with regulation and protection against market failures.",[0.85,-0.45,0.8,0.15]],["Market-first liberalisation","Private ownership, light regulation and open markets; economic production has priority over restrictive rules.",[1,0.9,0.9,0.65]],["Developmental industrial policy","Private or mixed enterprise supported by coordinated investment, targeted regulation and production capacity.",[0.4,-0.65,-0.2,0.95]],["Social welfare mixed economy","Mixed ownership, redistribution and regulation with openness to international trade.",[0.05,-0.9,0.3,-0.25]],["Public and cooperative economy","Greater public or cooperative ownership, economic coordination and regulation.",[-0.95,-0.85,-0.25,-0.2]],["Green market transition","Market activity under environmental limits combined with investment in resource efficiency.",[0.65,-0.3,0.55,-0.95]],["Protection-oriented national economy","Domestic production and industry protection take precedence over free international competition.",[0.3,-0.45,-1,0.75]]]],["Society, citizenship and immigration",["s","r","i","o","h"],[["Secular civic integration","Shared civic identity and secular institutions, with legal migration pathways and practical language policy.",[-0.25,0.95,-0.9,0.4,0.6]],["Pluralist openness","Broad migration access, accommodation of cultural diversity and secular public institutions.",[-0.65,0.85,0.95,0.9,0.65]],["Conservative civic cohesion","Inherited social norms, shared civic culture and more selective admission, without requiring religious government.",[0.8,0.4,-0.85,-0.65,-0.5]],["Religious communitarianism","Religious and inherited traditions shape public life, with strong expectations of community cohesion.",[0.85,-0.9,-0.65,-0.35,-0.65]],["Selective secular pluralism","Cultural diversity and secular government alongside controlled migration admission.",[-0.25,0.9,0.75,-0.8,0.2]],["Open civic assimilation","Accessible migration, shared civic institutions and a common working language.",[-0.1,0.55,-0.9,0.9,0.85]]]],["Regional and global integration",["u","a","q","n"],[["Regional federal integration","Binding regional institutions, shared defence and diplomacy, with moderate global institutional authority.",[1,0.3,0.95,0.95]],["Functional regional cooperation","Shared defence and diplomacy where useful, without extensive political union or global authority.",[-0.35,-0.6,0.9,0.8]],["Sovereign multilateralism","Independent national decisions, voluntary cooperation and limited shared command.",[-0.9,-0.65,-0.7,-0.75]],["Global institutionalism","Binding international organisations as well as regional cooperation and pooled capabilities.",[0.65,1,0.65,0.7]],["Regional union, global restraint","Deep regional integration and joint external policy, but limited binding authority at the global level.",[0.9,-0.9,0.9,0.9]],["Selective global coordination","Worldwide institutions for cross-border problems, with modest regional political integration.",[-0.45,0.8,-0.25,-0.25]]]],["Innovation and development",["k","e"],[["Technology-led growth","Rapid innovation and industrial expansion as the primary route to increased living standards.",[1,0.95]],["Green innovation","Strong support for scientific and technological development within ambitious environmental limits.",[0.95,-0.95]],["Precautionary sustainability","Environmental protection and cautious introduction of potentially disruptive technologies.",[-0.9,-0.95]],["Incremental industrial development","Production and growth remain priorities, but technological change is introduced cautiously.",[-0.75,0.9]],["Balanced sustainable innovation","Support for experimentation with safeguards and a pragmatic balance between environmental limits and growth.",[0.35,0]]]],["Justice and civil rights",["j","l"],[["Rights-centred rehabilitation","Strong procedural safeguards and reintegration-focused criminal justice.",[-0.95,0.95]],["Rights-centred deterrence","Strong procedural safeguards with substantial emphasis on punishment and deterrence.",[0.9,0.95]],["Order-focused rehabilitation","Reintegration and preventing reoffending alongside broad enforcement powers.",[-0.75,-0.75]],["Punitive public order","Stronger punishment and broad enforcement powers to protect public order.",[0.95,-0.9]],["Proportionate justice","A balance of rehabilitation, punishment, enforcement capacity and procedural rights.",[0,0.25]]]]];
for(const [title,keys,models] of ADDITIONAL_DOCTRINES)STRATEGY_MODELS.push([title,keys,models,keys]);
// Keep the democratic solidarity indicator distinct from general intervention.
QUESTION_ORDER.defend[1]=[0,2,1,3];

REVISED_QUESTIONS.push(...[{"question":"When reliable and diversified imports can supply staple foods during a crisis, governments need not maintain additional emergency food capacity at home or with trusted partners.","help":"Think of grain, basic protein, cooking oils and other essential foods, not wine, luxury foods or export subsidies.","answer":0,"v9":true,"valuesYes":[{"axis":"food0","value":3}],"valuesNo":[{"axis":"food1","value":3}]},{"question":"Governments should rely on ordinary competitive food markets rather than finance reserves of basic foods for rare supply disruptions.","help":"The question concerns emergency access to sufficient nutrition, not helping farmers compete.","answer":0,"v9":true,"valuesYes":[{"axis":"food0","value":3}],"valuesNo":[{"axis":"food1","value":3}]},{"question":"Countries should maintain dependable access to staple foods during major trade disruptions even if reserves or backup supply arrangements cost more.","help":"For example, grain reserves or diversified access through trusted partners. It does not imply subsidising every domestic agricultural product.","answer":0,"v9":true,"valuesYes":[{"axis":"food1","value":3}],"valuesNo":[{"axis":"food0","value":3}]},{"question":"Public investment to prevent shortages of essential foods during a crisis can be justified even if it is more expensive than normal sourcing.","help":"Supporting local wine production simply because it is domestic is a separate economic or cultural policy.","answer":0,"v9":true,"valuesYes":[{"axis":"food1","value":3}],"valuesNo":[{"axis":"food0","value":3}]},{"question":"An operation abroad should not use force primarily to impose a preferred political system on another country.","help":"The preferred system could be democratic, socialist, religious, monarchist or otherwise; exclude collective self-defence and neutral civilian protection.","answer":0,"v9":true,"valuesYes":[{"axis":"regime0","value":3}],"valuesNo":[{"axis":"regime1","value":3}]},{"question":"Even if we strongly oppose another government's political system, changing that system should ordinarily be left to peaceful efforts and local political processes.","help":"This is about the goal of removing or replacing a government, not providing defensive aid to a country under attack.","answer":0,"v9":true,"valuesYes":[{"axis":"regime0","value":3}],"valuesNo":[{"axis":"regime1","value":3}]},{"question":"Military action to replace a foreign political system can be legitimate in exceptional circumstances after peaceful options have failed.","help":"This concerns coercive political transformation, independent of which political doctrine you personally favour.","answer":0,"v9":true,"valuesYes":[{"axis":"regime1","value":3}],"valuesNo":[{"axis":"regime0","value":3}]},{"question":"In some circumstances, installing a substantially different political order abroad may justify the use of military force.","help":"Exclude operations whose sole aim is protecting civilians, stopping an invasion or securing resources.","answer":0,"v9":true,"valuesYes":[{"axis":"regime1","value":3}],"valuesNo":[{"axis":"regime0","value":3}]}]);REVISED_KEYS.add("food");REVISED_KEYS.add("regime");
STRATEGY_AXES.find(a=>a[0]==="food").splice(1,3,"Market-led staple food supply","Essential food security","Dependable access to sufficient basic nutrition during serious supply disruptions, not routine agricultural subsidies for nonessential products.");
STRATEGY_META.food=["Essential food security","Rely on diversified ordinary food markets for basic nutrition, with limited additional crisis capacity.","Ensure dependable access to staple foods and basic nutrition during severe supply disruptions. Domestic wine or other nonessential crop subsidies are separate policy choices.","#77975e","▧"];
STRATEGY_AXES.find(a=>a[0]==="regime").splice(1,3,"Non-coercive political change","Coercive regime change","Use of military force to impose or replace a foreign political system, independent of democracy, collective self-defence or neutral civilian protection.");
STRATEGY_META.regime[1]="Prefer diplomacy and locally led political change instead of using force to replace foreign governments.";
// In V9 the foreign intervention slot represents limited peace enforcement rather than general combat willingness.
[.65,.3,-.65,.95,-.35,.2,.1,-.85,-1,-.85,.1].forEach((value,i)=>foreignDoctrine[2][i][2][4]=value);
DOCTRINE_WEIGHTS.h=.4;

/* V10: separate, interpretive fictional affinities. Omitted axes are unknown. */
const FICTIONAL_CHARACTERS=[["Jean-Luc Picard","Star Trek (TV and films)","Diplomacy, pluralist cooperation, exploration and the defence of individual agency.",{"d":0.7,"l":0.9,"b":-0.85,"i":0.8,"f":0.4,"v":-0.45,"k":0.95,"u":0.85,"a":0.65,"t":0.5}],["Leia Organa","Star Wars (films)","An anti-imperial resistance leader who defends representative government and accepts military resistance.",{"d":0.95,"l":0.8,"b":-0.55,"t":-0.65,"f":0.75,"v":0.25,"aid":0.8,"defend":0.7}],["Mon Mothma","Star Wars (films and series)","Republican institutions, political coalition-building and resistance to autocratic rule.",{"d":1,"l":0.85,"b":-0.7,"t":0.2,"f":0.45,"v":-0.3,"aid":0.8,"u":0.65}],["Padmé Amidala","Star Wars (films)","Representative government, diplomacy and caution about concentrating military or executive power.",{"d":1,"l":0.85,"b":-0.65,"f":-0.4,"v":-0.7,"t":0.65,"u":0.65}],["Aragorn","The Lord of the Rings (novel and films)","Legitimate hereditary leadership, responsibility, alliances and defence against conquest.",{"s":0.55,"f":0.85,"v":-0.25,"b":-0.25,"t":0.6,"g":0.15}],["Gandalf","The Lord of the Rings (novel and films)","Cooperation among distinct peoples, resistance to domination and defence against aggression.",{"b":-0.75,"l":0.65,"f":0.85,"v":-0.2,"t":0.35,"i":0.4}],["Atticus Finch","To Kill a Mockingbird (novel and film)","Equal treatment before the law, individual dignity and institutional legal reform.",{"j":-0.65,"l":0.95,"s":-0.55,"t":0.8,"d":0.75,"c":-0.35}],["Hermione Granger","Harry Potter (novels and films)","Education, equal treatment, willingness to question inherited rules and resistance to authoritarianism.",{"s":-0.8,"c":-0.45,"l":0.7,"t":0.35,"k":0.65,"d":0.65}],["Katniss Everdeen","The Hunger Games (novels and films)","Resistance to elite domination, personal freedom and scepticism about political violence as a source of legitimacy.",{"d":0.7,"l":0.95,"t":-0.75,"f":0.45,"v":-0.45,"b":-0.25}],["Steve Rogers","Captain America (films)","Civic responsibility, individual conscience, resistance to coercion and defence of others.",{"d":0.7,"l":0.9,"f":0.8,"v":0.15,"b":-0.2,"t":0.3}],["Tony Stark","Iron Man / Avengers (films)","Private enterprise, invention, technological security and pragmatic institutional oversight.",{"p":0.9,"k":1,"f":0.7,"l":-0.05,"d":0.35,"v":0.35,"t":0.55}],["T'Challa","Black Panther (film)","National responsibility, technological development, defence and a move towards international cooperation.",{"k":0.95,"f":0.75,"b":-0.35,"s":0.35,"v":-0.3,"t":0.5}],["Hiccup","How to Train Your Dragon (films)","Reforming inherited customs, innovation and peaceful coexistence without abandoning community defence.",{"s":-0.8,"k":0.75,"b":-0.6,"f":0.25,"v":-0.7,"t":0.45}],["Nausicaä","Nausicaä of the Valley of the Wind (manga and film)","Ecological stewardship, empathy, diplomacy and resistance to escalating conflict.",{"e":-0.95,"v":-0.85,"b":-0.75,"f":-0.3,"s":-0.45,"j":-0.55,"k":0.3}],["Jean Valjean","Les Misérables (novel and adaptations)","Rehabilitation, compassion and the tension between rigid punishment and moral responsibility.",{"j":-1,"l":0.4,"s":-0.35,"c":-0.5,"b":-0.3,"t":0.15}],["Paul Atreides","Dune (first novel and films)","A politically ambiguous figure whose revolutionary struggle develops into concentrated leadership and religious legitimacy.",{"d":-0.8,"g":0.9,"l":-0.6,"t":-0.75,"f":0.85,"v":0.7,"r":-0.65}],["Leto II Atreides","God Emperor of Dune (novel)","A deliberately ambiguous model of concentrated authority, long-term control and constrained individual freedom.",{"d":-1,"g":1,"l":-1,"t":-0.65,"s":0.45,"f":0.35}],["Elizabeth Bennet","Pride and Prejudice (novel and adaptations)","Individual judgment, resistance to restrictive social conventions and gradual personal change; limited political evidence.",{"s":-0.65,"l":0.65,"c":-0.3,"t":0.45}],["V","V for Vendetta (graphic novel and film)","A morally contested revolutionary opposed to authoritarian control, with radical methods of political change.",{"d":0.25,"l":0.9,"t":-1,"g":-0.8,"s":-0.45,"v":0.05}],["Mulan","Mulan (legend and films)","Family and civic duty, resistance to restrictive gender expectations and defence against invasion.",{"s":-0.45,"f":0.85,"b":0.45,"v":-0.65,"l":0.25}]];
for(const [name,work,description,vector] of FICTIONAL_CHARACTERS)CATALOG.push({kind:"fiction",name,work,description,vector});



/* V14: restore concrete PolitiScales topics while separating independent values. The previous bank remains immutable for saved sessions. */
const RESTORED_TOPICS={"c":[[["Gender identity is better understood as something that can develop and change with life experience than as a characteristic fixed at birth.","This concerns the nature and fluidity of gender identity, not a person's legal rights or whether biological sex can change."],["“One is not born, but rather becomes, a woman.”","Simone de Beauvoir's formulation asks whether what it means to be a woman is principally shaped through upbringing and social expectations rather than biology."],["Social and cultural influences are the main explanation for differences in sexual orientation.","Consider the origins of sexual orientation, not whether people can choose it or whether they should have equal rights."],["Differences in social outcomes between ethnic groups are best explained by social conditions and opportunities.","Think of education, discrimination, income and historical circumstances. This is about explanations for group outcomes, not the worth of any group."]],[["Gender identity is mainly rooted in relatively stable personal characteristics rather than changing social expectations.","This is a view about the stability and origins of identity, not about how the law should treat transgender people."],["Biological differences help explain some average differences in behaviour and social roles between women and men.","This asks about the relative influence of biology, not whether individuals should be restricted to particular roles or whether everyone is the same."],["Sexual orientation is largely rooted in relatively stable personal characteristics rather than learned from social conventions.","This is about the origins of attraction, not whether it is a choice or whether anyone deserves equal rights."],["Inborn traits help explain substantial differences in individual personality, even among people raised in similar circumstances.","For example, differences in temperament between individuals who have had similar educational and family experiences."]]],"s":[[["Same-sex couples should have the same right to civil marriage as different-sex couples.","Civil marriage means legal recognition by the state, not the rules of a religious ceremony. This concerns equal rights, independently of anyone's beliefs about gender."],["People should have access to legal recognition of a nonbinary gender identity.","Think of an optional gender marker other than male or female on official documents. This is a legal-policy question, not a claim about biological sex."],["Same-sex couples should have the same access to adoption as equally qualified different-sex couples.","Assume the same child-welfare and suitability requirements apply to both couples."],["Adults with decision-making capacity and incurable conditions should be able to request legally regulated assisted dying.","This asks about the law in principle, with safeguards, rather than personal medical advice or a particular patient's decision."]],[["Public policy should give traditional family arrangements a special status compared with newer family models.","For example, whether civil institutions should favour the conventional married mother-and-father household over other family arrangements."],["Abortion law should give greater weight to protecting prenatal life than to individual reproductive choice.","This asks about how the law balances competing values in general, not medical circumstances or an individual decision."],["Schools should teach established family and community traditions as ideals to preserve.","Think of a school's role in transmitting inherited social norms, not merely teaching their history."],["Having children should be regarded as a central social purpose of marriage.","This is about the expected role of marriage in society, not imposing requirements on individual couples."]]],"j":[[["Prisons should focus more on helping offenders reintegrate than on punishing them.","Think of education, work training and support before release."],["Judges should be able to adapt sentences to an offender's circumstances rather than follow mandatory minimum penalties.","For example, allowing a court to weigh a person's background and likelihood of rehabilitation."],["Nonviolent offenders should usually receive rehabilitation or community sentences rather than prison.","Think of supervised treatment or community service when appropriate."],["Society should aim to replace prisons wherever safe alternatives can protect the public.","This concerns the long-term role of incarceration, rather than releasing everyone regardless of risks."]],[["A serious crime deserves a severe punishment even if a longer sentence will not reduce future offending.","Think of punishment as accountability rather than prevention."],["The death penalty should be legally available for exceptionally serious crimes.","This asks about whether capital punishment is acceptable in principle, not how it is carried out."],["Strict sentences are important because they deter other people from breaking the law.","Think of whether fear of punishment should be a central part of crime prevention."],["Repeat offenders should face substantially tougher sentences even when rehabilitation remains possible.","This asks about how a history of offending should affect a sentence."]]],"b":[[["Governments should give the interests of people abroad similar moral weight to those of their own citizens.","Think of a policy that benefits people at home but imposes significant costs on people abroad."],["A person's political principles should take precedence over loyalty to their own country.","For example, opposing one's own government's conduct when it conflicts with deeply held principles."],["Long-term residents who are not citizens should be able to participate in national politics on equal terms with citizens.","Think of voting rights and political participation, not rules for initial immigration."],["In the long run, national borders should matter as little as possible to people's rights and opportunities.","This concerns the importance of national belonging, not whether a particular regional union should become a federation."]],[["A government should normally put the interests of its own citizens first.","Think of a conflict between domestic public needs and the needs of people abroad."],["Patriotism and loyalty to one's country are important civic virtues.","This does not require rejection of international cooperation or criticism of one's government."],["Schools should use national history to build a sense of national belonging.","Think of whether education should deliberately cultivate attachment to a nation, as well as teach historical facts."],["National interests should usually come first when they conflict with the interests of humanity as a whole.","Think of international agreements involving a real domestic cost and a wider global benefit."]]],"p":[[["Workers or communities should jointly own a large share of major businesses.","For example, cooperatives or employee ownership rather than private external shareholders."],["Essential infrastructure such as energy and transport should be publicly owned even if private firms could operate it.","The question concerns ownership, not whether private contractors may provide particular services."],["Healthcare facilities should be predominantly publicly owned rather than run for private profit.","Public financing and privately owned providers can coexist; this question concerns ownership of the providers."],["Income simply from owning a business or land should be replaced as far as possible by income from one's own work.","Think of profits or rent received by owners who do not personally work in an enterprise."]],[["Most businesses should be privately owned.","Think of factories, shops and service firms owned by individuals or shareholders."],["The possibility of making substantial private profits gives people a useful incentive to invest and start businesses.","Think of the rewards of owning a successful enterprise, rather than a specific tax rate."],["Private ownership of banks is preferable to making most banks publicly owned.","Consider ownership of financial institutions, not the need for banking regulation."],["Private schools and universities should be allowed to coexist with public ones.","This concerns the role of private ownership in education, not whether public education should be abolished."]]],"m":[[["Governments should use taxes on income and wealth to reduce economic inequality.","Think of progressive taxation and transfers, regardless of who owns most businesses."],["A legal minimum wage should ensure a reasonable minimum standard of living for full-time workers.","This is about the state's role in setting wages rather than bargaining entirely through the market."],["Employers should have to demonstrate a valid reason before dismissing a worker.","Think of legislation restricting ordinary dismissal, beyond protections against discrimination."],["Governments should actively prevent private monopolies and abuses of market power.","For example, applying competition law when a dominant firm can limit consumer choice."]],[["In competitive markets, prices should usually be set by buyers and sellers rather than the government.","Think of ordinary prices responding to demand and supply without price controls."],["Employment law should give firms substantial flexibility to hire and dismiss workers.","This concerns labour-market regulation, not removing basic anti-discrimination or safety protections."],["Taxes and benefits should interfere as little as possible with incentives to work, save and invest.","Think of the balance between redistribution and incentives to earn additional income."],["Governments should generally avoid subsidies that keep uncompetitive businesses operating.","Assume ordinary commercial activity without a specific security or essential-supply concern."]]],"e":[[["Slower economic growth is an acceptable price for reducing serious environmental damage.","Think of climate and environmental policies that impose real costs on production."],["Preserving threatened species and ecosystems should take priority over new industrial or infrastructure projects.","Assume there is a real conflict and less damaging alternatives cost more."],["People should accept changes in consumption habits to reduce greenhouse-gas emissions and resource use.","For example, consuming less resource-intensive products rather than relying solely on new technology."],["Agriculture should protect biodiversity even when doing so reduces output.","Think of protecting soil, habitat or crop diversity rather than maximising yields."]],[["Raising living standards and economic output should usually take priority when they conflict with ambitious environmental targets.","Consider a genuine trade-off, not situations where both objectives can be achieved."],["Governments should permit continued use of fossil fuels where rapid replacement would seriously harm the economy.","This concerns the trade-off between emissions reduction and economic costs, not whether climate change exists."],["It is acceptable to transform natural ecosystems when the gains for people's material living conditions are substantial.","Think of land conversion for housing, industry or infrastructure after considering environmental costs."],["Investment in higher productivity and resource extraction should be preferred to deliberately reducing consumption.","Consider ways to meet material needs, including cleaner production where possible."]]],"t":[[["When the institutions of a democracy block fundamental change, replacing them may be better than reforming them gradually.","Think of changing the constitutional or economic system itself rather than merely electing new leaders."],["Even in a democracy with free elections, mass strikes can be justified to force major political change.","This asks whether extra-parliamentary collective action is a legitimate political method."],["Even in a democracy, peacefully breaking the law can be justified to achieve fundamental change.","Think of peaceful, deliberate breaches of a law in protest, not violence against individuals."],["Political movements should pursue a fundamentally different political system even if compromises within existing institutions are available.","This concerns the ambition and method of change, not which political system you favour."]],[["In a democracy with free elections, lasting progress is best achieved by gradually improving existing institutions.","Think of change through legislation, elections and institutional reform."],["In a democracy, political movements should pursue change only by legal and constitutional means.","This concerns the means of political change, irrespective of the objective."],["In a democracy, compromise with opponents is usually better than a complete break with the existing system.","Think of achieving a partial reform even if it falls short of a movement's ideal."],["Political violence should not be used to replace an established political system.","This is about whether violence is a legitimate method of domestic political change, not defence against foreign aggression."]]],"l":[[["Authorities should have broad surveillance powers to prevent serious threats.","Think of access to communications or other personal data in the name of public security."],["Maintaining public order can justify strict restrictions on controversial protests.","Think of a peaceful demonstration that causes serious disruption."],["Authorities should be permitted to detain someone considered a serious security threat before a crime has been committed.","Think of preventive detention and the balance between public safety and individual due process."],["Public safety may justify requiring people to verify their real identity to use online services.","Think of restrictions on ordinary online anonymity, not identification for a specific criminal investigation."]],[["Government surveillance should require strict legal rules and independent approval.","Think of judges or an independent authority reviewing access to private communications."],["Peaceful protest should be protected even when it is unpopular or disruptive.","Think of a demonstration that criticises government policy."],["People should generally be able to communicate anonymously online.","This concerns ordinary communications; targeted investigations can still be subject to law and independent oversight."],["Individual civil liberties should still limit government power during a security crisis.","Think of due process and the protection of individual rights when security agencies face urgent risks."]]],"k":[[["New technologies should be restricted until their long-term effects are better understood.","Think of widespread adoption of unfamiliar technology before long-term risks are clear."],["Governments should take a precautionary approach to genetically engineered crops until their long-term effects are understood.","This concerns how uncertainty should affect permission to use a technology, not a claim that all such crops are unsafe."],["Technologies designed to enhance human physical or cognitive abilities should face strict limits even when some benefits are demonstrated.","Think of emerging forms of human enhancement, independent of ordinary medical treatment."],["Society should introduce transformative technologies gradually even when faster adoption could increase productivity.","Consider potential disruption to institutions, employment and everyday life."]],[["Society should invest heavily in new technologies to improve productivity.","Think of funding research and development to make production more efficient."],["New technologies should usually be allowed when their risks can be managed under appropriate safety rules.","Think of allowing carefully regulated uses instead of a blanket ban."],["Research into human enhancement should be encouraged when safety and consent can be protected.","Think of technologies that could expand people's capacities, rather than treating existing illness."],["Governments should invest in ambitious research into new sources of energy and materials.","For example, advanced nuclear technology or extracting resources beyond Earth; this concerns research and innovation, not unconditional use."]]]};
const RESTORED_KEYS=new Set(Object.keys(RESTORED_TOPICS));
const RESTORED_QUESTIONS=Object.entries(RESTORED_TOPICS).flatMap(([k,poles])=>poles.flatMap((rows,pole)=>rows.map(([question,help])=>({v14:true,question,help,answer:0,valuesYes:[{axis:k+pole,value:3}],valuesNo:[{axis:k+(1-pole),value:3}]}))));

// V17: core political principles first; sector-specific policies are a smaller supplementary sample.
// Each line explicitly scores one pole and has its own clarification.
const V17_TEXT={
c:[
[0,"A person's gender identity can change during their life.","Gender identity means how someone understands their own gender, rather than their biological sex."],
[1,"Human personality is strongly shaped by inherited traits, not just upbringing.","Think of temperament and dispositions; this does not mean they can never change."],
[0,"What it means to be a woman or a man is largely learned through upbringing and social norms.","This reflects Simone de Beauvoir's idea that one becomes a woman. It concerns social roles and identity, not civil rights or whether biological sex exists."],
[1,"Biology plays a substantial role in typical differences in behaviour between women and men.","This is about the origins of traits, not whether individuals should have equal opportunities."],
[0,"Social conditions and opportunities largely explain differences in outcomes between groups of people.","Consider education, family background, discrimination and economic conditions rather than inherited characteristics."],
[1,"Sexual orientation is largely innate rather than learned through social influences.","This asks about the origin of attraction, independently of legal rights or moral judgments."]
],
s:[
[0,"Same-sex couples should have the same right to marry as opposite-sex couples.","Think of civil marriage recognised by the state, not religious ceremonies."],
[1,"Parents should have more influence over whether schools teach children about sexuality and gender.","Consider whether parents should be able to opt their children out of age-appropriate lessons on these topics."],
[0,"Same-sex couples should be allowed to adopt children under the same rules as other couples.","The same suitability and child-welfare criteria would apply to all applicants."],
[1,"Laws should generally preserve traditional family structures rather than encourage new ones.","Think of whether government policy should favour a conventional family model."],
[0,"Adults should be able to change their legally recognised gender without surgery.","This concerns legal documents, not eligibility rules for individual sports or medical treatments."],
[1,"Abortion should generally be prohibited except in serious exceptional circumstances.","Consider what the law should allow, not your personal choice."],
[0,"Adults with a terminal illness should be able to request assisted dying under strict safeguards.","Consider a voluntary, medically supervised choice."],
[1,"Public institutions should actively preserve inherited social customs even when attitudes change.","For example, traditional expectations around family and public ceremonies."]
],
p:[
[0,"Large companies should generally be owned and controlled by their workers.","Employees would collectively own productive assets and make major business decisions."],
[1,"Individuals should be free to own firms and earn profits from them.","Private ownership may include businesses employing other people."],
[0,"Major banks and essential infrastructure should be publicly owned.","Consider ownership rather than regulation of privately owned companies."],
[1,"Private investors should be able to own shares in major companies and receive dividends.","This asks whether private capital ownership should be permitted, not whether markets should be regulated."],
[0,"Economic inequality could best be reduced by transferring ownership of major productive assets to society.","Think of collective or public ownership rather than only taxes and welfare."],
[1,"People should be able to accumulate and pass on substantial private property.","This includes investments and productive assets, not only personal belongings."]
],
m:[
[0,"Higher incomes should be taxed more heavily to fund services and reduce inequality.","Consider redistribution through taxation rather than transferring ownership."],
[1,"Taxes on individuals and businesses should generally be lower, even if public spending must fall.","Think of the size of government and individual spending decisions."],
[0,"Workers should have strong legal protections and collective bargaining rights.","Examples include union negotiations, minimum conditions and dismissal protections."],
[1,"Employers and employees should generally negotiate pay and working conditions without extensive government rules.","Basic freedom of contract would guide most employment arrangements."],
[0,"The government should guarantee a basic standard of living through welfare and public services.","Think of assistance to people who cannot meet essential needs through the market."],
[1,"Competition and consumer choice are usually better than government price controls.","Consider ordinary competitive markets, not a temporary emergency shortage."]
],
e:[
[0,"Reducing greenhouse gas emissions should be a priority even if it increases costs in the short term.","Think of climate policies affecting transport, heating or industry."],
[1,"Economic growth should take priority when environmental restrictions would seriously reduce employment.","Consider an actual conflict between environmental protection and jobs."],
[0,"Governments should protect threatened habitats even when this prevents profitable development.","Think of forests, wetlands and habitats facing commercial expansion."],
[1,"Developing domestic natural resources should generally be allowed even when it changes the surrounding landscape.","Consider mining, quarrying and construction where there is an environmental trade-off."],
[0,"Polluting industries should pay the full cost of cleaning up their environmental damage.","Consider costs imposed on the wider public, not merely production expenses."],
[1,"Making energy and goods affordable is more important than accelerating environmental targets.","Consider the trade-off when achieving both goals is difficult."],
[0,"Society should use fewer natural resources, even if that means slower growth in consumption.","Think of durable goods, reuse and limits on waste."],
[1,"Expanding material prosperity should remain a central goal even if resource consumption rises.","Consider whether increasing production is desirable despite greater resource use."]
],
d:[
[0,"A strong national leader should be able to make major decisions without approval from parliament.","Think of ordinary governance, not a narrowly limited emergency power."],
[1,"Governments must be removable through genuinely competitive elections.","Alternative parties must have a credible opportunity to win power."],
[0,"Political parties should be subordinated to a single national movement in the name of unity.","This means replacing pluralist competition with one dominant political organisation."],
[1,"Independent courts should be able to overturn unlawful decisions by political leaders.","Judicial checks apply even to leaders who have won an election."],
[0,"Maintaining a unified national political direction is more important than allowing organised political opposition.","Consider peaceful opposition rather than groups committing violence."],
[1,"Opposition parties must be free to compete even when their views are unpopular.","This concerns peaceful participation in politics."]
],
l:[
[0,"Authorities should be able to monitor private communications without prior independent approval when they suspect a security threat.","Think of safeguards on government surveillance."],
[1,"Peaceful political criticism should be protected even when it offends the government or majority.","This excludes direct threats of violence."],
[0,"The state should be able to restrict peaceful demonstrations to maintain public order.","Consider demonstrations that are disruptive but not violent."],
[1,"Individuals should be free to make personal lifestyle choices that do not harm others.","Think of private behaviour, not obligations imposed on other people."]
],
food:[
[1,"Governments should keep emergency stocks of basic foods in case imports are suddenly interrupted.","This is about emergency availability of staples such as grains, not permanent subsidies for local wine or other ordinary products."],
[0,"Food security should mainly rely on diverse commercial suppliers rather than publicly funded reserves.","Consider preparing for major disruptions by spreading supply risks instead of storing large emergency stocks."]
],
consumer:[
[0,"Basic household goods should be sourced commercially when there is no special security risk.","Think of basic everyday goods such as clothing, furniture or household items, rather than electronics, military equipment or critical infrastructure."],
[1,"Governments should subsidise local production of basic everyday goods even when reliable imported alternatives cost less.","Think of clothing, furniture or household items. This tests industrial protection for basic goods, separately from security-critical supply."]
]
};
const V17_NEW_TRAITS={
 nuclearweapons:["Nuclear deterrence","Support for retaining nuclear weapons as a deterrent."],
 nuclearenergy:["Nuclear energy","Support for civilian nuclear power."],
 prag:["Pragmatism","Preference for workable solutions over ideological consistency."],
 femi:["Feminism","Commitment to equal rights and status for women and men."],
 vega:["Animal rights","Support for stronger protections for animals."],
 reli:["Religious mission","Preference for spreading one's religious beliefs."]
};
const ALL_TRAITS={...INSTITUTIONAL_TRAITS,...V17_NEW_TRAITS};
const V17_TRAIT_TEXT={
 nuclearweapons:[
 [true,"Nuclear weapons can be necessary to deter major military aggression.","Consider the political role of nuclear deterrence, not the operation or use of weapons."],
 [false,"Countries should pursue the complete elimination of nuclear weapons through international agreements.","Consider lasting, verifiable nuclear disarmament as a political goal."],
 [true,"A credible nuclear deterrent can be justified even if it is never used.","This asks about maintaining deterrence, not supporting a nuclear attack."],
 [false,"A country should renounce nuclear weapons even if rival powers retain them.","Consider whether nuclear disarmament should be prioritised despite a potential security trade-off."]],
 nuclearenergy:[
 [true,"Countries should build new civilian nuclear power plants where appropriate.","Consider electricity generation under ordinary safety and regulatory requirements."],
 [false,"Countries should phase out nuclear power in favour of other energy sources.","This concerns civilian electricity generation, independently of nuclear weapons."],
 [true,"Nuclear energy should have a role in reducing emissions and ensuring reliable electricity.","Consider its role alongside renewables and other power sources."],
 [false,"The long-term risks and costs of nuclear power generally outweigh its benefits.","Think of waste, safety and construction costs compared with alternative energy sources."]],
 prag:[[true,"A policy that works should be adopted even if it conflicts with my usual ideology.","Think of evidence and results rather than absolute consistency."],[false,"Political principles should not be compromised merely because another policy may be more convenient.","Think of commitments that remain important even under practical pressure."]],
 femi:[[true,"Women and men should have exactly the same legal rights and duties in every area of law, including family, property and inheritance.","Answer about what you think the law should be."],[false,"Some roles in family and public life are better reserved for men or for women because of natural differences.","Think of roles such as leading the family, military combat or religious office."]],
 vega:[[true,"Animal welfare should justify stricter rules on farming and industrial use of animals.","Consider meaningful restrictions to prevent unnecessary suffering."],[false,"Animal welfare rules should not significantly increase the cost of ordinary food production.","Consider the trade-off between additional protections and affordability."]],
 reli:[[true,"Spreading my religious beliefs to others is an important social goal.","This concerns religious outreach, not coercion or a requirement to have religious beliefs."],[false,"Religious beliefs should mainly be a private matter rather than a social mission.","Consider organised religious outreach as a goal in itself."]]
};
const V17_QUESTIONS=[
 ...Object.entries(V17_TEXT).flatMap(([k,rows])=>rows.map(([pole,question,help])=>({v17:true,question,help,answer:0,valuesYes:[{axis:k+pole,value:3}],valuesNo:[{axis:k+(1-pole),value:3}]}))),
 ...Object.entries(V17_TRAIT_TEXT).flatMap(([trait,rows])=>rows.map(([positive,question,help])=>({v17:true,trait,positive,question,help,answer:0,valuesYes:positive?[{axis:trait,value:3}]:[],valuesNo:positive?[]:[{axis:trait,value:3}]})))
];

// V18: distinguish political integration at the regional and worldwide levels.
// Append rather than replace questions so saved sessions keep their original IDs.
V17_QUESTIONS.push(...[
 ["u",0,"Independent countries should remain politically autonomous within their own region, rather than form a regional federation.","Consider only a regional political union of sovereign countries, such as a hypothetical federation in Europe, Africa or Asia. Your position on worldwide government is a separate question."],
 ["u",1,"I would support a regional federation in which independent countries share a common constitutional government.","A regional federation could have its own elected or otherwise constituted institutions and defined lawmaking powers. This does not imply support for a worldwide federation."],
 ["u",0,"Regional organisations should cooperate through treaties rather than have their own binding lawmaking powers.","Think of cooperation among neighbouring independent countries, not provinces or states within one country."],
 ["u",1,"A regional political union should be able to make binding decisions in its agreed areas without every member government approving each decision.","Consider delegated regional powers. Assume countries retain authority in other areas."],
 ["a",0,"Even if worldwide cooperation is valuable, countries should not form a world federation with a common political government.","Consider a federation of countries on a worldwide scale, not a regional federation or ordinary international agreements."],
 ["a",1,"I would support a world federation in which countries share a common constitutional government with defined powers.","Think of worldwide political institutions with powers of their own, while countries can retain autonomy in other areas. You can support this even if you oppose regional federations."],
 ["a",0,"Worldwide organisations should depend on voluntary agreements among countries rather than make binding laws of their own.","Consider the powers of genuinely global institutions, independently of any regional organisations."],
 ["a",1,"Worldwide institutions should be able to make binding decisions in agreed global policy areas without every national government approving each decision.","Think of shared global powers for issues requiring worldwide action, not cooperation limited to a particular region."]
].map(([k,pole,question,help])=>({v17:true,v18:true,question,help,answer:0,valuesYes:[{axis:k+pole,value:3}],valuesNo:[{axis:k+(1-pole),value:3}]})));

// The two geographical scales are independent of one another and of security alliances.
const integrationDoctrine=STRATEGY_MODELS.find(g=>g[0]==="Regional and global integration");
integrationDoctrine[1]=integrationDoctrine[3]=["u","a"];
integrationDoctrine[2]=[
 ["Global-first federalism","Favours binding worldwide political authority, while preferring sovereign countries to cooperate regionally without forming regional federations.",[-1,1]],
 ["Regional-first federalism","Favours binding regional political unions, while preferring voluntary agreements between countries or blocs at the worldwide level.",[1,-1]],
 ["Multilevel federalism","Supports shared constitutional authority both within regional unions and at the worldwide level, with defined country-level responsibilities.",[1,1]],
 ["Sovereign multilateralism","Supports sovereign decision-making at both levels; regional and worldwide cooperation can still take place through treaties.",[-1,-1]],
 ["Selective global integration","Supports binding worldwide institutions but takes a more mixed position on regional political integration.",[0,1]],
 ["Selective regional integration","Supports binding regional institutions but takes a more mixed position on worldwide political integration.",[1,0]],
 ["Regional autonomy with mixed global cooperation","Prefers regional sovereignty, with a mixed position on binding worldwide powers.",[-1,0]],
 ["Global autonomy with mixed regional cooperation","Prefers voluntary worldwide cooperation, with a mixed position on binding regional powers.",[0,-1]],
 ["Balanced institutional cooperation","Takes a mixed or moderate position on binding political authority at both scales.",[0,0]]
];

// Keep the existing ideological families and add distinct combinations inside them.
const FEDERAL_SHADES=[
 ["Global federal liberalism","Liberal internationalism","Liberalism","Internationalist",[-1,1,-.2,-.6,.6,.4],"Constitutional liberalism on a worldwide scale, with a preference for a direct federation of countries rather than separate regional political federations."],
 ["Regional-first federal liberalism","Liberal internationalism","Liberalism","Internationalist",[1,-1,.7,.7,.6,.4],"Liberal constitutional government and regional federal unions, with global cooperation remaining primarily treaty-based."],
 ["Multilevel federal liberalism","Liberal internationalism","Liberalism","Internationalist",[1,1,.7,.7,.6,.4],"A liberal constitutional order sharing powers at both regional and worldwide levels while retaining individual rights and other national responsibilities."],
 ["Global federalism","Federalism","Centrism & governance","International relations",[-1,1,-.2,-.6,.2,.1],"A direct worldwide federation with constitutionally limited common institutions, without requiring the formation of regional federal blocs."],
 ["Regional federalism","Federalism","Centrism & governance","International relations",[1,-1,.6,.7,.2,.1],"Regional political federation combined with voluntary international cooperation rather than a worldwide federal government."],
 ["Multilevel federalism","Federalism","Centrism & governance","International relations",[1,1,.6,.7,.2,.1],"A federal arrangement in which national, regional and worldwide institutions have their own defined responsibilities."],
 ["Global federal socialism","Democratic federal socialism","Social democracy & socialism","Democratic socialism",[-1,1,-.2,-.6,.6,.5],"Democratic social ownership and solidarity paired with a worldwide federation, without making regional federal blocs a prerequisite."],
 ["Global green federalism","Green politics","Green politics","Ecological",[-1,1,-.3,-.6,.2,.5],"Ecological governance with enforceable worldwide institutions and decentralised regional cooperation rather than mandatory regional political federation."]
];
for(const [name,base,family,branch,international,description] of FEDERAL_SHADES){
 const p=CATALOG.find(p=>p.kind==="ideology"&&p.name===base);
 CATALOG.push({...p,name,parent:base,family,branch,description,vector:{...p.vector,...Object.fromEntries(NEW_KEYS.map((k,i)=>[k,international[i]]))}});
}

// V19: constitutional form is separate from economic ideology and geographic scope.
// These are supplementary traits, not additional main axes.
Object.assign(ALL_TRAITS,{
 monapower:["Monarchical executive power","If there is a hereditary monarch, should the crown govern directly or be constrained by elected institutions?"],
 globalexec:["Worldwide authoritarian rule","If worldwide political institutions exist, should their executive be free from competitive elections and independent constitutional checks?"]
});
const V19_FORM_TEXT={
 mona:[
 [true,"I would prefer a hereditary monarch to a president as head of state, assuming the office had whatever powers I consider appropriate.","How much power the head of state should hold is measured by the political-institutions questions. Answer only about hereditary succession."],
 [false,"The head of state should not inherit the office, whatever powers the office has.","This concerns succession, independently of whether government is democratic or authoritarian."]],
 monapower:[
 [true,"If a country has a monarch, the monarch should personally hold ultimate governing power rather than answer to elected institutions.","Answer hypothetically if you prefer a republic. This asks specifically about absolute versus constitutional monarchy."],
 [false,"If a country has a monarch, elected institutions and independent courts should be able to limit the monarch's governing decisions.","The crown could be ceremonial or have defined powers, but would not possess unlimited authority."]],
 globalexec:[
 [true,"If a worldwide political government exists, it should be able to govern without competitive elections or independent constitutional checks.","Answer hypothetically even if you oppose a world government. This concerns the way its authority would be exercised, not whether it should exist."],
 [false,"If a worldwide political government exists, it should be accountable through political competition and enforceable constitutional limits.","This is about the distribution and accountability of global political power, independently of whether you support global integration."]]
};
V17_QUESTIONS.push(...Object.entries(V19_FORM_TEXT).flatMap(([trait,rows])=>rows.map(([positive,question,help])=>({v17:true,v19:true,trait,positive,question,help,answer:0,valuesYes:positive?[{axis:trait,value:3}]:[],valuesNo:positive?[]:[{axis:trait,value:3}]}))));
// The generic parent remains for explanatory context and legacy references, not as a competing final shade.
const monarchParent=CATALOG.find(p=>p.kind==="ideology"&&p.name==="Monarchism");
monarchParent.referenceOnly=true;
CATALOG.find(p=>p.kind==="ideology"&&p.name==="Absolute monarchism").branch="Absolute & imperial monarchy";
const newShade=(name,base,family,branch,patch,description,anchors={})=>{
 const p=CATALOG.find(p=>p.kind==="ideology"&&p.name===base);
 if(!p)throw Error("Unknown base "+base);
 CATALOG.push({kind:"ideology",name,parent:base,family,branch,description,vector:{...p.vector,...patch}});
 FORM_TRAIT_ANCHORS[name]=anchors;
};
const AUTH="Nationalism & authoritarianism", CONS="Conservatism", LIB="Liberalism", SOC="Social democracy & socialism";
newShade("Parliamentary liberal monarchism","Civic liberalism",LIB,"Civic & constitutional",{d:1,l:1,g:-.2,s:-.2,r:.8},"A hereditary, primarily ceremonial crown alongside parliamentary government, civil liberties and constitutional checks.",{mona:1,monapower:0});
newShade("Social-democratic monarchism","Social democracy",SOC,"Reformist left",{d:1,l:.9,g:-.3,s:-.7},"A parliamentary monarchy with elected governments, civil rights and social-democratic economic policy.",{mona:1,monapower:0});
newShade("Executive constitutional monarchism","Liberal conservatism",CONS,"Liberal & constitutional",{d:.35,l:.45,g:.6,s:.65},"A crown with substantive executive powers, constrained by a constitution and representative institutions; unlike absolute monarchy, its authority is not unlimited.",{mona:1,monapower:.5});
newShade("Enlightened absolutism","Absolute monarchism",AUTH,"Absolute & imperial monarchy",{d:-1,l:-.3,s:-.3,r:.6,k:.7,t:.8},"A hereditary ruler retains ultimate authority while pursuing administrative, educational or social reforms from above.",{mona:1,monapower:1});
newShade("Theocratic absolute monarchism","Absolute monarchism",AUTH,"Absolute & imperial monarchy",{d:-1,l:-1,r:-1,s:.8,g:1},"Hereditary sovereign rule justified through religious authority, without effective elected constraints.",{mona:1,monapower:1});
newShade("Imperial theocratic monarchism","Theocratic absolute monarchism",AUTH,"Absolute & imperial monarchy",{a:1,u:.5,n:.9,q:.9,b:.1,f:1,v:.7},"A religiously legitimised hereditary ruler exercises supreme political authority over multiple peoples and territories.",{mona:1,monapower:1,globalexec:1});
newShade("Stalinism","Centralised state socialism",AUTH,"Revolutionary state socialism",{d:-1,l:-1,j:.95,g:1,s:.45,b:.3,u:.3,a:-.7,q:.6,n:.3,k:.9},"A highly centralised one-party system with forced collectivisation, command economics, personal dictatorship and political repression.");
newShade("Trotskyism","Internationalist state socialism",AUTH,"Revolutionary state socialism",{b:-1,u:.6,a:1,g:.2,d:-.5,l:-.4,t:-1},"A revolutionary Marxist tradition centred on international revolution and opposition to Stalinist bureaucracy; historical Trotskyist currents differ over political institutions.");
newShade("Maoism","Centralised state socialism",AUTH,"Revolutionary state socialism",{d:-1,l:-1,j:.8,k:-.3,g:.8,b:.3,u:-.7,a:-.5,e:.3,t:-1},"Revolutionary Marxism emphasising peasant mobilisation, party leadership and continuing political transformation.");
newShade("Soviet federal communism","Internationalist state socialism",AUTH,"Revolutionary state socialism",{u:1,a:-.5,g:.5,d:-.85,l:-.85},"A union of socialist republics under one-party political authority, without necessarily establishing a worldwide federal state.");
newShade("Global Soviet federal communism","Internationalist state socialism",AUTH,"Revolutionary state socialism",{u:.3,a:1,g:.35,d:-1,l:-1,q:.7,n:.8},"A hypothetical worldwide federation of socialist republics with common planning and a dominant revolutionary party, distinct from democratic federal socialism.",{globalexec:1});
newShade("Global centralised communism","Internationalist state socialism",AUTH,"Revolutionary state socialism",{u:-1,a:1,g:1,d:-1,l:-1,q:.7,n:.9},"A hypothetical worldwide centralised communist state, with concentrated political and economic authority rather than autonomous regional federations.",{globalexec:1});
newShade("Global democratic federal socialism","Democratic federal socialism",SOC,"Democratic socialism",{u:.5,a:1,d:1,l:.9,g:-.7,b:-1},"A worldwide socialist federation governed by competitive democratic institutions and constitutional safeguards, rather than a worldwide one-party state.",{globalexec:0});
newShade("Worldwide dictatorship","Authoritarian developmentalism",AUTH,"Global authoritarian governance",{a:1,u:-1,d:-1,l:-1,g:1,n:.9,q:.7,p:0,m:0,b:-.4},"A hypothetical centralised worldwide political authority with few independent checks. It is not necessarily socialist, nationalist or hereditary.",{globalexec:1});
newShade("Global authoritarian federalism","Authoritarian developmentalism",AUTH,"Global authoritarian governance",{a:1,u:1,d:-1,l:-1,g:-.3,n:.8,q:.7},"A hypothetical worldwide political federation in which territorial units retain some powers, but political competition and civil liberties are restricted.",{globalexec:1});
newShade("Military authoritarianism","Authoritarian developmentalism",AUTH,"Authoritarian right",{d:-1,l:-.9,g:.8,f:1,j:.8,s:.6,b:.7,u:-.7,a:-.8},"Political authority concentrated in military leaders rather than elected institutions, with a strong emphasis on order and security.");
newShade("National Socialism (Nazism)","Fascism",AUTH,"Authoritarian right",{c:1,b:1,i:-1,o:-1,d:-1,l:-1,j:1,m:-.8,t:-.8,a:-1,u:-1},"A racist totalitarian ideology combining extreme ethnonationalism, antisemitism, dictatorship and expansionism. Nazi rule perpetrated the Holocaust and other crimes.");
newShade("Global fascist imperialism","Fascism",AUTH,"Global authoritarian governance",{a:1,u:-1,b:1,g:1,d:-1,l:-1,n:1,q:1},"A hypothetical expansionist fascist order under a dominant central political authority. Unlike voluntary world federalism, it is based on imposed hierarchy and suppression of political pluralism.",{globalexec:1});
newShade("Clerical authoritarianism","Traditional conservatism",AUTH,"Authoritarian right",{d:-.8,l:-.8,r:-1,g:.7,s:1,b:.7,a:-.8,u:-.6},"Authoritarian government justified through religious institutions and traditional social hierarchy, without requiring hereditary monarchy.");
Object.assign(FORM_TRAIT_ANCHORS,{
 "Absolute monarchism":{mona:1,monapower:1,anar:0},
 "Constitutional monarchism":{mona:1,monapower:0,anar:0},
 "Monarchism":{mona:1,anar:0},
 "Global federal liberalism":{globalexec:0},
 "Multilevel federal liberalism":{globalexec:0},
 "Global federal socialism":{globalexec:0},
 "Global federalism":{globalexec:0},
 "Multilevel federalism":{globalexec:0},
 "Global green federalism":{globalexec:0}
});
// Historical references use illustrative policy estimates, not endorsements or psychometric evidence.
const HISTORICAL_AUTHORITARIANS=[
 ["Joseph Stalin","Soviet dictator; command economy, forced collectivisation and political repression.","Stalinism",{},true],
 ["Adolf Hitler","Nazi dictator; racist totalitarian rule, the Holocaust and aggressive expansion.","National Socialism (Nazism)",{},true],
 ["Benito Mussolini","Italian fascist dictator; one-party rule and state-directed corporatism.","Fascism",{p:.3,m:-.9,r:0},true],
 ["Vladimir Lenin","Bolshevik revolutionary; founding leader of the Soviet state and one-party rule.","Marxism–Leninism",{t:-1,d:-.85,l:-.85,b:-.9,k:.7},true],
 ["Leon Trotsky","Marxist revolutionary and theorist of permanent revolution, opponent of Stalin.","Trotskyism",{},true],
 ["Mao Zedong","Chinese Communist leader; revolutionary one-party rule and collectivisation.","Maoism",{},true],
 ["Francisco Franco","Spanish military dictator; conservative, nationalist and repressive rule.","Military authoritarianism",{r:-.85,p:.6,m:-.5,s:1},true],
 ["António de Oliveira Salazar","Portuguese authoritarian leader; corporatist and Catholic conservative politics.","Clerical authoritarianism",{p:.6,m:-.6,f:.2},true],
 ["Augusto Pinochet","Chilean military dictator; political repression and market-oriented economic reforms.","Military authoritarianism",{p:1,m:.8,w:.7,r:-.2},true],
 ["Kim Il Sung","North Korean dictator; one-party state, Juche and dynastic succession.","Stalinism",{b:1,u:-1,a:-1,w:-1},true],
 ["Pol Pot","Khmer Rouge leader; radical agrarian communism and genocidal rule.","Maoism",{k:-1,e:-.5,b:1,i:-1,o:-1},true],
 ["Nicolae Ceaușescu","Romanian Communist dictator; central planning, personal rule and nationalist independence.","Stalinism",{b:.9,u:-.8,a:-.8},true],
 ["Josip Broz Tito","Yugoslav Communist leader; one-party rule, worker self-management and nonalignment.","Internationalist state socialism",{g:-.65,u:.8,a:-.5,m:-.65,p:-.8,n:-.4,q:-.5},true],
 ["Ruhollah Khomeini","Founder of the Islamic Republic of Iran; clerical political authority.","Clerical authoritarianism",{p:.1,m:-.65,t:-.8},true],
 ["Saddam Hussein","Iraqi Ba'athist dictator; authoritarian Arab nationalism and state-directed development.","Military authoritarianism",{p:-.2,m:-.8,r:.25,b:1},true],
 ["Louis XIV","French king associated with royal absolutism and centralisation.","Absolute monarchism",{r:-.8,s:1},false],
 ["Joseph II","Habsburg ruler associated with enlightened absolutism and reforms from above.","Enlightened absolutism",{},false],
 ["Frederick the Great","Prussian king associated with enlightened absolutism and military state-building.","Enlightened absolutism",{f:1,g:.9},false]
];
for(const [name,role,base,patch,excludeCabinet] of HISTORICAL_AUTHORITARIANS){
 const p=CATALOG.find(x=>x.kind==="ideology"&&x.name===base);
 if(!CATALOG.some(x=>x.kind==="person"&&x.name===name))CATALOG.push({kind:"person",name,role,vector:{...p.vector,...patch},excludeCabinet});
}

for(const p of CATALOG.filter(x=>x.kind==="ideology"&&!x.referenceOnly)){
 const anchors=FORM_TRAIT_ANCHORS[p.name]??={};
 if(!Object.hasOwn(anchors,"mona"))anchors.mona=0;
 if(p.vector.a>.5&&!Object.hasOwn(anchors,"globalexec"))anchors.globalexec=p.vector.d<-.4?1:p.vector.d>.4?0:.5;
}

// Do not describe an answer supporting an unaccountable global executive as liberal federalism.
const geographicScopeRank=strategyRank;
strategyRank=function(r,group){
 const rows=geographicScopeRank(r,group);
 const rv=rawVectorFor(r),legacyAuth=!(r.questionnaire>=20)&&r.bonus?.globalexec>=.67;if(group!==integrationDoctrine||!(rv.a>.1)||!(legacyAuth||rv.d<=-.2))return rows;
 const labels={
  "Global-first federalism": ["Global-first authoritarian integration","Supports binding worldwide political authority with limited executive accountability, while preferring regional autonomy."],
  "Multilevel federalism": ["Multilevel authoritarian integration","Supports regional and worldwide political institutions, including a global executive with limited accountability."],
  "Selective global integration":["Selective global authoritarian integration","Favours binding worldwide authority with limited executive accountability, while taking a mixed position on regional integration."]
 };
 return rows.map(p=>labels[p.name]?{...p,name:labels[p.name][0],description:labels[p.name][1]}:p);
};

// V20: government form. Monarchy, executive type, technocracy and direct democracy describe how power is organised.
// They are read together with the political-institutions axis instead of acting as separate ideological tags.
// Pragmatism, feminism, animal rights and religious mission are no longer asked: the broad axes already cover them.
// Crown powers and worldwide authoritarian rule are derived from monarchy, the political-institutions axis and global integration.
Object.assign(ALL_TRAITS,{
 presexec:["Executive type","Parliamentary government accountable to the legislature versus a separately elected, strong single executive."],
 unionforce:["How unions are formed","Whether regional or worldwide political unions should arise only by consent or may be created and held together by force or revolution."]
});
const V20_FORM_TEXT={
 presexec:[
 [true,"The head of government should be a directly elected president rather than a prime minister chosen by parliament.","Compare presidential systems, such as the United States, with parliamentary systems, such as Germany or Czechia."],
 [false,"The government should depend on the confidence of parliament and be removable by a parliamentary vote.","In parliamentary systems a majority of legislators can dismiss the cabinet without a new election."],
 [true,"A single elected leader should be able to choose ministers without needing the approval of parliament.","Think of a separately elected executive with its own mandate, not of unlimited power."],
 [false,"Executive power is best exercised by a cabinet that answers to parliament, rather than by one elected leader.","Consider collective cabinet government compared with a single powerful executive."]],
 unionforce:[
 [false,"A union of countries that some of its peoples reject is illegitimate, even if it would serve a just cause.","Answer hypothetically even if you oppose such unions. This concerns how a union is formed, not whether it should exist."],
 [true,"If peoples will not unite voluntarily, a union that serves a just cause may be created through revolution or force.","Think of historical attempts to unify peoples by revolutionary or military expansion, rather than by negotiated accession."],
 [false,"A member country should be able to leave a political union peacefully, even if its departure weakens the union.","Consider the right of member countries to secede from a regional or worldwide union."],
 [true,"Once a larger political union is established, its member territories should not be allowed to leave it.","Answer hypothetically. This concerns holding a union together, not the original decision to form it."]]
};
V17_QUESTIONS.push(...Object.entries(V20_FORM_TEXT).flatMap(([trait,rows])=>rows.map(([positive,question,help])=>({v17:true,v20:true,trait,positive,question,help,answer:0,valuesYes:positive?[{axis:trait,value:3}]:[],valuesNo:positive?[]:[{axis:trait,value:3}]}))));
const RETIRED_TRAITS=new Set(["prag","reli","monapower","globalexec"]);
for(const k of RETIRED_TRAITS)delete ALL_TRAITS[k];
// V21: feminism and animal welfare return as tags under the progressive/conservative and ecology values.
ALL_TRAITS.femi=["Feminism","Support for active efforts to address gender inequality."];ALL_TRAITS.vega=["Animal welfare","Support for stronger protections for animals, including in farming."];
const GOVERNMENT_TRAITS=["mona","presexec","techgov","directdem","anar","unionforce"];

// A ceremonial crown in a democracy does not change how government works, so these shades become tags rather than ideologies.
for(const name of ["Parliamentary liberal monarchism","Social-democratic monarchism","Constitutional monarchism"]){
 const p=CATALOG.find(x=>x.kind==="ideology"&&x.name===name);if(p)p.referenceOnly=true;
}
// Absolute monarchy rests on an established religion but is not necessarily theocratic; the theocratic shade keeps full religious authority.
{const abs=CATALOG.find(x=>x.kind==="ideology"&&x.name==="Absolute monarchism");abs.vector.r=-.4;}
// How a union comes about: voluntary federation versus revolution or conquest.
for(const [name,v] of Object.entries({"Global federal liberalism":0,"Multilevel federal liberalism":0,"Regional-first federal liberalism":0,"Global federal socialism":0,"Global democratic federal socialism":0,"Global federalism":0,"Regional federalism":0,"Multilevel federalism":0,"Global green federalism":0,"Trotskyism":.7,"Global Soviet federal communism":.8,"Global centralised communism":.9,"Soviet federal communism":.8,"Worldwide dictatorship":1,"Global authoritarian federalism":.7,"Global fascist imperialism":1,"Imperial theocratic monarchism":1,"Stalinism":.8})){
 if(CATALOG.some(x=>x.kind==="ideology"&&x.name===name))(FORM_TRAIT_ANCHORS[name]??={}).unionforce=v;
}

// V20: monarchy as a reference trait for countries and regimes, plus examples of non-parliamentary monarchy and theocracy.
const ORIGINAL_KEYS=["c","j","s","b","p","m","e","t","g","d","l","i","f","v","w","r","k"];
const MONARCHIES=new Set(["United Kingdom","Japan","Sweden","Norway","Denmark","Netherlands","Spain","Canada","Australia","New Zealand","Kingdom of Sardinia (constitutional era)","Meiji Japan","United Kingdom under Churchill","Postwar economic growth Japan"]);
for(const p of CATALOG.filter(x=>x.kind==="country"||x.kind==="regime"))p.mona=MONARCHIES.has(p.name)?1:0;
const V20_REFERENCES=[
 ["country","Saudi Arabia","Theocratic absolute monarchism",{p:.5,m:-.3,e:.8,t:.5,b:.8,i:-.7,f:.8,v:.3,w:.5,k:.5},{icon:"🇸🇦",mona:1}],
 ["country","Morocco","Executive constitutional monarchism",{d:.1,l:-.2,r:-.6,s:.8,c:.6,b:.5,e:.3,p:.5,m:-.2,w:.6,i:-.4},{icon:"🇲🇦",mona:1}],
 ["country","Iran","Clerical authoritarianism",{p:-.2,m:-.7,w:-.6,f:.9,v:.4,b:.6,t:-.2,k:.2},{icon:"🇮🇷",mona:0}],
 ["regime","France under Louis XIV","Absolute monarchism",{r:-.8,f:1,v:.6,g:1,m:-.8,w:-.8,e:.5},{year:1661,mona:1}],
 ["regime","Prussia under Frederick the Great","Enlightened absolutism",{f:1,g:.9,v:.5,m:-.4,r:.4},{year:1740,mona:1}]
];
for(const [kind,name,base,patch,extra] of V20_REFERENCES){
 const b=CATALOG.find(x=>x.kind==="ideology"&&x.name===base);
 if(!CATALOG.some(x=>x.kind===kind&&x.name===name))CATALOG.push({kind,name,vector:Object.fromEntries(ORIGINAL_KEYS.map(k=>[k,{...b.vector,...patch}[k]])),...extra});
}
// More reading, all by authors already modeled in the catalog.
BOOKS.push(...[
 ["Mary Wollstonecraft","A Vindication of the Rights of Woman",1792],["Václav Havel","The Power of the Powerless",1978],["Tomáš G. Masaryk","The Making of a State",1927],
 ["Winston Churchill","The Second World War",1948],["Benjamin Franklin","The Autobiography of Benjamin Franklin",1791],["Charles de Gaulle","The Edge of the Sword",1932],
 ["Nelson Mandela","Long Walk to Freedom",1994],["Margaret Thatcher","The Downing Street Years",1993],["Ludwig Erhard","Prosperity Through Competition",1957],
 ["Wangari Maathai","Unbowed",2006],["Dag Hammarskjöld","Markings",1963],["Tim Berners-Lee","Weaving the Web",1999],
 ["Francis Fukuyama","The End of History and the Last Man",1992],["Friedrich Hayek","The Constitution of Liberty",1960],["Karl Popper","The Poverty of Historicism",1957],
 ["Alexis de Tocqueville","The Old Regime and the Revolution",1856],["Vladimir Lenin","The State and Revolution",1917],["Leon Trotsky","The Revolution Betrayed",1936],
 ["Louis XIV","Mémoires for the Instruction of the Dauphin",1670],["Frederick the Great","Anti-Machiavel",1740],["Amartya Sen","The Idea of Justice",2009],
 ["Lee Teng-hui","The Road to Democracy",1999],["Raymond Aron","Peace and War",1962],["Alex Karp","The Technological Republic",2025],
 ["Wu Jinglian","Understanding and Interpreting Chinese Economic Reform",2005],["Fukuzawa Yukichi","An Outline of a Theory of Civilization",1875],["Paul Volcker","Keeping At It",2018],
 ["Angela Merkel","Freedom",2024],["Averroes","The Incoherence of the Incoherence",1180],["John Stuart Mill","Considerations on Representative Government",1861],
 ["Montesquieu","Persian Letters",1721],["Thomas Paine","Common Sense",1776],["Niccolò Machiavelli","Discourses on Livy",1531]
]);

// V22: short social-policy tags. They are reported under the relevant values and do not affect matching.
Object.assign(ALL_TRAITS,{
 sscrim:["Criminalising same-sex relationships","Whether consenting same-sex relationships should be a criminal offence, as distinct from whether they should have equal marriage rights."],
 transsport:["Transgender women in women's sport","Whether transgender women should compete in women's sports categories."],
 cannabis:["Cannabis","Whether adults should be able to buy cannabis legally."],
 drugdecrim:["Drug possession","Whether possession of small amounts of drugs should be treated as a health issue rather than a crime."]
});
const V22_TAG_TEXT={
 sscrim:[[true,"Same-sex relationships between consenting adults should be a criminal offence.","This asks about criminal law, not about marriage. Opposing same-sex marriage does not by itself mean supporting criminalisation."],
  [false,"Consenting adults should never face prosecution because of a same-sex relationship.","This concerns criminal law only, separately from marriage or adoption rights."]],
 transsport:[[true,"Transgender women should be able to compete in women's sports categories.","Think of competitive sport, where eligibility rules may differ between amateur and elite levels."],
  [false,"Women's sports categories should be reserved for people who were born female.","Consider fairness and inclusion in competitive sport."]],
 cannabis:[[true,"Adults should be legally allowed to buy and use cannabis.","Answer about what you think the law should be. Think of a licensed and taxed market with age limits, similar to alcohol."],
  [false,"Recreational cannabis use by adults should be banned by law.","Answer about what you think the law should be. This concerns recreational use, not medical cannabis."]],
 drugdecrim:[[true,"Possessing a small amount of any drug for personal use should be treated as a health issue, not a crime.","Dealing and trafficking would remain criminal. This concerns personal possession only."],
  [false,"Possessing a small amount of an illegal drug for personal use should be a criminal offence.","Think of possession for personal use, not dealing or trafficking."]]
};
V17_QUESTIONS.push(...Object.entries(V22_TAG_TEXT).flatMap(([trait,rows])=>rows.map(([positive,question,help])=>({v17:true,v22:true,trait,positive,question,help,answer:0,valuesYes:positive?[{axis:trait,value:3}]:[],valuesNo:positive?[]:[{axis:trait,value:3}]}))));
// Tags derived from answers to existing statements on the progressive/conservative value, with the direction in which agreement counts.
const TOPIC_STATEMENTS={
 "Same-sex couples should have the same right to marry as opposite-sex couples.":["x_ssm",1],
 "Same-sex couples should be allowed to adopt children under the same rules as other couples.":["x_ssm",1],
 "Adults should be able to change their legally recognised gender without surgery.":["x_gendrec",1],
 "Abortion should generally be prohibited except in serious exceptional circumstances.":["x_abortion",-1],
 "Adults with a terminal illness should be able to request assisted dying under strict safeguards.":["x_assisted",1]
};

// V23: additional tags also refine the ideological match. Editorial expectations per family, with model-specific exceptions.
// Nuclear deterrence follows each model's defence position. Social topics already measured by the broad axes are not counted twice.
const FAMILY_TAG_ANCHORS={
 "Green politics":{nuclearenergy:.2,vega:.85,femi:.75,cannabis:.65},
 "Social democracy & socialism":{nuclearenergy:.45,vega:.6,femi:.8,cannabis:.55},
 "Liberalism":{nuclearenergy:.65,vega:.5,femi:.6,cannabis:.65},
 "Conservatism":{nuclearenergy:.7,vega:.4,femi:.3,cannabis:.2},
 "Nationalism & authoritarianism":{nuclearenergy:.7,vega:.3,femi:.15,cannabis:.1},
 "Libertarianism & anarchism":{nuclearenergy:.6,vega:.4,femi:.4,cannabis:.9},
 "Centrism & governance":{nuclearenergy:.6,vega:.5,femi:.55,cannabis:.45}
};
const MODEL_TAG_ANCHORS={
 "Ecomodernism":{nuclearenergy:.95,vega:.55},
 "Conservative environmentalism":{nuclearenergy:.45,vega:.7,femi:.35,cannabis:.25},
 "Deep green politics":{nuclearenergy:.05,vega:.95},
 "Technoliberalism":{nuclearenergy:.85},
 "Developmentalism":{nuclearenergy:.8,vega:.3}
};
const TAG_ANCHOR_WEIGHT=1.1;
function tagAnchorsFor(p){const f=p.vector.f;return {...(FAMILY_TAG_ANCHORS[p.family]||{}),...(Number.isFinite(f)?{nuclearweapons:Math.max(.05,Math.min(.95,.5+.45*f))}:{}),...(MODEL_TAG_ANCHORS[p.name]||{})}}


// V24: balanced additions for private capital, public ownership, resources and frontiers. They sit ahead of the original statements for their pole.
const V24_TEXT={
 p:[[1,"Private companies should be free to develop and profit from new frontiers such as asteroid mining, deep-sea mining or commercial space travel.","Think of whether private capital rather than the state should lead the exploitation of new resources."],
    [0,"Natural resources such as oil, minerals and water should belong to the public rather than being exploited mainly for private profit.","Consider ownership and who receives the profits, not only regulation."]]
};
V24_TEXT.p.push(
 [0,"The state should own companies in strategic sectors such as energy, transport and telecommunications.","Consider ownership, not only regulation of privately owned companies."],
 [1,"State-owned companies should be sold to private investors unless they do a task that private firms clearly cannot.","Think of privatisation as the default for firms that compete in ordinary markets."]);
V24_TEXT.m=[
 [0,"Health care, education and pensions should be provided mainly by the state and paid for from taxes.","Consider who should run and fund these services."],
 [1,"Health care, education and pensions should be provided mainly by private providers, with the state limited to a basic safety net.","Consider who should run and fund these services."],
 [0,"A tax on very large fortunes is justified to limit extreme inequality.","Think of an annual or one-off tax on the wealth of the richest households."],
 [1,"Taxes on wealth and inheritance should be abolished or kept very low, because they punish saving and investment.","Think of whether the state should tax what people have saved and passed on."]];
const V24_QUESTIONS=Object.entries(V24_TEXT).flatMap(([k,rows])=>rows.map(([pole,question,help])=>({v24:true,question,help,answer:0,valuesYes:[{axis:k+pole,value:3}],valuesNo:[{axis:k+(1-pole),value:3}]})));


// V26: statements graded by how radical they are. Agreeing with a widely shared statement says little, disagreeing with it says a lot;
// for a radical statement it is the other way round. Each pole uses the same sequence of grades, so agreeing with everything stays neutral.
// Grades: r radical (agree 3, disagree 1), m moderate (2, 2), c consensus (agree 1, disagree 3). Order: what quick, standard and full tests take first.
const GRADE_VALUES={r:[3,1],m:[2,2],c:[1,3]};
const CALIBRATED_TEXT={
 p:{0:[["m","The state should own companies in strategic sectors such as energy, transport and telecommunications.","Consider ownership, not only regulation of privately owned companies."],
       ["r","Private ownership of factories, land and large companies should be abolished in favour of common or state ownership.","Personal belongings such as a home or a car would remain private."],
       ["m","Workers or communities should jointly own a large share of major businesses.","Think of cooperatives or employee ownership rather than state ownership."],
       ["c","Natural resources such as oil, minerals and water should belong to the public rather than being exploited mainly for private profit.","Consider ownership and who receives the profits, not only regulation."]],
    1:[["m","State-owned companies should be sold to private investors unless they do a task that private firms clearly cannot.","Think of privatisation as the default for firms that compete in ordinary markets."],
       ["r","Almost everything the state owns today, including railways, utilities, hospitals and public broadcasters, should be sold to private owners.","Consider a state that keeps only the functions no private owner could perform."],
       ["m","Private companies should be free to develop and profit from new frontiers such as asteroid mining, deep-sea mining or commercial space travel.","Think of whether private capital rather than the state should lead the exploitation of new resources."],
       ["c","Most businesses should be privately owned.","Think of ordinary shops, factories and service firms."]]},
 m:{0:[["m","Health care, education and pensions should be provided mainly by the state and paid for from taxes.","Consider who should run and fund these services."],
       ["r","The main decisions about what is produced and at what prices should be planned by the state or by workers' councils rather than left to markets.","Think of economic planning replacing markets in most sectors, not only in emergencies."],
       ["c","A legal minimum wage should ensure a reasonable standard of living for full-time workers.","Think of a wage floor set by law."],
       ["m","Rents should be capped by law in areas with a housing shortage.","Think of a legal limit on how much landlords may charge or raise rents."]],
    1:[["m","Health care, education and pensions should be provided mainly by private providers, with the state limited to a basic safety net.","Consider who should run and fund these services."],
       ["r","Most of what governments now spend on welfare, health care, schools and pensions should be cut, leaving these to private choice and charity.","Think of a state that no longer provides social services or redistributes income."],
       ["c","In competitive markets, prices should usually be set by buyers and sellers rather than the government.","Think of ordinary goods and services, not emergencies."],
       ["m","Most rules on hiring, firing and working conditions should be removed so that firms can compete freely.","Basic safety rules would remain."]]},
 e:{0:[["m","Slower economic growth is an acceptable price for reducing serious environmental damage.","Think of real trade-offs, such as fewer new industrial projects."],
       ["r","Rich countries should deliberately stop economic growth, and even shrink their economies, to stay within ecological limits.","This is the idea of degrowth: lower production and consumption by design."],
       ["c","Polluting industries should pay the full cost of cleaning up their environmental damage.","Think of the polluter pays principle."]],
    1:[["m","Raising living standards and economic output should usually take priority when they conflict with ambitious environmental targets.","Think of real trade-offs, such as delaying a climate target to protect jobs."],
       ["r","Most environmental regulations should be scrapped, because economic growth matters more than environmental protection.","Think of removing rather than adjusting rules."],
       ["c","Governments should permit continued use of fossil fuels where rapid replacement would seriously harm the economy.","Think of a gradual rather than an abrupt transition."]]},
 l:{0:[["m","Authorities should be able to monitor private communications without prior independent approval when they suspect a security threat.","Think of intelligence and police surveillance without a judge's prior consent."],
       ["r","The state should be able to censor media and ban political groups it considers a threat to national stability.","This concerns peaceful groups and media, not those planning violence."]],
    1:[["m","Government surveillance should require strict legal rules and independent approval.","Think of a judge or independent body approving surveillance in advance."],
       ["r","The state should have no power to restrict peaceful speech, assembly or private communication, even during a security crisis.","Violence and direct threats would remain illegal."]]},
 u:{0:[["m","Regional organisations should cooperate through treaties rather than have their own binding lawmaking powers.","Think of organisations such as the European Union, ASEAN in Southeast Asia or the African Union."],
       ["r","My country should leave any regional union that makes decisions binding on its members.","Think of the United Kingdom leaving the European Union. Ordinary treaties and trade agreements would remain possible."],
       ["c","Independent countries in a region should remain politically separate rather than merge into a single regional state.","Think of a full merger with one government, not cooperation."]],
    1:[["m","A regional political union should be able to make binding decisions in its agreed areas without every member government approving each decision.","Think of majority voting among member countries, as the European Union uses for many of its laws."],
       ["r","I would support a regional federation in which independent countries share a common constitutional government.","Think of a federal state for the region with its own elected government."],
       ["c","Countries in a region should coordinate closely on trade, infrastructure and security.","Coordination does not require a shared government."]]},
 a:{0:[["m","Worldwide organisations should depend on voluntary agreements among countries rather than make binding laws of their own.","Think of the United Nations and similar bodies."],
       ["r","My country should withdraw from worldwide organisations and courts whose decisions can bind it.","Ordinary treaties with other countries would remain possible."],
       ["c","Even if worldwide cooperation is valuable, countries should not form a world federation with a common government.","Think of one government for the whole world, not cooperation."]],
    1:[["m","Worldwide institutions should be able to make binding decisions in agreed global policy areas without every national government approving each decision.","Think of climate, pandemics or trade rules."],
       ["r","I would support a world federation in which countries share a common constitutional government with defined powers.","Think of an elected world government above national governments."],
       ["c","An agreed international court's rulings should bind the countries that joined it, even when their governments disagree.","Think of courts that countries chose to join."]]}
};
const CALIBRATED_KEYS=new Set(Object.keys(CALIBRATED_TEXT));
const V26_QUESTIONS=Object.entries(CALIBRATED_TEXT).flatMap(([k,poles])=>Object.entries(poles).flatMap(([pole,rows])=>rows.map(([grade,question,help],order)=>{const [yes,no]=GRADE_VALUES[grade],P=Number(pole);return {v26:true,grade,order,question,help,answer:0,valuesYes:[{axis:k+P,value:yes}],valuesNo:[{axis:k+(1-P),value:no}]}})));

// Federal liberal variants share the liberal economic profile, so the regional, worldwide or multilevel choice decides between them.
// The federal liberal shades differ from Regional federal liberalism only in how far they integrate regionally and worldwide,
// so that the integration answers, not unrelated cultural assumptions, decide between them.
{const base=CATALOG.find(p=>p.kind==="ideology"&&p.name==="Regional federal liberalism");
 for(const [n,u,a,q,nn] of [["Global federal liberalism",-1,1,-.2,-.6],["Regional-first federal liberalism",1,-1,1,1],["Multilevel federal liberalism",1,1,1,1]]){const x=CATALOG.find(p=>p.kind==="ideology"&&p.name===n);if(x&&base)x.vector={...base.vector,u,a,q,n:nn}}}
// Every democratic model that supports regional or worldwide integration expects unions to form by consent, so the question on how unions form
// weighs equally on all of them rather than only on the explicitly federal variants.
for(const p of CATALOG.filter(p=>p.kind==="ideology"&&(p.vector.d??0)>=.5&&((p.vector.u??0)>.1||(p.vector.a??0)>.1))){const f=FORM_TRAIT_ANCHORS[p.name]??={};if(!("unionforce" in f))f.unionforce=0}

// Green politics is a left family: market environmentalism and conservative environmentalism sit with liberalism and conservatism.
for(const [n,fam] of [["Ecomodernism","Liberalism"],["Conservative environmentalism","Conservatism"]]){const x=CATALOG.find(p=>p.kind==="ideology"&&p.name===n);if(x)x.family=fam}
// Axes that define a family count more when comparing with its ideologies: for greens, ecology together with left economics and anti-militarism.
// Liberals and social democrats often share civil and institutional values and differ mainly on the economy,
// so for social democratic and socialist models redistribution and regulation count more. Otherwise a voter close to left parties is named a liberal.
const DEFINING_AXES={"Green politics":{e:2,p:1.75,m:1.75,f:1.75,v:1.75,q:1.5},"Social democracy & socialism":{x:2,m:2}};

// V28: redistribution as its own value, measured with graded statements.
const V28_AXES=[["x","Redistribution","Market outcomes","Whether taxes and transfers should narrow differences in income and wealth, or whether incomes should mostly stay as the market sets them, with low taxes. Equal opportunity is measured separately as a tag."]];
AXIS_GROUPS.find(g=>g[1].includes("m"))?.[1].splice(2,0,"x");
CALIBRATED_TEXT.x={
 0:[["m","Higher incomes should be taxed at clearly higher rates than lower incomes.","Think of progressive income tax brackets."],
    ["r","Income and wealth should be redistributed until the differences between rich and poor are small.","Think of a deliberate policy of narrowing outcomes, not only helping the poorest."],
    ["c","The state should guarantee a minimum income to people who cannot support themselves.","Think of a basic safety net for people unable to work."],
    ["m","Large inheritances and very large fortunes should be taxed heavily.","Think of inheritance tax and a tax on the wealth of the richest households."]],
 1:[["m","Everyone should pay the same income tax rate, whatever they earn.","Think of a flat tax with a tax-free allowance."],
    ["r","Taxes should not be used to reduce differences in income and wealth at all.","Taxes would only pay for public functions, not for narrowing the gap between rich and poor."],
    ["c","People who work harder or take more risks should be able to earn much more than others.","Think of differences in pay and profit."],
    ["m","Inheritance and wealth taxes should be abolished, because people should be free to keep and pass on what they have earned.","Think of what families can pass on to their children."]]};
CALIBRATED_KEYS.add("x");
V26_QUESTIONS.push(...Object.entries(CALIBRATED_TEXT.x).flatMap(([pole,rows])=>rows.map(([grade,question,help],order)=>{const [yes,no]=GRADE_VALUES[grade],P=Number(pole);return {v26:true,grade,order,question,help,answer:0,valuesYes:[{axis:"x"+P,value:yes}],valuesNo:[{axis:"x"+(1-P),value:no}]}})));
// Reference models: redistribution follows their regulation stance unless set explicitly.
for(const p of CATALOG)if(p.vector&&Number.isFinite(p.vector.m)&&!Number.isFinite(p.vector.x))p.vector.x=p.vector.m;
for(const [n,x] of [["Minarchism",1],["Anarcho-capitalism",1],["Libertarianism",1],["Third Way",.2],["Social market liberalism",.1],["Ordoliberalism",.4]]){const p=CATALOG.find(q=>q.kind==="ideology"&&q.name===n);if(p)p.vector.x=x}
// Moderate greens belong to the green family as well.
for(const n of ["Green social democracy","Green liberalism"]){const p=CATALOG.find(q=>q.kind==="ideology"&&q.name===n);if(p)p.family="Green politics"}

// Equal opportunity is not the opposite of redistribution: it is a separate tag under that value.
ALL_TRAITS.eqopp=["Equal opportunity","Whether the state should actively equalise starting chances, for example through free education and support for disadvantaged children, independently of redistributing outcomes."];
V26_QUESTIONS.push(...[[true,"The state should make sure that children from poor families have the same chances in education and work as children from rich families, even if that costs a lot.","Think of free high-quality schooling, early childhood support and scholarships."],
 [false,"Where people end up in life is mainly their own and their family's responsibility; the state should not try to equalise starting chances.","Think of whether public policy should compensate for disadvantages of birth."]].map(([positive,question,help])=>({v17:true,trait:"eqopp",positive,question,help,answer:0,valuesYes:positive?[{axis:"eqopp",value:3}]:[],valuesNo:positive?[]:[{axis:"eqopp",value:3}]})));
// Economic strategy also reads redistribution (negative: redistribution, positive: market outcomes).
{const g=ADDITIONAL_DOCTRINES.find(g=>g[0]==="Economic policy");if(g&&!g[1].includes("x")){g[1].push("x");
 const X={"Competitive social market":-.3,"Market-first liberalisation":.9,"Developmental industrial policy":.1,"Social welfare mixed economy":-.9,"Public and cooperative economy":-.95,"Green market transition":-.2,"Protection-oriented national economy":-.1};
 for(const m of g[2])m[2].push(X[m[0]]??0);
 if(Array.isArray(g[3])&&!g[3].includes("x"))g[3].push("x")}}

const PERSONS_BEFORE_V29=new Set(CATALOG.filter(p=>p.kind==="person").map(p=>p.name));
// V29: more personalities, countries and books. Each reference starts from the closest modelled ideology and is adjusted
// on the values where the person or country clearly differs. Books are recommended through their author's profile.
{const KEYS=[...ORIGINAL_KEYS,"x","u","a"];
 const addRef=(kind,name,base,patch,extra)=>{const b=CATALOG.find(x=>x.kind==="ideology"&&x.name===base);if(!b||CATALOG.some(x=>x.kind===kind&&x.name===name))return;const v={...b.vector,...patch};CATALOG.push({kind,name,vector:Object.fromEntries(KEYS.filter(k=>Number.isFinite(v[k])).map(k=>[k,v[k]])),...extra})};
 const P=(name,base,patch,role,year)=>addRef("person",name,base,patch,{role,year});
 // Political thought
 P("John Locke","Classical liberalism",{r:.3,s:.3},"Political philosophy",1632);
 P("Thomas Hobbes","Absolute monarchism",{r:.2,t:1},"Political philosophy",1588);
 P("Jean-Jacques Rousseau","Civic republicanism",{p:-.3,m:-.4,s:-.2},"Political philosophy",1712);
 P("Immanuel Kant","Liberal internationalism",{f:-.2,v:-.4},"Political philosophy",1724);
 P("Karl Marx","Marxism–Leninism",{d:.2,l:.2,b:-1,t:-1},"Political economy",1818);
 P("Friedrich Engels","Marxism–Leninism",{d:.2,b:-1,t:-1},"Political economy",1820);
 P("Rosa Luxemburg","Democratic socialism",{p:-1,m:-.9,t:-.8,b:-1,d:.8},"Socialist theory",1871);
 P("Antonio Gramsci","Marxism–Leninism",{c:-1,t:-.6,d:.3},"Socialist theory",1891);
 P("Eduard Bernstein","Social democracy",{t:1},"Socialist theory",1850);
 P("Peter Kropotkin","Anarcho-communism",{},"Anarchist theory",1842);
 P("Mikhail Bakunin","Social anarchism",{t:-1,r:1},"Anarchist theory",1814);
 P("Pierre-Joseph Proudhon","Mutualism",{},"Anarchist theory",1809);
 P("Murray Rothbard","Anarcho-capitalism",{},"Economics",1926);
 P("Robert Nozick","Minarchism",{},"Political philosophy",1938);
 P("Ayn Rand","Minarchism",{r:1,s:-.2,c:.4},"Philosophy and fiction",1905);
 P("John Rawls","Egalitarian liberalism",{},"Political philosophy",1921);
 P("Isaiah Berlin","Classical liberalism",{m:0,x:-.2,l:1},"Political philosophy",1909);
 P("Michael Oakeshott","Traditional conservatism",{t:1,d:.8,l:.5},"Political philosophy",1901);
 P("Roger Scruton","Traditional conservatism",{d:.9,l:.4,e:-.3},"Political philosophy",1944);
 P("Carl Schmitt","National conservatism",{d:-.8,l:-.9,g:.9},"Legal and political theory",1888);
 P("Thomas Piketty","Democratic socialism",{x:-1,t:.6},"Economics",1971);
 P("Murray Bookchin","Libertarian socialism",{e:-1},"Social ecology",1921);
 P("Arne Næss","Deep green politics",{},"Environmental philosophy",1912);
 P("Peter Singer","Progressive liberalism",{e:-.6,r:1},"Ethics",1946);
 P("Naomi Klein","Eco-socialism",{t:.2},"Journalism and activism",1970);
 P("Frantz Fanon","Left nationalism",{t:-1,p:-.6,r:.6},"Anti-colonial theory",1925);
 // International relations
 P("Hans Morgenthau","Political realism",{},"International relations",1904);
 P("Henry Kissinger","Political realism",{w:.6,p:.6,m:.3},"Diplomacy",1923);
 P("Zbigniew Brzezinski","Collective-security realism",{d:.9,w:.7},"Diplomacy",1928);
 P("Joseph Nye","Liberal internationalism",{},"International relations",1937);
 P("Samuel P. Huntington","Political realism",{c:.6,s:.3,b:.4},"Political science",1927);
 P("Robert Kagan","Neoconservatism",{},"International relations",1958);
 // Statesmen and reformers
 P("Altiero Spinelli","Regional federal liberalism",{p:.2,m:-.3,x:-.3},"European federalism",1907);
 P("Jean Monnet","Regional federal liberalism",{t:1},"European integration",1888);
 P("Robert Schuman","Christian democracy",{b:-.8},"European integration",1886);
 P("Konrad Adenauer","Christian democracy",{f:.8},"Political leadership",1876);
 P("Willy Brandt","Social democracy",{v:-.4,b:-.7},"Political leadership",1913);
 P("Clement Attlee","Social democracy",{p:-.5,m:-.7},"Political leadership",1883);
 P("Tony Blair","Third Way",{v:.7,f:.8},"Political leadership",1953);
 P("Franklin D. Roosevelt","Welfare liberalism",{f:.8,v:.5},"Political leadership",1882);
 P("Ronald Reagan","Neoconservatism",{m:.9,x:.8},"Political leadership",1911);
 P("Gro Harlem Brundtland","Green social democracy",{},"Political leadership",1939);
 P("Václav Klaus","Sovereigntist liberalism",{m:1,x:.9,e:.9,b:.4},"Political leadership",1941);
 P("Emmanuel Macron","Regional federal liberalism",{m:.2,f:.8},"Political leadership",1977);
 P("Mahatma Gandhi","Pacifism",{r:-.4,e:-.6,w:-.6},"Independence movement",1869);
 P("Jawaharlal Nehru","Democratic socialism",{v:-.3,w:-.6,r:1},"Political leadership",1889);
 P("Sun Yat-sen","Civic nationalism",{p:-.2,m:-.5,t:-.4},"Political leadership",1866);
 P("Mustafa Kemal Atatürk","Secular national conservatism",{r:1,s:-.4,d:-.4,t:-.4},"Political leadership",1881);
 P("Simón Bolívar","Civic republicanism",{t:-.8,u:1,f:.8},"Independence movement",1783);
 P("Julius Nyerere","Democratic socialism",{d:-.2,p:-.8,b:-.2},"Political leadership",1922);
 P("Kwame Nkrumah","Left nationalism",{d:-.4,u:1},"Political leadership",1909);
 P("Gamal Abdel Nasser","Left nationalism",{d:-.8,l:-.7,f:.9},"Political leadership",1918);
 P("Fidel Castro","Marxism–Leninism",{b:.3},"Political leadership",1926);
 P("Che Guevara","Marxism–Leninism",{t:-1,b:-1},"Revolutionary",1928);
 P("Ho Chi Minh","Marxism–Leninism",{b:.5},"Political leadership",1890);
 P("Deng Xiaoping","Authoritarian developmentalism",{p:.2,m:-.3},"Political leadership",1904);
 P("Park Chung-hee","Authoritarian developmentalism",{f:1,b:.6},"Political leadership",1917);
 P("Juan Perón","Social nationalism",{d:.1},"Political leadership",1895);
 // Countries
 const C=(name,base,patch,icon,mona=0)=>addRef("country",name,base,patch,{icon,mona});
 C("Belgium","Regional federal liberalism",{p:.6,m:-.4,x:-.6},"🇧🇪",1);
 C("Luxembourg","Regional federal liberalism",{p:.9,m:.1,x:-.2},"🇱🇺",1);
 C("Iceland","Nordic-style social democracy",{u:-.3,f:-.4},"🇮🇸");
 C("Greece","Social conservatism with markets",{u:.5,f:.8,r:-.3},"🇬🇷");
 C("Slovakia","National conservatism",{d:.6,l:.3,u:.3},"🇸🇰");
 C("Slovenia","Liberal social democracy",{u:.6},"🇸🇮");
 C("Croatia","Christian democracy",{u:.5,b:.4},"🇭🇷");
 C("Romania","Liberal conservatism",{u:.6,f:.8,r:-.4},"🇷🇴");
 C("Bulgaria","Liberal conservatism",{u:.5,d:.6,l:.3},"🇧🇬");
 C("Serbia","National conservatism",{d:.3,l:0,u:-.4},"🇷🇸");
 C("Georgia","National conservatism",{d:.4,l:.1},"🇬🇪");
 C("Turkey","National conservatism",{d:.1,l:-.4,r:-.3,f:.9},"🇹🇷");
 C("Belarus","Authoritarian developmentalism",{p:-.3,m:-.6},"🇧🇾");
 C("Kazakhstan","Authoritarian developmentalism",{},"🇰🇿");
 C("Mexico","Left nationalism",{d:.6,l:.3,p:.2},"🇲🇽");
 C("Argentina","Classical liberalism",{d:.8,b:.3},"🇦🇷");
 C("Uruguay","Social democracy",{r:1},"🇺🇾");
 C("Costa Rica","Green social democracy",{f:-.9},"🇨🇷");
 C("Venezuela","Left nationalism",{d:-.6,l:-.7,p:-.6,m:-.8},"🇻🇪");
 C("Cuba","Marxism–Leninism",{},"🇨🇺");
 C("North Korea","Stalinism",{b:1,f:1},"🇰🇵");
 C("Indonesia","Democratic developmentalism",{r:-.4,s:.6},"🇮🇩");
 C("Philippines","Social conservatism with markets",{r:-.6,d:.5,l:.1},"🇵🇭");
 C("Thailand","Executive constitutional monarchism",{p:.6,m:0},"🇹🇭",1);
 C("Malaysia","Democratic developmentalism",{r:-.5,s:.6},"🇲🇾",1);
 C("Bangladesh","Democratic developmentalism",{r:-.3,d:.3},"🇧🇩");
 C("Pakistan","Military authoritarianism",{d:.2,r:-.8,s:.9},"🇵🇰");
 C("United Arab Emirates","Executive constitutional monarchism",{d:-.6,l:-.6,p:.8,m:.4,w:1,r:-.4},"🇦🇪",1);
 C("Jordan","Executive constitutional monarchism",{r:-.5},"🇯🇴",1);
 C("Egypt","Military authoritarianism",{r:-.3},"🇪🇬");
 C("Nigeria","Social conservatism with markets",{d:.4,r:-.6},"🇳🇬");
 C("Kenya","Democratic developmentalism",{r:-.4},"🇰🇪");
 C("Botswana","Civic liberalism",{s:.5},"🇧🇼");
 C("Rwanda","Authoritarian developmentalism",{},"🇷🇼");
 C("Ethiopia","Authoritarian developmentalism",{u:.4},"🇪🇹");
 C("Mongolia","Liberal conservatism",{d:.8},"🇲🇳");
 // Books by these authors
 BOOKS.push(...[["John Locke","Two Treatises of Government",1689],["Thomas Hobbes","Leviathan",1651],["Jean-Jacques Rousseau","The Social Contract",1762],["Immanuel Kant","Perpetual Peace",1795],
  ["Karl Marx","Capital",1867],["Karl Marx","The Communist Manifesto",1848],["Rosa Luxemburg","Reform or Revolution",1900],["Antonio Gramsci","Prison Notebooks",1948],["Eduard Bernstein","Evolutionary Socialism",1899],
  ["Peter Kropotkin","The Conquest of Bread",1892],["Peter Kropotkin","Mutual Aid",1902],["Mikhail Bakunin","Statism and Anarchy",1873],["Pierre-Joseph Proudhon","What Is Property?",1840],
  ["Murray Rothbard","For a New Liberty",1973],["Robert Nozick","Anarchy, State, and Utopia",1974],["Ayn Rand","Atlas Shrugged",1957],["John Rawls","A Theory of Justice",1971],["Isaiah Berlin","Two Concepts of Liberty",1958],
  ["Michael Oakeshott","Rationalism in Politics",1962],["Roger Scruton","How to Be a Conservative",2014],["Carl Schmitt","The Concept of the Political",1932],["Thomas Piketty","Capital in the Twenty-First Century",2013],
  ["Murray Bookchin","The Ecology of Freedom",1982],["Arne Næss","Ecology, Community and Lifestyle",1989],["Peter Singer","Animal Liberation",1975],["Naomi Klein","This Changes Everything",2014],["Frantz Fanon","The Wretched of the Earth",1961],
  ["Hans Morgenthau","Politics Among Nations",1948],["Henry Kissinger","Diplomacy",1994],["Zbigniew Brzezinski","The Grand Chessboard",1997],["Joseph Nye","Soft Power",2004],["Samuel P. Huntington","The Clash of Civilizations",1996],["Robert Kagan","Of Paradise and Power",2003],
  ["Altiero Spinelli","The Ventotene Manifesto",1941],["Jean Monnet","Memoirs",1976],["Willy Brandt","People and Politics",1976],["Mahatma Gandhi","Hind Swaraj",1909],["Jawaharlal Nehru","The Discovery of India",1946],
  ["Sun Yat-sen","Three Principles of the People",1924],["Julius Nyerere","Ujamaa: Essays on Socialism",1968],["Kwame Nkrumah","Africa Must Unite",1963],["Che Guevara","Guerrilla Warfare",1961],["Gro Harlem Brundtland","Our Common Future",1987],["Václav Klaus","Blue Planet in Green Shackles",2007]]);
}

// V30: second expansion of the reference catalogue: fiction, historical states, regions, historical and current parties,
// and historical and current personalities. As before, each entry starts from the closest modelled ideology and differs where the reference clearly does.
{const KEYS=[...ORIGINAL_KEYS,"x","u","a"];
 const add=(kind,name,base,patch,extra)=>{const b=CATALOG.find(x=>x.kind==="ideology"&&x.name===base);if(!b){console.warn("missing base",base);return}if(CATALOG.some(x=>x.kind===kind&&x.name===name))return;const v={...b.vector,...patch};CATALOG.push({kind,name,vector:Object.fromEntries(KEYS.filter(k=>Number.isFinite(v[k])).map(k=>[k,v[k]])),...extra})};
 // Fiction
 const F=(name,work,base,patch,description)=>add("fiction",name,base,patch,{work,description});
 F("Big Brother","Nineteen Eighty-Four (George Orwell)","Stalinism",{l:-1,d:-1},"Total surveillance, one-party rule and the rewriting of truth.");
 F("Winston Smith","Nineteen Eighty-Four (George Orwell)","Civil libertarian liberalism",{},"Private conscience, truth and freedom of thought against a total state.");
 F("Napoleon","Animal Farm (George Orwell)","Stalinism",{},"A revolution that ends in the rule of a new privileged leadership.");
 F("Snowball","Animal Farm (George Orwell)","Trotskyism",{},"Revolutionary idealism, planning and spreading the revolution.");
 F("Mustapha Mond","Brave New World (Aldous Huxley)","Technocracy",{d:-1,l:-.8,c:-.6},"Stability and contentment engineered by experts at the cost of freedom and truth.");
 F("John Galt","Atlas Shrugged (Ayn Rand)","Anarcho-capitalism",{r:1},"Rational self-interest, free enterprise and refusal to serve collectivist demands.");
 F("Shevek","The Dispossessed (Ursula K. Le Guin)","Anarcho-communism",{},"A society without property or government, and the freedom to question even it.");
 F("Hari Seldon","Foundation (Isaac Asimov)","Democratic technocracy",{k:1},"Long-term planning guided by science to shorten an age of collapse.");
 F("Lord Vetinari","Discworld (Terry Pratchett)","Enlightened absolutism",{l:.3,w:.6},"A shrewd autocrat who keeps a quarrelsome city working by balancing its interests.");
 F("Sir Humphrey Appleby","Yes, Minister (BBC)","Traditional conservatism",{d:.6,t:1},"The permanent civil service defending continuity against political change.");
 F("Jed Bartlet","The West Wing (NBC)","Welfare liberalism",{f:.7},"Principled progressive government, public service and moral seriousness in office.");
 F("Frank Underwood","House of Cards (Netflix)","Political realism",{d:.1,l:-.4},"Power pursued for its own sake through manipulation and expediency.");
 F("Leslie Knope","Parks and Recreation (NBC)","Community liberalism",{},"Local government, public service and civic optimism.");
 F("Captain Nemo","Twenty Thousand Leagues Under the Seas (Jules Verne)","Libertarian socialism",{v:-.3,b:-1},"Rejection of empire and of the states that oppress, with science serving freedom.");
 F("Robin Hood","English folklore","Social anarchism",{x:-1},"Taking from unjust rulers to give to the poor.");
 F("Javert","Les Misérables (Victor Hugo)","Traditional conservatism",{j:1,l:-.5},"The law and its punishment applied without mercy.");
 F("Fred Waterford","The Handmaid's Tale (Margaret Atwood)","Clerical authoritarianism",{},"A theocracy that strips women of their rights in the name of order and faith.");
 F("June Osborne","The Handmaid's Tale (Margaret Atwood)","Progressive liberalism",{f:.4},"Resistance to theocratic tyranny and the recovery of individual freedom.");
 F("Emperor Palpatine","Star Wars (films)","Global fascist imperialism",{},"Emergency powers turned into a galactic empire ruled by fear.");
 F("Daenerys Targaryen","A Song of Ice and Fire / Game of Thrones","Enlightened absolutism",{t:-.8,u:1,f:1},"Liberation from slavery pursued through conquest and personal rule.");
 F("Tyrion Lannister","A Song of Ice and Fire / Game of Thrones","Political realism",{l:.4,j:-.3},"Pragmatic statecraft, wit and the management of power.");
 F("Ned Stark","A Song of Ice and Fire / Game of Thrones","Traditional conservatism",{d:.2,j:.6},"Honour, duty and loyalty to legitimate order.");
 F("Ozymandias","Watchmen (Alan Moore)","Technocracy",{d:-.6,v:1},"Mass sacrifice justified by a calculated peace.");
 F("Rorschach","Watchmen (Alan Moore)","Traditional conservatism",{j:1,d:.2,l:.4},"Absolute moral judgement with no compromise.");
 // Historical states
 const H=(name,base,patch,year,mona=0)=>add("regime",name,base,patch,{year,mona});
 H("Byzantine Empire","Imperial theocratic monarchism",{},330,1);
 H("Holy Roman Empire","Federalism",{d:-.5,r:-.8,s:.9,g:-.8},962,1);
 H("Polish–Lithuanian Commonwealth","Federalism",{d:.2,r:-.6,s:.8,g:-.9},1569,1);
 H("Ottoman Empire","Imperial theocratic monarchism",{i:.4},1299,1);
 H("Tokugawa Japan","Absolute monarchism",{w:-1,f:.5,v:-.3},1603,1);
 H("Qing China","Absolute monarchism",{w:-.8,b:.6},1644,1);
 H("Revolutionary France (Jacobin)","Civic republicanism",{t:-1,d:.1,l:-.7,j:1,r:1},1793);
 H("First French Empire","Enlightened absolutism",{f:1,v:1,r:.6,u:1},1804,1);
 H("Victorian Britain","Classical liberalism",{d:.3,s:.9,v:.7,f:.8},1837,1);
 H("Swiss Confederation (1848)","Federalism",{d:1,l:.8,f:.6,v:-.8},1848);
 H("German Empire under Bismarck","National conservatism",{m:-.4,x:-.2,d:-.2},1871,1);
 H("Austria-Hungary","Federalism",{d:-.2,r:-.6,s:.8},1867,1);
 H("Fascist Italy","Fascism",{},1922,1);
 H("Nazi Germany","National Socialism (Nazism)",{},1933);
 H("Kemalist Turkey","Secular national conservatism",{r:1,d:-.5,s:-.4,t:-.4},1923);
 H("Swedish folkhemmet","Nordic-style social democracy",{v:-.6},1932,1);
 H("Francoist Spain","Military authoritarianism",{r:-1,s:1},1939);
 H("Maoist China","Maoism",{},1949);
 H("Yugoslavia under Tito","Market socialism",{d:-.7,l:-.5,v:-.4},1945);
 H("Chile under Allende","Democratic socialism",{t:-.4},1970);
 H("Chile under Pinochet","Military authoritarianism",{p:1,m:1,x:1},1973);
 H("Singapore under Lee Kuan Yew","Authoritarian developmentalism",{d:.3,w:1,p:.6},1965);
 H("Czechoslovak Socialist Republic","Marxism–Leninism",{},1960);
 // Regions
 const G=(name,parent,icon,base,patch)=>add("region",name,base,patch,{parent,icon});
 G("Moravia","Czechia","🇨🇿","Christian democracy",{r:-.3});
 G("Silesia (Czech)","Czechia","🇨🇿","Social democracy",{e:.6});
 G("Prague","Czechia","🇨🇿","Progressive liberalism",{u:.7});
 G("Basque Country","Spain","🇪🇸","Social democracy",{u:.4,b:.6,g:-1});
 G("Wales","United Kingdom","🇬🇧","Social democracy",{g:-.6});
 G("Northern Ireland","United Kingdom","🇬🇧","Social conservatism with markets",{r:-.6});
 G("Wallonia","Belgium","🇧🇪","Social democracy",{p:-.2});
 G("South Tyrol","Italy","🇮🇹","Christian democracy",{g:-1,b:.3});
 G("Corsica","France","🇫🇷","Left nationalism",{g:-1,d:.8,l:.4});
 G("Hong Kong","China","🇭🇰","Classical liberalism",{d:-.2,l:-.2,w:1});
 G("Okinawa","Japan","🇯🇵","Pacifism",{g:-.6});
 G("Hokkaido","Japan","🇯🇵","Liberal conservatism",{e:-.2});
 G("Ontario","Canada","🇨🇦","Civic liberalism",{});
 G("Alberta","Canada","🇨🇦","Liberal conservatism",{e:1,g:-.6});
 G("New York","United States","🇺🇸","Progressive liberalism",{});
 G("Florida","United States","🇺🇸","Liberal conservatism",{m:.8,x:.7});
 G("Kerala","India","🇮🇳","Democratic socialism",{r:.4});
 G("Gujarat","India","🇮🇳","National conservatism",{p:.6,m:.2});
 // Historical parties
 const HP=(name,icon,base,patch)=>add("historicparty",name,base,patch,{icon});
 HP("Republican Party of Farmers and Peasants (Czechoslovakia)","🇨🇿","Christian democracy",{r:.3,w:-.5});
 HP("Czechoslovak Social Democratic Workers' Party","🇨🇿","Social democracy",{});
 HP("Czechoslovak National Social Party","🇨🇿","Patriotic democratic socialism",{});
 HP("Communist Party of Czechoslovakia","🇨🇿","Marxism–Leninism",{});
 HP("Civic Forum (Czechoslovakia)","🇨🇿","Civic liberalism",{t:-.2});
 HP("Bolsheviks","🇷🇺","Marxism–Leninism",{t:-1});
 HP("Mensheviks","🇷🇺","Social democracy",{t:-.2,p:-.6});
 HP("Christian Democracy (Italy)","🇮🇹","Christian democracy",{});
 HP("Italian Communist Party","🇮🇹","Democratic socialism",{p:-.8,t:-.3});
 HP("Centre Party (Weimar Germany)","🇩🇪","Christian democracy",{r:-.6});
 HP("Liberal Party (United Kingdom, Gladstone era)","🇬🇧","Classical liberalism",{});
 HP("Progressive Party (United States, 1912)","🇺🇸","Welfare liberalism",{f:.6});
 HP("People's Party (United States, 1890s)","🇺🇸","Left nationalism",{d:.9,w:-.6});
 HP("Indian National Congress (independence era)","🇮🇳","Civic nationalism",{p:-.3,m:-.5,r:1});
 HP("Solidarity (Poland, 1980s)","🇵🇱","Christian democracy",{t:-.3,p:-.2,r:-.6});
 // Current parties
 const CP=(name,icon,base,patch)=>add("party",name,base,patch,{icon});
 CP("KDU-ČSL (Czechia)","🇨🇿","Christian democracy",{u:.6});
 CP("SPD (Czechia)","🇨🇿","National conservatism",{u:-.9,w:-.2});
 CP("SOCDEM (Czechia)","🇨🇿","Social democracy",{});
 CP("Motorists for Themselves (Czechia)","🇨🇿","Sovereigntist liberalism",{e:1});
 CP("Smer (Slovakia)","🇸🇰","Left nationalism",{d:.5,l:0,v:-.6});
 CP("Progressive Slovakia","🇸🇰","Progressive liberalism",{u:.8});
 CP("Fidesz (Hungary)","🇭🇺","National conservatism",{d:.3,l:-.2,u:-.6});
 CP("Tisza (Hungary)","🇭🇺","Liberal conservatism",{u:.5});
 CP("AfD (Germany)","🇩🇪","National conservatism",{u:-1,e:1});
 CP("Die Linke (Germany)","🇩🇪","Democratic socialism",{v:-.8});
 CP("BSW (Germany)","🇩🇪","Left nationalism",{v:-1,u:-.4});
 CP("Rassemblement National (France)","🇫🇷","National conservatism",{m:-.3,x:-.3});
 CP("La France Insoumise","🇫🇷","Democratic socialism",{v:-.6,u:-.4});
 CP("Socialist Party (France)","🇫🇷","Social democracy",{u:.6});
 CP("Brothers of Italy","🇮🇹","National conservatism",{f:.8});
 CP("Democratic Party (Italy)","🇮🇹","Liberal social democracy",{u:.7});
 CP("PSOE (Spain)","🇪🇸","Social democracy",{u:.6});
 CP("People's Party (Spain)","🇪🇸","Liberal conservatism",{u:.5});
 CP("Vox (Spain)","🇪🇸","National conservatism",{r:-.5});
 CP("PVV (Netherlands)","🇳🇱","National conservatism",{x:-.3,u:-.8});
 CP("D66 (Netherlands)","🇳🇱","Progressive liberalism",{u:.9});
 CP("GroenLinks–PvdA (Netherlands)","🇳🇱","Green social democracy",{});
 CP("FPÖ (Austria)","🇦🇹","National conservatism",{u:-.8});
 CP("ÖVP (Austria)","🇦🇹","Christian democracy",{});
 CP("Reform UK","🇬🇧","National conservatism",{m:.6,x:.6});
 CP("Scottish National Party","🇬🇧","Social democracy",{b:.2,u:.6});
 CP("Green Party of England and Wales","🇬🇧","Eco-socialism",{t:.6});
 CP("Bharatiya Janata Party (India)","🇮🇳","National conservatism",{r:-.7,p:.5});
 CP("Indian National Congress","🇮🇳","Social democracy",{r:.8});
 CP("Constitutional Democratic Party of Japan","🇯🇵","Social democracy",{v:-.5});
 CP("Democratic Party of Korea","🇰🇷","Liberal social democracy",{});
 CP("People Power Party (South Korea)","🇰🇷","Liberal conservatism",{f:.9});
 CP("Conservative Party of Canada","🇨🇦","Liberal conservatism",{e:.8});
 CP("Servant of the People (Ukraine)","🇺🇦","Atlanticist liberalism",{});
 CP("Workers' Party (Brazil)","🇧🇷","Democratic socialism",{t:.6});
 CP("La Libertad Avanza (Argentina)","🇦🇷","Anarcho-capitalism",{d:.6,s:.6});
 CP("Morena (Mexico)","🇲🇽","Left nationalism",{d:.6});
 // Historical and current personalities
 const P=(name,base,patch,role,year)=>add("person",name,base,patch,{role,year});
 P("George Washington","Civic republicanism",{f:.7},"Political leadership",1732);
 P("Thomas Jefferson","Classical liberalism",{g:-.8,e:-.2,r:1},"Political leadership",1743);
 P("Alexander Hamilton","Developmentalism",{d:.6,g:.8,w:-.2},"Political leadership",1755);
 P("Abraham Lincoln","Civic republicanism",{g:.6,f:.8},"Political leadership",1809);
 P("Napoleon Bonaparte","Enlightened absolutism",{f:1,v:1,r:.6},"Political and military leadership",1769);
 P("Otto von Bismarck","National conservatism",{m:-.4,x:-.2,d:-.2},"Political leadership",1815);
 P("Catherine the Great","Enlightened absolutism",{},"Monarch",1729);
 P("Peter the Great","Absolute monarchism",{k:1,f:1},"Monarch",1672);
 P("Itō Hirobumi","Developmentalism",{d:.2,mona:1},"Political leadership",1841);
 P("Edvard Beneš","Civic liberalism",{p:0,m:-.3},"Political leadership",1884);
 P("Milan Rastislav Štefánik","Civic republicanism",{f:.8,k:.8},"Political and military leadership",1880);
 P("Klement Gottwald","Stalinism",{},"Political leadership",1896);
 P("Alexander Dubček","Market socialism",{d:.6,l:.7},"Political leadership",1921);
 P("Józef Piłsudski","Military authoritarianism",{b:.6,f:1},"Political and military leadership",1867);
 P("Mikhail Gorbachev","Democratic socialism",{d:.6,v:-.6},"Political leadership",1931);
 P("Ludwig von Mises","Classical liberalism",{m:1,x:1},"Economics",1881);
 P("Jacques Delors","Social democracy",{u:1},"European integration",1925);
 P("Simone Veil","Regional federal liberalism",{s:-.6},"European integration",1927);
 P("Golda Meir","Social democracy",{f:1,v:.6,b:.6},"Political leadership",1898);
 P("Ursula von der Leyen","Christian democracy",{u:.9,f:.8},"European leadership",1958);
 P("Mario Draghi","Democratic technocracy",{u:.9,p:.6},"Economic policy and government",1947);
 P("Volodymyr Zelenskyy","Atlanticist liberalism",{f:1,v:.8},"Political leadership",1978);
 P("Pedro Sánchez","Social democracy",{u:.7},"Political leadership",1972);
 P("Keir Starmer","Social democracy",{f:.8},"Political leadership",1962);
 P("Friedrich Merz","Christian democracy",{m:.4,f:.9},"Political leadership",1955);
 P("Giorgia Meloni","National conservatism",{f:.8,v:.5},"Political leadership",1977);
 P("Viktor Orbán","National conservatism",{d:.2,l:-.3,u:-.6},"Political leadership",1963);
 P("Javier Milei","Anarcho-capitalism",{d:.6,s:.6},"Political leadership",1970);
 P("Luiz Inácio Lula da Silva","Democratic socialism",{t:.8},"Political leadership",1945);
 P("Narendra Modi","National conservatism",{r:-.7,p:.4},"Political leadership",1950);
 P("Xi Jinping","Centralised state socialism",{b:.6},"Political leadership",1953);
 P("Vladimir Putin","Secular national conservatism",{d:-.9,l:-.9,r:-.3,f:1},"Political leadership",1952);
 P("Bernie Sanders","Democratic socialism",{t:.8},"Political leadership",1941);
 P("Jacinda Ardern","Progressive liberalism",{x:-.6},"Political leadership",1980);
 P("Sanna Marin","Social democracy",{s:-.8,f:.8},"Political leadership",1985);
}

// Angela Merkel: reluctant on defence and military force, and economic interdependence over economic security
// (energy from Russia, trade with China), with free trade and limited sanctions.
{const p=CATALOG.find(x=>x.kind==="person"&&x.name==="Angela Merkel");if(p)Object.assign(p.vector,{f:-.3,v:-.6,aid:-.4,defend:-.4,depend:-.8,energy:-.8,criticaltech:-.5,defindustry:-.5,sanction:-.2,w:1,u:.8,q:.4});}

// Wikipedia article titles for party logos. Only freely licensed images are used; otherwise the country flag with the abbreviation stays.
const PARTY_WIKI={"Moderate Party (Sweden)":"Moderate Party","VVD (Netherlands)":"People's Party for Freedom and Democracy","JA21 (Netherlands)":"JA21","Japan Innovation Party":"Japan Innovation Party","Liberal Democratic Party (Japan)":"Liberal Democratic Party (Japan)","ODS (Czechia)":"Civic Democratic Party (Czech Republic)","TOP 09 (Czechia)":"TOP 09","STAN (Czechia)":"Mayors and Independents","Pirates (Czechia)":"Czech Pirate Party","ANO (Czechia)":"ANO 2011","CDU (Germany)":"Christian Democratic Union of Germany","FDP (Germany)":"Free Democratic Party (Germany)","SPD (Germany)":"Social Democratic Party of Germany","Greens (Germany)":"Alliance 90/The Greens","Renaissance (France)":"Renaissance (French political party)","Horizons (France)":"Horizons (political party)","Les Républicains (France)":"The Republicans (France)","Conservatives (UK)":"Conservative Party (UK)","Labour (UK)":"Labour Party (UK)","Liberal Democrats (UK)":"Liberal Democrats (UK)","Civic Coalition (Poland)":"Civic Coalition (Poland)","Law and Justice (Poland)":"Law and Justice","Norwegian Progress Party":"Progress Party (Norway)","Finnish National Coalition":"National Coalition Party","Estonian Reform Party":"Estonian Reform Party","US Democrats":"Democratic Party (United States)","US Republicans":"Republican Party (United States)","Canadian Liberals":"Liberal Party of Canada","Australian Liberals":"Liberal Party of Australia","Australian Labor":"Australian Labor Party","Democratic Progressive Party (Taiwan)":"Democratic Progressive Party","Kuomintang (Taiwan)":"Kuomintang","Swedish Social Democrats":"Swedish Social Democratic Party","Sweden Democrats":"Sweden Democrats","Swiss Free Democrats":"FDP.The Liberals","Social Democratic Party (Portugal)":"Social Democratic Party (Portugal)",
 "KDU-ČSL (Czechia)":"KDU-ČSL","SPD (Czechia)":"Freedom and Direct Democracy","SOCDEM (Czechia)":"Social Democracy (Czech Republic)","Motorists for Themselves (Czechia)":"Motorists for Themselves","Smer (Slovakia)":"Direction – Social Democracy","Progressive Slovakia":"Progressive Slovakia","Fidesz (Hungary)":"Fidesz","Tisza (Hungary)":"Respect and Freedom Party","AfD (Germany)":"Alternative for Germany","Die Linke (Germany)":"The Left (Germany)","BSW (Germany)":"Sahra Wagenknecht Alliance","Rassemblement National (France)":"National Rally","La France Insoumise":"La France Insoumise","Socialist Party (France)":"Socialist Party (France)","Brothers of Italy":"Brothers of Italy","Democratic Party (Italy)":"Democratic Party (Italy)","PSOE (Spain)":"Spanish Socialist Workers' Party","People's Party (Spain)":"People's Party (Spain)","Vox (Spain)":"Vox (political party)","PVV (Netherlands)":"Party for Freedom","D66 (Netherlands)":"Democrats 66","GroenLinks–PvdA (Netherlands)":"GroenLinks–PvdA","FPÖ (Austria)":"Freedom Party of Austria","ÖVP (Austria)":"Austrian People's Party","Reform UK":"Reform UK","Scottish National Party":"Scottish National Party","Green Party of England and Wales":"Green Party of England and Wales","Bharatiya Janata Party (India)":"Bharatiya Janata Party","Indian National Congress":"Indian National Congress","Constitutional Democratic Party of Japan":"Constitutional Democratic Party of Japan","Democratic Party of Korea":"Democratic Party of Korea","People Power Party (South Korea)":"People Power Party (South Korea)","Conservative Party of Canada":"Conservative Party of Canada","Servant of the People (Ukraine)":"Servant of the People (political party)","Workers' Party (Brazil)":"Workers' Party (Brazil)","La Libertad Avanza (Argentina)":"La Libertad Avanza","Morena (Mexico)":"Morena (political party)",
 "Union of Right Forces (Russia)":"Union of Right Forces","Whig Party (United Kingdom)":"Whigs (British political party)","Federalist Party (United States)":"Federalist Party","Radical Party (French Third Republic)":"Radical Party (France)","Italian Liberal Party (historic)":"Italian Liberal Party","Social Democratic Workers’ Party (historic Austria)":"Social Democratic Party of Austria","Constitutional Democratic Party (Imperial Russia)":"Constitutional Democratic Party","Republican Party of Farmers and Peasants (Czechoslovakia)":"Republican Party of Farmers and Peasants","Czechoslovak Social Democratic Workers' Party":"Czechoslovak Social Democratic Workers' Party","Czechoslovak National Social Party":"Czechoslovak National Social Party","Communist Party of Czechoslovakia":"Communist Party of Czechoslovakia","Civic Forum (Czechoslovakia)":"Civic Forum","Bolsheviks":"Bolsheviks","Mensheviks":"Mensheviks","Christian Democracy (Italy)":"Christian Democracy (Italy)","Italian Communist Party":"Italian Communist Party","Centre Party (Weimar Germany)":"Centre Party (Germany)","Liberal Party (United Kingdom, Gladstone era)":"Liberal Party (UK)","Progressive Party (United States, 1912)":"Progressive Party (United States, 1912)","People's Party (United States, 1890s)":"People's Party (United States)","Indian National Congress (independence era)":"Indian National Congress","Solidarity (Poland, 1980s)":"Solidarity (Polish trade union)"};

// V31: third expansion of personalities, books, countries and parties.
{const KEYS=[...ORIGINAL_KEYS,"x","u","a"];
 const add=(kind,name,base,patch,extra)=>{const b=CATALOG.find(x=>x.kind==="ideology"&&x.name===base);if(!b){console.warn("missing base",base);return}if(CATALOG.some(x=>x.kind===kind&&x.name===name))return;const v={...b.vector,...patch};CATALOG.push({kind,name,vector:Object.fromEntries(KEYS.filter(k=>Number.isFinite(v[k])).map(k=>[k,v[k]])),...extra})};
 const P=(name,base,patch,role,year)=>add("person",name,base,patch,{role,year});
 // Czech and Slovak public figures
 P("Karel Kramář","National liberal conservatism",{b:.7},"Political leadership",1860);
 P("Antonín Švehla","Christian democracy",{r:.3,t:1},"Political leadership",1873);
 P("Jan Masaryk","Civic liberalism",{u:.6},"Diplomacy",1886);
 P("Ferdinand Peroutka","Civic liberalism",{l:1},"Journalism",1895);
 P("Jan Patočka","Civic liberalism",{l:1,t:.6},"Philosophy",1907);
 P("Madeleine Albright","Liberal internationalism",{v:.8,f:.8},"Diplomacy",1937);
 P("Karel Schwarzenberg","Liberal conservatism",{u:.7,v:.4},"Diplomacy",1937);
 P("Miloš Zeman","Left nationalism",{d:.6,l:.2,r:.6},"Political leadership",1944);
 P("Milan Kundera","Civic liberalism",{l:1,r:.8},"Literature",1929);
 // Writers and thinkers
 P("George Orwell","Democratic socialism",{l:1,d:1,f:.5},"Literature and journalism",1903);
 P("Aldous Huxley","Pacifism",{l:.9},"Literature",1894);
 P("Albert Camus","Libertarian socialism",{t:.3,l:1},"Literature and philosophy",1913);
 P("Max Weber","Liberal conservatism",{b:.4},"Sociology",1864);
 P("Joseph Schumpeter","Classical liberalism",{k:1},"Economics",1883);
 P("John Kenneth Galbraith","Welfare liberalism",{},"Economics",1908);
 P("Joseph Stiglitz","Social democracy",{x:-.6},"Economics",1943);
 P("Mariana Mazzucato","Democratic developmentalism",{k:1},"Economics",1968);
 P("Noam Chomsky","Libertarian socialism",{v:-1,f:-.6},"Linguistics and political commentary",1928);
 P("Robert Putnam","Community liberalism",{},"Political science",1941);
 P("Michael Sandel","Community liberalism",{x:-.5},"Political philosophy",1953);
 P("Martha Nussbaum","Egalitarian liberalism",{},"Philosophy",1947);
 P("Thomas Sowell","Classical liberalism",{s:.5,m:.9},"Economics",1930);
 P("Steven Pinker","Technoliberalism",{r:1},"Psychology",1954);
 P("Václav Smil","Ecomodernism",{k:.3},"Energy and environmental science",1943);
 P("Bjørn Lomborg","Ecomodernism",{e:.6},"Environmental economics",1965);
 P("Greta Thunberg","Deep green politics",{t:-.2},"Climate activism",2003);
 P("Fareed Zakaria","Liberal internationalism",{},"Journalism",1964);
 // Statesmen and dissidents
 P("Alexei Navalny","Civic nationalism",{d:1,l:.9,b:.3},"Opposition politics",1976);
 P("Aung San Suu Kyi","Civic liberalism",{f:.2,r:-.2},"Political leadership",1945);
 P("Tsai Ing-wen","Liberal social democracy",{f:.9,v:.3},"Political leadership",1956);
 P("Shigeru Yoshida","Liberal conservatism",{f:-.2,v:-.6},"Political leadership",1878);
 P("Konstantinos Karamanlis","Liberal conservatism",{u:.7},"Political leadership",1907);
 P("Lech Wałęsa","Christian democracy",{r:-.5,t:-.2},"Trade union and political leadership",1943);
 // Countries
 const C=(name,base,patch,icon,mona=0)=>add("country",name,base,patch,{icon,mona});
 C("Albania","Liberal conservatism",{d:.5,u:.6},"🇦🇱");
 C("North Macedonia","Liberal social democracy",{u:.6},"🇲🇰");
 C("Bosnia and Herzegovina","Federalism",{d:.4,g:-1},"🇧🇦");
 C("Montenegro","Liberal conservatism",{u:.6},"🇲🇪");
 C("Moldova","Liberal conservatism",{u:.8},"🇲🇩");
 C("Armenia","Civic nationalism",{d:.6,f:.9},"🇦🇲");
 C("Azerbaijan","Authoritarian developmentalism",{r:.6},"🇦🇿");
 C("Cyprus","Liberal conservatism",{u:.6},"🇨🇾");
 C("Malta","Social democracy",{r:-.4,v:-1},"🇲🇹");
 C("Peru","Social conservatism with markets",{d:.5},"🇵🇪");
 C("Ecuador","Social conservatism with markets",{d:.5,j:.8},"🇪🇨");
 C("Bolivia","Left nationalism",{d:.5},"🇧🇴");
 C("Paraguay","Social conservatism with markets",{r:-.6},"🇵🇾");
 C("Ghana","Democratic developmentalism",{d:.8},"🇬🇭");
 C("Senegal","Democratic developmentalism",{r:-.5},"🇸🇳");
 C("Tanzania","Democratic developmentalism",{d:.3},"🇹🇿");
 C("Tunisia","Secular national conservatism",{d:.1},"🇹🇳");
 C("Algeria","Military authoritarianism",{p:-.2,m:-.5},"🇩🇿");
 C("Qatar","Absolute monarchism",{r:-.3,p:.7,m:0,w:.9,s:.6,k:.6},"🇶🇦",1);
 C("Kuwait","Executive constitutional monarchism",{r:-.6,p:.4},"🇰🇼",1);
 C("Oman","Absolute monarchism",{v:-.8,r:.1,s:.4,w:.6},"🇴🇲",1);
 C("Sri Lanka","Democratic developmentalism",{r:-.4},"🇱🇰");
 C("Nepal","Democratic socialism",{d:.6},"🇳🇵");
 C("Cambodia","Authoritarian developmentalism",{},"🇰🇭",1);
 C("Myanmar","Military authoritarianism",{},"🇲🇲");
 C("Uzbekistan","Authoritarian developmentalism",{},"🇺🇿");
 // Current parties
 const CP=(name,icon,base,patch,wiki)=>{add("party",name,base,patch,{icon});if(wiki)PARTY_WIKI[name]=wiki};
 CP("KSČM (Czechia)","🇨🇿","Marxism–Leninism",{d:.4,l:.1,t:.2},"Communist Party of Bohemia and Moravia");
 CP("Greens (Czechia)","🇨🇿","Green politics",{},"Green Party (Czech Republic)");
 CP("SaS (Slovakia)","🇸🇰","Classical liberalism",{u:-.2},"Freedom and Solidarity");
 CP("KDH (Slovakia)","🇸🇰","Christian democracy",{},"Christian Democratic Movement");
 CP("Hlas (Slovakia)","🇸🇰","Social democracy",{b:.3},"Voice – Social Democracy");
 CP("Konfederacja (Poland)","🇵🇱","National conservatism",{m:.8,x:.8,u:-.8},"Confederation Liberty and Independence");
 CP("Lewica (Poland)","🇵🇱","Social democracy",{r:1},"New Left (Poland)");
 CP("Polish People's Party","🇵🇱","Christian democracy",{e:-.2},"Polish People's Party");
 CP("Poland 2050","🇵🇱","Civic liberalism",{e:-.4},"Poland 2050");
 CP("CSU (Germany)","🇩🇪","Christian democracy",{s:.6,r:-.4},"Christian Social Union in Bavaria");
 CP("Reconquête (France)","🇫🇷","National conservatism",{m:.4},"Reconquête");
 CP("Les Écologistes (France)","🇫🇷","Green politics",{},"Les Écologistes");
 CP("Lega (Italy)","🇮🇹","National conservatism",{g:-.6},"Lega (political party)");
 CP("Forza Italia","🇮🇹","Liberal conservatism",{},"Forza Italia (2013)");
 CP("Five Star Movement (Italy)","🇮🇹","Left nationalism",{d:.8,e:-.4},"Five Star Movement");
 CP("Sumar (Spain)","🇪🇸","Eco-socialism",{t:.6},"Sumar (electoral platform)");
 CP("N-VA (Belgium)","🇧🇪","Liberal conservatism",{g:-1,b:.5},"New Flemish Alliance");
 CP("Vlaams Belang (Belgium)","🇧🇪","National conservatism",{g:-1},"Vlaams Belang");
 CP("Venstre (Denmark)","🇩🇰","Liberal conservatism",{},"Venstre (Denmark)");
 CP("Social Democrats (Denmark)","🇩🇰","Social democracy",{b:.3},"Social Democrats (Denmark)");
 CP("Labour Party (Norway)","🇳🇴","Nordic-style social democracy",{},"Labour Party (Norway)");
 CP("Finns Party","🇫🇮","National conservatism",{},"Finns Party");
 CP("Komeito (Japan)","🇯🇵","Christian democracy",{r:-.3,v:-.8,f:.2},"Komeito");
 CP("Japanese Communist Party","🇯🇵","Democratic socialism",{v:-1,f:-.6},"Japanese Communist Party");
 CP("Democratic Party for the People (Japan)","🇯🇵","Liberal social democracy",{},"Democratic Party For the People");
 CP("Libertarian Party (United States)","🇺🇸","Libertarianism",{},"Libertarian Party (United States)");
 CP("Green Party of the United States","🇺🇸","Eco-socialism",{},"Green Party of the United States");
 CP("New Democratic Party (Canada)","🇨🇦","Social democracy",{},"New Democratic Party");
 CP("Australian Greens","🇦🇺","Green politics",{},"Australian Greens");
 CP("Likud (Israel)","🇮🇱","National conservatism",{p:.6,m:.4,f:1},"Likud");
 // Books
 BOOKS.push(...[["George Orwell","Nineteen Eighty-Four",1949],["George Orwell","Animal Farm",1945],["George Orwell","Homage to Catalonia",1938],["Aldous Huxley","Brave New World",1932],["Albert Camus","The Rebel",1951],
  ["Max Weber","Politics as a Vocation",1919],["Joseph Schumpeter","Capitalism, Socialism and Democracy",1942],["John Kenneth Galbraith","The Affluent Society",1958],["Joseph Stiglitz","Globalization and Its Discontents",2002],
  ["Mariana Mazzucato","The Entrepreneurial State",2013],["Noam Chomsky","Manufacturing Consent",1988],["Robert Putnam","Bowling Alone",2000],["Michael Sandel","Justice: What's the Right Thing to Do?",2009],
  ["Martha Nussbaum","Creating Capabilities",2011],["Thomas Sowell","Basic Economics",2000],["Steven Pinker","Enlightenment Now",2018],["Václav Smil","How the World Really Works",2022],["Bjørn Lomborg","The Skeptical Environmentalist",2001],
  ["Fareed Zakaria","The Post-American World",2008],["Madeleine Albright","Fascism: A Warning",2018],["Jan Patočka","Heretical Essays in the Philosophy of History",1975],["Ferdinand Peroutka","Building the State",1933],
  ["Milan Kundera","The Joke",1967],["Alexei Navalny","Patriot",2024],["Ayn Rand","The Fountainhead",1943],["Karl Popper","The Poverty of Historicism",1957],["Hannah Arendt","Eichmann in Jerusalem",1963],
  ["Friedrich Hayek","The Constitution of Liberty",1960],["John Rawls","Political Liberalism",1993],["Elinor Ostrom","Understanding Institutional Diversity",2005],["Václav Havel","Disturbing the Peace",1986]]);
}
// Saudi Arabia gets the integration and redistribution values of its base model, like the references added later.
{const s=CATALOG.find(p=>p.kind==="country"&&p.name==="Saudi Arabia"),b=CATALOG.find(p=>p.kind==="ideology"&&p.name==="Theocratic absolute monarchism");if(s&&b)for(const k of ["x","u","a"])if(Number.isFinite(b.vector[k])&&!Number.isFinite(s.vector[k]))s.vector[k]=b.vector[k];}

// V32: fourth expansion: philosophers, rulers, politicians and historical figures, parties, countries, regions and historical states.
{const KEYS=[...ORIGINAL_KEYS,"x","u","a"];
 const add=(kind,name,base,patch,extra)=>{const b=CATALOG.find(x=>x.kind==="ideology"&&x.name===base);if(!b){console.warn("missing base",base);return}if(CATALOG.some(x=>x.kind===kind&&x.name===name))return;const v={...b.vector,...patch};CATALOG.push({kind,name,vector:Object.fromEntries(KEYS.filter(k=>Number.isFinite(v[k])).map(k=>[k,v[k]])),...extra})};
 const P=(name,base,patch,role,year)=>add("person",name,base,patch,{role,year});
 // Philosophers
 P("Plato","Technocracy",{d:-.7,p:-.4,s:.4},"Philosophy",-428);
 P("Aristotle","Civic republicanism",{s:.5,d:.2},"Philosophy",-384);
 P("Confucius","Paternalistic conservatism",{d:-.4,r:.2},"Philosophy",-551);
 P("Laozi","Mutualism",{t:.4,v:-1,f:-.6},"Philosophy",-571);
 P("Ibn Khaldun","Political realism",{r:-.5},"Historiography and political thought",1332);
 P("Thomas Aquinas","Traditional conservatism",{r:-1,d:-.2},"Theology and philosophy",1225);
 P("Hugo Grotius","Liberal internationalism",{r:-.3,w:1},"International law",1583);
 P("Baruch Spinoza","Secular republican liberalism",{l:1},"Philosophy",1632);
 P("David Hume","Liberal conservatism",{r:.8},"Philosophy",1711);
 P("Voltaire","Secular republican liberalism",{d:.2,l:1},"Philosophy and literature",1694);
 P("Jeremy Bentham","Progressive liberalism",{j:-.5,r:1},"Philosophy",1748);
 P("G. W. F. Hegel","Paternalistic conservatism",{g:.7,d:.2,r:.2},"Philosophy",1770);
 P("Auguste Comte","Technocracy",{r:1},"Sociology",1798);
 P("Herbert Spencer","Minarchism",{r:.8},"Philosophy and sociology",1820);
 P("John Dewey","Progressive liberalism",{x:-.4},"Philosophy and education",1859);
 P("Jürgen Habermas","Cosmopolitan liberalism",{x:-.5,u:1,a:.8},"Philosophy",1929);
 P("Jan Amos Komenský","Liberal internationalism",{r:-.6,v:-.8,f:-.4},"Education and philosophy",1592);
 // Rulers
 P("Augustus","Absolute monarchism",{f:1,v:.6,u:1},"Roman emperor",-63);
 P("Marcus Aurelius","Enlightened absolutism",{f:.8},"Roman emperor and Stoic philosopher",121);
 P("Cyrus the Great","Enlightened absolutism",{r:.4,i:.6,u:1},"Persian king",-600);
 P("Ashoka","Enlightened absolutism",{v:-1,f:-.4,r:-.3},"Mauryan emperor",-304);
 P("Qin Shi Huang","Absolute monarchism",{g:1,j:1,l:-1},"First emperor of China",-259);
 P("Charlemagne","Imperial theocratic monarchism",{},"Frankish emperor",742);
 P("Charles IV, Holy Roman Emperor","Absolute monarchism",{r:-.8,k:.7,w:.4},"Holy Roman Emperor and King of Bohemia",1316);
 P("George of Poděbrady","Intergovernmental internationalism",{d:-.5,r:-.4,v:-.6},"King of Bohemia",1420);
 P("Akbar","Enlightened absolutism",{r:.5,i:.8},"Mughal emperor",1542);
 P("Elizabeth I","Absolute monarchism",{r:.1,w:.5,f:.8},"Queen of England",1533);
 P("Suleiman the Magnificent","Imperial theocratic monarchism",{j:.5},"Ottoman sultan",1494);
 P("Maria Theresa","Enlightened absolutism",{r:-.6,s:.6},"Habsburg ruler",1717);
 P("Emperor Meiji","Developmentalism",{d:-.3,b:.6},"Emperor of Japan",1852);
 P("Queen Victoria","Liberal conservatism",{s:.9,mona:1},"Queen of the United Kingdom",1819);
 P("Genghis Khan","Military authoritarianism",{u:1,v:1,r:.6},"Mongol conqueror",1162);
 // Historical political figures
 P("Jan Hus","Civic republicanism",{r:-.8,t:-.4,b:.4},"Religious reformer",1372);
 P("Martin Luther","Traditional conservatism",{r:-.9,t:-.3},"Religious reformer",1483);
 P("Oliver Cromwell","Military authoritarianism",{r:-.7,t:-.6},"Lord Protector",1599);
 P("Maximilien Robespierre","Civic republicanism",{t:-1,j:1,l:-.8,r:.8},"Revolutionary leader",1758);
 P("Giuseppe Mazzini","Civic nationalism",{t:-.6,d:1,r:.4},"Republican and nationalist",1805);
 P("Giuseppe Garibaldi","Civic nationalism",{t:-.8,d:.7,f:.8},"Revolutionary general",1807);
 P("Lajos Kossuth","Civic nationalism",{t:-.4,d:.8},"Revolutionary leader",1802);
 P("Toussaint Louverture","Civic republicanism",{t:-.9,c:-.6,f:.9},"Revolutionary leader",1743);
 P("Frederick Douglass","Classical liberalism",{c:-.8,s:-.4,l:1},"Abolitionist",1818);
 P("Emmeline Pankhurst","Progressive liberalism",{t:-.4,s:-.8},"Suffragette",1858);
 P("Martin Luther King Jr.","Progressive liberalism",{x:-.6,v:-.8,f:-.5,r:-.4},"Civil rights leader",1929);
 P("Benjamin Disraeli","One-nation conservatism",{},"Political leadership",1804);
 P("William Ewart Gladstone","Classical liberalism",{r:-.3,v:-.4},"Political leadership",1809);
 P("Theodore Roosevelt","Welfare liberalism",{f:1,v:.7,e:-.4,b:.4},"Political leadership",1858);
 P("Woodrow Wilson","Liberal internationalism",{s:.4},"Political leadership",1856);
 P("John F. Kennedy","Welfare liberalism",{f:.9,v:.6},"Political leadership",1917);
 P("Lyndon B. Johnson","Welfare liberalism",{x:-.6,v:.6},"Political leadership",1908);
 P("Richard Nixon","Political realism",{m:-.2,e:-.2},"Political leadership",1913);
 P("Helmut Schmidt","Social democracy",{f:.8,e:.5},"Political leadership",1918);
 P("Helmut Kohl","Christian democracy",{u:1},"Political leadership",1930);
 P("François Mitterrand","Social democracy",{p:-.4,u:.8},"Political leadership",1916);
 P("Pierre Trudeau","Welfare liberalism",{s:-.6,i:.8},"Political leadership",1919);
 P("Indira Gandhi","Left nationalism",{d:.2,l:-.4,f:.9},"Political leadership",1917);
 P("Benazir Bhutto","Social democracy",{r:-.2},"Political leadership",1953);
 P("Kim Dae-jung","Liberal social democracy",{v:-.6},"Political leadership",1924);
 P("Ellen Johnson Sirleaf","Civic liberalism",{},"Political leadership",1938);
 P("Barack Obama","Welfare liberalism",{v:.2,a:.6},"Political leadership",1961);
 P("Joe Biden","Welfare liberalism",{f:.8,v:.5,w:.2},"Political leadership",1942);
 P("Donald Trump","National conservatism",{w:-.9,u:-1,a:-1,e:1,m:.6,x:.5},"Political leadership",1946);
 P("Recep Tayyip Erdoğan","National conservatism",{r:-.7,d:.1,l:-.5},"Political leadership",1954);
 P("Andrej Babiš","Pragmatic centrism",{d:.7,u:-.3,e:.5},"Political leadership",1954);
 P("Petr Pavel","Atlanticist liberalism",{f:1,u:.7},"Head of state",1961);
 P("Zuzana Čaputová","Progressive liberalism",{u:.8},"Head of state",1973);
 P("Robert Fico","Left nationalism",{d:.5,l:-.1,v:-.6,u:-.4},"Political leadership",1964);
 // Countries
 const C=(name,base,patch,icon,mona=0)=>add("country",name,base,patch,{icon,mona});
 C("Lebanon","Federalism",{r:-.6,d:.4},"🇱🇧");
 C("Iraq","Federalism",{r:-.6,d:.2,l:-.3},"🇮🇶");
 C("Afghanistan","Clerical authoritarianism",{r:-1,s:1},"🇦🇫");
 C("Côte d'Ivoire","Democratic developmentalism",{d:.4},"🇨🇮");
 C("Cameroon","Authoritarian developmentalism",{},"🇨🇲");
 C("Zimbabwe","Left nationalism",{d:-.4,l:-.5},"🇿🇼");
 C("Namibia","Social democracy",{},"🇳🇦");
 C("Angola","Authoritarian developmentalism",{},"🇦🇴");
 C("Uganda","Authoritarian developmentalism",{s:.9},"🇺🇬");
 C("Laos","Marxism–Leninism",{p:-.2,m:-.4},"🇱🇦");
 C("Brunei","Theocratic absolute monarchism",{v:-.8,f:.2,x:-.4,m:-.4,b:.3,w:.6},"🇧🇳",1);
 C("Bhutan","Executive constitutional monarchism",{d:.5,e:-1,r:-.6},"🇧🇹",1);
 C("Fiji","Liberal conservatism",{r:-.4},"🇫🇯");
 C("Panama","Classical liberalism",{w:1},"🇵🇦");
 C("Guatemala","Social conservatism with markets",{r:-.6},"🇬🇹");
 C("El Salvador","National conservatism",{j:1,l:-.7,d:.2},"🇸🇻");
 C("Nicaragua","Left nationalism",{d:-.8,l:-.8},"🇳🇮");
 C("Dominican Republic","Social conservatism with markets",{},"🇩🇴");
 C("Jamaica","Civic liberalism",{s:.6},"🇯🇲",1);
 // Regions
 const G=(name,parent,icon,base,patch)=>add("region",name,base,patch,{parent,icon});
 G("Brittany","France","🇫🇷","Social democracy",{g:-.8,e:-.4});
 G("Sardinia","Italy","🇮🇹","Social democracy",{g:-.8});
 G("Sicily","Italy","🇮🇹","Social conservatism with markets",{g:-.6});
 G("Veneto","Italy","🇮🇹","Liberal conservatism",{g:-1,b:.4});
 G("Galicia","Spain","🇪🇸","Christian democracy",{g:-.6});
 G("Tyrol","Austria","🇦🇹","Christian democracy",{g:-.6,e:-.3});
 G("Vienna","Austria","🇦🇹","Social democracy",{s:-.5});
 G("Berlin","Germany","🇩🇪","Democratic socialism",{s:-.7});
 G("Hamburg","Germany","🇩🇪","Social democracy",{w:1});
 G("Upper Silesia","Poland","🇵🇱","Christian democracy",{e:.6});
 G("Transylvania","Romania","🇷🇴","Christian democracy",{u:.6});
 G("Greenland","Denmark","🇩🇰","Social democracy",{g:-1,e:.4});
 G("Faroe Islands","Denmark","🇩🇰","Liberal conservatism",{g:-1,u:-.6});
 G("Åland","Finland","🇫🇮","Civic liberalism",{g:-1,f:-1});
 G("Puerto Rico","United States","🇺🇸","Social conservatism with markets",{g:-.4});
 G("Massachusetts","United States","🇺🇸","Progressive liberalism",{});
 G("Osaka","Japan","🇯🇵","Market developmentalism",{g:-.6});
 // Historical states
 const H=(name,base,patch,year,mona=0)=>add("regime",name,base,patch,{year,mona});
 H("Sparta","Military authoritarianism",{p:-.4,s:1,w:-1},-650,1);
 H("Achaemenid Persia","Enlightened absolutism",{r:.3,i:.8,g:-.6},-550,1);
 H("Roman Empire under Augustus","Absolute monarchism",{f:1,v:.6,w:.6},-27,1);
 H("Han China","Paternalistic conservatism",{d:-.8,g:.8},-206,1);
 H("Carolingian Empire","Imperial theocratic monarchism",{},800,1);
 H("Kingdom of Bohemia under Charles IV","Absolute monarchism",{r:-.8,k:.7,w:.4},1346,1);
 H("Hussite Tábor","Christian democracy",{p:-1,t:-1,r:-1,d:.3},1420);
 H("Republic of Ragusa","Civic republicanism",{d:-.2,w:1,v:-.8},1358);
 H("Hanseatic League","Federalism",{w:1,p:1,d:-.2},1356);
 H("Habsburg Spain","Imperial theocratic monarchism",{v:1},1516,1);
 H("Mughal Empire under Akbar","Enlightened absolutism",{r:.5,i:.8},1556,1);
 H("Paris Commune","Social anarchism",{t:-1,d:.9},1871);
 H("Russian Provisional Government","Civic liberalism",{t:-.3},1917);
 H("Revolutionary Catalonia","Social anarchism",{},1936);
 H("Free Territory (Makhnovia)","Anarcho-communism",{f:.8},1918);
 H("Imperial Japan (1930s)","Military authoritarianism",{b:1,v:1,f:1,r:-.5},1931,1);
 H("United States under the New Deal","Welfare liberalism",{},1933);
 H("Fifth Republic under de Gaulle","Civic nationalism",{d:.6,f:1,u:-.3},1958);
 H("Czechoslovakia during the Prague Spring","Market socialism",{d:.4,l:.8},1968);
 H("Czech and Slovak Federative Republic","Civic liberalism",{t:-.3,u:.6},1990);
 H("Apartheid South Africa","National conservatism",{c:1,b:1,d:.1,l:-.7,j:1},1948);
 H("Democratic Kampuchea","Maoism",{e:-1,w:-1,b:1},1975);
 // Current parties
 const CP=(name,icon,base,patch,wiki)=>{add("party",name,base,patch,{icon});if(wiki)PARTY_WIKI[name]=wiki};
 CP("Stačilo! (Czechia)","🇨🇿","Left nationalism",{u:-.8,v:-.9},"Stačilo!");
 CP("Oath (Czechia)","🇨🇿","National conservatism",{j:1},"Oath (political party)");
 CP("Republika (Slovakia)","🇸🇰","National conservatism",{u:-.9},"Republic (Slovak political party)");
 CP("NEOS (Austria)","🇦🇹","Classical liberalism",{u:.9,s:-.4},"NEOS – The New Austria and Liberal Forum");
 CP("SPÖ (Austria)","🇦🇹","Social democracy",{v:-.6},"Social Democratic Party of Austria");
 CP("Free Voters (Germany)","🇩🇪","Liberal conservatism",{g:-.6},"Free Voters");
 CP("Swiss People's Party","🇨🇭","National conservatism",{m:.6,x:.6,u:-1,d:1},"Swiss People's Party");
 CP("Social Democratic Party of Switzerland","🇨🇭","Social democracy",{d:1},"Social Democratic Party of Switzerland");
 CP("Fianna Fáil (Ireland)","🇮🇪","Christian democracy",{v:-.8},"Fianna Fáil");
 CP("Fine Gael (Ireland)","🇮🇪","Liberal conservatism",{u:.7,v:-.6},"Fine Gael");
 CP("Sinn Féin","🇮🇪","Left nationalism",{s:-.4,v:-.8},"Sinn Féin");
 CP("Chega (Portugal)","🇵🇹","National conservatism",{j:1},"Chega");
 CP("Socialist Party (Portugal)","🇵🇹","Social democracy",{u:.7},"Socialist Party (Portugal)");
 CP("New Democracy (Greece)","🇬🇷","Liberal conservatism",{f:.9},"New Democracy (Greece)");
 CP("Syriza (Greece)","🇬🇷","Democratic socialism",{t:.4},"Syriza");
 CP("PSD (Romania)","🇷🇴","Left nationalism",{d:.6,u:.4},"Social Democratic Party (Romania)");
 CP("AUR (Romania)","🇷🇴","National conservatism",{r:-.7,u:-.7},"Alliance for the Union of Romanians");
 CP("Høyre (Norway)","🇳🇴","Liberal conservatism",{},"Conservative Party (Norway)");
 CP("Yesh Atid (Israel)","🇮🇱","Civic liberalism",{r:.8,f:.9},"Yesh Atid");
 CP("Reiwa Shinsengumi (Japan)","🇯🇵","Left nationalism",{d:.8,v:-1},"Reiwa Shinsengumi");
 CP("Taiwan People's Party","🇹🇼","Pragmatic centrism",{},"Taiwan People's Party");
 CP("Bloc Québécois","🇨🇦","Social democracy",{g:-1,b:.4},"Bloc Québécois");
 CP("National Party (Australia)","🇦🇺","Protectionist conservatism",{e:.8},"National Party of Australia");
 CP("New Zealand Labour Party","🇳🇿","Social democracy",{},"New Zealand Labour Party");
 CP("New Zealand National Party","🇳🇿","Liberal conservatism",{},"New Zealand National Party");
 CP("African National Congress","🇿🇦","Democratic socialism",{t:.6},"African National Congress");
 CP("Democratic Alliance (South Africa)","🇿🇦","Classical liberalism",{},"Democratic Alliance (South Africa)");
 CP("AKP (Turkey)","🇹🇷","National conservatism",{r:-.7,d:.1},"Justice and Development Party (Turkey)");
 CP("CHP (Turkey)","🇹🇷","Social democracy",{r:1,b:.4},"Republican People's Party");
 // Books by the new authors
 BOOKS.push(...[["Plato","The Republic",-375],["Aristotle","Politics",-350],["Confucius","The Analects",-475],["Laozi","Tao Te Ching",-400],["Ibn Khaldun","The Muqaddimah",1377],["Thomas Aquinas","Summa Theologica",1274],
  ["Hugo Grotius","On the Law of War and Peace",1625],["Baruch Spinoza","Theological-Political Treatise",1670],["David Hume","Essays, Moral, Political, and Literary",1758],["Voltaire","Treatise on Tolerance",1763],
  ["Jeremy Bentham","An Introduction to the Principles of Morals and Legislation",1789],["G. W. F. Hegel","Elements of the Philosophy of Right",1820],["Herbert Spencer","The Man Versus the State",1884],["John Dewey","Democracy and Education",1916],
  ["Jürgen Habermas","The Structural Transformation of the Public Sphere",1962],["Jan Amos Komenský","Panorthosia",1670],["Marcus Aurelius","Meditations",180],["Martin Luther King Jr.","Why We Can't Wait",1964],
  ["Frederick Douglass","Narrative of the Life of Frederick Douglass",1845],["Giuseppe Mazzini","The Duties of Man",1860],["Woodrow Wilson","The State",1889],["Emmeline Pankhurst","My Own Story",1914],["Barack Obama","The Audacity of Hope",2006]]);
}

// Cabinet portfolios for personalities whose role is described more specifically, so all of them can be considered for a seat.
const CABINET_ROLE={"Political economy":"Economy","Economics":"Economy","Economic policy and government":"Economy","Socialist theory":"Political philosophy","Anarchist theory":"Political philosophy","Philosophy and fiction":"Culture","Legal and political theory":"Political philosophy","Philosophy":"Political philosophy","Ethics":"Political philosophy","Theology and philosophy":"Political philosophy","Philosophy and sociology":"Political philosophy","Historiography and political thought":"Political philosophy","Anti-colonial theory":"Political philosophy","Social ecology":"Environment","Environmental philosophy":"Environment","Energy and environmental science":"Environment","Environmental economics":"Environment","Climate activism":"Environment","Journalism and activism":"Culture","Journalism":"Culture","Literature":"Culture","Literature and journalism":"Culture","Literature and philosophy":"Culture","Philosophy and literature":"Culture","Linguistics and political commentary":"Culture","Religious reformer":"Culture","International relations":"Foreign affairs","Diplomacy":"Foreign affairs","International law":"Foreign affairs","European federalism":"Foreign affairs","European integration":"Foreign affairs","European leadership":"Foreign affairs","Political science":"Social affairs","Sociology":"Social affairs","Psychology":"Social affairs","Civil rights leader":"Social affairs","Suffragette":"Social affairs","Abolitionist":"Social affairs","Trade union and political leadership":"Social affairs","Philosophy and education":"Education","Education and philosophy":"Education","Science & education":"Education","Political and military leadership":"Defence","Revolutionary general":"Defence","Independence movement":"Political leadership","Opposition politics":"Political leadership","Head of state":"Political leadership","Revolutionary leader":"Political leadership","Republican and nationalist":"Political leadership","Lord Protector":"Political leadership","Monarch":"Political leadership","Roman emperor":"Political leadership","Roman emperor and Stoic philosopher":"Political leadership","Persian king":"Political leadership","Mauryan emperor":"Political leadership","Frankish emperor":"Political leadership","Holy Roman Emperor and King of Bohemia":"Political leadership","King of Bohemia":"Political leadership","Mughal emperor":"Political leadership","Queen of England":"Political leadership","Ottoman sultan":"Political leadership","Habsburg ruler":"Political leadership","Emperor of Japan":"Political leadership","Queen of the United Kingdom":"Political leadership"};
for(const p of CATALOG.filter(p=>p.kind==="person"))if(CABINET_ROLE[p.role])p.cabinetRole=CABINET_ROLE[p.role];

// V33: fifth expansion of personalities, focused on East Asia, the Baltic states, the United States, Britain, France, Germany and other world leaders.
{const KEYS=[...ORIGINAL_KEYS,"x","u","a"];
 const add=(name,base,patch,role,year)=>{const b=CATALOG.find(x=>x.kind==="ideology"&&x.name===base);if(!b){console.warn("missing base",base);return}if(CATALOG.some(x=>x.kind==="person"&&x.name===name))return;const v={...b.vector,...patch};CATALOG.push({kind:"person",name,vector:Object.fromEntries(KEYS.filter(k=>Number.isFinite(v[k])).map(k=>[k,v[k]])),role,year})};
 const L="Political leadership";
 const rows=[
 // Japan
 ["Hayato Ikeda","Developmentalism",{d:.9,f:-.2},L,1899,"Japanese Prime Minister of the income-doubling plan"],
 ["Nobusuke Kishi","National conservatism",{p:.4,m:-.3,f:.8},L,1896,"Japanese Prime Minister who revised the US security treaty"],
 ["Kakuei Tanaka","Developmentalism",{d:.8,g:.4},L,1918,"Japanese Prime Minister of public works and patronage politics"],
 ["Yasuhiro Nakasone","Neoconservatism",{b:.4},L,1918,"Japanese Prime Minister of privatisation and closer US alliance"],
 ["Fumio Kishida","Liberal conservatism",{f:.8,x:-.2},L,1957,"Japanese Prime Minister who raised defence spending"],
 ["Shigeru Ishiba","Liberal conservatism",{f:.9,g:-.4},L,1957,"Japanese Prime Minister and defence specialist"],
 ["Sanae Takaichi","National conservatism",{f:1,s:.8},L,1961,"Japanese conservative leader and Prime Minister"],
 ["Sakamoto Ryōma","Civic republicanism",{t:-.6,w:.8},L,1836,"Samurai reformer of the Meiji Restoration"],
 ["Ōkubo Toshimichi","Developmentalism",{d:-.4,g:.9},L,1830,"Meiji statesman who built the modern Japanese state"],
 // Korea
 ["Syngman Rhee","National conservatism",{d:-.2,l:-.6,f:1},L,1875,"First President of South Korea"],
 ["Kim Young-sam","Liberal conservatism",{d:1,l:.6},L,1927,"First civilian South Korean President after military rule"],
 ["Roh Moo-hyun","Liberal social democracy",{d:1,g:-.6},L,1946,"South Korean liberal President"],
 ["Moon Jae-in","Liberal social democracy",{v:-.6},L,1953,"South Korean President who pursued engagement with the North"],
 ["Yoon Suk Yeol","Liberal conservatism",{f:1,l:-.3},L,1960,"South Korean President removed after declaring martial law"],
 ["Lee Jae-myung","Liberal social democracy",{x:-.6},L,1963,"President of South Korea, Democratic Party leader"],
 // China and Taiwan
 ["Liang Qichao","Civic nationalism",{t:.4,d:.4},"Political philosophy",1873,"Chinese reformer and constitutionalist thinker"],
 ["Hu Shih","Civic liberalism",{l:1},"Education",1891,"Chinese liberal philosopher and educator"],
 ["Chiang Kai-shek","National conservatism",{d:-.7,l:-.8,f:1},L,1887,"Nationalist leader of the Republic of China"],
 ["Chiang Ching-kuo","Authoritarian developmentalism",{d:-.2,l:-.4},L,1910,"Taiwanese leader who began democratisation"],
 ["Zhou Enlai","Marxism–Leninism",{t:.2},"Foreign affairs",1898,"First Premier of the People's Republic of China"],
 ["Liu Xiaobo","Civic liberalism",{l:1,d:1},"Political philosophy",1955,"Chinese dissident and Nobel Peace laureate"],
 ["Lai Ching-te","Liberal social democracy",{f:.9,v:.3},L,1959,"President of Taiwan"],
 // Southeast Asia and beyond
 ["Mahathir Mohamad","Authoritarian developmentalism",{d:.2,r:-.4},L,1925,"Malaysian Prime Minister of state-led modernisation"],
 ["Sukarno","Left nationalism",{d:-.5},L,1901,"Founding President of Indonesia"],
 ["José Rizal","Civic nationalism",{t:.6,l:1},"Culture",1861,"Filipino national hero and reformist writer"],
 // Baltic states
 ["Konstantin Päts","National conservatism",{d:-.5},L,1874,"Estonian interwar head of state"],
 ["Lennart Meri","Civic liberalism",{u:.8,f:.8},L,1929,"President of Estonia after independence"],
 ["Toomas Hendrik Ilves","Atlanticist liberalism",{k:1},L,1953,"Estonian President and digital-state advocate"],
 ["Kristen Michal","Classical liberalism",{u:.8,f:1},L,1975,"Prime Minister of Estonia, Reform Party leader"],
 ["Kārlis Ulmanis","National conservatism",{d:-.6,p:.2,m:-.4},L,1877,"Latvian leader who ruled by decree in the 1930s"],
 ["Vaira Vīķe-Freiberga","Civic liberalism",{u:.8,f:.8},L,1937,"President of Latvia who led it into the EU and NATO"],
 ["Edgars Rinkēvičs","Atlanticist liberalism",{},L,1973,"President of Latvia"],
 ["Antanas Smetona","National conservatism",{d:-.6},L,1874,"Lithuanian interwar President"],
 ["Vytautas Landsbergis","Liberal conservatism",{u:.7,f:.9},L,1932,"Leader of Lithuania's independence movement"],
 ["Dalia Grybauskaitė","Atlanticist liberalism",{m:.2},L,1956,"President of Lithuania"],
 ["Gitanas Nausėda","Christian democracy",{f:.9},L,1964,"President of Lithuania"],
 // United States
 ["John Adams","Classical liberalism",{d:.6,s:.5},L,1735,"Second President of the United States"],
 ["James Madison","Classical liberalism",{d:.8,g:.3},L,1751,"Father of the US Constitution"],
 ["Andrew Jackson","Civic nationalism",{d:.9,p:.6,m:.4},L,1767,"US President of popular democracy and Indian removal"],
 ["Eleanor Roosevelt","Welfare liberalism",{a:.8},"Social affairs",1884,"Human-rights advocate and First Lady"],
 ["Harry S. Truman","Welfare liberalism",{f:1,v:.7},L,1884,"US President who began containment and NATO"],
 ["Jimmy Carter","Welfare liberalism",{v:-.5,r:-.4},L,1924,"US President of human rights diplomacy"],
 ["George H. W. Bush","Liberal conservatism",{f:.9,v:.5},L,1924,"US President at the end of the Cold War"],
 ["Bill Clinton","Third Way",{w:1},L,1946,"US President of the New Democrats"],
 ["George W. Bush","Neoconservatism",{s:.7,r:-.4},L,1946,"US President of the war on terror"],
 ["Barry Goldwater","Classical liberalism",{f:1,s:.3},L,1909,"Founder of modern American conservatism"],
 ["William F. Buckley Jr.","Liberal conservatism",{m:.8,r:-.5},"Culture",1925,"Founder of National Review"],
 ["Ron Paul","Libertarianism",{v:-1,u:-1},L,1935,"Libertarian US congressman"],
 ["Henry George","Classical liberalism",{p:0,x:-.5},"Economy",1839,"American economist of the land value tax"],
 ["Eugene V. Debs","Democratic socialism",{v:-1},L,1855,"American socialist leader"],
 ["John McCain","Neoconservatism",{d:1,l:.4},L,1936,"US senator and defence hawk"],
 ["Elizabeth Warren","Welfare liberalism",{x:-.8,m:-.7},L,1949,"US senator of financial regulation"],
 ["Alexandria Ocasio-Cortez","Democratic socialism",{e:-.8},L,1989,"Democratic socialist US congresswoman"],
 // Britain
 ["Robert Peel","Liberal conservatism",{w:1},L,1788,"British Prime Minister who repealed the Corn Laws"],
 ["David Lloyd George","Welfare liberalism",{f:.8},L,1863,"British Liberal Prime Minister of social reform"],
 ["William Beveridge","Welfare liberalism",{},"Social affairs",1879,"Architect of the British welfare state"],
 ["Aneurin Bevan","Democratic socialism",{},"Social affairs",1897,"Founder of the National Health Service"],
 ["Harold Macmillan","One-nation conservatism",{},L,1894,"British Conservative Prime Minister of the postwar consensus"],
 ["Harold Wilson","Social democracy",{v:-.4},L,1916,"British Labour Prime Minister"],
 ["Gordon Brown","Social democracy",{m:-.2},"Economy",1951,"British Chancellor and Labour Prime Minister"],
 ["David Cameron","Liberal conservatism",{s:-.2},L,1966,"British Conservative Prime Minister"],
 ["Boris Johnson","Liberal conservatism",{u:-.9,b:.4,f:.9},L,1964,"British Prime Minister who completed Brexit"],
 ["Nigel Farage","National conservatism",{u:-1,m:.6},L,1964,"British Eurosceptic leader of Reform UK"],
 ["Jeremy Corbyn","Democratic socialism",{v:-1,f:-.6},L,1949,"Former left-wing Labour leader"],
 // France
 ["Cardinal Richelieu","Absolute monarchism",{r:-.2,g:1},L,1585,"Chief minister who centralised the French state"],
 ["Frédéric Bastiat","Classical liberalism",{m:1,x:1,v:-.7},"Economy",1801,"French liberal economist and free-trader"],
 ["Jean Jaurès","Democratic socialism",{v:-1},L,1859,"French socialist leader and pacifist"],
 ["Georges Clemenceau","Secular republican liberalism",{f:1,b:.5},L,1841,"French Prime Minister in the First World War"],
 ["Léon Blum","Social democracy",{},L,1872,"Socialist Prime Minister of the Popular Front"],
 ["Pierre Mendès France","Social liberalism",{},L,1907,"French Prime Minister and reformer"],
 ["Valéry Giscard d'Estaing","Civic liberalism",{u:.9},L,1926,"French President and European integrationist"],
 ["Jacques Chirac","Liberal conservatism",{v:-.3},L,1932,"French Gaullist President"],
 ["Nicolas Sarkozy","Liberal conservatism",{j:.8},L,1955,"French centre-right President"],
 ["François Hollande","Social democracy",{},L,1954,"French Socialist President"],
 ["Marine Le Pen","National conservatism",{m:-.3,x:-.3,u:-.8},L,1968,"French nationalist leader"],
 ["Jean-Luc Mélenchon","Democratic socialism",{v:-.6,u:-.4},L,1951,"French left-wing leader of La France Insoumise"],
 // Germany
 ["Friedrich Ebert","Social democracy",{},L,1871,"First President of the Weimar Republic"],
 ["Gustav Stresemann","Liberal conservatism",{u:.5},"Foreign affairs",1878,"Weimar statesman of Franco-German reconciliation"],
 ["Kurt Schumacher","Social democracy",{b:.3},L,1895,"Postwar SPD leader"],
 ["Richard von Weizsäcker","Christian democracy",{u:.7},L,1920,"President of West and reunified Germany"],
 ["Wolfgang Schäuble","Christian democracy",{m:.3,u:.8},"Economy",1942,"German Finance Minister of fiscal discipline"],
 ["Gerhard Schröder","Third Way",{v:-.3,depend:-.8},L,1944,"German Chancellor of labour-market reform"],
 ["Joschka Fischer","Green politics",{v:.4,f:.3,u:1},"Foreign affairs",1948,"Green Foreign Minister of Germany"],
 ["Olaf Scholz","Social democracy",{f:.6,v:-.2},L,1958,"German Social Democratic Chancellor"],
 ["Robert Habeck","Green social democracy",{f:.6,u:.9},"Environment",1969,"German Green Vice-Chancellor"],
 ["Christian Lindner","Classical liberalism",{x:.6},"Economy",1979,"German Free Democrat Finance Minister"],
 ["Sahra Wagenknecht","Left nationalism",{v:-1,u:-.5},L,1969,"German left-wing populist leader"],
 // Other world leaders
 ["David Ben-Gurion","Social democracy",{f:1,b:.6},L,1886,"Founding Prime Minister of Israel"],
 ["Yitzhak Rabin","Social democracy",{f:1,v:.2},L,1922,"Israeli Prime Minister of the Oslo Accords"],
 ["Benjamin Netanyahu","National conservatism",{p:.7,m:.5,f:1,v:.8},L,1949,"Prime Minister of Israel"],
 ["Anwar Sadat","Authoritarian developmentalism",{v:-.4,w:.6},L,1918,"Egyptian President who made peace with Israel"],
 ["Kofi Annan","Liberal internationalism",{a:.9},"Foreign affairs",1938,"UN Secretary-General and Nobel laureate"],
 ["Hugo Chávez","Left nationalism",{d:-.3,l:-.5,p:-.6},L,1954,"Venezuelan President of the Bolivarian Revolution"],
 ["Jair Bolsonaro","National conservatism",{m:.6,e:1,j:1},L,1955,"Former right-wing President of Brazil"],
 ["Claudia Sheinbaum","Left nationalism",{e:-.4,d:.6},L,1962,"President of Mexico"],
 ["Justin Trudeau","Progressive liberalism",{},L,1971,"Former Liberal Prime Minister of Canada"],
 ["Mark Carney","Civic liberalism",{e:-.3,k:.6},L,1965,"Prime Minister of Canada and former central banker"],
 ["Anthony Albanese","Social democracy",{},L,1963,"Labor Prime Minister of Australia"],
 ["Cyril Ramaphosa","Social democracy",{},L,1952,"President of South Africa"],
 ["Paul Kagame","Authoritarian developmentalism",{k:.8},L,1957,"President of Rwanda"],
 ["Mohammed bin Salman","Theocratic absolute monarchism",{r:-.4,k:.8,w:.6},L,1985,"Crown Prince and ruler of Saudi Arabia"],
 ["Alexander Lukashenko","Authoritarian developmentalism",{p:-.3,m:-.6,b:.4},L,1954,"Authoritarian President of Belarus"]
 ];
 for(const [name,base,patch,role,year,note] of rows){add(name,base,patch,role,year);if(typeof PERSON_NOTES_EXTRA==="undefined")globalThis.PERSON_NOTES_EXTRA={};PERSON_NOTES_EXTRA[name]=note}
}

// V34: well-known historical and contemporary figures for ideologies that lacked a recognisable match.
{const KEYS=[...ORIGINAL_KEYS,"x","u","a"];
 const add=(name,base,patch,role,year)=>{const b=CATALOG.find(x=>x.kind==="ideology"&&x.name===base);if(!b){console.warn("missing base",base);return}if(CATALOG.some(x=>x.kind==="person"&&x.name===name))return;const v={...b.vector,...patch};CATALOG.push({kind:"person",name,vector:Object.fromEntries(KEYS.filter(k=>Number.isFinite(v[k])).map(k=>[k,v[k]])),role,year})};
 const L="Political leadership";
 const rows=[
 ["Kim Jong Un","Stalinism",{},L,1984,"Hereditary Supreme Leader of North Korea",1],
 ["Nicolás Maduro","Centralised state socialism",{},L,1962,"Chávez's successor at the head of Venezuela's socialist government",1],
 ["Alexander Dugin","Global fascist imperialism",{},"Political philosophy",1962,"Russian neo-Eurasianist ideologue of imperial nationalism",1],
 ["Hibatullah Akhundzada","Clerical authoritarianism",{},L,1961,"Supreme leader of the Taliban's Islamic Emirate of Afghanistan",1],
 ["Charles III","Conservative environmentalism",{},"Head of state",1948,"British King and long-time environmental campaigner",1],
 ["Theresa May","One-nation conservatism",{},L,1956,"British Conservative Prime Minister (2016–2019)",1],
 ["Jordan Peterson","Traditional conservatism",{},"Philosophy",1962,"Canadian psychologist and conservative cultural commentator",1],
 ["JD Vance","National conservatism",{},L,1984,"US Vice President and national-conservative Republican",1],
 ["Dalai Lama","Pacifism",{},"Philosophy",1935,"Tibetan Buddhist leader and advocate of non-violence",1],
 ["Al Gore","Green liberalism",{u:.6,a:.7},L,1948,"US Vice President and climate campaigner",1],
 ["Yanis Varoufakis","Market socialism",{},L,1961,"Greek finance minister and left-wing economist",1],
 ["Mette Frederiksen","Communitarian social democracy",{},L,1977,"Danish Social Democratic Prime Minister with a strict migration policy",1],
 ["Guy Verhofstadt","Global federal liberalism",{},L,1953,"Belgian Prime Minister and campaigner for a federal Europe",1],
 ["Albert Einstein","Global federalism",{b:-.6},"Science",1879,"Physicist and advocate of world government and nuclear disarmament",0],
 ["Bertrand Russell","Pacifism",{},"Philosophy",1872,"British philosopher, pacifist and anti-nuclear campaigner",0]
 ];
 for(const [name,base,patch,role,year,note,alive] of rows){add(name,base,patch,role,year);if(typeof PERSON_NOTES_EXTRA==="undefined")globalThis.PERSON_NOTES_EXTRA={};PERSON_NOTES_EXTRA[name]=note;if(alive){const p=CATALOG.find(x=>x.kind==="person"&&x.name===name);if(p)p.living=true}}
 const strip=new Set(["Charles III","Dalai Lama"]);for(const p of CATALOG.filter(p=>strip.has(p.name)))p.excludeCabinet=true;
}

// Cabinet candidates are limited to people who held executive office: heads of state or government, ministers, rulers and the heads of executive international bodies.
{const NO_OFFICE=new Set(["Bernie Sanders","Sakamoto Ryōma","Barry Goldwater","Ron Paul","Eugene V. Debs","John McCain","Elizabeth Warren","Alexandria Ocasio-Cortez","Nigel Farage","Jeremy Corbyn","Jean Jaurès","Marine Le Pen","Kurt Schumacher","Sahra Wagenknecht"]);
 const OFFICE=new Set(["Shinzo Abe","Kaja Kallas","Václav Havel","Benjamin Franklin","Ludwig Erhard","Paul Volcker","Winston Churchill","Nelson Mandela","Margaret Thatcher","Charles de Gaulle","Dwight D. Eisenhower","Dag Hammarskjöld","Domingo F. Sarmiento","Cicero","Lorenzo de' Medici","Louis XIV","Joseph II","Frederick the Great","Henry Kissinger","Zbigniew Brzezinski","Altiero Spinelli","Jean Monnet","Robert Schuman","Simón Bolívar","Che Guevara","Napoleon Bonaparte","Catherine the Great","Peter the Great","Milan Rastislav Štefánik","Józef Piłsudski","Jacques Delors","Simone Veil","Ursula von der Leyen","Mario Draghi","Jan Masaryk","Madeleine Albright","Karel Schwarzenberg","Lech Wałęsa","Augustus","Marcus Aurelius","Cyrus the Great","Ashoka","Qin Shi Huang","Charlemagne","Charles IV, Holy Roman Emperor","George of Poděbrady","Akbar","Elizabeth I","Suleiman the Magnificent","Maria Theresa","Emperor Meiji","Queen Victoria","Genghis Khan","Oliver Cromwell","Maximilien Robespierre","Lajos Kossuth","Toussaint Louverture","Giuseppe Mazzini","Zhou Enlai","Liang Qichao","Aneurin Bevan","Gordon Brown","Gustav Stresemann","Wolfgang Schäuble","Joschka Fischer","Robert Habeck","Christian Lindner","Kofi Annan"]);
 for(const p of CATALOG.filter(p=>p.kind==="person"))p.executive=!p.excludeCabinet&&(OFFICE.has(p.name)||(["Political leadership","Head of state"].includes(p.role)&&!NO_OFFICE.has(p.name)));}

// Fields in which executive office holders actually served or are best known, beyond their main role. Used to decide whether a cabinet portfolio is their theme.
{const FIELDS={"Gro Harlem Brundtland":["Environment"],"Robert Habeck":["Environment","Economy"],"Mark Carney":["Economy","Environment"],"Emmanuel Macron":["Economy"],"Mario Draghi":["Economy"],"Jacques Delors":["Economy"],"Václav Klaus":["Economy"],"Andrej Babiš":["Economy"],"Hayato Ikeda":["Economy"],"Ludwig Erhard":["Economy"],"Wolfgang Schäuble":["Economy","Political philosophy"],"Margaret Thatcher":["Education"],"Thomas Jefferson":["Education","Technology"],"Benjamin Franklin":["Technology"],"Milan Rastislav Štefánik":["Technology"],"Toomas Hendrik Ilves":["Technology"],"Peter the Great":["Technology","Urban development"],"Winston Churchill":["Foreign affairs"],"Ursula von der Leyen":["Defence","Social affairs"],"Simone Veil":["Social affairs"],"Václav Havel":["Culture"],"Lennart Meri":["Culture"],"Lorenzo de' Medici":["Culture"],"Akbar":["Culture"],"Charles IV, Holy Roman Emperor":["Culture","Urban development"],"Pericles":["Urban development","Culture"],"Jacques Chirac":["Urban development"],"Boris Johnson":["Urban development"],"Kakuei Tanaka":["Urban development"],"Lee Kuan Yew":["Urban development","Economy"],"Napoleon Bonaparte":["Political philosophy","Defence"],"Cicero":["Political philosophy"],"Maximilien Robespierre":["Political philosophy"],"Robert Schuman":["Foreign affairs","Political philosophy"],"Jan Masaryk":["Foreign affairs"],"Kaja Kallas":["Foreign affairs"],"Shinzo Abe":["Foreign affairs"],"Joschka Fischer":["Foreign affairs"],"Kofi Annan":["Foreign affairs"],"Henry Kissinger":["Foreign affairs"],"Madeleine Albright":["Foreign affairs"],"Karel Schwarzenberg":["Foreign affairs"],"Charles de Gaulle":["Defence"],"Dwight D. Eisenhower":["Defence"],"Józef Piłsudski":["Defence"],"Nelson Mandela":["Social affairs"],"Lech Wałęsa":["Social affairs"],"Aneurin Bevan":["Social affairs"],"Domingo F. Sarmiento":["Education"],"Tomáš G. Masaryk":["Education","Political philosophy"],"Edvard Beneš":["Foreign affairs"],"Zhou Enlai":["Foreign affairs"],"Gustav Stresemann":["Foreign affairs"]};
 for(const p of CATALOG.filter(p=>p.kind==="person"))p.fields=[...new Set([p.cabinetRole||p.role,...(FIELDS[p.name]||[])])];}

// People alive at the time of writing are excluded from the historical timeline.
{const LIVING=new Set(["Mark Rutte","Gabriel Attal","Édouard Philippe","Junichiro Koizumi","Kaja Kallas","Petr Fiala","Donald Tusk","Francis Fukuyama","Angela Merkel","Tim Berners-Lee","Johan Norberg","Amartya Sen","Alex Karp","Wu Jinglian","Peter Singer","Naomi Klein","Robert Kagan","Tony Blair","Gro Harlem Brundtland","Václav Klaus","Emmanuel Macron","Thomas Piketty","Ursula von der Leyen","Mario Draghi","Volodymyr Zelenskyy","Pedro Sánchez","Keir Starmer","Friedrich Merz","Giorgia Meloni","Viktor Orbán","Javier Milei","Luiz Inácio Lula da Silva","Narendra Modi","Xi Jinping","Vladimir Putin","Bernie Sanders","Jacinda Ardern","Sanna Marin","Miloš Zeman","Joseph Stiglitz","Mariana Mazzucato","Noam Chomsky","Robert Putnam","Michael Sandel","Martha Nussbaum","Thomas Sowell","Steven Pinker","Václav Smil","Bjørn Lomborg","Greta Thunberg","Fareed Zakaria","Aung San Suu Kyi","Tsai Ing-wen","Lech Wałęsa","Jürgen Habermas","Ellen Johnson Sirleaf","Barack Obama","Joe Biden","Donald Trump","Recep Tayyip Erdoğan","Andrej Babiš","Petr Pavel","Zuzana Čaputová","Robert Fico","Fumio Kishida","Shigeru Ishiba","Sanae Takaichi","Moon Jae-in","Yoon Suk Yeol","Lee Jae-myung","Lai Ching-te","Mahathir Mohamad","Toomas Hendrik Ilves","Kristen Michal","Vaira Vīķe-Freiberga","Edgars Rinkēvičs","Vytautas Landsbergis","Dalia Grybauskaitė","Gitanas Nausėda","Bill Clinton","George W. Bush","Ron Paul","Elizabeth Warren","Alexandria Ocasio-Cortez","Gordon Brown","David Cameron","Boris Johnson","Nigel Farage","Jeremy Corbyn","Nicolas Sarkozy","François Hollande","Marine Le Pen","Jean-Luc Mélenchon","Gerhard Schröder","Joschka Fischer","Olaf Scholz","Robert Habeck","Christian Lindner","Sahra Wagenknecht","Benjamin Netanyahu","Jair Bolsonaro","Claudia Sheinbaum","Justin Trudeau","Mark Carney","Anthony Albanese","Cyril Ramaphosa","Paul Kagame","Mohammed bin Salman","Alexander Lukashenko"]);
 for(const p of CATALOG.filter(p=>p.kind==="person"))if(LIVING.has(p.name))p.living=true;}

// Personalities added from V29 on carry their birth year; for the historical timeline they are placed at their period of activity (about 45 years later).
for(const p of CATALOG.filter(p=>p.kind==="person"&&!PERSONS_BEFORE_V29.has(p.name)&&Number.isFinite(p.year)))p.refYear=p.year+45;

// V35: with whom essential supplies should be secured. Sector statements feed the overall sourcing axis and are kept separately,
// so that for example national food production can be combined with allied defence production.
const SOURCE_SECTORS=[["srcfood","food","Food","Staple foods should be produced at home even when reliable allies could supply them more cheaply.","Think of grain, basic protein and cooking oils, not luxury foods."],
 ["srcenergy","energy","Energy","Energy should be produced at home even when reliable allies could supply it more cheaply.","Think of electricity, gas and fuels."],
 ["srcdef","defindustry","Defence","Weapons and ammunition should be made at home even when reliable allies could supply them more cheaply.","Think of the equipment the armed forces need in a war."],
 ["srctech","criticaltech","Technology","Critical technology such as advanced chips should be made at home even when reliable allies could supply it more cheaply.","Think of chips, telecommunications networks and key software."]];
for(const [k,,name] of SOURCE_SECTORS)ALL_TRAITS[k]=[name+" supply","Whether this essential sector should be supplied by the country's own production or together with reliable allies."];
ALL_TRAITS.cmarket=["Common-market supply","Whether essential goods should be produced within a group of countries sharing a common market rather than obtained from allies outside it."];
ALL_TRAITS.allytariff=["Tariffs on allies","Whether tariffs protecting domestic industry are justified even against close allies."];
V26_QUESTIONS.push(...SOURCE_SECTORS.map(([k,,,question,help])=>({v17:true,trait:k,positive:true,question,help,answer:0,valuesYes:[{axis:"source1",value:3}],valuesNo:[{axis:"source0",value:3}]})),
 ...[["cmarket","For essential goods, a country should turn first to the members of its common market, ahead of even close allies outside it.","A common market is a group of countries that trade freely under shared rules, such as the European Union's single market. Picture a supplier inside the group and an equally reliable ally outside it. If your country is in no such group, imagine that it were."],
 ["allytariff","Tariffs to protect domestic industry are justified even against close allies.","Think of ordinary goods from a friendly country, not a rival."]].map(([k,question,help])=>({v17:true,trait:k,positive:true,question,help,answer:0,valuesYes:[{axis:k,value:3}],valuesNo:[]})));
// Trade doctrines: a separate model for autonomy within a common market, and positions on common-market supply and tariffs on allies (-1 to 1).
{const g=STRATEGY_MODELS.find(g=>g[0]==="Trade and strategic autonomy"),X={"Trusted-partner diversification":{cmarket:-1,allytariff:-.8},"Open trade with selective strategic resilience":{allytariff:-.7},"Market-first global openness":{allytariff:-1},"Protectionist industrial policy":{allytariff:1}};
 for(const m of g[2])if(X[m[0]])m[3]=X[m[0]];
 g[2].push(["Common-market strategic autonomy","Builds secure supplies of essential goods within a group of countries sharing a common market, reducing dependence even on allies outside it.",[.3,.7,.95,.95,.85,.7,.1,-.6],{cmarket:1},"cmarket"]);}

// V36: statements on gender and same-sex relationships also count towards the broad scales. Essentialism reads whether sex at birth or identity
// decides and whether gender roles are natural; the conservative scale distinguishes criminal law from personal moral disapproval.
ALL_TRAITS.ssmoral=["Moral view of same-sex relationships","Personal moral disapproval of same-sex relationships, separately from what the law should allow."];
V26_QUESTIONS.push({v17:true,trait:"ssmoral",positive:true,question:"Same-sex relationships are morally wrong, whatever the law says.",help:"Answer about your personal moral view. It does not mean that they should be illegal.",answer:0,valuesYes:[{axis:"ssmoral",value:3},{axis:"s1",value:2}],valuesNo:[{axis:"s0",value:2}]});
// Agree / disagree contributions. A widely rejected radical statement says a lot when agreed with and little when rejected.
const GENDER_SCALE_VALUES={
 "Same-sex relationships between consenting adults should be a criminal offence.":[[["s1",3]],[["s0",1]]],
 "Consenting adults should never face prosecution because of a same-sex relationship.":[[["s0",1]],[["s1",3]]],
 "Transgender women should be able to compete in women's sports categories.":[[["c0",2]],[["c1",2]]],
 "Women's sports categories should be reserved for people who were born female.":[[["c1",2]],[["c0",2]]],
 "Adults should be able to change their legally recognised gender without surgery.":[[["c0",2]],[["c1",2]]],
 "Some roles in family and public life are better reserved for men or for women because of natural differences.":[[["c1",3],["s1",3]],[["c0",1],["s0",1]]],
 "Women and men should have exactly the same legal rights and duties in every area of law, including family, property and inheritance.":[[["s0",1]],[["s1",3]]]
};
{const found=new Set();for(const q of [...TRAIT_QUESTIONS,...V17_QUESTIONS,...RESTORED_QUESTIONS]){const g=GENDER_SCALE_VALUES[q.question];if(!g||found.has(q))continue;found.add(q);
 q.valuesYes=[...q.valuesYes,...g[0].map(([axis,value])=>({axis,value}))];q.valuesNo=[...q.valuesNo,...g[1].map(([axis,value])=>({axis,value}))]}}
// Criminalisation separates authoritarian and theocratic models from democratic conservatism.
for(const f of Object.keys(FAMILY_TAG_ANCHORS))FAMILY_TAG_ANCHORS[f].sscrim=.05;
for(const [n,v] of Object.entries({"Theocratic absolute monarchism":.95,"Imperial theocratic monarchism":.95,"Clerical authoritarianism":.95,"National Socialism (Nazism)":.95,"Global fascist imperialism":.9,"Fascism":.85,"Stalinism":.9,"Military authoritarianism":.5,"Absolute monarchism":.6,"Traditional conservatism":.35,"Maoism":.6,"Social nationalism":.3}))MODEL_TAG_ANCHORS[n]={...(MODEL_TAG_ANCHORS[n]||{}),sscrim:v};

// V37: public administration, and resistance to dictatorship kept apart from the reform / revolution scale (which now assumes a democracy).
ALL_TRAITS.civilservice=["Civil service","Whether the state should rest on a permanent career civil service or on agencies with flexible, employer-style staffing."];
ALL_TRAITS.politappoint=["Senior officials","Whether an elected government should be free to replace senior officials or they should be protected from political replacement."];
ALL_TRAITS.overthrow=["Against dictatorship","Whether a regime without free elections should be broken with as a whole or changed through negotiation."];
V26_QUESTIONS.push(...[
 ["civilservice",true,"The state should be run mainly by a permanent civil service with secure posts and fixed pay grades.","The alternative is public bodies that hire on individual contracts and can set pay and dismiss staff more freely."],
 ["civilservice",false,"Much of public administration should be handed to specialised agencies that hire, pay and dismiss staff much like private employers.","Think of agencies with their own budgets and flexible contracts instead of fixed civil service grades."],
 ["politappoint",true,"An elected government should be free to replace senior officials with people who share its programme.","Think of the heads of ministry departments and state agencies, not ministers."],
 ["politappoint",false,"Senior officials should be chosen by open competition and keep their posts when the government changes.","Think of the heads of ministry departments and state agencies, not ministers."],
 ["overthrow",true,"A dictatorship that allows no free elections may rightly be overthrown as a whole rather than reformed from within.","Think of a regime that offers no legal way to replace those in power."],
 ["overthrow",false,"Even a dictatorship is better changed through negotiation and gradual reform than through revolution.","Think of a negotiated transition to free elections."]
].map(([k,positive,question,help])=>({v17:true,trait:k,positive,question,help,answer:0,valuesYes:positive?[{axis:k,value:3}]:[],valuesNo:positive?[]:[{axis:k,value:3}]})));
// V38: sector taxes, a separate tag under redistribution.
ALL_TRAITS.sectortax=["Sector taxes","Whether sectors with unusually high profits, such as banking or energy, should pay an extra tax or all companies the same rate."];
V26_QUESTIONS.push(...[
 [true,"Sectors with unusually high profits, such as banking or energy, should pay an extra tax on top of the normal tax on company profits.","This is often called a sector tax or windfall tax."],
 [false,"All companies should be taxed on their profits by the same rules, whatever sector they are in.","The alternative is a special extra tax for chosen sectors, such as banks or energy producers."]
].map(([positive,question,help])=>({v17:true,trait:"sectortax",positive,question,help,answer:0,valuesYes:positive?[{axis:"sectortax",value:3}]:[],valuesNo:positive?[]:[{axis:"sectortax",value:3}]})));
// V39: lowering tariffs outside security sectors, and whether weapons may be bought from allies at all.
ALL_TRAITS.tariffcut=["Tariffs outside security","Whether tariffs should be lowered on goods that do not affect security, accepting more competition for domestic producers."];
ALL_TRAITS.defallies=["Defence supplies","Whether weapons and ammunition may also come from allies, or only from the country's own production."];
V26_QUESTIONS.push(...[
 ["tariffcut","Tariffs should be lowered on goods that do not affect national security, even if some domestic producers lose business.","Think of clothing, furniture or household goods, as opposed to defence, energy, food or critical technology. If tariffs are set jointly by a customs union, answer for the union."],
 ["defallies","A country should make its weapons and ammunition itself and not rely on suppliers abroad, not even close allies.","Disagree if buying from allies is acceptable, for example alongside domestic production."]
].map(([k,question,help])=>({v17:true,trait:k,positive:true,question,help,answer:0,valuesYes:[{axis:k,value:3}],valuesNo:[]})));
{const g=STRATEGY_MODELS.find(g=>g[0]==="Trade and strategic autonomy"),X={"Open trade with selective strategic resilience":{tariffcut:1},"Protectionist industrial policy":{tariffcut:-1}};
 for(const m of g[2])if(X[m[0]])m[3]={...m[3],...X[m[0]]};}
// V40: tax breaks for investment and start-ups.
ALL_TRAITS.invrelief=["Investment tax breaks","Whether the tax system should favour investing, for example in start-ups, research or long-term saving."];
V26_QUESTIONS.push(...[
 [true,"The state should offer tax breaks that reward investing, for example in start-ups, research or long-term savings.","Think of tax relief for people who fund new firms, or for companies that spend on research."],
 [false,"The state should not use tax breaks to steer money into particular investments or start-ups; the same tax rules should apply to all.","Think of whether investors and new firms should get treatment that other taxpayers do not."]
].map(([positive,question,help])=>({v17:true,trait:"invrelief",positive,question,help,answer:0,valuesYes:positive?[{axis:"invrelief",value:3}]:[],valuesNo:positive?[]:[{axis:"invrelief",value:3}]})));
// V41: whether weapons bought abroad should come from the own union first or from any close ally.
ALL_TRAITS.defunion=["Defence within a union","Whether weapons bought abroad should come first from members of the same union rather than from any close ally."];
V26_QUESTIONS.push({v17:true,trait:"defunion",positive:true,question:"When weapons have to be bought abroad, members of the same union should come first, ahead of even close allies outside it.",help:"A union here means a group of countries with shared institutions and rules, such as the European Union. If your country is in no such group, imagine that it were.",answer:0,valuesYes:[{axis:"defunion",value:3}],valuesNo:[]});
// A clear wish to secure essential goods within a common market decides the trade doctrine; a clear preference for outside allies removes it.
const _strategyRankV36=strategyRank;
strategyRank=function(r,group){const list=_strategyRankV36(r,group);if(group[0]!=="Trade and strategic autonomy"||!list.length)return list;
 const name="Common-market strategic autonomy",c=r.bonus?.cmarket;if(!Number.isFinite(c))return list;const cm=2*c-1;if(cm<=-.3)return list.filter(m=>m.name!==name);
 const v=rawVectorFor(r),needs=["defindustry","criticaltech","energy","food"].map(k=>v[k]).filter(Number.isFinite),need=needs.length?needs.reduce((a,b)=>a+b,0)/needs.length:0;
 const own=list.find(m=>m.name===name);if(cm<.3||!own||need<=0||(v.source??0)>.2)return list;
 return [{...own,score:Math.max(own.score,list[0].score)},...list.filter(m=>m!==own)]};

// V42: traditions of moral reasoning and of international relations. They are separate from left and right: a utilitarian or a
// realist can be a liberal or a conservative. Each is read from its own statement and shown as a tag, with its main authors.
const TRADITIONS=[
 ["ethutil","moral","Utilitarian","Judge policies by the total well-being they produce.",["Jeremy Bentham","John Stuart Mill","Henry Sidgwick","Peter Singer"],
  "The right policy is the one that produces the most well-being overall, even if some people lose from it.","Think of adding up everyone’s gains and losses and choosing the option with the best total."],
 ["ethrawls","moral","Justice as fairness","Inequalities are acceptable when they help the worst-off.",["John Rawls","Ronald Dworkin","Amartya Sen"],
  "Economic inequalities are justified only if they also improve the position of the worst-off.","Imagine choosing the rules without knowing whether you will be born rich or poor."],
 ["ethrights","moral","Rights-based","Some rights may not be traded for a greater total benefit.",["Immanuel Kant","John Locke","Robert Nozick","Ronald Dworkin"],
  "Some individual rights must not be violated even if doing so would benefit many more people.","For example, punishing one innocent person to calm a crowd."],
 ["ethharm","moral","Harm principle","Adults may be restricted only to prevent harm to others.",["John Stuart Mill"],
  "The state may restrict an adult’s freedom only to prevent harm to others, never just for that person’s own good.","Think of rules on risky habits that mainly affect the person who chooses them."],
 ["ethtrad","moral","Tradition and community","Inherited institutions and shared ways of life carry wisdom.",["Edmund Burke","Michael Oakeshott","Roger Scruton","Alasdair MacIntyre","Charles Taylor"],
  "Long-standing institutions and customs hold practical wisdom that should usually outweigh abstract theories of the ideal society.","Think of reform that builds on what has worked, instead of designing society anew."],
 ["irreal","ir","Realism","States mainly pursue power and security.",["Thucydides","Niccolò Machiavelli","Hans Morgenthau","Kenneth Waltz","John Mearsheimer","Henry Kissinger"],
  "International politics is mainly a struggle for power and security, in which moral principles play only a small part.","Answer about how foreign policy works and has to be conducted."],
 ["irinst","ir","Liberal institutionalism","Institutions, law and trade can make cooperation last.",["Immanuel Kant","Robert Keohane","Joseph Nye"],
  "International institutions, law and trade can durably change how states behave and make conflict less likely.","Think of organisations and agreements that bind states over many years."],
 ["irconstr","ir","Constructivism in IR","Interests follow from ideas and identities, which can change.",["Alexander Wendt"],
  "What states want is shaped by their ideas and identities, so rivals can become partners as these change.","Think of former enemies that now see each other as friends."]];
for(const [k,,name,desc] of TRADITIONS)ALL_TRAITS[k]=[name,desc];
V26_QUESTIONS.push(...TRADITIONS.map(([k,,,,,question,help])=>({v17:true,trait:k,positive:true,question,help,answer:0,valuesYes:[{axis:k,value:3}],valuesNo:[]})));
{const KEYS=[...ORIGINAL_KEYS,"x","u","a"];
 const P=(name,base,patch,role,year,living)=>{const b=CATALOG.find(x=>x.kind==="ideology"&&x.name===base);if(!b){console.warn("missing base",base);return}if(CATALOG.some(x=>x.kind==="person"&&x.name===name))return;const v={...b.vector,...patch};CATALOG.push({kind:"person",name,role,year,living,vector:Object.fromEntries(KEYS.filter(k=>Number.isFinite(v[k])).map(k=>[k,v[k]]))})};
 P("Henry Sidgwick","Social liberalism",{t:1},"Utilitarian moral philosophy",1838);
 P("Ronald Dworkin","Egalitarian liberalism",{l:1},"Legal and political philosophy",1931);
 P("Alasdair MacIntyre","Communitarian social democracy",{s:.6,r:-.2},"Moral philosophy",1929);
 P("Charles Taylor","Communitarian social democracy",{i:.6},"Political philosophy",1931,true);
 P("Thucydides","Intergovernmental internationalism",{d:0,f:.5},"History of war and power",-460);
 P("Kenneth Waltz","Intergovernmental internationalism",{f:.4,v:-.5},"Structural realism",1924);
 P("John Mearsheimer","Intergovernmental internationalism",{f:.6,v:-.7,a:-.8},"Offensive realism",1947,true);
 P("Robert Keohane","Liberal internationalism",{},"Liberal institutionalism",1941,true);
 P("Alexander Wendt","Liberal internationalism",{c:-.6,a:.8},"Constructivist theory of international relations",1958,true);}

// V43: federalism inside a country, apart from how far the person wants to decentralise in general.
ALL_TRAITS.domfed=["Domestic federalism","Whether the country itself should be a federation, with regions holding their own constitutionally protected law-making powers."];
V26_QUESTIONS.push(...[
 [true,"A country should be a federation whose regions have their own parliaments and powers that the central government cannot take away.","Germany, the United States or Switzerland are organised this way. This is about the inside of one country, not a union of countries."],
 [false,"A country should remain a single state in which the national parliament has the final say over what regions may decide.","Regions can still be given many tasks, but the national parliament could change or take back their powers."]
].map(([positive,question,help])=>({v17:true,trait:"domfed",positive,question,help,answer:0,valuesYes:positive?[{axis:"domfed",value:3}]:[],valuesNo:positive?[]:[{axis:"domfed",value:3}]})));

// V44: what women's rights rest on. Two separate questions, because someone can see them as based on sex and still see no conflict with trans rights.
ALL_TRAITS.womensex=["Basis of women’s rights","Whether some rights and protections of women rest on biological sex rather than on gender identity."];
ALL_TRAITS.womenincl=["Women’s and trans rights","Whether giving trans women the same rights and access as other women takes anything away from other women."];
V26_QUESTIONS.push(...[
 ["womensex","Some rights and protections of women should be based on biological sex, not on gender identity.","Think of women’s shelters, prisons, changing rooms or quotas. Feminists themselves disagree about this."],
 ["womenincl","Other women lose nothing when transgender women have the same rights and access as they do.","Agree if you see no conflict between the two. Disagree if you think that some protections of women would be weakened."]
].map(([k,question,help])=>({v17:true,trait:k,positive:true,question,help,answer:0,valuesYes:[{axis:k,value:3}],valuesNo:[]})));

// V45: offensive and defensive realism. The answer names the branch only for people who hold a realist view at all.
ALL_TRAITS.irpower=["Power and security","Whether states become safer by gaining as much power as they can, or by keeping only enough to protect themselves."];
V26_QUESTIONS.push({v17:true,trait:"irpower",positive:true,question:"A state is safest when it gains as much power over its rivals as it can, not just enough to defend itself.",help:"Disagree if you think that seeking too much power alarms other states and makes them join forces against you.",answer:0,valuesYes:[{axis:"irpower",value:3}],valuesNo:[]});
const REALISM_BRANCHES={
 offensive:["Offensive realism","States seek as much power as they can, because nobody else guarantees their safety.",["John Mearsheimer"]],
 defensive:["Defensive realism","States seek enough security, because striving for dominance provokes others to balance against them.",["Kenneth Waltz","Robert Jervis","Stephen Walt"]]};
{const base=CATALOG.find(x=>x.kind==="person"&&x.name==="Kenneth Waltz");
 if(base)for(const [name,role,year] of [["Robert Jervis","Defensive realism and the security dilemma",1940],["Stephen Walt","Defensive realism and the balance of threat",1955]])
  if(!CATALOG.some(x=>x.kind==="person"&&x.name===name))CATALOG.push({kind:"person",name,role,year,living:name==="Stephen Walt",vector:{...base.vector}});}

// V46: every tradition gets a second, opposite statement, so that agreeing with everything does not count as support and the traditions can be ranked.
V26_QUESTIONS.push(...[
 ["ethutil","A policy can be wrong even when it brings the greatest total benefit to society.","Think of a policy that helps most people but treats a few of them unfairly."],
 ["ethrawls","Large economic inequalities can be fair even if they do nothing for the worst-off.","Think of wealth gained in fair competition that does not help the poorest."],
 ["ethrights","In extreme cases, one person’s basic rights may be violated if this benefits many more people.","For example, detaining an innocent person to prevent a riot."],
 ["ethharm","The state may stop adults from harming themselves, even when nobody else is affected.","Think of bans or fines for risks that people take only with their own health."],
 ["ethtrad","A long tradition is no reason in itself to keep an institution or a custom.","Agree if every institution should have to justify itself by today’s reasons."],
 ["irreal","Moral principles and shared rules shape international politics at least as much as power does.","Think of whether states hold back for reasons other than fear or interest."],
 ["irinst","International institutions and treaties change little, because states follow them only while it suits them.","Think of what happens when a strong state no longer likes an agreement."],
 ["irconstr","What states want follows mainly from their geography and military strength, not from their ideas or identity.","Think of whether a country’s goals would stay the same if its people and leaders saw the world differently."],
 ["irpower","A state that seeks too much power makes itself less safe, because others join forces against it.","Think of coalitions formed to stop a country that was becoming dominant."]
].map(([k,question,help])=>({v17:true,trait:k,positive:false,question,help,answer:0,valuesYes:[],valuesNo:[{axis:k,value:3}]})));

// V46: the remaining large schools of international relations.
{const MORE=[
 ["irengl","ir","English School","States form a society held together by shared rules, even without a world government.",["Hedley Bull","Martin Wight"],
  "Even without a world government, states form a society with common rules, such as respect for sovereignty and diplomacy.","Think of rules that nearly all states accept, even when nobody can enforce them.",
  "There is no real society of states, only separate countries that cooperate when it happens to suit them.","Agree if you think that talk of an international community has little behind it."],
 ["irmarx","ir","Marxism and dependency theory","The world economy divides countries into a rich core and a dependent periphery.",["Karl Marx","Vladimir Lenin","Immanuel Wallerstein","Robert W. Cox"],
  "Rich countries stay rich partly because the world economy keeps poorer countries dependent on them.","Think of poorer countries that export raw materials and buy back expensive finished goods.",
  "Poorer countries fall behind mainly because of their own institutions and policies, not because of the world economy.","Think of corruption, courts and schooling, as opposed to trade rules and foreign investors."],
 ["irfem","ir","Feminist IR","World politics looks different once the roles of women and men are taken into account.",["Cynthia Enloe","J. Ann Tickner"],
  "War, diplomacy and the world economy cannot be properly understood without looking at the different roles of women and men.","Think of who fights, who negotiates peace and who does unpaid or low-paid work.",
  "Differences between women and men explain very little about war and diplomacy.","This is about explaining world politics, not about whether women should have equal rights."]];
 for(const [k,g,name,desc,people,yes,yesHelp,no,noHelp] of MORE){TRADITIONS.push([k,g,name,desc,people,yes,yesHelp]);ALL_TRAITS[k]=[name,desc];
  V26_QUESTIONS.push({v17:true,trait:k,positive:true,question:yes,help:yesHelp,answer:0,valuesYes:[{axis:k,value:3}],valuesNo:[]},{v17:true,trait:k,positive:false,question:no,help:noHelp,answer:0,valuesYes:[],valuesNo:[{axis:k,value:3}]});}
 const KEYS=[...ORIGINAL_KEYS,"x","u","a"];
 const P=(name,base,patch,role,year,living)=>{const b=CATALOG.find(x=>x.kind==="ideology"&&x.name===base);if(!b){console.warn("missing base",base);return}if(CATALOG.some(x=>x.kind==="person"&&x.name===name))return;const v={...b.vector,...patch};CATALOG.push({kind:"person",name,role,year,living,vector:Object.fromEntries(KEYS.filter(k=>Number.isFinite(v[k])).map(k=>[k,v[k]]))})};
 P("Hedley Bull","Intergovernmental internationalism",{},"Theorist of the society of states",1932);
 P("Martin Wight","Intergovernmental internationalism",{s:.3,r:-.2},"Theorist of international society",1913);
 P("Immanuel Wallerstein","Democratic socialism",{b:-.7},"World-systems theory",1930);
 P("Robert W. Cox","Democratic socialism",{b:-.5},"Critical theory of world order",1926);
 P("Cynthia Enloe","Democratic socialism",{p:-.1,m:-.5,s:-.8,c:-.8,f:-.7},"Feminist scholar of militarism and world politics",1938,true);
 P("J. Ann Tickner","Democratic socialism",{p:.1,m:-.4,s:-.7,c:-.7,f:-.5},"Feminist theory of international relations",1937,true);}
