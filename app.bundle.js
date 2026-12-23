import{a as or,b as Ds}from"./bundle/chunk-I5JWGYQ6.js";var O=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),iu=/(#[^\n]*)|([rfbuRFBU]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:[^"\\\n]|\\.)*"?))|([rfbuRFBU]{0,2}'(?:[^'\\\n]|\\.)*'?)|\b(\d[\d_]*(?:\.\d+)?)\b|\b(False|None|True|and|as|assert|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)\b|\b(print|len|range|int|float|str|list|dict|bool|tuple|set|type|input|open|sum|min|max|sorted|enumerate|zip|round|self)\b/g,Wa=e=>/\.py$/.test(e||"")?"python":"java";function qs(e,t){let n=t==="python"?new RegExp(iu.source,"g"):/(\/\/[^\n]*)|(\$?@?"(?:[^"\\\n]|\\.)*"?)|('(?:[^'\\\n]|\\.)*')|\b(\d+(?:\.\d+)?)\b|\b(public|private|protected|class|interface|extends|implements|package|import|final|boolean|super|this|throws|throw|try|catch|instanceof|int|string|bool|void|return|if|else|for|foreach|while|do|break|continue|new|true|false|var|double|char|in|null|const|static)\b|\b(List|Console|Math)\b/g,s="",a=0,o;for(;o=n.exec(e);){s+=O(e.slice(a,o.index));let r=o[1]?"co":o[2]||o[3]?"st":o[4]?"nu":o[5]?"kw":"ty";s+=o[0].split(`
`).map(i=>`<span class="${r}">${O(i)}</span>`).join(`
`),a=n.lastIndex}return s+O(e.slice(a))}var lu=0;function ll(e,{code:t="",label:n="Code",onChange:s=null,minLines:a=3,guard:o=null,watch:r=!1,lang:i="java"}={}){let l="ed"+ ++lu+"-"+Math.random().toString(36).slice(2,6);e.classList.add("ed"),e.innerHTML=`<div class="ed-gutter" aria-hidden="true"></div>
    <div class="ed-main">
      <pre class="ed-hl" aria-hidden="true"><code></code></pre>
      <textarea class="ed-ta" id="${l}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="${O(n)}. Esc, then Tab, to leave the editor."></textarea>
    </div>`;let h=e.querySelector("textarea"),d=e.querySelector(".ed-hl code"),p=e.querySelector(".ed-gutter"),c=e.querySelector(".ed-main"),m={};h.value=t,h.readOnly=r;let g=!1,b=t;if(o){let j=()=>h.value.slice(h.selectionStart,h.selectionEnd);h.addEventListener("copy",N=>{N.preventDefault(),N.stopPropagation(),j()&&(o.clip=j())}),h.addEventListener("cut",N=>{N.preventDefault(),N.stopPropagation(),j()&&!r&&(o.clip=j(),R(""))}),h.addEventListener("paste",N=>{N.preventDefault(),N.stopPropagation();let ne=(N.clipboardData?.getData("text/plain")||"").length;r||(o.clip?R(o.clip):o.blocked("paste",ne))});for(let N of["drop","dragstart"])h.addEventListener(N,ne=>{ne.preventDefault(),N==="drop"&&o.blocked("drop",0)});h.addEventListener("beforeinput",N=>{if(g||!N.inputType)return;let ne=N.inputType==="insertText"||N.inputType==="insertCompositionText"||N.inputType==="insertLineBreak";N.inputType.startsWith("delete")||N.inputType.startsWith("history")||ne&&(N.data||"").length<=2||(N.preventDefault(),o.blocked(N.inputType==="insertReplacementText"?"replace":"outside",(N.data||"").length))})}function x(){if(!o||h.value===b)return!1;let j=h.value.length-b.length;return h.value=b,T(),o.blocked("outside",Math.max(j,0)),!0}function T(){let j=h.value,N=j.split(`
`),ne=Math.max(N.length,a),re=qs(j+(j.endsWith(`
`)?" ":""),i).split(`
`);d.innerHTML=re.map((ee,ie)=>`<span class="ln${m[ie+1]?" "+m[ie+1]:""}">${ee||" "}</span>`).join(`
`);let L="";for(let ee=1;ee<=ne;ee++)L+=`<span class="${m[ee]?m[ee]:""}">${ee}</span>`;p.innerHTML=L,h.rows=ne,h.style.height="auto",h.style.height=Math.max(h.scrollHeight,ne*y()+D())+"px",c.style.height=h.style.height}let y=()=>parseFloat(getComputedStyle(h).lineHeight)||21,D=()=>{let j=getComputedStyle(h);return parseFloat(j.paddingTop)+parseFloat(j.paddingBottom)+2};h.addEventListener("scroll",()=>{d.parentElement.scrollLeft=h.scrollLeft}),h.addEventListener("input",j=>{if(o&&!g&&!j.isTrusted){x();return}b=h.value,m={},T(),s?.(h.value)}),h.addEventListener("keydown",j=>{if(j.key==="Escape"){h.blur();return}if(r)return;let N=h.selectionStart,ne=h.selectionEnd,re=h.value;if(j.key==="Tab"){j.preventDefault();let L=re.lastIndexOf(`
`,N-1)+1;if(j.shiftKey){let ee=re.indexOf(`
`,ne),ie=ee<0?re.length:ee,Ie=re.slice(L,ie).split(`
`).map(De=>De.replace(/^ {1,4}/,"")).join(`
`);q(re.slice(0,L)+Ie+re.slice(ie),L,L+Ie.length)}else if(N!==ne&&re.slice(N,ne).includes(`
`)){let ee=re.indexOf(`
`,ne-1),ie=ee<0?re.length:ee,Ie=re.slice(L,ie).split(`
`).map(De=>"    "+De).join(`
`);q(re.slice(0,L)+Ie+re.slice(ie),L,L+Ie.length)}else R("    ");return}if(j.key==="Enter"&&!j.shiftKey&&!j.metaKey&&!j.ctrlKey){j.preventDefault();let L=re.lastIndexOf(`
`,N-1)+1,ee=re.slice(L,N),ie=/^\s*/.exec(ee)[0];(i==="python"?/:\s*(#.*)?$/.test(ee):/\{\s*$/.test(ee))&&(ie+="    "),R(`
`+ie);return}if(j.key==="Backspace"&&i==="python"&&N===ne&&!j.metaKey&&!j.ctrlKey&&!j.altKey){let L=re.slice(re.lastIndexOf(`
`,N-1)+1,N),ee=L.length%4||4;if(L.length>1&&/^ +$/.test(L)){j.preventDefault(),q(re.slice(0,N-ee)+re.slice(ne),N-ee,N-ee);return}}if(j.key==="}"&&i!=="python"){let L=re.lastIndexOf(`
`,N-1)+1,ee=re.slice(L,N);/^ {4,}$/.test(ee)&&N===ne&&(j.preventDefault(),q(re.slice(0,N-4)+"}"+re.slice(ne),N-3,N-3))}});function R(j){g=!0;try{F(j)}finally{g=!1}}function F(j){let N=h.selectionStart,ne=h.selectionEnd;(!document.execCommand||!(j?document.execCommand("insertText",!1,j):document.execCommand("delete")))&&q(h.value.slice(0,N)+j+h.value.slice(ne),N+j.length,N+j.length)}function q(j,N,ne){h.value=j,b=j,h.setSelectionRange(N,ne),m={},T(),s?.(h.value)}return T(),document.fonts?.ready&&document.fonts.ready.then(T),{get value(){return h.value},checkOutside:x,set value(j){h.value=j,b=j,m={},T()},mark(j,N){m=j?{[j]:N}:{},T()},clearMarks(){m={},T()},focusLine(j){let N=h.value.split(`
`),ne=0;for(let re=0;re<j-1&&re<N.length;re++)ne+=N[re].length+1;h.focus(),h.setSelectionRange(ne,ne+(N[j-1]||"").length)},textarea:h}}function us(e){let t=[],n=String(e).replace(/`([^`]*)`/g,(s,a)=>`${t.push(a)-1}`);return O(n).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g,"$1<em>$2</em>").replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+|#[\w-]+)\)/g,(s,a,o)=>`<a href="${o}"${o.startsWith("#")?"":' target="_blank" rel="noopener"'}>${a}</a>`).replace(/\u0001(\d+)\u0002/g,(s,a)=>`<code>${O(t[a])}</code>`)}function ye(e){let t=[];return String(e??"").replace(/\r\n/g,`
`).split(/```\n?([\s\S]*?)```/g).forEach((a,o)=>{if(o%2){t.push(`<pre class="code ap"><code>${O(a.replace(/\n$/,""))}</code></pre>`);return}for(let r of a.split(/\n{2,}/).map(i=>i.trim()).filter(Boolean)){let i=r.split(`
`);if(/^###\s/.test(i[0])){t.push(`<h4>${us(i[0].replace(/^###\s+/,""))}</h4>`),i.length>1&&t.push(ye(i.slice(1).join(`
`)));continue}if(/^##\s/.test(i[0])){t.push(`<h3>${us(i[0].replace(/^##\s+/,""))}</h3>`),i.length>1&&t.push(ye(i.slice(1).join(`
`)));continue}if(i.length>=2&&i.every(l=>/^\|.*\|$/.test(l.trim()))&&/^\|[\s:|-]+\|$/.test(i[1].trim())){let l=h=>h.trim().slice(1,-1).split("|").map(d=>d.trim());t.push(`<div class="tablewrap"><table class="ctable"><thead><tr>${l(i[0]).map(h=>`<th>${us(h)}</th>`).join("")}</tr></thead><tbody>${i.slice(2).map(h=>`<tr>${l(h).map(d=>`<td>${us(d)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);continue}if(i.every(l=>/^\s*-\s/.test(l))){t.push(`<ul>${i.map(l=>`<li>${us(l.replace(/^\s*-\s+/,""))}</li>`).join("")}</ul>`);continue}if(i.every(l=>/^\s*\d+\.\s/.test(l))){t.push(`<ol>${i.map(l=>`<li>${us(l.replace(/^\s*\d+\.\s+/,""))}</li>`).join("")}</ol>`);continue}t.push(`<p>${i.map(us).join("<br>")}</p>`)}}),t.join("")}var An=[{n:18,title:"Your Monster",date:"2027-01-07",day:"Thu 1/7",meeting:"Anatomy of a class",ced:"3.3",minutes:"15 + 5",file:"src/mine/Monster.java",intro:"The dungeon crawler comes with its own `Monster` class. Now you write yours. When it works, every monster in the game is made from your class as well.",write:"| | what it does |\n|---|---|\n| six `private` instance variables | a name, a health, the most health, an attack, a row and a column |\n| `new Monster(String monsterName, int startHealth, int attackPower, int startRow, int startCol)` | Health starts full: the health and the most health are both `startHealth`. The row comes before the column. |\n| `String getName()` | Returns the name. |\n| `int getHealth()` | Returns the health. |\n| `int getMaxHealth()` | Returns the health it started with. |\n| `int getAttack()` | Returns the attack. |\n| `int getRow()` | Returns the row. |\n| `int getCol()` | Returns the column. |",steps:["Finish the Setup page first. Open your crawler folder in VS Code and run `git status` in the terminal.\n\n*You should see* `On branch classes`.","Open `src/mine/Monster.java`. Delete the `NOT STARTED YET` line. Leave `package mine;` at the top: it keeps your classes apart from the game's.","Inside the braces, declare the six instance variables, each one `private`.","Write the constructor. Copy its header from the table exactly. Give every instance variable a value.","Write the six getters. Each one is a single `return` line.","Run `bash scripts/check.sh Quest18`. Fix the first `FAIL` before the others.","Do Yours, below. Then commit on `classes` and push."],rows:["every instance variable is private",'new Monster("Grub", 4, 2, 3, 5): the name and the attack',"health and the maximum both start at the health given","the row comes first, then the column","two monsters keep their own values"],start:["An instance variable is declared inside the class and outside every method, as in `private int health;`. A variable declared inside the constructor disappears when the constructor ends.","Five values come in and six variables need one. Two of the variables get the same parameter.","If `getRow()` gives back the column, compare the order of the parameters in your header with the one you store in `row`."],stuck:"Breakpoint on the first line of your constructor, F5 (Mac: Fn+F5), **Check one quest**, `Quest18`. Step with F10 (Mac: Fn+F10) and watch `this` fill in, in the Variables pane.",yours:{title:"Its Own Line",body:'Give your monster one more `private String` instance variable: a cry, a weakness, a smell, whatever it has. Give it a value in the constructor (it may use the name, as in `monsterName + " hisses."`) and write a public getter for it with a name of your own, such as `getCry()`.\n\n- The getter has no parameters and returns your String.\n- Every monster gets a value from 1 to 60 characters long, on one line.\n- **In the game:** the first time the leader hits a monster, the monster says your line.',rows:["Yours: a private String of your own, with a getter","Yours: its getter gives 1 to 60 characters for every monster"]},challenge:{title:"The Chest",file:"src/mine/Chest.java",body:"A chest holds some gold and is locked or not.\n\n| | what it does |\n|---|---|\n| `new Chest(int startGold, boolean startLocked)` | A chest with that much gold, locked or not. |\n| `int getGold()` | Returns the gold. |\n| `boolean isLocked()` | Returns whether it is locked. |",rows:["new Chest(40, true): the gold, and locked","two chests keep their own values","every instance variable is private"],hints:["`isLocked` returns a `boolean`, so the instance variable it returns is a `boolean` too.","If making a second chest changes the first chest's gold, look for the word `static`."]},log:["Why is every instance variable `private`, and what could code outside `Monster` do to a monster if `health` were public?","Two monsters are made from one class. Where does each one keep its health, and which row of the table tests that?","When does the line that gives your own String its value run, and what value does it get for a monster named Ogre?"],points:7,yoursPoints:2,unit:3,section:"3"},{n:19,title:"Two Ways to Make a Monster",date:"2027-01-07",day:"Thu 1/7",meeting:"Constructors",ced:"3.4",minutes:"15 + 5",file:"src/mine/Monster.java",intro:"The game makes the monsters for each level. It knows the level, not the health. A second constructor takes the level and works out the rest.",write:"| | what it does |\n|---|---|\n| `new Monster(String monsterName, int level)` | The monster stands at row 0, column 0. Its attack is `1 + level / 2`. Its health is your formula (Yours) and starts full. Its first statement calls the five-value constructor with `this(...)`. |",steps:["In `src/mine/Monster.java`, under your first constructor, write the header `public Monster(String monsterName, int level)`.","Make its first statement `this(...)` with five values: the name, a health, the attack, 0 and 0.","Choose your health formula (Yours, below) and put it in the health's place.","Run `bash scripts/check.sh Quest19`. Then run `bash scripts/check.sh Quest18` too, to see that your first constructor still works.","Commit on `classes` and push."],rows:['new Monster("Bat", 4): the name, row 0 and column 0',"the attack is 1 + level / 2, levels 1 to 10","health starts full at every level","the two-value constructor starts with this(...)"],start:["`this(...)` runs the other constructor. It must be the first statement, and it takes the same five values `new Monster(...)` would.","At level 3 the attack is 2, not 2.5: `level / 2` is integer division.","If health does not start full, look at what your five-value constructor does with its second value."],stuck:"Breakpoint on your `this(` line, F5 (Mac: Fn+F5), **Check one quest**, `Quest19`. F11 (Mac: Fn+F11) steps into the other constructor, and the Variables pane shows the values arriving.",yours:{title:"Your Formula",body:"Health grows with the level. The formula is yours: `4 + level`, `level * 2`, `3 + level + level / 3`, or anything else that keeps to the rules.\n\n- Health is from 2 to 20 at every level from 1 to 10.\n- Health is never lower at a higher level, and level 10 has more than level 1.\n- **In the game:** every Grub, Bat and Ogre is made with your two-value constructor, so your formula decides their health.",rows:["Yours: health stays from 2 to 20 at levels 1 to 10","Yours: health never drops as the level goes up, and level 10 has more than level 1"]},challenge:{title:"Level One",file:"src/mine/Monster.java",body:"A third constructor, for a monster with only a name.\n\n| | what it does |\n|---|---|\n| `new Monster(String monsterName)` | The same monster as `new Monster(monsterName, 1)`. Its first statement is `this(...)`. |",rows:['new Monster("Imp"): the name, the attack of level 1, row 0','the same health as new Monster("Imp", 1)',"it starts with this(...)"],hints:["This constructor hands the work to the two-value one, which hands it to the five-value one.",'If the health differs from `new Monster("Imp", 1)`, the level you pass on is not 1.']},log:['What decides which constructor runs for `new Monster("Bat", 4)`?',"If the rule for the most health changed, how many constructors would you edit, and why?","What health does your formula give at level 7, and what keeps level 10 at 20 or below?"],points:6,yoursPoints:2,unit:3,section:"3"},{n:20,title:"Hurt, Alive, Described",date:null,day:null,meeting:"Accessors, mutators, toString",ced:"3.5",minutes:"15 + 5",file:"src/mine/Monster.java",intro:"Getters read an object. Now write the methods that change one, and one that describes it. From here on, every hit in the game goes through your `takeDamage`.",write:"| | what it does |\n|---|---|\n| `void takeDamage(int amount)` | Lowers the health by `amount`. Health never goes below 0. |\n| `boolean isAlive()` | True while the health is above 0. |\n| `String describe()` | One line about this monster, in your format (Yours). |\n\nThe game calls `describe()`. A `toString()` of your own also works in Java, and the AP subset scan flags it, because the exam never asks for one.",steps:["In `src/mine/Monster.java`, write `takeDamage`.","Write `isAlive`.","Write `describe` in your own format (Yours, below).","Run `bash scripts/check.sh Quest20`, then `Quest18` and `Quest19`.","Play: `bash scripts/play.sh --text`, then type `monsters`. Every monster on the level is listed with your `describe()`.","Commit on `classes` and push."],rows:["takeDamage(3) on 10 health leaves 7, and the maximum stays 10","two hits, 4 then 9, on 10 health leave 0, never below","isAlive: true at 10 and at 1, false at 0","a hit on one monster leaves another alone"],start:["`takeDamage` changes the object and gives nothing back, so its return type is `void`.","Subtract first. Then fix a health that went below 0.","`isAlive` needs no `if`: a comparison is already true or false."],stuck:"Breakpoint inside `takeDamage`, F5 (Mac: Fn+F5), **Check one quest**, `Quest20`. Each stop is one hit: read `amount` and `health` before the line runs.",yours:{title:"Your Description",body:"`describe()` returns one line in your format, such as `Grub 3/4, attack 2` or `Grub (hurt: 3 of 4)`.\n\n- It has the monster's name and its health right now, so it changes after a hit.\n- It is one line of at most 50 characters, and two monsters with different names get different lines.\n- **In the game:** `monsters` lists every monster with your `describe()`. Every hit goes through your `takeDamage`, and a monster falls when your `isAlive` says so.",rows:["Yours: describe() has the name and the health, and changes after a hit","Yours: describe() is one line of at most 50 characters, different for different monsters"]},challenge:{title:"Back from the Brink",file:"src/mine/Monster.java",body:"| | what it does |\n|---|---|\n| `int heal(int amount)` | Raises the health by `amount`, never above the most health. Returns how much the health really went up. |",rows:["heal(3) at 4 of 10 gives 7 and returns 3","heal(9) at 7 of 10 stops at 10 and returns 3","heal on full health returns 0"],hints:["Keep the health from before you change it.","The gain is the health after minus the health before, worked out after the cap."]},log:["`takeDamage` is `void` and `isAlive` returns a `boolean`. What does each one do to the object, and what does each one hand back?","Why does `Monster` keep the most health in an instance variable instead of working it out when someone asks?",'What does your `describe()` return for `new Monster("Grub", 4, 2, 3, 5)` after `takeDamage(1)`?'],points:6,yoursPoints:2,unit:3,section:"3"},{n:21,title:"A Hero from a Description",date:null,day:null,meeting:"A class from a spec",ced:"3.3 to 3.5",minutes:"30",file:"src/mine/Hero.java",intro:"This is the shape of free response question 2 on the AP exam: a description in words, and the whole class to write from it. Write `Hero` from the description below, start to finish.",write:"A `Hero` is one member of the party. It has a name, a health, the most health it can have, and an attack.\n\nThe constructor `Hero(String heroName, int startHealth, int attackPower)` makes a hero at full health: the health and the most health both start at `startHealth`. `getName()`, `getHealth()`, `getMaxHealth()` and `getAttack()` return those values.\n\n`isAlive()` is true while the health is above 0. `takeDamage(int amount)` lowers the health by `amount`, never below 0. `heal(int amount)` raises the health by `amount`, never above the most health, and returns how much the health really went up. `setMaxHealth(int newMax)` changes the most health. If the health is then above it, the health is cut down to it.",steps:["Open `src/mine/Hero.java` and delete the `NOT STARTED YET` line.","Read the description once and list the instance variables it needs. Declare them, `private`.","Write the constructor, then the four getters.","Write `isAlive` and `takeDamage`.","Write `heal`, then `setMaxHealth`.","Run `bash scripts/check.sh Quest21`.","Do Yours. Commit on `classes` and push."],rows:['private fields, and new Hero("Rook", 10, 4) gives back what it was given',"takeDamage: 3 on 10 leaves 7, and 15 more leaves 0","heal: 3 at 4 of 10 returns 3, then 9 stops at 10 and returns 3","isAlive: true above 0, false at 0","setMaxHealth: 6 at 10 of 10 gives 6 of 6, then 12 gives 6 of 12"],start:['Every value the description says a hero has is an instance variable. Every "returns" is a method that is not `void`.',"`heal` returns the gain after the cap, so keep the health from before you change it.","`setMaxHealth` changes at most two things. Change the most health first, then check the health against it."],stuck:"Breakpoint on the first line of `heal`, F5 (Mac: Fn+F5), **Check one quest**, `Quest21`. Read `health` and `maxHealth` before each line runs.",yours:{title:"A Battle Cry",body:`One more public method with a name of your own: no parameters, returns a String. It is what the hero says when stepping to the front, such as \`battleCry()\`.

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
- **In the game:** when a game ends, the game asks your question and answers it from that game's log.`,rows:["Yours: yourQuestion() is a question about a game, at most 80 characters","Yours: yourAnswer() works it out: two different logs, two different answers"]},challenge:{title:"The Closest Call",file:"src/mine/PlayLog.java",body:"| | what it does |\n|---|---|\n| `int lowestHealth()` | The smallest health in the log. |",rows:["lowestHealth() is the smallest health in the log"],hints:['The health is `split(" ")[4]`.',"A minimum: start it at the first line's health, or at a value no health can reach."]},log:["The log records where you were on every turn. Who could learn what from that, if the game sent it somewhere?","Name one thing the log does not record that a game company might want, and say whether it should.","What does your question ask, and what was the answer for the last game you played?"],points:6,yoursPoints:2,unit:4,section:"4B"},{n:42,title:"Trace It",date:null,day:null,meeting:"Recursion, tracing only",ced:"4.16, 4.17",minutes:"25",file:"src/mine/Reach.java and my/trace42.txt",intro:"`src/mine/Reach.java` is given: a recursive method that asks whether the door can be reached, and two small recursive methods. You never write a recursive method. You trace these, on your own level, and write what you find in `my/trace42.txt`.",write:'`Reach.canReach(map, row, col)` marks each square it visits with `"v"` and tries up, right, down, then left. `||` stops at the first `true`.\n\n`my/trace42.txt` holds your answers, one after each colon:\n\n| line | your answer |\n|---|---|\n| `reachable:` | `yes` or `no`: can `canReach`, started at your `@`, reach a door on your level? |\n| `calls:` | How many times `canReach` was called in all, the first call included. |\n| `third:` | The third square it marked `"v"`, as `row,col`. |\n| `digits(40712):` | What `Reach.digits(40712)` returns. |\n| `fold("crawl"):` | What `Reach.fold("crawl")` returns. |',steps:["Open `src/mine/Reach.java` and read all of it. Do not change it.","Trace `digits(40712)` on paper: one line per call, down to the base case, then back up with the values.",'Trace `fold("crawl")` the same way.',"Breakpoint on the first line of `canReach`. Open `Reach.java`, F5 (Mac: Fn+F5), **Run this file**: its `main` reads your `my/level.txt` and starts `canReach` at your `@`. Step with F11 (Mac: Fn+F11). The Call Stack pane shows one frame a call.","Note the first three squares it marks. Put a breakpoint on the line after the `canReach` call in `main`, F5 (Mac: Fn+F5) to run to it, and read `calls` in the Variables pane.","Write your five answers in `my/trace42.txt`. Run `bash scripts/check.sh Quest42`.","**Pull request: Unit 4 is done.** Commit and push on `grids`. On GitHub: **Pull requests**, **New pull request**, base `main`, compare `grids`, **Create**, **Merge**, **Confirm**. Then `git checkout main` and `git pull`."],rows:["reachable: Reach.canReach from your @ on your level","calls: how many calls that one canReach made in all","third: the third square it marked v, as row,col","digits(40712)",'fold("crawl")'],start:["Every call adds 1 to `calls`, even one that returns at once because it is off the edge or on a wall.","`||` stops at the first `true`: once a call reaches the door, the directions after it are never tried.",'A square is marked `"v"` before the four calls from it, so the first square marked is your `@`.'],stuck:"Breakpoint on the first line of `canReach`, F5 (Mac: Fn+F5), **Run this file** with `Reach.java` open. If `calls:` is off, step again and count the calls that return `false` at once: off the edge, a wall, or a square already marked.",yours:null,challenge:{title:"The Middles",file:"my/trace42.txt",body:"`Reach.search` is a recursive binary search. `main` runs it once. Trace `search` for 45 in `{2, 5, 8, 12, 16, 23, 38, 56, 72, 91}`, from `low` 0 and `high` 9, and write the middle values it checks, in order, after `search(45):`, separated by spaces.",rows:["search(45): the middle values search checks, in order"],hints:["`mid = (low + high) / 2` is integer division.","45 is not in the array, so the search ends when `low` passes `high`."]},log:["What is the base case of `digits`, and what would happen without it?","Why does `canReach` mark a square before it makes the four calls, and not after?","On your level, which direction did `canReach` try first that led nowhere?"],points:5,yoursPoints:0,unit:4,section:"4B"}];var Ha={"my/character.txt":`// my/character.txt: THIS FILE IS YOURS. Your character joins Rook and Mote.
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
`};var hu=e=>new Promise(t=>setTimeout(t,e)),rr=(e,t)=>!e||e.status==="done"?"solo":e.status==="starting"?"wait":e.driver===t?"driver":"navigator",un=(e,t)=>e.sids.find(n=>n!==t),cu=(e,t)=>({sid:e,task:t,files:{},passes:{},runs:[],away:[],blocked:{n:0,last:0},ms:0,n:0,started:Date.now()});async function hl({backend:e,course:t,task:n,driver:s,navigator:a,from:o,names:r,starts:i,diff:l,grant:h}){let d=`${n}-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,p=[s,a],c={course:t,task:n,driver:s,sids:p,names:r,prev:"",status:"starting"};await e.savePair(d,c);for(let m of p)await e.setPairOf(m,n,d);try{await hu(2500);let m=Object.fromEntries(await Promise.all(p.map(async F=>{let q=await e.loadWork(e.workId(F,n))||cu(F,n);return delete q.id,[F,q]}))),g=m[o],b=m[un(c,o)],x={...g.files},T=Date.now(),y={},D=[],R=Object.keys(g.passes||{}).filter(F=>!b.passes?.[F]);if(R.length){let F=await h(b.sid);b.passes={...b.passes,...Object.fromEntries(R.map(q=>[q,F[q]]))}}(g.lab||b.lab)&&(b.lab=JSON.parse(JSON.stringify(g.lab||{set:o,round:{},done:{},got:0,log:[]})),b.answers={...g.answers});for(let F of new Set([...Object.keys(x),...Object.keys(b.files)])){let q=b.files[F]??i[F]??"",j=x[F]??i[F]??"";q!==j&&(q!==(i[F]??"")&&(y[F]=q),D.push([T,F,...l(q,j),1]))}Object.keys(y).length&&(b.kept=[...b.kept||[],{at:T,files:y}].slice(-3));for(let F of p){let q=m[F],j=[[T,"","pair",0,r[un(c,F)]||""],...q===b&&D.length?[[T,"","driver",o,r[o]],...D]:[]];await e.addLog(e.workId(F,n),{at:T,ev:JSON.stringify(j),...q.n?{}:{start:JSON.stringify(i)}}),Object.assign(q,{files:{...x},n:(q.n||0)+1,pair:d,updated:T}),await e.saveWork(e.workId(F,n),q)}await e.saveLive(d,"code",{files:JSON.stringify(x),file:"",sel:[0,0],seq:0}),await e.savePair(d,{...c,status:"on"})}catch(m){throw await Ya(e,{id:d,...c}).catch(()=>{}),m}return d}var cl=({id:e,changedAt:t,...n})=>n,ir=(e,t)=>e.savePair(t.id,{...cl(t),driver:un(t,t.driver),prev:t.driver});async function Ya(e,t){await e.savePair(t.id,{...cl(t),prev:t.driver,status:"done"});for(let n of t.sids)await e.setPairOf(n,t.task,"")}function dl(e,t,n,s){let a=null,o=()=>{},r=!1,i=e.watchPairOf(t,l=>{let h=l?.[n]||"";if(h===a||r)return;let d=a;a=h,o(),o=()=>{},h?o=e.watchPairDoc(h,p=>{!r&&a===h&&s(p)}):s(null,!!d)});return()=>{r=!0,i(),o()}}var ul={task:"percolation",n:6,title:"Percolation",main:{file:"PercolationStats.java",args:"200 100",label:"n and trials"},read:"A grid of sites, n by n. Every site starts **blocked**. Water is poured on the top. It moves through **open** sites: up, down, left, and right, never corner to corner.\n\n- An open site is **full** if water reaches it from the top row.\n- The system **percolates** if water reaches the bottom row.\n\n| | what it promises |\n|---|---|\n| `new Percolation(int n)` | An n-by-n grid, all blocked. |\n| `void open(int row, int col)` | Opens the site. Opening it again changes nothing. |\n| `boolean isOpen(int row, int col)` | Is this site open? |\n| `boolean isFull(int row, int col)` | Is this site full? |\n| `int numberOfOpenSites()` | How many sites are open. |\n| `boolean percolates()` | Does the system percolate? |\n\n- Rows and columns count from **1**. The top left site is (1, 1).\n- A row or column that is not from 1 to n throws an `IllegalArgumentException`. So does `new Percolation(n)` when n is 0 or less.",gates:[{test:"PercolationTest",cls:"Percolation",opens:["Percolation.java","PercolationStats.java"],testing:`**You write the tests first.** \`Percolation.java\` opens when they are good enough.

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
`}};var pl={task:"queues",n:7,title:"Deques and Randomized Queues",main:{file:"Permutation.java",args:"3",label:"k",inputs:["distinct.txt","duplicates.txt","tinyTale.txt","mediumTale.txt"]},read:"Two containers, both generic. You decide what each one is made of: linked nodes, or an array that grows and shrinks.\n\n### Deque\n\nAdd and remove at **both ends**.\n\n| | what it promises |\n|---|---|\n| `new Deque<Item>()` | An empty deque. |\n| `boolean isEmpty()`, `int size()` | Is it empty? How many items are in it? |\n| `void addFirst(Item item)` | Adds at the front. |\n| `void addLast(Item item)` | Adds at the back. |\n| `Item removeFirst()` | Takes out the front item and returns it. |\n| `Item removeLast()` | Takes out the back item and returns it. |\n| `Iterator<Item> iterator()` | Goes from front to back. |\n\nEvery call takes constant time, even in the worst case. With n items it uses at most 48n + 192 bytes.\n\n### RandomizedQueue\n\nThe item that comes out is **picked at random**. Each one there has the same chance.\n\n| | what it promises |\n|---|---|\n| `new RandomizedQueue<Item>()` | An empty queue. |\n| `boolean isEmpty()`, `int size()` | The same as in `Deque`. |\n| `void enqueue(Item item)` | Adds an item. |\n| `Item dequeue()` | Takes out a random item and returns it. |\n| `Item sample()` | Returns a random item and leaves it there. |\n| `Iterator<Item> iterator()` | Goes through every item once, in a random order. Each iterator has an order of its own. |\n\nA call takes constant time on average over many calls. With n items it uses at most 48n + 192 bytes.\n\n### Both of them\n\n- Adding `null` throws an `IllegalArgumentException`.\n- Taking or sampling from an empty one throws a `NoSuchElementException`. So does `next()` when there are no more items.\n- `remove()` in an iterator throws an `UnsupportedOperationException`.\n- `main` calls every public method and prints what it gets. The hidden tests do not check this one. Your teacher does.\n\n### Permutation\n\n`main` takes a number k. It reads words from standard input with `StdIn.readString()` and prints k of them, picked at random, one on each line. A word in the file is printed at most once for each time it appears. Use one `Deque` or one `RandomizedQueue`, and no other place to keep the words.\n\nYou may use only `java.lang`, `java.util.Iterator`, `java.util.NoSuchElementException`, and `StdIn`, `StdOut`, and `StdRandom` from `algs4`.",gates:[{test:"DequeTest",cls:"Deque",opens:["Deque.java"],testing:`**First, tests for Deque.** \`Deque.java\` opens when they are good enough.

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
`}};var ml=(e,t)=>`import java.util.Arrays;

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
`,fl=(e,t)=>`import static org.junit.Assert.*;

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
`,gl={task:"collinear",n:8,title:"Collinear Points",main:{file:"FastCollinearPoints.java",all:!0,args:"fast",label:"which one to run",choices:["fast","brute"],inputs:["input6.txt","input8.txt","input9.txt","input10.txt","input20.txt","input40.txt","horizontal5.txt","vertical5.txt","input80.txt"]},read:"Given points in the plane, find every line segment that has **four or more** of them on it.\n\n### Point\n\n| | what it promises |\n|---|---|\n| `new Point(int x, int y)` | A point. It never changes. |\n| `void draw()`, `void drawTo(Point that)`, `String toString()` | Given. Leave them as they are. |\n| `int compareTo(Point that)` | Negative, zero, or positive. The lower y comes first. When y is the same, the lower x comes first. |\n| `double slopeTo(Point that)` | The slope from this point to that one: the change in y over the change in x. |\n| `Comparator<Point> slopeOrder()` | Compares two points by the slope that each one makes with this point. |\n\nThree slopes need care. A horizontal line gives **+0.0**. A vertical line gives `Double.POSITIVE_INFINITY`. A point and itself give `Double.NEGATIVE_INFINITY`.\n\nEvery x and y is from 0 to 32,767. Do not write `equals` or `hashCode`.\n\n### LineSegment\n\nGiven, and not yours to change. `new LineSegment(Point p, Point q)` makes one, and it has `draw()` and `toString()`.\n\n### BruteCollinearPoints and FastCollinearPoints\n\nThey promise the same things and work in different ways.\n\n| | what it promises |\n|---|---|\n| the constructor, with a `Point[]` | Finds every segment. |\n| `int numberOfSegments()` | How many there are. |\n| `LineSegment[] segments()` | All of them. |\n\n- Each segment is there **once**, from one end to the other. A part of a longer segment does not count.\n- The segments can be in any order. So can the two ends of each one.\n- An `IllegalArgumentException` if the array is null, if a point in it is null, or if a point is there twice.\n- The array that was given does not change. Changing it later, or changing the array from `segments()`, does not change the answer.\n- `BruteCollinearPoints` never gets five points in a line. `FastCollinearPoints` can.\n- Brute force may take time that grows as n\u2074. The fast one takes time that grows as n\xB2 log n.\n\nYou may use `java.lang`, and `Arrays`, `Comparator`, `ArrayList`, `LinkedList`, `List`, `Iterator`, `Collections`, and `Objects` from `java.util`. Hashing is not allowed.",gates:[{test:"PointTest",cls:"Point",opens:["Point.java"],testing:"**First, tests for Point.** `Point.java` opens when they are good enough.\n\nYour tests run on a correct `Point`, where all of them must pass. Then they run on 14 broken ones. Catch at least 10, with at least 8 tests.\n\n1. Draw a point near the middle of the page. Put others above, below, left, right, and at a slant.\n2. Write each slope by hand, then one test for it.\n3. Do the same for `compareTo` and `slopeOrder`.\n4. Press **Check my tests**.\n\nOnly the **sign** of `compareTo` and `compare` is promised. Test that it is less than 0, not that it is -1.",building:"**Your Point tests are accepted. Write Point.**\n\n1. `slopeTo` first. Dividing two `int` values gives an `int`.\n2. Then `compareTo`, then `slopeOrder`, which can use `slopeTo`.\n3. Pass every test here before you go on. The other two classes depend on it."},{test:"BruteCollinearPointsTest",cls:"BruteCollinearPoints",opens:["BruteCollinearPoints.java"],testing:`**Tests for BruteCollinearPoints.** There are 14 broken versions. Catch at least 10, with at least 8 tests.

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
`,"BruteCollinearPointsTest.java":fl("BruteCollinearPoints",`
    // A test for an exception looks like this:
    //     @Test(expected = IllegalArgumentException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }
`),"BruteCollinearPoints.java":ml("BruteCollinearPoints","Looks at every group of four points."),"FastCollinearPointsTest.java":fl("FastCollinearPoints",""),"FastCollinearPoints.java":ml("FastCollinearPoints","Sorts the points by slope, once from each point.")}};var wl={task:"puzzle",n:9,title:"8 Puzzle",main:{file:"Solver.java",all:!0,args:"solution",label:"what to print",choices:["solution","moves"],inputs:["puzzle04.txt","puzzle00.txt","puzzle07.txt","puzzle10.txt","puzzle20.txt","puzzle30.txt","puzzle36.txt","puzzle2x2-03.txt","puzzle2x2-unsolvable1.txt","puzzle3x3-unsolvable.txt","puzzle4x4-20.txt"]},read:'Tiles sit in an n-by-n grid with one blank. A move slides a tile into the blank. Get every tile in order, blank last, in the **fewest moves**.\n\n### Board\n\nA board never changes.\n\n| | what it promises |\n|---|---|\n| `new Board(int[][] tiles)` | `tiles[row][col]` is a tile, and 0 is the blank. n is from 2 to 127. |\n| `String toString()` | n on the first line. Then n lines, one for each row, with 0 for the blank. Use `String.format("%2d ", tile)` for each tile. |\n| `int dimension()` | n. |\n| `int hamming()` | How many tiles are in the wrong place. |\n| `int manhattan()` | For each tile, the rows and columns between it and its place. Then the sum. |\n| `boolean isGoal()` | Is every tile in its place? |\n| `boolean equals(Object y)` | The same size, with the same tiles in the same places. False for null, and for something that is not a `Board`. |\n| `Iterable<Board> neighbors()` | Every board that is one move away: 2, 3, or 4 of them, in any order. |\n| `Board twin()` | This board with two tiles exchanged. Any two will do, but not the blank. It gives the same twin each time. |\n\nThe blank is not a tile, so it does not count in either distance. No method takes more time than a few passes over the grid. A board may use as much memory as an n-by-n `int` array and 64 bytes more.\n\n### Solver\n\n| | what it promises |\n|---|---|\n| `new Solver(Board initial)` | Solves the board. An `IllegalArgumentException` if it is null. |\n| `boolean isSolvable()` | Is there a solution? |\n| `int moves()` | The fewest moves, or -1 if there is no solution. |\n| `Iterable<Board> solution()` | The boards of a shortest solution, from the first to the goal, or null if there is none. |\n\n- Use the A* algorithm, with `MinPQ` from `algs4` and the **Manhattan** distance.\n- When the search is done, a `Solver` keeps the solution and little else.\n- A puzzle gets 5 seconds.\n\nYou may use `java.lang`, the usual lists, queues, sets, and maps in `java.util`, and `MinPQ`, `Stack`, `Queue`, `Bag`, `StdIn`, and `StdOut` from `algs4`. `java.util.PriorityQueue` is not allowed.',gates:[{test:"BoardTest",cls:"Board",opens:["Board.java"],testing:`**First, tests for Board.** \`Board.java\` opens when they are good enough.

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
`}};var yl=(e,t,n="")=>`import edu.princeton.cs.algs4.Point2D;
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
`,bl=(e,t)=>`import static org.junit.Assert.*;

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
`,vl={task:"kdtree",n:10,title:"KD Trees",main:{file:"KdTree.java",all:!0,args:"0.81 0.30",label:"x and y",inputs:["circle10.txt","circle4.txt","circle100.txt","horizontal8.txt","vertical7.txt","input10K.txt"]},read:"Keep a set of points in the unit square, and answer two questions about it. Which points are in this rectangle? Which point is nearest to this one?\n\n### PointSET and KdTree\n\nBoth classes promise the same things. They work in different ways.\n\n| | what it promises |\n|---|---|\n| `new PointSET()`, `new KdTree()` | A set with no points. |\n| `boolean isEmpty()`, `int size()` | Is it empty? How many points are in it? |\n| `void insert(Point2D p)` | Adds the point. Nothing happens if it is there already. |\n| `boolean contains(Point2D p)` | Is the point in the set? |\n| `void draw()` | Draws every point. The hidden tests do not check this one. |\n| `Iterable<Point2D> range(RectHV rect)` | Every point in the rectangle or on its edge, in any order. If there are none, a list with nothing in it. |\n| `Point2D nearest(Point2D p)` | A point in the set that is as near as any other. Null if the set has no points. |\n\n- An `IllegalArgumentException` when an argument is null.\n- Every x and y is from 0 to 1.\n\n### PointSET: the slow one\n\nIt keeps the points in a `TreeSet` from `java.util`, or in a `SET` from `algs4`. `insert` and `contains` take logarithmic time. `range` and `nearest` look at every point.\n\n### KdTree: the fast one\n\nA binary search tree that you write. The root compares **x**. Its children compare **y**. Their children compare x again, and so on.\n\n- A smaller coordinate goes left (or down). The same or a larger one goes right (or up).\n- Each node stands for a rectangle. The root has the whole unit square, and its point splits that in two for its children.\n- `range` skips a node when the query rectangle does not touch the node's rectangle.\n- `nearest` goes first to the side of the splitting line where the query is. It skips a node when the node's rectangle is farther away than the best point so far.\n\nWith n points it uses at most 312n + 192 bytes, with the points and rectangles in it.\n\n### The tools\n\n`Point2D` and `RectHV` come from `algs4`.\n\n| | |\n|---|---|\n| `p.x()`, `p.y()`, `p.equals(q)` | |\n| `p.distanceSquaredTo(q)` | Compare squared distances. There is no need for a square root. |\n| `new RectHV(xmin, ymin, xmax, ymax)` | Mind the order. |\n| `r.contains(p)`, `r.intersects(s)` | Edges and corners count. |\n| `r.distanceSquaredTo(p)` | 0 when the point is inside. |\n\nYou may also use the usual lists, stacks, and queues.",gates:[{test:"PointSETTest",cls:"PointSET",opens:["PointSET.java"],testing:"**First, tests for PointSET.** `PointSET.java` opens when they are good enough.\n\nYour tests run on a correct `PointSET`, where all of them must pass. Then they run on 14 broken ones. Catch at least 10, with at least 8 tests.\n\n1. Draw the unit square with five points in it.\n2. Draw a rectangle. Which points are inside? Try one that has a point exactly on its edge, and one with no points.\n3. Pick a query point, and measure to find the nearest.\n4. Then think about a set with no points, a point added twice, and null.\n\nThe points of `range` come in any order. Put them in a `HashSet` before you compare. When two points are equally near, `nearest` can return either one.",building:"**Your PointSET tests are accepted. Write PointSET.**\n\n1. A `TreeSet` does most of the work. `Point2D` already knows how to compare itself.\n2. `range` and `nearest` are one loop each.\n3. Keep this class. It gives you right answers to compare `KdTree` with."},{test:"KdTreeTest",cls:"KdTree",opens:["KdTree.java"],testing:`**Tests for KdTree.** There are 18 broken versions. Catch at least 12, with at least 8 tests.

Your tests for the other class work here too. Copy inside the editor is allowed, so bring them over and change the name. Then add what is new:

- Draw the tree for five points, with the line through each one.
- Put a point exactly on a splitting line: the same x as the root, or the same y as a child.
- Find a query whose nearest point is on the **other** side of a splitting line.
- Put the same random points in a \`PointSET\` and a \`KdTree\`. Ask both the same questions, and check that they agree. A correct \`PointSET\` is there for your tests.`,building:"**Your KdTree tests are accepted. Write KdTree.**\n\n1. Make a private static class for a node: the point, its rectangle, and two children.\n2. Write `insert` and `contains`. A method that also takes the level, or a `boolean` that switches, keeps track of x and y.\n3. Work out each new rectangle from the parent's. Check three levels by hand.\n4. Write `range`. Then write `nearest`, and carry the best point so far with you.\n5. The order matters in `nearest`. Going to the closer side first makes it possible to skip most of the other.\n6. **Run main** asks both classes about the same point."}],starters:{"PointSETTest.java":bl("PointSET",`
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
`),"PointSET.java":yl("PointSET","Looks at every point.",`import java.util.TreeSet;
`),"KdTreeTest.java":bl("KdTree",""),"KdTree.java":yl("KdTree","A search tree that takes turns between x and y.")}};var lr=[["lg","lg n"],["n","n"],["nlg","n lg n"],["n15","n\u221An"],["n2","n\xB2"],["n2lg","n\xB2 lg n"],["n3","n\xB3"]],ps=["A","B","C","D","E"],hr={task:"mystery",n:1,lab:!0,title:"Mystery Machines",gates:[],topic:"Doubling tests, growth rates, predictions",score:e=>du(e),main:{file:"Doubling.java",args:"A",label:"Machine",choices:ps},read:`You have five machines, **A** to **E**. You can run a machine. You cannot read its code. Find out how each one grows, then predict what it does at a size it cannot run. Everyone has different machines.

| | what it does |
|---|---|
| \`new Machine("A")\` | Your machine A. |
| \`long limit()\` | The biggest n it can run. |
| \`long run(long n)\` | Runs it at size n. Returns the number of steps it took. Past the limit, it throws an \`IllegalArgumentException\`. |

## Why growth matters

A program that takes a second for 1,000 items can take 2 seconds for 2,000, or 4, or 8. For a million items the difference is minutes or years. How the steps **grow** says more than how many there are.

You do not need the code to find out. You need experiments, as in any science: measure, guess a rule, predict, and check.

## The doubling test

Run a machine at n, then at 2n. Divide the second number of steps by the first. That is the **ratio**. Keep doubling n and watch where the ratio settles. Step through it, and try the other kinds of growth:

[[fig doubling]]

- If the steps grow like n to the power b, the ratio settles near 2 to the power b.
- A lg n in the growth keeps the ratio a little above that. It comes down slowly and never quite gets there.
- Small sizes can mislead. The last ratio is the best one.

[[ask The ratio settles at 2.83. How do the steps grow? || 2 to the power 1.5 is 2.83, so they grow like n to the power 1.5. That is the same as n\u221An.]]

## Predicting

Once you know the ratio, you can go past what you can run. Each time n doubles, the steps are multiplied by the ratio again.

[[ask A machine takes 1,000 steps at n = 100, and its ratio is 4. How many at n = 800? || n doubles three times: 200, 400, 800. So 1,000 x 4 x 4 x 4 = 64,000.]]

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
`}},du=e=>Math.round((e?.got||0)/16*400)/10+12*Object.keys(e?.done||{}).length;var Cn=e=>`${e}
    steps++;`,Ct=(e,t)=>`${e}
    ${t}
        steps++;`,cr=(e,t,n)=>`${e}
    ${t}
        ${n}
            steps++;`,Et="for (long i = 0; i < n; i++)",uu=[[Cn("for (long i = 0; i < n; i += 2)"),Cn("for (long i = 1; i <= n; i += 3)"),Cn("for (long i = 0; i <= n; i += 4)")],[Ct(Et,"for (long j = 0; j <= n; j++)"),Ct("for (long i = 1; i < n; i++)","for (long j = 0; j < n; j++)"),Ct("for (long i = 0; i < 2 * n; i++)","for (long j = 0; j < n; j++)")],[Ct(Et,"for (long j = i + 1; j < n; j++)"),Ct(Et,"for (long j = 0; j <= i; j++)"),Ct(Et,"for (long j = i + 2; j < n; j++)")],[Cn(Et)+`
`+Ct(Et,"for (long j = 0; j < 10; j++)"),Cn(Et)+`
`+Ct(Et,"for (long j = 0; j < n; j++)"),Cn(Et)+`
`+Ct(Et,"for (long j = 0; j < i; j++)")],[Cn("for (long i = 1; i <= n; i *= 2)"),Cn("for (long i = n; i > 1; i /= 2)"),Cn("for (long i = 1; i <= 2 * n; i *= 2)")],[Ct(Et,"for (long j = 1; j <= n; j *= 2)"),Ct(Et,"for (long j = n; j > 1; j /= 2)"),Ct("for (long i = 0; i <= n; i++)","for (long j = 1; j <= n; j *= 2)")],[Ct("for (long i = 1; i <= n; i *= 2)","for (long j = 0; j < i; j++)"),Ct("for (long i = 2; i <= n; i *= 2)","for (long j = 0; j < i; j++)"),Ct("for (long i = 1; i <= n; i *= 2)","for (long j = 0; j < 2 * i; j++)")],[cr(Et,"for (long j = i + 1; j < n; j++)","for (long k = j + 1; k < n; k++)"),cr(Et,"for (long j = i; j < n; j++)","for (long k = j; k < n; k++)"),cr(Et,"for (long j = 0; j <= i; j++)","for (long k = 0; k < j; k++)")]];function dr(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t^t>>>15)>>>0}var pu=(e,t)=>dr(`${e}/${t}`)%3,kl=e=>uu.map((t,n)=>t[pu(e,n+1)]),xl={task:"counts",n:2,lab:!0,title:"Count the Steps",gates:[],topic:"Mathematical models, exact counts, order of growth",main:{file:"Counts.java",args:"10",label:"n"},score:e=>5*(e?.got||0)+2.5*(e?.right||0),read:`Here are eight pieces of code. For each one, work out exactly how many times \`steps++\` runs, for any n from 1 up. Your loops can be different from the ones other students have.

## How to count

Take this one:

\`\`\`
for (long i = 0; i < n; i++)
    for (long j = 0; j < 5; j++)
        steps++;
\`\`\`

1. Ask how many times the inside loop runs for **one** value of i. Here it is 5, whatever i is.
2. Add that up over every value of i. Here i takes n values, so the count is 5n.

Here is that one for n = 8, and three others. Each dot is one time that \`steps++\` runs. The shape of the dots tells you the formula:

[[fig loops]]

When the inside loop depends on i, write the counts for i = 0, 1, 2, 3 in a row and look at the sum. These two sums come up a lot:

| Sum | Exactly |
|---|---|
| 1 + 2 + 3 + ... + m | m(m + 1) / 2 |
| 1 + 2 + 4 + ... + 2 to the power k | 2 to the power (k + 1), minus 1 |

[[ask Why is 1 + 2 + ... + m equal to m(m + 1) / 2? || Write the sum twice, once forward and once backward. Each pair of numbers adds up to m + 1, and there are m pairs. That is twice the sum.]]

## Loops that double

A loop with \`i *= 2\` goes 1, 2, 4, 8, ... It passes n after about **lg n** steps, because lg n is how many times you can double 1 before you reach n. For n = 1,000,000 that is only 20.

[[ask How many times does for (long i = 1; i < 100; i *= 2) run? || i is 1, 2, 4, 8, 16, 32, and 64. That is 7 times. 128 is too big.]]

## Order of growth

For big n, only the biggest term matters. In n\xB2 / 2 + 10n, at n = 1,000,000, the first part is 500 billion and the second is 10 million. So drop the small terms, and then the constant: it grows like n\xB2.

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

**Fix correctness first.** Times and counts from a wrong answer may mean nothing.`;var ft=e=>_s.replace("| Correctness | 60 |","| Correctness | 40 |").replace(/\| Memory \| 10 \|.*\n/,"").replace("| Timing | 20 | The program is fast enough, or makes few enough calls. |",`| Timing | 50 | ${e} |`).replace("If 34 of 41 correctness tests pass, that part is worth 34/41 of 60.","If 12 of 16 correctness tests pass, that part is worth 12/16 of 40.").replace("**A line of memory or timing**","**A line of timing**").replace(/\*\*`Estimated memory`\*\*.*\n\n/,""),$l={task:"faster",n:3,label:"Lab 3",title:"Find It Faster",topic:"3-sum, binary search, faster algorithms",main:{file:"HillSearch.java",all:!0,args:"threesum",label:"what to run",choices:["threesum","hill"]},guide:ft("`weigh` and `get` are not called too often."),teach:`Both problems here have a slow answer: try everything. The fast ones use the fact that the numbers are **in order**.

### Binary search

To find a number in a sorted row, look in the middle. One look rules out half of the places.

[[fig binary]]

15 places take at most 4 looks. In general it is about **lg n**, the number of times you can cut n in half. A million places take 20.

[[ask How many looks do 2,000,000 places take, if 1,000,000 take 20? || 21. Twice as many places cost one more look.]]

[[ask What has to be true before you can use binary search? || The part you search has to be in order, going up or going down. If it goes down, too small means go the other way.]]

### Two ends

Here is another way to use the order. Which pairs of these numbers sum to 0?

[[fig pairs]]

Every sum rules out at least one number for good, so n numbers take at most n - 1 sums. Trying every pair takes n(n - 1) / 2.

[[ask Why is it safe to give up on the smallest number when the sum is under 0? || It was added to the largest number left, and that was not enough. Every other number is smaller, so no partner can work.]]

### From pairs to triples

Three loops try every triple, and that grows like n\xB3. For n = 1,000 it is 166 million. Think about what is left to do once the first number is fixed.`,read:"Two problems. Each one has a slow answer that is easy to write. Write a faster one. The numbers are inside an object that counts every time you ask it something.\n\n### ThreeSum\n\nCount the groups of three numbers that sum to 0. A `Scale` holds the numbers in order, smallest first, and no number is there twice. You cannot read them. You can ask about three at a time.\n\n| | what it promises |\n|---|---|\n| `new Scale(3, -5, 2)` | A scale with these numbers. It sorts them. For your tests. |\n| `int length()` | How many numbers there are. |\n| `int weigh(int i, int j, int k)` | Adds the numbers at i, j, and k. Returns -1 if the sum is under 0, 0 if it is 0, and 1 if it is over 0. |\n| `long asks()` | How many times `weigh` was called. |\n\n**You write** `public static int count(Scale s)`. It returns how many groups of three different numbers sum to 0. The same three in another order is the same group.\n\n- With n numbers, it calls `weigh` at most **n\xB2 times**.\n- Fewer than three numbers: 0. Null: an `IllegalArgumentException`.\n\n### HillSearch\n\nA `Hill` holds different numbers that rise and then fall, such as 1, 4, 9, 7, 2. It can also only rise, or only fall. Find where a number is.\n\n| | what it promises |\n|---|---|\n| `new Hill(1, 4, 9, 7, 2)` | A hill with these numbers. For your tests. |\n| `int length()` | How many numbers there are, 1 or more. |\n| `int get(int i)` | The number at i. |\n| `long looks()` | How many times `get` was called. |\n\n**You write** `public static int find(Hill h, int x)`. It returns the index of x, or -1 if x is not there.\n\n- With n numbers, it calls `get` at most **6 lg n + 12 times**, with lg n rounded up. That is 72 for 1,000 numbers and 132 for 1,000,000.\n- Null: an `IllegalArgumentException`.\n\nYou may use `java.lang`, `StdIn`, and `StdOut`.\n\nLab 3 is based on section 1.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne: exercises 1.4.15 and 1.4.20. Read pages 189 to 191, and page 47 for binary search.",gates:[{test:"ThreeSumTest",cls:"ThreeSum",opens:["ThreeSum.java"],testing:"**First, tests for ThreeSum.** `ThreeSum.java` opens when they are good enough.\n\nYour tests run on a correct `ThreeSum`, where all of them must pass. Then they run on 13 broken ones. Catch at least 9, with at least 7 tests.\n\n1. Write down a few small sets and count the triples by hand. Start with one triple.\n2. Make sets where the triple uses the smallest number, the largest number, or two numbers next to each other.\n3. Try a set where two triples share a number, and a set with no triples.\n4. Test the speed too. Make 200 numbers in an `int` array, count, and check that `asks()` is at most n\xB2. A correct class may use all n\xB2, so do not ask for less.\n5. Press **Check my tests**.",building:`**Your ThreeSum tests are accepted. Write ThreeSum.**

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
`}};var Tl={task:"eggs",n:4,label:"Lab 4",title:"The Egg Drop",topic:"Worst case, and the best that is possible",main:{file:"TwoEggs.java",all:!0,args:"many",label:"what to run",choices:["many","two"]},guide:ft("`drop` is not called too often, for any floor."),teach:`This lab is about two questions. How bad can it get? And how good could any method be?

### The worst case

Try the first two ways here:

[[fig eggs]]

One floor at a time is fine if the answer is floor 2, and terrible if it is floor 16. When you promise a limit, you promise it for the **worst** answer. Halving takes at most lg n drops, rounded up, wherever the floor is.

[[ask One floor at a time, with 1,000 floors. How many drops in the worst case? || 999. If no floor up to 999 breaks the egg, it has to be the top one.]]

### When a mistake costs something

Now try halving with only two eggs. It runs out. A drop from high up can teach you a lot, and it can also cost an egg. With **one** egg left there is no room for mistakes: go up one floor at a time from the highest floor you know is safe.

[[ask You have one egg, and floor 20 is safe. The answer is 30 or lower. How many drops, at most? || 9. Floors 21 to 29, one at a time. If none of them breaks it, the answer is 30.]]

So with two eggs, the first one should leave a short stretch for the second. How short? If the stretches are short, the first egg needs many drops. If they are long, the second one does. The best is somewhere in between.`,read:"A tower has floors 1 to n. An egg breaks when you drop it from some floor, and from every floor above that one. Below it, eggs never break, and you can use them again. Find the lowest floor that breaks an egg, with as few drops as you can.\n\nThe top floor always breaks an egg, so the answer is from 1 to n.\n\n| | what it promises |\n|---|---|\n| `new Tower(int floors, int eggs, int breaks)` | A tower where eggs break from floor `breaks`. For your tests. |\n| `int floors()` | n. |\n| `int eggs()` | How many eggs are left. |\n| `boolean drop(int floor)` | Drops an egg. Did it break? With no eggs left, it throws an `IllegalStateException`. |\n| `long drops()` | How many times `drop` was called. |\n\n**You write** two classes. Each one has `public static int find(Tower t)`, which returns the lowest floor that breaks an egg.\n\n| | Eggs | Most drops for n floors | For 1,000 floors |\n|---|---|---|---|\n| `ManyEggs` | 50 or more | **2 lg n + 2**, with lg n rounded up | 22 |\n| `TwoEggs` | 2 | **3\u221An**, with \u221An rounded up | 96 |\n\n- The limit is for the **worst** floor, not for the average one.\n- Null: an `IllegalArgumentException`.\n- In `ManyEggs`, n can be as big as the biggest `int`. In `TwoEggs`, it can be 1,000,000.\n\nYou may use `java.lang`, `StdIn`, and `StdOut`.\n\n### What nobody can beat\n\nA drop has two answers: it breaks, or it does not. Two drops have at most 4 results, and k drops have at most 2 to the power k. Each of the n floors needs a result of its own, so k has to be at least lg n. No method can promise less, however clever it is. This is a **lower bound**. The report shows it beside your count.\n\nWith two eggs there are fewer results, because the second broken egg ends it.\n\nLab 4 is based on section 1.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne: exercises 1.4.24 and 1.4.25. Read pages 189 to 191 again, and page 47 for binary search.",gates:[{test:"ManyEggsTest",cls:"ManyEggs",opens:["ManyEggs.java"],testing:`**First, tests for ManyEggs.** \`ManyEggs.java\` opens when they are good enough.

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
`}};var ia="sorts",ur=e=>`Based on section 2.1 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages ${e}.`,ra=(e,t)=>`import static org.junit.Assert.*;

import org.junit.Test;

public class ${e}Test {

${t}
    // A test for an exception looks like this:
    //     @Test(expected = IllegalArgumentException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }

}
`,pr=[["selection","selection sort"],["insertion","insertion sort"],["bubble","bubble sort"],["shell","shellsort"]],En={task:"sorts",n:6,unit:ia,lab:!0,title:"Mystery Sorts",gates:[],topic:"How four sorts behave on different rows",main:{file:"Compare.java",args:"A",label:"Sort",choices:["A","B","C","D","E"]},score:e=>Math.round((e?.got||0)/16*400)/10+12*Object.keys(e?.done||{}).length,read:`A sort puts items in order. There are many ways to do it, and they do very different amounts of work. In this lab you learn how four of them work, and then you tell them apart without seeing their code.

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

${ur("244 to 262")} Bubble sort is not in the book.`,part1:'Write `Compare.java`.\n\n| | what it returns |\n|---|---|\n| `sorted(n)` | 1, 2, 3, ..., n |\n| `reversed(n)` | n, ..., 3, 2, 1 |\n| `random(n)` | The numbers from 1 to n, mixed up. A new order each time. |\n| `nearlySorted(n)` | The numbers from 1 to n, with a few neighbors swapped. At least 1 pair is out of order, and at most n pairs. |\n| `name(s)` | `"selection"`, `"insertion"`, `"bubble"`, or `"shell"` |\n\nA `Sorter` sorts a copy of your array and tells you what it cost:\n\n| | what it does |\n|---|---|\n| `new Sorter("A")` | Your sort A. |\n| `long compares(int[] a)` | Sorts a copy of a. Returns the number of compares. |\n| `long swaps(int[] a)` | The same, and returns the number of swaps. |\n\nAn array can have at most 5,000 numbers.\n\n1. Write the four arrays. `StdRandom.shuffle(a)` mixes an array up.\n2. In `main`, print the compares and swaps for each array. Press **Run main** and look at your five sorts.\n3. Decide which numbers tell the sorts apart, and write `name`.\n4. Press **Check my program**. It has eight tests for your arrays, and eight sorts to name.',part2:`Say which sort each one is. Then predict: how many compares does it take for **1,000,000 numbers that are in order already**? That is far more than it can run here, so use a formula, or a doubling test as in Lab 1.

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
`}},Sl='A `Row` holds the items. You cannot read them. You can compare two and swap two, and it counts both.\n\n| | what it does |\n|---|---|\n| `new Row(3, 1, 2)`, `Row.of("SORT")` | A row of numbers, or of letters. For your tests. An `int` array works too. |\n| `int length()` | How many items there are. |\n| `boolean less(int i, int j)` | Is the item at i smaller than the item at j? |\n| `void swap(int i, int j)` | Swaps the items at i and j. |\n| `long compares()`, `long swaps()` | The counts so far. |\n| `boolean isSorted()` | Is it in order? Free, and only for your tests. |\n| `String toString()` | What is in it, such as `ORST` or `[1, 2, 3]`. Only for your tests. |',Al={task:"twosorts",n:7,unit:ia,label:"Lab 7",title:"Two Sorts",topic:"Selection sort, insertion sort, and counting what they do",main:{file:"Insertion.java",all:!0,args:"selection",label:"which sort",choices:["selection","insertion"]},guide:ft("There are no more compares and swaps than the page allows."),teach:`### Selection sort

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

${ur("244 to 257")}`,read:`${Sl}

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

When both sets of tests pass, press **Submit**. **Run main** shows the counts for four kinds of rows. Compare the two sorts on a row that is nearly in order.`}],starters:{"SelectionTest.java":ra("Selection",`    @Test
    public void aWord() {
        Row r = Row.of("SORT");
        Selection.sort(r);
        assertEquals("ORST", r.toString());
    }
`),"Selection.java":`public class Selection {

    public static void sort(Row r) {

    }
}
`,"InsertionTest.java":ra("Insertion",`    @Test
    public void aWord() {
        Row r = Row.of("SORT");
        Insertion.sort(r);
        assertEquals("ORST", r.toString());
    }
`),"Insertion.java":`public class Insertion {

    public static void sort(Row r) {

    }
}
`}},Cl={task:"shell",n:8,unit:ia,label:"Lab 8",title:"Shellsort",topic:"Big steps first, and why the steps matter",main:{file:"Shell.java",args:"shell",label:"what to run",choices:["shell","slow"],all:!0},guide:ft("`Shell` stays under 2n\u221An compares, and your slow row is slow enough."),teach:`Insertion sort is slow for one reason: an item moves only one place at a time. If the smallest item is at the far end, it takes n - 1 swaps to bring it home.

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

${ur("258 to 262")}`,read:`${Sl}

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

Press **Submit** when both are done.`}],starters:{"ShellTest.java":ra("Shell",`    @Test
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
`}},El={task:"shuffle",n:9,unit:ia,label:"Lab 9",title:"A Fair Shuffle",topic:"Randomness, and how to test it",main:{file:"Shuffle.java",args:"3",label:"How many cards",choices:["2","3","4"]},guide:ft("Shuffling a big array takes at most 2 seconds.").replace("| Correctness | 40 | The answers are right. |","| Correctness | 70 | Nothing is lost, and every order has the same chance. |").replace("| Timing | 50 |","| Timing | 20 |").replace("12 of 16 correctness tests pass, that part is worth 12/16 of 40","8 of 10 correctness tests pass, that part is worth 8/10 of 70"),teach:`A shuffle is **fair** when every order has the same chance. Three cards have 3 x 2 x 1 = 6 orders, so each one should come up 1 time in 6. Four cards have 24.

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

Taking numbers out of an \`ArrayList\` one at a time is fair too, and too slow. Each \`remove\` moves everything after it.`}],starters:{"ShuffleTest.java":ra("Shuffle",`    @Test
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
`}},Ml={task:"atwork",n:10,unit:ia,label:"Lab 10",title:"Sorting at Work",topic:"Three colors in one pass, and the convex hull",main:{file:"Hull.java",all:!0,args:"flag",label:"what to run",choices:["flag","hull"]},guide:ft("`Flag` looks once and swaps at most n times. `Hull` takes at most 3 seconds for each board."),teach:`### Three colors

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
5. Check that the array you passed in did not change.`,building:"**Your Hull tests are accepted. Write Hull.**\n\n1. Write `turn` first. With coordinates up to 1,000,000, the products do not fit in an `int`.\n2. Copy the array. Find the lowest pin.\n3. Sort by angle with a `Comparator` that calls `turn`. From the start pin, p comes before q if going to p and then q is a left turn.\n4. When two pins are in line with the start, put the nearer one first.\n5. Then scan, with a stack or a list. Take corners off while the turn is not a left turn.\n6. Now try your tests with pins in one line and with repeats.\n\n**Run main** with `hull` draws a board. When both sets of tests pass, press **Submit**."}],starters:{"FlagTest.java":ra("Flag",`    @Test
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
`}};var Ga="merge",la=(e,t,n="")=>`import static org.junit.Assert.*;
${n}
import org.junit.Test;

public class ${e}Test {

${t}
    // A test for an exception looks like this:
    //     @Test(expected = IllegalArgumentException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }

}
`,mu=e=>ft(e).replace("| Correctness | 40 |","| Correctness | 70 |").replace("| Timing | 50 |","| Timing | 20 |").replace("worth 12/16 of 40","worth 12/16 of 70"),Il={task:"merge",n:11,unit:Ga,label:"Lab 11",title:"Mergesort",topic:"Merging, recursion, and n lg n",main:{file:"Merge.java",args:"go",label:"what to run",choices:["go"]},guide:ft("`merge` and `sort` do not compare too often."),teach:`Selection sort and insertion sort grow like n\xB2. Shellsort is better, and nobody can say by how much. Mergesort is the first sort here with a promise: at most **n lg n** compares, whatever the row is.

### Merging

Take two rows that are each in order. Making one row out of them is easy, because the next item is always at the front of one of the two:

[[fig merge]]

Each compare puts one item in its final place, and the last item needs none. So n items take at most **n - 1** compares.

[[ask When does a merge take the fewest compares? || When every item on one side is smaller than every item on the other. Once that side is empty, the rest goes over with no compares.]]

Merging needs a second array to put the items in. That is the price of mergesort.

### Sorting with merges

To sort a row, sort the left half, sort the right half, and merge them. Sort each half the same way. A piece with one item is in order already, and there the recursion stops.

[[fig mergesort]]

### Why n lg n

Look at it level by level for 8 items. The last merge handles all 8. The two before it handle 4 each, so 8 together. The four before those handle 2 each, and that is 8 again. Every level costs at most n compares, and there are lg n levels, because that is how often you can cut n in half.

| n | n\xB2 / 4 | n lg n |
|---|---|---|
| 1,000 | 250,000 | 10,000 |
| 1,000,000 | 250,000,000,000 | 20,000,000 |

[[ask At a billion compares a second, how long do 1,000,000 items take each way? || About 4 minutes with n\xB2 / 4, and 0.02 seconds with n lg n.]]

### Equal items

When the two front items are equal, take the one from the **left**. Then equal items keep their order, and the sort is **stable**. Lab 13 shows why that matters.

### Without recursion

You can also start at the bottom: merge single items into pairs, pairs into fours, and so on. Choose bottom up in the figure above.

Based on section 2.2 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 270 to 279.`,read:"A `Key` holds a number that you cannot read. You can compare two keys, and Java counts how often.\n\n| | what it does |\n|---|---|\n| `Key.row(3, 1, 2)` | An array of keys. For your tests. |\n| `int compareTo(Key other)` | Under 0 if this key is smaller, 0 if they are equal, over 0 if it is bigger. |\n| `Key.reset()`, `Key.compares()` | Set the count to 0, and read it. |\n| `String toString()` | The number, so `Arrays.toString(a)` gives `[1, 2, 3]`. Only for your tests. |\n\n**You write** two methods in `Merge`.\n\n| | what it promises |\n|---|---|\n| `public static void merge(Key[] a, int lo, int mid, int hi)` | `a[lo]` to `a[mid]` is in order, and so is `a[mid + 1]` to `a[hi]`. Merges them, so that `a[lo]` to `a[hi]` is in order. Nothing else in the array changes. |\n| `public static void sort(Key[] a)` | Puts the whole array in order. |\n\n- With n keys, `merge` makes at most **n - 1** compares, and `sort` at most **n lg n**, with lg n rounded up. That is 10,000 for 1,000 keys.\n- Both are stable: equal keys keep their order.\n- `sort` takes an empty array. Null is an `IllegalArgumentException`.\n\nYou may use `java.lang`, `StdIn`, and `StdOut`. Nothing from `java.util`: `Arrays.sort` would be the whole lab. In your tests, you can use `java.util.Arrays`.",gates:[{test:"MergeTest",cls:"Merge",opens:["Merge.java"],testing:"**First, tests for Merge.** `Merge.java` opens when they are good enough.\n\nYour tests run on a correct `Merge`, where all of them must pass. Then they run on 13 broken ones, some with a broken `merge` and some with a broken `sort`. Catch at least 9, with at least 7 tests.\n\n1. Merge two halves of three keys. Then make rows where the left side runs out first, and the right side.\n2. Merge a part in the middle of a longer array. The keys on both sides of it stay the same.\n3. To test that it is stable, make a row with two equal keys and keep a copy of the array. Afterwards, `assertSame` tells you which key is where.\n4. Sort an odd number of keys, more than 100, none, and null.\n5. Count compares: `Key.reset()`, then the call, then `Key.compares()`. A correct sort may use all n lg n.\n6. Press **Check my tests**.",building:"**Your tests are accepted. Write Merge.**\n\n1. `merge`: make a new array for the result. Keep one index for the left side and one for the right.\n2. There are four cases for the next key: the left side is empty, the right side is empty, the right key is smaller, or none of these. The order of the cases matters.\n3. Copy the result back to where it belongs. It starts at `lo`, not at 0.\n4. `sort`: write a private method that sorts from `lo` to `hi`. What does it do when `lo` is not less than `hi`?\n5. **Run main** shows a small merge, and then the compares as n grows.\n\n**Challenge, not graded:** an array that is in order already takes at most n - 1 compares. Before each merge, one compare can tell you that there is nothing to do."}],starters:{"MergeTest.java":la("Merge",`    @Test
    public void twoHalves() {
        Key[] a = Key.row(2, 5, 1, 9);
        Merge.merge(a, 0, 1, 3);
        assertEquals("[1, 2, 5, 9]", Arrays.toString(a));
    }
`,`
import java.util.Arrays;`),"Merge.java":`public class Merge {

    // a[lo] to a[mid] is in order, and a[mid + 1] to a[hi] is in order.
    public static void merge(Key[] a, int lo, int mid, int hi) {

    }

    public static void sort(Key[] a) {

    }
}
`}},jl={task:"inversions",n:12,unit:Ga,label:"Lab 12",title:"Counting Inversions",topic:"Divide and conquer, and how alike two rankings are",main:{file:"Inversions.java",args:"count",label:"what to run",choices:["count","films"]},guide:ft("Up to 1,024,000 numbers take at most 2 seconds."),teach:`### How out of order is it?

An **inversion** is a pair of numbers that are the wrong way around: the bigger one comes first. In 3, 1, 2 there are two: 3 and 1, and 3 and 2. A row in order has none. A row in reverse has the most there can be, n(n - 1) / 2.

[[ask How many inversions are in 2, 4, 1, 3? || Three: 2 and 1, 4 and 1, 4 and 3.]]

Checking every pair takes n\xB2 / 2 steps. For 1,000,000 numbers that is 500 billion.

### Divide and conquer

Cut the row in half. Every inversion is one of three kinds:

| Both numbers on the left | Both on the right | One on each side |
|---|---|---|
| Count them the same way | Count them the same way | The hard ones |

Two halves are half as long, so they are not a problem: that is recursion. The question is how to count the ones **across** without trying every pair.

### Mergesort does it for free

Suppose that both halves have been sorted. Sorting the left half does not change which numbers are on the left, so the inversions across are still the same. Now merge, and watch what happens when a number comes from the right:

[[fig across]]

One compare counts several inversions at once. That is why it is fast: n lg n in place of n\xB2.

[[ask Does an equal pair count? || No. When the two front numbers are equal, take the left one, and nothing jumps over anything.]]

### How alike are two rankings?

You and a friend put the same films in order. How much do you agree? Count the pairs of films that you put the other way around. That number is called the **Kendall tau distance**. Sites that suggest music and films use ideas like it.

If your own order is 0, 1, 2, 3, ..., it is just the number of inversions in your friend's list. If not, give the films new numbers first: the place each one has in one of the two lists.

[[ask You say 2, 0, 1, and your friend says 0, 1, 2. How many pairs are the other way around? || Two: 2 and 0, 2 and 1. You both put 0 before 1.]]

Based on exercise 2.2.19 in *Algorithms*, by Robert Sedgewick and Kevin Wayne. Read page 286, and pages 270 to 275 for mergesort.`,read:"**You write** two methods in `Inversions`.\n\n| | what it returns |\n|---|---|\n| `public static long count(int[] a)` | The number of inversions in a. |\n| `public static long distance(int[] a, int[] b)` | a and b are two rankings of the items 0 to n - 1, each item once, the best first. Returns the number of pairs that the two put the other way around. |\n\n- 1,000,000 numbers take at most 2 seconds.\n- The arrays you are given stay the same.\n- The answer can be far bigger than an `int`.\n- Null is an `IllegalArgumentException`, and so are two rankings of different lengths. An empty array has 0 inversions.\n\nYou may use `java.lang`, `StdIn`, and `StdOut`, and nothing from `java.util`.",gates:[{test:"InversionsTest",cls:"Inversions",opens:["Inversions.java"],testing:`**First, tests for Inversions.** \`Inversions.java\` opens when they are good enough.

Your tests run on a correct \`Inversions\`, where all of them must pass. Then they run on 13 broken ones. Catch at least 9, with at least 7 tests.

1. Count a few rows by hand: in order, in reverse, and 3, 1, 2.
2. Try equal numbers. They are not inversions.
3. For 200,000 numbers in reverse order the answer is 200,000 x 199,999 / 2 = 19,999,900,000. In Java, write \`19999900000L\`. Methods that check every pair are too slow for this one, and the test stops them.
4. Check that your array is still the way it was.
5. For \`distance\`, try the same ranking twice, two neighbors swapped, and one item moved from last to first.
6. No numbers, null, and different lengths.`,building:"**Your tests are accepted. Write Inversions.**\n\n1. Start from your mergesort in Lab 11, and use `int` arrays. Copy the array first, because sorting changes it.\n2. The recursive method returns a `long`: left, plus right, plus across.\n3. In the merge, add to the count each time a number comes from the right. How many numbers are still waiting on the left?\n4. `distance`: make an array that holds the **place** of each item in b. Then write a with places in it, and count.\n5. **Run main** with `films` compares your list with four others.\n\nPress **Submit** when your tests pass."}],starters:{"InversionsTest.java":la("Inversions",`    @Test
    public void three() {
        assertEquals(2, Inversions.count(new int[] { 3, 1, 2 }));
    }
`),"Inversions.java":`public class Inversions {

    public static long count(int[] a) {
        return 0;
    }

    public static long distance(int[] a, int[] b) {
        return 0;
    }
}
`}},Dl={task:"orders",n:13,unit:Ga,label:"Lab 13",title:"Orders and Stability",topic:"Comparators, and what a stable sort keeps",main:{file:"Playlist.java",all:!0,args:"title",label:"which order",choices:["title","plays","artist","closest"]},guide:mu("`Playlist.sort` does not call `compare` too often."),teach:`The same songs can be in order by title, by year, or by how often they were played. A sort should not have to know which. You tell it, with a **comparator**.

### Comparators

A \`Comparator<Song>\` is an object with one method, \`compare(a, b)\`. It returns

- a number **under 0** if a comes first,
- a number **over 0** if b comes first,
- **0** if this order does not care.

Only the sign counts. -1 and -500 mean the same.

A short way to write one:

\`\`\`
return (a, b) -> a.length() - b.length();
\`\`\`

That puts short words before long ones. The arrow says: given a and b, return this.

[[ask What does compare return for "cat" and "dog" in that order? || 3 - 3 = 0. They are equal in this order, and they are not the same word.]]

### Subtracting can go wrong

a - b works for small numbers. For big ones, the difference does not fit in an \`int\`, and the sign can flip. \`Integer.compare(a, b)\` and \`Long.compare(a, b)\` are always right.

### Two things that count

To sort by artist and then by year, compare the artists. Only if they are equal, compare the years.

### A comparator that remembers something

"Closest to the year 2000" and "closest to 1985" are different orders. So write a method that takes the year and returns a comparator that uses it. In Project 8, you sort points by the slope they make with one point, and that is the same idea.

### Stable sorts

This list is in order by name. Sort it by section, and see what happens to the names:

[[fig stable]]

A **stable** sort keeps equal items in the order they had. That lets you sort twice: first by name, then by section, and each section is in order by name.

| Stable | Not stable |
|---|---|
| Insertion sort, mergesort | Selection sort, shellsort |

[[ask What makes selection sort unstable? || Its long swaps. The item that is swapped out of the way can jump over one that is equal to it.]]

[[ask You want songs by artist, and each artist's songs by title. Which sort comes first? || Sort by title first, and then by artist with a stable sort. The last sort is the one that counts most.]]

Based on section 2.5 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 338 to 342.`,read:'A `Song` never changes.\n\n| | |\n|---|---|\n| `new Song("Copper Sky", "Ola Finch", 1996, 4500000L)` | Title, artist, year, and how many plays. |\n| `title()`, `artist()`, `year()`, `plays()` | A `String`, a `String`, an `int`, and a `long`. |\n\n**In `Orders` you write** four methods. Each one is `public static` and returns a `Comparator<Song>`.\n\n| | what comes first |\n|---|---|\n| `byTitle()` | The title that is first in the alphabet. Capital letters make no difference. |\n| `mostPlayed()` | The song with the most plays. Some have more than 9 billion. |\n| `byArtistThenYear()` | The artist who is first in the alphabet, capitals or not. For one artist, the oldest song. |\n| `closestTo(int year)` | The song whose year is closest to that one, before or after. 1990 and 2010 are just as close to 2000, so compare returns 0. |\n\n**In `Playlist` you write** `public static void sort(Song[] a, Comparator<Song> by)`.\n\n- It puts the songs in the order of the comparator, and it is **stable**.\n- With n songs, it calls `compare` at most n lg n times, with lg n rounded up.\n- An empty array is fine. If the array or the comparator is null, it is an `IllegalArgumentException`.\n\nYou may use `java.lang`, `java.util.Comparator`, `StdIn`, and `StdOut`. `Arrays.sort` and the other sorts in Java are not allowed. `String` has `compareToIgnoreCase`.',gates:[{test:"OrdersTest",cls:"Orders",opens:["Orders.java"],testing:"**First, tests for Orders.** `Orders.java` opens when they are good enough.\n\nYour tests run on a correct `Orders`, where all of them must pass. Then they run on 13 broken ones. Catch at least 9, with at least 7 tests.\n\n1. For each order, make two songs that differ in the thing that counts. Check `compare(a, b)` and `compare(b, a)`.\n2. Check only the sign: `assertTrue(Orders.byTitle().compare(a, b) < 0)`. A correct class may return -7.\n3. Test when it is 0. A song and itself is one case.\n4. Use capital letters in a title and in an artist.\n5. Compare 5 plays with 3,000,000,000. In Java, write `3000000000L`.\n6. For `closestTo`, use a year before, a year after, and two that are just as close.",building:"**Your Orders tests are accepted. Write Orders.**\n\n1. Write `byTitle` first. It is one line.\n2. For the most plays first, which song goes first in the call to `Long.compare`?\n3. For two things that count, use braces after the arrow: `(a, b) -> { ... }`. Then you can have an `if` and two returns.\n4. `Math.abs` gives the distance between two years."},{test:"PlaylistTest",cls:"Playlist",opens:["Playlist.java"],testing:"**Now, tests for Playlist.** `Playlist.java` opens when they are good enough.\n\nYour tests run on a correct `Playlist`, and then on 9 broken ones. Catch at least 7, with at least 6 tests.\n\n1. Make a comparator of your own in the test, such as one for the year. Then your tests do not need `Orders`.\n2. Sort three songs whose titles and years are in different orders.\n3. For stability, use five songs with only two different years.\n4. Use a comparator that returns 5 and -5, not 1 and -1.\n5. More than 50 songs, one, none, and null.\n6. To count compares, let your comparator add 1 to a counter: `long[] count = { 0 };` and then `count[0]++` inside the braces.",building:"**Your Playlist tests are accepted. Write Playlist.**\n\n1. It is your mergesort from Lab 11, with `by.compare(x, y)` in place of `x.compareTo(y)`.\n2. Pass the comparator along to your private methods.\n3. When is it right to take the song from the right side? Only if it is really smaller.\n\nWhen both sets of tests pass, press **Submit**. **Run main** sorts six songs in the order you pick. With `closest`, look at the songs from 1998 and 2002: they are just as close to 2000, and they stay in the order they had."}],starters:{"OrdersTest.java":la("Orders",`    @Test
    public void titles() {
        Song a = new Song("Copper Sky", "Ola Finch", 1996, 10);
        Song b = new Song("Lanterns", "Ola Finch", 2004, 20);
        assertTrue(Orders.byTitle().compare(a, b) < 0);
    }
`),"Orders.java":`import java.util.Comparator;

public class Orders {

    public static Comparator<Song> byTitle() {
        return (a, b) -> 0;
    }

    public static Comparator<Song> mostPlayed() {
        return (a, b) -> 0;
    }

    public static Comparator<Song> byArtistThenYear() {
        return (a, b) -> 0;
    }

    public static Comparator<Song> closestTo(int year) {
        return (a, b) -> 0;
    }
}
`,"PlaylistTest.java":la("Playlist",`    // The oldest song first.
    private static final Comparator<Song> YEAR = (a, b) -> Integer.compare(a.year(), b.year());

    @Test
    public void twoSongs() {
        Song a = new Song("Lanterns", "Ola Finch", 2004, 20);
        Song b = new Song("Copper Sky", "Ola Finch", 1996, 10);
        Song[] list = { a, b };
        Playlist.sort(list, YEAR);
        assertSame(b, list[0]);
    }
`,`
import java.util.Comparator;`),"Playlist.java":`import java.util.Comparator;

public class Playlist {

    public static void sort(Song[] a, Comparator<Song> by) {

    }
}
`}},ql={task:"fewest",n:14,unit:Ga,label:"Lab 14",title:"The Fewest Compares",topic:"How good any sort could ever be",main:{file:"Fewest.java",args:"3",label:"How many items",choices:["3","4","5"]},guide:ft("No row takes more compares than the page allows."),teach:`Mergesort takes about n lg n compares. Could a cleverer sort take half as many? In Lab 4 you saw a way to answer questions like that: count the results that have to be told apart.

### A tree of questions

A sort that only compares items is a list of questions, and each answer decides the next one. Here is one for three items. Follow an order down to its end:

[[fig tree]]

Three items can be in 3 x 2 x 1 = 6 orders. The tree needs an end for each one. If two orders came to the same end, the sort would do the same thing to both, and one would come out wrong.

### The lower bound

A tree with one question has at most 2 ends. With two in a row it has at most 4, and with k in a row at most 2 to the power k. So for n items, 2 to the power k has to be at least the number of orders:

| Items | Orders | Compares, at least | Why |
|---|---|---|---|
| 3 | 6 | 3 | 4 is too few, 8 is enough |
| 4 | 24 | 5 | 16 is too few, 32 is enough |
| 5 | 120 | 7 | 64 is too few, 128 is enough |

This holds for every sort that compares, even one that nobody has thought of yet. For big n, it comes to about n lg n. So mergesort is about as good as a sort can be.

[[ask 6 items have 720 orders. How many compares, at least? || 10. 2 to the power 9 is 512, which is too few, and 2 to the power 10 is 1,024.]]

### Can it be reached?

The bound says that fewer is impossible. It does not say that this many is possible. For 12 items it says 29, and it is known that every method needs 30 for some order. For 3, 4, and 5 items the bound can be reached, and you are going to do it.

The trick is to ask questions whose two answers are **about as likely**. A question that you can nearly guess the answer to tells you nearly nothing.

[[ask You have 3 items in order and one new one. Which should you compare it with first? || The middle one. After that, one more compare finds its place among the 4 places it could go: 2 x 2 = 4 answers.]]

[[ask And with 4 items in order and one new one? || There are 5 places, and two compares have only 4 results. So it takes 3. That wastes some, because three compares could tell 8 places apart.]]

Based on section 2.2 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 279 to 282.`,read:"A `Row` is the same as in Lab 7. You can compare two items and swap two items.\n\n| | what it does |\n|---|---|\n| `new Row(3, 1, 2)` | A row. For your tests. |\n| `int length()` | How many items there are. |\n| `boolean less(int i, int j)` | Is the item at i smaller than the item at j? This is what counts. |\n| `void swap(int i, int j)` | Swaps two items. Swaps are free here. |\n| `long compares()`, `boolean isSorted()` | For your tests. |\n\n**You write** three methods in `Fewest`. Each one puts a row of exactly that many items in order.\n\n| | Most compares, for any order |\n|---|---|\n| `public static void sort3(Row r)` | 3 |\n| `public static void sort4(Row r)` | 5 |\n| `public static void sort5(Row r)` | 7 |\n\nItems can be equal. A row of another length, or null, is an `IllegalArgumentException`. You may use `java.lang`, `StdIn`, and `StdOut`.",gates:[{test:"FewestTest",cls:"Fewest",opens:["Fewest.java"],testing:"**First, tests for Fewest.** `Fewest.java` opens when they are good enough.\n\nYour tests run on a correct `Fewest`, where all of them must pass. Then they run on 10 broken ones. Catch at least 7, with at least 5 tests.\n\n1. Some of the broken ones are wrong for only one order. So try **every** order. For 3 items, three loops that each go from 0 to 2 try every row there is, equal items and all.\n2. For each row, check `isSorted()` and `compares()`. A correct class may use all 3, 5, or 7.\n3. Do the same for 4 and 5 items.\n4. Then a row of the wrong length, and null.",building:"**Your tests are accepted. Write Fewest.**\n\n1. A private method helps: compare the items at i and j, and swap them if they are the wrong way around.\n2. `sort3` is insertion sort. **Run main** shows how many compares each order takes.\n3. `sort4`: insertion sort takes up to 6. Compare two pairs first. Then find the smallest of all four, and the largest. What is left?\n4. `sort5`: this one is hard. Compare two pairs, and then the larger items of the two pairs. Now three items are in order, and you know something about a fourth. Put the **fifth** one in first, by halving. Then put in the fourth.\n5. In `sort5`, each of the last two items takes 2 compares, never 3. Work out why on paper before you write it.\n\n`sort3` and `sort4` alone earn most of the points. Press **Submit** at any time."}],starters:{"FewestTest.java":la("Fewest",`    @Test
    public void oneOrder() {
        Row r = new Row(3, 1, 2);
        Fewest.sort3(r);
        assertTrue(r.isSorted());
    }
`),"Fewest.java":`public class Fewest {

    public static void sort3(Row r) {

    }

    public static void sort4(Row r) {

    }

    public static void sort5(Row r) {

    }
}
`}};var Qa="quick",Ua=(e,t)=>`import static org.junit.Assert.*;

import org.junit.Test;

public class ${e}Test {

${t}
    // A test for an exception looks like this:
    //     @Test(expected = IllegalArgumentException.class)
    //     public void nameOfTheTest() { ... one line that should throw ... }

}
`,mr=e=>`| | what it does |
|---|---|
| \`new Row(3, 1, 2)\` | A row. For your tests. An array works too: \`new Row(numbers)\`. |
| \`int length()\` | How many items there are. |
${e}
| \`void swap(int i, int j)\` | Swaps two items. |
| \`long compares()\`, \`boolean isSorted()\` | For your tests. |
| \`String toString()\` | The items, such as \`[1, 2, 3]\`. Only for your tests. |`,_l="| `boolean less(int i, int j)` | Is the item at i smaller than the item at j? |",Va="For luck, use `Math.random()`, `java.util.Random`, or `StdRandom`.",Pl={task:"quick",n:15,unit:Qa,label:"Lab 15",title:"Quicksort",topic:"Partitioning, and why the shuffle matters",main:{file:"Quick.java",args:"go",label:"what to run",choices:["go"]},guide:ft("`partition` and `sort` do not compare too often."),teach:`Mergesort makes about as few compares as a sort can, and it needs a second array. **Quicksort** works inside the row it is given. Java uses a kind of quicksort when you sort an array of \`int\`.

### Partitioning

Pick one item, the **pivot**. Move the smaller items to its left and the bigger ones to its right. Now the pivot is in its final place, before anything else is in order:

[[fig partition]]

i looks for an item that belongs on the right. j looks for one that belongs on the left. When both have stopped, swap the two.

[[ask i and j also stop at items that are equal to the pivot, and swap them. Is that a waste? || It looks like one. Try the row with many equal items: the pivot ends up in the middle. If i went past equal items, the pivot would end up at one end.]]

### Sorting

Partition the row. Then sort the left part and the right part the same way. There is nothing to merge, because everything on the left is already smaller than everything on the right.

[[fig quicksort]]

### The best case and the worst case

If every pivot lands in the middle, there are lg n levels, and each level costs about n compares. That is n lg n, like mergesort.

Now choose the row that is in order already. The pivot is the smallest item every time, so each partition takes only one item off. That is n + (n - 1) + (n - 2) + ..., about n\xB2 / 2.

[[ask 1,000,000 items that are in order already, at a billion compares a second. How long does that take? || 500 billion compares, so more than 8 minutes. It is also 1,000,000 calls deep, and Java runs out of stack long before the end.]]

### The shuffle

Rows that are in order already are common. So **shuffle first**. Then it does not matter what the row looked like, and only bad luck could make it slow:

| n = 1,000,000 | Compares |
|---|---|
| Mergesort, at most | 20 million |
| Quicksort with a shuffle, usually | 25 million |
| Quicksort with no shuffle, on a row in order | 500 billion |

On average it is about 1.39 n lg n. Going over 2n lg n almost never happens, even once in 100,000 runs.

[[ask Mergesort makes fewer compares. Why is quicksort often faster? || A compare is not all of the work. Mergesort copies every item to another array and back on every level. Quicksort only moves the items that are on the wrong side.]]

Quicksort is **not stable**. The swaps are long, and equal items jump over each other.

Based on section 2.3 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 288 to 296.`,read:`A \`Row\` is the same as in Lab 7. You can only compare and swap, so there is no second array.

${mr(_l)}

**You write** two methods in \`Quick\`.

| | what it promises |
|---|---|
| \`public static int partition(Row r, int lo, int hi)\` | The pivot is the item at \`lo\`. Moves the items from \`lo\` to \`hi\` around, and returns the place where the pivot ends up. Nothing to its left is bigger, and nothing to its right is smaller. The items before \`lo\` and after \`hi\` stay the same. |
| \`public static void sort(Row r)\` | Puts the whole row in order. |

- With n items from \`lo\` to \`hi\`, \`partition\` makes at most **n + 1** compares.
- \`sort\` makes at most **2n lg n** compares, with lg n rounded up, for **any** row: in order, in reverse, or all the same. That is 20,000 for 1,000 items.
- \`sort\` takes an empty row. Null is an \`IllegalArgumentException\`.

${Va} Nothing else from \`java.util\`.`,gates:[{test:"QuickTest",cls:"Quick",opens:["Quick.java"],testing:"**First, tests for Quick.** `Quick.java` opens when they are good enough.\n\nYour tests run on a correct `Quick`, where all of them must pass. Then they run on 14 broken ones, some with a broken `partition` and some with a broken `sort`. Catch at least 10, with at least 7 tests.\n\n1. A correct `partition` can leave the items on each side in any order. So do not check the whole row. Check the place that it returns, and the item that is there.\n2. That place depends only on how many items are smaller than the pivot, if no other item is equal to it. Choose rows where you know it.\n3. Partition a part in the middle of a longer row. The items on both sides of it stay the same.\n4. Try a row where the last item is the smallest, and count compares: `r.compares()` is at most n + 1.\n5. For `sort`: no items, null, and more than 100 items.\n6. Sort 5,000 items that are in order already, and 5,000 that are all the same. Check the compares each time. A correct sort may use all 2n lg n.\n7. Press **Check my tests**.",building:"**Your tests are accepted. Write Quick.**\n\n1. `partition`: start with `i = lo` and `j = hi + 1`. Move each one **before** you compare.\n2. i can run off the right end, so check it. j cannot run off the left end. Why not?\n3. Stop when i and j have met or passed each other. Then one last swap puts the pivot in its place. Is that place i or j?\n4. `sort`: shuffle the row with `swap`, as in Lab 9. Then call a private method that sorts from `lo` to `hi`.\n5. **Run main** shows one partition, and then the compares as n grows. Take the shuffle out for a moment and run it again.\n\n**Challenge, not graded:** 1,000,000 random items with at most 1.15 n lg n compares, about 23 million. Look at three items first, and use the middle one of them as the pivot."}],starters:{"QuickTest.java":Ua("Quick",`    @Test
    public void pivotInTheMiddle() {
        Row r = new Row(3, 5, 1, 4, 2);
        assertEquals(2, Quick.partition(r, 0, 4));
    }
`),"Quick.java":`public class Quick {

    // The pivot is the item at lo.
    public static int partition(Row r, int lo, int hi) {
        return lo;
    }

    public static void sort(Row r) {

    }
}
`}},Ol={task:"select",n:16,unit:Qa,label:"Lab 16",title:"Selection",topic:"The middle item, or the first ten, without sorting",main:{file:"Select.java",args:"kth",label:"what to run",choices:["kth","fastest"]},guide:ft("`kth` and `fastest` do not compare too often."),teach:`A race has 100,000 runners. What was the middle time? Who are the ten fastest? You could sort all of the times, and then look. That does far more work than the question needs.

### Half of quicksort

Partition the row once. The pivot is in its final place, and you know which place that is. If you are looking for place 50,000 and the pivot landed in place 70,000, the answer is on the left. The right side does not matter any more.

[[fig kth]]

Quicksort works on both sides. **Quickselect** works on one side, and forgets the other.

[[ask This looks like binary search. What is different? || Binary search needs a row that is in order, and one look rules out half. Here the row is mixed up, so ruling out a side takes a look at every item that is left.]]

### Why it is about n, and not n lg n

If every pivot cut the row in half, the compares would be

n + n/2 + n/4 + n/8 + ...

However long you go on, that sum never gets to 2n. Real pivots are not that good. Finding the middle item takes about **3.4 n** compares on average, and the smallest or the largest takes about 2n.

| n = 1,000,000 | Compares, about |
|---|---|
| Sort everything first | 25,000,000 |
| Quickselect, the middle item | 3,400,000 |

[[ask What is the worst case, and what keeps you safe from it? || The pivot is always the smallest or the largest item that is left, and that takes n\xB2 / 2. Luck keeps you safe: shuffle first, or pick each pivot at random.]]

### The first ten

After you have found place 9, the ten smallest items are in places 0 to 9, because everything smaller is on the left. They are not in order yet. But now only ten items need sorting.

[[ask You want the first m of n in order. What does it cost? || About n to select them, and m lg m to sort them. When m is small, the sorting costs next to nothing.]]

Based on sections 2.3 and 2.5 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 345 to 347.`,read:`A \`Row\` is the same as in Lab 15.

${mr(_l)}

**You write** two methods in \`Select\`.

| | what it promises |
|---|---|
| \`public static void kth(Row r, int k)\` | Afterwards, place k holds the item that would be there if the row were in order. Nothing to its left is bigger, and nothing to its right is smaller. |
| \`public static void fastest(Row r, int m)\` | Afterwards, places 0 to m - 1 hold the m smallest items, in order. |

- Places count from 0. So \`kth(r, 0)\` puts the smallest item first.
- With n items, \`kth\` makes at most **10n** compares. A good one needs about 3.4n, so even bad luck stays under the limit.
- \`fastest\` makes at most **10n + 2m lg m** compares, with lg m rounded up.
- Both limits hold for any row: in order, in reverse, or all the same.
- k goes from 0 to n - 1, and m from 0 to n. Anything else is an \`IllegalArgumentException\`, and so is null.

${Va} Nothing else from \`java.util\`.`,gates:[{test:"SelectTest",cls:"Select",opens:["Select.java"],testing:"**First, tests for Select.** `Select.java` opens when they are good enough.\n\nYour tests run on a correct `Select`, where all of them must pass. Then they run on 14 broken ones, some with a broken `kth` and some with a broken `fastest`. Catch at least 10, with at least 7 tests.\n\n1. How do you find out which item is at place k? Use `less`: every item before k must not be bigger, and every item after k must not be smaller. Write a private method that checks this.\n2. Try the first place, the last place, and one in between. Use more than 100 items once.\n3. For `fastest`, check that places 0 to m - 1 are in order, and that nothing after them is smaller.\n4. Is it faster than sorting? For 100,000 random items, sorting takes about 20n compares. A correct `kth` takes at most 10n. Read `r.compares()` before you use `less` yourself.\n5. Do the same for 5,000 items in order, and for 5,000 that are all the same.\n6. m = 0 is allowed. k = n is not. And null.",building:"**Your tests are accepted. Write Select.**\n\n1. Bring your `partition` from Lab 15, as a private method. Try to write it without looking first.\n2. `kth`: no recursion is needed. Keep `lo` and `hi`. Partition, look where the pivot landed, and move one of them.\n3. Before each partition, swap a random item to `lo`. Or shuffle the whole row once.\n4. `fastest`: call `kth` first. Which k? Then sort a small part with quicksort.\n5. **Run main** shows the compares for bigger and bigger rows. The number in the column compares / n stays about the same.\n\nPress **Submit** when your tests pass."}],starters:{"SelectTest.java":Ua("Select",`    @Test
    public void smallestFirst() {
        Row r = new Row(4, 2, 5, 1, 3);
        Select.kth(r, 0);
        for (int i = 1; i < 5; i++) assertTrue(r.less(0, i));
    }
`),"Select.java":`public class Select {

    public static void kth(Row r, int k) {

    }

    public static void fastest(Row r, int m) {

    }
}
`}},Rl={task:"equals",n:17,unit:Qa,label:"Lab 17",title:"Equal Items",topic:"Quicksort in three parts, and which sort to use when",main:{file:"Quick3.java",args:"go",label:"what to run",choices:["go"]},guide:ft("`partition` and `sort` do not compare too often."),teach:`Sort a million people by the month they were born. There are only 12 different values, so nearly everything is equal to something else. Quicksort from Lab 15 does not notice. It goes on splitting parts where every item is the same.

### Three parts

In Lab 10 you put stripes of three colors in order, in one pass. Now the colors are **smaller than the pivot**, **equal to it**, and **bigger**:

| lo to lt - 1 | lt to i - 1 | i to gt | gt + 1 to hi |
|---|---|---|---|
| smaller | equal | not looked at yet | bigger |

[[fig threeway]]

Everything that is equal to the pivot is in its final place, all at once. Only the smaller part and the bigger part are left to sort.

[[ask Every item is the same. How many compares does the whole sort take? || n - 1. One pass puts everything in the middle part, and nothing is left to sort.]]

### Fewer values, less work

An item is done as soon as a pivot of its own value comes up. With 12 different values, that takes a few passes, however many items there are:

| Different values among 1,000,000 | Compares, about |
|---|---|
| 1 | 1,000,000 |
| 2 | 1,500,000 |
| 12 | 4,000,000 |
| All different | 25,000,000 |

[[ask Lab 14 says that no sort can beat about n lg n compares. How can this one take only n? || Lab 14 counted the orders of n different items. When many are equal, there are far fewer orders to tell apart. With all of them equal, there is only one.]]

### Which sort, when?

| | Compares | Stable | Extra memory |
|---|---|---|---|
| Selection sort | n\xB2 / 2, always | No | None |
| Insertion sort | n to n\xB2 / 2 | Yes | None |
| Mergesort | At most n lg n | Yes | A second array |
| Quicksort | About 1.39 n lg n, with luck | No | Next to none |
| Quicksort in three parts | n to 1.39 n lg n, with luck | No | Next to none |

- A row that is short or nearly in order: insertion sort.
- Equal items have to keep their order: mergesort.
- Numbers, and a lot of them: quicksort.

[[ask Arrays.sort in Java uses a kind of quicksort for an int[], and a kind of mergesort for objects. Why not the same for both? || Nobody can tell two equal ints apart, so stable means nothing for them, and quicksort saves the memory. Two equal objects can differ in other ways, so there a stable sort matters.]]

Based on sections 2.3 and 2.5 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. For more, read pages 298 to 301, and page 342.`,read:`This \`Row\` has \`compare\` in place of \`less\`. One call tells you which of the three it is.

${mr("| `int compare(int i, int j)` | Under 0 if the item at i is smaller than the item at j, 0 if they are equal, over 0 if it is bigger. |")}

**You write** two methods in \`Quick3\`.

| | what it promises |
|---|---|
| \`public static int[] partition(Row r, int lo, int hi)\` | The pivot is the item at \`lo\`. Puts the smaller items first, then the ones that are equal to it, then the bigger ones. Returns two places: the first and the last item that is equal to the pivot. The items before \`lo\` and after \`hi\` stay the same. |
| \`public static void sort(Row r)\` | Puts the whole row in order. |

- With n items from \`lo\` to \`hi\`, \`partition\` makes at most **n - 1** compares.
- With d different values in the row, \`sort\` makes at most **2n(lg d + 1)** compares, with lg d rounded up. That is 2n when every item is the same, and 10n for 12 values.
- This holds for any row, in order or not.
- \`sort\` takes an empty row. Null is an \`IllegalArgumentException\`.

${Va} Nothing else from \`java.util\`.`,gates:[{test:"Quick3Test",cls:"Quick3",opens:["Quick3.java"],testing:"**First, tests for Quick3.** `Quick3.java` opens when they are good enough.\n\nYour tests run on a correct `Quick3`, where all of them must pass. Then they run on 13 broken ones. Catch at least 9, with at least 7 tests.\n\n1. For `partition`, use rows where the pivot comes up two or three times. `assertArrayEquals(new int[] { 2, 4 }, ...)` checks both places.\n2. Then check the row: `r.compare(i, 2)` is under 0 before place 2, 0 from 2 to 4, and over 0 after that. A correct class can leave the smaller ones in any order, and the bigger ones too.\n3. Put two bigger items at the end of the part, so that one bigger item comes back in a swap for another.\n4. Partition a part in the middle of a longer row.\n5. Count the compares of one `partition`.\n6. Sort 5,000 items that are all the same, with at most 10,000 compares. Then 5,000 different ones that are in order already.\n7. More than 100 items, none, and null.",building:"**Your tests are accepted. Write Quick3.**\n\n1. Draw a row on paper with `lt`, `i`, and `gt` at the start. What is unknown?\n2. The pivot is always at `lt`, so compare i with `lt`. Call `compare` once for each item, and keep the answer in a variable.\n3. Three cases, and two of them swap. In one of the three, i does not move.\n4. `sort`: shuffle, or pick each pivot at random. The recursion skips everything from `lt` to `gt`.\n5. **Run main** sorts 100,000 items with more and more different values.\n\nPress **Submit** when your tests pass."}],starters:{"Quick3Test.java":Ua("Quick3",`    @Test
    public void threeFives() {
        Row r = new Row(5, 9, 5, 1, 5);
        assertArrayEquals(new int[] { 1, 3 }, Quick3.partition(r, 0, 4));
    }
`),"Quick3.java":`public class Quick3 {

    // The pivot is the item at lo. Returns the first and the last place of the items that are equal to it.
    public static int[] partition(Row r, int lo, int hi) {
        return new int[] { lo, lo };
    }

    public static void sort(Row r) {

    }
}
`}},Ll={task:"jars",n:18,unit:Qa,label:"Lab 18",title:"Lids and Jars",topic:"Partitioning when you cannot compare two of a kind",main:{file:"Match.java",args:"go",label:"what to run",choices:["go"]},guide:ft("`fit` is not called too often."),teach:`A box has n jars and n lids, all of different sizes. Each lid fits exactly one jar. The sizes are so close that you cannot tell which of two lids is bigger by looking at them. The same goes for two jars. All you can do is **try a lid on a jar**: it is too small, it fits, or it is too big.

Put every lid on its jar.

### The slow way

Take a lid and try the jars until one fits. Then take the next lid. That is about n\xB2 / 4 tries, and for 100,000 jars it is 2.5 billion.

[[ask Why not sort the lids, sort the jars, and put them side by side? || Every sort so far compares two items of the same kind. Here you cannot compare a lid with a lid.]]

### What one lid can tell you

Try one lid on every jar. That finds its jar, and it does more: each other jar is now known to be smaller or bigger. The lid was a **pivot** for the jars.

Now the lids are still mixed up. But you have a jar that you know something about.

[[ask What can you do with the jar that fits? || Try every other lid on it. A lid that is too small for it belongs with the small jars, and a lid that is too big belongs with the big jars.]]

[[fig jars]]

After about 2n tries, one pair is done, and the rest has become two smaller boxes that have nothing to do with each other. That is quicksort, with two rows that are partitioned by each other.

[[ask Which lid should go first? || A random one. If you always take the first, and the lids are in order, every split is as bad as it can be.]]

### How few tries could it be?

Count the results, as in Lab 14. n lids can belong to n jars in 1 x 2 x 3 x ... x n ways. One try has **three** answers, so k tries can tell at most 3 to the power k apart.

[[ask 4 lids can go on 4 jars in 24 ways. How many tries, at least? || 3. Two tries have at most 9 results, and three have 27. For big n this grows like n lg n, so no method can do much better than yours.]]

Based on exercise 2.3.15 in *Algorithms*, by Robert Sedgewick and Kevin Wayne. Read page 305.`,read:`| | what it does |
|---|---|
| \`new Jars(lids, jars)\` | A box, from two arrays with the same sizes in them. For your tests. |
| \`Jars.mixed(n)\` | n lids and n jars, mixed up. For your tests. |
| \`int length()\` | How many jars there are. There are just as many lids. |
| \`int fit(int lid, int jar)\` | Tries the lid at one place on the jar at another. Under 0 if the lid is too small, 0 if it fits, over 0 if it is too big. This is what counts. |
| \`void swapLids(int i, int j)\`, \`void swapJars(int i, int j)\` | Swaps two lids, or two jars. |
| \`long tries()\` | How many times \`fit\` was called. For your tests. |
| \`boolean isMatched()\` | Does every lid fit the jar at the same place? For your tests. |

**You write** one method in \`Match\`: \`public static void match(Jars j)\`.

- Afterwards, the lid at each place fits the jar at that place. The pairs can be in any order.
- With n jars, it calls \`fit\` at most **4n lg n** times, with lg n rounded up. That is 40,000 for 1,000 jars.
- This holds however the lids and jars are mixed up, and also if they are in order already.
- An empty box is fine. Null is an \`IllegalArgumentException\`.

${Va} Nothing else from \`java.util\`.`,gates:[{test:"MatchTest",cls:"Match",opens:["Match.java"],testing:`**First, tests for Match.** \`Match.java\` opens when they are good enough.

Your tests run on a correct \`Match\`, where all of them must pass. Then they run on 10 broken ones. Catch at least 7, with at least 5 tests.

1. Match a few lids and jars that you mixed up yourself.
2. Use \`Jars.mixed(n)\` for many small boxes. A broken class can be lucky once, so use a loop.
3. More than 50 jars, none, and null.
4. Count tries for 3,000 jars. The limit is 4 x 3,000 x 12.
5. The same with 3,000 lids and jars that are in order already.`,building:`**Your tests are accepted. Write Match.**

1. Write a private method for the places \`lo\` to \`hi\`, as in quicksort.
2. Swap a random lid to \`lo\`. Partition the jars with it, in three parts, as in Lab 17. The middle part has one jar.
3. Remember where that jar is now. Partition the lids with it. Take care that you do not lose track of the lid that you know fits.
4. The lid and its jar have to end up at the same place. Which place is that?
5. Do the same for the places to its left, and to its right.

If it gets confusing, use seven scraps of paper for the lids and seven for the jars. **Run main** shows a box of seven, and then the tries as n grows. Press **Submit** when your tests pass.`}],starters:{"MatchTest.java":Ua("Match",`    @Test
    public void three() {
        Jars j = new Jars(new int[] { 2, 3, 1 }, new int[] { 1, 2, 3 });
        Match.match(j);
        assertTrue(j.isMatched());
    }
`),"Match.java":`public class Match {

    public static void match(Jars j) {

    }
}
`}};var Bl={"mixed up":[5,2,8,1,7,3,6,4],"in order":[1,2,3,4,5,6,7,8],"in reverse":[8,7,6,5,4,3,2,1],"nearly in order":[1,2,4,3,5,6,8,7]},Nl={"mixed up":[9,4,12,7,1,11,3,8,13,2,6,10,5],"in order":[1,2,3,4,5,6,7,8,9,10,11,12,13],"in reverse":[13,12,11,10,9,8,7,6,5,4,3,2,1],"small and large mixed":[1,8,2,9,3,10,4,11,5,12,6,13,7]};function fu(e,t){let n=[...e],s=[],a=0,o=0,r=()=>!1,i=(l,h=[],d="")=>s.push({a:[...n],on:h,kind:d,say:l,c:a,s:o,done:n.map((p,c)=>r(c))});return i("The start."),t({a:n,less(l,h,d){a++;let p=n[l]<n[h];return i(`Is ${n[l]} less than ${n[h]}? ${p?"Yes":"No"}.${d?" "+d(p):""}`,[l,h],"compare"),p},swap(l,h,d){[n[l],n[h]]=[n[h],n[l]],o++,i(d||`Swap ${n[h]} and ${n[l]}.`,[l,h],"swap")},say:i,settle(l){r=l}}),r=()=>!0,i(`In order, after ${a} compares and ${o} swap${o===1?"":"s"}.`),s}var gu={selection:({a:e,less:t,swap:n,say:s,settle:a})=>{for(let o=0;o<e.length-1;o++){let r=o;for(let i=o+1;i<e.length;i++)t(i,r,l=>l?`${e[i]} is the smallest so far.`:`${e[r]} is still the smallest.`)&&(r=i);r!==o?n(o,r,`${e[r]} is the smallest of the rest. Swap it into place ${o+1}.`):s(`${e[o]} is the smallest of the rest, and it is in its place.`),a(i=>i<=o)}},insertion:({a:e,less:t,swap:n,say:s,settle:a})=>{for(let o=1;o<e.length;o++){a(r=>r<o),s(`The next item is ${e[o]}. Everything to its left is in order.`,[o]);for(let r=o;r>0&&t(r,r-1,i=>i?"It has to go further left.":"It stays here.");r--)n(r,r-1)}},bubble:({a:e,less:t,swap:n,say:s,settle:a})=>{let o=!0;for(let r=e.length;o&&r>1;r--){o=!1;for(let i=1;i<r;i++)t(i,i-1)&&(n(i,i-1),o=!0);a(i=>i>=r-1),s(o?`End of a pass. ${e[r-1]} is in its place.`:"A pass with no swaps, so everything is in order.")}},shell:({a:e,less:t,swap:n,say:s})=>{for(let a of[4,1]){s(a>1?`Step ${a}. Compare items that are ${a} apart.`:"Step 1. This is insertion sort, on a row that is nearly in order.");for(let o=a;o<e.length;o++)for(let r=o;r>=a&&t(r,r-a);r-=a)n(r,r-a);s(`The row is ${a}-sorted.`)}}},to=(e,t)=>{let n=e.a.length,s=34,a=118,o=Math.max(...e.a);return`<svg viewBox="0 0 ${n*s} ${a+40}" role="img" aria-label="${O(e.a.join(", "))}">${e.a.map((r,i)=>{let l=12+r/o*(a-16),h=e.on.includes(i);return`<g class="bar ${h?e.kind||"next":e.done[i]?"done":""}"><rect x="${i*s+3}" y="${a-l}" width="${s-6}" height="${l}" rx="3"/><text x="${i*s+s/2}" y="${a+16}">${r}</text>${h?`<text class="mark" x="${i*s+s/2}" y="${a+34}">${e.kind==="swap"?"\u2194":"\u25B2"}</text>`:""}</g>`}).join("")}</svg>`},Ka=e=>({inputs:Object.keys(e==="shell"?Nl:Bl),frames:t=>fu((e==="shell"?Nl:Bl)[t],gu[e]),draw:to,count:t=>`${t.c} compare${t.c===1?"":"s"}, ${t.s} swap${t.s===1?"":"s"}`}),wu={inputs:["one shuffle","another one","and another"],frames:()=>{let e=[1,2,3,4,5,6],t=[{a:[...e],on:[],kind:"",say:"Six cards in order.",done:e.map(()=>!1)}];for(let n=1;n<e.length;n++){let s=Math.floor(Math.random()*(n+1)),a=e.map((o,r)=>r<=n);t.push({a:[...e],on:[n],kind:"next",say:`Card ${n+1}. Pick one of the first ${n+1} places, each with the same chance.`,done:e.map((o,r)=>r<n)}),[e[n],e[s]]=[e[s],e[n]],t.push({a:[...e],on:n===s?[n]:[n,s],kind:"swap",say:n===s?`Place ${s+1}, where it is already. It stays, and that is allowed.`:`Place ${s+1}. Swap.`,done:a})}return t.push({a:[...e],on:[],kind:"",say:"All 720 orders had the same chance.",done:e.map(()=>!0)}),t},draw:to,count:()=>""},Fl={"mixed up":[2,0,1,2,0,1,0,2,1],"in reverse":[2,2,2,1,1,1,0,0,0],"two colors":[1,0,1,1,0,1,0,0,1]},yu={inputs:Object.keys(Fl),frames:e=>{let t=[...Fl[e]],n=[],s=0,a=0,o=t.length-1,r=0,i=0,l=h=>n.push({a:[...t],lo:s,i:a,hi:o,say:h,looks:r,swaps:i});for(l("Nothing is known yet. Everything from i to high is unknown.");a<=o;){r++;let h=t[a];h===0?([t[a],t[s]]=[t[s],t[a]],i++,s++,a++,l("A 0. Swap it to low. Both low and i move on, because what came back is a 1 or the same stripe.")):h===2?([t[a],t[o]]=[t[o],t[a]],i++,o--,l("A 2. Swap it to high. Only high moves, because what came back has not been looked at.")):(a++,l("A 1. It is in the middle already. Move on."))}return l("i has passed high, so nothing is unknown. Done."),n},draw:e=>{let n=e.a.length,s=[["low",e.lo],["i",e.i],["high",e.hi]];return`<svg viewBox="0 0 ${n*40+40} 112" role="img" aria-label="${e.a.join(", ")}">${e.a.map((a,o)=>`<g class="stripe c${a}${o>=e.i&&o<=e.hi?" unknown":""}"><rect x="${o*40+2}" y="4" width="36" height="56" rx="3"/><text x="${o*40+40/2}" y="38">${a}</text></g>`).join("")}${s.map(([a,o],r)=>`<text class="mark" x="${o*40+40/2}" y="${76+15*r}">\u25B2 ${a}</text>`).join("")}</svg>`},count:e=>`${e.looks} look${e.looks===1?"":"s"}, ${e.swaps} swap${e.swaps===1?"":"s"}`},zl=22,Jl=([e,t])=>[e*zl+14,190-t*zl],Wl=(e,t,n)=>Math.sign((t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0])),eo=(e,t)=>`<polyline class="${t}" points="${e.map(n=>Jl(n).join(",")).join(" ")}"/>`,Xl=(e,t,n="")=>{let[s,a]=Jl(e);return`<g class="pin ${t}"><circle cx="${s}" cy="${a}" r="5"/>${n?`<text x="${s+8}" y="${a-7}">${n}</text>`:""}</g>`},bu=[["a left turn: 1",[1,1],[6,2],[8,6]],["a right turn: -1",[1,5],[5,7],[9,4]],["straight on: 0",[1,1],[4,3],[7,5]]],vu={inputs:[],frames:()=>bu.map(([e,...t])=>({p:t,say:`From a to b to c is ${e}.`})),draw:e=>`<svg viewBox="0 -14 262 210" role="img" aria-label="${O(e.say)}">${eo(e.p.slice(0,2),"edge")}${eo(e.p.slice(1),"edge new")}${e.p.map((t,n)=>Xl(t,"corner","abc"[n])).join("")}</svg>`,count:()=>""},fr=[[3,1],[8,2],[10,5],[6,3],[9,7],[6,5],[5,8],[4,4],[2,7],[1,4]],ku={inputs:[],frames:()=>{let e=fr.reduce((o,r)=>r[1]<o[1]||r[1]===o[1]&&r[0]<o[0]?r:o),t=fr.filter(o=>o!==e).sort((o,r)=>-Wl(e,o,r)),n=[],s=[e],a=(o,r)=>n.push({h:[...s],next:r,say:o,order:n.length?t:[],s:e});return a("Find the lowest pin. It has to be a corner."),a("Sort the other pins by their angle from it, counterclockwise. The numbers show the order."),t.forEach((o,r)=>{for(;s.length>1&&Wl(s[s.length-2],s[s.length-1],o)<=0;)a(`Going to pin ${r+1} is not a left turn, so the last corner was not a corner after all. Take it off.`,o),s.pop();s.push(o),a(`Pin ${r+1} is a left turn. Put it on.`)}),n.push({h:[...s,e],say:`Back at the start. The hull has ${s.length} corners.`,order:t,s:e}),n},draw:e=>`<svg viewBox="0 -14 262 210" role="img" aria-label="${e.h.length} pins on the hull so far">${eo(e.h,"edge")}${e.next?eo([e.h[e.h.length-1],e.next],"edge bad"):""}${fr.map(t=>Xl(t,e.h.includes(t)?"corner":e.next===t?"next":"",t===e.s?"start":e.order.includes(t)?String(e.order.indexOf(t)+1):"")).join("")}</svg>`,count:()=>""},Ja=e=>Math.round(e).toLocaleString("en-US"),xu=(e,t,n)=>`<table class="figtable"><thead><tr>${e.map(s=>`<th>${s}</th>`).join("")}</tr></thead><tbody>${t.map((s,a)=>`<tr class="${a===n?"now":""}">${s.map(o=>`<td>${o}</td>`).join("")}</tr>`).join("")}</tbody></table>`,Hl={"n\xB2":[e=>e*e,"near 4, which is 2 to the power 2"],"n\xB3":[e=>e**3,"near 8, which is 2 to the power 3"],n:[e=>5*e,"near 2, which is 2 to the power 1"],"n lg n":[e=>e*Math.log2(e),"a little above 2, and it keeps coming down slowly. That is the lg n"],"lg n":[e=>10*Math.log2(e),"a little above 1. Doubling n adds only a few steps"],"n, with a slow start":[e=>3e3+5*e,"near 2 in the end. The first rows would have fooled you"]},$u={inputs:Object.keys(Hl),frames:e=>{let[t,n]=Hl[e],s=[],a=[["16",Ja(t(16)),""]];s.push({l:a,say:"Run it at n = 16. One number says nothing about growth."});for(let o=32;o<=8192;o*=2){let r=t(o)/t(o/2);a=[...a,[Ja(o),Ja(t(o)),r.toFixed(2)]],s.push({l:a,say:`Double n to ${Ja(o)}. The steps are ${r.toFixed(2)} times what they were.`})}return s.push({l:a,say:`The ratio settles ${n}.`}),s},draw:e=>xu(["n","steps","ratio"],e.l.slice(-6),Math.min(5,e.l.length-1)),count:()=>""},Za=8,Yl={"j from 0 to 4":[[...Array(Za).keys()],()=>5,"8 rows of 5 make 40. For any n it is 5n."],"j from 0 to i":[[...Array(Za).keys()],e=>e+1,"1 + 2 + ... + 8 = 36, which is 8 x 9 / 2. The dots fill about half of a square."],"j doubles: 1, 2, 4, 8":[[...Array(Za).keys()],()=>4,"8 rows of 4 make 32. The inside loop runs lg n + 1 times."],"i doubles, j below i":[[1,2,4,8],e=>e,"1 + 2 + 4 + 8 = 15. It looks like n lg n, and it is less than 2n. The last row is more than all of the others together."]},Tu={inputs:Object.keys(Yl),frames:e=>{let[t,n,s]=Yl[e],a=[{l:[],t:0,say:"n is 8. Each dot is one step. Each row is one value of i."}],o=0,r=[];for(let i of t)r.push([i,n(i)]),o+=n(i),a.push({l:[...r],t:o,say:`i = ${i}. The inside loop runs ${n(i)} time${n(i)===1?"":"s"}.`});return a.push({l:[...r],t:o,say:s}),a},draw:e=>`<svg viewBox="0 0 270 ${Za*22+8}" role="img" aria-label="${e.t} steps so far">${e.l.map(([t,n],s)=>`<text class="rowname" x="34" y="${s*22+19}">i = ${t}</text>${Array.from({length:n},(a,o)=>`<circle class="${s===e.l.length-1?"new":""}" cx="${72+o*23}" cy="${s*22+14}" r="7"/>`).join("")}`).join("")}</svg>`,count:e=>`${e.t} step${e.t===1?"":"s"}`},ha=(e,{gone:t=()=>!1,hit:n=()=>!1,marks:s=[],cls:a=()=>""})=>{let o=Math.min(40,420/e.length);return`<svg viewBox="0 0 ${e.length*o+4} ${44+15*Math.max(1,s.length)}" role="img" aria-label="${O(e.join(", "))}">${e.map((r,i)=>`<g class="cell ${t(i)?"gone":n(i)?"hit":""} ${a(i)}"><rect x="${i*o+2}" y="3" width="${o-4}" height="28" rx="3"/><text x="${i*o+o/2}" y="22">${O(r)}</text></g>`).join("")}${s.map(([r,i],l)=>i<0||i>=e.length?"":`<text class="mark" x="${i*o+o/2}" y="${45+15*l}">\u25B2 ${r}</text>`).join("")}</svg>`},Gl=[3,8,12,17,23,29,34,41,47,52,58,66,71,80,95],Su={inputs:["look for 23","look for 95","look for 60, which is not there"],frames:e=>{let t=+e.match(/\d+/)[0],n=[{lo:0,hi:14,m:-1,c:0,say:`Where is ${t}? It could be anywhere in these 15 places.`}],s=0,a=14,o=0;for(;s<=a;){let r=s+a>>1;o++;let i=Gl[r];if(n.push({lo:s,hi:a,m:r,c:o,say:`Look in the middle: ${i}. ${i===t?"Found it.":i<t?"That is too small, so everything up to it is out.":"That is too big, so everything from it on is out."}`}),i===t)return n;i<t?s=r+1:a=r-1}return n.push({lo:s,hi:a,m:-1,c:o,say:`Nothing is left, so ${t} is not there. It took ${o} looks to be sure.`}),n},draw:e=>ha(Gl,{gone:t=>t<e.lo||t>e.hi,hit:t=>t===e.m,marks:e.lo<=e.hi?[["lo",e.lo],["middle",e.m],["hi",e.hi]]:[["",-1],["",-1],["",-1]]}),count:e=>`${e.c} look${e.c===1?"":"s"}`},Dt=[-9,-7,-4,-1,2,4,6,7,8],Au={inputs:[],frames:()=>{let e=0,t=Dt.length-1,n=0,s=0,a=[{i:e,j:t,c:n,found:s,hit:!1,say:"Which pairs sum to 0? The numbers are in order. Start with the smallest and the largest."}];for(;e<t;){let o=Dt[e]+Dt[t];n++,o||s++,a.push({i:e,j:t,c:n,found:s,say:o<0?`${Dt[e]} + ${Dt[t]} is under 0. Even the largest number left is too small for ${Dt[e]}, so give up on ${Dt[e]}.`:o>0?`${Dt[e]} + ${Dt[t]} is over 0. Even the smallest number left is too big for ${Dt[t]}, so give up on ${Dt[t]}.`:`${Dt[e]} + ${Dt[t]} is 0. That is a pair, and neither one can be in another.`}),o<=0&&e++,o>=0&&t--}return a.push({i:e,j:t,c:n,found:s,say:`The two have met. ${s} pairs, with ${n} sums. Trying every pair takes 36.`}),a},draw:e=>ha(Dt,{gone:t=>t<e.i||t>e.j,hit:t=>e.i<e.j&&(t===e.i||t===e.j),marks:e.i<e.j?[["",e.i],["",e.j]]:[["",-1],["",-1]]}),count:e=>`${e.c} sum${e.c===1?"":"s"}`},Cu={inputs:["one floor at a time","halving, plenty of eggs","halving, only two eggs"],frames:e=>{let t=e.includes("two"),n=t?5:11,s=16,a=[],o=1,r=s,i=t?2:99,l=0,h=0,d=p=>a.push({lo:o,hi:r,at:h,c:l,say:p,eggs:i});for(d(`16 floors. Eggs break from some floor on, and the top floor breaks them for sure.${t?" There are two eggs.":""}`);o<r;){if(!i)return h=0,d(`No eggs are left, and it could still be any floor from ${o} to ${r}. This way does not work with two eggs.`),a;let p=e.startsWith("one")?o:o+r>>1;h=p,l++,p>=n?(i--,r=p,d(`Floor ${p}: it breaks. The answer is ${p} or lower.${t?` ${i} egg${i===1?"":"s"} left.`:""}`)):(o=p+1,d(`Floor ${p}: nothing happens. The answer is ${p+1} or higher, and the egg is still good.`))}return h=0,d(`Only floor ${o} is left, after ${l} drops.`),a},draw:e=>`<svg viewBox="0 0 300 200" role="img" aria-label="Floors ${e.lo} to ${e.hi} are possible">${Array.from({length:16},(t,n)=>{let s=16-n,a=n*12+4;return`<g class="floor ${s<e.lo?"safe":s>e.hi?"over":e.lo===e.hi?"found":""}"><rect x="90" y="${a}" width="110" height="10" rx="2"/><text x="76" y="${a+9}">${s}</text>${s===e.at?`<text class="drop" x="236" y="${a+9}">\u25C0 drop</text>`:""}</g>`}).join("")}</svg>`,count:e=>`${e.c} drop${e.c===1?"":"s"}`},Ql={"class Counter { String name; int count; }":[["The 16 bytes of overhead that every object has.",16,"over","overhead"],["name is a reference, so 8 bytes. The characters are somewhere else.",8,"ref","name"],["count is an int: 4 bytes. That makes 28.",4,"data","count"],["28 is not a multiple of 8. 4 bytes of padding bring it to 32.",4,"pad","padding"]],"new boolean[10]":[["An array starts with 24 bytes: 16 of overhead, 4 for the length, and 4 of padding.",24,"over","array"],["10 booleans, 1 byte each. That makes 34.",10,"data","10 booleans"],["6 bytes of padding bring it to 40.",6,"pad","padding"]],"a Node { int item; Node next; } that is an inner class":[["16 bytes of overhead.",16,"over","overhead"],["It is an inner class and not static, so it holds a hidden reference to its outer object: 8 more.",8,"ref","outer object"],["next is a reference: 8 bytes. The next node is another object.",8,"ref","next"],["item is an int: 4 bytes. That makes 36.",4,"data","item"],["Padding: 40.",4,"pad","padding"]],"new int[2][3]":[["The outer array: 24 bytes to start.",24,"over","outer array"],["It holds 2 references, one for each row: 16 bytes. The outer array is 40.",16,"ref","2 references"],["The first row is an array of its own: 24 bytes to start.",24,"over","row 0"],["3 ints: 12 bytes, so 36.",12,"data","3 ints"],["Padding: this row is 40.",4,"pad","padding"],["The second row is the same.",24,"over","row 1"],["3 ints.",12,"data","3 ints"],["Padding. 40 + 40 + 40 = 120 bytes, to store 24 bytes of numbers.",4,"pad","padding"]]},Eu={inputs:Object.keys(Ql),frames:e=>{let t=[{b:[],t:0,say:"Each square is one byte. A row is 8 bytes."}],n=0,s=[];for(let[a,o,r,i]of Ql[e])s.push([o,r,i]),n+=o,t.push({b:[...s],t:n,say:a});return t},draw:e=>{let t=0,n="",s=15;return e.b.forEach(([a,o,r],i)=>{let l=t;for(let h=0;h<a;h++,t++)n+=`<rect class="byte ${o}${i===e.b.length-1?" new":""}" x="${t%8*17+4}" y="${Math.floor(t/8)*s+3}" width="15" height="13" rx="2"/>`;n+=`<text class="bytename" x="150" y="${Math.floor(l/8)*s+14+(l%8?s*0:0)}" dx="${l%8?92:0}">${O(r)}</text>`}),`<svg viewBox="0 0 330 ${Math.max(5,Math.ceil(e.t/8))*s+6}" role="img" aria-label="${e.t} bytes">${n}</svg>`},count:e=>`${e.t} bytes`},Ul={mixed:[[2,5,8,9],[1,3,4,10]],"all of the left is smaller":[[1,2,3,4],[5,6,7,8]],"equal items":[["3a","5a","7"],["3b","5b","9"]]},Xa=e=>parseInt(e,10),gr=(e,t,n,s,a="",o=-1,r=-1)=>`<text class="rowname" x="24" y="${t+20}">${s}</text>${e.map((i,l)=>`<g class="cell ${l===r?"out":l<n?"gone":l===o?"hit":""} ${a}"><rect x="${54+l*38}" y="${t}" width="34" height="28" rx="3"/><text x="${71+l*38}" y="${t+19}">${O(i)}</text></g>`).join("")}`,Zl=(e,t,n)=>{let s=[],a=[],o=0,r=0,i=0,l=0,h=0,d=0,p=c=>{s.push({l:e,r:t,i:o,j:r,o:[...a],c:i,t:l,say:c,across:n,hit:[o===h?o:-1,r===d?r:-1],took:[o>h?h:-1,r>d?d:-1]}),h=o,d=r};for(p("Both sides are in order. The smallest item of all has to be at the front of one of them.");o<e.length||r<t.length;)if(o>=e.length)a.push(t[r++]),p("The left side is empty. Take the rest of the right side, with no compares.");else if(r>=t.length)a.push(e[o++]),p("The right side is empty. Take the rest of the left side, with no compares.");else{i++;let c=e[o],m=t[r];if(Xa(m)<Xa(c)){a.push(m),r++;let g=e.length-o;l+=g,p(n?`${m} is smaller than ${c}, so it is smaller than everything still waiting on the left: ${g} item${g===1?"":"s"}. That is ${g} inversion${g===1?"":"s"}.`:`${m} is smaller than ${c}. Take ${m}.`)}else a.push(c),o++,p(Xa(c)===Xa(m)?`${c} and ${m} are equal. Take the left one, so they keep their order.`:n?`${c} is smaller than ${m}. Nothing jumps over anything.`:`${c} is smaller than ${m}. Take ${c}.`)}return p(n?`Done. ${l} inversions between the two sides, found with ${i} compares.`:`Done, with ${i} compares for ${a.length} items.`),s},eh=e=>`<svg viewBox="0 0 370 132" role="img" aria-label="Merged so far: ${O(e.o.join(", "))}">${gr(e.l,2,e.i,"left","",e.hit[0],e.took[0])}${gr(e.r,44,e.j,"right","",e.hit[1],e.took[1])}${gr(e.o,96,-1,"out","out")}</svg>`,Mu={inputs:Object.keys(Ul),frames:e=>Zl(...Ul[e],!1),draw:eh,count:e=>`${e.c} compare${e.c===1?"":"s"}`},Iu={inputs:[],frames:()=>Zl([3,6,7,9],[1,4,5,8],!0),draw:eh,count:e=>`${e.t} inversion${e.t===1?"":"s"}`},ju={inputs:["top down","bottom up"],frames:e=>{let t=[5,2,8,1,7,3,6,4],n=[],s=0,a=(i,l,h,d="next")=>n.push({a:[...t],on:l===void 0?[]:t.map((p,c)=>c).filter(p=>p>=l&&p<=h),kind:d,say:i,c:s,done:t.map(()=>!1)}),o=(i,l,h)=>{let d=t.slice(i,l+1),p=t.slice(l+1,h+1),c=0,m=0,g=i;for(;c<d.length&&m<p.length;)s++,t[g++]=p[m]<d[c]?p[m++]:d[c++];for(;c<d.length;)t[g++]=d[c++];for(;m<p.length;)t[g++]=p[m++];a(`Merge places ${i+1} to ${l+1} with ${l+2} to ${h+1}.`,i,h,"compare")},r=(i,l)=>{if(i>=l)return;l-i>1&&a(`Sort places ${i+1} to ${l+1}: first the left half, then the right half.`,i,l);let h=i+l>>1;r(i,h),r(h+1,l),o(i,h,l)};if(a("The start."),e==="top down")r(0,7);else for(let i=1;i<8;i*=2){a(`Now merge pieces of ${i}. Each piece is in order already.`);for(let l=0;l+i<8;l+=2*i)o(l,l+i-1,l+2*i-1)}return n.push({a:[...t],on:[],kind:"",say:`In order, after ${s} compares. ${e==="top down"?"Selection sort takes 28.":"The same merges, in another order, and no recursion."}`,c:s,done:t.map(()=>!0)}),n},draw:to,count:e=>`${e.c} compare${e.c===1?"":"s"}`},Du=[["Ana",2],["Ben",2],["Cam",1],["Dee",1],["Eli",2],["Fay",1]],qu={inputs:["selection sort","insertion sort"],frames:e=>{let t=Du.map(r=>[...r]),n=[],s=(r,i=[])=>n.push({a:t.map(l=>[...l]),on:i,say:r});s("The list is in order by name. Now sort it by section.");let a=t.length;if(e.startsWith("s"))for(let r=0;r<a-1;r++){let i=r;for(let l=r+1;l<a;l++)t[l][1]<t[i][1]&&(i=l);i!==r&&([t[r],t[i]]=[t[i],t[r]],s(`${t[r][0]} is the first in section ${t[r][1]} of the rest. Swap with ${t[i][0]}, who jumps to place ${i+1}.`,[r,i]))}else for(let r=1;r<a;r++)for(let i=r;i>0&&t[i][1]<t[i-1][1];i--)[t[i],t[i-1]]=[t[i-1],t[i]],s(`${t[i-1][0]} moves in front of ${t[i][0]}. Nobody ever passes someone in the same section.`,[i-1,i]);let o=[1,2].every(r=>{let i=t.filter(l=>l[1]===r).map(l=>l[0]);return i.join()===[...i].sort().join()});return s(o?"Section 1 and then section 2, and each section is still in order by name. This sort is stable.":`Section 1 and then section 2, and section 2 is now ${t.filter(r=>r[1]===2).map(r=>r[0]).join(", ")}. The order by name is lost. This sort is not stable.`),n},draw:e=>`<svg viewBox="0 0 370 56" role="img" aria-label="${e.a.map(t=>t.join(" ")).join(", ")}">${e.a.map(([t,n],s)=>`<g class="card s${n}${e.on.includes(s)?" on":""}"><rect x="${s*61+3}" y="4" width="56" height="46" rx="5"/><text x="${s*61+31}" y="24">${t}</text><text class="mark" x="${s*61+31}" y="42">section ${n}</text></g>`).join("")}</svg>`,count:()=>""},wr={q:"a < b?",x:185,y:20,yes:{q:"b < c?",x:95,y:74,yes:{end:"a b c",x:40,y:128},no:{q:"a < c?",x:140,y:128,yes:{end:"a c b",x:105,y:182},no:{end:"c a b",x:172,y:182}}},no:{q:"a < c?",x:280,y:74,yes:{end:"b a c",x:335,y:128},no:{q:"b < c?",x:235,y:128,yes:{end:"b c a",x:269,y:182},no:{end:"c b a",x:328,y:182}}}},Vl={"a = 2, b = 7, c = 5":{a:2,b:7,c:5},"a = 1, b = 4, c = 9":{a:1,b:4,c:9},"a = 8, b = 6, c = 3":{a:8,b:6,c:3}},_u={inputs:Object.keys(Vl),frames:e=>{let t=Vl[e],n=[wr],s=[{path:[...n],say:`Start at the top, with ${e}.`,c:0}],a=wr,o=0;for(;a.q;){let[r,i]=[a.q[0],a.q[4]],l=t[r]<t[i];o++,a=l?a.yes:a.no,n.push(a),s.push({path:[...n],c:o,say:`Is ${r} less than ${i}? ${l?"Yes, go left.":"No, go right."}${a.end?` The order is ${a.end}, after ${o} compares.`:""}`})}return s},draw:e=>{let t="",n="",s=a=>{for(let i of[a.yes,a.no])i&&(t+=`<line class="${e.path.includes(i)?"on":""}" x1="${a.x}" y1="${a.y+6}" x2="${i.x}" y2="${i.y-10}"/>`,s(i));let o=e.path.includes(a)?" on":"",r=a.q?58:50;n+=`<g class="node${a.end?" end":""}${o}"><rect x="${a.x-r/2}" y="${a.y-13}" width="${r}" height="24" rx="${a.end?3:12}"/><text x="${a.x}" y="${a.y+4}">${O(a.q||a.end)}</text></g>`};return s(wr),`<svg viewBox="0 0 370 200" role="img" aria-label="A tree of questions with six ends">${t}${n}</svg>`},count:e=>`${e.c} compare${e.c===1?"":"s"}`},no=e=>`${e.c} compare${e.c===1?"":"s"}`,br={"mixed up":[5,2,8,1,7,3,6,4],"many equal items":[5,5,2,5,5,9,5,5],"in order already":[1,2,3,4,5,6,7,8]},Pu={inputs:Object.keys(br),frames:e=>{let t=[...br[e]],n=t[0],s=t.length,a=[],o=0,r=s,i=0,l=-1,h=[],d=p=>a.push({a:[...t],i:o,j:r,c:i,say:p,end:l,on:[...h]});for(d(`The pivot is the first item, ${n}. i starts at the left and j at the right.`);;){for(;;){if(o++,o>=s){h=[],d("i has gone past the last item, so it stops.");break}if(i++,h=[o],t[o]<n)d(`${t[o]} is smaller than ${n}, so it is on the correct side. Move i on.`);else{d(`${t[o]} is not smaller than ${n}. i stops here.`);break}}for(;;)if(r--,i++,h=[r],t[r]>n)d(`${t[r]} is bigger than ${n}, so it is on the correct side. Move j on.`);else{d(r===0?"j is at the pivot, so it stops.":`${t[r]} is not bigger than ${n}. j stops here.`);break}if(o>=r)break;[t[o],t[r]]=[t[r],t[o]],h=[o,r],d("Both have stopped. Swap the two items.")}return[t[0],t[r]]=[t[r],t[0]],l=r,h=[],d(r?`i and j have met or passed each other. Swap the pivot with the item at j. ${n} is in its final place.`:`i and j have passed each other. The pivot is the smallest item, so it stays. ${n} is in its final place.`),a},draw:e=>ha(e.a,{hit:t=>e.on.includes(t),cls:t=>(e.end>=0?t===e.end:t===0)?"out":"",marks:e.end>=0?[["pivot",e.end],["",-1]]:[["i",e.i],["j",e.j]]}),count:no},Ou={inputs:["mixed up","in order already","all the same"],frames:e=>{let t=e==="all the same"?Array(8).fill(4):[...br[e]],n=[],s=t.map(()=>!1),a=0,o=(l,h=[],d="next")=>n.push({a:[...t],on:h,kind:d,say:l,c:a,done:[...s]}),r=(l,h)=>t.map((d,p)=>p).filter(d=>d>=l&&d<=h),i=(l,h)=>{if(l>h)return;if(l===h){s[l]=!0,o(`Place ${l+1} is a part with one item. It is in its place.`,[l]);return}let d=t[l];o(`Places ${l+1} to ${h+1}. The pivot is ${d}.`,r(l,h));let p=l,c=h+1;for(;;){do p++,p<=h&&a++;while(p<=h&&t[p]<d);do c--,a++;while(t[c]>d);if(p>=c)break;[t[p],t[c]]=[t[c],t[p]]}[t[l],t[c]]=[t[c],t[l]],s[c]=!0;let m=c-l,g=h-c;o(`${d} goes to place ${c+1}, and it never moves again. ${m} on its left, ${g} on its right.${h-l>1&&(!m||!g)?" That did not cut anything in half.":""}`,[c],"compare"),i(l,c-1),i(c+1,h)};return o("This one skips the shuffle, to show what the row does to it."),i(0,t.length-1),o(`In order, after ${a} compares.${e==="in order already"?" Every pivot was the smallest item of its part. That is the worst case.":e==="all the same"?" i and j stop at every equal item, so the parts stay even.":""}`),n},draw:to,count:no},Ru={inputs:["the middle one","the smallest","the third largest"],frames:e=>{let t=[8,7,5,9,11,6,4,3,2,10,1],n=t.length,s=e==="the smallest"?0:e==="the middle one"?5:8,a=[],o=0,r=n-1,i=0,l=-1,h=d=>a.push({a:[...t],lo:o,hi:r,p:l,t:s,c:i,say:d});for(h(`Which item belongs in place ${s}, if this row were in order? Places count from 0.`);o<r;){let d=t[o];l=o,h(`Partition places ${o} to ${r}. The pivot is ${d}.`);let p=o,c=r+1;for(;;){do p++,p<=r&&i++;while(p<=r&&t[p]<d);do c--,i++;while(t[c]>d);if(p>=c)break;[t[p],t[c]]=[t[c],t[p]]}if([t[o],t[c]]=[t[c],t[o]],l=c,c===s)return h(`${d} landed in place ${c}. That is the one. The rest was never sorted.`),a;h(`${d} landed in place ${c}. Place ${s} is on its ${s<c?"left":"right"}, so forget the pivot and the other side.`),s<c?r=c-1:o=c+1,l=-1}return l=o,h(`Only place ${o} is left. The answer is ${t[o]}.`),a},draw:e=>ha(e.a,{gone:t=>t<e.lo||t>e.hi,hit:t=>t===e.p,marks:[["the place to fill",e.t]]}),count:no},Kl={"mixed up":[5,2,8,5,7,5,1,4],"all the same":[5,5,5,5,5,5,5,5],"all different":[5,2,8,1,7,3,6,4]},Lu={inputs:Object.keys(Kl),frames:e=>{let t=[...Kl[e]],n=t[0],s=[],a=0,o=1,r=t.length-1,i=0,l=(h,d=-1)=>s.push({a:[...t],lt:a,i:o,gt:r,c:i,say:h,on:d});for(l(`The pivot is ${n}. Everything from i to gt is unknown.`);o<=r;){let h=t[o];i++,h<n?([t[o],t[a]]=[t[a],t[o]],a++,o++,l(`${h} is smaller. Swap it with the item at lt, and move lt and i on.`,a-1)):h>n?([t[o],t[r]]=[t[r],t[o]],r--,l(`${h} is bigger. Swap it with the item at gt, and move gt. i stays, because the item that came back is unknown.`,r+1)):(o++,l(`${h} is equal to the pivot. Move i on.`,o-1))}return l(`Nothing is unknown. ${r-a+1===1?"The pivot is":`All ${r-a+1} items equal to the pivot are`} in place for good: lt is ${a} and gt is ${r}.`),s},draw:e=>ha(e.a,{hit:t=>t===e.on,gone:t=>t!==e.on&&(t<e.lt||t>e.gt),cls:t=>t!==e.on&&t>=e.lt&&t<e.i?"out":"",marks:[["lt",e.lt],["i",e.i],["gt",e.gt]]}),count:no},Bu={inputs:[],frames:()=>{let e=[4,1,6,3,7,2,5],t=[2,7,1,4,5,6,3],n=[],s=e.map(()=>!1),a=0,o=(l,h=0,d=-1,p=-1,c=-1)=>n.push({L:[...e],J:[...t],done:[...s],lo:h,hi:d,l:p,j:c,c:a,say:l}),r=(l,h,d,p)=>{let c=l.slice(h,d+1);return[...c.filter(g=>g<p),p,...c.filter(g=>g>p)].forEach((g,b)=>l[h+b]=g),h+c.filter(g=>g<p).length},i=(l,h)=>{if(l>h)return;if(l===h){s[l]=!0,o(`One lid and one jar are left here, so they fit: ${e[l]}.`,l,h,l,l);return}let d=h-l+1,p=e[l];o(`Take the first lid, ${p}, and try it on all ${d} jars.`,l,h,l);let c=r(t,l,h,p);a+=d,o("Now the jars are split: too small for it, the one that fits, and too big. The jar is in its place.",l,h,e.indexOf(p),c),r(e,l,h,p),a+=d-1,s[c]=!0,o(`Try the other ${d-1} lid${d===2?"":"s"} on that jar. Now the lids are split the same way. One pair is done.`,l,h,c,c),i(l,c-1),i(c+1,h)};return o("The numbers are the sizes. You cannot see them. All you can do is try a lid on a jar."),i(0,e.length-1),o(`Every lid is on its jar, after ${a} tries, and nobody ever compared two lids.`),n},draw:e=>{let t=(n,s,a,o)=>`<text class="rowname" x="24" y="${s+20}">${a}</text>${n.map((r,i)=>`<g class="cell ${e.done[i]?"out":i===o?"hit":e.hi>=0&&(i<e.lo||i>e.hi)?"gone":""}"><rect x="${54+i*42}" y="${s}" width="38" height="28" rx="3"/><text x="${73+i*42}" y="${s+19}">${r}</text></g>`).join("")}`;return`<svg viewBox="0 0 360 82" role="img" aria-label="Lids ${e.L.join(", ")}. Jars ${e.J.join(", ")}.">${t(e.L,2,"lids",e.l)}${t(e.J,46,"jars",e.j)}</svg>`},count:e=>`${e.c} ${e.c===1?"try":"tries"}`},Nu={selection:Ka("selection"),insertion:Ka("insertion"),bubble:Ka("bubble"),shell:Ka("shell"),shuffle:wu,flag:yu,turn:vu,hull:ku,doubling:$u,loops:Tu,binary:Su,pairs:Au,eggs:Cu,memory:Eu,merge:Mu,mergesort:ju,across:Iu,stable:qu,tree:_u,partition:Pu,quicksort:Ou,kth:Ru,threeway:Lu,jars:Bu},yr={},vr=e=>e.replace(/<p>\[\[fig (\w+)\]\]<\/p>/g,'<div class="fig" data-fig="$1"></div>').replace(/<p>\[\[ask ([\s\S]*?) \|\| ([\s\S]*?)\]\]<\/p>/g,'<details class="ask"><summary>$1</summary><p>$2</p></details>');function kr(e){e.querySelectorAll("[data-fig]").forEach(t=>{let n=t.dataset.fig,s=Nu[n];if(!s)return;let a=yr[n]||(yr[n]={input:s.inputs[0],at:0});a.frames||(a.frames=s.frames(a.input));let o=null,r=()=>{clearInterval(o),o=null},i=()=>a.frames.length-1;t.innerHTML=`<div class="figpic"></div><p class="figsay" role="status"></p><div class="figbar"><button type="button" class="btn small" data-go="-1">Back</button><button type="button" class="btn small primary" data-go="1">Next</button><button type="button" class="btn small ghost" data-play>Play</button><button type="button" class="btn small ghost" data-go="0">Start over</button>${s.inputs.length?`<select aria-label="Which one">${s.inputs.map(c=>`<option ${c===a.input?"selected":""}>${c}</option>`).join("")}</select>`:""}<span class="small muted figat"></span></div>`;let l=c=>t.querySelector(c),h=()=>{let c=a.frames[a.at],m=s.count(c);l(".figpic").innerHTML=s.draw(c,n),l(".figsay").textContent=c.say,l(".figat").textContent=`${a.at+1} of ${a.frames.length}${m?". "+m:""}`,l('[data-go="-1"]').disabled=!a.at,l('[data-go="1"]').disabled=a.at>=i(),l("[data-play]").textContent=o?"Pause":"Play"},d=c=>{a.at=c?Math.max(0,Math.min(i(),a.at+c)):0,h()};t.querySelectorAll("[data-go]").forEach(c=>c.onclick=()=>{r(),d(+c.dataset.go)}),l("[data-play]").onclick=()=>{if(o)return r(),h();a.at>=i()&&(a.at=0),o=setInterval(()=>{if(!t.isConnected)return r();if(a.at>=i())return r(),h();d(1)},700),h()};let p=l("select");p&&(p.onchange=()=>{r(),a.input=p.value,a.frames=s.frames(a.input),a.at=0,h()}),h()})}var xr=["1","2","3","4","5","6"],Gt=(e,t)=>({code:`class ${e} {
${t.split("; ").map(n=>"    "+n.replace(/;?$/,";")).join(`
`)}
}`}),so=(e,t,n,s)=>({code:`class ${e} {
    ${t} {
${n.split("; ").map(a=>"        "+a.replace(/;?$/,";")).join(`
`)}
    }
    // ...
}`,ask:`${s} \`Node\` objects. Count only the nodes.`}),Fu=[{title:"One object",ask:e=>`One \`${e.code.match(/class (\w+)/)[1]}\` object.`,versions:[Gt("Date","int day; int month"),Gt("Place","double lat; double lon; boolean open"),Gt("Ticket","long number; char row; int seat"),Gt("Pixel","byte red; byte green; byte blue")]},{title:"References",ask:e=>`One \`${e.code.match(/class (\w+)/)[1]}\` object. Do not count the things it refers to.`,versions:[Gt("Song","String title; String artist; int seconds"),Gt("Edge","Point from; Point to; double length; boolean open"),Gt("Player","String name; int[] scores; int best; boolean active"),Gt("Level","char[][] map; Level next; long seed; int number")]},{title:"An array",ask:()=>"This array.",versions:[{code:"new int[25]"},{code:"new char[45]"},{code:"new boolean[100]"},{code:"new short[33]"}]},{title:"An object and its arrays",ask:e=>`One \`${e.code.match(/class (\w+)/)[1]}\` object, and the arrays it makes.`,versions:[Gt("IntList","int[] data = new int[100]; int size"),Gt("Hand","char[] suits = new char[5]; int[] ranks = new int[5]"),Gt("Board","boolean[] open = new boolean[64]; int n; int count"),Gt("Samples","double[] values = new double[50]; long taken; boolean full")]},{title:"Linked nodes",ask:e=>e.ask,versions:[so("Deque","class Node","int item; Node next; Node prev",100),so("Stack","static class Node","int item; Node next",100),so("Queue","class Node","double item; Node next",50),so("Bag","static class Node","String item; Node next; boolean seen",200)]},{title:"Two dimensions",ask:()=>"This array, with its rows.",versions:[{code:"new int[10][20]"},{code:"new boolean[100][100]"},{code:"new double[5][8]"},{code:"new char[8][30]"}]}],th=(e,t,n=0)=>{let s=Fu[t-1],a=s.versions[(dr(`${e}/bytes/${t}`)+n)%4];return{title:s.title,code:a.code,ask:s.ask(a)}},ao={task:"bytes",n:5,lab:!0,title:"Count the Bytes",gates:[],topic:"Memory: objects, arrays, padding",main:{file:"WeatherLog.java",args:"",label:""},score:e=>Math.round((8*Object.keys(e?.done||{}).length+(e?.part||0))*10)/10,read:`How much memory does an object take? You can work it out from its variables.

| Type | Bytes |
|---|---|
| \`boolean\`, \`byte\` | 1 |
| \`char\`, \`short\` | 2 |
| \`int\`, \`float\` | 4 |
| \`long\`, \`double\` | 8 |
| A reference: a \`String\`, an array, any object | 8 |

- **An object** takes 16 bytes of overhead, plus its variables.
- **An object of an inner class** takes 8 more, for a reference to the outer object. A \`static\` nested class does not.
- **An array** takes 24 bytes, plus its items. An array of objects or of arrays holds references, 8 bytes each. The things they refer to are extra.
- **Each** object and each array is rounded up to a multiple of 8. This is **padding**.

Step through a few:

[[fig memory]]

[[ask Why is anything rounded up to a multiple of 8? || The computer reads memory in pieces of 8 bytes. An object that starts at a multiple of 8 can be read faster.]]

[[ask What takes more memory: an int[1000], or 1,000 Integer objects in an array? || The int array is 24 + 4,000 = 4,024 bytes. Each Integer is 16 + 4 = 20, rounded up to 24, and its reference is 8 more. That is 24 + 32,000 = 32,024 bytes, about 8 times as much.]]

These are the numbers in the book. Your own Java can use less, because it can store references in 4 bytes.

For example, \`class Counter { String name; int count; }\` takes 16 + 8 + 4 = 28 bytes, rounded up to 32. The characters of the name are extra.

Lab 5 is based on section 1.4 of *Algorithms*, by Robert Sedgewick and Kevin Wayne. Read pages 200 to 204.`,part1:"How many bytes does each one take? Work it out on paper. You get one answer for each. If it is wrong, you see how to count it, and you get another one to try.",part2:"`WeatherLog` keeps one reading for every hour. It works, and it is far too big. **Make it smaller without changing what it does.**\n\n| | what it promises |\n|---|---|\n| `new WeatherLog(int capacity)` | Room for this many readings. An `IllegalArgumentException` if it is less than 1. |\n| `int size()` | How many readings were added. |\n| `void add(double temperature, int humidity, boolean rain)` | Adds one. The temperature is from -60.0 to 60.0, with one decimal. The humidity is from 0 to 100. Anything else is an `IllegalArgumentException`. A full log is an `IllegalStateException`. |\n| `double temperature(int i)`, `int humidity(int i)`, `boolean rain(int i)` | Reading i, counting from 0, exactly as it was added. An `IndexOutOfBoundsException` if there is no reading i. |\n\n**The limit:** a full log of n readings takes at most **8n + 200** bytes.\n\n1. Count the bytes for one reading in the class you were given. Count everything it refers to.\n2. Decide what one reading needs. How many different temperatures are there? What is the smallest type that can hold that many values?\n3. Get rid of the object for each reading. Think of one array for each kind of number.\n4. Press **Check my class**. Eight tests check that it still works, and eight check its size. Both have to pass for the points.\n\n**Challenge, not graded:** 3n + 200 bytes.",starters:{"WeatherLog.java":`import edu.princeton.cs.algs4.StdOut;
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
`}};var nh=[[1,"Python",1,17],[2,"NumPy",18,23],[3,"pandas",24,29]],Qt=[{n:1,where:"both",day:"W1 Mon",minutes:45,points:10,exercises:[{n:0,title:"The Setup",pre:"The first program is one line. Type it in the editor. The box under the editor holds the command that runs it. Press **Run**.",programs:[{file:"ex00.py",code:`print("Hello from Python.")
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
*How to get it:* subtract the \`Rows with any blank\` number from the row count in section 1.`,titles:[[44,"Choose Your Dataset"],[45,"Explore Your Dataset"]],grading:[["Checker output pasted, ending in `Your dataset passes.`",2],["The five lines about your dataset",2],["`ex45.py` runs on your dataset and its output is pasted",2],["Five-part write-up with numbers from your output",2],["Reflection Questions",2]],data:[]}];var zu="ChadwickSchool",Wu="ap-csa-crawler",ca="csa-crawler",Hu="jd12";var da={intro:"**Post AP I: do Part 1 only**, then open the [Projects](#projects) page. **AP CSA:** do both parts. By the end, your laptop can run Java, and you have your own copy of the dungeon crawler on GitHub. Do the steps in order. Do not go on until you see what each green box says.",parts:[{title:"Part 1 \xB7 Wednesday 1/6 \xB7 everyone",note:"35 minutes. Start the downloads in Steps 2 and 3 early, and do the other steps while they run.",steps:[{title:"GitHub account",both:`Go to [github.com](https://github.com). If you have an account, sign in. If not, press **Sign up**.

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
\`\`\``,see:"`git version` and a number after the first line. The other three print nothing, and that is right."},{title:"VS Code",both:"Go to [code.visualstudio.com](https://code.visualstudio.com) and download it.",mac:"Open the download, and drag **Visual Studio Code** into your **Applications** folder. Open it from there, not from Downloads.",win:"Run the installer and leave **Add to PATH** checked. Then, in VS Code, press Ctrl+Shift+P, type **Terminal: Select Default Profile**, and pick **Git Bash**.",after:"In VS Code, click the Extensions icon on the left edge (four squares). Search for **Extension Pack for Java**, the one by Microsoft, and press **Install**.",see:"**Extension Pack for Java** in the list of installed extensions."}]},{title:"Part 2 \xB7 Thursday 1/7 \xB7 AP CSA",note:"About 20 minutes at the start of class. If Part 1 went quickly, go on to this today.",steps:[{title:"Your own copy of the crawler",both:`Open [this link](https://github.com/new?template_owner=${zu}&template_name=${Wu}&name=${ca}&visibility=private) while signed in to GitHub. It starts a new repository from the class template.

- Owner: you.
- Repository name: \`${ca}\`
- Choose **Private**, then press **Create repository**.

On the new page, open **Settings**, then **Collaborators**, then **Add people**, and add \`${Hu}\`. That lets your work be read and graded.`,see:`A page at \`github.com/your-username/${ca}\` with folders named \`src\`, \`given\`, \`my\`, and \`scripts\`.`},{title:"Clone it to your laptop",both:`Make a folder for this class that is **not** inside iCloud, OneDrive, or Google Drive. Your home folder is fine. Those services move files while Git is using them.

In VS Code:

1. Open the Command Palette: Cmd+Shift+P on a Mac, Ctrl+Shift+P on Windows.
2. Type **Git: Clone** and press Enter, then **Clone from GitHub**. Sign in when the browser asks.
3. Pick \`${ca}\`, then pick your class folder.
4. Press **Open**, and then **Yes, I trust the authors**.`,see:"The folder `src` in the left panel, with a folder named `mine` inside it."},{title:"Run the game",both:"In VS Code, open **Terminal**, **New Terminal**. Type:\n\n```\nbash scripts/play.sh --text\n```\n\nType `d` and Enter to walk right. Type `quit` and Enter to stop. For the version with pictures, leave off `--text`.",see:"A map made of letters and symbols, and it changes when you move."},{title:"Your branch",both:"Your work goes on a branch named `classes`. The branch `main` stays as it is until a pull request. In the same terminal, type these one at a time:\n\n```\ngit switch -c classes\ngit push -u origin classes\nbash scripts/check.sh Quest18\n```",see:"`not started` next to Quest 18. That is right: Quest 18 is what you write next, on the [Quests](#quests) page."}]}],trouble:`| What you see | What to do |
|---|---|
| \`command not found: javac\` or \`javac is not recognized\` | Close the terminal and open a new one. If it still happens, run the Java installer again. |
| \`javac\` gives a number lower than 21 | An older Java is in front. Install version 21, open a new terminal, and check again. |
| \`bash\` is not recognized (Windows) | The terminal is not Git Bash. In VS Code, press the arrow beside the plus sign in the terminal and pick **Git Bash**. |
| \`No such file or directory\` for \`scripts/play.sh\` | VS Code is open on the wrong folder. Use **File**, **Open Folder**, and pick \`${ca}\`. |
| \`Permission denied\` when you push | VS Code is signed in to a different GitHub account. Click the person icon at the bottom left and sign out, then push again. |
| The laptop asks for an administrator's password | The laptop is managed by someone else. Raise your hand, and share a screen with a partner today. |`,daily:'```\ngit status\n```\n\n*You should see* `On branch classes`. Work, run the checker, and at the end of class:\n\n```\ngit add .\ngit commit -m "Quest 18: constructor and getters"\ngit push\n```\n\nRefresh your repository\'s page on GitHub, pick the `classes` branch, and look for your commit. If it is not there, it was not pushed.'};var Ut={school:"Chadwick School",name:"CS Review",firstPassword:"godolphins",demoDomain:"example.org",runner:"https://cs-runner-78515475711.us-west1.run.app"};var ms=(e,t=document)=>t.querySelector(e),Yu=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},Os=e=>ye(e).replace(/^<p>([\s\S]*)<\/p>$/,"$1"),Tr=(e,t)=>`${e}-q${t}`,Gu=[{id:"3",title:"Unit 3 \xB7 Your own classes",branch:"classes"},{id:"4A",title:"Unit 4A \xB7 Arrays, ArrayList, searching and sorting",branch:"arrays"},{id:"4B",title:"Unit 4B \xB7 2D arrays, files, data, recursion",branch:"grids"}];function ah(e){let t=String(e||"").trim();if(/^[\w-]{11}$/.test(t))return t;let n=t.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([\w-]{11})/);return n?n[1]:null}async function oh(e,t){let n=await t.videos(),s=Yu(),a=An.find(o=>o.date&&o.date>=s);e.innerHTML=`<section class="hero">
      <h1>Quests</h1>
      <p class="muted">The crawler quests, one page each: the walkthrough video, the steps, the rows the checker runs, Yours, and the challenge. You write them here, in the site's editor. For the last two you also need <a href="#setup">Setup</a>.</p>
    </section>
    ${Gu.map(o=>{let r=An.filter(i=>i.section===o.id);return r.length?`<section class="panel">
      <h2>${O(o.title)}</h2>
      <p class="small muted">Branch <code>${O(o.branch)}</code> \xB7 pull request after Quest ${r[r.length-1].n}</p>
      <ol class="questlist">${r.map(i=>`<li class="${i===a?"next":i.date&&i.date<s?"past":""}">
          <a href="#quest-${i.n}"><span class="qdate">${O(i.day||"Date to come")}</span><span class="qname">Quest ${i.n} \xB7 ${O(i.title)}</span><span class="qmeta">${i.points} points${n[Tr(t.courseId,i.n)]?' \xB7 <span class="badge">video</span>':""}${i===a?' \xB7 <span class="badge now">next</span>':""}</span></a>
        </li>`).join("")}</ol>
    </section>`:""}).join("")}
    <section class="panel small muted"><p>Your files carry over from one quest to the next. The numbers skip 24, so nothing is missing.</p></section>`}var $r=(e,t,n,s="points")=>`<div class="tablewrap"><table class="ctable rows"><thead><tr><th>row</th><th>what the checker runs</th><th>${s}</th></tr></thead><tbody>${e.map((a,o)=>`<tr><td>${t+o}</td><td>${O(a)}</td><td>${n}</td></tr>`).join("")}</tbody></table></div>`,sh=(e,t)=>`<div class="hints" data-hints>${e.map((n,s)=>`<details${s?" hidden":""}><summary>${t} ${s+1}</summary><div>${ye(n)}</div></details>`).join("")}</div>`;function Qu(e,t){return e?`<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(e)}" title="Walkthrough video: Quest ${t.n}, ${O(t.title)}" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`:'<div class="video soon" role="note"><span class="play" aria-hidden="true">\u25B6</span><div><b>Walkthrough video coming</b><p class="small muted">The steps below have everything the video will show.</p></div></div>'}async function oo(e,t,n){let s=An.findIndex(g=>g.n===t);if(s<0){location.hash="quests";return}let a=An[s],o=An[s-1],r=An[s+1],i=await n.videos(),l=Tr(n.courseId,a.n),h=i[l]?.yt||null,d=a.rows.length,p=a.yoursPoints;e.innerHTML=`<article class="quest">
    <nav class="questnav noprint"><a href="#quests">All quests</a><span>${o?`<a href="#quest-${o.n}">\u2190 Quest ${o.n}</a>`:""}${r?`<a href="#quest-${r.n}">Quest ${r.n} \u2192</a>`:""}</span></nav>
    <section class="panel">
      <p class="small muted">Unit ${a.section||a.unit} \xB7 ${O(a.meeting)} \xB7 CED ${O(a.ced)}</p>
      <h1>Quest ${a.n} \xB7 ${O(a.title)}</h1>
      <p><b>${a.day?O(a.day)+", in class. ":""}About ${O(a.minutes)} minutes. ${a.points} points${p?`, ${p} in Yours`:""}.</b><br>File: ${a.file.split(" and ").map(g=>g.split(", ").map(b=>`<code>${O(b)}</code>`).join(", ")).join(" and ")}</p>
      <div class="noprint" id="qvideo">${Qu(h,a)}</div>
      ${n.isTeacher()?`<form class="row small noprint" id="vidform"><label>YouTube link <input name="yt" size="40" value="${h?`https://youtu.be/${O(h)}`:""}" placeholder="https://youtu.be/..."></label><button class="btn small">Save</button>${h?'<button type="button" class="btn small ghost" id="vidrm">Remove</button>':""}<span id="vidmsg" class="muted" role="status"></span></form>`:""}
      <p>${Os(a.intro)}</p>
      <div class="row noprint">${Ps(a)?`<a class="btn primary" href="#work-q${a.n}">Open the editor</a>`:""}${n.isTeacher()?'<button class="btn ghost small" id="qprint">Print this quest</button>':""}</div>
    </section>
    <section class="panel"><h2>What you write</h2>${ye(a.write)}</section>
    <section class="panel"><h2>Steps</h2><ol class="qsteps">${(Ps(a)?Ar(a):a.steps).map(g=>`<li>${ye(g)}</li>`).join("")}</ol>
      ${Ps(a)?"":`<p class="small"><b>Stuck on a row?</b> ${Os(a.stuck)}</p>`}</section>
    <section class="panel"><h2>The rows the checker runs</h2>
      <p class="small muted">One point a row. ${Ps(a)?"<b>Check</b>, in the editor,":`<code>bash scripts/check.sh Quest${a.n}</code>`} runs them all and shows each FAIL with the call it made, what came back, and what should have.</p>
      ${$r(a.rows,1,1)}
      <h3>Getting started</h3><p class="small muted">Open one hint. Try again. Open the next only if you are still stuck.</p>${sh(a.start,"Hint")}
    </section>
    ${a.yours?`<section class="panel"><h2>Yours \xB7 ${O(a.yours.title)}</h2>${ye(a.yours.body)}${$r(a.yours.rows,d+1,1)}</section>`:""}
    <section class="panel"><h2>Challenge \xB7 ${O(a.challenge.title)}</h2>
      <p><b>Extra. Not graded. The checker marks it <code>extra</code>.</b> File: <code>${O(a.challenge.file)}</code></p>
      ${ye(a.challenge.body)}${$r(a.challenge.rows,1,"extra","")}
      <h3>Hints</h3>${sh(a.challenge.hints,"Hint")}
    </section>
    <section class="panel"><h2>For the log</h2><ol>${a.log.map(g=>`<li>${Os(g)}</li>`).join("")}</ol></section>
    <nav class="questnav noprint"><a href="#quests">All quests</a><span>${o?`<a href="#quest-${o.n}">\u2190 Quest ${o.n}</a>`:""}${r?`<a href="#quest-${r.n}">Quest ${r.n} \u2192</a>`:""}</span></nav>
  </article>`,e.querySelectorAll("[data-hints]").forEach(g=>g.querySelectorAll("details").forEach((b,x,T)=>b.addEventListener("toggle",()=>{b.open&&T[x+1]&&(T[x+1].hidden=!1)})));let c=ms("#qprint",e);c&&(c.onclick=()=>{let g=[...e.querySelectorAll("details")].map(b=>[b,b.open,b.hidden]);g.forEach(([b])=>{b.hidden=!1,b.open=!0}),window.addEventListener("afterprint",()=>g.forEach(([b,x,T])=>{b.open=x,b.hidden=T}),{once:!0}),window.print()});let m=ms("#vidform",e);if(m){let g=ms("#vidmsg",e);m.onsubmit=async x=>{x.preventDefault();let T=ah(new FormData(m).get("yt"));if(!T){g.textContent="That is not a YouTube link.";return}g.textContent="Saving...";try{await n.saveVideo(l,T),oo(e,t,n)}catch(y){g.textContent="Could not save: "+(y.message||y)}};let b=ms("#vidrm",e);b&&(b.onclick=async()=>{if(b.dataset.armed!=="1"){b.dataset.armed="1",b.textContent="Remove the video?";return}try{await n.removeVideo(l),oo(e,t,n)}catch(x){g.textContent="Could not remove: "+(x.message||x)}})}}async function rh(e,t,n,s,a){let o=await n.videos(),r=Tr(n.courseId,t),i=o[r]?.yt||null;if(!e)return;e.innerHTML=`${i?`<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(i)}" title="Walkthrough video: ${O(s)}" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`:""}
    ${n.isTeacher()?`<form class="row small"><label>YouTube link <input name="yt" size="32" value="${i?`https://youtu.be/${O(i)}`:""}" placeholder="https://youtu.be/..."></label><button class="btn small">Save</button><span class="muted" role="status"></span></form>`:""}`;let l=ms("form",e);l&&(l.onsubmit=async h=>{h.preventDefault();let d=ms("[role=status]",l),p=String(new FormData(l).get("yt")).trim(),c=ah(p);if(p&&!c){d.textContent="That is not a YouTube link.";return}try{c?await n.saveVideo(r,c):i&&await n.removeVideo(r),a()}catch(m){d.textContent="Could not save: "+(m.message||m)}})}function Sr(e){let t=(s,a)=>`<section class="panel setupstep"><h2>${a}. ${O(s.title)}</h2>
    ${s.both?ye(s.both):""}
    ${s.mac?`<div class="osrow"><div><h3>Mac</h3>${ye(s.mac)}</div><div><h3>Windows</h3>${ye(s.win)}</div></div>`:""}
    ${s.after?ye(s.after):""}
    <p class="check"><b>You should see:</b> ${Os(s.see)}</p></section>`,n=0;e.innerHTML=`<article class="quest">
    <nav class="questnav noprint"><a href="#home">Home</a><button class="btn ghost small" id="setupprint">Print</button></nav>
    <section class="hero"><span class="eyebrow">${O(Ut.school)}</span><h1>Setup day</h1><p>${Os(da.intro)}</p></section>
    ${da.parts.map(s=>`<h2 class="setuppart">${O(s.title)}</h2><p class="small muted">${Os(s.note)}</p>${s.steps.map(a=>t(a,++n)).join("")}`).join("")}
    <section class="panel"><h2>If something breaks</h2>${ye(da.trouble)}</section>
    <section class="panel"><h2>Every day after this</h2>${ye(da.daily)}</section>
  </article>`,ms("#setupprint",e).onclick=()=>window.print()}var $t=e=>ye(e).replace(/^<p>([\s\S]*)<\/p>$/,"$1"),fs=e=>"A"+String(e).padStart(2,"0"),lh=e=>e.titles.map(([t,n])=>t===null?n:`Ex ${t} \xB7 ${n}`),hh=e=>{let t=/^a(\d\d)$/.exec(e);return t?Qt.find(n=>n.n===+t[1]&&n.exercises):null},Uu=e=>"work-a"+String(e.n).padStart(2,"0"),ch=e=>{let[t,n]=e.split(/\n\s*```\w*\n/);return n===void 0?$t(t):$t(t)+ye("```\n"+n.replace(/\n?\s*```\s*$/,"").replace(/^ {3}/gm,"")+"\n```")};function Bs(e){let t=[];for(let n of e.exercises||[])n.predict&&t.push({key:`${n.n}-p`,kind:"predict",x:n,parts:Array.from({length:n.predict},(s,a)=>`${n.n}-p${a+1}`)}),n.runs.forEach((s,a)=>{t.push({key:`${n.n}-r${a+1}`,kind:"run",x:n,r:s}),s.table&&t.push({key:`${n.n}-t`,kind:"table",x:n,parts:Array.from({length:s.table.rows*s.table.cols.length},(o,r)=>`${n.n}-t${r+1}`)})}),n.drills.forEach((s,a)=>t.push({key:`${n.n}-d${a+1}`,kind:"drill",x:n,d:s,parts:s.say?[`${n.n}-d${a+1}s`]:[]})),n.breaks.forEach((s,a)=>t.push({key:`${n.n}-b${a+1}`,kind:"break",x:n,d:s,parts:s.say?[`${n.n}-b${a+1}s`]:[]})),n.write&&t.push({key:`${n.n}-w`,kind:"write",x:n,parts:n.write.items.map((s,a)=>`${n.n}-w${a+1}`)});return(e.reflect||[]).forEach((n,s)=>t.push({key:`a${e.n}-q${s+1}`,kind:"reflect",parts:[`a${e.n}-q${s+1}`]})),t}var Vu=(e,t)=>!!(e?.answers?.[t]||"").trim();function pa(e,t){let n=(t.parts||[]).every(s=>Vu(e,s));return t.kind==="run"||t.kind==="drill"||t.kind==="break"?!!e?.did?.[t.key]&&n:n}var Mn=(e,t)=>{let n=Bs(t);return{got:n.filter(s=>pa(e,s)).length,of:n.length}},ro=e=>e.replace(/0x[0-9a-f]+/g,"0x").replace(/[ \t]+$/gm,"").trimEnd();function dh(e,t,n){let s=ro(t),a=s.split(`
`);if(e.last)return a[a.length-1].includes(e.last)&&!(e.last.startsWith("6 ")&&/failed/.test(a[a.length-1]))?null:{say:`The last line should say \`${e.last}\`.`};if(n==="error"!=!!e.fails)return{say:n==="error"?"It stopped with an error. The last line names it.":""};if(e.lines)return a.length===e.lines&&a.every((h,d)=>h.startsWith(d+1+" "))?null:{say:`It should print ${e.lines} numbered lines.`};let o=e.loose?new RegExp(e.loose):null,r=h=>o?.test(h)?h.replace(/[\d.]+/g,"#").replace(/\s+/g," "):h,i=ro(e.expect).split(`
`),l=Array.from({length:Math.max(i.length,a.length)},(h,d)=>d).find(h=>r(i[h]??"\0")!==r(a[h]??"\0"));return l===void 0?null:{line:l+1,want:i[l],got:a[l]}}function uh(e,t,n){let s=ro(t).split(`
`),a=s[s.length-1];if(n==="error"&&!/ in [\d.]+s\b/.test(a))return a.slice(0,400);if(n==="stopped")return"KeyboardInterrupt";if(/ in [\d.]+s\b/.test(a))return a.replace(/=+/g,"").trim();let o=new Map;for(let h of ro(e||"").split(`
`))o.set(h,(o.get(h)||0)+1);let r=s.filter(h=>{let d=o.get(h)||0;return d&&o.set(h,d-1),!d}),i=[...o.values()].reduce((h,d)=>h+d,0);return r.slice(0,12).join(`
`).slice(0,600)||(i?`${i} line${i===1?"":"s"} no longer print${i===1?"s":""}.`:"The same output as before.")}async function ph(e,t){let n=await t.work().catch(()=>null);e.innerHTML=`<section class="hero"><h1>Assignments</h1>
      <p class="muted">One for each class. You write and run the Python in the site's editor. When you choose your own dataset, the work moves to VS Code on your laptop.</p></section>
    ${nh.map(([s,a,o,r])=>`<section class="panel"><h2>Unit ${s} \xB7 ${O(a)}</h2><ol class="questlist lessons">${Qt.filter(i=>i.n>=o&&i.n<=r).map(i=>{let l=i.exercises?Mn(n,i):null;return`<li><a href="#lesson-${i.n}"><span class="qdate">${fs(i.n)}<br><span class="small">${O(i.day)}</span></span><span class="qname">${lh(i).map(O).join("<br>")}</span><span class="qmeta">${i.where==="vscode"?'<span class="badge">VS Code</span>':l.got===l.of?'<span class="badge now">done</span>':l.got?`${l.got} of ${l.of} steps`:""}</span></a></li>`}).join("")}</ol></section>`).join("")}
    <section class="panel small muted"><p>Units 4 and 5, Models and the Project, use your own dataset. They come later.</p></section>`}async function Cr(e,t,n){let s=Qt.findIndex(p=>p.n===t);if(s<0){location.hash="lessons";return}let a=Qt[s],o=Qt[s-1],r=Qt[s+1],i=await n.work().catch(()=>null),l=a.exercises?Mn(i,a):null,h=`<nav class="questnav noprint"><a href="#lessons">All assignments</a><span>${o?`<a href="#lesson-${o.n}">\u2190 ${fs(o.n)}</a>`:""}${r?`<a href="#lesson-${r.n}">${fs(r.n)} \u2192</a>`:""}</span></nav>`;e.innerHTML=`<article class="quest">${h}
    <section class="panel"><p class="small muted">${O(a.day)} \xB7 ${a.minutes} minutes</p><h1>${fs(a.n)} \xB7 ${lh(a).map(O).join(" and ")}</h1>
      <p><b>${a.points} points. Due at the start of the next class.</b></p>${a.lead?ye(a.lead):""}
      <div id="lvideo" class="noprint"></div>
      ${a.exercises?`<div class="row noprint"><a class="btn primary" href="#${Uu(a)}">Open the editor</a><span class="muted">${l.got} of ${l.of} steps done</span></div>`:""}
      ${a.where==="vscode"?'<div class="row noprint"><button class="btn primary" id="lzip">Download my files</button><span class="small muted">Every program you wrote on the site, in one .zip file.</span></div>':""}</section>
    ${a.exercises?`<section class="panel"><h2>In the editor</h2><ol>${a.exercises.map(p=>`<li><b>Ex ${p.n} \xB7 ${O(p.title)}.</b> ${p.programs.map(c=>`<code>${O(c.file)}</code>`).join(" and ")}${p.drills.length?`, ${p.drills.length} Study Drills`:""}${p.breaks.length?`, ${p.breaks.length} ways to break it`:""}${p.write?", and a write-up":""}</li>`).join("")}${a.reflect?`<li><b>Reflection Questions.</b> ${a.reflect.length}</li>`:""}</ol></section>`:""}
    ${a.test?'<section class="panel" id="ltest"></section>':""}
    ${a.laptop?`<section class="panel laptop"><h2>On your laptop</h2>${ye(a.laptop)}</section>`:""}
    <section class="panel"><h2>Grading</h2><div class="tablewrap"><table class="ctable"><thead><tr><th></th><th>Points</th></tr></thead><tbody>${a.grading.map(([p,c])=>`<tr><td>${$t(p)}</td><td>${c}</td></tr>`).join("")}</tbody></table></div>${a.gradingNote?ye(a.gradingNote):""}</section>${h}</article>`,await rh(e.querySelector("#lvideo"),a.n,n,`${fs(a.n)}, ${a.titles.map(p=>p[1]).join(" and ")}`,()=>Cr(e,t,n));let d=e.querySelector("#lzip");d&&(d.onclick=async()=>{let p=await n.work(),c=Object.fromEntries(Object.entries(p?.files||{}).filter(([m,g])=>g.trim()&&m!=="python_test.py"));if(!Object.keys(c).length)return n.toast("There is nothing to download yet.");n.zip("python-for-ai files.zip",c)}),a.test&&mh(e.querySelector("#ltest"),n)}var ua="a17t",ih=["python_test.py","test_python_test.py","weather.csv"];async function mh(e,t){let n=null;try{n=await t.getTest()}catch{}let s=`<h2>Python Test</h2><p><b>40 minutes. Closed notes. No copying from earlier exercises.</b></p>${n?.open?`<div class="row"><a class="btn primary" href="#work-${ua}">Start the test</a></div>`:"<p>The test is not open yet. It opens here on test day.</p>"}`;if(!t.isTeacher()){e.innerHTML=s;return}e.innerHTML=`<h2>Python Test</h2><p>${n?`The test files are here. The test is <b>${n.open?"open":"closed"}</b>.`:"The test files are not here yet."} Students can read them only while the test is open.</p>
    <div class="row">${n?`<button class="btn primary" id="topen">${n.open?"Close the test":"Open the test"}</button><a class="btn" href="#work-${ua}">Try it</a>`:""}<label class="btn">${n?"Replace the files":"Add the three files"}<input type="file" id="tfiles" multiple accept=".py,.csv" hidden></label></div>
    <p class="small muted" id="tmsg" role="status">They are <code>python_test.py</code>, <code>test_python_test.py</code>, and <code>weather.csv</code>, in the course folder under Assignments, A17 test files. Pick all three at once.</p>`;let a=i=>{e.querySelector("#tmsg").textContent=i},o=async i=>{try{await t.saveTest(i),mh(e,t)}catch(l){a("Could not save: "+(l.message||l))}},r=e.querySelector("#topen");r&&(r.onclick=()=>o({files:n.files,open:!n.open})),e.querySelector("#tfiles").onchange=async i=>{let l=[...i.target.files],h=ih.filter(d=>!l.some(p=>p.name===d));if(h.length)return a("Missing: "+h.join(", "));o({open:!1,files:Object.fromEntries(await Promise.all(ih.map(async d=>[d,await l.find(p=>p.name===d).text()])))})}}var fh=e=>({n:17,id:ua,isTest:!0,exercises:[],reflect:[],data:[],start:{"python_test.py":e.files["python_test.py"]},given:{"test_python_test.py":e.files["test_python_test.py"],"data/weather.csv":e.files["weather.csv"]}}),gh=(e,t)=>`<h1>Python Test</h1><p><b>40 minutes. Closed notes. No copying from earlier exercises.</b></p>
  <h2>Write the functions</h2><p><code>python_test.py</code> has functions with no bodies. Each docstring says what the function returns. Write the bodies. Do not change the names or the parameters.</p>
  <h2>The data</h2><p>The first rows of <code>data/weather.csv</code>:</p><pre class="code ap">${O(e.given["data/weather.csv"].split(`
`).slice(0,5).join(`
`))}</pre><p>Some values are <code>NA</code>.</p>
  <h2>Run the tests</h2><p>Press <b>Run</b> as often as you like. Read the lines that start with <code>E</code>. What is here when the test closes is what is graded.</p>
  <p class="big-ok" id="tscore" ${t.test?"":"hidden"}>${t.test?`<b>${t.test.got} of ${t.test.of} tests pass.</b>`:""}</p>`,Rs=(e,t,n,s=1,a=!1)=>`<textarea class="ans" data-ans="${t}" rows="${s}" aria-label="${O(n)}" ${a?"readonly":""} spellcheck="true">${O(e.answers?.[t]||"")}</textarea>`,Ls=e=>`<span class="tick ${e?"on":""}" aria-label="${e?"Done":"Not done"}">${e?"\u2713":""}</span>`;function wh(e,t,{watching:n=!1}={}){let s=Bs(e),a=d=>pa(t,s.find(p=>p.key===d)),o=d=>t.did?.[d],r=Mn(t,e),i=(d,p,c)=>`<ol class="variants">${p.map((m,g)=>{let b=`${d.n}-${c}${g+1}`,x=o(b);return`<li>${Ls(a(b))}<div>${ch(m.text)}
      ${c==="d"?`<label class="small">Prediction</label>${Rs(t,b,`Prediction, drill ${g+1}`,1,!!x||n)}`:""}
      ${n?"":`<button class="btn small" data-rec="${b}">${x?"Run it again":c==="d"?"Run this drill":"Run it broken"}</button>`}
      ${x?`<pre class="printed" aria-label="What printed">${O(x.out)}</pre>`:""}${m.say?`<label class="small">${c==="d"?"What you saw":"In your words"}</label>${Rs(t,b+"s","What you saw",2,n)}`:""}</div></li>`}).join("")}</ol>`,l=d=>n?"":`<p class="row"><button class="btn small ghost" data-back="${d.n}">Put my program back</button><span class="small muted">The way it was when the output matched.</span></p>`,h=d=>`<section class="ex"><h2 class="exh">Ex ${d.n} \xB7 ${O(d.title)}</h2>${d.pre?ye(d.pre):""}
    ${d.programs.map(p=>`<h3>${O(p.head||"Type this")}</h3><p>${p.pre?$t(p.pre)+" ":""}Type it in <button class="linkish" data-open="${O(p.file)}">${O(p.file)}</button>.</p><pre class="code ap prog">${O(p.code.trimEnd())}</pre>`).join("")}
    ${d.predict?`<h3>${Ls(a(d.n+"-p"))} Predictions</h3><div class="preds">${Array.from({length:d.predict},(p,c)=>`<label>${c+1}${Rs(t,`${d.n}-p${c+1}`,`Prediction for line ${c+1}`,1,!!o(d.n+"-r1")||n)}</label>`).join("")}</div>`:""}
    ${d.runs.map((p,c)=>`${p.before?ye(p.before):c===0&&d.runNote?`<p>${$t(d.runNote)}</p>`:""}<pre class="code ap">${O(p.cmd)}</pre>${c===0&&d.typeNote?ye(d.typeNote):""}
      <h3>${Ls(a(`${d.n}-r${c+1}`))} You should see</h3>${p.see?ye(p.see):p.expect!==void 0?`<pre class="code ap">${O(p.expect)}</pre>${p.loose?"<p>The times will differ on every run. The array should be several times faster.</p>":""}`:ye(d.see)}${p.after?ye(p.after):""}
      ${p.table?`<h3>${Ls(a(d.n+"-t"))} The six errors</h3><div class="tablewrap"><table class="ctable tb"><thead><tr><th>Run</th>${p.table.cols.map(m=>`<th>${$t(m)}</th>`).join("")}</tr></thead><tbody>${Array.from({length:p.table.rows},(m,g)=>`<tr><td>${g+1}</td>${p.table.cols.map((b,x)=>`<td>${Rs(t,`${d.n}-t${g*p.table.cols.length+x+1}`,`Run ${g+1}, ${b}`,1,n)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:""}`).join("")}
    ${d.seeTail?ye(d.seeTail):""}${d.note?ye(d.note):""}${d.after?ye(d.after):""}
    ${d.write?`<h3>${Ls(a(d.n+"-w"))} ${O(d.write.title)}</h3><p>${$t(d.write.intro)}</p><ol>${d.write.items.map((p,c)=>`<li>${$t(p)}${Rs(t,`${d.n}-w${c+1}`,p,2,n)}</li>`).join("")}</ol>`:""}
    ${d.drills.length?`<h3>Study Drills</h3><p>${$t(d.drillIntro||"Write your prediction, make the change, and run it. The prediction locks when you run.")}</p>${i(d,d.drills,"d")}${d.drillOutro?ye(d.drillOutro):""}${l(d)}`:""}
    ${d.breaks.length?`<h3>Break It</h3><p>${$t(d.breakIntro||"Make one change, run it, read the last line of the error, and undo the change.")}</p>${i(d,d.breaks,"b")}${d.breakOutro?ye(d.breakOutro):""}${l(d)}`:""}
    ${d.csq?.length?`<h3>Common Student Questions</h3>${d.csq.map(([p,c])=>`<details><summary>${$t(p)}</summary>${ye(c)}</details>`).join("")}`:""}</section>`;return`<p class="small"><a href="#lessons">All assignments</a> \xB7 <a href="#lesson-${e.n}">Assignment page</a></p><h1>${fs(e.n)}</h1><p class="small muted" id="stepcount">${r.got} of ${r.of} steps done</p>${e.lead?ye(e.lead):""}
    ${e.exercises.map(h).join("")}
    ${e.reflect?.length?`<section class="ex"><h2 class="exh">Reflection Questions</h2><ol class="variants">${e.reflect.map(([d,p],c)=>`<li>${Ls(a(`a${e.n}-q${c+1}`))}<div>${$t(d)}<p class="small muted"><i>How to get it:</i> ${$t(p)}</p>${Rs(t,`a${e.n}-q${c+1}`,`Answer to question ${c+1}`,3,n)}</div></li>`).join("")}</ol></section>`:""}
    ${e.test?'<p class="row"><a class="btn" href="#lesson-17">Go to the Python Test</a></p>':""}${e.laptop?`<p class="row"><a class="btn" href="#lesson-${e.n}">Next: on your laptop</a></p>`:""}`}var yh=e=>[...Qt.filter(t=>t.exercises).map(t=>({l:t,p:Mn(e,t)})).filter(({p:t})=>t.got).slice(-3).map(({l:t,p:n})=>`${fs(t.n)} ${n.got}/${n.of}`),...e.test?[`Python Test ${e.test.got}/${e.test.of}`]:[]].join(", ");function bh(e,t){let n=Qt.find(i=>i.n===t),s=i=>O(e.answers?.[i]||"")||'<span class="muted">blank</span>',a=Mn(e,n),o=i=>i?new Date(i.t).toLocaleString("en-US",{month:"numeric",day:"numeric",hour:"numeric",minute:"2-digit"}):"",r=(i,l,h)=>l.map((d,p)=>{let c=`${i.n}-${h}${p+1}`,m=e.did?.[c];return`<tr><td>${ch(d.text)}</td><td>${h==="d"?s(c):""}${d.say?`${h==="d"?"<br>":""}<span class="small muted">In their words:</span> ${s(c+"s")}`:""}</td><td>${m?`<pre class="printed">${O(m.out)}</pre><span class="small muted">${o(m)}</span>`:'<span class="muted">not run</span>'}</td></tr>`}).join("");return`<p>${a.got} of ${a.of} steps done.</p>${n.exercises.map(i=>`<h3>Ex ${i.n} \xB7 ${O(i.title)}</h3><p>${i.runs.map((l,h)=>{let d=e.did?.[`${i.n}-r${h+1}`];return`<code>${O(l.cmd)}</code> ${d?`matched ${o(d)}`:"has not matched yet"}`}).join("<br>")}</p>
    ${i.predict?`<details><summary>${i.predict} predictions</summary><ol>${Array.from({length:i.predict},(l,h)=>`<li>${s(`${i.n}-p${h+1}`)}</li>`).join("")}</ol>${e.did?.[`${i.n}-r1`]?.full?`<pre class="printed">${O(e.did[`${i.n}-r1`].full)}</pre>`:""}</details>`:""}
    ${i.runs.filter(l=>l.table).map(l=>`<div class="tablewrap"><table class="ctable"><tbody>${Array.from({length:l.table.rows},(h,d)=>`<tr><td>${d+1}</td>${l.table.cols.map((p,c)=>`<td>${s(`${i.n}-t${d*l.table.cols.length+c+1}`)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`).join("")}
    ${i.write?`<ol>${i.write.items.map((l,h)=>`<li><span class="muted">${$t(l)}</span><br>${s(`${i.n}-w${h+1}`)}</li>`).join("")}</ol>`:""}
    ${i.drills.length+i.breaks.length?`<div class="tablewrap"><table class="ctable answers"><thead><tr><th>Change</th><th>Prediction</th><th>What printed</th></tr></thead><tbody>${r(i,i.drills,"d")}${r(i,i.breaks,"b")}</tbody></table></div>`:""}`).join("")}
    <h3>Reflection Questions</h3><ol>${(n.reflect||[]).map(([i],l)=>`<li><span class="muted">${$t(i)}</span><br>${s(`a${n.n}-q${l+1}`)}</li>`).join("")}</ol>
    <h3>Grading</h3><div class="tablewrap"><table class="ctable"><tbody>${n.grading.map(([i,l])=>`<tr><td>${$t(i)}</td><td>${l}</td></tr>`).join("")}</tbody></table></div>`}var Ku="314.0.8",vh=`https://cdn.jsdelivr.net/pyodide/v${Ku}/full/`;var H1=String.raw`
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
`,Y1=new TextEncoder,G1=new TextDecoder;var Kn=null,sn=null,Er=!1,Mr=vh,io={},kh=0,Rt=null;function jr(){if(sn)return sn;Er=!1;let e=Kn=new Worker(new URL("py-worker.js",document.baseURI),{type:"module"});return sn=new Promise((t,n)=>{e.onerror=s=>{s.preventDefault?.(),Ir("Python did not load. Check the connection, then reload the page."),n(new Error("worker"))},e.onmessage=({data:s})=>{if(s.type==="ready")return Er=!0,t();if(s.type==="failed"&&!s.id)return Ir(""),n(new Error(s.message));!Rt||s.id!==Rt.id||(s.type==="out"?(Rt.text+=s.text,Rt.see(Rt.text)):s.type==="loading"?Rt.note(s.name):s.type==="failed"?(console.error(s.message),lo({status:"broken"})):lo({status:s.status,wrote:s.wrote}))}}),sn.then(()=>e.postMessage({type:"files",empty:!0,files:io}),()=>{}),e.postMessage({type:"start",base:Mr}),sn}function Ir(){Kn?.terminate(),Kn=null,sn=null,Rt&&lo({status:"broken"})}function lo(e){let t=Rt;Rt=null,t?.done({...e,text:t.text})}async function xh(e,t){t&&t!==Mr&&(Mr=t,Ir());let n=Object.fromEntries(await Promise.all(e.map(async a=>{let o=await fetch("course/python/"+a);if(!o.ok)throw new Error(a);return[a,new Uint8Array(await o.arrayBuffer())]})));io=n;let s=sn;await jr(),s&&Kn.postMessage({type:"files",empty:!0,files:n})}function $h(e){io={...io,...e},sn&&sn.then(()=>Kn.postMessage({type:"files",files:e})).catch(()=>{})}async function Th({command:e,files:t,typed:n=[]},{see:s=()=>{},note:a=()=>{}}={}){try{(!Er||!sn)&&(a("Python"),await jr(),a(null))}catch(o){return console.error(o),{status:"broken",text:""}}return new Promise(o=>{Rt={id:++kh,text:"",see:s,note:a,done:o},Kn.postMessage({type:"run",id:kh,command:e,files:t,typed:n})})}function Dr(){Rt&&(Kn.terminate(),Kn=null,sn=null,Rt.text=Rt.text.trimEnd().split(`
`).slice(-400).join(`
`)+`
KeyboardInterrupt
`,lo({status:"stopped",wrote:[]}),jr().catch(()=>{}))}var ae=(e,t=document)=>t.querySelector(e),dt=(e,t=document)=>[...t.querySelectorAll(e)],qr=e=>ye(e).replace(/^<p>([\s\S]*)<\/p>$/,"$1"),co={6:ul,7:pl,8:gl,9:wl,10:vl},ys=[hr,xl,$l,Tl,ao,En,Al,Cl,El,Ml,Il,jl,Dl,ql,Pl,Ol,Rl,Ll],ws=e=>[...Object.values(co),...ys].find(t=>t.task===e),zs={crawler:{course:"csa",title:"Quests"},python:{course:"ml",title:"Assignments"},...Object.fromEntries(Object.values(co).map(e=>[e.task,{course:"dsa",title:`Project ${e.n}. ${e.title}`}])),...Object.fromEntries(ys.map(e=>[e.task,{course:"dsa",title:`Lab ${e.n}. ${e.title}`}]))},_r=(e,t)=>e.gates.filter(n=>t?.passes?.[n.test]),Sh=e=>{let t=Object.keys(zs).filter(s=>zs[s].course===e),n="";try{n=sessionStorage.getItem("work-task-"+e)}catch{}return t.includes(n)?n:t[0]},Ju=(e,t)=>{try{sessionStorage.setItem("work-task-"+e,t)}catch{}},Ps=e=>e.n<=40,Ns=e=>{let t=Math.round(e/1e3),n=Math.floor(t/60),s=Math.floor(n/60);return s?`${s} h ${n%60} min`:n?`${n} min${n<5&&t%60?` ${t%60} s`:""}`:`${t} s`},ma=e=>e?new Date(e).toLocaleString("en-US",{weekday:"short",month:"numeric",day:"numeric",hour:"numeric",minute:"2-digit"}):"",gs=e=>e.split("/").pop();function Ar(e){let t=e.file.match(/[\w/]+\.(java|txt)/g)||[],n=[];for(let s of e.steps)s=s.replace(/\n[\s\S]*$/,"").replace(/`(?:src\/mine|my)\/(\w+\.(?:java|txt))`/g,"`$1`"),s=s.split(/(?<=[.:])\s+(?=[A-Z`*])/).filter(o=>!/\bgit\b|push|\bcommit|pull request|On GitHub|\*\*Create\*\*|Setup page|play\.sh|^Play\b|Then play|^Then:|special d|Every monster on the level is|They promise the same as the given|Start the branch|walk next to/i.test(o)).join(" ").trim(),s=s.replace(/^Open `(\w+\.\w+)`(?=[ .,])/,"Open the `$1` tab").replace(/Run `bash scripts\/check\.sh (Quest\d+)`( before you change anything else)?/g,(o,r,i)=>(r==="Quest"+e.n?"Press **Check**":"Press **Check every quest**")+(i||"")).replace(/run `bash scripts\/check\.sh (Quest\d+)` too/g,"press **Check every quest**").replace(/, then `Quest\d+`(?: (?:to|and) `Quest\d+`)?/g,", then **Check every quest**").replace(/ in the debugger/g," on paper").replace(/ Then check it on paper\./,"").replace(/`given\/API\.md`/g,"the crawler's `API.md`"),e.n===26&&s.startsWith("Make `YourClass.java`")&&(s="Press **+ your class**, above the editor, and give your class a name."),s&&!/^\W*$/.test(s)&&n.push(s);return n.some(s=>s.includes("**Check**"))||n.push("Press **Check**."),n}function Xu(e){let t=[...e.file.match(/(?:src\/mine|my)\/\w+\.(?:java|txt)/g)||[],...e.challenge?.file?.match(/(?:src\/mine|my)\/\w+\.(?:java|txt)/g)||[]];return[...new Set(t)].filter(n=>Ha[n]!==void 0)}function Pr(e,t){let n=0,s=Math.min(e.length,t.length);for(;n<s&&e[n]===t[n];)n++;let a=0;for(;a<s-n&&e[e.length-1-a]===t[t.length-1-a];)a++;return[n,e.length-n-a,t.slice(n,t.length-a)]}var Zu=(e,[t,n,s])=>e.slice(0,t)+s+e.slice(t+n),ut=null;function Vt(e,t){if(document.body.classList.toggle("nocopy",e),Vt.on===e)return;Vt.on=e;let n=e?"addEventListener":"removeEventListener";Vt.stop||(Vt.stop=s=>{s.target.closest?.("input, textarea")&&s.type!=="contextmenu"||(s.preventDefault(),(s.type==="copy"||s.type==="beforeprint")&&t("Copying is turned off on this page."),ut&&s.type==="copy"&&ut.blocked("copy",0))}),Vt.keys||(Vt.keys=s=>{let a=(s.key||"").toLowerCase();(s.ctrlKey||s.metaKey)&&["p","s","u"].includes(a)&&(s.preventDefault(),s.stopPropagation())});for(let s of["copy","cut","contextmenu","dragstart"])document[n](s,Vt.stop,!0);document[n]("keydown",Vt.keys,!0)}async function Or(){if(!ut)return;let e=ut;ut=null,e.stop(),await e.flush(),document.body.classList.remove("working")}async function Rr(e,t,n){await Or();let s=/^q\d+$/.test(t)?An.find(k=>k.n===+t.slice(1)):null,a=s?null:ws(t),o=hh(t);if(t===ua){let k=await n.getTest().catch(()=>null);if(!k||!k.open&&!n.isTeacher()){n.toast("The Python Test is not open."),location.hash="lesson-17";return}o=fh(k)}if(!s&&!a&&!o||s&&!Ps(s)){location.hash="home";return}let r=s?"crawler":o?"python":a.task,i=n.sid(),l=n.backend.workId(i,r),h=s?Ha:o?o.start||{}:a.starters;e.innerHTML='<p class="muted">Opening your work...</p>';let d,p=null,c=null,m="solo",g="";try{if(n.isTeacher()||(p=await n.backend.getPairOf(i,r)),m=rr(p,i),m==="solo"&&(p=null),d=await n.backend.loadWork(l),m==="driver"||m==="navigator"){let k=await n.backend.loadLive(p.id,"code");k&&(d={...d,files:JSON.parse(k.files)}),m==="driver"&&(g=n.backend.workId(un(p,i),r),c=await n.backend.loadWork(g),c&&delete c.id)}}catch{e.innerHTML='<section class="panel"><h1>Your work did not load</h1><p>Check the connection, then reload the page. Nothing was lost.</p></section>';return}let b=!d;d={sid:i,task:r,files:{},passes:{},runs:[],away:[],blocked:{n:0,last:0},ms:0,n:0,started:Date.now(),...d},delete d.id;let x=a?.lab?d.lab||(d.lab={set:i,round:{},done:{},got:0,log:[]}):null,T=()=>d.lab,y=k=>d.files[k]??h[k]??"",D=()=>o?o.isTest?["python_test.py"]:[...new Set(o.exercises.flatMap(k=>k.programs.flatMap(M=>[...M.uses||[],M.file])))].sort((k,M)=>R(k)-R(M)):s?[...Xu(s),...s.n===26?Object.keys(d.files).filter(k=>h[k]===void 0):[]]:Object.keys(h),R=k=>{let M=o.exercises.flatMap(W=>W.programs.map(Y=>Y.file)).indexOf(k);return M<0?99:M},F=k=>a?.gates.find(M=>M.test+".java"===k),q=k=>!!d.passes[k.test],j=()=>a.gates.every(q),N=k=>!!a&&!x&&!F(k)&&!a.gates.some(M=>q(M)&&M.opens.includes(k)),ne=m==="navigator"||m==="wait",re=p?p.names[un(p,i)]||"your partner":"",L=!0,ee=0,ie=null,Ie=0,De=[],Ae=D()[0],Ee=null,yt=[],He=!1,Ot=Date.now(),nt=0,Hn=0,rt=0,lt=!1;document.body.classList.add("working"),e.innerHTML=`<div class="wk">
    <section class="wk-read" aria-label="Instructions" id="wkread"></section>
    <section class="wk-code${m==="solo"?"":" paired"}" aria-label="${ne?"The code":"Your code"}">
      ${m==="solo"?"":'<div class="wk-pair" id="wkpair"></div>'}
      <div class="wk-tabs" role="tablist" id="wktabs"></div>
      <div class="wk-ed"><div id="wked"></div></div>
      <div class="wk-bar" id="wkbar"></div>
      <div class="wk-out" id="wkout" role="status" tabindex="0" aria-label="Results"></div>
      <div class="wk-away" id="wkaway" hidden><div><h2>You left this page</h2><p id="wkawaytext"></p><button class="btn primary big" id="wkback">Continue</button></div></div>
    </section></div>`;function dn(){let k=ae("#wkread");if(o)return is(k);if(x)return Yn(k);s?k.innerHTML=`<p class="small"><a href="#quests">All quests</a> \xB7 <a href="#quest-${s.n}">Quest page</a></p><h1>Quest ${s.n} \xB7 ${O(s.title)}</h1><p>${qr(s.intro)}</p>
      <h2>What you write</h2>${ye(s.write)}<h2>Steps</h2><ol class="qsteps">${Ar(s).map(M=>`<li>${ye(M)}</li>`).join("")}</ol>
      ${s.yours?`<h2>Yours \xB7 ${O(s.yours.title)}</h2>${ye(s.yours.body)}`:""}
      <h2>Hints</h2>${s.start.map((M,W)=>`<details${W?" hidden":""}><summary>Hint ${W+1}</summary><div>${ye(M)}</div></details>`).join("")}
      <h2>Challenge \xB7 ${O(s.challenge.title)}</h2><p class="small muted">Extra. Not graded.</p>${ye(s.challenge.body)}`:k.innerHTML=`<p class="small"><a href="#projects">All projects</a>${a.label?"":` \xB7 <a href="#project-${a.n}">Project page</a>`}</p><h1>${a.label||`Project ${a.n}`} \xB7 ${O(a.title)}</h1>
      <ol class="wk-stages">${a.gates.map(M=>{let W=a.gates.length>1||a.label,Y=q(M),z=!Y&&M===a.gates.find(oe=>!q(oe));return`<li class="${Y?"done":z?"now":""}">${W?`Tests for ${M.cls}`:"Write tests"}</li><li class="${Y?d.best>=100?"done":"now":""}">${W?M.opens.map(oe=>oe.replace(".java","")).join(", "):"Write the project"}</li>`}).join("")}<li class="${d.best>=100?"done":""}">Pass the hidden tests</li></ol>
      ${a.teach?`<details class="teach" ${_r(a,d).length?"":"open"}><summary>How it works</summary><div>${vr(ye(a.teach))}</div></details>`:""}
      ${a.gates.filter((M,W,Y)=>q(M)||M===Y.find(z=>!q(z))).sort((M,W)=>q(W)-q(M)||(q(M)?a.gates.indexOf(W)-a.gates.indexOf(M):0)).map(M=>ye(q(M)?M.building:M.testing)).join("<hr>")}<h2>What it promises</h2>${ye(a.read)}`,kr(k),dt("details:not(.teach, .ask)",k).forEach((M,W,Y)=>M.addEventListener("toggle",()=>{M.open&&Y[W+1]&&(Y[W+1].hidden=!1)}))}let st=k=>Math.round(k).toLocaleString("en-US"),jt=k=>pr.find(([M])=>M===k)?.[1]||k;function Yn(k){let M=k.scrollTop,W=dt("details",k).map(Q=>Q.open),Y=document.activeElement?.dataset?.lab,z=T(),oe=ne?"disabled":"",pe=d.answers||{},$e=(Q,Se,Ge)=>Q?`. Best so far: ${Q} of ${Se}${Ge}`:"",Oe=(Q,Se,Ge,oa="grows like")=>`<select data-lab="${Q}" aria-label="${Se}" ${oe}><option value="">${oa}</option>${Ge.map(([il,ru])=>`<option value="${il}" ${pe[Q]===il?"selected":""}>${O(ru)}</option>`).join("")}</select>`,je=(Q,Se,Ge)=>`<input data-lab="${Q}p" value="${O(pe[Q+"p"]||"")}" placeholder="${Se}" aria-label="${Ge}" autocomplete="off" inputmode="decimal" ${oe}>`,Fe=`<button class="btn small" ${oe}>Lock it in</button>`,ct={mystery:()=>[{name:"Your program",points:"40 points"+$e(z.got,16," tests"),done:z.got===16},{name:"Your machines",points:"12 points each",done:ps.every(Q=>z.done[Q]),html:`<div class="labs">${ps.map(Q=>{let Se=z.done[Q];return Se?`<div class="lab done"><b>${Q}</b><span>${O(Se.was)}${Se.steps?`. You said ${st(Se.guess)}. It takes ${st(Se.steps)}.`:""}</span></div>`:`<form class="lab" data-m="${Q}"><b>${Q}</b>${Oe(Q+"g",`How machine ${Q} grows`,lr.filter(([Ge])=>Q!=="E"||["n","n2","n3"].includes(Ge)))}${Q==="E"?"":je(Q,"steps at 1,048,576",`Steps machine ${Q} takes at 1,048,576`)}${Fe}</form>`}).join("")}</div>`}],sorts:()=>[{name:"Your program",points:"40 points"+$e(z.got,16," tests"),done:z.got===16},{name:"Your sorts",points:"12 points each",done:ps.every(Q=>z.done[Q]),html:`<div class="labs">${ps.map(Q=>{let Se=z.done[Q];return Se?`<div class="lab done"><b>${Q}</b><span>${O(jt(Se.was))}. You said ${st(Se.guess)}. It takes ${st(Se.steps)}.</span></div>`:`<form class="lab" data-m="${Q}"><b>${Q}</b>${Oe(Q+"g",`Which sort ${Q} is`,pr,"this is")}${je(Q,"compares for 1,000,000 in order",`Compares sort ${Q} takes for 1,000,000 numbers in order`)}${Fe}</form>`}).join("")}</div>`}],counts:()=>[{name:"Your formulas",points:"80 points"+$e(z.got,16," tests"),done:z.got===16,before:`<h2>Your loops</h2>${kl(z.set).map((Q,Se)=>`<h3>Loop ${Se+1}</h3><pre class="code">${qs(Q)}</pre>`).join("")}`},{name:"Order of growth",points:"20 points"+$e(z.right,8,""),done:z.right===8,html:`<form id="growths"><div class="labs two">${[1,2,3,4,5,6,7,8].map(Q=>`<label class="lab"><span>Loop ${Q}</span>${Oe(Q+"g",`How loop ${Q} grows`,lr)}</label>`).join("")}</div><button class="btn" ${oe}>Check the growths</button></form>`}],bytes:()=>[{name:"Six objects",points:"8 points each",done:xr.every(Q=>z.done[Q]),html:xr.map(Q=>{let Se=z.done[Q],Ge=th(z.set,+Q,z.round[Q]||0);return`<h3>${Q}. ${O(Ge.title)}</h3><pre class="code">${qs(Ge.code)}</pre>${Se?`<div class="labs"><div class="lab done"><b>${st(Se.steps)}</b><span>${O(Se.was)}.</span></div></div>`:`<p>${qr(Ge.ask)}</p><div class="labs"><form class="lab" data-m="${Q}">${je(Q,"bytes",`Bytes for ${Ge.title}`)}${Fe}</form></div>`}`}).join("")},{name:"A smaller class",points:"52 points"+$e(z.part,52,""),done:z.part===52}]}[a.task](),ze=ct.findIndex(Q=>!Q.done);k.innerHTML=`<p class="small"><a href="#projects">All projects</a></p><h1>Lab ${a.n} \xB7 ${O(a.title)}</h1>
      <ol class="wk-stages">${ct.map((Q,Se)=>`<li class="${Q.done?"done":Se===ze?"now":""}">${Q.name}</li>`).join("")}</ol>${vr(ye(a.read))}
      ${ct.map((Q,Se)=>`${Q.before||""}<h2>Part ${Se+1}. ${Q.name}</h2><p class="small muted">${Q.points}</p>${ye(Se?a.part2:a.part1)}${Q.html||""}`).join("")}
      <p><b>Score: ${a.score(z)} of 100.</b></p>`,kr(k),dt("details",k).forEach((Q,Se)=>{Q.open=!!W[Se]}),dt("[data-lab]",k).forEach(Q=>Q.oninput=()=>{(d.answers||(d.answers={}))[Q.dataset.lab]=Q.value,He=!0,nn()}),dt("form.lab",k).forEach(Q=>Q.onsubmit=Se=>{Se.preventDefault(),Is(Q.dataset.m)});let et=ae("#growths",k);et&&(et.onsubmit=Q=>{if(Q.preventDefault(),lt||ne)return;let Se=[1,2,3,4,5,6,7,8].map(oa=>d.answers?.[oa+"g"]||""),Ge=Se.indexOf("");if(Ge>=0)return n.toast(`Pick a growth for loop ${Ge+1} first.`);H("growth","Checking the growths",{growths:Se})}),Y&&ae(`[data-lab="${Y}"]`,k)?.focus(),k.scrollTop=M}let Gn=k=>{let M=String(k||"").replace(/[,\s_]/g,"").match(/^(\d+\.?\d*|\.\d+)(?:e\+?(\d+)|[x*×]10\^?(\d+))?$/i);return M?+M[1]*10**+(M[2]||M[3]||0):NaN};function Is(k){if(lt||ne)return;let M=d.answers||{},W=Gn(M[k+"p"]);if(a===ao)return W>0?H("lock",`Checking your answer for number ${k}`,{machine:k,guess:W}):n.toast("Write a number of bytes first.");if(!M[k+"g"])return n.toast(a===En?`Pick which sort ${k} is first.`:`Pick how machine ${k} grows first.`);if((k!=="E"||a===En)&&!(W>0))return n.toast("Write your prediction as a number, such as 12,345,678 or 1.2e7.");H("lock",`Checking your answer for ${a===En?"sort":"machine"} ${k}`,{machine:k,growth:M[k+"g"],...k==="E"&&a!==En?{}:{guess:W}})}function Qn(k){let M=T();if(k.program&&(M.got=Math.max(M.got||0,k.got)),k.part!==void 0&&(M.part=Math.max(M.part||0,k.part)),k.locked){let W=k.locked,Y={t:Date.now(),m:W,said:k.said,was:k.was,ok:k.ok,...k.steps?{guess:k.guess,steps:k.steps}:{}};M.log=[...M.log||[],Y].slice(-60),k.ok?M.done[W]=Y:M.round[W]=(M.round[W]||0)+1;for(let z of["g","p"])delete d.answers?.[W+z]}k.growth&&(M.right=Math.max(M.right||0,k.right)),(k.program||k.locked||k.growth)&&(d.best=Math.max(d.best||0,a.score(M)))}function is(k){let M=k.scrollTop,W=document.activeElement?.dataset?.ans,Y=document.activeElement?.selectionStart,z=dt("details",k).map(oe=>oe.open);k.innerHTML=o.isTest?gh(o,d):wh(o,d,{watching:ne}),dt("details",k).forEach((oe,pe)=>{oe.open=!!z[pe]}),dt("[data-ans]",k).forEach(oe=>{let pe=()=>{oe.style.height="auto",oe.style.height=oe.scrollHeight+2+"px"};oe.value&&pe(),oe.oninput=()=>{(d.answers||(d.answers={}))[oe.dataset.ans]=oe.value,He=!0,pe();let $e=Date.now();$e-nt<6e4&&(d.ms+=$e-nt),nt=$e;let Oe=ae("#wksaved");Oe&&(Oe.textContent="Saving..."),Un()};for(let $e of["paste","drop"])oe.addEventListener($e,Oe=>{Oe.preventDefault(),Oe.stopPropagation(),cs($e,(Oe.clipboardData?.getData("text/plain")||"").length)});if(oe.dataset.ans===W){oe.focus();try{oe.setSelectionRange(Y,Y)}catch{}}}),dt("[data-open]",k).forEach(oe=>oe.onclick=()=>{ls(oe.dataset.open)}),dt("[data-rec]",k).forEach(oe=>oe.onclick=()=>Zo(oe.dataset.rec)),dt("[data-back]",k).forEach(oe=>oe.onclick=()=>aa(o.exercises.find(pe=>pe.n===+oe.dataset.back))),k.scrollTop=M}let Un=()=>{let k=Mn(d,o),M=ae("#stepcount");M&&(M.textContent=`${k.got} of ${k.of} steps done`)},en=k=>o.isTest?"uv run pytest test_python_test.py":o.exercises.flatMap(M=>M.programs).find(M=>M.file===k)?.cmd.replace(/^(uv run \w+\.py) .*$/,"$1")||`uv run ${k}`,kt="";function ls(k){k!==Ae&&(Ae=k,kt=en(k),Yt(),xt(),Ue(),nn()),Ee.textarea.focus()}let Ht=k=>k.programs.flatMap(M=>[...M.uses||[],M.file]),tn=k=>k.runs.every((M,W)=>d.did?.[`${k.n}-r${W+1}`]);function Zo(k){let M=Bs(o).find(z=>z.key===k),W=M.x,Y=Ht(W);if(!tn(W))return n.toast(`First run Ex ${W.n} and match the output.`);if(M.kind==="drill"&&!(d.answers?.[k]||"").trim()){n.toast("Write your prediction first."),ae(`[data-ans="${k}"]`).focus();return}if(M.d.edit&&Y.every(z=>d.good?.[z]===void 0||y(z).trimEnd()===d.good[z].trimEnd()))return n.toast("Make the change in the editor first.");Y.includes(Ae)||(Ae=W.programs[W.programs.length-1].file,kt=en(Ae),Yt(),xt(),Ue()),js(k)}function aa(k){let M=0;for(let W of Ht(k)){let Y=d.good?.[W];Y!==void 0&&Y!==y(W)&&(Tn(W,Y),M++)}M&&xt(),n.toast(M?"Your program is back the way it was.":tn(k)?"Nothing has changed.":"The output has not matched yet, so there is nothing to put back.")}async function js(k,M=[]){if(lt||ne)return;let W=kt.trim()||en(Ae),Y=o.exercises.find(je=>je.predict&&je.runs[0].cmd===W);if(Y&&!pa(d,Bs(o).find(je=>je.key===Y.n+"-p"))){n.toast(`Fill in all ${Y.predict} predictions first.`),dt(`[data-ans^="${Y.n}-p"]`).find(je=>!je.value.trim())?.focus();return}if(o.isTest&&!n.isTeacher()&&!(await n.getTest().catch(()=>null))?.open){n.toast("The test is closed."),await mt(),location.hash="lesson-17";return}lt=!0,Ue();let z=ae("#wkout");M.length||(z.innerHTML='<p class="muted">Running...</p>',mt());let oe=o.isTest?{"python_test.py":y("python_test.py")}:Object.fromEntries([...new Set([...Object.keys(d.files).filter(je=>je!=="python_test.py"),...D()])].map(je=>[je,y(je)])),pe=Date.now(),Oe=await Th({command:W,files:oe,typed:M},{see:je=>{Date.now()-pe<250||(pe=Date.now(),z.innerHTML=`<pre>${O(je.slice(-2e4))}</pre>`,z.scrollTop=z.scrollHeight)},note:je=>{z.innerHTML=je===null?'<p class="muted">Running...</p>':`<p class="muted">Loading ${O({numpy:"NumPy",matplotlib:"Matplotlib",pytest:"pytest"}[je]||je)}. The first time can take half a minute...</p>`}});if(lt=!1,ut===ht){if(Ue(),Oe.status==="input"){z.innerHTML=`<pre>${O(Oe.text)}<input class="stdin" aria-label="Type what the program asked for, then press Enter" autocomplete="off" spellcheck="false"></pre><p class="small muted">The program is waiting. Type, then press Enter.</p>`,z.classList.remove("bad");let je=ae(".stdin",z);je.focus(),je.onkeydown=Fe=>{Fe.key==="Enter"&&(Fe.preventDefault(),js(k,[...M,je.value]))};return}if(Oe.status==="broken"){z.innerHTML="<p><b>Python did not load.</b> Check the connection, then press Run again. Your work is saved.</p>";return}er(Oe,W,k)}}function er(k,M,W){let Y=d.did||(d.did={}),z=Date.now(),oe=(ze,et)=>{d.runs.push({t:z,a:M,ok:et}),d.runs.length>400&&d.runs.shift()},pe="",$e=k.status==="ok";if(o.isTest){let ze=k.text.trimEnd().split(`
`).pop(),et=oa=>+(ze.match(new RegExp(`(\\d+) ${oa}`))?.[1]||0),Q=et("passed"),Se=Math.max(Q+et("failed"),6);d.test={got:Q,of:Se,t:z},$e=Q===Se,oe(M,$e);let Ge=ae("#tscore");Ge&&(Ge.hidden=!1,Ge.innerHTML=`<b>${Q} of ${Se} tests pass.</b>`)}else if(W){let ze=Bs(o).find(Ge=>Ge.key===W),et=ze.x.runs.findIndex(Ge=>Ge.cmd===M),Q=et<0?ze.x.runs.length-1:et,Se=ze.x.runs[Q].expect??Y[`${ze.x.n}-r${Q+1}`]?.full;Y[W]={t:z,out:uh(Se,k.text,k.status)},oe(M,$e),$e=!0,pe=`<p class="big-ok">Kept as <b>${W.includes("-d")?"Study Drill":"Break It"} ${W.match(/\d+$/)[0]}</b>. Undo the change before the next one, unless the assignment says to leave it.</p>`,ze.kind==="drill"&&!pa(d,ze)&&(pe+="<p>Now write what you saw.</p>")}else{let ze=o.exercises.flatMap(Q=>Q.runs.map((Se,Ge)=>({x:Q,k:Se,id:`${Q.n}-r${Ge+1}`}))).filter(({k:Q})=>Q.cmd===M.replace(/\s+/g," ")).map(Q=>({...Q,off:dh(Q.k,k.text,k.status)})),et=ze.find(Q=>!Q.off);if(oe(M,et?!0:$e),et){let Q=!Y[et.id];if(Q||et.k.last){d.good||(d.good={});for(let Se of Ht(et.x))d.good[Se]=y(Se)}Q&&(Y[et.id]={t:z,...et.k.lines?{full:k.text.slice(0,4e3)}:{}}),$e=!0,pe=`<p class="big-ok"><b>${et.k.lines?`${et.k.lines} lines. Compare them with your predictions.`:et.k.last?`The last line says ${O(et.k.last)}.`:"The output matches."}</b></p>`}else if(ze.length&&!Y[ze[ze.length-1].id]){let Q=ze.find(Se=>!Y[Se.id])?.off;Q&&(pe=Q.line?`<p><b>Not the same yet.</b> Look at line ${Q.line} of the output.</p><table class="two"><tr><th>Yours</th><td><code>${Q.got===void 0?"nothing":O(Q.got)||"a blank line"}</code></td></tr><tr><th>Expected</th><td><code>${Q.want===void 0?"nothing":O(Q.want)||"a blank line"}</code></td></tr></table>`:Q.say?`<p>${qr(Q.say)}</p>`:"")}}He=!0;let Oe=(k.wrote||[]).filter(ze=>ze.png).map(ze=>({name:ze.name,url:ze.url||Ba(ze.png)})),je=(k.wrote||[]).filter(ze=>!ze.png),Fe={py:1,ok:$e,say:pe,text:k.text.slice(0,6e4),pics:Oe,docs:je};if(c){Object.assign(c,{answers:{...c.answers,...d.answers},did:{...c.did,...Y},good:d.good,runs:[...c.runs||[],{t:z,a:M,ok:$e,pair:1}].slice(-400)});let ze=JSON.stringify(Fe).length<7e5?Fe:{...Fe,pics:[]};n.backend.saveLive(p.id,"result",{r:JSON.stringify(ze),label:"Running",at:z}).catch(()=>{}),n.backend.saveLive(p.id,"code",{files:JSON.stringify(d.files),answers:JSON.stringify(d.answers||{}),did:JSON.stringify(Y),file:Ae,sel:[0,0],seq:++ee}).catch(()=>{})}mt(),is(ae("#wkread"));let ct=ae("#wkout");ct.innerHTML=ue(Fe),ct.scrollTop=0,ct.classList.toggle("bad",!$e),B(ct)}let Ba=k=>{let M="";for(let W=0;W<k.length;W+=8192)M+=String.fromCharCode(...k.subarray(W,W+8192));return"data:image/png;base64,"+btoa(M)},tr=k=>`${k.say}<pre>${O(k.text||"It printed nothing.").replace(/File &quot;\/python-for-ai\/(\w+\.py)&quot;, line (\d+)/g,(M,W,Y)=>D().includes(W)?`<button class="linkish" data-file="${W}" data-line="${Y}">${M}</button>`:M)}</pre>
    ${k.pics.map(M=>`<figure class="pic"><img src="${M.url}" alt="${O(M.name)}"><figcaption class="small">${O(M.name)}</figcaption></figure>`).join("")}
    ${k.docs.length?`<h3>Files it wrote</h3>${k.docs.map(M=>`<details><summary>${O(M.name)} <span class="small muted">${M.size.toLocaleString("en-US")} bytes</span></summary><pre>${O(M.text)}${M.size>4e3?`
...`:""}</pre></details>`).join("")}`:""}`;function Yt(){ae("#wktabs").innerHTML=D().map(W=>`<button role="tab" aria-selected="${W===Ae}" class="${W===Ae?"on":""}" data-f="${O(W)}" ${N(W)?"disabled":""} title="${N(W)?"Opens when your tests are accepted":O(W)}">${N(W)?"\u{1F512} ":""}${O(gs(W))}</button>`).join("")+(s?.n===26&&!ne?'<button id="wknew">+ your class</button>':"")+'<span class="wk-saved small" id="wksaved"></span>',dt("[data-f]",ae("#wktabs")).forEach(W=>W.onclick=()=>{Ae=W.dataset.f,o&&(kt=en(Ae)),L=!1,Yt(),xt(),Ue(),Ee.textarea.focus(),nn(),ne&&ge()});let k=ae("#wktabs .on");k&&(ae("#wktabs").scrollLeft=Math.max(0,k.offsetLeft-ae("#wktabs").offsetLeft-40));let M=ae("#wknew");M&&(M.onclick=()=>{let W=prompt("Name your class, with a capital letter first:");if(W===null)return;let Y=W.trim().replace(/\.java$/,"");if(!/^[A-Z][A-Za-z0-9]{0,30}$/.test(Y))return n.toast("Use letters and numbers, starting with a capital letter.");let z=`src/mine/${Y}.java`;if(D().includes(z))return n.toast("You already have that file.");Tn(z,`package mine;

public class ${Y} {

}
`),Ae=z,Yt(),xt()})}let hs={clip:"",blocked:(k,M)=>cs(k,M)};function xt(){let k=ae("#wked");if(k.innerHTML="",k.className="",Ee=ll(k,{code:y(Ae),label:gs(Ae),minLines:18,guard:hs,watch:ne,lang:Wa(Ae),onChange:M=>Tn(Ae,M)}),m==="driver")for(let M of["keyup","click"])Ee.textarea.addEventListener(M,()=>nn())}function Tn(k,M){if(ne)return;let W=y(k);if(W===M)return;let Y=Date.now();yt.push([Y,k,...Pr(W,M)]),d.files[k]=M,He=!0,Y-nt<6e4&&(d.ms+=Y-nt),nt=Y,nn();let z=ae("#wksaved");z&&(z.textContent="Saving...")}function cs(k,M){if(k==="copy")return;let W=Date.now();yt.push([W,"",k,M,""]),d.blocked={n:(d.blocked.n||0)+1,last:W},He=!0,n.toast(k==="paste"||k==="drop"?"Pasting from outside is turned off. Type your code. You can still move code around inside the editor.":"That text did not come from the keyboard, so it was not added.")}let Vn=null;function nn(k){if(m!=="driver"||ie&&!k)return;clearTimeout(ie);let M=async()=>{ie=null;try{await n.backend.saveLive(p.id,"code",{files:JSON.stringify(d.files),...o||x?{answers:JSON.stringify(d.answers||{}),did:JSON.stringify((x?d.lab:d.did)||{})}:{},file:Ae,sel:[Ee?.textarea.selectionStart||0,Ee?.textarea.selectionEnd||0],seq:++ee})}catch(W){console.error(W)}};if(k)return M();ie=setTimeout(M,450)}async function nr(k){c&&(k.some(M=>M[1])&&(await n.backend.addLog(g,{at:Date.now(),ev:JSON.stringify(k.filter(M=>M[1]||M[2]==="driver")),...c.n?{}:{start:JSON.stringify(h)}}),c.n=(c.n||0)+1),Object.assign(c,{files:d.files,updated:d.updated,...o?{answers:{...c.answers,...d.answers}}:{},...x?{lab:d.lab,answers:d.answers||{},best:Math.max(c.best||0,d.best||0)}:{}}),await n.backend.saveWork(g,c))}async function mt(){ne||(Vn&&await Vn,ie&&await nn(!0),!(!He&&!yt.length)&&(Vn=(async()=>{let k=yt;yt=[],He=!1,d.updated=Date.now();try{k.length&&(await n.backend.addLog(l,{at:Date.now(),ev:JSON.stringify(k),...d.n===0?{start:JSON.stringify(h)}:{}}),d.n++),await n.backend.saveWork(l,d),await nr(k);let M=ae("#wksaved");M&&ut===ht&&(M.textContent=c?"Saved for both of you":"Saved")}catch(M){console.error(M),yt=k.concat(yt),He=!0;let W=ae("#wksaved");W&&ut===ht&&(W.textContent="Not saved. Check the connection.")}})(),await Vn,Vn=null))}let sr=()=>{!rt&&!document.hasFocus()&&(rt=Date.now())},Sn=()=>setTimeout(()=>{ut===ht&&sr()},250),Na=()=>{document.visibilityState==="hidden"&&(rt||(rt=Date.now()),mt())},ds=()=>{if(!rt||ut!==ht)return;let k=Date.now()-rt;if(k<3e3){rt=0;return}ae("#wkawaytext").textContent=`You were away for ${Ns(k)}. That is kept with your work. The assignment and the results stay on this page, so you can finish without leaving it.`,ae("#wkaway").hidden=!1,ae("#wkback").focus()},Fa=()=>{let k=Date.now()-rt;d.away.push({at:rt,s:Math.round(k/1e3)}),d.away.length>300&&d.away.shift(),yt.push([rt,"","away",Math.round(k/1e3),""]),rt=0,He=!0,C(),ae("#wkaway").hidden=!0,Ee.textarea.focus()};n.isTeacher()||(addEventListener("blur",Sn),addEventListener("focus",ds),document.addEventListener("visibilitychange",Na),document.addEventListener("visibilitychange",ds)),ae("#wkback").onclick=Fa;let ar=setInterval(()=>{Ee?.checkOutside(),He&&Date.now()-Ot>15e3&&(Ot=Date.now(),mt())},2e3),za=()=>{mt()};addEventListener("pagehide",za);let C=()=>{(m==="driver"||m==="navigator")&&n.backend.saveLive(p.id,i,{seen:Date.now(),away:d.away.slice(-100)}).catch(()=>{})};async function I(k,M={}){let W=n.runner();if(!W)return{error:"Running code is not turned on yet. Your work is saved."};let Y=Object.fromEntries(s?Object.entries(d.files).filter(([pe,$e])=>$e!==h[pe]):D().filter(pe=>!N(pe)).map(pe=>[pe,y(pe)])),z=await n.backend.token();return(await fetch(W,{method:"POST",headers:{"Content-Type":"application/json",...z?{Authorization:"Bearer "+z}:{}},body:JSON.stringify({task:r,action:k,sid:i,...a?{passes:d.passes}:{},...x?{set:T().set,rounds:T().round}:{},files:Y,...c?{partner:un(p,i)}:{},...M})})).json()}async function H(k,M,W){var $e,Oe;if(lt||ne)return;lt=!0,Ue(),mt(),m==="driver"&&n.backend.saveLive(p.id,"result",{r:"",label:M,at:Date.now()}).catch(()=>{});let Y=ae("#wkout");Y.innerHTML=`<p class="muted">${O(M)}...</p>`;let z;try{z=await I(k,W)}catch{z={error:"The server did not answer. Check the connection and try again. The first run of the day can take a few seconds longer."}}if(lt=!1,ut!==ht)return;let oe={t:Date.now(),a:s?"q"+k:k,ok:!!z.ok};if(z.compile&&(oe.compile=1),z.score!==void 0&&(oe.score=z.score,d.best=Math.max(d.best||0,z.score),d.report=z.text),z.caught!==void 0&&(oe.caught=z.caught),z.program&&(oe.got=z.got),z.growth&&(oe.got=z.right,oe.of=8),z.locked&&(oe.a=({bytes:"number ",sorts:"sort "}[a.task]||"machine ")+z.locked,oe.said=z.said?`${z.said}. It was ${z.was}`:`${z.guess}. It was ${z.steps}`),x&&(Qn(z),nn()),s&&z.text){let je=z.text.match(/points: (\d+) of (\d+)/);je&&+k&&((d.quests||(d.quests={}))[k]={got:+je[1],of:+je[2],t:Date.now()})}z.error||(d.runs.push(oe),d.runs.length>400&&d.runs.shift());let pe=!!z.pass&&!d.passes[z.test];if(z.pass&&(d.passes[z.test]=z.pass),He=!0,c){z.error||(c.runs=[...c.runs||[],{...oe,pair:1}].slice(-400)),z.score!==void 0&&(c.best=Math.max(c.best||0,z.score),c.report=z.text),s&&d.quests?.[k]&&((c.quests||(c.quests={}))[k]=d.quests[k]),z.partnerPass&&(($e=c.passes||(c.passes={}))[Oe=z.test]||($e[Oe]=z.partnerPass));let{pass:je,partnerPass:Fe,...ct}=z;n.backend.saveLive(p.id,"result",{r:JSON.stringify({...ct,opened:pe}),label:M,at:Date.now()}).catch(()=>{})}mt(),pe&&(d.opened=Date.now(),mt(),dn(),Yt()),(a&&z.score>=100||z.program||z.locked||z.growth)&&dn(),Ue(),Y.innerHTML=ue(z,pe),Y.scrollTop=0,Y.classList.toggle("bad",!z.ok),B(Y),ae("#wkopen",Y)?.addEventListener("click",()=>{Ae=F(z.test+".java").opens[0],Yt(),xt(),Ue(),Ee.textarea.focus()}),pe&&(ae("#wkread").scrollTop=0)}function B(k){dt("[data-line]",k).forEach(M=>M.onclick=()=>{let W=D().find(Y=>gs(Y)===M.dataset.file&&!N(Y));W&&(W!==Ae&&(Ae=W,Yt(),xt(),Ue()),Ee.mark(+M.dataset.line,"err"),Ee.focusLine(+M.dataset.line))})}let Z=k=>O(k).replace(/([A-Z]\w*\.java)(:|, line | line )(\d+)/g,'<button class="linkish" data-file="$1" data-line="$3">$1$2$3</button>'),me=(k,M)=>{let W=Math.round(Math.abs(k/M-1)*100);return W<1?"less than 1% off":k>5*M?"far too high":k*5<M?"far too low":`${W}% too ${k>M?"high":"low"}`};function ue(k,M){if(k.py)return tr(k);if(k.error)return`<p><b>${O(k.error)}</b></p>`;if(k.locked&&!k.said)return`<p class="${k.ok?"big-ok":""}"><b>${k.ok?`Number ${k.locked} is right: ${st(k.steps)} bytes.`:`Not this time. It takes ${st(k.steps)} bytes, and you said ${st(k.guess)}.`}</b></p><p>${O(k.was[0].toUpperCase()+k.was.slice(1))}.</p>${k.ok?"":`<p>Number ${O(k.locked)} is a different one now. Try it.</p>`}`;if(k.locked&&a===En)return`<p class="${k.ok?"big-ok":""}"><b>${k.ok?`Sort ${k.locked} is done.`:k.growthOk?"That is the right sort. The prediction is not close enough.":k.guessOk?"The prediction is close enough. It is another sort.":"Not this time."}</b></p>
      <table class="two"><tr><th>It is</th><td>${O(jt(k.was))}</td></tr><tr><th>You said</th><td>${O(jt(k.said))}</td></tr><tr><th>Compares for 1,000,000 in order</th><td>${st(k.steps)}</td></tr><tr><th>You said</th><td>${st(k.guess)}, ${me(k.guess,k.steps)}</td></tr></table>
      ${k.ok?"":`<p>Sort ${O(k.locked)} is a different one now. Press <b>Run main</b> to see it.</p>`}`;if(k.locked)return`<p class="${k.ok?"big-ok":""}"><b>${k.ok?`Machine ${k.locked} is done.`:k.growthOk?"The growth is right. The prediction is not.":k.guessOk?"The prediction is close enough. The growth is not right.":"Not this time."}</b></p>
      <table class="two"><tr><th>It grows like</th><td>${O(k.was)}</td></tr><tr><th>You said</th><td>${O(k.said)}</td></tr>${k.steps?`<tr><th>Steps at 1,048,576</th><td>${st(k.steps)}</td></tr><tr><th>You said</th><td>${st(k.guess)}, ${me(k.guess,k.steps)}</td></tr>`:""}</table>
      ${k.ok?"":`<p>You have a new machine ${O(k.locked)}. Press <b>Run main</b> to see it.</p>`}`;if(k.growth)return`<p class="${k.ok?"big-ok":""}"><b>${k.right} of 8 growths are right.</b></p>`;if(k.program)return`<p class="${k.ok?"big-ok":""}"><b>${k.got} of ${k.of} tests pass.</b>${k.ok&&{mystery:" Now use it on your own machines.",sorts:" Now name your own sorts.",counts:" Now do the growths."}[a.task]||""}${k.part!==void 0?` That is ${k.part} of 52 points.`:""}</p>${k.note?`<p>${O(k.note)}</p>`:""}<ul class="wk-list">${k.tests.map(Y=>`<li class="${Y.ok?"ok":"no"}"><b>${Y.ok?"PASS":"FAIL"}</b> ${O(Y.name)}${Y.why?`<br><span class="small">${Z(Y.why)}</span>`:""}</li>`).join("")}</ul>`;if(k.compile)return`<p><b>It does not compile, so nothing ran.</b> Fix the first error first.</p><pre>${Z(k.compile)}</pre>`;let W=(k.tests||[]).map(Y=>`<li class="${Y.ok?"ok":"no"}"><b>${Y.ok?"PASS":"FAIL"}</b> ${O(Y.name)}${Y.why?`<br><span class="small">${Z(Y.why)}</span>`:""}</li>`).join("");return k.bugs?`${M||k.ok?`<p class="big-ok"><b>Your tests are accepted.</b> They catch ${k.caught} of ${k.bugs.length} broken versions.</p>${M?`<button class="btn primary" id="wkopen">Open ${O(F(k.test+".java").opens[0])}</button>`:""}`:k.fair?`<p><b>Not yet.</b> Your tests catch ${k.caught} of ${k.bugs.length} broken versions. You need ${k.need}${k.tests.length<k.needTests?`, and at least ${k.needTests} tests. You have ${k.tests.length}`:""}.</p>`:`<p><b>A test fails on a correct ${O(k.test.replace(/Test$/,""))}, so the test is wrong.</b> Draw it and work out the answer again. No broken versions count until every test passes here.</p>`}
      <h3>Your tests on a correct ${O(k.test.replace(/Test$/,""))}</h3><ul class="wk-list">${W||"<li>There are no tests yet.</li>"}</ul>
      ${k.fair?`<h3>Broken versions, by what is broken</h3><ul class="wk-list two">${k.bugs.map(Y=>`<li class="${Y.caught?"ok":"no"}"><b>${Y.caught?"CAUGHT":"MISSED"}</b> ${O(Y.area)}</li>`).join("")}</ul>`:""}`:k.tests?`<p><b>${k.ok?"Every test you wrote passes.":"Some of your tests fail."}</b></p><ul class="wk-list">${W}</ul>${k.text?`<h3>Printed</h3><pre>${O(k.text)}</pre>`:""}`:k.score!==void 0?`<p class="${k.ok?"big-ok":""}"><b>Hidden tests: ${k.score.toFixed(2)} of 100.</b>${d.best>k.score?` Your best is ${d.best.toFixed(2)}.`:""}</p><details class="wk-guide"><summary>How to read this report</summary>${ye(a.guide||_s)}</details><pre>${Z(k.text)}</pre>`:`<pre>${Z(k.text||"It printed nothing.").replace(/^( *)(PASS)/gm,'$1<b class="t-ok">$2</b>').replace(/^( *)(FAIL)/gm,'$1<b class="t-no">$2</b>')}</pre>`}let te=a?.main.args||"",U=a?.main.inputs?.[0]||"";function ge(k){let M=ae("#wkpair");if(!M)return;let Y=(k===void 0?ge.on:ge.on=Date.now()-k<75e3)?"":" They do not have the editor open right now.";M.innerHTML=m==="wait"?"<b>Your teacher is pairing you.</b> Your work is saved. One moment.":m==="driver"?`<b>You are driving.</b> ${O(re)} is navigating, and sees every key you type. Say what you are about to write.${Y}`:`<b>You are navigating.</b> ${O(re)} is driving. Read each line, say what comes next, and look out for mistakes.${Y}${L?"":' <button class="btn small" id="wkfollow">Follow the driver</button>'}`;let z=ae("#wkfollow");z&&(z.onclick=()=>{L=!0,K&&fe(K),ge()})}let K=null;function fe(k){if(o&&k.answers){let oe=k.answers+k.did;fe.was!==oe&&(fe.was=oe,d.answers=JSON.parse(k.answers),d.did=JSON.parse(k.did),is(ae("#wkread")))}if(x&&k.answers){let oe=k.answers+k.did;fe.lab!==oe&&(fe.lab=oe,d.answers=JSON.parse(k.answers),d.lab=JSON.parse(k.did),dn())}K=k;let M=JSON.parse(k.files),W=D().join();d.files=M;let Y=L&&k.file&&k.file!==Ae&&D().includes(k.file);Y&&(Ae=k.file),(Y||D().join()!==W)&&(Yt(),Y&&xt());let z=y(Ae);if(Ee.value!==z){let oe=ae(".wk-ed"),pe=oe.scrollTop;Ee.value=z,oe.scrollTop=pe}if(Ae===k.file){let oe=z.slice(0,k.sel[0]).split(`
`).length;Ee.mark(oe,"mate"),L&&dt(".ed .ln")[oe-1]?.scrollIntoView({block:"nearest"})}else Ee.clearMarks()}function _e(k){if(k.at<=Ie)return;Ie=k.at;let M=ae("#wkout");if(!k.r){M.innerHTML=`<p class="muted">${O(k.label)}...</p>`;return}let W=JSON.parse(k.r);W.opened&&n.backend.loadWork(l).then(Y=>{d.passes={...d.passes,[W.test]:"on",...Y?.passes},dn(),Yt(),Ue()}),W.score!==void 0&&(d.best=Math.max(d.best||0,W.score)),M.innerHTML=ue(W,!1),M.scrollTop=0,M.classList.toggle("bad",!W.ok),B(M)}function Ue(){let k=ae("#wkbar"),M=lt?"disabled":"",W=F(Ae),Y=W&&!q(W)?W:null;if(ne){k.innerHTML=`<span class="small muted">${m==="wait"?"":`${O(re)} runs the code. Results show below for both of you.`}</span>`;return}if(o){k.innerHTML=`<form class="wk-cmd"><span aria-hidden="true">$</span><input name="cmd" value="${O(kt||(kt=en(Ae)))}" aria-label="Command" autocomplete="off" autocapitalize="off" spellcheck="false">${lt?'<button type="button" class="btn" id="wkstop">Stop</button>':'<button class="btn primary">Run</button>'}</form>`;let pe=ae(".wk-cmd",k);pe.cmd.oninput=()=>{kt=pe.cmd.value},pe.onsubmit=Oe=>{Oe.preventDefault(),kt=pe.cmd.value,js(null)};let $e=ae("#wkstop");$e&&($e.onclick=Dr);return}if(x){let pe=a===hr||a===En;if(a===ao){k.innerHTML=`<button class="btn primary" id="b1" ${M}>Check my class</button><button class="btn" id="b2" ${M}>Run main</button>`,ae("#b1").onclick=()=>H("check","Checking that it works, and how big it is"),ae("#b2").onclick=()=>H("main","Running main");return}k.innerHTML=`<form id="wkmain" class="row"><button class="btn primary" ${M}>Run main</button><label class="small">${pe?a.main.label:"n ="} ${pe?`<select name="args">${ps.map(Oe=>`<option ${Oe===te?"selected":""}>${Oe}</option>`).join("")}</select>`:`<input name="args" size="7" value="${O(te)}" autocomplete="off">`}</label></form><button class="btn" id="b2" ${M}>${pe?"Check my program":"Check my formulas"}</button>`;let $e=ae("#wkmain");$e.onsubmit=Oe=>{Oe.preventDefault(),te=$e.args.value,H("main",pe?`Running main on ${a.main.label.toLowerCase()} ${te}`:`Running main with n = ${te}`,{args:te})},$e.args.oninput=()=>{te=$e.args.value},ae("#b2").onclick=()=>H("check",pe?a===En?"Checking your arrays, then eight sorts":"Running your program on seven new machines":"Testing your formulas");return}k.innerHTML=s?`<button class="btn primary" id="b1" ${M}>Check</button><button class="btn" id="b2" ${M}>Check every quest</button>`:Y?`<button class="btn primary" id="b1" ${M}>Check my tests</button>`:`<button class="btn primary" id="b1" ${M}>Run my tests</button>${j()?`<button class="btn" id="b2" ${M}>Submit</button>`:""}${N(a.main.file)||a.main.all&&!j()?"":`<form id="wkmain" class="row"><button class="btn ghost" ${M}>Run main</button>${a.main.choices?`<select name="args" aria-label="${O(a.main.label)}">${a.main.choices.map(pe=>`<option ${pe===te?"selected":""}>${O(pe)}</option>`).join("")}</select>`:`<input name="args" size="${Math.max(4,a.main.args.length+1)}" value="${O(te)}" aria-label="${O(a.main.label)}">`}${a.main.inputs?`<label class="small">reading <select name="input">${a.main.inputs.map(pe=>`<option ${pe===U?"selected":""}>${O(pe)}</option>`).join("")}</select></label>`:""}</form>`}`,ae("#b1").onclick=()=>s?H(String(s.n),"Checking Quest "+s.n):Y?H("tests","Checking your tests",{test:Y.test}):H("run","Running your tests");let z=ae("#b2");z&&(z.onclick=()=>s?H("0","Checking every quest"):H("submit","Running the hidden tests. This can take half a minute"));let oe=ae("#wkmain");oe&&(oe.onsubmit=pe=>{pe.preventDefault();let $e=new FormData(oe);te=$e.get("args"),U=$e.get("input")||"",H("main","Running main",{args:te,input:U})})}let ht={flush:mt,blocked:cs,stop(){ht.pair(),o&&Dr(),rt&&(d.away.push({at:rt,s:Math.round((Date.now()-rt)/1e3)}),He=!0),clearInterval(ar),removeEventListener("blur",Sn),removeEventListener("focus",ds),removeEventListener("pagehide",za),document.removeEventListener("visibilitychange",Na),document.removeEventListener("visibilitychange",ds)}};if(ht.pair=()=>{clearTimeout(ie),De.forEach(k=>k())},ut=ht,dn(),Yt(),xt(),Ue(),ge.on=!1,ge(),!n.isTeacher()){let k=Y=>Y?`${Y.id} ${Y.status} ${Y.driver}`:"",M=k(p),W=!1;if(De.push(dl(n.backend,i,r,async Y=>{if((!Y||Y.status==="done"?"":k(Y))===M||W||ut!==ht)return;W=!0;let oe=m,pe=rr(Y,i),$e=ae("#wkpair");$e&&oe!=="wait"&&($e.innerHTML=pe==="solo"?"<b>The pair is ending.</b> You each have a copy of the code.":"<b>Switching.</b> One moment."),Ee&&(Ee.textarea.readOnly=!0),await mt(),oe==="navigator"&&await new Promise(Oe=>setTimeout(Oe,2500)),!(ut!==ht||location.hash!=="#work-"+t)&&(await Rr(e,t,n),n.toast(pe==="driver"?"You are driving now.":pe==="navigator"?"You are navigating now.":pe==="solo"?"The pair has ended. The code is saved in your account.":"Your teacher is pairing you."))})),m==="driver"||m==="navigator"){C();let Y=setInterval(C,3e4);De.push(()=>clearInterval(Y));let z=0;De.push(n.backend.watchLive(p.id,un(p,i),pe=>{z=pe.seen,ge(z),c&&(pe.away||[]).length>(c.away||[]).length&&(c.away=pe.away,He=!0)}));let oe=setInterval(()=>ge(z),2e4);De.push(()=>clearInterval(oe))}m==="navigator"&&(De.push(n.backend.watchLive(p.id,"code",Y=>{ut===ht&&fe(Y)})),De.push(n.backend.watchLive(p.id,"result",Y=>{ut===ht&&_e(Y)}))),m==="driver"&&(ee=(await n.backend.loadLive(p.id,"code").catch(()=>null))?.seq||0,nn())}if(o&&ae(".wk").classList.add("lesson"),o?.isTest&&!n.isTeacher()){let k=setInterval(async()=>{(await n.getTest().catch(W=>W?.code==="permission-denied"?null:{open:!0}))?.open||ut!==ht||(clearInterval(k),await mt(),ut===ht&&(n.toast("The test is closed. Your work is saved."),location.hash="lesson-17"))},1e4);De.push(()=>clearInterval(k))}o&&!ne&&xh(o.data,n.pyodide()).then(()=>{o.given&&$h(o.given)}).catch(k=>{console.error(k),ut===ht&&n.toast("Python did not load. Check the connection, then reload the page.")}),ae("#wkout").innerHTML=`<p class="muted">${b?"Results show here.":"Your work is where you left it. Results show here."}</p>`,b&&!ne&&(He=!0),(m==="driver"||m==="solo"&&d.pair)&&yt.push([Date.now(),"","driver",i,m==="driver"?p.names[i]:""])}var Ah=(e,t)=>e?t==="python"?yh(e):t==="crawler"?Object.entries(e.quests||{}).map(([n,s])=>`Q${n} ${s.got}/${s.of}`).join(", "):ws(t).lab?e.lab?`${{mystery:n=>`Program ${n.got||0} of 16. Machines ${Object.keys(n.done).sort().join(", ")||"none"}`,sorts:n=>`Program ${n.got||0} of 16. Sorts ${Object.keys(n.done).sort().join(", ")||"none"}`,counts:n=>`Formulas ${n.got||0} of 16. Growths ${n.right||0} of 8`,bytes:n=>`Objects ${Object.keys(n.done).length} of 6. Class ${n.part||0} of 52`}[t](e.lab)}. Score ${e.best||0}`:"Started":e.best!==void 0?`Submitted: best ${e.best.toFixed(1)}`:(()=>{let n=ws(t),s=_r(n,e),a=n.gates.find(o=>!s.includes(o));return n.gates.length===1?s.length?"Writing the project":"Writing tests":[...a?[`Writing tests for ${a.cls}`]:["Everything is open"],...a&&s.length?[`${s.map(o=>o.cls).join(", ")} open`]:[]].join(". ")})():"";async function fa(e,t){let n=Object.entries(zs).filter(([,T])=>T.course===t.course().id);if(!n.length){location.hash="teacher";return}let s=Sh(t.course().id),a=zs[s];e.innerHTML='<p class="muted">Loading the class...</p>';let o=(await t.backend.listStudents(t.course().id)).sort(t.byLastName),[r,i]=await Promise.all([t.backend.loadWorkMany(o.map(T=>t.backend.workId(T.id,s))),t.backend.listPairs(t.course().id).then(T=>T.filter(y=>y.task===s))]),l=T=>T.name||T.login||T.email||T.id,h=T=>i.find(y=>y.sids.includes(T)),d=o.filter(T=>!h(T.id)),p=T=>`<option value="">${T}</option>`+d.map(y=>`<option value="${O(y.id)}">${O(l(y))}</option>`).join(""),c=o.map(T=>({s:T,w:r[t.backend.workId(T.id,s)]}));e.innerHTML=`<section class="hero"><h1>Student work</h1><p class="muted">${O(a.title)}. Open a student to play back how the code was written.</p>${n.length>1?`<label>Project <select id="wktask">${n.map(([T,y])=>`<option value="${T}" ${T===s?"selected":""}>${O(y.title.replace("Project ",""))}</option>`).join("")}</select></label>`:""}</section>
    <section class="panel"><h2>Pairs</h2>
      ${i.length?`<div class="tablewrap"><table class="ctable"><thead><tr><th>Driver, who types</th><th>Navigator, who watches</th><th></th></tr></thead><tbody>${i.map(T=>`<tr><td>${O(T.names[T.driver])}</td><td>${O(T.names[un(T,T.driver)])}</td><td class="row"><button class="btn small" data-swap="${T.id}" ${T.status==="on"?"":"disabled"}>Swap</button><button class="btn small ghost" data-end="${T.id}">End</button></td></tr>`).join("")}</tbody></table></div>
      <div class="row"><button class="btn" id="swapall">Swap every pair</button><button class="btn ghost" id="endall">End every pair</button></div>`:'<p class="muted">No one is in a pair.</p>'}
      ${d.length>1?`<form class="row" id="pairform"><label>Driver <select name="driver" required>${p("Choose")}</select></label><label>Navigator <select name="navigator" required>${p("Choose")}</select></label><label>Start from <select name="from"><option value="driver">the driver's code</option><option value="navigator">the navigator's code</option></select></label><button class="btn primary">Make the pair</button></form>`:""}
      <p class="small muted" id="pairmsg" role="status">Both see the code as it is typed. Only the driver can type and run it. It saves to both accounts, and so do the results. If the other student had code of their own, a copy is kept on their page here.</p></section>
    <section class="panel"><div class="tablewrap"><table class="ctable"><thead><tr><th>Student</th><th>Where they are</th><th>Time writing</th><th>Times away</th><th>Pastes stopped</th><th>Last change</th></tr></thead><tbody>
    ${c.map(({s:T,w:y})=>`<tr><td><a href="#work-of-${encodeURIComponent(T.id)}">${O(T.name||T.login||T.email)}</a></td><td>${y?O(Ah(y,s))||"Started":'<span class="muted">Not started</span>'}${h(T.id)?`<br><span class="small muted">${h(T.id).driver===T.id?"Driving":"Navigating"} with ${O(h(T.id).names[un(h(T.id),T.id)])}</span>`:""}</td><td>${y?Ns(y.ms||0):""}</td><td>${y?.away?.length?`${y.away.length} (${Ns(y.away.reduce((D,R)=>D+R.s,0)*1e3)})`:""}</td><td>${y?.blocked?.n||""}</td><td>${y?ma(y.updated):""}</td></tr>`).join("")}
    </tbody></table></div>
    <div class="row"><button class="btn" id="wkzip">Download everyone's code</button></div>
    <p class="small muted">Times away and stopped pastes are reasons to look at the playback, not proof of anything. ${ws(s)&&!ws(s).lab?"The download is ready for <code>grade.sh --all</code>.":""}</p></section>`;let m=()=>{location.hash==="#work-list"&&fa(e,t)},g=T=>{let y=ae("#pairmsg");y&&(y.textContent=T)},b=async(T,y)=>{dt("#pairform button, [data-swap], [data-end], #swapall, #endall").forEach(D=>D.disabled=!0),g(T);try{await y(),m()}catch(D){console.error(D);let R="That did not work: "+(D.message||D);await fa(e,t),g(R)}};ae("#wktask")&&(ae("#wktask").onchange=T=>{Ju(t.course().id,T.target.value),fa(e,t)}),dt("[data-swap]").forEach(T=>T.onclick=()=>b("Swapping...",()=>ir(t.backend,i.find(y=>y.id===T.dataset.swap)))),dt("[data-end]").forEach(T=>T.onclick=()=>b("Ending the pair...",()=>Ya(t.backend,i.find(y=>y.id===T.dataset.end)))),ae("#swapall")&&(ae("#swapall").onclick=()=>b("Swapping every pair...",async()=>{for(let T of i)T.status==="on"&&await ir(t.backend,T)}),ae("#endall").onclick=()=>b("Ending every pair...",async()=>{for(let T of i)await Ya(t.backend,T)}));let x=ae("#pairform");x&&(x.onsubmit=T=>{T.preventDefault();let y=new FormData(x),D=y.get("driver"),R=y.get("navigator");if(D===R)return g("Choose two different students.");let F=Object.fromEntries([D,R].map(q=>[q,l(o.find(j=>j.id===q))]));b("Making the pair. This takes a few seconds...",()=>hl({backend:t.backend,course:t.course().id,task:s,driver:D,navigator:R,from:y.get("from")==="navigator"?R:D,names:F,starts:s==="crawler"?Ha:s==="python"?{}:ws(s).starters,diff:Pr,grant:q=>Ch(t,s,q)}))}),ae("#wkzip").onclick=()=>{let T={};for(let{s:y,w:D}of c)if(D)for(let[R,F]of Object.entries(D.files))T[`${(y.name||y.id).replace(/[^\w.@ -]/g,"").trim().replace(/ /g,"_")}/${R}`]=F;Lr(`${s}.zip`,Fs(T))}}async function Ch(e,t,n){let s=await e.backend.token(),a=await(await fetch(e.runner(),{method:"POST",headers:{"Content-Type":"application/json",...s?{Authorization:"Bearer "+s}:{}},body:JSON.stringify({task:t,action:"grant",sid:n})})).json();if(!a.passes)throw new Error(a.error||"The server did not answer.");return a.passes}async function ho(e,t,n){let s=Sh(n.course().id),a=ws(s);if(!s){location.hash="teacher";return}let o=n.backend.workId(t,s),[r,i,l]=await Promise.all([n.backend.findStudent({email:t}).then(L=>L||(t.startsWith("gh-")?n.backend.findStudent({ghId:t.slice(3)}):null)),n.backend.loadWork(o),n.backend.loadLog(o)]),h=r?.name||r?.login||t;if(!i){e.innerHTML=`<section class="panel"><p class="small"><a href="#work-list">All students</a></p><h1>${O(h)}</h1><p>Nothing has been written yet for ${O(zs[s].title)}.</p>${a&&!a.lab?'<button class="btn" id="wkgrant">Open all of the project without tests</button>':""}</section>`,re();return}let d=l.flatMap(L=>{try{return JSON.parse(L.ev)}catch{return[]}}),p=l[0]?.start?JSON.parse(l[0].start):{},c=t,m=[],g=[];for(let L of d)L[2]==="driver"&&!L[1]&&(c=L[3]),L[1]&&(m.push(L),c===t&&!L[5]&&g.push(L));let b=g.reduce((L,ee)=>L+ee[4].length,0),x=g.reduce((L,ee)=>L+ee[3],0);if(e.innerHTML=`<section class="panel"><p class="small"><a href="#work-list">All students</a></p><h1>${O(h)}</h1>
      ${a?`<p class="small muted">${O(zs[s].title)}</p>`:""}<p>${O(Ah(i,s))||"Started"} \xB7 ${Ns(i.ms||0)} writing \xB7 ${b} characters typed, ${x} taken out \xB7 ${i.runs?.length||0} run${i.runs?.length===1?"":"s"} \xB7 away ${i.away?.length||0} time${i.away?.length===1?"":"s"} \xB7 ${i.blocked?.n||0} paste${i.blocked?.n===1?"":"s"} stopped</p>
      ${a&&_r(a,i).length<a.gates.length?'<button class="btn small" id="wkgrant">Open all of the project without tests</button>':""}</section>
    ${i.kept?.length?`<section class="panel"><h2>Before the pair</h2><p>${O(h)} had different code in ${i.kept[i.kept.length-1].files?Object.keys(i.kept[i.kept.length-1].files).map(L=>`<code>${O(gs(L))}</code>`).join(", "):""} before a pair began on ${ma(i.kept[i.kept.length-1].at)}. It is kept here.</p><details><summary>Read it</summary>${Object.entries(i.kept[i.kept.length-1].files).map(([L,ee])=>`<h3>${O(gs(L))}</h3><pre class="wk-show">${qs(ee,Wa(L))}</pre>`).join("")}</details><div class="row" style="margin-top:10px"><button class="btn small" id="wkrestore">Put it back</button><span class="small muted" id="wkrestoremsg"></span></div></section>`:""}
    ${s==="python"?`<section class="panel"><h2>Answers</h2><label>Assignment <select id="ansof">${Qt.filter(L=>L.exercises).map(L=>{let ee=Mn(i,L);return`<option value="${L.n}">A${String(L.n).padStart(2,"0")} \xB7 ${ee.got} of ${ee.of}</option>`}).join("")}</select></label>${i.test?`<p>Python Test: <b>${i.test.got} of ${i.test.of}</b> tests pass, last run ${ma(i.test.t)}.</p>`:""}<div id="answers"></div></section>`:""}
    <section class="panel"><h2>Playback</h2><div class="row"><button class="btn primary" id="pbplay">Play</button><label class="small">Speed <select id="pbspeed"><option value="20">20 times</option><option value="60" selected>60 times</option><option value="300">300 times</option></select></label><span class="small" id="pbat"></span></div>
      <input type="range" id="pb" min="0" max="${d.length}" value="${d.length}" aria-label="Change number"><p class="small" id="pbnote" role="status"></p><div class="wk-tabs" id="pbtabs"></div><pre class="wk-show" id="pbcode"></pre></section>
    <section class="panel"><h2>Runs</h2><div class="tablewrap"><table class="ctable"><tbody>${(i.runs||[]).slice(-60).reverse().map(L=>`<tr><td>${ma(L.t)}</td><td>${O(L.a)}</td><td>${L.compile?"did not compile":L.score!==void 0?L.score+" of 100":L.caught!==void 0?`caught ${L.caught}`:L.said?`${L.ok?"right":"wrong"}: said ${O(L.said)}`:L.got!==void 0?`${L.got} of ${L.of||16}`:L.ok?"passed":"failed"}</td></tr>`).join("")||"<tr><td>None yet</td></tr>"}</tbody></table></div></section>
    ${i.report?`<section class="panel"><h2>Last hidden test report</h2><pre class="wk-show">${O(i.report)}</pre></section>`:""}`,s==="python"){let L=ae("#ansof"),ee=Qt.filter(De=>De.exercises&&Mn(i,De).got),ie=0;try{ie=+sessionStorage.getItem("answers-of")}catch{}L.value=String(ie||ee[ee.length-1]?.n||1);let Ie=()=>{ae("#answers").innerHTML=bh(i,+L.value)};Ie(),L.onchange=()=>{try{sessionStorage.setItem("answers-of",L.value)}catch{}Ie()}}let T={},y=0,D=null,R=null,F=()=>{T={...p},y=0},q=L=>{for((L<y||!y)&&F();y<L;){let ee=d[y++];ee[1]&&(T[ee[1]]=Zu(T[ee[1]]||"",ee.slice(2)))}},j=(L,ee=!0)=>{q(L);let ie=d[L-1];ee&&ie?.[1]&&(D=ie[1]);let Ie=D||Object.keys(i.files)[0]||Object.keys(p)[0];D=Ie;let De=[...new Set(m.map(Ee=>Ee[1]))];ae("#pbtabs").innerHTML=De.map(Ee=>`<button class="${Ee===Ie?"on":""}" data-f="${O(Ee)}">${O(gs(Ee))}</button>`).join(""),dt("[data-f]",ae("#pbtabs")).forEach(Ee=>Ee.onclick=()=>{D=Ee.dataset.f,j(y,!1)}),ae("#pbcode").innerHTML=qs(L===d.length&&i.files[Ie]!==void 0?i.files[Ie]:T[Ie]||"",Wa(Ie)),ae("#pbat").textContent=ie?`${ma(ie[0])}, change ${L} of ${d.length}`:"The start";let Ae=L>1&&ie?ie[0]-d[L-2][0]:0;ae("#pbnote").textContent=ie?ie[2]==="pair"?ie[4]?`A pair with ${ie[4]} starts here.`:"":ie[2]==="driver"?ie[4]?`${ie[4]} is typing from here.`:`${h} is typing alone from here.`:ie[2]==="away"?`Left the page for ${Ns(ie[3]*1e3)}.`:ie[1]?ie[5]?ie[5]===2?"Their own code from before the pair, put back.":"Copied in from the other student's code when the pair began.":Ae>6e4?`After a pause of ${Ns(Ae)}.`:ie[4].length>30?`Moved ${ie[4].length} characters from inside the workspace.`:"":`Tried to ${ie[2]==="paste"?"paste":ie[2]==="drop"?"drop in":"add"} ${ie[3]||"some"} characters from outside. It was stopped.`:""};ae("#pb").oninput=L=>{clearTimeout(R),R=null,ae("#pbplay").textContent="Play",j(+L.target.value)},ae("#pbplay").onclick=()=>{if(R){clearTimeout(R),R=null,ae("#pbplay").textContent="Play";return}ae("#pbplay").textContent="Pause";let L=+ae("#pb").value;L>=d.length&&(L=0);let ee=()=>{if(L>=d.length||!ae("#pb")){R=null,ae("#pbplay")&&(ae("#pbplay").textContent="Play");return}L++,ae("#pb").value=L,j(L);let ie=L<d.length?Math.min(d[L][0]-d[L-1][0],6e4):0;R=setTimeout(ee,Math.max(8,ie/+ae("#pbspeed").value))};ee()},j(d.length),re();let N=ae("#wkrestore");N&&(N.onclick=async()=>{let L=ae("#wkrestoremsg");if((await n.backend.listPairs(n.course().id)).some(ee=>ee.sids.includes(t)&&ee.task===s)){L.textContent="End the pair first.";return}if(N.dataset.armed!=="1"){N.dataset.armed="1",N.textContent="Replace the pair's code with it?";return}try{let{id:ee,...ie}=await n.backend.loadWork(o),Ie=ie.kept[ie.kept.length-1],De=Date.now(),Ae=Object.entries(Ie.files).map(([Ee,yt])=>[De,Ee,...Pr(ie.files[Ee]??p[Ee]??"",yt),2]);await n.backend.addLog(o,{at:De,ev:JSON.stringify(Ae)}),await n.backend.saveWork(o,{...ie,files:{...ie.files,...Ie.files},kept:ie.kept.slice(0,-1),updated:De}),ho(e,t,n)}catch(ee){L.textContent="That did not work: "+(ee.message||ee)}});let ne=Object.entries(i.files).filter(([L,ee])=>(q(d.length),T[L]!==ee)).map(([L])=>gs(L));ne.length&&(ae("#pbnote").textContent=`The playback does not end at the saved code in ${ne.join(", ")}. A piece of the log is missing, or the file was changed some other way.`);function re(){let L=ae("#wkgrant");L&&(L.onclick=async()=>{try{let ee=await Ch(n,s,t),{id:ie,...Ie}=i||{};await n.backend.saveWork(o,{sid:t,task:s,files:{},runs:[],away:[],blocked:{n:0},ms:0,n:0,started:Date.now(),...Ie,passes:ee,opened:Date.now(),granted:!0}),ho(e,t,n)}catch(ee){n.toast("That did not work: "+(ee.message||ee))}})}}function Fs(e){let t=new TextEncoder,n=[],s=[],a=0,o=Fs.t||(Fs.t=Array.from({length:256},(d,p)=>{for(let c=0;c<8;c++)p=p&1?3988292384^p>>>1:p>>>1;return p>>>0})),r=d=>{let p=-1;for(let c of d)p=o[(p^c)&255]^p>>>8;return~p>>>0},i=(...d)=>{let p=new Uint8Array(d.reduce((m,[,g])=>m+g,0)),c=0;for(let[m,g]of d)for(let b=0;b<g;b++)p[c++]=m/2**(8*b)&255;return p};for(let[d,p]of Object.entries(e)){let c=t.encode(d),m=t.encode(p),g=r(m),b=[[20,2],[2048,2],[0,2],[0,2],[33,2],[g,4],[m.length,4],[m.length,4],[c.length,2],[0,2]],x=i([67324752,4],...b);n.push(x,c,m),s.push(i([33639248,4],[20,2],...b,[0,2],[0,2],[0,2],[0,4],[a,4]),c),a+=x.length+c.length+m.length}let l=s.reduce((d,p)=>d+p.length,0),h=Object.keys(e).length;return new Blob([...n,...s,i([101010256,4],[0,2],[0,2],[h,2],[h,2],[l,4],[a,4],[0,2])],{type:"application/zip"})}function Lr(e,t){let n=document.createElement("a");n.href=URL.createObjectURL(t),n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)}import{firebaseConfig as Ld,teacherGithubIds as Ad,firebaseSdk as dm}from"./firebase-config.js";var Eh=()=>String(Date.now()).padStart(15,"0")+"-"+Math.random().toString(36).slice(2,7),qt=e=>String(e||"").trim().toLowerCase(),Mh=e=>e.email?qt(e.email):e.ghId?"gh-"+e.ghId:"",Br=e=>e&&typeof e.toMillis=="function"?e.toMillis():e??null,uo=e=>e?{...e,started:Br(e.started),submittedAt:Br(e.submittedAt),saved:Br(e.saved)}:null;async function Ih(e,t,{adminGithubIds:n=[]}={}){let s=await import(t),a=s.initializeApp(e),o=s.getAuth(a),r=s.getFirestore(a),i=null,l=null,h=()=>l||(l=s.getAuth(s.initializeApp(e,"account-maker"))),d=g=>{if(!g)return null;let b=g.providerData.find(T=>T.providerId==="github.com"),x=g.providerData.find(T=>T.providerId==="password");return{uid:g.uid,provider:b?"github":"password",ghId:b?String(b.uid):null,email:x?qt(g.email):null,login:i,name:g.displayName||b?.displayName||"",photo:g.photoURL||b?.photoURL||""}},p=async g=>{let b=await s.getDocs(g);return b.empty?null:{id:b.docs[0].id,...b.docs[0].data()}},c=async g=>(await s.getDocs(g)).docs.map(b=>({id:b.id,...b.data()})),m=async(g,b)=>{let x=await s.getDoc(s.doc(r,g,b));return x.exists()?{id:x.id,...x.data()}:null};return{mode:"firebase",onAuth(g){s.onAuthStateChanged(o,b=>g(d(b)))},async signInGithub(){let g=await s.signInWithPopup(o,new s.GithubAuthProvider);return i=s.getAdditionalUserInfo(g)?.username||null,d(g.user)},async signInEmail(g,b){return d((await s.signInWithEmailAndPassword(o,qt(g),b)).user)},async signOut(){await s.signOut(o)},async sendReset(g){await s.sendPasswordResetEmail(o,qt(g))},async setPassword(g,b){b&&await s.reauthenticateWithCredential(o.currentUser,s.EmailAuthProvider.credential(o.currentUser.email,b)),await s.updatePassword(o.currentUser,g)},async whoIs(g){let x=!!g.ghId&&n.includes(String(g.ghId))?{admin:!0,courses:null}:null;if(!x&&g.email){let y=await m("teachers",g.email).catch(()=>null);y&&(x={...y,admin:!1})}let T=null;try{g.ghId&&(T=await p(s.query(s.collection(r,"students"),s.where("ghId","==",String(g.ghId)),s.limit(1)))),!T&&g.email&&(T=await p(s.query(s.collection(r,"students"),s.where("email","==",g.email),s.limit(1))))}catch{T=null}return{teacher:x,student:T}},async loadProgress(g){let b=await m("progress",g);return b?(delete b.id,b):null},async saveProgress(g,b){await s.setDoc(s.doc(r,"progress",g),b)},async loadOldUser(g){return m("users",g).catch(()=>null)},async requestAccess(g){try{await s.setDoc(s.doc(r,"requests",String(g.ghId)),{login:g.login||"",name:g.name||"",ts:Date.now()})}catch{}},async listStudents(g){return c(s.query(s.collection(r,"students"),s.where("courses","array-contains",g)))},async findStudent({email:g,ghId:b}){if(g){let x=await p(s.query(s.collection(r,"students"),s.where("email","==",qt(g)),s.limit(1)));if(x)return x}return b?p(s.query(s.collection(r,"students"),s.where("ghId","==",String(b)),s.limit(1))):null},async saveStudent(g,b){await s.setDoc(s.doc(r,"students",g),b)},async deleteStudent(g){await s.deleteDoc(s.doc(r,"students",g))},async loadProgressMany(g){return Object.fromEntries(await Promise.all(g.map(async b=>[b,await m("progress",b).catch(()=>null)])))},async deleteProgress(g){await s.deleteDoc(s.doc(r,"progress",g))},async getCard(g){return m("cards",g).catch(()=>null)},async saveCard(g,b){await s.setDoc(s.doc(r,"cards",g),b)},async createLogin(g,b){let x=h();try{return await s.createUserWithEmailAndPassword(x,qt(g),b),await s.signOut(x),"created"}catch(T){try{await s.signOut(x)}catch{}if(T?.code==="auth/email-already-in-use")return"exists";throw T}},async listRequests(){return c(s.collection(r,"requests")).then(g=>g.map(b=>({...b,ghId:b.id})))},async removeRequest(g){await s.deleteDoc(s.doc(r,"requests",String(g)))},async listTeachers(){return c(s.collection(r,"teachers"))},async saveTeacher(g,b){await s.setDoc(s.doc(r,"teachers",qt(g)),b)},async deleteTeacher(g){await s.deleteDoc(s.doc(r,"teachers",qt(g)))},async listEdits(){return c(s.collection(r,"edits"))},async listAssessments(){return c(s.collection(r,"assessments"))},async listVideos(){return c(s.collection(r,"videos"))},async saveVideo(g,b){await s.setDoc(s.doc(r,"videos",g),b)},async deleteVideo(g){await s.deleteDoc(s.doc(r,"videos",g))},workId:(g,b)=>g+"__"+b,async loadWork(g){return m("work",g)},async saveWork(g,b){await s.setDoc(s.doc(r,"work",g),b)},async addLog(g,b){await s.setDoc(s.doc(r,"work",g,"log",Eh()),b)},async loadLog(g){return(await c(s.collection(r,"work",g,"log"))).sort((b,x)=>b.id.localeCompare(x.id))},async loadWorkMany(g){return Object.fromEntries(await Promise.all(g.map(async b=>[b,await m("work",b).catch(()=>null)])))},async savePair(g,b){await s.setDoc(s.doc(r,"pairs",g),{...b,changedAt:s.serverTimestamp()})},async listPairs(g){return(await c(s.query(s.collection(r,"pairs"),s.where("course","==",g)))).filter(b=>b.status!=="done")},async setPairOf(g,b,x){await s.setDoc(s.doc(r,"pairOf",g),{[b]:x},{merge:!0})},async getPairOf(g,b){let x=await m("pairOf",g).catch(()=>null);return x?.[b]?m("pairs",x[b]).catch(()=>null):null},watchPairOf(g,b){return s.onSnapshot(s.doc(r,"pairOf",g),x=>b(x.exists()?x.data():null),()=>b(null))},watchPairDoc(g,b){return s.onSnapshot(s.doc(r,"pairs",g),x=>{x.exists()&&b({id:x.id,...x.data()})},()=>{})},async saveLive(g,b,x){await s.setDoc(s.doc(r,"pairs",g,"live",b),x)},async loadLive(g,b){let x=await s.getDoc(s.doc(r,"pairs",g,"live",b));return x.exists()?x.data():null},watchLive(g,b,x){return s.onSnapshot(s.doc(r,"pairs",g,"live",b),T=>{T.exists()&&!T.metadata.hasPendingWrites&&x(T.data())},()=>{})},async getTest(g){return m("pytests",g)},async saveTest(g,b){await s.setDoc(s.doc(r,"pytests",g),b)},async token(){return o.currentUser?o.currentUser.getIdToken():""},async saveAssessment(g,b){await s.setDoc(s.doc(r,"assessments",g),b)},async deleteAssessment(g){await s.deleteDoc(s.doc(r,"assessments",g))},async saveEdit(g,b){await s.setDoc(s.doc(r,"edits",g),b)},async deleteEdit(g){await s.deleteDoc(s.doc(r,"edits",g))},async listOldRoster(){return c(s.collection(r,"roster")).catch(()=>[])},async listOldUsers(){return c(s.collection(r,"users")).catch(()=>[])},uid:()=>o.currentUser?.uid||"",async listExams(){return c(s.collection(r,"exams"))},async saveExam(g,b){await s.setDoc(s.doc(r,"exams",g),b)},async updateExam(g,b){await s.updateDoc(s.doc(r,"exams",g),b)},async deleteExam(g){for(let b of["examItems","examKeys","examSecrets"])await s.deleteDoc(s.doc(r,b,g)).catch(()=>{});await s.deleteDoc(s.doc(r,"exams",g))},async saveExamParts(g,{items:b,key:x,secret:T}){await s.setDoc(s.doc(r,"examItems",g),b),await s.setDoc(s.doc(r,"examKeys",g),x),await s.setDoc(s.doc(r,"examSecrets",g),T)},async getExamItems(g){return m("examItems",g)},async getExamKey(g){return m("examKeys",g)},async getExamSecret(g){return m("examSecrets",g).catch(()=>null)},watchExam(g,b){return s.onSnapshot(s.doc(r,"exams",g),x=>b(x.exists()?{id:x.id,...x.data()}:null),()=>{})},attemptId(g){return g+"__"+(o.currentUser?.uid||"")},async startAttempt(g,b){let x=g+"__"+o.currentUser.uid;return await s.setDoc(s.doc(r,"examAttempts",x),{...b,started:s.serverTimestamp()}),uo(await m("examAttempts",x))},async getAttempt(g){return uo(await m("examAttempts",g).catch(()=>null))},async saveAttempt(g,b){let x={...b,saved:s.serverTimestamp()};b.status==="submitted"&&(x.submittedAt=s.serverTimestamp()),await s.updateDoc(s.doc(r,"examAttempts",g),x)},async teacherUpdateAttempt(g,b){await s.updateDoc(s.doc(r,"examAttempts",g),b)},async deleteAttempt(g){await s.deleteDoc(s.doc(r,"examAttempts",g)),await s.deleteDoc(s.doc(r,"examScores",g)).catch(()=>{})},watchAttempt(g,b){return s.onSnapshot(s.doc(r,"examAttempts",g),x=>b(x.exists()?uo({id:x.id,...x.data()}):null),()=>{})},watchAttempts(g,b){return s.onSnapshot(s.query(s.collection(r,"examAttempts"),s.where("exam","==",g)),x=>b(x.docs.map(T=>uo({id:T.id,...T.data()}))),x=>b(null,x))},async listScores(g){return c(s.query(s.collection(r,"examScores"),s.where("exam","==",g)))},async saveScore(g,b){await s.setDoc(s.doc(r,"examScores",g),b)},async getScore(g){return m("examScores",g).catch(()=>null)}}}var Nr="cs-review-demo-v1";function e0(){try{return JSON.parse(localStorage.getItem(Nr))||null}catch{return null}}var ga=null;function t0(){return ga||(ga=e0()||{session:null,students:{},progress:{},cards:{},teachers:{},requests:{},accounts:{},sent:[],edits:{},assessments:{}}),ga}function tt(){try{localStorage.setItem(Nr,JSON.stringify(ga))}catch{}}var xe=e=>e==null?e:JSON.parse(JSON.stringify(e)),jh="cs-review-demo-exams",at=()=>{try{return{exams:{},items:{},keys:{},secrets:{},attempts:{},scores:{},...JSON.parse(localStorage.getItem(jh)||"{}")}}catch{return{exams:{},items:{},keys:{},secrets:{},attempts:{},scores:{}}}},In=e=>{try{localStorage.setItem(jh,JSON.stringify(e))}catch{}},Dh="cs-review-demo-work",bt=()=>{try{return{work:{},log:{},pairs:{},pairOf:{},live:{},...JSON.parse(localStorage.getItem(Dh)||"{}")}}catch{return{work:{},log:{},pairs:{},pairOf:{},live:{}}}},Ws=e=>{try{localStorage.setItem(Dh,JSON.stringify(e))}catch{}};function qh({adminGithubIds:e,seed:t}){let n={student:{uid:"demo-student",provider:"github",ghId:"1000001",email:null,login:"demo-student",name:"Demo Student",photo:""},teacher:{uid:"demo-teacher",provider:"github",ghId:e[0]||"1",email:null,login:"jd12",name:"J.D. DeVaughn-Brown",photo:""},stranger:{uid:"demo-stranger",provider:"github",ghId:"1000099",email:null,login:"not-on-the-list",name:"Not On The List",photo:""}},s=()=>{},a=t0();!a.seeded&&t&&(t(a,n),a.seeded=!0,tt());let o=c=>Object.entries(a.students).map(([m,g])=>({id:m,...g})).find(m=>c.ghId&&m.ghId===String(c.ghId)||c.email&&m.email===c.email)||null,r=c=>({uid:"demo-pw-"+c,provider:"password",ghId:null,email:c,login:"",name:"",photo:""}),i=()=>a.session?.startsWith("pw:")?r(a.session.slice(3)):n[a.session]||null,l=()=>a.session==="teacher",h=()=>Object.assign(new Error("Missing or insufficient permissions."),{code:"permission-denied"}),d=c=>{let m=Date.now();return c.open&&m>=c.opensAt&&m<c.closesAt},p=(c,m)=>{let g=null,b=()=>{let T=c(),y=JSON.stringify(T);y!==g&&(g=y,m(xe(T)))};b();let x=setInterval(b,400);return()=>clearInterval(x)};return{mode:"demo",people:n,onAuth(c){s=c,c(i())},async signInGithub(c="student"){return a.session=c,tt(),s(n[c]),n[c]},async signInEmail(c,m){let g=qt(c),b=a.accounts[g];if(!b||b.password!==m)throw Object.assign(new Error("wrong"),{code:"auth/invalid-credential"});a.session="pw:"+g,tt();let x=r(g);return s(x),x},async signOut(){a.session=null,tt(),s(null)},async sendReset(c){a.sent.push({email:qt(c),ts:Date.now()}),tt()},async setPassword(c,m){let g=a.session?.slice(3),b=a.accounts[g];if(m!==void 0&&b.password!==m)throw Object.assign(new Error("wrong"),{code:"auth/invalid-credential"});b.password=c,tt()},async whoIs(c){let m=!!c.ghId&&e.includes(String(c.ghId)),g=!m&&c.email?a.teachers[c.email]:null;return{teacher:m?{admin:!0,courses:null}:g?{...xe(g),admin:!1}:null,student:xe(o(c))}},async loadProgress(c){return xe(a.progress[c])||null},async saveProgress(c,m){a.progress[c]=xe(m),tt()},async loadOldUser(){return null},async requestAccess(c){a.requests[c.ghId]={login:c.login,name:c.name,ts:Date.now()},tt()},async listStudents(c){return Object.entries(a.students).map(([m,g])=>({id:m,...xe(g)})).filter(m=>(m.courses||[]).includes(c))},async findStudent({email:c,ghId:m}){let g=Object.entries(a.students).map(([b,x])=>({id:b,...xe(x)}));return g.find(b=>c&&b.email===qt(c))||g.find(b=>m&&b.ghId===String(m))||null},async saveStudent(c,m){a.students[c]=xe(m),tt()},async deleteStudent(c){delete a.students[c],tt()},async loadProgressMany(c){return Object.fromEntries(c.map(m=>[m,xe(a.progress[m])||null]))},async deleteProgress(c){delete a.progress[c],tt()},async getCard(c){return xe(a.cards[c])||null},async saveCard(c,m){a.cards[c]=xe(m),tt()},async createLogin(c,m){let g=qt(c);return a.accounts[g]?"exists":(a.accounts[g]={password:m},tt(),"created")},async listRequests(){return Object.entries(a.requests).map(([c,m])=>({ghId:c,...m}))},async removeRequest(c){delete a.requests[c],tt()},async listTeachers(){return Object.entries(a.teachers).map(([c,m])=>({id:c,...xe(m)}))},async saveTeacher(c,m){a.teachers[qt(c)]=xe(m),tt()},async deleteTeacher(c){delete a.teachers[qt(c)],tt()},async listEdits(){return Object.entries(a.edits||{}).map(([c,m])=>({id:c,...xe(m)}))},async listAssessments(){return Object.entries(a.assessments||{}).map(([c,m])=>({id:c,...xe(m)}))},async listVideos(){return Object.entries(a.videos||{}).map(([c,m])=>({id:c,...xe(m)}))},async saveVideo(c,m){if(!l())throw h();(a.videos||(a.videos={}))[c]=xe(m),tt()},async deleteVideo(c){if(!l())throw h();delete(a.videos||{})[c],tt()},workId:(c,m)=>c+"__"+m,async loadWork(c){return xe(bt().work[c])||null},async saveWork(c,m){let g=bt();g.work[c]=xe(m),Ws(g)},async addLog(c,m){var b;let g=bt();((b=g.log)[c]||(b[c]={}))[Eh()]=xe(m),Ws(g)},async loadLog(c){return Object.entries(bt().log[c]||{}).sort((m,g)=>m[0].localeCompare(g[0])).map(([m,g])=>({id:m,...xe(g)}))},async loadWorkMany(c){let m=bt();return Object.fromEntries(c.map(g=>[g,xe(m.work[g])||null]))},async savePair(c,m){if(!l())throw h();let g=bt();g.pairs[c]={...xe(m),changedAt:Date.now()},Ws(g)},async listPairs(c){return Object.entries(bt().pairs).map(([m,g])=>({id:m,...xe(g)})).filter(m=>m.course===c&&m.status!=="done")},async setPairOf(c,m,g){var x;let b=bt();((x=b.pairOf)[c]||(x[c]={}))[m]=g,Ws(b)},async getPairOf(c,m){let g=bt(),b=g.pairOf[c]?.[m];return b&&g.pairs[b]?{id:b,...xe(g.pairs[b])}:null},watchPairOf(c,m){return p(()=>bt().pairOf[c]||null,m)},watchPairDoc(c,m){return p(()=>bt().pairs[c]?{id:c,...bt().pairs[c]}:null,g=>g&&m(g))},async saveLive(c,m,g){var y;let b=bt(),x=b.pairs[c],T=o(i()||{})?.id;if((m==="code"||m==="result")&&!l()&&!(x?.status==="on"&&x.driver===T||x?.prev===T&&Date.now()<x.changedAt+2e4))throw h();((y=b.live)[c]||(y[c]={}))[m]=xe(g),Ws(b)},async loadLive(c,m){return xe(bt().live[c]?.[m])||null},watchLive(c,m,g){return p(()=>bt().live[c]?.[m]||null,b=>b&&g(b))},async getTest(c){let m=bt().tests?.[c];if(m&&!m.open&&!l())throw h();return xe(m)||null},async saveTest(c,m){if(!l())throw h();let g=bt();(g.tests||(g.tests={}))[c]=xe(m),Ws(g)},async token(){return""},async saveAssessment(c,m){(a.assessments||(a.assessments={}))[c]=xe(m),tt()},async deleteAssessment(c){delete(a.assessments||{})[c],tt()},async saveEdit(c,m){(a.edits||(a.edits={}))[c]=xe(m),tt()},async deleteEdit(c){delete(a.edits||{})[c],tt()},async listOldRoster(){return[]},async listOldUsers(){return[]},uid:()=>i()?.uid||"",async listExams(){let c=at();return Object.entries(c.exams).map(([m,g])=>({id:m,...xe(g)}))},async saveExam(c,m){let g=at();g.exams[c]=xe(m),In(g)},async updateExam(c,m){let g=at();g.exams[c]={...g.exams[c],...xe(m)},In(g)},async deleteExam(c){let m=at();for(let g of["exams","items","keys","secrets"])delete m[g][c];In(m)},async saveExamParts(c,{items:m,key:g,secret:b}){let x=at();x.items[c]=xe(m),x.keys[c]=xe(g),x.secrets[c]=xe(b),In(x)},async getExamItems(c){let m=at(),g=m.exams[c],b=m.attempts[c+"__"+i()?.uid];if(!g)return null;if(!l()&&!(b&&(d(g)||g.released)))throw h();return xe(m.items[c])||null},async getExamKey(c){let m=at(),g=m.exams[c];if(!l()&&!(g?.released&&m.attempts[c+"__"+i()?.uid]))throw h();return xe(m.keys[c])||null},async getExamSecret(c){return l()&&xe(at().secrets[c])||null},watchExam(c,m){return p(()=>at().exams[c]?{id:c,...at().exams[c]}:null,m)},attemptId(c){return c+"__"+(i()?.uid||"")},async startAttempt(c,m){let g=at(),b=g.exams[c],x=c+"__"+i().uid,T=a.students[m.sid];if(!b||!d(b)||g.attempts[x]||!T||!(T.courses||[]).some(y=>b.courses.includes(y))||b.needCode&&String(m.code||"")!==String(g.secrets[c]?.code||""))throw h();return g.attempts[x]={...xe(m),started:Date.now()},In(g),{id:x,...xe(g.attempts[x])}},async getAttempt(c){let m=at().attempts[c];return m?{id:c,...xe(m)}:null},async saveAttempt(c,m){let g=at(),b=g.attempts[c],x=b&&g.exams[b.exam],T=Date.now();if(!b||T>b.started+((x.minutes+(b.extra||0))*60+120)*1e3||T>x.closesAt+12e4)throw h();let y=Object.keys(m),D=b.status==="in"&&y.every(F=>["answers","exits","status","lockReason","screens"].includes(F)),R=b.status==="locked"&&y.every(F=>["lockReason","exits"].includes(F));if(!D&&!R)throw h();Object.assign(b,xe(m),{saved:T},m.status==="submitted"?{submittedAt:T}:{}),In(g)},async teacherUpdateAttempt(c,m){let g=at();if(!g.attempts[c])throw h();Object.assign(g.attempts[c],xe(m)),In(g)},async deleteAttempt(c){let m=at();delete m.attempts[c],delete m.scores[c],In(m)},watchAttempt(c,m){return p(()=>at().attempts[c]?{id:c,...at().attempts[c]}:null,m)},watchAttempts(c,m){return p(()=>Object.entries(at().attempts).filter(([,g])=>g.exam===c).map(([g,b])=>({id:g,...b})),m)},async listScores(c){return Object.entries(at().scores).filter(([,m])=>m.exam===c).map(([m,g])=>({id:m,...xe(g)}))},async saveScore(c,m){let g=at();g.scores[c]=xe(m),In(g)},async getScore(c){let m=at(),g=m.scores[c];if(!g)return null;if(!l()&&!m.exams[g.exam]?.released)throw h();return{id:c,...xe(g)}},sentResets:()=>xe(a.sent),reset(){ga=null;try{localStorage.removeItem(Nr)}catch{}}}}var Fr=[3e5,864e5,1728e5,3456e5,6912e5,13824e5];function Hs(){return{b:0,due:0,n:0,c:0,last:null,wrong:{},ts:0}}function jn(e,t,n=Date.now(),s={}){let a={...Hs(),...e,wrong:{...e?.wrong||{}}};return a.n+=1,a.ts=n,t===1?(a.c+=1,a.b=Math.min(5,a.b+1),a.due=n+Fr[a.b],a.last=1):t===.5?(a.c+=.5,a.due=n+Fr[Math.max(1,Math.min(a.b,1))],a.last=.5):(a.b=0,a.due=n+Fr[0],a.last=0),s.choice!==void 0&&t!==1&&(a.wrong[s.choice]=(a.wrong[s.choice]||0)+1),s.wr&&(a.wr=s.wr),s.choice!==void 0&&(a.pick=s.choice),s.typed!==void 0&&(a.typed=String(s.typed).slice(0,500)),a}function n0(e){return!e||!e.n?0:Math.min(e.b,3)/3}var s0=e=>{let t=new Date(e);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`},a0=(e,t=Date.now())=>!e.opens||e.opens<=s0(t),an=(e,t=Date.now())=>e.items.filter(n=>a0(n,t));function zr(e,t){let n={};for(let s of e.skills){let a=an(e).filter(r=>r.skill===s.id),o=a.filter(r=>t[r.id]?.n);n[s.id]={value:a.length?a.reduce((r,i)=>r+n0(t[i.id]),0)/a.length:0,seen:o.length,total:a.length}}return n}function o0(e,t){var o;let n={};for(let r of e)(n[o=r.skill]||(n[o]=[])).push(r);for(let r in n)n[r].sort(()=>t()-.5);let s=Object.keys(n).sort(()=>t()-.5),a=[];for(;s.some(r=>n[r].length);)for(let r of s)n[r].length&&a.push(n[r].shift());return a}var wa=new Set(["wr","fr","code","essay","frq"]);function Wr(e,t,{size:n=10,now:s=Date.now(),rand:a=Math.random,types:o=null,skills:r=null,filter:i=null,longCap:l=2,mix:h=null}={}){let d=an(e,s).filter(x=>(!o||o.includes(x.type))&&(!r||r.includes(x.skill))&&(!i||i(x))),p=d.filter(x=>t[x.id]?.n&&t[x.id].due<=s).sort((x,T)=>t[x.id].b-t[T.id].b||t[x.id].due-t[T.id].due),c=o0(d.filter(x=>!t[x.id]?.n),a),m=[],g=0;for(let x of[...p,...c]){if(m.length>=n)break;if(wa.has(x.type)){if(g>=l)continue;g++}m.push(x)}if(h&&m.length){let x=Math.min(h.per,m.length),T=[...p,...c].filter(y=>h.filter(y)&&!m.includes(y)&&!wa.has(y.type));for(let y=m.length-1;y>=0&&m.filter(h.filter).length<x&&T.length;y--){let D=m[y];!h.filter(D)&&!wa.has(D.type)&&!t[D.id]?.n&&(m[y]=T.shift())}}let b=!1;if(!m.length){b=!0;let x=d.every(y=>wa.has(y.type)),T=d.filter(y=>x||!wa.has(y.type)).sort((y,D)=>(t[y.id]?.b??0)-(t[D.id]?.b??0)||(t[y.id]?.due??0)-(t[D.id]?.due??0));m.push(...T.slice(0,n))}return{items:m,extra:b,due:p.length,fresh:c.length}}function Hr(e,t,n=Date.now()){let s=0,a=0,o=1/0;for(let r of an(e,n)){let i=t[r.id];i?.n?i.due<=n?s++:o=Math.min(o,i.due):a++}return{due:s,fresh:a,next:o}}function _h(e,t,n=Math.random,s=null){let a=e.mock,o=e.forms?.find(p=>p.id===s);if(o)return{partA:o.items.filter(p=>p.type==="mcq"),partB:o.items.filter(p=>p.type!=="mcq")};let r=p=>t[p.id]?.ts||0,i=(p,c)=>p.filter(g=>!c.has(g.id)).sort((g,b)=>r(g)-r(b)||n()-.5).slice(0,3).sort(()=>n()-.5)[0],l=new Set,h=[];for(let p of a.partA.slots){let c=i(an(e).filter(m=>m.type==="mcq"&&p.includes(m.skill)),l);c&&(l.add(c.id),h.push(c))}let d=[];if(a.partB.kind==="wr")for(let p of a.partB.slots){let c=i(an(e).filter(m=>p.includes(m.skill)),l);c&&(l.add(c.id),d.push(c))}else d=Object.keys(e.sets).map(c=>({id:c,items:e.items.filter(m=>m.type==="fr"&&m.set===c)})).map(c=>({...c,last:Math.max(0,...c.items.map(r))+n()})).sort((c,m)=>c.last-m.last)[0]?.items||[];return{partA:h,partB:d}}function Ph(e,t,n=[]){return e.mock.partB.kind==="fr"?t.reduce((s,a,o)=>s+(a||0)*(n[o]?.scale??e.mock.partB.scale),0):t.reduce((s,a)=>s+(a||0),0)}var Tt=e=>e.type==="fr"?1:(e.rows||[]).reduce((t,n)=>t+(n.max??(n.levels?n.levels.length-1:1)),0);function Yr(e,t){let n=e.mock.partB.kind;return n==="fr"?t.reduce((s,a)=>s+(a.scale??e.mock.partB.scale),0):n==="rubric"?t.reduce((s,a)=>s+Tt(a),0):t.length*e.mock.partB.points}function Gr(e){return String(e??"").replace(/\r\n/g,`
`).split(`
`).map(t=>t.replace(/\s+$/,"")).join(`
`).replace(/^\n+|\n+$/g,"")}function Qr(e){return String(e??"").trim().toLowerCase().replace(/^["']|["']$/g,"").replace(/\s+/g," ")}var r0={id:"csa",lazy:()=>import("./bundle/csa-B3THRLK3.js")},i0={id:"dsa",lazy:()=>import("./bundle/dsa-K65W3IDW.js")},l0={id:"ml",lazy:()=>import("./bundle/ml-MY4GNECS.js")},Kt=[{id:"csa",name:"AP Computer Science A",short:"AP CSA",period:"F Block",quests:!0,passwords:!0,decks:[r0]},{id:"dsa",name:"Post AP I: Data Structures and Algorithms",short:"Post AP I",period:"Post AP I",projects:!0,passwords:!0,decks:[i0]},{id:"ml",name:"Python for AI: Classical Machine Learning",short:"Python for AI",period:"A Period",lessons:!0,passwords:!0,decks:[l0]}],bs=e=>Kt.find(t=>t.id===e),Ur=e=>(e?.courses||[]).filter(t=>bs(t));async function Oh(e){if(!e.lazy)return e;let t=e.lazy;return e.loading||(e.loading=t().then(n=>{Object.assign(e,n.default),delete e.lazy,delete e.loading})),await e.loading,e}var Rh=[["title","Title"],["source","Source line"],["lead","Lead-in"],["stem","Stem"],["classes","Classes (code)"],["methods","Methods (code)"],["code","Code"],["log","Log"],["given","Given code"],["sample","Sample output"],["listII","List (ii)"],["question","Question"],["prompt","Prompt"],["choices","Choices"],["answer","Answer"],["why","Explanation"],["earns","Earns the point"],["yes","Answers that earn the point"],["no","Answers that do not"],["example","An answer that earns the point"],["notExample","An answer that does not"],["solution","Solution"],["model","Model answer"],["evidence","Evidence a strong essay could use"],["docs","What each document offers"],["notes","Notes"],["note","Note"]],Lh=e=>typeof e=="string"||Array.isArray(e)&&e.every(t=>typeof t=="string"),ba=e=>Rh.filter(([t])=>t in e&&Lh(e[t])&&!(t==="answer"&&typeof e[t]!="string")),mo=(e,t)=>`${e.id}:${t.id}`,po=e=>JSON.parse(JSON.stringify(e)),ya=new WeakMap;function Vr(e){for(let t of e){if(t.lazy||ya.has(t))continue;let n=new Map;for(let s of[...t.items,...(t.forms||[]).flatMap(a=>a.items)])n.set(s.id,po(s));ya.set(t,{items:[...t.items],forms:(t.forms||[]).map(s=>({form:s,items:[...s.items],total:s.total})),original:n})}}function Kr(e){let t=ya.get(e);return[...t.items.map(n=>({it:n,form:null})),...t.forms.flatMap(n=>n.items.map(s=>({it:s,form:n.form})))]}var fo=(e,t)=>ya.get(e)?.original.get(t.id);function h0(e,t){return t.type==="fr"?e.mock?.partB?.kind==="fr"?t.scale??e.mock.partB.scale:1:t.rows&&t.type!=="trace"?Tt(t):e.mock?.partA?.points??1}function va(e,t){let n=new Map(t.map(s=>[s.id,s]));for(let s of e){let a=ya.get(s);if(a){for(let{it:o}of Kr(s)){let r=a.original.get(o.id),i=n.get(mo(s,o));for(let[l]of Rh)l in r&&(o[l]=po(r[l]));if("answer"in r&&(o.answer=po(r.answer)),delete o.edited,delete o.hidden,!!i){for(let[l,h]of Object.entries(i.fields||{}))l in r&&Lh(h)&&(o[l]=po(h));typeof r.answer=="number"&&Number.isInteger(i.answer)&&i.answer>=0&&i.answer<(o.choices||[]).length&&(o.answer=i.answer),o.edited={by:i.by||"",ts:i.ts||0},i.hidden&&(o.hidden=!0)}}s.items=a.items.filter(o=>!o.hidden);for(let o of a.forms){o.form.items=o.items.filter(l=>!l.hidden);let r=o.items.filter(l=>l.hidden).reduce((l,h)=>l+h0(s,h),0),i=o.total??s.mock?.total;(o.total!==void 0||r)&&(o.form.total=i-r)}}}}function Bh(e,t,n,s,a){let o=fo(e,t),r={};for(let[l,h]of Object.entries(n))JSON.stringify(h)!==JSON.stringify(o[l])&&(r[l]=h);let i={fields:r};return typeof o.answer=="number"&&s!==o.answer&&(i.answer=s),a&&(i.hidden=!0),Object.keys(r).length||"answer"in i||a?i:null}var on=class yc{constructor(t,n,s){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=t,this.start=n,this.end=s}static range(t,n){return n?!t||!t.loc||!n.loc||t.loc.lexer!==n.loc.lexer?null:new yc(t.loc.lexer,t.loc.start,n.loc.end):t&&t.loc}},gn=class bc{constructor(t,n){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=t,this.loc=n}range(t,n){return new bc(n,on.range(this,t))}},X=class vc{constructor(t,n){this.name=void 0,this.position=void 0,this.length=void 0,this.rawMessage=void 0;var s="KaTeX parse error: "+t,a,o,r=n&&n.loc;if(r&&r.start<=r.end){var i=r.lexer.input;a=r.start,o=r.end,a===i.length?s+=" at end of input: ":s+=" at position "+(a+1)+": ";var l=i.slice(a,o).replace(/[^]/g,"$&\u0332"),h;a>15?h="\u2026"+i.slice(a-15,a):h=i.slice(0,a);var d;o+15<i.length?d=i.slice(o,o+15)+"\u2026":d=i.slice(o),s+=h+l+d}var p=new Error(s);return p.name="ParseError",p.__proto__=vc.prototype,p.position=a,a!=null&&o!=null&&(p.length=o-a),p.rawMessage=t,p}};X.prototype.__proto__=Error.prototype;var c0=function(e,t){return e.indexOf(t)!==-1},d0=function(e,t){return e===void 0?t:e},u0=/([A-Z])/g,p0=function(e){return e.replace(u0,"-$1").toLowerCase()},m0={"&":"&amp;",">":"&gt;","<":"&lt;",'"':"&quot;","'":"&#x27;"},f0=/[&><"']/g;function g0(e){return String(e).replace(f0,t=>m0[t])}var kc=function e(t){return t.type==="ordgroup"||t.type==="color"?t.body.length===1?e(t.body[0]):t:t.type==="font"?e(t.body):t},w0=function(e){var t=kc(e);return t.type==="mathord"||t.type==="textord"||t.type==="atom"},y0=function(e){if(!e)throw new Error("Expected non-null, but got "+String(e));return e},b0=function(e){var t=/^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(e);return t?t[2]!==":"||!/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(t[1])?null:t[1].toLowerCase():"_relative"},we={contains:c0,deflt:d0,escape:g0,hyphenate:p0,getBaseElem:kc,isCharacterBox:w0,protocolFromUrl:b0},Co={displayMode:{type:"boolean",description:"Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",cli:"-d, --display-mode"},output:{type:{enum:["htmlAndMathml","html","mathml"]},description:"Determines the markup language of the output.",cli:"-F, --format <type>"},leqno:{type:"boolean",description:"Render display math in leqno style (left-justified tags)."},fleqn:{type:"boolean",description:"Render display math flush left."},throwOnError:{type:"boolean",default:!0,cli:"-t, --no-throw-on-error",cliDescription:"Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error."},errorColor:{type:"string",default:"#cc0000",cli:"-c, --error-color <color>",cliDescription:"A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.",cliProcessor:e=>"#"+e},macros:{type:"object",cli:"-m, --macro <def>",cliDescription:"Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",cliDefault:[],cliProcessor:(e,t)=>(t.push(e),t)},minRuleThickness:{type:"number",description:"Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",processor:e=>Math.max(0,e),cli:"--min-rule-thickness <size>",cliProcessor:parseFloat},colorIsTextColor:{type:"boolean",description:"Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",cli:"-b, --color-is-text-color"},strict:{type:[{enum:["warn","ignore","error"]},"boolean","function"],description:"Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",cli:"-S, --strict",cliDefault:!1},trust:{type:["boolean","function"],description:"Trust the input, enabling all HTML features such as \\url.",cli:"-T, --trust"},maxSize:{type:"number",default:1/0,description:"If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",processor:e=>Math.max(0,e),cli:"-s, --max-size <n>",cliProcessor:parseInt},maxExpand:{type:"number",default:1e3,description:"Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",processor:e=>Math.max(0,e),cli:"-e, --max-expand <n>",cliProcessor:e=>e==="Infinity"?1/0:parseInt(e)},globalGroup:{type:"boolean",cli:!1}};function v0(e){if(e.default)return e.default;var t=e.type,n=Array.isArray(t)?t[0]:t;if(typeof n!="string")return n.enum[0];switch(n){case"boolean":return!1;case"string":return"";case"number":return 0;case"object":return{}}}var bi=class{constructor(e){this.displayMode=void 0,this.output=void 0,this.leqno=void 0,this.fleqn=void 0,this.throwOnError=void 0,this.errorColor=void 0,this.macros=void 0,this.minRuleThickness=void 0,this.colorIsTextColor=void 0,this.strict=void 0,this.trust=void 0,this.maxSize=void 0,this.maxExpand=void 0,this.globalGroup=void 0,e=e||{};for(var t in Co)if(Co.hasOwnProperty(t)){var n=Co[t];this[t]=e[t]!==void 0?n.processor?n.processor(e[t]):e[t]:v0(n)}}reportNonstrict(e,t,n){var s=this.strict;if(typeof s=="function"&&(s=s(e,t,n)),!(!s||s==="ignore")){if(s===!0||s==="error")throw new X("LaTeX-incompatible input and strict mode is set to 'error': "+(t+" ["+e+"]"),n);s==="warn"?typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(t+" ["+e+"]")):typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+s+"': "+t+" ["+e+"]"))}}useStrictBehavior(e,t,n){var s=this.strict;if(typeof s=="function")try{s=s(e,t,n)}catch{s="error"}return!s||s==="ignore"?!1:s===!0||s==="error"?!0:s==="warn"?(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(t+" ["+e+"]")),!1):(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+s+"': "+t+" ["+e+"]")),!1)}isTrusted(e){if(e.url&&!e.protocol){var t=we.protocolFromUrl(e.url);if(t==null)return!1;e.protocol=t}var n=typeof this.trust=="function"?this.trust(e):this.trust;return!!n}},Jn=class{constructor(e,t,n){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=e,this.size=t,this.cramped=n}sup(){return pn[k0[this.id]]}sub(){return pn[x0[this.id]]}fracNum(){return pn[$0[this.id]]}fracDen(){return pn[T0[this.id]]}cramp(){return pn[S0[this.id]]}text(){return pn[A0[this.id]]}isTight(){return this.size>=2}},vi=0,Mo=1,Gs=2,_n=3,Sa=4,Jt=5,Qs=6,Mt=7,pn=[new Jn(vi,0,!1),new Jn(Mo,0,!0),new Jn(Gs,1,!1),new Jn(_n,1,!0),new Jn(Sa,2,!1),new Jn(Jt,2,!0),new Jn(Qs,3,!1),new Jn(Mt,3,!0)],k0=[Sa,Jt,Sa,Jt,Qs,Mt,Qs,Mt],x0=[Jt,Jt,Jt,Jt,Mt,Mt,Mt,Mt],$0=[Gs,_n,Sa,Jt,Qs,Mt,Qs,Mt],T0=[_n,_n,Jt,Jt,Mt,Mt,Mt,Mt],S0=[Mo,Mo,_n,_n,Jt,Jt,Mt,Mt],A0=[vi,Mo,Gs,_n,Gs,_n,Gs,_n],ve={DISPLAY:pn[vi],TEXT:pn[Gs],SCRIPT:pn[Sa],SCRIPTSCRIPT:pn[Qs]},ci=[{name:"latin",blocks:[[256,591],[768,879]]},{name:"cyrillic",blocks:[[1024,1279]]},{name:"armenian",blocks:[[1328,1423]]},{name:"brahmic",blocks:[[2304,4255]]},{name:"georgian",blocks:[[4256,4351]]},{name:"cjk",blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:"hangul",blocks:[[44032,55215]]}];function C0(e){for(var t=0;t<ci.length;t++)for(var n=ci[t],s=0;s<n.blocks.length;s++){var a=n.blocks[s];if(e>=a[0]&&e<=a[1])return n.name}return null}var Eo=[];ci.forEach(e=>e.blocks.forEach(t=>Eo.push(...t)));function xc(e){for(var t=0;t<Eo.length;t+=2)if(e>=Eo[t]&&e<=Eo[t+1])return!0;return!1}var Ys=80,E0=function(e,t){return"M95,"+(622+e+t)+`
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
M`+(834+e)+" "+t+"h400000v"+(40+e)+"h-400000z"},M0=function(e,t){return"M263,"+(601+e+t)+`c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l`+e/2.084+" -"+e+`
c4.7,-7.3,11,-11,19,-11
H40000v`+(40+e)+`H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M`+(1001+e)+" "+t+"h400000v"+(40+e)+"h-400000z"},I0=function(e,t){return"M983 "+(10+e+t)+`
l`+e/3.13+" -"+e+`
c4,-6.7,10,-10,18,-10 H400000v`+(40+e)+`
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M`+(1001+e)+" "+t+"h400000v"+(40+e)+"h-400000z"},j0=function(e,t){return"M424,"+(2398+e+t)+`
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l`+e/4.223+" -"+e+`c4,-6.7,10,-10,18,-10 H400000
v`+(40+e)+`H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M`+(1001+e)+" "+t+`
h400000v`+(40+e)+"h-400000z"},D0=function(e,t){return"M473,"+(2713+e+t)+`
c339.3,-1799.3,509.3,-2700,510,-2702 l`+e/5.298+" -"+e+`
c3.3,-7.3,9.3,-11,18,-11 H400000v`+(40+e)+`H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM`+(1001+e)+" "+t+"h400000v"+(40+e)+"H1017.7z"},q0=function(e){var t=e/2;return"M400000 "+e+" H0 L"+t+" 0 l65 45 L145 "+(e-80)+" H400000z"},_0=function(e,t,n){var s=n-54-t-e;return"M702 "+(e+t)+"H400000"+(40+e)+`
H742v`+s+`l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 `+t+"H400000v"+(40+e)+"H742z"},P0=function(e,t,n){t=1e3*t;var s="";switch(e){case"sqrtMain":s=E0(t,Ys);break;case"sqrtSize1":s=M0(t,Ys);break;case"sqrtSize2":s=I0(t,Ys);break;case"sqrtSize3":s=j0(t,Ys);break;case"sqrtSize4":s=D0(t,Ys);break;case"sqrtTall":s=_0(t,Ys,n)}return s},O0=function(e,t){switch(e){case"\u239C":return"M291 0 H417 V"+t+" H291z M291 0 H417 V"+t+" H291z";case"\u2223":return"M145 0 H188 V"+t+" H145z M145 0 H188 V"+t+" H145z";case"\u2225":return"M145 0 H188 V"+t+" H145z M145 0 H188 V"+t+" H145z"+("M367 0 H410 V"+t+" H367z M367 0 H410 V"+t+" H367z");case"\u239F":return"M457 0 H583 V"+t+" H457z M457 0 H583 V"+t+" H457z";case"\u23A2":return"M319 0 H403 V"+t+" H319z M319 0 H403 V"+t+" H319z";case"\u23A5":return"M263 0 H347 V"+t+" H263z M263 0 H347 V"+t+" H263z";case"\u23AA":return"M384 0 H504 V"+t+" H384z M384 0 H504 V"+t+" H384z";case"\u23D0":return"M312 0 H355 V"+t+" H312z M312 0 H355 V"+t+" H312z";case"\u2016":return"M257 0 H300 V"+t+" H257z M257 0 H300 V"+t+" H257z"+("M478 0 H521 V"+t+" H478z M478 0 H521 V"+t+" H478z");default:return""}},Nh={doubleleftarrow:`M262 157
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
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`},R0=function(e,t){switch(e){case"lbrack":return"M403 1759 V84 H666 V0 H319 V1759 v"+t+` v1759 h347 v-84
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
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;default:throw new Error("Unknown stretchy delimiter.")}},Ca=class{constructor(e){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=e,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(e){return we.contains(this.classes,e)}toNode(){for(var e=document.createDocumentFragment(),t=0;t<this.children.length;t++)e.appendChild(this.children[t].toNode());return e}toMarkup(){for(var e="",t=0;t<this.children.length;t++)e+=this.children[t].toMarkup();return e}toText(){var e=t=>t.toText();return this.children.map(e).join("")}},mn={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}},go={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},Fh={\u00C5:"A",\u00D0:"D",\u00DE:"o",\u00E5:"a",\u00F0:"d",\u00FE:"o",\u0410:"A",\u0411:"B",\u0412:"B",\u0413:"F",\u0414:"A",\u0415:"E",\u0416:"K",\u0417:"3",\u0418:"N",\u0419:"N",\u041A:"K",\u041B:"N",\u041C:"M",\u041D:"H",\u041E:"O",\u041F:"N",\u0420:"P",\u0421:"C",\u0422:"T",\u0423:"y",\u0424:"O",\u0425:"X",\u0426:"U",\u0427:"h",\u0428:"W",\u0429:"W",\u042A:"B",\u042B:"X",\u042C:"B",\u042D:"3",\u042E:"X",\u042F:"R",\u0430:"a",\u0431:"b",\u0432:"a",\u0433:"r",\u0434:"y",\u0435:"e",\u0436:"m",\u0437:"e",\u0438:"n",\u0439:"n",\u043A:"n",\u043B:"n",\u043C:"m",\u043D:"n",\u043E:"o",\u043F:"n",\u0440:"p",\u0441:"c",\u0442:"o",\u0443:"y",\u0444:"b",\u0445:"x",\u0446:"n",\u0447:"n",\u0448:"w",\u0449:"w",\u044A:"a",\u044B:"m",\u044C:"a",\u044D:"e",\u044E:"m",\u044F:"r"};function L0(e,t){mn[e]=t}function ki(e,t,n){if(!mn[t])throw new Error("Font metrics not found for font: "+t+".");var s=e.charCodeAt(0),a=mn[t][s];if(!a&&e[0]in Fh&&(s=Fh[e[0]].charCodeAt(0),a=mn[t][s]),!a&&n==="text"&&xc(s)&&(a=mn[t][77]),a)return{depth:a[0],height:a[1],italic:a[2],skew:a[3],width:a[4]}}var Jr={};function B0(e){var t;if(e>=5?t=0:e>=3?t=1:t=2,!Jr[t]){var n=Jr[t]={cssEmPerMu:go.quad[t]/18};for(var s in go)go.hasOwnProperty(s)&&(n[s]=go[s][t])}return Jr[t]}var N0=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],zh=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],Wh=function(e,t){return t.size<2?e:N0[e-1][t.size-1]},$c=class ks{constructor(t){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.style=t.style,this.color=t.color,this.size=t.size||ks.BASESIZE,this.textSize=t.textSize||this.size,this.phantom=!!t.phantom,this.font=t.font||"",this.fontFamily=t.fontFamily||"",this.fontWeight=t.fontWeight||"",this.fontShape=t.fontShape||"",this.sizeMultiplier=zh[this.size-1],this.maxSize=t.maxSize,this.minRuleThickness=t.minRuleThickness,this._fontMetrics=void 0}extend(t){var n={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness};for(var s in t)t.hasOwnProperty(s)&&(n[s]=t[s]);return new ks(n)}havingStyle(t){return this.style===t?this:this.extend({style:t,size:Wh(this.textSize,t)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(t){return this.size===t&&this.textSize===t?this:this.extend({style:this.style.text(),size:t,textSize:t,sizeMultiplier:zh[t-1]})}havingBaseStyle(t){t=t||this.style.text();var n=Wh(ks.BASESIZE,t);return this.size===n&&this.textSize===ks.BASESIZE&&this.style===t?this:this.extend({style:t,size:n})}havingBaseSizing(){var t;switch(this.style.id){case 4:case 5:t=3;break;case 6:case 7:t=1;break;default:t=6}return this.extend({style:this.style.text(),size:t})}withColor(t){return this.extend({color:t})}withPhantom(){return this.extend({phantom:!0})}withFont(t){return this.extend({font:t})}withTextFontFamily(t){return this.extend({fontFamily:t,font:""})}withTextFontWeight(t){return this.extend({fontWeight:t,font:""})}withTextFontShape(t){return this.extend({fontShape:t,font:""})}sizingClasses(t){return t.size!==this.size?["sizing","reset-size"+t.size,"size"+this.size]:[]}baseSizingClasses(){return this.size!==ks.BASESIZE?["sizing","reset-size"+this.size,"size"+ks.BASESIZE]:[]}fontMetrics(){return this._fontMetrics||(this._fontMetrics=B0(this.size)),this._fontMetrics}getColor(){return this.phantom?"transparent":this.color}};$c.BASESIZE=6;var di={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:803/800,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:803/800},F0={ex:!0,em:!0,mu:!0},Tc=function(e){return typeof e!="string"&&(e=e.unit),e in di||e in F0||e==="ex"},Je=function(e,t){var n;if(e.unit in di)n=di[e.unit]/t.fontMetrics().ptPerEm/t.sizeMultiplier;else if(e.unit==="mu")n=t.fontMetrics().cssEmPerMu;else{var s;if(t.style.isTight()?s=t.havingStyle(t.style.text()):s=t,e.unit==="ex")n=s.fontMetrics().xHeight;else if(e.unit==="em")n=s.fontMetrics().quad;else throw new X("Invalid unit: '"+e.unit+"'");s!==t&&(n*=s.sizeMultiplier/t.sizeMultiplier)}return Math.min(e.number*n,t.maxSize)},se=function(e){return+e.toFixed(4)+"em"},es=function(e){return e.filter(t=>t).join(" ")},Sc=function(e,t,n){if(this.classes=e||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=n||{},t){t.style.isTight()&&this.classes.push("mtight");var s=t.getColor();s&&(this.style.color=s)}},Ac=function(e){var t=document.createElement(e);t.className=es(this.classes);for(var n in this.style)this.style.hasOwnProperty(n)&&(t.style[n]=this.style[n]);for(var s in this.attributes)this.attributes.hasOwnProperty(s)&&t.setAttribute(s,this.attributes[s]);for(var a=0;a<this.children.length;a++)t.appendChild(this.children[a].toNode());return t},z0=/[\s"'>/=\x00-\x1f]/,Cc=function(e){var t="<"+e;this.classes.length&&(t+=' class="'+we.escape(es(this.classes))+'"');var n="";for(var s in this.style)this.style.hasOwnProperty(s)&&(n+=we.hyphenate(s)+":"+this.style[s]+";");n&&(t+=' style="'+we.escape(n)+'"');for(var a in this.attributes)if(this.attributes.hasOwnProperty(a)){if(z0.test(a))throw new X("Invalid attribute name '"+a+"'");t+=" "+a+'="'+we.escape(this.attributes[a])+'"'}t+=">";for(var o=0;o<this.children.length;o++)t+=this.children[o].toMarkup();return t+="</"+e+">",t},Ea=class{constructor(e,t,n,s){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,Sc.call(this,e,n,s),this.children=t||[]}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return we.contains(this.classes,e)}toNode(){return Ac.call(this,"span")}toMarkup(){return Cc.call(this,"span")}},xi=class{constructor(e,t,n,s){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,Sc.call(this,t,s),this.children=n||[],this.setAttribute("href",e)}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return we.contains(this.classes,e)}toNode(){return Ac.call(this,"a")}toMarkup(){return Cc.call(this,"a")}},W0=class{constructor(e,t,n){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=t,this.src=e,this.classes=["mord"],this.style=n}hasClass(e){return we.contains(this.classes,e)}toNode(){var e=document.createElement("img");e.src=this.src,e.alt=this.alt,e.className="mord";for(var t in this.style)this.style.hasOwnProperty(t)&&(e.style[t]=this.style[t]);return e}toMarkup(){var e='<img src="'+we.escape(this.src)+'"'+(' alt="'+we.escape(this.alt)+'"'),t="";for(var n in this.style)this.style.hasOwnProperty(n)&&(t+=we.hyphenate(n)+":"+this.style[n]+";");return t&&(e+=' style="'+we.escape(t)+'"'),e+="'/>",e}},H0={\u00EE:"\u0131\u0302",\u00EF:"\u0131\u0308",\u00ED:"\u0131\u0301",\u00EC:"\u0131\u0300"},Xt=class{constructor(e,t,n,s,a,o,r,i){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=e,this.height=t||0,this.depth=n||0,this.italic=s||0,this.skew=a||0,this.width=o||0,this.classes=r||[],this.style=i||{},this.maxFontSize=0;var l=C0(this.text.charCodeAt(0));l&&this.classes.push(l+"_fallback"),/[îïíì]/.test(this.text)&&(this.text=H0[this.text])}hasClass(e){return we.contains(this.classes,e)}toNode(){var e=document.createTextNode(this.text),t=null;this.italic>0&&(t=document.createElement("span"),t.style.marginRight=se(this.italic)),this.classes.length>0&&(t=t||document.createElement("span"),t.className=es(this.classes));for(var n in this.style)this.style.hasOwnProperty(n)&&(t=t||document.createElement("span"),t.style[n]=this.style[n]);return t?(t.appendChild(e),t):e}toMarkup(){var e=!1,t="<span";this.classes.length&&(e=!0,t+=' class="',t+=we.escape(es(this.classes)),t+='"');var n="";this.italic>0&&(n+="margin-right:"+this.italic+"em;");for(var s in this.style)this.style.hasOwnProperty(s)&&(n+=we.hyphenate(s)+":"+this.style[s]+";");n&&(e=!0,t+=' style="'+we.escape(n)+'"');var a=we.escape(this.text);return e?(t+=">",t+=a,t+="</span>",t):a}},On=class{constructor(e,t){this.children=void 0,this.attributes=void 0,this.children=e||[],this.attributes=t||{}}toNode(){var e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"svg");for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&t.setAttribute(n,this.attributes[n]);for(var s=0;s<this.children.length;s++)t.appendChild(this.children[s].toNode());return t}toMarkup(){var e='<svg xmlns="http://www.w3.org/2000/svg"';for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&(e+=" "+t+'="'+we.escape(this.attributes[t])+'"');e+=">";for(var n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e+="</svg>",e}},ts=class{constructor(e,t){this.pathName=void 0,this.alternate=void 0,this.pathName=e,this.alternate=t}toNode(){var e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"path");return this.alternate?t.setAttribute("d",this.alternate):t.setAttribute("d",Nh[this.pathName]),t}toMarkup(){return this.alternate?'<path d="'+we.escape(this.alternate)+'"/>':'<path d="'+we.escape(Nh[this.pathName])+'"/>'}},ui=class{constructor(e){this.attributes=void 0,this.attributes=e||{}}toNode(){var e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"line");for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&t.setAttribute(n,this.attributes[n]);return t}toMarkup(){var e="<line";for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&(e+=" "+t+'="'+we.escape(this.attributes[t])+'"');return e+="/>",e}};function Hh(e){if(e instanceof Xt)return e;throw new Error("Expected symbolNode but got "+String(e)+".")}function Y0(e){if(e instanceof Ea)return e;throw new Error("Expected span<HtmlDomNode> but got "+String(e)+".")}var G0={bin:1,close:1,inner:1,open:1,punct:1,rel:1},Q0={"accent-token":1,mathord:1,"op-token":1,spacing:1,textord:1},Ye={math:{},text:{}};function u(e,t,n,s,a,o){Ye[e][a]={font:t,group:n,replace:s},o&&s&&(Ye[e][s]=Ye[e][a])}var f="math",G="text",w="main",S="ams",Qe="accent-token",ce="bin",It="close",Us="inner",be="mathord",it="op-token",Bt="open",_o="punct",A="rel",Bn="spacing",E="textord";u(f,w,A,"\u2261","\\equiv",!0);u(f,w,A,"\u227A","\\prec",!0);u(f,w,A,"\u227B","\\succ",!0);u(f,w,A,"\u223C","\\sim",!0);u(f,w,A,"\u22A5","\\perp");u(f,w,A,"\u2AAF","\\preceq",!0);u(f,w,A,"\u2AB0","\\succeq",!0);u(f,w,A,"\u2243","\\simeq",!0);u(f,w,A,"\u2223","\\mid",!0);u(f,w,A,"\u226A","\\ll",!0);u(f,w,A,"\u226B","\\gg",!0);u(f,w,A,"\u224D","\\asymp",!0);u(f,w,A,"\u2225","\\parallel");u(f,w,A,"\u22C8","\\bowtie",!0);u(f,w,A,"\u2323","\\smile",!0);u(f,w,A,"\u2291","\\sqsubseteq",!0);u(f,w,A,"\u2292","\\sqsupseteq",!0);u(f,w,A,"\u2250","\\doteq",!0);u(f,w,A,"\u2322","\\frown",!0);u(f,w,A,"\u220B","\\ni",!0);u(f,w,A,"\u221D","\\propto",!0);u(f,w,A,"\u22A2","\\vdash",!0);u(f,w,A,"\u22A3","\\dashv",!0);u(f,w,A,"\u220B","\\owns");u(f,w,_o,".","\\ldotp");u(f,w,_o,"\u22C5","\\cdotp");u(f,w,E,"#","\\#");u(G,w,E,"#","\\#");u(f,w,E,"&","\\&");u(G,w,E,"&","\\&");u(f,w,E,"\u2135","\\aleph",!0);u(f,w,E,"\u2200","\\forall",!0);u(f,w,E,"\u210F","\\hbar",!0);u(f,w,E,"\u2203","\\exists",!0);u(f,w,E,"\u2207","\\nabla",!0);u(f,w,E,"\u266D","\\flat",!0);u(f,w,E,"\u2113","\\ell",!0);u(f,w,E,"\u266E","\\natural",!0);u(f,w,E,"\u2663","\\clubsuit",!0);u(f,w,E,"\u2118","\\wp",!0);u(f,w,E,"\u266F","\\sharp",!0);u(f,w,E,"\u2662","\\diamondsuit",!0);u(f,w,E,"\u211C","\\Re",!0);u(f,w,E,"\u2661","\\heartsuit",!0);u(f,w,E,"\u2111","\\Im",!0);u(f,w,E,"\u2660","\\spadesuit",!0);u(f,w,E,"\xA7","\\S",!0);u(G,w,E,"\xA7","\\S");u(f,w,E,"\xB6","\\P",!0);u(G,w,E,"\xB6","\\P");u(f,w,E,"\u2020","\\dag");u(G,w,E,"\u2020","\\dag");u(G,w,E,"\u2020","\\textdagger");u(f,w,E,"\u2021","\\ddag");u(G,w,E,"\u2021","\\ddag");u(G,w,E,"\u2021","\\textdaggerdbl");u(f,w,It,"\u23B1","\\rmoustache",!0);u(f,w,Bt,"\u23B0","\\lmoustache",!0);u(f,w,It,"\u27EF","\\rgroup",!0);u(f,w,Bt,"\u27EE","\\lgroup",!0);u(f,w,ce,"\u2213","\\mp",!0);u(f,w,ce,"\u2296","\\ominus",!0);u(f,w,ce,"\u228E","\\uplus",!0);u(f,w,ce,"\u2293","\\sqcap",!0);u(f,w,ce,"\u2217","\\ast");u(f,w,ce,"\u2294","\\sqcup",!0);u(f,w,ce,"\u25EF","\\bigcirc",!0);u(f,w,ce,"\u2219","\\bullet",!0);u(f,w,ce,"\u2021","\\ddagger");u(f,w,ce,"\u2240","\\wr",!0);u(f,w,ce,"\u2A3F","\\amalg");u(f,w,ce,"&","\\And");u(f,w,A,"\u27F5","\\longleftarrow",!0);u(f,w,A,"\u21D0","\\Leftarrow",!0);u(f,w,A,"\u27F8","\\Longleftarrow",!0);u(f,w,A,"\u27F6","\\longrightarrow",!0);u(f,w,A,"\u21D2","\\Rightarrow",!0);u(f,w,A,"\u27F9","\\Longrightarrow",!0);u(f,w,A,"\u2194","\\leftrightarrow",!0);u(f,w,A,"\u27F7","\\longleftrightarrow",!0);u(f,w,A,"\u21D4","\\Leftrightarrow",!0);u(f,w,A,"\u27FA","\\Longleftrightarrow",!0);u(f,w,A,"\u21A6","\\mapsto",!0);u(f,w,A,"\u27FC","\\longmapsto",!0);u(f,w,A,"\u2197","\\nearrow",!0);u(f,w,A,"\u21A9","\\hookleftarrow",!0);u(f,w,A,"\u21AA","\\hookrightarrow",!0);u(f,w,A,"\u2198","\\searrow",!0);u(f,w,A,"\u21BC","\\leftharpoonup",!0);u(f,w,A,"\u21C0","\\rightharpoonup",!0);u(f,w,A,"\u2199","\\swarrow",!0);u(f,w,A,"\u21BD","\\leftharpoondown",!0);u(f,w,A,"\u21C1","\\rightharpoondown",!0);u(f,w,A,"\u2196","\\nwarrow",!0);u(f,w,A,"\u21CC","\\rightleftharpoons",!0);u(f,S,A,"\u226E","\\nless",!0);u(f,S,A,"\uE010","\\@nleqslant");u(f,S,A,"\uE011","\\@nleqq");u(f,S,A,"\u2A87","\\lneq",!0);u(f,S,A,"\u2268","\\lneqq",!0);u(f,S,A,"\uE00C","\\@lvertneqq");u(f,S,A,"\u22E6","\\lnsim",!0);u(f,S,A,"\u2A89","\\lnapprox",!0);u(f,S,A,"\u2280","\\nprec",!0);u(f,S,A,"\u22E0","\\npreceq",!0);u(f,S,A,"\u22E8","\\precnsim",!0);u(f,S,A,"\u2AB9","\\precnapprox",!0);u(f,S,A,"\u2241","\\nsim",!0);u(f,S,A,"\uE006","\\@nshortmid");u(f,S,A,"\u2224","\\nmid",!0);u(f,S,A,"\u22AC","\\nvdash",!0);u(f,S,A,"\u22AD","\\nvDash",!0);u(f,S,A,"\u22EA","\\ntriangleleft");u(f,S,A,"\u22EC","\\ntrianglelefteq",!0);u(f,S,A,"\u228A","\\subsetneq",!0);u(f,S,A,"\uE01A","\\@varsubsetneq");u(f,S,A,"\u2ACB","\\subsetneqq",!0);u(f,S,A,"\uE017","\\@varsubsetneqq");u(f,S,A,"\u226F","\\ngtr",!0);u(f,S,A,"\uE00F","\\@ngeqslant");u(f,S,A,"\uE00E","\\@ngeqq");u(f,S,A,"\u2A88","\\gneq",!0);u(f,S,A,"\u2269","\\gneqq",!0);u(f,S,A,"\uE00D","\\@gvertneqq");u(f,S,A,"\u22E7","\\gnsim",!0);u(f,S,A,"\u2A8A","\\gnapprox",!0);u(f,S,A,"\u2281","\\nsucc",!0);u(f,S,A,"\u22E1","\\nsucceq",!0);u(f,S,A,"\u22E9","\\succnsim",!0);u(f,S,A,"\u2ABA","\\succnapprox",!0);u(f,S,A,"\u2246","\\ncong",!0);u(f,S,A,"\uE007","\\@nshortparallel");u(f,S,A,"\u2226","\\nparallel",!0);u(f,S,A,"\u22AF","\\nVDash",!0);u(f,S,A,"\u22EB","\\ntriangleright");u(f,S,A,"\u22ED","\\ntrianglerighteq",!0);u(f,S,A,"\uE018","\\@nsupseteqq");u(f,S,A,"\u228B","\\supsetneq",!0);u(f,S,A,"\uE01B","\\@varsupsetneq");u(f,S,A,"\u2ACC","\\supsetneqq",!0);u(f,S,A,"\uE019","\\@varsupsetneqq");u(f,S,A,"\u22AE","\\nVdash",!0);u(f,S,A,"\u2AB5","\\precneqq",!0);u(f,S,A,"\u2AB6","\\succneqq",!0);u(f,S,A,"\uE016","\\@nsubseteqq");u(f,S,ce,"\u22B4","\\unlhd");u(f,S,ce,"\u22B5","\\unrhd");u(f,S,A,"\u219A","\\nleftarrow",!0);u(f,S,A,"\u219B","\\nrightarrow",!0);u(f,S,A,"\u21CD","\\nLeftarrow",!0);u(f,S,A,"\u21CF","\\nRightarrow",!0);u(f,S,A,"\u21AE","\\nleftrightarrow",!0);u(f,S,A,"\u21CE","\\nLeftrightarrow",!0);u(f,S,A,"\u25B3","\\vartriangle");u(f,S,E,"\u210F","\\hslash");u(f,S,E,"\u25BD","\\triangledown");u(f,S,E,"\u25CA","\\lozenge");u(f,S,E,"\u24C8","\\circledS");u(f,S,E,"\xAE","\\circledR");u(G,S,E,"\xAE","\\circledR");u(f,S,E,"\u2221","\\measuredangle",!0);u(f,S,E,"\u2204","\\nexists");u(f,S,E,"\u2127","\\mho");u(f,S,E,"\u2132","\\Finv",!0);u(f,S,E,"\u2141","\\Game",!0);u(f,S,E,"\u2035","\\backprime");u(f,S,E,"\u25B2","\\blacktriangle");u(f,S,E,"\u25BC","\\blacktriangledown");u(f,S,E,"\u25A0","\\blacksquare");u(f,S,E,"\u29EB","\\blacklozenge");u(f,S,E,"\u2605","\\bigstar");u(f,S,E,"\u2222","\\sphericalangle",!0);u(f,S,E,"\u2201","\\complement",!0);u(f,S,E,"\xF0","\\eth",!0);u(G,w,E,"\xF0","\xF0");u(f,S,E,"\u2571","\\diagup");u(f,S,E,"\u2572","\\diagdown");u(f,S,E,"\u25A1","\\square");u(f,S,E,"\u25A1","\\Box");u(f,S,E,"\u25CA","\\Diamond");u(f,S,E,"\xA5","\\yen",!0);u(G,S,E,"\xA5","\\yen",!0);u(f,S,E,"\u2713","\\checkmark",!0);u(G,S,E,"\u2713","\\checkmark");u(f,S,E,"\u2136","\\beth",!0);u(f,S,E,"\u2138","\\daleth",!0);u(f,S,E,"\u2137","\\gimel",!0);u(f,S,E,"\u03DD","\\digamma",!0);u(f,S,E,"\u03F0","\\varkappa");u(f,S,Bt,"\u250C","\\@ulcorner",!0);u(f,S,It,"\u2510","\\@urcorner",!0);u(f,S,Bt,"\u2514","\\@llcorner",!0);u(f,S,It,"\u2518","\\@lrcorner",!0);u(f,S,A,"\u2266","\\leqq",!0);u(f,S,A,"\u2A7D","\\leqslant",!0);u(f,S,A,"\u2A95","\\eqslantless",!0);u(f,S,A,"\u2272","\\lesssim",!0);u(f,S,A,"\u2A85","\\lessapprox",!0);u(f,S,A,"\u224A","\\approxeq",!0);u(f,S,ce,"\u22D6","\\lessdot");u(f,S,A,"\u22D8","\\lll",!0);u(f,S,A,"\u2276","\\lessgtr",!0);u(f,S,A,"\u22DA","\\lesseqgtr",!0);u(f,S,A,"\u2A8B","\\lesseqqgtr",!0);u(f,S,A,"\u2251","\\doteqdot");u(f,S,A,"\u2253","\\risingdotseq",!0);u(f,S,A,"\u2252","\\fallingdotseq",!0);u(f,S,A,"\u223D","\\backsim",!0);u(f,S,A,"\u22CD","\\backsimeq",!0);u(f,S,A,"\u2AC5","\\subseteqq",!0);u(f,S,A,"\u22D0","\\Subset",!0);u(f,S,A,"\u228F","\\sqsubset",!0);u(f,S,A,"\u227C","\\preccurlyeq",!0);u(f,S,A,"\u22DE","\\curlyeqprec",!0);u(f,S,A,"\u227E","\\precsim",!0);u(f,S,A,"\u2AB7","\\precapprox",!0);u(f,S,A,"\u22B2","\\vartriangleleft");u(f,S,A,"\u22B4","\\trianglelefteq");u(f,S,A,"\u22A8","\\vDash",!0);u(f,S,A,"\u22AA","\\Vvdash",!0);u(f,S,A,"\u2323","\\smallsmile");u(f,S,A,"\u2322","\\smallfrown");u(f,S,A,"\u224F","\\bumpeq",!0);u(f,S,A,"\u224E","\\Bumpeq",!0);u(f,S,A,"\u2267","\\geqq",!0);u(f,S,A,"\u2A7E","\\geqslant",!0);u(f,S,A,"\u2A96","\\eqslantgtr",!0);u(f,S,A,"\u2273","\\gtrsim",!0);u(f,S,A,"\u2A86","\\gtrapprox",!0);u(f,S,ce,"\u22D7","\\gtrdot");u(f,S,A,"\u22D9","\\ggg",!0);u(f,S,A,"\u2277","\\gtrless",!0);u(f,S,A,"\u22DB","\\gtreqless",!0);u(f,S,A,"\u2A8C","\\gtreqqless",!0);u(f,S,A,"\u2256","\\eqcirc",!0);u(f,S,A,"\u2257","\\circeq",!0);u(f,S,A,"\u225C","\\triangleq",!0);u(f,S,A,"\u223C","\\thicksim");u(f,S,A,"\u2248","\\thickapprox");u(f,S,A,"\u2AC6","\\supseteqq",!0);u(f,S,A,"\u22D1","\\Supset",!0);u(f,S,A,"\u2290","\\sqsupset",!0);u(f,S,A,"\u227D","\\succcurlyeq",!0);u(f,S,A,"\u22DF","\\curlyeqsucc",!0);u(f,S,A,"\u227F","\\succsim",!0);u(f,S,A,"\u2AB8","\\succapprox",!0);u(f,S,A,"\u22B3","\\vartriangleright");u(f,S,A,"\u22B5","\\trianglerighteq");u(f,S,A,"\u22A9","\\Vdash",!0);u(f,S,A,"\u2223","\\shortmid");u(f,S,A,"\u2225","\\shortparallel");u(f,S,A,"\u226C","\\between",!0);u(f,S,A,"\u22D4","\\pitchfork",!0);u(f,S,A,"\u221D","\\varpropto");u(f,S,A,"\u25C0","\\blacktriangleleft");u(f,S,A,"\u2234","\\therefore",!0);u(f,S,A,"\u220D","\\backepsilon");u(f,S,A,"\u25B6","\\blacktriangleright");u(f,S,A,"\u2235","\\because",!0);u(f,S,A,"\u22D8","\\llless");u(f,S,A,"\u22D9","\\gggtr");u(f,S,ce,"\u22B2","\\lhd");u(f,S,ce,"\u22B3","\\rhd");u(f,S,A,"\u2242","\\eqsim",!0);u(f,w,A,"\u22C8","\\Join");u(f,S,A,"\u2251","\\Doteq",!0);u(f,S,ce,"\u2214","\\dotplus",!0);u(f,S,ce,"\u2216","\\smallsetminus");u(f,S,ce,"\u22D2","\\Cap",!0);u(f,S,ce,"\u22D3","\\Cup",!0);u(f,S,ce,"\u2A5E","\\doublebarwedge",!0);u(f,S,ce,"\u229F","\\boxminus",!0);u(f,S,ce,"\u229E","\\boxplus",!0);u(f,S,ce,"\u22C7","\\divideontimes",!0);u(f,S,ce,"\u22C9","\\ltimes",!0);u(f,S,ce,"\u22CA","\\rtimes",!0);u(f,S,ce,"\u22CB","\\leftthreetimes",!0);u(f,S,ce,"\u22CC","\\rightthreetimes",!0);u(f,S,ce,"\u22CF","\\curlywedge",!0);u(f,S,ce,"\u22CE","\\curlyvee",!0);u(f,S,ce,"\u229D","\\circleddash",!0);u(f,S,ce,"\u229B","\\circledast",!0);u(f,S,ce,"\u22C5","\\centerdot");u(f,S,ce,"\u22BA","\\intercal",!0);u(f,S,ce,"\u22D2","\\doublecap");u(f,S,ce,"\u22D3","\\doublecup");u(f,S,ce,"\u22A0","\\boxtimes",!0);u(f,S,A,"\u21E2","\\dashrightarrow",!0);u(f,S,A,"\u21E0","\\dashleftarrow",!0);u(f,S,A,"\u21C7","\\leftleftarrows",!0);u(f,S,A,"\u21C6","\\leftrightarrows",!0);u(f,S,A,"\u21DA","\\Lleftarrow",!0);u(f,S,A,"\u219E","\\twoheadleftarrow",!0);u(f,S,A,"\u21A2","\\leftarrowtail",!0);u(f,S,A,"\u21AB","\\looparrowleft",!0);u(f,S,A,"\u21CB","\\leftrightharpoons",!0);u(f,S,A,"\u21B6","\\curvearrowleft",!0);u(f,S,A,"\u21BA","\\circlearrowleft",!0);u(f,S,A,"\u21B0","\\Lsh",!0);u(f,S,A,"\u21C8","\\upuparrows",!0);u(f,S,A,"\u21BF","\\upharpoonleft",!0);u(f,S,A,"\u21C3","\\downharpoonleft",!0);u(f,w,A,"\u22B6","\\origof",!0);u(f,w,A,"\u22B7","\\imageof",!0);u(f,S,A,"\u22B8","\\multimap",!0);u(f,S,A,"\u21AD","\\leftrightsquigarrow",!0);u(f,S,A,"\u21C9","\\rightrightarrows",!0);u(f,S,A,"\u21C4","\\rightleftarrows",!0);u(f,S,A,"\u21A0","\\twoheadrightarrow",!0);u(f,S,A,"\u21A3","\\rightarrowtail",!0);u(f,S,A,"\u21AC","\\looparrowright",!0);u(f,S,A,"\u21B7","\\curvearrowright",!0);u(f,S,A,"\u21BB","\\circlearrowright",!0);u(f,S,A,"\u21B1","\\Rsh",!0);u(f,S,A,"\u21CA","\\downdownarrows",!0);u(f,S,A,"\u21BE","\\upharpoonright",!0);u(f,S,A,"\u21C2","\\downharpoonright",!0);u(f,S,A,"\u21DD","\\rightsquigarrow",!0);u(f,S,A,"\u21DD","\\leadsto");u(f,S,A,"\u21DB","\\Rrightarrow",!0);u(f,S,A,"\u21BE","\\restriction");u(f,w,E,"\u2018","`");u(f,w,E,"$","\\$");u(G,w,E,"$","\\$");u(G,w,E,"$","\\textdollar");u(f,w,E,"%","\\%");u(G,w,E,"%","\\%");u(f,w,E,"_","\\_");u(G,w,E,"_","\\_");u(G,w,E,"_","\\textunderscore");u(f,w,E,"\u2220","\\angle",!0);u(f,w,E,"\u221E","\\infty",!0);u(f,w,E,"\u2032","\\prime");u(f,w,E,"\u25B3","\\triangle");u(f,w,E,"\u0393","\\Gamma",!0);u(f,w,E,"\u0394","\\Delta",!0);u(f,w,E,"\u0398","\\Theta",!0);u(f,w,E,"\u039B","\\Lambda",!0);u(f,w,E,"\u039E","\\Xi",!0);u(f,w,E,"\u03A0","\\Pi",!0);u(f,w,E,"\u03A3","\\Sigma",!0);u(f,w,E,"\u03A5","\\Upsilon",!0);u(f,w,E,"\u03A6","\\Phi",!0);u(f,w,E,"\u03A8","\\Psi",!0);u(f,w,E,"\u03A9","\\Omega",!0);u(f,w,E,"A","\u0391");u(f,w,E,"B","\u0392");u(f,w,E,"E","\u0395");u(f,w,E,"Z","\u0396");u(f,w,E,"H","\u0397");u(f,w,E,"I","\u0399");u(f,w,E,"K","\u039A");u(f,w,E,"M","\u039C");u(f,w,E,"N","\u039D");u(f,w,E,"O","\u039F");u(f,w,E,"P","\u03A1");u(f,w,E,"T","\u03A4");u(f,w,E,"X","\u03A7");u(f,w,E,"\xAC","\\neg",!0);u(f,w,E,"\xAC","\\lnot");u(f,w,E,"\u22A4","\\top");u(f,w,E,"\u22A5","\\bot");u(f,w,E,"\u2205","\\emptyset");u(f,S,E,"\u2205","\\varnothing");u(f,w,be,"\u03B1","\\alpha",!0);u(f,w,be,"\u03B2","\\beta",!0);u(f,w,be,"\u03B3","\\gamma",!0);u(f,w,be,"\u03B4","\\delta",!0);u(f,w,be,"\u03F5","\\epsilon",!0);u(f,w,be,"\u03B6","\\zeta",!0);u(f,w,be,"\u03B7","\\eta",!0);u(f,w,be,"\u03B8","\\theta",!0);u(f,w,be,"\u03B9","\\iota",!0);u(f,w,be,"\u03BA","\\kappa",!0);u(f,w,be,"\u03BB","\\lambda",!0);u(f,w,be,"\u03BC","\\mu",!0);u(f,w,be,"\u03BD","\\nu",!0);u(f,w,be,"\u03BE","\\xi",!0);u(f,w,be,"\u03BF","\\omicron",!0);u(f,w,be,"\u03C0","\\pi",!0);u(f,w,be,"\u03C1","\\rho",!0);u(f,w,be,"\u03C3","\\sigma",!0);u(f,w,be,"\u03C4","\\tau",!0);u(f,w,be,"\u03C5","\\upsilon",!0);u(f,w,be,"\u03D5","\\phi",!0);u(f,w,be,"\u03C7","\\chi",!0);u(f,w,be,"\u03C8","\\psi",!0);u(f,w,be,"\u03C9","\\omega",!0);u(f,w,be,"\u03B5","\\varepsilon",!0);u(f,w,be,"\u03D1","\\vartheta",!0);u(f,w,be,"\u03D6","\\varpi",!0);u(f,w,be,"\u03F1","\\varrho",!0);u(f,w,be,"\u03C2","\\varsigma",!0);u(f,w,be,"\u03C6","\\varphi",!0);u(f,w,ce,"\u2217","*",!0);u(f,w,ce,"+","+");u(f,w,ce,"\u2212","-",!0);u(f,w,ce,"\u22C5","\\cdot",!0);u(f,w,ce,"\u2218","\\circ",!0);u(f,w,ce,"\xF7","\\div",!0);u(f,w,ce,"\xB1","\\pm",!0);u(f,w,ce,"\xD7","\\times",!0);u(f,w,ce,"\u2229","\\cap",!0);u(f,w,ce,"\u222A","\\cup",!0);u(f,w,ce,"\u2216","\\setminus",!0);u(f,w,ce,"\u2227","\\land");u(f,w,ce,"\u2228","\\lor");u(f,w,ce,"\u2227","\\wedge",!0);u(f,w,ce,"\u2228","\\vee",!0);u(f,w,E,"\u221A","\\surd");u(f,w,Bt,"\u27E8","\\langle",!0);u(f,w,Bt,"\u2223","\\lvert");u(f,w,Bt,"\u2225","\\lVert");u(f,w,It,"?","?");u(f,w,It,"!","!");u(f,w,It,"\u27E9","\\rangle",!0);u(f,w,It,"\u2223","\\rvert");u(f,w,It,"\u2225","\\rVert");u(f,w,A,"=","=");u(f,w,A,":",":");u(f,w,A,"\u2248","\\approx",!0);u(f,w,A,"\u2245","\\cong",!0);u(f,w,A,"\u2265","\\ge");u(f,w,A,"\u2265","\\geq",!0);u(f,w,A,"\u2190","\\gets");u(f,w,A,">","\\gt",!0);u(f,w,A,"\u2208","\\in",!0);u(f,w,A,"\uE020","\\@not");u(f,w,A,"\u2282","\\subset",!0);u(f,w,A,"\u2283","\\supset",!0);u(f,w,A,"\u2286","\\subseteq",!0);u(f,w,A,"\u2287","\\supseteq",!0);u(f,S,A,"\u2288","\\nsubseteq",!0);u(f,S,A,"\u2289","\\nsupseteq",!0);u(f,w,A,"\u22A8","\\models");u(f,w,A,"\u2190","\\leftarrow",!0);u(f,w,A,"\u2264","\\le");u(f,w,A,"\u2264","\\leq",!0);u(f,w,A,"<","\\lt",!0);u(f,w,A,"\u2192","\\rightarrow",!0);u(f,w,A,"\u2192","\\to");u(f,S,A,"\u2271","\\ngeq",!0);u(f,S,A,"\u2270","\\nleq",!0);u(f,w,Bn,"\xA0","\\ ");u(f,w,Bn,"\xA0","\\space");u(f,w,Bn,"\xA0","\\nobreakspace");u(G,w,Bn,"\xA0","\\ ");u(G,w,Bn,"\xA0"," ");u(G,w,Bn,"\xA0","\\space");u(G,w,Bn,"\xA0","\\nobreakspace");u(f,w,Bn,null,"\\nobreak");u(f,w,Bn,null,"\\allowbreak");u(f,w,_o,",",",");u(f,w,_o,";",";");u(f,S,ce,"\u22BC","\\barwedge",!0);u(f,S,ce,"\u22BB","\\veebar",!0);u(f,w,ce,"\u2299","\\odot",!0);u(f,w,ce,"\u2295","\\oplus",!0);u(f,w,ce,"\u2297","\\otimes",!0);u(f,w,E,"\u2202","\\partial",!0);u(f,w,ce,"\u2298","\\oslash",!0);u(f,S,ce,"\u229A","\\circledcirc",!0);u(f,S,ce,"\u22A1","\\boxdot",!0);u(f,w,ce,"\u25B3","\\bigtriangleup");u(f,w,ce,"\u25BD","\\bigtriangledown");u(f,w,ce,"\u2020","\\dagger");u(f,w,ce,"\u22C4","\\diamond");u(f,w,ce,"\u22C6","\\star");u(f,w,ce,"\u25C3","\\triangleleft");u(f,w,ce,"\u25B9","\\triangleright");u(f,w,Bt,"{","\\{");u(G,w,E,"{","\\{");u(G,w,E,"{","\\textbraceleft");u(f,w,It,"}","\\}");u(G,w,E,"}","\\}");u(G,w,E,"}","\\textbraceright");u(f,w,Bt,"{","\\lbrace");u(f,w,It,"}","\\rbrace");u(f,w,Bt,"[","\\lbrack",!0);u(G,w,E,"[","\\lbrack",!0);u(f,w,It,"]","\\rbrack",!0);u(G,w,E,"]","\\rbrack",!0);u(f,w,Bt,"(","\\lparen",!0);u(f,w,It,")","\\rparen",!0);u(G,w,E,"<","\\textless",!0);u(G,w,E,">","\\textgreater",!0);u(f,w,Bt,"\u230A","\\lfloor",!0);u(f,w,It,"\u230B","\\rfloor",!0);u(f,w,Bt,"\u2308","\\lceil",!0);u(f,w,It,"\u2309","\\rceil",!0);u(f,w,E,"\\","\\backslash");u(f,w,E,"\u2223","|");u(f,w,E,"\u2223","\\vert");u(G,w,E,"|","\\textbar",!0);u(f,w,E,"\u2225","\\|");u(f,w,E,"\u2225","\\Vert");u(G,w,E,"\u2225","\\textbardbl");u(G,w,E,"~","\\textasciitilde");u(G,w,E,"\\","\\textbackslash");u(G,w,E,"^","\\textasciicircum");u(f,w,A,"\u2191","\\uparrow",!0);u(f,w,A,"\u21D1","\\Uparrow",!0);u(f,w,A,"\u2193","\\downarrow",!0);u(f,w,A,"\u21D3","\\Downarrow",!0);u(f,w,A,"\u2195","\\updownarrow",!0);u(f,w,A,"\u21D5","\\Updownarrow",!0);u(f,w,it,"\u2210","\\coprod");u(f,w,it,"\u22C1","\\bigvee");u(f,w,it,"\u22C0","\\bigwedge");u(f,w,it,"\u2A04","\\biguplus");u(f,w,it,"\u22C2","\\bigcap");u(f,w,it,"\u22C3","\\bigcup");u(f,w,it,"\u222B","\\int");u(f,w,it,"\u222B","\\intop");u(f,w,it,"\u222C","\\iint");u(f,w,it,"\u222D","\\iiint");u(f,w,it,"\u220F","\\prod");u(f,w,it,"\u2211","\\sum");u(f,w,it,"\u2A02","\\bigotimes");u(f,w,it,"\u2A01","\\bigoplus");u(f,w,it,"\u2A00","\\bigodot");u(f,w,it,"\u222E","\\oint");u(f,w,it,"\u222F","\\oiint");u(f,w,it,"\u2230","\\oiiint");u(f,w,it,"\u2A06","\\bigsqcup");u(f,w,it,"\u222B","\\smallint");u(G,w,Us,"\u2026","\\textellipsis");u(f,w,Us,"\u2026","\\mathellipsis");u(G,w,Us,"\u2026","\\ldots",!0);u(f,w,Us,"\u2026","\\ldots",!0);u(f,w,Us,"\u22EF","\\@cdots",!0);u(f,w,Us,"\u22F1","\\ddots",!0);u(f,w,E,"\u22EE","\\varvdots");u(G,w,E,"\u22EE","\\varvdots");u(f,w,Qe,"\u02CA","\\acute");u(f,w,Qe,"\u02CB","\\grave");u(f,w,Qe,"\xA8","\\ddot");u(f,w,Qe,"~","\\tilde");u(f,w,Qe,"\u02C9","\\bar");u(f,w,Qe,"\u02D8","\\breve");u(f,w,Qe,"\u02C7","\\check");u(f,w,Qe,"^","\\hat");u(f,w,Qe,"\u20D7","\\vec");u(f,w,Qe,"\u02D9","\\dot");u(f,w,Qe,"\u02DA","\\mathring");u(f,w,be,"\uE131","\\@imath");u(f,w,be,"\uE237","\\@jmath");u(f,w,E,"\u0131","\u0131");u(f,w,E,"\u0237","\u0237");u(G,w,E,"\u0131","\\i",!0);u(G,w,E,"\u0237","\\j",!0);u(G,w,E,"\xDF","\\ss",!0);u(G,w,E,"\xE6","\\ae",!0);u(G,w,E,"\u0153","\\oe",!0);u(G,w,E,"\xF8","\\o",!0);u(G,w,E,"\xC6","\\AE",!0);u(G,w,E,"\u0152","\\OE",!0);u(G,w,E,"\xD8","\\O",!0);u(G,w,Qe,"\u02CA","\\'");u(G,w,Qe,"\u02CB","\\`");u(G,w,Qe,"\u02C6","\\^");u(G,w,Qe,"\u02DC","\\~");u(G,w,Qe,"\u02C9","\\=");u(G,w,Qe,"\u02D8","\\u");u(G,w,Qe,"\u02D9","\\.");u(G,w,Qe,"\xB8","\\c");u(G,w,Qe,"\u02DA","\\r");u(G,w,Qe,"\u02C7","\\v");u(G,w,Qe,"\xA8",'\\"');u(G,w,Qe,"\u02DD","\\H");u(G,w,Qe,"\u25EF","\\textcircled");var Ec={"--":!0,"---":!0,"``":!0,"''":!0};u(G,w,E,"\u2013","--",!0);u(G,w,E,"\u2013","\\textendash");u(G,w,E,"\u2014","---",!0);u(G,w,E,"\u2014","\\textemdash");u(G,w,E,"\u2018","`",!0);u(G,w,E,"\u2018","\\textquoteleft");u(G,w,E,"\u2019","'",!0);u(G,w,E,"\u2019","\\textquoteright");u(G,w,E,"\u201C","``",!0);u(G,w,E,"\u201C","\\textquotedblleft");u(G,w,E,"\u201D","''",!0);u(G,w,E,"\u201D","\\textquotedblright");u(f,w,E,"\xB0","\\degree",!0);u(G,w,E,"\xB0","\\degree");u(G,w,E,"\xB0","\\textdegree",!0);u(f,w,E,"\xA3","\\pounds");u(f,w,E,"\xA3","\\mathsterling",!0);u(G,w,E,"\xA3","\\pounds");u(G,w,E,"\xA3","\\textsterling",!0);u(f,S,E,"\u2720","\\maltese");u(G,S,E,"\u2720","\\maltese");var Yh='0123456789/@."';for(wo=0;wo<Yh.length;wo++)Xr=Yh.charAt(wo),u(f,w,E,Xr,Xr);var Xr,wo,Gh='0123456789!@*()-=+";:?/.,';for(yo=0;yo<Gh.length;yo++)Zr=Gh.charAt(yo),u(G,w,E,Zr,Zr);var Zr,yo,Io="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";for(bo=0;bo<Io.length;bo++)ka=Io.charAt(bo),u(f,w,be,ka,ka),u(G,w,E,ka,ka);var ka,bo;u(f,S,E,"C","\u2102");u(G,S,E,"C","\u2102");u(f,S,E,"H","\u210D");u(G,S,E,"H","\u210D");u(f,S,E,"N","\u2115");u(G,S,E,"N","\u2115");u(f,S,E,"P","\u2119");u(G,S,E,"P","\u2119");u(f,S,E,"Q","\u211A");u(G,S,E,"Q","\u211A");u(f,S,E,"R","\u211D");u(G,S,E,"R","\u211D");u(f,S,E,"Z","\u2124");u(G,S,E,"Z","\u2124");u(f,w,be,"h","\u210E");u(G,w,be,"h","\u210E");var Te="";for(St=0;St<Io.length;St++)Ve=Io.charAt(St),Te=String.fromCharCode(55349,56320+St),u(f,w,be,Ve,Te),u(G,w,E,Ve,Te),Te=String.fromCharCode(55349,56372+St),u(f,w,be,Ve,Te),u(G,w,E,Ve,Te),Te=String.fromCharCode(55349,56424+St),u(f,w,be,Ve,Te),u(G,w,E,Ve,Te),Te=String.fromCharCode(55349,56580+St),u(f,w,be,Ve,Te),u(G,w,E,Ve,Te),Te=String.fromCharCode(55349,56684+St),u(f,w,be,Ve,Te),u(G,w,E,Ve,Te),Te=String.fromCharCode(55349,56736+St),u(f,w,be,Ve,Te),u(G,w,E,Ve,Te),Te=String.fromCharCode(55349,56788+St),u(f,w,be,Ve,Te),u(G,w,E,Ve,Te),Te=String.fromCharCode(55349,56840+St),u(f,w,be,Ve,Te),u(G,w,E,Ve,Te),Te=String.fromCharCode(55349,56944+St),u(f,w,be,Ve,Te),u(G,w,E,Ve,Te),St<26&&(Te=String.fromCharCode(55349,56632+St),u(f,w,be,Ve,Te),u(G,w,E,Ve,Te),Te=String.fromCharCode(55349,56476+St),u(f,w,be,Ve,Te),u(G,w,E,Ve,Te));var Ve,St;Te="\u{1D55C}";u(f,w,be,"k",Te);u(G,w,E,"k",Te);for(Xn=0;Xn<10;Xn++)Dn=Xn.toString(),Te=String.fromCharCode(55349,57294+Xn),u(f,w,be,Dn,Te),u(G,w,E,Dn,Te),Te=String.fromCharCode(55349,57314+Xn),u(f,w,be,Dn,Te),u(G,w,E,Dn,Te),Te=String.fromCharCode(55349,57324+Xn),u(f,w,be,Dn,Te),u(G,w,E,Dn,Te),Te=String.fromCharCode(55349,57334+Xn),u(f,w,be,Dn,Te),u(G,w,E,Dn,Te);var Dn,Xn,pi="\xD0\xDE\xFE";for(vo=0;vo<pi.length;vo++)xa=pi.charAt(vo),u(f,w,be,xa,xa),u(G,w,E,xa,xa);var xa,vo,ko=[["mathbf","textbf","Main-Bold"],["mathbf","textbf","Main-Bold"],["mathnormal","textit","Math-Italic"],["mathnormal","textit","Math-Italic"],["boldsymbol","boldsymbol","Main-BoldItalic"],["boldsymbol","boldsymbol","Main-BoldItalic"],["mathscr","textscr","Script-Regular"],["","",""],["","",""],["","",""],["mathfrak","textfrak","Fraktur-Regular"],["mathfrak","textfrak","Fraktur-Regular"],["mathbb","textbb","AMS-Regular"],["mathbb","textbb","AMS-Regular"],["mathboldfrak","textboldfrak","Fraktur-Regular"],["mathboldfrak","textboldfrak","Fraktur-Regular"],["mathsf","textsf","SansSerif-Regular"],["mathsf","textsf","SansSerif-Regular"],["mathboldsf","textboldsf","SansSerif-Bold"],["mathboldsf","textboldsf","SansSerif-Bold"],["mathitsf","textitsf","SansSerif-Italic"],["mathitsf","textitsf","SansSerif-Italic"],["","",""],["","",""],["mathtt","texttt","Typewriter-Regular"],["mathtt","texttt","Typewriter-Regular"]],Qh=[["mathbf","textbf","Main-Bold"],["","",""],["mathsf","textsf","SansSerif-Regular"],["mathboldsf","textboldsf","SansSerif-Bold"],["mathtt","texttt","Typewriter-Regular"]],U0=function(e,t){var n=e.charCodeAt(0),s=e.charCodeAt(1),a=(n-55296)*1024+(s-56320)+65536,o=t==="math"?0:1;if(119808<=a&&a<120484){var r=Math.floor((a-119808)/26);return[ko[r][2],ko[r][o]]}else if(120782<=a&&a<=120831){var i=Math.floor((a-120782)/10);return[Qh[i][2],Qh[i][o]]}else{if(a===120485||a===120486)return[ko[0][2],ko[0][o]];if(120486<a&&a<120782)return["",""];throw new X("Unsupported character: "+e)}},Po=function(e,t,n){return Ye[n][e]&&Ye[n][e].replace&&(e=Ye[n][e].replace),{value:e,metrics:ki(e,t,n)}},rn=function(e,t,n,s,a){var o=Po(e,t,n),r=o.metrics;e=o.value;var i;if(r){var l=r.italic;(n==="text"||s&&s.font==="mathit")&&(l=0),i=new Xt(e,r.height,r.depth,l,r.skew,r.width,a)}else typeof console<"u"&&console.warn("No character metrics "+("for '"+e+"' in style '"+t+"' and mode '"+n+"'")),i=new Xt(e,0,0,0,0,0,a);if(s){i.maxFontSize=s.sizeMultiplier,s.style.isTight()&&i.classes.push("mtight");var h=s.getColor();h&&(i.style.color=h)}return i},V0=function(e,t,n,s){return s===void 0&&(s=[]),n.font==="boldsymbol"&&Po(e,"Main-Bold",t).metrics?rn(e,"Main-Bold",t,n,s.concat(["mathbf"])):e==="\\"||Ye[t][e].font==="main"?rn(e,"Main-Regular",t,n,s):rn(e,"AMS-Regular",t,n,s.concat(["amsrm"]))},K0=function(e,t,n,s,a){return a!=="textord"&&Po(e,"Math-BoldItalic",t).metrics?{fontName:"Math-BoldItalic",fontClass:"boldsymbol"}:{fontName:"Main-Bold",fontClass:"mathbf"}},J0=function(e,t,n){var s=e.mode,a=e.text,o=["mord"],r=s==="math"||s==="text"&&t.font,i=r?t.font:t.fontFamily,l="",h="";if(a.charCodeAt(0)===55349&&([l,h]=U0(a,s)),l.length>0)return rn(a,l,s,t,o.concat(h));if(i){var d,p;if(i==="boldsymbol"){var c=K0(a,s,t,o,n);d=c.fontName,p=[c.fontClass]}else r?(d=jc[i].fontName,p=[i]):(d=xo(i,t.fontWeight,t.fontShape),p=[i,t.fontWeight,t.fontShape]);if(Po(a,d,s).metrics)return rn(a,d,s,t,o.concat(p));if(Ec.hasOwnProperty(a)&&d.slice(0,10)==="Typewriter"){for(var m=[],g=0;g<a.length;g++)m.push(rn(a[g],d,s,t,o.concat(p)));return Ic(m)}}if(n==="mathord")return rn(a,"Math-Italic",s,t,o.concat(["mathnormal"]));if(n==="textord"){var b=Ye[s][a]&&Ye[s][a].font;if(b==="ams"){var x=xo("amsrm",t.fontWeight,t.fontShape);return rn(a,x,s,t,o.concat("amsrm",t.fontWeight,t.fontShape))}else if(b==="main"||!b){var T=xo("textrm",t.fontWeight,t.fontShape);return rn(a,T,s,t,o.concat(t.fontWeight,t.fontShape))}else{var y=xo(b,t.fontWeight,t.fontShape);return rn(a,y,s,t,o.concat(y,t.fontWeight,t.fontShape))}}else throw new Error("unexpected type: "+n+" in makeOrd")},X0=(e,t)=>{if(es(e.classes)!==es(t.classes)||e.skew!==t.skew||e.maxFontSize!==t.maxFontSize)return!1;if(e.classes.length===1){var n=e.classes[0];if(n==="mbin"||n==="mord")return!1}for(var s in e.style)if(e.style.hasOwnProperty(s)&&e.style[s]!==t.style[s])return!1;for(var a in t.style)if(t.style.hasOwnProperty(a)&&e.style[a]!==t.style[a])return!1;return!0},Z0=e=>{for(var t=0;t<e.length-1;t++){var n=e[t],s=e[t+1];n instanceof Xt&&s instanceof Xt&&X0(n,s)&&(n.text+=s.text,n.height=Math.max(n.height,s.height),n.depth=Math.max(n.depth,s.depth),n.italic=s.italic,e.splice(t+1,1),t--)}return e},$i=function(e){for(var t=0,n=0,s=0,a=0;a<e.children.length;a++){var o=e.children[a];o.height>t&&(t=o.height),o.depth>n&&(n=o.depth),o.maxFontSize>s&&(s=o.maxFontSize)}e.height=t,e.depth=n,e.maxFontSize=s},_t=function(e,t,n,s){var a=new Ea(e,t,n,s);return $i(a),a},Mc=(e,t,n,s)=>new Ea(e,t,n,s),ep=function(e,t,n){var s=_t([e],[],t);return s.height=Math.max(n||t.fontMetrics().defaultRuleThickness,t.minRuleThickness),s.style.borderBottomWidth=se(s.height),s.maxFontSize=1,s},tp=function(e,t,n,s){var a=new xi(e,t,n,s);return $i(a),a},Ic=function(e){var t=new Ca(e);return $i(t),t},np=function(e,t){return e instanceof Ca?_t([],[e],t):e},sp=function(e){if(e.positionType==="individualShift"){for(var t=e.children,n=[t[0]],s=-t[0].shift-t[0].elem.depth,a=s,o=1;o<t.length;o++){var r=-t[o].shift-a-t[o].elem.depth,i=r-(t[o-1].elem.height+t[o-1].elem.depth);a=a+r,n.push({type:"kern",size:i}),n.push(t[o])}return{children:n,depth:s}}var l;if(e.positionType==="top"){for(var h=e.positionData,d=0;d<e.children.length;d++){var p=e.children[d];h-=p.type==="kern"?p.size:p.elem.height+p.elem.depth}l=h}else if(e.positionType==="bottom")l=-e.positionData;else{var c=e.children[0];if(c.type!=="elem")throw new Error('First child must have type "elem".');if(e.positionType==="shift")l=-c.elem.depth-e.positionData;else if(e.positionType==="firstBaseline")l=-c.elem.depth;else throw new Error("Invalid positionType "+e.positionType+".")}return{children:e.children,depth:l}},ap=function(e,t){for(var{children:n,depth:s}=sp(e),a=0,o=0;o<n.length;o++){var r=n[o];if(r.type==="elem"){var i=r.elem;a=Math.max(a,i.maxFontSize,i.height)}}a+=2;var l=_t(["pstrut"],[]);l.style.height=se(a);for(var h=[],d=s,p=s,c=s,m=0;m<n.length;m++){var g=n[m];if(g.type==="kern")c+=g.size;else{var b=g.elem,x=g.wrapperClasses||[],T=g.wrapperStyle||{},y=_t(x,[l,b],void 0,T);y.style.top=se(-a-c-b.depth),g.marginLeft&&(y.style.marginLeft=g.marginLeft),g.marginRight&&(y.style.marginRight=g.marginRight),h.push(y),c+=b.height+b.depth}d=Math.min(d,c),p=Math.max(p,c)}var D=_t(["vlist"],h);D.style.height=se(p);var R;if(d<0){var F=_t([],[]),q=_t(["vlist"],[F]);q.style.height=se(-d);var j=_t(["vlist-s"],[new Xt("\u200B")]);R=[_t(["vlist-r"],[D,j]),_t(["vlist-r"],[q])]}else R=[_t(["vlist-r"],[D])];var N=_t(["vlist-t"],R);return R.length===2&&N.classes.push("vlist-t2"),N.height=p,N.depth=-d,N},op=(e,t)=>{var n=_t(["mspace"],[],t),s=Je(e,t);return n.style.marginRight=se(s),n},xo=function(e,t,n){var s="";switch(e){case"amsrm":s="AMS";break;case"textrm":s="Main";break;case"textsf":s="SansSerif";break;case"texttt":s="Typewriter";break;default:s=e}var a;return t==="textbf"&&n==="textit"?a="BoldItalic":t==="textbf"?a="Bold":t==="textit"?a="Italic":a="Regular",s+"-"+a},jc={mathbf:{variant:"bold",fontName:"Main-Bold"},mathrm:{variant:"normal",fontName:"Main-Regular"},textit:{variant:"italic",fontName:"Main-Italic"},mathit:{variant:"italic",fontName:"Main-Italic"},mathnormal:{variant:"italic",fontName:"Math-Italic"},mathsfit:{variant:"sans-serif-italic",fontName:"SansSerif-Italic"},mathbb:{variant:"double-struck",fontName:"AMS-Regular"},mathcal:{variant:"script",fontName:"Caligraphic-Regular"},mathfrak:{variant:"fraktur",fontName:"Fraktur-Regular"},mathscr:{variant:"script",fontName:"Script-Regular"},mathsf:{variant:"sans-serif",fontName:"SansSerif-Regular"},mathtt:{variant:"monospace",fontName:"Typewriter-Regular"}},Dc={vec:["vec",.471,.714],oiintSize1:["oiintSize1",.957,.499],oiintSize2:["oiintSize2",1.472,.659],oiiintSize1:["oiiintSize1",1.304,.499],oiiintSize2:["oiiintSize2",1.98,.659]},rp=function(e,t){var[n,s,a]=Dc[e],o=new ts(n),r=new On([o],{width:se(s),height:se(a),style:"width:"+se(s),viewBox:"0 0 "+1e3*s+" "+1e3*a,preserveAspectRatio:"xMinYMin"}),i=Mc(["overlay"],[r],t);return i.height=a,i.style.height=se(a),i.style.width=se(s),i},P={fontMap:jc,makeSymbol:rn,mathsym:V0,makeSpan:_t,makeSvgSpan:Mc,makeLineSpan:ep,makeAnchor:tp,makeFragment:Ic,wrapFragment:np,makeVList:ap,makeOrd:J0,makeGlue:op,staticSvg:rp,svgData:Dc,tryCombineChars:Z0},Ke={number:3,unit:"mu"},vs={number:4,unit:"mu"},qn={number:5,unit:"mu"},ip={mord:{mop:Ke,mbin:vs,mrel:qn,minner:Ke},mop:{mord:Ke,mop:Ke,mrel:qn,minner:Ke},mbin:{mord:vs,mop:vs,mopen:vs,minner:vs},mrel:{mord:qn,mop:qn,mopen:qn,minner:qn},mopen:{},mclose:{mop:Ke,mbin:vs,mrel:qn,minner:Ke},mpunct:{mord:Ke,mop:Ke,mrel:qn,mopen:Ke,mclose:Ke,mpunct:Ke,minner:Ke},minner:{mord:Ke,mop:Ke,mbin:vs,mrel:qn,mopen:Ke,mpunct:Ke,minner:Ke}},lp={mord:{mop:Ke},mop:{mord:Ke,mop:Ke},mbin:{},mrel:{},mopen:{},mclose:{mop:Ke},mpunct:{},minner:{mop:Ke}},qc={},jo={},Do={};function le(e){for(var{type:t,names:n,props:s,handler:a,htmlBuilder:o,mathmlBuilder:r}=e,i={type:t,numArgs:s.numArgs,argTypes:s.argTypes,allowedInArgument:!!s.allowedInArgument,allowedInText:!!s.allowedInText,allowedInMath:s.allowedInMath===void 0?!0:s.allowedInMath,numOptionalArgs:s.numOptionalArgs||0,infix:!!s.infix,primitive:!!s.primitive,handler:a},l=0;l<n.length;++l)qc[n[l]]=i;t&&(o&&(jo[t]=o),r&&(Do[t]=r))}function xs(e){var{type:t,htmlBuilder:n,mathmlBuilder:s}=e;le({type:t,names:[],props:{numArgs:0},handler(){throw new Error("Should never be called.")},htmlBuilder:n,mathmlBuilder:s})}var qo=function(e){return e.type==="ordgroup"&&e.body.length===1?e.body[0]:e},ot=function(e){return e.type==="ordgroup"?e.body:[e]},Rn=P.makeSpan,hp=["leftmost","mbin","mopen","mrel","mop","mpunct"],cp=["rightmost","mrel","mclose","mpunct"],dp={display:ve.DISPLAY,text:ve.TEXT,script:ve.SCRIPT,scriptscript:ve.SCRIPTSCRIPT},up={mord:"mord",mop:"mop",mbin:"mbin",mrel:"mrel",mopen:"mopen",mclose:"mclose",mpunct:"mpunct",minner:"minner"},pt=function(e,t,n,s){s===void 0&&(s=[null,null]);for(var a=[],o=0;o<e.length;o++){var r=Pe(e[o],t);if(r instanceof Ca){var i=r.children;a.push(...i)}else a.push(r)}if(P.tryCombineChars(a),!n)return a;var l=t;if(e.length===1){var h=e[0];h.type==="sizing"?l=t.havingSize(h.size):h.type==="styling"&&(l=t.havingStyle(dp[h.style]))}var d=Rn([s[0]||"leftmost"],[],t),p=Rn([s[1]||"rightmost"],[],t),c=n==="root";return Uh(a,(m,g)=>{var b=g.classes[0],x=m.classes[0];b==="mbin"&&we.contains(cp,x)?g.classes[0]="mord":x==="mbin"&&we.contains(hp,b)&&(m.classes[0]="mord")},{node:d},p,c),Uh(a,(m,g)=>{var b=mi(g),x=mi(m),T=b&&x?m.hasClass("mtight")?lp[b][x]:ip[b][x]:null;if(T)return P.makeGlue(T,l)},{node:d},p,c),a},Uh=function e(t,n,s,a,o){a&&t.push(a);for(var r=0;r<t.length;r++){var i=t[r],l=_c(i);if(l){e(l.children,n,s,null,o);continue}var h=!i.hasClass("mspace");if(h){var d=n(i,s.node);d&&(s.insertAfter?s.insertAfter(d):(t.unshift(d),r++))}h?s.node=i:o&&i.hasClass("newline")&&(s.node=Rn(["leftmost"])),s.insertAfter=(p=>c=>{t.splice(p+1,0,c),r++})(r)}a&&t.pop()},_c=function(e){return e instanceof Ca||e instanceof xi||e instanceof Ea&&e.hasClass("enclosing")?e:null},pp=function e(t,n){var s=_c(t);if(s){var a=s.children;if(a.length){if(n==="right")return e(a[a.length-1],"right");if(n==="left")return e(a[0],"left")}}return t},mi=function(e,t){return e?(t&&(e=pp(e,t)),up[e.classes[0]]||null):null},Aa=function(e,t){var n=["nulldelimiter"].concat(e.baseSizingClasses());return Rn(t.concat(n))},Pe=function(e,t,n){if(!e)return Rn();if(jo[e.type]){var s=jo[e.type](e,t);if(n&&t.size!==n.size){s=Rn(t.sizingClasses(n),[s],t);var a=t.sizeMultiplier/n.sizeMultiplier;s.height*=a,s.depth*=a}return s}else throw new X("Got group of unknown type: '"+e.type+"'")};function $o(e,t){var n=Rn(["base"],e,t),s=Rn(["strut"]);return s.style.height=se(n.height+n.depth),n.depth&&(s.style.verticalAlign=se(-n.depth)),n.children.unshift(s),n}function fi(e,t){var n=null;e.length===1&&e[0].type==="tag"&&(n=e[0].tag,e=e[0].body);var s=pt(e,t,"root"),a;s.length===2&&s[1].hasClass("tag")&&(a=s.pop());for(var o=[],r=[],i=0;i<s.length;i++)if(r.push(s[i]),s[i].hasClass("mbin")||s[i].hasClass("mrel")||s[i].hasClass("allowbreak")){for(var l=!1;i<s.length-1&&s[i+1].hasClass("mspace")&&!s[i+1].hasClass("newline");)i++,r.push(s[i]),s[i].hasClass("nobreak")&&(l=!0);l||(o.push($o(r,t)),r=[])}else s[i].hasClass("newline")&&(r.pop(),r.length>0&&(o.push($o(r,t)),r=[]),o.push(s[i]));r.length>0&&o.push($o(r,t));var h;n?(h=$o(pt(n,t,!0)),h.classes=["tag"],o.push(h)):a&&o.push(a);var d=Rn(["katex-html"],o);if(d.setAttribute("aria-hidden","true"),h){var p=h.children[0];p.style.height=se(d.height+d.depth),d.depth&&(p.style.verticalAlign=se(-d.depth))}return d}function Pc(e){return new Ca(e)}var Lt=class{constructor(e,t,n){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=e,this.attributes={},this.children=t||[],this.classes=n||[]}setAttribute(e,t){this.attributes[e]=t}getAttribute(e){return this.attributes[e]}toNode(){var e=document.createElementNS("http://www.w3.org/1998/Math/MathML",this.type);for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&e.setAttribute(t,this.attributes[t]);this.classes.length>0&&(e.className=es(this.classes));for(var n=0;n<this.children.length;n++)if(this.children[n]instanceof fn&&this.children[n+1]instanceof fn){for(var s=this.children[n].toText()+this.children[++n].toText();this.children[n+1]instanceof fn;)s+=this.children[++n].toText();e.appendChild(new fn(s).toNode())}else e.appendChild(this.children[n].toNode());return e}toMarkup(){var e="<"+this.type;for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&(e+=" "+t+'="',e+=we.escape(this.attributes[t]),e+='"');this.classes.length>0&&(e+=' class ="'+we.escape(es(this.classes))+'"'),e+=">";for(var n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e+="</"+this.type+">",e}toText(){return this.children.map(e=>e.toText()).join("")}},fn=class{constructor(e){this.text=void 0,this.text=e}toNode(){return document.createTextNode(this.text)}toMarkup(){return we.escape(this.toText())}toText(){return this.text}},mp=class{constructor(e){this.width=void 0,this.character=void 0,this.width=e,e>=.05555&&e<=.05556?this.character="\u200A":e>=.1666&&e<=.1667?this.character="\u2009":e>=.2222&&e<=.2223?this.character="\u2005":e>=.2777&&e<=.2778?this.character="\u2005\u200A":e>=-.05556&&e<=-.05555?this.character="\u200A\u2063":e>=-.1667&&e<=-.1666?this.character="\u2009\u2063":e>=-.2223&&e<=-.2222?this.character="\u205F\u2063":e>=-.2778&&e<=-.2777?this.character="\u2005\u2063":this.character=null}toNode(){if(this.character)return document.createTextNode(this.character);var e=document.createElementNS("http://www.w3.org/1998/Math/MathML","mspace");return e.setAttribute("width",se(this.width)),e}toMarkup(){return this.character?"<mtext>"+this.character+"</mtext>":'<mspace width="'+se(this.width)+'"/>'}toText(){return this.character?this.character:" "}},J={MathNode:Lt,TextNode:fn,SpaceNode:mp,newDocumentFragment:Pc},Zt=function(e,t,n){return Ye[t][e]&&Ye[t][e].replace&&e.charCodeAt(0)!==55349&&!(Ec.hasOwnProperty(e)&&n&&(n.fontFamily&&n.fontFamily.slice(4,6)==="tt"||n.font&&n.font.slice(4,6)==="tt"))&&(e=Ye[t][e].replace),new J.TextNode(e)},Ti=function(e){return e.length===1?e[0]:new J.MathNode("mrow",e)},Si=function(e,t){if(t.fontFamily==="texttt")return"monospace";if(t.fontFamily==="textsf")return t.fontShape==="textit"&&t.fontWeight==="textbf"?"sans-serif-bold-italic":t.fontShape==="textit"?"sans-serif-italic":t.fontWeight==="textbf"?"bold-sans-serif":"sans-serif";if(t.fontShape==="textit"&&t.fontWeight==="textbf")return"bold-italic";if(t.fontShape==="textit")return"italic";if(t.fontWeight==="textbf")return"bold";var n=t.font;if(!n||n==="mathnormal")return null;var s=e.mode;if(n==="mathit")return"italic";if(n==="boldsymbol")return e.type==="textord"?"bold":"bold-italic";if(n==="mathbf")return"bold";if(n==="mathbb")return"double-struck";if(n==="mathsfit")return"sans-serif-italic";if(n==="mathfrak")return"fraktur";if(n==="mathscr"||n==="mathcal")return"script";if(n==="mathsf")return"sans-serif";if(n==="mathtt")return"monospace";var a=e.text;if(we.contains(["\\imath","\\jmath"],a))return null;Ye[s][a]&&Ye[s][a].replace&&(a=Ye[s][a].replace);var o=P.fontMap[n].fontName;return ki(a,o,s)?P.fontMap[n].variant:null};function ei(e){if(!e)return!1;if(e.type==="mi"&&e.children.length===1){var t=e.children[0];return t instanceof fn&&t.text==="."}else if(e.type==="mo"&&e.children.length===1&&e.getAttribute("separator")==="true"&&e.getAttribute("lspace")==="0em"&&e.getAttribute("rspace")==="0em"){var n=e.children[0];return n instanceof fn&&n.text===","}else return!1}var Pt=function(e,t,n){if(e.length===1){var s=We(e[0],t);return n&&s instanceof Lt&&s.type==="mo"&&(s.setAttribute("lspace","0em"),s.setAttribute("rspace","0em")),[s]}for(var a=[],o,r=0;r<e.length;r++){var i=We(e[r],t);if(i instanceof Lt&&o instanceof Lt){if(i.type==="mtext"&&o.type==="mtext"&&i.getAttribute("mathvariant")===o.getAttribute("mathvariant")){o.children.push(...i.children);continue}else if(i.type==="mn"&&o.type==="mn"){o.children.push(...i.children);continue}else if(ei(i)&&o.type==="mn"){o.children.push(...i.children);continue}else if(i.type==="mn"&&ei(o))i.children=[...o.children,...i.children],a.pop();else if((i.type==="msup"||i.type==="msub")&&i.children.length>=1&&(o.type==="mn"||ei(o))){var l=i.children[0];l instanceof Lt&&l.type==="mn"&&(l.children=[...o.children,...l.children],a.pop())}else if(o.type==="mi"&&o.children.length===1){var h=o.children[0];if(h instanceof fn&&h.text==="\u0338"&&(i.type==="mo"||i.type==="mi"||i.type==="mn")){var d=i.children[0];d instanceof fn&&d.text.length>0&&(d.text=d.text.slice(0,1)+"\u0338"+d.text.slice(1),a.pop())}}}a.push(i),o=i}return a},ns=function(e,t,n){return Ti(Pt(e,t,n))},We=function(e,t){if(!e)return new J.MathNode("mrow");if(Do[e.type]){var n=Do[e.type](e,t);return n}else throw new X("Got group of unknown type: '"+e.type+"'")};function Vh(e,t,n,s,a){var o=Pt(e,n),r;o.length===1&&o[0]instanceof Lt&&we.contains(["mrow","mtable"],o[0].type)?r=o[0]:r=new J.MathNode("mrow",o);var i=new J.MathNode("annotation",[new J.TextNode(t)]);i.setAttribute("encoding","application/x-tex");var l=new J.MathNode("semantics",[r,i]),h=new J.MathNode("math",[l]);h.setAttribute("xmlns","http://www.w3.org/1998/Math/MathML"),s&&h.setAttribute("display","block");var d=a?"katex":"katex-mathml";return P.makeSpan([d],[h])}var Oc=function(e){return new $c({style:e.displayMode?ve.DISPLAY:ve.TEXT,maxSize:e.maxSize,minRuleThickness:e.minRuleThickness})},Rc=function(e,t){if(t.displayMode){var n=["katex-display"];t.leqno&&n.push("leqno"),t.fleqn&&n.push("fleqn"),e=P.makeSpan(n,[e])}return e},fp=function(e,t,n){var s=Oc(n),a;if(n.output==="mathml")return Vh(e,t,s,n.displayMode,!0);if(n.output==="html"){var o=fi(e,s);a=P.makeSpan(["katex"],[o])}else{var r=Vh(e,t,s,n.displayMode,!1),i=fi(e,s);a=P.makeSpan(["katex"],[r,i])}return Rc(a,n)},gp=function(e,t,n){var s=Oc(n),a=fi(e,s),o=P.makeSpan(["katex"],[a]);return Rc(o,n)},wp={widehat:"^",widecheck:"\u02C7",widetilde:"~",utilde:"~",overleftarrow:"\u2190",underleftarrow:"\u2190",xleftarrow:"\u2190",overrightarrow:"\u2192",underrightarrow:"\u2192",xrightarrow:"\u2192",underbrace:"\u23DF",overbrace:"\u23DE",overgroup:"\u23E0",undergroup:"\u23E1",overleftrightarrow:"\u2194",underleftrightarrow:"\u2194",xleftrightarrow:"\u2194",Overrightarrow:"\u21D2",xRightarrow:"\u21D2",overleftharpoon:"\u21BC",xleftharpoonup:"\u21BC",overrightharpoon:"\u21C0",xrightharpoonup:"\u21C0",xLeftarrow:"\u21D0",xLeftrightarrow:"\u21D4",xhookleftarrow:"\u21A9",xhookrightarrow:"\u21AA",xmapsto:"\u21A6",xrightharpoondown:"\u21C1",xleftharpoondown:"\u21BD",xrightleftharpoons:"\u21CC",xleftrightharpoons:"\u21CB",xtwoheadleftarrow:"\u219E",xtwoheadrightarrow:"\u21A0",xlongequal:"=",xtofrom:"\u21C4",xrightleftarrows:"\u21C4",xrightequilibrium:"\u21CC",xleftequilibrium:"\u21CB","\\cdrightarrow":"\u2192","\\cdleftarrow":"\u2190","\\cdlongequal":"="},yp=function(e){var t=new J.MathNode("mo",[new J.TextNode(wp[e.replace(/^\\/,"")])]);return t.setAttribute("stretchy","true"),t},bp={overrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],overleftarrow:[["leftarrow"],.888,522,"xMinYMin"],underrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],underleftarrow:[["leftarrow"],.888,522,"xMinYMin"],xrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],"\\cdrightarrow":[["rightarrow"],3,522,"xMaxYMin"],xleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],"\\cdleftarrow":[["leftarrow"],3,522,"xMinYMin"],Overrightarrow:[["doublerightarrow"],.888,560,"xMaxYMin"],xRightarrow:[["doublerightarrow"],1.526,560,"xMaxYMin"],xLeftarrow:[["doubleleftarrow"],1.526,560,"xMinYMin"],overleftharpoon:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoonup:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoondown:[["leftharpoondown"],.888,522,"xMinYMin"],overrightharpoon:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoonup:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoondown:[["rightharpoondown"],.888,522,"xMaxYMin"],xlongequal:[["longequal"],.888,334,"xMinYMin"],"\\cdlongequal":[["longequal"],3,334,"xMinYMin"],xtwoheadleftarrow:[["twoheadleftarrow"],.888,334,"xMinYMin"],xtwoheadrightarrow:[["twoheadrightarrow"],.888,334,"xMaxYMin"],overleftrightarrow:[["leftarrow","rightarrow"],.888,522],overbrace:[["leftbrace","midbrace","rightbrace"],1.6,548],underbrace:[["leftbraceunder","midbraceunder","rightbraceunder"],1.6,548],underleftrightarrow:[["leftarrow","rightarrow"],.888,522],xleftrightarrow:[["leftarrow","rightarrow"],1.75,522],xLeftrightarrow:[["doubleleftarrow","doublerightarrow"],1.75,560],xrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],xleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],xhookleftarrow:[["leftarrow","righthook"],1.08,522],xhookrightarrow:[["lefthook","rightarrow"],1.08,522],overlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],underlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],overgroup:[["leftgroup","rightgroup"],.888,342],undergroup:[["leftgroupunder","rightgroupunder"],.888,342],xmapsto:[["leftmapsto","rightarrow"],1.5,522],xtofrom:[["leftToFrom","rightToFrom"],1.75,528],xrightleftarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],xrightequilibrium:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],xleftequilibrium:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716]},vp=function(e){return e.type==="ordgroup"?e.body.length:1},kp=function(e,t){function n(){var r=4e5,i=e.label.slice(1);if(we.contains(["widehat","widecheck","widetilde","utilde"],i)){var l=e,h=vp(l.base),d,p,c;if(h>5)i==="widehat"||i==="widecheck"?(d=420,r=2364,c=.42,p=i+"4"):(d=312,r=2340,c=.34,p="tilde4");else{var m=[1,1,2,2,3,3][h];i==="widehat"||i==="widecheck"?(r=[0,1062,2364,2364,2364][m],d=[0,239,300,360,420][m],c=[0,.24,.3,.3,.36,.42][m],p=i+m):(r=[0,600,1033,2339,2340][m],d=[0,260,286,306,312][m],c=[0,.26,.286,.3,.306,.34][m],p="tilde"+m)}var g=new ts(p),b=new On([g],{width:"100%",height:se(c),viewBox:"0 0 "+r+" "+d,preserveAspectRatio:"none"});return{span:P.makeSvgSpan([],[b],t),minWidth:0,height:c}}else{var x=[],T=bp[i],[y,D,R]=T,F=R/1e3,q=y.length,j,N;if(q===1){var ne=T[3];j=["hide-tail"],N=[ne]}else if(q===2)j=["halfarrow-left","halfarrow-right"],N=["xMinYMin","xMaxYMin"];else if(q===3)j=["brace-left","brace-center","brace-right"],N=["xMinYMin","xMidYMin","xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    `+q+" children.");for(var re=0;re<q;re++){var L=new ts(y[re]),ee=new On([L],{width:"400em",height:se(F),viewBox:"0 0 "+r+" "+R,preserveAspectRatio:N[re]+" slice"}),ie=P.makeSvgSpan([j[re]],[ee],t);if(q===1)return{span:ie,minWidth:D,height:F};ie.style.height=se(F),x.push(ie)}return{span:P.makeSpan(["stretchy"],x,t),minWidth:D,height:F}}}var{span:s,minWidth:a,height:o}=n();return s.height=o,s.style.height=se(o),a>0&&(s.style.minWidth=se(a)),s},xp=function(e,t,n,s,a){var o,r=e.height+e.depth+n+s;if(/fbox|color|angl/.test(t)){if(o=P.makeSpan(["stretchy",t],[],a),t==="fbox"){var i=a.color&&a.getColor();i&&(o.style.borderColor=i)}}else{var l=[];/^[bx]cancel$/.test(t)&&l.push(new ui({x1:"0",y1:"0",x2:"100%",y2:"100%","stroke-width":"0.046em"})),/^x?cancel$/.test(t)&&l.push(new ui({x1:"0",y1:"100%",x2:"100%",y2:"0","stroke-width":"0.046em"}));var h=new On(l,{width:"100%",height:se(r)});o=P.makeSvgSpan([],[h],a)}return o.height=r,o.style.height=se(r),o},Ln={encloseSpan:xp,mathMLnode:yp,svgSpan:kp};function Me(e,t){if(!e||e.type!==t)throw new Error("Expected node of type "+t+", but got "+(e?"node of type "+e.type:String(e)));return e}function Ai(e){var t=Oo(e);if(!t)throw new Error("Expected node of symbol group type, but got "+(e?"node of type "+e.type:String(e)));return t}function Oo(e){return e&&(e.type==="atom"||Q0.hasOwnProperty(e.type))?e:null}var Ci=(e,t)=>{var n,s,a;e&&e.type==="supsub"?(s=Me(e.base,"accent"),n=s.base,e.base=n,a=Y0(Pe(e,t)),e.base=s):(s=Me(e,"accent"),n=s.base);var o=Pe(n,t.havingCrampedStyle()),r=s.isShifty&&we.isCharacterBox(n),i=0;if(r){var l=we.getBaseElem(n),h=Pe(l,t.havingCrampedStyle());i=Hh(h).skew}var d=s.label==="\\c",p=d?o.height+o.depth:Math.min(o.height,t.fontMetrics().xHeight),c;if(s.isStretchy)c=Ln.svgSpan(s,t),c=P.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:o},{type:"elem",elem:c,wrapperClasses:["svg-align"],wrapperStyle:i>0?{width:"calc(100% - "+se(2*i)+")",marginLeft:se(2*i)}:void 0}]},t);else{var m,g;s.label==="\\vec"?(m=P.staticSvg("vec",t),g=P.svgData.vec[1]):(m=P.makeOrd({mode:s.mode,text:s.label},t,"textord"),m=Hh(m),m.italic=0,g=m.width,d&&(p+=m.depth)),c=P.makeSpan(["accent-body"],[m]);var b=s.label==="\\textcircled";b&&(c.classes.push("accent-full"),p=o.height);var x=i;b||(x-=g/2),c.style.left=se(x),s.label==="\\textcircled"&&(c.style.top=".2em"),c=P.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:o},{type:"kern",size:-p},{type:"elem",elem:c}]},t)}var T=P.makeSpan(["mord","accent"],[c],t);return a?(a.children[0]=T,a.height=Math.max(T.height,a.height),a.classes[0]="mord",a):T},Lc=(e,t)=>{var n=e.isStretchy?Ln.mathMLnode(e.label):new J.MathNode("mo",[Zt(e.label,e.mode)]),s=new J.MathNode("mover",[We(e.base,t),n]);return s.setAttribute("accent","true"),s},$p=new RegExp(["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring"].map(e=>"\\"+e).join("|"));le({type:"accent",names:["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring","\\widecheck","\\widehat","\\widetilde","\\overrightarrow","\\overleftarrow","\\Overrightarrow","\\overleftrightarrow","\\overgroup","\\overlinesegment","\\overleftharpoon","\\overrightharpoon"],props:{numArgs:1},handler:(e,t)=>{var n=qo(t[0]),s=!$p.test(e.funcName),a=!s||e.funcName==="\\widehat"||e.funcName==="\\widetilde"||e.funcName==="\\widecheck";return{type:"accent",mode:e.parser.mode,label:e.funcName,isStretchy:s,isShifty:a,base:n}},htmlBuilder:Ci,mathmlBuilder:Lc});le({type:"accent",names:["\\'","\\`","\\^","\\~","\\=","\\u","\\.",'\\"',"\\c","\\r","\\H","\\v","\\textcircled"],props:{numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["primitive"]},handler:(e,t)=>{var n=t[0],s=e.parser.mode;return s==="math"&&(e.parser.settings.reportNonstrict("mathVsTextAccents","LaTeX's accent "+e.funcName+" works only in text mode"),s="text"),{type:"accent",mode:s,label:e.funcName,isStretchy:!1,isShifty:!0,base:n}},htmlBuilder:Ci,mathmlBuilder:Lc});le({type:"accentUnder",names:["\\underleftarrow","\\underrightarrow","\\underleftrightarrow","\\undergroup","\\underlinesegment","\\utilde"],props:{numArgs:1},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0];return{type:"accentUnder",mode:n.mode,label:s,base:a}},htmlBuilder:(e,t)=>{var n=Pe(e.base,t),s=Ln.svgSpan(e,t),a=e.label==="\\utilde"?.12:0,o=P.makeVList({positionType:"top",positionData:n.height,children:[{type:"elem",elem:s,wrapperClasses:["svg-align"]},{type:"kern",size:a},{type:"elem",elem:n}]},t);return P.makeSpan(["mord","accentunder"],[o],t)},mathmlBuilder:(e,t)=>{var n=Ln.mathMLnode(e.label),s=new J.MathNode("munder",[We(e.base,t),n]);return s.setAttribute("accentunder","true"),s}});var To=e=>{var t=new J.MathNode("mpadded",e?[e]:[]);return t.setAttribute("width","+0.6em"),t.setAttribute("lspace","0.3em"),t};le({type:"xArrow",names:["\\xleftarrow","\\xrightarrow","\\xLeftarrow","\\xRightarrow","\\xleftrightarrow","\\xLeftrightarrow","\\xhookleftarrow","\\xhookrightarrow","\\xmapsto","\\xrightharpoondown","\\xrightharpoonup","\\xleftharpoondown","\\xleftharpoonup","\\xrightleftharpoons","\\xleftrightharpoons","\\xlongequal","\\xtwoheadrightarrow","\\xtwoheadleftarrow","\\xtofrom","\\xrightleftarrows","\\xrightequilibrium","\\xleftequilibrium","\\\\cdrightarrow","\\\\cdleftarrow","\\\\cdlongequal"],props:{numArgs:1,numOptionalArgs:1},handler(e,t,n){var{parser:s,funcName:a}=e;return{type:"xArrow",mode:s.mode,label:a,body:t[0],below:n[0]}},htmlBuilder(e,t){var n=t.style,s=t.havingStyle(n.sup()),a=P.wrapFragment(Pe(e.body,s,t),t),o=e.label.slice(0,2)==="\\x"?"x":"cd";a.classes.push(o+"-arrow-pad");var r;e.below&&(s=t.havingStyle(n.sub()),r=P.wrapFragment(Pe(e.below,s,t),t),r.classes.push(o+"-arrow-pad"));var i=Ln.svgSpan(e,t),l=-t.fontMetrics().axisHeight+.5*i.height,h=-t.fontMetrics().axisHeight-.5*i.height-.111;(a.depth>.25||e.label==="\\xleftequilibrium")&&(h-=a.depth);var d;if(r){var p=-t.fontMetrics().axisHeight+r.height+.5*i.height+.111;d=P.makeVList({positionType:"individualShift",children:[{type:"elem",elem:a,shift:h},{type:"elem",elem:i,shift:l},{type:"elem",elem:r,shift:p}]},t)}else d=P.makeVList({positionType:"individualShift",children:[{type:"elem",elem:a,shift:h},{type:"elem",elem:i,shift:l}]},t);return d.children[0].children[0].children[1].classes.push("svg-align"),P.makeSpan(["mrel","x-arrow"],[d],t)},mathmlBuilder(e,t){var n=Ln.mathMLnode(e.label);n.setAttribute("minsize",e.label.charAt(0)==="x"?"1.75em":"3.0em");var s;if(e.body){var a=To(We(e.body,t));if(e.below){var o=To(We(e.below,t));s=new J.MathNode("munderover",[n,o,a])}else s=new J.MathNode("mover",[n,a])}else if(e.below){var r=To(We(e.below,t));s=new J.MathNode("munder",[n,r])}else s=To(),s=new J.MathNode("mover",[n,s]);return s}});var Tp=P.makeSpan;function Bc(e,t){var n=pt(e.body,t,!0);return Tp([e.mclass],n,t)}function Nc(e,t){var n,s=Pt(e.body,t);return e.mclass==="minner"?n=new J.MathNode("mpadded",s):e.mclass==="mord"?e.isCharacterBox?(n=s[0],n.type="mi"):n=new J.MathNode("mi",s):(e.isCharacterBox?(n=s[0],n.type="mo"):n=new J.MathNode("mo",s),e.mclass==="mbin"?(n.attributes.lspace="0.22em",n.attributes.rspace="0.22em"):e.mclass==="mpunct"?(n.attributes.lspace="0em",n.attributes.rspace="0.17em"):e.mclass==="mopen"||e.mclass==="mclose"?(n.attributes.lspace="0em",n.attributes.rspace="0em"):e.mclass==="minner"&&(n.attributes.lspace="0.0556em",n.attributes.width="+0.1111em")),n}le({type:"mclass",names:["\\mathord","\\mathbin","\\mathrel","\\mathopen","\\mathclose","\\mathpunct","\\mathinner"],props:{numArgs:1,primitive:!0},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];return{type:"mclass",mode:n.mode,mclass:"m"+s.slice(5),body:ot(a),isCharacterBox:we.isCharacterBox(a)}},htmlBuilder:Bc,mathmlBuilder:Nc});var Ro=e=>{var t=e.type==="ordgroup"&&e.body.length?e.body[0]:e;return t.type==="atom"&&(t.family==="bin"||t.family==="rel")?"m"+t.family:"mord"};le({type:"mclass",names:["\\@binrel"],props:{numArgs:2},handler(e,t){var{parser:n}=e;return{type:"mclass",mode:n.mode,mclass:Ro(t[0]),body:ot(t[1]),isCharacterBox:we.isCharacterBox(t[1])}}});le({type:"mclass",names:["\\stackrel","\\overset","\\underset"],props:{numArgs:2},handler(e,t){var{parser:n,funcName:s}=e,a=t[1],o=t[0],r;s!=="\\stackrel"?r=Ro(a):r="mrel";var i={type:"op",mode:a.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:s!=="\\stackrel",body:ot(a)},l={type:"supsub",mode:o.mode,base:i,sup:s==="\\underset"?null:o,sub:s==="\\underset"?o:null};return{type:"mclass",mode:n.mode,mclass:r,body:[l],isCharacterBox:we.isCharacterBox(l)}},htmlBuilder:Bc,mathmlBuilder:Nc});le({type:"pmb",names:["\\pmb"],props:{numArgs:1,allowedInText:!0},handler(e,t){var{parser:n}=e;return{type:"pmb",mode:n.mode,mclass:Ro(t[0]),body:ot(t[0])}},htmlBuilder(e,t){var n=pt(e.body,t,!0),s=P.makeSpan([e.mclass],n,t);return s.style.textShadow="0.02em 0.01em 0.04px",s},mathmlBuilder(e,t){var n=Pt(e.body,t),s=new J.MathNode("mstyle",n);return s.setAttribute("style","text-shadow: 0.02em 0.01em 0.04px"),s}});var Sp={">":"\\\\cdrightarrow","<":"\\\\cdleftarrow","=":"\\\\cdlongequal",A:"\\uparrow",V:"\\downarrow","|":"\\Vert",".":"no arrow"},Kh=()=>({type:"styling",body:[],mode:"math",style:"display"}),Jh=e=>e.type==="textord"&&e.text==="@",Ap=(e,t)=>(e.type==="mathord"||e.type==="atom")&&e.text===t;function Cp(e,t,n){var s=Sp[e];switch(s){case"\\\\cdrightarrow":case"\\\\cdleftarrow":return n.callFunction(s,[t[0]],[t[1]]);case"\\uparrow":case"\\downarrow":{var a=n.callFunction("\\\\cdleft",[t[0]],[]),o={type:"atom",text:s,mode:"math",family:"rel"},r=n.callFunction("\\Big",[o],[]),i=n.callFunction("\\\\cdright",[t[1]],[]),l={type:"ordgroup",mode:"math",body:[a,r,i]};return n.callFunction("\\\\cdparent",[l],[])}case"\\\\cdlongequal":return n.callFunction("\\\\cdlongequal",[],[]);case"\\Vert":{var h={type:"textord",text:"\\Vert",mode:"math"};return n.callFunction("\\Big",[h],[])}default:return{type:"textord",text:" ",mode:"math"}}}function Ep(e){var t=[];for(e.gullet.beginGroup(),e.gullet.macros.set("\\cr","\\\\\\relax"),e.gullet.beginGroup();;){t.push(e.parseExpression(!1,"\\\\")),e.gullet.endGroup(),e.gullet.beginGroup();var n=e.fetch().text;if(n==="&"||n==="\\\\")e.consume();else if(n==="\\end"){t[t.length-1].length===0&&t.pop();break}else throw new X("Expected \\\\ or \\cr or \\end",e.nextToken)}for(var s=[],a=[s],o=0;o<t.length;o++){for(var r=t[o],i=Kh(),l=0;l<r.length;l++)if(!Jh(r[l]))i.body.push(r[l]);else{s.push(i),l+=1;var h=Ai(r[l]).text,d=new Array(2);if(d[0]={type:"ordgroup",mode:"math",body:[]},d[1]={type:"ordgroup",mode:"math",body:[]},!("=|.".indexOf(h)>-1))if("<>AV".indexOf(h)>-1)for(var p=0;p<2;p++){for(var c=!0,m=l+1;m<r.length;m++){if(Ap(r[m],h)){c=!1,l=m;break}if(Jh(r[m]))throw new X("Missing a "+h+" character to complete a CD arrow.",r[m]);d[p].body.push(r[m])}if(c)throw new X("Missing a "+h+" character to complete a CD arrow.",r[l])}else throw new X('Expected one of "<>AV=|." after @',r[l]);var g=Cp(h,d,e),b={type:"styling",body:[g],mode:"math",style:"display"};s.push(b),i=Kh()}o%2===0?s.push(i):s.shift(),s=[],a.push(s)}e.gullet.endGroup(),e.gullet.endGroup();var x=new Array(a[0].length).fill({type:"align",align:"c",pregap:.25,postgap:.25});return{type:"array",mode:"math",body:a,arraystretch:1,addJot:!0,rowGaps:[null],cols:x,colSeparationType:"CD",hLinesBeforeRow:new Array(a.length+1).fill([])}}le({type:"cdlabel",names:["\\\\cdleft","\\\\cdright"],props:{numArgs:1},handler(e,t){var{parser:n,funcName:s}=e;return{type:"cdlabel",mode:n.mode,side:s.slice(4),label:t[0]}},htmlBuilder(e,t){var n=t.havingStyle(t.style.sup()),s=P.wrapFragment(Pe(e.label,n,t),t);return s.classes.push("cd-label-"+e.side),s.style.bottom=se(.8-s.depth),s.height=0,s.depth=0,s},mathmlBuilder(e,t){var n=new J.MathNode("mrow",[We(e.label,t)]);return n=new J.MathNode("mpadded",[n]),n.setAttribute("width","0"),e.side==="left"&&n.setAttribute("lspace","-1width"),n.setAttribute("voffset","0.7em"),n=new J.MathNode("mstyle",[n]),n.setAttribute("displaystyle","false"),n.setAttribute("scriptlevel","1"),n}});le({type:"cdlabelparent",names:["\\\\cdparent"],props:{numArgs:1},handler(e,t){var{parser:n}=e;return{type:"cdlabelparent",mode:n.mode,fragment:t[0]}},htmlBuilder(e,t){var n=P.wrapFragment(Pe(e.fragment,t),t);return n.classes.push("cd-vert-arrow"),n},mathmlBuilder(e,t){return new J.MathNode("mrow",[We(e.fragment,t)])}});le({type:"textord",names:["\\@char"],props:{numArgs:1,allowedInText:!0},handler(e,t){for(var{parser:n}=e,s=Me(t[0],"ordgroup"),a=s.body,o="",r=0;r<a.length;r++){var i=Me(a[r],"textord");o+=i.text}var l=parseInt(o),h;if(isNaN(l))throw new X("\\@char has non-numeric argument "+o);if(l<0||l>=1114111)throw new X("\\@char with invalid code point "+o);return l<=65535?h=String.fromCharCode(l):(l-=65536,h=String.fromCharCode((l>>10)+55296,(l&1023)+56320)),{type:"textord",mode:n.mode,text:h}}});var Fc=(e,t)=>{var n=pt(e.body,t.withColor(e.color),!1);return P.makeFragment(n)},zc=(e,t)=>{var n=Pt(e.body,t.withColor(e.color)),s=new J.MathNode("mstyle",n);return s.setAttribute("mathcolor",e.color),s};le({type:"color",names:["\\textcolor"],props:{numArgs:2,allowedInText:!0,argTypes:["color","original"]},handler(e,t){var{parser:n}=e,s=Me(t[0],"color-token").color,a=t[1];return{type:"color",mode:n.mode,color:s,body:ot(a)}},htmlBuilder:Fc,mathmlBuilder:zc});le({type:"color",names:["\\color"],props:{numArgs:1,allowedInText:!0,argTypes:["color"]},handler(e,t){var{parser:n,breakOnTokenText:s}=e,a=Me(t[0],"color-token").color;n.gullet.macros.set("\\current@color",a);var o=n.parseExpression(!0,s);return{type:"color",mode:n.mode,color:a,body:o}},htmlBuilder:Fc,mathmlBuilder:zc});le({type:"cr",names:["\\\\"],props:{numArgs:0,numOptionalArgs:0,allowedInText:!0},handler(e,t,n){var{parser:s}=e,a=s.gullet.future().text==="["?s.parseSizeGroup(!0):null,o=!s.settings.displayMode||!s.settings.useStrictBehavior("newLineInDisplayMode","In LaTeX, \\\\ or \\newline does nothing in display mode");return{type:"cr",mode:s.mode,newLine:o,size:a&&Me(a,"size").value}},htmlBuilder(e,t){var n=P.makeSpan(["mspace"],[],t);return e.newLine&&(n.classes.push("newline"),e.size&&(n.style.marginTop=se(Je(e.size,t)))),n},mathmlBuilder(e,t){var n=new J.MathNode("mspace");return e.newLine&&(n.setAttribute("linebreak","newline"),e.size&&n.setAttribute("height",se(Je(e.size,t)))),n}});var gi={"\\global":"\\global","\\long":"\\\\globallong","\\\\globallong":"\\\\globallong","\\def":"\\gdef","\\gdef":"\\gdef","\\edef":"\\xdef","\\xdef":"\\xdef","\\let":"\\\\globallet","\\futurelet":"\\\\globalfuture"},Wc=e=>{var t=e.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(t))throw new X("Expected a control sequence",e);return t},Mp=e=>{var t=e.gullet.popToken();return t.text==="="&&(t=e.gullet.popToken(),t.text===" "&&(t=e.gullet.popToken())),t},Hc=(e,t,n,s)=>{var a=e.gullet.macros.get(n.text);a==null&&(n.noexpand=!0,a={tokens:[n],numArgs:0,unexpandable:!e.gullet.isExpandable(n.text)}),e.gullet.macros.set(t,a,s)};le({type:"internal",names:["\\global","\\long","\\\\globallong"],props:{numArgs:0,allowedInText:!0},handler(e){var{parser:t,funcName:n}=e;t.consumeSpaces();var s=t.fetch();if(gi[s.text])return(n==="\\global"||n==="\\\\globallong")&&(s.text=gi[s.text]),Me(t.parseFunction(),"internal");throw new X("Invalid token after macro prefix",s)}});le({type:"internal",names:["\\def","\\gdef","\\edef","\\xdef"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:n}=e,s=t.gullet.popToken(),a=s.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(a))throw new X("Expected a control sequence",s);for(var o=0,r,i=[[]];t.gullet.future().text!=="{";)if(s=t.gullet.popToken(),s.text==="#"){if(t.gullet.future().text==="{"){r=t.gullet.future(),i[o].push("{");break}if(s=t.gullet.popToken(),!/^[1-9]$/.test(s.text))throw new X('Invalid argument number "'+s.text+'"');if(parseInt(s.text)!==o+1)throw new X('Argument number "'+s.text+'" out of order');o++,i.push([])}else{if(s.text==="EOF")throw new X("Expected a macro definition");i[o].push(s.text)}var{tokens:l}=t.gullet.consumeArg();return r&&l.unshift(r),(n==="\\edef"||n==="\\xdef")&&(l=t.gullet.expandTokens(l),l.reverse()),t.gullet.macros.set(a,{tokens:l,numArgs:o,delimiters:i},n===gi[n]),{type:"internal",mode:t.mode}}});le({type:"internal",names:["\\let","\\\\globallet"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:n}=e,s=Wc(t.gullet.popToken());t.gullet.consumeSpaces();var a=Mp(t);return Hc(t,s,a,n==="\\\\globallet"),{type:"internal",mode:t.mode}}});le({type:"internal",names:["\\futurelet","\\\\globalfuture"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:n}=e,s=Wc(t.gullet.popToken()),a=t.gullet.popToken(),o=t.gullet.popToken();return Hc(t,s,o,n==="\\\\globalfuture"),t.gullet.pushToken(o),t.gullet.pushToken(a),{type:"internal",mode:t.mode}}});var $a=function(e,t,n){var s=Ye.math[e]&&Ye.math[e].replace,a=ki(s||e,t,n);if(!a)throw new Error("Unsupported symbol "+e+" and font size "+t+".");return a},Ei=function(e,t,n,s){var a=n.havingBaseStyle(t),o=P.makeSpan(s.concat(a.sizingClasses(n)),[e],n),r=a.sizeMultiplier/n.sizeMultiplier;return o.height*=r,o.depth*=r,o.maxFontSize=a.sizeMultiplier,o},Yc=function(e,t,n){var s=t.havingBaseStyle(n),a=(1-t.sizeMultiplier/s.sizeMultiplier)*t.fontMetrics().axisHeight;e.classes.push("delimcenter"),e.style.top=se(a),e.height-=a,e.depth+=a},Ip=function(e,t,n,s,a,o){var r=P.makeSymbol(e,"Main-Regular",a,s),i=Ei(r,t,s,o);return n&&Yc(i,s,t),i},jp=function(e,t,n,s){return P.makeSymbol(e,"Size"+t+"-Regular",n,s)},Gc=function(e,t,n,s,a,o){var r=jp(e,t,a,s),i=Ei(P.makeSpan(["delimsizing","size"+t],[r],s),ve.TEXT,s,o);return n&&Yc(i,s,ve.TEXT),i},ti=function(e,t,n){var s;t==="Size1-Regular"?s="delim-size1":s="delim-size4";var a=P.makeSpan(["delimsizinginner",s],[P.makeSpan([],[P.makeSymbol(e,t,n)])]);return{type:"elem",elem:a}},ni=function(e,t,n){var s=mn["Size4-Regular"][e.charCodeAt(0)]?mn["Size4-Regular"][e.charCodeAt(0)][4]:mn["Size1-Regular"][e.charCodeAt(0)][4],a=new ts("inner",O0(e,Math.round(1e3*t))),o=new On([a],{width:se(s),height:se(t),style:"width:"+se(s),viewBox:"0 0 "+1e3*s+" "+Math.round(1e3*t),preserveAspectRatio:"xMinYMin"}),r=P.makeSvgSpan([],[o],n);return r.height=t,r.style.height=se(t),r.style.width=se(s),{type:"elem",elem:r}},wi=.008,So={type:"kern",size:-1*wi},Dp=["|","\\lvert","\\rvert","\\vert"],qp=["\\|","\\lVert","\\rVert","\\Vert"],Qc=function(e,t,n,s,a,o){var r,i,l,h,d="",p=0;r=l=h=e,i=null;var c="Size1-Regular";e==="\\uparrow"?l=h="\u23D0":e==="\\Uparrow"?l=h="\u2016":e==="\\downarrow"?r=l="\u23D0":e==="\\Downarrow"?r=l="\u2016":e==="\\updownarrow"?(r="\\uparrow",l="\u23D0",h="\\downarrow"):e==="\\Updownarrow"?(r="\\Uparrow",l="\u2016",h="\\Downarrow"):we.contains(Dp,e)?(l="\u2223",d="vert",p=333):we.contains(qp,e)?(l="\u2225",d="doublevert",p=556):e==="["||e==="\\lbrack"?(r="\u23A1",l="\u23A2",h="\u23A3",c="Size4-Regular",d="lbrack",p=667):e==="]"||e==="\\rbrack"?(r="\u23A4",l="\u23A5",h="\u23A6",c="Size4-Regular",d="rbrack",p=667):e==="\\lfloor"||e==="\u230A"?(l=r="\u23A2",h="\u23A3",c="Size4-Regular",d="lfloor",p=667):e==="\\lceil"||e==="\u2308"?(r="\u23A1",l=h="\u23A2",c="Size4-Regular",d="lceil",p=667):e==="\\rfloor"||e==="\u230B"?(l=r="\u23A5",h="\u23A6",c="Size4-Regular",d="rfloor",p=667):e==="\\rceil"||e==="\u2309"?(r="\u23A4",l=h="\u23A5",c="Size4-Regular",d="rceil",p=667):e==="("||e==="\\lparen"?(r="\u239B",l="\u239C",h="\u239D",c="Size4-Regular",d="lparen",p=875):e===")"||e==="\\rparen"?(r="\u239E",l="\u239F",h="\u23A0",c="Size4-Regular",d="rparen",p=875):e==="\\{"||e==="\\lbrace"?(r="\u23A7",i="\u23A8",h="\u23A9",l="\u23AA",c="Size4-Regular"):e==="\\}"||e==="\\rbrace"?(r="\u23AB",i="\u23AC",h="\u23AD",l="\u23AA",c="Size4-Regular"):e==="\\lgroup"||e==="\u27EE"?(r="\u23A7",h="\u23A9",l="\u23AA",c="Size4-Regular"):e==="\\rgroup"||e==="\u27EF"?(r="\u23AB",h="\u23AD",l="\u23AA",c="Size4-Regular"):e==="\\lmoustache"||e==="\u23B0"?(r="\u23A7",h="\u23AD",l="\u23AA",c="Size4-Regular"):(e==="\\rmoustache"||e==="\u23B1")&&(r="\u23AB",h="\u23A9",l="\u23AA",c="Size4-Regular");var m=$a(r,c,a),g=m.height+m.depth,b=$a(l,c,a),x=b.height+b.depth,T=$a(h,c,a),y=T.height+T.depth,D=0,R=1;if(i!==null){var F=$a(i,c,a);D=F.height+F.depth,R=2}var q=g+y+D,j=Math.max(0,Math.ceil((t-q)/(R*x))),N=q+j*R*x,ne=s.fontMetrics().axisHeight;n&&(ne*=s.sizeMultiplier);var re=N/2-ne,L=[];if(d.length>0){var ee=N-g-y,ie=Math.round(N*1e3),Ie=R0(d,Math.round(ee*1e3)),De=new ts(d,Ie),Ae=(p/1e3).toFixed(3)+"em",Ee=(ie/1e3).toFixed(3)+"em",yt=new On([De],{width:Ae,height:Ee,viewBox:"0 0 "+p+" "+ie}),He=P.makeSvgSpan([],[yt],s);He.height=ie/1e3,He.style.width=Ae,He.style.height=Ee,L.push({type:"elem",elem:He})}else{if(L.push(ti(h,c,a)),L.push(So),i===null){var Ot=N-g-y+2*wi;L.push(ni(l,Ot,s))}else{var nt=(N-g-y-D)/2+2*wi;L.push(ni(l,nt,s)),L.push(So),L.push(ti(i,c,a)),L.push(So),L.push(ni(l,nt,s))}L.push(So),L.push(ti(r,c,a))}var Hn=s.havingBaseStyle(ve.TEXT),rt=P.makeVList({positionType:"bottom",positionData:re,children:L},Hn);return Ei(P.makeSpan(["delimsizing","mult"],[rt],Hn),ve.TEXT,s,o)},si=80,ai=.08,oi=function(e,t,n,s,a){var o=P0(e,s,n),r=new ts(e,o),i=new On([r],{width:"400em",height:se(t),viewBox:"0 0 400000 "+n,preserveAspectRatio:"xMinYMin slice"});return P.makeSvgSpan(["hide-tail"],[i],a)},_p=function(e,t){var n=t.havingBaseSizing(),s=Jc("\\surd",e*n.sizeMultiplier,Kc,n),a=n.sizeMultiplier,o=Math.max(0,t.minRuleThickness-t.fontMetrics().sqrtRuleThickness),r,i=0,l=0,h=0,d;return s.type==="small"?(h=1e3+1e3*o+si,e<1?a=1:e<1.4&&(a=.7),i=(1+o+ai)/a,l=(1+o)/a,r=oi("sqrtMain",i,h,o,t),r.style.minWidth="0.853em",d=.833/a):s.type==="large"?(h=(1e3+si)*Ta[s.size],l=(Ta[s.size]+o)/a,i=(Ta[s.size]+o+ai)/a,r=oi("sqrtSize"+s.size,i,h,o,t),r.style.minWidth="1.02em",d=1/a):(i=e+o+ai,l=e+o,h=Math.floor(1e3*e+o)+si,r=oi("sqrtTall",i,h,o,t),r.style.minWidth="0.742em",d=1.056),r.height=l,r.style.height=se(i),{span:r,advanceWidth:d,ruleWidth:(t.fontMetrics().sqrtRuleThickness+o)*a}},Uc=["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230A","\u230B","\\lceil","\\rceil","\u2308","\u2309","\\surd"],Pp=["\\uparrow","\\downarrow","\\updownarrow","\\Uparrow","\\Downarrow","\\Updownarrow","|","\\|","\\vert","\\Vert","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27EE","\u27EF","\\lmoustache","\\rmoustache","\u23B0","\u23B1"],Vc=["<",">","\\langle","\\rangle","/","\\backslash","\\lt","\\gt"],Ta=[0,1.2,1.8,2.4,3],Op=function(e,t,n,s,a){if(e==="<"||e==="\\lt"||e==="\u27E8"?e="\\langle":(e===">"||e==="\\gt"||e==="\u27E9")&&(e="\\rangle"),we.contains(Uc,e)||we.contains(Vc,e))return Gc(e,t,!1,n,s,a);if(we.contains(Pp,e))return Qc(e,Ta[t],!1,n,s,a);throw new X("Illegal delimiter: '"+e+"'")},Rp=[{type:"small",style:ve.SCRIPTSCRIPT},{type:"small",style:ve.SCRIPT},{type:"small",style:ve.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4}],Lp=[{type:"small",style:ve.SCRIPTSCRIPT},{type:"small",style:ve.SCRIPT},{type:"small",style:ve.TEXT},{type:"stack"}],Kc=[{type:"small",style:ve.SCRIPTSCRIPT},{type:"small",style:ve.SCRIPT},{type:"small",style:ve.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4},{type:"stack"}],Bp=function(e){if(e.type==="small")return"Main-Regular";if(e.type==="large")return"Size"+e.size+"-Regular";if(e.type==="stack")return"Size4-Regular";throw new Error("Add support for delim type '"+e.type+"' here.")},Jc=function(e,t,n,s){for(var a=Math.min(2,3-s.style.size),o=a;o<n.length&&n[o].type!=="stack";o++){var r=$a(e,Bp(n[o]),"math"),i=r.height+r.depth;if(n[o].type==="small"){var l=s.havingBaseStyle(n[o].style);i*=l.sizeMultiplier}if(i>t)return n[o]}return n[n.length-1]},Xc=function(e,t,n,s,a,o){e==="<"||e==="\\lt"||e==="\u27E8"?e="\\langle":(e===">"||e==="\\gt"||e==="\u27E9")&&(e="\\rangle");var r;we.contains(Vc,e)?r=Rp:we.contains(Uc,e)?r=Kc:r=Lp;var i=Jc(e,t,r,s);return i.type==="small"?Ip(e,i.style,n,s,a,o):i.type==="large"?Gc(e,i.size,n,s,a,o):Qc(e,t,n,s,a,o)},Np=function(e,t,n,s,a,o){var r=s.fontMetrics().axisHeight*s.sizeMultiplier,i=901,l=5/s.fontMetrics().ptPerEm,h=Math.max(t-r,n+r),d=Math.max(h/500*i,2*h-l);return Xc(e,d,!0,s,a,o)},Pn={sqrtImage:_p,sizedDelim:Op,sizeToMaxHeight:Ta,customSizedDelim:Xc,leftRightDelim:Np},Xh={"\\bigl":{mclass:"mopen",size:1},"\\Bigl":{mclass:"mopen",size:2},"\\biggl":{mclass:"mopen",size:3},"\\Biggl":{mclass:"mopen",size:4},"\\bigr":{mclass:"mclose",size:1},"\\Bigr":{mclass:"mclose",size:2},"\\biggr":{mclass:"mclose",size:3},"\\Biggr":{mclass:"mclose",size:4},"\\bigm":{mclass:"mrel",size:1},"\\Bigm":{mclass:"mrel",size:2},"\\biggm":{mclass:"mrel",size:3},"\\Biggm":{mclass:"mrel",size:4},"\\big":{mclass:"mord",size:1},"\\Big":{mclass:"mord",size:2},"\\bigg":{mclass:"mord",size:3},"\\Bigg":{mclass:"mord",size:4}},Fp=["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230A","\u230B","\\lceil","\\rceil","\u2308","\u2309","<",">","\\langle","\u27E8","\\rangle","\u27E9","\\lt","\\gt","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27EE","\u27EF","\\lmoustache","\\rmoustache","\u23B0","\u23B1","/","\\backslash","|","\\vert","\\|","\\Vert","\\uparrow","\\Uparrow","\\downarrow","\\Downarrow","\\updownarrow","\\Updownarrow","."];function Lo(e,t){var n=Oo(e);if(n&&we.contains(Fp,n.text))return n;throw n?new X("Invalid delimiter '"+n.text+"' after '"+t.funcName+"'",e):new X("Invalid delimiter type '"+e.type+"'",e)}le({type:"delimsizing",names:["\\bigl","\\Bigl","\\biggl","\\Biggl","\\bigr","\\Bigr","\\biggr","\\Biggr","\\bigm","\\Bigm","\\biggm","\\Biggm","\\big","\\Big","\\bigg","\\Bigg"],props:{numArgs:1,argTypes:["primitive"]},handler:(e,t)=>{var n=Lo(t[0],e);return{type:"delimsizing",mode:e.parser.mode,size:Xh[e.funcName].size,mclass:Xh[e.funcName].mclass,delim:n.text}},htmlBuilder:(e,t)=>e.delim==="."?P.makeSpan([e.mclass]):Pn.sizedDelim(e.delim,e.size,t,e.mode,[e.mclass]),mathmlBuilder:e=>{var t=[];e.delim!=="."&&t.push(Zt(e.delim,e.mode));var n=new J.MathNode("mo",t);e.mclass==="mopen"||e.mclass==="mclose"?n.setAttribute("fence","true"):n.setAttribute("fence","false"),n.setAttribute("stretchy","true");var s=se(Pn.sizeToMaxHeight[e.size]);return n.setAttribute("minsize",s),n.setAttribute("maxsize",s),n}});function Zh(e){if(!e.body)throw new Error("Bug: The leftright ParseNode wasn't fully parsed.")}le({type:"leftright-right",names:["\\right"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var n=e.parser.gullet.macros.get("\\current@color");if(n&&typeof n!="string")throw new X("\\current@color set to non-string in \\right");return{type:"leftright-right",mode:e.parser.mode,delim:Lo(t[0],e).text,color:n}}});le({type:"leftright",names:["\\left"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var n=Lo(t[0],e),s=e.parser;++s.leftrightDepth;var a=s.parseExpression(!1);--s.leftrightDepth,s.expect("\\right",!1);var o=Me(s.parseFunction(),"leftright-right");return{type:"leftright",mode:s.mode,body:a,left:n.text,right:o.delim,rightColor:o.color}},htmlBuilder:(e,t)=>{Zh(e);for(var n=pt(e.body,t,!0,["mopen","mclose"]),s=0,a=0,o=!1,r=0;r<n.length;r++)n[r].isMiddle?o=!0:(s=Math.max(n[r].height,s),a=Math.max(n[r].depth,a));s*=t.sizeMultiplier,a*=t.sizeMultiplier;var i;if(e.left==="."?i=Aa(t,["mopen"]):i=Pn.leftRightDelim(e.left,s,a,t,e.mode,["mopen"]),n.unshift(i),o)for(var l=1;l<n.length;l++){var h=n[l],d=h.isMiddle;d&&(n[l]=Pn.leftRightDelim(d.delim,s,a,d.options,e.mode,[]))}var p;if(e.right===".")p=Aa(t,["mclose"]);else{var c=e.rightColor?t.withColor(e.rightColor):t;p=Pn.leftRightDelim(e.right,s,a,c,e.mode,["mclose"])}return n.push(p),P.makeSpan(["minner"],n,t)},mathmlBuilder:(e,t)=>{Zh(e);var n=Pt(e.body,t);if(e.left!=="."){var s=new J.MathNode("mo",[Zt(e.left,e.mode)]);s.setAttribute("fence","true"),n.unshift(s)}if(e.right!=="."){var a=new J.MathNode("mo",[Zt(e.right,e.mode)]);a.setAttribute("fence","true"),e.rightColor&&a.setAttribute("mathcolor",e.rightColor),n.push(a)}return Ti(n)}});le({type:"middle",names:["\\middle"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var n=Lo(t[0],e);if(!e.parser.leftrightDepth)throw new X("\\middle without preceding \\left",n);return{type:"middle",mode:e.parser.mode,delim:n.text}},htmlBuilder:(e,t)=>{var n;if(e.delim===".")n=Aa(t,[]);else{n=Pn.sizedDelim(e.delim,1,t,e.mode,[]);var s={delim:e.delim,options:t};n.isMiddle=s}return n},mathmlBuilder:(e,t)=>{var n=e.delim==="\\vert"||e.delim==="|"?Zt("|","text"):Zt(e.delim,e.mode),s=new J.MathNode("mo",[n]);return s.setAttribute("fence","true"),s.setAttribute("lspace","0.05em"),s.setAttribute("rspace","0.05em"),s}});var Mi=(e,t)=>{var n=P.wrapFragment(Pe(e.body,t),t),s=e.label.slice(1),a=t.sizeMultiplier,o,r=0,i=we.isCharacterBox(e.body);if(s==="sout")o=P.makeSpan(["stretchy","sout"]),o.height=t.fontMetrics().defaultRuleThickness/a,r=-.5*t.fontMetrics().xHeight;else if(s==="phase"){var l=Je({number:.6,unit:"pt"},t),h=Je({number:.35,unit:"ex"},t),d=t.havingBaseSizing();a=a/d.sizeMultiplier;var p=n.height+n.depth+l+h;n.style.paddingLeft=se(p/2+l);var c=Math.floor(1e3*p*a),m=q0(c),g=new On([new ts("phase",m)],{width:"400em",height:se(c/1e3),viewBox:"0 0 400000 "+c,preserveAspectRatio:"xMinYMin slice"});o=P.makeSvgSpan(["hide-tail"],[g],t),o.style.height=se(p),r=n.depth+l+h}else{/cancel/.test(s)?i||n.classes.push("cancel-pad"):s==="angl"?n.classes.push("anglpad"):n.classes.push("boxpad");var b=0,x=0,T=0;/box/.test(s)?(T=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness),b=t.fontMetrics().fboxsep+(s==="colorbox"?0:T),x=b):s==="angl"?(T=Math.max(t.fontMetrics().defaultRuleThickness,t.minRuleThickness),b=4*T,x=Math.max(0,.25-n.depth)):(b=i?.2:0,x=b),o=Ln.encloseSpan(n,s,b,x,t),/fbox|boxed|fcolorbox/.test(s)?(o.style.borderStyle="solid",o.style.borderWidth=se(T)):s==="angl"&&T!==.049&&(o.style.borderTopWidth=se(T),o.style.borderRightWidth=se(T)),r=n.depth+x,e.backgroundColor&&(o.style.backgroundColor=e.backgroundColor,e.borderColor&&(o.style.borderColor=e.borderColor))}var y;if(e.backgroundColor)y=P.makeVList({positionType:"individualShift",children:[{type:"elem",elem:o,shift:r},{type:"elem",elem:n,shift:0}]},t);else{var D=/cancel|phase/.test(s)?["svg-align"]:[];y=P.makeVList({positionType:"individualShift",children:[{type:"elem",elem:n,shift:0},{type:"elem",elem:o,shift:r,wrapperClasses:D}]},t)}return/cancel/.test(s)&&(y.height=n.height,y.depth=n.depth),/cancel/.test(s)&&!i?P.makeSpan(["mord","cancel-lap"],[y],t):P.makeSpan(["mord"],[y],t)},Ii=(e,t)=>{var n=0,s=new J.MathNode(e.label.indexOf("colorbox")>-1?"mpadded":"menclose",[We(e.body,t)]);switch(e.label){case"\\cancel":s.setAttribute("notation","updiagonalstrike");break;case"\\bcancel":s.setAttribute("notation","downdiagonalstrike");break;case"\\phase":s.setAttribute("notation","phasorangle");break;case"\\sout":s.setAttribute("notation","horizontalstrike");break;case"\\fbox":s.setAttribute("notation","box");break;case"\\angl":s.setAttribute("notation","actuarial");break;case"\\fcolorbox":case"\\colorbox":if(n=t.fontMetrics().fboxsep*t.fontMetrics().ptPerEm,s.setAttribute("width","+"+2*n+"pt"),s.setAttribute("height","+"+2*n+"pt"),s.setAttribute("lspace",n+"pt"),s.setAttribute("voffset",n+"pt"),e.label==="\\fcolorbox"){var a=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness);s.setAttribute("style","border: "+a+"em solid "+String(e.borderColor))}break;case"\\xcancel":s.setAttribute("notation","updiagonalstrike downdiagonalstrike");break}return e.backgroundColor&&s.setAttribute("mathbackground",e.backgroundColor),s};le({type:"enclose",names:["\\colorbox"],props:{numArgs:2,allowedInText:!0,argTypes:["color","text"]},handler(e,t,n){var{parser:s,funcName:a}=e,o=Me(t[0],"color-token").color,r=t[1];return{type:"enclose",mode:s.mode,label:a,backgroundColor:o,body:r}},htmlBuilder:Mi,mathmlBuilder:Ii});le({type:"enclose",names:["\\fcolorbox"],props:{numArgs:3,allowedInText:!0,argTypes:["color","color","text"]},handler(e,t,n){var{parser:s,funcName:a}=e,o=Me(t[0],"color-token").color,r=Me(t[1],"color-token").color,i=t[2];return{type:"enclose",mode:s.mode,label:a,backgroundColor:r,borderColor:o,body:i}},htmlBuilder:Mi,mathmlBuilder:Ii});le({type:"enclose",names:["\\fbox"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!0},handler(e,t){var{parser:n}=e;return{type:"enclose",mode:n.mode,label:"\\fbox",body:t[0]}}});le({type:"enclose",names:["\\cancel","\\bcancel","\\xcancel","\\sout","\\phase"],props:{numArgs:1},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];return{type:"enclose",mode:n.mode,label:s,body:a}},htmlBuilder:Mi,mathmlBuilder:Ii});le({type:"enclose",names:["\\angl"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!1},handler(e,t){var{parser:n}=e;return{type:"enclose",mode:n.mode,label:"\\angl",body:t[0]}}});var Zc={};function wn(e){for(var{type:t,names:n,props:s,handler:a,htmlBuilder:o,mathmlBuilder:r}=e,i={type:t,numArgs:s.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:a},l=0;l<n.length;++l)Zc[n[l]]=i;o&&(jo[t]=o),r&&(Do[t]=r)}var ed={};function v(e,t){ed[e]=t}function ec(e){var t=[];e.consumeSpaces();var n=e.fetch().text;for(n==="\\relax"&&(e.consume(),e.consumeSpaces(),n=e.fetch().text);n==="\\hline"||n==="\\hdashline";)e.consume(),t.push(n==="\\hdashline"),e.consumeSpaces(),n=e.fetch().text;return t}var Bo=e=>{var t=e.parser.settings;if(!t.displayMode)throw new X("{"+e.envName+"} can be used only in display mode.")};function ji(e){if(e.indexOf("ed")===-1)return e.indexOf("*")===-1}function ss(e,t,n){var{hskipBeforeAndAfter:s,addJot:a,cols:o,arraystretch:r,colSeparationType:i,autoTag:l,singleRow:h,emptySingleRow:d,maxNumCols:p,leqno:c}=t;if(e.gullet.beginGroup(),h||e.gullet.macros.set("\\cr","\\\\\\relax"),!r){var m=e.gullet.expandMacroAsText("\\arraystretch");if(m==null)r=1;else if(r=parseFloat(m),!r||r<0)throw new X("Invalid \\arraystretch: "+m)}e.gullet.beginGroup();var g=[],b=[g],x=[],T=[],y=l!=null?[]:void 0;function D(){l&&e.gullet.macros.set("\\@eqnsw","1",!0)}function R(){y&&(e.gullet.macros.get("\\df@tag")?(y.push(e.subparse([new gn("\\df@tag")])),e.gullet.macros.set("\\df@tag",void 0,!0)):y.push(!!l&&e.gullet.macros.get("\\@eqnsw")==="1"))}for(D(),T.push(ec(e));;){var F=e.parseExpression(!1,h?"\\end":"\\\\");e.gullet.endGroup(),e.gullet.beginGroup(),F={type:"ordgroup",mode:e.mode,body:F},n&&(F={type:"styling",mode:e.mode,style:n,body:[F]}),g.push(F);var q=e.fetch().text;if(q==="&"){if(p&&g.length===p){if(h||i)throw new X("Too many tab characters: &",e.nextToken);e.settings.reportNonstrict("textEnv","Too few columns specified in the {array} column argument.")}e.consume()}else if(q==="\\end"){R(),g.length===1&&F.type==="styling"&&F.body[0].body.length===0&&(b.length>1||!d)&&b.pop(),T.length<b.length+1&&T.push([]);break}else if(q==="\\\\"){e.consume();var j=void 0;e.gullet.future().text!==" "&&(j=e.parseSizeGroup(!0)),x.push(j?j.value:null),R(),T.push(ec(e)),g=[],b.push(g),D()}else throw new X("Expected & or \\\\ or \\cr or \\end",e.nextToken)}return e.gullet.endGroup(),e.gullet.endGroup(),{type:"array",mode:e.mode,addJot:a,arraystretch:r,body:b,cols:o,rowGaps:x,hskipBeforeAndAfter:s,hLinesBeforeRow:T,colSeparationType:i,tags:y,leqno:c}}function Di(e){return e.slice(0,1)==="d"?"display":"text"}var yn=function(e,t){var n,s,a=e.body.length,o=e.hLinesBeforeRow,r=0,i=new Array(a),l=[],h=Math.max(t.fontMetrics().arrayRuleWidth,t.minRuleThickness),d=1/t.fontMetrics().ptPerEm,p=5*d;if(e.colSeparationType&&e.colSeparationType==="small"){var c=t.havingStyle(ve.SCRIPT).sizeMultiplier;p=.2778*(c/t.sizeMultiplier)}var m=e.colSeparationType==="CD"?Je({number:3,unit:"ex"},t):12*d,g=3*d,b=e.arraystretch*m,x=.7*b,T=.3*b,y=0;function D(Ht){for(var tn=0;tn<Ht.length;++tn)tn>0&&(y+=.25),l.push({pos:y,isDashed:Ht[tn]})}for(D(o[0]),n=0;n<e.body.length;++n){var R=e.body[n],F=x,q=T;r<R.length&&(r=R.length);var j=new Array(R.length);for(s=0;s<R.length;++s){var N=Pe(R[s],t);q<N.depth&&(q=N.depth),F<N.height&&(F=N.height),j[s]=N}var ne=e.rowGaps[n],re=0;ne&&(re=Je(ne,t),re>0&&(re+=T,q<re&&(q=re),re=0)),e.addJot&&(q+=g),j.height=F,j.depth=q,y+=F,j.pos=y,y+=q+re,i[n]=j,D(o[n+1])}var L=y/2+t.fontMetrics().axisHeight,ee=e.cols||[],ie=[],Ie,De,Ae=[];if(e.tags&&e.tags.some(Ht=>Ht))for(n=0;n<a;++n){var Ee=i[n],yt=Ee.pos-L,He=e.tags[n],Ot=void 0;He===!0?Ot=P.makeSpan(["eqn-num"],[],t):He===!1?Ot=P.makeSpan([],[],t):Ot=P.makeSpan([],pt(He,t,!0),t),Ot.depth=Ee.depth,Ot.height=Ee.height,Ae.push({type:"elem",elem:Ot,shift:yt})}for(s=0,De=0;s<r||De<ee.length;++s,++De){for(var nt=ee[De]||{},Hn=!0;nt.type==="separator";){if(Hn||(Ie=P.makeSpan(["arraycolsep"],[]),Ie.style.width=se(t.fontMetrics().doubleRuleSep),ie.push(Ie)),nt.separator==="|"||nt.separator===":"){var rt=nt.separator==="|"?"solid":"dashed",lt=P.makeSpan(["vertical-separator"],[],t);lt.style.height=se(y),lt.style.borderRightWidth=se(h),lt.style.borderRightStyle=rt,lt.style.margin="0 "+se(-h/2);var dn=y-L;dn&&(lt.style.verticalAlign=se(-dn)),ie.push(lt)}else throw new X("Invalid separator type: "+nt.separator);De++,nt=ee[De]||{},Hn=!1}if(!(s>=r)){var st=void 0;(s>0||e.hskipBeforeAndAfter)&&(st=we.deflt(nt.pregap,p),st!==0&&(Ie=P.makeSpan(["arraycolsep"],[]),Ie.style.width=se(st),ie.push(Ie)));var jt=[];for(n=0;n<a;++n){var Yn=i[n],Gn=Yn[s];if(Gn){var Is=Yn.pos-L;Gn.depth=Yn.depth,Gn.height=Yn.height,jt.push({type:"elem",elem:Gn,shift:Is})}}jt=P.makeVList({positionType:"individualShift",children:jt},t),jt=P.makeSpan(["col-align-"+(nt.align||"c")],[jt]),ie.push(jt),(s<r-1||e.hskipBeforeAndAfter)&&(st=we.deflt(nt.postgap,p),st!==0&&(Ie=P.makeSpan(["arraycolsep"],[]),Ie.style.width=se(st),ie.push(Ie)))}}if(i=P.makeSpan(["mtable"],ie),l.length>0){for(var Qn=P.makeLineSpan("hline",t,h),is=P.makeLineSpan("hdashline",t,h),Un=[{type:"elem",elem:i,shift:0}];l.length>0;){var en=l.pop(),kt=en.pos-L;en.isDashed?Un.push({type:"elem",elem:is,shift:kt}):Un.push({type:"elem",elem:Qn,shift:kt})}i=P.makeVList({positionType:"individualShift",children:Un},t)}if(Ae.length===0)return P.makeSpan(["mord"],[i],t);var ls=P.makeVList({positionType:"individualShift",children:Ae},t);return ls=P.makeSpan(["tag"],[ls],t),P.makeFragment([i,ls])},zp={c:"center ",l:"left ",r:"right "},bn=function(e,t){for(var n=[],s=new J.MathNode("mtd",[],["mtr-glue"]),a=new J.MathNode("mtd",[],["mml-eqn-num"]),o=0;o<e.body.length;o++){for(var r=e.body[o],i=[],l=0;l<r.length;l++)i.push(new J.MathNode("mtd",[We(r[l],t)]));e.tags&&e.tags[o]&&(i.unshift(s),i.push(s),e.leqno?i.unshift(a):i.push(a)),n.push(new J.MathNode("mtr",i))}var h=new J.MathNode("mtable",n),d=e.arraystretch===.5?.1:.16+e.arraystretch-1+(e.addJot?.09:0);h.setAttribute("rowspacing",se(d));var p="",c="";if(e.cols&&e.cols.length>0){var m=e.cols,g="",b=!1,x=0,T=m.length;m[0].type==="separator"&&(p+="top ",x=1),m[m.length-1].type==="separator"&&(p+="bottom ",T-=1);for(var y=x;y<T;y++)m[y].type==="align"?(c+=zp[m[y].align],b&&(g+="none "),b=!0):m[y].type==="separator"&&b&&(g+=m[y].separator==="|"?"solid ":"dashed ",b=!1);h.setAttribute("columnalign",c.trim()),/[sd]/.test(g)&&h.setAttribute("columnlines",g.trim())}if(e.colSeparationType==="align"){for(var D=e.cols||[],R="",F=1;F<D.length;F++)R+=F%2?"0em ":"1em ";h.setAttribute("columnspacing",R.trim())}else e.colSeparationType==="alignat"||e.colSeparationType==="gather"?h.setAttribute("columnspacing","0em"):e.colSeparationType==="small"?h.setAttribute("columnspacing","0.2778em"):e.colSeparationType==="CD"?h.setAttribute("columnspacing","0.5em"):h.setAttribute("columnspacing","1em");var q="",j=e.hLinesBeforeRow;p+=j[0].length>0?"left ":"",p+=j[j.length-1].length>0?"right ":"";for(var N=1;N<j.length-1;N++)q+=j[N].length===0?"none ":j[N][0]?"dashed ":"solid ";return/[sd]/.test(q)&&h.setAttribute("rowlines",q.trim()),p!==""&&(h=new J.MathNode("menclose",[h]),h.setAttribute("notation",p.trim())),e.arraystretch&&e.arraystretch<1&&(h=new J.MathNode("mstyle",[h]),h.setAttribute("scriptlevel","1")),h},td=function(e,t){e.envName.indexOf("ed")===-1&&Bo(e);var n=[],s=e.envName.indexOf("at")>-1?"alignat":"align",a=e.envName==="split",o=ss(e.parser,{cols:n,addJot:!0,autoTag:a?void 0:ji(e.envName),emptySingleRow:!0,colSeparationType:s,maxNumCols:a?2:void 0,leqno:e.parser.settings.leqno},"display"),r,i=0,l={type:"ordgroup",mode:e.mode,body:[]};if(t[0]&&t[0].type==="ordgroup"){for(var h="",d=0;d<t[0].body.length;d++){var p=Me(t[0].body[d],"textord");h+=p.text}r=Number(h),i=r*2}var c=!i;o.body.forEach(function(x){for(var T=1;T<x.length;T+=2){var y=Me(x[T],"styling"),D=Me(y.body[0],"ordgroup");D.body.unshift(l)}if(c)i<x.length&&(i=x.length);else{var R=x.length/2;if(r<R)throw new X("Too many math in a row: "+("expected "+r+", but got "+R),x[0])}});for(var m=0;m<i;++m){var g="r",b=0;m%2===1?g="l":m>0&&c&&(b=1),n[m]={type:"align",align:g,pregap:b,postgap:0}}return o.colSeparationType=c?"align":"alignat",o};wn({type:"array",names:["array","darray"],props:{numArgs:1},handler(e,t){var n=Oo(t[0]),s=n?[t[0]]:Me(t[0],"ordgroup").body,a=s.map(function(r){var i=Ai(r),l=i.text;if("lcr".indexOf(l)!==-1)return{type:"align",align:l};if(l==="|")return{type:"separator",separator:"|"};if(l===":")return{type:"separator",separator:":"};throw new X("Unknown column alignment: "+l,r)}),o={cols:a,hskipBeforeAndAfter:!0,maxNumCols:a.length};return ss(e.parser,o,Di(e.envName))},htmlBuilder:yn,mathmlBuilder:bn});wn({type:"array",names:["matrix","pmatrix","bmatrix","Bmatrix","vmatrix","Vmatrix","matrix*","pmatrix*","bmatrix*","Bmatrix*","vmatrix*","Vmatrix*"],props:{numArgs:0},handler(e){var t={matrix:null,pmatrix:["(",")"],bmatrix:["[","]"],Bmatrix:["\\{","\\}"],vmatrix:["|","|"],Vmatrix:["\\Vert","\\Vert"]}[e.envName.replace("*","")],n="c",s={hskipBeforeAndAfter:!1,cols:[{type:"align",align:n}]};if(e.envName.charAt(e.envName.length-1)==="*"){var a=e.parser;if(a.consumeSpaces(),a.fetch().text==="["){if(a.consume(),a.consumeSpaces(),n=a.fetch().text,"lcr".indexOf(n)===-1)throw new X("Expected l or c or r",a.nextToken);a.consume(),a.consumeSpaces(),a.expect("]"),a.consume(),s.cols=[{type:"align",align:n}]}}var o=ss(e.parser,s,Di(e.envName)),r=Math.max(0,...o.body.map(i=>i.length));return o.cols=new Array(r).fill({type:"align",align:n}),t?{type:"leftright",mode:e.mode,body:[o],left:t[0],right:t[1],rightColor:void 0}:o},htmlBuilder:yn,mathmlBuilder:bn});wn({type:"array",names:["smallmatrix"],props:{numArgs:0},handler(e){var t={arraystretch:.5},n=ss(e.parser,t,"script");return n.colSeparationType="small",n},htmlBuilder:yn,mathmlBuilder:bn});wn({type:"array",names:["subarray"],props:{numArgs:1},handler(e,t){var n=Oo(t[0]),s=n?[t[0]]:Me(t[0],"ordgroup").body,a=s.map(function(r){var i=Ai(r),l=i.text;if("lc".indexOf(l)!==-1)return{type:"align",align:l};throw new X("Unknown column alignment: "+l,r)});if(a.length>1)throw new X("{subarray} can contain only one column");var o={cols:a,hskipBeforeAndAfter:!1,arraystretch:.5};if(o=ss(e.parser,o,"script"),o.body.length>0&&o.body[0].length>1)throw new X("{subarray} can contain only one column");return o},htmlBuilder:yn,mathmlBuilder:bn});wn({type:"array",names:["cases","dcases","rcases","drcases"],props:{numArgs:0},handler(e){var t={arraystretch:1.2,cols:[{type:"align",align:"l",pregap:0,postgap:1},{type:"align",align:"l",pregap:0,postgap:0}]},n=ss(e.parser,t,Di(e.envName));return{type:"leftright",mode:e.mode,body:[n],left:e.envName.indexOf("r")>-1?".":"\\{",right:e.envName.indexOf("r")>-1?"\\}":".",rightColor:void 0}},htmlBuilder:yn,mathmlBuilder:bn});wn({type:"array",names:["align","align*","aligned","split"],props:{numArgs:0},handler:td,htmlBuilder:yn,mathmlBuilder:bn});wn({type:"array",names:["gathered","gather","gather*"],props:{numArgs:0},handler(e){we.contains(["gather","gather*"],e.envName)&&Bo(e);var t={cols:[{type:"align",align:"c"}],addJot:!0,colSeparationType:"gather",autoTag:ji(e.envName),emptySingleRow:!0,leqno:e.parser.settings.leqno};return ss(e.parser,t,"display")},htmlBuilder:yn,mathmlBuilder:bn});wn({type:"array",names:["alignat","alignat*","alignedat"],props:{numArgs:1},handler:td,htmlBuilder:yn,mathmlBuilder:bn});wn({type:"array",names:["equation","equation*"],props:{numArgs:0},handler(e){Bo(e);var t={autoTag:ji(e.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:e.parser.settings.leqno};return ss(e.parser,t,"display")},htmlBuilder:yn,mathmlBuilder:bn});wn({type:"array",names:["CD"],props:{numArgs:0},handler(e){return Bo(e),Ep(e.parser)},htmlBuilder:yn,mathmlBuilder:bn});v("\\nonumber","\\gdef\\@eqnsw{0}");v("\\notag","\\nonumber");le({type:"text",names:["\\hline","\\hdashline"],props:{numArgs:0,allowedInText:!0,allowedInMath:!0},handler(e,t){throw new X(e.funcName+" valid only within array environment")}});var tc=Zc;le({type:"environment",names:["\\begin","\\end"],props:{numArgs:1,argTypes:["text"]},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];if(a.type!=="ordgroup")throw new X("Invalid environment name",a);for(var o="",r=0;r<a.body.length;++r)o+=Me(a.body[r],"textord").text;if(s==="\\begin"){if(!tc.hasOwnProperty(o))throw new X("No such environment: "+o,a);var i=tc[o],{args:l,optArgs:h}=n.parseArguments("\\begin{"+o+"}",i),d={mode:n.mode,envName:o,parser:n},p=i.handler(d,l,h);n.expect("\\end",!1);var c=n.nextToken,m=Me(n.parseFunction(),"environment");if(m.name!==o)throw new X("Mismatch: \\begin{"+o+"} matched by \\end{"+m.name+"}",c);return p}return{type:"environment",mode:n.mode,name:o,nameGroup:a}}});var nd=(e,t)=>{var n=e.font,s=t.withFont(n);return Pe(e.body,s)},sd=(e,t)=>{var n=e.font,s=t.withFont(n);return We(e.body,s)},nc={"\\Bbb":"\\mathbb","\\bold":"\\mathbf","\\frak":"\\mathfrak","\\bm":"\\boldsymbol"};le({type:"font",names:["\\mathrm","\\mathit","\\mathbf","\\mathnormal","\\mathsfit","\\mathbb","\\mathcal","\\mathfrak","\\mathscr","\\mathsf","\\mathtt","\\Bbb","\\bold","\\frak"],props:{numArgs:1,allowedInArgument:!0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=qo(t[0]),o=s;return o in nc&&(o=nc[o]),{type:"font",mode:n.mode,font:o.slice(1),body:a}},htmlBuilder:nd,mathmlBuilder:sd});le({type:"mclass",names:["\\boldsymbol","\\bm"],props:{numArgs:1},handler:(e,t)=>{var{parser:n}=e,s=t[0],a=we.isCharacterBox(s);return{type:"mclass",mode:n.mode,mclass:Ro(s),body:[{type:"font",mode:n.mode,font:"boldsymbol",body:s}],isCharacterBox:a}}});le({type:"font",names:["\\rm","\\sf","\\tt","\\bf","\\it","\\cal"],props:{numArgs:0,allowedInText:!0},handler:(e,t)=>{var{parser:n,funcName:s,breakOnTokenText:a}=e,{mode:o}=n,r=n.parseExpression(!0,a),i="math"+s.slice(1);return{type:"font",mode:o,font:i,body:{type:"ordgroup",mode:n.mode,body:r}}},htmlBuilder:nd,mathmlBuilder:sd});var ad=(e,t)=>{var n=t;return e==="display"?n=n.id>=ve.SCRIPT.id?n.text():ve.DISPLAY:e==="text"&&n.size===ve.DISPLAY.size?n=ve.TEXT:e==="script"?n=ve.SCRIPT:e==="scriptscript"&&(n=ve.SCRIPTSCRIPT),n},qi=(e,t)=>{var n=ad(e.size,t.style),s=n.fracNum(),a=n.fracDen(),o;o=t.havingStyle(s);var r=Pe(e.numer,o,t);if(e.continued){var i=8.5/t.fontMetrics().ptPerEm,l=3.5/t.fontMetrics().ptPerEm;r.height=r.height<i?i:r.height,r.depth=r.depth<l?l:r.depth}o=t.havingStyle(a);var h=Pe(e.denom,o,t),d,p,c;e.hasBarLine?(e.barSize?(p=Je(e.barSize,t),d=P.makeLineSpan("frac-line",t,p)):d=P.makeLineSpan("frac-line",t),p=d.height,c=d.height):(d=null,p=0,c=t.fontMetrics().defaultRuleThickness);var m,g,b;n.size===ve.DISPLAY.size||e.size==="display"?(m=t.fontMetrics().num1,p>0?g=3*c:g=7*c,b=t.fontMetrics().denom1):(p>0?(m=t.fontMetrics().num2,g=c):(m=t.fontMetrics().num3,g=3*c),b=t.fontMetrics().denom2);var x;if(d){var T=t.fontMetrics().axisHeight;m-r.depth-(T+.5*p)<g&&(m+=g-(m-r.depth-(T+.5*p))),T-.5*p-(h.height-b)<g&&(b+=g-(T-.5*p-(h.height-b)));var y=-(T-.5*p);x=P.makeVList({positionType:"individualShift",children:[{type:"elem",elem:h,shift:b},{type:"elem",elem:d,shift:y},{type:"elem",elem:r,shift:-m}]},t)}else{var D=m-r.depth-(h.height-b);D<g&&(m+=.5*(g-D),b+=.5*(g-D)),x=P.makeVList({positionType:"individualShift",children:[{type:"elem",elem:h,shift:b},{type:"elem",elem:r,shift:-m}]},t)}o=t.havingStyle(n),x.height*=o.sizeMultiplier/t.sizeMultiplier,x.depth*=o.sizeMultiplier/t.sizeMultiplier;var R;n.size===ve.DISPLAY.size?R=t.fontMetrics().delim1:n.size===ve.SCRIPTSCRIPT.size?R=t.havingStyle(ve.SCRIPT).fontMetrics().delim2:R=t.fontMetrics().delim2;var F,q;return e.leftDelim==null?F=Aa(t,["mopen"]):F=Pn.customSizedDelim(e.leftDelim,R,!0,t.havingStyle(n),e.mode,["mopen"]),e.continued?q=P.makeSpan([]):e.rightDelim==null?q=Aa(t,["mclose"]):q=Pn.customSizedDelim(e.rightDelim,R,!0,t.havingStyle(n),e.mode,["mclose"]),P.makeSpan(["mord"].concat(o.sizingClasses(t)),[F,P.makeSpan(["mfrac"],[x]),q],t)},_i=(e,t)=>{var n=new J.MathNode("mfrac",[We(e.numer,t),We(e.denom,t)]);if(!e.hasBarLine)n.setAttribute("linethickness","0px");else if(e.barSize){var s=Je(e.barSize,t);n.setAttribute("linethickness",se(s))}var a=ad(e.size,t.style);if(a.size!==t.style.size){n=new J.MathNode("mstyle",[n]);var o=a.size===ve.DISPLAY.size?"true":"false";n.setAttribute("displaystyle",o),n.setAttribute("scriptlevel","0")}if(e.leftDelim!=null||e.rightDelim!=null){var r=[];if(e.leftDelim!=null){var i=new J.MathNode("mo",[new J.TextNode(e.leftDelim.replace("\\",""))]);i.setAttribute("fence","true"),r.push(i)}if(r.push(n),e.rightDelim!=null){var l=new J.MathNode("mo",[new J.TextNode(e.rightDelim.replace("\\",""))]);l.setAttribute("fence","true"),r.push(l)}return Ti(r)}return n};le({type:"genfrac",names:["\\dfrac","\\frac","\\tfrac","\\dbinom","\\binom","\\tbinom","\\\\atopfrac","\\\\bracefrac","\\\\brackfrac"],props:{numArgs:2,allowedInArgument:!0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0],o=t[1],r,i=null,l=null,h="auto";switch(s){case"\\dfrac":case"\\frac":case"\\tfrac":r=!0;break;case"\\\\atopfrac":r=!1;break;case"\\dbinom":case"\\binom":case"\\tbinom":r=!1,i="(",l=")";break;case"\\\\bracefrac":r=!1,i="\\{",l="\\}";break;case"\\\\brackfrac":r=!1,i="[",l="]";break;default:throw new Error("Unrecognized genfrac command")}switch(s){case"\\dfrac":case"\\dbinom":h="display";break;case"\\tfrac":case"\\tbinom":h="text";break}return{type:"genfrac",mode:n.mode,continued:!1,numer:a,denom:o,hasBarLine:r,leftDelim:i,rightDelim:l,size:h,barSize:null}},htmlBuilder:qi,mathmlBuilder:_i});le({type:"genfrac",names:["\\cfrac"],props:{numArgs:2},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0],o=t[1];return{type:"genfrac",mode:n.mode,continued:!0,numer:a,denom:o,hasBarLine:!0,leftDelim:null,rightDelim:null,size:"display",barSize:null}}});le({type:"infix",names:["\\over","\\choose","\\atop","\\brace","\\brack"],props:{numArgs:0,infix:!0},handler(e){var{parser:t,funcName:n,token:s}=e,a;switch(n){case"\\over":a="\\frac";break;case"\\choose":a="\\binom";break;case"\\atop":a="\\\\atopfrac";break;case"\\brace":a="\\\\bracefrac";break;case"\\brack":a="\\\\brackfrac";break;default:throw new Error("Unrecognized infix genfrac command")}return{type:"infix",mode:t.mode,replaceWith:a,token:s}}});var sc=["display","text","script","scriptscript"],ac=function(e){var t=null;return e.length>0&&(t=e,t=t==="."?null:t),t};le({type:"genfrac",names:["\\genfrac"],props:{numArgs:6,allowedInArgument:!0,argTypes:["math","math","size","text","math","math"]},handler(e,t){var{parser:n}=e,s=t[4],a=t[5],o=qo(t[0]),r=o.type==="atom"&&o.family==="open"?ac(o.text):null,i=qo(t[1]),l=i.type==="atom"&&i.family==="close"?ac(i.text):null,h=Me(t[2],"size"),d,p=null;h.isBlank?d=!0:(p=h.value,d=p.number>0);var c="auto",m=t[3];if(m.type==="ordgroup"){if(m.body.length>0){var g=Me(m.body[0],"textord");c=sc[Number(g.text)]}}else m=Me(m,"textord"),c=sc[Number(m.text)];return{type:"genfrac",mode:n.mode,numer:s,denom:a,continued:!1,hasBarLine:d,barSize:p,leftDelim:r,rightDelim:l,size:c}},htmlBuilder:qi,mathmlBuilder:_i});le({type:"infix",names:["\\above"],props:{numArgs:1,argTypes:["size"],infix:!0},handler(e,t){var{parser:n,funcName:s,token:a}=e;return{type:"infix",mode:n.mode,replaceWith:"\\\\abovefrac",size:Me(t[0],"size").value,token:a}}});le({type:"genfrac",names:["\\\\abovefrac"],props:{numArgs:3,argTypes:["math","size","math"]},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0],o=y0(Me(t[1],"infix").size),r=t[2],i=o.number>0;return{type:"genfrac",mode:n.mode,numer:a,denom:r,continued:!1,hasBarLine:i,barSize:o,leftDelim:null,rightDelim:null,size:"auto"}},htmlBuilder:qi,mathmlBuilder:_i});var od=(e,t)=>{var n=t.style,s,a;e.type==="supsub"?(s=e.sup?Pe(e.sup,t.havingStyle(n.sup()),t):Pe(e.sub,t.havingStyle(n.sub()),t),a=Me(e.base,"horizBrace")):a=Me(e,"horizBrace");var o=Pe(a.base,t.havingBaseStyle(ve.DISPLAY)),r=Ln.svgSpan(a,t),i;if(a.isOver?(i=P.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:o},{type:"kern",size:.1},{type:"elem",elem:r}]},t),i.children[0].children[0].children[1].classes.push("svg-align")):(i=P.makeVList({positionType:"bottom",positionData:o.depth+.1+r.height,children:[{type:"elem",elem:r},{type:"kern",size:.1},{type:"elem",elem:o}]},t),i.children[0].children[0].children[0].classes.push("svg-align")),s){var l=P.makeSpan(["mord",a.isOver?"mover":"munder"],[i],t);a.isOver?i=P.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:l},{type:"kern",size:.2},{type:"elem",elem:s}]},t):i=P.makeVList({positionType:"bottom",positionData:l.depth+.2+s.height+s.depth,children:[{type:"elem",elem:s},{type:"kern",size:.2},{type:"elem",elem:l}]},t)}return P.makeSpan(["mord",a.isOver?"mover":"munder"],[i],t)},Wp=(e,t)=>{var n=Ln.mathMLnode(e.label);return new J.MathNode(e.isOver?"mover":"munder",[We(e.base,t),n])};le({type:"horizBrace",names:["\\overbrace","\\underbrace"],props:{numArgs:1},handler(e,t){var{parser:n,funcName:s}=e;return{type:"horizBrace",mode:n.mode,label:s,isOver:/^\\over/.test(s),base:t[0]}},htmlBuilder:od,mathmlBuilder:Wp});le({type:"href",names:["\\href"],props:{numArgs:2,argTypes:["url","original"],allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[1],a=Me(t[0],"url").url;return n.settings.isTrusted({command:"\\href",url:a})?{type:"href",mode:n.mode,href:a,body:ot(s)}:n.formatUnsupportedCmd("\\href")},htmlBuilder:(e,t)=>{var n=pt(e.body,t,!1);return P.makeAnchor(e.href,[],n,t)},mathmlBuilder:(e,t)=>{var n=ns(e.body,t);return n instanceof Lt||(n=new Lt("mrow",[n])),n.setAttribute("href",e.href),n}});le({type:"href",names:["\\url"],props:{numArgs:1,argTypes:["url"],allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=Me(t[0],"url").url;if(!n.settings.isTrusted({command:"\\url",url:s}))return n.formatUnsupportedCmd("\\url");for(var a=[],o=0;o<s.length;o++){var r=s[o];r==="~"&&(r="\\textasciitilde"),a.push({type:"textord",mode:"text",text:r})}var i={type:"text",mode:n.mode,font:"\\texttt",body:a};return{type:"href",mode:n.mode,href:s,body:ot(i)}}});le({type:"hbox",names:["\\hbox"],props:{numArgs:1,argTypes:["text"],allowedInText:!0,primitive:!0},handler(e,t){var{parser:n}=e;return{type:"hbox",mode:n.mode,body:ot(t[0])}},htmlBuilder(e,t){var n=pt(e.body,t,!1);return P.makeFragment(n)},mathmlBuilder(e,t){return new J.MathNode("mrow",Pt(e.body,t))}});le({type:"html",names:["\\htmlClass","\\htmlId","\\htmlStyle","\\htmlData"],props:{numArgs:2,argTypes:["raw","original"],allowedInText:!0},handler:(e,t)=>{var{parser:n,funcName:s,token:a}=e,o=Me(t[0],"raw").string,r=t[1];n.settings.strict&&n.settings.reportNonstrict("htmlExtension","HTML extension is disabled on strict mode");var i,l={};switch(s){case"\\htmlClass":l.class=o,i={command:"\\htmlClass",class:o};break;case"\\htmlId":l.id=o,i={command:"\\htmlId",id:o};break;case"\\htmlStyle":l.style=o,i={command:"\\htmlStyle",style:o};break;case"\\htmlData":{for(var h=o.split(","),d=0;d<h.length;d++){var p=h[d].split("=");if(p.length!==2)throw new X("Error parsing key-value for \\htmlData");l["data-"+p[0].trim()]=p[1].trim()}i={command:"\\htmlData",attributes:l};break}default:throw new Error("Unrecognized html command")}return n.settings.isTrusted(i)?{type:"html",mode:n.mode,attributes:l,body:ot(r)}:n.formatUnsupportedCmd(s)},htmlBuilder:(e,t)=>{var n=pt(e.body,t,!1),s=["enclosing"];e.attributes.class&&s.push(...e.attributes.class.trim().split(/\s+/));var a=P.makeSpan(s,n,t);for(var o in e.attributes)o!=="class"&&e.attributes.hasOwnProperty(o)&&a.setAttribute(o,e.attributes[o]);return a},mathmlBuilder:(e,t)=>ns(e.body,t)});le({type:"htmlmathml",names:["\\html@mathml"],props:{numArgs:2,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e;return{type:"htmlmathml",mode:n.mode,html:ot(t[0]),mathml:ot(t[1])}},htmlBuilder:(e,t)=>{var n=pt(e.html,t,!1);return P.makeFragment(n)},mathmlBuilder:(e,t)=>ns(e.mathml,t)});var ri=function(e){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))return{number:+e,unit:"bp"};var t=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);if(!t)throw new X("Invalid size: '"+e+"' in \\includegraphics");var n={number:+(t[1]+t[2]),unit:t[3]};if(!Tc(n))throw new X("Invalid unit: '"+n.unit+"' in \\includegraphics.");return n};le({type:"includegraphics",names:["\\includegraphics"],props:{numArgs:1,numOptionalArgs:1,argTypes:["raw","url"],allowedInText:!1},handler:(e,t,n)=>{var{parser:s}=e,a={number:0,unit:"em"},o={number:.9,unit:"em"},r={number:0,unit:"em"},i="";if(n[0])for(var l=Me(n[0],"raw").string,h=l.split(","),d=0;d<h.length;d++){var p=h[d].split("=");if(p.length===2){var c=p[1].trim();switch(p[0].trim()){case"alt":i=c;break;case"width":a=ri(c);break;case"height":o=ri(c);break;case"totalheight":r=ri(c);break;default:throw new X("Invalid key: '"+p[0]+"' in \\includegraphics.")}}}var m=Me(t[0],"url").url;return i===""&&(i=m,i=i.replace(/^.*[\\/]/,""),i=i.substring(0,i.lastIndexOf("."))),s.settings.isTrusted({command:"\\includegraphics",url:m})?{type:"includegraphics",mode:s.mode,alt:i,width:a,height:o,totalheight:r,src:m}:s.formatUnsupportedCmd("\\includegraphics")},htmlBuilder:(e,t)=>{var n=Je(e.height,t),s=0;e.totalheight.number>0&&(s=Je(e.totalheight,t)-n);var a=0;e.width.number>0&&(a=Je(e.width,t));var o={height:se(n+s)};a>0&&(o.width=se(a)),s>0&&(o.verticalAlign=se(-s));var r=new W0(e.src,e.alt,o);return r.height=n,r.depth=s,r},mathmlBuilder:(e,t)=>{var n=new J.MathNode("mglyph",[]);n.setAttribute("alt",e.alt);var s=Je(e.height,t),a=0;if(e.totalheight.number>0&&(a=Je(e.totalheight,t)-s,n.setAttribute("valign",se(-a))),n.setAttribute("height",se(s+a)),e.width.number>0){var o=Je(e.width,t);n.setAttribute("width",se(o))}return n.setAttribute("src",e.src),n}});le({type:"kern",names:["\\kern","\\mkern","\\hskip","\\mskip"],props:{numArgs:1,argTypes:["size"],primitive:!0,allowedInText:!0},handler(e,t){var{parser:n,funcName:s}=e,a=Me(t[0],"size");if(n.settings.strict){var o=s[1]==="m",r=a.value.unit==="mu";o?(r||n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+s+" supports only mu units, "+("not "+a.value.unit+" units")),n.mode!=="math"&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+s+" works only in math mode")):r&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+s+" doesn't support mu units")}return{type:"kern",mode:n.mode,dimension:a.value}},htmlBuilder(e,t){return P.makeGlue(e.dimension,t)},mathmlBuilder(e,t){var n=Je(e.dimension,t);return new J.SpaceNode(n)}});le({type:"lap",names:["\\mathllap","\\mathrlap","\\mathclap"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0];return{type:"lap",mode:n.mode,alignment:s.slice(5),body:a}},htmlBuilder:(e,t)=>{var n;e.alignment==="clap"?(n=P.makeSpan([],[Pe(e.body,t)]),n=P.makeSpan(["inner"],[n],t)):n=P.makeSpan(["inner"],[Pe(e.body,t)]);var s=P.makeSpan(["fix"],[]),a=P.makeSpan([e.alignment],[n,s],t),o=P.makeSpan(["strut"]);return o.style.height=se(a.height+a.depth),a.depth&&(o.style.verticalAlign=se(-a.depth)),a.children.unshift(o),a=P.makeSpan(["thinbox"],[a],t),P.makeSpan(["mord","vbox"],[a],t)},mathmlBuilder:(e,t)=>{var n=new J.MathNode("mpadded",[We(e.body,t)]);if(e.alignment!=="rlap"){var s=e.alignment==="llap"?"-1":"-0.5";n.setAttribute("lspace",s+"width")}return n.setAttribute("width","0px"),n}});le({type:"styling",names:["\\(","$"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(e,t){var{funcName:n,parser:s}=e,a=s.mode;s.switchMode("math");var o=n==="\\("?"\\)":"$",r=s.parseExpression(!1,o);return s.expect(o),s.switchMode(a),{type:"styling",mode:s.mode,style:"text",body:r}}});le({type:"text",names:["\\)","\\]"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(e,t){throw new X("Mismatched "+e.funcName)}});var oc=(e,t)=>{switch(t.style.size){case ve.DISPLAY.size:return e.display;case ve.TEXT.size:return e.text;case ve.SCRIPT.size:return e.script;case ve.SCRIPTSCRIPT.size:return e.scriptscript;default:return e.text}};le({type:"mathchoice",names:["\\mathchoice"],props:{numArgs:4,primitive:!0},handler:(e,t)=>{var{parser:n}=e;return{type:"mathchoice",mode:n.mode,display:ot(t[0]),text:ot(t[1]),script:ot(t[2]),scriptscript:ot(t[3])}},htmlBuilder:(e,t)=>{var n=oc(e,t),s=pt(n,t,!1);return P.makeFragment(s)},mathmlBuilder:(e,t)=>{var n=oc(e,t);return ns(n,t)}});var rd=(e,t,n,s,a,o,r)=>{e=P.makeSpan([],[e]);var i=n&&we.isCharacterBox(n),l,h;if(t){var d=Pe(t,s.havingStyle(a.sup()),s);h={elem:d,kern:Math.max(s.fontMetrics().bigOpSpacing1,s.fontMetrics().bigOpSpacing3-d.depth)}}if(n){var p=Pe(n,s.havingStyle(a.sub()),s);l={elem:p,kern:Math.max(s.fontMetrics().bigOpSpacing2,s.fontMetrics().bigOpSpacing4-p.height)}}var c;if(h&&l){var m=s.fontMetrics().bigOpSpacing5+l.elem.height+l.elem.depth+l.kern+e.depth+r;c=P.makeVList({positionType:"bottom",positionData:m,children:[{type:"kern",size:s.fontMetrics().bigOpSpacing5},{type:"elem",elem:l.elem,marginLeft:se(-o)},{type:"kern",size:l.kern},{type:"elem",elem:e},{type:"kern",size:h.kern},{type:"elem",elem:h.elem,marginLeft:se(o)},{type:"kern",size:s.fontMetrics().bigOpSpacing5}]},s)}else if(l){var g=e.height-r;c=P.makeVList({positionType:"top",positionData:g,children:[{type:"kern",size:s.fontMetrics().bigOpSpacing5},{type:"elem",elem:l.elem,marginLeft:se(-o)},{type:"kern",size:l.kern},{type:"elem",elem:e}]},s)}else if(h){var b=e.depth+r;c=P.makeVList({positionType:"bottom",positionData:b,children:[{type:"elem",elem:e},{type:"kern",size:h.kern},{type:"elem",elem:h.elem,marginLeft:se(o)},{type:"kern",size:s.fontMetrics().bigOpSpacing5}]},s)}else return e;var x=[c];if(l&&o!==0&&!i){var T=P.makeSpan(["mspace"],[],s);T.style.marginRight=se(o),x.unshift(T)}return P.makeSpan(["mop","op-limits"],x,s)},id=["\\smallint"],Vs=(e,t)=>{var n,s,a=!1,o;e.type==="supsub"?(n=e.sup,s=e.sub,o=Me(e.base,"op"),a=!0):o=Me(e,"op");var r=t.style,i=!1;r.size===ve.DISPLAY.size&&o.symbol&&!we.contains(id,o.name)&&(i=!0);var l;if(o.symbol){var h=i?"Size2-Regular":"Size1-Regular",d="";if((o.name==="\\oiint"||o.name==="\\oiiint")&&(d=o.name.slice(1),o.name=d==="oiint"?"\\iint":"\\iiint"),l=P.makeSymbol(o.name,h,"math",t,["mop","op-symbol",i?"large-op":"small-op"]),d.length>0){var p=l.italic,c=P.staticSvg(d+"Size"+(i?"2":"1"),t);l=P.makeVList({positionType:"individualShift",children:[{type:"elem",elem:l,shift:0},{type:"elem",elem:c,shift:i?.08:0}]},t),o.name="\\"+d,l.classes.unshift("mop"),l.italic=p}}else if(o.body){var m=pt(o.body,t,!0);m.length===1&&m[0]instanceof Xt?(l=m[0],l.classes[0]="mop"):l=P.makeSpan(["mop"],m,t)}else{for(var g=[],b=1;b<o.name.length;b++)g.push(P.mathsym(o.name[b],o.mode,t));l=P.makeSpan(["mop"],g,t)}var x=0,T=0;return(l instanceof Xt||o.name==="\\oiint"||o.name==="\\oiiint")&&!o.suppressBaseShift&&(x=(l.height-l.depth)/2-t.fontMetrics().axisHeight,T=l.italic),a?rd(l,n,s,t,r,T,x):(x&&(l.style.position="relative",l.style.top=se(x)),l)},Ma=(e,t)=>{var n;if(e.symbol)n=new Lt("mo",[Zt(e.name,e.mode)]),we.contains(id,e.name)&&n.setAttribute("largeop","false");else if(e.body)n=new Lt("mo",Pt(e.body,t));else{n=new Lt("mi",[new fn(e.name.slice(1))]);var s=new Lt("mo",[Zt("\u2061","text")]);e.parentIsSupSub?n=new Lt("mrow",[n,s]):n=Pc([n,s])}return n},Hp={"\u220F":"\\prod","\u2210":"\\coprod","\u2211":"\\sum","\u22C0":"\\bigwedge","\u22C1":"\\bigvee","\u22C2":"\\bigcap","\u22C3":"\\bigcup","\u2A00":"\\bigodot","\u2A01":"\\bigoplus","\u2A02":"\\bigotimes","\u2A04":"\\biguplus","\u2A06":"\\bigsqcup"};le({type:"op",names:["\\coprod","\\bigvee","\\bigwedge","\\biguplus","\\bigcap","\\bigcup","\\intop","\\prod","\\sum","\\bigotimes","\\bigoplus","\\bigodot","\\bigsqcup","\\smallint","\u220F","\u2210","\u2211","\u22C0","\u22C1","\u22C2","\u22C3","\u2A00","\u2A01","\u2A02","\u2A04","\u2A06"],props:{numArgs:0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=s;return a.length===1&&(a=Hp[a]),{type:"op",mode:n.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:a}},htmlBuilder:Vs,mathmlBuilder:Ma});le({type:"op",names:["\\mathop"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"op",mode:n.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:ot(s)}},htmlBuilder:Vs,mathmlBuilder:Ma});var Yp={"\u222B":"\\int","\u222C":"\\iint","\u222D":"\\iiint","\u222E":"\\oint","\u222F":"\\oiint","\u2230":"\\oiiint"};le({type:"op",names:["\\arcsin","\\arccos","\\arctan","\\arctg","\\arcctg","\\arg","\\ch","\\cos","\\cosec","\\cosh","\\cot","\\cotg","\\coth","\\csc","\\ctg","\\cth","\\deg","\\dim","\\exp","\\hom","\\ker","\\lg","\\ln","\\log","\\sec","\\sin","\\sinh","\\sh","\\tan","\\tanh","\\tg","\\th"],props:{numArgs:0},handler(e){var{parser:t,funcName:n}=e;return{type:"op",mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:Vs,mathmlBuilder:Ma});le({type:"op",names:["\\det","\\gcd","\\inf","\\lim","\\max","\\min","\\Pr","\\sup"],props:{numArgs:0},handler(e){var{parser:t,funcName:n}=e;return{type:"op",mode:t.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:Vs,mathmlBuilder:Ma});le({type:"op",names:["\\int","\\iint","\\iiint","\\oint","\\oiint","\\oiiint","\u222B","\u222C","\u222D","\u222E","\u222F","\u2230"],props:{numArgs:0},handler(e){var{parser:t,funcName:n}=e,s=n;return s.length===1&&(s=Yp[s]),{type:"op",mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:s}},htmlBuilder:Vs,mathmlBuilder:Ma});var ld=(e,t)=>{var n,s,a=!1,o;e.type==="supsub"?(n=e.sup,s=e.sub,o=Me(e.base,"operatorname"),a=!0):o=Me(e,"operatorname");var r;if(o.body.length>0){for(var i=o.body.map(p=>{var c=p.text;return typeof c=="string"?{type:"textord",mode:p.mode,text:c}:p}),l=pt(i,t.withFont("mathrm"),!0),h=0;h<l.length;h++){var d=l[h];d instanceof Xt&&(d.text=d.text.replace(/\u2212/,"-").replace(/\u2217/,"*"))}r=P.makeSpan(["mop"],l,t)}else r=P.makeSpan(["mop"],[],t);return a?rd(r,n,s,t,t.style,0,0):r},Gp=(e,t)=>{for(var n=Pt(e.body,t.withFont("mathrm")),s=!0,a=0;a<n.length;a++){var o=n[a];if(!(o instanceof J.SpaceNode))if(o instanceof J.MathNode)switch(o.type){case"mi":case"mn":case"ms":case"mspace":case"mtext":break;case"mo":{var r=o.children[0];o.children.length===1&&r instanceof J.TextNode?r.text=r.text.replace(/\u2212/,"-").replace(/\u2217/,"*"):s=!1;break}default:s=!1}else s=!1}if(s){var i=n.map(d=>d.toText()).join("");n=[new J.TextNode(i)]}var l=new J.MathNode("mi",n);l.setAttribute("mathvariant","normal");var h=new J.MathNode("mo",[Zt("\u2061","text")]);return e.parentIsSupSub?new J.MathNode("mrow",[l,h]):J.newDocumentFragment([l,h])};le({type:"operatorname",names:["\\operatorname@","\\operatornamewithlimits"],props:{numArgs:1},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0];return{type:"operatorname",mode:n.mode,body:ot(a),alwaysHandleSupSub:s==="\\operatornamewithlimits",limits:!1,parentIsSupSub:!1}},htmlBuilder:ld,mathmlBuilder:Gp});v("\\operatorname","\\@ifstar\\operatornamewithlimits\\operatorname@");xs({type:"ordgroup",htmlBuilder(e,t){return e.semisimple?P.makeFragment(pt(e.body,t,!1)):P.makeSpan(["mord"],pt(e.body,t,!0),t)},mathmlBuilder(e,t){return ns(e.body,t,!0)}});le({type:"overline",names:["\\overline"],props:{numArgs:1},handler(e,t){var{parser:n}=e,s=t[0];return{type:"overline",mode:n.mode,body:s}},htmlBuilder(e,t){var n=Pe(e.body,t.havingCrampedStyle()),s=P.makeLineSpan("overline-line",t),a=t.fontMetrics().defaultRuleThickness,o=P.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n},{type:"kern",size:3*a},{type:"elem",elem:s},{type:"kern",size:a}]},t);return P.makeSpan(["mord","overline"],[o],t)},mathmlBuilder(e,t){var n=new J.MathNode("mo",[new J.TextNode("\u203E")]);n.setAttribute("stretchy","true");var s=new J.MathNode("mover",[We(e.body,t),n]);return s.setAttribute("accent","true"),s}});le({type:"phantom",names:["\\phantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"phantom",mode:n.mode,body:ot(s)}},htmlBuilder:(e,t)=>{var n=pt(e.body,t.withPhantom(),!1);return P.makeFragment(n)},mathmlBuilder:(e,t)=>{var n=Pt(e.body,t);return new J.MathNode("mphantom",n)}});le({type:"hphantom",names:["\\hphantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"hphantom",mode:n.mode,body:s}},htmlBuilder:(e,t)=>{var n=P.makeSpan([],[Pe(e.body,t.withPhantom())]);if(n.height=0,n.depth=0,n.children)for(var s=0;s<n.children.length;s++)n.children[s].height=0,n.children[s].depth=0;return n=P.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n}]},t),P.makeSpan(["mord"],[n],t)},mathmlBuilder:(e,t)=>{var n=Pt(ot(e.body),t),s=new J.MathNode("mphantom",n),a=new J.MathNode("mpadded",[s]);return a.setAttribute("height","0px"),a.setAttribute("depth","0px"),a}});le({type:"vphantom",names:["\\vphantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"vphantom",mode:n.mode,body:s}},htmlBuilder:(e,t)=>{var n=P.makeSpan(["inner"],[Pe(e.body,t.withPhantom())]),s=P.makeSpan(["fix"],[]);return P.makeSpan(["mord","rlap"],[n,s],t)},mathmlBuilder:(e,t)=>{var n=Pt(ot(e.body),t),s=new J.MathNode("mphantom",n),a=new J.MathNode("mpadded",[s]);return a.setAttribute("width","0px"),a}});le({type:"raisebox",names:["\\raisebox"],props:{numArgs:2,argTypes:["size","hbox"],allowedInText:!0},handler(e,t){var{parser:n}=e,s=Me(t[0],"size").value,a=t[1];return{type:"raisebox",mode:n.mode,dy:s,body:a}},htmlBuilder(e,t){var n=Pe(e.body,t),s=Je(e.dy,t);return P.makeVList({positionType:"shift",positionData:-s,children:[{type:"elem",elem:n}]},t)},mathmlBuilder(e,t){var n=new J.MathNode("mpadded",[We(e.body,t)]),s=e.dy.number+e.dy.unit;return n.setAttribute("voffset",s),n}});le({type:"internal",names:["\\relax"],props:{numArgs:0,allowedInText:!0,allowedInArgument:!0},handler(e){var{parser:t}=e;return{type:"internal",mode:t.mode}}});le({type:"rule",names:["\\rule"],props:{numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["size","size","size"]},handler(e,t,n){var{parser:s}=e,a=n[0],o=Me(t[0],"size"),r=Me(t[1],"size");return{type:"rule",mode:s.mode,shift:a&&Me(a,"size").value,width:o.value,height:r.value}},htmlBuilder(e,t){var n=P.makeSpan(["mord","rule"],[],t),s=Je(e.width,t),a=Je(e.height,t),o=e.shift?Je(e.shift,t):0;return n.style.borderRightWidth=se(s),n.style.borderTopWidth=se(a),n.style.bottom=se(o),n.width=s,n.height=a+o,n.depth=-o,n.maxFontSize=a*1.125*t.sizeMultiplier,n},mathmlBuilder(e,t){var n=Je(e.width,t),s=Je(e.height,t),a=e.shift?Je(e.shift,t):0,o=t.color&&t.getColor()||"black",r=new J.MathNode("mspace");r.setAttribute("mathbackground",o),r.setAttribute("width",se(n)),r.setAttribute("height",se(s));var i=new J.MathNode("mpadded",[r]);return a>=0?i.setAttribute("height",se(a)):(i.setAttribute("height",se(a)),i.setAttribute("depth",se(-a))),i.setAttribute("voffset",se(a)),i}});function hd(e,t,n){for(var s=pt(e,t,!1),a=t.sizeMultiplier/n.sizeMultiplier,o=0;o<s.length;o++){var r=s[o].classes.indexOf("sizing");r<0?Array.prototype.push.apply(s[o].classes,t.sizingClasses(n)):s[o].classes[r+1]==="reset-size"+t.size&&(s[o].classes[r+1]="reset-size"+n.size),s[o].height*=a,s[o].depth*=a}return P.makeFragment(s)}var rc=["\\tiny","\\sixptsize","\\scriptsize","\\footnotesize","\\small","\\normalsize","\\large","\\Large","\\LARGE","\\huge","\\Huge"],Qp=(e,t)=>{var n=t.havingSize(e.size);return hd(e.body,n,t)};le({type:"sizing",names:rc,props:{numArgs:0,allowedInText:!0},handler:(e,t)=>{var{breakOnTokenText:n,funcName:s,parser:a}=e,o=a.parseExpression(!1,n);return{type:"sizing",mode:a.mode,size:rc.indexOf(s)+1,body:o}},htmlBuilder:Qp,mathmlBuilder:(e,t)=>{var n=t.havingSize(e.size),s=Pt(e.body,n),a=new J.MathNode("mstyle",s);return a.setAttribute("mathsize",se(n.sizeMultiplier)),a}});le({type:"smash",names:["\\smash"],props:{numArgs:1,numOptionalArgs:1,allowedInText:!0},handler:(e,t,n)=>{var{parser:s}=e,a=!1,o=!1,r=n[0]&&Me(n[0],"ordgroup");if(r)for(var i="",l=0;l<r.body.length;++l){var h=r.body[l];if(i=h.text,i==="t")a=!0;else if(i==="b")o=!0;else{a=!1,o=!1;break}}else a=!0,o=!0;var d=t[0];return{type:"smash",mode:s.mode,body:d,smashHeight:a,smashDepth:o}},htmlBuilder:(e,t)=>{var n=P.makeSpan([],[Pe(e.body,t)]);if(!e.smashHeight&&!e.smashDepth)return n;if(e.smashHeight&&(n.height=0,n.children))for(var s=0;s<n.children.length;s++)n.children[s].height=0;if(e.smashDepth&&(n.depth=0,n.children))for(var a=0;a<n.children.length;a++)n.children[a].depth=0;var o=P.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n}]},t);return P.makeSpan(["mord"],[o],t)},mathmlBuilder:(e,t)=>{var n=new J.MathNode("mpadded",[We(e.body,t)]);return e.smashHeight&&n.setAttribute("height","0px"),e.smashDepth&&n.setAttribute("depth","0px"),n}});le({type:"sqrt",names:["\\sqrt"],props:{numArgs:1,numOptionalArgs:1},handler(e,t,n){var{parser:s}=e,a=n[0],o=t[0];return{type:"sqrt",mode:s.mode,body:o,index:a}},htmlBuilder(e,t){var n=Pe(e.body,t.havingCrampedStyle());n.height===0&&(n.height=t.fontMetrics().xHeight),n=P.wrapFragment(n,t);var s=t.fontMetrics(),a=s.defaultRuleThickness,o=a;t.style.id<ve.TEXT.id&&(o=t.fontMetrics().xHeight);var r=a+o/4,i=n.height+n.depth+r+a,{span:l,ruleWidth:h,advanceWidth:d}=Pn.sqrtImage(i,t),p=l.height-h;p>n.height+n.depth+r&&(r=(r+p-n.height-n.depth)/2);var c=l.height-n.height-r-h;n.style.paddingLeft=se(d);var m=P.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n,wrapperClasses:["svg-align"]},{type:"kern",size:-(n.height+c)},{type:"elem",elem:l},{type:"kern",size:h}]},t);if(e.index){var g=t.havingStyle(ve.SCRIPTSCRIPT),b=Pe(e.index,g,t),x=.6*(m.height-m.depth),T=P.makeVList({positionType:"shift",positionData:-x,children:[{type:"elem",elem:b}]},t),y=P.makeSpan(["root"],[T]);return P.makeSpan(["mord","sqrt"],[y,m],t)}else return P.makeSpan(["mord","sqrt"],[m],t)},mathmlBuilder(e,t){var{body:n,index:s}=e;return s?new J.MathNode("mroot",[We(n,t),We(s,t)]):new J.MathNode("msqrt",[We(n,t)])}});var ic={display:ve.DISPLAY,text:ve.TEXT,script:ve.SCRIPT,scriptscript:ve.SCRIPTSCRIPT};le({type:"styling",names:["\\displaystyle","\\textstyle","\\scriptstyle","\\scriptscriptstyle"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e,t){var{breakOnTokenText:n,funcName:s,parser:a}=e,o=a.parseExpression(!0,n),r=s.slice(1,s.length-5);return{type:"styling",mode:a.mode,style:r,body:o}},htmlBuilder(e,t){var n=ic[e.style],s=t.havingStyle(n).withFont("");return hd(e.body,s,t)},mathmlBuilder(e,t){var n=ic[e.style],s=t.havingStyle(n),a=Pt(e.body,s),o=new J.MathNode("mstyle",a),r={display:["0","true"],text:["0","false"],script:["1","false"],scriptscript:["2","false"]},i=r[e.style];return o.setAttribute("scriptlevel",i[0]),o.setAttribute("displaystyle",i[1]),o}});var Up=function(e,t){var n=e.base;if(n)if(n.type==="op"){var s=n.limits&&(t.style.size===ve.DISPLAY.size||n.alwaysHandleSupSub);return s?Vs:null}else if(n.type==="operatorname"){var a=n.alwaysHandleSupSub&&(t.style.size===ve.DISPLAY.size||n.limits);return a?ld:null}else{if(n.type==="accent")return we.isCharacterBox(n.base)?Ci:null;if(n.type==="horizBrace"){var o=!e.sub;return o===n.isOver?od:null}else return null}else return null};xs({type:"supsub",htmlBuilder(e,t){var n=Up(e,t);if(n)return n(e,t);var{base:s,sup:a,sub:o}=e,r=Pe(s,t),i,l,h=t.fontMetrics(),d=0,p=0,c=s&&we.isCharacterBox(s);if(a){var m=t.havingStyle(t.style.sup());i=Pe(a,m,t),c||(d=r.height-m.fontMetrics().supDrop*m.sizeMultiplier/t.sizeMultiplier)}if(o){var g=t.havingStyle(t.style.sub());l=Pe(o,g,t),c||(p=r.depth+g.fontMetrics().subDrop*g.sizeMultiplier/t.sizeMultiplier)}var b;t.style===ve.DISPLAY?b=h.sup1:t.style.cramped?b=h.sup3:b=h.sup2;var x=t.sizeMultiplier,T=se(.5/h.ptPerEm/x),y=null;if(l){var D=e.base&&e.base.type==="op"&&e.base.name&&(e.base.name==="\\oiint"||e.base.name==="\\oiiint");(r instanceof Xt||D)&&(y=se(-r.italic))}var R;if(i&&l){d=Math.max(d,b,i.depth+.25*h.xHeight),p=Math.max(p,h.sub2);var F=h.defaultRuleThickness,q=4*F;if(d-i.depth-(l.height-p)<q){p=q-(d-i.depth)+l.height;var j=.8*h.xHeight-(d-i.depth);j>0&&(d+=j,p-=j)}var N=[{type:"elem",elem:l,shift:p,marginRight:T,marginLeft:y},{type:"elem",elem:i,shift:-d,marginRight:T}];R=P.makeVList({positionType:"individualShift",children:N},t)}else if(l){p=Math.max(p,h.sub1,l.height-.8*h.xHeight);var ne=[{type:"elem",elem:l,marginLeft:y,marginRight:T}];R=P.makeVList({positionType:"shift",positionData:p,children:ne},t)}else if(i)d=Math.max(d,b,i.depth+.25*h.xHeight),R=P.makeVList({positionType:"shift",positionData:-d,children:[{type:"elem",elem:i,marginRight:T}]},t);else throw new Error("supsub must have either sup or sub.");var re=mi(r,"right")||"mord";return P.makeSpan([re],[r,P.makeSpan(["msupsub"],[R])],t)},mathmlBuilder(e,t){var n=!1,s,a;e.base&&e.base.type==="horizBrace"&&(a=!!e.sup,a===e.base.isOver&&(n=!0,s=e.base.isOver)),e.base&&(e.base.type==="op"||e.base.type==="operatorname")&&(e.base.parentIsSupSub=!0);var o=[We(e.base,t)];e.sub&&o.push(We(e.sub,t)),e.sup&&o.push(We(e.sup,t));var r;if(n)r=s?"mover":"munder";else if(e.sub)if(e.sup){var i=e.base;i&&i.type==="op"&&i.limits&&t.style===ve.DISPLAY||i&&i.type==="operatorname"&&i.alwaysHandleSupSub&&(t.style===ve.DISPLAY||i.limits)?r="munderover":r="msubsup"}else{var l=e.base;l&&l.type==="op"&&l.limits&&(t.style===ve.DISPLAY||l.alwaysHandleSupSub)||l&&l.type==="operatorname"&&l.alwaysHandleSupSub&&(l.limits||t.style===ve.DISPLAY)?r="munder":r="msub"}else{var h=e.base;h&&h.type==="op"&&h.limits&&(t.style===ve.DISPLAY||h.alwaysHandleSupSub)||h&&h.type==="operatorname"&&h.alwaysHandleSupSub&&(h.limits||t.style===ve.DISPLAY)?r="mover":r="msup"}return new J.MathNode(r,o)}});xs({type:"atom",htmlBuilder(e,t){return P.mathsym(e.text,e.mode,t,["m"+e.family])},mathmlBuilder(e,t){var n=new J.MathNode("mo",[Zt(e.text,e.mode)]);if(e.family==="bin"){var s=Si(e,t);s==="bold-italic"&&n.setAttribute("mathvariant",s)}else e.family==="punct"?n.setAttribute("separator","true"):(e.family==="open"||e.family==="close")&&n.setAttribute("stretchy","false");return n}});var cd={mi:"italic",mn:"normal",mtext:"normal"};xs({type:"mathord",htmlBuilder(e,t){return P.makeOrd(e,t,"mathord")},mathmlBuilder(e,t){var n=new J.MathNode("mi",[Zt(e.text,e.mode,t)]),s=Si(e,t)||"italic";return s!==cd[n.type]&&n.setAttribute("mathvariant",s),n}});xs({type:"textord",htmlBuilder(e,t){return P.makeOrd(e,t,"textord")},mathmlBuilder(e,t){var n=Zt(e.text,e.mode,t),s=Si(e,t)||"normal",a;return e.mode==="text"?a=new J.MathNode("mtext",[n]):/[0-9]/.test(e.text)?a=new J.MathNode("mn",[n]):e.text==="\\prime"?a=new J.MathNode("mo",[n]):a=new J.MathNode("mi",[n]),s!==cd[a.type]&&a.setAttribute("mathvariant",s),a}});var ii={"\\nobreak":"nobreak","\\allowbreak":"allowbreak"},li={" ":{},"\\ ":{},"~":{className:"nobreak"},"\\space":{},"\\nobreakspace":{className:"nobreak"}};xs({type:"spacing",htmlBuilder(e,t){if(li.hasOwnProperty(e.text)){var n=li[e.text].className||"";if(e.mode==="text"){var s=P.makeOrd(e,t,"textord");return s.classes.push(n),s}else return P.makeSpan(["mspace",n],[P.mathsym(e.text,e.mode,t)],t)}else{if(ii.hasOwnProperty(e.text))return P.makeSpan(["mspace",ii[e.text]],[],t);throw new X('Unknown type of space "'+e.text+'"')}},mathmlBuilder(e,t){var n;if(li.hasOwnProperty(e.text))n=new J.MathNode("mtext",[new J.TextNode("\xA0")]);else{if(ii.hasOwnProperty(e.text))return new J.MathNode("mspace");throw new X('Unknown type of space "'+e.text+'"')}return n}});var lc=()=>{var e=new J.MathNode("mtd",[]);return e.setAttribute("width","50%"),e};xs({type:"tag",mathmlBuilder(e,t){var n=new J.MathNode("mtable",[new J.MathNode("mtr",[lc(),new J.MathNode("mtd",[ns(e.body,t)]),lc(),new J.MathNode("mtd",[ns(e.tag,t)])])]);return n.setAttribute("width","100%"),n}});var hc={"\\text":void 0,"\\textrm":"textrm","\\textsf":"textsf","\\texttt":"texttt","\\textnormal":"textrm"},cc={"\\textbf":"textbf","\\textmd":"textmd"},Vp={"\\textit":"textit","\\textup":"textup"},dc=(e,t)=>{var n=e.font;if(n){if(hc[n])return t.withTextFontFamily(hc[n]);if(cc[n])return t.withTextFontWeight(cc[n]);if(n==="\\emph")return t.fontShape==="textit"?t.withTextFontShape("textup"):t.withTextFontShape("textit")}else return t;return t.withTextFontShape(Vp[n])};le({type:"text",names:["\\text","\\textrm","\\textsf","\\texttt","\\textnormal","\\textbf","\\textmd","\\textit","\\textup","\\emph"],props:{numArgs:1,argTypes:["text"],allowedInArgument:!0,allowedInText:!0},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];return{type:"text",mode:n.mode,body:ot(a),font:s}},htmlBuilder(e,t){var n=dc(e,t),s=pt(e.body,n,!0);return P.makeSpan(["mord","text"],s,n)},mathmlBuilder(e,t){var n=dc(e,t);return ns(e.body,n)}});le({type:"underline",names:["\\underline"],props:{numArgs:1,allowedInText:!0},handler(e,t){var{parser:n}=e;return{type:"underline",mode:n.mode,body:t[0]}},htmlBuilder(e,t){var n=Pe(e.body,t),s=P.makeLineSpan("underline-line",t),a=t.fontMetrics().defaultRuleThickness,o=P.makeVList({positionType:"top",positionData:n.height,children:[{type:"kern",size:a},{type:"elem",elem:s},{type:"kern",size:3*a},{type:"elem",elem:n}]},t);return P.makeSpan(["mord","underline"],[o],t)},mathmlBuilder(e,t){var n=new J.MathNode("mo",[new J.TextNode("\u203E")]);n.setAttribute("stretchy","true");var s=new J.MathNode("munder",[We(e.body,t),n]);return s.setAttribute("accentunder","true"),s}});le({type:"vcenter",names:["\\vcenter"],props:{numArgs:1,argTypes:["original"],allowedInText:!1},handler(e,t){var{parser:n}=e;return{type:"vcenter",mode:n.mode,body:t[0]}},htmlBuilder(e,t){var n=Pe(e.body,t),s=t.fontMetrics().axisHeight,a=.5*(n.height-s-(n.depth+s));return P.makeVList({positionType:"shift",positionData:a,children:[{type:"elem",elem:n}]},t)},mathmlBuilder(e,t){return new J.MathNode("mpadded",[We(e.body,t)],["vcenter"])}});le({type:"verb",names:["\\verb"],props:{numArgs:0,allowedInText:!0},handler(e,t,n){throw new X("\\verb ended by end of line instead of matching delimiter")},htmlBuilder(e,t){for(var n=uc(e),s=[],a=t.havingStyle(t.style.text()),o=0;o<n.length;o++){var r=n[o];r==="~"&&(r="\\textasciitilde"),s.push(P.makeSymbol(r,"Typewriter-Regular",e.mode,a,["mord","texttt"]))}return P.makeSpan(["mord","text"].concat(a.sizingClasses(t)),P.tryCombineChars(s),a)},mathmlBuilder(e,t){var n=new J.TextNode(uc(e)),s=new J.MathNode("mtext",[n]);return s.setAttribute("mathvariant","monospace"),s}});var uc=e=>e.body.replace(/ /g,e.star?"\u2423":"\xA0"),Zn=qc,dd=`[ \r
	]`,Kp="\\\\[a-zA-Z@]+",Jp="\\\\[^\uD800-\uDFFF]",Xp="("+Kp+")"+dd+"*",Zp=`\\\\(
|[ \r	]+
?)[ \r	]*`,yi="[\u0300-\u036F]",em=new RegExp(yi+"+$"),tm="("+dd+"+)|"+(Zp+"|")+"([!-\\[\\]-\u2027\u202A-\uD7FF\uF900-\uFFFF]"+(yi+"*")+"|[\uD800-\uDBFF][\uDC00-\uDFFF]"+(yi+"*")+"|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5"+("|"+Xp)+("|"+Jp+")"),pc=class{constructor(e,t){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=e,this.settings=t,this.tokenRegex=new RegExp(tm,"g"),this.catcodes={"%":14,"~":13}}setCatcode(e,t){this.catcodes[e]=t}lex(){var e=this.input,t=this.tokenRegex.lastIndex;if(t===e.length)return new gn("EOF",new on(this,t,t));var n=this.tokenRegex.exec(e);if(n===null||n.index!==t)throw new X("Unexpected character: '"+e[t]+"'",new gn(e[t],new on(this,t,t+1)));var s=n[6]||n[3]||(n[2]?"\\ ":" ");if(this.catcodes[s]===14){var a=e.indexOf(`
`,this.tokenRegex.lastIndex);return a===-1?(this.tokenRegex.lastIndex=e.length,this.settings.reportNonstrict("commentAtEnd","% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")):this.tokenRegex.lastIndex=a+1,this.lex()}return new gn(s,new on(this,t,this.tokenRegex.lastIndex))}},nm=class{constructor(e,t){e===void 0&&(e={}),t===void 0&&(t={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=t,this.builtins=e,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(this.undefStack.length===0)throw new X("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");var e=this.undefStack.pop();for(var t in e)e.hasOwnProperty(t)&&(e[t]==null?delete this.current[t]:this.current[t]=e[t])}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(e){return this.current.hasOwnProperty(e)||this.builtins.hasOwnProperty(e)}get(e){return this.current.hasOwnProperty(e)?this.current[e]:this.builtins[e]}set(e,t,n){if(n===void 0&&(n=!1),n){for(var s=0;s<this.undefStack.length;s++)delete this.undefStack[s][e];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][e]=t)}else{var a=this.undefStack[this.undefStack.length-1];a&&!a.hasOwnProperty(e)&&(a[e]=this.current[e])}t==null?delete this.current[e]:this.current[e]=t}},sm=ed;v("\\noexpand",function(e){var t=e.popToken();return e.isExpandable(t.text)&&(t.noexpand=!0,t.treatAsRelax=!0),{tokens:[t],numArgs:0}});v("\\expandafter",function(e){var t=e.popToken();return e.expandOnce(!0),{tokens:[t],numArgs:0}});v("\\@firstoftwo",function(e){var t=e.consumeArgs(2);return{tokens:t[0],numArgs:0}});v("\\@secondoftwo",function(e){var t=e.consumeArgs(2);return{tokens:t[1],numArgs:0}});v("\\@ifnextchar",function(e){var t=e.consumeArgs(3);e.consumeSpaces();var n=e.future();return t[0].length===1&&t[0][0].text===n.text?{tokens:t[1],numArgs:0}:{tokens:t[2],numArgs:0}});v("\\@ifstar","\\@ifnextchar *{\\@firstoftwo{#1}}");v("\\TextOrMath",function(e){var t=e.consumeArgs(2);return e.mode==="text"?{tokens:t[0],numArgs:0}:{tokens:t[1],numArgs:0}});var mc={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};v("\\char",function(e){var t=e.popToken(),n,s="";if(t.text==="'")n=8,t=e.popToken();else if(t.text==='"')n=16,t=e.popToken();else if(t.text==="`")if(t=e.popToken(),t.text[0]==="\\")s=t.text.charCodeAt(1);else{if(t.text==="EOF")throw new X("\\char` missing argument");s=t.text.charCodeAt(0)}else n=10;if(n){if(s=mc[t.text],s==null||s>=n)throw new X("Invalid base-"+n+" digit "+t.text);for(var a;(a=mc[e.future().text])!=null&&a<n;)s*=n,s+=a,e.popToken()}return"\\@char{"+s+"}"});var Pi=(e,t,n,s)=>{var a=e.consumeArg().tokens;if(a.length!==1)throw new X("\\newcommand's first argument must be a macro name");var o=a[0].text,r=e.isDefined(o);if(r&&!t)throw new X("\\newcommand{"+o+"} attempting to redefine "+(o+"; use \\renewcommand"));if(!r&&!n)throw new X("\\renewcommand{"+o+"} when command "+o+" does not yet exist; use \\newcommand");var i=0;if(a=e.consumeArg().tokens,a.length===1&&a[0].text==="["){for(var l="",h=e.expandNextToken();h.text!=="]"&&h.text!=="EOF";)l+=h.text,h=e.expandNextToken();if(!l.match(/^\s*[0-9]+\s*$/))throw new X("Invalid number of arguments: "+l);i=parseInt(l),a=e.consumeArg().tokens}return r&&s||e.macros.set(o,{tokens:a,numArgs:i}),""};v("\\newcommand",e=>Pi(e,!1,!0,!1));v("\\renewcommand",e=>Pi(e,!0,!1,!1));v("\\providecommand",e=>Pi(e,!0,!0,!0));v("\\message",e=>{var t=e.consumeArgs(1)[0];return console.log(t.reverse().map(n=>n.text).join("")),""});v("\\errmessage",e=>{var t=e.consumeArgs(1)[0];return console.error(t.reverse().map(n=>n.text).join("")),""});v("\\show",e=>{var t=e.popToken(),n=t.text;return console.log(t,e.macros.get(n),Zn[n],Ye.math[n],Ye.text[n]),""});v("\\bgroup","{");v("\\egroup","}");v("~","\\nobreakspace");v("\\lq","`");v("\\rq","'");v("\\aa","\\r a");v("\\AA","\\r A");v("\\textcopyright","\\html@mathml{\\textcircled{c}}{\\char`\xA9}");v("\\copyright","\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");v("\\textregistered","\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`\xAE}");v("\u212C","\\mathscr{B}");v("\u2130","\\mathscr{E}");v("\u2131","\\mathscr{F}");v("\u210B","\\mathscr{H}");v("\u2110","\\mathscr{I}");v("\u2112","\\mathscr{L}");v("\u2133","\\mathscr{M}");v("\u211B","\\mathscr{R}");v("\u212D","\\mathfrak{C}");v("\u210C","\\mathfrak{H}");v("\u2128","\\mathfrak{Z}");v("\\Bbbk","\\Bbb{k}");v("\xB7","\\cdotp");v("\\llap","\\mathllap{\\textrm{#1}}");v("\\rlap","\\mathrlap{\\textrm{#1}}");v("\\clap","\\mathclap{\\textrm{#1}}");v("\\mathstrut","\\vphantom{(}");v("\\underbar","\\underline{\\text{#1}}");v("\\not",'\\html@mathml{\\mathrel{\\mathrlap\\@not}}{\\char"338}');v("\\neq","\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`\u2260}}");v("\\ne","\\neq");v("\u2260","\\neq");v("\\notin","\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`\u2209}}");v("\u2209","\\notin");v("\u2258","\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`\u2258}}");v("\u2259","\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`\u2258}}");v("\u225A","\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`\u225A}}");v("\u225B","\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`\u225B}}");v("\u225D","\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`\u225D}}");v("\u225E","\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`\u225E}}");v("\u225F","\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`\u225F}}");v("\u27C2","\\perp");v("\u203C","\\mathclose{!\\mkern-0.8mu!}");v("\u220C","\\notni");v("\u231C","\\ulcorner");v("\u231D","\\urcorner");v("\u231E","\\llcorner");v("\u231F","\\lrcorner");v("\xA9","\\copyright");v("\xAE","\\textregistered");v("\uFE0F","\\textregistered");v("\\ulcorner",'\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');v("\\urcorner",'\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');v("\\llcorner",'\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');v("\\lrcorner",'\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');v("\\vdots","{\\varvdots\\rule{0pt}{15pt}}");v("\u22EE","\\vdots");v("\\varGamma","\\mathit{\\Gamma}");v("\\varDelta","\\mathit{\\Delta}");v("\\varTheta","\\mathit{\\Theta}");v("\\varLambda","\\mathit{\\Lambda}");v("\\varXi","\\mathit{\\Xi}");v("\\varPi","\\mathit{\\Pi}");v("\\varSigma","\\mathit{\\Sigma}");v("\\varUpsilon","\\mathit{\\Upsilon}");v("\\varPhi","\\mathit{\\Phi}");v("\\varPsi","\\mathit{\\Psi}");v("\\varOmega","\\mathit{\\Omega}");v("\\substack","\\begin{subarray}{c}#1\\end{subarray}");v("\\colon","\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");v("\\boxed","\\fbox{$\\displaystyle{#1}$}");v("\\iff","\\DOTSB\\;\\Longleftrightarrow\\;");v("\\implies","\\DOTSB\\;\\Longrightarrow\\;");v("\\impliedby","\\DOTSB\\;\\Longleftarrow\\;");v("\\dddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");v("\\ddddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");var fc={",":"\\dotsc","\\not":"\\dotsb","+":"\\dotsb","=":"\\dotsb","<":"\\dotsb",">":"\\dotsb","-":"\\dotsb","*":"\\dotsb",":":"\\dotsb","\\DOTSB":"\\dotsb","\\coprod":"\\dotsb","\\bigvee":"\\dotsb","\\bigwedge":"\\dotsb","\\biguplus":"\\dotsb","\\bigcap":"\\dotsb","\\bigcup":"\\dotsb","\\prod":"\\dotsb","\\sum":"\\dotsb","\\bigotimes":"\\dotsb","\\bigoplus":"\\dotsb","\\bigodot":"\\dotsb","\\bigsqcup":"\\dotsb","\\And":"\\dotsb","\\longrightarrow":"\\dotsb","\\Longrightarrow":"\\dotsb","\\longleftarrow":"\\dotsb","\\Longleftarrow":"\\dotsb","\\longleftrightarrow":"\\dotsb","\\Longleftrightarrow":"\\dotsb","\\mapsto":"\\dotsb","\\longmapsto":"\\dotsb","\\hookrightarrow":"\\dotsb","\\doteq":"\\dotsb","\\mathbin":"\\dotsb","\\mathrel":"\\dotsb","\\relbar":"\\dotsb","\\Relbar":"\\dotsb","\\xrightarrow":"\\dotsb","\\xleftarrow":"\\dotsb","\\DOTSI":"\\dotsi","\\int":"\\dotsi","\\oint":"\\dotsi","\\iint":"\\dotsi","\\iiint":"\\dotsi","\\iiiint":"\\dotsi","\\idotsint":"\\dotsi","\\DOTSX":"\\dotsx"};v("\\dots",function(e){var t="\\dotso",n=e.expandAfterFuture().text;return n in fc?t=fc[n]:(n.slice(0,4)==="\\not"||n in Ye.math&&we.contains(["bin","rel"],Ye.math[n].group))&&(t="\\dotsb"),t});var Oi={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};v("\\dotso",function(e){var t=e.future().text;return t in Oi?"\\ldots\\,":"\\ldots"});v("\\dotsc",function(e){var t=e.future().text;return t in Oi&&t!==","?"\\ldots\\,":"\\ldots"});v("\\cdots",function(e){var t=e.future().text;return t in Oi?"\\@cdots\\,":"\\@cdots"});v("\\dotsb","\\cdots");v("\\dotsm","\\cdots");v("\\dotsi","\\!\\cdots");v("\\dotsx","\\ldots\\,");v("\\DOTSI","\\relax");v("\\DOTSB","\\relax");v("\\DOTSX","\\relax");v("\\tmspace","\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");v("\\,","\\tmspace+{3mu}{.1667em}");v("\\thinspace","\\,");v("\\>","\\mskip{4mu}");v("\\:","\\tmspace+{4mu}{.2222em}");v("\\medspace","\\:");v("\\;","\\tmspace+{5mu}{.2777em}");v("\\thickspace","\\;");v("\\!","\\tmspace-{3mu}{.1667em}");v("\\negthinspace","\\!");v("\\negmedspace","\\tmspace-{4mu}{.2222em}");v("\\negthickspace","\\tmspace-{5mu}{.277em}");v("\\enspace","\\kern.5em ");v("\\enskip","\\hskip.5em\\relax");v("\\quad","\\hskip1em\\relax");v("\\qquad","\\hskip2em\\relax");v("\\tag","\\@ifstar\\tag@literal\\tag@paren");v("\\tag@paren","\\tag@literal{({#1})}");v("\\tag@literal",e=>{if(e.macros.get("\\df@tag"))throw new X("Multiple \\tag");return"\\gdef\\df@tag{\\text{#1}}"});v("\\bmod","\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");v("\\pod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");v("\\pmod","\\pod{{\\rm mod}\\mkern6mu#1}");v("\\mod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");v("\\newline","\\\\\\relax");v("\\TeX","\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");var ud=se(mn["Main-Regular"][84][1]-.7*mn["Main-Regular"][65][1]);v("\\LaTeX","\\textrm{\\html@mathml{"+("L\\kern-.36em\\raisebox{"+ud+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{LaTeX}}");v("\\KaTeX","\\textrm{\\html@mathml{"+("K\\kern-.17em\\raisebox{"+ud+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{KaTeX}}");v("\\hspace","\\@ifstar\\@hspacer\\@hspace");v("\\@hspace","\\hskip #1\\relax");v("\\@hspacer","\\rule{0pt}{0pt}\\hskip #1\\relax");v("\\ordinarycolon",":");v("\\vcentcolon","\\mathrel{\\mathop\\ordinarycolon}");v("\\dblcolon",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');v("\\coloneqq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');v("\\Coloneqq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');v("\\coloneq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');v("\\Coloneq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');v("\\eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');v("\\Eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');v("\\eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');v("\\Eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');v("\\colonapprox",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');v("\\Colonapprox",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');v("\\colonsim",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');v("\\Colonsim",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');v("\u2237","\\dblcolon");v("\u2239","\\eqcolon");v("\u2254","\\coloneqq");v("\u2255","\\eqqcolon");v("\u2A74","\\Coloneqq");v("\\ratio","\\vcentcolon");v("\\coloncolon","\\dblcolon");v("\\colonequals","\\coloneqq");v("\\coloncolonequals","\\Coloneqq");v("\\equalscolon","\\eqqcolon");v("\\equalscoloncolon","\\Eqqcolon");v("\\colonminus","\\coloneq");v("\\coloncolonminus","\\Coloneq");v("\\minuscolon","\\eqcolon");v("\\minuscoloncolon","\\Eqcolon");v("\\coloncolonapprox","\\Colonapprox");v("\\coloncolonsim","\\Colonsim");v("\\simcolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");v("\\simcoloncolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");v("\\approxcolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");v("\\approxcoloncolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");v("\\notni","\\html@mathml{\\not\\ni}{\\mathrel{\\char`\u220C}}");v("\\limsup","\\DOTSB\\operatorname*{lim\\,sup}");v("\\liminf","\\DOTSB\\operatorname*{lim\\,inf}");v("\\injlim","\\DOTSB\\operatorname*{inj\\,lim}");v("\\projlim","\\DOTSB\\operatorname*{proj\\,lim}");v("\\varlimsup","\\DOTSB\\operatorname*{\\overline{lim}}");v("\\varliminf","\\DOTSB\\operatorname*{\\underline{lim}}");v("\\varinjlim","\\DOTSB\\operatorname*{\\underrightarrow{lim}}");v("\\varprojlim","\\DOTSB\\operatorname*{\\underleftarrow{lim}}");v("\\gvertneqq","\\html@mathml{\\@gvertneqq}{\u2269}");v("\\lvertneqq","\\html@mathml{\\@lvertneqq}{\u2268}");v("\\ngeqq","\\html@mathml{\\@ngeqq}{\u2271}");v("\\ngeqslant","\\html@mathml{\\@ngeqslant}{\u2271}");v("\\nleqq","\\html@mathml{\\@nleqq}{\u2270}");v("\\nleqslant","\\html@mathml{\\@nleqslant}{\u2270}");v("\\nshortmid","\\html@mathml{\\@nshortmid}{\u2224}");v("\\nshortparallel","\\html@mathml{\\@nshortparallel}{\u2226}");v("\\nsubseteqq","\\html@mathml{\\@nsubseteqq}{\u2288}");v("\\nsupseteqq","\\html@mathml{\\@nsupseteqq}{\u2289}");v("\\varsubsetneq","\\html@mathml{\\@varsubsetneq}{\u228A}");v("\\varsubsetneqq","\\html@mathml{\\@varsubsetneqq}{\u2ACB}");v("\\varsupsetneq","\\html@mathml{\\@varsupsetneq}{\u228B}");v("\\varsupsetneqq","\\html@mathml{\\@varsupsetneqq}{\u2ACC}");v("\\imath","\\html@mathml{\\@imath}{\u0131}");v("\\jmath","\\html@mathml{\\@jmath}{\u0237}");v("\\llbracket","\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`\u27E6}}");v("\\rrbracket","\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`\u27E7}}");v("\u27E6","\\llbracket");v("\u27E7","\\rrbracket");v("\\lBrace","\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`\u2983}}");v("\\rBrace","\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`\u2984}}");v("\u2983","\\lBrace");v("\u2984","\\rBrace");v("\\minuso","\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`\u29B5}}");v("\u29B5","\\minuso");v("\\darr","\\downarrow");v("\\dArr","\\Downarrow");v("\\Darr","\\Downarrow");v("\\lang","\\langle");v("\\rang","\\rangle");v("\\uarr","\\uparrow");v("\\uArr","\\Uparrow");v("\\Uarr","\\Uparrow");v("\\N","\\mathbb{N}");v("\\R","\\mathbb{R}");v("\\Z","\\mathbb{Z}");v("\\alef","\\aleph");v("\\alefsym","\\aleph");v("\\Alpha","\\mathrm{A}");v("\\Beta","\\mathrm{B}");v("\\bull","\\bullet");v("\\Chi","\\mathrm{X}");v("\\clubs","\\clubsuit");v("\\cnums","\\mathbb{C}");v("\\Complex","\\mathbb{C}");v("\\Dagger","\\ddagger");v("\\diamonds","\\diamondsuit");v("\\empty","\\emptyset");v("\\Epsilon","\\mathrm{E}");v("\\Eta","\\mathrm{H}");v("\\exist","\\exists");v("\\harr","\\leftrightarrow");v("\\hArr","\\Leftrightarrow");v("\\Harr","\\Leftrightarrow");v("\\hearts","\\heartsuit");v("\\image","\\Im");v("\\infin","\\infty");v("\\Iota","\\mathrm{I}");v("\\isin","\\in");v("\\Kappa","\\mathrm{K}");v("\\larr","\\leftarrow");v("\\lArr","\\Leftarrow");v("\\Larr","\\Leftarrow");v("\\lrarr","\\leftrightarrow");v("\\lrArr","\\Leftrightarrow");v("\\Lrarr","\\Leftrightarrow");v("\\Mu","\\mathrm{M}");v("\\natnums","\\mathbb{N}");v("\\Nu","\\mathrm{N}");v("\\Omicron","\\mathrm{O}");v("\\plusmn","\\pm");v("\\rarr","\\rightarrow");v("\\rArr","\\Rightarrow");v("\\Rarr","\\Rightarrow");v("\\real","\\Re");v("\\reals","\\mathbb{R}");v("\\Reals","\\mathbb{R}");v("\\Rho","\\mathrm{P}");v("\\sdot","\\cdot");v("\\sect","\\S");v("\\spades","\\spadesuit");v("\\sub","\\subset");v("\\sube","\\subseteq");v("\\supe","\\supseteq");v("\\Tau","\\mathrm{T}");v("\\thetasym","\\vartheta");v("\\weierp","\\wp");v("\\Zeta","\\mathrm{Z}");v("\\argmin","\\DOTSB\\operatorname*{arg\\,min}");v("\\argmax","\\DOTSB\\operatorname*{arg\\,max}");v("\\plim","\\DOTSB\\mathop{\\operatorname{plim}}\\limits");v("\\bra","\\mathinner{\\langle{#1}|}");v("\\ket","\\mathinner{|{#1}\\rangle}");v("\\braket","\\mathinner{\\langle{#1}\\rangle}");v("\\Bra","\\left\\langle#1\\right|");v("\\Ket","\\left|#1\\right\\rangle");var pd=e=>t=>{var n=t.consumeArg().tokens,s=t.consumeArg().tokens,a=t.consumeArg().tokens,o=t.consumeArg().tokens,r=t.macros.get("|"),i=t.macros.get("\\|");t.macros.beginGroup();var l=p=>c=>{e&&(c.macros.set("|",r),a.length&&c.macros.set("\\|",i));var m=p;if(!p&&a.length){var g=c.future();g.text==="|"&&(c.popToken(),m=!0)}return{tokens:m?a:s,numArgs:0}};t.macros.set("|",l(!1)),a.length&&t.macros.set("\\|",l(!0));var h=t.consumeArg().tokens,d=t.expandTokens([...o,...h,...n]);return t.macros.endGroup(),{tokens:d.reverse(),numArgs:0}};v("\\bra@ket",pd(!1));v("\\bra@set",pd(!0));v("\\Braket","\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");v("\\Set","\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");v("\\set","\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");v("\\angln","{\\angl n}");v("\\blue","\\textcolor{##6495ed}{#1}");v("\\orange","\\textcolor{##ffa500}{#1}");v("\\pink","\\textcolor{##ff00af}{#1}");v("\\red","\\textcolor{##df0030}{#1}");v("\\green","\\textcolor{##28ae7b}{#1}");v("\\gray","\\textcolor{gray}{#1}");v("\\purple","\\textcolor{##9d38bd}{#1}");v("\\blueA","\\textcolor{##ccfaff}{#1}");v("\\blueB","\\textcolor{##80f6ff}{#1}");v("\\blueC","\\textcolor{##63d9ea}{#1}");v("\\blueD","\\textcolor{##11accd}{#1}");v("\\blueE","\\textcolor{##0c7f99}{#1}");v("\\tealA","\\textcolor{##94fff5}{#1}");v("\\tealB","\\textcolor{##26edd5}{#1}");v("\\tealC","\\textcolor{##01d1c1}{#1}");v("\\tealD","\\textcolor{##01a995}{#1}");v("\\tealE","\\textcolor{##208170}{#1}");v("\\greenA","\\textcolor{##b6ffb0}{#1}");v("\\greenB","\\textcolor{##8af281}{#1}");v("\\greenC","\\textcolor{##74cf70}{#1}");v("\\greenD","\\textcolor{##1fab54}{#1}");v("\\greenE","\\textcolor{##0d923f}{#1}");v("\\goldA","\\textcolor{##ffd0a9}{#1}");v("\\goldB","\\textcolor{##ffbb71}{#1}");v("\\goldC","\\textcolor{##ff9c39}{#1}");v("\\goldD","\\textcolor{##e07d10}{#1}");v("\\goldE","\\textcolor{##a75a05}{#1}");v("\\redA","\\textcolor{##fca9a9}{#1}");v("\\redB","\\textcolor{##ff8482}{#1}");v("\\redC","\\textcolor{##f9685d}{#1}");v("\\redD","\\textcolor{##e84d39}{#1}");v("\\redE","\\textcolor{##bc2612}{#1}");v("\\maroonA","\\textcolor{##ffbde0}{#1}");v("\\maroonB","\\textcolor{##ff92c6}{#1}");v("\\maroonC","\\textcolor{##ed5fa6}{#1}");v("\\maroonD","\\textcolor{##ca337c}{#1}");v("\\maroonE","\\textcolor{##9e034e}{#1}");v("\\purpleA","\\textcolor{##ddd7ff}{#1}");v("\\purpleB","\\textcolor{##c6b9fc}{#1}");v("\\purpleC","\\textcolor{##aa87ff}{#1}");v("\\purpleD","\\textcolor{##7854ab}{#1}");v("\\purpleE","\\textcolor{##543b78}{#1}");v("\\mintA","\\textcolor{##f5f9e8}{#1}");v("\\mintB","\\textcolor{##edf2df}{#1}");v("\\mintC","\\textcolor{##e0e5cc}{#1}");v("\\grayA","\\textcolor{##f6f7f7}{#1}");v("\\grayB","\\textcolor{##f0f1f2}{#1}");v("\\grayC","\\textcolor{##e3e5e6}{#1}");v("\\grayD","\\textcolor{##d6d8da}{#1}");v("\\grayE","\\textcolor{##babec2}{#1}");v("\\grayF","\\textcolor{##888d93}{#1}");v("\\grayG","\\textcolor{##626569}{#1}");v("\\grayH","\\textcolor{##3b3e40}{#1}");v("\\grayI","\\textcolor{##21242c}{#1}");v("\\kaBlue","\\textcolor{##314453}{#1}");v("\\kaGreen","\\textcolor{##71B307}{#1}");var md={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0},am=class{constructor(e,t,n){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=t,this.expansionCount=0,this.feed(e),this.macros=new nm(sm,t.macros),this.mode=n,this.stack=[]}feed(e){this.lexer=new pc(e,this.settings)}switchMode(e){this.mode=e}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return this.stack.length===0&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(e){this.stack.push(e)}pushTokens(e){this.stack.push(...e)}scanArgument(e){var t,n,s;if(e){if(this.consumeSpaces(),this.future().text!=="[")return null;t=this.popToken(),{tokens:s,end:n}=this.consumeArg(["]"])}else({tokens:s,start:t,end:n}=this.consumeArg());return this.pushToken(new gn("EOF",n.loc)),this.pushTokens(s),t.range(n,"")}consumeSpaces(){for(;;){var e=this.future();if(e.text===" ")this.stack.pop();else break}}consumeArg(e){var t=[],n=e&&e.length>0;n||this.consumeSpaces();var s=this.future(),a,o=0,r=0;do{if(a=this.popToken(),t.push(a),a.text==="{")++o;else if(a.text==="}"){if(--o,o===-1)throw new X("Extra }",a)}else if(a.text==="EOF")throw new X("Unexpected end of input in a macro argument, expected '"+(e&&n?e[r]:"}")+"'",a);if(e&&n)if((o===0||o===1&&e[r]==="{")&&a.text===e[r]){if(++r,r===e.length){t.splice(-r,r);break}}else r=0}while(o!==0||n);return s.text==="{"&&t[t.length-1].text==="}"&&(t.pop(),t.shift()),t.reverse(),{tokens:t,start:s,end:a}}consumeArgs(e,t){if(t){if(t.length!==e+1)throw new X("The length of delimiters doesn't match the number of args!");for(var n=t[0],s=0;s<n.length;s++){var a=this.popToken();if(n[s]!==a.text)throw new X("Use of the macro doesn't match its definition",a)}}for(var o=[],r=0;r<e;r++)o.push(this.consumeArg(t&&t[r+1]).tokens);return o}countExpansion(e){if(this.expansionCount+=e,this.expansionCount>this.settings.maxExpand)throw new X("Too many expansions: infinite loop or need to increase maxExpand setting")}expandOnce(e){var t=this.popToken(),n=t.text,s=t.noexpand?null:this._getExpansion(n);if(s==null||e&&s.unexpandable){if(e&&s==null&&n[0]==="\\"&&!this.isDefined(n))throw new X("Undefined control sequence: "+n);return this.pushToken(t),!1}this.countExpansion(1);var a=s.tokens,o=this.consumeArgs(s.numArgs,s.delimiters);if(s.numArgs){a=a.slice();for(var r=a.length-1;r>=0;--r){var i=a[r];if(i.text==="#"){if(r===0)throw new X("Incomplete placeholder at end of macro body",i);if(i=a[--r],i.text==="#")a.splice(r+1,1);else if(/^[1-9]$/.test(i.text))a.splice(r,2,...o[+i.text-1]);else throw new X("Not a valid argument number",i)}}}return this.pushTokens(a),a.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(this.expandOnce()===!1){var e=this.stack.pop();return e.treatAsRelax&&(e.text="\\relax"),e}throw new Error}expandMacro(e){return this.macros.has(e)?this.expandTokens([new gn(e)]):void 0}expandTokens(e){var t=[],n=this.stack.length;for(this.pushTokens(e);this.stack.length>n;)if(this.expandOnce(!0)===!1){var s=this.stack.pop();s.treatAsRelax&&(s.noexpand=!1,s.treatAsRelax=!1),t.push(s)}return this.countExpansion(t.length),t}expandMacroAsText(e){var t=this.expandMacro(e);return t&&t.map(n=>n.text).join("")}_getExpansion(e){var t=this.macros.get(e);if(t==null)return t;if(e.length===1){var n=this.lexer.catcodes[e];if(n!=null&&n!==13)return}var s=typeof t=="function"?t(this):t;if(typeof s=="string"){var a=0;if(s.indexOf("#")!==-1)for(var o=s.replace(/##/g,"");o.indexOf("#"+(a+1))!==-1;)++a;for(var r=new pc(s,this.settings),i=[],l=r.lex();l.text!=="EOF";)i.push(l),l=r.lex();i.reverse();var h={tokens:i,numArgs:a};return h}return s}isDefined(e){return this.macros.has(e)||Zn.hasOwnProperty(e)||Ye.math.hasOwnProperty(e)||Ye.text.hasOwnProperty(e)||md.hasOwnProperty(e)}isExpandable(e){var t=this.macros.get(e);return t!=null?typeof t=="string"||typeof t=="function"||!t.unexpandable:Zn.hasOwnProperty(e)&&!Zn[e].primitive}},gc=/^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,Ao=Object.freeze({"\u208A":"+","\u208B":"-","\u208C":"=","\u208D":"(","\u208E":")","\u2080":"0","\u2081":"1","\u2082":"2","\u2083":"3","\u2084":"4","\u2085":"5","\u2086":"6","\u2087":"7","\u2088":"8","\u2089":"9","\u2090":"a","\u2091":"e","\u2095":"h","\u1D62":"i","\u2C7C":"j","\u2096":"k","\u2097":"l","\u2098":"m","\u2099":"n","\u2092":"o","\u209A":"p","\u1D63":"r","\u209B":"s","\u209C":"t","\u1D64":"u","\u1D65":"v","\u2093":"x","\u1D66":"\u03B2","\u1D67":"\u03B3","\u1D68":"\u03C1","\u1D69":"\u03D5","\u1D6A":"\u03C7","\u207A":"+","\u207B":"-","\u207C":"=","\u207D":"(","\u207E":")","\u2070":"0","\xB9":"1","\xB2":"2","\xB3":"3","\u2074":"4","\u2075":"5","\u2076":"6","\u2077":"7","\u2078":"8","\u2079":"9","\u1D2C":"A","\u1D2E":"B","\u1D30":"D","\u1D31":"E","\u1D33":"G","\u1D34":"H","\u1D35":"I","\u1D36":"J","\u1D37":"K","\u1D38":"L","\u1D39":"M","\u1D3A":"N","\u1D3C":"O","\u1D3E":"P","\u1D3F":"R","\u1D40":"T","\u1D41":"U","\u2C7D":"V","\u1D42":"W","\u1D43":"a","\u1D47":"b","\u1D9C":"c","\u1D48":"d","\u1D49":"e","\u1DA0":"f","\u1D4D":"g",\u02B0:"h","\u2071":"i",\u02B2:"j","\u1D4F":"k",\u02E1:"l","\u1D50":"m",\u207F:"n","\u1D52":"o","\u1D56":"p",\u02B3:"r",\u02E2:"s","\u1D57":"t","\u1D58":"u","\u1D5B":"v",\u02B7:"w",\u02E3:"x",\u02B8:"y","\u1DBB":"z","\u1D5D":"\u03B2","\u1D5E":"\u03B3","\u1D5F":"\u03B4","\u1D60":"\u03D5","\u1D61":"\u03C7","\u1DBF":"\u03B8"}),hi={"\u0301":{text:"\\'",math:"\\acute"},"\u0300":{text:"\\`",math:"\\grave"},"\u0308":{text:'\\"',math:"\\ddot"},"\u0303":{text:"\\~",math:"\\tilde"},"\u0304":{text:"\\=",math:"\\bar"},"\u0306":{text:"\\u",math:"\\breve"},"\u030C":{text:"\\v",math:"\\check"},"\u0302":{text:"\\^",math:"\\hat"},"\u0307":{text:"\\.",math:"\\dot"},"\u030A":{text:"\\r",math:"\\mathring"},"\u030B":{text:"\\H"},"\u0327":{text:"\\c"}},wc={\u00E1:"a\u0301",\u00E0:"a\u0300",\u00E4:"a\u0308",\u01DF:"a\u0308\u0304",\u00E3:"a\u0303",\u0101:"a\u0304",\u0103:"a\u0306",\u1EAF:"a\u0306\u0301",\u1EB1:"a\u0306\u0300",\u1EB5:"a\u0306\u0303",\u01CE:"a\u030C",\u00E2:"a\u0302",\u1EA5:"a\u0302\u0301",\u1EA7:"a\u0302\u0300",\u1EAB:"a\u0302\u0303",\u0227:"a\u0307",\u01E1:"a\u0307\u0304",\u00E5:"a\u030A",\u01FB:"a\u030A\u0301",\u1E03:"b\u0307",\u0107:"c\u0301",\u1E09:"c\u0327\u0301",\u010D:"c\u030C",\u0109:"c\u0302",\u010B:"c\u0307",\u00E7:"c\u0327",\u010F:"d\u030C",\u1E0B:"d\u0307",\u1E11:"d\u0327",\u00E9:"e\u0301",\u00E8:"e\u0300",\u00EB:"e\u0308",\u1EBD:"e\u0303",\u0113:"e\u0304",\u1E17:"e\u0304\u0301",\u1E15:"e\u0304\u0300",\u0115:"e\u0306",\u1E1D:"e\u0327\u0306",\u011B:"e\u030C",\u00EA:"e\u0302",\u1EBF:"e\u0302\u0301",\u1EC1:"e\u0302\u0300",\u1EC5:"e\u0302\u0303",\u0117:"e\u0307",\u0229:"e\u0327",\u1E1F:"f\u0307",\u01F5:"g\u0301",\u1E21:"g\u0304",\u011F:"g\u0306",\u01E7:"g\u030C",\u011D:"g\u0302",\u0121:"g\u0307",\u0123:"g\u0327",\u1E27:"h\u0308",\u021F:"h\u030C",\u0125:"h\u0302",\u1E23:"h\u0307",\u1E29:"h\u0327",\u00ED:"i\u0301",\u00EC:"i\u0300",\u00EF:"i\u0308",\u1E2F:"i\u0308\u0301",\u0129:"i\u0303",\u012B:"i\u0304",\u012D:"i\u0306",\u01D0:"i\u030C",\u00EE:"i\u0302",\u01F0:"j\u030C",\u0135:"j\u0302",\u1E31:"k\u0301",\u01E9:"k\u030C",\u0137:"k\u0327",\u013A:"l\u0301",\u013E:"l\u030C",\u013C:"l\u0327",\u1E3F:"m\u0301",\u1E41:"m\u0307",\u0144:"n\u0301",\u01F9:"n\u0300",\u00F1:"n\u0303",\u0148:"n\u030C",\u1E45:"n\u0307",\u0146:"n\u0327",\u00F3:"o\u0301",\u00F2:"o\u0300",\u00F6:"o\u0308",\u022B:"o\u0308\u0304",\u00F5:"o\u0303",\u1E4D:"o\u0303\u0301",\u1E4F:"o\u0303\u0308",\u022D:"o\u0303\u0304",\u014D:"o\u0304",\u1E53:"o\u0304\u0301",\u1E51:"o\u0304\u0300",\u014F:"o\u0306",\u01D2:"o\u030C",\u00F4:"o\u0302",\u1ED1:"o\u0302\u0301",\u1ED3:"o\u0302\u0300",\u1ED7:"o\u0302\u0303",\u022F:"o\u0307",\u0231:"o\u0307\u0304",\u0151:"o\u030B",\u1E55:"p\u0301",\u1E57:"p\u0307",\u0155:"r\u0301",\u0159:"r\u030C",\u1E59:"r\u0307",\u0157:"r\u0327",\u015B:"s\u0301",\u1E65:"s\u0301\u0307",\u0161:"s\u030C",\u1E67:"s\u030C\u0307",\u015D:"s\u0302",\u1E61:"s\u0307",\u015F:"s\u0327",\u1E97:"t\u0308",\u0165:"t\u030C",\u1E6B:"t\u0307",\u0163:"t\u0327",\u00FA:"u\u0301",\u00F9:"u\u0300",\u00FC:"u\u0308",\u01D8:"u\u0308\u0301",\u01DC:"u\u0308\u0300",\u01D6:"u\u0308\u0304",\u01DA:"u\u0308\u030C",\u0169:"u\u0303",\u1E79:"u\u0303\u0301",\u016B:"u\u0304",\u1E7B:"u\u0304\u0308",\u016D:"u\u0306",\u01D4:"u\u030C",\u00FB:"u\u0302",\u016F:"u\u030A",\u0171:"u\u030B",\u1E7D:"v\u0303",\u1E83:"w\u0301",\u1E81:"w\u0300",\u1E85:"w\u0308",\u0175:"w\u0302",\u1E87:"w\u0307",\u1E98:"w\u030A",\u1E8D:"x\u0308",\u1E8B:"x\u0307",\u00FD:"y\u0301",\u1EF3:"y\u0300",\u00FF:"y\u0308",\u1EF9:"y\u0303",\u0233:"y\u0304",\u0177:"y\u0302",\u1E8F:"y\u0307",\u1E99:"y\u030A",\u017A:"z\u0301",\u017E:"z\u030C",\u1E91:"z\u0302",\u017C:"z\u0307",\u00C1:"A\u0301",\u00C0:"A\u0300",\u00C4:"A\u0308",\u01DE:"A\u0308\u0304",\u00C3:"A\u0303",\u0100:"A\u0304",\u0102:"A\u0306",\u1EAE:"A\u0306\u0301",\u1EB0:"A\u0306\u0300",\u1EB4:"A\u0306\u0303",\u01CD:"A\u030C",\u00C2:"A\u0302",\u1EA4:"A\u0302\u0301",\u1EA6:"A\u0302\u0300",\u1EAA:"A\u0302\u0303",\u0226:"A\u0307",\u01E0:"A\u0307\u0304",\u00C5:"A\u030A",\u01FA:"A\u030A\u0301",\u1E02:"B\u0307",\u0106:"C\u0301",\u1E08:"C\u0327\u0301",\u010C:"C\u030C",\u0108:"C\u0302",\u010A:"C\u0307",\u00C7:"C\u0327",\u010E:"D\u030C",\u1E0A:"D\u0307",\u1E10:"D\u0327",\u00C9:"E\u0301",\u00C8:"E\u0300",\u00CB:"E\u0308",\u1EBC:"E\u0303",\u0112:"E\u0304",\u1E16:"E\u0304\u0301",\u1E14:"E\u0304\u0300",\u0114:"E\u0306",\u1E1C:"E\u0327\u0306",\u011A:"E\u030C",\u00CA:"E\u0302",\u1EBE:"E\u0302\u0301",\u1EC0:"E\u0302\u0300",\u1EC4:"E\u0302\u0303",\u0116:"E\u0307",\u0228:"E\u0327",\u1E1E:"F\u0307",\u01F4:"G\u0301",\u1E20:"G\u0304",\u011E:"G\u0306",\u01E6:"G\u030C",\u011C:"G\u0302",\u0120:"G\u0307",\u0122:"G\u0327",\u1E26:"H\u0308",\u021E:"H\u030C",\u0124:"H\u0302",\u1E22:"H\u0307",\u1E28:"H\u0327",\u00CD:"I\u0301",\u00CC:"I\u0300",\u00CF:"I\u0308",\u1E2E:"I\u0308\u0301",\u0128:"I\u0303",\u012A:"I\u0304",\u012C:"I\u0306",\u01CF:"I\u030C",\u00CE:"I\u0302",\u0130:"I\u0307",\u0134:"J\u0302",\u1E30:"K\u0301",\u01E8:"K\u030C",\u0136:"K\u0327",\u0139:"L\u0301",\u013D:"L\u030C",\u013B:"L\u0327",\u1E3E:"M\u0301",\u1E40:"M\u0307",\u0143:"N\u0301",\u01F8:"N\u0300",\u00D1:"N\u0303",\u0147:"N\u030C",\u1E44:"N\u0307",\u0145:"N\u0327",\u00D3:"O\u0301",\u00D2:"O\u0300",\u00D6:"O\u0308",\u022A:"O\u0308\u0304",\u00D5:"O\u0303",\u1E4C:"O\u0303\u0301",\u1E4E:"O\u0303\u0308",\u022C:"O\u0303\u0304",\u014C:"O\u0304",\u1E52:"O\u0304\u0301",\u1E50:"O\u0304\u0300",\u014E:"O\u0306",\u01D1:"O\u030C",\u00D4:"O\u0302",\u1ED0:"O\u0302\u0301",\u1ED2:"O\u0302\u0300",\u1ED6:"O\u0302\u0303",\u022E:"O\u0307",\u0230:"O\u0307\u0304",\u0150:"O\u030B",\u1E54:"P\u0301",\u1E56:"P\u0307",\u0154:"R\u0301",\u0158:"R\u030C",\u1E58:"R\u0307",\u0156:"R\u0327",\u015A:"S\u0301",\u1E64:"S\u0301\u0307",\u0160:"S\u030C",\u1E66:"S\u030C\u0307",\u015C:"S\u0302",\u1E60:"S\u0307",\u015E:"S\u0327",\u0164:"T\u030C",\u1E6A:"T\u0307",\u0162:"T\u0327",\u00DA:"U\u0301",\u00D9:"U\u0300",\u00DC:"U\u0308",\u01D7:"U\u0308\u0301",\u01DB:"U\u0308\u0300",\u01D5:"U\u0308\u0304",\u01D9:"U\u0308\u030C",\u0168:"U\u0303",\u1E78:"U\u0303\u0301",\u016A:"U\u0304",\u1E7A:"U\u0304\u0308",\u016C:"U\u0306",\u01D3:"U\u030C",\u00DB:"U\u0302",\u016E:"U\u030A",\u0170:"U\u030B",\u1E7C:"V\u0303",\u1E82:"W\u0301",\u1E80:"W\u0300",\u1E84:"W\u0308",\u0174:"W\u0302",\u1E86:"W\u0307",\u1E8C:"X\u0308",\u1E8A:"X\u0307",\u00DD:"Y\u0301",\u1EF2:"Y\u0300",\u0178:"Y\u0308",\u1EF8:"Y\u0303",\u0232:"Y\u0304",\u0176:"Y\u0302",\u1E8E:"Y\u0307",\u0179:"Z\u0301",\u017D:"Z\u030C",\u1E90:"Z\u0302",\u017B:"Z\u0307",\u03AC:"\u03B1\u0301",\u1F70:"\u03B1\u0300",\u1FB1:"\u03B1\u0304",\u1FB0:"\u03B1\u0306",\u03AD:"\u03B5\u0301",\u1F72:"\u03B5\u0300",\u03AE:"\u03B7\u0301",\u1F74:"\u03B7\u0300",\u03AF:"\u03B9\u0301",\u1F76:"\u03B9\u0300",\u03CA:"\u03B9\u0308",\u0390:"\u03B9\u0308\u0301",\u1FD2:"\u03B9\u0308\u0300",\u1FD1:"\u03B9\u0304",\u1FD0:"\u03B9\u0306",\u03CC:"\u03BF\u0301",\u1F78:"\u03BF\u0300",\u03CD:"\u03C5\u0301",\u1F7A:"\u03C5\u0300",\u03CB:"\u03C5\u0308",\u03B0:"\u03C5\u0308\u0301",\u1FE2:"\u03C5\u0308\u0300",\u1FE1:"\u03C5\u0304",\u1FE0:"\u03C5\u0306",\u03CE:"\u03C9\u0301",\u1F7C:"\u03C9\u0300",\u038E:"\u03A5\u0301",\u1FEA:"\u03A5\u0300",\u03AB:"\u03A5\u0308",\u1FE9:"\u03A5\u0304",\u1FE8:"\u03A5\u0306",\u038F:"\u03A9\u0301",\u1FFA:"\u03A9\u0300"},fd=class gd{constructor(t,n){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode="math",this.gullet=new am(t,n,this.mode),this.settings=n,this.leftrightDepth=0}expect(t,n){if(n===void 0&&(n=!0),this.fetch().text!==t)throw new X("Expected '"+t+"', got '"+this.fetch().text+"'",this.fetch());n&&this.consume()}consume(){this.nextToken=null}fetch(){return this.nextToken==null&&(this.nextToken=this.gullet.expandNextToken()),this.nextToken}switchMode(t){this.mode=t,this.gullet.switchMode(t)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set("\\color","\\textcolor");try{var t=this.parseExpression(!1);return this.expect("EOF"),this.settings.globalGroup||this.gullet.endGroup(),t}finally{this.gullet.endGroups()}}subparse(t){var n=this.nextToken;this.consume(),this.gullet.pushToken(new gn("}")),this.gullet.pushTokens(t);var s=this.parseExpression(!1);return this.expect("}"),this.nextToken=n,s}parseExpression(t,n){for(var s=[];;){this.mode==="math"&&this.consumeSpaces();var a=this.fetch();if(gd.endOfExpression.indexOf(a.text)!==-1||n&&a.text===n||t&&Zn[a.text]&&Zn[a.text].infix)break;var o=this.parseAtom(n);if(o){if(o.type==="internal")continue}else break;s.push(o)}return this.mode==="text"&&this.formLigatures(s),this.handleInfixNodes(s)}handleInfixNodes(t){for(var n=-1,s,a=0;a<t.length;a++)if(t[a].type==="infix"){if(n!==-1)throw new X("only one infix operator per group",t[a].token);n=a,s=t[a].replaceWith}if(n!==-1&&s){var o,r,i=t.slice(0,n),l=t.slice(n+1);i.length===1&&i[0].type==="ordgroup"?o=i[0]:o={type:"ordgroup",mode:this.mode,body:i},l.length===1&&l[0].type==="ordgroup"?r=l[0]:r={type:"ordgroup",mode:this.mode,body:l};var h;return s==="\\\\abovefrac"?h=this.callFunction(s,[o,t[n],r],[]):h=this.callFunction(s,[o,r],[]),[h]}else return t}handleSupSubscript(t){var n=this.fetch(),s=n.text;this.consume(),this.consumeSpaces();var a;do{var o;a=this.parseGroup(t)}while(((o=a)==null?void 0:o.type)==="internal");if(!a)throw new X("Expected group after '"+s+"'",n);return a}formatUnsupportedCmd(t){for(var n=[],s=0;s<t.length;s++)n.push({type:"textord",mode:"text",text:t[s]});var a={type:"text",mode:this.mode,body:n},o={type:"color",mode:this.mode,color:this.settings.errorColor,body:[a]};return o}parseAtom(t){var n=this.parseGroup("atom",t);if(n?.type==="internal"||this.mode==="text")return n;for(var s,a;;){this.consumeSpaces();var o=this.fetch();if(o.text==="\\limits"||o.text==="\\nolimits"){if(n&&n.type==="op"){var r=o.text==="\\limits";n.limits=r,n.alwaysHandleSupSub=!0}else if(n&&n.type==="operatorname")n.alwaysHandleSupSub&&(n.limits=o.text==="\\limits");else throw new X("Limit controls must follow a math operator",o);this.consume()}else if(o.text==="^"){if(s)throw new X("Double superscript",o);s=this.handleSupSubscript("superscript")}else if(o.text==="_"){if(a)throw new X("Double subscript",o);a=this.handleSupSubscript("subscript")}else if(o.text==="'"){if(s)throw new X("Double superscript",o);var i={type:"textord",mode:this.mode,text:"\\prime"},l=[i];for(this.consume();this.fetch().text==="'";)l.push(i),this.consume();this.fetch().text==="^"&&l.push(this.handleSupSubscript("superscript")),s={type:"ordgroup",mode:this.mode,body:l}}else if(Ao[o.text]){var h=gc.test(o.text),d=[];for(d.push(new gn(Ao[o.text])),this.consume();;){var p=this.fetch().text;if(!Ao[p]||gc.test(p)!==h)break;d.unshift(new gn(Ao[p])),this.consume()}var c=this.subparse(d);h?a={type:"ordgroup",mode:"math",body:c}:s={type:"ordgroup",mode:"math",body:c}}else break}return s||a?{type:"supsub",mode:this.mode,base:n,sup:s,sub:a}:n}parseFunction(t,n){var s=this.fetch(),a=s.text,o=Zn[a];if(!o)return null;if(this.consume(),n&&n!=="atom"&&!o.allowedInArgument)throw new X("Got function '"+a+"' with no arguments"+(n?" as "+n:""),s);if(this.mode==="text"&&!o.allowedInText)throw new X("Can't use function '"+a+"' in text mode",s);if(this.mode==="math"&&o.allowedInMath===!1)throw new X("Can't use function '"+a+"' in math mode",s);var{args:r,optArgs:i}=this.parseArguments(a,o);return this.callFunction(a,r,i,s,t)}callFunction(t,n,s,a,o){var r={funcName:t,parser:this,token:a,breakOnTokenText:o},i=Zn[t];if(i&&i.handler)return i.handler(r,n,s);throw new X("No function handler for "+t)}parseArguments(t,n){var s=n.numArgs+n.numOptionalArgs;if(s===0)return{args:[],optArgs:[]};for(var a=[],o=[],r=0;r<s;r++){var i=n.argTypes&&n.argTypes[r],l=r<n.numOptionalArgs;(n.primitive&&i==null||n.type==="sqrt"&&r===1&&o[0]==null)&&(i="primitive");var h=this.parseGroupOfType("argument to '"+t+"'",i,l);if(l)o.push(h);else if(h!=null)a.push(h);else throw new X("Null argument, please report this as a bug")}return{args:a,optArgs:o}}parseGroupOfType(t,n,s){switch(n){case"color":return this.parseColorGroup(s);case"size":return this.parseSizeGroup(s);case"url":return this.parseUrlGroup(s);case"math":case"text":return this.parseArgumentGroup(s,n);case"hbox":{var a=this.parseArgumentGroup(s,"text");return a!=null?{type:"styling",mode:a.mode,body:[a],style:"text"}:null}case"raw":{var o=this.parseStringGroup("raw",s);return o!=null?{type:"raw",mode:"text",string:o.text}:null}case"primitive":{if(s)throw new X("A primitive argument cannot be optional");var r=this.parseGroup(t);if(r==null)throw new X("Expected group as "+t,this.fetch());return r}case"original":case null:case void 0:return this.parseArgumentGroup(s);default:throw new X("Unknown group type as "+t,this.fetch())}}consumeSpaces(){for(;this.fetch().text===" ";)this.consume()}parseStringGroup(t,n){var s=this.gullet.scanArgument(n);if(s==null)return null;for(var a="",o;(o=this.fetch()).text!=="EOF";)a+=o.text,this.consume();return this.consume(),s.text=a,s}parseRegexGroup(t,n){for(var s=this.fetch(),a=s,o="",r;(r=this.fetch()).text!=="EOF"&&t.test(o+r.text);)a=r,o+=a.text,this.consume();if(o==="")throw new X("Invalid "+n+": '"+s.text+"'",s);return s.range(a,o)}parseColorGroup(t){var n=this.parseStringGroup("color",t);if(n==null)return null;var s=/^(#[a-f0-9]{3}|#?[a-f0-9]{6}|[a-z]+)$/i.exec(n.text);if(!s)throw new X("Invalid color: '"+n.text+"'",n);var a=s[0];return/^[0-9a-f]{6}$/i.test(a)&&(a="#"+a),{type:"color-token",mode:this.mode,color:a}}parseSizeGroup(t){var n,s=!1;if(this.gullet.consumeSpaces(),!t&&this.gullet.future().text!=="{"?n=this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,"size"):n=this.parseStringGroup("size",t),!n)return null;!t&&n.text.length===0&&(n.text="0pt",s=!0);var a=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(n.text);if(!a)throw new X("Invalid size: '"+n.text+"'",n);var o={number:+(a[1]+a[2]),unit:a[3]};if(!Tc(o))throw new X("Invalid unit: '"+o.unit+"'",n);return{type:"size",mode:this.mode,value:o,isBlank:s}}parseUrlGroup(t){this.gullet.lexer.setCatcode("%",13),this.gullet.lexer.setCatcode("~",12);var n=this.parseStringGroup("url",t);if(this.gullet.lexer.setCatcode("%",14),this.gullet.lexer.setCatcode("~",13),n==null)return null;var s=n.text.replace(/\\([#$%&~_^{}])/g,"$1");return{type:"url",mode:this.mode,url:s}}parseArgumentGroup(t,n){var s=this.gullet.scanArgument(t);if(s==null)return null;var a=this.mode;n&&this.switchMode(n),this.gullet.beginGroup();var o=this.parseExpression(!1,"EOF");this.expect("EOF"),this.gullet.endGroup();var r={type:"ordgroup",mode:this.mode,loc:s.loc,body:o};return n&&this.switchMode(a),r}parseGroup(t,n){var s=this.fetch(),a=s.text,o;if(a==="{"||a==="\\begingroup"){this.consume();var r=a==="{"?"}":"\\endgroup";this.gullet.beginGroup();var i=this.parseExpression(!1,r),l=this.fetch();this.expect(r),this.gullet.endGroup(),o={type:"ordgroup",mode:this.mode,loc:on.range(s,l),body:i,semisimple:a==="\\begingroup"||void 0}}else if(o=this.parseFunction(n,t)||this.parseSymbol(),o==null&&a[0]==="\\"&&!md.hasOwnProperty(a)){if(this.settings.throwOnError)throw new X("Undefined control sequence: "+a,s);o=this.formatUnsupportedCmd(a),this.consume()}return o}formLigatures(t){for(var n=t.length-1,s=0;s<n;++s){var a=t[s],o=a.text;o==="-"&&t[s+1].text==="-"&&(s+1<n&&t[s+2].text==="-"?(t.splice(s,3,{type:"textord",mode:"text",loc:on.range(a,t[s+2]),text:"---"}),n-=2):(t.splice(s,2,{type:"textord",mode:"text",loc:on.range(a,t[s+1]),text:"--"}),n-=1)),(o==="'"||o==="`")&&t[s+1].text===o&&(t.splice(s,2,{type:"textord",mode:"text",loc:on.range(a,t[s+1]),text:o+o}),n-=1)}}parseSymbol(){var t=this.fetch(),n=t.text;if(/^\\verb[^a-zA-Z]/.test(n)){this.consume();var s=n.slice(5),a=s.charAt(0)==="*";if(a&&(s=s.slice(1)),s.length<2||s.charAt(0)!==s.slice(-1))throw new X(`\\verb assertion failed --
                    please report what input caused this bug`);return s=s.slice(1,-1),{type:"verb",mode:"text",body:s,star:a}}wc.hasOwnProperty(n[0])&&!Ye[this.mode][n[0]]&&(this.settings.strict&&this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Accented Unicode text character "'+n[0]+'" used in math mode',t),n=wc[n[0]]+n.slice(1));var o=em.exec(n);o&&(n=n.substring(0,o.index),n==="i"?n="\u0131":n==="j"&&(n="\u0237"));var r;if(Ye[this.mode][n]){this.settings.strict&&this.mode==="math"&&pi.indexOf(n)>=0&&this.settings.reportNonstrict("unicodeTextInMathMode",'Latin-1/Unicode text character "'+n[0]+'" used in math mode',t);var i=Ye[this.mode][n].group,l=on.range(t),h;if(G0.hasOwnProperty(i)){var d=i;h={type:"atom",mode:this.mode,family:d,loc:l,text:n}}else h={type:i,mode:this.mode,loc:l,text:n};r=h}else if(n.charCodeAt(0)>=128)this.settings.strict&&(xc(n.charCodeAt(0))?this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Unicode text character "'+n[0]+'" used in math mode',t):this.settings.reportNonstrict("unknownSymbol",'Unrecognized Unicode character "'+n[0]+'"'+(" ("+n.charCodeAt(0)+")"),t)),r={type:"textord",mode:"text",loc:on.range(t),text:n};else return null;if(this.consume(),o)for(var p=0;p<o[0].length;p++){var c=o[0][p];if(!hi[c])throw new X("Unknown accent ' "+c+"'",t);var m=hi[c][this.mode]||hi[c].text;if(!m)throw new X("Accent "+c+" unsupported in "+this.mode+" mode",t);r={type:"accent",mode:this.mode,loc:on.range(t),label:m,isStretchy:!1,isShifty:!0,base:r}}return r}};fd.endOfExpression=["}","\\endgroup","\\end","\\right","&"];var Ri=function(e,t){if(!(typeof e=="string"||e instanceof String))throw new TypeError("KaTeX can only parse string typed expression");var n=new fd(e,t);delete n.gullet.macros.current["\\df@tag"];var s=n.parse();if(delete n.gullet.macros.current["\\current@color"],delete n.gullet.macros.current["\\color"],n.gullet.macros.get("\\df@tag")){if(!t.displayMode)throw new X("\\tag works only in display equations");s=[{type:"tag",mode:"text",body:s,tag:n.subparse([new gn("\\df@tag")])}]}return s},wd=function(e,t,n){t.textContent="";var s=Li(e,n).toNode();t.appendChild(s)};typeof document<"u"&&document.compatMode!=="CSS1Compat"&&(typeof console<"u"&&console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."),wd=function(){throw new X("KaTeX doesn't work in quirks mode.")});var om=function(e,t){var n=Li(e,t).toMarkup();return n},rm=function(e,t){var n=new bi(t);return Ri(e,n)},yd=function(e,t,n){if(n.throwOnError||!(e instanceof X))throw e;var s=P.makeSpan(["katex-error"],[new Xt(t)]);return s.setAttribute("title",e.toString()),s.setAttribute("style","color:"+n.errorColor),s},Li=function(e,t){var n=new bi(t);try{var s=Ri(e,n);return fp(s,e,n)}catch(a){return yd(a,e,n)}},im=function(e,t){var n=new bi(t);try{var s=Ri(e,n);return gp(s,e,n)}catch(a){return yd(a,e,n)}},lm="0.16.22",hm={Span:Ea,Anchor:xi,SymbolNode:Xt,SvgNode:On,PathNode:ts,LineNode:ui},bd={version:lm,render:wd,renderToString:om,ParseError:X,SETTINGS_SCHEMA:Co,__parse:rm,__renderToDomTree:Li,__renderToHTMLTree:im,__setFontMetrics:L0,__defineSymbol:u,__defineFunction:le,__defineMacro:v,__domTree:hm};var kd=e=>ye(e).replace(/^<p>([\s\S]*)<\/p>$/,"$1"),vd="```",Ia=(e,t)=>`<${e}>${t.map(n=>`<li>${kd(n)}</li>`).join("")}</${e}>`,Bi=(e,t)=>`<a href="${O(e)}" target="_blank" rel="noopener">${t}</a>`;function xd(e,t){e.innerHTML=`<section class="hero"><h1>Projects</h1>
      <p class="muted">The course is built on these projects. Each one uses the data structures from the ones before it. Projects 6 to 10 are written here, in the site's editor. The others are in VS Code for now: do <a href="#setup">Setup, Part 1</a> first.</p></section>
    ${[["Analysis of algorithms","Do these after Project 5 and before Project 6. Each page teaches what it needs, with figures to step through.",ys.filter(n=>!n.unit)],["Elementary sorts","Do these after Project 7 and before Project 8. Each page teaches what it needs, with figures to step through.",ys.filter(n=>n.unit==="sorts")],["Mergesort","Do these after the labs on elementary sorts and before Project 8. Lab 13 has the idea that Project 8 needs.",ys.filter(n=>n.unit==="merge")],["Quicksort","Do these after the labs on mergesort. Lab 15 comes first, because the other three build on it.",ys.filter(n=>n.unit==="quick")]].map(([n,s,a])=>`<section class="panel"><h2>Labs: ${n.toLowerCase()}</h2><p class="muted">${s}</p><ol class="questlist">${a.map(o=>`<li><a href="#work-${o.task}"><span class="qdate">Lab ${o.n}</span><span class="qname">${O(o.title)}<br><span class="small muted">${O(o.topic)}</span></span></a></li>`).join("")}</ol></section>`).join("")}
    <section class="panel"><ol class="questlist">${Ds.map(n=>{let s=t.stats("p"+n.n);return`<li><a href="#project-${n.n}"><span class="qdate">${O(n.day||"Project "+n.n)}</span><span class="qname">${O(n.title)}<br><span class="small muted">${O(n.topic)}</span></span><span class="qmeta">${s.seen} of ${s.total} reviewed</span></a></li>`}).join("")}</ol></section>`}function $d(e,t,n){let s=Ds.findIndex(m=>m.n===t);if(s<0){location.hash="projects";return}let a=Ds[s],o=Ds[s-1],r=Ds[s+1],i=co[a.n],l=`https://github.com/${or}/${a.repo}`,h=a.accept||`https://github.com/new?template_owner=${or}&template_name=${a.repo}&name=${a.repo.replace("-student","")}&visibility=private`,d=`<nav class="questnav noprint"><a href="#projects">All projects</a><span>${o?`<a href="#project-${o.n}">\u2190 ${O(o.title)}</a>`:""}${r?`<a href="#project-${r.n}">${O(r.title)} \u2192</a>`:""}</span></nav>`;e.innerHTML=`<article class="quest">${d}
    <section class="panel"><p class="small muted">${O(a.topic)}${a.day?" \xB7 "+O(a.day):""}</p>
      <h1>Project ${a.n} \xB7 ${O(a.title)}</h1><p>${kd(a.intro)}</p>
      <div class="row noprint">${i?`<a class="btn primary" href="#work-${i.task}">Open the editor</a>`:`<a class="btn primary" href="${O(h)}" target="_blank" rel="noopener">Get the project</a>`}<button class="btn" id="preview">Review for this project</button>${n.isTeacher()?'<button class="btn ghost small" id="pprint">Print</button>':""}</div>
      <p class="small">${i?"The idea for this project is from Robert Sedgewick and Kevin Wayne at Princeton.":a.spec?`Read the full assignment first: ${Bi(a.spec,"specification")} and ${Bi(a.faq,"questions and tips")}. It is by Robert Sedgewick, Kevin Wayne, and others at Princeton. The page here is a guide to it, not a replacement. The specification ends with the library classes you may use.`:`The full assignment is in the project's ${Bi(l+"#readme","README")}.`}</p></section>
    <section class="panel"><h2>What you write</h2>${Ia("ul",a.files)}<h2>What it uses</h2>${Ia("ul",a.know)}</section>
    ${i?'<section class="panel"><h2>Tests first</h2><p>The project opens after you write tests that catch most of the broken versions. The editor has the full assignment beside your code.</p></section><section class="panel"><h2>The hidden tests</h2><p>Press <b>Submit</b> in the editor when your own tests pass. You get a score and a report, and you can submit as often as you like.</p><details><summary>How to read the report</summary>'+ye(_s)+"</details></section>":`<section class="panel"><h2>Open it in VS Code</h2>${Ia("ol",[a.accept?"Press **Get the project** and accept the assignment.":"Press **Get the project**. Pick your account as the owner, check that it says **Private**, then press **Create repository**.","In VS Code, open the Command Palette (Mac: Cmd+Shift+P. Windows: Ctrl+Shift+P), type **Git: Clone**, and pick your new repository. Press **Open**, then **Yes, I trust the authors**.","Wait for **Java: Ready** at the bottom of the window.","In the terminal: `git switch -c development`"])}
      <h3>Run the tests</h3><p>Click the flask icon on the left edge, then the play button. To see one line for each test, use the terminal (Windows: Git Bash):</p>
      ${ye(`${vd}
bash scripts/test.sh
bash scripts/test.sh ${a.test}
${vd}`)}
      <p class="small">Most tests fail before you start, and that is right. <code>....</code> is a test that is yours to write.</p></section>`}
    <section class="panel"><h2>A path through it</h2>${Ia("ol",a.steps)}<h2>How to know it is done</h2>${Ia("ul",[...a.goals,"Every test passes, with the ones you wrote."])}</section>
    <section class="panel"><h2>Hints</h2><p class="small muted">Open one. Try again. Open the next only if you are still stuck.</p><div class="hints">${a.hints.map((m,g)=>`<details${g?" hidden":""}><summary>Hint ${g+1}</summary><div>${ye(m)}</div></details>`).join("")}</div></section>
    ${d}</article>`;let p=[...e.querySelectorAll(".hints details")];p.forEach((m,g)=>m.addEventListener("toggle",()=>{m.open&&p[g+1]&&(p[g+1].hidden=!1)})),e.querySelector("#preview").onclick=()=>n.review("p"+a.n);let c=e.querySelector("#pprint");c&&(c.onclick=()=>window.print())}var cm=["id","skill","type","topic","calc","set","stem","classes","methods","code","log","question","choices","mono","part","sub","lead","prompt","title","given","sample","source","listI","listII","labels","call","kind"],Td=new Set(["wr","fr","code","frq","essay"]);function Sd(e){let{backend:t,view:n,$:s,$$:a,esc:o,toast:r,isChoice:i}=e,l=[],h=null,d=null,p=[],c=()=>Date.now(),m=C=>new Date(C).toLocaleString("en-US",{weekday:"short",month:"numeric",day:"numeric",hour:"numeric",minute:"2-digit"}),g=C=>{let I=Math.max(0,Math.round(C/1e3)),H=Math.floor(I/3600),B=Math.floor(I%3600/60),Z=I%60;return(H?H+":"+String(B).padStart(2,"0"):B)+":"+String(Z).padStart(2,"0")},b=C=>{let I=new Date(C),H=B=>String(B).padStart(2,"0");return`${I.getFullYear()}-${H(I.getMonth()+1)}-${H(I.getDate())}T${H(I.getHours())}:${H(I.getMinutes())}`},x=()=>{for(;p.length;)try{p.pop()()}catch{}},T=(C,I)=>i(I)?I.points??C.mock?.partA?.points??1:I.type==="wr"?4:I.type==="fr"?I.scale??C.mock?.partB?.scale??1:e.rowsMax(I),y=(C,I=c())=>C.open?I<C.opensAt?"scheduled":I>=C.closesAt?"ended":"open":"closed",D={closed:"Closed",scheduled:"Scheduled",open:"Open now",ended:"Ended"},R={closed:"",scheduled:"warn",open:"good",ended:""},F=(C,I)=>Math.min(I.started+(C.minutes+(I.extra||0))*6e4,C.closesAt),q=(C,I,H=c())=>I.status!=="submitted"&&H>F(C,I)+12e4,j=(C,I)=>I&&(I.status==="submitted"||q(C,I)),N=(C,I)=>I&&(i(C)?I.choice!==void 0&&I.choice!==null:!!(I.text||"").trim());async function ne(){return l=await t.listExams().catch(()=>[]),l}let re=C=>l.filter(I=>(I.courses||[]).includes(C.id));function L(C,I,H,B){let Z=e.keyOrders(I,H),me=[...new Set(H.map(K=>K.set).filter(Boolean))],ue=K=>Object.fromEntries(me.filter(fe=>K?.[fe]).map(fe=>[fe,K[fe]])),te=H.map(K=>{let fe=Object.fromEntries(cm.filter(_e=>K[_e]!==void 0).map(_e=>[_e,K[_e]]));return i(K)&&(fe.order=Z[K.id]?.order||K.choices.map((_e,Ue)=>Ue)),fe.max=T(C,K),fe}),U=H.map(K=>({...K,max:T(C,K)})),ge=U.reduce((K,fe)=>K+fe.max,0);return{items:{items:te,sets:ue(B)},key:{items:U,sets:ue(B)},total:ge,count:H.length}}function ee(){let C=s("#exampanel");if(!C)return;let I=e.deck(),H=e.course(),B=e.teacherCourses().filter(K=>K.decks[0]===I),Z=l.filter(K=>K.deck===I.id&&(K.courses||[]).some(fe=>B.some(_e=>_e.id===fe))).sort((K,fe)=>fe.opensAt-K.opensAt),me=(I.forms||[]).filter(K=>K.items?.length),ue=[...new Set(me.map(K=>K.group||"Forms"))],te=new Date;te.setMinutes(0,0,0),te.setHours(te.getHours()+1);let U=Math.random().toString(36).slice(2,8);C.innerHTML=`<h2>Official exams</h2>
      <p class="small muted">An official exam is taken once, timed, in full screen. Leaving full screen, switching tabs or apps, or reloading locks it until you unlock it from the monitor. Students see no score or key until you release results.</p>
      ${Z.length?`<div class="tablewrap"><table><tbody>${Z.map(K=>{let fe=y(K);return`<tr><td><b>${o(K.name)}</b> <span class="chip ${R[fe]}">${D[fe]}</span>${K.released?' <span class="chip good">Results released</span>':""}<br>
        <span class="small muted">${o(m(K.opensAt))} to ${o(m(K.closesAt))} \xB7 ${K.minutes} minutes \xB7 ${K.count} questions, ${K.total} points${K.needCode?" \xB7 access code":""}${B.length>1?" \xB7 "+K.courses.map(_e=>e.courseById(_e)?.period||_e).join(", "):""}</span></td>
        <td class="num"><a class="btn primary small" href="#exammon-${o(K.id)}">Monitor</a> <button class="btn ghost small" data-xdel="${o(K.id)}">Delete</button></td></tr>`}).join("")}</tbody></table></div>`:'<p class="small muted">None yet.</p>'}
      <details id="examadd"><summary><b>Make an official exam</b></summary>
      <form id="examform" class="stack">
        <label class="stack"><span class="small muted">Name students see</span><input name="name" required maxlength="100" placeholder="Semester 1 Midterm" class="wide-in"></label>
        <label class="stack"><span class="small muted">Questions</span><select name="form" class="wide-in">
          ${ue.map(K=>`<optgroup label="${o(K)}">${me.filter(fe=>(fe.group||"Forms")===K).map(fe=>`<option value="${o(fe.id)}">${o(fe.name)} (${fe.items.length} questions)</option>`).join("")}</optgroup>`).join("")}
          <option value="upload">From a private form file (.json)...</option></select></label>
        <label class="stack" id="xupload" hidden><span class="small muted">Form file made by <code>node tools/export-exam.mjs</code></span><input type="file" name="file" accept=".json,application/json"></label>
        <p class="small muted">A form on the site is public: students can practice it before the exam. For questions no one has seen, write the form in the private folder and upload its file.</p>
        <div class="row">
          <label class="stack"><span class="small muted">Opens</span><input type="datetime-local" name="opens" required value="${b(te.getTime())}"></label>
          <label class="stack"><span class="small muted">Closes</span><input type="datetime-local" name="closes" required value="${b(te.getTime()+90*6e4)}"></label>
          <label class="stack"><span class="small muted">Time limit (minutes)</span><input type="number" name="minutes" min="1" max="600" required value="75" style="max-width:8em"></label>
        </div>
        <div class="row">
          <label class="stack"><span class="small muted">Access code (blank for none)</span><input name="code" maxlength="20" value="${U}" class="mono" style="max-width:10em"></label>
          <label class="small"><input type="checkbox" name="open" checked> Open on schedule (uncheck to keep it closed until you open it from the monitor)</label>
        </div>
        ${B.length>1?`<div class="row small"><span class="muted">Sections:</span>${B.map(K=>`<label><input type="checkbox" name="course" value="${K.id}" ${K===H?"checked":""}> ${o(K.period||K.short)}</label>`).join("")}</div>`:""}
        <div class="row"><button class="btn primary" type="submit">Make the exam</button><span class="small" id="xmsg"></span></div>
      </form></details>`;let ge=s("#examform",C);ge.form.addEventListener("change",()=>{s("#xupload",C).hidden=ge.form.value!=="upload"}),ge.addEventListener("submit",async K=>{K.preventDefault();let fe=new FormData(ge),_e=s("#xmsg",C),Ue=new Date(String(fe.get("opens"))).getTime(),ht=new Date(String(fe.get("closes"))).getTime(),k=Math.round(+fe.get("minutes"));if(!(ht>Ue)){_e.textContent="Closes must be after Opens.";return}if(!(k>0&&k<=600)){_e.textContent="The time limit is 1 to 600 minutes.";return}let M=B.length>1?fe.getAll("course"):[H.id];if(!M.length){_e.textContent="Check at least one section.";return}let W,Y=I.sets||{},z=String(fe.get("form"));if(z==="upload"){let Fe=fe.get("file");if(!Fe||!Fe.size){_e.textContent="Choose the form file.";return}try{let ct=JSON.parse(await Fe.text());W=ct.items,Y={...Y,...ct.sets||{}},z="upload:"+(ct.id||Fe.name)}catch(ct){_e.textContent="That file is not a form file: "+ct.message;return}if(!Array.isArray(W)||!W.length||W.some(ct=>!ct.id||!ct.type)){_e.textContent="The file has no questions in it.";return}}else W=I.forms.find(Fe=>Fe.id===z).items;let oe=W.find(Fe=>!i(Fe)&&!Td.has(Fe.type));if(oe){_e.textContent=`Question ${oe.id} is a ${oe.type} item, which an exam cannot use yet.`;return}let pe=L(I,z,W,Y),$e="x"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),Oe=String(fe.get("code")||"").trim(),je={courses:M,deck:I.id,name:String(fe.get("name")).trim().slice(0,100),form:z.slice(0,200),opensAt:Ue,closesAt:ht,minutes:k,open:!!fe.get("open"),released:!1,needCode:!!Oe,count:pe.count,total:pe.total,by:e.displayName()||"",ts:c()};_e.textContent="Saving...";try{await t.saveExam($e,je),await t.saveExamParts($e,{items:pe.items,key:pe.key,secret:{code:Oe}})}catch(Fe){_e.textContent="Not saved: "+(Fe.code||Fe.message)+". Check that the rules in firestore.rules are published.";return}l=[...l.filter(Fe=>Fe.id!==$e),{id:$e,...je}],r(`${je.name} is set for ${m(Ue)}.`),ee()}),a("[data-xdel]",C).forEach(K=>K.addEventListener("click",async()=>{if(K.dataset.armed!=="1"){K.dataset.armed="1",K.textContent="Delete it and its questions?";return}try{await t.deleteExam(K.dataset.xdel)}catch(fe){r("Not deleted: "+(fe.code||fe.message));return}l=l.filter(fe=>fe.id!==K.dataset.xdel),r("Deleted. Students' attempts stay in the database."),ee()}))}function ie(){if(!e.me())return"";let I=re(e.course()).filter(H=>(H.open||H.released)&&H.closesAt>c()-21*864e5&&H.opensAt<c()+14*864e5).sort((H,B)=>H.opensAt-B.opensAt);return I.length?`<section class="panel exams-home"><span class="eyebrow">Official exams</span>${I.map(H=>{let B=y(H);return`<div class="row spread"><div><b>${o(H.name)}</b> <span class="chip ${R[B]}">${B==="open"?"Open now":B==="scheduled"?"Opens "+o(m(H.opensAt)):H.released?"Results released":"Closed"}</span><br>
      <span class="small muted">${H.minutes} minutes \xB7 ${H.count} questions \xB7 ${o(m(H.opensAt))} to ${o(m(H.closesAt))}</span></div>
      <a class="btn ${B==="open"?"primary":""}" href="#exam-${o(H.id)}">${B==="open"?"Go to the exam":H.released?"See results":"Details"}</a></div>`}).join("")}</section>`:""}async function Ie(C){x(),n.className="",l.some(ue=>ue.id===C)||await ne();let I=l.find(ue=>ue.id===C),H=e.me();if(!I){n.innerHTML='<section class="panel"><h1>No such exam</h1><p><a href="#home">Home</a></p></section>';return}if(await e.switchTo(I.courses),!H){n.innerHTML=`<section class="panel"><h1>${o(I.name)}</h1><p>Official exams are for students on the roster. To check the exam, open Monitor on the Class tab.</p><p><a href="#teacher">Class tab</a></p></section>`;return}let B=t.attemptId(C),Z=await t.getAttempt(B).catch(()=>null);if(Z&&j(I,Z))return Ba(I,Z);if(Z)return Ot(I,Z);De(I),p.push(t.watchExam(C,ue=>{if(!ue)return;let te=l.findIndex(U=>U.id===C);l[te]=ue,!h&&location.hash==="#exam-"+C&&De(ue)}));let me=setInterval(()=>{if(!h&&location.hash==="#exam-"+C){let ue=s("#xwait"),te=l.find(U=>U.id===C);ue&&te&&(y(te)==="scheduled"&&te.opensAt-c()<=0?De(te):ue.textContent=g(te.opensAt-c()))}},1e3);p.push(()=>clearInterval(me))}function De(C){let I=y(C),H=window.screen?.isExtended===!0;n.innerHTML=`<section class="panel enter">
      <span class="eyebrow">Official exam</span><h1>${o(C.name)}</h1>
      <p><b>${C.minutes} minutes</b> \xB7 ${C.count} questions \xB7 ${C.total} points \xB7 open ${o(m(C.opensAt))} to ${o(m(C.closesAt))}</p>
      ${I==="open"?`
      <div class="note"><span class="eyebrow">Before you start</span><ul>
        <li>The exam runs in full screen. Close every other tab and app first.</li>
        <li>Leaving full screen, switching tabs or apps, or reloading the page <b>locks the exam</b>. It stays locked until it is unlocked from the teacher's screen. The clock keeps running while it is locked.</li>
        <li>Copy and paste, the right-click menu, and printing are turned off.</li>
        <li>One attempt. Answers save as you go. When time runs out, what you have is handed in.</li>
        <li>Scores and keys appear here after results are released.</li></ul></div>
      ${H?'<div class="note trap"><span class="eyebrow">Second screen</span><p>This computer has a second screen connected. Disconnect it before you start. A second screen is noted on your exam.</p></div>':""}
      <form id="xstart" class="stack">
        ${C.needCode?'<label class="stack"><span class="small muted">Access code</span><input name="code" required autocomplete="off" class="mono" style="max-width:12em"></label>':""}
        <label class="small"><input type="checkbox" name="ok" required> I am ready. I will stay in this window until I hand in.</label>
        <div class="row"><button class="btn primary big" type="submit">Start the exam</button><span class="small" id="xmsg"></span></div>
      </form>`:I==="scheduled"?`<p class="countdown">Opens in <span id="xwait">${g(C.opensAt-c())}</span></p><p class="small muted">Keep this page open. The Start button appears when the exam opens.</p>`:I==="ended"?"<p>This exam has closed.</p>":"<p>This exam is not open. It opens when the teacher opens it.</p>"}
      <div class="row"><a class="btn ghost" href="#home">Home</a></div></section>`,s("#xstart")?.addEventListener("submit",async B=>{B.preventDefault();let Z=new FormData(B.target),me=s("#xmsg");if(!await Ae()){me.textContent="Chrome did not go full screen. Press Start again, and allow full screen if Chrome asks.";return}me.textContent="Starting...";let ue=e.me(),te={exam:C.id,sid:ue.id,name:(ue.name||e.user()?.email||"").slice(0,100),courses:C.courses,status:"in",answers:{},exits:[],lockReason:"",screens:window.screen?.isExtended?2:1,code:C.needCode?String(Z.get("code")||"").trim():"",unlocks:0,extra:0},U=c(),ge;try{ge=await t.startAttempt(C.id,te)}catch(K){await Ee(),me.textContent=/permission/i.test(K.code||K.message)?C.needCode?"That access code is not right, or the exam is not open.":"The exam is not open for you. Check with the teacher.":"Could not start: "+(K.code||K.message);return}await He(C,ge,ge.started-U)})}async function Ae(){try{document.fullscreenElement||await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{return!1}try{await navigator.keyboard?.lock?.()}catch{}return!!document.fullscreenElement}async function Ee(){try{navigator.keyboard?.unlock?.()}catch{}try{document.fullscreenElement&&await document.exitFullscreen()}catch{}}async function yt(C){let I=await t.getExamItems(C.id),H=e.deck();return H.sets={...H.sets||{},...I?.sets||{}},I?.items||[]}async function He(C,I,H=0){x();let B;try{B=await yt(C)}catch{B=null}if(!B?.length){await Ee(),n.innerHTML=`<section class="panel"><h1>${o(C.name)}</h1><p>The questions did not load. Check the connection and open the exam again. It opens locked, and the teacher unlocks it.</p></section>`;return}h={exam:C,items:B,attempt:I,answers:I.answers||{},i:0,skew:H,dirty:!1,saving:!1,status:I.status,exits:I.exits||[]},document.body.classList.add("examlock"),Is(!0),p.push(()=>Is(!1)),p.push(t.watchAttempt(I.id,me=>{!me||!h||(h.attempt=me,me.status==="in"&&h.status==="locked"?(h.status="in",h.exits=me.exits||h.exits,er()):me.status==="submitted"&&h.status!=="submitted"?aa(!1):(h.exits=me.exits||h.exits,kt()))})),p.push(t.watchExam(C.id,me=>{me&&h&&(h.exam=me,kt())}));let Z=setInterval(()=>{Un(),kt()},1e3);if(p.push(()=>clearInterval(Z)),I.status==="locked"){h.status="locked",js(I.lockReason||"");return}Ht()}async function Ot(C,I){if(I.status==="in"){let H=[...I.exits||[],{t:c(),why:"opened the exam again (the page was closed or reloaded)"}];try{await t.saveAttempt(I.id,{status:"locked",exits:H}),I={...I,status:"locked",exits:H}}catch{I={...I,status:"locked",exits:H}}}n.innerHTML=`<section class="panel enter"><span class="eyebrow">Official exam</span><h1>${o(C.name)}</h1>
      <p>This exam was started and then left. It is locked. Press Continue to go back to full screen, then explain what happened. It stays locked until it is unlocked from the teacher's screen.</p>
      <div class="row"><button class="btn primary big" id="xresume">Continue</button></div></section>`,s("#xresume").addEventListener("click",async()=>{await Ae(),He(C,I)})}let nt=["copy","cut","paste","contextmenu","drop","dragstart","beforeprint"],Hn=new Set(["c","x","v","p","s","f","g","u","o","n","t","w","r","l","h","j","d","k","e","i","m","q","y"]),rt=C=>{h&&(C.preventDefault(),C.stopPropagation(),(C.type==="paste"||C.type==="copy"||C.type==="cut")&&r("Copy and paste are turned off during the exam."))},lt=C=>{if(!h)return;let I=(C.key||"").toLowerCase(),H=C.ctrlKey||C.metaKey;H&&!C.shiftKey&&(I==="z"||I==="a")||(I==="f12"||I==="printscreen"||H&&(C.shiftKey||C.altKey)||H&&Hn.has(I)||C.altKey&&(I==="arrowleft"||I==="arrowright"))&&(C.preventDefault(),C.stopPropagation())},dn=()=>{h&&!document.fullscreenElement&&Qn("left full screen")},st=()=>{h&&document.hidden&&Qn("switched tabs or hid the window")},jt=null,Yn=()=>{clearTimeout(jt),jt=setTimeout(()=>{h&&!document.hasFocus()&&Qn("switched to another window or app")},300)},Gn=C=>{!h||h.status!=="in"||(Qn("closed or reloaded the page"),C.preventDefault(),C.returnValue="")};function Is(C){let I=C?"addEventListener":"removeEventListener";for(let H of nt)document[I](H,rt,!0);document[I]("keydown",lt,!0),document[I]("fullscreenchange",dn),document[I]("visibilitychange",st),window[I]("blur",Yn),window[I]("beforeunload",Gn),C||(clearTimeout(jt),document.body.classList.remove("examlock"))}function Qn(C){if(!h||h.status!=="in")return;h.status="locked",h.exits=[...h.exits,{t:c(),why:C}];let I={status:"locked",exits:h.exits,answers:h.answers};h.dirty=!1,t.saveAttempt(h.attempt.id,I).catch(()=>{h&&(h.pendingLock=I)}),js("")}function is(){h&&(h.dirty=!0,h.dirtyAt||(h.dirtyAt=c()))}async function Un(C=!1){if(!h||!h.dirty||h.saving||h.status!=="in"||!C&&c()-h.dirtyAt<1500)return;h.saving=!0,h.dirty=!1,h.dirtyAt=0;let I=s("#xsaved");try{await t.saveAttempt(h.attempt.id,{answers:h.answers}),I&&(I.textContent="Saved")}catch{h&&(h.dirty=!0,h.dirtyAt=c()),I&&(I.textContent="Not saved yet. Check the connection.")}h&&(h.saving=!1)}function en(){let C=h.exam,I=h.attempt;return F(C,I)-(c()+(h.skew||0))}function kt(){if(!h)return;let C=en(),I=s("#xclock");I&&(I.textContent=g(C),I.classList.toggle("bad-t",C<5*6e4));let H=s("#xclock2");H&&(H.textContent=g(C)),C<=0&&h.status!=="submitted"&&aa(!0)}function ls(){return`<div class="xnav" role="navigation" aria-label="Questions">${h.items.map((C,I)=>`<button class="xq ${N(C,h.answers[C.id])?"done":""} ${I===h.i?"here":""}" data-q="${I}" aria-label="Question ${I+1}${N(C,h.answers[C.id])?", answered":""}">${I+1}</button>`).join("")}</div>`}function Ht(){let C=h.items[h.i];n.className=C.set||Td.has(C.type)?"wide":"",n.innerHTML=`<div class="xbar"><b>${o(h.exam.name)}</b><span class="small muted">Question ${h.i+1} of ${h.items.length} \xB7 ${C.max} point${C.max===1?"":"s"}</span><span class="small muted" id="xsaved">Saved</span><span class="xclock" id="xclock" title="Time left"></span></div>
      ${ls()}
      <section class="panel" id="card"></section>
      <div class="row spread"><button class="btn" id="prev" ${h.i===0?"disabled":""}>Back</button>
        ${h.i<h.items.length-1?'<button class="btn primary big" id="next">Next</button>':'<button class="btn primary big" id="handin">Hand in</button>'}</div>`;let I=h.answers[C.id]||(i(C)?{order:C.order}:{});i(C)&&!I.order&&(I.order=C.order),e.mountItem(s("#card"),C,{mode:"mock",saved:I,onAnswer:B=>{h.answers[C.id]=i(C)?{choice:B.choice,order:B.order}:{text:(B.text||"").slice(0,2e4)},is(),s(`.xq[data-q="${h.i}"]`)?.classList.toggle("done",N(C,h.answers[C.id]))}});let H=s("#card textarea");H&&(H.value=I.text||"",H.setAttribute("autocomplete","off"),H.spellcheck=!1),a(".xq").forEach(B=>B.addEventListener("click",()=>tn(+B.dataset.q))),s("#prev").addEventListener("click",()=>tn(h.i-1)),s("#next")?.addEventListener("click",()=>tn(h.i+1)),s("#handin")?.addEventListener("click",()=>Zo()),kt()}function tn(C){!h||C<0||C>=h.items.length||(Un(!0),h.i=C,Ht(),window.scrollTo(0,0))}function Zo(){let C=h.items.filter(I=>!N(I,h.answers[I.id])).length;n.insertAdjacentHTML("beforeend",`<div class="xover" id="xconfirm"><section class="panel"><h2>Hand in?</h2>
      <p>${C?`<b>${C} question${C===1?" is":"s are"} blank.</b> `:"Every question has an answer. "}After you hand in, the exam cannot be opened again.</p>
      <div class="row"><button class="btn primary big" id="xyes">Hand in</button><button class="btn big" id="xno">Keep working</button></div></section></div>`),s("#xno").addEventListener("click",()=>s("#xconfirm").remove()),s("#xyes").addEventListener("click",()=>aa(!1))}async function aa(C){if(!h||h.finishing)return;h.finishing=!0;let{exam:I,attempt:H}=h;if(h.status!=="submitted")try{await t.saveAttempt(H.id,{answers:h.answers,status:"submitted"})}catch{}h.status="submitted";let B={...H,status:"submitted",submittedAt:c(),answers:h.answers};h=null,x(),await Ee(),Ba(I,B,C)}function js(C){n.className="";let I=h.exits[h.exits.length-1];n.innerHTML=`<section class="panel enter xlocked" role="alertdialog" aria-labelledby="xlh">
      <span class="eyebrow">${o(h.exam.name)} \xB7 <span id="xclock2">${g(en())}</span> left</span>
      <h1 id="xlh">The exam is locked</h1>
      <p>${I?`At ${o(new Date(I.t).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit"}))} you ${o(I.why)}. `:""}Raise your hand. The exam stays locked until it is unlocked from the teacher's screen. The clock keeps running.</p>
      <label class="stack"><span class="small muted">What happened?</span><textarea id="xwhy" rows="3" maxlength="500">${o(C)}</textarea></label>
      <div class="row"><button class="btn" id="xsend">Send</button><span class="small muted" id="xsent"></span></div></section>`,s("#xsend").addEventListener("click",async()=>{let H=s("#xwhy").value.trim().slice(0,500);try{h.pendingLock&&(await t.saveAttempt(h.attempt.id,h.pendingLock),h.pendingLock=null),await t.saveAttempt(h.attempt.id,{lockReason:H}),s("#xsent").textContent="Sent."}catch{s("#xsent").textContent="Not sent. Check the connection and press Send again."}})}function er(){n.className="",n.innerHTML=`<section class="panel enter"><span class="eyebrow">${o(h.exam.name)}</span><h1>Unlocked</h1>
      <p>Press Continue to go back to full screen and keep working.</p>
      <div class="row"><button class="btn primary big" id="xcont">Continue</button></div></section>`,s("#xcont").addEventListener("click",async()=>{if(!await Ae()){r("Chrome did not go full screen. Press Continue again.");return}Ht()})}async function Ba(C,I,H=!1){n.className="";let B=I.status!=="submitted";if(n.innerHTML=`<section class="panel enter"><span class="eyebrow">Official exam</span><h1>${o(C.name)}</h1>
      <p>${H||B?"Time is up. Your saved answers were handed in.":"Handed in."}${I.submittedAt?` ${o(m(I.submittedAt))}.`:""}</p>
      <div id="xresults"><p class="muted">${C.released?"Loading your results...":"Scores and the key appear here after results are released."}</p></div>
      <div class="row"><a class="btn" href="#home">Home</a></div></section>`,!C.released)return;let Z,me;try{[Z,me]=await Promise.all([t.getScore(I.id),t.getExamKey(C.id)])}catch{Z=null}let ue=s("#xresults");if(!ue)return;if(!Z||!me){ue.innerHTML='<p class="muted">Your results are not ready yet.</p>';return}let te=e.deck();te.sets={...te.sets||{},...me.sets||{}},ue.innerHTML=`<div class="row"><span class="scorebig">${Z.score} / ${Z.total}</span><span class="muted">multiple choice ${Z.mc.got} / ${Z.mc.max}${Object.keys(Z.marks||{}).length?` \xB7 written ${Z.score-Z.mc.got} / ${Z.total-Z.mc.max}`:""}</span></div>
      ${tr(me.items,I.answers||{},Z.marks||{})}`}function tr(C,I,H){return C.map((B,Z)=>{let me=I[B.id]||{};if(i(B)){let U=me.choice===B.answer;return`<details class="panel" ${U?"":"open"}><summary><span class="chip ${U?"good":"bad"}">${U?B.max:0} / ${B.max}</span> ${Z+1}. ${o(e.skillName(B.skill))}</summary>
          <div class="stack">${B.stem?`<p>${e.prose(B.stem)}</p>`:""}${B.classes?e.codeBlock(B.classes):""}${B.code?e.codeBlock(B.code):""}<p><b>${e.prose(B.question)}</b></p>
          ${me.choice!==void 0&&!U?`<div class="feedback no"><span class="verdict">Your answer: ${e.choiceText(B.choices[me.choice])}</span><p>${e.prose(B.why?.[me.choice]||"")}</p></div>`:me.choice===void 0?'<div class="feedback no"><span class="verdict">Left blank.</span></div>':""}
          <div class="feedback ok"><span class="verdict">Answer: ${e.choiceText(B.choices[B.answer])}</span><p>${e.prose(B.why?.[B.answer]||"")}</p></div></div></details>`}let ue=H[B.id],te=ue?ue.score*(B.type==="fr"&&B.max||1):null;return`<details class="panel" open><summary><span class="chip ${te===null?"":te===B.max?"good":te>0?"warn":"bad"}">${te===null?"not marked":`${te} / ${B.max}`}</span> ${Z+1}. ${o(B.title||e.skillName(B.skill))}</summary>
        <div class="stack"><b>Your answer</b><div class="your">${o(me.text||"(blank)")}</div>
        ${ue?.comment?`<p><b>Comment:</b> ${o(ue.comment)}</p>`:""}
        ${B.type==="fr"?e.frExamplesHTML(B,ue?.score||0):B.type==="wr"?e.modelHTML(B,ue?.score||0,(ue?.levels||[]).every(U=>U===2)):B.rows?e.solutionHTML(B,ue?.score||0):""}</div></details>`}).join("")}async function Yt(C){x(),n.className="wide",n.innerHTML='<p class="muted">Loading the exam...</p>',await ne();let I=l.find(U=>U.id===C);if(!I){n.innerHTML='<section class="panel"><h1>No such exam</h1><p><a href="#teacher">Class tab</a></p></section>';return}await e.switchTo(I.courses);let H,B,Z=[],me=[];try{[H,B,me]=await Promise.all([t.getExamKey(C),t.getExamSecret(C),t.listScores(C)]);for(let U of I.courses)Z.push(...await t.listStudents(U).catch(()=>[]))}catch(U){n.innerHTML=`<section class="panel"><h1>Could not load the exam</h1><p>${o(U.code||U.message)}</p><p class="muted">Check that the rules in firestore.rules are published.</p></section>`;return}Z=Z.filter((U,ge)=>Z.findIndex(K=>K.id===U.id)===ge);let ue=e.deck();ue.sets={...ue.sets||{},...H?.sets||{}},n.innerHTML="",d={exam:I,key:H?.items||[],code:B?.code||"",roster:Z,attempts:[],scores:Object.fromEntries(me.map(U=>[U.id,U])),marking:null,open:new Set},p.push(t.watchExam(C,U=>{if(U&&d){d.exam=U;let ge=l.findIndex(K=>K.id===C);ge>=0&&(l[ge]=U),mt()}})),p.push(t.watchAttempts(C,(U,ge)=>{if(d){if(ge){r("Live updates stopped: "+(ge.code||ge.message));return}d.attempts=U||[],mt()}}));let te=setInterval(()=>{d&&location.hash==="#exammon-"+C&&sr()},1e3);p.push(()=>clearInterval(te),()=>{d=null})}let hs=C=>{let I=0,H=0;for(let B of d.key)i(B)&&(H+=B.max,C?.answers?.[B.id]?.choice===B.answer&&(I+=B.max));return{got:I,max:H}},xt=()=>d.key.filter(C=>!i(C)),Tn=C=>d.scores[C.id]?.marks||{},cs=C=>xt().reduce((I,H)=>{let B=Tn(C)[H.id];return I+(B?B.score*(H.type==="fr"?H.max:1):0)},0),Vn=C=>xt().filter(I=>Tn(C)[I.id]).length;function nn(){let C=Object.fromEntries(d.attempts.map(B=>[B.sid,B])),I=d.roster.map(B=>({r:B,a:C[B.id]||null}));for(let B of d.attempts)d.roster.some(Z=>Z.id===B.sid)||I.push({r:{id:B.sid,name:B.name||B.sid},a:B});let H=({a:B})=>B?B.status==="locked"&&!q(d.exam,B)?0:j(d.exam,B)?2:1:3;return I.sort((B,Z)=>H(B)-H(Z)||e.byLastName(B.r,Z.r))}function nr(C){return C?C.status==="submitted"?'<span class="chip good">Handed in</span>':q(d.exam,C)?'<span class="chip">Time ran out</span>':C.status==="locked"?`<span class="chip bad">Locked</span>${C.lockReason?`<br><span class="small">"${o(C.lockReason)}"</span>`:""}`:'<span class="chip accent">Working</span>':'<span class="chip">Not started</span>'}function mt(){if(!d||!location.hash.startsWith("#exammon-"))return;let C=d.exam,I=y(C),H=nn();s("#xmonroot")||(n.innerHTML=`<div id="xmonroot" class="stack"><section class="hero" id="xhead"></section><section class="kpis" id="xkpis"></section>
        <section class="panel"><div class="row" id="xbtns"></div>
          <p class="small muted">Close stops new starts. Students already working keep their time. End for everyone now closes the window, and every open exam is handed in within a minute. Release results lets students see their score, the key, and your marks.</p>
          <details><summary>Change the times</summary><form id="xtimes" class="row">
            <label class="stack"><span class="small muted">Opens</span><input type="datetime-local" name="opens" value="${b(C.opensAt)}"></label>
            <label class="stack"><span class="small muted">Closes</span><input type="datetime-local" name="closes" value="${b(C.closesAt)}"></label>
            <label class="stack"><span class="small muted">Time limit (minutes)</span><input type="number" name="minutes" min="1" max="600" value="${C.minutes}" style="max-width:8em"></label>
            <button class="btn" type="submit">Save</button></form></details></section>
        <section class="panel"><h2>Students</h2><div class="tablewrap" id="xtable"></div>
          <p class="small muted">Live: this table updates by itself. Reset deletes the attempt and its marks, so the student can start again while the exam is open.</p></section>
        <section class="panel" id="xmarking" hidden></section></div>`,s("#xtimes").addEventListener("submit",te=>{te.preventDefault();let U=new FormData(te.target),ge=new Date(String(U.get("opens"))).getTime(),K=new Date(String(U.get("closes"))).getTime(),fe=Math.round(+U.get("minutes"));if(!(K>ge)||!(fe>0&&fe<=600)){r("Closes must be after Opens, and the limit 1 to 600 minutes.");return}Sn({opensAt:ge,closesAt:K,minutes:fe},"Times saved.")}),s("#xmonroot").addEventListener("click",Na));let B={in:0,locked:0,done:0,none:0};for(let{a:te}of H)te?j(C,te)?B.done++:te.status==="locked"?B.locked++:B.in++:B.none++;let Z=(te,U,ge,K="btn")=>`<button class="${K}" data-act="${o(te)}">${d.armed===te?ge:U}</button>`;s("#xhead").innerHTML=`<span class="eyebrow">Official exam \xB7 monitor</span><h1>${o(C.name)}</h1>
      <p><span class="chip ${R[I]}">${D[I]}</span> ${o(m(C.opensAt))} to ${o(m(C.closesAt))} \xB7 ${C.minutes} minutes \xB7 ${C.count} questions, ${C.total} points${C.needCode?` \xB7 access code <b class="mono" id="xcode">${o(d.code)}</b>`:""}${C.released?' \xB7 <span class="chip good">Results released</span>':""}</p>`,s("#xkpis").innerHTML=`<div class="kpi"><b>${B.in}</b><span class="small muted">working</span></div>
      <div class="kpi"><b class="${B.locked?"bad-t":""}">${B.locked}</b><span class="small muted">locked</span></div>
      <div class="kpi"><b>${B.done}</b><span class="small muted">handed in</span></div>
      <div class="kpi"><b>${B.none}</b><span class="small muted">not started</span></div>`;let me=d.attempts.filter(te=>j(C,te)&&Vn(te)<xt().length).length;s("#xbtns").innerHTML=`${C.open?Z("close","Close it","Close it?"):Z("open","Open it","Open it?","btn primary")}
      ${I==="open"?Z("end","End for everyone now","End it for everyone?"):""}
      ${C.released?Z("hide","Hide results","Hide results?"):Z("release","Release results",me?`${me} not fully marked. Release anyway?`:"Release results?","btn primary")}
      <button class="btn" data-act="csv">Download CSV</button><a class="btn ghost" href="#teacher">Class tab</a>`;let ue=new Set(a("details.xexits[open]").map(te=>te.dataset.sid));s("#xtable").innerHTML=`<table class="xmon"><thead><tr><th>Student</th><th>Status</th><th class="num">Time left</th><th class="num">Answered</th><th>Exits</th><th class="num">Multiple choice</th><th class="num">Written</th><th></th></tr></thead><tbody>
        ${H.map(({r:te,a:U})=>{let ge=U?hs(U):null,K=U?d.key.filter(Ue=>N(Ue,U.answers?.[Ue.id])).length:0,fe=xt().length,_e=U&&j(C,U);return`<tr data-sid="${o(te.id)}" class="${U?.status==="locked"&&!_e?"xrowlock":""}">
          <td><b>${o(te.name||te.login||te.id)}</b>${U?.screens>1?' <span class="chip warn" title="A second screen was connected at the start">2 screens</span>':""}</td>
          <td>${nr(U)}</td>
          <td class="num mono" data-left="${U&&!_e?o(U.id):""}"><span>${U&&!_e?g(F(C,U)-c()):"\u2013"}</span>${U?.extra?` <span class="small muted">(+${U.extra})</span>`:""}</td>
          <td class="num">${U?`${K} / ${d.key.length}`:"\u2013"}</td>
          <td>${U?.exits?.length?`<details class="xexits" data-sid="${o(te.id)}" ${ue.has(te.id)?"open":""}><summary>${U.exits.length}</summary><ul class="small">${U.exits.map(Ue=>`<li>${o(new Date(Ue.t).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit"}))}: ${o(Ue.why)}</li>`).join("")}</ul></details>`:U?"0":"\u2013"}</td>
          <td class="num">${U?`${ge.got} / ${ge.max}`:"\u2013"}</td>
          <td class="num">${U&&fe&&_e?`${cs(U)} / ${C.total-ge.max} <span class="small muted">(${Vn(U)} of ${fe} marked)</span>`:"\u2013"}</td>
          <td class="num" style="white-space:nowrap">${U?`${U.status==="locked"&&!_e?`<button class="btn primary small" data-act="unlock:${o(U.id)}">Unlock</button> `:""}${_e?"":`<button class="btn ghost small" data-act="more:${o(U.id)}">+5 min</button> ${Z("hand:"+U.id,"Hand in","Hand it in?","btn ghost small")} `}${_e&&fe?`<button class="btn small" data-act="mark:${o(U.id)}">Mark</button> `:""}${Z("reset:"+U.id,"Reset","Delete the attempt?","btn ghost small")}`:""}</td></tr>`}).join("")}
      </tbody></table>`}function sr(){for(let C of a("[data-left]")){if(!C.dataset.left)continue;let I=d.attempts.find(H=>H.id===C.dataset.left);if(I){if(j(d.exam,I)){mt();return}C.firstElementChild.textContent=g(F(d.exam,I)-c())}}}async function Sn(C,I){try{await t.updateExam(d.exam.id,{...C}),r(I)}catch(H){r("Not saved: "+(H.code||H.message))}}async function Na(C){let I=C.target.closest("[data-act]");if(!I||!d)return;let H=I.dataset.act,[B,Z]=H.split(/:(.*)/s),me=d.exam,ue=Z?d.attempts.find(ge=>ge.id===Z):null;if(["close","end","hide","release","hand","reset"].includes(B)&&d.armed!==H){d.armed=H,mt();return}d.armed=null;let U=async(ge,K)=>{try{await t.teacherUpdateAttempt(ue.id,ge),r(K)}catch(fe){r("Not saved: "+(fe.code||fe.message))}};if(B==="open")return Sn({open:!0},"Open. Students can start inside the window.");if(B==="close")return Sn({open:!1},"Closed to new starts.");if(B==="end")return Sn({closesAt:Math.max(me.opensAt+1,c())},"Ended. Open exams hand in within a minute.");if(B==="hide")return Sn({released:!1},"Results hidden.");if(B==="release"){try{for(let ge of d.attempts.filter(K=>j(me,K)))await ds(ge)}catch(ge){r("Scores not saved: "+(ge.code||ge.message));return}return Sn({released:!0},"Released. Students see their results on the exam's page.")}if(B==="csv")return ar();if(ue){if(B==="unlock")return U({status:"in",unlocks:(ue.unlocks||0)+1,lockReason:""},`Unlocked ${ue.name}.`);if(B==="more")return U({extra:(ue.extra||0)+5},`5 more minutes for ${ue.name}.`);if(B==="hand")return U({status:"submitted"},`Handed in ${ue.name}'s exam.`);if(B==="reset"){try{await t.deleteAttempt(ue.id),delete d.scores[ue.id],r("Reset. The student can start again while the exam is open.")}catch(ge){r("Not reset: "+(ge.code||ge.message))}return}B==="mark"&&(d.marking=ue.id,Fa(),s("#xmarking").scrollIntoView({block:"start"}))}}async function ds(C,I=Tn(C)){let H=hs(C),B={exam:d.exam.id,sid:C.sid,courses:d.exam.courses,mc:H,marks:I,score:H.got+xt().reduce((Z,me)=>Z+(I[me.id]?I[me.id].score*(me.type==="fr"?me.max:1):0),0),total:d.exam.total,by:e.displayName()||"",ts:c()};await t.saveScore(C.id,B),d.scores[C.id]={id:C.id,...B}}function Fa(){let C=s("#xmarking");if(!C)return;let I=d.attempts.find(Z=>Z.id===d.marking);if(!I){C.hidden=!0;return}C.hidden=!1;let H={...Tn(I)},B=xt();C.innerHTML=`<div class="row spread"><h2>Marking: ${o(I.name)}</h2><button class="btn ghost" id="xmclose">Close</button></div>
      <p class="small muted">Pick the level in each row and save. A saved mark can be redone. Multiple choice is scored by itself: ${hs(I).got} / ${hs(I).max}.</p>
      ${B.map(Z=>{let me=H[Z.id];return`<div class="panel" data-mitem="${o(Z.id)}"><div class="row"><span class="chip accent">${o(e.skillName(Z.skill))}</span>${me?`<span class="chip good">marked ${me.score*(Z.type==="fr"?Z.max:1)} / ${Z.max}</span>`:'<span class="chip warn">not marked</span>'}</div>
        ${e.itemHTML(Z,{mode:"mock",sourcesOpen:!1}).replace(/<label for="wr-[^"]*"[^>]*>[^<]*<\/label>\s*<textarea[^>]*><\/textarea>/,"")}
        <b>Answer</b><div class="your">${o(I.answers?.[Z.id]?.text||"(blank)")}</div><div class="xmarkarea"></div></div>`}).join("")}`,s("#xmclose").addEventListener("click",()=>{d.marking=null,C.hidden=!0});for(let Z of B){let me=s(`[data-mitem="${CSS.escape(Z.id)}"] .xmarkarea`,C),ue=async(U,ge)=>{H[Z.id]={score:U,levels:ge||[U]};try{await ds(I,H),r("Saved."),mt(),Fa()}catch(K){r("Not saved: "+(K.code||K.message))}};Z.type==="fr"?e.scoreFR(me,Z,U=>ue(U),{showExamples:!1}):Z.type==="wr"?e.scoreWR(me,Z,I.answers?.[Z.id]?.text||"",ue,{showModel:!1}):e.scoreRubric(me,Z,ue,{showModel:!1});let te=H[Z.id];te?.levels&&te.levels.forEach((U,ge)=>{let K=s(`input[name="${Z.type==="fr"?`f-${Z.id}`:`r-${Z.id}-${ge}`}"][value="${U}"]`,me);K&&(K.checked=!0,K.dispatchEvent(new Event("change",{bubbles:!0})))}),a("button#savewr",me).forEach(U=>{U.textContent="Save the mark",U.removeAttribute("id"),U.classList.add("xsavemark")}),a("p > b",me).slice(0,1).forEach(U=>{U.textContent="Mark the answer."})}}function ar(){let C=d.exam,I=ue=>`"${String(ue??"").replace(/"/g,'""')}"`,B=[["Name","Email or id","Status","Started","Handed in","Exits","Unlocks","Extra minutes","Multiple choice","Written","Total",...d.key.map((ue,te)=>`Q${te+1} ${ue.id}`)].map(I).join(",")];for(let{r:ue,a:te}of nn()){let U=te?hs(te):null,ge=te?te.status==="submitted"?"handed in":q(C,te)?"time ran out":te.status:"not started";B.push([ue.name||ue.login||ue.id,ue.email||ue.id,ge,te?new Date(te.started).toLocaleString():"",te?.submittedAt?new Date(te.submittedAt).toLocaleString():"",te?.exits?.length||0,te?.unlocks||0,te?.extra||0,U?U.got:"",te?cs(te):"",te?U.got+cs(te):"",...d.key.map(K=>{let fe=te?.answers?.[K.id];if(!fe)return"";if(i(K))return fe.choice===void 0?"":fe.choice===K.answer?"right":"ABCD"[(K.order||fe.order||[]).indexOf(fe.choice)]||"wrong";let _e=Tn(te)[K.id];return _e?_e.score*(K.type==="fr"?K.max:1):"unmarked"})].map(I).join(","))}let Z=new Blob([B.join(`
`)],{type:"text/csv"}),me=document.createElement("a");me.href=URL.createObjectURL(Z),me.download=`${C.name.replace(/[^\w ]+/g,"")}.csv`,me.click()}function za(){return h?!1:(x(),!0)}return{load:ne,homeHTML:ie,renderExamPanel:ee,renderExam:Ie,renderMonitor:Yt,leave:za,taking:()=>!!h,all:()=>l}}var V=(e,t=document)=>t.querySelector(e),Le=(e,t=document)=>[...t.querySelectorAll(e)],$=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),At=e=>_.skills.find(t=>t.id===e)?.name||e,um=e=>_.skills.find(t=>t.id===e)?.from||"",pm={mcq:"Code reading",output:"Type the output",trace:"Trace table",wr:"Written response",vocab:"Vocabulary",fr:"Free response",frq:"Free response"},Cd=(e,t)=>{try{return bd.renderToString(e,{displayMode:t,output:"mathml",throwOnError:!1})}catch{return $(e)}};function Qi(e){return String(e??"").replace(/\\\$/g,"\0").split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g).map(t=>/^\$\$[\s\S]+\$\$$/.test(t)?Cd(t.slice(2,-2),!0):/^\$[^$]+\$$/.test(t)?Cd(t.slice(1,-1),!1):$(t).replace(/\n/g,"<br>")).join("").replace(/\u0000/g,"$")}var wt=e=>_.lang==="math"?Qi(e):$(e),na=e=>_.typeNames?.[e]||pm[e]||e,$n=e=>e.type==="mcq"||e.type==="vocab",Wo={dbq:["Document-based question","Write an essay that responds to the question, using at least four of the documents and evidence beyond them. On the exam this is 60 minutes, with a 15-minute reading period."],leq:["Long essay question","Write an essay that responds to the question with a thesis, context, specific evidence, and reasoning. On the exam this is 40 minutes."],scotus:["SCOTUS comparison question","Answer each part in a few sentences, comparing the case described with the required Supreme Court case. On the exam this is about 20 minutes."],argument:["Argument essay","Write an essay with a defensible claim, evidence from at least one of the listed foundational documents and one more piece of evidence, reasoning, and a response to an opposing view. On the exam this is about 25 minutes."]},Ui=e=>(Wo[e.kind]||Wo.leq)[0],mm=e=>(Wo[e.kind]||Wo.leq)[1],Wn=e=>_.lang==="java"?sa(e):_.lang==="math"?Qi(e):$(e),fm=e=>{let t=[...e];for(let n=t.length-1;n>0;n--){let s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t},Nt=e=>Math.round(e*100),Ed={csharp:/(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|\b(\d+)\b|\b(int|string|bool|void|return|if|else|for|foreach|while|new|true|false|var|double|char|in|null)\b|\b(List|Console)\b/g,java:/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)')|\b(\d+(?:\.\d+)?)\b|\b(int|boolean|void|return|if|else|for|while|do|new|true|false|double|char|null|public|private|static|final|class|break|continue)\b|\b(String|Math|System|Integer|Double)\b/g};function gm(e){let t=new RegExp(Ed[_?.lang]||Ed.csharp),n="",s=0,a;for(;a=t.exec(e);){n+=$(e.slice(s,a.index));let o=a[1]?"co":a[2]?"st":a[3]?"nu":a[4]?"kw":"ty";n+=`<span class="${o}">${$(a[0])}</span>`,s=t.lastIndex}return n+$(e.slice(s))}var vt=(e,t)=>(t?`<div class="code-label">${$(t)}</div>`:"")+`<pre class="code"><code>${gm(e)}</code></pre>`;function sa(e){let t=n=>$(n).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>");return String(e??"").split(/\n{2,}/).map(n=>{let s=n.split(`
`),a=s.filter(r=>!/^\s*- /.test(r)),o=s.filter(r=>/^\s*- /.test(r));return o.length?`${a.length?t(a.join(`
`)).replace(/\n/g,"<br>"):""}</p><ul>${o.map(r=>`<li>${t(r.replace(/^\s*- /,""))}</li>`).join("")}</ul><p>`:t(n).replace(/\n/g,"<br>")}).join("</p><p>")}function Ze(e){return _.lang==="java"?sa(e):_.lang==="math"?Qi(e):_.lang!=="csharp"?$(e):$(e).replace(/(\b[A-Za-z_]+\[[^\]]*\]|\b[A-Za-z_]+\.(?:Count|Add|Length)\b(?: - \d)?|\b(?:i|n) (?:&lt;|&lt;=|&gt;|==|!=) [\w.]+|\bi\+\+|\breturn [-\w]+;?|\bint i = \d|\belse if\b|\bList&lt;\w+&gt;|\b[A-Z][a-zA-Z]+\([^)]*\))/g,"<code>$1</code>")}function Re(e){let t=document.createElement("div");t.className="toast",t.textContent=e,t.setAttribute("role","status"),document.body.append(t),setTimeout(()=>t.remove(),3200)}function As(e){if(!e)return"never";let t=(Date.now()-e)/1e3;return t<90?"just now":t<3600?`${Math.round(t/60)} min ago`:t<86400?`${Math.round(t/3600)} h ago`:`${Math.round(t/86400)} d ago`}var Bd=(e=new Date)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,Wi=e=>{let[t,n,s]=e.split("-").map(Number);return new Date(t,n-1,s).toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"})},Nd=()=>Fn.filter(e=>(e.courses||[]).includes(he.id)&&e.date>=Bd()).sort((e,t)=>e.date.localeCompare(t.date)),Ho=e=>{let t=new Set(e.topics||[]);return n=>t.has(n.skill)||n.topic!==void 0&&t.has(String(n.topic))};function wm(e){let t={};for(let a of e.forms||[]){let o=/^Topic (\d+\.\d+) Quiz: (.*)$/.exec(a.name);o&&(t[o[1]]=o[2])}let n=[...e.items,...(e.forms||[]).flatMap(a=>a.items)],s=(a,o)=>{let[r,i]=a.split(".").map(Number),[l,h]=o.split(".").map(Number);return r-l||i-h||a.localeCompare(o)};return e.skills.map(a=>({sk:a,topics:[...new Set(n.filter(o=>o.skill===a.id&&o.topic!==void 0).map(o=>String(o.topic)))].sort(s).map(o=>({t:o,name:t[o]||""}))})).filter(a=>n.some(o=>o.skill===a.sk.id))}var Fd=e=>(e.topics||[]).map(t=>_.skills.find(n=>n.id===t)?.name||t).join(", ");function Yo(){let e=new Date;e.setHours(0,0,0,0);let t=c=>{let[m,g,b]=c.split("-").map(Number);return new Date(m,g-1,b)},s=[...Nd().map(c=>({name:c.name,date:c.date})),..._.dates||(_.quizDate?[{name:_.quizName||_.title,date:_.quizDate}]:[])].sort((c,m)=>c.date.localeCompare(m.date)).find(c=>t(c.date)>=e);if(!s)return"";let[a,o,r]=s.date.split("-").map(Number),i=new Date(a,o-1,r),l=new Date;l.setHours(0,0,0,0);let h=Math.round((i-l)/864e5),d=i.toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"});if(h<0)return"";let p=s.name;return h===0?`${p} is today, ${d}.`:h===1?`${p} is tomorrow, ${d}.`:`${p} is ${d}, in ${h} days.`}var Ts=new URLSearchParams(location.search),os=Ts.has("demo")||!Ld,de,qe=null,Xe=null,Ne=null,zt=null,he=Kt[0],_=he.decks[0],ta=[...new Set(Kt.flatMap(e=>e.decks))];Vr(ta);var ln=[],Fn=[],xn=null,Pa=()=>zt?zt.admin?Kt:Kt.filter(e=>(zt.courses||[]).includes(e.id)):[],zn=()=>{let e=[...Pa(),...Ne?Ur(Ne).map(bs):[]];return e.filter((t,n)=>t&&e.indexOf(t)===n)},Go=()=>!!Ne||!!zt,Es=()=>Ne?Ne.id:"t-"+qe.uid,Oa=()=>Ne?.name||qe?.name||(qe?.login?"@"+qe.login:qe?.email||"");function Ss(e,t=!0){let n=zn().find(s=>s.id===e)||zn()[0]||Kt[0];if(he=n,_=n.decks[0],Yd[_.id]=n.id,t)try{localStorage.setItem("cs-review-course",n.id)}catch{}}var ke=document.getElementById("view"),Ce={session:null,mock:null};function Wt(){var e,t;return Xe.decks||(Xe.decks={}),(e=Xe.decks)[t=_.id]||(e[t]={cards:{},mocks:[]})}async function Ra(){Xe.lastActive=Date.now();try{await de.saveProgress(Es(),Xe)}catch(e){Re("Not saved. Check your connection, then answer the next one."),console.error(e)}}var ym=2*6e4,bm=10*6e4,zd=15e3,vm=6e4,Be={on:!1,pid:null,lastInput:0,lastTick:0,carry:0,lastFlush:0,dirty:!1},Wd=()=>Be.on&&Ne&&!zt&&Xe&&Es()===Be.pid,Vo=e=>{let t=new Date(e);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`};function km(e,t){var l,h;Be.carry+=e;let n=Math.floor(Be.carry/1e3);if(!n||!Xe)return;Be.carry-=n*1e3;let s=Xe.time||(Xe.time={days:{},sessions:[]}),a=he?.id||"",o=(l=s.days)[h=Vo(t)]||(l[h]={s:0,c:{}});o.s+=n,o.c[a]=(o.c[a]||0)+n;let r=s.sessions[s.sessions.length-1];r&&t-r.end<bm&&r.c===a?(r.end=t,r.s+=n):s.sessions.push({start:t-n*1e3,end:t,s:n,c:a}),s.sessions.length>300&&s.sessions.splice(0,s.sessions.length-300);let i=Object.keys(s.days).sort();if(i.length>400)for(let d of i.slice(0,i.length-400))delete s.days[d];Be.dirty=!0}function Md(){let e=Date.now(),t=Math.min(e-Be.lastTick,2*zd);if(Be.lastTick=e,!Wd()){Be.dirty=!1,Be.carry=0;return}document.visibilityState==="visible"&&e-Be.lastInput<ym&&km(t,e),Be.dirty&&e-Be.lastFlush>=vm&&(Be.lastFlush=e,Be.dirty=!1,Ra())}function xm(){if(Be.pid=Es(),Be.carry=0,Be.dirty=!1,Be.lastInput=Be.lastTick=Be.lastFlush=Date.now(),Be.on)return;Be.on=!0;let e=()=>{Be.lastInput=Date.now()};for(let n of["pointerdown","keydown","wheel","touchstart","scroll"])addEventListener(n,e,{passive:!0,capture:!0});setInterval(Md,zd);let t=()=>{Md(),Be.dirty&&Wd()&&(Be.dirty=!1,Be.lastFlush=Date.now(),Ra())};document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?t():Be.lastTick=Be.lastInput=Date.now()}),addEventListener("pagehide",t)}function vn(e,t,n){return Object.entries(e?.time?.days||{}).filter(([s])=>s>=t).reduce((s,[,a])=>s+(n?a.c?.[n]||0:a.s||0),0)}var Zs=e=>Vo(Date.now()-e*864e5);function kn(e){if(!e)return"0 min";let t=Math.round(e/60);return t<1?"under 1 min":t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}var Nn=null,Id={isTeacher:()=>Ft(),stats:e=>{let t=Wt().cards,n=an(_).filter(s=>s.skill===e);return{total:n.length,seen:n.filter(s=>t[s.id]?.n).length}},review:e=>{let t=_.skills.find(n=>n.id===e);Pm(e,"Project "+t.name)}},Ni={get backend(){return de},sid:()=>Es(),isTeacher:()=>Ft(),course:()=>he,toast:Re,byLastName:(e,t)=>Ko(e,t),runner:()=>os&&/^\d+$/.test(Ts.get("runner")||"")?`http://localhost:${Ts.get("runner")}/`:Ut.runner||"",pyodide:()=>os&&/^\/[\w/.-]+\/$/.test(Ts.get("pyodide")||"")?location.origin+Ts.get("pyodide"):"",getTest:()=>de.getTest(he.id)},jd={get courseId(){return he.id},isTeacher:()=>Js.isTeacher(),videos:()=>Js.videos(),saveVideo:(e,t)=>Js.saveVideo(e,t),removeVideo:e=>Js.removeVideo(e),toast:e=>Re(e),work:()=>de.loadWork(de.workId(Es(),"python")),zip:(e,t)=>Lr(e,Fs(t)),getTest:()=>de.getTest(he.id),saveTest:e=>de.saveTest(he.id,{...e,ts:Date.now()})},qa=()=>_.items?.length>0,Js={get courseId(){return he.id},isTeacher:()=>Ft()&&Pa().includes(he),async videos(){return Nn||(Nn=Object.fromEntries((await de.listVideos().catch(()=>[])).map(e=>[e.id,e]))),Nn},async saveVideo(e,t){let n={yt:t,course:he.id,by:qe.email||qe.login||"",ts:Date.now()};await de.saveVideo(e,n),(Nn||(Nn={}))[e]={id:e,...n}},async removeVideo(e){await de.deleteVideo(e),Nn&&delete Nn[e]}};function $m(e,t,n={}){let s=Wt();return s.cards[e.id]=jn(s.cards[e.id]||Hs(),t,Date.now(),n),Ra()}var Ft=()=>!!zt,Dd=e=>{let t=(e.name||e.login||e.email||"").trim().toLowerCase(),n=t.split(/\s+/);return n[n.length-1]+" "+t},Ko=(e,t)=>Dd(e).localeCompare(Dd(t)),Fi=()=>!!zt?.admin,Hd=()=>Ft()&&Pa().some(e=>e.decks.includes(_)),Tm=e=>e.subject||e.short.replace(/ \([^)]*\)$/,""),Yd={};function Sm(e){if(e.length<2)return"";let t=[...new Set(e.map(a=>a.decks[0]))].map(a=>e.filter(o=>o.decks[0]===a)),n=a=>a.includes(he)?he:a.find(o=>o.id===Yd[o.decks[0].id])||a[0],s=t.find(a=>a.includes(he))||[];return`${t.length>1?`<label class="coursepick"><span class="sr">Course</span><select id="coursepick">${t.map(a=>`<option value="${n(a).id}" ${a.includes(he)?"selected":""}>${$(Tm(a[0]))}</option>`).join("")}</select></label>`:""}
    ${s.length>1?`<label class="coursepick"><span class="sr">Section</span><select id="sectionpick">${s.map(a=>`<option value="${a.id}" ${a===he?"selected":""}>${$(a.period||a.short)}</option>`).join("")}</select></label>`:""}`}function Ks(){let e=location.hash.slice(1)||"home",t=[["home","Home"],...he.quests?[["setup","Setup"],["quests","Quests"]]:[],...he.projects?[["setup","Setup"],["projects","Projects"]]:[],...he.lessons?[["lessons","Assignments"]]:[],...qa()?[["review","Review"],["misses","My misses"]]:[],..._.mock?[["mock",_.mock.name]]:[]];Ft()&&t.push(["teacher","Class"]),Ft()&&(he.quests||he.projects||he.lessons)&&t.push(["work-list","Work"]),Hd()&&qa()&&t.push(["questions","Questions"]);let n=qe&&Go()?zn():[];V("#bar").innerHTML=`<div class="bar-in">
    <a class="mark" href="#home"><span class="tile" aria-hidden="true"></span>${$(Ut.name)}</a>
    ${Sm(n)}
    ${qe&&Go()?`<nav aria-label="Sections">${t.map(([s,a])=>`<a href="#${s}" ${e===s||s==="quests"&&(e.startsWith("quest-")||e.startsWith("work-q"))||s==="lessons"&&(e.startsWith("lesson-")||/^work-a\d/.test(e))||s==="projects"&&(e.startsWith("project-")||e.startsWith("work-")&&!/^work-(q\d|a\d|list|of-)/.test(e))||s==="work-list"&&e.startsWith("work-of-")?'aria-current="page"':""}>${a}</a>`).join("")}</nav>`:""}
    ${qe?`<div class="who">${qe.photo?`<img src="${$(qe.photo)}" alt="">`:""}<a href="#account" title="Your account">${$(Oa())}</a><button class="btn ghost small" id="signout">Sign out</button></div>`:""}
  </div>`,V("#signout")?.addEventListener("click",async()=>{await de.signOut(),location.hash=""}),Le("#coursepick, #sectionpick").forEach(s=>s.addEventListener("change",a=>{Ss(a.target.value),Ce.session=null,Ce.mock=null,Ce.focus=null;let o=location.hash.slice(1)||"home";o==="home"||o==="review"||o==="mock"||o==="teacher"||o==="questions"?cn():location.hash="home"})),V("#demoband").hidden=!os}var qd='<svg class="gh" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';function _d(e){let t=e?.code||"";return t==="auth/popup-closed-by-user"||t==="auth/cancelled-popup-request"?null:t==="auth/popup-blocked"?"The sign-in window was blocked. Allow pop-ups for this site and try again.":t==="auth/invalid-credential"||t==="auth/wrong-password"||t==="auth/user-not-found"||t==="auth/invalid-email"?"That email and password do not match. Check both, or use Forgot password.":t==="auth/too-many-requests"?"Too many tries. Wait a few minutes, or use Forgot password.":t==="auth/account-exists-with-different-credential"?"GitHub sign-in is not turned on yet for an email that also has a password. For now, sign in with your school email and password, and tell your teacher.":"Sign-in did not finish: "+(t||e?.message||"unknown error")}function Am(){ke.className="",ke.innerHTML=`<section class="panel signin enter">
    <span class="eyebrow">${$(Ut.school)}</span>
    <h1>${$(Ut.name)}</h1>
    <p>Spaced review, practice tests, and quests for your computer science course. What you get wrong comes back sooner.</p>
    <div class="stack">
      <b>Sign in with GitHub</b>
      ${os?`<button class="btn primary big" data-as="student">${qd} Try it as a student (GitHub)</button>
        <button class="btn big" data-as="teacher">Try it as the teacher</button>
        <button class="btn ghost" data-as="stranger">Try it as someone not on the class list</button>`:`<button class="btn primary big" id="signin">${qd} Sign in with GitHub</button>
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
      ${os?`<p class="small muted">Demo: try <code>${zo}</code> with the password <code>${rs}</code>.</p>`:""}
    </form>
    ${os?'<p class="small muted">Demo mode: there is no real sign-in, and progress is kept in this browser only.</p>':""}
  </section>`,Le("[data-as]").forEach(e=>e.addEventListener("click",()=>de.signInGithub(e.dataset.as))),V("#signin")?.addEventListener("click",async()=>{try{let e=await de.signInGithub();e?.login&&await rl(e)}catch(e){let t=_d(e);t&&Re(t)}}),V("#pwform").addEventListener("submit",async e=>{e.preventDefault();let t=V("#pwmsg");t.textContent="Signing in...";try{await de.signInEmail(V("#pwemail").value,V("#pwpass").value),t.textContent=""}catch(n){t.textContent=_d(n)||""}}),V("#forgot").addEventListener("click",async()=>{let e=V("#pwmsg"),t=V("#pwemail").value.trim();if(!/@/.test(t)){e.textContent="Type your school email above, then press Forgot password again.",V("#pwemail").focus();return}try{await de.sendReset(t)}catch{}e.textContent=`If ${t} has a sign-in here, a link to choose a new password is on its way. Check your school email, including the spam folder.`})}function Cm(){ke.className="",ke.innerHTML=qe.provider==="github"?`<section class="panel signin enter">
    <h1>You are not on a class list yet</h1>
    <p>You signed in as <b>@${$(qe.login||"")}</b>. A request to add this account has been sent. Until it is accepted, you can go on with <a href="#setup">Setup day</a>.</p>
    <p class="muted">If this is not the GitHub account you use for class, sign out and sign in with that one.</p>
    <div class="row"><button class="btn" id="again">Check again</button><button class="btn ghost" id="so2">Sign out</button></div>
  </section>`:`<section class="panel signin enter">
    <h1>You are not on a class list</h1>
    <p>You signed in as <b>${$(qe.email)}</b>, and no course has that email on its list. Ask your teacher to add it.</p>
    <div class="row"><button class="btn" id="again">Check again</button><button class="btn ghost" id="so2">Sign out</button></div>
  </section>`,V("#again").addEventListener("click",()=>rl(qe)),V("#so2").addEventListener("click",()=>de.signOut())}function Gd(e){return`${e?'<label class="small muted" for="pwcur">Current password</label><input type="password" id="pwcur" autocomplete="current-password" required>':""}
    <label class="small muted" for="pwnew">New password (at least 8 characters)</label><input type="password" id="pwnew" autocomplete="new-password" minlength="8" required>
    <label class="small muted" for="pwnew2">The new password again</label><input type="password" id="pwnew2" autocomplete="new-password" minlength="8" required>`}async function Qd(e,t){let n=V(".pwmsg",e),s=V("#pwnew",e).value;if(s.length<8)return n.textContent="Use at least 8 characters.",!1;if(s.trim().toLowerCase()===rs)return n.textContent=`Choose a password other than ${rs}: everyone starts with that one.`,!1;if(s!==V("#pwnew2",e).value)return n.textContent="The two new passwords are different. Type them again.",!1;n.textContent="Saving...";try{await de.setPassword(s,t?V("#pwcur",e).value:void 0)}catch(a){return n.textContent=a?.code==="auth/requires-recent-login"?"For safety, sign out, sign in again, and then change it.":a?.code==="auth/invalid-credential"||a?.code==="auth/wrong-password"?"The current password is not right.":"Not saved: "+(a?.code||a?.message),!1}return Xe.pwSet=!0,await Ra(),!0}function Em(){ke.className="",ke.innerHTML=`<section class="panel signin enter">
    <h1>Choose your own password</h1>
    <p>You signed in with the first password everyone starts with. Choose one only you know. You sign in with <b>${$(qe.email)}</b> and this password from now on.</p>
    <form class="stack" id="firstpw">${Gd(!1)}<div class="row"><button class="btn primary" type="submit">Save my password</button></div><p class="small muted pwmsg" role="status"></p></form>
  </section>`,V("#firstpw").addEventListener("submit",async e=>{e.preventDefault(),await Qd(e.target,!1)&&(Re("Password saved."),cn())})}function Mm(){ke.className="",ke.innerHTML=`<section class="panel enter">
    <span class="eyebrow">Your account</span><h1>${$(Oa())}</h1>
    <div class="tablewrap"><table><tbody>
      ${Ne?.email||qe.email?`<tr><td>School email</td><td>${$(Ne?.email||qe.email)}</td></tr>`:""}
      ${Ne&&!zt?`<tr><td>Time on the site</td><td>${$(kn(vn(Xe,Zs(6))))} in the last 7 days, ${$(kn(vn(Xe,"")))} in all. Your teacher sees this too. Only time while you are using the site counts.</td></tr>`:""}
      ${Ne?.ghId||qe.ghId?`<tr><td>GitHub</td><td>${Ne?.login||qe.login?"@"+$(Ne?.login||qe.login):"linked"}</td></tr>`:""}
      <tr><td>Signed in with</td><td>${qe.provider==="github"?"GitHub":"school email and password"}</td></tr>
      ${Ne?`<tr><td>Courses</td><td>${Ur(Ne).map(e=>$(bs(e)?.name||e)).join(", ")}</td></tr>`:""}
    </tbody></table></div>
    ${Ne?.email&&Ne?.ghId?'<p class="small muted">Either way of signing in opens this same account.</p>':""}
  </section>
  ${qe.provider==="password"?`<section class="panel"><h2>Change your password</h2>
    <form class="stack" id="chpw">${Gd(!0)}<div class="row"><button class="btn primary" type="submit">Change password</button><button class="btn ghost" type="button" id="resetme">Forgot the current one?</button></div><p class="small muted pwmsg" role="status"></p></form></section>`:""}`,V("#chpw")?.addEventListener("submit",async e=>{e.preventDefault(),await Qd(e.target,!0)&&(e.target.reset(),V(".pwmsg",e.target).textContent="Password changed.")}),V("#resetme")?.addEventListener("click",async()=>{try{await de.sendReset(qe.email)}catch{}V("#chpw .pwmsg").textContent=`A link to choose a new password is on its way to ${qe.email}.`})}function Im(e,t){let n=e?.time;if(!n)return'<section class="panel"><h2>Time on the site</h2><p class="small muted">No time recorded yet. Time is counted from 11/21/2026, while the site is open and in use (idle time is not counted).</p></section>';let s=Array.from({length:14},(l,h)=>{let d=Date.now()-(13-h)*864e5,p=Vo(d);return{t:d,key:p,s:n.days[p]?.c?.[t]||0}}),a=Math.max(1800,...s.map(l=>l.s)),o=(n.sessions||[]).filter(l=>l.c===t).slice(-12).reverse(),r=l=>new Date(l).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}),i=l=>new Date(l).toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"});return`<section class="panel"><h2>Time on the site</h2>
    <p>${kn(vn(e,Zs(6),t))} in the last 7 days \xB7 ${kn(vn(e,Zs(29),t))} in the last 30 days \xB7 ${kn(vn(e,"",t))} in all</p>
    <div class="timebars" role="img" aria-label="Minutes on the site each day for the last 14 days">${s.map(l=>`<div class="tb" title="${$(i(l.t))}: ${$(kn(l.s))}"><i><span style="height:${Math.round(l.s/a*100)}%"></span></i><small>${new Date(l.t).getDate()}</small></div>`).join("")}</div>
    ${o.length?`<div class="tablewrap"><table><thead><tr><th>Day</th><th>From</th><th>To</th><th class="num">Active</th></tr></thead><tbody>${o.map(l=>`<tr><td>${$(i(l.start))}</td><td>${$(r(l.start))}</td><td>${$(r(l.end))}</td><td class="num">${$(kn(l.s))}</td></tr>`).join("")}</tbody></table></div>`:""}
    <p class="small muted">Active time only: the site counts time while it is open and the student has clicked, typed, or scrolled in the last 2 minutes. A session ends after 10 minutes without activity.</p></section>`}var jm=e=>an(_).some(t=>(!e.types||e.types.includes(t.type))&&(!e.skills||e.skills.includes(t.skill))&&(!e.filter||e.filter(t)));function Dm(){ke.className="";let e=Wt(),t=Hr(_,e.cards),n=zr(_,e.cards),s=Object.values(e.cards).reduce((l,h)=>l+(h.n||0),0),a=e.mocks[e.mocks.length-1],o=e.mocks.reduce((l,h)=>Math.max(l,h.score),-1),r=t.next<1/0?Math.max(1,Math.round((t.next-Date.now())/6e4)):null,i=r===null?"":r<90?`${r} min`:r<2880?`${Math.round(r/60)} h`:`${Math.round(r/1440)} days`;ke.innerHTML=`
  <section class="hero">
    <span class="eyebrow">${$(_.course)}</span>
    <h1>${$(_.title)}</h1>
    ${Yo()?`<p class="countdown">${$(Yo())}</p>`:""}
  </section>
  <div id="exambanner">${xn.homeHTML()}</div>
  <section class="choices-home">
    ${he.lessons?`<div class="panel mode">
      <span class="eyebrow">Assignments</span>
      <p class="small muted">Learn Python by typing and running it here, one assignment for each class. Then move to VS Code with a dataset of your own.</p>
      <div class="row"><a class="btn primary big" href="#lessons">Open the assignments</a></div>
    </div>`:""}
    ${qa()?`<div class="panel mode">
      <span class="eyebrow">Review</span>
      <div class="row"><span class="num">${t.due}</span><span class="muted">due now</span><span class="num">${t.fresh}</span><span class="muted">new</span></div>
      <p class="small muted">${t.due+t.fresh?"Ten at a time. Anything you miss comes back in the same set.":`All caught up. The next card is due in ${$(i)}. Keep going to practice the ones you know least.`}</p>
      <button class="btn primary big" data-focus="">${t.due+t.fresh?"Start review":"Keep going"}</button>
      ${_.focus?`<div class="row small"><span class="muted">Only:</span>${_.focus.filter(jm).map(l=>`<button class="btn ghost small" data-focus="${l.id}">${$(l.name)}</button>`).join("")}</div>`:""}
      ${Nd().slice(0,3).map(l=>`<div class="assess"><div><b>${$(l.name)}</b> <span class="small muted">\xB7 ${$(Wi(l.date))} \xB7 ${_.items.filter(Ho(l)).length} questions on ${$(Fd(l))}</span></div>
        <div class="row small"><button class="btn small" data-focus="a:${$(l.id)}">Review for it</button>${(_.forms||[]).filter(h=>h.items.length&&h.items.every(Ho(l))).map(h=>`<button class="btn ghost small" data-startform="${$(h.id)}" title="${$(h.name)}">${$(h.short||h.name)} quiz</button>`).join("")}</div></div>`).join("")}
    </div>`:""}
    ${he.projects?`<div class="panel mode">
      <span class="eyebrow">Projects</span>
      <p class="small muted">Twelve projects, from a search tree to data compression. Each page has the starting code, a path through the project, and hints.</p>
      <div class="row"><a class="btn big" href="#projects">Open the projects</a></div>
    </div>`:""}
    ${he.quests?`<div class="panel mode">
      <span class="eyebrow">Quests</span>
      <p class="small muted">Write the classes that run the dungeon crawler, one quest at a time, in VS Code on your own computer.</p>
      <div class="row"><a class="btn big" href="#quests">Open the quests</a><a class="btn ghost" href="#setup">Setup day</a></div>
    </div>`:""}
    ${_.mock?`<div class="panel mode">
      <span class="eyebrow">${$(_.mock.name)}</span>
      <div class="row"><span class="num">${_.mock.stat?_.mock.stat[0]:_.mock.total}</span><span class="muted">${$(_.mock.stat?_.mock.stat[1]:"points")}</span></div>
      <p class="small muted">${$(_.mock.blurb)}${a?` Last: ${a.score} / ${a.total??_.mock.total}.`:""}</p>
      <a class="btn big" href="#mock">${$(_.mock.cta||`Take a ${_.mock.name.toLowerCase()}`)}</a>
    </div>`:""}
  </section>
  ${qa()?`${_m(e.cards)}
  <section class="panel">
    <div class="row spread"><h2>Skills</h2><span class="small muted">${s} answered</span></div>
    <div class="skills">
      ${_.skills.filter(l=>n[l.id].total).map(l=>`<div class="skill">
        <div><b>${$(l.name)}</b> <span class="from">${$(l.from)} \xB7 seen ${n[l.id].seen} of ${n[l.id].total}</span></div>
        <div class="meter ${n[l.id].value>=.8?"good":""}" role="img" aria-label="${Nt(n[l.id].value)} percent"><i style="width:${Nt(n[l.id].value)}%"></i></div>
        <span class="pct">${Nt(n[l.id].value)}%</span></div>`).join("")}
    </div>
    <p class="small muted">A skill is full when every item in it has been answered right three times in a row, spaced out over days.</p>
  </section>`:""}`,al(),xn.load().then(()=>{let l=V("#exambanner");l&&location.hash.slice(1)in{"":1,home:1}&&(l.innerHTML=xn.homeHTML())}),Le("[data-startform]").forEach(l=>l.addEventListener("click",()=>{Ce.startForm=l.dataset.startform,Ce.mock=null,location.hash==="#mock"?cn():location.hash="mock"})),Le("[data-focus]").forEach(l=>l.addEventListener("click",()=>{Ce.focus=l.dataset.focus||null,Ce.session=null,location.hash==="#review"?cn():location.hash="review"}))}function hn(e,t=!0){let n=s=>{let a=s.lead?`<b>${$(s.lead)}</b> `:"";return s.ul?`<div class="sblock">${a?`<p>${a}</p>`:""}<ul>${s.ul.map(o=>`<li>${wt(o)}</li>`).join("")}</ul></div>`:s.svg?`<figure class="graphwrap">${s.svg}${s.caption?`<figcaption class="small muted">${wt(s.caption)}</figcaption>`:""}</figure>`:s.img?`<figure class="imgwrap"><img src="${$(s.img)}" alt="${$(s.alt||"")}" loading="lazy" decoding="async"${s.w&&s.h?` width="${s.w}" height="${s.h}"`:""}>${s.caption?`<figcaption class="small">${wt(s.caption)}</figcaption>`:""}<p class="credit small muted">${$(s.credit||"")}${s.license?` (${$(s.license)})`:""}${s.url?` <a href="${$(s.url)}" target="_blank" rel="noopener">(source)</a>`:""}</p></figure>`:s.cite!==void 0?`<p class="cite small muted">${s.kind==="practice"||s.kind==="map"?$(s.cite):`Source: ${$(s.cite)}${s.url?` <a href="${$(s.url)}" target="_blank" rel="noopener">(text)</a>`:""}`}</p>`:s.pre?`<div class="sblock">${a?`<p>${a}</p>`:""}<pre class="log">${$(s.pre)}</pre></div>`:s.table?`<div class="tablewrap"><table class="srctable"><thead><tr>${s.table.head.map(o=>`<th>${wt(o)}</th>`).join("")}</tr></thead><tbody>${s.table.rows.map(o=>`<tr>${o.map(r=>`<td>${wt(r)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:`<p>${a}${wt(s.p)}</p>`};return`<details class="sources" ${t?"open":""}><summary>${$(e.label||"Sources")}: ${$(e.name)}</summary>
    <p class="small muted">${wt(e.intro)}</p>
    ${e.sources.map(s=>`<section class="source">${s.title?`<h3>${$(s.title)}</h3>`:""}${s.blocks.map(n).join("")}</section>`).join("")}</details>`}var Vi=e=>/^(SAQ|Concept|Quantitative)/.test(e.part)?`<p class="small muted">${$(e.part)}. ${wt(e.lead)}</p><div class="prompt"><b>(${$(e.sub)})</b> ${wt(e.prompt)}</div>`:`<p class="small muted">Part ${$(e.part)}. ${wt(e.lead)}</p><div class="prompt"><b>${$(e.part)} (${$(e.sub)})</b> ${wt(e.prompt)}</div>`,Ki=e=>`${e.lead?`<p>${wt(e.lead)}</p>`:""}<div class="prompt">${e.part?`<b>${$(e.part)}</b> `:""}${wt(e.prompt)}</div>`,Ud=e=>_.lang==="math"&&_.calcChips!==!1&&($n(e)||e.type==="frq")?`<span class="chip ${e.calc?"accent":""}">${e.calc?"Calculator":"No calculator"}</span>`:"";function Vd(e,t={}){let n=`<div class="row"><span class="chip accent">${$(At(e.skill))}</span><span class="chip">${$(na(e.type))}</span>${Ud(e)}${t.tag?`<span class="chip">${$(t.tag)}</span>`:""}</div>`;return e.type==="frq"?`${n}
      ${e.set?hn(_.sets[e.set],t.sourcesOpen!==!1):""}
      ${Ki(e)}
      <label for="wr-${e.id}" class="small muted">Your work and answer (or work on paper, then score yourself)</label>
      <textarea class="wr" id="wr-${e.id}" spellcheck="false"></textarea>`:e.type==="essay"?`${n}
      ${e.set?hn(_.sets[e.set],t.sourcesOpen!==!1):""}
      <div class="prompt"><b>${Ui(e)}.</b> ${$(e.prompt)}</div>
      <p class="small muted">${mm(e)}</p>
      <label for="wr-${e.id}" class="small muted">Your essay</label>
      <textarea class="wr essay-in" id="wr-${e.id}" spellcheck="true"></textarea>`:e.type==="code"?`${n}
      <h3 class="ctitle">${$(e.title)}</h3>
      <div class="prompt md"><p>${sa(e.prompt)}</p></div>
      ${e.given?vt(e.given):""}
      ${e.sample?`<pre class="log">${$(e.sample)}</pre>`:""}
      <label for="wr-${e.id}" class="small muted">Your code</label>
      <textarea class="wr code-in" id="wr-${e.id}" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>`:e.type==="fr"?`${n}
      ${e.set?hn(_.sets[e.set],t.sourcesOpen!==!1):""}
      ${Vi(e)}
      <label for="wr-${e.id}" class="small muted">Your answer</label>
      <textarea class="wr" id="wr-${e.id}" spellcheck="true"></textarea>`:e.type==="wr"?`${n}
      <span class="src">${$(e.source)}</span>
      <p class="small muted">Answer in full sentences, about the code shown. Use the names from the code.</p>
      ${vt(e.listI,Qo(e,0))}
      ${vt(e.listII,Qo(e,1))}
      ${e.call?`<p class="small">It is called as <code>${$(e.call)}</code></p>`:""}
      <div class="prompt">${$(e.prompt)}</div>
      <label for="wr-${e.id}" class="small muted">Your answer</label>
      <textarea class="wr" id="wr-${e.id}" spellcheck="true"></textarea>`:`${n}
    ${e.set&&_.sets?.[e.set]?hn(_.sets[e.set],t.sourcesOpen!==!1):""}
    ${e.stem?`<p>${Ze(e.stem)}</p>`:""}
    ${e.classes?vt(e.classes):""}
    ${e.methods?vt(e.methods):""}
    ${e.code?vt(e.code):""}
    ${e.log?`<pre class="log">${$(e.log)}</pre>`:""}
    <p><b>${Ze(e.question)}</b></p>`}function Ji(e,t,{mode:n="review",onAnswer:s,saved:a,sourcesOpen:o=!0}={}){e.innerHTML=Vd(t,{mode:n,sourcesOpen:o}),e.dataset.item=t.id;let r=document.createElement("div");if(r.className="stack",e.append(r),$n(t)){let i=a?.order||fm(t.choices.map((h,d)=>d));r.innerHTML=`<div class="opts" role="group" aria-label="Choices">${i.map((h,d)=>`
      <button class="opt ${t.mono?"mono":""}" data-k="${h}"><span class="letter">${"ABCD"[d]}</span><span class="txt">${Wn(t.choices[h])}</span></button>`).join("")}</div>`;let l=Le(".opt",r);a?.choice!==void 0&&l.find(h=>+h.dataset.k===a.choice)?.classList.add("picked"),l.forEach(h=>h.addEventListener("click",()=>{let d=+h.dataset.k;if(n==="mock"){l.forEach(m=>m.classList.toggle("picked",m===h)),s?.({choice:d,order:i,right:d===t.answer});return}l.forEach(m=>{m.disabled=!0});let p=d===t.answer;h.classList.add(p?"right":"wrong");let c=l.find(m=>+m.dataset.k===t.answer);c.classList.add("right");for(let m of new Set([h,c]))m.insertAdjacentHTML("beforeend",`<span class="why">${Ze(t.why[+m.dataset.k])}</span>`);r.insertAdjacentHTML("beforeend",`<div class="feedback ${p?"ok":"no"}"><span class="verdict">${p?"Right.":"Not this time."}</span></div>`),s?.({result:p?1:0,extra:{choice:d}})}));return}if(t.type==="output"){r.innerHTML=`<label class="small muted" for="out-${t.id}">What is printed</label>
      <textarea class="out" id="out-${t.id}" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
      <div class="row"><button class="btn primary" id="check">Check</button></div>`;let i=V("textarea",r);V("#check",r).addEventListener("click",()=>{let l=Gr(i.value),h=Gr(t.answer),d=l===h;i.readOnly=!0,V("#check",r).remove();let p=l.split(`
`),c=h.split(`
`),m=c.findIndex((x,T)=>x!==p[T]),g=m===-1?p.length>c.length?c.length:-1:m,b=(x,T)=>x.map((y,D)=>D===T?`<mark>${$(y)||" "}</mark>`:$(y)).join(`
`);r.insertAdjacentHTML("beforeend",`<div class="feedback ${d?"ok":"no"}">
        <span class="verdict">${d?"Right.":"Not quite. The first line that differs is marked."}</span>
        ${d?"":`<div class="cmp"><div><span class="small muted">You typed</span><pre>${b(p,g)}</pre></div><div><span class="small muted">Printed</span><pre>${b(c,-1)}</pre></div></div>`}
        <p>${Ze(t.why)}</p></div>`),s?.({result:d?1:0,extra:{typed:i.value}})});return}if(t.type==="trace"){let i=new Set(t.given.map(([l,h])=>l+","+h));r.innerHTML=`<div class="tablewrap"><table class="trace"><thead><tr>${t.columns.map(l=>`<th>${$(l)}</th>`).join("")}</tr></thead><tbody>
      ${t.rows.map((l,h)=>`<tr>${l.map((d,p)=>i.has(h+","+p)?`<td class="given">${$(d)}</td>`:`<td><input type="text" id="t-${t.id}-${h}-${p}" data-r="${h}" data-c="${p}" aria-label="${$(t.columns[p])}, row ${h+1}" autocapitalize="off" autocomplete="off" spellcheck="false"></td>`).join("")}</tr>`).join("")}
      </tbody></table></div>
      <div class="row"><button class="btn primary" id="check">Check</button></div>`,V("#check",r).addEventListener("click",()=>{let l=!0;Le("input",r).forEach(h=>{let d=t.rows[+h.dataset.r][+h.dataset.c],p=Qr(h.value)===Qr(d);l&&(l=p),h.classList.add(p?"ok":"no"),h.readOnly=!0,p||(h.title="Answer: "+d)}),V("#check",r).remove(),r.insertAdjacentHTML("beforeend",`<div class="feedback ${l?"ok":"no"}">
        <span class="verdict">${l?"Right.":"Not quite. The red cells are wrong. The right table:"}</span>
        ${l?"":`<div class="tablewrap"><table><thead><tr>${t.columns.map(h=>`<th>${$(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(h=>`<tr>${h.map(d=>`<td class="mono">${$(d)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}
        <p>${Ze(t.why)}</p></div>`),s?.({result:l?1:0})});return}if(t.type==="frq"){let i=V("textarea",e);if(a?.text&&(i.value=a.text),n==="mock"){i.addEventListener("input",()=>s?.({text:i.value}));return}r.innerHTML='<div class="row"><button class="btn primary" id="score">Score my answer</button></div>',V("#score",r).addEventListener("click",()=>{i.readOnly=!0,V("#score",r).remove(),Da(r,t,(l,h)=>s?.({result:Fo(t,l),extra:{wr:{text:i.value.slice(0,4e3),score:l,levels:h,ts:Date.now()}}}))});return}if(t.type==="essay"){let i=V("textarea",e);if(a?.text&&(i.value=a.text),n==="mock"){i.addEventListener("input",()=>s?.({text:i.value}));return}r.innerHTML='<div class="row"><button class="btn primary" id="score">Score my essay</button></div>',V("#score",r).addEventListener("click",()=>{i.readOnly=!0,V("#score",r).remove(),Da(r,t,(l,h)=>s?.({result:Fo(t,l),extra:{wr:{text:i.value.slice(0,8e3),score:l,levels:h,ts:Date.now()}}}))});return}if(t.type==="code"){let i=V("textarea",e);if(i.addEventListener("keydown",l=>{if(l.key==="Tab"){l.preventDefault();let h=i.selectionStart;i.setRangeText("    ",h,i.selectionEnd,"end"),n==="mock"&&s?.({text:i.value})}}),a?.text&&(i.value=a.text),n==="mock"){i.addEventListener("input",()=>s?.({text:i.value}));return}r.innerHTML='<div class="row"><button class="btn primary" id="score">Score my code</button></div>',V("#score",r).addEventListener("click",()=>{i.readOnly=!0,V("#score",r).remove(),Da(r,t,(l,h)=>s?.({result:Fo(t,l),extra:{wr:{text:i.value.slice(0,4e3),score:l,levels:h,ts:Date.now()}}}))});return}if(t.type==="fr"){let i=V("textarea",e);if(a?.text&&(i.value=a.text),n==="mock"){i.addEventListener("input",()=>s?.({text:i.value}));return}r.innerHTML='<div class="row"><button class="btn primary" id="score">Score my answer</button></div>',V("#score",r).addEventListener("click",()=>{i.readOnly=!0,V("#score",r).remove(),Zi(r,t,l=>s?.({result:l,extra:{wr:{text:i.value.slice(0,3e3),score:l,levels:[l],ts:Date.now()}}}))});return}if(t.type==="wr"){let i=V("textarea",e);if(a?.text&&(i.value=a.text),n==="mock"){i.addEventListener("input",()=>s?.({text:i.value}));return}r.innerHTML='<div class="row"><button class="btn primary" id="score">Score my answer</button></div>',V("#score",r).addEventListener("click",()=>{i.readOnly=!0,V("#score",r).remove(),tl(r,t,i.value,(l,h)=>s?.({result:l===4?1:l>=2?.5:0,extra:{wr:{text:i.value.slice(0,3e3),score:l,levels:h,ts:Date.now()}}}))})}}function Da(e,t,n,{showModel:s=!0}={}){let a=document.createElement("div");a.className="stack";let o=t.rows.map(l=>({...l,levels:l.levels||["Not earned",l.earns]}));a.innerHTML=`<p><b>${t.type==="essay"?"Score your essay with the AP rubric, one row at a time.":t.type==="frq"?"Score your work with the scoring guidelines, one point at a time.":"Score your code, one row at a time."}</b> ${t.type==="essay"?"Pick the level your essay reaches in each row.":t.type==="frq"?"Give a point only when your work shows exactly what it says, with the supporting work.":"Each row is a point. Give the point only when your code does what the row says."}</p>
    <div class="rubric">${o.map((l,h)=>`<fieldset class="rrow"><legend>${$(l.name)}</legend>
      ${l.levels.map((d,p)=>`<label class="lvl"><input type="radio" name="r-${t.id}-${h}" value="${p}" id="r-${t.id}-${h}-${p}"><span class="pts">${p} pt${p===1?"":"s"}</span><span>${Ze(d)}</span></label>`).join("")}
    </fieldset>`).join("")}</div>
    ${t.notes?`<p class="small muted">${Ze(t.notes)}</p>`:""}
    <div class="row"><button class="btn primary" id="savewr" disabled>Save my score</button></div>`,e.append(a);let r=V("#savewr",a),i=()=>o.map((l,h)=>{let d=V(`input[name="r-${t.id}-${h}"]:checked`,a);return d?+d.value:null});a.addEventListener("change",()=>{r.disabled=i().some(l=>l===null)}),r.addEventListener("click",()=>{let l=i(),h=l.reduce((d,p)=>d+p,0);Le("input",a).forEach(d=>{d.disabled=!0}),r.remove(),s&&a.insertAdjacentHTML("beforeend",Xi(t,h)),n(h,l)})}function Xi(e,t){let n=Tt(e),s=`<div class="feedback ${t===n?"ok":t*2>=n?"part":"no"}"><span class="verdict">${t} / ${n}.</span></div>`;return e.type==="frq"?`${s}
    <div class="stack"><b>A full-credit solution</b><div class="model">${wt(e.solution)}</div></div>`:e.type==="essay"?`${s}
    <div class="stack"><b>A strong response</b><div class="model">${$(e.model)}</div></div>
    ${e.docs?.length?`<div class="stack"><b>What each document offers</b><ul class="small">${e.docs.map(a=>`<li>${$(a)}</li>`).join("")}</ul></div>`:""}
    ${e.evidence?.length?`<div class="stack"><b>Evidence a strong essay could use</b><ul class="small">${e.evidence.map(a=>`<li>${$(a)}</li>`).join("")}</ul></div>`:""}`:`${s}
    <div class="stack"><b>A full-credit solution</b>${vt(e.solution)}</div>`}function Zi(e,t,n,{showExamples:s=!0}={}){let a=document.createElement("div");a.className="stack",a.innerHTML=`<p><b>Score your answer.</b> One point, all or nothing, the way the AP exam scores it.</p>
    <div class="guide"><p><b>Earns the point:</b> ${$(t.earns)}</p>
      <div class="cols2"><div><b class="small">Answers that earn the point</b><ul>${t.yes.map(r=>`<li>${$(r)}</li>`).join("")}</ul></div>
      <div><b class="small">Answers that do not</b><ul>${t.no.map(r=>`<li>${$(r)}</li>`).join("")}</ul></div></div></div>
    <fieldset class="rrow"><legend>Your answer</legend>
      <label class="lvl"><input type="radio" name="f-${t.id}" value="1" id="f-${t.id}-1"><span class="pts">1 pt</span><span>earns the point</span></label>
      <label class="lvl"><input type="radio" name="f-${t.id}" value="0" id="f-${t.id}-0"><span class="pts">0 pts</span><span>does not earn it</span></label>
    </fieldset>
    <div class="row"><button class="btn primary" id="savewr" disabled>Save my score</button></div>`,e.append(a);let o=V("#savewr",a);a.addEventListener("change",()=>{o.disabled=!V(`input[name="f-${t.id}"]:checked`,a)}),o.addEventListener("click",()=>{let r=+V(`input[name="f-${t.id}"]:checked`,a).value;Le("input",a).forEach(i=>{i.disabled=!0}),o.remove(),s&&a.insertAdjacentHTML("beforeend",el(t,r)),n(r)})}function el(e,t){return`<div class="feedback ${t?"ok":"no"}"><span class="verdict">${t} / 1.</span></div>
    <div class="stack"><b>An answer that earns the point</b><div class="model">${$(e.example)}</div></div>
    <div class="stack"><b>An answer that does not</b><div class="model weak">${$(e.notExample)}</div></div>`}var Qo=(e,t)=>e.labels?.[t]||["List (i)","List (ii)"][t];function tl(e,t,n,s,{showModel:a=!0}={}){let o=document.createElement("div");o.className="stack",o.innerHTML=`<p><b>Score your answer against the quiz's rubric rows.</b> Read your answer, then pick the level it reaches in each row.</p>
    <div class="rubric">${t.rows.map((l,h)=>`<fieldset class="rrow"><legend>${$(l.name)}</legend>
      ${l.levels.map((d,p)=>`<label class="lvl"><input type="radio" name="r-${t.id}-${h}" value="${p}" id="r-${t.id}-${h}-${p}"><span class="pts">${p} pt${p===1?"":"s"}</span><span>${Ze(d)}</span></label>`).join("")}
    </fieldset>`).join("")}</div>
    <p class="small muted">${$(t.note)}</p>
    <div class="row"><button class="btn primary" id="savewr" disabled>Save my score</button></div>`,e.append(o);let r=V("#savewr",o),i=()=>t.rows.map((l,h)=>{let d=V(`input[name="r-${t.id}-${h}"]:checked`,o);return d?+d.value:null});o.addEventListener("change",()=>{r.disabled=i().some(l=>l===null)}),r.addEventListener("click",()=>{let l=i(),h=l.reduce((p,c)=>p+c,0);Le("input",o).forEach(p=>{p.disabled=!0}),r.remove();let d=l.every(p=>p===2);a&&o.insertAdjacentHTML("beforeend",nl(t,h,d)),s(h,l)})}function nl(e,t,n){return`<div class="feedback ${t===4?"ok":t>=2?"part":"no"}">
    <span class="verdict">${t} / 4. ${n?"Both halves are there, so the exam would give the point.":"On the exam this earns no point: the exam gives its one point only when both halves are there."}</span></div>
    <div class="stack"><b>A model answer</b><div class="model">${$(e.model)}</div></div>
    ${e.facts?`<p class="small"><b>From a run of the code:</b> ${Ze(e.facts)}</p>`:""}
    ${e.factsTable?`<div class="stack"><b>Changes that build and run, and what they print</b><div class="tablewrap"><table><thead><tr><th>Change</th><th>What comes out</th></tr></thead><tbody>${e.factsTable.map(([s,a])=>`<tr><td class="mono">${$(s)}</td><td>${Ze(a)}</td></tr>`).join("")}</tbody></table></div></div>`:""}`}var Jo=()=>[..._.items,...(_.forms||[]).flatMap(e=>e.items)];function qm(e){let t=(_.forms||[]).find(n=>n.items.includes(e));return t?t.name:"Review"}function Ms(e){return Jo().filter(t=>e[t.id]?.n&&e[t.id].last!==null&&e[t.id].last<1).sort((t,n)=>e[n.id].ts-e[t.id].ts)}function Kd(e){var n;let t={};for(let s of Jo()){let a=e[s.id];if(!a?.n)continue;let o=t[n=s.skill]||(t[n]={skill:s.skill,n:0,c:0,seen:0,missed:0});o.n+=a.n,o.c+=a.c,o.seen++,a.last!==null&&a.last<1&&o.missed++}return Object.values(t).map(s=>({...s,acc:s.c/s.n})).sort((s,a)=>a.missed/a.seen-s.missed/s.seen||s.acc-a.acc)}var sl=e=>{let t=e.type==="essay"?e.prompt:e.type==="code"?e.title:e.type==="fr"?`${e.part} (${e.sub}) ${e.prompt}`:e.type==="frq"?`${e.part||""} ${e.prompt}`:e.type==="wr"?e.prompt:e.type==="vocab"?e.stem:(e.stem&&!/^Consider the following/.test(e.stem)?e.stem+" ":"")+(e.question||""),n=String(t).replace(/`/g,"").replace(/\*\*/g,"");if(n.length<=110)return n;let s=107;if((n.slice(0,s).match(/(^|[^\\])\$/g)||[]).length%2){let a=n.indexOf("$",s);s=a<0?n.length:a+1}return n.slice(0,s)+(s<n.length?"...":"")};function _m(e){let t=Ms(e),n=Kd(e).filter(s=>s.missed).slice(0,3);return t.length?`<section class="panel">
    <div class="row spread"><h2>My misses</h2><a class="btn" href="#misses">See them all</a></div>
    <p>${t.length} ${t.length===1?"question":"questions"} to answer again${n.length?`. Most missed: ${n.map(s=>`<b>${$(At(s.skill))}</b>`).join(", ")}`:""}.</p>
    <div class="row"><button class="btn primary" data-drill="misses">Practice my misses</button></div>
  </section>`:""}function Xo(e,t,n){if(!e.length){Re("Nothing to practice there yet.");return}Ce.session={queue:e.slice(0,10).map(s=>({it:s,again:!1})),i:0,marks:[],extra:!1,requeued:{},focus:t,again:n},location.hash==="#review"?La():location.hash="review"}function Jd(){Xo(Ms(Wt().cards),"My misses",Jd)}function Xd(e){let t=Wt().cards,n=Ms(t).filter(a=>a.skill===e),s=an(_).filter(a=>a.skill===e&&!n.includes(a)).sort((a,o)=>(t[a.id]?.n?t[a.id].b:.5)-(t[o.id]?.n?t[o.id].b:.5)||(t[a.id]?.ts||0)-(t[o.id]?.ts||0));Xo([...n,...s.filter(a=>!["wr","fr","code","essay","frq"].includes(a.type)),...s.filter(a=>["wr","fr","code","essay","frq"].includes(a.type)).slice(0,1)],At(e),()=>Xd(e))}function Pm(e,t){let n=Wr(_,Wt().cards,{skills:[e],size:10,longCap:2});Ce.session={queue:n.items.map(s=>({it:s,again:!1})),i:0,marks:[],extra:n.extra,requeued:{},focus:t},location.hash==="#review"?La():location.hash="review"}function Zd(e,t){let n=Wt().cards,s=new Date().toISOString().slice(0,10),a=p=>!["wr","fr","code","essay","frq"].includes(p.type),o=an(_).filter(p=>p.topic===e&&a(p)),r=o.filter(p=>n[p.id]?.n&&n[p.id].last!==null&&n[p.id].last<1),i=(_.forms||[]).filter(p=>p.id!==t&&(p.date||"")<s).flatMap(p=>p.items).filter(p=>p.topic===e&&a(p)),l=new Set,h=[...r,...o,...i].filter(p=>!l.has(p.id)&&l.add(p.id)),d=_.guide[e];Xo(h.slice(0,10),`Topic ${e}: ${d?d.name:""}`,()=>Zd(e,t))}function Om(e,t,n,s=[]){if(!_.guide)return"";let a=new Map;for(let c of t){if(!c.topic||!_.guide[c.topic])continue;let m=a.get(c.topic)||{n:0,ok:0,rows:[]};m.n++,n.answers[c.id]?.choice===c.answer&&m.ok++,a.set(c.topic,m)}for(let c of s){if(!c.topic||!_.guide[c.topic]||!c.rows)continue;let m=a.get(c.topic)||{n:0,ok:0,rows:[]},g=n.wr[c.id]?.levels||[];c.rows.forEach((b,x)=>{m.n++,g[x]?m.ok++:m.rows.push(b.name)}),a.set(c.topic,m)}if(!a.size)return"";let o=c=>c.split(".").map(Number),r=[...a.entries()].sort((c,m)=>c[1].ok/c[1].n-m[1].ok/m[1].n||o(c[0])[0]-o(m[0])[0]||o(c[0])[1]-o(m[0])[1]),i=r.filter(([,c])=>c.ok<c.n),l=r.filter(([,c])=>c.ok===c.n),h=new Date().toISOString().slice(0,10),d=c=>!["wr","fr","code","essay","frq"].includes(c.type),p=c=>an(_).filter(m=>m.topic===c&&d(m)).length+(_.forms||[]).filter(m=>m.id!==e&&(m.date||"")<h).flatMap(m=>m.items).filter(m=>m.topic===c&&d(m)).length;return`<div class="stack focusreport"><b>What to focus on</b>
    ${i.length?`<p class="small muted">Topics from this quiz where points were lost, the weakest first (a free-response row is a point). Read the CSAwesome lesson, then practice the topic here until it feels easy.</p>
    <div class="tablewrap"><table><thead><tr><th>Topic</th><th class="num">Earned</th><th>CSAwesome</th><th>On this site</th></tr></thead><tbody>${i.map(([c,m])=>{let g=_.guide[c],b=p(c);return`<tr><td><b>${$(c)}</b> ${$(g.name)}${m.rows.length?`<br><span class="small muted">Free-response rows missed: ${m.rows.map($).join("; ")}</span>`:""}</td><td class="num">${m.ok} of ${m.n}</td><td><a href="${$(g.url)}" target="_blank" rel="noopener">Read ${$(c)}</a></td><td>${b?`<button class="btn small primary" data-drill="topic:${$(c)}|${$(e||"")}">Practice ${$(c)} (${Math.min(b,10)})</button>`:`<button class="btn small" data-drill="skill:${$(_.items.find(x=>x.topic===c)?.skill||t.find(x=>x.topic===c).skill)}">Practice the skill</button>`}</td></tr>`}).join("")}</tbody></table></div>`:"<p>Every point on this quiz was earned.</p>"}
    ${l.length?`<p class="small"><b>Solid:</b> ${l.map(([c])=>`${$(c)} ${$(_.guide[c].name)}`).join(" \xB7 ")}</p>`:""}
  </div>`}function al(e=ke){Le("[data-drill]",e).forEach(t=>t.addEventListener("click",()=>{let n=t.dataset.drill;if(n==="misses")Jd();else if(n.startsWith("skill:"))Xd(n.slice(6));else if(n.startsWith("topic:"))Zd(...n.slice(6).split("|"));else if(n.startsWith("mock:")){let s=n.slice(5).split(",");Xo(Jo().filter(a=>s.includes(a.id)),"Missed on the mock",null)}}))}function Rm(){var a;ke.className="";let e=Wt().cards,t=Ms(e),n=Kd(e),s={};for(let o of t)(s[a=o.skill]||(s[a]=[])).push(o);ke.innerHTML=`
  <section class="hero"><span class="eyebrow">${$(_.course)}</span><h1>My misses</h1>
    <p class="muted">Everything you answered wrong the last time you saw it, in review and on mocks. Answer it right and it leaves this list.</p></section>
  ${n.length?`<section class="panel">
    <h2>Skills, weakest first</h2>
    <p class="small muted">Right is the share of all your answers in the skill. Missed now is how many of its questions you got wrong the last time.</p>
    <div class="tablewrap"><table><thead><tr><th>Skill</th><th class="num">Right</th><th class="num">Missed now</th><th></th></tr></thead><tbody>
      ${n.map(o=>`<tr><td><b>${$(At(o.skill))}</b> <span class="small muted">${$(um(o.skill))}</span></td>
        <td class="num"><span class="heat ${o.acc<.5?"h0":o.acc<.8?"h1":"h2"}">${Nt(o.acc)}%</span></td>
        <td class="num">${o.missed} of ${o.seen}</td>
        <td class="num"><button class="btn ${o.missed?"primary":""} small" data-drill="skill:${$(o.skill)}">Practice</button></td></tr>`).join("")}
    </tbody></table></div></section>`:'<section class="panel"><p>Nothing answered yet. Start a review set or a mock, and anything you miss shows up here.</p><a class="btn primary" href="#review">Start review</a></section>'}
  ${t.length?`<section class="panel">
    <div class="row spread"><h2>To answer again (${t.length})</h2><button class="btn primary" data-drill="misses">Practice my misses</button></div>
    <p class="small muted">Ten at a time, most recent first. A skill's Practice button starts with its misses, then the questions in that skill you know least.</p>
    ${Object.entries(s).map(([o,r])=>`<h3>${$(At(o))}</h3><ul class="list-plain misses">${r.map(i=>{let l=e[i.id],h=l.n-Math.round(l.c);return`<li><span class="chip">${$(na(i.type))}</span> <span>${wt(sl(i))}</span>${i.code?` <code class="small">${$(i.code.split(`
`)[0].slice(0,60))}</code>`:""}<br><span class="small muted">${$(qm(i))} \xB7 missed ${h} of ${l.n} \xB7 ${As(l.ts)}</span></li>`}).join("")}</ul>`).join("")}
  </section>`:n.length?'<section class="panel"><p><b>No misses right now.</b> Every question you have answered, you got right the last time.</p></section>':""}`,al()}function eu(){let e=Wt(),t=Ce.focus?.startsWith("a:")?Fn.find(a=>a.id===Ce.focus.slice(2)):null,n=t?{name:"Review for "+t.name,filter:Ho(t)}:_.focus?.find(a=>a.id===Ce.focus),s=Wr(_,e.cards,n?{types:n.types,skills:n.skills,filter:n.filter,size:n.size||10,longCap:n.size||2}:{mix:_.mix||null});Ce.session={queue:s.items.map(a=>({it:a,again:!1})),i:0,marks:[],extra:s.extra,requeued:{},focus:n?.name||""},La()}function La(){ke.className="";let e=Ce.session;if(!e)return eu();if(e.i>=e.queue.length)return Lm();let{it:t,again:n}=e.queue[e.i];ke.innerHTML=`
    <div class="progress" aria-label="Item ${e.i+1} of ${e.queue.length}">${e.queue.map((s,a)=>`<span class="${a<e.i?e.marks[a]===1?"ok":e.marks[a]===0?"no":"done":""}"></span>`).join("")}</div>
    <div class="row spread small muted"><span>${e.focus?$(e.focus)+" \xB7 ":""}${e.i+1} of ${e.queue.length}${n?" \xB7 back again":""}${e.extra?" \xB7 extra practice":""}</span><a href="#home">Stop</a></div>
    <section class="panel enter" id="card"></section>
    <div class="row" id="nextrow" hidden><button class="btn primary big" id="next">Next</button></div>`,Ji(V("#card"),t,{mode:"review",onAnswer:async({result:s,extra:a})=>{e.marks[e.i]=s,s===0&&!e.requeued[t.id]&&(e.requeued[t.id]=1,e.queue.splice(Math.min(e.i+4,e.queue.length),0,{it:t,again:!0})),V("#nextrow").hidden=!1,V("#next").focus({preventScroll:!0}),await $m(t,s,a)}}),V("#next").addEventListener("click",()=>{e.i++,La(),window.scrollTo(0,0)})}function Lm(){let e=Ce.session,t=e.queue.map((a,o)=>({q:a,m:e.marks[o]})).filter(a=>!a.q.again),n=t.filter(a=>a.m===1).length,s=Hr(_,Wt().cards);ke.innerHTML=`<section class="panel enter">
    <span class="eyebrow">Set done</span>
    <div class="row"><span class="scorebig">${n} / ${t.length}</span><span class="muted">right the first time</span></div>
    <ul class="list-plain">${t.map(a=>`<li class="row"><span class="chip ${a.m===1?"good":a.m===.5?"warn":"bad"}">${a.m===1?"right":a.m===.5?"partly":"missed"}</span><span>${$(At(a.q.it.skill))} \xB7 ${$(na(a.q.it.type))}</span></li>`).join("")}</ul>
    <p class="muted">${s.due+s.fresh?`${s.due} due and ${s.fresh} new still waiting.`:"Nothing is due right now."}</p>
    <div class="row">${e.again===null?'<a class="btn primary big" href="#misses">My misses</a>':`<button class="btn primary big" id="more">Another set${e.focus?`: ${$(e.focus.toLowerCase())}`:""}</button>`}<a class="btn big" href="#home">Home</a></div>
  </section>`,V("#more")?.addEventListener("click",()=>{Ce.session=null,e.again?e.again():eu()})}function Bm(e){let t=new Date;t.setHours(0,0,0,0);let n=[],s=p=>{if(!p)return null;let[c,m,g]=p.split("-").map(Number);return new Date(c,m-1,g)};for(let p of _.forms){let c=n.find(m=>m.name===(p.group||e.title));c||n.push(c={name:p.group||e.title,date:p.date,past:p.past,forms:[],dates:[]}),c.forms.push(p),p.date&&c.dates.push(p.date)}for(let p of n)if(p.dates.length){let c=[...p.dates].sort();p.date=c.find(m=>s(m)>=t)||c[c.length-1]}let a=p=>s(p).toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"}),o=p=>{let c=Wt().mocks.filter(b=>b.form===p.id),m=c.reduce((b,x)=>Math.max(b,x.score),-1),g=p.total??e.total;return`<div class="formrow"><div><b>${$(p.name)}</b> <span class="small muted">\xB7 ${g} points</span><br><span class="small muted">${c.length?`Taken ${c.length===1?"once":c.length+" times"} \xB7 best ${m} / ${g}`:"Not taken yet"}</span></div>
      <button class="btn ${c.length?"":"primary"}" data-form="${p.id}">${c.length?"Take it again":"Start"}</button></div>`},r=p=>`<div class="fgroup"><h3>${$(p.name)}${p.date?` <span class="small muted">\xB7 ${a(p.date)}</span>`:""}</h3><div class="forms">${p.forms.map(o).join("")}</div></div>`,i=p=>p.past||p.date&&s(p.date)<t,l=n.some(p=>p.date||p.past),h=l?[...n.filter(p=>p.date&&!i(p)).sort((p,c)=>p.date.localeCompare(c.date)),...n.filter(p=>!p.date&&!i(p))]:n,d=l?[...n.filter(p=>p.date&&i(p)).reverse(),...n.filter(p=>!p.date&&p.past)]:[];return`${h.length?`${l&&d.length?"<h2>Coming up</h2>":""}${h.map(r).join("")}`:""}
    ${d.length?`<details class="pastforms"${h.length?"":" open"}><summary><b>Earlier this year</b> <span class="small muted">(${d.length} assessments, for review before the AP exam)</span></summary>${d.map(r).join("")}</details>`:""}
    <p class="small muted">A second try at the same form shows what you remember, not what you can do cold. Take the ones you have not taken first.</p>`}var _a=()=>_.mock.partB.kind==="fr",gt=(e,t)=>t.wr[e.id]?.score||0,Uo=e=>_.forms?.find(t=>t.id===e),ea=(e,t)=>_.mock.sections?.[e.type+(e.calc?"-calc":"")]||_.mock.sections?.[e.type]||(t?"Part B":"Part A"),Nm=e=>`${e} point${e===1?"":"s"}`;function tu(e,t){var i;let n=2166136261;for(let l of e)n=Math.imul(n^l.charCodeAt(0),16777619);let s=()=>(n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),n^=n>>>16,(n>>>0)/4294967296),a=l=>{for(let h=l.length-1;h>0;h--){let d=Math.floor(s()*(h+1));[l[h],l[d]]=[l[d],l[h]]}return l},o={},r={};for(let l of t)$n(l)&&l.choices.length>1&&(r[i=l.choices.length]||(r[i]=[])).push(l);for(let[l,h]of Object.entries(r)){let d;for(let p=0;p<50;p++){for(d=[];d.length<h.length;)d.push(...a([...Array(+l).keys()]));if(d=a(d.slice(0,h.length)),!d.some((c,m)=>m>1&&c===d[m-1]&&c===d[m-2]))break}h.forEach((p,c)=>{let m=a(p.choices.map((g,b)=>b).filter(g=>g!==p.answer));m.splice(d[c],0,p.answer),o[p.id]={order:m}})}return o}function ol(e){let t=_h(_,Wt().cards,Math.random,e),n=[...t.partA,...t.partB];Ce.mock={deck:_.id,form:e||null,items:n,partA:t.partA.length,i:0,answers:e?tu(e,n):{},start:Date.now(),phase:"take"},Cs()}function Cs(){ke.className="";let e=Ce.mock,t=_.mock;if(!e||e.deck!==_.id){Ce.mock=null,ke.innerHTML=`<section class="panel enter">
      <span class="eyebrow">${$(t.name)}</span><h1>${$(t.title)}</h1>
      ${t.intro.map(([o,r])=>`<p class="${o?"":"muted"}">${o?`<b>${$(o)}</b> `:""}${$(r)}</p>`).join("")}
      ${_.forms?`${Bm(t)}<div class="row"><a class="btn big" href="#home">Not now</a></div>`:'<div class="row"><button class="btn primary big" data-form="">Start</button><a class="btn big" href="#home">Not now</a></div>'}</section>`,Le("[data-form]").forEach(o=>o.addEventListener("click",()=>ol(o.dataset.form||null)));return}if(e.phase==="score")return nu();if(e.phase==="done")return zm();let n=e.items[e.i],s=e.i>=e.partA,a=Nm(s?_a()?1:["code","essay","fr","frq"].includes(n.type)?Tt(n):t.partB.points:t.partA.points);if(ke.className=s&&(_a()||n.set)?"wide":"",ke.innerHTML=`
    <div class="progress">${e.items.map((o,r)=>`<span class="${e.answers[o.id]&&(e.answers[o.id].choice!==void 0||e.answers[o.id].text)?"done":""} ${r===e.i?"here":""}"></span>`).join("")}</div>
    <div class="row spread small muted"><span>${e.form?$(Uo(e.form).name)+" \xB7 ":""}${$(ea(n,s))} \xB7 ${e.i+1} of ${e.items.length} \xB7 ${a}</span><span id="clock"></span></div>
    <section class="panel enter" id="card"></section>
    <div class="row spread"><button class="btn" id="prev" ${e.i===0?"disabled":""}>Back</button>
      ${e.i<e.items.length-1?'<button class="btn primary big" id="next">Next</button>':'<button class="btn primary big" id="finish">Finish and score</button>'}</div>`,Ji(V("#card"),n,{mode:"mock",saved:e.answers[n.id],sourcesOpen:!Ce.sourcesClosed,onAnswer:o=>{e.answers[n.id]={...e.answers[n.id],...o}}}),V("#card details.sources")?.addEventListener("toggle",o=>{Ce.sourcesClosed=!o.target.open}),$n(n)&&!e.answers[n.id]&&(e.answers[n.id]={}),t.clock){let o=()=>{let r=Math.floor((Date.now()-e.start)/1e3),i=V("#clock");i&&(i.textContent=`${Math.floor(r/60)}:${String(r%60).padStart(2,"0")} of ${t.clock}`)};o(),clearInterval(Ce.clock),Ce.clock=setInterval(o,1e3)}V("#prev").addEventListener("click",()=>{e.i--,Cs()}),V("#next")?.addEventListener("click",()=>{e.i++,Cs(),window.scrollTo(0,0)}),V("#finish")?.addEventListener("click",()=>{let o=e.items.filter(r=>$n(r)?e.answers[r.id]?.choice===void 0:!e.answers[r.id]?.text?.trim()).length;if(o&&!Ce.confirmBlank){Ce.confirmBlank=!0,Re(`${o} left blank. Press Finish again to score anyway.`);return}if(Ce.confirmBlank=!1,clearInterval(Ce.clock),e.minutes=Math.round((Date.now()-e.start)/6e4),e.phase="score",e.wi=0,e.wr={},e.items.length===e.partA){su();return}Cs(),window.scrollTo(0,0)})}function nu(){let e=Ce.mock,t=e.items.slice(e.partA),n=t[e.wi];ke.className=_a()||n.set?"wide":"",ke.innerHTML=`<div class="row spread small muted"><span>Scoring ${_.mock.sections?"your written answers":"Part B"} \xB7 ${e.wi+1} of ${t.length} \xB7 ${$(ea(n,!0))}</span></div>
    <section class="panel enter" id="card"></section>`;let s=V("#card"),a=`<div class="stack"><b>Your answer</b><div class="your">${$(e.answers[n.id]?.text||"(blank)")}</div></div>`,o=`<div class="stack"><b>Your code</b><pre class="code"><code>${$(e.answers[n.id]?.text||"(blank)")}</code></pre></div>`;s.innerHTML=n.type==="code"?`<div class="row"><span class="chip accent">${$(At(n.skill))}</span></div><h3 class="ctitle">${$(n.title)}</h3><details class="sources"><summary>The task</summary><div class="md"><p>${sa(n.prompt)}</p></div>${n.given?vt(n.given):""}</details>${o}`:n.type==="fr"?`<div class="row"><span class="chip accent">${$(At(n.skill))}</span></div>${n.set?hn(_.sets[n.set],!1):""}${Vi(n)}${a}`:n.type==="frq"?`<div class="row"><span class="chip accent">${$(At(n.skill))}</span>${Ud(n)}</div>${n.set?hn(_.sets[n.set],!1):""}${Ki(n)}${a}`:n.type==="essay"?`<div class="row"><span class="chip accent">${$(At(n.skill))}</span></div>${n.set?hn(_.sets[n.set],!1):""}<div class="prompt"><b>${Ui(n)}.</b> ${$(n.prompt)}</div><div class="stack"><b>Your essay</b><div class="your">${$(e.answers[n.id]?.text||"(blank)")}</div></div>`:`<div class="row"><span class="chip accent">${$(At(n.skill))}</span><span class="src">${$(n.source)}</span></div>
    ${vt(n.listII,Qo(n,1))}<div class="prompt">${$(n.prompt)}</div>${a}`;let r=document.createElement("div");r.className="stack",s.append(r);let i=(l,h)=>{e.wr[n.id]={score:l,levels:h||[l]},r.insertAdjacentHTML("beforeend",`<div class="row"><button class="btn primary big" id="nextwr">${e.wi<t.length-1?"Next":"See my score"}</button></div>`),V("#nextwr").addEventListener("click",async()=>{if(e.wi<t.length-1){e.wi++,nu(),window.scrollTo(0,0);return}await su(),window.scrollTo(0,0)}),V("#nextwr").focus({preventScroll:!0})};n.type==="code"||n.type==="essay"||n.type==="frq"?Da(r,n,i,{showModel:!1}):n.type==="fr"?Zi(r,n,l=>i(l),{showExamples:!1}):tl(r,n,e.answers[n.id]?.text||"",i,{showModel:!1})}var Fo=(e,t)=>{if(e.type==="fr")return t;let n=e.type==="wr"?4:Tt(e);return t===n?1:t*2>=n?.5:0};async function su(){let e=Ce.mock,t=e.items.slice(0,e.partA),n=e.items.slice(e.partA),s=t.reduce((h,d)=>h+(e.answers[d.id]?.choice===d.answer?_.mock.partA.points:0),0),a=Ph(_,n.map(h=>gt(h,e)),n);e.score=s+a,e.a=s,e.b=a;let o=Wt(),r=Date.now();for(let h of t){let d=e.answers[h.id]?.choice;o.cards[h.id]=jn(o.cards[h.id]||Hs(),d===h.answer?1:0,r,{choice:d??-1})}for(let h of n){let d=gt(h,e);o.cards[h.id]=jn(o.cards[h.id]||Hs(),Fo(h,d),r,{wr:{text:(e.answers[h.id]?.text||"").slice(0,3e3),score:d,levels:e.wr[h.id]?.levels,ts:r}})}let i=Uo(e.form)?.total??t.length*_.mock.partA.points+Yr(_,n),l=Object.fromEntries(e.items.map((h,d)=>[h.id,d<e.partA?e.answers[h.id]?.choice??-1:gt(h,e)]));o.mocks.push({ts:r,score:e.score,total:i,a:s,b:a,minutes:e.minutes,form:e.form,items:e.items.map(h=>h.id),resp:l}),o.mocks.length>30&&(o.mocks=o.mocks.slice(-30)),e.phase="done",await Ra(),Cs()}function Fm(e,t,n){let s=[];for(let a of[...t,...n]){let o=ea(a,n.includes(a)),r=s.find(i=>i.name===o);r||s.push(r={name:o,got:0,max:0}),r.got+=t.includes(a)?e.answers[a.id]?.choice===a.answer?_.mock.partA.points:0:gt(a,e),r.max+=t.includes(a)?_.mock.partA.points:Tt(a)}return s.map(a=>`${$(a.name)} ${a.got} / ${a.max}`).join(" \xB7 ")}function zm(){let e=Ce.mock,t=_.mock,n=e.items.slice(0,e.partA),s=e.items.slice(e.partA),a=n.length*t.partA.points,o=Yr(_,s),r=_a()&&s[0]?.set&&s.every(p=>p.set===s[0].set)?_.sets[s[0].set]:null,i=Uo(e.form)?.total??a+o,l={},h=[];for(let p of n)e.answers[p.id]?.choice!==p.answer&&(l[p.skill]=(l[p.skill]||0)+t.partA.points,h.push(p.id));for(let p of s){let c=p.type==="wr"?4:Tt(p),m=gt(p,e);m<c&&(l[p.skill]=(l[p.skill]||0)+(p.type==="fr"&&_a()?p.scale??t.partB.scale:1)*(c-m),h.push(p.id))}let d=Object.entries(l).sort((p,c)=>c[1]-p[1]);ke.className="",ke.innerHTML=`<section class="panel enter">
      <span class="eyebrow">${e.form?$(Uo(e.form).name):$(t.name)}</span>
      <div class="row"><span class="scorebig">${e.score} / ${i}</span><span class="muted">${s.length?t.sections?Fm(e,n,s):n.length?`Part A ${e.a} / ${a} \xB7 Part B ${e.b} / ${o}`:`${s.length} free response${s.length===1?"":"s"}`:`${n.length} multiple choice`}${r?` (${s.filter(p=>gt(p,e)).length} of ${s.length} subparts \xD7 ${s[0].scale??t.partB.scale})`:""}${t.clock?` \xB7 ${e.minutes} min`:""}</span></div>
      ${d.length?`<div class="stack"><b>Where you lost points</b>
        <div class="tablewrap"><table><tbody>${d.map(([p,c])=>`<tr><td>${$(At(p))}</td><td class="num">${+c.toFixed(1)} point${c===1?"":"s"}</td><td class="num"><button class="btn small" data-drill="skill:${$(p)}">Practice this skill</button></td></tr>`).join("")}</tbody></table></div>
        <div class="row"><button class="btn primary" data-drill="mock:${h.join(",")}">Practice the ${h.length} I missed</button></div></div>`:"<p><b>Every point earned.</b></p>"}
      ${Om(e.form,n,e,s)}
      <div class="row"><button class="btn primary" id="again">${_.forms?"All mocks":`Another ${$(t.name.toLowerCase())}`}</button><a class="btn" href="#review">Review</a><a class="btn ghost" href="#home">Home</a></div>
    </section>
    ${n.length&&s.length?`<h2>${$(t.sections?.mcq||"Part A")}</h2>`:""}
    ${n.map((p,c)=>{let m=e.answers[p.id]?.choice,g=m===p.answer;return`<details class="panel" ${g?"":"open"}><summary><span class="chip ${g?"good":"bad"}">${g?t.partA.points:0} / ${t.partA.points}</span> ${c+1}. ${$(At(p.skill))}</summary>
        <div class="stack">${p.stem?`<p>${Ze(p.stem)}</p>`:""}${p.classes?vt(p.classes):""}${p.methods?vt(p.methods):""}${p.code?vt(p.code):""}${p.log?`<pre class="log">${$(p.log)}</pre>`:""}<p><b>${Ze(p.question)}</b></p>
        ${m!==void 0&&!g?`<div class="feedback no"><span class="verdict">You chose: ${Wn(p.choices[m])}</span><p>${Ze(p.why[m])}</p></div>`:m===void 0?'<div class="feedback no"><span class="verdict">Left blank.</span></div>':""}
        <div class="feedback ok"><span class="verdict">Answer: ${Wn(p.choices[p.answer])}</span><p>${Ze(p.why[p.answer])}</p></div></div></details>`}).join("")}
    ${s.length&&!t.sections?`<h2>${n.length?"Part B":"Free response"}${r?`: ${$(r.name)}`:""}</h2>`:""}
    ${r?hn(r,!1):""}
    ${s.map((p,c)=>(t.sections&&ea(p)!==ea(s[c-1]||n[0])?`<h2>${$(ea(p,!0))}</h2>`:"")+(!r&&p.set&&p.set!==s[c-1]?.set?hn(_.sets[p.set],!1):"")+(p.type==="code"||p.type==="essay"||p.type==="frq"?`<details class="panel" open><summary><span class="chip ${gt(p,e)===Tt(p)?"good":gt(p,e)*2>=Tt(p)?"warn":"bad"}">${gt(p,e)} / ${Tt(p)}</span> ${p.type==="essay"?Ui(p):p.type==="frq"?`${$(p.part||"")} ${wt(p.prompt)}`:$(p.title)}</summary>
        <div class="stack">${p.type==="essay"?`<div class="prompt">${$(p.prompt)}</div><b>Your essay</b><div class="your">${$(e.answers[p.id]?.text||"(blank)")}</div>`:p.type==="frq"?`<b>Your work</b><div class="your">${$(e.answers[p.id]?.text||"(blank)")}</div>`:`<b>Your code</b><pre class="code"><code>${$(e.answers[p.id]?.text||"(blank)")}</code></pre>`}
        <div class="tablewrap"><table><tbody>${p.rows.map((m,g)=>{let b=(e.wr[p.id].levels||[])[g]||0,x=m.max??(m.levels?m.levels.length-1:1);return`<tr><td class="num">${x===1?b?"\u2713":"\xB7":`${b} / ${x}`}</td><td><b>${$(m.name)}</b><br><span class="small">${Ze(m.levels?m.levels[b]:m.earns||"")}</span></td></tr>`}).join("")}</tbody></table></div>
        ${Xi(p,gt(p,e))}</div></details>`:p.type==="fr"?`<details class="panel" ${gt(p,e)?"":"open"}><summary><span class="chip ${gt(p,e)?"good":"bad"}">${gt(p,e)} / 1</span> ${$(p.part)} (${$(p.sub)}) ${$(p.prompt)}</summary>
        <div class="stack"><b>Your answer</b><div class="your">${$(e.answers[p.id]?.text||"(blank)")}</div>${el(p,gt(p,e))}</div></details>`:`<details class="panel" open><summary><span class="chip ${gt(p,e)===4?"good":gt(p,e)>=2?"warn":"bad"}">${gt(p,e)} / 4</span> ${$(At(p.skill))}</summary>
      <div class="stack"><div class="your">${$(e.answers[p.id]?.text||"(blank)")}</div>${nl(p,gt(p,e),e.wr[p.id].levels.every(m=>m===2))}</div></details>`)).join("")}`,V("#again").addEventListener("click",()=>{Ce.mock=null,_.forms?Cs():ol(),window.scrollTo(0,0)}),al()}var Wm=new Set(["code","classes","methods","given","solution"]),Hm=new Set(["log","sample"]),Hi=e=>_.lang!=="math"&&Wm.has(e);function Ym(e,t){return Array.isArray(t)?`<ul class="small">${t.map(n=>`<li>${Ze(n)}</li>`).join("")}</ul>`:Hi(e)?vt(t):Hm.has(e)?`<pre class="log">${$(t)}</pre>`:e==="listII"?vt(t,"List (ii)"):`<p>${_.lang==="java"?sa(t):Ze(t)}</p>`}function au(e){let t=ba(e),n=Array.isArray(e.choices)&&typeof e.answer=="number";return`${e.set&&_.sets?.[e.set]?hn(_.sets[e.set],!1):""}
    ${t.filter(([s])=>!(n&&(s==="choices"||s==="why"))).map(([s,a])=>`<div class="qfield"><span class="small muted">${$(a)}</span>${Ym(s,e[s])}</div>`).join("")}
    ${n?`<ol class="qchoices" type="A">${e.choices.map((s,a)=>`<li class="${a===e.answer?"right":""}"><b>${a===e.answer?"\u2713 ":""}${Wn(s)}</b>${e.why?.[a]?`<br><span class="small muted">${Ze(e.why[a])}</span>`:""}</li>`).join("")}</ol>`:""}
    ${e.rows?`<div class="qfield"><span class="small muted">Rubric</span><ul class="small">${e.rows.map(s=>`<li><b>${$(s.name)}</b>${s.earns?`: ${Ze(s.earns)}`:""}</li>`).join("")}</ul></div>`:""}
    <div class="row"><button class="btn small" data-qedit="${$(e.id)}">Edit</button></div>`}function Gm(e){let t=ba(e),n=Array.isArray(e.choices)&&typeof e.answer=="number",s=(a,o,r)=>`<textarea class="wr ${Hi(r)?"mono":""}" name="${a}" rows="${Math.min(14,Math.max(2,Math.ceil(String(o).length/80)+String(o).split(`
`).length-1))}" spellcheck="${Hi(r)?"false":"true"}">${$(o)}</textarea>`;return`<form class="stack qedit" data-qform="${$(e.id)}">
    ${t.filter(([a])=>!(n&&(a==="choices"||a==="why"))).map(([a,o])=>`<label class="stack"><span class="small muted">${$(o)}</span>
      ${Array.isArray(e[a])?e[a].map((r,i)=>s(`${a}.${i}`,r,a)).join(""):s(a,e[a],a)}</label>`).join("")}
    ${n?`<fieldset class="stack"><legend class="small muted">Choices. Pick the right answer; each choice has its explanation under it.</legend>
      ${e.choices.map((a,o)=>`<div class="qchoice"><label class="small"><input type="radio" name="answer" value="${o}" ${o===e.answer?"checked":""}> Right answer: choice ${"ABCDEFGH"[o]}</label>
        <span class="small muted">Choice ${"ABCDEFGH"[o]}</span>${s(`choices.${o}`,a,_.lang==="none"?"":"code")}${Array.isArray(e.why)?`<span class="small muted">Explanation of choice ${"ABCDEFGH"[o]}</span>${s(`why.${o}`,e.why[o]||"","")}`:""}</div>`).join("")}</fieldset>`:""}
    <label class="small"><input type="checkbox" name="hidden" ${e.hidden?"checked":""}> Hide this question from students (it stays here, and its points come off the total)</label>
    ${e.verify?'<p class="small muted">This question was checked by running its code. An edit is not rechecked, so run any changed code yourself.</p>':""}
    <div class="row"><button class="btn primary" type="submit">Save</button><button class="btn" type="button" data-qcancel="${$(e.id)}">Cancel</button>
      ${e.edited?`<button class="btn ghost" type="button" data-qrestore="${$(e.id)}">Restore original</button>`:""}</div></form>`}function zi(e,t,n=!1){let s=`${e.hidden?'<span class="chip bad">Hidden</span>':""}${e.edited?`<span class="chip warn" title="${$(new Date(e.edited.ts).toLocaleString())}">Edited by ${$(e.edited.by||"a teacher")} \xB7 ${As(e.edited.ts)}</span>`:""}`;return`<details class="qitem" data-qid="${$(e.id)}" ${n?"open":""}><summary><b>${t}.</b> <span class="chip">${$(na(e.type))}</span>${e.topic?`<span class="chip">${$(e.topic)}</span>`:""}${s} ${wt(sl(e))}</summary>
    <div class="qbody stack">${n?au(e):""}</div></details>`}function Qm(){ke.className="";let e=Kr(_),t=new Map;for(let c of e){let m=c.form||null;t.has(m)||t.set(m,[]),t.get(m).push(c.it)}let n=[];for(let c of _.forms||[]){let m=c.group||_.mock?.title||"Mocks",g=n.find(b=>b.name===m);g||n.push(g={name:m,forms:[]}),g.forms.push(c)}let s=c=>{let m=t.get(c)||[],g=m.filter(b=>b.hidden).length;return`${$(c.name)} <span class="small muted">\xB7 ${m.length} questions${g?`, ${g} hidden`:""} \xB7 ${c.total??_.mock?.total} points</span>`},a=c=>`<details class="qform" data-form="${$(c.id)}"><summary><h3>${s(c)}</h3></summary>${(t.get(c)||[]).map((m,g)=>zi(m,g+1)).join("")}</details>`,o=t.get(null)||[],r=_.skills.map(c=>({sk:c,list:o.filter(m=>m.skill===c.id)})).filter(c=>c.list.length),i=e.filter(c=>c.it.edited).length;ke.innerHTML=`<div id="qpage"><section class="hero"><span class="eyebrow">Questions \xB7 ${$(he.name)}</span><h1>Every question</h1>
      <p class="muted">Open a question to read it with its sources and answer. <b>Edit</b> changes it for every student${Kt.filter(c=>c.decks.includes(_)).length>1?" in every section":""}, from their next visit; <b>Hide</b> takes it off without deleting it; <b>Restore original</b> undoes an edit.${i?` ${i} question${i===1?" is":"s are"} edited now.`:""}</p></section>
    <div class="row"><label class="sr" for="qsearch">Search the questions</label><input id="qsearch" type="search" placeholder="Search the questions" class="wide-in"></div>
    ${n.map(c=>`<details class="panel qgroup"><summary><b>${$(c.name)}</b> <span class="small muted">\xB7 ${c.forms.length} form${c.forms.length===1?"":"s"}</span></summary>${c.forms.map(a).join("")}</details>`).join("")}
    ${r.length?`<details class="panel qgroup"><summary><b>Review</b> <span class="small muted">\xB7 ${o.length} questions</span></summary>
      ${r.map(({sk:c,list:m})=>`<details class="qform"><summary><h3>${$(c.name)} <span class="small muted">\xB7 ${m.length} questions</span></h3></summary>${m.map((g,b)=>zi(g,b+1)).join("")}</details>`).join("")}</details>`:""}</div>`;let l=V("#qpage"),h=c=>e.find(m=>m.it.id===c)?.it,d=c=>+c.querySelector("summary b").textContent.replace(".",""),p=(c,m=!0)=>{let g=V(`details.qitem[data-qid="${CSS.escape(c)}"]`);g.outerHTML=zi(h(c),d(g),m);let b=e.find(x=>x.it.id===c)?.form;b&&(V(`.qform[data-form="${CSS.escape(b.id)}"] h3`).innerHTML=s(b))};l.addEventListener("toggle",c=>{let m=c.target;if(!m.matches?.("details.qitem")||!m.open)return;let g=V(".qbody",m);g.innerHTML.trim()||(g.innerHTML=au(h(m.dataset.qid)))},!0),l.addEventListener("click",async c=>{let m=c.target.closest("[data-qedit],[data-qcancel],[data-qrestore]");if(m){if(c.preventDefault(),m.dataset.qedit){let g=h(m.dataset.qedit);V(".qbody",m.closest("details")).innerHTML=Gm(g);return}if(m.dataset.qcancel)return p(m.dataset.qcancel);if(m.dataset.qrestore){let g=h(m.dataset.qrestore),b=mo(_,g);try{await de.deleteEdit(b)}catch(x){Re("Not restored: "+(x.code||x.message));return}ln=ln.filter(x=>x.id!==b),va(ta,ln),p(g.id),Re("Restored the original.")}}}),l.addEventListener("submit",async c=>{let m=c.target.closest("form[data-qform]");if(!m)return;c.preventDefault();let g=h(m.dataset.qform),b=new FormData(m),x={};for(let[R]of ba(fo(_,g))){let F=fo(_,g)[R];x[R]=Array.isArray(F)?F.map((q,j)=>String(b.get(`${R}.${j}`)??g[R][j]).replace(/\r\n/g,`
`)):String(b.get(R)??g[R]).replace(/\r\n/g,`
`)}let T=b.has("answer")?+b.get("answer"):g.answer,y=Bh(_,g,x,T,b.has("hidden")),D=mo(_,g);try{if(y){let R={deck:_.id,item:g.id,...y,by:Oa()||qe.email||"",ts:Date.now()};await de.saveEdit(D,R),ln=[...ln.filter(F=>F.id!==D),{id:D,...R}]}else await de.deleteEdit(D).catch(()=>{}),ln=ln.filter(R=>R.id!==D)}catch(R){Re("Not saved: "+(R.code||R.message));return}va(ta,ln),p(g.id),Re(y?y.hidden?"Saved. The question is hidden from students.":"Saved. Students see the change on their next visit.":"No changes from the original, so the original stays.")}),V("#qsearch").addEventListener("input",c=>{let m=c.target.value.trim().toLowerCase();Le("details.qitem").forEach(g=>{let b=h(g.dataset.qid);g.hidden=!!m&&!JSON.stringify([b.id,...ba(b).map(([x])=>b[x])]).toLowerCase().includes(m)}),Le("details.qform, details.qgroup").forEach(g=>{let b=Le("details.qitem",g).some(x=>!x.hidden);g.hidden=!!m&&!b,m&&(g.open=b)})})}var Um=e=>e.split("@")[0].split(/[._]/).filter(Boolean).map(t=>t[0].toUpperCase()+t.slice(1)).join(" ");function Vm(e){let t=e.split(/[,\t]/).map(d=>d.trim()).filter(Boolean);if(!t.length)return null;let n=d=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d),s=(t.find(n)||"").toLowerCase(),a=t.find(d=>/^\d+$/.test(d))||"",o=t.filter(d=>!n(d)&&d!==a),r=o.find(d=>d.startsWith("@")),i=o.filter(d=>!d.startsWith("@")),l=i[0]||(s?Um(s):""),h=r?r.slice(1):i[1]||"";return{name:l||h,email:s,ghId:a,login:h}}var Xs=e=>({name:e.name||"",email:(e.email||"").toLowerCase(),ghId:e.ghId?String(e.ghId):"",login:e.login||"",courses:e.courses||[],...e.unlocks&&Object.keys(e.unlocks).length?{unlocks:e.unlocks}:{}}),rs=Ut.firstPassword,Pd="demo.student@"+Ut.demoDomain,zo="demo.email@"+Ut.demoDomain,No="maple river cedar harbor meadow canyon pebble summit willow lantern falcon orchard prairie comet island garden copper violet amber thunder".split(" "),Od=()=>`${No[Math.floor(Math.random()*No.length)]}-${No[Math.floor(Math.random()*No.length)]}-${10+Math.floor(Math.random()*90)}`;async function Rd(e,t,n=()=>{}){let s=0,a=0;for(let o of e){n(`Adding ${o.name}...`);let r=await de.findStudent({email:o.email,ghId:o.ghId}),i=Xs({name:o.name||r?.name,email:o.email||r?.email,ghId:o.ghId||r?.ghId,login:o.login||r?.login,courses:[...new Set([...r?.courses||[],t.id])],unlocks:r?.unlocks}),l=Mh(i);if(await de.saveStudent(l,i),r&&r.id!==l){let h=(await de.loadProgressMany([r.id]))[r.id];h&&(await de.saveProgress(l,h),await de.deleteProgress(r.id)),await de.deleteStudent(r.id)}t.passwords&&i.email&&!i.ghId&&await de.createLogin(i.email,rs)==="created"&&a++,s++}return{added:s,logins:a}}async function Km(){let e=await de.listOldRoster();if(!e.length)return;let t=await de.listOldUsers(),n=0;for(let s of e){if(await de.findStudent({ghId:s.id}))continue;let a="gh-"+s.id;await de.saveStudent(a,Xs({name:s.name,ghId:s.id,login:s.login,courses:s.courses||[]}));let o=t.find(r=>String(r.ghId)===String(s.id));o&&!await de.loadProgress(a)&&await de.saveProgress(a,{firstSeen:o.firstSeen||Date.now(),lastActive:o.lastActive||0,decks:o.decks||{},book:o.book||{}}),n++}n&&Re(`Moved ${n} students from the old roster.`)}function ja(e=null){let t=V("#assesspanel");if(!t)return;let n=Pa().filter(d=>d.decks[0]===_),s=Fn.filter(d=>d.deck===_.id&&(d.courses||[]).some(p=>n.some(c=>c.id===p))).sort((d,p)=>d.date.localeCompare(p.date)),a=Bd(),o=wm(_),r=e?Fn.find(d=>d.id===e):null,i=new Set(r?.topics||[]),l=d=>n.length>1?d.courses.map(p=>bs(p)?.period||p).join(", ")+" \xB7 ":"";t.innerHTML=`<h2>Assessments</h2>
    <p class="small muted">Put a quiz or test on the calendar with the units or topics it covers. Students in the sections checked see a countdown and a <b>Review for it</b> set made of just those questions.</p>
    ${s.length?`<div class="tablewrap"><table><tbody>${s.map(d=>`<tr${d.date<a?' class="muted"':""}><td><b>${$(d.name)}</b> <span class="small muted">\xB7 ${$(Wi(d.date))}${d.date<a?" (past)":""}</span><br><span class="small muted">${$(l(d))}${$(Fd(d))} \xB7 ${_.items.filter(Ho(d)).length} review questions</span></td>
      <td class="num"><button class="btn ghost small" data-aedit="${$(d.id)}">Edit</button><button class="btn ghost small" data-adel="${$(d.id)}">Delete</button></td></tr>`).join("")}</tbody></table></div>`:'<p class="small muted">None yet.</p>'}
    <details id="assessadd" ${r?"open":""}><summary><b>${r?"Edit "+$(r.name):"Add an assessment"}</b></summary>
    <form id="assessform" class="stack">
      <div class="row"><label class="stack"><span class="small muted">Name</span><input name="name" required maxlength="100" value="${$(r?.name||"")}" placeholder="Unit 3 Quiz"></label>
        <label class="stack"><span class="small muted">Date</span><input type="date" name="date" required value="${$(r?.date||"")}"></label></div>
      ${n.length>1?`<div class="row small"><span class="muted">Sections:</span>${n.map(d=>`<label><input type="checkbox" name="course" value="${d.id}" ${(r?r.courses.includes(d.id):d===he)?"checked":""}> ${$(d.period||d.short)}</label>`).join("")}</div>`:""}
      <div class="stack"><span class="small muted">What it covers: check a whole unit, or open a unit and check its topics.</span>
        ${o.map(({sk:d,topics:p})=>`<details class="aunit"><summary><label><input type="checkbox" name="unit" value="${$(d.id)}" ${i.has(d.id)?"checked":""}> ${$(d.name)}</label>${p.length?` <span class="small muted">\xB7 ${p.length} topics</span>`:""}</summary>
          ${p.length?`<div class="atopics">${p.map(({t:c,name:m})=>`<label class="small"><input type="checkbox" name="topic" value="${$(c)}" data-unit="${$(d.id)}" ${i.has(c)||i.has(d.id)?"checked":""}> <b>${$(c)}</b>${m?" "+$(m):""}</label>`).join("")}</div>`:""}</details>`).join("")}</div>
      <div class="row"><button class="btn primary" type="submit">${r?"Save":"Add"}</button>${r?'<button class="btn" type="button" id="acancel">Cancel</button>':""}<span class="small" id="amsg"></span></div>
    </form></details>`;let h=V("#assessform",t);h.addEventListener("change",d=>{let p=d.target;if(p.name==="unit"&&Le(`input[name=topic][data-unit="${CSS.escape(p.value)}"]`,h).forEach(c=>{c.checked=p.checked}),p.name==="topic"){let c=Le(`input[name=topic][data-unit="${CSS.escape(p.dataset.unit)}"]`,h);V(`input[name=unit][value="${CSS.escape(p.dataset.unit)}"]`,h).checked=c.every(m=>m.checked)}}),V("#acancel",t)?.addEventListener("click",()=>ja()),h.addEventListener("submit",async d=>{d.preventDefault();let p=new FormData(h),c=V("#amsg",t),m=[];for(let{sk:T,topics:y}of o)V(`input[name=unit][value="${CSS.escape(T.id)}"]`,h).checked?m.push(T.id):m.push(...y.map(D=>D.t).filter(D=>V(`input[name=topic][value="${CSS.escape(D)}"]`,h).checked));let g=n.length>1?p.getAll("course"):[he.id];if(!m.length){c.textContent="Check at least one unit or topic.";return}if(!g.length){c.textContent="Check at least one section.";return}let b=r?.id||"a"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),x={courses:g,deck:_.id,name:String(p.get("name")).trim().slice(0,100),date:String(p.get("date")),topics:m,by:Oa()||qe.email||"",ts:Date.now()};try{await de.saveAssessment(b,x)}catch(T){c.textContent="Not saved: "+(T.code||T.message);return}Fn=[...Fn.filter(T=>T.id!==b),{id:b,...x}],Re(`${x.name} is on the calendar for ${Wi(x.date)}. Students see it on their next visit.`),ja()}),Le("[data-aedit]",t).forEach(d=>d.addEventListener("click",()=>{ja(d.dataset.aedit),V("#assessadd").scrollIntoView({block:"nearest"})})),Le("[data-adel]",t).forEach(d=>d.addEventListener("click",async()=>{if(d.dataset.armed!=="1"){d.dataset.armed="1",d.textContent="Delete it?";return}try{await de.deleteAssessment(d.dataset.adel)}catch(p){Re("Not deleted: "+(p.code||p.message));return}Fn=Fn.filter(p=>p.id!==d.dataset.adel),Re("Deleted."),ja()}))}async function Yi(){let e=V("#teacherspanel");if(!e)return;let t=await de.listTeachers().catch(()=>[]);e.innerHTML=`<h2>Teachers</h2>
    <p class="small muted">A teacher signs in with their school email and sees the Class tab of the courses checked here. Adding a teacher makes their sign-in and emails them a link to choose a password. You (GitHub @jd12) see every course.</p>
    <div class="tablewrap"><table><tbody>${t.map(n=>`<tr><td><b>${$(n.name)}</b><br><span class="small muted">${$(n.id)}</span></td><td class="small">${(n.courses||[]).map(s=>$(bs(s)?.short||s)).join(", ")}</td>
      <td class="num"><button class="btn ghost small" data-treset="${$(n.id)}">Send reset link</button><button class="btn ghost small" data-tdel="${$(n.id)}">Remove</button></td></tr>`).join("")||'<tr><td class="muted">No other teachers yet.</td></tr>'}</tbody></table></div>
    <form class="stack" id="addteacher"><b>Add a teacher</b>
      <div class="row"><input type="text" id="tname" placeholder="Name" required><input type="email" id="temail" placeholder="school email" required></div>
      <div class="row">${Kt.map(n=>`<label class="small"><input type="checkbox" value="${n.id}"> ${$(n.short)}</label>`).join("")}</div>
      <div class="row"><button class="btn primary" type="submit">Add teacher</button><span class="small muted" id="tmsg"></span></div></form>`,Le("[data-treset]",e).forEach(n=>n.addEventListener("click",async()=>{await de.sendReset(n.dataset.treset),Re(`Reset link sent to ${n.dataset.treset}.`)})),Le("[data-tdel]",e).forEach(n=>n.addEventListener("click",async()=>{if(!n.dataset.sure){n.dataset.sure="1",n.textContent="Remove for good";return}await de.deleteTeacher(n.dataset.tdel),Yi()})),V("#addteacher",e).addEventListener("submit",async n=>{n.preventDefault();let s=V("#temail",e).value.trim().toLowerCase(),a=V("#tname",e).value.trim(),o=Le("input[type=checkbox]:checked",e).map(r=>r.value);if(!o.length){V("#tmsg",e).textContent="Check at least one course.";return}V("#tmsg",e).textContent="Adding...";try{let r=await de.createLogin(s,Od()+Od());await de.saveTeacher(s,{name:a,courses:o}),await de.sendReset(s),Re(r==="created"?`Added. ${s} was emailed a link to choose a password.`:`Added. ${s} already had a sign-in; a reset link was emailed too.`),Yi()}catch(r){V("#tmsg",e).textContent="Not added: "+(r.code||r.message)}})}async function Jm(){ke.className="wide",ke.innerHTML='<p class="muted">Loading...</p>';let e=(await de.listStudents(he.id)).filter(o=>o.email||o.ghId),t=await de.loadProgressMany(e.filter(o=>!o.ghId).map(o=>o.id)),n=[];for(let o of e.sort(Ko)){if(o.ghId){n.push({...o,github:!0});continue}t[o.id]?.pwSet||n.push({...o,password:rs})}let s=location.origin+location.pathname,a=n.filter(o=>o.github).length;ke.innerHTML=`<div class="row noprint"><a class="btn" href="#teacher">Back to the Class tab</a><button class="btn primary" id="printcards">Print</button><span class="small muted">${n.length-a} students have not chosen their own password yet${a?`; ${a} sign in with GitHub`:""}.</span></div>
    <div class="cards">${n.map(o=>`<div class="logincard"><b>${$(o.name)}</b><span>${$(he.name)}</span><span>Go to <span class="mono">${$(s)}</span></span>
      ${o.github?`<span><b>Sign in with GitHub</b>${o.login?`, as <span class="mono">@${$(o.login)}</span>`:""}.</span><span class="small">Use the GitHub button, not the email form. Your progress is the same in every course.</span>`:`<span>Email: <span class="mono">${$(o.email)}</span></span><span>First password: <span class="mono">${$(o.password)}</span></span><span class="small">You choose your own password the first time you sign in.</span>`}</div>`).join("")}</div>`,V("#printcards").addEventListener("click",()=>window.print())}async function Xm(e){ke.className="wide",ke.innerHTML='<p class="muted">Loading...</p>';let n=(await de.listStudents(he.id).catch(()=>[])).find(x=>x.id===e);if(!n){ke.innerHTML=`<section class="panel"><p>That student is not on the ${$(he.short)} roster.</p><a class="btn" href="#teacher">Back to the class</a></section>`;return}let s=(await de.loadProgressMany([e]))[e],a=s?.decks?.[_.id]||{cards:{},mocks:[]},o=a.cards||{},r=Object.fromEntries(Jo().map(x=>[x.id,x])),i=x=>_.forms?.find(T=>T.id===x)?.name||_.mock?.name||"Mock",l=x=>new Date(x).toLocaleString("en-US",{weekday:"short",month:"numeric",day:"numeric",hour:"numeric",minute:"2-digit"}),h=Object.values(o).reduce((x,T)=>x+(T.n||0),0),d=Object.values(o).reduce((x,T)=>x+(T.c||0),0),p=x=>x.type==="fr"?1:x.type==="wr"?4:Tt(x),c=(x,{choice:T,score:y,latest:D})=>{let R=o[x.id];if($n(x)){let j=T===x.answer;return`<div class="feedback ${j?"ok":"no"}"><span class="verdict">${T==null?"Answer not recorded.":T<0?"Left blank.":`${j?"Right":"Wrong"}: ${Wn(x.choices[T])}`}</span></div>${j?"":`<p class="small"><b>Answer:</b> ${Wn(x.choices[x.answer])}</p>`}`}if(x.type==="output"||x.type==="trace")return`<div class="feedback ${R?.last===1?"ok":"no"}"><span class="verdict">${R?.last===1?"Right":"Wrong"}</span></div>${R?.typed?`<pre class="log">${$(R.typed)}</pre>`:""}`;let F=D!==!1&&R?.wr?R.wr.text:null,q=y??R?.wr?.score;return`<div class="feedback ${q===p(x)?"ok":q?"part":"no"}"><span class="verdict">Self-scored ${q??"?"} / ${p(x)}</span></div>${F!==null?`<div class="your">${$(F||"(blank)")}</div>`:'<p class="small muted">The written answer kept is from their latest attempt.</p>'}`},m=(x,T,y)=>`<div class="stuq"><p><b>${T+1}.</b> <span class="chip">${$(na(x.type))}</span>${x.topic?`<span class="chip">${$(x.topic)}</span>`:""} ${wt(sl(x))}</p>${c(x,y)}</div>`,g=[...a.mocks||[]].sort((x,T)=>T.ts-x.ts),b=_.skills.map(x=>({sk:x,list:_.items.filter(T=>T.skill===x.id&&o[T.id]?.n)})).filter(x=>x.list.length);ke.innerHTML=`<p><a href="#teacher">&larr; ${$(he.period||he.short)} class</a></p>
    <section class="hero"><span class="eyebrow">${$(he.name)}</span><h1>${$(n.name||n.login)}</h1>
      <p class="muted">${$(n.email||"")}${n.login?` \xB7 GitHub @${$(n.login)}`:""} \xB7 ${s?"last active "+As(s.lastActive):"not signed in yet"} \xB7 ${h} answers${h?`, ${Nt(d/h)}% right`:""} \xB7 ${Ms(o).length} to redo</p></section>
    ${Im(s,he.id)}
    <section class="panel"><h2>Quizzes and tests</h2>
      ${g.length?g.map((x,T)=>`<details class="stuattempt" data-k="${T}"><summary><b>${$(i(x.form))}</b> <span class="small muted">\xB7 ${$(l(x.ts))}${x.minutes?` \xB7 ${x.minutes} min`:""}</span> <span class="chip ${x.score>=x.total*.8?"good":x.score>=x.total*.5?"warn":"bad"}">${x.score} / ${x.total}</span></summary><div class="stack"></div></details>`).join(""):'<p class="muted">None taken yet.</p>'}
    </section>
    <section class="panel"><h2>Review</h2>
      ${b.length?b.map(({sk:x,list:T})=>{let y=T.reduce((R,F)=>R+o[F.id].n,0),D=T.reduce((R,F)=>R+o[F.id].c,0);return`<details class="stuskill" data-skill="${$(x.id)}"><summary><b>${$(x.name)}</b> <span class="small muted">\xB7 ${T.length} question${T.length===1?"":"s"}, ${y} answer${y===1?"":"s"}, ${Nt(D/y)}% right</span></summary><div class="stack"></div></details>`}).join(""):'<p class="muted">No review yet.</p>'}
    </section>`,Le("details.stuattempt").forEach(x=>x.addEventListener("toggle",()=>{let T=V(".stack",x);if(!x.open||T.innerHTML)return;let y=g[+x.dataset.k],D=y===g.find(F=>F.form===y.form),R=y.items?.length?y.items:(_.forms?.find(F=>F.id===y.form)?.items||[]).map(F=>F.id);T.innerHTML=R.map((F,q)=>{let j=r[F];if(!j)return"";let N=y.resp?.[F];return m(j,q,$n(j)?{choice:N!==void 0?N:D?o[F]?.pick:void 0}:{score:N,latest:D})}).join("")||'<p class="muted">The questions of this attempt were not recorded.</p>'})),Le("details.stuskill").forEach(x=>x.addEventListener("toggle",()=>{let T=V(".stack",x);if(!x.open||T.innerHTML)return;let y=b.find(D=>D.sk.id===x.dataset.skill).list.sort((D,R)=>o[R.id].ts-o[D.id].ts);T.innerHTML=y.map((D,R)=>{let F=o[D.id];return`${m(D,R,$n(D)?{choice:F.last===1?D.answer:F.pick}:{})}<p class="small muted">Seen ${F.n} time${F.n===1?"":"s"}, last ${As(F.ts)}.</p>`}).join("")}))}async function $s(){ke.className="wide",ke.innerHTML='<p class="muted">Loading the class...</p>';let e,t,n,s={};try{Fi()&&await Km(),[e,t]=await Promise.all([de.listStudents(he.id),de.listRequests()]),n=await de.loadProgressMany(e.map(y=>y.id))}catch(y){ke.innerHTML=`<section class="panel"><h1>Could not load the class</h1><p>${$(y.message)}</p><p class="muted">Check that the rules in firestore.rules are published, and that your account is a teacher of this course.</p></section>`;return}let a=e.map(y=>({...y,user:n[y.id]})).sort(Ko),o=y=>{let D=y?.decks?.[_.id];if(!D)return null;let R=Object.values(D.cards||{}),F=R.reduce((j,N)=>j+(N.n||0),0),q=R.reduce((j,N)=>j+(N.c||0),0);return{n:F,acc:F?q/F:0,sm:zr(_,D.cards||{}),mocks:D.mocks||[],cards:D.cards||{}}};a.forEach(y=>{y.s=o(y.user)});let r=_.skills.filter(y=>_.items.some(D=>D.skill===y.id)),i=new Set(a.flatMap(y=>(y.s?.mocks||[]).map(D=>D.form))),l=y=>y.col||y.group||y.name,h=[...new Set((_.forms||[]).map(l))],d=(_.forms||[]).length>6?h.map(y=>{let D=_.forms.filter(R=>l(R)===y);return{label:y.replace(/^Quiz (\d+).*/,"Q$1").replace(/^Unit (\w+) Test.*/,"U$1").replace(/^Unit (\d+): .*/,"U$1 test").replace(/^Unit (\d+) topic quizzes$/,"U$1 quiz").replace(/^Unit 4A Checkpoint/,"4A").replace(/^AP Practice Section/,"PS").replace(/^AP Practice Exam/,"AP").replace(/^Midterm/,"Mid").replace(/^Semester 1 Final practice.*/,"Final"),title:y+": best percent on any practice form",ids:D.map(R=>R.id),fmt:R=>Nt(Math.max(...R.map(F=>F.score/(F.total||1))))+"%"}}).filter(y=>y.ids.some(D=>i.has(D))):(_.forms||[]).map(y=>({label:y.short||y.name.replace(/^Mock (Test|Quiz) /,"Mock "),title:`${y.name}: best score of ${y.total??_.mock.total}`,ids:[y.id],fmt:D=>Math.max(...D.map(R=>R.score))})),p=a.filter(y=>y.user?.lastActive>Date.now()-7*864e5).length,c=a.reduce((y,D)=>y+(D.s?.n||0),0),m=a.reduce((y,D)=>y+(D.s?D.s.acc*D.s.n:0),0),g=a.flatMap(y=>y.s?.mocks||[]),b=(_.forms||[]).flatMap(y=>y.items.map(D=>({...D,form:y.name}))).filter(y=>a.some(D=>D.s?.cards?.[y.id]?.n)),x=[..._.items,...b].map(y=>{let D=0,R=0,F=0,q=0,j={},N=[];for(let re of a){let L=re.s?.cards?.[y.id];if(L?.n){q++,D+=L.n,R+=L.c,L.last===0&&F++;for(let[ee,ie]of Object.entries(L.wrong||{}))j[ee]=(j[ee]||0)+ie;L.wr&&N.push({who:re.name||re.login,...L.wr})}}let ne=Object.entries(j).filter(([re])=>re!=="-1").sort((re,L)=>L[1]-re[1])[0];return{it:y,n:D,c:R,acc:D?R/D:null,missedLast:F,students:q,top:ne,wrs:N}}).sort((y,D)=>(y.acc??2)-(D.acc??2)),T=y=>y==null?'<span class="heat hx">no data</span>':`<span class="heat ${y<.5?"h0":y<.8?"h1":"h2"}">${Nt(y)}%</span>`;ke.innerHTML=`
  <section class="hero"><span class="eyebrow">Class view \xB7 ${$(he.name)} \xB7 ${$(_.title)}</span><h1>${$(he.period||he.name)}</h1>${Yo()?`<p class="countdown">${$(Yo())}</p>`:""}</section>
  <section class="kpis">
    <div class="kpi"><b>${a.filter(y=>!y.off).length}</b><span class="small muted">on the roster</span></div>
    <div class="kpi"><b>${p}</b><span class="small muted">active in the last 7 days</span></div>
    <div class="kpi"><b>${kn(a.reduce((y,D)=>y+vn(D.user,Zs(6),he.id),0))}</b><span class="small muted">on the site in the last 7 days, the whole class</span></div>
    <div class="kpi"><b>${c}</b><span class="small muted">answers</span></div>
    <div class="kpi"><b>${c?Nt(m/c)+"%":"\u2013"}</b><span class="small muted">right, all answers</span></div>
    ${_.mock?`<div class="kpi"><b>${g.length}</b><span class="small muted">${$(_.mock.name.toLowerCase())}s taken${g.length?`, mean ${Nt(g.reduce((y,D)=>y+D.score/(D.total||_.mock.total),0)/g.length)}%`:""}</span></div>`:""}
  </section>
  ${t.length?`<section class="panel"><h2>Waiting to be added</h2><p class="small muted">These accounts signed in and are not on any roster. <b>Add</b> puts them in ${$(he.short)}.</p>
    <div class="tablewrap"><table><tbody>${t.map(y=>`<tr><td><b>@${$(y.login)}</b> <span class="muted small">${$(y.name)} \xB7 GitHub ${$(y.ghId)} \xB7 ${As(y.ts)}</span></td>
      <td class="num"><input type="text" id="nm-${$(y.ghId)}" placeholder="Name on the roster" value="${$(y.name)}" style="max-width:220px"> <button class="btn primary" data-approve="${$(y.ghId)}" data-login="${$(y.login)}">Add</button> <button class="btn ghost" data-dismiss="${$(y.ghId)}">Dismiss</button></td></tr>`).join("")}</tbody></table></div></section>`:""}
  <section class="panel">
    <div class="row spread"><h2>Students</h2><button class="btn" id="csv">Download CSV</button></div>
    <div class="tablewrap"><table>
      <thead><tr><th>Student</th><th>Last active</th><th class="num" title="Active time in this course in the last 7 days (idle time not counted)">Time, 7 days</th><th class="num">Answers</th><th class="num">Right</th><th class="num" title="Questions answered wrong the last time, review and mocks">To redo</th>${_.forms?d.map(y=>`<th class="num" title="${$(y.title)}">${$(y.label)}</th>`).join(""):'<th class="num">Mock best</th><th class="num">Mock last</th>'}${he.book?'<th class="num" title="Book sections with every activity done">Book</th>':""}${r.map(y=>`<th title="${$(y.name)}">${$(y.short||y.from)}</th>`).join("")}</tr></thead>
      <tbody>${a.map(y=>`<tr>
        <td><a href="#student-${encodeURIComponent(y.id)}"><b>${$(y.name||y.login)}</b></a><br><span class="small muted">${$(y.email||(y.login?"@"+y.login:""))}</span></td>
        <td class="small">${y.user?As(y.user.lastActive):"not signed in yet"}</td>
        <td class="num" style="white-space:nowrap" title="${y.user?`All time in this course: ${kn(vn(y.user,"",he.id))}`:""}">${y.user?.time?kn(vn(y.user,Zs(6),he.id)):"\u2013"}</td>
        <td class="num">${y.s?.n||0}</td>
        <td class="num">${y.s?.n?Nt(y.s.acc)+"%":"\u2013"}</td>
        <td class="num">${y.s?Ms(y.s.cards).length:"\u2013"}</td>
        ${_.forms?d.map(D=>{let R=(y.s?.mocks||[]).filter(F=>D.ids.includes(F.form));return`<td class="num" title="${R.length} taken">${R.length?D.fmt(R):"\u2013"}</td>`}).join(""):`<td class="num">${y.s?.mocks.length?Math.max(...y.s.mocks.map(D=>D.score)):"\u2013"}</td>
        <td class="num">${y.s?.mocks.length?y.s.mocks[y.s.mocks.length-1].score:"\u2013"}</td>`}
        ${r.map(D=>`<td>${y.s&&y.s.sm[D.id].seen?T(y.s.sm[D.id].value):'<span class="heat hx">\u2013</span>'}</td>`).join("")}
      </tr>`).join("")}</tbody></table></div>
    <p class="small muted">Skill cells are mastery: 100% means every item in the skill was answered right three times in a row, spaced over days. A dash means the student has not tried that skill.</p>
  </section>
  <section class="panel">
    <h2>Items, hardest first</h2>
    <p class="small muted">Right is the share of all attempts. Missed last is how many students got it wrong the last time they saw it. Open a row for the item, the wrong answer picked most, and the written responses.${x.some(y=>!y.n)?` ${x.filter(y=>!y.n).length} items nobody has tried yet are not listed.`:""}</p>
    <div class="stack">${x.filter(y=>y.n).map(({it:y,n:D,acc:R,missedLast:F,students:q,top:j,wrs:N})=>`<details>
      <summary><span class="row" style="display:inline-flex">${T(R)} <span class="mono small">${$(y.id)}</span>${y.form?` <span class="chip">${$(y.form)}</span>`:""} <span>${$(At(y.skill))} \xB7 ${$(na(y.type))}${y.type==="fr"?` \xB7 ${$(y.set&&(_.sets[y.set]?.short||_.sets[y.set]?.name)||"")} ${$(y.part)} (${$(y.sub)})`:""}</span> <span class="small muted">${q} students \xB7 ${D} attempts${F?` \xB7 missed last: ${F}`:""}</span></span></summary>
      <div class="stack panel">
        ${y.type==="essay"?`<div class="prompt">${$(y.prompt)}</div>`:y.type==="code"?`<h3 class="ctitle">${$(y.title)}</h3><div class="md"><p>${sa(y.prompt)}</p></div>`:y.type==="wr"?`${vt(y.listII,Qo(y,1))}<div class="prompt">${$(y.prompt)}</div>`:y.type==="fr"?`${Vi(y)}<p class="small"><b>Earns the point:</b> ${$(y.earns)}</p>`:y.type==="frq"?`${y.set?hn(_.sets[y.set],!1):""}${Ki(y)}`:`${y.stem?`<p>${Ze(y.stem)}</p>`:""}${y.code?vt(y.code):""}${y.log?`<pre class="log">${$(y.log)}</pre>`:""}<p><b>${Ze(y.question)}</b></p>`}
        ${$n(y)?`<p><b>Answer:</b> ${Wn(y.choices[y.answer])}</p>${j?`<p><b>Wrong answer picked most</b> (${j[1]} times): ${Wn(y.choices[j[0]])}<br><span class="small muted">${Ze(y.why[j[0]])}</span></p>`:""}`:""}
        ${y.type==="output"?`<p><b>Answer:</b></p><pre class="code"><code>${$(y.answer)}</code></pre>`:""}
        ${N.length?`<b>Latest written responses</b>${N.sort((ne,re)=>re.ts-ne.ts).map(ne=>`<div class="stack"><span class="small"><b>${$(ne.who)}</b> \xB7 self-scored ${ne.score} / ${y.type==="fr"?1:y.type==="code"||y.type==="essay"||y.type==="frq"?Tt(y):4}${y.type==="fr"?"":` (${(ne.levels||[]).join(" + ")})`} \xB7 ${As(ne.ts)}</span><div class="your">${$(ne.text||"(blank)")}</div></div>`).join("")}`:""}
      </div></details>`).join("")}</div>
  </section>
  <section class="panel">
    <h2>Roster: ${$(he.name)}</h2>
    <p class="small muted">Paste one student per line: <code>Name, school email</code>, with a GitHub username after it for a course that signs in with GitHub. Name is what the student goes by in class; it is the only name the site shows. A student already on another course keeps that course and gets this one too.${he.passwords?" A new school email gets a sign-in with a first password you can print; the student chooses their own the first time.":""}</p>
    <label for="rosterin" class="small muted">Students to add</label>
    <textarea id="rosterin" rows="5" class="out" placeholder="Alex Rivera, alex.rivera@${Ut.demoDomain}, alexrivera-gh"></textarea>
    <div class="row"><button class="btn primary" id="addroster">Add to roster</button>${he.passwords?'<a class="btn" href="#cards">Print sign-in cards</a>':""}<span class="small muted" id="rostermsg"></span></div>
    <details ${e.length<40?"open":""}><summary>${e.length} on the roster</summary><div class="stack"><div class="tablewrap"><table class="rostertable"><thead><tr><th>Name</th><th>School email</th><th>GitHub</th>${he.passwords?"<th>Password</th>":""}<th></th></tr></thead><tbody>${a.map(y=>`<tr>
      <td><input type="text" value="${$(y.name)}" data-name="${$(y.id)}" aria-label="Name in class"></td>
      <td class="small">${$(y.email)||'<span class="muted">none yet</span>'}</td>
      <td class="small"><input type="text" class="mono" value="${y.login?"@"+$(y.login):y.ghId?$(y.ghId):""}" data-gh="${$(y.id)}" placeholder="@username" aria-label="GitHub username"></td>
      ${he.passwords?`<td class="small">${y.ghId?"GitHub":y.email?y.user?.pwSet?"chosen":`first: <span class="mono">${$(rs)}</span>`:""}</td>`:""}
      <td class="num">${y.email&&he.passwords?`<button class="btn ghost small" data-reset="${$(y.email)}">Send reset link</button>`:""}<button class="btn ghost small" data-remove="${$(y.id)}">Remove</button></td></tr>`).join("")}</tbody></table></div>
      <p class="small muted">Edit a name and press Enter to save it. Type a GitHub username and press Enter, and that student signs in with GitHub from then on (their email sign-in still works).${he.passwords?" Send reset link emails the student a link to choose a new password.":""} Remove takes the student off ${$(he.short)} only.</p></div></details>
  </section>
  <section class="panel" id="exampanel"></section>
  <section class="panel" id="assesspanel"></section>
  ${Fi()?'<section class="panel" id="teacherspanel"><h2>Teachers</h2><p class="muted">Loading...</p></section>':""}`,Le("[data-name]").forEach(y=>y.addEventListener("keydown",async D=>{if(D.key!=="Enter")return;let R=e.find(q=>q.id===y.dataset.name),F=y.value.trim();F&&(await de.saveStudent(R.id,Xs({...R,name:F})),Re("Saved."),y.blur())})),Le("[data-gh]").forEach(y=>y.addEventListener("keydown",async D=>{if(D.key!=="Enter")return;let R=e.find(N=>N.id===y.dataset.gh),F=y.value.trim().replace(/^@/,"");if(!F)return await de.saveStudent(R.id,Xs({...R,ghId:"",login:""})),Re("GitHub removed."),$s();let q;try{let N=await fetch(`https://api.github.com/users/${encodeURIComponent(F)}`);if(!N.ok)throw new Error(N.status);q=await N.json()}catch{Re(`No GitHub account named @${F}.`);return}let j=await de.findStudent({ghId:String(q.id)});if(j&&j.id!==R.id){Re(`@${q.login} is already on file for ${j.name}.`);return}await de.saveStudent(R.id,Xs({...R,ghId:String(q.id),login:q.login})),Re(`${R.name} signs in with GitHub as @${q.login} from now on.`),$s()})),Le("[data-reset]").forEach(y=>y.addEventListener("click",async()=>{try{await de.sendReset(y.dataset.reset),Re(`Reset link sent to ${y.dataset.reset}.`)}catch(D){Re("Not sent: "+(D.code||D.message))}})),Le("[data-approve]").forEach(y=>y.addEventListener("click",async()=>{let D=y.dataset.approve;await Rd([{ghId:D,login:y.dataset.login,name:V(`#nm-${CSS.escape(D)}`).value.trim()||y.dataset.login,email:""}],he),await de.removeRequest(D),Re("Added."),$s()})),Le("[data-dismiss]").forEach(y=>y.addEventListener("click",async()=>{await de.removeRequest(y.dataset.dismiss),$s()})),Le("[data-remove]").forEach(y=>y.addEventListener("click",async()=>{if(y.dataset.sure){let D=e.find(F=>F.id===y.dataset.remove),R=(D.courses||[]).filter(F=>F!==he.id);R.length?await de.saveStudent(D.id,Xs({...D,courses:R})):await de.deleteStudent(D.id),Re(`Removed from ${he.short}.`),$s()}else y.dataset.sure="1",y.textContent="Remove for good"})),V("#addroster").addEventListener("click",async()=>{let y=V("#rostermsg"),D=V("#rosterin").value.split(`
`).map(Vm).filter(Boolean),R=[],F=[];for(let j of D){if(j.login&&!j.ghId){y.textContent=`Looking up @${j.login}...`;try{let N=await fetch(`https://api.github.com/users/${encodeURIComponent(j.login)}`);if(!N.ok)throw new Error(N.status);let ne=await N.json();j.ghId=String(ne.id),j.login=ne.login}catch{R.push("@"+j.login);continue}}if(!j.email&&!j.ghId){R.push(j.name);continue}F.push(j)}y.textContent="Adding...";let q;try{q=await Rd(F,he,j=>{y.textContent=j})}catch(j){y.textContent="",Re("Stopped: "+(j.code||j.message));return}y.textContent="",Re(`Added ${q.added}.${q.logins?` ${q.logins} new sign-ins with first passwords.`:""}${R.length?` Not added: ${R.join(", ")}.`:""}`),R.length||$s()}),xn.renderExamPanel(),ja(),Fi()&&Yi(),V("#csv").addEventListener("click",()=>{let y=["name","login","last_active","minutes_7_days","minutes_all_time","answers","right_pct","mock_best","mock_last","to_redo",...(_.forms||[]).map(q=>q.id+"_best"),..._.skills.map(q=>q.id)],D=a.map(q=>[q.name||"",q.login||"",q.user?.lastActive?new Date(q.user.lastActive).toISOString():"",Math.round(vn(q.user,Zs(6),he.id)/60),Math.round(vn(q.user,"",he.id)/60),q.s?.n||0,q.s?.n?Nt(q.s.acc):"",q.s?.mocks.length?Math.max(...q.s.mocks.map(j=>j.score)):"",q.s?.mocks.length?q.s.mocks[q.s.mocks.length-1].score:"",q.s?Ms(q.s.cards).length:"",...(_.forms||[]).map(j=>{let N=(q.s?.mocks||[]).filter(ne=>ne.form===j.id);return N.length?Math.max(...N.map(ne=>ne.score)):""}),..._.skills.map(j=>q.s&&q.s.sm[j.id].seen?Nt(q.s.sm[j.id].value):"")]),R=[y,...D].map(q=>q.map(j=>`"${String(j).replace(/"/g,'""')}"`).join(",")).join(`
`),F=document.createElement("a");F.href=URL.createObjectURL(new Blob([R],{type:"text/csv"})),F.download=`${_.id}-class-${new Date().toISOString().slice(0,10)}.csv`,F.click()})}async function Gi(e){e.lazy&&(await Oh(e),Vr([e]),va([e],ln))}async function cn(){qe&&_.lazy&&(ke.innerHTML=`<p class="muted">Loading ${$(he.short)}...</p>`,await Gi(_)),Zm()}function Zm(){if(Ks(),Vt(!!Ne&&!Ft()&&/^#(quest|project|work|lesson-(?!1$|16$|29$))/.test(location.hash),Re),(!location.hash.startsWith("#work-")||location.hash.startsWith("#work-list")||location.hash.startsWith("#work-of-"))&&Or(),location.hash==="#setup"&&(!qe||!Go()))return Sr(ke);if(!qe)return Am();if(!Go())return Cm();if(qe.provider==="password"&&Ne&&!zt&&!Xe?.pwSet)return Em();let e=location.hash.slice(1)||"home";if(!xn.taking()){if(xn.leave(),e.startsWith("exam-"))return xn.renderExam(decodeURIComponent(e.slice(5)));if(e.startsWith("exammon-")&&Ft())return xn.renderMonitor(decodeURIComponent(e.slice(8)));if(e==="account")return Mm();if(e==="work-list"&&Ft())return fa(ke,Ni);if(e.startsWith("work-of-")&&Ft())return ho(ke,decodeURIComponent(e.slice(8)),Ni);if(e.startsWith("work-")&&!e.startsWith("work-of-")&&e!=="work-list"){let t=/^work-q\d+$/.test(e)?"quests":/^work-a\d\dt?$/.test(e)?"lessons":"projects",n=he[t]?he:zn().find(s=>s[t]);if(!n){location.hash="home";return}return n!==he&&(Ss(n.id),Ks()),document.documentElement.style.setProperty("--wk-top",V("#bar").offsetHeight+(V("#demoband").hidden?0:V("#demoband").offsetHeight)+"px"),Rr(ke,e.slice(5),Ni)}if(e==="cards"&&Ft())return Jm();if(clearInterval(Ce.clock),/^(misses|review|questions)$/.test(e)&&!qa()){location.hash="home";return}if(e==="misses")return Rm();if(e==="review")return(!Ce.session||Ce.session.i>=Ce.session.queue.length)&&(Ce.session=null),La();if(e==="mock"&&!_.mock){location.hash="home";return}if(e==="mock"){if(Ce.mock&&Ce.mock.phase==="done"&&(Ce.mock=null),Ce.startForm){let t=Ce.startForm;return Ce.startForm=null,ol(t)}return Cs()}if(e==="teacher"&&Ft())return $s();if(e.startsWith("student-")&&Ft())return Xm(decodeURIComponent(e.slice(8)));if(e==="questions"&&Hd())return Qm();if((e==="projects"||e.startsWith("project-"))&&!he.projects){let t=zn().find(n=>n.projects);if(!t){location.hash="home";return}if(Ss(t.id),Ks(),_.lazy)return cn()}if((e==="quests"||e==="setup"&&!he.projects||e.startsWith("quest-"))&&!he.quests){let t=zn().find(n=>n.quests);if(!t){location.hash="home";return}if(Ss(t.id),Ks(),_.lazy)return cn()}if(e==="lessons"||e.startsWith("lesson-")){if(!he.lessons){let t=zn().find(n=>n.lessons);if(!t){location.hash="home";return}if(Ss(t.id),Ks(),_.lazy)return cn()}return Nn=null,e==="lessons"?ph(ke,jd):Cr(ke,+e.slice(7),jd)}return he.projects&&e==="projects"?xd(ke,Id):he.projects&&/^project-\d+$/.test(e)?$d(ke,+e.slice(8),Id):e==="quests"?(Nn=null,oh(ke,Js)):/^quest-\d+$/.test(e)?oo(ke,+e.slice(6),Js):e==="setup"?Sr(ke):Dm()}}window.addEventListener("hashchange",()=>{window.scrollTo(0,0),cn()});var ou=null;async function rl(e){if(qe=e,!e)return Xe=null,Ne=null,zt=null,cn();let t=(async()=>{if(!e.login&&e.ghId)try{let a=await fetch(`https://api.github.com/user/${e.ghId}`);a.ok&&(e.login=(await a.json()).login)}catch{}if({teacher:zt,student:Ne}=await de.whoIs(e).catch(()=>({teacher:null,student:null})),!Ne&&!zt)return e.provider==="github"&&await de.requestAccess(e),cn();if(ln=await de.listEdits().catch(()=>[]),Fn=await de.listAssessments().catch(()=>[]),await xn.load(),va(ta,ln),Xe=await de.loadProgress(Es()).catch(()=>null),!Xe&&Ne&&e.provider==="github"){let a=await de.loadOldUser(e.uid);a&&(Xe={firstSeen:a.firstSeen||Date.now(),decks:a.decks||{}})}let n=Date.now();Xe||(Xe={firstSeen:n,decks:{}}),Xe.lastActive=n,Ne&&e.ghId&&!Ne.login&&e.login&&(Ne.login=e.login),await de.saveProgress(Es(),Xe).catch(a=>console.error(a)),Ne&&!zt&&xm();let s=null;try{s=localStorage.getItem("cs-review-course")}catch{}Ss(Ts.get("course")||s||zn()[0]?.id,!1),cn()})();ou=t,await t}function e1(e,t){let n=7,s=()=>(n=n*16807%2147483647)/2147483647,a={index:.85,parallel:.7,byhand:.72,forloop:.65,listloop:.55,"wr-nolist":.45,"wr-logic":.6,controls:.5,risk:.55,"fr-risk":.5,"fr-control":.4,"fr-log":.55},o=0;for(let r of Kt){let i=r.decks[0];if(i.lazy)continue;let l=7;for(let h=0;h<l;h++,o++){let d=`Example ${r.short} Student ${"ABCDEFG"[h]}`,p=String(2e6+o),c="demo-ex-"+o,m=.75+(s()-.5)*.5,g=`example.${r.id}${h+1}@${Ut.demoDomain}`,b=g;if(e.students[b]={name:d,email:g,ghId:r.passwords?"":p,login:r.passwords?"":`example-${r.id}-${h+1}`,courses:[r.id]},r.passwords&&(e.accounts[g]={password:rs}),h===l-1)continue;let x={},T=Date.now()-3*864e5,y=Math.max(1,Math.ceil(i.items.length/200));for(let q of i.items.filter((j,N)=>N%y===0)){if(s()<.3)continue;let j=Hs(),N=1+Math.floor(s()*3);for(let ne=0;ne<N;ne++){T+=10*6e4;let re=s()<(a[q.skill]??.7)*m+.1;if(q.type==="wr"){let L=re?s()<.5?4:3:Math.floor(s()*3);j=jn(j,L===4?1:L>=2?.5:0,T,{wr:{text:"(example answer)",score:L,levels:[Math.min(2,Math.ceil(L/2)),Math.floor(L/2)],ts:T}})}else if(q.type==="essay"){let L=Tt(q),ee=re?L-Math.floor(s()*3):Math.floor(s()*3);j=jn(j,ee===L?1:ee*2>=L?.5:0,T,{wr:{text:"(example essay)",score:ee,levels:q.rows.map(()=>0),ts:T}})}else if(q.type==="code"||q.type==="frq"){let L=q.rows.length,ee=re?L-Math.floor(s()*2):Math.floor(s()*4);j=jn(j,ee===L?1:ee*2>=L?.5:0,T,{wr:{text:"(example code)",score:ee,levels:q.rows.map((ie,Ie)=>Ie<ee?1:0),ts:T}})}else q.type==="fr"?j=jn(j,re?1:0,T,{wr:{text:"(example answer)",score:re?1:0,levels:[re?1:0],ts:T}}):j=jn(j,re?1:0,T,(q.type==="mcq"||q.type==="vocab")&&!re?{choice:1+Math.floor(s()*3)}:{})}x[q.id]=j}let D=i.forms?[i.forms.find(q=>q.col&&q.date),i.forms.filter(q=>q.date&&!q.col).pop()||i.forms.filter(q=>q.group!=="Practice exams").pop()].filter(Boolean):[null],R=i.mock&&s()<.7?D.map(q=>{let j=q?.total??i.mock.total;return{ts:T,score:Math.round(j*(.45+m*.4)),total:j,a:0,b:0,minutes:21,form:q?q.id:null,items:[]}}):[];e.progress[b]={firstSeen:T-864e5,lastActive:T-Math.floor(s()*4)*864e5,pwSet:s()<.6,decks:{[i.id]:{cards:x,mocks:R}}};let F={days:{},sessions:[]};for(let q=13;q>=0;q--){if(s()<.45)continue;let j=new Date(Date.now()-q*864e5);j.setHours(15+Math.floor(s()*5),Math.floor(s()*60),0,0);let N=60*(5+Math.floor(s()*40)),ne=+j;ne+N*1e3>Date.now()||(F.sessions.push({start:ne,end:ne+N*1e3+6e4*Math.floor(s()*6),s:N,c:r.id}),F.days[Vo(ne)]={s:N,c:{[r.id]:N}})}e.progress[b].time=F}}e.requests[2000099]={login:"example-new-account",name:"Example New Account",ts:Date.now()-36e5},e.students[Pd]={name:"Demo Student",email:Pd,ghId:t.student.ghId,login:t.student.login,courses:Kt.map(r=>r.id)},e.students[zo]={name:"Demo Email Student",email:zo,ghId:"",login:"",courses:Kt.map(r=>r.id)},e.accounts[zo]={password:rs}}(async function(){try{os&&await Promise.all((Ts.has("lazy")?ta.filter(t=>t.id==="csa"):ta).map(Gi)),de=os?qh({adminGithubIds:Ad,seed:e1}):await Ih(Ld,dm,{adminGithubIds:Ad}),xn=Sd({backend:de,view:ke,$:V,$$:Le,esc:$,toast:Re,isChoice:$n,rowsMax:Tt,keyOrders:tu,mountItem:Ji,itemHTML:Vd,skillName:At,prose:Ze,codeBlock:vt,choiceText:Wn,frExamplesHTML:el,modelHTML:nl,solutionHTML:Xi,scoreFR:Zi,scoreWR:tl,scoreRubric:Da,byLastName:Ko,courseById:bs,displayName:Oa,teacherCourses:Pa,deck:()=>_,course:()=>he,me:()=>Ne,user:()=>qe,async switchTo(t){let n=zn().find(s=>t.includes(s.id));n&&n!==he&&(Ss(n.id),Ks()),await Gi(_)}})}catch(t){ke.innerHTML=`<section class="panel"><h1>The site could not start</h1><p>${$(t.message)}</p></section>`;return}de.onAuth(t=>{ou&&t&&qe&&t.uid===qe.uid||rl(t)})})();
