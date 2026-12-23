var d={v:"a69ed7047d",cols:96,rows:30,packed:9808137,made:"2026-12-23",screen:`\x1B[?1h\x1B=\r\r
 __^__                                                                     __^__\r
( ___ )-------------------------------------------------------------------( ___ )\r
 |   |                                                                     |   |\r
 | / |  Welcome to GameShell!                                              | \\ |\r
 | / |                                                                     | \\ |\r
 | / |  Using and administering a computer running a Unix-like operating   | \\ |\r
 | / |  system (e.g., Linux, BSD or macOS) requires using a command line   | \\ |\r
 | / |  interface called "shell". In this game you will learn how to use   | \\ |\r
 | / |  the shell by journeying through various missions that will teach   | \\ |\r
 | / |  you to perform standard tasks such as:                             | \\ |\r
 | / |    - creating directories,                                          | \\ |\r
 | / |    - creating, viewing and editing files,                           | \\ |\r
 | / |    - searching for files satisfying certain criteria,               | \\ |\r
 | / |    - running and interrupting programs,                             | \\ |\r
 | / |    - etc.                                                           | \\ |\r
 | / |                                                                     | \\ |\r
 | / |  During your adventure you will need to visit locations, interact   | \\ |\r
 | / |  with people, and find various objects. However, you have to keep   | \\ |\r
 | / |  in mind that these are standard directories, programs, and files   | \\ |\r
 | / |  (often with random contents). So, for example:                     | \\ |\r
 | / |    - "build a hut" means creating a directory called "Hut", and     | \\ |\r
 | / |    - "put a coin in your chest" means moving a file called "coin"   | \\ |\r
 | / |      to a directory called "Chest".                                 | \\ |\r
 |___|                                                                     |___|\r
(_____)-------------------------------------------------------------------(_____)\r
\r
\r\x1B[K\x1B[?1l\x1B>\r
Press Enter to continue.`};var p=new TextEncoder;async function b(u,_,w){let r=await fetch(u);if(!r.ok)throw new Error(`${u}: ${r.status}`);if(!r.body)return r.arrayBuffer();let n=[],s=r.body.getReader(),a=0;for(;;){let{done:o,value:m}=await s.read();if(o)break;n.push(m),a+=m.length,w(Math.min(1,a/_))}let l=new Uint8Array(a),c=0;for(let o of n)l.set(o,c),c+=o.length;return l.buffer}async function x({onText:u,onLoad:_=()=>{}}){let[{V86:w},r]=await Promise.all([import(new URL(`vendor/v86.js?v=${d.v}`,document.baseURI).href),b(`shell/machine.bin?v=${d.v}`,d.packed,_)]),n=new w({wasm_path:`shell/v86.wasm?v=${d.v}`,memory_size:128*1024*1024,vga_memory_size:1024*1024,autostart:!1,uart1:!0,virtio_console:!0,filesystem:{},disable_keyboard:!0,disable_mouse:!0,disable_speaker:!0,initial_state:{buffer:r}});await new Promise((e,t)=>{n.add_listener("emulator-ready",e),n.add_listener("download-error",()=>t(new Error("The machine did not load.")))});let s="",a=[],l=[];n.add_listener("serial1-output-byte",e=>{if(e!==10){s+=String.fromCharCode(e);return}a.push(s.trim()),s="",l.splice(0).forEach(t=>t())}),n.add_listener("virtio-console0-output-bytes",u);let c=e=>n.serial_send_bytes(1,p.encode(e+`
`)),o=()=>Math.floor(Date.now()/1e3),m=async e=>{let t=Date.now()+e;for(;!a.length;){if(Date.now()>t)throw new Error("The machine did not answer.");await new Promise(f=>{l.push(f),setTimeout(f,500)})}return a.shift()},i="",y=0,h=null,g=()=>{if(h=null,!i)return;let e=i.slice(0,1e3);i=i.slice(1e3),y=performance.now(),n.bus.send("virtio-console0-input-bytes",p.encode(e)),i&&(h=setTimeout(g,25))};return{type(e){if(i+=e,!h){let t=performance.now()-y;t>25?g():h=setTimeout(g,25-t)}},size:(e,t)=>n.bus.send("virtio-console0-resize",[e,t]),async start(e,t,f){n.run();let v=crypto.getRandomValues(new Uint32Array(1))[0]>>>1;if(e&&await n.create_file("/in.tgz",e),c(`${e?"saved":"new"} ${o()} ${v} ${t} ${f}`),await m(12e4)!=="STARTED")throw new Error("The saved game did not open.")},clock:()=>c(`time ${o()}`),async saved(){let[e,t]=[await n.read_file("/out.tgz"),await n.read_file("/log.txt")];return{files:e,log:new TextDecoder().decode(t)}},async stop(){try{await n.destroy()}catch{}}}}export{d as machine,x as openMachine};
