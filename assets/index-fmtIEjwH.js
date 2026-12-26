(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();const qu="\\t\\n\\v\\f\\r \\x1c-\\x1f\\x85\\xa0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000",zt=s=>Array.from(s);function ln(s){const e=Math.floor(s),t=s-e;return t<.5?e:t>.5?e+1:e%2===0?e:e+1}function lu(s,e){const t=Array.from(s),n=Array.from(e);for(let r=0;r<Math.min(t.length,n.length);r++){const i=t[r].codePointAt(0)-n[r].codePointAt(0);if(i)return i}return t.length-n.length}const BB="",Pf="ok",rr="bad",Nf="fixed",Of="old",Nt="back",uu=5,MC=.25,VC={ä:"a",ö:"o",ü:"u",Ä:"A",Ö:"O",Ü:"U",ß:"s"};function GC(s,e,t=!1){return s===e||t&&VC[e]===s}class dB{text;startPos;pos;marks;typed=new Map;retry=new Set;keystrokes=0;correct=0;errors=0;backspaces=0;uncorrected=0;active=0;firstWall=null;events=[];germanFree=!1;intervalSum=0;intervalCount=0;first=null;last=null;wallClock;constructor(e,t=0,n=()=>Date.now()/1e3){this.wallClock=n,this.text=typeof e=="string"?zt(e):e,this.startPos=this.pos=t,this.marks=[...Array(t).fill(Of),...Array(this.text.length-t).fill(BB)]}get done(){return this.pos>=this.text.length}get typicalInterval(){return this.intervalCount?this.intervalSum/this.intervalCount:MC}paused(e){return this.last!==null&&e-this.last>uu}clockMs(e){return this.first===null?0:ln((e-this.first)*1e3)}tick(e){this.first===null&&(this.first=e,this.firstWall=this.wallClock());let t=null;return this.last!==null&&(t=e-this.last,t<=uu?(this.active+=t,this.intervalSum+=t,this.intervalCount+=1):this.active+=this.typicalInterval),this.last=e,[ln((e-this.first)*1e3),t===null?null:ln(t*1e3)]}type(e,t){if(this.done)return;const[n,r]=this.tick(t);this.keystrokes+=1;const i=this.text[this.pos];let o;GC(e,i,this.germanFree)?(this.correct+=1,o=this.retry.has(this.pos)?Nf:Pf):(o=rr,this.errors+=1,this.uncorrected+=1),this.marks[this.pos]=o,this.typed.set(this.pos,e),this.events.push([n,r,this.pos,i,e,o]),this.pos+=1}backspace(e){if(this.pos===0)return;const[t,n]=this.tick(e);this.pos-=1,this.backspaces+=1,this.marks[this.pos]===rr&&(this.retry.add(this.pos),this.uncorrected-=1);const r=this.typed.get(this.pos)??null;this.typed.delete(this.pos),this.events.push([t,n,this.pos,this.text[this.pos],r,Nt]),this.marks[this.pos]=BB}get wpm(){return this.active>=1?this.keystrokes/5/(this.active/60):0}get netWpm(){return this.active>=1?Math.max(this.keystrokes-this.uncorrected,0)/5/(this.active/60):0}get accuracy(){return this.keystrokes?100*this.correct/this.keystrokes:100}}const $o=5e3,HC=1e3,xf=10,Po=50,UC=400,JC=250,jC=3;function Ku(s,e){let t=s.get(e);return t||s.set(e,t=[0,0,0,0]),t}const Oi=s=>s!==null&&s<=$o;function qC(s){const e=new Map;for(const[,t,,n,,r]of s){if(r===Nt)continue;const i=Ku(e,n);i[0]+=1,i[1]+=r==="bad"?1:0,Oi(t)&&(i[2]+=1,i[3]+=t)}return e}function KC(s){const e=new Map;for(const t of s)if(t[5]==="bad"){const n=JSON.stringify([t[3],t[4]]);e.set(n,(e.get(n)??0)+1)}return e}function zC(s){const e=new Map;let t=null;for(const n of s){if(n[5]!==Nt&&t!==null&&t[5]!==Nt&&n[2]===t[2]+1){const r=Ku(e,t[3]+n[3]);r[0]+=1,r[1]+=n[5]==="bad"?1:0,Oi(n[1])&&(r[2]+=1,r[3]+=n[1])}t=n}return e}const WC=/^[^\p{L}\p{N}_]+|[^\p{L}\p{N}_]+$/gu;function $C(s){const e=new Map;let t=[],n=!0;const r=()=>{if(t.length&&n){const i=t.map(o=>o[3]).join("").toLowerCase().replace(WC,"");if(zt(i).length>=jC){const o=Ku(e,i);o[0]+=1,o[1]+=t.some(l=>l[5]==="bad")?1:0;for(const l of t.slice(1))Oi(l[1])&&(o[2]+=1,o[3]+=l[1])}}t=[]};for(const i of s)i[5]!==Nt&&(i[3]===" "||i[3]===`
`?(r(),n=!0):t.length&&i[2]!==t[t.length-1][2]+1?(r(),n=!1,t=[i]):t.push(i));return r(),e}function QC(s){const e=new Map;for(const t of s)if(t[5]!==Nt&&Oi(t[1])){const n=Math.floor(t[1]/xf);e.set(n,(e.get(n)??0)+1)}return e}function YC(s){const e=s.filter(t=>t[5]!==Nt&&Oi(t[1])).map(t=>t[1]);return e.length?e.reduce((t,n)=>t+n,0)/e.length:JC}function XC(s,e,t){const n=YC(s),r=new Map;for(const i of s){if(i[5]===Nt)continue;const o=Math.floor(e+i[0]/1e3+t),l=Math.floor(o/86400),u=o-l*86400,c=`${((l+3)%7+7)%7},${Math.floor(u/3600)}`;let B=r.get(c);B||r.set(c,B=[0,0,0]),B[0]+=1,B[1]+=i[5]==="bad"?1:0,i[1]!==null&&(B[2]+=i[1]<=$o?i[1]:n)}return r}const cu=["longest_clean_run","peak_burst_wpm","backspace_runs","runs_fixing_error","needless_runs","run_chars","overshoot_sum","overshoot_n","notice_ms_sum","notice_n","hesitations","breaks","fixed"];function ZC(s){const e=Object.fromEntries(cu.map(c=>[c,0])),t=new Map,n=new Map;let r=null,i=0,o=[],l=0;const u=()=>{if(r!==null){if(e.backspace_runs+=1,r.erased.length){const c=Math.min(...r.erased);e.runs_fixing_error+=1,e.overshoot_sum+=r.cursor-c-1,e.overshoot_n+=1,e.notice_ms_sum+=r.firstT-n.get(c),e.notice_n+=1}else e.needless_runs+=1;r=null}};for(const[c,B,f,,,g]of s){if(g===Nt){r===null&&(r={cursor:f+1,erased:[],firstT:c}),e.run_chars+=1,t.has(f)&&(r.erased.push(f),t.delete(f));continue}if(u(),B!==null&&(e.hesitations+=B>=HC&&B<=$o?1:0,e.breaks+=B>$o?1:0),g==="bad"?(t.set(f,c),n.set(f,c),i=0):(i+=1,e.longest_clean_run=Math.max(e.longest_clean_run,i),e.fixed+=g==="fixed"?1:0),o.push(c),o.length>Po&&o.shift(),o.length===Po&&o[o.length-1]>o[0]){const w=Po/5/((o[o.length-1]-o[0])/6e4);w<=UC&&(l=Math.max(l,w))}}return u(),e.peak_burst_wpm=l,e}function Ff(s,e,t){return{chars:qC(s),confusions:KC(s),bigrams:zC(s),words:$C(s),buckets:XC(s,e,t),intervals:QC(s),flow:ZC(s)}}const Lf=2e3,Ta=["chars","confusions","bigrams","words","buckets","intervals","flow"];async function Mf(s,e){const t=e.writable.getWriter();return t.write(s),t.close(),new Uint8Array(await new Response(e.readable).arrayBuffer())}async function Vf(s){return Mf(new TextEncoder().encode(JSON.stringify(s)),new CompressionStream("deflate"))}async function ey(s){return JSON.parse(new TextDecoder().decode(await Mf(s,new DecompressionStream("deflate"))))}async function ty(s,e=Lf){const t=[];for(let n=0;n<s.length;n+=e){const r=s.slice(n,n+e);t.push({from:n,count:r.length,data:await Vf(r)})}return t}const Al=s=>[...s].sort((e,t)=>lu(e[0],t[0]));function Gf(s){return{chars:Al(s.chars).map(([e,t])=>[e,...t]),confusions:[...s.confusions.keys()].map(e=>JSON.parse(e)).sort((e,t)=>lu(e[0],t[0])||lu(e[1]??"",t[1]??"")).map(([e,t])=>[e,t,s.confusions.get(JSON.stringify([e,t]))]),bigrams:Al(s.bigrams).map(([e,t])=>[e,...t]),words:Al(s.words).map(([e,t])=>[e,...t]),buckets:[...s.buckets].map(([e,t])=>[...e.split(",").map(Number),t[0],t[1],ln(t[2])]).sort((e,t)=>e[0]-t[0]||e[1]-t[1]),intervals:[...s.intervals].sort((e,t)=>e[0]-t[0]).map(([e,t])=>[e,t]),flow:s.flow}}async function ny(s){const e={};for(const t of Ta)e[t]=await ey(s[t]);return e}async function sy(s,e){return e.author!==null||e.pages!==null||!e.textSha1?!1:(await s.getText(e.textSha1))?.fileName===e.title}async function Hf(s,e){const t={books:0,positions:0,sessions:0};for(const[r,i]of await e.listBooks()){let o=await s.getBook(r);if(!o&&i.textSha1){const l=(await s.books()).find(u=>u.textSha1===i.textSha1&&u.syncedVersion===void 0&&u.id!==r);l&&(await s.renameBook(l.id,r),o=await s.getBook(r),o&&await sy(s,o)?o={...o,updatedAt:-1}:o&&(o={...o,author:o.author??i.author??null,pages:o.pages??i.pages??null}))}o?i.updatedAt>o.updatedAt?(await s.putBook({...o,...i,id:r,textSha1:i.textSha1??o.textSha1,syncedVersion:i.updatedAt}),t.books+=1):await s.putBook({...o,syncedVersion:i.updatedAt}):(await s.putBook({id:r,...i,syncedVersion:i.updatedAt}),t.books+=1)}for(const[r,i]of await e.listPositions()){if(!await s.getBook(r))continue;const o=await s.getPosition(r);!o||i.updatedAt>o.updatedAt?(await s.putPosition({bookId:r,...i,syncedVersion:i.updatedAt}),t.positions+=1):await s.putPosition({...o,syncedVersion:i.updatedAt})}const n=new Map((await s.sessions()).map(r=>[r.uid,r]));for(const[r,i]of await e.listSessions()){const o=n.get(r);if(o){o.synced||await s.putSession({...o,synced:!0});continue}const l=await e.getAggregates(r);!l||!Ta.every(u=>u in l)||(await s.getBook(i.bookId)||await s.putBook({id:i.bookId,title:"(unknown book)",author:null,pages:null,textSha1:i.textSha1,updatedAt:0,syncedVersion:0}),await s.putSession({...i,uid:r,aggregates:await ny(l),synced:!0,remote:!0}),t.sessions+=1)}return t}async function ry(s,e){const t={books:0,positions:0,sessions:0};for(const n of await s.books()){if(n.syncedVersion!==void 0&&n.syncedVersion>=n.updatedAt)continue;const{id:r,syncedVersion:i,...o}=n;await e.putBook(r,o),await s.putBook({...await s.getBook(r)??n,syncedVersion:n.updatedAt}),t.books+=1}for(const n of await s.positions()){if(n.syncedVersion!==void 0&&n.syncedVersion>=n.updatedAt)continue;const{bookId:r,syncedVersion:i,...o}=n;await e.putPosition(r,o),await s.putPosition({...await s.getPosition(r)??n,syncedVersion:n.updatedAt}),t.positions+=1}for(const n of(await s.sessions()).sort((r,i)=>r.startedAt-i.startedAt)){if(n.synced||n.remote||!n.aggregates)continue;const{uid:r,aggregates:i,synced:o,remote:l,...u}=n,c={};for(const B of Ta)c[B]=await Vf(i[B]);u.tzOffset||=0,await e.putSession(r,u,c,await ty(await s.events(r))),await s.putSession({...n,synced:!0}),t.sessions+=1}return t}async function iy(s,e,t){let n;try{n=await Hf(s,e)}finally{await t?.()}return{pulled:n,pushed:await ry(s,e)}}async function oy(s,e,t){const n=(await s.sessions()).filter(i=>i.bookId===t).map(i=>i.uid),r=(await e.listSessions()).filter(([,i])=>i.bookId===t).map(([i])=>i);await e.deleteBook(t,[...new Set([...n,...r])])}const ay=40;function va(s,e,t){if(!e)return 0;const n=zt(s);let r=e.pos;if(e.textSha1!==t&&e.before){const i=s.indexOf(e.before);i>=0&&(r=zt(s.slice(0,i)).length+zt(e.before).length)}return r>0&&r<n.length?r:0}function ly(s,e){return zt(s).slice(Math.max(0,e-ay),e).join("")}function Uf(s){const e=[...s].sort((u,c)=>u.startedAt-c.startedAt||(u.uid<c.uid?-1:u.uid>c.uid?1:0));let t=e.length-1;for(;t>=0&&!e[t].finished;)t--;if(t<0)return null;let n=t;for(;n>0&&e[n].startPos!==0&&!e[n-1].finished;)n--;const r=e.slice(n,t+1),i=u=>r.reduce((c,B)=>c+u(B),0),{startedAt:o,tzOffset:l}=e[t];return{startedAt:o,tzOffset:l,activeSeconds:i(u=>u.activeSeconds),keystrokes:i(u=>u.keystrokes),correct:i(u=>u.correct)}}function uy(s,e,t){return t&&(!s||s>=e)?null:Math.floor(100*s/e)}async function cy(s,e){const t=await s.getPosition(e.bookId);!e.keystrokes&&t&&va(e.text,t,e.sha1)===e.pos||await s.putPosition({bookId:e.bookId,pos:e.pos,textSha1:e.sha1,before:ly(e.text,e.pos),updatedAt:Date.now()/1e3,deviceId:await s.deviceId()})}async function hy(s,e,t,n,r=async()=>t){let i;try{await Hf(s,e)}finally{i=await r()}const o=await s.getPosition(i);return o&&o.updatedAt>n?o:void 0}const fB=`Bartleby, The Scrivener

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
`,By="/tuitype-site/assets/call-of-cthulhu-BfeF24VQ.txt",dy="/tuitype-site/assets/ulysses-CO7SL8Pt.txt",fy="/tuitype-site/assets/alice-im-wunderland-5G93jCSV.txt",py={"‘":"'","’":"'","‚":"'","‛":"'","“":'"',"”":'"',"„":'"',"–":"-","—":"-","−":"-"," ":" ","…":"..."},my=new RegExp(`[${qu}]+`,"u"),gy=new RegExp(`\\n[${qu}]*\\n`,"u");function zu(s){let e=s.replace(/^﻿+/,"");return e=Array.from(e,t=>py[t]??t).join(""),e=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`),e.split(gy).map(t=>t.split(my).filter(n=>n!=="").join(" ")).filter(t=>t!=="").join(`
`)}const Cy=new RegExp(`[^${qu}]+ ?`,"gu");class yy{text;width;lines=[];paraStart=[];starts=[];indexes=[];constructor(e,t){this.text=zt(e),this.width=Math.max(t,1);let n=0;const r=e.split(`
`);r.forEach((i,o)=>{o&&this.lines.push({start:n-1,end:n-1,para:o-1}),this.paraStart.push(this.lines.length),this.wrap(zt(i),n,o,o===r.length-1),n+=zt(i).length+1}),this.lines.forEach((i,o)=>{i.start!==i.end&&(this.starts.push(i.start),this.indexes.push(o))})}wrap(e,t,n,r){let i=e.join("").match(Cy)?.map(u=>zt(u))??[];i.length||(i=[[]]);let o=t,l=0;for(let u of i){for(;u.length>this.width;)l&&(this.lines.push({start:o,end:o+l,para:n}),o+=l,l=0),this.lines.push({start:o,end:o+this.width,para:n}),o+=this.width,u=u.slice(this.width);l&&l+u.length>this.width&&(this.lines.push({start:o,end:o+l,para:n}),o+=l,l=0),l+=u.length}this.lines.push({start:o,end:o+l+(r?0:1),para:n})}lineOf(e){let t=0,n=this.starts.length;for(;t<n;){const r=t+n>>1;e<this.starts[r]?n=r:t=r+1}return this.indexes[Math.max(t-1,0)]}initialTop(e,t){const n=this.lineOf(e),r=this.paraStart[this.lines[n].para];return n-r<t?r:n}scroll(e,t,n){const r=this.lineOf(t);if(r<e)return this.initialTop(t,n);for(;r>=e+n;){const i=this.paraStart.find(o=>o>e);if(i===void 0||i>r)return r-n+1;e=i}return e}}const Sl=1e4,wy=3e3,Ey=100,_y=1,Iy=60;class pB{history=[];best=0;view;at=null;session;constructor(e){this.session=e,this.view=this.compute(null)}update(e){return this.at!==null&&e-this.at<_y?!1:(this.at=e,this.view=this.compute(e),this.session.keystrokes&&(this.history.push(this.view.wpm),this.history.length>Iy&&this.history.shift(),this.session.active>=Sl/1e3&&(this.best=Math.max(this.best,this.view.wpm))),!0)}refresh(e){this.view=this.compute(e)}window(){const e=this.session,t=e.typicalInterval*1e3;let n=0,r=0;for(let i=e.events.length-1;i>=0&&!(r>=Sl);i--){const o=e.events[i];r+=o[1]!==null&&o[1]<=uu*1e3?o[1]:o[1]!==null?t:0,n+=o[5]!==Nt?1:0}return[n,Math.max(Math.min(r,Sl),wy)]}compute(e){const t=this.session,[n,r]=this.window(),i=e!==null&&t.paused(e),o=[];for(let c=t.events.length-1;c>=0&&o.length<Ey;c--)t.events[c][5]!==Nt&&o.push(t.events[c][5]);let l=0;for(let c=t.events.length-1;c>=0&&t.events[c][5]!==rr;c--)l+=t.events[c][5]!==Nt?1:0;const u=o.filter(c=>c===rr).length;return{wpm:i||!t.keystrokes?0:n/5/(r/6e4),paused:i,avg:t.wpm,accuracy:o.length?100*(o.length-u)/o.length:100,streak:l,errors:t.uncorrected,backspaces:t.backspaces,active:t.active,chars:t.keystrokes}}}function Jf(s=Date.now()/1e3){const e=new Uint8Array(16);crypto.getRandomValues(e);let t=Math.floor(s*1e3);for(let r=5;r>=0;r--)e[r]=t%256,t=Math.floor(t/256);e[6]=112|e[6]&15,e[8]=128|e[8]&63;const n=[...e].map(r=>r.toString(16).padStart(2,"0")).join("");return`${n.slice(0,8)}-${n.slice(8,12)}-${n.slice(12,16)}-${n.slice(16,20)}-${n.slice(20)}`}async function Wu(s){const e=await crypto.subtle.digest("SHA-1",new TextEncoder().encode(s));return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}const Dy=[{title:"The Call of Cthulhu",author:"H. P. Lovecraft",file:"call-of-cthulhu.txt",sha1:"40a9f9c43a4425730d51a738010324c2612e6ad0"},{title:"Ulysses",author:"James Joyce",file:"ulysses.txt",sha1:"abcc902b85ee17f96a48949a90c26fb166600458"},{title:"Alice's Abenteuer im Wunderland",author:"Lewis Carroll",file:"alice-im-wunderland.txt",sha1:"1a0c04897c427dd31fc1bbaff04416494818df74"}];async function by(s,e,t){let n=0;for(const r of await s.books()){const i=e.find(l=>l.sha1===r.textSha1);if(!i||await s.getText(i.sha1))continue;const o=zu(await t(i));await Wu(o)===i.sha1&&(await s.putText({sha1:i.sha1,title:r.title,text:o}),n+=1)}return n}const mB={title:"Bartleby, the Scrivener",author:"Herman Melville"},Ty={"call-of-cthulhu.txt":By,"ulysses.txt":dy,"alice-im-wunderland.txt":fy},hu=Dy.map(s=>({...s,url:Ty[s.file]}));async function jf(s){const e=await fetch(s.url);if(!e.ok)throw new Error(`could not load ${s.title} (${e.status})`);return e.text()}async function vy(s,e){return $u(s,await jf(e),e.title,e.author)}function Ay(s){return by(s,hu,jf)}async function $u(s,e,t,n=null,r=null,i){const o=zu(e);if(!o)throw new Error("the file has no text");const l=await Wu(o),u=await s.getText(l);u?i!==void 0&&i!==u.fileName&&await s.putText({...u,fileName:i}):await s.putText({sha1:l,title:t,text:o,fileName:i});const c=await s.bookForText(l,t);if(n!==null&&n!==c.author||r!==null&&r!==c.pages||t!==c.title){const f={...c,title:t,author:n??c.author,pages:r??c.pages,updatedAt:Date.now()/1e3};return await s.putBook(f),f}return c}async function Sy(s){const e=zu(fB),t=await Wu(e),n=(await s.books()).find(r=>r.textSha1===t);return n&&await s.getText(t)?n:$u(s,fB,n?.title??mB.title,n?.author??mB.author,n?.pages??null)}async function Ry(s,e,t){const n=await s.getBook(e);n&&await s.putBook({...n,...t,updatedAt:Date.now()/1e3})}async function qf(s){return{germanFree:await s.getMeta("germanFree")===!0,livePanel:await s.getMeta("livePanel")===!0}}async function ky(s,e){await s.setMeta("germanFree",e.germanFree),await s.setMeta("livePanel",e.livePanel)}async function Py(s,e,t){if(!await s.getBook(e.id))return(await s.books()).find(n=>n.textSha1===t)}const Ny=()=>{};var gB={};/**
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
 */const Kf=function(s){const e=[];let t=0;for(let n=0;n<s.length;n++){let r=s.charCodeAt(n);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&n+1<s.length&&(s.charCodeAt(n+1)&64512)===56320?(r=65536+((r&1023)<<10)+(s.charCodeAt(++n)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},Oy=function(s){const e=[];let t=0,n=0;for(;t<s.length;){const r=s[t++];if(r<128)e[n++]=String.fromCharCode(r);else if(r>191&&r<224){const i=s[t++];e[n++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){const i=s[t++],o=s[t++],l=s[t++],u=((r&7)<<18|(i&63)<<12|(o&63)<<6|l&63)-65536;e[n++]=String.fromCharCode(55296+(u>>10)),e[n++]=String.fromCharCode(56320+(u&1023))}else{const i=s[t++],o=s[t++];e[n++]=String.fromCharCode((r&15)<<12|(i&63)<<6|o&63)}}return e.join("")},zf={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(s,e){if(!Array.isArray(s))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let r=0;r<s.length;r+=3){const i=s[r],o=r+1<s.length,l=o?s[r+1]:0,u=r+2<s.length,c=u?s[r+2]:0,B=i>>2,f=(i&3)<<4|l>>4;let g=(l&15)<<2|c>>6,w=c&63;u||(w=64,o||(g=64)),n.push(t[B],t[f],t[g],t[w])}return n.join("")},encodeString(s,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(s):this.encodeByteArray(Kf(s),e)},decodeString(s,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(s):Oy(this.decodeStringToByteArray(s,e))},decodeStringToByteArray(s,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let r=0;r<s.length;){const i=t[s.charAt(r++)],l=r<s.length?t[s.charAt(r)]:0;++r;const c=r<s.length?t[s.charAt(r)]:64;++r;const f=r<s.length?t[s.charAt(r)]:64;if(++r,i==null||l==null||c==null||f==null)throw new xy;const g=i<<2|l>>4;if(n.push(g),c!==64){const w=l<<4&240|c>>2;if(n.push(w),f!==64){const p=c<<6&192|f;n.push(p)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let s=0;s<this.ENCODED_VALS.length;s++)this.byteToCharMap_[s]=this.ENCODED_VALS.charAt(s),this.charToByteMap_[this.byteToCharMap_[s]]=s,this.byteToCharMapWebSafe_[s]=this.ENCODED_VALS_WEBSAFE.charAt(s),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[s]]=s,s>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(s)]=s,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(s)]=s)}}};class xy extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Fy=function(s){const e=Kf(s);return zf.encodeByteArray(e,!0)},Qo=function(s){return Fy(s).replace(/\./g,"")},Wf=function(s){try{return zf.decodeString(s,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Ly(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const My=()=>Ly().__FIREBASE_DEFAULTS__,Vy=()=>{if(typeof process>"u"||typeof gB>"u")return;const s=gB.__FIREBASE_DEFAULTS__;if(s)return JSON.parse(s)},Gy=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,Hy=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,CB=new Set;function Rl(s){CB.has(s)||(CB.add(s),console.warn(`[@firebase/util] ${s}`))}function Uy(s){if(typeof s!="string")return!1;const e=Hy.exec(s);if(!e)return!1;const t=Number(e[1]);return t>=1&&t<=65535}function Jy(s){if(!s||typeof s!="object"||Array.isArray(s))return;const e=s;if("forceEnvironment"in e&&(Rl("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){const t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!Gy.test(t))Rl(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(const n of Object.keys(e.emulatorHosts)){const r=e.emulatorHosts[n];Uy(r)||(Rl(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[n])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}const jy=()=>{if(typeof document>"u")return;let s;try{s=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=s&&Wf(s[1]);return e?Jy(JSON.parse(e)):void 0},Aa=()=>{try{return Ny()||My()||Vy()||jy()}catch(s){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${s}`);return}},$f=s=>Aa()?.emulatorHosts?.[s],qy=s=>{const e=$f(s);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const n=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),n]:[e.substring(0,t),n]},Qf=()=>Aa()?.config,Yf=s=>Aa()?.[`_${s}`];/**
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
 */class Ky{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}}/**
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
 */function zy(s,e){if(s.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},n=e||"demo-project",r=s.iat||0,i=s.sub||s.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${n}`,aud:n,iat:r,exp:r+3600,auth_time:r,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...s};return[Qo(JSON.stringify(t)),Qo(JSON.stringify(o)),""].join(".")}/**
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
 */function nt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Wy(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(nt())}function $y(){const s=Aa()?.forceEnvironment;if(s==="node")return!0;if(s==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Qy(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Yy(){const s=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof s=="object"&&s.id!==void 0}function Xy(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Zy(){const s=nt();return s.indexOf("MSIE ")>=0||s.indexOf("Trident/")>=0}function ew(){return!$y()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function tw(){try{return typeof indexedDB=="object"}catch{return!1}}function nw(){return new Promise((s,e)=>{try{let t=!0;const n="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(n);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(n),s(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{e(r.error?.message||"")}}catch(t){e(t)}})}/**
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
 */const sw="FirebaseError";class In extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=sw,Object.setPrototypeOf(this,In.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,xi.prototype.create)}}class xi{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){const n=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],o=i?rw(i,n):"Error",l=`${this.serviceName}: ${o} (${r}).`;return new In(r,l,n)}}function rw(s,e){try{let t=0,n="";for(;t<s.length;){const r=s.indexOf("{$",t);if(r===-1){n+=s.substring(t);break}const i=s.indexOf("}",r+2);if(i===-1){n+=s.substring(t);break}const o=s.substring(r+2,i),l=e[o];n+=s.substring(t,r)+(l!=null?String(l):`<${o}?>`),t=i+1}return n}catch{return s}}function iw(s){for(const e in s)if(Object.prototype.hasOwnProperty.call(s,e))return!1;return!0}function ws(s,e){if(s===e)return!0;const t=Object.keys(s),n=Object.keys(e);for(const r of t){if(!n.includes(r))return!1;const i=s[r],o=e[r];if(yB(i)&&yB(o)){if(!ws(i,o))return!1}else if(i!==o)return!1}for(const r of n)if(!t.includes(r))return!1;return!0}function yB(s){return s!==null&&typeof s=="object"}/**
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
 */function Fi(s){const e=[];for(const[t,n]of Object.entries(s))Array.isArray(n)?n.forEach(r=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function ow(s,e){const t=new aw(s,e);return t.subscribe.bind(t)}class aw{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let r;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");lw(e,["next","error","complete"])?r=e:r={next:e,error:t,complete:n},r.next===void 0&&(r.next=kl),r.error===void 0&&(r.error=kl),r.complete===void 0&&(r.complete=kl);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function lw(s,e){if(typeof s!="object"||s===null)return!1;for(const t of e)if(t in s&&typeof s[t]=="function")return!0;return!1}function kl(){}/**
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
 */function $e(s){return s&&s._delegate?s._delegate:s}/**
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
 */function Li(s){try{return(s.startsWith("http://")||s.startsWith("https://")?new URL(s).hostname:s).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Xf(s){return(await fetch(s,{credentials:"include"})).ok}class Es{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const cs="[DEFAULT]";/**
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
 */class uw{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const n=new Ky;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{const r=this.getOrInitializeService({instanceIdentifier:t});r&&n.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(r){if(n)return null;throw r}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(hw(e))try{this.getOrInitializeService({instanceIdentifier:cs})}catch{}for(const[t,n]of this.instancesDeferred.entries()){const r=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:r});n.resolve(i)}catch{}}}}clearInstance(e=cs){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=cs){return this.instances.has(e)}getOptions(e=cs){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const r=this.getOrInitializeService({instanceIdentifier:n,options:t});for(const[i,o]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(i);n===l&&o.resolve(r)}return r}onInit(e,t){const n=this.normalizeInstanceIdentifier(t),r=this.onInitCallbacks.get(n)??new Set;r.add(e),this.onInitCallbacks.set(n,r);const i=this.instances.get(n);return i&&e(i,n),()=>{r.delete(e)}}invokeOnInitCallbacks(e,t){const n=this.onInitCallbacks.get(t);if(n)for(const r of n)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:cw(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=cs){return this.component?this.component.multipleInstances?e:cs:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function cw(s){return s===cs?void 0:s}function hw(s){return s.instantiationMode==="EAGER"}/**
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
 */class Bw{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new uw(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var wB;(function(s){s.LAZY="LAZY",s.EAGER="EAGER",s.EXPLICIT="EXPLICIT"})(wB||(wB={}));var EB;(function(s){s.PUBLIC="PUBLIC",s.PRIVATE="PRIVATE",s.VERSION="VERSION"})(EB||(EB={}));/**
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
 */var Be;(function(s){s[s.DEBUG=0]="DEBUG",s[s.VERBOSE=1]="VERBOSE",s[s.INFO=2]="INFO",s[s.WARN=3]="WARN",s[s.ERROR=4]="ERROR",s[s.SILENT=5]="SILENT"})(Be||(Be={}));const dw={debug:Be.DEBUG,verbose:Be.VERBOSE,info:Be.INFO,warn:Be.WARN,error:Be.ERROR,silent:Be.SILENT},fw=Be.INFO,pw={[Be.DEBUG]:"log",[Be.VERBOSE]:"log",[Be.INFO]:"info",[Be.WARN]:"warn",[Be.ERROR]:"error"},mw=(s,e,...t)=>{if(e<s.logLevel)return;const n=new Date().toISOString(),r=pw[e];if(r)console[r](`[${n}]  ${s.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Qu{constructor(e){this.name=e,this._logLevel=fw,this._logHandler=mw,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Be))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?dw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Be.DEBUG,...e),this._logHandler(this,Be.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Be.VERBOSE,...e),this._logHandler(this,Be.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Be.INFO,...e),this._logHandler(this,Be.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Be.WARN,...e),this._logHandler(this,Be.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Be.ERROR,...e),this._logHandler(this,Be.ERROR,...e)}}const gw=(s,e)=>e.some(t=>s instanceof t);let _B,IB;function Cw(){return _B||(_B=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function yw(){return IB||(IB=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Zf=new WeakMap,Bu=new WeakMap,ep=new WeakMap,Pl=new WeakMap,Yu=new WeakMap;function ww(s){const e=new Promise((t,n)=>{const r=()=>{s.removeEventListener("success",i),s.removeEventListener("error",o)},i=()=>{t(Ln(s.result)),r()},o=()=>{n(s.error),r()};s.addEventListener("success",i),s.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Zf.set(t,s)}).catch(()=>{}),Yu.set(e,s),e}function Ew(s){if(Bu.has(s))return;const e=new Promise((t,n)=>{const r=()=>{s.removeEventListener("complete",i),s.removeEventListener("error",o),s.removeEventListener("abort",o)},i=()=>{t(),r()},o=()=>{n(s.error||new DOMException("AbortError","AbortError")),r()};s.addEventListener("complete",i),s.addEventListener("error",o),s.addEventListener("abort",o)});Bu.set(s,e)}let du={get(s,e,t){if(s instanceof IDBTransaction){if(e==="done")return Bu.get(s);if(e==="objectStoreNames")return s.objectStoreNames||ep.get(s);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Ln(s[e])},set(s,e,t){return s[e]=t,!0},has(s,e){return s instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in s}};function _w(s){du=s(du)}function Iw(s){return s===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const n=s.call(Nl(this),e,...t);return ep.set(n,e.sort?e.sort():[e]),Ln(n)}:yw().includes(s)?function(...e){return s.apply(Nl(this),e),Ln(Zf.get(this))}:function(...e){return Ln(s.apply(Nl(this),e))}}function Dw(s){return typeof s=="function"?Iw(s):(s instanceof IDBTransaction&&Ew(s),gw(s,Cw())?new Proxy(s,du):s)}function Ln(s){if(s instanceof IDBRequest)return ww(s);if(Pl.has(s))return Pl.get(s);const e=Dw(s);return e!==s&&(Pl.set(s,e),Yu.set(e,s)),e}const Nl=s=>Yu.get(s);function bw(s,e,{blocked:t,upgrade:n,blocking:r,terminated:i}={}){const o=indexedDB.open(s,e),l=Ln(o);return n&&o.addEventListener("upgradeneeded",u=>{n(Ln(o.result),u.oldVersion,u.newVersion,Ln(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),l.then(u=>{i&&u.addEventListener("close",()=>i()),r&&u.addEventListener("versionchange",c=>r(c.oldVersion,c.newVersion,c))}).catch(()=>{}),l}const Tw=["get","getKey","getAll","getAllKeys","count"],vw=["put","add","delete","clear"],Ol=new Map;function DB(s,e){if(!(s instanceof IDBDatabase&&!(e in s)&&typeof e=="string"))return;if(Ol.get(e))return Ol.get(e);const t=e.replace(/FromIndex$/,""),n=e!==t,r=vw.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(r||Tw.includes(t)))return;const i=async function(o,...l){const u=this.transaction(o,r?"readwrite":"readonly");let c=u.store;return n&&(c=c.index(l.shift())),(await Promise.all([c[t](...l),r&&u.done]))[0]};return Ol.set(e,i),i}_w(s=>({...s,get:(e,t,n)=>DB(e,t)||s.get(e,t,n),has:(e,t)=>!!DB(e,t)||s.has(e,t)}));/**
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
 */class Aw{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Sw(t)){const n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}}function Sw(s){return s.getComponent()?.type==="VERSION"}const fu="@firebase/app",bB="0.16.8";/**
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
 */const tn=new Qu("@firebase/app"),Rw="@firebase/app-compat",kw="@firebase/analytics-compat",Pw="@firebase/analytics",Nw="@firebase/app-check-compat",Ow="@firebase/app-check",xw="@firebase/auth",Fw="@firebase/auth-compat",Lw="@firebase/crashlytics",Mw="@firebase/database",Vw="@firebase/data-connect",Gw="@firebase/database-compat",Hw="@firebase/functions",Uw="@firebase/functions-compat",Jw="@firebase/installations",jw="@firebase/installations-compat",qw="@firebase/messaging",Kw="@firebase/messaging-compat",zw="@firebase/performance",Ww="@firebase/performance-compat",$w="@firebase/remote-config",Qw="@firebase/remote-config-compat",Yw="@firebase/storage",Xw="@firebase/storage-compat",Zw="@firebase/firestore",eE="@firebase/ai",tE="@firebase/firestore-compat",nE="firebase",sE="13.5.0";/**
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
 */const pu="[DEFAULT]",rE={[fu]:"fire-core",[Rw]:"fire-core-compat",[Pw]:"fire-analytics",[kw]:"fire-analytics-compat",[Ow]:"fire-app-check",[Nw]:"fire-app-check-compat",[xw]:"fire-auth",[Fw]:"fire-auth-compat",[Lw]:"fire-cls",[Mw]:"fire-rtdb",[Vw]:"fire-data-connect",[Gw]:"fire-rtdb-compat",[Hw]:"fire-fn",[Uw]:"fire-fn-compat",[Jw]:"fire-iid",[jw]:"fire-iid-compat",[qw]:"fire-fcm",[Kw]:"fire-fcm-compat",[zw]:"fire-perf",[Ww]:"fire-perf-compat",[$w]:"fire-rc",[Qw]:"fire-rc-compat",[Yw]:"fire-gcs",[Xw]:"fire-gcs-compat",[Zw]:"fire-fst",[tE]:"fire-fst-compat",[eE]:"fire-vertex","fire-js":"fire-js",[nE]:"fire-js-all"};/**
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
 */const Yo=new Map,iE=new Map,mu=new Map;function TB(s,e){try{s.container.addComponent(e)}catch(t){tn.debug(`Component ${e.name} failed to register with FirebaseApp ${s.name}`,t)}}function ir(s){const e=s.name;if(mu.has(e))return tn.debug(`There were multiple attempts to register component ${e}.`),!1;mu.set(e,s);for(const t of Yo.values())TB(t,s);for(const t of iE.values())TB(t,s);return!0}function Xu(s,e){const t=s.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),s.container.getProvider(e)}function kt(s){return s==null?!1:s.settings!==void 0}/**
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
 */const oE={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},cn=new xi("app","Firebase",oE);/**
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
 */class aE{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Es("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw cn.create("app-deleted",{appName:this._name})}}/**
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
 */const pr=sE;function tp(s,e={}){let t=s;typeof e!="object"&&(e={name:e});const n={name:pu,automaticDataCollectionEnabled:!0,...e},r=n.name;if(typeof r!="string"||!r)throw cn.create("bad-app-name",{appName:String(r)});if(t||(t=Qf()),!t)throw cn.create("no-options");const i=Yo.get(r);if(i)if(ws(t,i.options)){if(ws(n,i.config))return i;throw cn.create("duplicate-app",{appName:r,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw cn.create("duplicate-app",{appName:r,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});const o=new Bw(r);for(const u of mu.values())o.addComponent(u);const l=new aE(t,n,o);return Yo.set(r,l),l}function np(s=pu){const e=Yo.get(s);if(!e&&s===pu&&Qf())return tp();if(!e)throw cn.create("no-app",{appName:s});return e}function Mn(s,e,t){let n=rE[s]??s;t&&(n+=`-${t}`);const r=n.match(/\s|\//),i=e.match(/\s|\//);if(r||i){const o=[`Unable to register library "${n}" with version "${e}":`];r&&o.push(`library name "${n}" contains illegal characters (whitespace or "/")`),r&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),tn.warn(o.join(" "));return}ir(new Es(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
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
 */const lE="firebase-heartbeat-database",uE=1,Bi="firebase-heartbeat-store";let xl=null;function sp(){return xl||(xl=bw(lE,uE,{upgrade:(s,e)=>{switch(e){case 0:try{s.createObjectStore(Bi)}catch(t){console.warn(t)}}}}).catch(s=>{throw cn.create("idb-open",{originalErrorMessage:s.message})})),xl}async function cE(s){try{const t=(await sp()).transaction(Bi),n=await t.objectStore(Bi).get(rp(s));return await t.done,n}catch(e){if(e instanceof In)tn.warn(e.message);else{const t=cn.create("idb-get",{originalErrorMessage:e?.message});tn.warn(t.message)}}}async function vB(s,e){try{const n=(await sp()).transaction(Bi,"readwrite");await n.objectStore(Bi).put(e,rp(s)),await n.done}catch(t){if(t instanceof In)tn.warn(t.message);else{const n=cn.create("idb-set",{originalErrorMessage:t?.message});tn.warn(n.message)}}}function rp(s){return`${s.name}!${s.options.appId}`}/**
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
 */const hE=1024,BE=30;class dE{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new pE(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{const t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=AB();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(r=>r.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>BE){const r=mE(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(r,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){tn.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";const e=AB(),{heartbeatsToSend:t,unsentEntries:n}=fE(this._heartbeatsCache.heartbeats),r=Qo(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(e){return tn.warn(e),""}}}function AB(){return new Date().toISOString().substring(0,10)}function fE(s,e=hE){const t=[];let n=s.slice();for(const r of s){const i=t.find(o=>o.agent===r.agent);if(i){if(i.dates.push(r.date),SB(t)>e){i.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),SB(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}class pE{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return tw()?nw().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await cE(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const n=await this.read();return vB(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const n=await this.read();return vB(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}}function SB(s){return Qo(JSON.stringify({version:2,heartbeats:s})).length}function mE(s){if(s.length===0)return-1;let e=0,t=s[0].date;for(let n=1;n<s.length;n++)s[n].date<t&&(t=s[n].date,e=n);return e}/**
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
 */function gE(s){ir(new Es("platform-logger",e=>new Aw(e),"PRIVATE")),ir(new Es("heartbeat",e=>new dE(e),"PRIVATE")),Mn(fu,bB,s),Mn(fu,bB,"esm2020"),Mn("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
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
 */const gu="firebase-js-sdk-policy",CE=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"];let fo,ip=!1;function op(s){if(!CE.some(t=>s.startsWith(t)&&(s.length===t.length||s.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${s}`);return s}function yE(){if(fo===void 0){fo=null;const s=typeof window<"u"?window.trustedTypes:void 0;if(s?.createPolicy)try{fo=s.createPolicy(gu,{createScriptURL:op})}catch{ip=!0}}return fo}function wE(s,e){op(e);const t=yE();if(t){s.src=t.createScriptURL(e);return}try{s.src=e}catch(n){throw ip&&tn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${gu}" Trusted Types policy. To fix this, add "${gu}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}/**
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
 */gE("");function ap(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const EE=ap,lp=new xi("auth","Firebase",ap());/**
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
 */const Xo=new Qu("@firebase/auth");function ni(s,...e){Xo.logLevel<=Be.WARN&&Xo.warn(`Auth (${pr}): ${s}`,...e)}function No(s,...e){Xo.logLevel<=Be.ERROR&&Xo.error(`Auth (${pr}): ${s}`,...e)}/**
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
 */function nn(s,...e){throw Zu(s,...e)}function Mt(s,...e){return Zu(s,...e)}function di(s,e,t){const n={...EE(),[e]:t};return new xi("auth","Firebase",n).create(e,{appName:s.name})}function Vn(s){return di(s,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function up(s,e,t){const n=t;if(!(e instanceof n))throw n.name!==e.constructor.name&&nn(s,"argument-error"),di(s,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Zu(s,...e){if(typeof s!="string"){const t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=s.name),s._errorFactory.create(t,...n)}return lp.create(s,...e)}function re(s,e,...t){if(!s)throw Zu(e,...t)}function hn(s){const e="INTERNAL ASSERTION FAILED: "+s;throw No(e),new Error(e)}function yn(s,e){s||hn(e)}/**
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
 */function Cu(){return typeof self<"u"&&self.location?.href||""}function _E(){return RB()==="http:"||RB()==="https:"}function RB(){return typeof self<"u"&&self.location?.protocol||null}/**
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
 */function IE(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(_E()||Yy()||"connection"in navigator)?navigator.onLine:!0}function DE(){if(typeof navigator>"u")return null;const s=navigator;return s.languages&&s.languages[0]||s.language||null}/**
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
 */class Mi{constructor(e,t){this.shortDelay=e,this.longDelay=t,yn(t>e,"Short delay should be less than long delay!"),this.isMobile=Wy()||Xy()}get(){return IE()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function ec(s,e){yn(s.emulator,"Emulator should always be set here");const{url:t}=s.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class cp{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;hn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;hn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;hn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const bE={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const TE=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],vE=new Mi(3e4,6e4);function tc(s,e){return s.tenantId&&!e.tenantId?{...e,tenantId:s.tenantId}:e}async function mr(s,e,t,n,r={}){return hp(s,r,async()=>{let i={},o={};n&&(e==="GET"?o=n:i={body:JSON.stringify(n)});const l=Fi({...o,key:s.config.apiKey}).slice(1),u=await s._getAdditionalHeaders();u["Content-Type"]="application/json",s.languageCode&&(u["X-Firebase-Locale"]=s.languageCode);const c={method:e,headers:u,...i};return Qy()||(c.referrerPolicy="strict-origin-when-cross-origin"),s.emulatorConfig&&Li(s.emulatorConfig.host)&&(c.credentials="include"),cp.fetch()(await Bp(s,s.config.apiHost,t,l),c)})}async function hp(s,e,t){s._canInitEmulator=!1;const n={...bE,...e};try{const r=new SE(s),i=await Promise.race([t(),r.promise]);r.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw po(s,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const l=i.ok?o.errorMessage:o.error.message,[u,c]=l.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw po(s,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw po(s,"email-already-in-use",o);if(u==="USER_DISABLED")throw po(s,"user-disabled",o);const B=n[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(c)throw di(s,B,c);nn(s,B)}}catch(r){if(r instanceof In)throw r;nn(s,"network-request-failed",{message:String(r)})}}async function AE(s,e,t,n,r={}){const i=await mr(s,e,t,n,r);return"mfaPendingCredential"in i&&nn(s,"multi-factor-auth-required",{_serverResponse:i}),i}async function Bp(s,e,t,n){const r=`${e}${t}?${n}`,i=s,o=i.config.emulator?ec(s.config,r):`${s.config.apiScheme}://${r}`;return TE.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}class SE{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(Mt(this.auth,"network-request-failed")),vE.get())})}}function po(s,e,t){const n={appName:s.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);const r=Mt(s,e,n);return r.customData._tokenResponse=t,r}/**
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
 */async function RE(s,e){return mr(s,"POST","/v1/accounts:delete",e)}async function Zo(s,e){return mr(s,"POST","/v1/accounts:lookup",e)}/**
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
 */function si(s){if(s)try{const e=new Date(Number(s));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function kE(s,e=!1){const t=$e(s),n=await t.getIdToken(e),r=nc(n);re(r&&r.exp&&r.auth_time&&r.iat,t.auth,"internal-error");const i=typeof r.firebase=="object"?r.firebase:void 0,o=i?.sign_in_provider;return{claims:r,token:n,authTime:si(Fl(r.auth_time)),issuedAtTime:si(Fl(r.iat)),expirationTime:si(Fl(r.exp)),signInProvider:o||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Fl(s){return Number(s)*1e3}function nc(s){const[e,t,n]=s.split(".");if(e===void 0||t===void 0||n===void 0)return No("JWT malformed, contained fewer than 3 sections"),null;try{const r=Wf(t);return r?JSON.parse(r):(No("Failed to decode base64 JWT payload"),null)}catch(r){return No("Caught error parsing JWT payload as JSON",r?.toString()),null}}function kB(s){const e=nc(s);return re(e,"internal-error"),re(typeof e.exp<"u","internal-error"),re(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function fi(s,e,t=!1){if(t)return e;try{return await e}catch(n){throw dp(n)&&s.auth.currentUser===s&&await s.auth.signOut(),n}}function dp(s){return s instanceof In?s.code==="auth/user-disabled"||s.code==="auth/user-token-expired":!1}/**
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
 */class PE{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;const n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class yu{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=si(this.lastLoginAt),this.creationTime=si(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function ea(s){const e=s.auth,t=await s.getIdToken(),n=await fi(s,Zo(e,{idToken:t}));re(n?.users.length,e,"internal-error");const r=n.users[0];s._notifyReloadListener(r);const i=r.providerUserInfo?.length?fp(r.providerUserInfo):[],o=OE(s.providerData,i),l=s.isAnonymous,u=!(s.email&&r.passwordHash)&&!o?.length,c=l?u:!1,B={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:o,metadata:new yu(r.createdAt,r.lastLoginAt),isAnonymous:c};Object.assign(s,B)}async function NE(s){const e=$e(s);await ea(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function OE(s,e){return[...s.filter(n=>!e.some(r=>r.providerId===n.providerId)),...e]}function fp(s){return s.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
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
 */async function xE(s,e){const t=await hp(s,{},async()=>{const n=Fi({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=s.config,o=await Bp(s,r,"/v1/token",`key=${i}`),l=await s._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const u={method:"POST",headers:l,body:n};return s.emulatorConfig&&Li(s.emulatorConfig.host)&&(u.credentials="include"),cp.fetch()(o,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function FE(s,e){return mr(s,"POST","/v2/accounts:revokeToken",tc(s,e))}/**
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
 */class Qs{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){re(e.idToken,"internal-error"),re(typeof e.idToken<"u","internal-error"),re(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):kB(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){re(e.length!==0,"internal-error");const t=kB(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(re(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:n,refreshToken:r,expiresIn:i}=await xE(e,t);this.updateTokensAndExpiration(n,r,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){const{refreshToken:n,accessToken:r,expirationTime:i}=t,o=new Qs;return n&&(re(typeof n=="string","internal-error",{appName:e}),o.refreshToken=n),r&&(re(typeof r=="string","internal-error",{appName:e}),o.accessToken=r),i&&(re(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Qs,this.toJSON())}_performRefresh(){return hn("not implemented")}}/**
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
 */function Rn(s,e){re(typeof s=="string"||typeof s>"u","internal-error",{appName:e})}class Pt{constructor({uid:e,auth:t,stsTokenManager:n,...r}){this.providerId="firebase",this.proactiveRefresh=new PE(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new yu(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const t=await fi(this,this.stsTokenManager.getToken(this.auth,e));if(re(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(n){ni(`Failed to persist refreshed token: ${n}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return kE(this,e)}reload(){return NE(this)}_assign(e){this!==e&&(re(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){const t=new Pt({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){re(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await ea(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(kt(this.auth.app))return Promise.reject(Vn(this.auth));const e=await this.getIdToken();return await fi(this,RE(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){const n=t.displayName??void 0,r=t.email??void 0,i=t.phoneNumber??void 0,o=t.photoURL??void 0,l=t.tenantId??void 0,u=t._redirectEventId??void 0,c=t.createdAt??void 0,B=t.lastLoginAt??void 0,{uid:f,emailVerified:g,isAnonymous:w,providerData:p,stsTokenManager:S}=t;re(f&&S,e,"internal-error");const O=Qs.fromJSON(this.name,S);re(typeof f=="string",e,"internal-error"),Rn(n,e.name),Rn(r,e.name),re(typeof g=="boolean",e,"internal-error"),re(typeof w=="boolean",e,"internal-error"),Rn(i,e.name),Rn(o,e.name),Rn(l,e.name),Rn(u,e.name),Rn(c,e.name),Rn(B,e.name);const H=new Pt({uid:f,auth:e,email:r,emailVerified:g,displayName:n,isAnonymous:w,photoURL:o,phoneNumber:i,tenantId:l,stsTokenManager:O,createdAt:c,lastLoginAt:B});return p&&Array.isArray(p)&&(H.providerData=p.map(W=>({...W}))),u&&(H._redirectEventId=u),H}static async _fromIdTokenResponse(e,t,n=!1){const r=new Qs;r.updateFromServerResponse(t);const i=new Pt({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:n});return await ea(i),i}static async _fromGetAccountInfoResponse(e,t,n){const r=t.users[0];re(r.localId!==void 0,"internal-error");const i=r.providerUserInfo!==void 0?fp(r.providerUserInfo):[],o=!(r.email&&r.passwordHash)&&!i?.length,l=new Qs;l.updateFromIdToken(n);const u=new Pt({uid:r.localId,auth:e,stsTokenManager:l,isAnonymous:o}),c={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new yu(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!i?.length};return Object.assign(u,c),u}}/**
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
 */const PB=new Map;function Bn(s){yn(s instanceof Function,"Expected a class definition");let e=PB.get(s);return e?(yn(e instanceof s,"Instance stored in cache mismatched with class"),e):(e=new s,PB.set(s,e),e)}/**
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
 */class pp{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}pp.type="NONE";const NB=pp;/**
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
 */function Oo(s,e,t){return`firebase:${s}:${e}:${t}`}class gs{constructor(e,t,n,r=null){this.persistence=e,this.auth=t,this.userKey=n;const{config:i,name:o}=this.auth;this.fullUserKey=Oo(this.userKey,i.apiKey,o),this.fullPersistenceKey=Oo("persistence",i.apiKey,o),this.initialUser=r,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){const e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};const t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),r=>typeof r=="object"&&r!==null&&r.uid===e.uid);if(t.persisted)return{persisted:!0};const n=t.existingValue??null;if(!n||typeof n!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:Pt._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Zo(this.auth,{idToken:e}).catch(()=>{});return t?Pt._fromGetAccountInfoResponse(this.auth,t,e):null}return Pt._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new gs(Bn(NB),e,n);const r=Oo(n,e.config.apiKey,e.name);let i=null,o=null;const l=new Set;for(const p of t){let S=null;try{S=await p._get(r)}catch{l.add(p);continue}if(S)try{let O;if(typeof S=="string"){const H=await Zo(e,{idToken:S}).catch(()=>{});if(!H)break;O=await Pt._fromGetAccountInfoResponse(e,H,S)}else O=Pt._fromJSON(e,S);i=O,o=p;break}catch{}}const u=new Set,c=(await Promise.all(t.map(async p=>{try{if(p._probeAvailability){const{available:S,timedOut:O}=await p._probeAvailability();if(S)return p;O&&(l.add(p),u.add(p));return}if(await p._isAvailable())return p}catch{return}}))).filter(p=>p);let B=c[0]||Bn(NB),f=null;o&&i&&(o!==B&&(f=i),B=o);const g=u.has(B)?i:null,w=c.filter(p=>p._shouldAllowMigration);return!B._shouldAllowMigration||!w.length&&!u.has(B)?new gs(B,e,n,g):(u.has(B)||(B=w[0],f&&await B._set(r,f.toJSON())),await Promise.all(t.map(async p=>{if(p!==B&&!l.has(p))try{await p._remove(r)}catch{}})),new gs(B,e,n,g))}}/**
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
 */function OB(s){const e=s.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(yp(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(mp(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Ep(e))return"Blackberry";if(_p(e))return"Webos";if(gp(e))return"Safari";if((e.includes("chrome/")||Cp(e))&&!e.includes("edge/"))return"Chrome";if(wp(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=s.match(t);if(n?.length===2)return n[1]}return"Other"}function mp(s=nt()){return/firefox\//i.test(s)}function gp(s=nt()){const e=s.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Cp(s=nt()){return/crios\//i.test(s)}function yp(s=nt()){return/iemobile/i.test(s)}function wp(s=nt()){return/android/i.test(s)}function Ep(s=nt()){return/blackberry/i.test(s)}function _p(s=nt()){return/webos/i.test(s)}function sc(s=nt()){return/iphone|ipad|ipod/i.test(s)||/macintosh/i.test(s)&&/mobile/i.test(s)}function LE(s=nt()){return sc(s)&&!!window.navigator?.standalone}function ME(){return Zy()&&document.documentMode===10}function Ip(s=nt()){return sc(s)||wp(s)||_p(s)||Ep(s)||/windows phone/i.test(s)||yp(s)}/**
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
 */function Dp(s,e=[]){let t;switch(s){case"Browser":t=OB(nt());break;case"Worker":t=`${OB(nt())}-${s}`;break;default:t=s}const n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${pr}/${n}`}/**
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
 */class VE{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const n=i=>new Promise((o,l)=>{try{const u=e(i);o(u)}catch(u){l(u)}});n.onAbort=t,this.queue.push(n);const r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(const r of t)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}}/**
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
 */async function GE(s,e={}){return mr(s,"GET","/v2/passwordPolicy",tc(s,e))}/**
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
 */const HE=6;class UE{constructor(e){const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??HE,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const n=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let r=0;r<e.length;r++)n=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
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
 */class JE{constructor(e,t,n,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new xB(this),this.idTokenSubscription=new xB(this),this.beforeStateQueue=new VE(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=lp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Bn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await gs.create(this,e)}catch(n){ni(`Failed to initialize persistence: ${n}`),this.persistenceManager=await gs.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){ni(`Failed to initialize current user: ${n}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;const t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){const n=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&re(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{const t=await Zo(this,{idToken:e}),n=await Pt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(kt(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(l,l))}):this.directlySetCurrentUser(null)}const t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null;let r=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=this.redirectUser?._redirectEventId,l=r?._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===l)&&u?.user&&(r=u.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r,r===t?n:null):this.directlySetCurrentUser(null)}return re(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r,!1,r===t):this.reloadAndSetCurrentUserOrClear(r,r===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await ea(e)}catch(i){if(dp(i))return this.directlySetCurrentUser(null)}const n=t!==null,r=n&&JSON.stringify(e.toJSON())===t;return!n||r?this.directlySetCurrentUser(e,!1,r):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=DE()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(kt(this.app))return Promise.reject(Vn(this));const t=e?$e(e):null;return t&&re(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&re(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return kt(this.app)?Promise.reject(Vn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return kt(this.app)?Promise.reject(Vn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Bn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await GE(this),t=new UE(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new xi("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await FE(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){const n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Bn(e)||this._popupRedirectResolver;re(t,this,"argument-error"),this.redirectPersistenceManager=await gs.create(this,[Bn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(n){const r=n?.message||String(n),i=di(this,"internal-error",`An internal AuthError has occurred: ${r}`);throw i.customData={originalError:n},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){const n=t.storedUser??null;n&&re(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);const e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,r){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let o=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(re(l,this,"internal-error"),l.then(()=>{o||i(this.currentUser)}).catch(u=>{if(!o)if(typeof t!="function"&&t.error)t.error(u);else if(n)n(u);else throw u}),typeof t=="function"){const u=e.addObserver(t,n,r);return()=>{o=!0,u()}}else{const u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e,t=!1,n=!1){const r=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||n)&&r(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){const o=i?.message||String(i),l=di(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw l.customData={originalError:i},l}if(t&&!n){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}r()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return re(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Dp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);const n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(kt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&ni(`Error while retrieving App Check token: ${e.error}`),e?.token}}function gr(s){return $e(s)}class xB{constructor(e){this.auth=e,this.observer=null,this.addObserver=ow(t=>this.observer=t)}get next(){return re(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let rc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function jE(s){rc=s}function qE(s){return rc.loadJS(s)}function KE(){return rc.gapiScript}function zE(s){return`__${s}${Math.floor(Math.random()*1e6)}`}/**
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
 */function WE(s,e){const t=Xu(s,"auth");if(t.isInitialized()){const r=t.getImmediate(),i=t.getOptions();if(ws(i,e??{}))return r;nn(r,"already-initialized")}return t.initialize({options:e})}function $E(s,e){const t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(Bn);e?.errorMap&&s._updateErrorMap(e.errorMap),s._initializeWithPersistence(n,e?.popupRedirectResolver)}function QE(s,e,t){const n=gr(s);re(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");const r=!1,i=bp(e),{host:o,port:l}=YE(e),u=l===null?"":`:${l}`,c={url:`${i}//${o}${u}/`},B=Object.freeze({host:o,port:l,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:r})});if(!n._canInitEmulator){re(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),re(ws(c,n.config.emulator)&&ws(B,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=c,n.emulatorConfig=B,n.settings.appVerificationDisabledForTesting=!0,Li(o)?Xf(`${i}//${o}${u}`):XE()}function bp(s){const e=s.indexOf(":");return e<0?"":s.substr(0,e+1)}function YE(s){const e=bp(s),t=/(\/\/)?([^?#/]+)/.exec(s.substr(e.length));if(!t)return{host:"",port:null};const n=t[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(n);if(r){const i=r[1];return{host:i,port:FB(n.substr(i.length+1))}}else{const[i,o]=n.split(":");return{host:i,port:FB(o)}}}function FB(s){if(!s)return null;const e=Number(s);return isNaN(e)?null:e}function XE(){function s(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",s):s())}/**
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
 */class Tp{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return hn("not implemented")}_getIdTokenResponse(e){return hn("not implemented")}_linkToIdToken(e,t){return hn("not implemented")}_getReauthenticationResolver(e){return hn("not implemented")}}/**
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
 */async function Ys(s,e){return AE(s,"POST","/v1/accounts:signInWithIdp",tc(s,e))}/**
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
 */const ZE="http://localhost";class _s extends Tp{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new _s(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):nn("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:r,...i}=t;if(!n||!r)return null;const o=new _s(n,r);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return Ys(e,t)}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,Ys(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Ys(e,t)}buildRequest(){const e={requestUri:ZE,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Fi(t)}return e}}/**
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
 */class Sa{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Vi extends Sa{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Pn extends Vi{constructor(){super("facebook.com")}static credential(e){return _s._fromParams({providerId:Pn.PROVIDER_ID,signInMethod:Pn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Pn.credentialFromTaggedObject(e)}static credentialFromError(e){return Pn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Pn.credential(e.oauthAccessToken)}catch{return null}}}Pn.FACEBOOK_SIGN_IN_METHOD="facebook.com";Pn.PROVIDER_ID="facebook.com";/**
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
 */class un extends Vi{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return _s._fromParams({providerId:un.PROVIDER_ID,signInMethod:un.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return un.credentialFromTaggedObject(e)}static credentialFromError(e){return un.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return un.credential(t,n)}catch{return null}}}un.GOOGLE_SIGN_IN_METHOD="google.com";un.PROVIDER_ID="google.com";/**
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
 */class Nn extends Vi{constructor(){super("github.com")}static credential(e){return _s._fromParams({providerId:Nn.PROVIDER_ID,signInMethod:Nn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Nn.credentialFromTaggedObject(e)}static credentialFromError(e){return Nn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Nn.credential(e.oauthAccessToken)}catch{return null}}}Nn.GITHUB_SIGN_IN_METHOD="github.com";Nn.PROVIDER_ID="github.com";/**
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
 */class On extends Vi{constructor(){super("twitter.com")}static credential(e,t){return _s._fromParams({providerId:On.PROVIDER_ID,signInMethod:On.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return On.credentialFromTaggedObject(e)}static credentialFromError(e){return On.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return On.credential(t,n)}catch{return null}}}On.TWITTER_SIGN_IN_METHOD="twitter.com";On.PROVIDER_ID="twitter.com";/**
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
 */class or{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,r=!1){const i=await Pt._fromIdTokenResponse(e,n,r),o=LB(n);return new or({user:i,providerId:o,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);const r=LB(n);return new or({user:e,providerId:r,_tokenResponse:n,operationType:t})}}function LB(s){return s.providerId?s.providerId:"phoneNumber"in s?"phone":null}/**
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
 */class ta extends In{constructor(e,t,n,r){super(t.code,t.message),this.operationType=n,this.user=r,Object.setPrototypeOf(this,ta.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,r){return new ta(e,t,n,r)}}function vp(s,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(s):t._getIdTokenResponse(s)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?ta._fromErrorAndOperation(s,i,e,n):i})}async function e_(s,e,t=!1){const n=await fi(s,e._linkToIdToken(s.auth,await s.getIdToken()),t);return or._forOperation(s,"link",n)}/**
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
 */async function t_(s,e,t=!1){const{auth:n}=s;if(kt(n.app))return Promise.reject(Vn(n));const r="reauthenticate";try{const i=await fi(s,vp(n,r,e,s),t);re(i.idToken,n,"internal-error");const o=nc(i.idToken);re(o,n,"internal-error");const{sub:l}=o;return re(s.uid===l,n,"user-mismatch"),or._forOperation(s,r,i)}catch(i){throw i?.code==="auth/user-not-found"&&nn(n,"user-mismatch"),i}}/**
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
 */async function n_(s,e,t=!1){if(kt(s.app))return Promise.reject(Vn(s));const n="signIn",r=await vp(s,n,e),i=await or._fromIdTokenResponse(s,n,r);return t||await s._updateCurrentUser(i.user),i}function s_(s,e,t,n){return $e(s).onIdTokenChanged(e,t,n)}function r_(s,e,t){return $e(s).beforeAuthStateChanged(e,t)}function i_(s,e,t,n){return $e(s).onAuthStateChanged(e,t,n)}function o_(s){return $e(s).signOut()}const na="__sak";/**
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
 */class Ap{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(na,"1"),this.storage.removeItem(na),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const a_=1e3,l_=10;class Sp extends Ap{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Ip(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const n=this.storage.getItem(t),r=this.localCache[t];n!==r&&e(t,r,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,l,u)=>{this.notifyListeners(o,u)});return}const n=e.key;t?this.detachListener():this.stopPolling();const r=()=>{const o=this.storage.getItem(n);!t&&this.localCache[n]===o||this.notifyListeners(n,o)},i=this.storage.getItem(n);ME()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,l_):r()}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const r of Array.from(n))r(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},a_)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}Sp.type="LOCAL";const u_=Sp;/**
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
 */class Rp extends Ap{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Rp.type="SESSION";const kp=Rp;/**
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
 */function c_(s){return Promise.all(s.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class Ra{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(r=>r.isListeningto(e));if(t)return t;const n=new Ra(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:n,eventType:r,data:i}=t.data,o=this.handlersMap[r];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:r});const l=Array.from(o).map(async c=>c(t.origin,i)),u=await c_(l);t.ports[0].postMessage({status:"done",eventId:n,eventType:r,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Ra.receivers=[];/**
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
 */function ic(s="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return s+t}/**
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
 */class h_{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){const r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,o;return new Promise((l,u)=>{const c=ic("",20);r.port1.start();const B=setTimeout(()=>{u(new Error("unsupported_event"))},n);o={messageChannel:r,onMessage(f){const g=f;if(g.data.eventId===c)switch(g.data.status){case"ack":clearTimeout(B),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),l(g.data.response);break;default:clearTimeout(B),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(o),r.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:c,data:t},[r.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function Yt(){return window}function B_(s){Yt().location.href=s}/**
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
 */function Pp(){return typeof Yt().WorkerGlobalScope<"u"&&typeof Yt().importScripts=="function"}async function d_(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function f_(){return navigator?.serviceWorker?.controller||null}function p_(){return Pp()?self:null}/**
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
 */const Np="firebaseLocalStorageDb",m_=1,ar="firebaseLocalStorage",sa="fbase_key",MB="firebase:auth:idb",g_=800,C_=3,VB=800,Gi=2500,Xs="DB_TIMEOUT";class Hi{constructor(e){this.request=e}toPromise(e=Gi){return new Promise((t,n)=>{let r=!1;const i=setTimeout(()=>{if(!r){r=!0;try{this.request.transaction?.abort()}catch{}n(new Error(Xs))}},e);this.request.addEventListener("success",()=>{r||(r=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{r||(r=!0,clearTimeout(i),n(this.request.error))})})}}function ka(s,e){return s.transaction([ar],e?"readwrite":"readonly").objectStore(ar)}function y_(){const s=indexedDB.deleteDatabase(Np);return new Hi(s).toPromise()}function Op(){const s=indexedDB.open(Np,m_);return new Promise((e,t)=>{let n=!1;const r=setTimeout(()=>{n||(n=!0,t(new Error(Xs)))},Gi);s.addEventListener("error",()=>{n||(n=!0,clearTimeout(r),t(s.error))}),s.addEventListener("upgradeneeded",()=>{const i=s.result;try{i.createObjectStore(ar,{keyPath:sa})}catch(o){n||(n=!0,clearTimeout(r),t(o))}}),s.addEventListener("success",async()=>{const i=s.result;if(n){i.close();return}if(clearTimeout(r),i.objectStoreNames.contains(ar))n=!0,e(i);else{i.close();try{await y_();const o=await Op();n=!0,e(o)}catch(o){n||(n=!0,t(o))}}})})}async function w_(s,e,t,n=Gi){const r=ka(s,!0).put({[sa]:e,value:t});return new Hi(r).toPromise(n)}async function E_(s,e){const t=ka(s,!1).get(e),n=await new Hi(t).toPromise();return n===void 0?null:n.value}function __(s,e,t=Gi){const n=ka(s,!0).delete(e);return new Hi(n).toPromise(t)}function I_(s){return s.error?s.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function GB(s,e){if(s===void 0)return!0;try{return JSON.stringify(s.value)!==JSON.stringify(e)}catch{return!0}}function Ll(s,e,t,n=Gi){const r=s.transaction([ar],"readwrite"),i=r.objectStore(ar);return new Promise((o,l)=>{let u=!1,c=!1,B={changed:!0,skipped:!1,existingValue:null};const f=setTimeout(()=>{if(!u){u=!0;try{r.abort()}catch{}l(new Error(Xs))}},n),g=p=>{u||(u=!0,clearTimeout(f),o(p))},w=p=>{u||(u=!0,clearTimeout(f),l(p))};try{r.addEventListener("complete",()=>{c&&g(B)}),r.addEventListener("error",()=>w(r.error??new Error("IndexedDB transaction error"))),r.addEventListener("abort",()=>w(I_(r)));const p=i.get(e);p.addEventListener("error",()=>w(p.error)),p.addEventListener("success",()=>{if(!u)try{const S=p.result,O=S?.value??null,{request:H,changed:W}=t(i,S);if(!H){B={changed:!1,skipped:!0,existingValue:O},c=!0;return}B={changed:W,skipped:!1,existingValue:O},H.addEventListener("error",()=>w(H.error)),H.addEventListener("success",()=>{c=!0})}catch(S){try{r.abort()}catch{}w(S)}})}catch(p){w(p)}})}class xp{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const e=Op();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let r,i=null;try{const o=this._openDb();return i=this.dbPromise,r=await o,t()?await e(r):void 0}catch(o){if(r)r.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){const u=this.dbPromise;this.dbPromise=null;try{(await u).close()}catch{}}if(o instanceof Error&&o.message===Xs||!t()||n++>C_)throw o}}}async initializeServiceWorkerMessaging(){return Pp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ra._getInstance(p_()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await d_(),!this.activeServiceWorker)return;this.sender=new h_(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||f_()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await w_(e,na,"1",VB),await __(e,na,VB)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Xs}}}async _isAvailable(){const{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{const r=await this._withRetries(i=>Ll(i,e,(o,l)=>({changed:GB(l,t),request:o.put({[sa]:e,value:t})})));return this.localCache[e]=t,r})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){const r=await this._withPendingWrite(async()=>{const i=await this._withRetries(o=>Ll(o,e,(l,u)=>{const c=u?.value??null;return n(c)?{changed:GB(u,t),request:l.put({[sa]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return r.skipped?{persisted:!1,existingValue:r.existingValue}:(r.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{const t=await this._withRetries(n=>E_(n,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===Xs&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{const n=await this._withRetries(r=>Ll(r,e,(i,o)=>({changed:o!==void 0,request:i.delete(e)})));return delete this.localCache[e],n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const e=this.pollGeneration;try{const t=await this._withRetries(i=>{const o=ka(i,!1).getAll();return new Hi(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const n=[],r=new Set;if(t.length!==0)for(const{fbase_key:i,value:o}of t)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(o)&&(this.notifyListeners(i,o),n.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}catch(t){return!this.isClosing&&e===this.pollGeneration&&ni(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const r of Array.from(n))r(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{const e=new BroadcastChannel(MB);return e.onmessage=t=>{const n=t.data?.key;typeof n=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,n)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{const t=new BroadcastChannel(MB);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},g_)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}}xp.type="LOCAL";const D_=xp;new Mi(3e4,6e4);/**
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
 */function oc(s,e){return e?Bn(e):(re(s._popupRedirectResolver,s,"argument-error"),s._popupRedirectResolver)}/**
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
 */class ac extends Tp{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Ys(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Ys(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Ys(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function b_(s){return n_(s.auth,new ac(s),s.bypassAuthState)}function T_(s){const{auth:e,user:t}=s;return re(t,e,"internal-error"),t_(t,new ac(s),s.bypassAuthState)}async function v_(s){const{auth:e,user:t}=s;return re(t,e,"internal-error"),e_(t,new ac(s),s.bypassAuthState)}/**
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
 */class Fp{constructor(e,t,n,r,i=!1){this.auth=e,this.resolver=n,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(n){this.pendingPromise&&this.reject(n)}})}async onAuthEvent(e){if(!this.pendingPromise)return;const{urlResponse:t,sessionId:n,postBody:r,tenantId:i,error:o,type:l}=e;if(o){this.reject(o);return}const u={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(u))}catch(c){this.reject(c)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return b_;case"linkViaPopup":case"linkViaRedirect":return v_;case"reauthViaPopup":case"reauthViaRedirect":return T_;default:nn(this.auth,"internal-error")}}resolve(e){yn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){yn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const A_=new Mi(2e3,1e4);async function S_(s,e,t){if(kt(s.app))return Promise.reject(Mt(s,"operation-not-supported-in-this-environment"));const n=gr(s);up(s,e,Sa);const r=oc(n,t);return new fs(n,"signInViaPopup",e,r).executeNotNull()}class fs extends Fp{constructor(e,t,n,r,i){super(e,t,r,i),this.provider=n,this.authWindow=null,this.pollId=null,fs.currentPopupAction&&fs.currentPopupAction.cancel(),fs.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return re(e,this.auth,"internal-error"),e}async onExecution(){yn(this.filter.length===1,"Popup operations only handle one event");const e=ic();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Mt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Mt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,fs.currentPopupAction=null}pollUserCancellation(){const e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Mt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,A_.get())};e()}}fs.currentPopupAction=null;/**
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
 */const R_="pendingRedirect",xo=new Map;class k_ extends Fp{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=xo.get(this.auth._key());if(!e){try{const n=await P_(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}xo.set(this.auth._key(),e)}return this.bypassAuthState||xo.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function P_(s,e){const t=Mp(e),n=Lp(s);if(!await n._isAvailable())return!1;const r=await n._get(t)==="true";return await n._remove(t),r}async function N_(s,e){return Lp(s)._set(Mp(e),"true")}function O_(s,e){xo.set(s._key(),e)}function Lp(s){return Bn(s._redirectPersistence)}function Mp(s){return Oo(R_,s.config.apiKey,s.name)}/**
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
 */function x_(s,e,t){return F_(s,e,t)}async function F_(s,e,t){if(kt(s.app))return Promise.reject(Vn(s));const n=gr(s);up(s,e,Sa),await n._initializationPromise;const r=oc(n,t);return await N_(r,n),r._openRedirect(n,e,"signInViaRedirect")}async function L_(s,e){return await gr(s)._initializationPromise,Vp(s,e,!1)}async function Vp(s,e,t=!1){if(kt(s.app))return Promise.reject(Vn(s));const n=gr(s),r=oc(n,e),o=await new k_(n,r,t).execute();return o&&!t&&(delete o.user._redirectEventId,await n._persistUserIfCurrent(o.user),await n._setRedirectUser(null,e)),o}/**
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
 */const M_=600*1e3;class V_{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!G_(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!Gp(e)){const n=e.error.code?.split("auth/")[1]||"internal-error";t.onError(Mt(this.auth,n))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=M_&&this.cachedEventUids.clear(),this.cachedEventUids.has(HB(e))}saveEventToCache(e){this.cachedEventUids.add(HB(e)),this.lastProcessedEventTime=Date.now()}}function HB(s){return[s.type,s.eventId,s.sessionId,s.tenantId].filter(e=>e).join("-")}function Gp({type:s,error:e}){return s==="unknown"&&e?.code==="auth/no-auth-event"}function G_(s){switch(s.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Gp(s);default:return!1}}/**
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
 */async function H_(s,e={}){return mr(s,"GET","/v1/projects",e)}/**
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
 */const U_=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,J_=/^https?/;async function j_(s){if(s.config.emulator)return;const{authorizedDomains:e}=await H_(s);for(const t of e)try{if(q_(t))return}catch{}nn(s,"unauthorized-domain")}function q_(s){const e=Cu(),{protocol:t,hostname:n}=new URL(e);if(s.startsWith("chrome-extension://")){const o=new URL(s);return o.hostname===""&&n===""?t==="chrome-extension:"&&s.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===n}if(!J_.test(t))return!1;if(U_.test(s))return n===s;const r=s.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(n)}/**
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
 */const K_=new Mi(3e4,6e4);function UB(){const s=Yt().___jsl;if(s?.H){for(const e of Object.keys(s.H))if(s.H[e].r=s.H[e].r||[],s.H[e].L=s.H[e].L||[],s.H[e].r=[...s.H[e].L],s.CP)for(let t=0;t<s.CP.length;t++)s.CP[t]=null}}function z_(s){return new Promise((e,t)=>{function n(){UB(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{UB(),t(Mt(s,"network-request-failed"))},timeout:K_.get()})}if(Yt().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(Yt().gapi?.load)n();else{const r=zE("iframefcb");return Yt()[r]=()=>{gapi.load?n():t(Mt(s,"network-request-failed"))},qE(`${KE()}?onload=${r}`).catch(i=>t(i))}}).catch(e=>{throw Fo=null,e})}let Fo=null;function W_(s){return Fo=Fo||z_(s),Fo}/**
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
 */const $_=new Mi(5e3,15e3),Q_="__/auth/iframe",Y_="emulator/auth/iframe",X_={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Z_=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function eI(s){const e=s.config;re(e.authDomain,s,"auth-domain-config-required");const t=e.emulator?ec(e,Y_):`https://${s.config.authDomain}/${Q_}`,n={apiKey:e.apiKey,appName:s.name,v:pr},r=Z_.get(s.config.apiHost);r&&(n.eid=r);const i=s._getFrameworks();return i.length&&(n.fw=i.join(",")),`${t}?${Fi(n).slice(1)}`}async function tI(s){const e=await W_(s),t=Yt().gapi;return re(t,s,"internal-error"),e.open({where:document.body,url:eI(s),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:X_,dontclear:!0},n=>new Promise(async(r,i)=>{await n.restyle({setHideOnLeave:!1});const o=Mt(s,"network-request-failed"),l=Yt().setTimeout(()=>{i(o)},$_.get());function u(){Yt().clearTimeout(l),r(n)}n.ping(u).then(u,()=>{i(o)})}))}/**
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
 */const nI={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},sI=500,rI=600,iI="_blank",oI="http://localhost";class JB{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function aI(s,e,t,n=sI,r=rI){const i=Math.max((window.screen.availHeight-r)/2,0).toString(),o=Math.max((window.screen.availWidth-n)/2,0).toString();let l="";const u={...nI,width:n.toString(),height:r.toString(),top:i,left:o},c=nt().toLowerCase();t&&(l=Cp(c)?iI:t),mp(c)&&(e=e||oI,u.scrollbars="yes");const B=Object.entries(u).reduce((g,[w,p])=>`${g}${w}=${p},`,"");if(LE(c)&&l!=="_self")return lI(e||"",l),new JB(null);const f=window.open(e||"",l,B);re(f,s,"popup-blocked");try{f.focus()}catch{}return new JB(f)}function lI(s,e){const t=document.createElement("a");t.href=s,t.target=e;const n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}/**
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
 */const uI="__/auth/handler",cI="emulator/auth/handler",hI=encodeURIComponent("fac");async function jB(s,e,t,n,r,i){re(s.config.authDomain,s,"auth-domain-config-required"),re(s.config.apiKey,s,"invalid-api-key");const o={apiKey:s.config.apiKey,appName:s.name,authType:t,redirectUrl:n,v:pr,eventId:r};if(e instanceof Sa){e.setDefaultLanguage(s.languageCode),o.providerId=e.providerId||"",iw(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[B,f]of Object.entries({}))o[B]=f}if(e instanceof Vi){const B=e.getScopes().filter(f=>f!=="");B.length>0&&(o.scopes=B.join(","))}s.tenantId&&(o.tid=s.tenantId);const l=o;for(const B of Object.keys(l))l[B]===void 0&&delete l[B];const u=await s._getAppCheckToken(),c=u?`#${hI}=${encodeURIComponent(u)}`:"";return`${BI(s)}?${Fi(l).slice(1)}${c}`}function BI({config:s}){return s.emulator?ec(s,cI):`https://${s.authDomain}/${uI}`}/**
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
 */const Ml="webStorageSupport";class dI{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=kp,this._completeRedirectFn=Vp,this._overrideRedirectResult=O_}async _openPopup(e,t,n,r){yn(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");const i=await jB(e,t,n,Cu(),r);return aI(e,i,ic())}async _openRedirect(e,t,n,r){await this._originValidation(e);const i=await jB(e,t,n,Cu(),r);return B_(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:r,promise:i}=this.eventManagers[t];return r?Promise.resolve(r):(yn(i,"If manager is not set, promise should be"),i)}const n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){const t=await tI(e),n=new V_(e);return t.register("authEvent",r=>(re(r?.authEvent,e,"invalid-auth-event"),{status:n.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Ml,{type:Ml},r=>{const i=r?.[0]?.[Ml];i!==void 0&&t(!!i),nn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=j_(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Ip()||gp()||sc()}}const fI=dI;var qB="@firebase/auth",KB="1.13.12";/**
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
 */class pI{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){re(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function mI(s){switch(s){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function gI(s){ir(new Es("auth",(e,{options:t})=>{const n=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:l}=n.options;re(o&&!o.includes(":"),"invalid-api-key",{appName:n.name});const u={apiKey:o,authDomain:l,clientPlatform:s,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Dp(s)},c=new JE(n,r,i,u);return $E(c,t),c},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),ir(new Es("auth-internal",e=>{const t=gr(e.getProvider("auth").getImmediate());return(n=>new pI(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Mn(qB,KB,mI(s)),Mn(qB,KB,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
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
 */function CI(){return document.getElementsByTagName("head")?.[0]??document}function yI(s){return new Promise((e,t)=>{const n=document.createElement("script");try{wE(n,s)}catch(r){t(r);return}n.onload=e,n.onerror=r=>{const i=Mt("internal-error");i.customData=r,t(i)},n.type="text/javascript",n.charset="UTF-8",CI().appendChild(n)})}/**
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
 */const wI=300,EI=Yf("authIdTokenMaxAge")||wI;let zB=null;const _I=s=>async e=>{const t=e&&await e.getIdTokenResult(),n=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(n&&n>EI)return;const r=t?.token;zB!==r&&(zB=r,await fetch(s,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function II(s=np()){const e=Xu(s,"auth");if(e.isInitialized())return e.getImmediate();const t=WE(s,{popupRedirectResolver:fI,persistence:[D_,u_,kp]}),n=Yf("authTokenSyncURL");if(n&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(n,location.origin);if(location.origin===i.origin){const o=_I(i.toString());r_(t,o,()=>o(t.currentUser)),s_(t,l=>o(l))}}const r=$f("auth");return r&&QE(t,`http://${r}`),t}jE({loadJS:yI,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});gI("Browser");var DI="firebase",bI="13.5.0";/**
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
 */Mn(DI,bI,"app");const TI={apiKey:"AIzaSyAWeHbqIY-bD4TInKs2wPoVY0qmkT0rPLU",authDomain:"tuitype.firebaseapp.com",projectId:"tuitype",appId:"1:770423004269:web:0dace99a3b567cde2b7364",messagingSenderId:"770423004269"};let vI,Vl;function Hp(){return vI??=tp(TI)}function lc(){return Vl||(Vl=II(Hp())),Vl}const AI=s=>s?{uid:s.uid,email:s.email,name:s.displayName}:null;function SI(s){const e=lc();return L_(e).catch(()=>{}),i_(e,t=>s(AI(t)))}let Lo=!1;const RI=()=>Lo;async function kI(){const s=lc(),e=new un;e.setCustomParameters({prompt:"select_account"});try{return Lo=!0,await S_(s,e),null}catch(t){Lo=!1;const n=t.code??"";return n==="auth/popup-blocked"||n==="auth/operation-not-supported-in-this-environment"?(await x_(s,e),null):n==="auth/popup-closed-by-user"||n==="auth/cancelled-popup-request"?null:n||"sign-in failed"}finally{Lo=!1}}async function PI(){await o_(lc())}var WB=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Gn,Up;(function(){var s;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(v,E){function I(){}I.prototype=E.prototype,v.F=E.prototype,v.prototype=new I,v.prototype.constructor=v,v.D=function(A,T,k){for(var _=Array(arguments.length-2),ct=2;ct<arguments.length;ct++)_[ct-2]=arguments[ct];return E.prototype[T].apply(A,_)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,t),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(v,E,I){I||(I=0);const A=Array(16);if(typeof E=="string")for(var T=0;T<16;++T)A[T]=E.charCodeAt(I++)|E.charCodeAt(I++)<<8|E.charCodeAt(I++)<<16|E.charCodeAt(I++)<<24;else for(T=0;T<16;++T)A[T]=E[I++]|E[I++]<<8|E[I++]<<16|E[I++]<<24;E=v.g[0],I=v.g[1],T=v.g[2];let k=v.g[3],_;_=E+(k^I&(T^k))+A[0]+3614090360&4294967295,E=I+(_<<7&4294967295|_>>>25),_=k+(T^E&(I^T))+A[1]+3905402710&4294967295,k=E+(_<<12&4294967295|_>>>20),_=T+(I^k&(E^I))+A[2]+606105819&4294967295,T=k+(_<<17&4294967295|_>>>15),_=I+(E^T&(k^E))+A[3]+3250441966&4294967295,I=T+(_<<22&4294967295|_>>>10),_=E+(k^I&(T^k))+A[4]+4118548399&4294967295,E=I+(_<<7&4294967295|_>>>25),_=k+(T^E&(I^T))+A[5]+1200080426&4294967295,k=E+(_<<12&4294967295|_>>>20),_=T+(I^k&(E^I))+A[6]+2821735955&4294967295,T=k+(_<<17&4294967295|_>>>15),_=I+(E^T&(k^E))+A[7]+4249261313&4294967295,I=T+(_<<22&4294967295|_>>>10),_=E+(k^I&(T^k))+A[8]+1770035416&4294967295,E=I+(_<<7&4294967295|_>>>25),_=k+(T^E&(I^T))+A[9]+2336552879&4294967295,k=E+(_<<12&4294967295|_>>>20),_=T+(I^k&(E^I))+A[10]+4294925233&4294967295,T=k+(_<<17&4294967295|_>>>15),_=I+(E^T&(k^E))+A[11]+2304563134&4294967295,I=T+(_<<22&4294967295|_>>>10),_=E+(k^I&(T^k))+A[12]+1804603682&4294967295,E=I+(_<<7&4294967295|_>>>25),_=k+(T^E&(I^T))+A[13]+4254626195&4294967295,k=E+(_<<12&4294967295|_>>>20),_=T+(I^k&(E^I))+A[14]+2792965006&4294967295,T=k+(_<<17&4294967295|_>>>15),_=I+(E^T&(k^E))+A[15]+1236535329&4294967295,I=T+(_<<22&4294967295|_>>>10),_=E+(T^k&(I^T))+A[1]+4129170786&4294967295,E=I+(_<<5&4294967295|_>>>27),_=k+(I^T&(E^I))+A[6]+3225465664&4294967295,k=E+(_<<9&4294967295|_>>>23),_=T+(E^I&(k^E))+A[11]+643717713&4294967295,T=k+(_<<14&4294967295|_>>>18),_=I+(k^E&(T^k))+A[0]+3921069994&4294967295,I=T+(_<<20&4294967295|_>>>12),_=E+(T^k&(I^T))+A[5]+3593408605&4294967295,E=I+(_<<5&4294967295|_>>>27),_=k+(I^T&(E^I))+A[10]+38016083&4294967295,k=E+(_<<9&4294967295|_>>>23),_=T+(E^I&(k^E))+A[15]+3634488961&4294967295,T=k+(_<<14&4294967295|_>>>18),_=I+(k^E&(T^k))+A[4]+3889429448&4294967295,I=T+(_<<20&4294967295|_>>>12),_=E+(T^k&(I^T))+A[9]+568446438&4294967295,E=I+(_<<5&4294967295|_>>>27),_=k+(I^T&(E^I))+A[14]+3275163606&4294967295,k=E+(_<<9&4294967295|_>>>23),_=T+(E^I&(k^E))+A[3]+4107603335&4294967295,T=k+(_<<14&4294967295|_>>>18),_=I+(k^E&(T^k))+A[8]+1163531501&4294967295,I=T+(_<<20&4294967295|_>>>12),_=E+(T^k&(I^T))+A[13]+2850285829&4294967295,E=I+(_<<5&4294967295|_>>>27),_=k+(I^T&(E^I))+A[2]+4243563512&4294967295,k=E+(_<<9&4294967295|_>>>23),_=T+(E^I&(k^E))+A[7]+1735328473&4294967295,T=k+(_<<14&4294967295|_>>>18),_=I+(k^E&(T^k))+A[12]+2368359562&4294967295,I=T+(_<<20&4294967295|_>>>12),_=E+(I^T^k)+A[5]+4294588738&4294967295,E=I+(_<<4&4294967295|_>>>28),_=k+(E^I^T)+A[8]+2272392833&4294967295,k=E+(_<<11&4294967295|_>>>21),_=T+(k^E^I)+A[11]+1839030562&4294967295,T=k+(_<<16&4294967295|_>>>16),_=I+(T^k^E)+A[14]+4259657740&4294967295,I=T+(_<<23&4294967295|_>>>9),_=E+(I^T^k)+A[1]+2763975236&4294967295,E=I+(_<<4&4294967295|_>>>28),_=k+(E^I^T)+A[4]+1272893353&4294967295,k=E+(_<<11&4294967295|_>>>21),_=T+(k^E^I)+A[7]+4139469664&4294967295,T=k+(_<<16&4294967295|_>>>16),_=I+(T^k^E)+A[10]+3200236656&4294967295,I=T+(_<<23&4294967295|_>>>9),_=E+(I^T^k)+A[13]+681279174&4294967295,E=I+(_<<4&4294967295|_>>>28),_=k+(E^I^T)+A[0]+3936430074&4294967295,k=E+(_<<11&4294967295|_>>>21),_=T+(k^E^I)+A[3]+3572445317&4294967295,T=k+(_<<16&4294967295|_>>>16),_=I+(T^k^E)+A[6]+76029189&4294967295,I=T+(_<<23&4294967295|_>>>9),_=E+(I^T^k)+A[9]+3654602809&4294967295,E=I+(_<<4&4294967295|_>>>28),_=k+(E^I^T)+A[12]+3873151461&4294967295,k=E+(_<<11&4294967295|_>>>21),_=T+(k^E^I)+A[15]+530742520&4294967295,T=k+(_<<16&4294967295|_>>>16),_=I+(T^k^E)+A[2]+3299628645&4294967295,I=T+(_<<23&4294967295|_>>>9),_=E+(T^(I|~k))+A[0]+4096336452&4294967295,E=I+(_<<6&4294967295|_>>>26),_=k+(I^(E|~T))+A[7]+1126891415&4294967295,k=E+(_<<10&4294967295|_>>>22),_=T+(E^(k|~I))+A[14]+2878612391&4294967295,T=k+(_<<15&4294967295|_>>>17),_=I+(k^(T|~E))+A[5]+4237533241&4294967295,I=T+(_<<21&4294967295|_>>>11),_=E+(T^(I|~k))+A[12]+1700485571&4294967295,E=I+(_<<6&4294967295|_>>>26),_=k+(I^(E|~T))+A[3]+2399980690&4294967295,k=E+(_<<10&4294967295|_>>>22),_=T+(E^(k|~I))+A[10]+4293915773&4294967295,T=k+(_<<15&4294967295|_>>>17),_=I+(k^(T|~E))+A[1]+2240044497&4294967295,I=T+(_<<21&4294967295|_>>>11),_=E+(T^(I|~k))+A[8]+1873313359&4294967295,E=I+(_<<6&4294967295|_>>>26),_=k+(I^(E|~T))+A[15]+4264355552&4294967295,k=E+(_<<10&4294967295|_>>>22),_=T+(E^(k|~I))+A[6]+2734768916&4294967295,T=k+(_<<15&4294967295|_>>>17),_=I+(k^(T|~E))+A[13]+1309151649&4294967295,I=T+(_<<21&4294967295|_>>>11),_=E+(T^(I|~k))+A[4]+4149444226&4294967295,E=I+(_<<6&4294967295|_>>>26),_=k+(I^(E|~T))+A[11]+3174756917&4294967295,k=E+(_<<10&4294967295|_>>>22),_=T+(E^(k|~I))+A[2]+718787259&4294967295,T=k+(_<<15&4294967295|_>>>17),_=I+(k^(T|~E))+A[9]+3951481745&4294967295,v.g[0]=v.g[0]+E&4294967295,v.g[1]=v.g[1]+(T+(_<<21&4294967295|_>>>11))&4294967295,v.g[2]=v.g[2]+T&4294967295,v.g[3]=v.g[3]+k&4294967295}n.prototype.v=function(v,E){E===void 0&&(E=v.length);const I=E-this.blockSize,A=this.C;let T=this.h,k=0;for(;k<E;){if(T==0)for(;k<=I;)r(this,v,k),k+=this.blockSize;if(typeof v=="string"){for(;k<E;)if(A[T++]=v.charCodeAt(k++),T==this.blockSize){r(this,A),T=0;break}}else for(;k<E;)if(A[T++]=v[k++],T==this.blockSize){r(this,A),T=0;break}}this.h=T,this.o+=E},n.prototype.A=function(){var v=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);v[0]=128;for(var E=1;E<v.length-8;++E)v[E]=0;E=this.o*8;for(var I=v.length-8;I<v.length;++I)v[I]=E&255,E/=256;for(this.v(v),v=Array(16),E=0,I=0;I<4;++I)for(let A=0;A<32;A+=8)v[E++]=this.g[I]>>>A&255;return v};function i(v,E){var I=l;return Object.prototype.hasOwnProperty.call(I,v)?I[v]:I[v]=E(v)}function o(v,E){this.h=E;const I=[];let A=!0;for(let T=v.length-1;T>=0;T--){const k=v[T]|0;A&&k==E||(I[T]=k,A=!1)}this.g=I}var l={};function u(v){return-128<=v&&v<128?i(v,function(E){return new o([E|0],E<0?-1:0)}):new o([v|0],v<0?-1:0)}function c(v){if(isNaN(v)||!isFinite(v))return f;if(v<0)return O(c(-v));const E=[];let I=1;for(let A=0;v>=I;A++)E[A]=v/I|0,I*=4294967296;return new o(E,0)}function B(v,E){if(v.length==0)throw Error("number format error: empty string");if(E=E||10,E<2||36<E)throw Error("radix out of range: "+E);if(v.charAt(0)=="-")return O(B(v.substring(1),E));if(v.indexOf("-")>=0)throw Error('number format error: interior "-" character');const I=c(Math.pow(E,8));let A=f;for(let k=0;k<v.length;k+=8){var T=Math.min(8,v.length-k);const _=parseInt(v.substring(k,k+T),E);T<8?(T=c(Math.pow(E,T)),A=A.j(T).add(c(_))):(A=A.j(I),A=A.add(c(_)))}return A}var f=u(0),g=u(1),w=u(16777216);s=o.prototype,s.m=function(){if(S(this))return-O(this).m();let v=0,E=1;for(let I=0;I<this.g.length;I++){const A=this.i(I);v+=(A>=0?A:4294967296+A)*E,E*=4294967296}return v},s.toString=function(v){if(v=v||10,v<2||36<v)throw Error("radix out of range: "+v);if(p(this))return"0";if(S(this))return"-"+O(this).toString(v);const E=c(Math.pow(v,6));var I=this;let A="";for(;;){const T=Y(I,E).g;I=H(I,T.j(E));let k=((I.g.length>0?I.g[0]:I.h)>>>0).toString(v);if(I=T,p(I))return k+A;for(;k.length<6;)k="0"+k;A=k+A}},s.i=function(v){return v<0?0:v<this.g.length?this.g[v]:this.h};function p(v){if(v.h!=0)return!1;for(let E=0;E<v.g.length;E++)if(v.g[E]!=0)return!1;return!0}function S(v){return v.h==-1}s.l=function(v){return v=H(this,v),S(v)?-1:p(v)?0:1};function O(v){const E=v.g.length,I=[];for(let A=0;A<E;A++)I[A]=~v.g[A];return new o(I,~v.h).add(g)}s.abs=function(){return S(this)?O(this):this},s.add=function(v){const E=Math.max(this.g.length,v.g.length),I=[];let A=0;for(let T=0;T<=E;T++){let k=A+(this.i(T)&65535)+(v.i(T)&65535),_=(k>>>16)+(this.i(T)>>>16)+(v.i(T)>>>16);A=_>>>16,k&=65535,_&=65535,I[T]=_<<16|k}return new o(I,I[I.length-1]&-2147483648?-1:0)};function H(v,E){return v.add(O(E))}s.j=function(v){if(p(this)||p(v))return f;if(S(this))return S(v)?O(this).j(O(v)):O(O(this).j(v));if(S(v))return O(this.j(O(v)));if(this.l(w)<0&&v.l(w)<0)return c(this.m()*v.m());const E=this.g.length+v.g.length,I=[];for(var A=0;A<2*E;A++)I[A]=0;for(A=0;A<this.g.length;A++)for(let T=0;T<v.g.length;T++){const k=this.i(A)>>>16,_=this.i(A)&65535,ct=v.i(T)>>>16,ss=v.i(T)&65535;I[2*A+2*T]+=_*ss,W(I,2*A+2*T),I[2*A+2*T+1]+=k*ss,W(I,2*A+2*T+1),I[2*A+2*T+1]+=_*ct,W(I,2*A+2*T+1),I[2*A+2*T+2]+=k*ct,W(I,2*A+2*T+2)}for(v=0;v<E;v++)I[v]=I[2*v+1]<<16|I[2*v];for(v=E;v<2*E;v++)I[v]=0;return new o(I,0)};function W(v,E){for(;(v[E]&65535)!=v[E];)v[E+1]+=v[E]>>>16,v[E]&=65535,E++}function G(v,E){this.g=v,this.h=E}function Y(v,E){if(p(E))throw Error("division by zero");if(p(v))return new G(f,f);if(S(v))return E=Y(O(v),E),new G(O(E.g),O(E.h));if(S(E))return E=Y(v,O(E)),new G(O(E.g),E.h);if(v.g.length>30){if(S(v)||S(E))throw Error("slowDivide_ only works with positive integers.");for(var I=g,A=E;A.l(v)<=0;)I=Ee(I),A=Ee(A);var T=me(I,1),k=me(A,1);for(A=me(A,2),I=me(I,2);!p(A);){var _=k.add(A);_.l(v)<=0&&(T=T.add(I),k=_),A=me(A,1),I=me(I,1)}return E=H(v,T.j(E)),new G(T,E)}for(T=f;v.l(E)>=0;){for(I=Math.max(1,Math.floor(v.m()/E.m())),A=Math.ceil(Math.log(I)/Math.LN2),A=A<=48?1:Math.pow(2,A-48),k=c(I),_=k.j(E);S(_)||_.l(v)>0;)I-=A,k=c(I),_=k.j(E);p(k)&&(k=g),T=T.add(k),v=H(v,_)}return new G(T,v)}s.B=function(v){return Y(this,v).h},s.and=function(v){const E=Math.max(this.g.length,v.g.length),I=[];for(let A=0;A<E;A++)I[A]=this.i(A)&v.i(A);return new o(I,this.h&v.h)},s.or=function(v){const E=Math.max(this.g.length,v.g.length),I=[];for(let A=0;A<E;A++)I[A]=this.i(A)|v.i(A);return new o(I,this.h|v.h)},s.xor=function(v){const E=Math.max(this.g.length,v.g.length),I=[];for(let A=0;A<E;A++)I[A]=this.i(A)^v.i(A);return new o(I,this.h^v.h)};function Ee(v){const E=v.g.length+1,I=[];for(let A=0;A<E;A++)I[A]=v.i(A)<<1|v.i(A-1)>>>31;return new o(I,v.h)}function me(v,E){const I=E>>5;E%=32;const A=v.g.length-I,T=[];for(let k=0;k<A;k++)T[k]=E>0?v.i(k+I)>>>E|v.i(k+I+1)<<32-E:v.i(k+I);return new o(T,v.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,Up=n,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=c,o.fromString=B,Gn=o}).apply(typeof WB<"u"?WB:typeof self<"u"?self:typeof window<"u"?window:{});function ze(s,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?s!==e||!n:!e.has(s))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(s):n?n.value:e.get(s)}var mo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Jp,Xr,jp,Mo,wu,qp,Kp,zp;(function(){var s,e=Object.defineProperty;function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof mo=="object"&&mo];for(var h=0;h<a.length;++h){var d=a[h];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var n=t(this);function r(a,h){if(h)e:{var d=n;a=a.split(".");for(var m=0;m<a.length-1;m++){var R=a[m];if(!(R in d))break e;d=d[R]}a=a[a.length-1],m=d[a],h=h(m),h!=m&&h!=null&&e(d,a,{configurable:!0,writable:!0,value:h})}}r("Symbol.dispose",function(a){return a||Symbol("Symbol.dispose")}),r("Array.prototype.values",function(a){return a||function(){return this[Symbol.iterator]()}}),r("Object.entries",function(a){return a||function(h){var d=[],m;for(m in h)Object.prototype.hasOwnProperty.call(h,m)&&d.push([m,h[m]]);return d}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function l(a){var h=typeof a;return h=="object"&&a!=null||h=="function"}function u(a,h,d){return a.call.apply(a.bind,arguments)}function c(a,h,d){return c=u,c.apply(null,arguments)}function B(a,h){var d=Array.prototype.slice.call(arguments,1);return function(){var m=d.slice();return m.push.apply(m,arguments),a.apply(this,m)}}function f(a,h){function d(){}d.prototype=h.prototype,a.Z=h.prototype,a.prototype=new d,a.prototype.constructor=a,a.Ob=function(m,R,P){for(var j=Array(arguments.length-2),le=2;le<arguments.length;le++)j[le-2]=arguments[le];return h.prototype[R].apply(m,j)}}var g=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?a=>a&&AsyncContext.Snapshot.wrap(a):a=>a;function w(a){const h=a.length;if(h>0){const d=Array(h);for(let m=0;m<h;m++)d[m]=a[m];return d}return[]}function p(a,h){for(let m=1;m<arguments.length;m++){const R=arguments[m];var d=typeof R;if(d=d!="object"?d:R?Array.isArray(R)?"array":d:"null",d=="array"||d=="object"&&typeof R.length=="number"){d=a.length||0;const P=R.length||0;a.length=d+P;for(let j=0;j<P;j++)a[d+j]=R[j]}else a.push(R)}}class S{constructor(h,d){this.i=h,this.j=d,this.h=0,this.g=null}get(){let h;return this.h>0?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function O(a){o.setTimeout(()=>{throw a},0)}function H(){var a=v;let h=null;return a.g&&(h=a.g,a.g=a.g.next,a.g||(a.h=null),h.next=null),h}class W{constructor(){this.h=this.g=null}add(h,d){const m=G.get();m.set(h,d),this.h?this.h.next=m:this.g=m,this.h=m}}var G=new S(()=>new Y,a=>a.reset());class Y{constructor(){this.next=this.g=this.h=null}set(h,d){this.h=h,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let Ee,me=!1,v=new W,E=()=>{const a=Promise.resolve(void 0);Ee=()=>{a.then(I)}};function I(){for(var a;a=H();){try{a.h.call(a.g)}catch(d){O(d)}var h=G;h.j(a),h.h<100&&(h.h++,a.next=h.g,h.g=a)}me=!1}function A(){this.u=this.u,this.C=this.C}A.prototype.u=!1,A.prototype.dispose=function(){this.u||(this.u=!0,this.N())},A.prototype[Symbol.dispose]=function(){this.dispose()},A.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function T(a,h){this.type=a,this.g=this.target=h,this.defaultPrevented=!1}T.prototype.h=function(){this.defaultPrevented=!0};var k=(function(){if(!o.addEventListener||!Object.defineProperty)return!1;var a=!1,h=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const d=()=>{};o.addEventListener("test",d,h),o.removeEventListener("test",d,h)}catch{}return a})();function _(a){return/^[\s\xa0]*$/.test(a)}function ct(a,h){T.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a&&this.init(a,h)}f(ct,T),ct.prototype.init=function(a,h){const d=this.type=a.type,m=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;this.target=a.target||a.srcElement,this.g=h,h=a.relatedTarget,h||(d=="mouseover"?h=a.fromElement:d=="mouseout"&&(h=a.toElement)),this.relatedTarget=h,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=a.pointerType,this.state=a.state,this.i=a,a.defaultPrevented&&ct.Z.h.call(this)},ct.prototype.h=function(){ct.Z.h.call(this);const a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var ss="closure_listenable_"+(Math.random()*1e6|0),oC=0;function aC(a,h,d,m,R){this.listener=a,this.proxy=null,this.src=h,this.type=d,this.capture=!!m,this.ha=R,this.key=++oC,this.da=this.fa=!1}function Xi(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Zi(a,h,d){for(const m in a)h.call(d,a[m],m,a)}function lC(a,h){for(const d in a)h.call(void 0,a[d],d,a)}function hh(a){const h={};for(const d in a)h[d]=a[d];return h}const Bh="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function dh(a,h){let d,m;for(let R=1;R<arguments.length;R++){m=arguments[R];for(d in m)a[d]=m[d];for(let P=0;P<Bh.length;P++)d=Bh[P],Object.prototype.hasOwnProperty.call(m,d)&&(a[d]=m[d])}}function eo(a){this.src=a,this.g={},this.h=0}eo.prototype.add=function(a,h,d,m,R){const P=a.toString();a=this.g[P],a||(a=this.g[P]=[],this.h++);const j=il(a,h,m,R);return j>-1?(h=a[j],d||(h.fa=!1)):(h=new aC(h,this.src,P,!!m,R),h.fa=d,a.push(h)),h};function rl(a,h){const d=h.type;if(d in a.g){var m=a.g[d],R=Array.prototype.indexOf.call(m,h,void 0),P;(P=R>=0)&&Array.prototype.splice.call(m,R,1),P&&(Xi(h),a.g[d].length==0&&(delete a.g[d],a.h--))}}function il(a,h,d,m){for(let R=0;R<a.length;++R){const P=a[R];if(!P.da&&P.listener==h&&P.capture==!!d&&P.ha==m)return R}return-1}var ol="closure_lm_"+(Math.random()*1e6|0),al={};function fh(a,h,d,m,R){if(Array.isArray(h)){for(let P=0;P<h.length;P++)fh(a,h[P],d,m,R);return null}return d=gh(d),a&&a[ss]?a.J(h,d,l(m)?!!m.capture:!1,R):uC(a,h,d,!1,m,R)}function uC(a,h,d,m,R,P){if(!h)throw Error("Invalid event type");const j=l(R)?!!R.capture:!!R;let le=ul(a);if(le||(a[ol]=le=new eo(a)),d=le.add(h,d,m,j,P),d.proxy)return d;if(m=cC(),d.proxy=m,m.src=a,m.listener=d,a.addEventListener)k||(R=j),R===void 0&&(R=!1),a.addEventListener(h.toString(),m,R);else if(a.attachEvent)a.attachEvent(mh(h.toString()),m);else if(a.addListener&&a.removeListener)a.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return d}function cC(){function a(d){return h.call(a.src,a.listener,d)}const h=hC;return a}function ph(a,h,d,m,R){if(Array.isArray(h))for(var P=0;P<h.length;P++)ph(a,h[P],d,m,R);else m=l(m)?!!m.capture:!!m,d=gh(d),a&&a[ss]?(a=a.i,P=String(h).toString(),P in a.g&&(h=a.g[P],d=il(h,d,m,R),d>-1&&(Xi(h[d]),Array.prototype.splice.call(h,d,1),h.length==0&&(delete a.g[P],a.h--)))):a&&(a=ul(a))&&(h=a.g[h.toString()],a=-1,h&&(a=il(h,d,m,R)),(d=a>-1?h[a]:null)&&ll(d))}function ll(a){if(typeof a!="number"&&a&&!a.da){var h=a.src;if(h&&h[ss])rl(h.i,a);else{var d=a.type,m=a.proxy;h.removeEventListener?h.removeEventListener(d,m,a.capture):h.detachEvent?h.detachEvent(mh(d),m):h.addListener&&h.removeListener&&h.removeListener(m),(d=ul(h))?(rl(d,a),d.h==0&&(d.src=null,h[ol]=null)):Xi(a)}}}function mh(a){return a in al?al[a]:al[a]="on"+a}function hC(a,h){if(a.da)a=!0;else{h=new ct(h,this);const d=a.listener,m=a.ha||a.src;a.fa&&ll(a),a=d.call(m,h)}return a}function ul(a){return a=a[ol],a instanceof eo?a:null}var cl="__closure_events_fn_"+(Math.random()*1e9>>>0);function gh(a){return typeof a=="function"?a:(a[cl]||(a[cl]=function(h){return a.handleEvent(h)}),a[cl])}function Ye(){A.call(this),this.i=new eo(this),this.M=this,this.G=null}f(Ye,A),Ye.prototype[ss]=!0,Ye.prototype.removeEventListener=function(a,h,d,m){ph(this,a,h,d,m)};function rt(a,h){var d,m=a.G;if(m)for(d=[];m;m=m.G)d.push(m);if(a=a.M,m=h.type||h,typeof h=="string")h=new T(h,a);else if(h instanceof T)h.target=h.target||a;else{var R=h;h=new T(m,a),dh(h,R)}R=!0;let P,j;if(d)for(j=d.length-1;j>=0;j--)P=h.g=d[j],R=to(P,m,!0,h)&&R;if(P=h.g=a,R=to(P,m,!0,h)&&R,R=to(P,m,!1,h)&&R,d)for(j=0;j<d.length;j++)P=h.g=d[j],R=to(P,m,!1,h)&&R}Ye.prototype.N=function(){if(Ye.Z.N.call(this),this.i){var a=this.i;for(const h in a.g){const d=a.g[h];for(let m=0;m<d.length;m++)Xi(d[m]);delete a.g[h],a.h--}}this.G=null},Ye.prototype.J=function(a,h,d,m){return this.i.add(String(a),h,!1,d,m)},Ye.prototype.K=function(a,h,d,m){return this.i.add(String(a),h,!0,d,m)};function to(a,h,d,m){if(h=a.i.g[String(h)],!h)return!0;h=h.concat();let R=!0;for(let P=0;P<h.length;++P){const j=h[P];if(j&&!j.da&&j.capture==d){const le=j.listener,Oe=j.ha||j.src;j.fa&&rl(a.i,j),R=le.call(Oe,m)!==!1&&R}}return R&&!m.defaultPrevented}function BC(a,h){if(typeof a!="function")if(a&&typeof a.handleEvent=="function")a=c(a.handleEvent,a);else throw Error("Invalid listener argument");return Number(h)>2147483647?-1:o.setTimeout(a,h||0)}function Ch(a){a.g=BC(()=>{a.g=null,a.i&&(a.i=!1,Ch(a))},a.l);const h=a.h;a.h=null,a.m.apply(null,h)}class dC extends A{constructor(h,d){super(),this.m=h,this.l=d,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:Ch(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Sr(a){A.call(this),this.h=a,this.g={}}f(Sr,A);var yh=[];function wh(a){Zi(a.g,function(h,d){this.g.hasOwnProperty(d)&&ll(h)},a),a.g={}}Sr.prototype.N=function(){Sr.Z.N.call(this),wh(this)},Sr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var hl=o.JSON.stringify,fC=o.JSON.parse,pC=class{stringify(a){return o.JSON.stringify(a,void 0)}parse(a){return o.JSON.parse(a,void 0)}};function Eh(){}function _h(){}var Rr={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Bl(){T.call(this,"d")}f(Bl,T);function dl(){T.call(this,"c")}f(dl,T);var rs={},Ih=null;function no(){return Ih=Ih||new Ye}rs.Ia="serverreachability";function Dh(a){T.call(this,rs.Ia,a)}f(Dh,T);function kr(a){const h=no();rt(h,new Dh(h))}rs.STAT_EVENT="statevent";function bh(a,h){T.call(this,rs.STAT_EVENT,a),this.stat=h}f(bh,T);function it(a){const h=no();rt(h,new bh(h,a))}rs.Ja="timingevent";function Th(a,h){T.call(this,rs.Ja,a),this.size=h}f(Th,T);function Pr(a,h){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){a()},h)}function Nr(){this.g=!0}Nr.prototype.ua=function(){this.g=!1};function mC(a,h,d,m,R,P){a.info(function(){if(a.g)if(P){var j="",le=P.split("&");for(let ye=0;ye<le.length;ye++){var Oe=le[ye].split("=");if(Oe.length>1){const Le=Oe[0];Oe=Oe[1];const Ut=Le.split("_");j=Ut.length>=2&&Ut[1]=="type"?j+(Le+"="+Oe+"&"):j+(Le+"=redacted&")}}}else j=null;else j=P;return"XMLHTTP REQ ("+m+") [attempt "+R+"]: "+h+`
`+d+`
`+j})}function gC(a,h,d,m,R,P,j){a.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+R+"]: "+h+`
`+d+`
`+P+" "+j})}function Os(a,h,d,m){a.info(function(){return"XMLHTTP TEXT ("+h+"): "+yC(a,d)+(m?" "+m:"")})}function CC(a,h){a.info(function(){return"TIMEOUT: "+h})}Nr.prototype.info=function(){};function yC(a,h){if(!a.g)return h;if(!h)return null;try{const P=JSON.parse(h);if(P){for(a=0;a<P.length;a++)if(Array.isArray(P[a])){var d=P[a];if(!(d.length<2)){var m=d[1];if(Array.isArray(m)&&!(m.length<1)){var R=m[0];if(R!="noop"&&R!="stop"&&R!="close")for(let j=1;j<m.length;j++)m[j]=""}}}}return hl(P)}catch{return h}}var so={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},vh={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Ah;function fl(){}f(fl,Eh),fl.prototype.g=function(){return new XMLHttpRequest},Ah=new fl;function Or(a){return encodeURIComponent(String(a))}function wC(a){var h=1;a=a.split(":");const d=[];for(;h>0&&a.length;)d.push(a.shift()),h--;return a.length&&d.push(a.join(":")),d}function Dn(a,h,d,m){this.j=a,this.i=h,this.l=d,this.S=m||1,this.V=new Sr(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Sh}function Sh(){this.i=null,this.g="",this.h=!1}var Rh={},pl={};function ml(a,h,d){a.M=1,a.A=io(Ht(h)),a.u=d,a.R=!0,kh(a,null)}function kh(a,h){a.F=Date.now(),ro(a),a.B=Ht(a.A);var d=a.B,m=a.S;Array.isArray(m)||(m=[String(m)]),jh(d.i,"t",m),a.C=0,d=a.j.L,a.h=new Sh,a.g=lB(a.j,d?h:null,!a.u),a.P>0&&(a.O=new dC(c(a.Y,a,a.g),a.P)),h=a.V,d=a.g,m=a.ba;var R="readystatechange";Array.isArray(R)||(R&&(yh[0]=R.toString()),R=yh);for(let P=0;P<R.length;P++){const j=fh(d,R[P],m||h.handleEvent,!1,h.h||h);if(!j)break;h.g[j.key]=j}h=a.J?hh(a.J):{},a.u?(a.v||(a.v="POST"),h["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.B,a.v,a.u,h)):(a.v="GET",a.g.ea(a.B,a.v,null,h)),kr(),mC(a.i,a.v,a.B,a.l,a.S,a.u)}Dn.prototype.ba=function(a){a=a.target;const h=this.O;h&&vn(a)==3?h.j():this.Y(a)},Dn.prototype.Y=function(a){try{if(a==this.g)e:{const le=vn(this.g),Oe=this.g.ya(),ye=this.g.ca();if(!(le<3)&&(le!=3||this.g&&(this.h.h||this.g.la()||Yh(this.g)))){this.K||le!=4||Oe==7||(Oe==8||ye<=0?kr(3):kr(2)),gl(this);var h=this.g.ca();this.X=h;var d=EC(this);if(this.o=h==200,gC(this.i,this.v,this.B,this.l,this.S,le,h),this.o){if(this.U&&!this.L){t:{if(this.g){var m,R=this.g;if((m=R.g?R.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!_(m)){var P=m;break t}}P=null}if(a=P)Os(this.i,this.l,a,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Cl(this,a);else{this.o=!1,this.m=3,it(12),is(this),xr(this);break e}}if(this.R){a=!0;let Le;for(;!this.K&&this.C<d.length;)if(Le=_C(this,d),Le==pl){le==4&&(this.m=4,it(14),a=!1),Os(this.i,this.l,null,"[Incomplete Response]");break}else if(Le==Rh){this.m=4,it(15),Os(this.i,this.l,d,"[Invalid Chunk]"),a=!1;break}else Os(this.i,this.l,Le,null),Cl(this,Le);if(Ph(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),le!=4||d.length!=0||this.h.h||(this.m=1,it(16),a=!1),this.o=this.o&&a,!a)Os(this.i,this.l,d,"[Invalid Chunked Response]"),is(this),xr(this);else if(d.length>0&&!this.W){this.W=!0;var j=this.j;j.g==this&&j.aa&&!j.P&&(j.j.info("Great, no buffering proxy detected. Bytes received: "+d.length),Tl(j),j.P=!0,it(11))}}else Os(this.i,this.l,d,null),Cl(this,d);le==4&&is(this),this.o&&!this.K&&(le==4?rB(this.j,this):(this.o=!1,ro(this)))}else FC(this.g),h==400&&d.indexOf("Unknown SID")>0?(this.m=3,it(12)):(this.m=0,it(13)),is(this),xr(this)}}}catch{}finally{}};function EC(a){if(!Ph(a))return a.g.la();const h=Yh(a.g);if(h==="")return"";let d="";const m=h.length,R=vn(a.g)==4;if(!a.h.i){if(typeof TextDecoder>"u")return is(a),xr(a),"";a.h.i=new o.TextDecoder}for(let P=0;P<m;P++)a.h.h=!0,d+=a.h.i.decode(h[P],{stream:!(R&&P==m-1)});return h.length=0,a.h.g+=d,a.C=0,a.h.g}function Ph(a){return a.g?a.v=="GET"&&a.M!=2&&a.j.Aa:!1}function _C(a,h){var d=a.C,m=h.indexOf(`
`,d);return m==-1?pl:(d=Number(h.substring(d,m)),isNaN(d)?Rh:(m+=1,m+d>h.length?pl:(h=h.slice(m,m+d),a.C=m+d,h)))}Dn.prototype.cancel=function(){this.K=!0,is(this)};function ro(a){a.T=Date.now()+a.H,Nh(a,a.H)}function Nh(a,h){if(a.D!=null)throw Error("WatchDog timer not null");a.D=Pr(c(a.aa,a),h)}function gl(a){a.D&&(o.clearTimeout(a.D),a.D=null)}Dn.prototype.aa=function(){this.D=null;const a=Date.now();a-this.T>=0?(CC(this.i,this.B),this.M!=2&&(kr(),it(17)),is(this),this.m=2,xr(this)):Nh(this,this.T-a)};function xr(a){a.j.I==0||a.K||rB(a.j,a)}function is(a){gl(a);var h=a.O;h&&typeof h.dispose=="function"&&h.dispose(),a.O=null,wh(a.V),a.g&&(h=a.g,a.g=null,h.abort(),h.dispose())}function Cl(a,h){try{var d=a.j;if(d.I!=0&&(d.g==a||yl(d.h,a))){if(!a.L&&yl(d.h,a)&&d.I==3){try{var m=d.Ba.g.parse(h)}catch{m=null}if(Array.isArray(m)&&m.length==3){var R=m;if(R[0]==0){e:if(!d.v){if(d.g)if(d.g.F+3e3<a.F)co(d),lo(d);else break e;bl(d),it(18)}}else d.xa=R[1],0<d.xa-d.K&&R[2]<37500&&d.F&&d.A==0&&!d.C&&(d.C=Pr(c(d.Va,d),6e3));Fh(d.h)<=1&&d.ta&&(d.ta=void 0)}else as(d,11)}else if((a.L||d.g==a)&&co(d),!_(h))for(R=d.Ba.g.parse(h),h=0;h<R.length;h++){let ye=R[h];const Le=ye[0];if(!(Le<=d.K))if(d.K=Le,ye=ye[1],d.I==2)if(ye[0]=="c"){d.M=ye[1],d.ba=ye[2];const Ut=ye[3];Ut!=null&&(d.ka=Ut,d.j.info("VER="+d.ka));const ls=ye[4];ls!=null&&(d.za=ls,d.j.info("SVER="+d.za));const An=ye[5];An!=null&&typeof An=="number"&&An>0&&(m=1.5*An,d.O=m,d.j.info("backChannelRequestTimeoutMs_="+m)),m=d;const Sn=a.g;if(Sn){const Bo=Sn.g?Sn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Bo){var P=m.h;P.g||Bo.indexOf("spdy")==-1&&Bo.indexOf("quic")==-1&&Bo.indexOf("h2")==-1||(P.j=P.l,P.g=new Set,P.h&&(wl(P,P.h),P.h=null))}if(m.G){const vl=Sn.g?Sn.g.getResponseHeader("X-HTTP-Session-Id"):null;vl&&(m.wa=vl,_e(m.J,m.G,vl))}}d.I=3,d.l&&d.l.ra(),d.aa&&(d.T=Date.now()-a.F,d.j.info("Handshake RTT: "+d.T+"ms")),m=d;var j=a;if(m.na=aB(m,m.L?m.ba:null,m.W),j.L){Lh(m.h,j);var le=j,Oe=m.O;Oe&&(le.H=Oe),le.D&&(gl(le),ro(le)),m.g=j}else nB(m);d.i.length>0&&uo(d)}else ye[0]!="stop"&&ye[0]!="close"||as(d,7);else d.I==3&&(ye[0]=="stop"||ye[0]=="close"?ye[0]=="stop"?as(d,7):Dl(d):ye[0]!="noop"&&d.l&&d.l.qa(ye),d.A=0)}}kr(4)}catch{}}var IC=class{constructor(a,h){this.g=a,this.map=h}};function Oh(a){this.l=a||10,o.PerformanceNavigationTiming?(a=o.performance.getEntriesByType("navigation"),a=a.length>0&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function xh(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Fh(a){return a.h?1:a.g?a.g.size:0}function yl(a,h){return a.h?a.h==h:a.g?a.g.has(h):!1}function wl(a,h){a.g?a.g.add(h):a.h=h}function Lh(a,h){a.h&&a.h==h?a.h=null:a.g&&a.g.has(h)&&a.g.delete(h)}Oh.prototype.cancel=function(){if(this.i=Mh(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function Mh(a){if(a.h!=null)return a.i.concat(a.h.G);if(a.g!=null&&a.g.size!==0){let h=a.i;for(const d of a.g.values())h=h.concat(d.G);return h}return w(a.i)}var Vh=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function DC(a,h){if(a){a=a.split("&");for(let d=0;d<a.length;d++){const m=a[d].indexOf("=");let R,P=null;m>=0?(R=a[d].substring(0,m),P=a[d].substring(m+1)):R=a[d],h(R,P?decodeURIComponent(P.replace(/\+/g," ")):"")}}}function bn(a){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let h;a instanceof bn?(this.l=a.l,Fr(this,a.j),this.o=a.o,this.g=a.g,Lr(this,a.u),this.h=a.h,El(this,qh(a.i)),this.m=a.m):a&&(h=String(a).match(Vh))?(this.l=!1,Fr(this,h[1]||"",!0),this.o=Mr(h[2]||""),this.g=Mr(h[3]||"",!0),Lr(this,h[4]),this.h=Mr(h[5]||"",!0),El(this,h[6]||"",!0),this.m=Mr(h[7]||"")):(this.l=!1,this.i=new Gr(null,this.l))}bn.prototype.toString=function(){const a=[];var h=this.j;h&&a.push(Vr(h,Gh,!0),":");var d=this.g;return(d||h=="file")&&(a.push("//"),(h=this.o)&&a.push(Vr(h,Gh,!0),"@"),a.push(Or(d).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.u,d!=null&&a.push(":",String(d))),(d=this.h)&&(this.g&&d.charAt(0)!="/"&&a.push("/"),a.push(Vr(d,d.charAt(0)=="/"?vC:TC,!0))),(d=this.i.toString())&&a.push("?",d),(d=this.m)&&a.push("#",Vr(d,SC)),a.join("")},bn.prototype.resolve=function(a){const h=Ht(this);let d=!!a.j;d?Fr(h,a.j):d=!!a.o,d?h.o=a.o:d=!!a.g,d?h.g=a.g:d=a.u!=null;var m=a.h;if(d)Lr(h,a.u);else if(d=!!a.h){if(m.charAt(0)!="/")if(this.g&&!this.h)m="/"+m;else{var R=h.h.lastIndexOf("/");R!=-1&&(m=h.h.slice(0,R+1)+m)}if(R=m,R==".."||R==".")m="";else if(R.indexOf("./")!=-1||R.indexOf("/.")!=-1){m=R.lastIndexOf("/",0)==0,R=R.split("/");const P=[];for(let j=0;j<R.length;){const le=R[j++];le=="."?m&&j==R.length&&P.push(""):le==".."?((P.length>1||P.length==1&&P[0]!="")&&P.pop(),m&&j==R.length&&P.push("")):(P.push(le),m=!0)}m=P.join("/")}else m=R}return d?h.h=m:d=a.i.toString()!=="",d?El(h,qh(a.i)):d=!!a.m,d&&(h.m=a.m),h};function Ht(a){return new bn(a)}function Fr(a,h,d){a.j=d?Mr(h,!0):h,a.j&&(a.j=a.j.replace(/:$/,""))}function Lr(a,h){if(h){if(h=Number(h),isNaN(h)||h<0)throw Error("Bad port number "+h);a.u=h}else a.u=null}function El(a,h,d){h instanceof Gr?(a.i=h,RC(a.i,a.l)):(d||(h=Vr(h,AC)),a.i=new Gr(h,a.l))}function _e(a,h,d){a.i.set(h,d)}function io(a){return _e(a,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),a}function Mr(a,h){return a?h?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Vr(a,h,d){return typeof a=="string"?(a=encodeURI(a).replace(h,bC),d&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function bC(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var Gh=/[#\/\?@]/g,TC=/[#\?:]/g,vC=/[#\?]/g,AC=/[#\?@]/g,SC=/#/g;function Gr(a,h){this.h=this.g=null,this.i=a||null,this.j=!!h}function os(a){a.g||(a.g=new Map,a.h=0,a.i&&DC(a.i,function(h,d){a.add(decodeURIComponent(h.replace(/\+/g," ")),d)}))}s=Gr.prototype,s.add=function(a,h){os(this),this.i=null,a=xs(this,a);let d=this.g.get(a);return d||this.g.set(a,d=[]),d.push(h),this.h+=1,this};function Hh(a,h){os(a),h=xs(a,h),a.g.has(h)&&(a.i=null,a.h-=a.g.get(h).length,a.g.delete(h))}function Uh(a,h){return os(a),h=xs(a,h),a.g.has(h)}s.forEach=function(a,h){os(this),this.g.forEach(function(d,m){d.forEach(function(R){a.call(h,R,m,this)},this)},this)};function Jh(a,h){os(a);let d=[];if(typeof h=="string")Uh(a,h)&&(d=d.concat(a.g.get(xs(a,h))));else for(a=Array.from(a.g.values()),h=0;h<a.length;h++)d=d.concat(a[h]);return d}s.set=function(a,h){return os(this),this.i=null,a=xs(this,a),Uh(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[h]),this.h+=1,this},s.get=function(a,h){return a?(a=Jh(this,a),a.length>0?String(a[0]):h):h};function jh(a,h,d){Hh(a,h),d.length>0&&(a.i=null,a.g.set(xs(a,h),w(d)),a.h+=d.length)}s.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],h=Array.from(this.g.keys());for(let m=0;m<h.length;m++){var d=h[m];const R=Or(d);d=Jh(this,d);for(let P=0;P<d.length;P++){let j=R;d[P]!==""&&(j+="="+Or(d[P])),a.push(j)}}return this.i=a.join("&")};function qh(a){const h=new Gr;return h.i=a.i,a.g&&(h.g=new Map(a.g),h.h=a.h),h}function xs(a,h){return h=String(h),a.j&&(h=h.toLowerCase()),h}function RC(a,h){h&&!a.j&&(os(a),a.i=null,a.g.forEach(function(d,m){const R=m.toLowerCase();m!=R&&(Hh(this,m),jh(this,R,d))},a)),a.j=h}function kC(a,h){const d=new Nr;if(o.Image){const m=new Image;m.onload=B(Tn,d,"TestLoadImage: loaded",!0,h,m),m.onerror=B(Tn,d,"TestLoadImage: error",!1,h,m),m.onabort=B(Tn,d,"TestLoadImage: abort",!1,h,m),m.ontimeout=B(Tn,d,"TestLoadImage: timeout",!1,h,m),o.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=a}else h(!1)}function PC(a,h){const d=new Nr,m=new AbortController,R=setTimeout(()=>{m.abort(),Tn(d,"TestPingServer: timeout",!1,h)},1e4);fetch(a,{signal:m.signal}).then(P=>{clearTimeout(R),P.ok?Tn(d,"TestPingServer: ok",!0,h):Tn(d,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(R),Tn(d,"TestPingServer: error",!1,h)})}function Tn(a,h,d,m,R){try{R&&(R.onload=null,R.onerror=null,R.onabort=null,R.ontimeout=null),m(d)}catch{}}function NC(){this.g=new pC}function _l(a){this.i=a.Sb||null,this.h=a.ab||!1}f(_l,Eh),_l.prototype.g=function(){return new oo(this.i,this.h)};function oo(a,h){Ye.call(this),this.H=a,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}f(oo,Ye),s=oo.prototype,s.open=function(a,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=a,this.D=h,this.readyState=1,Ur(this)},s.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const h={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};a&&(h.body=a),(this.H||o).fetch(new Request(this.D,h)).then(this.Pa.bind(this),this.ga.bind(this))},s.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Hr(this)),this.readyState=0},s.Pa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Ur(this)),this.g&&(this.readyState=3,Ur(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;Kh(this)}else a.text().then(this.Oa.bind(this),this.ga.bind(this))};function Kh(a){a.j.read().then(a.Ma.bind(a)).catch(a.ga.bind(a))}s.Ma=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var h=a.value?a.value:new Uint8Array(0);(h=this.B.decode(h,{stream:!a.done}))&&(this.response=this.responseText+=h)}a.done?Hr(this):Ur(this),this.readyState==3&&Kh(this)}},s.Oa=function(a){this.g&&(this.response=this.responseText=a,Hr(this))},s.Na=function(a){this.g&&(this.response=a,Hr(this))},s.ga=function(){this.g&&Hr(this)};function Hr(a){a.readyState=4,a.l=null,a.j=null,a.B=null,Ur(a)}s.setRequestHeader=function(a,h){this.A.append(a,h)},s.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},s.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],h=this.h.entries();for(var d=h.next();!d.done;)d=d.value,a.push(d[0]+": "+d[1]),d=h.next();return a.join(`\r
`)};function Ur(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(oo.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function zh(a){let h="";return Zi(a,function(d,m){h+=m,h+=":",h+=d,h+=`\r
`}),h}function Il(a,h,d){e:{for(m in d){var m=!1;break e}m=!0}m||(d=zh(d),typeof a=="string"?d!=null&&Or(d):_e(a,h,d))}function Ae(a){Ye.call(this),this.headers=new Map,this.L=a||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}f(Ae,Ye);var OC=/^https?$/i,xC=["POST","PUT"];s=Ae.prototype,s.Fa=function(a){this.H=a},s.ea=function(a,h,d,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);h=h?h.toUpperCase():"GET",this.D=a,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Ah.g(),this.g.onreadystatechange=g(c(this.Ca,this));try{this.B=!0,this.g.open(h,String(a),!0),this.B=!1}catch(P){Wh(this,P);return}if(a=d||"",d=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var R in m)d.set(R,m[R]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(const P of m.keys())d.set(P,m.get(P));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(d.keys()).find(P=>P.toLowerCase()=="content-type"),R=o.FormData&&a instanceof o.FormData,!(Array.prototype.indexOf.call(xC,h,void 0)>=0)||m||R||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[P,j]of d)this.g.setRequestHeader(P,j);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(a),this.v=!1}catch(P){Wh(this,P)}};function Wh(a,h){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=h,a.o=5,$h(a),ao(a)}function $h(a){a.A||(a.A=!0,rt(a,"complete"),rt(a,"error"))}s.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=a||7,rt(this,"complete"),rt(this,"abort"),ao(this))},s.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),ao(this,!0)),Ae.Z.N.call(this)},s.Ca=function(){this.u||(this.B||this.v||this.j?Qh(this):this.Xa())},s.Xa=function(){Qh(this)};function Qh(a){if(a.h&&typeof i<"u"){if(a.v&&vn(a)==4)setTimeout(a.Ca.bind(a),0);else if(rt(a,"readystatechange"),vn(a)==4){a.h=!1;try{const P=a.ca();e:switch(P){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var d;if(!(d=h)){var m;if(m=P===0){let j=String(a.D).match(Vh)[1]||null;!j&&o.self&&o.self.location&&(j=o.self.location.protocol.slice(0,-1)),m=!OC.test(j?j.toLowerCase():"")}d=m}if(d)rt(a,"complete"),rt(a,"success");else{a.o=6;try{var R=vn(a)>2?a.g.statusText:""}catch{R=""}a.l=R+" ["+a.ca()+"]",$h(a)}}finally{ao(a)}}}}function ao(a,h){if(a.g){a.m&&(clearTimeout(a.m),a.m=null);const d=a.g;a.g=null,h||rt(a,"ready");try{d.onreadystatechange=null}catch{}}}s.isActive=function(){return!!this.g};function vn(a){return a.g?a.g.readyState:0}s.ca=function(){try{return vn(this)>2?this.g.status:-1}catch{return-1}},s.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},s.La=function(a){if(this.g){var h=this.g.responseText;return a&&h.indexOf(a)==0&&(h=h.substring(a.length)),fC(h)}};function Yh(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.F){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function FC(a){const h={};a=(a.g&&vn(a)>=2&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<a.length;m++){if(_(a[m]))continue;var d=wC(a[m]);const R=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();const P=h[R]||[];h[R]=P,P.push(d)}lC(h,function(m){return m.join(", ")})}s.ya=function(){return this.o},s.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Jr(a,h,d){return d&&d.internalChannelParams&&d.internalChannelParams[a]||h}function Xh(a){this.za=0,this.i=[],this.j=new Nr,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Jr("failFast",!1,a),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Jr("baseRetryDelayMs",5e3,a),this.Za=Jr("retryDelaySeedMs",1e4,a),this.Ta=Jr("forwardChannelMaxRetries",2,a),this.va=Jr("forwardChannelRequestTimeoutMs",2e4,a),this.ma=a&&a.xmlHttpFactory||void 0,this.Ua=a&&a.Rb||void 0,this.Aa=a&&a.useFetchStreams||!1,this.O=void 0,this.L=a&&a.supportsCrossDomainXhr||!1,this.M="",this.h=new Oh(a&&a.concurrentRequestLimit),this.Ba=new NC,this.S=a&&a.fastHandshake||!1,this.R=a&&a.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=a&&a.Pb||!1,a&&a.ua&&this.j.ua(),a&&a.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&a&&a.detectBufferingProxy||!1,this.ia=void 0,a&&a.longPollingTimeout&&a.longPollingTimeout>0&&(this.ia=a.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}s=Xh.prototype,s.ka=8,s.I=1,s.connect=function(a,h,d,m){it(0),this.W=a,this.H=h||{},d&&m!==void 0&&(this.H.OSID=d,this.H.OAID=m),this.F=this.X,this.J=aB(this,null,this.W),uo(this)};function Dl(a){if(Zh(a),a.I==3){var h=a.V++,d=Ht(a.J);if(_e(d,"SID",a.M),_e(d,"RID",h),_e(d,"TYPE","terminate"),jr(a,d),h=new Dn(a,a.j,h),h.M=2,h.A=io(Ht(d)),d=!1,o.navigator&&o.navigator.sendBeacon)try{d=o.navigator.sendBeacon(h.A.toString(),"")}catch{}!d&&o.Image&&(new Image().src=h.A,d=!0),d||(h.g=lB(h.j,null),h.g.ea(h.A)),h.F=Date.now(),ro(h)}oB(a)}function lo(a){a.g&&(Tl(a),a.g.cancel(),a.g=null)}function Zh(a){lo(a),a.v&&(o.clearTimeout(a.v),a.v=null),co(a),a.h.cancel(),a.m&&(typeof a.m=="number"&&o.clearTimeout(a.m),a.m=null)}function uo(a){if(!xh(a.h)&&!a.m){a.m=!0;var h=a.Ea;Ee||E(),me||(Ee(),me=!0),v.add(h,a),a.D=0}}function LC(a,h){return Fh(a.h)>=a.h.j-(a.m?1:0)?!1:a.m?(a.i=h.G.concat(a.i),!0):a.I==1||a.I==2||a.D>=(a.Sa?0:a.Ta)?!1:(a.m=Pr(c(a.Ea,a,h),iB(a,a.D)),a.D++,!0)}s.Ea=function(a){if(this.m)if(this.m=null,this.I==1){if(!a){this.V=Math.floor(Math.random()*1e5),a=this.V++;const R=new Dn(this,this.j,a);let P=this.o;if(this.U&&(P?(P=hh(P),dh(P,this.U)):P=this.U),this.u!==null||this.R||(R.J=P,P=null),this.S)e:{for(var h=0,d=0;d<this.i.length;d++){t:{var m=this.i[d];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break t}m=void 0}if(m===void 0)break;if(h+=m,h>4096){h=d;break e}if(h===4096||d===this.i.length-1){h=d+1;break e}}h=1e3}else h=1e3;h=tB(this,R,h),d=Ht(this.J),_e(d,"RID",a),_e(d,"CVER",22),this.G&&_e(d,"X-HTTP-Session-Id",this.G),jr(this,d),P&&(this.R?h="headers="+Or(zh(P))+"&"+h:this.u&&Il(d,this.u,P)),wl(this.h,R),this.Ra&&_e(d,"TYPE","init"),this.S?(_e(d,"$req",h),_e(d,"SID","null"),R.U=!0,ml(R,d,null)):ml(R,d,h),this.I=2}}else this.I==3&&(a?eB(this,a):this.i.length==0||xh(this.h)||eB(this))};function eB(a,h){var d;h?d=h.l:d=a.V++;const m=Ht(a.J);_e(m,"SID",a.M),_e(m,"RID",d),_e(m,"AID",a.K),jr(a,m),a.u&&a.o&&Il(m,a.u,a.o),d=new Dn(a,a.j,d,a.D+1),a.u===null&&(d.J=a.o),h&&(a.i=h.G.concat(a.i)),h=tB(a,d,1e3),d.H=Math.round(a.va*.5)+Math.round(a.va*.5*Math.random()),wl(a.h,d),ml(d,m,h)}function jr(a,h){a.H&&Zi(a.H,function(d,m){_e(h,m,d)}),a.l&&Zi({},function(d,m){_e(h,m,d)})}function tB(a,h,d){d=Math.min(a.i.length,d);const m=a.l?c(a.l.Ka,a.l,a):null;e:{var R=a.i;let le=-1;for(;;){const Oe=["count="+d];le==-1?d>0?(le=R[0].g,Oe.push("ofs="+le)):le=0:Oe.push("ofs="+le);let ye=!0;for(let Le=0;Le<d;Le++){var P=R[Le].g;const Ut=R[Le].map;if(P-=le,P<0)le=Math.max(0,R[Le].g-100),ye=!1;else try{P="req"+P+"_"||"";try{var j=Ut instanceof Map?Ut:Object.entries(Ut);for(const[ls,An]of j){let Sn=An;l(An)&&(Sn=hl(An)),Oe.push(P+ls+"="+encodeURIComponent(Sn))}}catch(ls){throw Oe.push(P+"type="+encodeURIComponent("_badmap")),ls}}catch{m&&m(Ut)}}if(ye){j=Oe.join("&");break e}}j=void 0}return a=a.i.splice(0,d),h.G=a,j}function nB(a){if(!a.g&&!a.v){a.Y=1;var h=a.Da;Ee||E(),me||(Ee(),me=!0),v.add(h,a),a.A=0}}function bl(a){return a.g||a.v||a.A>=3?!1:(a.Y++,a.v=Pr(c(a.Da,a),iB(a,a.A)),a.A++,!0)}s.Da=function(){if(this.v=null,sB(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var a=4*this.T;this.j.info("BP detection timer enabled: "+a),this.B=Pr(c(this.Wa,this),a)}},s.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,it(10),lo(this),sB(this))};function Tl(a){a.B!=null&&(o.clearTimeout(a.B),a.B=null)}function sB(a){a.g=new Dn(a,a.j,"rpc",a.Y),a.u===null&&(a.g.J=a.o),a.g.P=0;var h=Ht(a.na);_e(h,"RID","rpc"),_e(h,"SID",a.M),_e(h,"AID",a.K),_e(h,"CI",a.F?"0":"1"),!a.F&&a.ia&&_e(h,"TO",a.ia),_e(h,"TYPE","xmlhttp"),jr(a,h),a.u&&a.o&&Il(h,a.u,a.o),a.O&&(a.g.H=a.O);var d=a.g;a=a.ba,d.M=1,d.A=io(Ht(h)),d.u=null,d.R=!0,kh(d,a)}s.Va=function(){this.C!=null&&(this.C=null,lo(this),bl(this),it(19))};function co(a){a.C!=null&&(o.clearTimeout(a.C),a.C=null)}function rB(a,h){var d=null;if(a.g==h){co(a),Tl(a),a.g=null;var m=2}else if(yl(a.h,h))d=h.G,Lh(a.h,h),m=1;else return;if(a.I!=0){if(h.o)if(m==1){d=h.u?h.u.length:0,h=Date.now()-h.F;var R=a.D;m=no(),rt(m,new Th(m,d)),uo(a)}else nB(a);else if(R=h.m,R==3||R==0&&h.X>0||!(m==1&&LC(a,h)||m==2&&bl(a)))switch(d&&d.length>0&&(h=a.h,h.i=h.i.concat(d)),R){case 1:as(a,5);break;case 4:as(a,10);break;case 3:as(a,6);break;default:as(a,2)}}}function iB(a,h){let d=a.Qa+Math.floor(Math.random()*a.Za);return a.isActive()||(d*=2),d*h}function as(a,h){if(a.j.info("Error code "+h),h==2){var d=c(a.bb,a),m=a.Ua;const R=!m;m=new bn(m||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||Fr(m,"https"),io(m),R?kC(m.toString(),d):PC(m.toString(),d)}else it(2);a.I=0,a.l&&a.l.pa(h),oB(a),Zh(a)}s.bb=function(a){a?(this.j.info("Successfully pinged google.com"),it(2)):(this.j.info("Failed to ping google.com"),it(1))};function oB(a){if(a.I=0,a.ja=[],a.l){const h=Mh(a.h);(h.length!=0||a.i.length!=0)&&(p(a.ja,h),p(a.ja,a.i),a.h.i.length=0,w(a.i),a.i.length=0),a.l.oa()}}function aB(a,h,d){var m=d instanceof bn?Ht(d):new bn(d);if(m.g!="")h&&(m.g=h+"."+m.g),Lr(m,m.u);else{var R=o.location;m=R.protocol,h=h?h+"."+R.hostname:R.hostname,R=+R.port;const P=new bn(null);m&&Fr(P,m),h&&(P.g=h),R&&Lr(P,R),d&&(P.h=d),m=P}return d=a.G,h=a.wa,d&&h&&_e(m,d,h),_e(m,"VER",a.ka),jr(a,m),m}function lB(a,h,d){if(h&&!a.L)throw Error("Can't create secondary domain capable XhrIo object.");return h=a.Aa&&!a.ma?new Ae(new _l({ab:d})):new Ae(a.ma),h.Fa(a.L),h}s.isActive=function(){return!!this.l&&this.l.isActive(this)};function uB(){}s=uB.prototype,s.ra=function(){},s.qa=function(){},s.pa=function(){},s.oa=function(){},s.isActive=function(){return!0},s.Ka=function(){};function ho(){}ho.prototype.g=function(a,h){return new yt(a,h)};function yt(a,h){Ye.call(this),this.g=new Xh(h),this.l=a,this.h=h&&h.messageUrlParams||null,a=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(a?a["X-WebChannel-Content-Type"]=h.messageContentType:a={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.sa&&(a?a["X-WebChannel-Client-Profile"]=h.sa:a={"X-WebChannel-Client-Profile":h.sa}),this.g.U=a,(a=h&&h.Qb)&&!_(a)&&(this.g.u=a),this.A=h&&h.supportsCrossDomainXhr||!1,this.v=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!_(h)&&(this.g.G=h,a=this.h,a!==null&&h in a&&(a=this.h,h in a&&delete a[h])),this.j=new Fs(this)}f(yt,Ye),yt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},yt.prototype.close=function(){Dl(this.g)},yt.prototype.o=function(a){var h=this.g;if(typeof a=="string"){var d={};d.__data__=a,a=d}else this.v&&(d={},d.__data__=hl(a),a=d);h.i.push(new IC(h.Ya++,a)),h.I==3&&uo(h)},yt.prototype.N=function(){this.g.l=null,delete this.j,Dl(this.g),delete this.g,yt.Z.N.call(this)};function cB(a){Bl.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var h=a.__sm__;if(h){e:{for(const d in h){a=d;break e}a=void 0}(this.i=a)&&(a=this.i,h=h!==null&&a in h?h[a]:void 0),this.data=h}else this.data=a}f(cB,Bl);function hB(){dl.call(this),this.status=1}f(hB,dl);function Fs(a){this.g=a}f(Fs,uB),Fs.prototype.ra=function(){rt(this.g,"a")},Fs.prototype.qa=function(a){rt(this.g,new cB(a))},Fs.prototype.pa=function(a){rt(this.g,new hB)},Fs.prototype.oa=function(){rt(this.g,"b")},ho.prototype.createWebChannel=ho.prototype.g,yt.prototype.send=yt.prototype.o,yt.prototype.open=yt.prototype.m,yt.prototype.close=yt.prototype.close,zp=function(){return new ho},Kp=function(){return no()},qp=rs,wu={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},so.NO_ERROR=0,so.TIMEOUT=8,so.HTTP_ERROR=6,Mo=so,vh.COMPLETE="complete",jp=vh,_h.EventType=Rr,Rr.OPEN="a",Rr.CLOSE="b",Rr.ERROR="c",Rr.MESSAGE="d",Ye.prototype.listen=Ye.prototype.J,Xr=_h,Ae.prototype.listenOnce=Ae.prototype.K,Ae.prototype.getLastError=Ae.prototype.Ha,Ae.prototype.getLastErrorCode=Ae.prototype.ya,Ae.prototype.getStatus=Ae.prototype.ca,Ae.prototype.getResponseJson=Ae.prototype.La,Ae.prototype.getResponseText=Ae.prototype.la,Ae.prototype.send=Ae.prototype.ea,Ae.prototype.setWithCredentials=Ae.prototype.Fa,Jp=Ae}).apply(typeof mo<"u"?mo:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.11.0
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository [object Object]
* @license MIT
*/var V=class hs{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=hs.CLASS_NL|hs.DOT_NL;static PERL=hs.CLASS_NL|hs.ONE_LINE|hs.PERL_X|hs.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2};const Ls={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},pi=128,Eu=new Int32Array(pi),_u=new Int32Array(pi),go=65535;for(let s=0;s<pi;s++)s>=97&&s<=122?Eu[s]=s-32:Eu[s]=s,s>=65&&s<=90?_u[s]=s+32:_u[s]=s;var F=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(s){if(s<pi)return Eu[s];const e=String.fromCodePoint(s).toUpperCase(),t=e.codePointAt(0)>go?2:1;if(e.length>t)return s;const n=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),r=n.codePointAt(0)>go?2:1;return n.length>r||n.codePointAt(0)!==s?s:e.codePointAt(0)}static toLowerCase(s){if(s<pi)return _u[s];const e=String.fromCodePoint(s).toLowerCase(),t=e.codePointAt(0)>go?2:1;if(e.length>t)return s;const n=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),r=n.codePointAt(0)>go?2:1;return n.length>r||n.codePointAt(0)!==s?s:e.codePointAt(0)}},C=class{constructor(s,e=!1){this.data=s,this.isStride1=e,this.SIZE=e?2:3}getLo(s){return this.data[s*this.SIZE]}getHi(s){return this.data[s*this.SIZE+1]}getStride(s){return this.isStride1?1:this.data[s*this.SIZE+2]}get length(){return this.data.length/this.SIZE}};const NI="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",Wp=new Uint8Array(256);for(let s=0;s<64;s++)Wp[NI.charCodeAt(s)]=s;const $p=s=>{const e=[];let t=0,n=0;for(let r=0;r<s.length;r++){const i=Wp[s.charCodeAt(r)];t|=(i&31)<<n,(i&32)===0?(e.push(t),t=0,n=0):n+=5}return e},y=(s,e)=>{const t=$p(s),n=e?t.length/2:t.length/3,r=new Uint32Array(n*3);let i=0,o=0;for(let l=0;l<n;l++)i+=t[o++],r[l*3]=i,i+=t[o++],r[l*3+1]=i,r[l*3+2]=e?1:t[o++];return r},OI=s=>{const e=$p(s),t=new Map;let n=0;for(let r=0;r<e.length;r+=2){n+=e[r];const i=e[r+1],o=i>>>1^-(i&1);t.set(n,n+o)}return t};var Co=class{constructor(s){this.initializer=s,this.cache=new Map}has(s){return Object.hasOwn(this.initializer,s)}get(s){if(this.cache.has(s))return this.cache.get(s);const e=this.has(s)?this.initializer[s]():null;return this.cache.set(s,e),e}},Et=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=OI("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new C(y("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new Co({C:()=>new C(y("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new C(y("AfgDgB",!0)),Cf:()=>new C(y("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new C(y("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new C(y("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new C(y("gg2B--B",!0)),L:()=>new C(y("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new C(y("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new C(y("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new C(y("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new C(y("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new C(y("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new C(y("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new C(y("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new C(y("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new C(y("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new C(y("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new C(y("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new C(y("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new C(y("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new C(y("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new C(y("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new C(y("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new C(y("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new C(y("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new C(y("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new C(y("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new C(y("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new C(y("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new C(y("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new C(y("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new C(y("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new C(y("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new C(y("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new C(y("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new C(y("ohIA",!0)),Zp:()=>new C(y("phIA",!0)),Zs:()=>new C(y("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new C(y("wBJIFbF",!0)),Alphabetic:()=>new C(y("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new C(y("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new C(y("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new C(y("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new C(y("7-8DE",!0)),Emoji_Modifier_Base:()=>new C(y("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new C(y("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new C(y("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new C(y("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new C(y("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new C(y("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new C(y("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new C(y("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new C(y("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new C(y("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new Co({Adlam:()=>new C(y("go6DrCFJFB",!0)),Ahom:()=>new C(y("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new C(y("ggxCmS",!0)),Arabic:()=>new C(y("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new C(y("xpBlBDxBDCks9BE",!0)),Avestan:()=>new C(y("g4iC1BEG",!0)),Balinese:()=>new C(y("g4GsCCxB",!0)),Bamum:()=>new C(y("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new C(y("w26CdDF",!0)),Batak:()=>new C(y("g+GzBJD",!0)),Bengali:()=>new C(y("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new C(y("g17CYDY",!0)),Bhaiksuki:()=>new C(y("ggnCICsBCNLc",!0)),Bopomofo:()=>new C(y("qXB6wLqBxDf",!0)),Brahmi:()=>new C(y("ggkCtCFjBKA",!0)),Braille:()=>new C(y("ggK-H",!0)),Buginese:()=>new C(y("gwGbDB",!0)),Buhid:()=>new C(y("g6FT",!0)),Canadian_Aboriginal:()=>new C(y("ggF-TxRlC7tgCP",!0)),Carian:()=>new C(y("g1gCwB",!0)),Caucasian_Albanian:()=>new C(y("wphCzBMA",!0)),Chakma:()=>new C(y("gokC0BCR",!0)),Cham:()=>new C(y("gwqB2BKNDJDD",!0)),Cherokee:()=>new C(y("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new C(y("w9jCb",!0)),Common:()=>new C(y("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new C(y("ifNxkKzDGG",!0)),Cuneiform:()=>new C(y("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new C(y("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new C(y("w8rCiD",!0)),Cyrillic:()=>new C(y("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new C(y("gghCvC",!0)),Devanagari:()=>new C(y("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new C(y("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new C(y("ggmC7B",!0)),Duployan:()=>new C(y("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new C(y("ggsC1iBL68D",!0)),Elbasan:()=>new C(y("gohCnB",!0)),Elymaic:()=>new C(y("g-jCW",!0)),Ethiopic:()=>new C(y("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new C(y("gqjClBEcJB",!0)),Georgian:()=>new C(y("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new C(y("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new C(y("w5gCa",!0)),Grantha:()=>new C(y("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new C(y("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new C(y("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new C(y("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new C(y("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new C(y("go4C5B",!0)),Han:()=>new C(y("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new C(y("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new C(y("gojCnBJJ",!0)),Hanunoo:()=>new C(y("g5FU",!0)),Hatran:()=>new C(y("gniCSCBGE",!0)),Hebrew:()=>new C(y("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new C(y("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new C(y("giiCVCI",!0)),Inherited:()=>new C(y("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new C(y("g7iCSGH",!0)),Inscriptional_Parthian:()=>new C(y("g6iCVDH",!0)),Javanese:()=>new C(y("gsqBtCDJFB",!0)),Kaithi:()=>new C(y("gkkCiCLA",!0)),Kannada:()=>new C(y("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new C(y("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new C(y("g4nCQCoBEc",!0)),Kayah_Li:()=>new C(y("goqBtBCA",!0)),Kharoshthi:()=>new C(y("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new C(y("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new C(y("g8F9CDJHJnPf",!0)),Khojki:()=>new C(y("gwkCRCuB",!0)),Khudawadi:()=>new C(y("w1kC6BGJ",!0)),Kirat_Rai:()=>new C(y("gq7C5B",!0)),Lao:()=>new C(y("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new C(y("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new C(y("ggH3BEOEC",!0)),Limbu:()=>new C(y("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new C(y("gwhC2JKVLH",!0)),Linear_B:()=>new C(y("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new C(y("wmpBvBx1eA",!0)),Lycian:()=>new C(y("g0gCc",!0)),Lydian:()=>new C(y("gpiCZGA",!0)),Mahajani:()=>new C(y("wqkCmB",!0)),Makasar:()=>new C(y("g3nCY",!0)),Malayalam:()=>new C(y("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new C(y("giCbDA",!0)),Manichaean:()=>new C(y("g2iCmBFL",!0)),Marchen:()=>new C(y("wjnCfDVCN",!0)),Masaram_Gondi:()=>new C(y("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new C(y("gy7C6C",!0)),Meetei_Mayek:()=>new C(y("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new C(y("gg6DkGDP",!0)),Meroitic_Cursive:()=>new C(y("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new C(y("gsiCf",!0)),Miao:()=>new C(y("g47CqCF4BIQ",!0)),Modi:()=>new C(y("gwlCkCMJ",!0)),Mongolian:()=>new C(y("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new C(y("gy6CeCJFB",!0)),Multani:()=>new C(y("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new C(y("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new C(y("gkiCeJI",!0)),Nag_Mundari:()=>new C(y("wm5DpB",!0)),Nandinagari:()=>new C(y("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new C(y("gsGrBFZHKEB",!0)),Newa:()=>new C(y("gglC7CCE",!0)),Nko:()=>new C(y("g+B6BDC",!0)),Nushu:()=>new C(y("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new C(y("go4DsBENDJFB",!0)),Ogham:()=>new C(y("g0Fc",!0)),Ol_Chiki:()=>new C(y("wiHvB",!0)),Ol_Onal:()=>new C(y("wu5DqBFA",!0)),Old_Hungarian:()=>new C(y("gkjCyBOyBIF",!0)),Old_Italic:()=>new C(y("g4gCjBKC",!0)),Old_North_Arabian:()=>new C(y("g0iCf",!0)),Old_Permic:()=>new C(y("w6gCqB",!0)),Old_Persian:()=>new C(y("g9gCjBFN",!0)),Old_Sogdian:()=>new C(y("g4jCnB",!0)),Old_South_Arabian:()=>new C(y("gziCf",!0)),Old_Turkic:()=>new C(y("ggjCoC",!0)),Old_Uyghur:()=>new C(y("w7jCZ",!0)),Oriya:()=>new C(y("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new C(y("wlhCjBFjB",!0)),Osmanya:()=>new C(y("gkhCdDJ",!0)),Pahawh_Hmong:()=>new C(y("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new C(y("gjiCf",!0)),Pau_Cin_Hau:()=>new C(y("g2mC4B",!0)),Phags_Pa:()=>new C(y("giqB3B",!0)),Phoenician:()=>new C(y("goiCbEA",!0)),Psalter_Pahlavi:()=>new C(y("g8iCRIDNG",!0)),Rejang:()=>new C(y("wpqBjBMA",!0)),Runic:()=>new C(y("g1FqCEK",!0)),Samaritan:()=>new C(y("ggCtBDO",!0)),Saurashtra:()=>new C(y("gkqBlCJL",!0)),Sharada:()=>new C(y("gskC-ChsCH",!0)),Shavian:()=>new C(y("wihCvB",!0)),Siddham:()=>new C(y("gslC1BDlB",!0)),Sidetic:()=>new C(y("gqiCZ",!0)),SignWriting:()=>new C(y("gg2DrUQECO",!0)),Sinhala:()=>new C(y("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new C(y("w5jCpB",!0)),Sora_Sompeng:()=>new C(y("wmkCYIJ",!0)),Soyombo:()=>new C(y("wymCyC",!0)),Sundanese:()=>new C(y("g8G-BhIH",!0)),Sunuwar:()=>new C(y("g+mChBPJ",!0)),Syloti_Nagri:()=>new C(y("ggqBsB",!0)),Syriac:()=>new C(y("g4BNC7BDCxIK",!0)),Tagalog:()=>new C(y("g4FVKA",!0)),Tagbanwa:()=>new C(y("g7FMCCCB",!0)),Tai_Le:()=>new C(y("wqGdDE",!0)),Tai_Tham:()=>new C(y("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new C(y("g0qBiCZE",!0)),Tai_Yo:()=>new C(y("g25DeCVJB",!0)),Takri:()=>new C(y("g0lC5BHJ",!0)),Tamil:()=>new C(y("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new C(y("wz6CuCCJ",!0)),Tangut:()=>new C(y("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new C(y("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new C(y("g8BxB",!0)),Thai:()=>new C(y("hwD5BGb",!0)),Tibetan:()=>new C(y("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new C(y("wpL3BIBPA",!0)),Tirhuta:()=>new C(y("gklCnCJJ",!0)),Todhri:()=>new C(y("guhCzB",!0)),Tolong_Siki:()=>new C(y("wtnCrBFJ",!0)),Toto:()=>new C(y("w04De",!0)),Tulu_Tigalari:()=>new C(y("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new C(y("g8gCdCA",!0)),Unknown:()=>new C(y("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new C(y("gopBrJ",!0)),Vithkuqi:()=>new C(y("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new C(y("g24D5BGA",!0)),Warang_Citi:()=>new C(y("glmCyCNA",!0)),Yezidi:()=>new C(y("g0jCpBCCDB",!0)),Yi:()=>new C(y("ggoBskBE2B",!0)),Zanabazar_Square:()=>new C(y("gwmCnC",!0))});static FOLD_CATEGORIES=new Co({L:()=>new C(y("laA",!0)),LC:()=>new C(y("laA",!0)),Ll:()=>new C(y("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new C(y("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new C(y("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new C(y("5cgBgBlgHAB",!1)),Mn:()=>new C(y("5cgBgBlgHAB",!1)),Emoji:()=>new C(y("8mJA",!0)),Extended_Pictographic:()=>new C(y("8mJA",!0)),Lowercase:()=>new C(y("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new C(y("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new C(y("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new Co({Common:()=>new C(y("8cgBgB",!1)),Greek:()=>new C(y("1FwUwU",!1)),Inherited:()=>new C(y("5cgBgBlgHAB",!1))})},q=class dt{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===dt.RUNE_ERROR||e>=dt.MIN_HIGH_SURROGATE&&e<=dt.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let n=0,r=e.length;for(;n<r;){const i=n+Math.floor((r-n)/2),o=e.getLo(i),l=e.getHi(i);if(o<=t&&t<=l){const u=e.getStride(i);return(t-o)%u===0}t<o?r=i:n=i+1}return!1}static is(e,t){if(t<=dt.MAX_LATIN1){for(let n=0;n<e.length;n++){if(t>e.getHi(n))continue;const r=e.getLo(n);if(t<r)return!1;const i=e.getStride(n);return(t-r)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&dt.is32(e,t)}static isPrint(e){return e<=dt.MAX_LATIN1?e>=32&&e<dt.MAX_ASCII||e>=161&&e!==173:dt.is(Et.Print,e)}static simpleFold(e){if(Et.CASE_ORBIT.has(e))return Et.CASE_ORBIT.get(e);if(e<=dt.MAX_ASCII){const t=F.toLowerCase(e);return t!==e?t:F.toUpperCase(e)}return e}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=dt.MAX_ASCII&&t<=dt.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let n=dt.simpleFold(e);n!==e;n=dt.simpleFold(n))if(n===t)return!0;return!1}},Ui=class extends Error{constructor(s){super(s),this.name="RE2JSException"}},ge=class extends Ui{constructor(s,e=null){let t=`error parsing regexp: ${s}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=s,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},Gl=class extends Ui{constructor(s){super(s),this.name="RE2JSCompileException"}},ht=class extends Ui{constructor(s){super(s),this.name="RE2JSGroupException"}},xI=class extends Ui{constructor(s){super(s),this.name="RE2JSFlagsException"}},ra=class extends Ui{constructor(s){super(s),this.name="RE2JSInternalException"}};const uc=256,Qp=new Uint8Array(uc);for(let s=0;s<uc;s++)Qp[s]=97<=s&&s<=122||65<=s&&s<=90||48<=s&&s<=57||s===95?1:0;let Hl=null,Ul=null;var J=class Me{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){return typeof e=="string"||Object.prototype.toString.call(e)==="[object String]"}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static checkPattern(e){if(!Me.isString(e))throw new TypeError(`The pattern must be a string, not ${Me.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkInput(e){if(!Me.isString(e)&&!Me.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${Me.typeName(e)}`)}static checkFlags(e){if(!Number.isInteger(e)||(e&-544)!==0)throw new xI("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return F.CODES[0]<=e&&e<=F.CODES[9]||F.CODES.a<=e&&e<=F.CODES.z||F.CODES.A<=e&&e<=F.CODES.Z}static unhex(e){return F.CODES[0]<=e&&e<=F.CODES[9]?e-F.CODES[0]:F.CODES.a<=e&&e<=F.CODES.f?e-F.CODES.a+10:F.CODES.A<=e&&e<=F.CODES.F?e-F.CODES.A+10:-1}static escapeRune(e){let t="";if(q.isPrint(e))Me.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case F.CODES['"']:t+='\\"';break;case F.CODES["\\"]:t+="\\\\";break;case F.CODES["	"]:t+="\\t";break;case F.CODES[`
`]:t+="\\n";break;case F.CODES["\r"]:t+="\\r";break;case F.CODES["\b"]:t+="\\b";break;case F.CODES["\f"]:t+="\\f";break;default:{let n=e.toString(16);e<256?(t+="\\x",n.length===1&&(t+="0"),t+=n):t+=`\\x{${n}}`;break}}return t}static stringToRunes(e){const t=String(e),n=[];let r=0;for(;r<t.length;){const i=t.codePointAt(r);n.push(i),r+=i>q.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<uc?Qp[e]===1:!1}static emptyOpContext(e,t){let n=0;return e<0&&(n|=Me.EMPTY_BEGIN_TEXT|Me.EMPTY_BEGIN_LINE),e===10&&(n|=Me.EMPTY_BEGIN_LINE),t<0&&(n|=Me.EMPTY_END_TEXT|Me.EMPTY_END_LINE),t===10&&(n|=Me.EMPTY_END_LINE),Me.isWordRune(e)!==Me.isWordRune(t)?n|=Me.EMPTY_WORD_BOUNDARY:n|=Me.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(e){return e.split("").map(t=>Me.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>q.MAX_BMP?2:1}static toArray(e){const t=e.length,n=new Array(t);for(let r=0;r<t;r++)n[r]=e[r];return n}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return Hl||(Hl=new TextEncoder),Hl.encode(e);{let t=[],n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===q.MIN_HIGH_SURROGATE&&r+1<e.length&&(e.charCodeAt(r+1)&64512)===q.MIN_LOW_SURROGATE?(i=q.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++r)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){Ul||(Ul=new TextDecoder("utf-8"));const t=e instanceof Uint8Array?e:new Uint8Array(e);return Ul.decode(t)}else{let t=[],n=0,r=0;for(;n<e.length;){let i=e[n++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){let o=e[n++];t[r++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=e[n++],l=e[n++],u=e[n++],c=((i&7)<<18|(o&63)<<12|(l&63)<<6|u&63)-q.MIN_SUPPLEMENTARY_CODE_POINT;t[r++]=String.fromCharCode(q.MIN_HIGH_SURROGATE+(c>>10)),t[r++]=String.fromCharCode(q.MIN_LOW_SURROGATE+(c&1023))}else{let o=e[n++],l=e[n++];t[r++]=String.fromCharCode((i&15)<<12|(o&63)<<6|l&63)}}return t.join("")}}};const Yp=(s=[],e=0)=>{const t=Object.create(null);for(let n=0;n<s.length;n++){const r=s[n],i=e+n;t[r]=i,t[i]=r}return Object.freeze(t)};var Is=class Iu{static Encoding=Yp(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===Iu.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===Iu.Encoding.UTF_16}},$B=class extends Is{constructor(s=null){super(),this.bytes=s}getEncoding(){return Is.Encoding.UTF_8}asCharSequence(){return J.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},FI=class extends Is{constructor(s=null){super(),this.charSequence=s}getEncoding(){return Is.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return J.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},ps=class{static utf16(s){return J.checkInput(s),new FI(s)}static utf8(s){return J.isByteArray(s)?new $B(s):new $B(J.stringToUtf8ByteArray(s))}},ut=class{static EOF(){return-8}constructor(){this.start=0,this.end=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}hasString(){return!1}hasAnyString(){return!1}prefixLength(){return 0}},LI=class Gs extends ut{static RUNE_ERROR_STEP=q.RUNE_ERROR<<3|1;constructor(e,t=0,n=e.length){super(),this.bytes=e,this.start=t,this.end=n}hasString(e,t){const n=e.bytes;if(n.length===0)return!0;const r=this.indexOf(this.bytes,n,this.start+t);return r!==-1&&r<=this.end-n.length}hasAnyString(e,t){return e.automaton8().searchUTF8(this.bytes,this.start+t,this.end)}step(e){if(e+=this.start,e>=this.end)return ut.EOF();const t=this.bytes[e]&255;if(t<128)return t<<3|1;let n,r,i=128,o=191;if(t>=194&&t<=223)n=2,r=t&31;else if(t>=224&&t<=239)n=3,r=t&15,t===224?i=160:t===237&&(o=159);else if(t>=240&&t<=244)n=4,r=t&7,t===240?i=144:t===244&&(o=143);else return Gs.RUNE_ERROR_STEP;if(e+n>this.end)return Gs.RUNE_ERROR_STEP;const l=this.bytes[e+1]&255;if(l<i||l>o)return Gs.RUNE_ERROR_STEP;if(r=r<<6|l&63,n>2){const u=this.bytes[e+2]&255;if((u&192)!==128)return Gs.RUNE_ERROR_STEP;if(r=r<<6|u&63,n>3){const c=this.bytes[e+3]&255;if((c&192)!==128)return Gs.RUNE_ERROR_STEP;r=r<<6|c&63}}return r<<3|n}index(e,t){t+=this.start;const n=this.indexOf(this.bytes,e.prefixUTF8,t);return n<0?n:n-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let r=e-1;if(t=this.bytes[r--],t>=128){let i=e-4;for(i<this.start&&(i=this.start);r>=i&&(this.bytes[r]&192)===128;)r--;r<this.start&&(r=this.start);const o=this.step(r-this.start);t=r+(o&7)===e?o>>3:q.RUNE_ERROR}}const n=e<this.end?this.step(e-this.start)>>3:-1;return J.emptyOpContext(t,n)}indexOf(e,t,n=0){let r=t.length;if(r===0)return n<=this.end?n:-1;const i=t[0];let o=this.end-r;const l=typeof e.indexOf=="function";let u=n;for(;u<=o;){if(l){if(u=e.indexOf(i,u),u===-1||u>o)return-1}else{for(;u<=o&&e[u]!==i;)u++;if(u>o)return-1}let c=!0;for(let B=1;B<r;B++)if(e[u+B]!==t[B]){c=!1;break}if(c)return u;u++}return-1}prefixLength(e){return e.prefixUTF8.length}},MI=class extends ut{constructor(s,e=0,t=s.length){super(),this.charSequence=s,this.start=e,this.end=t}hasString(s,e){const t=this.charSequence.indexOf(s.str,this.start+e);return t!==-1&&t<=this.end-s.str.length}hasAnyString(s,e){return s.automaton16().searchUTF16(this.charSequence,this.start+e,this.end)}step(s){if(s+=this.start,s>=this.end)return ut.EOF();const e=this.charSequence.charCodeAt(s);if(e<q.MIN_HIGH_SURROGATE||e>q.MAX_HIGH_SURROGATE||s+1>=this.end)return e<<3|1;const t=this.charSequence.charCodeAt(s+1);return t>=q.MIN_LOW_SURROGATE&&t<=q.MAX_LOW_SURROGATE?(e-q.MIN_HIGH_SURROGATE)*1024+(t-q.MIN_LOW_SURROGATE)+q.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(s,e){e+=this.start;const t=this.charSequence.indexOf(s.prefix,e);return t<0||t>this.end-s.prefix.length?-1:t-e}context(s){s+=this.start;const e=s>this.start&&s<=this.end?this.charSequence.charCodeAt(s-1):-1,t=s<this.end?this.charSequence.charCodeAt(s):-1;return J.emptyOpContext(e,t)}prefixLength(s){return s.prefix.length}},Ie=class{static fromUTF8(s,e=0,t=s.length){return new LI(s,e,t)}static fromUTF16(s,e=0,t=void 0){return J.checkInput(s),new MI(s,e,t??s.length)}},QB=class Xp{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(n=>{const r=n.codePointAt(0);return r===F.CODES["\\"]||r===F.CODES.$?`\\${n}`:n}).join(""):e.indexOf("$")<0?e:e.split("").map(n=>n.codePointAt(0)===F.CODES.$?"$$":n).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;const n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,t instanceof Is?this.resetMatcherInput(t):J.isByteArray(t)?this.resetMatcherInput(ps.utf8(t)):this.resetMatcherInput(ps.utf16(t))}pattern(){return this.patternInput}reset(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=0,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof Is||(J.isByteArray(e)?e=ps.utf8(e):e=ps.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.reset(),this}start(e=0){if(typeof e=="string"){const t=this.namedGroups[e];if(!Number.isFinite(t))throw new ht(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(typeof e=="string"){const t=this.namedGroups[e];if(!Number.isFinite(t))throw new ht(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(typeof e=="string"){const r=this.namedGroups[e];if(!Number.isFinite(r))throw new ht(`group '${e}' not found`);e=r}const t=this.start(e),n=this.end(e);return t<0&&n<0?null:this.substring(t,n)}getNamedGroups(){if(!this.hasMatch)throw new ht("perhaps no match attempted");const e=Object.create(null);for(const t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new ht(`Group index out of bounds: ${e}`);if(!this.hasMatch)throw new ht("perhaps no match attempted");if(e===0||this.hasGroups)return;const t=this.matcherInputLength,n=this.patternInput.re2().matchMachineInput(this.matcherInput,this.groups[0],t,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(!n[0])throw new ht("inconsistency in matching group data");this.groups=n[1],this.hasGroups=!0}matches(){return this.genMatch(0,V.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,V.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new ht(`start index out of bounds: ${e}`);return this.reset(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){const t=(this.matcherInput.isUTF16Encoding()?Ie.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):Ie.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,V.UNANCHORED)}genMatch(e,t){const n=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?J.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){let n="";const r=this.start(),i=this.end();return this.appendPos<r&&(n+=this.substring(this.appendPos,r)),this.appendPos=i,n+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),n}appendReplacementInternalJava(e){let t="",n=0;const r=e.length;let i=0;for(;i<r;){const o=e.codePointAt(i);if(o===F.CODES["\\"]){if(n<i&&(t+=e.substring(n,i)),i++,i>=r)throw new ht("character to be escaped is missing");n=i,i++;continue}if(o===F.CODES.$){if(n<i&&(t+=e.substring(n,i)),i+1>=r)throw new ht("Illegal group reference: group index is missing");const l=e.codePointAt(i+1);if(F.CODES[0]<=l&&l<=F.CODES[9]){let u=l-F.CODES[0],c=i+2;for(;c<r;c++){const f=e.codePointAt(c);if(f<F.CODES[0]||f>F.CODES[9]||u*10+f-F.CODES[0]>this.patternGroupCount)break;u=u*10+f-F.CODES[0]}if(u>this.patternGroupCount)throw new ht(`n > number of groups: ${u}`);const B=this.group(u);B!==null&&(t+=B),i=c,n=i}else if(l===F.CODES["{"]){let u=i+2;for(;u<r&&e.codePointAt(u)!==F.CODES["}"];)u++;if(u>=r)throw new ht("named capture group is missing trailing '}'");const c=e.substring(i+2,u),B=this.group(c);B!==null&&(t+=B),i=u+1,n=i}else throw new ht("Illegal group reference");continue}i++}return n<r&&(t+=e.substring(n,r)),t}appendReplacementInternalJs(e){const t=o=>o>=48&&o<=57,n=this.patternGroupCount;let r="",i=0;for(;i<e.length;){const o=e.indexOf("$",i);if(o<0)break;r+=e.substring(i,o),i=o;const l=e.charCodeAt(i+1);if(l===F.CODES.$)r+="$",i+=2;else if(l===F.CODES["&"])r+=this.group(0),i+=2;else if(l===F.CODES["`"])r+=this.substring(0,this.start(0)),i+=2;else if(l===F.CODES["'"])r+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(l)){let u=1,c=l-48;const B=e.charCodeAt(i+2);if(t(B)&&c*10+B-48<=n&&(u=2,c=c*10+B-48),c>=1&&c<=n){const f=this.group(c);f!==null&&(r+=f)}else r+=e.substring(i,i+1+u);i+=1+u}else if(l===F.CODES["<"]&&this.hasNamedGroups){const u=e.indexOf(">",i+2);if(u<0)r+="$<",i+=2;else{const c=e.substring(i+2,u);if(Object.hasOwn(this.namedGroups,c)){const B=this.group(c);B!==null&&(r+=B)}i=u+1}}else r+="$",i+=1}return r+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,n=!1){let r="";this.reset();const i=typeof e=="function";let o=null;if(i){if(this.groupCount()>=Xp.MAX_REPLACER_ARGS)throw new ht("Too many capture groups to safely invoke replacer function");o=this.matcherInput.isUTF8Encoding()?this.matcherInput.asBytes():this.matcherInput.asCharSequence()}for(;this.find()&&(r+=i?this.appendReplacementFunc(e,o):this.appendReplacement(e,n),!!t););return r+=this.appendTail(),r}appendReplacementFunc(e,t){let n="";const r=this.start(),i=this.end();this.appendPos<r&&(n+=this.substring(this.appendPos,r)),this.appendPos=i;const o=this.matchArray();return o.push(r,t),this.hasNamedGroups&&o.push(this.namedGroupsObject()),n+=String(e(...o)),n}matchArray(){const e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){const n=this.group(t);e.push(n===null?void 0:n)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;const e=this.getNamedGroups();for(const t in e)e[t]===null&&(e[t]=void 0);return e}},N=class Ve{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return Ve.RUNE<=e&&e<=Ve.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let n of e)t+=J.escapeRune(n);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){const o=this.runes[0];return(this.arg&V.FOLD_CASE)!==0?q.equalsIgnoreCase(o,e):e===o}const t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let o=0;o<t;o+=2){if(e<this.runes[o])return!1;if(e<=this.runes[o+1])return!0}return!1}let n=0,r=t>>1;for(;r>1;){const o=r>>1;n+=this.runes[n+o<<1]<=e?o:0,r-=o}n+=this.runes[n<<1]<=e?1:0;const i=n-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){const o=this.runes[0];return(this.arg&V.FOLD_CASE)!==0?q.equalsIgnoreCase(o,e)?0:-1:e===o?0:-1}const t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let o=0;o<t;o+=2){if(e<this.runes[o])return-1;if(e<=this.runes[o+1])return Math.floor(o/2)}return-1}let n=0,r=t>>1;for(;r>1;){const o=r>>1;n+=this.runes[n+o<<1]<=e?o:0,r-=o}n+=this.runes[n<<1]<=e?1:0;const i=n-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case Ve.ALT:return`alt -> ${this.out}, ${this.arg}`;case Ve.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case Ve.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case Ve.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case Ve.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case Ve.FAIL:return"fail";case Ve.NOP:return`nop -> ${this.out}`;case Ve.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case Ve.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case Ve.RUNE:return this.runes===null?"rune <null>":["rune ",Ve.escapeRunes(this.runes),(this.arg&V.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case Ve.RUNE1:return`rune1 ${Ve.escapeRunes(this.runes)} -> ${this.out}`;case Ve.RUNE_ANY:return`any -> ${this.out}`;case Ve.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},YB=class Zp{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;const t=Math.min(this.densePcs.length,Zp.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){const t=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(e){const t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){const t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},VI=class{constructor(s){this.pos=-1,this.pcs=new Int32Array(s.numInst()),this.size=0,this.lbTable=new Int32Array(s.numLb+1)}reset(){this.pos=-1,this.size=0}},GI=class em{static fromRE2(e){const t=new em;return t.prog=e.prog,t.re2=e,t.q0=new YB(t.prog.numInst()),t.q1=new YB(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?J.emptyInts():J.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,n,r=null){const i=this.re2.cond;if(i===J.EMPTY_ALL||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);const o=this.prog.numLb>0,l=t;let u=t,c=!1;o&&(r!==null&&r.pos>=0&&r.pos<=t?(u=r.pos,c=!0):u=0);let B=o&&r!==null,f=this.q0,g=this.q1,w=e.step(u),p=w>>3,S=w&7,O=-1,H=0;w!==ut.EOF()&&(w=e.step(u+S),O=w>>3,H=w&7);let W;for(u===0?W=J.emptyOpContext(-1,p):W=e.context(u),o&&(c?this.restoreLookbehinds(r,f,W):this.spawnLookbehinds(f,u,W));;){if(f.mainThreads===0){if((i&J.EMPTY_BEGIN_TEXT)!==0&&u!==0||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&u!==0||this.matched)break;if(this.prog.numLb===0&&f.isEmpty()&&this.re2.prefix.length!==0&&O!==this.re2.prefixRune&&e.canCheckPrefix()){const Ee=e.index(this.re2,u);if(Ee<0)break;u+=Ee,w=e.step(u),p=w>>3,S=w&7,w=e.step(u+S),O=w>>3,H=w&7,W=e.context(u)}}u>=l&&(B&&(this.saveLookbehinds(r,f,u),B=!1),!this.matched&&(u===0||n===V.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=u),this.add(f,this.prog.start,u,this.matchcap,0,W)));const G=u+S;if(W=e.context(G),this.step(f,g,u,G,p,W,n,u===e.endPos()),S===0||this.ncap===0&&this.matched)break;u+=S,p=O,S=H,p!==-1&&(w=e.step(u+S),O=w>>3,H=w&7);const Y=f;f=g,g=Y}return f.clear(),g.clear(),this.matched}matchSet(e,t,n){const r=this.re2.cond;if(r===J.EMPTY_ALL)return[];if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,o=t,l=this.q0,u=this.q1,c=e.step(i),B=c>>3,f=c&7,g=-1,w=0;c!==ut.EOF()&&(c=e.step(i+f),g=c>>3,w=c&7);let p=i===0?J.emptyOpContext(-1,B):e.context(i);const S=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(l,i,p);!(l.mainThreads===0&&((r&J.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&i!==0));){(i===0||n===V.UNANCHORED)&&i>=o&&this.add(l,this.prog.start,i,this.matchcap,0,p);const O=i+f;p=e.context(O);for(let W=0;W<l.size;W++){const G=l.densePcs[W],Y=this.prog.inst[G],Ee=W*this.ncap;let me=!1;switch(Y.op){case N.MATCH:if(n===V.ANCHOR_BOTH&&i!==e.endPos())break;S.add(Y.arg);break;case N.RUNE:me=Y.matchRune(B);break;case N.RUNE1:me=B===Y.runes[0];break;case N.RUNE_ANY:me=!0;break;case N.RUNE_ANY_NOT_NL:me=B!==10;break;default:continue}me&&this.add(u,Y.out,O,l.denseCaps,Ee,p)}if(l.clear(),f===0)break;i+=f,B=g,f=w,B!==-1&&(c=e.step(i+f),g=c>>3,w=c&7);const H=l;l=u,u=H}return u.clear(),Array.from(S).sort((O,H)=>O-H)}step(e,t,n,r,i,o,l,u){const c=this.re2.longest;for(let B=0;B<e.size;B++){const f=e.densePcs[B],g=B*this.ncap;if(c&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[g])continue;const w=this.prog.inst[f];let p=!1;switch(w.op){case N.MATCH:if(l===V.ANCHOR_BOTH&&!u)break;if(this.ncap>0&&(!c||!this.matched||this.matchcap[1]<n)){e.denseCaps[g+1]=n;for(let S=0;S<this.ncap;S++)this.matchcap[S]=e.denseCaps[g+S]}c||(e.size=0),this.matched=!0;break;case N.RUNE:p=w.matchRune(i);break;case N.RUNE1:p=i===w.runes[0];break;case N.RUNE_ANY:p=!0;break;case N.RUNE_ANY_NOT_NL:p=i!==10;break;default:continue}p&&this.add(t,w.out,r,e.denseCaps,g,o)}e.clear()}spawnLookbehinds(e,t,n){for(let r=0;r<this.prog.lbStarts.length;r++)this.add(e,this.prog.lbStarts[r],t,this.matchcap,0,n)}restoreLookbehinds(e,t,n){this.lbTable.set(e.lbTable);for(let r=0;r<e.size;r++)this.add(t,e.pcs[r],e.pos,this.matchcap,0,n)}saveLookbehinds(e,t,n){let r=0;for(let i=0;i<t.size;i++){const o=t.densePcs[i];this.prog.lbInst[o]===1&&N.isRuneOp(this.prog.inst[o].op)&&(e.pcs[r++]=o)}e.size=r,e.pos=n,e.lbTable.set(this.lbTable)}add(e,t,n,r,i,o){const l=this.addStack;let u=0;for(;;){for(;t!==0&&!e.contains(t);){const B=e.add(t),f=this.prog.inst[t];switch(f.op){case N.FAIL:t=0;break;case N.ALT:case N.ALT_MATCH:l[u++]=f.arg,l[u++]=0,t=f.out;break;case N.EMPTY_WIDTH:t=(f.arg&~o)===0?f.out:0;break;case N.NOP:t=f.out;break;case N.CAPTURE:f.arg<this.ncap&&(l[u++]=-f.arg-1,l[u++]=r[i+f.arg],r[i+f.arg]=n),t=f.out;break;case N.LB_WRITE:this.lbTable[Math.abs(f.arg)]=n,t=f.out;break;case N.LB_CHECK:f.arg>0?t=this.lbTable[f.arg]===n?f.out:0:t=this.lbTable[-f.arg]!==n?f.out:0;break;case N.MATCH:case N.RUNE:case N.RUNE1:case N.RUNE_ANY:case N.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){const g=B*this.ncap;g+this.ncap>e.denseCaps.length&&e.growCaps(g+this.ncap);for(let w=0;w<this.ncap;w++)e.denseCaps[g+w]=r[i+w]}t=0;break;default:throw new ra("unhandled")}}if(u===0)return;u-=2;const c=l[u];c<0?(r[i-c-1]=l[u+1],t=0):t=c}}};const HI=(s,e,t)=>{let n=-2128831035;for(let r=0;r<s.length;r++)n^=s[r],n=Math.imul(n,16777619);n^=e,n=Math.imul(n,16777619);for(let r=0;r<t.length;r++)n^=t[r],n=Math.imul(n,16777619);return n},XB=(s,e)=>{if(s.length!==e.length)return!1;for(let t=0;t<s.length;t++)if(s[t]!==e[t])return!1;return!0},ZB=(s,e,t,n)=>s.flag===t&&XB(s.nfaStates,e)&&XB(s.matchIDs,n),Jl=[],qr=-1;var yo=class{constructor(s,e,t){this.nfaStates=s,this.flag=e,this.isMatch=(e&tm.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},tm=class Ge{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<e.numInst();n++){const r=e.getInst(n).op;if(r===N.LB_WRITE||r===N.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){const e=new Set,t=(r,i)=>{e.add(r),e.add(i+1)};for(let r=0;r<this.prog.numInst();r++){const i=this.prog.getInst(r);switch(i.op){case N.RUNE:case N.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&V.FOLD_CASE)!==0)for(let o=q.simpleFold(i.runes[0]);o!==i.runes[0];o=q.simpleFold(o))t(o,o)}else for(let o=0;o<i.runes.length;o+=2)t(i.runes[o],i.runes[o+1]);break;case N.RUNE_ANY_NOT_NL:t(10,10);break;case N.EMPTY_WIDTH:(i.arg&(J.EMPTY_BEGIN_LINE|J.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(J.EMPTY_WORD_BOUNDARY|J.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;const n=new Int32Array(q.MAX_LATIN1+1);for(let r=0;r<=q.MAX_LATIN1;r++)n[r]=this.searchClass(r);this.latin1Class=n}runeClass(e){return e<=q.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){const t=this.classBounds;let n=0,r=t.length;for(;n<r;){const i=n+r>>1;t[i]<=e?n=i+1:r=i}return n}closure(e,t){const n=new Set,r=Array.from(e);let i=0;for(;r.length>0;){const o=r.pop();if(o===0||n.has(o))continue;n.add(o);const l=this.prog.getInst(o);switch(l.op){case N.ALT:case N.ALT_MATCH:r.push(l.out),r.push(l.arg);break;case N.NOP:case N.CAPTURE:r.push(l.out);break;case N.EMPTY_WIDTH:i|=l.arg,(l.arg&~t)===0&&r.push(l.out)}}return{pcs:Array.from(n).sort((o,l)=>o-l),needflags:i}}getState(e,t,n){const r=HI(e,t,n),i=this.stateCache.get(r);if(i instanceof yo){if(ZB(i,e,t,n))return i}else if(i!==void 0){for(let u=0;u<i.length;u++)if(ZB(i[u],e,t,n))return i[u]}const o=Ge.stateCost(e,n);if(this.memBudget<o)return null;this.memBudget-=o;const l=new yo(e,t,n);return i===void 0?this.stateCache.set(r,l):i instanceof yo?this.stateCache.set(r,[i,l]):i.push(l),this.stateCount++,l}static stateCost(e,t){const n=t.length===0?0:Ge.ARRAY_OVERHEAD+Ge.ELEMENT_SIZE*t.length;return Ge.STATE_OVERHEAD+Ge.ELEMENT_SIZE*e.length+n}*cachedStates(){for(const e of this.stateCache.values())e instanceof yo?yield e:yield*e}makeState(e,t,n){const r=this.closure(e,t&Ge.FLAG_EMPTY_MASK);let i=t;return r.needflags===0&&(i&=Ge.FLAG_MATCH),i|=r.needflags<<Ge.FLAG_NEED_SHIFT,this.getState(r.pcs,i,n)}allocTable(e,t){const n=this.numClasses+1,r=Ge.TABLE_OVERHEAD+Ge.ELEMENT_SIZE*n;if(this.memBudget<r)return null;this.memBudget-=r;const i=new Array(n).fill(null);return t===V.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,n,r){let i=r===V.UNANCHORED?e.next:e.nextAnchored;if(i!==null){const W=i[t];if(W!==null)return W}else if(i=this.allocTable(e,r),i===null)return null;const o=e.flag>>>Ge.FLAG_NEED_SHIFT,l=e.flag&Ge.FLAG_EMPTY_MASK;let u=l,c=0;n===10&&(u|=J.EMPTY_END_LINE,c|=J.EMPTY_BEGIN_LINE),n===qr&&(u|=J.EMPTY_END_LINE|J.EMPTY_END_TEXT);const B=(e.flag&Ge.FLAG_LAST_WORD)!==0,f=n!==qr&&J.isWordRune(n);u|=f===B?J.EMPTY_NO_WORD_BOUNDARY:J.EMPTY_WORD_BOUNDARY;let g=e.nfaStates;(u&~l&o)!==0&&(g=this.closure(g,u).pcs);const w=[];let p=!1,S=Jl;for(let W=0;W<g.length;W++){const G=this.prog.getInst(g[W]);G.op===N.MATCH?(p||(p=!0,S=[]),S.push(G.arg)):n!==qr&&N.isRuneOp(G.op)&&G.matchRune(n)&&w.push(G.out)}S.length>1&&S.sort((W,G)=>W-G),r===V.UNANCHORED&&n!==qr&&w.push(this.prog.start);let O=c;p&&(O|=Ge.FLAG_MATCH),f&&(O|=Ge.FLAG_LAST_WORD);const H=this.makeState(w,O,S);return H===null?null:(i[t]=H,H)}start(e,t){const n=e.context(t);let r;if((n&J.EMPTY_BEGIN_TEXT)!==0)r=J.EMPTY_BEGIN_TEXT|J.EMPTY_BEGIN_LINE;else if((n&J.EMPTY_BEGIN_LINE)!==0)r=J.EMPTY_BEGIN_LINE;else{const o=e.step(t),l=o>=0&&J.isWordRune(o>>3);r=(n&J.EMPTY_WORD_BOUNDARY)!==0!==l?Ge.FLAG_LAST_WORD:0}let i=this.startStates.get(r);if(i===void 0){if(i=this.makeState([this.prog.start],r,Jl),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],r,Jl),i===null))return null;this.startStates.set(r,i)}return i}stepOrReset(e,t,n,r,i,o){let l=this.step(e,t,n,r);if(l!==null)return l;if(o.resetPos>=0&&i-o.resetPos<Ge.PROGRESS_PER_STATE*this.stateCount)return null;o.resetPos=i;const u=this.resetCache(e);return u===null?null:(l=this.step(u,t,n,r),l)}run(e,t,n,r,i){const o=e.endPos(),l=this.latin1Class,u=n===V.UNANCHORED,c={resetPos:-1};let B=t;for(;B<o;){const f=e.step(B),g=f>>3,w=f&7;if(w===0)break;const p=g<=q.MAX_LATIN1?l[g]:this.runeClass(g);let S=u&&r.next!==null?r.next[p]:null;if(S===null&&(S=this.stepOrReset(r,p,g,n,B,c),S===null))return null;if(r=S,r.isMatch&&i(r,!1))return!0;if(!u&&r.nfaStates.length===0)return!1;B+=w}return r=this.stepOrReset(r,this.numClasses,qr,n,B,c),r===null?null:r.isMatch&&i(r,!0)}match(e,t,n){if(this.failed)return null;if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return!1;const r=this.start(e,t);return r===null?null:this.run(e,t,n,r,(i,o)=>n!==V.ANCHOR_BOTH||o)}matchSet(e,t,n){if(this.failed)return null;if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return[];const r=this.start(e,t);if(r===null)return null;const i=new Set,o=(l,u)=>{if(n!==V.ANCHOR_BOTH||u)for(let c=0;c<l.matchIDs.length;c++)i.add(l.matchIDs[c]);return!1};return this.run(e,t,n,r,o)===null?null:Array.from(i).sort((l,u)=>l-u)}};const UI=32,JI=500,jl=256,jI=262144;var qI=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(jl),this.jobArg=new Uint8Array(jl),this.jobPos=new Int32Array(jl),this.jobLen=0,this.visited=new Uint32Array(0)}reset(s,e,t){this.end=e,this.jobLen=0,this.ncap=t;const n=s.numInst()*(e+1)+UI-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(s,e){const t=s*(this.end+1)+e,n=t>>>5,r=1<<(t&31);return(this.visited[n]&r)!==0?!1:(this.visited[n]|=r,!0)}push(s,e,t,n){if(s.prog.getInst(e).op!==N.FAIL&&(n||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){const r=this.jobPc.length*2,i=new Int32Array(r);i.set(this.jobPc),this.jobPc=i;const o=new Uint8Array(r);o.set(this.jobArg),this.jobArg=o;const l=new Int32Array(r);l.set(this.jobPos),this.jobPos=l}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(s,e,t,n,r){const i=s.longest;for(this.push(s,t,n,!1);this.jobLen>0;){this.jobLen--;let o=this.jobPc[this.jobLen],l=this.jobArg[this.jobLen]===1,u=this.jobPos[this.jobLen],c=!0;for(;!(!c&&!this.shouldVisit(o,u));){c=!1;const B=s.prog.getInst(o);switch(B.op){case N.FAIL:break;case N.ALT:if(l){l=!1,o=B.arg;continue}else{this.push(s,o,u,!0),o=B.out;continue}case N.ALT_MATCH:{const f=s.prog.getInst(B.out);if(N.isRuneOp(f.op)){this.push(s,B.arg,u,!1),o=B.arg,u=this.end;continue}this.push(s,B.out,this.end,!1),o=B.out;continue}case N.RUNE:{const f=e.step(u);if(f===ut.EOF()||!B.matchRune(f>>3))break;u+=f&7,o=B.out;continue}case N.RUNE1:{const f=e.step(u);if(f===ut.EOF()||f>>3!==B.runes[0])break;u+=f&7,o=B.out;continue}case N.RUNE_ANY_NOT_NL:{const f=e.step(u);if(f===ut.EOF()||f>>3===10)break;u+=f&7,o=B.out;continue}case N.RUNE_ANY:{const f=e.step(u);if(f===ut.EOF())break;u+=f&7,o=B.out;continue}case N.CAPTURE:if(l){this.cap[B.arg]=u;break}else{B.arg<this.ncap&&(this.push(s,o,this.cap[B.arg],!0),this.cap[B.arg]=u),o=B.out;continue}case N.EMPTY_WIDTH:{const f=e.context(u);if((B.arg&~f)!==0)break;o=B.out;continue}case N.NOP:o=B.out;continue;case N.MATCH:{if(r===V.ANCHOR_BOTH&&u!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=u);const f=this.matchcap[1];if((f===-1||i&&u>0&&u>f)&&this.matchcap.set(this.cap),!i||u===this.end)return!0;break}case N.LB_WRITE:case N.LB_CHECK:throw new ra("Backtracker cannot evaluate Lookbehind instructions");default:throw new ra("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}};const wo=[];var Eo=class nm{static shouldBacktrack(e){return e.numInst()<=JI}static maxBitStateLen(e){return nm.shouldBacktrack(e)?Math.floor(jI/e.numInst()):0}static execute(e,t,n,r,i){const o=e.cond;if(o===J.EMPTY_ALL||(r===V.ANCHOR_START||r===V.ANCHOR_BOTH)&&n!==0||(o&J.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;const l=wo.length>0?wo.pop():new qI,u=t.endPos();l.reset(e.prog,u,i);let c=!1;if((o&J.EMPTY_BEGIN_TEXT)!==0||r===V.ANCHOR_START||r===V.ANCHOR_BOTH)l.ncap>0&&(l.cap[0]=n),l.tryBacktrack(e,t,e.prog.start,n,r)&&(c=!0);else{let f=-1;for(;n<=u&&f!==0;n+=f){if(e.prefix.length>0){const w=t.index(e,n);if(w<0)break;n+=w}if(l.ncap>0&&(l.cap[0]=n),l.tryBacktrack(e,t,e.prog.start,n,r)){c=!0;break}const g=t.step(n);f=g===ut.EOF()?0:g&7}}if(!c)return wo.push(l),null;const B=i===0?[]:J.toArray(l.matchcap.subarray(0,i));return wo.push(l),B}},ed=class{constructor(s){this.sparse=new Uint32Array(s),this.dense=new Uint32Array(s),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(s){return s<this.sparse.length&&this.sparse[s]<this.size&&this.dense[this.sparse[s]]===s}insert(s){this.contains(s)||this.insertNew(s)}insertNew(s){s>=this.sparse.length||(this.sparse[s]=this.size,this.dense[this.size]=s,this.size++)}};const KI=(s,e,t,n)=>{const r=s.length,i=e.length;let o=0,l=0;const u=[],c=[];let B=!0,f=-1;const g=w=>{const p=w?s:e,S=w?o:l,O=w?t:n;return f>0&&p[S]<=u[f]?!1:(u.push(p[S],p[S+1]),w?o+=2:l+=2,f+=2,c.push(O),!0)};for(;o<r||l<i;)if(l>=i?B=g(!0):o>=r||e[l]<s[o]?B=g(!1):B=g(!0),!B)return null;return{merged:u,next:c}};var zI=class{constructor(s){this.start=s.start,this.numCap=s.numCap,this.inst=new Array(s.inst.length);for(let e=0;e<s.inst.length;e++){const t=s.inst[e],n=new N(t.op);n.out=t.out,n.arg=t.arg,n.runes=t.runes?new Int32Array(t.runes):new Int32Array(0),n.next=null,this.inst[e]=n}}};const WI=s=>{const e=new zI(s);for(let t=0;t<e.inst.length;t++){const n=e.inst[t];if(n.op!==N.ALT&&n.op!==N.ALT_MATCH)continue;let r="out",i="arg",o=e.inst[n[i]];if(o.op!==N.ALT&&o.op!==N.ALT_MATCH&&(r="arg",i="out",o=e.inst[n[i]],o.op!==N.ALT&&o.op!==N.ALT_MATCH))continue;const l=e.inst[n[r]];if(l.op===N.ALT||l.op===N.ALT_MATCH)continue;let u="out",c="arg",B=!1;o.out===t?B=!0:o.arg===t&&(B=!0,u="arg",c="out"),B&&(o[u]=n[r]),n[r]===o[u]&&(n[i]=o[c])}return e},$I=s=>{if(s.inst.length>=1e3)return null;const e=new ed(s.inst.length),t=new ed(s.inst.length),n=new Array(s.inst.length),r=new Array(s.inst.length).fill(!1),i=o=>{let l=!0;const u=s.inst[o];if(t.contains(o))return!0;switch(t.insert(o),u.op){case N.ALT:case N.ALT_MATCH:{l=i(u.out)&&i(u.arg);let c=r[u.out],B=r[u.arg];if(c&&B)return!1;if(B){const p=u.out;u.out=u.arg,u.arg=p;const S=c;c=B,B=S}c&&(r[o]=!0,u.op=N.ALT_MATCH);const f=n[u.out]||[],g=n[u.arg]||[],w=KI(f,g,u.out,u.arg);if(!w)return!1;n[o]=new Int32Array(w.merged),u.next=new Uint32Array(w.next);break}case N.CAPTURE:case N.EMPTY_WIDTH:case N.NOP:l=i(u.out),r[o]=r[u.out],n[o]=n[u.out]?new Int32Array(n[u.out]):new Int32Array(0),u.next=new Uint32Array(Math.floor(n[o].length/2)+1).fill(u.out);break;case N.MATCH:case N.FAIL:r[o]=u.op===N.MATCH;break;case N.RUNE:{if(r[o]=!1,u.next&&u.next.length>0)break;if(e.insert(u.out),!u.runes||u.runes.length===0){n[o]=new Int32Array(0),u.next=new Uint32Array([u.out]);break}let c=[];if(u.runes.length===1&&(u.arg&V.FOLD_CASE)!==0){const B=u.runes[0];c.push(B,B);for(let f=q.simpleFold(B);f!==B;f=q.simpleFold(f))c.push(f,f);c.sort((f,g)=>f-g)}else for(let B=0;B<u.runes.length;B++)c.push(u.runes[B]);n[o]=new Int32Array(c),u.next=new Uint32Array(Math.floor(c.length/2)+1).fill(u.out),u.op=N.RUNE;break}case N.RUNE1:{if(r[o]=!1,u.next&&u.next.length>0)break;e.insert(u.out);let c=[];if((u.arg&V.FOLD_CASE)!==0){const B=u.runes[0];c.push(B,B);for(let f=q.simpleFold(B);f!==B;f=q.simpleFold(f))c.push(f,f);c.sort((f,g)=>f-g)}else c.push(u.runes[0],u.runes[0]);n[o]=new Int32Array(c),u.next=new Uint32Array(Math.floor(c.length/2)+1).fill(u.out),u.op=N.RUNE;break}case N.RUNE_ANY:if(r[o]=!1,u.next&&u.next.length>0)break;e.insert(u.out),n[o]=new Int32Array([0,q.MAX_RUNE]),u.next=new Uint32Array([u.out]);break;case N.RUNE_ANY_NOT_NL:if(r[o]=!1,u.next&&u.next.length>0)break;e.insert(u.out),n[o]=new Int32Array([0,9,11,q.MAX_RUNE]),u.next=new Uint32Array(Math.floor(n[o].length/2)+1).fill(u.out)}return l};for(e.clear(),e.insert(s.start);!e.empty();)if(t.clear(),!i(e.next()))return null;for(let o=0;o<s.inst.length;o++)n[o]&&(s.inst[o].runes=n[o]);return s},QI=(s,e)=>{for(let t=0;t<e.inst.length;t++){const n=e.inst[t];switch(n.op){case N.ALT:case N.ALT_MATCH:case N.RUNE:break;case N.CAPTURE:case N.EMPTY_WIDTH:case N.NOP:case N.MATCH:case N.FAIL:s.inst[t].next=null;break;case N.RUNE1:case N.RUNE_ANY:case N.RUNE_ANY_NOT_NL:s.inst[t].next=null,s.inst[t].op=n.op,s.inst[t].runes=n.runes?new Int32Array(n.runes):new Int32Array(0)}}};var td=class sm{static compile(e){if(e.start===0||e.numLb>0)return null;const t=e.inst[e.start];if(t.op!==N.EMPTY_WIDTH||(t.arg&J.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===N.ALT||e.inst[i].op===N.ALT_MATCH){n=!0;break}for(let i=0;i<e.inst.length;i++){const o=e.inst[i],l=e.inst[o.out].op;switch(o.op){case N.ALT:case N.ALT_MATCH:if(l===N.MATCH||e.inst[o.arg].op===N.MATCH)return null;break;case N.EMPTY_WIDTH:if(l===N.MATCH){if((o.arg&J.EMPTY_END_TEXT)===J.EMPTY_END_TEXT)continue;return null}break;default:if(l===N.MATCH&&n)return null}}let r=WI(e);return r=$I(r),r!==null&&QI(r,e),r}static next(e,t){const n=e.matchRunePos(t);return n>=0?e.next[n]:e.op===N.ALT_MATCH?e.out:0}static execute(e,t,n,r,i){const o=e.onepass;if(!o)return null;const l=new Int32Array(i).fill(-1);let u=!1,c=t.step(n),B=c>>3,f=c&7,g=ut.EOF(),w=-1,p=0;c!==ut.EOF()&&(g=t.step(n+f),g!==ut.EOF()&&(w=g>>3,p=g&7));let S=n===0?J.emptyOpContext(-1,B):t.context(n),O=o.start,H;for(;;){switch(H=o.inst[O],O=H.out,H.op){case N.MATCH:return r===V.ANCHOR_BOTH&&n!==t.endPos()?null:(u=!0,l.length>0&&(l[0]=0,l[1]=n),i===0?[]:J.toArray(l));case N.RUNE:if(!H.matchRune(B))return null;break;case N.RUNE1:if(B!==H.runes[0])return null;break;case N.RUNE_ANY:break;case N.RUNE_ANY_NOT_NL:if(B===10)return null;break;case N.ALT:case N.ALT_MATCH:O=sm.next(H,B);continue;case N.FAIL:return null;case N.NOP:continue;case N.EMPTY_WIDTH:if((H.arg&~S)!==0)return null;continue;case N.CAPTURE:H.arg<l.length&&(l[H.arg]=n);continue;default:throw new ra("bad inst")}if(f===0)break;S=J.emptyOpContext(B,w),n+=f,B=w,f=p,B!==-1&&(g=t.step(n+f),g!==ut.EOF()?(w=g>>3,p=g&7):(w=-1,p=0))}return u?i===0?[]:J.toArray(l):null}},D=class ne{static Op=Yp(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=ne.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===F.CODES["-"]?"\\":""}static fromRegexp(e){const t=new ne(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=ne.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=ne.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case ne.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case ne.Op.EMPTY_MATCH:e+="(?:)";break;case ne.Op.STAR:case ne.Op.PLUS:case ne.Op.QUEST:case ne.Op.REPEAT:{const t=this.subs[0];switch(t.op>ne.Op.CAPTURE||t.op===ne.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case ne.Op.STAR:e+="*";break;case ne.Op.PLUS:e+="+";break;case ne.Op.QUEST:e+="?";break;case ne.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&V.NON_GREEDY)!==0&&(e+="?");break}case ne.Op.CONCAT:for(let t of this.subs)t.op===ne.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case ne.Op.ALTERNATE:{let t="";for(let n of this.subs)e+=t,t="|",e+=n.appendTo();break}case ne.Op.LITERAL:(this.flags&V.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=J.escapeRune(t);(this.flags&V.FOLD_CASE)!==0&&(e+=")");break;case ne.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case ne.Op.ANY_CHAR:e+="(?s:.)";break;case ne.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case ne.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case ne.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==ne.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case ne.Op.BEGIN_TEXT:e+="\\A";break;case ne.Op.END_TEXT:(this.flags&V.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case ne.Op.BEGIN_LINE:e+="^";break;case ne.Op.END_LINE:e+="$";break;case ne.Op.WORD_BOUNDARY:e+="\\b";break;case ne.Op.NO_WORD_BOUNDARY:e+="\\B";break;case ne.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===q.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){const n=this.runes[t]+1,r=this.runes[t+1]-1;e+=ne.quoteIfHyphen(n),e+=J.escapeRune(n),n!==r&&(e+="-",e+=ne.quoteIfHyphen(r),e+=J.escapeRune(r))}}else for(let t=0;t<this.runes.length;t+=2){const n=this.runes[t],r=this.runes[t+1];e+=ne.quoteIfHyphen(n),e+=J.escapeRune(n),n!==r&&(e+="-",e+=ne.quoteIfHyphen(r),e+=J.escapeRune(r))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0;if(this.op===ne.Op.CAPTURE&&(e=this.cap),this.subs!==null)for(let t of this.subs){const n=t.maxCap();e<n&&(e=n)}return e}equals(e){if(!(e!==null&&e instanceof ne)||this.op!==e.op)return!1;switch(this.op){case ne.Op.END_TEXT:if((this.flags&V.WAS_DOLLAR)!==(e.flags&V.WAS_DOLLAR))return!1;break;case ne.Op.LITERAL:case ne.Op.CHAR_CLASS:if((this.flags&V.FOLD_CASE)!==(e.flags&V.FOLD_CASE))return!1;if(this.runes===null&&e.runes===null)break;if(this.runes===null||e.runes===null||this.runes.length!==e.runes.length)return!1;for(let t=0;t<this.runes.length;t++)if(this.runes[t]!==e.runes[t])return!1;break;case ne.Op.ALTERNATE:case ne.Op.CONCAT:if(this.subs.length!==e.subs.length)return!1;for(let t=0;t<this.subs.length;++t)if(!this.subs[t].equals(e.subs[t]))return!1;break;case ne.Op.STAR:case ne.Op.PLUS:case ne.Op.QUEST:if((this.flags&V.NON_GREEDY)!==(e.flags&V.NON_GREEDY)||!this.subs[0].equals(e.subs[0]))return!1;break;case ne.Op.REPEAT:if((this.flags&V.NON_GREEDY)!==(e.flags&V.NON_GREEDY)||this.min!==e.min||this.max!==e.max||!this.subs[0].equals(e.subs[0]))return!1;break;case ne.Op.CAPTURE:if(this.cap!==e.cap||(this.name===null?e.name!==null:this.name!==e.name)||!this.subs[0].equals(e.subs[0]))return!1;break;case ne.Op.PLB:case ne.Op.NLB:if(this.lb!==e.lb||!this.subs[0].equals(e.subs[0]))return!1}return!0}},cc=class{static walk(s,e){const t=[];let n=s,r;for(;;){if(n.subs.length===0)r=e.leaf(n);else{const i=e.enter(n);if(i.result===void 0){t.push({re:n,state:i,i:0}),n=n.subs[0];continue}r=i.result}for(;;){if(t.length===0)return r;const i=t[t.length-1];if(e.child(i.re,i.state,r,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}t.pop(),r=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},nd=class{constructor(s,e){const t=new Map,n=[0],r=[0],i=[0],o=[0];for(const p of s){let S=0;for(let O=0;O<p.length;O++){const H=S*e+p[O];let W=t.get(H);W===void 0&&(W=n.length,t.set(H,W),n.push(S),r.push(p[O]),i.push(i[S]+1),o.push(0)),S=W}o[S]=1}const l=n.length,u=new Int32Array(l-1);for(let p=1;p<l;p++)u[p-1]=p;u.sort((p,S)=>n[p]-n[S]||r[p]-r[S]);const c=new Int32Array(l+1);for(let p=1;p<l;p++)c[n[p]+1]++;for(let p=0;p<l;p++)c[p+1]+=c[p];const B=new Int32Array(l-1);for(let p=0;p<u.length;p++)B[p]=r[u[p]];this.childStart=c,this.childUnit=B,this.childNode=u;const f=new Int32Array(l);for(let p=0;p<l;p++)f[p]=p;f.sort((p,S)=>i[p]-i[S]);const g=new Int32Array(l),w=Uint8Array.from(o);for(let p=1;p<l;p++){const S=f[p],O=n[S];if(O!==0){let H=g[O],W=this.next(H,r[S]);for(;W<0&&H!==0;)H=g[H],W=this.next(H,r[S]);g[S]=W>=0?W:0}w[S]|=w[g[S]]}this.fail=g,this.match=w}next(s,e){let t=this.childStart[s],n=this.childStart[s+1];const r=this.childUnit;for(;t<n;){const i=t+n>>1,o=r[i];if(o===e)return this.childNode[i];o<e?t=i+1:n=i}return-1}advance(s,e){for(;;){const t=this.next(s,e);if(t>=0)return t;if(s===0)return 0;s=this.fail[s]}}searchUTF16(s,e,t){let n=0;for(let r=e;r<t;r++)if(n=this.advance(n,s.charCodeAt(r)),this.match[n]===1)return!0;return!1}searchUTF8(s,e,t){let n=0;for(let r=e;r<t;r++)if(n=this.advance(n,s[r]),this.match[n]===1)return!0;return!1}},ue=class Hs{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===Hs.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null}automaton16(){if(this.ac16===null){const e=this.subs.map(t=>{const n=new Array(t.str.length);for(let r=0;r<t.str.length;r++)n[r]=t.str.charCodeAt(r);return n});this.ac16=new nd(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new nd(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t){switch(this.type){case Hs.Type.NONE:return!0;case Hs.Type.EXACT:return e.hasString(this,t);case Hs.Type.AND:for(let n=0;n<this.subs.length;n++)if(!this.subs[n].eval(e,t))return!1;return!0;case Hs.Type.OR:if(this.allExact)return e.hasAnyString(this,t);for(let n=0;n<this.subs.length;n++)if(this.subs[n].eval(e,t))return!0;return!1;default:return!0}}},YI=class Us{static build(e){return e?cc.walk(e,Us.WALKER):new ue(ue.Type.NONE)}static WALKER={leaf:e=>Us.leaf(e),enter:e=>Us.enter(e),child:(e,t,n)=>Us.child(e,t,n),leave:(e,t)=>Us.leave(e,t)};static leaf(e){if(e.op!==D.Op.LITERAL)return new ue(ue.Type.NONE);if(e.runes.length===0||(e.flags&V.FOLD_CASE)!==0)return new ue(ue.Type.NONE);let t="";for(let r=0;r<e.runes.length;r++){if(q.isUnsearchable(e.runes[r]))return new ue(ue.Type.NONE);t+=String.fromCodePoint(e.runes[r])}const n=new ue(ue.Type.EXACT);return n.str=t,n.bytes=J.stringToUtf8ByteArray(n.str),n}static enter(e){switch(e.op){case D.Op.CAPTURE:case D.Op.PLUS:return{sub:null};case D.Op.REPEAT:return e.min>=1?{sub:null}:{result:new ue(ue.Type.NONE)};case D.Op.CONCAT:return{pf:new ue(ue.Type.AND),subs:[]};case D.Op.ALTERNATE:return{pf:new ue(ue.Type.OR),subs:[]};default:return{result:new ue(ue.Type.NONE)}}}static child(e,t,n){if(t.subs===void 0){t.sub=n;return}if(t.pf.type===ue.Type.AND){if(n.type===ue.Type.NONE)return;if(n.type===ue.Type.AND){for(let r=0;r<n.subs.length;r++)t.subs.push(n.subs[r]);return}t.subs.push(n);return}if(n.type===ue.Type.NONE){t.result=new ue(ue.Type.NONE);return}if(n.type===ue.Type.OR){for(let r=0;r<n.subs.length;r++)t.subs.push(n.subs[r]);return}t.subs.push(n)}static leave(e,t){if(t.subs===void 0)return t.sub;const n=t.pf,r=new Set,i=[];for(const c of t.subs){if(c.type===ue.Type.EXACT){if(r.has(c.str))continue;r.add(c.str)}i.push(c)}if(n.type===ue.Type.AND){const c=[];let B=0;for(const f of i)B+f.cost>ue.MAX_SCANS||(c.push(f),B+=f.cost);return c.length===0?new ue(ue.Type.NONE):c.length===1?c[0]:(n.subs=c,n.cost=B,n)}if(i.length===0)return new ue(ue.Type.NONE);if(i.length===1)return i[0];n.subs=i;let o=!0,l=0,u=0;for(const c of i)c.type!==ue.Type.EXACT?o=!1:u+=c.bytes.length,l+=c.cost;return o?u>ue.MAX_AC_UNITS?new ue(ue.Type.NONE):(n.allExact=!0,n.cost=1,n):l>ue.MAX_SCANS?new ue(ue.Type.NONE):(n.cost=l,n)}},Rt=class{constructor(s=0,e=0){this.head=s,this.tail=e}},XI=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(s){return this.inst[s]}numInst(){return this.inst.length}addInst(s){this.inst.push(new N(s))}markLookbehindInsts(){const s=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){const t=e.pop();if(t===0||s[t]===1)continue;s[t]=1;const n=this.inst[t];switch(n.op){case N.ALT:case N.ALT_MATCH:e.push(n.out,n.arg);break;case N.MATCH:case N.FAIL:break;default:e.push(n.out)}}this.lbInst=s}skipNop(s){let e=this.inst[s];for(;e.op===N.NOP||e.op===N.CAPTURE;)e=this.inst[s],s=e.out;return e}prefix(){let s="",e=this.skipNop(this.start);if(!N.isRuneOp(e.op)||e.runes.length!==1)return[e.op===N.MATCH,s];for(;N.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&V.FOLD_CASE)===0&&!q.isUnsearchable(e.runes[0]);)s+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===N.MATCH,s]}startCond(){let s=0,e=this.start;e:for(;;){const t=this.inst[e];switch(t.op){case N.EMPTY_WIDTH:s|=t.arg;break;case N.FAIL:return-1;case N.CAPTURE:case N.NOP:break;default:break e}e=t.out}return s}patch(s,e){let t=s.head;for(;t!==0;){const n=this.inst[t>>1];(t&1)===0?(t=n.out,n.out=e):(t=n.arg,n.arg=e)}}append(s,e){if(s.head===0)return e;if(e.head===0)return s;const t=this.inst[s.tail>>1];return(s.tail&1)===0?t.out=e.head:t.arg=e.head,new Rt(s.head,e.tail)}toString(){let s="";for(let e=0;e<this.inst.length;e++){const t=s.length;s+=e,e===this.start&&(s+="*"),s+="        ".substring(s.length-t),s+=this.inst[e],s+=`
`}return s}};const ZI=new Int32Array([0,F.CODES[`
`]-1,F.CODES[`
`]+1,q.MAX_RUNE]),sd=new Int32Array([0,q.MAX_RUNE]);var _o=class{constructor(s=0,e=new Rt,t=!1){this.i=s,this.out=e,this.nullable=t}},eD=class Du{static compileRegexp(e){const t=new Du,n=t.compile(e);return t.prog.patch(n.out,t.newInst(N.MATCH).i),t.prog.start=n.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){const t=new Du;if(e.length===0)return t.prog.start=t.newInst(N.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let n=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;const o=t.compile(e[i]),l=t.newInst(N.MATCH);t.prog.getInst(l.i).arg=i,t.prog.patch(o.out,l.i),n.push(o.i)}let r=n[0];for(let i=1;i<n.length;i++){const o=t.newInst(N.ALT),l=t.prog.getInst(o.i);l.out=r,l.arg=n[i],r=o.i}return t.prog.start=r,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new XI,this.newInst(N.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,n)=>this.child(e,t,n),leave:(e,t)=>this.leave(e,t)}}newInst(e){return this.prog.addInst(e),new _o(this.prog.numInst()-1,new Rt,!0)}nop(){const e=this.newInst(N.NOP);return e.out=new Rt(e.i<<1,e.i<<1),e}fail(){return new _o}cap(e){const t=this.newInst(N.CAPTURE);return t.out=new Rt(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new _o(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;const n=this.newInst(N.ALT),r=this.prog.getInst(n.i);return r.out=e.i,r.arg=t.i,n.out=this.prog.append(e.out,t.out),n.nullable=e.nullable||t.nullable,n}loop(e,t){const n=this.newInst(N.ALT),r=this.prog.getInst(n.i);return t?(r.arg=e.i,n.out=new Rt(n.i<<1,n.i<<1)):(r.out=e.i,n.out=new Rt(n.i<<1|1,n.i<<1|1)),this.prog.patch(e.out,n.i),n}quest(e,t){if(e.i===0)return this.nop();const n=this.newInst(N.ALT),r=this.prog.getInst(n.i);return t?(r.arg=e.i,n.out=new Rt(n.i<<1,n.i<<1)):(r.out=e.i,n.out=new Rt(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,e.out),n}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new _o(e.i,this.loop(e,t).out,e.nullable)}empty(e){const t=this.newInst(N.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new Rt(t.i<<1,t.i<<1),t}rune(e,t){const n=this.newInst(N.RUNE);n.nullable=!1;const r=this.prog.getInst(n.i);return r.runes=e,t&=V.FOLD_CASE,(e.length!==1||q.simpleFold(e[0])===e[0])&&(t&=-2),r.arg=t,n.out=new Rt(n.i<<1,n.i<<1),(t&V.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?r.op=N.RUNE1:e.length===2&&e[0]===0&&e[1]===q.MAX_RUNE?r.op=N.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===F.CODES[`
`]-1&&e[2]===F.CODES[`
`]+1&&e[3]===q.MAX_RUNE&&(r.op=N.RUNE_ANY_NOT_NL),n}lookBehind(e,t){const n=Math.sign(t)*(Math.abs(t)+this.lbOffset),r=this.newInst(N.LB_WRITE);this.prog.getInst(r.i).arg=n;const i=this.rune(sd,0),o=this.star(i,!0),l=this.cat(o,e);this.prog.patch(l.out,r.i);const u=this.newInst(N.LB_CHECK);return this.prog.getInst(u.i).arg=n,this.prog.lbStarts.push(l.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),u.out=new Rt(u.i<<1,u.i<<1),u}compile(e){return cc.walk(e,this.walker)}leaf(e){switch(e.op){case D.Op.NO_MATCH:return this.fail();case D.Op.EMPTY_MATCH:return this.nop();case D.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let n of e.runes){let r=this.runeCache.get(n);r===void 0&&(r=new Int32Array([n]),this.runeCache.set(n,r));const i=this.rune(r,e.flags);t=t===null?i:this.cat(t,i)}return t}case D.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case D.Op.ANY_CHAR_NOT_NL:return this.rune(ZI,0);case D.Op.ANY_CHAR:return this.rune(sd,0);case D.Op.BEGIN_LINE:return this.empty(J.EMPTY_BEGIN_LINE);case D.Op.END_LINE:return this.empty(J.EMPTY_END_LINE);case D.Op.BEGIN_TEXT:return this.empty(J.EMPTY_BEGIN_TEXT);case D.Op.END_TEXT:return this.empty(J.EMPTY_END_TEXT);case D.Op.WORD_BOUNDARY:return this.empty(J.EMPTY_WORD_BOUNDARY);case D.Op.NO_WORD_BOUNDARY:return this.empty(J.EMPTY_NO_WORD_BOUNDARY);case D.Op.CONCAT:case D.Op.ALTERNATE:return this.nop();default:throw new Gl("regexp: unhandled case in compile")}}enter(e){switch(e.op){case D.Op.PLB:case D.Op.NLB:case D.Op.STAR:case D.Op.PLUS:case D.Op.QUEST:return{sub:null};case D.Op.CAPTURE:return{bra:this.cap(e.cap<<1),sub:null};case D.Op.CONCAT:case D.Op.ALTERNATE:return{f:null};default:throw new Gl("regexp: unhandled case in compile")}}child(e,t,n){e.op===D.Op.CONCAT?t.f=t.f===null?n:this.cat(t.f,n):e.op===D.Op.ALTERNATE?t.f=t.f===null?n:this.alt(t.f,n):t.sub=n}leave(e,t){switch(e.op){case D.Op.PLB:case D.Op.NLB:return this.lookBehind(t.sub,e.lb);case D.Op.CAPTURE:{const n=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),n)}case D.Op.STAR:return this.star(t.sub,(e.flags&V.NON_GREEDY)!==0);case D.Op.PLUS:return this.plus(t.sub,(e.flags&V.NON_GREEDY)!==0);case D.Op.QUEST:return this.quest(t.sub,(e.flags&V.NON_GREEDY)!==0);case D.Op.CONCAT:case D.Op.ALTERNATE:return t.f;default:throw new Gl("regexp: unhandled case in compile")}}},tD=class Ze{static simplify(e){return e===null?null:cc.walk(e,Ze.WALKER)}static WALKER={leaf:e=>Ze.leaf(e),enter:e=>Ze.enter(e),child:(e,t,n,r)=>Ze.child(e,t,n,r),leave:(e,t)=>Ze.leave(e,t)};static leaf(e){if(e.op===D.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new D(D.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===q.MAX_RUNE)return new D(D.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===F.CODES[`
`]-1&&e.runes[2]===F.CODES[`
`]+1&&e.runes[3]===q.MAX_RUNE)return new D(D.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case D.Op.PLB:case D.Op.NLB:case D.Op.CAPTURE:case D.Op.STAR:case D.Op.PLUS:case D.Op.QUEST:return{sub:null};case D.Op.CONCAT:case D.Op.ALTERNATE:return{subs:[],changed:!1};case D.Op.REPEAT:return e.min===0&&e.max===0?{result:new D(D.Op.EMPTY_MATCH)}:{sub:null};default:return{result:e}}}static child(e,t,n,r){if(t.subs===void 0){t.sub=n;return}if(n!==e.subs[r]&&(t.changed=!0),e.op===D.Op.CONCAT){if(n.op===D.Op.NO_MATCH){t.result=new D(D.Op.NO_MATCH);return}if(n.op===D.Op.EMPTY_MATCH){t.changed=!0;return}if(n.op===D.Op.CONCAT){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}else{if(n.op===D.Op.NO_MATCH){t.changed=!0;return}if(n.op===D.Op.ALTERNATE){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}t.subs.push(n)}static leave(e,t){switch(e.op){case D.Op.PLB:case D.Op.NLB:case D.Op.CAPTURE:{const n=t.sub;if(n!==e.subs[0]){const r=D.fromRegexp(e);return r.runes=new Int32Array(0),r.subs=[n],r}return e}case D.Op.CONCAT:case D.Op.ALTERNATE:if(t.changed){const n=t.subs;if(n.length===0)return new D(e.op===D.Op.CONCAT?D.Op.EMPTY_MATCH:D.Op.NO_MATCH);if(n.length===1)return n[0];const r=D.fromRegexp(e);return r.runes=new Int32Array(0),r.subs=n,r}return e;case D.Op.STAR:case D.Op.PLUS:case D.Op.QUEST:return Ze.simplify1(e.op,e.flags,t.sub,e);case D.Op.REPEAT:return Ze.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return Ze.simplify1(D.Op.STAR,e.flags,t,null);if(e.min===1)return Ze.simplify1(D.Op.PLUS,e.flags,t,null);const r=[];for(let i=0;i<e.min-1;i++)r.push(t);return r.push(Ze.simplify1(D.Op.PLUS,e.flags,t,null)),Ze.concat(r)}if(e.min===1&&e.max===1)return t;let n=null;if(e.min>0){n=[];for(let r=0;r<e.min;r++)n.push(t)}if(e.max>e.min){let r=Ze.simplify1(D.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)r=Ze.simplify1(D.Op.QUEST,e.flags,Ze.concat([t,r]),null);if(n===null)return r;n.push(r)}return n!==null?Ze.concat(n):new D(D.Op.NO_MATCH)}static concat(e){const t=[];for(let r=0;r<e.length;r++){const i=e[r];if(i.op===D.Op.NO_MATCH)return new D(D.Op.NO_MATCH);if(i.op!==D.Op.EMPTY_MATCH){if(i.op===D.Op.CONCAT){for(let o=0;o<i.subs.length;o++)t.push(i.subs[o]);continue}t.push(i)}}if(t.length===0)return new D(D.Op.EMPTY_MATCH);if(t.length===1)return t[0];const n=new D(D.Op.CONCAT);return n.subs=t,n}static simplify1(e,t,n,r){if(n.op===D.Op.EMPTY_MATCH)return n;if(n.op===D.Op.NO_MATCH)return e===D.Op.PLUS?n:new D(D.Op.EMPTY_MATCH);if(e===n.op&&(t&V.NON_GREEDY)===(n.flags&V.NON_GREEDY))return n;if(r!==null&&r.op===e&&(r.flags&V.NON_GREEDY)===(t&V.NON_GREEDY)&&n===r.subs[0])return r;const i=new D(e);return i.flags=t,i.subs=[n],i}},fe=class{constructor(s,e){this.sign=s,this.cls=e}};const rd=[48,57],id=[9,10,12,13,32,32],od=[48,57,65,90,95,95,97,122],ad=new Map([["\\d",new fe(1,rd)],["\\D",new fe(-1,rd)],["\\s",new fe(1,id)],["\\S",new fe(-1,id)],["\\w",new fe(1,od)],["\\W",new fe(-1,od)]]),ld=[48,57,65,90,97,122],ud=[65,90,97,122],cd=[0,127],hd=[9,9,32,32],Bd=[0,31,127,127],dd=[48,57],fd=[33,126],pd=[97,122],md=[32,126],gd=[33,47,58,64,91,96,123,126],Cd=[9,13,32,32],yd=[65,90],wd=[48,57,65,90,95,95,97,122],Ed=[48,57,65,70,97,102],_d=new Map([["[:alnum:]",new fe(1,ld)],["[:^alnum:]",new fe(-1,ld)],["[:alpha:]",new fe(1,ud)],["[:^alpha:]",new fe(-1,ud)],["[:ascii:]",new fe(1,cd)],["[:^ascii:]",new fe(-1,cd)],["[:blank:]",new fe(1,hd)],["[:^blank:]",new fe(-1,hd)],["[:cntrl:]",new fe(1,Bd)],["[:^cntrl:]",new fe(-1,Bd)],["[:digit:]",new fe(1,dd)],["[:^digit:]",new fe(-1,dd)],["[:graph:]",new fe(1,fd)],["[:^graph:]",new fe(-1,fd)],["[:lower:]",new fe(1,pd)],["[:^lower:]",new fe(-1,pd)],["[:print:]",new fe(1,md)],["[:^print:]",new fe(-1,md)],["[:punct:]",new fe(1,gd)],["[:^punct:]",new fe(-1,gd)],["[:space:]",new fe(1,Cd)],["[:^space:]",new fe(-1,Cd)],["[:upper:]",new fe(1,yd)],["[:^upper:]",new fe(-1,yd)],["[:word:]",new fe(1,wd)],["[:^word:]",new fe(-1,wd)],["[:xdigit:]",new fe(1,Ed)],["[:^xdigit:]",new fe(-1,Ed)]]);var us=class Vo{static charClassToString(e,t){let n="[";for(let r=0;r<t;r+=2){r>0&&(n+=" ");const i=e[r],o=e[r+1];i===o?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${o.toString(16)}`}return n+="]",n}static sortRanges(e,t){const n=t>>1,r=new Array(n);for(let o=0;o<n;o++)r[o]=o;r.sort((o,l)=>e[2*o]-e[2*l]||e[2*l+1]-e[2*o+1]);const i=e.slice(0,t);for(let o=0;o<n;o++)e[2*o]=i[2*r[o]],e[2*o+1]=i[2*r[o]+1]}constructor(e=J.emptyInts()){this.r=e,this.len=e.length}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){return Array.isArray(this.r)?(this.r.length=this.len,this.r):Array.from(this.r.subarray(0,this.len))}cleanClass(){if(this.len<4)return this;Vo.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){const n=this.r[t],r=this.r[t+1];if(n<=this.r[e-1]+1){r>this.r[e-1]&&(this.r[e-1]=r);continue}this.r[e]=n,this.r[e+1]=r,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&V.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){const r=this.r[this.len-n],i=this.r[this.len-n+1];if(e<=i+1&&r<=t+1)return e<r&&(this.r[this.len-n]=e),t>i&&(this.r[this.len-n+1]=t),this}}return this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=q.MIN_FOLD&&t>=q.MAX_FOLD)return this.appendRange(e,t);if(t<q.MIN_FOLD||e>q.MAX_FOLD)return this.appendRange(e,t);e<q.MIN_FOLD&&(this.appendRange(e,q.MIN_FOLD-1),e=q.MIN_FOLD),t>q.MAX_FOLD&&(this.appendRange(q.MAX_FOLD+1,t),t=q.MAX_FOLD);for(let n=e;n<=t;n++){this.appendRange(n,n);for(let r=q.simpleFold(n);r!==n;r=q.simpleFold(r))this.appendRange(r,r)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let n=0;n<e.length;n+=2){const r=e[n],i=e[n+1];t<=r-1&&this.appendRange(t,r-1),t=i+1}return t<=q.MAX_RUNE&&this.appendRange(t,q.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){const n=e.getLo(t),r=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(n,r);continue}for(let o=n;o<=r;o+=i)this.appendRange(o,o)}return this}appendNegatedTable(e){let t=0;for(let n=0;n<e.length;++n){const r=e.getLo(n),i=e.getHi(n),o=e.getStride(n);if(o===1){t<=r-1&&this.appendRange(t,r-1),t=i+1;continue}for(let l=r;l<=i;l+=o)t<=l-1&&this.appendRange(t,l-1),t=l+1}return t<=q.MAX_RUNE&&this.appendRange(t,q.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let n=0;n<this.len;n+=2){const r=this.r[n],i=this.r[n+1];e<=r-1&&(this.r[t]=e,this.r[t+1]=r-1,t+=2),e=i+1}return this.len=t,e<=q.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=q.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let n=e.cls;return t&&(n=new Vo().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,e.sign)}toString(){return Vo.charClassToString(this.r,this.len)}},nD=class{constructor(s){this.str=s,this.position=0}pos(){return this.position}rewindTo(s){this.position=s}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(s){this.position+=s}skipString(s){this.position+=s.length}pop(){const s=this.str.codePointAt(this.position);return this.position+=J.charCount(s),s}lookingAt(s){return this.str.startsWith(s,this.position)}rest(){return this.str.substring(this.position)}from(s){return this.str.substring(s,this.position)}toString(){return this.rest()}},sD=class ${static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new C(new Uint32Array([0,q.MAX_RUNE,1]));static ASCII_TABLE=new C(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new C(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:$.ANY_TABLE,fold:$.ANY_TABLE,sign:1}:e==="Ascii"?{tab:$.ASCII_TABLE,fold:$.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:Et.CATEGORIES.get("Cn"),fold:Et.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:Et.CATEGORIES.get("LC"),fold:Et.FOLD_CATEGORIES.get("LC"),sign:1}:Et.CATEGORIES.has(e)?{tab:Et.CATEGORIES.get(e),fold:Et.FOLD_CATEGORIES.get(e),sign:1}:Et.SCRIPTS.has(e)?{tab:Et.SCRIPTS.get(e),fold:Et.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<q.MIN_FOLD||e>q.MAX_FOLD)return e;let t=e;const n=e;for(e=q.simpleFold(e);e!==n;e=q.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===D.Op.EMPTY_MATCH)return null;if(e.op===D.Op.CONCAT&&e.subs.length>0){const t=e.subs[0];return t.op===D.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){const n=new D(D.Op.LITERAL);return n.flags=t,n.runes=J.stringToRunes(e),n}static parse(e,t){return new $(e,t).parseInternal()}static parseRepeat(e){const t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);const n=$.parseInt(e);if(n===-1||!e.more())return-1;let r;if(!e.lookingAt(","))r=n;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))r=-1;else if((r=$.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),n<0||n>1e3||r===-2||r>1e3||r>=0&&n>r)throw new ge($.ERR_INVALID_REPEAT_SIZE,e.from(t));return n<<16|r&q.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){const n=e.codePointAt(t);if(n!==F.CODES._&&!J.isalnum(n))return!1}return!0}static parseInt(e){const t=e.pos();for(;e.more()&&e.peek()>=F.CODES[0]&&e.peek()<=F.CODES[9];)e.skip(1);const n=e.from(t);return n.length===0||n.length>1&&n.codePointAt(0)===F.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(e){return e.op===D.Op.LITERAL&&e.runes.length===1||e.op===D.Op.CHAR_CLASS||e.op===D.Op.ANY_CHAR_NOT_NL||e.op===D.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case D.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case D.Op.CHAR_CLASS:for(let n=0;n<e.runes.length;n+=2)if(e.runes[n]<=t&&t<=e.runes[n+1])return!0;return!1;case D.Op.ANY_CHAR_NOT_NL:return t!==F.CODES[`
`];case D.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case D.Op.ANY_CHAR:break;case D.Op.ANY_CHAR_NOT_NL:$.matchRune(t,F.CODES[`
`])&&(e.op=D.Op.ANY_CHAR);break;case D.Op.CHAR_CLASS:{const n=new us(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===D.Op.LITERAL?n.appendLiteral(t.runes[0],t.flags):n.appendClass(t.runes),e.runes=n.toGrowableArray();break}case D.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=D.Op.CHAR_CLASS,e.runes=new us().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){const t=e.pos();if(e.skip(1),!e.more())throw new ge($.ERR_TRAILING_BACKSLASH);let n=e.pop();e:switch(n){case F.CODES[1]:case F.CODES[2]:case F.CODES[3]:case F.CODES[4]:case F.CODES[5]:case F.CODES[6]:case F.CODES[7]:if(!e.more()||e.peek()<F.CODES[0]||e.peek()>F.CODES[7])break;case F.CODES[0]:{let r=n-F.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<F.CODES[0]||e.peek()>F.CODES[7]);i++)r=r*8+e.peek()-F.CODES[0],e.skip(1);return r}case F.CODES.x:{if(!e.more())break;if(n=e.pop(),n===F.CODES["{"]){let o=0,l=0;for(;;){if(!e.more())break e;if(n=e.pop(),n===F.CODES["}"])break;const u=J.unhex(n);if(u<0||(l=l*16+u,l>q.MAX_RUNE))break e;o++}if(o===0)break e;return l}const r=J.unhex(n);if(!e.more())break;n=e.pop();const i=J.unhex(n);if(r<0||i<0)break;return r*16+i}case F.CODES.a:return F.CODES["\x07"];case F.CODES.f:return F.CODES["\f"];case F.CODES.n:return F.CODES[`
`];case F.CODES.r:return F.CODES["\r"];case F.CODES.t:return F.CODES["	"];case F.CODES.v:return F.CODES["\v"];default:if(n<=q.MAX_ASCII&&!J.isalnum(n))return n}throw new ge($.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new ge($.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?$.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;if(e.op===D.Op.CAPTURE)return!0;if(e.subs){for(let t of e.subs)if($.hasCapture(t))return!0}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new D(e),this.numRegexp+=1),t}reuse(e){this.height!==null&&this.height.has(e)&&this.height.delete(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>$.MAX_RUNES)throw new ge($.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}checkSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===D.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor($.MAX_SIZE/this.repeats)?this.repeats=$.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor($.MAX_SIZE/this.repeats))return;this.size=new Map;for(let t of this.stack)this.checkSize(t)}if(this.calcSize(e,!0)>$.MAX_SIZE)throw new ge($.ERR_LARGE)}calcSize(e,t=!1){if(!t&&this.size!==null&&this.size.has(e))return this.size.get(e);let n=0;switch(e.op){case D.Op.LITERAL:n=e.runes.length;break;case D.Op.PLB:case D.Op.NLB:case D.Op.CAPTURE:case D.Op.STAR:n=2+this.calcSize(e.subs[0]);break;case D.Op.PLUS:case D.Op.QUEST:n=1+this.calcSize(e.subs[0]);break;case D.Op.CONCAT:for(let r of e.subs)n=n+this.calcSize(r);break;case D.Op.ALTERNATE:for(let r of e.subs)n=n+this.calcSize(r);e.subs.length>1&&(n=n+e.subs.length-1);break;case D.Op.REPEAT:{let r=this.calcSize(e.subs[0]);if(e.max===-1){e.min===0?n=2+r:n=1+e.min*r;break}n=e.max*r+(e.max-e.min);break}}return n=Math.max(1,n),this.size===null&&(this.size=new Map),this.size.set(e,n),n}checkHeight(e){if(!(this.numRegexp<$.MAX_HEIGHT)){if(this.height===null){this.height=new Map;for(let t of this.stack)this.checkHeight(t)}if(this.calcHeight(e,!0)>$.MAX_HEIGHT)throw new ge($.ERR_NESTING_DEPTH)}}calcHeight(e,t=!1){if(!t&&this.height!==null&&this.height.has(e))return this.height.get(e);let n=1;for(let r of e.subs){const i=this.calcHeight(r);n<1+i&&(n=1+i)}return this.height===null&&(this.height=new Map),this.height.set(e,n),n}pop(){return this.stack.pop()}popToPseudo(){const e=this.stack.length;let t=e;for(;t>0&&!D.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){if(this.numRunes+=e.runes.length,e.op===D.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&-2))return null;e.op=D.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&-2}else if(e.op===D.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&q.simpleFold(e.runes[0])===e.runes[2]&&q.simpleFold(e.runes[2])===e.runes[0]||e.op===D.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&q.simpleFold(e.runes[0])===e.runes[1]&&q.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|V.FOLD_CASE))return null;e.op=D.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|V.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){const n=this.stack.length;if(n<2)return!1;const r=this.stack[n-1],i=this.stack[n-2];if(r.op!==D.Op.LITERAL||i.op!==D.Op.LITERAL||(r.flags&V.FOLD_CASE)!==(i.flags&V.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let o=0;o<r.runes.length;o++)i.runes.push(r.runes[o]);return e>=0?(r.runes=[e],r.flags=t,!0):(this.pop(),this.reuse(r),!1)}newLiteral(e,t){const n=this.newRegexp(D.Op.LITERAL);return n.flags=t,(t&V.FOLD_CASE)!==0&&(e=$.minFoldRune(e)),n.runes=[e],n}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){const t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}repeat(e,t,n,r,i,o){let l=this.flags;if((l&V.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),l^=V.NON_GREEDY),o!==-1))throw new ge($.ERR_INVALID_REPEAT_OP,i.from(o));const u=this.stack.length;if(u===0)throw new ge($.ERR_MISSING_REPEAT_ARGUMENT,i.from(r));const c=this.stack[u-1];if(D.isPseudoOp(c.op))throw new ge($.ERR_MISSING_REPEAT_ARGUMENT,i.from(r));const B=this.newRegexp(e);if(B.min=t,B.max=n,B.flags=l,B.subs=[c],this.stack[u-1]=B,this.checkLimits(B),e===D.Op.REPEAT&&(t>=2||n>=2)&&!this.repeatIsValid(B,1e3))throw new ge($.ERR_INVALID_REPEAT_SIZE,i.from(r))}repeatIsValid(e,t){if(e.op===D.Op.REPEAT){let n=e.max;if(n===0)return!0;if(n<0&&(n=e.min),n>t)return!1;n>0&&(t=Math.trunc(t/n))}for(let n of e.subs)if(!this.repeatIsValid(n,t))return!1;return!0}concat(){this.maybeConcat(-1,0);const e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(D.Op.EMPTY_MATCH)):this.push(this.collapse(e,D.Op.CONCAT))}alternate(){const e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(D.Op.NO_MATCH)):this.push(this.collapse(e,D.Op.ALTERNATE))}cleanAlt(e){e.op===D.Op.CHAR_CLASS&&(e.runes=new us(Array.from(e.runes)).cleanClass().toArray(),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===q.MAX_RUNE?(e.runes=new Int32Array(0),e.op=D.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===F.CODES[`
`]-1&&e.runes[2]===F.CODES[`
`]+1&&e.runes[3]===q.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=D.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let n=0;for(let l of e)n+=l.op===t?l.subs.length:1;let r=new Array(n).fill(null),i=0;for(let l of e)if(l.op===t){for(let u=0;u<l.subs.length;u++)r[i++]=l.subs[u];this.reuse(l)}else r[i++]=l;let o=this.newRegexp(t);if(o.subs=r,t===D.Op.ALTERNATE&&(o.subs=this.factor(o.subs),o.subs.length===1)){const l=o;o=o.subs[0],this.reuse(l)}return o}factor(e){if(e.length<2)return e;let t=0,n=e.length,r=0,i=null,o=0,l=0,u=0;for(let B=0;B<=n;B++){let f=null,g=0,w=0;if(B<n){let p=e[t+B];if(p.op===D.Op.CONCAT&&p.subs.length>0&&(p=p.subs[0]),p.op===D.Op.LITERAL&&(f=p.runes,g=p.runes.length,w=p.flags&V.FOLD_CASE),w===l){let S=0;for(;S<o&&S<g&&i[S]===f[S];)S++;if(S>0){o=S;continue}}}if(B!==u)if(B===u+1)e[r++]=e[t+u];else{const p=this.newRegexp(D.Op.LITERAL);p.flags=l,p.runes=i.slice(0,o);for(let H=u;H<B;H++)e[t+H]=this.removeLeadingString(e[t+H],o),this.checkLimits(e[t+H]);const S=this.collapse(e.slice(t+u,t+B),D.Op.ALTERNATE),O=this.newRegexp(D.Op.CONCAT);O.subs=[p,S],e[r++]=O}u=B,i=f,o=g,l=w}n=r,t=0,u=0,r=0;let c=null;for(let B=0;B<=n;B++){let f=null;if(!(B<n&&(f=$.leadingRegexp(e[t+B]),c!==null&&c.equals(f)&&($.isCharClass(c)||c.op===D.Op.REPEAT&&c.min===c.max&&$.isCharClass(c.subs[0]))))){if(B!==u)if(B===u+1)e[r++]=e[t+u];else{const g=c;for(let S=u;S<B;S++){const O=S!==u;e[t+S]=this.removeLeadingRegexp(e[t+S],O),this.checkLimits(e[t+S])}const w=this.collapse(e.slice(t+u,t+B),D.Op.ALTERNATE),p=this.newRegexp(D.Op.CONCAT);p.subs=[g,w],e[r++]=p}u=B,c=f}}n=r,t=0,u=0,r=0;for(let B=0;B<=n;B++)if(!(B<n&&$.isCharClass(e[t+B]))){if(B!==u)if(B===u+1)e[r++]=e[t+u];else{let f=u;for(let w=u+1;w<B;w++){const p=e[t+f],S=e[t+w];(p.op<S.op||p.op===S.op&&(p.runes!==null?p.runes.length:0)<(S.runes!==null?S.runes.length:0))&&(f=w)}const g=e[t+u];e[t+u]=e[t+f],e[t+f]=g;for(let w=u+1;w<B;w++)$.mergeCharClass(e[t+u],e[t+w]),this.reuse(e[t+w]);this.cleanAlt(e[t+u]),e[r++]=e[t+u]}B<n&&(e[r++]=e[t+B]),u=B+1}n=r,t=0,u=0,r=0;for(let B=0;B<n;++B)B+1<n&&e[t+B].op===D.Op.EMPTY_MATCH&&e[t+B+1].op===D.Op.EMPTY_MATCH||(e[r++]=e[t+B]);return n=r,t=0,e.slice(t,n)}removeLeadingString(e,t){if(e.op===D.Op.CONCAT&&e.subs.length>0){const n=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=n,n.op===D.Op.EMPTY_MATCH)switch(this.reuse(n),e.subs.length){case 0:case 1:e.op=D.Op.EMPTY_MATCH,e.subs=D.emptySubs();break;case 2:{const r=e;e=e.subs[1],this.reuse(r);break}default:e.subs=e.subs.slice(1,e.subs.length)}return e}return e.op===D.Op.LITERAL&&(e.runes=e.runes.slice(t,e.runes.length),e.runes.length===0&&(e.op=D.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===D.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs=e.subs.slice(1,e.subs.length),e.subs.length){case 0:e.op=D.Op.EMPTY_MATCH,e.subs=D.emptySubs();break;case 1:{const n=e;e=e.subs[0],this.reuse(n);break}}return e}return t&&this.reuse(e),this.newRegexp(D.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&V.LITERAL)!==0)return $.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,n=-1;const r=new nD(this.wholeRegexp);for(;r.more();){let i=-1;e:switch(r.peek()){case F.CODES["("]:if((this.flags&V.LOOKBEHIND)!==0){if(r.lookingAt("(?<=")){this.parsePosLookBehind(),r.skip(4);break}if(r.lookingAt("(?<!")){this.parseNegLookBehind(),r.skip(4);break}}if((this.flags&V.PERL_X)!==0&&r.lookingAt("(?")){this.parsePerlFlags(r);break}this.op(D.Op.LEFT_PAREN).cap=++this.numCap,r.skip(1);break;case F.CODES["|"]:this.parseVerticalBar(),r.skip(1);break;case F.CODES[")"]:this.parseRightParen(),r.skip(1);break;case F.CODES["^"]:(this.flags&V.ONE_LINE)!==0?this.op(D.Op.BEGIN_TEXT):this.op(D.Op.BEGIN_LINE),r.skip(1);break;case F.CODES.$:(this.flags&V.ONE_LINE)!==0?this.op(D.Op.END_TEXT).flags|=V.WAS_DOLLAR:this.op(D.Op.END_LINE),r.skip(1);break;case F.CODES["."]:(this.flags&V.DOT_NL)!==0?this.op(D.Op.ANY_CHAR):this.op(D.Op.ANY_CHAR_NOT_NL),r.skip(1);break;case F.CODES["["]:this.parseClass(r);break;case F.CODES["*"]:case F.CODES["+"]:case F.CODES["?"]:{i=r.pos();let o=null;switch(r.pop()){case F.CODES["*"]:o=D.Op.STAR;break;case F.CODES["+"]:o=D.Op.PLUS;break;case F.CODES["?"]:o=D.Op.QUEST}this.repeat(o,t,n,i,r,e);break}case F.CODES["{"]:{const o=r.pos(),l=$.parseRepeat(r);if(l<0){r.rewindTo(o),this.literal(r.pop());break}i=o,t=l>>16,n=(l&q.MAX_BMP)<<16>>16,this.repeat(D.Op.REPEAT,t,n,i,r,e);break}case F.CODES["\\"]:{const o=r.pos();if(r.skip(1),(this.flags&V.PERL_X)!==0&&r.more())switch(r.pop()){case F.CODES.A:this.op(D.Op.BEGIN_TEXT);break e;case F.CODES.b:this.op(D.Op.WORD_BOUNDARY);break e;case F.CODES.B:this.op(D.Op.NO_WORD_BOUNDARY);break e;case F.CODES.C:throw new ge($.ERR_INVALID_ESCAPE,"\\C");case F.CODES.Q:{let c=r.rest();const B=c.indexOf("\\E");B>=0?(c=c.substring(0,B),r.skipString(c),r.skipString("\\E")):r.skipString(c);let f=0;for(;f<c.length;){const g=c.codePointAt(f);this.literal(g),f+=J.charCount(g)}break e}case F.CODES.z:this.op(D.Op.END_TEXT);break e;default:r.rewindTo(o)}else r.rewindTo(o);const l=this.newRegexp(D.Op.CHAR_CLASS);if(l.flags=this.flags,r.lookingAt("\\p")||r.lookingAt("\\P")){const c=new us;if(this.parseUnicodeClass(r,c)){l.runes=c.toArray(),this.push(l);break e}}const u=new us;if(this.parsePerlClassEscape(r,u)){l.runes=u.toArray(),this.push(l);break e}r.rewindTo(o),this.reuse(l),this.literal($.parseEscape(r));break}default:this.literal(r.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new ge($.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){const t=e.pos(),n=e.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){const l=n.charAt(2)==="P"?4:3,u=n.indexOf(">");if(u<0)throw new ge($.ERR_INVALID_NAMED_CAPTURE,n);const c=n.substring(l,u);if(e.skipString(c),e.skip(l+1),!$.isValidCaptureName(c))throw new ge($.ERR_INVALID_NAMED_CAPTURE,n.substring(0,u+1));const B=this.op(D.Op.LEFT_PAREN);if(B.cap=++this.numCap,this.namedGroups[c])throw new ge($.ERR_DUPLICATE_NAMED_CAPTURE,c);this.namedGroups[c]=this.numCap,B.name=c;return}e.skip(2);let r=this.flags,i=1,o=!1;e:for(;e.more();){const l=e.pop();switch(l){case F.CODES.i:r|=V.FOLD_CASE,o=!0;break;case F.CODES.m:r&=-17,o=!0;break;case F.CODES.s:r|=V.DOT_NL,o=!0;break;case F.CODES.U:r|=V.NON_GREEDY,o=!0;break;case F.CODES["-"]:if(i<0)break e;i=-1,r=~r,o=!1;break;case F.CODES[":"]:case F.CODES[")"]:if(i<0){if(!o)break e;r=~r}l===F.CODES[":"]&&this.op(D.Op.LEFT_PAREN),this.flags=r;return;default:break e}}throw new ge($.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){const e=this.newRegexp(D.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=++this.nlb,this.push(e)}parseNegLookBehind(){const e=this.newRegexp(D.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=-++this.nlb,this.push(e)}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(D.Op.VERTICAL_BAR)}swapVerticalBar(){const e=this.stack.length;if(e>=3&&this.stack[e-2].op===D.Op.VERTICAL_BAR&&$.isCharClass(this.stack[e-1])&&$.isCharClass(this.stack[e-3])){let t=this.stack[e-1],n=this.stack[e-3];if(t.op>n.op){const r=n;n=t,t=r,this.stack[e-3]=n}return $.mergeCharClass(n,t),this.reuse(t),this.pop(),!0}if(e>=2){const t=this.stack[e-1],n=this.stack[e-2];if(n.op===D.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new ge($.ERR_UNEXPECTED_PAREN,this.wholeRegexp);const e=this.pop(),t=this.pop();if(t.op!==D.Op.LEFT_PAREN)throw new ge($.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.flags=t.flags,t.lb!==0){if($.hasCapture(e))throw new ge($.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=D.Op.PLB:t.op=D.Op.NLB,t.subs=[e],this.push(t);return}t.cap===0?this.push(e):(t.op=D.Op.CAPTURE,t.subs=[e],this.push(t))}parsePerlClassEscape(e,t){const n=e.pos();if((this.flags&V.PERL_X)===0||!e.more()||e.pop()!==F.CODES["\\"]||!e.more())return!1;e.pop();const r=e.from(n),i=ad.has(r)?ad.get(r):null;return i===null?!1:(t.appendGroup(i,(this.flags&V.FOLD_CASE)!==0),!0)}parseNamedClass(e,t){const n=e.rest(),r=n.indexOf(":]");if(r<0)return!1;const i=n.substring(0,r+2);e.skipString(i);const o=_d.has(i)?_d.get(i):null;if(o===null)throw new ge($.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(o,(this.flags&V.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){const n=e.pos();if((this.flags&V.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let r=1,i=e.pop();if(i===F.CODES.P&&(r=-1),!e.more())throw e.rewindTo(n),new ge($.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let o;if(i!==F.CODES["{"])o=J.runeToString(i);else{const B=e.rest(),f=B.indexOf("}");if(f<0)throw e.rewindTo(n),new ge($.ERR_INVALID_CHAR_RANGE,e.rest());o=B.substring(0,f),e.skipString(o),e.skip(1)}o.length!==0&&o.codePointAt(0)===F.CODES["^"]&&(r=0-r,o=o.substring(1));const l=$.unicodeTable(o);if(l===null)throw new ge($.ERR_INVALID_CHAR_RANGE,e.from(n));l.sign<0&&(r=0-r);const u=l.tab,c=l.fold;if((this.flags&V.FOLD_CASE)===0||c===null)t.appendTableWithSign(u,r);else{const B=new us().appendTable(u).appendTable(c).cleanClass().toArray();t.appendClassWithSign(Array.from(B),r)}return!0}parseClass(e){const t=e.pos();e.skip(1);const n=this.newRegexp(D.Op.CHAR_CLASS);n.flags=this.flags;const r=new us;let i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&V.CLASS_NL)===0&&r.appendRange(F.CODES[`
`],F.CODES[`
`]));let o=!0;for(;!e.more()||e.peek()!==F.CODES["]"]||o;){if(e.more()&&e.lookingAt("-")&&(this.flags&V.PERL_X)===0&&!o){const B=e.rest();if(B==="-"||!B.startsWith("-]"))throw e.rewindTo(t),new ge($.ERR_INVALID_CHAR_RANGE,e.rest())}o=!1;const l=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,r))continue;e.rewindTo(l)}if(this.parseUnicodeClass(e,r)||this.parsePerlClassEscape(e,r))continue;e.rewindTo(l);const u=$.parseClassChar(e,t);let c=u;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(c=$.parseClassChar(e,t),c<u)throw new ge($.ERR_INVALID_CHAR_RANGE,e.from(l))}(this.flags&V.FOLD_CASE)===0?r.appendRange(u,c):r.appendFoldedRange(u,c)}e.skip(1),r.cleanClass(),i<0&&r.negateClass(),n.runes=r.toArray(),this.push(n)}},rD=class Bs{static initTest(e){const t=Bs.compile(e),n=new Bs(t.expr,t.prog,t.numSubexp,t.longest);return n.cond=t.cond,n.prefix=t.prefix,n.prefixUTF8=t.prefixUTF8,n.prefixComplete=t.prefixComplete,n.prefixRune=t.prefixRune,n.prefilter=t.prefilter,n.namedGroups=t.namedGroups,n}static compile(e){return Bs.compileImpl(e,V.PERL,!1)}static compilePOSIX(e){return Bs.compileImpl(e,V.POSIX,!0)}static compileImpl(e,t,n){let r=sD.parse(e,t);const i=r.maxCap(),o=r.namedGroups;r=tD.simplify(r);const l=YI.build(r),u=eD.compileRegexp(r),c=new Bs(e,u,i,n);c.prefilter=l.type===ue.Type.NONE?null:l;const[B,f]=u.prefix();return c.prefixComplete=B,c.prefix=f,c.prefixUTF8=J.stringToUtf8ByteArray(c.prefix),c.prefix.length>0&&(c.prefixRune=c.prefix.codePointAt(0)),c.namedGroups=o,c}static match(e,t){return Bs.compile(e).match(t)}constructor(e,t,n=0,r=0){this.expr=e,this.prog=t,this.numSubexp=n,this.longest=r,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=td.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new tm(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,n,r){if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return null;let i=-1,o=-1;const l=e.prefixLength(this);if(n===V.UNANCHORED){const u=e.index(this,t);if(u<0)return null;i=t+u,o=i+l}else if(n===V.ANCHOR_BOTH){if(e.endPos()!==l||e.index(this,0)!==0)return null;i=0,o=l}else if(n===V.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,o=l}if(i<0)return null;if(r>0){const u=new Int32Array(r).fill(-1);return u[0]=i,u[1]=o,Array.from(u)}return[]}createLookbehindState(){return this.prog.numLb>0?new VI(this.prog):null}executeEngine(e,t,n,r,i=null){if(this.prefixComplete&&(r===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,n,r);if(this.prefilter!==null&&n===V.UNANCHORED&&!this.prefilter.eval(e,t))return null;if(this.onepass!==null)return td.execute(this,e,t,n,r);if(r>0)return this.prog.numLb===0&&e.endPos()<=Eo.maxBitStateLen(this.prog)?Eo.execute(this,e,t,n,r):this.doExecuteNFA(e,t,n,r,i);if(this.prog.numLb===0){const o=this.dfa.match(e,t,n);if(o!==null)return o?[]:null;if(e.endPos()<=Eo.maxBitStateLen(this.prog))return Eo.execute(this,e,t,n,r)}return this.doExecuteNFA(e,t,n,r,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,n,r,i=null){let o=this.get();o||(o=GI.fromRE2(this)),o.init(r);const l=o.match(e,t,n,i)?o.submatches():null;return this.put(o),l}match(e){return this.executeEngine(Ie.fromUTF16(e),0,V.UNANCHORED,0)!==null}matchWithGroup(e,t,n,r,i,o=null){return e instanceof Is||(J.isByteArray(e)?e=ps.utf8(e):e=ps.utf16(e)),this.matchMachineInput(e,t,n,r,i,o)}matchMachineInput(e,t,n,r,i,o=null){if(t>n)return[!1,null];const l=e.isUTF16Encoding()?Ie.fromUTF16(e.asCharSequence(),0,n):Ie.fromUTF8(e.asBytes(),0,n),u=this.executeEngine(l,t,r,2*i,o);return u===null?[!1,null]:[!0,u]}matchUTF8(e){return this.executeEngine(Ie.fromUTF8(e),0,V.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,n){let r=0,i=0,o="";const l=Ie.fromUTF16(e),u=this.createLookbehindState();let c=0;for(;i<=e.length;){const B=this.executeEngine(l,i,V.UNANCHORED,2,u);if(B===null||B.length===0)break;o+=e.substring(r,B[0]),(B[1]>r||B[0]===0)&&(o+=t(e.substring(B[0],B[1])),c++),r=B[1];const f=l.step(i)&7;if(i+f>B[1]?i+=f:i+1>B[1]?i++:i=B[1],c>=n)break}return o+=e.substring(r),o}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let n=new Array(t).fill(-1);for(let r=0;r<e.length;r++)n[r]=e[r];e=n}return e}allMatches(e,t,n=r=>r){let r=[];const i=e.endPos();t<0&&(t=i+1);let o=0,l=0,u=-1;const c=this.createLookbehindState();for(;l<t&&o<=i;){const B=this.executeEngine(e,o,V.UNANCHORED,this.prog.numCap,c);if(B===null||B.length===0)break;let f=!0;if(B[1]===o){B[0]===u&&(f=!1);const g=e.step(o);g<0?o=i+1:o+=g&7}else o=B[1];u=B[1],f&&(r.push(n(this.pad(B))),l++)}return r}findUTF8(e){const t=this.executeEngine(Ie.fromUTF8(e),0,V.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){const t=this.executeEngine(Ie.fromUTF8(e),0,V.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){const t=this.executeEngine(Ie.fromUTF16(e),0,V.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(Ie.fromUTF16(e),0,V.UNANCHORED,2)}findUTF8Submatch(e){const t=this.executeEngine(Ie.fromUTF8(e),0,V.UNANCHORED,this.prog.numCap);if(t===null)return null;const n=new Array(1+this.numSubexp).fill(null);for(let r=0;r<n.length;r++)2*r<t.length&&t[2*r]>=0&&(n[r]=e.slice(t[2*r],t[2*r+1]));return n}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(Ie.fromUTF8(e),0,V.UNANCHORED,this.prog.numCap))}findSubmatch(e){const t=this.executeEngine(Ie.fromUTF16(e),0,V.UNANCHORED,this.prog.numCap);if(t===null)return null;const n=new Array(1+this.numSubexp).fill(null);for(let r=0;r<n.length;r++)2*r<t.length&&t[2*r]>=0&&(n[r]=e.substring(t[2*r],t[2*r+1]));return n}findSubmatchIndex(e){return this.pad(this.executeEngine(Ie.fromUTF16(e),0,V.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){const n=this.allMatches(Ie.fromUTF8(e),t,r=>e.slice(r[0],r[1]));return n.length===0?null:n}findAllUTF8Index(e,t){const n=this.allMatches(Ie.fromUTF8(e),t,r=>r.slice(0,2));return n.length===0?null:n}findAll(e,t){const n=this.allMatches(Ie.fromUTF16(e),t,r=>e.substring(r[0],r[1]));return n.length===0?null:n}findAllIndex(e,t){const n=this.allMatches(Ie.fromUTF16(e),t,r=>r.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(e,t){const n=this.allMatches(Ie.fromUTF8(e),t,r=>{let i=new Array(r.length/2|0).fill(null);for(let o=0;o<i.length;o++)r[2*o]>=0&&(i[o]=e.slice(r[2*o],r[2*o+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(e,t){const n=this.allMatches(Ie.fromUTF8(e),t);return n.length===0?null:n}findAllSubmatch(e,t){const n=this.allMatches(Ie.fromUTF16(e),t,r=>{let i=new Array(r.length/2|0).fill(null);for(let o=0;o<i.length;o++)r[2*o]>=0&&(i[o]=e.substring(r[2*o],r[2*o+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(e,t){const n=this.allMatches(Ie.fromUTF16(e),t);return n.length===0?null:n}};const rm=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],iD=s=>{const e=[];let t=0;for(const[n,r]of s)n>t&&e.push([t,n-1]),t=r+1;return t<=q.MAX_RUNE&&e.push([t,q.MAX_RUNE]),e},Go=s=>`\\x{${s.toString(16).toUpperCase()}}`,im=s=>s.map(([e,t])=>e===t?Go(e):`${Go(e)}-${Go(t)}`).join(""),Id=im(rm),oD=im(iD(rm)),aD="[^\\n\\r\\x{2028}\\x{2029}]",lD="unsupported named backreference",Dd="unsupported class set syntax of the v flag";var uD=class an{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let n=t+2;n<t+6;n++)if(!an.isHexadecimal(e[n]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,n){let r=n,i=!0;for(let o=t;o<e.length;o++){const l=e[o];if(l===":")return r;if(l==="-"&&i)i=!1;else if(l==="s")r=i;else if(l!=="i"&&l!=="m")break}return n}static translate(e){let t="",n=!1,r=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),n=!0,r=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),typeof e!="string")return e;let o="",l=!1,u=e.length;u===0&&(o="(?:)",l=!0);let c=!1,B=0;const f=[];let g=!1,w=null,p=0;for(;p<u;){let O=e[p];if(O==="\\"){if(p+1<u)switch(O=e[p+1],O){case"\\":o+="\\\\",p+=2;continue;case"c":if(p+2<u){let G=e[p+2].charCodeAt(0);if(G>=65&&G<=90||G>=97&&G<=122){let Y=G%32;o+="\\x",o+=(Y>>4).toString(16).toUpperCase(),o+=(Y&15).toString(16).toUpperCase(),p+=3,l=!0;continue}}o+="c",p+=2,l=!0;continue;case"u":if(p+2<u)if(e[p+2]==="{"){let G=p+3,Y=!1,Ee=!1;for(;G<u;){const me=e[G];if(me==="}"){Ee=!0;break}if(!an.isHexadecimal(me))break;Y=!0,G++}if(Ee&&Y){o+="\\x",p+=2,l=!0;continue}}else{const G=an.unicodeEscapeAt(e,p);if(G>=0){const Y=G>=55296&&G<=56319?an.unicodeEscapeAt(e,p+6):-1;Y>=56320&&Y<=57343?(o+=Go((G-55296<<10)+(Y-56320)+65536),p+=12):(o+="\\x{"+e.substring(p+2,p+6)+"}",p+=6),l=!0;continue}}o+="u",p+=2,l=!0;continue;case"x":{let G=!1;if(p+2<u&&e[p+2]==="{"){let Y=p+3,Ee=!1,me=!1;for(;Y<u;){const v=e[Y];if(v==="}"){me=!0;break}if(!an.isHexadecimal(v))break;Ee=!0,Y++}me&&Ee&&(G=!0)}else p+3<u&&an.isHexadecimal(e[p+2])&&an.isHexadecimal(e[p+3])&&(G=!0);G?(o+="\\x",p+=2):(o+="x",p+=2,l=!0);continue}case"s":case"S":{c?(o+=O==="s"?Id:oD,p+=2,e[p]==="-"&&!i&&(o+="\\-",p+=1)):(o+=(O==="s"?"[":"[^")+Id+"]",p+=2),l=!0;continue}case"k":if(!c&&w===null){const G=e[p+2]==="<"?e.indexOf(">",p+3):-1;w=G<0?"\\k":e.substring(p,G+1)}o+="k",p+=2,l=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":o+="\\"+O,p+=2;continue;default:{if(O==="q"&&c&&i)throw new ge(Dd,e.substring(B));let G=e.codePointAt(p+1);if(G>=48&&G<=57||G>=65&&G<=90||G>=97&&G<=122){let Y=J.charCount(G);o+=e.substring(p+1,p+1+Y),p+=Y+1,l=!0}else{o+="\\";let Y=J.charCount(G);o+=e.substring(p+1,p+1+Y),p+=Y+1}continue}}}else if(O==="/"){o+="\\/",p+=1,l=!0;continue}else if(O==="."&&!c&&n&&!r){o+=aD,p+=1,l=!0;continue}else{if(c&&i&&(O==="["||(O==="-"||O==="&")&&e[p+1]===O))throw new ge(Dd,e.substring(B));if(c&&O==="-"&&e[p+1]==="\\"&&(e[p+2]==="s"||e[p+2]==="S")){o+="\\-",p+=1,l=!0;continue}else if(O==="["){if(!c&&e[p+1]==="]"){o+="[^\\x00-\\x{10FFFF}]",p+=2,l=!0;continue}if(!c&&e[p+1]==="^"&&e[p+2]==="]"){o+="[\\x00-\\x{10FFFF}]",p+=3,l=!0;continue}c||(B=p),c=!0}else if(O==="]")c=!1;else if(!c&&O==="("){if(f.push(r),e[p+1]==="?"){if(e[p+2]==="<"&&p+3<u&&!"=!>)".includes(e[p+3])){g=!0,o+="(?P<",p+=3,l=!0;continue}r=an.dotAllInGroup(e,p+2,r)}}else!c&&O===")"&&f.length>0&&(r=f.pop())}let H=e.codePointAt(p),W=J.charCount(H);o+=e.substring(p,p+W),p+=W}if(g&&w!==null)throw new ge(lD,w);const S=l?o:e;return t.length>0?`(?${t})${S}`:S}};const bd=(s,e)=>{const t=s.matchArray();return t.index=s.start(0),t.input=e,t.groups=s.namedGroupsObject(),t};var hc=class qt{static CASE_INSENSITIVE=Ls.CASE_INSENSITIVE;static DOTALL=Ls.DOTALL;static MULTILINE=Ls.MULTILINE;static DISABLE_UNICODE_GROUPS=Ls.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=Ls.LONGEST_MATCH;static LOOKBEHINDS=Ls.LOOKBEHINDS;static quote(e){return J.quoteMeta(e)}static quoteReplacement(e,t=!1){return QB.quoteReplacement(e,t)}static translateRegExp(e){return uD.translate(e)}static compile(e,t=0){J.checkPattern(e),J.checkFlags(t);let n=e;(t&qt.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(t&qt.DOTALL)!==0&&(n=`(?s)${n}`),(t&qt.MULTILINE)!==0&&(n=`(?m)${n}`);let r=V.PERL;(t&qt.DISABLE_UNICODE_GROUPS)!==0&&(r&=-129),(t&qt.LOOKBEHINDS)!==0&&(r|=V.LOOKBEHIND);const i=new qt(e,t);return i.re2Input=rD.compileImpl(n,r,(t&qt.LONGEST_MATCH)!==0),i}static matches(e,t){return qt.compile(e).testExact(t)}static initTest(e,t,n){if(e==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");const r=new qt(e,t);return r.re2Input=n,r}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return J.isByteArray(e)&&(e=ps.utf8(e)),new QB(this,e)}test(e){return J.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){const t=J.isByteArray(e)?Ie.fromUTF8(e):Ie.fromUTF16(e);return this.re2Input.executeEngine(t,0,V.ANCHOR_BOTH,0)!==null}exec(e){const t=this.matcher(e);return t.find()?bd(t,e):null}split(e,t=0){const n=this.matcher(e),r=[];let i=0,o=0;for(;n.find();){if(o===0&&n.end()===0){o=n.end();continue}if(t>0&&r.length===t-1)break;if(o===n.start()){if(t===0){i+=1,o=n.end();continue}}else for(;i>0;)r.push(""),i-=1;r.push(n.substring(o,n.start())),o=n.end()}if(t===0&&o!==n.inputLength()){for(;i>0;)r.push(""),i-=1;r.push(n.substring(o,n.inputLength()))}return(t!==0||r.length===0&&!(o===n.inputLength()&&o>0))&&r.push(n.substring(o,n.inputLength())),r}*matchAll(e){const t=this.matcher(e);for(;t.find();)yield bd(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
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
 */let Cr="13.5.0";function cD(s){Cr=s}/**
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
 */const Ds=new Qu("@firebase/firestore");function Js(){return Ds.logLevel}function K(s,...e){if(Ds.logLevel<=Be.DEBUG){const t=e.map(Bc);Ds.debug(`Firestore (${Cr}): ${s}`,...t)}}function wn(s,...e){if(Ds.logLevel<=Be.ERROR){const t=e.map(Bc);Ds.error(`Firestore (${Cr}): ${s}`,...t)}}function Gt(s,...e){if(Ds.logLevel<=Be.WARN){const t=e.map(Bc);Ds.warn(`Firestore (${Cr}): ${s}`,...t)}}function Bc(s){if(typeof s=="string")return s;try{return(function(t){return JSON.stringify(t)})(s)}catch{return s}}/**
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
 */function ee(s,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,om(s,n,t)}function om(s,e,t){let n=`FIRESTORE (${Cr}) INTERNAL ASSERTION FAILED: ${e} (ID: ${s.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw wn(n),new Error(n)}function Q(s,e,t,n){let r="Unexpected state";typeof t=="string"?r=t:n=t,s||om(e,r,n)}function oe(s,e){return s}/**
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
 */function hD(s){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(s);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<s;n++)t[n]=Math.floor(256*Math.random());return t}/**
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
 */class dc{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let n="";for(;n.length<20;){const r=hD(40);for(let i=0;i<r.length;++i)n.length<20&&r[i]<t&&(n+=e.charAt(r[i]%62))}return n}}function ce(s,e){return s<e?-1:s>e?1:0}function mi(s,e){const t=Math.min(s.length,e.length);for(let n=0;n<t;n++){const r=s.charAt(n),i=e.charAt(n);if(r!==i)return ql(r)===ql(i)?ce(r,i):ql(r)?1:-1}return ce(s.length,e.length)}const BD=55296,dD=57343;function ql(s){const e=s.charCodeAt(0);return e>=BD&&e<=dD}function lr(s,e,t){return s.length===e.length&&s.every((n,r)=>t(n,e[r]))}/**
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
 */class Te{constructor(e,t){this.comparator=e,this.root=t||We.EMPTY}insert(e,t){return new Te(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,We.BLACK,null,null))}remove(e){return new Te(this.comparator,this.root.remove(e,this.comparator).copy(null,null,We.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return t+n.left.size;r<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){const e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Io(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Io(this.root,e,this.comparator,!1)}getReverseIterator(){return new Io(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Io(this.root,e,this.comparator,!0)}}class Io{constructor(e,t,n,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class We{constructor(e,t,n,r,i){this.key=e,this.value=t,this.color=n??We.RED,this.left=r??We.EMPTY,this.right=i??We.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,r,i){return new We(e??this.key,t??this.value,n??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let r=this;const i=n(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,t,n),null):i===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,n)),r.fixUp()}removeMin(){if(this.left.isEmpty())return We.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),t(e,r.key)===0){if(r.right.isEmpty())return We.EMPTY;n=r.right.min(),r=r.copy(n.key,n.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,We.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,We.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ee(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ee(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw ee(27949);return e+(this.isRed()?0:1)}}We.EMPTY=null,We.RED=!0,We.BLACK=!1;We.EMPTY=new class{constructor(){this.size=0}get key(){throw ee(57766)}get value(){throw ee(16141)}get color(){throw ee(16727)}get left(){throw ee(29726)}get right(){throw ee(36894)}copy(e,t,n,r,i){return this}insert(e,t,n){return new We(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class Pe{constructor(e){this.comparator=e,this.data=new Te(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){const n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){const r=n.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Td(this.data.getIterator())}getIteratorFrom(e){return new Td(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof Pe)||this.size!==e.size)return!1;const t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){const r=t.getNext().key,i=n.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(t=>{e.push(t)}),e}toString(){const e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){const t=new Pe(this.comparator);return t.data=e,t}}class Td{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */const M={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class z extends In{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */const Wt="__name__";class Kt{constructor(e,t,n){t===void 0?t=0:t>e.length&&ee(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&ee(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return Kt.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Kt?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const n=Math.min(e.length,t.length);for(let r=0;r<n;r++){const i=Kt.compareSegments(e.get(r),t.get(r));if(i!==0)return i}return ce(e.length,t.length)}static compareSegments(e,t){const n=Kt.isNumericId(e),r=Kt.isNumericId(t);return n&&!r?-1:!n&&r?1:n&&r?Kt.extractNumericId(e).compare(Kt.extractNumericId(t)):mi(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Gn.fromString(e.substring(4,e.length-2))}}class pe extends Kt{construct(e,t,n){return new pe(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const n of e){if(n.indexOf("//")>=0)throw new z(M.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(r=>r.length>0))}return new pe(t)}static emptyPath(){return new pe([])}}const fD=/^[_a-zA-Z][_a-zA-Z0-9]*$/;let bt=class js extends Kt{construct(e,t,n){return new js(e,t,n)}static isValidIdentifier(e){return fD.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),js.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Wt}static keyField(){return new js([Wt])}static fromServerFormat(e){const t=[];let n="",r=0;const i=()=>{if(n.length===0)throw new z(M.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""};let o=!1;for(;r<e.length;){const l=e[r];if(l==="\\"){if(r+1===e.length)throw new z(M.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[r+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new z(M.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=u,r+=2}else l==="`"?(o=!o,r++):l!=="."||o?(n+=l,r++):(i(),r++)}if(i(),o)throw new z(M.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new js(t)}static emptyPath(){return new js([])}};/**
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
 */class It{constructor(e){this.fields=e,e.sort(bt.comparator)}static empty(){return new It([])}unionWith(e){let t=new Pe(bt.comparator);for(const n of this.fields)t=t.add(n);for(const n of e)t=t.add(n);return new It(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return lr(this.fields,e.fields,(t,n)=>t.isEqual(n))}}/**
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
 */function bs(s){let e=0;for(const t in s)Object.prototype.hasOwnProperty.call(s,t)&&e++;return e}function es(s,e){for(const t in s)Object.prototype.hasOwnProperty.call(s,t)&&e(t,s[t])}function pD(s,e){const t=[];for(const n in s)Object.prototype.hasOwnProperty.call(s,n)&&t.push(e(s[n],n,s));return t}function am(s){for(const e in s)if(Object.prototype.hasOwnProperty.call(s,e))return!1;return!0}/**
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
 */class Z{constructor(e){this.path=e}static fromPath(e){return new Z(pe.fromString(e))}static fromName(e){return new Z(pe.fromString(e).popFirst(5))}static empty(){return new Z(pe.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&pe.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return pe.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new Z(new pe(e.slice()))}}/**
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
 */function lm(s,e,t){if(!t)throw new z(M.INVALID_ARGUMENT,`Function ${s}() cannot be called with an empty ${e}.`)}function mD(s,e,t,n){if(e===!0&&n===!0)throw new z(M.INVALID_ARGUMENT,`${s} and ${t} cannot be used together.`)}function vd(s){if(!Z.isDocumentKey(s))throw new z(M.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${s} has ${s.length}.`)}function Ad(s){if(Z.isDocumentKey(s))throw new z(M.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${s} has ${s.length}.`)}function Ji(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)}function fc(s){if(s===void 0)return"undefined";if(s===null)return"null";if(typeof s=="string")return s.length>20&&(s=`${s.substring(0,20)}...`),JSON.stringify(s);if(typeof s=="number"||typeof s=="boolean")return""+s;if(typeof s=="object"){if(s instanceof Array)return"an array";{const e=(function(n){return n.constructor?n.constructor.name:null})(s);return e?`a custom ${e} object`:"an object"}}return typeof s=="function"?"a function":ee(12329,{type:typeof s})}function ia(s,e){if("_delegate"in s&&(s=s._delegate),!(s instanceof e)){if(e.name===s.constructor.name)throw new z(M.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=fc(s);throw new z(M.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return s}/**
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
 */function Re(s,e){const t={typeString:s};return e&&(t.value=e),t}function ji(s,e){if(!Ji(s))throw new z(M.INVALID_ARGUMENT,"JSON must be an object");let t;for(const n in e)if(e[n]){const r=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0,o=e[n].optional;if(!(n in s)){if(o)continue;t=`JSON missing required field: '${n}'`;break}const l=s[n];if(r&&typeof l!==r){t=`JSON field '${n}' must be a ${r}.`;break}if(i!==void 0&&l!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new z(M.INVALID_ARGUMENT,t);return!0}/**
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
 */const Sd=-62135596800,Rd=1e6;class Ce{static now(){return Ce.fromMillis(Date.now())}static fromDate(e){return Ce.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*Rd);return new Ce(t,n)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new z(M.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return Ce._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{const r=e%1000000000n;r===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(r+1000000000n))}return new Ce(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new z(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new z(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Sd)throw new z(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new z(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Rd}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new z(M.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");const e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?ce(this.nanoseconds,e.nanoseconds):ce(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Ce._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ji(e,Ce._jsonSchema))return new Ce(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Sd;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Ce._jsonSchemaVersion="firestore/timestamp/1.0",Ce._jsonSchema={type:Re("string",Ce._jsonSchemaVersion),seconds:Re("number"),nanoseconds:Re("number")};/**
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
 */class um extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class ve{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(r){try{return atob(r)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new um("Invalid base64 string: "+i):i}})(e);return new ve(t)}static fromUint8Array(e){const t=(function(r){let i="";for(let o=0;o<r.length;++o)i+=String.fromCharCode(r[o]);return i})(e);return new ve(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ce(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}ve.EMPTY_BYTE_STRING=new ve("");const gD=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function qn(s){if(Q(!!s,39018),typeof s=="string"){let e=0;const t=gD.exec(s);if(Q(!!t,46558,{timestamp:s}),t[1]){let r=t[1];r=(r+"000000000").substr(0,9),e=Number(r)}const n=new Date(s);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:Se(s.seconds),nanos:Se(s.nanos)}}function Se(s){return typeof s=="number"?s:typeof s=="string"?Number(s):0}function Ts(s){return typeof s=="string"?ve.fromBase64String(s):ve.fromUint8Array(s)}/**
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
 */const cm="server_timestamp",hm="__type__",Bm="__previous_value__",dm="__local_write_time__";function pc(s){return(s?.mapValue?.fields||{})[hm]?.stringValue===cm}function qi(s){const e=s.mapValue.fields[Bm];return pc(e)?qi(e):e}function ur(s){const e=qn(s.mapValue.fields[dm].timestampValue);return new Ce(e.seconds,e.nanos)}/**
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
 */class CD{constructor(e,t,n,r,i,o,l,u,c,B,f,g,w){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=r,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=l,this.longPollingOptions=u,this.useFetchStreams=c,this.isUsingEmulator=B,this.apiKey=f,this._customHeaders=g,this.grpcFlowControlWindow=w}}const oa="(default)";class gi{constructor(e,t){this.projectId=e,this.database=t||oa}static empty(){return new gi("","")}get isDefaultDatabase(){return this.database===oa}isEqual(e){return e instanceof gi&&e.projectId===this.projectId&&e.database===this.database}}function yD(s,e){if(!Object.prototype.hasOwnProperty.apply(s.options,["projectId"]))throw new z(M.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new gi(s.options.projectId,e)}/**
 * Copyright 2021 M.Vokhmentsev
 *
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
 */class te{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let n=new te;return n.parse(e,t),n}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let n=this.I,r=this.V(e,n);if(r==0&&this.isEmpty(n)||(t+=r)<te.m)return;if(t>te.p)return void(this.exponent=Number(te.S));let i=this.v(t,n);this.D(t,i,n)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let n=0;for(;n<e.length&&e[n]==0;)n+=1;if(n==e.length)return 0;let r=-n;if(e.length-n>te.C){let i=e[te.C]>=5,o=new Array(te.C).fill(0);for(let l=0;l<te.C;l++)o[l]=e[l+n];i&&(r+=this.F(o)),e=o,n=0}for(let i=e.length-1;i>=n;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return r}O(e){let t=e.length;for(let n=0;n<t;n++){let r=e[n]%10n;e[n]=e[n]/10n,n+1<t&&(e[n+1]+=r<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let n=t[0]<<31n|t[1]>>1n,r=Number(n)/te.M;return Math.floor(Number(e)*te.N+this.log2(r))}log2(e){return te.B*Math.log(e)}D(e,t,n){let r=this.h;this.L(-t,r);let i=this.R;this.$(n,r,i),this.U(i),BigInt(r[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=te.q)<=0||(t+=this.K(i),BigInt(t)>=te.S?this.exponent=Number(te.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(te.G[0],t);let n=te.G;e<0&&(e=-e,n=te.j);let r=te.H,i=32,o=!0;for(;e>0;)e>=r&&(o?(this.W(n[i],t),o=!1):this.J(t,n[i],t),e-=r),i-=1,r*=.5}W(e,t){for(let n=0;n<t.length;n++)t[n]=e[n]}J(e,t,n){this.Y(e,t,this.R);let r=this.Z(this.R);this.X(this.R,n),n[0]=e[0]+t[0]+BigInt(r)}Y(e,t,n){for(let r=0;r<n.length;r++)n[r]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let r=5;r>=0;r--)for(let i=5;i>=0;i--){let o=this.T[r]*this.P[i];n[i+r+1]=n[i+r+1]+(o&te.te)&0xffffffffffffffffn,n[i+r]=n[i+r]+(o>>32n)&0xffffffffffffffffn}for(let r=11;r>=1;r--)n[r-1]=n[r-1]+(n[r]>>32n)&0xffffffffffffffffn,n[r]&=te.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,n){for(let o=0;o<n.length;o++)n[o]=0n;let r=this.P;this.ee(t,r);let i=e.length;for(let o=i-1;o>=0;o--)for(let l=i-1;l>=0;l--){let u=e[o]*r[l];n[l+o+1]=n[l+o+1]+(u&te.te)&0xffffffffffffffffn,n[l+o]=n[l+o]+(u>>32n)&0xffffffffffffffffn}for(let o=11;o>=1;o--)n[o-1]=n[o-1]+(n[o]>>32n)&0xffffffffffffffffn,n[o]&=te.te}U(e){let t=e.length-1;e[0]&=te.te,e[t]*=10n;for(let n=t-1;n>=0;n--)e[n]=10n*e[n]+(e[n+1]>>32n)&0xffffffffffffffffn,e[n+1]&=te.te}k(e){let t=31-te.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&te._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&te.te,t[2]=e[2]>>32n,t[3]=e[2]&te.te,t[4]=e[3]>>32n,t[5]=e[3]&te.te}ie(e,t){let n=e.length-1,r=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let o=n+1-1;o>=1;o--)e[o]=e[o]>>i|e[o-1]<<r&te.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>r);for(let o=1;o<n;o++)e[o]=0xffffffffffffffffn&(e[o]<<i&te.te|e[o+1]>>r);e[n]=e[n]<<i&te.te}}se(e,t,n){let r=t;e[r]=e[r]+n&0xffffffffffffffffn;for(let i=r+1-1;i>=1&&(e[i]&te._e)!=0n;i--)e[i]&=te.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}}/**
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
 */var He,Ws,bu,Ho,Uo,Zr;te.C=59,te.p=646456993,te.m=-646457032,te.M=0xccccccccccccd00,te.oe=0x8000000000000000n,te.H=2147483648,te.te=0x00000000ffffffffn,te._e=0xffffffff00000000n,te.N=Math.log(10)/Math.log(2),te.B=1/Math.log(2),te.q=2147483647,te.S=0xffffffffn,te.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],te.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];class X{constructor(e,t,n,r){this.negative=e,this.ae=t,this.u=n,this.l=r}exponent(){return this.ae-te.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===ze(X,He,"f",Ws)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===ze(X,He,"f",Ws)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,n;if(this.negative){if(!e.negative)return-1;t=1,n=-1}else{if(e.negative)return 1;t=-1,n=1}return this.ae<e.ae?t:this.ae>e.ae?n:this.u<e.u?t:this.u>e.u?n:this.l<e.l?t:this.l>e.l?n:0}debug(){return(this.negative?"+":"-")+ze(X,He,"m",bu).call(X,this.u)+ze(X,He,"m",bu).call(X,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return X.NaN;if(!isFinite(e))return e<0?X.le:X.Ee;if(e===0)return Math.sign(1/e)>0?X.he:X.Te;const t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);const n=t.getBigUint64(0);let r=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){const o=te.re(r);r=o<63?r<<BigInt(o+1):0n,i=-o}return new X(e<0,ze(X,He,"m",Zr).call(X,i-1023),r,0n)}static fromString(e){if(e==="NaN")return X.NaN;if(e==="-Infinity")return X.le;if(e==="Infinity"||e==="+Infinity")return X.Ee;const t=new Array(e.length).fill(0);let n=0,r=0,i=0,o=!1;for(e[n]==="-"?(o=!0,n++):e[n]==="+"&&n++;ze(X,He,"m",Ho).call(X,e,n);)t[r++]=ze(X,He,"m",Uo).call(X,e,n++);if(e[n]==="."){const u=++n;for(;ze(X,He,"m",Ho).call(X,e,n);)t[r++]=ze(X,He,"m",Uo).call(X,e,n++);i=u-n}if(e[n]==="e"||e[n]==="E"){let u=0;n++;let c=1;e[n]==="-"?(c=-1,n++):e[n]==="+"&&n++;const B=n;for(;ze(X,He,"m",Ho).call(X,e,n);)if(u=10*u+ze(X,He,"m",Uo).call(X,e,n++),n-B>9)throw new Error("Exponent too large "+e);if(n===B)throw new Error("Invalid number "+e);i+=u*c}if(r===0||n!==e.length)throw new Error("Invalid number "+e);const l=te.A(t.slice(0,r),i);return new X(o,l.exponent,l.u,l.l)}}He=X,bu=function(e){return e.toString(16).padStart(16,"0")},Ho=function(e,t){const n=e.codePointAt(t);return n!==void 0&&n>=48&&n<=57},Uo=function(e,t){return e.codePointAt(t)-48},Zr=function(e){return e+te.q},Ws={value:Number(te.S)},X.he=new X(!1,0,0n,0n),X.Te=new X(!0,0,0n,0n),X.NaN=new X(!1,ze(X,He,"f",Ws),1n<<63n,0n),X.le=new X(!0,ze(X,He,"f",Ws),0n,0n),X.Ee=new X(!1,ze(X,He,"f",Ws),0n,0n),new X(!0,ze(X,He,"m",Zr).call(X,63),0n,0n),new X(!1,ze(X,He,"m",Zr).call(X,0),0n,0n),new X(!0,ze(X,He,"m",Zr).call(X,0),0n,0n);/**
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
 */const mc=-1;function Pa(s){return s==null}function Ci(s){return s===0&&1/s==-1/0}function wD(s){return typeof s=="number"&&Number.isInteger(s)&&!Ci(s)&&s<=Number.MAX_SAFE_INTEGER&&s>=Number.MIN_SAFE_INTEGER}function fm(s){return typeof s=="string"}/**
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
 */const gc="__type__",Cc="__vector__",yi="value",ED="server_timestamp",pm="__min__",yc="__max__",Fn="__regex__",aa="pattern",la="options",wi="__oid__",ks="__int__",Kn="__decimal128__",ms="__request_timestamp__",ua="seconds",ca="increment",Na="__binary__",cr={nullValue:"NULL_VALUE"},Do={mapValue:{}};var we,At;(At=we||(we={})).Pe="regexValue",At.Ie="bsonObjectIdValue",At.Re="int32Value",At.Ae="decimal128Value",At.Ve="bsonTimestampValue",At.de="bsonBinaryValue",At.fe="minKeyValue",At.me="maxKeyValue",At.pe="maxValue",At.ge="vectorValue",At.ye="serverTimestampValue",At.we="regularMapValue";const kd={[Cc]:we.ge,[yc]:we.pe,[ED]:we.ye},mm={[Fn]:we.Pe,[wi]:we.Ie,[ks]:we.Re,[Kn]:we.Ae,[ms]:we.Ve,[Na]:we.de,[pm]:we.fe,[yc]:we.me},_D=new Set(Object.values(mm)),gt={booleanValue:!0},Je={booleanValue:!1};function Ne(s){if("nullValue"in s)return 0;if("booleanValue"in s)return 2;if("integerValue"in s||"doubleValue"in s)return 3;if("timestampValue"in s)return 4;if("stringValue"in s)return 7;if("bytesValue"in s)return 8;if("referenceValue"in s)return 9;if("geoPointValue"in s)return 11;if("arrayValue"in s)return 13;if(!("mapValue"in s))return ee(28295,{value:s});switch(Im(s)){case we.ye:return 6;case we.pe:return 9007199254740991;case we.ge:return 14;case we.Pe:return 12;case we.Ie:return 10;case we.Re:case we.Ae:return 3;case we.Ve:return 5;case we.de:return 8;case we.fe:return 1;case we.me:return 16;default:return 15}}function Ot(s,e,t){if(s===e)return!0;const n=Ne(s);if(n!==Ne(e))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return s.booleanValue===e.booleanValue;case 6:return ur(s).isEqual(ur(e));case 4:return(function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;const l=qn(i.timestampValue),u=qn(o.timestampValue);return l.seconds===u.seconds&&l.nanos===u.nanos})(s,e);case 7:return s.stringValue===e.stringValue;case 8:return(function(i,o){return wm(i,o)===0})(s,e);case 9:return s.referenceValue===e.referenceValue;case 11:return(function(i,o){return Se(i.geoPointValue.latitude)===Se(o.geoPointValue.latitude)&&Se(i.geoPointValue.longitude)===Se(o.geoPointValue.longitude)})(s,e);case 3:return(function(i,o,l){if(xt(i)&&xt(o))return Cm(i,o)===0;if("integerValue"in i&&"integerValue"in o||zn(i)&&zn(o))return _i(i)===_i(o);let u,c;if("doubleValue"in i&&"doubleValue"in o)u=Se(i.doubleValue),c=Se(o.doubleValue);else{if(!l?.be)return!1;u=Se(i.integerValue??i.doubleValue),c=Se(o.integerValue??o.doubleValue)}return u===c?!!l?.Se||Ci(u)===Ci(c):!!(l===void 0||l.xe)&&isNaN(u)&&isNaN(c)})(s,e,t);case 13:return lr(s.arrayValue.values||[],e.arrayValue.values||[],(r,i)=>Ot(r,i,t));case 14:case 15:return(function(i,o,l){const u=i.mapValue.fields||{},c=o.mapValue.fields||{};if(bs(u)!==bs(c))return!1;for(const B in u)if(u.hasOwnProperty(B)&&(c[B]===void 0||!Ot(u[B],c[B],l)))return!1;return!0})(s,e,t);case 5:return ym(s,e)===0;case 12:return Em(s,e)===0;case 10:return _m(s,e)===0;default:return ee(52216,{left:s})}}function Ei(s,e){return(s.values||[]).find(t=>Ot(t,e))!==void 0}function Ct(s,e){if(s===e)return 0;const t=Ne(s),n=Ne(e);if(t!==n)return ce(t,n);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return ce(s.booleanValue,e.booleanValue);case 3:return Ii(s,e);case 4:return Nd(s.timestampValue,e.timestampValue);case 6:return Nd(ur(s),ur(e));case 7:return mi(s.stringValue,e.stringValue);case 8:return wm(s,e);case 9:return(function(i,o){const l=i.split("/"),u=o.split("/");for(let c=0;c<l.length&&c<u.length;c++){const B=ce(l[c],u[c]);if(B!==0)return B}return ce(l.length,u.length)})(s.referenceValue,e.referenceValue);case 11:return(function(i,o){const l=ce(Se(i.latitude),Se(o.latitude));return l!==0?l:ce(Se(i.longitude),Se(o.longitude))})(s.geoPointValue,e.geoPointValue);case 13:return Od(s.arrayValue,e.arrayValue);case 14:return(function(i,o){const l=i.fields||{},u=o.fields||{},c=l[yi]?.arrayValue,B=u[yi]?.arrayValue,f=ce(c?.values?.length||0,B?.values?.length||0);return f!==0?f:Od(c,B)})(s.mapValue,e.mapValue);case 15:return(function(i,o){if(i===Do.mapValue&&o===Do.mapValue)return 0;if(i===Do.mapValue)return 1;if(o===Do.mapValue)return-1;const l=i.fields||{},u=Object.keys(l),c=o.fields||{},B=Object.keys(c);u.sort(),B.sort();for(let f=0;f<u.length&&f<B.length;++f){const g=mi(u[f],B[f]);if(g!==0)return g;const w=Ct(l[u[f]],c[B[f]]);if(w!==0)return w}return ce(u.length,B.length)})(s.mapValue,e.mapValue);case 5:return ym(s,e);case 12:return Em(s,e);case 10:return _m(s,e);default:throw ee(23264,{ve:t})}}function _i(s){let e;return e=zn(s)?s.mapValue.fields[ks].integerValue:s.integerValue||s.doubleValue,Se(e)}function gm(s){return s.mapValue.fields[Kn].stringValue}function Ii(s,e){if(xt(s)||xt(e))return Cm(s,e);const t=_i(s),n=_i(e);return isNaN(t)?isNaN(n)?0:-1:isNaN(n)?1:ce(t,n)}function Cm(s,e){const t=Pd(s),n=Pd(e);return t.ue()&&n.ue()?0:t.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:t.compareTo(n)}function Pd(s){return xt(s)?X.fromString(gm(s)):X.fromNumber(_i(s))}function Nd(s,e){if(typeof s=="string"&&typeof e=="string"&&s.length===e.length)return ce(s,e);const t=qn(s),n=qn(e),r=ce(t.seconds,n.seconds);return r!==0?r:ce(t.nanos,n.nanos)}function Od(s,e){const t=s.values||[],n=e.values||[];for(let r=0;r<t.length&&r<n.length;++r){const i=Ct(t[r],n[r]);if(i!==void 0&&i!==0)return i}return ce(t.length,n.length)}function ym(s,e){const t=s.mapValue.fields?.[ms].mapValue?.fields?.[ua],n=e.mapValue.fields?.[ms].mapValue?.fields?.[ua],r=s.mapValue.fields?.[ms].mapValue?.fields?.[ca],i=e.mapValue.fields?.[ms].mapValue?.fields?.[ca],o=Ii(t,n);return o!==0?o:Ii(r,i)}function xd(s){if("bytesValue"in s)return{subtype:0,bytes:Ts(s.bytesValue)};const e=s.mapValue?.fields,t=e?.[Na],n=t?.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");const r=Ts(n).toUint8Array();if(r.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");const i=r[0],o=r.slice(1);return{subtype:i,bytes:ve.fromUint8Array(o)}}function wm(s,e){const t=xd(s),n=xd(e);return t.subtype!==n.subtype?t.subtype<n.subtype?-1:1:t.bytes.compareTo(n.bytes)}function Em(s,e){const t=s.mapValue.fields,n=t?.[Fn]?.mapValue?.fields?.[aa]?.stringValue??"",r=t?.[Fn]?.mapValue?.fields?.[la]?.stringValue??"",i=e.mapValue.fields,o=i?.[Fn]?.mapValue?.fields?.[aa]?.stringValue??"",l=i?.[Fn]?.mapValue?.fields?.[la]?.stringValue??"",u=mi(n,o);return u!==0?u:ce(r,l)}function _m(s,e){return mi(s.mapValue.fields?.[wi]?.stringValue??"",e.mapValue.fields?.[wi]?.stringValue??"")}function hr(s){return Tu(s)}function Tu(s){return"nullValue"in s?"null":"booleanValue"in s?""+s.booleanValue:"integerValue"in s?""+s.integerValue:"doubleValue"in s?""+s.doubleValue:"timestampValue"in s?(function(t){const n=qn(t);return`time(${n.seconds},${n.nanos})`})(s.timestampValue):"stringValue"in s?s.stringValue:"bytesValue"in s?(function(t){return Ts(t).toBase64()})(s.bytesValue):"referenceValue"in s?(function(t){return Z.fromName(t).toString()})(s.referenceValue):"geoPointValue"in s?(function(t){return`geo(${t.latitude},${t.longitude})`})(s.geoPointValue):"arrayValue"in s?(function(t){let n="[",r=!0;for(const i of t.values||[])r?r=!1:n+=",",n+=Tu(i);return n+"]"})(s.arrayValue):"mapValue"in s?(function(t){const n=Object.keys(t.fields||{}).sort();let r="{",i=!0;for(const o of n)i?i=!1:r+=",",r+=`${o}:${Tu(t.fields[o])}`;return r+"}"})(s.mapValue):ee(61005,{value:s})}function ha(s){switch(Ne(s)){case 0:case 2:return 4;case 3:return xt(s)?16:8;case 4:case 11:return 16;case 6:const e=qi(s);return e?16+ha(e):16;case 7:return 2*s.stringValue.length;case 8:return"bytesValue"in s?Ts(s.bytesValue).approximateByteSize():Fd(s.mapValue);case 9:return s.referenceValue.length;case 13:return(function(n){return(n.values||[]).reduce((r,i)=>r+ha(i),0)})(s.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return Fd(s.mapValue);default:throw ee(13486,{value:s})}}function Fd(s){let e=0;return es(s.fields,(t,n)=>{e+=t.length+ha(n)}),e}function $t(s){return!!s&&"integerValue"in s}function Qt(s){return!!s&&"doubleValue"in s}function xt(s){if(!s.mapValue?.fields)return!1;const e=s.mapValue.fields;return bs(e)===1&&e[Kn]&&!!e[Kn].stringValue}function zn(s){if(!s.mapValue?.fields)return!1;const e=s.mapValue.fields;return bs(e)===1&&e[ks]?.integerValue!==void 0}function En(s){return $t(s)||Qt(s)||!!s&&zn(s)||!!s&&xt(s)}function Br(s){return!!s&&"arrayValue"in s}function Dt(s){return!!s&&"nullValue"in s}function je(s){return!(!Qt(s)||!isNaN(Number(s.doubleValue)))||!(!xt(s)||gm(s)!=="NaN")}function Cs(s){return!!s&&"mapValue"in s}function Im(s){if(!s.mapValue?.fields)return we.we;const e=s.mapValue.fields,t=e[gc]?.stringValue;if(t&&kd[t])return kd[t];if(bs(e)===1){const n=Object.keys(e);return mm[n[0]]??we.we}return we.we}function vu(s){return(s?.mapValue?.fields||{})[gc]?.stringValue===Cc}function Au(s){return(s?.mapValue?.fields||{})[yi]?.arrayValue}function ri(s){if(s.geoPointValue)return{geoPointValue:{...s.geoPointValue}};if(s.timestampValue&&typeof s.timestampValue=="object")return{timestampValue:{...s.timestampValue}};if(s.mapValue){const e={mapValue:{fields:{}}};return es(s.mapValue.fields,(t,n)=>e.mapValue.fields[t]=ri(n)),e}if(s.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(s.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ri(s.arrayValue.values[t]);return e}return{...s}}/**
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
 */class at{constructor(e){this.value=e}static empty(){return new at({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!Cs(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ri(t)}setAll(e){let t=bt.emptyPath(),n={},r=[];e.forEach((o,l)=>{if(!t.isImmediateParentOf(l)){const u=this.getFieldsMap(t);this.applyChanges(u,n,r),n={},r=[],t=l.popLast()}o?n[l.lastSegment()]=ri(o):r.push(l.lastSegment())});const i=this.getFieldsMap(t);this.applyChanges(i,n,r)}delete(e){const t=this.field(e.popLast());Cs(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Ot(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let r=t.mapValue.fields[e.get(n)];Cs(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,n){es(t,(r,i)=>e[r]=i);for(const r of n)delete e[r]}clone(){return new at(ri(this.value))}}function Dm(s){const e=[];return es(s.fields,(t,n)=>{const r=new bt([t]);if(Cs(n)&&!(function(o){return _D.has(Im(o))})(n)){const i=Dm(n.mapValue).fields;if(i.length===0)e.push(r);else for(const o of i)e.push(r.child(o))}else e.push(r)}),new It(e)}/**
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
 */function wc(s,e){if(s.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Ci(e)?"-0":e}}function Zs(s){return{integerValue:""+s}}function Oa(s,e,t){return wD(e)?Zs(e):wc(s,e)}/**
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
 */class xa{constructor(){this._=void 0}}function ID(s,e,t){return s instanceof Ba?(function(r,i){const o={fields:{[hm]:{stringValue:cm},[dm]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return i&&pc(i)&&(i=qi(i)),i&&(o.fields[Bm]=i),{mapValue:o}})(t,e):s instanceof Di?Tm(s,e):s instanceof bi?vm(s,e):s instanceof Ti?(function(r,i){const o=bm(r,i),l=Ld(o)+Ld(r.De);return xt(o)||xt(r.De)?{mapValue:{fields:{[Kn]:{stringValue:l.toString()}}}}:zn(o)?Qt(r.De)?{doubleValue:l}:$t(r.De)?{integerValue:l.toString()}:{mapValue:{fields:{[ks]:Zs(l)}}}:$t(o)&&($t(r.De)||zn(r.De))?Zs(l):wc(r.serializer,l)})(s,e):s instanceof da?(function(r,i){return!En(i)||je(r.De)?r.De:je(i)?i:Ii(r.De,i)<0?r.De:i})(s,e):s instanceof fa?(function(r,i){return!En(i)||je(r.De)?r.De:je(i)?i:Ii(r.De,i)>0?r.De:i})(s,e):void 0}function DD(s,e,t){return s instanceof Di?Tm(s,e):s instanceof bi?vm(s,e):t}function bm(s,e){return s instanceof Ti?En(e)?e:{integerValue:0}:null}class Ba extends xa{}class Di extends xa{constructor(e){super(),this.elements=e}}function Tm(s,e){const t=Am(e);for(const n of s.elements)t.some(r=>Ot(r,n))||t.push(n);return{arrayValue:{values:t}}}class bi extends xa{constructor(e){super(),this.elements=e}}function vm(s,e){let t=Am(e);for(const n of s.elements)t=t.filter(r=>!Ot(r,n));return{arrayValue:{values:t}}}class Ec extends xa{constructor(e,t){super(),this.serializer=e,this.De=t}}class Ti extends Ec{}class da extends Ec{}class fa extends Ec{}function Ld(s){return $t(s)?Se(s.integerValue):Qt(s)?Se(s.doubleValue):zn(s)?Se(s.mapValue.fields[ks].integerValue):xt(s)?parseFloat(s.mapValue.fields[Kn].stringValue):0}function Am(s){return Br(s)&&s.arrayValue.values?s.arrayValue.values.slice():[]}function bD(s,e){return s.field.isEqual(e.field)&&(function(n,r){return n instanceof Di&&r instanceof Di||n instanceof bi&&r instanceof bi?lr(n.elements,r.elements,Ot):n instanceof Ti&&r instanceof Ti||n instanceof da&&r instanceof da||n instanceof fa&&r instanceof fa?Ot(n.De,r.De):n instanceof Ba&&r instanceof Ba})(s.transform,e.transform)}class TD{constructor(e,t){this.version=e,this.transformResults=t}}class Vt{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Vt}static exists(e){return new Vt(void 0,e)}static updateTime(e){return new Vt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Jo(s,e){return s.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(s.updateTime):s.exists===void 0||s.exists===e.isFoundDocument()}class Fa{}function Sm(s,e){if(!s.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return s.isNoDocument()?new _c(s.key,Vt.none()):new Ki(s.key,s.data,Vt.none());{const t=s.data,n=at.empty();let r=new Pe(bt.comparator);for(let i of e.fields)if(!r.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?n.delete(i):n.set(i,o),r=r.add(i)}return new ts(s.key,n,new It(r.toArray()),Vt.none())}}function vD(s,e,t){s instanceof Ki?(function(r,i,o){const l=r.value.clone(),u=Vd(r.fieldTransforms,i,o.transformResults);l.setAll(u),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()})(s,e,t):s instanceof ts?(function(r,i,o){if(!Jo(r.precondition,i))return void i.convertToUnknownDocument(o.version);const l=Vd(r.fieldTransforms,i,o.transformResults),u=i.data;u.setAll(Rm(r)),u.setAll(l),i.convertToFoundDocument(o.version,u).setHasCommittedMutations()})(s,e,t):(function(r,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function ii(s,e,t,n){return s instanceof Ki?(function(i,o,l,u){if(!Jo(i.precondition,o))return l;const c=i.value.clone(),B=Gd(i.fieldTransforms,u,o);return c.setAll(B),o.convertToFoundDocument(o.version,c).setHasLocalMutations(),null})(s,e,t,n):s instanceof ts?(function(i,o,l,u){if(!Jo(i.precondition,o))return l;const c=Gd(i.fieldTransforms,u,o),B=o.data;return B.setAll(Rm(i)),B.setAll(c),o.convertToFoundDocument(o.version,B).setHasLocalMutations(),l===null?null:l.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f=>f.field))})(s,e,t,n):(function(i,o,l){return Jo(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):l})(s,e,t)}function AD(s,e){let t=null;for(const n of s.fieldTransforms){const r=e.data.field(n.field),i=bm(n.transform,r||null);i!=null&&(t===null&&(t=at.empty()),t.set(n.field,i))}return t||null}function Md(s,e){return s.type===e.type&&!!s.key.isEqual(e.key)&&!!s.precondition.isEqual(e.precondition)&&!!(function(n,r){return n===void 0&&r===void 0||!(!n||!r)&&lr(n,r,(i,o)=>bD(i,o))})(s.fieldTransforms,e.fieldTransforms)&&(s.type===0?s.value.isEqual(e.value):s.type!==1||s.data.isEqual(e.data)&&s.fieldMask.isEqual(e.fieldMask))}class Ki extends Fa{constructor(e,t,n,r=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}}class ts extends Fa{constructor(e,t,n,r,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function Rm(s){const e=new Map;return s.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){const n=s.data.field(t);e.set(t,n)}}),e}function Vd(s,e,t){const n=new Map;Q(s.length===t.length,32656,{Ce:t.length,Fe:s.length});for(let r=0;r<t.length;r++){const i=s[r],o=i.transform,l=e.data.field(i.field);n.set(i.field,DD(o,l,t[r]))}return n}function Gd(s,e,t){const n=new Map;for(const r of s){const i=r.transform,o=t.data.field(r.field);n.set(r.field,ID(i,o,e))}return n}class _c extends Fa{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class SD extends Fa{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class pa{constructor(e,t){this.position=e,this.inclusive=t}}function Hd(s,e,t){let n=0;for(let r=0;r<s.position.length;r++){const i=e[r],o=s.position[r];if(i.field.isKeyField()?n=Z.comparator(Z.fromName(o.referenceValue),t.key):n=Ct(o,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function Ud(s,e){if(s===null)return e===null;if(e===null||s.inclusive!==e.inclusive||s.position.length!==e.position.length)return!1;for(let t=0;t<s.position.length;t++)if(!Ot(s.position[t],e.position[t]))return!1;return!0}/**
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
 */class km{}class xe extends km{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new kD(e,t,n):t==="array-contains"?new OD(e,n):t==="in"?new xD(e,n):t==="not-in"?new FD(e,n):t==="array-contains-any"?new LD(e,n):new xe(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new PD(e,n):new ND(e,n)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Ct(t,this.value)):t!==null&&Ne(this.value)===Ne(t)&&this.matchesComparison(Ct(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ee(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class sn extends km{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new sn(e,t)}matches(e){return Pm(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}}function Pm(s){return s.op==="and"}function Nm(s){return RD(s)&&Pm(s)}function RD(s){for(const e of s.filters)if(e instanceof sn)return!1;return!0}function Su(s){if(s instanceof xe)return s.field.canonicalString()+s.op.toString()+hr(s.value);if(Nm(s))return s.filters.map(e=>Su(e)).join(",");{const e=s.filters.map(t=>Su(t)).join(",");return`${s.op}(${e})`}}function Om(s,e){return s instanceof xe?(function(n,r){return r instanceof xe&&n.op===r.op&&n.field.isEqual(r.field)&&Ot(n.value,r.value)})(s,e):s instanceof sn?(function(n,r){return r instanceof sn&&n.op===r.op&&n.filters.length===r.filters.length?n.filters.reduce((i,o,l)=>i&&Om(o,r.filters[l]),!0):!1})(s,e):void ee(19439)}function xm(s){return s instanceof xe?(function(t){return`${t.field.canonicalString()} ${t.op} ${hr(t.value)}`})(s):s instanceof sn?(function(t){return t.op.toString()+" {"+t.getFilters().map(xm).join(" ,")+"}"})(s):"Filter"}class kD extends xe{constructor(e,t,n){super(e,t,n),this.key=Z.fromName(n.referenceValue)}matches(e){const t=Z.comparator(e.key,this.key);return this.matchesComparison(t)}}class PD extends xe{constructor(e,t){super(e,"in",t),this.keys=Fm("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}}class ND extends xe{constructor(e,t){super(e,"not-in",t),this.keys=Fm("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}}function Fm(s,e){return(e.arrayValue?.values||[]).map(t=>Z.fromName(t.referenceValue))}class OD extends xe{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Br(t)&&Ei(t.arrayValue,this.value)}}class xD extends xe{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Ei(this.value.arrayValue,t)}}class FD extends xe{constructor(e,t){super(e,"not-in",t)}matches(e){if(Ei(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Ei(this.value.arrayValue,t)}}class LD extends xe{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Br(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>Ei(this.value.arrayValue,n))}}/**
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
 */class ma{constructor(e,t="asc"){this.field=e,this.dir=t}}function MD(s,e){return s.dir===e.dir&&s.field.isEqual(e.field)}/**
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
 */class ie{static fromTimestamp(e){return new ie(e)}static min(){return new ie(new Ce(0,0))}static max(){return new ie(new Ce(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */class tt{constructor(e,t,n,r,i,o,l){this.key=e,this.documentType=t,this.version=n,this.readTime=r,this.createTime=i,this.data=o,this.documentState=l}static newInvalidDocument(e){return new tt(e,0,ie.min(),ie.min(),ie.min(),at.empty(),0)}static newFoundDocument(e,t,n,r){return new tt(e,1,t,ie.min(),n,r,0)}static newNoDocument(e,t){return new tt(e,2,t,ie.min(),ie.min(),at.empty(),0)}static newUnknownDocument(e,t){return new tt(e,3,t,ie.min(),ie.min(),at.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ie.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=at.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=at.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ie.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof tt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new tt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */const vi=-1;function VD(s,e){const t=s.toTimestamp().seconds,n=s.toTimestamp().nanoseconds+1,r=ie.fromTimestamp(n===1e9?new Ce(t+1,0):new Ce(t,n));return new Wn(r,Z.empty(),e)}function GD(s){return new Wn(s.readTime,s.key,vi)}class Wn{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new Wn(ie.min(),Z.empty(),vi)}static max(){return new Wn(ie.max(),Z.empty(),vi)}}function HD(s,e){let t=s.readTime.compareTo(e.readTime);return t!==0?t:(t=Z.comparator(s.documentKey,e.documentKey),t!==0?t:ce(s.largestBatchId,e.largestBatchId))}/**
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
 */class UD{constructor(e,t=null,n=[],r=[],i=null,o=null,l=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=r,this.limit=i,this.startAt=o,this.endAt=l,this.Me=null}}function Jd(s,e=null,t=[],n=[],r=null,i=null,o=null){return new UD(s,e,t,n,r,i,o)}function Lm(s){const e=oe(s);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>Su(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>(function(i){return i.field.canonicalString()+i.dir})(n)).join(","),Pa(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>hr(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>hr(n)).join(",")),e.Me=t}return e.Me}function Mm(s,e){if(s.limit!==e.limit||s.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<s.orderBy.length;t++)if(!MD(s.orderBy[t],e.orderBy[t]))return!1;if(s.filters.length!==e.filters.length)return!1;for(let t=0;t<s.filters.length;t++)if(!Om(s.filters[t],e.filters[t]))return!1;return s.collectionGroup===e.collectionGroup&&!!s.path.isEqual(e.path)&&!!Ud(s.startAt,e.startAt)&&Ud(s.endAt,e.endAt)}function ds(s){return!!s.isCorePipeline}function Vm(s){return!!s.path&&Z.isDocumentKey(s.path)&&s.collectionGroup===null&&s.filters.length===0}/**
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
 */class La{constructor(e,t=null,n=[],r=[],i=null,o="F",l=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=r,this.limit=i,this.limitType=o,this.startAt=l,this.endAt=u,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}}function JD(s,e,t,n,r,i,o,l){return new La(s,e,t,n,r,i,o,l)}function Gm(s){return new La(s)}function jd(s){return s.filters.length===0&&s.limit===null&&s.startAt==null&&s.endAt==null&&(s.explicitOrderBy.length===0||s.explicitOrderBy.length===1&&s.explicitOrderBy[0].field.isKeyField())}function jD(s){return Z.isDocumentKey(s.path)&&s.collectionGroup===null&&s.filters.length===0}function qD(s){return s.collectionGroup!==null}function oi(s){const e=oe(s);if(e.Ne===null){e.Ne=[];const t=new Set;for(const i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());const n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let l=new Pe(bt.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(c=>{c.isInequality()&&(l=l.add(c.field))})}),l})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new ma(i,n))}),t.has(bt.keyField().canonicalString())||e.Ne.push(new ma(bt.keyField(),n))}return e.Ne}function Xt(s){const e=oe(s);return e.Be||(e.Be=KD(e,oi(s))),e.Be}function KD(s,e){if(s.limitType==="F")return Jd(s.path,s.collectionGroup,e,s.filters,s.limit,s.startAt,s.endAt);{e=e.map(r=>{const i=r.dir==="desc"?"asc":"desc";return new ma(r.field,i)});const t=s.endAt?new pa(s.endAt.position,s.endAt.inclusive):null,n=s.startAt?new pa(s.startAt.position,s.startAt.inclusive):null;return Jd(s.path,s.collectionGroup,e,s.filters,s.limit,t,n)}}function Ru(s,e,t){return new La(s.path,s.collectionGroup,s.explicitOrderBy.slice(),s.filters.slice(),e,t,s.startAt,s.endAt)}function zD(s,e){return Mm(Xt(s),Xt(e))&&s.limitType===e.limitType}function ai(s){return`Query(target=${(function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(r=>xm(r)).join(", ")}]`),Pa(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(r=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(r)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(r=>hr(r)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(r=>hr(r)).join(",")),`Target(${n})`})(Xt(s))}; limitType=${s.limitType})`}function Ma(s,e){return e.isFoundDocument()&&(function(n,r){const i=r.key.path;return n.collectionGroup!==null?r.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):Z.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(s,e)&&(function(n,r){for(const i of oi(n))if(!i.field.isKeyField()&&r.data.field(i.field)===null)return!1;return!0})(s,e)&&(function(n,r){for(const i of n.filters)if(!i.matches(r))return!1;return!0})(s,e)&&(function(n,r){return!(n.startAt&&!(function(o,l,u){const c=Hd(o,l,u);return o.inclusive?c<=0:c<0})(n.startAt,oi(n),r)||n.endAt&&!(function(o,l,u){const c=Hd(o,l,u);return o.inclusive?c>=0:c>0})(n.endAt,oi(n),r))})(s,e)}function Ic(s){return(e,t)=>{let n=!1;for(const r of oi(s)){const i=WD(r,e,t);if(i!==0)return i;n=n||r.field.isKeyField()}return 0}}function WD(s,e,t){const n=s.field.isKeyField()?Z.comparator(e.key,t.key):(function(i,o,l){const u=o.data.field(i),c=l.data.field(i);return u!==null&&c!==null?Ct(u,c):ee(42886)})(s.field,e,t);switch(s.dir){case"asc":return n;case"desc":return-1*n;default:return ee(19790,{direction:s.dir})}}/**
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
 */class $D{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var ke,de;function QD(s){switch(s){case M.OK:return ee(64938);case M.CANCELLED:case M.UNKNOWN:case M.DEADLINE_EXCEEDED:case M.RESOURCE_EXHAUSTED:case M.INTERNAL:case M.UNAVAILABLE:case M.UNAUTHENTICATED:return!1;case M.INVALID_ARGUMENT:case M.NOT_FOUND:case M.ALREADY_EXISTS:case M.PERMISSION_DENIED:case M.FAILED_PRECONDITION:case M.ABORTED:case M.OUT_OF_RANGE:case M.UNIMPLEMENTED:case M.DATA_LOSS:return!0;default:return ee(15467,{code:s})}}function Hm(s){if(s===void 0)return wn("GRPC error has no .code"),M.UNKNOWN;switch(s){case ke.OK:return M.OK;case ke.CANCELLED:return M.CANCELLED;case ke.UNKNOWN:return M.UNKNOWN;case ke.DEADLINE_EXCEEDED:return M.DEADLINE_EXCEEDED;case ke.RESOURCE_EXHAUSTED:return M.RESOURCE_EXHAUSTED;case ke.INTERNAL:return M.INTERNAL;case ke.UNAVAILABLE:return M.UNAVAILABLE;case ke.UNAUTHENTICATED:return M.UNAUTHENTICATED;case ke.INVALID_ARGUMENT:return M.INVALID_ARGUMENT;case ke.NOT_FOUND:return M.NOT_FOUND;case ke.ALREADY_EXISTS:return M.ALREADY_EXISTS;case ke.PERMISSION_DENIED:return M.PERMISSION_DENIED;case ke.FAILED_PRECONDITION:return M.FAILED_PRECONDITION;case ke.ABORTED:return M.ABORTED;case ke.OUT_OF_RANGE:return M.OUT_OF_RANGE;case ke.UNIMPLEMENTED:return M.UNIMPLEMENTED;case ke.DATA_LOSS:return M.DATA_LOSS;default:return ee(39323,{code:s})}}(de=ke||(ke={}))[de.OK=0]="OK",de[de.CANCELLED=1]="CANCELLED",de[de.UNKNOWN=2]="UNKNOWN",de[de.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",de[de.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",de[de.NOT_FOUND=5]="NOT_FOUND",de[de.ALREADY_EXISTS=6]="ALREADY_EXISTS",de[de.PERMISSION_DENIED=7]="PERMISSION_DENIED",de[de.UNAUTHENTICATED=16]="UNAUTHENTICATED",de[de.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",de[de.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",de[de.ABORTED=10]="ABORTED",de[de.OUT_OF_RANGE=11]="OUT_OF_RANGE",de[de.UNIMPLEMENTED=12]="UNIMPLEMENTED",de[de.INTERNAL=13]="INTERNAL",de[de.UNAVAILABLE=14]="UNAVAILABLE",de[de.DATA_LOSS=15]="DATA_LOSS";/**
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
 */class Ps{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(const[r,i]of n)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,t]);r.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let r=0;r<n.length;r++)if(this.equalsFn(n[r][0],e))return n.length===1?delete this.inner[t]:n.splice(r,1),this.innerSize--,!0;return!1}forEach(e){es(this.inner,(t,n)=>{for(const[r,i]of n)e(r,i)})}isEmpty(){return am(this.inner)}size(){return this.innerSize}}/**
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
 */const YD=new Te(Z.comparator);function pt(){return YD}const Um=new Te(Z.comparator);function qs(...s){let e=Um;for(const t of s)e=e.insert(t.key,t);return e}function Jm(s){let e=Um;return s.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function xn(){return li()}function jm(){return li()}function li(){return new Ps(s=>s.toString(),(s,e)=>s.isEqual(e))}const XD=new Te(Z.comparator),ZD=new Pe(Z.comparator);function he(...s){let e=ZD;for(const t of s)e=e.add(t);return e}const eb=new Pe(ce);function tb(){return eb}/**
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
 */function nb(){return new TextEncoder}/**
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
 */const sb=new Gn([4294967295,4294967295],0);function qd(s){const e=nb().encode(s),t=new Up;return t.update(e),new Uint8Array(t.digest())}function Kd(s){const e=new DataView(s.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Gn([t,n],0),new Gn([r,i],0)]}class Dc{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new ei(`Invalid padding: ${t}`);if(n<0)throw new ei(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new ei(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new ei(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=Gn.fromNumber(this.$e)}ke(e,t,n){let r=e.add(t.multiply(Gn.fromNumber(n)));return r.compare(sb)===1&&(r=new Gn([r.getBits(0),r.getBits(1)],0)),r.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;const t=qd(e),[n,r]=Kd(t);for(let i=0;i<this.hashCount;i++){const o=this.ke(n,r,i);if(!this.Qe(o))return!1}return!0}static create(e,t,n){const r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Dc(i,r,t);return n.forEach(l=>o.insert(l)),o}insert(e){if(this.$e===0)return;const t=qd(e),[n,r]=Kd(t);for(let i=0;i<this.hashCount;i++){const o=this.ke(n,r,i);this.qe(o)}}qe(e){const t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}}class ei extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class zi{constructor(e,t,n,r,i,o){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=r,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=o}static createSynthesizedRemoteEventForCurrentChange(e,t,n){const r=new Map;return r.set(e,Wi.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new zi(ie.min(),r,new Te(ce),pt(),pt(),he())}}class Wi{constructor(e,t,n,r,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new Wi(n,t,he(),he(),he())}}/**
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
 */class jo{constructor(e,t,n,r){this.Ke=e,this.removedTargetIds=t,this.key=n,this.We=r}}class qm{constructor(e,t){this.targetId=e,this.Ge=t}}class Km{constructor(e,t,n=ve.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=r}}class zd{constructor(e){this.targetId=e,this.je=0,this.ze=Wd(),this.He=ve.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=he(),t=he(),n=he();return this.ze.forEach((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:t=t.add(r);break;case 1:n=n.add(r);break;default:ee(38017,{changeType:i})}}),new Wi(this.He,this.Je,e,t,n)}nt(){this.Ye=!1,this.ze=Wd()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,Q(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}}const Kr="WatchChangeAggregator";class rb{constructor(e){this.ut=e,this.ct=new Map,this.lt=pt(),this.Et=bo(),this.ht=pt(),this.Tt=bo(),this.Pt=new Te(ce)}It(e){for(const t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(const t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{const n=this.ct.get(t);if(n)switch(e.state){case 0:this.dt(t)&&n.et(e.resumeToken);break;case 1:n._t(),n.Ze||n.nt(),n.et(e.resumeToken);break;case 2:n._t(),n.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(n.ot(),n.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),n.et(e.resumeToken));break;default:ee(56790,{state:e.state})}else K(Kr,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((n,r)=>{this.dt(r)&&t(r)})}gt(e){return ds(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:Vm(e)}yt(e){const t=e.targetId,n=e.Ge.count,r=this.wt(t);if(r){const i=r.target;if(this.gt(i))if(n===0){const o=new Z(ds(i)?pe.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,o,tt.newNoDocument(o,ie.min()))}else Q(n===1,20013,"Single document existence filter with count: "+n);else{const o=this.bt(t);if(o!==n){const l=this.St(e),u=l?this.xt(l,e,o):1;if(u!==0){this.ft(t);const c=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,c)}}}}}St(e){const t=e.Ge.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:n="",padding:r=0},hashCount:i=0}=t;let o,l;try{o=Ts(n).toUint8Array()}catch(u){if(u instanceof um)return Gt("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{l=new Dc(o,r,i)}catch(u){return Gt(u instanceof ei?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return l.$e===0?null:l}xt(e,t,n){return t.Ge.count===n-this.Dt(e,t.targetId)?0:2}Dt(e,t){const n=this.ut.getRemoteKeysForTarget(t);let r=0;return n.forEach(i=>{const o=this.ut.vt(),l=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(l)||(this.At(t,i,null),r++)}),r}Ct(e){const t=new Map;this.ct.forEach((i,o)=>{const l=this.wt(o);if(l){if(i.current&&this.gt(l.target)){const u=ds(l.target)?pe.fromString(l.target.getPipelineDocuments()[0]):l.target.path,c=new Z(u);this.Ft(c).has(o)||this.Ot(o,c)||this.At(o,c,tt.newNoDocument(c,e))}i.Xe&&(t.set(o,i.tt()),i.nt())}});let n=he();this.Tt.forEach((i,o)=>{let l=!0;o.forEachWhile(u=>{const c=this.wt(u);return!c||c.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)}),l&&(n=n.add(i))}),this.lt.forEach((i,o)=>o.setReadTime(e)),this.ht.forEach((i,o)=>o.setReadTime(e));const r=new zi(e,t,this.Pt,this.lt,this.ht,n);return this.lt=pt(),this.Et=bo(),this.ht=pt(),this.Tt=bo(),this.Pt=new Te(ce),r}Rt(e,t){const n=this.ct.get(e);if(!n||!this.dt(e))return void K(Kr,`addDocumentToTarget received document for unknown inactive target (${e})`);const r=this.Ot(e,t.key)?2:0;n.rt(t.key,r),ds(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,n){const r=this.ct.get(e);r&&this.dt(e)?(this.Ot(e,t)?r.rt(t,1):r.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),n&&(ds(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,n):this.lt=this.lt.insert(t,n))):K(Kr,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){const t=this.ct.get(e);if(!t)return 0;const n=t.tt();return this.ut.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}st(e){let t=this.ct.get(e);t||(K(Kr,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new zd(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new Pe(ce),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new Pe(ce),this.Et=this.Et.insert(e,t)),t}dt(e){const t=this.wt(e)!==null;return t||K(Kr,"Detected inactive target",e),t}wt(e){const t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new zd(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}}function bo(){return new Te(Z.comparator)}function Wd(){return new Te(Z.comparator)}const ib={asc:"ASCENDING",desc:"DESCENDING"},ob={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},ab={and:"AND",or:"OR"};class lb{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function ku(s,e){return s.useProto3Json||Pa(e)?e:{value:e}}function ui(s,e){return s.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function bc(s){const e=qn(s);return new Ce(e.seconds,e.nanos)}function Pu(s,e){return s.useProto3Json?e.toBase64():e.toUint8Array()}function qo(s,e){return ui(s,e.toTimestamp())}function Zt(s){return Q(!!s,49232),ie.fromTimestamp(bc(s))}function Tc(s,e){return Nu(s,e).canonicalString()}function Nu(s,e){const t=(function(r){return new pe(["projects",r.projectId,"databases",r.database])})(s).child("documents");return e===void 0?t:t.child(e)}function zm(s){const e=pe.fromString(s);return Q(Xm(e),10190,{key:e.toString()}),e}function ga(s,e){return Tc(s.databaseId,e.path)}function Kl(s,e){const t=zm(e);if(t.get(1)!==s.databaseId.projectId)throw new z(M.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+s.databaseId.projectId);if(t.get(3)!==s.databaseId.database)throw new z(M.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+s.databaseId.database);return new Z($m(t))}function Wm(s,e){return Tc(s.databaseId,e)}function ub(s){const e=zm(s);return e.length===4?pe.emptyPath():$m(e)}function Ou(s){return new pe(["projects",s.databaseId.projectId,"databases",s.databaseId.database]).canonicalString()}function $m(s){return Q(s.length>4&&s.get(4)==="documents",29091,{key:s.toString()}),s.popFirst(5)}function $d(s,e,t){return{name:ga(s,e),fields:t.value.mapValue.fields}}function cb(s,e){let t;if("targetChange"in e){e.targetChange;const n=(function(c){return c==="NO_CHANGE"?0:c==="ADD"?1:c==="REMOVE"?2:c==="CURRENT"?3:c==="RESET"?4:ee(39313,{state:c})})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(c,B){return c.useProto3Json?(Q(B===void 0||typeof B=="string",58123),ve.fromBase64String(B||"")):(Q(B===void 0||B instanceof Buffer||B instanceof Uint8Array,16193),ve.fromUint8Array(B||new Uint8Array))})(s,e.targetChange.resumeToken),o=e.targetChange.cause,l=o&&(function(c){const B=c.code===void 0?M.UNKNOWN:Hm(c.code);return new z(B,c.message||"")})(o);t=new Km(n,r,i,l||null)}else if("documentChange"in e){e.documentChange;const n=e.documentChange;n.document,n.document.name,n.document.updateTime;const r=Kl(s,n.document.name),i=Zt(n.document.updateTime),o=n.document.createTime?Zt(n.document.createTime):ie.min(),l=new at({mapValue:{fields:n.document.fields}}),u=tt.newFoundDocument(r,i,o,l),c=n.targetIds||[],B=n.removedTargetIds||[];t=new jo(c,B,u.key,u)}else if("documentDelete"in e){e.documentDelete;const n=e.documentDelete;n.document;const r=Kl(s,n.document),i=n.readTime?Zt(n.readTime):ie.min(),o=tt.newNoDocument(r,i),l=n.removedTargetIds||[];t=new jo([],l,o.key,o)}else if("documentRemove"in e){e.documentRemove;const n=e.documentRemove;n.document;const r=Kl(s,n.document),i=n.removedTargetIds||[];t=new jo([],i,r,null)}else{if(!("filter"in e))return ee(11601,{Bt:e});{e.filter;const n=e.filter;n.targetId;const{count:r=0,unchangedNames:i}=n,o=new $D(r,i),l=n.targetId;t=new qm(l,o)}}return t}function hb(s,e){let t;if(e instanceof Ki)t={update:$d(s,e.key,e.value)};else if(e instanceof _c)t={delete:ga(s,e.key)};else if(e instanceof ts)t={update:$d(s,e.key,e.data),updateMask:Eb(e.fieldMask)};else{if(!(e instanceof SD))return ee(16599,{Lt:e.type});t={verify:ga(s,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>(function(i,o){const l=o.transform;if(l instanceof Ba)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof Di)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof bi)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof Ti)return{fieldPath:o.field.canonicalString(),increment:l.De};if(l instanceof da)return{fieldPath:o.field.canonicalString(),minimum:l.De};if(l instanceof fa)return{fieldPath:o.field.canonicalString(),maximum:l.De};throw ee(20930,{transform:o.transform})})(0,n))),e.precondition.isNone||(t.currentDocument=(function(r,i){return i.updateTime!==void 0?{updateTime:qo(r,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ee(27497)})(s,e.precondition)),t}function Bb(s,e){return s&&s.length>0?(Q(e!==void 0,14353),s.map(t=>(function(r,i){let o=r.updateTime?Zt(r.updateTime):Zt(i);return o.isEqual(ie.min())&&(o=Zt(i)),new TD(o,r.transformResults||[])})(t,e))):[]}function db(s,e){return{documents:[Wm(s,e.path)]}}function fb(s,e){const t={structuredQuery:{}},n=e.path;let r;e.collectionGroup!==null?(r=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=Wm(s,r);const i=(function(c){if(c.length!==0)return Ym(sn.create(c,"and"))})(e.filters);i&&(t.structuredQuery.where=i);const o=(function(c){if(c.length!==0)return c.map(B=>(function(g){return{field:Ks(g.field),direction:Cb(g.dir)}})(B))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);const l=ku(s,e.limit);return l!==null&&(t.structuredQuery.limit=l),e.startAt&&(t.structuredQuery.startAt=(function(c){return{before:c.inclusive,values:c.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(c){return{before:!c.inclusive,values:c.position}})(e.endAt)),{$t:t,parent:r}}function pb(s){let e=ub(s.parent);const t=s.structuredQuery,n=t.from?t.from.length:0;let r=null;if(n>0){Q(n===1,65062);const B=t.from[0];B.allDescendants?r=B.collectionId:e=e.child(B.collectionId)}let i=[];t.where&&(i=(function(f){const g=Qm(f);return g instanceof sn&&Nm(g)?g.getFilters():[g]})(t.where));let o=[];t.orderBy&&(o=(function(f){return f.map(g=>(function(p){return new ma(zs(p.field),(function(O){switch(O){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(p.direction))})(g))})(t.orderBy));let l=null;t.limit&&(l=(function(f){let g;return g=typeof f=="object"?f.value:f,Pa(g)?null:g})(t.limit));let u=null;t.startAt&&(u=(function(f){const g=!!f.before,w=f.values||[];return new pa(w,g)})(t.startAt));let c=null;return t.endAt&&(c=(function(f){const g=!f.before,w=f.values||[];return new pa(w,g)})(t.endAt)),JD(e,r,o,i,l,"F",u,c)}function mb(s,e){const t=(function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ee(28987,{purpose:r})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function gb(s,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(s))}}}}function Qm(s){return s.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const n=zs(t.unaryFilter.field);return xe.create(n,"==",{doubleValue:NaN});case"IS_NULL":const r=zs(t.unaryFilter.field);return xe.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=zs(t.unaryFilter.field);return xe.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=zs(t.unaryFilter.field);return xe.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ee(61313);default:return ee(60726)}})(s):s.fieldFilter!==void 0?(function(t){return xe.create(zs(t.fieldFilter.field),(function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ee(58110);default:return ee(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(s):s.compositeFilter!==void 0?(function(t){return sn.create(t.compositeFilter.filters.map(n=>Qm(n)),(function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return ee(1026)}})(t.compositeFilter.op))})(s):ee(30097,{filter:s})}function Cb(s){return ib[s]}function yb(s){return ob[s]}function wb(s){return ab[s]}function Ks(s){return{fieldPath:s.canonicalString()}}function zs(s){return bt.fromServerFormat(s.fieldPath)}function Ym(s){return s instanceof xe?(function(t){if(t.op==="=="){if(je(t.value))return{unaryFilter:{field:Ks(t.field),op:"IS_NAN"}};if(Dt(t.value))return{unaryFilter:{field:Ks(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(je(t.value))return{unaryFilter:{field:Ks(t.field),op:"IS_NOT_NAN"}};if(Dt(t.value))return{unaryFilter:{field:Ks(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ks(t.field),op:yb(t.op),value:t.value}}})(s):s instanceof sn?(function(t){const n=t.getFilters().map(r=>Ym(r));return n.length===1?n[0]:{compositeFilter:{op:wb(t.op),filters:n}}})(s):ee(54877,{filter:s})}function Eb(s){const e=[];return s.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function Xm(s){return s.length>=4&&s.get(0)==="projects"&&s.get(2)==="databases"}function Zm(s){return!!s&&typeof s._toProto=="function"&&s._protoValueType==="ProtoValue"}function Ai(s,e){const t={fields:{}};return e.forEach((n,r)=>{if(typeof r!="string")throw new Error(`Cannot encode map with non-string key: ${r}`);t.fields[r]=n._toProto(s)}),{mapValue:t}}function Ca(s){return{stringValue:s}}/**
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
 */function Va(s){return new lb(s,!0)}/**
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
 */class vc{constructor(e){this.value=e}isEqual(e){return this.value===e.value}}/**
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
 */class Ac{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}}/**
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
 */class lt{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new z(M.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new lt(ve.fromBase64String(e),t)}catch(n){throw new z(M.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e,t=0){return new lt(ve.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){const e={type:lt._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(ji(e,lt._jsonSchema)){const t=e.subtype??0;return lt.fromBase64String(e.bytes,t)}}}lt._jsonSchemaVersion="firestore/bytes/1.0",lt._jsonSchema={type:Re("string",lt._jsonSchemaVersion),bytes:Re("string"),subtype:{...Re("number"),optional:!0}};/**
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
 */class Sc{constructor(e){this.stringValue=e,this.value=X.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}}/**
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
 */class Ga{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new z(M.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new bt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}function _b(){return new Ga(Wt)}/**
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
 */class Rc{constructor(e){this._methodName=e}}/**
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
 */class en{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new z(M.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new z(M.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ce(this._lat,e._lat)||ce(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:en._jsonSchemaVersion}}static fromJSON(e){if(ji(e,en._jsonSchema))return new en(e.latitude,e.longitude)}}en._jsonSchemaVersion="firestore/geoPoint/1.0",en._jsonSchema={type:Re("string",en._jsonSchemaVersion),latitude:Re("number"),longitude:Re("number")};/**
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
 */class kc{constructor(e){this.value=e}isEqual(e){return this.value===e.value}}/**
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
 */class dn{constructor(){this.type="MaxKey"}static instance(){return dn.MAX_KEY_VALUE_INSTANCE||(dn.MAX_KEY_VALUE_INSTANCE=new dn),dn.MAX_KEY_VALUE_INSTANCE}}dn.MAX_KEY_VALUE_INSTANCE=null;/**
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
 */class fn{constructor(){this.type="MinKey"}static instance(){return fn.MIN_KEY_VALUE_INSTANCE||(fn.MIN_KEY_VALUE_INSTANCE=new fn),fn.MIN_KEY_VALUE_INSTANCE}}fn.MIN_KEY_VALUE_INSTANCE=null;/**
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
 */class et{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}et.UNAUTHENTICATED=new et(null),et.GOOGLE_CREDENTIALS=new et("google-credentials-uid"),et.FIRST_PARTY=new et("first-party-uid"),et.MOCK_USER=new et("mock-user");/**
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
 */class Hn{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}}/**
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
 */class eg{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class Ib{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(et.UNAUTHENTICATED))}shutdown(){}}class Db{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}}class bb{constructor(e){this.Qt=e,this.currentUser=et.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){Q(this.Kt===void 0,42304);let n=this.qt;const r=u=>this.qt!==n?(n=this.qt,t(u)):Promise.resolve();let i=new Hn;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new Hn,e.enqueueRetryable(()=>r(this.currentUser))};const o=()=>{const u=i;e.enqueueRetryable(async()=>{await u.promise,await r(this.currentUser)})},l=u=>{K("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),o())};this.Qt.onInit(u=>l(u)),setTimeout(()=>{if(!this.auth){const u=this.Qt.getImmediate({optional:!0});u?l(u):(K("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Hn)}},0),o()}getToken(){const e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.qt!==e?(K("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(Q(typeof n.accessToken=="string",31837,{Gt:n}),new eg(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){const e=this.auth&&this.auth.getUid();return Q(e===null||typeof e=="string",2055,{jt:e}),new et(e)}}class Tb{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n,this.type="FirstParty",this.user=et.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);const e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}}class vb{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n}getToken(){return Promise.resolve(new Tb(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(et.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class Qd{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Ab{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,kt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){Q(this.Kt===void 0,3512);const n=i=>{if(i.error!=null)return K("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();const o=i.token!==this.en;return this.en=i.token,K("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>n(i))};const r=i=>{K("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>r(i)),setTimeout(()=>{if(!this.appCheck){const i=this.Xt.getImmediate({optional:!0});i?r(i):K("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new Qd(this.tn));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(Q(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new Qd(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}}function tg(s){const e={};return s.timeoutSeconds!==void 0&&(e.timeoutSeconds=s.timeoutSeconds),e}/**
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
 */class Sb{nn(e){}shutdown(){}}/**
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
 */const Yd="ConnectivityMonitor";class Xd{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){K(Yd,"Network connectivity changed: AVAILABLE");for(const e of this.un)e(0)}an(){K(Yd,"Network connectivity changed: UNAVAILABLE");for(const e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let To=null;function xu(){return To===null?To=(function(){return 268435456+Math.round(2147483648*Math.random())})():To++,"0x"+To.toString(16)}/**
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
 */const zl="RestConnection",Rb={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"};class kb{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${n}/databases/${r}`,this.In=this.databaseId.database===oa?`project_id=${n}`:`project_id=${n}&database_id=${r}`}Rn(e,t,n,r,i){const o=xu(),l=this.An(e,t.toUriEncodedString());K(zl,`Sending RPC '${e}' ${o}:`,l,n);const u={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(u,r,i);const{host:c}=new URL(l),B=Li(c);return this.dn(e,l,u,n,B).then(f=>(K(zl,`Received RPC '${e}' ${o}: `,f),f),f=>{throw Gt(zl,`RPC '${e}' ${o} failed with error: `,f,"url: ",l,"request:",n),f})}fn(e,t,n,r,i,o){return this.Rn(e,t,n,r,i)}Vn(e,t,n){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Cr})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((r,i)=>e[i]=r),n&&n.headers.forEach((r,i)=>e[i]=r),this.databaseInfo._customHeaders)for(const r of Object.keys(this.databaseInfo._customHeaders))e[r]=this.databaseInfo._customHeaders[r]}An(e,t){const n=Rb[e];let r=`${this.Tn}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(r=`${r}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),r}terminate(){}}/**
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
 */class Pb{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}}/**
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
 */const Xe="WebChannelConnection",zr=(s,e,t)=>{s.listen(e,n=>{try{t(n)}catch(r){setTimeout(()=>{throw r},0)}})};class er extends kb{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!er.Bn){const e=Kp();zr(e,qp.STAT_EVENT,t=>{t.stat===wu.PROXY?K(Xe,"STAT_EVENT: detected buffering proxy"):t.stat===wu.NOPROXY&&K(Xe,"STAT_EVENT: detected no buffering proxy")}),er.Bn=!0}}dn(e,t,n,r,i){const o=xu();return new Promise((l,u)=>{const c=new Jp;c.setWithCredentials(!0),c.listenOnce(jp.COMPLETE,()=>{try{switch(c.getLastErrorCode()){case Mo.NO_ERROR:const f=c.getResponseJson();K(Xe,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(f)),l(f);break;case Mo.TIMEOUT:K(Xe,`RPC '${e}' ${o} timed out`),u(new z(M.DEADLINE_EXCEEDED,"Request time out"));break;case Mo.HTTP_ERROR:const g=c.getStatus();if(K(Xe,`RPC '${e}' ${o} failed with status:`,g,"response text:",c.getResponseText()),g>0){let w=c.getResponseJson();Array.isArray(w)&&(w=w[0]);const p=w?.error;if(p&&p.status&&p.message){const S=(function(H){const W=H.toLowerCase().replace(/_/g,"-");return Object.values(M).indexOf(W)>=0?W:M.UNKNOWN})(p.status);u(new z(S,p.message))}else u(new z(M.UNKNOWN,"Server responded with status "+c.getStatus()))}else u(new z(M.UNAVAILABLE,"Connection failed."));break;default:ee(9055,{Ln:e,streamId:o,$n:c.getLastErrorCode(),Un:c.getLastError()})}}finally{K(Xe,`RPC '${e}' ${o} completed.`)}});const B=JSON.stringify(r);K(Xe,`RPC '${e}' ${o} sending request:`,r),c.send(t,"POST",B,n,15)})}kn(e,t,n){const r=xu(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=this.createWebChannelTransport(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(l.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(l.useFetchStreams=!0),this.Vn(l.initMessageHeaders,t,n),l.encodeInitMessageHeaders=!0;const c=i.join("");K(Xe,`Creating RPC '${e}' stream ${r}: ${c}`,l);const B=o.createWebChannel(c,l);this.Qn(B);let f=!1,g=!1;const w=new Pb({mn:p=>{g?K(Xe,`Not sending because RPC '${e}' stream ${r} is closed:`,p):(f||(K(Xe,`Opening RPC '${e}' stream ${r} transport.`),B.open(),f=!0),K(Xe,`RPC '${e}' stream ${r} sending:`,p),B.send(p))},pn:()=>B.close()});return zr(B,Xr.EventType.OPEN,()=>{g||(K(Xe,`RPC '${e}' stream ${r} transport opened.`),w.Dn())}),zr(B,Xr.EventType.CLOSE,()=>{g||(g=!0,K(Xe,`RPC '${e}' stream ${r} transport closed`),w.Fn(),this.qn(B))}),zr(B,Xr.EventType.ERROR,p=>{g||(g=!0,Gt(Xe,`RPC '${e}' stream ${r} transport errored. Name:`,p.name,"Message:",p.message),w.Fn(new z(M.UNAVAILABLE,"The operation could not be completed")))}),zr(B,Xr.EventType.MESSAGE,p=>{if(!g){const S=p.data[0];Q(!!S,16349);const O=S,H=O?.error||O[0]?.error;if(H){K(Xe,`RPC '${e}' stream ${r} received error:`,H);const W=H.status;let G=(function(me){const v=ke[me];if(v!==void 0)return Hm(v)})(W),Y=H.message;W==="NOT_FOUND"&&Y.includes("database")&&Y.includes("does not exist")&&Y.includes(this.databaseId.database)&&Gt(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),G===void 0&&(G=M.INTERNAL,Y="Unknown error status: "+W+" with message "+H.message),g=!0,w.Fn(new z(G,Y)),B.close()}else K(Xe,`RPC '${e}' stream ${r} received:`,S),w.On(S)}}),er.Nn(),setTimeout(()=>{w.Cn()},0),w}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,n){super.Vn(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return zp()}}/**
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
 */function Nb(s){return new er(s)}er.Bn=!1;class ng{constructor(e,t,n=1e3,r=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=n,this.Gn=r,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();const t=Math.floor(this.zn+this.Xn()),n=Math.max(0,Date.now()-this.Jn),r=Math.max(0,t-n);r>0&&K("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,r,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}}/**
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
 */const Zd="PersistentStream";class sg{constructor(e,t,n,r,i,o,l,u){this.Kn=e,this.tr=n,this.nr=r,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=l,this.listener=u,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new ng(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===M.RESOURCE_EXHAUSTED?(wn(t.toString()),wn("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===M.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;const e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,r])=>{this.rr===t&&this.dr(n,r)},n=>{e(()=>{const r=new z(M.UNKNOWN,"Fetching auth token failed: "+n.message);return this.mr(r)})})}dr(e,t){const n=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{n(()=>this.listener.gn())}),this.stream.wn(()=>{n(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(r=>{n(()=>this.mr(r))}),this.stream.onMessage(r=>{n(()=>++this._r===1?this.gr(r):this.onNext(r))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return K(Zd,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(K(Zd,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class Ob extends sg{constructor(e,t,n,r,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,r,o),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();const t=cb(this.serializer,e),n=(function(i){if(!("targetChange"in i))return ie.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?ie.min():o.readTime?Zt(o.readTime):ie.min()})(e);return this.listener.yr(t,n)}wr(e){const t={};t.database=Ou(this.serializer),t.addTarget=(function(i,o){let l;const u=o.target;if(l=ds(u)?{pipelineQuery:gb(i,u)}:Vm(u)?{documents:db(i,u)}:{query:fb(i,u).$t},l.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){l.resumeToken=Pu(i,o.resumeToken);const c=ku(i,o.expectedCount);c!==null&&(l.expectedCount=c)}else if(o.snapshotVersion.compareTo(ie.min())>0){l.readTime=ui(i,o.snapshotVersion.toTimestamp());const c=ku(i,o.expectedCount);c!==null&&(l.expectedCount=c)}return l})(this.serializer,e);const n=mb(this.serializer,e);n&&(t.labels=n),this.Pr(t)}br(e){const t={};t.database=Ou(this.serializer),t.removeTarget=e,this.Pr(t)}}class xb extends sg{constructor(e,t,n,r,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,r,o),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return Q(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,Q(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){Q(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();const t=Bb(e.writeResults,e.commitTime),n=Zt(e.commitTime);return this.listener.Cr(n,t)}Fr(){const e={};e.database=Ou(this.serializer),this.Pr(e)}vr(e){const t={streamToken:this.lastStreamToken,writes:e.map(n=>hb(this.serializer,n))};this.Pr(t)}}/**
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
 */class Fb{}class Lb extends Fb{constructor(e,t,n,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=r,this.Or=!1}Mr(){if(this.Or)throw new z(M.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,n,r){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Rn(e,Nu(t,n),r,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new z(M.UNKNOWN,i.toString())})}fn(e,t,n,r,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,l])=>this.connection.fn(e,Nu(t,n),r,o,l,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new z(M.UNKNOWN,o.toString())})}terminate(){this.Or=!0,this.connection.terminate()}}function Mb(s,e,t,n){return new Lb(s,e,t,n)}/**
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
 */const Vb="ComponentProvider",ef=new Map;function Gb(s,e,t,n,r){return new CD(s,e,t,r.host,r.ssl,r.experimentalForceLongPolling,r.experimentalAutoDetectLongPolling,tg(r.experimentalLongPollingOptions),r.useFetchStreams,r.isUsingEmulator,n,r._customHeaders,r.grpcFlowControlWindow)}/**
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
 */const tf={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},rg=41943040;class ft{static withCacheSize(e){return new ft(e,ft.DEFAULT_COLLECTION_PERCENTILE,ft.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}}ft.DEFAULT_COLLECTION_PERCENTILE=10,ft.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,ft.DEFAULT=new ft(rg,ft.DEFAULT_COLLECTION_PERCENTILE,ft.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),ft.DISABLED=new ft(-1,0,0);/**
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
 */class Ha{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.Nr(n),this.Br=n=>t.writeSequenceNumber(n))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.Br&&this.Br(e),e}}Ha.Lr=-1;/**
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
 */const Hb="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Ub{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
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
 */async function yr(s){if(s.code!==M.FAILED_PRECONDITION||s.message!==Hb)throw s;K("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class L{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ee(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new L((n,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,r)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,r)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{const t=e();return t instanceof L?t:L.resolve(t)}catch(t){return L.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):L.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):L.reject(t)}static resolve(e){return new L((t,n)=>{t(e)})}static reject(e){return new L((t,n)=>{n(e)})}static waitFor(e){return new L((t,n)=>{let r=0,i=0,o=!1;e.forEach(l=>{++r,l.next(()=>{++i,o&&i===r&&t()},u=>n(u))}),o=!0,i===r&&t()})}static or(e){let t=L.resolve(!1);for(const n of e)t=t.next(r=>r?L.resolve(r):n());return t}static forEach(e,t){const n=[];return e.forEach((r,i)=>{n.push(t.call(this,r,i))}),this.waitFor(n)}static mapArray(e,t){return new L((n,r)=>{const i=e.length,o=new Array(i);let l=0;for(let u=0;u<i;u++){const c=u;t(e[c]).next(B=>{o[c]=B,++l,l===i&&n(o)},B=>r(B))}})}static doWhile(e,t){return new L((n,r)=>{const i=()=>{e()===!0?t().next(()=>{i()},r):n()};i()})}}function Jb(s){const e=s.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function wr(s){return s.name==="IndexedDbTransactionError"}/**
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
 */const nf="LruGarbageCollector",jb=1048576;function sf([s,e],[t,n]){const r=ce(s,t);return r===0?ce(e,n):r}class qb{constructor(e){this.ui=e,this.buffer=new Pe(sf),this.ci=0}li(){return++this.ci}Ei(e){const t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{const n=this.buffer.last();sf(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}}class Kb{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){K(nf,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){wr(t)?K(nf,"Ignoring IndexedDB error during garbage collection: ",t):await yr(t)}await this.Ti(3e5)})}}class zb{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return L.resolve(Ha.Lr);const n=new qb(t);return this.Pi.forEachTarget(e,r=>n.Ei(r.sequenceNumber)).next(()=>this.Pi.Ri(e,r=>n.Ei(r))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Pi.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(K("LruGarbageCollector","Garbage collection skipped; disabled"),L.resolve(tf)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(K("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),tf):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let n,r,i,o,l,u,c;const B=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(f=>(f>this.params.maximumSequenceNumbersToCollect?(K("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),r=this.params.maximumSequenceNumbersToCollect):r=f,o=Date.now(),this.nthSequenceNumber(e,r))).next(f=>(n=f,l=Date.now(),this.removeTargets(e,n,t))).next(f=>(i=f,u=Date.now(),this.removeOrphanedDocuments(e,n))).next(f=>(c=Date.now(),Js()<=Be.DEBUG&&K("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-B}ms
	Determined least recently used ${r} in `+(l-o)+`ms
	Removed ${i} targets in `+(u-l)+`ms
	Removed ${f} documents in `+(c-u)+`ms
Total Duration: ${c-B}ms`),L.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:i,documentsRemoved:f})))}}function Wb(s,e){return new zb(s,e)}/**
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
 */const ig="firestore.googleapis.com",rf=!0;class of{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new z(M.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=ig,this.ssl=rf}else this.host=e.host,this.ssl=e.ssl??rf;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=rg;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<jb)throw new z(M.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(mD("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=tg(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new z(M.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new z(M.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new z(M.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new z(M.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,r){return n.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(n,r){if(n===r)return!0;if(!n||!r)return!1;const i=Object.keys(n),o=Object.keys(r);if(i.length!==o.length)return!1;for(const l of i)if(n[l]!==r[l])return!1;return!0})(this._customHeaders,e._customHeaders)}}let Ua=class{constructor(e,t,n,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new of({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new z(M.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new z(M.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new of(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new Ib;switch(n.type){case"firstParty":return new vb(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new z(M.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const n=ef.get(t);n&&(K(Vb,"Removing Datastore"),ef.delete(t),n.terminate())})(this),Promise.resolve()}};function $b(s,e,t,n={}){s=ia(s,Ua);const r=Li(e),i=s._getSettings(),o={...i,emulatorOptions:s._getEmulatorOptions()},l=`${e}:${t}`;r&&Xf(`https://${l}`),i.host!==ig&&i.host!==l&&Gt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const u={...i,host:l,ssl:r,emulatorOptions:n};if(!ws(u,o)&&(s._setSettings(u),n.mockUserToken)){let c,B;if(typeof n.mockUserToken=="string")c=n.mockUserToken,B=et.MOCK_USER;else{c=zy(n.mockUserToken,s._app?.options.projectId);const f=n.mockUserToken.sub||n.mockUserToken.user_id;if(!f)throw new z(M.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");B=new et(f)}s._authCredentials=new Db(new eg(c,B))}}/**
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
 */class Ja{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new Ja(this.firestore,e,this._query)}}class qe{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Un(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new qe(this.firestore,e,this._key)}toJSON(){return{type:qe._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(ji(t,qe._jsonSchema))return new qe(e,n||null,new Z(pe.fromString(t.referencePath)))}}qe._jsonSchemaVersion="firestore/documentReference/1.0",qe._jsonSchema={type:Re("string",qe._jsonSchemaVersion),referencePath:Re("string")};class Un extends Ja{constructor(e,t,n){super(e,t,Gm(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new qe(this.firestore,null,new Z(e))}withConverter(e){return new Un(this.firestore,e,this._path)}}function Ms(s,e,...t){if(s=$e(s),lm("collection","path",e),s instanceof Ua){const n=pe.fromString(e,...t);return Ad(n),new Un(s,null,n)}{if(!(s instanceof qe||s instanceof Un))throw new z(M.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const n=s._path.child(pe.fromString(e,...t));return Ad(n),new Un(s.firestore,null,n)}}function kn(s,e,...t){if(s=$e(s),arguments.length===1&&(e=dc.newId()),lm("doc","path",e),s instanceof Ua){const n=pe.fromString(e,...t);return vd(n),new qe(s,null,new Z(n))}{if(!(s instanceof qe||s instanceof Un))throw new z(M.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const n=s._path.child(pe.fromString(e,...t));return vd(n),new qe(s.firestore,s instanceof Un?s.converter:null,new Z(n))}}/**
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
 */class Pc{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}}/**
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
 */class mt{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(n,r){if(n.length!==r.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==r[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:mt._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ji(e,mt._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new mt(e.vectorValues);throw new z(M.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}mt._jsonSchemaVersion="firestore/vectorValue/1.0",mt._jsonSchema={type:Re("string",mt._jsonSchemaVersion),vectorValues:Re("object")};/**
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
 */const Qb=/^__.*__$/;class Yb{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new ts(e,this.data,this.fieldMask,t,this.fieldTransforms):new Ki(e,this.data,t,this.fieldTransforms)}}class og{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new ts(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function ag(s){switch(s){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ee(40011,{dataSource:s})}}class Nc{constructor(e,t,n,r,i,o){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=r,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new Nc({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){const t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePathSegment(e),n}childContextForFieldPath(e){const t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePath(),n}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return ya(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(ag(this.dataSource)&&Qb.test(e))throw this.createError('Document fields cannot begin and end with "__"')}}class Xb{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||Va(e)}createContext(e,t,n,r=!1){return new Nc({dataSource:e,methodName:t,targetDoc:n,path:bt.emptyPath(),arrayElement:!1,hasConverter:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Zb(s){const e=s._freezeSettings(),t=Va(s._databaseId);return new Xb(s._databaseId,!!e.ignoreUndefinedProperties,t)}function e0(s,e,t,n,r,i={}){const o=s.createContext(i.merge||i.mergeFields?2:0,e,t,r);Oc("Data must be an object, but it was:",o,n);const l=lg(n,o);let u,c;if(i.merge)u=new It(o.fieldMask),c=o.fieldTransforms;else if(i.mergeFields){const B=[];for(const f of i.mergeFields){const g=dr(e,f,t);if(!o.contains(g))throw new z(M.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);Bg(B,g)||B.push(g)}u=new It(B),c=o.fieldTransforms.filter(f=>u.covers(f.field))}else u=null,c=o.fieldTransforms;return new Yb(new at(l),u,c)}class ja extends Rc{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof ja}}function t0(s,e,t,n){const r=s.createContext(1,e,t);Oc("Data must be an object, but it was:",r,n);const i=[],o=at.empty();es(n,(u,c)=>{const B=hg(e,u,t);c=$e(c);const f=r.childContextForFieldPath(B);if(c instanceof ja)i.push(B);else{const g=vs(c,f);g!=null&&(i.push(B),o.set(B,g))}});const l=new It(i);return new og(o,l,r.fieldTransforms)}function n0(s,e,t,n,r,i){const o=s.createContext(1,e,t),l=[dr(e,n,t)],u=[r];if(i.length%2!=0)throw new z(M.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<i.length;g+=2)l.push(dr(e,i[g])),u.push(i[g+1]);const c=[],B=at.empty();for(let g=l.length-1;g>=0;--g)if(!Bg(c,l[g])){const w=l[g];let p=u[g];p=$e(p);const S=o.childContextForFieldPath(w);if(p instanceof ja)c.push(w);else{const O=vs(p,S);O!=null&&(c.push(w),B.set(w,O))}}const f=new It(c);return new og(B,f,o.fieldTransforms)}function vs(s,e,t){if(cg(s=$e(s)))return Oc("Unsupported field value:",e,s),lg(s,e);if(s instanceof Rc)return(function(r,i){if(!ag(i.dataSource))throw i.createError(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${r._methodName}() is not currently supported inside arrays`);const o=r._toFieldTransform(i);o&&i.fieldTransforms.push(o)})(s,e),null;if(s===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),s instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(r,i){const o=[];let l=0;for(const u of r){let c=vs(u,i.childContextForArray(l));c==null&&(c={nullValue:"NULL_VALUE"}),o.push(c),l++}return{arrayValue:{values:o}}})(s,e)}return(function(r,i,o){if((r=$e(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Oa(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const l=Ce.fromDate(r);return{timestampValue:ui(i.serializer,l)}}if(r instanceof Ce){const l=new Ce(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:ui(i.serializer,l)}}if(ug(r)){const l=Ce.fromInstant(r),u=new Ce(l.seconds,1e3*Math.floor(l.nanoseconds/1e3));return{timestampValue:ui(i.serializer,u)}}if(r instanceof en)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof lt)return r.subtype===0?{bytesValue:Pu(i.serializer,r._byteString)}:(function(u,c){const B=c.toUint8Array(),f=new Uint8Array(B.length+1);return f[0]=c.subtype,f.set(B,1),{mapValue:{fields:{[Na]:{bytesValue:Pu(u,ve.fromUint8Array(f))}}}}})(i.serializer,r);if(r instanceof qe){const l=i.databaseId,u=r.firestore._databaseId;if(!u.isEqual(l))throw i.createError(`Document reference is for database ${u.projectId}/${u.database} but should be for database ${l.projectId}/${l.database}`);return{referenceValue:Tc(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof mt)return(function(u,c){const B=u instanceof mt?u.toArray():u;return{mapValue:{fields:{[gc]:{stringValue:Cc},[yi]:{arrayValue:{values:B.map(g=>{if(typeof g!="number")throw c.createError("VectorValues must only contain numeric values.");return wc(c.serializer,g)})}}}}}})(r,i);if(r instanceof Pc)return(function(u){return{mapValue:{fields:{[Fn]:{mapValue:{fields:{[aa]:{stringValue:u.pattern},[la]:{stringValue:u.options}}}}}}}})(r);if(r instanceof vc)return(function(u){return{mapValue:{fields:{[wi]:{stringValue:u.value}}}}})(r);if(r instanceof kc)return(function(u){return{mapValue:{fields:{[ks]:Zs(u.value)}}}})(r);if(r instanceof Sc)return(function(u){return{mapValue:{fields:{[Kn]:{stringValue:u.stringValue}}}}})(r);if(r instanceof Ac)return(function(u){return{mapValue:{fields:{[ms]:{mapValue:{fields:{[ua]:Zs(u.seconds),[ca]:Zs(u.increment)}}}}}}})(r);if(r instanceof fn)return(function(){return{mapValue:{fields:{[pm]:{nullValue:"NULL_VALUE"}}}}})();if(r instanceof dn)return(function(){return{mapValue:{fields:{[yc]:{nullValue:"NULL_VALUE"}}}}})();if(Zm(r))return r._toProto(i.serializer);throw i.createError(`Unsupported field value: ${fc(r)}`)})(s,e)}function lg(s,e){const t={};return am(s)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):es(s,(n,r)=>{const i=vs(r,e.childContextForField(n));i!=null&&(t[n]=i)}),{mapValue:{fields:t}}}function ug(s){if(typeof s!="object"||s===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&s instanceof Temporal.Instant)return!0;const e=s;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function cg(s){return!(typeof s!="object"||s===null||s instanceof Array||s instanceof Date||s instanceof Ce||s instanceof en||s instanceof lt||s instanceof qe||s instanceof Rc||s instanceof mt||s instanceof fn||s instanceof dn||s instanceof kc||s instanceof Sc||s instanceof Pc||s instanceof vc||s instanceof Ac||ug(s)||Zm(s))}function Oc(s,e,t){if(!cg(t)||!Ji(t)){const n=fc(t);throw n==="an object"?e.createError(s+" a custom object"):e.createError(s+" "+n)}}function dr(s,e,t){if((e=$e(e))instanceof Ga)return e._internalPath;if(typeof e=="string")return hg(s,e);throw ya("Field path arguments must be of type string or ",s,!1,void 0,t)}const s0=new RegExp("[~\\*/\\[\\]]");function hg(s,e,t){if(e.search(s0)>=0)throw ya(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,s,!1,void 0,t);try{return new Ga(...e.split("."))._internalPath}catch{throw ya(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,s,!1,void 0,t)}}function ya(s,e,t,n,r){const i=n&&!n.isEmpty(),o=r!==void 0;let l=`Function ${e}() called with invalid data`;t&&(l+=" (via `toFirestore()`)"),l+=". ";let u="";return(i||o)&&(u+=" (found",i&&(u+=` in field ${n}`),o&&(u+=` in document ${r}`),u+=")"),new z(M.INVALID_ARGUMENT,l+s+u)}function Bg(s,e){return s.some(t=>t.isEqual(e))}function dg(s){return typeof s._readUserData=="function"}/**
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
 */class st{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){const n=at.empty();for(const r in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(r)){const i=this.optionDefinitions[r];if(r in e){const o=e[r];let l;i.nestedOptions&&Ji(o)?l={mapValue:{fields:new st(i.nestedOptions).getOptionsProto(t,o)}}:o&&(l=vs(o,t)??void 0),l&&n.set(bt.fromServerFormat(i.serverName),l)}}return n}getOptionsProto(e,t,n){const r=this._getKnownOptions(t,e);if(n){const i=new Map(pD(n,(o,l)=>[bt.fromServerFormat(l),o!==void 0?vs(o,e):null]));r.setAll(i)}return r.value.mapValue.fields??{}}}/**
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
 */function r0(s){return typeof s=="object"&&s!==null&&!!("nullValue"in s&&(s.nullValue===null||s.nullValue==="NULL_VALUE")||"booleanValue"in s&&(s.booleanValue===null||typeof s.booleanValue=="boolean")||"integerValue"in s&&(s.integerValue===null||typeof s.integerValue=="number"||typeof s.integerValue=="string")||"doubleValue"in s&&(s.doubleValue===null||typeof s.doubleValue=="number")||"timestampValue"in s&&(s.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(s.timestampValue))||"stringValue"in s&&(s.stringValue===null||typeof s.stringValue=="string")||"bytesValue"in s&&(s.bytesValue===null||s.bytesValue instanceof Uint8Array)||"referenceValue"in s&&(s.referenceValue===null||typeof s.referenceValue=="string")||"geoPointValue"in s&&(s.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(s.geoPointValue))||"arrayValue"in s&&(s.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(s.arrayValue))||"mapValue"in s&&(s.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!Ji(t.fields))})(s.mapValue))||"fieldReferenceValue"in s&&(s.fieldReferenceValue===null||typeof s.fieldReferenceValue=="string")||"functionValue"in s&&(s.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(s.functionValue))||"pipelineValue"in s&&(s.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(s.pipelineValue)))}function i0(s){return new mt(s)}/**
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
 */function U(s){let e;return s instanceof ns?s:(e=Ji(s)?c0(s):s instanceof Array?h0(s):fg(s,void 0),e)}function Wl(s){if(s instanceof ns)return s;if(s instanceof mt)return Si(s);if(Array.isArray(s))return Si(i0(s));throw new Error("Unsupported value: "+typeof s)}function qa(s){return fm(s)?Ko(s):U(s)}class ns{constructor(){this._protoValueType="ProtoValue"}add(e){return new x("add",[this,U(e)],"add")}asBoolean(){if(this instanceof $n)return this;if(this instanceof _r)return new mg(this);if(this instanceof Er)return new u0(this);if(this instanceof x)return new pg(this);throw new z("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new x("subtract",[this,U(e)],"subtract")}multiply(e){return new x("multiply",[this,U(e)],"multiply")}divide(e){return new x("divide",[this,U(e)],"divide")}mod(e){return new x("mod",[this,U(e)],"mod")}equal(e){return new x("equal",[this,U(e)],"equal").asBoolean()}notEqual(e){return new x("not_equal",[this,U(e)],"notEqual").asBoolean()}lessThan(e){return new x("less_than",[this,U(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new x("less_than_or_equal",[this,U(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new x("greater_than",[this,U(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new x("greater_than_or_equal",[this,U(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){const n=[e,...t].map(r=>U(r));return new x("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new x("array_contains",[this,U(e)],"arrayContains").asBoolean()}arrayContainsAll(e){const t=Array.isArray(e)?new ti(e.map(U),"arrayContainsAll"):e;return new x("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){const t=Array.isArray(e)?new ti(e.map(U),"arrayContainsAny"):e;return new x("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new x("array_reverse",[this])}arrayLength(){return new x("array_length",[this],"arrayLength")}equalAny(e){const t=Array.isArray(e)?new ti(e.map(U),"equalAny"):e;return new x("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){const t=Array.isArray(e)?new ti(e.map(U),"notEqualAny"):e;return new x("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new x("exists",[this],"exists").asBoolean()}charLength(){return new x("char_length",[this],"charLength")}like(e){return new x("like",[this,U(e)],"like").asBoolean()}regexContains(e){return new x("regex_contains",[this,U(e)],"regexContains").asBoolean()}regexFind(e){return new x("regex_find",[this,U(e)],"regexFind")}regexFindAll(e){return new x("regex_find_all",[this,U(e)],"regexFindAll")}regexMatch(e){return new x("regex_match",[this,U(e)],"regexMatch").asBoolean()}stringContains(e){return new x("string_contains",[this,U(e)],"stringContains").asBoolean()}startsWith(e){return new x("starts_with",[this,U(e)],"startsWith").asBoolean()}endsWith(e){return new x("ends_with",[this,U(e)],"endsWith").asBoolean()}toLower(){return new x("to_lower",[this],"toLower")}toUpper(){return new x("to_upper",[this],"toUpper")}trim(e){const t=[this];return e&&t.push(U(e)),new x("trim",t,"trim")}ltrim(e){const t=[this];return e&&t.push(U(e)),new x("ltrim",t,"ltrim")}rtrim(e){const t=[this];return e&&t.push(U(e)),new x("rtrim",t,"rtrim")}type(){return new x("type",[this])}isType(e){return new x("is_type",[this,Si(e)],"isType").asBoolean()}stringConcat(e,...t){const n=[e,...t].map(U);return new x("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new x("string_index_of",[this,U(e)],"stringIndexOf")}stringRepeat(e){return new x("string_repeat",[this,U(e)],"stringRepeat")}stringReplaceAll(e,t){return new x("string_replace_all",[this,U(e),U(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new x("string_replace_one",[this,U(e),U(t)],"stringReplaceOne")}concat(e,...t){const n=[e,...t].map(U);return new x("concat",[this,...n],"concat")}reverse(){return new x("reverse",[this],"reverse")}arrayFilter(e,t){return new x("array_filter",[this,U(e),t],"arrayFilter")}arrayTransform(e,t){return new x("array_transform",[this,U(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new x("array_transform",[this,U(e),U(t),n],"arrayTransformWithIndex")}arraySlice(e,t){const n=[this,U(e)];return t!==void 0&&n.push(U(t)),new x("array_slice",n,"arraySlice")}arrayFirst(){return new x("array_first",[this],"arrayFirst")}arrayFirstN(e){return new x("array_first_n",[this,U(e)],"arrayFirstN")}arrayLast(){return new x("array_last",[this],"arrayLast")}arrayLastN(e){return new x("array_last_n",[this,U(e)],"arrayLastN")}arrayMaximum(){return new x("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new x("maximum_n",[this,U(e)],"arrayMaximumN")}arrayMinimum(){return new x("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new x("minimum_n",[this,U(e)],"arrayMinimumN")}arrayIndexOf(e){return new x("array_index_of",[this,U(e),U("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new x("array_index_of",[this,U(e),U("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new x("array_index_of_all",[this,U(e)],"arrayIndexOfAll")}byteLength(){return new x("byte_length",[this],"byteLength")}ceil(){return new x("ceil",[this])}floor(){return new x("floor",[this])}abs(){return new x("abs",[this])}exp(){return new x("exp",[this])}mapGet(e){return new x("map_get",[this,Si(e)],"mapGet")}mapSet(e,t,...n){const r=[this,U(e),U(t),...n.map(U)];return new x("map_set",r,"mapSet")}mapKeys(){return new x("map_keys",[this],"mapKeys")}mapValues(){return new x("map_values",[this],"mapValues")}mapEntries(){return new x("map_entries",[this],"mapEntries")}getField(e){return new x("get_field",[this,U(e)],"get_field")}count(){return _t._create("count",[this],"count")}sum(){return _t._create("sum",[this],"sum")}average(){return _t._create("average",[this],"average")}minimum(){return _t._create("minimum",[this],"minimum")}maximum(){return _t._create("maximum",[this],"maximum")}first(){return _t._create("first",[this],"first")}last(){return _t._create("last",[this],"last")}arrayAgg(){return _t._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return _t._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return _t._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){const n=[e,...t];return new x("maximum",[this,...n.map(U)],"logicalMaximum")}logicalMinimum(e,...t){const n=[e,...t];return new x("minimum",[this,...n.map(U)],"minimum")}vectorLength(){return new x("vector_length",[this],"vectorLength")}cosineDistance(e){return new x("cosine_distance",[this,Wl(e)],"cosineDistance")}dotProduct(e){return new x("dot_product",[this,Wl(e)],"dotProduct")}euclideanDistance(e){return new x("euclidean_distance",[this,Wl(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new x("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new x("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new x("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new x("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new x("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new x("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new x("timestamp_add",[this,U(e),U(t)],"timestampAdd")}timestampSubtract(e,t){return new x("timestamp_subtract",[this,U(e),U(t)],"timestampSubtract")}timestampDiff(e,t){return new x("timestamp_diff",[this,qa(e),U(t)],"timestampDiff")}timestampExtract(e,t){const n=[this,U(e)];return t&&n.push(U(t)),new x("timestamp_extract",n,"timestampExtract")}documentId(){return new x("document_id",[this],"documentId")}parent(){return new x("parent",[this],"parent")}substring(e,t){const n=U(e);return new x("substring",t===void 0?[this,n]:[this,n,U(t)],"substring")}arrayGet(e){return new x("array_get",[this,U(e)],"arrayGet")}isError(){return new x("is_error",[this],"isError").asBoolean()}ifError(e){const t=new x("if_error",[this,U(e)],"ifError");return e instanceof $n?t.asBoolean():t}isAbsent(){return new x("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new x("map_remove",[this,U(e)],"mapRemove")}mapMerge(e,...t){const n=U(e),r=t.map(U);return new x("map_merge",[this,n,...r],"mapMerge")}pow(e){return new x("pow",[this,U(e)])}trunc(e){return e===void 0?new x("trunc",[this]):new x("trunc",[this,U(e)],"trunc")}round(e){return e===void 0?new x("round",[this]):new x("round",[this,U(e)],"round")}collectionId(){return new x("collection_id",[this])}length(){return new x("length",[this])}ln(){return new x("ln",[this])}sqrt(){return new x("sqrt",[this])}stringReverse(){return new x("string_reverse",[this])}ifAbsent(e){return new x("if_absent",[this,U(e)],"ifAbsent")}ifNull(e){return new x("if_null",[this,U(e)],"ifNull")}coalesce(e,...t){return new x("coalesce",[this,U(e),...t.map(U)],"coalesce")}join(e){return new x("join",[this,U(e)],"join")}log10(){return new x("log10",[this])}arraySum(){return new x("sum",[this])}split(e){return new x("split",[this,U(e)])}timestampTruncate(e,t){const n=[this,U(e)];return t&&n.push(U(t)),new x("timestamp_trunc",n)}ascending(){return B0(this)}descending(){return d0(this)}as(e){return new a0(this,e,"as")}}class _t{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){const r=new _t(e,t);return r._methodName=n,r}as(e){return new o0(this,e,"as")}over(e){return new p0(this.name,this.params,new f0(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}}class o0{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}}class a0{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}}class ti extends ns{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}}class Er extends ns{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new x("geo_distance",[this,U(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}}function Ko(s){return l0(s,"field")}function l0(s,e){return new Er(typeof s=="string"?Wt===s?_b()._internalPath:dr("field",s):s._internalPath,e)}class _r extends ns{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){const t=new _r(e,void 0);return t._protoValue=e,t}_toProto(e){return Q(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,r0(this._protoValue)||(this._protoValue=vs(this.value,e))}}function Si(s,e){return fg(s,"constant")}function fg(s,e){const t=new _r(s,e);return typeof s=="boolean"?new mg(t):t}class x extends ns{constructor(e,t,n,r){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),r!==void 0&&(this._options=r)}get _optionsUtil(){return new st({})}_toProto(e){const t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}}class $n extends ns{get _methodName(){return this._expr._methodName}countIf(){return _t._create("count_if",[this],"countIf")}not(){return new x("not",[this],"not").asBoolean()}conditional(e,t){return new x("conditional",[this,e,t],"conditional")}ifError(e){const t=U(e),n=new x("if_error",[this,t],"ifError");return t instanceof $n?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}}class pg extends $n{constructor(e){super(),this._expr=e,this.expressionType="Function"}}class mg extends $n{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}}class u0 extends $n{constructor(e){super(),this._expr=e,this.expressionType="Field"}}function c0(s,e){const t=[];for(const n in s)if(Object.prototype.hasOwnProperty.call(s,n)){const r=s[n];t.push(Si(n)),t.push(U(r))}return new x("map",t,"map")}function h0(s){return(function(t,n){return new x("array",t.map(r=>U(r)),n)})(s,"array")}function B0(s){return new gg(qa(s),"ascending","ascending")}function d0(s){return new gg(qa(s),"descending","descending")}class gg{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:Ca(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}}function $l(s){return s instanceof ns}class f0{constructor(e){this._protoValueType="ProtoValue";const t=e.sort;this.partition=(e.partition??[]).map(qa),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){const t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(n=>n._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(n=>n._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(const t of[this.documents,this.range])t!==void 0&&($l(t.preceding)&&t.preceding._readUserData(e),$l(t.following)&&t.following._readUserData(e))}frameToProto(e,t){const n={};t.preceding!==void 0&&(n.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(n.following=this.frameBoundToProto(e,t.following,"following"));const r=t.unit;return r!==void 0&&(n.unit=Ca(r)),{mapValue:{fields:n}}}frameBoundToProto(e,t,n){if(typeof t=="number")return Oa(e,t);if(fm(t))return Ca(t);if($l(t))return t._toProto(e);throw new z("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}}class p0{constructor(e,t=[],n,r){this.name=e,this.params=t,this.window=n,this._methodName=r,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new m0(this,e,"as")}_toProto(e){const t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}}class m0{constructor(e,t,n){this.windowFunction=e,this.alias=t,this._methodName=n}_readUserData(e){this.windowFunction._readUserData(e)}}class vt{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}}class Cg extends vt{get _name(){return"add_fields"}get _optionsUtil(){return new st({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Ai(e,this.fields)]}}_readUserData(e){super._readUserData(e),Qn(this.fields,e)}}class yg extends vt{get _name(){return"aggregate"}get _optionsUtil(){return new st({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Ai(e,this.accumulators),Ai(e,this.groups)]}}_readUserData(e){super._readUserData(e),Qn(this.groups,e),Qn(this.accumulators,e)}}class wg extends vt{get _name(){return"distinct"}get _optionsUtil(){return new st({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Ai(e,this.groups)]}}_readUserData(e){super._readUserData(e),Qn(this.groups,e)}}class Ka extends vt{get _name(){return"collection"}get _optionsUtil(){return new st({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=C0(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}}class za extends vt{get _name(){return"collection_group"}get _optionsUtil(){return new st({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}}class xc extends vt{get _name(){return"database"}get _optionsUtil(){return new st({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}}class Fc extends vt{get _name(){return"documents"}get _optionsUtil(){return new st({})}constructor(e,t){if(super(t),!e||e.length===0)throw new z(M.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");const n=e.map(i=>i.startsWith("/")?i:"/"+i),r=new Set(n);if(r.size!==n.length)throw new z(M.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=n,this.wi=r}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}}class Wa extends vt{get _name(){return"where"}get _optionsUtil(){return new st({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),Qn(this.condition,e)}}class As extends vt{get _name(){return"limit"}get _optionsUtil(){return new st({})}constructor(e,t){Q(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[Oa(e,this.limit)]}}}class af extends vt{get _name(){return"offset"}get _optionsUtil(){return new st({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[Oa(e,this.offset)]}}}class g0 extends vt{get _name(){return"select"}get _optionsUtil(){return new st({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Ai(e,this.selections)]}}_readUserData(e){super._readUserData(e),Qn(this.selections,e)}}class pn extends vt{get _name(){return"sort"}get _optionsUtil(){return new st({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),Qn(this.orderings,e)}}class Lc extends vt{get _name(){return"replace_with"}get _optionsUtil(){return new st({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),Ca(Lc.Si)]}}_readUserData(e){super._readUserData(e),Qn(this.map,e)}}Lc.Si="full_replace";function C0(s){const e=typeof s=="string"?s:s.path;return e.startsWith("/")?e:"/"+e}function Qn(s,e){return dg(s)?s._readUserData(e):Array.isArray(s)?s.forEach(t=>t._readUserData(e)):s instanceof Map?s.forEach(t=>t._readUserData(e)):Object.values(s).forEach(t=>t._readUserData(e)),s}/**
 * @license
 * Copyright 2026 Google LLC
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
 */class ci{constructor(e,t,n,r){this._db=e,this.userDataReader=t,this._userDataWriter=n,this.stages=r}Fi(e,t){const n=this.userDataReader.createContext(3,e);return dg(t)?t._readUserData(n):Array.isArray(t)?t.forEach(r=>r._readUserData(n)):t.forEach(r=>r._readUserData(n)),t}where(e){const t=this.stages.map(n=>n);return this.Fi("where",e),t.push(new Wa(e,{})),new ci(this._db,this.userDataReader,this._userDataWriter,t)}limit(e){const t=this.stages.map(n=>n);return t.push(new As(e,{})),new ci(this._db,this.userDataReader,this._userDataWriter,t)}sort(e,...t){const n=this.stages.map(r=>r);return"orderings"in e?n.push(new pn(this.Fi("sort",e.orderings),{})):n.push(new pn(this.Fi("sort",[e,...t]),{})),new ci(this._db,this.userDataReader,this._userDataWriter,n)}Oi(e){return{pipeline:{stages:this.stages.map(t=>t._toProto(e))}}}}// Copyright 2024 Google LLC* @license
class ot{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return $a(this)}getPipelineCollectionGroup(){return Mc(this)}getPipelineCollectionId(){return y0(this)}getPipelineDocuments(){return Fu(this)}getPipelineFlavor(){return(function(t){let n="exact";return t.stages.forEach((r,i)=>{r._name!==wg.name&&r._name!==yg.name||(n="keyless"),r._name===g0.name&&n==="exact"&&(n="augmented"),r._name===Cg.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")}),n})(this)}getPipelineSourceType(){return Jn(this)}}function Jn(s){const e=s.stages[0];return e instanceof Ka||e instanceof za||e instanceof xc||e instanceof Fc?e._name:"unknown"}function $a(s){if(Jn(s)==="collection")return s.stages[0].gi}function Mc(s){if(Jn(s)==="collection_group")return s.stages[0].collectionId}function y0(s){switch(Jn(s)){case"collection":return pe.fromString($a(s)).lastSegment();case"collection_group":return Mc(s);default:return}}function Fu(s){if(Jn(s)==="documents")return s.stages[0].yi}class b{constructor(e,t){this.type=e,this.value=t}static Mi(){return new b("ERROR",void 0)}static Ni(){return new b("UNSET",void 0)}static Bi(){return new b("NULL",cr)}static newValue(e){return Dt(e)?new b("NULL",cr):(function(n){return!!n&&"booleanValue"in n})(e)?new b("BOOLEAN",e):$t(e)?new b("INT",e):Qt(e)?new b("DOUBLE",e):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(e)?new b("TIMESTAMP",e):(function(n){return!!n&&"stringValue"in n})(e)?new b("STRING",e):(function(n){return!!n&&"bytesValue"in n})(e)?new b("BYTES",e):e.referenceValue?new b("REFERENCE",e):e.geoPointValue?new b("GEO_POINT",e):Br(e)?new b("ARRAY",e):vu(e)?new b("VECTOR",e):Cs(e)?new b("MAP",e):new b("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}}function hi(s){if(!s.Li())return s.value}function Eg(s){return s instanceof $n?s._expr:s}function se(s){if((s=Eg(s))instanceof Er)return new w0(s);if(s instanceof _r)return new E0(s);if(s instanceof ti)return new _0(s);if(s instanceof x){if(s.name==="add")return new b0(s);if(s.name==="subtract")return new T0(s);if(s.name==="multiply")return new v0(s);if(s.name==="divide")return new A0(s);if(s.name==="mod")return new S0(s);if(s.name==="and")return new R0(s);if(s.name==="equal")return new U0(s);if(s.name==="not_equal")return new J0(s);if(s.name==="less_than")return new j0(s);if(s.name==="less_than_or_equal")return new q0(s);if(s.name==="greater_than")return new K0(s);if(s.name==="greater_than_or_equal")return new z0(s);if(s.name==="array_concat")return new W0(s);if(s.name==="array_reverse")return new $0(s);if(s.name==="array_contains")return new Q0(s);if(s.name==="array_contains_all")return new Y0(s);if(s.name==="array_contains_any")return new X0(s);if(s.name==="array_length")return new Z0(s);if(s.name==="array_element")return new eT(s);if(s.name==="equal_any")return new _g(s);if(s.name==="not_equal_any")return new P0(s);if(s.name==="is_nan")return new N0(s);if(s.name==="is_not_nan")return new O0(s);if(s.name==="is_null")return new x0(s);if(s.name==="is_not_null")return new F0(s);if(s.name==="is_error")return new L0(s);if(s.name==="exists")return new M0(s);if(s.name==="not")return new Qa(s);if(s.name==="or")return new k0(s);if(s.name==="xor")return new Vc(s);if(s.name==="conditional")return new V0(s);if(s.name==="maximum")return new G0(s);if(s.name==="minimum")return new H0(s);if(s.name==="reverse")return new tT(s);if(s.name==="replace_first")return new nT(s);if(s.name==="replace_all")return new sT(s);if(s.name==="char_length")return new rT(s);if(s.name==="byte_length")return new iT(s);if(s.name==="like")return new oT(s);if(s.name==="regex_contains")return new aT(s);if(s.name==="regex_match")return new lT(s);if(s.name==="string_contains")return new uT(s);if(s.name==="starts_with")return new cT(s);if(s.name==="ends_with")return new hT(s);if(s.name==="to_lower")return new BT(s);if(s.name==="to_upper")return new dT(s);if(s.name==="trim")return new fT(s);if(s.name==="string_concat")return new pT(s);if(s.name==="map_get")return new mT(s);if(s.name==="cosine_distance")return new gT(s);if(s.name==="dot_product")return new CT(s);if(s.name==="euclidean_distance")return new yT(s);if(s.name==="vector_length")return new wT(s);if(s.name==="unix_micros_to_timestamp")return new bT(s);if(s.name==="timestamp_to_unix_micros")return new AT(s);if(s.name==="unix_millis_to_timestamp")return new TT(s);if(s.name==="timestamp_to_unix_millis")return new ST(s);if(s.name==="unix_seconds_to_timestamp")return new vT(s);if(s.name==="timestamp_to_unix_seconds")return new RT(s);if(s.name==="timestamp_add")return new kT(s);if(s.name==="timestamp_subtract")return new PT(s)}throw new Error(`Unknown Expr : ${s}`)}class w0{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===Wt)return b.newValue({referenceValue:ga(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return b.newValue({timestampValue:qo(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return b.newValue({timestampValue:qo(e.serializer,t.createTime)});const n=t.data.field(this.expr._fieldPath);return n?pc(n)?b.newValue((function(i,o){if(i.serverTimestampBehavior==="estimate")return{timestampValue:qo(i.serializer,ie.fromTimestamp(ur(o)))};if(i.serverTimestampBehavior==="previous"){const l=qi(o);if(l)return l}return{nullValue:"NULL_VALUE"}})(e,n)):b.newValue(n):b.Ni()}}class E0{constructor(e){this.expr=e}evaluate(e,t){return b.newValue(this.expr._getValue())}}class _0{constructor(e){this.expr=e}evaluate(e,t){const n=this.expr.fi.map(r=>se(r).evaluate(e,t));return n.some(r=>r.Li())?b.Mi():b.newValue({arrayValue:{values:n.map(r=>r.value)}})}}function Qe(s){return Qt(s)?Number(s.doubleValue):Number(s.integerValue)}function rn(s){return BigInt(s.integerValue)}const I0=BigInt("0x7fffffffffffffff"),D0=-BigInt("0x8000000000000000");class $i{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length>=2,24778);const n=se(this.expr.params[0]).evaluate(e,t),r=se(this.expr.params[1]).evaluate(e,t);let i=this.Ui(n,r);for(const o of this.expr.params.slice(2)){const l=se(o).evaluate(e,t);i=this.Ui(i,l)}return i}Ui(e,t){if(e.Li()||t.Li())return b.Mi();if(e.$i()||t.$i())return b.Bi();const n=e.value,r=t.value;if(!Qt(n)&&!$t(n)||!Qt(r)&&!$t(r))return b.Mi();if(Qt(n)||Qt(r)){const i=this.ki(n,r);return i?b.newValue(i):b.Mi()}if($t(n)&&$t(r)){const i=this.Qi(n,r);return i===void 0?b.Mi():typeof i=="number"?b.newValue({doubleValue:i}):i<D0||i>I0?b.Mi():b.newValue({integerValue:`${i}`})}return b.Mi()}}function _n(s,e){return Ne(s)!==Ne(e)?"TYPE_MISMATCH":je(s)||je(e)?"NOT_EQ":Dt(s)&&Dt(e)?"EQ":Dt(s)||Dt(e)?"NULL":Br(s)&&Br(e)?(function(n,r){if(n.values?.length!==r.values?.length)return"NOT_EQ";let i=!1;for(let o=0;o<(n.values?.length??0);o++){const l=n.values[o],u=r.values[o];switch(_n(l,u)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:ee(44609,{qi:l,Ki:u})}}return i?"NULL":"EQ"})(s.arrayValue,e.arrayValue):vu(s)&&vu(e)||Cs(s)&&Cs(e)?(function(n,r){const i=n.fields||{},o=r.fields||{};if(bs(i)!==bs(o))return"NOT_EQ";let l=!1;for(const u in i)if(i.hasOwnProperty(u)){if(o[u]===void 0)return"NOT_EQ";switch(_n(i[u],o[u])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":l=!0}}return l?"NULL":"EQ"})(s.mapValue,e.mapValue):(function(n,r){return Ot(n,r,{xe:!1,be:!0,Se:!0})})(s,e)?"EQ":"NOT_EQ"}class b0 extends $i{Qi(e,t){return rn(e)+rn(t)}ki(e,t){return{doubleValue:Qe(e)+Qe(t)}}}class T0 extends $i{constructor(e){super(e),this.expr=e}Qi(e,t){return rn(e)-rn(t)}ki(e,t){return{doubleValue:Qe(e)-Qe(t)}}}class v0 extends $i{constructor(e){super(e),this.expr=e}Qi(e,t){return rn(e)*rn(t)}ki(e,t){return{doubleValue:Qe(e)*Qe(t)}}}class A0 extends $i{constructor(e){super(e),this.expr=e}Qi(e,t){const n=rn(t);if(n!==BigInt(0))return rn(e)/n}ki(e,t){const n=Qe(t);return n===0?{doubleValue:Ci(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:Qe(e)/n}}}class S0 extends $i{constructor(e){super(e),this.expr=e}Qi(e,t){const n=rn(t);if(n!==BigInt(0))return rn(e)%n}ki(e,t){const n=Qe(t);if(n!==0)return{doubleValue:Qe(e)%n}}}class R0{constructor(e){this.expr=e}evaluate(e,t){let n=!1,r=!1;for(const i of this.expr.params){const o=se(i).evaluate(e,t);switch(o.type){case"BOOLEAN":if(!o.value?.booleanValue)return b.newValue(Je);break;case"NULL":r=!0;break;default:n=!0}}return n?b.Mi():r?b.Bi():b.newValue(gt)}}class Qa{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===1,9634);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return b.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return b.Bi();default:return b.Mi()}}}class k0{constructor(e){this.expr=e}evaluate(e,t){let n=!1,r=!1;for(const i of this.expr.params){const o=se(i).evaluate(e,t);switch(o.type){case"BOOLEAN":if(o.value?.booleanValue)return b.newValue(gt);break;case"NULL":r=!0;break;default:n=!0}}return n?b.Mi():r?b.Bi():b.newValue(Je)}}class Vc{constructor(e){this.expr=e}evaluate(e,t){let n=!1,r=!1;for(const i of this.expr.params){const o=se(i).evaluate(e,t);switch(o.type){case"BOOLEAN":n=Vc.xor(n,!!o.value?.booleanValue);break;case"NULL":r=!0;break;default:return b.Mi()}}return r?b.Bi():b.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}}class _g{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===2,55094);let n=!1;const r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return b.Mi()}const i=se(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.Mi()}if(n)return b.Bi();for(const o of i.value?.arrayValue?.values??[])switch(Dt(r.value)&&Dt(o)?"EQ":_n(r.value,o)){case"EQ":return b.newValue(gt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ee(44608,{value:r.value,candidate:o})}return n?b.Bi():b.newValue(Je)}}class P0{constructor(e){this.expr=e}evaluate(e,t){return new Qa(new x("not",[new x("equal_any",this.expr.params)])).evaluate(e,t)}}class N0{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===1,23322);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return b.newValue(Je);case"DOUBLE":return b.newValue({booleanValue:isNaN(Qe(n.value))});case"NULL":return b.Bi();default:return b.Mi()}}}class O0{constructor(e){this.expr=e}evaluate(e,t){return Q(this.expr.params.length===1,50406),new Qa(new x("not",[new x("is_nan",this.expr.params)])).evaluate(e,t)}}class x0{constructor(e){this.expr=e}evaluate(e,t){switch(Q(this.expr.params.length===1,23123),se(this.expr.params[0]).evaluate(e,t).type){case"NULL":return b.newValue(gt);case"UNSET":case"ERROR":return b.Mi();default:return b.newValue(Je)}}}class F0{constructor(e){this.expr=e}evaluate(e,t){return Q(this.expr.params.length===1,23167),new Qa(new x("not",[new x("is_null",this.expr.params)])).evaluate(e,t)}}class L0{constructor(e){this.expr=e}evaluate(e,t){return Q(this.expr.params.length===1,5228),se(this.expr.params[0]).evaluate(e,t).type==="ERROR"?b.newValue(gt):b.newValue(Je)}}class M0{constructor(e){this.expr=e}evaluate(e,t){switch(Q(this.expr.params.length===1,6877),se(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return b.Mi();case"UNSET":return b.newValue(Je);default:return b.newValue(gt)}}}class V0{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===3,11706);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?se(this.expr.params[1]).evaluate(e,t):se(this.expr.params[2]).evaluate(e,t);case"NULL":return se(this.expr.params[2]).evaluate(e,t);default:return b.Mi()}}}class G0{constructor(e){this.expr=e}evaluate(e,t){const n=this.expr.params.map(i=>se(i).evaluate(e,t));let r;for(const i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:r=r===void 0||Ct(i.value,r.value)>0?i:r}return r===void 0?b.Bi():r}}class H0{constructor(e){this.expr=e}evaluate(e,t){const n=this.expr.params.map(i=>se(i).evaluate(e,t));let r;for(const i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:r=r===void 0||Ct(i.value,r.value)<0?i:r}return r===void 0?b.Bi():r}}class Ir{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return b.Mi()}const r=se(this.expr.params[1]).evaluate(e,t);switch(r.type){case"ERROR":case"UNSET":return b.Mi()}return this.Wi(n,r)}}class U0 extends Ir{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return b.newValue(gt);if(e.$i()||t.$i()||je(e.value)||je(t.value)||Ne(e.value)!==Ne(t.value))return b.newValue(Je);switch(_n(e.value,t.value)){case"EQ":return b.newValue(gt);case"NOT_EQ":return b.newValue(Je);case"NULL":return b.Bi();default:ee(44615,{left:e,right:t})}}}class J0 extends Ir{constructor(e){super(e),this.expr=e}Wi(e,t){switch(_n(e.value,t.value)){case"EQ":return b.newValue(Je);case"NOT_EQ":case"TYPE_MISMATCH":return b.newValue(gt);case"NULL":return b.Bi();default:ee(44614,{left:e,right:t})}}}class j0 extends Ir{constructor(e){super(e),this.expr=e}Wi(e,t){return Ne(e.value)!==Ne(t.value)||je(e.value)||je(t.value)?b.newValue(Je):b.newValue({booleanValue:Ct(e.value,t.value)<0})}}class q0 extends Ir{constructor(e){super(e),this.expr=e}Wi(e,t){return Ne(e.value)!==Ne(t.value)||je(e.value)||je(t.value)?b.newValue(Je):_n(e.value,t.value)==="EQ"?b.newValue(gt):b.newValue({booleanValue:Ct(e.value,t.value)<0})}}class K0 extends Ir{constructor(e){super(e),this.expr=e}Wi(e,t){return Ne(e.value)!==Ne(t.value)||je(e.value)||je(t.value)?b.newValue(Je):b.newValue({booleanValue:Ct(e.value,t.value)>0})}}class z0 extends Ir{constructor(e){super(e),this.expr=e}Wi(e,t){return Ne(e.value)!==Ne(t.value)||je(e.value)||je(t.value)?b.newValue(Je):_n(e.value,t.value)==="EQ"?b.newValue(gt):b.newValue({booleanValue:Ct(e.value,t.value)>0})}}class W0{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}}class $0{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===1,216);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.Bi();case"ARRAY":{const r=n.value.arrayValue?.values??[];return b.newValue({arrayValue:{values:[...r].reverse()}})}default:return b.Mi()}}}class Q0{constructor(e){this.expr=e}evaluate(e,t){return Q(this.expr.params.length===2,52884),new _g(new x("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}}class Y0{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===2,1392);let n=!1;const r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.Mi()}const i=se(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.Mi()}if(n)return b.Bi();const o=i.value?.arrayValue?.values??[],l=r.value?.arrayValue?.values??[];for(const u of o){let c=!1;n=!1;for(const B of l){switch(Dt(u)&&Dt(B)?"EQ":_n(u,B)){case"EQ":c=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ee(44613,{value:B,search:u})}if(c)break}if(!c)return b.newValue(Je)}return b.newValue(gt)}}class X0{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===2,2680);let n=!1;const r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.Mi()}const i=se(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.Mi()}if(n)return b.Bi();const o=i.value?.arrayValue?.values??[],l=r.value?.arrayValue?.values??[];for(const u of l)for(const c of o)switch(Dt(u)&&Dt(c)?"EQ":_n(u,c)){case"EQ":return b.newValue(gt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ee(60403,{value:u,search:c})}return n?b.Bi():b.newValue(Je)}}class Z0{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===1,38605);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.Bi();case"ARRAY":return b.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return b.Mi()}}}class eT{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}}class tT{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===1,1508);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.Bi();case"BYTES":{const r=n.value?.bytesValue;if(typeof r=="string"){const i=ve.fromBase64String(r).toUint8Array();return i.reverse(),b.newValue({bytesValue:ve.fromUint8Array(i).toBase64()})}return b.newValue({bytesValue:new Uint8Array(r).reverse()})}case"STRING":{const r=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(r),o=Array.from(i,l=>l.segment).reverse();return b.newValue({stringValue:o.join("")})}default:return b.Mi()}}}class nT{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}}class sT{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}}class rT{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===1,19400);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.Bi();case"STRING":{const r=(function(o){let l=0;for(let u=0;u<o.length;u++){const c=o.codePointAt(u);if(c===void 0)return;if(c<=65535)if(c>=55296&&c<=57343)if(c<=56319){const B=o.codePointAt(u+1);B!==void 0&&B>=56320&&B<=57343?(l+=1,u++):l+=1}else l+=1;else l+=1;else{if(!(c<=1114111))return;l+=1,u++}}return l})(n.value.stringValue);return r===void 0?b.Mi():b.newValue({integerValue:r})}default:return b.Mi()}}}class iT{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===1,8486);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{const r=n.value?.bytesValue;return typeof r=="string"?b.newValue({integerValue:ve.fromBase64String(r).toUint8Array().length}):b.newValue({integerValue:new Uint8Array(r).length})}case"STRING":{const r=(function(o){let l=0;for(let u=0;u<o.length;u++){const c=o.codePointAt(u);if(c===void 0)return;if(c>=55296&&c<=57343){if(!(c<=56319))return;{const B=o.codePointAt(u+1);if(B===void 0||!(B>=56320&&B<=57343))return;l+=4,u++}}else if(c<=127)l+=1;else if(c<=2047)l+=2;else if(c<=65535)l+=3;else{if(!(c<=1114111))return;l+=4,u++}}return l})(n.value?.stringValue);return r===void 0?b.Mi():b.newValue({integerValue:r})}case"NULL":return b.Bi();default:return b.Mi()}}}class Dr{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1;const r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":break;case"NULL":n=!0;break;default:return b.Mi()}const i=se(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return b.Mi()}return n?b.Bi():this.Gi(r.value?.stringValue,i.value?.stringValue)}}class oT extends Dr{Gi(e,t){try{const n=(function(o){let l="";for(let u=0;u<o.length;u++){const c=o.charAt(u);switch(c){case"_":l+=".";break;case"%":l+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":l+="\\"+c;break;default:l+=c}}return"^"+l+"$"})(t),r=hc.compile(n);return b.newValue({booleanValue:r.matches(e)})}catch(n){return Gt(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),b.Mi()}}}class aT extends Dr{Gi(e,t){try{const n=hc.compile(t);return b.newValue({booleanValue:n.test(e)})}catch{return Gt(`Invalid regex pattern found in regex_contains: ${t}, returning error`),b.Mi()}}}class lT extends Dr{Gi(e,t){try{return b.newValue({booleanValue:hc.compile(t).matches(e)})}catch{return Gt(`Invalid regex pattern found in regex_match: ${t}, returning error`),b.Mi()}}}class uT extends Dr{Gi(e,t){return b.newValue({booleanValue:e.includes(t)})}}class cT extends Dr{Gi(e,t){return b.newValue({booleanValue:e.startsWith(t)})}}class hT extends Dr{Gi(e,t){return b.newValue({booleanValue:e.endsWith(t)})}}class BT{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===1,29079);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return b.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return b.Bi();default:return b.Mi()}}}class dT{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===1,60487);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return b.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return b.Bi();default:return b.Mi()}}}class fT{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===1,28544);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return b.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return b.Bi();default:return b.Mi()}}}class pT{constructor(e){this.expr=e}evaluate(e,t){const n=this.expr.params.map(o=>se(o).evaluate(e,t));let r="",i=!1;for(const o of n)switch(o.type){case"STRING":r+=o.value.stringValue;break;case"NULL":i=!0;break;default:return b.Mi()}return i?b.Bi():b.newValue({stringValue:r})}}class mT{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===2,4483);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return b.Ni();case"MAP":break;default:return b.Mi()}const r=se(this.expr.params[1]).evaluate(e,t);if(r.type!=="STRING")return b.Mi();const i=n.value?.mapValue?.fields?.[r.value?.stringValue];return i===void 0?b.Ni():b.newValue(i)}}class Gc{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1;const r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"VECTOR":break;case"NULL":n=!0;break;default:return b.Mi()}const i=se(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return b.Mi()}if(n)return b.Bi();const o=Au(r.value),l=Au(i.value);if(o===void 0||l===void 0||o.values?.length!==l.values?.length)return b.Mi();const u=this.ji(o,l);return u===void 0||isNaN(u)?b.Mi():b.newValue({doubleValue:u})}}class gT extends Gc{ji(e,t){const n=e?.values??[],r=t?.values??[];if(n.length===0)return;let i=0,o=0,l=0;for(let c=0;c<n.length;c++){if(!En(n[c])||!En(r[c]))return;const B=Qe(n[c]),f=Qe(r[c]);i+=B*f,o+=B*B,l+=f*f}const u=Math.sqrt(o)*Math.sqrt(l);if(u!==0)return 1-Math.max(-1,Math.min(1,i/u))}}class CT extends Gc{ji(e,t){const n=e?.values??[],r=t?.values??[];if(n.length===0)return 0;let i=0;for(let o=0;o<n.length;o++){if(!En(n[o])||!En(r[o]))return;i+=Qe(n[o])*Qe(r[o])}return i}}class yT extends Gc{ji(e,t){const n=e?.values??[],r=t?.values??[];if(n.length===0)return 0;let i=0;for(let o=0;o<n.length;o++){if(!En(n[o])||!En(r[o]))return;const l=Qe(n[o]),u=Qe(r[o]);i+=Math.pow(l-u,2)}return Math.sqrt(i)}}class wT{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===1,39044);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{const r=Au(n.value);return b.newValue({integerValue:r?.values?.length??0})}case"NULL":return b.Bi();default:return b.Mi()}}}const Ri=BigInt(-62135596800),ki=BigInt(253402300799),wa=BigInt(1e3),jn=BigInt(1e6),ET=Ri*wa,_T=ki*wa+BigInt(999),IT=Ri*jn,DT=ki*jn+BigInt(999999);function Hc(s){return s>=IT&&s<=DT}function Ig(s){return s>=Ri&&s<=ki}function Pi(s,e){const t=BigInt(s);return!(t<Ri||t>ki)&&!(e<0||e>=1e9)&&(t!==Ri||e===0)&&!(t===ki&&e>999999999)}function Dg(s,e){return e<0?{seconds:s-1,nanos:e+1e9}:{seconds:s,nanos:e}}function Uc(s){return BigInt(s.seconds)*jn+BigInt(Math.trunc(s.nanoseconds/1e3))}class Jc{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return b.Bi();default:return b.Mi()}}}class bT extends Jc{toTimestamp(e){if(!Hc(e))return b.Mi();let t=Number(e/jn),n=Number(e%jn*BigInt(1e3));const r=Dg(t,n);return t=r.seconds,n=r.nanos,Pi(t,n)?b.newValue({timestampValue:{seconds:t,nanos:n}}):b.Mi()}}class TT extends Jc{toTimestamp(e){if(!(function(o){return o>=ET&&o<=_T})(e))return b.Mi();let t=Number(e/wa),n=Number(e%wa*BigInt(1e6));const r=Dg(t,n);return t=r.seconds,n=r.nanos,Pi(t,n)?b.newValue({timestampValue:{seconds:t,nanos:n}}):b.Mi()}}class vT extends Jc{toTimestamp(e){if(!Ig(e))return b.Mi();const t=Number(e);return b.newValue({timestampValue:{seconds:t,nanos:0}})}}class jc{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);const n=se(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return b.Bi();default:return b.Mi()}const r=bc(n.value.timestampValue);return Pi(r.seconds,r.nanoseconds)?this.zi(r):b.Mi()}}class AT extends jc{zi(e){const t=Uc(e);return Hc(t)?b.newValue({integerValue:`${t.toString()}`}):b.Mi()}}class ST extends jc{zi(e){const t=Uc(e),n=t/BigInt(1e3),r=t%BigInt(1e3);return n>BigInt(0)||r===BigInt(0)?b.newValue({integerValue:n.toString()}):b.newValue({integerValue:(n-BigInt(1)).toString()})}}class RT extends jc{zi(e){const t=BigInt(e.seconds);return Ig(t)?b.newValue({integerValue:t.toString()}):b.Mi()}}class bg{constructor(e){this.expr=e}evaluate(e,t){Q(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1;const r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return b.Mi()}const i=se(this.expr.params[1]).evaluate(e,t);let o;switch(i.type){case"STRING":if(o=(function(W){switch(W){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),o===void 0)return b.Mi();break;case"NULL":n=!0;break;default:return b.Mi()}const l=se(this.expr.params[2]).evaluate(e,t);switch(l.type){case"INT":break;case"NULL":n=!0;break;default:return b.Mi()}if(n)return b.Bi();const u=BigInt(l.value.integerValue);let c;try{switch(o){case"microsecond":c=u;break;case"millisecond":c=u*BigInt(1e3);break;case"second":c=u*BigInt(1e6);break;case"minute":c=u*BigInt(6e7);break;case"hour":c=u*BigInt(36e8);break;case"day":c=u*BigInt(864e8);break;default:return b.Mi()}if(o!=="microsecond"&&u!==BigInt(0)&&c/u!==BigInt(this.Hi(o)))return b.Mi()}catch(H){return Gt(`Error during timestamp arithmetic: ${H}`),b.Mi()}const B=bc(r.value.timestampValue);if(!Pi(B.seconds,B.nanoseconds))return b.Mi();const f=Uc(B),g=this.Ji(f,c);if(!Hc(g))return b.Mi();const w=Number(g/jn),p=g%jn,S=Number((p<0?p+jn:p)*BigInt(1e3)),O=p<0?w-1:w;return Pi(O,S)?b.newValue({timestampValue:{seconds:O,nanos:S}}):b.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}}class kT extends bg{Ji(e,t){return e+t}}class PT extends bg{Ji(e,t){return e-t}}function Ni(s){if((s=Eg(s))instanceof Er)return`fld(${s.fieldName})`;if(s instanceof _r)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof qe?`ref(${t.path})`:t instanceof mt?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(s.value)})`;if(s instanceof x)return`fn(${s.name},[${s.params.map(Ni).join(",")}])`;if(s.expressionType==="ListOfExpressions")return`list([${s.fi.map(Ni).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(s,null,2)}`)}function NT(s){if(s instanceof Cg)return`${s._name}(${vo(s.fields)})`;if(s instanceof yg){let e=`${s._name}(${vo(s.accumulators)})`;return s.groups.size>0&&(e+=`grouping(${vo(s.groups)})`),e}if(s instanceof wg)return`${s._name}(${vo(s.groups)})`;if(s instanceof Ka)return`${s._name}(${s.gi})`;if(s instanceof za)return`${s._name}(${s.collectionId})`;if(s instanceof xc)return`${s._name}()`;if(s instanceof Fc)return`${s._name}(${s.yi.sort()})`;if(s instanceof Wa)return`${s._name}(${Ni(s.condition)})`;if(s instanceof As)return`${s._name}(${s.limit})`;if(s instanceof pn)return`${s._name}(${(function(t){return t.map(n=>`${Ni(n.expr)}${n.direction}`).join(",")})(s.orderings)})`;throw new Error(`Unrecognized stage ${s._name}`)}function vo(s){return`${Array.from(s.entries()).sort().map(([e,t])=>`${e}=${Ni(t)}`).join(",")}`}function gn(s){return s.stages.map(e=>NT(e)).join("|")}function Tg(s,e){return gn(s)===gn(e)}function Fe(s){return s instanceof ot}function lf(s){return Fe(s)?gn(s):ai(s)}function vg(s){return Fe(s)?gn(s):(function(t){return`${Lm(Xt(t))}|lt:${t.limitType}`})(s)}function Ya(s,e){return s instanceof ot&&e instanceof ot?Tg(s,e):!(s instanceof ot&&!(e instanceof ot)||!(s instanceof ot)&&e instanceof ot)&&zD(s,e)}function Ag(s){return ds(s)?gn(s):Lm(s)}function Sg(s,e){return s instanceof ot&&e instanceof ot?Tg(s,e):!(s instanceof ot&&!(e instanceof ot)||!(s instanceof ot)&&e instanceof ot)&&Mm(s,e)}function OT(s,e){const t=(function(r){let i=!1;const o=[];for(const l of r)if(l instanceof pn)if(i=!0,l.orderings.some(u=>u.expr instanceof Er&&u.expr.fieldName===Wt))o.push(l);else{const u=l.orderings.map(c=>c);u.push(Ko(Wt).ascending()),o.push(new pn(u,{}))}else l instanceof As&&(i||(o.push(new pn([Ko(Wt).ascending()],{})),i=!0)),o.push(l);return i||o.push(new pn([Ko(Wt).ascending()],{})),o})(s.stages);if(s.userDataReader){const n=s.userDataReader.createContext(3,"toCorePipeline");t.forEach(r=>r._readUserData(n))}return new ot(s.userDataReader.serializer,t,e)}/**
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
 */class xT{constructor(e,t,n,r){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=r}applyToRemoteDocument(e,t){const n=t.mutationResults;for(let r=0;r<this.mutations.length;r++){const i=this.mutations[r];i.key.isEqual(e.key)&&vD(i,e,n[r])}}applyToLocalView(e,t){for(const n of this.baseMutations)n.key.isEqual(e.key)&&(t=ii(n,e,t,this.localWriteTime));for(const n of this.mutations)n.key.isEqual(e.key)&&(t=ii(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const n=jm();return this.mutations.forEach(r=>{const i=e.get(r.key),o=i.overlayedDocument;let l=this.applyToLocalView(o,i.mutatedFields);l=t.has(r.key)?null:l;const u=Sm(o,l);u!==null&&n.set(r.key,u),o.isValidDocument()||o.convertToNoDocument(ie.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),he())}isEqual(e){return this.batchId===e.batchId&&lr(this.mutations,e.mutations,(t,n)=>Md(t,n))&&lr(this.baseMutations,e.baseMutations,(t,n)=>Md(t,n))}}class qc{constructor(e,t,n,r){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=r}static from(e,t,n){Q(e.mutations.length===n.length,58842,{Yi:e.mutations.length,Zi:n.length});let r=(function(){return XD})();const i=e.mutations;for(let o=0;o<i.length;o++)r=r.insert(i[o].key,n[o].version);return new qc(e,t,n,r)}}/**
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
 */const Rg="";function FT(s){let e="";for(let t=0;t<s.length;t++)e.length>0&&(e=uf(e)),e=LT(s.get(t),e);return uf(e)}function LT(s,e){let t=e;const n=s.length;for(let r=0;r<n;r++){const i=s.charAt(r);switch(i){case"\0":t+="";break;case Rg:t+="";break;default:t+=i}}return t}function uf(s){return s+Rg+""}/**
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
 */class MT{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class mn{constructor(e,t,n,r,i=ie.min(),o=ie.min(),l=ve.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=l,this.expectedCount=u}withSequenceNumber(e){return new mn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new mn(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new mn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new mn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class VT{constructor(e){this.es=e}}function GT(s){const e=pb({parent:s.parent,structuredQuery:s.structuredQuery});return s.limitType==="LAST"?Ru(e,e.limit,"L"):e}/**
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
 */class HT{constructor(){this.f_=new UT}addToCollectionParentIndex(e,t){return this.f_.add(t),L.resolve()}getCollectionParents(e,t){return L.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return L.resolve()}deleteFieldIndex(e,t){return L.resolve()}deleteAllFieldIndexes(e){return L.resolve()}createTargetIndexes(e,t){return L.resolve()}getDocumentsMatchingTarget(e,t){return L.resolve(null)}getIndexType(e,t){return L.resolve(0)}getFieldIndexes(e,t){return L.resolve([])}getNextCollectionGroupToUpdate(e){return L.resolve(null)}getMinOffset(e,t){return L.resolve(Wn.min())}getMinOffsetFromCollectionGroup(e,t){return L.resolve(Wn.min())}updateCollectionGroup(e,t,n){return L.resolve()}updateIndexEntries(e,t){return L.resolve()}}class UT{constructor(){this.index={}}add(e){const t=e.lastSegment(),n=e.popLast(),r=this.index[t]||new Pe(pe.comparator),i=!r.has(n);return this.index[t]=r.add(n),i}has(e){const t=e.lastSegment(),n=e.popLast(),r=this.index[t];return r&&r.has(n)}getEntries(e){return(this.index[e]||new Pe(pe.comparator)).toArray()}}/**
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
 */class Yn{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new Yn(0)}static j_(){return new Yn(-1)}}// Copyright 2024 Google LLC* @license
function kg(s,e){let t=e;for(const n of s.stages)t=jT({serializer:s.serializer,serverTimestampBehavior:s.listenOptions?.serverTimestampBehavior},n,t);return t}function Xa(s,e){return kg(s,[e]).length>0}function JT(s,e){return Fe(s)?Xa(s,e):Ma(s,e)}function jT(s,e,t){if(e instanceof Ka)return(function(r,i,o){return o.filter(l=>l.isFoundDocument()&&`/${l.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof Wa)return(function(r,i,o){return o.filter(l=>{const u=hi(se(i.condition).evaluate(r,l));return u!==void 0&&Ot(u,gt)})})(s,e,t);if(e instanceof za)return(function(r,i,o){return o.filter(l=>l.isFoundDocument()&&l.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof xc)return(function(r,i,o){return o.filter(l=>l.isFoundDocument())})(0,0,t);if(e instanceof Fc)return(function(r,i,o){return o.filter(l=>l.isFoundDocument()&&i.wi.has(l.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof As)return(function(r,i,o){return o.slice(0,i.limit)})(0,e,t);if(e instanceof pn)return(function(r,i,o){const l=i.orderings.map(u=>({no:se(u.expr),direction:u.direction}));return[...o].sort((u,c)=>{for(const{no:B,direction:f}of l){const g=hi(B.evaluate(r,u)),w=hi(B.evaluate(r,c)),p=Ct(g??cr,w??cr);if(p!==0)return f==="ascending"?p:-p}return 0})})(s,e,t);throw new Error(`Unknown stage: ${e._name}`)}function Lu(s){const e=(function(n){for(let r=n.stages.length-1;r>=0;r--){const i=n.stages[r];if(i instanceof pn)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(s);return(t,n)=>{for(const r of e){const i=hi(se(r.expr).evaluate({serializer:s.serializer},t)),o=hi(se(r.expr).evaluate({serializer:s.serializer},n)),l=Ct(i||cr,o||cr);if(l!==0)return r.direction==="ascending"?l:-l}return 0}}function Ql(s){for(let e=s.stages.length-1;e>=0;e--){const t=s.stages[e];if(t instanceof As)return{limit:t.limit}}}/**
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
 */class qT{constructor(){this.changes=new Ps(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,tt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const n=this.changes.get(t);return n!==void 0?L.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class KT{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class zT{constructor(e,t,n,r){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=r}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(r=>(n=r,this.remoteDocumentCache.getEntry(e,t))).next(r=>(n!==null&&ii(n.mutation,r,It.empty(),Ce.now()),r))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,he()).next(()=>n))}getLocalViewOfDocuments(e,t,n=he()){const r=xn();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,n).next(i=>{let o=qs();return i.forEach((l,u)=>{o=o.insert(l,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){const n=xn();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,he()))}populateOverlays(e,t,n){const r=[];return n.forEach(i=>{t.has(i)||r.push(i)}),this.documentOverlayCache.getOverlays(e,r).next(i=>{i.forEach((o,l)=>{t.set(o,l)})})}computeViews(e,t,n,r){let i=pt();const o=li(),l=(function(){return li()})();return t.forEach((u,c)=>{const B=n.get(c.key);r.has(c.key)&&(B===void 0||B.mutation instanceof ts)?i=i.insert(c.key,c):B!==void 0?(o.set(c.key,B.mutation.getFieldMask()),ii(B.mutation,c,B.mutation.getFieldMask(),Ce.now())):o.set(c.key,It.empty())}),this.recalculateAndSaveOverlays(e,i).next(u=>(u.forEach((c,B)=>o.set(c,B)),t.forEach((c,B)=>l.set(c,new KT(B,o.get(c)??null))),l))}recalculateAndSaveOverlays(e,t){const n=li();let r=new Te((o,l)=>o-l),i=he();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(const l of o)l.keys().forEach(u=>{const c=t.get(u);if(c===null)return;let B=n.get(u)||It.empty();B=l.applyToLocalView(c,B),n.set(u,B);const f=(r.get(l.batchId)||he()).add(u);r=r.insert(l.batchId,f)})}).next(()=>{const o=[],l=r.getReverseIterator();for(;l.hasNext();){const u=l.getNext(),c=u.key,B=u.value,f=jm();B.forEach(g=>{if(!i.has(g)){const w=Sm(t.get(g),n.get(g));w!==null&&f.set(g,w),i=i.add(g)}}),o.push(this.documentOverlayCache.saveOverlays(e,c,f))}return L.waitFor(o)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,r){return Fe(t)?this.getDocumentsMatchingPipeline(e,t,n,r):jD(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):qD(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,r):this.getDocumentsMatchingCollectionQuery(e,t,n,r)}getNextDocuments(e,t,n,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,r).next(i=>{const o=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,r-i.size):L.resolve(xn());let l=vi,u=i;return o.next(c=>L.forEach(c,(B,f)=>(l<f.largestBatchId&&(l=f.largestBatchId),i.get(B)?L.resolve():this.remoteDocumentCache.getEntry(e,B).next(g=>{u=u.insert(B,g)}))).next(()=>this.populateOverlays(e,c,i)).next(()=>this.computeViews(e,u,c,he())).next(B=>({batchId:l,changes:Jm(B)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new Z(t)).next(n=>{let r=qs();return n.isFoundDocument()&&(r=r.insert(n.key,n)),r})}getDocumentsMatchingCollectionGroupQuery(e,t,n,r){const i=t.collectionGroup;let o=qs();return this.indexManager.getCollectionParents(e,i).next(l=>L.forEach(l,u=>{const c=(function(f,g){return new La(g,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,c,n,r).next(B=>{B.forEach((f,g)=>{o=o.insert(f,g)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,n,r){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,r))).next(o=>this.retrieveMatchingLocalDocuments(i,o,l=>Ma(t,l)))}getDocumentsMatchingPipeline(e,t,n,r){if(Jn(t)==="collection_group"){const i=Mc(t);let o=qs();return this.indexManager.getCollectionParents(e,i).next(l=>L.forEach(l,u=>{const c=(function(f,g){const w=f.stages.map(p=>p instanceof za?new Ka(g.canonicalString(),{}):p);return new ot(f.serializer,w)})(t,u.child(i));return this.getDocumentsMatchingPipeline(e,c,n,r).next(B=>{B.forEach((f,g)=>{o=o.insert(f,g)})})}).next(()=>o))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next(o=>{switch(i=o,Jn(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,r);case"documents":let l=he();for(const u of Fu(t))l=l.add(Z.fromPath(u));return this.remoteDocumentCache.getEntries(e,l);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new z("invalid-argument",`Invalid pipeline source to execute offline: ${gn(t)}`)}}).next(o=>this.retrieveMatchingLocalDocuments(i,o,l=>Xa(t,l)))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach((i,o)=>{const l=o.getKey();t.get(l)===null&&(t=t.insert(l,tt.newInvalidDocument(l)))});let r=qs();return t.forEach((i,o)=>{const l=e.get(i);l!==void 0&&ii(l.mutation,o,It.empty(),Ce.now()),n(o)&&(r=r.insert(i,o))}),r}getOverlaysForPipeline(e,t,n){switch(Jn(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,pe.fromString($a(t)),n);case"collection_group":throw new z("invalid-argument",`Unexpected collection group pipeline: ${gn(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,Fu(t).map(r=>Z.fromPath(r)));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new z("invalid-argument",`Failed to get overlays for pipeline: ${gn(t)}`)}}}/**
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
 */class WT{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return L.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(r){return{id:r.id,version:r.version,createTime:Zt(r.createTime)}})(t)),L.resolve()}getNamedQuery(e,t){return L.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(r){return{name:r.name,query:GT(r.bundledQuery),readTime:Zt(r.readTime)}})(t)),L.resolve()}}/**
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
 */class $T{constructor(){this.overlays=new Te(Z.comparator),this.ho=new Map}getOverlay(e,t){return L.resolve(this.overlays.get(t))}getOverlays(e,t){const n=xn();return L.forEach(t,r=>this.getOverlay(e,r).next(i=>{i!==null&&n.set(r,i)})).next(()=>n)}getAllOverlays(e,t){const n=xn();return this.overlays.forEach((r,i)=>{i.largestBatchId>t&&n.set(r,i)}),L.resolve(n)}saveOverlays(e,t,n){return n.forEach((r,i)=>{this.hs(e,t,i)}),L.resolve()}removeOverlaysForBatchId(e,t,n){const r=this.ho.get(n);return r!==void 0&&(r.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(n)),L.resolve()}getOverlaysForCollection(e,t,n){const r=xn(),i=t.length+1,o=new Z(t.child("")),l=this.overlays.getIteratorFrom(o);for(;l.hasNext();){const u=l.getNext().value,c=u.getKey();if(!t.isPrefixOf(c.path))break;c.path.length===i&&u.largestBatchId>n&&r.set(u.getKey(),u)}return L.resolve(r)}getOverlaysForCollectionGroup(e,t,n,r){let i=new Te((c,B)=>c-B);const o=this.overlays.getIterator();for(;o.hasNext();){const c=o.getNext().value;if(c.getKey().getCollectionGroup()===t&&c.largestBatchId>n){let B=i.get(c.largestBatchId);B===null&&(B=xn(),i=i.insert(c.largestBatchId,B)),B.set(c.getKey(),c)}}const l=xn(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((c,B)=>l.set(c,B)),!(l.size()>=r)););return L.resolve(l)}hs(e,t,n){const r=this.overlays.get(n.key);if(r!==null){const o=this.ho.get(r.largestBatchId).delete(n.key);this.ho.set(r.largestBatchId,o)}this.overlays=this.overlays.insert(n.key,new MT(t,n));let i=this.ho.get(t);i===void 0&&(i=he(),this.ho.set(t,i)),this.ho.set(t,i.add(n.key))}}/**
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
 */class QT{constructor(){this.sessionToken=ve.EMPTY_BYTE_STRING}getSessionToken(e){return L.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,L.resolve()}}/**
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
 */class Kc{constructor(){this.To=new Pe(Ue.Po),this.Io=new Pe(Ue.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){const n=new Ue(e,t);this.To=this.To.add(n),this.Io=this.Io.add(n)}Ao(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Vo(new Ue(e,t))}fo(e,t){e.forEach(n=>this.removeReference(n,t))}mo(e){const t=new Z(new pe([])),n=new Ue(t,e),r=new Ue(t,e+1),i=[];return this.Io.forEachInRange([n,r],o=>{this.Vo(o),i.push(o.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){const t=new Z(new pe([])),n=new Ue(t,e),r=new Ue(t,e+1);let i=he();return this.Io.forEachInRange([n,r],o=>{i=i.add(o.key)}),i}containsKey(e){const t=new Ue(e,0),n=this.To.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}}class Ue{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return Z.comparator(e.key,t.key)||ce(e.wo,t.wo)}static Ro(e,t){return ce(e.wo,t.wo)||Z.comparator(e.key,t.key)}}/**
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
 */class YT{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new Pe(Ue.Po)}checkEmpty(e){return L.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,r){const i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new xT(i,t,n,r);this.mutationQueue.push(o);for(const l of r)this.bo=this.bo.add(new Ue(l.key,i)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return L.resolve(o)}lookupMutationBatch(e,t){return L.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){const n=t+1,r=this.xo(n),i=r<0?0:r;return L.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return L.resolve(this.mutationQueue.length===0?mc:this.ss-1)}getAllMutationBatches(e){return L.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const n=new Ue(t,0),r=new Ue(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([n,r],o=>{const l=this.So(o.wo);i.push(l)}),L.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Pe(ce);return t.forEach(r=>{const i=new Ue(r,0),o=new Ue(r,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,o],l=>{n=n.add(l.wo)})}),L.resolve(this.vo(n))}getAllMutationBatchesAffectingQuery(e,t){const n=t.path,r=n.length+1;let i=n;Z.isDocumentKey(i)||(i=i.child(""));const o=new Ue(new Z(i),0);let l=new Pe(ce);return this.bo.forEachWhile(u=>{const c=u.key.path;return!!n.isPrefixOf(c)&&(c.length===r&&(l=l.add(u.wo)),!0)},o),L.resolve(this.vo(l))}vo(e){const t=[];return e.forEach(n=>{const r=this.So(n);r!==null&&t.push(r)}),t}removeMutationBatch(e,t){Q(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.bo;return L.forEach(t.mutations,r=>{const i=new Ue(r.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)}).next(()=>{this.bo=n})}cs(e){}containsKey(e,t){const n=new Ue(t,0),r=this.bo.firstAfterOrEqual(n);return L.resolve(t.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,L.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){const t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class XT{constructor(e){this.Co=e,this.docs=(function(){return new Te(Z.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const n=t.key,r=this.docs.get(n),i=r?r.size:0,o=this.Co(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const n=this.docs.get(t);return L.resolve(n?n.document.mutableCopy():tt.newInvalidDocument(t))}getEntries(e,t){let n=pt();return t.forEach(r=>{const i=this.docs.get(r);n=n.insert(r,i?i.document.mutableCopy():tt.newInvalidDocument(r))}),L.resolve(n)}getAllEntries(e){let t=pt();return this.docs.forEach((n,r)=>{t=t.insert(n,r.document)}),L.resolve(t)}getDocumentsMatchingQuery(e,t,n,r){let i,o;Fe(t)?(i=pe.fromString($a(t)),o=B=>Xa(t,B)):(i=t.path,o=B=>Ma(t,B));let l=pt();const u=new Z(i.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(u);for(;c.hasNext();){const{key:B,value:{document:f}}=c.getNext();if(!i.isPrefixOf(B.path))break;B.path.length>i.length+1||HD(GD(f),n)<=0||(r.has(f.key)||o(f))&&(l=l.insert(f.key,f.mutableCopy()))}return L.resolve(l)}getAllFromCollectionGroup(e,t,n,r){ee(9500)}Fo(e,t){return L.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new ZT(this)}getSize(e){return L.resolve(this.size)}}class ZT extends qT{constructor(e){super(),this.uo=e}applyChanges(e){const t=[];return this.changes.forEach((n,r)=>{r.isValidDocument()?t.push(this.uo.addEntry(e,r)):this.uo.removeEntry(n)}),L.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}}/**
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
 */class ev{constructor(e){this.persistence=e,this.Oo=new Ps(t=>Ag(t),Sg),this.lastRemoteSnapshotVersion=ie.min(),this.highestTargetId=0,this.Mo=0,this.No=new Kc,this.targetCount=0,this.Bo=Yn.G_()}forEachTarget(e,t){return this.Oo.forEach((n,r)=>t(r)),L.resolve()}getLastRemoteSnapshotVersion(e){return L.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return L.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),L.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Mo&&(this.Mo=t),L.resolve()}J_(e){this.Oo.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.Bo=new Yn(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,L.resolve()}updateTargetData(e,t){return this.J_(t),L.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,L.resolve()}removeTargets(e,t,n){let r=0;const i=[];return this.Oo.forEach((o,l)=>{l.sequenceNumber<=t&&n.get(l.targetId)===null&&(this.Oo.delete(o),i.push(this.removeMatchingKeysForTargetId(e,l.targetId)),r++)}),L.waitFor(i).next(()=>r)}getTargetCount(e){return L.resolve(this.targetCount)}getTargetData(e,t){const n=this.Oo.get(t)||null;return L.resolve(n)}addMatchingKeys(e,t,n){return this.No.Ao(t,n),L.resolve()}removeMatchingKeys(e,t,n){this.No.fo(t,n);const r=this.persistence.referenceDelegate,i=[];return r&&t.forEach(o=>{i.push(r.markPotentiallyOrphaned(e,o))}),L.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),L.resolve()}getMatchingKeysForTargetId(e,t){const n=this.No.yo(t);return L.resolve(n)}containsKey(e,t){return L.resolve(this.No.containsKey(t))}}/**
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
 */class Pg{constructor(e,t){this.Lo={},this.overlays={},this.$o=new Ha(0),this.Uo=!1,this.Uo=!0,this.ko=new QT,this.referenceDelegate=e(this),this.Qo=new ev(this),this.indexManager=new HT,this.remoteDocumentCache=(function(r){return new XT(r)})(n=>this.referenceDelegate.qo(n)),this.serializer=new VT(t),this.Ko=new WT(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new $T,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.Lo[e.toKey()];return n||(n=new YT(t,this.referenceDelegate),this.Lo[e.toKey()]=n),n}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,n){K("MemoryPersistence","Starting transaction:",e);const r=new tv(this.$o.next());return this.referenceDelegate.Wo(),n(r).next(i=>this.referenceDelegate.Go(r).next(()=>i)).toPromise().then(i=>(r.raiseOnCommittedEvent(),i))}jo(e,t){return L.or(Object.values(this.Lo).map(n=>()=>n.containsKey(e,t)))}}class tv extends Ub{constructor(e){super(),this.currentSequenceNumber=e}}class zc{constructor(e){this.persistence=e,this.zo=new Kc,this.Ho=null}static Jo(e){return new zc(e)}get Yo(){if(this.Ho)return this.Ho;throw ee(60996)}addReference(e,t,n){return this.zo.addReference(n,t),this.Yo.delete(n.toString()),L.resolve()}removeReference(e,t,n){return this.zo.removeReference(n,t),this.Yo.add(n.toString()),L.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),L.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(r=>this.Yo.add(r.toString()));const n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(r=>{r.forEach(i=>this.Yo.add(i.toString()))}).next(()=>n.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return L.forEach(this.Yo,n=>{const r=Z.fromPath(n);return this.Zo(e,r).next(i=>{i||t.removeEntry(r,ie.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(n=>{n?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return L.or([()=>L.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}}class Ea{constructor(e,t){this.persistence=e,this.Xo=new Ps(n=>FT(n.path),(n,r)=>n.isEqual(r)),this.garbageCollector=Wb(this,t)}static Jo(e,t){return new Ea(e,t)}Wo(){}Go(e){return L.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){const t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(r=>n+r))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}Ri(e,t){return L.forEach(this.Xo,(n,r)=>this.eo(e,n,r).next(i=>i?L.resolve():t(r)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0;const r=this.persistence.getRemoteDocumentCache(),i=r.newChangeBuffer();return r.Fo(e,o=>this.eo(e,o,t).next(l=>{l||(n++,i.removeEntry(o,ie.min()))})).next(()=>i.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),L.resolve()}removeTarget(e,t){const n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),L.resolve()}removeReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),L.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),L.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=ha(e.data.value)),t}eo(e,t,n){return L.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const r=this.Xo.get(t);return L.resolve(r!==void 0&&r>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class Wc{constructor(e,t,n,r){this.targetId=e,this.fromCache=t,this.Ua=n,this.ka=r}static Qa(e,t){let n=he(),r=he();for(const i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new Wc(e,t.fromCache,n,r)}}/**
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
 */function nv(s,e){return Z.comparator(s.key,e.key)}/**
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
 */class sv{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class rv{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return ew()?8:Jb(nt())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,n,r){const i={result:null};return this.za(e,t).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.Ha(e,t,r,n).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new sv;return this.Ja(e,t,o).next(l=>{if(i.result=l,this.Ka)return this.Ya(e,t,o,l.size)})}).next(()=>i.result)}Ya(e,t,n,r){return Fe(t)?L.resolve():n.documentReadCount<this.Wa?(Js()<=Be.DEBUG&&K("QueryEngine","SDK will not create cache indexes for query:",ai(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),L.resolve()):(Js()<=Be.DEBUG&&K("QueryEngine","Query:",ai(t),"scans",n.documentReadCount,"local documents and returns",r,"documents as results."),n.documentReadCount>this.Ga*r?(Js()<=Be.DEBUG&&K("QueryEngine","The SDK decides to create cache indexes for query:",ai(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Xt(t))):L.resolve())}za(e,t){if(Fe(t))return L.resolve(null);let n=t;if(jd(n))return L.resolve(null);let r=Xt(n);return this.indexManager.getIndexType(e,r).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=Ru(n,null,"F"),r=Xt(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(o=>{const l=he(...o);return this.ja.getDocuments(e,l).next(u=>this.indexManager.getMinOffset(e,r).next(c=>{const B=this.Za(n,u);return this.Xa(n,B,l,c.readTime)?this.za(e,Ru(n,null,"F")):this.eu(e,B,n,c)}))})))}Ha(e,t,n,r){return(Fe(t)?(function(o){for(const l of o.stages){if(l instanceof As||l instanceof af)return!1;if(l instanceof Wa){if(l.condition instanceof pg&&l.condition._expr.name==="exists"&&l.condition._expr.params[0]instanceof Er&&l.condition._expr.params[0].fieldName===Wt)continue;return!1}}return!0})(t):jd(t))||r.isEqual(ie.min())?L.resolve(null):this.ja.getDocuments(e,n).next(i=>{const o=this.Za(t,i);return this.Xa(t,o,n,r)?L.resolve(null):(Js()<=Be.DEBUG&&K("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),lf(t)),this.eu(e,o,t,VD(r,vi)).next(l=>l))})}Za(e,t){let n,r;return Fe(e)?(n=new Pe(nv),r=i=>Xa(e,i)):(n=new Pe(Ic(e)),r=i=>Ma(e,i)),t.forEach((i,o)=>{r(o)&&(n=n.add(o))}),n}Xa(e,t,n,r){if(Fe(e))return(function(l){return l.stages.some(u=>u instanceof As||u instanceof af)})(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}Ja(e,t,n){return Js()<=Be.DEBUG&&K("QueryEngine","Using full collection scan to execute query:",lf(t)),this.ja.getDocumentsMatchingQuery(e,t,Wn.min(),n)}eu(e,t,n,r){return this.ja.getDocumentsMatchingQuery(e,n,r).next(i=>(t.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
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
 */const $c="LocalStore",iv=3e8;class ov{constructor(e,t,n,r){this.persistence=e,this.tu=t,this.serializer=r,this.nu=new Te(ce),this.ru=new Ps(i=>Ag(i),Sg),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(n)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new zT(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}}function av(s,e,t,n){return new ov(s,e,t,n)}async function Ng(s,e){const t=oe(s);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let r;return t.mutationQueue.getAllMutationBatches(n).next(i=>(r=i,t._u(e),t.mutationQueue.getAllMutationBatches(n))).next(i=>{const o=[],l=[];let u=he();for(const c of r){o.push(c.batchId);for(const B of c.mutations)u=u.add(B.key)}for(const c of i){l.push(c.batchId);for(const B of c.mutations)u=u.add(B.key)}return t.localDocuments.getDocuments(n,u).next(c=>({ou:c,removedBatchIds:o,addedBatchIds:l}))})})}function lv(s,e){const t=oe(s);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{const r=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(l,u,c,B){const f=c.batch,g=f.keys();let w=L.resolve();return g.forEach(p=>{w=w.next(()=>B.getEntry(u,p)).next(S=>{const O=c.docVersions.get(p);Q(O!==null,48541),S.version.compareTo(O)<0&&(f.applyToRemoteDocument(S,c),S.isValidDocument()&&(S.setReadTime(c.commitVersion),B.addEntry(S)))})}),w.next(()=>l.mutationQueue.removeMutationBatch(u,f))})(t,n,e,i).next(()=>i.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,r,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(l){let u=he();for(let c=0;c<l.mutationResults.length;++c)l.mutationResults[c].transformResults.length>0&&(u=u.add(l.batch.mutations[c].key));return u})(e))).next(()=>t.localDocuments.getDocuments(n,r))})}function Og(s){const e=oe(s);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function uv(s,e){const t=oe(s),n=e.snapshotVersion;let r=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=t.su.newChangeBuffer({trackRemovals:!0});r=t.nu;const l=[];e.targetChanges.forEach((B,f)=>{const g=r.get(f);if(!g)return;l.push(t.Qo.removeMatchingKeys(i,B.removedDocuments,f).next(()=>t.Qo.addMatchingKeys(i,B.addedDocuments,f)));let w=g.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(f)!==null?w=w.withResumeToken(ve.EMPTY_BYTE_STRING,ie.min()).withLastLimboFreeSnapshotVersion(ie.min()):B.resumeToken.approximateByteSize()>0&&(w=w.withResumeToken(B.resumeToken,n)),r=r.insert(f,w),(function(S,O,H){return S.resumeToken.approximateByteSize()===0||O.snapshotVersion.toMicroseconds()-S.snapshotVersion.toMicroseconds()>=iv?!0:H.addedDocuments.size+H.modifiedDocuments.size+H.removedDocuments.size>0})(g,w,B)&&l.push(t.Qo.updateTargetData(i,w))});let u=pt(),c=he();if(e.documentUpdates.forEach(B=>{e.resolvedLimboDocuments.has(B)&&l.push(t.persistence.referenceDelegate.updateLimboDocument(i,B))}),l.push(cv(i,o,e.documentUpdates).next(B=>{u=B.au,c=B.uu})),!n.isEqual(ie.min())){const B=t.Qo.getLastRemoteSnapshotVersion(i).next(f=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,n));l.push(B)}return L.waitFor(l).next(()=>o.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,u,c)).next(()=>u)}).then(i=>(t.nu=r,i))}function cv(s,e,t){let n=he(),r=he();return t.forEach(i=>n=n.add(i)),e.getEntries(s,n).next(i=>{let o=pt();return t.forEach((l,u)=>{const c=i.get(l);u.isFoundDocument()!==c.isFoundDocument()&&(r=r.add(l)),u.isNoDocument()&&u.version.isEqual(ie.min())?(e.removeEntry(l,u.readTime),o=o.insert(l,u)):!c.isValidDocument()||u.version.compareTo(c.version)>0||u.version.compareTo(c.version)===0&&c.hasPendingWrites?(e.addEntry(u),o=o.insert(l,u)):K($c,"Ignoring outdated watch update for ",l,". Current version:",c.version," Watch version:",u.version)}),{au:o,uu:r}})}function hv(s,e){const t=oe(s);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=mc),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function Bv(s,e){const t=oe(s);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let r;return t.Qo.getTargetData(n,e).next(i=>i?(r=i,L.resolve(r)):t.Qo.allocateTargetId(n).next(o=>(r=new mn(e,o,"TargetPurposeListen",n.currentSequenceNumber),t.Qo.addTargetData(n,r).next(()=>r))))}).then(n=>{const r=t.nu.get(n.targetId);return(r===null||n.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(t.nu=t.nu.insert(n.targetId,n),t.ru.set(e,n.targetId)),n})}async function Mu(s,e,t){const n=oe(s),r=n.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,o=>n.persistence.referenceDelegate.removeTarget(o,r))}catch(o){if(!wr(o))throw o;K($c,`Failed to update sequence numbers for target ${e}: ${o}`)}n.nu=n.nu.remove(e),n.ru.delete(r.target)}function cf(s,e,t){const n=oe(s);let r=ie.min(),i=he();return n.persistence.runTransaction("Execute query","readwrite",o=>(function(u,c,B){const f=oe(u),g=f.ru.get(B);return g!==void 0?L.resolve(f.nu.get(g)):f.Qo.getTargetData(c,B)})(n,o,Fe(e)?e:Xt(e)).next(l=>{if(l)return r=l.lastLimboFreeSnapshotVersion,n.Qo.getMatchingKeysForTargetId(o,l.targetId).next(u=>{i=u})}).next(()=>n.tu.getDocumentsMatchingQuery(o,e,t?r:ie.min(),t?i:he())).next(l=>(dv(n,l),{documents:l,cu:i})))}function dv(s,e){e.forEach((t,n)=>{const r=n.key.getCollectionGroup(),i=s.iu.get(r)||ie.min();n.readTime.compareTo(i)>0&&s.iu.set(r,n.readTime)})}/**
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
 */class fv{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(wn(t),this.Au=!1):K("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}}/**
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
 */const on="RemoteStore";class pv{constructor(e,t,n,r,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new Yn(1e3),this.xu=new Yn(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(o=>{n.enqueueAndForget(async()=>{Ns(this)&&(K(on,"Restarting streams for network reachability change."),await(async function(u){const c=oe(u);c.vu.add(4),await Qi(c),c.Fu.set("Unknown"),c.vu.delete(4),await Za(c)})(this))})}),this.Fu=new fv(n,r)}}async function Za(s){if(Ns(s))for(const e of s.Du)await e(!0)}async function Qi(s){for(const e of s.Du)await e(!1)}function Vu(s,e){return s.wu.get(e)||void 0}function xg(s,e){const t=oe(s),n=Vu(t,e.targetId);if(n!==void 0&&t.yu.has(n))return;const r=(function(l,u){const c=Vu(l,u);c!==void 0&&l.bu.delete(c);const B=(function(g,w){return w%2!=0?g.xu.next():g.Su.next()})(l,u);return l.wu.set(u,B),l.bu.set(B,u),B})(t,e.targetId);K(on,"remoteStoreListen mapping SDK target ID to remote",e.targetId,r);const i=new mn(e.target,r,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(r,i),Zc(t)?Xc(t):br(t).cr()&&Yc(t,i)}function Qc(s,e){const t=oe(s),n=br(t),r=Vu(t,e);K(on,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,r),t.yu.delete(r),t.wu.delete(e),t.bu.delete(r),n.cr()&&Fg(t,r),t.yu.size===0&&(n.cr()?n.hr():Ns(t)&&t.Fu.set("Unknown"))}function Yc(s,e){if(s.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ie.min())>0){const t=s.bu.get(e.targetId);if(t===void 0)return void K(on,"SDK target ID not found for remote ID: "+e.targetId);const n=s.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}br(s).wr(e)}function Fg(s,e){s.Ou.st(e),br(s).br(e)}function Xc(s){s.Ou=new rb({getRemoteKeysForTarget:e=>{const t=s.bu.get(e);return t!==void 0?s.remoteSyncer.getRemoteKeysForTarget(t):he()},Nt:e=>s.yu.get(e)||null,vt:()=>s.datastore.serializer.databaseId}),br(s).start(),s.Fu.Vu()}function Zc(s){return Ns(s)&&!br(s).ur()&&s.yu.size>0}function Ns(s){return oe(s).vu.size===0}function Lg(s){s.Ou=void 0}async function mv(s){s.Fu.set("Online")}async function gv(s){s.yu.forEach((e,t)=>{Yc(s,e)})}async function Cv(s,e){Lg(s),Zc(s)?(s.Fu.mu(e),Xc(s)):s.Fu.set("Unknown")}async function yv(s,e,t){if(s.Fu.set("Online"),e instanceof Km&&e.state===2&&e.cause)try{await(async function(r,i){const o=i.cause;for(const l of i.targetIds){if(r.yu.has(l)){const u=r.bu.get(l);u!==void 0&&(await r.remoteSyncer.rejectListen(u,o),r.wu.delete(u),r.bu.delete(l)),r.yu.delete(l)}r.Ou.removeTarget(l)}})(s,e)}catch(n){K(on,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await _a(s,n)}else if(e instanceof jo?s.Ou.It(e):e instanceof qm?s.Ou.yt(e):s.Ou.Vt(e),!t.isEqual(ie.min()))try{const n=await Og(s.localStore);t.compareTo(n)>=0&&await(function(i,o){const l=i.Ou.Ct(o);l.targetChanges.forEach((c,B)=>{if(c.resumeToken.approximateByteSize()>0){const f=i.yu.get(B);f&&i.yu.set(B,f.withResumeToken(c.resumeToken,o))}}),l.targetMismatches.forEach((c,B)=>{const f=i.yu.get(c);if(!f)return;i.yu.set(c,f.withResumeToken(ve.EMPTY_BYTE_STRING,f.snapshotVersion)),Fg(i,c);const g=new mn(f.target,c,B,f.sequenceNumber);Yc(i,g)});const u=(function(B,f){const g=new Map;f.targetChanges.forEach((p,S)=>{const O=B.bu.get(S);O!==void 0&&g.set(O,p)});let w=new Te(ce);return f.targetMismatches.forEach((p,S)=>{const O=B.bu.get(p);O!==void 0&&(w=w.insert(O,S))}),new zi(f.snapshotVersion,g,w,f.documentUpdates,f.augmentedDocumentUpdates,f.resolvedLimboDocuments)})(i,l);return i.remoteSyncer.applyRemoteEvent(u)})(s,t)}catch(n){K(on,"Failed to raise snapshot:",n),await _a(s,n)}}async function _a(s,e,t){if(!wr(e))throw e;s.vu.add(1),await Qi(s),s.Fu.set("Offline"),t||(t=()=>Og(s.localStore)),s.asyncQueue.enqueueRetryable(async()=>{K(on,"Retrying IndexedDB access"),await t(),s.vu.delete(1),await Za(s)})}function Mg(s,e){return e().catch(t=>_a(s,t,e))}async function el(s){const e=oe(s),t=Xn(e);let n=e.gu.length>0?e.gu[e.gu.length-1].batchId:mc;for(;wv(e);)try{const r=await hv(e.localStore,n);if(r===null){e.gu.length===0&&t.hr();break}n=r.batchId,Ev(e,r)}catch(r){await _a(e,r)}Vg(e)&&Gg(e)}function wv(s){return Ns(s)&&s.gu.length<10}function Ev(s,e){s.gu.push(e);const t=Xn(s);t.cr()&&t.Sr&&t.vr(e.mutations)}function Vg(s){return Ns(s)&&!Xn(s).ur()&&s.gu.length>0}function Gg(s){Xn(s).start()}async function _v(s){Xn(s).Fr()}async function Iv(s){const e=Xn(s);for(const t of s.gu)e.vr(t.mutations)}async function Dv(s,e,t){const n=s.gu.shift(),r=qc.from(n,e,t);await Mg(s,()=>s.remoteSyncer.applySuccessfulWrite(r)),await el(s)}async function bv(s,e){e&&Xn(s).Sr&&await(async function(n,r){if((function(o){return QD(o)&&o!==M.ABORTED})(r.code)){const i=n.gu.shift();Xn(n).Er(),await Mg(n,()=>n.remoteSyncer.rejectFailedWrite(i.batchId,r)),await el(n)}})(s,e),Vg(s)&&Gg(s)}async function hf(s,e){const t=oe(s);t.asyncQueue.verifyOperationInProgress(),K(on,"RemoteStore received new credentials");const n=Ns(t);t.vu.add(3),await Qi(t),n&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await Za(t)}async function Tv(s,e){const t=oe(s);e?(t.vu.delete(2),await Za(t)):e||(t.vu.add(2),await Qi(t),t.Fu.set("Unknown"))}function br(s){return s.Mu||(s.Mu=(function(t,n,r){const i=oe(t);return i.Mr(),new Ob(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(s.datastore,s.asyncQueue,{gn:mv.bind(null,s),wn:gv.bind(null,s),Sn:Cv.bind(null,s),yr:yv.bind(null,s)}),s.Du.push(async e=>{e?(s.Mu.Er(),Zc(s)?Xc(s):s.Fu.set("Unknown")):(await s.Mu.stop(),Lg(s))})),s.Mu}function Xn(s){return s.Nu||(s.Nu=(function(t,n,r){const i=oe(t);return i.Mr(),new xb(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(s.datastore,s.asyncQueue,{gn:()=>Promise.resolve(),wn:_v.bind(null,s),Sn:bv.bind(null,s),Dr:Iv.bind(null,s),Cr:Dv.bind(null,s)}),s.Du.push(async e=>{e?(s.Nu.Er(),await el(s)):(await s.Nu.stop(),s.gu.length>0&&(K(on,`Stopping write stream with ${s.gu.length} pending writes`),s.gu=[]))})),s.Nu}/**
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
 */class vv{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):wn("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}}/**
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
 */class eh{constructor(e,t,n,r,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=r,this.removalCallback=i,this.deferred=new Hn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,r,i){const o=Date.now()+n,l=new eh(e,t,o,r,i);return l.start(n),l}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new z(M.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function th(s,e){if(wn("AsyncQueue",`${e}: ${s}`),wr(s))return new z(M.UNAVAILABLE,`${e}: ${s}`);throw s}class Bf{constructor(){this.activeTargetIds=tb()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Av{constructor(){this.Qc=new Bf,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,n){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new Bf,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}function Yl(){return typeof document<"u"?document:null}/**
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
 */class ys{static emptySet(e){return new ys(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||Z.comparator(t.key,n.key):(t,n)=>Z.comparator(t.key,n.key),this.keyedMap=qs(),this.sortedSet=new Te(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof ys)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){const r=t.getNext().key,i=n.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const n=new ys;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}}/**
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
 */class df{constructor(){this.Kc=new Te(Z.comparator)}track(e){const t=e.doc.key,n=this.Kc.get(t);n?e.type!==0&&n.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&n.type!==1?this.Kc=this.Kc.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.Kc=this.Kc.remove(t):e.type===1&&n.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):ee(63341,{Bt:e,Wc:n}):this.Kc=this.Kc.insert(t,e)}Gc(){const e=[];return this.Kc.inorderTraversal((t,n)=>{e.push(n)}),e}}class fr{constructor(e,t,n,r,i,o,l,u,c){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=r,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=l,this.excludesMetadataChanges=u,this.hasCachedResults=c}static fromInitialDocuments(e,t,n,r,i){const o=[];return t.forEach(l=>{o.push({type:0,doc:l})}),new fr(e,t,ys.emptySet(t),o,n,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ya(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let r=0;r<t.length;r++)if(t[r].type!==n[r].type||!t[r].doc.isEqual(n[r].doc))return!1;return!0}}/**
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
 */class Sv{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}}class Rv{constructor(){this.queries=ff(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,n){const r=oe(t),i=r.queries;r.queries=ff(),i.forEach((o,l)=>{for(const u of l.zc)u.onError(n)})})(this,new z(M.ABORTED,"Firestore shutting down"))}}function ff(){return new Ps(s=>vg(s),Ya)}async function kv(s,e){const t=oe(s);let n=3;const r=e.query;let i=t.queries.get(r);i?!i.Hc()&&e.Jc()&&(n=2):(i=new Sv,n=e.Jc()?0:1);try{switch(n){case 0:i.jc=await t.onListen(r,!0);break;case 1:i.jc=await t.onListen(r,!1);break;case 2:await t.onFirstRemoteStoreListen(r)}}catch(o){const l=th(o,`Initialization of query '${Fe(e.query)?gn(e.query):ai(e.query)}' failed`);return void e.onError(l)}t.queries.set(r,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&nh(t)}async function Pv(s,e){const t=oe(s),n=e.query;let r=3;const i=t.queries.get(n);if(i){const o=i.zc.indexOf(e);o>=0&&(i.zc.splice(o,1),i.zc.length===0?r=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(r=2))}switch(r){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function Nv(s,e){const t=oe(s);let n=!1;for(const r of e){const i=r.query,o=t.queries.get(i);if(o){for(const l of o.zc)l.Xc(r)&&(n=!0);o.jc=r}}n&&nh(t)}function Ov(s,e,t){const n=oe(s),r=n.queries.get(e);if(r)for(const i of r.zc)i.onError(t);n.queries.delete(e)}function nh(s){s.Yc.forEach(e=>{e.next()})}var Gu;(function(s){s.Default="default",s.Cache="cache"})(Gu||(Gu={}));class xv{constructor(e,t,n){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=n||{}}Xc(e){if(!this.options.includeMetadataChanges){const n=[];for(const r of e.docChanges)r.type!==3&&n.push(r);e=new fr(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;const n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;const t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=fr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==Gu.Cache}}/**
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
 */class Hg{constructor(e){this.key=e}}class Ug{constructor(e){this.key=e}}class Fv{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=he(),this.mutatedKeys=he(),this.Rl=Fe(e)?Lu(e):Ic(e),this.Al=new ys(this.Rl)}get Vl(){return this.Tl}dl(e,t){const n=t?t.fl:new df,r=t?t.Al:this.Al;let i=t?t.mutatedKeys:this.mutatedKeys,o=r,l=!1;const[u,c]=this.ml(this.query,r);e.inorderTraversal((f,g)=>{const w=r.get(f),p=JT(this.query,g)?g:null,S=!!w&&this.mutatedKeys.has(w.key),O=!!p&&(p.hasLocalMutations||this.mutatedKeys.has(p.key)&&p.hasCommittedMutations);let H=!1;w&&p?w.data.isEqual(p.data)?S!==O&&(n.track({type:3,doc:p}),H=!0):this.pl(w,p)||(n.track({type:2,doc:p}),H=!0,(u&&this.Rl(p,u)>0||c&&this.Rl(p,c)<0)&&(l=!0)):!w&&p?(n.track({type:0,doc:p}),H=!0):w&&!p&&(n.track({type:1,doc:w}),H=!0,(u||c)&&(l=!0)),H&&(p?(o=o.add(p),i=O?i.add(f):i.delete(f)):(o=o.delete(f),i=i.delete(f)))});const B=this.gl(this.query);if(B)if(Fe(this.query)){const f=[];o.forEach(p=>f.push(p));const g=kg(this.query,f);let w=new ys(Lu(this.query));for(const p of g)w=w.add(p);o.forEach(p=>{w.has(p.key)||(i=i.delete(p.key),n.track({type:1,doc:p}))}),o=w}else{const f=this.yl(this.query);for(;o.size>B;){const g=f==="F"?o.last():o.first();o=o.delete(g.key),i=i.delete(g.key),n.track({type:1,doc:g})}}return{Al:o,fl:n,Xa:l,mutatedKeys:i}}gl(e){return Fe(e)?Ql(e)?.limit:e.limit||void 0}yl(e){if(Fe(e)){const t=Ql(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(Fe(e)){const n=Ql(e)?.limit;return[t.size===n?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,r){const i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;const o=e.fl.Gc();o.sort((B,f)=>(function(w,p){const S=O=>{switch(O){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ee(20277,{Bt:O})}};return S(w)-S(p)})(B.type,f.type)||this.Rl(B.doc,f.doc)),this.wl(n),r=r??!1;const l=t&&!r?this.bl():[],u=this.Il.size===0&&this.current&&!r?1:0,c=u!==this.Pl;return this.Pl=u,o.length!==0||c?{snapshot:new fr(this.query,e.Al,i,o,e.mutatedKeys,u===0,c,!1,!!n&&n.resumeToken.approximateByteSize()>0),Sl:l}:{Sl:l}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new df,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];const e=this.Il;this.Il=he(),this.Al.forEach(n=>{this.xl(n.key)&&(this.Il=this.Il.add(n.key))});const t=[];return e.forEach(n=>{this.Il.has(n)||t.push(new Ug(n))}),this.Il.forEach(n=>{e.has(n)||t.push(new Hg(n))}),t}vl(e){this.Tl=e.cu,this.Il=he();const t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return fr.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}}const sh="SyncEngine";class Lv{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}}class Mv{constructor(e){this.key=e,this.Cl=!1}}class Vv{constructor(e,t,n,r,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Fl={},this.Ol=new Ps(l=>vg(l),Ya),this.Ml=new Map,this.Nl=new Set,this.Bl=new Te(Z.comparator),this.Ll=new Map,this.$l=new Kc,this.Ul={},this.kl=new Map,this.Ql=Yn.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}}async function Gv(s,e,t=!0){const n=Wg(s);let r;const i=n.Ol.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),r=i.view.Dl()):r=await Jg(n,e,t,!0),r}async function Hv(s,e){const t=Wg(s);await Jg(t,e,!0,!1)}async function Jg(s,e,t,n){const r=await Bv(s.localStore,Fe(e)?e:Xt(e)),i=r.targetId,o=s.sharedClientState.addLocalQueryTarget(i,t);let l;return n&&(l=await Uv(s,e,i,o==="current",r.resumeToken)),s.isPrimaryClient&&t&&xg(s.remoteStore,r),l}async function Uv(s,e,t,n,r){s.Kl=(f,g,w)=>(async function(S,O,H,W){let G=O.view.dl(H);G.Xa&&(G=await cf(S.localStore,O.query,!1).then(({documents:v})=>O.view.dl(v,G)));const Y=W&&W.targetChanges.get(O.targetId),Ee=W&&W.targetMismatches.get(O.targetId)!=null,me=O.view.applyChanges(G,S.isPrimaryClient,Y,Ee);return mf(S,O.targetId,me.Sl),me.snapshot})(s,f,g,w);const i=await cf(s.localStore,e,!0),o=new Fv(e,i.cu),l=o.dl(i.documents),u=Wi.createSynthesizedTargetChangeForCurrentChange(t,n&&s.onlineState!=="Offline",r),c=o.applyChanges(l,s.isPrimaryClient,u);mf(s,t,c.Sl);const B=new Lv(e,t,o);return s.Ol.set(e,B),s.Ml.has(t)?s.Ml.get(t).push(e):s.Ml.set(t,[e]),c.snapshot}async function Jv(s,e,t){const n=oe(s),r=n.Ol.get(e),i=n.Ml.get(r.targetId);if(i.length>1)return n.Ml.set(r.targetId,i.filter(o=>!Ya(o,e))),void n.Ol.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(r.targetId),n.sharedClientState.isActiveQueryTarget(r.targetId)||await Mu(n.localStore,r.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(r.targetId),t&&Qc(n.remoteStore,r.targetId),Hu(n,r.targetId)}).catch(yr)):(Hu(n,r.targetId),await Mu(n.localStore,r.targetId,!0))}async function jv(s,e){const t=oe(s),n=t.Ol.get(e),r=t.Ml.get(n.targetId);t.isPrimaryClient&&r.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),Qc(t.remoteStore,n.targetId))}async function qv(s,e,t){const n=Xv(s);try{const r=await(function(o,l){const u=oe(o),c=Ce.now(),B=l.reduce((w,p)=>w.add(p.key),he());let f,g;return u.persistence.runTransaction("Locally write mutations","readwrite",w=>{let p=pt(),S=he();return u.su.getEntries(w,B).next(O=>{p=O,p.forEach((H,W)=>{W.isValidDocument()||(S=S.add(H))})}).next(()=>u.localDocuments.getOverlayedDocuments(w,p)).next(O=>{f=O;const H=[];for(const W of l){const G=AD(W,f.get(W.key).overlayedDocument);G!=null&&H.push(new ts(W.key,G,Dm(G.value.mapValue),Vt.exists(!0)))}return u.mutationQueue.addMutationBatch(w,c,H,l)}).next(O=>{g=O;const H=O.applyToLocalDocumentSet(f,S);return u.documentOverlayCache.saveOverlays(w,O.batchId,H)})}).then(()=>({batchId:g.batchId,changes:Jm(f)}))})(n.localStore,e);n.sharedClientState.addPendingMutation(r.batchId),(function(o,l,u){let c=o.Ul[o.currentUser.toKey()];c||(c=new Te(ce)),c=c.insert(l,u),o.Ul[o.currentUser.toKey()]=c})(n,r.batchId,t),await Yi(n,r.changes),await el(n.remoteStore)}catch(r){const i=th(r,"Failed to persist write");t.reject(i)}}async function jg(s,e){const t=oe(s);try{const n=await uv(t.localStore,e);e.targetChanges.forEach((r,i)=>{const o=t.Ll.get(i);o&&(Q(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?o.Cl=!0:r.modifiedDocuments.size>0?Q(o.Cl,14607):r.removedDocuments.size>0&&(Q(o.Cl,42227),o.Cl=!1))}),await Yi(t,n,e)}catch(n){await yr(n)}}function pf(s,e,t){const n=oe(s);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){const r=[];n.Ol.forEach((i,o)=>{const l=o.view.Zc(e);l.snapshot&&r.push(l.snapshot)}),(function(o,l){const u=oe(o);u.onlineState=l;let c=!1;u.queries.forEach((B,f)=>{for(const g of f.zc)g.Zc(l)&&(c=!0)}),c&&nh(u)})(n.eventManager,e),r.length&&n.Fl.yr(r),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function Kv(s,e,t){const n=oe(s);n.sharedClientState.updateQueryState(e,"rejected",t);const r=n.Ll.get(e),i=r&&r.key;if(i){let o=new Te(Z.comparator);o=o.insert(i,tt.newNoDocument(i,ie.min()));const l=he().add(i),u=new zi(ie.min(),new Map,new Te(ce),o,pt(),l);await jg(n,u),n.Bl=n.Bl.remove(i),n.Ll.delete(e),rh(n)}else await Mu(n.localStore,e,!1).then(()=>Hu(n,e,t)).catch(yr)}async function zv(s,e){const t=oe(s),n=e.batch.batchId;try{const r=await lv(t.localStore,e);Kg(t,n,null),qg(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await Yi(t,r)}catch(r){await yr(r)}}async function Wv(s,e,t){const n=oe(s);try{const r=await(function(o,l){const u=oe(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",c=>{let B;return u.mutationQueue.lookupMutationBatch(c,l).next(f=>(Q(f!==null,37113),B=f.keys(),u.mutationQueue.removeMutationBatch(c,f))).next(()=>u.mutationQueue.performConsistencyCheck(c)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(c,B,l)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(c,B)).next(()=>u.localDocuments.getDocuments(c,B))})})(n.localStore,e);Kg(n,e,t),qg(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await Yi(n,r)}catch(r){await yr(r)}}function qg(s,e){(s.kl.get(e)||[]).forEach(t=>{t.resolve()}),s.kl.delete(e)}function Kg(s,e,t){const n=oe(s);let r=n.Ul[n.currentUser.toKey()];if(r){const i=r.get(e);i&&(t?i.reject(t):i.resolve(),r=r.remove(e)),n.Ul[n.currentUser.toKey()]=r}}function Hu(s,e,t=null){s.sharedClientState.removeLocalQueryTarget(e);for(const n of s.Ml.get(e))s.Ol.delete(n),t&&s.Fl.Wl(n,t);s.Ml.delete(e),s.isPrimaryClient&&s.$l.mo(e).forEach(n=>{s.$l.containsKey(n)||zg(s,n)})}function zg(s,e){s.Nl.delete(e.path.canonicalString());const t=s.Bl.get(e);t!==null&&(Qc(s.remoteStore,t),s.Bl=s.Bl.remove(e),s.Ll.delete(t),rh(s))}function mf(s,e,t){for(const n of t)n instanceof Hg?(s.$l.addReference(n.key,e),$v(s,n)):n instanceof Ug?(K(sh,"Document no longer in limbo: "+n.key),s.$l.removeReference(n.key,e),s.$l.containsKey(n.key)||zg(s,n.key)):ee(19791,{Gl:n})}function $v(s,e){const t=e.key,n=t.path.canonicalString();s.Bl.get(t)||s.Nl.has(n)||(K(sh,"New document in limbo: "+t),s.Nl.add(n),rh(s))}function rh(s){for(;s.Nl.size>0&&s.Bl.size<s.maxConcurrentLimboResolutions;){const e=s.Nl.values().next().value;s.Nl.delete(e);const t=new Z(pe.fromString(e)),n=s.Ql.next();s.Ll.set(n,new Mv(t)),s.Bl=s.Bl.insert(t,n),xg(s.remoteStore,new mn(Xt(Gm(t.path)),n,"TargetPurposeLimboResolution",Ha.Lr))}}async function Yi(s,e,t){const n=oe(s),r=[],i=[],o=[];n.Ol.isEmpty()||(n.Ol.forEach((l,u)=>{o.push(n.Kl(u,e,t).then(c=>{if((c||t)&&n.isPrimaryClient){const B=c?!c.fromCache:t?.targetChanges.get(u.targetId)?.current;n.sharedClientState.updateQueryState(u.targetId,B?"current":"not-current")}if(c){r.push(c);const B=Wc.Qa(u.targetId,c);i.push(B)}}))}),await Promise.all(o),n.Fl.yr(r),await(async function(u,c){const B=oe(u);try{await B.persistence.runTransaction("notifyLocalViewChanges","readwrite",f=>L.forEach(c,g=>L.forEach(g.Ua,w=>B.persistence.referenceDelegate.addReference(f,g.targetId,w)).next(()=>L.forEach(g.ka,w=>B.persistence.referenceDelegate.removeReference(f,g.targetId,w)))))}catch(f){if(!wr(f))throw f;K($c,"Failed to update sequence numbers: "+f)}for(const f of c){const g=f.targetId;if(!f.fromCache){const w=B.nu.get(g),p=w.snapshotVersion,S=w.withLastLimboFreeSnapshotVersion(p);B.nu=B.nu.insert(g,S)}}})(n.localStore,i))}async function Qv(s,e){const t=oe(s);if(!t.currentUser.isEqual(e)){K(sh,"User change. New user:",e.toKey());const n=await Ng(t.localStore,e);t.currentUser=e,(function(i,o){i.kl.forEach(l=>{l.forEach(u=>{u.reject(new z(M.CANCELLED,o))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await Yi(t,n.ou)}}function Yv(s,e){const t=oe(s),n=t.Ll.get(e);if(n&&n.Cl)return he().add(n.key);{let r=he();const i=t.Ml.get(e);if(!i)return r;for(const o of i??[]){const l=t.Ol.get(o);r=r.unionWith(l.view.Vl)}return r}}function Wg(s){const e=oe(s);return e.remoteStore.remoteSyncer.applyRemoteEvent=jg.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Yv.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=Kv.bind(null,e),e.Fl.yr=Nv.bind(null,e.eventManager),e.Fl.Wl=Ov.bind(null,e.eventManager),e}function Xv(s){const e=oe(s);return e.remoteStore.remoteSyncer.applySuccessfulWrite=zv.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Wv.bind(null,e),e}class Ia{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Va(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return av(this.persistence,new rv,e.initialUser,this.serializer)}Hl(e){return new Pg(zc.Jo,this.serializer)}zl(e){return new Av}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Ia.provider={build:()=>new Ia};class Zv extends Ia{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){Q(this.persistence.referenceDelegate instanceof Ea,46915);const n=this.persistence.referenceDelegate.garbageCollector;return new Kb(n,e.asyncQueue,t)}Hl(e){const t=this.cacheSizeBytes!==void 0?ft.withCacheSize(this.cacheSizeBytes):ft.DEFAULT;return new Pg(n=>Ea.Jo(n,t),this.serializer)}}class Uu{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>pf(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=Qv.bind(null,this.syncEngine),await Tv(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Rv})()}createDatastore(e){const t=Va(e.databaseInfo.databaseId),n=Nb(e.databaseInfo);return Mb(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(n,r,i,o,l){return new pv(n,r,i,o,l)})(this.localStore,this.datastore,e.asyncQueue,t=>pf(this.syncEngine,t,0),(function(){return Xd.En()?new Xd:new Sb})())}createSyncEngine(e,t){return(function(r,i,o,l,u,c,B){const f=new Vv(r,i,o,l,u,c);return B&&(f.ql=!0),f})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){const n=oe(t);K(on,"RemoteStore shutting down."),n.vu.add(5),await Qi(n),n.Cu.shutdown(),n.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}}Uu.provider={build:()=>new Uu};/**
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
 */const Zn="FirestoreClient";class eA{constructor(e,t,n,r,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=r,this.user=et.UNAUTHENTICATED,this.clientId=dc.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,async o=>{K(Zn,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(n,o=>(K(Zn,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Hn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const n=th(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}}async function Xl(s,e){s.asyncQueue.verifyOperationInProgress(),K(Zn,"Initializing OfflineComponentProvider");const t=s.configuration;await e.initialize(t);let n=t.initialUser;s.setCredentialChangeListener(async r=>{n.isEqual(r)||(await Ng(e.localStore,r),n=r)}),e.persistence.setDatabaseDeletedListener(()=>s.terminate()),s._offlineComponents=e}async function gf(s,e){s.asyncQueue.verifyOperationInProgress();const t=await tA(s);K(Zn,"Initializing OnlineComponentProvider"),await e.initialize(t,s.configuration),s.setCredentialChangeListener(n=>hf(e.remoteStore,n)),s.setAppCheckTokenChangeListener((n,r)=>hf(e.remoteStore,r)),s._onlineComponents=e}async function tA(s){if(!s._offlineComponents)if(s._uninitializedComponentsProvider){K(Zn,"Using user provided OfflineComponentProvider");try{await Xl(s,s._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(r){return r.name==="FirebaseError"?r.code===M.FAILED_PRECONDITION||r.code===M.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11})(t))throw t;Gt("Error using user provided cache. Falling back to memory cache: "+t),await Xl(s,new Ia)}}else K(Zn,"Using default OfflineComponentProvider"),await Xl(s,new Zv(void 0));return s._offlineComponents}async function $g(s){return s._onlineComponents||(s._uninitializedComponentsProvider?(K(Zn,"Using user provided OnlineComponentProvider"),await gf(s,s._uninitializedComponentsProvider._online)):(K(Zn,"Using default OnlineComponentProvider"),await gf(s,new Uu))),s._onlineComponents}function nA(s){return $g(s).then(e=>e.syncEngine)}async function sA(s){const e=await $g(s),t=e.eventManager;return t.onListen=Gv.bind(null,e.syncEngine),t.onUnlisten=Jv.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=Hv.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=jv.bind(null,e.syncEngine),t}function rA(s,e,t={}){const n=new Hn;return s.asyncQueue.enqueueAndForget(async()=>(function(i,o,l,u,c){const B=new vv({next:g=>{B.Lu(),o.enqueueAndForget(()=>Pv(i,f)),g.fromCache&&u.source==="server"?c.reject(new z(M.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):c.resolve(g)},error:g=>c.reject(g)}),f=new xv(l instanceof ci?OT(l):l,B,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return kv(i,f)})(await sA(s),s.asyncQueue,e,t,n)),n.promise}function iA(s,e){const t=new Hn;return s.asyncQueue.enqueueAndForget(async()=>qv(await nA(s),e,t)),t.promise}/**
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
 */let Qg=class{constructor(e,t,n,r,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new qe(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new oA(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){const t=this._document.data.field(dr("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},oA=class extends Qg{data(){return super.data()}};/**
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
 */class aA{convertValue(e,t="none"){switch(Ne(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(zn(e))return this.convertToInt32Value(e.mapValue);if(xt(e))return this.convertToDecimal128Value(e.mapValue)}return Se(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(Ts(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return dn.instance();case 1:return fn.instance();default:throw ee(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const n={};return es(e,(r,i)=>{n[r]=this.convertValue(i,t)}),n}convertVectorValue(e){const t=e.fields?.[yi].arrayValue?.values?.map(n=>Se(n.doubleValue));return new mt(t)}convertToBsonObjectId(e){const t=e.fields?.[wi]?.stringValue??"";return new vc(t)}convertToBytesWithSubtype(e){const t=e.fields?.[Na],n=t?.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");const r=Ts(n).toUint8Array();if(r.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");const i=r[0],o=r.slice(1);return new lt(ve.fromUint8Array(o),i)}convertToBsonTimestamp(e){const t=e.fields?.[ms],n=Number(t?.mapValue?.fields?.[ua]?.integerValue),r=Number(t?.mapValue?.fields?.[ca]?.integerValue);return new Ac(n,r)}convertToRegexValue(e){const t=e.fields?.[Fn]?.mapValue?.fields?.[aa]?.stringValue??"",n=e.fields?.[Fn]?.mapValue?.fields?.[la]?.stringValue??"";return new Pc(t,n)}convertToInt32Value(e){const t=Number(e.fields?.[ks]?.integerValue);return new kc(t)}convertToDecimal128Value(e){const t=e.fields?.[Kn]?.stringValue??"";return new Sc(t)}convertGeoPoint(e){return new en(Se(e.latitude),Se(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":const n=qi(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(ur(e));default:return null}}convertTimestamp(e){const t=qn(e);return new Ce(t.seconds,t.nanos)}convertDocumentKey(e,t){const n=pe.fromString(e);Q(Xm(n),9688,{name:e});const r=new gi(n.get(1),n.get(3)),i=new Z(n.popFirst(5));return r.isEqual(t)||wn(`A document reference to ${i} refers to a different database (${r.projectId}/${r.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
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
 */function lA(s,e,t){let n;return n=s?t&&(t.merge||t.mergeFields)?s.toFirestore(e,t):s.toFirestore(e):e,n}/**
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
 */const Cf="AsyncQueue";class yf{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new ng(this,"async_queue_retry"),this.TE=()=>{const n=Yl();n&&K(Cf,"Visibility state changed to "+n.visibilityState),this.ar.er()},this.PE=e;const t=Yl();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;const t=Yl();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});const t=new Hn;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!wr(e))throw e;K(Cf,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){const t=this.PE.then(()=>(this.lE=!0,e().catch(n=>{throw this.cE=n,this.lE=!1,wn("INTERNAL UNHANDLED ERROR: ",wf(n)),n}).then(n=>(this.lE=!1,n))));return this.PE=t,t}enqueueAfterDelay(e,t,n){this.IE(),this.hE.indexOf(e)>-1&&(t=0);const r=eh.createAndSchedule(this,e,t,n,i=>this.VE(i));return this.uE.push(r),r}IE(){this.cE&&ee(47125,{dE:wf(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(const t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(const t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){const t=this.uE.indexOf(e);this.uE.splice(t,1)}}function wf(s){let e=s.message||"";return s.stack&&(e=s.stack.includes(s.message)?s.stack:s.message+`
`+s.stack),e}class ih extends Ua{constructor(e,t,n,r){super(e,t,n,r),this.type="firestore",this._queue=new yf,this._persistenceKey=r?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new yf(e),this._firestoreClient=void 0,await e}}}function uA(s,e){const t=typeof s=="object"?s:np(),n=typeof s=="string"?s:oa,r=Xu(t,"firestore").getImmediate({identifier:n});if(!r._initialized){const i=qy("firestore");i&&$b(r,...i)}return r}function oh(s){if(s._terminated)throw new z(M.FAILED_PRECONDITION,"The client has already been terminated.");return s._firestoreClient||cA(s),s._firestoreClient}function cA(s){const e=s._freezeSettings(),t=Gb(s._databaseId,s._app?.options.appId||"",s._persistenceKey,s._app?.options.apiKey,e);s._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(s._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),s._firestoreClient=new eA(s._authCredentials,s._appCheckCredentials,s._queue,t,s._componentsProvider&&(function(r){const i=r?._online.build();return{_offline:r?._offline.build(i),_online:i}})(s._componentsProvider))}/**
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
 */class hA extends aA{constructor(e){super(),this.firestore=e}convertBytes(e){return new lt(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new qe(this.firestore,null,t)}}class Ao{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class tr extends Qg{constructor(e,t,n,r,i,o){super(e,t,n,r,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new zo(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const n=this._document.data.field(dr("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new z(M.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=tr._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}tr._jsonSchemaVersion="firestore/documentSnapshot/1.0",tr._jsonSchema={type:Re("string",tr._jsonSchemaVersion),bundleSource:Re("string","DocumentSnapshot"),bundleName:Re("string"),bundle:Re("string")};class zo extends tr{data(e={}){return super.data(e)}}class nr{constructor(e,t,n,r){this._firestore=e,this._userDataWriter=t,this._snapshot=r,this.metadata=new Ao(r.hasPendingWrites,r.fromCache),this.query=n}get docs(){const e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new zo(this._firestore,this._userDataWriter,n.key,n,new Ao(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new z(M.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(r,i){if(r._snapshot.oldDocs.isEmpty()){let o=0;return r._snapshot.docChanges.map(l=>{Fe(r._snapshot.query)?Lu(r._snapshot.query):Ic(r.query._query);const u=new zo(r._firestore,r._userDataWriter,l.doc.key,l.doc,new Ao(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter);return l.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=r._snapshot.oldDocs;return r._snapshot.docChanges.filter(l=>i||l.type!==3).map(l=>{const u=new zo(r._firestore,r._userDataWriter,l.doc.key,l.doc,new Ao(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter);let c=-1,B=-1;return l.type!==0&&(c=o.indexOf(l.doc.key),o=o.delete(l.doc.key)),l.type!==1&&(o=o.add(l.doc),B=o.indexOf(l.doc.key)),{type:BA(l.type),doc:u,oldIndex:c,newIndex:B}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new z(M.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=nr._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=dc.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],n=[],r=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),r.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function BA(s){switch(s){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ee(61501,{type:s})}}/**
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
 */nr._jsonSchemaVersion="firestore/querySnapshot/1.0",nr._jsonSchema={type:Re("string",nr._jsonSchemaVersion),bundleSource:Re("string","QuerySnapshot"),bundleName:Re("string"),bundle:Re("string")};/**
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
 */function dA(s){if(s.limitType==="L"&&s.explicitOrderBy.length===0)throw new z(M.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}/**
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
 */class fA{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Zb(e)}set(e,t,n){this._verifyNotCommitted();const r=Zl(e,this._firestore),i=lA(r.converter,t,n),o=e0(this._dataReader,"WriteBatch.set",r._key,i,r.converter!==null,n);return this._mutations.push(o.toMutation(r._key,Vt.none())),this}update(e,t,n,...r){this._verifyNotCommitted();const i=Zl(e,this._firestore);let o;return o=typeof(t=$e(t))=="string"||t instanceof Ga?n0(this._dataReader,"WriteBatch.update",i._key,t,n,r):t0(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(o.toMutation(i._key,Vt.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=Zl(e,this._firestore);return this._mutations=this._mutations.concat(new _c(t._key,Vt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new z(M.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Zl(s,e){if((s=$e(s)).firestore!==e)throw new z(M.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return s}function Vs(s){s=ia(s,Ja);const e=ia(s.firestore,ih),t=oh(e),n=new hA(e);return dA(s._query),rA(t,s._query).then(r=>new nr(e,n,s,r))}function pA(s,e){const t=oh(s);return iA(t,e)}function Wr(s){return s=ia(s,ih),oh(s),new fA(s,e=>pA(s,e))}const Ef="@firebase/firestore",_f="4.21.0";(function(e,t=!0){cD(pr),ir(new Es("firestore",(n,{instanceIdentifier:r,options:i})=>{const o=n.getProvider("app").getImmediate(),l=new ih(new bb(n.getProvider("auth-internal")),new Ab(o,n.getProvider("app-check-internal")),yD(o,r),o);return i={useFetchStreams:t,...i},l._setSettings(i),l},"PUBLIC").setMultipleInstances(!0)),Mn(Ef,_f,e),Mn(Ef,_f,"esm2020")})();let eu;function Bt(){return eu||(eu=uA(Hp())),eu}const tu=s=>Object.fromEntries(Object.entries(s).filter(([,e])=>e!==void 0));class tl{uid;constructor(e){this.uid=e}path(...e){return["users",this.uid,...e].join("/")}async listBooks(){return(await Vs(Ms(Bt(),this.path("books")))).docs.map(t=>{const n=t.data();return[t.id,{title:n.title,author:n.author??null,pages:n.pages??null,textSha1:n.textSha1??null,updatedAt:n.updatedAt}]})}async putBook(e,t){const n=Wr(Bt());n.set(kn(Bt(),this.path("books",e)),tu(t)),await n.commit()}async listPositions(){return(await Vs(Ms(Bt(),this.path("positions")))).docs.map(t=>{const n=t.data();return[t.id,{pos:n.pos,textSha1:n.textSha1,before:n.before,updatedAt:n.updatedAt,deviceId:n.deviceId}]})}async putPosition(e,t){const n=Wr(Bt());n.set(kn(Bt(),this.path("positions",e)),tu(t)),await n.commit()}async listSessions(){return(await Vs(Ms(Bt(),this.path("sessions")))).docs.map(t=>[t.id,t.data()])}async getAggregates(e){const t=await Vs(Ms(Bt(),this.path("sessions",e,"aggregates")));return t.empty?null:Object.fromEntries(t.docs.map(n=>[n.id,n.data().data.toUint8Array()]))}async deleteAll(){const e=Bt(),t=[],n=async(...r)=>(await Vs(Ms(e,this.path(...r)))).docs.map(i=>i.ref);t.push(...await n("books"),...await n("positions"));for(const r of await n("texts"))t.push(...await n("texts",r.id,"chunks"),r);for(const r of await n("sessions"))t.push(...await n("sessions",r.id,"keys"),...await n("sessions",r.id,"aggregates"),r);for(let r=0;r<t.length;r+=400){const i=Wr(e);for(const o of t.slice(r,r+400))i.delete(o);await i.commit()}return t.length}async deleteBook(e,t){const n=Bt(),r=[];for(const i of t){for(const o of["keys","aggregates"])r.push(...(await Vs(Ms(n,this.path("sessions",i,o)))).docs.map(l=>l.ref));r.push(kn(n,this.path("sessions",i)))}r.push(kn(n,this.path("positions",e)),kn(n,this.path("books",e)));for(let i=0;i<r.length;i+=400){const o=Wr(n);for(const l of r.slice(i,i+400))o.delete(l);await o.commit()}}async putSession(e,t,n,r){const i=Wr(Bt());i.set(kn(Bt(),this.path("sessions",e)),tu(t));for(const o of Ta)i.set(kn(Bt(),this.path("sessions",e,"aggregates",o)),{data:lt.fromUint8Array(n[o])});for(const o of r)i.set(kn(Bt(),this.path("sessions",e,"keys",String(Math.floor(o.from/Lf)).padStart(6,"0"))),{from:o.from,count:o.count,data:lt.fromUint8Array(o.data)});await i.commit()}}const If="0.1.0",Yg=s=>`tuitype-recording:${s}`;class mA{uid=null;error=null;sent=0;closed=!1;tzOffset=0;queue=Promise.resolve();release=()=>{};store;session;meta;constructor(e,t,n){this.store=e,this.session=t,this.meta=n}flush(e=!1){return this.queue=this.queue.then(()=>this.closed?void 0:this.run(e)).catch(t=>{this.error=String(t)}),this.queue}async run(e){const t=this.session;if(!t.events.length||t.firstWall===null)return;const n=await this.store.deviceId();this.uid===null&&(this.uid=Jf(t.firstWall),globalThis.navigator?.locks?.request(Yg(this.uid),()=>new Promise(o=>{this.release=o})),this.tzOffset=0-new Date(t.firstWall*1e3).getTimezoneOffset()*60);const r=t.events.slice(this.sent);r.length&&await this.store.appendEvents(this.uid,this.sent,r),this.sent+=r.length;const i={uid:this.uid,startedAt:t.firstWall,endedAt:Date.now()/1e3,tzOffset:this.tzOffset,startPos:t.startPos,endPos:t.pos,activeSeconds:t.active,keystrokes:t.keystrokes,correct:t.correct,errors:t.errors,backspaces:t.backspaces,uncorrected:t.uncorrected,finished:t.done,bookId:this.meta.bookId,textSha1:this.meta.textSha1,textLength:this.meta.textLength,deviceId:n,version:If,termCols:this.meta.termCols,termRows:this.meta.termRows,client:`tuitype-web ${If}`,aggregates:e?Gf(Ff(t.events,t.firstWall,this.tzOffset)):null,synced:!1,remote:!1};await this.store.putSession(i),this.closed=e,e&&this.release()}setBook(e){this.meta={...this.meta,bookId:e}}close(){return this.flush(!0)}}async function gA(s){let e=0;const t=new Set((await globalThis.navigator?.locks?.query())?.held?.map(n=>n.name));for(const n of await s.sessions()){if(n.remote||n.aggregates||t.has(Yg(n.uid)))continue;const r=await s.events(n.uid);r.length&&(await s.putSession({...n,aggregates:Gf(Ff(r,n.startedAt,n.tzOffset))}),e+=1)}return e}function Jt(s){return new Promise((e,t)=>{let n;s.onsuccess=()=>{n=s.result},s.onerror=()=>t(s.error);const r=s.transaction;if(!r){t(new Error("IndexedDB request has no transaction"));return}r.oncomplete=()=>e(n),r.onabort=()=>t(r.error??new Error("IndexedDB transaction aborted"))})}class ah{db;constructor(e){this.db=e}static open(e="tuitype",t=indexedDB){return new Promise((n,r)=>{const i=t.open(e,1);i.onupgradeneeded=()=>{const o=i.result;o.createObjectStore("meta"),o.createObjectStore("books",{keyPath:"id"}),o.createObjectStore("positions",{keyPath:"bookId"}),o.createObjectStore("texts",{keyPath:"sha1"}),o.createObjectStore("sessions",{keyPath:"uid"}),o.createObjectStore("events",{keyPath:["uid","from"]})},i.onsuccess=()=>n(new ah(i.result)),i.onerror=()=>r(i.error)})}close(){this.db.close()}store(e,t="readonly"){return this.db.transaction(e,t).objectStore(e)}get(e,t){return Jt(this.store(e).get(t))}all(e){return Jt(this.store(e).getAll())}put(e,t,n){return Jt(this.store(e,"readwrite").put(t,n))}async deviceId(){const e=await this.get("meta","deviceId");if(e)return e;const t=crypto.randomUUID();return await this.put("meta",t,"deviceId"),t}getMeta(e){return this.get("meta",e)}setMeta(e,t){return this.put("meta",t,e)}getBook(e){return this.get("books",e)}books(){return this.all("books")}putBook(e){return this.put("books",e)}async deleteBook(e){await Jt(this.store("books","readwrite").delete(e))}async bookForText(e,t){const n=(await this.books()).filter(i=>i.textSha1===e).sort((i,o)=>o.updatedAt-i.updatedAt)[0];if(n)return n;const r={id:Jf(),title:t,author:null,pages:null,textSha1:e,updatedAt:Date.now()/1e3};return await this.putBook(r),r}getPosition(e){return this.get("positions",e)}positions(){return this.all("positions")}putPosition(e){return this.put("positions",e)}getText(e){return this.get("texts",e)}texts(){return this.all("texts")}putText(e){return this.put("texts",e)}getSession(e){return this.get("sessions",e)}sessions(){return this.all("sessions")}putSession(e){return this.put("sessions",e)}appendEvents(e,t,n){return this.put("events",{uid:e,from:t,events:n})}async events(e){const t=IDBKeyRange.bound([e,0],[e,Number.MAX_SAFE_INTEGER]);return(await Jt(this.store("events").getAll(t))).sort((r,i)=>r.from-i.from).flatMap(r=>r.events)}async removeBook(e){const t=await this.getBook(e);for(const r of await this.sessions())r.bookId===e&&(await Jt(this.store("events","readwrite").delete(IDBKeyRange.bound([r.uid,0],[r.uid,Number.MAX_SAFE_INTEGER]))),await Jt(this.store("sessions","readwrite").delete(r.uid)));await Jt(this.store("positions","readwrite").delete(e)),await this.deleteBook(e);const n=t?.textSha1;n&&!(await this.books()).some(r=>r.textSha1===n)&&await Jt(this.store("texts","readwrite").delete(n))}async resetSyncState(){for(const e of await this.books())await this.putBook({...e,syncedVersion:void 0});for(const e of await this.positions())await this.putPosition({...e,syncedVersion:void 0});for(const e of await this.sessions())e.remote||await this.putSession({...e,synced:!1})}async renameBook(e,t){const n=await this.getBook(e);if(!n)return;await this.putBook({...n,id:t}),await this.deleteBook(e);const r=await this.getPosition(e);r&&(await Jt(this.store("positions","readwrite").delete(e)),await this.putPosition({...r,bookId:t}));for(const i of await this.sessions())i.bookId===e&&await this.putSession({...i,bookId:t})}}function CA(s,e,t=()=>{}){const n=document.createElement("div");n.className="account";const r=document.createElement("button");r.type="button",r.className="toggle",r.textContent="account",r.setAttribute("aria-expanded","false");const i=g=>{n.classList.toggle("open",g),r.setAttribute("aria-expanded",String(g))};r.onclick=()=>i(!n.classList.contains("open"));const o=document.createElement("div");o.className="items";const l=document.createElement("span");l.id="sync-status";let u=null;n.append(r,o),s.append(n);const c=()=>{s.classList.remove("compact"),s.scrollWidth>s.clientWidth?s.classList.add("compact"):i(!1)},B=()=>{const g=document.createElement("span");return g.className="sep",g.textContent=" · ",g},f=(g,w)=>{o.replaceChildren();const p=document.createElement("button");if(p.type="button",g){const S=document.createElement("span");S.id="account-name",S.textContent=g.email??g.name??g.uid,p.id="sign-out",p.textContent="sign out",p.onclick=()=>void PI();const O=document.createElement("button");O.type="button",O.id="delete-cloud",O.textContent="delete cloud data",O.onclick=()=>{confirm(`Delete everything you have in the cloud (books, positions, sessions, key presses)?
Data on this device stays.`)&&t()},o.append(l,B(),S,B(),O,B(),p)}else if(p.id="sign-in",p.textContent="sign in with Google",p.onclick=async()=>{const S=await kI();S&&f(null,S)},o.append(p),w){const S=document.createElement("span");S.className="msg",S.textContent=` (${w})`,o.append(S)}c()};return f(null),SI(g=>{u=g,f(g),e(g)}),window.addEventListener("resize",c),document.fonts?.ready.then(c),document.addEventListener("click",g=>{n.contains(g.target)||i(!1)}),{setStatus:g=>{l.textContent=u?g:"",c()}}}const nu=(s,e,t="",n="text")=>`<label>${s} <input id="${e}" type="${n}" value="${t.replace(/"/g,"&quot;")}" ${n==="number"?'min="1"':""}></label>`;class yA{el=document.createElement("div");store;hooks;constructor(e,t,n){this.store=t,this.hooks=n,this.el.className="library hidden",this.el.setAttribute("role","dialog"),e.append(this.el)}get visible(){return!this.el.classList.contains("hidden")}hide(){this.el.classList.add("hidden"),this.hooks.close()}async show(){this.el.classList.remove("hidden"),await Ay(this.store).catch(()=>0);const e=(await this.store.books()).sort((u,c)=>u.title.localeCompare(c.title)),t=new Map((await this.store.texts()).map(u=>[u.sha1,Array.from(u.text).length])),n=new Map((await this.store.positions()).map(u=>[u.bookId,u.pos])),r=await this.store.sessions(),i=e.map(u=>{const c=u.textSha1?t.get(u.textSha1):void 0,B=Uf(r.filter(S=>S.bookId===u.id)),f=c?uy(n.get(u.id)??0,c,!!B):null,g=c?f===null?"":`${f}%`:"no text here",w=B?` · <span class="done">done ${new Date((B.startedAt+B.tzOffset)*1e3).toISOString().slice(0,10)}: ${wA(B)}</span>`:"",p=u.id===this.hooks.currentBookId()?"▸ ":"  ";return`<div class="book" data-id="${u.id}">${p}<button class="open" ${c?"":"disabled"}>${So(u.title)}</button> <span class="dim">${So(u.author??"")}${u.pages?` · ${u.pages} pages`:""}${[g].filter(Boolean).map(S=>` · ${S}`).join("")}</span>${w} <button class="edit">details</button></div>`}).join(""),o=new Set(e.filter(u=>u.textSha1&&t.has(u.textSha1)).map(u=>u.textSha1)),l=hu.map((u,c)=>o.has(u.sha1)?"":`<button class="example" data-i="${c}">${So(u.title)} (${So(u.author)})</button> `).join("");this.el.innerHTML=`<div class="box"><h2>Books</h2>${i||"<p>No books yet.</p>"}
      ${l?`<p class="dim">Add an example text, public domain: ${l}</p>`:""}
      <p><label>Add a text file (.txt) <input id="file" type="file" accept=".txt,text/plain"></label></p>
      <div id="form"></div><p><button id="close">close</button></p></div>`,this.el.querySelector("#close").addEventListener("click",()=>this.hide()),this.el.querySelector("#file").addEventListener("change",u=>void this.chosen(u));for(const u of this.el.querySelectorAll(".example"))u.addEventListener("click",async()=>{u.disabled=!0;try{await vy(this.store,hu[Number(u.dataset.i)])}catch(c){this.el.querySelector("#form").textContent=String(c);return}await this.show()});for(const u of this.el.querySelectorAll(".book")){const c=e.find(B=>B.id===u.dataset.id);u.querySelector(".open").addEventListener("click",()=>{this.el.classList.add("hidden"),this.hooks.open(c)}),u.querySelector(".edit").addEventListener("click",()=>this.form(c,null))}}async chosen(e){const t=e.target.files?.[0];t&&this.form(null,{name:t.name.replace(/\.[^.]*$/,"").trim(),raw:await t.text()})}form(e,t){const n=this.el.querySelector("#form");n.innerHTML=`<h3>${t?"New text":"Details"}</h3>${nu("Title","f-title",e?.title??t?.name??"")}
      ${nu("Author","f-author",e?.author??"")} ${nu("Pages","f-pages",e?.pages?String(e.pages):"","number")}
      <button id="f-save">save</button> ${e?'<button id="f-delete">delete book</button>':""} <span id="f-error"></span>`,n.querySelector("#f-delete")?.addEventListener("click",async()=>{if(!(!e||!confirm(`Delete "${e.title}" with its position and statistics? When signed in, its sessions are also deleted from the cloud, including ones from other devices (those keep a local copy). This cannot be undone.`)))try{await this.hooks.remove(e),await this.show()}catch(r){n.querySelector("#f-error").textContent=String(r instanceof Error?r.message:r)}}),n.querySelector("#f-save").addEventListener("click",async()=>{const r=l=>n.querySelector(l).value.trim(),i=Number(r("#f-pages")),o={title:r("#f-title")||e?.title||t?.name||"Untitled",author:r("#f-author")||null,pages:Number.isInteger(i)&&i>0?i:null};try{t?await $u(this.store,t.raw,o.title,o.author,o.pages,t.name):await Ry(this.store,e.id,o),await this.show()}catch(l){n.querySelector("#f-error").textContent=String(l instanceof Error?l.message:l)}})}}function wA(s){const e=s.activeSeconds>=1?`${Math.round(s.keystrokes/5/(s.activeSeconds/60))} wpm, `:"",t=s.keystrokes?`${Math.round(100*s.correct/s.keystrokes)}%, `:"",n=Math.floor(s.activeSeconds);return`${e}${t}${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}, ${s.keystrokes} chars`}function So(s){return s.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}class EA{el=document.createElement("div");store;hooks;constructor(e,t,n){this.store=t,this.hooks=n,this.el.className="library options hidden",this.el.setAttribute("role","dialog"),e.append(this.el)}get visible(){return!this.el.classList.contains("hidden")}hide(){this.el.classList.add("hidden"),this.hooks.close()}async show(){this.el.classList.remove("hidden");let e=await qf(this.store);this.el.innerHTML=`<div class="box"><h2>Options</h2>
      <p><label><input id="o-german-free" type="checkbox" ${e.germanFree?"checked":""}> German-keyboard-free mode</label></p>
      <p class="dim">Accepts a for ä, o for ö, u for ü (and capitals), s for ß. Saved in this browser only.</p>
      <p><label><input id="o-live-panel" type="checkbox" ${e.livePanel?"checked":""}> Live stats panel at the top (chars, speed, accuracy)</label></p>
      <p class="dim">Characters typed, speed and accuracy, updated as you type. Saved in this browser only.</p>
      <p><button id="o-close">close</button></p></div>`,this.el.querySelector("#o-close").addEventListener("click",()=>this.hide());for(const[t,n]of[["#o-german-free","germanFree"],["#o-live-panel","livePanel"]])this.el.querySelector(t).addEventListener("change",async r=>{e={...e,[n]:r.target.checked},await ky(this.store,e),this.hooks.changed(e)})}}const Df=80,_A=14,IA=3,DA=25,bA="↵";class TA{text;session;live;layout;top=0;width=Df;height=1;textTop=0;panel=!1;livePanel;grid;sinceSave=0;germanFree;constructor(e,t,n,r=!1,i=!1){this.text=e,this.germanFree=r,this.livePanel=i,this.session=new dB(e,t),this.session.germanFree=r,this.live=new pB(this.session),this.grid=n,this.resize(n)}newSession(e=this.session.done?0:this.session.pos){this.session=new dB(this.text,e),this.session.germanFree=this.germanFree,this.live=new pB(this.session),this.sinceSave=0,this.top=this.layout.initialTop(e,this.height)}setGermanFree(e){this.germanFree=e,this.session.germanFree=e}setLivePanel(e){this.livePanel=e,this.resize(this.grid)}resize(e){this.grid=e,this.panel=this.livePanel&&e.rows>=_A,this.textTop=this.panel?IA:0,this.height=Math.max(e.rows-2-this.textTop,1),this.width=Math.max(Math.min(e.cols-4,Df),1),this.layout=new yy(this.text,this.width),this.top=this.layout.initialTop(this.session.pos,this.height)}visible(){return this.layout.lines.slice(this.top,this.top+this.height)}press(e,t){const n=this.session;let r;if(e==="Escape")return{action:"quit",scrolled:!1};if(e==="Backspace")n.backspace(t),r="backspace";else{if(n.done)return{action:"ignored",scrolled:!1};if(e==="Enter")n.type(`
`,t),r="type";else if(Array.from(e).length===1&&e>=" "&&!(e>=""&&e<=""))n.type(e,t),r="type";else return{action:"ignored",scrolled:!1}}this.sinceSave+=1;const i=this.top;return this.top=this.layout.scroll(this.top,n.pos,this.height),{action:r,scrolled:this.top!==i}}shouldSave(){return this.sinceSave<DA?!1:(this.sinceSave=0,!0)}statusText(e){const t=this.session,n=Math.floor(100*t.pos/Math.max(t.text.length,1));return t.done?"Finished! Esc to stop, Backspace to go back":`${e}  ${n}%  Esc to stop`}panelLines(){const e=this.live.view,t=Math.floor(e.active/60),n=Math.floor(e.active%60),r=`${e.paused?"paused":`${Math.round(e.wpm).toString().padStart(4)} wpm`}   avg ${Math.round(e.avg)}   best ${Math.round(this.live.best)}   ${Math.round(e.accuracy)}%`,i=`chars ${e.chars}   streak ${e.streak}   errors ${e.errors}   backspaces ${e.backspaces}   typing ${t}:${String(n).padStart(2,"0")}`;return[r,i]}}const su="▁▂▃▄▅▆▇█";function Xg(s,e){if(!s.length)return"";const t=e??(Math.max(...s)||1);return s.map(n=>su[Math.min(Math.floor(n/t*(su.length-1)+.5),su.length-1)]).join("")}const ru=30,bf=15,Tf=3,vf=10,vA=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],$r=s=>s.aggregates;function Lt(s,e=0){if(!Number.isFinite(s))return s;const t=10**e,n=s*t,o=(s.toFixed(Math.min(e+40,100)).split(".")[1]??"").slice(e);if(/^50*$/.test(o)){const u=Math.floor(n);return(u%2===0?u:u+1)/t}return Number(s.toFixed(e))}const St=(s,e)=>e?Lt(100*s/e,1):null,Ft=(s,e)=>e&&e>=1?Lt(s/5/(e/60),1):null,Qr=s=>{const e=Math.trunc(s||0);return`${Math.floor(e/3600)}:${String(Math.floor(e%3600/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`},Ro=s=>s===" "?"space":s===`
`?"enter":s===null?"-":s,iu=(s,e)=>Math.floor((s+e)/86400),Af=s=>new Date(s*864e5).toISOString().slice(0,10),AA=s=>((s+3)%7+7)%7,Yr=(s,e,t=!1)=>new Date(Math.floor(s+e)*1e3).toISOString().slice(0,t?10:16).replace("T"," ");function SA(s,e){const t=[...new Set(s)].sort((o,l)=>o-l);let n=0,r=0,i=null;for(const o of t)r=i!==null&&o-i===1?r+1:1,n=Math.max(n,r),i=o;return[i!==null&&e-i<=1?r:0,n]}const wt=s=>s.reduce((e,t)=>e+t,0),jt=(s,e)=>s<e?-1:s>e?1:0;class RA{sessions;books;today;constructor(e,t,n){this.books=t,this.today=n.today,this.sessions=e.filter(r=>(n.since===void 0||r.startedAt>=n.since)&&(n.bookId===void 0||r.bookId===n.bookId))}totals(e){const t=new Map;for(const n of this.sessions)for(const r of $r(n)?.[e]??[]){const i=t.get(r[0])??[0,0,0,0];i[0]+=r[1],i[1]+=r[2],i[2]+=r[3],i[3]+=r[4],t.set(r[0],i)}return t}flow(){const e=Object.fromEntries(cu.map(t=>[t,0]));for(const t of this.sessions){const n=$r(t)?.flow;if(n)for(const r of cu)e[r]=r==="longest_clean_run"||r==="peak_burst_wpm"?Math.max(e[r],n[r]):e[r]+n[r]}return e}percentile(e){const t=new Map;for(const l of this.sessions)for(const[u,c]of $r(l)?.intervals??[])t.set(u,(t.get(u)??0)+c);const n=[...t].sort((l,u)=>l[0]-u[0]),r=wt(n.map(l=>l[1]));if(!r)return null;const i=Math.trunc((r-1)*e);let o=0;for(const[l,u]of n)if(o+=u,o>i)return l*xf;return null}overview(){const e=this.sessions,t=e.length,n=wt(e.map(G=>G.keystrokes)),r=wt(e.map(G=>G.correct)),i=wt(e.map(G=>G.activeSeconds)),o=wt(e.map(G=>G.uncorrected)),l=wt(e.map(G=>G.backspaces)),u=t?[...e].sort((G,Y)=>G.startedAt-Y.startedAt||jt(G.uid,Y.uid))[0]:null,c=t?[...e].sort((G,Y)=>Y.endedAt-G.endedAt||jt(G.uid,Y.uid))[0]:null,B=e.map(G=>iu(G.startedAt,G.tzOffset)),[f,g]=SA(B,this.today);let w=null;for(const G of e)if(G.activeSeconds>=30&&G.keystrokes>=50){const Y=G.keystrokes/5/(G.activeSeconds/60);(w===null||Y>w)&&(w=Y)}const p=new Map;e.forEach((G,Y)=>{const Ee=p.get(B[Y])??[0,0];Ee[0]+=G.keystrokes,Ee[1]+=G.activeSeconds,p.set(B[Y],Ee)});const S=[...p].sort((G,Y)=>G[0]-Y[0]).slice(-30).map(([,[G,Y]])=>Ft(G,Y)||0),O=this.flow(),H=O.peak_burst_wpm,W=[["sessions",t],["completed texts",e.filter(G=>G.finished).length],["first session",u?Yr(u.startedAt,u.tzOffset):null],["last session",c?Yr(c.endedAt,c.tzOffset):null],["days practiced",new Set(B).size],["current streak (days)",f],["longest streak (days)",g],["time in app",Qr(wt(e.map(G=>G.endedAt-G.startedAt)))],["typing time",Qr(i)],["keystrokes",n],["words typed (keys/5)",ln(n/5)],["accuracy %",St(r,n)],["mistakes",wt(e.map(G=>G.errors))],["left uncorrected",o],["backspaces",l],["backspaces per 100 keys",n?Lt(100*l/n,1):null],["gross wpm",Ft(n,i)],["net wpm",Ft(Math.max(n-o,0),i)],["best session wpm",w?Lt(w,1):null],[`peak ${Po}-key burst wpm`,H?Lt(H,1):null],["daily wpm trend (last 30 days)",Xg(S)],["median key interval ms",this.percentile(.5)],["90th percentile interval ms",this.percentile(.9)],["hesitations (1-5 s gaps)",O.hesitations],["pauses (over 5 s)",O.breaks],["longest error-free run (keys)",O.longest_clean_run]];return{name:"overview",title:"Overview",columns:["metric","value"],rows:W}}mistakes(){const e=this.flow(),t=e.backspace_runs,n=[["mistakes",wt(this.sessions.map(r=>r.errors))],["mistakes later corrected (retypes)",e.fixed],["backspace runs",t],["runs that fixed a mistake",e.runs_fixing_error],["runs that erased only correct text",e.needless_runs],["average backspace run (chars)",t?Lt(e.run_chars/t,1):null],["chars typed after a mistake before noticing",e.overshoot_n?Lt(e.overshoot_sum/e.overshoot_n,1):null],["mean time to notice a mistake (s)",e.notice_n?Lt(e.notice_ms_sum/e.notice_n/1e3,2):null]];return{name:"mistakes",title:"How mistakes are handled",columns:["metric","value"],rows:n}}days(){const e=new Map;for(const n of this.sessions){const r=iu(n.startedAt,n.tzOffset),i=e.get(r)??[0,0,0,0,0];i[0]+=1,i[1]+=n.activeSeconds,i[2]+=n.keystrokes,i[3]+=n.correct,i[4]+=n.uncorrected,e.set(r,i)}const t=[...e].sort((n,r)=>n[0]-r[0]).slice(-14).map(([n,[r,i,o,l,u]])=>[Af(n),r,Lt(i/60,1),o,Ft(o,i),Ft(Math.max(o-u,0),i),St(l,o)]);return{name:"days",title:"Last 14 days",columns:["date","sessions","typing min","keys","gross wpm","net wpm","accuracy %"],rows:t}}weeks(){const e=new Map;for(const n of this.sessions){const r=iu(n.startedAt,n.tzOffset),i=r-AA(r),o=e.get(i)??[0,0,0,0];o[0]+=1,o[1]+=n.activeSeconds,o[2]+=n.keystrokes,o[3]+=n.correct,e.set(i,o)}const t=[...e].sort((n,r)=>n[0]-r[0]).slice(-12).map(([n,[r,i,o,l]])=>[`week of ${Af(n)}`,r,Lt(i/60,1),o,Ft(o,i),St(l,o)]);return{name:"weeks",title:"Last 12 weeks",columns:["week","sessions","typing min","keys","gross wpm","accuracy %"],rows:t}}byTime(e,t,n,r,i){const o=new Map;for(const u of this.sessions)for(const c of $r(u)?.buckets??[]){const B=o.get(c[r])??[0,0,0];B[0]+=c[2],B[1]+=c[3],B[2]+=c[4],o.set(c[r],B)}const l=[...o].sort((u,c)=>u[0]-c[0]).map(([u,[c,B,f]])=>[i(u),c,Ft(c,f/1e3),St(c-B,c)]);return{name:e,title:t,columns:[n,"keys","gross wpm","accuracy %"],rows:l}}hours(){return this.byTime("hours","By hour of day (local time)","hour",1,e=>`${String(e).padStart(2,"0")}:00`)}weekdays(){return this.byTime("weekdays","By weekday","weekday",0,e=>`${e+1} ${vA[e]}`)}ranked(e,t,n,r=i=>!0){return[...e].filter(([,i])=>i[0]>=t&&r(i)).sort((i,o)=>{const l=n(i[1]),u=n(o[1]);for(let c=0;c<l.length;c++)if(l[c]!==u[c])return u[c]-l[c];return jt(i[0],o[0])}).slice(0,vf)}keysTable(e,t,n){const r=this.ranked(this.totals("chars"),ru,n).map(([i,[o,l,u,c]])=>[Ro(i),o,l,St(l,o),u?ln(c/u):null]);return{name:e,title:t,columns:["key","times","mistakes","mistake %","mean ms"],rows:r}}slow_keys(){return this.keysTable("slow_keys",`Slowest keys (at least ${ru} presses)`,e=>[e[2]?e[3]/e[2]:-1/0])}error_keys(){return this.keysTable("error_keys",`Most mistyped keys (at least ${ru} presses)`,e=>[e[1]/e[0]])}char_accuracy(){const e=[...this.totals("chars")].sort((t,n)=>n[1][0]-t[1][0]||jt(t[0],n[0])).map(([t,[n,r,i,o]])=>[Ro(t),n,r,St(n-r,n),i?ln(o/i):null]);return{name:"char_accuracy",title:"Accuracy per character",columns:["key","times","mistakes","accuracy %","mean ms"],rows:e}}confusions(){const e=new Map;for(const n of this.sessions)for(const[r,i,o]of $r(n)?.confusions??[]){const l=JSON.stringify([r,i]);e.set(l,(e.get(l)??0)+o)}const t=[...e].map(([n,r])=>({k:JSON.parse(n),n:r})).sort((n,r)=>r.n-n.n||jt(n.k[0],r.k[0])||jt(n.k[1],r.k[1])).slice(0,vf*2).map(({k:n,n:r})=>[Ro(n[0]),Ro(n[1]),r]);return{name:"confusions",title:"Most common mix-ups",columns:["wanted","typed","times"],rows:t}}bigramTable(e,t,n){const r=this.ranked(this.totals("bigrams"),bf,n).map(([i,[o,l,u,c]])=>[i.replaceAll(" ","␣").replaceAll(`
`,"↵"),o,l,St(l,o),u?ln(c/u):null]);return{name:e,title:t,columns:["pair","times","mistakes","mistake %","mean ms"],rows:r}}slow_bigrams(){return this.bigramTable("slow_bigrams",`Slowest letter pairs (at least ${bf} times)`,e=>[e[2]?e[3]/e[2]:-1/0])}error_bigrams(){return this.bigramTable("error_bigrams","Most mistyped letter pairs",e=>[e[1]/e[0],e[0]])}wordTable(e,t,n){const r=this.ranked(this.totals("words"),Tf,n,i=>i[2]>0).map(([i,[o,l,u,c]])=>[i,o,l,St(l,o),ln(c/u)]);return{name:e,title:t,columns:["word","times","with mistake","mistake %","ms per letter"],rows:r}}slow_words(){return this.wordTable("slow_words",`Slowest words (at least ${Tf} times)`,e=>[e[3]/e[2]])}missed_words(){return this.wordTable("missed_words","Most mistyped words",e=>[e[1]/e[0],e[0]])}booksTable(){const e=this.books.map(t=>{const n=this.sessions.filter(w=>w.bookId===t.id),r=n.length?Math.max(...n.map(w=>w.textLength)):null,i=n.length?n.reduce((w,p)=>p.startedAt>w.startedAt||p.startedAt===w.startedAt&&jt(p.uid,w.uid)>0?p:w):null,o=n.length?wt(n.map(w=>Math.max(w.endPos-w.startPos,0))):null,l=n.length?wt(n.map(w=>w.activeSeconds)):null,u=n.length?wt(n.map(w=>w.keystrokes)):null,c=n.length?wt(n.map(w=>w.correct)):null,B=n.length?Math.max(...n.map(w=>w.startedAt+w.tzOffset)):null,f=Uf(n),g=r&&!i?.finished?St(i?.endPos||0,r):null;return{sort:B,title:t.title,id:t.id,row:[t.title,t.author,t.pages,g,t.pages&&r?Lt(t.pages*(o||0)/r,1):null,n.length,Qr(l),Ft(u||0,l),St(c||0,u),n.filter(w=>w.finished).length,B?Yr(B,0,!0):null,f?Yr(f.startedAt+f.tzOffset,0,!0):null,f?Ft(f.keystrokes,f.activeSeconds):null,f?St(f.correct,f.keystrokes):null,f?Qr(f.activeSeconds):null,f?f.keystrokes:null]}}).sort((t,n)=>(n.sort??-1/0)-(t.sort??-1/0)||jt(t.title,n.title)||jt(t.id,n.id)).map(t=>t.row);return{name:"books",title:"Books",columns:["title","author","pages","progress %","pages typed","sessions","typing","gross wpm","accuracy %","completed","last","done on","done wpm","done acc %","done time","done chars"],rows:e}}sessionsTable(){const e=n=>this.books.find(r=>r.id===n.bookId)?.title??n.textSha1.slice(0,8),t=[...this.sessions].sort((n,r)=>r.startedAt-n.startedAt||jt(r.uid,n.uid)).slice(0,15).map(n=>[Yr(n.startedAt,n.tzOffset),e(n),Qr(n.activeSeconds),n.keystrokes,Ft(n.keystrokes,n.activeSeconds),Ft(Math.max(n.keystrokes-n.uncorrected,0),n.activeSeconds),St(n.correct,n.keystrokes),n.errors,n.backspaces]);return{name:"sessions",title:"Latest sessions",columns:["started","text","typing","keys","gross wpm","net wpm","accuracy %","mistakes","backspaces"],rows:t}}all(){return[this.overview(),this.mistakes(),this.days(),this.weeks(),this.hours(),this.weekdays(),this.slow_keys(),this.error_keys(),this.char_accuracy(),this.confusions(),this.slow_bigrams(),this.error_bigrams(),this.slow_words(),this.missed_words(),this.booksTable(),this.sessionsTable()]}}const Sf=[["all time",void 0],["last 30 days",30],["last 7 days",7]],kA=s=>s===null?"-":typeof s=="number"&&!Number.isInteger(s)?s.toFixed(1):String(s),PA=(s,e)=>s&&e.some(t=>t.id===s)?s:"",$s=s=>s.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function NA(s){if(!s.rows.length)return`<h3>${$s(s.title)}</h3><p class="dim">(no data yet)</p>`;const e=s.columns.map((r,i)=>s.rows.every(o=>typeof o[i]=="number"||o[i]===null)),t=s.columns.map((r,i)=>`<th class="${e[i]?"num":""}">${$s(r)}</th>`).join(""),n=s.rows.map(r=>`<tr>${r.map((i,o)=>`<td class="${e[o]?"num":""}">${$s(kA(i))}</td>`).join("")}</tr>`).join("");return`<h3>${$s(s.title)}</h3><table data-name="${s.name}"><thead><tr>${t}</tr></thead><tbody>${n}</tbody></table>`}class OA{el=document.createElement("div");store;hooks;range=0;constructor(e,t,n){this.store=t,this.hooks=n,this.el.className="library stats hidden",this.el.setAttribute("role","dialog"),e.append(this.el)}get visible(){return!this.el.classList.contains("hidden")}hide(){this.el.classList.add("hidden"),this.hooks.close()}async show(){this.el.classList.remove("hidden");const e=(await this.store.books()).sort((B,f)=>B.title.localeCompare(f.title)),t=(await this.store.sessions()).filter(B=>B.aggregates),n=await this.store.getMeta("statsBookId"),r=PA(n,e);n&&!r&&await this.store.setMeta("statsBookId","");const i=Sf[this.range][1],o=Date.now()/1e3,l=Math.floor((o-new Date().getTimezoneOffset()*60)/86400),u=new RA(t,e,{today:l,since:i?o-i*86400:void 0,bookId:r||void 0}),c=(B,f)=>B.map(([g,w])=>`<option value="${$s(g)}" ${g===f?"selected":""}>${$s(w)}</option>`).join("");this.el.innerHTML=`<div class="box wide"><h2>Statistics</h2>
      <p><label>Book <select id="s-book">${c([["","all books"],...e.map(B=>[B.id,B.title])],r)}</select></label>
      <label>Period <select id="s-range">${c(Sf.map(([B],f)=>[String(f),B]),String(this.range))}</select></label>
      <button id="s-close">close</button></p>
      ${u.sessions.length?u.all().map(NA).join(""):"<p>No sessions yet: type something first.</p>"}</div>`,this.el.querySelector("#s-close").addEventListener("click",()=>this.hide()),this.el.querySelector("#s-book").addEventListener("change",async B=>{await this.store.setMeta("statsBookId",B.target.value),this.visible&&await this.show()}),this.el.querySelector("#s-range").addEventListener("change",B=>{this.range=Number(B.target.value),this.show()})}}const ko=1,Rf={[Pf]:"ok",[rr]:"bad",[Nf]:"fixed",[Of]:"old"};class xA{root;text=document.createElement("div");panel=document.createElement("div");status=document.createElement("div");overlay=document.createElement("div");probe=document.createElement("span");cells=new Map;charW=10;lineH=24;left=0;title;constructor(e,t){this.root=e,this.title=t,this.probe.id="probe",this.probe.textContent="M".repeat(100),this.text.className="text",this.panel.className="panel",this.status.className="status",this.overlay.className="overlay hidden",e.append(this.probe,this.text,this.panel,this.status,this.overlay)}setTitle(e){this.title=e}measure(){const e=this.probe.getBoundingClientRect();return this.charW=e.width/100||10,this.lineH=e.height||24,{cols:Math.max(Math.floor(this.root.clientWidth/this.charW),1),rows:Math.max(Math.floor(this.root.clientHeight/this.lineH)-ko,1)}}draw(e){const{cols:t,rows:n}=e.grid;this.left=Math.max(Math.floor((t-e.width)/2),0)*this.charW,this.text.style.left=`${this.left}px`,this.text.style.top=`${(ko+e.textTop)*this.lineH}px`,this.text.replaceChildren(),this.cells.clear();for(const r of e.visible()){const i=document.createElement("div");i.className="line";for(let o=r.start;o<r.end;o++){const l=document.createElement("span");this.cells.set(o,l),this.paint(e,o),i.append(l)}this.text.append(i)}this.panel.style.left=`${this.left}px`,this.panel.style.top=`${ko*this.lineH}px`,this.panel.style.width=`${e.width*this.charW}px`,this.panel.classList.toggle("hidden",!e.panel),this.status.style.top=`${(ko+n-1)*this.lineH}px`,this.drawPanel(e),this.status.textContent=e.statusText(this.title)}touch(e,...t){for(const n of t)this.cells.has(n)&&this.paint(e,n);this.status.textContent=e.statusText(this.title)}paint(e,t){const n=this.cells.get(t);if(!n)return;const r=e.session.marks[t],i=e.session.text[t],o=["c"];Rf[r]&&o.push(Rf[r]),r===rr&&i===" "&&o.push("space"),t===e.session.pos&&o.push("cursor"),n.className=o.join(" ");const l=i===`
`?bA:i;n.textContent!==l&&(n.textContent=l)}drawPanel(e){const[t,n]=e.panelLines(),r=Xg(e.live.history,Math.max(e.live.best,1,...e.live.history)),i=e.width-t.length-3;this.panel.replaceChildren();const o=document.createElement("div");if(o.textContent=t,i>0&&r){const u=document.createElement("span");u.className="dim",u.textContent="   "+r.slice(-i),o.append(u)}const l=document.createElement("div");l.className="dim",l.textContent=n,this.panel.append(o,l)}showOverlay(e){this.overlay.textContent=e??"",this.overlay.classList.toggle("hidden",e===null)}}const Wo=()=>performance.now()/1e3,Tr=document.getElementById("app"),be=await ah.open();await gA(be);let Tt,Ss="",ae,vr,De="typing",Cn=null,ou=!1,au=!1,Ju=await qf(be);const Ke=new xA(Tr,"tuitype");function nl(){vr=new mA(be,ae.session,{bookId:Tt.id,textSha1:Ss,textLength:ae.session.text.length,termCols:ae.grid.cols,termRows:ae.grid.rows})}let Da=0,ba=Promise.resolve(),kf=0;async function lh(){let s;do s=ba,await s;while(ba!==s);await cy(be,{bookId:Tt.id,text:ae.text,sha1:Ss,pos:ae.session.pos,keystrokes:ae.session.keystrokes}),Da=(await be.getPosition(Tt.id))?.updatedAt??0,await be.setMeta("lastBookId",Tt.id)}function uh(){if(!Cn||document.visibilityState!=="visible"||Date.now()-kf<3e3)return;kf=Date.now();const s=new tl(Cn),e=async()=>{try{const t=ae,n=await hy(be,s,Tt.id,Da,async()=>(await iC(),Tt.id));if(!n||ae!==t)return;Da=n.updatedAt;const r=va(ae.text,n,Ss);if(r===ae.session.pos)return;De==="typing"&&await vr.close(),ae.newSession(r),Ke.draw(ae),nl()}catch{}};ba=ba.then(e)}async function ju(s){const e=s.textSha1?await be.getText(s.textSha1):void 0;if(!e)throw new Error(`no text for ${s.title} on this device`);Tt=s,Ss=e.sha1;const t=await be.getPosition(s.id);Da=t?.updatedAt??0;const n=va(e.text,t,Ss);ae=new TA(e.text,n,Ke.measure(),Ju.germanFree,Ju.livePanel),Ke.setTitle(s.title),Ke.draw(ae),nl(),await be.setMeta("lastBookId",s.id)}async function Zg(){const s=await be.getMeta("lastBookId"),e=s?await be.getBook(s):void 0;return e?.textSha1&&await be.getText(e.textSha1)?e:Sy(be)}await ju(await Zg());const eC=new yA(Tr,be,{open:async s=>{await sC(),await ju(s),De="typing"},close:()=>{De==="library"&&(De="stopped")},currentBookId:()=>Tt.id,remove:async s=>{Cn&&await oy(be,new tl(Cn),s.id),await be.removeBook(s.id),s.id===Tt.id&&await ju(await Zg())}}),tC=new OA(Tr,be,{close:()=>{De==="stats"&&(De="stopped")}}),sl=document.createElement("div");sl.className="topbar";Tr.append(sl);const Ar=document.createElement("div");Ar.className="books-link";const nC=new EA(Tr,be,{changed:s=>{Ju=s,ae.setGermanFree(s.germanFree),ae.setLivePanel(s.livePanel),Ke.draw(ae)},close:()=>{De==="options"&&(De="stopped")}});Ar.innerHTML='<button id="books" type="button">books</button> · <button id="stats" type="button">stats</button> · <button id="options" type="button">options</button>';sl.append(Ar);Ar.querySelector("#books").addEventListener("click",async()=>{await Rs(),De="library",Ke.showOverlay(null),await eC.show()});Ar.querySelector("#stats").addEventListener("click",async()=>{await Rs(),De="stats",Ke.showOverlay(null),await tC.show()});Ar.querySelector("#options").addEventListener("click",async()=>{await Rs(),De="options",Ke.showOverlay(null),await nC.show()});async function sC(){await vr.close(),await lh()}async function Rs(){De!=="stopped"&&(De="stopped",await sC(),Ke.showOverlay(ae.session.done?`Finished! Your statistics are saved.

Press Enter or click to start the text over.`:`Stopped. Your place is saved.

Press Enter or click to continue.`),ch())}function rC(){De="typing",Ke.showOverlay(null),ae.newSession(),Ke.draw(ae),nl()}const sr=CA(sl,s=>{Cn=s?.uid??null,sr.setStatus(s?"signed in":""),s&&ch()},async()=>{if(Cn)try{const s=await new tl(Cn).deleteAll();await be.resetSyncState(),sr.setStatus(`deleted ${s} documents from the cloud`)}catch(s){sr.setStatus(`not deleted (${s instanceof Error?s.message:s})`)}});async function iC(){const s=Tt,e=await Py(be,s,Ss);!e||Tt!==s||(Tt=e,vr.setBook(e.id),await be.setMeta("lastBookId",e.id))}async function ch(s=0){if(!Cn)return;if(ou){au=!0;return}ou=!0,au=!1;let e=0;sr.setStatus("syncing…");try{const t=await iy(be,new tl(Cn),iC);if(e=s+t.pulled.sessions+t.pushed.sessions,sr.setStatus(`synced ${new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}${e?` (${e} sessions)`:""}`),ae.session.keystrokes===0&&De==="typing"){const n=va(ae.text,await be.getPosition(Tt.id),Ss);n!==ae.session.pos&&(ae.newSession(n),Ke.draw(ae),nl())}}catch(t){sr.setStatus(`not synced (${t instanceof Error?t.message:t})`)}finally{ou=!1,au&&ch(e)}}document.addEventListener("keydown",s=>{if(s.isComposing||s.key==="Dead"||s.key==="Process")return;if(De==="library"||De==="stats"||De==="options"){s.key==="Escape"&&{library:eC,stats:tC,options:nC}[De].hide();return}if(De==="stopped"){if(s.ctrlKey||s.metaKey||s.altKey||/^F\d+$/.test(s.key))return;s.key==="Enter"&&rC(),s.preventDefault();return}if((s.ctrlKey||s.metaKey)&&!s.getModifierState("AltGraph"))return;const e=ae.session.pos,{action:t,scrolled:n}=ae.press(s.key,Wo());if(t!=="ignored"){if(s.preventDefault(),t==="quit"){Rs();return}ae.live.update(Wo()),ae.live.refresh(Wo()),n?Ke.draw(ae):(Ke.touch(ae,e,ae.session.pos),ae.panel&&Ke.drawPanel(ae)),ae.shouldSave()&&(lh(),vr.flush()),t==="type"&&ae.session.done&&Rs()}});setInterval(()=>{De==="typing"&&ae.live.update(Wo())&&Ke.drawPanel(ae)},1e3);window.addEventListener("resize",()=>{ae.resize(Ke.measure()),Ke.draw(ae)});document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"){uh();return}document.visibilityState!=="hidden"||De!=="typing"||(RI()?(lh(),vr.flush()):Rs())});window.addEventListener("focus",uh);window.addEventListener("pageshow",uh);window.addEventListener("pagehide",()=>{De==="typing"&&Rs()});Tr.addEventListener("click",s=>{De==="stopped"&&!s.target.closest(".account, .books-link")&&rC()});
