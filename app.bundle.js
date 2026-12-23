import{a as Gr,b as Is}from"./bundle/chunk-I5JWGYQ6.js";var O=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Eh=/(#[^\n]*)|([rfbuRFBU]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:[^"\\\n]|\\.)*"?))|([rfbuRFBU]{0,2}'(?:[^'\\\n]|\\.)*'?)|\b(\d[\d_]*(?:\.\d+)?)\b|\b(False|None|True|and|as|assert|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)\b|\b(print|len|range|int|float|str|list|dict|bool|tuple|set|type|input|open|sum|min|max|sorted|enumerate|zip|round|self)\b/g,Na=e=>/\.py$/.test(e||"")?"python":"java";function Ds(e,t){let n=t==="python"?new RegExp(Eh.source,"g"):/(\/\/[^\n]*)|(\$?@?"(?:[^"\\\n]|\\.)*"?)|('(?:[^'\\\n]|\\.)*')|\b(\d+(?:\.\d+)?)\b|\b(public|private|protected|class|interface|extends|implements|package|import|final|boolean|super|this|throws|throw|try|catch|instanceof|int|string|bool|void|return|if|else|for|foreach|while|do|break|continue|new|true|false|var|double|char|in|null|const|static)\b|\b(List|Console|Math)\b/g,s="",a=0,r;for(;r=n.exec(e);){s+=O(e.slice(a,r.index));let o=r[1]?"co":r[2]||r[3]?"st":r[4]?"nu":r[5]?"kw":"ty";s+=r[0].split(`
`).map(i=>`<span class="${o}">${O(i)}</span>`).join(`
`),a=n.lastIndex}return s+O(e.slice(a))}var Mh=0;function Gi(e,{code:t="",label:n="Code",onChange:s=null,minLines:a=3,guard:r=null,watch:o=!1,lang:i="java"}={}){let h="ed"+ ++Mh+"-"+Math.random().toString(36).slice(2,6);e.classList.add("ed"),e.innerHTML=`<div class="ed-gutter" aria-hidden="true"></div>
    <div class="ed-main">
      <pre class="ed-hl" aria-hidden="true"><code></code></pre>
      <textarea class="ed-ta" id="${h}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="${O(n)}. Esc, then Tab, to leave the editor."></textarea>
    </div>`;let l=e.querySelector("textarea"),u=e.querySelector(".ed-hl code"),p=e.querySelector(".ed-gutter"),c=e.querySelector(".ed-main"),f={};l.value=t,l.readOnly=o;let g=!1,b=t;if(r){let D=()=>l.value.slice(l.selectionStart,l.selectionEnd);l.addEventListener("copy",N=>{N.preventDefault(),N.stopPropagation(),D()&&(r.clip=D())}),l.addEventListener("cut",N=>{N.preventDefault(),N.stopPropagation(),D()&&!o&&(r.clip=D(),B(""))}),l.addEventListener("paste",N=>{N.preventDefault(),N.stopPropagation();let ne=(N.clipboardData?.getData("text/plain")||"").length;o||(r.clip?B(r.clip):r.blocked("paste",ne))});for(let N of["drop","dragstart"])l.addEventListener(N,ne=>{ne.preventDefault(),N==="drop"&&r.blocked("drop",0)});l.addEventListener("beforeinput",N=>{if(g||!N.inputType)return;let ne=N.inputType==="insertText"||N.inputType==="insertCompositionText"||N.inputType==="insertLineBreak";N.inputType.startsWith("delete")||N.inputType.startsWith("history")||ne&&(N.data||"").length<=2||(N.preventDefault(),r.blocked(N.inputType==="insertReplacementText"?"replace":"outside",(N.data||"").length))})}function x(){if(!r||l.value===b)return!1;let D=l.value.length-b.length;return l.value=b,T(),r.blocked("outside",Math.max(D,0)),!0}function T(){let D=l.value,N=D.split(`
`),ne=Math.max(N.length,a),oe=Ds(D+(D.endsWith(`
`)?" ":""),i).split(`
`);u.innerHTML=oe.map((ee,ie)=>`<span class="ln${f[ie+1]?" "+f[ie+1]:""}">${ee||" "}</span>`).join(`
`);let L="";for(let ee=1;ee<=ne;ee++)L+=`<span class="${f[ee]?f[ee]:""}">${ee}</span>`;p.innerHTML=L,l.rows=ne,l.style.height="auto",l.style.height=Math.max(l.scrollHeight,ne*y()+_())+"px",c.style.height=l.style.height}let y=()=>parseFloat(getComputedStyle(l).lineHeight)||21,_=()=>{let D=getComputedStyle(l);return parseFloat(D.paddingTop)+parseFloat(D.paddingBottom)+2};l.addEventListener("scroll",()=>{u.parentElement.scrollLeft=l.scrollLeft}),l.addEventListener("input",D=>{if(r&&!g&&!D.isTrusted){x();return}b=l.value,f={},T(),s?.(l.value)}),l.addEventListener("keydown",D=>{if(D.key==="Escape"){l.blur();return}if(o)return;let N=l.selectionStart,ne=l.selectionEnd,oe=l.value;if(D.key==="Tab"){D.preventDefault();let L=oe.lastIndexOf(`
`,N-1)+1;if(D.shiftKey){let ee=oe.indexOf(`
`,ne),ie=ee<0?oe.length:ee,Ie=oe.slice(L,ie).split(`
`).map(_e=>_e.replace(/^ {1,4}/,"")).join(`
`);q(oe.slice(0,L)+Ie+oe.slice(ie),L,L+Ie.length)}else if(N!==ne&&oe.slice(N,ne).includes(`
`)){let ee=oe.indexOf(`
`,ne-1),ie=ee<0?oe.length:ee,Ie=oe.slice(L,ie).split(`
`).map(_e=>"    "+_e).join(`
`);q(oe.slice(0,L)+Ie+oe.slice(ie),L,L+Ie.length)}else B("    ");return}if(D.key==="Enter"&&!D.shiftKey&&!D.metaKey&&!D.ctrlKey){D.preventDefault();let L=oe.lastIndexOf(`
`,N-1)+1,ee=oe.slice(L,N),ie=/^\s*/.exec(ee)[0];(i==="python"?/:\s*(#.*)?$/.test(ee):/\{\s*$/.test(ee))&&(ie+="    "),B(`
`+ie);return}if(D.key==="Backspace"&&i==="python"&&N===ne&&!D.metaKey&&!D.ctrlKey&&!D.altKey){let L=oe.slice(oe.lastIndexOf(`
`,N-1)+1,N),ee=L.length%4||4;if(L.length>1&&/^ +$/.test(L)){D.preventDefault(),q(oe.slice(0,N-ee)+oe.slice(ne),N-ee,N-ee);return}}if(D.key==="}"&&i!=="python"){let L=oe.lastIndexOf(`
`,N-1)+1,ee=oe.slice(L,N);/^ {4,}$/.test(ee)&&N===ne&&(D.preventDefault(),q(oe.slice(0,N-4)+"}"+oe.slice(ne),N-3,N-3))}});function B(D){g=!0;try{z(D)}finally{g=!1}}function z(D){let N=l.selectionStart,ne=l.selectionEnd;(!document.execCommand||!(D?document.execCommand("insertText",!1,D):document.execCommand("delete")))&&q(l.value.slice(0,N)+D+l.value.slice(ne),N+D.length,N+D.length)}function q(D,N,ne){l.value=D,b=D,l.setSelectionRange(N,ne),f={},T(),s?.(l.value)}return T(),document.fonts?.ready&&document.fonts.ready.then(T),{get value(){return l.value},checkOutside:x,set value(D){l.value=D,b=D,f={},T()},mark(D,N){f=D?{[D]:N}:{},T()},clearMarks(){f={},T()},focusLine(D){let N=l.value.split(`
`),ne=0;for(let oe=0;oe<D-1&&oe<N.length;oe++)ne+=N[oe].length+1;l.focus(),l.setSelectionRange(ne,ne+(N[D-1]||"").length)},textarea:l}}function hs(e){let t=[],n=String(e).replace(/`([^`]*)`/g,(s,a)=>`${t.push(a)-1}`);return O(n).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g,"$1<em>$2</em>").replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+|#[\w-]+)\)/g,(s,a,r)=>`<a href="${r}"${r.startsWith("#")?"":' target="_blank" rel="noopener"'}>${a}</a>`).replace(/\u0001(\d+)\u0002/g,(s,a)=>`<code>${O(t[a])}</code>`)}function ye(e){let t=[];return String(e??"").replace(/\r\n/g,`
`).split(/```\n?([\s\S]*?)```/g).forEach((a,r)=>{if(r%2){t.push(`<pre class="code ap"><code>${O(a.replace(/\n$/,""))}</code></pre>`);return}for(let o of a.split(/\n{2,}/).map(i=>i.trim()).filter(Boolean)){let i=o.split(`
`);if(/^###\s/.test(i[0])){t.push(`<h4>${hs(i[0].replace(/^###\s+/,""))}</h4>`),i.length>1&&t.push(ye(i.slice(1).join(`
`)));continue}if(/^##\s/.test(i[0])){t.push(`<h3>${hs(i[0].replace(/^##\s+/,""))}</h3>`),i.length>1&&t.push(ye(i.slice(1).join(`
`)));continue}if(i.length>=2&&i.every(h=>/^\|.*\|$/.test(h.trim()))&&/^\|[\s:|-]+\|$/.test(i[1].trim())){let h=l=>l.trim().slice(1,-1).split("|").map(u=>u.trim());t.push(`<div class="tablewrap"><table class="ctable"><thead><tr>${h(i[0]).map(l=>`<th>${hs(l)}</th>`).join("")}</tr></thead><tbody>${i.slice(2).map(l=>`<tr>${h(l).map(u=>`<td>${hs(u)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);continue}if(i.every(h=>/^\s*-\s/.test(h))){t.push(`<ul>${i.map(h=>`<li>${hs(h.replace(/^\s*-\s+/,""))}</li>`).join("")}</ul>`);continue}if(i.every(h=>/^\s*\d+\.\s/.test(h))){t.push(`<ol>${i.map(h=>`<li>${hs(h.replace(/^\s*\d+\.\s+/,""))}</li>`).join("")}</ol>`);continue}t.push(`<p>${i.map(hs).join("<br>")}</p>`)}}),t.join("")}var Tn=[{n:18,title:"Your Monster",date:"2027-01-07",day:"Thu 1/7",meeting:"Anatomy of a class",ced:"3.3",minutes:"15 + 5",file:"src/mine/Monster.java",intro:"The dungeon crawler comes with its own `Monster` class. Now you write yours. When it works, every monster in the game is made from your class as well.",write:"| | what it does |\n|---|---|\n| six `private` instance variables | a name, a health, the most health, an attack, a row and a column |\n| `new Monster(String monsterName, int startHealth, int attackPower, int startRow, int startCol)` | Health starts full: the health and the most health are both `startHealth`. The row comes before the column. |\n| `String getName()` | Returns the name. |\n| `int getHealth()` | Returns the health. |\n| `int getMaxHealth()` | Returns the health it started with. |\n| `int getAttack()` | Returns the attack. |\n| `int getRow()` | Returns the row. |\n| `int getCol()` | Returns the column. |",steps:["Finish the Setup page first. Open your crawler folder in VS Code and run `git status` in the terminal.\n\n*You should see* `On branch classes`.","Open `src/mine/Monster.java`. Delete the `NOT STARTED YET` line. Leave `package mine;` at the top: it keeps your classes apart from the game's.","Inside the braces, declare the six instance variables, each one `private`.","Write the constructor. Copy its header from the table exactly. Give every instance variable a value.","Write the six getters. Each one is a single `return` line.","Run `bash scripts/check.sh Quest18`. Fix the first `FAIL` before the others.","Do Yours, below. Then commit on `classes` and push."],rows:["every instance variable is private",'new Monster("Grub", 4, 2, 3, 5): the name and the attack',"health and the maximum both start at the health given","the row comes first, then the column","two monsters keep their own values"],start:["An instance variable is declared inside the class and outside every method, as in `private int health;`. A variable declared inside the constructor disappears when the constructor ends.","Five values come in and six variables need one. Two of the variables get the same parameter.","If `getRow()` gives back the column, compare the order of the parameters in your header with the one you store in `row`."],stuck:"Breakpoint on the first line of your constructor, F5 (Mac: Fn+F5), **Check one quest**, `Quest18`. Step with F10 (Mac: Fn+F10) and watch `this` fill in, in the Variables pane.",yours:{title:"Its Own Line",body:'Give your monster one more `private String` instance variable: a cry, a weakness, a smell, whatever it has. Give it a value in the constructor (it may use the name, as in `monsterName + " hisses."`) and write a public getter for it with a name of your own, such as `getCry()`.\n\n- The getter has no parameters and returns your String.\n- Every monster gets a value from 1 to 60 characters long, on one line.\n- **In the game:** the first time the leader hits a monster, the monster says your line.',rows:["Yours: a private String of your own, with a getter","Yours: its getter gives 1 to 60 characters for every monster"]},challenge:{title:"The Chest",file:"src/mine/Chest.java",body:"A chest holds some gold and is locked or not.\n\n| | what it does |\n|---|---|\n| `new Chest(int startGold, boolean startLocked)` | A chest with that much gold, locked or not. |\n| `int getGold()` | Returns the gold. |\n| `boolean isLocked()` | Returns whether it is locked. |",rows:["new Chest(40, true): the gold, and locked","two chests keep their own values","every instance variable is private"],hints:["`isLocked` returns a `boolean`, so the instance variable it returns is a `boolean` too.","If making a second chest changes the first chest's gold, look for the word `static`."]},log:["Why is every instance variable `private`, and what could code outside `Monster` do to a monster if `health` were public?","Two monsters are made from one class. Where does each one keep its health, and which row of the table tests that?","When does the line that gives your own String its value run, and what value does it get for a monster named Ogre?"],points:7,yoursPoints:2,unit:3,section:"3"},{n:19,title:"Two Ways to Make a Monster",date:"2027-01-07",day:"Thu 1/7",meeting:"Constructors",ced:"3.4",minutes:"15 + 5",file:"src/mine/Monster.java",intro:"The game makes the monsters for each level. It knows the level, not the health. A second constructor takes the level and works out the rest.",write:"| | what it does |\n|---|---|\n| `new Monster(String monsterName, int level)` | The monster stands at row 0, column 0. Its attack is `1 + level / 2`. Its health is your formula (Yours) and starts full. Its first statement calls the five-value constructor with `this(...)`. |",steps:["In `src/mine/Monster.java`, under your first constructor, write the header `public Monster(String monsterName, int level)`.","Make its first statement `this(...)` with five values: the name, a health, the attack, 0 and 0.","Choose your health formula (Yours, below) and put it in the health's place.","Run `bash scripts/check.sh Quest19`. Then run `bash scripts/check.sh Quest18` too, to see that your first constructor still works.","Commit on `classes` and push."],rows:['new Monster("Bat", 4): the name, row 0 and column 0',"the attack is 1 + level / 2, levels 1 to 10","health starts full at every level","the two-value constructor starts with this(...)"],start:["`this(...)` runs the other constructor. It must be the first statement, and it takes the same five values `new Monster(...)` would.","At level 3 the attack is 2, not 2.5: `level / 2` is integer division.","If health does not start full, look at what your five-value constructor does with its second value."],stuck:"Breakpoint on your `this(` line, F5 (Mac: Fn+F5), **Check one quest**, `Quest19`. F11 (Mac: Fn+F11) steps into the other constructor, and the Variables pane shows the values arriving.",yours:{title:"Your Formula",body:"Health grows with the level. The formula is yours: `4 + level`, `level * 2`, `3 + level + level / 3`, or anything else that keeps to the rules.\n\n- Health is from 2 to 20 at every level from 1 to 10.\n- Health is never lower at a higher level, and level 10 has more than level 1.\n- **In the game:** every Grub, Bat and Ogre is made with your two-value constructor, so your formula decides their health.",rows:["Yours: health stays from 2 to 20 at levels 1 to 10","Yours: health never drops as the level goes up, and level 10 has more than level 1"]},challenge:{title:"Level One",file:"src/mine/Monster.java",body:"A third constructor, for a monster with only a name.\n\n| | what it does |\n|---|---|\n| `new Monster(String monsterName)` | The same monster as `new Monster(monsterName, 1)`. Its first statement is `this(...)`. |",rows:['new Monster("Imp"): the name, the attack of level 1, row 0','the same health as new Monster("Imp", 1)',"it starts with this(...)"],hints:["This constructor hands the work to the two-value one, which hands it to the five-value one.",'If the health differs from `new Monster("Imp", 1)`, the level you pass on is not 1.']},log:['What decides which constructor runs for `new Monster("Bat", 4)`?',"If the rule for the most health changed, how many constructors would you edit, and why?","What health does your formula give at level 7, and what keeps level 10 at 20 or below?"],points:6,yoursPoints:2,unit:3,section:"3"},{n:20,title:"Hurt, Alive, Described",date:null,day:null,meeting:"Accessors, mutators, toString",ced:"3.5",minutes:"15 + 5",file:"src/mine/Monster.java",intro:"Getters read an object. Now write the methods that change one, and one that describes it. From here on, every hit in the game goes through your `takeDamage`.",write:"| | what it does |\n|---|---|\n| `void takeDamage(int amount)` | Lowers the health by `amount`. Health never goes below 0. |\n| `boolean isAlive()` | True while the health is above 0. |\n| `String describe()` | One line about this monster, in your format (Yours). |\n\nThe game calls `describe()`. A `toString()` of your own also works in Java, and the AP subset scan flags it, because the exam never asks for one.",steps:["In `src/mine/Monster.java`, write `takeDamage`.","Write `isAlive`.","Write `describe` in your own format (Yours, below).","Run `bash scripts/check.sh Quest20`, then `Quest18` and `Quest19`.","Play: `bash scripts/play.sh --text`, then type `monsters`. Every monster on the level is listed with your `describe()`.","Commit on `classes` and push."],rows:["takeDamage(3) on 10 health leaves 7, and the maximum stays 10","two hits, 4 then 9, on 10 health leave 0, never below","isAlive: true at 10 and at 1, false at 0","a hit on one monster leaves another alone"],start:["`takeDamage` changes the object and gives nothing back, so its return type is `void`.","Subtract first. Then fix a health that went below 0.","`isAlive` needs no `if`: a comparison is already true or false."],stuck:"Breakpoint inside `takeDamage`, F5 (Mac: Fn+F5), **Check one quest**, `Quest20`. Each stop is one hit: read `amount` and `health` before the line runs.",yours:{title:"Your Description",body:"`describe()` returns one line in your format, such as `Grub 3/4, attack 2` or `Grub (hurt: 3 of 4)`.\n\n- It has the monster's name and its health right now, so it changes after a hit.\n- It is one line of at most 50 characters, and two monsters with different names get different lines.\n- **In the game:** `monsters` lists every monster with your `describe()`. Every hit goes through your `takeDamage`, and a monster falls when your `isAlive` says so.",rows:["Yours: describe() has the name and the health, and changes after a hit","Yours: describe() is one line of at most 50 characters, different for different monsters"]},challenge:{title:"Back from the Brink",file:"src/mine/Monster.java",body:"| | what it does |\n|---|---|\n| `int heal(int amount)` | Raises the health by `amount`, never above the most health. Returns how much the health really went up. |",rows:["heal(3) at 4 of 10 gives 7 and returns 3","heal(9) at 7 of 10 stops at 10 and returns 3","heal on full health returns 0"],hints:["Keep the health from before you change it.","The gain is the health after minus the health before, worked out after the cap."]},log:["`takeDamage` is `void` and `isAlive` returns a `boolean`. What does each one do to the object, and what does each one hand back?","Why does `Monster` keep the most health in an instance variable instead of working it out when someone asks?",'What does your `describe()` return for `new Monster("Grub", 4, 2, 3, 5)` after `takeDamage(1)`?'],points:6,yoursPoints:2,unit:3,section:"3"},{n:21,title:"A Hero from a Description",date:null,day:null,meeting:"A class from a spec",ced:"3.3 to 3.5",minutes:"30",file:"src/mine/Hero.java",intro:"This is the shape of free response question 2 on the AP exam: a description in words, and the whole class to write from it. Write `Hero` from the description below, start to finish.",write:"A `Hero` is one member of the party. It has a name, a health, the most health it can have, and an attack.\n\nThe constructor `Hero(String heroName, int startHealth, int attackPower)` makes a hero at full health: the health and the most health both start at `startHealth`. `getName()`, `getHealth()`, `getMaxHealth()` and `getAttack()` return those values.\n\n`isAlive()` is true while the health is above 0. `takeDamage(int amount)` lowers the health by `amount`, never below 0. `heal(int amount)` raises the health by `amount`, never above the most health, and returns how much the health really went up. `setMaxHealth(int newMax)` changes the most health. If the health is then above it, the health is cut down to it.",steps:["Open `src/mine/Hero.java` and delete the `NOT STARTED YET` line.","Read the description once and list the instance variables it needs. Declare them, `private`.","Write the constructor, then the four getters.","Write `isAlive` and `takeDamage`.","Write `heal`, then `setMaxHealth`.","Run `bash scripts/check.sh Quest21`.","Do Yours. Commit on `classes` and push."],rows:['private fields, and new Hero("Rook", 10, 4) gives back what it was given',"takeDamage: 3 on 10 leaves 7, and 15 more leaves 0","heal: 3 at 4 of 10 returns 3, then 9 stops at 10 and returns 3","isAlive: true above 0, false at 0","setMaxHealth: 6 at 10 of 10 gives 6 of 6, then 12 gives 6 of 12"],start:['Every value the description says a hero has is an instance variable. Every "returns" is a method that is not `void`.',"`heal` returns the gain after the cap, so keep the health from before you change it.","`setMaxHealth` changes at most two things. Change the most health first, then check the health against it."],stuck:"Breakpoint on the first line of `heal`, F5 (Mac: Fn+F5), **Check one quest**, `Quest21`. Read `health` and `maxHealth` before each line runs.",yours:{title:"A Battle Cry",body:`One more public method with a name of your own: no parameters, returns a String. It is what the hero says when stepping to the front, such as \`battleCry()\`.

- The line has the hero's name in it.
- It is one line of at most 60 characters.
- **In the game:** your heroes are the party. When a hero steps to the front, it says your line, and so does the leader when a game starts.`,rows:["Yours: a public method of your own with no parameters that returns a String","Yours: its line has the hero's name and is at most 60 characters"]},challenge:{title:"Badly Hurt",file:"src/mine/Hero.java",body:`| | what it does |
|---|---|
| \`boolean isBadlyHurt()\` | True when the health is below one third of the most health. |

With a most health of 10, a health of 3 is badly hurt and 4 is not. With 9, a health of 2 is and 3 is not.`,rows:["max 10, health 3: badly hurt","max 10, health 4: not badly hurt","max 7, health 2: badly hurt","max 7, health 3: not badly hurt","max 9, health 2: badly hurt","max 9, health 3: not badly hurt"],hints:["`maxHealth / 3` is integer division: with 7 it is 2.","Compare without dividing. Multiply the other side instead."]},log:["Name one accessor and one mutator in `Hero`, and say how you can tell from the header.","`heal` returns an `int`. What would a caller like the game lose if `heal` were `void`?",'When does the game call your battle cry method, and what does it return for `new Hero("Mote", 7, 3)`?'],points:7,yoursPoints:2,unit:3,section:"3"},{n:22,title:"Hero Meets Monster",date:null,day:null,meeting:"Objects as parameters and returns",ced:"3.6",minutes:"15 + 5",file:"src/mine/Combat.java",intro:"A method can take objects as parameters, change them, and hand one of them back. Your `Combat` now works on your `Hero` and your `Monster`.",write:"| | what it does |\n|---|---|\n| `static int attack(Hero h, Monster m)` | The monster takes damage equal to the hero's attack. Returns how much health the monster really lost. The hero does not change. |\n| `static Monster strongerOf(Monster a, Monster b)` | Returns the one with more health right now. A tie returns `a`. It returns `a` or `b` itself, never a new `Monster`. |\n\nBoth are `static`, so they are called on the class: `Combat.attack(rook, grub)`.",steps:["Open `src/mine/Combat.java` and delete the `NOT STARTED YET` line.","Write `attack`: keep the monster's health before, call its `takeDamage`, and return how much it went down.","Write `strongerOf`.","Run `bash scripts/check.sh Quest22`.","Do Yours. Then play, `bash scripts/play.sh --text`, walk next to a monster and type `special` with the direction, such as `special d`.","Commit on `classes` and push."],rows:["attack(rook, ogre): the Ogre goes from 10 to 6, it returns 4, and rook is unchanged","attack on a monster with 3 health left: it ends at 0 and attack returns 3","attack on a monster at 0 returns 0","strongerOf returns the very monster with more health, in either order","strongerOf on a tie returns the first one"],start:["`attack` calls a method on `m`. Because `m` refers to the caller's monster, not a copy, the caller sees the damage.","What the monster really lost can be less than the attack: a monster at 3 health loses 3.","`strongerOf` returns one of its parameters. Nothing new is made."],stuck:"Breakpoint on the `takeDamage` line inside `attack`, F5 (Mac: Fn+F5), **Check one quest**, `Quest22`. In the Variables pane, `m` has the same id as the monster the check made.",yours:{title:"Special Move",body:"In `Combat`, a special move with this header exactly:\n\n```\npublic static int special(Hero h, Monster m)\n```\n\nThe rule is yours: double damage on a monster above half health, a finishing blow on a weak one, more from a stronger hero. The monster loses its health through its own `takeDamage`, and `special` returns what it really lost.\n\n- It never takes more than twice the hero's attack, and it returns exactly what the monster lost.\n- Two different situations give different damage: your rule depends on the hero, the monster, or both.\n- **In the game:** `special d` (or `w`, `a`, `s`) uses it on the monster next to the leader, once per level.",rows:["Yours: special(hero, monster) returns what the monster lost, never more than twice the attack","Yours: special does different damage in two different situations"]},challenge:{title:"The Weakest of Three",file:"src/mine/Combat.java",body:"| | what it does |\n|---|---|\n| `static Monster weakestOf(Monster a, Monster b, Monster c)` | Returns the one with the least health. A tie goes to the one earliest in the list. |",rows:["the weakest is returned, wherever it is","a tie goes to the earliest"],hints:["Keep a variable for the weakest so far, and start it at `a`.","A tie goes to the earliest, so replace the weakest only when another has strictly less."]},log:["After `Combat.attack(rook, grub)`, the caller's `grub` has less health, though `attack` returned an `int`. Why?","`strongerOf` returns `a` or `b`. What would go wrong in the game if it returned a new `Monster` with the same values?","In your special move, which situation does the most damage, and which values decide it?"],points:7,yoursPoints:2,unit:3,section:"3"},{n:23,title:"Static Combat",date:null,day:null,meeting:"Static variables and methods",ced:"3.7",minutes:"15 + 5",file:"src/mine/Combat.java and src/mine/Monster.java",intro:"Your `Combat` takes over the game's arithmetic, and `Monster` keeps one count shared by every monster.",write:"In `Combat`:\n\n| | what it does |\n|---|---|\n| `static int damage(int attackPower, int defense)` | The attack minus the defense, and always at least 1. |\n| `static int clamp(int value, int low, int high)` | `value`, kept from `low` to `high`, both ends included. |\n| `static int distance(int row1, int col1, int row2, int col2)` | How many squares apart two places are, across plus down. Never negative. |\n\nIn `Monster`:\n\n| | what it does |\n|---|---|\n| a `private static int` | how many monsters have been made, by either constructor |\n| `static int getMade()` | Returns that count. |",steps:["In `src/mine/Combat.java`, write `damage`, `clamp` and `distance`. They promise the same as the given `Combat` in `given/API.md`.","In `src/mine/Monster.java`, declare the static count and add 1 to it when a monster is made.","Write `getMade`.","Run `bash scripts/check.sh Quest23`, then `Quest18` to `Quest22`.","Do Yours. Play: the game now works out damage, clamp and distance with yours.","Commit on `classes` and push."],rows:["damage: 4 against 1 is 3, 1 against 4 is 1, 3 against 3 is 1","clamp keeps a value from low to high, both ends included","distance counts across and down, never negative","Monster.getMade() goes up by 1 for every new Monster, from either constructor","the count is a private static field"],start:["A static method has no object, so it can use only its parameters and static variables.","Every monster must add 1 exactly once. One of your constructors already runs the other.","`distance(4, 5, 1, 1)` must be 7, not -7."],stuck:"Breakpoint on the line that adds 1 to the count, F5 (Mac: Fn+F5), **Check one quest**, `Quest23`. Each stop is one new monster.",yours:{title:"Every Turn",body:'In `Combat`, a method with this header exactly:\n\n```\npublic static String eachTurn(int turn)\n```\n\nIt returns a line for the game to print at the end of that turn, or `""` for nothing. What it says, and on which turns, is yours. It may use `Monster.getMade()`.\n\n- It gives `""` on some turns from 1 to 12 and a line on others.\n- The same turn always gives the same line (no `Math.random`), at most 60 characters, on one line.\n- **In the game:** at the end of every turn, the game prints what your `eachTurn` returns.',rows:['Yours: Combat.eachTurn gives "" on some turns from 1 to 12 and a line on others',"Yours: the same turn gives the same line, at most 60 characters"]},challenge:{title:"Percent",file:"src/mine/Combat.java",body:"| | what it does |\n|---|---|\n| `static int percent(int part, int whole)` | `part` out of `whole` as a whole percent, rounded down: 3 of 4 is 75. When `whole` is 0, it is 0. |",rows:["percent(3, 4) is 75","percent(1, 3) is 33","percent(7, 7) is 100","percent(5, 0) is 0","percent(0, 9) is 0"],hints:["3 of 4 is 75: multiply before you divide.","Dividing by 0 crashes, so check `whole` first."]},log:["Why can a static method like `damage` not read a monster's health?","`Monster.getMade()` is called on the class and `grub.getHealth()` on an object. Why the difference?","On which turns does your `eachTurn` print something, and what decides it?"],points:7,yoursPoints:2,unit:3,section:"3"},{n:25,title:"This Monster, That Monster",date:null,day:null,meeting:"Scope and this",ced:"3.8, 3.9",minutes:"15 + 5",file:"src/mine/Monster.java",intro:"Two monsters in one method: the one it was called on, and the one passed in. `this` tells them apart, and it fixes a bug that compiles without a word.",write:"| | what it does |\n|---|---|\n| `new Monster(String name, int health, int attack, int row, int col)` | The same five-value constructor, with each parameter named after its instance variable. |\n| `boolean isStrongerThan(Monster other)` | True when this monster is stronger than `other`, by your rule (Yours). It changes neither monster. |",steps:["Rename the five-value constructor's parameters to `name`, `health`, `attack`, `row` and `col`, in the header and in the body.","Run `bash scripts/check.sh Quest18` before you change anything else, and read what fails.","Fix the constructor with `this.`, as in `this.health = health;`.","Write `isStrongerThan` with your rule (Yours, below).","Run `bash scripts/check.sh Quest25`, then `Quest18` to `Quest23`.","Commit on `classes` and push."],rows:["the five-value constructor's parameters are name, health, attack, row and col","and every value still lands in its field","isStrongerThan(Monster other) returns a boolean and changes neither monster","never both ways, and never stronger than its own twin"],start:["`health = health;` assigns the parameter to itself. The instance variable never changes.","Inside `isStrongerThan`, `this` is the monster the method was called on and `other` is the one passed in. You may read `other`'s private variables: it is the same class.","A monster is never stronger than its own twin. `>` and `>=` differ exactly there."],stuck:"Breakpoint in the constructor, F5 (Mac: Fn+F5), **Check one quest**, `Quest25`. The Variables pane shows the parameter `health` and, under `this`, the instance variable `health`.",yours:{title:"Your Rule for Stronger",body:"What makes one monster stronger than another is yours: health, attack, a mix of both, the position.\n\n- Your rule looks at the other monster too: for the same monster, a different `other` can change the answer.\n- A monster with more health and more attack than another is always stronger.\n- **In the game:** at the start of each level, your `isStrongerThan` picks the pack leader among the ordinary monsters, and it hits 1 harder.",rows:["Yours: your rule looks at the other monster too","Yours: more health and more attack is always stronger"]},challenge:{title:"Side by Side",file:"src/mine/Monster.java",body:"| | what it does |\n|---|---|\n| `boolean isNextTo(Monster other)` | True when `other` is exactly one square away, across or down. Diagonal does not count. |",rows:["(3,5) and (3,6): next to","(3,5) and (2,5): next to","(3,5) and (4,6): not next to","(3,5) and (3,5): not next to","(0,0) and (0,2): not next to"],hints:["Your `Combat.distance` already counts squares across and down.","A monster is not next to itself: the distance is 0."]},log:["In a constructor whose parameter is called `health`, what does `health = health;` do, and what does `this.health = health;` do?","When the game runs `ogre.isStrongerThan(grub)`, which monster is `this` and which is `other`?","State your rule for stronger in one sentence, and give two monsters where it does not just pick the one with more health."],points:6,yoursPoints:2,unit:3,section:"3"},{n:26,title:"A Class of Your Own",date:null,day:null,meeting:"Abstraction and program design",ced:"3.1, 3.2",minutes:"20 + 10",file:"my/design26.txt, src/mine/YourClass.java and src/mine/Hook26.java",intro:"Design a class the game does not have: a trap, a companion, a merchant, the weather, a lantern. Describe it first, the way an AP free response question would, then write it. `Hook26` puts it in the game. On Mon 1/25 a partner answers your description as a free response.",write:"| | |\n|---|---|\n| `my/design26.txt` | What your class is and keeps track of, then one line for each constructor and method: what it takes, what it returns, what it does. |\n| `src/mine/YourClass.java` | Your class, under a name of your own. At least two `private` instance variables, a constructor with a parameter, a method that returns a value, and a `void` method that changes an instance variable. |\n| `src/mine/Hook26.java` | Keeps one object of your class and uses it in `onTurn`, which the game calls at the end of every turn. |",steps:["Write `my/design26.txt` before any code.","Make `src/mine/YourClass.java` with your class's name, capitalized, and `package mine;` as its first line.","Write the instance variables, the constructor and the methods your description lists.","Open `src/mine/Hook26.java` and delete the `NOT STARTED YET` line. Above `onTurn`, keep one object of your class in a `private static` variable, made with `new`.",'In `onTurn`, call your `void` method and return a line built from your other method. Return `""` on turns with nothing to say.',"Run `bash scripts/check.sh Quest26`, then play: `bash scripts/play.sh --text`.","**Pull request: Unit 3 is done.** Commit and push on `classes`. On GitHub: **Pull requests**, **New pull request**, base `main`, compare `classes`, **Create**, **Merge**, **Confirm**. Then:\n\n```\ngit checkout main\ngit pull\ngit switch -c arrays\ngit push -u origin arrays\n```"],rows:["your class has at least two private instance variables, and no public ones","it has a constructor with a parameter, and Hook26 makes one with new","a method that returns a value, and a void method that changes a field","Hook26.onTurn gives at least two different lines over turns 1 to 20"],start:["`onTurn` is static and your object is not. A `private static` variable in `Hook26` keeps one object for the whole game.","If `onTurn` gives the same line every time, your object is not changing: call your `void` method in `onTurn`.","`my/design26.txt` names every method exactly as the code spells it."],stuck:"Breakpoint inside `onTurn`, F5 (Mac: Fn+F5), **Play the game**, then take a step. The Variables pane shows your object under the static variable.",yours:{title:"The Whole Design",body:'The whole class is yours. Two rows check the parts the game and your partner depend on.\n\n- `my/design26.txt` names your class, and every constructor and public method in it.\n- `onTurn` returns `""` on some turns, and no line longer than 60 characters.\n- **In the game:** at the end of every turn, the game prints what your `onTurn` returns.',rows:["Yours: my/design26.txt names your class, and every constructor and public method",'Yours: onTurn gives "" on some turn, and no line over 60 characters']},challenge:{title:"Two Ways to Make One",file:"src/mine/YourClass.java",body:"A second constructor for your class, with fewer values. It picks the rest itself, and its first statement is `this(...)`.",rows:["two constructors, one starting with this(...)"],hints:["The second constructor takes fewer values and chooses the others.","`this(...)` must be its first statement."]},log:["Which of your class's values can change, and which method changes them?","Your instance variables are private, though only `Hook26` uses your class. What does that protect?","What does `onTurn` return on turn 10 with a party health of 20, and what in your object decides it?"],points:6,yoursPoints:2,unit:3,section:"3"},{n:27,title:"Your Bestiary",date:null,day:null,meeting:"Array creation and access",ced:"4.3",minutes:"15 + 5",file:"src/mine/Bestiary.java",intro:"A bestiary is a book of monsters. Yours keeps its names, health and attack in three arrays of one fixed size, where index 2 in each array is the same monster.",write:"| | what it does |\n|---|---|\n| three `private` arrays | a `String[]` of names, an `int[]` of health, an `int[]` of attack |\n| `new Bestiary(int size)` | Makes the three arrays, each `size` long. Nothing is in them yet. |\n| `int size()` | Returns how many slots there are. |\n| `void set(int index, String name, int hp, int atk)` | Puts one monster into slot `index` of all three arrays. |\n| `String getName(int index)`, `int getHealth(int index)`, `int getAttack(int index)` | Return what is in slot `index`. |",steps:["**Start the branch for Unit 4A, once,** if Quest 26's pull request did not already: `git checkout main`, `git pull`, `git switch -c arrays`, `git push -u origin arrays`.","Open `src/mine/Bestiary.java` and delete the `NOT STARTED YET` line.","Declare the three arrays, `private`. Do not give them a size here.","In the constructor, make each one with `new` and the size.","Write `size`, `set` and the three getters. `size` uses `.length`, with no parentheses.","Run `bash scripts/check.sh Quest27`.","Do Yours. Commit on `arrays` and push."],rows:["three private arrays: a String[] and two int[]","new Bestiary(5).size() is 5",'set(2, "Wisp", 6, 3), then the getters at index 2',"a slot nobody set holds null and 0","two bestiaries keep their own arrays"],start:["`names = new String[size];` makes an array of `size` slots, each holding `null`. An `int[]` starts with every slot at 0.","An array's length is fixed when it is made. `size()` returns that length: `names.length`.","`set` writes into all three arrays at the same index, so the three stay lined up."],stuck:"Breakpoint on the first line of `set`, F5 (Mac: Fn+F5), **Check one quest**, `Quest27`. Open the arrays in the Variables pane and watch slot 2 fill in.",yours:{title:"Your Monsters",body:`A static method with this header exactly:

\`\`\`
public static Bestiary yours()
\`\`\`

It makes a bestiary of 4 to 6 slots, fills every one with a monster of your own, and returns it.

- Every slot has a one-word name, and no name is used twice.
- Every monster has health from 2 to 12 and attack from 1 to 4.
- **In the game:** every Bat in the dungeon is one of your monsters, in the order of your bestiary.`,rows:["Yours: Bestiary.yours() has 4 to 6 monsters, every slot filled, no name twice","Yours: every one has health 2 to 12 and attack 1 to 4"]},challenge:{title:"Every Slot Filled",file:"src/mine/Bestiary.java",body:"| | what it does |\n|---|---|\n| `boolean isFull()` | True when every slot has a name. |",rows:["a new Bestiary(3) is not full","two of three set: not full. All three: full"],hints:["A slot nobody set has a name of `null`.","Return `false` the moment you find one. Return `true` only after the loop."]},log:["Why is `size()` written with `.length` and no parentheses, when a String's length has them?","What does `getName(4)` return on a `new Bestiary(5)` that nobody has set, and why?","Which of your monsters is the strongest, and what makes it so?"],points:7,yoursPoints:2,unit:4,section:"4A"},{n:28,title:"The Report Again",date:null,day:null,meeting:"Traversal: indexed for and enhanced for",ced:"4.4",minutes:"15 + 5",file:"src/mine/Report.java",intro:"The leader's swings on one level arrive in an array, so a method can go through them as often as it likes.",write:"| | what it does |\n|---|---|\n| `static int hits(int[] swings)` | How many swings did more than 0. |\n| `static int total(int[] swings)` | All the damage added up. |\n| `static int biggest(int[] swings)` | The largest swing. No `Math.max`. |\n| `static double average(int[] swings)` | The total over the number of swings, misses included, as a `double`. |\n\nUse an indexed `for` in at least one of them and an enhanced `for` in at least one.",steps:["Open `src/mine/Report.java` and delete the `NOT STARTED YET` line.","Write `hits` with an enhanced `for`: `for (int s : swings)`.","Write `total` with an indexed `for`: `for (int i = 0; i < swings.length; i++)`.","Write `biggest`, then `average`.","Run `bash scripts/check.sh Quest28`.","Do Yours. Commit on `arrays` and push."],rows:["hits counts the swings above 0","total adds them all","biggest, wherever it is, without Math.max","average is a double: total over the number of swings","one indexed for and one enhanced for among the four"],start:["An enhanced `for` gives you each value and no index. An indexed `for` gives you the index, and `swings[i]` is the value.","Keep the biggest so far in a variable, and compare each swing with it.","`average` can call `total`. Check what type both sides of the division are."],stuck:"Breakpoint inside the loop of `biggest`, F5 (Mac: Fn+F5), **Check one quest**, `Quest28`. Each stop is one swing: compare it with the biggest so far.",yours:{title:"Your Verdict, as a Method",body:"Judge the level in your own words, in a method with this header exactly:\n\n```\npublic static String verdict(double average)\n```\n\nAn `if` and `else if` chain on the average picks it, with cutoffs you choose.\n\n- Averages from 0 to 9.5 give at least three verdicts, and each verdict covers one range of averages.\n- Every verdict is one line of at most 60 characters.\n- **In the game:** when the party leaves a level, the game reports the leader's swings with your four methods, then gives your verdict.",rows:["Yours: verdict(average) gives at least three verdicts, each one range of averages","Yours: every verdict is one line of at most 60 characters"]},challenge:{title:"The Weakest Hit Again",file:"src/mine/Report.java",body:"| | what it does |\n|---|---|\n| `static int smallestHit(int[] swings)` | The smallest swing above 0, or -1 when every swing missed. |",rows:["smallestHit({3, 0, 4, 6, 0}) is 3","smallestHit({0, 0}) is -1","smallestHit({0, 7, 2}) is 2"],hints:["Starting the smallest at 0 cannot work: nothing above 0 is smaller.",'-1 already means "none yet". Replace it with the first hit you find.']},log:["In `total`, what would change if the loop ran while `i <= swings.length`?","Which of your methods could not be written with an enhanced `for`, if any, and why?","What is the smallest average that gets the verdict your `if` chain tests first?"],points:7,yoursPoints:2,unit:4,section:"4A"},{n:29,title:"Who Leads the Pack",date:null,day:null,meeting:"Standard array algorithms",ced:"4.5",minutes:"15 + 5",file:"src/mine/Bestiary.java",intro:"Four of the standard array algorithms, on your bestiary: the biggest, the smallest, a count, and a search.",write:"| | what it does |\n|---|---|\n| `int strongestIndex()` | The index of the monster with the most health. A tie goes to the first. |\n| `int weakestIndex()` | The index of the monster with the least health. A tie goes to the first. |\n| `int countAbove(int hp)` | How many monsters have health above `hp`. |\n| `boolean contains(String name)` | True when a monster has that name. |",steps:["In `src/mine/Bestiary.java`, write `strongestIndex`. Keep the index of the best so far, not its health.","Write `weakestIndex`, then `countAbove`.","Write `contains` with `.equals`.","Run `bash scripts/check.sh Quest29`, then `Quest27`.","Do Yours. Commit on `arrays` and push."],rows:["strongestIndex: the most health, a tie to the first","weakestIndex: the least health, a tie to the first","countAbove(hp) counts health strictly above hp","contains(name), with equals"],start:["Start the best index at 0 and the loop at 1.","A tie goes to the first, so replace the best only when another is strictly more.","A slot nobody set has a `null` name. Calling `.equals` on `null` crashes."],stuck:"Breakpoint inside the loop of `strongestIndex`, F5 (Mac: Fn+F5), **Check one quest**, `Quest29`. Watch the best index change.",yours:{title:"The Boss's Guard",body:`Which monster guards the boss is yours to decide:

\`\`\`
public int bossIndex()
\`\`\`

Health, attack, a mix, the last slot: any rule that looks at the values.

- It is always an index of one of the monsters.
- The pick depends on the monsters' values: two bestiaries with the same places and different values can give different picks.
- **In the game:** on a level with a boss, the first monster from your bestiary is your \`bossIndex\` one, guarding the boss.`,rows:["Yours: bossIndex() is always one of the monsters","Yours: the pick depends on the monsters' values, not only their places"]},challenge:{title:"The Whole Pack",file:"src/mine/Bestiary.java",body:"| | what it does |\n|---|---|\n| `int totalHealth()` | Every monster's health, added up. |",rows:["totalHealth() adds every monster's health"],hints:["An accumulator: a total that starts at 0 before the loop.","An enhanced `for` over the health array is enough."]},log:["Why does `strongestIndex` keep an index and not the biggest health?","What does `countAbove(9)` return for a bestiary whose biggest health is 9, and why?","State your `bossIndex` rule in one sentence."],points:6,yoursPoints:2,unit:4,section:"4A"},{n:30,title:"Turn Order",date:null,day:null,meeting:"Shift, reverse, swap",ced:"4.5",minutes:"15 + 5",file:"src/mine/TurnOrder.java",intro:"The party's marching order, in an array of names. Move it around without losing anyone.",write:"| | what it does |\n|---|---|\n| a `private String[]` | the names, in order |\n| `new TurnOrder(String[] names)` | Keeps its own copy of the names, so the caller changing its array changes nothing here. |\n| `int size()`, `String get(int index)` | How many, and the name at an index. |\n| `void rotate()` | The first moves to the end. Everyone else moves up one. |\n| `void reverse()` | The order, back to front. |\n| `void swap(int i, int j)` | The names at `i` and `j` change places. |",steps:["Open `src/mine/TurnOrder.java` and delete the `NOT STARTED YET` line.","In the constructor, make a new array and copy each name into it.","Write `size`, `get` and `swap`.","Write `rotate`: keep the first, shift the rest up, put the first at the end.","Write `reverse`. `swap` can do the work.","Run `bash scripts/check.sh Quest30`. Do Yours. Commit on `arrays` and push."],rows:['new TurnOrder({"Rook", "Mote", "Ash"}) keeps its own copy',"rotate(): the first goes to the end, the rest move up","rotate() on one name changes nothing","reverse(), odd and even length","swap(i, j)"],start:["`order = names;` keeps the caller's array, not a copy. Two names for one array.","A swap needs a third variable to hold one value while the other moves.","`reverse` swaps the first with the last and works inward. How many swaps, for 4 names and for 3?"],stuck:"Breakpoint on the first line of `rotate`, F5 (Mac: Fn+F5), **Check one quest**, `Quest30`. Open the array in the Variables pane and step through the shift.",yours:{title:"Who Goes First",body:"A static method with this header exactly:\n\n```\npublic static int firstMover(int[] speeds)\n```\n\nIt returns the index of the fastest. When two or more tie for fastest, your rule picks: the first, the last, the one furthest back.\n\n- It always returns an index with the highest speed.\n- A comment right above it says how a tie is broken.\n- **In the game:** when a game starts, your `firstMover` on the heroes' attacks picks the leader, and Tab rotates your `TurnOrder` to the next one standing.",rows:["Yours: firstMover(speeds) is always an index with the highest speed","Yours: a comment right above firstMover says how a tie is broken"]},challenge:{title:"The Other Way Round",file:"src/mine/TurnOrder.java",body:"| | what it does |\n|---|---|\n| `void rotateBack()` | The last moves to the front. Everyone else moves back one. |",rows:["rotateBack(): the last comes to the front","rotate() then rotateBack() is where it started"],hints:["Keep the last, then shift from the back toward the front.","Shifting from the front would copy one name over all the others."]},log:["What goes wrong if the constructor says `order = names;`? Give a line of the caller's code that shows it.","In `rotate`, why must the first name be kept in a variable before the loop?","With speeds `{4, 9, 9, 2}`, which index does your `firstMover` return, and why?"],points:7,yoursPoints:2,unit:4,section:"4A"},{n:31,title:"Your Inventory",date:null,day:null,meeting:"Wrapper classes, ArrayList",ced:"4.7, 4.8",minutes:"15 + 15",file:"src/mine/Inventory.java",intro:"What the party carries, as an `ArrayList<String>` that grows and shrinks. When yours works, the game keeps the party's things in it.",write:"| | what it does |\n|---|---|\n| a `private ArrayList<String>` | one String for each item |\n| `new Inventory()` | An empty inventory. |\n| `void add(String item)` | One more of that item. |\n| `void addMany(String item, int count)` | `count` more of it. |\n| `int count(String item)` | How many of that item. |\n| `boolean remove(String item)` | Takes out ONE copy and returns true, or returns false when there is none. |\n| `int size()` | How many items in all. |",steps:["Open `src/mine/Inventory.java` and delete the `NOT STARTED YET` line. Under `package mine;`, add `import java.util.ArrayList;`.","**Tue 2/9:** declare the list, make it in the constructor, and write `add`, `addMany` and `size`.","**Wed 2/10:** write `count` and `remove`. `remove` stops after the first copy.","Run `bash scripts/check.sh Quest31`.","Do Yours. Play: the game's inventory is yours now. Commit on `arrays` and push."],rows:["one private ArrayList<String>","add, then count and size","addMany(item, count)","remove(item) takes one copy and returns true","remove(item) with none returns false and changes nothing"],start:["`items = new ArrayList<String>();` in the constructor. The list starts empty and grows with `add`.","Items are Strings, so compare them with `.equals`.","`remove` needs the index of the copy it takes out, so use an indexed loop, and return as soon as it is gone."],stuck:"Breakpoint inside the loop of `remove`, F5 (Mac: Fn+F5), **Check one quest**, `Quest31`. Watch `size()` drop by one.",yours:{title:"An Item of Your Own",body:"Two static methods with these headers exactly:\n\n```\npublic static String yourItem()\npublic static int yourItemHeals()\n```\n\n`yourItem` is the name of something the party can eat or drink, and `yourItemHeals` is how much health it gives back.\n\n- The name is one lowercase word of 3 to 12 letters that the game does not already use (not potion, gold, shield, arrow, stone or key).\n- It heals from 1 to 4.\n- **In the game:** the first loot on every level also gives your item. Type `use` and the leader has it.",rows:["Yours: yourItem() is one new lowercase word","Yours: yourItemHeals() is from 1 to 4"]},challenge:{title:"How Many Kinds",file:"src/mine/Inventory.java",body:"| | what it does |\n|---|---|\n| `int kinds()` | How many different items, each counted once. Three arrows and a potion is 2. |",rows:["kinds() counts different items once each"],hints:["Count an item only at its first copy in the list.","For each item, look at the items before it. If none matches, it is the first."]},log:["Why does `Inventory` use an `ArrayList` and not an array?","In `remove`, what goes wrong if the loop keeps going after it removes a copy?","What is your item, how much does it heal, and why that much?"],points:7,yoursPoints:2,unit:4,section:"4A"},{n:32,title:"Your Party",date:null,day:null,meeting:"ArrayList traversal",ced:"4.9",minutes:"20 + 5",file:"src/mine/Party.java",intro:"Your heroes, in an `ArrayList<Hero>` of the `Hero` you wrote in Quest 21. When yours works, the game asks your party who is standing and who is strongest.",write:"| | what it does |\n|---|---|\n| a `private ArrayList<Hero>` | the heroes, in order |\n| `new Party()` | An empty party. |\n| `void add(Hero hero)`, `int size()`, `Hero get(int index)` | Add one, count them, get one. |\n| `int totalHealth()` | Everyone's health right now, added up. |\n| `int strongestIndex()` | The index of the biggest attack. A tie goes to the first. |\n| `boolean anyAlive()` | True when at least one hero is still standing. |\n| `int find(String name)` | The index of the hero with that name, or -1. |",steps:["Open `src/mine/Party.java`, delete the `NOT STARTED YET` line, and import `ArrayList`.","Declare the list, make it, and write `add`, `size` and `get`.","Write `totalHealth` and `anyAlive` with enhanced `for` loops.","Write `strongestIndex` and `find` with indexed loops.","Run `bash scripts/check.sh Quest32`. Do Yours. Commit on `arrays` and push."],rows:["add, size and get(index) return the same heroes, in order","totalHealth adds health now, not the maximum","strongestIndex: the biggest attack, a tie to the first","anyAlive: false only when every hero is at 0","find(name): its index, or -1"],start:["`heroes.get(i)` is a `Hero`, so `heroes.get(i).getAttack()` is that hero's attack.","`anyAlive` can return true the moment it finds someone standing.","`find` compares names with `.equals`, never `==`."],stuck:"Breakpoint inside the loop of `strongestIndex`, F5 (Mac: Fn+F5), **Check one quest**, `Quest32`. Expand `heroes` in the Variables pane: each element is one of your Hero objects.",yours:{title:"Who Steps Up",body:"When the leader falls, who steps up is yours:\n\n```\npublic int nextLeader(int fallen)\n```\n\nThe healthiest, the strongest, the next in line: any rule.\n\n- It returns a living hero other than `fallen`, or -1 when nobody else is standing.\n- Your rule picks differently in two different parties.\n- **In the game:** when the leader falls, your `nextLeader` picks who steps to the front.",rows:["Yours: nextLeader(fallen) is a living hero, never the fallen one, or -1","Yours: your rule picks differently in two different parties"]},challenge:{title:"Roll Call",file:"src/mine/Party.java",body:'| | what it does |\n|---|---|\n| `String names()` | Every name, in order, separated by a comma and a space: `Rook, Mote, Ivy`. An empty party gives `""`. |',rows:["names() lists every name, separated by a comma and a space",'an empty party gives ""'],hints:["Put the comma before every name but the first.","An indexed loop knows which name is first."]},log:["`totalHealth` adds `getHealth()`, not `getMaxHealth()`. When do the two give different totals?","Your `Party` calls methods of your `Hero`. Which ones, and what would break if one of them were wrong?","State your rule for who steps up, and say who it picks when the two left have the same health."],points:7,yoursPoints:2,unit:4,section:"4A"},{n:33,title:"Wearing Off",date:null,day:null,meeting:"ArrayList algorithms; the remove-while-traversing trap",ced:"4.10",minutes:"15 + 5",file:"src/mine/Powerups.java",intro:"Each turn, every powerup loses a turn, and the ones at 0 come out of the list. Removing from a list while walking it is the trap of the day.",write:"| | what it does |\n|---|---|\n| two `private` lists | an `ArrayList<String>` of names and an `ArrayList<Integer>` of turns left, lined up by index |\n| `new Powerups()` | None on. |\n| `void add(String name, int howLong)` | Switches one on. One you already have gets its turns set to `howLong`, with no second copy. |\n| `int size()`, `String getName(int index)`, `int getTurns(int index)` | How many are on, and each one's name and turns. |\n| `int bonus(String name, int amount)` | `amount` when that one is on, 0 when it is not. |\n| `String tick()` | One turn passes: each loses a turn, and every one at 0 is removed. Returns the names that wore off, separated by spaces. |",steps:["Open `src/mine/Powerups.java`, delete the `NOT STARTED YET` line, and import `ArrayList`.","Declare and make both lists. Write `size`, `getName` and `getTurns`.","Write `add`, then `bonus`.","Write `tick`. When you remove index `i` from both lists, the next one moves into `i`.","Run `bash scripts/check.sh Quest33`. Do Yours. Commit on `arrays` and push."],rows:["add, then size, getName and getTurns","adding one you have tops up its turns, no second copy","bonus(name, amount): the amount when it is on, 0 when not","tick() takes a turn off each and returns what wore off","two side by side wearing off are both removed"],start:["`turns.get(i)` is an `Integer`. Java turns it into an `int` when you do arithmetic with it.","Remove from both lists at the same index, or they stop lining up.","After a remove at `i`, do not add 1 to `i`: the next one is at `i` now. A loop that runs backward avoids the problem."],stuck:"Breakpoint on the line in `tick` that removes, F5 (Mac: Fn+F5), **Check one quest**, `Quest33`. Watch `i` and `names.size()` after each remove.",yours:{title:"A Powerup of Your Own",body:`Two static methods with these headers exactly:

\`\`\`
public static String yourPowerup()
public static int yourTurns()
\`\`\`

- The name is one lowercase word of 3 to 12 letters that the game does not already use (not might, guard or regen).
- It lasts from 3 to 15 turns.
- **In the game:** the first powerup on every level also switches yours on, and while it lasts every hit is 1 stronger.`,rows:["Yours: yourPowerup() is one new lowercase word","Yours: yourTurns() is from 3 to 15"]},challenge:{title:"Longest Left",file:"src/mine/Powerups.java",body:'| | what it does |\n|---|---|\n| `String longest()` | The name of the one with the most turns left. A tie goes to the first. `""` when none are on. |',rows:['longest() names the one with the most turns left, "" when none'],hints:["The standard maximum, on the turns list, keeping the name.",'Start with `""` and 0, so an empty list returns `""`.']},log:["What goes wrong in `tick` if every pass of the loop adds 1 to `i`, even after a remove?","Why are the turns an `ArrayList<Integer>` and not an `ArrayList<int>`?","How long does your powerup last, and why that long?"],points:7,yoursPoints:2,unit:4,section:"4A"},{n:34,title:"Find It",date:null,day:null,meeting:"Linear and binary search",ced:"4.14",minutes:"20",file:"src/mine/Bestiary.java",intro:"Two ways to find a name. Linear search checks every slot. Binary search halves a sorted array each time it looks.",write:"| | what it does |\n|---|---|\n| `int linearSearch(String name)` | The index of the first monster with that name, or -1. |\n| `static int binarySearch(String[] sorted, String target)` | The index of `target` in an array sorted A to Z, or -1. Compares with `compareTo`. |\n| a `private static int` and `static int getProbes()`, `static void resetProbes()` | `binarySearch` adds 1 each time it looks at a middle. `getProbes` returns the count, and `resetProbes` sets it back to 0. |",steps:["In `src/mine/Bestiary.java`, write `linearSearch`. Skip slots with a `null` name.","Declare the static probe count, and write `getProbes` and `resetProbes`.","Write `binarySearch` with `low`, `high` and `mid`. Add 1 to the count each time it looks at `sorted[mid]`.","Run `bash scripts/check.sh Quest34`.","Trace one search by hand first: 16 names, looking for the last one. Write down each `mid`. Then check it in the debugger.","Commit on `arrays` and push."],rows:["linearSearch(name): the index, or -1","binarySearch finds every name in a sorted array of 16","binarySearch returns -1 for names that are not there","it never needs more than 5 probes for 16 names","one array of one name, and an empty array"],start:["`a.compareTo(b)` is negative when `a` comes first, 0 when they are equal, and positive when `a` comes after.","When the middle comes before the target, the target can only be to the right: `low = mid + 1`.","The loop runs while `low <= high`. With `<`, a one-name array is never looked at."],stuck:"Breakpoint on the `mid` line of `binarySearch`, F5 (Mac: Fn+F5), **Check one quest**, `Quest34`. Each stop is one probe: read `low`, `mid` and `high`.",yours:null,challenge:{title:"Where It Would Go",file:"src/mine/Bestiary.java",body:"| | what it does |\n|---|---|\n| `static int insertAt(String[] sorted, String target)` | Where `target` would go to keep the array sorted: the index of the first name that does not come before it. A name already there gives its own index. |",rows:['insertAt(sorted, "Aardvark") is 0','insertAt(sorted, "Bear") is 2','insertAt(sorted, "Goblin") is 8','insertAt(sorted, "Zombie") is 16','insertAt(sorted, "Grub") is 8'],hints:["The same halving as `binarySearch`, without stopping when it finds a match.","When the loop ends, `low` is the answer."]},log:["Why must the array be sorted before a binary search, and what can go wrong if it is not?","How many probes does your `binarySearch` take to find the last of 16 names, and which middles does it look at?","For 1,000 names, about how many probes does a binary search need, and how many might a linear search need?"],points:5,yoursPoints:0,unit:4,section:"4A"},{n:35,title:"High Scores",date:null,day:null,meeting:"Selection sort and insertion sort",ced:"4.15",minutes:"20 + 5",file:"src/mine/Scores.java",intro:"A high-score table, highest first, sorted two ways. Trace each one in the debugger before you trust it.",write:"| | what it does |\n|---|---|\n| `static void selectionSort(int[] scores)` | Sorts the array in place, highest first: for each place, find the best of the rest and swap it there. |\n| `static void insertionSort(int[] scores)` | The same order, by taking each score in turn and shifting the lower ones along until it fits. |\n\nNo `Arrays.sort`, and no second array.",steps:["Open `src/mine/Scores.java` and delete the `NOT STARTED YET` line.","Write `selectionSort`: an outer loop for each place, an inner loop for the best of the rest, then a swap.","Trace `{40, 120, 75}` in the debugger, and write the array after each pass of the outer loop.","Write `insertionSort`: take `scores[i]`, and while the one before it is lower, shift that one along.","Run `bash scripts/check.sh Quest35`. Do Yours.","**Pull request: Unit 4A is done.** Commit and push on `arrays`. On GitHub: **Pull requests**, **New pull request**, base `main`, compare `arrays`, **Create**, **Merge**, **Confirm**. Then:\n\n```\ngit checkout main\ngit pull\ngit switch -c grids\ngit push -u origin grids\n```"],rows:["selectionSort puts the highest first","selectionSort finds the best of the rest, then swaps it into place","insertionSort puts the highest first","insertionSort shifts with an inner while loop","neither sort uses Arrays.sort or a second array"],start:["The inner loop of selection sort keeps the index of the best, like `strongestIndex`.","Insertion sort keeps the moving score in a variable, because shifting writes over its old place.","Highest first means the comparisons point the other way from the usual A to Z: `>` where a lowest-first sort has `<`."],stuck:"Breakpoint on the swap in `selectionSort`, F5 (Mac: Fn+F5), **Check one quest**, `Quest35`. Each stop is one pass: expand `scores` and compare it with your trace.",yours:{title:"What Your Score Counts",body:"How a game is scored is yours:\n\n```\npublic static int score(int gold, int steps, int monsters, int health)\n```\n\n`gold` collected, `steps` taken, `monsters` beaten, and the party's `health` left at the end.\n\n- It is never negative, and one more gold never lowers it.\n- It depends on at least two of the four.\n- **In the game:** when a game ends, the game shows your score and the high-score table from `my/scores.txt`, sorted by your `selectionSort`.",rows:["Yours: score(gold, steps, monsters, health) is never negative, and more gold never lowers it","Yours: the score depends on at least two of the four"]},challenge:{title:"Your Rank",file:"src/mine/Scores.java",body:"| | what it does |\n|---|---|\n| `static int rankOf(int[] sorted, int score)` | 1 plus how many scores in the sorted table are higher. A tie shares the rank. |",rows:["rankOf({120, 99, 75, 75, 40}, 130) is 1","rankOf({120, 99, 75, 75, 40}, 99) is 2","rankOf({120, 99, 75, 75, 40}, 80) is 3","rankOf({120, 99, 75, 75, 40}, 75) is 3","rankOf({120, 99, 75, 75, 40}, 10) is 6"],hints:["Count the scores that are strictly higher.","No score higher means rank 1."]},log:["After two passes of your `selectionSort` on `{40, 120, 75, 10, 99}`, what is the array?","Why does insertion sort keep the moving score in a variable before it shifts?","What does your score reward, and what does it make a player do differently?"],points:7,yoursPoints:2,unit:4,section:"4A"},{n:36,title:"The Level in 2D",date:null,day:null,meeting:"2D array creation and access",ced:"4.11",minutes:"15 + 5",file:"src/mine/Level.java",intro:"A level is rows of tiles. Your `Level` keeps them in a `String[][]`, row first. When it works, every level in the game is held in yours.",write:'| | what it does |\n|---|---|\n| a `private String[][]` | the tiles: `tiles[row][col]`, each a one-character String |\n| `new Level(String[] rows)` | One row of text per row, every row the same length. Each character becomes one tile. |\n| `int getRows()`, `int getCols()` | How many rows, and how many columns. |\n| `String tileAt(int row, int col)` | The tile there. Off the edge of the level is `"#"`, a wall. |\n| `void setTile(int row, int col, String tile)` | Changes one tile. Off the edge does nothing. |',steps:["**Start the branch for Unit 4B, once,** if Quest 35's pull request did not already: `git checkout main`, `git pull`, `git switch -c grids`, `git push -u origin grids`.","Open `src/mine/Level.java` and delete the `NOT STARTED YET` line.","In the constructor, make the 2D array: as many rows as `rows.length`, as many columns as the first row's length.","Fill it with a loop inside a loop: `rows[r].substring(c, c + 1)` is the tile at row `r`, column `c`.","Write `getRows`, `getCols`, `tileAt` and `setTile`.","Run `bash scripts/check.sh Quest36`. Commit on `grids` and push."],rows:["one private String[][]","getRows() and getCols()","tileAt(row, col), row first, for every square","off the edge is a wall","setTile changes one square, and off the edge does nothing"],start:["`tiles.length` is the number of rows. `tiles[0].length` is the number of columns.","Check the row and the column before you touch the array. `tiles[-1][0]` crashes.","Row first, always: `tiles[row][col]`."],stuck:"Breakpoint inside the inner loop of the constructor, F5 (Mac: Fn+F5), **Check one quest**, `Quest36`. Expand `tiles` in the Variables pane and watch one row fill.",yours:{title:"Your Level Is a Test Case",body:"Two rows run your `Level` on your own level, `my/level.txt`. The notes at the top of that file say how to change it.\n\n- Every square of `new Level(...)` made from your level's rows is in place.\n- `setTile` on your level's `@` changes that square and no other.\n- **In the game:** every level, yours included, is held in your `Level`, so every step and every pickup goes through your `tileAt` and `setTile`.",rows:["Yours: your own my/level.txt, every square in place","Yours: setTile on your level's @ changes that square and no other"]},challenge:{title:"One Row as Text",file:"src/mine/Level.java",body:"| | what it does |\n|---|---|\n| `String rowText(int row)` | That row's tiles, joined into one String. |",rows:["rowText(row) gives that row back as one String"],hints:["One loop over the columns of that row.",'Start with `""` and add each tile.']},log:["In `tiles[r][c]`, which number picks the row? How do you know?","What does `tileAt(-1, 0)` return, and why does the game need it to?","How many rows and columns is your own level?"],points:7,yoursPoints:2,unit:4,section:"4B"},{n:37,title:"Count and Find",date:null,day:null,meeting:"Row-major and column-major traversal",ced:"4.12",minutes:"15 + 5",file:"src/mine/Level.java",intro:"Row by row is row-major. Column by column is column-major. The game counts and finds tiles the first way, and your minimap draws the level your way.",write:"| | what it does |\n|---|---|\n| `int countTiles(String tile)` | How many squares hold that tile. |\n| `int findRow(String tile)`, `int findCol(String tile)` | The row and the column of the first copy, row by row. -1 when there is none. |\n| `String column(int col)` | That column's tiles, top to bottom, as one String. |",steps:["In `src/mine/Level.java`, write `countTiles` with a loop inside a loop.","Write `findRow` and `findCol`. Both search row by row and stop at the first copy.","Write `column`: one loop, down the rows.","Run `bash scripts/check.sh Quest37`. Do Yours.","Play, then type `minimap`.","Commit on `grids` and push."],rows:["countTiles(tile) counts every copy","findRow and findCol: the first copy, row by row","findRow and findCol give -1 for a tile that is not there","column(col) reads one column, top to bottom"],start:["Row-major: the outer loop is the rows, the inner loop the columns.","`findRow` and `findCol` can return from inside the inner loop.","A whole row is `tiles[r]`, which an enhanced `for` can walk."],stuck:"Breakpoint on the `return` inside `findRow`, F5 (Mac: Fn+F5), **Check one quest**, `Quest37`. Read `r` and `c` when it stops.",yours:{title:"Your Minimap",body:"A drawing of the level in symbols of your own:\n\n```\npublic String minimapRow(int row)\n```\n\nIt returns one row, one character for each square.\n\n- Walls and floor are drawn with characters other than `#` and `.`.\n- Each kind of tile gets its own character, the same one everywhere.\n- **In the game:** type `minimap` and the level is drawn row by row with your `minimapRow`, with the party where it stands.",rows:["Yours: minimapRow(row) is one character a square, with walls and floor redrawn","Yours: each kind of tile gets its own character, the same one everywhere"]},challenge:{title:"Column by Column",file:"src/mine/Level.java",body:"| | what it does |\n|---|---|\n| `int firstInColumn(String tile)` | The leftmost column that holds that tile, searching column by column. -1 when there is none. |",rows:["firstInColumn(tile): the leftmost column that has it"],hints:["Column-major: the outer loop is the columns.","Return the column the moment you find the tile."]},log:["When there are two monsters, `findRow` and `firstInColumn` can find different ones. Draw a small level where they do.","Which loop is on the outside in `column`, and why is there only one?","Which character does your minimap use for a monster, and why?"],points:6,yoursPoints:2,unit:4,section:"4B"},{n:38,title:"Neighbors",date:null,day:null,meeting:"2D traces",ced:"4.13",minutes:"15 + 5",file:"src/mine/Level.java",intro:"The eight squares around a square, without falling off the edge of the level.",write:"| | what it does |\n|---|---|\n| `int monstersAround(int row, int col)` | How many of the eight squares around (not counting the square itself) hold a monster, `M` or `B`. Squares off the edge count as nothing. |",steps:["In `src/mine/Level.java`, write `monstersAround` with a loop from `row - 1` to `row + 1` inside a loop from `col - 1` to `col + 1`.","Skip the square itself.","Use `tileAt` for each neighbor, so the edge is safe.","Run `bash scripts/check.sh Quest38`. Do Yours. Commit on `grids` and push."],rows:["monstersAround in the middle counts all eight sides, M and B","it never counts the square itself","corners and edges count only what is inside, and never crash","a level with no monsters gives 0 everywhere"],start:["Two loops of three passes each visit nine squares. One of them is the square itself.",'`tileAt` already turns off-the-edge into `"#"`, which is not a monster.',"Trace `monstersAround(0, 0)` on paper first: which of the nine are off the edge?"],stuck:"Breakpoint inside the inner loop of `monstersAround`, F5 (Mac: Fn+F5), **Check one quest**, `Quest38`. Each stop is one neighbor: read `r`, `c` and the tile.",yours:{title:"Your Trap",body:`Where traps are is yours:

\`\`\`
public boolean isTrap(int row, int col)
\`\`\`

A rule built on the neighbors: a floor square with two monsters around it, a narrow passage between walls, a spot next to the boss.

- It is never true on a wall, and it never crashes, on any square, edges included.
- Your rule looks at the neighbors: on the checker's levels, some floor squares are traps and some are not.
- **In the game:** stepping on one of your traps costs the leader 1 health. Two traps a level at most, and a trap never fells anyone.`,rows:["Yours: isTrap never on a wall, and safe on every square, edges included","Yours: your rule looks at the neighbors: some floor squares are traps and some are not"]},challenge:{title:"Walls Around",file:"src/mine/Level.java",body:"| | what it does |\n|---|---|\n| `int wallsAround(int row, int col)` | How many of the four squares up, down, left and right are walls. Off the edge counts as a wall. |",rows:["wallsAround counts up, down, left and right only"],hints:["Four `if` statements, no loop.","`tileAt` already says off the edge is a wall."]},log:["How many squares does `monstersAround` look at for a corner square, and how many of them are inside the level?","What would go wrong if `monstersAround` read `tiles[r][c]` instead of calling `tileAt`?","State your trap rule in one sentence, and say where your own level has a trap."],points:6,yoursPoints:2,unit:4,section:"4B"},{n:39,title:"Row by Row",date:null,day:null,meeting:"2D algorithms: row sums, column operations, search",ced:"4.13",minutes:"15 + 5",file:"src/mine/Level.java",intro:"An answer for every row, and the best column. Free response question 4 asks for exactly this kind of method.",write:"| | what it does |\n|---|---|\n| `int[] goldPerRow()` | A new array, one count for each row: how many `$` that row holds. |\n| `int busiestColumn()` | The column with the most `M`. A tie goes to the leftmost. |",steps:["In `src/mine/Level.java`, write `goldPerRow`. Make the array as long as the number of rows.","Write `busiestColumn`: for each column, count its `M`, and keep the best column so far.","Run `bash scripts/check.sh Quest39`. Do Yours.","Play your own level: `bash scripts/play.sh --text 4`.","Commit on `grids` and push."],rows:["goldPerRow() has one count for each row","goldPerRow() on another level, gold in the last inside row","busiestColumn(): the column with the most M","busiestColumn() on a tie: the leftmost"],start:["`new int[tiles.length]` starts every count at 0.","`busiestColumn` needs the columns on the outside and a fresh count for each one.","A tie goes to the leftmost, so replace the best only when a column has strictly more."],stuck:"Breakpoint at the end of the outer loop of `busiestColumn`, F5 (Mac: Fn+F5), **Check one quest**, `Quest39`. Each stop is one column: read its count and the best so far.",yours:{title:"Your Question",body:`A question of your own about a level, and the code that answers it:

\`\`\`
public static String yourQuestion()
public String yourAnswer()
\`\`\`

How much gold for every monster? Which row is the most dangerous? How far is the door from the start?

- The question ends with \`?\` and is at most 80 characters.
- \`yourAnswer\` works the answer out from the tiles, at most 80 characters, so two different levels give two different answers.
- **In the game:** when your own level starts, the game asks your question and gives your answer.`,rows:["Yours: yourQuestion() is a question about a level, at most 80 characters","Yours: yourAnswer() works it out: two different levels, two different answers"]},challenge:{title:"Walls in Each Column",file:"src/mine/Level.java",body:"| | what it does |\n|---|---|\n| `int[] wallsPerColumn()` | A new array, one count for each column: how many `#` that column holds. |",rows:["wallsPerColumn() counts # in each column"],hints:["As long as the number of columns.","Either loop can be on the outside here. Each `#` adds 1 to its column's count."]},log:["Why does `goldPerRow` make a new array instead of changing one of `Level`'s own?","In `busiestColumn`, where does the count go back to 0, and what goes wrong if it does not?","What does your question ask, and what is the answer for your own level?"],points:6,yoursPoints:2,unit:4,section:"4B"},{n:40,title:"Load It",date:null,day:null,meeting:"Text files with File and Scanner",ced:"4.6",minutes:"20 + 5",file:"src/mine/Level.java and my/level.txt",intro:"Until now the game has read `my/level.txt` for you. Now your `Level` reads it.",write:"| | what it does |\n|---|---|\n| `static Level load(String path) throws FileNotFoundException` | Reads the file with `new Scanner(new File(path))`, skips blank lines and lines that start with `//`, and returns a new `Level` of the rows that are left. |\n\nAt the top of `Level.java`, under `package mine;`:\n\n```\nimport java.io.File;\nimport java.io.FileNotFoundException;\nimport java.util.ArrayList;\nimport java.util.Scanner;\n```",steps:["Add the four imports.","Write the header of `load` exactly, `throws` and all.","Read the file a line at a time while `hasNext()` is true. Keep the lines that are rows in an `ArrayList<String>`.","Copy the list into a `String[]` and return `new Level(...)` of it.","Run `bash scripts/check.sh Quest40`. Do Yours. Commit on `grids` and push."],rows:["Level.load(path) reads a level file, row by row","it skips // comment lines and blank lines","one row is a level too","load uses new Scanner(new File(path)) and declares throws FileNotFoundException"],start:["`new Scanner(System.in)` reads the keyboard. `new Scanner(new File(path))` reads a file. Same methods.","The number of rows is not known until the file is read, which is why the rows go into an `ArrayList` first.","Trim each line before you test it, so spaces at the end do not become tiles."],stuck:"Breakpoint on the line that adds a row, F5 (Mac: Fn+F5), **Check one quest**, `Quest40`. Each stop is one line of the file.",yours:{title:"Your File Format",body:'Make `my/level.txt` explain itself.\n\n- A comment line names each tile your level uses, as in `// # wall   . floor   @ start   M a rat`.\n- `Level.load("my/level.txt")` gives a level that passes the game\'s level check: one `@`, at least one `+`, at most one `B`, and only the nine tiles.\n- **In the game:** when your level starts, your `load` reads `my/level.txt` too, and the game says whether it read the same level.',rows:["Yours: my/level.txt has a comment line that names each tile it uses",`Yours: Level.load("my/level.txt") passes the game's level check`]},challenge:{title:"Every Line",file:"src/mine/Level.java",body:"| | what it does |\n|---|---|\n| `static int countLines(String path) throws FileNotFoundException` | How many lines the file has, comments and blank lines included. |",rows:["countLines(path) counts every line, comments too"],hints:["The same loop as `load`, with a counter and no tests.","Close the Scanner when you are done."]},log:["Why does `load` collect the rows in an `ArrayList` before it makes the `String[]`?","What does `throws FileNotFoundException` tell a method that calls `load`?","What does your legend say each tile is, and which tile in your level is there most?"],points:6,yoursPoints:2,unit:4,section:"4B"},{n:41,title:"The Play Log",date:null,day:null,meeting:"Data sets; ethical and social issues of data collection",ced:"4.1, 4.2",minutes:"15 + 10",file:"src/mine/PlayLog.java",intro:"Every game you play writes `my/playlog.txt`: one line a turn. Read it, and decide what it should and should not record.",write:"Each line of `my/playlog.txt` after the first is one turn, six values separated by spaces:\n\n```\nturn level row col health event\n12 2 3 5 17 hit\n```\n\n`event` is one word: `move`, `hit`, `hurt`, `loot`, `power`, `item`, `trap`, `level`, `won` or `lost`. The first line starts with `//`.\n\n| | what it does |\n|---|---|\n| a `private ArrayList<String>` | the lines, without the `//` line |\n| `new PlayLog(String path) throws FileNotFoundException` | Reads the file with `new Scanner(new File(path))`. |\n| `int turns()` | How many lines. |\n| `int count(String event)` | How many lines end with that event. |\n| `int deepestLevel()` | The biggest level number in the log. |",steps:["Play a game: `bash scripts/play.sh --text`. Then open `my/playlog.txt` and read it.","Open `src/mine/PlayLog.java`, delete the `NOT STARTED YET` line, and add the imports from Quest 40.","Write the constructor, then `turns`.",'Write `count` and `deepestLevel`. `line.split(" ")` gives the six values. `Integer.parseInt` makes one a number.',"Run `bash scripts/check.sh Quest41`. Do Yours. Commit on `grids` and push."],rows:["new PlayLog(path) reads every line but the comment: turns()","count(event) counts the lines with that last word","deepestLevel() is the biggest level number","the lines are kept in a private ArrayList<String>, read with Scanner and File"],start:['`line.split(" ")[5]` is the event and `[1]` is the level, both Strings.',"Skip the line that starts with `//` when you read the file, so the other methods never see it.","`deepestLevel` is a maximum, so start it below any level."],stuck:"Breakpoint inside the loop of `count`, F5 (Mac: Fn+F5), **Check one quest**, `Quest41`. Each stop is one line: read its `split` in the Variables pane.",yours:{title:"A Question About Your Game",body:`A question about a game, answered from its log:

\`\`\`
public static String yourQuestion()
public String yourAnswer()
\`\`\`

How many turns did each level take? How often was the party hurt? Where did the health drop lowest?

- The question ends with \`?\` and is at most 80 characters.
- \`yourAnswer\` works it out from the lines, at most 80 characters, so two different logs give two different answers.
- **In the game:** when a game ends, the game asks your question and answers it from that game's log.`,rows:["Yours: yourQuestion() is a question about a game, at most 80 characters","Yours: yourAnswer() works it out: two different logs, two different answers"]},challenge:{title:"The Closest Call",file:"src/mine/PlayLog.java",body:"| | what it does |\n|---|---|\n| `int lowestHealth()` | The smallest health in the log. |",rows:["lowestHealth() is the smallest health in the log"],hints:['The health is `split(" ")[4]`.',"A minimum: start it at the first line's health, or at a value no health can reach."]},log:["The log records where you were on every turn. Who could learn what from that, if the game sent it somewhere?","Name one thing the log does not record that a game company might want, and say whether it should.","What does your question ask, and what was the answer for the last game you played?"],points:6,yoursPoints:2,unit:4,section:"4B"},{n:42,title:"Trace It",date:null,day:null,meeting:"Recursion, tracing only",ced:"4.16, 4.17",minutes:"25",file:"src/mine/Reach.java and my/trace42.txt",intro:"`src/mine/Reach.java` is given: a recursive method that asks whether the door can be reached, and two small recursive methods. You never write a recursive method. You trace these, on your own level, and write what you find in `my/trace42.txt`.",write:'`Reach.canReach(map, row, col)` marks each square it visits with `"v"` and tries up, right, down, then left. `||` stops at the first `true`.\n\n`my/trace42.txt` holds your answers, one after each colon:\n\n| line | your answer |\n|---|---|\n| `reachable:` | `yes` or `no`: can `canReach`, started at your `@`, reach a door on your level? |\n| `calls:` | How many times `canReach` was called in all, the first call included. |\n| `third:` | The third square it marked `"v"`, as `row,col`. |\n| `digits(40712):` | What `Reach.digits(40712)` returns. |\n| `fold("crawl"):` | What `Reach.fold("crawl")` returns. |',steps:["Open `src/mine/Reach.java` and read all of it. Do not change it.","Trace `digits(40712)` on paper: one line per call, down to the base case, then back up with the values.",'Trace `fold("crawl")` the same way.',"Breakpoint on the first line of `canReach`. Open `Reach.java`, F5 (Mac: Fn+F5), **Run this file**: its `main` reads your `my/level.txt` and starts `canReach` at your `@`. Step with F11 (Mac: Fn+F11). The Call Stack pane shows one frame a call.","Note the first three squares it marks. Put a breakpoint on the line after the `canReach` call in `main`, F5 (Mac: Fn+F5) to run to it, and read `calls` in the Variables pane.","Write your five answers in `my/trace42.txt`. Run `bash scripts/check.sh Quest42`.","**Pull request: Unit 4 is done.** Commit and push on `grids`. On GitHub: **Pull requests**, **New pull request**, base `main`, compare `grids`, **Create**, **Merge**, **Confirm**. Then `git checkout main` and `git pull`."],rows:["reachable: Reach.canReach from your @ on your level","calls: how many calls that one canReach made in all","third: the third square it marked v, as row,col","digits(40712)",'fold("crawl")'],start:["Every call adds 1 to `calls`, even one that returns at once because it is off the edge or on a wall.","`||` stops at the first `true`: once a call reaches the door, the directions after it are never tried.",'A square is marked `"v"` before the four calls from it, so the first square marked is your `@`.'],stuck:"Breakpoint on the first line of `canReach`, F5 (Mac: Fn+F5), **Run this file** with `Reach.java` open. If `calls:` is off, step again and count the calls that return `false` at once: off the edge, a wall, or a square already marked.",yours:null,challenge:{title:"The Middles",file:"my/trace42.txt",body:"`Reach.search` is a recursive binary search. `main` runs it once. Trace `search` for 45 in `{2, 5, 8, 12, 16, 23, 38, 56, 72, 91}`, from `low` 0 and `high` 9, and write the middle values it checks, in order, after `search(45):`, separated by spaces.",rows:["search(45): the middle values search checks, in order"],hints:["`mid = (low + high) / 2` is integer division.","45 is not in the array, so the search ends when `low` passes `high`."]},log:["What is the base case of `digits`, and what would happen without it?","Why does `canReach` mark a square before it makes the four calls, and not after?","On your level, which direction did `canReach` try first that led nowhere?"],points:5,yoursPoints:0,unit:4,section:"4B"}];var za={"my/character.txt":`// my/character.txt: THIS FILE IS YOURS. Your character joins Rook and Mote.
// Health can be 1 to 10. Attack can be 1 to 5.
// A character is fair when   health + attack * 2   is 18 or less. An unfair one joins with 5 and 2.

NAME Hero
HEALTH 8
ATTACK 3
`,"my/design26.txt":`// Quest 26: describe your class the way an AP free response question describes one, before you write it.
// First what it is and what it keeps track of. Then one line for each constructor and each method:
// what it takes, what it returns, and what it does. Lines that start with // are not read.
`,"my/dialogue.txt":`// my/dialogue.txt: THIS FILE IS YOURS. It is what the N on YOUR level says.
//
// NAME   who they are                      BOSS   what the B on your level is called
// QUEST  none, gold, boss or monsters      what your quest needs before it can be finished:
//            gold = 3 gold      boss = the B beaten      monsters = every monster on the level beaten
// START  four line numbers: where the talk opens when the quest is
//            not started,  started but not ready,  ready to finish,  done
//
// Then the lines, numbered 0, 1, 2 with no gaps. Each one is:
//     LINE 0
//     SAY what they say
//     A the first answer -> the line it leads to          (-1 ends the talk)
//     B the second answer -> the line it leads to         (B is optional)
//     GIVES what happens when this line is reached        (optional)
// A line with nothing to choose has NEXT in place of A and B, and must lead forwards or to -1:
//     NEXT 3
//
// What a line can give:
//     give potion   give arrows   give stones   give shield   give gold
//     heal party   restore mana   power might   power guard   power regen
//     start quest   finish quest

NAME Stranger
BOSS Dragon
QUEST none
START 0 0 0 0

LINE 0
SAY Hello. I did not expect anyone.
A Who are you? -> 1
B Goodbye. -> -1

LINE 1
SAY Nobody yet. Somebody has to write my lines.
NEXT -1
`,"my/level.txt":`// my/level.txt: THIS FILE IS YOURS. It is the last level of the game.
//
// One line of text for each row. The contracts:
//   - every row the same length, with walls all the way around
//   - only these nine tiles:   # wall   . floor   @ start   M monster   $ loot   + door
//                              N someone to talk to   * a powerup   B the boss (one at most)
//   - exactly one @, and at least one +
//
// Play it:   bash scripts/play.sh 4        (or   bash scripts/play.sh --text 4)

########
#@.M.$+#
########
`,"my/spell.txt":`// my/spell.txt: THIS FILE IS YOURS. Your spell is a bolt in a straight line, like spark.
// COST is 1 to 6 mana. NEAR is the damage within 2 squares. FAR is the damage beyond that.
// A spell is fair when neither number is more than COST * 3.
// The spell book holds four spells: the game's three and yours. Keys 1 to 4 cast them.

NAME zap
COST 2
NEAR 3
FAR 3
`,"my/trace42.txt":`// Quest 42: your answers, after the colon on each line. Trace Reach.java in the debugger (Run this file).
// Do not change Reach.java: the checker works each answer out itself, on your my/level.txt.
reachable:
calls:
third:
digits(40712):
fold("crawl"):
// The challenge:
search(45):
`,"src/mine/Bestiary.java":`package mine;   // Leave this line. Your own classes live in src/mine, apart from the game's.

// NOT STARTED YET   (delete this line when you begin; the checker skips the file while it is here)
// Your bestiary, in arrays: Quests 27, 29 and 34. The steps are on the review site, Quests tab.
public class Bestiary {

}
`,"src/mine/Chest.java":`package mine;   // Leave this line. Your own classes live in src/mine, apart from the game's.

// NOT STARTED YET   (delete this line when you begin; the checker skips the file while it is here)
// The Quest 18 challenge: a chest with gold in it, locked or not.
public class Chest {

}
`,"src/mine/Combat.java":`package mine;   // Leave this line. Your own classes live in src/mine, apart from the game's.

// NOT STARTED YET   (delete this line when you begin Quest 22; the checker skips the file while it is here)
// Your own Combat: static methods, Quests 22 and 23.
public class Combat {

}
`,"src/mine/Hero.java":`package mine;   // Leave this line. Your own classes live in src/mine, apart from the game's.

// NOT STARTED YET   (delete this line when you begin Quest 21; the checker skips the file while it is here)
// Your own Hero: Quest 21, from a written description.
public class Hero {

}
`,"src/mine/Hook26.java":`package mine;   // Leave this line. Your own classes live in src/mine, apart from the game's.

// NOT STARTED YET   (delete this line when you begin Quest 26; the checker skips the file while it is here)
// Quest 26: the game calls onTurn at the end of every turn. Make your own object here, use it, and return a line.
public class Hook26 {

    // turn counts the turns so far. partyHealth is the party's total health. Return a line for the game to print, or "" for nothing.
    public static String onTurn(int turn, int partyHealth) {
        return "";
    }
}
`,"src/mine/Inventory.java":`package mine;   // Leave this line. Your own classes live in src/mine, apart from the game's.

// NOT STARTED YET   (delete this line when you begin; the checker skips the file while it is here)
// Your inventory, on an ArrayList: Quest 31. The steps are on the review site, Quests tab.
public class Inventory {

}
`,"src/mine/Level.java":`package mine;   // Leave this line. Your own classes live in src/mine, apart from the game's.

// NOT STARTED YET   (delete this line when you begin; the checker skips the file while it is here)
// Your level, in a 2D array: Quests 36 to 40. The steps are on the review site, Quests tab.
public class Level {

}
`,"src/mine/Monster.java":`package mine;   // Leave this line. Your own classes live in src/mine, apart from the game's.

// NOT STARTED YET   (delete this line when you begin Quest 18; the checker skips the file while it is here)
// Your own Monster: Quests 18, 19, 20, 23 and 25. The steps are on the review site, Quests tab.
public class Monster {

}
`,"src/mine/Party.java":`package mine;   // Leave this line. Your own classes live in src/mine, apart from the game's.

// NOT STARTED YET   (delete this line when you begin; the checker skips the file while it is here)
// Your party, on an ArrayList of your heroes: Quest 32. The steps are on the review site, Quests tab.
public class Party {

}
`,"src/mine/PlayLog.java":`package mine;   // Leave this line. Your own classes live in src/mine, apart from the game's.

// NOT STARTED YET   (delete this line when you begin; the checker skips the file while it is here)
// The game's play log: Quest 41. The steps are on the review site, Quests tab.
public class PlayLog {

}
`,"src/mine/Powerups.java":`package mine;   // Leave this line. Your own classes live in src/mine, apart from the game's.

// NOT STARTED YET   (delete this line when you begin; the checker skips the file while it is here)
// Your powerups, and the remove trap: Quest 33. The steps are on the review site, Quests tab.
public class Powerups {

}
`,"src/mine/Reach.java":`package mine;   // Leave this line.

import java.io.File;
import java.io.FileNotFoundException;
import java.util.ArrayList;
import java.util.Scanner;

/*
 * GIVEN for Quest 42. Do not change this file: you trace it. You never write a recursive method.
 * The checker runs these same methods on your own level and compares with what you wrote in my/trace42.txt.
 */
public class Reach {
    private static int calls = 0;

    /**
     * Run this file (F5, Run this file) with a breakpoint on the first line of canReach. It reads my/level.txt, starts
     * canReach at your @, then runs digits, fold and search once each. It prints nothing but Done: the answers are
     * yours to find in the debugger.
     */
    public static void main(String[] args) throws FileNotFoundException {
        Scanner file = new Scanner(new File("my/level.txt"));
        ArrayList<String> rows = new ArrayList<String>();
        while (file.hasNext()) {
            String line = file.nextLine().trim();
            if (line.length() > 0 && !line.substring(0, 1).equals("/")) {
                rows.add(line);
            }
        }
        file.close();
        String[] level = new String[rows.size()];
        int startRow = 0;
        int startCol = 0;
        for (int r = 0; r < level.length; r++) {
            level[r] = rows.get(r);
            if (level[r].indexOf("@") >= 0) {
                startRow = r;
                startCol = level[r].indexOf("@");
            }
        }
        resetCalls();
        boolean found = canReach(grid(level), startRow, startCol);
        int howMany = digits(40712);
        String folded = fold("crawl");
        int[] sorted = { 2, 5, 8, 12, 16, 23, 38, 56, 72, 91 };
        search(sorted, 45, 0, sorted.length - 1);
        System.out.println();
        System.out.println("Done.");
    }

    /**
     * True when the door (+) can be reached from row, col without going through a wall.
     * Each square it visits is marked "v" so it is never visited twice.
     * The order it tries: up, right, down, left. || stops at the first true.
     */
    public static boolean canReach(String[][] map, int row, int col) {
        calls++;
        if (row < 0 || row >= map.length || col < 0 || col >= map[0].length) {
            return false;
        }
        String tile = map[row][col];
        if (tile.equals("+")) {
            return true;
        }
        if (tile.equals("#") || tile.equals("v")) {
            return false;
        }
        map[row][col] = "v";
        return canReach(map, row - 1, col) || canReach(map, row, col + 1) || canReach(map, row + 1, col) || canReach(map, row, col - 1);
    }

    public static int getCalls() {
        return calls;
    }

    public static void resetCalls() {
        calls = 0;
    }

    /** Your level, from rows of text, as the 2D array canReach walks. */
    public static String[][] grid(String[] rows) {
        String[][] map = new String[rows.length][rows[0].length()];
        for (int r = 0; r < rows.length; r++) {
            for (int c = 0; c < rows[0].length(); c++) {
                map[r][c] = rows[r].substring(c, c + 1);
            }
        }
        return map;
    }

    /** How many digits n has. */
    public static int digits(int n) {
        if (n < 10) {
            return 1;
        }
        return 1 + digits(n / 10);
    }

    /** A String built from both ends of s. */
    public static String fold(String s) {
        if (s.length() <= 1) {
            return s;
        }
        return s.substring(s.length() - 1) + fold(s.substring(1, s.length() - 1)) + s.substring(0, 1);
    }

    /** Recursive binary search for target in the sorted array, between low and high. Step through it to see each middle value it checks. */
    public static int search(int[] sorted, int target, int low, int high) {
        if (low > high) {
            return -1;
        }
        int mid = (low + high) / 2;
        int looked = sorted[mid];
        if (sorted[mid] == target) {
            return mid;
        } else if (sorted[mid] < target) {
            return search(sorted, target, mid + 1, high);
        }
        return search(sorted, target, low, mid - 1);
    }
}
`,"src/mine/Report.java":`package mine;   // Leave this line. Your own classes live in src/mine, apart from the game's.

// NOT STARTED YET   (delete this line when you begin; the checker skips the file while it is here)
// Quest 13 again, on an array: Quest 28. The steps are on the review site, Quests tab.
public class Report {

}
`,"src/mine/Scores.java":`package mine;   // Leave this line. Your own classes live in src/mine, apart from the game's.

// NOT STARTED YET   (delete this line when you begin; the checker skips the file while it is here)
// The high-score table: selection sort and insertion sort: Quest 35. The steps are on the review site, Quests tab.
public class Scores {

}
`,"src/mine/TurnOrder.java":`package mine;   // Leave this line. Your own classes live in src/mine, apart from the game's.

// NOT STARTED YET   (delete this line when you begin; the checker skips the file while it is here)
// The party's turn order: Quest 30. The steps are on the review site, Quests tab.
public class TurnOrder {

}
`};var Ih=e=>new Promise(t=>setTimeout(t,e)),Ur=(e,t)=>!e||e.status==="done"?"solo":e.status==="starting"?"wait":e.driver===t?"driver":"navigator",dn=(e,t)=>e.sids.find(n=>n!==t),Dh=(e,t)=>({sid:e,task:t,files:{},passes:{},runs:[],away:[],blocked:{n:0,last:0},ms:0,n:0,started:Date.now()});async function Ui({backend:e,course:t,task:n,driver:s,navigator:a,from:r,names:o,starts:i,diff:h,grant:l}){let u=`${n}-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,p=[s,a],c={course:t,task:n,driver:s,sids:p,names:o,prev:"",status:"starting"};await e.savePair(u,c);for(let f of p)await e.setPairOf(f,n,u);try{await Ih(2500);let f=Object.fromEntries(await Promise.all(p.map(async z=>{let q=await e.loadWork(e.workId(z,n))||Dh(z,n);return delete q.id,[z,q]}))),g=f[r],b=f[dn(c,r)],x={...g.files},T=Date.now(),y={},_=[],B=Object.keys(g.passes||{}).filter(z=>!b.passes?.[z]);if(B.length){let z=await l(b.sid);b.passes={...b.passes,...Object.fromEntries(B.map(q=>[q,z[q]]))}}(g.lab||b.lab)&&(b.lab=JSON.parse(JSON.stringify(g.lab||{set:r,round:{},done:{},got:0,log:[]})),b.answers={...g.answers});for(let z of new Set([...Object.keys(x),...Object.keys(b.files)])){let q=b.files[z]??i[z]??"",D=x[z]??i[z]??"";q!==D&&(q!==(i[z]??"")&&(y[z]=q),_.push([T,z,...h(q,D),1]))}Object.keys(y).length&&(b.kept=[...b.kept||[],{at:T,files:y}].slice(-3));for(let z of p){let q=f[z],D=[[T,"","pair",0,o[dn(c,z)]||""],...q===b&&_.length?[[T,"","driver",r,o[r]],..._]:[]];await e.addLog(e.workId(z,n),{at:T,ev:JSON.stringify(D),...q.n?{}:{start:JSON.stringify(i)}}),Object.assign(q,{files:{...x},n:(q.n||0)+1,pair:u,updated:T}),await e.saveWork(e.workId(z,n),q)}await e.saveLive(u,"code",{files:JSON.stringify(x),file:"",sel:[0,0],seq:0}),await e.savePair(u,{...c,status:"on"})}catch(f){throw await Fa(e,{id:u,...c}).catch(()=>{}),f}return u}var Vi=({id:e,changedAt:t,...n})=>n,Vr=(e,t)=>e.savePair(t.id,{...Vi(t),driver:dn(t,t.driver),prev:t.driver});async function Fa(e,t){await e.savePair(t.id,{...Vi(t),prev:t.driver,status:"done"});for(let n of t.sids)await e.setPairOf(n,t.task,"")}function Qi(e,t,n,s){let a=null,r=()=>{},o=!1,i=e.watchPairOf(t,h=>{let l=h?.[n]||"";if(l===a||o)return;let u=a;a=l,r(),r=()=>{},l?r=e.watchPairDoc(l,p=>{!o&&a===l&&s(p)}):s(null,!!u)});return()=>{o=!0,i(),r()}}var Ki={task:"percolation",n:6,title:"Percolation",main:{file:"PercolationStats.java",args:"200 100",label:"n and trials"},read:"A grid of sites, n by n. Every site starts **blocked**. Water is poured on the top. It moves through **open** sites: up, down, left, and right, never corner to corner.\n\n- An open site is **full** if water reaches it from the top row.\n- The system **percolates** if water reaches the bottom row.\n\n| | what it promises |\n|---|---|\n| `new Percolation(int n)` | An n-by-n grid, all blocked. |\n| `void open(int row, int col)` | Opens the site. Opening it again changes nothing. |\n| `boolean isOpen(int row, int col)` | Is this site open? |\n| `boolean isFull(int row, int col)` | Is this site full? |\n| `int numberOfOpenSites()` | How many sites are open. |\n| `boolean percolates()` | Does the system percolate? |\n\n- Rows and columns count from **1**. The top left site is (1, 1).\n- A row or column that is not from 1 to n throws an `IllegalArgumentException`. So does `new Percolation(n)` when n is 0 or less.",gates:[{test:"PercolationTest",cls:"Percolation",opens:["Percolation.java","PercolationStats.java"],testing:`**You write the tests first.** \`Percolation.java\` opens when they are good enough.

Your tests run on a correct \`Percolation\`, where all of them must pass. Then they run on 14 broken ones. Your job is to catch at least 11, with at least 8 tests.

1. Pick one promise in the table. Draw a small grid on paper, 3 by 3 or smaller.
2. Write what the answer should be **before** you write any code.
3. Turn the drawing into one test: make the grid, open the sites, assert the answer.
4. Press **Check my tests**. The list shows which kinds of mistakes your tests catch, and which they miss.

Give each test one idea and a name that says what it is. A test that opens every site and checks one thing catches very little.`,building:"**Your tests are accepted. Now write the project.**\n\n1. `Percolation`: use `WeightedQuickUnionUF` from `algs4`. No method except the constructor may loop over the grid.\n2. Press **Run my tests** as you go. You can add tests at any time.\n3. `PercolationStats`: run many random grids with `StdRandom`, and use `StdStats` for the mean and the standard deviation. **Run main** tries it.\n4. When your tests pass, press **Submit** for the hidden tests. They check more than yours do, and count union-find calls.\n\n| | what it promises |\n|---|---|\n| `new PercolationStats(int n, int trials)` | Runs the trials. An `IllegalArgumentException` if either is 0 or less. |\n| `double mean()` | The mean fraction of sites opened when a grid percolates. |\n| `double stddev()` | The sample standard deviation. |\n| `double confidenceLo()`, `double confidenceHi()` | The 95% interval: the mean, minus and plus 1.96 times the standard deviation over the square root of trials. |\n| `main` | Takes n and trials, and prints three lines: `mean = `, `stddev = `, and `95% confidence interval = [low, high]`. |\n\nYou may use only `java.lang`, and `StdIn`, `StdOut`, `StdRandom`, `StdStats`, and `WeightedQuickUnionUF` from `algs4`."}],starters:{"PercolationTest.java":`import static org.junit.Assert.*;

import org.junit.Test;

public class PercolationTest {

    @Test
    public void aNewGridHasNoOpenSites() {
        Percolation p = new Percolation(3);
        assertEquals(0, p.numberOfOpenSites());
    }

    // A test for an exception looks like this:
    //     @Test(expected = IllegalArgumentException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }

}
`,"Percolation.java":`import edu.princeton.cs.algs4.WeightedQuickUnionUF;

public class Percolation {

    public Percolation(int n) {

    }

    public void open(int row, int col) {

    }

    public boolean isOpen(int row, int col) {
        return false;
    }

    public boolean isFull(int row, int col) {
        return false;
    }

    public int numberOfOpenSites() {
        return 0;
    }

    public boolean percolates() {
        return false;
    }
}
`,"PercolationStats.java":`import edu.princeton.cs.algs4.StdOut;
import edu.princeton.cs.algs4.StdRandom;
import edu.princeton.cs.algs4.StdStats;

public class PercolationStats {

    public PercolationStats(int n, int trials) {

    }

    public double mean() {
        return 0;
    }

    public double stddev() {
        return 0;
    }

    public double confidenceLo() {
        return 0;
    }

    public double confidenceHi() {
        return 0;
    }

    public static void main(String[] args) {

    }
}
`}};var Ji={task:"queues",n:7,title:"Deques and Randomized Queues",main:{file:"Permutation.java",args:"3",label:"k",inputs:["distinct.txt","duplicates.txt","tinyTale.txt","mediumTale.txt"]},read:"Two containers, both generic. You decide what each one is made of: linked nodes, or an array that grows and shrinks.\n\n### Deque\n\nAdd and remove at **both ends**.\n\n| | what it promises |\n|---|---|\n| `new Deque<Item>()` | An empty deque. |\n| `boolean isEmpty()`, `int size()` | Is it empty? How many items are in it? |\n| `void addFirst(Item item)` | Adds at the front. |\n| `void addLast(Item item)` | Adds at the back. |\n| `Item removeFirst()` | Takes out the front item and returns it. |\n| `Item removeLast()` | Takes out the back item and returns it. |\n| `Iterator<Item> iterator()` | Goes from front to back. |\n\nEvery call takes constant time, even in the worst case. With n items it uses at most 48n + 192 bytes.\n\n### RandomizedQueue\n\nThe item that comes out is **picked at random**. Each one there has the same chance.\n\n| | what it promises |\n|---|---|\n| `new RandomizedQueue<Item>()` | An empty queue. |\n| `boolean isEmpty()`, `int size()` | The same as in `Deque`. |\n| `void enqueue(Item item)` | Adds an item. |\n| `Item dequeue()` | Takes out a random item and returns it. |\n| `Item sample()` | Returns a random item and leaves it there. |\n| `Iterator<Item> iterator()` | Goes through every item once, in a random order. Each iterator has an order of its own. |\n\nA call takes constant time on average over many calls. With n items it uses at most 48n + 192 bytes.\n\n### Both of them\n\n- Adding `null` throws an `IllegalArgumentException`.\n- Taking or sampling from an empty one throws a `NoSuchElementException`. So does `next()` when there are no more items.\n- `remove()` in an iterator throws an `UnsupportedOperationException`.\n- `main` calls every public method and prints what it gets. The hidden tests do not check this one. Your teacher does.\n\n### Permutation\n\n`main` takes a number k. It reads words from standard input with `StdIn.readString()` and prints k of them, picked at random, one on each line. A word in the file is printed at most once for each time it appears. Use one `Deque` or one `RandomizedQueue`, and no other place to keep the words.\n\nYou may use only `java.lang`, `java.util.Iterator`, `java.util.NoSuchElementException`, and `StdIn`, `StdOut`, and `StdRandom` from `algs4`.",gates:[{test:"DequeTest",cls:"Deque",opens:["Deque.java"],testing:`**First, tests for Deque.** \`Deque.java\` opens when they are good enough.

Your tests run on a correct \`Deque\`, where all of them must pass. Then they run on 14 broken ones. Catch at least 11, with at least 8 tests.

1. Pick one promise in the table for \`Deque\`.
2. Draw the deque after each call, front on the left. Write what the next call should return **before** you write any code.
3. Turn the drawing into one test, and press **Check my tests**.
4. Then think about edges: empty, one item, emptied and used again, more than ten.

Give each test one idea and a name that says what it is.`,building:`**Your Deque tests are accepted. Write Deque.**

1. Constant time in the worst case rules out one of your two choices. Decide before you type.
2. Draw it empty, with one item, and with two. Mark what \`first\` and \`last\` refer to in each.
3. Press **Run my tests** after each method.
4. When an item leaves, nothing in your deque should still refer to it.`},{test:"RandomizedQueueTest",cls:"RandomizedQueue",opens:["RandomizedQueue.java","Permutation.java"],testing:`**Tests for RandomizedQueue.** Write them in \`RandomizedQueueTest.java\`. They open \`RandomizedQueue.java\` and \`Permutation.java\`.

There are 16 broken versions. Catch at least 12, with at least 8 tests.

You cannot know which item comes out. So test what is true **every time**:

- Take out all the items. Did each one come out exactly once?
- Sample from 3 items 300 times. Did you see all three?
- Go through 20 items twice. Two random orders of 20 items are almost never the same.

Your tests run five times on the correct version. One that fails even once depends on luck, and has to be fixed.`,building:`**Your RandomizedQueue tests are accepted. Write RandomizedQueue and Permutation.**

1. Picking item number i has to be fast. That points to one of your two choices.
2. Taking an item out of the middle leaves a hole. Find a way to fill it with one move. The order does not matter here.
3. Grow the array when it is full. Shrink it when it is one quarter full, not one half. Work out why.
4. Put \`null\` where an item used to be.
5. Then write \`Permutation\`. **Run main** tries it on a file.`}],starters:{"DequeTest.java":`import static org.junit.Assert.*;

import java.util.Iterator;
import java.util.NoSuchElementException;
import org.junit.Test;

public class DequeTest {

    @Test
    public void aNewDequeIsEmpty() {
        Deque<String> d = new Deque<>();
        assertTrue(d.isEmpty());
        assertEquals(0, d.size());
    }

    // To compare a number that comes out, cast it:
    //     assertEquals(5, (int) d.removeFirst());

    // A test for an exception looks like this:
    //     @Test(expected = NoSuchElementException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }

}
`,"Deque.java":`import java.util.Iterator;
import java.util.NoSuchElementException;

public class Deque<Item> implements Iterable<Item> {

    public Deque() {

    }

    public boolean isEmpty() {
        return true;
    }

    public int size() {
        return 0;
    }

    public void addFirst(Item item) {

    }

    public void addLast(Item item) {

    }

    public Item removeFirst() {
        return null;
    }

    public Item removeLast() {
        return null;
    }

    public Iterator<Item> iterator() {
        return null;
    }

    public static void main(String[] args) {

    }
}
`,"RandomizedQueueTest.java":`import static org.junit.Assert.*;

import java.util.Iterator;
import java.util.NoSuchElementException;
import org.junit.Test;

public class RandomizedQueueTest {

    @Test
    public void aNewQueueIsEmpty() {
        RandomizedQueue<String> q = new RandomizedQueue<>();
        assertTrue(q.isEmpty());
        assertEquals(0, q.size());
    }

}
`,"RandomizedQueue.java":`import edu.princeton.cs.algs4.StdRandom;
import java.util.Iterator;
import java.util.NoSuchElementException;

public class RandomizedQueue<Item> implements Iterable<Item> {

    public RandomizedQueue() {

    }

    public boolean isEmpty() {
        return true;
    }

    public int size() {
        return 0;
    }

    public void enqueue(Item item) {

    }

    public Item dequeue() {
        return null;
    }

    public Item sample() {
        return null;
    }

    public Iterator<Item> iterator() {
        return null;
    }

    public static void main(String[] args) {

    }
}
`,"Permutation.java":`import edu.princeton.cs.algs4.StdIn;
import edu.princeton.cs.algs4.StdOut;

public class Permutation {

    public static void main(String[] args) {

    }
}
`}};var Xi=(e,t)=>`import java.util.Arrays;

public class ${e} {

    // ${t}
    public ${e}(Point[] points) {

    }

    public int numberOfSegments() {
        return 0;
    }

    public LineSegment[] segments() {
        return new LineSegment[0];
    }
}
`,Zi=(e,t)=>`import static org.junit.Assert.*;

import org.junit.Test;

public class ${e}Test {

    @Test
    public void noPointsMakeNoSegments() {
        ${e} c = new ${e}(new Point[0]);
        assertEquals(0, c.numberOfSegments());
    }

    // To see the ends of a segment, use toString(). It looks like this:
    //     (1, 1) -> (4, 4)
    // It can also be the other way around, and a test has to accept both.
${t}
}
`,el={task:"collinear",n:8,title:"Collinear Points",main:{file:"FastCollinearPoints.java",all:!0,args:"fast",label:"which one to run",choices:["fast","brute"],inputs:["input6.txt","input8.txt","input9.txt","input10.txt","input20.txt","input40.txt","horizontal5.txt","vertical5.txt","input80.txt"]},read:"Given points in the plane, find every line segment that has **four or more** of them on it.\n\n### Point\n\n| | what it promises |\n|---|---|\n| `new Point(int x, int y)` | A point. It never changes. |\n| `void draw()`, `void drawTo(Point that)`, `String toString()` | Given. Leave them as they are. |\n| `int compareTo(Point that)` | Negative, zero, or positive. The lower y comes first. When y is the same, the lower x comes first. |\n| `double slopeTo(Point that)` | The slope from this point to that one: the change in y over the change in x. |\n| `Comparator<Point> slopeOrder()` | Compares two points by the slope that each one makes with this point. |\n\nThree slopes need care. A horizontal line gives **+0.0**. A vertical line gives `Double.POSITIVE_INFINITY`. A point and itself give `Double.NEGATIVE_INFINITY`.\n\nEvery x and y is from 0 to 32,767. Do not write `equals` or `hashCode`.\n\n### LineSegment\n\nGiven, and not yours to change. `new LineSegment(Point p, Point q)` makes one, and it has `draw()` and `toString()`.\n\n### BruteCollinearPoints and FastCollinearPoints\n\nThey promise the same things and work in different ways.\n\n| | what it promises |\n|---|---|\n| the constructor, with a `Point[]` | Finds every segment. |\n| `int numberOfSegments()` | How many there are. |\n| `LineSegment[] segments()` | All of them. |\n\n- Each segment is there **once**, from one end to the other. A part of a longer segment does not count.\n- The segments can be in any order. So can the two ends of each one.\n- An `IllegalArgumentException` if the array is null, if a point in it is null, or if a point is there twice.\n- The array that was given does not change. Changing it later, or changing the array from `segments()`, does not change the answer.\n- `BruteCollinearPoints` never gets five points in a line. `FastCollinearPoints` can.\n- Brute force may take time that grows as n\u2074. The fast one takes time that grows as n\xB2 log n.\n\nYou may use `java.lang`, and `Arrays`, `Comparator`, `ArrayList`, `LinkedList`, `List`, `Iterator`, `Collections`, and `Objects` from `java.util`. Hashing is not allowed.",gates:[{test:"PointTest",cls:"Point",opens:["Point.java"],testing:"**First, tests for Point.** `Point.java` opens when they are good enough.\n\nYour tests run on a correct `Point`, where all of them must pass. Then they run on 14 broken ones. Catch at least 10, with at least 8 tests.\n\n1. Draw a point near the middle of the page. Put others above, below, left, right, and at a slant.\n2. Write each slope by hand, then one test for it.\n3. Do the same for `compareTo` and `slopeOrder`.\n4. Press **Check my tests**.\n\nOnly the **sign** of `compareTo` and `compare` is promised. Test that it is less than 0, not that it is -1.",building:"**Your Point tests are accepted. Write Point.**\n\n1. `slopeTo` first. Dividing two `int` values gives an `int`.\n2. Then `compareTo`, then `slopeOrder`, which can use `slopeTo`.\n3. Pass every test here before you go on. The other two classes depend on it."},{test:"BruteCollinearPointsTest",cls:"BruteCollinearPoints",opens:["BruteCollinearPoints.java"],testing:`**Tests for BruteCollinearPoints.** There are 14 broken versions. Catch at least 10, with at least 8 tests.

1. Draw four points in a line, and one that is not on it. List them in a mixed up order.
2. Count the segments. Then check the two ends.
3. Try vertical, horizontal, three in a line, and two segments at once.
4. Test each promise about null, repeated points, and arrays that change.

A helper method that makes a \`Point[]\` from numbers saves a lot of typing. Your tests run five times, and the correct version changes the order of its answers each time.`,building:`**Your BruteCollinearPoints tests are accepted. Write BruteCollinearPoints.**

1. Copy the array before you sort it. Then check for null and for repeated points.
2. Look at every group of four, once each. In sorted order, the first and the last are the ends.
3. If three points are not in a line, there is no need to look for a fourth.`},{test:"FastCollinearPointsTest",cls:"FastCollinearPoints",opens:["FastCollinearPoints.java"],testing:`**Tests for FastCollinearPoints.** There are 16 broken versions. Catch at least 12, with at least 8 tests.

Most of your tests for the other class work here too. Copy inside the editor is allowed, so bring them over and change the name.

Then add what is new: **five or more points in a line**. How many segments should there be? What are the ends?`,building:`**Your FastCollinearPoints tests are accepted. Write FastCollinearPoints.**

1. Pick a point p. Sort the others by the slope they make with p. Points in a line with p are now next to each other.
2. Find each run of three or more equal slopes.
3. A segment with five points is found from each of the five. Find a rule that keeps it once, without searching the ones you already have. That search is too slow.
4. **Run main** prints the segments for a file.`}],starters:{"PointTest.java":`import static org.junit.Assert.*;

import org.junit.Test;

public class PointTest {

    @Test
    public void slopeOfALineThatGoesUp() {
        Point p = new Point(1, 1);
        Point q = new Point(2, 4);
        assertEquals(3.0, p.slopeTo(q), 0.0);
    }

}
`,"Point.java":`import edu.princeton.cs.algs4.StdDraw;
import java.util.Comparator;

public class Point implements Comparable<Point> {

    private final int x;
    private final int y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public void draw() {
        StdDraw.point(x, y);
    }

    public void drawTo(Point that) {
        StdDraw.line(this.x, this.y, that.x, that.y);
    }

    public String toString() {
        return "(" + x + ", " + y + ")";
    }

    public int compareTo(Point that) {
        return 0;
    }

    public double slopeTo(Point that) {
        return 0;
    }

    public Comparator<Point> slopeOrder() {
        return null;
    }
}
`,"BruteCollinearPointsTest.java":Zi("BruteCollinearPoints",`
    // A test for an exception looks like this:
    //     @Test(expected = IllegalArgumentException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }
`),"BruteCollinearPoints.java":Xi("BruteCollinearPoints","Looks at every group of four points."),"FastCollinearPointsTest.java":Zi("FastCollinearPoints",""),"FastCollinearPoints.java":Xi("FastCollinearPoints","Sorts the points by slope, once from each point.")}};var tl={task:"puzzle",n:9,title:"8 Puzzle",main:{file:"Solver.java",all:!0,args:"solution",label:"what to print",choices:["solution","moves"],inputs:["puzzle04.txt","puzzle00.txt","puzzle07.txt","puzzle10.txt","puzzle20.txt","puzzle30.txt","puzzle36.txt","puzzle2x2-03.txt","puzzle2x2-unsolvable1.txt","puzzle3x3-unsolvable.txt","puzzle4x4-20.txt"]},read:'Tiles sit in an n-by-n grid with one blank. A move slides a tile into the blank. Get every tile in order, blank last, in the **fewest moves**.\n\n### Board\n\nA board never changes.\n\n| | what it promises |\n|---|---|\n| `new Board(int[][] tiles)` | `tiles[row][col]` is a tile, and 0 is the blank. n is from 2 to 127. |\n| `String toString()` | n on the first line. Then n lines, one for each row, with 0 for the blank. Use `String.format("%2d ", tile)` for each tile. |\n| `int dimension()` | n. |\n| `int hamming()` | How many tiles are in the wrong place. |\n| `int manhattan()` | For each tile, the rows and columns between it and its place. Then the sum. |\n| `boolean isGoal()` | Is every tile in its place? |\n| `boolean equals(Object y)` | The same size, with the same tiles in the same places. False for null, and for something that is not a `Board`. |\n| `Iterable<Board> neighbors()` | Every board that is one move away: 2, 3, or 4 of them, in any order. |\n| `Board twin()` | This board with two tiles exchanged. Any two will do, but not the blank. It gives the same twin each time. |\n\nThe blank is not a tile, so it does not count in either distance. No method takes more time than a few passes over the grid. A board may use as much memory as an n-by-n `int` array and 64 bytes more.\n\n### Solver\n\n| | what it promises |\n|---|---|\n| `new Solver(Board initial)` | Solves the board. An `IllegalArgumentException` if it is null. |\n| `boolean isSolvable()` | Is there a solution? |\n| `int moves()` | The fewest moves, or -1 if there is no solution. |\n| `Iterable<Board> solution()` | The boards of a shortest solution, from the first to the goal, or null if there is none. |\n\n- Use the A* algorithm, with `MinPQ` from `algs4` and the **Manhattan** distance.\n- When the search is done, a `Solver` keeps the solution and little else.\n- A puzzle gets 5 seconds.\n\nYou may use `java.lang`, the usual lists, queues, sets, and maps in `java.util`, and `MinPQ`, `Stack`, `Queue`, `Bag`, `StdIn`, and `StdOut` from `algs4`. `java.util.PriorityQueue` is not allowed.',gates:[{test:"BoardTest",cls:"Board",opens:["Board.java"],testing:`**First, tests for Board.** \`Board.java\` opens when they are good enough.

Your tests run on a correct \`Board\`, where all of them must pass. Then they run on 18 broken ones. Catch at least 12, with at least 8 tests.

1. Draw a 3-by-3 board with a few tiles out of place. Put the blank in the middle.
2. Work out \`hamming\` and \`manhattan\` by hand, tile by tile.
3. Draw all of its neighbors. Then do it again with the blank in a corner.
4. Write one test for each answer, and press **Check my tests**.

Try other sizes too: 2-by-2 and 4-by-4. The starter has a helper that makes a board from a list of numbers.

The neighbors come in any order, and the twin can exchange any two tiles. A test has to accept all of them.`,building:"**Your Board tests are accepted. Write Board.**\n\n1. Copy the array in the constructor, row by row. `tiles.clone()` copies only the outer array.\n2. Find a formula for the row and the column where a tile belongs. Check it on the 1, the last tile, and one in the middle.\n3. Write `equals` in this order: the same object, null, another class, then the tiles.\n4. A private method that returns a copy with two places exchanged helps with `neighbors` and with `twin`."},{test:"SolverTest",cls:"Solver",opens:["Solver.java"],testing:`**Tests for Solver.** There are 14 broken versions. Catch at least 10, with at least 8 tests.

You need boards whose answers you know:

- Start at the goal and slide tiles by hand. After 3 moves that do not go back, the answer is 3.
- Exchange two tiles of a board that can be solved. Now it cannot.
- A board that is already solved takes 0 moves.

For \`solution\`, check the first board, the last board, how many there are, and that each one is a neighbor of the one before. There can be more than one shortest solution, so do not test for one of them.`,building:`**Your Solver tests are accepted. Write Solver.**

1. Write a private class for a search node: the board, the moves so far, the node before it, and its priority. Work out the priority **once**, in the constructor.
2. Take the best node out of the \`MinPQ\`. If it is the goal, stop. If not, add its neighbors.
3. Leave out the board you just came from. The first node does not have one.
4. A board or its twin can be solved, never both. Search both at the same time, one step each.
5. Follow the nodes back from the goal to get the solution.
6. Look at the fields of \`Solver\`. A \`MinPQ\` kept in a field keeps every board in it.`}],starters:{"BoardTest.java":`import static org.junit.Assert.*;

import org.junit.Test;

public class BoardTest {

    // Makes a board from its tiles, row by row: of(1, 2, 3, 0) is 2-by-2.
    private static Board of(int... v) {
        int n = (int) Math.sqrt(v.length);
        int[][] tiles = new int[n][n];
        for (int i = 0; i < v.length; i++) {
            tiles[i / n][i % n] = v[i];
        }
        return new Board(tiles);
    }

    @Test
    public void theGoalIsTheGoal() {
        Board b = of(1, 2, 3,
                     4, 5, 6,
                     7, 8, 0);
        assertTrue(b.isGoal());
    }

}
`,"Board.java":`public class Board {

    public Board(int[][] tiles) {

    }

    public String toString() {
        return "";
    }

    public int dimension() {
        return 0;
    }

    public int hamming() {
        return 0;
    }

    public int manhattan() {
        return 0;
    }

    public boolean isGoal() {
        return false;
    }

    public boolean equals(Object y) {
        return false;
    }

    public Iterable<Board> neighbors() {
        return null;
    }

    public Board twin() {
        return null;
    }
}
`,"SolverTest.java":`import static org.junit.Assert.*;

import org.junit.Test;

public class SolverTest {

    // Makes a board from its tiles, row by row: of(1, 2, 3, 0) is 2-by-2.
    private static Board of(int... v) {
        int n = (int) Math.sqrt(v.length);
        int[][] tiles = new int[n][n];
        for (int i = 0; i < v.length; i++) {
            tiles[i / n][i % n] = v[i];
        }
        return new Board(tiles);
    }

    @Test
    public void oneSlideFromTheGoal() {
        Solver s = new Solver(of(1, 2, 3,
                                 4, 5, 6,
                                 7, 0, 8));
        assertEquals(1, s.moves());
    }

}
`,"Solver.java":`import edu.princeton.cs.algs4.MinPQ;

public class Solver {

    // Finds a shortest solution with the A* algorithm.
    public Solver(Board initial) {

    }

    public boolean isSolvable() {
        return false;
    }

    public int moves() {
        return -1;
    }

    public Iterable<Board> solution() {
        return null;
    }
}
`}};var nl=(e,t,n="")=>`import edu.princeton.cs.algs4.Point2D;
import edu.princeton.cs.algs4.RectHV;
${n}
// ${t}
public class ${e} {

    public ${e}() {

    }

    public boolean isEmpty() {
        return true;
    }

    public int size() {
        return 0;
    }

    public void insert(Point2D p) {

    }

    public boolean contains(Point2D p) {
        return false;
    }

    public void draw() {

    }

    public Iterable<Point2D> range(RectHV rect) {
        return null;
    }

    public Point2D nearest(Point2D p) {
        return null;
    }
}
`,sl=(e,t)=>`import static org.junit.Assert.*;

import edu.princeton.cs.algs4.Point2D;
import edu.princeton.cs.algs4.RectHV;
import java.util.HashSet;
import java.util.Set;
import org.junit.Test;

public class ${e}Test {

    @Test
    public void onePoint() {
        ${e} s = new ${e}();
        s.insert(new Point2D(0.5, 0.5));
        assertEquals(1, s.size());
        assertTrue(s.contains(new Point2D(0.5, 0.5)));
    }
${t}
}
`,al={task:"kdtree",n:10,title:"KD Trees",main:{file:"KdTree.java",all:!0,args:"0.81 0.30",label:"x and y",inputs:["circle10.txt","circle4.txt","circle100.txt","horizontal8.txt","vertical7.txt","input10K.txt"]},read:"Keep a set of points in the unit square, and answer two questions about it. Which points are in this rectangle? Which point is nearest to this one?\n\n### PointSET and KdTree\n\nBoth classes promise the same things. They work in different ways.\n\n| | what it promises |\n|---|---|\n| `new PointSET()`, `new KdTree()` | A set with no points. |\n| `boolean isEmpty()`, `int size()` | Is it empty? How many points are in it? |\n| `void insert(Point2D p)` | Adds the point. Nothing happens if it is there already. |\n| `boolean contains(Point2D p)` | Is the point in the set? |\n| `void draw()` | Draws every point. The hidden tests do not check this one. |\n| `Iterable<Point2D> range(RectHV rect)` | Every point in the rectangle or on its edge, in any order. If there are none, a list with nothing in it. |\n| `Point2D nearest(Point2D p)` | A point in the set that is as near as any other. Null if the set has no points. |\n\n- An `IllegalArgumentException` when an argument is null.\n- Every x and y is from 0 to 1.\n\n### PointSET: the slow one\n\nIt keeps the points in a `TreeSet` from `java.util`, or in a `SET` from `algs4`. `insert` and `contains` take logarithmic time. `range` and `nearest` look at every point.\n\n### KdTree: the fast one\n\nA binary search tree that you write. The root compares **x**. Its children compare **y**. Their children compare x again, and so on.\n\n- A smaller coordinate goes left (or down). The same or a larger one goes right (or up).\n- Each node stands for a rectangle. The root has the whole unit square, and its point splits that in two for its children.\n- `range` skips a node when the query rectangle does not touch the node's rectangle.\n- `nearest` goes first to the side of the splitting line where the query is. It skips a node when the node's rectangle is farther away than the best point so far.\n\nWith n points it uses at most 312n + 192 bytes, with the points and rectangles in it.\n\n### The tools\n\n`Point2D` and `RectHV` come from `algs4`.\n\n| | |\n|---|---|\n| `p.x()`, `p.y()`, `p.equals(q)` | |\n| `p.distanceSquaredTo(q)` | Compare squared distances. There is no need for a square root. |\n| `new RectHV(xmin, ymin, xmax, ymax)` | Mind the order. |\n| `r.contains(p)`, `r.intersects(s)` | Edges and corners count. |\n| `r.distanceSquaredTo(p)` | 0 when the point is inside. |\n\nYou may also use the usual lists, stacks, and queues.",gates:[{test:"PointSETTest",cls:"PointSET",opens:["PointSET.java"],testing:"**First, tests for PointSET.** `PointSET.java` opens when they are good enough.\n\nYour tests run on a correct `PointSET`, where all of them must pass. Then they run on 14 broken ones. Catch at least 10, with at least 8 tests.\n\n1. Draw the unit square with five points in it.\n2. Draw a rectangle. Which points are inside? Try one that has a point exactly on its edge, and one with no points.\n3. Pick a query point, and measure to find the nearest.\n4. Then think about a set with no points, a point added twice, and null.\n\nThe points of `range` come in any order. Put them in a `HashSet` before you compare. When two points are equally near, `nearest` can return either one.",building:"**Your PointSET tests are accepted. Write PointSET.**\n\n1. A `TreeSet` does most of the work. `Point2D` already knows how to compare itself.\n2. `range` and `nearest` are one loop each.\n3. Keep this class. It gives you right answers to compare `KdTree` with."},{test:"KdTreeTest",cls:"KdTree",opens:["KdTree.java"],testing:`**Tests for KdTree.** There are 18 broken versions. Catch at least 12, with at least 8 tests.

Your tests for the other class work here too. Copy inside the editor is allowed, so bring them over and change the name. Then add what is new:

- Draw the tree for five points, with the line through each one.
- Put a point exactly on a splitting line: the same x as the root, or the same y as a child.
- Find a query whose nearest point is on the **other** side of a splitting line.
- Put the same random points in a \`PointSET\` and a \`KdTree\`. Ask both the same questions, and check that they agree. A correct \`PointSET\` is there for your tests.`,building:"**Your KdTree tests are accepted. Write KdTree.**\n\n1. Make a private static class for a node: the point, its rectangle, and two children.\n2. Write `insert` and `contains`. A method that also takes the level, or a `boolean` that switches, keeps track of x and y.\n3. Work out each new rectangle from the parent's. Check three levels by hand.\n4. Write `range`. Then write `nearest`, and carry the best point so far with you.\n5. The order matters in `nearest`. Going to the closer side first makes it possible to skip most of the other.\n6. **Run main** asks both classes about the same point."}],starters:{"PointSETTest.java":sl("PointSET",`
    // The points of range, in a set, so that the order does not matter:
    private static Set<Point2D> pointsIn(PointSET s, double xmin, double ymin, double xmax, double ymax) {
        Set<Point2D> found = new HashSet<>();
        for (Point2D p : s.range(new RectHV(xmin, ymin, xmax, ymax))) {
            found.add(p);
        }
        return found;
    }

    // A test for an exception looks like this:
    //     @Test(expected = IllegalArgumentException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }
`),"PointSET.java":nl("PointSET","Looks at every point.",`import java.util.TreeSet;
`),"KdTreeTest.java":sl("KdTree",""),"KdTree.java":nl("KdTree","A search tree that takes turns between x and y.")}};var Qr=[["lg","lg n"],["n","n"],["nlg","n lg n"],["n15","n\u221An"],["n2","n\xB2"],["n2lg","n\xB2 lg n"],["n3","n\xB3"]],us=["A","B","C","D","E"],Kr={task:"mystery",n:1,lab:!0,title:"Mystery Machines",gates:[],topic:"Doubling tests, growth rates, predictions",score:e=>_h(e),main:{file:"Doubling.java",args:"A",label:"Machine",choices:us},read:`You have five machines, **A** to **E**. You can run a machine. You cannot read its code. Find out how each one grows, then predict what it does at a size it cannot run. Everyone has different machines.

| | what it does |
|---|---|
| \`new Machine("A")\` | Your machine A. |
| \`long limit()\` | The biggest n it can run. |
| \`long run(long n)\` | Runs it at size n. Returns the number of steps it took. Past the limit, it throws an \`IllegalArgumentException\`. |

## The doubling test

Run a machine at n, then at 2n. Divide the second number of steps by the first. That is the **ratio**. Keep doubling n and watch where the ratio settles.

- If the steps grow like n to the power b, the ratio settles near 2 to the power b.
- A lg n in the growth keeps the ratio a little above that. It comes down slowly and never quite gets there.
- Small sizes can mislead. The last ratio is the best one.

Lab 1 is based on section 1.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. Read pages 172 to 178 and 192 to 195.`,part1:"Write three methods in `Doubling.java`.\n\n1. `main` prints a table for one machine. Each row has n, the steps, and the ratio to the row before. Start at n = 16 and double n until the limit. Press **Run main** to see it.\n2. `ratio(m)` returns the steps at the limit of `m`, divided by the steps at half the limit.\n3. `predict(m, n)` returns about how many steps `m` takes at n. Here n is the limit times 1, 2, 4, 8, and so on. Start from the steps at the limit. Multiply by the ratio once for each time n doubles.\n\nPress **Check my program**. It runs `ratio` and `predict` on seven new machines, 16 tests in all. A prediction within 15% is right.\n\nA `long` divided by a `long` drops the decimals.",part2:"Use your program on your own machines. The limit is 16,384 for A to D. For each one, pick how it grows, and predict the steps at **n = 1,048,576**.\n\n**Machine E does not count its steps.** `run` returns 0. Time it with a `Stopwatch` and add the seconds to your table. Its limit is 1,024. It grows like n, n\xB2, or n\xB3, and it needs no prediction. A stopwatch is not exact, so run it more than once.\n\nYou get one answer for each machine. If it is wrong, you see what the machine was, and you get a new one to try.",starters:{"Doubling.java":`import edu.princeton.cs.algs4.StdOut;
import edu.princeton.cs.algs4.Stopwatch;

public class Doubling {

    // The steps at the machine's limit, divided by the steps at half the limit.
    public static double ratio(Machine m) {
        return 0;
    }

    // About how many steps the machine takes at n.
    public static double predict(Machine m, long n) {
        return 0;
    }

    // Prints a table for one machine. args[0] is its name.
    public static void main(String[] args) {
        Machine m = new Machine(args[0]);
        StdOut.println("n        steps");
        StdOut.printf("%6d %10d%n", 16, m.run(16));

        // A Stopwatch starts when you make it:
        //     Stopwatch timer = new Stopwatch();
        //     double seconds = timer.elapsedTime();
    }
}
`}},_h=e=>Math.round((e?.got||0)/16*400)/10+12*Object.keys(e?.done||{}).length;var Sn=e=>`${e}
    steps++;`,At=(e,t)=>`${e}
    ${t}
        steps++;`,Jr=(e,t,n)=>`${e}
    ${t}
        ${n}
            steps++;`,Ct="for (long i = 0; i < n; i++)",qh=[[Sn("for (long i = 0; i < n; i += 2)"),Sn("for (long i = 1; i <= n; i += 3)"),Sn("for (long i = 0; i <= n; i += 4)")],[At(Ct,"for (long j = 0; j <= n; j++)"),At("for (long i = 1; i < n; i++)","for (long j = 0; j < n; j++)"),At("for (long i = 0; i < 2 * n; i++)","for (long j = 0; j < n; j++)")],[At(Ct,"for (long j = i + 1; j < n; j++)"),At(Ct,"for (long j = 0; j <= i; j++)"),At(Ct,"for (long j = i + 2; j < n; j++)")],[Sn(Ct)+`
`+At(Ct,"for (long j = 0; j < 10; j++)"),Sn(Ct)+`
`+At(Ct,"for (long j = 0; j < n; j++)"),Sn(Ct)+`
`+At(Ct,"for (long j = 0; j < i; j++)")],[Sn("for (long i = 1; i <= n; i *= 2)"),Sn("for (long i = n; i > 1; i /= 2)"),Sn("for (long i = 1; i <= 2 * n; i *= 2)")],[At(Ct,"for (long j = 1; j <= n; j *= 2)"),At(Ct,"for (long j = n; j > 1; j /= 2)"),At("for (long i = 0; i <= n; i++)","for (long j = 1; j <= n; j *= 2)")],[At("for (long i = 1; i <= n; i *= 2)","for (long j = 0; j < i; j++)"),At("for (long i = 2; i <= n; i *= 2)","for (long j = 0; j < i; j++)"),At("for (long i = 1; i <= n; i *= 2)","for (long j = 0; j < 2 * i; j++)")],[Jr(Ct,"for (long j = i + 1; j < n; j++)","for (long k = j + 1; k < n; k++)"),Jr(Ct,"for (long j = i; j < n; j++)","for (long k = j; k < n; k++)"),Jr(Ct,"for (long j = 0; j <= i; j++)","for (long k = 0; k < j; k++)")]];function Xr(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t^t>>>15)>>>0}var Ph=(e,t)=>Xr(`${e}/${t}`)%3,rl=e=>qh.map((t,n)=>t[Ph(e,n+1)]),ol={task:"counts",n:2,lab:!0,title:"Count the Steps",gates:[],topic:"Mathematical models, exact counts, order of growth",main:{file:"Counts.java",args:"10",label:"n"},score:e=>5*(e?.got||0)+2.5*(e?.right||0),read:`Here are eight pieces of code. For each one, work out exactly how many times \`steps++\` runs, for any n from 1 up. Your loops can be different from the ones other students have.

## How to count

Take this one:

\`\`\`
for (long i = 0; i < n; i++)
    for (long j = 0; j < 5; j++)
        steps++;
\`\`\`

1. Ask how many times the inside loop runs for **one** value of i. Here it is 5, whatever i is.
2. Add that up over every value of i. Here i takes n values, so the count is 5n.

When the inside loop depends on i, write the counts for i = 0, 1, 2, 3 in a row and look at the sum. These two sums come up a lot:

| Sum | Exactly |
|---|---|
| 1 + 2 + 3 + ... + m | m(m + 1) / 2 |
| 1 + 2 + 4 + ... + 2 to the power k | 2 to the power (k + 1), minus 1 |

Lab 2 is based on section 1.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. Read pages 178 to 188.`,part1:"In `Counts.java`, `loop1(n)` returns the count for loop 1, and so on. **Write a formula. Do not use a loop.** The tests try n as big as 1,152,921,504,606,846,976, and a loop would never finish.\n\n1. Work out the count on paper for n = 1, 2, 3, 4, and 8.\n2. Write the formula. Everything is a `long`. `lg(n)` is there for loops that double or halve.\n3. To test it, type the loop into `main` and press **Run main**. It prints the real count beside yours.\n4. Press **Check my formulas**. There are two tests for each loop: every n from 1 to 200, and very big n.\n\nA `double` and `Math.pow` round big numbers. `1L << k` is 2 to the power k, exactly.",part2:`Pick the order of growth of each loop. Drop the constants and the smaller terms: 3n\xB2 + 5n grows like n\xB2. You see how many of the eight are right, and not which ones.

To check one yourself, find what happens to your formula when n doubles, the way you did in Lab 1.`,starters:{"Counts.java":`import edu.princeton.cs.algs4.StdOut;

public class Counts {

    // The biggest k with 2 to the power k at most n. lg(8) is 3, and lg(15) is 3.
    private static int lg(long n) {
        return 63 - Long.numberOfLeadingZeros(n);
    }

${[1,2,3,4,5,6,7,8].map(e=>`    public static long loop${e}(long n) {
        return 0;
    }
`).join(`
`)}
    // args[0] is n. Type any loop here to see its real count.
    public static void main(String[] args) {
        long n = Long.parseLong(args[0]);
        long steps = 0;

        StdOut.println("real count: " + steps);
        StdOut.println("my formula: " + loop1(n));
    }
}
`}};var _s=`The summary is at the top. The details come after it, in the same order.

| Part | Points | What it checks |
|---|---|---|
| Compilation | 5 | Every file is there and compiles. |
| API | 5 | The public methods are exactly the ones in the assignment, and only the libraries on its list are used. |
| Style | 0 | SpotBugs, PMD, and Checkstyle look for common mistakes. They can be wrong, and they never change the score. |
| Correctness | 60 | The answers are right. |
| Memory | 10 | The objects are not too big. |
| Timing | 20 | The program is fast enough, or makes few enough calls. |

**Compilation and API come first.** If a file is missing or does not compile, or a public method is missing, extra, or misspelled, the score is 0 and no other test runs. Make your own helper methods \`private\`. Fix it and submit again. There is no limit.

**In each part**, the points are shared equally by the tests. If 34 of 41 correctness tests pass, that part is worth 34/41 of 60.

**A correctness test** ends with \`==> passed\` or \`==> FAILED\`. Under a failed one, look for the smallest case. Draw it, work out the answer by hand, and turn it into a test of your own. The report does not say everything, so your own tests have to find the rest.

**A line of memory or timing** starts with \`=> passed\` or \`=> FAILED\`. A number such as \`(2.6x)\` says how many times over the limit it is.

- If that number stays about the same as n grows, the idea is right and something small is wasted.
- If it grows with n, the idea has to change. Look for a loop that should not be there.

**\`Estimated memory\`** is a formula that fits the measurements. An \`R^2\` near 1 means that it fits well.

**Fix correctness first.** Times and counts from a wrong answer may mean nothing.`;var Vn=e=>_s.replace("| Correctness | 60 |","| Correctness | 40 |").replace(/\| Memory \| 10 \|.*\n/,"").replace("| Timing | 20 | The program is fast enough, or makes few enough calls. |",`| Timing | 50 | ${e} |`).replace("If 34 of 41 correctness tests pass, that part is worth 34/41 of 60.","If 12 of 16 correctness tests pass, that part is worth 12/16 of 40.").replace("**A line of memory or timing**","**A line of timing**").replace(/\*\*`Estimated memory`\*\*.*\n\n/,""),il={task:"faster",n:3,label:"Lab 3",title:"Find It Faster",topic:"3-sum, binary search, faster algorithms",main:{file:"HillSearch.java",all:!0,args:"threesum",label:"what to run",choices:["threesum","hill"]},guide:Vn("`weigh` and `get` are not called too often."),read:"Two problems. Each one has a slow answer that is easy to write. Write a faster one. The numbers are inside an object that counts every time you ask it something.\n\n### ThreeSum\n\nCount the groups of three numbers that sum to 0. A `Scale` holds the numbers in order, smallest first, and no number is there twice. You cannot read them. You can ask about three at a time.\n\n| | what it promises |\n|---|---|\n| `new Scale(3, -5, 2)` | A scale with these numbers. It sorts them. For your tests. |\n| `int length()` | How many numbers there are. |\n| `int weigh(int i, int j, int k)` | Adds the numbers at i, j, and k. Returns -1 if the sum is under 0, 0 if it is 0, and 1 if it is over 0. |\n| `long asks()` | How many times `weigh` was called. |\n\n**You write** `public static int count(Scale s)`. It returns how many groups of three different numbers sum to 0. The same three in another order is the same group.\n\n- With n numbers, it calls `weigh` at most **n\xB2 times**.\n- Fewer than three numbers: 0. Null: an `IllegalArgumentException`.\n\n### HillSearch\n\nA `Hill` holds different numbers that rise and then fall, such as 1, 4, 9, 7, 2. It can also only rise, or only fall. Find where a number is.\n\n| | what it promises |\n|---|---|\n| `new Hill(1, 4, 9, 7, 2)` | A hill with these numbers. For your tests. |\n| `int length()` | How many numbers there are, 1 or more. |\n| `int get(int i)` | The number at i. |\n| `long looks()` | How many times `get` was called. |\n\n**You write** `public static int find(Hill h, int x)`. It returns the index of x, or -1 if x is not there.\n\n- With n numbers, it calls `get` at most **6 lg n + 12 times**, with lg n rounded up. That is 72 for 1,000 numbers and 132 for 1,000,000.\n- Null: an `IllegalArgumentException`.\n\nYou may use `java.lang`, `StdIn`, and `StdOut`.\n\nLab 3 is based on section 1.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne: exercises 1.4.15 and 1.4.20. Read pages 189 to 191, and page 47 for binary search.",gates:[{test:"ThreeSumTest",cls:"ThreeSum",opens:["ThreeSum.java"],testing:"**First, tests for ThreeSum.** `ThreeSum.java` opens when they are good enough.\n\nYour tests run on a correct `ThreeSum`, where all of them must pass. Then they run on 13 broken ones. Catch at least 9, with at least 7 tests.\n\n1. Write down a few small sets and count the triples by hand. Start with one triple.\n2. Make sets where the triple uses the smallest number, the largest number, or two numbers next to each other.\n3. Try a set where two triples share a number, and a set with no triples.\n4. Test the speed too. Make 200 numbers in an `int` array, count, and check that `asks()` is at most n\xB2. A correct class may use all n\xB2, so do not ask for less.\n5. Press **Check my tests**.",building:`**Your ThreeSum tests are accepted. Write ThreeSum.**

1. Three loops ask about every group. That is about n\xB3 / 6 calls, and too many.
2. Keep one loop, for the first number. For each one, look for the other two with one pass over the rest.
3. Start the pass with the smallest and the largest of the rest. When the sum is under 0, which one can you give up on? When it is over 0?
4. When the sum is 0, think about what happens to both.

Three loops earn the correctness points and lose the timing points. So does a binary search for the third number: that is n\xB2 lg n.`},{test:"HillSearchTest",cls:"HillSearch",opens:["HillSearch.java"],testing:"**Now, tests for HillSearch.** `HillSearch.java` opens when they are good enough.\n\nYour tests run on a correct `HillSearch`, and then on 14 broken ones. Catch at least 10, with at least 7 tests.\n\n1. Draw a hill with seven numbers. Look for every one of them, one after another.\n2. Look for numbers that are not there: too small, too big, and in between.\n3. Try a hill that only rises, one that only falls, and one with a single number.\n4. Test the speed with 1,000 numbers: `looks()` is at most 72 for one search. Use a new `Hill` for each search, because `looks()` keeps counting.",building:`**Your HillSearch tests are accepted. Write HillSearch.**

1. Find the top first. Look at the middle number and the one after it. They tell you which side the top is on.
2. The part before the top is sorted. Use binary search.
3. The part after the top is sorted the other way. Use binary search with the comparison turned around.
4. Each call to \`get\` counts, so keep a number in a variable when you need it twice.

**Challenge, not graded:** 2 lg n + 4 calls, or 44 for 1,048,576 numbers. Do not look for the top at all. The report says if you got there.

When both sets of tests pass, press **Submit**. **Run main** shows the calls as n grows, with the ratio from Lab 1.`}],starters:{"ThreeSumTest.java":`import static org.junit.Assert.*;

import org.junit.Test;

public class ThreeSumTest {

    @Test
    public void oneTriple() {
        Scale s = new Scale(-3, 1, 2);
        assertEquals(1, ThreeSum.count(s));
    }

    // A test for an exception looks like this:
    //     @Test(expected = IllegalArgumentException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }

}
`,"ThreeSum.java":`public class ThreeSum {

    public static int count(Scale s) {
        return 0;
    }
}
`,"HillSearchTest.java":`import static org.junit.Assert.*;

import org.junit.Test;

public class HillSearchTest {

    @Test
    public void theTop() {
        Hill h = new Hill(1, 4, 9, 7, 2);
        assertEquals(2, HillSearch.find(h, 9));
    }

}
`,"HillSearch.java":`public class HillSearch {

    public static int find(Hill h, int x) {
        return -1;
    }
}
`}};var ll={task:"eggs",n:4,label:"Lab 4",title:"The Egg Drop",topic:"Worst case, and the best that is possible",main:{file:"TwoEggs.java",all:!0,args:"many",label:"what to run",choices:["many","two"]},guide:Vn("`drop` is not called too often, for any floor."),read:"A tower has floors 1 to n. An egg breaks when you drop it from some floor, and from every floor above that one. Below it, eggs never break, and you can use them again. Find the lowest floor that breaks an egg, with as few drops as you can.\n\nThe top floor always breaks an egg, so the answer is from 1 to n.\n\n| | what it promises |\n|---|---|\n| `new Tower(int floors, int eggs, int breaks)` | A tower where eggs break from floor `breaks`. For your tests. |\n| `int floors()` | n. |\n| `int eggs()` | How many eggs are left. |\n| `boolean drop(int floor)` | Drops an egg. Did it break? With no eggs left, it throws an `IllegalStateException`. |\n| `long drops()` | How many times `drop` was called. |\n\n**You write** two classes. Each one has `public static int find(Tower t)`, which returns the lowest floor that breaks an egg.\n\n| | Eggs | Most drops for n floors | For 1,000 floors |\n|---|---|---|---|\n| `ManyEggs` | 50 or more | **2 lg n + 2**, with lg n rounded up | 22 |\n| `TwoEggs` | 2 | **3\u221An**, with \u221An rounded up | 96 |\n\n- The limit is for the **worst** floor, not for the average one.\n- Null: an `IllegalArgumentException`.\n- In `ManyEggs`, n can be as big as the biggest `int`. In `TwoEggs`, it can be 1,000,000.\n\nYou may use `java.lang`, `StdIn`, and `StdOut`.\n\n### What nobody can beat\n\nA drop has two answers: it breaks, or it does not. Two drops have at most 4 results, and k drops have at most 2 to the power k. Each of the n floors needs a result of its own, so k has to be at least lg n. No method can promise less, however clever it is. This is a **lower bound**. The report shows it beside your count.\n\nWith two eggs there are fewer results, because the second broken egg ends it.\n\nLab 4 is based on section 1.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne: exercises 1.4.24 and 1.4.25. Read pages 189 to 191 again, and page 47 for binary search.",gates:[{test:"ManyEggsTest",cls:"ManyEggs",opens:["ManyEggs.java"],testing:`**First, tests for ManyEggs.** \`ManyEggs.java\` opens when they are good enough.

Your tests run on a correct \`ManyEggs\`, where all of them must pass. Then they run on 11 broken ones. Catch at least 8, with at least 6 tests.

1. Make a tower with 10 floors, and try it with every floor as the answer. One loop does it.
2. Test the lowest floor and the top floor by themselves.
3. Try a tower with one floor, and one with more than 100.
4. Test the drops. For 1,000 floors, \`drops()\` is at most 22, whatever the answer is. A correct class may use all 22, so do not ask for less.
5. Press **Check my tests**.`,building:`**Your ManyEggs tests are accepted. Write ManyEggs.**

1. Keep two floors: the lowest one that could be the answer, and the highest.
2. Drop from the middle. If the egg breaks, that floor could still be the answer. If not, it cannot be.
3. Stop when the two floors are the same.
4. For very tall towers, the sum of two floors does not fit in an \`int\`.

**Challenge, not graded:** at most 2 lg F + 2 drops when eggs break from floor F, however tall the tower is. For floor 3 of a billion, that is 6. Start at the bottom.`},{test:"TwoEggsTest",cls:"TwoEggs",opens:["TwoEggs.java"],testing:`**Now, tests for TwoEggs.** \`TwoEggs.java\` opens when they are good enough.

Your tests run on a correct \`TwoEggs\`, and then on 12 broken ones. Catch at least 9, with at least 6 tests.

1. Every tower in these tests has two eggs: \`new Tower(30, 2, 7)\`.
2. Try every floor of a tower with 30 floors. Its height is not a square number, and that matters.
3. Test the top floor, the lowest floor, one floor, and more than 100 floors.
4. Test the drops for every floor of a tower with 100. The limit is 30.`,building:`**Your TwoEggs tests are accepted. Write TwoEggs.**

1. When one egg is left, there is only one safe way to go on. What is it?
2. So the first egg has to leave a small part of the tower for the second one. Drop the first egg every s floors, going up.
3. In the worst case, how many drops does each egg take? Pick the s that makes the sum small.
4. Look at the last part of the tower. It can be shorter than the others.

**Two challenges, not graded.** No class can do both.

- For 10,000 floors, never need more than 141 drops. No method can promise less. Make each step one floor smaller than the one before.
- Take at most 3\u221AF + 2 drops when eggs break from floor F. Make the steps grow.

When both sets of tests pass, press **Submit**. **Run main** shows the drops as the tower grows.`}],starters:{"ManyEggsTest.java":`import static org.junit.Assert.*;

import org.junit.Test;

public class ManyEggsTest {

    @Test
    public void floorSevenOfTen() {
        Tower t = new Tower(10, 50, 7);
        assertEquals(7, ManyEggs.find(t));
    }

    // A test for an exception looks like this:
    //     @Test(expected = IllegalArgumentException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }

}
`,"ManyEggs.java":`public class ManyEggs {

    public static int find(Tower t) {
        return 1;
    }
}
`,"TwoEggsTest.java":`import static org.junit.Assert.*;

import org.junit.Test;

public class TwoEggsTest {

    @Test
    public void floorSevenOfTen() {
        Tower t = new Tower(10, 2, 7);
        assertEquals(7, TwoEggs.find(t));
    }

}
`,"TwoEggs.java":`public class TwoEggs {

    public static int find(Tower t) {
        return 1;
    }
}
`}};var ra="sorts",Zr=e=>`Based on section 2.1 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages ${e}.`,aa=(e,t)=>`import static org.junit.Assert.*;

import org.junit.Test;

public class ${e}Test {

${t}
    // A test for an exception looks like this:
    //     @Test(expected = IllegalArgumentException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }

}
`,eo=[["selection","selection sort"],["insertion","insertion sort"],["bubble","bubble sort"],["shell","shellsort"]],An={task:"sorts",n:6,unit:ra,lab:!0,title:"Mystery Sorts",gates:[],topic:"How four sorts behave on different rows",main:{file:"Compare.java",args:"A",label:"Sort",choices:["A","B","C","D","E"]},score:e=>Math.round((e?.got||0)/16*400)/10+12*Object.keys(e?.done||{}).length,read:`A sort puts items in order. There are many ways to do it, and they do very different amounts of work. In this lab you learn how four of them work, and then you tell them apart without seeing their code.

## What gets counted

Nearly every sort does two things: it **compares** two items, and it **swaps** two items. Those counts say more than a stopwatch does, because they are the same on every computer.

## Selection sort

Find the smallest item and swap it into the first place. Find the smallest of the rest and swap it into the second place. Go on to the end. Step through it:

[[fig selection]]

Try it on a row that is in order. It does all of the compares again. It cannot know that the row was in order.

[[ask How many compares does it take for 8 items, whatever the row is? || 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28. For n items it is n(n - 1) / 2.]]

## Insertion sort

Go from left to right. Each item moves left, past every item that is bigger, and then stops. This is how most people sort cards in their hand.

[[fig insertion]]

Now try the row that is in order, and the one in reverse. The work depends on the row.

[[ask What does insertion sort do with a row of 8 that is in order? || 7 compares and no swaps. Each item is compared once, with the one before it, and stays.]]

## Bubble sort

Go through the row and swap any two neighbors that are the wrong way around. Do that again until a pass has no swaps.

[[fig bubble]]

After the first pass the biggest item is at the end. A row that is in order takes one pass.

## Shellsort

First compare items that are far apart, so that items can take big jumps. Then use smaller and smaller steps. The last step is 1, and by then the row is nearly in order. Lab 8 is about this one.

[[fig shell]]

## Telling them apart

Each sort is quick on some rows and slow on others. A good test is a row where two sorts do **different** amounts of work.

[[ask A sort takes 999 compares for 1,000 items in order. Which sorts could it be? || Insertion sort or bubble sort. Selection sort takes 499,500 there, and shellsort about 4,800. You need another row to tell the first two apart.]]

${Zr("244 to 262")} Bubble sort is not in the book.`,part1:'Write `Compare.java`.\n\n| | what it returns |\n|---|---|\n| `sorted(n)` | 1, 2, 3, ..., n |\n| `reversed(n)` | n, ..., 3, 2, 1 |\n| `random(n)` | The numbers from 1 to n, mixed up. A new order each time. |\n| `nearlySorted(n)` | The numbers from 1 to n, with a few neighbors swapped. At least 1 pair is out of order, and at most n pairs. |\n| `name(s)` | `"selection"`, `"insertion"`, `"bubble"`, or `"shell"` |\n\nA `Sorter` sorts a copy of your array and tells you what it cost:\n\n| | what it does |\n|---|---|\n| `new Sorter("A")` | Your sort A. |\n| `long compares(int[] a)` | Sorts a copy of a. Returns the number of compares. |\n| `long swaps(int[] a)` | The same, and returns the number of swaps. |\n\nAn array can have at most 5,000 numbers.\n\n1. Write the four arrays. `StdRandom.shuffle(a)` mixes an array up.\n2. In `main`, print the compares and swaps for each array. Press **Run main** and look at your five sorts.\n3. Decide which numbers tell the sorts apart, and write `name`.\n4. Press **Check my program**. It has eight tests for your arrays, and eight sorts to name.',part2:`Say which sort each one is. Then predict: how many compares does it take for **1,000,000 numbers that are in order already**? That is far more than it can run here, so use a formula, or a doubling test as in Lab 1.

At the start, one of the four kinds is there twice. For shellsort, a prediction within a factor of 2 is right, because its count goes up in jumps. For the others it has to be within 5%.

You get one answer for each. If it is wrong, you see what it was, and you get a different one to try.`,starters:{"Compare.java":`import edu.princeton.cs.algs4.StdOut;
import edu.princeton.cs.algs4.StdRandom;

public class Compare {

    // 1, 2, 3, ..., n
    public static int[] sorted(int n) {
        return new int[n];
    }

    // n, ..., 3, 2, 1
    public static int[] reversed(int n) {
        return new int[n];
    }

    // The numbers from 1 to n, mixed up.
    public static int[] random(int n) {
        return new int[n];
    }

    // The numbers from 1 to n, with a few neighbors swapped.
    public static int[] nearlySorted(int n) {
        return new int[n];
    }

    // "selection", "insertion", "bubble", or "shell"
    public static String name(Sorter s) {
        return "";
    }

    // Prints a table for one sort. args[0] is its name, A to E.
    public static void main(String[] args) {
        Sorter s = new Sorter(args[0]);
        int[] a = sorted(1000);
        StdOut.println("in order: " + s.compares(a) + " compares, " + s.swaps(a) + " swaps");
    }
}
`}},cl='A `Row` holds the items. You cannot read them. You can compare two and swap two, and it counts both.\n\n| | what it does |\n|---|---|\n| `new Row(3, 1, 2)`, `Row.of("SORT")` | A row of numbers, or of letters. For your tests. An `int` array works too. |\n| `int length()` | How many items there are. |\n| `boolean less(int i, int j)` | Is the item at i smaller than the item at j? |\n| `void swap(int i, int j)` | Swaps the items at i and j. |\n| `long compares()`, `long swaps()` | The counts so far. |\n| `boolean isSorted()` | Is it in order? Free, and only for your tests. |\n| `String toString()` | What is in it, such as `ORST` or `[1, 2, 3]`. Only for your tests. |',dl={task:"twosorts",n:7,unit:ra,label:"Lab 7",title:"Two Sorts",topic:"Selection sort, insertion sort, and counting what they do",main:{file:"Insertion.java",all:!0,args:"selection",label:"which sort",choices:["selection","insertion"]},guide:Vn("There are no more compares and swaps than the page allows."),teach:`### Selection sort

[[fig selection]]

Once a place is filled, that item never moves again. So each pass looks only at the rest.

- **Compares:** n - 1 in the first pass, then n - 2, and so on. That is always n(n - 1) / 2.
- **Swaps:** one for each pass, so at most n. No other simple sort moves items so little.

[[ask When would that matter? || When moving an item costs far more than looking at it. Think of crates in a warehouse: reading the labels is quick, and moving a crate is not.]]

### Insertion sort

[[fig insertion]]

The items on the left are in order, and their places are not final. A smaller item can still push in.

An **inversion** is a pair of items that are the wrong way around. In 3, 1, 2 there are two: 3 and 1, and 3 and 2. Each swap of two neighbors fixes exactly one inversion. So:

- **Swaps:** exactly the number of inversions.
- **Compares:** at most the number of inversions, plus n - 1. Each item has at most one compare that says stop.

A mixed up row has about n\xB2 / 4 inversions. A row that is nearly in order has only a few, and then insertion sort is very fast.

[[ask How many inversions are in 4, 3, 2, 1? || Every pair is the wrong way around, so 3 + 2 + 1 = 6.]]

### Items that are equal

Two equal items are not the wrong way around. Insertion sort leaves them alone, so they keep their order. A sort that does that is called **stable**. Selection sort is not: its long swaps can carry an item past an equal one.

${Zr("244 to 257")}`,read:`${cl}

**You write** \`public static void sort(Row r)\` in two classes. It puts the row in order, smallest first.

| | Most compares | Most swaps |
|---|---|---|
| \`Selection\` | n(n - 1) / 2 | n |
| \`Insertion\` | inversions + n - 1 | inversions |

A row can be empty. Null is an \`IllegalArgumentException\`. You may use \`java.lang\`, \`StdIn\`, and \`StdOut\`.`,gates:[{test:"SelectionTest",cls:"Selection",opens:["Selection.java"],testing:"**First, tests for Selection.** `Selection.java` opens when they are good enough.\n\nYour tests run on a correct `Selection`, where all of them must pass. Then they run on 10 broken ones. Catch at least 7, with at least 6 tests.\n\n1. Sort a few short rows. Put the smallest item first in one, last in another, and in the middle.\n2. Try a row where the first item is already in its place and the others are not.\n3. Try no items, one item, and more than 50. A loop can fill an `int` array.\n4. Test the counts for a row of 80: `compares()` and `swaps()`. A correct class may use all n swaps.\n5. Press **Check my tests**.",building:`**Your Selection tests are accepted. Write Selection.**

1. One loop for the place you are filling. Inside it, one loop that finds the smallest of the rest.
2. Keep the **index** of the smallest, not the item. You cannot read the item.
3. Swap once, after the inside loop has ended.`},{test:"InsertionTest",cls:"Insertion",opens:["Insertion.java"],testing:`**Now, tests for Insertion.** \`Insertion.java\` opens when they are good enough.

Your tests run on a correct \`Insertion\`, and then on 10 broken ones. Catch at least 7, with at least 6 tests.

1. Use the rows from your Selection tests again.
2. Sort a row in reverse order, where every item has to move a long way.
3. A row of 80 that is in order takes at most 79 compares.
4. How many swaps for 4, 4, 4, 4? Work it out first.`,building:`**Your Insertion tests are accepted. Write Insertion.**

1. One loop for the next item. Inside it, one loop that moves the item left.
2. The inside loop stops in two cases: the item is at the front, or the one before it is not bigger. Check for the front first.
3. Compare the same two places that you swap.

When both sets of tests pass, press **Submit**. **Run main** shows the counts for four kinds of rows. Compare the two sorts on a row that is nearly in order.`}],starters:{"SelectionTest.java":aa("Selection",`    @Test
    public void aWord() {
        Row r = Row.of("SORT");
        Selection.sort(r);
        assertEquals("ORST", r.toString());
    }
`),"Selection.java":`public class Selection {

    public static void sort(Row r) {

    }
}
`,"InsertionTest.java":aa("Insertion",`    @Test
    public void aWord() {
        Row r = Row.of("SORT");
        Insertion.sort(r);
        assertEquals("ORST", r.toString());
    }
`),"Insertion.java":`public class Insertion {

    public static void sort(Row r) {

    }
}
`}},hl={task:"shell",n:8,unit:ra,label:"Lab 8",title:"Shellsort",topic:"Big steps first, and why the steps matter",main:{file:"Shell.java",args:"shell",label:"what to run",choices:["shell","slow"],all:!0},guide:Vn("`Shell` stays under 2n\u221An compares, and your slow row is slow enough."),teach:`Insertion sort is slow for one reason: an item moves only one place at a time. If the smallest item is at the far end, it takes n - 1 swaps to bring it home.

### h-sorting

Pick a step h. Run insertion sort on items that are h apart: compare the item at i with the one at i - h, and jump. Afterwards the row is **h-sorted**: each item is at least as big as the one h places before it.

A row that is 4-sorted is not in order yet. But no item is far from its place, and that is where insertion sort is fast.

### Shellsort

h-sort with a big step, then a smaller one, and so on. The last step is **1**, which is plain insertion sort, so the row always ends in order.

[[fig shell]]

[[ask What would go wrong without the pass with step 1? || The row would be 4-sorted and not in order. Neighbors would never have been compared.]]

### Which steps?

The usual ones are 1, 4, 13, 40, 121, ... Each is 3 times the one before, plus 1. Start with one that is about a third of n, and divide by 3 each time.

| n, mixed up | Insertion sort | Shellsort with those steps |
|---|---|---|
| 1,000 | about 250,000 | about 14,000 |
| 100,000 | about 2,500,000,000 | about 4,000,000 |

Nobody knows a formula for the average number of compares, and nobody knows the best steps.

### Bad steps

1, 2, 4, 8, 16, ... looks just as good. On a mixed up row it is fine. On some rows it is terrible, and the second half of this lab is to find one.

${Zr("258 to 262")}`,read:`${cl}

**You write** two classes.

\`Shell\` has \`public static void sort(Row r)\`. It puts the row in order.

- With n items, it makes at most **2n\u221An compares**, on every row in the tests. That is 63,245 for 1,000 items.
- A row can be empty. Null is an \`IllegalArgumentException\`.

\`SlowInput\` has \`public static int[] make(int n)\`. It returns the numbers from 1 to n, each one once, in an order that is as bad as you can find for a shellsort with the steps ..., 16, 8, 4, 2, 1.

- That sort has to make at least **n\xB2 / 16 compares** on your row. For 1,000 numbers that is 62,500. On a mixed up row it makes about 25,000.

You may use \`java.lang\`, \`StdIn\`, and \`StdOut\`.`,gates:[{test:"ShellTest",cls:"Shell",opens:["Shell.java","SlowInput.java"],testing:"**First, tests for Shell.** `Shell.java` and `SlowInput.java` open when they are good enough.\n\nYour tests run on a correct `Shell`, where all of them must pass. Then they run on 10 broken ones. Catch at least 7, with at least 6 tests.\n\n1. Your tests from Lab 7 are a good start: short rows, a word, no items, one item, null.\n2. Put the smallest item last, and the biggest first.\n3. Sort more than 100 items.\n4. Sort 1,000 items in reverse order. `compares()` is at most 63,245. A correct class may use all of them.\n5. One broken version has bad steps. It passes on most rows. Leave that one for later if you like.",building:`**Your tests are accepted. Write Shell and SlowInput.**

1. Start from insertion sort. Every 1 that means "the one before" becomes h.
2. Put a loop around it for the steps. Find the first h by going up: 1, 4, 13, ..., while h is less than n / 3. Then go down with h / 3.
3. The inside loop has to stop before it runs off the front. With step h, where is that?

**Then, the slow row.**

1. Take the steps 8, 4, 2, 1. Write down which places are compared with place 0. Then which are compared with place 1.
2. Which two kinds of places are never compared until the last step?
3. Fill those two kinds so that the last step has as much work as possible.
4. **Run main** with \`slow\` shows your row for 16, and the compares as n grows.

Press **Submit** when both are done.`}],starters:{"ShellTest.java":aa("Shell",`    @Test
    public void aWord() {
        Row r = Row.of("SORT");
        Shell.sort(r);
        assertEquals("ORST", r.toString());
    }
`),"Shell.java":`public class Shell {

    public static void sort(Row r) {

    }
}
`,"SlowInput.java":`public class SlowInput {

    // The numbers from 1 to n, in an order that is slow for the steps ..., 8, 4, 2, 1.
    public static int[] make(int n) {
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = i + 1;
        }
        return a;
    }
}
`}},ul={task:"shuffle",n:9,unit:ra,label:"Lab 9",title:"A Fair Shuffle",topic:"Randomness, and how to test it",main:{file:"Shuffle.java",args:"3",label:"How many cards",choices:["2","3","4"]},guide:Vn("Shuffling a big array takes at most 2 seconds.").replace("| Correctness | 40 | The answers are right. |","| Correctness | 70 | Nothing is lost, and every order has the same chance. |").replace("| Timing | 50 |","| Timing | 20 |").replace("12 of 16 correctness tests pass, that part is worth 12/16 of 40","8 of 10 correctness tests pass, that part is worth 8/10 of 70"),teach:`A shuffle is **fair** when every order has the same chance. Three cards have 3 x 2 x 1 = 6 orders, so each one should come up 1 time in 6. Four cards have 24.

### A fair way

Go from left to right. Each card picks a place among the cards up to and including itself, all with the same chance, and swaps with the card there.

[[fig shuffle]]

Count the ways for three cards. The second card has 2 choices and the third has 3. That is 2 x 3 = 6 ways, and each gives a different one of the 6 orders. So it is fair.

### A way that looks fair

Let every card pick from **all** of the places. For three cards that is 3 x 3 x 3 = 27 ways, and they have to be shared among 6 orders. 27 cannot be divided by 6, so some orders get more than others:

| Order | 1 2 3 | 1 3 2 | 2 1 3 | 2 3 1 | 3 1 2 | 3 2 1 |
|---|---|---|---|---|---|---|
| Ways out of 27 | 4 | 5 | 5 | 5 | 4 | 4 |

Real programs have had this bug, and it is hard to see. Nothing crashes, and the cards look mixed.

[[ask Another shuffle lets each card pick a place before itself, and never its own. What can never happen? || No card can end up where it started. For two cards, the only order that ever comes up is 2 1.]]

### Testing something random

One shuffle tells you nothing. Shuffle many times and count.

Shuffle three cards 60,000 times. Each order should come up about 10,000 times, and never exactly. How far off is normal? A good rule: about **3 times the square root of the number you expect** covers nearly everything. The square root of 10,000 is 100, so 9,700 to 10,300 is normal. You check six orders, and the tests run five times, so give it more room: 6 times the square root is safe.

| | Expected | With that room | The bug above |
|---|---|---|---|
| 60,000 shuffles | 10,000 | 9,400 to 10,600 | about 8,900 and 11,100 |
| 600 shuffles | 100 | 40 to 160 | about 89 and 111 |

[[ask Why are 600 shuffles not enough? || The bug moves the counts by about 11 out of 100, and luck alone moves them more than that. With 60,000, the bug moves them by about 1,100, and luck by only a few hundred.]]

Based on exercises 1.1.36 and 1.1.37 of *Algorithms*, by Robert Sedgewick and Kevin Wayne, and the shuffling lecture that goes with section 2.1. A fair shuffle is on page 32.`,read:"**You write** `public static void shuffle(int[] a)` in `Shuffle`. It puts the numbers in a random order.\n\n- Every order has the same chance.\n- Every number is still there. An array with no numbers or one number stays the way it is.\n- 2,000,000 numbers take at most 2 seconds.\n- Null is an `IllegalArgumentException`.\n\n`StdRandom.uniform(n)` gives a random number from 0 to n - 1. You may use `java.lang`, `java.util.Random`, `StdRandom`, and `StdOut`. Calling `StdRandom.shuffle` is not the idea.",gates:[{test:"ShuffleTest",cls:"Shuffle",opens:["Shuffle.java"],testing:`**First, tests for Shuffle.** \`Shuffle.java\` opens when they are good enough.

Your tests run five times on a fair shuffle, and all of them must pass every time. Then they run on 12 broken ones. Catch at least 9, with at least 6 tests.

1. Shuffle an array, sort it with \`java.util.Arrays.sort\`, and check that every number is there.
2. Shuffle two cards 10,000 times. How often are they in order? Allow some room.
3. Shuffle three cards 60,000 times. Count all 6 orders. One way: turn the order 2, 3, 1 into the number 231, and use it as an index into an array of counts.
4. Take one card out of ten. Where does it land? Each place should be about as likely.
5. Test no cards, one card, and null.

If the page says that a test depends on luck, shuffle more times or allow more room.`,building:`**Your tests are accepted. Write Shuffle.**

1. One loop, from left to right.
2. For the card at i, how many places can it pick from? Check your answer with i = 0 and i = 1.
3. Swap the two numbers. Do not lose one.
4. **Run main** shuffles thousands of times and shows how often each order comes up. Press **Submit** when your tests pass.

Taking numbers out of an \`ArrayList\` one at a time is fair too, and too slow. Each \`remove\` moves everything after it.`}],starters:{"ShuffleTest.java":aa("Shuffle",`    @Test
    public void nothingIsLost() {
        int[] a = { 1, 2, 3, 4, 5 };
        Shuffle.shuffle(a);
        java.util.Arrays.sort(a);
        assertArrayEquals(new int[] { 1, 2, 3, 4, 5 }, a);
    }
`),"Shuffle.java":`import edu.princeton.cs.algs4.StdRandom;

public class Shuffle {

    public static void shuffle(int[] a) {

    }
}
`}},pl={task:"atwork",n:10,unit:ra,label:"Lab 10",title:"Sorting at Work",topic:"Three colors in one pass, and the convex hull",main:{file:"Hull.java",all:!0,args:"flag",label:"what to run",choices:["flag","hull"]},guide:Vn("`Flag` looks once and swaps at most n times. `Hull` takes at most 3 seconds for each board."),teach:`### Three colors

A row has stripes in three colors: 0, 1, and 2. Put them in order. Any sort can do it. With only three colors, one pass is enough.

Keep three markers, **low**, **i**, and **high**. They split the row into four parts:

| Before low | From low to i - 1 | From i to high | After high |
|---|---|---|---|
| all 0 | all 1 | not looked at yet | all 2 |

Look at the stripe at i, and keep that table true:

[[fig flag]]

[[ask After a swap with high, why does i stay? || The stripe that came back from high has not been looked at. It could be any color.]]

This is called the Dutch national flag problem. The same idea makes quicksort fast when many items are equal.

### The convex hull

Put pins in a board and stretch a rubber band around all of them. The pins that the band bends at are the corners of the **convex hull**.

**Turning.** Walk from a to b to c. Do you turn left, turn right, or go straight on?

[[fig turn]]

This number says which:

(bx - ax)(cy - ay) - (by - ay)(cx - ax)

It is over 0 for a left turn, under 0 for a right turn, and 0 for a straight line. No angles, no division, and no rounding.

[[ask Work it out for a = (0, 0), b = (4, 0), c = (4, 4). || 4 x 4 - 0 x 4 = 16. That is over 0, so it is a left turn.]]

**The Graham scan.** Walk around the hull counterclockwise and you only ever turn left. So:

1. Start at the lowest pin.
2. Sort the others by their angle from it.
3. Go through them in that order. While the last two corners and the next pin do not make a left turn, take the last corner off. Then put the next pin on.

[[fig hull]]

Sorting is most of the work. After that, each pin is put on once and taken off at most once.

[[ask A pin was taken off. Can it be a corner after all? || No. It is inside, or on an edge between two other pins.]]

The convex hull is in the lectures for *Algorithms*, by Robert Sedgewick and Kevin Wayne, and not in this section of the book. Three-way partitioning is on page 298.`,read:"### Flag\n\n| | what it does |\n|---|---|\n| `new Stripes(2, 0, 1)` | A row of stripes. For your tests. |\n| `int length()` | How many there are. |\n| `int color(int i)` | The color at i: 0, 1, or 2. |\n| `void swap(int i, int j)` | Swaps two stripes. |\n| `long looks()`, `long swaps()` | How often `color` and `swap` were called. |\n| `boolean isSorted()` | Is it in order? Only for your tests. |\n\n**You write** `public static void sort(Stripes s)`. With n stripes, it calls `color` at most **n times** and `swap` at most **n times**. Null is an `IllegalArgumentException`.\n\n### Hull\n\nA `Pin` has `x()` and `y()`, whole numbers from -1,000,000 to 1,000,000. `new Pin(3, 4)` makes one. Two pins at the same place are `equals`.\n\n**You write** two methods.\n\n| | what it returns |\n|---|---|\n| `public static int turn(Pin a, Pin b, Pin c)` | 1 for a left turn, -1 for a right turn, and 0 for a straight line. |\n| `public static Pin[] hull(Pin[] pins)` | The corners, counterclockwise. The first is the lowest pin, and the one furthest left if there is a tie. |\n\n- A pin along an edge is not a corner. The same pin twice counts once.\n- If all of the pins are in one line, the two ends are the corners. One pin is one corner, and no pins are no corners.\n- The array you are given stays the same. Null is an `IllegalArgumentException`.\n- 128,000 pins take at most 3 seconds.\n\nYou may use `java.lang`, the lists, `Stack`, `Arrays`, `Collections`, and `Comparator` in `java.util`, and `Stack`, `StdIn`, and `StdOut` from `algs4`.",gates:[{test:"FlagTest",cls:"Flag",opens:["Flag.java"],testing:`**First, tests for Flag.** \`Flag.java\` opens when they are good enough.

Your tests run on a correct \`Flag\`, where all of them must pass. Then they run on 10 broken ones. Catch at least 7, with at least 6 tests.

1. Short rows with all three colors. A few loops can try every row of 4 stripes.
2. Rows with mostly 1s, and rows with only two colors.
3. No stripes, null, and more than 50 stripes.
4. The counts: at most n looks and n swaps. A correct class may use all of them.`,building:`**Your Flag tests are accepted. Write Flag.**

1. Make the three markers. At the start nothing has been looked at, so where are they?
2. Loop while there are stripes that have not been looked at.
3. Call \`color(i)\` once and keep the answer in a variable.
4. There are three cases. After each one, check the table: is it still true?`},{test:"HullTest",cls:"Hull",opens:["Hull.java"],testing:`**Now, tests for Hull.** \`Hull.java\` opens when they are good enough.

Your tests run on a correct \`Hull\`, and then on 14 broken ones. Catch at least 9, with at least 7 tests. The starter has a helper that makes pins from a list of numbers.

1. Test \`turn\` for a left turn, a right turn, and a straight line.
2. Draw a square with a pin inside. Work out the corners, in order, from the lowest one.
3. Add pins along the edges. The answer stays the same.
4. Try pins all in one line, one pin, and the same pin twice.
5. Check that the array you passed in did not change.`,building:"**Your Hull tests are accepted. Write Hull.**\n\n1. Write `turn` first. With coordinates up to 1,000,000, the products do not fit in an `int`.\n2. Copy the array. Find the lowest pin.\n3. Sort by angle with a `Comparator` that calls `turn`. From the start pin, p comes before q if going to p and then q is a left turn.\n4. When two pins are in line with the start, put the nearer one first.\n5. Then scan, with a stack or a list. Take corners off while the turn is not a left turn.\n6. Now try your tests with pins in one line and with repeats.\n\n**Run main** with `hull` draws a board. When both sets of tests pass, press **Submit**."}],starters:{"FlagTest.java":aa("Flag",`    @Test
    public void oneOfEach() {
        Stripes s = new Stripes(2, 0, 1);
        Flag.sort(s);
        assertTrue(s.isSorted());
    }
`),"Flag.java":`public class Flag {

    public static void sort(Stripes s) {

    }
}
`,"HullTest.java":`import static org.junit.Assert.*;

import org.junit.Test;

public class HullTest {

    // of(0, 0, 4, 0) is the pins (0, 0) and (4, 0).
    private static Pin[] of(int... v) {
        Pin[] p = new Pin[v.length / 2];
        for (int i = 0; i < p.length; i++) {
            p[i] = new Pin(v[2 * i], v[2 * i + 1]);
        }
        return p;
    }

    @Test
    public void aTriangle() {
        assertArrayEquals(of(0, 0, 4, 0, 2, 3), Hull.hull(of(2, 3, 4, 0, 0, 0)));
    }

}
`,"Hull.java":`import java.util.Arrays;

public class Hull {

    // 1 for a left turn, -1 for a right turn, 0 for a straight line.
    public static int turn(Pin a, Pin b, Pin c) {
        return 0;
    }

    public static Pin[] hull(Pin[] pins) {
        return new Pin[0];
    }
}
`}};var ml={"mixed up":[5,2,8,1,7,3,6,4],"in order":[1,2,3,4,5,6,7,8],"in reverse":[8,7,6,5,4,3,2,1],"nearly in order":[1,2,4,3,5,6,8,7]},fl={"mixed up":[9,4,12,7,1,11,3,8,13,2,6,10,5],"in order":[1,2,3,4,5,6,7,8,9,10,11,12,13],"in reverse":[13,12,11,10,9,8,7,6,5,4,3,2,1],"small and large mixed":[1,8,2,9,3,10,4,11,5,12,6,13,7]};function jh(e,t){let n=[...e],s=[],a=0,r=0,o=()=>!1,i=(h,l=[],u="")=>s.push({a:[...n],on:l,kind:u,say:h,c:a,s:r,done:n.map((p,c)=>o(c))});return i("The start."),t({a:n,less(h,l,u){a++;let p=n[h]<n[l];return i(`Is ${n[h]} less than ${n[l]}? ${p?"Yes":"No"}.${u?" "+u(p):""}`,[h,l],"compare"),p},swap(h,l,u){[n[h],n[l]]=[n[l],n[h]],r++,i(u||`Swap ${n[l]} and ${n[h]}.`,[h,l],"swap")},say:i,settle(h){o=h}}),o=()=>!0,i(`In order, after ${a} compares and ${r} swap${r===1?"":"s"}.`),s}var Bh={selection:({a:e,less:t,swap:n,say:s,settle:a})=>{for(let r=0;r<e.length-1;r++){let o=r;for(let i=r+1;i<e.length;i++)t(i,o,h=>h?`${e[i]} is the smallest so far.`:`${e[o]} is still the smallest.`)&&(o=i);o!==r?n(r,o,`${e[o]} is the smallest of the rest. Swap it into place ${r+1}.`):s(`${e[r]} is the smallest of the rest, and it is in its place.`),a(i=>i<=r)}},insertion:({a:e,less:t,swap:n,say:s,settle:a})=>{for(let r=1;r<e.length;r++){a(o=>o<r),s(`The next item is ${e[r]}. Everything to its left is in order.`,[r]);for(let o=r;o>0&&t(o,o-1,i=>i?"It has to go further left.":"It stays here.");o--)n(o,o-1)}},bubble:({a:e,less:t,swap:n,say:s,settle:a})=>{let r=!0;for(let o=e.length;r&&o>1;o--){r=!1;for(let i=1;i<o;i++)t(i,i-1)&&(n(i,i-1),r=!0);a(i=>i>=o-1),s(r?`End of a pass. ${e[o-1]} is in its place.`:"A pass with no swaps, so everything is in order.")}},shell:({a:e,less:t,swap:n,say:s})=>{for(let a of[4,1]){s(a>1?`Step ${a}. Compare items that are ${a} apart.`:"Step 1. This is insertion sort, on a row that is nearly in order.");for(let r=a;r<e.length;r++)for(let o=r;o>=a&&t(o,o-a);o-=a)n(o,o-a);s(`The row is ${a}-sorted.`)}}},bl=(e,t)=>{let n=e.a.length,s=34,a=118,r=Math.max(...e.a);return`<svg viewBox="0 0 ${n*s} ${a+40}" role="img" aria-label="${O(e.a.join(", "))}">${e.a.map((o,i)=>{let h=12+o/r*(a-16),l=e.on.includes(i);return`<g class="bar ${l?e.kind||"next":e.done[i]?"done":""}"><rect x="${i*s+3}" y="${a-h}" width="${s-6}" height="${h}" rx="3"/><text x="${i*s+s/2}" y="${a+16}">${o}</text>${l?`<text class="mark" x="${i*s+s/2}" y="${a+34}">${e.kind==="swap"?"\u2194":"\u25B2"}</text>`:""}</g>`}).join("")}</svg>`},Ha=e=>({inputs:Object.keys(e==="shell"?fl:ml),frames:t=>jh((e==="shell"?fl:ml)[t],Bh[e]),draw:bl,count:t=>`${t.c} compare${t.c===1?"":"s"}, ${t.s} swap${t.s===1?"":"s"}`}),Lh={inputs:["one shuffle","another one","and another"],frames:()=>{let e=[1,2,3,4,5,6],t=[{a:[...e],on:[],kind:"",say:"Six cards in order.",done:e.map(()=>!1)}];for(let n=1;n<e.length;n++){let s=Math.floor(Math.random()*(n+1)),a=e.map((r,o)=>o<=n);t.push({a:[...e],on:[n],kind:"next",say:`Card ${n+1}. Pick one of the first ${n+1} places, each with the same chance.`,done:e.map((r,o)=>o<n)}),[e[n],e[s]]=[e[s],e[n]],t.push({a:[...e],on:n===s?[n]:[n,s],kind:"swap",say:n===s?`Place ${s+1}, where it is already. It stays, and that is allowed.`:`Place ${s+1}. Swap.`,done:a})}return t.push({a:[...e],on:[],kind:"",say:"All 720 orders had the same chance.",done:e.map(()=>!0)}),t},draw:bl,count:()=>""},gl={"mixed up":[2,0,1,2,0,1,0,2,1],"in reverse":[2,2,2,1,1,1,0,0,0],"two colors":[1,0,1,1,0,1,0,0,1]},Oh={inputs:Object.keys(gl),frames:e=>{let t=[...gl[e]],n=[],s=0,a=0,r=t.length-1,o=0,i=0,h=l=>n.push({a:[...t],lo:s,i:a,hi:r,say:l,looks:o,swaps:i});for(h("Nothing is known yet. Everything from i to high is unknown.");a<=r;){o++;let l=t[a];l===0?([t[a],t[s]]=[t[s],t[a]],i++,s++,a++,h("A 0. Swap it to low. Both low and i move on, because what came back is a 1 or the same stripe.")):l===2?([t[a],t[r]]=[t[r],t[a]],i++,r--,h("A 2. Swap it to high. Only high moves, because what came back has not been looked at.")):(a++,h("A 1. It is in the middle already. Move on."))}return h("i has passed high, so nothing is unknown. Done."),n},draw:e=>{let n=e.a.length,s=[["low",e.lo],["i",e.i],["high",e.hi]];return`<svg viewBox="0 0 ${n*40+40} 112" role="img" aria-label="${e.a.join(", ")}">${e.a.map((a,r)=>`<g class="stripe c${a}${r>=e.i&&r<=e.hi?" unknown":""}"><rect x="${r*40+2}" y="4" width="36" height="56" rx="3"/><text x="${r*40+40/2}" y="38">${a}</text></g>`).join("")}${s.map(([a,r],o)=>`<text class="mark" x="${r*40+40/2}" y="${76+15*o}">\u25B2 ${a}</text>`).join("")}</svg>`},count:e=>`${e.looks} look${e.looks===1?"":"s"}, ${e.swaps} swap${e.swaps===1?"":"s"}`},wl=22,vl=([e,t])=>[e*wl+14,190-t*wl],yl=(e,t,n)=>Math.sign((t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0])),Wa=(e,t)=>`<polyline class="${t}" points="${e.map(n=>vl(n).join(",")).join(" ")}"/>`,kl=(e,t,n="")=>{let[s,a]=vl(e);return`<g class="pin ${t}"><circle cx="${s}" cy="${a}" r="5"/>${n?`<text x="${s+8}" y="${a-7}">${n}</text>`:""}</g>`},Rh=[["a left turn: 1",[1,1],[6,2],[8,6]],["a right turn: -1",[1,5],[5,7],[9,4]],["straight on: 0",[1,1],[4,3],[7,5]]],Nh={inputs:[],frames:()=>Rh.map(([e,...t])=>({p:t,say:`From a to b to c is ${e}.`})),draw:e=>`<svg viewBox="0 -14 262 210" role="img" aria-label="${O(e.say)}">${Wa(e.p.slice(0,2),"edge")}${Wa(e.p.slice(1),"edge new")}${e.p.map((t,n)=>kl(t,"corner","abc"[n])).join("")}</svg>`,count:()=>""},to=[[3,1],[8,2],[10,5],[6,3],[9,7],[6,5],[5,8],[4,4],[2,7],[1,4]],zh={inputs:[],frames:()=>{let e=to.reduce((r,o)=>o[1]<r[1]||o[1]===r[1]&&o[0]<r[0]?o:r),t=to.filter(r=>r!==e).sort((r,o)=>-yl(e,r,o)),n=[],s=[e],a=(r,o)=>n.push({h:[...s],next:o,say:r,order:n.length?t:[],s:e});return a("Find the lowest pin. It has to be a corner."),a("Sort the other pins by their angle from it, counterclockwise. The numbers show the order."),t.forEach((r,o)=>{for(;s.length>1&&yl(s[s.length-2],s[s.length-1],r)<=0;)a(`Going to pin ${o+1} is not a left turn, so the last corner was not a corner after all. Take it off.`,r),s.pop();s.push(r),a(`Pin ${o+1} is a left turn. Put it on.`)}),n.push({h:[...s,e],say:`Back at the start. The hull has ${s.length} corners.`,order:t,s:e}),n},draw:e=>`<svg viewBox="0 -14 262 210" role="img" aria-label="${e.h.length} pins on the hull so far">${Wa(e.h,"edge")}${e.next?Wa([e.h[e.h.length-1],e.next],"edge bad"):""}${to.map(t=>kl(t,e.h.includes(t)?"corner":e.next===t?"next":"",t===e.s?"start":e.order.includes(t)?String(e.order.indexOf(t)+1):"")).join("")}</svg>`,count:()=>""},Fh={selection:Ha("selection"),insertion:Ha("insertion"),bubble:Ha("bubble"),shell:Ha("shell"),shuffle:Lh,flag:Oh,turn:Nh,hull:zh},no={},so=e=>e.replace(/<p>\[\[fig (\w+)\]\]<\/p>/g,'<div class="fig" data-fig="$1"></div>').replace(/<p>\[\[ask ([\s\S]*?) \|\| ([\s\S]*?)\]\]<\/p>/g,'<details class="ask"><summary>$1</summary><p>$2</p></details>');function ao(e){e.querySelectorAll("[data-fig]").forEach(t=>{let n=t.dataset.fig,s=Fh[n];if(!s)return;let a=no[n]||(no[n]={input:s.inputs[0],at:0});a.frames||(a.frames=s.frames(a.input));let r=null,o=()=>{clearInterval(r),r=null},i=()=>a.frames.length-1;t.innerHTML=`<div class="figpic"></div><p class="figsay" role="status"></p><div class="figbar"><button type="button" class="btn small" data-go="-1">Back</button><button type="button" class="btn small primary" data-go="1">Next</button><button type="button" class="btn small ghost" data-play>Play</button><button type="button" class="btn small ghost" data-go="0">Start over</button>${s.inputs.length?`<select aria-label="Which one">${s.inputs.map(c=>`<option ${c===a.input?"selected":""}>${c}</option>`).join("")}</select>`:""}<span class="small muted figat"></span></div>`;let h=c=>t.querySelector(c),l=()=>{let c=a.frames[a.at],f=s.count(c);h(".figpic").innerHTML=s.draw(c,n),h(".figsay").textContent=c.say,h(".figat").textContent=`${a.at+1} of ${a.frames.length}${f?". "+f:""}`,h('[data-go="-1"]').disabled=!a.at,h('[data-go="1"]').disabled=a.at>=i(),h("[data-play]").textContent=r?"Pause":"Play"},u=c=>{a.at=c?Math.max(0,Math.min(i(),a.at+c)):0,l()};t.querySelectorAll("[data-go]").forEach(c=>c.onclick=()=>{o(),u(+c.dataset.go)}),h("[data-play]").onclick=()=>{if(r)return o(),l();a.at>=i()&&(a.at=0),r=setInterval(()=>{if(!t.isConnected)return o();if(a.at>=i())return o(),l();u(1)},700),l()};let p=h("select");p&&(p.onchange=()=>{o(),a.input=p.value,a.frames=s.frames(a.input),a.at=0,l()}),l()})}var ro=["1","2","3","4","5","6"],Wt=(e,t)=>({code:`class ${e} {
${t.split("; ").map(n=>"    "+n.replace(/;?$/,";")).join(`
`)}
}`}),Ya=(e,t,n,s)=>({code:`class ${e} {
    ${t} {
${n.split("; ").map(a=>"        "+a.replace(/;?$/,";")).join(`
`)}
    }
    // ...
}`,ask:`${s} \`Node\` objects. Count only the nodes.`}),Hh=[{title:"One object",ask:e=>`One \`${e.code.match(/class (\w+)/)[1]}\` object.`,versions:[Wt("Date","int day; int month"),Wt("Place","double lat; double lon; boolean open"),Wt("Ticket","long number; char row; int seat"),Wt("Pixel","byte red; byte green; byte blue")]},{title:"References",ask:e=>`One \`${e.code.match(/class (\w+)/)[1]}\` object. Do not count the things it refers to.`,versions:[Wt("Song","String title; String artist; int seconds"),Wt("Edge","Point from; Point to; double length; boolean open"),Wt("Player","String name; int[] scores; int best; boolean active"),Wt("Level","char[][] map; Level next; long seed; int number")]},{title:"An array",ask:()=>"This array.",versions:[{code:"new int[25]"},{code:"new char[45]"},{code:"new boolean[100]"},{code:"new short[33]"}]},{title:"An object and its arrays",ask:e=>`One \`${e.code.match(/class (\w+)/)[1]}\` object, and the arrays it makes.`,versions:[Wt("IntList","int[] data = new int[100]; int size"),Wt("Hand","char[] suits = new char[5]; int[] ranks = new int[5]"),Wt("Board","boolean[] open = new boolean[64]; int n; int count"),Wt("Samples","double[] values = new double[50]; long taken; boolean full")]},{title:"Linked nodes",ask:e=>e.ask,versions:[Ya("Deque","class Node","int item; Node next; Node prev",100),Ya("Stack","static class Node","int item; Node next",100),Ya("Queue","class Node","double item; Node next",50),Ya("Bag","static class Node","String item; Node next; boolean seen",200)]},{title:"Two dimensions",ask:()=>"This array, with its rows.",versions:[{code:"new int[10][20]"},{code:"new boolean[100][100]"},{code:"new double[5][8]"},{code:"new char[8][30]"}]}],xl=(e,t,n=0)=>{let s=Hh[t-1],a=s.versions[(Xr(`${e}/bytes/${t}`)+n)%4];return{title:s.title,code:a.code,ask:s.ask(a)}},Ga={task:"bytes",n:5,lab:!0,title:"Count the Bytes",gates:[],topic:"Memory: objects, arrays, padding",main:{file:"WeatherLog.java",args:"",label:""},score:e=>Math.round((8*Object.keys(e?.done||{}).length+(e?.part||0))*10)/10,read:"How much memory does an object take? You can work it out from its variables.\n\n| Type | Bytes |\n|---|---|\n| `boolean`, `byte` | 1 |\n| `char`, `short` | 2 |\n| `int`, `float` | 4 |\n| `long`, `double` | 8 |\n| A reference: a `String`, an array, any object | 8 |\n\n- **An object** takes 16 bytes of overhead, plus its variables.\n- **An object of an inner class** takes 8 more, for a reference to the outer object. A `static` nested class does not.\n- **An array** takes 24 bytes, plus its items. An array of objects or of arrays holds references, 8 bytes each. The things they refer to are extra.\n- **Each** object and each array is rounded up to a multiple of 8. This is **padding**.\n\nThese are the numbers in the book. Your own Java can use less, because it can store references in 4 bytes.\n\nFor example, `class Counter { String name; int count; }` takes 16 + 8 + 4 = 28 bytes, rounded up to 32. The characters of the name are extra.\n\nLab 5 is based on section 1.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. Read pages 200 to 204.",part1:"How many bytes does each one take? Work it out on paper. You get one answer for each. If it is wrong, you see how to count it, and you get another one to try.",part2:"`WeatherLog` keeps one reading for every hour. It works, and it is far too big. **Make it smaller without changing what it does.**\n\n| | what it promises |\n|---|---|\n| `new WeatherLog(int capacity)` | Room for this many readings. An `IllegalArgumentException` if it is less than 1. |\n| `int size()` | How many readings were added. |\n| `void add(double temperature, int humidity, boolean rain)` | Adds one. The temperature is from -60.0 to 60.0, with one decimal. The humidity is from 0 to 100. Anything else is an `IllegalArgumentException`. A full log is an `IllegalStateException`. |\n| `double temperature(int i)`, `int humidity(int i)`, `boolean rain(int i)` | Reading i, counting from 0, exactly as it was added. An `IndexOutOfBoundsException` if there is no reading i. |\n\n**The limit:** a full log of n readings takes at most **8n + 200** bytes.\n\n1. Count the bytes for one reading in the class you were given. Count everything it refers to.\n2. Decide what one reading needs. How many different temperatures are there? What is the smallest type that can hold that many values?\n3. Get rid of the object for each reading. Think of one array for each kind of number.\n4. Press **Check my class**. Eight tests check that it still works, and eight check its size. Both have to pass for the points.\n\n**Challenge, not graded:** 3n + 200 bytes.",starters:{"WeatherLog.java":`import edu.princeton.cs.algs4.StdOut;
import java.util.ArrayList;

public class WeatherLog {

    private class Reading {
        private Double temperature;
        private Integer humidity;
        private String rain;    // "yes" or "no"
    }

    private final int capacity;
    private final ArrayList<Reading> readings;

    public WeatherLog(int capacity) {
        if (capacity < 1) {
            throw new IllegalArgumentException("capacity");
        }
        this.capacity = capacity;
        readings = new ArrayList<Reading>();
    }

    public int size() {
        return readings.size();
    }

    public void add(double temperature, int humidity, boolean rain) {
        if (temperature < -60 || temperature > 60) {
            throw new IllegalArgumentException("temperature");
        }
        if (humidity < 0 || humidity > 100) {
            throw new IllegalArgumentException("humidity");
        }
        if (readings.size() == capacity) {
            throw new IllegalStateException("The log is full");
        }
        Reading r = new Reading();
        r.temperature = temperature;
        r.humidity = humidity;
        r.rain = rain ? "yes" : "no";
        readings.add(r);
    }

    public double temperature(int i) {
        return readings.get(i).temperature;
    }

    public int humidity(int i) {
        return readings.get(i).humidity;
    }

    public boolean rain(int i) {
        return readings.get(i).rain.equals("yes");
    }

    public static void main(String[] args) {
        WeatherLog log = new WeatherLog(3);
        log.add(21.5, 40, false);
        log.add(-3.7, 95, true);
        for (int i = 0; i < log.size(); i++) {
            StdOut.println(log.temperature(i) + " " + log.humidity(i) + " " + log.rain(i));
        }
    }
}
`}};var $l=[[1,"Python",1,17],[2,"NumPy",18,23],[3,"pandas",24,29]],Yt=[{n:1,where:"both",day:"W1 Mon",minutes:45,points:10,exercises:[{n:0,title:"The Setup",pre:"The first program is one line. Type it in the editor. The box under the editor holds the command that runs it. Press **Run**.",programs:[{file:"ex00.py",code:`print("Hello from Python.")
`,cmd:"uv run ex00.py"}],runs:[{cmd:"uv run ex00.py",expect:"Hello from Python."}],drills:[],breaks:[],csq:[],after:`### In Java you wrote

\`\`\`
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello from Java.");
    }
}
\`\`\`

and ran it with two commands:

\`\`\`
javac Hello.java
java Hello
\`\`\``,file:"ex00.py"}],reflect:[["How many commits does your repository have, and which one is yours?","do **On your laptop** on the assignment page first. Then run `git log --oneline` in the terminal."],["Delete the closing quotation mark in `ex00.py` and run it. What is the last line of the output, and which character does the `^` point at?","run it, read the output, then put the quotation mark back and run it again."],["The Java program needed a class, a `main` method, and two commands. What did `ex00.py` need?","count the lines in `ex00.py` and the commands you ran."]],grading:[["Outputs of Steps 2, 3, 4, and 5 on your laptop, in `evidence/A01.md`",4],["`ex00.py` runs here and on your laptop, and the commit is pushed",3],["Reflection Questions",3]],laptop:'Every output goes under its heading in `evidence/A01.md`, in your repository. Type every command.\n\n## Step 1. Open a terminal\n\nOpen VS Code. Choose **Terminal > New Terminal**.\n\n## Step 2. Check Git\n\n```\ngit --version\n```\n\n*You should see* one line that starts with `git version`.\n\n## Step 3. Install uv\n\nMac:\n\n```\ncurl -LsSf https://astral.sh/uv/install.sh | sh\n```\n\nWindows (PowerShell):\n\n```\npowershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"\n```\n\nClose the terminal. Open a new one.\n\n```\nuv --version\n```\n\n*You should see* one line that starts with `uv`.\n\n*If it broke:* `command not found` means the terminal is the old one. Close VS Code, open it, and run `uv --version` again.\n\n## Step 4. Install Python\n\n```\nuv python install\n```\n\n*You should see* a line that starts with `Installed Python 3.`\n\n```\nuv run python --version\n```\n\n*You should see* a line like `Python 3.14.6`. The numbers after `3.` may differ.\n\n## Step 5. Make your repository\n\n1. Open the template repository link in Portal.\n2. Click **Use this template**, then **Create a new repository**.\n3. Name it `python-for-ai`. Choose **Private**. Click **Create repository**.\n4. Click **Code** and copy the HTTPS address.\n\nIn the terminal:\n\n```\ngit clone PASTE-THE-ADDRESS-HERE\n```\n\n```\ncd python-for-ai\n```\n\nIn VS Code, choose **File > Open Folder** and open `python-for-ai`. Open a new terminal.\n\n```\ngit status\n```\n\n*You should see* `On branch main` and `nothing to commit, working tree clean`.\n\n## Step 6. Check that the AI features are off\n\nThe repository ships `.vscode/settings.json` with this line:\n\n```\n"chat.disableAIFeatures": true\n```\n\nOpen `.vscode/settings.json` and confirm the line is there. Copilot and chat assistants are off for this course.\n\n## Step 7. Run the same program here\n\nMake a new file named `ex00.py`. Type the line you ran on the site:\n\n```\nprint("Hello from Python.")\n```\n\nSave it. Run it:\n\n```\nuv run ex00.py\n```\n\n*You should see*\n\n```\nHello from Python.\n```\n\n## Step 8. Fill in the evidence file\n\nOpen `evidence/A01.md`. Paste the output of Steps 2, 3, 4, 5, and 7 under the matching headings.\n\n## Step 9. Commit and push\n\n```\ngit add ex00.py evidence/A01.md\n```\n\n```\ngit commit -m "A01: setup and ex00"\n```\n\n```\ngit push\n```\n\nThe first push opens a browser window. Sign in to GitHub.\n\n*You should see* a line that ends with `main -> main`.\n\n*If it broke:* `Author identity unknown` means Git does not know your name. Run these two commands with your own email and name, then commit again.\n\n```\ngit config --global user.email "you@example.com"\n```\n\n```\ngit config --global user.name "Your Name"\n```',titles:[[0,"The Setup"]],data:[]},{n:2,where:"site",day:"W1 Wed",minutes:80,points:10,exercises:[{n:1,title:"A Good First Program",pre:"",programs:[{file:"ex01.py",code:`# ex01.py
# A line that starts with a pound sign is a comment. Python skips it.
print("Hello from Python.")
print("This file has no class and no main method.")
print("Each line runs in order, top to bottom.")
print('Single quotes work too.')
print("Use double quotes when the text has an apostrophe: it's fine.")
print("A model", "is", "a function.")  # commas put a space between the pieces
print("Lines printed:", 7)
`,cmd:"uv run ex01.py"}],runs:[{cmd:"uv run ex01.py",expect:`Hello from Python.
This file has no class and no main method.
Each line runs in order, top to bottom.
Single quotes work too.
Use double quotes when the text has an apostrophe: it's fine.
A model is a function.
Lines printed: 7`}],drills:[{text:"Add `print()` with nothing inside the parentheses, between any two lines.",edit:!0},{text:'Add `, sep="-"` after `"a function."` and inside the parentheses.',edit:!0},{text:'Add `, end=""` after `"Hello from Python."` and inside the parentheses.',edit:!0},{text:"Put `# ` in front of the `print` that uses single quotes.",edit:!0},{text:"Put a semicolon at the end of the last line.",edit:!0}],breaks:[{text:"Delete the closing parenthesis on any `print` line.",edit:!0},{text:"Add four spaces in front of any `print` line.",edit:!0},{text:"Change one `print` to `Print`.",edit:!0}],csq:[["Do I need semicolons?","No. The end of the line ends the statement."],["Single or double quotes?","They mean the same thing. Pick the one the text does not contain."],["Why `uv run` and not `python`?","`uv run` uses the Python that uv installed in Ex 0. The box under the editor takes the same commands as your laptop."]],file:"ex01.py"},{n:2,title:"Numbers, Math, and Names",pre:"",programs:[{file:"ex02.py",code:`# ex02.py
quiz_1 = 18
quiz_2 = 15
quiz_3 = 20
points_possible = 20

total = quiz_1 + quiz_2 + quiz_3
average = total / 3

print("Total:", total)
print("Average:", average)
print("Whole points in the average:", total // 3)
print("Points left over:", total % 3)
print("Quiz 1 as a fraction:", quiz_1 / points_possible)

print("20 / 4 =", 20 / 4)
print("20 // 4 =", 20 // 4)
print("7 / 2 =", 7 / 2)
print("7 // 2 =", 7 // 2)
print("-7 // 2 =", -7 // 2)
print("2 ** 10 =", 2 ** 10)
print("Is quiz 3 a perfect score?", quiz_3 == points_possible)

# One name can hold three different types.
score = 18
print(score, type(score))
score = 18.5
print(score, type(score))
score = "eighteen"
print(score, type(score))
`,cmd:"uv run ex02.py"}],runs:[{cmd:"uv run ex02.py",expect:`Total: 53
Average: 17.666666666666668
Whole points in the average: 17
Points left over: 2
Quiz 1 as a fraction: 0.9
20 / 4 = 5.0
20 // 4 = 5
7 / 2 = 3.5
7 // 2 = 3
-7 // 2 = -4
2 ** 10 = 1024
Is quiz 3 a perfect score? True
18 <class 'int'>
18.5 <class 'float'>
eighteen <class 'str'>`}],drills:[{text:"Change `quiz_2` to `16`. Predict the first four lines of output.",edit:!0},{text:"Add `print(round(average, 2))` at the bottom.",edit:!0},{text:"Add `print(7 % 2, 8 % 2)`.",edit:!0},{text:"Add `print(int(17.9))`.",edit:!0},{text:"Add these three lines:\n   ```python\n   x = 5\n   x += 1\n   print(x)\n   ```",edit:!0}],breaks:[{text:"Change `total` to `totl` inside the first `print`.",edit:!0},{text:'Add `print("18" + 2)` at the bottom.',edit:!0},{text:"Add `print(10 / 0)` at the bottom.",edit:!0}],csq:[["Where do I declare the type?","You do not. A name takes the type of whatever value it holds."],["Why is `20 / 4` equal to `5.0` and not `5`?","`/` gives a float every time, even when the division comes out even."],["Where is `x++`?","Python does not have it. Write `x += 1`."],["Why `quiz_1` and not `quiz1` or `quizOne`?","Python names use lowercase words joined by underscores."]],note:"**`/` always gives a decimal and `//` always rounds down.** `7 // 2` is `3` and `-7 // 2` is `-4`.",drillOutro:"Change `quiz_2` back to `15` when you finish.",file:"ex02.py"}],reflect:[["Your `ex02.py` output shows the average as `17.666666666666668`. The last digit is 8. Run `print(0.1 + 0.2)` and write what it prints. What do the two outputs have in common?","add the line at the bottom of `ex02.py` and run it."],["The average prints as `17.666666666666668` and the whole points print as `17`. Which operator produced each one?","find the two lines in your output and the two lines of code that printed them."],["Add `print(int(-7 / 2))` and run it. It does not print what `-7 // 2` printed. What does each one do with -3.5?","run it and compare the result with the `-7 // 2` line of your output."]],grading:[["Both programs run and both outputs match",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[1,"A Good First Program"],[2,"Numbers, Math, and Names"]],data:[]},{n:3,where:"site",day:"W1 Fri",minutes:80,points:10,exercises:[{n:3,title:"Strings and f-strings",pre:"",programs:[{file:"ex03.py",code:`# ex03.py
model = "nearest neighbor"
rows = 344
accuracy = 0.91279
note = """Triple quotes
keep the line breaks
you type."""

print(model)
print(len(model))
print(model.upper())
print(model.title())
print(model.split())
print(model.replace("nearest", "closest"))
print(model[0], model[-1])
print(model + " classifier")
print("-" * 30)

print('She said "run it" twice.')
print(note)
print("-" * 30)

# An f-string starts with f. Anything inside { } is Python code.
print(f"The {model} model saw {rows} rows.")
print(f"Accuracy: {accuracy}")
print(f"Accuracy to two places: {accuracy:.2f}")
print(f"Accuracy as a percent: {accuracy:.1%}")
print(f"Rows times 1000: {rows * 1000:,}")
print(f"[{rows:>8}]")
print(f"[{model:<20}]")
`,cmd:"uv run ex03.py"}],runs:[{cmd:"uv run ex03.py",expect:`nearest neighbor
16
NEAREST NEIGHBOR
Nearest Neighbor
['nearest', 'neighbor']
closest neighbor
n r
nearest neighbor classifier
------------------------------
She said "run it" twice.
Triple quotes
keep the line breaks
you type.
------------------------------
The nearest neighbor model saw 344 rows.
Accuracy: 0.91279
Accuracy to two places: 0.91
Accuracy as a percent: 91.3%
Rows times 1000: 344,000
[     344]
[nearest neighbor    ]`}],drills:[{text:"Add `print(model[0:7])` at the bottom.",edit:!0},{text:'Add `print(model.count("n"))`.',edit:!0},{text:'Add `print("neigh" in model)`.',edit:!0},{text:'Add `print(f"{accuracy:.0%}")`.',edit:!0},{text:'Add `print(f"{accuracy=}")`.',edit:!0}],breaks:[{text:'Add `print("Rows: " + rows)` at the bottom.',edit:!0},{text:"Delete the `f` in front of the first f-string. This one is not an error. Read the line that changed.",edit:!0},{text:"Add `print(model[40])` at the bottom.",edit:!0}],csq:[["Why is the length 16?","The space counts."],["Can I change one character of a string?",'No. `model[0] = "N"` is an error. Build a new string with a method such as `replace`.'],["What does `model.upper` print without the parentheses?","The method itself, not its result. Add `()` to call it."]],note:"**Python will not join a string and a number with `+`.** Use an f-string.",file:"ex03.py"},{n:4,title:"Asking Questions",pre:"",programs:[{file:"ex04.py",code:`# ex04.py
import sys

print("This file is", sys.argv[0])
print("Everything after uv run:", sys.argv)

name = input("Name: ")
classes = int(input("Classes today: "))
minutes = float(input("Minutes per class: "))

total = classes * minutes
print(f"{name} has {total} minutes of class today.")
print(f"That is {total / 60:.1f} hours.")
print(type(name), type(classes), type(minutes))
`,cmd:"uv run ex04.py first second"}],runs:[{cmd:"uv run ex04.py first second",typed:["Sam","4","80"],expect:`This file is ex04.py
Everything after uv run: ['ex04.py', 'first', 'second']
Name: Sam
Classes today: 4
Minutes per class: 80
Sam has 320.0 minutes of class today.
That is 5.3 hours.
<class 'str'> <class 'int'> <class 'float'>`}],drills:[{text:"Run it and enter `Sam`, `4`, and `45.5`. Predict the two lines that start `Sam has` and `That is`."},{text:"Change `:.1f` to `:.3f`. Enter `Sam`, `4`, and `80`. Predict the line that starts `That is`.",edit:!0},{text:"Add `print(name * 3)` at the bottom. Enter `Sam`, `4`, and `80`. Predict the new last line.",edit:!0},{text:"Run `uv run ex04.py` with no extra words. Predict the line that starts `Everything after uv run:`."}],breaks:[{text:"Change nothing. Run it and type `ten` for the number of classes."},{text:"Change nothing. Run it and type `2.5` for the number of classes."},{text:"Add `print(sys.argv[1])` at the bottom. Run `uv run ex04.py` with no extra words.",edit:!0}],csq:[["Does `int()` round?","No. `int(4.9)` is `4`."],['Why does `int("4.0")` fail when `float("4.0")` works?','`int()` reads only whole-number text. Use `float()`, or `int(float("4.0"))`.']],runNote:"Run it with two extra words after the file name. Type the whole command in the box under the editor:",typeNote:"Type `Sam`, `4`, and `80` when it asks.",note:"**`input()` always returns a string.** Convert it with `int()` or `float()` before you do math. `sys.argv[0]` is the file name, and the extra words start at `sys.argv[1]`.",drillOutro:"Change `:.3f` back to `:.1f` when you finish.",file:"ex04.py"}],reflect:[["One line of your `ex03.py` output is `Rows times 1000: 344,000`. Delete the colon and the comma inside the braces on that line and run it. What prints now, and what did `:,` do?","edit the line, run `uv run ex03.py`, then put the `:,` back."],["Remove `int(` and its closing `)` from the `classes` line of `ex04.py`. Run it and enter `Sam`, `4`, and `80`. Give the last line of the error. What type was `classes`?","run it, read the error, then put `int( )` back."],["Run `uv run ex04.py one two three`. Copy out the line that starts `Everything after uv run:`. How many items are in the list, and what is item 0?","run the command and read the second line of output."]],grading:[["Both programs run and both outputs match",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[3,"Strings and f-strings"],[4,"Asking Questions"]],data:[]},{n:4,where:"site",day:"W2 Mon",minutes:45,points:10,exercises:[{n:5,title:"Truth",pre:"Fill in the predictions first. The program does not run until all twenty are in. Write `True`, `False`, or the value for each of the twenty lines.",programs:[{file:"ex05.py",code:`# ex05.py
score = 85
name = "Ada"
scores = []

print(1, True and False)
print(2, True or False)
print(3, not True)
print(4, not (True and False))
print(5, 3 == 3.0)
print(6, "a" == "A")
print(7, score != 85)
print(8, score >= 85)
print(9, 80 <= score < 90)
print(10, score > 90 or name == "Ada")
print(11, score > 90 and name == "Ada")
print(12, not score > 90)
print(13, "d" in name)
print(14, "x" not in name)
print(15, bool(0))
print(16, bool(""))
print(17, bool("False"))
print(18, bool(scores))
print(19, 1 == 1 and "a" < "b")
print(20, True and not False or False)
`,cmd:"uv run ex05.py"}],runs:[{cmd:"uv run ex05.py",lines:20}],predict:20,see:"*You should see* twenty numbered lines. 12 of them end in `True`. The full output is not printed here, because you predicted it first.",drillOutro:"Change `score` back to `85` when you finish.",drills:[{text:"Change `score` to `90`. Predict lines 7 through 12.",edit:!0},{text:'Add `print(0 or "default")` at the bottom.',edit:!0},{text:"Add `print(1 < 2 < 3 < 2)`.",edit:!0},{text:"Add `print(None == False, bool(None))`.",edit:!0}],breaks:[{text:"Change the `and` on line 1 to `&&`.",edit:!0},{text:"Change `True` to `true` on line 2.",edit:!0},{text:"Change `not True` to `!True` on line 3.",edit:!0}],csq:[["Where are `&&`, `||`, and `!`?","Python spells them `and`, `or`, and `not`."],["Which values count as false?","`False`, `None`, `0`, `0.0`, the empty string, and empty collections such as `[]`. Everything else counts as true."],["Why is `True` capitalized?","`True`, `False`, and `None` are the three capitalized keywords."]],file:"ex05.py"}],reflect:[["Line 17 prints `True` and line 16 prints `False`. Both are `bool` of a string. What is different about the two strings?","read lines 16 and 17 of your code and your output."],["Which of your twenty predictions were wrong? For one of them, say what you expected and why Python printed something else.","compare your predictions with your output."],["Change line 9 to `print(9, 80 <= score and score < 90)` and run it. Does the output change? Which form would you write?","edit line 9, run `uv run ex05.py`, and compare line 9 with your output."]],grading:[["The program runs and its output matches",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[5,"Truth"]],data:[]},{n:5,where:"site",day:"W2 Wed",minutes:80,points:10,exercises:[{n:6,title:"If, Elif, Else",pre:"",programs:[{file:"ex06.py",code:`# ex06.py
score = int(input("Score: "))

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"

print(f"Score {score}: grade {grade}")

if grade == "A" or grade == "B":
    print("Honor roll.")

if score < 0 or score > 100:
    print("That score is out of range.")
elif score == 100:
    print("Perfect.")

passed = "yes" if score >= 70 else "no"
print("Passed:", passed)
`,cmd:"uv run ex06.py"}],runs:[{cmd:"uv run ex06.py",typed:["85"],expect:`Score: 85
Score 85: grade B
Honor roll.
Passed: yes`}],typeNote:"Type `85` when it asks.",note:"**The indentation is the block.** Four spaces, no braces. A line that is not indented ends the block.",drillOutro:"Put the two tests back in their first order when you finish.",drills:[{text:"Run it and enter `90`."},{text:"Run it and enter `69`."},{text:"Run it and enter `100`."},{text:"Run it and enter `105`."},{text:'Swap the first two tests so `score >= 80` comes first and gives `"B"`, and `score >= 90` comes second and gives `"A"`. Enter `95`.',edit:!0}],breaks:[{text:"Delete the colon after `score >= 90`.",edit:!0},{text:'Delete the four spaces in front of `grade = "A"`.',edit:!0},{text:"Change `score == 100` to `score = 100`.",edit:!0}],csq:[["Tabs or spaces?","Four spaces. The editor types four spaces when you press Tab."],["Where is `else if`?","It is one word: `elif`."],["Do I need parentheses around the test?","No. `if score >= 90:` is the usual form."]],file:"ex06.py"},{n:7,title:"Loops",pre:"",programs:[{file:"ex07.py",code:`# ex07.py
count = 0
while count < 3:
    print("while", count)
    count += 1

for i in range(3):
    print("for", i)

for i in range(2, 11, 4):
    print("step", i)

for i in range(5, 0, -1):
    print("down", i)

total = 0
for n in range(1, 101):
    total += n
print("Sum of 1 to 100:", total)

for n in range(1, 20):
    if n % 2 == 0:
        continue
    if n > 7:
        break
    print("odd", n)

for letter in "AI":
    print(letter)
`,cmd:"uv run ex07.py"}],runs:[{cmd:"uv run ex07.py",expect:`while 0
while 1
while 2
for 0
for 1
for 2
step 2
step 6
step 10
down 5
down 4
down 3
down 2
down 1
Sum of 1 to 100: 5050
odd 1
odd 3
odd 5
odd 7
A
I`}],note:"**`range(start, stop, step)` stops before `stop`.** `range(3)` is 0, 1, 2.",drillOutro:"Undo drills 3 and 4 when you finish.",drills:[{text:"Add `print(list(range(4)))` at the bottom.",edit:!0},{text:"Add `print(list(range(10, 0, -3)))`.",edit:!0},{text:"Change `count < 3` to `count <= 3`.",edit:!0},{text:"Change `n > 7` to `n > 11`. Predict how many lines start with `odd`.",edit:!0},{text:"Add these lines at the bottom. Predict how many lines they print.\n   ```python\n   for row in range(2):\n       for col in range(3):\n           print(row, col)\n   ```",edit:!0}],breaks:[{text:"Delete the line `count += 1`. The program does not stop. Press **Stop** and read the last line.",edit:!0},{text:"Change `range(3)` to `3` in the first `for` loop.",edit:!0},{text:"Change `range(3)` to `range(1.5)`.",edit:!0}],csq:[["Where is `for (int i = 0; i < 3; i++)`?","`for i in range(3):` does the same job."],["Is there a do-while loop?","No. Use `while True:` with a `break`."],["Can I loop over a string?","Yes. A `for` loop takes anything that holds a sequence of items, one item at a time."]],file:"ex07.py"}],reflect:[["In drill 5 of Ex 6, a 95 got a `B`. Why did Python never reach the `score >= 90` test?","read your drill 5 output and the order of the tests you typed."],["Your `ex07.py` prints `step` lines from `range(2, 11, 4)`. Which numbers did it print, and why is 11 not one of them?","find the lines that start with `step` in your output."],["Change `range(1, 101)` to `range(101)` and run it. Does the sum change? Why or why not?","edit the line, run `uv run ex07.py`, and read the line that starts `Sum of 1 to 100:`."]],grading:[["Both programs run and both outputs match",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[6,"If, Elif, Else"],[7,"Loops"]],data:[]},{n:6,where:"site",day:"W2 Fri",minutes:80,points:10,exercises:[{n:8,title:"Lists",pre:"",programs:[{file:"ex08.py",code:`# ex08.py
temps = [68, 71, 75, 79, 74, 66]

print(temps)
print(len(temps))
print(temps[0], temps[1], temps[-1])
print(temps[1:4])
print(temps[:2], temps[4:])

temps.append(70)
print(temps)
last = temps.pop()
print(last, temps)
temps[0] = 69
print(temps)
temps.insert(1, 72)
print(temps)
temps.remove(79)
print(temps)

print(75 in temps, 100 in temps)
print(temps.index(75))
print(min(temps), max(temps), sum(temps))
print(sorted(temps))
print(temps)

mixed = [1, "two", 3.0, [4, 5]]
print(mixed[3][0], len(mixed))

# Two names, one list.
copy = temps
copy.append(0)
print(temps)
`,cmd:"uv run ex08.py"}],runs:[{cmd:"uv run ex08.py",expect:`[68, 71, 75, 79, 74, 66]
6
68 71 66
[71, 75, 79]
[68, 71] [74, 66]
[68, 71, 75, 79, 74, 66, 70]
70 [68, 71, 75, 79, 74, 66]
[69, 71, 75, 79, 74, 66]
[69, 72, 71, 75, 79, 74, 66]
[69, 72, 71, 75, 74, 66]
True False
3
66 75 427
[66, 69, 71, 72, 74, 75]
[69, 72, 71, 75, 74, 66]
4 4
[69, 72, 71, 75, 74, 66, 0]`}],note:"**`copy = temps` does not copy.** Both names point at the same list. `temps[:]` or `list(temps)` makes a new one.",drillOutro:"Change `temps[:]` back to `temps` when you finish.",drills:[{text:"Add `print(temps[-2])` at the bottom.",edit:!0},{text:"Add `print(temps[::2])`.",edit:!0},{text:"Add `print(temps + [1, 2])`.",edit:!0},{text:"Add `print(len(temps * 2))`.",edit:!0},{text:"Change `copy = temps` to `copy = temps[:]`. Predict the last line.",edit:!0}],breaks:[{text:"Add `print(temps[10])`.",edit:!0},{text:"Add `temps.remove(999)`.",edit:!0},{text:"Add `temps.push(5)`.",edit:!0}],csq:[["Do I set the size of a list?","No. It grows with `append` and shrinks with `pop` and `remove`."],["Does `sorted(temps)` change the list?","No. It returns a new list. `temps.sort()` changes the list in place and returns `None`."],["Can one list hold different types?","Yes."]],file:"ex08.py"},{n:9,title:"Looping Over Lists",pre:"",programs:[{file:"ex09.py",code:`# ex09.py
temps = [68, 71, 75, 79, 74, 66]
days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

for t in temps:
    print(t)

for i, t in enumerate(temps):
    print(i, t)

for day, t in zip(days, temps):
    print(f"{day}: {t}")

total = 0
for t in temps:
    total += t
print("Total:", total)
print("Average:", total / len(temps))

highest = temps[0]
for t in temps:
    if t > highest:
        highest = t
print("Highest:", highest)

warm = []
for day, t in zip(days, temps):
    if t >= 74:
        warm.append(day)
print("Warm days:", warm)

for i in range(len(temps)):
    temps[i] = temps[i] - 32
print(temps)
`,cmd:"uv run ex09.py"}],runs:[{cmd:"uv run ex09.py",expect:`68
71
75
79
74
66
0 68
1 71
2 75
3 79
4 74
5 66
Mon: 68
Tue: 71
Wed: 75
Thu: 79
Fri: 74
Sat: 66
Total: 433
Average: 72.16666666666667
Highest: 79
Warm days: ['Wed', 'Thu', 'Fri']
[36, 39, 43, 47, 42, 34]`}],drillOutro:"Undo all four changes when you finish.",drills:[{text:"Change `enumerate(temps)` to `enumerate(temps, start=1)`. Predict the first of those lines.",edit:!0},{text:"Change `t > highest` to `t < highest`. Predict the line that starts `Highest:`.",edit:!0},{text:"Change `t >= 74` to `t < 70`. Predict the line that starts `Warm days:`.",edit:!0},{text:'Delete `"Sat"` and the comma in front of it from `days`. Predict how many lines the `zip` loop prints.',edit:!0}],breaks:[{text:"Change the last loop to the two lines below. This one is not an error. Read the last line of output.\n   ```python\n   for t in temps:\n       t = t - 32\n   ```",edit:!0},{text:"Change `range(len(temps))` to `range(len(temps) + 1)`.",edit:!0},{text:"Change `for i, t in enumerate(temps):` to `for i, t in temps:`.",edit:!0}],csq:[["When do I need the index?","Only when you change the list or need the position. Otherwise loop over the items."],["What does `zip` do when the lists differ in length?","It stops at the end of the shorter one."],["Is there a shortcut for the total?","`sum(temps)`. This exercise writes the loop out once."]],file:"ex09.py"}],reflect:[["The last line of your `ex08.py` output ends in `0`, and the program never called `temps.append(0)`. Which line put the 0 there?","read the last four lines of `ex08.py` and the last line of your output."],["In Break It 1 of Ex 9, the list printed unchanged. What did `t = t - 32` change instead?","read what Break It 1 printed and the two lines you typed."],["Add `print(sum(temps) / len(temps))` right under the line that prints `Average:` in `ex09.py`. Do the two lines match?","add the line, run `uv run ex09.py`, and compare the two lines."]],grading:[["Both programs run and both outputs match",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[8,"Lists"],[9,"Looping Over Lists"]],data:[]},{n:7,where:"site",day:"W3 Mon",minutes:45,points:10,exercises:[{n:10,title:"Functions",pre:"",programs:[{file:"ex10.py",code:`# ex10.py
def average(numbers):
    """Return the mean of a list of numbers."""
    return sum(numbers) / len(numbers)


def describe(numbers, label="scores", places=1):
    avg = average(numbers)
    print(f"{len(numbers)} {label}, average {avg:.{places}f}")


def shout(text):
    print(text.upper())


quizzes = [18, 15, 20]
print(average(quizzes))
describe(quizzes)
describe(quizzes, "quizzes")
describe(quizzes, places=3)
describe(label="points", numbers=[1, 2])

result = shout("no return here")
print(result)
print(average.__doc__)
`,cmd:"uv run ex10.py"}],runs:[{cmd:"uv run ex10.py",expect:`17.666666666666668
3 scores, average 17.7
3 quizzes, average 17.7
3 scores, average 17.667
2 points, average 1.5
NO RETURN HERE
None
Return the mean of a list of numbers.`}],note:"**A function with no `return` gives back `None`.** There is no return type and there are no parameter types.",drills:[{text:'Add `describe(quizzes, "quizzes", 0)` at the bottom.',edit:!0},{text:"Add `print(average([10]))`.",edit:!0},{text:"Add `print(describe(quizzes))`. Predict both lines it prints.",edit:!0},{text:"Add `print(average)` with no parentheses after `average`. Predict the first word of the output.",edit:!0}],breaks:[{text:"Add `average()` at the bottom.",edit:!0},{text:"Add `average([])`.",edit:!0},{text:"Add `describe(places=2)`.",edit:!0},{text:"Move the line `print(average(quizzes))` to the top of the file, above the first `def`.",edit:!0}],csq:[["Where does the function go?","Above the first line that calls it. Python reads the file from the top."],["What is the string under `def average`?","A docstring. It is the function's description, and `help(average)` prints it."],["Can two functions have the same name with different parameters?","No. The second `def` replaces the first. Use default values instead."]],file:"ex10.py"}],reflect:[["Your output has a line that says `None`. Which function produced it, and what is missing from that function?","find `None` in your output and the `print` that produced it."],["`describe(quizzes, places=3)` skips `label`. What did `label` equal inside the function for that call?","read the third `describe` line of your output."],["Change `return sum(numbers) / len(numbers)` to `sum(numbers) / len(numbers)` with no `return`. Run it. Give the last line of the error and say which line of the file it names.","edit the line, run `uv run ex10.py`, read the error from the bottom up, then put `return` back."]],grading:[["The program runs and its output matches",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[10,"Functions"]],data:[]},{n:8,where:"site",day:"W3 Wed",minutes:80,points:10,exercises:[{n:11,title:"Tuples and Unpacking",pre:"",programs:[{file:"ex11.py",code:`# ex11.py
def low_high(numbers):
    return min(numbers), max(numbers)


temps = [68, 71, 75, 79, 74, 66]

pair = low_high(temps)
print(pair, type(pair))
print(pair[0], pair[1])

low, high = low_high(temps)
print(low, high)

a = 1
b = 2
a, b = b, a
print(a, b)

point = (3, 4)
x, y = point
print(x + y)

first, *rest = temps
print(first, rest)

single = (5,)
not_a_tuple = (5)
print(type(single), type(not_a_tuple))

print(len(point), point + (5,), 4 in point)
`,cmd:"uv run ex11.py"}],runs:[{cmd:"uv run ex11.py",expect:`(66, 79) <class 'tuple'>
66 79
66 79
2 1
7
68 [71, 75, 79, 74, 66]
<class 'tuple'> <class 'int'>
2 (3, 4, 5) True`}],note:"**A function returns two values by returning one tuple.** The comma makes the tuple. The parentheses are optional.",drills:[{text:"Add `print(low_high([5]))` at the bottom.",edit:!0},{text:"Add `*start, last = temps` and then `print(start, last)`.",edit:!0},{text:'Add `name, score = "Ada", 90` and then `print(score, name)`.',edit:!0},{text:"Add `print(tuple(temps)[:2], list(point))`.",edit:!0}],breaks:[{text:"Add `point[0] = 10` at the bottom.",edit:!0},{text:"Add `low, high, middle = low_high(temps)`.",edit:!0},{text:"Add `x, y = (1, 2, 3)`.",edit:!0}],csq:[["When do I use a tuple and when a list?","A tuple for a fixed group of values that belong together, such as a pair. A list for a collection that grows or changes."],["Can I change a tuple?","No. Make a new one."],["Why the comma in `(5,)`?","Without it, `(5)` is the number 5 in parentheses."]],file:"ex11.py"},{n:12,title:"Dictionaries",pre:"",programs:[{file:"ex12.py",code:`# ex12.py
scores = {"quiz 1": 18, "quiz 2": 15}

print(scores)
print(scores["quiz 1"])

scores["quiz 3"] = 20
scores["quiz 2"] = 16
print(scores, len(scores))

print("quiz 4" in scores)
print(scores.get("quiz 4"))
print(scores.get("quiz 4", 0))

del scores["quiz 1"]
print(scores)

for name in scores:
    print(name)

for name, points in scores.items():
    print(f"{name}: {points}")

print(list(scores.keys()), list(scores.values()), sum(scores.values()))

# Counting with a dictionary.
word = "mississippi"
counts = {}
for letter in word:
    counts[letter] = counts.get(letter, 0) + 1
print(counts)
`,cmd:"uv run ex12.py"}],runs:[{cmd:"uv run ex12.py",expect:`{'quiz 1': 18, 'quiz 2': 15}
18
{'quiz 1': 18, 'quiz 2': 16, 'quiz 3': 20} 3
False
None
0
{'quiz 2': 16, 'quiz 3': 20}
quiz 2
quiz 3
quiz 2: 16
quiz 3: 20
['quiz 2', 'quiz 3'] [16, 20] 36
{'m': 1, 'i': 4, 's': 4, 'p': 2}`}],note:"**`counts.get(letter, 0) + 1` is the counting line.** It reads the count so far, or 0 the first time, and stores one more.",drillOutro:'Change `word` back to `"mississippi"` when you finish.',drills:[{text:'Add `print(counts["s"], counts.get("z", 0))` at the bottom.',edit:!0},{text:'Change `word` to `"banana"`. Predict the last line.',edit:!0},{text:"Add `print(20 in scores, 20 in scores.values())`.",edit:!0},{text:"Add `print(max(counts, key=counts.get))`.",edit:!0}],breaks:[{text:'Add `print(scores["quiz 9"])` at the bottom.',edit:!0},{text:"Add `scores[[1, 2]] = 5`.",edit:!0},{text:"Change `counts.get(letter, 0) + 1` to `counts[letter] + 1`.",edit:!0}],csq:[["What is a dictionary for?","Looking a value up by its key instead of by its position. Curly braces make one and square brackets read and write it."],["Does a dictionary keep its order?","Yes. Items stay in the order they were added."],["What can be a key?","Strings, numbers, and tuples. Not lists."]],file:"ex12.py"}],reflect:[["`low_high(temps)` has one `return` line and the program stores the result in two names. What type did the function return?","read the first line of your `ex11.py` output."],["Your `counts` dictionary for `mississippi` has four keys. Why four, when the word has eleven letters?","read the last line of your `ex12.py` output."],["In Break It 3 of Ex 12, which letter was Python on when it failed, and why does `.get(letter, 0)` not fail there?","read the last line of what Break It 3 printed."]],grading:[["Both programs run and both outputs match",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[11,"Tuples and Unpacking"],[12,"Dictionaries"]],data:[]},{n:9,where:"site",day:"W3 Fri",minutes:80,points:10,exercises:[{n:13,title:"Reading Files",pre:"`data/alice.txt` is ready for your program to open. It is the full text of *Alice's Adventures in Wonderland* from Project Gutenberg.",programs:[{file:"ex13.py",code:`# ex13.py
with open("data/alice.txt", encoding="utf-8") as f:
    text = f.read()

print(type(text), len(text))
print(text[:32])

with open("data/alice.txt", encoding="utf-8") as f:
    lines = f.readlines()

print(type(lines), len(lines))
print(lines[0])
print(repr(lines[0]))
print(lines[0].strip())

count = 0
with open("data/alice.txt", encoding="utf-8") as f:
    for line in f:
        if "Alice" in line:
            count += 1
print("Lines that mention Alice:", count)

longest = ""
for line in lines:
    if len(line) > len(longest):
        longest = line
print(len(longest), longest.strip())

words = text.split()
print(len(words), words[:8])
`,cmd:"uv run ex13.py"}],runs:[{cmd:"uv run ex13.py",expect:`<class 'str'> 144392
ALICE'S ADVENTURES IN WONDERLAND
<class 'list'> 3334
ALICE'S ADVENTURES IN WONDERLAND

"ALICE'S ADVENTURES IN WONDERLAND\\n"
ALICE'S ADVENTURES IN WONDERLAND
Lines that mention Alice: 393
75 listen, the whole place around her became alive with the strange creatures
26444 ["ALICE'S", 'ADVENTURES', 'IN', 'WONDERLAND', 'Lewis', 'Carroll', 'CHAPTER', 'I.']`}],note:"**`with open(...) as f:` closes the file when the block ends.** Every line read from a file ends in `\\n` until you `strip()` it.",drills:[{text:'Add `print(text.count("Alice"))` at the bottom. Predict whether it is more or less than the number of lines that mention Alice.',edit:!0},{text:'Add `print(text.lower().count("rabbit"))`.',edit:!0},{text:"Add `print(repr(lines[1]))`.",edit:!0},{text:'Add `print(len([line for line in lines if line.strip() == ""]))`. It counts the blank lines. Predict whether it is more or less than 500.',edit:!0}],breaks:[{text:'Change the first `"data/alice.txt"` to `"data/alice.text"`.',edit:!0},{text:"Add `print(f.read())` at the bottom, with no indentation.",edit:!0},{text:"Add `print(lines[99999])`.",edit:!0}],csq:[['Why `encoding="utf-8"`?',"Windows picks a different default. Naming the encoding makes the file read the same on every computer."],["Where does Python look for `data/alice.txt`?","In the folder the program runs in. Here that is the top folder, and `data` is inside it."],["`read()` or `readlines()` or a loop?","`read()` gives one string, `readlines()` gives a list of lines, and the loop gives one line at a time without holding the whole file."]],file:"ex13.py"},{n:14,title:"Count the Words",pre:"",programs:[{file:"ex14.py",code:`# ex14.py
import string

with open("data/alice.txt", encoding="utf-8") as f:
    text = f.read()

# Step 1: split the text into lowercase words with the punctuation trimmed off.
words = []
for raw in text.split():
    word = raw.strip(string.punctuation).lower()
    if word != "":
        words.append(word)

print("Words:", len(words))

# Step 2: count each word.
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1

print("Different words:", len(counts))
print("alice:", counts["alice"])

# Step 3: find the most common word ten times.
# Deleting each winner lets the next pass find the next one.
print("Top ten:")
for rank in range(1, 11):
    best_word = ""
    best_count = 0
    for word, count in counts.items():
        if count > best_count:
            best_word = word
            best_count = count
    print(f"{rank:>2}. {best_word:<6} {best_count}")
    del counts[best_word]
`,cmd:"uv run ex14.py"}],runs:[{cmd:"uv run ex14.py",expect:`Words: 26384
Different words: 2775
alice: 385
Top ten:
 1. the    1630
 2. and    844
 3. to     721
 4. a      627
 5. she    537
 6. it     526
 7. of     508
 8. said   462
 9. i      400
10. alice  385`}],drillOutro:"Undo drills 2, 3, and 4 when you finish.",drills:[{text:"Add `print(string.punctuation)` at the bottom.",edit:!0},{text:'Change `if word != "":` to `if len(word) > 3:`. Predict whether `alice` makes the top ten.',edit:!0},{text:'Delete `.lower()` from Step 1 and change `counts["alice"]` to `counts["Alice"]`. Predict whether `Different words` goes up or down.',edit:!0},{text:"Change `range(1, 11)` to `range(1, 4)`.",edit:!0}],breaks:[{text:'Change `counts["alice"]` to `counts["computer"]`.',edit:!0},{text:"Delete the line `import string`.",edit:!0},{text:"Change `range(1, 11)` to `range(1, 100000)`. Read the last line of the error and the last rank that printed.",edit:!0}],csq:[["What does `strip(string.punctuation)` do?","It trims punctuation from both ends of the word and leaves the middle alone, so `don't` keeps its apostrophe."],["Why delete from `counts`?","So the next pass through the loop finds the next most common word."],["Is there a shorter way?","Yes, with `sorted` and a key function. That is Ex 19."]],file:"ex14.py"}],reflect:[["`repr(lines[0])` shows two characters at the end that `print(lines[0])` does not show as characters. What are they, and what did they do to the output of `print(lines[0])`?","compare the `print(lines[0])` and `print(repr(lines[0]))` lines of your `ex13.py` output."],["`ex13.py` and `ex14.py` both count words in the same file and print different totals. Which is larger, and which step of `ex14.py` explains the difference?","compare the last line of your `ex13.py` output with the `Words:` line of `ex14.py`."],['Add `print(counts.get("the", 0))` as the last line of `ex14.py`. What does it print, and why is it not the count from rank 1?',"add the line, run `uv run ex14.py`, and compare with the first line under `Top ten:`."]],grading:[["Both programs run and both outputs match",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[13,"Reading Files"],[14,"Count the Words"]],data:["data/alice.txt"]},{n:10,where:"site",day:"W4 Mon",minutes:45,points:10,exercises:[{n:15,title:"Lists of Dictionaries",pre:"The ten rows are real penguins from `data/penguins.csv`. `mass` is in grams.",programs:[{file:"ex15.py",code:`# ex15.py
penguins = [
    {"species": "Adelie", "island": "Torgersen", "mass": 3750},
    {"species": "Adelie", "island": "Torgersen", "mass": 3800},
    {"species": "Adelie", "island": "Biscoe", "mass": 3400},
    {"species": "Adelie", "island": "Dream", "mass": 3250},
    {"species": "Gentoo", "island": "Biscoe", "mass": 4500},
    {"species": "Gentoo", "island": "Biscoe", "mass": 5700},
    {"species": "Gentoo", "island": "Biscoe", "mass": 4450},
    {"species": "Chinstrap", "island": "Dream", "mass": 3500},
    {"species": "Chinstrap", "island": "Dream", "mass": 3900},
    {"species": "Chinstrap", "island": "Dream", "mass": 3650},
]

print(len(penguins))
print(penguins[0])
print(penguins[0]["species"], penguins[-1]["mass"])

total = 0
for p in penguins:
    total += p["mass"]
print("Average mass:", total / len(penguins))

heaviest = penguins[0]
for p in penguins:
    if p["mass"] > heaviest["mass"]:
        heaviest = p
print("Heaviest:", heaviest)

biscoe = []
for p in penguins:
    if p["island"] == "Biscoe":
        biscoe.append(p)
print("On Biscoe:", len(biscoe))

by_species = {}
for p in penguins:
    by_species[p["species"]] = by_species.get(p["species"], 0) + 1
print(by_species)

penguins.append({"species": "Gentoo", "island": "Biscoe", "mass": 5000})
penguins[0]["mass"] = 3800
print(len(penguins), penguins[0])
`,cmd:"uv run ex15.py"}],runs:[{cmd:"uv run ex15.py",expect:`10
{'species': 'Adelie', 'island': 'Torgersen', 'mass': 3750}
Adelie 3650
Average mass: 3990.0
Heaviest: {'species': 'Gentoo', 'island': 'Biscoe', 'mass': 5700}
On Biscoe: 4
{'Adelie': 4, 'Gentoo': 3, 'Chinstrap': 3}
11 {'species': 'Adelie', 'island': 'Torgersen', 'mass': 3800}`}],note:'**One dictionary is one row. The list is the table.** `penguins[0]["species"]` reads row 0, column `species`.',drillOutro:"Undo drills 2, 3, and 4 when you finish.",drills:[{text:'Add `print(penguins[4]["island"], penguins[5]["mass"])` at the bottom.',edit:!0},{text:'Change `p["island"] == "Biscoe"` to `p["island"] == "Torgersen"`. Predict the line that starts `On Biscoe:`.',edit:!0},{text:'Change `p["mass"] > heaviest["mass"]` to `p["mass"] < heaviest["mass"]`. Predict the line that starts `Heaviest:`.',edit:!0},{text:'Change `by_species[p["species"]] = by_species.get(p["species"], 0) + 1` so that both `"species"` say `"island"`. Predict the dictionary it prints.',edit:!0,say:!0}],breaks:[{text:'Add `print(penguins[0]["weight"])` at the bottom.',edit:!0},{text:'Add `print(penguins["species"])`.',edit:!0},{text:"Delete the comma at the end of the first row.",edit:!0}],csq:[["Why not one class per row?","A dictionary needs no class definition, and files such as CSV and JSON load straight into this shape. Classes come in Ex 22."],["Is the comma after the last row a mistake?","No. Python allows a trailing comma, and it makes adding a row easier."],["Did `heaviest = p` copy the row?","No. `heaviest` is another name for the same dictionary."]],file:"ex15.py"}],reflect:[["The last line of your output shows row 0 with a mass of 3800. Which line of the program changed it, and how many square brackets does that line use to reach the number?","read the last three lines of `ex15.py`."],["Your `by_species` dictionary was built with the same counting line as `mississippi` in Ex 12. What plays the part of the letter here?","compare the `by_species` loop with the counting loop in `ex12.py`."],["Add `print(heaviest is penguins[5])` as the last line. What does it print, and what does that say about `heaviest = p`?","add the line and run `uv run ex15.py`."]],grading:[["The program runs and its output matches",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[15,"Lists of Dictionaries"]],data:["data/penguins.csv"]},{n:11,where:"site",day:"W4 Wed",minutes:80,points:10,exercises:[{n:16,title:"Files and CSV by Hand",pre:"`data/penguins.csv` has 344 penguins and a header row. Missing values are written `NA`.",programs:[{file:"ex16.py",code:`# ex16.py
rows = []
skipped = 0

with open("data/penguins.csv", encoding="utf-8") as f:
    header = f.readline().strip().split(",")
    for line in f:
        parts = line.strip().split(",")
        if "NA" in parts:
            skipped += 1
            continue
        row = {
            "species": parts[0],
            "island": parts[1],
            "bill_length_mm": float(parts[2]),
            "bill_depth_mm": float(parts[3]),
            "flipper_length_mm": int(parts[4]),
            "body_mass_g": int(parts[5]),
            "sex": parts[6],
            "year": int(parts[7]),
        }
        rows.append(row)

print(header)
print("Kept:", len(rows), "Skipped:", skipped)
print(rows[0])

with open("data/penguins_clean.csv", "w", encoding="utf-8") as f:
    f.write(",".join(header) + "\\n")
    for row in rows:
        values = []
        for name in header:
            values.append(str(row[name]))
        f.write(",".join(values) + "\\n")

with open("data/penguins_clean.csv", encoding="utf-8") as f:
    print(len(f.readlines()))
`,cmd:"uv run ex16.py"}],runs:[{cmd:"uv run ex16.py",expect:`['species', 'island', 'bill_length_mm', 'bill_depth_mm', 'flipper_length_mm', 'body_mass_g', 'sex', 'year']
Kept: 333 Skipped: 11
{'species': 'Adelie', 'island': 'Torgersen', 'bill_length_mm': 39.1, 'bill_depth_mm': 18.7, 'flipper_length_mm': 181, 'body_mass_g': 3750, 'sex': 'male', 'year': 2007}
334`}],note:"**Everything read from a file is a string.** `float()` and `int()` turn the number columns into numbers, and `str()` turns them back for writing.",drillOutro:"Undo drill 3 when you finish.",breakOutro:"A failed run leaves `data/penguins_clean.csv` cut short. Undo the last change and run `uv run ex16.py` once more so the file is rebuilt.",drills:[{text:'Add `print(rows[0]["body_mass_g"] + rows[1]["body_mass_g"])` at the bottom.',edit:!0},{text:'Add `print(",".join(["a", "b", "c"]), "a,b,c".split(","))`.',edit:!0},{text:"Change `int(parts[5])` to `parts[5]`. Predict what `rows[0]` shows for `body_mass_g`.",edit:!0},{text:'Add `print(rows[-1]["species"], len(header), len(rows[-1]))`.',edit:!0}],breaks:[{text:'Delete the three lines that start at `if "NA" in parts:`.',edit:!0},{text:'Delete `, "w"` from the `open` that writes.',edit:!0},{text:"Change `str(row[name])` to `row[name]`.",edit:!0}],csq:[['What does `"w"` do to a file that already exists?','It empties it first. `"a"` adds to the end instead.'],["Why not always split on commas?",'A value with a comma inside it, such as `"Smith, Jane"`, would split in two. The `csv` module in Ex 17 handles that.']],file:"ex16.py"},{n:17,title:"The csv and json Modules",pre:"",programs:[{file:"ex17.py",code:`# ex17.py
import csv
import json

rows = []
with open("data/penguins.csv", encoding="utf-8", newline="") as f:
    for row in csv.DictReader(f):
        if "NA" in row.values():
            continue
        row["bill_length_mm"] = float(row["bill_length_mm"])
        row["bill_depth_mm"] = float(row["bill_depth_mm"])
        row["flipper_length_mm"] = int(row["flipper_length_mm"])
        row["body_mass_g"] = int(row["body_mass_g"])
        row["year"] = int(row["year"])
        rows.append(row)

print(len(rows))
print(rows[0])

with open("data/penguins.json", "w", encoding="utf-8") as f:
    json.dump(rows, f, indent=2)

with open("data/penguins.json", encoding="utf-8") as f:
    loaded = json.load(f)

print(type(loaded), len(loaded))
print(loaded[0] == rows[0])
print(json.dumps(loaded[0]))

with open("data/penguins_small.csv", "w", encoding="utf-8", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["species", "body_mass_g"])
    writer.writeheader()
    for row in rows[:3]:
        writer.writerow({"species": row["species"], "body_mass_g": row["body_mass_g"]})

with open("data/penguins_small.csv", encoding="utf-8") as f:
    print(f.read())
`,cmd:"uv run ex17.py"}],runs:[{cmd:"uv run ex17.py",expect:`333
{'species': 'Adelie', 'island': 'Torgersen', 'bill_length_mm': 39.1, 'bill_depth_mm': 18.7, 'flipper_length_mm': 181, 'body_mass_g': 3750, 'sex': 'male', 'year': 2007}
<class 'list'> 333
True
{"species": "Adelie", "island": "Torgersen", "bill_length_mm": 39.1, "bill_depth_mm": 18.7, "flipper_length_mm": 181, "body_mass_g": 3750, "sex": "male", "year": 2007}
species,body_mass_g
Adelie,3750
Adelie,3800
Adelie,3250`}],note:"**`csv.DictReader` gives one dictionary per row, keyed by the header.** The values are still strings. **JSON keeps the types:** a number saved with `json.dump` comes back as a number.",drillOutro:"Put the `year` line back when you finish.",breakOutro:"Undo the last change and run `uv run ex17.py` once more so the three data files are rebuilt.",drills:[{text:'Add `print(type(loaded[0]["body_mass_g"]), type(loaded[0]["species"]))` at the bottom.',edit:!0},{text:'Add `print(json.dumps({"ok": True, "none": None, "pair": (1, 2)}))`. Predict how `True`, `None`, and the tuple are written.',edit:!0},{text:'Add `print(json.loads("[1, 2.5, \\"three\\", null, false]"))`.',edit:!0},{text:'Delete the line `row["year"] = int(row["year"])`. Predict what `rows[0]` shows for `year`.',edit:!0}],breaks:[{text:'Change `"data/penguins.json"` in the `json.load` block to `"data/penguins.csv"`.',edit:!0},{text:'Change `row["body_mass_g"] = int(row["body_mass_g"])` so the second one says `row["body_mass"]`.',edit:!0},{text:'In `writer.writerow`, add `"island": row["island"]` to the dictionary.',edit:!0}],csq:[['Why `newline=""`?',"The `csv` module handles line endings itself. Without it, Windows writes a blank line between rows."],["`dump` or `dumps`?","`dump` writes to a file. `dumps` returns a string. `load` and `loads` are the same pair for reading."],["Is JSON the same as a Python dictionary?","Close. JSON writes `true`, `false`, and `null`, uses double quotes only, and has no tuples."]],file:"ex17.py"}],reflect:[["`ex16.py` kept some rows and skipped others. Do the two numbers add up to 344, and what does the last line of the output count that makes it one more than `Kept`?","read the `Kept:` line and the last line of your `ex16.py` output."],["`rows[0]` prints in both exercises. In which one did you write less code to get it, and which lines of `ex16.py` did `csv.DictReader` replace?","put `ex16.py` and `ex17.py` side by side."],["Open `data/penguins.json` and `data/penguins_clean.csv`. How is `body_mass_g` for the first penguin written in each file, and which file tells you it is a number?","run `ex16.py` and `ex17.py`. Under the output is a list of the files each one wrote. Open them there and read the first record of each."]],grading:[["Both programs run and both outputs match",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[16,"Files and CSV by Hand"],[17,"The csv and json Modules"]],data:["data/penguins.csv","data/penguins.json","data/penguins_clean.csv","data/penguins_small.csv"]},{n:12,where:"site",day:"W4 Fri",minutes:80,points:10,exercises:[{n:18,title:"Comprehensions",pre:"Each numbered pair prints the same thing twice: once from a loop you have written before, once from a comprehension.",programs:[{file:"ex18.py",code:`# ex18.py
temps = [68, 71, 75, 79, 74, 66]
days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

# 1. Change every item.
celsius = []
for t in temps:
    celsius.append(round((t - 32) * 5 / 9, 1))
print(celsius)
print([round((t - 32) * 5 / 9, 1) for t in temps])

# 2. Keep some items.
warm = []
for t in temps:
    if t >= 74:
        warm.append(t)
print(warm)
print([t for t in temps if t >= 74])

# 3. Loop over two lists at once.
warm_days = []
for day, t in zip(days, temps):
    if t >= 74:
        warm_days.append(day)
print(warm_days)
print([day for day, t in zip(days, temps) if t >= 74])

# 4. Build a dictionary.
by_day = {}
for day, t in zip(days, temps):
    by_day[day] = t
print(by_day)
print({day: t for day, t in zip(days, temps)})

# 5. Change and keep in one pass.
raw = ["The", "Rabbit-Hole.", "(Alice)", "--"]
words = []
for r in raw:
    w = r.strip(".()-").lower()
    if w != "":
        words.append(w)
print(words)
print([r.strip(".()-").lower() for r in raw if r.strip(".()-") != ""])

print(sum(t for t in temps if t >= 74))
print(len([t for t in temps if t < 70]))
`,cmd:"uv run ex18.py"}],runs:[{cmd:"uv run ex18.py",expect:`[20.0, 21.7, 23.9, 26.1, 23.3, 18.9]
[20.0, 21.7, 23.9, 26.1, 23.3, 18.9]
[75, 79, 74]
[75, 79, 74]
['Wed', 'Thu', 'Fri']
['Wed', 'Thu', 'Fri']
{'Mon': 68, 'Tue': 71, 'Wed': 75, 'Thu': 79, 'Fri': 74, 'Sat': 66}
{'Mon': 68, 'Tue': 71, 'Wed': 75, 'Thu': 79, 'Fri': 74, 'Sat': 66}
['the', 'rabbit-hole', 'alice']
['the', 'rabbit-hole', 'alice']
228
2`}],note:"**Read a comprehension from the middle.** `[t * 2 for t in temps if t > 70]`: for each `t` in `temps`, if `t > 70`, put `t * 2` in the new list.",drills:[{text:"Add `print([len(d) for d in days])` at the bottom.",edit:!0},{text:'Add `print([d.upper() for d in days if d.startswith("T")])`.',edit:!0},{text:"Add `print([i for i in range(10) if i % 3 == 0])`.",edit:!0},{text:"Add `print({t: t >= 74 for t in temps})`.",edit:!0},{text:"Add `print([[row, col] for row in range(2) for col in range(2)])`.",edit:!0}],breaks:[{text:"Add `print([t for t in temp])` at the bottom.",edit:!0},{text:"Add `print([for t in temps: t])`.",edit:!0},{text:"Add `print([t if t >= 74 for t in temps])`.",edit:!0}],csq:[["Is a comprehension faster?","A little. The reason to use one is that it says change, keep, or both in one line."],["When should I keep the loop?","When the body needs more than one step, or the line gets too long to read."],["Where does the `if` go?","At the end, after the `for`."]],file:"ex18.py"},{n:19,title:"Sorting and Key Functions",pre:"",programs:[{file:"ex19.py",code:`# ex19.py
import csv

libraries = ["pandas", "NumPy", "scikit-learn", "uv", "PyTorch"]

print(sorted(libraries))
print(sorted(libraries, key=len))
print(sorted(libraries, key=str.lower))
print(sorted(libraries, key=len, reverse=True))
print(min(libraries, key=len), max(libraries, key=len))


def last_letter(word):
    return word[-1]


print(sorted(libraries, key=last_letter))
print(sorted(libraries, key=lambda word: word[-1]))

rows = []
with open("data/penguins.csv", encoding="utf-8", newline="") as f:
    for row in csv.DictReader(f):
        if "NA" not in row.values():
            row["body_mass_g"] = int(row["body_mass_g"])
            rows.append(row)

by_mass = sorted(rows, key=lambda r: r["body_mass_g"])
print(by_mass[0]["species"], by_mass[0]["body_mass_g"])
print(by_mass[-1]["species"], by_mass[-1]["body_mass_g"])

heaviest = max(rows, key=lambda r: r["body_mass_g"])
print(heaviest["species"], heaviest["island"], heaviest["body_mass_g"])

by_species_then_mass = sorted(rows, key=lambda r: (r["species"], r["body_mass_g"]))
for r in by_species_then_mass[:3]:
    print(r["species"], r["body_mass_g"])

top3 = sorted(rows, key=lambda r: r["body_mass_g"], reverse=True)[:3]
print([r["body_mass_g"] for r in top3])
print(sum(r["body_mass_g"] for r in rows) / len(rows))
`,cmd:"uv run ex19.py"}],runs:[{cmd:"uv run ex19.py",expect:`['NumPy', 'PyTorch', 'pandas', 'scikit-learn', 'uv']
['uv', 'NumPy', 'pandas', 'PyTorch', 'scikit-learn']
['NumPy', 'pandas', 'PyTorch', 'scikit-learn', 'uv']
['scikit-learn', 'PyTorch', 'pandas', 'NumPy', 'uv']
uv scikit-learn
['PyTorch', 'scikit-learn', 'pandas', 'uv', 'NumPy']
['PyTorch', 'scikit-learn', 'pandas', 'uv', 'NumPy']
Chinstrap 2700
Gentoo 6300
Gentoo Biscoe 6300
Adelie 2850
Adelie 2850
Adelie 2900
[6300, 6050, 6000]
4207.057057057057`}],note:'**`key=` takes a function.** Python calls it on every item and sorts by what it returns. `lambda r: r["body_mass_g"]` is a function with no name: it takes `r` and returns `r["body_mass_g"]`.',drills:[{text:'Add `print(sorted(libraries, key=lambda word: word.count("n")))` at the bottom.',edit:!0},{text:'Add `print(sorted([3, 1, 2], reverse=True), sorted("uv"))`.',edit:!0},{text:"Add `print(libraries.sort())`. Then add `print(libraries)` under it. Predict both lines.",edit:!0},{text:'Add `lightest = min(rows, key=lambda r: r["body_mass_g"])` and then `print(lightest["species"], lightest["body_mass_g"])`.',edit:!0}],breaks:[{text:"Add `print(sorted(rows)[0])` at the bottom.",edit:!0},{text:'Add `print(sorted([1, "2", 3]))`.',edit:!0},{text:'Add `print(max(rows, key=lambda r: r["mass"]))`.',edit:!0}],csq:[["Why does `PyTorch` sort before `pandas`?","Capital letters sort before lowercase ones. `key=str.lower` ignores case."],["`sorted(x)` or `x.sort()`?","`sorted` returns a new list and works on anything you can loop over. `.sort()` changes a list in place and returns `None`."],["When do I write a `def` and when a `lambda`?","A `lambda` for one short expression used once. A `def` for anything longer or reused."]],file:"ex19.py"}],reflect:[['Pair 5 in `ex18.py` calls `r.strip(".()-")` twice in the comprehension and once in the loop. Which version would you keep in a real program, and why?',"read pair 5 of your `ex18.py`."],["`sorted(libraries, key=last_letter)` and the `lambda` line under it print the same list. What is the name of the function in the second one?","read the two lines of code and the two lines of output."],['Change `(r["species"], r["body_mass_g"])` to `(r["body_mass_g"], r["species"])` and run it. What is the first of the three species lines now, and what does the order inside the tuple control?',"edit the line, run `uv run ex19.py`, compare with your output, then put it back."]],grading:[["Both programs run and both outputs match",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[18,"Comprehensions"],[19,"Sorting and Key Functions"]],data:["data/penguins.csv"]},{n:13,where:"site",day:"W5 Mon",minutes:45,points:10,exercises:[{n:20,title:"Errors and Tracebacks",pre:"",programs:[{file:"ex20.py",code:`# ex20.py
import sys


def to_number(text):
    return int(text)


def lookup(table, key):
    return table[key]


def read_first_line(path):
    with open(path, encoding="utf-8") as f:
        return f.readline()


def run(choice):
    scores = {"quiz 1": 18}
    temps = [68, 71]
    if choice == 1:
        return to_number("ten")
    if choice == 2:
        return lookup(scores, "quiz 9")
    if choice == 3:
        return read_first_line("data/missing.txt")
    if choice == 4:
        return temps[5]
    if choice == 5:
        return "total: " + 5
    if choice == 6:
        return temps.push(1)


print(run(int(sys.argv[1])))
`,cmd:"uv run ex20.py 1",head:"Part 1. Type this",pre:"It fails on purpose, six different ways."},{file:"ex20b.py",code:`# ex20b.py
def to_number(text):
    try:
        return int(text)
    except ValueError:
        print(f"{text!r} is not a whole number. Using 0.")
        return 0


def lookup(table, key):
    try:
        return table[key]
    except KeyError as error:
        print("No such key:", error)
        return None


def read_first_line(path):
    try:
        with open(path, encoding="utf-8") as f:
            return f.readline().strip()
    except FileNotFoundError:
        print(f"{path} is not there.")
        return ""


scores = {"quiz 1": 18}
print(to_number("10") + to_number("ten"))
print(lookup(scores, "quiz 1"), lookup(scores, "quiz 9"))
print(read_first_line("data/alice.txt"))
print(read_first_line("data/missing.txt"))
print("Still running.")
`,cmd:"uv run ex20b.py",head:"Part 2. Type this"}],runs:[{cmd:"uv run ex20.py 1",fails:!0,after:"**Read a traceback from the bottom up.** The last line names the error. The `File` line above it is where the error happened. Each `File` line above that is the call that led there.\n\nRun it five more times, with `2`, `3`, `4`, `5`, and `6` in place of `1`. For each run, fill in one row of the table.",table:{id:"tb",rows:6,cols:["Last line of the traceback","Line number in the bottom `File` line","Function"]},expect:`Traceback (most recent call last):
  File "/python-for-ai/ex20.py", line 35, in <module>
    print(run(int(sys.argv[1])))
          ~~~^^^^^^^^^^^^^^^^^^
  File "/python-for-ai/ex20.py", line 22, in run
    return to_number("ten")
  File "/python-for-ai/ex20.py", line 6, in to_number
    return int(text)
ValueError: invalid literal for int() with base 10: 'ten'`},{cmd:"uv run ex20b.py",expect:`'ten' is not a whole number. Using 0.
10
No such key: 'quiz 9'
18 None
ALICE'S ADVENTURES IN WONDERLAND
data/missing.txt is not there.

Still running.`}],note:"**`except` catches only the error it names.** Any other error still stops the program.",drills:[{text:'Add `print(to_number("3.5"))` at the bottom.',edit:!0},{text:'Add `print(to_number(" 42 "))`.',edit:!0},{text:'Add `print(lookup(scores, "QUIZ 1"))`.',edit:!0},{text:"Add `print(lookup([10, 20], 1))`. The first argument is a list this time.",edit:!0}],breaks:[{text:"Change `except ValueError:` to `except KeyError:`.",edit:!0},{text:"Add `print(to_number(None))` at the bottom.",edit:!0},{text:"Add `print(lookup([10, 20], 5))`.",edit:!0}],csq:[["Should I wrap everything in `try`?","No. Catch the errors you expect and can do something about. Let the rest stop the program so you see them."],["Can I write `except:` with no name?","It runs, and it also hides typos and every other mistake. Name the error."],["What is `as error`?","The error object. Printing it shows the message from the last line of the traceback."]],file:"ex20b.py"}],reflect:[["In your table, runs 1, 2, and 3 name a line inside a small function, and runs 4, 5, and 6 name a line inside `run`. For run 1, which line called `to_number`, and where in the traceback did you find it?","read the `File` lines of the run 1 traceback from the bottom up."],["`ex20b.py` prints `Still running.` and `ex20.py` never gets that far. What is different about what happens after the error in each file?","compare the last line of each program's output."],['In Break It 1, `to_number("ten")` crashed even though the call sits inside a `try`. Why did the `except` not catch it?',"read the last line of what Break It 1 printed and the `except` line you changed."]],grading:[["`ex20.py` table filled in for all six runs",3],["`ex20b.py` runs and its output matches",2],["Study Drills and Break It",2],["Reflection Questions",3]],titles:[[20,"Errors and Tracebacks"]],data:["data/alice.txt"]},{n:14,where:"site",day:"W5 Wed",minutes:80,points:10,exercises:[{n:21,title:"Modules and Main",pre:"",programs:[{file:"stats.py",code:`# stats.py
def mean(numbers):
    """Return the average of a list of numbers."""
    return sum(numbers) / len(numbers)


def median(numbers):
    """Return the middle value, or the mean of the two middle values."""
    ordered = sorted(numbers)
    middle = len(ordered) // 2
    if len(ordered) % 2 == 1:
        return ordered[middle]
    return (ordered[middle - 1] + ordered[middle]) / 2


def spread(numbers):
    """Return the largest value minus the smallest."""
    return max(numbers) - min(numbers)


if __name__ == "__main__":
    print("stats.py was run directly.")
    print(mean([1, 2, 3, 4]), median([1, 2, 3, 4]), spread([1, 2, 3, 4]))
`,cmd:"uv run stats.py",head:"Type this first",pre:"Any `.py` file is a module that other files can import."},{file:"ex21.py",code:`# ex21.py
import math
import random

import stats
from stats import median, spread

temps = [68, 71, 75, 79, 74, 66]

print(stats.mean(temps))
print(median(temps), spread(temps))
print(stats.__name__, __name__)
print(stats.mean.__doc__)

print(math.sqrt(16), math.pi)
random.seed(7)
print(random.randint(1, 6), random.choice(temps))
`,cmd:"uv run ex21.py",head:"Type this second"}],runs:[{cmd:"uv run ex21.py",expect:`72.16666666666667
72.5 13
stats __main__
Return the average of a list of numbers.
4.0 3.141592653589793
3 71`},{cmd:"uv run stats.py",before:"Now run the module by itself. Change the command to:",after:'**`__name__` is `"__main__"` in the file you run and the module\'s name in a file you import.** The last block of `stats.py` runs only when you run `stats.py` itself.',expect:`stats.py was run directly.
2.5 2.5 3`}],drillOutro:"Undo drills 3 and 4 when you finish.",drills:[{text:"Add `print(median([5, 1]), median([5]))` at the bottom.",edit:!0},{text:"Add `print(math.floor(2.7), math.ceil(2.1))`.",edit:!0},{text:"Change `random.seed(7)` to `random.seed(8)`. Predict whether the last line changes.",edit:!0},{text:"Change `import stats` to `import stats as st` and `stats.mean(temps)` to `st.mean(temps)`. Leave the other `stats.` lines alone and predict the error.",edit:!0}],breaks:[{text:"Change `import stats` to `import statz`.",edit:!0},{text:"Add `print(stats.mode(temps))` at the bottom.",edit:!0},{text:'In `stats.py`, delete the line `if __name__ == "__main__":` and remove the indentation from the two lines under it. Run `uv run ex21.py`. This one is not an error. Read the first two lines of output, then put `stats.py` back.',edit:!0}],csq:[["Where does Python look for `stats`?","First in the folder of the file you ran, then in the installed packages."],["`import stats` or `from stats import median`?","Both work. The first keeps the module name in front of every call, which shows where a function came from."],["What happens if I name a file `random.py`?","`import random` finds your file instead of Python's. Do not name a file after a module you use."]],file:"ex21.py"},{n:22,title:"Classes",pre:"",programs:[{file:"ex22.py",code:`# ex22.py
class Penguin:
    """One penguin from the data set."""

    count = 0

    def __init__(self, species, island, mass):
        self.species = species
        self.island = island
        self.mass = mass
        Penguin.count += 1

    def describe(self):
        return f"{self.species} from {self.island}, {self.mass} g"

    def is_heavier_than(self, other):
        return self.mass > other.mass

    def feed(self, grams):
        self.mass += grams


a = Penguin("Adelie", "Torgersen", 3750)
g = Penguin("Gentoo", "Biscoe", 5700)

print(a.describe())
print(g.describe())
print(g.is_heavier_than(a))
a.feed(200)
print(a.mass)
print(Penguin.count)
print(type(a), isinstance(a, Penguin))
print(Penguin.describe(g))

a.name = "Pip"
print(a.name, a.__dict__)
print(a)
`,cmd:"uv run ex22.py"}],runs:[{cmd:"uv run ex22.py",expect:`Adelie from Torgersen, 3750 g
Gentoo from Biscoe, 5700 g
True
3950
2
<class '__main__.Penguin'> True
Gentoo from Biscoe, 5700 g
Pip {'species': 'Adelie', 'island': 'Torgersen', 'mass': 3950, 'name': 'Pip'}
<__main__.Penguin object at 0xeebd40>`}],seeTail:"The number after `at` on the last line is a memory address. Yours will differ.",note:"**`__init__` is the constructor and `self` is the object.** Every method lists `self` first, and every attribute is written `self.name`. There is no `new`, nothing is private, and a class has one `__init__`.",drills:[{text:"Add `print(g.mass - a.mass)` at the bottom.",edit:!0},{text:'Add `c = Penguin("Chinstrap", "Dream", 3500)` and then `print(Penguin.count, c.count)`.',edit:!0},{text:"Add `b = a`, then `b.feed(1000)`, then `print(a.mass)`.",edit:!0},{text:"Add `print(a.is_heavier_than(a), g.describe().upper())`.",edit:!0}],breaks:[{text:"Change `def describe(self):` to `def describe():`.",edit:!0},{text:'Add `p = Penguin("Adelie")` at the bottom.',edit:!0},{text:"Add `print(g.weight)`.",edit:!0},{text:'Add `n = new Penguin("Adelie", "Dream", 3000)`.',edit:!0}],csq:[["Why do I type `self` everywhere?","Python passes the object to the method as the first argument and does not hide it. `a.describe()` is `Penguin.describe(a)`."],["How do I make an attribute private?","You do not. A name that starts with one underscore, such as `_mass`, tells other programmers to leave it alone."],["Can I add an attribute after the object is made?",'Yes, as `a.name = "Pip"` shows. Set every attribute in `__init__` anyway, so every object has the same ones.']],file:"ex22.py"}],reflect:[["`print(stats.__name__, __name__)` printed two different words from the same variable name. Which file does each word describe?","read the third line of your `ex21.py` output."],["In Break It 3 of Ex 21, two extra lines printed before the first line of `ex21.py`. Which statement in `ex21.py` caused them?","read what Break It 3 printed and the top of `ex21.py`."],["`a.describe()` and `Penguin.describe(g)` both worked in `ex22.py`. In the second call, what did `self` equal?","read the `Penguin.describe(g)` line of your output and the `def describe(self)` line."]],grading:[["Both programs run and both outputs match",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[21,"Modules and Main"],[22,"Classes"]],data:[]},{n:15,where:"site",day:"W5 Fri",minutes:80,points:10,exercises:[{n:23,title:"More Classes",pre:"",programs:[{file:"ex23.py",code:`# ex23.py
from dataclasses import dataclass


class Penguin:
    def __init__(self, species, island, mass):
        self.species = species
        self.island = island
        self.mass = mass

    def __repr__(self):
        return f"Penguin({self.species!r}, {self.island!r}, {self.mass})"

    def __eq__(self, other):
        return (self.species, self.island, self.mass) == (other.species, other.island, other.mass)


a = Penguin("Adelie", "Torgersen", 3750)
b = Penguin("Adelie", "Torgersen", 3750)
print(a)
print([a, b])
print(a == b, a is b)


# The same class as a dataclass. Python writes __init__, __repr__, and __eq__.
@dataclass
class Bird:
    species: str
    island: str
    mass: int = 0

    def describe(self):
        return f"{self.species} from {self.island}, {self.mass} g"


c = Bird("Gentoo", "Biscoe", 5700)
d = Bird("Gentoo", "Biscoe", 5700)
print(c)
print(c == d, c is d)
print(c.describe())
print(Bird("Chinstrap", "Dream"))

flock = [Bird("Adelie", "Dream", 3250), c, Bird("Chinstrap", "Dream", 3500)]
print(max(flock, key=lambda bird: bird.mass))
print(sorted(flock, key=lambda bird: bird.mass)[0].species)
`,cmd:"uv run ex23.py"}],runs:[{cmd:"uv run ex23.py",expect:`Penguin('Adelie', 'Torgersen', 3750)
[Penguin('Adelie', 'Torgersen', 3750), Penguin('Adelie', 'Torgersen', 3750)]
True False
Bird(species='Gentoo', island='Biscoe', mass=5700)
True False
Gentoo from Biscoe, 5700 g
Bird(species='Chinstrap', island='Dream', mass=0)
Bird(species='Gentoo', island='Biscoe', mass=5700)
Adelie`}],note:"**`__repr__` is what `print` shows and `__eq__` is what `==` runs.** `is` asks a different question: are these two names the same object?",drillOutro:"Put `__eq__` and `__repr__` back when you finish.",drills:[{text:"Delete the two lines of `__eq__` from `Penguin`. Predict the line that prints `a == b, a is b`.",edit:!0},{text:"Delete the two lines of `__repr__` from `Penguin`. Predict the first word of the first line of output.",edit:!0},{text:'Add `print(Bird("a", "b", "heavy"))` at the bottom. `mass` is marked `int`. Predict whether this is an error.',edit:!0},{text:"Add `c.mass = 6000` and then `print(c, c == d)`.",edit:!0}],breaks:[{text:'Add `print(Bird("Gentoo"))` at the bottom.',edit:!0},{text:"Delete the line `@dataclass`.",edit:!0},{text:"In `Bird`, move `mass: int = 0` above `species: str`.",edit:!0}],csq:[["What does `!r` do in the f-string?","It shows the value the way you would type it in code, with quotation marks around a string."],["Do the type hints in a dataclass check anything?","No. They are labels. Drill 3 shows a string stored in an `int` field."],["When do I write a class and when a dictionary?","A dictionary for rows loaded from a file. A class when the data comes with its own functions."]],file:"ex23.py"},{n:24,title:"Tests with pytest",pre:"`stats.py` from Ex 21 is the code under test. It is still here, in its own tab.",programs:[{file:"test_stats.py",code:`# test_stats.py
from stats import mean, median, spread


def test_mean():
    assert mean([1, 2, 3, 4]) == 2.5


def test_median_odd():
    assert median([5, 1, 3]) == 3


def test_median_even():
    assert median([4, 1, 3, 2]) == 2.5


def test_spread():
    assert spread([68, 71, 75, 79, 74, 66]) == 12


def test_mean_of_one():
    assert mean([10]) == 10
`,cmd:"uv run --with pytest pytest test_stats.py",pre:"One of the five tests is wrong on purpose.",uses:["stats.py"]}],runs:[{cmd:"uv run --with pytest pytest test_stats.py",last:"1 failed, 4 passed",fails:!0,see:"A report whose last line says `1 failed, 4 passed`.",after:"**A test is a function whose name starts with `test_`.** `assert` passes when the expression after it is true and fails when it is false. pytest finds every `test_` function in every file named `test_*.py` and runs them all."},{cmd:"uv run --with pytest pytest test_stats.py",last:"6 passed",see:"A last line that says `6 passed`.",before:"### Fix it\n\nRead the `E` line. The left number is what `spread` returned. Check it by hand: 79 minus 66. The code is right and the test is wrong. Change `12` to `13` in `test_spread` and run it again. The last line says `5 passed`.\n\n### Test for an error\n\nAdd `import pytest` as the first line under the comment. Add this test at the bottom, then run it once more:\n\n```\ndef test_mean_of_nothing():\n    with pytest.raises(ZeroDivisionError):\n        mean([])\n```"}],drills:[{text:"Add ` -v` to the end of the command. Predict how many lines have the word `PASSED`."},{text:"In `stats.py`, change the last line of `median` to `return ordered[middle]`. Predict which test fails. Put the line back when you finish.",edit:!0}],breakIntro:"Make one change, run the tests, and undo the change.",breaks:[{text:"In `test_stats.py`, change `spread` to `spred` in the `from stats import` line.",edit:!0},{text:"Rename `test_mean` to `check_mean`. This one is not an error. Read the last line and write what is missing.",edit:!0,say:!0}],csq:[["Why `--with pytest`?","pytest is not part of Python. `--with pytest` tells uv to fetch it for this one command. Ex 25 installs it for good."],["Why `==` on a decimal like 2.5?","It is safe here because 2.5 is stored exactly. For results such as `0.1 + 0.2`, compare with `pytest.approx(0.3)`."],["How many asserts go in one test?","One idea per test. The name of a failing test should say what broke."]],file:"test_stats.py"}],reflect:[["`print(a == b, a is b)` and `print(c == d, c is d)` printed the same pair of words. You wrote `__eq__` for `Penguin`. Who wrote it for `Bird`?","compare the two classes in `ex23.py`."],["The first pytest run said `assert 13 == 12`. Which number came from your code and which from the test, and which one was wrong?","read the `E` line of your first run and check 79 minus 66 by hand."],["In Break It 2 of Ex 24 nothing failed. How would you notice in a real project that a test had stopped running?","compare the number in the last line of what Break It 2 printed with your last run."]],grading:[["`ex23.py` runs and its output matches",2],["`test_stats.py` has six passing tests",2],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[23,"More Classes"],[24,"Tests with pytest"]],data:[]},{n:16,where:"vscode",day:"W6 Mon",minutes:45,points:10,laptop:'This assignment is on your laptop, in VS Code. Type every command and every program. Every output, prediction, and answer goes under its heading in `evidence/A16.md`, in your repository.\n\n## Step 1. Make a branch\n\nOpen the `python-for-ai` folder in VS Code. Open a new terminal.\n\n```\ngit switch main\n```\n\n```\ngit pull\n```\n\n```\ngit switch -c a16\n```\n\n*You should see* `Switched to a new branch \'a16\'`.\n\n## Step 2. Get your files\n\nPress **Download my files** at the top of this page. Open the .zip file. Move every `.py` file from it into the top folder of `python-for-ai`.\n\n```\nuv run ex01.py\n```\n\n*You should see* the seven lines from Ex 1.\n\n## Ex 25 \xB7 Packages with uv\n\n## Step A. Make the repository a project\n\n```\nuv init --bare\n```\n\n*You should see*\n\n```\nInitialized project `python-for-ai`\n```\n\nOpen the new file `pyproject.toml`.\n\n*You should see* five lines. The number after `>=` may differ.\n\n```\n[project]\nname = "python-for-ai"\nversion = "0.1.0"\nrequires-python = ">=3.14"\ndependencies = []\n```\n\n## Step B. Type this\n\nMake `ex25.py`.\n\n```\n## ex25.py\nimport numpy as np\nimport requests\n\nprint("numpy", np.__version__)\nprint("requests", requests.__version__)\n\ntemps = [68, 71, 75, 79, 74, 66]\na = np.array(temps)\nprint(a)\nprint(a - 32)\nprint(a.mean(), a.max(), a.shape)\nprint(temps * 2)\nprint(a * 2)\n```\n\n```\nuv run ex25.py\n```\n\n*You should see* an error that ends with `ModuleNotFoundError: No module named \'numpy\'`. NumPy is not part of Python. Paste that line under `## Step B`.\n\n## Step C. Add the packages\n\n```\nuv add requests numpy\n```\n\n*You should see* lines that start with ` + `, one for each package installed. There are more than two, because `requests` needs other packages to work and uv installs them too. Paste the ` + ` lines under `## Step C`.\n\nTwo things are new in the folder: `.venv`, which holds the installed packages, and `uv.lock`, which records the exact version of each one.\n\n```\nuv run ex25.py\n```\n\n## You should see\n\nYour two version numbers may differ.\n\n```\nnumpy 2.5.5\nrequests 2.34.2\n[68 71 75 79 74 66]\n[36 39 43 47 42 34]\n72.16666666666667 79 (6,)\n[68, 71, 75, 79, 74, 66, 68, 71, 75, 79, 74, 66]\n[136 142 150 158 148 132]\n```\n\nPaste your output under `## Ex 25 output`.\n\n**A list times 2 repeats the list. A NumPy array times 2 doubles every number.**\n\n## Step D. Add pytest for good\n\n```\nuv add --dev pytest\n```\n\n```\nuv run pytest\n```\n\n*You should see* a last line that says `6 passed`. `--with pytest` is no longer needed.\n\nOpen `pyproject.toml` again.\n\n*You should see* the packages you asked for. Your version numbers may differ.\n\n```\n[project]\nname = "python-for-ai"\nversion = "0.1.0"\nrequires-python = ">=3.14"\ndependencies = [\n    "numpy>=2.5.5",\n    "requests>=2.34.2",\n]\n\n[dependency-groups]\ndev = [\n    "pytest>=9.2.0",\n]\n```\n\n## Study Drills\n\nWrite your prediction before you run each one. Then run it and paste what printed.\n\n1. Add `print(a[a > 72], a > 72)` at the bottom of `ex25.py`.\n2. Add `print(type(a), a.dtype, np.array([1.5, 2]).dtype)`.\n\n## Break It\n\nMake one change, run it, paste the last line of the error, and undo the change.\n\n1. Add `import pandas` at the bottom of `ex25.py`.\n2. Run `uv remove numpy`, then `uv run ex25.py`. Paste the last line. Then run `uv add numpy` to put it back.\n\n## Common Student Questions\n\n**Do I commit `.venv`?** No. `.gitignore` already lists it. Commit `pyproject.toml` and `uv.lock`, and anyone can rebuild `.venv` from them with `uv sync`.\n\n**What is `np`?** The short name for NumPy that `import numpy as np` sets. Every NumPy program uses it.\n\n**Do my earlier exercises still run?** Yes. `uv run ex01.py` works the same inside the project.\n\n## Step 3. Commit, push, and open a pull request\n\n```\ngit add *.py pyproject.toml uv.lock evidence/A16.md\n```\n\n```\ngit commit -m "A16: ex25 and the uv project"\n```\n\n```\ngit push -u origin a16\n```\n\nOpen the link GitHub prints and click **Create pull request**.\n\n## Reflection Questions\n\nAnswer in `evidence/A16.md`.\n\n**1.** You asked for two packages in Step C and uv installed more than two. Which file lists only the ones you asked for, and which file lists all of them?\n*How to get it:* open `pyproject.toml` and `uv.lock` and search each for `idna`.\n\n**2.** `print(temps * 2)` and `print(a * 2)` use the same six numbers and the same operator. How do the two lines of output differ, and which one would you want for converting units?\n*How to get it:* read the last two lines of your `ex25.py` output.\n\n**3.** Run `git status --short` before you commit. `.venv` holds thousands of files and is not in the list. Which file keeps it out?\n*How to get it:* run the command, then open `.gitignore`.',titles:[[25,"Packages with uv"]],grading:[["Steps B and C pasted",2],["`ex25.py` runs and its output is pasted",2],["`pyproject.toml` and `uv.lock` are committed",1],["Study Drills and Break It",2],["Reflection Questions",3]],data:[]},{n:17,where:"site",day:"W6 Wed",minutes:80,points:10,exercises:[{n:26,title:"Symbol Review",pre:"Type the program. Then fill in the predictions from memory, one for each numbered line. The program does not run until all of them are in.",programs:[{file:"ex26.py",code:`# ex26.py
nums = [3, 1, 2]
word = "python"
row = {"species": "Adelie", "mass": 3750}

print(1, 7 // 2, 7 % 2, 7 / 2, 2 ** 3)
print(2, word[0], word[-1], word[1:3], word[::2])
print(3, len(word), word.upper(), "th" in word)
print(4, f"{len(nums)} items, mean {sum(nums) / len(nums):.1f}")
print(5, nums + [4], nums * 2)
print(6, sorted(nums), sorted(nums, reverse=True), nums)
print(7, [n * n for n in nums if n > 1])
print(8, row["mass"], row.get("island"), row.get("island", "unknown"))
print(9, list(row.keys()), "mass" in row, 3750 in row)
print(10, {k: len(str(v)) for k, v in row.items()})
print(11, (1, 2) + (3,), type((5,)).__name__, type((5)).__name__)
print(12, 1 < 2 < 3, not 1 == 1.0, 0 or "x", 1 and "y")
print(13, bool([]), bool([0]), bool("0"), None is None)
print(14, list(range(3)), list(range(1, 10, 3)), list(range(3, 0, -1)))
print(15, list(enumerate(["a", "b"])), list(zip("ab", [1, 2])))
print(16, max(nums), min(word), sum(nums), round(2.567, 1))
print(17, int("42") + 1, str(42) + "1", float("1.5") * 2, int(3.9))
print(18, "a,b,c".split(","), "-".join(["a", "b"]), "  hi  ".strip())
print(19, max(["uv", "numpy", "pandas"], key=len))
print(20, (lambda x, y=10: x + y)(5))

first, *rest = nums
print(21, first, rest)


def add_nine(items):
    items.append(9)


add_nine(nums)
print(22, nums)

try:
    print(23, row["island"])
except KeyError as error:
    print(23, "KeyError", error)

print(24, type(nums).__name__, type(row).__name__, type(word).__name__, type(3.0).__name__)
print(25, __name__)
`,cmd:"uv run ex26.py",uses:["stats.py"]}],runs:[{cmd:"uv run ex26.py",lines:25}],predict:25,see:"*You should see* 25 numbered lines. The last one is `25 __main__`. The full output is not printed here, because you predicted it first.",drills:[],breaks:[],csq:[],file:"ex26.py"}],test:!0,reflect:[["Which lines of Ex 26 did you predict wrong? Pick one and name the exercise where that symbol first came up.","compare your predictions with your output."],["Line 22 shows a 9 at the end of `nums`, and line 6 showed `nums` unchanged after two calls to `sorted`. What is the difference between what `sorted(nums)` and `add_nine(nums)` did to the list?","read lines 6 and 22 of your output and the `add_nine` function."],["Line 25 prints one word. Add `import stats` at the top and `print(26, stats.__name__)` at the bottom and run it. What are the two words, and which exercise explained them?","add the two lines and run `uv run ex26.py`."]],grading:[["Ex 26 prediction table filled in before the run",4],["Ex 26 runs and prints 25 lines",3],["Reflection Questions",3]],lead:"**Ex 26 comes first. With 45 minutes left in the period, stop Ex 26 and start the Python Test, finished or not.**",gradingNote:"The Python Test is graded on its own: one sixth of its points for each passing test.",titles:[[26,"Symbol Review"],[null,"Python Test"]],data:[]},{n:18,where:"site",day:"W7 Mon",minutes:45,points:10,exercises:[{n:27,title:"Arrays",pre:"NumPy is already in your project from Ex 25.",programs:[{file:"ex27.py",code:`# ex27.py
import time

import numpy as np

temps = [68, 71, 75, 79, 74, 66]
a = np.array(temps)

print(a, type(a))
print(a.shape, a.dtype, a.ndim, a.size)
print(np.array([1.5, 2, 3]).dtype, np.array(["a", "b"]).dtype)
print(np.zeros(3), np.ones(3), np.arange(5), np.linspace(0, 1, 5))
print(a[0], a[-1], a[1:4])
print(a + 1, a * 2, a / 2)
print((a - 32) * 5 / 9)

# The same job twice: square a million numbers.
n = 1_000_000
numbers = list(range(n))
start = time.perf_counter()
squares = [x * x for x in numbers]
list_seconds = time.perf_counter() - start

arr = np.arange(n)
start = time.perf_counter()
squares = arr * arr
array_seconds = time.perf_counter() - start

print(f"list:  {list_seconds:.4f} seconds")
print(f"array: {array_seconds:.4f} seconds")
print(f"The array was {list_seconds / array_seconds:.0f} times faster.")
`,cmd:"uv run ex27.py"}],runs:[{cmd:"uv run ex27.py",loose:"seconds|times faster",expect:`[68 71 75 79 74 66] <class 'numpy.ndarray'>
(6,) int32 1 6
float64 <U1
[0. 0. 0.] [1. 1. 1.] [0 1 2 3 4] [0.   0.25 0.5  0.75 1.  ]
68 66 [71 75 79]
[69 72 76 80 75 67] [136 142 150 158 148 132] [34.  35.5 37.5 39.5 37.  33. ]
[20.         21.66666667 23.88888889 26.11111111 23.33333333 18.88888889]
list:  0.0522 seconds
array: 0.0234 seconds
The array was 2 times faster.`}],seeTail:"Your last three lines will show different times. The array should be several times faster.",note:"**An array holds one type and does math on every item at once.** `a * 2` doubles each number with no loop.",drills:[{text:"Add `print(a.sum(), a.mean(), a.min(), a.argmax())` at the bottom.",edit:!0},{text:"Add `print(np.array([1, 2, 3]) + np.array([10, 20, 30]))`.",edit:!0},{text:'Add `print(np.array([1, "two", 3.0]))`. Predict the type of all three items.',edit:!0},{text:"Add `print(np.arange(0, 10, 2), np.arange(6).reshape(2, 3))`.",edit:!0}],breaks:[{text:"Add `a.append(5)` at the bottom.",edit:!0},{text:"Add `print(np.array([1, 2]) + np.array([1, 2, 3]))`.",edit:!0},{text:"Add `print(a[10])`.",edit:!0}],csq:[["Why is the array faster?","The loop over the numbers runs inside NumPy, in compiled code, on numbers stored side by side."],["What is `int32`?","A whole number stored in 32 bits. Every item of an array has the same type, and `dtype` names it. On your laptop the same line prints `int64`, because the Python there uses 64 bits."],["How do I add an item?","Arrays have a fixed size. Build the list first and convert it, or make a new array with `np.append(a, 5)`."]],file:"ex27.py"}],reflect:[["Your last three lines show two times and a ratio. How many times faster was the array here, and which line of the program did the same work as the whole list comprehension?","read the last three lines of your output and the two timed blocks."],["`temps * 2` in Ex 25 and `a * 2` here use the same numbers. Copy out the `a + 1, a * 2, a / 2` line of your output. What would `temps + 1` do with the list?","read that line of your output, then add `print(temps + 1)` at the bottom and run it."],["`np.array([1.5, 2, 3]).dtype` printed `float64` though two of the three numbers are whole. Why?","read the third line of your output."]],grading:[["The program runs and its output matches",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[27,"Arrays"]],data:[]},{n:19,where:"site",day:"W7 Wed",minutes:80,points:10,exercises:[{n:28,title:"Indexing in Two Dimensions",pre:"`data/penguins_clean.csv` is the file your `ex16.py` wrote: 333 penguins, no missing values.",programs:[{file:"ex28.py",code:`# ex28.py
import numpy as np

data = np.loadtxt("data/penguins_clean.csv", delimiter=",", skiprows=1, usecols=(2, 3, 4, 5))
# The four columns: bill length (mm), bill depth (mm), flipper length (mm), body mass (g).

print(data.shape, data.dtype, data.ndim)
print(data[0])
print(data[0, 3], data[0][3])
print(data[:3])
print(data[:3, 0])
print(data[:5, 3])
print(data[-1, :2])
print(data[[0, 10, 20], 3])

corner = data[:2, 2:]
print(corner, corner.shape)
print(data[:, 0].shape, data[:, [0]].shape)
print(data.T.shape, len(data))
`,cmd:"uv run ex28.py"}],runs:[{cmd:"uv run ex28.py",expect:`(333, 4) float64 2
[  39.1   18.7  181.  3750. ]
3750.0 3750.0
[[  39.1   18.7  181.  3750. ]
 [  39.5   17.4  186.  3800. ]
 [  40.3   18.   195.  3250. ]]
[39.1 39.5 40.3]
[3750. 3800. 3250. 3450. 3650.]
[50.2 18.7]
[3750. 3700. 3800.]
[[ 181. 3750.]
 [ 186. 3800.]] (2, 2)
(333,) (333, 1)
(4, 333) 333`}],note:"**`data[row, column]`.** A colon means all of them: `data[:, 3]` is every row of column 3, and `data[0]` is all of row 0.",drills:[{text:"Add `print(data[1, 2], data[2, 1])` at the bottom.",edit:!0},{text:"Add `print(data[::100, 3])`. Predict how many numbers print.",edit:!0},{text:"Add `print(data[:2, [0, 3]])`.",edit:!0},{text:"Add `print(data[:, 3].max(), data[:, 3].argmax())`.",edit:!0}],breaks:[{text:"Add `print(data[0, 4])` at the bottom.",edit:!0},{text:"Add `print(data[333])`.",edit:!0},{text:"Change `usecols=(2, 3, 4, 5)` to `usecols=(0, 2, 3)`.",edit:!0}],csq:[["Why are the whole numbers printed with a dot, like `181.`?","The array is `float64`, because two of the columns have decimals. One array, one type."],["`data[0, 3]` or `data[0][3]`?","Both give the same number. `data[0, 3]` is the NumPy form, and it is the only one that works with slices on both sides."],["Does a slice copy the data?","No. `corner` is a view of the same numbers. Changing `corner` changes `data`. Use `.copy()` for a separate array."]],file:"ex28.py"},{n:29,title:"Vectorized Math and Broadcasting",pre:"",programs:[{file:"ex29.py",code:`# ex29.py
import numpy as np

np.set_printoptions(suppress=True)  # print small and large numbers without e notation

data = np.loadtxt("data/penguins_clean.csv", delimiter=",", skiprows=1, usecols=(2, 3, 4, 5))
# The four columns: bill length (mm), bill depth (mm), flipper length (mm), body mass (g).

flipper = data[:, 2]
mass = data[:, 3]

print(flipper[:4])
print((flipper / 10)[:4])
print((mass / 1000)[:4])
print((mass / flipper)[:4].round(2))

# Standardize one column: subtract its mean, divide by its standard deviation.
z = (mass - mass.mean()) / mass.std()
print(round(mass.mean(), 2), round(mass.std(), 2))
print(z[:4].round(2))
print(abs(z.mean()) < 1e-9, round(z.std(), 6))

# Broadcasting: one row of four numbers is applied to every row of data.
to_cm_and_kg = np.array([0.1, 0.1, 0.1, 0.001])
print(data[:2] * to_cm_and_kg)
print(data.shape, to_cm_and_kg.shape, (data * to_cm_and_kg).shape)

column_means = data.mean(axis=0)
print(column_means.round(2))
print((data - column_means)[:2].round(2))
`,cmd:"uv run ex29.py"}],runs:[{cmd:"uv run ex29.py",expect:`[181. 186. 195. 193.]
[18.1 18.6 19.5 19.3]
[3.75 3.8  3.25 3.45]
[20.72 20.43 16.67 17.88]
4207.06 804.01
[-0.57 -0.51 -1.19 -0.94]
True 1.0
[[ 3.91  1.87 18.1   3.75]
 [ 3.95  1.74 18.6   3.8 ]]
(333, 4) (4,) (333, 4)
[  43.99   17.16  200.97 4207.06]
[[  -4.89    1.54  -19.97 -457.06]
 [  -4.49    0.24  -14.97 -407.06]]`}],note:"**Broadcasting stretches the smaller array to fit the larger one.** A single number fits anything. A row of 4 fits an array with 4 columns. A row of 3 does not.",drills:[{text:"Add `print((flipper * 2 + 1)[:2])` at the bottom.",edit:!0},{text:"Add `print((mass > 5000)[:4], (mass > 5000).sum())`.",edit:!0},{text:"Add `print(np.sqrt(np.array([4, 9, 16])), np.array([1, 2, 3]) ** 2)`.",edit:!0},{text:"Add `print((data[:2] + np.array([[100], [200]])).round(1))`. The new array has 2 rows and 1 column.",edit:!0}],breaks:[{text:"Add `print(data * np.array([1, 2, 3]))` at the bottom.",edit:!0},{text:"Add `print(flipper + mass[:10])`.",edit:!0},{text:'Add `print(data + "1")`.',edit:!0}],csq:[["What is a standardized value?","How many standard deviations a number sits above or below the mean of its column. Models in Unit 4 need columns on the same scale."],["Why `axis=0`?","It takes the mean down each column, one result per column. Ex 31 covers it."],["When do two shapes fit?","Line them up from the right. Each pair of sizes must match, or one of them must be 1."]],file:"ex29.py"}],reflect:[["`data[:, 0].shape` and `data[:, [0]].shape` printed two different shapes for the same column. What are they, and which one is still two-dimensional?","read the second to last line of your `ex28.py` output."],["In `ex29.py`, `data` has shape `(333, 4)` and `to_cm_and_kg` has shape `(4,)`. In Break It 1 the second array had 3 items. Which number has to match, and what does it stand for in the penguin data?","read the shapes line of your output and what Break It 1 printed."],["After standardizing, the first four `z` values are small numbers, some negative. What does a negative `z` say about that penguin's mass?","read the `z[:4]` line of your `ex29.py` output and the mean above it."]],grading:[["Both programs run and both outputs match",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[28,"Indexing in Two Dimensions"],[29,"Vectorized Math and Broadcasting"]],data:["data/penguins_clean.csv"]},{n:20,where:"site",day:"W7 Fri",minutes:80,points:10,exercises:[{n:30,title:"Boolean Masks",pre:"",programs:[{file:"ex30.py",code:`# ex30.py
import numpy as np

data = np.loadtxt("data/penguins_clean.csv", delimiter=",", skiprows=1, usecols=(2, 3, 4, 5))
# The four columns: bill length (mm), bill depth (mm), flipper length (mm), body mass (g).
species = np.loadtxt("data/penguins_clean.csv", delimiter=",", skiprows=1, usecols=0, dtype=str)

mass = data[:, 3]
flipper = data[:, 2]

heavy = mass > 5000
print(heavy[:5], heavy.dtype)
print(heavy.sum(), heavy.mean().round(3))
print(mass[heavy][:5])
print(data[heavy].shape)

print(np.unique(species))
gentoo = species == "Gentoo"
print(gentoo.sum(), mass[gentoo].mean().round(1), mass[~gentoo].mean().round(1))

both = (mass > 5000) & (flipper < 215)
either = (mass > 6000) | (flipper > 230)
print(both.sum(), either.sum())
print(species[both])

print(np.where(mass > 5000)[0][:5])
labels = np.where(mass > 4200, "heavy", "light")
print(labels[:5])
print(heavy.any(), heavy.all())
`,cmd:"uv run ex30.py"}],runs:[{cmd:"uv run ex30.py",expect:`[False False False False False] bool
61 0.183
[5700. 5700. 5400. 5200. 5150.]
(61, 4)
['Adelie' 'Chinstrap' 'Gentoo']
119 5092.4 3714.7
7 3
['Gentoo' 'Gentoo' 'Gentoo' 'Gentoo' 'Gentoo' 'Gentoo' 'Gentoo']
[147 149 150 153 155]
['light' 'light' 'light' 'light' 'light']
True False`}],note:"**A comparison on an array gives an array of `True` and `False`.** Put it in square brackets to keep the rows where it is `True`. Use `&`, `|`, and `~` with parentheses, not `and`, `or`, and `not`.",drills:[{text:'Add `print((species == "Adelie").sum(), (species == "Chinstrap").sum())` at the bottom.',edit:!0},{text:"Add `print(mass[mass < 3000])`.",edit:!0},{text:"Add `print(np.unique(species[mass > 5500]))`.",edit:!0},{text:"Add `print((heavy & gentoo).sum(), (heavy & ~gentoo).sum())`.",edit:!0}],breaks:[{text:"Change `(mass > 5000) & (flipper < 215)` to `(mass > 5000) and (flipper < 215)`.",edit:!0},{text:"Change it to `mass > 5000 & flipper < 215` with no parentheses.",edit:!0},{text:"Add `print(mass[heavy[:10]])` at the bottom.",edit:!0}],csq:[["Why does `heavy.sum()` count?","`True` counts as 1 and `False` as 0. The sum is the number of `True` values, and the mean is the fraction."],["Why not `and`?","`and` asks whether a whole array is true, which has no single answer. `&` compares item by item."],["What does `np.where` do?","With one argument it gives the positions where the test is true. With three it picks from the second or third argument, item by item."]],file:"ex30.py"},{n:31,title:"Aggregates and Axis",pre:"",programs:[{file:"ex31.py",code:`# ex31.py
import numpy as np

data = np.loadtxt("data/penguins_clean.csv", delimiter=",", skiprows=1, usecols=(2, 3, 4, 5))
# The four columns: bill length (mm), bill depth (mm), flipper length (mm), body mass (g).

small = np.array([[1, 2, 3],
                  [4, 5, 6]])

print(small.sum(), small.mean(), small.max())
print(small.sum(axis=0))
print(small.sum(axis=1))
print(small.max(axis=0), small.argmax(axis=1))

print(data.mean().round(2))
print(data.mean(axis=0).round(2))
print(data.std(axis=0).round(2))
print(data.min(axis=0), data.max(axis=0))
print(data.mean(axis=1)[:3].round(2))

heaviest_row = data[:, 3].argmax()
print(heaviest_row, data[heaviest_row])
print(np.median(data[:, 3]), np.percentile(data[:, 3], 90).round(1))
print(np.sort(data[:, 3])[:3], np.argsort(data[:, 3])[:3])
print(np.cumsum(small, axis=1))
`,cmd:"uv run ex31.py"}],runs:[{cmd:"uv run ex31.py",expect:`21 3.5 6
[5 7 9]
[ 6 15]
[4 5 6] [2 2]
1117.3
[  43.99   17.16  200.97 4207.06]
[  5.46   1.97  13.99 804.01]
[  32.1   13.1  172.  2700. ] [  59.6   21.5  231.  6300. ]
[ 997.2  1010.72  875.82]
163 [  49.2   15.2  221.  6300. ]
4050.0 5440.0
[2700. 2850. 2850.] [303  52  58]
[[ 1  3  6]
 [ 4  9 15]]`}],note:"**`axis=0` goes down the rows and gives one result per column. `axis=1` goes across the columns and gives one result per row.** With no axis, the whole array becomes one number.",drills:[{text:"Add `print(small.mean(axis=0), small.mean(axis=1))` at the bottom.",edit:!0},{text:"Add `print(small.min(axis=1), small.T.sum(axis=0))`.",edit:!0},{text:"Add `print(data[:, 2].argmin(), data[data[:, 2].argmin(), 2])`.",edit:!0},{text:"Add `print((data.max(axis=0) - data.min(axis=0)).round(1))`.",edit:!0}],breaks:[{text:"Add `print(small.sum(axis=2))` at the bottom.",edit:!0},{text:"Add `print(small.mean(axis=0) + small.mean(axis=1))`.",edit:!0},{text:"Add `print(np.array([[1, 2], [3]]))`.",edit:!0}],csq:[["Is `data.mean()` useful here?","No. It averages millimeters and grams together. The per-column means are the ones that mean something."],["`argmax` or `max`?","`max` gives the largest value. `argmax` gives its position, which you can use to pull the whole row."],["How do I remember which axis is which?","The axis you name is the one that disappears. `small` is 2 by 3: `axis=0` leaves 3 results and `axis=1` leaves 2."]],file:"ex31.py"}],reflect:[["`heavy.sum()` and `data[heavy].shape` both tell you how many penguins weigh more than 5000 g. Where does the number appear in each?","read the second and fourth lines of your `ex30.py` output."],["`small.sum(axis=0)` gave three numbers and `small.sum(axis=1)` gave two. `small` has 2 rows and 3 columns. Which axis disappeared in each call?","read the second and third lines of your `ex31.py` output."],['Use a mask and an aggregate together: add `print(data[species == "Chinstrap"].mean(axis=0).round(1))` to `ex30.py`. What are the four numbers, and which column separates Chinstrap from the Gentoo mean you printed earlier by the most grams?',"add the line and run `uv run ex30.py`."]],grading:[["Both programs run and both outputs match",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[30,"Boolean Masks"],[31,"Aggregates and Axis"]],data:["data/penguins_clean.csv"]},{n:21,where:"site",day:"W8 Mon",minutes:45,points:10,exercises:[{n:32,title:"Random Numbers and Seeds",pre:"",programs:[{file:"ex32.py",code:`# ex32.py
import numpy as np

rng = np.random.default_rng(42)
print(rng.integers(1, 7, size=5))
print(rng.random(3).round(3))
print(rng.normal(loc=70, scale=5, size=4).round(1))

again = np.random.default_rng(42)
print(again.integers(1, 7, size=5))

other = np.random.default_rng(7)
print(other.integers(1, 7, size=5))

rng = np.random.default_rng(0)
cards = np.arange(10)
print(rng.permutation(cards))
print(rng.choice(cards, size=4, replace=False))
print(cards)
rng.shuffle(cards)
print(cards)

# Shuffle 333 row numbers, then split them 80 / 20.
rng = np.random.default_rng(1)
order = rng.permutation(333)
train_rows = order[:266]
test_rows = order[266:]
print(len(train_rows), len(test_rows), test_rows[:5])

rolls = np.random.default_rng(3).integers(1, 7, size=60000)
print(np.bincount(rolls)[1:])
print(rolls.mean().round(2))
`,cmd:"uv run ex32.py"}],runs:[{cmd:"uv run ex32.py",expect:`[1 5 4 3 3]
[0.697 0.094 0.976]
[70.6 68.4 69.9 65.7]
[1 5 4 3 3]
[6 4 5 6 4]
[4 6 2 7 3 5 9 0 8 1]
[3 7 4 8]
[0 1 2 3 4 5 6 7 8 9]
[6 4 2 5 1 3 9 8 0 7]
266 67 [213 215 158 282 281]
[10108  9951  9981 10008  9967  9985]
3.5`}],note:"**A seed makes random numbers repeat.** The same seed gives the same numbers on every run and on every computer, so an experiment can be run again and checked.",drillOutro:"Change the seed back to `42` when you finish.",drills:[{text:"Change the first seed from `42` to `43`. Predict whether the first line changes and whether the fourth line changes.",edit:!0},{text:"Add `print(np.random.default_rng(5).integers(0, 2, size=10))` at the bottom. Predict the two values it can print.",edit:!0},{text:"Add `print(len(set(order)), order.min(), order.max())`.",edit:!0},{text:"Add `print(len(set(train_rows) & set(test_rows)))`. Predict the number.",edit:!0}],breaks:[{text:"Add `print(rng.choice(cards, size=20, replace=False))` at the bottom.",edit:!0},{text:"Add `print(rng.integers(5, 1, size=3))`.",edit:!0},{text:"Add `print(np.random.default_rng(1.5))`.",edit:!0}],csq:[["Are these numbers random?","They are computed from the seed by a formula, so they repeat. With no seed, `default_rng()` picks a different start each run."],["Why split the rows 80 / 20?","Unit 4 fits a model on one part of the data and tests it on the part it never saw."],["Does `integers(1, 7)` include 7?","No. Like `range`, it stops before the high end."]],file:"ex32.py"}],reflect:[["The first and fourth lines of your output are identical. Which two lines of code made that happen?","read lines 1 and 4 of your output and the two `default_rng` calls above them."],["`rng.permutation(cards)` and `rng.shuffle(cards)` both mix ten numbers. Your output prints `cards` between them. Which one changed `cards` itself?","read the three lines of output that come from `cards`."],["The die was rolled 60,000 times. How close is each of the six counts to 10,000, and what is the mean roll?","read the last two lines of your output."]],grading:[["The program runs and its output matches",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[32,"Random Numbers and Seeds"]],data:[]},{n:22,where:"site",day:"W8 Wed",minutes:80,points:10,exercises:[{n:33,title:"Dot Products and Distance",pre:"",programs:[{file:"ex33.py",code:`# ex33.py
import numpy as np

data = np.loadtxt("data/penguins_clean.csv", delimiter=",", skiprows=1, usecols=(2, 3, 4, 5))
# The four columns: bill length (mm), bill depth (mm), flipper length (mm), body mass (g).

a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

# The dot product: multiply matching items, then add.
total = 0
for i in range(len(a)):
    total += a[i] * b[i]
print(total, np.dot(a, b), a @ b, (a * b).sum())

# Distance between two points: the square root of the summed squared differences.
p = data[0]
q = data[1]
total = 0
for i in range(len(p)):
    total += (p[i] - q[i]) ** 2
print(round(total ** 0.5, 3))
print(np.sqrt(((p - q) ** 2).sum()).round(3), np.linalg.norm(p - q).round(3))

# Distance from penguin 0 to every penguin, with no loop.
distances = np.sqrt(((data - p) ** 2).sum(axis=1))
print(distances.shape, distances[:4].round(1))
nearest = np.argsort(distances)[:4]
print(nearest, distances[nearest].round(1))

# A weighted score is a dot product.
weights = np.array([0.2, 0.3, 0.5])
scores = np.array([[90, 80, 70],
                   [60, 90, 100]])
print(scores @ weights)
`,cmd:"uv run ex33.py"}],runs:[{cmd:"uv run ex33.py",expect:`32 32 32 32
50.268
50.268 50.268
(333,) [  0.   50.3 500.2 300.3]
[  0 143  53 100] [ 0.  12.1 13.1 18.1]
[77. 89.]`}],note:"**`(data - p)` subtracts one penguin from all 333 at once.** `sum(axis=1)` then adds across the four columns, one distance per penguin.",drills:[{text:"Add `print(np.dot(a, a), np.linalg.norm(a).round(3))` at the bottom.",edit:!0},{text:"Add `print(np.linalg.norm(np.array([3, 4])))`.",edit:!0},{text:"Add `print(distances[0], distances.argmin())`.",edit:!0},{text:"Add `print(np.abs(p - q))`. Predict which of the four columns has the biggest difference.",edit:!0}],breaks:[{text:"Add `print(np.dot(a, np.array([1, 2])))` at the bottom.",edit:!0},{text:"Add `print(weights @ scores)`.",edit:!0},{text:"Change `sum(axis=1)` to `sum(axis=2)` in the `distances` line.",edit:!0}],csq:[["Why is the nearest penguin to penguin 0 itself?","Its distance to itself is 0. Skip position 0 of the sorted list to get the nearest other penguin."],["Body mass is in grams and the bills are in millimeters. Does that matter?","Yes. Mass differences are in the hundreds and swamp the other three columns. Ex 35 fixes that by standardizing first."],["What is `@`?","The dot product operator. `a @ b` and `np.dot(a, b)` are the same."]],file:"ex33.py"},{n:34,title:"Plots with Matplotlib",pre:"",programs:[{file:"ex34.py",code:`# ex34.py
import matplotlib.pyplot as plt
import numpy as np

data = np.loadtxt("data/penguins_clean.csv", delimiter=",", skiprows=1, usecols=(2, 3, 4, 5))
# The four columns: bill length (mm), bill depth (mm), flipper length (mm), body mass (g).
species = np.loadtxt("data/penguins_clean.csv", delimiter=",", skiprows=1, usecols=0, dtype=str)
flipper = data[:, 2]
mass = data[:, 3]

# 1. A line plot.
x = np.linspace(0, 10, 50)
plt.figure()
plt.plot(x, x ** 2, label="x squared")
plt.plot(x, 10 * x, label="10 times x")
plt.xlabel("x")
plt.ylabel("y")
plt.title("Two curves")
plt.legend()
plt.savefig("plots/ex34_line.png")
plt.close()

# 2. A scatter plot, one color per species.
plt.figure()
for name in np.unique(species):
    rows = species == name
    plt.scatter(flipper[rows], mass[rows], label=name, alpha=0.7)
plt.xlabel("Flipper length (mm)")
plt.ylabel("Body mass (g)")
plt.title("Penguins: flipper length and body mass")
plt.legend()
plt.savefig("plots/ex34_scatter.png")
plt.close()

# 3. A histogram.
plt.figure()
plt.hist(mass, bins=20)
plt.xlabel("Body mass (g)")
plt.ylabel("Number of penguins")
plt.title("Body mass of 333 penguins")
plt.savefig("plots/ex34_hist.png")
plt.close()

print("Saved 3 plots.")
`,cmd:"uv run ex34.py"}],runs:[{cmd:"uv run ex34.py",expect:"Saved 3 plots."}],seeTail:"The three pictures show under the output. The scatter plot shows three colored groups, with the heaviest group at the upper right. The histogram has a tall peak between 3,000 and 4,000 g and a long shoulder to the right.",note:"**Every plot gets axis labels with units and a title.** `savefig` writes the picture to a file, and `close` ends that figure so the next one starts clean.",drillIntro:"Write your prediction, make the change, and run it. Then look at the picture and write what you saw.",drillOutro:"Undo all three changes when you finish and run it once more.",drills:[{text:"Change `bins=20` to `bins=5`, run it, and open the histogram. Predict whether you can still see the shoulder on the right.",edit:!0,say:!0},{text:"Change `alpha=0.7` to `alpha=0.1`. Predict what changes in the scatter plot.",edit:!0,say:!0},{text:"Add `plt.grid(True)` on the line before the first `plt.savefig`. Predict which of the three plots changes.",edit:!0,say:!0}],breaks:[{text:"Change `plt.scatter(flipper[rows], mass[rows]` to `plt.scatter(flipper, mass[rows]`.",edit:!0},{text:'Change `"plots/ex34_hist.png"` to `"pictures/ex34_hist.png"`.',edit:!0},{text:"Delete the line `plt.legend()` under the scatter plot. This one is not an error. Open the scatter plot and write what is missing.",edit:!0,say:!0}],csq:[["Why `savefig` and not `plt.show()`?","`show` opens a window and waits. A saved file can be opened later, or put in a report."],["What is `plt`?","The short name every Matplotlib program gives `matplotlib.pyplot`."]],file:"ex34.py"}],reflect:[["The loop and the NumPy line print the same distance between penguins 0 and 1. In Study Drill 4 you printed the four differences. Which column contributed almost all of that distance?","read your drill 4 output and the distance line."],["Look at your scatter plot. Which species sits apart from the other two, and which two overlap?","open `plots/ex34_scatter.png`."],["Your histogram of body mass has a tall peak and a long shoulder to the right. Using the scatter plot, which species makes up the shoulder?","compare `plots/ex34_hist.png` with `plots/ex34_scatter.png`."]],grading:[["`ex33.py` runs and its output matches",2],["`ex34.py` saves three plots with labels and titles",2],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[33,"Dot Products and Distance"],[34,"Plots with Matplotlib"]],data:["data/penguins_clean.csv"]},{n:23,where:"site",day:"W8 Fri",minutes:80,points:10,exercises:[{n:35,title:"Nearest Neighbors from Scratch",pre:"A mini-project. The whole period is one program: a classifier that names a penguin's species from its four measurements, in NumPy only. Every line uses something from Ex 27 to Ex 33.",programs:[{file:"ex35.py",code:`# ex35.py
import numpy as np

data = np.loadtxt("data/penguins_clean.csv", delimiter=",", skiprows=1, usecols=(2, 3, 4, 5))
# The four columns: bill length (mm), bill depth (mm), flipper length (mm), body mass (g).
species = np.loadtxt("data/penguins_clean.csv", delimiter=",", skiprows=1, usecols=0, dtype=str)

# Step 1. Shuffle the rows and hold out 100 penguins the classifier never sees.
rng = np.random.default_rng(0)
order = rng.permutation(len(data))
test_rows = order[:100]
train_rows = order[100:]

# Step 2. Standardize every column, using the training rows only.
means = data[train_rows].mean(axis=0)
stds = data[train_rows].std(axis=0)
scaled = (data - means) / stds

train_x = scaled[train_rows]
train_y = species[train_rows]
test_x = scaled[test_rows]
test_y = species[test_rows]


def predict(point, k):
    """Return the most common species among the k nearest training penguins."""
    distances = np.sqrt(((train_x - point) ** 2).sum(axis=1))
    nearest = np.argsort(distances)[:k]
    names, counts = np.unique(train_y[nearest], return_counts=True)
    return names[counts.argmax()]


# Step 3. Predict each held-out penguin and count the hits.
k = 1
correct = 0
for point, answer in zip(test_x, test_y):
    guess = predict(point, k)
    if guess == answer:
        correct += 1
    else:
        print("Missed:", answer, "guessed", guess)

print(f"k = {k}: {correct} of {len(test_y)} correct ({correct / len(test_y):.0%})")
`,cmd:"uv run ex35.py"}],runs:[{cmd:"uv run ex35.py",expect:`Missed: Chinstrap guessed Adelie
Missed: Chinstrap guessed Adelie
Missed: Chinstrap guessed Adelie
k = 1: 97 of 100 correct (97%)`}],note:"**This is a complete machine learning experiment.** Hold out test rows, learn from the rest, predict the held-out rows, count how many are right.",drillIntro:"Make one change, predict, and run. These five runs are the experiment.",drillOutro:"Put everything back when you finish. The last line of `uv run ex35.py` should match the first run.",drills:[{text:"Change `k = 1` to `k = 5`. Predict whether the score goes up, down, or stays the same.",edit:!0},{text:"Change `k` to `150`. Predict the same.",edit:!0},{text:"Put `k` back to `1`. Change `scaled = (data - means) / stds` to `scaled = data`, so nothing is standardized. Predict the same.",edit:!0},{text:"Put the standardizing line back. Change `default_rng(0)` to `default_rng(1)`, so a different 100 penguins are held out. Predict whether the score is the same.",edit:!0},{text:"Put the seed back to `0`. Change `usecols=(2, 3, 4, 5)` to `usecols=(4, 5)`, so the classifier sees only flipper length and body mass. Predict the same.",edit:!0}],breaks:[{text:"Change `train_rows = order[100:]` to `train_rows = order`. This one is not an error. Write the last line and say what is wrong with the experiment now.",edit:!0,say:!0},{text:"Change `predict(point, k)` to `predict(point)`.",edit:!0}],csq:[["Why standardize with the training rows only?","The test rows stand in for penguins nobody has measured yet. Nothing about them may leak into what the classifier learns, their mean included."],["What does `return_counts=True` do?","`np.unique` then returns two arrays: the different names, and how many times each appeared."],["Is 100 test penguins enough?","It is enough to see the method work. One miss moves the score by a whole point, and drill 4 shows that a different 100 penguins give a slightly different score."]],file:"ex35.py"}],reflect:[["Drill 3 turned off standardizing. What happened to the score, and which column took over the distance? Ex 33 has the reason.","compare your drill 3 line with your first run, and reread your Ex 33 reflection."],["Break It 1 scored a perfect 100. Why is that score not something to trust?","read your Break It 1 line and Step 1 of the program."],["Of your five drill runs, which change hurt the score most and which hurt it least? What does that tell you matters for this classifier?","read the five drill results."]],grading:[["`ex35.py` runs and its output matches",3],["All five drill runs recorded, each with a prediction",3],["Break It",1],["Reflection Questions",3]],titles:[[35,"Nearest Neighbors from Scratch"]],data:["data/penguins_clean.csv"]},{n:24,where:"site",day:"W9 Mon",minutes:45,points:10,exercises:[{n:36,title:"DataFrames",pre:"`data/penguins_raw.csv` is ready for your program to open. It is the same 344 penguins as the researchers recorded them, with 17 columns.",programs:[{file:"ex36.py",code:`# ex36.py
import pandas as pd

pd.set_option("display.width", 120)
pd.set_option("display.max_columns", 20)

df = pd.read_csv("data/penguins.csv")
print(type(df), df.shape)
print(df.head())
print(df.tail(3))
print(df.columns.tolist())
print(df.dtypes)
print(df.describe().round(1))

mass = df["body_mass_g"]
print(type(mass), mass.shape)
print(mass.head(3))
print(mass.mean().round(1), mass.max(), mass.count(), len(mass))

raw = pd.read_csv("data/penguins_raw.csv")
print(raw.shape)
print(raw.columns.tolist())
print(raw.iloc[0])
`,cmd:"uv run ex36.py"}],runs:[{cmd:"uv run ex36.py",expect:`<class 'pandas.DataFrame'> (344, 8)
  species     island  bill_length_mm  bill_depth_mm  flipper_length_mm  body_mass_g     sex  year
0  Adelie  Torgersen            39.1           18.7              181.0       3750.0    male  2007
1  Adelie  Torgersen            39.5           17.4              186.0       3800.0  female  2007
2  Adelie  Torgersen            40.3           18.0              195.0       3250.0  female  2007
3  Adelie  Torgersen             NaN            NaN                NaN          NaN     NaN  2007
4  Adelie  Torgersen            36.7           19.3              193.0       3450.0  female  2007
       species island  bill_length_mm  bill_depth_mm  flipper_length_mm  body_mass_g     sex  year
341  Chinstrap  Dream            49.6           18.2              193.0       3775.0    male  2009
342  Chinstrap  Dream            50.8           19.0              210.0       4100.0    male  2009
343  Chinstrap  Dream            50.2           18.7              198.0       3775.0  female  2009
['species', 'island', 'bill_length_mm', 'bill_depth_mm', 'flipper_length_mm', 'body_mass_g', 'sex', 'year']
species                  str
island                   str
bill_length_mm       float64
bill_depth_mm        float64
flipper_length_mm    float64
body_mass_g          float64
sex                      str
year                   int64
dtype: object
       bill_length_mm  bill_depth_mm  flipper_length_mm  body_mass_g    year
count           342.0          342.0              342.0        342.0   344.0
mean             43.9           17.2              200.9       4201.8  2008.0
std               5.5            2.0               14.1        802.0     0.8
min              32.1           13.1              172.0       2700.0  2007.0
25%              39.2           15.6              190.0       3550.0  2007.0
50%              44.4           17.3              197.0       4050.0  2008.0
75%              48.5           18.7              213.0       4750.0  2009.0
max              59.6           21.5              231.0       6300.0  2009.0
<class 'pandas.Series'> (344,)
0    3750.0
1    3800.0
2    3250.0
Name: body_mass_g, dtype: float64
4201.8 6300.0 342 344
(344, 17)
['studyName', 'Sample Number', 'Species', 'Region', 'Island', 'Stage', 'Individual ID', 'Clutch Completion', 'Date Egg', 'Culmen Length (mm)', 'Culmen Depth (mm)', 'Flipper Length (mm)', 'Body Mass (g)', 'Sex', 'Delta 15 N (o/oo)', 'Delta 13 C (o/oo)', 'Comments']
studyName                                          PAL0708
Sample Number                                            1
Species                Adelie Penguin (Pygoscelis adeliae)
Region                                              Anvers
Island                                           Torgersen
Stage                                   Adult, 1 Egg Stage
Individual ID                                         N1A1
Clutch Completion                                      Yes
Date Egg                                        2007-11-11
Culmen Length (mm)                                    39.1
Culmen Depth (mm)                                     18.7
Flipper Length (mm)                                  181.0
Body Mass (g)                                       3750.0
Sex                                                   MALE
Delta 15 N (o/oo)                                      NaN
Delta 13 C (o/oo)                                      NaN
Comments                    Not enough blood for isotopes.
Name: 0, dtype: object`}],note:"**A DataFrame is a table with named columns. One column is a Series.** `read_csv` did everything `ex16.py` did by hand: it split the lines, read the header, converted the numbers, and marked `NA` as missing (`NaN`).",drills:[{text:"Add `print(df.head(2).T)` at the bottom.",edit:!0},{text:'Add `print(df["species"].unique(), df["year"].min(), df["year"].max())`.',edit:!0},{text:"`mass.count()` and `len(mass)` printed two different numbers. Add `print(len(mass) - mass.count(), mass.isna().sum())` and predict both.",edit:!0},{text:'Add `print(df.describe(include="all").loc[["count", "unique", "top"]])`.',edit:!0}],breaks:[{text:'Change `"data/penguins.csv"` to `"data/penguin.csv"`.',edit:!0},{text:'Add `print(df["mass"])` at the bottom.',edit:!0},{text:"Add `print(df.head)` with no parentheses. This one is not an error. Write the first three words of the output.",edit:!0,say:!0}],csq:[["What is `NaN`?","Not a number. pandas uses it for a missing value, and most calculations skip it."],["Why are there two `set_option` lines?","They fix the width of the printed table, so your output wraps the same way on every screen."],["What is the `str` type in `dtypes`?","Text. pandas stores each column as one type, as NumPy does."]],file:"ex36.py"}],reflect:[["`ex16.py` needed about twenty lines to read `penguins.csv` into rows. Which single line of `ex36.py` did that job, and what did it do with the `NA` values that `ex16.py` skipped?","compare the two programs and the `describe` table, whose `count` row is not 344 in every column."],["`df.shape` printed `(344, 8)` and `raw.shape` printed `(344, 17)`. Name two columns of `raw` that `df` does not have under any name.","compare the two `columns.tolist()` lines of your output."],["`type(df)` and `type(mass)` printed two different types. Which is the table and which is one column, and what shape did the column have?","read the first line of your output and the line that prints `type(mass)`."]],grading:[["The program runs and its output matches",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[36,"DataFrames"]],data:["data/penguins.csv","data/penguins_raw.csv"]},{n:25,where:"site",day:"W9 Wed",minutes:80,points:10,exercises:[{n:37,title:"Selecting Rows and Columns",pre:"",programs:[{file:"ex37.py",code:`# ex37.py
import pandas as pd

pd.set_option("display.width", 120)
pd.set_option("display.max_columns", 20)

df = pd.read_csv("data/penguins.csv")

print(df[["species", "body_mass_g"]].head(3))
print(df.iloc[0, 0], df.iloc[0]["island"])
print(df.iloc[:3, :2])
print(df.loc[0, "species"])
print(df.loc[:2, ["island", "sex"]])

heavy = df["body_mass_g"] > 6000
print(heavy.sum())
print(df[heavy])
print(df.loc[heavy, ["species", "body_mass_g"]])

gentoo_females = df[(df["species"] == "Gentoo") & (df["sex"] == "female")]
print(len(gentoo_females), gentoo_females["body_mass_g"].mean().round(1))
print(df[df["island"].isin(["Dream", "Torgersen"])].shape)
print(df.query("body_mass_g > 6000 and flipper_length_mm > 225")[["species", "flipper_length_mm"]])

top = df["body_mass_g"].idxmax()
print(top, df.loc[top, "species"], df.loc[top, "body_mass_g"])
`,cmd:"uv run ex37.py"}],runs:[{cmd:"uv run ex37.py",expect:`  species  body_mass_g
0  Adelie       3750.0
1  Adelie       3800.0
2  Adelie       3250.0
Adelie Torgersen
  species     island
0  Adelie  Torgersen
1  Adelie  Torgersen
2  Adelie  Torgersen
Adelie
      island     sex
0  Torgersen    male
1  Torgersen  female
2  Torgersen  female
2
    species  island  bill_length_mm  bill_depth_mm  flipper_length_mm  body_mass_g   sex  year
169  Gentoo  Biscoe            49.2           15.2              221.0       6300.0  male  2007
185  Gentoo  Biscoe            59.6           17.0              230.0       6050.0  male  2007
    species  body_mass_g
169  Gentoo       6300.0
185  Gentoo       6050.0
58 4679.7
(176, 8)
    species  flipper_length_mm
185  Gentoo              230.0
169 Gentoo 6300.0`}],note:"**`iloc` selects by position and `loc` selects by label or by a mask.** A mask works as it did in Ex 30: a column of `True` and `False` in square brackets keeps the `True` rows.",drills:[{text:"Add `print(df.iloc[-1, -1], df.iloc[1:3, 5].tolist())` at the bottom.",edit:!0},{text:"Add `print(len(df.iloc[:2]), len(df.loc[:2]))`. One of them stops before 2 and one includes it.",edit:!0},{text:'Add `print(len(df[df["bill_length_mm"] > 55]), df[df["bill_length_mm"] > 55]["species"].unique())`.',edit:!0},{text:'Add `print(df[(df["species"] == "Adelie") | (df["island"] == "Dream")].shape)`.',edit:!0}],breaks:[{text:'Add `print(df["species", "island"])` at the bottom, with one pair of square brackets.',edit:!0},{text:'Add `print(df[df["species"] == "Gentoo" & df["sex"] == "female"])`, with no parentheses around the two tests.',edit:!0},{text:"Add `print(df.iloc[344])`.",edit:!0}],csq:[['Why two pairs of square brackets in `df[["species", "body_mass_g"]]`?',"The inner pair is a list of column names. One name gives a Series, and a list of names gives a DataFrame."],["Why does `df.loc[:2]` give three rows?","`loc` uses labels and includes both ends. `iloc` uses positions and stops before the end, like a list slice."],["Mask or `query`?","They do the same job. `query` reads more easily for long tests, and the mask form works everywhere."]],file:"ex37.py"},{n:38,title:"New Columns and Counts",pre:"",programs:[{file:"ex38.py",code:`# ex38.py
import pandas as pd

pd.set_option("display.width", 120)
pd.set_option("display.max_columns", 20)

df = pd.read_csv("data/penguins.csv")

df["mass_kg"] = df["body_mass_g"] / 1000
df["bill_ratio"] = (df["bill_length_mm"] / df["bill_depth_mm"]).round(2)
print(df[["body_mass_g", "mass_kg", "bill_ratio"]].head(3))

print(df["species"].value_counts())
print(df["species"].value_counts(normalize=True).round(3))
print(df["island"].unique(), df["island"].nunique())
print(df["sex"].value_counts(dropna=False))


def size_label(mass):
    if mass > 4500:
        return "large"
    if mass > 3500:
        return "medium"
    return "small"


df["size"] = df["body_mass_g"].apply(size_label)
print(df["size"].value_counts())
print(pd.crosstab(df["species"], df["size"]))

df["code"] = df["species"].str.upper().str[:3]
print(df[["species", "code"]].drop_duplicates())
print(df.shape)
`,cmd:"uv run ex38.py"}],runs:[{cmd:"uv run ex38.py",expect:`   body_mass_g  mass_kg  bill_ratio
0       3750.0     3.75        2.09
1       3800.0     3.80        2.27
2       3250.0     3.25        2.24
species
Adelie       152
Gentoo       124
Chinstrap     68
Name: count, dtype: int64
species
Adelie       0.442
Gentoo       0.360
Chinstrap    0.198
Name: proportion, dtype: float64
<StringArray>
['Torgersen', 'Biscoe', 'Dream']
Length: 3, dtype: str 3
sex
male      168
female    165
NaN        11
Name: count, dtype: int64
size
medium    149
large     115
small      80
Name: count, dtype: int64
size       large  medium  small
species
Adelie         7      85     60
Chinstrap      2      47     19
Gentoo       106      17      1
       species code
0       Adelie  ADE
152     Gentoo  GEN
276  Chinstrap  CHI
(344, 12)`}],note:"**Assigning to a new column name adds the column.** Math on columns works row by row with no loop, and `apply` runs one of your own functions on every value.",drills:[{text:'Add `print(df["island"].value_counts().index[0], df["island"].value_counts().iloc[0])` at the bottom.',edit:!0},{text:'Add `print(df[df["body_mass_g"].isna()][["body_mass_g", "size"]])`. Two penguins have no mass. Predict the size label they got.',edit:!0},{text:'Add `print((df["mass_kg"] > 5).sum(), (df["size"] == "large").mean().round(3))`.',edit:!0},{text:'Add `print(df["species"].str.len().unique(), df["species"].str.contains("e").sum())`.',edit:!0}],breaks:[{text:'Add `df["double"] = df["species"] * df["island"]` at the bottom.',edit:!0},{text:'Add `df["short"] = [1, 2, 3]`.',edit:!0},{text:"Change `.apply(size_label)` to `.apply(size_label())`.",edit:!0}],csq:[["Why did the two penguins with no mass come out `small`?","`NaN > 4500` and `NaN > 3500` are both `False`, so the function fell through to its last line. Ex 39 deals with missing values before they cause this."],["`apply` or column math?","Column math when it can be written that way, because it is faster. `apply` when the rule needs an `if`."],["What is `.str`?","It reaches the string methods for a whole column: `.str.upper()`, `.str.len()`, `.str.contains()`."]],file:"ex38.py"}],reflect:[['`df[heavy]` printed whole rows and `df.loc[heavy, ["species", "body_mass_g"]]` printed two columns of the same rows. How many rows, and what species are they?',"read those two blocks of your `ex37.py` output."],["The `crosstab` in `ex38.py` counts penguins by species and size. Which species has more than 100 `large` penguins, and how many `large` penguins do the other two species have together?","read the `crosstab` table in your output."],["In Study Drill 2 of Ex 38, two penguins with no mass were labeled `small`. Why is that label wrong, and what should the function return for them?","read your drill 2 output and the three `return` lines of `size_label`."]],grading:[["Both programs run and both outputs match",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[37,"Selecting Rows and Columns"],[38,"New Columns and Counts"]],data:["data/penguins.csv"]},{n:26,where:"site",day:"W9 Fri",minutes:80,points:10,exercises:[{n:39,title:"Missing and Dirty Data",pre:"",programs:[{file:"ex39.py",code:`# ex39.py
import pandas as pd

pd.set_option("display.width", 120)
pd.set_option("display.max_columns", 20)

raw = pd.read_csv("data/penguins_raw.csv")
print(raw.shape)
print(raw.isna().sum())

# 1. Keep eight columns and give them names that are easy to type.
names = {
    "Species": "species",
    "Island": "island",
    "Culmen Length (mm)": "bill_length_mm",
    "Culmen Depth (mm)": "bill_depth_mm",
    "Flipper Length (mm)": "flipper_length_mm",
    "Body Mass (g)": "body_mass_g",
    "Sex": "sex",
    "Date Egg": "date_egg",
}
clean = raw.rename(columns=names)[list(names.values())]
print(clean[["species", "island", "sex", "date_egg"]].head(2))

# 2. Fix the text columns.
clean["species"] = clean["species"].str.split().str[0]
clean["sex"] = clean["sex"].str.lower()
print(clean["species"].unique(), clean["sex"].unique())

# 3. Fix a column that was read as text.
print(clean["date_egg"].dtype)
clean["date_egg"] = pd.to_datetime(clean["date_egg"])
print(clean["date_egg"].dtype, clean["date_egg"].dt.year.value_counts().sort_index().to_dict())

# 4. Decide what to do with the blanks.
print(clean[clean["body_mass_g"].isna()])
dropped = clean.dropna()
filled = clean.fillna({"body_mass_g": clean["body_mass_g"].median()})
print(len(clean), len(clean.dropna(subset=["body_mass_g"])), len(dropped))
print(clean["body_mass_g"].median(), filled["body_mass_g"].isna().sum())

# 5. Find and remove repeated rows.
doubled = pd.concat([clean, clean.head(3)])
print(len(doubled), doubled.duplicated().sum(), len(doubled.drop_duplicates()))

dropped.to_csv("data/penguins_tidy.csv", index=False)
print(pd.read_csv("data/penguins_tidy.csv").shape)
`,cmd:"uv run ex39.py"}],runs:[{cmd:"uv run ex39.py",expect:`(344, 17)
studyName                0
Sample Number            0
Species                  0
Region                   0
Island                   0
Stage                    0
Individual ID            0
Clutch Completion        0
Date Egg                 0
Culmen Length (mm)       2
Culmen Depth (mm)        2
Flipper Length (mm)      2
Body Mass (g)            2
Sex                     11
Delta 15 N (o/oo)       14
Delta 13 C (o/oo)       13
Comments               290
dtype: int64
                               species     island     sex    date_egg
0  Adelie Penguin (Pygoscelis adeliae)  Torgersen    MALE  2007-11-11
1  Adelie Penguin (Pygoscelis adeliae)  Torgersen  FEMALE  2007-11-11
['Adelie' 'Gentoo' 'Chinstrap'] <StringArray>
['male', 'female', nan]
Length: 3, dtype: str
str
datetime64[us] {2007: 110, 2008: 114, 2009: 120}
    species     island  bill_length_mm  bill_depth_mm  flipper_length_mm  body_mass_g  sex   date_egg
3    Adelie  Torgersen             NaN            NaN                NaN          NaN  NaN 2007-11-16
271  Gentoo     Biscoe             NaN            NaN                NaN          NaN  NaN 2009-12-01
344 342 333
4050.0 0
347 3 344
(333, 8)`}],note:"**Dropping and filling are both choices, and both change the answer.** `dropna()` throws away every row with any blank. `fillna()` keeps the row and invents a value for it. Say which one you did.",breakOutro:"Undo the last change and run `uv run ex39.py` once more so `data/penguins_tidy.csv` is rebuilt.",drills:[{text:'Add `print(clean["sex"].isna().sum(), dropped["sex"].isna().sum())` at the bottom.',edit:!0},{text:'Add `print(clean["body_mass_g"].mean().round(1), filled["body_mass_g"].mean().round(1), dropped["body_mass_g"].mean().round(1))`. Predict whether the three means are the same.',edit:!0},{text:'Add `print(clean["date_egg"].min().date(), clean["date_egg"].max().date())`.',edit:!0},{text:'Add `print(raw["Comments"].notna().sum(), raw["Comments"].dropna().iloc[0])`.',edit:!0}],breaks:[{text:'In the `names` dictionary, change `"Culmen Length (mm)"` to `"Culmen Length"`.',edit:!0},{text:'Add `print(clean["species"].dt.year)` at the bottom.',edit:!0},{text:'Add `print(pd.to_datetime(raw["Species"]))`.',edit:!0}],csq:[["Drop or fill?","Drop when few rows are affected and you can spare them. Fill when dropping would lose too much. Never fill the column you are trying to predict."],["Why `index=False` in `to_csv`?","Without it pandas writes the row numbers as an extra first column."],["Did `rename` change `raw`?","No. Most pandas methods return a new table and leave the old one alone."]],file:"ex39.py"},{n:40,title:"Group By",pre:"",programs:[{file:"ex40.py",code:`# ex40.py
import pandas as pd

pd.set_option("display.width", 120)
pd.set_option("display.max_columns", 20)

df = pd.read_csv("data/penguins_tidy.csv")

print(df.groupby("species")["body_mass_g"].mean().round(1))
print(df.groupby("species")["body_mass_g"].agg(["count", "mean", "min", "max"]).round(1))
print(df.groupby(["species", "island"])["body_mass_g"].mean().round(1))
print(df.groupby(["species", "sex"])["body_mass_g"].mean().round(1).unstack())
print(df.groupby("island").size())
print(df.groupby("species")[["bill_length_mm", "flipper_length_mm"]].median())

summary = df.groupby("sex").agg(
    penguins=("species", "count"),
    mean_mass=("body_mass_g", "mean"),
    longest_flipper=("flipper_length_mm", "max"),
).round(1)
print(summary)

print(df.pivot_table(values="body_mass_g", index="species", columns="island", aggfunc="mean").round(0))
`,cmd:"uv run ex40.py"}],runs:[{cmd:"uv run ex40.py",expect:`species
Adelie       3706.2
Chinstrap    3733.1
Gentoo       5092.4
Name: body_mass_g, dtype: float64
           count    mean     min     max
species
Adelie       146  3706.2  2850.0  4775.0
Chinstrap     68  3733.1  2700.0  4800.0
Gentoo       119  5092.4  3950.0  6300.0
species    island
Adelie     Biscoe       3709.7
           Dream        3701.4
           Torgersen    3708.5
Chinstrap  Dream        3733.1
Gentoo     Biscoe       5092.4
Name: body_mass_g, dtype: float64
sex        female    male
species
Adelie     3368.8  4043.5
Chinstrap  3527.2  3939.0
Gentoo     4679.7  5484.8
island
Biscoe       163
Dream        123
Torgersen     47
dtype: int64
           bill_length_mm  flipper_length_mm
species
Adelie              38.85              190.0
Chinstrap           49.55              196.0
Gentoo              47.40              216.0
        penguins  mean_mass  longest_flipper
sex
female       165     3862.3            222.0
male         168     4545.7            231.0
island     Biscoe   Dream  Torgersen
species
Adelie     3710.0  3701.0     3709.0
Chinstrap     NaN  3733.0        NaN
Gentoo     5092.0     NaN        NaN`}],note:'**`groupby` splits the rows into groups, runs a calculation on each group, and puts the results in one table.** Read `df.groupby("species")["body_mass_g"].mean()` as: for each species, the mean body mass.',drills:[{text:'Add `print(df.groupby("island")["body_mass_g"].max())` at the bottom.',edit:!0},{text:'Add `print(df.groupby("species")["island"].nunique())`. Predict which species lives on the most islands.',edit:!0},{text:'Add `print(df.groupby("species")["body_mass_g"].mean().idxmax())`.',edit:!0},{text:'Add `print(df.groupby(["island", "species"]).size())`. Predict how many rows the result has.',edit:!0}],breaks:[{text:'Add `print(df.groupby("species").mean())` at the bottom.',edit:!0},{text:'Add `print(df.groupby("spec")["body_mass_g"].mean())`.',edit:!0},{text:'Add `print(df.groupby("species")["body_mass_g"].agg("middle"))`.',edit:!0}],csq:[["Which file is this reading?","`data/penguins_tidy.csv`, the file your `ex39.py` wrote. It has no blanks."],["What does `unstack` do?","It turns the inner group, here `sex`, into columns, so the result is a small table."],["`groupby` or `pivot_table`?","`pivot_table` is `groupby` on two columns followed by `unstack`. Use whichever reads better."]],file:"ex40.py"}],reflect:[["`ex39.py` printed three row counts on one line: all rows, rows with a body mass, and rows with no blank in any column. How many rows did `dropna()` remove, and which column caused most of the loss?","read that line and the `isna().sum()` table at the top of your output."],["Study Drill 2 printed the mean body mass three ways. Which of the three used an invented value, and did it move the mean?","read your drill 2 output."],["The `unstack` table in `ex40.py` shows mean mass by species and sex. In which species is the gap between female and male the largest, and how many grams is it?","read that table and subtract."]],grading:[["Both programs run and both outputs match",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[39,"Missing and Dirty Data"],[40,"Group By"]],data:["data/penguins_raw.csv","data/penguins_tidy.csv"]},{n:27,where:"site",day:"W10 Mon",minutes:45,points:10,exercises:[{n:41,title:"Sorting and Merging",pre:"`data/mpg.csv` is ready for your program to open. It lists 398 cars from the 1970s and early 1980s, with fuel economy in miles per gallon.",programs:[{file:"ex41.py",code:`# ex41.py
import pandas as pd

pd.set_option("display.width", 120)
pd.set_option("display.max_columns", 20)

cars = pd.read_csv("data/mpg.csv")
print(cars.shape)
print(cars.head(3))

print(cars.sort_values("mpg", ascending=False)[["name", "mpg", "model_year"]].head(3))
print(cars.sort_values(["cylinders", "mpg"], ascending=[True, False])[["name", "cylinders", "mpg"]].head(3))
print(cars.nlargest(3, "horsepower")[["name", "horsepower"]])
print(cars["origin"].value_counts())

# A second table that shares the origin column.
regions = pd.DataFrame({
    "origin": ["usa", "japan", "korea"],
    "continent": ["North America", "Asia", "Asia"],
})
print(regions)

left = cars.merge(regions, on="origin", how="left")
print(left.shape, left["continent"].isna().sum())
print(left[["name", "origin", "continent"]].head(3))

inner = cars.merge(regions, on="origin")
print(inner.shape)

both = cars.merge(regions, on="origin", how="outer", indicator=True)
print(both["_merge"].value_counts())
print(left.groupby("continent", dropna=False)["mpg"].mean().round(1))
`,cmd:"uv run ex41.py"}],runs:[{cmd:"uv run ex41.py",expect:`(398, 9)
    mpg  cylinders  displacement  horsepower  weight  acceleration  model_year origin                       name
0  18.0          8         307.0       130.0    3504          12.0          70    usa  chevrolet chevelle malibu
1  15.0          8         350.0       165.0    3693          11.5          70    usa          buick skylark 320
2  18.0          8         318.0       150.0    3436          11.0          70    usa         plymouth satellite
                     name   mpg  model_year
322             mazda glc  46.6          80
329   honda civic 1500 gl  44.6          80
325  vw rabbit c (diesel)  44.3          80
                name  cylinders   mpg
334    mazda rx-7 gs          3  23.7
243       mazda rx-4          3  21.5
71   mazda rx2 coupe          3  19.0
                        name  horsepower
116       pontiac grand prix       230.0
8           pontiac catalina       225.0
13   buick estate wagon (sw)       225.0
origin
usa       249
japan      79
europe     70
Name: count, dtype: int64
  origin      continent
0    usa  North America
1  japan           Asia
2  korea           Asia
(398, 10) 70
                        name origin      continent
0  chevrolet chevelle malibu    usa  North America
1          buick skylark 320    usa  North America
2         plymouth satellite    usa  North America
(328, 10)
_merge
both          328
left_only      70
right_only      1
Name: count, dtype: int64
continent
Asia             30.5
North America    20.1
NaN              27.9
Name: mpg, dtype: float64`}],note:'**`merge` matches rows by a shared column.** `how="left"` keeps every car and leaves a blank where the second table has no match. The default, `how="inner"`, keeps only the rows that match in both.',drillOutro:"Undo drill 3 when you finish.",drills:[{text:'Add `print(cars.sort_values("weight").iloc[0]["name"], cars["weight"].min())` at the bottom.',edit:!0},{text:'Add `print(cars.nsmallest(2, "mpg")[["name", "mpg"]])`.',edit:!0},{text:'In `regions`, change `"korea"` to `"europe"` and the last `"Asia"` to `"Europe"`. Predict the line that prints `left.shape` and the number of blanks.',edit:!0},{text:'Add `print(len(cars.merge(regions, on="origin", how="right")))`. Predict whether it is more or less than 398.',edit:!0}],breaks:[{text:'Change `on="origin"` to `on="country"` in the first merge.',edit:!0},{text:'Change `how="left"` to `how="center"`.',edit:!0},{text:'Add `print(cars.sort_values("price"))` at the bottom.',edit:!0}],csq:[["Did `sort_values` change `cars`?","No. It returned a sorted copy."],["How do I know rows were lost in a merge?","Compare `shape` before and after, and count the blanks in a column that came from the second table."],["What is `_merge`?","The column `indicator=True` adds. It says whether each row was found in the left table, the right table, or both."]],file:"ex41.py"}],reflect:[["`left.shape` shows the same number of rows as `cars`, and `inner.shape` shows fewer. How many cars did the inner merge lose, and what do they have in common?","read the two shape lines and the `origin` counts above them."],["The `_merge` counts show one row marked `right_only`. Which row of `regions` is it, and why did it match nothing?","read the `_merge` counts and the `regions` table."],["The last table groups by `continent` with `dropna=False`. What does the `NaN` row stand for, and what would the table hide without `dropna=False`?","read the last table of your output."]],grading:[["The program runs and its output matches",4],["Study Drills, each with a prediction written before the run",2],["Break It",1],["Reflection Questions",3]],titles:[[41,"Sorting and Merging"]],data:["data/mpg.csv"]},{n:28,where:"site",day:"W10 Wed",minutes:80,points:10,exercises:[{n:42,title:"Plots from a DataFrame",pre:"",programs:[{file:"ex42.py",code:`# ex42.py
import matplotlib.pyplot as plt
import pandas as pd

pd.set_option("display.width", 120)
pd.set_option("display.max_columns", 20)

cars = pd.read_csv("data/mpg.csv")

# Question 1. What mileage did most cars get?
cars["mpg"].plot.hist(bins=20)
plt.xlabel("Miles per gallon")
plt.ylabel("Number of cars")
plt.title("Fuel economy of 398 cars")
plt.savefig("plots/ex42_hist.png")
plt.close()

# Question 2. Do cars from different places get different mileage?
cars.boxplot(column="mpg", by="origin")
plt.ylabel("Miles per gallon")
plt.title("Fuel economy by origin")
plt.suptitle("")
plt.savefig("plots/ex42_box.png")
plt.close()

# Question 3. Do heavier cars get worse mileage?
for origin, group in cars.groupby("origin"):
    plt.scatter(group["weight"], group["mpg"], label=origin, alpha=0.6)
plt.xlabel("Weight (lb)")
plt.ylabel("Miles per gallon")
plt.title("Weight and fuel economy")
plt.legend()
plt.savefig("plots/ex42_scatter.png")
plt.close()

print(cars["mpg"].describe().round(1))
print(cars.groupby("origin")["mpg"].median())
print(cars["weight"].corr(cars["mpg"]).round(2))
`,cmd:"uv run ex42.py"}],runs:[{cmd:"uv run ex42.py",expect:`count    398.0
mean      23.5
std        7.8
min        9.0
25%       17.5
50%       23.0
75%       29.0
max       46.6
Name: mpg, dtype: float64
origin
europe    26.5
japan     31.6
usa       18.5
Name: mpg, dtype: float64
-0.83`}],seeTail:"The three pictures show under the output.",note:"**Each plot answers one question, written above it as a comment.** The three numbers printed at the end are the same three answers in number form.",drillIntro:"Write your prediction, make the change, and run it. Then look at the picture and write what you saw.",drillOutro:"Undo drills 1 and 2 when you finish and run it once more.",drills:[{text:'Change `column="mpg"` to `column="weight"` in the box plot and the `ylabel` under it to `"Weight (lb)"`. Predict which origin has the heaviest cars.',edit:!0,say:!0},{text:'Change `group["weight"]` to `group["horsepower"]` in the scatter plot and the `xlabel` to `"Horsepower"`. Predict whether the cloud of points still slopes down.',edit:!0,say:!0},{text:'Add `print(cars["horsepower"].corr(cars["mpg"]).round(2), cars["model_year"].corr(cars["mpg"]).round(2))` at the bottom. Predict the sign of each.',edit:!0}],breaks:[{text:'Change `by="origin"` to `by="country"`.',edit:!0},{text:'Change `cars["mpg"].plot.hist(bins=20)` to `cars["name"].plot.hist(bins=20)`.',edit:!0}],csq:[["What does a box plot show?","The box runs from the 25th to the 75th percentile, the line inside it is the median, and the dots are unusual values."],["What does a correlation of -0.83 mean?","The two columns move in opposite directions, and closely. 1 and -1 are perfect straight lines, and 0 is no straight-line pattern."],['Why `plt.suptitle("")`?',"`boxplot` adds a second title of its own. This line clears it."]],write:{title:"Answer the three questions",intro:"One sentence each, with a number from your output.",items:["What mileage did most cars get?","Do cars from different places get different mileage?","Do heavier cars get worse mileage?"]},file:"ex42.py"},{n:43,title:"Explore a Dataset",pre:"A first look at any dataset goes in the same five steps: shape, types, blanks, distributions, relationships. This program does all five. The two lines in capitals are the only ones that name the dataset.",programs:[{file:"ex43.py",code:`# ex43.py
import matplotlib.pyplot as plt
import pandas as pd

pd.set_option("display.width", 120)
pd.set_option("display.max_columns", 20)

PATH = "data/mpg.csv"
TARGET = "mpg"

df = pd.read_csv(PATH)
numbers = df.select_dtypes("number")
text = df.select_dtypes(exclude="number")

print("1. Shape")
print(df.shape)

print("2. Types")
print(df.dtypes)

print("3. Blanks")
print(df.isna().sum()[df.isna().sum() > 0])
print("Rows with any blank:", df.isna().any(axis=1).sum())

print("4. Distributions")
print(numbers.describe().round(1))
for column in text.columns:
    print(column, "has", df[column].nunique(), "different values. Most common:", df[column].mode()[0])

print("5. Relationships with", TARGET)
if TARGET in numbers.columns:
    related = numbers.corr()[TARGET].drop(TARGET).round(2).sort_values()
    print(related)
    strongest = related.abs().idxmax()
    print("Strongest:", strongest)
    df[TARGET].plot.hist(bins=20)
    plt.xlabel(TARGET)
    plt.title(f"Distribution of {TARGET}")
    plt.savefig("plots/ex43_target.png")
    plt.close()
    plt.scatter(df[strongest], df[TARGET], alpha=0.6)
    plt.xlabel(strongest)
    plt.ylabel(TARGET)
    plt.title(f"{strongest} and {TARGET}")
    plt.savefig("plots/ex43_relationship.png")
    plt.close()
else:
    print(df[TARGET].value_counts())
    print(df.groupby(TARGET)[numbers.columns.tolist()].mean().round(1))
    df[TARGET].value_counts().plot.bar()
    plt.ylabel("Rows")
    plt.title(f"Rows in each {TARGET}")
    plt.savefig("plots/ex43_target.png")
    plt.close()
    first = numbers.columns[0]
    df.boxplot(column=first, by=TARGET)
    plt.title(f"{first} by {TARGET}")
    plt.suptitle("")
    plt.savefig("plots/ex43_relationship.png")
    plt.close()
`,cmd:"uv run ex43.py"}],runs:[{cmd:"uv run ex43.py",expect:`1. Shape
(398, 9)
2. Types
mpg             float64
cylinders         int64
displacement    float64
horsepower      float64
weight            int64
acceleration    float64
model_year        int64
origin              str
name                str
dtype: object
3. Blanks
horsepower    6
dtype: int64
Rows with any blank: 6
4. Distributions
         mpg  cylinders  displacement  horsepower  weight  acceleration  model_year
count  398.0      398.0         398.0       392.0   398.0         398.0       398.0
mean    23.5        5.5         193.4       104.5  2970.4          15.6        76.0
std      7.8        1.7         104.3        38.5   846.8           2.8         3.7
min      9.0        3.0          68.0        46.0  1613.0           8.0        70.0
25%     17.5        4.0         104.2        75.0  2223.8          13.8        73.0
50%     23.0        4.0         148.5        93.5  2803.5          15.5        76.0
75%     29.0        8.0         262.0       126.0  3608.0          17.2        79.0
max     46.6        8.0         455.0       230.0  5140.0          24.8        82.0
origin has 3 different values. Most common: usa
name has 305 different values. Most common: ford pinto
5. Relationships with mpg
weight         -0.83
displacement   -0.80
cylinders      -0.78
horsepower     -0.78
acceleration    0.42
model_year      0.58
Name: mpg, dtype: float64
Strongest: weight`}],seeTail:"Two pictures are saved, `plots/ex43_target.png` and `plots/ex43_relationship.png`. They show under the output.",note:"**`TARGET` is the column a model will predict.** The `if` handles a number target, such as `mpg`. The `else` handles a category target, such as `origin`.",drillOutro:'Put `PATH` and `TARGET` back to `"data/mpg.csv"` and `"mpg"` when you finish and run it once more.',drills:[{text:'Change `TARGET` to `"origin"`. Predict which branch of the `if` runs, and which origin has the highest mean `mpg`.',edit:!0},{text:'Change `PATH` to `"data/penguins.csv"` and `TARGET` to `"body_mass_g"`. Predict the column named on the `Strongest:` line.',edit:!0}],breaks:[{text:'Change `TARGET` to `"price"`.',edit:!0}],csq:[["Why look before modeling?","A model fits whatever it is given. Blanks, a column read as the wrong type, or a target with one value will all produce a model, and it will be wrong."],['What does `select_dtypes("number")` do?',"It keeps only the number columns, which are the ones `describe` and `corr` can work with."],["Is the strongest correlation the cause?","No. It says the two columns move together in this data. It does not say why."]],write:{title:"Write it up",intro:"One or two sentences each, with numbers from your output.",items:["Shape. How many rows and columns, and what is one row?","Types. Which columns are numbers and which are text?","Blanks. Which columns have blanks, and how many rows would `dropna()` remove?","Distributions. What are the lowest, middle, and highest values of the target?","Relationships. Which column is most strongly related to the target, and in which direction?"]},file:"ex43.py"}],reflect:[["The scatter plot and the correlation both describe weight and mileage. What does the picture show that the single number does not?","open `plots/ex42_scatter.png` beside the last line of your `ex42.py` output."],["In step 3 of `ex43.py`, one column has blanks. Which column, how many, and what share of the 398 rows is that?","read the `3. Blanks` section of your output."],["Step 5 names the column most strongly related to `mpg`. Is the relationship positive or negative, and does the scatter plot in `plots/ex43_relationship.png` agree?","read the `Strongest:` line and the number beside that column, then open the picture."]],grading:[["`ex42.py` saves three plots and the three answers are written",3],["`ex43.py` runs and the five-part write-up is filled in",3],["Study Drills and Break It",1],["Reflection Questions",3]],titles:[[42,"Plots from a DataFrame"],[43,"Explore a Dataset"]],data:["data/mpg.csv","data/penguins.csv"]},{n:29,where:"vscode",day:"W10 Fri",minutes:80,points:10,laptop:`From here on, the course is about your own data, and the work is on your laptop, in VS Code. Every output and answer goes under its heading in \`evidence/A29.md\`, in your repository.

## Step 1. Merge and branch

Open your A16 pull request on GitHub and click **Merge pull request**, then **Confirm merge**. If it is already merged, go on.

\`\`\`
git switch main
\`\`\`

\`\`\`
git pull
\`\`\`

\`\`\`
git switch -c a29
\`\`\`

*You should see* \`Switched to a new branch 'a29'\`.

## Step 2. Get your files

Press **Download my files** at the top of this page. Open the .zip file. Move every \`.py\` file from it into the top folder of \`python-for-ai\`.

Add the packages the site had ready for you, and make a folder for the pictures:

\`\`\`
uv add matplotlib pandas
\`\`\`

\`\`\`
mkdir plots
\`\`\`

\`\`\`
uv run ex43.py
\`\`\`

*You should see* the same five sections as on the site.

## Ex 44 \xB7 Choose Your Dataset

Nothing to type in this exercise. \`check_dataset.py\` and \`Choosing a Dataset.md\` are in your repository.

## Step A. Read

Read \`Choosing a Dataset.md\`.

## Step B. Run the checker on a file that passes

\`\`\`
uv run check_dataset.py data/mpg.csv mpg
\`\`\`

*You should see*

\`\`\`
PASS  read data/mpg.csv: 398 rows, 9 columns
PASS  file size 0.0 MB (limit 50)
PASS  398 rows (need at least 200)
PASS  target column 'mpg' found
PASS  0.0% of 'mpg' is blank (limit 5%)
PASS  6 number columns besides the target (need at least 3): ['cylinders', 'displacement', 'horsepower', 'weight', 'acceleration', 'model_year']
PASS  'mpg' is a number with 129 different values: a regression problem
Your dataset passes. Problem type: regression.
\`\`\`

## Step C. Run it on a target that fails

\`\`\`
uv run check_dataset.py data/mpg.csv name
\`\`\`

*You should see*

\`\`\`
PASS  read data/mpg.csv: 398 rows, 9 columns
PASS  file size 0.0 MB (limit 50)
PASS  398 rows (need at least 200)
PASS  target column 'name' found
PASS  0.0% of 'name' is blank (limit 5%)
PASS  7 number columns besides the target (need at least 3): ['mpg', 'cylinders', 'displacement', 'horsepower', 'weight', 'acceleration', 'model_year']
FAIL  'name' has 305 classes (need 2 to 10): a classification problem
FAIL  smallest class has 1 rows (need at least 20)
2 check(s) failed.
\`\`\`

## Step D. Find your file

Pick a dataset. Put the CSV file in \`data/\`. Give it a short lowercase name with no spaces, such as \`data/nba_games.csv\`.

## Step E. Check it

\`\`\`
uv run check_dataset.py data/YOUR-FILE.csv YOUR-TARGET
\`\`\`

Paste the output under \`## Ex 44 checker output\`.

*If it broke:* read each \`FAIL\` line and the table at the bottom of \`Choosing a Dataset.md\`. Change the target or change the file, and run the checker again. **The last line must say \`Your dataset passes.\` before you go on to Ex 45.**

## Step F. Describe it

Fill in the five lines under \`## Ex 44 my dataset\` in the evidence file.

## Common Student Questions

**Can I change datasets later?** Until the end of this assignment. After that every exercise builds on it.

**My file has 2 million rows.** Take a sample. Ex 45 shows \`df.sample(5000, random_state=0)\`.

**What is a good target?** Something you would want to know before it happens, and that the other columns could plausibly hint at.

## Ex 45 \xB7 Explore Your Dataset

## Step A. Copy the program

\`\`\`
cp ex43.py ex45.py
\`\`\`

## Step B. Change six lines

Open \`ex45.py\` and make these changes. Type them.

1. Line 1: \`# ex43.py\` becomes \`# ex45.py\`.
2. \`PATH\` becomes the path of your file.
3. \`TARGET\` becomes the name of your target column.
4. All four \`savefig\` lines: \`ex43_\` becomes \`ex45_\`.

## Step C. Run it

\`\`\`
uv run ex45.py
\`\`\`

*You should see* the same five numbered sections as Ex 43, about your data, and two new pictures in \`plots/\`. Paste the output under \`## Ex 45 output\`.

*If it broke:*

- A last line that starts with \`UnicodeDecodeError\` means the file is not saved as UTF-8. Change the \`read_csv\` line to \`pd.read_csv(PATH, encoding="latin-1")\`.
- A last line that starts with \`KeyError\` means \`TARGET\` does not match a column name. Column names are case sensitive. Copy the name from section 2 of the output.
- If the file has more than 100,000 rows, add this line under \`df = pd.read_csv(PATH)\`:

\`\`\`
df = df.sample(5000, random_state=0)
\`\`\`

## Step D. Write it up

Answer the five questions under \`## Ex 45 write-up\` in the evidence file, one or two sentences each, with numbers from your output.

## Common Student Questions

**My target is a category. Is the output different?** Yes. Section 5 prints the number of rows in each class and the mean of every number column for each class, and the pictures are a bar chart and a box plot.

**A number column printed under text columns in section 4.** It was read as text, usually because of a symbol such as \`$\` or \`,\` in the values. Ex 39 has the fix: \`.str.replace\` and then \`pd.to_numeric\`.

**Many columns have blanks.** Write down how many rows \`dropna()\` would remove. You will choose between dropping and filling in Unit 4.

## Step 3. Commit, push, and open a pull request

\`\`\`
git add *.py pyproject.toml uv.lock data/YOUR-FILE.csv plots/ evidence/A29.md
\`\`\`

\`\`\`
git commit -m "A29: my dataset"
\`\`\`

\`\`\`
git push -u origin a29
\`\`\`

Open the link GitHub prints and click **Create pull request**.

## Reflection Questions

Answer in \`evidence/A29.md\`.

**1.** Which check did your first choice of file or target fail, if any, and what did you change? If it passed the first time, which check came closest to failing?
*How to get it:* read your checker output, and any earlier run in your terminal history.

**2.** Write one question a model could answer with your dataset, in this form: given (two or three columns), predict (your target). Which of the columns you named did section 5 of your output show to be related to the target?
*How to get it:* read section 5 of your \`ex45.py\` output.

**3.** Section 3 of your output lists the columns with blanks. If you dropped every row with a blank, how many rows would be left, and is that still at least 200?
*How to get it:* subtract the \`Rows with any blank\` number from the row count in section 1.`,titles:[[44,"Choose Your Dataset"],[45,"Explore Your Dataset"]],grading:[["Checker output pasted, ending in `Your dataset passes.`",2],["The five lines about your dataset",2],["`ex45.py` runs on your dataset and its output is pasted",2],["Five-part write-up with numbers from your output",2],["Reflection Questions",2]],data:[]}];var Wh="ChadwickSchool",Yh="ap-csa-crawler",oa="csa-crawler",Gh="jd12";var ia={intro:"**Post AP I: do Part 1 only**, then open the [Projects](#projects) page. **AP CSA:** do both parts. By the end, your laptop can run Java, and you have your own copy of the dungeon crawler on GitHub. Do the steps in order. Do not go on until you see what each green box says.",parts:[{title:"Part 1 \xB7 Wednesday 1/6 \xB7 everyone",note:"35 minutes. Start the downloads in Steps 2 and 3 early, and do the other steps while they run.",steps:[{title:"GitHub account",both:`Go to [github.com](https://github.com). If you have an account, sign in. If not, press **Sign up**.

- Use an email you will still have after high school.
- Pick a username you would show a college. It appears on your work.
- Save the password where you can find it tomorrow.

Then come back to this site and press **Sign in with GitHub** on the first page. That sends your username to the class list.`,see:"Your username in the top corner of github.com, and either the class home page or a note that your request was sent on this site."},{title:"Java 21",both:"Go to [adoptium.net](https://adoptium.net/temurin/releases/?version=21) and pick version **21** and the **JDK**, not the JRE.",mac:`- Open the Apple menu, **About This Mac**. If it says Apple M1, M2, or any other M chip, choose **aarch64**. If it says Intel, choose **x64**.
- Download the **.pkg** file, open it, and press Continue until it finishes.`,win:`- Choose **x64** and download the **.msi** file.
- Open it. When it lists features, turn on **Set JAVA_HOME variable**. Leave **Add to PATH** on.`,after:"Open a new terminal (Mac: the **Terminal** app. Windows: **Command Prompt**) and type:\n\n```\njavac -version\n```",see:"`javac 21` followed by a dot and more numbers."},{title:"Git",mac:"In the Terminal app, type:\n\n```\nxcode-select --install\n```\n\nPress **Install** in the window that opens. This can take 10 minutes. If it says the tools are already installed, go on.",win:`- Go to [git-scm.com/download/win](https://git-scm.com/download/win) and download the 64-bit setup.
- Press Next on every screen. The choices already made are fine.
- This also installs **Git Bash**, the terminal used for the rest of the year.`,after:`Open a new terminal (Mac: Terminal. Windows: **Git Bash**, from the Start menu) and type these, with your own name and your GitHub email:

\`\`\`
git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
\`\`\``,see:"`git version` and a number after the first line. The other three print nothing, and that is right."},{title:"VS Code",both:"Go to [code.visualstudio.com](https://code.visualstudio.com) and download it.",mac:"Open the download, and drag **Visual Studio Code** into your **Applications** folder. Open it from there, not from Downloads.",win:"Run the installer and leave **Add to PATH** checked. Then, in VS Code, press Ctrl+Shift+P, type **Terminal: Select Default Profile**, and pick **Git Bash**.",after:"In VS Code, click the Extensions icon on the left edge (four squares). Search for **Extension Pack for Java**, the one by Microsoft, and press **Install**.",see:"**Extension Pack for Java** in the list of installed extensions."}]},{title:"Part 2 \xB7 Thursday 1/7 \xB7 AP CSA",note:"About 20 minutes at the start of class. If Part 1 went quickly, go on to this today.",steps:[{title:"Your own copy of the crawler",both:`Open [this link](https://github.com/new?template_owner=${Wh}&template_name=${Yh}&name=${oa}&visibility=private) while signed in to GitHub. It starts a new repository from the class template.

- Owner: you.
- Repository name: \`${oa}\`
- Choose **Private**, then press **Create repository**.

On the new page, open **Settings**, then **Collaborators**, then **Add people**, and add \`${Gh}\`. That lets your work be read and graded.`,see:`A page at \`github.com/your-username/${oa}\` with folders named \`src\`, \`given\`, \`my\`, and \`scripts\`.`},{title:"Clone it to your laptop",both:`Make a folder for this class that is **not** inside iCloud, OneDrive, or Google Drive. Your home folder is fine. Those services move files while Git is using them.

In VS Code:

1. Open the Command Palette: Cmd+Shift+P on a Mac, Ctrl+Shift+P on Windows.
2. Type **Git: Clone** and press Enter, then **Clone from GitHub**. Sign in when the browser asks.
3. Pick \`${oa}\`, then pick your class folder.
4. Press **Open**, and then **Yes, I trust the authors**.`,see:"The folder `src` in the left panel, with a folder named `mine` inside it."},{title:"Run the game",both:"In VS Code, open **Terminal**, **New Terminal**. Type:\n\n```\nbash scripts/play.sh --text\n```\n\nType `d` and Enter to walk right. Type `quit` and Enter to stop. For the version with pictures, leave off `--text`.",see:"A map made of letters and symbols, and it changes when you move."},{title:"Your branch",both:"Your work goes on a branch named `classes`. The branch `main` stays as it is until a pull request. In the same terminal, type these one at a time:\n\n```\ngit switch -c classes\ngit push -u origin classes\nbash scripts/check.sh Quest18\n```",see:"`not started` next to Quest 18. That is right: Quest 18 is what you write next, on the [Quests](#quests) page."}]}],trouble:`| What you see | What to do |
|---|---|
| \`command not found: javac\` or \`javac is not recognized\` | Close the terminal and open a new one. If it still happens, run the Java installer again. |
| \`javac\` gives a number lower than 21 | An older Java is in front. Install version 21, open a new terminal, and check again. |
| \`bash\` is not recognized (Windows) | The terminal is not Git Bash. In VS Code, press the arrow beside the plus sign in the terminal and pick **Git Bash**. |
| \`No such file or directory\` for \`scripts/play.sh\` | VS Code is open on the wrong folder. Use **File**, **Open Folder**, and pick \`${oa}\`. |
| \`Permission denied\` when you push | VS Code is signed in to a different GitHub account. Click the person icon at the bottom left and sign out, then push again. |
| The laptop asks for an administrator's password | The laptop is managed by someone else. Raise your hand, and share a screen with a partner today. |`,daily:'```\ngit status\n```\n\n*You should see* `On branch classes`. Work, run the checker, and at the end of class:\n\n```\ngit add .\ngit commit -m "Quest 18: constructor and getters"\ngit push\n```\n\nRefresh your repository\'s page on GitHub, pick the `classes` branch, and look for your commit. If it is not there, it was not pushed.'};var Gt={school:"Chadwick School",name:"CS Review",firstPassword:"godolphins",demoDomain:"example.org",runner:"https://cs-runner-78515475711.us-west1.run.app"};var ps=(e,t=document)=>t.querySelector(e),Uh=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},Ps=e=>ye(e).replace(/^<p>([\s\S]*)<\/p>$/,"$1"),io=(e,t)=>`${e}-q${t}`,Vh=[{id:"3",title:"Unit 3 \xB7 Your own classes",branch:"classes"},{id:"4A",title:"Unit 4A \xB7 Arrays, ArrayList, searching and sorting",branch:"arrays"},{id:"4B",title:"Unit 4B \xB7 2D arrays, files, data, recursion",branch:"grids"}];function Sl(e){let t=String(e||"").trim();if(/^[\w-]{11}$/.test(t))return t;let n=t.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([\w-]{11})/);return n?n[1]:null}async function Al(e,t){let n=await t.videos(),s=Uh(),a=Tn.find(r=>r.date&&r.date>=s);e.innerHTML=`<section class="hero">
      <h1>Quests</h1>
      <p class="muted">The crawler quests, one page each: the walkthrough video, the steps, the rows the checker runs, Yours, and the challenge. You write them here, in the site's editor. For the last two you also need <a href="#setup">Setup</a>.</p>
    </section>
    ${Vh.map(r=>{let o=Tn.filter(i=>i.section===r.id);return o.length?`<section class="panel">
      <h2>${O(r.title)}</h2>
      <p class="small muted">Branch <code>${O(r.branch)}</code> \xB7 pull request after Quest ${o[o.length-1].n}</p>
      <ol class="questlist">${o.map(i=>`<li class="${i===a?"next":i.date&&i.date<s?"past":""}">
          <a href="#quest-${i.n}"><span class="qdate">${O(i.day||"Date to come")}</span><span class="qname">Quest ${i.n} \xB7 ${O(i.title)}</span><span class="qmeta">${i.points} points${n[io(t.courseId,i.n)]?' \xB7 <span class="badge">video</span>':""}${i===a?' \xB7 <span class="badge now">next</span>':""}</span></a>
        </li>`).join("")}</ol>
    </section>`:""}).join("")}
    <section class="panel small muted"><p>Your files carry over from one quest to the next. The numbers skip 24, so nothing is missing.</p></section>`}var oo=(e,t,n,s="points")=>`<div class="tablewrap"><table class="ctable rows"><thead><tr><th>row</th><th>what the checker runs</th><th>${s}</th></tr></thead><tbody>${e.map((a,r)=>`<tr><td>${t+r}</td><td>${O(a)}</td><td>${n}</td></tr>`).join("")}</tbody></table></div>`,Tl=(e,t)=>`<div class="hints" data-hints>${e.map((n,s)=>`<details${s?" hidden":""}><summary>${t} ${s+1}</summary><div>${ye(n)}</div></details>`).join("")}</div>`;function Qh(e,t){return e?`<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(e)}" title="Walkthrough video: Quest ${t.n}, ${O(t.title)}" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`:'<div class="video soon" role="note"><span class="play" aria-hidden="true">\u25B6</span><div><b>Walkthrough video coming</b><p class="small muted">The steps below have everything the video will show.</p></div></div>'}async function Ua(e,t,n){let s=Tn.findIndex(g=>g.n===t);if(s<0){location.hash="quests";return}let a=Tn[s],r=Tn[s-1],o=Tn[s+1],i=await n.videos(),h=io(n.courseId,a.n),l=i[h]?.yt||null,u=a.rows.length,p=a.yoursPoints;e.innerHTML=`<article class="quest">
    <nav class="questnav noprint"><a href="#quests">All quests</a><span>${r?`<a href="#quest-${r.n}">\u2190 Quest ${r.n}</a>`:""}${o?`<a href="#quest-${o.n}">Quest ${o.n} \u2192</a>`:""}</span></nav>
    <section class="panel">
      <p class="small muted">Unit ${a.section||a.unit} \xB7 ${O(a.meeting)} \xB7 CED ${O(a.ced)}</p>
      <h1>Quest ${a.n} \xB7 ${O(a.title)}</h1>
      <p><b>${a.day?O(a.day)+", in class. ":""}About ${O(a.minutes)} minutes. ${a.points} points${p?`, ${p} in Yours`:""}.</b><br>File: ${a.file.split(" and ").map(g=>g.split(", ").map(b=>`<code>${O(b)}</code>`).join(", ")).join(" and ")}</p>
      <div class="noprint" id="qvideo">${Qh(l,a)}</div>
      ${n.isTeacher()?`<form class="row small noprint" id="vidform"><label>YouTube link <input name="yt" size="40" value="${l?`https://youtu.be/${O(l)}`:""}" placeholder="https://youtu.be/..."></label><button class="btn small">Save</button>${l?'<button type="button" class="btn small ghost" id="vidrm">Remove</button>':""}<span id="vidmsg" class="muted" role="status"></span></form>`:""}
      <p>${Ps(a.intro)}</p>
      <div class="row noprint">${qs(a)?`<a class="btn primary" href="#work-q${a.n}">Open the editor</a>`:""}${n.isTeacher()?'<button class="btn ghost small" id="qprint">Print this quest</button>':""}</div>
    </section>
    <section class="panel"><h2>What you write</h2>${ye(a.write)}</section>
    <section class="panel"><h2>Steps</h2><ol class="qsteps">${(qs(a)?co(a):a.steps).map(g=>`<li>${ye(g)}</li>`).join("")}</ol>
      ${qs(a)?"":`<p class="small"><b>Stuck on a row?</b> ${Ps(a.stuck)}</p>`}</section>
    <section class="panel"><h2>The rows the checker runs</h2>
      <p class="small muted">One point a row. ${qs(a)?"<b>Check</b>, in the editor,":`<code>bash scripts/check.sh Quest${a.n}</code>`} runs them all and shows each FAIL with the call it made, what came back, and what should have.</p>
      ${oo(a.rows,1,1)}
      <h3>Getting started</h3><p class="small muted">Open one hint. Try again. Open the next only if you are still stuck.</p>${Tl(a.start,"Hint")}
    </section>
    ${a.yours?`<section class="panel"><h2>Yours \xB7 ${O(a.yours.title)}</h2>${ye(a.yours.body)}${oo(a.yours.rows,u+1,1)}</section>`:""}
    <section class="panel"><h2>Challenge \xB7 ${O(a.challenge.title)}</h2>
      <p><b>Extra. Not graded. The checker marks it <code>extra</code>.</b> File: <code>${O(a.challenge.file)}</code></p>
      ${ye(a.challenge.body)}${oo(a.challenge.rows,1,"extra","")}
      <h3>Hints</h3>${Tl(a.challenge.hints,"Hint")}
    </section>
    <section class="panel"><h2>For the log</h2><ol>${a.log.map(g=>`<li>${Ps(g)}</li>`).join("")}</ol></section>
    <nav class="questnav noprint"><a href="#quests">All quests</a><span>${r?`<a href="#quest-${r.n}">\u2190 Quest ${r.n}</a>`:""}${o?`<a href="#quest-${o.n}">Quest ${o.n} \u2192</a>`:""}</span></nav>
  </article>`,e.querySelectorAll("[data-hints]").forEach(g=>g.querySelectorAll("details").forEach((b,x,T)=>b.addEventListener("toggle",()=>{b.open&&T[x+1]&&(T[x+1].hidden=!1)})));let c=ps("#qprint",e);c&&(c.onclick=()=>{let g=[...e.querySelectorAll("details")].map(b=>[b,b.open,b.hidden]);g.forEach(([b])=>{b.hidden=!1,b.open=!0}),window.addEventListener("afterprint",()=>g.forEach(([b,x,T])=>{b.open=x,b.hidden=T}),{once:!0}),window.print()});let f=ps("#vidform",e);if(f){let g=ps("#vidmsg",e);f.onsubmit=async x=>{x.preventDefault();let T=Sl(new FormData(f).get("yt"));if(!T){g.textContent="That is not a YouTube link.";return}g.textContent="Saving...";try{await n.saveVideo(h,T),Ua(e,t,n)}catch(y){g.textContent="Could not save: "+(y.message||y)}};let b=ps("#vidrm",e);b&&(b.onclick=async()=>{if(b.dataset.armed!=="1"){b.dataset.armed="1",b.textContent="Remove the video?";return}try{await n.removeVideo(h),Ua(e,t,n)}catch(x){g.textContent="Could not remove: "+(x.message||x)}})}}async function Cl(e,t,n,s,a){let r=await n.videos(),o=io(n.courseId,t),i=r[o]?.yt||null;if(!e)return;e.innerHTML=`${i?`<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(i)}" title="Walkthrough video: ${O(s)}" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`:""}
    ${n.isTeacher()?`<form class="row small"><label>YouTube link <input name="yt" size="32" value="${i?`https://youtu.be/${O(i)}`:""}" placeholder="https://youtu.be/..."></label><button class="btn small">Save</button><span class="muted" role="status"></span></form>`:""}`;let h=ps("form",e);h&&(h.onsubmit=async l=>{l.preventDefault();let u=ps("[role=status]",h),p=String(new FormData(h).get("yt")).trim(),c=Sl(p);if(p&&!c){u.textContent="That is not a YouTube link.";return}try{c?await n.saveVideo(o,c):i&&await n.removeVideo(o),a()}catch(f){u.textContent="Could not save: "+(f.message||f)}})}function lo(e){let t=(s,a)=>`<section class="panel setupstep"><h2>${a}. ${O(s.title)}</h2>
    ${s.both?ye(s.both):""}
    ${s.mac?`<div class="osrow"><div><h3>Mac</h3>${ye(s.mac)}</div><div><h3>Windows</h3>${ye(s.win)}</div></div>`:""}
    ${s.after?ye(s.after):""}
    <p class="check"><b>You should see:</b> ${Ps(s.see)}</p></section>`,n=0;e.innerHTML=`<article class="quest">
    <nav class="questnav noprint"><a href="#home">Home</a><button class="btn ghost small" id="setupprint">Print</button></nav>
    <section class="hero"><span class="eyebrow">${O(Gt.school)}</span><h1>Setup day</h1><p>${Ps(ia.intro)}</p></section>
    ${ia.parts.map(s=>`<h2 class="setuppart">${O(s.title)}</h2><p class="small muted">${Ps(s.note)}</p>${s.steps.map(a=>t(a,++n)).join("")}`).join("")}
    <section class="panel"><h2>If something breaks</h2>${ye(ia.trouble)}</section>
    <section class="panel"><h2>Every day after this</h2>${ye(ia.daily)}</section>
  </article>`,ps("#setupprint",e).onclick=()=>window.print()}var xt=e=>ye(e).replace(/^<p>([\s\S]*)<\/p>$/,"$1"),ms=e=>"A"+String(e).padStart(2,"0"),Ml=e=>e.titles.map(([t,n])=>t===null?n:`Ex ${t} \xB7 ${n}`),Il=e=>{let t=/^a(\d\d)$/.exec(e);return t?Yt.find(n=>n.n===+t[1]&&n.exercises):null},Kh=e=>"work-a"+String(e.n).padStart(2,"0"),Dl=e=>{let[t,n]=e.split(/\n\s*```\w*\n/);return n===void 0?xt(t):xt(t)+ye("```\n"+n.replace(/\n?\s*```\s*$/,"").replace(/^ {3}/gm,"")+"\n```")};function Ls(e){let t=[];for(let n of e.exercises||[])n.predict&&t.push({key:`${n.n}-p`,kind:"predict",x:n,parts:Array.from({length:n.predict},(s,a)=>`${n.n}-p${a+1}`)}),n.runs.forEach((s,a)=>{t.push({key:`${n.n}-r${a+1}`,kind:"run",x:n,r:s}),s.table&&t.push({key:`${n.n}-t`,kind:"table",x:n,parts:Array.from({length:s.table.rows*s.table.cols.length},(r,o)=>`${n.n}-t${o+1}`)})}),n.drills.forEach((s,a)=>t.push({key:`${n.n}-d${a+1}`,kind:"drill",x:n,d:s,parts:s.say?[`${n.n}-d${a+1}s`]:[]})),n.breaks.forEach((s,a)=>t.push({key:`${n.n}-b${a+1}`,kind:"break",x:n,d:s,parts:s.say?[`${n.n}-b${a+1}s`]:[]})),n.write&&t.push({key:`${n.n}-w`,kind:"write",x:n,parts:n.write.items.map((s,a)=>`${n.n}-w${a+1}`)});return(e.reflect||[]).forEach((n,s)=>t.push({key:`a${e.n}-q${s+1}`,kind:"reflect",parts:[`a${e.n}-q${s+1}`]})),t}var Jh=(e,t)=>!!(e?.answers?.[t]||"").trim();function ca(e,t){let n=(t.parts||[]).every(s=>Jh(e,s));return t.kind==="run"||t.kind==="drill"||t.kind==="break"?!!e?.did?.[t.key]&&n:n}var Cn=(e,t)=>{let n=Ls(t);return{got:n.filter(s=>ca(e,s)).length,of:n.length}},Va=e=>e.replace(/0x[0-9a-f]+/g,"0x").replace(/[ \t]+$/gm,"").trimEnd();function _l(e,t,n){let s=Va(t),a=s.split(`
`);if(e.last)return a[a.length-1].includes(e.last)&&!(e.last.startsWith("6 ")&&/failed/.test(a[a.length-1]))?null:{say:`The last line should say \`${e.last}\`.`};if(n==="error"!=!!e.fails)return{say:n==="error"?"It stopped with an error. The last line names it.":""};if(e.lines)return a.length===e.lines&&a.every((l,u)=>l.startsWith(u+1+" "))?null:{say:`It should print ${e.lines} numbered lines.`};let r=e.loose?new RegExp(e.loose):null,o=l=>r?.test(l)?l.replace(/[\d.]+/g,"#").replace(/\s+/g," "):l,i=Va(e.expect).split(`
`),h=Array.from({length:Math.max(i.length,a.length)},(l,u)=>u).find(l=>o(i[l]??"\0")!==o(a[l]??"\0"));return h===void 0?null:{line:h+1,want:i[h],got:a[h]}}function ql(e,t,n){let s=Va(t).split(`
`),a=s[s.length-1];if(n==="error"&&!/ in [\d.]+s\b/.test(a))return a.slice(0,400);if(n==="stopped")return"KeyboardInterrupt";if(/ in [\d.]+s\b/.test(a))return a.replace(/=+/g,"").trim();let r=new Map;for(let l of Va(e||"").split(`
`))r.set(l,(r.get(l)||0)+1);let o=s.filter(l=>{let u=r.get(l)||0;return u&&r.set(l,u-1),!u}),i=[...r.values()].reduce((l,u)=>l+u,0);return o.slice(0,12).join(`
`).slice(0,600)||(i?`${i} line${i===1?"":"s"} no longer print${i===1?"s":""}.`:"The same output as before.")}async function Pl(e,t){let n=await t.work().catch(()=>null);e.innerHTML=`<section class="hero"><h1>Assignments</h1>
      <p class="muted">One for each class. You write and run the Python in the site's editor. When you choose your own dataset, the work moves to VS Code on your laptop.</p></section>
    ${$l.map(([s,a,r,o])=>`<section class="panel"><h2>Unit ${s} \xB7 ${O(a)}</h2><ol class="questlist lessons">${Yt.filter(i=>i.n>=r&&i.n<=o).map(i=>{let h=i.exercises?Cn(n,i):null;return`<li><a href="#lesson-${i.n}"><span class="qdate">${ms(i.n)}<br><span class="small">${O(i.day)}</span></span><span class="qname">${Ml(i).map(O).join("<br>")}</span><span class="qmeta">${i.where==="vscode"?'<span class="badge">VS Code</span>':h.got===h.of?'<span class="badge now">done</span>':h.got?`${h.got} of ${h.of} steps`:""}</span></a></li>`}).join("")}</ol></section>`).join("")}
    <section class="panel small muted"><p>Units 4 and 5, Models and the Project, use your own dataset. They come later.</p></section>`}async function ho(e,t,n){let s=Yt.findIndex(p=>p.n===t);if(s<0){location.hash="lessons";return}let a=Yt[s],r=Yt[s-1],o=Yt[s+1],i=await n.work().catch(()=>null),h=a.exercises?Cn(i,a):null,l=`<nav class="questnav noprint"><a href="#lessons">All assignments</a><span>${r?`<a href="#lesson-${r.n}">\u2190 ${ms(r.n)}</a>`:""}${o?`<a href="#lesson-${o.n}">${ms(o.n)} \u2192</a>`:""}</span></nav>`;e.innerHTML=`<article class="quest">${l}
    <section class="panel"><p class="small muted">${O(a.day)} \xB7 ${a.minutes} minutes</p><h1>${ms(a.n)} \xB7 ${Ml(a).map(O).join(" and ")}</h1>
      <p><b>${a.points} points. Due at the start of the next class.</b></p>${a.lead?ye(a.lead):""}
      <div id="lvideo" class="noprint"></div>
      ${a.exercises?`<div class="row noprint"><a class="btn primary" href="#${Kh(a)}">Open the editor</a><span class="muted">${h.got} of ${h.of} steps done</span></div>`:""}
      ${a.where==="vscode"?'<div class="row noprint"><button class="btn primary" id="lzip">Download my files</button><span class="small muted">Every program you wrote on the site, in one .zip file.</span></div>':""}</section>
    ${a.exercises?`<section class="panel"><h2>In the editor</h2><ol>${a.exercises.map(p=>`<li><b>Ex ${p.n} \xB7 ${O(p.title)}.</b> ${p.programs.map(c=>`<code>${O(c.file)}</code>`).join(" and ")}${p.drills.length?`, ${p.drills.length} Study Drills`:""}${p.breaks.length?`, ${p.breaks.length} ways to break it`:""}${p.write?", and a write-up":""}</li>`).join("")}${a.reflect?`<li><b>Reflection Questions.</b> ${a.reflect.length}</li>`:""}</ol></section>`:""}
    ${a.test?'<section class="panel" id="ltest"></section>':""}
    ${a.laptop?`<section class="panel laptop"><h2>On your laptop</h2>${ye(a.laptop)}</section>`:""}
    <section class="panel"><h2>Grading</h2><div class="tablewrap"><table class="ctable"><thead><tr><th></th><th>Points</th></tr></thead><tbody>${a.grading.map(([p,c])=>`<tr><td>${xt(p)}</td><td>${c}</td></tr>`).join("")}</tbody></table></div>${a.gradingNote?ye(a.gradingNote):""}</section>${l}</article>`,await Cl(e.querySelector("#lvideo"),a.n,n,`${ms(a.n)}, ${a.titles.map(p=>p[1]).join(" and ")}`,()=>ho(e,t,n));let u=e.querySelector("#lzip");u&&(u.onclick=async()=>{let p=await n.work(),c=Object.fromEntries(Object.entries(p?.files||{}).filter(([f,g])=>g.trim()&&f!=="python_test.py"));if(!Object.keys(c).length)return n.toast("There is nothing to download yet.");n.zip("python-for-ai files.zip",c)}),a.test&&jl(e.querySelector("#ltest"),n)}var la="a17t",El=["python_test.py","test_python_test.py","weather.csv"];async function jl(e,t){let n=null;try{n=await t.getTest()}catch{}let s=`<h2>Python Test</h2><p><b>40 minutes. Closed notes. No copying from earlier exercises.</b></p>${n?.open?`<div class="row"><a class="btn primary" href="#work-${la}">Start the test</a></div>`:"<p>The test is not open yet. It opens here on test day.</p>"}`;if(!t.isTeacher()){e.innerHTML=s;return}e.innerHTML=`<h2>Python Test</h2><p>${n?`The test files are here. The test is <b>${n.open?"open":"closed"}</b>.`:"The test files are not here yet."} Students can read them only while the test is open.</p>
    <div class="row">${n?`<button class="btn primary" id="topen">${n.open?"Close the test":"Open the test"}</button><a class="btn" href="#work-${la}">Try it</a>`:""}<label class="btn">${n?"Replace the files":"Add the three files"}<input type="file" id="tfiles" multiple accept=".py,.csv" hidden></label></div>
    <p class="small muted" id="tmsg" role="status">They are <code>python_test.py</code>, <code>test_python_test.py</code>, and <code>weather.csv</code>, in the course folder under Assignments, A17 test files. Pick all three at once.</p>`;let a=i=>{e.querySelector("#tmsg").textContent=i},r=async i=>{try{await t.saveTest(i),jl(e,t)}catch(h){a("Could not save: "+(h.message||h))}},o=e.querySelector("#topen");o&&(o.onclick=()=>r({files:n.files,open:!n.open})),e.querySelector("#tfiles").onchange=async i=>{let h=[...i.target.files],l=El.filter(u=>!h.some(p=>p.name===u));if(l.length)return a("Missing: "+l.join(", "));r({open:!1,files:Object.fromEntries(await Promise.all(El.map(async u=>[u,await h.find(p=>p.name===u).text()])))})}}var Bl=e=>({n:17,id:la,isTest:!0,exercises:[],reflect:[],data:[],start:{"python_test.py":e.files["python_test.py"]},given:{"test_python_test.py":e.files["test_python_test.py"],"data/weather.csv":e.files["weather.csv"]}}),Ll=(e,t)=>`<h1>Python Test</h1><p><b>40 minutes. Closed notes. No copying from earlier exercises.</b></p>
  <h2>Write the functions</h2><p><code>python_test.py</code> has functions with no bodies. Each docstring says what the function returns. Write the bodies. Do not change the names or the parameters.</p>
  <h2>The data</h2><p>The first rows of <code>data/weather.csv</code>:</p><pre class="code ap">${O(e.given["data/weather.csv"].split(`
`).slice(0,5).join(`
`))}</pre><p>Some values are <code>NA</code>.</p>
  <h2>Run the tests</h2><p>Press <b>Run</b> as often as you like. Read the lines that start with <code>E</code>. What is here when the test closes is what is graded.</p>
  <p class="big-ok" id="tscore" ${t.test?"":"hidden"}>${t.test?`<b>${t.test.got} of ${t.test.of} tests pass.</b>`:""}</p>`,js=(e,t,n,s=1,a=!1)=>`<textarea class="ans" data-ans="${t}" rows="${s}" aria-label="${O(n)}" ${a?"readonly":""} spellcheck="true">${O(e.answers?.[t]||"")}</textarea>`,Bs=e=>`<span class="tick ${e?"on":""}" aria-label="${e?"Done":"Not done"}">${e?"\u2713":""}</span>`;function Ol(e,t,{watching:n=!1}={}){let s=Ls(e),a=u=>ca(t,s.find(p=>p.key===u)),r=u=>t.did?.[u],o=Cn(t,e),i=(u,p,c)=>`<ol class="variants">${p.map((f,g)=>{let b=`${u.n}-${c}${g+1}`,x=r(b);return`<li>${Bs(a(b))}<div>${Dl(f.text)}
      ${c==="d"?`<label class="small">Prediction</label>${js(t,b,`Prediction, drill ${g+1}`,1,!!x||n)}`:""}
      ${n?"":`<button class="btn small" data-rec="${b}">${x?"Run it again":c==="d"?"Run this drill":"Run it broken"}</button>`}
      ${x?`<pre class="printed" aria-label="What printed">${O(x.out)}</pre>`:""}${f.say?`<label class="small">${c==="d"?"What you saw":"In your words"}</label>${js(t,b+"s","What you saw",2,n)}`:""}</div></li>`}).join("")}</ol>`,h=u=>n?"":`<p class="row"><button class="btn small ghost" data-back="${u.n}">Put my program back</button><span class="small muted">The way it was when the output matched.</span></p>`,l=u=>`<section class="ex"><h2 class="exh">Ex ${u.n} \xB7 ${O(u.title)}</h2>${u.pre?ye(u.pre):""}
    ${u.programs.map(p=>`<h3>${O(p.head||"Type this")}</h3><p>${p.pre?xt(p.pre)+" ":""}Type it in <button class="linkish" data-open="${O(p.file)}">${O(p.file)}</button>.</p><pre class="code ap prog">${O(p.code.trimEnd())}</pre>`).join("")}
    ${u.predict?`<h3>${Bs(a(u.n+"-p"))} Predictions</h3><div class="preds">${Array.from({length:u.predict},(p,c)=>`<label>${c+1}${js(t,`${u.n}-p${c+1}`,`Prediction for line ${c+1}`,1,!!r(u.n+"-r1")||n)}</label>`).join("")}</div>`:""}
    ${u.runs.map((p,c)=>`${p.before?ye(p.before):c===0&&u.runNote?`<p>${xt(u.runNote)}</p>`:""}<pre class="code ap">${O(p.cmd)}</pre>${c===0&&u.typeNote?ye(u.typeNote):""}
      <h3>${Bs(a(`${u.n}-r${c+1}`))} You should see</h3>${p.see?ye(p.see):p.expect!==void 0?`<pre class="code ap">${O(p.expect)}</pre>${p.loose?"<p>The times will differ on every run. The array should be several times faster.</p>":""}`:ye(u.see)}${p.after?ye(p.after):""}
      ${p.table?`<h3>${Bs(a(u.n+"-t"))} The six errors</h3><div class="tablewrap"><table class="ctable tb"><thead><tr><th>Run</th>${p.table.cols.map(f=>`<th>${xt(f)}</th>`).join("")}</tr></thead><tbody>${Array.from({length:p.table.rows},(f,g)=>`<tr><td>${g+1}</td>${p.table.cols.map((b,x)=>`<td>${js(t,`${u.n}-t${g*p.table.cols.length+x+1}`,`Run ${g+1}, ${b}`,1,n)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:""}`).join("")}
    ${u.seeTail?ye(u.seeTail):""}${u.note?ye(u.note):""}${u.after?ye(u.after):""}
    ${u.write?`<h3>${Bs(a(u.n+"-w"))} ${O(u.write.title)}</h3><p>${xt(u.write.intro)}</p><ol>${u.write.items.map((p,c)=>`<li>${xt(p)}${js(t,`${u.n}-w${c+1}`,p,2,n)}</li>`).join("")}</ol>`:""}
    ${u.drills.length?`<h3>Study Drills</h3><p>${xt(u.drillIntro||"Write your prediction, make the change, and run it. The prediction locks when you run.")}</p>${i(u,u.drills,"d")}${u.drillOutro?ye(u.drillOutro):""}${h(u)}`:""}
    ${u.breaks.length?`<h3>Break It</h3><p>${xt(u.breakIntro||"Make one change, run it, read the last line of the error, and undo the change.")}</p>${i(u,u.breaks,"b")}${u.breakOutro?ye(u.breakOutro):""}${h(u)}`:""}
    ${u.csq?.length?`<h3>Common Student Questions</h3>${u.csq.map(([p,c])=>`<details><summary>${xt(p)}</summary>${ye(c)}</details>`).join("")}`:""}</section>`;return`<p class="small"><a href="#lessons">All assignments</a> \xB7 <a href="#lesson-${e.n}">Assignment page</a></p><h1>${ms(e.n)}</h1><p class="small muted" id="stepcount">${o.got} of ${o.of} steps done</p>${e.lead?ye(e.lead):""}
    ${e.exercises.map(l).join("")}
    ${e.reflect?.length?`<section class="ex"><h2 class="exh">Reflection Questions</h2><ol class="variants">${e.reflect.map(([u,p],c)=>`<li>${Bs(a(`a${e.n}-q${c+1}`))}<div>${xt(u)}<p class="small muted"><i>How to get it:</i> ${xt(p)}</p>${js(t,`a${e.n}-q${c+1}`,`Answer to question ${c+1}`,3,n)}</div></li>`).join("")}</ol></section>`:""}
    ${e.test?'<p class="row"><a class="btn" href="#lesson-17">Go to the Python Test</a></p>':""}${e.laptop?`<p class="row"><a class="btn" href="#lesson-${e.n}">Next: on your laptop</a></p>`:""}`}var Rl=e=>[...Yt.filter(t=>t.exercises).map(t=>({l:t,p:Cn(e,t)})).filter(({p:t})=>t.got).slice(-3).map(({l:t,p:n})=>`${ms(t.n)} ${n.got}/${n.of}`),...e.test?[`Python Test ${e.test.got}/${e.test.of}`]:[]].join(", ");function Nl(e,t){let n=Yt.find(i=>i.n===t),s=i=>O(e.answers?.[i]||"")||'<span class="muted">blank</span>',a=Cn(e,n),r=i=>i?new Date(i.t).toLocaleString("en-US",{month:"numeric",day:"numeric",hour:"numeric",minute:"2-digit"}):"",o=(i,h,l)=>h.map((u,p)=>{let c=`${i.n}-${l}${p+1}`,f=e.did?.[c];return`<tr><td>${Dl(u.text)}</td><td>${l==="d"?s(c):""}${u.say?`${l==="d"?"<br>":""}<span class="small muted">In their words:</span> ${s(c+"s")}`:""}</td><td>${f?`<pre class="printed">${O(f.out)}</pre><span class="small muted">${r(f)}</span>`:'<span class="muted">not run</span>'}</td></tr>`}).join("");return`<p>${a.got} of ${a.of} steps done.</p>${n.exercises.map(i=>`<h3>Ex ${i.n} \xB7 ${O(i.title)}</h3><p>${i.runs.map((h,l)=>{let u=e.did?.[`${i.n}-r${l+1}`];return`<code>${O(h.cmd)}</code> ${u?`matched ${r(u)}`:"has not matched yet"}`}).join("<br>")}</p>
    ${i.predict?`<details><summary>${i.predict} predictions</summary><ol>${Array.from({length:i.predict},(h,l)=>`<li>${s(`${i.n}-p${l+1}`)}</li>`).join("")}</ol>${e.did?.[`${i.n}-r1`]?.full?`<pre class="printed">${O(e.did[`${i.n}-r1`].full)}</pre>`:""}</details>`:""}
    ${i.runs.filter(h=>h.table).map(h=>`<div class="tablewrap"><table class="ctable"><tbody>${Array.from({length:h.table.rows},(l,u)=>`<tr><td>${u+1}</td>${h.table.cols.map((p,c)=>`<td>${s(`${i.n}-t${u*h.table.cols.length+c+1}`)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`).join("")}
    ${i.write?`<ol>${i.write.items.map((h,l)=>`<li><span class="muted">${xt(h)}</span><br>${s(`${i.n}-w${l+1}`)}</li>`).join("")}</ol>`:""}
    ${i.drills.length+i.breaks.length?`<div class="tablewrap"><table class="ctable answers"><thead><tr><th>Change</th><th>Prediction</th><th>What printed</th></tr></thead><tbody>${o(i,i.drills,"d")}${o(i,i.breaks,"b")}</tbody></table></div>`:""}`).join("")}
    <h3>Reflection Questions</h3><ol>${(n.reflect||[]).map(([i],h)=>`<li><span class="muted">${xt(i)}</span><br>${s(`a${n.n}-q${h+1}`)}</li>`).join("")}</ol>
    <h3>Grading</h3><div class="tablewrap"><table class="ctable"><tbody>${n.grading.map(([i,h])=>`<tr><td>${xt(i)}</td><td>${h}</td></tr>`).join("")}</tbody></table></div>`}var Xh="314.0.8",zl=`https://cdn.jsdelivr.net/pyodide/v${Xh}/full/`;var Fm=String.raw`
import builtins, importlib, io, linecache, os, random, shlex, sys, traceback, types, warnings
ROOT = "/python-for-ai"
LIMIT = 200_000
sys.dont_write_bytecode = True
os.environ["MPLBACKEND"] = "Agg"
os.environ["NO_COLOR"] = "1"
os.environ["PYTHON_COLORS"] = "0"
os.environ["COLUMNS"] = "80"

# Matplotlib draws its text through code that warns about itself here. The warning is not about the student's program.
warnings.filterwarnings("ignore", message="The [xy] parameter as float was deprecated")
_FILTERS = list(warnings.filters)

class _NeedInput(BaseException):
    pass

class _Out(io.TextIOBase):
    def __init__(self, send):
        self.send, self.n = send, 0
    def writable(self):
        return True
    def write(self, s):
        # This system numbers the error 44. Everywhere else it is 2.
        s = s.replace("[Errno 44] No such file", "[Errno 2] No such file")
        if self.n < LIMIT:
            self.send(s)
            if self.n + len(s) >= LIMIT:
                self.send("\n... (too much output, so the rest is not shown)\n")
        self.n += len(s)
        return len(s)

def _clean():
    for name, m in list(sys.modules.items()):
        f = getattr(m, "__file__", None) or ""
        if f.startswith(ROOT + "/"):
            del sys.modules[name]
    importlib.invalidate_caches()
    linecache.clearcache()
    warnings.filters[:] = _FILTERS
    random.seed()
    if "pandas" in sys.modules:
        import pandas as pd
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            pd.reset_option("all")
    if "matplotlib.pyplot" in sys.modules:
        import matplotlib, matplotlib.pyplot as plt
        plt.close("all")
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            matplotlib.rcdefaults()
        matplotlib.use("Agg")
    if "numpy" in sys.modules:
        import numpy as np
        np.set_printoptions(edgeitems=3, infstr="inf", linewidth=75, nanstr="nan", precision=8, suppress=False, threshold=1000, formatter=None)

def _show(e, out):
    tb = e.__traceback__
    while tb is not None and not tb.tb_frame.f_code.co_filename.startswith(ROOT + "/"):
        tb = tb.tb_next
    out.write("".join(traceback.format_exception(type(e), e, tb)))

def _command(text):
    """What a command line asks for: ("file", argv), ("pytest", argv), or ("error", what to say)."""
    try:
        w = shlex.split(text)
    except ValueError:
        return "error", ["A quotation mark is missing in the command."]
    if w[:2] != ["uv", "run"] or len(w) < 3:
        return "error", ["The command starts with uv run, then the name of the file."]
    w = w[2:]
    if w[0] == "--with" and len(w) > 2:
        w = w[2:]
    if w[0] == "pytest":
        return "pytest", w[1:]
    if w[0] in ("python", "python3") and len(w) > 1:
        w = w[1:]
    if not w[0].endswith(".py"):
        return "error", [f"{w[0]} is not a Python file. The name ends in .py."]
    if not os.path.isfile(os.path.join(ROOT, w[0])):
        return "error", [f"There is no file named {w[0]} here."]
    return "file", w

def _go(command, typed, send):
    """Runs one command. Returns "ok", "error", "input" (it needs one more line), or "refused"."""
    kind, argv = _command(command)
    if kind == "error":
        send(argv[0] + "\n")
        return "refused"
    _clean()
    os.makedirs(ROOT + "/plots", exist_ok=True)
    os.chdir(ROOT)
    typed = list(typed)
    out = _Out(send)
    def _input(prompt=""):
        out.write(str(prompt))
        if not typed:
            raise _NeedInput
        line = typed.pop(0)
        out.write(line + "\n")
        return line
    keep = sys.stdout, sys.stderr, sys.argv, list(sys.path), builtins.input, sys.modules.get("__main__")
    sys.stdout = sys.stderr = out
    builtins.input = _input
    sys.path[:] = [ROOT] + [p for p in sys.path if p not in ("", ROOT)]
    try:
        if kind == "pytest":
            import pytest
            sys.argv = ["pytest", *argv]
            return "ok" if pytest.main([*argv, "-p", "no:cacheprovider", "--color=no"]) == 0 else "error"
        sys.argv = argv
        path = os.path.join(ROOT, argv[0])
        main = types.ModuleType("__main__")
        main.__file__ = path
        main.__builtins__ = builtins
        with open(path, "rb") as f:
            code = compile(f.read(), path, "exec", dont_inherit=True)
        sys.modules["__main__"] = main
        exec(code, main.__dict__)
        return "ok"
    except _NeedInput:
        return "input"
    except SystemExit as e:
        if e.code not in (None, 0):
            out.write(f"{e.code}\n" if isinstance(e.code, str) else "")
            return "error"
        return "ok"
    except BaseException as e:
        _show(e, out)
        return "error"
    finally:
        sys.stdout, sys.stderr, sys.argv, path_, builtins.input, was = keep
        sys.path[:] = path_
        if was is not None:
            sys.modules["__main__"] = was
        os.chdir(ROOT)
`,Hm=new TextEncoder,Wm=new TextDecoder;var Qn=null,tn=null,uo=!1,po=zl,Qa={},Fl=0,jt=null;function fo(){if(tn)return tn;uo=!1;let e=Qn=new Worker(new URL("py-worker.js",document.baseURI),{type:"module"});return tn=new Promise((t,n)=>{e.onerror=s=>{s.preventDefault?.(),mo("Python did not load. Check the connection, then reload the page."),n(new Error("worker"))},e.onmessage=({data:s})=>{if(s.type==="ready")return uo=!0,t();if(s.type==="failed"&&!s.id)return mo(""),n(new Error(s.message));!jt||s.id!==jt.id||(s.type==="out"?(jt.text+=s.text,jt.see(jt.text)):s.type==="loading"?jt.note(s.name):s.type==="failed"?(console.error(s.message),Ka({status:"broken"})):Ka({status:s.status,wrote:s.wrote}))}}),tn.then(()=>e.postMessage({type:"files",empty:!0,files:Qa}),()=>{}),e.postMessage({type:"start",base:po}),tn}function mo(){Qn?.terminate(),Qn=null,tn=null,jt&&Ka({status:"broken"})}function Ka(e){let t=jt;jt=null,t?.done({...e,text:t.text})}async function Hl(e,t){t&&t!==po&&(po=t,mo());let n=Object.fromEntries(await Promise.all(e.map(async a=>{let r=await fetch("course/python/"+a);if(!r.ok)throw new Error(a);return[a,new Uint8Array(await r.arrayBuffer())]})));Qa=n;let s=tn;await fo(),s&&Qn.postMessage({type:"files",empty:!0,files:n})}function Wl(e){Qa={...Qa,...e},tn&&tn.then(()=>Qn.postMessage({type:"files",files:e})).catch(()=>{})}async function Yl({command:e,files:t,typed:n=[]},{see:s=()=>{},note:a=()=>{}}={}){try{(!uo||!tn)&&(a("Python"),await fo(),a(null))}catch(r){return console.error(r),{status:"broken",text:""}}return new Promise(r=>{jt={id:++Fl,text:"",see:s,note:a,done:r},Qn.postMessage({type:"run",id:Fl,command:e,files:t,typed:n})})}function go(){jt&&(Qn.terminate(),Qn=null,tn=null,jt.text=jt.text.trimEnd().split(`
`).slice(-400).join(`
`)+`
KeyboardInterrupt
`,Ka({status:"stopped",wrote:[]}),fo().catch(()=>{}))}var ae=(e,t=document)=>t.querySelector(e),ht=(e,t=document)=>[...t.querySelectorAll(e)],wo=e=>ye(e).replace(/^<p>([\s\S]*)<\/p>$/,"$1"),Xa={6:Ki,7:Ji,8:el,9:tl,10:al},ua=[Kr,ol,il,ll,Ga,An,dl,hl,ul,pl],gs=e=>[...Object.values(Xa),...ua].find(t=>t.task===e),Ns={crawler:{course:"csa",title:"Quests"},python:{course:"ml",title:"Assignments"},...Object.fromEntries(Object.values(Xa).map(e=>[e.task,{course:"dsa",title:`Project ${e.n}. ${e.title}`}])),...Object.fromEntries(ua.map(e=>[e.task,{course:"dsa",title:`Lab ${e.n}. ${e.title}`}]))},yo=(e,t)=>e.gates.filter(n=>t?.passes?.[n.test]),Gl=e=>{let t=Object.keys(Ns).filter(s=>Ns[s].course===e),n="";try{n=sessionStorage.getItem("work-task-"+e)}catch{}return t.includes(n)?n:t[0]},Zh=(e,t)=>{try{sessionStorage.setItem("work-task-"+e,t)}catch{}},qs=e=>e.n<=40,Os=e=>{let t=Math.round(e/1e3),n=Math.floor(t/60),s=Math.floor(n/60);return s?`${s} h ${n%60} min`:n?`${n} min${n<5&&t%60?` ${t%60} s`:""}`:`${t} s`},da=e=>e?new Date(e).toLocaleString("en-US",{weekday:"short",month:"numeric",day:"numeric",hour:"numeric",minute:"2-digit"}):"",fs=e=>e.split("/").pop();function co(e){let t=e.file.match(/[\w/]+\.(java|txt)/g)||[],n=[];for(let s of e.steps)s=s.replace(/\n[\s\S]*$/,"").replace(/`(?:src\/mine|my)\/(\w+\.(?:java|txt))`/g,"`$1`"),s=s.split(/(?<=[.:])\s+(?=[A-Z`*])/).filter(r=>!/\bgit\b|push|\bcommit|pull request|On GitHub|\*\*Create\*\*|Setup page|play\.sh|^Play\b|Then play|^Then:|special d|Every monster on the level is|They promise the same as the given|Start the branch|walk next to/i.test(r)).join(" ").trim(),s=s.replace(/^Open `(\w+\.\w+)`(?=[ .,])/,"Open the `$1` tab").replace(/Run `bash scripts\/check\.sh (Quest\d+)`( before you change anything else)?/g,(r,o,i)=>(o==="Quest"+e.n?"Press **Check**":"Press **Check every quest**")+(i||"")).replace(/run `bash scripts\/check\.sh (Quest\d+)` too/g,"press **Check every quest**").replace(/, then `Quest\d+`(?: (?:to|and) `Quest\d+`)?/g,", then **Check every quest**").replace(/ in the debugger/g," on paper").replace(/ Then check it on paper\./,"").replace(/`given\/API\.md`/g,"the crawler's `API.md`"),e.n===26&&s.startsWith("Make `YourClass.java`")&&(s="Press **+ your class**, above the editor, and give your class a name."),s&&!/^\W*$/.test(s)&&n.push(s);return n.some(s=>s.includes("**Check**"))||n.push("Press **Check**."),n}function eu(e){let t=[...e.file.match(/(?:src\/mine|my)\/\w+\.(?:java|txt)/g)||[],...e.challenge?.file?.match(/(?:src\/mine|my)\/\w+\.(?:java|txt)/g)||[]];return[...new Set(t)].filter(n=>za[n]!==void 0)}function bo(e,t){let n=0,s=Math.min(e.length,t.length);for(;n<s&&e[n]===t[n];)n++;let a=0;for(;a<s-n&&e[e.length-1-a]===t[t.length-1-a];)a++;return[n,e.length-n-a,t.slice(n,t.length-a)]}var tu=(e,[t,n,s])=>e.slice(0,t)+s+e.slice(t+n),ut=null;function Ut(e,t){if(document.body.classList.toggle("nocopy",e),Ut.on===e)return;Ut.on=e;let n=e?"addEventListener":"removeEventListener";Ut.stop||(Ut.stop=s=>{s.target.closest?.("input, textarea")&&s.type!=="contextmenu"||(s.preventDefault(),(s.type==="copy"||s.type==="beforeprint")&&t("Copying is turned off on this page."),ut&&s.type==="copy"&&ut.blocked("copy",0))}),Ut.keys||(Ut.keys=s=>{let a=(s.key||"").toLowerCase();(s.ctrlKey||s.metaKey)&&["p","s","u"].includes(a)&&(s.preventDefault(),s.stopPropagation())});for(let s of["copy","cut","contextmenu","dragstart"])document[n](s,Ut.stop,!0);document[n]("keydown",Ut.keys,!0)}async function vo(){if(!ut)return;let e=ut;ut=null,e.stop(),await e.flush(),document.body.classList.remove("working")}async function ko(e,t,n){await vo();let s=/^q\d+$/.test(t)?Tn.find(k=>k.n===+t.slice(1)):null,a=s?null:gs(t),r=Il(t);if(t===la){let k=await n.getTest().catch(()=>null);if(!k||!k.open&&!n.isTeacher()){n.toast("The Python Test is not open."),location.hash="lesson-17";return}r=Bl(k)}if(!s&&!a&&!r||s&&!qs(s)){location.hash="home";return}let o=s?"crawler":r?"python":a.task,i=n.sid(),h=n.backend.workId(i,o),l=s?za:r?r.start||{}:a.starters;e.innerHTML='<p class="muted">Opening your work...</p>';let u,p=null,c=null,f="solo",g="";try{if(n.isTeacher()||(p=await n.backend.getPairOf(i,o)),f=Ur(p,i),f==="solo"&&(p=null),u=await n.backend.loadWork(h),f==="driver"||f==="navigator"){let k=await n.backend.loadLive(p.id,"code");k&&(u={...u,files:JSON.parse(k.files)}),f==="driver"&&(g=n.backend.workId(dn(p,i),o),c=await n.backend.loadWork(g),c&&delete c.id)}}catch{e.innerHTML='<section class="panel"><h1>Your work did not load</h1><p>Check the connection, then reload the page. Nothing was lost.</p></section>';return}let b=!u;u={sid:i,task:o,files:{},passes:{},runs:[],away:[],blocked:{n:0,last:0},ms:0,n:0,started:Date.now(),...u},delete u.id;let x=a?.lab?u.lab||(u.lab={set:i,round:{},done:{},got:0,log:[]}):null,T=()=>u.lab,y=k=>u.files[k]??l[k]??"",_=()=>r?r.isTest?["python_test.py"]:[...new Set(r.exercises.flatMap(k=>k.programs.flatMap(M=>[...M.uses||[],M.file])))].sort((k,M)=>B(k)-B(M)):s?[...eu(s),...s.n===26?Object.keys(u.files).filter(k=>l[k]===void 0):[]]:Object.keys(l),B=k=>{let M=r.exercises.flatMap(H=>H.programs.map(Y=>Y.file)).indexOf(k);return M<0?99:M},z=k=>a?.gates.find(M=>M.test+".java"===k),q=k=>!!u.passes[k.test],D=()=>a.gates.every(q),N=k=>!!a&&!x&&!z(k)&&!a.gates.some(M=>q(M)&&M.opens.includes(k)),ne=f==="navigator"||f==="wait",oe=p?p.names[dn(p,i)]||"your partner":"",L=!0,ee=0,ie=null,Ie=0,_e=[],Ae=_()[0],Ee=null,wt=[],We=!1,Pt=Date.now(),nt=0,Fn=0,ot=0,lt=!1;document.body.classList.add("working"),e.innerHTML=`<div class="wk">
    <section class="wk-read" aria-label="Instructions" id="wkread"></section>
    <section class="wk-code${f==="solo"?"":" paired"}" aria-label="${ne?"The code":"Your code"}">
      ${f==="solo"?"":'<div class="wk-pair" id="wkpair"></div>'}
      <div class="wk-tabs" role="tablist" id="wktabs"></div>
      <div class="wk-ed"><div id="wked"></div></div>
      <div class="wk-bar" id="wkbar"></div>
      <div class="wk-out" id="wkout" role="status" tabindex="0" aria-label="Results"></div>
      <div class="wk-away" id="wkaway" hidden><div><h2>You left this page</h2><p id="wkawaytext"></p><button class="btn primary big" id="wkback">Continue</button></div></div>
    </section></div>`;function cn(){let k=ae("#wkread");if(r)return os(k);if(x)return Hn(k);s?k.innerHTML=`<p class="small"><a href="#quests">All quests</a> \xB7 <a href="#quest-${s.n}">Quest page</a></p><h1>Quest ${s.n} \xB7 ${O(s.title)}</h1><p>${wo(s.intro)}</p>
      <h2>What you write</h2>${ye(s.write)}<h2>Steps</h2><ol class="qsteps">${co(s).map(M=>`<li>${ye(M)}</li>`).join("")}</ol>
      ${s.yours?`<h2>Yours \xB7 ${O(s.yours.title)}</h2>${ye(s.yours.body)}`:""}
      <h2>Hints</h2>${s.start.map((M,H)=>`<details${H?" hidden":""}><summary>Hint ${H+1}</summary><div>${ye(M)}</div></details>`).join("")}
      <h2>Challenge \xB7 ${O(s.challenge.title)}</h2><p class="small muted">Extra. Not graded.</p>${ye(s.challenge.body)}`:k.innerHTML=`<p class="small"><a href="#projects">All projects</a>${a.label?"":` \xB7 <a href="#project-${a.n}">Project page</a>`}</p><h1>${a.label||`Project ${a.n}`} \xB7 ${O(a.title)}</h1>
      <ol class="wk-stages">${a.gates.map(M=>{let H=a.gates.length>1||a.label,Y=q(M),F=!Y&&M===a.gates.find(re=>!q(re));return`<li class="${Y?"done":F?"now":""}">${H?`Tests for ${M.cls}`:"Write tests"}</li><li class="${Y?u.best>=100?"done":"now":""}">${H?M.opens.map(re=>re.replace(".java","")).join(", "):"Write the project"}</li>`}).join("")}<li class="${u.best>=100?"done":""}">Pass the hidden tests</li></ol>
      ${a.teach?`<details class="teach" ${yo(a,u).length?"":"open"}><summary>How it works</summary><div>${so(ye(a.teach))}</div></details>`:""}
      ${a.gates.filter((M,H,Y)=>q(M)||M===Y.find(F=>!q(F))).sort((M,H)=>q(H)-q(M)||(q(M)?a.gates.indexOf(H)-a.gates.indexOf(M):0)).map(M=>ye(q(M)?M.building:M.testing)).join("<hr>")}<h2>What it promises</h2>${ye(a.read)}`,ao(k),ht("details:not(.teach, .ask)",k).forEach((M,H,Y)=>M.addEventListener("toggle",()=>{M.open&&Y[H+1]&&(Y[H+1].hidden=!1)}))}let st=k=>Math.round(k).toLocaleString("en-US"),It=k=>eo.find(([M])=>M===k)?.[1]||k;function Hn(k){let M=k.scrollTop,H=ht("details",k).map(U=>U.open),Y=document.activeElement?.dataset?.lab,F=T(),re=ne?"disabled":"",pe=u.answers||{},$e=(U,Se,Ge)=>U?`. Best so far: ${U} of ${Se}${Ge}`:"",Be=(U,Se,Ge,sa="grows like")=>`<select data-lab="${U}" aria-label="${Se}" ${re}><option value="">${sa}</option>${Ge.map(([Yi,Ch])=>`<option value="${Yi}" ${pe[U]===Yi?"selected":""}>${O(Ch)}</option>`).join("")}</select>`,De=(U,Se,Ge)=>`<input data-lab="${U}p" value="${O(pe[U+"p"]||"")}" placeholder="${Se}" aria-label="${Ge}" autocomplete="off" inputmode="decimal" ${re}>`,ze=`<button class="btn small" ${re}>Lock it in</button>`,dt={mystery:()=>[{name:"Your program",points:"40 points"+$e(F.got,16," tests"),done:F.got===16},{name:"Your machines",points:"12 points each",done:us.every(U=>F.done[U]),html:`<div class="labs">${us.map(U=>{let Se=F.done[U];return Se?`<div class="lab done"><b>${U}</b><span>${O(Se.was)}${Se.steps?`. You said ${st(Se.guess)}. It takes ${st(Se.steps)}.`:""}</span></div>`:`<form class="lab" data-m="${U}"><b>${U}</b>${Be(U+"g",`How machine ${U} grows`,Qr.filter(([Ge])=>U!=="E"||["n","n2","n3"].includes(Ge)))}${U==="E"?"":De(U,"steps at 1,048,576",`Steps machine ${U} takes at 1,048,576`)}${ze}</form>`}).join("")}</div>`}],sorts:()=>[{name:"Your program",points:"40 points"+$e(F.got,16," tests"),done:F.got===16},{name:"Your sorts",points:"12 points each",done:us.every(U=>F.done[U]),html:`<div class="labs">${us.map(U=>{let Se=F.done[U];return Se?`<div class="lab done"><b>${U}</b><span>${O(It(Se.was))}. You said ${st(Se.guess)}. It takes ${st(Se.steps)}.</span></div>`:`<form class="lab" data-m="${U}"><b>${U}</b>${Be(U+"g",`Which sort ${U} is`,eo,"this is")}${De(U,"compares for 1,000,000 in order",`Compares sort ${U} takes for 1,000,000 numbers in order`)}${ze}</form>`}).join("")}</div>`}],counts:()=>[{name:"Your formulas",points:"80 points"+$e(F.got,16," tests"),done:F.got===16,before:`<h2>Your loops</h2>${rl(F.set).map((U,Se)=>`<h3>Loop ${Se+1}</h3><pre class="code">${Ds(U)}</pre>`).join("")}`},{name:"Order of growth",points:"20 points"+$e(F.right,8,""),done:F.right===8,html:`<form id="growths"><div class="labs two">${[1,2,3,4,5,6,7,8].map(U=>`<label class="lab"><span>Loop ${U}</span>${Be(U+"g",`How loop ${U} grows`,Qr)}</label>`).join("")}</div><button class="btn" ${re}>Check the growths</button></form>`}],bytes:()=>[{name:"Six objects",points:"8 points each",done:ro.every(U=>F.done[U]),html:ro.map(U=>{let Se=F.done[U],Ge=xl(F.set,+U,F.round[U]||0);return`<h3>${U}. ${O(Ge.title)}</h3><pre class="code">${Ds(Ge.code)}</pre>${Se?`<div class="labs"><div class="lab done"><b>${st(Se.steps)}</b><span>${O(Se.was)}.</span></div></div>`:`<p>${wo(Ge.ask)}</p><div class="labs"><form class="lab" data-m="${U}">${De(U,"bytes",`Bytes for ${Ge.title}`)}${ze}</form></div>`}`}).join("")},{name:"A smaller class",points:"52 points"+$e(F.part,52,""),done:F.part===52}]}[a.task](),Fe=dt.findIndex(U=>!U.done);k.innerHTML=`<p class="small"><a href="#projects">All projects</a></p><h1>Lab ${a.n} \xB7 ${O(a.title)}</h1>
      <ol class="wk-stages">${dt.map((U,Se)=>`<li class="${U.done?"done":Se===Fe?"now":""}">${U.name}</li>`).join("")}</ol>${so(ye(a.read))}
      ${dt.map((U,Se)=>`${U.before||""}<h2>Part ${Se+1}. ${U.name}</h2><p class="small muted">${U.points}</p>${ye(Se?a.part2:a.part1)}${U.html||""}`).join("")}
      <p><b>Score: ${a.score(F)} of 100.</b></p>`,ao(k),ht("details",k).forEach((U,Se)=>{U.open=!!H[Se]}),ht("[data-lab]",k).forEach(U=>U.oninput=()=>{(u.answers||(u.answers={}))[U.dataset.lab]=U.value,We=!0,en()}),ht("form.lab",k).forEach(U=>U.onsubmit=Se=>{Se.preventDefault(),Es(U.dataset.m)});let et=ae("#growths",k);et&&(et.onsubmit=U=>{if(U.preventDefault(),lt||ne)return;let Se=[1,2,3,4,5,6,7,8].map(sa=>u.answers?.[sa+"g"]||""),Ge=Se.indexOf("");if(Ge>=0)return n.toast(`Pick a growth for loop ${Ge+1} first.`);W("growth","Checking the growths",{growths:Se})}),Y&&ae(`[data-lab="${Y}"]`,k)?.focus(),k.scrollTop=M}let Wn=k=>{let M=String(k||"").replace(/[,\s_]/g,"").match(/^(\d+\.?\d*|\.\d+)(?:e\+?(\d+)|[x*×]10\^?(\d+))?$/i);return M?+M[1]*10**+(M[2]||M[3]||0):NaN};function Es(k){if(lt||ne)return;let M=u.answers||{},H=Wn(M[k+"p"]);if(a===Ga)return H>0?W("lock",`Checking your answer for number ${k}`,{machine:k,guess:H}):n.toast("Write a number of bytes first.");if(!M[k+"g"])return n.toast(a===An?`Pick which sort ${k} is first.`:`Pick how machine ${k} grows first.`);if((k!=="E"||a===An)&&!(H>0))return n.toast("Write your prediction as a number, such as 12,345,678 or 1.2e7.");W("lock",`Checking your answer for ${a===An?"sort":"machine"} ${k}`,{machine:k,growth:M[k+"g"],...k==="E"&&a!==An?{}:{guess:H}})}function Yn(k){let M=T();if(k.program&&(M.got=Math.max(M.got||0,k.got)),k.part!==void 0&&(M.part=Math.max(M.part||0,k.part)),k.locked){let H=k.locked,Y={t:Date.now(),m:H,said:k.said,was:k.was,ok:k.ok,...k.steps?{guess:k.guess,steps:k.steps}:{}};M.log=[...M.log||[],Y].slice(-60),k.ok?M.done[H]=Y:M.round[H]=(M.round[H]||0)+1;for(let F of["g","p"])delete u.answers?.[H+F]}k.growth&&(M.right=Math.max(M.right||0,k.right)),(k.program||k.locked||k.growth)&&(u.best=Math.max(u.best||0,a.score(M)))}function os(k){let M=k.scrollTop,H=document.activeElement?.dataset?.ans,Y=document.activeElement?.selectionStart,F=ht("details",k).map(re=>re.open);k.innerHTML=r.isTest?Ll(r,u):Ol(r,u,{watching:ne}),ht("details",k).forEach((re,pe)=>{re.open=!!F[pe]}),ht("[data-ans]",k).forEach(re=>{let pe=()=>{re.style.height="auto",re.style.height=re.scrollHeight+2+"px"};re.value&&pe(),re.oninput=()=>{(u.answers||(u.answers={}))[re.dataset.ans]=re.value,We=!0,pe();let $e=Date.now();$e-nt<6e4&&(u.ms+=$e-nt),nt=$e;let Be=ae("#wksaved");Be&&(Be.textContent="Saving..."),Gn()};for(let $e of["paste","drop"])re.addEventListener($e,Be=>{Be.preventDefault(),Be.stopPropagation(),cs($e,(Be.clipboardData?.getData("text/plain")||"").length)});if(re.dataset.ans===H){re.focus();try{re.setSelectionRange(Y,Y)}catch{}}}),ht("[data-open]",k).forEach(re=>re.onclick=()=>{is(re.dataset.open)}),ht("[data-rec]",k).forEach(re=>re.onclick=()=>Nr(re.dataset.rec)),ht("[data-back]",k).forEach(re=>re.onclick=()=>na(r.exercises.find(pe=>pe.n===+re.dataset.back))),k.scrollTop=M}let Gn=()=>{let k=Cn(u,r),M=ae("#stepcount");M&&(M.textContent=`${k.got} of ${k.of} steps done`)},Xt=k=>r.isTest?"uv run pytest test_python_test.py":r.exercises.flatMap(M=>M.programs).find(M=>M.file===k)?.cmd.replace(/^(uv run \w+\.py) .*$/,"$1")||`uv run ${k}`,vt="";function is(k){k!==Ae&&(Ae=k,vt=Xt(k),Ht(),kt(),Ve(),en()),Ee.textarea.focus()}let Ft=k=>k.programs.flatMap(M=>[...M.uses||[],M.file]),Zt=k=>k.runs.every((M,H)=>u.did?.[`${k.n}-r${H+1}`]);function Nr(k){let M=Ls(r).find(F=>F.key===k),H=M.x,Y=Ft(H);if(!Zt(H))return n.toast(`First run Ex ${H.n} and match the output.`);if(M.kind==="drill"&&!(u.answers?.[k]||"").trim()){n.toast("Write your prediction first."),ae(`[data-ans="${k}"]`).focus();return}if(M.d.edit&&Y.every(F=>u.good?.[F]===void 0||y(F).trimEnd()===u.good[F].trimEnd()))return n.toast("Make the change in the editor first.");Y.includes(Ae)||(Ae=H.programs[H.programs.length-1].file,vt=Xt(Ae),Ht(),kt(),Ve()),Ms(k)}function na(k){let M=0;for(let H of Ft(k)){let Y=u.good?.[H];Y!==void 0&&Y!==y(H)&&(xn(H,Y),M++)}M&&kt(),n.toast(M?"Your program is back the way it was.":Zt(k)?"Nothing has changed.":"The output has not matched yet, so there is nothing to put back.")}async function Ms(k,M=[]){if(lt||ne)return;let H=vt.trim()||Xt(Ae),Y=r.exercises.find(De=>De.predict&&De.runs[0].cmd===H);if(Y&&!ca(u,Ls(r).find(De=>De.key===Y.n+"-p"))){n.toast(`Fill in all ${Y.predict} predictions first.`),ht(`[data-ans^="${Y.n}-p"]`).find(De=>!De.value.trim())?.focus();return}if(r.isTest&&!n.isTeacher()&&!(await n.getTest().catch(()=>null))?.open){n.toast("The test is closed."),await mt(),location.hash="lesson-17";return}lt=!0,Ve();let F=ae("#wkout");M.length||(F.innerHTML='<p class="muted">Running...</p>',mt());let re=r.isTest?{"python_test.py":y("python_test.py")}:Object.fromEntries([...new Set([...Object.keys(u.files).filter(De=>De!=="python_test.py"),..._()])].map(De=>[De,y(De)])),pe=Date.now(),Be=await Yl({command:H,files:re,typed:M},{see:De=>{Date.now()-pe<250||(pe=Date.now(),F.innerHTML=`<pre>${O(De.slice(-2e4))}</pre>`,F.scrollTop=F.scrollHeight)},note:De=>{F.innerHTML=De===null?'<p class="muted">Running...</p>':`<p class="muted">Loading ${O({numpy:"NumPy",matplotlib:"Matplotlib",pytest:"pytest"}[De]||De)}. The first time can take half a minute...</p>`}});if(lt=!1,ut===ct){if(Ve(),Be.status==="input"){F.innerHTML=`<pre>${O(Be.text)}<input class="stdin" aria-label="Type what the program asked for, then press Enter" autocomplete="off" spellcheck="false"></pre><p class="small muted">The program is waiting. Type, then press Enter.</p>`,F.classList.remove("bad");let De=ae(".stdin",F);De.focus(),De.onkeydown=ze=>{ze.key==="Enter"&&(ze.preventDefault(),Ms(k,[...M,De.value]))};return}if(Be.status==="broken"){F.innerHTML="<p><b>Python did not load.</b> Check the connection, then press Run again. Your work is saved.</p>";return}zr(Be,H,k)}}function zr(k,M,H){let Y=u.did||(u.did={}),F=Date.now(),re=(Fe,et)=>{u.runs.push({t:F,a:M,ok:et}),u.runs.length>400&&u.runs.shift()},pe="",$e=k.status==="ok";if(r.isTest){let Fe=k.text.trimEnd().split(`
`).pop(),et=sa=>+(Fe.match(new RegExp(`(\\d+) ${sa}`))?.[1]||0),U=et("passed"),Se=Math.max(U+et("failed"),6);u.test={got:U,of:Se,t:F},$e=U===Se,re(M,$e);let Ge=ae("#tscore");Ge&&(Ge.hidden=!1,Ge.innerHTML=`<b>${U} of ${Se} tests pass.</b>`)}else if(H){let Fe=Ls(r).find(Ge=>Ge.key===H),et=Fe.x.runs.findIndex(Ge=>Ge.cmd===M),U=et<0?Fe.x.runs.length-1:et,Se=Fe.x.runs[U].expect??Y[`${Fe.x.n}-r${U+1}`]?.full;Y[H]={t:F,out:ql(Se,k.text,k.status)},re(M,$e),$e=!0,pe=`<p class="big-ok">Kept as <b>${H.includes("-d")?"Study Drill":"Break It"} ${H.match(/\d+$/)[0]}</b>. Undo the change before the next one, unless the assignment says to leave it.</p>`,Fe.kind==="drill"&&!ca(u,Fe)&&(pe+="<p>Now write what you saw.</p>")}else{let Fe=r.exercises.flatMap(U=>U.runs.map((Se,Ge)=>({x:U,k:Se,id:`${U.n}-r${Ge+1}`}))).filter(({k:U})=>U.cmd===M.replace(/\s+/g," ")).map(U=>({...U,off:_l(U.k,k.text,k.status)})),et=Fe.find(U=>!U.off);if(re(M,et?!0:$e),et){let U=!Y[et.id];if(U||et.k.last){u.good||(u.good={});for(let Se of Ft(et.x))u.good[Se]=y(Se)}U&&(Y[et.id]={t:F,...et.k.lines?{full:k.text.slice(0,4e3)}:{}}),$e=!0,pe=`<p class="big-ok"><b>${et.k.lines?`${et.k.lines} lines. Compare them with your predictions.`:et.k.last?`The last line says ${O(et.k.last)}.`:"The output matches."}</b></p>`}else if(Fe.length&&!Y[Fe[Fe.length-1].id]){let U=Fe.find(Se=>!Y[Se.id])?.off;U&&(pe=U.line?`<p><b>Not the same yet.</b> Look at line ${U.line} of the output.</p><table class="two"><tr><th>Yours</th><td><code>${U.got===void 0?"nothing":O(U.got)||"a blank line"}</code></td></tr><tr><th>Expected</th><td><code>${U.want===void 0?"nothing":O(U.want)||"a blank line"}</code></td></tr></table>`:U.say?`<p>${wo(U.say)}</p>`:"")}}We=!0;let Be=(k.wrote||[]).filter(Fe=>Fe.png).map(Fe=>({name:Fe.name,url:Fe.url||Ba(Fe.png)})),De=(k.wrote||[]).filter(Fe=>!Fe.png),ze={py:1,ok:$e,say:pe,text:k.text.slice(0,6e4),pics:Be,docs:De};if(c){Object.assign(c,{answers:{...c.answers,...u.answers},did:{...c.did,...Y},good:u.good,runs:[...c.runs||[],{t:F,a:M,ok:$e,pair:1}].slice(-400)});let Fe=JSON.stringify(ze).length<7e5?ze:{...ze,pics:[]};n.backend.saveLive(p.id,"result",{r:JSON.stringify(Fe),label:"Running",at:F}).catch(()=>{}),n.backend.saveLive(p.id,"code",{files:JSON.stringify(u.files),answers:JSON.stringify(u.answers||{}),did:JSON.stringify(Y),file:Ae,sel:[0,0],seq:++ee}).catch(()=>{})}mt(),os(ae("#wkread"));let dt=ae("#wkout");dt.innerHTML=ue(ze),dt.scrollTop=0,dt.classList.toggle("bad",!$e),R(dt)}let Ba=k=>{let M="";for(let H=0;H<k.length;H+=8192)M+=String.fromCharCode(...k.subarray(H,H+8192));return"data:image/png;base64,"+btoa(M)},Fr=k=>`${k.say}<pre>${O(k.text||"It printed nothing.").replace(/File &quot;\/python-for-ai\/(\w+\.py)&quot;, line (\d+)/g,(M,H,Y)=>_().includes(H)?`<button class="linkish" data-file="${H}" data-line="${Y}">${M}</button>`:M)}</pre>
    ${k.pics.map(M=>`<figure class="pic"><img src="${M.url}" alt="${O(M.name)}"><figcaption class="small">${O(M.name)}</figcaption></figure>`).join("")}
    ${k.docs.length?`<h3>Files it wrote</h3>${k.docs.map(M=>`<details><summary>${O(M.name)} <span class="small muted">${M.size.toLocaleString("en-US")} bytes</span></summary><pre>${O(M.text)}${M.size>4e3?`
...`:""}</pre></details>`).join("")}`:""}`;function Ht(){ae("#wktabs").innerHTML=_().map(H=>`<button role="tab" aria-selected="${H===Ae}" class="${H===Ae?"on":""}" data-f="${O(H)}" ${N(H)?"disabled":""} title="${N(H)?"Opens when your tests are accepted":O(H)}">${N(H)?"\u{1F512} ":""}${O(fs(H))}</button>`).join("")+(s?.n===26&&!ne?'<button id="wknew">+ your class</button>':"")+'<span class="wk-saved small" id="wksaved"></span>',ht("[data-f]",ae("#wktabs")).forEach(H=>H.onclick=()=>{Ae=H.dataset.f,r&&(vt=Xt(Ae)),L=!1,Ht(),kt(),Ve(),Ee.textarea.focus(),en(),ne&&ge()});let k=ae("#wktabs .on");k&&(ae("#wktabs").scrollLeft=Math.max(0,k.offsetLeft-ae("#wktabs").offsetLeft-40));let M=ae("#wknew");M&&(M.onclick=()=>{let H=prompt("Name your class, with a capital letter first:");if(H===null)return;let Y=H.trim().replace(/\.java$/,"");if(!/^[A-Z][A-Za-z0-9]{0,30}$/.test(Y))return n.toast("Use letters and numbers, starting with a capital letter.");let F=`src/mine/${Y}.java`;if(_().includes(F))return n.toast("You already have that file.");xn(F,`package mine;

public class ${Y} {

}
`),Ae=F,Ht(),kt()})}let ls={clip:"",blocked:(k,M)=>cs(k,M)};function kt(){let k=ae("#wked");if(k.innerHTML="",k.className="",Ee=Gi(k,{code:y(Ae),label:fs(Ae),minLines:18,guard:ls,watch:ne,lang:Na(Ae),onChange:M=>xn(Ae,M)}),f==="driver")for(let M of["keyup","click"])Ee.textarea.addEventListener(M,()=>en())}function xn(k,M){if(ne)return;let H=y(k);if(H===M)return;let Y=Date.now();wt.push([Y,k,...bo(H,M)]),u.files[k]=M,We=!0,Y-nt<6e4&&(u.ms+=Y-nt),nt=Y,en();let F=ae("#wksaved");F&&(F.textContent="Saving...")}function cs(k,M){if(k==="copy")return;let H=Date.now();wt.push([H,"",k,M,""]),u.blocked={n:(u.blocked.n||0)+1,last:H},We=!0,n.toast(k==="paste"||k==="drop"?"Pasting from outside is turned off. Type your code. You can still move code around inside the editor.":"That text did not come from the keyboard, so it was not added.")}let Un=null;function en(k){if(f!=="driver"||ie&&!k)return;clearTimeout(ie);let M=async()=>{ie=null;try{await n.backend.saveLive(p.id,"code",{files:JSON.stringify(u.files),...r||x?{answers:JSON.stringify(u.answers||{}),did:JSON.stringify((x?u.lab:u.did)||{})}:{},file:Ae,sel:[Ee?.textarea.selectionStart||0,Ee?.textarea.selectionEnd||0],seq:++ee})}catch(H){console.error(H)}};if(k)return M();ie=setTimeout(M,450)}async function Hr(k){c&&(k.some(M=>M[1])&&(await n.backend.addLog(g,{at:Date.now(),ev:JSON.stringify(k.filter(M=>M[1]||M[2]==="driver")),...c.n?{}:{start:JSON.stringify(l)}}),c.n=(c.n||0)+1),Object.assign(c,{files:u.files,updated:u.updated,...r?{answers:{...c.answers,...u.answers}}:{},...x?{lab:u.lab,answers:u.answers||{},best:Math.max(c.best||0,u.best||0)}:{}}),await n.backend.saveWork(g,c))}async function mt(){ne||(Un&&await Un,ie&&await en(!0),!(!We&&!wt.length)&&(Un=(async()=>{let k=wt;wt=[],We=!1,u.updated=Date.now();try{k.length&&(await n.backend.addLog(h,{at:Date.now(),ev:JSON.stringify(k),...u.n===0?{start:JSON.stringify(l)}:{}}),u.n++),await n.backend.saveWork(h,u),await Hr(k);let M=ae("#wksaved");M&&ut===ct&&(M.textContent=c?"Saved for both of you":"Saved")}catch(M){console.error(M),wt=k.concat(wt),We=!0;let H=ae("#wksaved");H&&ut===ct&&(H.textContent="Not saved. Check the connection.")}})(),await Un,Un=null))}let Wr=()=>{!ot&&!document.hasFocus()&&(ot=Date.now())},$n=()=>setTimeout(()=>{ut===ct&&Wr()},250),La=()=>{document.visibilityState==="hidden"&&(ot||(ot=Date.now()),mt())},ds=()=>{if(!ot||ut!==ct)return;let k=Date.now()-ot;if(k<3e3){ot=0;return}ae("#wkawaytext").textContent=`You were away for ${Os(k)}. That is kept with your work. The assignment and the results stay on this page, so you can finish without leaving it.`,ae("#wkaway").hidden=!1,ae("#wkback").focus()},Oa=()=>{let k=Date.now()-ot;u.away.push({at:ot,s:Math.round(k/1e3)}),u.away.length>300&&u.away.shift(),wt.push([ot,"","away",Math.round(k/1e3),""]),ot=0,We=!0,C(),ae("#wkaway").hidden=!0,Ee.textarea.focus()};n.isTeacher()||(addEventListener("blur",$n),addEventListener("focus",ds),document.addEventListener("visibilitychange",La),document.addEventListener("visibilitychange",ds)),ae("#wkback").onclick=Oa;let Yr=setInterval(()=>{Ee?.checkOutside(),We&&Date.now()-Pt>15e3&&(Pt=Date.now(),mt())},2e3),Ra=()=>{mt()};addEventListener("pagehide",Ra);let C=()=>{(f==="driver"||f==="navigator")&&n.backend.saveLive(p.id,i,{seen:Date.now(),away:u.away.slice(-100)}).catch(()=>{})};async function I(k,M={}){let H=n.runner();if(!H)return{error:"Running code is not turned on yet. Your work is saved."};let Y=Object.fromEntries(s?Object.entries(u.files).filter(([pe,$e])=>$e!==l[pe]):_().filter(pe=>!N(pe)).map(pe=>[pe,y(pe)])),F=await n.backend.token();return(await fetch(H,{method:"POST",headers:{"Content-Type":"application/json",...F?{Authorization:"Bearer "+F}:{}},body:JSON.stringify({task:o,action:k,sid:i,...a?{passes:u.passes}:{},...x?{set:T().set,rounds:T().round}:{},files:Y,...c?{partner:dn(p,i)}:{},...M})})).json()}async function W(k,M,H){var $e,Be;if(lt||ne)return;lt=!0,Ve(),mt(),f==="driver"&&n.backend.saveLive(p.id,"result",{r:"",label:M,at:Date.now()}).catch(()=>{});let Y=ae("#wkout");Y.innerHTML=`<p class="muted">${O(M)}...</p>`;let F;try{F=await I(k,H)}catch{F={error:"The server did not answer. Check the connection and try again. The first run of the day can take a few seconds longer."}}if(lt=!1,ut!==ct)return;let re={t:Date.now(),a:s?"q"+k:k,ok:!!F.ok};if(F.compile&&(re.compile=1),F.score!==void 0&&(re.score=F.score,u.best=Math.max(u.best||0,F.score),u.report=F.text),F.caught!==void 0&&(re.caught=F.caught),F.program&&(re.got=F.got),F.growth&&(re.got=F.right,re.of=8),F.locked&&(re.a=({bytes:"number ",sorts:"sort "}[a.task]||"machine ")+F.locked,re.said=F.said?`${F.said}. It was ${F.was}`:`${F.guess}. It was ${F.steps}`),x&&(Yn(F),en()),s&&F.text){let De=F.text.match(/points: (\d+) of (\d+)/);De&&+k&&((u.quests||(u.quests={}))[k]={got:+De[1],of:+De[2],t:Date.now()})}F.error||(u.runs.push(re),u.runs.length>400&&u.runs.shift());let pe=!!F.pass&&!u.passes[F.test];if(F.pass&&(u.passes[F.test]=F.pass),We=!0,c){F.error||(c.runs=[...c.runs||[],{...re,pair:1}].slice(-400)),F.score!==void 0&&(c.best=Math.max(c.best||0,F.score),c.report=F.text),s&&u.quests?.[k]&&((c.quests||(c.quests={}))[k]=u.quests[k]),F.partnerPass&&(($e=c.passes||(c.passes={}))[Be=F.test]||($e[Be]=F.partnerPass));let{pass:De,partnerPass:ze,...dt}=F;n.backend.saveLive(p.id,"result",{r:JSON.stringify({...dt,opened:pe}),label:M,at:Date.now()}).catch(()=>{})}mt(),pe&&(u.opened=Date.now(),mt(),cn(),Ht()),(a&&F.score>=100||F.program||F.locked||F.growth)&&cn(),Ve(),Y.innerHTML=ue(F,pe),Y.scrollTop=0,Y.classList.toggle("bad",!F.ok),R(Y),ae("#wkopen",Y)?.addEventListener("click",()=>{Ae=z(F.test+".java").opens[0],Ht(),kt(),Ve(),Ee.textarea.focus()}),pe&&(ae("#wkread").scrollTop=0)}function R(k){ht("[data-line]",k).forEach(M=>M.onclick=()=>{let H=_().find(Y=>fs(Y)===M.dataset.file&&!N(Y));H&&(H!==Ae&&(Ae=H,Ht(),kt(),Ve()),Ee.mark(+M.dataset.line,"err"),Ee.focusLine(+M.dataset.line))})}let Z=k=>O(k).replace(/([A-Z]\w*\.java)(:|, line | line )(\d+)/g,'<button class="linkish" data-file="$1" data-line="$3">$1$2$3</button>'),me=(k,M)=>{let H=Math.round(Math.abs(k/M-1)*100);return H<1?"less than 1% off":k>5*M?"far too high":k*5<M?"far too low":`${H}% too ${k>M?"high":"low"}`};function ue(k,M){if(k.py)return Fr(k);if(k.error)return`<p><b>${O(k.error)}</b></p>`;if(k.locked&&!k.said)return`<p class="${k.ok?"big-ok":""}"><b>${k.ok?`Number ${k.locked} is right: ${st(k.steps)} bytes.`:`Not this time. It takes ${st(k.steps)} bytes, and you said ${st(k.guess)}.`}</b></p><p>${O(k.was[0].toUpperCase()+k.was.slice(1))}.</p>${k.ok?"":`<p>Number ${O(k.locked)} is a different one now. Try it.</p>`}`;if(k.locked&&a===An)return`<p class="${k.ok?"big-ok":""}"><b>${k.ok?`Sort ${k.locked} is done.`:k.growthOk?"That is the right sort. The prediction is not close enough.":k.guessOk?"The prediction is close enough. It is another sort.":"Not this time."}</b></p>
      <table class="two"><tr><th>It is</th><td>${O(It(k.was))}</td></tr><tr><th>You said</th><td>${O(It(k.said))}</td></tr><tr><th>Compares for 1,000,000 in order</th><td>${st(k.steps)}</td></tr><tr><th>You said</th><td>${st(k.guess)}, ${me(k.guess,k.steps)}</td></tr></table>
      ${k.ok?"":`<p>Sort ${O(k.locked)} is a different one now. Press <b>Run main</b> to see it.</p>`}`;if(k.locked)return`<p class="${k.ok?"big-ok":""}"><b>${k.ok?`Machine ${k.locked} is done.`:k.growthOk?"The growth is right. The prediction is not.":k.guessOk?"The prediction is close enough. The growth is not right.":"Not this time."}</b></p>
      <table class="two"><tr><th>It grows like</th><td>${O(k.was)}</td></tr><tr><th>You said</th><td>${O(k.said)}</td></tr>${k.steps?`<tr><th>Steps at 1,048,576</th><td>${st(k.steps)}</td></tr><tr><th>You said</th><td>${st(k.guess)}, ${me(k.guess,k.steps)}</td></tr>`:""}</table>
      ${k.ok?"":`<p>You have a new machine ${O(k.locked)}. Press <b>Run main</b> to see it.</p>`}`;if(k.growth)return`<p class="${k.ok?"big-ok":""}"><b>${k.right} of 8 growths are right.</b></p>`;if(k.program)return`<p class="${k.ok?"big-ok":""}"><b>${k.got} of ${k.of} tests pass.</b>${k.ok&&{mystery:" Now use it on your own machines.",sorts:" Now name your own sorts.",counts:" Now do the growths."}[a.task]||""}${k.part!==void 0?` That is ${k.part} of 52 points.`:""}</p>${k.note?`<p>${O(k.note)}</p>`:""}<ul class="wk-list">${k.tests.map(Y=>`<li class="${Y.ok?"ok":"no"}"><b>${Y.ok?"PASS":"FAIL"}</b> ${O(Y.name)}${Y.why?`<br><span class="small">${Z(Y.why)}</span>`:""}</li>`).join("")}</ul>`;if(k.compile)return`<p><b>It does not compile, so nothing ran.</b> Fix the first error first.</p><pre>${Z(k.compile)}</pre>`;let H=(k.tests||[]).map(Y=>`<li class="${Y.ok?"ok":"no"}"><b>${Y.ok?"PASS":"FAIL"}</b> ${O(Y.name)}${Y.why?`<br><span class="small">${Z(Y.why)}</span>`:""}</li>`).join("");return k.bugs?`${M||k.ok?`<p class="big-ok"><b>Your tests are accepted.</b> They catch ${k.caught} of ${k.bugs.length} broken versions.</p>${M?`<button class="btn primary" id="wkopen">Open ${O(z(k.test+".java").opens[0])}</button>`:""}`:k.fair?`<p><b>Not yet.</b> Your tests catch ${k.caught} of ${k.bugs.length} broken versions. You need ${k.need}${k.tests.length<k.needTests?`, and at least ${k.needTests} tests. You have ${k.tests.length}`:""}.</p>`:`<p><b>A test fails on a correct ${O(k.test.replace(/Test$/,""))}, so the test is wrong.</b> Draw it and work out the answer again. No broken versions count until every test passes here.</p>`}
      <h3>Your tests on a correct ${O(k.test.replace(/Test$/,""))}</h3><ul class="wk-list">${H||"<li>There are no tests yet.</li>"}</ul>
      ${k.fair?`<h3>Broken versions, by what is broken</h3><ul class="wk-list two">${k.bugs.map(Y=>`<li class="${Y.caught?"ok":"no"}"><b>${Y.caught?"CAUGHT":"MISSED"}</b> ${O(Y.area)}</li>`).join("")}</ul>`:""}`:k.tests?`<p><b>${k.ok?"Every test you wrote passes.":"Some of your tests fail."}</b></p><ul class="wk-list">${H}</ul>${k.text?`<h3>Printed</h3><pre>${O(k.text)}</pre>`:""}`:k.score!==void 0?`<p class="${k.ok?"big-ok":""}"><b>Hidden tests: ${k.score.toFixed(2)} of 100.</b>${u.best>k.score?` Your best is ${u.best.toFixed(2)}.`:""}</p><details class="wk-guide"><summary>How to read this report</summary>${ye(a.guide||_s)}</details><pre>${Z(k.text)}</pre>`:`<pre>${Z(k.text||"It printed nothing.").replace(/^( *)(PASS)/gm,'$1<b class="t-ok">$2</b>').replace(/^( *)(FAIL)/gm,'$1<b class="t-no">$2</b>')}</pre>`}let te=a?.main.args||"",V=a?.main.inputs?.[0]||"";function ge(k){let M=ae("#wkpair");if(!M)return;let Y=(k===void 0?ge.on:ge.on=Date.now()-k<75e3)?"":" They do not have the editor open right now.";M.innerHTML=f==="wait"?"<b>Your teacher is pairing you.</b> Your work is saved. One moment.":f==="driver"?`<b>You are driving.</b> ${O(oe)} is navigating, and sees every key you type. Say what you are about to write.${Y}`:`<b>You are navigating.</b> ${O(oe)} is driving. Read each line, say what comes next, and look out for mistakes.${Y}${L?"":' <button class="btn small" id="wkfollow">Follow the driver</button>'}`;let F=ae("#wkfollow");F&&(F.onclick=()=>{L=!0,K&&fe(K),ge()})}let K=null;function fe(k){if(r&&k.answers){let re=k.answers+k.did;fe.was!==re&&(fe.was=re,u.answers=JSON.parse(k.answers),u.did=JSON.parse(k.did),os(ae("#wkread")))}if(x&&k.answers){let re=k.answers+k.did;fe.lab!==re&&(fe.lab=re,u.answers=JSON.parse(k.answers),u.lab=JSON.parse(k.did),cn())}K=k;let M=JSON.parse(k.files),H=_().join();u.files=M;let Y=L&&k.file&&k.file!==Ae&&_().includes(k.file);Y&&(Ae=k.file),(Y||_().join()!==H)&&(Ht(),Y&&kt());let F=y(Ae);if(Ee.value!==F){let re=ae(".wk-ed"),pe=re.scrollTop;Ee.value=F,re.scrollTop=pe}if(Ae===k.file){let re=F.slice(0,k.sel[0]).split(`
`).length;Ee.mark(re,"mate"),L&&ht(".ed .ln")[re-1]?.scrollIntoView({block:"nearest"})}else Ee.clearMarks()}function Pe(k){if(k.at<=Ie)return;Ie=k.at;let M=ae("#wkout");if(!k.r){M.innerHTML=`<p class="muted">${O(k.label)}...</p>`;return}let H=JSON.parse(k.r);H.opened&&n.backend.loadWork(h).then(Y=>{u.passes={...u.passes,[H.test]:"on",...Y?.passes},cn(),Ht(),Ve()}),H.score!==void 0&&(u.best=Math.max(u.best||0,H.score)),M.innerHTML=ue(H,!1),M.scrollTop=0,M.classList.toggle("bad",!H.ok),R(M)}function Ve(){let k=ae("#wkbar"),M=lt?"disabled":"",H=z(Ae),Y=H&&!q(H)?H:null;if(ne){k.innerHTML=`<span class="small muted">${f==="wait"?"":`${O(oe)} runs the code. Results show below for both of you.`}</span>`;return}if(r){k.innerHTML=`<form class="wk-cmd"><span aria-hidden="true">$</span><input name="cmd" value="${O(vt||(vt=Xt(Ae)))}" aria-label="Command" autocomplete="off" autocapitalize="off" spellcheck="false">${lt?'<button type="button" class="btn" id="wkstop">Stop</button>':'<button class="btn primary">Run</button>'}</form>`;let pe=ae(".wk-cmd",k);pe.cmd.oninput=()=>{vt=pe.cmd.value},pe.onsubmit=Be=>{Be.preventDefault(),vt=pe.cmd.value,Ms(null)};let $e=ae("#wkstop");$e&&($e.onclick=go);return}if(x){let pe=a===Kr||a===An;if(a===Ga){k.innerHTML=`<button class="btn primary" id="b1" ${M}>Check my class</button><button class="btn" id="b2" ${M}>Run main</button>`,ae("#b1").onclick=()=>W("check","Checking that it works, and how big it is"),ae("#b2").onclick=()=>W("main","Running main");return}k.innerHTML=`<form id="wkmain" class="row"><button class="btn primary" ${M}>Run main</button><label class="small">${pe?a.main.label:"n ="} ${pe?`<select name="args">${us.map(Be=>`<option ${Be===te?"selected":""}>${Be}</option>`).join("")}</select>`:`<input name="args" size="7" value="${O(te)}" autocomplete="off">`}</label></form><button class="btn" id="b2" ${M}>${pe?"Check my program":"Check my formulas"}</button>`;let $e=ae("#wkmain");$e.onsubmit=Be=>{Be.preventDefault(),te=$e.args.value,W("main",pe?`Running main on ${a.main.label.toLowerCase()} ${te}`:`Running main with n = ${te}`,{args:te})},$e.args.oninput=()=>{te=$e.args.value},ae("#b2").onclick=()=>W("check",pe?a===An?"Checking your arrays, then eight sorts":"Running your program on seven new machines":"Testing your formulas");return}k.innerHTML=s?`<button class="btn primary" id="b1" ${M}>Check</button><button class="btn" id="b2" ${M}>Check every quest</button>`:Y?`<button class="btn primary" id="b1" ${M}>Check my tests</button>`:`<button class="btn primary" id="b1" ${M}>Run my tests</button>${D()?`<button class="btn" id="b2" ${M}>Submit</button>`:""}${N(a.main.file)||a.main.all&&!D()?"":`<form id="wkmain" class="row"><button class="btn ghost" ${M}>Run main</button>${a.main.choices?`<select name="args" aria-label="${O(a.main.label)}">${a.main.choices.map(pe=>`<option ${pe===te?"selected":""}>${O(pe)}</option>`).join("")}</select>`:`<input name="args" size="${Math.max(4,a.main.args.length+1)}" value="${O(te)}" aria-label="${O(a.main.label)}">`}${a.main.inputs?`<label class="small">reading <select name="input">${a.main.inputs.map(pe=>`<option ${pe===V?"selected":""}>${O(pe)}</option>`).join("")}</select></label>`:""}</form>`}`,ae("#b1").onclick=()=>s?W(String(s.n),"Checking Quest "+s.n):Y?W("tests","Checking your tests",{test:Y.test}):W("run","Running your tests");let F=ae("#b2");F&&(F.onclick=()=>s?W("0","Checking every quest"):W("submit","Running the hidden tests. This can take half a minute"));let re=ae("#wkmain");re&&(re.onsubmit=pe=>{pe.preventDefault();let $e=new FormData(re);te=$e.get("args"),V=$e.get("input")||"",W("main","Running main",{args:te,input:V})})}let ct={flush:mt,blocked:cs,stop(){ct.pair(),r&&go(),ot&&(u.away.push({at:ot,s:Math.round((Date.now()-ot)/1e3)}),We=!0),clearInterval(Yr),removeEventListener("blur",$n),removeEventListener("focus",ds),removeEventListener("pagehide",Ra),document.removeEventListener("visibilitychange",La),document.removeEventListener("visibilitychange",ds)}};if(ct.pair=()=>{clearTimeout(ie),_e.forEach(k=>k())},ut=ct,cn(),Ht(),kt(),Ve(),ge.on=!1,ge(),!n.isTeacher()){let k=Y=>Y?`${Y.id} ${Y.status} ${Y.driver}`:"",M=k(p),H=!1;if(_e.push(Qi(n.backend,i,o,async Y=>{if((!Y||Y.status==="done"?"":k(Y))===M||H||ut!==ct)return;H=!0;let re=f,pe=Ur(Y,i),$e=ae("#wkpair");$e&&re!=="wait"&&($e.innerHTML=pe==="solo"?"<b>The pair is ending.</b> You each have a copy of the code.":"<b>Switching.</b> One moment."),Ee&&(Ee.textarea.readOnly=!0),await mt(),re==="navigator"&&await new Promise(Be=>setTimeout(Be,2500)),!(ut!==ct||location.hash!=="#work-"+t)&&(await ko(e,t,n),n.toast(pe==="driver"?"You are driving now.":pe==="navigator"?"You are navigating now.":pe==="solo"?"The pair has ended. The code is saved in your account.":"Your teacher is pairing you."))})),f==="driver"||f==="navigator"){C();let Y=setInterval(C,3e4);_e.push(()=>clearInterval(Y));let F=0;_e.push(n.backend.watchLive(p.id,dn(p,i),pe=>{F=pe.seen,ge(F),c&&(pe.away||[]).length>(c.away||[]).length&&(c.away=pe.away,We=!0)}));let re=setInterval(()=>ge(F),2e4);_e.push(()=>clearInterval(re))}f==="navigator"&&(_e.push(n.backend.watchLive(p.id,"code",Y=>{ut===ct&&fe(Y)})),_e.push(n.backend.watchLive(p.id,"result",Y=>{ut===ct&&Pe(Y)}))),f==="driver"&&(ee=(await n.backend.loadLive(p.id,"code").catch(()=>null))?.seq||0,en())}if(r&&ae(".wk").classList.add("lesson"),r?.isTest&&!n.isTeacher()){let k=setInterval(async()=>{(await n.getTest().catch(H=>H?.code==="permission-denied"?null:{open:!0}))?.open||ut!==ct||(clearInterval(k),await mt(),ut===ct&&(n.toast("The test is closed. Your work is saved."),location.hash="lesson-17"))},1e4);_e.push(()=>clearInterval(k))}r&&!ne&&Hl(r.data,n.pyodide()).then(()=>{r.given&&Wl(r.given)}).catch(k=>{console.error(k),ut===ct&&n.toast("Python did not load. Check the connection, then reload the page.")}),ae("#wkout").innerHTML=`<p class="muted">${b?"Results show here.":"Your work is where you left it. Results show here."}</p>`,b&&!ne&&(We=!0),(f==="driver"||f==="solo"&&u.pair)&&wt.push([Date.now(),"","driver",i,f==="driver"?p.names[i]:""])}var Ul=(e,t)=>e?t==="python"?Rl(e):t==="crawler"?Object.entries(e.quests||{}).map(([n,s])=>`Q${n} ${s.got}/${s.of}`).join(", "):gs(t).lab?e.lab?`${{mystery:n=>`Program ${n.got||0} of 16. Machines ${Object.keys(n.done).sort().join(", ")||"none"}`,sorts:n=>`Program ${n.got||0} of 16. Sorts ${Object.keys(n.done).sort().join(", ")||"none"}`,counts:n=>`Formulas ${n.got||0} of 16. Growths ${n.right||0} of 8`,bytes:n=>`Objects ${Object.keys(n.done).length} of 6. Class ${n.part||0} of 52`}[t](e.lab)}. Score ${e.best||0}`:"Started":e.best!==void 0?`Submitted: best ${e.best.toFixed(1)}`:(()=>{let n=gs(t),s=yo(n,e),a=n.gates.find(r=>!s.includes(r));return n.gates.length===1?s.length?"Writing the project":"Writing tests":[...a?[`Writing tests for ${a.cls}`]:["Everything is open"],...a&&s.length?[`${s.map(r=>r.cls).join(", ")} open`]:[]].join(". ")})():"";async function ha(e,t){let n=Object.entries(Ns).filter(([,T])=>T.course===t.course().id);if(!n.length){location.hash="teacher";return}let s=Gl(t.course().id),a=Ns[s];e.innerHTML='<p class="muted">Loading the class...</p>';let r=(await t.backend.listStudents(t.course().id)).sort(t.byLastName),[o,i]=await Promise.all([t.backend.loadWorkMany(r.map(T=>t.backend.workId(T.id,s))),t.backend.listPairs(t.course().id).then(T=>T.filter(y=>y.task===s))]),h=T=>T.name||T.login||T.email||T.id,l=T=>i.find(y=>y.sids.includes(T)),u=r.filter(T=>!l(T.id)),p=T=>`<option value="">${T}</option>`+u.map(y=>`<option value="${O(y.id)}">${O(h(y))}</option>`).join(""),c=r.map(T=>({s:T,w:o[t.backend.workId(T.id,s)]}));e.innerHTML=`<section class="hero"><h1>Student work</h1><p class="muted">${O(a.title)}. Open a student to play back how the code was written.</p>${n.length>1?`<label>Project <select id="wktask">${n.map(([T,y])=>`<option value="${T}" ${T===s?"selected":""}>${O(y.title.replace("Project ",""))}</option>`).join("")}</select></label>`:""}</section>
    <section class="panel"><h2>Pairs</h2>
      ${i.length?`<div class="tablewrap"><table class="ctable"><thead><tr><th>Driver, who types</th><th>Navigator, who watches</th><th></th></tr></thead><tbody>${i.map(T=>`<tr><td>${O(T.names[T.driver])}</td><td>${O(T.names[dn(T,T.driver)])}</td><td class="row"><button class="btn small" data-swap="${T.id}" ${T.status==="on"?"":"disabled"}>Swap</button><button class="btn small ghost" data-end="${T.id}">End</button></td></tr>`).join("")}</tbody></table></div>
      <div class="row"><button class="btn" id="swapall">Swap every pair</button><button class="btn ghost" id="endall">End every pair</button></div>`:'<p class="muted">No one is in a pair.</p>'}
      ${u.length>1?`<form class="row" id="pairform"><label>Driver <select name="driver" required>${p("Choose")}</select></label><label>Navigator <select name="navigator" required>${p("Choose")}</select></label><label>Start from <select name="from"><option value="driver">the driver's code</option><option value="navigator">the navigator's code</option></select></label><button class="btn primary">Make the pair</button></form>`:""}
      <p class="small muted" id="pairmsg" role="status">Both see the code as it is typed. Only the driver can type and run it. It saves to both accounts, and so do the results. If the other student had code of their own, a copy is kept on their page here.</p></section>
    <section class="panel"><div class="tablewrap"><table class="ctable"><thead><tr><th>Student</th><th>Where they are</th><th>Time writing</th><th>Times away</th><th>Pastes stopped</th><th>Last change</th></tr></thead><tbody>
    ${c.map(({s:T,w:y})=>`<tr><td><a href="#work-of-${encodeURIComponent(T.id)}">${O(T.name||T.login||T.email)}</a></td><td>${y?O(Ul(y,s))||"Started":'<span class="muted">Not started</span>'}${l(T.id)?`<br><span class="small muted">${l(T.id).driver===T.id?"Driving":"Navigating"} with ${O(l(T.id).names[dn(l(T.id),T.id)])}</span>`:""}</td><td>${y?Os(y.ms||0):""}</td><td>${y?.away?.length?`${y.away.length} (${Os(y.away.reduce((_,B)=>_+B.s,0)*1e3)})`:""}</td><td>${y?.blocked?.n||""}</td><td>${y?da(y.updated):""}</td></tr>`).join("")}
    </tbody></table></div>
    <div class="row"><button class="btn" id="wkzip">Download everyone's code</button></div>
    <p class="small muted">Times away and stopped pastes are reasons to look at the playback, not proof of anything. ${gs(s)&&!gs(s).lab?"The download is ready for <code>grade.sh --all</code>.":""}</p></section>`;let f=()=>{location.hash==="#work-list"&&ha(e,t)},g=T=>{let y=ae("#pairmsg");y&&(y.textContent=T)},b=async(T,y)=>{ht("#pairform button, [data-swap], [data-end], #swapall, #endall").forEach(_=>_.disabled=!0),g(T);try{await y(),f()}catch(_){console.error(_);let B="That did not work: "+(_.message||_);await ha(e,t),g(B)}};ae("#wktask")&&(ae("#wktask").onchange=T=>{Zh(t.course().id,T.target.value),ha(e,t)}),ht("[data-swap]").forEach(T=>T.onclick=()=>b("Swapping...",()=>Vr(t.backend,i.find(y=>y.id===T.dataset.swap)))),ht("[data-end]").forEach(T=>T.onclick=()=>b("Ending the pair...",()=>Fa(t.backend,i.find(y=>y.id===T.dataset.end)))),ae("#swapall")&&(ae("#swapall").onclick=()=>b("Swapping every pair...",async()=>{for(let T of i)T.status==="on"&&await Vr(t.backend,T)}),ae("#endall").onclick=()=>b("Ending every pair...",async()=>{for(let T of i)await Fa(t.backend,T)}));let x=ae("#pairform");x&&(x.onsubmit=T=>{T.preventDefault();let y=new FormData(x),_=y.get("driver"),B=y.get("navigator");if(_===B)return g("Choose two different students.");let z=Object.fromEntries([_,B].map(q=>[q,h(r.find(D=>D.id===q))]));b("Making the pair. This takes a few seconds...",()=>Ui({backend:t.backend,course:t.course().id,task:s,driver:_,navigator:B,from:y.get("from")==="navigator"?B:_,names:z,starts:s==="crawler"?za:s==="python"?{}:gs(s).starters,diff:bo,grant:q=>Vl(t,s,q)}))}),ae("#wkzip").onclick=()=>{let T={};for(let{s:y,w:_}of c)if(_)for(let[B,z]of Object.entries(_.files))T[`${(y.name||y.id).replace(/[^\w.@ -]/g,"").trim().replace(/ /g,"_")}/${B}`]=z;xo(`${s}.zip`,Rs(T))}}async function Vl(e,t,n){let s=await e.backend.token(),a=await(await fetch(e.runner(),{method:"POST",headers:{"Content-Type":"application/json",...s?{Authorization:"Bearer "+s}:{}},body:JSON.stringify({task:t,action:"grant",sid:n})})).json();if(!a.passes)throw new Error(a.error||"The server did not answer.");return a.passes}async function Ja(e,t,n){let s=Gl(n.course().id),a=gs(s);if(!s){location.hash="teacher";return}let r=n.backend.workId(t,s),[o,i,h]=await Promise.all([n.backend.findStudent({email:t}).then(L=>L||(t.startsWith("gh-")?n.backend.findStudent({ghId:t.slice(3)}):null)),n.backend.loadWork(r),n.backend.loadLog(r)]),l=o?.name||o?.login||t;if(!i){e.innerHTML=`<section class="panel"><p class="small"><a href="#work-list">All students</a></p><h1>${O(l)}</h1><p>Nothing has been written yet for ${O(Ns[s].title)}.</p>${a&&!a.lab?'<button class="btn" id="wkgrant">Open all of the project without tests</button>':""}</section>`,oe();return}let u=h.flatMap(L=>{try{return JSON.parse(L.ev)}catch{return[]}}),p=h[0]?.start?JSON.parse(h[0].start):{},c=t,f=[],g=[];for(let L of u)L[2]==="driver"&&!L[1]&&(c=L[3]),L[1]&&(f.push(L),c===t&&!L[5]&&g.push(L));let b=g.reduce((L,ee)=>L+ee[4].length,0),x=g.reduce((L,ee)=>L+ee[3],0);if(e.innerHTML=`<section class="panel"><p class="small"><a href="#work-list">All students</a></p><h1>${O(l)}</h1>
      ${a?`<p class="small muted">${O(Ns[s].title)}</p>`:""}<p>${O(Ul(i,s))||"Started"} \xB7 ${Os(i.ms||0)} writing \xB7 ${b} characters typed, ${x} taken out \xB7 ${i.runs?.length||0} run${i.runs?.length===1?"":"s"} \xB7 away ${i.away?.length||0} time${i.away?.length===1?"":"s"} \xB7 ${i.blocked?.n||0} paste${i.blocked?.n===1?"":"s"} stopped</p>
      ${a&&yo(a,i).length<a.gates.length?'<button class="btn small" id="wkgrant">Open all of the project without tests</button>':""}</section>
    ${i.kept?.length?`<section class="panel"><h2>Before the pair</h2><p>${O(l)} had different code in ${i.kept[i.kept.length-1].files?Object.keys(i.kept[i.kept.length-1].files).map(L=>`<code>${O(fs(L))}</code>`).join(", "):""} before a pair began on ${da(i.kept[i.kept.length-1].at)}. It is kept here.</p><details><summary>Read it</summary>${Object.entries(i.kept[i.kept.length-1].files).map(([L,ee])=>`<h3>${O(fs(L))}</h3><pre class="wk-show">${Ds(ee,Na(L))}</pre>`).join("")}</details><div class="row" style="margin-top:10px"><button class="btn small" id="wkrestore">Put it back</button><span class="small muted" id="wkrestoremsg"></span></div></section>`:""}
    ${s==="python"?`<section class="panel"><h2>Answers</h2><label>Assignment <select id="ansof">${Yt.filter(L=>L.exercises).map(L=>{let ee=Cn(i,L);return`<option value="${L.n}">A${String(L.n).padStart(2,"0")} \xB7 ${ee.got} of ${ee.of}</option>`}).join("")}</select></label>${i.test?`<p>Python Test: <b>${i.test.got} of ${i.test.of}</b> tests pass, last run ${da(i.test.t)}.</p>`:""}<div id="answers"></div></section>`:""}
    <section class="panel"><h2>Playback</h2><div class="row"><button class="btn primary" id="pbplay">Play</button><label class="small">Speed <select id="pbspeed"><option value="20">20 times</option><option value="60" selected>60 times</option><option value="300">300 times</option></select></label><span class="small" id="pbat"></span></div>
      <input type="range" id="pb" min="0" max="${u.length}" value="${u.length}" aria-label="Change number"><p class="small" id="pbnote" role="status"></p><div class="wk-tabs" id="pbtabs"></div><pre class="wk-show" id="pbcode"></pre></section>
    <section class="panel"><h2>Runs</h2><div class="tablewrap"><table class="ctable"><tbody>${(i.runs||[]).slice(-60).reverse().map(L=>`<tr><td>${da(L.t)}</td><td>${O(L.a)}</td><td>${L.compile?"did not compile":L.score!==void 0?L.score+" of 100":L.caught!==void 0?`caught ${L.caught}`:L.said?`${L.ok?"right":"wrong"}: said ${O(L.said)}`:L.got!==void 0?`${L.got} of ${L.of||16}`:L.ok?"passed":"failed"}</td></tr>`).join("")||"<tr><td>None yet</td></tr>"}</tbody></table></div></section>
    ${i.report?`<section class="panel"><h2>Last hidden test report</h2><pre class="wk-show">${O(i.report)}</pre></section>`:""}`,s==="python"){let L=ae("#ansof"),ee=Yt.filter(_e=>_e.exercises&&Cn(i,_e).got),ie=0;try{ie=+sessionStorage.getItem("answers-of")}catch{}L.value=String(ie||ee[ee.length-1]?.n||1);let Ie=()=>{ae("#answers").innerHTML=Nl(i,+L.value)};Ie(),L.onchange=()=>{try{sessionStorage.setItem("answers-of",L.value)}catch{}Ie()}}let T={},y=0,_=null,B=null,z=()=>{T={...p},y=0},q=L=>{for((L<y||!y)&&z();y<L;){let ee=u[y++];ee[1]&&(T[ee[1]]=tu(T[ee[1]]||"",ee.slice(2)))}},D=(L,ee=!0)=>{q(L);let ie=u[L-1];ee&&ie?.[1]&&(_=ie[1]);let Ie=_||Object.keys(i.files)[0]||Object.keys(p)[0];_=Ie;let _e=[...new Set(f.map(Ee=>Ee[1]))];ae("#pbtabs").innerHTML=_e.map(Ee=>`<button class="${Ee===Ie?"on":""}" data-f="${O(Ee)}">${O(fs(Ee))}</button>`).join(""),ht("[data-f]",ae("#pbtabs")).forEach(Ee=>Ee.onclick=()=>{_=Ee.dataset.f,D(y,!1)}),ae("#pbcode").innerHTML=Ds(L===u.length&&i.files[Ie]!==void 0?i.files[Ie]:T[Ie]||"",Na(Ie)),ae("#pbat").textContent=ie?`${da(ie[0])}, change ${L} of ${u.length}`:"The start";let Ae=L>1&&ie?ie[0]-u[L-2][0]:0;ae("#pbnote").textContent=ie?ie[2]==="pair"?ie[4]?`A pair with ${ie[4]} starts here.`:"":ie[2]==="driver"?ie[4]?`${ie[4]} is typing from here.`:`${l} is typing alone from here.`:ie[2]==="away"?`Left the page for ${Os(ie[3]*1e3)}.`:ie[1]?ie[5]?ie[5]===2?"Their own code from before the pair, put back.":"Copied in from the other student's code when the pair began.":Ae>6e4?`After a pause of ${Os(Ae)}.`:ie[4].length>30?`Moved ${ie[4].length} characters from inside the workspace.`:"":`Tried to ${ie[2]==="paste"?"paste":ie[2]==="drop"?"drop in":"add"} ${ie[3]||"some"} characters from outside. It was stopped.`:""};ae("#pb").oninput=L=>{clearTimeout(B),B=null,ae("#pbplay").textContent="Play",D(+L.target.value)},ae("#pbplay").onclick=()=>{if(B){clearTimeout(B),B=null,ae("#pbplay").textContent="Play";return}ae("#pbplay").textContent="Pause";let L=+ae("#pb").value;L>=u.length&&(L=0);let ee=()=>{if(L>=u.length||!ae("#pb")){B=null,ae("#pbplay")&&(ae("#pbplay").textContent="Play");return}L++,ae("#pb").value=L,D(L);let ie=L<u.length?Math.min(u[L][0]-u[L-1][0],6e4):0;B=setTimeout(ee,Math.max(8,ie/+ae("#pbspeed").value))};ee()},D(u.length),oe();let N=ae("#wkrestore");N&&(N.onclick=async()=>{let L=ae("#wkrestoremsg");if((await n.backend.listPairs(n.course().id)).some(ee=>ee.sids.includes(t)&&ee.task===s)){L.textContent="End the pair first.";return}if(N.dataset.armed!=="1"){N.dataset.armed="1",N.textContent="Replace the pair's code with it?";return}try{let{id:ee,...ie}=await n.backend.loadWork(r),Ie=ie.kept[ie.kept.length-1],_e=Date.now(),Ae=Object.entries(Ie.files).map(([Ee,wt])=>[_e,Ee,...bo(ie.files[Ee]??p[Ee]??"",wt),2]);await n.backend.addLog(r,{at:_e,ev:JSON.stringify(Ae)}),await n.backend.saveWork(r,{...ie,files:{...ie.files,...Ie.files},kept:ie.kept.slice(0,-1),updated:_e}),Ja(e,t,n)}catch(ee){L.textContent="That did not work: "+(ee.message||ee)}});let ne=Object.entries(i.files).filter(([L,ee])=>(q(u.length),T[L]!==ee)).map(([L])=>fs(L));ne.length&&(ae("#pbnote").textContent=`The playback does not end at the saved code in ${ne.join(", ")}. A piece of the log is missing, or the file was changed some other way.`);function oe(){let L=ae("#wkgrant");L&&(L.onclick=async()=>{try{let ee=await Vl(n,s,t),{id:ie,...Ie}=i||{};await n.backend.saveWork(r,{sid:t,task:s,files:{},runs:[],away:[],blocked:{n:0},ms:0,n:0,started:Date.now(),...Ie,passes:ee,opened:Date.now(),granted:!0}),Ja(e,t,n)}catch(ee){n.toast("That did not work: "+(ee.message||ee))}})}}function Rs(e){let t=new TextEncoder,n=[],s=[],a=0,r=Rs.t||(Rs.t=Array.from({length:256},(u,p)=>{for(let c=0;c<8;c++)p=p&1?3988292384^p>>>1:p>>>1;return p>>>0})),o=u=>{let p=-1;for(let c of u)p=r[(p^c)&255]^p>>>8;return~p>>>0},i=(...u)=>{let p=new Uint8Array(u.reduce((f,[,g])=>f+g,0)),c=0;for(let[f,g]of u)for(let b=0;b<g;b++)p[c++]=f/2**(8*b)&255;return p};for(let[u,p]of Object.entries(e)){let c=t.encode(u),f=t.encode(p),g=o(f),b=[[20,2],[2048,2],[0,2],[0,2],[33,2],[g,4],[f.length,4],[f.length,4],[c.length,2],[0,2]],x=i([67324752,4],...b);n.push(x,c,f),s.push(i([33639248,4],[20,2],...b,[0,2],[0,2],[0,2],[0,4],[a,4]),c),a+=x.length+c.length+f.length}let h=s.reduce((u,p)=>u+p.length,0),l=Object.keys(e).length;return new Blob([...n,...s,i([101010256,4],[0,2],[0,2],[l,2],[l,2],[h,4],[a,4],[0,2])],{type:"application/zip"})}function xo(e,t){let n=document.createElement("a");n.href=URL.createObjectURL(t),n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)}import{firebaseConfig as rh,teacherGithubIds as Ud,firebaseSdk as pp}from"./firebase-config.js";var Ql=()=>String(Date.now()).padStart(15,"0")+"-"+Math.random().toString(36).slice(2,7),Dt=e=>String(e||"").trim().toLowerCase(),Kl=e=>e.email?Dt(e.email):e.ghId?"gh-"+e.ghId:"",$o=e=>e&&typeof e.toMillis=="function"?e.toMillis():e??null,Za=e=>e?{...e,started:$o(e.started),submittedAt:$o(e.submittedAt),saved:$o(e.saved)}:null;async function Jl(e,t,{adminGithubIds:n=[]}={}){let s=await import(t),a=s.initializeApp(e),r=s.getAuth(a),o=s.getFirestore(a),i=null,h=null,l=()=>h||(h=s.getAuth(s.initializeApp(e,"account-maker"))),u=g=>{if(!g)return null;let b=g.providerData.find(T=>T.providerId==="github.com"),x=g.providerData.find(T=>T.providerId==="password");return{uid:g.uid,provider:b?"github":"password",ghId:b?String(b.uid):null,email:x?Dt(g.email):null,login:i,name:g.displayName||b?.displayName||"",photo:g.photoURL||b?.photoURL||""}},p=async g=>{let b=await s.getDocs(g);return b.empty?null:{id:b.docs[0].id,...b.docs[0].data()}},c=async g=>(await s.getDocs(g)).docs.map(b=>({id:b.id,...b.data()})),f=async(g,b)=>{let x=await s.getDoc(s.doc(o,g,b));return x.exists()?{id:x.id,...x.data()}:null};return{mode:"firebase",onAuth(g){s.onAuthStateChanged(r,b=>g(u(b)))},async signInGithub(){let g=await s.signInWithPopup(r,new s.GithubAuthProvider);return i=s.getAdditionalUserInfo(g)?.username||null,u(g.user)},async signInEmail(g,b){return u((await s.signInWithEmailAndPassword(r,Dt(g),b)).user)},async signOut(){await s.signOut(r)},async sendReset(g){await s.sendPasswordResetEmail(r,Dt(g))},async setPassword(g,b){b&&await s.reauthenticateWithCredential(r.currentUser,s.EmailAuthProvider.credential(r.currentUser.email,b)),await s.updatePassword(r.currentUser,g)},async whoIs(g){let x=!!g.ghId&&n.includes(String(g.ghId))?{admin:!0,courses:null}:null;if(!x&&g.email){let y=await f("teachers",g.email).catch(()=>null);y&&(x={...y,admin:!1})}let T=null;try{g.ghId&&(T=await p(s.query(s.collection(o,"students"),s.where("ghId","==",String(g.ghId)),s.limit(1)))),!T&&g.email&&(T=await p(s.query(s.collection(o,"students"),s.where("email","==",g.email),s.limit(1))))}catch{T=null}return{teacher:x,student:T}},async loadProgress(g){let b=await f("progress",g);return b?(delete b.id,b):null},async saveProgress(g,b){await s.setDoc(s.doc(o,"progress",g),b)},async loadOldUser(g){return f("users",g).catch(()=>null)},async requestAccess(g){try{await s.setDoc(s.doc(o,"requests",String(g.ghId)),{login:g.login||"",name:g.name||"",ts:Date.now()})}catch{}},async listStudents(g){return c(s.query(s.collection(o,"students"),s.where("courses","array-contains",g)))},async findStudent({email:g,ghId:b}){if(g){let x=await p(s.query(s.collection(o,"students"),s.where("email","==",Dt(g)),s.limit(1)));if(x)return x}return b?p(s.query(s.collection(o,"students"),s.where("ghId","==",String(b)),s.limit(1))):null},async saveStudent(g,b){await s.setDoc(s.doc(o,"students",g),b)},async deleteStudent(g){await s.deleteDoc(s.doc(o,"students",g))},async loadProgressMany(g){return Object.fromEntries(await Promise.all(g.map(async b=>[b,await f("progress",b).catch(()=>null)])))},async deleteProgress(g){await s.deleteDoc(s.doc(o,"progress",g))},async getCard(g){return f("cards",g).catch(()=>null)},async saveCard(g,b){await s.setDoc(s.doc(o,"cards",g),b)},async createLogin(g,b){let x=l();try{return await s.createUserWithEmailAndPassword(x,Dt(g),b),await s.signOut(x),"created"}catch(T){try{await s.signOut(x)}catch{}if(T?.code==="auth/email-already-in-use")return"exists";throw T}},async listRequests(){return c(s.collection(o,"requests")).then(g=>g.map(b=>({...b,ghId:b.id})))},async removeRequest(g){await s.deleteDoc(s.doc(o,"requests",String(g)))},async listTeachers(){return c(s.collection(o,"teachers"))},async saveTeacher(g,b){await s.setDoc(s.doc(o,"teachers",Dt(g)),b)},async deleteTeacher(g){await s.deleteDoc(s.doc(o,"teachers",Dt(g)))},async listEdits(){return c(s.collection(o,"edits"))},async listAssessments(){return c(s.collection(o,"assessments"))},async listVideos(){return c(s.collection(o,"videos"))},async saveVideo(g,b){await s.setDoc(s.doc(o,"videos",g),b)},async deleteVideo(g){await s.deleteDoc(s.doc(o,"videos",g))},workId:(g,b)=>g+"__"+b,async loadWork(g){return f("work",g)},async saveWork(g,b){await s.setDoc(s.doc(o,"work",g),b)},async addLog(g,b){await s.setDoc(s.doc(o,"work",g,"log",Ql()),b)},async loadLog(g){return(await c(s.collection(o,"work",g,"log"))).sort((b,x)=>b.id.localeCompare(x.id))},async loadWorkMany(g){return Object.fromEntries(await Promise.all(g.map(async b=>[b,await f("work",b).catch(()=>null)])))},async savePair(g,b){await s.setDoc(s.doc(o,"pairs",g),{...b,changedAt:s.serverTimestamp()})},async listPairs(g){return(await c(s.query(s.collection(o,"pairs"),s.where("course","==",g)))).filter(b=>b.status!=="done")},async setPairOf(g,b,x){await s.setDoc(s.doc(o,"pairOf",g),{[b]:x},{merge:!0})},async getPairOf(g,b){let x=await f("pairOf",g).catch(()=>null);return x?.[b]?f("pairs",x[b]).catch(()=>null):null},watchPairOf(g,b){return s.onSnapshot(s.doc(o,"pairOf",g),x=>b(x.exists()?x.data():null),()=>b(null))},watchPairDoc(g,b){return s.onSnapshot(s.doc(o,"pairs",g),x=>{x.exists()&&b({id:x.id,...x.data()})},()=>{})},async saveLive(g,b,x){await s.setDoc(s.doc(o,"pairs",g,"live",b),x)},async loadLive(g,b){let x=await s.getDoc(s.doc(o,"pairs",g,"live",b));return x.exists()?x.data():null},watchLive(g,b,x){return s.onSnapshot(s.doc(o,"pairs",g,"live",b),T=>{T.exists()&&!T.metadata.hasPendingWrites&&x(T.data())},()=>{})},async getTest(g){return f("pytests",g)},async saveTest(g,b){await s.setDoc(s.doc(o,"pytests",g),b)},async token(){return r.currentUser?r.currentUser.getIdToken():""},async saveAssessment(g,b){await s.setDoc(s.doc(o,"assessments",g),b)},async deleteAssessment(g){await s.deleteDoc(s.doc(o,"assessments",g))},async saveEdit(g,b){await s.setDoc(s.doc(o,"edits",g),b)},async deleteEdit(g){await s.deleteDoc(s.doc(o,"edits",g))},async listOldRoster(){return c(s.collection(o,"roster")).catch(()=>[])},async listOldUsers(){return c(s.collection(o,"users")).catch(()=>[])},uid:()=>r.currentUser?.uid||"",async listExams(){return c(s.collection(o,"exams"))},async saveExam(g,b){await s.setDoc(s.doc(o,"exams",g),b)},async updateExam(g,b){await s.updateDoc(s.doc(o,"exams",g),b)},async deleteExam(g){for(let b of["examItems","examKeys","examSecrets"])await s.deleteDoc(s.doc(o,b,g)).catch(()=>{});await s.deleteDoc(s.doc(o,"exams",g))},async saveExamParts(g,{items:b,key:x,secret:T}){await s.setDoc(s.doc(o,"examItems",g),b),await s.setDoc(s.doc(o,"examKeys",g),x),await s.setDoc(s.doc(o,"examSecrets",g),T)},async getExamItems(g){return f("examItems",g)},async getExamKey(g){return f("examKeys",g)},async getExamSecret(g){return f("examSecrets",g).catch(()=>null)},watchExam(g,b){return s.onSnapshot(s.doc(o,"exams",g),x=>b(x.exists()?{id:x.id,...x.data()}:null),()=>{})},attemptId(g){return g+"__"+(r.currentUser?.uid||"")},async startAttempt(g,b){let x=g+"__"+r.currentUser.uid;return await s.setDoc(s.doc(o,"examAttempts",x),{...b,started:s.serverTimestamp()}),Za(await f("examAttempts",x))},async getAttempt(g){return Za(await f("examAttempts",g).catch(()=>null))},async saveAttempt(g,b){let x={...b,saved:s.serverTimestamp()};b.status==="submitted"&&(x.submittedAt=s.serverTimestamp()),await s.updateDoc(s.doc(o,"examAttempts",g),x)},async teacherUpdateAttempt(g,b){await s.updateDoc(s.doc(o,"examAttempts",g),b)},async deleteAttempt(g){await s.deleteDoc(s.doc(o,"examAttempts",g)),await s.deleteDoc(s.doc(o,"examScores",g)).catch(()=>{})},watchAttempt(g,b){return s.onSnapshot(s.doc(o,"examAttempts",g),x=>b(x.exists()?Za({id:x.id,...x.data()}):null),()=>{})},watchAttempts(g,b){return s.onSnapshot(s.query(s.collection(o,"examAttempts"),s.where("exam","==",g)),x=>b(x.docs.map(T=>Za({id:T.id,...T.data()}))),x=>b(null,x))},async listScores(g){return c(s.query(s.collection(o,"examScores"),s.where("exam","==",g)))},async saveScore(g,b){await s.setDoc(s.doc(o,"examScores",g),b)},async getScore(g){return f("examScores",g).catch(()=>null)}}}var To="cs-review-demo-v1";function nu(){try{return JSON.parse(localStorage.getItem(To))||null}catch{return null}}var pa=null;function su(){return pa||(pa=nu()||{session:null,students:{},progress:{},cards:{},teachers:{},requests:{},accounts:{},sent:[],edits:{},assessments:{}}),pa}function tt(){try{localStorage.setItem(To,JSON.stringify(pa))}catch{}}var xe=e=>e==null?e:JSON.parse(JSON.stringify(e)),Xl="cs-review-demo-exams",at=()=>{try{return{exams:{},items:{},keys:{},secrets:{},attempts:{},scores:{},...JSON.parse(localStorage.getItem(Xl)||"{}")}}catch{return{exams:{},items:{},keys:{},secrets:{},attempts:{},scores:{}}}},En=e=>{try{localStorage.setItem(Xl,JSON.stringify(e))}catch{}},Zl="cs-review-demo-work",yt=()=>{try{return{work:{},log:{},pairs:{},pairOf:{},live:{},...JSON.parse(localStorage.getItem(Zl)||"{}")}}catch{return{work:{},log:{},pairs:{},pairOf:{},live:{}}}},zs=e=>{try{localStorage.setItem(Zl,JSON.stringify(e))}catch{}};function ec({adminGithubIds:e,seed:t}){let n={student:{uid:"demo-student",provider:"github",ghId:"1000001",email:null,login:"demo-student",name:"Demo Student",photo:""},teacher:{uid:"demo-teacher",provider:"github",ghId:e[0]||"1",email:null,login:"jd12",name:"J.D. DeVaughn-Brown",photo:""},stranger:{uid:"demo-stranger",provider:"github",ghId:"1000099",email:null,login:"not-on-the-list",name:"Not On The List",photo:""}},s=()=>{},a=su();!a.seeded&&t&&(t(a,n),a.seeded=!0,tt());let r=c=>Object.entries(a.students).map(([f,g])=>({id:f,...g})).find(f=>c.ghId&&f.ghId===String(c.ghId)||c.email&&f.email===c.email)||null,o=c=>({uid:"demo-pw-"+c,provider:"password",ghId:null,email:c,login:"",name:"",photo:""}),i=()=>a.session?.startsWith("pw:")?o(a.session.slice(3)):n[a.session]||null,h=()=>a.session==="teacher",l=()=>Object.assign(new Error("Missing or insufficient permissions."),{code:"permission-denied"}),u=c=>{let f=Date.now();return c.open&&f>=c.opensAt&&f<c.closesAt},p=(c,f)=>{let g=null,b=()=>{let T=c(),y=JSON.stringify(T);y!==g&&(g=y,f(xe(T)))};b();let x=setInterval(b,400);return()=>clearInterval(x)};return{mode:"demo",people:n,onAuth(c){s=c,c(i())},async signInGithub(c="student"){return a.session=c,tt(),s(n[c]),n[c]},async signInEmail(c,f){let g=Dt(c),b=a.accounts[g];if(!b||b.password!==f)throw Object.assign(new Error("wrong"),{code:"auth/invalid-credential"});a.session="pw:"+g,tt();let x=o(g);return s(x),x},async signOut(){a.session=null,tt(),s(null)},async sendReset(c){a.sent.push({email:Dt(c),ts:Date.now()}),tt()},async setPassword(c,f){let g=a.session?.slice(3),b=a.accounts[g];if(f!==void 0&&b.password!==f)throw Object.assign(new Error("wrong"),{code:"auth/invalid-credential"});b.password=c,tt()},async whoIs(c){let f=!!c.ghId&&e.includes(String(c.ghId)),g=!f&&c.email?a.teachers[c.email]:null;return{teacher:f?{admin:!0,courses:null}:g?{...xe(g),admin:!1}:null,student:xe(r(c))}},async loadProgress(c){return xe(a.progress[c])||null},async saveProgress(c,f){a.progress[c]=xe(f),tt()},async loadOldUser(){return null},async requestAccess(c){a.requests[c.ghId]={login:c.login,name:c.name,ts:Date.now()},tt()},async listStudents(c){return Object.entries(a.students).map(([f,g])=>({id:f,...xe(g)})).filter(f=>(f.courses||[]).includes(c))},async findStudent({email:c,ghId:f}){let g=Object.entries(a.students).map(([b,x])=>({id:b,...xe(x)}));return g.find(b=>c&&b.email===Dt(c))||g.find(b=>f&&b.ghId===String(f))||null},async saveStudent(c,f){a.students[c]=xe(f),tt()},async deleteStudent(c){delete a.students[c],tt()},async loadProgressMany(c){return Object.fromEntries(c.map(f=>[f,xe(a.progress[f])||null]))},async deleteProgress(c){delete a.progress[c],tt()},async getCard(c){return xe(a.cards[c])||null},async saveCard(c,f){a.cards[c]=xe(f),tt()},async createLogin(c,f){let g=Dt(c);return a.accounts[g]?"exists":(a.accounts[g]={password:f},tt(),"created")},async listRequests(){return Object.entries(a.requests).map(([c,f])=>({ghId:c,...f}))},async removeRequest(c){delete a.requests[c],tt()},async listTeachers(){return Object.entries(a.teachers).map(([c,f])=>({id:c,...xe(f)}))},async saveTeacher(c,f){a.teachers[Dt(c)]=xe(f),tt()},async deleteTeacher(c){delete a.teachers[Dt(c)],tt()},async listEdits(){return Object.entries(a.edits||{}).map(([c,f])=>({id:c,...xe(f)}))},async listAssessments(){return Object.entries(a.assessments||{}).map(([c,f])=>({id:c,...xe(f)}))},async listVideos(){return Object.entries(a.videos||{}).map(([c,f])=>({id:c,...xe(f)}))},async saveVideo(c,f){if(!h())throw l();(a.videos||(a.videos={}))[c]=xe(f),tt()},async deleteVideo(c){if(!h())throw l();delete(a.videos||{})[c],tt()},workId:(c,f)=>c+"__"+f,async loadWork(c){return xe(yt().work[c])||null},async saveWork(c,f){let g=yt();g.work[c]=xe(f),zs(g)},async addLog(c,f){var b;let g=yt();((b=g.log)[c]||(b[c]={}))[Ql()]=xe(f),zs(g)},async loadLog(c){return Object.entries(yt().log[c]||{}).sort((f,g)=>f[0].localeCompare(g[0])).map(([f,g])=>({id:f,...xe(g)}))},async loadWorkMany(c){let f=yt();return Object.fromEntries(c.map(g=>[g,xe(f.work[g])||null]))},async savePair(c,f){if(!h())throw l();let g=yt();g.pairs[c]={...xe(f),changedAt:Date.now()},zs(g)},async listPairs(c){return Object.entries(yt().pairs).map(([f,g])=>({id:f,...xe(g)})).filter(f=>f.course===c&&f.status!=="done")},async setPairOf(c,f,g){var x;let b=yt();((x=b.pairOf)[c]||(x[c]={}))[f]=g,zs(b)},async getPairOf(c,f){let g=yt(),b=g.pairOf[c]?.[f];return b&&g.pairs[b]?{id:b,...xe(g.pairs[b])}:null},watchPairOf(c,f){return p(()=>yt().pairOf[c]||null,f)},watchPairDoc(c,f){return p(()=>yt().pairs[c]?{id:c,...yt().pairs[c]}:null,g=>g&&f(g))},async saveLive(c,f,g){var y;let b=yt(),x=b.pairs[c],T=r(i()||{})?.id;if((f==="code"||f==="result")&&!h()&&!(x?.status==="on"&&x.driver===T||x?.prev===T&&Date.now()<x.changedAt+2e4))throw l();((y=b.live)[c]||(y[c]={}))[f]=xe(g),zs(b)},async loadLive(c,f){return xe(yt().live[c]?.[f])||null},watchLive(c,f,g){return p(()=>yt().live[c]?.[f]||null,b=>b&&g(b))},async getTest(c){let f=yt().tests?.[c];if(f&&!f.open&&!h())throw l();return xe(f)||null},async saveTest(c,f){if(!h())throw l();let g=yt();(g.tests||(g.tests={}))[c]=xe(f),zs(g)},async token(){return""},async saveAssessment(c,f){(a.assessments||(a.assessments={}))[c]=xe(f),tt()},async deleteAssessment(c){delete(a.assessments||{})[c],tt()},async saveEdit(c,f){(a.edits||(a.edits={}))[c]=xe(f),tt()},async deleteEdit(c){delete(a.edits||{})[c],tt()},async listOldRoster(){return[]},async listOldUsers(){return[]},uid:()=>i()?.uid||"",async listExams(){let c=at();return Object.entries(c.exams).map(([f,g])=>({id:f,...xe(g)}))},async saveExam(c,f){let g=at();g.exams[c]=xe(f),En(g)},async updateExam(c,f){let g=at();g.exams[c]={...g.exams[c],...xe(f)},En(g)},async deleteExam(c){let f=at();for(let g of["exams","items","keys","secrets"])delete f[g][c];En(f)},async saveExamParts(c,{items:f,key:g,secret:b}){let x=at();x.items[c]=xe(f),x.keys[c]=xe(g),x.secrets[c]=xe(b),En(x)},async getExamItems(c){let f=at(),g=f.exams[c],b=f.attempts[c+"__"+i()?.uid];if(!g)return null;if(!h()&&!(b&&(u(g)||g.released)))throw l();return xe(f.items[c])||null},async getExamKey(c){let f=at(),g=f.exams[c];if(!h()&&!(g?.released&&f.attempts[c+"__"+i()?.uid]))throw l();return xe(f.keys[c])||null},async getExamSecret(c){return h()&&xe(at().secrets[c])||null},watchExam(c,f){return p(()=>at().exams[c]?{id:c,...at().exams[c]}:null,f)},attemptId(c){return c+"__"+(i()?.uid||"")},async startAttempt(c,f){let g=at(),b=g.exams[c],x=c+"__"+i().uid,T=a.students[f.sid];if(!b||!u(b)||g.attempts[x]||!T||!(T.courses||[]).some(y=>b.courses.includes(y))||b.needCode&&String(f.code||"")!==String(g.secrets[c]?.code||""))throw l();return g.attempts[x]={...xe(f),started:Date.now()},En(g),{id:x,...xe(g.attempts[x])}},async getAttempt(c){let f=at().attempts[c];return f?{id:c,...xe(f)}:null},async saveAttempt(c,f){let g=at(),b=g.attempts[c],x=b&&g.exams[b.exam],T=Date.now();if(!b||T>b.started+((x.minutes+(b.extra||0))*60+120)*1e3||T>x.closesAt+12e4)throw l();let y=Object.keys(f),_=b.status==="in"&&y.every(z=>["answers","exits","status","lockReason","screens"].includes(z)),B=b.status==="locked"&&y.every(z=>["lockReason","exits"].includes(z));if(!_&&!B)throw l();Object.assign(b,xe(f),{saved:T},f.status==="submitted"?{submittedAt:T}:{}),En(g)},async teacherUpdateAttempt(c,f){let g=at();if(!g.attempts[c])throw l();Object.assign(g.attempts[c],xe(f)),En(g)},async deleteAttempt(c){let f=at();delete f.attempts[c],delete f.scores[c],En(f)},watchAttempt(c,f){return p(()=>at().attempts[c]?{id:c,...at().attempts[c]}:null,f)},watchAttempts(c,f){return p(()=>Object.entries(at().attempts).filter(([,g])=>g.exam===c).map(([g,b])=>({id:g,...b})),f)},async listScores(c){return Object.entries(at().scores).filter(([,f])=>f.exam===c).map(([f,g])=>({id:f,...xe(g)}))},async saveScore(c,f){let g=at();g.scores[c]=xe(f),En(g)},async getScore(c){let f=at(),g=f.scores[c];if(!g)return null;if(!h()&&!f.exams[g.exam]?.released)throw l();return{id:c,...xe(g)}},sentResets:()=>xe(a.sent),reset(){pa=null;try{localStorage.removeItem(To)}catch{}}}}var So=[3e5,864e5,1728e5,3456e5,6912e5,13824e5];function Fs(){return{b:0,due:0,n:0,c:0,last:null,wrong:{},ts:0}}function Mn(e,t,n=Date.now(),s={}){let a={...Fs(),...e,wrong:{...e?.wrong||{}}};return a.n+=1,a.ts=n,t===1?(a.c+=1,a.b=Math.min(5,a.b+1),a.due=n+So[a.b],a.last=1):t===.5?(a.c+=.5,a.due=n+So[Math.max(1,Math.min(a.b,1))],a.last=.5):(a.b=0,a.due=n+So[0],a.last=0),s.choice!==void 0&&t!==1&&(a.wrong[s.choice]=(a.wrong[s.choice]||0)+1),s.wr&&(a.wr=s.wr),s.choice!==void 0&&(a.pick=s.choice),s.typed!==void 0&&(a.typed=String(s.typed).slice(0,500)),a}function au(e){return!e||!e.n?0:Math.min(e.b,3)/3}var ru=e=>{let t=new Date(e);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`},ou=(e,t=Date.now())=>!e.opens||e.opens<=ru(t),nn=(e,t=Date.now())=>e.items.filter(n=>ou(n,t));function Ao(e,t){let n={};for(let s of e.skills){let a=nn(e).filter(o=>o.skill===s.id),r=a.filter(o=>t[o.id]?.n);n[s.id]={value:a.length?a.reduce((o,i)=>o+au(t[i.id]),0)/a.length:0,seen:r.length,total:a.length}}return n}function iu(e,t){var r;let n={};for(let o of e)(n[r=o.skill]||(n[r]=[])).push(o);for(let o in n)n[o].sort(()=>t()-.5);let s=Object.keys(n).sort(()=>t()-.5),a=[];for(;s.some(o=>n[o].length);)for(let o of s)n[o].length&&a.push(n[o].shift());return a}var ma=new Set(["wr","fr","code","essay","frq"]);function Co(e,t,{size:n=10,now:s=Date.now(),rand:a=Math.random,types:r=null,skills:o=null,filter:i=null,longCap:h=2,mix:l=null}={}){let u=nn(e,s).filter(x=>(!r||r.includes(x.type))&&(!o||o.includes(x.skill))&&(!i||i(x))),p=u.filter(x=>t[x.id]?.n&&t[x.id].due<=s).sort((x,T)=>t[x.id].b-t[T.id].b||t[x.id].due-t[T.id].due),c=iu(u.filter(x=>!t[x.id]?.n),a),f=[],g=0;for(let x of[...p,...c]){if(f.length>=n)break;if(ma.has(x.type)){if(g>=h)continue;g++}f.push(x)}if(l&&f.length){let x=Math.min(l.per,f.length),T=[...p,...c].filter(y=>l.filter(y)&&!f.includes(y)&&!ma.has(y.type));for(let y=f.length-1;y>=0&&f.filter(l.filter).length<x&&T.length;y--){let _=f[y];!l.filter(_)&&!ma.has(_.type)&&!t[_.id]?.n&&(f[y]=T.shift())}}let b=!1;if(!f.length){b=!0;let x=u.every(y=>ma.has(y.type)),T=u.filter(y=>x||!ma.has(y.type)).sort((y,_)=>(t[y.id]?.b??0)-(t[_.id]?.b??0)||(t[y.id]?.due??0)-(t[_.id]?.due??0));f.push(...T.slice(0,n))}return{items:f,extra:b,due:p.length,fresh:c.length}}function Eo(e,t,n=Date.now()){let s=0,a=0,r=1/0;for(let o of nn(e,n)){let i=t[o.id];i?.n?i.due<=n?s++:r=Math.min(r,i.due):a++}return{due:s,fresh:a,next:r}}function tc(e,t,n=Math.random,s=null){let a=e.mock,r=e.forms?.find(p=>p.id===s);if(r)return{partA:r.items.filter(p=>p.type==="mcq"),partB:r.items.filter(p=>p.type!=="mcq")};let o=p=>t[p.id]?.ts||0,i=(p,c)=>p.filter(g=>!c.has(g.id)).sort((g,b)=>o(g)-o(b)||n()-.5).slice(0,3).sort(()=>n()-.5)[0],h=new Set,l=[];for(let p of a.partA.slots){let c=i(nn(e).filter(f=>f.type==="mcq"&&p.includes(f.skill)),h);c&&(h.add(c.id),l.push(c))}let u=[];if(a.partB.kind==="wr")for(let p of a.partB.slots){let c=i(nn(e).filter(f=>p.includes(f.skill)),h);c&&(h.add(c.id),u.push(c))}else u=Object.keys(e.sets).map(c=>({id:c,items:e.items.filter(f=>f.type==="fr"&&f.set===c)})).map(c=>({...c,last:Math.max(0,...c.items.map(o))+n()})).sort((c,f)=>c.last-f.last)[0]?.items||[];return{partA:l,partB:u}}function nc(e,t,n=[]){return e.mock.partB.kind==="fr"?t.reduce((s,a,r)=>s+(a||0)*(n[r]?.scale??e.mock.partB.scale),0):t.reduce((s,a)=>s+(a||0),0)}var $t=e=>e.type==="fr"?1:(e.rows||[]).reduce((t,n)=>t+(n.max??(n.levels?n.levels.length-1:1)),0);function Mo(e,t){let n=e.mock.partB.kind;return n==="fr"?t.reduce((s,a)=>s+(a.scale??e.mock.partB.scale),0):n==="rubric"?t.reduce((s,a)=>s+$t(a),0):t.length*e.mock.partB.points}function Io(e){return String(e??"").replace(/\r\n/g,`
`).split(`
`).map(t=>t.replace(/\s+$/,"")).join(`
`).replace(/^\n+|\n+$/g,"")}function Do(e){return String(e??"").trim().toLowerCase().replace(/^["']|["']$/g,"").replace(/\s+/g," ")}var lu={id:"csa",lazy:()=>import("./bundle/csa-B3THRLK3.js")},cu={id:"dsa",lazy:()=>import("./bundle/dsa-K65W3IDW.js")},du={id:"ml",lazy:()=>import("./bundle/ml-MY4GNECS.js")},Vt=[{id:"csa",name:"AP Computer Science A",short:"AP CSA",period:"F Block",quests:!0,passwords:!0,decks:[lu]},{id:"dsa",name:"Post AP I: Data Structures and Algorithms",short:"Post AP I",period:"Post AP I",projects:!0,passwords:!0,decks:[cu]},{id:"ml",name:"Python for AI: Classical Machine Learning",short:"Python for AI",period:"A Period",lessons:!0,passwords:!0,decks:[du]}],ws=e=>Vt.find(t=>t.id===e),_o=e=>(e?.courses||[]).filter(t=>ws(t));async function sc(e){if(!e.lazy)return e;let t=e.lazy;return e.loading||(e.loading=t().then(n=>{Object.assign(e,n.default),delete e.lazy,delete e.loading})),await e.loading,e}var ac=[["title","Title"],["source","Source line"],["lead","Lead-in"],["stem","Stem"],["classes","Classes (code)"],["methods","Methods (code)"],["code","Code"],["log","Log"],["given","Given code"],["sample","Sample output"],["listII","List (ii)"],["question","Question"],["prompt","Prompt"],["choices","Choices"],["answer","Answer"],["why","Explanation"],["earns","Earns the point"],["yes","Answers that earn the point"],["no","Answers that do not"],["example","An answer that earns the point"],["notExample","An answer that does not"],["solution","Solution"],["model","Model answer"],["evidence","Evidence a strong essay could use"],["docs","What each document offers"],["notes","Notes"],["note","Note"]],rc=e=>typeof e=="string"||Array.isArray(e)&&e.every(t=>typeof t=="string"),ga=e=>ac.filter(([t])=>t in e&&rc(e[t])&&!(t==="answer"&&typeof e[t]!="string")),tr=(e,t)=>`${e.id}:${t.id}`,er=e=>JSON.parse(JSON.stringify(e)),fa=new WeakMap;function qo(e){for(let t of e){if(t.lazy||fa.has(t))continue;let n=new Map;for(let s of[...t.items,...(t.forms||[]).flatMap(a=>a.items)])n.set(s.id,er(s));fa.set(t,{items:[...t.items],forms:(t.forms||[]).map(s=>({form:s,items:[...s.items],total:s.total})),original:n})}}function Po(e){let t=fa.get(e);return[...t.items.map(n=>({it:n,form:null})),...t.forms.flatMap(n=>n.items.map(s=>({it:s,form:n.form})))]}var nr=(e,t)=>fa.get(e)?.original.get(t.id);function hu(e,t){return t.type==="fr"?e.mock?.partB?.kind==="fr"?t.scale??e.mock.partB.scale:1:t.rows&&t.type!=="trace"?$t(t):e.mock?.partA?.points??1}function wa(e,t){let n=new Map(t.map(s=>[s.id,s]));for(let s of e){let a=fa.get(s);if(a){for(let{it:r}of Po(s)){let o=a.original.get(r.id),i=n.get(tr(s,r));for(let[h]of ac)h in o&&(r[h]=er(o[h]));if("answer"in o&&(r.answer=er(o.answer)),delete r.edited,delete r.hidden,!!i){for(let[h,l]of Object.entries(i.fields||{}))h in o&&rc(l)&&(r[h]=er(l));typeof o.answer=="number"&&Number.isInteger(i.answer)&&i.answer>=0&&i.answer<(r.choices||[]).length&&(r.answer=i.answer),r.edited={by:i.by||"",ts:i.ts||0},i.hidden&&(r.hidden=!0)}}s.items=a.items.filter(r=>!r.hidden);for(let r of a.forms){r.form.items=r.items.filter(h=>!h.hidden);let o=r.items.filter(h=>h.hidden).reduce((h,l)=>h+hu(s,l),0),i=r.total??s.mock?.total;(r.total!==void 0||o)&&(r.form.total=i-o)}}}}function oc(e,t,n,s,a){let r=nr(e,t),o={};for(let[h,l]of Object.entries(n))JSON.stringify(l)!==JSON.stringify(r[h])&&(o[h]=l);let i={fields:o};return typeof r.answer=="number"&&s!==r.answer&&(i.answer=s),a&&(i.hidden=!0),Object.keys(o).length||"answer"in i||a?i:null}var sn=class Rc{constructor(t,n,s){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=t,this.start=n,this.end=s}static range(t,n){return n?!t||!t.loc||!n.loc||t.loc.lexer!==n.loc.lexer?null:new Rc(t.loc.lexer,t.loc.start,n.loc.end):t&&t.loc}},mn=class Nc{constructor(t,n){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=t,this.loc=n}range(t,n){return new Nc(n,sn.range(this,t))}},X=class zc{constructor(t,n){this.name=void 0,this.position=void 0,this.length=void 0,this.rawMessage=void 0;var s="KaTeX parse error: "+t,a,r,o=n&&n.loc;if(o&&o.start<=o.end){var i=o.lexer.input;a=o.start,r=o.end,a===i.length?s+=" at end of input: ":s+=" at position "+(a+1)+": ";var h=i.slice(a,r).replace(/[^]/g,"$&\u0332"),l;a>15?l="\u2026"+i.slice(a-15,a):l=i.slice(0,a);var u;r+15<i.length?u=i.slice(r,r+15)+"\u2026":u=i.slice(r),s+=l+h+u}var p=new Error(s);return p.name="ParseError",p.__proto__=zc.prototype,p.position=a,a!=null&&r!=null&&(p.length=r-a),p.rawMessage=t,p}};X.prototype.__proto__=Error.prototype;var uu=function(e,t){return e.indexOf(t)!==-1},pu=function(e,t){return e===void 0?t:e},mu=/([A-Z])/g,fu=function(e){return e.replace(mu,"-$1").toLowerCase()},gu={"&":"&amp;",">":"&gt;","<":"&lt;",'"':"&quot;","'":"&#x27;"},wu=/[&><"']/g;function yu(e){return String(e).replace(wu,t=>gu[t])}var Fc=function e(t){return t.type==="ordgroup"||t.type==="color"?t.body.length===1?e(t.body[0]):t:t.type==="font"?e(t.body):t},bu=function(e){var t=Fc(e);return t.type==="mathord"||t.type==="textord"||t.type==="atom"},vu=function(e){if(!e)throw new Error("Expected non-null, but got "+String(e));return e},ku=function(e){var t=/^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(e);return t?t[2]!==":"||!/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(t[1])?null:t[1].toLowerCase():"_relative"},we={contains:uu,deflt:pu,escape:yu,hyphenate:fu,getBaseElem:Fc,isCharacterBox:bu,protocolFromUrl:ku},mr={displayMode:{type:"boolean",description:"Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",cli:"-d, --display-mode"},output:{type:{enum:["htmlAndMathml","html","mathml"]},description:"Determines the markup language of the output.",cli:"-F, --format <type>"},leqno:{type:"boolean",description:"Render display math in leqno style (left-justified tags)."},fleqn:{type:"boolean",description:"Render display math flush left."},throwOnError:{type:"boolean",default:!0,cli:"-t, --no-throw-on-error",cliDescription:"Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error."},errorColor:{type:"string",default:"#cc0000",cli:"-c, --error-color <color>",cliDescription:"A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.",cliProcessor:e=>"#"+e},macros:{type:"object",cli:"-m, --macro <def>",cliDescription:"Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",cliDefault:[],cliProcessor:(e,t)=>(t.push(e),t)},minRuleThickness:{type:"number",description:"Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",processor:e=>Math.max(0,e),cli:"--min-rule-thickness <size>",cliProcessor:parseFloat},colorIsTextColor:{type:"boolean",description:"Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",cli:"-b, --color-is-text-color"},strict:{type:[{enum:["warn","ignore","error"]},"boolean","function"],description:"Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",cli:"-S, --strict",cliDefault:!1},trust:{type:["boolean","function"],description:"Trust the input, enabling all HTML features such as \\url.",cli:"-T, --trust"},maxSize:{type:"number",default:1/0,description:"If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",processor:e=>Math.max(0,e),cli:"-s, --max-size <n>",cliProcessor:parseInt},maxExpand:{type:"number",default:1e3,description:"Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",processor:e=>Math.max(0,e),cli:"-e, --max-expand <n>",cliProcessor:e=>e==="Infinity"?1/0:parseInt(e)},globalGroup:{type:"boolean",cli:!1}};function xu(e){if(e.default)return e.default;var t=e.type,n=Array.isArray(t)?t[0]:t;if(typeof n!="string")return n.enum[0];switch(n){case"boolean":return!1;case"string":return"";case"number":return 0;case"object":return{}}}var si=class{constructor(e){this.displayMode=void 0,this.output=void 0,this.leqno=void 0,this.fleqn=void 0,this.throwOnError=void 0,this.errorColor=void 0,this.macros=void 0,this.minRuleThickness=void 0,this.colorIsTextColor=void 0,this.strict=void 0,this.trust=void 0,this.maxSize=void 0,this.maxExpand=void 0,this.globalGroup=void 0,e=e||{};for(var t in mr)if(mr.hasOwnProperty(t)){var n=mr[t];this[t]=e[t]!==void 0?n.processor?n.processor(e[t]):e[t]:xu(n)}}reportNonstrict(e,t,n){var s=this.strict;if(typeof s=="function"&&(s=s(e,t,n)),!(!s||s==="ignore")){if(s===!0||s==="error")throw new X("LaTeX-incompatible input and strict mode is set to 'error': "+(t+" ["+e+"]"),n);s==="warn"?typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(t+" ["+e+"]")):typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+s+"': "+t+" ["+e+"]"))}}useStrictBehavior(e,t,n){var s=this.strict;if(typeof s=="function")try{s=s(e,t,n)}catch{s="error"}return!s||s==="ignore"?!1:s===!0||s==="error"?!0:s==="warn"?(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(t+" ["+e+"]")),!1):(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+s+"': "+t+" ["+e+"]")),!1)}isTrusted(e){if(e.url&&!e.protocol){var t=we.protocolFromUrl(e.url);if(t==null)return!1;e.protocol=t}var n=typeof this.trust=="function"?this.trust(e):this.trust;return!!n}},Kn=class{constructor(e,t,n){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=e,this.size=t,this.cramped=n}sup(){return hn[$u[this.id]]}sub(){return hn[Tu[this.id]]}fracNum(){return hn[Su[this.id]]}fracDen(){return hn[Au[this.id]]}cramp(){return hn[Cu[this.id]]}text(){return hn[Eu[this.id]]}isTight(){return this.size>=2}},ai=0,gr=1,Ws=2,_n=3,xa=4,Qt=5,Ys=6,Et=7,hn=[new Kn(ai,0,!1),new Kn(gr,0,!0),new Kn(Ws,1,!1),new Kn(_n,1,!0),new Kn(xa,2,!1),new Kn(Qt,2,!0),new Kn(Ys,3,!1),new Kn(Et,3,!0)],$u=[xa,Qt,xa,Qt,Ys,Et,Ys,Et],Tu=[Qt,Qt,Qt,Qt,Et,Et,Et,Et],Su=[Ws,_n,xa,Qt,Ys,Et,Ys,Et],Au=[_n,_n,Qt,Qt,Et,Et,Et,Et],Cu=[gr,gr,_n,_n,Qt,Qt,Et,Et],Eu=[ai,gr,Ws,_n,Ws,_n,Ws,_n],ve={DISPLAY:hn[ai],TEXT:hn[Ws],SCRIPT:hn[xa],SCRIPTSCRIPT:hn[Ys]},Vo=[{name:"latin",blocks:[[256,591],[768,879]]},{name:"cyrillic",blocks:[[1024,1279]]},{name:"armenian",blocks:[[1328,1423]]},{name:"brahmic",blocks:[[2304,4255]]},{name:"georgian",blocks:[[4256,4351]]},{name:"cjk",blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:"hangul",blocks:[[44032,55215]]}];function Mu(e){for(var t=0;t<Vo.length;t++)for(var n=Vo[t],s=0;s<n.blocks.length;s++){var a=n.blocks[s];if(e>=a[0]&&e<=a[1])return n.name}return null}var fr=[];Vo.forEach(e=>e.blocks.forEach(t=>fr.push(...t)));function Hc(e){for(var t=0;t<fr.length;t+=2)if(e>=fr[t]&&e<=fr[t+1])return!0;return!1}var Hs=80,Iu=function(e,t){return"M95,"+(622+e+t)+`
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l`+e/2.075+" -"+e+`
c5.3,-9.3,12,-14,20,-14
H400000v`+(40+e)+`H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M`+(834+e)+" "+t+"h400000v"+(40+e)+"h-400000z"},Du=function(e,t){return"M263,"+(601+e+t)+`c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l`+e/2.084+" -"+e+`
c4.7,-7.3,11,-11,19,-11
H40000v`+(40+e)+`H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M`+(1001+e)+" "+t+"h400000v"+(40+e)+"h-400000z"},_u=function(e,t){return"M983 "+(10+e+t)+`
l`+e/3.13+" -"+e+`
c4,-6.7,10,-10,18,-10 H400000v`+(40+e)+`
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M`+(1001+e)+" "+t+"h400000v"+(40+e)+"h-400000z"},qu=function(e,t){return"M424,"+(2398+e+t)+`
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l`+e/4.223+" -"+e+`c4,-6.7,10,-10,18,-10 H400000
v`+(40+e)+`H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M`+(1001+e)+" "+t+`
h400000v`+(40+e)+"h-400000z"},Pu=function(e,t){return"M473,"+(2713+e+t)+`
c339.3,-1799.3,509.3,-2700,510,-2702 l`+e/5.298+" -"+e+`
c3.3,-7.3,9.3,-11,18,-11 H400000v`+(40+e)+`H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM`+(1001+e)+" "+t+"h400000v"+(40+e)+"H1017.7z"},ju=function(e){var t=e/2;return"M400000 "+e+" H0 L"+t+" 0 l65 45 L145 "+(e-80)+" H400000z"},Bu=function(e,t,n){var s=n-54-t-e;return"M702 "+(e+t)+"H400000"+(40+e)+`
H742v`+s+`l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 `+t+"H400000v"+(40+e)+"H742z"},Lu=function(e,t,n){t=1e3*t;var s="";switch(e){case"sqrtMain":s=Iu(t,Hs);break;case"sqrtSize1":s=Du(t,Hs);break;case"sqrtSize2":s=_u(t,Hs);break;case"sqrtSize3":s=qu(t,Hs);break;case"sqrtSize4":s=Pu(t,Hs);break;case"sqrtTall":s=Bu(t,Hs,n)}return s},Ou=function(e,t){switch(e){case"\u239C":return"M291 0 H417 V"+t+" H291z M291 0 H417 V"+t+" H291z";case"\u2223":return"M145 0 H188 V"+t+" H145z M145 0 H188 V"+t+" H145z";case"\u2225":return"M145 0 H188 V"+t+" H145z M145 0 H188 V"+t+" H145z"+("M367 0 H410 V"+t+" H367z M367 0 H410 V"+t+" H367z");case"\u239F":return"M457 0 H583 V"+t+" H457z M457 0 H583 V"+t+" H457z";case"\u23A2":return"M319 0 H403 V"+t+" H319z M319 0 H403 V"+t+" H319z";case"\u23A5":return"M263 0 H347 V"+t+" H263z M263 0 H347 V"+t+" H263z";case"\u23AA":return"M384 0 H504 V"+t+" H384z M384 0 H504 V"+t+" H384z";case"\u23D0":return"M312 0 H355 V"+t+" H312z M312 0 H355 V"+t+" H312z";case"\u2016":return"M257 0 H300 V"+t+" H257z M257 0 H300 V"+t+" H257z"+("M478 0 H521 V"+t+" H478z M478 0 H521 V"+t+" H478z");default:return""}},ic={doubleleftarrow:`M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`,doublerightarrow:`M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`,leftarrow:`M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`,leftbrace:`M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`,leftbraceunder:`M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`,leftgroup:`M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`,leftgroupunder:`M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`,leftharpoon:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`,leftharpoonplus:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`,leftharpoondown:`M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`,leftharpoondownplus:`M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`,lefthook:`M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`,leftlinesegment:`M40 281 V428 H0 V94 H40 V241 H400000 v40z
M40 281 V428 H0 V94 H40 V241 H400000 v40z`,leftmapsto:`M40 281 V448H0V74H40V241H400000v40z
M40 281 V448H0V74H40V241H400000v40z`,leftToFrom:`M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,longequal:`M0 50 h400000 v40H0z m0 194h40000v40H0z
M0 50 h400000 v40H0z m0 194h40000v40H0z`,midbrace:`M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`,midbraceunder:`M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`,oiintSize1:`M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`,oiintSize2:`M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`,oiiintSize1:`M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`,oiiintSize2:`M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`,rightarrow:`M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`,rightbrace:`M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`,rightbraceunder:`M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`,rightgroup:`M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`,rightgroupunder:`M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`,rightharpoon:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`,rightharpoonplus:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`,rightharpoondown:`M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`,rightharpoondownplus:`M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`,righthook:`M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,rightlinesegment:`M399960 241 V94 h40 V428 h-40 V281 H0 v-40z
M399960 241 V94 h40 V428 h-40 V281 H0 v-40z`,rightToFrom:`M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`,twoheadleftarrow:`M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`,twoheadrightarrow:`M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`,tilde1:`M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`,tilde2:`M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`,tilde3:`M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`,tilde4:`M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`,vec:`M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`,widehat1:`M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`,widehat2:`M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat3:`M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat4:`M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widecheck1:`M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`,widecheck2:`M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck3:`M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck4:`M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,baraboveleftarrow:`M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`,rightarrowabovebar:`M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`,baraboveshortleftharpoon:`M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`,rightharpoonaboveshortbar:`M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`,shortbaraboveleftharpoon:`M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`,shortrightharpoonabovebar:`M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`},Ru=function(e,t){switch(e){case"lbrack":return"M403 1759 V84 H666 V0 H319 V1759 v"+t+` v1759 h347 v-84
H403z M403 1759 V0 H319 V1759 v`+t+" v1759 h84z";case"rbrack":return"M347 1759 V0 H0 V84 H263 V1759 v"+t+` v1759 H0 v84 H347z
M347 1759 V0 H263 V1759 v`+t+" v1759 h84z";case"vert":return"M145 15 v585 v"+t+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-t+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+t+" v585 h43z";case"doublevert":return"M145 15 v585 v"+t+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-t+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+t+` v585 h43z
M367 15 v585 v`+t+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-t+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M410 15 H367 v585 v`+t+" v585 h43z";case"lfloor":return"M319 602 V0 H403 V602 v"+t+` v1715 h263 v84 H319z
MM319 602 V0 H403 V602 v`+t+" v1715 H319z";case"rfloor":return"M319 602 V0 H403 V602 v"+t+` v1799 H0 v-84 H319z
MM319 602 V0 H403 V602 v`+t+" v1715 H319z";case"lceil":return"M403 1759 V84 H666 V0 H319 V1759 v"+t+` v602 h84z
M403 1759 V0 H319 V1759 v`+t+" v602 h84z";case"rceil":return"M347 1759 V0 H0 V84 H263 V1759 v"+t+` v602 h84z
M347 1759 V0 h-84 V1759 v`+t+" v602 h84z";case"lparen":return`M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1
c-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,
-36,557 l0,`+(t+84)+`c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,
949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9
c0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,
-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189
l0,-`+(t+92)+`c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,
-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z`;case"rparen":return`M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,
63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5
c11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,`+(t+9)+`
c-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664
c-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11
c0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17
c242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558
l0,-`+(t+144)+`c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;default:throw new Error("Unknown stretchy delimiter.")}},Ta=class{constructor(e){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=e,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(e){return we.contains(this.classes,e)}toNode(){for(var e=document.createDocumentFragment(),t=0;t<this.children.length;t++)e.appendChild(this.children[t].toNode());return e}toMarkup(){for(var e="",t=0;t<this.children.length;t++)e+=this.children[t].toMarkup();return e}toText(){var e=t=>t.toText();return this.children.map(e).join("")}},un={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}},sr={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},lc={\u00C5:"A",\u00D0:"D",\u00DE:"o",\u00E5:"a",\u00F0:"d",\u00FE:"o",\u0410:"A",\u0411:"B",\u0412:"B",\u0413:"F",\u0414:"A",\u0415:"E",\u0416:"K",\u0417:"3",\u0418:"N",\u0419:"N",\u041A:"K",\u041B:"N",\u041C:"M",\u041D:"H",\u041E:"O",\u041F:"N",\u0420:"P",\u0421:"C",\u0422:"T",\u0423:"y",\u0424:"O",\u0425:"X",\u0426:"U",\u0427:"h",\u0428:"W",\u0429:"W",\u042A:"B",\u042B:"X",\u042C:"B",\u042D:"3",\u042E:"X",\u042F:"R",\u0430:"a",\u0431:"b",\u0432:"a",\u0433:"r",\u0434:"y",\u0435:"e",\u0436:"m",\u0437:"e",\u0438:"n",\u0439:"n",\u043A:"n",\u043B:"n",\u043C:"m",\u043D:"n",\u043E:"o",\u043F:"n",\u0440:"p",\u0441:"c",\u0442:"o",\u0443:"y",\u0444:"b",\u0445:"x",\u0446:"n",\u0447:"n",\u0448:"w",\u0449:"w",\u044A:"a",\u044B:"m",\u044C:"a",\u044D:"e",\u044E:"m",\u044F:"r"};function Nu(e,t){un[e]=t}function ri(e,t,n){if(!un[t])throw new Error("Font metrics not found for font: "+t+".");var s=e.charCodeAt(0),a=un[t][s];if(!a&&e[0]in lc&&(s=lc[e[0]].charCodeAt(0),a=un[t][s]),!a&&n==="text"&&Hc(s)&&(a=un[t][77]),a)return{depth:a[0],height:a[1],italic:a[2],skew:a[3],width:a[4]}}var jo={};function zu(e){var t;if(e>=5?t=0:e>=3?t=1:t=2,!jo[t]){var n=jo[t]={cssEmPerMu:sr.quad[t]/18};for(var s in sr)sr.hasOwnProperty(s)&&(n[s]=sr[s][t])}return jo[t]}var Fu=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],cc=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],dc=function(e,t){return t.size<2?e:Fu[e-1][t.size-1]},Wc=class bs{constructor(t){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.style=t.style,this.color=t.color,this.size=t.size||bs.BASESIZE,this.textSize=t.textSize||this.size,this.phantom=!!t.phantom,this.font=t.font||"",this.fontFamily=t.fontFamily||"",this.fontWeight=t.fontWeight||"",this.fontShape=t.fontShape||"",this.sizeMultiplier=cc[this.size-1],this.maxSize=t.maxSize,this.minRuleThickness=t.minRuleThickness,this._fontMetrics=void 0}extend(t){var n={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness};for(var s in t)t.hasOwnProperty(s)&&(n[s]=t[s]);return new bs(n)}havingStyle(t){return this.style===t?this:this.extend({style:t,size:dc(this.textSize,t)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(t){return this.size===t&&this.textSize===t?this:this.extend({style:this.style.text(),size:t,textSize:t,sizeMultiplier:cc[t-1]})}havingBaseStyle(t){t=t||this.style.text();var n=dc(bs.BASESIZE,t);return this.size===n&&this.textSize===bs.BASESIZE&&this.style===t?this:this.extend({style:t,size:n})}havingBaseSizing(){var t;switch(this.style.id){case 4:case 5:t=3;break;case 6:case 7:t=1;break;default:t=6}return this.extend({style:this.style.text(),size:t})}withColor(t){return this.extend({color:t})}withPhantom(){return this.extend({phantom:!0})}withFont(t){return this.extend({font:t})}withTextFontFamily(t){return this.extend({fontFamily:t,font:""})}withTextFontWeight(t){return this.extend({fontWeight:t,font:""})}withTextFontShape(t){return this.extend({fontShape:t,font:""})}sizingClasses(t){return t.size!==this.size?["sizing","reset-size"+t.size,"size"+this.size]:[]}baseSizingClasses(){return this.size!==bs.BASESIZE?["sizing","reset-size"+this.size,"size"+bs.BASESIZE]:[]}fontMetrics(){return this._fontMetrics||(this._fontMetrics=zu(this.size)),this._fontMetrics}getColor(){return this.phantom?"transparent":this.color}};Wc.BASESIZE=6;var Qo={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:803/800,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:803/800},Hu={ex:!0,em:!0,mu:!0},Yc=function(e){return typeof e!="string"&&(e=e.unit),e in Qo||e in Hu||e==="ex"},Je=function(e,t){var n;if(e.unit in Qo)n=Qo[e.unit]/t.fontMetrics().ptPerEm/t.sizeMultiplier;else if(e.unit==="mu")n=t.fontMetrics().cssEmPerMu;else{var s;if(t.style.isTight()?s=t.havingStyle(t.style.text()):s=t,e.unit==="ex")n=s.fontMetrics().xHeight;else if(e.unit==="em")n=s.fontMetrics().quad;else throw new X("Invalid unit: '"+e.unit+"'");s!==t&&(n*=s.sizeMultiplier/t.sizeMultiplier)}return Math.min(e.number*n,t.maxSize)},se=function(e){return+e.toFixed(4)+"em"},Zn=function(e){return e.filter(t=>t).join(" ")},Gc=function(e,t,n){if(this.classes=e||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=n||{},t){t.style.isTight()&&this.classes.push("mtight");var s=t.getColor();s&&(this.style.color=s)}},Uc=function(e){var t=document.createElement(e);t.className=Zn(this.classes);for(var n in this.style)this.style.hasOwnProperty(n)&&(t.style[n]=this.style[n]);for(var s in this.attributes)this.attributes.hasOwnProperty(s)&&t.setAttribute(s,this.attributes[s]);for(var a=0;a<this.children.length;a++)t.appendChild(this.children[a].toNode());return t},Wu=/[\s"'>/=\x00-\x1f]/,Vc=function(e){var t="<"+e;this.classes.length&&(t+=' class="'+we.escape(Zn(this.classes))+'"');var n="";for(var s in this.style)this.style.hasOwnProperty(s)&&(n+=we.hyphenate(s)+":"+this.style[s]+";");n&&(t+=' style="'+we.escape(n)+'"');for(var a in this.attributes)if(this.attributes.hasOwnProperty(a)){if(Wu.test(a))throw new X("Invalid attribute name '"+a+"'");t+=" "+a+'="'+we.escape(this.attributes[a])+'"'}t+=">";for(var r=0;r<this.children.length;r++)t+=this.children[r].toMarkup();return t+="</"+e+">",t},Sa=class{constructor(e,t,n,s){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,Gc.call(this,e,n,s),this.children=t||[]}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return we.contains(this.classes,e)}toNode(){return Uc.call(this,"span")}toMarkup(){return Vc.call(this,"span")}},oi=class{constructor(e,t,n,s){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,Gc.call(this,t,s),this.children=n||[],this.setAttribute("href",e)}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return we.contains(this.classes,e)}toNode(){return Uc.call(this,"a")}toMarkup(){return Vc.call(this,"a")}},Yu=class{constructor(e,t,n){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=t,this.src=e,this.classes=["mord"],this.style=n}hasClass(e){return we.contains(this.classes,e)}toNode(){var e=document.createElement("img");e.src=this.src,e.alt=this.alt,e.className="mord";for(var t in this.style)this.style.hasOwnProperty(t)&&(e.style[t]=this.style[t]);return e}toMarkup(){var e='<img src="'+we.escape(this.src)+'"'+(' alt="'+we.escape(this.alt)+'"'),t="";for(var n in this.style)this.style.hasOwnProperty(n)&&(t+=we.hyphenate(n)+":"+this.style[n]+";");return t&&(e+=' style="'+we.escape(t)+'"'),e+="'/>",e}},Gu={\u00EE:"\u0131\u0302",\u00EF:"\u0131\u0308",\u00ED:"\u0131\u0301",\u00EC:"\u0131\u0300"},Kt=class{constructor(e,t,n,s,a,r,o,i){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=e,this.height=t||0,this.depth=n||0,this.italic=s||0,this.skew=a||0,this.width=r||0,this.classes=o||[],this.style=i||{},this.maxFontSize=0;var h=Mu(this.text.charCodeAt(0));h&&this.classes.push(h+"_fallback"),/[îïíì]/.test(this.text)&&(this.text=Gu[this.text])}hasClass(e){return we.contains(this.classes,e)}toNode(){var e=document.createTextNode(this.text),t=null;this.italic>0&&(t=document.createElement("span"),t.style.marginRight=se(this.italic)),this.classes.length>0&&(t=t||document.createElement("span"),t.className=Zn(this.classes));for(var n in this.style)this.style.hasOwnProperty(n)&&(t=t||document.createElement("span"),t.style[n]=this.style[n]);return t?(t.appendChild(e),t):e}toMarkup(){var e=!1,t="<span";this.classes.length&&(e=!0,t+=' class="',t+=we.escape(Zn(this.classes)),t+='"');var n="";this.italic>0&&(n+="margin-right:"+this.italic+"em;");for(var s in this.style)this.style.hasOwnProperty(s)&&(n+=we.hyphenate(s)+":"+this.style[s]+";");n&&(e=!0,t+=' style="'+we.escape(n)+'"');var a=we.escape(this.text);return e?(t+=">",t+=a,t+="</span>",t):a}},Pn=class{constructor(e,t){this.children=void 0,this.attributes=void 0,this.children=e||[],this.attributes=t||{}}toNode(){var e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"svg");for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&t.setAttribute(n,this.attributes[n]);for(var s=0;s<this.children.length;s++)t.appendChild(this.children[s].toNode());return t}toMarkup(){var e='<svg xmlns="http://www.w3.org/2000/svg"';for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&(e+=" "+t+'="'+we.escape(this.attributes[t])+'"');e+=">";for(var n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e+="</svg>",e}},es=class{constructor(e,t){this.pathName=void 0,this.alternate=void 0,this.pathName=e,this.alternate=t}toNode(){var e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"path");return this.alternate?t.setAttribute("d",this.alternate):t.setAttribute("d",ic[this.pathName]),t}toMarkup(){return this.alternate?'<path d="'+we.escape(this.alternate)+'"/>':'<path d="'+we.escape(ic[this.pathName])+'"/>'}},Ko=class{constructor(e){this.attributes=void 0,this.attributes=e||{}}toNode(){var e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"line");for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&t.setAttribute(n,this.attributes[n]);return t}toMarkup(){var e="<line";for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&(e+=" "+t+'="'+we.escape(this.attributes[t])+'"');return e+="/>",e}};function hc(e){if(e instanceof Kt)return e;throw new Error("Expected symbolNode but got "+String(e)+".")}function Uu(e){if(e instanceof Sa)return e;throw new Error("Expected span<HtmlDomNode> but got "+String(e)+".")}var Vu={bin:1,close:1,inner:1,open:1,punct:1,rel:1},Qu={"accent-token":1,mathord:1,"op-token":1,spacing:1,textord:1},Ye={math:{},text:{}};function d(e,t,n,s,a,r){Ye[e][a]={font:t,group:n,replace:s},r&&s&&(Ye[e][s]=Ye[e][a])}var m="math",G="text",w="main",S="ams",Ue="accent-token",de="bin",Mt="close",Gs="inner",be="mathord",it="op-token",Lt="open",kr="punct",A="rel",Ln="spacing",E="textord";d(m,w,A,"\u2261","\\equiv",!0);d(m,w,A,"\u227A","\\prec",!0);d(m,w,A,"\u227B","\\succ",!0);d(m,w,A,"\u223C","\\sim",!0);d(m,w,A,"\u22A5","\\perp");d(m,w,A,"\u2AAF","\\preceq",!0);d(m,w,A,"\u2AB0","\\succeq",!0);d(m,w,A,"\u2243","\\simeq",!0);d(m,w,A,"\u2223","\\mid",!0);d(m,w,A,"\u226A","\\ll",!0);d(m,w,A,"\u226B","\\gg",!0);d(m,w,A,"\u224D","\\asymp",!0);d(m,w,A,"\u2225","\\parallel");d(m,w,A,"\u22C8","\\bowtie",!0);d(m,w,A,"\u2323","\\smile",!0);d(m,w,A,"\u2291","\\sqsubseteq",!0);d(m,w,A,"\u2292","\\sqsupseteq",!0);d(m,w,A,"\u2250","\\doteq",!0);d(m,w,A,"\u2322","\\frown",!0);d(m,w,A,"\u220B","\\ni",!0);d(m,w,A,"\u221D","\\propto",!0);d(m,w,A,"\u22A2","\\vdash",!0);d(m,w,A,"\u22A3","\\dashv",!0);d(m,w,A,"\u220B","\\owns");d(m,w,kr,".","\\ldotp");d(m,w,kr,"\u22C5","\\cdotp");d(m,w,E,"#","\\#");d(G,w,E,"#","\\#");d(m,w,E,"&","\\&");d(G,w,E,"&","\\&");d(m,w,E,"\u2135","\\aleph",!0);d(m,w,E,"\u2200","\\forall",!0);d(m,w,E,"\u210F","\\hbar",!0);d(m,w,E,"\u2203","\\exists",!0);d(m,w,E,"\u2207","\\nabla",!0);d(m,w,E,"\u266D","\\flat",!0);d(m,w,E,"\u2113","\\ell",!0);d(m,w,E,"\u266E","\\natural",!0);d(m,w,E,"\u2663","\\clubsuit",!0);d(m,w,E,"\u2118","\\wp",!0);d(m,w,E,"\u266F","\\sharp",!0);d(m,w,E,"\u2662","\\diamondsuit",!0);d(m,w,E,"\u211C","\\Re",!0);d(m,w,E,"\u2661","\\heartsuit",!0);d(m,w,E,"\u2111","\\Im",!0);d(m,w,E,"\u2660","\\spadesuit",!0);d(m,w,E,"\xA7","\\S",!0);d(G,w,E,"\xA7","\\S");d(m,w,E,"\xB6","\\P",!0);d(G,w,E,"\xB6","\\P");d(m,w,E,"\u2020","\\dag");d(G,w,E,"\u2020","\\dag");d(G,w,E,"\u2020","\\textdagger");d(m,w,E,"\u2021","\\ddag");d(G,w,E,"\u2021","\\ddag");d(G,w,E,"\u2021","\\textdaggerdbl");d(m,w,Mt,"\u23B1","\\rmoustache",!0);d(m,w,Lt,"\u23B0","\\lmoustache",!0);d(m,w,Mt,"\u27EF","\\rgroup",!0);d(m,w,Lt,"\u27EE","\\lgroup",!0);d(m,w,de,"\u2213","\\mp",!0);d(m,w,de,"\u2296","\\ominus",!0);d(m,w,de,"\u228E","\\uplus",!0);d(m,w,de,"\u2293","\\sqcap",!0);d(m,w,de,"\u2217","\\ast");d(m,w,de,"\u2294","\\sqcup",!0);d(m,w,de,"\u25EF","\\bigcirc",!0);d(m,w,de,"\u2219","\\bullet",!0);d(m,w,de,"\u2021","\\ddagger");d(m,w,de,"\u2240","\\wr",!0);d(m,w,de,"\u2A3F","\\amalg");d(m,w,de,"&","\\And");d(m,w,A,"\u27F5","\\longleftarrow",!0);d(m,w,A,"\u21D0","\\Leftarrow",!0);d(m,w,A,"\u27F8","\\Longleftarrow",!0);d(m,w,A,"\u27F6","\\longrightarrow",!0);d(m,w,A,"\u21D2","\\Rightarrow",!0);d(m,w,A,"\u27F9","\\Longrightarrow",!0);d(m,w,A,"\u2194","\\leftrightarrow",!0);d(m,w,A,"\u27F7","\\longleftrightarrow",!0);d(m,w,A,"\u21D4","\\Leftrightarrow",!0);d(m,w,A,"\u27FA","\\Longleftrightarrow",!0);d(m,w,A,"\u21A6","\\mapsto",!0);d(m,w,A,"\u27FC","\\longmapsto",!0);d(m,w,A,"\u2197","\\nearrow",!0);d(m,w,A,"\u21A9","\\hookleftarrow",!0);d(m,w,A,"\u21AA","\\hookrightarrow",!0);d(m,w,A,"\u2198","\\searrow",!0);d(m,w,A,"\u21BC","\\leftharpoonup",!0);d(m,w,A,"\u21C0","\\rightharpoonup",!0);d(m,w,A,"\u2199","\\swarrow",!0);d(m,w,A,"\u21BD","\\leftharpoondown",!0);d(m,w,A,"\u21C1","\\rightharpoondown",!0);d(m,w,A,"\u2196","\\nwarrow",!0);d(m,w,A,"\u21CC","\\rightleftharpoons",!0);d(m,S,A,"\u226E","\\nless",!0);d(m,S,A,"\uE010","\\@nleqslant");d(m,S,A,"\uE011","\\@nleqq");d(m,S,A,"\u2A87","\\lneq",!0);d(m,S,A,"\u2268","\\lneqq",!0);d(m,S,A,"\uE00C","\\@lvertneqq");d(m,S,A,"\u22E6","\\lnsim",!0);d(m,S,A,"\u2A89","\\lnapprox",!0);d(m,S,A,"\u2280","\\nprec",!0);d(m,S,A,"\u22E0","\\npreceq",!0);d(m,S,A,"\u22E8","\\precnsim",!0);d(m,S,A,"\u2AB9","\\precnapprox",!0);d(m,S,A,"\u2241","\\nsim",!0);d(m,S,A,"\uE006","\\@nshortmid");d(m,S,A,"\u2224","\\nmid",!0);d(m,S,A,"\u22AC","\\nvdash",!0);d(m,S,A,"\u22AD","\\nvDash",!0);d(m,S,A,"\u22EA","\\ntriangleleft");d(m,S,A,"\u22EC","\\ntrianglelefteq",!0);d(m,S,A,"\u228A","\\subsetneq",!0);d(m,S,A,"\uE01A","\\@varsubsetneq");d(m,S,A,"\u2ACB","\\subsetneqq",!0);d(m,S,A,"\uE017","\\@varsubsetneqq");d(m,S,A,"\u226F","\\ngtr",!0);d(m,S,A,"\uE00F","\\@ngeqslant");d(m,S,A,"\uE00E","\\@ngeqq");d(m,S,A,"\u2A88","\\gneq",!0);d(m,S,A,"\u2269","\\gneqq",!0);d(m,S,A,"\uE00D","\\@gvertneqq");d(m,S,A,"\u22E7","\\gnsim",!0);d(m,S,A,"\u2A8A","\\gnapprox",!0);d(m,S,A,"\u2281","\\nsucc",!0);d(m,S,A,"\u22E1","\\nsucceq",!0);d(m,S,A,"\u22E9","\\succnsim",!0);d(m,S,A,"\u2ABA","\\succnapprox",!0);d(m,S,A,"\u2246","\\ncong",!0);d(m,S,A,"\uE007","\\@nshortparallel");d(m,S,A,"\u2226","\\nparallel",!0);d(m,S,A,"\u22AF","\\nVDash",!0);d(m,S,A,"\u22EB","\\ntriangleright");d(m,S,A,"\u22ED","\\ntrianglerighteq",!0);d(m,S,A,"\uE018","\\@nsupseteqq");d(m,S,A,"\u228B","\\supsetneq",!0);d(m,S,A,"\uE01B","\\@varsupsetneq");d(m,S,A,"\u2ACC","\\supsetneqq",!0);d(m,S,A,"\uE019","\\@varsupsetneqq");d(m,S,A,"\u22AE","\\nVdash",!0);d(m,S,A,"\u2AB5","\\precneqq",!0);d(m,S,A,"\u2AB6","\\succneqq",!0);d(m,S,A,"\uE016","\\@nsubseteqq");d(m,S,de,"\u22B4","\\unlhd");d(m,S,de,"\u22B5","\\unrhd");d(m,S,A,"\u219A","\\nleftarrow",!0);d(m,S,A,"\u219B","\\nrightarrow",!0);d(m,S,A,"\u21CD","\\nLeftarrow",!0);d(m,S,A,"\u21CF","\\nRightarrow",!0);d(m,S,A,"\u21AE","\\nleftrightarrow",!0);d(m,S,A,"\u21CE","\\nLeftrightarrow",!0);d(m,S,A,"\u25B3","\\vartriangle");d(m,S,E,"\u210F","\\hslash");d(m,S,E,"\u25BD","\\triangledown");d(m,S,E,"\u25CA","\\lozenge");d(m,S,E,"\u24C8","\\circledS");d(m,S,E,"\xAE","\\circledR");d(G,S,E,"\xAE","\\circledR");d(m,S,E,"\u2221","\\measuredangle",!0);d(m,S,E,"\u2204","\\nexists");d(m,S,E,"\u2127","\\mho");d(m,S,E,"\u2132","\\Finv",!0);d(m,S,E,"\u2141","\\Game",!0);d(m,S,E,"\u2035","\\backprime");d(m,S,E,"\u25B2","\\blacktriangle");d(m,S,E,"\u25BC","\\blacktriangledown");d(m,S,E,"\u25A0","\\blacksquare");d(m,S,E,"\u29EB","\\blacklozenge");d(m,S,E,"\u2605","\\bigstar");d(m,S,E,"\u2222","\\sphericalangle",!0);d(m,S,E,"\u2201","\\complement",!0);d(m,S,E,"\xF0","\\eth",!0);d(G,w,E,"\xF0","\xF0");d(m,S,E,"\u2571","\\diagup");d(m,S,E,"\u2572","\\diagdown");d(m,S,E,"\u25A1","\\square");d(m,S,E,"\u25A1","\\Box");d(m,S,E,"\u25CA","\\Diamond");d(m,S,E,"\xA5","\\yen",!0);d(G,S,E,"\xA5","\\yen",!0);d(m,S,E,"\u2713","\\checkmark",!0);d(G,S,E,"\u2713","\\checkmark");d(m,S,E,"\u2136","\\beth",!0);d(m,S,E,"\u2138","\\daleth",!0);d(m,S,E,"\u2137","\\gimel",!0);d(m,S,E,"\u03DD","\\digamma",!0);d(m,S,E,"\u03F0","\\varkappa");d(m,S,Lt,"\u250C","\\@ulcorner",!0);d(m,S,Mt,"\u2510","\\@urcorner",!0);d(m,S,Lt,"\u2514","\\@llcorner",!0);d(m,S,Mt,"\u2518","\\@lrcorner",!0);d(m,S,A,"\u2266","\\leqq",!0);d(m,S,A,"\u2A7D","\\leqslant",!0);d(m,S,A,"\u2A95","\\eqslantless",!0);d(m,S,A,"\u2272","\\lesssim",!0);d(m,S,A,"\u2A85","\\lessapprox",!0);d(m,S,A,"\u224A","\\approxeq",!0);d(m,S,de,"\u22D6","\\lessdot");d(m,S,A,"\u22D8","\\lll",!0);d(m,S,A,"\u2276","\\lessgtr",!0);d(m,S,A,"\u22DA","\\lesseqgtr",!0);d(m,S,A,"\u2A8B","\\lesseqqgtr",!0);d(m,S,A,"\u2251","\\doteqdot");d(m,S,A,"\u2253","\\risingdotseq",!0);d(m,S,A,"\u2252","\\fallingdotseq",!0);d(m,S,A,"\u223D","\\backsim",!0);d(m,S,A,"\u22CD","\\backsimeq",!0);d(m,S,A,"\u2AC5","\\subseteqq",!0);d(m,S,A,"\u22D0","\\Subset",!0);d(m,S,A,"\u228F","\\sqsubset",!0);d(m,S,A,"\u227C","\\preccurlyeq",!0);d(m,S,A,"\u22DE","\\curlyeqprec",!0);d(m,S,A,"\u227E","\\precsim",!0);d(m,S,A,"\u2AB7","\\precapprox",!0);d(m,S,A,"\u22B2","\\vartriangleleft");d(m,S,A,"\u22B4","\\trianglelefteq");d(m,S,A,"\u22A8","\\vDash",!0);d(m,S,A,"\u22AA","\\Vvdash",!0);d(m,S,A,"\u2323","\\smallsmile");d(m,S,A,"\u2322","\\smallfrown");d(m,S,A,"\u224F","\\bumpeq",!0);d(m,S,A,"\u224E","\\Bumpeq",!0);d(m,S,A,"\u2267","\\geqq",!0);d(m,S,A,"\u2A7E","\\geqslant",!0);d(m,S,A,"\u2A96","\\eqslantgtr",!0);d(m,S,A,"\u2273","\\gtrsim",!0);d(m,S,A,"\u2A86","\\gtrapprox",!0);d(m,S,de,"\u22D7","\\gtrdot");d(m,S,A,"\u22D9","\\ggg",!0);d(m,S,A,"\u2277","\\gtrless",!0);d(m,S,A,"\u22DB","\\gtreqless",!0);d(m,S,A,"\u2A8C","\\gtreqqless",!0);d(m,S,A,"\u2256","\\eqcirc",!0);d(m,S,A,"\u2257","\\circeq",!0);d(m,S,A,"\u225C","\\triangleq",!0);d(m,S,A,"\u223C","\\thicksim");d(m,S,A,"\u2248","\\thickapprox");d(m,S,A,"\u2AC6","\\supseteqq",!0);d(m,S,A,"\u22D1","\\Supset",!0);d(m,S,A,"\u2290","\\sqsupset",!0);d(m,S,A,"\u227D","\\succcurlyeq",!0);d(m,S,A,"\u22DF","\\curlyeqsucc",!0);d(m,S,A,"\u227F","\\succsim",!0);d(m,S,A,"\u2AB8","\\succapprox",!0);d(m,S,A,"\u22B3","\\vartriangleright");d(m,S,A,"\u22B5","\\trianglerighteq");d(m,S,A,"\u22A9","\\Vdash",!0);d(m,S,A,"\u2223","\\shortmid");d(m,S,A,"\u2225","\\shortparallel");d(m,S,A,"\u226C","\\between",!0);d(m,S,A,"\u22D4","\\pitchfork",!0);d(m,S,A,"\u221D","\\varpropto");d(m,S,A,"\u25C0","\\blacktriangleleft");d(m,S,A,"\u2234","\\therefore",!0);d(m,S,A,"\u220D","\\backepsilon");d(m,S,A,"\u25B6","\\blacktriangleright");d(m,S,A,"\u2235","\\because",!0);d(m,S,A,"\u22D8","\\llless");d(m,S,A,"\u22D9","\\gggtr");d(m,S,de,"\u22B2","\\lhd");d(m,S,de,"\u22B3","\\rhd");d(m,S,A,"\u2242","\\eqsim",!0);d(m,w,A,"\u22C8","\\Join");d(m,S,A,"\u2251","\\Doteq",!0);d(m,S,de,"\u2214","\\dotplus",!0);d(m,S,de,"\u2216","\\smallsetminus");d(m,S,de,"\u22D2","\\Cap",!0);d(m,S,de,"\u22D3","\\Cup",!0);d(m,S,de,"\u2A5E","\\doublebarwedge",!0);d(m,S,de,"\u229F","\\boxminus",!0);d(m,S,de,"\u229E","\\boxplus",!0);d(m,S,de,"\u22C7","\\divideontimes",!0);d(m,S,de,"\u22C9","\\ltimes",!0);d(m,S,de,"\u22CA","\\rtimes",!0);d(m,S,de,"\u22CB","\\leftthreetimes",!0);d(m,S,de,"\u22CC","\\rightthreetimes",!0);d(m,S,de,"\u22CF","\\curlywedge",!0);d(m,S,de,"\u22CE","\\curlyvee",!0);d(m,S,de,"\u229D","\\circleddash",!0);d(m,S,de,"\u229B","\\circledast",!0);d(m,S,de,"\u22C5","\\centerdot");d(m,S,de,"\u22BA","\\intercal",!0);d(m,S,de,"\u22D2","\\doublecap");d(m,S,de,"\u22D3","\\doublecup");d(m,S,de,"\u22A0","\\boxtimes",!0);d(m,S,A,"\u21E2","\\dashrightarrow",!0);d(m,S,A,"\u21E0","\\dashleftarrow",!0);d(m,S,A,"\u21C7","\\leftleftarrows",!0);d(m,S,A,"\u21C6","\\leftrightarrows",!0);d(m,S,A,"\u21DA","\\Lleftarrow",!0);d(m,S,A,"\u219E","\\twoheadleftarrow",!0);d(m,S,A,"\u21A2","\\leftarrowtail",!0);d(m,S,A,"\u21AB","\\looparrowleft",!0);d(m,S,A,"\u21CB","\\leftrightharpoons",!0);d(m,S,A,"\u21B6","\\curvearrowleft",!0);d(m,S,A,"\u21BA","\\circlearrowleft",!0);d(m,S,A,"\u21B0","\\Lsh",!0);d(m,S,A,"\u21C8","\\upuparrows",!0);d(m,S,A,"\u21BF","\\upharpoonleft",!0);d(m,S,A,"\u21C3","\\downharpoonleft",!0);d(m,w,A,"\u22B6","\\origof",!0);d(m,w,A,"\u22B7","\\imageof",!0);d(m,S,A,"\u22B8","\\multimap",!0);d(m,S,A,"\u21AD","\\leftrightsquigarrow",!0);d(m,S,A,"\u21C9","\\rightrightarrows",!0);d(m,S,A,"\u21C4","\\rightleftarrows",!0);d(m,S,A,"\u21A0","\\twoheadrightarrow",!0);d(m,S,A,"\u21A3","\\rightarrowtail",!0);d(m,S,A,"\u21AC","\\looparrowright",!0);d(m,S,A,"\u21B7","\\curvearrowright",!0);d(m,S,A,"\u21BB","\\circlearrowright",!0);d(m,S,A,"\u21B1","\\Rsh",!0);d(m,S,A,"\u21CA","\\downdownarrows",!0);d(m,S,A,"\u21BE","\\upharpoonright",!0);d(m,S,A,"\u21C2","\\downharpoonright",!0);d(m,S,A,"\u21DD","\\rightsquigarrow",!0);d(m,S,A,"\u21DD","\\leadsto");d(m,S,A,"\u21DB","\\Rrightarrow",!0);d(m,S,A,"\u21BE","\\restriction");d(m,w,E,"\u2018","`");d(m,w,E,"$","\\$");d(G,w,E,"$","\\$");d(G,w,E,"$","\\textdollar");d(m,w,E,"%","\\%");d(G,w,E,"%","\\%");d(m,w,E,"_","\\_");d(G,w,E,"_","\\_");d(G,w,E,"_","\\textunderscore");d(m,w,E,"\u2220","\\angle",!0);d(m,w,E,"\u221E","\\infty",!0);d(m,w,E,"\u2032","\\prime");d(m,w,E,"\u25B3","\\triangle");d(m,w,E,"\u0393","\\Gamma",!0);d(m,w,E,"\u0394","\\Delta",!0);d(m,w,E,"\u0398","\\Theta",!0);d(m,w,E,"\u039B","\\Lambda",!0);d(m,w,E,"\u039E","\\Xi",!0);d(m,w,E,"\u03A0","\\Pi",!0);d(m,w,E,"\u03A3","\\Sigma",!0);d(m,w,E,"\u03A5","\\Upsilon",!0);d(m,w,E,"\u03A6","\\Phi",!0);d(m,w,E,"\u03A8","\\Psi",!0);d(m,w,E,"\u03A9","\\Omega",!0);d(m,w,E,"A","\u0391");d(m,w,E,"B","\u0392");d(m,w,E,"E","\u0395");d(m,w,E,"Z","\u0396");d(m,w,E,"H","\u0397");d(m,w,E,"I","\u0399");d(m,w,E,"K","\u039A");d(m,w,E,"M","\u039C");d(m,w,E,"N","\u039D");d(m,w,E,"O","\u039F");d(m,w,E,"P","\u03A1");d(m,w,E,"T","\u03A4");d(m,w,E,"X","\u03A7");d(m,w,E,"\xAC","\\neg",!0);d(m,w,E,"\xAC","\\lnot");d(m,w,E,"\u22A4","\\top");d(m,w,E,"\u22A5","\\bot");d(m,w,E,"\u2205","\\emptyset");d(m,S,E,"\u2205","\\varnothing");d(m,w,be,"\u03B1","\\alpha",!0);d(m,w,be,"\u03B2","\\beta",!0);d(m,w,be,"\u03B3","\\gamma",!0);d(m,w,be,"\u03B4","\\delta",!0);d(m,w,be,"\u03F5","\\epsilon",!0);d(m,w,be,"\u03B6","\\zeta",!0);d(m,w,be,"\u03B7","\\eta",!0);d(m,w,be,"\u03B8","\\theta",!0);d(m,w,be,"\u03B9","\\iota",!0);d(m,w,be,"\u03BA","\\kappa",!0);d(m,w,be,"\u03BB","\\lambda",!0);d(m,w,be,"\u03BC","\\mu",!0);d(m,w,be,"\u03BD","\\nu",!0);d(m,w,be,"\u03BE","\\xi",!0);d(m,w,be,"\u03BF","\\omicron",!0);d(m,w,be,"\u03C0","\\pi",!0);d(m,w,be,"\u03C1","\\rho",!0);d(m,w,be,"\u03C3","\\sigma",!0);d(m,w,be,"\u03C4","\\tau",!0);d(m,w,be,"\u03C5","\\upsilon",!0);d(m,w,be,"\u03D5","\\phi",!0);d(m,w,be,"\u03C7","\\chi",!0);d(m,w,be,"\u03C8","\\psi",!0);d(m,w,be,"\u03C9","\\omega",!0);d(m,w,be,"\u03B5","\\varepsilon",!0);d(m,w,be,"\u03D1","\\vartheta",!0);d(m,w,be,"\u03D6","\\varpi",!0);d(m,w,be,"\u03F1","\\varrho",!0);d(m,w,be,"\u03C2","\\varsigma",!0);d(m,w,be,"\u03C6","\\varphi",!0);d(m,w,de,"\u2217","*",!0);d(m,w,de,"+","+");d(m,w,de,"\u2212","-",!0);d(m,w,de,"\u22C5","\\cdot",!0);d(m,w,de,"\u2218","\\circ",!0);d(m,w,de,"\xF7","\\div",!0);d(m,w,de,"\xB1","\\pm",!0);d(m,w,de,"\xD7","\\times",!0);d(m,w,de,"\u2229","\\cap",!0);d(m,w,de,"\u222A","\\cup",!0);d(m,w,de,"\u2216","\\setminus",!0);d(m,w,de,"\u2227","\\land");d(m,w,de,"\u2228","\\lor");d(m,w,de,"\u2227","\\wedge",!0);d(m,w,de,"\u2228","\\vee",!0);d(m,w,E,"\u221A","\\surd");d(m,w,Lt,"\u27E8","\\langle",!0);d(m,w,Lt,"\u2223","\\lvert");d(m,w,Lt,"\u2225","\\lVert");d(m,w,Mt,"?","?");d(m,w,Mt,"!","!");d(m,w,Mt,"\u27E9","\\rangle",!0);d(m,w,Mt,"\u2223","\\rvert");d(m,w,Mt,"\u2225","\\rVert");d(m,w,A,"=","=");d(m,w,A,":",":");d(m,w,A,"\u2248","\\approx",!0);d(m,w,A,"\u2245","\\cong",!0);d(m,w,A,"\u2265","\\ge");d(m,w,A,"\u2265","\\geq",!0);d(m,w,A,"\u2190","\\gets");d(m,w,A,">","\\gt",!0);d(m,w,A,"\u2208","\\in",!0);d(m,w,A,"\uE020","\\@not");d(m,w,A,"\u2282","\\subset",!0);d(m,w,A,"\u2283","\\supset",!0);d(m,w,A,"\u2286","\\subseteq",!0);d(m,w,A,"\u2287","\\supseteq",!0);d(m,S,A,"\u2288","\\nsubseteq",!0);d(m,S,A,"\u2289","\\nsupseteq",!0);d(m,w,A,"\u22A8","\\models");d(m,w,A,"\u2190","\\leftarrow",!0);d(m,w,A,"\u2264","\\le");d(m,w,A,"\u2264","\\leq",!0);d(m,w,A,"<","\\lt",!0);d(m,w,A,"\u2192","\\rightarrow",!0);d(m,w,A,"\u2192","\\to");d(m,S,A,"\u2271","\\ngeq",!0);d(m,S,A,"\u2270","\\nleq",!0);d(m,w,Ln,"\xA0","\\ ");d(m,w,Ln,"\xA0","\\space");d(m,w,Ln,"\xA0","\\nobreakspace");d(G,w,Ln,"\xA0","\\ ");d(G,w,Ln,"\xA0"," ");d(G,w,Ln,"\xA0","\\space");d(G,w,Ln,"\xA0","\\nobreakspace");d(m,w,Ln,null,"\\nobreak");d(m,w,Ln,null,"\\allowbreak");d(m,w,kr,",",",");d(m,w,kr,";",";");d(m,S,de,"\u22BC","\\barwedge",!0);d(m,S,de,"\u22BB","\\veebar",!0);d(m,w,de,"\u2299","\\odot",!0);d(m,w,de,"\u2295","\\oplus",!0);d(m,w,de,"\u2297","\\otimes",!0);d(m,w,E,"\u2202","\\partial",!0);d(m,w,de,"\u2298","\\oslash",!0);d(m,S,de,"\u229A","\\circledcirc",!0);d(m,S,de,"\u22A1","\\boxdot",!0);d(m,w,de,"\u25B3","\\bigtriangleup");d(m,w,de,"\u25BD","\\bigtriangledown");d(m,w,de,"\u2020","\\dagger");d(m,w,de,"\u22C4","\\diamond");d(m,w,de,"\u22C6","\\star");d(m,w,de,"\u25C3","\\triangleleft");d(m,w,de,"\u25B9","\\triangleright");d(m,w,Lt,"{","\\{");d(G,w,E,"{","\\{");d(G,w,E,"{","\\textbraceleft");d(m,w,Mt,"}","\\}");d(G,w,E,"}","\\}");d(G,w,E,"}","\\textbraceright");d(m,w,Lt,"{","\\lbrace");d(m,w,Mt,"}","\\rbrace");d(m,w,Lt,"[","\\lbrack",!0);d(G,w,E,"[","\\lbrack",!0);d(m,w,Mt,"]","\\rbrack",!0);d(G,w,E,"]","\\rbrack",!0);d(m,w,Lt,"(","\\lparen",!0);d(m,w,Mt,")","\\rparen",!0);d(G,w,E,"<","\\textless",!0);d(G,w,E,">","\\textgreater",!0);d(m,w,Lt,"\u230A","\\lfloor",!0);d(m,w,Mt,"\u230B","\\rfloor",!0);d(m,w,Lt,"\u2308","\\lceil",!0);d(m,w,Mt,"\u2309","\\rceil",!0);d(m,w,E,"\\","\\backslash");d(m,w,E,"\u2223","|");d(m,w,E,"\u2223","\\vert");d(G,w,E,"|","\\textbar",!0);d(m,w,E,"\u2225","\\|");d(m,w,E,"\u2225","\\Vert");d(G,w,E,"\u2225","\\textbardbl");d(G,w,E,"~","\\textasciitilde");d(G,w,E,"\\","\\textbackslash");d(G,w,E,"^","\\textasciicircum");d(m,w,A,"\u2191","\\uparrow",!0);d(m,w,A,"\u21D1","\\Uparrow",!0);d(m,w,A,"\u2193","\\downarrow",!0);d(m,w,A,"\u21D3","\\Downarrow",!0);d(m,w,A,"\u2195","\\updownarrow",!0);d(m,w,A,"\u21D5","\\Updownarrow",!0);d(m,w,it,"\u2210","\\coprod");d(m,w,it,"\u22C1","\\bigvee");d(m,w,it,"\u22C0","\\bigwedge");d(m,w,it,"\u2A04","\\biguplus");d(m,w,it,"\u22C2","\\bigcap");d(m,w,it,"\u22C3","\\bigcup");d(m,w,it,"\u222B","\\int");d(m,w,it,"\u222B","\\intop");d(m,w,it,"\u222C","\\iint");d(m,w,it,"\u222D","\\iiint");d(m,w,it,"\u220F","\\prod");d(m,w,it,"\u2211","\\sum");d(m,w,it,"\u2A02","\\bigotimes");d(m,w,it,"\u2A01","\\bigoplus");d(m,w,it,"\u2A00","\\bigodot");d(m,w,it,"\u222E","\\oint");d(m,w,it,"\u222F","\\oiint");d(m,w,it,"\u2230","\\oiiint");d(m,w,it,"\u2A06","\\bigsqcup");d(m,w,it,"\u222B","\\smallint");d(G,w,Gs,"\u2026","\\textellipsis");d(m,w,Gs,"\u2026","\\mathellipsis");d(G,w,Gs,"\u2026","\\ldots",!0);d(m,w,Gs,"\u2026","\\ldots",!0);d(m,w,Gs,"\u22EF","\\@cdots",!0);d(m,w,Gs,"\u22F1","\\ddots",!0);d(m,w,E,"\u22EE","\\varvdots");d(G,w,E,"\u22EE","\\varvdots");d(m,w,Ue,"\u02CA","\\acute");d(m,w,Ue,"\u02CB","\\grave");d(m,w,Ue,"\xA8","\\ddot");d(m,w,Ue,"~","\\tilde");d(m,w,Ue,"\u02C9","\\bar");d(m,w,Ue,"\u02D8","\\breve");d(m,w,Ue,"\u02C7","\\check");d(m,w,Ue,"^","\\hat");d(m,w,Ue,"\u20D7","\\vec");d(m,w,Ue,"\u02D9","\\dot");d(m,w,Ue,"\u02DA","\\mathring");d(m,w,be,"\uE131","\\@imath");d(m,w,be,"\uE237","\\@jmath");d(m,w,E,"\u0131","\u0131");d(m,w,E,"\u0237","\u0237");d(G,w,E,"\u0131","\\i",!0);d(G,w,E,"\u0237","\\j",!0);d(G,w,E,"\xDF","\\ss",!0);d(G,w,E,"\xE6","\\ae",!0);d(G,w,E,"\u0153","\\oe",!0);d(G,w,E,"\xF8","\\o",!0);d(G,w,E,"\xC6","\\AE",!0);d(G,w,E,"\u0152","\\OE",!0);d(G,w,E,"\xD8","\\O",!0);d(G,w,Ue,"\u02CA","\\'");d(G,w,Ue,"\u02CB","\\`");d(G,w,Ue,"\u02C6","\\^");d(G,w,Ue,"\u02DC","\\~");d(G,w,Ue,"\u02C9","\\=");d(G,w,Ue,"\u02D8","\\u");d(G,w,Ue,"\u02D9","\\.");d(G,w,Ue,"\xB8","\\c");d(G,w,Ue,"\u02DA","\\r");d(G,w,Ue,"\u02C7","\\v");d(G,w,Ue,"\xA8",'\\"');d(G,w,Ue,"\u02DD","\\H");d(G,w,Ue,"\u25EF","\\textcircled");var Qc={"--":!0,"---":!0,"``":!0,"''":!0};d(G,w,E,"\u2013","--",!0);d(G,w,E,"\u2013","\\textendash");d(G,w,E,"\u2014","---",!0);d(G,w,E,"\u2014","\\textemdash");d(G,w,E,"\u2018","`",!0);d(G,w,E,"\u2018","\\textquoteleft");d(G,w,E,"\u2019","'",!0);d(G,w,E,"\u2019","\\textquoteright");d(G,w,E,"\u201C","``",!0);d(G,w,E,"\u201C","\\textquotedblleft");d(G,w,E,"\u201D","''",!0);d(G,w,E,"\u201D","\\textquotedblright");d(m,w,E,"\xB0","\\degree",!0);d(G,w,E,"\xB0","\\degree");d(G,w,E,"\xB0","\\textdegree",!0);d(m,w,E,"\xA3","\\pounds");d(m,w,E,"\xA3","\\mathsterling",!0);d(G,w,E,"\xA3","\\pounds");d(G,w,E,"\xA3","\\textsterling",!0);d(m,S,E,"\u2720","\\maltese");d(G,S,E,"\u2720","\\maltese");var uc='0123456789/@."';for(ar=0;ar<uc.length;ar++)Bo=uc.charAt(ar),d(m,w,E,Bo,Bo);var Bo,ar,pc='0123456789!@*()-=+";:?/.,';for(rr=0;rr<pc.length;rr++)Lo=pc.charAt(rr),d(G,w,E,Lo,Lo);var Lo,rr,wr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";for(or=0;or<wr.length;or++)ya=wr.charAt(or),d(m,w,be,ya,ya),d(G,w,E,ya,ya);var ya,or;d(m,S,E,"C","\u2102");d(G,S,E,"C","\u2102");d(m,S,E,"H","\u210D");d(G,S,E,"H","\u210D");d(m,S,E,"N","\u2115");d(G,S,E,"N","\u2115");d(m,S,E,"P","\u2119");d(G,S,E,"P","\u2119");d(m,S,E,"Q","\u211A");d(G,S,E,"Q","\u211A");d(m,S,E,"R","\u211D");d(G,S,E,"R","\u211D");d(m,S,E,"Z","\u2124");d(G,S,E,"Z","\u2124");d(m,w,be,"h","\u210E");d(G,w,be,"h","\u210E");var Te="";for(Tt=0;Tt<wr.length;Tt++)Qe=wr.charAt(Tt),Te=String.fromCharCode(55349,56320+Tt),d(m,w,be,Qe,Te),d(G,w,E,Qe,Te),Te=String.fromCharCode(55349,56372+Tt),d(m,w,be,Qe,Te),d(G,w,E,Qe,Te),Te=String.fromCharCode(55349,56424+Tt),d(m,w,be,Qe,Te),d(G,w,E,Qe,Te),Te=String.fromCharCode(55349,56580+Tt),d(m,w,be,Qe,Te),d(G,w,E,Qe,Te),Te=String.fromCharCode(55349,56684+Tt),d(m,w,be,Qe,Te),d(G,w,E,Qe,Te),Te=String.fromCharCode(55349,56736+Tt),d(m,w,be,Qe,Te),d(G,w,E,Qe,Te),Te=String.fromCharCode(55349,56788+Tt),d(m,w,be,Qe,Te),d(G,w,E,Qe,Te),Te=String.fromCharCode(55349,56840+Tt),d(m,w,be,Qe,Te),d(G,w,E,Qe,Te),Te=String.fromCharCode(55349,56944+Tt),d(m,w,be,Qe,Te),d(G,w,E,Qe,Te),Tt<26&&(Te=String.fromCharCode(55349,56632+Tt),d(m,w,be,Qe,Te),d(G,w,E,Qe,Te),Te=String.fromCharCode(55349,56476+Tt),d(m,w,be,Qe,Te),d(G,w,E,Qe,Te));var Qe,Tt;Te="\u{1D55C}";d(m,w,be,"k",Te);d(G,w,E,"k",Te);for(Jn=0;Jn<10;Jn++)In=Jn.toString(),Te=String.fromCharCode(55349,57294+Jn),d(m,w,be,In,Te),d(G,w,E,In,Te),Te=String.fromCharCode(55349,57314+Jn),d(m,w,be,In,Te),d(G,w,E,In,Te),Te=String.fromCharCode(55349,57324+Jn),d(m,w,be,In,Te),d(G,w,E,In,Te),Te=String.fromCharCode(55349,57334+Jn),d(m,w,be,In,Te),d(G,w,E,In,Te);var In,Jn,Jo="\xD0\xDE\xFE";for(ir=0;ir<Jo.length;ir++)ba=Jo.charAt(ir),d(m,w,be,ba,ba),d(G,w,E,ba,ba);var ba,ir,lr=[["mathbf","textbf","Main-Bold"],["mathbf","textbf","Main-Bold"],["mathnormal","textit","Math-Italic"],["mathnormal","textit","Math-Italic"],["boldsymbol","boldsymbol","Main-BoldItalic"],["boldsymbol","boldsymbol","Main-BoldItalic"],["mathscr","textscr","Script-Regular"],["","",""],["","",""],["","",""],["mathfrak","textfrak","Fraktur-Regular"],["mathfrak","textfrak","Fraktur-Regular"],["mathbb","textbb","AMS-Regular"],["mathbb","textbb","AMS-Regular"],["mathboldfrak","textboldfrak","Fraktur-Regular"],["mathboldfrak","textboldfrak","Fraktur-Regular"],["mathsf","textsf","SansSerif-Regular"],["mathsf","textsf","SansSerif-Regular"],["mathboldsf","textboldsf","SansSerif-Bold"],["mathboldsf","textboldsf","SansSerif-Bold"],["mathitsf","textitsf","SansSerif-Italic"],["mathitsf","textitsf","SansSerif-Italic"],["","",""],["","",""],["mathtt","texttt","Typewriter-Regular"],["mathtt","texttt","Typewriter-Regular"]],mc=[["mathbf","textbf","Main-Bold"],["","",""],["mathsf","textsf","SansSerif-Regular"],["mathboldsf","textboldsf","SansSerif-Bold"],["mathtt","texttt","Typewriter-Regular"]],Ku=function(e,t){var n=e.charCodeAt(0),s=e.charCodeAt(1),a=(n-55296)*1024+(s-56320)+65536,r=t==="math"?0:1;if(119808<=a&&a<120484){var o=Math.floor((a-119808)/26);return[lr[o][2],lr[o][r]]}else if(120782<=a&&a<=120831){var i=Math.floor((a-120782)/10);return[mc[i][2],mc[i][r]]}else{if(a===120485||a===120486)return[lr[0][2],lr[0][r]];if(120486<a&&a<120782)return["",""];throw new X("Unsupported character: "+e)}},xr=function(e,t,n){return Ye[n][e]&&Ye[n][e].replace&&(e=Ye[n][e].replace),{value:e,metrics:ri(e,t,n)}},an=function(e,t,n,s,a){var r=xr(e,t,n),o=r.metrics;e=r.value;var i;if(o){var h=o.italic;(n==="text"||s&&s.font==="mathit")&&(h=0),i=new Kt(e,o.height,o.depth,h,o.skew,o.width,a)}else typeof console<"u"&&console.warn("No character metrics "+("for '"+e+"' in style '"+t+"' and mode '"+n+"'")),i=new Kt(e,0,0,0,0,0,a);if(s){i.maxFontSize=s.sizeMultiplier,s.style.isTight()&&i.classes.push("mtight");var l=s.getColor();l&&(i.style.color=l)}return i},Ju=function(e,t,n,s){return s===void 0&&(s=[]),n.font==="boldsymbol"&&xr(e,"Main-Bold",t).metrics?an(e,"Main-Bold",t,n,s.concat(["mathbf"])):e==="\\"||Ye[t][e].font==="main"?an(e,"Main-Regular",t,n,s):an(e,"AMS-Regular",t,n,s.concat(["amsrm"]))},Xu=function(e,t,n,s,a){return a!=="textord"&&xr(e,"Math-BoldItalic",t).metrics?{fontName:"Math-BoldItalic",fontClass:"boldsymbol"}:{fontName:"Main-Bold",fontClass:"mathbf"}},Zu=function(e,t,n){var s=e.mode,a=e.text,r=["mord"],o=s==="math"||s==="text"&&t.font,i=o?t.font:t.fontFamily,h="",l="";if(a.charCodeAt(0)===55349&&([h,l]=Ku(a,s)),h.length>0)return an(a,h,s,t,r.concat(l));if(i){var u,p;if(i==="boldsymbol"){var c=Xu(a,s,t,r,n);u=c.fontName,p=[c.fontClass]}else o?(u=Xc[i].fontName,p=[i]):(u=cr(i,t.fontWeight,t.fontShape),p=[i,t.fontWeight,t.fontShape]);if(xr(a,u,s).metrics)return an(a,u,s,t,r.concat(p));if(Qc.hasOwnProperty(a)&&u.slice(0,10)==="Typewriter"){for(var f=[],g=0;g<a.length;g++)f.push(an(a[g],u,s,t,r.concat(p)));return Jc(f)}}if(n==="mathord")return an(a,"Math-Italic",s,t,r.concat(["mathnormal"]));if(n==="textord"){var b=Ye[s][a]&&Ye[s][a].font;if(b==="ams"){var x=cr("amsrm",t.fontWeight,t.fontShape);return an(a,x,s,t,r.concat("amsrm",t.fontWeight,t.fontShape))}else if(b==="main"||!b){var T=cr("textrm",t.fontWeight,t.fontShape);return an(a,T,s,t,r.concat(t.fontWeight,t.fontShape))}else{var y=cr(b,t.fontWeight,t.fontShape);return an(a,y,s,t,r.concat(y,t.fontWeight,t.fontShape))}}else throw new Error("unexpected type: "+n+" in makeOrd")},e0=(e,t)=>{if(Zn(e.classes)!==Zn(t.classes)||e.skew!==t.skew||e.maxFontSize!==t.maxFontSize)return!1;if(e.classes.length===1){var n=e.classes[0];if(n==="mbin"||n==="mord")return!1}for(var s in e.style)if(e.style.hasOwnProperty(s)&&e.style[s]!==t.style[s])return!1;for(var a in t.style)if(t.style.hasOwnProperty(a)&&e.style[a]!==t.style[a])return!1;return!0},t0=e=>{for(var t=0;t<e.length-1;t++){var n=e[t],s=e[t+1];n instanceof Kt&&s instanceof Kt&&e0(n,s)&&(n.text+=s.text,n.height=Math.max(n.height,s.height),n.depth=Math.max(n.depth,s.depth),n.italic=s.italic,e.splice(t+1,1),t--)}return e},ii=function(e){for(var t=0,n=0,s=0,a=0;a<e.children.length;a++){var r=e.children[a];r.height>t&&(t=r.height),r.depth>n&&(n=r.depth),r.maxFontSize>s&&(s=r.maxFontSize)}e.height=t,e.depth=n,e.maxFontSize=s},_t=function(e,t,n,s){var a=new Sa(e,t,n,s);return ii(a),a},Kc=(e,t,n,s)=>new Sa(e,t,n,s),n0=function(e,t,n){var s=_t([e],[],t);return s.height=Math.max(n||t.fontMetrics().defaultRuleThickness,t.minRuleThickness),s.style.borderBottomWidth=se(s.height),s.maxFontSize=1,s},s0=function(e,t,n,s){var a=new oi(e,t,n,s);return ii(a),a},Jc=function(e){var t=new Ta(e);return ii(t),t},a0=function(e,t){return e instanceof Ta?_t([],[e],t):e},r0=function(e){if(e.positionType==="individualShift"){for(var t=e.children,n=[t[0]],s=-t[0].shift-t[0].elem.depth,a=s,r=1;r<t.length;r++){var o=-t[r].shift-a-t[r].elem.depth,i=o-(t[r-1].elem.height+t[r-1].elem.depth);a=a+o,n.push({type:"kern",size:i}),n.push(t[r])}return{children:n,depth:s}}var h;if(e.positionType==="top"){for(var l=e.positionData,u=0;u<e.children.length;u++){var p=e.children[u];l-=p.type==="kern"?p.size:p.elem.height+p.elem.depth}h=l}else if(e.positionType==="bottom")h=-e.positionData;else{var c=e.children[0];if(c.type!=="elem")throw new Error('First child must have type "elem".');if(e.positionType==="shift")h=-c.elem.depth-e.positionData;else if(e.positionType==="firstBaseline")h=-c.elem.depth;else throw new Error("Invalid positionType "+e.positionType+".")}return{children:e.children,depth:h}},o0=function(e,t){for(var{children:n,depth:s}=r0(e),a=0,r=0;r<n.length;r++){var o=n[r];if(o.type==="elem"){var i=o.elem;a=Math.max(a,i.maxFontSize,i.height)}}a+=2;var h=_t(["pstrut"],[]);h.style.height=se(a);for(var l=[],u=s,p=s,c=s,f=0;f<n.length;f++){var g=n[f];if(g.type==="kern")c+=g.size;else{var b=g.elem,x=g.wrapperClasses||[],T=g.wrapperStyle||{},y=_t(x,[h,b],void 0,T);y.style.top=se(-a-c-b.depth),g.marginLeft&&(y.style.marginLeft=g.marginLeft),g.marginRight&&(y.style.marginRight=g.marginRight),l.push(y),c+=b.height+b.depth}u=Math.min(u,c),p=Math.max(p,c)}var _=_t(["vlist"],l);_.style.height=se(p);var B;if(u<0){var z=_t([],[]),q=_t(["vlist"],[z]);q.style.height=se(-u);var D=_t(["vlist-s"],[new Kt("\u200B")]);B=[_t(["vlist-r"],[_,D]),_t(["vlist-r"],[q])]}else B=[_t(["vlist-r"],[_])];var N=_t(["vlist-t"],B);return B.length===2&&N.classes.push("vlist-t2"),N.height=p,N.depth=-u,N},i0=(e,t)=>{var n=_t(["mspace"],[],t),s=Je(e,t);return n.style.marginRight=se(s),n},cr=function(e,t,n){var s="";switch(e){case"amsrm":s="AMS";break;case"textrm":s="Main";break;case"textsf":s="SansSerif";break;case"texttt":s="Typewriter";break;default:s=e}var a;return t==="textbf"&&n==="textit"?a="BoldItalic":t==="textbf"?a="Bold":t==="textit"?a="Italic":a="Regular",s+"-"+a},Xc={mathbf:{variant:"bold",fontName:"Main-Bold"},mathrm:{variant:"normal",fontName:"Main-Regular"},textit:{variant:"italic",fontName:"Main-Italic"},mathit:{variant:"italic",fontName:"Main-Italic"},mathnormal:{variant:"italic",fontName:"Math-Italic"},mathsfit:{variant:"sans-serif-italic",fontName:"SansSerif-Italic"},mathbb:{variant:"double-struck",fontName:"AMS-Regular"},mathcal:{variant:"script",fontName:"Caligraphic-Regular"},mathfrak:{variant:"fraktur",fontName:"Fraktur-Regular"},mathscr:{variant:"script",fontName:"Script-Regular"},mathsf:{variant:"sans-serif",fontName:"SansSerif-Regular"},mathtt:{variant:"monospace",fontName:"Typewriter-Regular"}},Zc={vec:["vec",.471,.714],oiintSize1:["oiintSize1",.957,.499],oiintSize2:["oiintSize2",1.472,.659],oiiintSize1:["oiiintSize1",1.304,.499],oiiintSize2:["oiiintSize2",1.98,.659]},l0=function(e,t){var[n,s,a]=Zc[e],r=new es(n),o=new Pn([r],{width:se(s),height:se(a),style:"width:"+se(s),viewBox:"0 0 "+1e3*s+" "+1e3*a,preserveAspectRatio:"xMinYMin"}),i=Kc(["overlay"],[o],t);return i.height=a,i.style.height=se(a),i.style.width=se(s),i},j={fontMap:Xc,makeSymbol:an,mathsym:Ju,makeSpan:_t,makeSvgSpan:Kc,makeLineSpan:n0,makeAnchor:s0,makeFragment:Jc,wrapFragment:a0,makeVList:o0,makeOrd:Zu,makeGlue:i0,staticSvg:l0,svgData:Zc,tryCombineChars:t0},Ke={number:3,unit:"mu"},ys={number:4,unit:"mu"},Dn={number:5,unit:"mu"},c0={mord:{mop:Ke,mbin:ys,mrel:Dn,minner:Ke},mop:{mord:Ke,mop:Ke,mrel:Dn,minner:Ke},mbin:{mord:ys,mop:ys,mopen:ys,minner:ys},mrel:{mord:Dn,mop:Dn,mopen:Dn,minner:Dn},mopen:{},mclose:{mop:Ke,mbin:ys,mrel:Dn,minner:Ke},mpunct:{mord:Ke,mop:Ke,mrel:Dn,mopen:Ke,mclose:Ke,mpunct:Ke,minner:Ke},minner:{mord:Ke,mop:Ke,mbin:ys,mrel:Dn,mopen:Ke,mpunct:Ke,minner:Ke}},d0={mord:{mop:Ke},mop:{mord:Ke,mop:Ke},mbin:{},mrel:{},mopen:{},mclose:{mop:Ke},mpunct:{},minner:{mop:Ke}},ed={},yr={},br={};function le(e){for(var{type:t,names:n,props:s,handler:a,htmlBuilder:r,mathmlBuilder:o}=e,i={type:t,numArgs:s.numArgs,argTypes:s.argTypes,allowedInArgument:!!s.allowedInArgument,allowedInText:!!s.allowedInText,allowedInMath:s.allowedInMath===void 0?!0:s.allowedInMath,numOptionalArgs:s.numOptionalArgs||0,infix:!!s.infix,primitive:!!s.primitive,handler:a},h=0;h<n.length;++h)ed[n[h]]=i;t&&(r&&(yr[t]=r),o&&(br[t]=o))}function vs(e){var{type:t,htmlBuilder:n,mathmlBuilder:s}=e;le({type:t,names:[],props:{numArgs:0},handler(){throw new Error("Should never be called.")},htmlBuilder:n,mathmlBuilder:s})}var vr=function(e){return e.type==="ordgroup"&&e.body.length===1?e.body[0]:e},rt=function(e){return e.type==="ordgroup"?e.body:[e]},jn=j.makeSpan,h0=["leftmost","mbin","mopen","mrel","mop","mpunct"],u0=["rightmost","mrel","mclose","mpunct"],p0={display:ve.DISPLAY,text:ve.TEXT,script:ve.SCRIPT,scriptscript:ve.SCRIPTSCRIPT},m0={mord:"mord",mop:"mop",mbin:"mbin",mrel:"mrel",mopen:"mopen",mclose:"mclose",mpunct:"mpunct",minner:"minner"},pt=function(e,t,n,s){s===void 0&&(s=[null,null]);for(var a=[],r=0;r<e.length;r++){var o=je(e[r],t);if(o instanceof Ta){var i=o.children;a.push(...i)}else a.push(o)}if(j.tryCombineChars(a),!n)return a;var h=t;if(e.length===1){var l=e[0];l.type==="sizing"?h=t.havingSize(l.size):l.type==="styling"&&(h=t.havingStyle(p0[l.style]))}var u=jn([s[0]||"leftmost"],[],t),p=jn([s[1]||"rightmost"],[],t),c=n==="root";return fc(a,(f,g)=>{var b=g.classes[0],x=f.classes[0];b==="mbin"&&we.contains(u0,x)?g.classes[0]="mord":x==="mbin"&&we.contains(h0,b)&&(f.classes[0]="mord")},{node:u},p,c),fc(a,(f,g)=>{var b=Xo(g),x=Xo(f),T=b&&x?f.hasClass("mtight")?d0[b][x]:c0[b][x]:null;if(T)return j.makeGlue(T,h)},{node:u},p,c),a},fc=function e(t,n,s,a,r){a&&t.push(a);for(var o=0;o<t.length;o++){var i=t[o],h=td(i);if(h){e(h.children,n,s,null,r);continue}var l=!i.hasClass("mspace");if(l){var u=n(i,s.node);u&&(s.insertAfter?s.insertAfter(u):(t.unshift(u),o++))}l?s.node=i:r&&i.hasClass("newline")&&(s.node=jn(["leftmost"])),s.insertAfter=(p=>c=>{t.splice(p+1,0,c),o++})(o)}a&&t.pop()},td=function(e){return e instanceof Ta||e instanceof oi||e instanceof Sa&&e.hasClass("enclosing")?e:null},f0=function e(t,n){var s=td(t);if(s){var a=s.children;if(a.length){if(n==="right")return e(a[a.length-1],"right");if(n==="left")return e(a[0],"left")}}return t},Xo=function(e,t){return e?(t&&(e=f0(e,t)),m0[e.classes[0]]||null):null},$a=function(e,t){var n=["nulldelimiter"].concat(e.baseSizingClasses());return jn(t.concat(n))},je=function(e,t,n){if(!e)return jn();if(yr[e.type]){var s=yr[e.type](e,t);if(n&&t.size!==n.size){s=jn(t.sizingClasses(n),[s],t);var a=t.sizeMultiplier/n.sizeMultiplier;s.height*=a,s.depth*=a}return s}else throw new X("Got group of unknown type: '"+e.type+"'")};function dr(e,t){var n=jn(["base"],e,t),s=jn(["strut"]);return s.style.height=se(n.height+n.depth),n.depth&&(s.style.verticalAlign=se(-n.depth)),n.children.unshift(s),n}function Zo(e,t){var n=null;e.length===1&&e[0].type==="tag"&&(n=e[0].tag,e=e[0].body);var s=pt(e,t,"root"),a;s.length===2&&s[1].hasClass("tag")&&(a=s.pop());for(var r=[],o=[],i=0;i<s.length;i++)if(o.push(s[i]),s[i].hasClass("mbin")||s[i].hasClass("mrel")||s[i].hasClass("allowbreak")){for(var h=!1;i<s.length-1&&s[i+1].hasClass("mspace")&&!s[i+1].hasClass("newline");)i++,o.push(s[i]),s[i].hasClass("nobreak")&&(h=!0);h||(r.push(dr(o,t)),o=[])}else s[i].hasClass("newline")&&(o.pop(),o.length>0&&(r.push(dr(o,t)),o=[]),r.push(s[i]));o.length>0&&r.push(dr(o,t));var l;n?(l=dr(pt(n,t,!0)),l.classes=["tag"],r.push(l)):a&&r.push(a);var u=jn(["katex-html"],r);if(u.setAttribute("aria-hidden","true"),l){var p=l.children[0];p.style.height=se(u.height+u.depth),u.depth&&(p.style.verticalAlign=se(-u.depth))}return u}function nd(e){return new Ta(e)}var Bt=class{constructor(e,t,n){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=e,this.attributes={},this.children=t||[],this.classes=n||[]}setAttribute(e,t){this.attributes[e]=t}getAttribute(e){return this.attributes[e]}toNode(){var e=document.createElementNS("http://www.w3.org/1998/Math/MathML",this.type);for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&e.setAttribute(t,this.attributes[t]);this.classes.length>0&&(e.className=Zn(this.classes));for(var n=0;n<this.children.length;n++)if(this.children[n]instanceof pn&&this.children[n+1]instanceof pn){for(var s=this.children[n].toText()+this.children[++n].toText();this.children[n+1]instanceof pn;)s+=this.children[++n].toText();e.appendChild(new pn(s).toNode())}else e.appendChild(this.children[n].toNode());return e}toMarkup(){var e="<"+this.type;for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&(e+=" "+t+'="',e+=we.escape(this.attributes[t]),e+='"');this.classes.length>0&&(e+=' class ="'+we.escape(Zn(this.classes))+'"'),e+=">";for(var n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e+="</"+this.type+">",e}toText(){return this.children.map(e=>e.toText()).join("")}},pn=class{constructor(e){this.text=void 0,this.text=e}toNode(){return document.createTextNode(this.text)}toMarkup(){return we.escape(this.toText())}toText(){return this.text}},g0=class{constructor(e){this.width=void 0,this.character=void 0,this.width=e,e>=.05555&&e<=.05556?this.character="\u200A":e>=.1666&&e<=.1667?this.character="\u2009":e>=.2222&&e<=.2223?this.character="\u2005":e>=.2777&&e<=.2778?this.character="\u2005\u200A":e>=-.05556&&e<=-.05555?this.character="\u200A\u2063":e>=-.1667&&e<=-.1666?this.character="\u2009\u2063":e>=-.2223&&e<=-.2222?this.character="\u205F\u2063":e>=-.2778&&e<=-.2777?this.character="\u2005\u2063":this.character=null}toNode(){if(this.character)return document.createTextNode(this.character);var e=document.createElementNS("http://www.w3.org/1998/Math/MathML","mspace");return e.setAttribute("width",se(this.width)),e}toMarkup(){return this.character?"<mtext>"+this.character+"</mtext>":'<mspace width="'+se(this.width)+'"/>'}toText(){return this.character?this.character:" "}},J={MathNode:Bt,TextNode:pn,SpaceNode:g0,newDocumentFragment:nd},Jt=function(e,t,n){return Ye[t][e]&&Ye[t][e].replace&&e.charCodeAt(0)!==55349&&!(Qc.hasOwnProperty(e)&&n&&(n.fontFamily&&n.fontFamily.slice(4,6)==="tt"||n.font&&n.font.slice(4,6)==="tt"))&&(e=Ye[t][e].replace),new J.TextNode(e)},li=function(e){return e.length===1?e[0]:new J.MathNode("mrow",e)},ci=function(e,t){if(t.fontFamily==="texttt")return"monospace";if(t.fontFamily==="textsf")return t.fontShape==="textit"&&t.fontWeight==="textbf"?"sans-serif-bold-italic":t.fontShape==="textit"?"sans-serif-italic":t.fontWeight==="textbf"?"bold-sans-serif":"sans-serif";if(t.fontShape==="textit"&&t.fontWeight==="textbf")return"bold-italic";if(t.fontShape==="textit")return"italic";if(t.fontWeight==="textbf")return"bold";var n=t.font;if(!n||n==="mathnormal")return null;var s=e.mode;if(n==="mathit")return"italic";if(n==="boldsymbol")return e.type==="textord"?"bold":"bold-italic";if(n==="mathbf")return"bold";if(n==="mathbb")return"double-struck";if(n==="mathsfit")return"sans-serif-italic";if(n==="mathfrak")return"fraktur";if(n==="mathscr"||n==="mathcal")return"script";if(n==="mathsf")return"sans-serif";if(n==="mathtt")return"monospace";var a=e.text;if(we.contains(["\\imath","\\jmath"],a))return null;Ye[s][a]&&Ye[s][a].replace&&(a=Ye[s][a].replace);var r=j.fontMap[n].fontName;return ri(a,r,s)?j.fontMap[n].variant:null};function Oo(e){if(!e)return!1;if(e.type==="mi"&&e.children.length===1){var t=e.children[0];return t instanceof pn&&t.text==="."}else if(e.type==="mo"&&e.children.length===1&&e.getAttribute("separator")==="true"&&e.getAttribute("lspace")==="0em"&&e.getAttribute("rspace")==="0em"){var n=e.children[0];return n instanceof pn&&n.text===","}else return!1}var qt=function(e,t,n){if(e.length===1){var s=He(e[0],t);return n&&s instanceof Bt&&s.type==="mo"&&(s.setAttribute("lspace","0em"),s.setAttribute("rspace","0em")),[s]}for(var a=[],r,o=0;o<e.length;o++){var i=He(e[o],t);if(i instanceof Bt&&r instanceof Bt){if(i.type==="mtext"&&r.type==="mtext"&&i.getAttribute("mathvariant")===r.getAttribute("mathvariant")){r.children.push(...i.children);continue}else if(i.type==="mn"&&r.type==="mn"){r.children.push(...i.children);continue}else if(Oo(i)&&r.type==="mn"){r.children.push(...i.children);continue}else if(i.type==="mn"&&Oo(r))i.children=[...r.children,...i.children],a.pop();else if((i.type==="msup"||i.type==="msub")&&i.children.length>=1&&(r.type==="mn"||Oo(r))){var h=i.children[0];h instanceof Bt&&h.type==="mn"&&(h.children=[...r.children,...h.children],a.pop())}else if(r.type==="mi"&&r.children.length===1){var l=r.children[0];if(l instanceof pn&&l.text==="\u0338"&&(i.type==="mo"||i.type==="mi"||i.type==="mn")){var u=i.children[0];u instanceof pn&&u.text.length>0&&(u.text=u.text.slice(0,1)+"\u0338"+u.text.slice(1),a.pop())}}}a.push(i),r=i}return a},ts=function(e,t,n){return li(qt(e,t,n))},He=function(e,t){if(!e)return new J.MathNode("mrow");if(br[e.type]){var n=br[e.type](e,t);return n}else throw new X("Got group of unknown type: '"+e.type+"'")};function gc(e,t,n,s,a){var r=qt(e,n),o;r.length===1&&r[0]instanceof Bt&&we.contains(["mrow","mtable"],r[0].type)?o=r[0]:o=new J.MathNode("mrow",r);var i=new J.MathNode("annotation",[new J.TextNode(t)]);i.setAttribute("encoding","application/x-tex");var h=new J.MathNode("semantics",[o,i]),l=new J.MathNode("math",[h]);l.setAttribute("xmlns","http://www.w3.org/1998/Math/MathML"),s&&l.setAttribute("display","block");var u=a?"katex":"katex-mathml";return j.makeSpan([u],[l])}var sd=function(e){return new Wc({style:e.displayMode?ve.DISPLAY:ve.TEXT,maxSize:e.maxSize,minRuleThickness:e.minRuleThickness})},ad=function(e,t){if(t.displayMode){var n=["katex-display"];t.leqno&&n.push("leqno"),t.fleqn&&n.push("fleqn"),e=j.makeSpan(n,[e])}return e},w0=function(e,t,n){var s=sd(n),a;if(n.output==="mathml")return gc(e,t,s,n.displayMode,!0);if(n.output==="html"){var r=Zo(e,s);a=j.makeSpan(["katex"],[r])}else{var o=gc(e,t,s,n.displayMode,!1),i=Zo(e,s);a=j.makeSpan(["katex"],[o,i])}return ad(a,n)},y0=function(e,t,n){var s=sd(n),a=Zo(e,s),r=j.makeSpan(["katex"],[a]);return ad(r,n)},b0={widehat:"^",widecheck:"\u02C7",widetilde:"~",utilde:"~",overleftarrow:"\u2190",underleftarrow:"\u2190",xleftarrow:"\u2190",overrightarrow:"\u2192",underrightarrow:"\u2192",xrightarrow:"\u2192",underbrace:"\u23DF",overbrace:"\u23DE",overgroup:"\u23E0",undergroup:"\u23E1",overleftrightarrow:"\u2194",underleftrightarrow:"\u2194",xleftrightarrow:"\u2194",Overrightarrow:"\u21D2",xRightarrow:"\u21D2",overleftharpoon:"\u21BC",xleftharpoonup:"\u21BC",overrightharpoon:"\u21C0",xrightharpoonup:"\u21C0",xLeftarrow:"\u21D0",xLeftrightarrow:"\u21D4",xhookleftarrow:"\u21A9",xhookrightarrow:"\u21AA",xmapsto:"\u21A6",xrightharpoondown:"\u21C1",xleftharpoondown:"\u21BD",xrightleftharpoons:"\u21CC",xleftrightharpoons:"\u21CB",xtwoheadleftarrow:"\u219E",xtwoheadrightarrow:"\u21A0",xlongequal:"=",xtofrom:"\u21C4",xrightleftarrows:"\u21C4",xrightequilibrium:"\u21CC",xleftequilibrium:"\u21CB","\\cdrightarrow":"\u2192","\\cdleftarrow":"\u2190","\\cdlongequal":"="},v0=function(e){var t=new J.MathNode("mo",[new J.TextNode(b0[e.replace(/^\\/,"")])]);return t.setAttribute("stretchy","true"),t},k0={overrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],overleftarrow:[["leftarrow"],.888,522,"xMinYMin"],underrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],underleftarrow:[["leftarrow"],.888,522,"xMinYMin"],xrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],"\\cdrightarrow":[["rightarrow"],3,522,"xMaxYMin"],xleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],"\\cdleftarrow":[["leftarrow"],3,522,"xMinYMin"],Overrightarrow:[["doublerightarrow"],.888,560,"xMaxYMin"],xRightarrow:[["doublerightarrow"],1.526,560,"xMaxYMin"],xLeftarrow:[["doubleleftarrow"],1.526,560,"xMinYMin"],overleftharpoon:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoonup:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoondown:[["leftharpoondown"],.888,522,"xMinYMin"],overrightharpoon:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoonup:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoondown:[["rightharpoondown"],.888,522,"xMaxYMin"],xlongequal:[["longequal"],.888,334,"xMinYMin"],"\\cdlongequal":[["longequal"],3,334,"xMinYMin"],xtwoheadleftarrow:[["twoheadleftarrow"],.888,334,"xMinYMin"],xtwoheadrightarrow:[["twoheadrightarrow"],.888,334,"xMaxYMin"],overleftrightarrow:[["leftarrow","rightarrow"],.888,522],overbrace:[["leftbrace","midbrace","rightbrace"],1.6,548],underbrace:[["leftbraceunder","midbraceunder","rightbraceunder"],1.6,548],underleftrightarrow:[["leftarrow","rightarrow"],.888,522],xleftrightarrow:[["leftarrow","rightarrow"],1.75,522],xLeftrightarrow:[["doubleleftarrow","doublerightarrow"],1.75,560],xrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],xleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],xhookleftarrow:[["leftarrow","righthook"],1.08,522],xhookrightarrow:[["lefthook","rightarrow"],1.08,522],overlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],underlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],overgroup:[["leftgroup","rightgroup"],.888,342],undergroup:[["leftgroupunder","rightgroupunder"],.888,342],xmapsto:[["leftmapsto","rightarrow"],1.5,522],xtofrom:[["leftToFrom","rightToFrom"],1.75,528],xrightleftarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],xrightequilibrium:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],xleftequilibrium:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716]},x0=function(e){return e.type==="ordgroup"?e.body.length:1},$0=function(e,t){function n(){var o=4e5,i=e.label.slice(1);if(we.contains(["widehat","widecheck","widetilde","utilde"],i)){var h=e,l=x0(h.base),u,p,c;if(l>5)i==="widehat"||i==="widecheck"?(u=420,o=2364,c=.42,p=i+"4"):(u=312,o=2340,c=.34,p="tilde4");else{var f=[1,1,2,2,3,3][l];i==="widehat"||i==="widecheck"?(o=[0,1062,2364,2364,2364][f],u=[0,239,300,360,420][f],c=[0,.24,.3,.3,.36,.42][f],p=i+f):(o=[0,600,1033,2339,2340][f],u=[0,260,286,306,312][f],c=[0,.26,.286,.3,.306,.34][f],p="tilde"+f)}var g=new es(p),b=new Pn([g],{width:"100%",height:se(c),viewBox:"0 0 "+o+" "+u,preserveAspectRatio:"none"});return{span:j.makeSvgSpan([],[b],t),minWidth:0,height:c}}else{var x=[],T=k0[i],[y,_,B]=T,z=B/1e3,q=y.length,D,N;if(q===1){var ne=T[3];D=["hide-tail"],N=[ne]}else if(q===2)D=["halfarrow-left","halfarrow-right"],N=["xMinYMin","xMaxYMin"];else if(q===3)D=["brace-left","brace-center","brace-right"],N=["xMinYMin","xMidYMin","xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    `+q+" children.");for(var oe=0;oe<q;oe++){var L=new es(y[oe]),ee=new Pn([L],{width:"400em",height:se(z),viewBox:"0 0 "+o+" "+B,preserveAspectRatio:N[oe]+" slice"}),ie=j.makeSvgSpan([D[oe]],[ee],t);if(q===1)return{span:ie,minWidth:_,height:z};ie.style.height=se(z),x.push(ie)}return{span:j.makeSpan(["stretchy"],x,t),minWidth:_,height:z}}}var{span:s,minWidth:a,height:r}=n();return s.height=r,s.style.height=se(r),a>0&&(s.style.minWidth=se(a)),s},T0=function(e,t,n,s,a){var r,o=e.height+e.depth+n+s;if(/fbox|color|angl/.test(t)){if(r=j.makeSpan(["stretchy",t],[],a),t==="fbox"){var i=a.color&&a.getColor();i&&(r.style.borderColor=i)}}else{var h=[];/^[bx]cancel$/.test(t)&&h.push(new Ko({x1:"0",y1:"0",x2:"100%",y2:"100%","stroke-width":"0.046em"})),/^x?cancel$/.test(t)&&h.push(new Ko({x1:"0",y1:"100%",x2:"100%",y2:"0","stroke-width":"0.046em"}));var l=new Pn(h,{width:"100%",height:se(o)});r=j.makeSvgSpan([],[l],a)}return r.height=o,r.style.height=se(o),r},Bn={encloseSpan:T0,mathMLnode:v0,svgSpan:$0};function Me(e,t){if(!e||e.type!==t)throw new Error("Expected node of type "+t+", but got "+(e?"node of type "+e.type:String(e)));return e}function di(e){var t=$r(e);if(!t)throw new Error("Expected node of symbol group type, but got "+(e?"node of type "+e.type:String(e)));return t}function $r(e){return e&&(e.type==="atom"||Qu.hasOwnProperty(e.type))?e:null}var hi=(e,t)=>{var n,s,a;e&&e.type==="supsub"?(s=Me(e.base,"accent"),n=s.base,e.base=n,a=Uu(je(e,t)),e.base=s):(s=Me(e,"accent"),n=s.base);var r=je(n,t.havingCrampedStyle()),o=s.isShifty&&we.isCharacterBox(n),i=0;if(o){var h=we.getBaseElem(n),l=je(h,t.havingCrampedStyle());i=hc(l).skew}var u=s.label==="\\c",p=u?r.height+r.depth:Math.min(r.height,t.fontMetrics().xHeight),c;if(s.isStretchy)c=Bn.svgSpan(s,t),c=j.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:r},{type:"elem",elem:c,wrapperClasses:["svg-align"],wrapperStyle:i>0?{width:"calc(100% - "+se(2*i)+")",marginLeft:se(2*i)}:void 0}]},t);else{var f,g;s.label==="\\vec"?(f=j.staticSvg("vec",t),g=j.svgData.vec[1]):(f=j.makeOrd({mode:s.mode,text:s.label},t,"textord"),f=hc(f),f.italic=0,g=f.width,u&&(p+=f.depth)),c=j.makeSpan(["accent-body"],[f]);var b=s.label==="\\textcircled";b&&(c.classes.push("accent-full"),p=r.height);var x=i;b||(x-=g/2),c.style.left=se(x),s.label==="\\textcircled"&&(c.style.top=".2em"),c=j.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:r},{type:"kern",size:-p},{type:"elem",elem:c}]},t)}var T=j.makeSpan(["mord","accent"],[c],t);return a?(a.children[0]=T,a.height=Math.max(T.height,a.height),a.classes[0]="mord",a):T},rd=(e,t)=>{var n=e.isStretchy?Bn.mathMLnode(e.label):new J.MathNode("mo",[Jt(e.label,e.mode)]),s=new J.MathNode("mover",[He(e.base,t),n]);return s.setAttribute("accent","true"),s},S0=new RegExp(["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring"].map(e=>"\\"+e).join("|"));le({type:"accent",names:["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring","\\widecheck","\\widehat","\\widetilde","\\overrightarrow","\\overleftarrow","\\Overrightarrow","\\overleftrightarrow","\\overgroup","\\overlinesegment","\\overleftharpoon","\\overrightharpoon"],props:{numArgs:1},handler:(e,t)=>{var n=vr(t[0]),s=!S0.test(e.funcName),a=!s||e.funcName==="\\widehat"||e.funcName==="\\widetilde"||e.funcName==="\\widecheck";return{type:"accent",mode:e.parser.mode,label:e.funcName,isStretchy:s,isShifty:a,base:n}},htmlBuilder:hi,mathmlBuilder:rd});le({type:"accent",names:["\\'","\\`","\\^","\\~","\\=","\\u","\\.",'\\"',"\\c","\\r","\\H","\\v","\\textcircled"],props:{numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["primitive"]},handler:(e,t)=>{var n=t[0],s=e.parser.mode;return s==="math"&&(e.parser.settings.reportNonstrict("mathVsTextAccents","LaTeX's accent "+e.funcName+" works only in text mode"),s="text"),{type:"accent",mode:s,label:e.funcName,isStretchy:!1,isShifty:!0,base:n}},htmlBuilder:hi,mathmlBuilder:rd});le({type:"accentUnder",names:["\\underleftarrow","\\underrightarrow","\\underleftrightarrow","\\undergroup","\\underlinesegment","\\utilde"],props:{numArgs:1},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0];return{type:"accentUnder",mode:n.mode,label:s,base:a}},htmlBuilder:(e,t)=>{var n=je(e.base,t),s=Bn.svgSpan(e,t),a=e.label==="\\utilde"?.12:0,r=j.makeVList({positionType:"top",positionData:n.height,children:[{type:"elem",elem:s,wrapperClasses:["svg-align"]},{type:"kern",size:a},{type:"elem",elem:n}]},t);return j.makeSpan(["mord","accentunder"],[r],t)},mathmlBuilder:(e,t)=>{var n=Bn.mathMLnode(e.label),s=new J.MathNode("munder",[He(e.base,t),n]);return s.setAttribute("accentunder","true"),s}});var hr=e=>{var t=new J.MathNode("mpadded",e?[e]:[]);return t.setAttribute("width","+0.6em"),t.setAttribute("lspace","0.3em"),t};le({type:"xArrow",names:["\\xleftarrow","\\xrightarrow","\\xLeftarrow","\\xRightarrow","\\xleftrightarrow","\\xLeftrightarrow","\\xhookleftarrow","\\xhookrightarrow","\\xmapsto","\\xrightharpoondown","\\xrightharpoonup","\\xleftharpoondown","\\xleftharpoonup","\\xrightleftharpoons","\\xleftrightharpoons","\\xlongequal","\\xtwoheadrightarrow","\\xtwoheadleftarrow","\\xtofrom","\\xrightleftarrows","\\xrightequilibrium","\\xleftequilibrium","\\\\cdrightarrow","\\\\cdleftarrow","\\\\cdlongequal"],props:{numArgs:1,numOptionalArgs:1},handler(e,t,n){var{parser:s,funcName:a}=e;return{type:"xArrow",mode:s.mode,label:a,body:t[0],below:n[0]}},htmlBuilder(e,t){var n=t.style,s=t.havingStyle(n.sup()),a=j.wrapFragment(je(e.body,s,t),t),r=e.label.slice(0,2)==="\\x"?"x":"cd";a.classes.push(r+"-arrow-pad");var o;e.below&&(s=t.havingStyle(n.sub()),o=j.wrapFragment(je(e.below,s,t),t),o.classes.push(r+"-arrow-pad"));var i=Bn.svgSpan(e,t),h=-t.fontMetrics().axisHeight+.5*i.height,l=-t.fontMetrics().axisHeight-.5*i.height-.111;(a.depth>.25||e.label==="\\xleftequilibrium")&&(l-=a.depth);var u;if(o){var p=-t.fontMetrics().axisHeight+o.height+.5*i.height+.111;u=j.makeVList({positionType:"individualShift",children:[{type:"elem",elem:a,shift:l},{type:"elem",elem:i,shift:h},{type:"elem",elem:o,shift:p}]},t)}else u=j.makeVList({positionType:"individualShift",children:[{type:"elem",elem:a,shift:l},{type:"elem",elem:i,shift:h}]},t);return u.children[0].children[0].children[1].classes.push("svg-align"),j.makeSpan(["mrel","x-arrow"],[u],t)},mathmlBuilder(e,t){var n=Bn.mathMLnode(e.label);n.setAttribute("minsize",e.label.charAt(0)==="x"?"1.75em":"3.0em");var s;if(e.body){var a=hr(He(e.body,t));if(e.below){var r=hr(He(e.below,t));s=new J.MathNode("munderover",[n,r,a])}else s=new J.MathNode("mover",[n,a])}else if(e.below){var o=hr(He(e.below,t));s=new J.MathNode("munder",[n,o])}else s=hr(),s=new J.MathNode("mover",[n,s]);return s}});var A0=j.makeSpan;function od(e,t){var n=pt(e.body,t,!0);return A0([e.mclass],n,t)}function id(e,t){var n,s=qt(e.body,t);return e.mclass==="minner"?n=new J.MathNode("mpadded",s):e.mclass==="mord"?e.isCharacterBox?(n=s[0],n.type="mi"):n=new J.MathNode("mi",s):(e.isCharacterBox?(n=s[0],n.type="mo"):n=new J.MathNode("mo",s),e.mclass==="mbin"?(n.attributes.lspace="0.22em",n.attributes.rspace="0.22em"):e.mclass==="mpunct"?(n.attributes.lspace="0em",n.attributes.rspace="0.17em"):e.mclass==="mopen"||e.mclass==="mclose"?(n.attributes.lspace="0em",n.attributes.rspace="0em"):e.mclass==="minner"&&(n.attributes.lspace="0.0556em",n.attributes.width="+0.1111em")),n}le({type:"mclass",names:["\\mathord","\\mathbin","\\mathrel","\\mathopen","\\mathclose","\\mathpunct","\\mathinner"],props:{numArgs:1,primitive:!0},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];return{type:"mclass",mode:n.mode,mclass:"m"+s.slice(5),body:rt(a),isCharacterBox:we.isCharacterBox(a)}},htmlBuilder:od,mathmlBuilder:id});var Tr=e=>{var t=e.type==="ordgroup"&&e.body.length?e.body[0]:e;return t.type==="atom"&&(t.family==="bin"||t.family==="rel")?"m"+t.family:"mord"};le({type:"mclass",names:["\\@binrel"],props:{numArgs:2},handler(e,t){var{parser:n}=e;return{type:"mclass",mode:n.mode,mclass:Tr(t[0]),body:rt(t[1]),isCharacterBox:we.isCharacterBox(t[1])}}});le({type:"mclass",names:["\\stackrel","\\overset","\\underset"],props:{numArgs:2},handler(e,t){var{parser:n,funcName:s}=e,a=t[1],r=t[0],o;s!=="\\stackrel"?o=Tr(a):o="mrel";var i={type:"op",mode:a.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:s!=="\\stackrel",body:rt(a)},h={type:"supsub",mode:r.mode,base:i,sup:s==="\\underset"?null:r,sub:s==="\\underset"?r:null};return{type:"mclass",mode:n.mode,mclass:o,body:[h],isCharacterBox:we.isCharacterBox(h)}},htmlBuilder:od,mathmlBuilder:id});le({type:"pmb",names:["\\pmb"],props:{numArgs:1,allowedInText:!0},handler(e,t){var{parser:n}=e;return{type:"pmb",mode:n.mode,mclass:Tr(t[0]),body:rt(t[0])}},htmlBuilder(e,t){var n=pt(e.body,t,!0),s=j.makeSpan([e.mclass],n,t);return s.style.textShadow="0.02em 0.01em 0.04px",s},mathmlBuilder(e,t){var n=qt(e.body,t),s=new J.MathNode("mstyle",n);return s.setAttribute("style","text-shadow: 0.02em 0.01em 0.04px"),s}});var C0={">":"\\\\cdrightarrow","<":"\\\\cdleftarrow","=":"\\\\cdlongequal",A:"\\uparrow",V:"\\downarrow","|":"\\Vert",".":"no arrow"},wc=()=>({type:"styling",body:[],mode:"math",style:"display"}),yc=e=>e.type==="textord"&&e.text==="@",E0=(e,t)=>(e.type==="mathord"||e.type==="atom")&&e.text===t;function M0(e,t,n){var s=C0[e];switch(s){case"\\\\cdrightarrow":case"\\\\cdleftarrow":return n.callFunction(s,[t[0]],[t[1]]);case"\\uparrow":case"\\downarrow":{var a=n.callFunction("\\\\cdleft",[t[0]],[]),r={type:"atom",text:s,mode:"math",family:"rel"},o=n.callFunction("\\Big",[r],[]),i=n.callFunction("\\\\cdright",[t[1]],[]),h={type:"ordgroup",mode:"math",body:[a,o,i]};return n.callFunction("\\\\cdparent",[h],[])}case"\\\\cdlongequal":return n.callFunction("\\\\cdlongequal",[],[]);case"\\Vert":{var l={type:"textord",text:"\\Vert",mode:"math"};return n.callFunction("\\Big",[l],[])}default:return{type:"textord",text:" ",mode:"math"}}}function I0(e){var t=[];for(e.gullet.beginGroup(),e.gullet.macros.set("\\cr","\\\\\\relax"),e.gullet.beginGroup();;){t.push(e.parseExpression(!1,"\\\\")),e.gullet.endGroup(),e.gullet.beginGroup();var n=e.fetch().text;if(n==="&"||n==="\\\\")e.consume();else if(n==="\\end"){t[t.length-1].length===0&&t.pop();break}else throw new X("Expected \\\\ or \\cr or \\end",e.nextToken)}for(var s=[],a=[s],r=0;r<t.length;r++){for(var o=t[r],i=wc(),h=0;h<o.length;h++)if(!yc(o[h]))i.body.push(o[h]);else{s.push(i),h+=1;var l=di(o[h]).text,u=new Array(2);if(u[0]={type:"ordgroup",mode:"math",body:[]},u[1]={type:"ordgroup",mode:"math",body:[]},!("=|.".indexOf(l)>-1))if("<>AV".indexOf(l)>-1)for(var p=0;p<2;p++){for(var c=!0,f=h+1;f<o.length;f++){if(E0(o[f],l)){c=!1,h=f;break}if(yc(o[f]))throw new X("Missing a "+l+" character to complete a CD arrow.",o[f]);u[p].body.push(o[f])}if(c)throw new X("Missing a "+l+" character to complete a CD arrow.",o[h])}else throw new X('Expected one of "<>AV=|." after @',o[h]);var g=M0(l,u,e),b={type:"styling",body:[g],mode:"math",style:"display"};s.push(b),i=wc()}r%2===0?s.push(i):s.shift(),s=[],a.push(s)}e.gullet.endGroup(),e.gullet.endGroup();var x=new Array(a[0].length).fill({type:"align",align:"c",pregap:.25,postgap:.25});return{type:"array",mode:"math",body:a,arraystretch:1,addJot:!0,rowGaps:[null],cols:x,colSeparationType:"CD",hLinesBeforeRow:new Array(a.length+1).fill([])}}le({type:"cdlabel",names:["\\\\cdleft","\\\\cdright"],props:{numArgs:1},handler(e,t){var{parser:n,funcName:s}=e;return{type:"cdlabel",mode:n.mode,side:s.slice(4),label:t[0]}},htmlBuilder(e,t){var n=t.havingStyle(t.style.sup()),s=j.wrapFragment(je(e.label,n,t),t);return s.classes.push("cd-label-"+e.side),s.style.bottom=se(.8-s.depth),s.height=0,s.depth=0,s},mathmlBuilder(e,t){var n=new J.MathNode("mrow",[He(e.label,t)]);return n=new J.MathNode("mpadded",[n]),n.setAttribute("width","0"),e.side==="left"&&n.setAttribute("lspace","-1width"),n.setAttribute("voffset","0.7em"),n=new J.MathNode("mstyle",[n]),n.setAttribute("displaystyle","false"),n.setAttribute("scriptlevel","1"),n}});le({type:"cdlabelparent",names:["\\\\cdparent"],props:{numArgs:1},handler(e,t){var{parser:n}=e;return{type:"cdlabelparent",mode:n.mode,fragment:t[0]}},htmlBuilder(e,t){var n=j.wrapFragment(je(e.fragment,t),t);return n.classes.push("cd-vert-arrow"),n},mathmlBuilder(e,t){return new J.MathNode("mrow",[He(e.fragment,t)])}});le({type:"textord",names:["\\@char"],props:{numArgs:1,allowedInText:!0},handler(e,t){for(var{parser:n}=e,s=Me(t[0],"ordgroup"),a=s.body,r="",o=0;o<a.length;o++){var i=Me(a[o],"textord");r+=i.text}var h=parseInt(r),l;if(isNaN(h))throw new X("\\@char has non-numeric argument "+r);if(h<0||h>=1114111)throw new X("\\@char with invalid code point "+r);return h<=65535?l=String.fromCharCode(h):(h-=65536,l=String.fromCharCode((h>>10)+55296,(h&1023)+56320)),{type:"textord",mode:n.mode,text:l}}});var ld=(e,t)=>{var n=pt(e.body,t.withColor(e.color),!1);return j.makeFragment(n)},cd=(e,t)=>{var n=qt(e.body,t.withColor(e.color)),s=new J.MathNode("mstyle",n);return s.setAttribute("mathcolor",e.color),s};le({type:"color",names:["\\textcolor"],props:{numArgs:2,allowedInText:!0,argTypes:["color","original"]},handler(e,t){var{parser:n}=e,s=Me(t[0],"color-token").color,a=t[1];return{type:"color",mode:n.mode,color:s,body:rt(a)}},htmlBuilder:ld,mathmlBuilder:cd});le({type:"color",names:["\\color"],props:{numArgs:1,allowedInText:!0,argTypes:["color"]},handler(e,t){var{parser:n,breakOnTokenText:s}=e,a=Me(t[0],"color-token").color;n.gullet.macros.set("\\current@color",a);var r=n.parseExpression(!0,s);return{type:"color",mode:n.mode,color:a,body:r}},htmlBuilder:ld,mathmlBuilder:cd});le({type:"cr",names:["\\\\"],props:{numArgs:0,numOptionalArgs:0,allowedInText:!0},handler(e,t,n){var{parser:s}=e,a=s.gullet.future().text==="["?s.parseSizeGroup(!0):null,r=!s.settings.displayMode||!s.settings.useStrictBehavior("newLineInDisplayMode","In LaTeX, \\\\ or \\newline does nothing in display mode");return{type:"cr",mode:s.mode,newLine:r,size:a&&Me(a,"size").value}},htmlBuilder(e,t){var n=j.makeSpan(["mspace"],[],t);return e.newLine&&(n.classes.push("newline"),e.size&&(n.style.marginTop=se(Je(e.size,t)))),n},mathmlBuilder(e,t){var n=new J.MathNode("mspace");return e.newLine&&(n.setAttribute("linebreak","newline"),e.size&&n.setAttribute("height",se(Je(e.size,t)))),n}});var ei={"\\global":"\\global","\\long":"\\\\globallong","\\\\globallong":"\\\\globallong","\\def":"\\gdef","\\gdef":"\\gdef","\\edef":"\\xdef","\\xdef":"\\xdef","\\let":"\\\\globallet","\\futurelet":"\\\\globalfuture"},dd=e=>{var t=e.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(t))throw new X("Expected a control sequence",e);return t},D0=e=>{var t=e.gullet.popToken();return t.text==="="&&(t=e.gullet.popToken(),t.text===" "&&(t=e.gullet.popToken())),t},hd=(e,t,n,s)=>{var a=e.gullet.macros.get(n.text);a==null&&(n.noexpand=!0,a={tokens:[n],numArgs:0,unexpandable:!e.gullet.isExpandable(n.text)}),e.gullet.macros.set(t,a,s)};le({type:"internal",names:["\\global","\\long","\\\\globallong"],props:{numArgs:0,allowedInText:!0},handler(e){var{parser:t,funcName:n}=e;t.consumeSpaces();var s=t.fetch();if(ei[s.text])return(n==="\\global"||n==="\\\\globallong")&&(s.text=ei[s.text]),Me(t.parseFunction(),"internal");throw new X("Invalid token after macro prefix",s)}});le({type:"internal",names:["\\def","\\gdef","\\edef","\\xdef"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:n}=e,s=t.gullet.popToken(),a=s.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(a))throw new X("Expected a control sequence",s);for(var r=0,o,i=[[]];t.gullet.future().text!=="{";)if(s=t.gullet.popToken(),s.text==="#"){if(t.gullet.future().text==="{"){o=t.gullet.future(),i[r].push("{");break}if(s=t.gullet.popToken(),!/^[1-9]$/.test(s.text))throw new X('Invalid argument number "'+s.text+'"');if(parseInt(s.text)!==r+1)throw new X('Argument number "'+s.text+'" out of order');r++,i.push([])}else{if(s.text==="EOF")throw new X("Expected a macro definition");i[r].push(s.text)}var{tokens:h}=t.gullet.consumeArg();return o&&h.unshift(o),(n==="\\edef"||n==="\\xdef")&&(h=t.gullet.expandTokens(h),h.reverse()),t.gullet.macros.set(a,{tokens:h,numArgs:r,delimiters:i},n===ei[n]),{type:"internal",mode:t.mode}}});le({type:"internal",names:["\\let","\\\\globallet"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:n}=e,s=dd(t.gullet.popToken());t.gullet.consumeSpaces();var a=D0(t);return hd(t,s,a,n==="\\\\globallet"),{type:"internal",mode:t.mode}}});le({type:"internal",names:["\\futurelet","\\\\globalfuture"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:n}=e,s=dd(t.gullet.popToken()),a=t.gullet.popToken(),r=t.gullet.popToken();return hd(t,s,r,n==="\\\\globalfuture"),t.gullet.pushToken(r),t.gullet.pushToken(a),{type:"internal",mode:t.mode}}});var va=function(e,t,n){var s=Ye.math[e]&&Ye.math[e].replace,a=ri(s||e,t,n);if(!a)throw new Error("Unsupported symbol "+e+" and font size "+t+".");return a},ui=function(e,t,n,s){var a=n.havingBaseStyle(t),r=j.makeSpan(s.concat(a.sizingClasses(n)),[e],n),o=a.sizeMultiplier/n.sizeMultiplier;return r.height*=o,r.depth*=o,r.maxFontSize=a.sizeMultiplier,r},ud=function(e,t,n){var s=t.havingBaseStyle(n),a=(1-t.sizeMultiplier/s.sizeMultiplier)*t.fontMetrics().axisHeight;e.classes.push("delimcenter"),e.style.top=se(a),e.height-=a,e.depth+=a},_0=function(e,t,n,s,a,r){var o=j.makeSymbol(e,"Main-Regular",a,s),i=ui(o,t,s,r);return n&&ud(i,s,t),i},q0=function(e,t,n,s){return j.makeSymbol(e,"Size"+t+"-Regular",n,s)},pd=function(e,t,n,s,a,r){var o=q0(e,t,a,s),i=ui(j.makeSpan(["delimsizing","size"+t],[o],s),ve.TEXT,s,r);return n&&ud(i,s,ve.TEXT),i},Ro=function(e,t,n){var s;t==="Size1-Regular"?s="delim-size1":s="delim-size4";var a=j.makeSpan(["delimsizinginner",s],[j.makeSpan([],[j.makeSymbol(e,t,n)])]);return{type:"elem",elem:a}},No=function(e,t,n){var s=un["Size4-Regular"][e.charCodeAt(0)]?un["Size4-Regular"][e.charCodeAt(0)][4]:un["Size1-Regular"][e.charCodeAt(0)][4],a=new es("inner",Ou(e,Math.round(1e3*t))),r=new Pn([a],{width:se(s),height:se(t),style:"width:"+se(s),viewBox:"0 0 "+1e3*s+" "+Math.round(1e3*t),preserveAspectRatio:"xMinYMin"}),o=j.makeSvgSpan([],[r],n);return o.height=t,o.style.height=se(t),o.style.width=se(s),{type:"elem",elem:o}},ti=.008,ur={type:"kern",size:-1*ti},P0=["|","\\lvert","\\rvert","\\vert"],j0=["\\|","\\lVert","\\rVert","\\Vert"],md=function(e,t,n,s,a,r){var o,i,h,l,u="",p=0;o=h=l=e,i=null;var c="Size1-Regular";e==="\\uparrow"?h=l="\u23D0":e==="\\Uparrow"?h=l="\u2016":e==="\\downarrow"?o=h="\u23D0":e==="\\Downarrow"?o=h="\u2016":e==="\\updownarrow"?(o="\\uparrow",h="\u23D0",l="\\downarrow"):e==="\\Updownarrow"?(o="\\Uparrow",h="\u2016",l="\\Downarrow"):we.contains(P0,e)?(h="\u2223",u="vert",p=333):we.contains(j0,e)?(h="\u2225",u="doublevert",p=556):e==="["||e==="\\lbrack"?(o="\u23A1",h="\u23A2",l="\u23A3",c="Size4-Regular",u="lbrack",p=667):e==="]"||e==="\\rbrack"?(o="\u23A4",h="\u23A5",l="\u23A6",c="Size4-Regular",u="rbrack",p=667):e==="\\lfloor"||e==="\u230A"?(h=o="\u23A2",l="\u23A3",c="Size4-Regular",u="lfloor",p=667):e==="\\lceil"||e==="\u2308"?(o="\u23A1",h=l="\u23A2",c="Size4-Regular",u="lceil",p=667):e==="\\rfloor"||e==="\u230B"?(h=o="\u23A5",l="\u23A6",c="Size4-Regular",u="rfloor",p=667):e==="\\rceil"||e==="\u2309"?(o="\u23A4",h=l="\u23A5",c="Size4-Regular",u="rceil",p=667):e==="("||e==="\\lparen"?(o="\u239B",h="\u239C",l="\u239D",c="Size4-Regular",u="lparen",p=875):e===")"||e==="\\rparen"?(o="\u239E",h="\u239F",l="\u23A0",c="Size4-Regular",u="rparen",p=875):e==="\\{"||e==="\\lbrace"?(o="\u23A7",i="\u23A8",l="\u23A9",h="\u23AA",c="Size4-Regular"):e==="\\}"||e==="\\rbrace"?(o="\u23AB",i="\u23AC",l="\u23AD",h="\u23AA",c="Size4-Regular"):e==="\\lgroup"||e==="\u27EE"?(o="\u23A7",l="\u23A9",h="\u23AA",c="Size4-Regular"):e==="\\rgroup"||e==="\u27EF"?(o="\u23AB",l="\u23AD",h="\u23AA",c="Size4-Regular"):e==="\\lmoustache"||e==="\u23B0"?(o="\u23A7",l="\u23AD",h="\u23AA",c="Size4-Regular"):(e==="\\rmoustache"||e==="\u23B1")&&(o="\u23AB",l="\u23A9",h="\u23AA",c="Size4-Regular");var f=va(o,c,a),g=f.height+f.depth,b=va(h,c,a),x=b.height+b.depth,T=va(l,c,a),y=T.height+T.depth,_=0,B=1;if(i!==null){var z=va(i,c,a);_=z.height+z.depth,B=2}var q=g+y+_,D=Math.max(0,Math.ceil((t-q)/(B*x))),N=q+D*B*x,ne=s.fontMetrics().axisHeight;n&&(ne*=s.sizeMultiplier);var oe=N/2-ne,L=[];if(u.length>0){var ee=N-g-y,ie=Math.round(N*1e3),Ie=Ru(u,Math.round(ee*1e3)),_e=new es(u,Ie),Ae=(p/1e3).toFixed(3)+"em",Ee=(ie/1e3).toFixed(3)+"em",wt=new Pn([_e],{width:Ae,height:Ee,viewBox:"0 0 "+p+" "+ie}),We=j.makeSvgSpan([],[wt],s);We.height=ie/1e3,We.style.width=Ae,We.style.height=Ee,L.push({type:"elem",elem:We})}else{if(L.push(Ro(l,c,a)),L.push(ur),i===null){var Pt=N-g-y+2*ti;L.push(No(h,Pt,s))}else{var nt=(N-g-y-_)/2+2*ti;L.push(No(h,nt,s)),L.push(ur),L.push(Ro(i,c,a)),L.push(ur),L.push(No(h,nt,s))}L.push(ur),L.push(Ro(o,c,a))}var Fn=s.havingBaseStyle(ve.TEXT),ot=j.makeVList({positionType:"bottom",positionData:oe,children:L},Fn);return ui(j.makeSpan(["delimsizing","mult"],[ot],Fn),ve.TEXT,s,r)},zo=80,Fo=.08,Ho=function(e,t,n,s,a){var r=Lu(e,s,n),o=new es(e,r),i=new Pn([o],{width:"400em",height:se(t),viewBox:"0 0 400000 "+n,preserveAspectRatio:"xMinYMin slice"});return j.makeSvgSpan(["hide-tail"],[i],a)},B0=function(e,t){var n=t.havingBaseSizing(),s=yd("\\surd",e*n.sizeMultiplier,wd,n),a=n.sizeMultiplier,r=Math.max(0,t.minRuleThickness-t.fontMetrics().sqrtRuleThickness),o,i=0,h=0,l=0,u;return s.type==="small"?(l=1e3+1e3*r+zo,e<1?a=1:e<1.4&&(a=.7),i=(1+r+Fo)/a,h=(1+r)/a,o=Ho("sqrtMain",i,l,r,t),o.style.minWidth="0.853em",u=.833/a):s.type==="large"?(l=(1e3+zo)*ka[s.size],h=(ka[s.size]+r)/a,i=(ka[s.size]+r+Fo)/a,o=Ho("sqrtSize"+s.size,i,l,r,t),o.style.minWidth="1.02em",u=1/a):(i=e+r+Fo,h=e+r,l=Math.floor(1e3*e+r)+zo,o=Ho("sqrtTall",i,l,r,t),o.style.minWidth="0.742em",u=1.056),o.height=h,o.style.height=se(i),{span:o,advanceWidth:u,ruleWidth:(t.fontMetrics().sqrtRuleThickness+r)*a}},fd=["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230A","\u230B","\\lceil","\\rceil","\u2308","\u2309","\\surd"],L0=["\\uparrow","\\downarrow","\\updownarrow","\\Uparrow","\\Downarrow","\\Updownarrow","|","\\|","\\vert","\\Vert","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27EE","\u27EF","\\lmoustache","\\rmoustache","\u23B0","\u23B1"],gd=["<",">","\\langle","\\rangle","/","\\backslash","\\lt","\\gt"],ka=[0,1.2,1.8,2.4,3],O0=function(e,t,n,s,a){if(e==="<"||e==="\\lt"||e==="\u27E8"?e="\\langle":(e===">"||e==="\\gt"||e==="\u27E9")&&(e="\\rangle"),we.contains(fd,e)||we.contains(gd,e))return pd(e,t,!1,n,s,a);if(we.contains(L0,e))return md(e,ka[t],!1,n,s,a);throw new X("Illegal delimiter: '"+e+"'")},R0=[{type:"small",style:ve.SCRIPTSCRIPT},{type:"small",style:ve.SCRIPT},{type:"small",style:ve.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4}],N0=[{type:"small",style:ve.SCRIPTSCRIPT},{type:"small",style:ve.SCRIPT},{type:"small",style:ve.TEXT},{type:"stack"}],wd=[{type:"small",style:ve.SCRIPTSCRIPT},{type:"small",style:ve.SCRIPT},{type:"small",style:ve.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4},{type:"stack"}],z0=function(e){if(e.type==="small")return"Main-Regular";if(e.type==="large")return"Size"+e.size+"-Regular";if(e.type==="stack")return"Size4-Regular";throw new Error("Add support for delim type '"+e.type+"' here.")},yd=function(e,t,n,s){for(var a=Math.min(2,3-s.style.size),r=a;r<n.length&&n[r].type!=="stack";r++){var o=va(e,z0(n[r]),"math"),i=o.height+o.depth;if(n[r].type==="small"){var h=s.havingBaseStyle(n[r].style);i*=h.sizeMultiplier}if(i>t)return n[r]}return n[n.length-1]},bd=function(e,t,n,s,a,r){e==="<"||e==="\\lt"||e==="\u27E8"?e="\\langle":(e===">"||e==="\\gt"||e==="\u27E9")&&(e="\\rangle");var o;we.contains(gd,e)?o=R0:we.contains(fd,e)?o=wd:o=N0;var i=yd(e,t,o,s);return i.type==="small"?_0(e,i.style,n,s,a,r):i.type==="large"?pd(e,i.size,n,s,a,r):md(e,t,n,s,a,r)},F0=function(e,t,n,s,a,r){var o=s.fontMetrics().axisHeight*s.sizeMultiplier,i=901,h=5/s.fontMetrics().ptPerEm,l=Math.max(t-o,n+o),u=Math.max(l/500*i,2*l-h);return bd(e,u,!0,s,a,r)},qn={sqrtImage:B0,sizedDelim:O0,sizeToMaxHeight:ka,customSizedDelim:bd,leftRightDelim:F0},bc={"\\bigl":{mclass:"mopen",size:1},"\\Bigl":{mclass:"mopen",size:2},"\\biggl":{mclass:"mopen",size:3},"\\Biggl":{mclass:"mopen",size:4},"\\bigr":{mclass:"mclose",size:1},"\\Bigr":{mclass:"mclose",size:2},"\\biggr":{mclass:"mclose",size:3},"\\Biggr":{mclass:"mclose",size:4},"\\bigm":{mclass:"mrel",size:1},"\\Bigm":{mclass:"mrel",size:2},"\\biggm":{mclass:"mrel",size:3},"\\Biggm":{mclass:"mrel",size:4},"\\big":{mclass:"mord",size:1},"\\Big":{mclass:"mord",size:2},"\\bigg":{mclass:"mord",size:3},"\\Bigg":{mclass:"mord",size:4}},H0=["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230A","\u230B","\\lceil","\\rceil","\u2308","\u2309","<",">","\\langle","\u27E8","\\rangle","\u27E9","\\lt","\\gt","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27EE","\u27EF","\\lmoustache","\\rmoustache","\u23B0","\u23B1","/","\\backslash","|","\\vert","\\|","\\Vert","\\uparrow","\\Uparrow","\\downarrow","\\Downarrow","\\updownarrow","\\Updownarrow","."];function Sr(e,t){var n=$r(e);if(n&&we.contains(H0,n.text))return n;throw n?new X("Invalid delimiter '"+n.text+"' after '"+t.funcName+"'",e):new X("Invalid delimiter type '"+e.type+"'",e)}le({type:"delimsizing",names:["\\bigl","\\Bigl","\\biggl","\\Biggl","\\bigr","\\Bigr","\\biggr","\\Biggr","\\bigm","\\Bigm","\\biggm","\\Biggm","\\big","\\Big","\\bigg","\\Bigg"],props:{numArgs:1,argTypes:["primitive"]},handler:(e,t)=>{var n=Sr(t[0],e);return{type:"delimsizing",mode:e.parser.mode,size:bc[e.funcName].size,mclass:bc[e.funcName].mclass,delim:n.text}},htmlBuilder:(e,t)=>e.delim==="."?j.makeSpan([e.mclass]):qn.sizedDelim(e.delim,e.size,t,e.mode,[e.mclass]),mathmlBuilder:e=>{var t=[];e.delim!=="."&&t.push(Jt(e.delim,e.mode));var n=new J.MathNode("mo",t);e.mclass==="mopen"||e.mclass==="mclose"?n.setAttribute("fence","true"):n.setAttribute("fence","false"),n.setAttribute("stretchy","true");var s=se(qn.sizeToMaxHeight[e.size]);return n.setAttribute("minsize",s),n.setAttribute("maxsize",s),n}});function vc(e){if(!e.body)throw new Error("Bug: The leftright ParseNode wasn't fully parsed.")}le({type:"leftright-right",names:["\\right"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var n=e.parser.gullet.macros.get("\\current@color");if(n&&typeof n!="string")throw new X("\\current@color set to non-string in \\right");return{type:"leftright-right",mode:e.parser.mode,delim:Sr(t[0],e).text,color:n}}});le({type:"leftright",names:["\\left"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var n=Sr(t[0],e),s=e.parser;++s.leftrightDepth;var a=s.parseExpression(!1);--s.leftrightDepth,s.expect("\\right",!1);var r=Me(s.parseFunction(),"leftright-right");return{type:"leftright",mode:s.mode,body:a,left:n.text,right:r.delim,rightColor:r.color}},htmlBuilder:(e,t)=>{vc(e);for(var n=pt(e.body,t,!0,["mopen","mclose"]),s=0,a=0,r=!1,o=0;o<n.length;o++)n[o].isMiddle?r=!0:(s=Math.max(n[o].height,s),a=Math.max(n[o].depth,a));s*=t.sizeMultiplier,a*=t.sizeMultiplier;var i;if(e.left==="."?i=$a(t,["mopen"]):i=qn.leftRightDelim(e.left,s,a,t,e.mode,["mopen"]),n.unshift(i),r)for(var h=1;h<n.length;h++){var l=n[h],u=l.isMiddle;u&&(n[h]=qn.leftRightDelim(u.delim,s,a,u.options,e.mode,[]))}var p;if(e.right===".")p=$a(t,["mclose"]);else{var c=e.rightColor?t.withColor(e.rightColor):t;p=qn.leftRightDelim(e.right,s,a,c,e.mode,["mclose"])}return n.push(p),j.makeSpan(["minner"],n,t)},mathmlBuilder:(e,t)=>{vc(e);var n=qt(e.body,t);if(e.left!=="."){var s=new J.MathNode("mo",[Jt(e.left,e.mode)]);s.setAttribute("fence","true"),n.unshift(s)}if(e.right!=="."){var a=new J.MathNode("mo",[Jt(e.right,e.mode)]);a.setAttribute("fence","true"),e.rightColor&&a.setAttribute("mathcolor",e.rightColor),n.push(a)}return li(n)}});le({type:"middle",names:["\\middle"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var n=Sr(t[0],e);if(!e.parser.leftrightDepth)throw new X("\\middle without preceding \\left",n);return{type:"middle",mode:e.parser.mode,delim:n.text}},htmlBuilder:(e,t)=>{var n;if(e.delim===".")n=$a(t,[]);else{n=qn.sizedDelim(e.delim,1,t,e.mode,[]);var s={delim:e.delim,options:t};n.isMiddle=s}return n},mathmlBuilder:(e,t)=>{var n=e.delim==="\\vert"||e.delim==="|"?Jt("|","text"):Jt(e.delim,e.mode),s=new J.MathNode("mo",[n]);return s.setAttribute("fence","true"),s.setAttribute("lspace","0.05em"),s.setAttribute("rspace","0.05em"),s}});var pi=(e,t)=>{var n=j.wrapFragment(je(e.body,t),t),s=e.label.slice(1),a=t.sizeMultiplier,r,o=0,i=we.isCharacterBox(e.body);if(s==="sout")r=j.makeSpan(["stretchy","sout"]),r.height=t.fontMetrics().defaultRuleThickness/a,o=-.5*t.fontMetrics().xHeight;else if(s==="phase"){var h=Je({number:.6,unit:"pt"},t),l=Je({number:.35,unit:"ex"},t),u=t.havingBaseSizing();a=a/u.sizeMultiplier;var p=n.height+n.depth+h+l;n.style.paddingLeft=se(p/2+h);var c=Math.floor(1e3*p*a),f=ju(c),g=new Pn([new es("phase",f)],{width:"400em",height:se(c/1e3),viewBox:"0 0 400000 "+c,preserveAspectRatio:"xMinYMin slice"});r=j.makeSvgSpan(["hide-tail"],[g],t),r.style.height=se(p),o=n.depth+h+l}else{/cancel/.test(s)?i||n.classes.push("cancel-pad"):s==="angl"?n.classes.push("anglpad"):n.classes.push("boxpad");var b=0,x=0,T=0;/box/.test(s)?(T=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness),b=t.fontMetrics().fboxsep+(s==="colorbox"?0:T),x=b):s==="angl"?(T=Math.max(t.fontMetrics().defaultRuleThickness,t.minRuleThickness),b=4*T,x=Math.max(0,.25-n.depth)):(b=i?.2:0,x=b),r=Bn.encloseSpan(n,s,b,x,t),/fbox|boxed|fcolorbox/.test(s)?(r.style.borderStyle="solid",r.style.borderWidth=se(T)):s==="angl"&&T!==.049&&(r.style.borderTopWidth=se(T),r.style.borderRightWidth=se(T)),o=n.depth+x,e.backgroundColor&&(r.style.backgroundColor=e.backgroundColor,e.borderColor&&(r.style.borderColor=e.borderColor))}var y;if(e.backgroundColor)y=j.makeVList({positionType:"individualShift",children:[{type:"elem",elem:r,shift:o},{type:"elem",elem:n,shift:0}]},t);else{var _=/cancel|phase/.test(s)?["svg-align"]:[];y=j.makeVList({positionType:"individualShift",children:[{type:"elem",elem:n,shift:0},{type:"elem",elem:r,shift:o,wrapperClasses:_}]},t)}return/cancel/.test(s)&&(y.height=n.height,y.depth=n.depth),/cancel/.test(s)&&!i?j.makeSpan(["mord","cancel-lap"],[y],t):j.makeSpan(["mord"],[y],t)},mi=(e,t)=>{var n=0,s=new J.MathNode(e.label.indexOf("colorbox")>-1?"mpadded":"menclose",[He(e.body,t)]);switch(e.label){case"\\cancel":s.setAttribute("notation","updiagonalstrike");break;case"\\bcancel":s.setAttribute("notation","downdiagonalstrike");break;case"\\phase":s.setAttribute("notation","phasorangle");break;case"\\sout":s.setAttribute("notation","horizontalstrike");break;case"\\fbox":s.setAttribute("notation","box");break;case"\\angl":s.setAttribute("notation","actuarial");break;case"\\fcolorbox":case"\\colorbox":if(n=t.fontMetrics().fboxsep*t.fontMetrics().ptPerEm,s.setAttribute("width","+"+2*n+"pt"),s.setAttribute("height","+"+2*n+"pt"),s.setAttribute("lspace",n+"pt"),s.setAttribute("voffset",n+"pt"),e.label==="\\fcolorbox"){var a=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness);s.setAttribute("style","border: "+a+"em solid "+String(e.borderColor))}break;case"\\xcancel":s.setAttribute("notation","updiagonalstrike downdiagonalstrike");break}return e.backgroundColor&&s.setAttribute("mathbackground",e.backgroundColor),s};le({type:"enclose",names:["\\colorbox"],props:{numArgs:2,allowedInText:!0,argTypes:["color","text"]},handler(e,t,n){var{parser:s,funcName:a}=e,r=Me(t[0],"color-token").color,o=t[1];return{type:"enclose",mode:s.mode,label:a,backgroundColor:r,body:o}},htmlBuilder:pi,mathmlBuilder:mi});le({type:"enclose",names:["\\fcolorbox"],props:{numArgs:3,allowedInText:!0,argTypes:["color","color","text"]},handler(e,t,n){var{parser:s,funcName:a}=e,r=Me(t[0],"color-token").color,o=Me(t[1],"color-token").color,i=t[2];return{type:"enclose",mode:s.mode,label:a,backgroundColor:o,borderColor:r,body:i}},htmlBuilder:pi,mathmlBuilder:mi});le({type:"enclose",names:["\\fbox"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!0},handler(e,t){var{parser:n}=e;return{type:"enclose",mode:n.mode,label:"\\fbox",body:t[0]}}});le({type:"enclose",names:["\\cancel","\\bcancel","\\xcancel","\\sout","\\phase"],props:{numArgs:1},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];return{type:"enclose",mode:n.mode,label:s,body:a}},htmlBuilder:pi,mathmlBuilder:mi});le({type:"enclose",names:["\\angl"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!1},handler(e,t){var{parser:n}=e;return{type:"enclose",mode:n.mode,label:"\\angl",body:t[0]}}});var vd={};function fn(e){for(var{type:t,names:n,props:s,handler:a,htmlBuilder:r,mathmlBuilder:o}=e,i={type:t,numArgs:s.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:a},h=0;h<n.length;++h)vd[n[h]]=i;r&&(yr[t]=r),o&&(br[t]=o)}var kd={};function v(e,t){kd[e]=t}function kc(e){var t=[];e.consumeSpaces();var n=e.fetch().text;for(n==="\\relax"&&(e.consume(),e.consumeSpaces(),n=e.fetch().text);n==="\\hline"||n==="\\hdashline";)e.consume(),t.push(n==="\\hdashline"),e.consumeSpaces(),n=e.fetch().text;return t}var Ar=e=>{var t=e.parser.settings;if(!t.displayMode)throw new X("{"+e.envName+"} can be used only in display mode.")};function fi(e){if(e.indexOf("ed")===-1)return e.indexOf("*")===-1}function ns(e,t,n){var{hskipBeforeAndAfter:s,addJot:a,cols:r,arraystretch:o,colSeparationType:i,autoTag:h,singleRow:l,emptySingleRow:u,maxNumCols:p,leqno:c}=t;if(e.gullet.beginGroup(),l||e.gullet.macros.set("\\cr","\\\\\\relax"),!o){var f=e.gullet.expandMacroAsText("\\arraystretch");if(f==null)o=1;else if(o=parseFloat(f),!o||o<0)throw new X("Invalid \\arraystretch: "+f)}e.gullet.beginGroup();var g=[],b=[g],x=[],T=[],y=h!=null?[]:void 0;function _(){h&&e.gullet.macros.set("\\@eqnsw","1",!0)}function B(){y&&(e.gullet.macros.get("\\df@tag")?(y.push(e.subparse([new mn("\\df@tag")])),e.gullet.macros.set("\\df@tag",void 0,!0)):y.push(!!h&&e.gullet.macros.get("\\@eqnsw")==="1"))}for(_(),T.push(kc(e));;){var z=e.parseExpression(!1,l?"\\end":"\\\\");e.gullet.endGroup(),e.gullet.beginGroup(),z={type:"ordgroup",mode:e.mode,body:z},n&&(z={type:"styling",mode:e.mode,style:n,body:[z]}),g.push(z);var q=e.fetch().text;if(q==="&"){if(p&&g.length===p){if(l||i)throw new X("Too many tab characters: &",e.nextToken);e.settings.reportNonstrict("textEnv","Too few columns specified in the {array} column argument.")}e.consume()}else if(q==="\\end"){B(),g.length===1&&z.type==="styling"&&z.body[0].body.length===0&&(b.length>1||!u)&&b.pop(),T.length<b.length+1&&T.push([]);break}else if(q==="\\\\"){e.consume();var D=void 0;e.gullet.future().text!==" "&&(D=e.parseSizeGroup(!0)),x.push(D?D.value:null),B(),T.push(kc(e)),g=[],b.push(g),_()}else throw new X("Expected & or \\\\ or \\cr or \\end",e.nextToken)}return e.gullet.endGroup(),e.gullet.endGroup(),{type:"array",mode:e.mode,addJot:a,arraystretch:o,body:b,cols:r,rowGaps:x,hskipBeforeAndAfter:s,hLinesBeforeRow:T,colSeparationType:i,tags:y,leqno:c}}function gi(e){return e.slice(0,1)==="d"?"display":"text"}var gn=function(e,t){var n,s,a=e.body.length,r=e.hLinesBeforeRow,o=0,i=new Array(a),h=[],l=Math.max(t.fontMetrics().arrayRuleWidth,t.minRuleThickness),u=1/t.fontMetrics().ptPerEm,p=5*u;if(e.colSeparationType&&e.colSeparationType==="small"){var c=t.havingStyle(ve.SCRIPT).sizeMultiplier;p=.2778*(c/t.sizeMultiplier)}var f=e.colSeparationType==="CD"?Je({number:3,unit:"ex"},t):12*u,g=3*u,b=e.arraystretch*f,x=.7*b,T=.3*b,y=0;function _(Ft){for(var Zt=0;Zt<Ft.length;++Zt)Zt>0&&(y+=.25),h.push({pos:y,isDashed:Ft[Zt]})}for(_(r[0]),n=0;n<e.body.length;++n){var B=e.body[n],z=x,q=T;o<B.length&&(o=B.length);var D=new Array(B.length);for(s=0;s<B.length;++s){var N=je(B[s],t);q<N.depth&&(q=N.depth),z<N.height&&(z=N.height),D[s]=N}var ne=e.rowGaps[n],oe=0;ne&&(oe=Je(ne,t),oe>0&&(oe+=T,q<oe&&(q=oe),oe=0)),e.addJot&&(q+=g),D.height=z,D.depth=q,y+=z,D.pos=y,y+=q+oe,i[n]=D,_(r[n+1])}var L=y/2+t.fontMetrics().axisHeight,ee=e.cols||[],ie=[],Ie,_e,Ae=[];if(e.tags&&e.tags.some(Ft=>Ft))for(n=0;n<a;++n){var Ee=i[n],wt=Ee.pos-L,We=e.tags[n],Pt=void 0;We===!0?Pt=j.makeSpan(["eqn-num"],[],t):We===!1?Pt=j.makeSpan([],[],t):Pt=j.makeSpan([],pt(We,t,!0),t),Pt.depth=Ee.depth,Pt.height=Ee.height,Ae.push({type:"elem",elem:Pt,shift:wt})}for(s=0,_e=0;s<o||_e<ee.length;++s,++_e){for(var nt=ee[_e]||{},Fn=!0;nt.type==="separator";){if(Fn||(Ie=j.makeSpan(["arraycolsep"],[]),Ie.style.width=se(t.fontMetrics().doubleRuleSep),ie.push(Ie)),nt.separator==="|"||nt.separator===":"){var ot=nt.separator==="|"?"solid":"dashed",lt=j.makeSpan(["vertical-separator"],[],t);lt.style.height=se(y),lt.style.borderRightWidth=se(l),lt.style.borderRightStyle=ot,lt.style.margin="0 "+se(-l/2);var cn=y-L;cn&&(lt.style.verticalAlign=se(-cn)),ie.push(lt)}else throw new X("Invalid separator type: "+nt.separator);_e++,nt=ee[_e]||{},Fn=!1}if(!(s>=o)){var st=void 0;(s>0||e.hskipBeforeAndAfter)&&(st=we.deflt(nt.pregap,p),st!==0&&(Ie=j.makeSpan(["arraycolsep"],[]),Ie.style.width=se(st),ie.push(Ie)));var It=[];for(n=0;n<a;++n){var Hn=i[n],Wn=Hn[s];if(Wn){var Es=Hn.pos-L;Wn.depth=Hn.depth,Wn.height=Hn.height,It.push({type:"elem",elem:Wn,shift:Es})}}It=j.makeVList({positionType:"individualShift",children:It},t),It=j.makeSpan(["col-align-"+(nt.align||"c")],[It]),ie.push(It),(s<o-1||e.hskipBeforeAndAfter)&&(st=we.deflt(nt.postgap,p),st!==0&&(Ie=j.makeSpan(["arraycolsep"],[]),Ie.style.width=se(st),ie.push(Ie)))}}if(i=j.makeSpan(["mtable"],ie),h.length>0){for(var Yn=j.makeLineSpan("hline",t,l),os=j.makeLineSpan("hdashline",t,l),Gn=[{type:"elem",elem:i,shift:0}];h.length>0;){var Xt=h.pop(),vt=Xt.pos-L;Xt.isDashed?Gn.push({type:"elem",elem:os,shift:vt}):Gn.push({type:"elem",elem:Yn,shift:vt})}i=j.makeVList({positionType:"individualShift",children:Gn},t)}if(Ae.length===0)return j.makeSpan(["mord"],[i],t);var is=j.makeVList({positionType:"individualShift",children:Ae},t);return is=j.makeSpan(["tag"],[is],t),j.makeFragment([i,is])},W0={c:"center ",l:"left ",r:"right "},wn=function(e,t){for(var n=[],s=new J.MathNode("mtd",[],["mtr-glue"]),a=new J.MathNode("mtd",[],["mml-eqn-num"]),r=0;r<e.body.length;r++){for(var o=e.body[r],i=[],h=0;h<o.length;h++)i.push(new J.MathNode("mtd",[He(o[h],t)]));e.tags&&e.tags[r]&&(i.unshift(s),i.push(s),e.leqno?i.unshift(a):i.push(a)),n.push(new J.MathNode("mtr",i))}var l=new J.MathNode("mtable",n),u=e.arraystretch===.5?.1:.16+e.arraystretch-1+(e.addJot?.09:0);l.setAttribute("rowspacing",se(u));var p="",c="";if(e.cols&&e.cols.length>0){var f=e.cols,g="",b=!1,x=0,T=f.length;f[0].type==="separator"&&(p+="top ",x=1),f[f.length-1].type==="separator"&&(p+="bottom ",T-=1);for(var y=x;y<T;y++)f[y].type==="align"?(c+=W0[f[y].align],b&&(g+="none "),b=!0):f[y].type==="separator"&&b&&(g+=f[y].separator==="|"?"solid ":"dashed ",b=!1);l.setAttribute("columnalign",c.trim()),/[sd]/.test(g)&&l.setAttribute("columnlines",g.trim())}if(e.colSeparationType==="align"){for(var _=e.cols||[],B="",z=1;z<_.length;z++)B+=z%2?"0em ":"1em ";l.setAttribute("columnspacing",B.trim())}else e.colSeparationType==="alignat"||e.colSeparationType==="gather"?l.setAttribute("columnspacing","0em"):e.colSeparationType==="small"?l.setAttribute("columnspacing","0.2778em"):e.colSeparationType==="CD"?l.setAttribute("columnspacing","0.5em"):l.setAttribute("columnspacing","1em");var q="",D=e.hLinesBeforeRow;p+=D[0].length>0?"left ":"",p+=D[D.length-1].length>0?"right ":"";for(var N=1;N<D.length-1;N++)q+=D[N].length===0?"none ":D[N][0]?"dashed ":"solid ";return/[sd]/.test(q)&&l.setAttribute("rowlines",q.trim()),p!==""&&(l=new J.MathNode("menclose",[l]),l.setAttribute("notation",p.trim())),e.arraystretch&&e.arraystretch<1&&(l=new J.MathNode("mstyle",[l]),l.setAttribute("scriptlevel","1")),l},xd=function(e,t){e.envName.indexOf("ed")===-1&&Ar(e);var n=[],s=e.envName.indexOf("at")>-1?"alignat":"align",a=e.envName==="split",r=ns(e.parser,{cols:n,addJot:!0,autoTag:a?void 0:fi(e.envName),emptySingleRow:!0,colSeparationType:s,maxNumCols:a?2:void 0,leqno:e.parser.settings.leqno},"display"),o,i=0,h={type:"ordgroup",mode:e.mode,body:[]};if(t[0]&&t[0].type==="ordgroup"){for(var l="",u=0;u<t[0].body.length;u++){var p=Me(t[0].body[u],"textord");l+=p.text}o=Number(l),i=o*2}var c=!i;r.body.forEach(function(x){for(var T=1;T<x.length;T+=2){var y=Me(x[T],"styling"),_=Me(y.body[0],"ordgroup");_.body.unshift(h)}if(c)i<x.length&&(i=x.length);else{var B=x.length/2;if(o<B)throw new X("Too many math in a row: "+("expected "+o+", but got "+B),x[0])}});for(var f=0;f<i;++f){var g="r",b=0;f%2===1?g="l":f>0&&c&&(b=1),n[f]={type:"align",align:g,pregap:b,postgap:0}}return r.colSeparationType=c?"align":"alignat",r};fn({type:"array",names:["array","darray"],props:{numArgs:1},handler(e,t){var n=$r(t[0]),s=n?[t[0]]:Me(t[0],"ordgroup").body,a=s.map(function(o){var i=di(o),h=i.text;if("lcr".indexOf(h)!==-1)return{type:"align",align:h};if(h==="|")return{type:"separator",separator:"|"};if(h===":")return{type:"separator",separator:":"};throw new X("Unknown column alignment: "+h,o)}),r={cols:a,hskipBeforeAndAfter:!0,maxNumCols:a.length};return ns(e.parser,r,gi(e.envName))},htmlBuilder:gn,mathmlBuilder:wn});fn({type:"array",names:["matrix","pmatrix","bmatrix","Bmatrix","vmatrix","Vmatrix","matrix*","pmatrix*","bmatrix*","Bmatrix*","vmatrix*","Vmatrix*"],props:{numArgs:0},handler(e){var t={matrix:null,pmatrix:["(",")"],bmatrix:["[","]"],Bmatrix:["\\{","\\}"],vmatrix:["|","|"],Vmatrix:["\\Vert","\\Vert"]}[e.envName.replace("*","")],n="c",s={hskipBeforeAndAfter:!1,cols:[{type:"align",align:n}]};if(e.envName.charAt(e.envName.length-1)==="*"){var a=e.parser;if(a.consumeSpaces(),a.fetch().text==="["){if(a.consume(),a.consumeSpaces(),n=a.fetch().text,"lcr".indexOf(n)===-1)throw new X("Expected l or c or r",a.nextToken);a.consume(),a.consumeSpaces(),a.expect("]"),a.consume(),s.cols=[{type:"align",align:n}]}}var r=ns(e.parser,s,gi(e.envName)),o=Math.max(0,...r.body.map(i=>i.length));return r.cols=new Array(o).fill({type:"align",align:n}),t?{type:"leftright",mode:e.mode,body:[r],left:t[0],right:t[1],rightColor:void 0}:r},htmlBuilder:gn,mathmlBuilder:wn});fn({type:"array",names:["smallmatrix"],props:{numArgs:0},handler(e){var t={arraystretch:.5},n=ns(e.parser,t,"script");return n.colSeparationType="small",n},htmlBuilder:gn,mathmlBuilder:wn});fn({type:"array",names:["subarray"],props:{numArgs:1},handler(e,t){var n=$r(t[0]),s=n?[t[0]]:Me(t[0],"ordgroup").body,a=s.map(function(o){var i=di(o),h=i.text;if("lc".indexOf(h)!==-1)return{type:"align",align:h};throw new X("Unknown column alignment: "+h,o)});if(a.length>1)throw new X("{subarray} can contain only one column");var r={cols:a,hskipBeforeAndAfter:!1,arraystretch:.5};if(r=ns(e.parser,r,"script"),r.body.length>0&&r.body[0].length>1)throw new X("{subarray} can contain only one column");return r},htmlBuilder:gn,mathmlBuilder:wn});fn({type:"array",names:["cases","dcases","rcases","drcases"],props:{numArgs:0},handler(e){var t={arraystretch:1.2,cols:[{type:"align",align:"l",pregap:0,postgap:1},{type:"align",align:"l",pregap:0,postgap:0}]},n=ns(e.parser,t,gi(e.envName));return{type:"leftright",mode:e.mode,body:[n],left:e.envName.indexOf("r")>-1?".":"\\{",right:e.envName.indexOf("r")>-1?"\\}":".",rightColor:void 0}},htmlBuilder:gn,mathmlBuilder:wn});fn({type:"array",names:["align","align*","aligned","split"],props:{numArgs:0},handler:xd,htmlBuilder:gn,mathmlBuilder:wn});fn({type:"array",names:["gathered","gather","gather*"],props:{numArgs:0},handler(e){we.contains(["gather","gather*"],e.envName)&&Ar(e);var t={cols:[{type:"align",align:"c"}],addJot:!0,colSeparationType:"gather",autoTag:fi(e.envName),emptySingleRow:!0,leqno:e.parser.settings.leqno};return ns(e.parser,t,"display")},htmlBuilder:gn,mathmlBuilder:wn});fn({type:"array",names:["alignat","alignat*","alignedat"],props:{numArgs:1},handler:xd,htmlBuilder:gn,mathmlBuilder:wn});fn({type:"array",names:["equation","equation*"],props:{numArgs:0},handler(e){Ar(e);var t={autoTag:fi(e.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:e.parser.settings.leqno};return ns(e.parser,t,"display")},htmlBuilder:gn,mathmlBuilder:wn});fn({type:"array",names:["CD"],props:{numArgs:0},handler(e){return Ar(e),I0(e.parser)},htmlBuilder:gn,mathmlBuilder:wn});v("\\nonumber","\\gdef\\@eqnsw{0}");v("\\notag","\\nonumber");le({type:"text",names:["\\hline","\\hdashline"],props:{numArgs:0,allowedInText:!0,allowedInMath:!0},handler(e,t){throw new X(e.funcName+" valid only within array environment")}});var xc=vd;le({type:"environment",names:["\\begin","\\end"],props:{numArgs:1,argTypes:["text"]},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];if(a.type!=="ordgroup")throw new X("Invalid environment name",a);for(var r="",o=0;o<a.body.length;++o)r+=Me(a.body[o],"textord").text;if(s==="\\begin"){if(!xc.hasOwnProperty(r))throw new X("No such environment: "+r,a);var i=xc[r],{args:h,optArgs:l}=n.parseArguments("\\begin{"+r+"}",i),u={mode:n.mode,envName:r,parser:n},p=i.handler(u,h,l);n.expect("\\end",!1);var c=n.nextToken,f=Me(n.parseFunction(),"environment");if(f.name!==r)throw new X("Mismatch: \\begin{"+r+"} matched by \\end{"+f.name+"}",c);return p}return{type:"environment",mode:n.mode,name:r,nameGroup:a}}});var $d=(e,t)=>{var n=e.font,s=t.withFont(n);return je(e.body,s)},Td=(e,t)=>{var n=e.font,s=t.withFont(n);return He(e.body,s)},$c={"\\Bbb":"\\mathbb","\\bold":"\\mathbf","\\frak":"\\mathfrak","\\bm":"\\boldsymbol"};le({type:"font",names:["\\mathrm","\\mathit","\\mathbf","\\mathnormal","\\mathsfit","\\mathbb","\\mathcal","\\mathfrak","\\mathscr","\\mathsf","\\mathtt","\\Bbb","\\bold","\\frak"],props:{numArgs:1,allowedInArgument:!0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=vr(t[0]),r=s;return r in $c&&(r=$c[r]),{type:"font",mode:n.mode,font:r.slice(1),body:a}},htmlBuilder:$d,mathmlBuilder:Td});le({type:"mclass",names:["\\boldsymbol","\\bm"],props:{numArgs:1},handler:(e,t)=>{var{parser:n}=e,s=t[0],a=we.isCharacterBox(s);return{type:"mclass",mode:n.mode,mclass:Tr(s),body:[{type:"font",mode:n.mode,font:"boldsymbol",body:s}],isCharacterBox:a}}});le({type:"font",names:["\\rm","\\sf","\\tt","\\bf","\\it","\\cal"],props:{numArgs:0,allowedInText:!0},handler:(e,t)=>{var{parser:n,funcName:s,breakOnTokenText:a}=e,{mode:r}=n,o=n.parseExpression(!0,a),i="math"+s.slice(1);return{type:"font",mode:r,font:i,body:{type:"ordgroup",mode:n.mode,body:o}}},htmlBuilder:$d,mathmlBuilder:Td});var Sd=(e,t)=>{var n=t;return e==="display"?n=n.id>=ve.SCRIPT.id?n.text():ve.DISPLAY:e==="text"&&n.size===ve.DISPLAY.size?n=ve.TEXT:e==="script"?n=ve.SCRIPT:e==="scriptscript"&&(n=ve.SCRIPTSCRIPT),n},wi=(e,t)=>{var n=Sd(e.size,t.style),s=n.fracNum(),a=n.fracDen(),r;r=t.havingStyle(s);var o=je(e.numer,r,t);if(e.continued){var i=8.5/t.fontMetrics().ptPerEm,h=3.5/t.fontMetrics().ptPerEm;o.height=o.height<i?i:o.height,o.depth=o.depth<h?h:o.depth}r=t.havingStyle(a);var l=je(e.denom,r,t),u,p,c;e.hasBarLine?(e.barSize?(p=Je(e.barSize,t),u=j.makeLineSpan("frac-line",t,p)):u=j.makeLineSpan("frac-line",t),p=u.height,c=u.height):(u=null,p=0,c=t.fontMetrics().defaultRuleThickness);var f,g,b;n.size===ve.DISPLAY.size||e.size==="display"?(f=t.fontMetrics().num1,p>0?g=3*c:g=7*c,b=t.fontMetrics().denom1):(p>0?(f=t.fontMetrics().num2,g=c):(f=t.fontMetrics().num3,g=3*c),b=t.fontMetrics().denom2);var x;if(u){var T=t.fontMetrics().axisHeight;f-o.depth-(T+.5*p)<g&&(f+=g-(f-o.depth-(T+.5*p))),T-.5*p-(l.height-b)<g&&(b+=g-(T-.5*p-(l.height-b)));var y=-(T-.5*p);x=j.makeVList({positionType:"individualShift",children:[{type:"elem",elem:l,shift:b},{type:"elem",elem:u,shift:y},{type:"elem",elem:o,shift:-f}]},t)}else{var _=f-o.depth-(l.height-b);_<g&&(f+=.5*(g-_),b+=.5*(g-_)),x=j.makeVList({positionType:"individualShift",children:[{type:"elem",elem:l,shift:b},{type:"elem",elem:o,shift:-f}]},t)}r=t.havingStyle(n),x.height*=r.sizeMultiplier/t.sizeMultiplier,x.depth*=r.sizeMultiplier/t.sizeMultiplier;var B;n.size===ve.DISPLAY.size?B=t.fontMetrics().delim1:n.size===ve.SCRIPTSCRIPT.size?B=t.havingStyle(ve.SCRIPT).fontMetrics().delim2:B=t.fontMetrics().delim2;var z,q;return e.leftDelim==null?z=$a(t,["mopen"]):z=qn.customSizedDelim(e.leftDelim,B,!0,t.havingStyle(n),e.mode,["mopen"]),e.continued?q=j.makeSpan([]):e.rightDelim==null?q=$a(t,["mclose"]):q=qn.customSizedDelim(e.rightDelim,B,!0,t.havingStyle(n),e.mode,["mclose"]),j.makeSpan(["mord"].concat(r.sizingClasses(t)),[z,j.makeSpan(["mfrac"],[x]),q],t)},yi=(e,t)=>{var n=new J.MathNode("mfrac",[He(e.numer,t),He(e.denom,t)]);if(!e.hasBarLine)n.setAttribute("linethickness","0px");else if(e.barSize){var s=Je(e.barSize,t);n.setAttribute("linethickness",se(s))}var a=Sd(e.size,t.style);if(a.size!==t.style.size){n=new J.MathNode("mstyle",[n]);var r=a.size===ve.DISPLAY.size?"true":"false";n.setAttribute("displaystyle",r),n.setAttribute("scriptlevel","0")}if(e.leftDelim!=null||e.rightDelim!=null){var o=[];if(e.leftDelim!=null){var i=new J.MathNode("mo",[new J.TextNode(e.leftDelim.replace("\\",""))]);i.setAttribute("fence","true"),o.push(i)}if(o.push(n),e.rightDelim!=null){var h=new J.MathNode("mo",[new J.TextNode(e.rightDelim.replace("\\",""))]);h.setAttribute("fence","true"),o.push(h)}return li(o)}return n};le({type:"genfrac",names:["\\dfrac","\\frac","\\tfrac","\\dbinom","\\binom","\\tbinom","\\\\atopfrac","\\\\bracefrac","\\\\brackfrac"],props:{numArgs:2,allowedInArgument:!0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0],r=t[1],o,i=null,h=null,l="auto";switch(s){case"\\dfrac":case"\\frac":case"\\tfrac":o=!0;break;case"\\\\atopfrac":o=!1;break;case"\\dbinom":case"\\binom":case"\\tbinom":o=!1,i="(",h=")";break;case"\\\\bracefrac":o=!1,i="\\{",h="\\}";break;case"\\\\brackfrac":o=!1,i="[",h="]";break;default:throw new Error("Unrecognized genfrac command")}switch(s){case"\\dfrac":case"\\dbinom":l="display";break;case"\\tfrac":case"\\tbinom":l="text";break}return{type:"genfrac",mode:n.mode,continued:!1,numer:a,denom:r,hasBarLine:o,leftDelim:i,rightDelim:h,size:l,barSize:null}},htmlBuilder:wi,mathmlBuilder:yi});le({type:"genfrac",names:["\\cfrac"],props:{numArgs:2},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0],r=t[1];return{type:"genfrac",mode:n.mode,continued:!0,numer:a,denom:r,hasBarLine:!0,leftDelim:null,rightDelim:null,size:"display",barSize:null}}});le({type:"infix",names:["\\over","\\choose","\\atop","\\brace","\\brack"],props:{numArgs:0,infix:!0},handler(e){var{parser:t,funcName:n,token:s}=e,a;switch(n){case"\\over":a="\\frac";break;case"\\choose":a="\\binom";break;case"\\atop":a="\\\\atopfrac";break;case"\\brace":a="\\\\bracefrac";break;case"\\brack":a="\\\\brackfrac";break;default:throw new Error("Unrecognized infix genfrac command")}return{type:"infix",mode:t.mode,replaceWith:a,token:s}}});var Tc=["display","text","script","scriptscript"],Sc=function(e){var t=null;return e.length>0&&(t=e,t=t==="."?null:t),t};le({type:"genfrac",names:["\\genfrac"],props:{numArgs:6,allowedInArgument:!0,argTypes:["math","math","size","text","math","math"]},handler(e,t){var{parser:n}=e,s=t[4],a=t[5],r=vr(t[0]),o=r.type==="atom"&&r.family==="open"?Sc(r.text):null,i=vr(t[1]),h=i.type==="atom"&&i.family==="close"?Sc(i.text):null,l=Me(t[2],"size"),u,p=null;l.isBlank?u=!0:(p=l.value,u=p.number>0);var c="auto",f=t[3];if(f.type==="ordgroup"){if(f.body.length>0){var g=Me(f.body[0],"textord");c=Tc[Number(g.text)]}}else f=Me(f,"textord"),c=Tc[Number(f.text)];return{type:"genfrac",mode:n.mode,numer:s,denom:a,continued:!1,hasBarLine:u,barSize:p,leftDelim:o,rightDelim:h,size:c}},htmlBuilder:wi,mathmlBuilder:yi});le({type:"infix",names:["\\above"],props:{numArgs:1,argTypes:["size"],infix:!0},handler(e,t){var{parser:n,funcName:s,token:a}=e;return{type:"infix",mode:n.mode,replaceWith:"\\\\abovefrac",size:Me(t[0],"size").value,token:a}}});le({type:"genfrac",names:["\\\\abovefrac"],props:{numArgs:3,argTypes:["math","size","math"]},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0],r=vu(Me(t[1],"infix").size),o=t[2],i=r.number>0;return{type:"genfrac",mode:n.mode,numer:a,denom:o,continued:!1,hasBarLine:i,barSize:r,leftDelim:null,rightDelim:null,size:"auto"}},htmlBuilder:wi,mathmlBuilder:yi});var Ad=(e,t)=>{var n=t.style,s,a;e.type==="supsub"?(s=e.sup?je(e.sup,t.havingStyle(n.sup()),t):je(e.sub,t.havingStyle(n.sub()),t),a=Me(e.base,"horizBrace")):a=Me(e,"horizBrace");var r=je(a.base,t.havingBaseStyle(ve.DISPLAY)),o=Bn.svgSpan(a,t),i;if(a.isOver?(i=j.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:r},{type:"kern",size:.1},{type:"elem",elem:o}]},t),i.children[0].children[0].children[1].classes.push("svg-align")):(i=j.makeVList({positionType:"bottom",positionData:r.depth+.1+o.height,children:[{type:"elem",elem:o},{type:"kern",size:.1},{type:"elem",elem:r}]},t),i.children[0].children[0].children[0].classes.push("svg-align")),s){var h=j.makeSpan(["mord",a.isOver?"mover":"munder"],[i],t);a.isOver?i=j.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:h},{type:"kern",size:.2},{type:"elem",elem:s}]},t):i=j.makeVList({positionType:"bottom",positionData:h.depth+.2+s.height+s.depth,children:[{type:"elem",elem:s},{type:"kern",size:.2},{type:"elem",elem:h}]},t)}return j.makeSpan(["mord",a.isOver?"mover":"munder"],[i],t)},Y0=(e,t)=>{var n=Bn.mathMLnode(e.label);return new J.MathNode(e.isOver?"mover":"munder",[He(e.base,t),n])};le({type:"horizBrace",names:["\\overbrace","\\underbrace"],props:{numArgs:1},handler(e,t){var{parser:n,funcName:s}=e;return{type:"horizBrace",mode:n.mode,label:s,isOver:/^\\over/.test(s),base:t[0]}},htmlBuilder:Ad,mathmlBuilder:Y0});le({type:"href",names:["\\href"],props:{numArgs:2,argTypes:["url","original"],allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[1],a=Me(t[0],"url").url;return n.settings.isTrusted({command:"\\href",url:a})?{type:"href",mode:n.mode,href:a,body:rt(s)}:n.formatUnsupportedCmd("\\href")},htmlBuilder:(e,t)=>{var n=pt(e.body,t,!1);return j.makeAnchor(e.href,[],n,t)},mathmlBuilder:(e,t)=>{var n=ts(e.body,t);return n instanceof Bt||(n=new Bt("mrow",[n])),n.setAttribute("href",e.href),n}});le({type:"href",names:["\\url"],props:{numArgs:1,argTypes:["url"],allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=Me(t[0],"url").url;if(!n.settings.isTrusted({command:"\\url",url:s}))return n.formatUnsupportedCmd("\\url");for(var a=[],r=0;r<s.length;r++){var o=s[r];o==="~"&&(o="\\textasciitilde"),a.push({type:"textord",mode:"text",text:o})}var i={type:"text",mode:n.mode,font:"\\texttt",body:a};return{type:"href",mode:n.mode,href:s,body:rt(i)}}});le({type:"hbox",names:["\\hbox"],props:{numArgs:1,argTypes:["text"],allowedInText:!0,primitive:!0},handler(e,t){var{parser:n}=e;return{type:"hbox",mode:n.mode,body:rt(t[0])}},htmlBuilder(e,t){var n=pt(e.body,t,!1);return j.makeFragment(n)},mathmlBuilder(e,t){return new J.MathNode("mrow",qt(e.body,t))}});le({type:"html",names:["\\htmlClass","\\htmlId","\\htmlStyle","\\htmlData"],props:{numArgs:2,argTypes:["raw","original"],allowedInText:!0},handler:(e,t)=>{var{parser:n,funcName:s,token:a}=e,r=Me(t[0],"raw").string,o=t[1];n.settings.strict&&n.settings.reportNonstrict("htmlExtension","HTML extension is disabled on strict mode");var i,h={};switch(s){case"\\htmlClass":h.class=r,i={command:"\\htmlClass",class:r};break;case"\\htmlId":h.id=r,i={command:"\\htmlId",id:r};break;case"\\htmlStyle":h.style=r,i={command:"\\htmlStyle",style:r};break;case"\\htmlData":{for(var l=r.split(","),u=0;u<l.length;u++){var p=l[u].split("=");if(p.length!==2)throw new X("Error parsing key-value for \\htmlData");h["data-"+p[0].trim()]=p[1].trim()}i={command:"\\htmlData",attributes:h};break}default:throw new Error("Unrecognized html command")}return n.settings.isTrusted(i)?{type:"html",mode:n.mode,attributes:h,body:rt(o)}:n.formatUnsupportedCmd(s)},htmlBuilder:(e,t)=>{var n=pt(e.body,t,!1),s=["enclosing"];e.attributes.class&&s.push(...e.attributes.class.trim().split(/\s+/));var a=j.makeSpan(s,n,t);for(var r in e.attributes)r!=="class"&&e.attributes.hasOwnProperty(r)&&a.setAttribute(r,e.attributes[r]);return a},mathmlBuilder:(e,t)=>ts(e.body,t)});le({type:"htmlmathml",names:["\\html@mathml"],props:{numArgs:2,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e;return{type:"htmlmathml",mode:n.mode,html:rt(t[0]),mathml:rt(t[1])}},htmlBuilder:(e,t)=>{var n=pt(e.html,t,!1);return j.makeFragment(n)},mathmlBuilder:(e,t)=>ts(e.mathml,t)});var Wo=function(e){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))return{number:+e,unit:"bp"};var t=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);if(!t)throw new X("Invalid size: '"+e+"' in \\includegraphics");var n={number:+(t[1]+t[2]),unit:t[3]};if(!Yc(n))throw new X("Invalid unit: '"+n.unit+"' in \\includegraphics.");return n};le({type:"includegraphics",names:["\\includegraphics"],props:{numArgs:1,numOptionalArgs:1,argTypes:["raw","url"],allowedInText:!1},handler:(e,t,n)=>{var{parser:s}=e,a={number:0,unit:"em"},r={number:.9,unit:"em"},o={number:0,unit:"em"},i="";if(n[0])for(var h=Me(n[0],"raw").string,l=h.split(","),u=0;u<l.length;u++){var p=l[u].split("=");if(p.length===2){var c=p[1].trim();switch(p[0].trim()){case"alt":i=c;break;case"width":a=Wo(c);break;case"height":r=Wo(c);break;case"totalheight":o=Wo(c);break;default:throw new X("Invalid key: '"+p[0]+"' in \\includegraphics.")}}}var f=Me(t[0],"url").url;return i===""&&(i=f,i=i.replace(/^.*[\\/]/,""),i=i.substring(0,i.lastIndexOf("."))),s.settings.isTrusted({command:"\\includegraphics",url:f})?{type:"includegraphics",mode:s.mode,alt:i,width:a,height:r,totalheight:o,src:f}:s.formatUnsupportedCmd("\\includegraphics")},htmlBuilder:(e,t)=>{var n=Je(e.height,t),s=0;e.totalheight.number>0&&(s=Je(e.totalheight,t)-n);var a=0;e.width.number>0&&(a=Je(e.width,t));var r={height:se(n+s)};a>0&&(r.width=se(a)),s>0&&(r.verticalAlign=se(-s));var o=new Yu(e.src,e.alt,r);return o.height=n,o.depth=s,o},mathmlBuilder:(e,t)=>{var n=new J.MathNode("mglyph",[]);n.setAttribute("alt",e.alt);var s=Je(e.height,t),a=0;if(e.totalheight.number>0&&(a=Je(e.totalheight,t)-s,n.setAttribute("valign",se(-a))),n.setAttribute("height",se(s+a)),e.width.number>0){var r=Je(e.width,t);n.setAttribute("width",se(r))}return n.setAttribute("src",e.src),n}});le({type:"kern",names:["\\kern","\\mkern","\\hskip","\\mskip"],props:{numArgs:1,argTypes:["size"],primitive:!0,allowedInText:!0},handler(e,t){var{parser:n,funcName:s}=e,a=Me(t[0],"size");if(n.settings.strict){var r=s[1]==="m",o=a.value.unit==="mu";r?(o||n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+s+" supports only mu units, "+("not "+a.value.unit+" units")),n.mode!=="math"&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+s+" works only in math mode")):o&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+s+" doesn't support mu units")}return{type:"kern",mode:n.mode,dimension:a.value}},htmlBuilder(e,t){return j.makeGlue(e.dimension,t)},mathmlBuilder(e,t){var n=Je(e.dimension,t);return new J.SpaceNode(n)}});le({type:"lap",names:["\\mathllap","\\mathrlap","\\mathclap"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0];return{type:"lap",mode:n.mode,alignment:s.slice(5),body:a}},htmlBuilder:(e,t)=>{var n;e.alignment==="clap"?(n=j.makeSpan([],[je(e.body,t)]),n=j.makeSpan(["inner"],[n],t)):n=j.makeSpan(["inner"],[je(e.body,t)]);var s=j.makeSpan(["fix"],[]),a=j.makeSpan([e.alignment],[n,s],t),r=j.makeSpan(["strut"]);return r.style.height=se(a.height+a.depth),a.depth&&(r.style.verticalAlign=se(-a.depth)),a.children.unshift(r),a=j.makeSpan(["thinbox"],[a],t),j.makeSpan(["mord","vbox"],[a],t)},mathmlBuilder:(e,t)=>{var n=new J.MathNode("mpadded",[He(e.body,t)]);if(e.alignment!=="rlap"){var s=e.alignment==="llap"?"-1":"-0.5";n.setAttribute("lspace",s+"width")}return n.setAttribute("width","0px"),n}});le({type:"styling",names:["\\(","$"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(e,t){var{funcName:n,parser:s}=e,a=s.mode;s.switchMode("math");var r=n==="\\("?"\\)":"$",o=s.parseExpression(!1,r);return s.expect(r),s.switchMode(a),{type:"styling",mode:s.mode,style:"text",body:o}}});le({type:"text",names:["\\)","\\]"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(e,t){throw new X("Mismatched "+e.funcName)}});var Ac=(e,t)=>{switch(t.style.size){case ve.DISPLAY.size:return e.display;case ve.TEXT.size:return e.text;case ve.SCRIPT.size:return e.script;case ve.SCRIPTSCRIPT.size:return e.scriptscript;default:return e.text}};le({type:"mathchoice",names:["\\mathchoice"],props:{numArgs:4,primitive:!0},handler:(e,t)=>{var{parser:n}=e;return{type:"mathchoice",mode:n.mode,display:rt(t[0]),text:rt(t[1]),script:rt(t[2]),scriptscript:rt(t[3])}},htmlBuilder:(e,t)=>{var n=Ac(e,t),s=pt(n,t,!1);return j.makeFragment(s)},mathmlBuilder:(e,t)=>{var n=Ac(e,t);return ts(n,t)}});var Cd=(e,t,n,s,a,r,o)=>{e=j.makeSpan([],[e]);var i=n&&we.isCharacterBox(n),h,l;if(t){var u=je(t,s.havingStyle(a.sup()),s);l={elem:u,kern:Math.max(s.fontMetrics().bigOpSpacing1,s.fontMetrics().bigOpSpacing3-u.depth)}}if(n){var p=je(n,s.havingStyle(a.sub()),s);h={elem:p,kern:Math.max(s.fontMetrics().bigOpSpacing2,s.fontMetrics().bigOpSpacing4-p.height)}}var c;if(l&&h){var f=s.fontMetrics().bigOpSpacing5+h.elem.height+h.elem.depth+h.kern+e.depth+o;c=j.makeVList({positionType:"bottom",positionData:f,children:[{type:"kern",size:s.fontMetrics().bigOpSpacing5},{type:"elem",elem:h.elem,marginLeft:se(-r)},{type:"kern",size:h.kern},{type:"elem",elem:e},{type:"kern",size:l.kern},{type:"elem",elem:l.elem,marginLeft:se(r)},{type:"kern",size:s.fontMetrics().bigOpSpacing5}]},s)}else if(h){var g=e.height-o;c=j.makeVList({positionType:"top",positionData:g,children:[{type:"kern",size:s.fontMetrics().bigOpSpacing5},{type:"elem",elem:h.elem,marginLeft:se(-r)},{type:"kern",size:h.kern},{type:"elem",elem:e}]},s)}else if(l){var b=e.depth+o;c=j.makeVList({positionType:"bottom",positionData:b,children:[{type:"elem",elem:e},{type:"kern",size:l.kern},{type:"elem",elem:l.elem,marginLeft:se(r)},{type:"kern",size:s.fontMetrics().bigOpSpacing5}]},s)}else return e;var x=[c];if(h&&r!==0&&!i){var T=j.makeSpan(["mspace"],[],s);T.style.marginRight=se(r),x.unshift(T)}return j.makeSpan(["mop","op-limits"],x,s)},Ed=["\\smallint"],Us=(e,t)=>{var n,s,a=!1,r;e.type==="supsub"?(n=e.sup,s=e.sub,r=Me(e.base,"op"),a=!0):r=Me(e,"op");var o=t.style,i=!1;o.size===ve.DISPLAY.size&&r.symbol&&!we.contains(Ed,r.name)&&(i=!0);var h;if(r.symbol){var l=i?"Size2-Regular":"Size1-Regular",u="";if((r.name==="\\oiint"||r.name==="\\oiiint")&&(u=r.name.slice(1),r.name=u==="oiint"?"\\iint":"\\iiint"),h=j.makeSymbol(r.name,l,"math",t,["mop","op-symbol",i?"large-op":"small-op"]),u.length>0){var p=h.italic,c=j.staticSvg(u+"Size"+(i?"2":"1"),t);h=j.makeVList({positionType:"individualShift",children:[{type:"elem",elem:h,shift:0},{type:"elem",elem:c,shift:i?.08:0}]},t),r.name="\\"+u,h.classes.unshift("mop"),h.italic=p}}else if(r.body){var f=pt(r.body,t,!0);f.length===1&&f[0]instanceof Kt?(h=f[0],h.classes[0]="mop"):h=j.makeSpan(["mop"],f,t)}else{for(var g=[],b=1;b<r.name.length;b++)g.push(j.mathsym(r.name[b],r.mode,t));h=j.makeSpan(["mop"],g,t)}var x=0,T=0;return(h instanceof Kt||r.name==="\\oiint"||r.name==="\\oiiint")&&!r.suppressBaseShift&&(x=(h.height-h.depth)/2-t.fontMetrics().axisHeight,T=h.italic),a?Cd(h,n,s,t,o,T,x):(x&&(h.style.position="relative",h.style.top=se(x)),h)},Aa=(e,t)=>{var n;if(e.symbol)n=new Bt("mo",[Jt(e.name,e.mode)]),we.contains(Ed,e.name)&&n.setAttribute("largeop","false");else if(e.body)n=new Bt("mo",qt(e.body,t));else{n=new Bt("mi",[new pn(e.name.slice(1))]);var s=new Bt("mo",[Jt("\u2061","text")]);e.parentIsSupSub?n=new Bt("mrow",[n,s]):n=nd([n,s])}return n},G0={"\u220F":"\\prod","\u2210":"\\coprod","\u2211":"\\sum","\u22C0":"\\bigwedge","\u22C1":"\\bigvee","\u22C2":"\\bigcap","\u22C3":"\\bigcup","\u2A00":"\\bigodot","\u2A01":"\\bigoplus","\u2A02":"\\bigotimes","\u2A04":"\\biguplus","\u2A06":"\\bigsqcup"};le({type:"op",names:["\\coprod","\\bigvee","\\bigwedge","\\biguplus","\\bigcap","\\bigcup","\\intop","\\prod","\\sum","\\bigotimes","\\bigoplus","\\bigodot","\\bigsqcup","\\smallint","\u220F","\u2210","\u2211","\u22C0","\u22C1","\u22C2","\u22C3","\u2A00","\u2A01","\u2A02","\u2A04","\u2A06"],props:{numArgs:0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=s;return a.length===1&&(a=G0[a]),{type:"op",mode:n.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:a}},htmlBuilder:Us,mathmlBuilder:Aa});le({type:"op",names:["\\mathop"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"op",mode:n.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:rt(s)}},htmlBuilder:Us,mathmlBuilder:Aa});var U0={"\u222B":"\\int","\u222C":"\\iint","\u222D":"\\iiint","\u222E":"\\oint","\u222F":"\\oiint","\u2230":"\\oiiint"};le({type:"op",names:["\\arcsin","\\arccos","\\arctan","\\arctg","\\arcctg","\\arg","\\ch","\\cos","\\cosec","\\cosh","\\cot","\\cotg","\\coth","\\csc","\\ctg","\\cth","\\deg","\\dim","\\exp","\\hom","\\ker","\\lg","\\ln","\\log","\\sec","\\sin","\\sinh","\\sh","\\tan","\\tanh","\\tg","\\th"],props:{numArgs:0},handler(e){var{parser:t,funcName:n}=e;return{type:"op",mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:Us,mathmlBuilder:Aa});le({type:"op",names:["\\det","\\gcd","\\inf","\\lim","\\max","\\min","\\Pr","\\sup"],props:{numArgs:0},handler(e){var{parser:t,funcName:n}=e;return{type:"op",mode:t.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:Us,mathmlBuilder:Aa});le({type:"op",names:["\\int","\\iint","\\iiint","\\oint","\\oiint","\\oiiint","\u222B","\u222C","\u222D","\u222E","\u222F","\u2230"],props:{numArgs:0},handler(e){var{parser:t,funcName:n}=e,s=n;return s.length===1&&(s=U0[s]),{type:"op",mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:s}},htmlBuilder:Us,mathmlBuilder:Aa});var Md=(e,t)=>{var n,s,a=!1,r;e.type==="supsub"?(n=e.sup,s=e.sub,r=Me(e.base,"operatorname"),a=!0):r=Me(e,"operatorname");var o;if(r.body.length>0){for(var i=r.body.map(p=>{var c=p.text;return typeof c=="string"?{type:"textord",mode:p.mode,text:c}:p}),h=pt(i,t.withFont("mathrm"),!0),l=0;l<h.length;l++){var u=h[l];u instanceof Kt&&(u.text=u.text.replace(/\u2212/,"-").replace(/\u2217/,"*"))}o=j.makeSpan(["mop"],h,t)}else o=j.makeSpan(["mop"],[],t);return a?Cd(o,n,s,t,t.style,0,0):o},V0=(e,t)=>{for(var n=qt(e.body,t.withFont("mathrm")),s=!0,a=0;a<n.length;a++){var r=n[a];if(!(r instanceof J.SpaceNode))if(r instanceof J.MathNode)switch(r.type){case"mi":case"mn":case"ms":case"mspace":case"mtext":break;case"mo":{var o=r.children[0];r.children.length===1&&o instanceof J.TextNode?o.text=o.text.replace(/\u2212/,"-").replace(/\u2217/,"*"):s=!1;break}default:s=!1}else s=!1}if(s){var i=n.map(u=>u.toText()).join("");n=[new J.TextNode(i)]}var h=new J.MathNode("mi",n);h.setAttribute("mathvariant","normal");var l=new J.MathNode("mo",[Jt("\u2061","text")]);return e.parentIsSupSub?new J.MathNode("mrow",[h,l]):J.newDocumentFragment([h,l])};le({type:"operatorname",names:["\\operatorname@","\\operatornamewithlimits"],props:{numArgs:1},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0];return{type:"operatorname",mode:n.mode,body:rt(a),alwaysHandleSupSub:s==="\\operatornamewithlimits",limits:!1,parentIsSupSub:!1}},htmlBuilder:Md,mathmlBuilder:V0});v("\\operatorname","\\@ifstar\\operatornamewithlimits\\operatorname@");vs({type:"ordgroup",htmlBuilder(e,t){return e.semisimple?j.makeFragment(pt(e.body,t,!1)):j.makeSpan(["mord"],pt(e.body,t,!0),t)},mathmlBuilder(e,t){return ts(e.body,t,!0)}});le({type:"overline",names:["\\overline"],props:{numArgs:1},handler(e,t){var{parser:n}=e,s=t[0];return{type:"overline",mode:n.mode,body:s}},htmlBuilder(e,t){var n=je(e.body,t.havingCrampedStyle()),s=j.makeLineSpan("overline-line",t),a=t.fontMetrics().defaultRuleThickness,r=j.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n},{type:"kern",size:3*a},{type:"elem",elem:s},{type:"kern",size:a}]},t);return j.makeSpan(["mord","overline"],[r],t)},mathmlBuilder(e,t){var n=new J.MathNode("mo",[new J.TextNode("\u203E")]);n.setAttribute("stretchy","true");var s=new J.MathNode("mover",[He(e.body,t),n]);return s.setAttribute("accent","true"),s}});le({type:"phantom",names:["\\phantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"phantom",mode:n.mode,body:rt(s)}},htmlBuilder:(e,t)=>{var n=pt(e.body,t.withPhantom(),!1);return j.makeFragment(n)},mathmlBuilder:(e,t)=>{var n=qt(e.body,t);return new J.MathNode("mphantom",n)}});le({type:"hphantom",names:["\\hphantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"hphantom",mode:n.mode,body:s}},htmlBuilder:(e,t)=>{var n=j.makeSpan([],[je(e.body,t.withPhantom())]);if(n.height=0,n.depth=0,n.children)for(var s=0;s<n.children.length;s++)n.children[s].height=0,n.children[s].depth=0;return n=j.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n}]},t),j.makeSpan(["mord"],[n],t)},mathmlBuilder:(e,t)=>{var n=qt(rt(e.body),t),s=new J.MathNode("mphantom",n),a=new J.MathNode("mpadded",[s]);return a.setAttribute("height","0px"),a.setAttribute("depth","0px"),a}});le({type:"vphantom",names:["\\vphantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"vphantom",mode:n.mode,body:s}},htmlBuilder:(e,t)=>{var n=j.makeSpan(["inner"],[je(e.body,t.withPhantom())]),s=j.makeSpan(["fix"],[]);return j.makeSpan(["mord","rlap"],[n,s],t)},mathmlBuilder:(e,t)=>{var n=qt(rt(e.body),t),s=new J.MathNode("mphantom",n),a=new J.MathNode("mpadded",[s]);return a.setAttribute("width","0px"),a}});le({type:"raisebox",names:["\\raisebox"],props:{numArgs:2,argTypes:["size","hbox"],allowedInText:!0},handler(e,t){var{parser:n}=e,s=Me(t[0],"size").value,a=t[1];return{type:"raisebox",mode:n.mode,dy:s,body:a}},htmlBuilder(e,t){var n=je(e.body,t),s=Je(e.dy,t);return j.makeVList({positionType:"shift",positionData:-s,children:[{type:"elem",elem:n}]},t)},mathmlBuilder(e,t){var n=new J.MathNode("mpadded",[He(e.body,t)]),s=e.dy.number+e.dy.unit;return n.setAttribute("voffset",s),n}});le({type:"internal",names:["\\relax"],props:{numArgs:0,allowedInText:!0,allowedInArgument:!0},handler(e){var{parser:t}=e;return{type:"internal",mode:t.mode}}});le({type:"rule",names:["\\rule"],props:{numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["size","size","size"]},handler(e,t,n){var{parser:s}=e,a=n[0],r=Me(t[0],"size"),o=Me(t[1],"size");return{type:"rule",mode:s.mode,shift:a&&Me(a,"size").value,width:r.value,height:o.value}},htmlBuilder(e,t){var n=j.makeSpan(["mord","rule"],[],t),s=Je(e.width,t),a=Je(e.height,t),r=e.shift?Je(e.shift,t):0;return n.style.borderRightWidth=se(s),n.style.borderTopWidth=se(a),n.style.bottom=se(r),n.width=s,n.height=a+r,n.depth=-r,n.maxFontSize=a*1.125*t.sizeMultiplier,n},mathmlBuilder(e,t){var n=Je(e.width,t),s=Je(e.height,t),a=e.shift?Je(e.shift,t):0,r=t.color&&t.getColor()||"black",o=new J.MathNode("mspace");o.setAttribute("mathbackground",r),o.setAttribute("width",se(n)),o.setAttribute("height",se(s));var i=new J.MathNode("mpadded",[o]);return a>=0?i.setAttribute("height",se(a)):(i.setAttribute("height",se(a)),i.setAttribute("depth",se(-a))),i.setAttribute("voffset",se(a)),i}});function Id(e,t,n){for(var s=pt(e,t,!1),a=t.sizeMultiplier/n.sizeMultiplier,r=0;r<s.length;r++){var o=s[r].classes.indexOf("sizing");o<0?Array.prototype.push.apply(s[r].classes,t.sizingClasses(n)):s[r].classes[o+1]==="reset-size"+t.size&&(s[r].classes[o+1]="reset-size"+n.size),s[r].height*=a,s[r].depth*=a}return j.makeFragment(s)}var Cc=["\\tiny","\\sixptsize","\\scriptsize","\\footnotesize","\\small","\\normalsize","\\large","\\Large","\\LARGE","\\huge","\\Huge"],Q0=(e,t)=>{var n=t.havingSize(e.size);return Id(e.body,n,t)};le({type:"sizing",names:Cc,props:{numArgs:0,allowedInText:!0},handler:(e,t)=>{var{breakOnTokenText:n,funcName:s,parser:a}=e,r=a.parseExpression(!1,n);return{type:"sizing",mode:a.mode,size:Cc.indexOf(s)+1,body:r}},htmlBuilder:Q0,mathmlBuilder:(e,t)=>{var n=t.havingSize(e.size),s=qt(e.body,n),a=new J.MathNode("mstyle",s);return a.setAttribute("mathsize",se(n.sizeMultiplier)),a}});le({type:"smash",names:["\\smash"],props:{numArgs:1,numOptionalArgs:1,allowedInText:!0},handler:(e,t,n)=>{var{parser:s}=e,a=!1,r=!1,o=n[0]&&Me(n[0],"ordgroup");if(o)for(var i="",h=0;h<o.body.length;++h){var l=o.body[h];if(i=l.text,i==="t")a=!0;else if(i==="b")r=!0;else{a=!1,r=!1;break}}else a=!0,r=!0;var u=t[0];return{type:"smash",mode:s.mode,body:u,smashHeight:a,smashDepth:r}},htmlBuilder:(e,t)=>{var n=j.makeSpan([],[je(e.body,t)]);if(!e.smashHeight&&!e.smashDepth)return n;if(e.smashHeight&&(n.height=0,n.children))for(var s=0;s<n.children.length;s++)n.children[s].height=0;if(e.smashDepth&&(n.depth=0,n.children))for(var a=0;a<n.children.length;a++)n.children[a].depth=0;var r=j.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n}]},t);return j.makeSpan(["mord"],[r],t)},mathmlBuilder:(e,t)=>{var n=new J.MathNode("mpadded",[He(e.body,t)]);return e.smashHeight&&n.setAttribute("height","0px"),e.smashDepth&&n.setAttribute("depth","0px"),n}});le({type:"sqrt",names:["\\sqrt"],props:{numArgs:1,numOptionalArgs:1},handler(e,t,n){var{parser:s}=e,a=n[0],r=t[0];return{type:"sqrt",mode:s.mode,body:r,index:a}},htmlBuilder(e,t){var n=je(e.body,t.havingCrampedStyle());n.height===0&&(n.height=t.fontMetrics().xHeight),n=j.wrapFragment(n,t);var s=t.fontMetrics(),a=s.defaultRuleThickness,r=a;t.style.id<ve.TEXT.id&&(r=t.fontMetrics().xHeight);var o=a+r/4,i=n.height+n.depth+o+a,{span:h,ruleWidth:l,advanceWidth:u}=qn.sqrtImage(i,t),p=h.height-l;p>n.height+n.depth+o&&(o=(o+p-n.height-n.depth)/2);var c=h.height-n.height-o-l;n.style.paddingLeft=se(u);var f=j.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n,wrapperClasses:["svg-align"]},{type:"kern",size:-(n.height+c)},{type:"elem",elem:h},{type:"kern",size:l}]},t);if(e.index){var g=t.havingStyle(ve.SCRIPTSCRIPT),b=je(e.index,g,t),x=.6*(f.height-f.depth),T=j.makeVList({positionType:"shift",positionData:-x,children:[{type:"elem",elem:b}]},t),y=j.makeSpan(["root"],[T]);return j.makeSpan(["mord","sqrt"],[y,f],t)}else return j.makeSpan(["mord","sqrt"],[f],t)},mathmlBuilder(e,t){var{body:n,index:s}=e;return s?new J.MathNode("mroot",[He(n,t),He(s,t)]):new J.MathNode("msqrt",[He(n,t)])}});var Ec={display:ve.DISPLAY,text:ve.TEXT,script:ve.SCRIPT,scriptscript:ve.SCRIPTSCRIPT};le({type:"styling",names:["\\displaystyle","\\textstyle","\\scriptstyle","\\scriptscriptstyle"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e,t){var{breakOnTokenText:n,funcName:s,parser:a}=e,r=a.parseExpression(!0,n),o=s.slice(1,s.length-5);return{type:"styling",mode:a.mode,style:o,body:r}},htmlBuilder(e,t){var n=Ec[e.style],s=t.havingStyle(n).withFont("");return Id(e.body,s,t)},mathmlBuilder(e,t){var n=Ec[e.style],s=t.havingStyle(n),a=qt(e.body,s),r=new J.MathNode("mstyle",a),o={display:["0","true"],text:["0","false"],script:["1","false"],scriptscript:["2","false"]},i=o[e.style];return r.setAttribute("scriptlevel",i[0]),r.setAttribute("displaystyle",i[1]),r}});var K0=function(e,t){var n=e.base;if(n)if(n.type==="op"){var s=n.limits&&(t.style.size===ve.DISPLAY.size||n.alwaysHandleSupSub);return s?Us:null}else if(n.type==="operatorname"){var a=n.alwaysHandleSupSub&&(t.style.size===ve.DISPLAY.size||n.limits);return a?Md:null}else{if(n.type==="accent")return we.isCharacterBox(n.base)?hi:null;if(n.type==="horizBrace"){var r=!e.sub;return r===n.isOver?Ad:null}else return null}else return null};vs({type:"supsub",htmlBuilder(e,t){var n=K0(e,t);if(n)return n(e,t);var{base:s,sup:a,sub:r}=e,o=je(s,t),i,h,l=t.fontMetrics(),u=0,p=0,c=s&&we.isCharacterBox(s);if(a){var f=t.havingStyle(t.style.sup());i=je(a,f,t),c||(u=o.height-f.fontMetrics().supDrop*f.sizeMultiplier/t.sizeMultiplier)}if(r){var g=t.havingStyle(t.style.sub());h=je(r,g,t),c||(p=o.depth+g.fontMetrics().subDrop*g.sizeMultiplier/t.sizeMultiplier)}var b;t.style===ve.DISPLAY?b=l.sup1:t.style.cramped?b=l.sup3:b=l.sup2;var x=t.sizeMultiplier,T=se(.5/l.ptPerEm/x),y=null;if(h){var _=e.base&&e.base.type==="op"&&e.base.name&&(e.base.name==="\\oiint"||e.base.name==="\\oiiint");(o instanceof Kt||_)&&(y=se(-o.italic))}var B;if(i&&h){u=Math.max(u,b,i.depth+.25*l.xHeight),p=Math.max(p,l.sub2);var z=l.defaultRuleThickness,q=4*z;if(u-i.depth-(h.height-p)<q){p=q-(u-i.depth)+h.height;var D=.8*l.xHeight-(u-i.depth);D>0&&(u+=D,p-=D)}var N=[{type:"elem",elem:h,shift:p,marginRight:T,marginLeft:y},{type:"elem",elem:i,shift:-u,marginRight:T}];B=j.makeVList({positionType:"individualShift",children:N},t)}else if(h){p=Math.max(p,l.sub1,h.height-.8*l.xHeight);var ne=[{type:"elem",elem:h,marginLeft:y,marginRight:T}];B=j.makeVList({positionType:"shift",positionData:p,children:ne},t)}else if(i)u=Math.max(u,b,i.depth+.25*l.xHeight),B=j.makeVList({positionType:"shift",positionData:-u,children:[{type:"elem",elem:i,marginRight:T}]},t);else throw new Error("supsub must have either sup or sub.");var oe=Xo(o,"right")||"mord";return j.makeSpan([oe],[o,j.makeSpan(["msupsub"],[B])],t)},mathmlBuilder(e,t){var n=!1,s,a;e.base&&e.base.type==="horizBrace"&&(a=!!e.sup,a===e.base.isOver&&(n=!0,s=e.base.isOver)),e.base&&(e.base.type==="op"||e.base.type==="operatorname")&&(e.base.parentIsSupSub=!0);var r=[He(e.base,t)];e.sub&&r.push(He(e.sub,t)),e.sup&&r.push(He(e.sup,t));var o;if(n)o=s?"mover":"munder";else if(e.sub)if(e.sup){var i=e.base;i&&i.type==="op"&&i.limits&&t.style===ve.DISPLAY||i&&i.type==="operatorname"&&i.alwaysHandleSupSub&&(t.style===ve.DISPLAY||i.limits)?o="munderover":o="msubsup"}else{var h=e.base;h&&h.type==="op"&&h.limits&&(t.style===ve.DISPLAY||h.alwaysHandleSupSub)||h&&h.type==="operatorname"&&h.alwaysHandleSupSub&&(h.limits||t.style===ve.DISPLAY)?o="munder":o="msub"}else{var l=e.base;l&&l.type==="op"&&l.limits&&(t.style===ve.DISPLAY||l.alwaysHandleSupSub)||l&&l.type==="operatorname"&&l.alwaysHandleSupSub&&(l.limits||t.style===ve.DISPLAY)?o="mover":o="msup"}return new J.MathNode(o,r)}});vs({type:"atom",htmlBuilder(e,t){return j.mathsym(e.text,e.mode,t,["m"+e.family])},mathmlBuilder(e,t){var n=new J.MathNode("mo",[Jt(e.text,e.mode)]);if(e.family==="bin"){var s=ci(e,t);s==="bold-italic"&&n.setAttribute("mathvariant",s)}else e.family==="punct"?n.setAttribute("separator","true"):(e.family==="open"||e.family==="close")&&n.setAttribute("stretchy","false");return n}});var Dd={mi:"italic",mn:"normal",mtext:"normal"};vs({type:"mathord",htmlBuilder(e,t){return j.makeOrd(e,t,"mathord")},mathmlBuilder(e,t){var n=new J.MathNode("mi",[Jt(e.text,e.mode,t)]),s=ci(e,t)||"italic";return s!==Dd[n.type]&&n.setAttribute("mathvariant",s),n}});vs({type:"textord",htmlBuilder(e,t){return j.makeOrd(e,t,"textord")},mathmlBuilder(e,t){var n=Jt(e.text,e.mode,t),s=ci(e,t)||"normal",a;return e.mode==="text"?a=new J.MathNode("mtext",[n]):/[0-9]/.test(e.text)?a=new J.MathNode("mn",[n]):e.text==="\\prime"?a=new J.MathNode("mo",[n]):a=new J.MathNode("mi",[n]),s!==Dd[a.type]&&a.setAttribute("mathvariant",s),a}});var Yo={"\\nobreak":"nobreak","\\allowbreak":"allowbreak"},Go={" ":{},"\\ ":{},"~":{className:"nobreak"},"\\space":{},"\\nobreakspace":{className:"nobreak"}};vs({type:"spacing",htmlBuilder(e,t){if(Go.hasOwnProperty(e.text)){var n=Go[e.text].className||"";if(e.mode==="text"){var s=j.makeOrd(e,t,"textord");return s.classes.push(n),s}else return j.makeSpan(["mspace",n],[j.mathsym(e.text,e.mode,t)],t)}else{if(Yo.hasOwnProperty(e.text))return j.makeSpan(["mspace",Yo[e.text]],[],t);throw new X('Unknown type of space "'+e.text+'"')}},mathmlBuilder(e,t){var n;if(Go.hasOwnProperty(e.text))n=new J.MathNode("mtext",[new J.TextNode("\xA0")]);else{if(Yo.hasOwnProperty(e.text))return new J.MathNode("mspace");throw new X('Unknown type of space "'+e.text+'"')}return n}});var Mc=()=>{var e=new J.MathNode("mtd",[]);return e.setAttribute("width","50%"),e};vs({type:"tag",mathmlBuilder(e,t){var n=new J.MathNode("mtable",[new J.MathNode("mtr",[Mc(),new J.MathNode("mtd",[ts(e.body,t)]),Mc(),new J.MathNode("mtd",[ts(e.tag,t)])])]);return n.setAttribute("width","100%"),n}});var Ic={"\\text":void 0,"\\textrm":"textrm","\\textsf":"textsf","\\texttt":"texttt","\\textnormal":"textrm"},Dc={"\\textbf":"textbf","\\textmd":"textmd"},J0={"\\textit":"textit","\\textup":"textup"},_c=(e,t)=>{var n=e.font;if(n){if(Ic[n])return t.withTextFontFamily(Ic[n]);if(Dc[n])return t.withTextFontWeight(Dc[n]);if(n==="\\emph")return t.fontShape==="textit"?t.withTextFontShape("textup"):t.withTextFontShape("textit")}else return t;return t.withTextFontShape(J0[n])};le({type:"text",names:["\\text","\\textrm","\\textsf","\\texttt","\\textnormal","\\textbf","\\textmd","\\textit","\\textup","\\emph"],props:{numArgs:1,argTypes:["text"],allowedInArgument:!0,allowedInText:!0},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];return{type:"text",mode:n.mode,body:rt(a),font:s}},htmlBuilder(e,t){var n=_c(e,t),s=pt(e.body,n,!0);return j.makeSpan(["mord","text"],s,n)},mathmlBuilder(e,t){var n=_c(e,t);return ts(e.body,n)}});le({type:"underline",names:["\\underline"],props:{numArgs:1,allowedInText:!0},handler(e,t){var{parser:n}=e;return{type:"underline",mode:n.mode,body:t[0]}},htmlBuilder(e,t){var n=je(e.body,t),s=j.makeLineSpan("underline-line",t),a=t.fontMetrics().defaultRuleThickness,r=j.makeVList({positionType:"top",positionData:n.height,children:[{type:"kern",size:a},{type:"elem",elem:s},{type:"kern",size:3*a},{type:"elem",elem:n}]},t);return j.makeSpan(["mord","underline"],[r],t)},mathmlBuilder(e,t){var n=new J.MathNode("mo",[new J.TextNode("\u203E")]);n.setAttribute("stretchy","true");var s=new J.MathNode("munder",[He(e.body,t),n]);return s.setAttribute("accentunder","true"),s}});le({type:"vcenter",names:["\\vcenter"],props:{numArgs:1,argTypes:["original"],allowedInText:!1},handler(e,t){var{parser:n}=e;return{type:"vcenter",mode:n.mode,body:t[0]}},htmlBuilder(e,t){var n=je(e.body,t),s=t.fontMetrics().axisHeight,a=.5*(n.height-s-(n.depth+s));return j.makeVList({positionType:"shift",positionData:a,children:[{type:"elem",elem:n}]},t)},mathmlBuilder(e,t){return new J.MathNode("mpadded",[He(e.body,t)],["vcenter"])}});le({type:"verb",names:["\\verb"],props:{numArgs:0,allowedInText:!0},handler(e,t,n){throw new X("\\verb ended by end of line instead of matching delimiter")},htmlBuilder(e,t){for(var n=qc(e),s=[],a=t.havingStyle(t.style.text()),r=0;r<n.length;r++){var o=n[r];o==="~"&&(o="\\textasciitilde"),s.push(j.makeSymbol(o,"Typewriter-Regular",e.mode,a,["mord","texttt"]))}return j.makeSpan(["mord","text"].concat(a.sizingClasses(t)),j.tryCombineChars(s),a)},mathmlBuilder(e,t){var n=new J.TextNode(qc(e)),s=new J.MathNode("mtext",[n]);return s.setAttribute("mathvariant","monospace"),s}});var qc=e=>e.body.replace(/ /g,e.star?"\u2423":"\xA0"),Xn=ed,_d=`[ \r
	]`,X0="\\\\[a-zA-Z@]+",Z0="\\\\[^\uD800-\uDFFF]",ep="("+X0+")"+_d+"*",tp=`\\\\(
|[ \r	]+
?)[ \r	]*`,ni="[\u0300-\u036F]",np=new RegExp(ni+"+$"),sp="("+_d+"+)|"+(tp+"|")+"([!-\\[\\]-\u2027\u202A-\uD7FF\uF900-\uFFFF]"+(ni+"*")+"|[\uD800-\uDBFF][\uDC00-\uDFFF]"+(ni+"*")+"|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5"+("|"+ep)+("|"+Z0+")"),Pc=class{constructor(e,t){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=e,this.settings=t,this.tokenRegex=new RegExp(sp,"g"),this.catcodes={"%":14,"~":13}}setCatcode(e,t){this.catcodes[e]=t}lex(){var e=this.input,t=this.tokenRegex.lastIndex;if(t===e.length)return new mn("EOF",new sn(this,t,t));var n=this.tokenRegex.exec(e);if(n===null||n.index!==t)throw new X("Unexpected character: '"+e[t]+"'",new mn(e[t],new sn(this,t,t+1)));var s=n[6]||n[3]||(n[2]?"\\ ":" ");if(this.catcodes[s]===14){var a=e.indexOf(`
`,this.tokenRegex.lastIndex);return a===-1?(this.tokenRegex.lastIndex=e.length,this.settings.reportNonstrict("commentAtEnd","% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")):this.tokenRegex.lastIndex=a+1,this.lex()}return new mn(s,new sn(this,t,this.tokenRegex.lastIndex))}},ap=class{constructor(e,t){e===void 0&&(e={}),t===void 0&&(t={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=t,this.builtins=e,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(this.undefStack.length===0)throw new X("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");var e=this.undefStack.pop();for(var t in e)e.hasOwnProperty(t)&&(e[t]==null?delete this.current[t]:this.current[t]=e[t])}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(e){return this.current.hasOwnProperty(e)||this.builtins.hasOwnProperty(e)}get(e){return this.current.hasOwnProperty(e)?this.current[e]:this.builtins[e]}set(e,t,n){if(n===void 0&&(n=!1),n){for(var s=0;s<this.undefStack.length;s++)delete this.undefStack[s][e];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][e]=t)}else{var a=this.undefStack[this.undefStack.length-1];a&&!a.hasOwnProperty(e)&&(a[e]=this.current[e])}t==null?delete this.current[e]:this.current[e]=t}},rp=kd;v("\\noexpand",function(e){var t=e.popToken();return e.isExpandable(t.text)&&(t.noexpand=!0,t.treatAsRelax=!0),{tokens:[t],numArgs:0}});v("\\expandafter",function(e){var t=e.popToken();return e.expandOnce(!0),{tokens:[t],numArgs:0}});v("\\@firstoftwo",function(e){var t=e.consumeArgs(2);return{tokens:t[0],numArgs:0}});v("\\@secondoftwo",function(e){var t=e.consumeArgs(2);return{tokens:t[1],numArgs:0}});v("\\@ifnextchar",function(e){var t=e.consumeArgs(3);e.consumeSpaces();var n=e.future();return t[0].length===1&&t[0][0].text===n.text?{tokens:t[1],numArgs:0}:{tokens:t[2],numArgs:0}});v("\\@ifstar","\\@ifnextchar *{\\@firstoftwo{#1}}");v("\\TextOrMath",function(e){var t=e.consumeArgs(2);return e.mode==="text"?{tokens:t[0],numArgs:0}:{tokens:t[1],numArgs:0}});var jc={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};v("\\char",function(e){var t=e.popToken(),n,s="";if(t.text==="'")n=8,t=e.popToken();else if(t.text==='"')n=16,t=e.popToken();else if(t.text==="`")if(t=e.popToken(),t.text[0]==="\\")s=t.text.charCodeAt(1);else{if(t.text==="EOF")throw new X("\\char` missing argument");s=t.text.charCodeAt(0)}else n=10;if(n){if(s=jc[t.text],s==null||s>=n)throw new X("Invalid base-"+n+" digit "+t.text);for(var a;(a=jc[e.future().text])!=null&&a<n;)s*=n,s+=a,e.popToken()}return"\\@char{"+s+"}"});var bi=(e,t,n,s)=>{var a=e.consumeArg().tokens;if(a.length!==1)throw new X("\\newcommand's first argument must be a macro name");var r=a[0].text,o=e.isDefined(r);if(o&&!t)throw new X("\\newcommand{"+r+"} attempting to redefine "+(r+"; use \\renewcommand"));if(!o&&!n)throw new X("\\renewcommand{"+r+"} when command "+r+" does not yet exist; use \\newcommand");var i=0;if(a=e.consumeArg().tokens,a.length===1&&a[0].text==="["){for(var h="",l=e.expandNextToken();l.text!=="]"&&l.text!=="EOF";)h+=l.text,l=e.expandNextToken();if(!h.match(/^\s*[0-9]+\s*$/))throw new X("Invalid number of arguments: "+h);i=parseInt(h),a=e.consumeArg().tokens}return o&&s||e.macros.set(r,{tokens:a,numArgs:i}),""};v("\\newcommand",e=>bi(e,!1,!0,!1));v("\\renewcommand",e=>bi(e,!0,!1,!1));v("\\providecommand",e=>bi(e,!0,!0,!0));v("\\message",e=>{var t=e.consumeArgs(1)[0];return console.log(t.reverse().map(n=>n.text).join("")),""});v("\\errmessage",e=>{var t=e.consumeArgs(1)[0];return console.error(t.reverse().map(n=>n.text).join("")),""});v("\\show",e=>{var t=e.popToken(),n=t.text;return console.log(t,e.macros.get(n),Xn[n],Ye.math[n],Ye.text[n]),""});v("\\bgroup","{");v("\\egroup","}");v("~","\\nobreakspace");v("\\lq","`");v("\\rq","'");v("\\aa","\\r a");v("\\AA","\\r A");v("\\textcopyright","\\html@mathml{\\textcircled{c}}{\\char`\xA9}");v("\\copyright","\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");v("\\textregistered","\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`\xAE}");v("\u212C","\\mathscr{B}");v("\u2130","\\mathscr{E}");v("\u2131","\\mathscr{F}");v("\u210B","\\mathscr{H}");v("\u2110","\\mathscr{I}");v("\u2112","\\mathscr{L}");v("\u2133","\\mathscr{M}");v("\u211B","\\mathscr{R}");v("\u212D","\\mathfrak{C}");v("\u210C","\\mathfrak{H}");v("\u2128","\\mathfrak{Z}");v("\\Bbbk","\\Bbb{k}");v("\xB7","\\cdotp");v("\\llap","\\mathllap{\\textrm{#1}}");v("\\rlap","\\mathrlap{\\textrm{#1}}");v("\\clap","\\mathclap{\\textrm{#1}}");v("\\mathstrut","\\vphantom{(}");v("\\underbar","\\underline{\\text{#1}}");v("\\not",'\\html@mathml{\\mathrel{\\mathrlap\\@not}}{\\char"338}');v("\\neq","\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`\u2260}}");v("\\ne","\\neq");v("\u2260","\\neq");v("\\notin","\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`\u2209}}");v("\u2209","\\notin");v("\u2258","\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`\u2258}}");v("\u2259","\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`\u2258}}");v("\u225A","\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`\u225A}}");v("\u225B","\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`\u225B}}");v("\u225D","\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`\u225D}}");v("\u225E","\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`\u225E}}");v("\u225F","\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`\u225F}}");v("\u27C2","\\perp");v("\u203C","\\mathclose{!\\mkern-0.8mu!}");v("\u220C","\\notni");v("\u231C","\\ulcorner");v("\u231D","\\urcorner");v("\u231E","\\llcorner");v("\u231F","\\lrcorner");v("\xA9","\\copyright");v("\xAE","\\textregistered");v("\uFE0F","\\textregistered");v("\\ulcorner",'\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');v("\\urcorner",'\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');v("\\llcorner",'\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');v("\\lrcorner",'\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');v("\\vdots","{\\varvdots\\rule{0pt}{15pt}}");v("\u22EE","\\vdots");v("\\varGamma","\\mathit{\\Gamma}");v("\\varDelta","\\mathit{\\Delta}");v("\\varTheta","\\mathit{\\Theta}");v("\\varLambda","\\mathit{\\Lambda}");v("\\varXi","\\mathit{\\Xi}");v("\\varPi","\\mathit{\\Pi}");v("\\varSigma","\\mathit{\\Sigma}");v("\\varUpsilon","\\mathit{\\Upsilon}");v("\\varPhi","\\mathit{\\Phi}");v("\\varPsi","\\mathit{\\Psi}");v("\\varOmega","\\mathit{\\Omega}");v("\\substack","\\begin{subarray}{c}#1\\end{subarray}");v("\\colon","\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");v("\\boxed","\\fbox{$\\displaystyle{#1}$}");v("\\iff","\\DOTSB\\;\\Longleftrightarrow\\;");v("\\implies","\\DOTSB\\;\\Longrightarrow\\;");v("\\impliedby","\\DOTSB\\;\\Longleftarrow\\;");v("\\dddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");v("\\ddddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");var Bc={",":"\\dotsc","\\not":"\\dotsb","+":"\\dotsb","=":"\\dotsb","<":"\\dotsb",">":"\\dotsb","-":"\\dotsb","*":"\\dotsb",":":"\\dotsb","\\DOTSB":"\\dotsb","\\coprod":"\\dotsb","\\bigvee":"\\dotsb","\\bigwedge":"\\dotsb","\\biguplus":"\\dotsb","\\bigcap":"\\dotsb","\\bigcup":"\\dotsb","\\prod":"\\dotsb","\\sum":"\\dotsb","\\bigotimes":"\\dotsb","\\bigoplus":"\\dotsb","\\bigodot":"\\dotsb","\\bigsqcup":"\\dotsb","\\And":"\\dotsb","\\longrightarrow":"\\dotsb","\\Longrightarrow":"\\dotsb","\\longleftarrow":"\\dotsb","\\Longleftarrow":"\\dotsb","\\longleftrightarrow":"\\dotsb","\\Longleftrightarrow":"\\dotsb","\\mapsto":"\\dotsb","\\longmapsto":"\\dotsb","\\hookrightarrow":"\\dotsb","\\doteq":"\\dotsb","\\mathbin":"\\dotsb","\\mathrel":"\\dotsb","\\relbar":"\\dotsb","\\Relbar":"\\dotsb","\\xrightarrow":"\\dotsb","\\xleftarrow":"\\dotsb","\\DOTSI":"\\dotsi","\\int":"\\dotsi","\\oint":"\\dotsi","\\iint":"\\dotsi","\\iiint":"\\dotsi","\\iiiint":"\\dotsi","\\idotsint":"\\dotsi","\\DOTSX":"\\dotsx"};v("\\dots",function(e){var t="\\dotso",n=e.expandAfterFuture().text;return n in Bc?t=Bc[n]:(n.slice(0,4)==="\\not"||n in Ye.math&&we.contains(["bin","rel"],Ye.math[n].group))&&(t="\\dotsb"),t});var vi={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};v("\\dotso",function(e){var t=e.future().text;return t in vi?"\\ldots\\,":"\\ldots"});v("\\dotsc",function(e){var t=e.future().text;return t in vi&&t!==","?"\\ldots\\,":"\\ldots"});v("\\cdots",function(e){var t=e.future().text;return t in vi?"\\@cdots\\,":"\\@cdots"});v("\\dotsb","\\cdots");v("\\dotsm","\\cdots");v("\\dotsi","\\!\\cdots");v("\\dotsx","\\ldots\\,");v("\\DOTSI","\\relax");v("\\DOTSB","\\relax");v("\\DOTSX","\\relax");v("\\tmspace","\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");v("\\,","\\tmspace+{3mu}{.1667em}");v("\\thinspace","\\,");v("\\>","\\mskip{4mu}");v("\\:","\\tmspace+{4mu}{.2222em}");v("\\medspace","\\:");v("\\;","\\tmspace+{5mu}{.2777em}");v("\\thickspace","\\;");v("\\!","\\tmspace-{3mu}{.1667em}");v("\\negthinspace","\\!");v("\\negmedspace","\\tmspace-{4mu}{.2222em}");v("\\negthickspace","\\tmspace-{5mu}{.277em}");v("\\enspace","\\kern.5em ");v("\\enskip","\\hskip.5em\\relax");v("\\quad","\\hskip1em\\relax");v("\\qquad","\\hskip2em\\relax");v("\\tag","\\@ifstar\\tag@literal\\tag@paren");v("\\tag@paren","\\tag@literal{({#1})}");v("\\tag@literal",e=>{if(e.macros.get("\\df@tag"))throw new X("Multiple \\tag");return"\\gdef\\df@tag{\\text{#1}}"});v("\\bmod","\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");v("\\pod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");v("\\pmod","\\pod{{\\rm mod}\\mkern6mu#1}");v("\\mod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");v("\\newline","\\\\\\relax");v("\\TeX","\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");var qd=se(un["Main-Regular"][84][1]-.7*un["Main-Regular"][65][1]);v("\\LaTeX","\\textrm{\\html@mathml{"+("L\\kern-.36em\\raisebox{"+qd+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{LaTeX}}");v("\\KaTeX","\\textrm{\\html@mathml{"+("K\\kern-.17em\\raisebox{"+qd+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{KaTeX}}");v("\\hspace","\\@ifstar\\@hspacer\\@hspace");v("\\@hspace","\\hskip #1\\relax");v("\\@hspacer","\\rule{0pt}{0pt}\\hskip #1\\relax");v("\\ordinarycolon",":");v("\\vcentcolon","\\mathrel{\\mathop\\ordinarycolon}");v("\\dblcolon",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');v("\\coloneqq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');v("\\Coloneqq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');v("\\coloneq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');v("\\Coloneq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');v("\\eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');v("\\Eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');v("\\eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');v("\\Eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');v("\\colonapprox",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');v("\\Colonapprox",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');v("\\colonsim",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');v("\\Colonsim",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');v("\u2237","\\dblcolon");v("\u2239","\\eqcolon");v("\u2254","\\coloneqq");v("\u2255","\\eqqcolon");v("\u2A74","\\Coloneqq");v("\\ratio","\\vcentcolon");v("\\coloncolon","\\dblcolon");v("\\colonequals","\\coloneqq");v("\\coloncolonequals","\\Coloneqq");v("\\equalscolon","\\eqqcolon");v("\\equalscoloncolon","\\Eqqcolon");v("\\colonminus","\\coloneq");v("\\coloncolonminus","\\Coloneq");v("\\minuscolon","\\eqcolon");v("\\minuscoloncolon","\\Eqcolon");v("\\coloncolonapprox","\\Colonapprox");v("\\coloncolonsim","\\Colonsim");v("\\simcolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");v("\\simcoloncolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");v("\\approxcolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");v("\\approxcoloncolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");v("\\notni","\\html@mathml{\\not\\ni}{\\mathrel{\\char`\u220C}}");v("\\limsup","\\DOTSB\\operatorname*{lim\\,sup}");v("\\liminf","\\DOTSB\\operatorname*{lim\\,inf}");v("\\injlim","\\DOTSB\\operatorname*{inj\\,lim}");v("\\projlim","\\DOTSB\\operatorname*{proj\\,lim}");v("\\varlimsup","\\DOTSB\\operatorname*{\\overline{lim}}");v("\\varliminf","\\DOTSB\\operatorname*{\\underline{lim}}");v("\\varinjlim","\\DOTSB\\operatorname*{\\underrightarrow{lim}}");v("\\varprojlim","\\DOTSB\\operatorname*{\\underleftarrow{lim}}");v("\\gvertneqq","\\html@mathml{\\@gvertneqq}{\u2269}");v("\\lvertneqq","\\html@mathml{\\@lvertneqq}{\u2268}");v("\\ngeqq","\\html@mathml{\\@ngeqq}{\u2271}");v("\\ngeqslant","\\html@mathml{\\@ngeqslant}{\u2271}");v("\\nleqq","\\html@mathml{\\@nleqq}{\u2270}");v("\\nleqslant","\\html@mathml{\\@nleqslant}{\u2270}");v("\\nshortmid","\\html@mathml{\\@nshortmid}{\u2224}");v("\\nshortparallel","\\html@mathml{\\@nshortparallel}{\u2226}");v("\\nsubseteqq","\\html@mathml{\\@nsubseteqq}{\u2288}");v("\\nsupseteqq","\\html@mathml{\\@nsupseteqq}{\u2289}");v("\\varsubsetneq","\\html@mathml{\\@varsubsetneq}{\u228A}");v("\\varsubsetneqq","\\html@mathml{\\@varsubsetneqq}{\u2ACB}");v("\\varsupsetneq","\\html@mathml{\\@varsupsetneq}{\u228B}");v("\\varsupsetneqq","\\html@mathml{\\@varsupsetneqq}{\u2ACC}");v("\\imath","\\html@mathml{\\@imath}{\u0131}");v("\\jmath","\\html@mathml{\\@jmath}{\u0237}");v("\\llbracket","\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`\u27E6}}");v("\\rrbracket","\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`\u27E7}}");v("\u27E6","\\llbracket");v("\u27E7","\\rrbracket");v("\\lBrace","\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`\u2983}}");v("\\rBrace","\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`\u2984}}");v("\u2983","\\lBrace");v("\u2984","\\rBrace");v("\\minuso","\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`\u29B5}}");v("\u29B5","\\minuso");v("\\darr","\\downarrow");v("\\dArr","\\Downarrow");v("\\Darr","\\Downarrow");v("\\lang","\\langle");v("\\rang","\\rangle");v("\\uarr","\\uparrow");v("\\uArr","\\Uparrow");v("\\Uarr","\\Uparrow");v("\\N","\\mathbb{N}");v("\\R","\\mathbb{R}");v("\\Z","\\mathbb{Z}");v("\\alef","\\aleph");v("\\alefsym","\\aleph");v("\\Alpha","\\mathrm{A}");v("\\Beta","\\mathrm{B}");v("\\bull","\\bullet");v("\\Chi","\\mathrm{X}");v("\\clubs","\\clubsuit");v("\\cnums","\\mathbb{C}");v("\\Complex","\\mathbb{C}");v("\\Dagger","\\ddagger");v("\\diamonds","\\diamondsuit");v("\\empty","\\emptyset");v("\\Epsilon","\\mathrm{E}");v("\\Eta","\\mathrm{H}");v("\\exist","\\exists");v("\\harr","\\leftrightarrow");v("\\hArr","\\Leftrightarrow");v("\\Harr","\\Leftrightarrow");v("\\hearts","\\heartsuit");v("\\image","\\Im");v("\\infin","\\infty");v("\\Iota","\\mathrm{I}");v("\\isin","\\in");v("\\Kappa","\\mathrm{K}");v("\\larr","\\leftarrow");v("\\lArr","\\Leftarrow");v("\\Larr","\\Leftarrow");v("\\lrarr","\\leftrightarrow");v("\\lrArr","\\Leftrightarrow");v("\\Lrarr","\\Leftrightarrow");v("\\Mu","\\mathrm{M}");v("\\natnums","\\mathbb{N}");v("\\Nu","\\mathrm{N}");v("\\Omicron","\\mathrm{O}");v("\\plusmn","\\pm");v("\\rarr","\\rightarrow");v("\\rArr","\\Rightarrow");v("\\Rarr","\\Rightarrow");v("\\real","\\Re");v("\\reals","\\mathbb{R}");v("\\Reals","\\mathbb{R}");v("\\Rho","\\mathrm{P}");v("\\sdot","\\cdot");v("\\sect","\\S");v("\\spades","\\spadesuit");v("\\sub","\\subset");v("\\sube","\\subseteq");v("\\supe","\\supseteq");v("\\Tau","\\mathrm{T}");v("\\thetasym","\\vartheta");v("\\weierp","\\wp");v("\\Zeta","\\mathrm{Z}");v("\\argmin","\\DOTSB\\operatorname*{arg\\,min}");v("\\argmax","\\DOTSB\\operatorname*{arg\\,max}");v("\\plim","\\DOTSB\\mathop{\\operatorname{plim}}\\limits");v("\\bra","\\mathinner{\\langle{#1}|}");v("\\ket","\\mathinner{|{#1}\\rangle}");v("\\braket","\\mathinner{\\langle{#1}\\rangle}");v("\\Bra","\\left\\langle#1\\right|");v("\\Ket","\\left|#1\\right\\rangle");var Pd=e=>t=>{var n=t.consumeArg().tokens,s=t.consumeArg().tokens,a=t.consumeArg().tokens,r=t.consumeArg().tokens,o=t.macros.get("|"),i=t.macros.get("\\|");t.macros.beginGroup();var h=p=>c=>{e&&(c.macros.set("|",o),a.length&&c.macros.set("\\|",i));var f=p;if(!p&&a.length){var g=c.future();g.text==="|"&&(c.popToken(),f=!0)}return{tokens:f?a:s,numArgs:0}};t.macros.set("|",h(!1)),a.length&&t.macros.set("\\|",h(!0));var l=t.consumeArg().tokens,u=t.expandTokens([...r,...l,...n]);return t.macros.endGroup(),{tokens:u.reverse(),numArgs:0}};v("\\bra@ket",Pd(!1));v("\\bra@set",Pd(!0));v("\\Braket","\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");v("\\Set","\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");v("\\set","\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");v("\\angln","{\\angl n}");v("\\blue","\\textcolor{##6495ed}{#1}");v("\\orange","\\textcolor{##ffa500}{#1}");v("\\pink","\\textcolor{##ff00af}{#1}");v("\\red","\\textcolor{##df0030}{#1}");v("\\green","\\textcolor{##28ae7b}{#1}");v("\\gray","\\textcolor{gray}{#1}");v("\\purple","\\textcolor{##9d38bd}{#1}");v("\\blueA","\\textcolor{##ccfaff}{#1}");v("\\blueB","\\textcolor{##80f6ff}{#1}");v("\\blueC","\\textcolor{##63d9ea}{#1}");v("\\blueD","\\textcolor{##11accd}{#1}");v("\\blueE","\\textcolor{##0c7f99}{#1}");v("\\tealA","\\textcolor{##94fff5}{#1}");v("\\tealB","\\textcolor{##26edd5}{#1}");v("\\tealC","\\textcolor{##01d1c1}{#1}");v("\\tealD","\\textcolor{##01a995}{#1}");v("\\tealE","\\textcolor{##208170}{#1}");v("\\greenA","\\textcolor{##b6ffb0}{#1}");v("\\greenB","\\textcolor{##8af281}{#1}");v("\\greenC","\\textcolor{##74cf70}{#1}");v("\\greenD","\\textcolor{##1fab54}{#1}");v("\\greenE","\\textcolor{##0d923f}{#1}");v("\\goldA","\\textcolor{##ffd0a9}{#1}");v("\\goldB","\\textcolor{##ffbb71}{#1}");v("\\goldC","\\textcolor{##ff9c39}{#1}");v("\\goldD","\\textcolor{##e07d10}{#1}");v("\\goldE","\\textcolor{##a75a05}{#1}");v("\\redA","\\textcolor{##fca9a9}{#1}");v("\\redB","\\textcolor{##ff8482}{#1}");v("\\redC","\\textcolor{##f9685d}{#1}");v("\\redD","\\textcolor{##e84d39}{#1}");v("\\redE","\\textcolor{##bc2612}{#1}");v("\\maroonA","\\textcolor{##ffbde0}{#1}");v("\\maroonB","\\textcolor{##ff92c6}{#1}");v("\\maroonC","\\textcolor{##ed5fa6}{#1}");v("\\maroonD","\\textcolor{##ca337c}{#1}");v("\\maroonE","\\textcolor{##9e034e}{#1}");v("\\purpleA","\\textcolor{##ddd7ff}{#1}");v("\\purpleB","\\textcolor{##c6b9fc}{#1}");v("\\purpleC","\\textcolor{##aa87ff}{#1}");v("\\purpleD","\\textcolor{##7854ab}{#1}");v("\\purpleE","\\textcolor{##543b78}{#1}");v("\\mintA","\\textcolor{##f5f9e8}{#1}");v("\\mintB","\\textcolor{##edf2df}{#1}");v("\\mintC","\\textcolor{##e0e5cc}{#1}");v("\\grayA","\\textcolor{##f6f7f7}{#1}");v("\\grayB","\\textcolor{##f0f1f2}{#1}");v("\\grayC","\\textcolor{##e3e5e6}{#1}");v("\\grayD","\\textcolor{##d6d8da}{#1}");v("\\grayE","\\textcolor{##babec2}{#1}");v("\\grayF","\\textcolor{##888d93}{#1}");v("\\grayG","\\textcolor{##626569}{#1}");v("\\grayH","\\textcolor{##3b3e40}{#1}");v("\\grayI","\\textcolor{##21242c}{#1}");v("\\kaBlue","\\textcolor{##314453}{#1}");v("\\kaGreen","\\textcolor{##71B307}{#1}");var jd={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0},op=class{constructor(e,t,n){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=t,this.expansionCount=0,this.feed(e),this.macros=new ap(rp,t.macros),this.mode=n,this.stack=[]}feed(e){this.lexer=new Pc(e,this.settings)}switchMode(e){this.mode=e}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return this.stack.length===0&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(e){this.stack.push(e)}pushTokens(e){this.stack.push(...e)}scanArgument(e){var t,n,s;if(e){if(this.consumeSpaces(),this.future().text!=="[")return null;t=this.popToken(),{tokens:s,end:n}=this.consumeArg(["]"])}else({tokens:s,start:t,end:n}=this.consumeArg());return this.pushToken(new mn("EOF",n.loc)),this.pushTokens(s),t.range(n,"")}consumeSpaces(){for(;;){var e=this.future();if(e.text===" ")this.stack.pop();else break}}consumeArg(e){var t=[],n=e&&e.length>0;n||this.consumeSpaces();var s=this.future(),a,r=0,o=0;do{if(a=this.popToken(),t.push(a),a.text==="{")++r;else if(a.text==="}"){if(--r,r===-1)throw new X("Extra }",a)}else if(a.text==="EOF")throw new X("Unexpected end of input in a macro argument, expected '"+(e&&n?e[o]:"}")+"'",a);if(e&&n)if((r===0||r===1&&e[o]==="{")&&a.text===e[o]){if(++o,o===e.length){t.splice(-o,o);break}}else o=0}while(r!==0||n);return s.text==="{"&&t[t.length-1].text==="}"&&(t.pop(),t.shift()),t.reverse(),{tokens:t,start:s,end:a}}consumeArgs(e,t){if(t){if(t.length!==e+1)throw new X("The length of delimiters doesn't match the number of args!");for(var n=t[0],s=0;s<n.length;s++){var a=this.popToken();if(n[s]!==a.text)throw new X("Use of the macro doesn't match its definition",a)}}for(var r=[],o=0;o<e;o++)r.push(this.consumeArg(t&&t[o+1]).tokens);return r}countExpansion(e){if(this.expansionCount+=e,this.expansionCount>this.settings.maxExpand)throw new X("Too many expansions: infinite loop or need to increase maxExpand setting")}expandOnce(e){var t=this.popToken(),n=t.text,s=t.noexpand?null:this._getExpansion(n);if(s==null||e&&s.unexpandable){if(e&&s==null&&n[0]==="\\"&&!this.isDefined(n))throw new X("Undefined control sequence: "+n);return this.pushToken(t),!1}this.countExpansion(1);var a=s.tokens,r=this.consumeArgs(s.numArgs,s.delimiters);if(s.numArgs){a=a.slice();for(var o=a.length-1;o>=0;--o){var i=a[o];if(i.text==="#"){if(o===0)throw new X("Incomplete placeholder at end of macro body",i);if(i=a[--o],i.text==="#")a.splice(o+1,1);else if(/^[1-9]$/.test(i.text))a.splice(o,2,...r[+i.text-1]);else throw new X("Not a valid argument number",i)}}}return this.pushTokens(a),a.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(this.expandOnce()===!1){var e=this.stack.pop();return e.treatAsRelax&&(e.text="\\relax"),e}throw new Error}expandMacro(e){return this.macros.has(e)?this.expandTokens([new mn(e)]):void 0}expandTokens(e){var t=[],n=this.stack.length;for(this.pushTokens(e);this.stack.length>n;)if(this.expandOnce(!0)===!1){var s=this.stack.pop();s.treatAsRelax&&(s.noexpand=!1,s.treatAsRelax=!1),t.push(s)}return this.countExpansion(t.length),t}expandMacroAsText(e){var t=this.expandMacro(e);return t&&t.map(n=>n.text).join("")}_getExpansion(e){var t=this.macros.get(e);if(t==null)return t;if(e.length===1){var n=this.lexer.catcodes[e];if(n!=null&&n!==13)return}var s=typeof t=="function"?t(this):t;if(typeof s=="string"){var a=0;if(s.indexOf("#")!==-1)for(var r=s.replace(/##/g,"");r.indexOf("#"+(a+1))!==-1;)++a;for(var o=new Pc(s,this.settings),i=[],h=o.lex();h.text!=="EOF";)i.push(h),h=o.lex();i.reverse();var l={tokens:i,numArgs:a};return l}return s}isDefined(e){return this.macros.has(e)||Xn.hasOwnProperty(e)||Ye.math.hasOwnProperty(e)||Ye.text.hasOwnProperty(e)||jd.hasOwnProperty(e)}isExpandable(e){var t=this.macros.get(e);return t!=null?typeof t=="string"||typeof t=="function"||!t.unexpandable:Xn.hasOwnProperty(e)&&!Xn[e].primitive}},Lc=/^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,pr=Object.freeze({"\u208A":"+","\u208B":"-","\u208C":"=","\u208D":"(","\u208E":")","\u2080":"0","\u2081":"1","\u2082":"2","\u2083":"3","\u2084":"4","\u2085":"5","\u2086":"6","\u2087":"7","\u2088":"8","\u2089":"9","\u2090":"a","\u2091":"e","\u2095":"h","\u1D62":"i","\u2C7C":"j","\u2096":"k","\u2097":"l","\u2098":"m","\u2099":"n","\u2092":"o","\u209A":"p","\u1D63":"r","\u209B":"s","\u209C":"t","\u1D64":"u","\u1D65":"v","\u2093":"x","\u1D66":"\u03B2","\u1D67":"\u03B3","\u1D68":"\u03C1","\u1D69":"\u03D5","\u1D6A":"\u03C7","\u207A":"+","\u207B":"-","\u207C":"=","\u207D":"(","\u207E":")","\u2070":"0","\xB9":"1","\xB2":"2","\xB3":"3","\u2074":"4","\u2075":"5","\u2076":"6","\u2077":"7","\u2078":"8","\u2079":"9","\u1D2C":"A","\u1D2E":"B","\u1D30":"D","\u1D31":"E","\u1D33":"G","\u1D34":"H","\u1D35":"I","\u1D36":"J","\u1D37":"K","\u1D38":"L","\u1D39":"M","\u1D3A":"N","\u1D3C":"O","\u1D3E":"P","\u1D3F":"R","\u1D40":"T","\u1D41":"U","\u2C7D":"V","\u1D42":"W","\u1D43":"a","\u1D47":"b","\u1D9C":"c","\u1D48":"d","\u1D49":"e","\u1DA0":"f","\u1D4D":"g",\u02B0:"h","\u2071":"i",\u02B2:"j","\u1D4F":"k",\u02E1:"l","\u1D50":"m",\u207F:"n","\u1D52":"o","\u1D56":"p",\u02B3:"r",\u02E2:"s","\u1D57":"t","\u1D58":"u","\u1D5B":"v",\u02B7:"w",\u02E3:"x",\u02B8:"y","\u1DBB":"z","\u1D5D":"\u03B2","\u1D5E":"\u03B3","\u1D5F":"\u03B4","\u1D60":"\u03D5","\u1D61":"\u03C7","\u1DBF":"\u03B8"}),Uo={"\u0301":{text:"\\'",math:"\\acute"},"\u0300":{text:"\\`",math:"\\grave"},"\u0308":{text:'\\"',math:"\\ddot"},"\u0303":{text:"\\~",math:"\\tilde"},"\u0304":{text:"\\=",math:"\\bar"},"\u0306":{text:"\\u",math:"\\breve"},"\u030C":{text:"\\v",math:"\\check"},"\u0302":{text:"\\^",math:"\\hat"},"\u0307":{text:"\\.",math:"\\dot"},"\u030A":{text:"\\r",math:"\\mathring"},"\u030B":{text:"\\H"},"\u0327":{text:"\\c"}},Oc={\u00E1:"a\u0301",\u00E0:"a\u0300",\u00E4:"a\u0308",\u01DF:"a\u0308\u0304",\u00E3:"a\u0303",\u0101:"a\u0304",\u0103:"a\u0306",\u1EAF:"a\u0306\u0301",\u1EB1:"a\u0306\u0300",\u1EB5:"a\u0306\u0303",\u01CE:"a\u030C",\u00E2:"a\u0302",\u1EA5:"a\u0302\u0301",\u1EA7:"a\u0302\u0300",\u1EAB:"a\u0302\u0303",\u0227:"a\u0307",\u01E1:"a\u0307\u0304",\u00E5:"a\u030A",\u01FB:"a\u030A\u0301",\u1E03:"b\u0307",\u0107:"c\u0301",\u1E09:"c\u0327\u0301",\u010D:"c\u030C",\u0109:"c\u0302",\u010B:"c\u0307",\u00E7:"c\u0327",\u010F:"d\u030C",\u1E0B:"d\u0307",\u1E11:"d\u0327",\u00E9:"e\u0301",\u00E8:"e\u0300",\u00EB:"e\u0308",\u1EBD:"e\u0303",\u0113:"e\u0304",\u1E17:"e\u0304\u0301",\u1E15:"e\u0304\u0300",\u0115:"e\u0306",\u1E1D:"e\u0327\u0306",\u011B:"e\u030C",\u00EA:"e\u0302",\u1EBF:"e\u0302\u0301",\u1EC1:"e\u0302\u0300",\u1EC5:"e\u0302\u0303",\u0117:"e\u0307",\u0229:"e\u0327",\u1E1F:"f\u0307",\u01F5:"g\u0301",\u1E21:"g\u0304",\u011F:"g\u0306",\u01E7:"g\u030C",\u011D:"g\u0302",\u0121:"g\u0307",\u0123:"g\u0327",\u1E27:"h\u0308",\u021F:"h\u030C",\u0125:"h\u0302",\u1E23:"h\u0307",\u1E29:"h\u0327",\u00ED:"i\u0301",\u00EC:"i\u0300",\u00EF:"i\u0308",\u1E2F:"i\u0308\u0301",\u0129:"i\u0303",\u012B:"i\u0304",\u012D:"i\u0306",\u01D0:"i\u030C",\u00EE:"i\u0302",\u01F0:"j\u030C",\u0135:"j\u0302",\u1E31:"k\u0301",\u01E9:"k\u030C",\u0137:"k\u0327",\u013A:"l\u0301",\u013E:"l\u030C",\u013C:"l\u0327",\u1E3F:"m\u0301",\u1E41:"m\u0307",\u0144:"n\u0301",\u01F9:"n\u0300",\u00F1:"n\u0303",\u0148:"n\u030C",\u1E45:"n\u0307",\u0146:"n\u0327",\u00F3:"o\u0301",\u00F2:"o\u0300",\u00F6:"o\u0308",\u022B:"o\u0308\u0304",\u00F5:"o\u0303",\u1E4D:"o\u0303\u0301",\u1E4F:"o\u0303\u0308",\u022D:"o\u0303\u0304",\u014D:"o\u0304",\u1E53:"o\u0304\u0301",\u1E51:"o\u0304\u0300",\u014F:"o\u0306",\u01D2:"o\u030C",\u00F4:"o\u0302",\u1ED1:"o\u0302\u0301",\u1ED3:"o\u0302\u0300",\u1ED7:"o\u0302\u0303",\u022F:"o\u0307",\u0231:"o\u0307\u0304",\u0151:"o\u030B",\u1E55:"p\u0301",\u1E57:"p\u0307",\u0155:"r\u0301",\u0159:"r\u030C",\u1E59:"r\u0307",\u0157:"r\u0327",\u015B:"s\u0301",\u1E65:"s\u0301\u0307",\u0161:"s\u030C",\u1E67:"s\u030C\u0307",\u015D:"s\u0302",\u1E61:"s\u0307",\u015F:"s\u0327",\u1E97:"t\u0308",\u0165:"t\u030C",\u1E6B:"t\u0307",\u0163:"t\u0327",\u00FA:"u\u0301",\u00F9:"u\u0300",\u00FC:"u\u0308",\u01D8:"u\u0308\u0301",\u01DC:"u\u0308\u0300",\u01D6:"u\u0308\u0304",\u01DA:"u\u0308\u030C",\u0169:"u\u0303",\u1E79:"u\u0303\u0301",\u016B:"u\u0304",\u1E7B:"u\u0304\u0308",\u016D:"u\u0306",\u01D4:"u\u030C",\u00FB:"u\u0302",\u016F:"u\u030A",\u0171:"u\u030B",\u1E7D:"v\u0303",\u1E83:"w\u0301",\u1E81:"w\u0300",\u1E85:"w\u0308",\u0175:"w\u0302",\u1E87:"w\u0307",\u1E98:"w\u030A",\u1E8D:"x\u0308",\u1E8B:"x\u0307",\u00FD:"y\u0301",\u1EF3:"y\u0300",\u00FF:"y\u0308",\u1EF9:"y\u0303",\u0233:"y\u0304",\u0177:"y\u0302",\u1E8F:"y\u0307",\u1E99:"y\u030A",\u017A:"z\u0301",\u017E:"z\u030C",\u1E91:"z\u0302",\u017C:"z\u0307",\u00C1:"A\u0301",\u00C0:"A\u0300",\u00C4:"A\u0308",\u01DE:"A\u0308\u0304",\u00C3:"A\u0303",\u0100:"A\u0304",\u0102:"A\u0306",\u1EAE:"A\u0306\u0301",\u1EB0:"A\u0306\u0300",\u1EB4:"A\u0306\u0303",\u01CD:"A\u030C",\u00C2:"A\u0302",\u1EA4:"A\u0302\u0301",\u1EA6:"A\u0302\u0300",\u1EAA:"A\u0302\u0303",\u0226:"A\u0307",\u01E0:"A\u0307\u0304",\u00C5:"A\u030A",\u01FA:"A\u030A\u0301",\u1E02:"B\u0307",\u0106:"C\u0301",\u1E08:"C\u0327\u0301",\u010C:"C\u030C",\u0108:"C\u0302",\u010A:"C\u0307",\u00C7:"C\u0327",\u010E:"D\u030C",\u1E0A:"D\u0307",\u1E10:"D\u0327",\u00C9:"E\u0301",\u00C8:"E\u0300",\u00CB:"E\u0308",\u1EBC:"E\u0303",\u0112:"E\u0304",\u1E16:"E\u0304\u0301",\u1E14:"E\u0304\u0300",\u0114:"E\u0306",\u1E1C:"E\u0327\u0306",\u011A:"E\u030C",\u00CA:"E\u0302",\u1EBE:"E\u0302\u0301",\u1EC0:"E\u0302\u0300",\u1EC4:"E\u0302\u0303",\u0116:"E\u0307",\u0228:"E\u0327",\u1E1E:"F\u0307",\u01F4:"G\u0301",\u1E20:"G\u0304",\u011E:"G\u0306",\u01E6:"G\u030C",\u011C:"G\u0302",\u0120:"G\u0307",\u0122:"G\u0327",\u1E26:"H\u0308",\u021E:"H\u030C",\u0124:"H\u0302",\u1E22:"H\u0307",\u1E28:"H\u0327",\u00CD:"I\u0301",\u00CC:"I\u0300",\u00CF:"I\u0308",\u1E2E:"I\u0308\u0301",\u0128:"I\u0303",\u012A:"I\u0304",\u012C:"I\u0306",\u01CF:"I\u030C",\u00CE:"I\u0302",\u0130:"I\u0307",\u0134:"J\u0302",\u1E30:"K\u0301",\u01E8:"K\u030C",\u0136:"K\u0327",\u0139:"L\u0301",\u013D:"L\u030C",\u013B:"L\u0327",\u1E3E:"M\u0301",\u1E40:"M\u0307",\u0143:"N\u0301",\u01F8:"N\u0300",\u00D1:"N\u0303",\u0147:"N\u030C",\u1E44:"N\u0307",\u0145:"N\u0327",\u00D3:"O\u0301",\u00D2:"O\u0300",\u00D6:"O\u0308",\u022A:"O\u0308\u0304",\u00D5:"O\u0303",\u1E4C:"O\u0303\u0301",\u1E4E:"O\u0303\u0308",\u022C:"O\u0303\u0304",\u014C:"O\u0304",\u1E52:"O\u0304\u0301",\u1E50:"O\u0304\u0300",\u014E:"O\u0306",\u01D1:"O\u030C",\u00D4:"O\u0302",\u1ED0:"O\u0302\u0301",\u1ED2:"O\u0302\u0300",\u1ED6:"O\u0302\u0303",\u022E:"O\u0307",\u0230:"O\u0307\u0304",\u0150:"O\u030B",\u1E54:"P\u0301",\u1E56:"P\u0307",\u0154:"R\u0301",\u0158:"R\u030C",\u1E58:"R\u0307",\u0156:"R\u0327",\u015A:"S\u0301",\u1E64:"S\u0301\u0307",\u0160:"S\u030C",\u1E66:"S\u030C\u0307",\u015C:"S\u0302",\u1E60:"S\u0307",\u015E:"S\u0327",\u0164:"T\u030C",\u1E6A:"T\u0307",\u0162:"T\u0327",\u00DA:"U\u0301",\u00D9:"U\u0300",\u00DC:"U\u0308",\u01D7:"U\u0308\u0301",\u01DB:"U\u0308\u0300",\u01D5:"U\u0308\u0304",\u01D9:"U\u0308\u030C",\u0168:"U\u0303",\u1E78:"U\u0303\u0301",\u016A:"U\u0304",\u1E7A:"U\u0304\u0308",\u016C:"U\u0306",\u01D3:"U\u030C",\u00DB:"U\u0302",\u016E:"U\u030A",\u0170:"U\u030B",\u1E7C:"V\u0303",\u1E82:"W\u0301",\u1E80:"W\u0300",\u1E84:"W\u0308",\u0174:"W\u0302",\u1E86:"W\u0307",\u1E8C:"X\u0308",\u1E8A:"X\u0307",\u00DD:"Y\u0301",\u1EF2:"Y\u0300",\u0178:"Y\u0308",\u1EF8:"Y\u0303",\u0232:"Y\u0304",\u0176:"Y\u0302",\u1E8E:"Y\u0307",\u0179:"Z\u0301",\u017D:"Z\u030C",\u1E90:"Z\u0302",\u017B:"Z\u0307",\u03AC:"\u03B1\u0301",\u1F70:"\u03B1\u0300",\u1FB1:"\u03B1\u0304",\u1FB0:"\u03B1\u0306",\u03AD:"\u03B5\u0301",\u1F72:"\u03B5\u0300",\u03AE:"\u03B7\u0301",\u1F74:"\u03B7\u0300",\u03AF:"\u03B9\u0301",\u1F76:"\u03B9\u0300",\u03CA:"\u03B9\u0308",\u0390:"\u03B9\u0308\u0301",\u1FD2:"\u03B9\u0308\u0300",\u1FD1:"\u03B9\u0304",\u1FD0:"\u03B9\u0306",\u03CC:"\u03BF\u0301",\u1F78:"\u03BF\u0300",\u03CD:"\u03C5\u0301",\u1F7A:"\u03C5\u0300",\u03CB:"\u03C5\u0308",\u03B0:"\u03C5\u0308\u0301",\u1FE2:"\u03C5\u0308\u0300",\u1FE1:"\u03C5\u0304",\u1FE0:"\u03C5\u0306",\u03CE:"\u03C9\u0301",\u1F7C:"\u03C9\u0300",\u038E:"\u03A5\u0301",\u1FEA:"\u03A5\u0300",\u03AB:"\u03A5\u0308",\u1FE9:"\u03A5\u0304",\u1FE8:"\u03A5\u0306",\u038F:"\u03A9\u0301",\u1FFA:"\u03A9\u0300"},Bd=class Ld{constructor(t,n){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode="math",this.gullet=new op(t,n,this.mode),this.settings=n,this.leftrightDepth=0}expect(t,n){if(n===void 0&&(n=!0),this.fetch().text!==t)throw new X("Expected '"+t+"', got '"+this.fetch().text+"'",this.fetch());n&&this.consume()}consume(){this.nextToken=null}fetch(){return this.nextToken==null&&(this.nextToken=this.gullet.expandNextToken()),this.nextToken}switchMode(t){this.mode=t,this.gullet.switchMode(t)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set("\\color","\\textcolor");try{var t=this.parseExpression(!1);return this.expect("EOF"),this.settings.globalGroup||this.gullet.endGroup(),t}finally{this.gullet.endGroups()}}subparse(t){var n=this.nextToken;this.consume(),this.gullet.pushToken(new mn("}")),this.gullet.pushTokens(t);var s=this.parseExpression(!1);return this.expect("}"),this.nextToken=n,s}parseExpression(t,n){for(var s=[];;){this.mode==="math"&&this.consumeSpaces();var a=this.fetch();if(Ld.endOfExpression.indexOf(a.text)!==-1||n&&a.text===n||t&&Xn[a.text]&&Xn[a.text].infix)break;var r=this.parseAtom(n);if(r){if(r.type==="internal")continue}else break;s.push(r)}return this.mode==="text"&&this.formLigatures(s),this.handleInfixNodes(s)}handleInfixNodes(t){for(var n=-1,s,a=0;a<t.length;a++)if(t[a].type==="infix"){if(n!==-1)throw new X("only one infix operator per group",t[a].token);n=a,s=t[a].replaceWith}if(n!==-1&&s){var r,o,i=t.slice(0,n),h=t.slice(n+1);i.length===1&&i[0].type==="ordgroup"?r=i[0]:r={type:"ordgroup",mode:this.mode,body:i},h.length===1&&h[0].type==="ordgroup"?o=h[0]:o={type:"ordgroup",mode:this.mode,body:h};var l;return s==="\\\\abovefrac"?l=this.callFunction(s,[r,t[n],o],[]):l=this.callFunction(s,[r,o],[]),[l]}else return t}handleSupSubscript(t){var n=this.fetch(),s=n.text;this.consume(),this.consumeSpaces();var a;do{var r;a=this.parseGroup(t)}while(((r=a)==null?void 0:r.type)==="internal");if(!a)throw new X("Expected group after '"+s+"'",n);return a}formatUnsupportedCmd(t){for(var n=[],s=0;s<t.length;s++)n.push({type:"textord",mode:"text",text:t[s]});var a={type:"text",mode:this.mode,body:n},r={type:"color",mode:this.mode,color:this.settings.errorColor,body:[a]};return r}parseAtom(t){var n=this.parseGroup("atom",t);if(n?.type==="internal"||this.mode==="text")return n;for(var s,a;;){this.consumeSpaces();var r=this.fetch();if(r.text==="\\limits"||r.text==="\\nolimits"){if(n&&n.type==="op"){var o=r.text==="\\limits";n.limits=o,n.alwaysHandleSupSub=!0}else if(n&&n.type==="operatorname")n.alwaysHandleSupSub&&(n.limits=r.text==="\\limits");else throw new X("Limit controls must follow a math operator",r);this.consume()}else if(r.text==="^"){if(s)throw new X("Double superscript",r);s=this.handleSupSubscript("superscript")}else if(r.text==="_"){if(a)throw new X("Double subscript",r);a=this.handleSupSubscript("subscript")}else if(r.text==="'"){if(s)throw new X("Double superscript",r);var i={type:"textord",mode:this.mode,text:"\\prime"},h=[i];for(this.consume();this.fetch().text==="'";)h.push(i),this.consume();this.fetch().text==="^"&&h.push(this.handleSupSubscript("superscript")),s={type:"ordgroup",mode:this.mode,body:h}}else if(pr[r.text]){var l=Lc.test(r.text),u=[];for(u.push(new mn(pr[r.text])),this.consume();;){var p=this.fetch().text;if(!pr[p]||Lc.test(p)!==l)break;u.unshift(new mn(pr[p])),this.consume()}var c=this.subparse(u);l?a={type:"ordgroup",mode:"math",body:c}:s={type:"ordgroup",mode:"math",body:c}}else break}return s||a?{type:"supsub",mode:this.mode,base:n,sup:s,sub:a}:n}parseFunction(t,n){var s=this.fetch(),a=s.text,r=Xn[a];if(!r)return null;if(this.consume(),n&&n!=="atom"&&!r.allowedInArgument)throw new X("Got function '"+a+"' with no arguments"+(n?" as "+n:""),s);if(this.mode==="text"&&!r.allowedInText)throw new X("Can't use function '"+a+"' in text mode",s);if(this.mode==="math"&&r.allowedInMath===!1)throw new X("Can't use function '"+a+"' in math mode",s);var{args:o,optArgs:i}=this.parseArguments(a,r);return this.callFunction(a,o,i,s,t)}callFunction(t,n,s,a,r){var o={funcName:t,parser:this,token:a,breakOnTokenText:r},i=Xn[t];if(i&&i.handler)return i.handler(o,n,s);throw new X("No function handler for "+t)}parseArguments(t,n){var s=n.numArgs+n.numOptionalArgs;if(s===0)return{args:[],optArgs:[]};for(var a=[],r=[],o=0;o<s;o++){var i=n.argTypes&&n.argTypes[o],h=o<n.numOptionalArgs;(n.primitive&&i==null||n.type==="sqrt"&&o===1&&r[0]==null)&&(i="primitive");var l=this.parseGroupOfType("argument to '"+t+"'",i,h);if(h)r.push(l);else if(l!=null)a.push(l);else throw new X("Null argument, please report this as a bug")}return{args:a,optArgs:r}}parseGroupOfType(t,n,s){switch(n){case"color":return this.parseColorGroup(s);case"size":return this.parseSizeGroup(s);case"url":return this.parseUrlGroup(s);case"math":case"text":return this.parseArgumentGroup(s,n);case"hbox":{var a=this.parseArgumentGroup(s,"text");return a!=null?{type:"styling",mode:a.mode,body:[a],style:"text"}:null}case"raw":{var r=this.parseStringGroup("raw",s);return r!=null?{type:"raw",mode:"text",string:r.text}:null}case"primitive":{if(s)throw new X("A primitive argument cannot be optional");var o=this.parseGroup(t);if(o==null)throw new X("Expected group as "+t,this.fetch());return o}case"original":case null:case void 0:return this.parseArgumentGroup(s);default:throw new X("Unknown group type as "+t,this.fetch())}}consumeSpaces(){for(;this.fetch().text===" ";)this.consume()}parseStringGroup(t,n){var s=this.gullet.scanArgument(n);if(s==null)return null;for(var a="",r;(r=this.fetch()).text!=="EOF";)a+=r.text,this.consume();return this.consume(),s.text=a,s}parseRegexGroup(t,n){for(var s=this.fetch(),a=s,r="",o;(o=this.fetch()).text!=="EOF"&&t.test(r+o.text);)a=o,r+=a.text,this.consume();if(r==="")throw new X("Invalid "+n+": '"+s.text+"'",s);return s.range(a,r)}parseColorGroup(t){var n=this.parseStringGroup("color",t);if(n==null)return null;var s=/^(#[a-f0-9]{3}|#?[a-f0-9]{6}|[a-z]+)$/i.exec(n.text);if(!s)throw new X("Invalid color: '"+n.text+"'",n);var a=s[0];return/^[0-9a-f]{6}$/i.test(a)&&(a="#"+a),{type:"color-token",mode:this.mode,color:a}}parseSizeGroup(t){var n,s=!1;if(this.gullet.consumeSpaces(),!t&&this.gullet.future().text!=="{"?n=this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,"size"):n=this.parseStringGroup("size",t),!n)return null;!t&&n.text.length===0&&(n.text="0pt",s=!0);var a=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(n.text);if(!a)throw new X("Invalid size: '"+n.text+"'",n);var r={number:+(a[1]+a[2]),unit:a[3]};if(!Yc(r))throw new X("Invalid unit: '"+r.unit+"'",n);return{type:"size",mode:this.mode,value:r,isBlank:s}}parseUrlGroup(t){this.gullet.lexer.setCatcode("%",13),this.gullet.lexer.setCatcode("~",12);var n=this.parseStringGroup("url",t);if(this.gullet.lexer.setCatcode("%",14),this.gullet.lexer.setCatcode("~",13),n==null)return null;var s=n.text.replace(/\\([#$%&~_^{}])/g,"$1");return{type:"url",mode:this.mode,url:s}}parseArgumentGroup(t,n){var s=this.gullet.scanArgument(t);if(s==null)return null;var a=this.mode;n&&this.switchMode(n),this.gullet.beginGroup();var r=this.parseExpression(!1,"EOF");this.expect("EOF"),this.gullet.endGroup();var o={type:"ordgroup",mode:this.mode,loc:s.loc,body:r};return n&&this.switchMode(a),o}parseGroup(t,n){var s=this.fetch(),a=s.text,r;if(a==="{"||a==="\\begingroup"){this.consume();var o=a==="{"?"}":"\\endgroup";this.gullet.beginGroup();var i=this.parseExpression(!1,o),h=this.fetch();this.expect(o),this.gullet.endGroup(),r={type:"ordgroup",mode:this.mode,loc:sn.range(s,h),body:i,semisimple:a==="\\begingroup"||void 0}}else if(r=this.parseFunction(n,t)||this.parseSymbol(),r==null&&a[0]==="\\"&&!jd.hasOwnProperty(a)){if(this.settings.throwOnError)throw new X("Undefined control sequence: "+a,s);r=this.formatUnsupportedCmd(a),this.consume()}return r}formLigatures(t){for(var n=t.length-1,s=0;s<n;++s){var a=t[s],r=a.text;r==="-"&&t[s+1].text==="-"&&(s+1<n&&t[s+2].text==="-"?(t.splice(s,3,{type:"textord",mode:"text",loc:sn.range(a,t[s+2]),text:"---"}),n-=2):(t.splice(s,2,{type:"textord",mode:"text",loc:sn.range(a,t[s+1]),text:"--"}),n-=1)),(r==="'"||r==="`")&&t[s+1].text===r&&(t.splice(s,2,{type:"textord",mode:"text",loc:sn.range(a,t[s+1]),text:r+r}),n-=1)}}parseSymbol(){var t=this.fetch(),n=t.text;if(/^\\verb[^a-zA-Z]/.test(n)){this.consume();var s=n.slice(5),a=s.charAt(0)==="*";if(a&&(s=s.slice(1)),s.length<2||s.charAt(0)!==s.slice(-1))throw new X(`\\verb assertion failed --
                    please report what input caused this bug`);return s=s.slice(1,-1),{type:"verb",mode:"text",body:s,star:a}}Oc.hasOwnProperty(n[0])&&!Ye[this.mode][n[0]]&&(this.settings.strict&&this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Accented Unicode text character "'+n[0]+'" used in math mode',t),n=Oc[n[0]]+n.slice(1));var r=np.exec(n);r&&(n=n.substring(0,r.index),n==="i"?n="\u0131":n==="j"&&(n="\u0237"));var o;if(Ye[this.mode][n]){this.settings.strict&&this.mode==="math"&&Jo.indexOf(n)>=0&&this.settings.reportNonstrict("unicodeTextInMathMode",'Latin-1/Unicode text character "'+n[0]+'" used in math mode',t);var i=Ye[this.mode][n].group,h=sn.range(t),l;if(Vu.hasOwnProperty(i)){var u=i;l={type:"atom",mode:this.mode,family:u,loc:h,text:n}}else l={type:i,mode:this.mode,loc:h,text:n};o=l}else if(n.charCodeAt(0)>=128)this.settings.strict&&(Hc(n.charCodeAt(0))?this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Unicode text character "'+n[0]+'" used in math mode',t):this.settings.reportNonstrict("unknownSymbol",'Unrecognized Unicode character "'+n[0]+'"'+(" ("+n.charCodeAt(0)+")"),t)),o={type:"textord",mode:"text",loc:sn.range(t),text:n};else return null;if(this.consume(),r)for(var p=0;p<r[0].length;p++){var c=r[0][p];if(!Uo[c])throw new X("Unknown accent ' "+c+"'",t);var f=Uo[c][this.mode]||Uo[c].text;if(!f)throw new X("Accent "+c+" unsupported in "+this.mode+" mode",t);o={type:"accent",mode:this.mode,loc:sn.range(t),label:f,isStretchy:!1,isShifty:!0,base:o}}return o}};Bd.endOfExpression=["}","\\endgroup","\\end","\\right","&"];var ki=function(e,t){if(!(typeof e=="string"||e instanceof String))throw new TypeError("KaTeX can only parse string typed expression");var n=new Bd(e,t);delete n.gullet.macros.current["\\df@tag"];var s=n.parse();if(delete n.gullet.macros.current["\\current@color"],delete n.gullet.macros.current["\\color"],n.gullet.macros.get("\\df@tag")){if(!t.displayMode)throw new X("\\tag works only in display equations");s=[{type:"tag",mode:"text",body:s,tag:n.subparse([new mn("\\df@tag")])}]}return s},Od=function(e,t,n){t.textContent="";var s=xi(e,n).toNode();t.appendChild(s)};typeof document<"u"&&document.compatMode!=="CSS1Compat"&&(typeof console<"u"&&console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."),Od=function(){throw new X("KaTeX doesn't work in quirks mode.")});var ip=function(e,t){var n=xi(e,t).toMarkup();return n},lp=function(e,t){var n=new si(t);return ki(e,n)},Rd=function(e,t,n){if(n.throwOnError||!(e instanceof X))throw e;var s=j.makeSpan(["katex-error"],[new Kt(t)]);return s.setAttribute("title",e.toString()),s.setAttribute("style","color:"+n.errorColor),s},xi=function(e,t){var n=new si(t);try{var s=ki(e,n);return w0(s,e,n)}catch(a){return Rd(a,e,n)}},cp=function(e,t){var n=new si(t);try{var s=ki(e,n);return y0(s,e,n)}catch(a){return Rd(a,e,n)}},dp="0.16.22",hp={Span:Sa,Anchor:oi,SymbolNode:Kt,SvgNode:Pn,PathNode:es,LineNode:Ko},Nd={version:dp,render:Od,renderToString:ip,ParseError:X,SETTINGS_SCHEMA:mr,__parse:lp,__renderToDomTree:xi,__renderToHTMLTree:cp,__setFontMetrics:Nu,__defineSymbol:d,__defineFunction:le,__defineMacro:v,__domTree:hp};var Fd=e=>ye(e).replace(/^<p>([\s\S]*)<\/p>$/,"$1"),zd="```",Ca=(e,t)=>`<${e}>${t.map(n=>`<li>${Fd(n)}</li>`).join("")}</${e}>`,$i=(e,t)=>`<a href="${O(e)}" target="_blank" rel="noopener">${t}</a>`;function Hd(e,t){e.innerHTML=`<section class="hero"><h1>Projects</h1>
      <p class="muted">The course is built on these projects. Each one uses the data structures from the ones before it. Projects 6 to 10 are written here, in the site's editor. The others are in VS Code for now: do <a href="#setup">Setup, Part 1</a> first.</p></section>
    ${[["Analysis of algorithms","Do these after Project 5 and before Project 6.",ua.filter(n=>!n.unit)],["Elementary sorts","Do these after Project 7 and before Project 8. Each page teaches what it needs, with figures to step through.",ua.filter(n=>n.unit==="sorts")]].map(([n,s,a])=>`<section class="panel"><h2>Labs: ${n.toLowerCase()}</h2><p class="muted">${s}</p><ol class="questlist">${a.map(r=>`<li><a href="#work-${r.task}"><span class="qdate">Lab ${r.n}</span><span class="qname">${O(r.title)}<br><span class="small muted">${O(r.topic)}</span></span></a></li>`).join("")}</ol></section>`).join("")}
    <section class="panel"><ol class="questlist">${Is.map(n=>{let s=t.stats("p"+n.n);return`<li><a href="#project-${n.n}"><span class="qdate">${O(n.day||"Project "+n.n)}</span><span class="qname">${O(n.title)}<br><span class="small muted">${O(n.topic)}</span></span><span class="qmeta">${s.seen} of ${s.total} reviewed</span></a></li>`}).join("")}</ol></section>`}function Wd(e,t,n){let s=Is.findIndex(f=>f.n===t);if(s<0){location.hash="projects";return}let a=Is[s],r=Is[s-1],o=Is[s+1],i=Xa[a.n],h=`https://github.com/${Gr}/${a.repo}`,l=a.accept||`https://github.com/new?template_owner=${Gr}&template_name=${a.repo}&name=${a.repo.replace("-student","")}&visibility=private`,u=`<nav class="questnav noprint"><a href="#projects">All projects</a><span>${r?`<a href="#project-${r.n}">\u2190 ${O(r.title)}</a>`:""}${o?`<a href="#project-${o.n}">${O(o.title)} \u2192</a>`:""}</span></nav>`;e.innerHTML=`<article class="quest">${u}
    <section class="panel"><p class="small muted">${O(a.topic)}${a.day?" \xB7 "+O(a.day):""}</p>
      <h1>Project ${a.n} \xB7 ${O(a.title)}</h1><p>${Fd(a.intro)}</p>
      <div class="row noprint">${i?`<a class="btn primary" href="#work-${i.task}">Open the editor</a>`:`<a class="btn primary" href="${O(l)}" target="_blank" rel="noopener">Get the project</a>`}<button class="btn" id="preview">Review for this project</button>${n.isTeacher()?'<button class="btn ghost small" id="pprint">Print</button>':""}</div>
      <p class="small">${i?"The idea for this project is from Robert Sedgewick and Kevin Wayne at Princeton.":a.spec?`Read the full assignment first: ${$i(a.spec,"specification")} and ${$i(a.faq,"questions and tips")}. It is by Robert Sedgewick, Kevin Wayne, and others at Princeton. The page here is a guide to it, not a replacement. The specification ends with the library classes you may use.`:`The full assignment is in the project's ${$i(h+"#readme","README")}.`}</p></section>
    <section class="panel"><h2>What you write</h2>${Ca("ul",a.files)}<h2>What it uses</h2>${Ca("ul",a.know)}</section>
    ${i?'<section class="panel"><h2>Tests first</h2><p>The project opens after you write tests that catch most of the broken versions. The editor has the full assignment beside your code.</p></section><section class="panel"><h2>The hidden tests</h2><p>Press <b>Submit</b> in the editor when your own tests pass. You get a score and a report, and you can submit as often as you like.</p><details><summary>How to read the report</summary>'+ye(_s)+"</details></section>":`<section class="panel"><h2>Open it in VS Code</h2>${Ca("ol",[a.accept?"Press **Get the project** and accept the assignment.":"Press **Get the project**. Pick your account as the owner, check that it says **Private**, then press **Create repository**.","In VS Code, open the Command Palette (Mac: Cmd+Shift+P. Windows: Ctrl+Shift+P), type **Git: Clone**, and pick your new repository. Press **Open**, then **Yes, I trust the authors**.","Wait for **Java: Ready** at the bottom of the window.","In the terminal: `git switch -c development`"])}
      <h3>Run the tests</h3><p>Click the flask icon on the left edge, then the play button. To see one line for each test, use the terminal (Windows: Git Bash):</p>
      ${ye(`${zd}
bash scripts/test.sh
bash scripts/test.sh ${a.test}
${zd}`)}
      <p class="small">Most tests fail before you start, and that is right. <code>....</code> is a test that is yours to write.</p></section>`}
    <section class="panel"><h2>A path through it</h2>${Ca("ol",a.steps)}<h2>How to know it is done</h2>${Ca("ul",[...a.goals,"Every test passes, with the ones you wrote."])}</section>
    <section class="panel"><h2>Hints</h2><p class="small muted">Open one. Try again. Open the next only if you are still stuck.</p><div class="hints">${a.hints.map((f,g)=>`<details${g?" hidden":""}><summary>Hint ${g+1}</summary><div>${ye(f)}</div></details>`).join("")}</div></section>
    ${u}</article>`;let p=[...e.querySelectorAll(".hints details")];p.forEach((f,g)=>f.addEventListener("toggle",()=>{f.open&&p[g+1]&&(p[g+1].hidden=!1)})),e.querySelector("#preview").onclick=()=>n.review("p"+a.n);let c=e.querySelector("#pprint");c&&(c.onclick=()=>window.print())}var up=["id","skill","type","topic","calc","set","stem","classes","methods","code","log","question","choices","mono","part","sub","lead","prompt","title","given","sample","source","listI","listII","labels","call","kind"],Yd=new Set(["wr","fr","code","frq","essay"]);function Gd(e){let{backend:t,view:n,$:s,$$:a,esc:r,toast:o,isChoice:i}=e,h=[],l=null,u=null,p=[],c=()=>Date.now(),f=C=>new Date(C).toLocaleString("en-US",{weekday:"short",month:"numeric",day:"numeric",hour:"numeric",minute:"2-digit"}),g=C=>{let I=Math.max(0,Math.round(C/1e3)),W=Math.floor(I/3600),R=Math.floor(I%3600/60),Z=I%60;return(W?W+":"+String(R).padStart(2,"0"):R)+":"+String(Z).padStart(2,"0")},b=C=>{let I=new Date(C),W=R=>String(R).padStart(2,"0");return`${I.getFullYear()}-${W(I.getMonth()+1)}-${W(I.getDate())}T${W(I.getHours())}:${W(I.getMinutes())}`},x=()=>{for(;p.length;)try{p.pop()()}catch{}},T=(C,I)=>i(I)?I.points??C.mock?.partA?.points??1:I.type==="wr"?4:I.type==="fr"?I.scale??C.mock?.partB?.scale??1:e.rowsMax(I),y=(C,I=c())=>C.open?I<C.opensAt?"scheduled":I>=C.closesAt?"ended":"open":"closed",_={closed:"Closed",scheduled:"Scheduled",open:"Open now",ended:"Ended"},B={closed:"",scheduled:"warn",open:"good",ended:""},z=(C,I)=>Math.min(I.started+(C.minutes+(I.extra||0))*6e4,C.closesAt),q=(C,I,W=c())=>I.status!=="submitted"&&W>z(C,I)+12e4,D=(C,I)=>I&&(I.status==="submitted"||q(C,I)),N=(C,I)=>I&&(i(C)?I.choice!==void 0&&I.choice!==null:!!(I.text||"").trim());async function ne(){return h=await t.listExams().catch(()=>[]),h}let oe=C=>h.filter(I=>(I.courses||[]).includes(C.id));function L(C,I,W,R){let Z=e.keyOrders(I,W),me=[...new Set(W.map(K=>K.set).filter(Boolean))],ue=K=>Object.fromEntries(me.filter(fe=>K?.[fe]).map(fe=>[fe,K[fe]])),te=W.map(K=>{let fe=Object.fromEntries(up.filter(Pe=>K[Pe]!==void 0).map(Pe=>[Pe,K[Pe]]));return i(K)&&(fe.order=Z[K.id]?.order||K.choices.map((Pe,Ve)=>Ve)),fe.max=T(C,K),fe}),V=W.map(K=>({...K,max:T(C,K)})),ge=V.reduce((K,fe)=>K+fe.max,0);return{items:{items:te,sets:ue(R)},key:{items:V,sets:ue(R)},total:ge,count:W.length}}function ee(){let C=s("#exampanel");if(!C)return;let I=e.deck(),W=e.course(),R=e.teacherCourses().filter(K=>K.decks[0]===I),Z=h.filter(K=>K.deck===I.id&&(K.courses||[]).some(fe=>R.some(Pe=>Pe.id===fe))).sort((K,fe)=>fe.opensAt-K.opensAt),me=(I.forms||[]).filter(K=>K.items?.length),ue=[...new Set(me.map(K=>K.group||"Forms"))],te=new Date;te.setMinutes(0,0,0),te.setHours(te.getHours()+1);let V=Math.random().toString(36).slice(2,8);C.innerHTML=`<h2>Official exams</h2>
      <p class="small muted">An official exam is taken once, timed, in full screen. Leaving full screen, switching tabs or apps, or reloading locks it until you unlock it from the monitor. Students see no score or key until you release results.</p>
      ${Z.length?`<div class="tablewrap"><table><tbody>${Z.map(K=>{let fe=y(K);return`<tr><td><b>${r(K.name)}</b> <span class="chip ${B[fe]}">${_[fe]}</span>${K.released?' <span class="chip good">Results released</span>':""}<br>
        <span class="small muted">${r(f(K.opensAt))} to ${r(f(K.closesAt))} \xB7 ${K.minutes} minutes \xB7 ${K.count} questions, ${K.total} points${K.needCode?" \xB7 access code":""}${R.length>1?" \xB7 "+K.courses.map(Pe=>e.courseById(Pe)?.period||Pe).join(", "):""}</span></td>
        <td class="num"><a class="btn primary small" href="#exammon-${r(K.id)}">Monitor</a> <button class="btn ghost small" data-xdel="${r(K.id)}">Delete</button></td></tr>`}).join("")}</tbody></table></div>`:'<p class="small muted">None yet.</p>'}
      <details id="examadd"><summary><b>Make an official exam</b></summary>
      <form id="examform" class="stack">
        <label class="stack"><span class="small muted">Name students see</span><input name="name" required maxlength="100" placeholder="Semester 1 Midterm" class="wide-in"></label>
        <label class="stack"><span class="small muted">Questions</span><select name="form" class="wide-in">
          ${ue.map(K=>`<optgroup label="${r(K)}">${me.filter(fe=>(fe.group||"Forms")===K).map(fe=>`<option value="${r(fe.id)}">${r(fe.name)} (${fe.items.length} questions)</option>`).join("")}</optgroup>`).join("")}
          <option value="upload">From a private form file (.json)...</option></select></label>
        <label class="stack" id="xupload" hidden><span class="small muted">Form file made by <code>node tools/export-exam.mjs</code></span><input type="file" name="file" accept=".json,application/json"></label>
        <p class="small muted">A form on the site is public: students can practice it before the exam. For questions no one has seen, write the form in the private folder and upload its file.</p>
        <div class="row">
          <label class="stack"><span class="small muted">Opens</span><input type="datetime-local" name="opens" required value="${b(te.getTime())}"></label>
          <label class="stack"><span class="small muted">Closes</span><input type="datetime-local" name="closes" required value="${b(te.getTime()+90*6e4)}"></label>
          <label class="stack"><span class="small muted">Time limit (minutes)</span><input type="number" name="minutes" min="1" max="600" required value="75" style="max-width:8em"></label>
        </div>
        <div class="row">
          <label class="stack"><span class="small muted">Access code (blank for none)</span><input name="code" maxlength="20" value="${V}" class="mono" style="max-width:10em"></label>
          <label class="small"><input type="checkbox" name="open" checked> Open on schedule (uncheck to keep it closed until you open it from the monitor)</label>
        </div>
        ${R.length>1?`<div class="row small"><span class="muted">Sections:</span>${R.map(K=>`<label><input type="checkbox" name="course" value="${K.id}" ${K===W?"checked":""}> ${r(K.period||K.short)}</label>`).join("")}</div>`:""}
        <div class="row"><button class="btn primary" type="submit">Make the exam</button><span class="small" id="xmsg"></span></div>
      </form></details>`;let ge=s("#examform",C);ge.form.addEventListener("change",()=>{s("#xupload",C).hidden=ge.form.value!=="upload"}),ge.addEventListener("submit",async K=>{K.preventDefault();let fe=new FormData(ge),Pe=s("#xmsg",C),Ve=new Date(String(fe.get("opens"))).getTime(),ct=new Date(String(fe.get("closes"))).getTime(),k=Math.round(+fe.get("minutes"));if(!(ct>Ve)){Pe.textContent="Closes must be after Opens.";return}if(!(k>0&&k<=600)){Pe.textContent="The time limit is 1 to 600 minutes.";return}let M=R.length>1?fe.getAll("course"):[W.id];if(!M.length){Pe.textContent="Check at least one section.";return}let H,Y=I.sets||{},F=String(fe.get("form"));if(F==="upload"){let ze=fe.get("file");if(!ze||!ze.size){Pe.textContent="Choose the form file.";return}try{let dt=JSON.parse(await ze.text());H=dt.items,Y={...Y,...dt.sets||{}},F="upload:"+(dt.id||ze.name)}catch(dt){Pe.textContent="That file is not a form file: "+dt.message;return}if(!Array.isArray(H)||!H.length||H.some(dt=>!dt.id||!dt.type)){Pe.textContent="The file has no questions in it.";return}}else H=I.forms.find(ze=>ze.id===F).items;let re=H.find(ze=>!i(ze)&&!Yd.has(ze.type));if(re){Pe.textContent=`Question ${re.id} is a ${re.type} item, which an exam cannot use yet.`;return}let pe=L(I,F,H,Y),$e="x"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),Be=String(fe.get("code")||"").trim(),De={courses:M,deck:I.id,name:String(fe.get("name")).trim().slice(0,100),form:F.slice(0,200),opensAt:Ve,closesAt:ct,minutes:k,open:!!fe.get("open"),released:!1,needCode:!!Be,count:pe.count,total:pe.total,by:e.displayName()||"",ts:c()};Pe.textContent="Saving...";try{await t.saveExam($e,De),await t.saveExamParts($e,{items:pe.items,key:pe.key,secret:{code:Be}})}catch(ze){Pe.textContent="Not saved: "+(ze.code||ze.message)+". Check that the rules in firestore.rules are published.";return}h=[...h.filter(ze=>ze.id!==$e),{id:$e,...De}],o(`${De.name} is set for ${f(Ve)}.`),ee()}),a("[data-xdel]",C).forEach(K=>K.addEventListener("click",async()=>{if(K.dataset.armed!=="1"){K.dataset.armed="1",K.textContent="Delete it and its questions?";return}try{await t.deleteExam(K.dataset.xdel)}catch(fe){o("Not deleted: "+(fe.code||fe.message));return}h=h.filter(fe=>fe.id!==K.dataset.xdel),o("Deleted. Students' attempts stay in the database."),ee()}))}function ie(){if(!e.me())return"";let I=oe(e.course()).filter(W=>(W.open||W.released)&&W.closesAt>c()-21*864e5&&W.opensAt<c()+14*864e5).sort((W,R)=>W.opensAt-R.opensAt);return I.length?`<section class="panel exams-home"><span class="eyebrow">Official exams</span>${I.map(W=>{let R=y(W);return`<div class="row spread"><div><b>${r(W.name)}</b> <span class="chip ${B[R]}">${R==="open"?"Open now":R==="scheduled"?"Opens "+r(f(W.opensAt)):W.released?"Results released":"Closed"}</span><br>
      <span class="small muted">${W.minutes} minutes \xB7 ${W.count} questions \xB7 ${r(f(W.opensAt))} to ${r(f(W.closesAt))}</span></div>
      <a class="btn ${R==="open"?"primary":""}" href="#exam-${r(W.id)}">${R==="open"?"Go to the exam":W.released?"See results":"Details"}</a></div>`}).join("")}</section>`:""}async function Ie(C){x(),n.className="",h.some(ue=>ue.id===C)||await ne();let I=h.find(ue=>ue.id===C),W=e.me();if(!I){n.innerHTML='<section class="panel"><h1>No such exam</h1><p><a href="#home">Home</a></p></section>';return}if(await e.switchTo(I.courses),!W){n.innerHTML=`<section class="panel"><h1>${r(I.name)}</h1><p>Official exams are for students on the roster. To check the exam, open Monitor on the Class tab.</p><p><a href="#teacher">Class tab</a></p></section>`;return}let R=t.attemptId(C),Z=await t.getAttempt(R).catch(()=>null);if(Z&&D(I,Z))return Ba(I,Z);if(Z)return Pt(I,Z);_e(I),p.push(t.watchExam(C,ue=>{if(!ue)return;let te=h.findIndex(V=>V.id===C);h[te]=ue,!l&&location.hash==="#exam-"+C&&_e(ue)}));let me=setInterval(()=>{if(!l&&location.hash==="#exam-"+C){let ue=s("#xwait"),te=h.find(V=>V.id===C);ue&&te&&(y(te)==="scheduled"&&te.opensAt-c()<=0?_e(te):ue.textContent=g(te.opensAt-c()))}},1e3);p.push(()=>clearInterval(me))}function _e(C){let I=y(C),W=window.screen?.isExtended===!0;n.innerHTML=`<section class="panel enter">
      <span class="eyebrow">Official exam</span><h1>${r(C.name)}</h1>
      <p><b>${C.minutes} minutes</b> \xB7 ${C.count} questions \xB7 ${C.total} points \xB7 open ${r(f(C.opensAt))} to ${r(f(C.closesAt))}</p>
      ${I==="open"?`
      <div class="note"><span class="eyebrow">Before you start</span><ul>
        <li>The exam runs in full screen. Close every other tab and app first.</li>
        <li>Leaving full screen, switching tabs or apps, or reloading the page <b>locks the exam</b>. It stays locked until it is unlocked from the teacher's screen. The clock keeps running while it is locked.</li>
        <li>Copy and paste, the right-click menu, and printing are turned off.</li>
        <li>One attempt. Answers save as you go. When time runs out, what you have is handed in.</li>
        <li>Scores and keys appear here after results are released.</li></ul></div>
      ${W?'<div class="note trap"><span class="eyebrow">Second screen</span><p>This computer has a second screen connected. Disconnect it before you start. A second screen is noted on your exam.</p></div>':""}
      <form id="xstart" class="stack">
        ${C.needCode?'<label class="stack"><span class="small muted">Access code</span><input name="code" required autocomplete="off" class="mono" style="max-width:12em"></label>':""}
        <label class="small"><input type="checkbox" name="ok" required> I am ready. I will stay in this window until I hand in.</label>
        <div class="row"><button class="btn primary big" type="submit">Start the exam</button><span class="small" id="xmsg"></span></div>
      </form>`:I==="scheduled"?`<p class="countdown">Opens in <span id="xwait">${g(C.opensAt-c())}</span></p><p class="small muted">Keep this page open. The Start button appears when the exam opens.</p>`:I==="ended"?"<p>This exam has closed.</p>":"<p>This exam is not open. It opens when the teacher opens it.</p>"}
      <div class="row"><a class="btn ghost" href="#home">Home</a></div></section>`,s("#xstart")?.addEventListener("submit",async R=>{R.preventDefault();let Z=new FormData(R.target),me=s("#xmsg");if(!await Ae()){me.textContent="Chrome did not go full screen. Press Start again, and allow full screen if Chrome asks.";return}me.textContent="Starting...";let ue=e.me(),te={exam:C.id,sid:ue.id,name:(ue.name||e.user()?.email||"").slice(0,100),courses:C.courses,status:"in",answers:{},exits:[],lockReason:"",screens:window.screen?.isExtended?2:1,code:C.needCode?String(Z.get("code")||"").trim():"",unlocks:0,extra:0},V=c(),ge;try{ge=await t.startAttempt(C.id,te)}catch(K){await Ee(),me.textContent=/permission/i.test(K.code||K.message)?C.needCode?"That access code is not right, or the exam is not open.":"The exam is not open for you. Check with the teacher.":"Could not start: "+(K.code||K.message);return}await We(C,ge,ge.started-V)})}async function Ae(){try{document.fullscreenElement||await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{return!1}try{await navigator.keyboard?.lock?.()}catch{}return!!document.fullscreenElement}async function Ee(){try{navigator.keyboard?.unlock?.()}catch{}try{document.fullscreenElement&&await document.exitFullscreen()}catch{}}async function wt(C){let I=await t.getExamItems(C.id),W=e.deck();return W.sets={...W.sets||{},...I?.sets||{}},I?.items||[]}async function We(C,I,W=0){x();let R;try{R=await wt(C)}catch{R=null}if(!R?.length){await Ee(),n.innerHTML=`<section class="panel"><h1>${r(C.name)}</h1><p>The questions did not load. Check the connection and open the exam again. It opens locked, and the teacher unlocks it.</p></section>`;return}l={exam:C,items:R,attempt:I,answers:I.answers||{},i:0,skew:W,dirty:!1,saving:!1,status:I.status,exits:I.exits||[]},document.body.classList.add("examlock"),Es(!0),p.push(()=>Es(!1)),p.push(t.watchAttempt(I.id,me=>{!me||!l||(l.attempt=me,me.status==="in"&&l.status==="locked"?(l.status="in",l.exits=me.exits||l.exits,zr()):me.status==="submitted"&&l.status!=="submitted"?na(!1):(l.exits=me.exits||l.exits,vt()))})),p.push(t.watchExam(C.id,me=>{me&&l&&(l.exam=me,vt())}));let Z=setInterval(()=>{Gn(),vt()},1e3);if(p.push(()=>clearInterval(Z)),I.status==="locked"){l.status="locked",Ms(I.lockReason||"");return}Ft()}async function Pt(C,I){if(I.status==="in"){let W=[...I.exits||[],{t:c(),why:"opened the exam again (the page was closed or reloaded)"}];try{await t.saveAttempt(I.id,{status:"locked",exits:W}),I={...I,status:"locked",exits:W}}catch{I={...I,status:"locked",exits:W}}}n.innerHTML=`<section class="panel enter"><span class="eyebrow">Official exam</span><h1>${r(C.name)}</h1>
      <p>This exam was started and then left. It is locked. Press Continue to go back to full screen, then explain what happened. It stays locked until it is unlocked from the teacher's screen.</p>
      <div class="row"><button class="btn primary big" id="xresume">Continue</button></div></section>`,s("#xresume").addEventListener("click",async()=>{await Ae(),We(C,I)})}let nt=["copy","cut","paste","contextmenu","drop","dragstart","beforeprint"],Fn=new Set(["c","x","v","p","s","f","g","u","o","n","t","w","r","l","h","j","d","k","e","i","m","q","y"]),ot=C=>{l&&(C.preventDefault(),C.stopPropagation(),(C.type==="paste"||C.type==="copy"||C.type==="cut")&&o("Copy and paste are turned off during the exam."))},lt=C=>{if(!l)return;let I=(C.key||"").toLowerCase(),W=C.ctrlKey||C.metaKey;W&&!C.shiftKey&&(I==="z"||I==="a")||(I==="f12"||I==="printscreen"||W&&(C.shiftKey||C.altKey)||W&&Fn.has(I)||C.altKey&&(I==="arrowleft"||I==="arrowright"))&&(C.preventDefault(),C.stopPropagation())},cn=()=>{l&&!document.fullscreenElement&&Yn("left full screen")},st=()=>{l&&document.hidden&&Yn("switched tabs or hid the window")},It=null,Hn=()=>{clearTimeout(It),It=setTimeout(()=>{l&&!document.hasFocus()&&Yn("switched to another window or app")},300)},Wn=C=>{!l||l.status!=="in"||(Yn("closed or reloaded the page"),C.preventDefault(),C.returnValue="")};function Es(C){let I=C?"addEventListener":"removeEventListener";for(let W of nt)document[I](W,ot,!0);document[I]("keydown",lt,!0),document[I]("fullscreenchange",cn),document[I]("visibilitychange",st),window[I]("blur",Hn),window[I]("beforeunload",Wn),C||(clearTimeout(It),document.body.classList.remove("examlock"))}function Yn(C){if(!l||l.status!=="in")return;l.status="locked",l.exits=[...l.exits,{t:c(),why:C}];let I={status:"locked",exits:l.exits,answers:l.answers};l.dirty=!1,t.saveAttempt(l.attempt.id,I).catch(()=>{l&&(l.pendingLock=I)}),Ms("")}function os(){l&&(l.dirty=!0,l.dirtyAt||(l.dirtyAt=c()))}async function Gn(C=!1){if(!l||!l.dirty||l.saving||l.status!=="in"||!C&&c()-l.dirtyAt<1500)return;l.saving=!0,l.dirty=!1,l.dirtyAt=0;let I=s("#xsaved");try{await t.saveAttempt(l.attempt.id,{answers:l.answers}),I&&(I.textContent="Saved")}catch{l&&(l.dirty=!0,l.dirtyAt=c()),I&&(I.textContent="Not saved yet. Check the connection.")}l&&(l.saving=!1)}function Xt(){let C=l.exam,I=l.attempt;return z(C,I)-(c()+(l.skew||0))}function vt(){if(!l)return;let C=Xt(),I=s("#xclock");I&&(I.textContent=g(C),I.classList.toggle("bad-t",C<5*6e4));let W=s("#xclock2");W&&(W.textContent=g(C)),C<=0&&l.status!=="submitted"&&na(!0)}function is(){return`<div class="xnav" role="navigation" aria-label="Questions">${l.items.map((C,I)=>`<button class="xq ${N(C,l.answers[C.id])?"done":""} ${I===l.i?"here":""}" data-q="${I}" aria-label="Question ${I+1}${N(C,l.answers[C.id])?", answered":""}">${I+1}</button>`).join("")}</div>`}function Ft(){let C=l.items[l.i];n.className=C.set||Yd.has(C.type)?"wide":"",n.innerHTML=`<div class="xbar"><b>${r(l.exam.name)}</b><span class="small muted">Question ${l.i+1} of ${l.items.length} \xB7 ${C.max} point${C.max===1?"":"s"}</span><span class="small muted" id="xsaved">Saved</span><span class="xclock" id="xclock" title="Time left"></span></div>
      ${is()}
      <section class="panel" id="card"></section>
      <div class="row spread"><button class="btn" id="prev" ${l.i===0?"disabled":""}>Back</button>
        ${l.i<l.items.length-1?'<button class="btn primary big" id="next">Next</button>':'<button class="btn primary big" id="handin">Hand in</button>'}</div>`;let I=l.answers[C.id]||(i(C)?{order:C.order}:{});i(C)&&!I.order&&(I.order=C.order),e.mountItem(s("#card"),C,{mode:"mock",saved:I,onAnswer:R=>{l.answers[C.id]=i(C)?{choice:R.choice,order:R.order}:{text:(R.text||"").slice(0,2e4)},os(),s(`.xq[data-q="${l.i}"]`)?.classList.toggle("done",N(C,l.answers[C.id]))}});let W=s("#card textarea");W&&(W.value=I.text||"",W.setAttribute("autocomplete","off"),W.spellcheck=!1),a(".xq").forEach(R=>R.addEventListener("click",()=>Zt(+R.dataset.q))),s("#prev").addEventListener("click",()=>Zt(l.i-1)),s("#next")?.addEventListener("click",()=>Zt(l.i+1)),s("#handin")?.addEventListener("click",()=>Nr()),vt()}function Zt(C){!l||C<0||C>=l.items.length||(Gn(!0),l.i=C,Ft(),window.scrollTo(0,0))}function Nr(){let C=l.items.filter(I=>!N(I,l.answers[I.id])).length;n.insertAdjacentHTML("beforeend",`<div class="xover" id="xconfirm"><section class="panel"><h2>Hand in?</h2>
      <p>${C?`<b>${C} question${C===1?" is":"s are"} blank.</b> `:"Every question has an answer. "}After you hand in, the exam cannot be opened again.</p>
      <div class="row"><button class="btn primary big" id="xyes">Hand in</button><button class="btn big" id="xno">Keep working</button></div></section></div>`),s("#xno").addEventListener("click",()=>s("#xconfirm").remove()),s("#xyes").addEventListener("click",()=>na(!1))}async function na(C){if(!l||l.finishing)return;l.finishing=!0;let{exam:I,attempt:W}=l;if(l.status!=="submitted")try{await t.saveAttempt(W.id,{answers:l.answers,status:"submitted"})}catch{}l.status="submitted";let R={...W,status:"submitted",submittedAt:c(),answers:l.answers};l=null,x(),await Ee(),Ba(I,R,C)}function Ms(C){n.className="";let I=l.exits[l.exits.length-1];n.innerHTML=`<section class="panel enter xlocked" role="alertdialog" aria-labelledby="xlh">
      <span class="eyebrow">${r(l.exam.name)} \xB7 <span id="xclock2">${g(Xt())}</span> left</span>
      <h1 id="xlh">The exam is locked</h1>
      <p>${I?`At ${r(new Date(I.t).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit"}))} you ${r(I.why)}. `:""}Raise your hand. The exam stays locked until it is unlocked from the teacher's screen. The clock keeps running.</p>
      <label class="stack"><span class="small muted">What happened?</span><textarea id="xwhy" rows="3" maxlength="500">${r(C)}</textarea></label>
      <div class="row"><button class="btn" id="xsend">Send</button><span class="small muted" id="xsent"></span></div></section>`,s("#xsend").addEventListener("click",async()=>{let W=s("#xwhy").value.trim().slice(0,500);try{l.pendingLock&&(await t.saveAttempt(l.attempt.id,l.pendingLock),l.pendingLock=null),await t.saveAttempt(l.attempt.id,{lockReason:W}),s("#xsent").textContent="Sent."}catch{s("#xsent").textContent="Not sent. Check the connection and press Send again."}})}function zr(){n.className="",n.innerHTML=`<section class="panel enter"><span class="eyebrow">${r(l.exam.name)}</span><h1>Unlocked</h1>
      <p>Press Continue to go back to full screen and keep working.</p>
      <div class="row"><button class="btn primary big" id="xcont">Continue</button></div></section>`,s("#xcont").addEventListener("click",async()=>{if(!await Ae()){o("Chrome did not go full screen. Press Continue again.");return}Ft()})}async function Ba(C,I,W=!1){n.className="";let R=I.status!=="submitted";if(n.innerHTML=`<section class="panel enter"><span class="eyebrow">Official exam</span><h1>${r(C.name)}</h1>
      <p>${W||R?"Time is up. Your saved answers were handed in.":"Handed in."}${I.submittedAt?` ${r(f(I.submittedAt))}.`:""}</p>
      <div id="xresults"><p class="muted">${C.released?"Loading your results...":"Scores and the key appear here after results are released."}</p></div>
      <div class="row"><a class="btn" href="#home">Home</a></div></section>`,!C.released)return;let Z,me;try{[Z,me]=await Promise.all([t.getScore(I.id),t.getExamKey(C.id)])}catch{Z=null}let ue=s("#xresults");if(!ue)return;if(!Z||!me){ue.innerHTML='<p class="muted">Your results are not ready yet.</p>';return}let te=e.deck();te.sets={...te.sets||{},...me.sets||{}},ue.innerHTML=`<div class="row"><span class="scorebig">${Z.score} / ${Z.total}</span><span class="muted">multiple choice ${Z.mc.got} / ${Z.mc.max}${Object.keys(Z.marks||{}).length?` \xB7 written ${Z.score-Z.mc.got} / ${Z.total-Z.mc.max}`:""}</span></div>
      ${Fr(me.items,I.answers||{},Z.marks||{})}`}function Fr(C,I,W){return C.map((R,Z)=>{let me=I[R.id]||{};if(i(R)){let V=me.choice===R.answer;return`<details class="panel" ${V?"":"open"}><summary><span class="chip ${V?"good":"bad"}">${V?R.max:0} / ${R.max}</span> ${Z+1}. ${r(e.skillName(R.skill))}</summary>
          <div class="stack">${R.stem?`<p>${e.prose(R.stem)}</p>`:""}${R.classes?e.codeBlock(R.classes):""}${R.code?e.codeBlock(R.code):""}<p><b>${e.prose(R.question)}</b></p>
          ${me.choice!==void 0&&!V?`<div class="feedback no"><span class="verdict">Your answer: ${e.choiceText(R.choices[me.choice])}</span><p>${e.prose(R.why?.[me.choice]||"")}</p></div>`:me.choice===void 0?'<div class="feedback no"><span class="verdict">Left blank.</span></div>':""}
          <div class="feedback ok"><span class="verdict">Answer: ${e.choiceText(R.choices[R.answer])}</span><p>${e.prose(R.why?.[R.answer]||"")}</p></div></div></details>`}let ue=W[R.id],te=ue?ue.score*(R.type==="fr"&&R.max||1):null;return`<details class="panel" open><summary><span class="chip ${te===null?"":te===R.max?"good":te>0?"warn":"bad"}">${te===null?"not marked":`${te} / ${R.max}`}</span> ${Z+1}. ${r(R.title||e.skillName(R.skill))}</summary>
        <div class="stack"><b>Your answer</b><div class="your">${r(me.text||"(blank)")}</div>
        ${ue?.comment?`<p><b>Comment:</b> ${r(ue.comment)}</p>`:""}
        ${R.type==="fr"?e.frExamplesHTML(R,ue?.score||0):R.type==="wr"?e.modelHTML(R,ue?.score||0,(ue?.levels||[]).every(V=>V===2)):R.rows?e.solutionHTML(R,ue?.score||0):""}</div></details>`}).join("")}async function Ht(C){x(),n.className="wide",n.innerHTML='<p class="muted">Loading the exam...</p>',await ne();let I=h.find(V=>V.id===C);if(!I){n.innerHTML='<section class="panel"><h1>No such exam</h1><p><a href="#teacher">Class tab</a></p></section>';return}await e.switchTo(I.courses);let W,R,Z=[],me=[];try{[W,R,me]=await Promise.all([t.getExamKey(C),t.getExamSecret(C),t.listScores(C)]);for(let V of I.courses)Z.push(...await t.listStudents(V).catch(()=>[]))}catch(V){n.innerHTML=`<section class="panel"><h1>Could not load the exam</h1><p>${r(V.code||V.message)}</p><p class="muted">Check that the rules in firestore.rules are published.</p></section>`;return}Z=Z.filter((V,ge)=>Z.findIndex(K=>K.id===V.id)===ge);let ue=e.deck();ue.sets={...ue.sets||{},...W?.sets||{}},n.innerHTML="",u={exam:I,key:W?.items||[],code:R?.code||"",roster:Z,attempts:[],scores:Object.fromEntries(me.map(V=>[V.id,V])),marking:null,open:new Set},p.push(t.watchExam(C,V=>{if(V&&u){u.exam=V;let ge=h.findIndex(K=>K.id===C);ge>=0&&(h[ge]=V),mt()}})),p.push(t.watchAttempts(C,(V,ge)=>{if(u){if(ge){o("Live updates stopped: "+(ge.code||ge.message));return}u.attempts=V||[],mt()}}));let te=setInterval(()=>{u&&location.hash==="#exammon-"+C&&Wr()},1e3);p.push(()=>clearInterval(te),()=>{u=null})}let ls=C=>{let I=0,W=0;for(let R of u.key)i(R)&&(W+=R.max,C?.answers?.[R.id]?.choice===R.answer&&(I+=R.max));return{got:I,max:W}},kt=()=>u.key.filter(C=>!i(C)),xn=C=>u.scores[C.id]?.marks||{},cs=C=>kt().reduce((I,W)=>{let R=xn(C)[W.id];return I+(R?R.score*(W.type==="fr"?W.max:1):0)},0),Un=C=>kt().filter(I=>xn(C)[I.id]).length;function en(){let C=Object.fromEntries(u.attempts.map(R=>[R.sid,R])),I=u.roster.map(R=>({r:R,a:C[R.id]||null}));for(let R of u.attempts)u.roster.some(Z=>Z.id===R.sid)||I.push({r:{id:R.sid,name:R.name||R.sid},a:R});let W=({a:R})=>R?R.status==="locked"&&!q(u.exam,R)?0:D(u.exam,R)?2:1:3;return I.sort((R,Z)=>W(R)-W(Z)||e.byLastName(R.r,Z.r))}function Hr(C){return C?C.status==="submitted"?'<span class="chip good">Handed in</span>':q(u.exam,C)?'<span class="chip">Time ran out</span>':C.status==="locked"?`<span class="chip bad">Locked</span>${C.lockReason?`<br><span class="small">"${r(C.lockReason)}"</span>`:""}`:'<span class="chip accent">Working</span>':'<span class="chip">Not started</span>'}function mt(){if(!u||!location.hash.startsWith("#exammon-"))return;let C=u.exam,I=y(C),W=en();s("#xmonroot")||(n.innerHTML=`<div id="xmonroot" class="stack"><section class="hero" id="xhead"></section><section class="kpis" id="xkpis"></section>
        <section class="panel"><div class="row" id="xbtns"></div>
          <p class="small muted">Close stops new starts. Students already working keep their time. End for everyone now closes the window, and every open exam is handed in within a minute. Release results lets students see their score, the key, and your marks.</p>
          <details><summary>Change the times</summary><form id="xtimes" class="row">
            <label class="stack"><span class="small muted">Opens</span><input type="datetime-local" name="opens" value="${b(C.opensAt)}"></label>
            <label class="stack"><span class="small muted">Closes</span><input type="datetime-local" name="closes" value="${b(C.closesAt)}"></label>
            <label class="stack"><span class="small muted">Time limit (minutes)</span><input type="number" name="minutes" min="1" max="600" value="${C.minutes}" style="max-width:8em"></label>
            <button class="btn" type="submit">Save</button></form></details></section>
        <section class="panel"><h2>Students</h2><div class="tablewrap" id="xtable"></div>
          <p class="small muted">Live: this table updates by itself. Reset deletes the attempt and its marks, so the student can start again while the exam is open.</p></section>
        <section class="panel" id="xmarking" hidden></section></div>`,s("#xtimes").addEventListener("submit",te=>{te.preventDefault();let V=new FormData(te.target),ge=new Date(String(V.get("opens"))).getTime(),K=new Date(String(V.get("closes"))).getTime(),fe=Math.round(+V.get("minutes"));if(!(K>ge)||!(fe>0&&fe<=600)){o("Closes must be after Opens, and the limit 1 to 600 minutes.");return}$n({opensAt:ge,closesAt:K,minutes:fe},"Times saved.")}),s("#xmonroot").addEventListener("click",La));let R={in:0,locked:0,done:0,none:0};for(let{a:te}of W)te?D(C,te)?R.done++:te.status==="locked"?R.locked++:R.in++:R.none++;let Z=(te,V,ge,K="btn")=>`<button class="${K}" data-act="${r(te)}">${u.armed===te?ge:V}</button>`;s("#xhead").innerHTML=`<span class="eyebrow">Official exam \xB7 monitor</span><h1>${r(C.name)}</h1>
      <p><span class="chip ${B[I]}">${_[I]}</span> ${r(f(C.opensAt))} to ${r(f(C.closesAt))} \xB7 ${C.minutes} minutes \xB7 ${C.count} questions, ${C.total} points${C.needCode?` \xB7 access code <b class="mono" id="xcode">${r(u.code)}</b>`:""}${C.released?' \xB7 <span class="chip good">Results released</span>':""}</p>`,s("#xkpis").innerHTML=`<div class="kpi"><b>${R.in}</b><span class="small muted">working</span></div>
      <div class="kpi"><b class="${R.locked?"bad-t":""}">${R.locked}</b><span class="small muted">locked</span></div>
      <div class="kpi"><b>${R.done}</b><span class="small muted">handed in</span></div>
      <div class="kpi"><b>${R.none}</b><span class="small muted">not started</span></div>`;let me=u.attempts.filter(te=>D(C,te)&&Un(te)<kt().length).length;s("#xbtns").innerHTML=`${C.open?Z("close","Close it","Close it?"):Z("open","Open it","Open it?","btn primary")}
      ${I==="open"?Z("end","End for everyone now","End it for everyone?"):""}
      ${C.released?Z("hide","Hide results","Hide results?"):Z("release","Release results",me?`${me} not fully marked. Release anyway?`:"Release results?","btn primary")}
      <button class="btn" data-act="csv">Download CSV</button><a class="btn ghost" href="#teacher">Class tab</a>`;let ue=new Set(a("details.xexits[open]").map(te=>te.dataset.sid));s("#xtable").innerHTML=`<table class="xmon"><thead><tr><th>Student</th><th>Status</th><th class="num">Time left</th><th class="num">Answered</th><th>Exits</th><th class="num">Multiple choice</th><th class="num">Written</th><th></th></tr></thead><tbody>
        ${W.map(({r:te,a:V})=>{let ge=V?ls(V):null,K=V?u.key.filter(Ve=>N(Ve,V.answers?.[Ve.id])).length:0,fe=kt().length,Pe=V&&D(C,V);return`<tr data-sid="${r(te.id)}" class="${V?.status==="locked"&&!Pe?"xrowlock":""}">
          <td><b>${r(te.name||te.login||te.id)}</b>${V?.screens>1?' <span class="chip warn" title="A second screen was connected at the start">2 screens</span>':""}</td>
          <td>${Hr(V)}</td>
          <td class="num mono" data-left="${V&&!Pe?r(V.id):""}"><span>${V&&!Pe?g(z(C,V)-c()):"\u2013"}</span>${V?.extra?` <span class="small muted">(+${V.extra})</span>`:""}</td>
          <td class="num">${V?`${K} / ${u.key.length}`:"\u2013"}</td>
          <td>${V?.exits?.length?`<details class="xexits" data-sid="${r(te.id)}" ${ue.has(te.id)?"open":""}><summary>${V.exits.length}</summary><ul class="small">${V.exits.map(Ve=>`<li>${r(new Date(Ve.t).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit"}))}: ${r(Ve.why)}</li>`).join("")}</ul></details>`:V?"0":"\u2013"}</td>
          <td class="num">${V?`${ge.got} / ${ge.max}`:"\u2013"}</td>
          <td class="num">${V&&fe&&Pe?`${cs(V)} / ${C.total-ge.max} <span class="small muted">(${Un(V)} of ${fe} marked)</span>`:"\u2013"}</td>
          <td class="num" style="white-space:nowrap">${V?`${V.status==="locked"&&!Pe?`<button class="btn primary small" data-act="unlock:${r(V.id)}">Unlock</button> `:""}${Pe?"":`<button class="btn ghost small" data-act="more:${r(V.id)}">+5 min</button> ${Z("hand:"+V.id,"Hand in","Hand it in?","btn ghost small")} `}${Pe&&fe?`<button class="btn small" data-act="mark:${r(V.id)}">Mark</button> `:""}${Z("reset:"+V.id,"Reset","Delete the attempt?","btn ghost small")}`:""}</td></tr>`}).join("")}
      </tbody></table>`}function Wr(){for(let C of a("[data-left]")){if(!C.dataset.left)continue;let I=u.attempts.find(W=>W.id===C.dataset.left);if(I){if(D(u.exam,I)){mt();return}C.firstElementChild.textContent=g(z(u.exam,I)-c())}}}async function $n(C,I){try{await t.updateExam(u.exam.id,{...C}),o(I)}catch(W){o("Not saved: "+(W.code||W.message))}}async function La(C){let I=C.target.closest("[data-act]");if(!I||!u)return;let W=I.dataset.act,[R,Z]=W.split(/:(.*)/s),me=u.exam,ue=Z?u.attempts.find(ge=>ge.id===Z):null;if(["close","end","hide","release","hand","reset"].includes(R)&&u.armed!==W){u.armed=W,mt();return}u.armed=null;let V=async(ge,K)=>{try{await t.teacherUpdateAttempt(ue.id,ge),o(K)}catch(fe){o("Not saved: "+(fe.code||fe.message))}};if(R==="open")return $n({open:!0},"Open. Students can start inside the window.");if(R==="close")return $n({open:!1},"Closed to new starts.");if(R==="end")return $n({closesAt:Math.max(me.opensAt+1,c())},"Ended. Open exams hand in within a minute.");if(R==="hide")return $n({released:!1},"Results hidden.");if(R==="release"){try{for(let ge of u.attempts.filter(K=>D(me,K)))await ds(ge)}catch(ge){o("Scores not saved: "+(ge.code||ge.message));return}return $n({released:!0},"Released. Students see their results on the exam's page.")}if(R==="csv")return Yr();if(ue){if(R==="unlock")return V({status:"in",unlocks:(ue.unlocks||0)+1,lockReason:""},`Unlocked ${ue.name}.`);if(R==="more")return V({extra:(ue.extra||0)+5},`5 more minutes for ${ue.name}.`);if(R==="hand")return V({status:"submitted"},`Handed in ${ue.name}'s exam.`);if(R==="reset"){try{await t.deleteAttempt(ue.id),delete u.scores[ue.id],o("Reset. The student can start again while the exam is open.")}catch(ge){o("Not reset: "+(ge.code||ge.message))}return}R==="mark"&&(u.marking=ue.id,Oa(),s("#xmarking").scrollIntoView({block:"start"}))}}async function ds(C,I=xn(C)){let W=ls(C),R={exam:u.exam.id,sid:C.sid,courses:u.exam.courses,mc:W,marks:I,score:W.got+kt().reduce((Z,me)=>Z+(I[me.id]?I[me.id].score*(me.type==="fr"?me.max:1):0),0),total:u.exam.total,by:e.displayName()||"",ts:c()};await t.saveScore(C.id,R),u.scores[C.id]={id:C.id,...R}}function Oa(){let C=s("#xmarking");if(!C)return;let I=u.attempts.find(Z=>Z.id===u.marking);if(!I){C.hidden=!0;return}C.hidden=!1;let W={...xn(I)},R=kt();C.innerHTML=`<div class="row spread"><h2>Marking: ${r(I.name)}</h2><button class="btn ghost" id="xmclose">Close</button></div>
      <p class="small muted">Pick the level in each row and save. A saved mark can be redone. Multiple choice is scored by itself: ${ls(I).got} / ${ls(I).max}.</p>
      ${R.map(Z=>{let me=W[Z.id];return`<div class="panel" data-mitem="${r(Z.id)}"><div class="row"><span class="chip accent">${r(e.skillName(Z.skill))}</span>${me?`<span class="chip good">marked ${me.score*(Z.type==="fr"?Z.max:1)} / ${Z.max}</span>`:'<span class="chip warn">not marked</span>'}</div>
        ${e.itemHTML(Z,{mode:"mock",sourcesOpen:!1}).replace(/<label for="wr-[^"]*"[^>]*>[^<]*<\/label>\s*<textarea[^>]*><\/textarea>/,"")}
        <b>Answer</b><div class="your">${r(I.answers?.[Z.id]?.text||"(blank)")}</div><div class="xmarkarea"></div></div>`}).join("")}`,s("#xmclose").addEventListener("click",()=>{u.marking=null,C.hidden=!0});for(let Z of R){let me=s(`[data-mitem="${CSS.escape(Z.id)}"] .xmarkarea`,C),ue=async(V,ge)=>{W[Z.id]={score:V,levels:ge||[V]};try{await ds(I,W),o("Saved."),mt(),Oa()}catch(K){o("Not saved: "+(K.code||K.message))}};Z.type==="fr"?e.scoreFR(me,Z,V=>ue(V),{showExamples:!1}):Z.type==="wr"?e.scoreWR(me,Z,I.answers?.[Z.id]?.text||"",ue,{showModel:!1}):e.scoreRubric(me,Z,ue,{showModel:!1});let te=W[Z.id];te?.levels&&te.levels.forEach((V,ge)=>{let K=s(`input[name="${Z.type==="fr"?`f-${Z.id}`:`r-${Z.id}-${ge}`}"][value="${V}"]`,me);K&&(K.checked=!0,K.dispatchEvent(new Event("change",{bubbles:!0})))}),a("button#savewr",me).forEach(V=>{V.textContent="Save the mark",V.removeAttribute("id"),V.classList.add("xsavemark")}),a("p > b",me).slice(0,1).forEach(V=>{V.textContent="Mark the answer."})}}function Yr(){let C=u.exam,I=ue=>`"${String(ue??"").replace(/"/g,'""')}"`,R=[["Name","Email or id","Status","Started","Handed in","Exits","Unlocks","Extra minutes","Multiple choice","Written","Total",...u.key.map((ue,te)=>`Q${te+1} ${ue.id}`)].map(I).join(",")];for(let{r:ue,a:te}of en()){let V=te?ls(te):null,ge=te?te.status==="submitted"?"handed in":q(C,te)?"time ran out":te.status:"not started";R.push([ue.name||ue.login||ue.id,ue.email||ue.id,ge,te?new Date(te.started).toLocaleString():"",te?.submittedAt?new Date(te.submittedAt).toLocaleString():"",te?.exits?.length||0,te?.unlocks||0,te?.extra||0,V?V.got:"",te?cs(te):"",te?V.got+cs(te):"",...u.key.map(K=>{let fe=te?.answers?.[K.id];if(!fe)return"";if(i(K))return fe.choice===void 0?"":fe.choice===K.answer?"right":"ABCD"[(K.order||fe.order||[]).indexOf(fe.choice)]||"wrong";let Pe=xn(te)[K.id];return Pe?Pe.score*(K.type==="fr"?K.max:1):"unmarked"})].map(I).join(","))}let Z=new Blob([R.join(`
`)],{type:"text/csv"}),me=document.createElement("a");me.href=URL.createObjectURL(Z),me.download=`${C.name.replace(/[^\w ]+/g,"")}.csv`,me.click()}function Ra(){return l?!1:(x(),!0)}return{load:ne,homeHTML:ie,renderExamPanel:ee,renderExam:Ie,renderMonitor:Ht,leave:Ra,taking:()=>!!l,all:()=>h}}var Q=(e,t=document)=>t.querySelector(e),Oe=(e,t=document)=>[...t.querySelectorAll(e)],$=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),St=e=>P.skills.find(t=>t.id===e)?.name||e,mp=e=>P.skills.find(t=>t.id===e)?.from||"",fp={mcq:"Code reading",output:"Type the output",trace:"Trace table",wr:"Written response",vocab:"Vocabulary",fr:"Free response",frq:"Free response"},Vd=(e,t)=>{try{return Nd.renderToString(e,{displayMode:t,output:"mathml",throwOnError:!1})}catch{return $(e)}};function Di(e){return String(e??"").replace(/\\\$/g,"\0").split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g).map(t=>/^\$\$[\s\S]+\$\$$/.test(t)?Vd(t.slice(2,-2),!0):/^\$[^$]+\$$/.test(t)?Vd(t.slice(1,-1),!1):$(t).replace(/\n/g,"<br>")).join("").replace(/\u0000/g,"$")}var gt=e=>P.lang==="math"?Di(e):$(e),ea=e=>P.typeNames?.[e]||fp[e]||e,kn=e=>e.type==="mcq"||e.type==="vocab",Ir={dbq:["Document-based question","Write an essay that responds to the question, using at least four of the documents and evidence beyond them. On the exam this is 60 minutes, with a 15-minute reading period."],leq:["Long essay question","Write an essay that responds to the question with a thesis, context, specific evidence, and reasoning. On the exam this is 40 minutes."],scotus:["SCOTUS comparison question","Answer each part in a few sentences, comparing the case described with the required Supreme Court case. On the exam this is about 20 minutes."],argument:["Argument essay","Write an essay with a defensible claim, evidence from at least one of the listed foundational documents and one more piece of evidence, reasoning, and a response to an opposing view. On the exam this is about 25 minutes."]},_i=e=>(Ir[e.kind]||Ir.leq)[0],gp=e=>(Ir[e.kind]||Ir.leq)[1],zn=e=>P.lang==="java"?ta(e):P.lang==="math"?Di(e):$(e),wp=e=>{let t=[...e];for(let n=t.length-1;n>0;n--){let s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t},Ot=e=>Math.round(e*100),Qd={csharp:/(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|\b(\d+)\b|\b(int|string|bool|void|return|if|else|for|foreach|while|new|true|false|var|double|char|in|null)\b|\b(List|Console)\b/g,java:/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)')|\b(\d+(?:\.\d+)?)\b|\b(int|boolean|void|return|if|else|for|while|do|new|true|false|double|char|null|public|private|static|final|class|break|continue)\b|\b(String|Math|System|Integer|Double)\b/g};function yp(e){let t=new RegExp(Qd[P?.lang]||Qd.csharp),n="",s=0,a;for(;a=t.exec(e);){n+=$(e.slice(s,a.index));let r=a[1]?"co":a[2]?"st":a[3]?"nu":a[4]?"kw":"ty";n+=`<span class="${r}">${$(a[0])}</span>`,s=t.lastIndex}return n+$(e.slice(s))}var bt=(e,t)=>(t?`<div class="code-label">${$(t)}</div>`:"")+`<pre class="code"><code>${yp(e)}</code></pre>`;function ta(e){let t=n=>$(n).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>");return String(e??"").split(/\n{2,}/).map(n=>{let s=n.split(`
`),a=s.filter(o=>!/^\s*- /.test(o)),r=s.filter(o=>/^\s*- /.test(o));return r.length?`${a.length?t(a.join(`
`)).replace(/\n/g,"<br>"):""}</p><ul>${r.map(o=>`<li>${t(o.replace(/^\s*- /,""))}</li>`).join("")}</ul><p>`:t(n).replace(/\n/g,"<br>")}).join("</p><p>")}function Ze(e){return P.lang==="java"?ta(e):P.lang==="math"?Di(e):P.lang!=="csharp"?$(e):$(e).replace(/(\b[A-Za-z_]+\[[^\]]*\]|\b[A-Za-z_]+\.(?:Count|Add|Length)\b(?: - \d)?|\b(?:i|n) (?:&lt;|&lt;=|&gt;|==|!=) [\w.]+|\bi\+\+|\breturn [-\w]+;?|\bint i = \d|\belse if\b|\bList&lt;\w+&gt;|\b[A-Z][a-zA-Z]+\([^)]*\))/g,"<code>$1</code>")}function Le(e){let t=document.createElement("div");t.className="toast",t.textContent=e,t.setAttribute("role","status"),document.body.append(t),setTimeout(()=>t.remove(),3200)}function Ts(e){if(!e)return"never";let t=(Date.now()-e)/1e3;return t<90?"just now":t<3600?`${Math.round(t/60)} min ago`:t<86400?`${Math.round(t/3600)} h ago`:`${Math.round(t/86400)} d ago`}var oh=(e=new Date)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,Ci=e=>{let[t,n,s]=e.split("-").map(Number);return new Date(t,n-1,s).toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"})},ih=()=>Rn.filter(e=>(e.courses||[]).includes(ce.id)&&e.date>=oh()).sort((e,t)=>e.date.localeCompare(t.date)),Dr=e=>{let t=new Set(e.topics||[]);return n=>t.has(n.skill)||n.topic!==void 0&&t.has(String(n.topic))};function bp(e){let t={};for(let a of e.forms||[]){let r=/^Topic (\d+\.\d+) Quiz: (.*)$/.exec(a.name);r&&(t[r[1]]=r[2])}let n=[...e.items,...(e.forms||[]).flatMap(a=>a.items)],s=(a,r)=>{let[o,i]=a.split(".").map(Number),[h,l]=r.split(".").map(Number);return o-h||i-l||a.localeCompare(r)};return e.skills.map(a=>({sk:a,topics:[...new Set(n.filter(r=>r.skill===a.id&&r.topic!==void 0).map(r=>String(r.topic)))].sort(s).map(r=>({t:r,name:t[r]||""}))})).filter(a=>n.some(r=>r.skill===a.sk.id))}var lh=e=>(e.topics||[]).map(t=>P.skills.find(n=>n.id===t)?.name||t).join(", ");function _r(){let e=new Date;e.setHours(0,0,0,0);let t=c=>{let[f,g,b]=c.split("-").map(Number);return new Date(f,g-1,b)},s=[...ih().map(c=>({name:c.name,date:c.date})),...P.dates||(P.quizDate?[{name:P.quizName||P.title,date:P.quizDate}]:[])].sort((c,f)=>c.date.localeCompare(f.date)).find(c=>t(c.date)>=e);if(!s)return"";let[a,r,o]=s.date.split("-").map(Number),i=new Date(a,r-1,o),h=new Date;h.setHours(0,0,0,0);let l=Math.round((i-h)/864e5),u=i.toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"});if(l<0)return"";let p=s.name;return l===0?`${p} is today, ${u}.`:l===1?`${p} is tomorrow, ${u}.`:`${p} is ${u}, in ${l} days.`}var xs=new URLSearchParams(location.search),as=xs.has("demo")||!rh,he,qe=null,Xe=null,Ne=null,Nt=null,ce=Vt[0],P=ce.decks[0],Zs=[...new Set(Vt.flatMap(e=>e.decks))];qo(Zs);var rn=[],Rn=[],vn=null,_a=()=>Nt?Nt.admin?Vt:Vt.filter(e=>(Nt.courses||[]).includes(e.id)):[],Nn=()=>{let e=[..._a(),...Ne?_o(Ne).map(ws):[]];return e.filter((t,n)=>t&&e.indexOf(t)===n)},qr=()=>!!Ne||!!Nt,As=()=>Ne?Ne.id:"t-"+qe.uid,qa=()=>Ne?.name||qe?.name||(qe?.login?"@"+qe.login:qe?.email||"");function $s(e,t=!0){let n=Nn().find(s=>s.id===e)||Nn()[0]||Vt[0];if(ce=n,P=n.decks[0],uh[P.id]=n.id,t)try{localStorage.setItem("cs-review-course",n.id)}catch{}}var ke=document.getElementById("view"),Ce={session:null,mock:null};function zt(){var e,t;return Xe.decks||(Xe.decks={}),(e=Xe.decks)[t=P.id]||(e[t]={cards:{},mocks:[]})}async function Pa(){Xe.lastActive=Date.now();try{await he.saveProgress(As(),Xe)}catch(e){Le("Not saved. Check your connection, then answer the next one."),console.error(e)}}var vp=2*6e4,kp=10*6e4,ch=15e3,xp=6e4,Re={on:!1,pid:null,lastInput:0,lastTick:0,carry:0,lastFlush:0,dirty:!1},dh=()=>Re.on&&Ne&&!Nt&&Xe&&As()===Re.pid,Br=e=>{let t=new Date(e);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`};function $p(e,t){var h,l;Re.carry+=e;let n=Math.floor(Re.carry/1e3);if(!n||!Xe)return;Re.carry-=n*1e3;let s=Xe.time||(Xe.time={days:{},sessions:[]}),a=ce?.id||"",r=(h=s.days)[l=Br(t)]||(h[l]={s:0,c:{}});r.s+=n,r.c[a]=(r.c[a]||0)+n;let o=s.sessions[s.sessions.length-1];o&&t-o.end<kp&&o.c===a?(o.end=t,o.s+=n):s.sessions.push({start:t-n*1e3,end:t,s:n,c:a}),s.sessions.length>300&&s.sessions.splice(0,s.sessions.length-300);let i=Object.keys(s.days).sort();if(i.length>400)for(let u of i.slice(0,i.length-400))delete s.days[u];Re.dirty=!0}function Kd(){let e=Date.now(),t=Math.min(e-Re.lastTick,2*ch);if(Re.lastTick=e,!dh()){Re.dirty=!1,Re.carry=0;return}document.visibilityState==="visible"&&e-Re.lastInput<vp&&$p(t,e),Re.dirty&&e-Re.lastFlush>=xp&&(Re.lastFlush=e,Re.dirty=!1,Pa())}function Tp(){if(Re.pid=As(),Re.carry=0,Re.dirty=!1,Re.lastInput=Re.lastTick=Re.lastFlush=Date.now(),Re.on)return;Re.on=!0;let e=()=>{Re.lastInput=Date.now()};for(let n of["pointerdown","keydown","wheel","touchstart","scroll"])addEventListener(n,e,{passive:!0,capture:!0});setInterval(Kd,ch);let t=()=>{Kd(),Re.dirty&&dh()&&(Re.dirty=!1,Re.lastFlush=Date.now(),Pa())};document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?t():Re.lastTick=Re.lastInput=Date.now()}),addEventListener("pagehide",t)}function yn(e,t,n){return Object.entries(e?.time?.days||{}).filter(([s])=>s>=t).reduce((s,[,a])=>s+(n?a.c?.[n]||0:a.s||0),0)}var Js=e=>Br(Date.now()-e*864e5);function bn(e){if(!e)return"0 min";let t=Math.round(e/60);return t<1?"under 1 min":t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}var On=null,Jd={isTeacher:()=>Rt(),stats:e=>{let t=zt().cards,n=nn(P).filter(s=>s.skill===e);return{total:n.length,seen:n.filter(s=>t[s.id]?.n).length}},review:e=>{let t=P.skills.find(n=>n.id===e);Lp(e,"Project "+t.name)}},Ti={get backend(){return he},sid:()=>As(),isTeacher:()=>Rt(),course:()=>ce,toast:Le,byLastName:(e,t)=>Lr(e,t),runner:()=>as&&/^\d+$/.test(xs.get("runner")||"")?`http://localhost:${xs.get("runner")}/`:Gt.runner||"",pyodide:()=>as&&/^\/[\w/.-]+\/$/.test(xs.get("pyodide")||"")?location.origin+xs.get("pyodide"):"",getTest:()=>he.getTest(ce.id)},Xd={get courseId(){return ce.id},isTeacher:()=>Qs.isTeacher(),videos:()=>Qs.videos(),saveVideo:(e,t)=>Qs.saveVideo(e,t),removeVideo:e=>Qs.removeVideo(e),toast:e=>Le(e),work:()=>he.loadWork(he.workId(As(),"python")),zip:(e,t)=>xo(e,Rs(t)),getTest:()=>he.getTest(ce.id),saveTest:e=>he.saveTest(ce.id,{...e,ts:Date.now()})},Ia=()=>P.items?.length>0,Qs={get courseId(){return ce.id},isTeacher:()=>Rt()&&_a().includes(ce),async videos(){return On||(On=Object.fromEntries((await he.listVideos().catch(()=>[])).map(e=>[e.id,e]))),On},async saveVideo(e,t){let n={yt:t,course:ce.id,by:qe.email||qe.login||"",ts:Date.now()};await he.saveVideo(e,n),(On||(On={}))[e]={id:e,...n}},async removeVideo(e){await he.deleteVideo(e),On&&delete On[e]}};function Sp(e,t,n={}){let s=zt();return s.cards[e.id]=Mn(s.cards[e.id]||Fs(),t,Date.now(),n),Pa()}var Rt=()=>!!Nt,Zd=e=>{let t=(e.name||e.login||e.email||"").trim().toLowerCase(),n=t.split(/\s+/);return n[n.length-1]+" "+t},Lr=(e,t)=>Zd(e).localeCompare(Zd(t)),Si=()=>!!Nt?.admin,hh=()=>Rt()&&_a().some(e=>e.decks.includes(P)),Ap=e=>e.subject||e.short.replace(/ \([^)]*\)$/,""),uh={};function Cp(e){if(e.length<2)return"";let t=[...new Set(e.map(a=>a.decks[0]))].map(a=>e.filter(r=>r.decks[0]===a)),n=a=>a.includes(ce)?ce:a.find(r=>r.id===uh[r.decks[0].id])||a[0],s=t.find(a=>a.includes(ce))||[];return`${t.length>1?`<label class="coursepick"><span class="sr">Course</span><select id="coursepick">${t.map(a=>`<option value="${n(a).id}" ${a.includes(ce)?"selected":""}>${$(Ap(a[0]))}</option>`).join("")}</select></label>`:""}
    ${s.length>1?`<label class="coursepick"><span class="sr">Section</span><select id="sectionpick">${s.map(a=>`<option value="${a.id}" ${a===ce?"selected":""}>${$(a.period||a.short)}</option>`).join("")}</select></label>`:""}`}function Vs(){let e=location.hash.slice(1)||"home",t=[["home","Home"],...ce.quests?[["setup","Setup"],["quests","Quests"]]:[],...ce.projects?[["setup","Setup"],["projects","Projects"]]:[],...ce.lessons?[["lessons","Assignments"]]:[],...Ia()?[["review","Review"],["misses","My misses"]]:[],...P.mock?[["mock",P.mock.name]]:[]];Rt()&&t.push(["teacher","Class"]),Rt()&&(ce.quests||ce.projects||ce.lessons)&&t.push(["work-list","Work"]),hh()&&Ia()&&t.push(["questions","Questions"]);let n=qe&&qr()?Nn():[];Q("#bar").innerHTML=`<div class="bar-in">
    <a class="mark" href="#home"><span class="tile" aria-hidden="true"></span>${$(Gt.name)}</a>
    ${Cp(n)}
    ${qe&&qr()?`<nav aria-label="Sections">${t.map(([s,a])=>`<a href="#${s}" ${e===s||s==="quests"&&(e.startsWith("quest-")||e.startsWith("work-q"))||s==="lessons"&&(e.startsWith("lesson-")||/^work-a\d/.test(e))||s==="projects"&&(e.startsWith("project-")||e.startsWith("work-")&&!/^work-(q\d|a\d|list|of-)/.test(e))||s==="work-list"&&e.startsWith("work-of-")?'aria-current="page"':""}>${a}</a>`).join("")}</nav>`:""}
    ${qe?`<div class="who">${qe.photo?`<img src="${$(qe.photo)}" alt="">`:""}<a href="#account" title="Your account">${$(qa())}</a><button class="btn ghost small" id="signout">Sign out</button></div>`:""}
  </div>`,Q("#signout")?.addEventListener("click",async()=>{await he.signOut(),location.hash=""}),Oe("#coursepick, #sectionpick").forEach(s=>s.addEventListener("change",a=>{$s(a.target.value),Ce.session=null,Ce.mock=null,Ce.focus=null;let r=location.hash.slice(1)||"home";r==="home"||r==="review"||r==="mock"||r==="teacher"||r==="questions"?ln():location.hash="home"})),Q("#demoband").hidden=!as}var eh='<svg class="gh" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';function th(e){let t=e?.code||"";return t==="auth/popup-closed-by-user"||t==="auth/cancelled-popup-request"?null:t==="auth/popup-blocked"?"The sign-in window was blocked. Allow pop-ups for this site and try again.":t==="auth/invalid-credential"||t==="auth/wrong-password"||t==="auth/user-not-found"||t==="auth/invalid-email"?"That email and password do not match. Check both, or use Forgot password.":t==="auth/too-many-requests"?"Too many tries. Wait a few minutes, or use Forgot password.":t==="auth/account-exists-with-different-credential"?"GitHub sign-in is not turned on yet for an email that also has a password. For now, sign in with your school email and password, and tell your teacher.":"Sign-in did not finish: "+(t||e?.message||"unknown error")}function Ep(){ke.className="",ke.innerHTML=`<section class="panel signin enter">
    <span class="eyebrow">${$(Gt.school)}</span>
    <h1>${$(Gt.name)}</h1>
    <p>Spaced review, practice tests, and quests for your computer science course. What you get wrong comes back sooner.</p>
    <div class="stack">
      <b>Sign in with GitHub</b>
      ${as?`<button class="btn primary big" data-as="student">${eh} Try it as a student (GitHub)</button>
        <button class="btn big" data-as="teacher">Try it as the teacher</button>
        <button class="btn ghost" data-as="stranger">Try it as someone not on the class list</button>`:`<button class="btn primary big" id="signin">${eh} Sign in with GitHub</button>
        <p class="small muted">Use the GitHub account you made or gave in class. No GitHub account? Use your school email below.</p>`}
    </div>
    <p class="small">First time here? Start with <a href="#setup">Setup day</a>.</p>
    <form class="stack" id="pwform" autocomplete="on">
      <b>Or sign in with your school email</b>
      <label class="small muted" for="pwemail">School email</label>
      <input type="email" id="pwemail" autocomplete="username" placeholder="your school email" required>
      <label class="small muted" for="pwpass">Password</label>
      <input type="password" id="pwpass" autocomplete="current-password" required>
      <div class="row"><button class="btn primary" type="submit">Sign in</button><button class="btn ghost" type="button" id="forgot">Forgot password?</button></div>
      <p class="small muted" id="pwmsg" role="status"></p>
      ${as?`<p class="small muted">Demo: try <code>${Mr}</code> with the password <code>${rs}</code>.</p>`:""}
    </form>
    ${as?'<p class="small muted">Demo mode: there is no real sign-in, and progress is kept in this browser only.</p>':""}
  </section>`,Oe("[data-as]").forEach(e=>e.addEventListener("click",()=>he.signInGithub(e.dataset.as))),Q("#signin")?.addEventListener("click",async()=>{try{let e=await he.signInGithub();e?.login&&await Wi(e)}catch(e){let t=th(e);t&&Le(t)}}),Q("#pwform").addEventListener("submit",async e=>{e.preventDefault();let t=Q("#pwmsg");t.textContent="Signing in...";try{await he.signInEmail(Q("#pwemail").value,Q("#pwpass").value),t.textContent=""}catch(n){t.textContent=th(n)||""}}),Q("#forgot").addEventListener("click",async()=>{let e=Q("#pwmsg"),t=Q("#pwemail").value.trim();if(!/@/.test(t)){e.textContent="Type your school email above, then press Forgot password again.",Q("#pwemail").focus();return}try{await he.sendReset(t)}catch{}e.textContent=`If ${t} has a sign-in here, a link to choose a new password is on its way. Check your school email, including the spam folder.`})}function Mp(){ke.className="",ke.innerHTML=qe.provider==="github"?`<section class="panel signin enter">
    <h1>You are not on a class list yet</h1>
    <p>You signed in as <b>@${$(qe.login||"")}</b>. A request to add this account has been sent. Until it is accepted, you can go on with <a href="#setup">Setup day</a>.</p>
    <p class="muted">If this is not the GitHub account you use for class, sign out and sign in with that one.</p>
    <div class="row"><button class="btn" id="again">Check again</button><button class="btn ghost" id="so2">Sign out</button></div>
  </section>`:`<section class="panel signin enter">
    <h1>You are not on a class list</h1>
    <p>You signed in as <b>${$(qe.email)}</b>, and no course has that email on its list. Ask your teacher to add it.</p>
    <div class="row"><button class="btn" id="again">Check again</button><button class="btn ghost" id="so2">Sign out</button></div>
  </section>`,Q("#again").addEventListener("click",()=>Wi(qe)),Q("#so2").addEventListener("click",()=>he.signOut())}function ph(e){return`${e?'<label class="small muted" for="pwcur">Current password</label><input type="password" id="pwcur" autocomplete="current-password" required>':""}
    <label class="small muted" for="pwnew">New password (at least 8 characters)</label><input type="password" id="pwnew" autocomplete="new-password" minlength="8" required>
    <label class="small muted" for="pwnew2">The new password again</label><input type="password" id="pwnew2" autocomplete="new-password" minlength="8" required>`}async function mh(e,t){let n=Q(".pwmsg",e),s=Q("#pwnew",e).value;if(s.length<8)return n.textContent="Use at least 8 characters.",!1;if(s.trim().toLowerCase()===rs)return n.textContent=`Choose a password other than ${rs}: everyone starts with that one.`,!1;if(s!==Q("#pwnew2",e).value)return n.textContent="The two new passwords are different. Type them again.",!1;n.textContent="Saving...";try{await he.setPassword(s,t?Q("#pwcur",e).value:void 0)}catch(a){return n.textContent=a?.code==="auth/requires-recent-login"?"For safety, sign out, sign in again, and then change it.":a?.code==="auth/invalid-credential"||a?.code==="auth/wrong-password"?"The current password is not right.":"Not saved: "+(a?.code||a?.message),!1}return Xe.pwSet=!0,await Pa(),!0}function Ip(){ke.className="",ke.innerHTML=`<section class="panel signin enter">
    <h1>Choose your own password</h1>
    <p>You signed in with the first password everyone starts with. Choose one only you know. You sign in with <b>${$(qe.email)}</b> and this password from now on.</p>
    <form class="stack" id="firstpw">${ph(!1)}<div class="row"><button class="btn primary" type="submit">Save my password</button></div><p class="small muted pwmsg" role="status"></p></form>
  </section>`,Q("#firstpw").addEventListener("submit",async e=>{e.preventDefault(),await mh(e.target,!1)&&(Le("Password saved."),ln())})}function Dp(){ke.className="",ke.innerHTML=`<section class="panel enter">
    <span class="eyebrow">Your account</span><h1>${$(qa())}</h1>
    <div class="tablewrap"><table><tbody>
      ${Ne?.email||qe.email?`<tr><td>School email</td><td>${$(Ne?.email||qe.email)}</td></tr>`:""}
      ${Ne&&!Nt?`<tr><td>Time on the site</td><td>${$(bn(yn(Xe,Js(6))))} in the last 7 days, ${$(bn(yn(Xe,"")))} in all. Your teacher sees this too. Only time while you are using the site counts.</td></tr>`:""}
      ${Ne?.ghId||qe.ghId?`<tr><td>GitHub</td><td>${Ne?.login||qe.login?"@"+$(Ne?.login||qe.login):"linked"}</td></tr>`:""}
      <tr><td>Signed in with</td><td>${qe.provider==="github"?"GitHub":"school email and password"}</td></tr>
      ${Ne?`<tr><td>Courses</td><td>${_o(Ne).map(e=>$(ws(e)?.name||e)).join(", ")}</td></tr>`:""}
    </tbody></table></div>
    ${Ne?.email&&Ne?.ghId?'<p class="small muted">Either way of signing in opens this same account.</p>':""}
  </section>
  ${qe.provider==="password"?`<section class="panel"><h2>Change your password</h2>
    <form class="stack" id="chpw">${ph(!0)}<div class="row"><button class="btn primary" type="submit">Change password</button><button class="btn ghost" type="button" id="resetme">Forgot the current one?</button></div><p class="small muted pwmsg" role="status"></p></form></section>`:""}`,Q("#chpw")?.addEventListener("submit",async e=>{e.preventDefault(),await mh(e.target,!0)&&(e.target.reset(),Q(".pwmsg",e.target).textContent="Password changed.")}),Q("#resetme")?.addEventListener("click",async()=>{try{await he.sendReset(qe.email)}catch{}Q("#chpw .pwmsg").textContent=`A link to choose a new password is on its way to ${qe.email}.`})}function _p(e,t){let n=e?.time;if(!n)return'<section class="panel"><h2>Time on the site</h2><p class="small muted">No time recorded yet. Time is counted from 11/21/2026, while the site is open and in use (idle time is not counted).</p></section>';let s=Array.from({length:14},(h,l)=>{let u=Date.now()-(13-l)*864e5,p=Br(u);return{t:u,key:p,s:n.days[p]?.c?.[t]||0}}),a=Math.max(1800,...s.map(h=>h.s)),r=(n.sessions||[]).filter(h=>h.c===t).slice(-12).reverse(),o=h=>new Date(h).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}),i=h=>new Date(h).toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"});return`<section class="panel"><h2>Time on the site</h2>
    <p>${bn(yn(e,Js(6),t))} in the last 7 days \xB7 ${bn(yn(e,Js(29),t))} in the last 30 days \xB7 ${bn(yn(e,"",t))} in all</p>
    <div class="timebars" role="img" aria-label="Minutes on the site each day for the last 14 days">${s.map(h=>`<div class="tb" title="${$(i(h.t))}: ${$(bn(h.s))}"><i><span style="height:${Math.round(h.s/a*100)}%"></span></i><small>${new Date(h.t).getDate()}</small></div>`).join("")}</div>
    ${r.length?`<div class="tablewrap"><table><thead><tr><th>Day</th><th>From</th><th>To</th><th class="num">Active</th></tr></thead><tbody>${r.map(h=>`<tr><td>${$(i(h.start))}</td><td>${$(o(h.start))}</td><td>${$(o(h.end))}</td><td class="num">${$(bn(h.s))}</td></tr>`).join("")}</tbody></table></div>`:""}
    <p class="small muted">Active time only: the site counts time while it is open and the student has clicked, typed, or scrolled in the last 2 minutes. A session ends after 10 minutes without activity.</p></section>`}var qp=e=>nn(P).some(t=>(!e.types||e.types.includes(t.type))&&(!e.skills||e.skills.includes(t.skill))&&(!e.filter||e.filter(t)));function Pp(){ke.className="";let e=zt(),t=Eo(P,e.cards),n=Ao(P,e.cards),s=Object.values(e.cards).reduce((h,l)=>h+(l.n||0),0),a=e.mocks[e.mocks.length-1],r=e.mocks.reduce((h,l)=>Math.max(h,l.score),-1),o=t.next<1/0?Math.max(1,Math.round((t.next-Date.now())/6e4)):null,i=o===null?"":o<90?`${o} min`:o<2880?`${Math.round(o/60)} h`:`${Math.round(o/1440)} days`;ke.innerHTML=`
  <section class="hero">
    <span class="eyebrow">${$(P.course)}</span>
    <h1>${$(P.title)}</h1>
    ${_r()?`<p class="countdown">${$(_r())}</p>`:""}
  </section>
  <div id="exambanner">${vn.homeHTML()}</div>
  <section class="choices-home">
    ${ce.lessons?`<div class="panel mode">
      <span class="eyebrow">Assignments</span>
      <p class="small muted">Learn Python by typing and running it here, one assignment for each class. Then move to VS Code with a dataset of your own.</p>
      <div class="row"><a class="btn primary big" href="#lessons">Open the assignments</a></div>
    </div>`:""}
    ${Ia()?`<div class="panel mode">
      <span class="eyebrow">Review</span>
      <div class="row"><span class="num">${t.due}</span><span class="muted">due now</span><span class="num">${t.fresh}</span><span class="muted">new</span></div>
      <p class="small muted">${t.due+t.fresh?"Ten at a time. Anything you miss comes back in the same set.":`All caught up. The next card is due in ${$(i)}. Keep going to practice the ones you know least.`}</p>
      <button class="btn primary big" data-focus="">${t.due+t.fresh?"Start review":"Keep going"}</button>
      ${P.focus?`<div class="row small"><span class="muted">Only:</span>${P.focus.filter(qp).map(h=>`<button class="btn ghost small" data-focus="${h.id}">${$(h.name)}</button>`).join("")}</div>`:""}
      ${ih().slice(0,3).map(h=>`<div class="assess"><div><b>${$(h.name)}</b> <span class="small muted">\xB7 ${$(Ci(h.date))} \xB7 ${P.items.filter(Dr(h)).length} questions on ${$(lh(h))}</span></div>
        <div class="row small"><button class="btn small" data-focus="a:${$(h.id)}">Review for it</button>${(P.forms||[]).filter(l=>l.items.length&&l.items.every(Dr(h))).map(l=>`<button class="btn ghost small" data-startform="${$(l.id)}" title="${$(l.name)}">${$(l.short||l.name)} quiz</button>`).join("")}</div></div>`).join("")}
    </div>`:""}
    ${ce.projects?`<div class="panel mode">
      <span class="eyebrow">Projects</span>
      <p class="small muted">Twelve projects, from a search tree to data compression. Each page has the starting code, a path through the project, and hints.</p>
      <div class="row"><a class="btn big" href="#projects">Open the projects</a></div>
    </div>`:""}
    ${ce.quests?`<div class="panel mode">
      <span class="eyebrow">Quests</span>
      <p class="small muted">Write the classes that run the dungeon crawler, one quest at a time, in VS Code on your own computer.</p>
      <div class="row"><a class="btn big" href="#quests">Open the quests</a><a class="btn ghost" href="#setup">Setup day</a></div>
    </div>`:""}
    ${P.mock?`<div class="panel mode">
      <span class="eyebrow">${$(P.mock.name)}</span>
      <div class="row"><span class="num">${P.mock.stat?P.mock.stat[0]:P.mock.total}</span><span class="muted">${$(P.mock.stat?P.mock.stat[1]:"points")}</span></div>
      <p class="small muted">${$(P.mock.blurb)}${a?` Last: ${a.score} / ${a.total??P.mock.total}.`:""}</p>
      <a class="btn big" href="#mock">${$(P.mock.cta||`Take a ${P.mock.name.toLowerCase()}`)}</a>
    </div>`:""}
  </section>
  ${Ia()?`${Bp(e.cards)}
  <section class="panel">
    <div class="row spread"><h2>Skills</h2><span class="small muted">${s} answered</span></div>
    <div class="skills">
      ${P.skills.filter(h=>n[h.id].total).map(h=>`<div class="skill">
        <div><b>${$(h.name)}</b> <span class="from">${$(h.from)} \xB7 seen ${n[h.id].seen} of ${n[h.id].total}</span></div>
        <div class="meter ${n[h.id].value>=.8?"good":""}" role="img" aria-label="${Ot(n[h.id].value)} percent"><i style="width:${Ot(n[h.id].value)}%"></i></div>
        <span class="pct">${Ot(n[h.id].value)}%</span></div>`).join("")}
    </div>
    <p class="small muted">A skill is full when every item in it has been answered right three times in a row, spaced out over days.</p>
  </section>`:""}`,Fi(),vn.load().then(()=>{let h=Q("#exambanner");h&&location.hash.slice(1)in{"":1,home:1}&&(h.innerHTML=vn.homeHTML())}),Oe("[data-startform]").forEach(h=>h.addEventListener("click",()=>{Ce.startForm=h.dataset.startform,Ce.mock=null,location.hash==="#mock"?ln():location.hash="mock"})),Oe("[data-focus]").forEach(h=>h.addEventListener("click",()=>{Ce.focus=h.dataset.focus||null,Ce.session=null,location.hash==="#review"?ln():location.hash="review"}))}function on(e,t=!0){let n=s=>{let a=s.lead?`<b>${$(s.lead)}</b> `:"";return s.ul?`<div class="sblock">${a?`<p>${a}</p>`:""}<ul>${s.ul.map(r=>`<li>${gt(r)}</li>`).join("")}</ul></div>`:s.svg?`<figure class="graphwrap">${s.svg}${s.caption?`<figcaption class="small muted">${gt(s.caption)}</figcaption>`:""}</figure>`:s.img?`<figure class="imgwrap"><img src="${$(s.img)}" alt="${$(s.alt||"")}" loading="lazy" decoding="async"${s.w&&s.h?` width="${s.w}" height="${s.h}"`:""}>${s.caption?`<figcaption class="small">${gt(s.caption)}</figcaption>`:""}<p class="credit small muted">${$(s.credit||"")}${s.license?` (${$(s.license)})`:""}${s.url?` <a href="${$(s.url)}" target="_blank" rel="noopener">(source)</a>`:""}</p></figure>`:s.cite!==void 0?`<p class="cite small muted">${s.kind==="practice"||s.kind==="map"?$(s.cite):`Source: ${$(s.cite)}${s.url?` <a href="${$(s.url)}" target="_blank" rel="noopener">(text)</a>`:""}`}</p>`:s.pre?`<div class="sblock">${a?`<p>${a}</p>`:""}<pre class="log">${$(s.pre)}</pre></div>`:s.table?`<div class="tablewrap"><table class="srctable"><thead><tr>${s.table.head.map(r=>`<th>${gt(r)}</th>`).join("")}</tr></thead><tbody>${s.table.rows.map(r=>`<tr>${r.map(o=>`<td>${gt(o)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:`<p>${a}${gt(s.p)}</p>`};return`<details class="sources" ${t?"open":""}><summary>${$(e.label||"Sources")}: ${$(e.name)}</summary>
    <p class="small muted">${gt(e.intro)}</p>
    ${e.sources.map(s=>`<section class="source">${s.title?`<h3>${$(s.title)}</h3>`:""}${s.blocks.map(n).join("")}</section>`).join("")}</details>`}var qi=e=>/^(SAQ|Concept|Quantitative)/.test(e.part)?`<p class="small muted">${$(e.part)}. ${gt(e.lead)}</p><div class="prompt"><b>(${$(e.sub)})</b> ${gt(e.prompt)}</div>`:`<p class="small muted">Part ${$(e.part)}. ${gt(e.lead)}</p><div class="prompt"><b>${$(e.part)} (${$(e.sub)})</b> ${gt(e.prompt)}</div>`,Pi=e=>`${e.lead?`<p>${gt(e.lead)}</p>`:""}<div class="prompt">${e.part?`<b>${$(e.part)}</b> `:""}${gt(e.prompt)}</div>`,fh=e=>P.lang==="math"&&P.calcChips!==!1&&(kn(e)||e.type==="frq")?`<span class="chip ${e.calc?"accent":""}">${e.calc?"Calculator":"No calculator"}</span>`:"";function gh(e,t={}){let n=`<div class="row"><span class="chip accent">${$(St(e.skill))}</span><span class="chip">${$(ea(e.type))}</span>${fh(e)}${t.tag?`<span class="chip">${$(t.tag)}</span>`:""}</div>`;return e.type==="frq"?`${n}
      ${e.set?on(P.sets[e.set],t.sourcesOpen!==!1):""}
      ${Pi(e)}
      <label for="wr-${e.id}" class="small muted">Your work and answer (or work on paper, then score yourself)</label>
      <textarea class="wr" id="wr-${e.id}" spellcheck="false"></textarea>`:e.type==="essay"?`${n}
      ${e.set?on(P.sets[e.set],t.sourcesOpen!==!1):""}
      <div class="prompt"><b>${_i(e)}.</b> ${$(e.prompt)}</div>
      <p class="small muted">${gp(e)}</p>
      <label for="wr-${e.id}" class="small muted">Your essay</label>
      <textarea class="wr essay-in" id="wr-${e.id}" spellcheck="true"></textarea>`:e.type==="code"?`${n}
      <h3 class="ctitle">${$(e.title)}</h3>
      <div class="prompt md"><p>${ta(e.prompt)}</p></div>
      ${e.given?bt(e.given):""}
      ${e.sample?`<pre class="log">${$(e.sample)}</pre>`:""}
      <label for="wr-${e.id}" class="small muted">Your code</label>
      <textarea class="wr code-in" id="wr-${e.id}" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>`:e.type==="fr"?`${n}
      ${e.set?on(P.sets[e.set],t.sourcesOpen!==!1):""}
      ${qi(e)}
      <label for="wr-${e.id}" class="small muted">Your answer</label>
      <textarea class="wr" id="wr-${e.id}" spellcheck="true"></textarea>`:e.type==="wr"?`${n}
      <span class="src">${$(e.source)}</span>
      <p class="small muted">Answer in full sentences, about the code shown. Use the names from the code.</p>
      ${bt(e.listI,Pr(e,0))}
      ${bt(e.listII,Pr(e,1))}
      ${e.call?`<p class="small">It is called as <code>${$(e.call)}</code></p>`:""}
      <div class="prompt">${$(e.prompt)}</div>
      <label for="wr-${e.id}" class="small muted">Your answer</label>
      <textarea class="wr" id="wr-${e.id}" spellcheck="true"></textarea>`:`${n}
    ${e.set&&P.sets?.[e.set]?on(P.sets[e.set],t.sourcesOpen!==!1):""}
    ${e.stem?`<p>${Ze(e.stem)}</p>`:""}
    ${e.classes?bt(e.classes):""}
    ${e.methods?bt(e.methods):""}
    ${e.code?bt(e.code):""}
    ${e.log?`<pre class="log">${$(e.log)}</pre>`:""}
    <p><b>${Ze(e.question)}</b></p>`}function ji(e,t,{mode:n="review",onAnswer:s,saved:a,sourcesOpen:r=!0}={}){e.innerHTML=gh(t,{mode:n,sourcesOpen:r}),e.dataset.item=t.id;let o=document.createElement("div");if(o.className="stack",e.append(o),kn(t)){let i=a?.order||wp(t.choices.map((l,u)=>u));o.innerHTML=`<div class="opts" role="group" aria-label="Choices">${i.map((l,u)=>`
      <button class="opt ${t.mono?"mono":""}" data-k="${l}"><span class="letter">${"ABCD"[u]}</span><span class="txt">${zn(t.choices[l])}</span></button>`).join("")}</div>`;let h=Oe(".opt",o);a?.choice!==void 0&&h.find(l=>+l.dataset.k===a.choice)?.classList.add("picked"),h.forEach(l=>l.addEventListener("click",()=>{let u=+l.dataset.k;if(n==="mock"){h.forEach(f=>f.classList.toggle("picked",f===l)),s?.({choice:u,order:i,right:u===t.answer});return}h.forEach(f=>{f.disabled=!0});let p=u===t.answer;l.classList.add(p?"right":"wrong");let c=h.find(f=>+f.dataset.k===t.answer);c.classList.add("right");for(let f of new Set([l,c]))f.insertAdjacentHTML("beforeend",`<span class="why">${Ze(t.why[+f.dataset.k])}</span>`);o.insertAdjacentHTML("beforeend",`<div class="feedback ${p?"ok":"no"}"><span class="verdict">${p?"Right.":"Not this time."}</span></div>`),s?.({result:p?1:0,extra:{choice:u}})}));return}if(t.type==="output"){o.innerHTML=`<label class="small muted" for="out-${t.id}">What is printed</label>
      <textarea class="out" id="out-${t.id}" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
      <div class="row"><button class="btn primary" id="check">Check</button></div>`;let i=Q("textarea",o);Q("#check",o).addEventListener("click",()=>{let h=Io(i.value),l=Io(t.answer),u=h===l;i.readOnly=!0,Q("#check",o).remove();let p=h.split(`
`),c=l.split(`
`),f=c.findIndex((x,T)=>x!==p[T]),g=f===-1?p.length>c.length?c.length:-1:f,b=(x,T)=>x.map((y,_)=>_===T?`<mark>${$(y)||" "}</mark>`:$(y)).join(`
`);o.insertAdjacentHTML("beforeend",`<div class="feedback ${u?"ok":"no"}">
        <span class="verdict">${u?"Right.":"Not quite. The first line that differs is marked."}</span>
        ${u?"":`<div class="cmp"><div><span class="small muted">You typed</span><pre>${b(p,g)}</pre></div><div><span class="small muted">Printed</span><pre>${b(c,-1)}</pre></div></div>`}
        <p>${Ze(t.why)}</p></div>`),s?.({result:u?1:0,extra:{typed:i.value}})});return}if(t.type==="trace"){let i=new Set(t.given.map(([h,l])=>h+","+l));o.innerHTML=`<div class="tablewrap"><table class="trace"><thead><tr>${t.columns.map(h=>`<th>${$(h)}</th>`).join("")}</tr></thead><tbody>
      ${t.rows.map((h,l)=>`<tr>${h.map((u,p)=>i.has(l+","+p)?`<td class="given">${$(u)}</td>`:`<td><input type="text" id="t-${t.id}-${l}-${p}" data-r="${l}" data-c="${p}" aria-label="${$(t.columns[p])}, row ${l+1}" autocapitalize="off" autocomplete="off" spellcheck="false"></td>`).join("")}</tr>`).join("")}
      </tbody></table></div>
      <div class="row"><button class="btn primary" id="check">Check</button></div>`,Q("#check",o).addEventListener("click",()=>{let h=!0;Oe("input",o).forEach(l=>{let u=t.rows[+l.dataset.r][+l.dataset.c],p=Do(l.value)===Do(u);h&&(h=p),l.classList.add(p?"ok":"no"),l.readOnly=!0,p||(l.title="Answer: "+u)}),Q("#check",o).remove(),o.insertAdjacentHTML("beforeend",`<div class="feedback ${h?"ok":"no"}">
        <span class="verdict">${h?"Right.":"Not quite. The red cells are wrong. The right table:"}</span>
        ${h?"":`<div class="tablewrap"><table><thead><tr>${t.columns.map(l=>`<th>${$(l)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(l=>`<tr>${l.map(u=>`<td class="mono">${$(u)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}
        <p>${Ze(t.why)}</p></div>`),s?.({result:h?1:0})});return}if(t.type==="frq"){let i=Q("textarea",e);if(a?.text&&(i.value=a.text),n==="mock"){i.addEventListener("input",()=>s?.({text:i.value}));return}o.innerHTML='<div class="row"><button class="btn primary" id="score">Score my answer</button></div>',Q("#score",o).addEventListener("click",()=>{i.readOnly=!0,Q("#score",o).remove(),Ma(o,t,(h,l)=>s?.({result:Er(t,h),extra:{wr:{text:i.value.slice(0,4e3),score:h,levels:l,ts:Date.now()}}}))});return}if(t.type==="essay"){let i=Q("textarea",e);if(a?.text&&(i.value=a.text),n==="mock"){i.addEventListener("input",()=>s?.({text:i.value}));return}o.innerHTML='<div class="row"><button class="btn primary" id="score">Score my essay</button></div>',Q("#score",o).addEventListener("click",()=>{i.readOnly=!0,Q("#score",o).remove(),Ma(o,t,(h,l)=>s?.({result:Er(t,h),extra:{wr:{text:i.value.slice(0,8e3),score:h,levels:l,ts:Date.now()}}}))});return}if(t.type==="code"){let i=Q("textarea",e);if(i.addEventListener("keydown",h=>{if(h.key==="Tab"){h.preventDefault();let l=i.selectionStart;i.setRangeText("    ",l,i.selectionEnd,"end"),n==="mock"&&s?.({text:i.value})}}),a?.text&&(i.value=a.text),n==="mock"){i.addEventListener("input",()=>s?.({text:i.value}));return}o.innerHTML='<div class="row"><button class="btn primary" id="score">Score my code</button></div>',Q("#score",o).addEventListener("click",()=>{i.readOnly=!0,Q("#score",o).remove(),Ma(o,t,(h,l)=>s?.({result:Er(t,h),extra:{wr:{text:i.value.slice(0,4e3),score:h,levels:l,ts:Date.now()}}}))});return}if(t.type==="fr"){let i=Q("textarea",e);if(a?.text&&(i.value=a.text),n==="mock"){i.addEventListener("input",()=>s?.({text:i.value}));return}o.innerHTML='<div class="row"><button class="btn primary" id="score">Score my answer</button></div>',Q("#score",o).addEventListener("click",()=>{i.readOnly=!0,Q("#score",o).remove(),Li(o,t,h=>s?.({result:h,extra:{wr:{text:i.value.slice(0,3e3),score:h,levels:[h],ts:Date.now()}}}))});return}if(t.type==="wr"){let i=Q("textarea",e);if(a?.text&&(i.value=a.text),n==="mock"){i.addEventListener("input",()=>s?.({text:i.value}));return}o.innerHTML='<div class="row"><button class="btn primary" id="score">Score my answer</button></div>',Q("#score",o).addEventListener("click",()=>{i.readOnly=!0,Q("#score",o).remove(),Ri(o,t,i.value,(h,l)=>s?.({result:h===4?1:h>=2?.5:0,extra:{wr:{text:i.value.slice(0,3e3),score:h,levels:l,ts:Date.now()}}}))})}}function Ma(e,t,n,{showModel:s=!0}={}){let a=document.createElement("div");a.className="stack";let r=t.rows.map(h=>({...h,levels:h.levels||["Not earned",h.earns]}));a.innerHTML=`<p><b>${t.type==="essay"?"Score your essay with the AP rubric, one row at a time.":t.type==="frq"?"Score your work with the scoring guidelines, one point at a time.":"Score your code, one row at a time."}</b> ${t.type==="essay"?"Pick the level your essay reaches in each row.":t.type==="frq"?"Give a point only when your work shows exactly what it says, with the supporting work.":"Each row is a point. Give the point only when your code does what the row says."}</p>
    <div class="rubric">${r.map((h,l)=>`<fieldset class="rrow"><legend>${$(h.name)}</legend>
      ${h.levels.map((u,p)=>`<label class="lvl"><input type="radio" name="r-${t.id}-${l}" value="${p}" id="r-${t.id}-${l}-${p}"><span class="pts">${p} pt${p===1?"":"s"}</span><span>${Ze(u)}</span></label>`).join("")}
    </fieldset>`).join("")}</div>
    ${t.notes?`<p class="small muted">${Ze(t.notes)}</p>`:""}
    <div class="row"><button class="btn primary" id="savewr" disabled>Save my score</button></div>`,e.append(a);let o=Q("#savewr",a),i=()=>r.map((h,l)=>{let u=Q(`input[name="r-${t.id}-${l}"]:checked`,a);return u?+u.value:null});a.addEventListener("change",()=>{o.disabled=i().some(h=>h===null)}),o.addEventListener("click",()=>{let h=i(),l=h.reduce((u,p)=>u+p,0);Oe("input",a).forEach(u=>{u.disabled=!0}),o.remove(),s&&a.insertAdjacentHTML("beforeend",Bi(t,l)),n(l,h)})}function Bi(e,t){let n=$t(e),s=`<div class="feedback ${t===n?"ok":t*2>=n?"part":"no"}"><span class="verdict">${t} / ${n}.</span></div>`;return e.type==="frq"?`${s}
    <div class="stack"><b>A full-credit solution</b><div class="model">${gt(e.solution)}</div></div>`:e.type==="essay"?`${s}
    <div class="stack"><b>A strong response</b><div class="model">${$(e.model)}</div></div>
    ${e.docs?.length?`<div class="stack"><b>What each document offers</b><ul class="small">${e.docs.map(a=>`<li>${$(a)}</li>`).join("")}</ul></div>`:""}
    ${e.evidence?.length?`<div class="stack"><b>Evidence a strong essay could use</b><ul class="small">${e.evidence.map(a=>`<li>${$(a)}</li>`).join("")}</ul></div>`:""}`:`${s}
    <div class="stack"><b>A full-credit solution</b>${bt(e.solution)}</div>`}function Li(e,t,n,{showExamples:s=!0}={}){let a=document.createElement("div");a.className="stack",a.innerHTML=`<p><b>Score your answer.</b> One point, all or nothing, the way the AP exam scores it.</p>
    <div class="guide"><p><b>Earns the point:</b> ${$(t.earns)}</p>
      <div class="cols2"><div><b class="small">Answers that earn the point</b><ul>${t.yes.map(o=>`<li>${$(o)}</li>`).join("")}</ul></div>
      <div><b class="small">Answers that do not</b><ul>${t.no.map(o=>`<li>${$(o)}</li>`).join("")}</ul></div></div></div>
    <fieldset class="rrow"><legend>Your answer</legend>
      <label class="lvl"><input type="radio" name="f-${t.id}" value="1" id="f-${t.id}-1"><span class="pts">1 pt</span><span>earns the point</span></label>
      <label class="lvl"><input type="radio" name="f-${t.id}" value="0" id="f-${t.id}-0"><span class="pts">0 pts</span><span>does not earn it</span></label>
    </fieldset>
    <div class="row"><button class="btn primary" id="savewr" disabled>Save my score</button></div>`,e.append(a);let r=Q("#savewr",a);a.addEventListener("change",()=>{r.disabled=!Q(`input[name="f-${t.id}"]:checked`,a)}),r.addEventListener("click",()=>{let o=+Q(`input[name="f-${t.id}"]:checked`,a).value;Oe("input",a).forEach(i=>{i.disabled=!0}),r.remove(),s&&a.insertAdjacentHTML("beforeend",Oi(t,o)),n(o)})}function Oi(e,t){return`<div class="feedback ${t?"ok":"no"}"><span class="verdict">${t} / 1.</span></div>
    <div class="stack"><b>An answer that earns the point</b><div class="model">${$(e.example)}</div></div>
    <div class="stack"><b>An answer that does not</b><div class="model weak">${$(e.notExample)}</div></div>`}var Pr=(e,t)=>e.labels?.[t]||["List (i)","List (ii)"][t];function Ri(e,t,n,s,{showModel:a=!0}={}){let r=document.createElement("div");r.className="stack",r.innerHTML=`<p><b>Score your answer against the quiz's rubric rows.</b> Read your answer, then pick the level it reaches in each row.</p>
    <div class="rubric">${t.rows.map((h,l)=>`<fieldset class="rrow"><legend>${$(h.name)}</legend>
      ${h.levels.map((u,p)=>`<label class="lvl"><input type="radio" name="r-${t.id}-${l}" value="${p}" id="r-${t.id}-${l}-${p}"><span class="pts">${p} pt${p===1?"":"s"}</span><span>${Ze(u)}</span></label>`).join("")}
    </fieldset>`).join("")}</div>
    <p class="small muted">${$(t.note)}</p>
    <div class="row"><button class="btn primary" id="savewr" disabled>Save my score</button></div>`,e.append(r);let o=Q("#savewr",r),i=()=>t.rows.map((h,l)=>{let u=Q(`input[name="r-${t.id}-${l}"]:checked`,r);return u?+u.value:null});r.addEventListener("change",()=>{o.disabled=i().some(h=>h===null)}),o.addEventListener("click",()=>{let h=i(),l=h.reduce((p,c)=>p+c,0);Oe("input",r).forEach(p=>{p.disabled=!0}),o.remove();let u=h.every(p=>p===2);a&&r.insertAdjacentHTML("beforeend",Ni(t,l,u)),s(l,h)})}function Ni(e,t,n){return`<div class="feedback ${t===4?"ok":t>=2?"part":"no"}">
    <span class="verdict">${t} / 4. ${n?"Both halves are there, so the exam would give the point.":"On the exam this earns no point: the exam gives its one point only when both halves are there."}</span></div>
    <div class="stack"><b>A model answer</b><div class="model">${$(e.model)}</div></div>
    ${e.facts?`<p class="small"><b>From a run of the code:</b> ${Ze(e.facts)}</p>`:""}
    ${e.factsTable?`<div class="stack"><b>Changes that build and run, and what they print</b><div class="tablewrap"><table><thead><tr><th>Change</th><th>What comes out</th></tr></thead><tbody>${e.factsTable.map(([s,a])=>`<tr><td class="mono">${$(s)}</td><td>${Ze(a)}</td></tr>`).join("")}</tbody></table></div></div>`:""}`}var Or=()=>[...P.items,...(P.forms||[]).flatMap(e=>e.items)];function jp(e){let t=(P.forms||[]).find(n=>n.items.includes(e));return t?t.name:"Review"}function Cs(e){return Or().filter(t=>e[t.id]?.n&&e[t.id].last!==null&&e[t.id].last<1).sort((t,n)=>e[n.id].ts-e[t.id].ts)}function wh(e){var n;let t={};for(let s of Or()){let a=e[s.id];if(!a?.n)continue;let r=t[n=s.skill]||(t[n]={skill:s.skill,n:0,c:0,seen:0,missed:0});r.n+=a.n,r.c+=a.c,r.seen++,a.last!==null&&a.last<1&&r.missed++}return Object.values(t).map(s=>({...s,acc:s.c/s.n})).sort((s,a)=>a.missed/a.seen-s.missed/s.seen||s.acc-a.acc)}var zi=e=>{let t=e.type==="essay"?e.prompt:e.type==="code"?e.title:e.type==="fr"?`${e.part} (${e.sub}) ${e.prompt}`:e.type==="frq"?`${e.part||""} ${e.prompt}`:e.type==="wr"?e.prompt:e.type==="vocab"?e.stem:(e.stem&&!/^Consider the following/.test(e.stem)?e.stem+" ":"")+(e.question||""),n=String(t).replace(/`/g,"").replace(/\*\*/g,"");if(n.length<=110)return n;let s=107;if((n.slice(0,s).match(/(^|[^\\])\$/g)||[]).length%2){let a=n.indexOf("$",s);s=a<0?n.length:a+1}return n.slice(0,s)+(s<n.length?"...":"")};function Bp(e){let t=Cs(e),n=wh(e).filter(s=>s.missed).slice(0,3);return t.length?`<section class="panel">
    <div class="row spread"><h2>My misses</h2><a class="btn" href="#misses">See them all</a></div>
    <p>${t.length} ${t.length===1?"question":"questions"} to answer again${n.length?`. Most missed: ${n.map(s=>`<b>${$(St(s.skill))}</b>`).join(", ")}`:""}.</p>
    <div class="row"><button class="btn primary" data-drill="misses">Practice my misses</button></div>
  </section>`:""}function Rr(e,t,n){if(!e.length){Le("Nothing to practice there yet.");return}Ce.session={queue:e.slice(0,10).map(s=>({it:s,again:!1})),i:0,marks:[],extra:!1,requeued:{},focus:t,again:n},location.hash==="#review"?ja():location.hash="review"}function yh(){Rr(Cs(zt().cards),"My misses",yh)}function bh(e){let t=zt().cards,n=Cs(t).filter(a=>a.skill===e),s=nn(P).filter(a=>a.skill===e&&!n.includes(a)).sort((a,r)=>(t[a.id]?.n?t[a.id].b:.5)-(t[r.id]?.n?t[r.id].b:.5)||(t[a.id]?.ts||0)-(t[r.id]?.ts||0));Rr([...n,...s.filter(a=>!["wr","fr","code","essay","frq"].includes(a.type)),...s.filter(a=>["wr","fr","code","essay","frq"].includes(a.type)).slice(0,1)],St(e),()=>bh(e))}function Lp(e,t){let n=Co(P,zt().cards,{skills:[e],size:10,longCap:2});Ce.session={queue:n.items.map(s=>({it:s,again:!1})),i:0,marks:[],extra:n.extra,requeued:{},focus:t},location.hash==="#review"?ja():location.hash="review"}function vh(e,t){let n=zt().cards,s=new Date().toISOString().slice(0,10),a=p=>!["wr","fr","code","essay","frq"].includes(p.type),r=nn(P).filter(p=>p.topic===e&&a(p)),o=r.filter(p=>n[p.id]?.n&&n[p.id].last!==null&&n[p.id].last<1),i=(P.forms||[]).filter(p=>p.id!==t&&(p.date||"")<s).flatMap(p=>p.items).filter(p=>p.topic===e&&a(p)),h=new Set,l=[...o,...r,...i].filter(p=>!h.has(p.id)&&h.add(p.id)),u=P.guide[e];Rr(l.slice(0,10),`Topic ${e}: ${u?u.name:""}`,()=>vh(e,t))}function Op(e,t,n,s=[]){if(!P.guide)return"";let a=new Map;for(let c of t){if(!c.topic||!P.guide[c.topic])continue;let f=a.get(c.topic)||{n:0,ok:0,rows:[]};f.n++,n.answers[c.id]?.choice===c.answer&&f.ok++,a.set(c.topic,f)}for(let c of s){if(!c.topic||!P.guide[c.topic]||!c.rows)continue;let f=a.get(c.topic)||{n:0,ok:0,rows:[]},g=n.wr[c.id]?.levels||[];c.rows.forEach((b,x)=>{f.n++,g[x]?f.ok++:f.rows.push(b.name)}),a.set(c.topic,f)}if(!a.size)return"";let r=c=>c.split(".").map(Number),o=[...a.entries()].sort((c,f)=>c[1].ok/c[1].n-f[1].ok/f[1].n||r(c[0])[0]-r(f[0])[0]||r(c[0])[1]-r(f[0])[1]),i=o.filter(([,c])=>c.ok<c.n),h=o.filter(([,c])=>c.ok===c.n),l=new Date().toISOString().slice(0,10),u=c=>!["wr","fr","code","essay","frq"].includes(c.type),p=c=>nn(P).filter(f=>f.topic===c&&u(f)).length+(P.forms||[]).filter(f=>f.id!==e&&(f.date||"")<l).flatMap(f=>f.items).filter(f=>f.topic===c&&u(f)).length;return`<div class="stack focusreport"><b>What to focus on</b>
    ${i.length?`<p class="small muted">Topics from this quiz where points were lost, the weakest first (a free-response row is a point). Read the CSAwesome lesson, then practice the topic here until it feels easy.</p>
    <div class="tablewrap"><table><thead><tr><th>Topic</th><th class="num">Earned</th><th>CSAwesome</th><th>On this site</th></tr></thead><tbody>${i.map(([c,f])=>{let g=P.guide[c],b=p(c);return`<tr><td><b>${$(c)}</b> ${$(g.name)}${f.rows.length?`<br><span class="small muted">Free-response rows missed: ${f.rows.map($).join("; ")}</span>`:""}</td><td class="num">${f.ok} of ${f.n}</td><td><a href="${$(g.url)}" target="_blank" rel="noopener">Read ${$(c)}</a></td><td>${b?`<button class="btn small primary" data-drill="topic:${$(c)}|${$(e||"")}">Practice ${$(c)} (${Math.min(b,10)})</button>`:`<button class="btn small" data-drill="skill:${$(P.items.find(x=>x.topic===c)?.skill||t.find(x=>x.topic===c).skill)}">Practice the skill</button>`}</td></tr>`}).join("")}</tbody></table></div>`:"<p>Every point on this quiz was earned.</p>"}
    ${h.length?`<p class="small"><b>Solid:</b> ${h.map(([c])=>`${$(c)} ${$(P.guide[c].name)}`).join(" \xB7 ")}</p>`:""}
  </div>`}function Fi(e=ke){Oe("[data-drill]",e).forEach(t=>t.addEventListener("click",()=>{let n=t.dataset.drill;if(n==="misses")yh();else if(n.startsWith("skill:"))bh(n.slice(6));else if(n.startsWith("topic:"))vh(...n.slice(6).split("|"));else if(n.startsWith("mock:")){let s=n.slice(5).split(",");Rr(Or().filter(a=>s.includes(a.id)),"Missed on the mock",null)}}))}function Rp(){var a;ke.className="";let e=zt().cards,t=Cs(e),n=wh(e),s={};for(let r of t)(s[a=r.skill]||(s[a]=[])).push(r);ke.innerHTML=`
  <section class="hero"><span class="eyebrow">${$(P.course)}</span><h1>My misses</h1>
    <p class="muted">Everything you answered wrong the last time you saw it, in review and on mocks. Answer it right and it leaves this list.</p></section>
  ${n.length?`<section class="panel">
    <h2>Skills, weakest first</h2>
    <p class="small muted">Right is the share of all your answers in the skill. Missed now is how many of its questions you got wrong the last time.</p>
    <div class="tablewrap"><table><thead><tr><th>Skill</th><th class="num">Right</th><th class="num">Missed now</th><th></th></tr></thead><tbody>
      ${n.map(r=>`<tr><td><b>${$(St(r.skill))}</b> <span class="small muted">${$(mp(r.skill))}</span></td>
        <td class="num"><span class="heat ${r.acc<.5?"h0":r.acc<.8?"h1":"h2"}">${Ot(r.acc)}%</span></td>
        <td class="num">${r.missed} of ${r.seen}</td>
        <td class="num"><button class="btn ${r.missed?"primary":""} small" data-drill="skill:${$(r.skill)}">Practice</button></td></tr>`).join("")}
    </tbody></table></div></section>`:'<section class="panel"><p>Nothing answered yet. Start a review set or a mock, and anything you miss shows up here.</p><a class="btn primary" href="#review">Start review</a></section>'}
  ${t.length?`<section class="panel">
    <div class="row spread"><h2>To answer again (${t.length})</h2><button class="btn primary" data-drill="misses">Practice my misses</button></div>
    <p class="small muted">Ten at a time, most recent first. A skill's Practice button starts with its misses, then the questions in that skill you know least.</p>
    ${Object.entries(s).map(([r,o])=>`<h3>${$(St(r))}</h3><ul class="list-plain misses">${o.map(i=>{let h=e[i.id],l=h.n-Math.round(h.c);return`<li><span class="chip">${$(ea(i.type))}</span> <span>${gt(zi(i))}</span>${i.code?` <code class="small">${$(i.code.split(`
`)[0].slice(0,60))}</code>`:""}<br><span class="small muted">${$(jp(i))} \xB7 missed ${l} of ${h.n} \xB7 ${Ts(h.ts)}</span></li>`}).join("")}</ul>`).join("")}
  </section>`:n.length?'<section class="panel"><p><b>No misses right now.</b> Every question you have answered, you got right the last time.</p></section>':""}`,Fi()}function kh(){let e=zt(),t=Ce.focus?.startsWith("a:")?Rn.find(a=>a.id===Ce.focus.slice(2)):null,n=t?{name:"Review for "+t.name,filter:Dr(t)}:P.focus?.find(a=>a.id===Ce.focus),s=Co(P,e.cards,n?{types:n.types,skills:n.skills,filter:n.filter,size:n.size||10,longCap:n.size||2}:{mix:P.mix||null});Ce.session={queue:s.items.map(a=>({it:a,again:!1})),i:0,marks:[],extra:s.extra,requeued:{},focus:n?.name||""},ja()}function ja(){ke.className="";let e=Ce.session;if(!e)return kh();if(e.i>=e.queue.length)return Np();let{it:t,again:n}=e.queue[e.i];ke.innerHTML=`
    <div class="progress" aria-label="Item ${e.i+1} of ${e.queue.length}">${e.queue.map((s,a)=>`<span class="${a<e.i?e.marks[a]===1?"ok":e.marks[a]===0?"no":"done":""}"></span>`).join("")}</div>
    <div class="row spread small muted"><span>${e.focus?$(e.focus)+" \xB7 ":""}${e.i+1} of ${e.queue.length}${n?" \xB7 back again":""}${e.extra?" \xB7 extra practice":""}</span><a href="#home">Stop</a></div>
    <section class="panel enter" id="card"></section>
    <div class="row" id="nextrow" hidden><button class="btn primary big" id="next">Next</button></div>`,ji(Q("#card"),t,{mode:"review",onAnswer:async({result:s,extra:a})=>{e.marks[e.i]=s,s===0&&!e.requeued[t.id]&&(e.requeued[t.id]=1,e.queue.splice(Math.min(e.i+4,e.queue.length),0,{it:t,again:!0})),Q("#nextrow").hidden=!1,Q("#next").focus({preventScroll:!0}),await Sp(t,s,a)}}),Q("#next").addEventListener("click",()=>{e.i++,ja(),window.scrollTo(0,0)})}function Np(){let e=Ce.session,t=e.queue.map((a,r)=>({q:a,m:e.marks[r]})).filter(a=>!a.q.again),n=t.filter(a=>a.m===1).length,s=Eo(P,zt().cards);ke.innerHTML=`<section class="panel enter">
    <span class="eyebrow">Set done</span>
    <div class="row"><span class="scorebig">${n} / ${t.length}</span><span class="muted">right the first time</span></div>
    <ul class="list-plain">${t.map(a=>`<li class="row"><span class="chip ${a.m===1?"good":a.m===.5?"warn":"bad"}">${a.m===1?"right":a.m===.5?"partly":"missed"}</span><span>${$(St(a.q.it.skill))} \xB7 ${$(ea(a.q.it.type))}</span></li>`).join("")}</ul>
    <p class="muted">${s.due+s.fresh?`${s.due} due and ${s.fresh} new still waiting.`:"Nothing is due right now."}</p>
    <div class="row">${e.again===null?'<a class="btn primary big" href="#misses">My misses</a>':`<button class="btn primary big" id="more">Another set${e.focus?`: ${$(e.focus.toLowerCase())}`:""}</button>`}<a class="btn big" href="#home">Home</a></div>
  </section>`,Q("#more")?.addEventListener("click",()=>{Ce.session=null,e.again?e.again():kh()})}function zp(e){let t=new Date;t.setHours(0,0,0,0);let n=[],s=p=>{if(!p)return null;let[c,f,g]=p.split("-").map(Number);return new Date(c,f-1,g)};for(let p of P.forms){let c=n.find(f=>f.name===(p.group||e.title));c||n.push(c={name:p.group||e.title,date:p.date,past:p.past,forms:[],dates:[]}),c.forms.push(p),p.date&&c.dates.push(p.date)}for(let p of n)if(p.dates.length){let c=[...p.dates].sort();p.date=c.find(f=>s(f)>=t)||c[c.length-1]}let a=p=>s(p).toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"}),r=p=>{let c=zt().mocks.filter(b=>b.form===p.id),f=c.reduce((b,x)=>Math.max(b,x.score),-1),g=p.total??e.total;return`<div class="formrow"><div><b>${$(p.name)}</b> <span class="small muted">\xB7 ${g} points</span><br><span class="small muted">${c.length?`Taken ${c.length===1?"once":c.length+" times"} \xB7 best ${f} / ${g}`:"Not taken yet"}</span></div>
      <button class="btn ${c.length?"":"primary"}" data-form="${p.id}">${c.length?"Take it again":"Start"}</button></div>`},o=p=>`<div class="fgroup"><h3>${$(p.name)}${p.date?` <span class="small muted">\xB7 ${a(p.date)}</span>`:""}</h3><div class="forms">${p.forms.map(r).join("")}</div></div>`,i=p=>p.past||p.date&&s(p.date)<t,h=n.some(p=>p.date||p.past),l=h?[...n.filter(p=>p.date&&!i(p)).sort((p,c)=>p.date.localeCompare(c.date)),...n.filter(p=>!p.date&&!i(p))]:n,u=h?[...n.filter(p=>p.date&&i(p)).reverse(),...n.filter(p=>!p.date&&p.past)]:[];return`${l.length?`${h&&u.length?"<h2>Coming up</h2>":""}${l.map(o).join("")}`:""}
    ${u.length?`<details class="pastforms"${l.length?"":" open"}><summary><b>Earlier this year</b> <span class="small muted">(${u.length} assessments, for review before the AP exam)</span></summary>${u.map(o).join("")}</details>`:""}
    <p class="small muted">A second try at the same form shows what you remember, not what you can do cold. Take the ones you have not taken first.</p>`}var Da=()=>P.mock.partB.kind==="fr",ft=(e,t)=>t.wr[e.id]?.score||0,jr=e=>P.forms?.find(t=>t.id===e),Xs=(e,t)=>P.mock.sections?.[e.type+(e.calc?"-calc":"")]||P.mock.sections?.[e.type]||(t?"Part B":"Part A"),Fp=e=>`${e} point${e===1?"":"s"}`;function xh(e,t){var i;let n=2166136261;for(let h of e)n=Math.imul(n^h.charCodeAt(0),16777619);let s=()=>(n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),n^=n>>>16,(n>>>0)/4294967296),a=h=>{for(let l=h.length-1;l>0;l--){let u=Math.floor(s()*(l+1));[h[l],h[u]]=[h[u],h[l]]}return h},r={},o={};for(let h of t)kn(h)&&h.choices.length>1&&(o[i=h.choices.length]||(o[i]=[])).push(h);for(let[h,l]of Object.entries(o)){let u;for(let p=0;p<50;p++){for(u=[];u.length<l.length;)u.push(...a([...Array(+h).keys()]));if(u=a(u.slice(0,l.length)),!u.some((c,f)=>f>1&&c===u[f-1]&&c===u[f-2]))break}l.forEach((p,c)=>{let f=a(p.choices.map((g,b)=>b).filter(g=>g!==p.answer));f.splice(u[c],0,p.answer),r[p.id]={order:f}})}return r}function Hi(e){let t=tc(P,zt().cards,Math.random,e),n=[...t.partA,...t.partB];Ce.mock={deck:P.id,form:e||null,items:n,partA:t.partA.length,i:0,answers:e?xh(e,n):{},start:Date.now(),phase:"take"},Ss()}function Ss(){ke.className="";let e=Ce.mock,t=P.mock;if(!e||e.deck!==P.id){Ce.mock=null,ke.innerHTML=`<section class="panel enter">
      <span class="eyebrow">${$(t.name)}</span><h1>${$(t.title)}</h1>
      ${t.intro.map(([r,o])=>`<p class="${r?"":"muted"}">${r?`<b>${$(r)}</b> `:""}${$(o)}</p>`).join("")}
      ${P.forms?`${zp(t)}<div class="row"><a class="btn big" href="#home">Not now</a></div>`:'<div class="row"><button class="btn primary big" data-form="">Start</button><a class="btn big" href="#home">Not now</a></div>'}</section>`,Oe("[data-form]").forEach(r=>r.addEventListener("click",()=>Hi(r.dataset.form||null)));return}if(e.phase==="score")return $h();if(e.phase==="done")return Wp();let n=e.items[e.i],s=e.i>=e.partA,a=Fp(s?Da()?1:["code","essay","fr","frq"].includes(n.type)?$t(n):t.partB.points:t.partA.points);if(ke.className=s&&(Da()||n.set)?"wide":"",ke.innerHTML=`
    <div class="progress">${e.items.map((r,o)=>`<span class="${e.answers[r.id]&&(e.answers[r.id].choice!==void 0||e.answers[r.id].text)?"done":""} ${o===e.i?"here":""}"></span>`).join("")}</div>
    <div class="row spread small muted"><span>${e.form?$(jr(e.form).name)+" \xB7 ":""}${$(Xs(n,s))} \xB7 ${e.i+1} of ${e.items.length} \xB7 ${a}</span><span id="clock"></span></div>
    <section class="panel enter" id="card"></section>
    <div class="row spread"><button class="btn" id="prev" ${e.i===0?"disabled":""}>Back</button>
      ${e.i<e.items.length-1?'<button class="btn primary big" id="next">Next</button>':'<button class="btn primary big" id="finish">Finish and score</button>'}</div>`,ji(Q("#card"),n,{mode:"mock",saved:e.answers[n.id],sourcesOpen:!Ce.sourcesClosed,onAnswer:r=>{e.answers[n.id]={...e.answers[n.id],...r}}}),Q("#card details.sources")?.addEventListener("toggle",r=>{Ce.sourcesClosed=!r.target.open}),kn(n)&&!e.answers[n.id]&&(e.answers[n.id]={}),t.clock){let r=()=>{let o=Math.floor((Date.now()-e.start)/1e3),i=Q("#clock");i&&(i.textContent=`${Math.floor(o/60)}:${String(o%60).padStart(2,"0")} of ${t.clock}`)};r(),clearInterval(Ce.clock),Ce.clock=setInterval(r,1e3)}Q("#prev").addEventListener("click",()=>{e.i--,Ss()}),Q("#next")?.addEventListener("click",()=>{e.i++,Ss(),window.scrollTo(0,0)}),Q("#finish")?.addEventListener("click",()=>{let r=e.items.filter(o=>kn(o)?e.answers[o.id]?.choice===void 0:!e.answers[o.id]?.text?.trim()).length;if(r&&!Ce.confirmBlank){Ce.confirmBlank=!0,Le(`${r} left blank. Press Finish again to score anyway.`);return}if(Ce.confirmBlank=!1,clearInterval(Ce.clock),e.minutes=Math.round((Date.now()-e.start)/6e4),e.phase="score",e.wi=0,e.wr={},e.items.length===e.partA){Th();return}Ss(),window.scrollTo(0,0)})}function $h(){let e=Ce.mock,t=e.items.slice(e.partA),n=t[e.wi];ke.className=Da()||n.set?"wide":"",ke.innerHTML=`<div class="row spread small muted"><span>Scoring ${P.mock.sections?"your written answers":"Part B"} \xB7 ${e.wi+1} of ${t.length} \xB7 ${$(Xs(n,!0))}</span></div>
    <section class="panel enter" id="card"></section>`;let s=Q("#card"),a=`<div class="stack"><b>Your answer</b><div class="your">${$(e.answers[n.id]?.text||"(blank)")}</div></div>`,r=`<div class="stack"><b>Your code</b><pre class="code"><code>${$(e.answers[n.id]?.text||"(blank)")}</code></pre></div>`;s.innerHTML=n.type==="code"?`<div class="row"><span class="chip accent">${$(St(n.skill))}</span></div><h3 class="ctitle">${$(n.title)}</h3><details class="sources"><summary>The task</summary><div class="md"><p>${ta(n.prompt)}</p></div>${n.given?bt(n.given):""}</details>${r}`:n.type==="fr"?`<div class="row"><span class="chip accent">${$(St(n.skill))}</span></div>${n.set?on(P.sets[n.set],!1):""}${qi(n)}${a}`:n.type==="frq"?`<div class="row"><span class="chip accent">${$(St(n.skill))}</span>${fh(n)}</div>${n.set?on(P.sets[n.set],!1):""}${Pi(n)}${a}`:n.type==="essay"?`<div class="row"><span class="chip accent">${$(St(n.skill))}</span></div>${n.set?on(P.sets[n.set],!1):""}<div class="prompt"><b>${_i(n)}.</b> ${$(n.prompt)}</div><div class="stack"><b>Your essay</b><div class="your">${$(e.answers[n.id]?.text||"(blank)")}</div></div>`:`<div class="row"><span class="chip accent">${$(St(n.skill))}</span><span class="src">${$(n.source)}</span></div>
    ${bt(n.listII,Pr(n,1))}<div class="prompt">${$(n.prompt)}</div>${a}`;let o=document.createElement("div");o.className="stack",s.append(o);let i=(h,l)=>{e.wr[n.id]={score:h,levels:l||[h]},o.insertAdjacentHTML("beforeend",`<div class="row"><button class="btn primary big" id="nextwr">${e.wi<t.length-1?"Next":"See my score"}</button></div>`),Q("#nextwr").addEventListener("click",async()=>{if(e.wi<t.length-1){e.wi++,$h(),window.scrollTo(0,0);return}await Th(),window.scrollTo(0,0)}),Q("#nextwr").focus({preventScroll:!0})};n.type==="code"||n.type==="essay"||n.type==="frq"?Ma(o,n,i,{showModel:!1}):n.type==="fr"?Li(o,n,h=>i(h),{showExamples:!1}):Ri(o,n,e.answers[n.id]?.text||"",i,{showModel:!1})}var Er=(e,t)=>{if(e.type==="fr")return t;let n=e.type==="wr"?4:$t(e);return t===n?1:t*2>=n?.5:0};async function Th(){let e=Ce.mock,t=e.items.slice(0,e.partA),n=e.items.slice(e.partA),s=t.reduce((l,u)=>l+(e.answers[u.id]?.choice===u.answer?P.mock.partA.points:0),0),a=nc(P,n.map(l=>ft(l,e)),n);e.score=s+a,e.a=s,e.b=a;let r=zt(),o=Date.now();for(let l of t){let u=e.answers[l.id]?.choice;r.cards[l.id]=Mn(r.cards[l.id]||Fs(),u===l.answer?1:0,o,{choice:u??-1})}for(let l of n){let u=ft(l,e);r.cards[l.id]=Mn(r.cards[l.id]||Fs(),Er(l,u),o,{wr:{text:(e.answers[l.id]?.text||"").slice(0,3e3),score:u,levels:e.wr[l.id]?.levels,ts:o}})}let i=jr(e.form)?.total??t.length*P.mock.partA.points+Mo(P,n),h=Object.fromEntries(e.items.map((l,u)=>[l.id,u<e.partA?e.answers[l.id]?.choice??-1:ft(l,e)]));r.mocks.push({ts:o,score:e.score,total:i,a:s,b:a,minutes:e.minutes,form:e.form,items:e.items.map(l=>l.id),resp:h}),r.mocks.length>30&&(r.mocks=r.mocks.slice(-30)),e.phase="done",await Pa(),Ss()}function Hp(e,t,n){let s=[];for(let a of[...t,...n]){let r=Xs(a,n.includes(a)),o=s.find(i=>i.name===r);o||s.push(o={name:r,got:0,max:0}),o.got+=t.includes(a)?e.answers[a.id]?.choice===a.answer?P.mock.partA.points:0:ft(a,e),o.max+=t.includes(a)?P.mock.partA.points:$t(a)}return s.map(a=>`${$(a.name)} ${a.got} / ${a.max}`).join(" \xB7 ")}function Wp(){let e=Ce.mock,t=P.mock,n=e.items.slice(0,e.partA),s=e.items.slice(e.partA),a=n.length*t.partA.points,r=Mo(P,s),o=Da()&&s[0]?.set&&s.every(p=>p.set===s[0].set)?P.sets[s[0].set]:null,i=jr(e.form)?.total??a+r,h={},l=[];for(let p of n)e.answers[p.id]?.choice!==p.answer&&(h[p.skill]=(h[p.skill]||0)+t.partA.points,l.push(p.id));for(let p of s){let c=p.type==="wr"?4:$t(p),f=ft(p,e);f<c&&(h[p.skill]=(h[p.skill]||0)+(p.type==="fr"&&Da()?p.scale??t.partB.scale:1)*(c-f),l.push(p.id))}let u=Object.entries(h).sort((p,c)=>c[1]-p[1]);ke.className="",ke.innerHTML=`<section class="panel enter">
      <span class="eyebrow">${e.form?$(jr(e.form).name):$(t.name)}</span>
      <div class="row"><span class="scorebig">${e.score} / ${i}</span><span class="muted">${s.length?t.sections?Hp(e,n,s):n.length?`Part A ${e.a} / ${a} \xB7 Part B ${e.b} / ${r}`:`${s.length} free response${s.length===1?"":"s"}`:`${n.length} multiple choice`}${o?` (${s.filter(p=>ft(p,e)).length} of ${s.length} subparts \xD7 ${s[0].scale??t.partB.scale})`:""}${t.clock?` \xB7 ${e.minutes} min`:""}</span></div>
      ${u.length?`<div class="stack"><b>Where you lost points</b>
        <div class="tablewrap"><table><tbody>${u.map(([p,c])=>`<tr><td>${$(St(p))}</td><td class="num">${+c.toFixed(1)} point${c===1?"":"s"}</td><td class="num"><button class="btn small" data-drill="skill:${$(p)}">Practice this skill</button></td></tr>`).join("")}</tbody></table></div>
        <div class="row"><button class="btn primary" data-drill="mock:${l.join(",")}">Practice the ${l.length} I missed</button></div></div>`:"<p><b>Every point earned.</b></p>"}
      ${Op(e.form,n,e,s)}
      <div class="row"><button class="btn primary" id="again">${P.forms?"All mocks":`Another ${$(t.name.toLowerCase())}`}</button><a class="btn" href="#review">Review</a><a class="btn ghost" href="#home">Home</a></div>
    </section>
    ${n.length&&s.length?`<h2>${$(t.sections?.mcq||"Part A")}</h2>`:""}
    ${n.map((p,c)=>{let f=e.answers[p.id]?.choice,g=f===p.answer;return`<details class="panel" ${g?"":"open"}><summary><span class="chip ${g?"good":"bad"}">${g?t.partA.points:0} / ${t.partA.points}</span> ${c+1}. ${$(St(p.skill))}</summary>
        <div class="stack">${p.stem?`<p>${Ze(p.stem)}</p>`:""}${p.classes?bt(p.classes):""}${p.methods?bt(p.methods):""}${p.code?bt(p.code):""}${p.log?`<pre class="log">${$(p.log)}</pre>`:""}<p><b>${Ze(p.question)}</b></p>
        ${f!==void 0&&!g?`<div class="feedback no"><span class="verdict">You chose: ${zn(p.choices[f])}</span><p>${Ze(p.why[f])}</p></div>`:f===void 0?'<div class="feedback no"><span class="verdict">Left blank.</span></div>':""}
        <div class="feedback ok"><span class="verdict">Answer: ${zn(p.choices[p.answer])}</span><p>${Ze(p.why[p.answer])}</p></div></div></details>`}).join("")}
    ${s.length&&!t.sections?`<h2>${n.length?"Part B":"Free response"}${o?`: ${$(o.name)}`:""}</h2>`:""}
    ${o?on(o,!1):""}
    ${s.map((p,c)=>(t.sections&&Xs(p)!==Xs(s[c-1]||n[0])?`<h2>${$(Xs(p,!0))}</h2>`:"")+(!o&&p.set&&p.set!==s[c-1]?.set?on(P.sets[p.set],!1):"")+(p.type==="code"||p.type==="essay"||p.type==="frq"?`<details class="panel" open><summary><span class="chip ${ft(p,e)===$t(p)?"good":ft(p,e)*2>=$t(p)?"warn":"bad"}">${ft(p,e)} / ${$t(p)}</span> ${p.type==="essay"?_i(p):p.type==="frq"?`${$(p.part||"")} ${gt(p.prompt)}`:$(p.title)}</summary>
        <div class="stack">${p.type==="essay"?`<div class="prompt">${$(p.prompt)}</div><b>Your essay</b><div class="your">${$(e.answers[p.id]?.text||"(blank)")}</div>`:p.type==="frq"?`<b>Your work</b><div class="your">${$(e.answers[p.id]?.text||"(blank)")}</div>`:`<b>Your code</b><pre class="code"><code>${$(e.answers[p.id]?.text||"(blank)")}</code></pre>`}
        <div class="tablewrap"><table><tbody>${p.rows.map((f,g)=>{let b=(e.wr[p.id].levels||[])[g]||0,x=f.max??(f.levels?f.levels.length-1:1);return`<tr><td class="num">${x===1?b?"\u2713":"\xB7":`${b} / ${x}`}</td><td><b>${$(f.name)}</b><br><span class="small">${Ze(f.levels?f.levels[b]:f.earns||"")}</span></td></tr>`}).join("")}</tbody></table></div>
        ${Bi(p,ft(p,e))}</div></details>`:p.type==="fr"?`<details class="panel" ${ft(p,e)?"":"open"}><summary><span class="chip ${ft(p,e)?"good":"bad"}">${ft(p,e)} / 1</span> ${$(p.part)} (${$(p.sub)}) ${$(p.prompt)}</summary>
        <div class="stack"><b>Your answer</b><div class="your">${$(e.answers[p.id]?.text||"(blank)")}</div>${Oi(p,ft(p,e))}</div></details>`:`<details class="panel" open><summary><span class="chip ${ft(p,e)===4?"good":ft(p,e)>=2?"warn":"bad"}">${ft(p,e)} / 4</span> ${$(St(p.skill))}</summary>
      <div class="stack"><div class="your">${$(e.answers[p.id]?.text||"(blank)")}</div>${Ni(p,ft(p,e),e.wr[p.id].levels.every(f=>f===2))}</div></details>`)).join("")}`,Q("#again").addEventListener("click",()=>{Ce.mock=null,P.forms?Ss():Hi(),window.scrollTo(0,0)}),Fi()}var Yp=new Set(["code","classes","methods","given","solution"]),Gp=new Set(["log","sample"]),Ei=e=>P.lang!=="math"&&Yp.has(e);function Up(e,t){return Array.isArray(t)?`<ul class="small">${t.map(n=>`<li>${Ze(n)}</li>`).join("")}</ul>`:Ei(e)?bt(t):Gp.has(e)?`<pre class="log">${$(t)}</pre>`:e==="listII"?bt(t,"List (ii)"):`<p>${P.lang==="java"?ta(t):Ze(t)}</p>`}function Sh(e){let t=ga(e),n=Array.isArray(e.choices)&&typeof e.answer=="number";return`${e.set&&P.sets?.[e.set]?on(P.sets[e.set],!1):""}
    ${t.filter(([s])=>!(n&&(s==="choices"||s==="why"))).map(([s,a])=>`<div class="qfield"><span class="small muted">${$(a)}</span>${Up(s,e[s])}</div>`).join("")}
    ${n?`<ol class="qchoices" type="A">${e.choices.map((s,a)=>`<li class="${a===e.answer?"right":""}"><b>${a===e.answer?"\u2713 ":""}${zn(s)}</b>${e.why?.[a]?`<br><span class="small muted">${Ze(e.why[a])}</span>`:""}</li>`).join("")}</ol>`:""}
    ${e.rows?`<div class="qfield"><span class="small muted">Rubric</span><ul class="small">${e.rows.map(s=>`<li><b>${$(s.name)}</b>${s.earns?`: ${Ze(s.earns)}`:""}</li>`).join("")}</ul></div>`:""}
    <div class="row"><button class="btn small" data-qedit="${$(e.id)}">Edit</button></div>`}function Vp(e){let t=ga(e),n=Array.isArray(e.choices)&&typeof e.answer=="number",s=(a,r,o)=>`<textarea class="wr ${Ei(o)?"mono":""}" name="${a}" rows="${Math.min(14,Math.max(2,Math.ceil(String(r).length/80)+String(r).split(`
`).length-1))}" spellcheck="${Ei(o)?"false":"true"}">${$(r)}</textarea>`;return`<form class="stack qedit" data-qform="${$(e.id)}">
    ${t.filter(([a])=>!(n&&(a==="choices"||a==="why"))).map(([a,r])=>`<label class="stack"><span class="small muted">${$(r)}</span>
      ${Array.isArray(e[a])?e[a].map((o,i)=>s(`${a}.${i}`,o,a)).join(""):s(a,e[a],a)}</label>`).join("")}
    ${n?`<fieldset class="stack"><legend class="small muted">Choices. Pick the right answer; each choice has its explanation under it.</legend>
      ${e.choices.map((a,r)=>`<div class="qchoice"><label class="small"><input type="radio" name="answer" value="${r}" ${r===e.answer?"checked":""}> Right answer: choice ${"ABCDEFGH"[r]}</label>
        <span class="small muted">Choice ${"ABCDEFGH"[r]}</span>${s(`choices.${r}`,a,P.lang==="none"?"":"code")}${Array.isArray(e.why)?`<span class="small muted">Explanation of choice ${"ABCDEFGH"[r]}</span>${s(`why.${r}`,e.why[r]||"","")}`:""}</div>`).join("")}</fieldset>`:""}
    <label class="small"><input type="checkbox" name="hidden" ${e.hidden?"checked":""}> Hide this question from students (it stays here, and its points come off the total)</label>
    ${e.verify?'<p class="small muted">This question was checked by running its code. An edit is not rechecked, so run any changed code yourself.</p>':""}
    <div class="row"><button class="btn primary" type="submit">Save</button><button class="btn" type="button" data-qcancel="${$(e.id)}">Cancel</button>
      ${e.edited?`<button class="btn ghost" type="button" data-qrestore="${$(e.id)}">Restore original</button>`:""}</div></form>`}function Ai(e,t,n=!1){let s=`${e.hidden?'<span class="chip bad">Hidden</span>':""}${e.edited?`<span class="chip warn" title="${$(new Date(e.edited.ts).toLocaleString())}">Edited by ${$(e.edited.by||"a teacher")} \xB7 ${Ts(e.edited.ts)}</span>`:""}`;return`<details class="qitem" data-qid="${$(e.id)}" ${n?"open":""}><summary><b>${t}.</b> <span class="chip">${$(ea(e.type))}</span>${e.topic?`<span class="chip">${$(e.topic)}</span>`:""}${s} ${gt(zi(e))}</summary>
    <div class="qbody stack">${n?Sh(e):""}</div></details>`}function Qp(){ke.className="";let e=Po(P),t=new Map;for(let c of e){let f=c.form||null;t.has(f)||t.set(f,[]),t.get(f).push(c.it)}let n=[];for(let c of P.forms||[]){let f=c.group||P.mock?.title||"Mocks",g=n.find(b=>b.name===f);g||n.push(g={name:f,forms:[]}),g.forms.push(c)}let s=c=>{let f=t.get(c)||[],g=f.filter(b=>b.hidden).length;return`${$(c.name)} <span class="small muted">\xB7 ${f.length} questions${g?`, ${g} hidden`:""} \xB7 ${c.total??P.mock?.total} points</span>`},a=c=>`<details class="qform" data-form="${$(c.id)}"><summary><h3>${s(c)}</h3></summary>${(t.get(c)||[]).map((f,g)=>Ai(f,g+1)).join("")}</details>`,r=t.get(null)||[],o=P.skills.map(c=>({sk:c,list:r.filter(f=>f.skill===c.id)})).filter(c=>c.list.length),i=e.filter(c=>c.it.edited).length;ke.innerHTML=`<div id="qpage"><section class="hero"><span class="eyebrow">Questions \xB7 ${$(ce.name)}</span><h1>Every question</h1>
      <p class="muted">Open a question to read it with its sources and answer. <b>Edit</b> changes it for every student${Vt.filter(c=>c.decks.includes(P)).length>1?" in every section":""}, from their next visit; <b>Hide</b> takes it off without deleting it; <b>Restore original</b> undoes an edit.${i?` ${i} question${i===1?" is":"s are"} edited now.`:""}</p></section>
    <div class="row"><label class="sr" for="qsearch">Search the questions</label><input id="qsearch" type="search" placeholder="Search the questions" class="wide-in"></div>
    ${n.map(c=>`<details class="panel qgroup"><summary><b>${$(c.name)}</b> <span class="small muted">\xB7 ${c.forms.length} form${c.forms.length===1?"":"s"}</span></summary>${c.forms.map(a).join("")}</details>`).join("")}
    ${o.length?`<details class="panel qgroup"><summary><b>Review</b> <span class="small muted">\xB7 ${r.length} questions</span></summary>
      ${o.map(({sk:c,list:f})=>`<details class="qform"><summary><h3>${$(c.name)} <span class="small muted">\xB7 ${f.length} questions</span></h3></summary>${f.map((g,b)=>Ai(g,b+1)).join("")}</details>`).join("")}</details>`:""}</div>`;let h=Q("#qpage"),l=c=>e.find(f=>f.it.id===c)?.it,u=c=>+c.querySelector("summary b").textContent.replace(".",""),p=(c,f=!0)=>{let g=Q(`details.qitem[data-qid="${CSS.escape(c)}"]`);g.outerHTML=Ai(l(c),u(g),f);let b=e.find(x=>x.it.id===c)?.form;b&&(Q(`.qform[data-form="${CSS.escape(b.id)}"] h3`).innerHTML=s(b))};h.addEventListener("toggle",c=>{let f=c.target;if(!f.matches?.("details.qitem")||!f.open)return;let g=Q(".qbody",f);g.innerHTML.trim()||(g.innerHTML=Sh(l(f.dataset.qid)))},!0),h.addEventListener("click",async c=>{let f=c.target.closest("[data-qedit],[data-qcancel],[data-qrestore]");if(f){if(c.preventDefault(),f.dataset.qedit){let g=l(f.dataset.qedit);Q(".qbody",f.closest("details")).innerHTML=Vp(g);return}if(f.dataset.qcancel)return p(f.dataset.qcancel);if(f.dataset.qrestore){let g=l(f.dataset.qrestore),b=tr(P,g);try{await he.deleteEdit(b)}catch(x){Le("Not restored: "+(x.code||x.message));return}rn=rn.filter(x=>x.id!==b),wa(Zs,rn),p(g.id),Le("Restored the original.")}}}),h.addEventListener("submit",async c=>{let f=c.target.closest("form[data-qform]");if(!f)return;c.preventDefault();let g=l(f.dataset.qform),b=new FormData(f),x={};for(let[B]of ga(nr(P,g))){let z=nr(P,g)[B];x[B]=Array.isArray(z)?z.map((q,D)=>String(b.get(`${B}.${D}`)??g[B][D]).replace(/\r\n/g,`
`)):String(b.get(B)??g[B]).replace(/\r\n/g,`
`)}let T=b.has("answer")?+b.get("answer"):g.answer,y=oc(P,g,x,T,b.has("hidden")),_=tr(P,g);try{if(y){let B={deck:P.id,item:g.id,...y,by:qa()||qe.email||"",ts:Date.now()};await he.saveEdit(_,B),rn=[...rn.filter(z=>z.id!==_),{id:_,...B}]}else await he.deleteEdit(_).catch(()=>{}),rn=rn.filter(B=>B.id!==_)}catch(B){Le("Not saved: "+(B.code||B.message));return}wa(Zs,rn),p(g.id),Le(y?y.hidden?"Saved. The question is hidden from students.":"Saved. Students see the change on their next visit.":"No changes from the original, so the original stays.")}),Q("#qsearch").addEventListener("input",c=>{let f=c.target.value.trim().toLowerCase();Oe("details.qitem").forEach(g=>{let b=l(g.dataset.qid);g.hidden=!!f&&!JSON.stringify([b.id,...ga(b).map(([x])=>b[x])]).toLowerCase().includes(f)}),Oe("details.qform, details.qgroup").forEach(g=>{let b=Oe("details.qitem",g).some(x=>!x.hidden);g.hidden=!!f&&!b,f&&(g.open=b)})})}var Kp=e=>e.split("@")[0].split(/[._]/).filter(Boolean).map(t=>t[0].toUpperCase()+t.slice(1)).join(" ");function Jp(e){let t=e.split(/[,\t]/).map(u=>u.trim()).filter(Boolean);if(!t.length)return null;let n=u=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(u),s=(t.find(n)||"").toLowerCase(),a=t.find(u=>/^\d+$/.test(u))||"",r=t.filter(u=>!n(u)&&u!==a),o=r.find(u=>u.startsWith("@")),i=r.filter(u=>!u.startsWith("@")),h=i[0]||(s?Kp(s):""),l=o?o.slice(1):i[1]||"";return{name:h||l,email:s,ghId:a,login:l}}var Ks=e=>({name:e.name||"",email:(e.email||"").toLowerCase(),ghId:e.ghId?String(e.ghId):"",login:e.login||"",courses:e.courses||[],...e.unlocks&&Object.keys(e.unlocks).length?{unlocks:e.unlocks}:{}}),rs=Gt.firstPassword,nh="demo.student@"+Gt.demoDomain,Mr="demo.email@"+Gt.demoDomain,Cr="maple river cedar harbor meadow canyon pebble summit willow lantern falcon orchard prairie comet island garden copper violet amber thunder".split(" "),sh=()=>`${Cr[Math.floor(Math.random()*Cr.length)]}-${Cr[Math.floor(Math.random()*Cr.length)]}-${10+Math.floor(Math.random()*90)}`;async function ah(e,t,n=()=>{}){let s=0,a=0;for(let r of e){n(`Adding ${r.name}...`);let o=await he.findStudent({email:r.email,ghId:r.ghId}),i=Ks({name:r.name||o?.name,email:r.email||o?.email,ghId:r.ghId||o?.ghId,login:r.login||o?.login,courses:[...new Set([...o?.courses||[],t.id])],unlocks:o?.unlocks}),h=Kl(i);if(await he.saveStudent(h,i),o&&o.id!==h){let l=(await he.loadProgressMany([o.id]))[o.id];l&&(await he.saveProgress(h,l),await he.deleteProgress(o.id)),await he.deleteStudent(o.id)}t.passwords&&i.email&&!i.ghId&&await he.createLogin(i.email,rs)==="created"&&a++,s++}return{added:s,logins:a}}async function Xp(){let e=await he.listOldRoster();if(!e.length)return;let t=await he.listOldUsers(),n=0;for(let s of e){if(await he.findStudent({ghId:s.id}))continue;let a="gh-"+s.id;await he.saveStudent(a,Ks({name:s.name,ghId:s.id,login:s.login,courses:s.courses||[]}));let r=t.find(o=>String(o.ghId)===String(s.id));r&&!await he.loadProgress(a)&&await he.saveProgress(a,{firstSeen:r.firstSeen||Date.now(),lastActive:r.lastActive||0,decks:r.decks||{},book:r.book||{}}),n++}n&&Le(`Moved ${n} students from the old roster.`)}function Ea(e=null){let t=Q("#assesspanel");if(!t)return;let n=_a().filter(u=>u.decks[0]===P),s=Rn.filter(u=>u.deck===P.id&&(u.courses||[]).some(p=>n.some(c=>c.id===p))).sort((u,p)=>u.date.localeCompare(p.date)),a=oh(),r=bp(P),o=e?Rn.find(u=>u.id===e):null,i=new Set(o?.topics||[]),h=u=>n.length>1?u.courses.map(p=>ws(p)?.period||p).join(", ")+" \xB7 ":"";t.innerHTML=`<h2>Assessments</h2>
    <p class="small muted">Put a quiz or test on the calendar with the units or topics it covers. Students in the sections checked see a countdown and a <b>Review for it</b> set made of just those questions.</p>
    ${s.length?`<div class="tablewrap"><table><tbody>${s.map(u=>`<tr${u.date<a?' class="muted"':""}><td><b>${$(u.name)}</b> <span class="small muted">\xB7 ${$(Ci(u.date))}${u.date<a?" (past)":""}</span><br><span class="small muted">${$(h(u))}${$(lh(u))} \xB7 ${P.items.filter(Dr(u)).length} review questions</span></td>
      <td class="num"><button class="btn ghost small" data-aedit="${$(u.id)}">Edit</button><button class="btn ghost small" data-adel="${$(u.id)}">Delete</button></td></tr>`).join("")}</tbody></table></div>`:'<p class="small muted">None yet.</p>'}
    <details id="assessadd" ${o?"open":""}><summary><b>${o?"Edit "+$(o.name):"Add an assessment"}</b></summary>
    <form id="assessform" class="stack">
      <div class="row"><label class="stack"><span class="small muted">Name</span><input name="name" required maxlength="100" value="${$(o?.name||"")}" placeholder="Unit 3 Quiz"></label>
        <label class="stack"><span class="small muted">Date</span><input type="date" name="date" required value="${$(o?.date||"")}"></label></div>
      ${n.length>1?`<div class="row small"><span class="muted">Sections:</span>${n.map(u=>`<label><input type="checkbox" name="course" value="${u.id}" ${(o?o.courses.includes(u.id):u===ce)?"checked":""}> ${$(u.period||u.short)}</label>`).join("")}</div>`:""}
      <div class="stack"><span class="small muted">What it covers: check a whole unit, or open a unit and check its topics.</span>
        ${r.map(({sk:u,topics:p})=>`<details class="aunit"><summary><label><input type="checkbox" name="unit" value="${$(u.id)}" ${i.has(u.id)?"checked":""}> ${$(u.name)}</label>${p.length?` <span class="small muted">\xB7 ${p.length} topics</span>`:""}</summary>
          ${p.length?`<div class="atopics">${p.map(({t:c,name:f})=>`<label class="small"><input type="checkbox" name="topic" value="${$(c)}" data-unit="${$(u.id)}" ${i.has(c)||i.has(u.id)?"checked":""}> <b>${$(c)}</b>${f?" "+$(f):""}</label>`).join("")}</div>`:""}</details>`).join("")}</div>
      <div class="row"><button class="btn primary" type="submit">${o?"Save":"Add"}</button>${o?'<button class="btn" type="button" id="acancel">Cancel</button>':""}<span class="small" id="amsg"></span></div>
    </form></details>`;let l=Q("#assessform",t);l.addEventListener("change",u=>{let p=u.target;if(p.name==="unit"&&Oe(`input[name=topic][data-unit="${CSS.escape(p.value)}"]`,l).forEach(c=>{c.checked=p.checked}),p.name==="topic"){let c=Oe(`input[name=topic][data-unit="${CSS.escape(p.dataset.unit)}"]`,l);Q(`input[name=unit][value="${CSS.escape(p.dataset.unit)}"]`,l).checked=c.every(f=>f.checked)}}),Q("#acancel",t)?.addEventListener("click",()=>Ea()),l.addEventListener("submit",async u=>{u.preventDefault();let p=new FormData(l),c=Q("#amsg",t),f=[];for(let{sk:T,topics:y}of r)Q(`input[name=unit][value="${CSS.escape(T.id)}"]`,l).checked?f.push(T.id):f.push(...y.map(_=>_.t).filter(_=>Q(`input[name=topic][value="${CSS.escape(_)}"]`,l).checked));let g=n.length>1?p.getAll("course"):[ce.id];if(!f.length){c.textContent="Check at least one unit or topic.";return}if(!g.length){c.textContent="Check at least one section.";return}let b=o?.id||"a"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),x={courses:g,deck:P.id,name:String(p.get("name")).trim().slice(0,100),date:String(p.get("date")),topics:f,by:qa()||qe.email||"",ts:Date.now()};try{await he.saveAssessment(b,x)}catch(T){c.textContent="Not saved: "+(T.code||T.message);return}Rn=[...Rn.filter(T=>T.id!==b),{id:b,...x}],Le(`${x.name} is on the calendar for ${Ci(x.date)}. Students see it on their next visit.`),Ea()}),Oe("[data-aedit]",t).forEach(u=>u.addEventListener("click",()=>{Ea(u.dataset.aedit),Q("#assessadd").scrollIntoView({block:"nearest"})})),Oe("[data-adel]",t).forEach(u=>u.addEventListener("click",async()=>{if(u.dataset.armed!=="1"){u.dataset.armed="1",u.textContent="Delete it?";return}try{await he.deleteAssessment(u.dataset.adel)}catch(p){Le("Not deleted: "+(p.code||p.message));return}Rn=Rn.filter(p=>p.id!==u.dataset.adel),Le("Deleted."),Ea()}))}async function Mi(){let e=Q("#teacherspanel");if(!e)return;let t=await he.listTeachers().catch(()=>[]);e.innerHTML=`<h2>Teachers</h2>
    <p class="small muted">A teacher signs in with their school email and sees the Class tab of the courses checked here. Adding a teacher makes their sign-in and emails them a link to choose a password. You (GitHub @jd12) see every course.</p>
    <div class="tablewrap"><table><tbody>${t.map(n=>`<tr><td><b>${$(n.name)}</b><br><span class="small muted">${$(n.id)}</span></td><td class="small">${(n.courses||[]).map(s=>$(ws(s)?.short||s)).join(", ")}</td>
      <td class="num"><button class="btn ghost small" data-treset="${$(n.id)}">Send reset link</button><button class="btn ghost small" data-tdel="${$(n.id)}">Remove</button></td></tr>`).join("")||'<tr><td class="muted">No other teachers yet.</td></tr>'}</tbody></table></div>
    <form class="stack" id="addteacher"><b>Add a teacher</b>
      <div class="row"><input type="text" id="tname" placeholder="Name" required><input type="email" id="temail" placeholder="school email" required></div>
      <div class="row">${Vt.map(n=>`<label class="small"><input type="checkbox" value="${n.id}"> ${$(n.short)}</label>`).join("")}</div>
      <div class="row"><button class="btn primary" type="submit">Add teacher</button><span class="small muted" id="tmsg"></span></div></form>`,Oe("[data-treset]",e).forEach(n=>n.addEventListener("click",async()=>{await he.sendReset(n.dataset.treset),Le(`Reset link sent to ${n.dataset.treset}.`)})),Oe("[data-tdel]",e).forEach(n=>n.addEventListener("click",async()=>{if(!n.dataset.sure){n.dataset.sure="1",n.textContent="Remove for good";return}await he.deleteTeacher(n.dataset.tdel),Mi()})),Q("#addteacher",e).addEventListener("submit",async n=>{n.preventDefault();let s=Q("#temail",e).value.trim().toLowerCase(),a=Q("#tname",e).value.trim(),r=Oe("input[type=checkbox]:checked",e).map(o=>o.value);if(!r.length){Q("#tmsg",e).textContent="Check at least one course.";return}Q("#tmsg",e).textContent="Adding...";try{let o=await he.createLogin(s,sh()+sh());await he.saveTeacher(s,{name:a,courses:r}),await he.sendReset(s),Le(o==="created"?`Added. ${s} was emailed a link to choose a password.`:`Added. ${s} already had a sign-in; a reset link was emailed too.`),Mi()}catch(o){Q("#tmsg",e).textContent="Not added: "+(o.code||o.message)}})}async function Zp(){ke.className="wide",ke.innerHTML='<p class="muted">Loading...</p>';let e=(await he.listStudents(ce.id)).filter(r=>r.email||r.ghId),t=await he.loadProgressMany(e.filter(r=>!r.ghId).map(r=>r.id)),n=[];for(let r of e.sort(Lr)){if(r.ghId){n.push({...r,github:!0});continue}t[r.id]?.pwSet||n.push({...r,password:rs})}let s=location.origin+location.pathname,a=n.filter(r=>r.github).length;ke.innerHTML=`<div class="row noprint"><a class="btn" href="#teacher">Back to the Class tab</a><button class="btn primary" id="printcards">Print</button><span class="small muted">${n.length-a} students have not chosen their own password yet${a?`; ${a} sign in with GitHub`:""}.</span></div>
    <div class="cards">${n.map(r=>`<div class="logincard"><b>${$(r.name)}</b><span>${$(ce.name)}</span><span>Go to <span class="mono">${$(s)}</span></span>
      ${r.github?`<span><b>Sign in with GitHub</b>${r.login?`, as <span class="mono">@${$(r.login)}</span>`:""}.</span><span class="small">Use the GitHub button, not the email form. Your progress is the same in every course.</span>`:`<span>Email: <span class="mono">${$(r.email)}</span></span><span>First password: <span class="mono">${$(r.password)}</span></span><span class="small">You choose your own password the first time you sign in.</span>`}</div>`).join("")}</div>`,Q("#printcards").addEventListener("click",()=>window.print())}async function em(e){ke.className="wide",ke.innerHTML='<p class="muted">Loading...</p>';let n=(await he.listStudents(ce.id).catch(()=>[])).find(x=>x.id===e);if(!n){ke.innerHTML=`<section class="panel"><p>That student is not on the ${$(ce.short)} roster.</p><a class="btn" href="#teacher">Back to the class</a></section>`;return}let s=(await he.loadProgressMany([e]))[e],a=s?.decks?.[P.id]||{cards:{},mocks:[]},r=a.cards||{},o=Object.fromEntries(Or().map(x=>[x.id,x])),i=x=>P.forms?.find(T=>T.id===x)?.name||P.mock?.name||"Mock",h=x=>new Date(x).toLocaleString("en-US",{weekday:"short",month:"numeric",day:"numeric",hour:"numeric",minute:"2-digit"}),l=Object.values(r).reduce((x,T)=>x+(T.n||0),0),u=Object.values(r).reduce((x,T)=>x+(T.c||0),0),p=x=>x.type==="fr"?1:x.type==="wr"?4:$t(x),c=(x,{choice:T,score:y,latest:_})=>{let B=r[x.id];if(kn(x)){let D=T===x.answer;return`<div class="feedback ${D?"ok":"no"}"><span class="verdict">${T==null?"Answer not recorded.":T<0?"Left blank.":`${D?"Right":"Wrong"}: ${zn(x.choices[T])}`}</span></div>${D?"":`<p class="small"><b>Answer:</b> ${zn(x.choices[x.answer])}</p>`}`}if(x.type==="output"||x.type==="trace")return`<div class="feedback ${B?.last===1?"ok":"no"}"><span class="verdict">${B?.last===1?"Right":"Wrong"}</span></div>${B?.typed?`<pre class="log">${$(B.typed)}</pre>`:""}`;let z=_!==!1&&B?.wr?B.wr.text:null,q=y??B?.wr?.score;return`<div class="feedback ${q===p(x)?"ok":q?"part":"no"}"><span class="verdict">Self-scored ${q??"?"} / ${p(x)}</span></div>${z!==null?`<div class="your">${$(z||"(blank)")}</div>`:'<p class="small muted">The written answer kept is from their latest attempt.</p>'}`},f=(x,T,y)=>`<div class="stuq"><p><b>${T+1}.</b> <span class="chip">${$(ea(x.type))}</span>${x.topic?`<span class="chip">${$(x.topic)}</span>`:""} ${gt(zi(x))}</p>${c(x,y)}</div>`,g=[...a.mocks||[]].sort((x,T)=>T.ts-x.ts),b=P.skills.map(x=>({sk:x,list:P.items.filter(T=>T.skill===x.id&&r[T.id]?.n)})).filter(x=>x.list.length);ke.innerHTML=`<p><a href="#teacher">&larr; ${$(ce.period||ce.short)} class</a></p>
    <section class="hero"><span class="eyebrow">${$(ce.name)}</span><h1>${$(n.name||n.login)}</h1>
      <p class="muted">${$(n.email||"")}${n.login?` \xB7 GitHub @${$(n.login)}`:""} \xB7 ${s?"last active "+Ts(s.lastActive):"not signed in yet"} \xB7 ${l} answers${l?`, ${Ot(u/l)}% right`:""} \xB7 ${Cs(r).length} to redo</p></section>
    ${_p(s,ce.id)}
    <section class="panel"><h2>Quizzes and tests</h2>
      ${g.length?g.map((x,T)=>`<details class="stuattempt" data-k="${T}"><summary><b>${$(i(x.form))}</b> <span class="small muted">\xB7 ${$(h(x.ts))}${x.minutes?` \xB7 ${x.minutes} min`:""}</span> <span class="chip ${x.score>=x.total*.8?"good":x.score>=x.total*.5?"warn":"bad"}">${x.score} / ${x.total}</span></summary><div class="stack"></div></details>`).join(""):'<p class="muted">None taken yet.</p>'}
    </section>
    <section class="panel"><h2>Review</h2>
      ${b.length?b.map(({sk:x,list:T})=>{let y=T.reduce((B,z)=>B+r[z.id].n,0),_=T.reduce((B,z)=>B+r[z.id].c,0);return`<details class="stuskill" data-skill="${$(x.id)}"><summary><b>${$(x.name)}</b> <span class="small muted">\xB7 ${T.length} question${T.length===1?"":"s"}, ${y} answer${y===1?"":"s"}, ${Ot(_/y)}% right</span></summary><div class="stack"></div></details>`}).join(""):'<p class="muted">No review yet.</p>'}
    </section>`,Oe("details.stuattempt").forEach(x=>x.addEventListener("toggle",()=>{let T=Q(".stack",x);if(!x.open||T.innerHTML)return;let y=g[+x.dataset.k],_=y===g.find(z=>z.form===y.form),B=y.items?.length?y.items:(P.forms?.find(z=>z.id===y.form)?.items||[]).map(z=>z.id);T.innerHTML=B.map((z,q)=>{let D=o[z];if(!D)return"";let N=y.resp?.[z];return f(D,q,kn(D)?{choice:N!==void 0?N:_?r[z]?.pick:void 0}:{score:N,latest:_})}).join("")||'<p class="muted">The questions of this attempt were not recorded.</p>'})),Oe("details.stuskill").forEach(x=>x.addEventListener("toggle",()=>{let T=Q(".stack",x);if(!x.open||T.innerHTML)return;let y=b.find(_=>_.sk.id===x.dataset.skill).list.sort((_,B)=>r[B.id].ts-r[_.id].ts);T.innerHTML=y.map((_,B)=>{let z=r[_.id];return`${f(_,B,kn(_)?{choice:z.last===1?_.answer:z.pick}:{})}<p class="small muted">Seen ${z.n} time${z.n===1?"":"s"}, last ${Ts(z.ts)}.</p>`}).join("")}))}async function ks(){ke.className="wide",ke.innerHTML='<p class="muted">Loading the class...</p>';let e,t,n,s={};try{Si()&&await Xp(),[e,t]=await Promise.all([he.listStudents(ce.id),he.listRequests()]),n=await he.loadProgressMany(e.map(y=>y.id))}catch(y){ke.innerHTML=`<section class="panel"><h1>Could not load the class</h1><p>${$(y.message)}</p><p class="muted">Check that the rules in firestore.rules are published, and that your account is a teacher of this course.</p></section>`;return}let a=e.map(y=>({...y,user:n[y.id]})).sort(Lr),r=y=>{let _=y?.decks?.[P.id];if(!_)return null;let B=Object.values(_.cards||{}),z=B.reduce((D,N)=>D+(N.n||0),0),q=B.reduce((D,N)=>D+(N.c||0),0);return{n:z,acc:z?q/z:0,sm:Ao(P,_.cards||{}),mocks:_.mocks||[],cards:_.cards||{}}};a.forEach(y=>{y.s=r(y.user)});let o=P.skills.filter(y=>P.items.some(_=>_.skill===y.id)),i=new Set(a.flatMap(y=>(y.s?.mocks||[]).map(_=>_.form))),h=y=>y.col||y.group||y.name,l=[...new Set((P.forms||[]).map(h))],u=(P.forms||[]).length>6?l.map(y=>{let _=P.forms.filter(B=>h(B)===y);return{label:y.replace(/^Quiz (\d+).*/,"Q$1").replace(/^Unit (\w+) Test.*/,"U$1").replace(/^Unit (\d+): .*/,"U$1 test").replace(/^Unit (\d+) topic quizzes$/,"U$1 quiz").replace(/^Unit 4A Checkpoint/,"4A").replace(/^AP Practice Section/,"PS").replace(/^AP Practice Exam/,"AP").replace(/^Midterm/,"Mid").replace(/^Semester 1 Final practice.*/,"Final"),title:y+": best percent on any practice form",ids:_.map(B=>B.id),fmt:B=>Ot(Math.max(...B.map(z=>z.score/(z.total||1))))+"%"}}).filter(y=>y.ids.some(_=>i.has(_))):(P.forms||[]).map(y=>({label:y.short||y.name.replace(/^Mock (Test|Quiz) /,"Mock "),title:`${y.name}: best score of ${y.total??P.mock.total}`,ids:[y.id],fmt:_=>Math.max(..._.map(B=>B.score))})),p=a.filter(y=>y.user?.lastActive>Date.now()-7*864e5).length,c=a.reduce((y,_)=>y+(_.s?.n||0),0),f=a.reduce((y,_)=>y+(_.s?_.s.acc*_.s.n:0),0),g=a.flatMap(y=>y.s?.mocks||[]),b=(P.forms||[]).flatMap(y=>y.items.map(_=>({..._,form:y.name}))).filter(y=>a.some(_=>_.s?.cards?.[y.id]?.n)),x=[...P.items,...b].map(y=>{let _=0,B=0,z=0,q=0,D={},N=[];for(let oe of a){let L=oe.s?.cards?.[y.id];if(L?.n){q++,_+=L.n,B+=L.c,L.last===0&&z++;for(let[ee,ie]of Object.entries(L.wrong||{}))D[ee]=(D[ee]||0)+ie;L.wr&&N.push({who:oe.name||oe.login,...L.wr})}}let ne=Object.entries(D).filter(([oe])=>oe!=="-1").sort((oe,L)=>L[1]-oe[1])[0];return{it:y,n:_,c:B,acc:_?B/_:null,missedLast:z,students:q,top:ne,wrs:N}}).sort((y,_)=>(y.acc??2)-(_.acc??2)),T=y=>y==null?'<span class="heat hx">no data</span>':`<span class="heat ${y<.5?"h0":y<.8?"h1":"h2"}">${Ot(y)}%</span>`;ke.innerHTML=`
  <section class="hero"><span class="eyebrow">Class view \xB7 ${$(ce.name)} \xB7 ${$(P.title)}</span><h1>${$(ce.period||ce.name)}</h1>${_r()?`<p class="countdown">${$(_r())}</p>`:""}</section>
  <section class="kpis">
    <div class="kpi"><b>${a.filter(y=>!y.off).length}</b><span class="small muted">on the roster</span></div>
    <div class="kpi"><b>${p}</b><span class="small muted">active in the last 7 days</span></div>
    <div class="kpi"><b>${bn(a.reduce((y,_)=>y+yn(_.user,Js(6),ce.id),0))}</b><span class="small muted">on the site in the last 7 days, the whole class</span></div>
    <div class="kpi"><b>${c}</b><span class="small muted">answers</span></div>
    <div class="kpi"><b>${c?Ot(f/c)+"%":"\u2013"}</b><span class="small muted">right, all answers</span></div>
    ${P.mock?`<div class="kpi"><b>${g.length}</b><span class="small muted">${$(P.mock.name.toLowerCase())}s taken${g.length?`, mean ${Ot(g.reduce((y,_)=>y+_.score/(_.total||P.mock.total),0)/g.length)}%`:""}</span></div>`:""}
  </section>
  ${t.length?`<section class="panel"><h2>Waiting to be added</h2><p class="small muted">These accounts signed in and are not on any roster. <b>Add</b> puts them in ${$(ce.short)}.</p>
    <div class="tablewrap"><table><tbody>${t.map(y=>`<tr><td><b>@${$(y.login)}</b> <span class="muted small">${$(y.name)} \xB7 GitHub ${$(y.ghId)} \xB7 ${Ts(y.ts)}</span></td>
      <td class="num"><input type="text" id="nm-${$(y.ghId)}" placeholder="Name on the roster" value="${$(y.name)}" style="max-width:220px"> <button class="btn primary" data-approve="${$(y.ghId)}" data-login="${$(y.login)}">Add</button> <button class="btn ghost" data-dismiss="${$(y.ghId)}">Dismiss</button></td></tr>`).join("")}</tbody></table></div></section>`:""}
  <section class="panel">
    <div class="row spread"><h2>Students</h2><button class="btn" id="csv">Download CSV</button></div>
    <div class="tablewrap"><table>
      <thead><tr><th>Student</th><th>Last active</th><th class="num" title="Active time in this course in the last 7 days (idle time not counted)">Time, 7 days</th><th class="num">Answers</th><th class="num">Right</th><th class="num" title="Questions answered wrong the last time, review and mocks">To redo</th>${P.forms?u.map(y=>`<th class="num" title="${$(y.title)}">${$(y.label)}</th>`).join(""):'<th class="num">Mock best</th><th class="num">Mock last</th>'}${ce.book?'<th class="num" title="Book sections with every activity done">Book</th>':""}${o.map(y=>`<th title="${$(y.name)}">${$(y.short||y.from)}</th>`).join("")}</tr></thead>
      <tbody>${a.map(y=>`<tr>
        <td><a href="#student-${encodeURIComponent(y.id)}"><b>${$(y.name||y.login)}</b></a><br><span class="small muted">${$(y.email||(y.login?"@"+y.login:""))}</span></td>
        <td class="small">${y.user?Ts(y.user.lastActive):"not signed in yet"}</td>
        <td class="num" style="white-space:nowrap" title="${y.user?`All time in this course: ${bn(yn(y.user,"",ce.id))}`:""}">${y.user?.time?bn(yn(y.user,Js(6),ce.id)):"\u2013"}</td>
        <td class="num">${y.s?.n||0}</td>
        <td class="num">${y.s?.n?Ot(y.s.acc)+"%":"\u2013"}</td>
        <td class="num">${y.s?Cs(y.s.cards).length:"\u2013"}</td>
        ${P.forms?u.map(_=>{let B=(y.s?.mocks||[]).filter(z=>_.ids.includes(z.form));return`<td class="num" title="${B.length} taken">${B.length?_.fmt(B):"\u2013"}</td>`}).join(""):`<td class="num">${y.s?.mocks.length?Math.max(...y.s.mocks.map(_=>_.score)):"\u2013"}</td>
        <td class="num">${y.s?.mocks.length?y.s.mocks[y.s.mocks.length-1].score:"\u2013"}</td>`}
        ${o.map(_=>`<td>${y.s&&y.s.sm[_.id].seen?T(y.s.sm[_.id].value):'<span class="heat hx">\u2013</span>'}</td>`).join("")}
      </tr>`).join("")}</tbody></table></div>
    <p class="small muted">Skill cells are mastery: 100% means every item in the skill was answered right three times in a row, spaced over days. A dash means the student has not tried that skill.</p>
  </section>
  <section class="panel">
    <h2>Items, hardest first</h2>
    <p class="small muted">Right is the share of all attempts. Missed last is how many students got it wrong the last time they saw it. Open a row for the item, the wrong answer picked most, and the written responses.${x.some(y=>!y.n)?` ${x.filter(y=>!y.n).length} items nobody has tried yet are not listed.`:""}</p>
    <div class="stack">${x.filter(y=>y.n).map(({it:y,n:_,acc:B,missedLast:z,students:q,top:D,wrs:N})=>`<details>
      <summary><span class="row" style="display:inline-flex">${T(B)} <span class="mono small">${$(y.id)}</span>${y.form?` <span class="chip">${$(y.form)}</span>`:""} <span>${$(St(y.skill))} \xB7 ${$(ea(y.type))}${y.type==="fr"?` \xB7 ${$(y.set&&(P.sets[y.set]?.short||P.sets[y.set]?.name)||"")} ${$(y.part)} (${$(y.sub)})`:""}</span> <span class="small muted">${q} students \xB7 ${_} attempts${z?` \xB7 missed last: ${z}`:""}</span></span></summary>
      <div class="stack panel">
        ${y.type==="essay"?`<div class="prompt">${$(y.prompt)}</div>`:y.type==="code"?`<h3 class="ctitle">${$(y.title)}</h3><div class="md"><p>${ta(y.prompt)}</p></div>`:y.type==="wr"?`${bt(y.listII,Pr(y,1))}<div class="prompt">${$(y.prompt)}</div>`:y.type==="fr"?`${qi(y)}<p class="small"><b>Earns the point:</b> ${$(y.earns)}</p>`:y.type==="frq"?`${y.set?on(P.sets[y.set],!1):""}${Pi(y)}`:`${y.stem?`<p>${Ze(y.stem)}</p>`:""}${y.code?bt(y.code):""}${y.log?`<pre class="log">${$(y.log)}</pre>`:""}<p><b>${Ze(y.question)}</b></p>`}
        ${kn(y)?`<p><b>Answer:</b> ${zn(y.choices[y.answer])}</p>${D?`<p><b>Wrong answer picked most</b> (${D[1]} times): ${zn(y.choices[D[0]])}<br><span class="small muted">${Ze(y.why[D[0]])}</span></p>`:""}`:""}
        ${y.type==="output"?`<p><b>Answer:</b></p><pre class="code"><code>${$(y.answer)}</code></pre>`:""}
        ${N.length?`<b>Latest written responses</b>${N.sort((ne,oe)=>oe.ts-ne.ts).map(ne=>`<div class="stack"><span class="small"><b>${$(ne.who)}</b> \xB7 self-scored ${ne.score} / ${y.type==="fr"?1:y.type==="code"||y.type==="essay"||y.type==="frq"?$t(y):4}${y.type==="fr"?"":` (${(ne.levels||[]).join(" + ")})`} \xB7 ${Ts(ne.ts)}</span><div class="your">${$(ne.text||"(blank)")}</div></div>`).join("")}`:""}
      </div></details>`).join("")}</div>
  </section>
  <section class="panel">
    <h2>Roster: ${$(ce.name)}</h2>
    <p class="small muted">Paste one student per line: <code>Name, school email</code>, with a GitHub username after it for a course that signs in with GitHub. Name is what the student goes by in class; it is the only name the site shows. A student already on another course keeps that course and gets this one too.${ce.passwords?" A new school email gets a sign-in with a first password you can print; the student chooses their own the first time.":""}</p>
    <label for="rosterin" class="small muted">Students to add</label>
    <textarea id="rosterin" rows="5" class="out" placeholder="Alex Rivera, alex.rivera@${Gt.demoDomain}, alexrivera-gh"></textarea>
    <div class="row"><button class="btn primary" id="addroster">Add to roster</button>${ce.passwords?'<a class="btn" href="#cards">Print sign-in cards</a>':""}<span class="small muted" id="rostermsg"></span></div>
    <details ${e.length<40?"open":""}><summary>${e.length} on the roster</summary><div class="stack"><div class="tablewrap"><table class="rostertable"><thead><tr><th>Name</th><th>School email</th><th>GitHub</th>${ce.passwords?"<th>Password</th>":""}<th></th></tr></thead><tbody>${a.map(y=>`<tr>
      <td><input type="text" value="${$(y.name)}" data-name="${$(y.id)}" aria-label="Name in class"></td>
      <td class="small">${$(y.email)||'<span class="muted">none yet</span>'}</td>
      <td class="small"><input type="text" class="mono" value="${y.login?"@"+$(y.login):y.ghId?$(y.ghId):""}" data-gh="${$(y.id)}" placeholder="@username" aria-label="GitHub username"></td>
      ${ce.passwords?`<td class="small">${y.ghId?"GitHub":y.email?y.user?.pwSet?"chosen":`first: <span class="mono">${$(rs)}</span>`:""}</td>`:""}
      <td class="num">${y.email&&ce.passwords?`<button class="btn ghost small" data-reset="${$(y.email)}">Send reset link</button>`:""}<button class="btn ghost small" data-remove="${$(y.id)}">Remove</button></td></tr>`).join("")}</tbody></table></div>
      <p class="small muted">Edit a name and press Enter to save it. Type a GitHub username and press Enter, and that student signs in with GitHub from then on (their email sign-in still works).${ce.passwords?" Send reset link emails the student a link to choose a new password.":""} Remove takes the student off ${$(ce.short)} only.</p></div></details>
  </section>
  <section class="panel" id="exampanel"></section>
  <section class="panel" id="assesspanel"></section>
  ${Si()?'<section class="panel" id="teacherspanel"><h2>Teachers</h2><p class="muted">Loading...</p></section>':""}`,Oe("[data-name]").forEach(y=>y.addEventListener("keydown",async _=>{if(_.key!=="Enter")return;let B=e.find(q=>q.id===y.dataset.name),z=y.value.trim();z&&(await he.saveStudent(B.id,Ks({...B,name:z})),Le("Saved."),y.blur())})),Oe("[data-gh]").forEach(y=>y.addEventListener("keydown",async _=>{if(_.key!=="Enter")return;let B=e.find(N=>N.id===y.dataset.gh),z=y.value.trim().replace(/^@/,"");if(!z)return await he.saveStudent(B.id,Ks({...B,ghId:"",login:""})),Le("GitHub removed."),ks();let q;try{let N=await fetch(`https://api.github.com/users/${encodeURIComponent(z)}`);if(!N.ok)throw new Error(N.status);q=await N.json()}catch{Le(`No GitHub account named @${z}.`);return}let D=await he.findStudent({ghId:String(q.id)});if(D&&D.id!==B.id){Le(`@${q.login} is already on file for ${D.name}.`);return}await he.saveStudent(B.id,Ks({...B,ghId:String(q.id),login:q.login})),Le(`${B.name} signs in with GitHub as @${q.login} from now on.`),ks()})),Oe("[data-reset]").forEach(y=>y.addEventListener("click",async()=>{try{await he.sendReset(y.dataset.reset),Le(`Reset link sent to ${y.dataset.reset}.`)}catch(_){Le("Not sent: "+(_.code||_.message))}})),Oe("[data-approve]").forEach(y=>y.addEventListener("click",async()=>{let _=y.dataset.approve;await ah([{ghId:_,login:y.dataset.login,name:Q(`#nm-${CSS.escape(_)}`).value.trim()||y.dataset.login,email:""}],ce),await he.removeRequest(_),Le("Added."),ks()})),Oe("[data-dismiss]").forEach(y=>y.addEventListener("click",async()=>{await he.removeRequest(y.dataset.dismiss),ks()})),Oe("[data-remove]").forEach(y=>y.addEventListener("click",async()=>{if(y.dataset.sure){let _=e.find(z=>z.id===y.dataset.remove),B=(_.courses||[]).filter(z=>z!==ce.id);B.length?await he.saveStudent(_.id,Ks({..._,courses:B})):await he.deleteStudent(_.id),Le(`Removed from ${ce.short}.`),ks()}else y.dataset.sure="1",y.textContent="Remove for good"})),Q("#addroster").addEventListener("click",async()=>{let y=Q("#rostermsg"),_=Q("#rosterin").value.split(`
`).map(Jp).filter(Boolean),B=[],z=[];for(let D of _){if(D.login&&!D.ghId){y.textContent=`Looking up @${D.login}...`;try{let N=await fetch(`https://api.github.com/users/${encodeURIComponent(D.login)}`);if(!N.ok)throw new Error(N.status);let ne=await N.json();D.ghId=String(ne.id),D.login=ne.login}catch{B.push("@"+D.login);continue}}if(!D.email&&!D.ghId){B.push(D.name);continue}z.push(D)}y.textContent="Adding...";let q;try{q=await ah(z,ce,D=>{y.textContent=D})}catch(D){y.textContent="",Le("Stopped: "+(D.code||D.message));return}y.textContent="",Le(`Added ${q.added}.${q.logins?` ${q.logins} new sign-ins with first passwords.`:""}${B.length?` Not added: ${B.join(", ")}.`:""}`),B.length||ks()}),vn.renderExamPanel(),Ea(),Si()&&Mi(),Q("#csv").addEventListener("click",()=>{let y=["name","login","last_active","minutes_7_days","minutes_all_time","answers","right_pct","mock_best","mock_last","to_redo",...(P.forms||[]).map(q=>q.id+"_best"),...P.skills.map(q=>q.id)],_=a.map(q=>[q.name||"",q.login||"",q.user?.lastActive?new Date(q.user.lastActive).toISOString():"",Math.round(yn(q.user,Js(6),ce.id)/60),Math.round(yn(q.user,"",ce.id)/60),q.s?.n||0,q.s?.n?Ot(q.s.acc):"",q.s?.mocks.length?Math.max(...q.s.mocks.map(D=>D.score)):"",q.s?.mocks.length?q.s.mocks[q.s.mocks.length-1].score:"",q.s?Cs(q.s.cards).length:"",...(P.forms||[]).map(D=>{let N=(q.s?.mocks||[]).filter(ne=>ne.form===D.id);return N.length?Math.max(...N.map(ne=>ne.score)):""}),...P.skills.map(D=>q.s&&q.s.sm[D.id].seen?Ot(q.s.sm[D.id].value):"")]),B=[y,..._].map(q=>q.map(D=>`"${String(D).replace(/"/g,'""')}"`).join(",")).join(`
`),z=document.createElement("a");z.href=URL.createObjectURL(new Blob([B],{type:"text/csv"})),z.download=`${P.id}-class-${new Date().toISOString().slice(0,10)}.csv`,z.click()})}async function Ii(e){e.lazy&&(await sc(e),qo([e]),wa([e],rn))}async function ln(){qe&&P.lazy&&(ke.innerHTML=`<p class="muted">Loading ${$(ce.short)}...</p>`,await Ii(P)),tm()}function tm(){if(Vs(),Ut(!!Ne&&!Rt()&&/^#(quest|project|work|lesson-(?!1$|16$|29$))/.test(location.hash),Le),(!location.hash.startsWith("#work-")||location.hash.startsWith("#work-list")||location.hash.startsWith("#work-of-"))&&vo(),location.hash==="#setup"&&(!qe||!qr()))return lo(ke);if(!qe)return Ep();if(!qr())return Mp();if(qe.provider==="password"&&Ne&&!Nt&&!Xe?.pwSet)return Ip();let e=location.hash.slice(1)||"home";if(!vn.taking()){if(vn.leave(),e.startsWith("exam-"))return vn.renderExam(decodeURIComponent(e.slice(5)));if(e.startsWith("exammon-")&&Rt())return vn.renderMonitor(decodeURIComponent(e.slice(8)));if(e==="account")return Dp();if(e==="work-list"&&Rt())return ha(ke,Ti);if(e.startsWith("work-of-")&&Rt())return Ja(ke,decodeURIComponent(e.slice(8)),Ti);if(e.startsWith("work-")&&!e.startsWith("work-of-")&&e!=="work-list"){let t=/^work-q\d+$/.test(e)?"quests":/^work-a\d\dt?$/.test(e)?"lessons":"projects",n=ce[t]?ce:Nn().find(s=>s[t]);if(!n){location.hash="home";return}return n!==ce&&($s(n.id),Vs()),document.documentElement.style.setProperty("--wk-top",Q("#bar").offsetHeight+(Q("#demoband").hidden?0:Q("#demoband").offsetHeight)+"px"),ko(ke,e.slice(5),Ti)}if(e==="cards"&&Rt())return Zp();if(clearInterval(Ce.clock),/^(misses|review|questions)$/.test(e)&&!Ia()){location.hash="home";return}if(e==="misses")return Rp();if(e==="review")return(!Ce.session||Ce.session.i>=Ce.session.queue.length)&&(Ce.session=null),ja();if(e==="mock"&&!P.mock){location.hash="home";return}if(e==="mock"){if(Ce.mock&&Ce.mock.phase==="done"&&(Ce.mock=null),Ce.startForm){let t=Ce.startForm;return Ce.startForm=null,Hi(t)}return Ss()}if(e==="teacher"&&Rt())return ks();if(e.startsWith("student-")&&Rt())return em(decodeURIComponent(e.slice(8)));if(e==="questions"&&hh())return Qp();if((e==="projects"||e.startsWith("project-"))&&!ce.projects){let t=Nn().find(n=>n.projects);if(!t){location.hash="home";return}if($s(t.id),Vs(),P.lazy)return ln()}if((e==="quests"||e==="setup"&&!ce.projects||e.startsWith("quest-"))&&!ce.quests){let t=Nn().find(n=>n.quests);if(!t){location.hash="home";return}if($s(t.id),Vs(),P.lazy)return ln()}if(e==="lessons"||e.startsWith("lesson-")){if(!ce.lessons){let t=Nn().find(n=>n.lessons);if(!t){location.hash="home";return}if($s(t.id),Vs(),P.lazy)return ln()}return On=null,e==="lessons"?Pl(ke,Xd):ho(ke,+e.slice(7),Xd)}return ce.projects&&e==="projects"?Hd(ke,Jd):ce.projects&&/^project-\d+$/.test(e)?Wd(ke,+e.slice(8),Jd):e==="quests"?(On=null,Al(ke,Qs)):/^quest-\d+$/.test(e)?Ua(ke,+e.slice(6),Qs):e==="setup"?lo(ke):Pp()}}window.addEventListener("hashchange",()=>{window.scrollTo(0,0),ln()});var Ah=null;async function Wi(e){if(qe=e,!e)return Xe=null,Ne=null,Nt=null,ln();let t=(async()=>{if(!e.login&&e.ghId)try{let a=await fetch(`https://api.github.com/user/${e.ghId}`);a.ok&&(e.login=(await a.json()).login)}catch{}if({teacher:Nt,student:Ne}=await he.whoIs(e).catch(()=>({teacher:null,student:null})),!Ne&&!Nt)return e.provider==="github"&&await he.requestAccess(e),ln();if(rn=await he.listEdits().catch(()=>[]),Rn=await he.listAssessments().catch(()=>[]),await vn.load(),wa(Zs,rn),Xe=await he.loadProgress(As()).catch(()=>null),!Xe&&Ne&&e.provider==="github"){let a=await he.loadOldUser(e.uid);a&&(Xe={firstSeen:a.firstSeen||Date.now(),decks:a.decks||{}})}let n=Date.now();Xe||(Xe={firstSeen:n,decks:{}}),Xe.lastActive=n,Ne&&e.ghId&&!Ne.login&&e.login&&(Ne.login=e.login),await he.saveProgress(As(),Xe).catch(a=>console.error(a)),Ne&&!Nt&&Tp();let s=null;try{s=localStorage.getItem("cs-review-course")}catch{}$s(xs.get("course")||s||Nn()[0]?.id,!1),ln()})();Ah=t,await t}function nm(e,t){let n=7,s=()=>(n=n*16807%2147483647)/2147483647,a={index:.85,parallel:.7,byhand:.72,forloop:.65,listloop:.55,"wr-nolist":.45,"wr-logic":.6,controls:.5,risk:.55,"fr-risk":.5,"fr-control":.4,"fr-log":.55},r=0;for(let o of Vt){let i=o.decks[0];if(i.lazy)continue;let h=7;for(let l=0;l<h;l++,r++){let u=`Example ${o.short} Student ${"ABCDEFG"[l]}`,p=String(2e6+r),c="demo-ex-"+r,f=.75+(s()-.5)*.5,g=`example.${o.id}${l+1}@${Gt.demoDomain}`,b=g;if(e.students[b]={name:u,email:g,ghId:o.passwords?"":p,login:o.passwords?"":`example-${o.id}-${l+1}`,courses:[o.id]},o.passwords&&(e.accounts[g]={password:rs}),l===h-1)continue;let x={},T=Date.now()-3*864e5,y=Math.max(1,Math.ceil(i.items.length/200));for(let q of i.items.filter((D,N)=>N%y===0)){if(s()<.3)continue;let D=Fs(),N=1+Math.floor(s()*3);for(let ne=0;ne<N;ne++){T+=10*6e4;let oe=s()<(a[q.skill]??.7)*f+.1;if(q.type==="wr"){let L=oe?s()<.5?4:3:Math.floor(s()*3);D=Mn(D,L===4?1:L>=2?.5:0,T,{wr:{text:"(example answer)",score:L,levels:[Math.min(2,Math.ceil(L/2)),Math.floor(L/2)],ts:T}})}else if(q.type==="essay"){let L=$t(q),ee=oe?L-Math.floor(s()*3):Math.floor(s()*3);D=Mn(D,ee===L?1:ee*2>=L?.5:0,T,{wr:{text:"(example essay)",score:ee,levels:q.rows.map(()=>0),ts:T}})}else if(q.type==="code"||q.type==="frq"){let L=q.rows.length,ee=oe?L-Math.floor(s()*2):Math.floor(s()*4);D=Mn(D,ee===L?1:ee*2>=L?.5:0,T,{wr:{text:"(example code)",score:ee,levels:q.rows.map((ie,Ie)=>Ie<ee?1:0),ts:T}})}else q.type==="fr"?D=Mn(D,oe?1:0,T,{wr:{text:"(example answer)",score:oe?1:0,levels:[oe?1:0],ts:T}}):D=Mn(D,oe?1:0,T,(q.type==="mcq"||q.type==="vocab")&&!oe?{choice:1+Math.floor(s()*3)}:{})}x[q.id]=D}let _=i.forms?[i.forms.find(q=>q.col&&q.date),i.forms.filter(q=>q.date&&!q.col).pop()||i.forms.filter(q=>q.group!=="Practice exams").pop()].filter(Boolean):[null],B=i.mock&&s()<.7?_.map(q=>{let D=q?.total??i.mock.total;return{ts:T,score:Math.round(D*(.45+f*.4)),total:D,a:0,b:0,minutes:21,form:q?q.id:null,items:[]}}):[];e.progress[b]={firstSeen:T-864e5,lastActive:T-Math.floor(s()*4)*864e5,pwSet:s()<.6,decks:{[i.id]:{cards:x,mocks:B}}};let z={days:{},sessions:[]};for(let q=13;q>=0;q--){if(s()<.45)continue;let D=new Date(Date.now()-q*864e5);D.setHours(15+Math.floor(s()*5),Math.floor(s()*60),0,0);let N=60*(5+Math.floor(s()*40)),ne=+D;ne+N*1e3>Date.now()||(z.sessions.push({start:ne,end:ne+N*1e3+6e4*Math.floor(s()*6),s:N,c:o.id}),z.days[Br(ne)]={s:N,c:{[o.id]:N}})}e.progress[b].time=z}}e.requests[2000099]={login:"example-new-account",name:"Example New Account",ts:Date.now()-36e5},e.students[nh]={name:"Demo Student",email:nh,ghId:t.student.ghId,login:t.student.login,courses:Vt.map(o=>o.id)},e.students[Mr]={name:"Demo Email Student",email:Mr,ghId:"",login:"",courses:Vt.map(o=>o.id)},e.accounts[Mr]={password:rs}}(async function(){try{as&&await Promise.all((xs.has("lazy")?Zs.filter(t=>t.id==="csa"):Zs).map(Ii)),he=as?ec({adminGithubIds:Ud,seed:nm}):await Jl(rh,pp,{adminGithubIds:Ud}),vn=Gd({backend:he,view:ke,$:Q,$$:Oe,esc:$,toast:Le,isChoice:kn,rowsMax:$t,keyOrders:xh,mountItem:ji,itemHTML:gh,skillName:St,prose:Ze,codeBlock:bt,choiceText:zn,frExamplesHTML:Oi,modelHTML:Ni,solutionHTML:Bi,scoreFR:Li,scoreWR:Ri,scoreRubric:Ma,byLastName:Lr,courseById:ws,displayName:qa,teacherCourses:_a,deck:()=>P,course:()=>ce,me:()=>Ne,user:()=>qe,async switchTo(t){let n=Nn().find(s=>t.includes(s.id));n&&n!==ce&&($s(n.id),Vs()),await Ii(P)}})}catch(t){ke.innerHTML=`<section class="panel"><h1>The site could not start</h1><p>${$(t.message)}</p></section>`;return}he.onAuth(t=>{Ah&&t&&qe&&t.uid===qe.uid||Wi(t)})})();
