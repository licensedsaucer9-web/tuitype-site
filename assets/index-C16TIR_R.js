(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Ko="\\t\\n\\v\\f\\r \\x1c-\\x1f\\x85\\xa0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000",Qe=n=>Array.from(n);function lt(n){const e=Math.floor(n),t=n-e;return t<.5?e:t>.5?e+1:e%2===0?e:e+1}function yo(n,e){const t=Array.from(n),s=Array.from(e);for(let i=0;i<Math.min(t.length,s.length);i++){const r=t[i].codePointAt(0)-s[i].codePointAt(0);if(r)return r}return t.length-s.length}const Jl="",Oc="ok",En="bad",Mc="fixed",Lc="old",Be="back",wo=5,im=.25,rm={ä:"a",ö:"o",ü:"u",Ä:"A",Ö:"O",Ü:"U",ß:"s"};function om(n,e,t=!1){return n===e||t&&rm[e]===n}class Yl{text;startPos;pos;marks;typed=new Map;retry=new Set;keystrokes=0;correct=0;errors=0;backspaces=0;uncorrected=0;active=0;firstWall=null;events=[];germanFree=!1;intervalSum=0;intervalCount=0;first=null;last=null;wallClock;constructor(e,t=0,s=()=>Date.now()/1e3){this.wallClock=s,this.text=typeof e=="string"?Qe(e):e,this.startPos=this.pos=t,this.marks=[...Array(t).fill(Lc),...Array(this.text.length-t).fill(Jl)]}get done(){return this.pos>=this.text.length}get typicalInterval(){return this.intervalCount?this.intervalSum/this.intervalCount:im}paused(e){return this.last!==null&&e-this.last>wo}clockMs(e){return this.first===null?0:lt((e-this.first)*1e3)}tick(e){this.first===null&&(this.first=e,this.firstWall=this.wallClock());let t=null;return this.last!==null&&(t=e-this.last,t<=wo?(this.active+=t,this.intervalSum+=t,this.intervalCount+=1):this.active+=this.typicalInterval),this.last=e,[lt((e-this.first)*1e3),t===null?null:lt(t*1e3)]}type(e,t){if(this.done)return;const[s,i]=this.tick(t);this.keystrokes+=1;const r=this.text[this.pos];let a;om(e,r,this.germanFree)?(this.correct+=1,a=this.retry.has(this.pos)?Mc:Oc):(a=En,this.errors+=1,this.uncorrected+=1),this.marks[this.pos]=a,this.typed.set(this.pos,e),this.events.push([s,i,this.pos,r,e,a]),this.pos+=1}backspace(e){if(this.pos===0)return;const[t,s]=this.tick(e);this.pos-=1,this.backspaces+=1,this.marks[this.pos]===En&&(this.retry.add(this.pos),this.uncorrected-=1);const i=this.typed.get(this.pos)??null;this.typed.delete(this.pos),this.events.push([t,s,this.pos,this.text[this.pos],i,Be]),this.marks[this.pos]=Jl}get wpm(){return this.active>=1?this.keystrokes/5/(this.active/60):0}get netWpm(){return this.active>=1?Math.max(this.keystrokes-this.uncorrected,0)/5/(this.active/60):0}get accuracy(){return this.keystrokes?100*this.correct/this.keystrokes:100}}const Si=5e3,am=1e3,Fc=10,mi=50,lm=400,hm=250,cm=3;function Qo(n,e){let t=n.get(e);return t||n.set(e,t=[0,0,0,0]),t}const Ss=n=>n!==null&&n<=Si;function um(n){const e=new Map;for(const[,t,,s,,i]of n){if(i===Be)continue;const r=Qo(e,s);r[0]+=1,r[1]+=i==="bad"?1:0,Ss(t)&&(r[2]+=1,r[3]+=t)}return e}function dm(n){const e=new Map;for(const t of n)if(t[5]==="bad"){const s=JSON.stringify([t[3],t[4]]);e.set(s,(e.get(s)??0)+1)}return e}function fm(n){const e=new Map;let t=null;for(const s of n){if(s[5]!==Be&&t!==null&&t[5]!==Be&&s[2]===t[2]+1){const i=Qo(e,t[3]+s[3]);i[0]+=1,i[1]+=s[5]==="bad"?1:0,Ss(s[1])&&(i[2]+=1,i[3]+=s[1])}t=s}return e}const mm=/^[^\p{L}\p{N}_]+|[^\p{L}\p{N}_]+$/gu;function pm(n){const e=new Map;let t=[],s=!0;const i=()=>{if(t.length&&s){const r=t.map(a=>a[3]).join("").toLowerCase().replace(mm,"");if(Qe(r).length>=cm){const a=Qo(e,r);a[0]+=1,a[1]+=t.some(l=>l[5]==="bad")?1:0;for(const l of t.slice(1))Ss(l[1])&&(a[2]+=1,a[3]+=l[1])}}t=[]};for(const r of n)r[5]!==Be&&(r[3]===" "||r[3]===`
`?(i(),s=!0):t.length&&r[2]!==t[t.length-1][2]+1?(i(),s=!1,t=[r]):t.push(r));return i(),e}function gm(n){const e=new Map;for(const t of n)if(t[5]!==Be&&Ss(t[1])){const s=Math.floor(t[1]/Fc);e.set(s,(e.get(s)??0)+1)}return e}function ym(n){const e=n.filter(t=>t[5]!==Be&&Ss(t[1])).map(t=>t[1]);return e.length?e.reduce((t,s)=>t+s,0)/e.length:hm}function wm(n,e,t){const s=ym(n),i=new Map;for(const r of n){if(r[5]===Be)continue;const a=Math.floor(e+r[0]/1e3+t),l=Math.floor(a/86400),c=a-l*86400,d=`${((l+3)%7+7)%7},${Math.floor(c/3600)}`;let m=i.get(d);m||i.set(d,m=[0,0,0]),m[0]+=1,m[1]+=r[5]==="bad"?1:0,r[1]!==null&&(m[2]+=r[1]<=Si?r[1]:s)}return i}const _o=["longest_clean_run","peak_burst_wpm","backspace_runs","runs_fixing_error","needless_runs","run_chars","overshoot_sum","overshoot_n","notice_ms_sum","notice_n","hesitations","breaks","fixed"];function _m(n){const e=Object.fromEntries(_o.map(d=>[d,0])),t=new Map,s=new Map;let i=null,r=0,a=[],l=0;const c=()=>{if(i!==null){if(e.backspace_runs+=1,i.erased.length){const d=Math.min(...i.erased);e.runs_fixing_error+=1,e.overshoot_sum+=i.cursor-d-1,e.overshoot_n+=1,e.notice_ms_sum+=i.firstT-s.get(d),e.notice_n+=1}else e.needless_runs+=1;i=null}};for(const[d,m,g,,,_]of n){if(_===Be){i===null&&(i={cursor:g+1,erased:[],firstT:d}),e.run_chars+=1,t.has(g)&&(i.erased.push(g),t.delete(g));continue}if(c(),m!==null&&(e.hesitations+=m>=am&&m<=Si?1:0,e.breaks+=m>Si?1:0),_==="bad"?(t.set(g,d),s.set(g,d),r=0):(r+=1,e.longest_clean_run=Math.max(e.longest_clean_run,r),e.fixed+=_==="fixed"?1:0),a.push(d),a.length>mi&&a.shift(),a.length===mi&&a[a.length-1]>a[0]){const A=mi/5/((a[a.length-1]-a[0])/6e4);A<=lm&&(l=Math.max(l,A))}}return c(),e.peak_burst_wpm=l,e}function Bc(n,e,t){return{chars:um(n),confusions:dm(n),bigrams:fm(n),words:pm(n),buckets:wm(n,e,t),intervals:gm(n),flow:_m(n)}}const Uc=2e3,Yi=["chars","confusions","bigrams","words","buckets","intervals","flow"];async function jc(n,e){const t=e.writable.getWriter();return t.write(n),t.close(),new Uint8Array(await new Response(e.readable).arrayBuffer())}async function $c(n){return jc(new TextEncoder().encode(JSON.stringify(n)),new CompressionStream("deflate"))}async function vm(n){return JSON.parse(new TextDecoder().decode(await jc(n,new DecompressionStream("deflate"))))}async function Im(n,e=Uc){const t=[];for(let s=0;s<n.length;s+=e){const i=n.slice(s,s+e);t.push({from:s,count:i.length,data:await $c(i)})}return t}const Gr=n=>[...n].sort((e,t)=>yo(e[0],t[0]));function qc(n){return{chars:Gr(n.chars).map(([e,t])=>[e,...t]),confusions:[...n.confusions.keys()].map(e=>JSON.parse(e)).sort((e,t)=>yo(e[0],t[0])||yo(e[1]??"",t[1]??"")).map(([e,t])=>[e,t,n.confusions.get(JSON.stringify([e,t]))]),bigrams:Gr(n.bigrams).map(([e,t])=>[e,...t]),words:Gr(n.words).map(([e,t])=>[e,...t]),buckets:[...n.buckets].map(([e,t])=>[...e.split(",").map(Number),t[0],t[1],lt(t[2])]).sort((e,t)=>e[0]-t[0]||e[1]-t[1]),intervals:[...n.intervals].sort((e,t)=>e[0]-t[0]).map(([e,t])=>[e,t]),flow:n.flow}}async function bm(n){const e={};for(const t of Yi)e[t]=await vm(n[t]);return e}async function Hc(n,e){const t={books:0,positions:0,sessions:0};for(const[i,r]of await e.listBooks()){let a=await n.getBook(i);if(!a&&r.textSha1){const l=(await n.books()).find(c=>c.textSha1===r.textSha1&&c.syncedVersion===void 0&&c.id!==i);l&&(await n.renameBook(l.id,i),a=await n.getBook(i))}a?r.updatedAt>a.updatedAt?(await n.putBook({...a,...r,id:i,textSha1:r.textSha1??a.textSha1,syncedVersion:r.updatedAt}),t.books+=1):await n.putBook({...a,syncedVersion:r.updatedAt}):(await n.putBook({id:i,...r,syncedVersion:r.updatedAt}),t.books+=1)}for(const[i,r]of await e.listPositions()){if(!await n.getBook(i))continue;const a=await n.getPosition(i);!a||r.updatedAt>a.updatedAt?(await n.putPosition({bookId:i,...r,syncedVersion:r.updatedAt}),t.positions+=1):await n.putPosition({...a,syncedVersion:r.updatedAt})}const s=new Map((await n.sessions()).map(i=>[i.uid,i]));for(const[i,r]of await e.listSessions()){const a=s.get(i);if(a){a.synced||await n.putSession({...a,synced:!0});continue}const l=await e.getAggregates(i);!l||!Yi.every(c=>c in l)||(await n.getBook(r.bookId)||await n.putBook({id:r.bookId,title:"(unknown book)",author:null,pages:null,textSha1:r.textSha1,updatedAt:0,syncedVersion:0}),await n.putSession({...r,uid:i,aggregates:await bm(l),synced:!0,remote:!0}),t.sessions+=1)}return t}async function Tm(n,e){const t={books:0,positions:0,sessions:0};for(const s of await n.books()){if(s.syncedVersion!==void 0&&s.syncedVersion>=s.updatedAt)continue;const{id:i,syncedVersion:r,...a}=s;await e.putBook(i,a),await n.putBook({...s,syncedVersion:s.updatedAt}),t.books+=1}for(const s of await n.positions()){if(s.syncedVersion!==void 0&&s.syncedVersion>=s.updatedAt)continue;const{bookId:i,syncedVersion:r,...a}=s;await e.putPosition(i,a),await n.putPosition({...s,syncedVersion:s.updatedAt}),t.positions+=1}for(const s of(await n.sessions()).sort((i,r)=>i.startedAt-r.startedAt)){if(s.synced||s.remote||!s.aggregates)continue;const{uid:i,aggregates:r,synced:a,remote:l,...c}=s,d={};for(const m of Yi)d[m]=await $c(r[m]);c.tzOffset||=0,await e.putSession(i,c,d,await Im(await n.events(i))),await n.putSession({...s,synced:!0}),t.sessions+=1}return t}async function Em(n,e){return{pulled:await Hc(n,e),pushed:await Tm(n,e)}}const Am=40;function Xi(n,e,t){if(!e)return 0;const s=Qe(n);let i=e.pos;if(e.textSha1!==t&&e.before){const r=n.indexOf(e.before);r>=0&&(i=Qe(n.slice(0,r)).length+Qe(e.before).length)}return i>0&&i<s.length?i:0}function km(n,e){return Qe(n).slice(Math.max(0,e-Am),e).join("")}function Wc(n){const e=[...n].sort((c,d)=>c.startedAt-d.startedAt||(c.uid<d.uid?-1:c.uid>d.uid?1:0));let t=e.length-1;for(;t>=0&&!e[t].finished;)t--;if(t<0)return null;let s=t;for(;s>0&&e[s].startPos!==0&&!e[s-1].finished;)s--;const i=e.slice(s,t+1),r=c=>i.reduce((d,m)=>d+c(m),0),{startedAt:a,tzOffset:l}=e[t];return{startedAt:a,tzOffset:l,activeSeconds:r(c=>c.activeSeconds),keystrokes:r(c=>c.keystrokes),correct:r(c=>c.correct)}}function Sm(n,e,t){return t&&(!n||n>=e)?null:Math.floor(100*n/e)}async function Rm(n,e){const t=await n.getPosition(e.bookId);!e.keystrokes&&t&&Xi(e.text,t,e.sha1)===e.pos||await n.putPosition({bookId:e.bookId,pos:e.pos,textSha1:e.sha1,before:km(e.text,e.pos),updatedAt:Date.now()/1e3,deviceId:await n.deviceId()})}async function Pm(n,e,t,s){await Hc(n,e);const i=await n.getPosition(t);return i&&i.updatedAt>s?i:void 0}const Xl=`Bartleby, The Scrivener

A STORY OF WALL-STREET.

by Herman Melville




I am a rather elderly man. The nature of my avocations for the last
thirty years has brought me into more than ordinary contact with what
would seem an interesting and somewhat singular set of men, of whom as
yet nothing that I know of has ever been written:—I mean the
law-copyists or scriveners. I have known very many of them,
professionally and privately, and if I pleased, could relate divers
histories, at which good-natured gentlemen might smile, and sentimental
souls might weep. But I waive the biographies of all other scriveners
for a few passages in the life of Bartleby, who was a scrivener of the
strangest I ever saw or heard of. While of other law-copyists I might
write the complete life, of Bartleby nothing of that sort can be done.
I believe that no materials exist for a full and satisfactory biography
of this man. It is an irreparable loss to literature. Bartleby was one
of those beings of whom nothing is ascertainable, except from the
original sources, and in his case those are very small. What my own
astonished eyes saw of Bartleby, _that_ is all I know of him, except,
indeed, one vague report which will appear in the sequel.

Ere introducing the scrivener, as he first appeared to me, it is fit I
make some mention of myself, my employés, my business, my chambers, and
general surroundings; because some such description is indispensable to
an adequate understanding of the chief character about to be presented.

Imprimis: I am a man who, from his youth upwards, has been filled with
a profound conviction that the easiest way of life is the best. Hence,
though I belong to a profession proverbially energetic and nervous,
even to turbulence, at times, yet nothing of that sort have I ever
suffered to invade my peace. I am one of those unambitious lawyers who
never addresses a jury, or in any way draws down public applause; but
in the cool tranquility of a snug retreat, do a snug business among
rich men’s bonds and mortgages and title-deeds. All who know me,
consider me an eminently _safe_ man. The late John Jacob Astor, a
personage little given to poetic enthusiasm, had no hesitation in
pronouncing my first grand point to be prudence; my next, method. I do
not speak it in vanity, but simply record the fact, that I was not
unemployed in my profession by the late John Jacob Astor; a name which,
I admit, I love to repeat, for it hath a rounded and orbicular sound to
it, and rings like unto bullion. I will freely add, that I was not
insensible to the late John Jacob Astor’s good opinion.

Some time prior to the period at which this little history begins, my
avocations had been largely increased. The good old office, now extinct
in the State of New York, of a Master in Chancery, had been conferred
upon me. It was not a very arduous office, but very pleasantly
remunerative. I seldom lose my temper; much more seldom indulge in
dangerous indignation at wrongs and outrages; but I must be permitted
to be rash here and declare, that I consider the sudden and violent
abrogation of the office of Master in Chancery, by the new
Constitution, as a—premature act; inasmuch as I had counted upon a
life-lease of the profits, whereas I only received those of a few short
years. But this is by the way.

My chambers were up stairs at No.—Wall-street. At one end they looked
upon the white wall of the interior of a spacious sky-light shaft,
penetrating the building from top to bottom. This view might have been
considered rather tame than otherwise, deficient in what landscape
painters call “life.” But if so, the view from the other end of my
chambers offered, at least, a contrast, if nothing more. In that
direction my windows commanded an unobstructed view of a lofty brick
wall, black by age and everlasting shade; which wall required no
spy-glass to bring out its lurking beauties, but for the benefit of all
near-sighted spectators, was pushed up to within ten feet of my window
panes. Owing to the great height of the surrounding buildings, and my
chambers being on the second floor, the interval between this wall and
mine not a little resembled a huge square cistern.

At the period just preceding the advent of Bartleby, I had two persons
as copyists in my employment, and a promising lad as an office-boy.
First, Turkey; second, Nippers; third, Ginger Nut. These may seem
names, the like of which are not usually found in the Directory. In
truth they were nicknames, mutually conferred upon each other by my
three clerks, and were deemed expressive of their respective persons or
characters. Turkey was a short, pursy Englishman of about my own age,
that is, somewhere not far from sixty. In the morning, one might say,
his face was of a fine florid hue, but after twelve o’clock,
meridian—his dinner hour—it blazed like a grate full of Christmas
coals; and continued blazing—but, as it were, with a gradual wane—till
6 o’clock, P.M. or thereabouts, after which I saw no more of the
proprietor of the face, which gaining its meridian with the sun, seemed
to set with it, to rise, culminate, and decline the following day, with
the like regularity and undiminished glory. There are many singular
coincidences I have known in the course of my life, not the least among
which was the fact, that exactly when Turkey displayed his fullest
beams from his red and radiant countenance, just then, too, at that
critical moment, began the daily period when I considered his business
capacities as seriously disturbed for the remainder of the twenty-four
hours. Not that he was absolutely idle, or averse to business then; far
from it. The difficulty was, he was apt to be altogether too energetic.
There was a strange, inflamed, flurried, flighty recklessness of
activity about him. He would be incautious in dipping his pen into his
inkstand. All his blots upon my documents, were dropped there after
twelve o’clock, meridian. Indeed, not only would he be reckless and
sadly given to making blots in the afternoon, but some days he went
further, and was rather noisy. At such times, too, his face flamed with
augmented blazonry, as if cannel coal had been heaped on anthracite. He
made an unpleasant racket with his chair; spilled his sand-box; in
mending his pens, impatiently split them all to pieces, and threw them
on the floor in a sudden passion; stood up and leaned over his table,
boxing his papers about in a most indecorous manner, very sad to behold
in an elderly man like him. Nevertheless, as he was in many ways a most
valuable person to me, and all the time before twelve o’clock,
meridian, was the quickest, steadiest creature too, accomplishing a
great deal of work in a style not easy to be matched—for these reasons,
I was willing to overlook his eccentricities, though indeed,
occasionally, I remonstrated with him. I did this very gently, however,
because, though the civilest, nay, the blandest and most reverential of
men in the morning, yet in the afternoon he was disposed, upon
provocation, to be slightly rash with his tongue, in fact, insolent.
Now, valuing his morning services as I did, and resolved not to lose
them; yet, at the same time made uncomfortable by his inflamed ways
after twelve o’clock; and being a man of peace, unwilling by my
admonitions to call forth unseemly retorts from him; I took upon me,
one Saturday noon (he was always worse on Saturdays), to hint to him,
very kindly, that perhaps now that he was growing old, it might be well
to abridge his labors; in short, he need not come to my chambers after
twelve o’clock, but, dinner over, had best go home to his lodgings and
rest himself till teatime. But no; he insisted upon his afternoon
devotions. His countenance became intolerably fervid, as he
oratorically assured me—gesticulating with a long ruler at the other
end of the room—that if his services in the morning were useful, how
indispensable, then, in the afternoon?

“With submission, sir,” said Turkey on this occasion, “I consider
myself your right-hand man. In the morning I but marshal and deploy my
columns; but in the afternoon I put myself at their head, and gallantly
charge the foe, thus!”—and he made a violent thrust with the ruler.

“But the blots, Turkey,” intimated I.

“True,—but, with submission, sir, behold these hairs! I am getting old.
Surely, sir, a blot or two of a warm afternoon is not to be severely
urged against gray hairs. Old age—even if it blot the page—is
honorable. With submission, sir, we _both_ are getting old.”

This appeal to my fellow-feeling was hardly to be resisted. At all
events, I saw that go he would not. So I made up my mind to let him
stay, resolving, nevertheless, to see to it, that during the afternoon
he had to do with my less important papers.

Nippers, the second on my list, was a whiskered, sallow, and, upon the
whole, rather piratical-looking young man of about five and twenty. I
always deemed him the victim of two evil powers—ambition and
indigestion. The ambition was evinced by a certain impatience of the
duties of a mere copyist, an unwarrantable usurpation of strictly
professional affairs, such as the original drawing up of legal
documents. The indigestion seemed betokened in an occasional nervous
testiness and grinning irritability, causing the teeth to audibly grind
together over mistakes committed in copying; unnecessary maledictions,
hissed, rather than spoken, in the heat of business; and especially by
a continual discontent with the height of the table where he worked.
Though of a very ingenious mechanical turn, Nippers could never get
this table to suit him. He put chips under it, blocks of various sorts,
bits of pasteboard, and at last went so far as to attempt an exquisite
adjustment by final pieces of folded blotting paper. But no invention
would answer. If, for the sake of easing his back, he brought the table
lid at a sharp angle well up towards his chin, and wrote there like a
man using the steep roof of a Dutch house for his desk:—then he
declared that it stopped the circulation in his arms. If now he lowered
the table to his waistbands, and stooped over it in writing, then there
was a sore aching in his back. In short, the truth of the matter was,
Nippers knew not what he wanted. Or, if he wanted any thing, it was to
be rid of a scrivener’s table altogether. Among the manifestations of
his diseased ambition was a fondness he had for receiving visits from
certain ambiguous-looking fellows in seedy coats, whom he called his
clients. Indeed I was aware that not only was he, at times,
considerable of a ward-politician, but he occasionally did a little
business at the Justices’ courts, and was not unknown on the steps of
the Tombs. I have good reason to believe, however, that one individual
who called upon him at my chambers, and who, with a grand air, he
insisted was his client, was no other than a dun, and the alleged
title-deed, a bill. But with all his failings, and the annoyances he
caused me, Nippers, like his compatriot Turkey, was a very useful man
to me; wrote a neat, swift hand; and, when he chose, was not deficient
in a gentlemanly sort of deportment. Added to this, he always dressed
in a gentlemanly sort of way; and so, incidentally, reflected credit
upon my chambers. Whereas with respect to Turkey, I had much ado to
keep him from being a reproach to me. His clothes were apt to look oily
and smell of eating-houses. He wore his pantaloons very loose and baggy
in summer. His coats were execrable; his hat not to be handled. But
while the hat was a thing of indifference to me, inasmuch as his
natural civility and deference, as a dependent Englishman, always led
him to doff it the moment he entered the room, yet his coat was another
matter. Concerning his coats, I reasoned with him; but with no effect.
The truth was, I suppose, that a man of so small an income, could not
afford to sport such a lustrous face and a lustrous coat at one and the
same time. As Nippers once observed, Turkey’s money went chiefly for
red ink. One winter day I presented Turkey with a highly-respectable
looking coat of my own, a padded gray coat, of a most comfortable
warmth, and which buttoned straight up from the knee to the neck. I
thought Turkey would appreciate the favor, and abate his rashness and
obstreperousness of afternoons. But no. I verily believe that buttoning
himself up in so downy and blanket-like a coat had a pernicious effect
upon him; upon the same principle that too much oats are bad for
horses. In fact, precisely as a rash, restive horse is said to feel his
oats, so Turkey felt his coat. It made him insolent. He was a man whom
prosperity harmed.

Though concerning the self-indulgent habits of Turkey I had my own
private surmises, yet touching Nippers I was well persuaded that
whatever might be his faults in other respects, he was, at least, a
temperate young man. But indeed, nature herself seemed to have been his
vintner, and at his birth charged him so thoroughly with an irritable,
brandy-like disposition, that all subsequent potations were needless.
When I consider how, amid the stillness of my chambers, Nippers would
sometimes impatiently rise from his seat, and stooping over his table,
spread his arms wide apart, seize the whole desk, and move it, and jerk
it, with a grim, grinding motion on the floor, as if the table were a
perverse voluntary agent, intent on thwarting and vexing him; I plainly
perceive that for Nippers, brandy and water were altogether
superfluous.

It was fortunate for me that, owing to its peculiar
cause—indigestion—the irritability and consequent nervousness of
Nippers, were mainly observable in the morning, while in the afternoon
he was comparatively mild. So that Turkey’s paroxysms only coming on
about twelve o’clock, I never had to do with their eccentricities at
one time. Their fits relieved each other like guards. When Nippers’ was
on, Turkey’s was off; and _vice versa_. This was a good natural
arrangement under the circumstances.

Ginger Nut, the third on my list, was a lad some twelve years old. His
father was a carman, ambitious of seeing his son on the bench instead
of a cart, before he died. So he sent him to my office as student at
law, errand boy, and cleaner and sweeper, at the rate of one dollar a
week. He had a little desk to himself, but he did not use it much. Upon
inspection, the drawer exhibited a great array of the shells of various
sorts of nuts. Indeed, to this quick-witted youth the whole noble
science of the law was contained in a nut-shell. Not the least among
the employments of Ginger Nut, as well as one which he discharged with
the most alacrity, was his duty as cake and apple purveyor for Turkey
and Nippers. Copying law papers being proverbially dry, husky sort of
business, my two scriveners were fain to moisten their mouths very
often with Spitzenbergs to be had at the numerous stalls nigh the
Custom House and Post Office. Also, they sent Ginger Nut very
frequently for that peculiar cake—small, flat, round, and very
spicy—after which he had been named by them. Of a cold morning when
business was but dull, Turkey would gobble up scores of these cakes, as
if they were mere wafers—indeed they sell them at the rate of six or
eight for a penny—the scrape of his pen blending with the crunching of
the crisp particles in his mouth. Of all the fiery afternoon blunders
and flurried rashnesses of Turkey, was his once moistening a
ginger-cake between his lips, and clapping it on to a mortgage for a
seal. I came within an ace of dismissing him then. But he mollified me
by making an oriental bow, and saying—“With submission, sir, it was
generous of me to find you in stationery on my own account.”

Now my original business—that of a conveyancer and title hunter, and
drawer-up of recondite documents of all sorts—was considerably
increased by receiving the master’s office. There was now great work
for scriveners. Not only must I push the clerks already with me, but I
must have additional help. In answer to my advertisement, a motionless
young man one morning, stood upon my office threshold, the door being
open, for it was summer. I can see that figure now—pallidly neat,
pitiably respectable, incurably forlorn! It was Bartleby.

After a few words touching his qualifications, I engaged him, glad to
have among my corps of copyists a man of so singularly sedate an
aspect, which I thought might operate beneficially upon the flighty
temper of Turkey, and the fiery one of Nippers.

I should have stated before that ground glass folding-doors divided my
premises into two parts, one of which was occupied by my scriveners,
the other by myself. According to my humor I threw open these doors, or
closed them. I resolved to assign Bartleby a corner by the
folding-doors, but on my side of them, so as to have this quiet man
within easy call, in case any trifling thing was to be done. I placed
his desk close up to a small side-window in that part of the room, a
window which originally had afforded a lateral view of certain grimy
back-yards and bricks, but which, owing to subsequent erections,
commanded at present no view at all, though it gave some light. Within
three feet of the panes was a wall, and the light came down from far
above, between two lofty buildings, as from a very small opening in a
dome. Still further to a satisfactory arrangement, I procured a high
green folding screen, which might entirely isolate Bartleby from my
sight, though not remove him from my voice. And thus, in a manner,
privacy and society were conjoined.

At first Bartleby did an extraordinary quantity of writing. As if long
famishing for something to copy, he seemed to gorge himself on my
documents. There was no pause for digestion. He ran a day and night
line, copying by sun-light and by candle-light. I should have been
quite delighted with his application, had he been cheerfully
industrious. But he wrote on silently, palely, mechanically.

It is, of course, an indispensable part of a scrivener’s business to
verify the accuracy of his copy, word by word. Where there are two or
more scriveners in an office, they assist each other in this
examination, one reading from the copy, the other holding the original.
It is a very dull, wearisome, and lethargic affair. I can readily
imagine that to some sanguine temperaments it would be altogether
intolerable. For example, I cannot credit that the mettlesome poet
Byron would have contentedly sat down with Bartleby to examine a law
document of, say five hundred pages, closely written in a crimpy hand.

Now and then, in the haste of business, it had been my habit to assist
in comparing some brief document myself, calling Turkey or Nippers for
this purpose. One object I had in placing Bartleby so handy to me
behind the screen, was to avail myself of his services on such trivial
occasions. It was on the third day, I think, of his being with me, and
before any necessity had arisen for having his own writing examined,
that, being much hurried to complete a small affair I had in hand, I
abruptly called to Bartleby. In my haste and natural expectancy of
instant compliance, I sat with my head bent over the original on my
desk, and my right hand sideways, and somewhat nervously extended with
the copy, so that immediately upon emerging from his retreat, Bartleby
might snatch it and proceed to business without the least delay.

In this very attitude did I sit when I called to him, rapidly stating
what it was I wanted him to do—namely, to examine a small paper with
me. Imagine my surprise, nay, my consternation, when without moving
from his privacy, Bartleby in a singularly mild, firm voice, replied,
“I would prefer not to.”

I sat awhile in perfect silence, rallying my stunned faculties.
Immediately it occurred to me that my ears had deceived me, or Bartleby
had entirely misunderstood my meaning. I repeated my request in the
clearest tone I could assume. But in quite as clear a one came the
previous reply, “I would prefer not to.”

“Prefer not to,” echoed I, rising in high excitement, and crossing the
room with a stride. “What do you mean? Are you moon-struck? I want you
to help me compare this sheet here—take it,” and I thrust it towards
him.

“I would prefer not to,” said he.

I looked at him steadfastly. His face was leanly composed; his gray eye
dimly calm. Not a wrinkle of agitation rippled him. Had there been the
least uneasiness, anger, impatience or impertinence in his manner; in
other words, had there been any thing ordinarily human about him,
doubtless I should have violently dismissed him from the premises. But
as it was, I should have as soon thought of turning my pale
plaster-of-paris bust of Cicero out of doors. I stood gazing at him
awhile, as he went on with his own writing, and then reseated myself at
my desk. This is very strange, thought I. What had one best do? But my
business hurried me. I concluded to forget the matter for the present,
reserving it for my future leisure. So calling Nippers from the other
room, the paper was speedily examined.

A few days after this, Bartleby concluded four lengthy documents, being
quadruplicates of a week’s testimony taken before me in my High Court
of Chancery. It became necessary to examine them. It was an important
suit, and great accuracy was imperative. Having all things arranged I
called Turkey, Nippers and Ginger Nut from the next room, meaning to
place the four copies in the hands of my four clerks, while I should
read from the original. Accordingly Turkey, Nippers and Ginger Nut had
taken their seats in a row, each with his document in hand, when I
called to Bartleby to join this interesting group.

“Bartleby! quick, I am waiting.”

I heard a slow scrape of his chair legs on the uncarpeted floor, and
soon he appeared standing at the entrance of his hermitage.

“What is wanted?” said he mildly.

“The copies, the copies,” said I hurriedly. “We are going to examine
them. There”—and I held towards him the fourth quadruplicate.

“I would prefer not to,” he said, and gently disappeared behind the
screen.

For a few moments I was turned into a pillar of salt, standing at the
head of my seated column of clerks. Recovering myself, I advanced
towards the screen, and demanded the reason for such extraordinary
conduct.

“_Why_ do you refuse?”

“I would prefer not to.”

With any other man I should have flown outright into a dreadful
passion, scorned all further words, and thrust him ignominiously from
my presence. But there was something about Bartleby that not only
strangely disarmed me, but in a wonderful manner touched and
disconcerted me. I began to reason with him.

“These are your own copies we are about to examine. It is labor saving
to you, because one examination will answer for your four papers. It is
common usage. Every copyist is bound to help examine his copy. Is it
not so? Will you not speak? Answer!”

“I prefer not to,” he replied in a flute-like tone. It seemed to me
that while I had been addressing him, he carefully revolved every
statement that I made; fully comprehended the meaning; could not
gainsay the irresistible conclusions; but, at the same time, some
paramount consideration prevailed with him to reply as he did.

“You are decided, then, not to comply with my request—a request made
according to common usage and common sense?”

He briefly gave me to understand that on that point my judgment was
sound. Yes: his decision was irreversible.

It is not seldom the case that when a man is browbeaten in some
unprecedented and violently unreasonable way, he begins to stagger in
his own plainest faith. He begins, as it were, vaguely to surmise that,
wonderful as it may be, all the justice and all the reason is on the
other side. Accordingly, if any disinterested persons are present, he
turns to them for some reinforcement for his own faltering mind.

“Turkey,” said I, “what do you think of this? Am I not right?”

“With submission, sir,” said Turkey, with his blandest tone, “I think
that you are.”

“Nippers,” said I, “what do _you_ think of it?”

“I think I should kick him out of the office.”

(The reader of nice perceptions will here perceive that, it being
morning, Turkey’s answer is couched in polite and tranquil terms, but
Nippers replies in ill-tempered ones. Or, to repeat a previous
sentence, Nippers’ ugly mood was on duty and Turkey’s off.)

“Ginger Nut,” said I, willing to enlist the smallest suffrage in my
behalf, “what do you think of it?”

“I think, sir, he’s a little _luny_,” replied Ginger Nut with a grin.

“You hear what they say,” said I, turning towards the screen, “come
forth and do your duty.”

But he vouchsafed no reply. I pondered a moment in sore perplexity. But
once more business hurried me. I determined again to postpone the
consideration of this dilemma to my future leisure. With a little
trouble we made out to examine the papers without Bartleby, though at
every page or two, Turkey deferentially dropped his opinion that this
proceeding was quite out of the common; while Nippers, twitching in his
chair with a dyspeptic nervousness, ground out between his set teeth
occasional hissing maledictions against the stubborn oaf behind the
screen. And for his (Nippers’) part, this was the first and the last
time he would do another man’s business without pay.

Meanwhile Bartleby sat in his hermitage, oblivious to every thing but
his own peculiar business there.

Some days passed, the scrivener being employed upon another lengthy
work. His late remarkable conduct led me to regard his ways narrowly. I
observed that he never went to dinner; indeed that he never went any
where. As yet I had never of my personal knowledge known him to be
outside of my office. He was a perpetual sentry in the corner. At about
eleven o’clock though, in the morning, I noticed that Ginger Nut would
advance toward the opening in Bartleby’s screen, as if silently
beckoned thither by a gesture invisible to me where I sat. The boy
would then leave the office jingling a few pence, and reappear with a
handful of ginger-nuts which he delivered in the hermitage, receiving
two of the cakes for his trouble.

He lives, then, on ginger-nuts, thought I; never eats a dinner,
properly speaking; he must be a vegetarian then; but no; he never eats
even vegetables, he eats nothing but ginger-nuts. My mind then ran on
in reveries concerning the probable effects upon the human constitution
of living entirely on ginger-nuts. Ginger-nuts are so called because
they contain ginger as one of their peculiar constituents, and the
final flavoring one. Now what was ginger? A hot, spicy thing. Was
Bartleby hot and spicy? Not at all. Ginger, then, had no effect upon
Bartleby. Probably he preferred it should have none.

Nothing so aggravates an earnest person as a passive resistance. If the
individual so resisted be of a not inhumane temper, and the resisting
one perfectly harmless in his passivity; then, in the better moods of
the former, he will endeavor charitably to construe to his imagination
what proves impossible to be solved by his judgment. Even so, for the
most part, I regarded Bartleby and his ways. Poor fellow! thought I, he
means no mischief; it is plain he intends no insolence; his aspect
sufficiently evinces that his eccentricities are involuntary. He is
useful to me. I can get along with him. If I turn him away, the chances
are he will fall in with some less indulgent employer, and then he will
be rudely treated, and perhaps driven forth miserably to starve. Yes.
Here I can cheaply purchase a delicious self-approval. To befriend
Bartleby; to humor him in his strange willfulness, will cost me little
or nothing, while I lay up in my soul what will eventually prove a
sweet morsel for my conscience. But this mood was not invariable with
me. The passiveness of Bartleby sometimes irritated me. I felt
strangely goaded on to encounter him in new opposition, to elicit some
angry spark from him answerable to my own. But indeed I might as well
have essayed to strike fire with my knuckles against a bit of Windsor
soap. But one afternoon the evil impulse in me mastered me, and the
following little scene ensued:

“Bartleby,” said I, “when those papers are all copied, I will compare
them with you.”

“I would prefer not to.”

“How? Surely you do not mean to persist in that mulish vagary?”

No answer.

I threw open the folding-doors near by, and turning upon Turkey and
Nippers, exclaimed in an excited manner—

“He says, a second time, he won’t examine his papers. What do you think
of it, Turkey?”

It was afternoon, be it remembered. Turkey sat glowing like a brass
boiler, his bald head steaming, his hands reeling among his blotted
papers.

“Think of it?” roared Turkey; “I think I’ll just step behind his
screen, and black his eyes for him!”

So saying, Turkey rose to his feet and threw his arms into a pugilistic
position. He was hurrying away to make good his promise, when I
detained him, alarmed at the effect of incautiously rousing Turkey’s
combativeness after dinner.

“Sit down, Turkey,” said I, “and hear what Nippers has to say. What do
you think of it, Nippers? Would I not be justified in immediately
dismissing Bartleby?”

“Excuse me, that is for you to decide, sir. I think his conduct quite
unusual, and indeed unjust, as regards Turkey and myself. But it may
only be a passing whim.”

“Ah,” exclaimed I, “you have strangely changed your mind then—you speak
very gently of him now.”

“All beer,” cried Turkey; “gentleness is effects of beer—Nippers and I
dined together to-day. You see how gentle _I_ am, sir. Shall I go and
black his eyes?”

“You refer to Bartleby, I suppose. No, not to-day, Turkey,” I replied;
“pray, put up your fists.”

I closed the doors, and again advanced towards Bartleby. I felt
additional incentives tempting me to my fate. I burned to be rebelled
against again. I remembered that Bartleby never left the office.

“Bartleby,” said I, “Ginger Nut is away; just step round to the Post
Office, won’t you? (it was but a three minute walk,) and see if there
is any thing for me.”

“I would prefer not to.”

“You _will_ not?”

“I _prefer_ not.”

I staggered to my desk, and sat there in a deep study. My blind
inveteracy returned. Was there any other thing in which I could procure
myself to be ignominiously repulsed by this lean, penniless wight?—my
hired clerk? What added thing is there, perfectly reasonable, that he
will be sure to refuse to do?

“Bartleby!”

No answer.

“Bartleby,” in a louder tone.

No answer.

“Bartleby,” I roared.

Like a very ghost, agreeably to the laws of magical invocation, at the
third summons, he appeared at the entrance of his hermitage.

“Go to the next room, and tell Nippers to come to me.”

“I prefer not to,” he respectfully and slowly said, and mildly
disappeared.

“Very good, Bartleby,” said I, in a quiet sort of serenely severe
self-possessed tone, intimating the unalterable purpose of some
terrible retribution very close at hand. At the moment I half intended
something of the kind. But upon the whole, as it was drawing towards my
dinner-hour, I thought it best to put on my hat and walk home for the
day, suffering much from perplexity and distress of mind.

Shall I acknowledge it? The conclusion of this whole business was, that
it soon became a fixed fact of my chambers, that a pale young
scrivener, by the name of Bartleby, and a desk there; that he copied
for me at the usual rate of four cents a folio (one hundred words); but
he was permanently exempt from examining the work done by him, that
duty being transferred to Turkey and Nippers, one of compliment
doubtless to their superior acuteness; moreover, said Bartleby was
never on any account to be dispatched on the most trivial errand of any
sort; and that even if entreated to take upon him such a matter, it was
generally understood that he would prefer not to—in other words, that
he would refuse pointblank.

As days passed on, I became considerably reconciled to Bartleby. His
steadiness, his freedom from all dissipation, his incessant industry
(except when he chose to throw himself into a standing revery behind
his screen), his great stillness, his unalterableness of demeanor under
all circumstances, made him a valuable acquisition. One prime thing was
this,—_he was always there;_—first in the morning, continually through
the day, and the last at night. I had a singular confidence in his
honesty. I felt my most precious papers perfectly safe in his hands.
Sometimes to be sure I could not, for the very soul of me, avoid
falling into sudden spasmodic passions with him. For it was exceeding
difficult to bear in mind all the time those strange peculiarities,
privileges, and unheard of exemptions, forming the tacit stipulations
on Bartleby’s part under which he remained in my office. Now and then,
in the eagerness of dispatching pressing business, I would
inadvertently summon Bartleby, in a short, rapid tone, to put his
finger, say, on the incipient tie of a bit of red tape with which I was
about compressing some papers. Of course, from behind the screen the
usual answer, “I prefer not to,” was sure to come; and then, how could
a human creature with the common infirmities of our nature, refrain
from bitterly exclaiming upon such perverseness—such unreasonableness.
However, every added repulse of this sort which I received only tended
to lessen the probability of my repeating the inadvertence.

Here it must be said, that according to the custom of most legal
gentlemen occupying chambers in densely-populated law buildings, there
were several keys to my door. One was kept by a woman residing in the
attic, which person weekly scrubbed and daily swept and dusted my
apartments. Another was kept by Turkey for convenience sake. The third
I sometimes carried in my own pocket. The fourth I knew not who had.

Now, one Sunday morning I happened to go to Trinity Church, to hear a
celebrated preacher, and finding myself rather early on the ground, I
thought I would walk around to my chambers for a while. Luckily I had
my key with me; but upon applying it to the lock, I found it resisted
by something inserted from the inside. Quite surprised, I called out;
when to my consternation a key was turned from within; and thrusting
his lean visage at me, and holding the door ajar, the apparition of
Bartleby appeared, in his shirt sleeves, and otherwise in a strangely
tattered dishabille, saying quietly that he was sorry, but he was
deeply engaged just then, and—preferred not admitting me at present. In
a brief word or two, he moreover added, that perhaps I had better walk
round the block two or three times, and by that time he would probably
have concluded his affairs.

Now, the utterly unsurmised appearance of Bartleby, tenanting my
law-chambers of a Sunday morning, with his cadaverously gentlemanly
_nonchalance_, yet withal firm and self-possessed, had such a strange
effect upon me, that incontinently I slunk away from my own door, and
did as desired. But not without sundry twinges of impotent rebellion
against the mild effrontery of this unaccountable scrivener. Indeed, it
was his wonderful mildness chiefly, which not only disarmed me, but
unmanned me, as it were. For I consider that one, for the time, is a
sort of unmanned when he tranquilly permits his hired clerk to dictate
to him, and order him away from his own premises. Furthermore, I was
full of uneasiness as to what Bartleby could possibly be doing in my
office in his shirt sleeves, and in an otherwise dismantled condition
of a Sunday morning. Was any thing amiss going on? Nay, that was out of
the question. It was not to be thought of for a moment that Bartleby
was an immoral person. But what could he be doing there?—copying? Nay
again, whatever might be his eccentricities, Bartleby was an eminently
decorous person. He would be the last man to sit down to his desk in
any state approaching to nudity. Besides, it was Sunday; and there was
something about Bartleby that forbade the supposition that he would by
any secular occupation violate the proprieties of the day.

Nevertheless, my mind was not pacified; and full of a restless
curiosity, at last I returned to the door. Without hindrance I inserted
my key, opened it, and entered. Bartleby was not to be seen. I looked
round anxiously, peeped behind his screen; but it was very plain that
he was gone. Upon more closely examining the place, I surmised that for
an indefinite period Bartleby must have ate, dressed, and slept in my
office, and that too without plate, mirror, or bed. The cushioned seat
of a rickety old sofa in one corner bore the faint impress of a lean,
reclining form. Rolled away under his desk, I found a blanket; under
the empty grate, a blacking box and brush; on a chair, a tin basin,
with soap and a ragged towel; in a newspaper a few crumbs of
ginger-nuts and a morsel of cheese. Yes, thought I, it is evident
enough that Bartleby has been making his home here, keeping bachelor’s
hall all by himself. Immediately then the thought came sweeping across
me, What miserable friendlessness and loneliness are here revealed! His
poverty is great; but his solitude, how horrible! Think of it. Of a
Sunday, Wall-street is deserted as Petra; and every night of every day
it is an emptiness. This building too, which of week-days hums with
industry and life, at nightfall echoes with sheer vacancy, and all
through Sunday is forlorn. And here Bartleby makes his home; sole
spectator of a solitude which he has seen all populous—a sort of
innocent and transformed Marius brooding among the ruins of Carthage!

For the first time in my life a feeling of overpowering stinging
melancholy seized me. Before, I had never experienced aught but a
not-unpleasing sadness. The bond of a common humanity now drew me
irresistibly to gloom. A fraternal melancholy! For both I and Bartleby
were sons of Adam. I remembered the bright silks and sparkling faces I
had seen that day, in gala trim, swan-like sailing down the Mississippi
of Broadway; and I contrasted them with the pallid copyist, and thought
to myself, Ah, happiness courts the light, so we deem the world is gay;
but misery hides aloof, so we deem that misery there is none. These sad
fancyings—chimeras, doubtless, of a sick and silly brain—led on to
other and more special thoughts, concerning the eccentricities of
Bartleby. Presentiments of strange discoveries hovered round me. The
scrivener’s pale form appeared to me laid out, among uncaring
strangers, in its shivering winding sheet.

Suddenly I was attracted by Bartleby’s closed desk, the key in open
sight left in the lock.

I mean no mischief, seek the gratification of no heartless curiosity,
thought I; besides, the desk is mine, and its contents too, so I will
make bold to look within. Every thing was methodically arranged, the
papers smoothly placed. The pigeon holes were deep, and removing the
files of documents, I groped into their recesses. Presently I felt
something there, and dragged it out. It was an old bandanna
handkerchief, heavy and knotted. I opened it, and saw it was a savings’
bank.

I now recalled all the quiet mysteries which I had noted in the man. I
remembered that he never spoke but to answer; that though at intervals
he had considerable time to himself, yet I had never seen him
reading—no, not even a newspaper; that for long periods he would stand
looking out, at his pale window behind the screen, upon the dead brick
wall; I was quite sure he never visited any refectory or eating house;
while his pale face clearly indicated that he never drank beer like
Turkey, or tea and coffee even, like other men; that he never went any
where in particular that I could learn; never went out for a walk,
unless indeed that was the case at present; that he had declined
telling who he was, or whence he came, or whether he had any relatives
in the world; that though so thin and pale, he never complained of ill
health. And more than all, I remembered a certain unconscious air of
pallid—how shall I call it?—of pallid haughtiness, say, or rather an
austere reserve about him, which had positively awed me into my tame
compliance with his eccentricities, when I had feared to ask him to do
the slightest incidental thing for me, even though I might know, from
his long-continued motionlessness, that behind his screen he must be
standing in one of those dead-wall reveries of his.

Revolving all these things, and coupling them with the recently
discovered fact that he made my office his constant abiding place and
home, and not forgetful of his morbid moodiness; revolving all these
things, a prudential feeling began to steal over me. My first emotions
had been those of pure melancholy and sincerest pity; but just in
proportion as the forlornness of Bartleby grew and grew to my
imagination, did that same melancholy merge into fear, that pity into
repulsion. So true it is, and so terrible too, that up to a certain
point the thought or sight of misery enlists our best affections; but,
in certain special cases, beyond that point it does not. They err who
would assert that invariably this is owing to the inherent selfishness
of the human heart. It rather proceeds from a certain hopelessness of
remedying excessive and organic ill. To a sensitive being, pity is not
seldom pain. And when at last it is perceived that such pity cannot
lead to effectual succor, common sense bids the soul rid of it. What I
saw that morning persuaded me that the scrivener was the victim of
innate and incurable disorder. I might give alms to his body; but his
body did not pain him; it was his soul that suffered, and his soul I
could not reach.

I did not accomplish the purpose of going to Trinity Church that
morning. Somehow, the things I had seen disqualified me for the time
from church-going. I walked homeward, thinking what I would do with
Bartleby. Finally, I resolved upon this;—I would put certain calm
questions to him the next morning, touching his history, etc., and if
he declined to answer them openly and unreservedly (and I supposed he
would prefer not), then to give him a twenty dollar bill over and above
whatever I might owe him, and tell him his services were no longer
required; but that if in any other way I could assist him, I would be
happy to do so, especially if he desired to return to his native place,
wherever that might be, I would willingly help to defray the expenses.
Moreover, if, after reaching home, he found himself at any time in want
of aid, a letter from him would be sure of a reply.

The next morning came.

“Bartleby,” said I, gently calling to him behind his screen.

No reply.

“Bartleby,” said I, in a still gentler tone, “come here; I am not going
to ask you to do any thing you would prefer not to do—I simply wish to
speak to you.”

Upon this he noiselessly slid into view.

“Will you tell me, Bartleby, where you were born?”

“I would prefer not to.”

“Will you tell me _any thing_ about yourself?”

“I would prefer not to.”

“But what reasonable objection can you have to speak to me? I feel
friendly towards you.”

He did not look at me while I spoke, but kept his glance fixed upon my
bust of Cicero, which as I then sat, was directly behind me, some six
inches above my head.

“What is your answer, Bartleby?” said I, after waiting a considerable
time for a reply, during which his countenance remained immovable, only
there was the faintest conceivable tremor of the white attenuated
mouth.

“At present I prefer to give no answer,” he said, and retired into his
hermitage.

It was rather weak in me I confess, but his manner on this occasion
nettled me. Not only did there seem to lurk in it a certain calm
disdain, but his perverseness seemed ungrateful, considering the
undeniable good usage and indulgence he had received from me.

Again I sat ruminating what I should do. Mortified as I was at his
behavior, and resolved as I had been to dismiss him when I entered my
offices, nevertheless I strangely felt something superstitious knocking
at my heart, and forbidding me to carry out my purpose, and denouncing
me for a villain if I dared to breathe one bitter word against this
forlornest of mankind. At last, familiarly drawing my chair behind his
screen, I sat down and said: “Bartleby, never mind then about revealing
your history; but let me entreat you, as a friend, to comply as far as
may be with the usages of this office. Say now you will help to examine
papers to-morrow or next day: in short, say now that in a day or two
you will begin to be a little reasonable:—say so, Bartleby.”

“At present I would prefer not to be a little reasonable,” was his
mildly cadaverous reply.

Just then the folding-doors opened, and Nippers approached. He seemed
suffering from an unusually bad night’s rest, induced by severer
indigestion than common. He overheard those final words of Bartleby.

“_Prefer not_, eh?” gritted Nippers—“I’d _prefer_ him, if I were you,
sir,” addressing me—“I’d _prefer_ him; I’d give him preferences, the
stubborn mule! What is it, sir, pray, that he _prefers_ not to do now?”

Bartleby moved not a limb.

“Mr. Nippers,” said I, “I’d prefer that you would withdraw for the
present.”

Somehow, of late I had got into the way of involuntarily using this
word “prefer” upon all sorts of not exactly suitable occasions. And I
trembled to think that my contact with the scrivener had already and
seriously affected me in a mental way. And what further and deeper
aberration might it not yet produce? This apprehension had not been
without efficacy in determining me to summary means.

As Nippers, looking very sour and sulky, was departing, Turkey blandly
and deferentially approached.

“With submission, sir,” said he, “yesterday I was thinking about
Bartleby here, and I think that if he would but prefer to take a quart
of good ale every day, it would do much towards mending him, and
enabling him to assist in examining his papers.”

“So you have got the word too,” said I, slightly excited.

“With submission, what word, sir,” asked Turkey, respectfully crowding
himself into the contracted space behind the screen, and by so doing,
making me jostle the scrivener. “What word, sir?”

“I would prefer to be left alone here,” said Bartleby, as if offended
at being mobbed in his privacy.

“_That’s_ the word, Turkey,” said I—“that’s it.”

“Oh, _prefer_? oh yes—queer word. I never use it myself. But, sir, as I
was saying, if he would but prefer—”

“Turkey,” interrupted I, “you will please withdraw.”

“Oh certainly, sir, if you prefer that I should.”

As he opened the folding-door to retire, Nippers at his desk caught a
glimpse of me, and asked whether I would prefer to have a certain paper
copied on blue paper or white. He did not in the least roguishly accent
the word prefer. It was plain that it involuntarily rolled from his
tongue. I thought to myself, surely I must get rid of a demented man,
who already has in some degree turned the tongues, if not the heads of
myself and clerks. But I thought it prudent not to break the dismission
at once.

The next day I noticed that Bartleby did nothing but stand at his
window in his dead-wall revery. Upon asking him why he did not write,
he said that he had decided upon doing no more writing.

“Why, how now? what next?” exclaimed I, “do no more writing?”

“No more.”

“And what is the reason?”

“Do you not see the reason for yourself,” he indifferently replied.

I looked steadfastly at him, and perceived that his eyes looked dull
and glazed. Instantly it occurred to me, that his unexampled diligence
in copying by his dim window for the first few weeks of his stay with
me might have temporarily impaired his vision.

I was touched. I said something in condolence with him. I hinted that
of course he did wisely in abstaining from writing for a while; and
urged him to embrace that opportunity of taking wholesome exercise in
the open air. This, however, he did not do. A few days after this, my
other clerks being absent, and being in a great hurry to dispatch
certain letters by the mail, I thought that, having nothing else
earthly to do, Bartleby would surely be less inflexible than usual, and
carry these letters to the post-office. But he blankly declined. So,
much to my inconvenience, I went myself.

Still added days went by. Whether Bartleby’s eyes improved or not, I
could not say. To all appearance, I thought they did. But when I asked
him if they did, he vouchsafed no answer. At all events, he would do no
copying. At last, in reply to my urgings, he informed me that he had
permanently given up copying.

“What!” exclaimed I; “suppose your eyes should get entirely well—better
than ever before—would you not copy then?”

“I have given up copying,” he answered, and slid aside.

He remained as ever, a fixture in my chamber. Nay—if that were
possible—he became still more of a fixture than before. What was to be
done? He would do nothing in the office: why should he stay there? In
plain fact, he had now become a millstone to me, not only useless as a
necklace, but afflictive to bear. Yet I was sorry for him. I speak less
than truth when I say that, on his own account, he occasioned me
uneasiness. If he would but have named a single relative or friend, I
would instantly have written, and urged their taking the poor fellow
away to some convenient retreat. But he seemed alone, absolutely alone
in the universe. A bit of wreck in the mid Atlantic. At length,
necessities connected with my business tyrannized over all other
considerations. Decently as I could, I told Bartleby that in six days’
time he must unconditionally leave the office. I warned him to take
measures, in the interval, for procuring some other abode. I offered to
assist him in this endeavor, if he himself would but take the first
step towards a removal. “And when you finally quit me, Bartleby,” added
I, “I shall see that you go not away entirely unprovided. Six days from
this hour, remember.”

At the expiration of that period, I peeped behind the screen, and lo!
Bartleby was there.

I buttoned up my coat, balanced myself; advanced slowly towards him,
touched his shoulder, and said, “The time has come; you must quit this
place; I am sorry for you; here is money; but you must go.”

“I would prefer not,” he replied, with his back still towards me.

“You _must_.”

He remained silent.

Now I had an unbounded confidence in this man’s common honesty. He had
frequently restored to me sixpences and shillings carelessly dropped
upon the floor, for I am apt to be very reckless in such shirt-button
affairs. The proceeding then which followed will not be deemed
extraordinary.

“Bartleby,” said I, “I owe you twelve dollars on account; here are
thirty-two; the odd twenty are yours.—Will you take it?” and I handed
the bills towards him.

But he made no motion.

“I will leave them here then,” putting them under a weight on the
table. Then taking my hat and cane and going to the door I tranquilly
turned and added—“After you have removed your things from these
offices, Bartleby, you will of course lock the door—since every one is
now gone for the day but you—and if you please, slip your key
underneath the mat, so that I may have it in the morning. I shall not
see you again; so good-bye to you. If hereafter in your new place of
abode I can be of any service to you, do not fail to advise me by
letter. Good-bye, Bartleby, and fare you well.”

But he answered not a word; like the last column of some ruined temple,
he remained standing mute and solitary in the middle of the otherwise
deserted room.

As I walked home in a pensive mood, my vanity got the better of my
pity. I could not but highly plume myself on my masterly management in
getting rid of Bartleby. Masterly I call it, and such it must appear to
any dispassionate thinker. The beauty of my procedure seemed to consist
in its perfect quietness. There was no vulgar bullying, no bravado of
any sort, no choleric hectoring, and striding to and fro across the
apartment, jerking out vehement commands for Bartleby to bundle himself
off with his beggarly traps. Nothing of the kind. Without loudly
bidding Bartleby depart—as an inferior genius might have done—I
_assumed_ the ground that depart he must; and upon that assumption
built all I had to say. The more I thought over my procedure, the more
I was charmed with it. Nevertheless, next morning, upon awakening, I
had my doubts,—I had somehow slept off the fumes of vanity. One of the
coolest and wisest hours a man has, is just after he awakes in the
morning. My procedure seemed as sagacious as ever.—but only in theory.
How it would prove in practice—there was the rub. It was truly a
beautiful thought to have assumed Bartleby’s departure; but, after all,
that assumption was simply my own, and none of Bartleby’s. The great
point was, not whether I had assumed that he would quit me, but whether
he would prefer so to do. He was more a man of preferences than
assumptions.

After breakfast, I walked down town, arguing the probabilities _pro_
and _con_. One moment I thought it would prove a miserable failure, and
Bartleby would be found all alive at my office as usual; the next
moment it seemed certain that I should see his chair empty. And so I
kept veering about. At the corner of Broadway and Canal-street, I saw
quite an excited group of people standing in earnest conversation.

“I’ll take odds he doesn’t,” said a voice as I passed.

“Doesn’t go?—done!” said I, “put up your money.”

I was instinctively putting my hand in my pocket to produce my own,
when I remembered that this was an election day. The words I had
overheard bore no reference to Bartleby, but to the success or
non-success of some candidate for the mayoralty. In my intent frame of
mind, I had, as it were, imagined that all Broadway shared in my
excitement, and were debating the same question with me. I passed on,
very thankful that the uproar of the street screened my momentary
absent-mindedness.

As I had intended, I was earlier than usual at my office door. I stood
listening for a moment. All was still. He must be gone. I tried the
knob. The door was locked. Yes, my procedure had worked to a charm; he
indeed must be vanished. Yet a certain melancholy mixed with this: I
was almost sorry for my brilliant success. I was fumbling under the
door mat for the key, which Bartleby was to have left there for me,
when accidentally my knee knocked against a panel, producing a
summoning sound, and in response a voice came to me from within—“Not
yet; I am occupied.”

It was Bartleby.

I was thunderstruck. For an instant I stood like the man who, pipe in
mouth, was killed one cloudless afternoon long ago in Virginia, by a
summer lightning; at his own warm open window he was killed, and
remained leaning out there upon the dreamy afternoon, till some one
touched him, when he fell.

“Not gone!” I murmured at last. But again obeying that wondrous
ascendancy which the inscrutable scrivener had over me, and from which
ascendancy, for all my chafing, I could not completely escape, I slowly
went down stairs and out into the street, and while walking round the
block, considered what I should next do in this unheard-of perplexity.
Turn the man out by an actual thrusting I could not; to drive him away
by calling him hard names would not do; calling in the police was an
unpleasant idea; and yet, permit him to enjoy his cadaverous triumph
over me,—this too I could not think of. What was to be done? or, if
nothing could be done, was there any thing further that I could
_assume_ in the matter? Yes, as before I had prospectively assumed that
Bartleby would depart, so now I might retrospectively assume that
departed he was. In the legitimate carrying out of this assumption, I
might enter my office in a great hurry, and pretending not to see
Bartleby at all, walk straight against him as if he were air. Such a
proceeding would in a singular degree have the appearance of a
home-thrust. It was hardly possible that Bartleby could withstand such
an application of the doctrine of assumptions. But upon second thoughts
the success of the plan seemed rather dubious. I resolved to argue the
matter over with him again.

“Bartleby,” said I, entering the office, with a quietly severe
expression, “I am seriously displeased. I am pained, Bartleby. I had
thought better of you. I had imagined you of such a gentlemanly
organization, that in any delicate dilemma a slight hint would have
suffice—in short, an assumption. But it appears I am deceived. Why,” I
added, unaffectedly starting, “you have not even touched that money
yet,” pointing to it, just where I had left it the evening previous.

He answered nothing.

“Will you, or will you not, quit me?” I now demanded in a sudden
passion, advancing close to him.

“I would prefer _not_ to quit you,” he replied, gently emphasizing the
_not_.

“What earthly right have you to stay here? Do you pay any rent? Do you
pay my taxes? Or is this property yours?”

He answered nothing.

“Are you ready to go on and write now? Are your eyes recovered? Could
you copy a small paper for me this morning? or help examine a few
lines? or step round to the post-office? In a word, will you do any
thing at all, to give a coloring to your refusal to depart the
premises?”

He silently retired into his hermitage.

I was now in such a state of nervous resentment that I thought it but
prudent to check myself at present from further demonstrations.
Bartleby and I were alone. I remembered the tragedy of the unfortunate
Adams and the still more unfortunate Colt in the solitary office of the
latter; and how poor Colt, being dreadfully incensed by Adams, and
imprudently permitting himself to get wildly excited, was at unawares
hurried into his fatal act—an act which certainly no man could possibly
deplore more than the actor himself. Often it had occurred to me in my
ponderings upon the subject, that had that altercation taken place in
the public street, or at a private residence, it would not have
terminated as it did. It was the circumstance of being alone in a
solitary office, up stairs, of a building entirely unhallowed by
humanizing domestic associations—an uncarpeted office, doubtless, of a
dusty, haggard sort of appearance;—this it must have been, which
greatly helped to enhance the irritable desperation of the hapless
Colt.

But when this old Adam of resentment rose in me and tempted me
concerning Bartleby, I grappled him and threw him. How? Why, simply by
recalling the divine injunction: “A new commandment give I unto you,
that ye love one another.” Yes, this it was that saved me. Aside from
higher considerations, charity often operates as a vastly wise and
prudent principle—a great safeguard to its possessor. Men have
committed murder for jealousy’s sake, and anger’s sake, and hatred’s
sake, and selfishness’ sake, and spiritual pride’s sake; but no man
that ever I heard of, ever committed a diabolical murder for sweet
charity’s sake. Mere self-interest, then, if no better motive can be
enlisted, should, especially with high-tempered men, prompt all beings
to charity and philanthropy. At any rate, upon the occasion in
question, I strove to drown my exasperated feelings towards the
scrivener by benevolently construing his conduct. Poor fellow, poor
fellow! thought I, he don’t mean any thing; and besides, he has seen
hard times, and ought to be indulged.

I endeavored also immediately to occupy myself, and at the same time to
comfort my despondency. I tried to fancy that in the course of the
morning, at such time as might prove agreeable to him, Bartleby, of his
own free accord, would emerge from his hermitage, and take up some
decided line of march in the direction of the door. But no. Half-past
twelve o’clock came; Turkey began to glow in the face, overturn his
inkstand, and become generally obstreperous; Nippers abated down into
quietude and courtesy; Ginger Nut munched his noon apple; and Bartleby
remained standing at his window in one of his profoundest dead-wall
reveries. Will it be credited? Ought I to acknowledge it? That
afternoon I left the office without saying one further word to him.

Some days now passed, during which, at leisure intervals I looked a
little into “Edwards on the Will,” and “Priestly on Necessity.” Under
the circumstances, those books induced a salutary feeling. Gradually I
slid into the persuasion that these troubles of mine touching the
scrivener, had been all predestinated from eternity, and Bartleby was
billeted upon me for some mysterious purpose of an all-wise Providence,
which it was not for a mere mortal like me to fathom. Yes, Bartleby,
stay there behind your screen, thought I; I shall persecute you no
more; you are harmless and noiseless as any of these old chairs; in
short, I never feel so private as when I know you are here. At last I
see it, I feel it; I penetrate to the predestinated purpose of my life.
I am content. Others may have loftier parts to enact; but my mission in
this world, Bartleby, is to furnish you with office-room for such
period as you may see fit to remain.

I believe that this wise and blessed frame of mind would have continued
with me, had it not been for the unsolicited and uncharitable remarks
obtruded upon me by my professional friends who visited the rooms. But
thus it often is, that the constant friction of illiberal minds wears
out at last the best resolves of the more generous. Though to be sure,
when I reflected upon it, it was not strange that people entering my
office should be struck by the peculiar aspect of the unaccountable
Bartleby, and so be tempted to throw out some sinister observations
concerning him. Sometimes an attorney having business with me, and
calling at my office and finding no one but the scrivener there, would
undertake to obtain some sort of precise information from him touching
my whereabouts; but without heeding his idle talk, Bartleby would
remain standing immovable in the middle of the room. So after
contemplating him in that position for a time, the attorney would
depart, no wiser than he came.

Also, when a Reference was going on, and the room full of lawyers and
witnesses and business was driving fast; some deeply occupied legal
gentleman present, seeing Bartleby wholly unemployed, would request him
to run round to his (the legal gentleman’s) office and fetch some
papers for him. Thereupon, Bartleby would tranquilly decline, and yet
remain idle as before. Then the lawyer would give a great stare, and
turn to me. And what could I say? At last I was made aware that all
through the circle of my professional acquaintance, a whisper of wonder
was running round, having reference to the strange creature I kept at
my office. This worried me very much. And as the idea came upon me of
his possibly turning out a long-lived man, and keep occupying my
chambers, and denying my authority; and perplexing my visitors; and
scandalizing my professional reputation; and casting a general gloom
over the premises; keeping soul and body together to the last upon his
savings (for doubtless he spent but half a dime a day), and in the end
perhaps outlive me, and claim possession of my office by right of his
perpetual occupancy: as all these dark anticipations crowded upon me
more and more, and my friends continually intruded their relentless
remarks upon the apparition in my room; a great change was wrought in
me. I resolved to gather all my faculties together, and for ever rid me
of this intolerable incubus.

Ere revolving any complicated project, however, adapted to this end, I
first simply suggested to Bartleby the propriety of his permanent
departure. In a calm and serious tone, I commended the idea to his
careful and mature consideration. But having taken three days to
meditate upon it, he apprised me that his original determination
remained the same; in short, that he still preferred to abide with me.

What shall I do? I now said to myself, buttoning up my coat to the last
button. What shall I do? what ought I to do? what does conscience say I
_should_ do with this man, or rather ghost. Rid myself of him, I must;
go, he shall. But how? You will not thrust him, the poor, pale, passive
mortal,—you will not thrust such a helpless creature out of your door?
you will not dishonor yourself by such cruelty? No, I will not, I
cannot do that. Rather would I let him live and die here, and then
mason up his remains in the wall. What then will you do? For all your
coaxing, he will not budge. Bribes he leaves under your own paperweight
on your table; in short, it is quite plain that he prefers to cling to
you.

Then something severe, something unusual must be done. What! surely you
will not have him collared by a constable, and commit his innocent
pallor to the common jail? And upon what ground could you procure such
a thing to be done?—a vagrant, is he? What! he a vagrant, a wanderer,
who refuses to budge? It is because he will _not_ be a vagrant, then,
that you seek to count him _as_ a vagrant. That is too absurd. No
visible means of support: there I have him. Wrong again: for
indubitably he _does_ support himself, and that is the only
unanswerable proof that any man can show of his possessing the means so
to do. No more then. Since he will not quit me, I must quit him. I will
change my offices; I will move elsewhere; and give him fair notice,
that if I find him on my new premises I will then proceed against him
as a common trespasser.

Acting accordingly, next day I thus addressed him: “I find these
chambers too far from the City Hall; the air is unwholesome. In a word,
I propose to remove my offices next week, and shall no longer require
your services. I tell you this now, in order that you may seek another
place.”

He made no reply, and nothing more was said.

On the appointed day I engaged carts and men, proceeded to my chambers,
and having but little furniture, every thing was removed in a few
hours. Throughout, the scrivener remained standing behind the screen,
which I directed to be removed the last thing. It was withdrawn; and
being folded up like a huge folio, left him the motionless occupant of
a naked room. I stood in the entry watching him a moment, while
something from within me upbraided me.

I re-entered, with my hand in my pocket—and—and my heart in my mouth.

“Good-bye, Bartleby; I am going—good-bye, and God some way bless you;
and take that,” slipping something in his hand. But it dropped upon the
floor, and then,—strange to say—I tore myself from him whom I had so
longed to be rid of.

Established in my new quarters, for a day or two I kept the door
locked, and started at every footfall in the passages. When I returned
to my rooms after any little absence, I would pause at the threshold
for an instant, and attentively listen, ere applying my key. But these
fears were needless. Bartleby never came nigh me.

I thought all was going well, when a perturbed looking stranger visited
me, inquiring whether I was the person who had recently occupied rooms
at No.—Wall-street.

Full of forebodings, I replied that I was.

“Then sir,” said the stranger, who proved a lawyer, “you are
responsible for the man you left there. He refuses to do any copying;
he refuses to do any thing; he says he prefers not to; and he refuses
to quit the premises.”

“I am very sorry, sir,” said I, with assumed tranquility, but an inward
tremor, “but, really, the man you allude to is nothing to me—he is no
relation or apprentice of mine, that you should hold me responsible for
him.”

“In mercy’s name, who is he?”

“I certainly cannot inform you. I know nothing about him. Formerly I
employed him as a copyist; but he has done nothing for me now for some
time past.”

“I shall settle him then,—good morning, sir.”

Several days passed, and I heard nothing more; and though I often felt
a charitable prompting to call at the place and see poor Bartleby, yet
a certain squeamishness of I know not what withheld me.

All is over with him, by this time, thought I at last, when through
another week no further intelligence reached me. But coming to my room
the day after, I found several persons waiting at my door in a high
state of nervous excitement.

“That’s the man—here he comes,” cried the foremost one, whom I
recognized as the lawyer who had previously called upon me alone.

“You must take him away, sir, at once,” cried a portly person among
them, advancing upon me, and whom I knew to be the landlord of
No.—Wall-street. “These gentlemen, my tenants, cannot stand it any
longer; Mr. B—” pointing to the lawyer, “has turned him out of his
room, and he now persists in haunting the building generally, sitting
upon the banisters of the stairs by day, and sleeping in the entry by
night. Every body is concerned; clients are leaving the offices; some
fears are entertained of a mob; something you must do, and that without
delay.”

Aghast at this torrent, I fell back before it, and would fain have
locked myself in my new quarters. In vain I persisted that Bartleby was
nothing to me—no more than to any one else. In vain:—I was the last
person known to have any thing to do with him, and they held me to the
terrible account. Fearful then of being exposed in the papers (as one
person present obscurely threatened) I considered the matter, and at
length said, that if the lawyer would give me a confidential interview
with the scrivener, in his (the lawyer’s) own room, I would that
afternoon strive my best to rid them of the nuisance they complained
of.

Going up stairs to my old haunt, there was Bartleby silently sitting
upon the banister at the landing.

“What are you doing here, Bartleby?” said I.

“Sitting upon the banister,” he mildly replied.

I motioned him into the lawyer’s room, who then left us.

“Bartleby,” said I, “are you aware that you are the cause of great
tribulation to me, by persisting in occupying the entry after being
dismissed from the office?”

No answer.

“Now one of two things must take place. Either you must do something,
or something must be done to you. Now what sort of business would you
like to engage in? Would you like to re-engage in copying for some
one?”

“No; I would prefer not to make any change.”

“Would you like a clerkship in a dry-goods store?”

“There is too much confinement about that. No, I would not like a
clerkship; but I am not particular.”

“Too much confinement,” I cried, “why you keep yourself confined all
the time!”

“I would prefer not to take a clerkship,” he rejoined, as if to settle
that little item at once.

“How would a bar-tender’s business suit you? There is no trying of the
eyesight in that.”

“I would not like it at all; though, as I said before, I am not
particular.”

His unwonted wordiness inspirited me. I returned to the charge.

“Well then, would you like to travel through the country collecting
bills for the merchants? That would improve your health.”

“No, I would prefer to be doing something else.”

“How then would going as a companion to Europe, to entertain some young
gentleman with your conversation,—how would that suit you?”

“Not at all. It does not strike me that there is any thing definite
about that. I like to be stationary. But I am not particular.”

“Stationary you shall be then,” I cried, now losing all patience, and
for the first time in all my exasperating connection with him fairly
flying into a passion. “If you do not go away from these premises
before night, I shall feel bound—indeed I _am_ bound—to—to—to quit the
premises myself!” I rather absurdly concluded, knowing not with what
possible threat to try to frighten his immobility into compliance.
Despairing of all further efforts, I was precipitately leaving him,
when a final thought occurred to me—one which had not been wholly
unindulged before.

“Bartleby,” said I, in the kindest tone I could assume under such
exciting circumstances, “will you go home with me now—not to my office,
but my dwelling—and remain there till we can conclude upon some
convenient arrangement for you at our leisure? Come, let us start now,
right away.”

“No: at present I would prefer not to make any change at all.”

I answered nothing; but effectually dodging every one by the suddenness
and rapidity of my flight, rushed from the building, ran up Wall-street
towards Broadway, and jumping into the first omnibus was soon removed
from pursuit. As soon as tranquility returned I distinctly perceived
that I had now done all that I possibly could, both in respect to the
demands of the landlord and his tenants, and with regard to my own
desire and sense of duty, to benefit Bartleby, and shield him from rude
persecution. I now strove to be entirely care-free and quiescent; and
my conscience justified me in the attempt; though indeed it was not so
successful as I could have wished. So fearful was I of being again
hunted out by the incensed landlord and his exasperated tenants, that,
surrendering my business to Nippers, for a few days I drove about the
upper part of the town and through the suburbs, in my rockaway; crossed
over to Jersey City and Hoboken, and paid fugitive visits to
Manhattanville and Astoria. In fact I almost lived in my rockaway for
the time.

When again I entered my office, lo, a note from the landlord lay upon
the desk. I opened it with trembling hands. It informed me that the
writer had sent to the police, and had Bartleby removed to the Tombs as
a vagrant. Moreover, since I knew more about him than any one else, he
wished me to appear at that place, and make a suitable statement of the
facts. These tidings had a conflicting effect upon me. At first I was
indignant; but at last almost approved. The landlord’s energetic,
summary disposition had led him to adopt a procedure which I do not
think I would have decided upon myself; and yet as a last resort, under
such peculiar circumstances, it seemed the only plan.

As I afterwards learned, the poor scrivener, when told that he must be
conducted to the Tombs, offered not the slightest obstacle, but in his
pale unmoving way, silently acquiesced.

Some of the compassionate and curious bystanders joined the party; and
headed by one of the constables arm in arm with Bartleby, the silent
procession filed its way through all the noise, and heat, and joy of
the roaring thoroughfares at noon.

The same day I received the note I went to the Tombs, or to speak more
properly, the Halls of Justice. Seeking the right officer, I stated the
purpose of my call, and was informed that the individual I described
was indeed within. I then assured the functionary that Bartleby was a
perfectly honest man, and greatly to be compassionated, however
unaccountably eccentric. I narrated all I knew, and closed by
suggesting the idea of letting him remain in as indulgent confinement
as possible till something less harsh might be done—though indeed I
hardly knew what. At all events, if nothing else could be decided upon,
the alms-house must receive him. I then begged to have an interview.

Being under no disgraceful charge, and quite serene and harmless in all
his ways, they had permitted him freely to wander about the prison, and
especially in the inclosed grass-platted yard thereof. And so I found
him there, standing all alone in the quietest of the yards, his face
towards a high wall, while all around, from the narrow slits of the
jail windows, I thought I saw peering out upon him the eyes of
murderers and thieves.

“Bartleby!”

“I know you,” he said, without looking round,—“and I want nothing to
say to you.”

“It was not I that brought you here, Bartleby,” said I, keenly pained
at his implied suspicion. “And to you, this should not be so vile a
place. Nothing reproachful attaches to you by being here. And see, it
is not so sad a place as one might think. Look, there is the sky, and
here is the grass.”

“I know where I am,” he replied, but would say nothing more, and so I
left him.

As I entered the corridor again, a broad meat-like man, in an apron,
accosted me, and jerking his thumb over his shoulder said—“Is that your
friend?”

“Yes.”

“Does he want to starve? If he does, let him live on the prison fare,
that’s all.”

“Who are you?” asked I, not knowing what to make of such an
unofficially speaking person in such a place.

“I am the grub-man. Such gentlemen as have friends here, hire me to
provide them with something good to eat.”

“Is this so?” said I, turning to the turnkey.

He said it was.

“Well then,” said I, slipping some silver into the grub-man’s hands
(for so they called him). “I want you to give particular attention to
my friend there; let him have the best dinner you can get. And you must
be as polite to him as possible.”

“Introduce me, will you?” said the grub-man, looking at me with an
expression which seemed to say he was all impatience for an opportunity
to give a specimen of his breeding.

Thinking it would prove of benefit to the scrivener, I acquiesced; and
asking the grub-man his name, went up with him to Bartleby.

“Bartleby, this is Mr. Cutlets; you will find him very useful to you.”

“Your sarvant, sir, your sarvant,” said the grub-man, making a low
salutation behind his apron. “Hope you find it pleasant here,
sir;—spacious grounds—cool apartments, sir—hope you’ll stay with us
some time—try to make it agreeable. May Mrs. Cutlets and I have the
pleasure of your company to dinner, sir, in Mrs. Cutlets’ private
room?”

“I prefer not to dine to-day,” said Bartleby, turning away. “It would
disagree with me; I am unused to dinners.” So saying he slowly moved to
the other side of the inclosure, and took up a position fronting the
dead-wall.

“How’s this?” said the grub-man, addressing me with a stare of
astonishment. “He’s odd, aint he?”

“I think he is a little deranged,” said I, sadly.

“Deranged? deranged is it? Well now, upon my word, I thought that
friend of yourn was a gentleman forger; they are always pale and
genteel-like, them forgers. I can’t pity’em—can’t help it, sir. Did you
know Monroe Edwards?” he added touchingly, and paused. Then, laying his
hand pityingly on my shoulder, sighed, “he died of consumption at
Sing-Sing. So you weren’t acquainted with Monroe?”

“No, I was never socially acquainted with any forgers. But I cannot
stop longer. Look to my friend yonder. You will not lose by it. I will
see you again.”

Some few days after this, I again obtained admission to the Tombs, and
went through the corridors in quest of Bartleby; but without finding
him.

“I saw him coming from his cell not long ago,” said a turnkey, “may be
he’s gone to loiter in the yards.”

So I went in that direction.

“Are you looking for the silent man?” said another turnkey passing me.
“Yonder he lies—sleeping in the yard there. ’Tis not twenty minutes
since I saw him lie down.”

The yard was entirely quiet. It was not accessible to the common
prisoners. The surrounding walls, of amazing thickness, kept off all
sounds behind them. The Egyptian character of the masonry weighed upon
me with its gloom. But a soft imprisoned turf grew under foot. The
heart of the eternal pyramids, it seemed, wherein, by some strange
magic, through the clefts, grass-seed, dropped by birds, had sprung.

Strangely huddled at the base of the wall, his knees drawn up, and
lying on his side, his head touching the cold stones, I saw the wasted
Bartleby. But nothing stirred. I paused; then went close up to him;
stooped over, and saw that his dim eyes were open; otherwise he seemed
profoundly sleeping. Something prompted me to touch him. I felt his
hand, when a tingling shiver ran up my arm and down my spine to my
feet.

The round face of the grub-man peered upon me now. “His dinner is
ready. Won’t he dine to-day, either? Or does he live without dining?”

“Lives without dining,” said I, and closed his eyes.

“Eh!—He’s asleep, aint he?”

“With kings and counselors,” murmured I.


There would seem little need for proceeding further in this history.
Imagination will readily supply the meager recital of poor Bartleby’s
interment. But ere parting with the reader, let me say, that if this
little narrative has sufficiently interested him, to awaken curiosity
as to who Bartleby was, and what manner of life he led prior to the
present narrator’s making his acquaintance, I can only reply, that in
such curiosity I fully share, but am wholly unable to gratify it. Yet
here I hardly know whether I should divulge one little item of rumor,
which came to my ear a few months after the scrivener’s decease. Upon
what basis it rested, I could never ascertain; and hence, how true it
is I cannot now tell. But inasmuch as this vague report has not been
without certain strange suggestive interest to me, however sad, it may
prove the same with some others; and so I will briefly mention it. The
report was this: that Bartleby had been a subordinate clerk in the Dead
Letter Office at Washington, from which he had been suddenly removed by
a change in the administration. When I think over this rumor, I cannot
adequately express the emotions which seize me. Dead letters! does it
not sound like dead men? Conceive a man by nature and misfortune prone
to a pallid hopelessness, can any business seem more fitted to heighten
it than that of continually handling these dead letters, and assorting
them for the flames? For by the cart-load they are annually burned.
Sometimes from out the folded paper the pale clerk takes a ring:—the
finger it was meant for, perhaps, moulders in the grave; a bank-note
sent in swiftest charity:—he whom it would relieve, nor eats nor
hungers any more; pardon for those who died despairing; hope for those
who died unhoping; good tidings for those who died stifled by
unrelieved calamities. On errands of life, these letters speed to
death.

Ah Bartleby! Ah humanity!
`,Cm="/tuitype-site/assets/call-of-cthulhu-BfeF24VQ.txt",Nm="/tuitype-site/assets/ulysses-CO7SL8Pt.txt",Vm="/tuitype-site/assets/alice-im-wunderland-5G93jCSV.txt",Dm={"‘":"'","’":"'","‚":"'","‛":"'","“":'"',"”":'"',"„":'"',"–":"-","—":"-","−":"-"," ":" ","…":"..."},xm=new RegExp(`[${Ko}]+`,"u"),Om=new RegExp(`\\n[${Ko}]*\\n`,"u");function Jo(n){let e=n.replace(/^﻿+/,"");return e=Array.from(e,t=>Dm[t]??t).join(""),e=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`),e.split(Om).map(t=>t.split(xm).filter(s=>s!=="").join(" ")).filter(t=>t!=="").join(`
`)}const Mm=new RegExp(`[^${Ko}]+ ?`,"gu");class Lm{text;width;lines=[];paraStart=[];starts=[];indexes=[];constructor(e,t){this.text=Qe(e),this.width=Math.max(t,1);let s=0;const i=e.split(`
`);i.forEach((r,a)=>{a&&this.lines.push({start:s-1,end:s-1,para:a-1}),this.paraStart.push(this.lines.length),this.wrap(Qe(r),s,a,a===i.length-1),s+=Qe(r).length+1}),this.lines.forEach((r,a)=>{r.start!==r.end&&(this.starts.push(r.start),this.indexes.push(a))})}wrap(e,t,s,i){let r=e.join("").match(Mm)?.map(c=>Qe(c))??[];r.length||(r=[[]]);let a=t,l=0;for(let c of r){for(;c.length>this.width;)l&&(this.lines.push({start:a,end:a+l,para:s}),a+=l,l=0),this.lines.push({start:a,end:a+this.width,para:s}),a+=this.width,c=c.slice(this.width);l&&l+c.length>this.width&&(this.lines.push({start:a,end:a+l,para:s}),a+=l,l=0),l+=c.length}this.lines.push({start:a,end:a+l+(i?0:1),para:s})}lineOf(e){let t=0,s=this.starts.length;for(;t<s;){const i=t+s>>1;e<this.starts[i]?s=i:t=i+1}return this.indexes[Math.max(t-1,0)]}initialTop(e,t){const s=this.lineOf(e),i=this.paraStart[this.lines[s].para];return s-i<t?i:s}scroll(e,t,s){const i=this.lineOf(t);if(i<e)return this.initialTop(t,s);for(;i>=e+s;){const r=this.paraStart.find(a=>a>e);if(r===void 0||r>i)return i-s+1;e=r}return e}}const Kr=1e4,Fm=3e3,Bm=100,Um=1,jm=60;class Zl{history=[];best=0;view;at=null;session;constructor(e){this.session=e,this.view=this.compute(null)}update(e){return this.at!==null&&e-this.at<Um?!1:(this.at=e,this.view=this.compute(e),this.session.keystrokes&&(this.history.push(this.view.wpm),this.history.length>jm&&this.history.shift(),this.session.active>=Kr/1e3&&(this.best=Math.max(this.best,this.view.wpm))),!0)}refresh(e){this.view=this.compute(e)}window(){const e=this.session,t=e.typicalInterval*1e3;let s=0,i=0;for(let r=e.events.length-1;r>=0&&!(i>=Kr);r--){const a=e.events[r];i+=a[1]!==null&&a[1]<=wo*1e3?a[1]:a[1]!==null?t:0,s+=a[5]!==Be?1:0}return[s,Math.max(Math.min(i,Kr),Fm)]}compute(e){const t=this.session,[s,i]=this.window(),r=e!==null&&t.paused(e),a=[];for(let d=t.events.length-1;d>=0&&a.length<Bm;d--)t.events[d][5]!==Be&&a.push(t.events[d][5]);let l=0;for(let d=t.events.length-1;d>=0&&t.events[d][5]!==En;d--)l+=t.events[d][5]!==Be?1:0;const c=a.filter(d=>d===En).length;return{wpm:r||!t.keystrokes?0:s/5/(i/6e4),paused:r,avg:t.wpm,accuracy:a.length?100*(a.length-c)/a.length:100,streak:l,errors:t.uncorrected,backspaces:t.backspaces,active:t.active,chars:t.keystrokes}}}function zc(n=Date.now()/1e3){const e=new Uint8Array(16);crypto.getRandomValues(e);let t=Math.floor(n*1e3);for(let i=5;i>=0;i--)e[i]=t%256,t=Math.floor(t/256);e[6]=112|e[6]&15,e[8]=128|e[8]&63;const s=[...e].map(i=>i.toString(16).padStart(2,"0")).join("");return`${s.slice(0,8)}-${s.slice(8,12)}-${s.slice(12,16)}-${s.slice(16,20)}-${s.slice(20)}`}async function Yo(n){const e=await crypto.subtle.digest("SHA-1",new TextEncoder().encode(n));return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}const $m=[{title:"The Call of Cthulhu",author:"H. P. Lovecraft",file:"call-of-cthulhu.txt",sha1:"40a9f9c43a4425730d51a738010324c2612e6ad0"},{title:"Ulysses",author:"James Joyce",file:"ulysses.txt",sha1:"abcc902b85ee17f96a48949a90c26fb166600458"},{title:"Alice's Abenteuer im Wunderland",author:"Lewis Carroll",file:"alice-im-wunderland.txt",sha1:"1a0c04897c427dd31fc1bbaff04416494818df74"}];async function qm(n,e,t){let s=0;for(const i of await n.books()){const r=e.find(l=>l.sha1===i.textSha1);if(!r||await n.getText(r.sha1))continue;const a=Jo(await t(r));await Yo(a)===r.sha1&&(await n.putText({sha1:r.sha1,title:i.title,text:a}),s+=1)}return s}const eh={title:"Bartleby, the Scrivener",author:"Herman Melville"},Hm={"call-of-cthulhu.txt":Cm,"ulysses.txt":Nm,"alice-im-wunderland.txt":Vm},vo=$m.map(n=>({...n,url:Hm[n.file]}));async function Gc(n){const e=await fetch(n.url);if(!e.ok)throw new Error(`could not load ${n.title} (${e.status})`);return e.text()}async function Wm(n,e){return Xo(n,await Gc(e),e.title,e.author)}function zm(n){return qm(n,vo,Gc)}async function Xo(n,e,t,s=null,i=null){const r=Jo(e);if(!r)throw new Error("the file has no text");const a=await Yo(r);await n.getText(a)||await n.putText({sha1:a,title:t,text:r});const l=await n.bookForText(a,t);if(s!==null&&s!==l.author||i!==null&&i!==l.pages||t!==l.title){const d={...l,title:t,author:s??l.author,pages:i??l.pages,updatedAt:Date.now()/1e3};return await n.putBook(d),d}return l}async function Gm(n){const e=Jo(Xl),t=await Yo(e),s=(await n.books()).find(i=>i.textSha1===t);return s&&await n.getText(t)?s:Xo(n,Xl,s?.title??eh.title,s?.author??eh.author,s?.pages??null)}async function Km(n,e,t){const s=await n.getBook(e);s&&await n.putBook({...s,...t,updatedAt:Date.now()/1e3})}async function Kc(n){return{germanFree:await n.getMeta("germanFree")===!0,livePanel:await n.getMeta("livePanel")===!0}}async function Qm(n,e){await n.setMeta("germanFree",e.germanFree),await n.setMeta("livePanel",e.livePanel)}const Jm=()=>{};var th={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qc=function(n){const e=[];let t=0;for(let s=0;s<n.length;s++){let i=n.charCodeAt(s);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Ym=function(n){const e=[];let t=0,s=0;for(;t<n.length;){const i=n[t++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=n[t++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=n[t++],a=n[t++],l=n[t++],c=((i&7)<<18|(r&63)<<12|(a&63)<<6|l&63)-65536;e[s++]=String.fromCharCode(55296+(c>>10)),e[s++]=String.fromCharCode(56320+(c&1023))}else{const r=n[t++],a=n[t++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|a&63)}}return e.join("")},Jc={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<n.length;i+=3){const r=n[i],a=i+1<n.length,l=a?n[i+1]:0,c=i+2<n.length,d=c?n[i+2]:0,m=r>>2,g=(r&3)<<4|l>>4;let _=(l&15)<<2|d>>6,A=d&63;c||(A=64,a||(_=64)),s.push(t[m],t[g],t[_],t[A])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Qc(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Ym(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<n.length;){const r=t[n.charAt(i++)],l=i<n.length?t[n.charAt(i)]:0;++i;const d=i<n.length?t[n.charAt(i)]:64;++i;const g=i<n.length?t[n.charAt(i)]:64;if(++i,r==null||l==null||d==null||g==null)throw new Xm;const _=r<<2|l>>4;if(s.push(_),d!==64){const A=l<<4&240|d>>2;if(s.push(A),g!==64){const P=d<<6&192|g;s.push(P)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class Xm extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Zm=function(n){const e=Qc(n);return Jc.encodeByteArray(e,!0)},Ri=function(n){return Zm(n).replace(/\./g,"")},Yc=function(n){try{return Jc.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ep(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tp=()=>ep().__FIREBASE_DEFAULTS__,np=()=>{if(typeof process>"u"||typeof th>"u")return;const n=th.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},sp=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&Yc(n[1]);return e&&JSON.parse(e)},Zi=()=>{try{return Jm()||tp()||np()||sp()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Xc=n=>{var e,t;return(t=(e=Zi())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},ip=n=>{const e=Xc(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},Zc=()=>{var n;return(n=Zi())===null||n===void 0?void 0:n.config},eu=n=>{var e;return(e=Zi())===null||e===void 0?void 0:e[`_${n}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rp{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dn(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function tu(n){return(await fetch(n,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function op(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},s=e||"demo-project",i=n.iat||0,r=n.sub||n.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const a=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Ri(JSON.stringify(t)),Ri(JSON.stringify(a)),""].join(".")}const fs={};function ap(){const n={prod:[],emulator:[]};for(const e of Object.keys(fs))fs[e]?n.emulator.push(e):n.prod.push(e);return n}function lp(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let nh=!1;function nu(n,e){if(typeof window>"u"||typeof document>"u"||!Dn(window.location.host)||fs[n]===e||fs[n]||nh)return;fs[n]=e;function t(_){return`__firebase__banner__${_}`}const s="__firebase__banner",r=ap().prod.length>0;function a(){const _=document.getElementById(s);_&&_.remove()}function l(_){_.style.display="flex",_.style.background="#7faaf0",_.style.position="fixed",_.style.bottom="5px",_.style.left="5px",_.style.padding=".5em",_.style.borderRadius="5px",_.style.alignItems="center"}function c(_,A){_.setAttribute("width","24"),_.setAttribute("id",A),_.setAttribute("height","24"),_.setAttribute("viewBox","0 0 24 24"),_.setAttribute("fill","none"),_.style.marginLeft="-6px"}function d(){const _=document.createElement("span");return _.style.cursor="pointer",_.style.marginLeft="16px",_.style.fontSize="24px",_.innerHTML=" &times;",_.onclick=()=>{nh=!0,a()},_}function m(_,A){_.setAttribute("id",A),_.innerText="Learn more",_.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",_.setAttribute("target","__blank"),_.style.paddingLeft="5px",_.style.textDecoration="underline"}function g(){const _=lp(s),A=t("text"),P=document.getElementById(A)||document.createElement("span"),V=t("learnmore"),C=document.getElementById(V)||document.createElement("a"),W=t("preprendIcon"),j=document.getElementById(W)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(_.created){const D=_.element;l(D),m(C,V);const $=d();c(j,W),D.append(j,P,C,$),document.body.appendChild(D)}r?(P.innerText="Preview backend disconnected.",j.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(j.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,P.innerText="Preview backend running in this workspace."),P.setAttribute("id",A)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",g):g()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Se(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function hp(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Se())}function cp(){var n;const e=(n=Zi())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function up(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function dp(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function fp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function mp(){const n=Se();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function pp(){return!cp()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function gp(){try{return typeof indexedDB=="object"}catch{return!1}}function yp(){return new Promise((n,e)=>{try{let t=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var r;e(((r=i.error)===null||r===void 0?void 0:r.message)||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wp="FirebaseError";class yt extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=wp,Object.setPrototypeOf(this,yt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Rs.prototype.create)}}class Rs{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){const s=t[0]||{},i=`${this.service}/${e}`,r=this.errors[e],a=r?_p(r,s):"Error",l=`${this.serviceName}: ${a} (${i}).`;return new yt(i,l,s)}}function _p(n,e){return n.replace(vp,(t,s)=>{const i=e[s];return i!=null?String(i):`<${s}?>`})}const vp=/\{\$([^}]+)}/g;function Ip(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Yt(n,e){if(n===e)return!0;const t=Object.keys(n),s=Object.keys(e);for(const i of t){if(!s.includes(i))return!1;const r=n[i],a=e[i];if(sh(r)&&sh(a)){if(!Yt(r,a))return!1}else if(r!==a)return!1}for(const i of s)if(!t.includes(i))return!1;return!0}function sh(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ps(n){const e=[];for(const[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function bp(n,e){const t=new Tp(n,e);return t.subscribe.bind(t)}class Tp{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let i;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");Ep(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:s},i.next===void 0&&(i.next=Qr),i.error===void 0&&(i.error=Qr),i.complete===void 0&&(i.complete=Qr);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Ep(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Qr(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ye(n){return n&&n._delegate?n._delegate:n}class Xt{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kt="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ap{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const s=new rp;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:t});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const s=this.normalizeInstanceIdentifier(e?.identifier),i=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(r){if(i)return null;throw r}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Sp(e))try{this.getOrInitializeService({instanceIdentifier:Kt})}catch{}for(const[t,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(t);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=Kt){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Kt){return this.instances.has(e)}getOptions(e=Kt){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:t});for(const[r,a]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(r);s===l&&a.resolve(i)}return i}onInit(e,t){var s;const i=this.normalizeInstanceIdentifier(t),r=(s=this.onInitCallbacks.get(i))!==null&&s!==void 0?s:new Set;r.add(e),this.onInitCallbacks.set(i,r);const a=this.instances.get(i);return a&&e(a,i),()=>{r.delete(e)}}invokeOnInitCallbacks(e,t){const s=this.onInitCallbacks.get(t);if(s)for(const i of s)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:kp(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Kt){return this.component?this.component.multipleInstances?e:Kt:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function kp(n){return n===Kt?void 0:n}function Sp(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rp{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Ap(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var z;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(z||(z={}));const Pp={debug:z.DEBUG,verbose:z.VERBOSE,info:z.INFO,warn:z.WARN,error:z.ERROR,silent:z.SILENT},Cp=z.INFO,Np={[z.DEBUG]:"log",[z.VERBOSE]:"log",[z.INFO]:"info",[z.WARN]:"warn",[z.ERROR]:"error"},Vp=(n,e,...t)=>{if(e<n.logLevel)return;const s=new Date().toISOString(),i=Np[e];if(i)console[i](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Zo{constructor(e){this.name=e,this._logLevel=Cp,this._logHandler=Vp,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in z))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Pp[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,z.DEBUG,...e),this._logHandler(this,z.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,z.VERBOSE,...e),this._logHandler(this,z.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,z.INFO,...e),this._logHandler(this,z.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,z.WARN,...e),this._logHandler(this,z.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,z.ERROR,...e),this._logHandler(this,z.ERROR,...e)}}const Dp=(n,e)=>e.some(t=>n instanceof t);let ih,rh;function xp(){return ih||(ih=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Op(){return rh||(rh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const su=new WeakMap,Io=new WeakMap,iu=new WeakMap,Jr=new WeakMap,ea=new WeakMap;function Mp(n){const e=new Promise((t,s)=>{const i=()=>{n.removeEventListener("success",r),n.removeEventListener("error",a)},r=()=>{t(Rt(n.result)),i()},a=()=>{s(n.error),i()};n.addEventListener("success",r),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&su.set(t,n)}).catch(()=>{}),ea.set(e,n),e}function Lp(n){if(Io.has(n))return;const e=new Promise((t,s)=>{const i=()=>{n.removeEventListener("complete",r),n.removeEventListener("error",a),n.removeEventListener("abort",a)},r=()=>{t(),i()},a=()=>{s(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",r),n.addEventListener("error",a),n.addEventListener("abort",a)});Io.set(n,e)}let bo={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Io.get(n);if(e==="objectStoreNames")return n.objectStoreNames||iu.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Rt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Fp(n){bo=n(bo)}function Bp(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const s=n.call(Yr(this),e,...t);return iu.set(s,e.sort?e.sort():[e]),Rt(s)}:Op().includes(n)?function(...e){return n.apply(Yr(this),e),Rt(su.get(this))}:function(...e){return Rt(n.apply(Yr(this),e))}}function Up(n){return typeof n=="function"?Bp(n):(n instanceof IDBTransaction&&Lp(n),Dp(n,xp())?new Proxy(n,bo):n)}function Rt(n){if(n instanceof IDBRequest)return Mp(n);if(Jr.has(n))return Jr.get(n);const e=Up(n);return e!==n&&(Jr.set(n,e),ea.set(e,n)),e}const Yr=n=>ea.get(n);function jp(n,e,{blocked:t,upgrade:s,blocking:i,terminated:r}={}){const a=indexedDB.open(n,e),l=Rt(a);return s&&a.addEventListener("upgradeneeded",c=>{s(Rt(a.result),c.oldVersion,c.newVersion,Rt(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),l.then(c=>{r&&c.addEventListener("close",()=>r()),i&&c.addEventListener("versionchange",d=>i(d.oldVersion,d.newVersion,d))}).catch(()=>{}),l}const $p=["get","getKey","getAll","getAllKeys","count"],qp=["put","add","delete","clear"],Xr=new Map;function oh(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Xr.get(e))return Xr.get(e);const t=e.replace(/FromIndex$/,""),s=e!==t,i=qp.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(i||$p.includes(t)))return;const r=async function(a,...l){const c=this.transaction(a,i?"readwrite":"readonly");let d=c.store;return s&&(d=d.index(l.shift())),(await Promise.all([d[t](...l),i&&c.done]))[0]};return Xr.set(e,r),r}Fp(n=>({...n,get:(e,t,s)=>oh(e,t)||n.get(e,t,s),has:(e,t)=>!!oh(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hp{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Wp(t)){const s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}}function Wp(n){const e=n.getComponent();return e?.type==="VERSION"}const To="@firebase/app",ah="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ft=new Zo("@firebase/app"),zp="@firebase/app-compat",Gp="@firebase/analytics-compat",Kp="@firebase/analytics",Qp="@firebase/app-check-compat",Jp="@firebase/app-check",Yp="@firebase/auth",Xp="@firebase/auth-compat",Zp="@firebase/database",eg="@firebase/data-connect",tg="@firebase/database-compat",ng="@firebase/functions",sg="@firebase/functions-compat",ig="@firebase/installations",rg="@firebase/installations-compat",og="@firebase/messaging",ag="@firebase/messaging-compat",lg="@firebase/performance",hg="@firebase/performance-compat",cg="@firebase/remote-config",ug="@firebase/remote-config-compat",dg="@firebase/storage",fg="@firebase/storage-compat",mg="@firebase/firestore",pg="@firebase/ai",gg="@firebase/firestore-compat",yg="firebase",wg="11.10.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Eo="[DEFAULT]",_g={[To]:"fire-core",[zp]:"fire-core-compat",[Kp]:"fire-analytics",[Gp]:"fire-analytics-compat",[Jp]:"fire-app-check",[Qp]:"fire-app-check-compat",[Yp]:"fire-auth",[Xp]:"fire-auth-compat",[Zp]:"fire-rtdb",[eg]:"fire-data-connect",[tg]:"fire-rtdb-compat",[ng]:"fire-fn",[sg]:"fire-fn-compat",[ig]:"fire-iid",[rg]:"fire-iid-compat",[og]:"fire-fcm",[ag]:"fire-fcm-compat",[lg]:"fire-perf",[hg]:"fire-perf-compat",[cg]:"fire-rc",[ug]:"fire-rc-compat",[dg]:"fire-gcs",[fg]:"fire-gcs-compat",[mg]:"fire-fst",[gg]:"fire-fst-compat",[pg]:"fire-vertex","fire-js":"fire-js",[yg]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pi=new Map,vg=new Map,Ao=new Map;function lh(n,e){try{n.container.addComponent(e)}catch(t){ft.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function An(n){const e=n.name;if(Ao.has(e))return ft.debug(`There were multiple attempts to register component ${e}.`),!1;Ao.set(e,n);for(const t of Pi.values())lh(t,n);for(const t of vg.values())lh(t,n);return!0}function ta(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Fe(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ig={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Pt=new Rs("app","Firebase",Ig);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bg{constructor(e,t,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Xt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Pt.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xn=wg;function ru(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const s=Object.assign({name:Eo,automaticDataCollectionEnabled:!0},e),i=s.name;if(typeof i!="string"||!i)throw Pt.create("bad-app-name",{appName:String(i)});if(t||(t=Zc()),!t)throw Pt.create("no-options");const r=Pi.get(i);if(r){if(Yt(t,r.options)&&Yt(s,r.config))return r;throw Pt.create("duplicate-app",{appName:i})}const a=new Rp(i);for(const c of Ao.values())a.addComponent(c);const l=new bg(t,s,a);return Pi.set(i,l),l}function ou(n=Eo){const e=Pi.get(n);if(!e&&n===Eo&&Zc())return ru();if(!e)throw Pt.create("no-app",{appName:n});return e}function Ct(n,e,t){var s;let i=(s=_g[n])!==null&&s!==void 0?s:n;t&&(i+=`-${t}`);const r=i.match(/\s|\//),a=e.match(/\s|\//);if(r||a){const l=[`Unable to register library "${i}" with version "${e}":`];r&&l.push(`library name "${i}" contains illegal characters (whitespace or "/")`),r&&a&&l.push("and"),a&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),ft.warn(l.join(" "));return}An(new Xt(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tg="firebase-heartbeat-database",Eg=1,_s="firebase-heartbeat-store";let Zr=null;function au(){return Zr||(Zr=jp(Tg,Eg,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(_s)}catch(t){console.warn(t)}}}}).catch(n=>{throw Pt.create("idb-open",{originalErrorMessage:n.message})})),Zr}async function Ag(n){try{const t=(await au()).transaction(_s),s=await t.objectStore(_s).get(lu(n));return await t.done,s}catch(e){if(e instanceof yt)ft.warn(e.message);else{const t=Pt.create("idb-get",{originalErrorMessage:e?.message});ft.warn(t.message)}}}async function hh(n,e){try{const s=(await au()).transaction(_s,"readwrite");await s.objectStore(_s).put(e,lu(n)),await s.done}catch(t){if(t instanceof yt)ft.warn(t.message);else{const s=Pt.create("idb-set",{originalErrorMessage:t?.message});ft.warn(s.message)}}}function lu(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kg=1024,Sg=30;class Rg{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Cg(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=ch();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(a=>a.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>Sg){const a=Ng(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){ft.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=ch(),{heartbeatsToSend:s,unsentEntries:i}=Pg(this._heartbeatsCache.heartbeats),r=Ri(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(t){return ft.warn(t),""}}}function ch(){return new Date().toISOString().substring(0,10)}function Pg(n,e=kg){const t=[];let s=n.slice();for(const i of n){const r=t.find(a=>a.agent===i.agent);if(r){if(r.dates.push(i.date),uh(t)>e){r.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),uh(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}class Cg{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return gp()?yp().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await Ag(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return hh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return hh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function uh(n){return Ri(JSON.stringify({version:2,heartbeats:n})).length}function Ng(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vg(n){An(new Xt("platform-logger",e=>new Hp(e),"PRIVATE")),An(new Xt("heartbeat",e=>new Rg(e),"PRIVATE")),Ct(To,ah,n),Ct(To,ah,"esm2017"),Ct("fire-js","")}Vg("");function na(n,e){var t={};for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&e.indexOf(s)<0&&(t[s]=n[s]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,s=Object.getOwnPropertySymbols(n);i<s.length;i++)e.indexOf(s[i])<0&&Object.prototype.propertyIsEnumerable.call(n,s[i])&&(t[s[i]]=n[s[i]]);return t}function hu(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Dg=hu,cu=new Rs("auth","Firebase",hu());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ci=new Zo("@firebase/auth");function xg(n,...e){Ci.logLevel<=z.WARN&&Ci.warn(`Auth (${xn}): ${n}`,...e)}function pi(n,...e){Ci.logLevel<=z.ERROR&&Ci.error(`Auth (${xn}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nt(n,...e){throw ia(n,...e)}function He(n,...e){return ia(n,...e)}function sa(n,e,t){const s=Object.assign(Object.assign({},Dg()),{[e]:t});return new Rs("auth","Firebase",s).create(e,{appName:n.name})}function Nt(n){return sa(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function uu(n,e,t){const s=t;if(!(e instanceof s))throw s.name!==e.constructor.name&&nt(n,"argument-error"),sa(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function ia(n,...e){if(typeof n!="string"){const t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=n.name),n._errorFactory.create(t,...s)}return cu.create(n,...e)}function F(n,e,...t){if(!n)throw ia(e,...t)}function ct(n){const e="INTERNAL ASSERTION FAILED: "+n;throw pi(e),new Error(e)}function mt(n,e){n||ct(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ko(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function Og(){return dh()==="http:"||dh()==="https:"}function dh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mg(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Og()||dp()||"connection"in navigator)?navigator.onLine:!0}function Lg(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cs{constructor(e,t){this.shortDelay=e,this.longDelay=t,mt(t>e,"Short delay should be less than long delay!"),this.isMobile=hp()||fp()}get(){return Mg()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ra(n,e){mt(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class du{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;ct("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;ct("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;ct("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fg={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bg=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Ug=new Cs(3e4,6e4);function oa(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function On(n,e,t,s,i={}){return fu(n,i,async()=>{let r={},a={};s&&(e==="GET"?a=s:r={body:JSON.stringify(s)});const l=Ps(Object.assign({key:n.config.apiKey},a)).slice(1),c=await n._getAdditionalHeaders();c["Content-Type"]="application/json",n.languageCode&&(c["X-Firebase-Locale"]=n.languageCode);const d=Object.assign({method:e,headers:c},r);return up()||(d.referrerPolicy="no-referrer"),n.emulatorConfig&&Dn(n.emulatorConfig.host)&&(d.credentials="include"),du.fetch()(await mu(n,n.config.apiHost,t,l),d)})}async function fu(n,e,t){n._canInitEmulator=!1;const s=Object.assign(Object.assign({},Fg),e);try{const i=new $g(n),r=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();const a=await r.json();if("needConfirmation"in a)throw ii(n,"account-exists-with-different-credential",a);if(r.ok&&!("errorMessage"in a))return a;{const l=r.ok?a.errorMessage:a.error.message,[c,d]=l.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw ii(n,"credential-already-in-use",a);if(c==="EMAIL_EXISTS")throw ii(n,"email-already-in-use",a);if(c==="USER_DISABLED")throw ii(n,"user-disabled",a);const m=s[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw sa(n,m,d);nt(n,m)}}catch(i){if(i instanceof yt)throw i;nt(n,"network-request-failed",{message:String(i)})}}async function jg(n,e,t,s,i={}){const r=await On(n,e,t,s,i);return"mfaPendingCredential"in r&&nt(n,"multi-factor-auth-required",{_serverResponse:r}),r}async function mu(n,e,t,s){const i=`${e}${t}?${s}`,r=n,a=r.config.emulator?ra(n.config,i):`${n.config.apiScheme}://${i}`;return Bg.includes(t)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(a).toString():a}class $g{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(He(this.auth,"network-request-failed")),Ug.get())})}}function ii(n,e,t){const s={appName:n.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);const i=He(n,e,s);return i.customData._tokenResponse=t,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qg(n,e){return On(n,"POST","/v1/accounts:delete",e)}async function Ni(n,e){return On(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ms(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Hg(n,e=!1){const t=ye(n),s=await t.getIdToken(e),i=aa(s);F(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");const r=typeof i.firebase=="object"?i.firebase:void 0,a=r?.sign_in_provider;return{claims:i,token:s,authTime:ms(eo(i.auth_time)),issuedAtTime:ms(eo(i.iat)),expirationTime:ms(eo(i.exp)),signInProvider:a||null,signInSecondFactor:r?.sign_in_second_factor||null}}function eo(n){return Number(n)*1e3}function aa(n){const[e,t,s]=n.split(".");if(e===void 0||t===void 0||s===void 0)return pi("JWT malformed, contained fewer than 3 sections"),null;try{const i=Yc(t);return i?JSON.parse(i):(pi("Failed to decode base64 JWT payload"),null)}catch(i){return pi("Caught error parsing JWT payload as JSON",i?.toString()),null}}function fh(n){const e=aa(n);return F(e,"internal-error"),F(typeof e.exp<"u","internal-error"),F(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vs(n,e,t=!1){if(t)return e;try{return await e}catch(s){throw s instanceof yt&&Wg(s)&&n.auth.currentUser===n&&await n.auth.signOut(),s}}function Wg({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zg{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class So{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=ms(this.lastLoginAt),this.creationTime=ms(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Vi(n){var e;const t=n.auth,s=await n.getIdToken(),i=await vs(n,Ni(t,{idToken:s}));F(i?.users.length,t,"internal-error");const r=i.users[0];n._notifyReloadListener(r);const a=!((e=r.providerUserInfo)===null||e===void 0)&&e.length?pu(r.providerUserInfo):[],l=Kg(n.providerData,a),c=n.isAnonymous,d=!(n.email&&r.passwordHash)&&!l?.length,m=c?d:!1,g={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:l,metadata:new So(r.createdAt,r.lastLoginAt),isAnonymous:m};Object.assign(n,g)}async function Gg(n){const e=ye(n);await Vi(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Kg(n,e){return[...n.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function pu(n){return n.map(e=>{var{providerId:t}=e,s=na(e,["providerId"]);return{providerId:t,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Qg(n,e){const t=await fu(n,{},async()=>{const s=Ps({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=n.config,a=await mu(n,i,"/v1/token",`key=${r}`),l=await n._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:l,body:s};return n.emulatorConfig&&Dn(n.emulatorConfig.host)&&(c.credentials="include"),du.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Jg(n,e){return On(n,"POST","/v2/accounts:revokeToken",oa(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yn{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){F(e.idToken,"internal-error"),F(typeof e.idToken<"u","internal-error"),F(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):fh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){F(e.length!==0,"internal-error");const t=fh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(F(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:s,refreshToken:i,expiresIn:r}=await Qg(e,t);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){const{refreshToken:s,accessToken:i,expirationTime:r}=t,a=new yn;return s&&(F(typeof s=="string","internal-error",{appName:e}),a.refreshToken=s),i&&(F(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),r&&(F(typeof r=="number","internal-error",{appName:e}),a.expirationTime=r),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new yn,this.toJSON())}_performRefresh(){return ct("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bt(n,e){F(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class qe{constructor(e){var{uid:t,auth:s,stsTokenManager:i}=e,r=na(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new zg(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=s,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new So(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const t=await vs(this,this.stsTokenManager.getToken(this.auth,e));return F(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Hg(this,e)}reload(){return Gg(this)}_assign(e){this!==e&&(F(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new qe(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){F(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await Vi(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Fe(this.auth.app))return Promise.reject(Nt(this.auth));const e=await this.getIdToken();return await vs(this,qg(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var s,i,r,a,l,c,d,m;const g=(s=t.displayName)!==null&&s!==void 0?s:void 0,_=(i=t.email)!==null&&i!==void 0?i:void 0,A=(r=t.phoneNumber)!==null&&r!==void 0?r:void 0,P=(a=t.photoURL)!==null&&a!==void 0?a:void 0,V=(l=t.tenantId)!==null&&l!==void 0?l:void 0,C=(c=t._redirectEventId)!==null&&c!==void 0?c:void 0,W=(d=t.createdAt)!==null&&d!==void 0?d:void 0,j=(m=t.lastLoginAt)!==null&&m!==void 0?m:void 0,{uid:D,emailVerified:$,isAnonymous:_e,providerData:re,stsTokenManager:I}=t;F(D&&I,e,"internal-error");const p=yn.fromJSON(this.name,I);F(typeof D=="string",e,"internal-error"),bt(g,e.name),bt(_,e.name),F(typeof $=="boolean",e,"internal-error"),F(typeof _e=="boolean",e,"internal-error"),bt(A,e.name),bt(P,e.name),bt(V,e.name),bt(C,e.name),bt(W,e.name),bt(j,e.name);const w=new qe({uid:D,auth:e,email:_,emailVerified:$,displayName:g,isAnonymous:_e,photoURL:P,phoneNumber:A,tenantId:V,stsTokenManager:p,createdAt:W,lastLoginAt:j});return re&&Array.isArray(re)&&(w.providerData=re.map(v=>Object.assign({},v))),C&&(w._redirectEventId=C),w}static async _fromIdTokenResponse(e,t,s=!1){const i=new yn;i.updateFromServerResponse(t);const r=new qe({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await Vi(r),r}static async _fromGetAccountInfoResponse(e,t,s){const i=t.users[0];F(i.localId!==void 0,"internal-error");const r=i.providerUserInfo!==void 0?pu(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!r?.length,l=new yn;l.updateFromIdToken(s);const c=new qe({uid:i.localId,auth:e,stsTokenManager:l,isAnonymous:a}),d={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:r,metadata:new So(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!r?.length};return Object.assign(c,d),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mh=new Map;function ut(n){mt(n instanceof Function,"Expected a class definition");let e=mh.get(n);return e?(mt(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,mh.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gu{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}gu.type="NONE";const ph=gu;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gi(n,e,t){return`firebase:${n}:${e}:${t}`}class wn{constructor(e,t,s){this.persistence=e,this.auth=t,this.userKey=s;const{config:i,name:r}=this.auth;this.fullUserKey=gi(this.userKey,i.apiKey,r),this.fullPersistenceKey=gi("persistence",i.apiKey,r),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Ni(this.auth,{idToken:e}).catch(()=>{});return t?qe._fromGetAccountInfoResponse(this.auth,t,e):null}return qe._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,s="authUser"){if(!t.length)return new wn(ut(ph),e,s);const i=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let r=i[0]||ut(ph);const a=gi(s,e.config.apiKey,e.name);let l=null;for(const d of t)try{const m=await d._get(a);if(m){let g;if(typeof m=="string"){const _=await Ni(e,{idToken:m}).catch(()=>{});if(!_)break;g=await qe._fromGetAccountInfoResponse(e,_,m)}else g=qe._fromJSON(e,m);d!==r&&(l=g),r=d;break}}catch{}const c=i.filter(d=>d._shouldAllowMigration);return!r._shouldAllowMigration||!c.length?new wn(r,e,s):(r=c[0],l&&await r._set(a,l.toJSON()),await Promise.all(t.map(async d=>{if(d!==r)try{await d._remove(a)}catch{}})),new wn(r,e,s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gh(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(vu(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(yu(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(bu(e))return"Blackberry";if(Tu(e))return"Webos";if(wu(e))return"Safari";if((e.includes("chrome/")||_u(e))&&!e.includes("edge/"))return"Chrome";if(Iu(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=n.match(t);if(s?.length===2)return s[1]}return"Other"}function yu(n=Se()){return/firefox\//i.test(n)}function wu(n=Se()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function _u(n=Se()){return/crios\//i.test(n)}function vu(n=Se()){return/iemobile/i.test(n)}function Iu(n=Se()){return/android/i.test(n)}function bu(n=Se()){return/blackberry/i.test(n)}function Tu(n=Se()){return/webos/i.test(n)}function la(n=Se()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Yg(n=Se()){var e;return la(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function Xg(){return mp()&&document.documentMode===10}function Eu(n=Se()){return la(n)||Iu(n)||Tu(n)||bu(n)||/windows phone/i.test(n)||vu(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Au(n,e=[]){let t;switch(n){case"Browser":t=gh(Se());break;case"Worker":t=`${gh(Se())}-${n}`;break;default:t=n}const s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${xn}/${s}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zg{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const s=r=>new Promise((a,l)=>{try{const c=e(r);a(c)}catch(c){l(c)}});s.onAbort=t,this.queue.push(s);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(const i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s?.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ey(n,e={}){return On(n,"GET","/v2/passwordPolicy",oa(n,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ty=6;class ny{constructor(e){var t,s,i,r;const a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:ty,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(r=e.forceUpgradeOnSignin)!==null&&r!==void 0?r:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,s,i,r,a,l;const c={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,c),this.validatePasswordCharacterOptions(e,c),c.isValid&&(c.isValid=(t=c.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),c.isValid&&(c.isValid=(s=c.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),c.isValid&&(c.isValid=(i=c.containsLowercaseLetter)!==null&&i!==void 0?i:!0),c.isValid&&(c.isValid=(r=c.containsUppercaseLetter)!==null&&r!==void 0?r:!0),c.isValid&&(c.isValid=(a=c.containsNumericCharacter)!==null&&a!==void 0?a:!0),c.isValid&&(c.isValid=(l=c.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),c}validatePasswordLengthOptions(e,t){const s=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let i=0;i<e.length;i++)s=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,i,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sy{constructor(e,t,s,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new yh(this),this.idTokenSubscription=new yh(this),this.beforeStateQueue=new Zg(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=cu,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ut(t)),this._initializationPromise=this.queue(async()=>{var s,i,r;if(!this._deleted&&(this.persistenceManager=await wn.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((r=this.currentUser)===null||r===void 0?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Ni(this,{idToken:e}),s=await qe._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Fe(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(l,l))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let i=s,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,l=i?._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===l)&&c?.user&&(i=c.user,r=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return F(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Vi(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Lg()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Fe(this.app))return Promise.reject(Nt(this));const t=e?ye(e):null;return t&&F(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&F(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Fe(this.app)?Promise.reject(Nt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Fe(this.app)?Promise.reject(Nt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ut(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await ey(this),t=new ny(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Rs("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await Jg(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&ut(e)||this._popupRedirectResolver;F(t,this,"argument-error"),this.redirectPersistenceManager=await wn.create(this,[ut(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,i){if(this._deleted)return()=>{};const r=typeof t=="function"?t:t.next.bind(t);let a=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(F(l,this,"internal-error"),l.then(()=>{a||r(this.currentUser)}),typeof t=="function"){const c=e.addObserver(t,s,i);return()=>{a=!0,c()}}else{const c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return F(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Au(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(t["X-Firebase-Client"]=s);const i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(Fe(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&xg(`Error while retrieving App Check token: ${t.error}`),t?.token}}function Mn(n){return ye(n)}class yh{constructor(e){this.auth=e,this.observer=null,this.addObserver=bp(t=>this.observer=t)}get next(){return F(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ha={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function iy(n){ha=n}function ry(n){return ha.loadJS(n)}function oy(){return ha.gapiScript}function ay(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ly(n,e){const t=ta(n,"auth");if(t.isInitialized()){const i=t.getImmediate(),r=t.getOptions();if(Yt(r,e??{}))return i;nt(i,"already-initialized")}return t.initialize({options:e})}function hy(n,e){const t=e?.persistence||[],s=(Array.isArray(t)?t:[t]).map(ut);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(s,e?.popupRedirectResolver)}function cy(n,e,t){const s=Mn(n);F(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const i=!1,r=ku(e),{host:a,port:l}=uy(e),c=l===null?"":`:${l}`,d={url:`${r}//${a}${c}/`},m=Object.freeze({host:a,port:l,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!s._canInitEmulator){F(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),F(Yt(d,s.config.emulator)&&Yt(m,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=d,s.emulatorConfig=m,s.settings.appVerificationDisabledForTesting=!0,Dn(a)?(tu(`${r}//${a}${c}`),nu("Auth",!0)):dy()}function ku(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function uy(n){const e=ku(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const s=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){const r=i[1];return{host:r,port:wh(s.substr(r.length+1))}}else{const[r,a]=s.split(":");return{host:r,port:wh(a)}}}function wh(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function dy(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Su{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return ct("not implemented")}_getIdTokenResponse(e){return ct("not implemented")}_linkToIdToken(e,t){return ct("not implemented")}_getReauthenticationResolver(e){return ct("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _n(n,e){return jg(n,"POST","/v1/accounts:signInWithIdp",oa(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fy="http://localhost";class Zt extends Su{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Zt(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):nt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i}=t,r=na(t,["providerId","signInMethod"]);if(!s||!i)return null;const a=new Zt(s,i);return a.idToken=r.idToken||void 0,a.accessToken=r.accessToken||void 0,a.secret=r.secret,a.nonce=r.nonce,a.pendingToken=r.pendingToken||null,a}_getIdTokenResponse(e){const t=this.buildRequest();return _n(e,t)}_linkToIdToken(e,t){const s=this.buildRequest();return s.idToken=t,_n(e,s)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,_n(e,t)}buildRequest(){const e={requestUri:fy,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Ps(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class er{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ns extends er{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Et extends Ns{constructor(){super("facebook.com")}static credential(e){return Zt._fromParams({providerId:Et.PROVIDER_ID,signInMethod:Et.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Et.credentialFromTaggedObject(e)}static credentialFromError(e){return Et.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Et.credential(e.oauthAccessToken)}catch{return null}}}Et.FACEBOOK_SIGN_IN_METHOD="facebook.com";Et.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ht extends Ns{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Zt._fromParams({providerId:ht.PROVIDER_ID,signInMethod:ht.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return ht.credentialFromTaggedObject(e)}static credentialFromError(e){return ht.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return ht.credential(t,s)}catch{return null}}}ht.GOOGLE_SIGN_IN_METHOD="google.com";ht.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class At extends Ns{constructor(){super("github.com")}static credential(e){return Zt._fromParams({providerId:At.PROVIDER_ID,signInMethod:At.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return At.credentialFromTaggedObject(e)}static credentialFromError(e){return At.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return At.credential(e.oauthAccessToken)}catch{return null}}}At.GITHUB_SIGN_IN_METHOD="github.com";At.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kt extends Ns{constructor(){super("twitter.com")}static credential(e,t){return Zt._fromParams({providerId:kt.PROVIDER_ID,signInMethod:kt.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return kt.credentialFromTaggedObject(e)}static credentialFromError(e){return kt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return kt.credential(t,s)}catch{return null}}}kt.TWITTER_SIGN_IN_METHOD="twitter.com";kt.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,i=!1){const r=await qe._fromIdTokenResponse(e,s,i),a=_h(s);return new kn({user:r,providerId:a,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);const i=_h(s);return new kn({user:e,providerId:i,_tokenResponse:s,operationType:t})}}function _h(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Di extends yt{constructor(e,t,s,i){var r;super(t.code,t.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,Di.prototype),this.customData={appName:e.name,tenantId:(r=e.tenantId)!==null&&r!==void 0?r:void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,i){return new Di(e,t,s,i)}}function Ru(n,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?Di._fromErrorAndOperation(n,r,e,s):r})}async function my(n,e,t=!1){const s=await vs(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return kn._forOperation(n,"link",s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function py(n,e,t=!1){const{auth:s}=n;if(Fe(s.app))return Promise.reject(Nt(s));const i="reauthenticate";try{const r=await vs(n,Ru(s,i,e,n),t);F(r.idToken,s,"internal-error");const a=aa(r.idToken);F(a,s,"internal-error");const{sub:l}=a;return F(n.uid===l,s,"user-mismatch"),kn._forOperation(n,i,r)}catch(r){throw r?.code==="auth/user-not-found"&&nt(s,"user-mismatch"),r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gy(n,e,t=!1){if(Fe(n.app))return Promise.reject(Nt(n));const s="signIn",i=await Ru(n,s,e),r=await kn._fromIdTokenResponse(n,s,i);return t||await n._updateCurrentUser(r.user),r}function yy(n,e,t,s){return ye(n).onIdTokenChanged(e,t,s)}function wy(n,e,t){return ye(n).beforeAuthStateChanged(e,t)}function _y(n,e,t,s){return ye(n).onAuthStateChanged(e,t,s)}function vy(n){return ye(n).signOut()}const xi="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pu{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(xi,"1"),this.storage.removeItem(xi),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Iy=1e3,by=10;class Cu extends Pu{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Eu(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const s=this.storage.getItem(t),i=this.localCache[t];s!==i&&e(t,i,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,l,c)=>{this.notifyListeners(a,c)});return}const s=e.key;t?this.detachListener():this.stopPolling();const i=()=>{const a=this.storage.getItem(s);!t&&this.localCache[s]===a||this.notifyListeners(s,a)},r=this.storage.getItem(s);Xg()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,by):i()}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},Iy)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}Cu.type="LOCAL";const Ty=Cu;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nu extends Pu{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Nu.type="SESSION";const Vu=Nu;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ey(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tr{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;const s=new tr(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:s,eventType:i,data:r}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:i});const l=Array.from(a).map(async d=>d(t.origin,r)),c=await Ey(l);t.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}tr.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ca(n="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ay{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,a;return new Promise((l,c)=>{const d=ca("",20);i.port1.start();const m=setTimeout(()=>{c(new Error("unsupported_event"))},s);a={messageChannel:i,onMessage(g){const _=g;if(_.data.eventId===d)switch(_.data.status){case"ack":clearTimeout(m),r=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),l(_.data.response);break;default:clearTimeout(m),clearTimeout(r),c(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Je(){return window}function ky(n){Je().location.href=n}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Du(){return typeof Je().WorkerGlobalScope<"u"&&typeof Je().importScripts=="function"}async function Sy(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Ry(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function Py(){return Du()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xu="firebaseLocalStorageDb",Cy=1,Oi="firebaseLocalStorage",Ou="fbase_key";class Vs{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function nr(n,e){return n.transaction([Oi],e?"readwrite":"readonly").objectStore(Oi)}function Ny(){const n=indexedDB.deleteDatabase(xu);return new Vs(n).toPromise()}function Ro(){const n=indexedDB.open(xu,Cy);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const s=n.result;try{s.createObjectStore(Oi,{keyPath:Ou})}catch(i){t(i)}}),n.addEventListener("success",async()=>{const s=n.result;s.objectStoreNames.contains(Oi)?e(s):(s.close(),await Ny(),e(await Ro()))})})}async function vh(n,e,t){const s=nr(n,!0).put({[Ou]:e,value:t});return new Vs(s).toPromise()}async function Vy(n,e){const t=nr(n,!1).get(e),s=await new Vs(t).toPromise();return s===void 0?null:s.value}function Ih(n,e){const t=nr(n,!0).delete(e);return new Vs(t).toPromise()}const Dy=800,xy=3;class Mu{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ro(),this.db)}async _withRetries(e){let t=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(t++>xy)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Du()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=tr._getInstance(Py()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await Sy(),!this.activeServiceWorker)return;this.sender=new Ay(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((t=s[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Ry()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Ro();return await vh(e,xi,"1"),await Ih(e,xi),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(s=>vh(s,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(s=>Vy(s,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Ih(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const r=nr(i,!1).getAll();return new Vs(r).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],s=new Set;if(e.length!==0)for(const{fbase_key:i,value:r}of e)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(r)&&(this.notifyListeners(i,r),t.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Dy)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Mu.type="LOCAL";const Oy=Mu;new Cs(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ua(n,e){return e?ut(e):(F(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class da extends Su{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return _n(e,this._buildIdpRequest())}_linkToIdToken(e,t){return _n(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return _n(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function My(n){return gy(n.auth,new da(n),n.bypassAuthState)}function Ly(n){const{auth:e,user:t}=n;return F(t,e,"internal-error"),py(t,new da(n),n.bypassAuthState)}async function Fy(n){const{auth:e,user:t}=n;return F(t,e,"internal-error"),my(t,new da(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lu{constructor(e,t,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:s,postBody:i,tenantId:r,error:a,type:l}=e;if(a){this.reject(a);return}const c={auth:this.auth,requestUri:t,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(c))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return My;case"linkViaPopup":case"linkViaRedirect":return Fy;case"reauthViaPopup":case"reauthViaRedirect":return Ly;default:nt(this.auth,"internal-error")}}resolve(e){mt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){mt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const By=new Cs(2e3,1e4);async function Uy(n,e,t){if(Fe(n.app))return Promise.reject(He(n,"operation-not-supported-in-this-environment"));const s=Mn(n);uu(n,e,er);const i=ua(s,t);return new Qt(s,"signInViaPopup",e,i).executeNotNull()}class Qt extends Lu{constructor(e,t,s,i,r){super(e,t,i,r),this.provider=s,this.authWindow=null,this.pollId=null,Qt.currentPopupAction&&Qt.currentPopupAction.cancel(),Qt.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return F(e,this.auth,"internal-error"),e}async onExecution(){mt(this.filter.length===1,"Popup operations only handle one event");const e=ca();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(He(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(He(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Qt.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,s;if(!((s=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(He(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,By.get())};e()}}Qt.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jy="pendingRedirect",yi=new Map;class $y extends Lu{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=yi.get(this.auth._key());if(!e){try{const s=await qy(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}yi.set(this.auth._key(),e)}return this.bypassAuthState||yi.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function qy(n,e){const t=Bu(e),s=Fu(n);if(!await s._isAvailable())return!1;const i=await s._get(t)==="true";return await s._remove(t),i}async function Hy(n,e){return Fu(n)._set(Bu(e),"true")}function Wy(n,e){yi.set(n._key(),e)}function Fu(n){return ut(n._redirectPersistence)}function Bu(n){return gi(jy,n.config.apiKey,n.name)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zy(n,e,t){return Gy(n,e,t)}async function Gy(n,e,t){if(Fe(n.app))return Promise.reject(Nt(n));const s=Mn(n);uu(n,e,er),await s._initializationPromise;const i=ua(s,t);return await Hy(i,s),i._openRedirect(s,e,"signInViaRedirect")}async function Ky(n,e){return await Mn(n)._initializationPromise,Uu(n,e,!1)}async function Uu(n,e,t=!1){if(Fe(n.app))return Promise.reject(Nt(n));const s=Mn(n),i=ua(s,e),a=await new $y(s,i,t).execute();return a&&!t&&(delete a.user._redirectEventId,await s._persistUserIfCurrent(a.user),await s._setRedirectUser(null,e)),a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qy=600*1e3;class Jy{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Yy(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!ju(e)){const i=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";t.onError(He(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Qy&&this.cachedEventUids.clear(),this.cachedEventUids.has(bh(e))}saveEventToCache(e){this.cachedEventUids.add(bh(e)),this.lastProcessedEventTime=Date.now()}}function bh(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function ju({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function Yy(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return ju(n);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xy(n,e={}){return On(n,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zy=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,ew=/^https?/;async function tw(n){if(n.config.emulator)return;const{authorizedDomains:e}=await Xy(n);for(const t of e)try{if(nw(t))return}catch{}nt(n,"unauthorized-domain")}function nw(n){const e=ko(),{protocol:t,hostname:s}=new URL(e);if(n.startsWith("chrome-extension://")){const a=new URL(n);return a.hostname===""&&s===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===s}if(!ew.test(t))return!1;if(Zy.test(n))return s===n;const i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sw=new Cs(3e4,6e4);function Th(){const n=Je().___jsl;if(n?.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function iw(n){return new Promise((e,t)=>{var s,i,r;function a(){Th(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Th(),t(He(n,"network-request-failed"))},timeout:sw.get()})}if(!((i=(s=Je().gapi)===null||s===void 0?void 0:s.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((r=Je().gapi)===null||r===void 0)&&r.load)a();else{const l=ay("iframefcb");return Je()[l]=()=>{gapi.load?a():t(He(n,"network-request-failed"))},ry(`${oy()}?onload=${l}`).catch(c=>t(c))}}).catch(e=>{throw wi=null,e})}let wi=null;function rw(n){return wi=wi||iw(n),wi}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ow=new Cs(5e3,15e3),aw="__/auth/iframe",lw="emulator/auth/iframe",hw={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},cw=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function uw(n){const e=n.config;F(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?ra(e,lw):`https://${n.config.authDomain}/${aw}`,s={apiKey:e.apiKey,appName:n.name,v:xn},i=cw.get(n.config.apiHost);i&&(s.eid=i);const r=n._getFrameworks();return r.length&&(s.fw=r.join(",")),`${t}?${Ps(s).slice(1)}`}async function dw(n){const e=await rw(n),t=Je().gapi;return F(t,n,"internal-error"),e.open({where:document.body,url:uw(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:hw,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});const a=He(n,"network-request-failed"),l=Je().setTimeout(()=>{r(a)},ow.get());function c(){Je().clearTimeout(l),i(s)}s.ping(c).then(c,()=>{r(a)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fw={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},mw=500,pw=600,gw="_blank",yw="http://localhost";class Eh{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function ww(n,e,t,s=mw,i=pw){const r=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-s)/2,0).toString();let l="";const c=Object.assign(Object.assign({},fw),{width:s.toString(),height:i.toString(),top:r,left:a}),d=Se().toLowerCase();t&&(l=_u(d)?gw:t),yu(d)&&(e=e||yw,c.scrollbars="yes");const m=Object.entries(c).reduce((_,[A,P])=>`${_}${A}=${P},`,"");if(Yg(d)&&l!=="_self")return _w(e||"",l),new Eh(null);const g=window.open(e||"",l,m);F(g,n,"popup-blocked");try{g.focus()}catch{}return new Eh(g)}function _w(n,e){const t=document.createElement("a");t.href=n,t.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vw="__/auth/handler",Iw="emulator/auth/handler",bw=encodeURIComponent("fac");async function Ah(n,e,t,s,i,r){F(n.config.authDomain,n,"auth-domain-config-required"),F(n.config.apiKey,n,"invalid-api-key");const a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:s,v:xn,eventId:i};if(e instanceof er){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",Ip(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[m,g]of Object.entries({}))a[m]=g}if(e instanceof Ns){const m=e.getScopes().filter(g=>g!=="");m.length>0&&(a.scopes=m.join(","))}n.tenantId&&(a.tid=n.tenantId);const l=a;for(const m of Object.keys(l))l[m]===void 0&&delete l[m];const c=await n._getAppCheckToken(),d=c?`#${bw}=${encodeURIComponent(c)}`:"";return`${Tw(n)}?${Ps(l).slice(1)}${d}`}function Tw({config:n}){return n.emulator?ra(n,Iw):`https://${n.authDomain}/${vw}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const to="webStorageSupport";class Ew{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Vu,this._completeRedirectFn=Uu,this._overrideRedirectResult=Wy}async _openPopup(e,t,s,i){var r;mt((r=this.eventManagers[e._key()])===null||r===void 0?void 0:r.manager,"_initialize() not called before _openPopup()");const a=await Ah(e,t,s,ko(),i);return ww(e,a,ca())}async _openRedirect(e,t,s,i){await this._originValidation(e);const r=await Ah(e,t,s,ko(),i);return ky(r),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:i,promise:r}=this.eventManagers[t];return i?Promise.resolve(i):(mt(r,"If manager is not set, promise should be"),r)}const s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){const t=await dw(e),s=new Jy(e);return t.register("authEvent",i=>(F(i?.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(to,{type:to},i=>{var r;const a=(r=i?.[0])===null||r===void 0?void 0:r[to];a!==void 0&&t(!!a),nt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=tw(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Eu()||wu()||la()}}const Aw=Ew;var kh="@firebase/auth",Sh="1.10.8";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kw{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(s=>{e(s?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){F(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sw(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Rw(n){An(new Xt("auth",(e,{options:t})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:a,authDomain:l}=s.options;F(a&&!a.includes(":"),"invalid-api-key",{appName:s.name});const c={apiKey:a,authDomain:l,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Au(n)},d=new sy(s,i,r,c);return hy(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),An(new Xt("auth-internal",e=>{const t=Mn(e.getProvider("auth").getImmediate());return(s=>new kw(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ct(kh,Sh,Sw(n)),Ct(kh,Sh,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pw=300,Cw=eu("authIdTokenMaxAge")||Pw;let Rh=null;const Nw=n=>async e=>{const t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>Cw)return;const i=t?.token;Rh!==i&&(Rh=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function Vw(n=ou()){const e=ta(n,"auth");if(e.isInitialized())return e.getImmediate();const t=ly(n,{popupRedirectResolver:Aw,persistence:[Oy,Ty,Vu]}),s=eu("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const r=new URL(s,location.origin);if(location.origin===r.origin){const a=Nw(r.toString());wy(t,a,()=>a(t.currentUser)),yy(t,l=>a(l))}}const i=Xc("auth");return i&&cy(t,`http://${i}`),t}function Dw(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}iy({loadJS(n){return new Promise((e,t)=>{const s=document.createElement("script");s.setAttribute("src",n),s.onload=e,s.onerror=i=>{const r=He("internal-error");r.customData=i,t(r)},s.type="text/javascript",s.charset="UTF-8",Dw().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Rw("Browser");var xw="firebase",Ow="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ct(xw,Ow,"app");const Mw={apiKey:"AIzaSyAWeHbqIY-bD4TInKs2wPoVY0qmkT0rPLU",authDomain:"tuitype.firebaseapp.com",projectId:"tuitype",appId:"1:770423004269:web:0dace99a3b567cde2b7364",messagingSenderId:"770423004269"};let Lw,no;function $u(){return Lw??=ru(Mw)}function fa(){return no||(no=Vw($u())),no}const Fw=n=>n?{uid:n.uid,email:n.email,name:n.displayName}:null;function Bw(n){const e=fa();return Ky(e).catch(()=>{}),_y(e,t=>n(Fw(t)))}let _i=!1;const Uw=()=>_i;async function jw(){const n=fa(),e=new ht;e.setCustomParameters({prompt:"select_account"});try{return _i=!0,await Uy(n,e),null}catch(t){_i=!1;const s=t.code??"";return s==="auth/popup-blocked"||s==="auth/operation-not-supported-in-this-environment"?(await zy(n,e),null):s==="auth/popup-closed-by-user"||s==="auth/cancelled-popup-request"?null:s||"sign-in failed"}finally{_i=!1}}async function $w(){await vy(fa())}var Ph=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Vt,qu;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(I,p){function w(){}w.prototype=p.prototype,I.D=p.prototype,I.prototype=new w,I.prototype.constructor=I,I.C=function(v,b,E){for(var y=Array(arguments.length-2),rt=2;rt<arguments.length;rt++)y[rt-2]=arguments[rt];return p.prototype[b].apply(v,y)}}function t(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(s,t),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(I,p,w){w||(w=0);var v=Array(16);if(typeof p=="string")for(var b=0;16>b;++b)v[b]=p.charCodeAt(w++)|p.charCodeAt(w++)<<8|p.charCodeAt(w++)<<16|p.charCodeAt(w++)<<24;else for(b=0;16>b;++b)v[b]=p[w++]|p[w++]<<8|p[w++]<<16|p[w++]<<24;p=I.g[0],w=I.g[1],b=I.g[2];var E=I.g[3],y=p+(E^w&(b^E))+v[0]+3614090360&4294967295;p=w+(y<<7&4294967295|y>>>25),y=E+(b^p&(w^b))+v[1]+3905402710&4294967295,E=p+(y<<12&4294967295|y>>>20),y=b+(w^E&(p^w))+v[2]+606105819&4294967295,b=E+(y<<17&4294967295|y>>>15),y=w+(p^b&(E^p))+v[3]+3250441966&4294967295,w=b+(y<<22&4294967295|y>>>10),y=p+(E^w&(b^E))+v[4]+4118548399&4294967295,p=w+(y<<7&4294967295|y>>>25),y=E+(b^p&(w^b))+v[5]+1200080426&4294967295,E=p+(y<<12&4294967295|y>>>20),y=b+(w^E&(p^w))+v[6]+2821735955&4294967295,b=E+(y<<17&4294967295|y>>>15),y=w+(p^b&(E^p))+v[7]+4249261313&4294967295,w=b+(y<<22&4294967295|y>>>10),y=p+(E^w&(b^E))+v[8]+1770035416&4294967295,p=w+(y<<7&4294967295|y>>>25),y=E+(b^p&(w^b))+v[9]+2336552879&4294967295,E=p+(y<<12&4294967295|y>>>20),y=b+(w^E&(p^w))+v[10]+4294925233&4294967295,b=E+(y<<17&4294967295|y>>>15),y=w+(p^b&(E^p))+v[11]+2304563134&4294967295,w=b+(y<<22&4294967295|y>>>10),y=p+(E^w&(b^E))+v[12]+1804603682&4294967295,p=w+(y<<7&4294967295|y>>>25),y=E+(b^p&(w^b))+v[13]+4254626195&4294967295,E=p+(y<<12&4294967295|y>>>20),y=b+(w^E&(p^w))+v[14]+2792965006&4294967295,b=E+(y<<17&4294967295|y>>>15),y=w+(p^b&(E^p))+v[15]+1236535329&4294967295,w=b+(y<<22&4294967295|y>>>10),y=p+(b^E&(w^b))+v[1]+4129170786&4294967295,p=w+(y<<5&4294967295|y>>>27),y=E+(w^b&(p^w))+v[6]+3225465664&4294967295,E=p+(y<<9&4294967295|y>>>23),y=b+(p^w&(E^p))+v[11]+643717713&4294967295,b=E+(y<<14&4294967295|y>>>18),y=w+(E^p&(b^E))+v[0]+3921069994&4294967295,w=b+(y<<20&4294967295|y>>>12),y=p+(b^E&(w^b))+v[5]+3593408605&4294967295,p=w+(y<<5&4294967295|y>>>27),y=E+(w^b&(p^w))+v[10]+38016083&4294967295,E=p+(y<<9&4294967295|y>>>23),y=b+(p^w&(E^p))+v[15]+3634488961&4294967295,b=E+(y<<14&4294967295|y>>>18),y=w+(E^p&(b^E))+v[4]+3889429448&4294967295,w=b+(y<<20&4294967295|y>>>12),y=p+(b^E&(w^b))+v[9]+568446438&4294967295,p=w+(y<<5&4294967295|y>>>27),y=E+(w^b&(p^w))+v[14]+3275163606&4294967295,E=p+(y<<9&4294967295|y>>>23),y=b+(p^w&(E^p))+v[3]+4107603335&4294967295,b=E+(y<<14&4294967295|y>>>18),y=w+(E^p&(b^E))+v[8]+1163531501&4294967295,w=b+(y<<20&4294967295|y>>>12),y=p+(b^E&(w^b))+v[13]+2850285829&4294967295,p=w+(y<<5&4294967295|y>>>27),y=E+(w^b&(p^w))+v[2]+4243563512&4294967295,E=p+(y<<9&4294967295|y>>>23),y=b+(p^w&(E^p))+v[7]+1735328473&4294967295,b=E+(y<<14&4294967295|y>>>18),y=w+(E^p&(b^E))+v[12]+2368359562&4294967295,w=b+(y<<20&4294967295|y>>>12),y=p+(w^b^E)+v[5]+4294588738&4294967295,p=w+(y<<4&4294967295|y>>>28),y=E+(p^w^b)+v[8]+2272392833&4294967295,E=p+(y<<11&4294967295|y>>>21),y=b+(E^p^w)+v[11]+1839030562&4294967295,b=E+(y<<16&4294967295|y>>>16),y=w+(b^E^p)+v[14]+4259657740&4294967295,w=b+(y<<23&4294967295|y>>>9),y=p+(w^b^E)+v[1]+2763975236&4294967295,p=w+(y<<4&4294967295|y>>>28),y=E+(p^w^b)+v[4]+1272893353&4294967295,E=p+(y<<11&4294967295|y>>>21),y=b+(E^p^w)+v[7]+4139469664&4294967295,b=E+(y<<16&4294967295|y>>>16),y=w+(b^E^p)+v[10]+3200236656&4294967295,w=b+(y<<23&4294967295|y>>>9),y=p+(w^b^E)+v[13]+681279174&4294967295,p=w+(y<<4&4294967295|y>>>28),y=E+(p^w^b)+v[0]+3936430074&4294967295,E=p+(y<<11&4294967295|y>>>21),y=b+(E^p^w)+v[3]+3572445317&4294967295,b=E+(y<<16&4294967295|y>>>16),y=w+(b^E^p)+v[6]+76029189&4294967295,w=b+(y<<23&4294967295|y>>>9),y=p+(w^b^E)+v[9]+3654602809&4294967295,p=w+(y<<4&4294967295|y>>>28),y=E+(p^w^b)+v[12]+3873151461&4294967295,E=p+(y<<11&4294967295|y>>>21),y=b+(E^p^w)+v[15]+530742520&4294967295,b=E+(y<<16&4294967295|y>>>16),y=w+(b^E^p)+v[2]+3299628645&4294967295,w=b+(y<<23&4294967295|y>>>9),y=p+(b^(w|~E))+v[0]+4096336452&4294967295,p=w+(y<<6&4294967295|y>>>26),y=E+(w^(p|~b))+v[7]+1126891415&4294967295,E=p+(y<<10&4294967295|y>>>22),y=b+(p^(E|~w))+v[14]+2878612391&4294967295,b=E+(y<<15&4294967295|y>>>17),y=w+(E^(b|~p))+v[5]+4237533241&4294967295,w=b+(y<<21&4294967295|y>>>11),y=p+(b^(w|~E))+v[12]+1700485571&4294967295,p=w+(y<<6&4294967295|y>>>26),y=E+(w^(p|~b))+v[3]+2399980690&4294967295,E=p+(y<<10&4294967295|y>>>22),y=b+(p^(E|~w))+v[10]+4293915773&4294967295,b=E+(y<<15&4294967295|y>>>17),y=w+(E^(b|~p))+v[1]+2240044497&4294967295,w=b+(y<<21&4294967295|y>>>11),y=p+(b^(w|~E))+v[8]+1873313359&4294967295,p=w+(y<<6&4294967295|y>>>26),y=E+(w^(p|~b))+v[15]+4264355552&4294967295,E=p+(y<<10&4294967295|y>>>22),y=b+(p^(E|~w))+v[6]+2734768916&4294967295,b=E+(y<<15&4294967295|y>>>17),y=w+(E^(b|~p))+v[13]+1309151649&4294967295,w=b+(y<<21&4294967295|y>>>11),y=p+(b^(w|~E))+v[4]+4149444226&4294967295,p=w+(y<<6&4294967295|y>>>26),y=E+(w^(p|~b))+v[11]+3174756917&4294967295,E=p+(y<<10&4294967295|y>>>22),y=b+(p^(E|~w))+v[2]+718787259&4294967295,b=E+(y<<15&4294967295|y>>>17),y=w+(E^(b|~p))+v[9]+3951481745&4294967295,I.g[0]=I.g[0]+p&4294967295,I.g[1]=I.g[1]+(b+(y<<21&4294967295|y>>>11))&4294967295,I.g[2]=I.g[2]+b&4294967295,I.g[3]=I.g[3]+E&4294967295}s.prototype.u=function(I,p){p===void 0&&(p=I.length);for(var w=p-this.blockSize,v=this.B,b=this.h,E=0;E<p;){if(b==0)for(;E<=w;)i(this,I,E),E+=this.blockSize;if(typeof I=="string"){for(;E<p;)if(v[b++]=I.charCodeAt(E++),b==this.blockSize){i(this,v),b=0;break}}else for(;E<p;)if(v[b++]=I[E++],b==this.blockSize){i(this,v),b=0;break}}this.h=b,this.o+=p},s.prototype.v=function(){var I=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);I[0]=128;for(var p=1;p<I.length-8;++p)I[p]=0;var w=8*this.o;for(p=I.length-8;p<I.length;++p)I[p]=w&255,w/=256;for(this.u(I),I=Array(16),p=w=0;4>p;++p)for(var v=0;32>v;v+=8)I[w++]=this.g[p]>>>v&255;return I};function r(I,p){var w=l;return Object.prototype.hasOwnProperty.call(w,I)?w[I]:w[I]=p(I)}function a(I,p){this.h=p;for(var w=[],v=!0,b=I.length-1;0<=b;b--){var E=I[b]|0;v&&E==p||(w[b]=E,v=!1)}this.g=w}var l={};function c(I){return-128<=I&&128>I?r(I,function(p){return new a([p|0],0>p?-1:0)}):new a([I|0],0>I?-1:0)}function d(I){if(isNaN(I)||!isFinite(I))return g;if(0>I)return C(d(-I));for(var p=[],w=1,v=0;I>=w;v++)p[v]=I/w|0,w*=4294967296;return new a(p,0)}function m(I,p){if(I.length==0)throw Error("number format error: empty string");if(p=p||10,2>p||36<p)throw Error("radix out of range: "+p);if(I.charAt(0)=="-")return C(m(I.substring(1),p));if(0<=I.indexOf("-"))throw Error('number format error: interior "-" character');for(var w=d(Math.pow(p,8)),v=g,b=0;b<I.length;b+=8){var E=Math.min(8,I.length-b),y=parseInt(I.substring(b,b+E),p);8>E?(E=d(Math.pow(p,E)),v=v.j(E).add(d(y))):(v=v.j(w),v=v.add(d(y)))}return v}var g=c(0),_=c(1),A=c(16777216);n=a.prototype,n.m=function(){if(V(this))return-C(this).m();for(var I=0,p=1,w=0;w<this.g.length;w++){var v=this.i(w);I+=(0<=v?v:4294967296+v)*p,p*=4294967296}return I},n.toString=function(I){if(I=I||10,2>I||36<I)throw Error("radix out of range: "+I);if(P(this))return"0";if(V(this))return"-"+C(this).toString(I);for(var p=d(Math.pow(I,6)),w=this,v="";;){var b=$(w,p).g;w=W(w,b.j(p));var E=((0<w.g.length?w.g[0]:w.h)>>>0).toString(I);if(w=b,P(w))return E+v;for(;6>E.length;)E="0"+E;v=E+v}},n.i=function(I){return 0>I?0:I<this.g.length?this.g[I]:this.h};function P(I){if(I.h!=0)return!1;for(var p=0;p<I.g.length;p++)if(I.g[p]!=0)return!1;return!0}function V(I){return I.h==-1}n.l=function(I){return I=W(this,I),V(I)?-1:P(I)?0:1};function C(I){for(var p=I.g.length,w=[],v=0;v<p;v++)w[v]=~I.g[v];return new a(w,~I.h).add(_)}n.abs=function(){return V(this)?C(this):this},n.add=function(I){for(var p=Math.max(this.g.length,I.g.length),w=[],v=0,b=0;b<=p;b++){var E=v+(this.i(b)&65535)+(I.i(b)&65535),y=(E>>>16)+(this.i(b)>>>16)+(I.i(b)>>>16);v=y>>>16,E&=65535,y&=65535,w[b]=y<<16|E}return new a(w,w[w.length-1]&-2147483648?-1:0)};function W(I,p){return I.add(C(p))}n.j=function(I){if(P(this)||P(I))return g;if(V(this))return V(I)?C(this).j(C(I)):C(C(this).j(I));if(V(I))return C(this.j(C(I)));if(0>this.l(A)&&0>I.l(A))return d(this.m()*I.m());for(var p=this.g.length+I.g.length,w=[],v=0;v<2*p;v++)w[v]=0;for(v=0;v<this.g.length;v++)for(var b=0;b<I.g.length;b++){var E=this.i(v)>>>16,y=this.i(v)&65535,rt=I.i(b)>>>16,qn=I.i(b)&65535;w[2*v+2*b]+=y*qn,j(w,2*v+2*b),w[2*v+2*b+1]+=E*qn,j(w,2*v+2*b+1),w[2*v+2*b+1]+=y*rt,j(w,2*v+2*b+1),w[2*v+2*b+2]+=E*rt,j(w,2*v+2*b+2)}for(v=0;v<p;v++)w[v]=w[2*v+1]<<16|w[2*v];for(v=p;v<2*p;v++)w[v]=0;return new a(w,0)};function j(I,p){for(;(I[p]&65535)!=I[p];)I[p+1]+=I[p]>>>16,I[p]&=65535,p++}function D(I,p){this.g=I,this.h=p}function $(I,p){if(P(p))throw Error("division by zero");if(P(I))return new D(g,g);if(V(I))return p=$(C(I),p),new D(C(p.g),C(p.h));if(V(p))return p=$(I,C(p)),new D(C(p.g),p.h);if(30<I.g.length){if(V(I)||V(p))throw Error("slowDivide_ only works with positive integers.");for(var w=_,v=p;0>=v.l(I);)w=_e(w),v=_e(v);var b=re(w,1),E=re(v,1);for(v=re(v,2),w=re(w,2);!P(v);){var y=E.add(v);0>=y.l(I)&&(b=b.add(w),E=y),v=re(v,1),w=re(w,1)}return p=W(I,b.j(p)),new D(b,p)}for(b=g;0<=I.l(p);){for(w=Math.max(1,Math.floor(I.m()/p.m())),v=Math.ceil(Math.log(w)/Math.LN2),v=48>=v?1:Math.pow(2,v-48),E=d(w),y=E.j(p);V(y)||0<y.l(I);)w-=v,E=d(w),y=E.j(p);P(E)&&(E=_),b=b.add(E),I=W(I,y)}return new D(b,I)}n.A=function(I){return $(this,I).h},n.and=function(I){for(var p=Math.max(this.g.length,I.g.length),w=[],v=0;v<p;v++)w[v]=this.i(v)&I.i(v);return new a(w,this.h&I.h)},n.or=function(I){for(var p=Math.max(this.g.length,I.g.length),w=[],v=0;v<p;v++)w[v]=this.i(v)|I.i(v);return new a(w,this.h|I.h)},n.xor=function(I){for(var p=Math.max(this.g.length,I.g.length),w=[],v=0;v<p;v++)w[v]=this.i(v)^I.i(v);return new a(w,this.h^I.h)};function _e(I){for(var p=I.g.length+1,w=[],v=0;v<p;v++)w[v]=I.i(v)<<1|I.i(v-1)>>>31;return new a(w,I.h)}function re(I,p){var w=p>>5;p%=32;for(var v=I.g.length-w,b=[],E=0;E<v;E++)b[E]=0<p?I.i(E+w)>>>p|I.i(E+w+1)<<32-p:I.i(E+w);return new a(b,I.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,qu=s,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=d,a.fromString=m,Vt=a}).apply(typeof Ph<"u"?Ph:typeof self<"u"?self:typeof window<"u"?window:{});var ri=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Hu,cs,Wu,vi,Po,zu,Gu,Ku;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,h,u){return o==Array.prototype||o==Object.prototype||(o[h]=u.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof ri=="object"&&ri];for(var h=0;h<o.length;++h){var u=o[h];if(u&&u.Math==Math)return u}throw Error("Cannot find global object")}var s=t(this);function i(o,h){if(h)e:{var u=s;o=o.split(".");for(var f=0;f<o.length-1;f++){var T=o[f];if(!(T in u))break e;u=u[T]}o=o[o.length-1],f=u[o],h=h(f),h!=f&&h!=null&&e(u,o,{configurable:!0,writable:!0,value:h})}}function r(o,h){o instanceof String&&(o+="");var u=0,f=!1,T={next:function(){if(!f&&u<o.length){var k=u++;return{value:h(k,o[k]),done:!1}}return f=!0,{done:!0,value:void 0}}};return T[Symbol.iterator]=function(){return T},T}i("Array.prototype.values",function(o){return o||function(){return r(this,function(h,u){return u})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var a=a||{},l=this||self;function c(o){var h=typeof o;return h=h!="object"?h:o?Array.isArray(o)?"array":h:"null",h=="array"||h=="object"&&typeof o.length=="number"}function d(o){var h=typeof o;return h=="object"&&o!=null||h=="function"}function m(o,h,u){return o.call.apply(o.bind,arguments)}function g(o,h,u){if(!o)throw Error();if(2<arguments.length){var f=Array.prototype.slice.call(arguments,2);return function(){var T=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(T,f),o.apply(h,T)}}return function(){return o.apply(h,arguments)}}function _(o,h,u){return _=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?m:g,_.apply(null,arguments)}function A(o,h){var u=Array.prototype.slice.call(arguments,1);return function(){var f=u.slice();return f.push.apply(f,arguments),o.apply(this,f)}}function P(o,h){function u(){}u.prototype=h.prototype,o.aa=h.prototype,o.prototype=new u,o.prototype.constructor=o,o.Qb=function(f,T,k){for(var N=Array(arguments.length-2),Y=2;Y<arguments.length;Y++)N[Y-2]=arguments[Y];return h.prototype[T].apply(f,N)}}function V(o){const h=o.length;if(0<h){const u=Array(h);for(let f=0;f<h;f++)u[f]=o[f];return u}return[]}function C(o,h){for(let u=1;u<arguments.length;u++){const f=arguments[u];if(c(f)){const T=o.length||0,k=f.length||0;o.length=T+k;for(let N=0;N<k;N++)o[T+N]=f[N]}else o.push(f)}}class W{constructor(h,u){this.i=h,this.j=u,this.h=0,this.g=null}get(){let h;return 0<this.h?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function j(o){return/^[\s\xa0]*$/.test(o)}function D(){var o=l.navigator;return o&&(o=o.userAgent)?o:""}function $(o){return $[" "](o),o}$[" "]=function(){};var _e=D().indexOf("Gecko")!=-1&&!(D().toLowerCase().indexOf("webkit")!=-1&&D().indexOf("Edge")==-1)&&!(D().indexOf("Trident")!=-1||D().indexOf("MSIE")!=-1)&&D().indexOf("Edge")==-1;function re(o,h,u){for(const f in o)h.call(u,o[f],f,o)}function I(o,h){for(const u in o)h.call(void 0,o[u],u,o)}function p(o){const h={};for(const u in o)h[u]=o[u];return h}const w="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function v(o,h){let u,f;for(let T=1;T<arguments.length;T++){f=arguments[T];for(u in f)o[u]=f[u];for(let k=0;k<w.length;k++)u=w[k],Object.prototype.hasOwnProperty.call(f,u)&&(o[u]=f[u])}}function b(o){var h=1;o=o.split(":");const u=[];for(;0<h&&o.length;)u.push(o.shift()),h--;return o.length&&u.push(o.join(":")),u}function E(o){l.setTimeout(()=>{throw o},0)}function y(){var o=Tr;let h=null;return o.g&&(h=o.g,o.g=o.g.next,o.g||(o.h=null),h.next=null),h}class rt{constructor(){this.h=this.g=null}add(h,u){const f=qn.get();f.set(h,u),this.h?this.h.next=f:this.g=f,this.h=f}}var qn=new W(()=>new Tf,o=>o.reset());class Tf{constructor(){this.next=this.g=this.h=null}set(h,u){this.h=h,this.g=u,this.next=null}reset(){this.next=this.g=this.h=null}}let Hn,Wn=!1,Tr=new rt,Ja=()=>{const o=l.Promise.resolve(void 0);Hn=()=>{o.then(Ef)}};var Ef=()=>{for(var o;o=y();){try{o.h.call(o.g)}catch(u){E(u)}var h=qn;h.j(o),100>h.h&&(h.h++,o.next=h.g,h.g=o)}Wn=!1};function wt(){this.s=this.s,this.C=this.C}wt.prototype.s=!1,wt.prototype.ma=function(){this.s||(this.s=!0,this.N())},wt.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function ve(o,h){this.type=o,this.g=this.target=h,this.defaultPrevented=!1}ve.prototype.h=function(){this.defaultPrevented=!0};var Af=(function(){if(!l.addEventListener||!Object.defineProperty)return!1;var o=!1,h=Object.defineProperty({},"passive",{get:function(){o=!0}});try{const u=()=>{};l.addEventListener("test",u,h),l.removeEventListener("test",u,h)}catch{}return o})();function zn(o,h){if(ve.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var u=this.type=o.type,f=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=h,h=o.relatedTarget){if(_e){e:{try{$(h.nodeName);var T=!0;break e}catch{}T=!1}T||(h=null)}}else u=="mouseover"?h=o.fromElement:u=="mouseout"&&(h=o.toElement);this.relatedTarget=h,f?(this.clientX=f.clientX!==void 0?f.clientX:f.pageX,this.clientY=f.clientY!==void 0?f.clientY:f.pageY,this.screenX=f.screenX||0,this.screenY=f.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:kf[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&zn.aa.h.call(this)}}P(zn,ve);var kf={2:"touch",3:"pen",4:"mouse"};zn.prototype.h=function(){zn.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var Bs="closure_listenable_"+(1e6*Math.random()|0),Sf=0;function Rf(o,h,u,f,T){this.listener=o,this.proxy=null,this.src=h,this.type=u,this.capture=!!f,this.ha=T,this.key=++Sf,this.da=this.fa=!1}function Us(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function js(o){this.src=o,this.g={},this.h=0}js.prototype.add=function(o,h,u,f,T){var k=o.toString();o=this.g[k],o||(o=this.g[k]=[],this.h++);var N=Ar(o,h,f,T);return-1<N?(h=o[N],u||(h.fa=!1)):(h=new Rf(h,this.src,k,!!f,T),h.fa=u,o.push(h)),h};function Er(o,h){var u=h.type;if(u in o.g){var f=o.g[u],T=Array.prototype.indexOf.call(f,h,void 0),k;(k=0<=T)&&Array.prototype.splice.call(f,T,1),k&&(Us(h),o.g[u].length==0&&(delete o.g[u],o.h--))}}function Ar(o,h,u,f){for(var T=0;T<o.length;++T){var k=o[T];if(!k.da&&k.listener==h&&k.capture==!!u&&k.ha==f)return T}return-1}var kr="closure_lm_"+(1e6*Math.random()|0),Sr={};function Ya(o,h,u,f,T){if(Array.isArray(h)){for(var k=0;k<h.length;k++)Ya(o,h[k],u,f,T);return null}return u=el(u),o&&o[Bs]?o.K(h,u,d(f)?!!f.capture:!1,T):Pf(o,h,u,!1,f,T)}function Pf(o,h,u,f,T,k){if(!h)throw Error("Invalid event type");var N=d(T)?!!T.capture:!!T,Y=Pr(o);if(Y||(o[kr]=Y=new js(o)),u=Y.add(h,u,f,N,k),u.proxy)return u;if(f=Cf(),u.proxy=f,f.src=o,f.listener=u,o.addEventListener)Af||(T=N),T===void 0&&(T=!1),o.addEventListener(h.toString(),f,T);else if(o.attachEvent)o.attachEvent(Za(h.toString()),f);else if(o.addListener&&o.removeListener)o.addListener(f);else throw Error("addEventListener and attachEvent are unavailable.");return u}function Cf(){function o(u){return h.call(o.src,o.listener,u)}const h=Nf;return o}function Xa(o,h,u,f,T){if(Array.isArray(h))for(var k=0;k<h.length;k++)Xa(o,h[k],u,f,T);else f=d(f)?!!f.capture:!!f,u=el(u),o&&o[Bs]?(o=o.i,h=String(h).toString(),h in o.g&&(k=o.g[h],u=Ar(k,u,f,T),-1<u&&(Us(k[u]),Array.prototype.splice.call(k,u,1),k.length==0&&(delete o.g[h],o.h--)))):o&&(o=Pr(o))&&(h=o.g[h.toString()],o=-1,h&&(o=Ar(h,u,f,T)),(u=-1<o?h[o]:null)&&Rr(u))}function Rr(o){if(typeof o!="number"&&o&&!o.da){var h=o.src;if(h&&h[Bs])Er(h.i,o);else{var u=o.type,f=o.proxy;h.removeEventListener?h.removeEventListener(u,f,o.capture):h.detachEvent?h.detachEvent(Za(u),f):h.addListener&&h.removeListener&&h.removeListener(f),(u=Pr(h))?(Er(u,o),u.h==0&&(u.src=null,h[kr]=null)):Us(o)}}}function Za(o){return o in Sr?Sr[o]:Sr[o]="on"+o}function Nf(o,h){if(o.da)o=!0;else{h=new zn(h,this);var u=o.listener,f=o.ha||o.src;o.fa&&Rr(o),o=u.call(f,h)}return o}function Pr(o){return o=o[kr],o instanceof js?o:null}var Cr="__closure_events_fn_"+(1e9*Math.random()>>>0);function el(o){return typeof o=="function"?o:(o[Cr]||(o[Cr]=function(h){return o.handleEvent(h)}),o[Cr])}function Ie(){wt.call(this),this.i=new js(this),this.M=this,this.F=null}P(Ie,wt),Ie.prototype[Bs]=!0,Ie.prototype.removeEventListener=function(o,h,u,f){Xa(this,o,h,u,f)};function Re(o,h){var u,f=o.F;if(f)for(u=[];f;f=f.F)u.push(f);if(o=o.M,f=h.type||h,typeof h=="string")h=new ve(h,o);else if(h instanceof ve)h.target=h.target||o;else{var T=h;h=new ve(f,o),v(h,T)}if(T=!0,u)for(var k=u.length-1;0<=k;k--){var N=h.g=u[k];T=$s(N,f,!0,h)&&T}if(N=h.g=o,T=$s(N,f,!0,h)&&T,T=$s(N,f,!1,h)&&T,u)for(k=0;k<u.length;k++)N=h.g=u[k],T=$s(N,f,!1,h)&&T}Ie.prototype.N=function(){if(Ie.aa.N.call(this),this.i){var o=this.i,h;for(h in o.g){for(var u=o.g[h],f=0;f<u.length;f++)Us(u[f]);delete o.g[h],o.h--}}this.F=null},Ie.prototype.K=function(o,h,u,f){return this.i.add(String(o),h,!1,u,f)},Ie.prototype.L=function(o,h,u,f){return this.i.add(String(o),h,!0,u,f)};function $s(o,h,u,f){if(h=o.i.g[String(h)],!h)return!0;h=h.concat();for(var T=!0,k=0;k<h.length;++k){var N=h[k];if(N&&!N.da&&N.capture==u){var Y=N.listener,fe=N.ha||N.src;N.fa&&Er(o.i,N),T=Y.call(fe,f)!==!1&&T}}return T&&!f.defaultPrevented}function tl(o,h,u){if(typeof o=="function")u&&(o=_(o,u));else if(o&&typeof o.handleEvent=="function")o=_(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(h)?-1:l.setTimeout(o,h||0)}function nl(o){o.g=tl(()=>{o.g=null,o.i&&(o.i=!1,nl(o))},o.l);const h=o.h;o.h=null,o.m.apply(null,h)}class Vf extends wt{constructor(h,u){super(),this.m=h,this.l=u,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:nl(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Gn(o){wt.call(this),this.h=o,this.g={}}P(Gn,wt);var sl=[];function il(o){re(o.g,function(h,u){this.g.hasOwnProperty(u)&&Rr(h)},o),o.g={}}Gn.prototype.N=function(){Gn.aa.N.call(this),il(this)},Gn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Nr=l.JSON.stringify,Df=l.JSON.parse,xf=class{stringify(o){return l.JSON.stringify(o,void 0)}parse(o){return l.JSON.parse(o,void 0)}};function Vr(){}Vr.prototype.h=null;function rl(o){return o.h||(o.h=o.i())}function ol(){}var Kn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Dr(){ve.call(this,"d")}P(Dr,ve);function xr(){ve.call(this,"c")}P(xr,ve);var Ht={},al=null;function qs(){return al=al||new Ie}Ht.La="serverreachability";function ll(o){ve.call(this,Ht.La,o)}P(ll,ve);function Qn(o){const h=qs();Re(h,new ll(h))}Ht.STAT_EVENT="statevent";function hl(o,h){ve.call(this,Ht.STAT_EVENT,o),this.stat=h}P(hl,ve);function Pe(o){const h=qs();Re(h,new hl(h,o))}Ht.Ma="timingevent";function cl(o,h){ve.call(this,Ht.Ma,o),this.size=h}P(cl,ve);function Jn(o,h){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){o()},h)}function Yn(){this.g=!0}Yn.prototype.xa=function(){this.g=!1};function Of(o,h,u,f,T,k){o.info(function(){if(o.g)if(k)for(var N="",Y=k.split("&"),fe=0;fe<Y.length;fe++){var Q=Y[fe].split("=");if(1<Q.length){var be=Q[0];Q=Q[1];var Te=be.split("_");N=2<=Te.length&&Te[1]=="type"?N+(be+"="+Q+"&"):N+(be+"=redacted&")}}else N=null;else N=k;return"XMLHTTP REQ ("+f+") [attempt "+T+"]: "+h+`
`+u+`
`+N})}function Mf(o,h,u,f,T,k,N){o.info(function(){return"XMLHTTP RESP ("+f+") [ attempt "+T+"]: "+h+`
`+u+`
`+k+" "+N})}function on(o,h,u,f){o.info(function(){return"XMLHTTP TEXT ("+h+"): "+Ff(o,u)+(f?" "+f:"")})}function Lf(o,h){o.info(function(){return"TIMEOUT: "+h})}Yn.prototype.info=function(){};function Ff(o,h){if(!o.g)return h;if(!h)return null;try{var u=JSON.parse(h);if(u){for(o=0;o<u.length;o++)if(Array.isArray(u[o])){var f=u[o];if(!(2>f.length)){var T=f[1];if(Array.isArray(T)&&!(1>T.length)){var k=T[0];if(k!="noop"&&k!="stop"&&k!="close")for(var N=1;N<T.length;N++)T[N]=""}}}}return Nr(u)}catch{return h}}var Hs={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},ul={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Or;function Ws(){}P(Ws,Vr),Ws.prototype.g=function(){return new XMLHttpRequest},Ws.prototype.i=function(){return{}},Or=new Ws;function _t(o,h,u,f){this.j=o,this.i=h,this.l=u,this.R=f||1,this.U=new Gn(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new dl}function dl(){this.i=null,this.g="",this.h=!1}var fl={},Mr={};function Lr(o,h,u){o.L=1,o.v=Qs(ot(h)),o.m=u,o.P=!0,ml(o,null)}function ml(o,h){o.F=Date.now(),zs(o),o.A=ot(o.v);var u=o.A,f=o.R;Array.isArray(f)||(f=[String(f)]),Rl(u.i,"t",f),o.C=0,u=o.j.J,o.h=new dl,o.g=zl(o.j,u?h:null,!o.m),0<o.O&&(o.M=new Vf(_(o.Y,o,o.g),o.O)),h=o.U,u=o.g,f=o.ca;var T="readystatechange";Array.isArray(T)||(T&&(sl[0]=T.toString()),T=sl);for(var k=0;k<T.length;k++){var N=Ya(u,T[k],f||h.handleEvent,!1,h.h||h);if(!N)break;h.g[N.key]=N}h=o.H?p(o.H):{},o.m?(o.u||(o.u="POST"),h["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,h)):(o.u="GET",o.g.ea(o.A,o.u,null,h)),Qn(),Of(o.i,o.u,o.A,o.l,o.R,o.m)}_t.prototype.ca=function(o){o=o.target;const h=this.M;h&&at(o)==3?h.j():this.Y(o)},_t.prototype.Y=function(o){try{if(o==this.g)e:{const Te=at(this.g);var h=this.g.Ba();const hn=this.g.Z();if(!(3>Te)&&(Te!=3||this.g&&(this.h.h||this.g.oa()||Ol(this.g)))){this.J||Te!=4||h==7||(h==8||0>=hn?Qn(3):Qn(2)),Fr(this);var u=this.g.Z();this.X=u;t:if(pl(this)){var f=Ol(this.g);o="";var T=f.length,k=at(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Wt(this),Xn(this);var N="";break t}this.h.i=new l.TextDecoder}for(h=0;h<T;h++)this.h.h=!0,o+=this.h.i.decode(f[h],{stream:!(k&&h==T-1)});f.length=0,this.h.g+=o,this.C=0,N=this.h.g}else N=this.g.oa();if(this.o=u==200,Mf(this.i,this.u,this.A,this.l,this.R,Te,u),this.o){if(this.T&&!this.K){t:{if(this.g){var Y,fe=this.g;if((Y=fe.g?fe.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!j(Y)){var Q=Y;break t}}Q=null}if(u=Q)on(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Br(this,u);else{this.o=!1,this.s=3,Pe(12),Wt(this),Xn(this);break e}}if(this.P){u=!0;let Ue;for(;!this.J&&this.C<N.length;)if(Ue=Bf(this,N),Ue==Mr){Te==4&&(this.s=4,Pe(14),u=!1),on(this.i,this.l,null,"[Incomplete Response]");break}else if(Ue==fl){this.s=4,Pe(15),on(this.i,this.l,N,"[Invalid Chunk]"),u=!1;break}else on(this.i,this.l,Ue,null),Br(this,Ue);if(pl(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Te!=4||N.length!=0||this.h.h||(this.s=1,Pe(16),u=!1),this.o=this.o&&u,!u)on(this.i,this.l,N,"[Invalid Chunked Response]"),Wt(this),Xn(this);else if(0<N.length&&!this.W){this.W=!0;var be=this.j;be.g==this&&be.ba&&!be.M&&(be.j.info("Great, no buffering proxy detected. Bytes received: "+N.length),Wr(be),be.M=!0,Pe(11))}}else on(this.i,this.l,N,null),Br(this,N);Te==4&&Wt(this),this.o&&!this.J&&(Te==4?$l(this.j,this):(this.o=!1,zs(this)))}else nm(this.g),u==400&&0<N.indexOf("Unknown SID")?(this.s=3,Pe(12)):(this.s=0,Pe(13)),Wt(this),Xn(this)}}}catch{}finally{}};function pl(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function Bf(o,h){var u=o.C,f=h.indexOf(`
`,u);return f==-1?Mr:(u=Number(h.substring(u,f)),isNaN(u)?fl:(f+=1,f+u>h.length?Mr:(h=h.slice(f,f+u),o.C=f+u,h)))}_t.prototype.cancel=function(){this.J=!0,Wt(this)};function zs(o){o.S=Date.now()+o.I,gl(o,o.I)}function gl(o,h){if(o.B!=null)throw Error("WatchDog timer not null");o.B=Jn(_(o.ba,o),h)}function Fr(o){o.B&&(l.clearTimeout(o.B),o.B=null)}_t.prototype.ba=function(){this.B=null;const o=Date.now();0<=o-this.S?(Lf(this.i,this.A),this.L!=2&&(Qn(),Pe(17)),Wt(this),this.s=2,Xn(this)):gl(this,this.S-o)};function Xn(o){o.j.G==0||o.J||$l(o.j,o)}function Wt(o){Fr(o);var h=o.M;h&&typeof h.ma=="function"&&h.ma(),o.M=null,il(o.U),o.g&&(h=o.g,o.g=null,h.abort(),h.ma())}function Br(o,h){try{var u=o.j;if(u.G!=0&&(u.g==o||Ur(u.h,o))){if(!o.K&&Ur(u.h,o)&&u.G==3){try{var f=u.Da.g.parse(h)}catch{f=null}if(Array.isArray(f)&&f.length==3){var T=f;if(T[0]==0){e:if(!u.u){if(u.g)if(u.g.F+3e3<o.F)ti(u),Zs(u);else break e;Hr(u),Pe(18)}}else u.za=T[1],0<u.za-u.T&&37500>T[2]&&u.F&&u.v==0&&!u.C&&(u.C=Jn(_(u.Za,u),6e3));if(1>=_l(u.h)&&u.ca){try{u.ca()}catch{}u.ca=void 0}}else Gt(u,11)}else if((o.K||u.g==o)&&ti(u),!j(h))for(T=u.Da.g.parse(h),h=0;h<T.length;h++){let Q=T[h];if(u.T=Q[0],Q=Q[1],u.G==2)if(Q[0]=="c"){u.K=Q[1],u.ia=Q[2];const be=Q[3];be!=null&&(u.la=be,u.j.info("VER="+u.la));const Te=Q[4];Te!=null&&(u.Aa=Te,u.j.info("SVER="+u.Aa));const hn=Q[5];hn!=null&&typeof hn=="number"&&0<hn&&(f=1.5*hn,u.L=f,u.j.info("backChannelRequestTimeoutMs_="+f)),f=u;const Ue=o.g;if(Ue){const si=Ue.g?Ue.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(si){var k=f.h;k.g||si.indexOf("spdy")==-1&&si.indexOf("quic")==-1&&si.indexOf("h2")==-1||(k.j=k.l,k.g=new Set,k.h&&(jr(k,k.h),k.h=null))}if(f.D){const zr=Ue.g?Ue.g.getResponseHeader("X-HTTP-Session-Id"):null;zr&&(f.ya=zr,X(f.I,f.D,zr))}}u.G=3,u.l&&u.l.ua(),u.ba&&(u.R=Date.now()-o.F,u.j.info("Handshake RTT: "+u.R+"ms")),f=u;var N=o;if(f.qa=Wl(f,f.J?f.ia:null,f.W),N.K){vl(f.h,N);var Y=N,fe=f.L;fe&&(Y.I=fe),Y.B&&(Fr(Y),zs(Y)),f.g=N}else Ul(f);0<u.i.length&&ei(u)}else Q[0]!="stop"&&Q[0]!="close"||Gt(u,7);else u.G==3&&(Q[0]=="stop"||Q[0]=="close"?Q[0]=="stop"?Gt(u,7):qr(u):Q[0]!="noop"&&u.l&&u.l.ta(Q),u.v=0)}}Qn(4)}catch{}}var Uf=class{constructor(o,h){this.g=o,this.map=h}};function yl(o){this.l=o||10,l.PerformanceNavigationTiming?(o=l.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function wl(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function _l(o){return o.h?1:o.g?o.g.size:0}function Ur(o,h){return o.h?o.h==h:o.g?o.g.has(h):!1}function jr(o,h){o.g?o.g.add(h):o.h=h}function vl(o,h){o.h&&o.h==h?o.h=null:o.g&&o.g.has(h)&&o.g.delete(h)}yl.prototype.cancel=function(){if(this.i=Il(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const o of this.g.values())o.cancel();this.g.clear()}};function Il(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let h=o.i;for(const u of o.g.values())h=h.concat(u.D);return h}return V(o.i)}function jf(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(c(o)){for(var h=[],u=o.length,f=0;f<u;f++)h.push(o[f]);return h}h=[],u=0;for(f in o)h[u++]=o[f];return h}function $f(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(c(o)||typeof o=="string"){var h=[];o=o.length;for(var u=0;u<o;u++)h.push(u);return h}h=[],u=0;for(const f in o)h[u++]=f;return h}}}function bl(o,h){if(o.forEach&&typeof o.forEach=="function")o.forEach(h,void 0);else if(c(o)||typeof o=="string")Array.prototype.forEach.call(o,h,void 0);else for(var u=$f(o),f=jf(o),T=f.length,k=0;k<T;k++)h.call(void 0,f[k],u&&u[k],o)}var Tl=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function qf(o,h){if(o){o=o.split("&");for(var u=0;u<o.length;u++){var f=o[u].indexOf("="),T=null;if(0<=f){var k=o[u].substring(0,f);T=o[u].substring(f+1)}else k=o[u];h(k,T?decodeURIComponent(T.replace(/\+/g," ")):"")}}}function zt(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof zt){this.h=o.h,Gs(this,o.j),this.o=o.o,this.g=o.g,Ks(this,o.s),this.l=o.l;var h=o.i,u=new ts;u.i=h.i,h.g&&(u.g=new Map(h.g),u.h=h.h),El(this,u),this.m=o.m}else o&&(h=String(o).match(Tl))?(this.h=!1,Gs(this,h[1]||"",!0),this.o=Zn(h[2]||""),this.g=Zn(h[3]||"",!0),Ks(this,h[4]),this.l=Zn(h[5]||"",!0),El(this,h[6]||"",!0),this.m=Zn(h[7]||"")):(this.h=!1,this.i=new ts(null,this.h))}zt.prototype.toString=function(){var o=[],h=this.j;h&&o.push(es(h,Al,!0),":");var u=this.g;return(u||h=="file")&&(o.push("//"),(h=this.o)&&o.push(es(h,Al,!0),"@"),o.push(encodeURIComponent(String(u)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u=this.s,u!=null&&o.push(":",String(u))),(u=this.l)&&(this.g&&u.charAt(0)!="/"&&o.push("/"),o.push(es(u,u.charAt(0)=="/"?zf:Wf,!0))),(u=this.i.toString())&&o.push("?",u),(u=this.m)&&o.push("#",es(u,Kf)),o.join("")};function ot(o){return new zt(o)}function Gs(o,h,u){o.j=u?Zn(h,!0):h,o.j&&(o.j=o.j.replace(/:$/,""))}function Ks(o,h){if(h){if(h=Number(h),isNaN(h)||0>h)throw Error("Bad port number "+h);o.s=h}else o.s=null}function El(o,h,u){h instanceof ts?(o.i=h,Qf(o.i,o.h)):(u||(h=es(h,Gf)),o.i=new ts(h,o.h))}function X(o,h,u){o.i.set(h,u)}function Qs(o){return X(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function Zn(o,h){return o?h?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function es(o,h,u){return typeof o=="string"?(o=encodeURI(o).replace(h,Hf),u&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function Hf(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Al=/[#\/\?@]/g,Wf=/[#\?:]/g,zf=/[#\?]/g,Gf=/[#\?@]/g,Kf=/#/g;function ts(o,h){this.h=this.g=null,this.i=o||null,this.j=!!h}function vt(o){o.g||(o.g=new Map,o.h=0,o.i&&qf(o.i,function(h,u){o.add(decodeURIComponent(h.replace(/\+/g," ")),u)}))}n=ts.prototype,n.add=function(o,h){vt(this),this.i=null,o=an(this,o);var u=this.g.get(o);return u||this.g.set(o,u=[]),u.push(h),this.h+=1,this};function kl(o,h){vt(o),h=an(o,h),o.g.has(h)&&(o.i=null,o.h-=o.g.get(h).length,o.g.delete(h))}function Sl(o,h){return vt(o),h=an(o,h),o.g.has(h)}n.forEach=function(o,h){vt(this),this.g.forEach(function(u,f){u.forEach(function(T){o.call(h,T,f,this)},this)},this)},n.na=function(){vt(this);const o=Array.from(this.g.values()),h=Array.from(this.g.keys()),u=[];for(let f=0;f<h.length;f++){const T=o[f];for(let k=0;k<T.length;k++)u.push(h[f])}return u},n.V=function(o){vt(this);let h=[];if(typeof o=="string")Sl(this,o)&&(h=h.concat(this.g.get(an(this,o))));else{o=Array.from(this.g.values());for(let u=0;u<o.length;u++)h=h.concat(o[u])}return h},n.set=function(o,h){return vt(this),this.i=null,o=an(this,o),Sl(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[h]),this.h+=1,this},n.get=function(o,h){return o?(o=this.V(o),0<o.length?String(o[0]):h):h};function Rl(o,h,u){kl(o,h),0<u.length&&(o.i=null,o.g.set(an(o,h),V(u)),o.h+=u.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const o=[],h=Array.from(this.g.keys());for(var u=0;u<h.length;u++){var f=h[u];const k=encodeURIComponent(String(f)),N=this.V(f);for(f=0;f<N.length;f++){var T=k;N[f]!==""&&(T+="="+encodeURIComponent(String(N[f]))),o.push(T)}}return this.i=o.join("&")};function an(o,h){return h=String(h),o.j&&(h=h.toLowerCase()),h}function Qf(o,h){h&&!o.j&&(vt(o),o.i=null,o.g.forEach(function(u,f){var T=f.toLowerCase();f!=T&&(kl(this,f),Rl(this,T,u))},o)),o.j=h}function Jf(o,h){const u=new Yn;if(l.Image){const f=new Image;f.onload=A(It,u,"TestLoadImage: loaded",!0,h,f),f.onerror=A(It,u,"TestLoadImage: error",!1,h,f),f.onabort=A(It,u,"TestLoadImage: abort",!1,h,f),f.ontimeout=A(It,u,"TestLoadImage: timeout",!1,h,f),l.setTimeout(function(){f.ontimeout&&f.ontimeout()},1e4),f.src=o}else h(!1)}function Yf(o,h){const u=new Yn,f=new AbortController,T=setTimeout(()=>{f.abort(),It(u,"TestPingServer: timeout",!1,h)},1e4);fetch(o,{signal:f.signal}).then(k=>{clearTimeout(T),k.ok?It(u,"TestPingServer: ok",!0,h):It(u,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(T),It(u,"TestPingServer: error",!1,h)})}function It(o,h,u,f,T){try{T&&(T.onload=null,T.onerror=null,T.onabort=null,T.ontimeout=null),f(u)}catch{}}function Xf(){this.g=new xf}function Zf(o,h,u){const f=u||"";try{bl(o,function(T,k){let N=T;d(T)&&(N=Nr(T)),h.push(f+k+"="+encodeURIComponent(N))})}catch(T){throw h.push(f+"type="+encodeURIComponent("_badmap")),T}}function Js(o){this.l=o.Ub||null,this.j=o.eb||!1}P(Js,Vr),Js.prototype.g=function(){return new Ys(this.l,this.j)},Js.prototype.i=(function(o){return function(){return o}})({});function Ys(o,h){Ie.call(this),this.D=o,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}P(Ys,Ie),n=Ys.prototype,n.open=function(o,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=h,this.readyState=1,ss(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const h={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(h.body=o),(this.D||l).fetch(new Request(this.A,h)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,ns(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,ss(this)),this.g&&(this.readyState=3,ss(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Pl(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Pl(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var h=o.value?o.value:new Uint8Array(0);(h=this.v.decode(h,{stream:!o.done}))&&(this.response=this.responseText+=h)}o.done?ns(this):ss(this),this.readyState==3&&Pl(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,ns(this))},n.Qa=function(o){this.g&&(this.response=o,ns(this))},n.ga=function(){this.g&&ns(this)};function ns(o){o.readyState=4,o.l=null,o.j=null,o.v=null,ss(o)}n.setRequestHeader=function(o,h){this.u.append(o,h)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const o=[],h=this.h.entries();for(var u=h.next();!u.done;)u=u.value,o.push(u[0]+": "+u[1]),u=h.next();return o.join(`\r
`)};function ss(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Ys.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Cl(o){let h="";return re(o,function(u,f){h+=f,h+=":",h+=u,h+=`\r
`}),h}function $r(o,h,u){e:{for(f in u){var f=!1;break e}f=!0}f||(u=Cl(u),typeof o=="string"?u!=null&&encodeURIComponent(String(u)):X(o,h,u))}function se(o){Ie.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}P(se,Ie);var em=/^https?$/i,tm=["POST","PUT"];n=se.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,h,u,f){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);h=h?h.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Or.g(),this.v=this.o?rl(this.o):rl(Or),this.g.onreadystatechange=_(this.Ea,this);try{this.B=!0,this.g.open(h,String(o),!0),this.B=!1}catch(k){Nl(this,k);return}if(o=u||"",u=new Map(this.headers),f)if(Object.getPrototypeOf(f)===Object.prototype)for(var T in f)u.set(T,f[T]);else if(typeof f.keys=="function"&&typeof f.get=="function")for(const k of f.keys())u.set(k,f.get(k));else throw Error("Unknown input type for opt_headers: "+String(f));f=Array.from(u.keys()).find(k=>k.toLowerCase()=="content-type"),T=l.FormData&&o instanceof l.FormData,!(0<=Array.prototype.indexOf.call(tm,h,void 0))||f||T||u.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[k,N]of u)this.g.setRequestHeader(k,N);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{xl(this),this.u=!0,this.g.send(o),this.u=!1}catch(k){Nl(this,k)}};function Nl(o,h){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=h,o.m=5,Vl(o),Xs(o)}function Vl(o){o.A||(o.A=!0,Re(o,"complete"),Re(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,Re(this,"complete"),Re(this,"abort"),Xs(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Xs(this,!0)),se.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Dl(this):this.bb())},n.bb=function(){Dl(this)};function Dl(o){if(o.h&&typeof a<"u"&&(!o.v[1]||at(o)!=4||o.Z()!=2)){if(o.u&&at(o)==4)tl(o.Ea,0,o);else if(Re(o,"readystatechange"),at(o)==4){o.h=!1;try{const N=o.Z();e:switch(N){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var u;if(!(u=h)){var f;if(f=N===0){var T=String(o.D).match(Tl)[1]||null;!T&&l.self&&l.self.location&&(T=l.self.location.protocol.slice(0,-1)),f=!em.test(T?T.toLowerCase():"")}u=f}if(u)Re(o,"complete"),Re(o,"success");else{o.m=6;try{var k=2<at(o)?o.g.statusText:""}catch{k=""}o.l=k+" ["+o.Z()+"]",Vl(o)}}finally{Xs(o)}}}}function Xs(o,h){if(o.g){xl(o);const u=o.g,f=o.v[0]?()=>{}:null;o.g=null,o.v=null,h||Re(o,"ready");try{u.onreadystatechange=f}catch{}}}function xl(o){o.I&&(l.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function at(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<at(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var h=this.g.responseText;return o&&h.indexOf(o)==0&&(h=h.substring(o.length)),Df(h)}};function Ol(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function nm(o){const h={};o=(o.g&&2<=at(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let f=0;f<o.length;f++){if(j(o[f]))continue;var u=b(o[f]);const T=u[0];if(u=u[1],typeof u!="string")continue;u=u.trim();const k=h[T]||[];h[T]=k,k.push(u)}I(h,function(f){return f.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function is(o,h,u){return u&&u.internalChannelParams&&u.internalChannelParams[o]||h}function Ml(o){this.Aa=0,this.i=[],this.j=new Yn,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=is("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=is("baseRetryDelayMs",5e3,o),this.cb=is("retryDelaySeedMs",1e4,o),this.Wa=is("forwardChannelMaxRetries",2,o),this.wa=is("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new yl(o&&o.concurrentRequestLimit),this.Da=new Xf,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Ml.prototype,n.la=8,n.G=1,n.connect=function(o,h,u,f){Pe(0),this.W=o,this.H=h||{},u&&f!==void 0&&(this.H.OSID=u,this.H.OAID=f),this.F=this.X,this.I=Wl(this,null,this.W),ei(this)};function qr(o){if(Ll(o),o.G==3){var h=o.U++,u=ot(o.I);if(X(u,"SID",o.K),X(u,"RID",h),X(u,"TYPE","terminate"),rs(o,u),h=new _t(o,o.j,h),h.L=2,h.v=Qs(ot(u)),u=!1,l.navigator&&l.navigator.sendBeacon)try{u=l.navigator.sendBeacon(h.v.toString(),"")}catch{}!u&&l.Image&&(new Image().src=h.v,u=!0),u||(h.g=zl(h.j,null),h.g.ea(h.v)),h.F=Date.now(),zs(h)}Hl(o)}function Zs(o){o.g&&(Wr(o),o.g.cancel(),o.g=null)}function Ll(o){Zs(o),o.u&&(l.clearTimeout(o.u),o.u=null),ti(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&l.clearTimeout(o.s),o.s=null)}function ei(o){if(!wl(o.h)&&!o.s){o.s=!0;var h=o.Ga;Hn||Ja(),Wn||(Hn(),Wn=!0),Tr.add(h,o),o.B=0}}function sm(o,h){return _l(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=h.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=Jn(_(o.Ga,o,h),ql(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;const T=new _t(this,this.j,o);let k=this.o;if(this.S&&(k?(k=p(k),v(k,this.S)):k=this.S),this.m!==null||this.O||(T.H=k,k=null),this.P)e:{for(var h=0,u=0;u<this.i.length;u++){t:{var f=this.i[u];if("__data__"in f.map&&(f=f.map.__data__,typeof f=="string")){f=f.length;break t}f=void 0}if(f===void 0)break;if(h+=f,4096<h){h=u;break e}if(h===4096||u===this.i.length-1){h=u+1;break e}}h=1e3}else h=1e3;h=Bl(this,T,h),u=ot(this.I),X(u,"RID",o),X(u,"CVER",22),this.D&&X(u,"X-HTTP-Session-Id",this.D),rs(this,u),k&&(this.O?h="headers="+encodeURIComponent(String(Cl(k)))+"&"+h:this.m&&$r(u,this.m,k)),jr(this.h,T),this.Ua&&X(u,"TYPE","init"),this.P?(X(u,"$req",h),X(u,"SID","null"),T.T=!0,Lr(T,u,null)):Lr(T,u,h),this.G=2}}else this.G==3&&(o?Fl(this,o):this.i.length==0||wl(this.h)||Fl(this))};function Fl(o,h){var u;h?u=h.l:u=o.U++;const f=ot(o.I);X(f,"SID",o.K),X(f,"RID",u),X(f,"AID",o.T),rs(o,f),o.m&&o.o&&$r(f,o.m,o.o),u=new _t(o,o.j,u,o.B+1),o.m===null&&(u.H=o.o),h&&(o.i=h.D.concat(o.i)),h=Bl(o,u,1e3),u.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),jr(o.h,u),Lr(u,f,h)}function rs(o,h){o.H&&re(o.H,function(u,f){X(h,f,u)}),o.l&&bl({},function(u,f){X(h,f,u)})}function Bl(o,h,u){u=Math.min(o.i.length,u);var f=o.l?_(o.l.Na,o.l,o):null;e:{var T=o.i;let k=-1;for(;;){const N=["count="+u];k==-1?0<u?(k=T[0].g,N.push("ofs="+k)):k=0:N.push("ofs="+k);let Y=!0;for(let fe=0;fe<u;fe++){let Q=T[fe].g;const be=T[fe].map;if(Q-=k,0>Q)k=Math.max(0,T[fe].g-100),Y=!1;else try{Zf(be,N,"req"+Q+"_")}catch{f&&f(be)}}if(Y){f=N.join("&");break e}}}return o=o.i.splice(0,u),h.D=o,f}function Ul(o){if(!o.g&&!o.u){o.Y=1;var h=o.Fa;Hn||Ja(),Wn||(Hn(),Wn=!0),Tr.add(h,o),o.v=0}}function Hr(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=Jn(_(o.Fa,o),ql(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,jl(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=Jn(_(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Pe(10),Zs(this),jl(this))};function Wr(o){o.A!=null&&(l.clearTimeout(o.A),o.A=null)}function jl(o){o.g=new _t(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var h=ot(o.qa);X(h,"RID","rpc"),X(h,"SID",o.K),X(h,"AID",o.T),X(h,"CI",o.F?"0":"1"),!o.F&&o.ja&&X(h,"TO",o.ja),X(h,"TYPE","xmlhttp"),rs(o,h),o.m&&o.o&&$r(h,o.m,o.o),o.L&&(o.g.I=o.L);var u=o.g;o=o.ia,u.L=1,u.v=Qs(ot(h)),u.m=null,u.P=!0,ml(u,o)}n.Za=function(){this.C!=null&&(this.C=null,Zs(this),Hr(this),Pe(19))};function ti(o){o.C!=null&&(l.clearTimeout(o.C),o.C=null)}function $l(o,h){var u=null;if(o.g==h){ti(o),Wr(o),o.g=null;var f=2}else if(Ur(o.h,h))u=h.D,vl(o.h,h),f=1;else return;if(o.G!=0){if(h.o)if(f==1){u=h.m?h.m.length:0,h=Date.now()-h.F;var T=o.B;f=qs(),Re(f,new cl(f,u)),ei(o)}else Ul(o);else if(T=h.s,T==3||T==0&&0<h.X||!(f==1&&sm(o,h)||f==2&&Hr(o)))switch(u&&0<u.length&&(h=o.h,h.i=h.i.concat(u)),T){case 1:Gt(o,5);break;case 4:Gt(o,10);break;case 3:Gt(o,6);break;default:Gt(o,2)}}}function ql(o,h){let u=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(u*=2),u*h}function Gt(o,h){if(o.j.info("Error code "+h),h==2){var u=_(o.fb,o),f=o.Xa;const T=!f;f=new zt(f||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||Gs(f,"https"),Qs(f),T?Jf(f.toString(),u):Yf(f.toString(),u)}else Pe(2);o.G=0,o.l&&o.l.sa(h),Hl(o),Ll(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),Pe(2)):(this.j.info("Failed to ping google.com"),Pe(1))};function Hl(o){if(o.G=0,o.ka=[],o.l){const h=Il(o.h);(h.length!=0||o.i.length!=0)&&(C(o.ka,h),C(o.ka,o.i),o.h.i.length=0,V(o.i),o.i.length=0),o.l.ra()}}function Wl(o,h,u){var f=u instanceof zt?ot(u):new zt(u);if(f.g!="")h&&(f.g=h+"."+f.g),Ks(f,f.s);else{var T=l.location;f=T.protocol,h=h?h+"."+T.hostname:T.hostname,T=+T.port;var k=new zt(null);f&&Gs(k,f),h&&(k.g=h),T&&Ks(k,T),u&&(k.l=u),f=k}return u=o.D,h=o.ya,u&&h&&X(f,u,h),X(f,"VER",o.la),rs(o,f),f}function zl(o,h,u){if(h&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return h=o.Ca&&!o.pa?new se(new Js({eb:u})):new se(o.pa),h.Ha(o.J),h}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Gl(){}n=Gl.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function ni(){}ni.prototype.g=function(o,h){return new xe(o,h)};function xe(o,h){Ie.call(this),this.g=new Ml(h),this.l=o,this.h=h&&h.messageUrlParams||null,o=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(o?o["X-WebChannel-Content-Type"]=h.messageContentType:o={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.va&&(o?o["X-WebChannel-Client-Profile"]=h.va:o={"X-WebChannel-Client-Profile":h.va}),this.g.S=o,(o=h&&h.Sb)&&!j(o)&&(this.g.m=o),this.v=h&&h.supportsCrossDomainXhr||!1,this.u=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!j(h)&&(this.g.D=h,o=this.h,o!==null&&h in o&&(o=this.h,h in o&&delete o[h])),this.j=new ln(this)}P(xe,Ie),xe.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},xe.prototype.close=function(){qr(this.g)},xe.prototype.o=function(o){var h=this.g;if(typeof o=="string"){var u={};u.__data__=o,o=u}else this.u&&(u={},u.__data__=Nr(o),o=u);h.i.push(new Uf(h.Ya++,o)),h.G==3&&ei(h)},xe.prototype.N=function(){this.g.l=null,delete this.j,qr(this.g),delete this.g,xe.aa.N.call(this)};function Kl(o){Dr.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var h=o.__sm__;if(h){e:{for(const u in h){o=u;break e}o=void 0}(this.i=o)&&(o=this.i,h=h!==null&&o in h?h[o]:void 0),this.data=h}else this.data=o}P(Kl,Dr);function Ql(){xr.call(this),this.status=1}P(Ql,xr);function ln(o){this.g=o}P(ln,Gl),ln.prototype.ua=function(){Re(this.g,"a")},ln.prototype.ta=function(o){Re(this.g,new Kl(o))},ln.prototype.sa=function(o){Re(this.g,new Ql)},ln.prototype.ra=function(){Re(this.g,"b")},ni.prototype.createWebChannel=ni.prototype.g,xe.prototype.send=xe.prototype.o,xe.prototype.open=xe.prototype.m,xe.prototype.close=xe.prototype.close,Ku=function(){return new ni},Gu=function(){return qs()},zu=Ht,Po={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Hs.NO_ERROR=0,Hs.TIMEOUT=8,Hs.HTTP_ERROR=6,vi=Hs,ul.COMPLETE="complete",Wu=ul,ol.EventType=Kn,Kn.OPEN="a",Kn.CLOSE="b",Kn.ERROR="c",Kn.MESSAGE="d",Ie.prototype.listen=Ie.prototype.K,cs=ol,se.prototype.listenOnce=se.prototype.L,se.prototype.getLastError=se.prototype.Ka,se.prototype.getLastErrorCode=se.prototype.Ba,se.prototype.getStatus=se.prototype.Z,se.prototype.getResponseJson=se.prototype.Oa,se.prototype.getResponseText=se.prototype.oa,se.prototype.send=se.prototype.ea,se.prototype.setWithCredentials=se.prototype.Ha,Hu=se}).apply(typeof ri<"u"?ri:typeof self<"u"?self:typeof window<"u"?window:{});const Ch="@firebase/firestore",Nh="4.8.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ae{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Ae.UNAUTHENTICATED=new Ae(null),Ae.GOOGLE_CREDENTIALS=new Ae("google-credentials-uid"),Ae.FIRST_PARTY=new Ae("first-party-uid"),Ae.MOCK_USER=new Ae("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ln="11.10.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const en=new Zo("@firebase/firestore");function dn(){return en.logLevel}function x(n,...e){if(en.logLevel<=z.DEBUG){const t=e.map(ma);en.debug(`Firestore (${Ln}): ${n}`,...t)}}function pt(n,...e){if(en.logLevel<=z.ERROR){const t=e.map(ma);en.error(`Firestore (${Ln}): ${n}`,...t)}}function Ot(n,...e){if(en.logLevel<=z.WARN){const t=e.map(ma);en.warn(`Firestore (${Ln}): ${n}`,...t)}}function ma(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(t){return JSON.stringify(t)})(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function L(n,e,t){let s="Unexpected state";typeof e=="string"?s=e:t=e,Qu(n,s,t)}function Qu(n,e,t){let s=`FIRESTORE (${Ln}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{s+=" CONTEXT: "+JSON.stringify(t)}catch{s+=" CONTEXT: "+t}throw pt(s),new Error(s)}function J(n,e,t,s){let i="Unexpected state";typeof t=="string"?i=t:s=t,n||Qu(e,i,s)}function U(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const R={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class O extends yt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dt{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ju{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class qw{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Ae.UNAUTHENTICATED)))}shutdown(){}}class Hw{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class Ww{constructor(e){this.t=e,this.currentUser=Ae.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){J(this.o===void 0,42304);let s=this.i;const i=c=>this.i!==s?(s=this.i,t(c)):Promise.resolve();let r=new Dt;this.o=()=>{this.i++,this.currentUser=this.u(),r.resolve(),r=new Dt,e.enqueueRetryable((()=>i(this.currentUser)))};const a=()=>{const c=r;e.enqueueRetryable((async()=>{await c.promise,await i(this.currentUser)}))},l=c=>{x("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((c=>l(c))),setTimeout((()=>{if(!this.auth){const c=this.t.getImmediate({optional:!0});c?l(c):(x("FirebaseAuthCredentialsProvider","Auth not yet detected"),r.resolve(),r=new Dt)}}),0),a()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((s=>this.i!==e?(x("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(J(typeof s.accessToken=="string",31837,{l:s}),new Ju(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return J(e===null||typeof e=="string",2055,{h:e}),new Ae(e)}}class zw{constructor(e,t,s){this.P=e,this.T=t,this.I=s,this.type="FirstParty",this.user=Ae.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class Gw{constructor(e,t,s){this.P=e,this.T=t,this.I=s}getToken(){return Promise.resolve(new zw(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Ae.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class Vh{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Kw{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Fe(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){J(this.o===void 0,3512);const s=r=>{r.error!=null&&x("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${r.error.message}`);const a=r.token!==this.m;return this.m=r.token,x("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(r.token):Promise.resolve()};this.o=r=>{e.enqueueRetryable((()=>s(r)))};const i=r=>{x("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=r,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((r=>i(r))),setTimeout((()=>{if(!this.appCheck){const r=this.V.getImmediate({optional:!0});r?i(r):x("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new Vh(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(J(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Vh(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qw(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let s=0;s<n;s++)t[s]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yu(){return new TextEncoder}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pa{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let s="";for(;s.length<20;){const i=Qw(40);for(let r=0;r<i.length;++r)s.length<20&&i[r]<t&&(s+=e.charAt(i[r]%62))}return s}}function H(n,e){return n<e?-1:n>e?1:0}function Co(n,e){let t=0;for(;t<n.length&&t<e.length;){const s=n.codePointAt(t),i=e.codePointAt(t);if(s!==i){if(s<128&&i<128)return H(s,i);{const r=Yu(),a=Jw(r.encode(Dh(n,t)),r.encode(Dh(e,t)));return a!==0?a:H(s,i)}}t+=s>65535?2:1}return H(n.length,e.length)}function Dh(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function Jw(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return H(n[t],e[t]);return H(n.length,e.length)}function Sn(n,e,t){return n.length===e.length&&n.every(((s,i)=>t(s,e[i])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xh="__name__";class Ke{constructor(e,t,s){t===void 0?t=0:t>e.length&&L(637,{offset:t,range:e.length}),s===void 0?s=e.length-t:s>e.length-t&&L(1746,{length:s,range:e.length-t}),this.segments=e,this.offset=t,this.len=s}get length(){return this.len}isEqual(e){return Ke.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Ke?e.forEach((s=>{t.push(s)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,s=this.limit();t<s;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const s=Math.min(e.length,t.length);for(let i=0;i<s;i++){const r=Ke.compareSegments(e.get(i),t.get(i));if(r!==0)return r}return H(e.length,t.length)}static compareSegments(e,t){const s=Ke.isNumericId(e),i=Ke.isNumericId(t);return s&&!i?-1:!s&&i?1:s&&i?Ke.extractNumericId(e).compare(Ke.extractNumericId(t)):Co(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Vt.fromString(e.substring(4,e.length-2))}}class Z extends Ke{construct(e,t,s){return new Z(e,t,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const s of e){if(s.indexOf("//")>=0)throw new O(R.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);t.push(...s.split("/").filter((i=>i.length>0)))}return new Z(t)}static emptyPath(){return new Z([])}}const Yw=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class pe extends Ke{construct(e,t,s){return new pe(e,t,s)}static isValidIdentifier(e){return Yw.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),pe.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===xh}static keyField(){return new pe([xh])}static fromServerFormat(e){const t=[];let s="",i=0;const r=()=>{if(s.length===0)throw new O(R.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(s),s=""};let a=!1;for(;i<e.length;){const l=e[i];if(l==="\\"){if(i+1===e.length)throw new O(R.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[i+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new O(R.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=c,i+=2}else l==="`"?(a=!a,i++):l!=="."||a?(s+=l,i++):(r(),i++)}if(r(),a)throw new O(R.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new pe(t)}static emptyPath(){return new pe([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M{constructor(e){this.path=e}static fromPath(e){return new M(Z.fromString(e))}static fromName(e){return new M(Z.fromString(e).popFirst(5))}static empty(){return new M(Z.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Z.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Z.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new M(new Z(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xu(n,e,t){if(!t)throw new O(R.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Xw(n,e,t,s){if(e===!0&&s===!0)throw new O(R.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Oh(n){if(!M.isDocumentKey(n))throw new O(R.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Mh(n){if(M.isDocumentKey(n))throw new O(R.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Zu(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function ga(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(s){return s.constructor?s.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":L(12329,{type:typeof n})}function Mi(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new O(R.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=ga(n);throw new O(R.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function le(n,e){const t={typeString:n};return e&&(t.value=e),t}function Ds(n,e){if(!Zu(n))throw new O(R.INVALID_ARGUMENT,"JSON must be an object");let t;for(const s in e)if(e[s]){const i=e[s].typeString,r="value"in e[s]?{value:e[s].value}:void 0;if(!(s in n)){t=`JSON missing required field: '${s}'`;break}const a=n[s];if(i&&typeof a!==i){t=`JSON field '${s}' must be a ${i}.`;break}if(r!==void 0&&a!==r.value){t=`Expected '${s}' field to equal '${r.value}'`;break}}if(t)throw new O(R.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lh=-62135596800,Fh=1e6;class ee{static now(){return ee.fromMillis(Date.now())}static fromDate(e){return ee.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),s=Math.floor((e-1e3*t)*Fh);return new ee(t,s)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new O(R.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new O(R.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Lh)throw new O(R.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new O(R.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Fh}_compareTo(e){return this.seconds===e.seconds?H(this.nanoseconds,e.nanoseconds):H(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:ee._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Ds(e,ee._jsonSchema))return new ee(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Lh;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}ee._jsonSchemaVersion="firestore/timestamp/1.0",ee._jsonSchema={type:le("string",ee._jsonSchemaVersion),seconds:le("number"),nanoseconds:le("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class B{static fromTimestamp(e){return new B(e)}static min(){return new B(new ee(0,0))}static max(){return new B(new ee(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Is=-1;function Zw(n,e){const t=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,i=B.fromTimestamp(s===1e9?new ee(t+1,0):new ee(t,s));return new Mt(i,M.empty(),e)}function e_(n){return new Mt(n.readTime,n.key,Is)}class Mt{constructor(e,t,s){this.readTime=e,this.documentKey=t,this.largestBatchId=s}static min(){return new Mt(B.min(),M.empty(),Is)}static max(){return new Mt(B.max(),M.empty(),Is)}}function t_(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=M.comparator(n.documentKey,e.documentKey),t!==0?t:H(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const n_="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class s_{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Fn(n){if(n.code!==R.FAILED_PRECONDITION||n.message!==n_)throw n;x("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class S{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&L(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new S(((s,i)=>{this.nextCallback=r=>{this.wrapSuccess(e,r).next(s,i)},this.catchCallback=r=>{this.wrapFailure(t,r).next(s,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof S?t:S.resolve(t)}catch(t){return S.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):S.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):S.reject(t)}static resolve(e){return new S(((t,s)=>{t(e)}))}static reject(e){return new S(((t,s)=>{s(e)}))}static waitFor(e){return new S(((t,s)=>{let i=0,r=0,a=!1;e.forEach((l=>{++i,l.next((()=>{++r,a&&r===i&&t()}),(c=>s(c)))})),a=!0,r===i&&t()}))}static or(e){let t=S.resolve(!1);for(const s of e)t=t.next((i=>i?S.resolve(i):s()));return t}static forEach(e,t){const s=[];return e.forEach(((i,r)=>{s.push(t.call(this,i,r))})),this.waitFor(s)}static mapArray(e,t){return new S(((s,i)=>{const r=e.length,a=new Array(r);let l=0;for(let c=0;c<r;c++){const d=c;t(e[d]).next((m=>{a[d]=m,++l,l===r&&s(a)}),(m=>i(m)))}}))}static doWhile(e,t){return new S(((s,i)=>{const r=()=>{e()===!0?t().next((()=>{r()}),i):s()};r()}))}}function i_(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Bn(n){return n.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sr{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=s=>this._e(s),this.ae=s=>t.writeSequenceNumber(s))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}sr.ue=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ya=-1;function ir(n){return n==null}function Li(n){return n===0&&1/n==-1/0}function r_(n){return typeof n=="number"&&Number.isInteger(n)&&!Li(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ed="";function o_(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Bh(e)),e=a_(n.get(t),e);return Bh(e)}function a_(n,e){let t=e;const s=n.length;for(let i=0;i<s;i++){const r=n.charAt(i);switch(r){case"\0":t+="";break;case ed:t+="";break;default:t+=r}}return t}function Bh(n){return n+ed+""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Uh(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function $t(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function td(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ne{constructor(e,t){this.comparator=e,this.root=t||me.EMPTY}insert(e,t){return new ne(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,me.BLACK,null,null))}remove(e){return new ne(this.comparator,this.root.remove(e,this.comparator).copy(null,null,me.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const s=this.comparator(e,t.key);if(s===0)return t.value;s<0?t=t.left:s>0&&(t=t.right)}return null}indexOf(e){let t=0,s=this.root;for(;!s.isEmpty();){const i=this.comparator(e,s.key);if(i===0)return t+s.left.size;i<0?s=s.left:(t+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,s)=>(e(t,s),!1)))}toString(){const e=[];return this.inorderTraversal(((t,s)=>(e.push(`${t}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new oi(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new oi(this.root,e,this.comparator,!1)}getReverseIterator(){return new oi(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new oi(this.root,e,this.comparator,!0)}}class oi{constructor(e,t,s,i){this.isReverse=i,this.nodeStack=[];let r=1;for(;!e.isEmpty();)if(r=t?s(e.key,t):1,t&&i&&(r*=-1),r<0)e=this.isReverse?e.left:e.right;else{if(r===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class me{constructor(e,t,s,i,r){this.key=e,this.value=t,this.color=s??me.RED,this.left=i??me.EMPTY,this.right=r??me.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,s,i,r){return new me(e??this.key,t??this.value,s??this.color,i??this.left,r??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let i=this;const r=s(e,i.key);return i=r<0?i.copy(null,null,null,i.left.insert(e,t,s),null):r===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,s)),i.fixUp()}removeMin(){if(this.left.isEmpty())return me.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let s,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return me.EMPTY;s=i.right.min(),i=i.copy(s.key,s.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,me.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,me.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw L(43730,{key:this.key,value:this.value});if(this.right.isRed())throw L(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw L(27949);return e+(this.isRed()?0:1)}}me.EMPTY=null,me.RED=!0,me.BLACK=!1;me.EMPTY=new class{constructor(){this.size=0}get key(){throw L(57766)}get value(){throw L(16141)}get color(){throw L(16727)}get left(){throw L(29726)}get right(){throw L(36894)}copy(e,t,s,i,r){return this}insert(e,t,s){return new me(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ce{constructor(e){this.comparator=e,this.data=new ne(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,s)=>(e(t),!1)))}forEachInRange(e,t){const s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){const i=s.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let s;for(s=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new jh(this.data.getIterator())}getIteratorFrom(e){return new jh(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((s=>{t=t.add(s)})),t}isEqual(e){if(!(e instanceof ce)||this.size!==e.size)return!1;const t=this.data.getIterator(),s=e.data.getIterator();for(;t.hasNext();){const i=t.getNext().key,r=s.getNext().key;if(this.comparator(i,r)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new ce(this.comparator);return t.data=e,t}}class jh{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Me{constructor(e){this.fields=e,e.sort(pe.comparator)}static empty(){return new Me([])}unionWith(e){let t=new ce(pe.comparator);for(const s of this.fields)t=t.add(s);for(const s of e)t=t.add(s);return new Me(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Sn(this.fields,e.fields,((t,s)=>t.isEqual(s)))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nd extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class we{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(i){try{return atob(i)}catch(r){throw typeof DOMException<"u"&&r instanceof DOMException?new nd("Invalid base64 string: "+r):r}})(e);return new we(t)}static fromUint8Array(e){const t=(function(i){let r="";for(let a=0;a<i.length;++a)r+=String.fromCharCode(i[a]);return r})(e);return new we(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const s=new Uint8Array(t.length);for(let i=0;i<t.length;i++)s[i]=t.charCodeAt(i);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return H(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}we.EMPTY_BYTE_STRING=new we("");const l_=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Lt(n){if(J(!!n,39018),typeof n=="string"){let e=0;const t=l_.exec(n);if(J(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}const s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:oe(n.seconds),nanos:oe(n.nanos)}}function oe(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Ft(n){return typeof n=="string"?we.fromBase64String(n):we.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sd="server_timestamp",id="__type__",rd="__previous_value__",od="__local_write_time__";function wa(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[id])===null||t===void 0?void 0:t.stringValue)===sd}function rr(n){const e=n.mapValue.fields[rd];return wa(e)?rr(e):e}function bs(n){const e=Lt(n.mapValue.fields[od].timestampValue);return new ee(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class h_{constructor(e,t,s,i,r,a,l,c,d,m){this.databaseId=e,this.appId=t,this.persistenceKey=s,this.host=i,this.ssl=r,this.forceLongPolling=a,this.autoDetectLongPolling=l,this.longPollingOptions=c,this.useFetchStreams=d,this.isUsingEmulator=m}}const Fi="(default)";class Ts{constructor(e,t){this.projectId=e,this.database=t||Fi}static empty(){return new Ts("","")}get isDefaultDatabase(){return this.database===Fi}isEqual(e){return e instanceof Ts&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ad="__type__",c_="__max__",ai={mapValue:{}},ld="__vector__",Bi="value";function Bt(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?wa(n)?4:d_(n)?9007199254740991:u_(n)?10:11:L(28295,{value:n})}function st(n,e){if(n===e)return!0;const t=Bt(n);if(t!==Bt(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return bs(n).isEqual(bs(e));case 3:return(function(i,r){if(typeof i.timestampValue=="string"&&typeof r.timestampValue=="string"&&i.timestampValue.length===r.timestampValue.length)return i.timestampValue===r.timestampValue;const a=Lt(i.timestampValue),l=Lt(r.timestampValue);return a.seconds===l.seconds&&a.nanos===l.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,r){return Ft(i.bytesValue).isEqual(Ft(r.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,r){return oe(i.geoPointValue.latitude)===oe(r.geoPointValue.latitude)&&oe(i.geoPointValue.longitude)===oe(r.geoPointValue.longitude)})(n,e);case 2:return(function(i,r){if("integerValue"in i&&"integerValue"in r)return oe(i.integerValue)===oe(r.integerValue);if("doubleValue"in i&&"doubleValue"in r){const a=oe(i.doubleValue),l=oe(r.doubleValue);return a===l?Li(a)===Li(l):isNaN(a)&&isNaN(l)}return!1})(n,e);case 9:return Sn(n.arrayValue.values||[],e.arrayValue.values||[],st);case 10:case 11:return(function(i,r){const a=i.mapValue.fields||{},l=r.mapValue.fields||{};if(Uh(a)!==Uh(l))return!1;for(const c in a)if(a.hasOwnProperty(c)&&(l[c]===void 0||!st(a[c],l[c])))return!1;return!0})(n,e);default:return L(52216,{left:n})}}function Es(n,e){return(n.values||[]).find((t=>st(t,e)))!==void 0}function Rn(n,e){if(n===e)return 0;const t=Bt(n),s=Bt(e);if(t!==s)return H(t,s);switch(t){case 0:case 9007199254740991:return 0;case 1:return H(n.booleanValue,e.booleanValue);case 2:return(function(r,a){const l=oe(r.integerValue||r.doubleValue),c=oe(a.integerValue||a.doubleValue);return l<c?-1:l>c?1:l===c?0:isNaN(l)?isNaN(c)?0:-1:1})(n,e);case 3:return $h(n.timestampValue,e.timestampValue);case 4:return $h(bs(n),bs(e));case 5:return Co(n.stringValue,e.stringValue);case 6:return(function(r,a){const l=Ft(r),c=Ft(a);return l.compareTo(c)})(n.bytesValue,e.bytesValue);case 7:return(function(r,a){const l=r.split("/"),c=a.split("/");for(let d=0;d<l.length&&d<c.length;d++){const m=H(l[d],c[d]);if(m!==0)return m}return H(l.length,c.length)})(n.referenceValue,e.referenceValue);case 8:return(function(r,a){const l=H(oe(r.latitude),oe(a.latitude));return l!==0?l:H(oe(r.longitude),oe(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return qh(n.arrayValue,e.arrayValue);case 10:return(function(r,a){var l,c,d,m;const g=r.fields||{},_=a.fields||{},A=(l=g[Bi])===null||l===void 0?void 0:l.arrayValue,P=(c=_[Bi])===null||c===void 0?void 0:c.arrayValue,V=H(((d=A?.values)===null||d===void 0?void 0:d.length)||0,((m=P?.values)===null||m===void 0?void 0:m.length)||0);return V!==0?V:qh(A,P)})(n.mapValue,e.mapValue);case 11:return(function(r,a){if(r===ai.mapValue&&a===ai.mapValue)return 0;if(r===ai.mapValue)return 1;if(a===ai.mapValue)return-1;const l=r.fields||{},c=Object.keys(l),d=a.fields||{},m=Object.keys(d);c.sort(),m.sort();for(let g=0;g<c.length&&g<m.length;++g){const _=Co(c[g],m[g]);if(_!==0)return _;const A=Rn(l[c[g]],d[m[g]]);if(A!==0)return A}return H(c.length,m.length)})(n.mapValue,e.mapValue);default:throw L(23264,{le:t})}}function $h(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return H(n,e);const t=Lt(n),s=Lt(e),i=H(t.seconds,s.seconds);return i!==0?i:H(t.nanos,s.nanos)}function qh(n,e){const t=n.values||[],s=e.values||[];for(let i=0;i<t.length&&i<s.length;++i){const r=Rn(t[i],s[i]);if(r)return r}return H(t.length,s.length)}function Pn(n){return No(n)}function No(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const s=Lt(t);return`time(${s.seconds},${s.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Ft(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return M.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let s="[",i=!0;for(const r of t.values||[])i?i=!1:s+=",",s+=No(r);return s+"]"})(n.arrayValue):"mapValue"in n?(function(t){const s=Object.keys(t.fields||{}).sort();let i="{",r=!0;for(const a of s)r?r=!1:i+=",",i+=`${a}:${No(t.fields[a])}`;return i+"}"})(n.mapValue):L(61005,{value:n})}function Ii(n){switch(Bt(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=rr(n);return e?16+Ii(e):16;case 5:return 2*n.stringValue.length;case 6:return Ft(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(s){return(s.values||[]).reduce(((i,r)=>i+Ii(r)),0)})(n.arrayValue);case 10:case 11:return(function(s){let i=0;return $t(s.fields,((r,a)=>{i+=r.length+Ii(a)})),i})(n.mapValue);default:throw L(13486,{value:n})}}function Vo(n){return!!n&&"integerValue"in n}function _a(n){return!!n&&"arrayValue"in n}function Hh(n){return!!n&&"nullValue"in n}function Wh(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function bi(n){return!!n&&"mapValue"in n}function u_(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[ad])===null||t===void 0?void 0:t.stringValue)===ld}function ps(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return $t(n.mapValue.fields,((t,s)=>e.mapValue.fields[t]=ps(s))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ps(n.arrayValue.values[t]);return e}return Object.assign({},n)}function d_(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===c_}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ve{constructor(e){this.value=e}static empty(){return new Ve({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let s=0;s<e.length-1;++s)if(t=(t.mapValue.fields||{})[e.get(s)],!bi(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ps(t)}setAll(e){let t=pe.emptyPath(),s={},i=[];e.forEach(((a,l)=>{if(!t.isImmediateParentOf(l)){const c=this.getFieldsMap(t);this.applyChanges(c,s,i),s={},i=[],t=l.popLast()}a?s[l.lastSegment()]=ps(a):i.push(l.lastSegment())}));const r=this.getFieldsMap(t);this.applyChanges(r,s,i)}delete(e){const t=this.field(e.popLast());bi(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return st(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let s=0;s<e.length;++s){let i=t.mapValue.fields[e.get(s)];bi(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(s)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,s){$t(t,((i,r)=>e[i]=r));for(const i of s)delete e[i]}clone(){return new Ve(ps(this.value))}}function hd(n){const e=[];return $t(n.fields,((t,s)=>{const i=new pe([t]);if(bi(s)){const r=hd(s.mapValue).fields;if(r.length===0)e.push(i);else for(const a of r)e.push(i.child(a))}else e.push(i)})),new Me(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ke{constructor(e,t,s,i,r,a,l){this.key=e,this.documentType=t,this.version=s,this.readTime=i,this.createTime=r,this.data=a,this.documentState=l}static newInvalidDocument(e){return new ke(e,0,B.min(),B.min(),B.min(),Ve.empty(),0)}static newFoundDocument(e,t,s,i){return new ke(e,1,t,B.min(),s,i,0)}static newNoDocument(e,t){return new ke(e,2,t,B.min(),B.min(),Ve.empty(),0)}static newUnknownDocument(e,t){return new ke(e,3,t,B.min(),B.min(),Ve.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(B.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ve.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ve.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=B.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof ke&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new ke(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ui{constructor(e,t){this.position=e,this.inclusive=t}}function zh(n,e,t){let s=0;for(let i=0;i<n.position.length;i++){const r=e[i],a=n.position[i];if(r.field.isKeyField()?s=M.comparator(M.fromName(a.referenceValue),t.key):s=Rn(a,t.data.field(r.field)),r.dir==="desc"&&(s*=-1),s!==0)break}return s}function Gh(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!st(n.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ji{constructor(e,t="asc"){this.field=e,this.dir=t}}function f_(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cd{}class he extends cd{constructor(e,t,s){super(),this.field=e,this.op=t,this.value=s}static create(e,t,s){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,s):new p_(e,t,s):t==="array-contains"?new w_(e,s):t==="in"?new __(e,s):t==="not-in"?new v_(e,s):t==="array-contains-any"?new I_(e,s):new he(e,t,s)}static createKeyFieldInFilter(e,t,s){return t==="in"?new g_(e,s):new y_(e,s)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Rn(t,this.value)):t!==null&&Bt(this.value)===Bt(t)&&this.matchesComparison(Rn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return L(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class it extends cd{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new it(e,t)}matches(e){return ud(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function ud(n){return n.op==="and"}function dd(n){return m_(n)&&ud(n)}function m_(n){for(const e of n.filters)if(e instanceof it)return!1;return!0}function Do(n){if(n instanceof he)return n.field.canonicalString()+n.op.toString()+Pn(n.value);if(dd(n))return n.filters.map((e=>Do(e))).join(",");{const e=n.filters.map((t=>Do(t))).join(",");return`${n.op}(${e})`}}function fd(n,e){return n instanceof he?(function(s,i){return i instanceof he&&s.op===i.op&&s.field.isEqual(i.field)&&st(s.value,i.value)})(n,e):n instanceof it?(function(s,i){return i instanceof it&&s.op===i.op&&s.filters.length===i.filters.length?s.filters.reduce(((r,a,l)=>r&&fd(a,i.filters[l])),!0):!1})(n,e):void L(19439)}function md(n){return n instanceof he?(function(t){return`${t.field.canonicalString()} ${t.op} ${Pn(t.value)}`})(n):n instanceof it?(function(t){return t.op.toString()+" {"+t.getFilters().map(md).join(" ,")+"}"})(n):"Filter"}class p_ extends he{constructor(e,t,s){super(e,t,s),this.key=M.fromName(s.referenceValue)}matches(e){const t=M.comparator(e.key,this.key);return this.matchesComparison(t)}}class g_ extends he{constructor(e,t){super(e,"in",t),this.keys=pd("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class y_ extends he{constructor(e,t){super(e,"not-in",t),this.keys=pd("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function pd(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((s=>M.fromName(s.referenceValue)))}class w_ extends he{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return _a(t)&&Es(t.arrayValue,this.value)}}class __ extends he{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Es(this.value.arrayValue,t)}}class v_ extends he{constructor(e,t){super(e,"not-in",t)}matches(e){if(Es(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Es(this.value.arrayValue,t)}}class I_ extends he{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!_a(t)||!t.arrayValue.values)&&t.arrayValue.values.some((s=>Es(this.value.arrayValue,s)))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class b_{constructor(e,t=null,s=[],i=[],r=null,a=null,l=null){this.path=e,this.collectionGroup=t,this.orderBy=s,this.filters=i,this.limit=r,this.startAt=a,this.endAt=l,this.Pe=null}}function Kh(n,e=null,t=[],s=[],i=null,r=null,a=null){return new b_(n,e,t,s,i,r,a)}function va(n){const e=U(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((s=>Do(s))).join(","),t+="|ob:",t+=e.orderBy.map((s=>(function(r){return r.field.canonicalString()+r.dir})(s))).join(","),ir(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((s=>Pn(s))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((s=>Pn(s))).join(",")),e.Pe=t}return e.Pe}function Ia(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!f_(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!fd(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Gh(n.startAt,e.startAt)&&Gh(n.endAt,e.endAt)}function xo(n){return M.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class or{constructor(e,t=null,s=[],i=[],r=null,a="F",l=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=s,this.filters=i,this.limit=r,this.limitType=a,this.startAt=l,this.endAt=c,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function T_(n,e,t,s,i,r,a,l){return new or(n,e,t,s,i,r,a,l)}function gd(n){return new or(n)}function Qh(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function E_(n){return n.collectionGroup!==null}function gs(n){const e=U(n);if(e.Te===null){e.Te=[];const t=new Set;for(const r of e.explicitOrderBy)e.Te.push(r),t.add(r.field.canonicalString());const s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let l=new ce(pe.comparator);return a.filters.forEach((c=>{c.getFlattenedFilters().forEach((d=>{d.isInequality()&&(l=l.add(d.field))}))})),l})(e).forEach((r=>{t.has(r.canonicalString())||r.isKeyField()||e.Te.push(new ji(r,s))})),t.has(pe.keyField().canonicalString())||e.Te.push(new ji(pe.keyField(),s))}return e.Te}function Ye(n){const e=U(n);return e.Ie||(e.Ie=A_(e,gs(n))),e.Ie}function A_(n,e){if(n.limitType==="F")return Kh(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{const r=i.dir==="desc"?"asc":"desc";return new ji(i.field,r)}));const t=n.endAt?new Ui(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new Ui(n.startAt.position,n.startAt.inclusive):null;return Kh(n.path,n.collectionGroup,e,n.filters,n.limit,t,s)}}function Oo(n,e,t){return new or(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function ar(n,e){return Ia(Ye(n),Ye(e))&&n.limitType===e.limitType}function yd(n){return`${va(Ye(n))}|lt:${n.limitType}`}function fn(n){return`Query(target=${(function(t){let s=t.path.canonicalString();return t.collectionGroup!==null&&(s+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(s+=`, filters: [${t.filters.map((i=>md(i))).join(", ")}]`),ir(t.limit)||(s+=", limit: "+t.limit),t.orderBy.length>0&&(s+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(s+=", startAt: ",s+=t.startAt.inclusive?"b:":"a:",s+=t.startAt.position.map((i=>Pn(i))).join(",")),t.endAt&&(s+=", endAt: ",s+=t.endAt.inclusive?"a:":"b:",s+=t.endAt.position.map((i=>Pn(i))).join(",")),`Target(${s})`})(Ye(n))}; limitType=${n.limitType})`}function lr(n,e){return e.isFoundDocument()&&(function(s,i){const r=i.key.path;return s.collectionGroup!==null?i.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(r):M.isDocumentKey(s.path)?s.path.isEqual(r):s.path.isImmediateParentOf(r)})(n,e)&&(function(s,i){for(const r of gs(s))if(!r.field.isKeyField()&&i.data.field(r.field)===null)return!1;return!0})(n,e)&&(function(s,i){for(const r of s.filters)if(!r.matches(i))return!1;return!0})(n,e)&&(function(s,i){return!(s.startAt&&!(function(a,l,c){const d=zh(a,l,c);return a.inclusive?d<=0:d<0})(s.startAt,gs(s),i)||s.endAt&&!(function(a,l,c){const d=zh(a,l,c);return a.inclusive?d>=0:d>0})(s.endAt,gs(s),i))})(n,e)}function k_(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function wd(n){return(e,t)=>{let s=!1;for(const i of gs(n)){const r=S_(i,e,t);if(r!==0)return r;s=s||i.field.isKeyField()}return 0}}function S_(n,e,t){const s=n.field.isKeyField()?M.comparator(e.key,t.key):(function(r,a,l){const c=a.data.field(r),d=l.data.field(r);return c!==null&&d!==null?Rn(c,d):L(42886)})(n.field,e,t);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return L(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sn{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s!==void 0){for(const[i,r]of s)if(this.equalsFn(i,e))return r}}has(e){return this.get(e)!==void 0}set(e,t){const s=this.mapKeyFn(e),i=this.inner[s];if(i===void 0)return this.inner[s]=[[e,t]],void this.innerSize++;for(let r=0;r<i.length;r++)if(this.equalsFn(i[r][0],e))return void(i[r]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s===void 0)return!1;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return s.length===1?delete this.inner[t]:s.splice(i,1),this.innerSize--,!0;return!1}forEach(e){$t(this.inner,((t,s)=>{for(const[i,r]of s)e(i,r)}))}isEmpty(){return td(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const R_=new ne(M.comparator);function gt(){return R_}const _d=new ne(M.comparator);function us(...n){let e=_d;for(const t of n)e=e.insert(t.key,t);return e}function vd(n){let e=_d;return n.forEach(((t,s)=>e=e.insert(t,s.overlayedDocument))),e}function Jt(){return ys()}function Id(){return ys()}function ys(){return new sn((n=>n.toString()),((n,e)=>n.isEqual(e)))}const P_=new ne(M.comparator),C_=new ce(M.comparator);function G(...n){let e=C_;for(const t of n)e=e.add(t);return e}const N_=new ce(H);function V_(){return N_}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ba(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Li(e)?"-0":e}}function bd(n){return{integerValue:""+n}}function D_(n,e){return r_(e)?bd(e):ba(n,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hr{constructor(){this._=void 0}}function x_(n,e,t){return n instanceof $i?(function(i,r){const a={fields:{[id]:{stringValue:sd},[od]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return r&&wa(r)&&(r=rr(r)),r&&(a.fields[rd]=r),{mapValue:a}})(t,e):n instanceof As?Ed(n,e):n instanceof ks?Ad(n,e):(function(i,r){const a=Td(i,r),l=Jh(a)+Jh(i.Ee);return Vo(a)&&Vo(i.Ee)?bd(l):ba(i.serializer,l)})(n,e)}function O_(n,e,t){return n instanceof As?Ed(n,e):n instanceof ks?Ad(n,e):t}function Td(n,e){return n instanceof qi?(function(s){return Vo(s)||(function(r){return!!r&&"doubleValue"in r})(s)})(e)?e:{integerValue:0}:null}class $i extends hr{}class As extends hr{constructor(e){super(),this.elements=e}}function Ed(n,e){const t=kd(e);for(const s of n.elements)t.some((i=>st(i,s)))||t.push(s);return{arrayValue:{values:t}}}class ks extends hr{constructor(e){super(),this.elements=e}}function Ad(n,e){let t=kd(e);for(const s of n.elements)t=t.filter((i=>!st(i,s)));return{arrayValue:{values:t}}}class qi extends hr{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function Jh(n){return oe(n.integerValue||n.doubleValue)}function kd(n){return _a(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function M_(n,e){return n.field.isEqual(e.field)&&(function(s,i){return s instanceof As&&i instanceof As||s instanceof ks&&i instanceof ks?Sn(s.elements,i.elements,st):s instanceof qi&&i instanceof qi?st(s.Ee,i.Ee):s instanceof $i&&i instanceof $i})(n.transform,e.transform)}class L_{constructor(e,t){this.version=e,this.transformResults=t}}class We{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new We}static exists(e){return new We(void 0,e)}static updateTime(e){return new We(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Ti(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class cr{}function Sd(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Ta(n.key,We.none()):new xs(n.key,n.data,We.none());{const t=n.data,s=Ve.empty();let i=new ce(pe.comparator);for(let r of e.fields)if(!i.has(r)){let a=t.field(r);a===null&&r.length>1&&(r=r.popLast(),a=t.field(r)),a===null?s.delete(r):s.set(r,a),i=i.add(r)}return new qt(n.key,s,new Me(i.toArray()),We.none())}}function F_(n,e,t){n instanceof xs?(function(i,r,a){const l=i.value.clone(),c=Xh(i.fieldTransforms,r,a.transformResults);l.setAll(c),r.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):n instanceof qt?(function(i,r,a){if(!Ti(i.precondition,r))return void r.convertToUnknownDocument(a.version);const l=Xh(i.fieldTransforms,r,a.transformResults),c=r.data;c.setAll(Rd(i)),c.setAll(l),r.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):(function(i,r,a){r.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function ws(n,e,t,s){return n instanceof xs?(function(r,a,l,c){if(!Ti(r.precondition,a))return l;const d=r.value.clone(),m=Zh(r.fieldTransforms,c,a);return d.setAll(m),a.convertToFoundDocument(a.version,d).setHasLocalMutations(),null})(n,e,t,s):n instanceof qt?(function(r,a,l,c){if(!Ti(r.precondition,a))return l;const d=Zh(r.fieldTransforms,c,a),m=a.data;return m.setAll(Rd(r)),m.setAll(d),a.convertToFoundDocument(a.version,m).setHasLocalMutations(),l===null?null:l.unionWith(r.fieldMask.fields).unionWith(r.fieldTransforms.map((g=>g.field)))})(n,e,t,s):(function(r,a,l){return Ti(r.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):l})(n,e,t)}function B_(n,e){let t=null;for(const s of n.fieldTransforms){const i=e.data.field(s.field),r=Td(s.transform,i||null);r!=null&&(t===null&&(t=Ve.empty()),t.set(s.field,r))}return t||null}function Yh(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(s,i){return s===void 0&&i===void 0||!(!s||!i)&&Sn(s,i,((r,a)=>M_(r,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class xs extends cr{constructor(e,t,s,i=[]){super(),this.key=e,this.value=t,this.precondition=s,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class qt extends cr{constructor(e,t,s,i,r=[]){super(),this.key=e,this.data=t,this.fieldMask=s,this.precondition=i,this.fieldTransforms=r,this.type=1}getFieldMask(){return this.fieldMask}}function Rd(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const s=n.data.field(t);e.set(t,s)}})),e}function Xh(n,e,t){const s=new Map;J(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){const r=n[i],a=r.transform,l=e.data.field(r.field);s.set(r.field,O_(a,l,t[i]))}return s}function Zh(n,e,t){const s=new Map;for(const i of n){const r=i.transform,a=t.data.field(i.field);s.set(i.field,x_(r,a,e))}return s}class Ta extends cr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class U_ extends cr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j_{constructor(e,t,s,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=s,this.mutations=i}applyToRemoteDocument(e,t){const s=t.mutationResults;for(let i=0;i<this.mutations.length;i++){const r=this.mutations[i];r.key.isEqual(e.key)&&F_(r,e,s[i])}}applyToLocalView(e,t){for(const s of this.baseMutations)s.key.isEqual(e.key)&&(t=ws(s,e,t,this.localWriteTime));for(const s of this.mutations)s.key.isEqual(e.key)&&(t=ws(s,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const s=Id();return this.mutations.forEach((i=>{const r=e.get(i.key),a=r.overlayedDocument;let l=this.applyToLocalView(a,r.mutatedFields);l=t.has(i.key)?null:l;const c=Sd(a,l);c!==null&&s.set(i.key,c),a.isValidDocument()||a.convertToNoDocument(B.min())})),s}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),G())}isEqual(e){return this.batchId===e.batchId&&Sn(this.mutations,e.mutations,((t,s)=>Yh(t,s)))&&Sn(this.baseMutations,e.baseMutations,((t,s)=>Yh(t,s)))}}class Ea{constructor(e,t,s,i){this.batch=e,this.commitVersion=t,this.mutationResults=s,this.docVersions=i}static from(e,t,s){J(e.mutations.length===s.length,58842,{Ve:e.mutations.length,me:s.length});let i=(function(){return P_})();const r=e.mutations;for(let a=0;a<r.length;a++)i=i.insert(r[a].key,s[a].version);return new Ea(e,t,s,i)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $_{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q_{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ae,K;function H_(n){switch(n){case R.OK:return L(64938);case R.CANCELLED:case R.UNKNOWN:case R.DEADLINE_EXCEEDED:case R.RESOURCE_EXHAUSTED:case R.INTERNAL:case R.UNAVAILABLE:case R.UNAUTHENTICATED:return!1;case R.INVALID_ARGUMENT:case R.NOT_FOUND:case R.ALREADY_EXISTS:case R.PERMISSION_DENIED:case R.FAILED_PRECONDITION:case R.ABORTED:case R.OUT_OF_RANGE:case R.UNIMPLEMENTED:case R.DATA_LOSS:return!0;default:return L(15467,{code:n})}}function Pd(n){if(n===void 0)return pt("GRPC error has no .code"),R.UNKNOWN;switch(n){case ae.OK:return R.OK;case ae.CANCELLED:return R.CANCELLED;case ae.UNKNOWN:return R.UNKNOWN;case ae.DEADLINE_EXCEEDED:return R.DEADLINE_EXCEEDED;case ae.RESOURCE_EXHAUSTED:return R.RESOURCE_EXHAUSTED;case ae.INTERNAL:return R.INTERNAL;case ae.UNAVAILABLE:return R.UNAVAILABLE;case ae.UNAUTHENTICATED:return R.UNAUTHENTICATED;case ae.INVALID_ARGUMENT:return R.INVALID_ARGUMENT;case ae.NOT_FOUND:return R.NOT_FOUND;case ae.ALREADY_EXISTS:return R.ALREADY_EXISTS;case ae.PERMISSION_DENIED:return R.PERMISSION_DENIED;case ae.FAILED_PRECONDITION:return R.FAILED_PRECONDITION;case ae.ABORTED:return R.ABORTED;case ae.OUT_OF_RANGE:return R.OUT_OF_RANGE;case ae.UNIMPLEMENTED:return R.UNIMPLEMENTED;case ae.DATA_LOSS:return R.DATA_LOSS;default:return L(39323,{code:n})}}(K=ae||(ae={}))[K.OK=0]="OK",K[K.CANCELLED=1]="CANCELLED",K[K.UNKNOWN=2]="UNKNOWN",K[K.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",K[K.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",K[K.NOT_FOUND=5]="NOT_FOUND",K[K.ALREADY_EXISTS=6]="ALREADY_EXISTS",K[K.PERMISSION_DENIED=7]="PERMISSION_DENIED",K[K.UNAUTHENTICATED=16]="UNAUTHENTICATED",K[K.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",K[K.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",K[K.ABORTED=10]="ABORTED",K[K.OUT_OF_RANGE=11]="OUT_OF_RANGE",K[K.UNIMPLEMENTED=12]="UNIMPLEMENTED",K[K.INTERNAL=13]="INTERNAL",K[K.UNAVAILABLE=14]="UNAVAILABLE",K[K.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const W_=new Vt([4294967295,4294967295],0);function ec(n){const e=Yu().encode(n),t=new qu;return t.update(e),new Uint8Array(t.digest())}function tc(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),s=e.getUint32(4,!0),i=e.getUint32(8,!0),r=e.getUint32(12,!0);return[new Vt([t,s],0),new Vt([i,r],0)]}class Aa{constructor(e,t,s){if(this.bitmap=e,this.padding=t,this.hashCount=s,t<0||t>=8)throw new ds(`Invalid padding: ${t}`);if(s<0)throw new ds(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new ds(`Invalid hash count: ${s}`);if(e.length===0&&t!==0)throw new ds(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=Vt.fromNumber(this.fe)}pe(e,t,s){let i=e.add(t.multiply(Vt.fromNumber(s)));return i.compare(W_)===1&&(i=new Vt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=ec(e),[s,i]=tc(t);for(let r=0;r<this.hashCount;r++){const a=this.pe(s,i,r);if(!this.ye(a))return!1}return!0}static create(e,t,s){const i=e%8==0?0:8-e%8,r=new Uint8Array(Math.ceil(e/8)),a=new Aa(r,i,t);return s.forEach((l=>a.insert(l))),a}insert(e){if(this.fe===0)return;const t=ec(e),[s,i]=tc(t);for(let r=0;r<this.hashCount;r++){const a=this.pe(s,i,r);this.we(a)}}we(e){const t=Math.floor(e/8),s=e%8;this.bitmap[t]|=1<<s}}class ds extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ur{constructor(e,t,s,i,r){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=s,this.documentUpdates=i,this.resolvedLimboDocuments=r}static createSynthesizedRemoteEventForCurrentChange(e,t,s){const i=new Map;return i.set(e,Os.createSynthesizedTargetChangeForCurrentChange(e,t,s)),new ur(B.min(),i,new ne(H),gt(),G())}}class Os{constructor(e,t,s,i,r){this.resumeToken=e,this.current=t,this.addedDocuments=s,this.modifiedDocuments=i,this.removedDocuments=r}static createSynthesizedTargetChangeForCurrentChange(e,t,s){return new Os(s,t,G(),G(),G())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ei{constructor(e,t,s,i){this.Se=e,this.removedTargetIds=t,this.key=s,this.be=i}}class Cd{constructor(e,t){this.targetId=e,this.De=t}}class Nd{constructor(e,t,s=we.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=s,this.cause=i}}class nc{constructor(){this.ve=0,this.Ce=sc(),this.Fe=we.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=G(),t=G(),s=G();return this.Ce.forEach(((i,r)=>{switch(r){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:s=s.add(i);break;default:L(38017,{changeType:r})}})),new Os(this.Fe,this.Me,e,t,s)}ke(){this.xe=!1,this.Ce=sc()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,J(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class z_{constructor(e){this.We=e,this.Ge=new Map,this.ze=gt(),this.je=li(),this.Je=li(),this.He=new ne(H)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const s=this.tt(t);switch(e.state){case 0:this.nt(t)&&s.Be(e.resumeToken);break;case 1:s.Ue(),s.Oe||s.ke(),s.Be(e.resumeToken);break;case 2:s.Ue(),s.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(s.Ke(),s.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),s.Be(e.resumeToken));break;default:L(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((s,i)=>{this.nt(i)&&t(i)}))}it(e){const t=e.targetId,s=e.De.count,i=this.st(t);if(i){const r=i.target;if(xo(r))if(s===0){const a=new M(r.path);this.Xe(t,a,ke.newNoDocument(a,B.min()))}else J(s===1,20013,{expectedCount:s});else{const a=this.ot(t);if(a!==s){const l=this._t(e),c=l?this.ut(l,e,a):1;if(c!==0){this.rt(t);const d=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,d)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:s="",padding:i=0},hashCount:r=0}=t;let a,l;try{a=Ft(s).toUint8Array()}catch(c){if(c instanceof nd)return Ot("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{l=new Aa(a,i,r)}catch(c){return Ot(c instanceof ds?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return l.fe===0?null:l}ut(e,t,s){return t.De.count===s-this.ht(e,t.targetId)?0:2}ht(e,t){const s=this.We.getRemoteKeysForTarget(t);let i=0;return s.forEach((r=>{const a=this.We.lt(),l=`projects/${a.projectId}/databases/${a.database}/documents/${r.path.canonicalString()}`;e.mightContain(l)||(this.Xe(t,r,null),i++)})),i}Pt(e){const t=new Map;this.Ge.forEach(((r,a)=>{const l=this.st(a);if(l){if(r.current&&xo(l.target)){const c=new M(l.target.path);this.Tt(c).has(a)||this.It(a,c)||this.Xe(a,c,ke.newNoDocument(c,e))}r.Ne&&(t.set(a,r.Le()),r.ke())}}));let s=G();this.Je.forEach(((r,a)=>{let l=!0;a.forEachWhile((c=>{const d=this.st(c);return!d||d.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(s=s.add(r))})),this.ze.forEach(((r,a)=>a.setReadTime(e)));const i=new ur(e,t,this.He,this.ze,s);return this.ze=gt(),this.je=li(),this.Je=li(),this.He=new ne(H),i}Ze(e,t){if(!this.nt(e))return;const s=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,s),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,s){if(!this.nt(e))return;const i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),s&&(this.ze=this.ze.insert(t,s))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new nc,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new ce(H),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new ce(H),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||x("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new nc),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function li(){return new ne(M.comparator)}function sc(){return new ne(M.comparator)}const G_={asc:"ASCENDING",desc:"DESCENDING"},K_={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Q_={and:"AND",or:"OR"};class J_{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function Mo(n,e){return n.useProto3Json||ir(e)?e:{value:e}}function Hi(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Vd(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Y_(n,e){return Hi(n,e.toTimestamp())}function Xe(n){return J(!!n,49232),B.fromTimestamp((function(t){const s=Lt(t);return new ee(s.seconds,s.nanos)})(n))}function ka(n,e){return Lo(n,e).canonicalString()}function Lo(n,e){const t=(function(i){return new Z(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Dd(n){const e=Z.fromString(n);return J(Fd(e),10190,{key:e.toString()}),e}function Fo(n,e){return ka(n.databaseId,e.path)}function so(n,e){const t=Dd(e);if(t.get(1)!==n.databaseId.projectId)throw new O(R.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new O(R.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new M(Od(t))}function xd(n,e){return ka(n.databaseId,e)}function X_(n){const e=Dd(n);return e.length===4?Z.emptyPath():Od(e)}function Bo(n){return new Z(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Od(n){return J(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function ic(n,e,t){return{name:Fo(n,e),fields:t.value.mapValue.fields}}function Z_(n,e){let t;if("targetChange"in e){e.targetChange;const s=(function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:L(39313,{state:d})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],r=(function(d,m){return d.useProto3Json?(J(m===void 0||typeof m=="string",58123),we.fromBase64String(m||"")):(J(m===void 0||m instanceof Buffer||m instanceof Uint8Array,16193),we.fromUint8Array(m||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,l=a&&(function(d){const m=d.code===void 0?R.UNKNOWN:Pd(d.code);return new O(m,d.message||"")})(a);t=new Nd(s,i,r,l||null)}else if("documentChange"in e){e.documentChange;const s=e.documentChange;s.document,s.document.name,s.document.updateTime;const i=so(n,s.document.name),r=Xe(s.document.updateTime),a=s.document.createTime?Xe(s.document.createTime):B.min(),l=new Ve({mapValue:{fields:s.document.fields}}),c=ke.newFoundDocument(i,r,a,l),d=s.targetIds||[],m=s.removedTargetIds||[];t=new Ei(d,m,c.key,c)}else if("documentDelete"in e){e.documentDelete;const s=e.documentDelete;s.document;const i=so(n,s.document),r=s.readTime?Xe(s.readTime):B.min(),a=ke.newNoDocument(i,r),l=s.removedTargetIds||[];t=new Ei([],l,a.key,a)}else if("documentRemove"in e){e.documentRemove;const s=e.documentRemove;s.document;const i=so(n,s.document),r=s.removedTargetIds||[];t=new Ei([],r,i,null)}else{if(!("filter"in e))return L(11601,{At:e});{e.filter;const s=e.filter;s.targetId;const{count:i=0,unchangedNames:r}=s,a=new q_(i,r),l=s.targetId;t=new Cd(l,a)}}return t}function ev(n,e){let t;if(e instanceof xs)t={update:ic(n,e.key,e.value)};else if(e instanceof Ta)t={delete:Fo(n,e.key)};else if(e instanceof qt)t={update:ic(n,e.key,e.data),updateMask:hv(e.fieldMask)};else{if(!(e instanceof U_))return L(16599,{Rt:e.type});t={verify:Fo(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((s=>(function(r,a){const l=a.transform;if(l instanceof $i)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof As)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof ks)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof qi)return{fieldPath:a.field.canonicalString(),increment:l.Ee};throw L(20930,{transform:a.transform})})(0,s)))),e.precondition.isNone||(t.currentDocument=(function(i,r){return r.updateTime!==void 0?{updateTime:Y_(i,r.updateTime)}:r.exists!==void 0?{exists:r.exists}:L(27497)})(n,e.precondition)),t}function tv(n,e){return n&&n.length>0?(J(e!==void 0,14353),n.map((t=>(function(i,r){let a=i.updateTime?Xe(i.updateTime):Xe(r);return a.isEqual(B.min())&&(a=Xe(r)),new L_(a,i.transformResults||[])})(t,e)))):[]}function nv(n,e){return{documents:[xd(n,e.path)]}}function sv(n,e){const t={structuredQuery:{}},s=e.path;let i;e.collectionGroup!==null?(i=s,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=s.popLast(),t.structuredQuery.from=[{collectionId:s.lastSegment()}]),t.parent=xd(n,i);const r=(function(d){if(d.length!==0)return Ld(it.create(d,"and"))})(e.filters);r&&(t.structuredQuery.where=r);const a=(function(d){if(d.length!==0)return d.map((m=>(function(_){return{field:mn(_.field),direction:ov(_.dir)}})(m)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);const l=Mo(n,e.limit);return l!==null&&(t.structuredQuery.limit=l),e.startAt&&(t.structuredQuery.startAt=(function(d){return{before:d.inclusive,values:d.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(d){return{before:!d.inclusive,values:d.position}})(e.endAt)),{Vt:t,parent:i}}function iv(n){let e=X_(n.parent);const t=n.structuredQuery,s=t.from?t.from.length:0;let i=null;if(s>0){J(s===1,65062);const m=t.from[0];m.allDescendants?i=m.collectionId:e=e.child(m.collectionId)}let r=[];t.where&&(r=(function(g){const _=Md(g);return _ instanceof it&&dd(_)?_.getFilters():[_]})(t.where));let a=[];t.orderBy&&(a=(function(g){return g.map((_=>(function(P){return new ji(pn(P.field),(function(C){switch(C){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(P.direction))})(_)))})(t.orderBy));let l=null;t.limit&&(l=(function(g){let _;return _=typeof g=="object"?g.value:g,ir(_)?null:_})(t.limit));let c=null;t.startAt&&(c=(function(g){const _=!!g.before,A=g.values||[];return new Ui(A,_)})(t.startAt));let d=null;return t.endAt&&(d=(function(g){const _=!g.before,A=g.values||[];return new Ui(A,_)})(t.endAt)),T_(e,i,a,r,l,"F",c,d)}function rv(n,e){const t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return L(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Md(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const s=pn(t.unaryFilter.field);return he.create(s,"==",{doubleValue:NaN});case"IS_NULL":const i=pn(t.unaryFilter.field);return he.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const r=pn(t.unaryFilter.field);return he.create(r,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=pn(t.unaryFilter.field);return he.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return L(61313);default:return L(60726)}})(n):n.fieldFilter!==void 0?(function(t){return he.create(pn(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return L(58110);default:return L(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return it.create(t.compositeFilter.filters.map((s=>Md(s))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return L(1026)}})(t.compositeFilter.op))})(n):L(30097,{filter:n})}function ov(n){return G_[n]}function av(n){return K_[n]}function lv(n){return Q_[n]}function mn(n){return{fieldPath:n.canonicalString()}}function pn(n){return pe.fromServerFormat(n.fieldPath)}function Ld(n){return n instanceof he?(function(t){if(t.op==="=="){if(Wh(t.value))return{unaryFilter:{field:mn(t.field),op:"IS_NAN"}};if(Hh(t.value))return{unaryFilter:{field:mn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Wh(t.value))return{unaryFilter:{field:mn(t.field),op:"IS_NOT_NAN"}};if(Hh(t.value))return{unaryFilter:{field:mn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:mn(t.field),op:av(t.op),value:t.value}}})(n):n instanceof it?(function(t){const s=t.getFilters().map((i=>Ld(i)));return s.length===1?s[0]:{compositeFilter:{op:lv(t.op),filters:s}}})(n):L(54877,{filter:n})}function hv(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Fd(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class St{constructor(e,t,s,i,r=B.min(),a=B.min(),l=we.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=s,this.sequenceNumber=i,this.snapshotVersion=r,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=l,this.expectedCount=c}withSequenceNumber(e){return new St(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new St(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new St(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new St(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cv{constructor(e){this.gt=e}}function uv(n){const e=iv({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Oo(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dv{constructor(){this.Dn=new fv}addToCollectionParentIndex(e,t){return this.Dn.add(t),S.resolve()}getCollectionParents(e,t){return S.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return S.resolve()}deleteFieldIndex(e,t){return S.resolve()}deleteAllFieldIndexes(e){return S.resolve()}createTargetIndexes(e,t){return S.resolve()}getDocumentsMatchingTarget(e,t){return S.resolve(null)}getIndexType(e,t){return S.resolve(0)}getFieldIndexes(e,t){return S.resolve([])}getNextCollectionGroupToUpdate(e){return S.resolve(null)}getMinOffset(e,t){return S.resolve(Mt.min())}getMinOffsetFromCollectionGroup(e,t){return S.resolve(Mt.min())}updateCollectionGroup(e,t,s){return S.resolve()}updateIndexEntries(e,t){return S.resolve()}}class fv{constructor(){this.index={}}add(e){const t=e.lastSegment(),s=e.popLast(),i=this.index[t]||new ce(Z.comparator),r=!i.has(s);return this.index[t]=i.add(s),r}has(e){const t=e.lastSegment(),s=e.popLast(),i=this.index[t];return i&&i.has(s)}getEntries(e){return(this.index[e]||new ce(Z.comparator)).toArray()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rc={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Bd=41943040;class Ne{static withCacheSize(e){return new Ne(e,Ne.DEFAULT_COLLECTION_PERCENTILE,Ne.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ne.DEFAULT_COLLECTION_PERCENTILE=10,Ne.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Ne.DEFAULT=new Ne(Bd,Ne.DEFAULT_COLLECTION_PERCENTILE,Ne.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Ne.DISABLED=new Ne(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cn{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new Cn(0)}static ur(){return new Cn(-1)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oc="LruGarbageCollector",mv=1048576;function ac([n,e],[t,s]){const i=H(n,t);return i===0?H(e,s):i}class pv{constructor(e){this.Tr=e,this.buffer=new ce(ac),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const s=this.buffer.last();ac(t,s)<0&&(this.buffer=this.buffer.delete(s).add(t))}}get maxValue(){return this.buffer.last()[0]}}class gv{constructor(e,t,s){this.garbageCollector=e,this.asyncQueue=t,this.localStore=s,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){x(oc,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Bn(t)?x(oc,"Ignoring IndexedDB error during garbage collection: ",t):await Fn(t)}await this.Rr(3e5)}))}}class yv{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((s=>Math.floor(t/100*s)))}nthSequenceNumber(e,t){if(t===0)return S.resolve(sr.ue);const s=new pv(t);return this.Vr.forEachTarget(e,(i=>s.Er(i.sequenceNumber))).next((()=>this.Vr.gr(e,(i=>s.Er(i))))).next((()=>s.maxValue))}removeTargets(e,t,s){return this.Vr.removeTargets(e,t,s)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(x("LruGarbageCollector","Garbage collection skipped; disabled"),S.resolve(rc)):this.getCacheSize(e).next((s=>s<this.params.cacheSizeCollectionThreshold?(x("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),rc):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let s,i,r,a,l,c,d;const m=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((g=>(g>this.params.maximumSequenceNumbersToCollect?(x("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),i=this.params.maximumSequenceNumbersToCollect):i=g,a=Date.now(),this.nthSequenceNumber(e,i)))).next((g=>(s=g,l=Date.now(),this.removeTargets(e,s,t)))).next((g=>(r=g,c=Date.now(),this.removeOrphanedDocuments(e,s)))).next((g=>(d=Date.now(),dn()<=z.DEBUG&&x("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-m}ms
	Determined least recently used ${i} in `+(l-a)+`ms
	Removed ${r} targets in `+(c-l)+`ms
	Removed ${g} documents in `+(d-c)+`ms
Total Duration: ${d-m}ms`),S.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:r,documentsRemoved:g}))))}}function wv(n,e){return new yv(n,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _v{constructor(){this.changes=new sn((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,ke.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const s=this.changes.get(t);return s!==void 0?S.resolve(s):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vv{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Iv{constructor(e,t,s,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=s,this.indexManager=i}getDocument(e,t){let s=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(s=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(s!==null&&ws(s.mutation,i,Me.empty(),ee.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.getLocalViewOfDocuments(e,s,G()).next((()=>s))))}getLocalViewOfDocuments(e,t,s=G()){const i=Jt();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,s).next((r=>{let a=us();return r.forEach(((l,c)=>{a=a.insert(l,c.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){const s=Jt();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,G())))}populateOverlays(e,t,s){const i=[];return s.forEach((r=>{t.has(r)||i.push(r)})),this.documentOverlayCache.getOverlays(e,i).next((r=>{r.forEach(((a,l)=>{t.set(a,l)}))}))}computeViews(e,t,s,i){let r=gt();const a=ys(),l=(function(){return ys()})();return t.forEach(((c,d)=>{const m=s.get(d.key);i.has(d.key)&&(m===void 0||m.mutation instanceof qt)?r=r.insert(d.key,d):m!==void 0?(a.set(d.key,m.mutation.getFieldMask()),ws(m.mutation,d,m.mutation.getFieldMask(),ee.now())):a.set(d.key,Me.empty())})),this.recalculateAndSaveOverlays(e,r).next((c=>(c.forEach(((d,m)=>a.set(d,m))),t.forEach(((d,m)=>{var g;return l.set(d,new vv(m,(g=a.get(d))!==null&&g!==void 0?g:null))})),l)))}recalculateAndSaveOverlays(e,t){const s=ys();let i=new ne(((a,l)=>a-l)),r=G();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(const l of a)l.keys().forEach((c=>{const d=t.get(c);if(d===null)return;let m=s.get(c)||Me.empty();m=l.applyToLocalView(d,m),s.set(c,m);const g=(i.get(l.batchId)||G()).add(c);i=i.insert(l.batchId,g)}))})).next((()=>{const a=[],l=i.getReverseIterator();for(;l.hasNext();){const c=l.getNext(),d=c.key,m=c.value,g=Id();m.forEach((_=>{if(!r.has(_)){const A=Sd(t.get(_),s.get(_));A!==null&&g.set(_,A),r=r.add(_)}})),a.push(this.documentOverlayCache.saveOverlays(e,d,g))}return S.waitFor(a)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,t,s,i){return(function(a){return M.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):E_(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,s,i):this.getDocumentsMatchingCollectionQuery(e,t,s,i)}getNextDocuments(e,t,s,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,s,i).next((r=>{const a=i-r.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,s.largestBatchId,i-r.size):S.resolve(Jt());let l=Is,c=r;return a.next((d=>S.forEach(d,((m,g)=>(l<g.largestBatchId&&(l=g.largestBatchId),r.get(m)?S.resolve():this.remoteDocumentCache.getEntry(e,m).next((_=>{c=c.insert(m,_)}))))).next((()=>this.populateOverlays(e,d,r))).next((()=>this.computeViews(e,c,d,G()))).next((m=>({batchId:l,changes:vd(m)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new M(t)).next((s=>{let i=us();return s.isFoundDocument()&&(i=i.insert(s.key,s)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,s,i){const r=t.collectionGroup;let a=us();return this.indexManager.getCollectionParents(e,r).next((l=>S.forEach(l,(c=>{const d=(function(g,_){return new or(_,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)})(t,c.child(r));return this.getDocumentsMatchingCollectionQuery(e,d,s,i).next((m=>{m.forEach(((g,_)=>{a=a.insert(g,_)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,s,i){let r;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,s.largestBatchId).next((a=>(r=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,r,i)))).next((a=>{r.forEach(((c,d)=>{const m=d.getKey();a.get(m)===null&&(a=a.insert(m,ke.newInvalidDocument(m)))}));let l=us();return a.forEach(((c,d)=>{const m=r.get(c);m!==void 0&&ws(m.mutation,d,Me.empty(),ee.now()),lr(t,d)&&(l=l.insert(c,d))})),l}))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bv{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return S.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:Xe(i.createTime)}})(t)),S.resolve()}getNamedQuery(e,t){return S.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(i){return{name:i.name,query:uv(i.bundledQuery),readTime:Xe(i.readTime)}})(t)),S.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tv{constructor(){this.overlays=new ne(M.comparator),this.kr=new Map}getOverlay(e,t){return S.resolve(this.overlays.get(t))}getOverlays(e,t){const s=Jt();return S.forEach(t,(i=>this.getOverlay(e,i).next((r=>{r!==null&&s.set(i,r)})))).next((()=>s))}saveOverlays(e,t,s){return s.forEach(((i,r)=>{this.wt(e,t,r)})),S.resolve()}removeOverlaysForBatchId(e,t,s){const i=this.kr.get(s);return i!==void 0&&(i.forEach((r=>this.overlays=this.overlays.remove(r))),this.kr.delete(s)),S.resolve()}getOverlaysForCollection(e,t,s){const i=Jt(),r=t.length+1,a=new M(t.child("")),l=this.overlays.getIteratorFrom(a);for(;l.hasNext();){const c=l.getNext().value,d=c.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===r&&c.largestBatchId>s&&i.set(c.getKey(),c)}return S.resolve(i)}getOverlaysForCollectionGroup(e,t,s,i){let r=new ne(((d,m)=>d-m));const a=this.overlays.getIterator();for(;a.hasNext();){const d=a.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>s){let m=r.get(d.largestBatchId);m===null&&(m=Jt(),r=r.insert(d.largestBatchId,m)),m.set(d.getKey(),d)}}const l=Jt(),c=r.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach(((d,m)=>l.set(d,m))),!(l.size()>=i)););return S.resolve(l)}wt(e,t,s){const i=this.overlays.get(s.key);if(i!==null){const a=this.kr.get(i.largestBatchId).delete(s.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(s.key,new $_(t,s));let r=this.kr.get(t);r===void 0&&(r=G(),this.kr.set(t,r)),this.kr.set(t,r.add(s.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ev{constructor(){this.sessionToken=we.EMPTY_BYTE_STRING}getSessionToken(e){return S.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,S.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sa{constructor(){this.qr=new ce(ue.Qr),this.$r=new ce(ue.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const s=new ue(e,t);this.qr=this.qr.add(s),this.$r=this.$r.add(s)}Kr(e,t){e.forEach((s=>this.addReference(s,t)))}removeReference(e,t){this.Wr(new ue(e,t))}Gr(e,t){e.forEach((s=>this.removeReference(s,t)))}zr(e){const t=new M(new Z([])),s=new ue(t,e),i=new ue(t,e+1),r=[];return this.$r.forEachInRange([s,i],(a=>{this.Wr(a),r.push(a.key)})),r}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new M(new Z([])),s=new ue(t,e),i=new ue(t,e+1);let r=G();return this.$r.forEachInRange([s,i],(a=>{r=r.add(a.key)})),r}containsKey(e){const t=new ue(e,0),s=this.qr.firstAfterOrEqual(t);return s!==null&&e.isEqual(s.key)}}class ue{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return M.comparator(e.key,t.key)||H(e.Hr,t.Hr)}static Ur(e,t){return H(e.Hr,t.Hr)||M.comparator(e.key,t.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Av{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new ce(ue.Qr)}checkEmpty(e){return S.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,s,i){const r=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new j_(r,t,s,i);this.mutationQueue.push(a);for(const l of i)this.Yr=this.Yr.add(new ue(l.key,r)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return S.resolve(a)}lookupMutationBatch(e,t){return S.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const s=t+1,i=this.Xr(s),r=i<0?0:i;return S.resolve(this.mutationQueue.length>r?this.mutationQueue[r]:null)}getHighestUnacknowledgedBatchId(){return S.resolve(this.mutationQueue.length===0?ya:this.er-1)}getAllMutationBatches(e){return S.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const s=new ue(t,0),i=new ue(t,Number.POSITIVE_INFINITY),r=[];return this.Yr.forEachInRange([s,i],(a=>{const l=this.Zr(a.Hr);r.push(l)})),S.resolve(r)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new ce(H);return t.forEach((i=>{const r=new ue(i,0),a=new ue(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([r,a],(l=>{s=s.add(l.Hr)}))})),S.resolve(this.ei(s))}getAllMutationBatchesAffectingQuery(e,t){const s=t.path,i=s.length+1;let r=s;M.isDocumentKey(r)||(r=r.child(""));const a=new ue(new M(r),0);let l=new ce(H);return this.Yr.forEachWhile((c=>{const d=c.key.path;return!!s.isPrefixOf(d)&&(d.length===i&&(l=l.add(c.Hr)),!0)}),a),S.resolve(this.ei(l))}ei(e){const t=[];return e.forEach((s=>{const i=this.Zr(s);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){J(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Yr;return S.forEach(t.mutations,(i=>{const r=new ue(i.key,t.batchId);return s=s.delete(r),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Yr=s}))}rr(e){}containsKey(e,t){const s=new ue(t,0),i=this.Yr.firstAfterOrEqual(s);return S.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,S.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kv{constructor(e){this.ni=e,this.docs=(function(){return new ne(M.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const s=t.key,i=this.docs.get(s),r=i?i.size:0,a=this.ni(t);return this.docs=this.docs.insert(s,{document:t.mutableCopy(),size:a}),this.size+=a-r,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const s=this.docs.get(t);return S.resolve(s?s.document.mutableCopy():ke.newInvalidDocument(t))}getEntries(e,t){let s=gt();return t.forEach((i=>{const r=this.docs.get(i);s=s.insert(i,r?r.document.mutableCopy():ke.newInvalidDocument(i))})),S.resolve(s)}getDocumentsMatchingQuery(e,t,s,i){let r=gt();const a=t.path,l=new M(a.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(l);for(;c.hasNext();){const{key:d,value:{document:m}}=c.getNext();if(!a.isPrefixOf(d.path))break;d.path.length>a.length+1||t_(e_(m),s)<=0||(i.has(m.key)||lr(t,m))&&(r=r.insert(m.key,m.mutableCopy()))}return S.resolve(r)}getAllFromCollectionGroup(e,t,s,i){L(9500)}ri(e,t){return S.forEach(this.docs,(s=>t(s)))}newChangeBuffer(e){return new Sv(this)}getSize(e){return S.resolve(this.size)}}class Sv extends _v{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((s,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(s)})),S.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rv{constructor(e){this.persistence=e,this.ii=new sn((t=>va(t)),Ia),this.lastRemoteSnapshotVersion=B.min(),this.highestTargetId=0,this.si=0,this.oi=new Sa,this.targetCount=0,this._i=Cn.ar()}forEachTarget(e,t){return this.ii.forEach(((s,i)=>t(i))),S.resolve()}getLastRemoteSnapshotVersion(e){return S.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return S.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),S.resolve(this.highestTargetId)}setTargetsMetadata(e,t,s){return s&&(this.lastRemoteSnapshotVersion=s),t>this.si&&(this.si=t),S.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new Cn(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,S.resolve()}updateTargetData(e,t){return this.hr(t),S.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,S.resolve()}removeTargets(e,t,s){let i=0;const r=[];return this.ii.forEach(((a,l)=>{l.sequenceNumber<=t&&s.get(l.targetId)===null&&(this.ii.delete(a),r.push(this.removeMatchingKeysForTargetId(e,l.targetId)),i++)})),S.waitFor(r).next((()=>i))}getTargetCount(e){return S.resolve(this.targetCount)}getTargetData(e,t){const s=this.ii.get(t)||null;return S.resolve(s)}addMatchingKeys(e,t,s){return this.oi.Kr(t,s),S.resolve()}removeMatchingKeys(e,t,s){this.oi.Gr(t,s);const i=this.persistence.referenceDelegate,r=[];return i&&t.forEach((a=>{r.push(i.markPotentiallyOrphaned(e,a))})),S.waitFor(r)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),S.resolve()}getMatchingKeysForTargetId(e,t){const s=this.oi.Jr(t);return S.resolve(s)}containsKey(e,t){return S.resolve(this.oi.containsKey(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ud{constructor(e,t){this.ai={},this.overlays={},this.ui=new sr(0),this.ci=!1,this.ci=!0,this.li=new Ev,this.referenceDelegate=e(this),this.hi=new Rv(this),this.indexManager=new dv,this.remoteDocumentCache=(function(i){return new kv(i)})((s=>this.referenceDelegate.Pi(s))),this.serializer=new cv(t),this.Ti=new bv(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Tv,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let s=this.ai[e.toKey()];return s||(s=new Av(t,this.referenceDelegate),this.ai[e.toKey()]=s),s}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,s){x("MemoryPersistence","Starting transaction:",e);const i=new Pv(this.ui.next());return this.referenceDelegate.Ii(),s(i).next((r=>this.referenceDelegate.di(i).next((()=>r)))).toPromise().then((r=>(i.raiseOnCommittedEvent(),r)))}Ei(e,t){return S.or(Object.values(this.ai).map((s=>()=>s.containsKey(e,t))))}}class Pv extends s_{constructor(e){super(),this.currentSequenceNumber=e}}class Ra{constructor(e){this.persistence=e,this.Ai=new Sa,this.Ri=null}static Vi(e){return new Ra(e)}get mi(){if(this.Ri)return this.Ri;throw L(60996)}addReference(e,t,s){return this.Ai.addReference(s,t),this.mi.delete(s.toString()),S.resolve()}removeReference(e,t,s){return this.Ai.removeReference(s,t),this.mi.add(s.toString()),S.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),S.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((i=>this.mi.add(i.toString())));const s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((r=>this.mi.add(r.toString())))})).next((()=>s.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return S.forEach(this.mi,(s=>{const i=M.fromPath(s);return this.fi(e,i).next((r=>{r||t.removeEntry(i,B.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((s=>{s?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return S.or([()=>S.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class Wi{constructor(e,t){this.persistence=e,this.gi=new sn((s=>o_(s.path)),((s,i)=>s.isEqual(i))),this.garbageCollector=wv(this,t)}static Vi(e,t){return new Wi(e,t)}Ii(){}di(e){return S.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((s=>t.next((i=>s+i))))}yr(e){let t=0;return this.gr(e,(s=>{t++})).next((()=>t))}gr(e,t){return S.forEach(this.gi,((s,i)=>this.Sr(e,s,i).next((r=>r?S.resolve():t(i)))))}removeTargets(e,t,s){return this.persistence.getTargetCache().removeTargets(e,t,s)}removeOrphanedDocuments(e,t){let s=0;const i=this.persistence.getRemoteDocumentCache(),r=i.newChangeBuffer();return i.ri(e,(a=>this.Sr(e,a,t).next((l=>{l||(s++,r.removeEntry(a,B.min()))})))).next((()=>r.apply(e))).next((()=>s))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),S.resolve()}removeTarget(e,t){const s=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),S.resolve()}removeReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),S.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),S.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Ii(e.data.value)),t}Sr(e,t,s){return S.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const i=this.gi.get(t);return S.resolve(i!==void 0&&i>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pa{constructor(e,t,s,i){this.targetId=e,this.fromCache=t,this.Is=s,this.ds=i}static Es(e,t){let s=G(),i=G();for(const r of t.docChanges)switch(r.type){case 0:s=s.add(r.doc.key);break;case 1:i=i.add(r.doc.key)}return new Pa(e,t.fromCache,s,i)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cv{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nv{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return pp()?8:i_(Se())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,s,i){const r={result:null};return this.ps(e,t).next((a=>{r.result=a})).next((()=>{if(!r.result)return this.ys(e,t,i,s).next((a=>{r.result=a}))})).next((()=>{if(r.result)return;const a=new Cv;return this.ws(e,t,a).next((l=>{if(r.result=l,this.Rs)return this.Ss(e,t,a,l.size)}))})).next((()=>r.result))}Ss(e,t,s,i){return s.documentReadCount<this.Vs?(dn()<=z.DEBUG&&x("QueryEngine","SDK will not create cache indexes for query:",fn(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),S.resolve()):(dn()<=z.DEBUG&&x("QueryEngine","Query:",fn(t),"scans",s.documentReadCount,"local documents and returns",i,"documents as results."),s.documentReadCount>this.fs*i?(dn()<=z.DEBUG&&x("QueryEngine","The SDK decides to create cache indexes for query:",fn(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Ye(t))):S.resolve())}ps(e,t){if(Qh(t))return S.resolve(null);let s=Ye(t);return this.indexManager.getIndexType(e,s).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=Oo(t,null,"F"),s=Ye(t)),this.indexManager.getDocumentsMatchingTarget(e,s).next((r=>{const a=G(...r);return this.gs.getDocuments(e,a).next((l=>this.indexManager.getMinOffset(e,s).next((c=>{const d=this.bs(t,l);return this.Ds(t,d,a,c.readTime)?this.ps(e,Oo(t,null,"F")):this.vs(e,d,t,c)}))))})))))}ys(e,t,s,i){return Qh(t)||i.isEqual(B.min())?S.resolve(null):this.gs.getDocuments(e,s).next((r=>{const a=this.bs(t,r);return this.Ds(t,a,s,i)?S.resolve(null):(dn()<=z.DEBUG&&x("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),fn(t)),this.vs(e,a,t,Zw(i,Is)).next((l=>l)))}))}bs(e,t){let s=new ce(wd(e));return t.forEach(((i,r)=>{lr(e,r)&&(s=s.add(r))})),s}Ds(e,t,s,i){if(e.limit===null)return!1;if(s.size!==t.size)return!0;const r=e.limitType==="F"?t.last():t.first();return!!r&&(r.hasPendingWrites||r.version.compareTo(i)>0)}ws(e,t,s){return dn()<=z.DEBUG&&x("QueryEngine","Using full collection scan to execute query:",fn(t)),this.gs.getDocumentsMatchingQuery(e,t,Mt.min(),s)}vs(e,t,s,i){return this.gs.getDocumentsMatchingQuery(e,s,i).next((r=>(t.forEach((a=>{r=r.insert(a.key,a)})),r)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ca="LocalStore",Vv=3e8;class Dv{constructor(e,t,s,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new ne(H),this.Ms=new sn((r=>va(r)),Ia),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(s)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Iv(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function xv(n,e,t,s){return new Dv(n,e,t,s)}async function jd(n,e){const t=U(n);return await t.persistence.runTransaction("Handle user change","readonly",(s=>{let i;return t.mutationQueue.getAllMutationBatches(s).next((r=>(i=r,t.Ns(e),t.mutationQueue.getAllMutationBatches(s)))).next((r=>{const a=[],l=[];let c=G();for(const d of i){a.push(d.batchId);for(const m of d.mutations)c=c.add(m.key)}for(const d of r){l.push(d.batchId);for(const m of d.mutations)c=c.add(m.key)}return t.localDocuments.getDocuments(s,c).next((d=>({Bs:d,removedBatchIds:a,addedBatchIds:l})))}))}))}function Ov(n,e){const t=U(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{const i=e.batch.keys(),r=t.Os.newChangeBuffer({trackRemovals:!0});return(function(l,c,d,m){const g=d.batch,_=g.keys();let A=S.resolve();return _.forEach((P=>{A=A.next((()=>m.getEntry(c,P))).next((V=>{const C=d.docVersions.get(P);J(C!==null,48541),V.version.compareTo(C)<0&&(g.applyToRemoteDocument(V,d),V.isValidDocument()&&(V.setReadTime(d.commitVersion),m.addEntry(V)))}))})),A.next((()=>l.mutationQueue.removeMutationBatch(c,g)))})(t,s,e,r).next((()=>r.apply(s))).next((()=>t.mutationQueue.performConsistencyCheck(s))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(s,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(l){let c=G();for(let d=0;d<l.mutationResults.length;++d)l.mutationResults[d].transformResults.length>0&&(c=c.add(l.batch.mutations[d].key));return c})(e)))).next((()=>t.localDocuments.getDocuments(s,i)))}))}function $d(n){const e=U(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function Mv(n,e){const t=U(n),s=e.snapshotVersion;let i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(r=>{const a=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;const l=[];e.targetChanges.forEach(((m,g)=>{const _=i.get(g);if(!_)return;l.push(t.hi.removeMatchingKeys(r,m.removedDocuments,g).next((()=>t.hi.addMatchingKeys(r,m.addedDocuments,g))));let A=_.withSequenceNumber(r.currentSequenceNumber);e.targetMismatches.get(g)!==null?A=A.withResumeToken(we.EMPTY_BYTE_STRING,B.min()).withLastLimboFreeSnapshotVersion(B.min()):m.resumeToken.approximateByteSize()>0&&(A=A.withResumeToken(m.resumeToken,s)),i=i.insert(g,A),(function(V,C,W){return V.resumeToken.approximateByteSize()===0||C.snapshotVersion.toMicroseconds()-V.snapshotVersion.toMicroseconds()>=Vv?!0:W.addedDocuments.size+W.modifiedDocuments.size+W.removedDocuments.size>0})(_,A,m)&&l.push(t.hi.updateTargetData(r,A))}));let c=gt(),d=G();if(e.documentUpdates.forEach((m=>{e.resolvedLimboDocuments.has(m)&&l.push(t.persistence.referenceDelegate.updateLimboDocument(r,m))})),l.push(Lv(r,a,e.documentUpdates).next((m=>{c=m.Ls,d=m.ks}))),!s.isEqual(B.min())){const m=t.hi.getLastRemoteSnapshotVersion(r).next((g=>t.hi.setTargetsMetadata(r,r.currentSequenceNumber,s)));l.push(m)}return S.waitFor(l).next((()=>a.apply(r))).next((()=>t.localDocuments.getLocalViewOfDocuments(r,c,d))).next((()=>c))})).then((r=>(t.Fs=i,r)))}function Lv(n,e,t){let s=G(),i=G();return t.forEach((r=>s=s.add(r))),e.getEntries(n,s).next((r=>{let a=gt();return t.forEach(((l,c)=>{const d=r.get(l);c.isFoundDocument()!==d.isFoundDocument()&&(i=i.add(l)),c.isNoDocument()&&c.version.isEqual(B.min())?(e.removeEntry(l,c.readTime),a=a.insert(l,c)):!d.isValidDocument()||c.version.compareTo(d.version)>0||c.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(c),a=a.insert(l,c)):x(Ca,"Ignoring outdated watch update for ",l,". Current version:",d.version," Watch version:",c.version)})),{Ls:a,ks:i}}))}function Fv(n,e){const t=U(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=ya),t.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function Bv(n,e){const t=U(n);return t.persistence.runTransaction("Allocate target","readwrite",(s=>{let i;return t.hi.getTargetData(s,e).next((r=>r?(i=r,S.resolve(i)):t.hi.allocateTargetId(s).next((a=>(i=new St(e,a,"TargetPurposeListen",s.currentSequenceNumber),t.hi.addTargetData(s,i).next((()=>i)))))))})).then((s=>{const i=t.Fs.get(s.targetId);return(i===null||s.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(s.targetId,s),t.Ms.set(e,s.targetId)),s}))}async function Uo(n,e,t){const s=U(n),i=s.Fs.get(e),r=t?"readwrite":"readwrite-primary";try{t||await s.persistence.runTransaction("Release target",r,(a=>s.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!Bn(a))throw a;x(Ca,`Failed to update sequence numbers for target ${e}: ${a}`)}s.Fs=s.Fs.remove(e),s.Ms.delete(i.target)}function lc(n,e,t){const s=U(n);let i=B.min(),r=G();return s.persistence.runTransaction("Execute query","readwrite",(a=>(function(c,d,m){const g=U(c),_=g.Ms.get(m);return _!==void 0?S.resolve(g.Fs.get(_)):g.hi.getTargetData(d,m)})(s,a,Ye(e)).next((l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,s.hi.getMatchingKeysForTargetId(a,l.targetId).next((c=>{r=c}))})).next((()=>s.Cs.getDocumentsMatchingQuery(a,e,t?i:B.min(),t?r:G()))).next((l=>(Uv(s,k_(e),l),{documents:l,qs:r})))))}function Uv(n,e,t){let s=n.xs.get(e)||B.min();t.forEach(((i,r)=>{r.readTime.compareTo(s)>0&&(s=r.readTime)})),n.xs.set(e,s)}class hc{constructor(){this.activeTargetIds=V_()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class jv{constructor(){this.Fo=new hc,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,s){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,s){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new hc,Promise.resolve()}handleUserChange(e,t,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $v{xo(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cc="ConnectivityMonitor";class uc{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){x(cc,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){x(cc,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let hi=null;function jo(){return hi===null?hi=(function(){return 268435456+Math.round(2147483648*Math.random())})():hi++,"0x"+hi.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const io="RestConnection",qv={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class Hv{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${s}/databases/${i}`,this.Ko=this.databaseId.database===Fi?`project_id=${s}`:`project_id=${s}&database_id=${i}`}Wo(e,t,s,i,r){const a=jo(),l=this.Go(e,t.toUriEncodedString());x(io,`Sending RPC '${e}' ${a}:`,l,s);const c={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(c,i,r);const{host:d}=new URL(l),m=Dn(d);return this.jo(e,l,c,s,m).then((g=>(x(io,`Received RPC '${e}' ${a}: `,g),g)),(g=>{throw Ot(io,`RPC '${e}' ${a} failed with error: `,g,"url: ",l,"request:",s),g}))}Jo(e,t,s,i,r,a){return this.Wo(e,t,s,i,r)}zo(e,t,s){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Ln})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,r)=>e[r]=i)),s&&s.headers.forEach(((i,r)=>e[r]=i))}Go(e,t){const s=qv[e];return`${this.$o}/v1/${t}:${s}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wv{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ee="WebChannelConnection";class zv extends Hv{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,s,i,r){const a=jo();return new Promise(((l,c)=>{const d=new Hu;d.setWithCredentials(!0),d.listenOnce(Wu.COMPLETE,(()=>{try{switch(d.getLastErrorCode()){case vi.NO_ERROR:const g=d.getResponseJson();x(Ee,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(g)),l(g);break;case vi.TIMEOUT:x(Ee,`RPC '${e}' ${a} timed out`),c(new O(R.DEADLINE_EXCEEDED,"Request time out"));break;case vi.HTTP_ERROR:const _=d.getStatus();if(x(Ee,`RPC '${e}' ${a} failed with status:`,_,"response text:",d.getResponseText()),_>0){let A=d.getResponseJson();Array.isArray(A)&&(A=A[0]);const P=A?.error;if(P&&P.status&&P.message){const V=(function(W){const j=W.toLowerCase().replace(/_/g,"-");return Object.values(R).indexOf(j)>=0?j:R.UNKNOWN})(P.status);c(new O(V,P.message))}else c(new O(R.UNKNOWN,"Server responded with status "+d.getStatus()))}else c(new O(R.UNAVAILABLE,"Connection failed."));break;default:L(9055,{c_:e,streamId:a,l_:d.getLastErrorCode(),h_:d.getLastError()})}}finally{x(Ee,`RPC '${e}' ${a} completed.`)}}));const m=JSON.stringify(i);x(Ee,`RPC '${e}' ${a} sending request:`,i),d.send(t,"POST",m,s,15)}))}P_(e,t,s){const i=jo(),r=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Ku(),l=Gu(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(c.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(c.useFetchStreams=!0),this.zo(c.initMessageHeaders,t,s),c.encodeInitMessageHeaders=!0;const m=r.join("");x(Ee,`Creating RPC '${e}' stream ${i}: ${m}`,c);const g=a.createWebChannel(m,c);this.T_(g);let _=!1,A=!1;const P=new Wv({Ho:C=>{A?x(Ee,`Not sending because RPC '${e}' stream ${i} is closed:`,C):(_||(x(Ee,`Opening RPC '${e}' stream ${i} transport.`),g.open(),_=!0),x(Ee,`RPC '${e}' stream ${i} sending:`,C),g.send(C))},Yo:()=>g.close()}),V=(C,W,j)=>{C.listen(W,(D=>{try{j(D)}catch($){setTimeout((()=>{throw $}),0)}}))};return V(g,cs.EventType.OPEN,(()=>{A||(x(Ee,`RPC '${e}' stream ${i} transport opened.`),P.s_())})),V(g,cs.EventType.CLOSE,(()=>{A||(A=!0,x(Ee,`RPC '${e}' stream ${i} transport closed`),P.__(),this.I_(g))})),V(g,cs.EventType.ERROR,(C=>{A||(A=!0,Ot(Ee,`RPC '${e}' stream ${i} transport errored. Name:`,C.name,"Message:",C.message),P.__(new O(R.UNAVAILABLE,"The operation could not be completed")))})),V(g,cs.EventType.MESSAGE,(C=>{var W;if(!A){const j=C.data[0];J(!!j,16349);const D=j,$=D?.error||((W=D[0])===null||W===void 0?void 0:W.error);if($){x(Ee,`RPC '${e}' stream ${i} received error:`,$);const _e=$.status;let re=(function(w){const v=ae[w];if(v!==void 0)return Pd(v)})(_e),I=$.message;re===void 0&&(re=R.INTERNAL,I="Unknown error status: "+_e+" with message "+$.message),A=!0,P.__(new O(re,I)),g.close()}else x(Ee,`RPC '${e}' stream ${i} received:`,j),P.a_(j)}})),V(l,zu.STAT_EVENT,(C=>{C.stat===Po.PROXY?x(Ee,`RPC '${e}' stream ${i} detected buffering proxy`):C.stat===Po.NOPROXY&&x(Ee,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{P.o_()}),0),P}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function ro(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dr(n){return new J_(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qd{constructor(e,t,s=1e3,i=1.5,r=6e4){this.Fi=e,this.timerId=t,this.d_=s,this.E_=i,this.A_=r,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),s=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-s);i>0&&x("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${s} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dc="PersistentStream";class Hd{constructor(e,t,s,i,r,a,l,c){this.Fi=e,this.w_=s,this.S_=i,this.connection=r,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=l,this.listener=c,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new qd(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===R.RESOURCE_EXHAUSTED?(pt(t.toString()),pt("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===R.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,i])=>{this.b_===t&&this.W_(s,i)}),(s=>{e((()=>{const i=new O(R.UNKNOWN,"Fetching auth token failed: "+s.message);return this.G_(i)}))}))}W_(e,t){const s=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{s((()=>this.listener.Zo()))})),this.stream.e_((()=>{s((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((i=>{s((()=>this.G_(i)))})),this.stream.onMessage((i=>{s((()=>++this.C_==1?this.j_(i):this.onNext(i)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return x(dc,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(x(dc,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class Gv extends Hd{constructor(e,t,s,i,r,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,s,i,a),this.serializer=r}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=Z_(this.serializer,e),s=(function(r){if(!("targetChange"in r))return B.min();const a=r.targetChange;return a.targetIds&&a.targetIds.length?B.min():a.readTime?Xe(a.readTime):B.min()})(e);return this.listener.J_(t,s)}H_(e){const t={};t.database=Bo(this.serializer),t.addTarget=(function(r,a){let l;const c=a.target;if(l=xo(c)?{documents:nv(r,c)}:{query:sv(r,c).Vt},l.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){l.resumeToken=Vd(r,a.resumeToken);const d=Mo(r,a.expectedCount);d!==null&&(l.expectedCount=d)}else if(a.snapshotVersion.compareTo(B.min())>0){l.readTime=Hi(r,a.snapshotVersion.toTimestamp());const d=Mo(r,a.expectedCount);d!==null&&(l.expectedCount=d)}return l})(this.serializer,e);const s=rv(this.serializer,e);s&&(t.labels=s),this.k_(t)}Y_(e){const t={};t.database=Bo(this.serializer),t.removeTarget=e,this.k_(t)}}class Kv extends Hd{constructor(e,t,s,i,r,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,s,i,a),this.serializer=r}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return J(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,J(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){J(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const t=tv(e.writeResults,e.commitTime),s=Xe(e.commitTime);return this.listener.ta(s,t)}na(){const e={};e.database=Bo(this.serializer),this.k_(e)}X_(e){const t={streamToken:this.lastStreamToken,writes:e.map((s=>ev(this.serializer,s)))};this.k_(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qv{}class Jv extends Qv{constructor(e,t,s,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=s,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new O(R.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,s,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([r,a])=>this.connection.Wo(e,Lo(t,s),i,r,a))).catch((r=>{throw r.name==="FirebaseError"?(r.code===R.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),r):new O(R.UNKNOWN,r.toString())}))}Jo(e,t,s,i,r){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,l])=>this.connection.Jo(e,Lo(t,s),i,a,l,r))).catch((a=>{throw a.name==="FirebaseError"?(a.code===R.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new O(R.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class Yv{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(pt(t),this._a=!1):x("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tn="RemoteStore";class Xv{constructor(e,t,s,i,r){this.localStore=e,this.datastore=t,this.asyncQueue=s,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=r,this.Ea.xo((a=>{s.enqueueAndForget((async()=>{rn(this)&&(x(tn,"Restarting streams for network reachability change."),await(async function(c){const d=U(c);d.Ia.add(4),await Ms(d),d.Aa.set("Unknown"),d.Ia.delete(4),await fr(d)})(this))}))})),this.Aa=new Yv(s,i)}}async function fr(n){if(rn(n))for(const e of n.da)await e(!0)}async function Ms(n){for(const e of n.da)await e(!1)}function Wd(n,e){const t=U(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),xa(t)?Da(t):Un(t).x_()&&Va(t,e))}function Na(n,e){const t=U(n),s=Un(t);t.Ta.delete(e),s.x_()&&zd(t,e),t.Ta.size===0&&(s.x_()?s.B_():rn(t)&&t.Aa.set("Unknown"))}function Va(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(B.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Un(n).H_(e)}function zd(n,e){n.Ra.$e(e),Un(n).Y_(e)}function Da(n){n.Ra=new z_({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),Un(n).start(),n.Aa.aa()}function xa(n){return rn(n)&&!Un(n).M_()&&n.Ta.size>0}function rn(n){return U(n).Ia.size===0}function Gd(n){n.Ra=void 0}async function Zv(n){n.Aa.set("Online")}async function eI(n){n.Ta.forEach(((e,t)=>{Va(n,e)}))}async function tI(n,e){Gd(n),xa(n)?(n.Aa.la(e),Da(n)):n.Aa.set("Unknown")}async function nI(n,e,t){if(n.Aa.set("Online"),e instanceof Nd&&e.state===2&&e.cause)try{await(async function(i,r){const a=r.cause;for(const l of r.targetIds)i.Ta.has(l)&&(await i.remoteSyncer.rejectListen(l,a),i.Ta.delete(l),i.Ra.removeTarget(l))})(n,e)}catch(s){x(tn,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await zi(n,s)}else if(e instanceof Ei?n.Ra.Ye(e):e instanceof Cd?n.Ra.it(e):n.Ra.et(e),!t.isEqual(B.min()))try{const s=await $d(n.localStore);t.compareTo(s)>=0&&await(function(r,a){const l=r.Ra.Pt(a);return l.targetChanges.forEach(((c,d)=>{if(c.resumeToken.approximateByteSize()>0){const m=r.Ta.get(d);m&&r.Ta.set(d,m.withResumeToken(c.resumeToken,a))}})),l.targetMismatches.forEach(((c,d)=>{const m=r.Ta.get(c);if(!m)return;r.Ta.set(c,m.withResumeToken(we.EMPTY_BYTE_STRING,m.snapshotVersion)),zd(r,c);const g=new St(m.target,c,d,m.sequenceNumber);Va(r,g)})),r.remoteSyncer.applyRemoteEvent(l)})(n,t)}catch(s){x(tn,"Failed to raise snapshot:",s),await zi(n,s)}}async function zi(n,e,t){if(!Bn(e))throw e;n.Ia.add(1),await Ms(n),n.Aa.set("Offline"),t||(t=()=>$d(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{x(tn,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await fr(n)}))}function Kd(n,e){return e().catch((t=>zi(n,t,e)))}async function mr(n){const e=U(n),t=Ut(e);let s=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:ya;for(;sI(e);)try{const i=await Fv(e.localStore,s);if(i===null){e.Pa.length===0&&t.B_();break}s=i.batchId,iI(e,i)}catch(i){await zi(e,i)}Qd(e)&&Jd(e)}function sI(n){return rn(n)&&n.Pa.length<10}function iI(n,e){n.Pa.push(e);const t=Ut(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function Qd(n){return rn(n)&&!Ut(n).M_()&&n.Pa.length>0}function Jd(n){Ut(n).start()}async function rI(n){Ut(n).na()}async function oI(n){const e=Ut(n);for(const t of n.Pa)e.X_(t.mutations)}async function aI(n,e,t){const s=n.Pa.shift(),i=Ea.from(s,e,t);await Kd(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await mr(n)}async function lI(n,e){e&&Ut(n).Z_&&await(async function(s,i){if((function(a){return H_(a)&&a!==R.ABORTED})(i.code)){const r=s.Pa.shift();Ut(s).N_(),await Kd(s,(()=>s.remoteSyncer.rejectFailedWrite(r.batchId,i))),await mr(s)}})(n,e),Qd(n)&&Jd(n)}async function fc(n,e){const t=U(n);t.asyncQueue.verifyOperationInProgress(),x(tn,"RemoteStore received new credentials");const s=rn(t);t.Ia.add(3),await Ms(t),s&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await fr(t)}async function hI(n,e){const t=U(n);e?(t.Ia.delete(2),await fr(t)):e||(t.Ia.add(2),await Ms(t),t.Aa.set("Unknown"))}function Un(n){return n.Va||(n.Va=(function(t,s,i){const r=U(t);return r.ia(),new Gv(s,r.connection,r.authCredentials,r.appCheckCredentials,r.serializer,i)})(n.datastore,n.asyncQueue,{Zo:Zv.bind(null,n),e_:eI.bind(null,n),n_:tI.bind(null,n),J_:nI.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),xa(n)?Da(n):n.Aa.set("Unknown")):(await n.Va.stop(),Gd(n))}))),n.Va}function Ut(n){return n.ma||(n.ma=(function(t,s,i){const r=U(t);return r.ia(),new Kv(s,r.connection,r.authCredentials,r.appCheckCredentials,r.serializer,i)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:rI.bind(null,n),n_:lI.bind(null,n),ea:oI.bind(null,n),ta:aI.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await mr(n)):(await n.ma.stop(),n.Pa.length>0&&(x(tn,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oa{constructor(e,t,s,i,r){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=s,this.op=i,this.removalCallback=r,this.deferred=new Dt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,s,i,r){const a=Date.now()+s,l=new Oa(e,t,a,i,r);return l.start(s),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new O(R.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Ma(n,e){if(pt("AsyncQueue",`${e}: ${n}`),Bn(n))return new O(R.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vn{static emptySet(e){return new vn(e.comparator)}constructor(e){this.comparator=e?(t,s)=>e(t,s)||M.comparator(t.key,s.key):(t,s)=>M.comparator(t.key,s.key),this.keyedMap=us(),this.sortedSet=new ne(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,s)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof vn)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;t.hasNext();){const i=t.getNext().key,r=s.getNext().key;if(!i.isEqual(r))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const s=new vn;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=t,s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mc{constructor(){this.fa=new ne(M.comparator)}track(e){const t=e.doc.key,s=this.fa.get(t);s?e.type!==0&&s.type===3?this.fa=this.fa.insert(t,e):e.type===3&&s.type!==1?this.fa=this.fa.insert(t,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.fa=this.fa.remove(t):e.type===1&&s.type===2?this.fa=this.fa.insert(t,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):L(63341,{At:e,ga:s}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,s)=>{e.push(s)})),e}}class Nn{constructor(e,t,s,i,r,a,l,c,d){this.query=e,this.docs=t,this.oldDocs=s,this.docChanges=i,this.mutatedKeys=r,this.fromCache=a,this.syncStateChanged=l,this.excludesMetadataChanges=c,this.hasCachedResults=d}static fromInitialDocuments(e,t,s,i,r){const a=[];return t.forEach((l=>{a.push({type:0,doc:l})})),new Nn(e,t,vn.emptySet(t),a,s,i,!0,!1,r)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&ar(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,s=e.docChanges;if(t.length!==s.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==s[i].type||!t[i].doc.isEqual(s[i].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cI{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class uI{constructor(){this.queries=pc(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,s){const i=U(t),r=i.queries;i.queries=pc(),r.forEach(((a,l)=>{for(const c of l.wa)c.onError(s)}))})(this,new O(R.ABORTED,"Firestore shutting down"))}}function pc(){return new sn((n=>yd(n)),ar)}async function dI(n,e){const t=U(n);let s=3;const i=e.query;let r=t.queries.get(i);r?!r.Sa()&&e.ba()&&(s=2):(r=new cI,s=e.ba()?0:1);try{switch(s){case 0:r.ya=await t.onListen(i,!0);break;case 1:r.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){const l=Ma(a,`Initialization of query '${fn(e.query)}' failed`);return void e.onError(l)}t.queries.set(i,r),r.wa.push(e),e.va(t.onlineState),r.ya&&e.Ca(r.ya)&&La(t)}async function fI(n,e){const t=U(n),s=e.query;let i=3;const r=t.queries.get(s);if(r){const a=r.wa.indexOf(e);a>=0&&(r.wa.splice(a,1),r.wa.length===0?i=e.ba()?0:1:!r.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(s),t.onUnlisten(s,!0);case 1:return t.queries.delete(s),t.onUnlisten(s,!1);case 2:return t.onLastRemoteStoreUnlisten(s);default:return}}function mI(n,e){const t=U(n);let s=!1;for(const i of e){const r=i.query,a=t.queries.get(r);if(a){for(const l of a.wa)l.Ca(i)&&(s=!0);a.ya=i}}s&&La(t)}function pI(n,e,t){const s=U(n),i=s.queries.get(e);if(i)for(const r of i.wa)r.onError(t);s.queries.delete(e)}function La(n){n.Da.forEach((e=>{e.next()}))}var $o,gc;(gc=$o||($o={})).Fa="default",gc.Cache="cache";class gI{constructor(e,t,s){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=s||{}}Ca(e){if(!this.options.includeMetadataChanges){const s=[];for(const i of e.docChanges)i.type!==3&&s.push(i);e=new Nn(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const s=t!=="Offline";return(!this.options.ka||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Nn.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==$o.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yd{constructor(e){this.key=e}}class Xd{constructor(e){this.key=e}}class yI{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=G(),this.mutatedKeys=G(),this.Xa=wd(e),this.eu=new vn(this.Xa)}get tu(){return this.Ha}nu(e,t){const s=t?t.ru:new mc,i=t?t.eu:this.eu;let r=t?t.mutatedKeys:this.mutatedKeys,a=i,l=!1;const c=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,d=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((m,g)=>{const _=i.get(m),A=lr(this.query,g)?g:null,P=!!_&&this.mutatedKeys.has(_.key),V=!!A&&(A.hasLocalMutations||this.mutatedKeys.has(A.key)&&A.hasCommittedMutations);let C=!1;_&&A?_.data.isEqual(A.data)?P!==V&&(s.track({type:3,doc:A}),C=!0):this.iu(_,A)||(s.track({type:2,doc:A}),C=!0,(c&&this.Xa(A,c)>0||d&&this.Xa(A,d)<0)&&(l=!0)):!_&&A?(s.track({type:0,doc:A}),C=!0):_&&!A&&(s.track({type:1,doc:_}),C=!0,(c||d)&&(l=!0)),C&&(A?(a=a.add(A),r=V?r.add(m):r.delete(m)):(a=a.delete(m),r=r.delete(m)))})),this.query.limit!==null)for(;a.size>this.query.limit;){const m=this.query.limitType==="F"?a.last():a.first();a=a.delete(m.key),r=r.delete(m.key),s.track({type:1,doc:m})}return{eu:a,ru:s,Ds:l,mutatedKeys:r}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,s,i){const r=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const a=e.ru.pa();a.sort(((m,g)=>(function(A,P){const V=C=>{switch(C){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return L(20277,{At:C})}};return V(A)-V(P)})(m.type,g.type)||this.Xa(m.doc,g.doc))),this.su(s),i=i!=null&&i;const l=t&&!i?this.ou():[],c=this.Za.size===0&&this.current&&!i?1:0,d=c!==this.Ya;return this.Ya=c,a.length!==0||d?{snapshot:new Nn(this.query,e.eu,r,a,e.mutatedKeys,c===0,d,!1,!!s&&s.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new mc,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=G(),this.eu.forEach((s=>{this.au(s.key)&&(this.Za=this.Za.add(s.key))}));const t=[];return e.forEach((s=>{this.Za.has(s)||t.push(new Xd(s))})),this.Za.forEach((s=>{e.has(s)||t.push(new Yd(s))})),t}uu(e){this.Ha=e.qs,this.Za=G();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Nn.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const Fa="SyncEngine";class wI{constructor(e,t,s){this.query=e,this.targetId=t,this.view=s}}class _I{constructor(e){this.key=e,this.lu=!1}}class vI{constructor(e,t,s,i,r,a){this.localStore=e,this.remoteStore=t,this.eventManager=s,this.sharedClientState=i,this.currentUser=r,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new sn((l=>yd(l)),ar),this.Tu=new Map,this.Iu=new Set,this.du=new ne(M.comparator),this.Eu=new Map,this.Au=new Sa,this.Ru={},this.Vu=new Map,this.mu=Cn.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function II(n,e,t=!0){const s=rf(n);let i;const r=s.Pu.get(e);return r?(s.sharedClientState.addLocalQueryTarget(r.targetId),i=r.view.cu()):i=await Zd(s,e,t,!0),i}async function bI(n,e){const t=rf(n);await Zd(t,e,!0,!1)}async function Zd(n,e,t,s){const i=await Bv(n.localStore,Ye(e)),r=i.targetId,a=n.sharedClientState.addLocalQueryTarget(r,t);let l;return s&&(l=await TI(n,e,r,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&Wd(n.remoteStore,i),l}async function TI(n,e,t,s,i){n.gu=(g,_,A)=>(async function(V,C,W,j){let D=C.view.nu(W);D.Ds&&(D=await lc(V.localStore,C.query,!1).then((({documents:I})=>C.view.nu(I,D))));const $=j&&j.targetChanges.get(C.targetId),_e=j&&j.targetMismatches.get(C.targetId)!=null,re=C.view.applyChanges(D,V.isPrimaryClient,$,_e);return wc(V,C.targetId,re._u),re.snapshot})(n,g,_,A);const r=await lc(n.localStore,e,!0),a=new yI(e,r.qs),l=a.nu(r.documents),c=Os.createSynthesizedTargetChangeForCurrentChange(t,s&&n.onlineState!=="Offline",i),d=a.applyChanges(l,n.isPrimaryClient,c);wc(n,t,d._u);const m=new wI(e,t,a);return n.Pu.set(e,m),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),d.snapshot}async function EI(n,e,t){const s=U(n),i=s.Pu.get(e),r=s.Tu.get(i.targetId);if(r.length>1)return s.Tu.set(i.targetId,r.filter((a=>!ar(a,e)))),void s.Pu.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(i.targetId),s.sharedClientState.isActiveQueryTarget(i.targetId)||await Uo(s.localStore,i.targetId,!1).then((()=>{s.sharedClientState.clearQueryState(i.targetId),t&&Na(s.remoteStore,i.targetId),qo(s,i.targetId)})).catch(Fn)):(qo(s,i.targetId),await Uo(s.localStore,i.targetId,!0))}async function AI(n,e){const t=U(n),s=t.Pu.get(e),i=t.Tu.get(s.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(s.targetId),Na(t.remoteStore,s.targetId))}async function kI(n,e,t){const s=DI(n);try{const i=await(function(a,l){const c=U(a),d=ee.now(),m=l.reduce(((A,P)=>A.add(P.key)),G());let g,_;return c.persistence.runTransaction("Locally write mutations","readwrite",(A=>{let P=gt(),V=G();return c.Os.getEntries(A,m).next((C=>{P=C,P.forEach(((W,j)=>{j.isValidDocument()||(V=V.add(W))}))})).next((()=>c.localDocuments.getOverlayedDocuments(A,P))).next((C=>{g=C;const W=[];for(const j of l){const D=B_(j,g.get(j.key).overlayedDocument);D!=null&&W.push(new qt(j.key,D,hd(D.value.mapValue),We.exists(!0)))}return c.mutationQueue.addMutationBatch(A,d,W,l)})).next((C=>{_=C;const W=C.applyToLocalDocumentSet(g,V);return c.documentOverlayCache.saveOverlays(A,C.batchId,W)}))})).then((()=>({batchId:_.batchId,changes:vd(g)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(i.batchId),(function(a,l,c){let d=a.Ru[a.currentUser.toKey()];d||(d=new ne(H)),d=d.insert(l,c),a.Ru[a.currentUser.toKey()]=d})(s,i.batchId,t),await Ls(s,i.changes),await mr(s.remoteStore)}catch(i){const r=Ma(i,"Failed to persist write");t.reject(r)}}async function ef(n,e){const t=U(n);try{const s=await Mv(t.localStore,e);e.targetChanges.forEach(((i,r)=>{const a=t.Eu.get(r);a&&(J(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?J(a.lu,14607):i.removedDocuments.size>0&&(J(a.lu,42227),a.lu=!1))})),await Ls(t,s,e)}catch(s){await Fn(s)}}function yc(n,e,t){const s=U(n);if(s.isPrimaryClient&&t===0||!s.isPrimaryClient&&t===1){const i=[];s.Pu.forEach(((r,a)=>{const l=a.view.va(e);l.snapshot&&i.push(l.snapshot)})),(function(a,l){const c=U(a);c.onlineState=l;let d=!1;c.queries.forEach(((m,g)=>{for(const _ of g.wa)_.va(l)&&(d=!0)})),d&&La(c)})(s.eventManager,e),i.length&&s.hu.J_(i),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function SI(n,e,t){const s=U(n);s.sharedClientState.updateQueryState(e,"rejected",t);const i=s.Eu.get(e),r=i&&i.key;if(r){let a=new ne(M.comparator);a=a.insert(r,ke.newNoDocument(r,B.min()));const l=G().add(r),c=new ur(B.min(),new Map,new ne(H),a,l);await ef(s,c),s.du=s.du.remove(r),s.Eu.delete(e),Ba(s)}else await Uo(s.localStore,e,!1).then((()=>qo(s,e,t))).catch(Fn)}async function RI(n,e){const t=U(n),s=e.batch.batchId;try{const i=await Ov(t.localStore,e);nf(t,s,null),tf(t,s),t.sharedClientState.updateMutationState(s,"acknowledged"),await Ls(t,i)}catch(i){await Fn(i)}}async function PI(n,e,t){const s=U(n);try{const i=await(function(a,l){const c=U(a);return c.persistence.runTransaction("Reject batch","readwrite-primary",(d=>{let m;return c.mutationQueue.lookupMutationBatch(d,l).next((g=>(J(g!==null,37113),m=g.keys(),c.mutationQueue.removeMutationBatch(d,g)))).next((()=>c.mutationQueue.performConsistencyCheck(d))).next((()=>c.documentOverlayCache.removeOverlaysForBatchId(d,m,l))).next((()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,m))).next((()=>c.localDocuments.getDocuments(d,m)))}))})(s.localStore,e);nf(s,e,t),tf(s,e),s.sharedClientState.updateMutationState(e,"rejected",t),await Ls(s,i)}catch(i){await Fn(i)}}function tf(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function nf(n,e,t){const s=U(n);let i=s.Ru[s.currentUser.toKey()];if(i){const r=i.get(e);r&&(t?r.reject(t):r.resolve(),i=i.remove(e)),s.Ru[s.currentUser.toKey()]=i}}function qo(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const s of n.Tu.get(e))n.Pu.delete(s),t&&n.hu.pu(s,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((s=>{n.Au.containsKey(s)||sf(n,s)}))}function sf(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(Na(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),Ba(n))}function wc(n,e,t){for(const s of t)s instanceof Yd?(n.Au.addReference(s.key,e),CI(n,s)):s instanceof Xd?(x(Fa,"Document no longer in limbo: "+s.key),n.Au.removeReference(s.key,e),n.Au.containsKey(s.key)||sf(n,s.key)):L(19791,{yu:s})}function CI(n,e){const t=e.key,s=t.path.canonicalString();n.du.get(t)||n.Iu.has(s)||(x(Fa,"New document in limbo: "+t),n.Iu.add(s),Ba(n))}function Ba(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new M(Z.fromString(e)),s=n.mu.next();n.Eu.set(s,new _I(t)),n.du=n.du.insert(t,s),Wd(n.remoteStore,new St(Ye(gd(t.path)),s,"TargetPurposeLimboResolution",sr.ue))}}async function Ls(n,e,t){const s=U(n),i=[],r=[],a=[];s.Pu.isEmpty()||(s.Pu.forEach(((l,c)=>{a.push(s.gu(c,e,t).then((d=>{var m;if((d||t)&&s.isPrimaryClient){const g=d?!d.fromCache:(m=t?.targetChanges.get(c.targetId))===null||m===void 0?void 0:m.current;s.sharedClientState.updateQueryState(c.targetId,g?"current":"not-current")}if(d){i.push(d);const g=Pa.Es(c.targetId,d);r.push(g)}})))})),await Promise.all(a),s.hu.J_(i),await(async function(c,d){const m=U(c);try{await m.persistence.runTransaction("notifyLocalViewChanges","readwrite",(g=>S.forEach(d,(_=>S.forEach(_.Is,(A=>m.persistence.referenceDelegate.addReference(g,_.targetId,A))).next((()=>S.forEach(_.ds,(A=>m.persistence.referenceDelegate.removeReference(g,_.targetId,A)))))))))}catch(g){if(!Bn(g))throw g;x(Ca,"Failed to update sequence numbers: "+g)}for(const g of d){const _=g.targetId;if(!g.fromCache){const A=m.Fs.get(_),P=A.snapshotVersion,V=A.withLastLimboFreeSnapshotVersion(P);m.Fs=m.Fs.insert(_,V)}}})(s.localStore,r))}async function NI(n,e){const t=U(n);if(!t.currentUser.isEqual(e)){x(Fa,"User change. New user:",e.toKey());const s=await jd(t.localStore,e);t.currentUser=e,(function(r,a){r.Vu.forEach((l=>{l.forEach((c=>{c.reject(new O(R.CANCELLED,a))}))})),r.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await Ls(t,s.Bs)}}function VI(n,e){const t=U(n),s=t.Eu.get(e);if(s&&s.lu)return G().add(s.key);{let i=G();const r=t.Tu.get(e);if(!r)return i;for(const a of r){const l=t.Pu.get(a);i=i.unionWith(l.view.tu)}return i}}function rf(n){const e=U(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=ef.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=VI.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=SI.bind(null,e),e.hu.J_=mI.bind(null,e.eventManager),e.hu.pu=pI.bind(null,e.eventManager),e}function DI(n){const e=U(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=RI.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=PI.bind(null,e),e}class Gi{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=dr(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return xv(this.persistence,new Nv,e.initialUser,this.serializer)}Du(e){return new Ud(Ra.Vi,this.serializer)}bu(e){return new jv}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Gi.provider={build:()=>new Gi};class xI extends Gi{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){J(this.persistence.referenceDelegate instanceof Wi,46915);const s=this.persistence.referenceDelegate.garbageCollector;return new gv(s,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?Ne.withCacheSize(this.cacheSizeBytes):Ne.DEFAULT;return new Ud((s=>Wi.Vi(s,t)),this.serializer)}}class Ho{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>yc(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=NI.bind(null,this.syncEngine),await hI(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new uI})()}createDatastore(e){const t=dr(e.databaseInfo.databaseId),s=(function(r){return new zv(r)})(e.databaseInfo);return(function(r,a,l,c){return new Jv(r,a,l,c)})(e.authCredentials,e.appCheckCredentials,s,t)}createRemoteStore(e){return(function(s,i,r,a,l){return new Xv(s,i,r,a,l)})(this.localStore,this.datastore,e.asyncQueue,(t=>yc(this.syncEngine,t,0)),(function(){return uc.C()?new uc:new $v})())}createSyncEngine(e,t){return(function(i,r,a,l,c,d,m){const g=new vI(i,r,a,l,c,d);return m&&(g.fu=!0),g})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(i){const r=U(i);x(tn,"RemoteStore shutting down."),r.Ia.add(5),await Ms(r),r.Ea.shutdown(),r.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}Ho.provider={build:()=>new Ho};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OI{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):pt("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jt="FirestoreClient";class MI{constructor(e,t,s,i,r){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=s,this.databaseInfo=i,this.user=Ae.UNAUTHENTICATED,this.clientId=pa.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=r,this.authCredentials.start(s,(async a=>{x(jt,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(s,(a=>(x(jt,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Dt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const s=Ma(t,"Failed to shutdown persistence");e.reject(s)}})),e.promise}}async function oo(n,e){n.asyncQueue.verifyOperationInProgress(),x(jt,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let s=t.initialUser;n.setCredentialChangeListener((async i=>{s.isEqual(i)||(await jd(e.localStore,i),s=i)})),e.persistence.setDatabaseDeletedListener((()=>{Ot("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{x("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((i=>{Ot("Terminating Firestore due to IndexedDb database deletion failed",i)}))})),n._offlineComponents=e}async function _c(n,e){n.asyncQueue.verifyOperationInProgress();const t=await LI(n);x(jt,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((s=>fc(e.remoteStore,s))),n.setAppCheckTokenChangeListener(((s,i)=>fc(e.remoteStore,i))),n._onlineComponents=e}async function LI(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){x(jt,"Using user provided OfflineComponentProvider");try{await oo(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===R.FAILED_PRECONDITION||i.code===R.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;Ot("Error using user provided cache. Falling back to memory cache: "+t),await oo(n,new Gi)}}else x(jt,"Using default OfflineComponentProvider"),await oo(n,new xI(void 0));return n._offlineComponents}async function of(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(x(jt,"Using user provided OnlineComponentProvider"),await _c(n,n._uninitializedComponentsProvider._online)):(x(jt,"Using default OnlineComponentProvider"),await _c(n,new Ho))),n._onlineComponents}function FI(n){return of(n).then((e=>e.syncEngine))}async function BI(n){const e=await of(n),t=e.eventManager;return t.onListen=II.bind(null,e.syncEngine),t.onUnlisten=EI.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=bI.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=AI.bind(null,e.syncEngine),t}function UI(n,e,t={}){const s=new Dt;return n.asyncQueue.enqueueAndForget((async()=>(function(r,a,l,c,d){const m=new OI({next:_=>{m.Ou(),a.enqueueAndForget((()=>fI(r,g))),_.fromCache&&c.source==="server"?d.reject(new O(R.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(_)},error:_=>d.reject(_)}),g=new gI(l,m,{includeMetadataChanges:!0,ka:!0});return dI(r,g)})(await BI(n),n.asyncQueue,e,t,s))),s.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function af(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vc=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lf="firestore.googleapis.com",Ic=!0;class bc{constructor(e){var t,s;if(e.host===void 0){if(e.ssl!==void 0)throw new O(R.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=lf,this.ssl=Ic}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Ic;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Bd;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<mv)throw new O(R.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Xw("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=af((s=e.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new O(R.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new O(R.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new O(R.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(s,i){return s.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class pr{constructor(e,t,s,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=s,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new bc({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new O(R.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new O(R.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new bc(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new qw;switch(s.type){case"firstParty":return new Gw(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new O(R.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const s=vc.get(t);s&&(x("ComponentProvider","Removing Datastore"),vc.delete(t),s.terminate())})(this),Promise.resolve()}}function jI(n,e,t,s={}){var i;n=Mi(n,pr);const r=Dn(e),a=n._getSettings(),l=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),c=`${e}:${t}`;r&&(tu(`https://${c}`),nu("Firestore",!0)),a.host!==lf&&a.host!==c&&Ot("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const d=Object.assign(Object.assign({},a),{host:c,ssl:r,emulatorOptions:s});if(!Yt(d,l)&&(n._setSettings(d),s.mockUserToken)){let m,g;if(typeof s.mockUserToken=="string")m=s.mockUserToken,g=Ae.MOCK_USER;else{m=op(s.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);const _=s.mockUserToken.sub||s.mockUserToken.user_id;if(!_)throw new O(R.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new Ae(_)}n._authCredentials=new Hw(new Ju(m,g))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gr{constructor(e,t,s){this.converter=t,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new gr(this.firestore,e,this._query)}}class ge{constructor(e,t,s){this.converter=t,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new xt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new ge(this.firestore,e,this._key)}toJSON(){return{type:ge._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,s){if(Ds(t,ge._jsonSchema))return new ge(e,s||null,new M(Z.fromString(t.referencePath)))}}ge._jsonSchemaVersion="firestore/documentReference/1.0",ge._jsonSchema={type:le("string",ge._jsonSchemaVersion),referencePath:le("string")};class xt extends gr{constructor(e,t,s){super(e,t,gd(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new ge(this.firestore,null,new M(e))}withConverter(e){return new xt(this.firestore,e,this._path)}}function cn(n,e,...t){if(n=ye(n),Xu("collection","path",e),n instanceof pr){const s=Z.fromString(e,...t);return Mh(s),new xt(n,null,s)}{if(!(n instanceof ge||n instanceof xt))throw new O(R.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(Z.fromString(e,...t));return Mh(s),new xt(n.firestore,null,s)}}function Tt(n,e,...t){if(n=ye(n),arguments.length===1&&(e=pa.newId()),Xu("doc","path",e),n instanceof pr){const s=Z.fromString(e,...t);return Oh(s),new ge(n,null,new M(s))}{if(!(n instanceof ge||n instanceof xt))throw new O(R.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(Z.fromString(e,...t));return Oh(s),new ge(n.firestore,n instanceof xt?n.converter:null,new M(s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tc="AsyncQueue";class Ec{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new qd(this,"async_queue_retry"),this.oc=()=>{const s=ro();s&&x(Tc,"Visibility state changed to "+s.visibilityState),this.F_.y_()},this._c=e;const t=ro();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=ro();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new Dt;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!Bn(e))throw e;x(Tc,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((s=>{throw this.tc=s,this.nc=!1,pt("INTERNAL UNHANDLED ERROR: ",Ac(s)),s})).then((s=>(this.nc=!1,s))))));return this._c=t,t}enqueueAfterDelay(e,t,s){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const i=Oa.createAndSchedule(this,e,t,s,(r=>this.lc(r)));return this.ec.push(i),i}ac(){this.tc&&L(47125,{hc:Ac(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,s)=>t.targetTimeMs-s.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function Ac(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}class Ua extends pr{constructor(e,t,s,i){super(e,t,s,i),this.type="firestore",this._queue=new Ec,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Ec(e),this._firestoreClient=void 0,await e}}}function $I(n,e){const t=typeof n=="object"?n:ou(),s=typeof n=="string"?n:Fi,i=ta(t,"firestore").getImmediate({identifier:s});if(!i._initialized){const r=ip("firestore");r&&jI(i,...r)}return i}function ja(n){if(n._terminated)throw new O(R.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||qI(n),n._firestoreClient}function qI(n){var e,t,s;const i=n._freezeSettings(),r=(function(l,c,d,m){return new h_(l,c,d,m.host,m.ssl,m.experimentalForceLongPolling,m.experimentalAutoDetectLongPolling,af(m.experimentalLongPollingOptions),m.useFetchStreams,m.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((s=i.localCache)===null||s===void 0)&&s._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new MI(n._authCredentials,n._appCheckCredentials,n._queue,r,n._componentsProvider&&(function(l){const c=l?._online.build();return{_offline:l?._offline.build(c),_online:c}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class De{constructor(e){this._byteString=e}static fromBase64String(e){try{return new De(we.fromBase64String(e))}catch(t){throw new O(R.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new De(we.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:De._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Ds(e,De._jsonSchema))return De.fromBase64String(e.bytes)}}De._jsonSchemaVersion="firestore/bytes/1.0",De._jsonSchema={type:le("string",De._jsonSchemaVersion),bytes:le("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yr{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new O(R.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new pe(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $a{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ze{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new O(R.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new O(R.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return H(this._lat,e._lat)||H(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Ze._jsonSchemaVersion}}static fromJSON(e){if(Ds(e,Ze._jsonSchema))return new Ze(e.latitude,e.longitude)}}Ze._jsonSchemaVersion="firestore/geoPoint/1.0",Ze._jsonSchema={type:le("string",Ze._jsonSchemaVersion),latitude:le("number"),longitude:le("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class et{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(s,i){if(s.length!==i.length)return!1;for(let r=0;r<s.length;++r)if(s[r]!==i[r])return!1;return!0})(this._values,e._values)}toJSON(){return{type:et._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Ds(e,et._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new et(e.vectorValues);throw new O(R.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}et._jsonSchemaVersion="firestore/vectorValue/1.0",et._jsonSchema={type:le("string",et._jsonSchemaVersion),vectorValues:le("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const HI=/^__.*__$/;class WI{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return this.fieldMask!==null?new qt(e,this.data,this.fieldMask,t,this.fieldTransforms):new xs(e,this.data,t,this.fieldTransforms)}}class hf{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return new qt(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function cf(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw L(40011,{Ec:n})}}class qa{constructor(e,t,s,i,r,a){this.settings=e,this.databaseId=t,this.serializer=s,this.ignoreUndefinedProperties=i,r===void 0&&this.Ac(),this.fieldTransforms=r||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new qa(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const s=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:s,mc:!1});return i.fc(e),i}gc(e){var t;const s=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:s,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Ki(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(cf(this.Ec)&&HI.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class zI{constructor(e,t,s){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=s||dr(e)}Dc(e,t,s,i=!1){return new qa({Ec:e,methodName:t,bc:s,path:pe.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function GI(n){const e=n._freezeSettings(),t=dr(n._databaseId);return new zI(n._databaseId,!!e.ignoreUndefinedProperties,t)}function KI(n,e,t,s,i,r={}){const a=n.Dc(r.merge||r.mergeFields?2:0,e,t,i);Ha("Data must be an object, but it was:",a,s);const l=uf(s,a);let c,d;if(r.merge)c=new Me(a.fieldMask),d=a.fieldTransforms;else if(r.mergeFields){const m=[];for(const g of r.mergeFields){const _=Wo(e,g,t);if(!a.contains(_))throw new O(R.INVALID_ARGUMENT,`Field '${_}' is specified in your field mask but missing from your input data.`);ff(m,_)||m.push(_)}c=new Me(m),d=a.fieldTransforms.filter((g=>c.covers(g.field)))}else c=null,d=a.fieldTransforms;return new WI(new Ve(l),c,d)}class wr extends $a{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof wr}}function QI(n,e,t,s){const i=n.Dc(1,e,t);Ha("Data must be an object, but it was:",i,s);const r=[],a=Ve.empty();$t(s,((c,d)=>{const m=Wa(e,c,t);d=ye(d);const g=i.gc(m);if(d instanceof wr)r.push(m);else{const _=_r(d,g);_!=null&&(r.push(m),a.set(m,_))}}));const l=new Me(r);return new hf(a,l,i.fieldTransforms)}function JI(n,e,t,s,i,r){const a=n.Dc(1,e,t),l=[Wo(e,s,t)],c=[i];if(r.length%2!=0)throw new O(R.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let _=0;_<r.length;_+=2)l.push(Wo(e,r[_])),c.push(r[_+1]);const d=[],m=Ve.empty();for(let _=l.length-1;_>=0;--_)if(!ff(d,l[_])){const A=l[_];let P=c[_];P=ye(P);const V=a.gc(A);if(P instanceof wr)d.push(A);else{const C=_r(P,V);C!=null&&(d.push(A),m.set(A,C))}}const g=new Me(d);return new hf(m,g,a.fieldTransforms)}function _r(n,e){if(df(n=ye(n)))return Ha("Unsupported field value:",e,n),uf(n,e);if(n instanceof $a)return(function(s,i){if(!cf(i.Ec))throw i.wc(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${s._methodName}() is not currently supported inside arrays`);const r=s._toFieldTransform(i);r&&i.fieldTransforms.push(r)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(s,i){const r=[];let a=0;for(const l of s){let c=_r(l,i.yc(a));c==null&&(c={nullValue:"NULL_VALUE"}),r.push(c),a++}return{arrayValue:{values:r}}})(n,e)}return(function(s,i){if((s=ye(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return D_(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){const r=ee.fromDate(s);return{timestampValue:Hi(i.serializer,r)}}if(s instanceof ee){const r=new ee(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Hi(i.serializer,r)}}if(s instanceof Ze)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof De)return{bytesValue:Vd(i.serializer,s._byteString)};if(s instanceof ge){const r=i.databaseId,a=s.firestore._databaseId;if(!a.isEqual(r))throw i.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${r.projectId}/${r.database}`);return{referenceValue:ka(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof et)return(function(a,l){return{mapValue:{fields:{[ad]:{stringValue:ld},[Bi]:{arrayValue:{values:a.toArray().map((d=>{if(typeof d!="number")throw l.wc("VectorValues must only contain numeric values.");return ba(l.serializer,d)}))}}}}}})(s,i);throw i.wc(`Unsupported field value: ${ga(s)}`)})(n,e)}function uf(n,e){const t={};return td(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):$t(n,((s,i)=>{const r=_r(i,e.Vc(s));r!=null&&(t[s]=r)})),{mapValue:{fields:t}}}function df(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ee||n instanceof Ze||n instanceof De||n instanceof ge||n instanceof $a||n instanceof et)}function Ha(n,e,t){if(!df(t)||!Zu(t)){const s=ga(t);throw s==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+s)}}function Wo(n,e,t){if((e=ye(e))instanceof yr)return e._internalPath;if(typeof e=="string")return Wa(n,e);throw Ki("Field path arguments must be of type string or ",n,!1,void 0,t)}const YI=new RegExp("[~\\*/\\[\\]]");function Wa(n,e,t){if(e.search(YI)>=0)throw Ki(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new yr(...e.split("."))._internalPath}catch{throw Ki(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Ki(n,e,t,s,i){const r=s&&!s.isEmpty(),a=i!==void 0;let l=`Function ${e}() called with invalid data`;t&&(l+=" (via `toFirestore()`)"),l+=". ";let c="";return(r||a)&&(c+=" (found",r&&(c+=` in field ${s}`),a&&(c+=` in document ${i}`),c+=")"),new O(R.INVALID_ARGUMENT,l+n+c)}function ff(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mf{constructor(e,t,s,i,r){this._firestore=e,this._userDataWriter=t,this._key=s,this._document=i,this._converter=r}get id(){return this._key.path.lastSegment()}get ref(){return new ge(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new XI(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(pf("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class XI extends mf{data(){return super.data()}}function pf(n,e){return typeof e=="string"?Wa(n,e):e instanceof yr?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ZI(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new O(R.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class eb{convertValue(e,t="none"){switch(Bt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return oe(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Ft(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw L(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const s={};return $t(e,((i,r)=>{s[i]=this.convertValue(r,t)})),s}convertVectorValue(e){var t,s,i;const r=(i=(s=(t=e.fields)===null||t===void 0?void 0:t[Bi].arrayValue)===null||s===void 0?void 0:s.values)===null||i===void 0?void 0:i.map((a=>oe(a.doubleValue)));return new et(r)}convertGeoPoint(e){return new Ze(oe(e.latitude),oe(e.longitude))}convertArray(e,t){return(e.values||[]).map((s=>this.convertValue(s,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const s=rr(e);return s==null?null:this.convertValue(s,t);case"estimate":return this.convertTimestamp(bs(e));default:return null}}convertTimestamp(e){const t=Lt(e);return new ee(t.seconds,t.nanos)}convertDocumentKey(e,t){const s=Z.fromString(e);J(Fd(s),9688,{name:e});const i=new Ts(s.get(1),s.get(3)),r=new M(s.popFirst(5));return i.isEqual(t)||pt(`Document ${r} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tb(n,e,t){let s;return s=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,s}class ci{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class In extends mf{constructor(e,t,s,i,r,a){super(e,t,s,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=r}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Ai(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const s=this._document.data.field(pf("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new O(R.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=In._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}In._jsonSchemaVersion="firestore/documentSnapshot/1.0",In._jsonSchema={type:le("string",In._jsonSchemaVersion),bundleSource:le("string","DocumentSnapshot"),bundleName:le("string"),bundle:le("string")};class Ai extends In{data(e={}){return super.data(e)}}class bn{constructor(e,t,s,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new ci(i.hasPendingWrites,i.fromCache),this.query=s}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((s=>{e.call(t,new Ai(this._firestore,this._userDataWriter,s.key,s,new ci(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new O(R.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,r){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((l=>{const c=new Ai(i._firestore,i._userDataWriter,l.doc.key,l.doc,new ci(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:c,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((l=>r||l.type!==3)).map((l=>{const c=new Ai(i._firestore,i._userDataWriter,l.doc.key,l.doc,new ci(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);let d=-1,m=-1;return l.type!==0&&(d=a.indexOf(l.doc.key),a=a.delete(l.doc.key)),l.type!==1&&(a=a.add(l.doc),m=a.indexOf(l.doc.key)),{type:nb(l.type),doc:c,oldIndex:d,newIndex:m}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new O(R.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=bn._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=pa.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],s=[],i=[];return this.docs.forEach((r=>{r._document!==null&&(t.push(r._document),s.push(this._userDataWriter.convertObjectMap(r._document.data.value.mapValue.fields,"previous")),i.push(r.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function nb(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return L(61501,{type:n})}}bn._jsonSchemaVersion="firestore/querySnapshot/1.0",bn._jsonSchema={type:le("string",bn._jsonSchemaVersion),bundleSource:le("string","QuerySnapshot"),bundleName:le("string"),bundle:le("string")};class sb extends eb{constructor(e){super(),this.firestore=e}convertBytes(e){return new De(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new ge(this.firestore,null,t)}}function un(n){n=Mi(n,gr);const e=Mi(n.firestore,Ua),t=ja(e),s=new sb(e);return ZI(n._query),UI(t,n._query).then((i=>new bn(e,s,n,i)))}function ib(n,e){return(function(s,i){const r=new Dt;return s.asyncQueue.enqueueAndForget((async()=>kI(await FI(s),i,r))),r.promise})(ja(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rb{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=GI(e)}set(e,t,s){this._verifyNotCommitted();const i=ao(e,this._firestore),r=tb(i.converter,t,s),a=KI(this._dataReader,"WriteBatch.set",i._key,r,i.converter!==null,s);return this._mutations.push(a.toMutation(i._key,We.none())),this}update(e,t,s,...i){this._verifyNotCommitted();const r=ao(e,this._firestore);let a;return a=typeof(t=ye(t))=="string"||t instanceof yr?JI(this._dataReader,"WriteBatch.update",r._key,t,s,i):QI(this._dataReader,"WriteBatch.update",r._key,t),this._mutations.push(a.toMutation(r._key,We.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=ao(e,this._firestore);return this._mutations=this._mutations.concat(new Ta(t._key,We.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new O(R.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function ao(n,e){if((n=ye(n)).firestore!==e)throw new O(R.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function os(n){return ja(n=Mi(n,Ua)),new rb(n,(e=>ib(n,e)))}(function(e,t=!0){(function(i){Ln=i})(xn),An(new Xt("firestore",((s,{instanceIdentifier:i,options:r})=>{const a=s.getProvider("app").getImmediate(),l=new Ua(new Ww(s.getProvider("auth-internal")),new Kw(a,s.getProvider("app-check-internal")),(function(d,m){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new O(R.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ts(d.options.projectId,m)})(a,i),a);return r=Object.assign({useFetchStreams:t},r),l._setSettings(r),l}),"PUBLIC").setMultipleInstances(!0)),Ct(Ch,Nh,e),Ct(Ch,Nh,"esm2017")})();let lo;function Ce(){return lo||(lo=$I($u())),lo}const ho=n=>Object.fromEntries(Object.entries(n).filter(([,e])=>e!==void 0));class vr{uid;constructor(e){this.uid=e}path(...e){return["users",this.uid,...e].join("/")}async listBooks(){return(await un(cn(Ce(),this.path("books")))).docs.map(t=>{const s=t.data();return[t.id,{title:s.title,author:s.author??null,pages:s.pages??null,textSha1:s.textSha1??null,updatedAt:s.updatedAt}]})}async putBook(e,t){const s=os(Ce());s.set(Tt(Ce(),this.path("books",e)),ho(t)),await s.commit()}async listPositions(){return(await un(cn(Ce(),this.path("positions")))).docs.map(t=>{const s=t.data();return[t.id,{pos:s.pos,textSha1:s.textSha1,before:s.before,updatedAt:s.updatedAt,deviceId:s.deviceId}]})}async putPosition(e,t){const s=os(Ce());s.set(Tt(Ce(),this.path("positions",e)),ho(t)),await s.commit()}async listSessions(){return(await un(cn(Ce(),this.path("sessions")))).docs.map(t=>[t.id,t.data()])}async getAggregates(e){const t=await un(cn(Ce(),this.path("sessions",e,"aggregates")));return t.empty?null:Object.fromEntries(t.docs.map(s=>[s.id,s.data().data.toUint8Array()]))}async deleteAll(){const e=Ce(),t=[],s=async(...i)=>(await un(cn(e,this.path(...i)))).docs.map(r=>r.ref);t.push(...await s("books"),...await s("positions"));for(const i of await s("texts"))t.push(...await s("texts",i.id,"chunks"),i);for(const i of await s("sessions"))t.push(...await s("sessions",i.id,"keys"),...await s("sessions",i.id,"aggregates"),i);for(let i=0;i<t.length;i+=400){const r=os(e);for(const a of t.slice(i,i+400))r.delete(a);await r.commit()}return t.length}async deleteBook(e,t){const s=Ce(),i=[];for(const r of t){for(const a of["keys","aggregates"])i.push(...(await un(cn(s,this.path("sessions",r,a)))).docs.map(l=>l.ref));i.push(Tt(s,this.path("sessions",r)))}i.push(Tt(s,this.path("positions",e)),Tt(s,this.path("books",e)));for(let r=0;r<i.length;r+=400){const a=os(s);for(const l of i.slice(r,r+400))a.delete(l);await a.commit()}}async putSession(e,t,s,i){const r=os(Ce());r.set(Tt(Ce(),this.path("sessions",e)),ho(t));for(const a of Yi)r.set(Tt(Ce(),this.path("sessions",e,"aggregates",a)),{data:De.fromUint8Array(s[a])});for(const a of i)r.set(Tt(Ce(),this.path("sessions",e,"keys",String(Math.floor(a.from/Uc)).padStart(6,"0"))),{from:a.from,count:a.count,data:De.fromUint8Array(a.data)});await r.commit()}}const kc="0.1.0";class ob{uid=null;error=null;sent=0;closed=!1;tzOffset=0;queue=Promise.resolve();store;session;meta;constructor(e,t,s){this.store=e,this.session=t,this.meta=s}flush(e=!1){return this.queue=this.queue.then(()=>this.closed?void 0:this.run(e)).catch(t=>{this.error=String(t)}),this.queue}async run(e){const t=this.session;if(!t.events.length||t.firstWall===null)return;const s=await this.store.deviceId();this.uid===null&&(this.uid=zc(t.firstWall),this.tzOffset=0-new Date(t.firstWall*1e3).getTimezoneOffset()*60);const i=t.events.slice(this.sent);i.length&&await this.store.appendEvents(this.uid,this.sent,i),this.sent+=i.length;const r={uid:this.uid,startedAt:t.firstWall,endedAt:Date.now()/1e3,tzOffset:this.tzOffset,startPos:t.startPos,endPos:t.pos,activeSeconds:t.active,keystrokes:t.keystrokes,correct:t.correct,errors:t.errors,backspaces:t.backspaces,uncorrected:t.uncorrected,finished:t.done,bookId:this.meta.bookId,textSha1:this.meta.textSha1,textLength:this.meta.textLength,deviceId:s,version:kc,termCols:this.meta.termCols,termRows:this.meta.termRows,client:`tuitype-web ${kc}`,aggregates:e?qc(Bc(t.events,t.firstWall,this.tzOffset)):null,synced:!1,remote:!1};await this.store.putSession(r),this.closed=e}close(){return this.flush(!0)}}async function ab(n){let e=0;for(const t of await n.sessions()){if(t.remote||t.aggregates)continue;const s=await n.events(t.uid);s.length&&(await n.putSession({...t,aggregates:qc(Bc(s,t.startedAt,t.tzOffset))}),e+=1)}return e}function ze(n){return new Promise((e,t)=>{let s;n.onsuccess=()=>{s=n.result},n.onerror=()=>t(n.error);const i=n.transaction;if(!i){t(new Error("IndexedDB request has no transaction"));return}i.oncomplete=()=>e(s),i.onabort=()=>t(i.error??new Error("IndexedDB transaction aborted"))})}class za{db;constructor(e){this.db=e}static open(e="tuitype",t=indexedDB){return new Promise((s,i)=>{const r=t.open(e,1);r.onupgradeneeded=()=>{const a=r.result;a.createObjectStore("meta"),a.createObjectStore("books",{keyPath:"id"}),a.createObjectStore("positions",{keyPath:"bookId"}),a.createObjectStore("texts",{keyPath:"sha1"}),a.createObjectStore("sessions",{keyPath:"uid"}),a.createObjectStore("events",{keyPath:["uid","from"]})},r.onsuccess=()=>s(new za(r.result)),r.onerror=()=>i(r.error)})}close(){this.db.close()}store(e,t="readonly"){return this.db.transaction(e,t).objectStore(e)}get(e,t){return ze(this.store(e).get(t))}all(e){return ze(this.store(e).getAll())}put(e,t,s){return ze(this.store(e,"readwrite").put(t,s))}async deviceId(){const e=await this.get("meta","deviceId");if(e)return e;const t=crypto.randomUUID();return await this.put("meta",t,"deviceId"),t}getMeta(e){return this.get("meta",e)}setMeta(e,t){return this.put("meta",t,e)}getBook(e){return this.get("books",e)}books(){return this.all("books")}putBook(e){return this.put("books",e)}async deleteBook(e){await ze(this.store("books","readwrite").delete(e))}async bookForText(e,t){const s=(await this.books()).filter(r=>r.textSha1===e).sort((r,a)=>a.updatedAt-r.updatedAt)[0];if(s)return s;const i={id:zc(),title:t,author:null,pages:null,textSha1:e,updatedAt:Date.now()/1e3};return await this.putBook(i),i}getPosition(e){return this.get("positions",e)}positions(){return this.all("positions")}putPosition(e){return this.put("positions",e)}getText(e){return this.get("texts",e)}texts(){return this.all("texts")}putText(e){return this.put("texts",e)}getSession(e){return this.get("sessions",e)}sessions(){return this.all("sessions")}putSession(e){return this.put("sessions",e)}appendEvents(e,t,s){return this.put("events",{uid:e,from:t,events:s})}async events(e){const t=IDBKeyRange.bound([e,0],[e,Number.MAX_SAFE_INTEGER]);return(await ze(this.store("events").getAll(t))).sort((i,r)=>i.from-r.from).flatMap(i=>i.events)}async removeBook(e){const t=await this.getBook(e);for(const i of await this.sessions())i.bookId===e&&(await ze(this.store("events","readwrite").delete(IDBKeyRange.bound([i.uid,0],[i.uid,Number.MAX_SAFE_INTEGER]))),await ze(this.store("sessions","readwrite").delete(i.uid)));await ze(this.store("positions","readwrite").delete(e)),await this.deleteBook(e);const s=t?.textSha1;s&&!(await this.books()).some(i=>i.textSha1===s)&&await ze(this.store("texts","readwrite").delete(s))}async resetSyncState(){for(const e of await this.books())await this.putBook({...e,syncedVersion:void 0});for(const e of await this.positions())await this.putPosition({...e,syncedVersion:void 0});for(const e of await this.sessions())e.remote||await this.putSession({...e,synced:!1})}async renameBook(e,t){const s=await this.getBook(e);if(!s)return;await this.putBook({...s,id:t}),await this.deleteBook(e);const i=await this.getPosition(e);i&&(await ze(this.store("positions","readwrite").delete(e)),await this.putPosition({...i,bookId:t}));for(const r of await this.sessions())r.bookId===e&&await this.putSession({...r,bookId:t})}}function lb(n,e,t=()=>{}){const s=document.createElement("div");s.className="account";const i=document.createElement("button");i.type="button",i.className="toggle",i.textContent="account",i.setAttribute("aria-expanded","false");const r=_=>{s.classList.toggle("open",_),i.setAttribute("aria-expanded",String(_))};i.onclick=()=>r(!s.classList.contains("open"));const a=document.createElement("div");a.className="items";const l=document.createElement("span");l.id="sync-status";let c=null;s.append(i,a),n.append(s);const d=()=>{n.classList.remove("compact"),n.scrollWidth>n.clientWidth?n.classList.add("compact"):r(!1)},m=()=>{const _=document.createElement("span");return _.className="sep",_.textContent=" · ",_},g=(_,A)=>{a.replaceChildren();const P=document.createElement("button");if(P.type="button",_){const V=document.createElement("span");V.id="account-name",V.textContent=_.email??_.name??_.uid,P.id="sign-out",P.textContent="sign out",P.onclick=()=>void $w();const C=document.createElement("button");C.type="button",C.id="delete-cloud",C.textContent="delete cloud data",C.onclick=()=>{confirm(`Delete everything you have in the cloud (books, positions, sessions, key presses)?
Data on this device stays.`)&&t()},a.append(l,m(),V,m(),C,m(),P)}else if(P.id="sign-in",P.textContent="sign in with Google",P.onclick=async()=>{const V=await jw();V&&g(null,V)},a.append(P),A){const V=document.createElement("span");V.className="msg",V.textContent=` (${A})`,a.append(V)}d()};return g(null),Bw(_=>{c=_,g(_),e(_)}),window.addEventListener("resize",d),document.fonts?.ready.then(d),document.addEventListener("click",_=>{s.contains(_.target)||r(!1)}),{setStatus:_=>{l.textContent=c?_:"",d()}}}const co=(n,e,t="",s="text")=>`<label>${n} <input id="${e}" type="${s}" value="${t.replace(/"/g,"&quot;")}" ${s==="number"?'min="1"':""}></label>`;class hb{el=document.createElement("div");store;hooks;constructor(e,t,s){this.store=t,this.hooks=s,this.el.className="library hidden",this.el.setAttribute("role","dialog"),e.append(this.el)}get visible(){return!this.el.classList.contains("hidden")}hide(){this.el.classList.add("hidden"),this.hooks.close()}async show(){this.el.classList.remove("hidden"),await zm(this.store).catch(()=>0);const e=(await this.store.books()).sort((c,d)=>c.title.localeCompare(d.title)),t=new Map((await this.store.texts()).map(c=>[c.sha1,Array.from(c.text).length])),s=new Map((await this.store.positions()).map(c=>[c.bookId,c.pos])),i=await this.store.sessions(),r=e.map(c=>{const d=c.textSha1?t.get(c.textSha1):void 0,m=Wc(i.filter(V=>V.bookId===c.id)),g=d?Sm(s.get(c.id)??0,d,!!m):null,_=d?g===null?"":`${g}%`:"no text here",A=m?` · <span class="done">done ${new Date((m.startedAt+m.tzOffset)*1e3).toISOString().slice(0,10)}: ${cb(m)}</span>`:"",P=c.id===this.hooks.currentBookId()?"▸ ":"  ";return`<div class="book" data-id="${c.id}">${P}<button class="open" ${d?"":"disabled"}>${ui(c.title)}</button> <span class="dim">${ui(c.author??"")}${c.pages?` · ${c.pages} pages`:""}${[_].filter(Boolean).map(V=>` · ${V}`).join("")}</span>${A} <button class="edit">details</button></div>`}).join(""),a=new Set(e.filter(c=>c.textSha1&&t.has(c.textSha1)).map(c=>c.textSha1)),l=vo.map((c,d)=>a.has(c.sha1)?"":`<button class="example" data-i="${d}">${ui(c.title)} (${ui(c.author)})</button> `).join("");this.el.innerHTML=`<div class="box"><h2>Books</h2>${r||"<p>No books yet.</p>"}
      ${l?`<p class="dim">Add an example text, public domain: ${l}</p>`:""}
      <p><label>Add a text file (.txt) <input id="file" type="file" accept=".txt,text/plain"></label></p>
      <div id="form"></div><p><button id="close">close</button></p></div>`,this.el.querySelector("#close").addEventListener("click",()=>this.hide()),this.el.querySelector("#file").addEventListener("change",c=>void this.chosen(c));for(const c of this.el.querySelectorAll(".example"))c.addEventListener("click",async()=>{c.disabled=!0;try{await Wm(this.store,vo[Number(c.dataset.i)])}catch(d){this.el.querySelector("#form").textContent=String(d);return}await this.show()});for(const c of this.el.querySelectorAll(".book")){const d=e.find(m=>m.id===c.dataset.id);c.querySelector(".open").addEventListener("click",()=>{this.el.classList.add("hidden"),this.hooks.open(d)}),c.querySelector(".edit").addEventListener("click",()=>this.form(d,null))}}async chosen(e){const t=e.target.files?.[0];t&&this.form(null,{name:t.name.replace(/\.[^.]*$/,""),raw:await t.text()})}form(e,t){const s=this.el.querySelector("#form");s.innerHTML=`<h3>${t?"New text":"Details"}</h3>${co("Title","f-title",e?.title??t?.name??"")}
      ${co("Author","f-author",e?.author??"")} ${co("Pages","f-pages",e?.pages?String(e.pages):"","number")}
      <button id="f-save">save</button> ${e?'<button id="f-delete">delete book</button>':""} <span id="f-error"></span>`,s.querySelector("#f-delete")?.addEventListener("click",async()=>{if(!(!e||!confirm(`Delete "${e.title}" with its position and statistics? This cannot be undone.`)))try{await this.hooks.remove(e),await this.show()}catch(i){s.querySelector("#f-error").textContent=String(i instanceof Error?i.message:i)}}),s.querySelector("#f-save").addEventListener("click",async()=>{const i=l=>s.querySelector(l).value.trim(),r=Number(i("#f-pages")),a={title:i("#f-title")||e?.title||t?.name||"Untitled",author:i("#f-author")||null,pages:Number.isInteger(r)&&r>0?r:null};try{t?await Xo(this.store,t.raw,a.title,a.author,a.pages):await Km(this.store,e.id,a),await this.show()}catch(l){s.querySelector("#f-error").textContent=String(l instanceof Error?l.message:l)}})}}function cb(n){const e=n.activeSeconds>=1?`${Math.round(n.keystrokes/5/(n.activeSeconds/60))} wpm, `:"",t=n.keystrokes?`${Math.round(100*n.correct/n.keystrokes)}%, `:"",s=Math.floor(n.activeSeconds);return`${e}${t}${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}, ${n.keystrokes} chars`}function ui(n){return n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}class ub{el=document.createElement("div");store;hooks;constructor(e,t,s){this.store=t,this.hooks=s,this.el.className="library options hidden",this.el.setAttribute("role","dialog"),e.append(this.el)}get visible(){return!this.el.classList.contains("hidden")}hide(){this.el.classList.add("hidden"),this.hooks.close()}async show(){this.el.classList.remove("hidden");let e=await Kc(this.store);this.el.innerHTML=`<div class="box"><h2>Options</h2>
      <p><label><input id="o-german-free" type="checkbox" ${e.germanFree?"checked":""}> German-keyboard-free mode</label></p>
      <p class="dim">Accepts a for ä, o for ö, u for ü (and capitals), s for ß. Saved in this browser only.</p>
      <p><label><input id="o-live-panel" type="checkbox" ${e.livePanel?"checked":""}> Live stats panel at the top (chars, speed, accuracy)</label></p>
      <p class="dim">Characters typed, speed and accuracy, updated as you type. Saved in this browser only.</p>
      <p><button id="o-close">close</button></p></div>`,this.el.querySelector("#o-close").addEventListener("click",()=>this.hide());for(const[t,s]of[["#o-german-free","germanFree"],["#o-live-panel","livePanel"]])this.el.querySelector(t).addEventListener("change",async i=>{e={...e,[s]:i.target.checked},await Qm(this.store,e),this.hooks.changed(e)})}}const Sc=80,db=14,fb=3,mb=25,pb="↵";class gb{text;session;live;layout;top=0;width=Sc;height=1;textTop=0;panel=!1;livePanel;grid;sinceSave=0;germanFree;constructor(e,t,s,i=!1,r=!1){this.text=e,this.germanFree=i,this.livePanel=r,this.session=new Yl(e,t),this.session.germanFree=i,this.live=new Zl(this.session),this.grid=s,this.resize(s)}newSession(e=this.session.done?0:this.session.pos){this.session=new Yl(this.text,e),this.session.germanFree=this.germanFree,this.live=new Zl(this.session),this.sinceSave=0,this.top=this.layout.initialTop(e,this.height)}setGermanFree(e){this.germanFree=e,this.session.germanFree=e}setLivePanel(e){this.livePanel=e,this.resize(this.grid)}resize(e){this.grid=e,this.panel=this.livePanel&&e.rows>=db,this.textTop=this.panel?fb:0,this.height=Math.max(e.rows-2-this.textTop,1),this.width=Math.max(Math.min(e.cols-4,Sc),1),this.layout=new Lm(this.text,this.width),this.top=this.layout.initialTop(this.session.pos,this.height)}visible(){return this.layout.lines.slice(this.top,this.top+this.height)}press(e,t){const s=this.session;let i;if(e==="Escape")return{action:"quit",scrolled:!1};if(e==="Backspace")s.backspace(t),i="backspace";else{if(s.done)return{action:"ignored",scrolled:!1};if(e==="Enter")s.type(`
`,t),i="type";else if(Array.from(e).length===1&&e>=" "&&!(e>=""&&e<=""))s.type(e,t),i="type";else return{action:"ignored",scrolled:!1}}this.sinceSave+=1;const r=this.top;return this.top=this.layout.scroll(this.top,s.pos,this.height),{action:i,scrolled:this.top!==r}}shouldSave(){return this.sinceSave<mb?!1:(this.sinceSave=0,!0)}statusText(e){const t=this.session,s=Math.floor(100*t.pos/Math.max(t.text.length,1));return t.done?"Finished! Esc to stop, Backspace to go back":`${e}  ${s}%  Esc to stop`}panelLines(){const e=this.live.view,t=Math.floor(e.active/60),s=Math.floor(e.active%60),i=`${e.paused?"paused":`${Math.round(e.wpm).toString().padStart(4)} wpm`}   avg ${Math.round(e.avg)}   best ${Math.round(this.live.best)}   ${Math.round(e.accuracy)}%`,r=`chars ${e.chars}   streak ${e.streak}   errors ${e.errors}   backspaces ${e.backspaces}   typing ${t}:${String(s).padStart(2,"0")}`;return[i,r]}}const uo="▁▂▃▄▅▆▇█";function gf(n,e){if(!n.length)return"";const t=e??(Math.max(...n)||1);return n.map(s=>uo[Math.min(Math.floor(s/t*(uo.length-1)+.5),uo.length-1)]).join("")}const fo=30,Rc=15,Pc=3,Cc=10,yb=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],as=n=>n.aggregates;function $e(n,e=0){if(!Number.isFinite(n))return n;const t=10**e,s=n*t,a=(n.toFixed(Math.min(e+40,100)).split(".")[1]??"").slice(e);if(/^50*$/.test(a)){const c=Math.floor(s);return(c%2===0?c:c+1)/t}return Number(n.toFixed(e))}const Le=(n,e)=>e?$e(100*n/e,1):null,je=(n,e)=>e&&e>=1?$e(n/5/(e/60),1):null,ls=n=>{const e=Math.trunc(n||0);return`${Math.floor(e/3600)}:${String(Math.floor(e%3600/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`},di=n=>n===" "?"space":n===`
`?"enter":n===null?"-":n,mo=(n,e)=>Math.floor((n+e)/86400),Nc=n=>new Date(n*864e5).toISOString().slice(0,10),wb=n=>((n+3)%7+7)%7,hs=(n,e,t=!1)=>new Date(Math.floor(n+e)*1e3).toISOString().slice(0,t?10:16).replace("T"," ");function _b(n,e){const t=[...new Set(n)].sort((a,l)=>a-l);let s=0,i=0,r=null;for(const a of t)i=r!==null&&a-r===1?i+1:1,s=Math.max(s,i),r=a;return[r!==null&&e-r<=1?i:0,s]}const Oe=n=>n.reduce((e,t)=>e+t,0),Ge=(n,e)=>n<e?-1:n>e?1:0;class vb{sessions;books;today;constructor(e,t,s){this.books=t,this.today=s.today,this.sessions=e.filter(i=>(s.since===void 0||i.startedAt>=s.since)&&(s.bookId===void 0||i.bookId===s.bookId))}totals(e){const t=new Map;for(const s of this.sessions)for(const i of as(s)?.[e]??[]){const r=t.get(i[0])??[0,0,0,0];r[0]+=i[1],r[1]+=i[2],r[2]+=i[3],r[3]+=i[4],t.set(i[0],r)}return t}flow(){const e=Object.fromEntries(_o.map(t=>[t,0]));for(const t of this.sessions){const s=as(t)?.flow;if(s)for(const i of _o)e[i]=i==="longest_clean_run"||i==="peak_burst_wpm"?Math.max(e[i],s[i]):e[i]+s[i]}return e}percentile(e){const t=new Map;for(const l of this.sessions)for(const[c,d]of as(l)?.intervals??[])t.set(c,(t.get(c)??0)+d);const s=[...t].sort((l,c)=>l[0]-c[0]),i=Oe(s.map(l=>l[1]));if(!i)return null;const r=Math.trunc((i-1)*e);let a=0;for(const[l,c]of s)if(a+=c,a>r)return l*Fc;return null}overview(){const e=this.sessions,t=e.length,s=Oe(e.map(D=>D.keystrokes)),i=Oe(e.map(D=>D.correct)),r=Oe(e.map(D=>D.activeSeconds)),a=Oe(e.map(D=>D.uncorrected)),l=Oe(e.map(D=>D.backspaces)),c=t?[...e].sort((D,$)=>D.startedAt-$.startedAt||Ge(D.uid,$.uid))[0]:null,d=t?[...e].sort((D,$)=>$.endedAt-D.endedAt||Ge(D.uid,$.uid))[0]:null,m=e.map(D=>mo(D.startedAt,D.tzOffset)),[g,_]=_b(m,this.today);let A=null;for(const D of e)if(D.activeSeconds>=30&&D.keystrokes>=50){const $=D.keystrokes/5/(D.activeSeconds/60);(A===null||$>A)&&(A=$)}const P=new Map;e.forEach((D,$)=>{const _e=P.get(m[$])??[0,0];_e[0]+=D.keystrokes,_e[1]+=D.activeSeconds,P.set(m[$],_e)});const V=[...P].sort((D,$)=>D[0]-$[0]).slice(-30).map(([,[D,$]])=>je(D,$)||0),C=this.flow(),W=C.peak_burst_wpm,j=[["sessions",t],["completed texts",e.filter(D=>D.finished).length],["first session",c?hs(c.startedAt,c.tzOffset):null],["last session",d?hs(d.endedAt,d.tzOffset):null],["days practiced",new Set(m).size],["current streak (days)",g],["longest streak (days)",_],["time in app",ls(Oe(e.map(D=>D.endedAt-D.startedAt)))],["typing time",ls(r)],["keystrokes",s],["words typed (keys/5)",lt(s/5)],["accuracy %",Le(i,s)],["mistakes",Oe(e.map(D=>D.errors))],["left uncorrected",a],["backspaces",l],["backspaces per 100 keys",s?$e(100*l/s,1):null],["gross wpm",je(s,r)],["net wpm",je(Math.max(s-a,0),r)],["best session wpm",A?$e(A,1):null],[`peak ${mi}-key burst wpm`,W?$e(W,1):null],["daily wpm trend (last 30 days)",gf(V)],["median key interval ms",this.percentile(.5)],["90th percentile interval ms",this.percentile(.9)],["hesitations (1-5 s gaps)",C.hesitations],["pauses (over 5 s)",C.breaks],["longest error-free run (keys)",C.longest_clean_run]];return{name:"overview",title:"Overview",columns:["metric","value"],rows:j}}mistakes(){const e=this.flow(),t=e.backspace_runs,s=[["mistakes",Oe(this.sessions.map(i=>i.errors))],["mistakes later corrected (retypes)",e.fixed],["backspace runs",t],["runs that fixed a mistake",e.runs_fixing_error],["runs that erased only correct text",e.needless_runs],["average backspace run (chars)",t?$e(e.run_chars/t,1):null],["chars typed after a mistake before noticing",e.overshoot_n?$e(e.overshoot_sum/e.overshoot_n,1):null],["mean time to notice a mistake (s)",e.notice_n?$e(e.notice_ms_sum/e.notice_n/1e3,2):null]];return{name:"mistakes",title:"How mistakes are handled",columns:["metric","value"],rows:s}}days(){const e=new Map;for(const s of this.sessions){const i=mo(s.startedAt,s.tzOffset),r=e.get(i)??[0,0,0,0,0];r[0]+=1,r[1]+=s.activeSeconds,r[2]+=s.keystrokes,r[3]+=s.correct,r[4]+=s.uncorrected,e.set(i,r)}const t=[...e].sort((s,i)=>s[0]-i[0]).slice(-14).map(([s,[i,r,a,l,c]])=>[Nc(s),i,$e(r/60,1),a,je(a,r),je(Math.max(a-c,0),r),Le(l,a)]);return{name:"days",title:"Last 14 days",columns:["date","sessions","typing min","keys","gross wpm","net wpm","accuracy %"],rows:t}}weeks(){const e=new Map;for(const s of this.sessions){const i=mo(s.startedAt,s.tzOffset),r=i-wb(i),a=e.get(r)??[0,0,0,0];a[0]+=1,a[1]+=s.activeSeconds,a[2]+=s.keystrokes,a[3]+=s.correct,e.set(r,a)}const t=[...e].sort((s,i)=>s[0]-i[0]).slice(-12).map(([s,[i,r,a,l]])=>[`week of ${Nc(s)}`,i,$e(r/60,1),a,je(a,r),Le(l,a)]);return{name:"weeks",title:"Last 12 weeks",columns:["week","sessions","typing min","keys","gross wpm","accuracy %"],rows:t}}byTime(e,t,s,i,r){const a=new Map;for(const c of this.sessions)for(const d of as(c)?.buckets??[]){const m=a.get(d[i])??[0,0,0];m[0]+=d[2],m[1]+=d[3],m[2]+=d[4],a.set(d[i],m)}const l=[...a].sort((c,d)=>c[0]-d[0]).map(([c,[d,m,g]])=>[r(c),d,je(d,g/1e3),Le(d-m,d)]);return{name:e,title:t,columns:[s,"keys","gross wpm","accuracy %"],rows:l}}hours(){return this.byTime("hours","By hour of day (local time)","hour",1,e=>`${String(e).padStart(2,"0")}:00`)}weekdays(){return this.byTime("weekdays","By weekday","weekday",0,e=>`${e+1} ${yb[e]}`)}ranked(e,t,s,i=r=>!0){return[...e].filter(([,r])=>r[0]>=t&&i(r)).sort((r,a)=>{const l=s(r[1]),c=s(a[1]);for(let d=0;d<l.length;d++)if(l[d]!==c[d])return c[d]-l[d];return Ge(r[0],a[0])}).slice(0,Cc)}keysTable(e,t,s){const i=this.ranked(this.totals("chars"),fo,s).map(([r,[a,l,c,d]])=>[di(r),a,l,Le(l,a),c?lt(d/c):null]);return{name:e,title:t,columns:["key","times","mistakes","mistake %","mean ms"],rows:i}}slow_keys(){return this.keysTable("slow_keys",`Slowest keys (at least ${fo} presses)`,e=>[e[2]?e[3]/e[2]:-1/0])}error_keys(){return this.keysTable("error_keys",`Most mistyped keys (at least ${fo} presses)`,e=>[e[1]/e[0]])}char_accuracy(){const e=[...this.totals("chars")].sort((t,s)=>s[1][0]-t[1][0]||Ge(t[0],s[0])).map(([t,[s,i,r,a]])=>[di(t),s,i,Le(s-i,s),r?lt(a/r):null]);return{name:"char_accuracy",title:"Accuracy per character",columns:["key","times","mistakes","accuracy %","mean ms"],rows:e}}confusions(){const e=new Map;for(const s of this.sessions)for(const[i,r,a]of as(s)?.confusions??[]){const l=JSON.stringify([i,r]);e.set(l,(e.get(l)??0)+a)}const t=[...e].map(([s,i])=>({k:JSON.parse(s),n:i})).sort((s,i)=>i.n-s.n||Ge(s.k[0],i.k[0])||Ge(s.k[1],i.k[1])).slice(0,Cc*2).map(({k:s,n:i})=>[di(s[0]),di(s[1]),i]);return{name:"confusions",title:"Most common mix-ups",columns:["wanted","typed","times"],rows:t}}bigramTable(e,t,s){const i=this.ranked(this.totals("bigrams"),Rc,s).map(([r,[a,l,c,d]])=>[r.replaceAll(" ","␣").replaceAll(`
`,"↵"),a,l,Le(l,a),c?lt(d/c):null]);return{name:e,title:t,columns:["pair","times","mistakes","mistake %","mean ms"],rows:i}}slow_bigrams(){return this.bigramTable("slow_bigrams",`Slowest letter pairs (at least ${Rc} times)`,e=>[e[2]?e[3]/e[2]:-1/0])}error_bigrams(){return this.bigramTable("error_bigrams","Most mistyped letter pairs",e=>[e[1]/e[0],e[0]])}wordTable(e,t,s){const i=this.ranked(this.totals("words"),Pc,s,r=>r[2]>0).map(([r,[a,l,c,d]])=>[r,a,l,Le(l,a),lt(d/c)]);return{name:e,title:t,columns:["word","times","with mistake","mistake %","ms per letter"],rows:i}}slow_words(){return this.wordTable("slow_words",`Slowest words (at least ${Pc} times)`,e=>[e[3]/e[2]])}missed_words(){return this.wordTable("missed_words","Most mistyped words",e=>[e[1]/e[0],e[0]])}booksTable(){const e=this.books.map(t=>{const s=this.sessions.filter(A=>A.bookId===t.id),i=s.length?Math.max(...s.map(A=>A.textLength)):null,r=s.length?s.reduce((A,P)=>P.startedAt>A.startedAt||P.startedAt===A.startedAt&&Ge(P.uid,A.uid)>0?P:A):null,a=s.length?Oe(s.map(A=>Math.max(A.endPos-A.startPos,0))):null,l=s.length?Oe(s.map(A=>A.activeSeconds)):null,c=s.length?Oe(s.map(A=>A.keystrokes)):null,d=s.length?Oe(s.map(A=>A.correct)):null,m=s.length?Math.max(...s.map(A=>A.startedAt+A.tzOffset)):null,g=Wc(s),_=i&&!r?.finished?Le(r?.endPos||0,i):null;return{sort:m,title:t.title,id:t.id,row:[t.title,t.author,t.pages,_,t.pages&&i?$e(t.pages*(a||0)/i,1):null,s.length,ls(l),je(c||0,l),Le(d||0,c),s.filter(A=>A.finished).length,m?hs(m,0,!0):null,g?hs(g.startedAt+g.tzOffset,0,!0):null,g?je(g.keystrokes,g.activeSeconds):null,g?Le(g.correct,g.keystrokes):null,g?ls(g.activeSeconds):null,g?g.keystrokes:null]}}).sort((t,s)=>(s.sort??-1/0)-(t.sort??-1/0)||Ge(t.title,s.title)||Ge(t.id,s.id)).map(t=>t.row);return{name:"books",title:"Books",columns:["title","author","pages","progress %","pages typed","sessions","typing","gross wpm","accuracy %","completed","last","done on","done wpm","done acc %","done time","done chars"],rows:e}}sessionsTable(){const e=s=>this.books.find(i=>i.id===s.bookId)?.title??s.textSha1.slice(0,8),t=[...this.sessions].sort((s,i)=>i.startedAt-s.startedAt||Ge(i.uid,s.uid)).slice(0,15).map(s=>[hs(s.startedAt,s.tzOffset),e(s),ls(s.activeSeconds),s.keystrokes,je(s.keystrokes,s.activeSeconds),je(Math.max(s.keystrokes-s.uncorrected,0),s.activeSeconds),Le(s.correct,s.keystrokes),s.errors,s.backspaces]);return{name:"sessions",title:"Latest sessions",columns:["started","text","typing","keys","gross wpm","net wpm","accuracy %","mistakes","backspaces"],rows:t}}all(){return[this.overview(),this.mistakes(),this.days(),this.weeks(),this.hours(),this.weekdays(),this.slow_keys(),this.error_keys(),this.char_accuracy(),this.confusions(),this.slow_bigrams(),this.error_bigrams(),this.slow_words(),this.missed_words(),this.booksTable(),this.sessionsTable()]}}const Vc=[["all time",void 0],["last 30 days",30],["last 7 days",7]],Ib=n=>n===null?"-":typeof n=="number"&&!Number.isInteger(n)?n.toFixed(1):String(n),bb=(n,e)=>n&&e.some(t=>t.id===n)?n:"",gn=n=>n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Tb(n){if(!n.rows.length)return`<h3>${gn(n.title)}</h3><p class="dim">(no data yet)</p>`;const e=n.columns.map((i,r)=>n.rows.every(a=>typeof a[r]=="number"||a[r]===null)),t=n.columns.map((i,r)=>`<th class="${e[r]?"num":""}">${gn(i)}</th>`).join(""),s=n.rows.map(i=>`<tr>${i.map((r,a)=>`<td class="${e[a]?"num":""}">${gn(Ib(r))}</td>`).join("")}</tr>`).join("");return`<h3>${gn(n.title)}</h3><table data-name="${n.name}"><thead><tr>${t}</tr></thead><tbody>${s}</tbody></table>`}class Eb{el=document.createElement("div");store;hooks;range=0;constructor(e,t,s){this.store=t,this.hooks=s,this.el.className="library stats hidden",this.el.setAttribute("role","dialog"),e.append(this.el)}get visible(){return!this.el.classList.contains("hidden")}hide(){this.el.classList.add("hidden"),this.hooks.close()}async show(){this.el.classList.remove("hidden");const e=(await this.store.books()).sort((m,g)=>m.title.localeCompare(g.title)),t=(await this.store.sessions()).filter(m=>m.aggregates),s=await this.store.getMeta("statsBookId"),i=bb(s,e);s&&!i&&await this.store.setMeta("statsBookId","");const r=Vc[this.range][1],a=Date.now()/1e3,l=Math.floor((a-new Date().getTimezoneOffset()*60)/86400),c=new vb(t,e,{today:l,since:r?a-r*86400:void 0,bookId:i||void 0}),d=(m,g)=>m.map(([_,A])=>`<option value="${gn(_)}" ${_===g?"selected":""}>${gn(A)}</option>`).join("");this.el.innerHTML=`<div class="box wide"><h2>Statistics</h2>
      <p><label>Book <select id="s-book">${d([["","all books"],...e.map(m=>[m.id,m.title])],i)}</select></label>
      <label>Period <select id="s-range">${d(Vc.map(([m],g)=>[String(g),m]),String(this.range))}</select></label>
      <button id="s-close">close</button></p>
      ${c.sessions.length?c.all().map(Tb).join(""):"<p>No sessions yet: type something first.</p>"}</div>`,this.el.querySelector("#s-close").addEventListener("click",()=>this.hide()),this.el.querySelector("#s-book").addEventListener("change",async m=>{await this.store.setMeta("statsBookId",m.target.value),this.visible&&await this.show()}),this.el.querySelector("#s-range").addEventListener("change",m=>{this.range=Number(m.target.value),this.show()})}}const fi=1,Dc={[Oc]:"ok",[En]:"bad",[Mc]:"fixed",[Lc]:"old"};class Ab{root;text=document.createElement("div");panel=document.createElement("div");status=document.createElement("div");overlay=document.createElement("div");probe=document.createElement("span");cells=new Map;charW=10;lineH=24;left=0;title;constructor(e,t){this.root=e,this.title=t,this.probe.id="probe",this.probe.textContent="M".repeat(100),this.text.className="text",this.panel.className="panel",this.status.className="status",this.overlay.className="overlay hidden",e.append(this.probe,this.text,this.panel,this.status,this.overlay)}setTitle(e){this.title=e}measure(){const e=this.probe.getBoundingClientRect();return this.charW=e.width/100||10,this.lineH=e.height||24,{cols:Math.max(Math.floor(this.root.clientWidth/this.charW),1),rows:Math.max(Math.floor(this.root.clientHeight/this.lineH)-fi,1)}}draw(e){const{cols:t,rows:s}=e.grid;this.left=Math.max(Math.floor((t-e.width)/2),0)*this.charW,this.text.style.left=`${this.left}px`,this.text.style.top=`${(fi+e.textTop)*this.lineH}px`,this.text.replaceChildren(),this.cells.clear();for(const i of e.visible()){const r=document.createElement("div");r.className="line";for(let a=i.start;a<i.end;a++){const l=document.createElement("span");this.cells.set(a,l),this.paint(e,a),r.append(l)}this.text.append(r)}this.panel.style.left=`${this.left}px`,this.panel.style.top=`${fi*this.lineH}px`,this.panel.style.width=`${e.width*this.charW}px`,this.panel.classList.toggle("hidden",!e.panel),this.status.style.top=`${(fi+s-1)*this.lineH}px`,this.drawPanel(e),this.status.textContent=e.statusText(this.title)}touch(e,...t){for(const s of t)this.cells.has(s)&&this.paint(e,s);this.status.textContent=e.statusText(this.title)}paint(e,t){const s=this.cells.get(t);if(!s)return;const i=e.session.marks[t],r=e.session.text[t],a=["c"];Dc[i]&&a.push(Dc[i]),i===En&&r===" "&&a.push("space"),t===e.session.pos&&a.push("cursor"),s.className=a.join(" ");const l=r===`
`?pb:r;s.textContent!==l&&(s.textContent=l)}drawPanel(e){const[t,s]=e.panelLines(),i=gf(e.live.history,Math.max(e.live.best,1,...e.live.history)),r=e.width-t.length-3;this.panel.replaceChildren();const a=document.createElement("div");if(a.textContent=t,r>0&&i){const c=document.createElement("span");c.className="dim",c.textContent="   "+i.slice(-r),a.append(c)}const l=document.createElement("div");l.className="dim",l.textContent=s,this.panel.append(a,l)}showOverlay(e){this.overlay.textContent=e??"",this.overlay.classList.toggle("hidden",e===null)}}const ki=()=>performance.now()/1e3,jn=document.getElementById("app"),ie=await za.open();await ab(ie);let tt,Vn="",q,Fs,te="typing",dt=null,po=!1,go=!1,zo=await Kc(ie);const de=new Ab(jn,"tuitype");function Ir(){Fs=new ob(ie,q.session,{bookId:tt.id,textSha1:Vn,textLength:q.session.text.length,termCols:q.grid.cols,termRows:q.grid.rows})}let Qi=0,Ji=Promise.resolve(),xc=0;async function Ga(){let n;do n=Ji,await n;while(Ji!==n);await Rm(ie,{bookId:tt.id,text:q.text,sha1:Vn,pos:q.session.pos,keystrokes:q.session.keystrokes}),Qi=(await ie.getPosition(tt.id))?.updatedAt??0,await ie.setMeta("lastBookId",tt.id)}function Ka(){if(!dt||document.visibilityState!=="visible"||Date.now()-xc<3e3)return;xc=Date.now();const n=new vr(dt),e=async()=>{try{const t=tt.id,s=await Pm(ie,n,t,Qi);if(!s||t!==tt.id)return;Qi=s.updatedAt;const i=Xi(q.text,s,Vn);if(i===q.session.pos)return;te==="typing"&&await Fs.close(),q.newSession(i),de.draw(q),Ir()}catch{}};Ji=Ji.then(e)}async function Go(n){const e=n.textSha1?await ie.getText(n.textSha1):void 0;if(!e)throw new Error(`no text for ${n.title} on this device`);tt=n,Vn=e.sha1;const t=await ie.getPosition(n.id);Qi=t?.updatedAt??0;const s=Xi(e.text,t,Vn);q=new gb(e.text,s,de.measure(),zo.germanFree,zo.livePanel),de.setTitle(n.title),de.draw(q),Ir(),await ie.setMeta("lastBookId",n.id)}async function yf(){const n=await ie.getMeta("lastBookId"),e=n?await ie.getBook(n):void 0;return e?.textSha1&&await ie.getText(e.textSha1)?e:Gm(ie)}await Go(await yf());const wf=new hb(jn,ie,{open:async n=>{await If(),await Go(n),te="typing"},close:()=>{te==="library"&&(te="stopped")},currentBookId:()=>tt.id,remove:async n=>{if(dt){const e=(await ie.sessions()).filter(t=>t.bookId===n.id).map(t=>t.uid);await new vr(dt).deleteBook(n.id,e)}await ie.removeBook(n.id),n.id===tt.id&&await Go(await yf())}}),_f=new Eb(jn,ie,{close:()=>{te==="stats"&&(te="stopped")}}),br=document.createElement("div");br.className="topbar";jn.append(br);const $n=document.createElement("div");$n.className="books-link";const vf=new ub(jn,ie,{changed:n=>{zo=n,q.setGermanFree(n.germanFree),q.setLivePanel(n.livePanel),de.draw(q)},close:()=>{te==="options"&&(te="stopped")}});$n.innerHTML='<button id="books" type="button">books</button> · <button id="stats" type="button">stats</button> · <button id="options" type="button">options</button>';br.append($n);$n.querySelector("#books").addEventListener("click",async()=>{await nn(),te="library",de.showOverlay(null),await wf.show()});$n.querySelector("#stats").addEventListener("click",async()=>{await nn(),te="stats",de.showOverlay(null),await _f.show()});$n.querySelector("#options").addEventListener("click",async()=>{await nn(),te="options",de.showOverlay(null),await vf.show()});async function If(){await Fs.close(),await Ga()}async function nn(){te!=="stopped"&&(te="stopped",await If(),de.showOverlay(q.session.done?`Finished! Your statistics are saved.

Press Enter or click to start the text over.`:`Stopped. Your place is saved.

Press Enter or click to continue.`),Qa())}function bf(){te="typing",de.showOverlay(null),q.newSession(),de.draw(q),Ir()}const Tn=lb(br,n=>{dt=n?.uid??null,Tn.setStatus(n?"signed in":""),n&&Qa()},async()=>{if(dt)try{const n=await new vr(dt).deleteAll();await ie.resetSyncState(),Tn.setStatus(`deleted ${n} documents from the cloud`)}catch(n){Tn.setStatus(`not deleted (${n instanceof Error?n.message:n})`)}});async function Qa(n=0){if(!dt)return;if(po){go=!0;return}po=!0,go=!1;let e=0;Tn.setStatus("syncing…");try{const t=await Em(ie,new vr(dt));if(e=n+t.pulled.sessions+t.pushed.sessions,Tn.setStatus(`synced ${new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}${e?` (${e} sessions)`:""}`),q.session.keystrokes===0&&te==="typing"){const s=Xi(q.text,await ie.getPosition(tt.id),Vn);s!==q.session.pos&&(q.newSession(s),de.draw(q),Ir())}}catch(t){Tn.setStatus(`not synced (${t instanceof Error?t.message:t})`)}finally{po=!1,go&&Qa(e)}}document.addEventListener("keydown",n=>{if(n.isComposing||n.key==="Dead"||n.key==="Process")return;if(te==="library"||te==="stats"||te==="options"){n.key==="Escape"&&{library:wf,stats:_f,options:vf}[te].hide();return}if(te==="stopped"){n.key==="Enter"&&bf(),n.preventDefault();return}if((n.ctrlKey||n.metaKey)&&!n.getModifierState("AltGraph"))return;const e=q.session.pos,{action:t,scrolled:s}=q.press(n.key,ki());if(t!=="ignored"){if(n.preventDefault(),t==="quit"){nn();return}q.live.update(ki()),q.live.refresh(ki()),s?de.draw(q):(de.touch(q,e,q.session.pos),q.panel&&de.drawPanel(q)),q.shouldSave()&&(Ga(),Fs.flush()),t==="type"&&q.session.done&&nn()}});setInterval(()=>{te==="typing"&&q.live.update(ki())&&de.drawPanel(q)},1e3);window.addEventListener("resize",()=>{q.resize(de.measure()),de.draw(q)});document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"){Ka();return}document.visibilityState!=="hidden"||te!=="typing"||(Uw()?(Ga(),Fs.flush()):nn())});window.addEventListener("focus",Ka);window.addEventListener("pageshow",Ka);window.addEventListener("pagehide",()=>{te==="typing"&&nn()});jn.addEventListener("click",n=>{te==="stopped"&&!n.target.closest(".account, .books-link")&&bf()});
