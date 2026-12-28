var Jd=Object.create;var Dr=Object.defineProperty;var Yd=Object.getOwnPropertyDescriptor;var Wd=Object.getOwnPropertyNames;var Qd=Object.getPrototypeOf,jd=Object.prototype.hasOwnProperty;var ht=n=>e=>{var t=n[e];if(t)return t();throw new Error("Module not found in bundle: "+e)};var ft=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var rt=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},At=(n,e)=>{for(var t in e)Dr(n,t,{get:e[t],enumerable:!0})},Xd=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let U of Wd(e))!jd.call(n,U)&&U!==t&&Dr(n,U,{get:()=>e[U],enumerable:!(i=Yd(e,U))||i.enumerable});return n};var at=(n,e,t)=>(t=n!=null?Jd(Qd(n)):{},Xd(e||!n||!n.__esModule?Dr(t,"default",{value:n,enumerable:!0}):t,n));var Yr={};At(Yr,{default:()=>ap});var ap,Wr=ft(()=>{ap={name:"\u5DF4\u86C7",aliases:["\u4FEE\u86C7"],source:"\u6D77\u5185\u5357\u7D93",quote:"\u5DF4\u86C7\u98DF\u8C61 \u4E09\u6B73\u800C\u51FA\u5176\u9AA8",lore:["\u5DF4\u86C7\u98DF\u8C61 \u4E09\u6B73\u800C\u51FA\u5176\u9AA8","\u541B\u5B50\u670D\u4E4B \u7121\u5FC3\u8179\u4E4B\u75BE","\u5176\u70BA\u86C7 \u9752\u9EC3\u8D64\u9ED1","\u4E00\u66F0\u9ED1\u86C7\u9752\u9996 \u5728\u7280\u725B\u897F"],body:"zhulong",look:{horns:0,mane:0,whisker:0,spike:0,tuft:.35,fin:0,girth:1.35,red:.6,dark:.65,gild:0},lives:3,phases:[{id:"cloud",armor:"x",deck:["bite","bite","tail","bite"],pace:.92,guided:!0,defeat:["\u6557\u5728\u53E3\u524D","\u5B83\u624D\u5F35\u4E86\u4E00\u56DE\u53E3 \u518D\u4F86"],fixed:!0,storm:0,bed:.25},{id:"wave",armor:"y",deck:["feint","tail","bite","feint","tail"],pace:.83,defeat:["\u8EAB\u9677\u86C7\u8179","\u4E09\u6B73\u624D\u51FA\u9AA8 \u83AB\u7B49\u4E09\u6B73"],fixed:!0,night:!0,storm:.05,bed:.1},{id:"sky",armor:"z",deck:["bite","feint","bite","tail","feint","bite"],pace:.73,defeat:["\u53EA\u5DEE\u4E00\u528D","\u9752\u9996\u5DF2\u4F4E \u518D\u88DC\u4E00\u528D"],storm:.25,bed:.1}],poses:[{at:[.43,.78,13.6],back:[-.1,1.7,-4.6],roll:0,bow:0,offset:.09},{at:[.03,1.22,15.2],back:[2.5,1.3,-4.8],roll:-.42,bow:1.3,offset:.61},{at:[.88,1.22,16.6],back:[.9,2.2,-7],roll:.3,bow:-2,offset:.09}],nightSpeed:.92,nightWeight:1.5,noHit:["\u521D\u6703\u5DF4\u86C7","\u5B83\u7576\u541B\u662F\u4E00\u982D\u5C0F\u8C61"],allHits:"\u5341\u4E94\u62DB \u62DB\u62DB\u7D76\u8655",allCombos:"\u4E09\u5F0F\u4FF1\u6210 \u86C7\u9AA8\u76E1\u958B",nightPraise:"\u8179\u4E2D\u8D70\u4E00\u906D \u8863\u89D2\u672A\u6FD5",nightNeed:4}});var Qr={};At(Qr,{default:()=>op});var op,jr=ft(()=>{op={name:"\u61C9\u9F8D",aliases:["\u5E94\u9F99"],source:"\u5927\u8352\u6771\u7D93",quote:"\u65F1\u800C\u70BA\u61C9\u9F8D\u4E4B\u72C0 \u4E43\u5F97\u5927\u96E8",lore:["\u5927\u8352\u6771\u5317\u9685\u4E2D","\u6709\u5C71\u540D\u66F0\u51F6\u7281\u571F\u4E18 \u61C9\u9F8D\u8655\u5357\u6975","\u6BBA\u86A9\u5C24\u8207\u5938\u7236 \u4E0D\u5F97\u5FA9\u4E0A","\u6545\u4E0B\u6578\u65F1 \u65F1\u800C\u70BA\u61C9\u9F8D\u4E4B\u72C0","\u4E43\u5F97\u5927\u96E8"],body:"zhulong",look:{horns:1.25,mane:.6,whisker:1.2,spike:1,tuft:1.3,fin:1.8,girth:.95,red:.15,dark:0,gild:.9},lives:3,phases:[{id:"cloud",armor:"x",deck:["tail","bite","tail"],pace:.95,night:!0,guided:!0,defeat:["\u6557\u5728\u96E8\u524D","\u96E8\u9084\u6C92\u843D \u518D\u4F86\u7B49\u5B83"],fixed:!0,storm:.3,bed:.25},{id:"wave",armor:"y",deck:["bite","feint","tail","bite"],pace:.86,defeat:["\u6557\u5728\u98A8\u88CF","\u98A8\u904E\u9084\u6709\u6674 \u518D\u4F86"],fixed:!0,storm:0,bed:.1},{id:"sky",armor:"z",deck:["tail","feint","bite","tail","feint"],pace:.76,defeat:["\u672A\u898B\u5927\u96E8","\u96F2\u5DF2\u58D3\u9802 \u53EA\u5DEE\u4E00\u528D"],night:!0,storm:.35,bed:.1}],poses:[{at:[.43,.78,13.6],back:[-.1,1.7,-4.6],roll:0,bow:0,offset:.09},{at:[.03,1.22,15.2],back:[2.5,1.3,-4.8],roll:-.42,bow:1.3,offset:.61},{at:[.88,1.22,16.6],back:[.9,2.2,-7],roll:.3,bow:-2,offset:.09}],nightSpeed:.92,nightWeight:1.5,noHit:["\u521D\u6703\u61C9\u9F8D","\u5B83\u9084\u672A\u66FE\u4F4E\u982D"],allHits:"\u5341\u4E8C\u62DB \u62DB\u62DB\u7D76\u8655",allCombos:"\u4E09\u5F0F\u4FF1\u6210 \u5927\u96E8\u5982\u6CE8",nightPraise:"\u591C\u96E8\u4E4B\u4E2D \u5B83\u518D\u6C92\u5F97\u624B",nightNeed:4}});var Xr={};At(Xr,{default:()=>cp});var cp,Br=ft(()=>{cp={name:"\u71ED\u9F8D",aliases:["\u70DB\u9F99"],source:"\u5927\u8352\u5317\u7D93",quote:"\u5176\u7791\u4E43\u6666 \u5176\u8996\u4E43\u660E",lore:["\u897F\u5317\u6D77\u4E4B\u5916 \u8D64\u6C34\u4E4B\u5317","\u6709\u7AE0\u5C3E\u5C71 \u6709\u795E \u4EBA\u9762\u86C7\u8EAB\u800C\u8D64","\u76F4\u76EE\u6B63\u4E58 \u5176\u7791\u4E43\u6666 \u5176\u8996\u4E43\u660E","\u4E0D\u98DF\u4E0D\u5BE2\u4E0D\u606F \u98A8\u96E8\u662F\u8B01","\u662F\u71ED\u4E5D\u9670 \u662F\u8B02\u71ED\u9F8D"],body:"zhulong",look:{horns:1,mane:1,whisker:1,spike:1,tuft:1,fin:1,girth:1,red:1,dark:0,gild:0},lives:3,phases:[{id:"cloud",armor:"x",deck:["bite","tail","bite"],pace:1,guided:!0,defeat:["\u6557\u5728\u96F2\u524D","\u96F2\u5F8C\u9084\u6709\u6708 \u518D\u4F86\u770B"],fixed:!0,storm:0,bed:.25},{id:"wave",armor:"y",deck:["feint","bite","tail","bite"],pace:.9,defeat:["\u6557\u5728\u6D6A\u88CF","\u6D6A\u9084\u5DEE\u5169\u91CD \u518D\u758A"],fixed:!0,storm:.05,bed:.1},{id:"sky",armor:"z",deck:["bite","feint","tail","feint","bite"],pace:.8,defeat:["\u672A\u53CA\u5929\u660E","\u5929\u908A\u5DF2\u767D \u518D\u4F86\u4E00\u528D"],night:!0,storm:.1,bed:.1}],poses:[{at:[.43,.78,13.6],back:[-.1,1.7,-4.6],roll:0,bow:0,offset:.09},{at:[.03,1.22,15.2],back:[2.5,1.3,-4.8],roll:-.42,bow:1.3,offset:.61},{at:[.88,1.22,16.6],back:[.9,2.2,-7],roll:.3,bow:-2,offset:.09}],nightSpeed:.92,nightWeight:1.5,noHit:["\u521D\u6703\u71ED\u9F8D","\u5B83\u5C1A\u672A\u6B63\u773C\u770B\u541B"],allHits:"\u5341\u4E8C\u62DB \u62DB\u62DB\u7D76\u8655",allCombos:"\u4E09\u5F0F\u4FF1\u6210 \u4E00\u528D\u672A\u65B7",nightPraise:"\u5929\u9ED1\u4E4B\u5F8C \u5B83\u518D\u6C92\u5F97\u624B",nightNeed:4}});var ea={};At(ea,{default:()=>lp});var lp,ta=ft(()=>{lp={bite:{name:"\u541E\u8C61",how:["\u5F35\u53E3\u76F4\u541E \u5708\u5408\u4E4B\u6642","\u9EDE\u5728\u6B63\u4E2D \u8D8A\u9072\u8D8A\u96AA"],answer:"center",weight:6,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.2,.8],warp:.07},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"lunge",reach:1,show:"block",still:"front",cue:1,rush:[1,1],fail:"\u5931\u65BC\u541E\u8C61",praise:{\u7D76:["\u86C7\u53E3\u596A\u8EAB","\u7259\u5DF2\u53CA\u8863 \u528D\u65B9\u51FA\u9798"],\u7D76\u591C:["\u8179\u4E2D\u898B\u5149","\u9ED1\u5230\u76E1\u8655 \u4E00\u528D\u4FBF\u4EAE"],\u96AA:["\u7576\u5589\u800C\u7ACB","\u8C61\u4E5F\u541E\u5F97 \u504F\u541E\u4E0D\u4E0B\u541B"],\u96AA\u591C:["\u6478\u9ED1\u7576\u5589","\u770B\u4E0D\u898B\u7259 \u4E5F\u4E0D\u8B93"]}},tail:{name:"\u6372\u5C3E",how:["\u9577\u5C3E\u6A6B\u6372 \u53EA\u7559\u4E00\u5074\u7A7A\u8655","\u9EDE\u90A3\u7A7A\u8655 \u8B93\u904E\u518D\u9084\u4E00\u528D"],answer:"opposite",weight:7,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.42,.58],warp:.12},rear:.95,teachRear:1.35,run:.46,teachRun:.46,recover:.72,motion:"sweep",reach:1,show:"evade",still:"near",cue:.72,rush:[1,.85],swim:[.12,.8,1.3],fail:"\u5931\u65BC\u6372\u5C3E",praise:{\u7D76:["\u8CBC\u9C57\u800C\u904E","\u5C3E\u6372\u7A7A\u8655 \u4EBA\u5728\u528D\u4E0A"],\u7D76\u591C:["\u807D\u9C57\u8FA8\u5C3E","\u9C57\u8072\u4E00\u8FD1 \u4EBA\u5DF2\u5728\u5916"],\u96AA:["\u8131\u8EAB\u534A\u6B65","\u5B83\u6372\u4E00\u5708 \u9084\u5B83\u4E00\u528D"],\u96AA\u591C:["\u6697\u88CF\u8131\u8EAB","\u9ED1\u4E2D\u4E00\u8F49 \u6070\u597D\u4E0D\u4E2D"]}},feint:{name:"\u4F6F\u541E",how:["\u53E3\u5F35\u4E00\u534A \u5FFD\u7136\u9589\u4F4F","\u5148\u52D5\u4FBF\u4E2D\u8A08 \u7B49\u5B83\u6536\u4E86\u518D\u9EDE"],answer:"counter",fake:!0,weight:7,window:{gap:.11,sharp:.27,counter:.46,release:.75,risk:.15,zone:[.42,.58]},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"bluff",reach:.8,show:"reply",still:"high",cue:1.45,rush:[.6,1],fail:"\u5931\u65BC\u4F6F\u541E",praise:{\u7D76:["\u7B49\u5B83\u9589\u53E3","\u53E3\u4E00\u5408\u4E0A \u528D\u5C31\u5230\u4E86"],\u7D76\u591C:["\u591C\u88CF\u8B58\u4F6F","\u771F\u541E\u6709\u98A8 \u5047\u541E\u7121\u8072"],\u96AA:["\u5F8C\u624B\u70BA\u5148","\u8B93\u5B83\u5148\u5F35 \u518D\u53EB\u5B83\u5408"],\u96AA\u591C:["\u975C\u5019\u5176\u8A50","\u9ED1\u4E2D\u4E0D\u52D5 \u4E00\u52D5\u4FBF\u4E2D"]}}}});var na={};At(na,{default:()=>up});var up,ia=ft(()=>{up={bite:{name:"\u4FEF\u885D",how:["\u81EA\u96F2\u4E2D\u76F4\u4E0B \u5708\u5408\u4E4B\u6642","\u9EDE\u5728\u6B63\u4E2D \u8D8A\u9072\u8D8A\u96AA"],answer:"center",weight:6,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.2,.8],warp:.07},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"lunge",reach:1,show:"block",still:"front",cue:1,rush:[1,1],fail:"\u5931\u65BC\u4FEF\u885D",praise:{\u7D76:["\u96E8\u524D\u4E00\u528D","\u96E8\u9EDE\u672A\u843D \u528D\u5DF2\u5148\u5230"],\u7D76\u591C:["\u807D\u96F7\u51FA\u528D","\u96F7\u8072\u672A\u76E1 \u528D\u8072\u5DF2\u8D77"],\u96AA:["\u8FCE\u98A8\u800C\u7ACB","\u4E0D\u907F\u5176\u92D2 \u53EA\u7B49\u5176\u8FD1"],\u96AA\u591C:["\u6697\u96E8\u8FCE\u9F8D","\u96E8\u5927\u4E0D\u898B\u4EBA \u53EA\u898B\u528D"]}},tail:{name:"\u6372\u96F2",how:["\u4E00\u5C3E\u6372\u96F2 \u53EA\u7559\u4E00\u5074\u6674\u7A7A","\u9EDE\u90A3\u6674\u7A7A \u8B93\u904E\u518D\u9084\u4E00\u528D"],answer:"opposite",weight:7,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.42,.58],warp:.12},rear:.95,teachRear:1.35,run:.46,teachRun:.46,recover:.72,motion:"sweep",reach:1,show:"evade",still:"near",cue:.72,rush:[1,.85],swim:[.12,.8,1.3],fail:"\u5931\u65BC\u6372\u96F2",praise:{\u7D76:["\u96F2\u904E\u7121\u75D5","\u5C3E\u6372\u5343\u5C64\u96F2 \u4E0D\u6CBE\u4E00\u7247\u8863"],\u7D76\u591C:["\u805E\u96E8\u800C\u52D5","\u96E8\u8072\u4E00\u504F \u4EBA\u5DF2\u5728\u5916"],\u96AA:["\u5074\u8EAB\u8B93\u96F2","\u8B93\u5B83\u4E00\u7247\u96F2 \u9084\u5B83\u4E00\u7DDA\u5149"],\u96AA\u591C:["\u96E8\u4E2D\u63DB\u6B65","\u9ED1\u96E8\u4E00\u6B65 \u6070\u5230\u597D\u8655"]}},feint:{name:"\u65F1\u96F7",how:["\u96F7\u97FF\u800C\u96E8\u4E0D\u843D \u662F\u8A50","\u5148\u52D5\u4FBF\u4E2D\u8A08 \u7B49\u5B83\u6536\u4E86\u518D\u9EDE"],answer:"counter",fake:!0,weight:7,window:{gap:.11,sharp:.27,counter:.46,release:.75,risk:.15,zone:[.42,.58]},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"bluff",reach:.8,show:"reply",still:"high",cue:1.45,rush:[.6,1],fail:"\u5931\u65BC\u65F1\u96F7",praise:{\u7D76:["\u7B49\u5F97\u96E8\u4F86","\u96F7\u662F\u5047\u7684 \u528D\u662F\u771F\u7684"],\u7D76\u591C:["\u591C\u96F7\u4E0D\u9A5A","\u96F7\u5728\u8033\u908A \u624B\u5728\u528D\u4E0A"],\u96AA:["\u4E0D\u70BA\u96F7\u52D5","\u5B83\u4F5C\u52E2 \u528D\u4F5C\u96E8"],\u96AA\u591C:["\u96F7\u904E\u51FA\u528D","\u4E00\u8072\u7A7A\u96F7 \u63DB\u4E00\u528D"]}}}});var Ua={};At(Ua,{default:()=>hp});var hp,sa=ft(()=>{hp={bite:{name:"\u64B2\u54AC",how:["\u76F4\u64B2\u7709\u524D \u5708\u5408\u4E4B\u6642","\u9EDE\u5728\u6B63\u4E2D \u8D8A\u9072\u8D8A\u96AA"],answer:"center",weight:6,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.2,.8],warp:.07},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"lunge",reach:1,show:"block",still:"front",cue:1,rush:[1,1],fail:"\u5931\u65BC\u64B2\u54AC",praise:{\u7D76:["\u9593\u4E0D\u5BB9\u9AEE","\u92D2\u5230\u7709\u524D \u65B9\u624D\u51FA\u528D"],\u7D76\u591C:["\u9589\u76EE\u807D\u92D2","\u5929\u9ED1\u4E86 \u528D\u9084\u9192"],\u96AA:["\u8FCE\u92D2\u800C\u4E0A","\u4E0D\u9000\u534A\u6B65"],\u96AA\u591C:["\u6697\u4E2D\u8FCE\u92D2","\u770B\u4E0D\u898B \u4E5F\u4E0D\u9000"]}},tail:{name:"\u6383\u5C3E",how:["\u4E00\u5C3E\u6A6B\u6383 \u53EA\u7559\u4E00\u5074\u7A7A\u8655","\u9EDE\u90A3\u7A7A\u8655 \u8B93\u904E\u518D\u9084\u4E00\u528D"],answer:"opposite",weight:7,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.42,.58],warp:.12},rear:.95,teachRear:1.35,run:.46,teachRun:.46,recover:.72,motion:"sweep",reach:1,show:"evade",still:"near",cue:.72,rush:[1,.85],swim:[.12,.8,1.3],fail:"\u5931\u65BC\u6383\u5C3E",praise:{\u7D76:["\u64E6\u9C57\u800C\u904E","\u5C3E\u904E\u8863\u52D5 \u4EBA\u672A\u4E82"],\u7D76\u591C:["\u805E\u98A8\u800C\u52D5","\u672A\u898B\u5176\u5C3E \u5148\u805E\u5176\u98A8"],\u96AA:["\u8B93\u5176\u92D2\u8292","\u8B93\u5B83\u4E00\u5C3E \u9084\u5B83\u4E00\u528D"],\u96AA\u591C:["\u98A8\u4F86\u8EAB\u53BB","\u9ED1\u4E2D\u4E00\u6B65 \u6070\u5230\u597D\u8655"]}},feint:{name:"\u4F7F\u8A50",how:["\u64B2\u5230\u4E00\u534A \u5FFD\u7136\u6536\u4F4F","\u5148\u52D5\u4FBF\u4E2D\u8A08 \u7B49\u5B83\u6536\u4E86\u518D\u9EDE"],answer:"counter",fake:!0,weight:7,window:{gap:.11,sharp:.27,counter:.46,release:.75,risk:.15,zone:[.42,.58]},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"bluff",reach:.8,show:"reply",still:"high",cue:1.45,rush:[.6,1],fail:"\u5931\u65BC\u4F7F\u8A50",praise:{\u7D76:["\u8B58\u8A50\u53CD\u624B","\u4EE5\u8A50\u4F86 \u9084\u4EE5\u4E00\u528D"],\u7D76\u591C:["\u6697\u88CF\u9084\u528D","\u9ED1\u4E2D\u8B58\u8A50 \u4E00\u528D\u9084\u5B83"],\u96AA:["\u5F8C\u767C\u5236\u4EBA","\u5B83\u4E00\u6536 \u528D\u4FBF\u5230"],\u96AA\u591C:["\u591C\u534A\u9084\u64CA","\u9ED1\u4E2D\u7B49\u5B83\u6536 \u518D\u51FA\u624B"]}}}});var Ic={};At(Ic,{default:()=>fp});var fp,$c=ft(()=>{fp={base:{at:[0,0],hip:[10,738],lean:-2,twist:[0,0],head:0,hand:[-50,296],sword:28,len:.86,plane:[0,1],off:[-100,325],feet:[28,0,-28,0],toe:[0,0],veil:0,glow:1,size:1,body:"idle",arm:"long",rest:"tuck",hold:0,flex:1,over:!1,face:1},idle:{then:"idle",keys:[{t:.35,body:"idle",arm:"long",rest:"tuck",hip:[10,750],lean:-.8,hand:[-72,343],sword:-52,len:.86,off:[-98,328]},{t:1.7,hip:[10,744],lean:-1.6,twist:[1,-2],hand:[-71,340],sword:-50},{t:3.1,hip:[10,750],lean:-.8,twist:[0,0],hand:[-72,343],sword:-52}]},ready:{then:"ready",keys:[{t:.3},{t:1.1,hip:[10,730],lean:-1,twist:[1,-3],hand:[-48,292],sword:31},{t:1.9,hip:[10,738],lean:-2,twist:[0,0],hand:[-50,296],sword:28}]},brace:{beat:.7,keys:[{t:.7,e:"soft",hip:[2,722],lean:-4,twist:[-4,-14],hand:[-58,300],sword:-14,feet:[28,0,-22,0]},{t:.95,e:"out",hip:[0,714],twist:[-5,-17],hand:[-60,304],sword:-20}]},shift:{beat:.7,keys:[{t:.7,hip:[30,722],lean:-5,twist:[5,-8],hand:[-59,292],sword:14,feet:[28,0,-16,0],toe:[-14,0]}]},block:{beat:.1,then:"ready",trail:[.02,.12],keys:[{t:.03,e:"line",hip:[0,726],hand:[-58,284],sword:14,lean:-3,twist:[-3,-12],len:.86},{t:.1,e:"out",body:"hit",arm:"over",rest:"lift",hold:-56,hip:[96,712],lean:8,twist:[6,12],hand:[78,236],sword:159,len:.92},{t:.19,e:"out",at:[-34,0],hip:[76,646],lean:13,twist:[8,2],head:-3,hand:[92,205],sword:170,feet:[-30,0,6,0]},{t:.42,e:"soft",at:[-20,0],hip:[98,706],lean:5,twist:[2,10],head:0,hand:[74,244],sword:146,feet:[-44,0,-8,0]},{t:.56,e:"soft",at:[0,0],hip:[52,742],lean:1,twist:[0,4],hand:[12,246],sword:82,feet:[28,0,-28,0]},{t:.561,e:"line",body:"idle",arm:"long",rest:"tuck",hold:0,hip:[52,722],hand:[22,254],len:.86,off:[-100,325]},{t:.8,e:"out",at:[0,0],hip:[10,738],lean:-2,twist:[0,0],hand:[-50,296],sword:28,len:.86,off:[-100,325],feet:[28,0,-28,0]}]},evade:{beat:.1,then:"ready",trail:[.1,.26],keys:[{t:.1,e:"line",body:"idle",arm:"long",rest:"low",flex:-1,hip:[26,536],lean:-18,twist:[-10,-36],head:2,hand:[204,340],sword:186,len:.95,plane:[0,.9],off:[-140,295],feet:[-150,0,0,0]},{t:.26,e:"snap",flex:1,hip:[62,524],lean:-20,twist:[14,28],head:1,hand:[322,390],sword:350,len:1.02,plane:[0,.34],off:[-160,300]},{t:.5,e:"soft",hip:[40,630],lean:-12,twist:[6,16],head:0,hand:[334,334],sword:366,off:[-140,298],feet:[-150,0,0,0]},{t:.88,e:"soft",rest:"tuck",hip:[10,738],lean:-2,twist:[0,0],hand:[310,296],sword:388,len:.86,plane:[0,1],off:[-100,325],feet:[28,0,-28,0]}]},whiff:{beat:.07,trail:[.065,.225,.85],keys:[{t:.07,e:"soft",hip:[2,700],lean:-4,twist:[-3,-12],hand:[-54,280],sword:6},{t:.15,e:"out",body:"hit",arm:"over",rest:"lift",hold:-56,hip:[96,716],lean:7,twist:[6,12],hand:[78,244],sword:154,len:.92},{t:.29,e:"out",body:"idle",arm:"long",rest:"low",hold:0,flex:-1,hip:[54,600],lean:-20,twist:[-10,-34],head:4,hand:[206,338],sword:194,off:[-150,292],feet:[-60,0,30,0]},{t:.52,e:"soft",hip:[84,566],lean:-26,head:8,hand:[208,340],sword:199,toe:[-20,0]},{t:.72,e:"soft",hip:[66,610],lean:-20,head:6,hand:[210,334],sword:194,toe:[-8,0]}]},reply:{then:"ready",trail:[.11,.245,.8],keys:[{t:.11,e:"soft",body:"idle",arm:"long",rest:"low",hip:[-12,690],lean:5,twist:[6,28],hand:[-42,250],sword:60,len:.97,off:[-130,298],glow:1.55},{t:.23,e:"out",body:"after",at:[148,0],hip:[140,590],lean:4,twist:[-10,-24],head:-4,hand:[54,338],sword:70,len:1.1,off:[-150,290],feet:[-70,0,84,0],toe:[-14,0]},{t:.4,e:"out",at:[154,0],hip:[136,580],twist:[-10,-28],hand:[52,334],sword:72,feet:[-76,0,78,0],glow:1},{t:.6,e:"soft",at:[40,0],hip:[66,730],lean:6,twist:[0,-6],head:0,hand:[14,300],sword:42,len:.96,feet:[-12,0,-38,0],toe:[0,0]},{t:.601,e:"line",body:"idle",rest:"tuck",hip:[66,701],lean:2,hand:[17,306],off:[-100,325]},{t:.84,e:"out",at:[0,0],hip:[10,738],lean:-2,twist:[0,0],hand:[-50,296],sword:28,len:.86,feet:[28,0,-28,0]}]},fall:{keys:[{t:.09,e:"out",body:"idle",arm:"long",rest:"low",off:[-140,295],at:[-70,30],hip:[-10,640],lean:17,twist:[6,24],head:14,hand:[-29,260],sword:20,feet:[0,40,60,10]},{t:.26,e:"in",body:"down",arm:"prop",rest:"hang",at:[-40,0],hip:[-56,470],lean:-14,twist:[0,0],head:7,hand:[0,298],sword:-90,len:1,off:[-106,500],feet:[-30,0,0,0],toe:[-30,0]},{t:.5,e:"out",at:[-34,0],hip:[-56,490],lean:-10,head:13,hand:[-2,300]}]},draw:{trail:[.02,.2],keys:[{t:.2,e:"out",body:"idle",arm:"long",rest:"low",hip:[26,748],lean:3,twist:[-6,-24],hand:[44,278],sword:72,len:.95,off:[-134,298],feet:[28,0,-28,0]},{t:.7,e:"soft",hip:[10,735],lean:-1,twist:[2,6],hand:[-48,298],sword:6,len:.88,off:[-112,300]}]},cut0:{then:"ready",trail:[.1,.24],keys:[{t:.1,e:"soft",arm:"long",flex:-1,rest:"low",hip:[-10,722],lean:2,twist:[-12,-40],hand:[218,330],sword:198,len:.96,off:[-150,292],feet:[26,0,-34,0]},{t:.2,e:"snap",flex:1,twist:[18,32],hip:[36,722],lean:3,hand:[362,338],sword:-8,len:1,plane:[0,.35],off:[-158,296],toe:[-16,0]},{t:.5,e:"out",hip:[40,716],lean:2,twist:[20,38],hand:[354,334],sword:-20,off:[-150,298]}]},cut1:{then:"ready",trail:[.1,.24],keys:[{t:.1,e:"soft",arm:"long",over:!0,flex:-1,rest:"low",hip:[-12,705],lean:-3,twist:[-10,-36],hand:[-99,330],sword:222,len:.98,plane:[30,1],off:[-112,300],feet:[26,0,-34,0]},{t:.2,e:"snap",over:!1,flex:1,hip:[34,742],lean:4,twist:[14,24],head:2,hand:[50,338],sword:412,len:1,plane:[30,.75],off:[-138,298],toe:[-16,0]},{t:.5,e:"out",hip:[32,748],lean:6,twist:[16,30],head:3,hand:[56,334],sword:424,off:[-146,296]}]},cut4:{then:"ready",trail:[.1,.24],keys:[{t:.1,e:"soft",arm:"long",rest:"low",hip:[36,730],lean:-2,twist:[12,40],hand:[8,336],sword:12,len:.95,plane:[0,.35],off:[-128,300],feet:[26,0,-34,0]},{t:.2,e:"snap",flex:-1,hip:[-18,712],lean:1,twist:[-16,-32],hand:[200,345],sword:180,len:1.08,plane:[0,.8],off:[-86,300],toe:[0,16]},{t:.5,e:"out",hip:[-20,704],lean:2,twist:[-18,-38],hand:[202,340],sword:186}]},cut6:{then:"ready",trail:[.1,.24],keys:[{t:.1,e:"soft",body:"hit",arm:"over",rest:"lift",hold:1,hip:[46,744],lean:7,twist:[6,28],hand:[92,250],sword:166,len:.95,plane:[90,.7],feet:[26,0,-34,0],toe:[-10,-10]},{t:.2,e:"snap",body:"idle",arm:"long",rest:"low",hold:0,hip:[18,690],lean:-8,twist:[-8,-24],hand:[-54,340],sword:-56,len:1,off:[-148,296],toe:[-18,0]},{t:.5,e:"out",hip:[18,698],lean:-6,twist:[-8,-28],sword:-60}]},sever:{then:"ready",trail:[.46,.6],keys:[{t:.22,e:"soft",body:"idle",arm:"long",rest:"low",flex:-1,hold:0,at:[-190,0],size:1.45,hip:[-30,600],lean:-10,twist:[-8,-32],hand:[206,335],sword:188,len:.95,plane:[0,1],off:[-140,295],feet:[-80,0,50,0]},{t:.46,e:"out",at:[-280,0],size:1.7,hip:[-46,560],lean:-13,twist:[-12,-42],hand:[204,342],sword:192,feet:[-104,0,64,0]},{t:.55,e:"snap",body:"after",arm:"long",rest:"low",flex:1,at:[-230,0],hip:[90,640],lean:14,twist:[14,26],head:-6,hand:[391,338],sword:388,len:1.05,plane:[28,.5],off:[-148,300],feet:[-154,0,14,0]},{t:.95,e:"out",size:1.74,hip:[100,622],lean:11,twist:[16,34],sword:384,hand:[389,338]},{t:1.12,e:"back",hip:[80,640],hand:[336,320],sword:340,lean:8,twist:[10,20],head:0},{t:1.5,e:"soft",at:[-150,0],size:1.45,twist:[4,8],sword:338,feet:[-90,0,30,0]},{t:1.85,e:"soft",at:[0,0],size:1,body:"idle",arm:"long",rest:"tuck",plane:[0,1],hip:[10,738],lean:-2,twist:[0,0],hand:[310,296],sword:388,len:.86,off:[-100,325],feet:[28,0,-28,0]}]},surge:{then:"ready",trail:[[.2,.36],[.5,.72],[1,1.18]],keys:[{t:.2,e:"soft",body:"idle",arm:"long",rest:"low",flex:-1,at:[-120,0],size:1.34,hip:[-36,590],lean:-10,twist:[-12,-40],hand:[206,340],sword:190,len:.95,plane:[0,1],off:[-140,295],feet:[-60,0,30,0]},{t:.32,e:"snap",flex:1,at:[-60,0],size:1.42,hip:[40,536],lean:-17,twist:[14,28],off:[-160,300],hand:[325,360],sword:342,len:1.08,plane:[-8,.4],feet:[-120,0,120,0]},{t:.5,e:"soft",hip:[50,556],lean:-14,twist:[10,36],hand:[346,332],sword:366,plane:[0,.6]},{t:.7,e:"snap",face:-1,body:"after",arm:"long",rest:"low",at:[-40,0],size:1.52,hip:[130,640],lean:12,twist:[12,26],head:-4,hand:[22,338],sword:18,plane:[18,.6],len:1.08,off:[-148,290],feet:[-20,0,220,0]},{t:.9,e:"soft",body:"after",arm:"long",rest:"low",hip:[40,560],lean:8,twist:[4,10],head:0,hand:[70,334],sword:92,plane:[0,1],feet:[-60,0,60,0]},{t:1,e:"in",face:1,body:"idle",arm:"long",rest:"low",flex:-1,at:[-90,0],size:1.5,hip:[-20,560],lean:-12,twist:[-10,-34],hand:[214,345],sword:214,plane:[0,1],off:[-140,295],feet:[-60,0,60,0]},{t:1.12,e:"snap",body:"after",arm:"long",rest:"low",flex:1,at:[-20,190],size:1.7,hip:[60,762],lean:4,twist:[8,20],head:3,hand:[432,326],sword:436,len:1.1,off:[-104,306],feet:[60,-30,-70,30],toe:[-30,-34]},{t:1.4,e:"out",at:[-10,210],sword:442,hip:[56,760]},{t:1.62,e:"in",at:[0,0],hip:[40,540],lean:4,twist:[0,6],head:0,size:1.5,feet:[-60,0,60,0],toe:[0,0],sword:400,hand:[400,310]},{t:2,e:"soft",size:1,body:"idle",arm:"long",rest:"tuck",at:[0,0],plane:[0,1],hip:[10,738],lean:-2,twist:[0,0],hand:[310,296],sword:388,len:.86,off:[-100,325],feet:[28,0,-28,0]}]},dawn:{then:"ready",trail:[.95,1.08,.7],keys:[{t:.14,e:"soft",body:"idle",arm:"long",rest:"low",at:[-120,0],size:1.25,hip:[0,650],lean:-6,twist:[-4,-14],hand:[-62,300],sword:-30,len:.95,off:[-140,295],feet:[-20,0,20,0]},{t:.4,e:"soft",body:"after",arm:"up",rest:"low",at:[-220,0],size:1.5,hip:[70,730],lean:12,twist:[4,14],head:5,hand:[78,243],sword:92,len:1.08,off:[-112,300],feet:[-30,0,20,0],glow:1.3},{t:.54,e:"soft",body:"hit",arm:"over",rest:"lift",hold:1,size:1.56,hip:[40,560],lean:6,twist:[6,20],head:3,hand:[86,246],sword:108,plane:[90,.6],feet:[-60,0,60,0],glow:1.7},{t:.8,e:"out",at:[-245,1150],size:1.66,hip:[30,790],lean:12,twist:[8,26],head:6,hand:[92,248],sword:104,feet:[70,40,-90,130],toe:[-40,-46],veil:1},{t:.93,e:"line",at:[-245,1210],lean:14,head:8,sword:112},{t:1.03,e:"in",body:"idle",arm:"long",rest:"low",hold:0,at:[-340,0],size:1.72,hip:[70,526],lean:-22,twist:[-8,-26],head:0,off:[-160,300],hand:[-50,400],sword:-56,plane:[90,.4],len:1.1,feet:[-160,0,130,0],toe:[0,0],veil:0},{t:1.5,e:"out",hip:[74,514],lean:-23,twist:[-8,-30],sword:-58,glow:1},{t:1.86,e:"soft",body:"after",arm:"long",rest:"low",at:[-200,0],size:1.35,hip:[90,660],lean:14,twist:[0,-8],head:3,hand:[-30,330],sword:-22,plane:[0,1],feet:[-60,0,40,0]},{t:2.2,e:"soft",at:[0,0],size:1,body:"idle",arm:"long",rest:"tuck",hip:[10,738],lean:-2,twist:[0,0],head:0,hand:[-50,296],sword:28,len:.86,off:[-100,325],feet:[28,0,-28,0]}]}}});function as(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function Dt(n,e,t){return Math.max(e,Math.min(t,n))}function Fm(n,e){return(n%e+e)%e}function Ia(n,e,t){return(1-t)*n+t*e}function bl(n){return(n&n-1)===0&&n!==0}function to(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function DU(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Eu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function or(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bm(){let n=or("canvas");return n.style.display="block",n}function QU(n){n in _l||(_l[n]=!0,console.warn(n))}function xU(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ea(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Sa(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?cr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Fa(n,e,t,i,U){for(let s=0,a=n.length-3;s<=a;s+=3){bi.fromArray(n,s);let r=U.x*Math.abs(bi.x)+U.y*Math.abs(bi.y)+U.z*Math.abs(bi.z),c=e.dot(bi),o=t.dot(bi),l=i.dot(bi);if(Math.max(-Math.max(c,o,l),Math.min(c,o,l))>r)return!1}return!0}function Ga(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Cm(n,e,t,i,U,s,a,r){let c;if(e.side===an?c=i.intersectTriangle(a,s,U,!0,r):c=i.intersectTriangle(U,s,a,e.side===gi,r),c===null)return null;Ws.copy(r),Ws.applyMatrix4(n.matrixWorld);let o=t.ray.origin.distanceTo(Ws);return o<t.near||o>t.far?null:{distance:o,point:Ws.clone(),object:n}}function Qs(n,e,t,i,U,s,a,r,c,o){n.getVertexPosition(r,lU),n.getVertexPosition(c,uU),n.getVertexPosition(o,hU);let l=Cm(n,e,t,i,lU,uU,hU,Ys);if(l){U&&(Ds.fromBufferAttribute(U,r),Ks.fromBufferAttribute(U,c),Js.fromBufferAttribute(U,o),l.uv=mU.getInterpolation(Ys,lU,uU,hU,Ds,Ks,Js,new We)),s&&(Ds.fromBufferAttribute(s,r),Ks.fromBufferAttribute(s,c),Js.fromBufferAttribute(s,o),l.uv1=mU.getInterpolation(Ys,lU,uU,hU,Ds,Ks,Js,new We),l.uv2=l.uv1),a&&(Cl.fromBufferAttribute(a,r),Dl.fromBufferAttribute(a,c),Kl.fromBufferAttribute(a,o),l.normal=mU.getInterpolation(Ys,lU,uU,hU,Cl,Dl,Kl,new D),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let u={a:r,b:c,c:o,normal:new D,materialIndex:0};mU.getNormal(lU,uU,hU,u.normal),l.face=u}return l}function bU(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let U=n[t][i];U&&(U.isColor||U.isMatrix3||U.isMatrix4||U.isVector2||U.isVector3||U.isVector4||U.isTexture||U.isQuaternion)?U.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=U.clone():Array.isArray(U)?e[t][i]=U.slice():e[t][i]=U}}return e}function Xt(n){let e={};for(let t=0;t<n.length;t++){let i=bU(n[t]);for(let U in i)e[U]=i[U]}return e}function Dm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Tu(n){return n.getRenderTarget()===null?n.outputColorSpace:st.workingColorSpace}function Fu(){let n=null,e=!1,t=null,i=null;function U(s,a){t(s,a),i=n.requestAnimationFrame(U)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(U),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function jm(n,e){let t=e.isWebGL2,i=new WeakMap;function U(o,l){let u=o.array,h=o.usage,p=u.byteLength,g=n.createBuffer();n.bindBuffer(l,g),n.bufferData(l,u,h),o.onUploadCallback();let v;if(u instanceof Float32Array)v=n.FLOAT;else if(u instanceof Uint16Array)if(o.isFloat16BufferAttribute)if(t)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=n.SHORT;else if(u instanceof Uint32Array)v=n.UNSIGNED_INT;else if(u instanceof Int32Array)v=n.INT;else if(u instanceof Int8Array)v=n.BYTE;else if(u instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function s(o,l,u){let h=l.array,p=l._updateRange,g=l.updateRanges;if(n.bindBuffer(u,o),p.count===-1&&g.length===0&&n.bufferSubData(u,0,h),g.length!==0){for(let v=0,d=g.length;v<d;v++){let f=g[v];t?n.bufferSubData(u,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count):n.bufferSubData(u,f.start*h.BYTES_PER_ELEMENT,h.subarray(f.start,f.start+f.count))}l.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(u,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):n.bufferSubData(u,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),i.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=i.get(o);l&&(n.deleteBuffer(l.buffer),i.delete(o))}function c(o,l){if(o.isGLBufferAttribute){let h=i.get(o);(!h||h.version<o.version)&&i.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}o.isInterleavedBufferAttribute&&(o=o.data);let u=i.get(o);if(u===void 0)i.set(o,U(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(u.buffer,o,l),u.version=o.version}}return{get:a,remove:r,update:c}}function _g(n,e,t,i,U,s,a){let r=new tt(0),c=s===!0?0:1,o,l,u=null,h=0,p=null;function g(d,f){let y=!1,m=f.isScene===!0?f.background:null;m&&m.isTexture&&(m=(f.backgroundBlurriness>0?t:e).get(m)),m===null?v(r,c):m&&m.isColor&&(v(m,1),y=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),m&&(m.isCubeTexture||m.mapping===yr)?(l===void 0&&(l=new Me(new is(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:bU(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,M,$){this.matrixWorld.copyPosition($.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),U.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=st.getTransfer(m.colorSpace)!==dt,(u!==m||h!==m.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,p=n.toneMapping),l.layers.enableAll(),d.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new Me(new Jt(2,2),new we({name:"BackgroundMaterial",uniforms:bU(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),U.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,o.material.toneMapped=st.getTransfer(m.colorSpace)!==dt,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||p!==n.toneMapping)&&(o.material.needsUpdate=!0,u=m,h=m.version,p=n.toneMapping),o.layers.enableAll(),d.unshift(o,o.geometry,o.material,0,0,null))}function v(d,f){d.getRGB(Xs,Tu(n)),i.buffers.color.setClear(Xs.r,Xs.g,Xs.b,f,a)}return{getClearColor:function(){return r},setClearColor:function(d,f=1){r.set(d),c=f,v(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(d){c=d,v(r,c)},render:g}}function Og(n,e,t,i){let U=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,r={},c=d(null),o=c,l=!1;function u(T,O,H,P,k){let G=!1;if(a){let q=v(P,H,O);o!==q&&(o=q,p(o.object)),G=f(T,P,H,k),G&&y(T,P,H,k)}else{let q=O.wireframe===!0;(o.geometry!==P.id||o.program!==H.id||o.wireframe!==q)&&(o.geometry=P.id,o.program=H.id,o.wireframe=q,G=!0)}k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(G||l)&&(l=!1,_(T,O,H,P),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function h(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function p(T){return i.isWebGL2?n.bindVertexArray(T):s.bindVertexArrayOES(T)}function g(T){return i.isWebGL2?n.deleteVertexArray(T):s.deleteVertexArrayOES(T)}function v(T,O,H){let P=H.wireframe===!0,k=r[T.id];k===void 0&&(k={},r[T.id]=k);let G=k[O.id];G===void 0&&(G={},k[O.id]=G);let q=G[P];return q===void 0&&(q=d(h()),G[P]=q),q}function d(T){let O=[],H=[],P=[];for(let k=0;k<U;k++)O[k]=0,H[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:P,object:T,attributes:{},index:null}}function f(T,O,H,P){let k=o.attributes,G=O.attributes,q=0,V=H.getAttributes();for(let K in V)if(V[K].location>=0){let W=k[K],ee=G[K];if(ee===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(ee=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(ee=T.instanceColor)),W===void 0||W.attribute!==ee||ee&&W.data!==ee.data)return!0;q++}return o.attributesNum!==q||o.index!==P}function y(T,O,H,P){let k={},G=O.attributes,q=0,V=H.getAttributes();for(let K in V)if(V[K].location>=0){let W=G[K];W===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(W=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(W=T.instanceColor));let ee={};ee.attribute=W,W&&W.data&&(ee.data=W.data),k[K]=ee,q++}o.attributes=k,o.attributesNum=q,o.index=P}function m(){let T=o.newAttributes;for(let O=0,H=T.length;O<H;O++)T[O]=0}function x(T){w(T,0)}function w(T,O){let H=o.newAttributes,P=o.enabledAttributes,k=o.attributeDivisors;H[T]=1,P[T]===0&&(n.enableVertexAttribArray(T),P[T]=1),k[T]!==O&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](T,O),k[T]=O)}function M(){let T=o.newAttributes,O=o.enabledAttributes;for(let H=0,P=O.length;H<P;H++)O[H]!==T[H]&&(n.disableVertexAttribArray(H),O[H]=0)}function $(T,O,H,P,k,G,q){q===!0?n.vertexAttribIPointer(T,O,H,k,G):n.vertexAttribPointer(T,O,H,P,k,G)}function _(T,O,H,P){if(i.isWebGL2===!1&&(T.isInstancedMesh||P.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let k=P.attributes,G=H.getAttributes(),q=O.defaultAttributeValues;for(let V in G){let K=G[V];if(K.location>=0){let Z=k[V];if(Z===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor)),Z!==void 0){let W=Z.normalized,ee=Z.itemSize,ae=t.get(Z);if(ae===void 0)continue;let J=ae.buffer,Ue=ae.type,le=ae.bytesPerElement,Q=i.isWebGL2===!0&&(Ue===n.INT||Ue===n.UNSIGNED_INT||Z.gpuType===gu);if(Z.isInterleavedBufferAttribute){let se=Z.data,z=se.stride,Ie=Z.offset;if(se.isInstancedInterleavedBuffer){for(let fe=0;fe<K.locationSize;fe++)w(K.location+fe,se.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let fe=0;fe<K.locationSize;fe++)x(K.location+fe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let fe=0;fe<K.locationSize;fe++)$(K.location+fe,ee/K.locationSize,Ue,W,z*le,(Ie+ee/K.locationSize*fe)*le,Q)}else{if(Z.isInstancedBufferAttribute){for(let se=0;se<K.locationSize;se++)w(K.location+se,Z.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let se=0;se<K.locationSize;se++)x(K.location+se);n.bindBuffer(n.ARRAY_BUFFER,J);for(let se=0;se<K.locationSize;se++)$(K.location+se,ee/K.locationSize,Ue,W,ee*le,ee/K.locationSize*se*le,Q)}}else if(q!==void 0){let W=q[V];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(K.location,W);break;case 3:n.vertexAttrib3fv(K.location,W);break;case 4:n.vertexAttrib4fv(K.location,W);break;default:n.vertexAttrib1fv(K.location,W)}}}}M()}function I(){N();for(let T in r){let O=r[T];for(let H in O){let P=O[H];for(let k in P)g(P[k].object),delete P[k];delete O[H]}delete r[T]}}function R(T){if(r[T.id]===void 0)return;let O=r[T.id];for(let H in O){let P=O[H];for(let k in P)g(P[k].object),delete P[k];delete O[H]}delete r[T.id]}function b(T){for(let O in r){let H=r[O];if(H[T.id]===void 0)continue;let P=H[T.id];for(let k in P)g(P[k].object),delete P[k];delete H[T.id]}}function N(){A(),l=!0,o!==c&&(o=c,p(o.object))}function A(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:N,resetDefaultState:A,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:b,initAttributes:m,enableAttribute:x,disableUnusedAttributes:M}}function qg(n,e,t,i){let U=i.isWebGL2,s;function a(l){s=l}function r(l,u){n.drawArrays(s,l,u),t.update(u,s,1)}function c(l,u,h){if(h===0)return;let p,g;if(U)p=n,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](s,l,u,h),t.update(u,s,h)}function o(l,u,h){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h;g++)this.render(l[g],u[g]);else{p.multiDrawArraysWEBGL(s,l,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v];t.update(g,s,1)}}this.setMode=a,this.render=r,this.renderInstances=c,this.renderMultiDraw=o}function kg(n,e,t){let i;function U(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let $=e.get("EXT_texture_filter_anisotropic");i=n.getParameter($.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s($){if($==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";$="mediump"}return $==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",r=t.precision!==void 0?t.precision:"highp",c=s(r);c!==r&&(console.warn("THREE.WebGLRenderer:",r,"not supported, using",c,"instead."),r=c);let o=a||e.has("WEBGL_draw_buffers"),l=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),d=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),f=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),m=h>0,x=a||e.has("OES_texture_float"),w=m&&x,M=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:o,getMaxAnisotropy:U,getMaxPrecision:s,precision:r,logarithmicDepthBuffer:l,maxTextures:u,maxVertexTextures:h,maxTextureSize:p,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:d,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:m,floatFragmentTextures:x,floatVertexTextures:w,maxSamples:M}}function Ng(n){let e=this,t=null,i=0,U=!1,s=!1,a=new ii,r=new Ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||i!==0||U;return U=h,i=u.length,p},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=l(u,h,0)},this.setState=function(u,h,p){let g=u.clippingPlanes,v=u.clipIntersection,d=u.clipShadows,f=n.get(u);if(!U||g===null||g.length===0||s&&!d)s?l(null):o();else{let y=s?0:i,m=y*4,x=f.clippingState||null;c.value=x,x=l(g,h,m,p);for(let w=0;w!==m;++w)x[w]=t[w];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(u,h,p,g){let v=u!==null?u.length:0,d=null;if(v!==0){if(d=c.value,g!==!0||d===null){let f=p+v*4,y=h.matrixWorldInverse;r.getNormalMatrix(y),(d===null||d.length<f)&&(d=new Float32Array(f));for(let m=0,x=p;m!==v;++m,x+=4)a.copy(u[m]).applyMatrix4(y,r),a.normal.toArray(d,x),d[x+3]=a.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}function Ag(n){let e=new WeakMap;function t(a,r){return r===Qa?a.mapping=RU:r===ja&&(a.mapping=IU),a}function i(a){if(a&&a.isTexture){let r=a.mapping;if(r===Qa||r===ja)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let o=new ro(c.height/2);return o.fromEquirectangularTexture(n,a),e.set(a,o),a.addEventListener("dispose",U),t(o.texture,a.mapping)}else return null}}return a}function U(a){let r=a.target;r.removeEventListener("dispose",U);let c=e.get(r);c!==void 0&&(e.delete(r),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function Hg(n){let e=[],t=[],i=[],U=n,s=n-gU+1+Jl.length;for(let a=0;a<s;a++){let r=Math.pow(2,U);t.push(r);let c=1/r;a>n-gU?c=Jl[a-n+gU-1]:a===0&&(c=0),i.push(c);let o=1/(r-2),l=-o,u=1+o,h=[l,l,u,l,u,u,l,l,u,u,l,u],p=6,g=6,v=3,d=2,f=1,y=new Float32Array(v*g*p),m=new Float32Array(d*g*p),x=new Float32Array(f*g*p);for(let M=0;M<p;M++){let $=M%3*2/3-1,_=M>2?0:-1,I=[$,_,0,$+2/3,_,0,$+2/3,_+1,0,$,_,0,$+2/3,_+1,0,$,_+1,0];y.set(I,v*g*M),m.set(h,d*g*M);let R=[M,M,M,M,M,M];x.set(R,f*g*M)}let w=new pt;w.setAttribute("position",new yt(y,v)),w.setAttribute("uv",new yt(m,d)),w.setAttribute("faceIndex",new yt(x,f)),e.push(w),U>gU&&U--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ql(n,e,t){let i=new Nn(n,e,t);return i.texture.mapping=yr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bs(n,e,t,i,U){n.viewport.set(e,t,i,U),n.scissor.set(e,t,i,U)}function Gg(n,e,t){let i=new Float32Array(ki),U=new D(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:U}},vertexShader:No(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:on,depthTest:!1,depthWrite:!1})}function jl(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:No(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:on,depthTest:!1,depthWrite:!1})}function Xl(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:No(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:on,depthTest:!1,depthWrite:!1})}function No(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function zg(n){let e=new WeakMap,t=null;function i(r){if(r&&r.isTexture){let c=r.mapping,o=c===Qa||c===ja,l=c===RU||c===IU;if(o||l)if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let u=e.get(r);return t===null&&(t=new mr(n)),u=o?t.fromEquirectangular(r,u):t.fromCubemap(r,u),e.set(r,u),u.texture}else{if(e.has(r))return e.get(r).texture;{let u=r.image;if(o&&u&&u.height>0||l&&u&&U(u)){t===null&&(t=new mr(n));let h=o?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,h),r.addEventListener("dispose",s),h.texture}else return null}}}return r}function U(r){let c=0,o=6;for(let l=0;l<o;l++)r[l]!==void 0&&c++;return c===o}function s(r){let c=r.target;c.removeEventListener("dispose",s);let o=e.get(c);o!==void 0&&(e.delete(c),o.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Vg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let U;switch(i){case"WEBGL_depth_texture":U=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":U=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":U=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":U=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:U=n.getExtension(i)}return e[i]=U,U}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let U=t(i);return U===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),U}}}function Pg(n,e,t,i){let U={},s=new WeakMap;function a(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);for(let g in h.morphAttributes){let v=h.morphAttributes[g];for(let d=0,f=v.length;d<f;d++)e.remove(v[d])}h.removeEventListener("dispose",a),delete U[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function r(u,h){return U[h.id]===!0||(h.addEventListener("dispose",a),U[h.id]=!0,t.memory.geometries++),h}function c(u){let h=u.attributes;for(let g in h)e.update(h[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let d=0,f=v.length;d<f;d++)e.update(v[d],n.ARRAY_BUFFER)}}function o(u){let h=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let y=p.array;v=p.version;for(let m=0,x=y.length;m<x;m+=3){let w=y[m+0],M=y[m+1],$=y[m+2];h.push(w,M,M,$,$,w)}}else if(g!==void 0){let y=g.array;v=g.version;for(let m=0,x=y.length/3-1;m<x;m+=3){let w=m+0,M=m+1,$=m+2;h.push(w,M,M,$,$,w)}}else return;let d=new(Eu(h)?FU:TU)(h,1);d.version=v;let f=s.get(u);f&&e.remove(f),s.set(u,d)}function l(u){let h=s.get(u);if(h){let p=u.index;p!==null&&h.version<p.version&&o(u)}else o(u);return s.get(u)}return{get:r,update:c,getWireframeAttribute:l}}function Lg(n,e,t,i){let U=i.isWebGL2,s;function a(p){s=p}let r,c;function o(p){r=p.type,c=p.bytesPerElement}function l(p,g){n.drawElements(s,g,r,p*c),t.update(g,s,1)}function u(p,g,v){if(v===0)return;let d,f;if(U)d=n,f="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[f](s,g,r,p*c,v),t.update(g,s,v)}function h(p,g,v){if(v===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<v;f++)this.render(p[f]/c,g[f]);else{d.multiDrawElementsWEBGL(s,g,0,r,p,0,v);let f=0;for(let y=0;y<v;y++)f+=g[y];t.update(f,s,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function Zg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,r){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=r*(s/3);break;case n.LINES:t.lines+=r*(s/2);break;case n.LINE_STRIP:t.lines+=r*(s-1);break;case n.LINE_LOOP:t.lines+=r*s;break;case n.POINTS:t.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function U(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:U,update:i}}function Cg(n,e){return n[0]-e[0]}function Dg(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Kg(n,e,t){let i={},U=new Float32Array(8),s=new WeakMap,a=new De,r=[];for(let o=0;o<8;o++)r[o]=[o,0];function c(o,l,u){let h=o.morphTargetInfluences;if(e.isWebGL2===!0){let p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=p!==void 0?p.length:0,v=s.get(l);if(v===void 0||v.count!==g){let T=function(){N.dispose(),s.delete(l),l.removeEventListener("dispose",T)};v!==void 0&&v.texture.dispose();let y=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,w=l.morphAttributes.position||[],M=l.morphAttributes.normal||[],$=l.morphAttributes.color||[],_=0;y===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let I=l.attributes.position.count*_,R=1;I>e.maxTextureSize&&(R=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let b=new Float32Array(I*R*4*g),N=new ur(b,I,R,g);N.type=di,N.needsUpdate=!0;let A=_*4;for(let O=0;O<g;O++){let H=w[O],P=M[O],k=$[O],G=I*R*4*O;for(let q=0;q<H.count;q++){let V=q*A;y===!0&&(a.fromBufferAttribute(H,q),b[G+V+0]=a.x,b[G+V+1]=a.y,b[G+V+2]=a.z,b[G+V+3]=0),m===!0&&(a.fromBufferAttribute(P,q),b[G+V+4]=a.x,b[G+V+5]=a.y,b[G+V+6]=a.z,b[G+V+7]=0),x===!0&&(a.fromBufferAttribute(k,q),b[G+V+8]=a.x,b[G+V+9]=a.y,b[G+V+10]=a.z,b[G+V+11]=k.itemSize===4?a.w:1)}}v={count:g,texture:N,size:new We(I,R)},s.set(l,v),l.addEventListener("dispose",T)}let d=0;for(let y=0;y<h.length;y++)d+=h[y];let f=l.morphTargetsRelative?1:1-d;u.getUniforms().setValue(n,"morphTargetBaseInfluence",f),u.getUniforms().setValue(n,"morphTargetInfluences",h),u.getUniforms().setValue(n,"morphTargetsTexture",v.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let p=h===void 0?0:h.length,g=i[l.id];if(g===void 0||g.length!==p){g=[];for(let m=0;m<p;m++)g[m]=[m,0];i[l.id]=g}for(let m=0;m<p;m++){let x=g[m];x[0]=m,x[1]=h[m]}g.sort(Dg);for(let m=0;m<8;m++)m<p&&g[m][1]?(r[m][0]=g[m][0],r[m][1]=g[m][1]):(r[m][0]=Number.MAX_SAFE_INTEGER,r[m][1]=0);r.sort(Cg);let v=l.morphAttributes.position,d=l.morphAttributes.normal,f=0;for(let m=0;m<8;m++){let x=r[m],w=x[0],M=x[1];w!==Number.MAX_SAFE_INTEGER&&M?(v&&l.getAttribute("morphTarget"+m)!==v[w]&&l.setAttribute("morphTarget"+m,v[w]),d&&l.getAttribute("morphNormal"+m)!==d[w]&&l.setAttribute("morphNormal"+m,d[w]),U[m]=M,f+=M):(v&&l.hasAttribute("morphTarget"+m)===!0&&l.deleteAttribute("morphTarget"+m),d&&l.hasAttribute("morphNormal"+m)===!0&&l.deleteAttribute("morphNormal"+m),U[m]=0)}let y=l.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",U)}}return{update:c}}function Jg(n,e,t,i){let U=new WeakMap;function s(c){let o=i.render.frame,l=c.geometry,u=e.get(c,l);if(U.get(u)!==o&&(e.update(u),U.set(u,o)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),U.get(c)!==o&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),U.set(c,o))),c.isSkinnedMesh){let h=c.skeleton;U.get(h)!==o&&(h.update(),U.set(h,o))}return u}function a(){U=new WeakMap}function r(c){let o=c.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:s,dispose:a}}function kU(n,e,t){let i=n[0];if(i<=0||i>0)return n;let U=e*t,s=Bl[U];if(s===void 0&&(s=new Float32Array(U),Bl[U]=s),e!==0){i.toArray(s,0);for(let a=1,r=0;a!==e;++a)r+=t,n[a].toArray(s,r)}return s}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Mr(n,e){let t=eu[e];t===void 0&&(t=new Int32Array(e),eu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Yg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Wg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),qt(t,e)}}function Qg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),qt(t,e)}}function jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),qt(t,e)}}function Xg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Ot(t,i))return;iu.set(i),n.uniformMatrix2fv(this.addr,!1,iu),qt(t,i)}}function Bg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Ot(t,i))return;nu.set(i),n.uniformMatrix3fv(this.addr,!1,nu),qt(t,i)}}function ev(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Ot(t,i))return;tu.set(i),n.uniformMatrix4fv(this.addr,!1,tu),qt(t,i)}}function tv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),qt(t,e)}}function iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),qt(t,e)}}function Uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),qt(t,e)}}function sv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),qt(t,e)}}function av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),qt(t,e)}}function ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),qt(t,e)}}function cv(n,e,t){let i=this.cache,U=t.allocateTextureUnit();i[0]!==U&&(n.uniform1i(this.addr,U),i[0]=U);let s=this.type===n.SAMPLER_2D_SHADOW?_u:bu;t.setTexture2D(e||s,U)}function lv(n,e,t){let i=this.cache,U=t.allocateTextureUnit();i[0]!==U&&(n.uniform1i(this.addr,U),i[0]=U),t.setTexture3D(e||qu,U)}function uv(n,e,t){let i=this.cache,U=t.allocateTextureUnit();i[0]!==U&&(n.uniform1i(this.addr,U),i[0]=U),t.setTextureCube(e||ku,U)}function hv(n,e,t){let i=this.cache,U=t.allocateTextureUnit();i[0]!==U&&(n.uniform1i(this.addr,U),i[0]=U),t.setTexture2DArray(e||Ou,U)}function fv(n){switch(n){case 5126:return Yg;case 35664:return Wg;case 35665:return Qg;case 35666:return jg;case 35674:return Xg;case 35675:return Bg;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return Uv;case 5125:return sv;case 36294:return rv;case 36295:return av;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return hv}}function dv(n,e){n.uniform1fv(this.addr,e)}function pv(n,e){let t=kU(e,this.size,2);n.uniform2fv(this.addr,t)}function mv(n,e){let t=kU(e,this.size,3);n.uniform3fv(this.addr,t)}function gv(n,e){let t=kU(e,this.size,4);n.uniform4fv(this.addr,t)}function vv(n,e){let t=kU(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function yv(n,e){let t=kU(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function xv(n,e){let t=kU(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Mv(n,e){n.uniform1iv(this.addr,e)}function wv(n,e){n.uniform2iv(this.addr,e)}function Rv(n,e){n.uniform3iv(this.addr,e)}function Iv(n,e){n.uniform4iv(this.addr,e)}function $v(n,e){n.uniform1uiv(this.addr,e)}function Ev(n,e){n.uniform2uiv(this.addr,e)}function Sv(n,e){n.uniform3uiv(this.addr,e)}function Tv(n,e){n.uniform4uiv(this.addr,e)}function Fv(n,e,t){let i=this.cache,U=e.length,s=Mr(t,U);Ot(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));for(let a=0;a!==U;++a)t.setTexture2D(e[a]||bu,s[a])}function bv(n,e,t){let i=this.cache,U=e.length,s=Mr(t,U);Ot(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));for(let a=0;a!==U;++a)t.setTexture3D(e[a]||qu,s[a])}function _v(n,e,t){let i=this.cache,U=e.length,s=Mr(t,U);Ot(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));for(let a=0;a!==U;++a)t.setTextureCube(e[a]||ku,s[a])}function Ov(n,e,t){let i=this.cache,U=e.length,s=Mr(t,U);Ot(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));for(let a=0;a!==U;++a)t.setTexture2DArray(e[a]||Ou,s[a])}function qv(n){switch(n){case 5126:return dv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return vv;case 35675:return yv;case 35676:return xv;case 5124:case 35670:return Mv;case 35667:case 35671:return wv;case 35668:case 35672:return Rv;case 35669:case 35673:return Iv;case 5125:return $v;case 36294:return Ev;case 36295:return Sv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return Ov}}function Uu(n,e){n.seq.push(e),n.map[e.id]=e}function kv(n,e,t){let i=n.name,U=i.length;for(Ka.lastIndex=0;;){let s=Ka.exec(i),a=Ka.lastIndex,r=s[1],c=s[2]==="]",o=s[3];if(c&&(r=r|0),o===void 0||o==="["&&a+2===U){Uu(t,o===void 0?new oo(r,n,e):new co(r,n,e));break}else{let u=t.map[r];u===void 0&&(u=new lo(r),Uu(t,u)),t=u}}}function su(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function Hv(n,e){let t=n.split(`
`),i=[],U=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=U;a<s;a++){let r=a+1;i.push(`${r===e?">":" "} ${r}: ${t[a]}`)}return i.join(`
`)}function Gv(n){let e=st.getPrimaries(st.workingColorSpace),t=st.getPrimaries(n),i;switch(e===t?i="":e===rr&&t===sr?i="LinearDisplayP3ToLinearSRGB":e===sr&&t===rr&&(i="LinearSRGBToLinearDisplayP3"),n){case kn:case xr:return[i,"LinearTransferOETF"];case Vt:case ko:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function ru(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),U=n.getShaderInfoLog(e).trim();if(i&&U==="")return"";let s=/ERROR: 0:(\d+)/.exec(U);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+U+`

`+Hv(n.getShaderSource(e),a)}else return U}function zv(n,e){let t=Gv(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Vv(n,e){let t;switch(e){case im:t="Linear";break;case Um:t="Reinhard";break;case sm:t="OptimizedCineon";break;case rm:t="ACESFilmic";break;case om:t="AgX";break;case am:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Pv(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(vU).join(`
`)}function Lv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(vU).join(`
`)}function Zv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let U=0;U<i;U++){let s=n.getActiveAttrib(e,U),a=s.name,r=1;s.type===n.FLOAT_MAT2&&(r=2),s.type===n.FLOAT_MAT3&&(r=3),s.type===n.FLOAT_MAT4&&(r=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:r}}return t}function vU(n){return n!==""}function au(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ou(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function uo(n){return n.replace(Dv,Jv)}function Jv(n,e){let t=Ve[e];if(t===void 0){let i=Kv.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return uo(t)}function cu(n){return n.replace(Yv,Wv)}function Wv(n,e,t,i){let U="";for(let s=parseInt(e);s<parseInt(t);s++)U+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return U}function lu(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Qv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===du?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ap?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function jv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case RU:case IU:e="ENVMAP_TYPE_CUBE";break;case yr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xv(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===IU&&(e="ENVMAP_MODE_REFRACTION"),e}function Bv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case pu:e="ENVMAP_BLENDING_MULTIPLY";break;case tm:e="ENVMAP_BLENDING_MIX";break;case nm:e="ENVMAP_BLENDING_ADD";break}return e}function ey(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ty(n,e,t,i){let U=n.getContext(),s=t.defines,a=t.vertexShader,r=t.fragmentShader,c=Qv(t),o=jv(t),l=Xv(t),u=Bv(t),h=ey(t),p=t.isWebGL2?"":Pv(t),g=Lv(t),v=Zv(s),d=U.createProgram(),f,y,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(vU).join(`
`),f.length>0&&(f+=`
`),y=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(vU).join(`
`),y.length>0&&(y+=`
`)):(f=[lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vU).join(`
`),y=[p,lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?Ve.tonemapping_pars_fragment:"",t.toneMapping!==pi?Vv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,zv("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vU).join(`
`)),a=uo(a),a=au(a,t),a=ou(a,t),r=uo(r),r=au(r,t),r=ou(r,t),a=cu(a),r=cu(r),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let x=m+f+a,w=m+y+r,M=su(U,U.VERTEX_SHADER,x),$=su(U,U.FRAGMENT_SHADER,w);U.attachShader(d,M),U.attachShader(d,$),t.index0AttributeName!==void 0?U.bindAttribLocation(d,0,t.index0AttributeName):t.morphTargets===!0&&U.bindAttribLocation(d,0,"position"),U.linkProgram(d);function _(N){if(n.debug.checkShaderErrors){let A=U.getProgramInfoLog(d).trim(),T=U.getShaderInfoLog(M).trim(),O=U.getShaderInfoLog($).trim(),H=!0,P=!0;if(U.getProgramParameter(d,U.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(U,d,M,$);else{let k=ru(U,M,"vertex"),G=ru(U,$,"fragment");console.error("THREE.WebGLProgram: Shader Error "+U.getError()+" - VALIDATE_STATUS "+U.getProgramParameter(d,U.VALIDATE_STATUS)+`

Program Info Log: `+A+`
`+k+`
`+G)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(T===""||O==="")&&(P=!1);P&&(N.diagnostics={runnable:H,programLog:A,vertexShader:{log:T,prefix:f},fragmentShader:{log:O,prefix:y}})}U.deleteShader(M),U.deleteShader($),I=new MU(U,d),R=Cv(U,d)}let I;this.getUniforms=function(){return I===void 0&&_(this),I};let R;this.getAttributes=function(){return R===void 0&&_(this),R};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=U.getProgramParameter(d,Nv)),b},this.destroy=function(){i.releaseStatesOfProgram(this),U.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Av++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=$,this}function iy(n,e,t,i,U,s,a){let r=new hr,c=new ho,o=[],l=U.isWebGL2,u=U.logarithmicDepthBuffer,h=U.vertexTextures,p=U.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(I){return I===0?"uv":`uv${I}`}function d(I,R,b,N,A){let T=N.fog,O=A.geometry,H=I.isMeshStandardMaterial?N.environment:null,P=(I.isMeshStandardMaterial?t:e).get(I.envMap||H),k=P&&P.mapping===yr?P.image.height:null,G=g[I.type];I.precision!==null&&(p=U.getMaxPrecision(I.precision),p!==I.precision&&console.warn("THREE.WebGLProgram.getParameters:",I.precision,"not supported, using",p,"instead."));let q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,V=q!==void 0?q.length:0,K=0;O.morphAttributes.position!==void 0&&(K=1),O.morphAttributes.normal!==void 0&&(K=2),O.morphAttributes.color!==void 0&&(K=3);let Z,W,ee,ae;if(G){let Yt=Pn[G];Z=Yt.vertexShader,W=Yt.fragmentShader}else Z=I.vertexShader,W=I.fragmentShader,c.update(I),ee=c.getVertexShaderID(I),ae=c.getFragmentShaderID(I);let J=n.getRenderTarget(),Ue=A.isInstancedMesh===!0,le=A.isBatchedMesh===!0,Q=!!I.map,se=!!I.matcap,z=!!P,Ie=!!I.aoMap,fe=!!I.lightMap,ye=!!I.bumpMap,ge=!!I.normalMap,Je=!!I.displacementMap,Ee=!!I.emissiveMap,S=!!I.metalnessMap,E=!!I.roughnessMap,C=I.anisotropy>0,ne=I.clearcoat>0,te=I.iridescence>0,ie=I.sheen>0,ve=I.transmission>0,ce=C&&!!I.anisotropyMap,me=ne&&!!I.clearcoatMap,Te=ne&&!!I.clearcoatNormalMap,Ne=ne&&!!I.clearcoatRoughnessMap,re=te&&!!I.iridescenceMap,Ut=te&&!!I.iridescenceThicknessMap,Ye=ie&&!!I.sheenColorMap,Ae=ie&&!!I.sheenRoughnessMap,be=!!I.specularMap,Re=!!I.specularColorMap,ze=!!I.specularIntensityMap,nt=ve&&!!I.transmissionMap,It=ve&&!!I.thicknessMap,Le=!!I.gradientMap,ue=!!I.alphaMap,L=I.alphaTest>0,de=!!I.alphaHash,pe=!!I.extensions,qe=!!O.attributes.uv1,_e=!!O.attributes.uv2,ct=!!O.attributes.uv3,lt=pi;return I.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(lt=n.toneMapping),{isWebGL2:l,shaderID:G,shaderType:I.type,shaderName:I.name,vertexShader:Z,fragmentShader:W,defines:I.defines,customVertexShaderID:ee,customFragmentShaderID:ae,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:p,batching:le,instancing:Ue,instancingColor:Ue&&A.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:kn,map:Q,matcap:se,envMap:z,envMapMode:z&&P.mapping,envMapCubeUVHeight:k,aoMap:Ie,lightMap:fe,bumpMap:ye,normalMap:ge,displacementMap:h&&Je,emissiveMap:Ee,normalMapObjectSpace:ge&&I.normalMapType===Mm,normalMapTangentSpace:ge&&I.normalMapType===xm,metalnessMap:S,roughnessMap:E,anisotropy:C,anisotropyMap:ce,clearcoat:ne,clearcoatMap:me,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ne,iridescence:te,iridescenceMap:re,iridescenceThicknessMap:Ut,sheen:ie,sheenColorMap:Ye,sheenRoughnessMap:Ae,specularMap:be,specularColorMap:Re,specularIntensityMap:ze,transmission:ve,transmissionMap:nt,thicknessMap:It,gradientMap:Le,opaque:I.transparent===!1&&I.blending===yU,alphaMap:ue,alphaTest:L,alphaHash:de,combine:I.combine,mapUv:Q&&v(I.map.channel),aoMapUv:Ie&&v(I.aoMap.channel),lightMapUv:fe&&v(I.lightMap.channel),bumpMapUv:ye&&v(I.bumpMap.channel),normalMapUv:ge&&v(I.normalMap.channel),displacementMapUv:Je&&v(I.displacementMap.channel),emissiveMapUv:Ee&&v(I.emissiveMap.channel),metalnessMapUv:S&&v(I.metalnessMap.channel),roughnessMapUv:E&&v(I.roughnessMap.channel),anisotropyMapUv:ce&&v(I.anisotropyMap.channel),clearcoatMapUv:me&&v(I.clearcoatMap.channel),clearcoatNormalMapUv:Te&&v(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&v(I.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&v(I.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&v(I.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&v(I.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(I.sheenRoughnessMap.channel),specularMapUv:be&&v(I.specularMap.channel),specularColorMapUv:Re&&v(I.specularColorMap.channel),specularIntensityMapUv:ze&&v(I.specularIntensityMap.channel),transmissionMapUv:nt&&v(I.transmissionMap.channel),thicknessMapUv:It&&v(I.thicknessMap.channel),alphaMapUv:ue&&v(I.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ge||C),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:qe,vertexUv2s:_e,vertexUv3s:ct,pointsUvs:A.isPoints===!0&&!!O.attributes.uv&&(Q||ue),fog:!!T,useFog:I.fog===!0,fogExp2:T&&T.isFogExp2,flatShading:I.flatShading===!0,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:A.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:K,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:I.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Q&&I.map.isVideoTexture===!0&&st.getTransfer(I.map.colorSpace)===dt,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===et,flipSided:I.side===an,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionDerivatives:pe&&I.extensions.derivatives===!0,extensionFragDepth:pe&&I.extensions.fragDepth===!0,extensionDrawBuffers:pe&&I.extensions.drawBuffers===!0,extensionShaderTextureLOD:pe&&I.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pe&&I.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:l||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()}}function f(I){let R=[];if(I.shaderID?R.push(I.shaderID):(R.push(I.customVertexShaderID),R.push(I.customFragmentShaderID)),I.defines!==void 0)for(let b in I.defines)R.push(b),R.push(I.defines[b]);return I.isRawShaderMaterial===!1&&(y(R,I),m(R,I),R.push(n.outputColorSpace)),R.push(I.customProgramCacheKey),R.join()}function y(I,R){I.push(R.precision),I.push(R.outputColorSpace),I.push(R.envMapMode),I.push(R.envMapCubeUVHeight),I.push(R.mapUv),I.push(R.alphaMapUv),I.push(R.lightMapUv),I.push(R.aoMapUv),I.push(R.bumpMapUv),I.push(R.normalMapUv),I.push(R.displacementMapUv),I.push(R.emissiveMapUv),I.push(R.metalnessMapUv),I.push(R.roughnessMapUv),I.push(R.anisotropyMapUv),I.push(R.clearcoatMapUv),I.push(R.clearcoatNormalMapUv),I.push(R.clearcoatRoughnessMapUv),I.push(R.iridescenceMapUv),I.push(R.iridescenceThicknessMapUv),I.push(R.sheenColorMapUv),I.push(R.sheenRoughnessMapUv),I.push(R.specularMapUv),I.push(R.specularColorMapUv),I.push(R.specularIntensityMapUv),I.push(R.transmissionMapUv),I.push(R.thicknessMapUv),I.push(R.combine),I.push(R.fogExp2),I.push(R.sizeAttenuation),I.push(R.morphTargetsCount),I.push(R.morphAttributeCount),I.push(R.numDirLights),I.push(R.numPointLights),I.push(R.numSpotLights),I.push(R.numSpotLightMaps),I.push(R.numHemiLights),I.push(R.numRectAreaLights),I.push(R.numDirLightShadows),I.push(R.numPointLightShadows),I.push(R.numSpotLightShadows),I.push(R.numSpotLightShadowsWithMaps),I.push(R.numLightProbes),I.push(R.shadowMapType),I.push(R.toneMapping),I.push(R.numClippingPlanes),I.push(R.numClipIntersection),I.push(R.depthPacking)}function m(I,R){r.disableAll(),R.isWebGL2&&r.enable(0),R.supportsVertexTextures&&r.enable(1),R.instancing&&r.enable(2),R.instancingColor&&r.enable(3),R.matcap&&r.enable(4),R.envMap&&r.enable(5),R.normalMapObjectSpace&&r.enable(6),R.normalMapTangentSpace&&r.enable(7),R.clearcoat&&r.enable(8),R.iridescence&&r.enable(9),R.alphaTest&&r.enable(10),R.vertexColors&&r.enable(11),R.vertexAlphas&&r.enable(12),R.vertexUv1s&&r.enable(13),R.vertexUv2s&&r.enable(14),R.vertexUv3s&&r.enable(15),R.vertexTangents&&r.enable(16),R.anisotropy&&r.enable(17),R.alphaHash&&r.enable(18),R.batching&&r.enable(19),I.push(r.mask),r.disableAll(),R.fog&&r.enable(0),R.useFog&&r.enable(1),R.flatShading&&r.enable(2),R.logarithmicDepthBuffer&&r.enable(3),R.skinning&&r.enable(4),R.morphTargets&&r.enable(5),R.morphNormals&&r.enable(6),R.morphColors&&r.enable(7),R.premultipliedAlpha&&r.enable(8),R.shadowMapEnabled&&r.enable(9),R.useLegacyLights&&r.enable(10),R.doubleSided&&r.enable(11),R.flipSided&&r.enable(12),R.useDepthPacking&&r.enable(13),R.dithering&&r.enable(14),R.transmission&&r.enable(15),R.sheen&&r.enable(16),R.opaque&&r.enable(17),R.pointsUvs&&r.enable(18),R.decodeVideoTexture&&r.enable(19),I.push(r.mask)}function x(I){let R=g[I.type],b;if(R){let N=Pn[R];b=Km.clone(N.uniforms)}else b=I.uniforms;return b}function w(I,R){let b;for(let N=0,A=o.length;N<A;N++){let T=o[N];if(T.cacheKey===R){b=T,++b.usedTimes;break}}return b===void 0&&(b=new ty(n,R,I,s),o.push(b)),b}function M(I){if(--I.usedTimes===0){let R=o.indexOf(I);o[R]=o[o.length-1],o.pop(),I.destroy()}}function $(I){c.remove(I)}function _(){c.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:x,acquireProgram:w,releaseProgram:M,releaseShaderCache:$,programs:o,dispose:_}}function Uy(){let n=new WeakMap;function e(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function t(s){n.delete(s)}function i(s,a,r){n.get(s)[a]=r}function U(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:U}}function sy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function uu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hu(){let n=[],e=0,t=[],i=[],U=[];function s(){e=0,t.length=0,i.length=0,U.length=0}function a(u,h,p,g,v,d){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:h,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:d},n[e]=f):(f.id=u.id,f.object=u,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=d),e++,f}function r(u,h,p,g,v,d){let f=a(u,h,p,g,v,d);p.transmission>0?i.push(f):p.transparent===!0?U.push(f):t.push(f)}function c(u,h,p,g,v,d){let f=a(u,h,p,g,v,d);p.transmission>0?i.unshift(f):p.transparent===!0?U.unshift(f):t.unshift(f)}function o(u,h){t.length>1&&t.sort(u||sy),i.length>1&&i.sort(h||uu),U.length>1&&U.sort(h||uu)}function l(){for(let u=e,h=n.length;u<h;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:U,init:s,push:r,unshift:c,finish:l,sort:o}}function ry(){let n=new WeakMap;function e(i,U){let s=n.get(i),a;return s===void 0?(a=new hu,n.set(i,[a])):U>=s.length?(a=new hu,s.push(a)):a=s[U],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ay(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new tt};break;case"SpotLight":t={position:new D,direction:new D,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function oy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function ly(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function uy(n,e){let t=new ay,i=oy(),U={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)U.probe.push(new D);let s=new D,a=new Rt,r=new Rt;function c(l,u){let h=0,p=0,g=0;for(let N=0;N<9;N++)U.probe[N].set(0,0,0);let v=0,d=0,f=0,y=0,m=0,x=0,w=0,M=0,$=0,_=0,I=0;l.sort(ly);let R=u===!0?Math.PI:1;for(let N=0,A=l.length;N<A;N++){let T=l[N],O=T.color,H=T.intensity,P=T.distance,k=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=O.r*H*R,p+=O.g*H*R,g+=O.b*H*R;else if(T.isLightProbe){for(let G=0;G<9;G++)U.probe[G].addScaledVector(T.sh.coefficients[G],H);I++}else if(T.isDirectionalLight){let G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity*R),T.castShadow){let q=T.shadow,V=i.get(T);V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,U.directionalShadow[v]=V,U.directionalShadowMap[v]=k,U.directionalShadowMatrix[v]=T.shadow.matrix,x++}U.directional[v]=G,v++}else if(T.isSpotLight){let G=t.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(O).multiplyScalar(H*R),G.distance=P,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,U.spot[f]=G;let q=T.shadow;if(T.map&&(U.spotLightMap[$]=T.map,$++,q.updateMatrices(T),T.castShadow&&_++),U.spotLightMatrix[f]=q.matrix,T.castShadow){let V=i.get(T);V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,U.spotShadow[f]=V,U.spotShadowMap[f]=k,M++}f++}else if(T.isRectAreaLight){let G=t.get(T);G.color.copy(O).multiplyScalar(H),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),U.rectArea[y]=G,y++}else if(T.isPointLight){let G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity*R),G.distance=T.distance,G.decay=T.decay,T.castShadow){let q=T.shadow,V=i.get(T);V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,U.pointShadow[d]=V,U.pointShadowMap[d]=k,U.pointShadowMatrix[d]=T.shadow.matrix,w++}U.point[d]=G,d++}else if(T.isHemisphereLight){let G=t.get(T);G.skyColor.copy(T.color).multiplyScalar(H*R),G.groundColor.copy(T.groundColor).multiplyScalar(H*R),U.hemi[m]=G,m++}}y>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(U.rectAreaLTC1=he.LTC_FLOAT_1,U.rectAreaLTC2=he.LTC_FLOAT_2):(U.rectAreaLTC1=he.LTC_HALF_1,U.rectAreaLTC2=he.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(U.rectAreaLTC1=he.LTC_FLOAT_1,U.rectAreaLTC2=he.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(U.rectAreaLTC1=he.LTC_HALF_1,U.rectAreaLTC2=he.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),U.ambient[0]=h,U.ambient[1]=p,U.ambient[2]=g;let b=U.hash;(b.directionalLength!==v||b.pointLength!==d||b.spotLength!==f||b.rectAreaLength!==y||b.hemiLength!==m||b.numDirectionalShadows!==x||b.numPointShadows!==w||b.numSpotShadows!==M||b.numSpotMaps!==$||b.numLightProbes!==I)&&(U.directional.length=v,U.spot.length=f,U.rectArea.length=y,U.point.length=d,U.hemi.length=m,U.directionalShadow.length=x,U.directionalShadowMap.length=x,U.pointShadow.length=w,U.pointShadowMap.length=w,U.spotShadow.length=M,U.spotShadowMap.length=M,U.directionalShadowMatrix.length=x,U.pointShadowMatrix.length=w,U.spotLightMatrix.length=M+$-_,U.spotLightMap.length=$,U.numSpotLightShadowsWithMaps=_,U.numLightProbes=I,b.directionalLength=v,b.pointLength=d,b.spotLength=f,b.rectAreaLength=y,b.hemiLength=m,b.numDirectionalShadows=x,b.numPointShadows=w,b.numSpotShadows=M,b.numSpotMaps=$,b.numLightProbes=I,U.version=cy++)}function o(l,u){let h=0,p=0,g=0,v=0,d=0,f=u.matrixWorldInverse;for(let y=0,m=l.length;y<m;y++){let x=l[y];if(x.isDirectionalLight){let w=U.directional[h];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),h++}else if(x.isSpotLight){let w=U.spot[g];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),g++}else if(x.isRectAreaLight){let w=U.rectArea[v];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(f),r.identity(),a.copy(x.matrixWorld),a.premultiply(f),r.extractRotation(a),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),v++}else if(x.isPointLight){let w=U.point[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(f),p++}else if(x.isHemisphereLight){let w=U.hemi[d];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(f),d++}}}return{setup:c,setupView:o,state:U}}function fu(n,e){let t=new uy(n,e),i=[],U=[];function s(){i.length=0,U.length=0}function a(u){i.push(u)}function r(u){U.push(u)}function c(u){t.setup(i,u)}function o(u){t.setupView(i,u)}return{init:s,state:{lightsArray:i,shadowsArray:U,lights:t},setupLights:c,setupLightsView:o,pushLight:a,pushShadow:r}}function hy(n,e){let t=new WeakMap;function i(s,a=0){let r=t.get(s),c;return r===void 0?(c=new fu(n,e),t.set(s,[c])):a>=r.length?(c=new fu(n,e),r.push(c)):c=r[a],c}function U(){t=new WeakMap}return{get:i,dispose:U}}function my(n,e,t){let i=new pr,U=new We,s=new We,a=new De,r=new po({depthPacking:ym}),c=new mo,o={},l=t.maxTextureSize,u={[gi]:an,[an]:gi,[et]:et},h=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:fy,fragmentShader:py}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Me(g,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let f=this.type;this.render=function(M,$,_){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;let I=n.getRenderTarget(),R=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),N=n.state;N.setBlending(on),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let A=f!==ni&&this.type===ni,T=f===ni&&this.type!==ni;for(let O=0,H=M.length;O<H;O++){let P=M[O],k=P.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;U.copy(k.mapSize);let G=k.getFrameExtents();if(U.multiply(G),s.copy(k.mapSize),(U.x>l||U.y>l)&&(U.x>l&&(s.x=Math.floor(l/G.x),U.x=s.x*G.x,k.mapSize.x=s.x),U.y>l&&(s.y=Math.floor(l/G.y),U.y=s.y*G.y,k.mapSize.y=s.y)),k.map===null||A===!0||T===!0){let V=this.type!==ni?{minFilter:Bt,magFilter:Bt}:{};k.map!==null&&k.map.dispose(),k.map=new Nn(U.x,U.y,V),k.map.texture.name=P.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let q=k.getViewportCount();for(let V=0;V<q;V++){let K=k.getViewport(V);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),N.viewport(a),k.updateMatrices(P,V),i=k.getFrustum(),x($,_,k.camera,P,this.type)}k.isPointLightShadow!==!0&&this.type===ni&&y(k,_),k.needsUpdate=!1}f=this.type,d.needsUpdate=!1,n.setRenderTarget(I,R,b)};function y(M,$){let _=e.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Nn(U.x,U.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect($,null,_,h,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect($,null,_,p,v,null)}function m(M,$,_,I){let R=null,b=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(b!==void 0)R=b;else if(R=_.isPointLight===!0?c:r,n.localClippingEnabled&&$.clipShadows===!0&&Array.isArray($.clippingPlanes)&&$.clippingPlanes.length!==0||$.displacementMap&&$.displacementScale!==0||$.alphaMap&&$.alphaTest>0||$.map&&$.alphaTest>0){let N=R.uuid,A=$.uuid,T=o[N];T===void 0&&(T={},o[N]=T);let O=T[A];O===void 0&&(O=R.clone(),T[A]=O,$.addEventListener("dispose",w)),R=O}if(R.visible=$.visible,R.wireframe=$.wireframe,I===ni?R.side=$.shadowSide!==null?$.shadowSide:$.side:R.side=$.shadowSide!==null?$.shadowSide:u[$.side],R.alphaMap=$.alphaMap,R.alphaTest=$.alphaTest,R.map=$.map,R.clipShadows=$.clipShadows,R.clippingPlanes=$.clippingPlanes,R.clipIntersection=$.clipIntersection,R.displacementMap=$.displacementMap,R.displacementScale=$.displacementScale,R.displacementBias=$.displacementBias,R.wireframeLinewidth=$.wireframeLinewidth,R.linewidth=$.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=n.properties.get(R);N.light=_}return R}function x(M,$,_,I,R){if(M.visible===!1)return;if(M.layers.test($.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===ni)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let A=e.update(M),T=M.material;if(Array.isArray(T)){let O=A.groups;for(let H=0,P=O.length;H<P;H++){let k=O[H],G=T[k.materialIndex];if(G&&G.visible){let q=m(M,G,I,R);M.onBeforeShadow(n,M,$,_,A,q,k),n.renderBufferDirect(_,null,A,q,M,k),M.onAfterShadow(n,M,$,_,A,q,k)}}}else if(T.visible){let O=m(M,T,I,R);M.onBeforeShadow(n,M,$,_,A,O,null),n.renderBufferDirect(_,null,A,O,M,null),M.onAfterShadow(n,M,$,_,A,O,null)}}let N=M.children;for(let A=0,T=N.length;A<T;A++)x(N[A],$,_,I,R)}function w(M){M.target.removeEventListener("dispose",w);for(let _ in o){let I=o[_],R=M.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function gy(n,e,t){let i=t.isWebGL2;function U(){let L=!1,de=new De,pe=null,qe=new De(0,0,0,0);return{setMask:function(_e){pe!==_e&&!L&&(n.colorMask(_e,_e,_e,_e),pe=_e)},setLocked:function(_e){L=_e},setClear:function(_e,ct,lt,kt,Yt){Yt===!0&&(_e*=kt,ct*=kt,lt*=kt),de.set(_e,ct,lt,kt),qe.equals(de)===!1&&(n.clearColor(_e,ct,lt,kt),qe.copy(de))},reset:function(){L=!1,pe=null,qe.set(-1,0,0,0)}}}function s(){let L=!1,de=null,pe=null,qe=null;return{setTest:function(_e){_e?le(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(_e){de!==_e&&!L&&(n.depthMask(_e),de=_e)},setFunc:function(_e){if(pe!==_e){switch(_e){case Wp:n.depthFunc(n.NEVER);break;case Oo:n.depthFunc(n.ALWAYS);break;case Qp:n.depthFunc(n.LESS);break;case wU:n.depthFunc(n.LEQUAL);break;case jp:n.depthFunc(n.EQUAL);break;case Xp:n.depthFunc(n.GEQUAL);break;case Bp:n.depthFunc(n.GREATER);break;case em:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=_e}},setLocked:function(_e){L=_e},setClear:function(_e){qe!==_e&&(n.clearDepth(_e),qe=_e)},reset:function(){L=!1,de=null,pe=null,qe=null}}}function a(){let L=!1,de=null,pe=null,qe=null,_e=null,ct=null,lt=null,kt=null,Yt=null;return{setTest:function(ut){L||(ut?le(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(ut){de!==ut&&!L&&(n.stencilMask(ut),de=ut)},setFunc:function(ut,Wt,Vn){(pe!==ut||qe!==Wt||_e!==Vn)&&(n.stencilFunc(ut,Wt,Vn),pe=ut,qe=Wt,_e=Vn)},setOp:function(ut,Wt,Vn){(ct!==ut||lt!==Wt||kt!==Vn)&&(n.stencilOp(ut,Wt,Vn),ct=ut,lt=Wt,kt=Vn)},setLocked:function(ut){L=ut},setClear:function(ut){Yt!==ut&&(n.clearStencil(ut),Yt=ut)},reset:function(){L=!1,de=null,pe=null,qe=null,_e=null,ct=null,lt=null,kt=null,Yt=null}}}let r=new U,c=new s,o=new a,l=new WeakMap,u=new WeakMap,h={},p={},g=new WeakMap,v=[],d=null,f=!1,y=null,m=null,x=null,w=null,M=null,$=null,_=null,I=new tt(0,0,0),R=0,b=!1,N=null,A=null,T=null,O=null,H=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,G=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=G>=1):q.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=G>=2);let V=null,K={},Z=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),ee=new De().fromArray(Z),ae=new De().fromArray(W);function J(L,de,pe,qe){let _e=new Uint8Array(4),ct=n.createTexture();n.bindTexture(L,ct),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<pe;lt++)i&&(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)?n.texImage3D(de,0,n.RGBA,1,1,qe,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(de+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return ct}let Ue={};Ue[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ue[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),c.setClear(1),o.setClear(0),le(n.DEPTH_TEST),c.setFunc(wU),Ee(!1),S(Jc),le(n.CULL_FACE),ge(on);function le(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Q(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function se(L,de){return p[L]!==de?(n.bindFramebuffer(L,de),p[L]=de,i&&(L===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=de),L===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=de)),!0):!1}function z(L,de){let pe=v,qe=!1;if(L)if(pe=g.get(de),pe===void 0&&(pe=[],g.set(de,pe)),L.isWebGLMultipleRenderTargets){let _e=L.texture;if(pe.length!==_e.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,lt=_e.length;ct<lt;ct++)pe[ct]=n.COLOR_ATTACHMENT0+ct;pe.length=_e.length,qe=!0}}else pe[0]!==n.COLOR_ATTACHMENT0&&(pe[0]=n.COLOR_ATTACHMENT0,qe=!0);else pe[0]!==n.BACK&&(pe[0]=n.BACK,qe=!0);qe&&(t.isWebGL2?n.drawBuffers(pe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(pe))}function Ie(L){return d!==L?(n.useProgram(L),d=L,!0):!1}let fe={[Ln]:n.FUNC_ADD,[Hp]:n.FUNC_SUBTRACT,[Gp]:n.FUNC_REVERSE_SUBTRACT};if(i)fe[jc]=n.MIN,fe[XU]=n.MAX;else{let L=e.get("EXT_blend_minmax");L!==null&&(fe[jc]=L.MIN_EXT,fe[XU]=L.MAX_EXT)}let ye={[_t]:n.ZERO,[xt]:n.ONE,[zp]:n.SRC_COLOR,[BU]:n.SRC_ALPHA,[Cp]:n.SRC_ALPHA_SATURATE,[Lp]:n.DST_COLOR,[Vp]:n.DST_ALPHA,[_o]:n.ONE_MINUS_SRC_COLOR,[ot]:n.ONE_MINUS_SRC_ALPHA,[Zp]:n.ONE_MINUS_DST_COLOR,[Pp]:n.ONE_MINUS_DST_ALPHA,[Dp]:n.CONSTANT_COLOR,[Kp]:n.ONE_MINUS_CONSTANT_COLOR,[Jp]:n.CONSTANT_ALPHA,[Yp]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(L,de,pe,qe,_e,ct,lt,kt,Yt,ut){if(L===on){f===!0&&(Q(n.BLEND),f=!1);return}if(f===!1&&(le(n.BLEND),f=!0),L!==bt){if(L!==y||ut!==b){if((m!==Ln||M!==Ln)&&(n.blendEquation(n.FUNC_ADD),m=Ln,M=Ln),ut)switch(L){case yU:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yc:n.blendFunc(n.ONE,n.ONE);break;case Wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case yU:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}x=null,w=null,$=null,_=null,I.set(0,0,0),R=0,y=L,b=ut}return}_e=_e||de,ct=ct||pe,lt=lt||qe,(de!==m||_e!==M)&&(n.blendEquationSeparate(fe[de],fe[_e]),m=de,M=_e),(pe!==x||qe!==w||ct!==$||lt!==_)&&(n.blendFuncSeparate(ye[pe],ye[qe],ye[ct],ye[lt]),x=pe,w=qe,$=ct,_=lt),(kt.equals(I)===!1||Yt!==R)&&(n.blendColor(kt.r,kt.g,kt.b,Yt),I.copy(kt),R=Yt),y=L,b=!1}function Je(L,de){L.side===et?Q(n.CULL_FACE):le(n.CULL_FACE);let pe=L.side===an;de&&(pe=!pe),Ee(pe),L.blending===yU&&L.transparent===!1?ge(on):ge(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),c.setFunc(L.depthFunc),c.setTest(L.depthTest),c.setMask(L.depthWrite),r.setMask(L.colorWrite);let qe=L.stencilWrite;o.setTest(qe),qe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),C(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(L){N!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),N=L)}function S(L){L!==kp?(le(n.CULL_FACE),L!==A&&(L===Jc?n.cullFace(n.BACK):L===Np?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),A=L}function E(L){L!==T&&(k&&n.lineWidth(L),T=L)}function C(L,de,pe){L?(le(n.POLYGON_OFFSET_FILL),(O!==de||H!==pe)&&(n.polygonOffset(de,pe),O=de,H=pe)):Q(n.POLYGON_OFFSET_FILL)}function ne(L){L?le(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)}function te(L){L===void 0&&(L=n.TEXTURE0+P-1),V!==L&&(n.activeTexture(L),V=L)}function ie(L,de,pe){pe===void 0&&(V===null?pe=n.TEXTURE0+P-1:pe=V);let qe=K[pe];qe===void 0&&(qe={type:void 0,texture:void 0},K[pe]=qe),(qe.type!==L||qe.texture!==de)&&(V!==pe&&(n.activeTexture(pe),V=pe),n.bindTexture(L,de||Ue[L]),qe.type=L,qe.texture=de)}function ve(){let L=K[V];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ce(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ne(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function re(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ut(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ye(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ze(L){ee.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),ee.copy(L))}function nt(L){ae.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ae.copy(L))}function It(L,de){let pe=u.get(de);pe===void 0&&(pe=new WeakMap,u.set(de,pe));let qe=pe.get(L);qe===void 0&&(qe=n.getUniformBlockIndex(de,L.name),pe.set(L,qe))}function Le(L,de){let qe=u.get(de).get(L);l.get(de)!==qe&&(n.uniformBlockBinding(de,qe,L.__bindingPointIndex),l.set(de,qe))}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},V=null,K={},p={},g=new WeakMap,v=[],d=null,f=!1,y=null,m=null,x=null,w=null,M=null,$=null,_=null,I=new tt(0,0,0),R=0,b=!1,N=null,A=null,T=null,O=null,H=null,ee.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),c.reset(),o.reset()}return{buffers:{color:r,depth:c,stencil:o},enable:le,disable:Q,bindFramebuffer:se,drawBuffers:z,useProgram:Ie,setBlending:ge,setMaterial:Je,setFlipSided:Ee,setCullFace:S,setLineWidth:E,setPolygonOffset:C,setScissorTest:ne,activeTexture:te,bindTexture:ie,unbindTexture:ve,compressedTexImage2D:ce,compressedTexImage3D:me,texImage2D:be,texImage3D:Re,updateUBOMapping:It,uniformBlockBinding:Le,texStorage2D:Ye,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ne,compressedTexSubImage2D:re,compressedTexSubImage3D:Ut,scissor:ze,viewport:nt,reset:ue}}function vy(n,e,t,i,U,s,a){let r=U.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new WeakMap,u,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,E){return p?new OffscreenCanvas(S,E):or("canvas")}function v(S,E,C,ne){let te=1;if((S.width>ne||S.height>ne)&&(te=ne/Math.max(S.width,S.height)),te<1||E===!0)if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap){let ie=E?to:Math.floor,ve=ie(te*S.width),ce=ie(te*S.height);u===void 0&&(u=g(ve,ce));let me=C?g(ve,ce):u;return me.width=ve,me.height=ce,me.getContext("2d").drawImage(S,0,0,ve,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+ve+"x"+ce+")."),me}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function d(S){return bl(S.width)&&bl(S.height)}function f(S){return r?!1:S.wrapS!==dn||S.wrapT!==dn||S.minFilter!==Bt&&S.minFilter!==sn}function y(S,E){return S.generateMipmaps&&E&&S.minFilter!==Bt&&S.minFilter!==sn}function m(S){n.generateMipmap(S)}function x(S,E,C,ne,te=!1){if(r===!1)return E;if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ie=E;if(E===n.RED&&(C===n.FLOAT&&(ie=n.R32F),C===n.HALF_FLOAT&&(ie=n.R16F),C===n.UNSIGNED_BYTE&&(ie=n.R8)),E===n.RED_INTEGER&&(C===n.UNSIGNED_BYTE&&(ie=n.R8UI),C===n.UNSIGNED_SHORT&&(ie=n.R16UI),C===n.UNSIGNED_INT&&(ie=n.R32UI),C===n.BYTE&&(ie=n.R8I),C===n.SHORT&&(ie=n.R16I),C===n.INT&&(ie=n.R32I)),E===n.RG&&(C===n.FLOAT&&(ie=n.RG32F),C===n.HALF_FLOAT&&(ie=n.RG16F),C===n.UNSIGNED_BYTE&&(ie=n.RG8)),E===n.RGBA){let ve=te?Ur:st.getTransfer(ne);C===n.FLOAT&&(ie=n.RGBA32F),C===n.HALF_FLOAT&&(ie=n.RGBA16F),C===n.UNSIGNED_BYTE&&(ie=ve===dt?n.SRGB8_ALPHA8:n.RGBA8),C===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),C===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function w(S,E,C){return y(S,C)===!0||S.isFramebufferTexture&&S.minFilter!==Bt&&S.minFilter!==sn?Math.log2(Math.max(E.width,E.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?E.mipmaps.length:1}function M(S){return S===Bt||S===Xc||S===ma?n.NEAREST:n.LINEAR}function $(S){let E=S.target;E.removeEventListener("dispose",$),I(E),E.isVideoTexture&&l.delete(E)}function _(S){let E=S.target;E.removeEventListener("dispose",_),b(E)}function I(S){let E=i.get(S);if(E.__webglInit===void 0)return;let C=S.source,ne=h.get(C);if(ne){let te=ne[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&R(S),Object.keys(ne).length===0&&h.delete(C)}i.remove(S)}function R(S){let E=i.get(S);n.deleteTexture(E.__webglTexture);let C=S.source,ne=h.get(C);delete ne[E.__cacheKey],a.memory.textures--}function b(S){let E=S.texture,C=i.get(S),ne=i.get(E);if(ne.__webglTexture!==void 0&&(n.deleteTexture(ne.__webglTexture),a.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(C.__webglFramebuffer[te]))for(let ie=0;ie<C.__webglFramebuffer[te].length;ie++)n.deleteFramebuffer(C.__webglFramebuffer[te][ie]);else n.deleteFramebuffer(C.__webglFramebuffer[te]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[te])}else{if(Array.isArray(C.__webglFramebuffer))for(let te=0;te<C.__webglFramebuffer.length;te++)n.deleteFramebuffer(C.__webglFramebuffer[te]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let te=0;te<C.__webglColorRenderbuffer.length;te++)C.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[te]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let te=0,ie=E.length;te<ie;te++){let ve=i.get(E[te]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),a.memory.textures--),i.remove(E[te])}i.remove(E),i.remove(S)}let N=0;function A(){N=0}function T(){let S=N;return S>=U.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+U.maxTextures),N+=1,S}function O(S){let E=[];return E.push(S.wrapS),E.push(S.wrapT),E.push(S.wrapR||0),E.push(S.magFilter),E.push(S.minFilter),E.push(S.anisotropy),E.push(S.internalFormat),E.push(S.format),E.push(S.type),E.push(S.generateMipmaps),E.push(S.premultiplyAlpha),E.push(S.flipY),E.push(S.unpackAlignment),E.push(S.colorSpace),E.join()}function H(S,E){let C=i.get(S);if(S.isVideoTexture&&Je(S),S.isRenderTargetTexture===!1&&S.version>0&&C.__version!==S.version){let ne=S.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(C,S,E);return}}t.bindTexture(n.TEXTURE_2D,C.__webglTexture,n.TEXTURE0+E)}function P(S,E){let C=i.get(S);if(S.version>0&&C.__version!==S.version){ee(C,S,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,C.__webglTexture,n.TEXTURE0+E)}function k(S,E){let C=i.get(S);if(S.version>0&&C.__version!==S.version){ee(C,S,E);return}t.bindTexture(n.TEXTURE_3D,C.__webglTexture,n.TEXTURE0+E)}function G(S,E){let C=i.get(S);if(S.version>0&&C.__version!==S.version){ae(C,S,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+E)}let q={[es]:n.REPEAT,[dn]:n.CLAMP_TO_EDGE,[Xa]:n.MIRRORED_REPEAT},V={[Bt]:n.NEAREST,[Xc]:n.NEAREST_MIPMAP_NEAREST,[ma]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[cm]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},K={[wm]:n.NEVER,[Tm]:n.ALWAYS,[Rm]:n.LESS,[$u]:n.LEQUAL,[Im]:n.EQUAL,[Sm]:n.GEQUAL,[$m]:n.GREATER,[Em]:n.NOTEQUAL};function Z(S,E,C){if(C?(n.texParameteri(S,n.TEXTURE_WRAP_S,q[E.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,q[E.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,q[E.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,V[E.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,V[E.minFilter])):(n.texParameteri(S,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(S,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==dn||E.wrapT!==dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(S,n.TEXTURE_MAG_FILTER,M(E.magFilter)),n.texParameteri(S,n.TEXTURE_MIN_FILTER,M(E.minFilter)),E.minFilter!==Bt&&E.minFilter!==sn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,K[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ne=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===Bt||E.minFilter!==ma&&E.minFilter!==Gi||E.type===di&&e.has("OES_texture_float_linear")===!1||r===!1&&E.type===ts&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(S,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,U.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function W(S,E){let C=!1;S.__webglInit===void 0&&(S.__webglInit=!0,E.addEventListener("dispose",$));let ne=E.source,te=h.get(ne);te===void 0&&(te={},h.set(ne,te));let ie=O(E);if(ie!==S.__cacheKey){te[ie]===void 0&&(te[ie]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,C=!0),te[ie].usedTimes++;let ve=te[S.__cacheKey];ve!==void 0&&(te[S.__cacheKey].usedTimes--,ve.usedTimes===0&&R(E)),S.__cacheKey=ie,S.__webglTexture=te[ie].texture}return C}function ee(S,E,C){let ne=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=n.TEXTURE_3D);let te=W(S,E),ie=E.source;t.bindTexture(ne,S.__webglTexture,n.TEXTURE0+C);let ve=i.get(ie);if(ie.version!==ve.__version||te===!0){t.activeTexture(n.TEXTURE0+C);let ce=st.getPrimaries(st.workingColorSpace),me=E.colorSpace===rn?null:st.getPrimaries(E.colorSpace),Te=E.colorSpace===rn||ce===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ne=f(E)&&d(E.image)===!1,re=v(E.image,Ne,!1,U.maxTextureSize);re=Ee(E,re);let Ut=d(re)||r,Ye=s.convert(E.format,E.colorSpace),Ae=s.convert(E.type),be=x(E.internalFormat,Ye,Ae,E.colorSpace,E.isVideoTexture);Z(ne,E,Ut);let Re,ze=E.mipmaps,nt=r&&E.isVideoTexture!==!0&&be!==Ru,It=ve.__version===void 0||te===!0,Le=w(E,re,Ut);if(E.isDepthTexture)be=n.DEPTH_COMPONENT,r?E.type===di?be=n.DEPTH_COMPONENT32F:E.type===fi?be=n.DEPTH_COMPONENT24:E.type===Ni?be=n.DEPTH24_STENCIL8:be=n.DEPTH_COMPONENT16:E.type===di&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Ai&&be===n.DEPTH_COMPONENT&&E.type!==qo&&E.type!==fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=fi,Ae=s.convert(E.type)),E.format===$U&&be===n.DEPTH_COMPONENT&&(be=n.DEPTH_STENCIL,E.type!==Ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Ni,Ae=s.convert(E.type))),It&&(nt?t.texStorage2D(n.TEXTURE_2D,1,be,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,be,re.width,re.height,0,Ye,Ae,null));else if(E.isDataTexture)if(ze.length>0&&Ut){nt&&It&&t.texStorage2D(n.TEXTURE_2D,Le,be,ze[0].width,ze[0].height);for(let ue=0,L=ze.length;ue<L;ue++)Re=ze[ue],nt?t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Re.width,Re.height,Ye,Ae,Re.data):t.texImage2D(n.TEXTURE_2D,ue,be,Re.width,Re.height,0,Ye,Ae,Re.data);E.generateMipmaps=!1}else nt?(It&&t.texStorage2D(n.TEXTURE_2D,Le,be,re.width,re.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,Ye,Ae,re.data)):t.texImage2D(n.TEXTURE_2D,0,be,re.width,re.height,0,Ye,Ae,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){nt&&It&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,be,ze[0].width,ze[0].height,re.depth);for(let ue=0,L=ze.length;ue<L;ue++)Re=ze[ue],E.format!==qn?Ye!==null?nt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Re.width,Re.height,re.depth,Ye,Re.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,be,Re.width,Re.height,re.depth,0,Re.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Re.width,Re.height,re.depth,Ye,Ae,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,be,Re.width,Re.height,re.depth,0,Ye,Ae,Re.data)}else{nt&&It&&t.texStorage2D(n.TEXTURE_2D,Le,be,ze[0].width,ze[0].height);for(let ue=0,L=ze.length;ue<L;ue++)Re=ze[ue],E.format!==qn?Ye!==null?nt?t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Re.width,Re.height,Ye,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,be,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Re.width,Re.height,Ye,Ae,Re.data):t.texImage2D(n.TEXTURE_2D,ue,be,Re.width,Re.height,0,Ye,Ae,Re.data)}else if(E.isDataArrayTexture)nt?(It&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,be,re.width,re.height,re.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ye,Ae,re.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,be,re.width,re.height,re.depth,0,Ye,Ae,re.data);else if(E.isData3DTexture)nt?(It&&t.texStorage3D(n.TEXTURE_3D,Le,be,re.width,re.height,re.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ye,Ae,re.data)):t.texImage3D(n.TEXTURE_3D,0,be,re.width,re.height,re.depth,0,Ye,Ae,re.data);else if(E.isFramebufferTexture){if(It)if(nt)t.texStorage2D(n.TEXTURE_2D,Le,be,re.width,re.height);else{let ue=re.width,L=re.height;for(let de=0;de<Le;de++)t.texImage2D(n.TEXTURE_2D,de,be,ue,L,0,Ye,Ae,null),ue>>=1,L>>=1}}else if(ze.length>0&&Ut){nt&&It&&t.texStorage2D(n.TEXTURE_2D,Le,be,ze[0].width,ze[0].height);for(let ue=0,L=ze.length;ue<L;ue++)Re=ze[ue],nt?t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Ye,Ae,Re):t.texImage2D(n.TEXTURE_2D,ue,be,Ye,Ae,Re);E.generateMipmaps=!1}else nt?(It&&t.texStorage2D(n.TEXTURE_2D,Le,be,re.width,re.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ye,Ae,re)):t.texImage2D(n.TEXTURE_2D,0,be,Ye,Ae,re);y(E,Ut)&&m(ne),ve.__version=ie.version,E.onUpdate&&E.onUpdate(E)}S.__version=E.version}function ae(S,E,C){if(E.image.length!==6)return;let ne=W(S,E),te=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+C);let ie=i.get(te);if(te.version!==ie.__version||ne===!0){t.activeTexture(n.TEXTURE0+C);let ve=st.getPrimaries(st.workingColorSpace),ce=E.colorSpace===rn?null:st.getPrimaries(E.colorSpace),me=E.colorSpace===rn||ve===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Te=E.isCompressedTexture||E.image[0].isCompressedTexture,Ne=E.image[0]&&E.image[0].isDataTexture,re=[];for(let ue=0;ue<6;ue++)!Te&&!Ne?re[ue]=v(E.image[ue],!1,!0,U.maxCubemapSize):re[ue]=Ne?E.image[ue].image:E.image[ue],re[ue]=Ee(E,re[ue]);let Ut=re[0],Ye=d(Ut)||r,Ae=s.convert(E.format,E.colorSpace),be=s.convert(E.type),Re=x(E.internalFormat,Ae,be,E.colorSpace),ze=r&&E.isVideoTexture!==!0,nt=ie.__version===void 0||ne===!0,It=w(E,Ut,Ye);Z(n.TEXTURE_CUBE_MAP,E,Ye);let Le;if(Te){ze&&nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,It,Re,Ut.width,Ut.height);for(let ue=0;ue<6;ue++){Le=re[ue].mipmaps;for(let L=0;L<Le.length;L++){let de=Le[L];E.format!==qn?Ae!==null?ze?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,L,0,0,de.width,de.height,Ae,de.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,L,Re,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,L,0,0,de.width,de.height,Ae,be,de.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,L,Re,de.width,de.height,0,Ae,be,de.data)}}}else{Le=E.mipmaps,ze&&nt&&(Le.length>0&&It++,t.texStorage2D(n.TEXTURE_CUBE_MAP,It,Re,re[0].width,re[0].height));for(let ue=0;ue<6;ue++)if(Ne){ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,re[ue].width,re[ue].height,Ae,be,re[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Re,re[ue].width,re[ue].height,0,Ae,be,re[ue].data);for(let L=0;L<Le.length;L++){let pe=Le[L].image[ue].image;ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,L+1,0,0,pe.width,pe.height,Ae,be,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,L+1,Re,pe.width,pe.height,0,Ae,be,pe.data)}}else{ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ae,be,re[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Re,Ae,be,re[ue]);for(let L=0;L<Le.length;L++){let de=Le[L];ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,L+1,0,0,Ae,be,de.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,L+1,Re,Ae,be,de.image[ue])}}}y(E,Ye)&&m(n.TEXTURE_CUBE_MAP),ie.__version=te.version,E.onUpdate&&E.onUpdate(E)}S.__version=E.version}function J(S,E,C,ne,te,ie){let ve=s.convert(C.format,C.colorSpace),ce=s.convert(C.type),me=x(C.internalFormat,ve,ce,C.colorSpace);if(!i.get(E).__hasExternalTextures){let Ne=Math.max(1,E.width>>ie),re=Math.max(1,E.height>>ie);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,ie,me,Ne,re,E.depth,0,ve,ce,null):t.texImage2D(te,ie,me,Ne,re,0,ve,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),ge(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,te,i.get(C).__webglTexture,0,ye(E)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,te,i.get(C).__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(S,E,C){if(n.bindRenderbuffer(n.RENDERBUFFER,S),E.depthBuffer&&!E.stencilBuffer){let ne=r===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(C||ge(E)){let te=E.depthTexture;te&&te.isDepthTexture&&(te.type===di?ne=n.DEPTH_COMPONENT32F:te.type===fi&&(ne=n.DEPTH_COMPONENT24));let ie=ye(E);ge(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,ne,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,ne,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,ne,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,S)}else if(E.depthBuffer&&E.stencilBuffer){let ne=ye(E);C&&ge(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,n.DEPTH24_STENCIL8,E.width,E.height):ge(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,S)}else{let ne=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let te=0;te<ne.length;te++){let ie=ne[te],ve=s.convert(ie.format,ie.colorSpace),ce=s.convert(ie.type),me=x(ie.internalFormat,ve,ce,ie.colorSpace),Te=ye(E);C&&ge(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,me,E.width,E.height):ge(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,me,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,me,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function le(S,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);let ne=i.get(E.depthTexture).__webglTexture,te=ye(E);if(E.depthTexture.format===Ai)ge(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(E.depthTexture.format===$U)ge(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Q(S){let E=i.get(S),C=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!E.__autoAllocateDepthBuffer){if(C)throw new Error("target.depthTexture not supported in Cube render targets");le(E.__webglFramebuffer,S)}else if(C){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]=n.createRenderbuffer(),Ue(E.__webglDepthbuffer[ne],S,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),Ue(E.__webglDepthbuffer,S,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(S,E,C){let ne=i.get(S);E!==void 0&&J(ne.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),C!==void 0&&Q(S)}function z(S){let E=S.texture,C=i.get(S),ne=i.get(E);S.addEventListener("dispose",_),S.isWebGLMultipleRenderTargets!==!0&&(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=E.version,a.memory.textures++);let te=S.isWebGLCubeRenderTarget===!0,ie=S.isWebGLMultipleRenderTargets===!0,ve=d(S)||r;if(te){C.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(r&&E.mipmaps&&E.mipmaps.length>0){C.__webglFramebuffer[ce]=[];for(let me=0;me<E.mipmaps.length;me++)C.__webglFramebuffer[ce][me]=n.createFramebuffer()}else C.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(r&&E.mipmaps&&E.mipmaps.length>0){C.__webglFramebuffer=[];for(let ce=0;ce<E.mipmaps.length;ce++)C.__webglFramebuffer[ce]=n.createFramebuffer()}else C.__webglFramebuffer=n.createFramebuffer();if(ie)if(U.drawBuffers){let ce=S.texture;for(let me=0,Te=ce.length;me<Te;me++){let Ne=i.get(ce[me]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(r&&S.samples>0&&ge(S)===!1){let ce=ie?E:[E];C.__webglMultisampledFramebuffer=n.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let me=0;me<ce.length;me++){let Te=ce[me];C.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,C.__webglColorRenderbuffer[me]);let Ne=s.convert(Te.format,Te.colorSpace),re=s.convert(Te.type),Ut=x(Te.internalFormat,Ne,re,Te.colorSpace,S.isXRRenderTarget===!0),Ye=ye(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,Ut,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,C.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(C.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(C.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),Z(n.TEXTURE_CUBE_MAP,E,ve);for(let ce=0;ce<6;ce++)if(r&&E.mipmaps&&E.mipmaps.length>0)for(let me=0;me<E.mipmaps.length;me++)J(C.__webglFramebuffer[ce][me],S,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,me);else J(C.__webglFramebuffer[ce],S,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);y(E,ve)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){let ce=S.texture;for(let me=0,Te=ce.length;me<Te;me++){let Ne=ce[me],re=i.get(Ne);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),Z(n.TEXTURE_2D,Ne,ve),J(C.__webglFramebuffer,S,Ne,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,0),y(Ne,ve)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(r?ce=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ce,ne.__webglTexture),Z(ce,E,ve),r&&E.mipmaps&&E.mipmaps.length>0)for(let me=0;me<E.mipmaps.length;me++)J(C.__webglFramebuffer[me],S,E,n.COLOR_ATTACHMENT0,ce,me);else J(C.__webglFramebuffer,S,E,n.COLOR_ATTACHMENT0,ce,0);y(E,ve)&&m(ce),t.unbindTexture()}S.depthBuffer&&Q(S)}function Ie(S){let E=d(S)||r,C=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ne=0,te=C.length;ne<te;ne++){let ie=C[ne];if(y(ie,E)){let ve=S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ce=i.get(ie).__webglTexture;t.bindTexture(ve,ce),m(ve),t.unbindTexture()}}}function fe(S){if(r&&S.samples>0&&ge(S)===!1){let E=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],C=S.width,ne=S.height,te=n.COLOR_BUFFER_BIT,ie=[],ve=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(S),me=S.isWebGLMultipleRenderTargets===!0;if(me)for(let Te=0;Te<E.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Te=0;Te<E.length;Te++){ie.push(n.COLOR_ATTACHMENT0+Te),S.depthBuffer&&ie.push(ve);let Ne=ce.__ignoreDepthValues!==void 0?ce.__ignoreDepthValues:!1;if(Ne===!1&&(S.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),me&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[Te]),Ne===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[ve]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[ve])),me){let re=i.get(E[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,C,ne,0,0,C,ne,te,n.NEAREST),o&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let Te=0;Te<E.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,ce.__webglColorRenderbuffer[Te]);let Ne=i.get(E[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}}function ye(S){return Math.min(U.maxSamples,S.samples)}function ge(S){let E=i.get(S);return r&&S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Je(S){let E=a.render.frame;l.get(S)!==E&&(l.set(S,E),S.update())}function Ee(S,E){let C=S.colorSpace,ne=S.format,te=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===Ba||C!==kn&&C!==rn&&(st.getTransfer(C)===dt?r===!1?e.has("EXT_sRGB")===!0&&ne===qn?(S.format=Ba,S.minFilter=sn,S.generateMipmaps=!1):E=cr.sRGBToLinear(E):(ne!==qn||te!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",C)),E}this.allocateTextureUnit=T,this.resetTextureUnits=A,this.setTexture2D=H,this.setTexture2DArray=P,this.setTexture3D=k,this.setTextureCube=G,this.rebindTextures=se,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ge}function yy(n,e,t){let i=t.isWebGL2;function U(s,a=rn){let r,c=st.getTransfer(a);if(s===mi)return n.UNSIGNED_BYTE;if(s===vu)return n.UNSIGNED_SHORT_4_4_4_4;if(s===yu)return n.UNSIGNED_SHORT_5_5_5_1;if(s===lm)return n.BYTE;if(s===um)return n.SHORT;if(s===qo)return n.UNSIGNED_SHORT;if(s===gu)return n.INT;if(s===fi)return n.UNSIGNED_INT;if(s===di)return n.FLOAT;if(s===ts)return i?n.HALF_FLOAT:(r=e.get("OES_texture_half_float"),r!==null?r.HALF_FLOAT_OES:null);if(s===hm)return n.ALPHA;if(s===qn)return n.RGBA;if(s===fm)return n.LUMINANCE;if(s===dm)return n.LUMINANCE_ALPHA;if(s===Ai)return n.DEPTH_COMPONENT;if(s===$U)return n.DEPTH_STENCIL;if(s===Ba)return r=e.get("EXT_sRGB"),r!==null?r.SRGB_ALPHA_EXT:null;if(s===pm)return n.RED;if(s===xu)return n.RED_INTEGER;if(s===mm)return n.RG;if(s===Mu)return n.RG_INTEGER;if(s===wu)return n.RGBA_INTEGER;if(s===ga||s===va||s===ya||s===xa)if(c===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(s===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(s===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Bc||s===el||s===tl||s===nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(s===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ru)return r=e.get("WEBGL_compressed_texture_etc1"),r!==null?r.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===il||s===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(s===il)return c===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(s===Ul)return c===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===sl||s===rl||s===al||s===ol||s===cl||s===ll||s===ul||s===hl||s===fl||s===dl||s===pl||s===ml||s===gl||s===vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(s===sl)return c===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===rl)return c===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===al)return c===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===ol)return c===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===cl)return c===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ll)return c===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ul)return c===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===hl)return c===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===fl)return c===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===dl)return c===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===pl)return c===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ml)return c===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===gl)return c===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===vl)return c===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ma||s===yl||s===xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(s===Ma)return c===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===gm||s===Ml||s===wl||s===Rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(s===Ma)return r.COMPRESSED_RED_RGTC1_EXT;if(s===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ni?i?n.UNSIGNED_INT_24_8:(r=e.get("WEBGL_depth_texture"),r!==null?r.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:U}}function My(n,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function i(d,f){f.color.getRGB(d.fogColor.value,Tu(n)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function U(d,f,y,m,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(d,f):f.isMeshToonMaterial?(s(d,f),u(d,f)):f.isMeshPhongMaterial?(s(d,f),l(d,f)):f.isMeshStandardMaterial?(s(d,f),h(d,f),f.isMeshPhysicalMaterial&&p(d,f,x)):f.isMeshMatcapMaterial?(s(d,f),g(d,f)):f.isMeshDepthMaterial?s(d,f):f.isMeshDistanceMaterial?(s(d,f),v(d,f)):f.isMeshNormalMaterial?s(d,f):f.isLineBasicMaterial?(a(d,f),f.isLineDashedMaterial&&r(d,f)):f.isPointsMaterial?c(d,f,y,m):f.isSpriteMaterial?o(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===an&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===an&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let y=e.get(f).envMap;if(y&&(d.envMap.value=y,d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap){d.lightMap.value=f.lightMap;let m=n._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=f.lightMapIntensity*m,t(f.lightMap,d.lightMapTransform)}f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function a(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function r(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function c(d,f,y,m){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*y,d.scale.value=m*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function l(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function u(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function h(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),e.get(f).envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function p(d,f,y){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===an&&d.clearcoatNormalScale.value.negate())),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,f){f.matcap&&(d.matcap.value=f.matcap)}function v(d,f){let y=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:U}}function wy(n,e,t,i){let U={},s={},a=[],r=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,m){let x=m.program;i.uniformBlockBinding(y,x)}function o(y,m){let x=U[y.id];x===void 0&&(g(y),x=l(y),U[y.id]=x,y.addEventListener("dispose",d));let w=m.program;i.updateUBOMapping(y,w);let M=e.render.frame;s[y.id]!==M&&(h(y),s[y.id]=M)}function l(y){let m=u();y.__bindingPointIndex=m;let x=n.createBuffer(),w=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,m,x),x}function u(){for(let y=0;y<r;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let m=U[y.id],x=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,m);for(let M=0,$=x.length;M<$;M++){let _=Array.isArray(x[M])?x[M]:[x[M]];for(let I=0,R=_.length;I<R;I++){let b=_[I];if(p(b,M,I,w)===!0){let N=b.__offset,A=Array.isArray(b.value)?b.value:[b.value],T=0;for(let O=0;O<A.length;O++){let H=A[O],P=v(H);typeof H=="number"||typeof H=="boolean"?(b.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,N+T,b.__data)):H.isMatrix3?(b.__data[0]=H.elements[0],b.__data[1]=H.elements[1],b.__data[2]=H.elements[2],b.__data[3]=0,b.__data[4]=H.elements[3],b.__data[5]=H.elements[4],b.__data[6]=H.elements[5],b.__data[7]=0,b.__data[8]=H.elements[6],b.__data[9]=H.elements[7],b.__data[10]=H.elements[8],b.__data[11]=0):(H.toArray(b.__data,T),T+=P.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,m,x,w){let M=y.value,$=m+"_"+x;if(w[$]===void 0)return typeof M=="number"||typeof M=="boolean"?w[$]=M:w[$]=M.clone(),!0;{let _=w[$];if(typeof M=="number"||typeof M=="boolean"){if(_!==M)return w[$]=M,!0}else if(_.equals(M)===!1)return _.copy(M),!0}return!1}function g(y){let m=y.uniforms,x=0,w=16;for(let $=0,_=m.length;$<_;$++){let I=Array.isArray(m[$])?m[$]:[m[$]];for(let R=0,b=I.length;R<b;R++){let N=I[R],A=Array.isArray(N.value)?N.value:[N.value];for(let T=0,O=A.length;T<O;T++){let H=A[T],P=v(H),k=x%w;k!==0&&w-k<P.boundary&&(x+=w-k),N.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=P.storage}}}let M=x%w;return M>0&&(x+=w-M),y.__size=x,y.__cache={},this}function v(y){let m={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(m.boundary=4,m.storage=4):y.isVector2?(m.boundary=8,m.storage=8):y.isVector3||y.isColor?(m.boundary=16,m.storage=12):y.isVector4?(m.boundary=16,m.storage=16):y.isMatrix3?(m.boundary=48,m.storage=48):y.isMatrix4?(m.boundary=64,m.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),m}function d(y){let m=y.target;m.removeEventListener("dispose",d);let x=a.indexOf(m.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(U[m.id]),delete U[m.id],delete s[m.id]}function f(){for(let y in U)n.deleteBuffer(U[y]);a=[],U={},s={}}return{bind:c,update:o,dispose:f}}function Ao(){let n=0,e=0,t=0,i=0;function U(s,a,r,c){n=s,e=r,t=-3*s+3*a-2*r-c,i=2*s-2*a+r+c}return{initCatmullRom:function(s,a,r,c,o){U(a,r,o*(r-s),o*(c-a))},initNonuniformCatmullRom:function(s,a,r,c,o,l,u){let h=(a-s)/o-(r-s)/(o+l)+(r-a)/l,p=(r-a)/l-(c-a)/(l+u)+(c-r)/u;h*=l,p*=l,U(a,r,h,p)},calc:function(s){let a=s*s,r=a*s;return n+e*s+t*a+i*r}}}function tr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ry(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var kp,Jc,Np,du,Ap,ni,gi,an,et,on,yU,Yc,Wc,Qc,bt,Ln,Hp,Gp,jc,XU,_t,xt,zp,_o,BU,ot,Vp,Pp,Lp,Zp,Cp,Dp,Kp,Jp,Yp,Wp,Oo,Qp,wU,jp,Xp,Bp,em,pu,tm,nm,pi,im,Um,sm,rm,am,om,mu,RU,IU,Qa,ja,yr,es,dn,Xa,Bt,Xc,ma,sn,cm,Gi,mi,lm,um,qo,gu,fi,di,ts,vu,yu,Ni,hm,qn,fm,dm,Ai,$U,pm,xu,mm,Mu,wu,ga,va,ya,xa,Bc,el,tl,nl,Ru,il,Ul,sl,rl,al,ol,cl,ll,ul,hl,fl,dl,pl,ml,gl,vl,Ma,yl,xl,gm,Ml,wl,Rl,nr,ir,wa,Il,$l,El,Iu,Hi,vm,ym,xm,Mm,rn,Vt,kn,ko,xr,Ur,dt,sr,rr,eU,Sl,wm,Rm,Im,$u,$m,Em,Sm,Tm,Tl,Li,Fl,Ba,Ui,ar,vi,Zt,Ra,eo,We,Ce,$a,_l,Ol,ql,Os,_m,st,tU,cr,Om,lr,qm,cn,De,no,Nn,ur,io,pn,D,Ta,kl,zi,jn,bn,qs,nU,iU,UU,oi,ci,Fi,KU,ks,Ns,bi,km,JU,ba,ns,Xn,_a,As,li,Oa,Hs,qa,Uo,Rt,sU,_n,Nm,Am,ui,Gs,hn,Nl,Al,EU,hr,Hm,Hl,rU,Bn,zs,YU,Gm,zm,Gl,zl,Vl,Vm,Pm,An,On,ei,ka,ti,aU,oU,Pl,Na,Aa,Ha,Vs,mU,Su,hi,Ps,tt,Ct,Lm,SU,fr,Ft,Ls,yt,TU,FU,it,Zm,wn,za,cU,fn,WU,Gt,pt,Ll,_i,Zs,Zl,lU,uU,hU,Va,Cs,Ds,Ks,Js,Cl,Dl,Kl,Ys,Ws,Me,is,Km,Jm,Ym,we,_U,en,fU,dU,so,dr,ro,Pa,Wm,Qm,ii,Oi,js,pr,Jt,Xm,Bm,e0,t0,n0,i0,U0,s0,r0,a0,o0,c0,l0,u0,h0,f0,d0,p0,m0,g0,v0,y0,x0,M0,w0,R0,I0,$0,E0,S0,T0,F0,b0,_0,O0,q0,k0,N0,A0,H0,G0,z0,V0,P0,L0,Z0,C0,D0,K0,J0,Y0,W0,Q0,j0,X0,B0,e1,t1,n1,i1,U1,s1,r1,a1,o1,c1,l1,u1,h1,f1,d1,p1,m1,g1,v1,y1,x1,M1,w1,R1,I1,$1,E1,S1,T1,F1,b1,_1,O1,q1,k1,N1,A1,H1,G1,z1,V1,P1,L1,Z1,C1,D1,K1,J1,Y1,W1,Q1,j1,X1,B1,eg,tg,ng,ig,Ug,sg,rg,ag,og,cg,lg,ug,hg,fg,dg,pg,mg,gg,vg,yg,xg,Mg,wg,Rg,Ig,$g,Eg,Sg,Tg,Fg,bg,Ve,he,Pn,Xs,ao,gU,Jl,ki,La,Yl,Za,Ca,Da,qi,pU,Wl,mr,gr,bu,_u,Ou,qu,ku,Bl,eu,tu,nu,iu,oo,co,lo,Ka,MU,Nv,Av,Dv,Kv,Yv,ny,ho,fo,cy,po,mo,fy,py,go,Kt,xy,jU,vo,Us,yo,yi,vr,xo,er,Ja,Ya,Wa,xi,ss,OU,Mo,wo,Ro,Hn,Vi,Io,$o,Eo,rs,Pi,So,To,Iy,Fo,qU,Ho,$y,Go,Ey,Sy,Ty,Fy,by,_y,Oy,bo,vt,hw,Qe=ft(()=>{kp=0,Jc=1,Np=2,du=1,Ap=2,ni=3,gi=0,an=1,et=2,on=0,yU=1,Yc=2,Wc=3,Qc=4,bt=5,Ln=100,Hp=101,Gp=102,jc=103,XU=104,_t=200,xt=201,zp=202,_o=203,BU=204,ot=205,Vp=206,Pp=207,Lp=208,Zp=209,Cp=210,Dp=211,Kp=212,Jp=213,Yp=214,Wp=0,Oo=1,Qp=2,wU=3,jp=4,Xp=5,Bp=6,em=7,pu=0,tm=1,nm=2,pi=0,im=1,Um=2,sm=3,rm=4,am=5,om=6,mu=300,RU=301,IU=302,Qa=303,ja=304,yr=306,es=1e3,dn=1001,Xa=1002,Bt=1003,Xc=1004,ma=1005,sn=1006,cm=1007,Gi=1008,mi=1009,lm=1010,um=1011,qo=1012,gu=1013,fi=1014,di=1015,ts=1016,vu=1017,yu=1018,Ni=1020,hm=1021,qn=1023,fm=1024,dm=1025,Ai=1026,$U=1027,pm=1028,xu=1029,mm=1030,Mu=1031,wu=1033,ga=33776,va=33777,ya=33778,xa=33779,Bc=35840,el=35841,tl=35842,nl=35843,Ru=36196,il=37492,Ul=37496,sl=37808,rl=37809,al=37810,ol=37811,cl=37812,ll=37813,ul=37814,hl=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,vl=37821,Ma=36492,yl=36494,xl=36495,gm=36283,Ml=36284,wl=36285,Rl=36286,nr=2300,ir=2301,wa=2302,Il=2400,$l=2401,El=2402,Iu=3e3,Hi=3001,vm=3200,ym=3201,xm=0,Mm=1,rn="",Vt="srgb",kn="srgb-linear",ko="display-p3",xr="display-p3-linear",Ur="linear",dt="srgb",sr="rec709",rr="p3",eU=7680,Sl=519,wm=512,Rm=513,Im=514,$u=515,$m=516,Em=517,Sm=518,Tm=519,Tl=35044,Li=35048,Fl="300 es",Ba=1035,Ui=2e3,ar=2001,vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let U=this._listeners[e];if(U!==void 0){let s=U.indexOf(t);s!==-1&&U.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let U=i.slice(0);for(let s=0,a=U.length;s<a;s++)U[s].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ra=Math.PI/180,eo=180/Math.PI;We=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,U=e.elements;return this.x=U[0]*t+U[3]*i+U[6],this.y=U[1]*t+U[4]*i+U[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),U=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*U+e.x,this.y=s*U+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ce=class n{constructor(e,t,i,U,s,a,r,c,o){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,U,s,a,r,c,o)}set(e,t,i,U,s,a,r,c,o){let l=this.elements;return l[0]=e,l[1]=U,l[2]=r,l[3]=t,l[4]=s,l[5]=c,l[6]=i,l[7]=a,l[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,U=t.elements,s=this.elements,a=i[0],r=i[3],c=i[6],o=i[1],l=i[4],u=i[7],h=i[2],p=i[5],g=i[8],v=U[0],d=U[3],f=U[6],y=U[1],m=U[4],x=U[7],w=U[2],M=U[5],$=U[8];return s[0]=a*v+r*y+c*w,s[3]=a*d+r*m+c*M,s[6]=a*f+r*x+c*$,s[1]=o*v+l*y+u*w,s[4]=o*d+l*m+u*M,s[7]=o*f+l*x+u*$,s[2]=h*v+p*y+g*w,s[5]=h*d+p*m+g*M,s[8]=h*f+p*x+g*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],U=e[2],s=e[3],a=e[4],r=e[5],c=e[6],o=e[7],l=e[8];return t*a*l-t*r*o-i*s*l+i*r*c+U*s*o-U*a*c}invert(){let e=this.elements,t=e[0],i=e[1],U=e[2],s=e[3],a=e[4],r=e[5],c=e[6],o=e[7],l=e[8],u=l*a-r*o,h=r*c-l*s,p=o*s-a*c,g=t*u+i*h+U*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(U*o-l*i)*v,e[2]=(r*i-U*a)*v,e[3]=h*v,e[4]=(l*t-U*c)*v,e[5]=(U*s-r*t)*v,e[6]=p*v,e[7]=(i*c-o*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,U,s,a,r){let c=Math.cos(s),o=Math.sin(s);return this.set(i*c,i*o,-i*(c*a+o*r)+a+e,-U*o,U*c,-U*(-o*a+c*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply($a.makeScale(e,t)),this}rotate(e){return this.premultiply($a.makeRotation(-e)),this}translate(e,t){return this.premultiply($a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let U=0;U<9;U++)if(t[U]!==i[U])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$a=new Ce;_l={};Ol=new Ce().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ql=new Ce().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Os={[kn]:{transfer:Ur,primaries:sr,toReference:n=>n,fromReference:n=>n},[Vt]:{transfer:dt,primaries:sr,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[xr]:{transfer:Ur,primaries:rr,toReference:n=>n.applyMatrix3(ql),fromReference:n=>n.applyMatrix3(Ol)},[ko]:{transfer:dt,primaries:rr,toReference:n=>n.convertSRGBToLinear().applyMatrix3(ql),fromReference:n=>n.applyMatrix3(Ol).convertLinearToSRGB()}},_m=new Set([kn,xr]),st={enabled:!0,_workingColorSpace:kn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!_m.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Os[e].toReference,U=Os[t].fromReference;return U(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Os[n].primaries},getTransfer:function(n){return n===rn?Ur:Os[n].transfer}};cr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{tU===void 0&&(tU=or("canvas")),tU.width=e.width,tU.height=e.height;let i=tU.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=tU}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=or("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let U=i.getImageData(0,0,e.width,e.height),s=U.data;for(let a=0;a<s.length;a++)s[a]=xU(s[a]/255)*255;return i.putImageData(U,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xU(t[i]/255)*255):t[i]=xU(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Om=0,lr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=as(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},U=this.data;if(U!==null){let s;if(Array.isArray(U)){s=[];for(let a=0,r=U.length;a<r;a++)U[a].isDataTexture?s.push(Sa(U[a].image)):s.push(Sa(U[a]))}else s=Sa(U);i.url=s}return t||(e.images[this.uuid]=i),i}};qm=0,cn=class n extends vi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=dn,U=dn,s=sn,a=Gi,r=qn,c=mi,o=n.DEFAULT_ANISOTROPY,l=rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=as(),this.name="",this.source=new lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=U,this.magFilter=s,this.minFilter=a,this.anisotropy=o,this.format=r,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof l=="string"?this.colorSpace=l:(QU("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=l===Hi?Vt:rn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case Xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case Xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return QU("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Vt?Hi:Iu}set encoding(e){QU("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Hi?Vt:rn}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=mu;cn.DEFAULT_ANISOTROPY=1;De=class n{constructor(e=0,t=0,i=0,U=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=U}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,U){return this.x=e,this.y=t,this.z=i,this.w=U,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,U=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*U+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*U+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*U+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*U+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,U,s,c=e.elements,o=c[0],l=c[4],u=c[8],h=c[1],p=c[5],g=c[9],v=c[2],d=c[6],f=c[10];if(Math.abs(l-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(l+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+d)<.1&&Math.abs(o+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(o+1)/2,x=(p+1)/2,w=(f+1)/2,M=(l+h)/4,$=(u+v)/4,_=(g+d)/4;return m>x&&m>w?m<.01?(i=0,U=.707106781,s=.707106781):(i=Math.sqrt(m),U=M/i,s=$/i):x>w?x<.01?(i=.707106781,U=0,s=.707106781):(U=Math.sqrt(x),i=M/U,s=_/U):w<.01?(i=.707106781,U=.707106781,s=0):(s=Math.sqrt(w),i=$/s,U=_/s),this.set(i,U,s,t),this}let y=Math.sqrt((d-g)*(d-g)+(u-v)*(u-v)+(h-l)*(h-l));return Math.abs(y)<.001&&(y=1),this.x=(d-g)/y,this.y=(u-v)/y,this.z=(h-l)/y,this.w=Math.acos((o+p+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},no=class extends vi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new De(0,0,e,t),this.scissorTest=!1,this.viewport=new De(0,0,e,t);let U={width:e,height:t,depth:1};i.encoding!==void 0&&(QU("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Hi?Vt:rn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new cn(U,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new lr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends no{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ur=class extends cn{constructor(e=null,t=1,i=1,U=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:U},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},io=class extends cn{constructor(e=null,t=1,i=1,U=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:U},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pn=class{constructor(e=0,t=0,i=0,U=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=U}static slerpFlat(e,t,i,U,s,a,r){let c=i[U+0],o=i[U+1],l=i[U+2],u=i[U+3],h=s[a+0],p=s[a+1],g=s[a+2],v=s[a+3];if(r===0){e[t+0]=c,e[t+1]=o,e[t+2]=l,e[t+3]=u;return}if(r===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==h||o!==p||l!==g){let d=1-r,f=c*h+o*p+l*g+u*v,y=f>=0?1:-1,m=1-f*f;if(m>Number.EPSILON){let w=Math.sqrt(m),M=Math.atan2(w,f*y);d=Math.sin(d*M)/w,r=Math.sin(r*M)/w}let x=r*y;if(c=c*d+h*x,o=o*d+p*x,l=l*d+g*x,u=u*d+v*x,d===1-r){let w=1/Math.sqrt(c*c+o*o+l*l+u*u);c*=w,o*=w,l*=w,u*=w}}e[t]=c,e[t+1]=o,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,U,s,a){let r=i[U],c=i[U+1],o=i[U+2],l=i[U+3],u=s[a],h=s[a+1],p=s[a+2],g=s[a+3];return e[t]=r*g+l*u+c*p-o*h,e[t+1]=c*g+l*h+o*u-r*p,e[t+2]=o*g+l*p+r*h-c*u,e[t+3]=l*g-r*u-c*h-o*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,U){return this._x=e,this._y=t,this._z=i,this._w=U,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,U=e._y,s=e._z,a=e._order,r=Math.cos,c=Math.sin,o=r(i/2),l=r(U/2),u=r(s/2),h=c(i/2),p=c(U/2),g=c(s/2);switch(a){case"XYZ":this._x=h*l*u+o*p*g,this._y=o*p*u-h*l*g,this._z=o*l*g+h*p*u,this._w=o*l*u-h*p*g;break;case"YXZ":this._x=h*l*u+o*p*g,this._y=o*p*u-h*l*g,this._z=o*l*g-h*p*u,this._w=o*l*u+h*p*g;break;case"ZXY":this._x=h*l*u-o*p*g,this._y=o*p*u+h*l*g,this._z=o*l*g+h*p*u,this._w=o*l*u-h*p*g;break;case"ZYX":this._x=h*l*u-o*p*g,this._y=o*p*u+h*l*g,this._z=o*l*g-h*p*u,this._w=o*l*u+h*p*g;break;case"YZX":this._x=h*l*u+o*p*g,this._y=o*p*u+h*l*g,this._z=o*l*g-h*p*u,this._w=o*l*u-h*p*g;break;case"XZY":this._x=h*l*u-o*p*g,this._y=o*p*u-h*l*g,this._z=o*l*g+h*p*u,this._w=o*l*u+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,U=Math.sin(i);return this._x=e.x*U,this._y=e.y*U,this._z=e.z*U,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],U=t[4],s=t[8],a=t[1],r=t[5],c=t[9],o=t[2],l=t[6],u=t[10],h=i+r+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(l-c)*p,this._y=(s-o)*p,this._z=(a-U)*p}else if(i>r&&i>u){let p=2*Math.sqrt(1+i-r-u);this._w=(l-c)/p,this._x=.25*p,this._y=(U+a)/p,this._z=(s+o)/p}else if(r>u){let p=2*Math.sqrt(1+r-i-u);this._w=(s-o)/p,this._x=(U+a)/p,this._y=.25*p,this._z=(c+l)/p}else{let p=2*Math.sqrt(1+u-i-r);this._w=(a-U)/p,this._x=(s+o)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let U=Math.min(1,t/i);return this.slerp(e,U),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,U=e._y,s=e._z,a=e._w,r=t._x,c=t._y,o=t._z,l=t._w;return this._x=i*l+a*r+U*o-s*c,this._y=U*l+a*c+s*r-i*o,this._z=s*l+a*o+i*c-U*r,this._w=a*l-i*r-U*c-s*o,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,U=this._y,s=this._z,a=this._w,r=a*e._w+i*e._x+U*e._y+s*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=a,this._x=i,this._y=U,this._z=s,this;let c=1-r*r;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*U+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let o=Math.sqrt(c),l=Math.atan2(o,r),u=Math.sin((1-t)*l)/o,h=Math.sin(t*l)/o;return this._w=a*u+this._w*h,this._x=i*u+this._x*h,this._y=U*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),U=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(U),i*Math.sin(s),i*Math.cos(s),t*Math.sin(U))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,U=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*U,this.y=s[1]*t+s[4]*i+s[7]*U,this.z=s[2]*t+s[5]*i+s[8]*U,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,U=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*U+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*U+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*U+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*U+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,U=this.z,s=e.x,a=e.y,r=e.z,c=e.w,o=2*(a*U-r*i),l=2*(r*t-s*U),u=2*(s*i-a*t);return this.x=t+c*o+a*u-r*l,this.y=i+c*l+r*o-s*u,this.z=U+c*u+s*l-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,U=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*U,this.y=s[1]*t+s[5]*i+s[9]*U,this.z=s[2]*t+s[6]*i+s[10]*U,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,U=e.y,s=e.z,a=t.x,r=t.y,c=t.z;return this.x=U*c-s*r,this.y=s*a-i*c,this.z=i*r-U*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ta.copy(this).projectOnVector(e),this.sub(Ta)}reflect(e){return this.sub(Ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,U=this.z-e.z;return t*t+i*i+U*U}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let U=Math.sin(t)*e;return this.x=U*Math.sin(i),this.y=Math.cos(t)*e,this.z=U*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),U=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=U,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ta=new D,kl=new pn,zi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,r=s.count;a<r;a++)e.isMesh===!0?e.getVertexPosition(a,bn):bn.fromBufferAttribute(s,a),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qs.copy(i.boundingBox)),qs.applyMatrix4(e.matrixWorld),this.union(qs)}let U=e.children;for(let s=0,a=U.length;s<a;s++)this.expandByObject(U[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(KU),ks.subVectors(this.max,KU),nU.subVectors(e.a,KU),iU.subVectors(e.b,KU),UU.subVectors(e.c,KU),oi.subVectors(iU,nU),ci.subVectors(UU,iU),Fi.subVectors(nU,UU);let t=[0,-oi.z,oi.y,0,-ci.z,ci.y,0,-Fi.z,Fi.y,oi.z,0,-oi.x,ci.z,0,-ci.x,Fi.z,0,-Fi.x,-oi.y,oi.x,0,-ci.y,ci.x,0,-Fi.y,Fi.x,0];return!Fa(t,nU,iU,UU,ks)||(t=[1,0,0,0,1,0,0,0,1],!Fa(t,nU,iU,UU,ks))?!1:(Ns.crossVectors(oi,ci),t=[Ns.x,Ns.y,Ns.z],Fa(t,nU,iU,UU,ks))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},jn=[new D,new D,new D,new D,new D,new D,new D,new D],bn=new D,qs=new zi,nU=new D,iU=new D,UU=new D,oi=new D,ci=new D,Fi=new D,KU=new D,ks=new D,Ns=new D,bi=new D;km=new zi,JU=new D,ba=new D,ns=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):km.setFromPoints(e).getCenter(i);let U=0;for(let s=0,a=e.length;s<a;s++)U=Math.max(U,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(U),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;JU.subVectors(e,this.center);let t=JU.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),U=(i-this.radius)*.5;this.center.addScaledVector(JU,U/i),this.radius+=U}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(JU.copy(e.center).add(ba)),this.expandByPoint(JU.copy(e.center).sub(ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xn=new D,_a=new D,As=new D,li=new D,Oa=new D,Hs=new D,qa=new D,Uo=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,i,U){_a.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),li.copy(this.origin).sub(_a);let s=e.distanceTo(t)*.5,a=-this.direction.dot(As),r=li.dot(this.direction),c=-li.dot(As),o=li.lengthSq(),l=Math.abs(1-a*a),u,h,p,g;if(l>0)if(u=a*c-r,h=a*r-c,g=s*l,u>=0)if(h>=-g)if(h<=g){let v=1/l;u*=v,h*=v,p=u*(u+a*h+2*r)+h*(a*u+h+2*c)+o}else h=s,u=Math.max(0,-(a*h+r)),p=-u*u+h*(h+2*c)+o;else h=-s,u=Math.max(0,-(a*h+r)),p=-u*u+h*(h+2*c)+o;else h<=-g?(u=Math.max(0,-(-a*s+r)),h=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+h*(h+2*c)+o):h<=g?(u=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+o):(u=Math.max(0,-(a*s+r)),h=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+h*(h+2*c)+o);else h=a>0?-s:s,u=Math.max(0,-(a*h+r)),p=-u*u+h*(h+2*c)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,u),U&&U.copy(_a).addScaledVector(As,h),p}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);let i=Xn.dot(this.direction),U=Xn.dot(Xn)-i*i,s=e.radius*e.radius;if(U>s)return null;let a=Math.sqrt(s-U),r=i-a,c=i+a;return c<0?null:r<0?this.at(c,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,U,s,a,r,c,o=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,h=this.origin;return o>=0?(i=(e.min.x-h.x)*o,U=(e.max.x-h.x)*o):(i=(e.max.x-h.x)*o,U=(e.min.x-h.x)*o),l>=0?(s=(e.min.y-h.y)*l,a=(e.max.y-h.y)*l):(s=(e.max.y-h.y)*l,a=(e.min.y-h.y)*l),i>a||s>U||((s>i||isNaN(i))&&(i=s),(a<U||isNaN(U))&&(U=a),u>=0?(r=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(r=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),i>c||r>U)||((r>i||i!==i)&&(i=r),(c<U||U!==U)&&(U=c),U<0)?null:this.at(i>=0?i:U,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,i,U,s){Oa.subVectors(t,e),Hs.subVectors(i,e),qa.crossVectors(Oa,Hs);let a=this.direction.dot(qa),r;if(a>0){if(U)return null;r=1}else if(a<0)r=-1,a=-a;else return null;li.subVectors(this.origin,e);let c=r*this.direction.dot(Hs.crossVectors(li,Hs));if(c<0)return null;let o=r*this.direction.dot(Oa.cross(li));if(o<0||c+o>a)return null;let l=-r*li.dot(qa);return l<0?null:this.at(l/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class n{constructor(e,t,i,U,s,a,r,c,o,l,u,h,p,g,v,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,U,s,a,r,c,o,l,u,h,p,g,v,d)}set(e,t,i,U,s,a,r,c,o,l,u,h,p,g,v,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=U,f[1]=s,f[5]=a,f[9]=r,f[13]=c,f[2]=o,f[6]=l,f[10]=u,f[14]=h,f[3]=p,f[7]=g,f[11]=v,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,U=1/sU.setFromMatrixColumn(e,0).length(),s=1/sU.setFromMatrixColumn(e,1).length(),a=1/sU.setFromMatrixColumn(e,2).length();return t[0]=i[0]*U,t[1]=i[1]*U,t[2]=i[2]*U,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,U=e.y,s=e.z,a=Math.cos(i),r=Math.sin(i),c=Math.cos(U),o=Math.sin(U),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=a*l,p=a*u,g=r*l,v=r*u;t[0]=c*l,t[4]=-c*u,t[8]=o,t[1]=p+g*o,t[5]=h-v*o,t[9]=-r*c,t[2]=v-h*o,t[6]=g+p*o,t[10]=a*c}else if(e.order==="YXZ"){let h=c*l,p=c*u,g=o*l,v=o*u;t[0]=h+v*r,t[4]=g*r-p,t[8]=a*o,t[1]=a*u,t[5]=a*l,t[9]=-r,t[2]=p*r-g,t[6]=v+h*r,t[10]=a*c}else if(e.order==="ZXY"){let h=c*l,p=c*u,g=o*l,v=o*u;t[0]=h-v*r,t[4]=-a*u,t[8]=g+p*r,t[1]=p+g*r,t[5]=a*l,t[9]=v-h*r,t[2]=-a*o,t[6]=r,t[10]=a*c}else if(e.order==="ZYX"){let h=a*l,p=a*u,g=r*l,v=r*u;t[0]=c*l,t[4]=g*o-p,t[8]=h*o+v,t[1]=c*u,t[5]=v*o+h,t[9]=p*o-g,t[2]=-o,t[6]=r*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,p=a*o,g=r*c,v=r*o;t[0]=c*l,t[4]=v-h*u,t[8]=g*u+p,t[1]=u,t[5]=a*l,t[9]=-r*l,t[2]=-o*l,t[6]=p*u+g,t[10]=h-v*u}else if(e.order==="XZY"){let h=a*c,p=a*o,g=r*c,v=r*o;t[0]=c*l,t[4]=-u,t[8]=o*l,t[1]=h*u+v,t[5]=a*l,t[9]=p*u-g,t[2]=g*u-p,t[6]=r*l,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nm,e,Am)}lookAt(e,t,i){let U=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ui.crossVectors(i,hn),ui.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ui.crossVectors(i,hn)),ui.normalize(),Gs.crossVectors(hn,ui),U[0]=ui.x,U[4]=Gs.x,U[8]=hn.x,U[1]=ui.y,U[5]=Gs.y,U[9]=hn.y,U[2]=ui.z,U[6]=Gs.z,U[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,U=t.elements,s=this.elements,a=i[0],r=i[4],c=i[8],o=i[12],l=i[1],u=i[5],h=i[9],p=i[13],g=i[2],v=i[6],d=i[10],f=i[14],y=i[3],m=i[7],x=i[11],w=i[15],M=U[0],$=U[4],_=U[8],I=U[12],R=U[1],b=U[5],N=U[9],A=U[13],T=U[2],O=U[6],H=U[10],P=U[14],k=U[3],G=U[7],q=U[11],V=U[15];return s[0]=a*M+r*R+c*T+o*k,s[4]=a*$+r*b+c*O+o*G,s[8]=a*_+r*N+c*H+o*q,s[12]=a*I+r*A+c*P+o*V,s[1]=l*M+u*R+h*T+p*k,s[5]=l*$+u*b+h*O+p*G,s[9]=l*_+u*N+h*H+p*q,s[13]=l*I+u*A+h*P+p*V,s[2]=g*M+v*R+d*T+f*k,s[6]=g*$+v*b+d*O+f*G,s[10]=g*_+v*N+d*H+f*q,s[14]=g*I+v*A+d*P+f*V,s[3]=y*M+m*R+x*T+w*k,s[7]=y*$+m*b+x*O+w*G,s[11]=y*_+m*N+x*H+w*q,s[15]=y*I+m*A+x*P+w*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],U=e[8],s=e[12],a=e[1],r=e[5],c=e[9],o=e[13],l=e[2],u=e[6],h=e[10],p=e[14],g=e[3],v=e[7],d=e[11],f=e[15];return g*(+s*c*u-U*o*u-s*r*h+i*o*h+U*r*p-i*c*p)+v*(+t*c*p-t*o*h+s*a*h-U*a*p+U*o*l-s*c*l)+d*(+t*o*u-t*r*p-s*a*u+i*a*p+s*r*l-i*o*l)+f*(-U*r*l-t*c*u+t*r*h+U*a*u-i*a*h+i*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let U=this.elements;return e.isVector3?(U[12]=e.x,U[13]=e.y,U[14]=e.z):(U[12]=e,U[13]=t,U[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],U=e[2],s=e[3],a=e[4],r=e[5],c=e[6],o=e[7],l=e[8],u=e[9],h=e[10],p=e[11],g=e[12],v=e[13],d=e[14],f=e[15],y=u*d*o-v*h*o+v*c*p-r*d*p-u*c*f+r*h*f,m=g*h*o-l*d*o-g*c*p+a*d*p+l*c*f-a*h*f,x=l*v*o-g*u*o+g*r*p-a*v*p-l*r*f+a*u*f,w=g*u*c-l*v*c-g*r*h+a*v*h+l*r*d-a*u*d,M=t*y+i*m+U*x+s*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/M;return e[0]=y*$,e[1]=(v*h*s-u*d*s-v*U*p+i*d*p+u*U*f-i*h*f)*$,e[2]=(r*d*s-v*c*s+v*U*o-i*d*o-r*U*f+i*c*f)*$,e[3]=(u*c*s-r*h*s-u*U*o+i*h*o+r*U*p-i*c*p)*$,e[4]=m*$,e[5]=(l*d*s-g*h*s+g*U*p-t*d*p-l*U*f+t*h*f)*$,e[6]=(g*c*s-a*d*s-g*U*o+t*d*o+a*U*f-t*c*f)*$,e[7]=(a*h*s-l*c*s+l*U*o-t*h*o-a*U*p+t*c*p)*$,e[8]=x*$,e[9]=(g*u*s-l*v*s-g*i*p+t*v*p+l*i*f-t*u*f)*$,e[10]=(a*v*s-g*r*s+g*i*o-t*v*o-a*i*f+t*r*f)*$,e[11]=(l*r*s-a*u*s-l*i*o+t*u*o+a*i*p-t*r*p)*$,e[12]=w*$,e[13]=(l*v*U-g*u*U+g*i*h-t*v*h-l*i*d+t*u*d)*$,e[14]=(g*r*U-a*v*U-g*i*c+t*v*c+a*i*d-t*r*d)*$,e[15]=(a*u*U-l*r*U+l*i*c-t*u*c-a*i*h+t*r*h)*$,this}scale(e){let t=this.elements,i=e.x,U=e.y,s=e.z;return t[0]*=i,t[4]*=U,t[8]*=s,t[1]*=i,t[5]*=U,t[9]*=s,t[2]*=i,t[6]*=U,t[10]*=s,t[3]*=i,t[7]*=U,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],U=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,U))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),U=Math.sin(t),s=1-i,a=e.x,r=e.y,c=e.z,o=s*a,l=s*r;return this.set(o*a+i,o*r-U*c,o*c+U*r,0,o*r+U*c,l*r+i,l*c-U*a,0,o*c-U*r,l*c+U*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,U,s,a){return this.set(1,i,s,0,e,1,a,0,t,U,1,0,0,0,0,1),this}compose(e,t,i){let U=this.elements,s=t._x,a=t._y,r=t._z,c=t._w,o=s+s,l=a+a,u=r+r,h=s*o,p=s*l,g=s*u,v=a*l,d=a*u,f=r*u,y=c*o,m=c*l,x=c*u,w=i.x,M=i.y,$=i.z;return U[0]=(1-(v+f))*w,U[1]=(p+x)*w,U[2]=(g-m)*w,U[3]=0,U[4]=(p-x)*M,U[5]=(1-(h+f))*M,U[6]=(d+y)*M,U[7]=0,U[8]=(g+m)*$,U[9]=(d-y)*$,U[10]=(1-(h+v))*$,U[11]=0,U[12]=e.x,U[13]=e.y,U[14]=e.z,U[15]=1,this}decompose(e,t,i){let U=this.elements,s=sU.set(U[0],U[1],U[2]).length(),a=sU.set(U[4],U[5],U[6]).length(),r=sU.set(U[8],U[9],U[10]).length();this.determinant()<0&&(s=-s),e.x=U[12],e.y=U[13],e.z=U[14],_n.copy(this);let o=1/s,l=1/a,u=1/r;return _n.elements[0]*=o,_n.elements[1]*=o,_n.elements[2]*=o,_n.elements[4]*=l,_n.elements[5]*=l,_n.elements[6]*=l,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,t.setFromRotationMatrix(_n),i.x=s,i.y=a,i.z=r,this}makePerspective(e,t,i,U,s,a,r=Ui){let c=this.elements,o=2*s/(t-e),l=2*s/(i-U),u=(t+e)/(t-e),h=(i+U)/(i-U),p,g;if(r===Ui)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(r===ar)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=o,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,U,s,a,r=Ui){let c=this.elements,o=1/(t-e),l=1/(i-U),u=1/(a-s),h=(t+e)*o,p=(i+U)*l,g,v;if(r===Ui)g=(a+s)*u,v=-2*u;else if(r===ar)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=2*o,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let U=0;U<16;U++)if(t[U]!==i[U])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},sU=new D,_n=new Rt,Nm=new D(0,0,0),Am=new D(1,1,1),ui=new D,Gs=new D,hn=new D,Nl=new Rt,Al=new pn,EU=class n{constructor(e=0,t=0,i=0,U=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=U}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,U=this._order){return this._x=e,this._y=t,this._z=i,this._order=U,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let U=e.elements,s=U[0],a=U[4],r=U[8],c=U[1],o=U[5],l=U[9],u=U[2],h=U[6],p=U[10];switch(t){case"XYZ":this._y=Math.asin(Dt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(Dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,o),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,o),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Al.setFromEuler(this),this.setFromQuaternion(Al,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};EU.DEFAULT_ORDER="XYZ";hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hm=0,Hl=new D,rU=new pn,Bn=new Rt,zs=new D,YU=new D,Gm=new D,zm=new pn,Gl=new D(1,0,0),zl=new D(0,1,0),Vl=new D(0,0,1),Vm={type:"added"},Pm={type:"removed"},An=class n extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new EU,i=new pn,U=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:U},modelViewMatrix:{value:new Rt},normalMatrix:{value:new Ce}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rU.setFromAxisAngle(e,t),this.quaternion.multiply(rU),this}rotateOnWorldAxis(e,t){return rU.setFromAxisAngle(e,t),this.quaternion.premultiply(rU),this}rotateX(e){return this.rotateOnAxis(Gl,e)}rotateY(e){return this.rotateOnAxis(zl,e)}rotateZ(e){return this.rotateOnAxis(Vl,e)}translateOnAxis(e,t){return Hl.copy(e).applyQuaternion(this.quaternion),this.position.add(Hl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gl,e)}translateY(e){return this.translateOnAxis(zl,e)}translateZ(e){return this.translateOnAxis(Vl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zs.copy(e):zs.set(e,t,i);let U=this.parent;this.updateWorldMatrix(!0,!1),YU.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(YU,zs,this.up):Bn.lookAt(zs,YU,this.up),this.quaternion.setFromRotationMatrix(Bn),U&&(Bn.extractRotation(U.matrixWorld),rU.setFromRotationMatrix(Bn),this.quaternion.premultiply(rU.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Vm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,U=this.children.length;i<U;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let U=this.children;for(let s=0,a=U.length;s<a;s++)U[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(YU,e,Gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(YU,zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,U=t.length;i<U;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,U=t.length;i<U;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,U=t.length;i<U;i++){let s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let U=this.children;for(let s=0,a=U.length;s<a;s++){let r=U[s];r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let U={};U.uuid=this.uuid,U.type=this.type,this.name!==""&&(U.name=this.name),this.castShadow===!0&&(U.castShadow=!0),this.receiveShadow===!0&&(U.receiveShadow=!0),this.visible===!1&&(U.visible=!1),this.frustumCulled===!1&&(U.frustumCulled=!1),this.renderOrder!==0&&(U.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(U.userData=this.userData),U.layers=this.layers.mask,U.matrix=this.matrix.toArray(),U.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(U.matrixAutoUpdate=!1),this.isInstancedMesh&&(U.type="InstancedMesh",U.count=this.count,U.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(U.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(U.type="BatchedMesh",U.perObjectFrustumCulled=this.perObjectFrustumCulled,U.sortObjects=this.sortObjects,U.drawRanges=this._drawRanges,U.reservedRanges=this._reservedRanges,U.visibility=this._visibility,U.active=this._active,U.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),U.maxGeometryCount=this._maxGeometryCount,U.maxVertexCount=this._maxVertexCount,U.maxIndexCount=this._maxIndexCount,U.geometryInitialized=this._geometryInitialized,U.geometryCount=this._geometryCount,U.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(U.boundingSphere={center:U.boundingSphere.center.toArray(),radius:U.boundingSphere.radius}),this.boundingBox!==null&&(U.boundingBox={min:U.boundingBox.min.toArray(),max:U.boundingBox.max.toArray()}));function s(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?U.background=this.background.toJSON():this.background.isTexture&&(U.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(U.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){U.geometry=s(e.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let c=r.shapes;if(Array.isArray(c))for(let o=0,l=c.length;o<l;o++){let u=c[o];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(U.bindMode=this.bindMode,U.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),U.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let c=0,o=this.material.length;c<o;c++)r.push(s(e.materials,this.material[c]));U.material=r}else U.material=s(e.materials,this.material);if(this.children.length>0){U.children=[];for(let r=0;r<this.children.length;r++)U.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){U.animations=[];for(let r=0;r<this.animations.length;r++){let c=this.animations[r];U.animations.push(s(e.animations,c))}}if(t){let r=a(e.geometries),c=a(e.materials),o=a(e.textures),l=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);r.length>0&&(i.geometries=r),c.length>0&&(i.materials=c),o.length>0&&(i.textures=o),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=U,i;function a(r){let c=[];for(let o in r){let l=r[o];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let U=e.children[i];this.add(U.clone())}return this}};An.DEFAULT_UP=new D(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;On=new D,ei=new D,ka=new D,ti=new D,aU=new D,oU=new D,Pl=new D,Na=new D,Aa=new D,Ha=new D,Vs=!1,mU=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,U){U.subVectors(i,t),On.subVectors(e,t),U.cross(On);let s=U.lengthSq();return s>0?U.multiplyScalar(1/Math.sqrt(s)):U.set(0,0,0)}static getBarycoord(e,t,i,U,s){On.subVectors(U,t),ei.subVectors(i,t),ka.subVectors(e,t);let a=On.dot(On),r=On.dot(ei),c=On.dot(ka),o=ei.dot(ei),l=ei.dot(ka),u=a*o-r*r;if(u===0)return s.set(0,0,0),null;let h=1/u,p=(o*c-r*l)*h,g=(a*l-r*c)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,U){return this.getBarycoord(e,t,i,U,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getUV(e,t,i,U,s,a,r,c){return Vs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Vs=!0),this.getInterpolation(e,t,i,U,s,a,r,c)}static getInterpolation(e,t,i,U,s,a,r,c){return this.getBarycoord(e,t,i,U,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ti.x),c.addScaledVector(a,ti.y),c.addScaledVector(r,ti.z),c)}static isFrontFacing(e,t,i,U){return On.subVectors(i,t),ei.subVectors(e,t),On.cross(ei).dot(U)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,U){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[U]),this}setFromAttributeAndIndices(e,t,i,U){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,U),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),On.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,U,s){return Vs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Vs=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,U,s)}getInterpolation(e,t,i,U,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,U,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,U=this.b,s=this.c,a,r;aU.subVectors(U,i),oU.subVectors(s,i),Na.subVectors(e,i);let c=aU.dot(Na),o=oU.dot(Na);if(c<=0&&o<=0)return t.copy(i);Aa.subVectors(e,U);let l=aU.dot(Aa),u=oU.dot(Aa);if(l>=0&&u<=l)return t.copy(U);let h=c*u-l*o;if(h<=0&&c>=0&&l<=0)return a=c/(c-l),t.copy(i).addScaledVector(aU,a);Ha.subVectors(e,s);let p=aU.dot(Ha),g=oU.dot(Ha);if(g>=0&&p<=g)return t.copy(s);let v=p*o-c*g;if(v<=0&&o>=0&&g<=0)return r=o/(o-g),t.copy(i).addScaledVector(oU,r);let d=l*g-p*u;if(d<=0&&u-l>=0&&p-g>=0)return Pl.subVectors(s,U),r=(u-l)/(u-l+(p-g)),t.copy(U).addScaledVector(Pl,r);let f=1/(d+v+h);return a=v*f,r=h*f,t.copy(i).addScaledVector(aU,a).addScaledVector(oU,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ps={h:0,s:0,l:0};tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let U=e;U&&U.isColor?this.copy(U):typeof U=="number"?this.setHex(U):typeof U=="string"&&this.setStyle(U)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,U=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,U),this}setHSL(e,t,i,U=st.workingColorSpace){if(e=Fm(e,1),t=Dt(t,0,1),i=Dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ga(a,s,e+1/3),this.g=Ga(a,s,e),this.b=Ga(a,s,e-1/3)}return st.toWorkingColorSpace(this,U),this}setStyle(e,t=Vt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let U;if(U=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=U[1],r=U[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(U=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=U[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let i=Su[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xU(e.r),this.g=xU(e.g),this.b=xU(e.b),this}copyLinearToSRGB(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return st.fromWorkingColorSpace(Ct.copy(this),e),Math.round(Dt(Ct.r*255,0,255))*65536+Math.round(Dt(Ct.g*255,0,255))*256+Math.round(Dt(Ct.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Ct.copy(this),t);let i=Ct.r,U=Ct.g,s=Ct.b,a=Math.max(i,U,s),r=Math.min(i,U,s),c,o,l=(r+a)/2;if(r===a)c=0,o=0;else{let u=a-r;switch(o=l<=.5?u/(a+r):u/(2-a-r),a){case i:c=(U-s)/u+(U<s?6:0);break;case U:c=(s-i)/u+2;break;case s:c=(i-U)/u+4;break}c/=6}return e.h=c,e.s=o,e.l=l,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=Vt){st.fromWorkingColorSpace(Ct.copy(this),e);let t=Ct.r,i=Ct.g,U=Ct.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${U.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(U*255)})`}offsetHSL(e,t,i){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Ps);let i=Ia(hi.h,Ps.h,t),U=Ia(hi.s,Ps.s,t),s=Ia(hi.l,Ps.l,t);return this.setHSL(i,U,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,U=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*U,this.g=s[1]*t+s[4]*i+s[7]*U,this.b=s[2]*t+s[5]*i+s[8]*U,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ct=new tt;tt.NAMES=Su;Lm=0,SU=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=as(),this.name="",this.type="Material",this.blending=yU,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=BU,this.blendDst=ot,this.blendEquation=Ln,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=wU,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eU,this.stencilZFail=eU,this.stencilZPass=eU,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let U=this[t];if(U===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}U&&U.isColor?U.set(i):U&&U.isVector3&&i&&i.isVector3?U.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yU&&(i.blending=this.blending),this.side!==gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==BU&&(i.blendSrc=this.blendSrc),this.blendDst!==ot&&(i.blendDst=this.blendDst),this.blendEquation!==Ln&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wU&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==eU&&(i.stencilFail=this.stencilFail),this.stencilZFail!==eU&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==eU&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function U(s){let a=[];for(let r in s){let c=s[r];delete c.metadata,a.push(c)}return a}if(t){let s=U(e.textures),a=U(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let U=t.length;i=new Array(U);for(let s=0;s!==U;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fr=class extends SU{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ft=new D,Ls=new We,yt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let U=0,s=this.itemSize;U<s;U++)this.array[e+U]=t.array[i+U];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ls.fromBufferAttribute(this,t),Ls.applyMatrix3(e),this.setXY(t,Ls.x,Ls.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=DU(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Un(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=DU(t,this.array)),t}setX(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=DU(t,this.array)),t}setY(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=DU(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=DU(t,this.array)),t}setW(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),i=Un(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,U){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),i=Un(i,this.array),U=Un(U,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=U,this}setXYZW(e,t,i,U,s){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),i=Un(i,this.array),U=Un(U,this.array),s=Un(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=U,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tl&&(e.usage=this.usage),e}},TU=class extends yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},FU=class extends yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},it=class extends yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Zm=0,wn=new Rt,za=new An,cU=new D,fn=new zi,WU=new zi,Gt=new D,pt=class n extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eu(e)?FU:TU)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ce().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let U=this.attributes.tangent;return U!==void 0&&(U.transformDirection(e),U.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return za.lookAt(e),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cU).negate(),this.translate(cU.x,cU.y,cU.z),this}setFromPoints(e){let t=[];for(let i=0,U=e.length;i<U;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new it(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,U=t.length;i<U;i++){let s=t[i];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let r=t[s];WU.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(fn.min,WU.min),fn.expandByPoint(Gt),Gt.addVectors(fn.max,WU.max),fn.expandByPoint(Gt)):(fn.expandByPoint(WU.min),fn.expandByPoint(WU.max))}fn.getCenter(i);let U=0;for(let s=0,a=e.count;s<a;s++)Gt.fromBufferAttribute(e,s),U=Math.max(U,i.distanceToSquared(Gt));if(t)for(let s=0,a=t.length;s<a;s++){let r=t[s],c=this.morphTargetsRelative;for(let o=0,l=r.count;o<l;o++)Gt.fromBufferAttribute(r,o),c&&(cU.fromBufferAttribute(e,o),Gt.add(cU)),U=Math.max(U,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(U),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,U=t.position.array,s=t.normal.array,a=t.uv.array,r=U.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*r),4));let c=this.getAttribute("tangent").array,o=[],l=[];for(let R=0;R<r;R++)o[R]=new D,l[R]=new D;let u=new D,h=new D,p=new D,g=new We,v=new We,d=new We,f=new D,y=new D;function m(R,b,N){u.fromArray(U,R*3),h.fromArray(U,b*3),p.fromArray(U,N*3),g.fromArray(a,R*2),v.fromArray(a,b*2),d.fromArray(a,N*2),h.sub(u),p.sub(u),v.sub(g),d.sub(g);let A=1/(v.x*d.y-d.x*v.y);isFinite(A)&&(f.copy(h).multiplyScalar(d.y).addScaledVector(p,-v.y).multiplyScalar(A),y.copy(p).multiplyScalar(v.x).addScaledVector(h,-d.x).multiplyScalar(A),o[R].add(f),o[b].add(f),o[N].add(f),l[R].add(y),l[b].add(y),l[N].add(y))}let x=this.groups;x.length===0&&(x=[{start:0,count:i.length}]);for(let R=0,b=x.length;R<b;++R){let N=x[R],A=N.start,T=N.count;for(let O=A,H=A+T;O<H;O+=3)m(i[O+0],i[O+1],i[O+2])}let w=new D,M=new D,$=new D,_=new D;function I(R){$.fromArray(s,R*3),_.copy($);let b=o[R];w.copy(b),w.sub($.multiplyScalar($.dot(b))).normalize(),M.crossVectors(_,b);let A=M.dot(l[R])<0?-1:1;c[R*4]=w.x,c[R*4+1]=w.y,c[R*4+2]=w.z,c[R*4+3]=A}for(let R=0,b=x.length;R<b;++R){let N=x[R],A=N.start,T=N.count;for(let O=A,H=A+T;O<H;O+=3)I(i[O+0]),I(i[O+1]),I(i[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let U=new D,s=new D,a=new D,r=new D,c=new D,o=new D,l=new D,u=new D;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),v=e.getX(h+1),d=e.getX(h+2);U.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,d),l.subVectors(a,s),u.subVectors(U,s),l.cross(u),r.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),o.fromBufferAttribute(i,d),r.add(l),c.add(l),o.add(l),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(d,o.x,o.y,o.z)}else for(let h=0,p=t.count;h<p;h+=3)U.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),l.subVectors(a,s),u.subVectors(U,s),l.cross(u),i.setXYZ(h+0,l.x,l.y,l.z),i.setXYZ(h+1,l.x,l.y,l.z),i.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(r,c){let o=r.array,l=r.itemSize,u=r.normalized,h=new o.constructor(c.length*l),p=0,g=0;for(let v=0,d=c.length;v<d;v++){r.isInterleavedBufferAttribute?p=c[v]*r.data.stride+r.offset:p=c[v]*l;for(let f=0;f<l;f++)h[g++]=o[p++]}return new yt(h,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,U=this.attributes;for(let r in U){let c=U[r],o=e(c,i);t.setAttribute(r,o)}let s=this.morphAttributes;for(let r in s){let c=[],o=s[r];for(let l=0,u=o.length;l<u;l++){let h=o[l],p=e(h,i);c.push(p)}t.morphAttributes[r]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let r=0,c=a.length;r<c;r++){let o=a[r];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let o=i[c];e.data.attributes[c]=o.toJSON(e.data)}let U={},s=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],l=[];for(let u=0,h=o.length;u<h;u++){let p=o[u];l.push(p.toJSON(e.data))}l.length>0&&(U[c]=l,s=!0)}s&&(e.data.morphAttributes=U,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let U=e.attributes;for(let o in U){let l=U[o];this.setAttribute(o,l.clone(t))}let s=e.morphAttributes;for(let o in s){let l=[],u=s[o];for(let h=0,p=u.length;h<p;h++)l.push(u[h].clone(t));this.morphAttributes[o]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}let r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ll=new Rt,_i=new Uo,Zs=new ns,Zl=new D,lU=new D,uU=new D,hU=new D,Va=new D,Cs=new D,Ds=new We,Ks=new We,Js=new We,Cl=new D,Dl=new D,Kl=new D,Ys=new D,Ws=new D,Me=class extends An{constructor(e=new pt,t=new fr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let U=t[i[0]];if(U!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=U.length;s<a;s++){let r=U[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(e,t){let i=this.geometry,U=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(U,e);let r=this.morphTargetInfluences;if(s&&r){Cs.set(0,0,0);for(let c=0,o=s.length;c<o;c++){let l=r[c],u=s[c];l!==0&&(Va.fromBufferAttribute(u,e),a?Cs.addScaledVector(Va,l):Cs.addScaledVector(Va.sub(t),l))}t.add(Cs)}return t}raycast(e,t){let i=this.geometry,U=this.material,s=this.matrixWorld;U!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zs.copy(i.boundingSphere),Zs.applyMatrix4(s),_i.copy(e.ray).recast(e.near),!(Zs.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Zs,Zl)===null||_i.origin.distanceToSquared(Zl)>(e.far-e.near)**2))&&(Ll.copy(s).invert(),_i.copy(e.ray).applyMatrix4(Ll),!(i.boundingBox!==null&&_i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,i){let U,s=this.geometry,a=this.material,r=s.index,c=s.attributes.position,o=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,h=s.groups,p=s.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let d=h[g],f=a[d.materialIndex],y=Math.max(d.start,p.start),m=Math.min(r.count,Math.min(d.start+d.count,p.start+p.count));for(let x=y,w=m;x<w;x+=3){let M=r.getX(x),$=r.getX(x+1),_=r.getX(x+2);U=Qs(this,f,e,i,o,l,u,M,$,_),U&&(U.faceIndex=Math.floor(x/3),U.face.materialIndex=d.materialIndex,t.push(U))}}else{let g=Math.max(0,p.start),v=Math.min(r.count,p.start+p.count);for(let d=g,f=v;d<f;d+=3){let y=r.getX(d),m=r.getX(d+1),x=r.getX(d+2);U=Qs(this,a,e,i,o,l,u,y,m,x),U&&(U.faceIndex=Math.floor(d/3),t.push(U))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let d=h[g],f=a[d.materialIndex],y=Math.max(d.start,p.start),m=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let x=y,w=m;x<w;x+=3){let M=x,$=x+1,_=x+2;U=Qs(this,f,e,i,o,l,u,M,$,_),U&&(U.faceIndex=Math.floor(x/3),U.face.materialIndex=d.materialIndex,t.push(U))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let d=g,f=v;d<f;d+=3){let y=d,m=d+1,x=d+2;U=Qs(this,a,e,i,o,l,u,y,m,x),U&&(U.faceIndex=Math.floor(d/3),t.push(U))}}}};is=class n extends pt{constructor(e=1,t=1,i=1,U=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:U,heightSegments:s,depthSegments:a};let r=this;U=Math.floor(U),s=Math.floor(s),a=Math.floor(a);let c=[],o=[],l=[],u=[],h=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,U,a,2),g("x","z","y",1,-1,e,i,-t,U,a,3),g("x","y","z",1,-1,e,t,i,U,s,4),g("x","y","z",-1,-1,e,t,-i,U,s,5),this.setIndex(c),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(u,2));function g(v,d,f,y,m,x,w,M,$,_,I){let R=x/$,b=w/_,N=x/2,A=w/2,T=M/2,O=$+1,H=_+1,P=0,k=0,G=new D;for(let q=0;q<H;q++){let V=q*b-A;for(let K=0;K<O;K++){let Z=K*R-N;G[v]=Z*y,G[d]=V*m,G[f]=T,o.push(G.x,G.y,G.z),G[v]=0,G[d]=0,G[f]=M>0?1:-1,l.push(G.x,G.y,G.z),u.push(K/$),u.push(1-q/_),P+=1}}for(let q=0;q<_;q++)for(let V=0;V<$;V++){let K=h+V+O*q,Z=h+V+O*(q+1),W=h+(V+1)+O*(q+1),ee=h+(V+1)+O*q;c.push(K,Z,ee),c.push(Z,W,ee),k+=6}r.addGroup(p,k,I),p+=k,h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Km={clone:bU,merge:Xt},Jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends SU{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jm,this.fragmentShader=Ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bU(e.uniforms),this.uniformsGroups=Dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let U in this.uniforms){let a=this.uniforms[U].value;a&&a.isTexture?t.uniforms[U]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[U]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[U]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[U]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[U]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[U]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[U]={type:"m4",value:a.toArray()}:t.uniforms[U]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let U in this.extensions)this.extensions[U]===!0&&(i[U]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},_U=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},en=class extends _U{constructor(e=50,t=1,i=.1,U=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=U,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,U,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=U,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ra*.5*this.fov)/this.zoom,i=2*t,U=this.aspect*i,s=-.5*U,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;s+=a.offsetX*U/c,t-=a.offsetY*i/o,U*=a.width/c,i*=a.height/o}let r=this.filmOffset;r!==0&&(s+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+U,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fU=-90,dU=1,so=class extends An{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let U=new en(fU,dU,e,t);U.layers=this.layers,this.add(U);let s=new en(fU,dU,e,t);s.layers=this.layers,this.add(s);let a=new en(fU,dU,e,t);a.layers=this.layers,this.add(a);let r=new en(fU,dU,e,t);r.layers=this.layers,this.add(r);let c=new en(fU,dU,e,t);c.layers=this.layers,this.add(c);let o=new en(fU,dU,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,U,s,a,r,c]=t;for(let o of t)this.remove(o);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),U.up.set(0,1,0),U.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),U.up.set(0,-1,0),U.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:U}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,r,c,o,l]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,U),e.render(t,s),e.setRenderTarget(i,1,U),e.render(t,a),e.setRenderTarget(i,2,U),e.render(t,r),e.setRenderTarget(i,3,U),e.render(t,c),e.setRenderTarget(i,4,U),e.render(t,o),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,U),e.render(t,l),e.setRenderTarget(u,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},dr=class extends cn{constructor(e,t,i,U,s,a,r,c,o,l){e=e!==void 0?e:[],t=t!==void 0?t:RU,super(e,t,i,U,s,a,r,c,o,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ro=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},U=[i,i,i,i,i,i];t.encoding!==void 0&&(QU("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Hi?Vt:rn),this.texture=new dr(U,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},U=new is(5,5,5),s=new we({name:"CubemapFromEquirect",uniforms:bU(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:on});s.uniforms.tEquirect.value=t;let a=new Me(U,s),r=t.minFilter;return t.minFilter===Gi&&(t.minFilter=sn),new so(1,10,this).update(e,a),t.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,U){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,U);e.setRenderTarget(s)}},Pa=new D,Wm=new D,Qm=new Ce,ii=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,U){return this.normal.set(e,t,i),this.constant=U,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let U=Pa.subVectors(i,t).cross(Wm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(U,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Pa),U=this.normal.dot(i);if(U===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/U;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Qm.getNormalMatrix(e),U=this.coplanarPoint(Pa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-U.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new ns,js=new D,pr=class{constructor(e=new ii,t=new ii,i=new ii,U=new ii,s=new ii,a=new ii){this.planes=[e,t,i,U,s,a]}set(e,t,i,U,s,a){let r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(i),r[3].copy(U),r[4].copy(s),r[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ui){let i=this.planes,U=e.elements,s=U[0],a=U[1],r=U[2],c=U[3],o=U[4],l=U[5],u=U[6],h=U[7],p=U[8],g=U[9],v=U[10],d=U[11],f=U[12],y=U[13],m=U[14],x=U[15];if(i[0].setComponents(c-s,h-o,d-p,x-f).normalize(),i[1].setComponents(c+s,h+o,d+p,x+f).normalize(),i[2].setComponents(c+a,h+l,d+g,x+y).normalize(),i[3].setComponents(c-a,h-l,d-g,x-y).normalize(),i[4].setComponents(c-r,h-u,d-v,x-m).normalize(),t===Ui)i[5].setComponents(c+r,h+u,d+v,x+m).normalize();else if(t===ar)i[5].setComponents(r,u,v,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,i=e.center,U=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<U)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let U=t[i];if(js.x=U.normal.x>0?e.max.x:e.min.x,js.y=U.normal.y>0?e.max.y:e.min.y,js.z=U.normal.z>0?e.max.z:e.min.z,U.distanceToPoint(js)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Jt=class n extends pt{constructor(e=1,t=1,i=1,U=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:U};let s=e/2,a=t/2,r=Math.floor(i),c=Math.floor(U),o=r+1,l=c+1,u=e/r,h=t/c,p=[],g=[],v=[],d=[];for(let f=0;f<l;f++){let y=f*h-a;for(let m=0;m<o;m++){let x=m*u-s;g.push(x,-y,0),v.push(0,0,1),d.push(m/r),d.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<r;y++){let m=y+o*f,x=y+o*(f+1),w=y+1+o*(f+1),M=y+1+o*f;p.push(m,x,M),p.push(x,w,M)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,u0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,h0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,M0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,w0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,R0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,b0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,V0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,D0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,j0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,X0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,e1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,U1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,s1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,o1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,f1=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,d1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,p1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,m1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,M1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,S1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,N1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,A1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,H1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,P1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,D1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,K1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Q1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ug=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,sg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,rg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ug=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ig=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Eg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Fg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ve={alphahash_fragment:Xm,alphahash_pars_fragment:Bm,alphamap_fragment:e0,alphamap_pars_fragment:t0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:U0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:a0,begin_vertex:o0,beginnormal_vertex:c0,bsdfs:l0,iridescence_fragment:u0,bumpmap_pars_fragment:h0,clipping_planes_fragment:f0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:v0,color_pars_vertex:y0,color_vertex:x0,common:M0,cube_uv_reflection_fragment:w0,defaultnormal_vertex:R0,displacementmap_pars_vertex:I0,displacementmap_vertex:$0,emissivemap_fragment:E0,emissivemap_pars_fragment:S0,colorspace_fragment:T0,colorspace_pars_fragment:F0,envmap_fragment:b0,envmap_common_pars_fragment:_0,envmap_pars_fragment:O0,envmap_pars_vertex:q0,envmap_physical_pars_fragment:D0,envmap_vertex:k0,fog_vertex:N0,fog_pars_vertex:A0,fog_fragment:H0,fog_pars_fragment:G0,gradientmap_pars_fragment:z0,lightmap_fragment:V0,lightmap_pars_fragment:P0,lights_lambert_fragment:L0,lights_lambert_pars_fragment:Z0,lights_pars_begin:C0,lights_toon_fragment:K0,lights_toon_pars_fragment:J0,lights_phong_fragment:Y0,lights_phong_pars_fragment:W0,lights_physical_fragment:Q0,lights_physical_pars_fragment:j0,lights_fragment_begin:X0,lights_fragment_maps:B0,lights_fragment_end:e1,logdepthbuf_fragment:t1,logdepthbuf_pars_fragment:n1,logdepthbuf_pars_vertex:i1,logdepthbuf_vertex:U1,map_fragment:s1,map_pars_fragment:r1,map_particle_fragment:a1,map_particle_pars_fragment:o1,metalnessmap_fragment:c1,metalnessmap_pars_fragment:l1,morphcolor_vertex:u1,morphnormal_vertex:h1,morphtarget_pars_vertex:f1,morphtarget_vertex:d1,normal_fragment_begin:p1,normal_fragment_maps:m1,normal_pars_fragment:g1,normal_pars_vertex:v1,normal_vertex:y1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:M1,clearcoat_normal_fragment_maps:w1,clearcoat_pars_fragment:R1,iridescence_pars_fragment:I1,opaque_fragment:$1,packing:E1,premultiplied_alpha_fragment:S1,project_vertex:T1,dithering_fragment:F1,dithering_pars_fragment:b1,roughnessmap_fragment:_1,roughnessmap_pars_fragment:O1,shadowmap_pars_fragment:q1,shadowmap_pars_vertex:k1,shadowmap_vertex:N1,shadowmask_pars_fragment:A1,skinbase_vertex:H1,skinning_pars_vertex:G1,skinning_vertex:z1,skinnormal_vertex:V1,specularmap_fragment:P1,specularmap_pars_fragment:L1,tonemapping_fragment:Z1,tonemapping_pars_fragment:C1,transmission_fragment:D1,transmission_pars_fragment:K1,uv_pars_fragment:J1,uv_pars_vertex:Y1,uv_vertex:W1,worldpos_vertex:Q1,background_vert:j1,background_frag:X1,backgroundCube_vert:B1,backgroundCube_frag:eg,cube_vert:tg,cube_frag:ng,depth_vert:ig,depth_frag:Ug,distanceRGBA_vert:sg,distanceRGBA_frag:rg,equirect_vert:ag,equirect_frag:og,linedashed_vert:cg,linedashed_frag:lg,meshbasic_vert:ug,meshbasic_frag:hg,meshlambert_vert:fg,meshlambert_frag:dg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:vg,meshphong_vert:yg,meshphong_frag:xg,meshphysical_vert:Mg,meshphysical_frag:wg,meshtoon_vert:Rg,meshtoon_frag:Ig,points_vert:$g,points_frag:Eg,shadow_vert:Sg,shadow_frag:Tg,sprite_vert:Fg,sprite_frag:bg},he={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},Pn={basic:{uniforms:Xt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Xt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Xt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Xt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Xt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Xt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Xt([he.points,he.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Xt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Xt([he.common,he.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Xt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Xt([he.sprite,he.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Xt([he.common,he.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Xt([he.lights,he.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Pn.physical={uniforms:Xt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};Xs={r:0,b:0,g:0};ao=class extends _U{constructor(e=-1,t=1,i=1,U=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=U,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,U,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=U,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,U=(this.top+this.bottom)/2,s=i-e,a=i+e,r=U+t,c=U-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=o*this.view.offsetX,a=s+o*this.view.width,r-=l*this.view.offsetY,c=r-l*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gU=4,Jl=[.125,.215,.35,.446,.526,.582],ki=20,La=new ao,Yl=new tt,Za=null,Ca=0,Da=0,qi=(1+Math.sqrt(5))/2,pU=1/qi,Wl=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,qi,pU),new D(0,qi,-pU),new D(pU,0,qi),new D(-pU,0,qi),new D(qi,pU,0),new D(-qi,pU,0)],mr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,U=100){Za=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,U,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Za,Ca,Da),e.scissorTest=!1,Bs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===RU||e.mapping===IU?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Za=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:ts,format:qn,colorSpace:kn,depthBuffer:!1},U=Ql(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ql(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hg(s)),this._blurMaterial=Gg(s,e,t)}return U}_compileMaterial(e){let t=new Me(this._lodPlanes[0],e);this._renderer.compile(t,La)}_sceneToCubeUV(e,t,i,U){let r=new en(90,1,t,i),c=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,h=l.toneMapping;l.getClearColor(Yl),l.toneMapping=pi,l.autoClear=!1;let p=new fr({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new Me(new is,p),v=!1,d=e.background;d?d.isColor&&(p.color.copy(d),e.background=null,v=!0):(p.color.copy(Yl),v=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(r.up.set(0,c[f],0),r.lookAt(o[f],0,0)):y===1?(r.up.set(0,0,c[f]),r.lookAt(0,o[f],0)):(r.up.set(0,c[f],0),r.lookAt(0,0,o[f]));let m=this._cubeSize;Bs(U,y*m,f>2?m:0,m,m),l.setRenderTarget(U),v&&l.render(g,r),l.render(e,r)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=h,l.autoClear=u,e.background=d}_textureToCubeUV(e,t){let i=this._renderer,U=e.mapping===RU||e.mapping===IU;U?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jl());let s=U?this._cubemapMaterial:this._equirectMaterial,a=new Me(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=e;let c=this._cubeSize;Bs(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,La)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let U=1;U<this._lodPlanes.length;U++){let s=Math.sqrt(this._sigmas[U]*this._sigmas[U]-this._sigmas[U-1]*this._sigmas[U-1]),a=Wl[(U-1)%Wl.length];this._blur(e,U-1,U,s,a)}t.autoClear=i}_blur(e,t,i,U,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,U,"latitudinal",s),this._halfBlur(a,e,i,i,U,"longitudinal",s)}_halfBlur(e,t,i,U,s,a,r){let c=this._renderer,o=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new Me(this._lodPlanes[U],o),h=o.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ki-1),v=s/g,d=isFinite(s)?1+Math.floor(l*v):ki;d>ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ki}`);let f=[],y=0;for(let $=0;$<ki;++$){let _=$/v,I=Math.exp(-_*_/2);f.push(I),$===0?y+=I:$<d&&(y+=2*I)}for(let $=0;$<f.length;$++)f[$]=f[$]/y;h.envMap.value=e.texture,h.samples.value=d,h.weights.value=f,h.latitudinal.value=a==="latitudinal",r&&(h.poleAxis.value=r);let{_lodMax:m}=this;h.dTheta.value=g,h.mipInt.value=m-i;let x=this._sizeLods[U],w=3*x*(U>m-gU?U-m+gU:0),M=4*(this._cubeSize-x);Bs(t,w,M,3*x,2*x),c.setRenderTarget(t),c.render(u,La)}};gr=class extends cn{constructor(e,t,i,U,s,a,r,c,o,l){if(l=l!==void 0?l:Ai,l!==Ai&&l!==$U)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===Ai&&(i=fi),i===void 0&&l===$U&&(i=Ni),super(null,U,s,a,r,c,l,i,o),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:Bt,this.minFilter=c!==void 0?c:Bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bu=new cn,_u=new gr(1,1);_u.compareFunction=$u;Ou=new ur,qu=new io,ku=new dr,Bl=[],eu=[],tu=new Float32Array(16),nu=new Float32Array(9),iu=new Float32Array(4);oo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fv(t.type)}},co=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qv(t.type)}},lo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let U=this.seq;for(let s=0,a=U.length;s!==a;++s){let r=U[s];r.setValue(e,t[r.id],i)}}},Ka=/(\w+)(\])?(\[|\.)?/g;MU=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let U=0;U<i;++U){let s=e.getActiveUniform(t,U),a=e.getUniformLocation(t,s.name);kv(s,a,this)}}setValue(e,t,i,U){let s=this.map[t];s!==void 0&&s.setValue(e,i,U)}setOptional(e,t,i){let U=t[i];U!==void 0&&this.setValue(e,i,U)}static upload(e,t,i,U){for(let s=0,a=t.length;s!==a;++s){let r=t[s],c=i[r.id];c.needsUpdate!==!1&&r.setValue(e,c.value,U)}}static seqWithValue(e,t){let i=[];for(let U=0,s=e.length;U!==s;++U){let a=e[U];a.id in t&&i.push(a)}return i}};Nv=37297,Av=0;Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;Kv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);Yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;ny=0,ho=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,U=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(U)===!1&&(a.add(U),U.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new fo(e),t.set(e,i)),i}},fo=class{constructor(e){this.id=ny++,this.code=e,this.usedTimes=0}};cy=0;po=class extends SU{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mo=class extends SU{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,py=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;go=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Kt=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},xy={type:"move"},jU=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let U=null,s=null,a=null,r=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,i),f=this._getHandJoint(o,v);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let l=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],h=l.position.distanceTo(u.position),p=.02,g=.005;o.inputState.pinching&&h>p+g?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&h<=p-g&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(U=t.getPose(e.targetRaySpace,i),U===null&&s!==null&&(U=s),U!==null&&(r.matrix.fromArray(U.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,U.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(U.linearVelocity)):r.hasLinearVelocity=!1,U.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(U.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(xy)))}return r!==null&&(r.visible=U!==null),c!==null&&(c.visible=s!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},vo=class extends vi{constructor(e,t){super();let i=this,U=null,s=1,a=null,r="local-floor",c=1,o=null,l=null,u=null,h=null,p=null,g=null,v=t.getContextAttributes(),d=null,f=null,y=[],m=[],x=new We,w=null,M=new en;M.layers.enable(1),M.viewport=new De;let $=new en;$.layers.enable(2),$.viewport=new De;let _=[M,$],I=new go;I.layers.enable(1),I.layers.enable(2);let R=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let W=y[Z];return W===void 0&&(W=new jU,y[Z]=W),W.getTargetRaySpace()},this.getControllerGrip=function(Z){let W=y[Z];return W===void 0&&(W=new jU,y[Z]=W),W.getGripSpace()},this.getHand=function(Z){let W=y[Z];return W===void 0&&(W=new jU,y[Z]=W),W.getHandSpace()};function N(Z){let W=m.indexOf(Z.inputSource);if(W===-1)return;let ee=y[W];ee!==void 0&&(ee.update(Z.inputSource,Z.frame,o||a),ee.dispatchEvent({type:Z.type,data:Z.inputSource}))}function A(){U.removeEventListener("select",N),U.removeEventListener("selectstart",N),U.removeEventListener("selectend",N),U.removeEventListener("squeeze",N),U.removeEventListener("squeezestart",N),U.removeEventListener("squeezeend",N),U.removeEventListener("end",A),U.removeEventListener("inputsourceschange",T);for(let Z=0;Z<y.length;Z++){let W=m[Z];W!==null&&(m[Z]=null,y[Z].disconnect(W))}R=null,b=null,e.setRenderTarget(d),p=null,h=null,u=null,U=null,f=null,K.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(Z){o=Z},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return U},this.setSession=async function(Z){if(U=Z,U!==null){if(d=e.getRenderTarget(),U.addEventListener("select",N),U.addEventListener("selectstart",N),U.addEventListener("selectend",N),U.addEventListener("squeeze",N),U.addEventListener("squeezestart",N),U.addEventListener("squeezeend",N),U.addEventListener("end",A),U.addEventListener("inputsourceschange",T),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),U.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let W={antialias:U.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(U,t,W),U.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new Nn(p.framebufferWidth,p.framebufferHeight,{format:qn,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let W=null,ee=null,ae=null;v.depth&&(ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=v.stencil?$U:Ai,ee=v.stencil?Ni:fi);let J={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};u=new XRWebGLBinding(U,t),h=u.createProjectionLayer(J),U.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),f=new Nn(h.textureWidth,h.textureHeight,{format:qn,type:mi,depthTexture:new gr(h.textureWidth,h.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let Ue=e.properties.get(f);Ue.__ignoreDepthValues=h.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await U.requestReferenceSpace(r),K.setContext(U),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(U!==null)return U.environmentBlendMode};function T(Z){for(let W=0;W<Z.removed.length;W++){let ee=Z.removed[W],ae=m.indexOf(ee);ae>=0&&(m[ae]=null,y[ae].disconnect(ee))}for(let W=0;W<Z.added.length;W++){let ee=Z.added[W],ae=m.indexOf(ee);if(ae===-1){for(let Ue=0;Ue<y.length;Ue++)if(Ue>=m.length){m.push(ee),ae=Ue;break}else if(m[Ue]===null){m[Ue]=ee,ae=Ue;break}if(ae===-1)break}let J=y[ae];J&&J.connect(ee)}}let O=new D,H=new D;function P(Z,W,ee){O.setFromMatrixPosition(W.matrixWorld),H.setFromMatrixPosition(ee.matrixWorld);let ae=O.distanceTo(H),J=W.projectionMatrix.elements,Ue=ee.projectionMatrix.elements,le=J[14]/(J[10]-1),Q=J[14]/(J[10]+1),se=(J[9]+1)/J[5],z=(J[9]-1)/J[5],Ie=(J[8]-1)/J[0],fe=(Ue[8]+1)/Ue[0],ye=le*Ie,ge=le*fe,Je=ae/(-Ie+fe),Ee=Je*-Ie;W.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ee),Z.translateZ(Je),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let S=le+Je,E=Q+Je,C=ye-Ee,ne=ge+(ae-Ee),te=se*Q/E*S,ie=z*Q/E*S;Z.projectionMatrix.makePerspective(C,ne,te,ie,S,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function k(Z,W){W===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(W.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(U===null)return;I.near=$.near=M.near=Z.near,I.far=$.far=M.far=Z.far,(R!==I.near||b!==I.far)&&(U.updateRenderState({depthNear:I.near,depthFar:I.far}),R=I.near,b=I.far);let W=Z.parent,ee=I.cameras;k(I,W);for(let ae=0;ae<ee.length;ae++)k(ee[ae],W);ee.length===2?P(I,M,$):I.projectionMatrix.copy(M.projectionMatrix),G(Z,I,W)};function G(Z,W,ee){ee===null?Z.matrix.copy(W.matrixWorld):(Z.matrix.copy(ee.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(W.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(W.projectionMatrix),Z.projectionMatrixInverse.copy(W.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=eo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(Z){c=Z,h!==null&&(h.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)};let q=null;function V(Z,W){if(l=W.getViewerPose(o||a),g=W,l!==null){let ee=l.views;p!==null&&(e.setRenderTargetFramebuffer(f,p.framebuffer),e.setRenderTarget(f));let ae=!1;ee.length!==I.cameras.length&&(I.cameras.length=0,ae=!0);for(let J=0;J<ee.length;J++){let Ue=ee[J],le=null;if(p!==null)le=p.getViewport(Ue);else{let se=u.getViewSubImage(h,Ue);le=se.viewport,J===0&&(e.setRenderTargetTextures(f,se.colorTexture,h.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(f))}let Q=_[J];Q===void 0&&(Q=new en,Q.layers.enable(J),Q.viewport=new De,_[J]=Q),Q.matrix.fromArray(Ue.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ue.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(le.x,le.y,le.width,le.height),J===0&&(I.matrix.copy(Q.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ae===!0&&I.cameras.push(Q)}}for(let ee=0;ee<y.length;ee++){let ae=m[ee],J=y[ee];ae!==null&&J!==void 0&&J.update(ae,W,o||a)}q&&q(Z,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),g=null}let K=new Fu;K.setAnimationLoop(V),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}};Us=class{constructor(e={}){let{canvas:t=bm(),context:i=null,depth:U=!0,stencil:s=!0,alpha:a=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let h;i!==null?h=i.getContextAttributes().alpha:h=a;let p=new Uint32Array(4),g=new Int32Array(4),v=null,d=null,f=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this._useLegacyLights=!1,this.toneMapping=pi,this.toneMappingExposure=1;let m=this,x=!1,w=0,M=0,$=null,_=-1,I=null,R=new De,b=new De,N=null,A=new tt(0),T=0,O=t.width,H=t.height,P=1,k=null,G=null,q=new De(0,0,O,H),V=new De(0,0,O,H),K=!1,Z=new pr,W=!1,ee=!1,ae=null,J=new Rt,Ue=new We,le=new D,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function se(){return $===null?P:1}let z=i;function Ie(F,Y){for(let X=0;X<F.length;X++){let B=F[X],j=t.getContext(B,Y);if(j!==null)return j}return null}try{let F={alpha:!0,depth:U,stencil:s,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",de,!1),z===null){let Y=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&Y.shift(),z=Ie(Y,F),z===null)throw Ie(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let fe,ye,ge,Je,Ee,S,E,C,ne,te,ie,ve,ce,me,Te,Ne,re,Ut,Ye,Ae,be,Re,ze,nt;function It(){fe=new Vg(z),ye=new kg(z,fe,e),fe.init(ye),Re=new yy(z,fe,ye),ge=new gy(z,fe,ye),Je=new Zg(z),Ee=new Uy,S=new vy(z,fe,ge,Ee,ye,Re,Je),E=new Ag(m),C=new zg(m),ne=new jm(z,ye),ze=new Og(z,fe,ne,ye),te=new Pg(z,ne,Je,ze),ie=new Jg(z,te,ne,Je),Ye=new Kg(z,ye,S),Ne=new Ng(Ee),ve=new iy(m,E,C,fe,ye,ze,Ne),ce=new My(m,Ee),me=new ry,Te=new hy(fe,ye),Ut=new _g(m,E,C,ge,ie,h,c),re=new my(m,ie,ye),nt=new wy(z,Je,ye,ge),Ae=new qg(z,fe,Je,ye),be=new Lg(z,fe,Je,ye),Je.programs=ve.programs,m.capabilities=ye,m.extensions=fe,m.properties=Ee,m.renderLists=me,m.shadowMap=re,m.state=ge,m.info=Je}It();let Le=new vo(m,z);this.xr=Le,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let F=fe.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=fe.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(F){F!==void 0&&(P=F,this.setSize(O,H,!1))},this.getSize=function(F){return F.set(O,H)},this.setSize=function(F,Y,X=!0){if(Le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=F,H=Y,t.width=Math.floor(F*P),t.height=Math.floor(Y*P),X===!0&&(t.style.width=F+"px",t.style.height=Y+"px"),this.setViewport(0,0,F,Y)},this.getDrawingBufferSize=function(F){return F.set(O*P,H*P).floor()},this.setDrawingBufferSize=function(F,Y,X){O=F,H=Y,P=X,t.width=Math.floor(F*X),t.height=Math.floor(Y*X),this.setViewport(0,0,F,Y)},this.getCurrentViewport=function(F){return F.copy(R)},this.getViewport=function(F){return F.copy(q)},this.setViewport=function(F,Y,X,B){F.isVector4?q.set(F.x,F.y,F.z,F.w):q.set(F,Y,X,B),ge.viewport(R.copy(q).multiplyScalar(P).floor())},this.getScissor=function(F){return F.copy(V)},this.setScissor=function(F,Y,X,B){F.isVector4?V.set(F.x,F.y,F.z,F.w):V.set(F,Y,X,B),ge.scissor(b.copy(V).multiplyScalar(P).floor())},this.getScissorTest=function(){return K},this.setScissorTest=function(F){ge.setScissorTest(K=F)},this.setOpaqueSort=function(F){k=F},this.setTransparentSort=function(F){G=F},this.getClearColor=function(F){return F.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(F=!0,Y=!0,X=!0){let B=0;if(F){let j=!1;if($!==null){let xe=$.texture.format;j=xe===wu||xe===Mu||xe===xu}if(j){let xe=$.texture.type,$e=xe===mi||xe===fi||xe===qo||xe===Ni||xe===vu||xe===yu,Oe=Ut.getClearColor(),ke=Ut.getClearAlpha(),Pe=Oe.r,He=Oe.g,Ge=Oe.b;$e?(p[0]=Pe,p[1]=He,p[2]=Ge,p[3]=ke,z.clearBufferuiv(z.COLOR,0,p)):(g[0]=Pe,g[1]=He,g[2]=Ge,g[3]=ke,z.clearBufferiv(z.COLOR,0,g))}else B|=z.COLOR_BUFFER_BIT}Y&&(B|=z.DEPTH_BUFFER_BIT),X&&(B|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",de,!1),me.dispose(),Te.dispose(),Ee.dispose(),E.dispose(),C.dispose(),ie.dispose(),ze.dispose(),nt.dispose(),ve.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Yt),Le.removeEventListener("sessionend",ut),ae&&(ae.dispose(),ae=null),Wt.stop()};function ue(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let F=Je.autoReset,Y=re.enabled,X=re.autoUpdate,B=re.needsUpdate,j=re.type;It(),Je.autoReset=F,re.enabled=Y,re.autoUpdate=X,re.needsUpdate=B,re.type=j}function de(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function pe(F){let Y=F.target;Y.removeEventListener("dispose",pe),qe(Y)}function qe(F){_e(F),Ee.remove(F)}function _e(F){let Y=Ee.get(F).programs;Y!==void 0&&(Y.forEach(function(X){ve.releaseProgram(X)}),F.isShaderMaterial&&ve.releaseShaderCache(F))}this.renderBufferDirect=function(F,Y,X,B,j,xe){Y===null&&(Y=Q);let $e=j.isMesh&&j.matrixWorld.determinant()<0,Oe=Zd(F,Y,X,B,j);ge.setMaterial(B,$e);let ke=X.index,Pe=1;if(B.wireframe===!0){if(ke=te.getWireframeAttribute(X),ke===void 0)return;Pe=2}let He=X.drawRange,Ge=X.attributes.position,Et=He.start*Pe,ln=(He.start+He.count)*Pe;xe!==null&&(Et=Math.max(Et,xe.start*Pe),ln=Math.min(ln,(xe.start+xe.count)*Pe)),ke!==null?(Et=Math.max(Et,0),ln=Math.min(ln,ke.count)):Ge!=null&&(Et=Math.max(Et,0),ln=Math.min(ln,Ge.count));let Nt=ln-Et;if(Nt<0||Nt===1/0)return;ze.setup(j,B,Oe,X,ke);let Wn,wt=Ae;if(ke!==null&&(Wn=ne.get(ke),wt=be,wt.setIndex(Wn)),j.isMesh)B.wireframe===!0?(ge.setLineWidth(B.wireframeLinewidth*se()),wt.setMode(z.LINES)):wt.setMode(z.TRIANGLES);else if(j.isLine){let Ze=B.linewidth;Ze===void 0&&(Ze=1),ge.setLineWidth(Ze*se()),j.isLineSegments?wt.setMode(z.LINES):j.isLineLoop?wt.setMode(z.LINE_LOOP):wt.setMode(z.LINE_STRIP)}else j.isPoints?wt.setMode(z.POINTS):j.isSprite&&wt.setMode(z.TRIANGLES);if(j.isBatchedMesh)wt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)wt.renderInstances(Et,Nt,j.count);else if(X.isInstancedBufferGeometry){let Ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Pr=Math.min(X.instanceCount,Ze);wt.renderInstances(Et,Nt,Pr)}else wt.render(Et,Nt)};function ct(F,Y,X){F.transparent===!0&&F.side===et&&F.forceSinglePass===!1?(F.side=an,F.needsUpdate=!0,Es(F,Y,X),F.side=gi,F.needsUpdate=!0,Es(F,Y,X),F.side=et):Es(F,Y,X)}this.compile=function(F,Y,X=null){X===null&&(X=F),d=Te.get(X),d.init(),y.push(d),X.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),F!==X&&F.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),d.setupLights(m._useLegacyLights);let B=new Set;return F.traverse(function(j){let xe=j.material;if(xe)if(Array.isArray(xe))for(let $e=0;$e<xe.length;$e++){let Oe=xe[$e];ct(Oe,X,j),B.add(Oe)}else ct(xe,X,j),B.add(xe)}),y.pop(),d=null,B},this.compileAsync=function(F,Y,X=null){let B=this.compile(F,Y,X);return new Promise(j=>{function xe(){if(B.forEach(function($e){Ee.get($e).currentProgram.isReady()&&B.delete($e)}),B.size===0){j(F);return}setTimeout(xe,10)}fe.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let lt=null;function kt(F){lt&&lt(F)}function Yt(){Wt.stop()}function ut(){Wt.start()}let Wt=new Fu;Wt.setAnimationLoop(kt),typeof self!="undefined"&&Wt.setContext(self),this.setAnimationLoop=function(F){lt=F,Le.setAnimationLoop(F),F===null?Wt.stop():Wt.start()},Le.addEventListener("sessionstart",Yt),Le.addEventListener("sessionend",ut),this.render=function(F,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(Y),Y=Le.getCamera()),F.isScene===!0&&F.onBeforeRender(m,F,Y,$),d=Te.get(F,y.length),d.init(),y.push(d),J.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Z.setFromProjectionMatrix(J),ee=this.localClippingEnabled,W=Ne.init(this.clippingPlanes,ee),v=me.get(F,f.length),v.init(),f.push(v),Vn(F,Y,0,m.sortObjects),v.finish(),m.sortObjects===!0&&v.sort(k,G),this.info.render.frame++,W===!0&&Ne.beginShadows();let X=d.state.shadowsArray;if(re.render(X,F,Y),W===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ut.render(v,F),d.setupLights(m._useLegacyLights),Y.isArrayCamera){let B=Y.cameras;for(let j=0,xe=B.length;j<xe;j++){let $e=B[j];lc(v,F,$e,$e.viewport)}}else lc(v,F,Y);$!==null&&(S.updateMultisampleRenderTarget($),S.updateRenderTargetMipmap($)),F.isScene===!0&&F.onAfterRender(m,F,Y),ze.resetDefaultState(),_=-1,I=null,y.pop(),y.length>0?d=y[y.length-1]:d=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function Vn(F,Y,X,B){if(F.visible===!1)return;if(F.layers.test(Y.layers)){if(F.isGroup)X=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(Y);else if(F.isLight)d.pushLight(F),F.castShadow&&d.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||Z.intersectsSprite(F)){B&&le.setFromMatrixPosition(F.matrixWorld).applyMatrix4(J);let $e=ie.update(F),Oe=F.material;Oe.visible&&v.push(F,$e,Oe,X,le.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||Z.intersectsObject(F))){let $e=ie.update(F),Oe=F.material;if(B&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),le.copy(F.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),le.copy($e.boundingSphere.center)),le.applyMatrix4(F.matrixWorld).applyMatrix4(J)),Array.isArray(Oe)){let ke=$e.groups;for(let Pe=0,He=ke.length;Pe<He;Pe++){let Ge=ke[Pe],Et=Oe[Ge.materialIndex];Et&&Et.visible&&v.push(F,$e,Et,X,le.z,Ge)}}else Oe.visible&&v.push(F,$e,Oe,X,le.z,null)}}let xe=F.children;for(let $e=0,Oe=xe.length;$e<Oe;$e++)Vn(xe[$e],Y,X,B)}function lc(F,Y,X,B){let j=F.opaque,xe=F.transmissive,$e=F.transparent;d.setupLightsView(X),W===!0&&Ne.setGlobalState(m.clippingPlanes,X),xe.length>0&&Ld(j,xe,Y,X),B&&ge.viewport(R.copy(B)),j.length>0&&$s(j,Y,X),xe.length>0&&$s(xe,Y,X),$e.length>0&&$s($e,Y,X),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Ld(F,Y,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;let xe=ye.isWebGL2;ae===null&&(ae=new Nn(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")?ts:mi,minFilter:Gi,samples:xe?4:0})),m.getDrawingBufferSize(Ue),xe?ae.setSize(Ue.x,Ue.y):ae.setSize(to(Ue.x),to(Ue.y));let $e=m.getRenderTarget();m.setRenderTarget(ae),m.getClearColor(A),T=m.getClearAlpha(),T<1&&m.setClearColor(16777215,.5),m.clear();let Oe=m.toneMapping;m.toneMapping=pi,$s(F,X,B),S.updateMultisampleRenderTarget(ae),S.updateRenderTargetMipmap(ae);let ke=!1;for(let Pe=0,He=Y.length;Pe<He;Pe++){let Ge=Y[Pe],Et=Ge.object,ln=Ge.geometry,Nt=Ge.material,Wn=Ge.group;if(Nt.side===et&&Et.layers.test(B.layers)){let wt=Nt.side;Nt.side=an,Nt.needsUpdate=!0,uc(Et,X,B,ln,Nt,Wn),Nt.side=wt,Nt.needsUpdate=!0,ke=!0}}ke===!0&&(S.updateMultisampleRenderTarget(ae),S.updateRenderTargetMipmap(ae)),m.setRenderTarget($e),m.setClearColor(A,T),m.toneMapping=Oe}function $s(F,Y,X){let B=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,xe=F.length;j<xe;j++){let $e=F[j],Oe=$e.object,ke=$e.geometry,Pe=B===null?$e.material:B,He=$e.group;Oe.layers.test(X.layers)&&uc(Oe,Y,X,ke,Pe,He)}}function uc(F,Y,X,B,j,xe){F.onBeforeRender(m,Y,X,B,j,xe),F.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),j.onBeforeRender(m,Y,X,B,F,xe),j.transparent===!0&&j.side===et&&j.forceSinglePass===!1?(j.side=an,j.needsUpdate=!0,m.renderBufferDirect(X,Y,B,j,F,xe),j.side=gi,j.needsUpdate=!0,m.renderBufferDirect(X,Y,B,j,F,xe),j.side=et):m.renderBufferDirect(X,Y,B,j,F,xe),F.onAfterRender(m,Y,X,B,j,xe)}function Es(F,Y,X){Y.isScene!==!0&&(Y=Q);let B=Ee.get(F),j=d.state.lights,xe=d.state.shadowsArray,$e=j.state.version,Oe=ve.getParameters(F,j.state,xe,Y,X),ke=ve.getProgramCacheKey(Oe),Pe=B.programs;B.environment=F.isMeshStandardMaterial?Y.environment:null,B.fog=Y.fog,B.envMap=(F.isMeshStandardMaterial?C:E).get(F.envMap||B.environment),Pe===void 0&&(F.addEventListener("dispose",pe),Pe=new Map,B.programs=Pe);let He=Pe.get(ke);if(He!==void 0){if(B.currentProgram===He&&B.lightsStateVersion===$e)return fc(F,Oe),He}else Oe.uniforms=ve.getUniforms(F),F.onBuild(X,Oe,m),F.onBeforeCompile(Oe,m),He=ve.acquireProgram(Oe,ke),Pe.set(ke,He),B.uniforms=Oe.uniforms;let Ge=B.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Ge.clippingPlanes=Ne.uniform),fc(F,Oe),B.needsLights=Dd(F),B.lightsStateVersion=$e,B.needsLights&&(Ge.ambientLightColor.value=j.state.ambient,Ge.lightProbe.value=j.state.probe,Ge.directionalLights.value=j.state.directional,Ge.directionalLightShadows.value=j.state.directionalShadow,Ge.spotLights.value=j.state.spot,Ge.spotLightShadows.value=j.state.spotShadow,Ge.rectAreaLights.value=j.state.rectArea,Ge.ltc_1.value=j.state.rectAreaLTC1,Ge.ltc_2.value=j.state.rectAreaLTC2,Ge.pointLights.value=j.state.point,Ge.pointLightShadows.value=j.state.pointShadow,Ge.hemisphereLights.value=j.state.hemi,Ge.directionalShadowMap.value=j.state.directionalShadowMap,Ge.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ge.spotShadowMap.value=j.state.spotShadowMap,Ge.spotLightMatrix.value=j.state.spotLightMatrix,Ge.spotLightMap.value=j.state.spotLightMap,Ge.pointShadowMap.value=j.state.pointShadowMap,Ge.pointShadowMatrix.value=j.state.pointShadowMatrix),B.currentProgram=He,B.uniformsList=null,He}function hc(F){if(F.uniformsList===null){let Y=F.currentProgram.getUniforms();F.uniformsList=MU.seqWithValue(Y.seq,F.uniforms)}return F.uniformsList}function fc(F,Y){let X=Ee.get(F);X.outputColorSpace=Y.outputColorSpace,X.batching=Y.batching,X.instancing=Y.instancing,X.instancingColor=Y.instancingColor,X.skinning=Y.skinning,X.morphTargets=Y.morphTargets,X.morphNormals=Y.morphNormals,X.morphColors=Y.morphColors,X.morphTargetsCount=Y.morphTargetsCount,X.numClippingPlanes=Y.numClippingPlanes,X.numIntersection=Y.numClipIntersection,X.vertexAlphas=Y.vertexAlphas,X.vertexTangents=Y.vertexTangents,X.toneMapping=Y.toneMapping}function Zd(F,Y,X,B,j){Y.isScene!==!0&&(Y=Q),S.resetTextureUnits();let xe=Y.fog,$e=B.isMeshStandardMaterial?Y.environment:null,Oe=$===null?m.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:kn,ke=(B.isMeshStandardMaterial?C:E).get(B.envMap||$e),Pe=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,He=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ge=!!X.morphAttributes.position,Et=!!X.morphAttributes.normal,ln=!!X.morphAttributes.color,Nt=pi;B.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Nt=m.toneMapping);let Wn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,wt=Wn!==void 0?Wn.length:0,Ze=Ee.get(B),Pr=d.state.lights;if(W===!0&&(ee===!0||F!==I)){let vn=F===I&&B.id===_;Ne.setState(B,F,vn)}let $t=!1;B.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Pr.state.version||Ze.outputColorSpace!==Oe||j.isBatchedMesh&&Ze.batching===!1||!j.isBatchedMesh&&Ze.batching===!0||j.isInstancedMesh&&Ze.instancing===!1||!j.isInstancedMesh&&Ze.instancing===!0||j.isSkinnedMesh&&Ze.skinning===!1||!j.isSkinnedMesh&&Ze.skinning===!0||j.isInstancedMesh&&Ze.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ze.instancingColor===!1&&j.instanceColor!==null||Ze.envMap!==ke||B.fog===!0&&Ze.fog!==xe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Ne.numPlanes||Ze.numIntersection!==Ne.numIntersection)||Ze.vertexAlphas!==Pe||Ze.vertexTangents!==He||Ze.morphTargets!==Ge||Ze.morphNormals!==Et||Ze.morphColors!==ln||Ze.toneMapping!==Nt||ye.isWebGL2===!0&&Ze.morphTargetsCount!==wt)&&($t=!0):($t=!0,Ze.__version=B.version);let Ri=Ze.currentProgram;$t===!0&&(Ri=Es(B,Y,j));let dc=!1,NU=!1,Lr=!1,Pt=Ri.getUniforms(),Ii=Ze.uniforms;if(ge.useProgram(Ri.program)&&(dc=!0,NU=!0,Lr=!0),B.id!==_&&(_=B.id,NU=!0),dc||I!==F){Pt.setValue(z,"projectionMatrix",F.projectionMatrix),Pt.setValue(z,"viewMatrix",F.matrixWorldInverse);let vn=Pt.map.cameraPosition;vn!==void 0&&vn.setValue(z,le.setFromMatrixPosition(F.matrixWorld)),ye.logarithmicDepthBuffer&&Pt.setValue(z,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Pt.setValue(z,"isOrthographic",F.isOrthographicCamera===!0),I!==F&&(I=F,NU=!0,Lr=!0)}if(j.isSkinnedMesh){Pt.setOptional(z,j,"bindMatrix"),Pt.setOptional(z,j,"bindMatrixInverse");let vn=j.skeleton;vn&&(ye.floatVertexTextures?(vn.boneTexture===null&&vn.computeBoneTexture(),Pt.setValue(z,"boneTexture",vn.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}j.isBatchedMesh&&(Pt.setOptional(z,j,"batchingTexture"),Pt.setValue(z,"batchingTexture",j._matricesTexture,S));let Zr=X.morphAttributes;if((Zr.position!==void 0||Zr.normal!==void 0||Zr.color!==void 0&&ye.isWebGL2===!0)&&Ye.update(j,X,Ri),(NU||Ze.receiveShadow!==j.receiveShadow)&&(Ze.receiveShadow=j.receiveShadow,Pt.setValue(z,"receiveShadow",j.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Ii.envMap.value=ke,Ii.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),NU&&(Pt.setValue(z,"toneMappingExposure",m.toneMappingExposure),Ze.needsLights&&Cd(Ii,Lr),xe&&B.fog===!0&&ce.refreshFogUniforms(Ii,xe),ce.refreshMaterialUniforms(Ii,B,P,H,ae),MU.upload(z,hc(Ze),Ii,S)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(MU.upload(z,hc(Ze),Ii,S),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Pt.setValue(z,"center",j.center),Pt.setValue(z,"modelViewMatrix",j.modelViewMatrix),Pt.setValue(z,"normalMatrix",j.normalMatrix),Pt.setValue(z,"modelMatrix",j.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let vn=B.uniformsGroups;for(let Cr=0,Kd=vn.length;Cr<Kd;Cr++)if(ye.isWebGL2){let pc=vn[Cr];nt.update(pc,Ri),nt.bind(pc,Ri)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ri}function Cd(F,Y){F.ambientLightColor.needsUpdate=Y,F.lightProbe.needsUpdate=Y,F.directionalLights.needsUpdate=Y,F.directionalLightShadows.needsUpdate=Y,F.pointLights.needsUpdate=Y,F.pointLightShadows.needsUpdate=Y,F.spotLights.needsUpdate=Y,F.spotLightShadows.needsUpdate=Y,F.rectAreaLights.needsUpdate=Y,F.hemisphereLights.needsUpdate=Y}function Dd(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(F,Y,X){Ee.get(F.texture).__webglTexture=Y,Ee.get(F.depthTexture).__webglTexture=X;let B=Ee.get(F);B.__hasExternalTextures=!0,B.__hasExternalTextures&&(B.__autoAllocateDepthBuffer=X===void 0,B.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(F,Y){let X=Ee.get(F);X.__webglFramebuffer=Y,X.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(F,Y=0,X=0){$=F,w=Y,M=X;let B=!0,j=null,xe=!1,$e=!1;if(F){let ke=Ee.get(F);ke.__useDefaultFramebuffer!==void 0?(ge.bindFramebuffer(z.FRAMEBUFFER,null),B=!1):ke.__webglFramebuffer===void 0?S.setupRenderTarget(F):ke.__hasExternalTextures&&S.rebindTextures(F,Ee.get(F.texture).__webglTexture,Ee.get(F.depthTexture).__webglTexture);let Pe=F.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&($e=!0);let He=Ee.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(He[Y])?j=He[Y][X]:j=He[Y],xe=!0):ye.isWebGL2&&F.samples>0&&S.useMultisampledRTT(F)===!1?j=Ee.get(F).__webglMultisampledFramebuffer:Array.isArray(He)?j=He[X]:j=He,R.copy(F.viewport),b.copy(F.scissor),N=F.scissorTest}else R.copy(q).multiplyScalar(P).floor(),b.copy(V).multiplyScalar(P).floor(),N=K;if(ge.bindFramebuffer(z.FRAMEBUFFER,j)&&ye.drawBuffers&&B&&ge.drawBuffers(F,j),ge.viewport(R),ge.scissor(b),ge.setScissorTest(N),xe){let ke=Ee.get(F.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ke.__webglTexture,X)}else if($e){let ke=Ee.get(F.texture),Pe=Y||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.__webglTexture,X||0,Pe)}_=-1},this.readRenderTargetPixels=function(F,Y,X,B,j,xe,$e){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ee.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&$e!==void 0&&(Oe=Oe[$e]),Oe){ge.bindFramebuffer(z.FRAMEBUFFER,Oe);try{let ke=F.texture,Pe=ke.format,He=ke.type;if(Pe!==qn&&Re.convert(Pe)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ge=He===ts&&(fe.has("EXT_color_buffer_half_float")||ye.isWebGL2&&fe.has("EXT_color_buffer_float"));if(He!==mi&&Re.convert(He)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(He===di&&(ye.isWebGL2||fe.has("OES_texture_float")||fe.has("WEBGL_color_buffer_float")))&&!Ge){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=F.width-B&&X>=0&&X<=F.height-j&&z.readPixels(Y,X,B,j,Re.convert(Pe),Re.convert(He),xe)}finally{let ke=$!==null?Ee.get($).__webglFramebuffer:null;ge.bindFramebuffer(z.FRAMEBUFFER,ke)}}},this.copyFramebufferToTexture=function(F,Y,X=0){let B=Math.pow(2,-X),j=Math.floor(Y.image.width*B),xe=Math.floor(Y.image.height*B);S.setTexture2D(Y,0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,F.x,F.y,j,xe),ge.unbindTexture()},this.copyTextureToTexture=function(F,Y,X,B=0){let j=Y.image.width,xe=Y.image.height,$e=Re.convert(X.format),Oe=Re.convert(X.type);S.setTexture2D(X,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment),Y.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,B,F.x,F.y,j,xe,$e,Oe,Y.image.data):Y.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,B,F.x,F.y,Y.mipmaps[0].width,Y.mipmaps[0].height,$e,Y.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,B,F.x,F.y,$e,Oe,Y.image),B===0&&X.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),ge.unbindTexture()},this.copyTextureToTexture3D=function(F,Y,X,B,j=0){if(m.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let xe=F.max.x-F.min.x+1,$e=F.max.y-F.min.y+1,Oe=F.max.z-F.min.z+1,ke=Re.convert(B.format),Pe=Re.convert(B.type),He;if(B.isData3DTexture)S.setTexture3D(B,0),He=z.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)S.setTexture2DArray(B,0),He=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Ge=z.getParameter(z.UNPACK_ROW_LENGTH),Et=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ln=z.getParameter(z.UNPACK_SKIP_PIXELS),Nt=z.getParameter(z.UNPACK_SKIP_ROWS),Wn=z.getParameter(z.UNPACK_SKIP_IMAGES),wt=X.isCompressedTexture?X.mipmaps[j]:X.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,wt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,F.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,F.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,F.min.z),X.isDataTexture||X.isData3DTexture?z.texSubImage3D(He,j,Y.x,Y.y,Y.z,xe,$e,Oe,ke,Pe,wt.data):X.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(He,j,Y.x,Y.y,Y.z,xe,$e,Oe,ke,wt.data)):z.texSubImage3D(He,j,Y.x,Y.y,Y.z,xe,$e,Oe,ke,Pe,wt),z.pixelStorei(z.UNPACK_ROW_LENGTH,Ge),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Et),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ln),z.pixelStorei(z.UNPACK_SKIP_ROWS,Nt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Wn),j===0&&B.generateMipmaps&&z.generateMipmap(He),ge.unbindTexture()},this.initTexture=function(F){F.isCubeTexture?S.setTextureCube(F,0):F.isData3DTexture?S.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?S.setTexture2DArray(F,0):S.setTexture2D(F,0),ge.unbindTexture()},this.resetState=function(){w=0,M=0,$=null,ge.reset(),ze.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ko?"display-p3":"srgb",t.unpackColorSpace=st.workingColorSpace===xr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Vt?Hi:Iu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Hi?Vt:kn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},yo=class extends Us{};yo.prototype.isWebGL1Renderer=!0;yi=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},vr=class extends cn{constructor(e,t,i,U,s,a,r,c,o){super(e,t,i,U,s,a,r,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}},xo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,U=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(U),t.push(s),U=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),U=0,s=i.length,a;t?a=t:a=e*i[s-1];let r=0,c=s-1,o;for(;r<=c;)if(U=Math.floor(r+(c-r)/2),o=i[U]-a,o<0)r=U+1;else if(o>0)c=U-1;else{c=U;break}if(U=c,i[U]===a)return U/(s-1);let l=i[U],h=i[U+1]-l,p=(a-l)/h;return(U+p)/(s-1)}getTangent(e,t){let U=e-1e-4,s=e+1e-4;U<0&&(U=0),s>1&&(s=1);let a=this.getPoint(U),r=this.getPoint(s),c=t||(a.isVector2?new We:new D);return c.copy(r).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,U=[],s=[],a=[],r=new D,c=new Rt;for(let p=0;p<=e;p++){let g=p/e;U[p]=this.getTangentAt(g,new D)}s[0]=new D,a[0]=new D;let o=Number.MAX_VALUE,l=Math.abs(U[0].x),u=Math.abs(U[0].y),h=Math.abs(U[0].z);l<=o&&(o=l,i.set(1,0,0)),u<=o&&(o=u,i.set(0,1,0)),h<=o&&i.set(0,0,1),r.crossVectors(U[0],i).normalize(),s[0].crossVectors(U[0],r),a[0].crossVectors(U[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),r.crossVectors(U[p-1],U[p]),r.length()>Number.EPSILON){r.normalize();let g=Math.acos(Dt(U[p-1].dot(U[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(r,g))}a[p].crossVectors(U[p],s[p])}if(t===!0){let p=Math.acos(Dt(s[0].dot(s[e]),-1,1));p/=e,U[0].dot(r.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(U[g],p*g)),a[g].crossVectors(U[g],s[g])}return{tangents:U,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};er=new D,Ja=new Ao,Ya=new Ao,Wa=new Ao,xi=class extends xo{constructor(e=[],t=!1,i="centripetal",U=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=U}getPoint(e,t=new D){let i=t,U=this.points,s=U.length,a=(s-(this.closed?0:1))*e,r=Math.floor(a),c=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:c===0&&r===s-1&&(r=s-2,c=1);let o,l;this.closed||r>0?o=U[(r-1)%s]:(er.subVectors(U[0],U[1]).add(U[0]),o=er);let u=U[r%s],h=U[(r+1)%s];if(this.closed||r+2<s?l=U[(r+2)%s]:(er.subVectors(U[s-1],U[s-2]).add(U[s-1]),l=er),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(h),p),d=Math.pow(h.distanceToSquared(l),p);v<1e-4&&(v=1),g<1e-4&&(g=v),d<1e-4&&(d=v),Ja.initNonuniformCatmullRom(o.x,u.x,h.x,l.x,g,v,d),Ya.initNonuniformCatmullRom(o.y,u.y,h.y,l.y,g,v,d),Wa.initNonuniformCatmullRom(o.z,u.z,h.z,l.z,g,v,d)}else this.curveType==="catmullrom"&&(Ja.initCatmullRom(o.x,u.x,h.x,l.x,this.tension),Ya.initCatmullRom(o.y,u.y,h.y,l.y,this.tension),Wa.initCatmullRom(o.z,u.z,h.z,l.z,this.tension));return i.set(Ja.calc(c),Ya.calc(c),Wa.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let U=e.points[t];this.points.push(U.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let U=this.points[t];e.points.push(U.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let U=e.points[t];this.points.push(new D().fromArray(U))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},ss=class n extends pt{constructor(e=1,t=32,i=16,U=0,s=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:U,phiLength:s,thetaStart:a,thetaLength:r},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+r,Math.PI),o=0,l=[],u=new D,h=new D,p=[],g=[],v=[],d=[];for(let f=0;f<=i;f++){let y=[],m=f/i,x=0;f===0&&a===0?x=.5/t:f===i&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let M=w/t;u.x=-e*Math.cos(U+M*s)*Math.sin(a+m*r),u.y=e*Math.cos(a+m*r),u.z=e*Math.sin(U+M*s)*Math.sin(a+m*r),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),d.push(M+x,1-m),y.push(o++)}l.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){let m=l[f][y+1],x=l[f][y],w=l[f+1][y],M=l[f+1][y+1];(f!==0||a>0)&&p.push(m,x,M),(f!==i-1||c<Math.PI)&&p.push(x,w,M)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};OU=class{constructor(e,t,i,U){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=U!==void 0?U:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,U=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<U)){for(let r=i+2;;){if(U===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===r)break;if(s=U,U=t[++i],e<U)break e}a=t.length;break t}if(!(e>=s)){let r=t[1];e<r&&(i=2,s=r);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(U=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let r=i+a>>>1;e<t[r]?a=r:i=r+1}if(U=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(U===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,U)}return this.interpolate_(i,s,e,U)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,U=this.valueSize,s=e*U;for(let a=0;a!==U;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mo=class extends OU{constructor(e,t,i,U){super(e,t,i,U),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Il,endingEnd:Il}}intervalChanged_(e,t,i){let U=this.parameterPositions,s=e-2,a=e+1,r=U[s],c=U[a];if(r===void 0)switch(this.getSettings_().endingStart){case $l:s=e,r=2*t-i;break;case El:s=U.length-2,r=t+U[s]-U[s+1];break;default:s=e,r=i}if(c===void 0)switch(this.getSettings_().endingEnd){case $l:a=e,c=2*i-t;break;case El:a=1,c=i+U[1]-U[0];break;default:a=e-1,c=t}let o=(i-t)*.5,l=this.valueSize;this._weightPrev=o/(t-r),this._weightNext=o/(c-i),this._offsetPrev=s*l,this._offsetNext=a*l}interpolate_(e,t,i,U){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=e*r,o=c-r,l=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-t)/(U-t),v=g*g,d=v*g,f=-h*d+2*h*v-h*g,y=(1+h)*d+(-1.5-2*h)*v+(-.5+h)*g+1,m=(-1-p)*d+(1.5+p)*v+.5*g,x=p*d-p*v;for(let w=0;w!==r;++w)s[w]=f*a[l+w]+y*a[o+w]+m*a[c+w]+x*a[u+w];return s}},wo=class extends OU{constructor(e,t,i,U){super(e,t,i,U)}interpolate_(e,t,i,U){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=e*r,o=c-r,l=(i-t)/(U-t),u=1-l;for(let h=0;h!==r;++h)s[h]=a[o+h]*u+a[c+h]*l;return s}},Ro=class extends OU{constructor(e,t,i,U){super(e,t,i,U)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,i,U){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tr(t,this.TimeBufferType),this.values=tr(i,this.ValueBufferType),this.setInterpolation(U||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:tr(e.times,Array),values:tr(e.values,Array)};let U=e.getInterpolation();U!==e.DefaultInterpolation&&(i.interpolation=U)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case nr:t=this.InterpolantFactoryMethodDiscrete;break;case ir:t=this.InterpolantFactoryMethodLinear;break;case wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return ir;case this.InterpolantFactoryMethodSmooth:return wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,U=t.length;i!==U;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,U=t.length;i!==U;++i)t[i]*=e}return this}trim(e,t){let i=this.times,U=i.length,s=0,a=U-1;for(;s!==U&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==U){s>=a&&(a=Math.max(a,1),s=a-1);let r=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*r,a*r)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,U=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let r=0;r!==s;r++){let c=i[r];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,c,a),e=!1;break}a=c}if(U!==void 0&&Ry(U))for(let r=0,c=U.length;r!==c;++r){let o=U[r];if(isNaN(o)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),U=this.getInterpolation()===wa,s=e.length-1,a=1;for(let r=1;r<s;++r){let c=!1,o=e[r],l=e[r+1];if(o!==l&&(r!==1||o!==e[0]))if(U)c=!0;else{let u=r*i,h=u-i,p=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[h+g]||v!==t[p+g]){c=!0;break}}}if(c){if(r!==a){e[a]=e[r];let u=r*i,h=a*i;for(let p=0;p!==i;++p)t[h+p]=t[u+p]}++a}}if(s>0){e[a]=e[s];for(let r=s*i,c=a*i,o=0;o!==i;++o)t[c+o]=t[r+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,U=new i(this.name,e,t);return U.createInterpolant=this.createInterpolant,U}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=ir;Vi=class extends Hn{};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=nr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;Io=class extends Hn{};Io.prototype.ValueTypeName="color";$o=class extends Hn{};$o.prototype.ValueTypeName="number";Eo=class extends OU{constructor(e,t,i,U){super(e,t,i,U)}interpolate_(e,t,i,U){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=(i-t)/(U-t),o=e*r;for(let l=o+r;o!==l;o+=4)pn.slerpFlat(s,0,a,o-r,a,o,c);return s}},rs=class extends Hn{InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}};rs.prototype.ValueTypeName="quaternion";rs.prototype.DefaultInterpolation=ir;rs.prototype.InterpolantFactoryMethodSmooth=void 0;Pi=class extends Hn{};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=nr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;So=class extends Hn{};So.prototype.ValueTypeName="vector";To=class{constructor(e,t,i){let U=this,s=!1,a=0,r=0,c,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(l){r++,s===!1&&U.onStart!==void 0&&U.onStart(l,a,r),s=!0},this.itemEnd=function(l){a++,U.onProgress!==void 0&&U.onProgress(l,a,r),a===r&&(s=!1,U.onLoad!==void 0&&U.onLoad())},this.itemError=function(l){U.onError!==void 0&&U.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return o.push(l,u),this},this.removeHandler=function(l){let u=o.indexOf(l);return u!==-1&&o.splice(u,2),this},this.getHandler=function(l){for(let u=0,h=o.length;u<h;u+=2){let p=o[u],g=o[u+1];if(p.global&&(p.lastIndex=0),p.test(l))return g}return null}}},Iy=new To,Fo=class{constructor(e){this.manager=e!==void 0?e:Iy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(U,s){i.load(e,U,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";qU=class extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ho="\\[\\]\\.:\\/",$y=new RegExp("["+Ho+"]","g"),Go="[^"+Ho+"]",Ey="[^"+Ho.replace("\\.","")+"]",Sy=/((?:WC+[\/:])*)/.source.replace("WC",Go),Ty=/(WCOD+)?/.source.replace("WCOD",Ey),Fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Go),by=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Go),_y=new RegExp("^"+Sy+Ty+Fy+by+"$"),Oy=["material","materials","bones","map"],bo=class{constructor(e,t,i){let U=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,U)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,U=this._bindings[i];U!==void 0&&U.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let U=this._targetGroup.nCachedObjects_,s=i.length;U!==s;++U)i[U].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($y,"")}static parseTrackName(e){let t=_y.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},U=i.nodeName&&i.nodeName.lastIndexOf(".");if(U!==void 0&&U!==-1){let s=i.nodeName.substring(U+1);Oy.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,U),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let r=s[a];if(r.name===t||r.uuid===t)return r;let c=i(r.children);if(c)return c}return null},U=i(e.children);if(U)return U}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)e[t++]=i[U]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)i[U]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)i[U]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)i[U]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,U=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let o=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===o){o=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(o!==void 0){if(e[o]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[U];if(a===void 0){let o=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+o+"."+U+" but it wasn't found.",e);return}let r=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?r=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(U==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=U;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=bo;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];hw=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});function oe(n,e,t){return t=Math.min(1,Math.max(0,(t-n)/(e-n))),t*t*(3-2*t)}var Fe,Se,St=ft(()=>{Qe();Fe=(n=0,e=0,t=0)=>new D(n,e,t),Se=(n,e,t)=>n+(e-n)*t});var Gu,zu=ft(()=>{Gu=`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif

 if(uRift>0.){
   float tilt=.28*(v.y-.49);
   // \u5148\u7167\u7740\u5251\u75D5\u88C2\u5F00\u4E00\u7EBF\uFF0C\u4ECE\u4E0A\u5F80\u4E0B\u8D70\uFF0C\u8D8A\u6491\u8D8A\u5F00\u624D\u626F\u51FA\u6BDB\u8FB9
   float torn=sst(.0,.13,uRift), late=(1.-v.y)*.10*(1.-sst(.0,.30,uRift));
   float wide=max(0.,uRift-late);
   float rag=(texture2D(uInk,vec2(.18,v.y*.77)).g-.5)*.09*torn;
   float fringe=((g1.g-.5)*.019+(grain-.5)*.016)*torn;
   float cut=abs(v.x-.48-tilt-rag)-wide*(.88+v.y*.37+.18*rag);
   if(wide>0.){
     k*=sst(-.009,.009,cut+fringe);
     seam=sst(.012,.001,abs(cut+fringe))*(.56+.44*g0.g)*sst(0.,.02,wide);
   }
 }
`});function Lu(n){let e=()=>({value:Array.from({length:6},()=>new De)}),t={uLetters:{value:n},uCount:{value:0},uBox:e(),uGlyph:e(),uColor:e()};function i(){t.uCount.value=0}function U(s,a,r,c=0){let{m:o,uA:l,uGold:u,seal:h=0}=s,p=t.uCount.value++,g=2*(30-o.position.z)*Math.tan(a.fov*Math.PI/360),v=g*a.aspect,d=(h?o.scale.y*1.12:o.scale.x)/v,f=(h?o.scale.y*1.12:o.scale.y)/g,[y,m]=r!=null?r:[.5+o.position.x/v,.5+(o.position.y-1)/g],x=Math.max(0,Math.min(1-d,y-d/2)),w=m-f/2+c;t.uBox.value[p].set(x,w,d,f),t.uGlyph.value[p].copy(o.material.uniforms.uR.value),t.uColor.value[p].set(l.value,h,u.value,+!r)}return{uniforms:t,clear:i,add:U}}var Vu,Pu,Zu=ft(()=>{Qe();Vu=`
  uniform sampler2D uLetters;
  uniform int uCount;
  uniform vec4 uBox[6], uGlyph[6], uColor[6];
`,Pu=`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif

  for(int i=0; i<6; i++){
    if(i>=uCount) break;
    vec2 p=(vv-uBox[i].xy)/uBox[i].zw;
    vec4 tint=uColor[i];
    if(tint.y>0.){
      // \u4E00\u65B9\u5370\uFF1A\u7D76\u662F\u6CE5\u91D1\uFF0C\u96AA\u662F\u6731\u7802\uFF0C\u5E73\u53EA\u7559\u4E00\u5708\u8FB9
      vec2 e=min(p,1.-p)+(grain-.5)*.05; float side=min(e.x,e.y);
      float block=sst(.0,.03,side)*(tint.y>.3?1.:sst(.10,.07,side));
      vec3 paste=tint.y>.7?vec3(.86,.67,.31):tint.y>.3?vec3(.68,.17,.10):vec3(1.,.87,.51);
      col=mix(col,vec3(.055,.046,.043),sst(-.02,.0,side)*tint.x*.85);
      col=mix(col,paste*(.86+.26*grain),block*tint.x);
      p=(p-.5)*1.34+.5;
    }
    if(min(p.x,p.y)<.012 || max(p.x,p.y)>.988) continue;
    vec2 uv=uGlyph[i].xy+p*uGlyph[i].zw;
    vec2 gradient=uGlyph[i].zw/(uBox[i].zw*uRes);
    float a=texture2DGradEXT(uLetters,uv,vec2(gradient.x,0.),vec2(0.,gradient.y)).a*tint.x;
    // \u58A8\u6655\u8DDF\u7740\u7B14\u950B\u8D70\uFF0C\u4EAE\u6D6A\u548C\u6DF1\u591C\u91CC\u90FD\u80FD\u5B8C\u6574\u8FA8\u5B57\u3002
    vec2 g=gradient*max(4.,uRes.y*.006);
    float halo=texture2DGradEXT(uLetters,uv,vec2(g.x,0.),vec2(0.,g.y)).a;
    vec3 dark=vec3(.055,.046,.043), bright=vec3(1.,.87,.51)*(.94+.12*grain);
    vec3 tone=mix(dark,bright,tint.z);
    vec3 shade=mix(silk,dark,tint.z);
    if(tint.y<=0.) col=mix(col,shade,sst(.02,.35,halo)*tint.x*.96);
    if(tint.y>.7) tone=vec3(.13,.075,.03);
    col=mix(col,tone,sst(.025,.84,a));
  }
`});var Ke,Zo,Rn,$r,mt,Cu,Zi,Mt=ft(()=>{zu();Zu();Qe();Ke=`
  uniform sampler2D uInk;
  vec4 ink(vec2 p){ return texture2D(uInk, p); }
`,Zo=new pt;Zo.setAttribute("position",new it([-1,-1,0,3,-1,0,-1,3,0],3));Rn=Zo,$r=class{constructor(e,t){this.r=e,this.rt=new Nn(4,4,{samples:4,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),this.overlay=Lu(t.glyph),this.u={...this.overlay.uniforms,uTex:{value:this.rt.texture},uInk:{value:t.ink},uSilk:{value:t.silk},uRes:{value:new We},uNight:{value:0},uHit:{value:new We(.5,.4)},uFlash:{value:0},uTime:{value:0},uDawn:{value:0},uPx:{value:1},uFade:{value:0},uMiss:{value:0},uRift:{value:0},uDim:{value:0},uCard:{value:0},uRect:{value:new De(0,0,1,1)},uCrop:{value:new We(0,1)},uRank:{value:-2},uTint:{value:0},uFill:{value:1},uLift:{value:0}};let i=new we({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:this.u,vertexShader:"varying vec2 vv; void main(){ vv = position.xy*.5+.5; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif

        precision highp float;
        varying vec2 vv; uniform float uRift, uMiss, uDim, uCard, uRank, uTint, uFill, uLift; uniform vec4 uRect; uniform vec2 uCrop; uniform sampler2D uTex, uInk, uSilk; uniform vec2 uRes, uHit; uniform float uNight, uFlash, uTime, uDawn, uPx, uFade;
        ${Vu}
        // \u88F1\uFF1A\u753B\u5916\u7684\u7EEB\u8FB9\u3002\u54C1\u8D8A\u9AD8\uFF0C\u6599\u8D8A\u8D35
        vec3 mount(vec2 px, vec2 v){
          vec3 s = texture2D(uSilk, px/256.).rgb; float g = texture2D(uInk, px/210.).b, age = texture2D(uSilk, v*vec2(.55,.9)+.13).g;
          vec2 q = px/26.; q.x += .5*mod(floor(q.y),2.); vec2 f = abs(fract(q)-.5); float dia = f.x+f.y; float knot = sst(.05,.0,abs(dia-.40))+sst(.05,.0,abs(dia-.17))*.8;  // \u7EC7\u51FA\u6765\u7684\u83F1\u683C
          vec3 b = vec3(.70,.615,.465), k = vec3(.64,.55,.405);
          if(uRank<-.5){ b = vec3(.215,.198,.178); k = b*1.16; } else if(uRank<.5){ b = vec3(.755,.68,.54); k = b*.965; } else if(uRank<1.5){ b = vec3(.545,.335,.235); k = vec3(.60,.40,.285); } else if(uRank<2.5){ b = vec3(.135,.285,.335); k = vec3(.24,.40,.43); } else { b = vec3(.036,.060,.125); k = vec3(.62,.46,.20); }
          vec3 c = mix(b,k,knot*(.35+.65*g)*(uRank>2.5?.75:.8)); c *= .90+.10*s.r+.10*(s.b-.5)-.08*age; vec2 z=v-.5; return c*(1.-.30*dot(z,z)); }
        void main(){
          vec2 v = vv; vec2 q0 = (vv-uRect.xy)/uRect.zw; float inside = 1.;
          if(uCard>0.){ v = vec2(q0.x, uCrop.x+q0.y*uCrop.y); vec2 e = min(q0,1.-q0)*uRect.zw*uRes/uPx; float m = min(e.x,e.y); inside = sst(-.6,.6,m);
            if(m<-14.){ vec3 c = mount(vv*uRes/uPx,vv); float sh = sst(-34.,-14.,m); gl_FragColor=vec4(c*(1.-.30*sh*sh*uCard),1.); return; }
            if(m<0.){ vec3 c = mount(vv*uRes/uPx,vv); float ln = step(-9.,m)*step(m,-5.); vec3 gd = uRank>1.5?vec3(.80,.62,.30):vec3(.20,.16,.12); c = mix(c*(uRank>1.5?1.05:1.1), gd, ln*uCard); gl_FragColor=vec4(c,1.); return; } }
          v.y = abs(v.y-uLift*(1.-uCard));  // \u63A8\u8350\u6D41\u6574\u5E45\u5F80\u4E0A\u63D0\uFF0C\u5E95\u4E0B\u7A7A\u51FA\u6765\u7684\u90A3\u6761\u7167\u77F3\u5934\u7FFB\u4E2A\u9762
          float blank = uCard>0. ? sst(1.,.985,v.y+.012*texture2D(uInk,v*3.).r) : 1., seam = 0.; // \u5C55\u5F00\u65F6\u8D8A\u8FC7\u753B\u9876\u7684\u5730\u65B9\u7559\u767D
          vec2 px = vv*uRes/uPx;                 // \u4EE5\u201C\u7EE2\u7684\u50CF\u7D20\u201D\u8BA1\uFF0C\u548C\u5C4F\u5E55\u5BC6\u5EA6\u65E0\u5173
          vec4 c = texture2D(uTex, v)*blank;
          vec3 g0 = texture2D(uInk, px/330.).rgb;
          vec3 g1 = texture2D(uInk, px/171.+.37).rgb;
          vec3 s = texture2D(uSilk, px/256.).rgb;
          float age = texture2D(uSilk, v*vec2(.55,.9)+.13).g;
          float grain = g0.b*.62 + g1.b*.38;
          // \u6DE1\u58A8\uFF1A\u4E2D\u95F4\u8C03\u88AB\u7EE2\u773C\u6253\u788E\uFF0C\u6700\u6D53\u6700\u6DE1\u5904\u5E73
          float w = clamp(c.r, 0., 1.); w = mix(w, sst(.02,.94,w), .75);
          float broken = sst(grain-.42, grain+.46, w*1.10-.03);
          float dry = sst(.40,.66, texture2D(uInk, px/900.+.13).g*.55 + texture2D(uInk, px/420.+.61).r*.45);   // \u67AF\u7B14\u6210\u7247\uFF0C\u4E0D\u662F\u6EE1\u5E45\u5747\u5300
          float soft = w*(.90+.20*(texture2D(uInk, px/520.).r-.5)*2.*sst(.02,.3,w)) + (grain-.5)*.10*sst(.02,.35,w);
          float wash = mix(soft, broken, (.16+.62*dry)*sst(0.,.25,w)*(1.-.4*sst(.75,1.,w)));
          // \u6D53\u58A8\u7EBF\uFF1A\u8FB9\u7F18\u5FAE\u6BDB
          float line = sst(.30-.16*grain, .72+.12*grain, c.g);
          float red = c.b*(.74+.5*(1.-grain));
          // \u2014\u2014 \u767D\u663C\uFF1A\u7EE2\u672C
          vec3 silk = mix(vec3(.845,.772,.640), vec3(.785,.702,.560), age*.85);
          silk *= .955+.075*s.r+.075*(s.b-.5);
          vec2 q = v-.5; silk *= 1.-.34*dot(q,q);
          vec3 inkc = vec3(.082,.076,.070);
          vec3 day = silk*mix(vec3(1.), vec3(.115,.104,.096), wash*.97);
          vec3 cinn = mix(vec3(1.), vec3(.76,.30,.185), clamp(red*1.05,0.,1.));
          day = day*cinn + vec3(.045,.008,.0)*clamp(red,0.,1.)*(1.-wash*.6);
          day = mix(day, inkc*(.8+.5*grain), line*.93);
          vec3 goldc = mix(vec3(.62,.43,.16), vec3(1.,.86,.50), clamp(.35+.9*grain,0.,1.));
          day = mix(day, mix(goldc*vec3(1.02,1.,1.05), vec3(1.,.975,.91), sst(.9,1.7,c.a)), sst(.22,.95,c.a));
          // \u2014\u2014 \u9ED1\u591C\uFF1A\u78C1\u9752\u7EB8\u6CE5\u91D1
          vec3 indigo = mix(vec3(.040,.082,.150), vec3(.024,.052,.104), age)*(.9+.16*s.r);
          indigo *= 1.-.55*dot(q,q)*1.6;
          indigo += vec3(.020,.032,.055)*(1.-w)*.55;
          float sky = 1.-sst(.02,.06,c.a);                 // \u591C\u7A7A\uFF1A\u4E91\u52BF\u5316\u4F5C\u6D12\u91D1
          float dust = sky*sst(.42,.95,w)*sst(.66,.86,g0.b*.5+g1.b*.5);
          indigo += (vec3(.012,.020,.036)*sst(.2,.9,w) + goldc*.115*sst(.30,.95,w)*(.35+.9*grain))*sky;
          float lines = sst(.18,.62,c.g)*(1.-uDim*.72);
          float shim = .70+.55*texture2D(uInk, px/90.+vec2(uTime*.012,-uTime*.006)).b;
          vec3 night = indigo + goldc*shim*(dust*.62 + lines*.98 + sst(.05,.5,c.a)*c.a*1.25*(1.-uDim*.45*sst(1.,.5,c.a)) + red*.18);
          night = mix(night, night+vec3(.36,.05,.02)*red, .8);
          // \u65E5\u591C\u4EA4\u754C\uFF1A\u4ECE\u76F8\u51FB\u5904\u6CDB\u5F00\uFF0C\u8FB9\u4E0A\u79EF\u58A8
          vec2 d = (v-uHit)*vec2(uRes.x/uRes.y,1.);
          float n = texture2D(uInk, v*vec2(.5,1.)*.9).r*.5+texture2D(uInk, v*vec2(1.,2.)*1.7).g*.22;
          float r = length(d)+n*.42-.30;
          float k = sst(-.055,.055, uNight*1.95-.40-r);
          if(uDawn>0.) k = sst(-.10,.10, r-(uDawn*1.9-.25));
          ${Gu}
          float edge = k*(1.-k)*4.;
          vec3 col = mix(day, night, k);
          col = mix(col, col*.35+goldc*.10, edge*.55);
          float far_=1.-exp(-dot(d,d)*30.); col *= 1.-clamp(uFlash,0.,1.)*far_*.62*(1.-k*.6); col = mix(col, vec3(1.,.97,.90), clamp(uFlash*exp(-dot(d,d)*1500.)*1.4,0.,1.));
          // \u54C1\uFF1A\u540C\u4E00\u77AC\u95F4\uFF0C\u7528\u4E0D\u540C\u7684\u989C\u6599\u91CD\u753B\u4E00\u904D\uFF0C\u4ECE\u76F8\u63A5\u7684\u90A3\u4E00\u70B9\u6F2B\u5F00
          if(uTint>0.){ vec3 t = col;
            if(uRank<.5){ vec3 g = silk*mix(vec3(1.), vec3(.115,.104,.096), clamp(wash+red*.32,0.,1.)*.97); g = mix(g, inkc*(.8+.5*grain), line*.93); t = mix(g, silk*1.05, sst(.30,.80,c.a)*.94); }  // \u80FD\uFF1A\u53EA\u6709\u58A8
            else if(uRank<1.5) t = day*vec3(1.02,1.,.985);                                                                                   // \u5999\uFF1A\u58A8\u52A0\u6731\u7802
            else if(uRank<2.5){ vec3 st = silk*vec3(.95,.90,.80); float up = sst(.30,.78,v.y+(grain-.5)*.10);                              // \u795E\uFF1A\u77F3\u9752\u77F3\u7EFF\uFF0C\u52FE\u91D1
              vec3 az = mix(vec3(.105,.335,.300), vec3(.060,.225,.430), up); float w2 = sst(.04,.80,wash);
              t = mix(st, az*(.72+.75*grain), w2*.93); t = mix(t, az*.34, sst(.72,1.,wash)*.75);
              t = mix(t, vec3(.80,.235,.125)*(.85+.3*grain), clamp(red*1.15,0.,1.)*(1.-.45*wash)); t = mix(t, inkc*.9, line*.92);
              float gl = sst(.10,.34,c.g)*(1.-sst(.34,.70,c.g)); t = mix(t, goldc*1.02, gl*.85); t = mix(t, mix(goldc*vec3(1.02,1.,1.05), vec3(1.,.975,.91), sst(.9,1.7,c.a)), sst(.20,.80,c.a)); }
            else { float moon = sst(.060,.075,c.a)*(1.-sst(.100,.118,c.a))*(1.-sst(.02,.2,c.g+c.b)); vec3 deep = indigo*vec3(.80,.86,1.06);                     // \u9038\uFF1A\u78C1\u9752\u7EB8\uFF0C\u6CE5\u91D1\u6EE1\u753B
              t = deep + goldc*shim*(dust*1.15 + lines*1.06 + sst(.05,.5,c.a)*(min(c.a,.85)+.35*sst(1.1,2.2,c.a))*1.35) + vec3(.74,.150,.070)*red*(.55+.6*grain)*(1.-lines*.6); t = mix(t, goldc*(.70+.42*grain), moon*.9*sst(.55,.70,v.y)); t += goldc*.22*sst(.55,1.,wash)*sky*grain; }
            float rr = length(d)+n*.50-.30; float a = sst(-.09,.09, uTint*2.2-.45-rr); float ed = a*(1.-a)*4.; col = mix(col, t, a); col = mix(col, col*.6+goldc*.16, ed*.5*step(uTint,.999)); }
          if(uRift>0. && uRank>2.5)col=mix(day,col,k);
          if(seam>0.){ vec3 sc = mix(goldc*(.7+.5*grain), vec3(1.,.965,.86), sst(.45,1.,seam)); if(uTint>0.&&uRank<.5) sc = silk*1.06; col = mix(col, sc, sst(.0,.35,seam)); }
          if(uFill<1.){ float rr = length((v-uHit)*vec2(uRes.x/uRes.y,1.)*vec2(1.,.8))+(texture2D(uInk, v*vec2(.7,1.1)).r-.5)*.55+(grain-.5)*.10; if(uRank<-.5&&uRank>-1.5){ vec2 e=min(q0,1.-q0)*vec2(1.,1.25); rr = 1.-2.*min(e.x,e.y)+(texture2D(uInk, v*vec2(.7,1.1)).r-.5)*.42+(grain-.5)*.12; } float a = sst(-.035,.035, uFill*1.35-.22-rr); vec3 blank = silk*(uRank>2.5&&uTint>0.?vec3(.05,.085,.17):vec3(1.)); col = mix(blank, col, a); col = mix(col, inkc*1.6, a*(1.-a)*2.2*(uRank<-.5?.9:.35)); }
          col *= 1.-uFade; col = mix(col, vec3(.80,.205,.115)*(.82+.3*grain), uMiss*sst(.90,1.,c.b)); col = mix(vec3(0.),col,inside);
          ${Pu}
          gl_FragColor = vec4(pow(clamp(col,0.,1.), vec3(1.)), 1.);
        }`});this.scene=new yi,this.cam=new _U;let U=new Me(Zo,i);U.frustumCulled=!1,this.scene.add(U)}size(e,t,i){this.rt.setSize(e,t),this.u.uRes.value.set(e,t),this.u.uPx.value=i}render(e,t,i){let U=this.r;e&&(U.setRenderTarget(this.rt),U.setClearColor(0,0),U.clear(),U.render(e,t),U.setRenderTarget(null)),U.render(this.scene,this.cam),i&&U.render(i,this.cam)}},mt={transparent:!0,depthWrite:!1,blending:bt,blendEquation:Ln,blendSrc:xt,blendDst:xt,blendSrcAlpha:xt,blendDstAlpha:xt},Cu={...mt,blendEquation:XU,blendEquationAlpha:XU},Zi={transparent:!0,depthWrite:!1,blending:bt,blendEquation:Ln,blendSrc:_t,blendDst:_o,blendSrcAlpha:_t,blendDstAlpha:ot}});var Cn,Dn,br=ft(()=>{Qe();Mt();Cn=9,Dn=class{constructor(e,t,i){this.roots=t;let U=t.length;this.n=U,this.x=new Float32Array(U*(Cn+1)*3),this.ok=!1,this.grow=[1,1,1,1,1];let s=0,a=[],r=[],c=[];for(let u of t){u.sub=u.kind===1?5:u.kind===3?1:u.kind===4?3:2,u.row=s;let h=Cn*u.sub;for(let p=0;p<=h;p++)for(let g=0;g<2;g++)if(a.push(g*2-1,p/h),r.push(u.kind,u.seed),p<h&&g===0){let v=(s+p)*2;c.push(v,v+1,v+2,v+1,v+3,v+2)}s+=h+1}let o=new Float32Array(s*6),l=this.g=new pt;l.setAttribute("position",this.attr=new yt(o,3).setUsage(Li)),l.setAttribute("uv",new it(a,2)),l.setAttribute("aux",new it(r,2)),l.setIndex(c),this.mesh=new Me(l,new we({side:et,transparent:!0,depthWrite:!1,blending:bt,blendSrc:BU,blendDst:ot,blendSrcAlpha:_t,blendDstAlpha:ot,uniforms:{uInk:{value:e.ink}},vertexShader:"attribute vec2 aux; varying vec2 vU,vX; void main(){ vU=uv; vX=aux; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 vU,vX; void main(){
        float a = abs(vU.x), t = vU.y; vec3 n = ink(vec2(vU.x*.10+vX.y*.71, t*.05+vX.y*.33)).rgb; vec3 m = ink(vec2(vU.x*.32+vX.y*.51, t*.09)).rgb;
        float fe = fwidth(vU.x)*1.3;
        if(vX.x<.5){ // \u9B03\uFF1A\u4E00\u7EFA\u91CC\u8BB8\u591A\u6839\uFF0C\u68A2\u4E0A\u6563\u5F00
          float q = m.g*.6+n.b*.15+n.g*.35+.10-.16*a, w = max(fwidth(q),.02)*1.1, th = .43+.33*t;
          float cov = max(sst(th-w, th+w, q), (1.-sst(.06,.16,t))*sst(1.,.8,a));
          float body = sst(.40,.62,m.b*.55+n.b*.45);           // \u6BDB\u91CC\u6709\u6D53\u6709\u6DE1\uFF0C\u7559\u51FA\u4E00\u7EBF\u7EBF\u7EE2\u8272
          gl_FragColor = vec4(mix(.34,.97,body), body*(.95-.25*t), .06, cov*mix(.80,1.,body));
        } else if(vX.x<1.5){ // \u987B\uFF1A\u4E00\u6839\u5300\u52B2\u7684\u7EBF
          gl_FragColor = vec4(.6, .92, .0, 1.-sst(max(.2,.8-fe),1.,a));
        } else if(vX.x>3.5){ // \u5251\u5BA2\u7684\u7EA2\u5DFE
          float fold=ink(vec2(vU.x*.12+vX.y,t*.35)).g; float line=max(sst(.74-fe,.80+fe,a),sst(.62,.75,fold)*.7);
          gl_FragColor=vec4(.10+.35*sst(.35,.7,fold),line*.95,1.,1.);
        } else if(vX.x>2.5){ // \u816E\u523A\uFF1A\u8089\u8272\u7684\u5C16\uFF0C\u4E24\u8FB9\u52FE\u58A8
          float line = sst(.50-fe,.62+fe,a); float tip = sst(.55,1.,t);
          gl_FragColor = vec4(.10+.45*sst(.45,0.,t)*m.r*1.3+.22*tip, max(line,sst(.80,.97,t))*(.70+.4*n.b), .10+.25*tip, 1.);
        } else { // \u706B\u7130\u72B6\u7684\u9AEF\uFF1A\u6731\u7802\u6DE1\u67D3\uFF0C\u58A8\u52FE\u8FB9
          float line = sst(.62-fe,.62+fe,a); gl_FragColor = vec4(.12+.3*(1.-t)*m.r, line*(.55+.45*n.g), .85-.30*t, 1.);
        } }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i.art.hair,this.a=new D,this.b=new D,this.c=new D,this.d=new D}update(e,t,i,U,s){var u;let{a,b:r,c,d:o}=this,l=this.x;for(let h=0;h<this.n;h++){let p=this.roots[h],g=(u=this.grow[p.kind])!=null?u:1,v=p.len*s*g/Cn,d=h*(Cn+1)*3;a.set(...p.p).applyMatrix4(i),r.set(...p.d).transformDirection(i),l[d]=a.x,l[d+1]=a.y,l[d+2]=a.z;for(let m=1;m<=Cn;m++){let x=d+m*3,w=m/Cn,M=Math.sin(t*(1.5+p.seed*.7)-w*5.2+p.seed*9)*p.wave*w,$=Math.cos(t*1.17-w*4.1+p.seed*7)*p.wave*w;if(c.set(l[x-3],l[x-2],l[x-1]),o.copy(r).multiplyScalar(1),o.x+=M*.8+p.bend[0]*w,o.y+=$*.8+p.bend[1]*w,o.z+=p.bend[2]*w,o.normalize().multiplyScalar(v).add(c),!this.ok)l[x]=o.x,l[x+1]=o.y,l[x+2]=o.z;else{let _=1-Math.exp(-e*(16-11*w)*p.stiff);a.set(l[x],l[x+1],l[x+2]).lerp(o,_).sub(c).normalize();let I=this.pd||(this.pd=new D);m===1&&I.copy(r);let R=a.dot(I),b=p.kind===1?.955:.84;if(R<b&&(a.addScaledVector(I,-R),a.lengthSq()<1e-4&&a.set(0,.1,0),a.normalize().multiplyScalar(Math.sqrt(1-b*b)).addScaledVector(I,b)),p.kind===0||p.kind===2){let N=a.dot(r),A=p.kind?.9:.8-.16*w;N<A&&(a.addScaledVector(r,-N),a.lengthSq()<1e-4&&a.set(0,.1,0),a.normalize().multiplyScalar(Math.sqrt(1-A*A)).addScaledVector(r,A))}I.copy(a),a.multiplyScalar(v).add(c),l[x]=a.x,l[x+1]=a.y,l[x+2]=a.z}}if(p.kind===1)for(let m=1;m<Cn;m++){let x=d+m*3;for(let w=0;w<3;w++)l[x+w]=l[x+w]*.84+(l[x+w-3]+l[x+w+3])*.08}let f=this.attr.array,y=Cn*p.sub;for(let m=0;m<=y;m++){let x=m/y,w=m/p.sub,M=Math.min(Cn-1,w|0),$=w-M,_=d+Math.max(0,M-1)*3,I=d+M*3,R=I+3,b=d+Math.min(Cn,M+2)*3,N=$*$,A=N*$,T=(-A+2*N-$)/2,O=(3*A-5*N+2)/2,H=(-3*A+4*N+$)/2,P=(A-N)/2,k=(-3*N+4*$-1)/2,G=(9*N-10*$)/2,q=(-9*N+8*$+1)/2,V=(3*N-2*$)/2;o.set(l[_]*T+l[I]*O+l[R]*H+l[b]*P,l[_+1]*T+l[I+1]*O+l[R+1]*H+l[b+1]*P,l[_+2]*T+l[I+2]*O+l[R+2]*H+l[b+2]*P),a.set(l[_]*k+l[I]*G+l[R]*q+l[b]*V,l[_+1]*k+l[I+1]*G+l[R+1]*q+l[b+1]*V,l[_+2]*k+l[I+2]*G+l[R+2]*q+l[b+2]*V),r.copy(U).sub(o),c.crossVectors(a,r).normalize();let K=p.w*s*Math.min(1,g*1.6)*(p.kind===0?(.55+.9*Math.sin(Math.PI*Math.min(1,x*.8+.12)))*(1-.55*x):p.kind===1?1-x*.82:p.kind===4?(.45+.75*x)*Math.min(1,(1-x)*9+.12)*(.62+.38*Math.sin(x*9-t*4.2+p.seed*9)):p.kind===3?Math.pow(1-x,.8)*(.75+.5*Math.sin(Math.PI*Math.min(1,x*1.6+.1))):Math.sin(Math.PI*Math.pow(Math.min(1,x*.93+.07),.6))*(1-.2*x)*(1+.25*Math.sin(x*17+p.seed*9))),Z=(p.row+m)*6;f[Z]=o.x-c.x*K,f[Z+1]=o.y-c.y*K,f[Z+2]=o.z-c.z*K,f[Z+3]=o.x+c.x*K,f[Z+4]=o.y+c.y*K,f[Z+5]=o.z+c.z*K}}this.ok=!0,this.attr.needsUpdate=!0}}});var Gh=rt((QR,C2)=>{C2.exports="./a/bashe-bite-G63O4ESJ.jpg"});var zh=rt((jR,D2)=>{D2.exports="./a/bashe-feint-AKXPKZFH.jpg"});var Vh=rt((XR,K2)=>{K2.exports="./a/bashe-tail-2VT5QVQI.jpg"});var Ph=rt((BR,J2)=>{J2.exports="./a/bashe-5LNOIVYP.jpg"});var Lh=rt((eI,Y2)=>{Y2.exports="./a/jian-LERSO4DR.jpg"});var Zh=rt((tI,W2)=>{W2.exports="./a/swordsman-CAXJC26Y.jpg"});var Ch=rt((nI,Q2)=>{Q2.exports="./a/ult0-EIBZUOF5.jpg"});var Dh=rt((iI,j2)=>{j2.exports="./a/ult1-WC2QG5MG.jpg"});var Kh=rt((UI,X2)=>{X2.exports="./a/ult2-2MM5B4WO.jpg"});var Jh=rt((sI,B2)=>{B2.exports="./a/yinglong-bite-O3IMCPKF.jpg"});var Yh=rt((rI,ex)=>{ex.exports="./a/yinglong-feint-VDS4AI32.jpg"});var Wh=rt((aI,tx)=>{tx.exports="./a/yinglong-tail-DEMXWWVG.jpg"});var Qh=rt((oI,nx)=>{nx.exports="./a/yinglong-RU4M7XPI.jpg"});var jh=rt((cI,ix)=>{ix.exports="./a/zhulong-bite-VPIFNUXX.jpg"});var Xh=rt((lI,Ux)=>{Ux.exports="./a/zhulong-feint-KQW6SPRQ.jpg"});var Bh=rt((uI,sx)=>{sx.exports="./a/zhulong-tail-XWNVHMUJ.jpg"});var ef=rt((hI,rx)=>{rx.exports="./a/zhulong-ZLN7T7WS.jpg"});function ys(n,e,t){return t=Math.min(1,Math.max(0,(t-n)/(e-n))),t*t*(3-2*t)}var je,Mi,Nr,Jn,fx,Xo,dx,gn,si,Ar,Hr,xs=ft(()=>{Qe();je=54,Mi=27,Nr=Mi/(je-1),Jn=(n,e,t)=>new D(n,e,t),fx=[[-1,5.1,4.6],[-.35,6.75,3.9],[1.15,8.15,2.6],[2.85,7.75,1.2],[3.55,5.9,0],[2.75,4,-.9],[.75,2.95,-1.3],[-1.55,2.25,-1.3],[-3.15,.85,-1.1],[-3.05,-.95,-.9],[-1.35,-2,-.7],[.85,-2.15,-.6],[2.75,-2.05,-.6],[3.75,-1.55,-.8],[4.5,-.9,-1]].map(n=>Jn(...n)),Xo=new xi(fx,!1,"centripetal");Xo.arcLengthDivisions=600;dx=Xo.getLength(),gn=Array.from({length:je},(n,e)=>Xo.getPointAt(Math.min(1,e/(je-1)*Math.min(1,Mi/dx)))),si=Float32Array.from({length:je},(n,e)=>{let t=e/(je-1),i=.5+.26*ys(0,.22,t);return Math.max(.035,i*Math.pow(1-ys(.4,1.02,t),.85)+.02)});Ar=class{constructor(){this.p=gn.map(e=>e.clone()),this.t=gn.map(()=>Jn(0,0,1)),this.up=gn.map(()=>Jn(0,1,0)),this.side=gn.map(()=>Jn(1,0,0)),this.P=Array.from({length:je},(e,t)=>new De(0,0,0,si[t])),this.U=Array.from({length:je},()=>new De(0,1,0,0)),this.girth=1,this.tmp=Jn(0,0,0),this.dir=Jn(0,0,0),this.ax=Jn(0,0,0),this.raw=Jn(0,0,0),this.step=Jn(0,0,0)}update(e,t,i,U,s){var y;let{p:a,t:r,up:c,side:o,tmp:l,dir:u,ax:h,raw:p,step:g}=this,v=m=>s.live&&m>s.root;for(let m=0;m<je;m++){let x=m/(je-1),w=gn[m],M=i*(.1+.42*ys(.02,.5,x)),$=e*1.05-m*.235;l.set(w.x+M*.75*Math.sin($),w.y+M*.62*Math.sin($*.83+1.3)+.16*Math.sin(e*.62),w.z+M*.9*Math.cos($*.9+.5));let _=t(x,m);if(l.add(_),g.copy(l).sub(p),p.copy(l),m===0)a[0].copy(l);else{let I=v(m),R=I&&s.steer(m,g);I?l.copy(g):l.sub(a[m-1]);let b=I?R:Math.min(Nr*1.06,Math.max(Nr*.8,l.length()));if(l.normalize(),m>1){let N=l.dot(u),A=I?.5:.3;N<Math.cos(A)&&(h.copy(l).addScaledVector(u,-N).normalize(),l.copy(u).multiplyScalar(Math.cos(A)).addScaledVector(h,Math.sin(A)))}u.copy(l),a[m].copy(a[m-1]).addScaledVector(l,b)}}for(let m=0;m<je;m++)r[m].copy(a[Math.max(0,m-1)]).sub(a[Math.min(je-1,m+1)]).normalize();let d=this.want||(this.want=Jn(0,1,0)),f=Math.min(.05,Math.max(0,e-((y=this.last)!=null?y:e)));if(this.last=e,this.rest)for(let m=0;m<je;m++){c[m].addScaledVector(r[m],-c[m].dot(r[m])).normalize();let x=v(m);x?d.set(0,.8,.7).lerp(this.rest[m],1-s.near):d.copy(this.rest[m]),d.addScaledVector(r[m],-d.dot(r[m]));let w=d.length();if(w>.15){if(d.multiplyScalar(1/w),U>0){let $=m/(je-1),_=U*Math.PI*.9*ys(.16,.36,$)*(1-ys(.6,.84,$));l.crossVectors(r[m],d),d.multiplyScalar(Math.cos(_)).addScaledVector(l,Math.sin(_))}let M=d.dot(c[m]);M<-.95&&d.addScaledVector(o[m],.5),c[m].addScaledVector(d,f*w*Math.max(x?14:3,3-60*M)).addScaledVector(r[m],-c[m].dot(r[m])).normalize()}}else{for(let m=0;m<je;m++){d.set(a[m].x*.16,1,.35),d.addScaledVector(r[m],-d.dot(r[m]));let x=d.length();d.multiplyScalar(1/(x+1e-6)),m===0?c[m].copy(d):(c[m].copy(c[m-1]).addScaledVector(d,.22*x),c[m].addScaledVector(r[m],-c[m].dot(r[m])).normalize())}this.rest=c.map(m=>m.clone())}for(let m=0;m<2;m++)for(let x=1;x<je-1;x++)d.copy(c[x-1]).add(c[x+1]).multiplyScalar(.25).addScaledVector(c[x],.5),d.addScaledVector(r[x],-d.dot(r[x])),d.lengthSq()>.05&&c[x].copy(d).normalize();for(let m=0;m<je;m++)o[m].crossVectors(c[m],r[m]).normalize(),this.P[m].set(a[m].x,a[m].y,a[m].z,si[m]*s.girth(m)*this.girth),this.U[m].set(c[m].x,c[m].y,c[m].z,0)}},Hr=`
  uniform vec4 uP[${je}]; uniform vec4 uU[${je}];
  void spine(float s, out vec3 P, out vec3 T, out vec3 U, out vec3 S, out float R){
    float f = clamp(s,0.,1.)*${(je-1).toFixed(1)}; float i = min(floor(f), ${(je-2).toFixed(1)}); float t = f-i; int k = int(i);
    vec4 a = uP[max(k-1,0)], b = uP[k], c = uP[k+1], d = uP[min(k+2,${je-1})];
    vec4 m0 = (c-a)*.5, m1 = (d-b)*.5; float t2=t*t, t3=t2*t;
    vec4 q = (2.*t3-3.*t2+1.)*b+(t3-2.*t2+t)*m0+(-2.*t3+3.*t2)*c+(t3-t2)*m1;
    vec4 dq = (6.*t2-6.*t)*b+(3.*t2-4.*t+1.)*m0+(-6.*t2+6.*t)*c+(3.*t2-2.*t)*m1;
    P = q.xyz; R = max(q.w,.02); T = -normalize(dq.xyz);
    U = normalize(mix(uU[k].xyz, uU[k+1].xyz, t)); U = normalize(U-T*dot(U,T)); S = cross(U,T);
  }`});function px(){let n=[],e=[],t=[],i=0,U=(u,h,p,g,v,d,f,y)=>{let m=Ms()*.98;for(let x=0;x<v;x++)for(let w=0;w<d;w++){let[M,$,_]=y(w/(d-1)*2-1,x/(v-1));n.push(u,h,M,$),e.push(p,g,_,f+m)}for(let x=0;x<v-1;x++)for(let w=0;w<d-1;w++){let M=i+x*d+w;t.push(M,M+1,M+d,M+1,M+d+1,M+d)}i+=v*d},s=(u,h)=>{let p=h<.42?1:Math.sqrt(Math.max(0,1-((h-.42)/.58)**2));return[u*Math.max(p,.02),h,Math.max(Math.abs(u),h>.97?1:0,(h>.42,Math.abs(u)))]},a=(u,h)=>[u,h*(1-.3*u*u),Math.max(h>.98?1:0,Math.abs(u)>.98?.8:0)],r=.006,c=0;for(;r<.985;){let u=If(r),h=u>.3?15:u>.16?11:8,p=Math.PI*2*.735,g=p/h,v=Math.max(.085,g*u*.8),d=c%2?.5:0;for(let f=0;f<h+(d?0:1);f++){let y=-p/2+(f+d)*g;U(r,y,g*.56*(.95+.1*Ms()),v*1.75/Mi*(.94+.12*Ms()),5,3,0,s)}c%2===0&&U(r,Math.PI,.92,v*2.5/Mi,3,7,2,a),r+=v/Mi,c++}let o=0;for(let u=.012;u<.965;o++){let h=If(u),p=o%3===0?1:o%3===1?.62:.78,g=(h*.95+.1)*p*(.85+.3*Ms());U(u,(Ms()-.5)*.16,g,(h*.95+.06)/Mi,3,7,1,(v,d)=>[v,d,Math.max(d>.98||d<.02?1:0,v>.98?1:0)]),u+=(h*.3+.022)/Mi}let l=new pt;return l.setAttribute("position",new it(new Float32Array(i*3),3)),l.setAttribute("aA",new it(n,4)),l.setAttribute("aB",new it(e,4)),l.setIndex(i>65535?new FU(t,1):new TU(t,1)),l}function Ef(n,e,t,i){let U={...i,uP:{value:n.P},uU:{value:n.U},uInk:{value:e.ink},uBurst:t.uBurst,uCrack:t.uCrack,uTime:t.uTime,uRegrow:t.uRegrow},s=new we({side:et,transparent:!0,blending:on,uniforms:U,vertexShader:Hr+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif

      attribute vec4 aA, aB; uniform vec3 uBurst, uCrack; uniform float uTime, uRegrow, uFin;
      varying vec4 vQ; varying vec3 vN; varying vec3 vV; varying vec2 vS; varying float vGold, vCr;
      mat3 rot(vec3 a,float t){ float c=cos(t),s=sin(t),o=1.-c; return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*s,o*a.x*a.z-a.y*s,o*a.x*a.y-a.z*s,o*a.y*a.y+c,o*a.y*a.z+a.x*s,o*a.x*a.z+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+c); }
      void main(){
        float kind = floor(aB.w), rnd = fract(aB.w)/.98; vec3 P,T,U,S; float R;
        float s = aA.x + aA.w*aB.y; spine(s,P,T,U,S,R);
        float ang = aA.y; vec3 pos, nrm; float x = aA.z, b = aA.w;
        if(kind<.5){ ang += x*aB.x; nrm = cos(ang)*U+sin(ang)*S;
          float lift = .012+.085*b*b*(1.-.5*x*x)+.030*(1.-x*x); pos = P+nrm*R*(1.+lift*1.25);
          nrm = normalize(nrm+T*(.30*b-.1)*-1. + (cos(ang+x*.7)*U+sin(ang+x*.7)*S)*.25);
        } else if(kind<1.5){ float h = (x*.5+.5);                 // h \u6839\u2192\u68A2\uFF0Cb \u6A2A\u8FC7\u8FD9\u6839\u9B23
          float tall = aB.x*uFin, back = h*h*tall*1.35+h*tall*.25; vec3 P2,T2,U2,S2; float R2; float w = aB.y*(1.-h*h)*.62*(1.+.25*sin(h*7.+rnd*6.));
          spine(aA.x + back/27. + (b-.35)*w, P2,T2,U2,S2,R2); vec3 up = cos(ang)*U2+sin(ang)*S2; nrm = S2;
          float wav = (sin(uTime*2.6-aA.x*60.+h*2.6)*.16+sin(uTime*4.1-aA.x*130.)*.05)*h*h*tall*1.6;
          pos = P2+up*(R2*.93+tall*h)+S2*wav;
        } else { ang += x*aB.x; nrm = cos(ang)*U+sin(ang)*S; pos = P+nrm*R*(1.0+.05*b); }
        // \u63A5\u4F4F\u4E00\u62DB\u88C2\u4E00\u6BB5\uFF1A\u9CDE\u7FD8\u8D77\u6765\u3001\u677E\u52A8\u3001\u6389\u51E0\u7247\uFF0C\u7F1D\u91CC\u900F\u91D1
        float sc_ = aA.x+(fract(rnd*57.3)-.5)*.03, cr_ = sc_<.27 ? uCrack.x : sc_<.55 ? uCrack.y : uCrack.z; vCr = 0.;
        if(cr_>0.){ float z0 = sc_<.27?0.:sc_<.55?.27:.55, zl = sc_<.27?.27:sc_<.55?.28:.40; vCr = sst(.0,.02,z0+zl*cr_-sc_); if(kind<.5){ vec3 C,Tc,Uc,Sc; float Rc; spine(aA.x,C,Tc,Uc,Sc,Rc); pos += nrm*Rc*vCr*b*(.10+.22*fract(rnd*91.7))*(1.+.25*sin(uTime*19.+rnd*40.)); // \u524D\u7F18\u7ECF\u8FC7\u65F6\u6574\u7247\u9CDE\u4E00\u8D77\u677E\u8131\uFF0C\u7559\u4E0B\u7B4B\u9AA8\u548C\u96F6\u6563\u7684\u6B8B\u7532\u3002
          if(fract(rnd*133.1)<.68){
            float peel=sst(.0,.034,z0+zl*cr_-sc_);
            vec3 out0=cos(aA.y)*Uc+sin(aA.y)*Sc;
            pos=C+(pos-C)*(1.-sst(.63,1.,peel))
                 +peel*(out0*1.7+vec3(1.5*fract(rnd*29.)-.75,.7-1.7*peel,0.));
          } } }
        // \u7834\u7532\uFF1A\u4ECE\u9888\u5230\u5C3E\u4F9D\u6B21\u5265\u843D\uFF0C\u7FFB\u7740\u98DE\u6563
        float gold = 0.;
        float sj = aA.x+(fract(rnd*57.3)-.5)*.075+(kind>.5&&kind<1.5?.0:.0), seg0 = sj<.27?0.:sj<.55?.27:.55, segT = sj<.27?uBurst.x:sj<.55?uBurst.y:uBurst.z; if(fract(rnd*29.7)>.95 && kind<.5){ segT = uBurst.z; seg0 = .55-.4; }
        if(segT>0. && uRegrow<=0.){
          float d = segT - (aA.x-seg0)*1.0 - rnd*.16;
          if(d>0.){ vec3 C,Tc,Uc,Sc; float Rc; spine(aA.x,C,Tc,Uc,Sc,Rc); float a0=aA.y; vec3 out0 = cos(a0)*Uc+sin(a0)*Sc; vec3 c0 = C+out0*Rc;
            float h1=fract(rnd*17.3), h2=fract(rnd*41.7), h3=fract(rnd*83.1);
            vec3 vel = out0*(2.2+4.6*h1)+vec3(h2-.5,h3*.6,h1-.3)*3.4; float drag = (1.-exp(-d*1.7))/1.7;
            vec3 ax = normalize(vec3(h1-.5,h2-.5,h3-.5)+.01);
            pos = c0+rot(ax,d*(5.+9.*h2))*(pos-c0)*(kind>1.5?.55:(1.-.45*h3))*(1.-sst(1.5,2.55,d+h3*.6)) + vel*drag + vec3(sin(d*3.+h1*6.)*.25,-1.15*d*d*.55,0.);
            nrm = rot(ax,d*(5.+9.*h2))*nrm; gold = 1.-sst(1.5,2.6,d+h3*.6); 
            pos = mix(c0,pos, 1.); if(d>2.9) pos = c0; }
        }
        float grow = uRegrow>0. ? sst(0.,.16,uRegrow*1.25-aA.x-rnd*.08) : 1.;
        if(uRegrow>0.) { vec3 C,Tc,Uc,Sc; float Rc; spine(aA.x,C,Tc,Uc,Sc,Rc); pos = mix(C,pos,grow); }
        vec4 mv = viewMatrix*vec4(pos,1.); vV = -mv.xyz; vN = mat3(viewMatrix)*nrm;
        vQ = vec4(x,b,aB.z,kind+rnd*.5); vS = vec2(aA.x, ang); vGold = gold;
        gl_Position = projectionMatrix*mv;
      }`,fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif

      varying vec4 vQ; varying vec3 vN, vV; varying vec2 vS; varying float vGold, vCr; uniform float uRed, uDark, uGild;
      void main(){
        float kind = floor(vQ.w), rnd = fract(vQ.w)*2., b = vQ.y, e = vQ.z;
        float nv = abs(dot(normalize(vN),normalize(vV)));
        vec3 nz = ink(vec2(vS.x*9.+vQ.x*.05, vS.y*.21+b*.07)+rnd*.37).rgb;
        float back = sst(-.4,1.,cos(vS.y));             // \u80CC\u6DF1\u8179\u6D45
        float lit = clamp(dot(normalize(vN), normalize(vec3(-.35,.72,.60)))*.5+.5,0.,1.);
        float wash, line, red;
        float fe = fwidth(e)*1.2;
        if(kind<.5){
          float lw = .16+.20*nz.b*(.5+.5*rnd);
          lw *= mix(1.75,.62,sst(.30,.80,lit)); line = sst(1.-lw-fe, 1.-lw+fe*.6, e)*(.62+.38*nz.g)*mix(1.,sst(.30,.72,b),sst(.50,.78,lit));   // \u80CC\u5149\u91CD\u58A8\uFF0C\u53D7\u5149\u53EA\u7559\u534A\u5F27
          float root = sst(.66,.26,b);
          wash = root*.80 + (1.-lit)*.62 + .10*nz.r + sst(.45,.0,nv)*.5;
          red = (.20+.55*back)*(.45+.55*sst(.25,.75,b));
        } else if(kind<1.5){
          float h = vQ.x*.5+.5, mid = abs(b-.5)*2.; float fm = fwidth(b)*2.2;
          float ray = sst(.30,.75,ink(vec2(b*.35+rnd*3.1, h*.10+rnd)).g);
          line = max(sst(.70-fm,.70+fm*.5,mid), ray*.55*(1.-h*.5)); wash = .42*(1.-h)+.12*nz.r; red = .55+.35*h;
        } else {
          line = sst(.72-fe,.72+fe,e)*.85; wash = sst(.75,.2,b)*.55+(1.-lit)*.5+.08*nz.r; red = .10;
        }
        if(kind<1.5){ float lost = sst(.50,.66, ink(vec2(vS.x*2.3+.2, cos(vS.y)*.10+.37)).r*.6+ink(vec2(vS.x*5.1, sin(vS.y)*.16)).g*.4 + (lit-.62)*.32);   // \u7EA6\u4E09\u6210\u7684\u9CDE\u5316\u8FDB\u7EE2\u91CC
          line *= 1.-lost*(kind<.5?.72:.45); wash *= 1.-lost*.35; red *= 1.-lost*.86; }
        red *= uRed; wash += uDark*(.35+.65*(1.-lit)); float gilt = uGild*sst(.35,.85,lit)*(.55+.45*nz.g)*(kind<.5 ? sst(.15,.6,b) : .8);
        line = min(line, 1.); float seam = vCr*sst(.50,.95,e)*(kind<.5?1.:.6)*(.65+.5*nz.b);
        float leaf = pow(abs(dot(normalize(vN), normalize(vec3(-.25,.55,.80)))),5.);
        gl_FragColor = vec4(clamp(wash,0.,1.), clamp(line*(1.-vGold*.55)*(1.-seam*.85),0.,1.), red*.72*(1.-vGold)*(1.-seam*.5), .10+gilt*.55*(1.-vGold)+seam*.80+vGold*(.16+.95*leaf)*(.75+.5*nz.g));
      }`}),a=new Me(px(),s);a.frustumCulled=!1,a.renderOrder=t.art.body;let r=520,c=14,o=[],l=[];for(let f=0;f<=r;f++)for(let y=0;y<=c;y++)o.push(f/r,y/c*Math.PI*2);for(let f=0;f<r;f++)for(let y=0;y<c;y++){let m=f*(c+1)+y;l.push(m,m+1,m+c+1,m+1,m+c+2,m+c+1)}let u=new pt;u.setAttribute("position",new it(new Float32Array(o.length/2*3),3)),u.setAttribute("aC",new it(o,2)),u.setIndex(l);let h=new Me(u,new we({side:et,transparent:!0,blending:on,uniforms:{...U,uCore:t.uCore,uHurt:t.uHurt,uHurtS:t.uHurtS,uScar:t.uScar},vertexShader:Hr+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
attribute vec2 aC; uniform vec3 uBurst; uniform float uRegrow; varying vec2 vC; varying vec3 vN,vV; void main(){ vec3 P,T,U,S; float R; spine(aC.x,P,T,U,S,R); vec3 n = cos(aC.y)*U+sin(aC.y)*S; float s0=aC.x<.27?0.:aC.x<.55?.27:.55, sT=aC.x<.27?uBurst.x:aC.x<.55?uBurst.y:uBurst.z; float bare=sst(0.,.3,sT-(aC.x-s0))*(1.-sst(0.,.16,uRegrow*1.25-aC.x)); float a2=abs(fract(aC.x*96.)-.5)*2.; float upv=cos(aC.y); float bump=mix(.93, .74+.13*sst(.45,1.,abs(fract(aC.x*96.+(1.-upv)*.55)-.5)*2.)+.42*pow(max(upv,0.),22.)*sst(.25,.95,a2), bare); vec4 mv = viewMatrix*vec4(P+n*R*bump-T*R*.30*bare*pow(max(upv,0.),22.)*a2,1.); vC=aC; vN=mat3(viewMatrix)*n; vV=-mv.xyz; gl_Position = projectionMatrix*mv; }`,fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 vC; varying vec3 vN,vV; uniform float uCore,uTime,uHurt,uHurtS,uRegrow,uScar[9]; uniform vec3 uBurst; void main(){ float nv = abs(dot(normalize(vN),normalize(vV)));
      float up = cos(vC.y), sd = abs(sin(vC.y)); float n = ink(vec2(vC.x*6.,vC.y*.3)).g, n2 = ink(vec2(vC.x*2.2-uTime*.05,vC.y*.12)).r;
      float id0 = floor(vC.x*96.+(1.-up)*.55+.5), hr = fract(sin(id0*12.9)*43758.5);
      float al = vC.x*96. + (1.-up)*.55;                                    // \u808B\u4ECE\u80CC\u810A\u659C\u659C\u5F80\u540E\u6536
      float tp = sst(-1.1,.75,up); float rib = abs(fract(al)-.5)*2.; float fa = fwidth(al)*2.;
      float wR = (.15+.36*tp*tp)*(.50+.85*hr)*(.75+.5*n);                     // \u6839\u7C97\u68A2\u5C16\uFF0C\u6839\u6839\u4E0D\u540C
      float ribs = sst(1.-wR-fa,1.-wR+fa*.3,rib)*sst(-1.02+.22*hr,-.86+.22*hr,up);
      float knob = sst(.55,.9,abs(fract(vC.x*96.)-.5)*2.); float vert = sst(.90-.06*knob,.95-.06*knob,up)*(.55+.45*knob);   // \u4E00\u8282\u4E00\u8282\u7684\u690E\u9AA8
      float shade = sst(1.,1.-wR,rib)*.5+.5; ribs = max(ribs*(.55+.45*shade),vert)*(1.-.75*sst(.7,1.8,fa));
      float pulse = .6+.55*n2; float glow = pow(nv,1.6)*pulse*(.35+.5*n);
      float sj = vC.x+(n-.5)*.075; float seg0 = sj<.27?0.:sj<.55?.27:.55, segT = sj<.27?uBurst.x:sj<.55?uBurst.y:uBurst.z;
      float bare = sst(.0,.30,segT-(sj-seg0)*1.0)*step(.0001,segT)*(1.-sst(0.,.16,uRegrow*1.25-vC.x));
      float cut_=0.; for(int i=0;i<9;i++){ float q=(vC.x-uScar[i]+sin(vC.y*2.+float(i)*1.7)*.006)/.0042; cut_=max(cut_,exp(-q*q)*step(0.,uScar[i])); }   // \u5200\u53E3\uFF1A\u9AA8\u65AD\u4E86\uFF0C\u91CC\u9762\u8FD8\u7EA2\u7740
      ribs *= 1.-cut_;
      float hq = (vC.x-uHurtS)/.055, hurt = uHurt*exp(-hq*hq);                  // \u53EA\u4EAE\u6328\u5200\u7684\u90A3\u4E00\u622A
      float fire = sst(.42,.78,n2*.6+n*.4)*pow(nv,1.3)*(1.-ribs);     // \u808B\u95F4\u7684\u4F59\u706B
      float day = bare*(1.-uCore);
      gl_FragColor = vec4(mix(.95,.35,uCore)-day*(.52*pow(nv,1.6)*(.55+.9*n)*(.45+.55*sst(.0,.6,rib))+.15*fire), ribs*uCore*(.45+.55*nv), .22*(1.-bare)+day*(.18+.95*fire)+uCore*fire*.45+cut_*uCore*.95, .06+uCore*glow*.40+hurt*uCore*(ribs*(.55+.5*n)+fire*.5)+cut_*uCore*.10+day*ribs*(.40+.75*nv)*(.72+.45*n)*(.75+.35*hr)); }`}));h.frustumCulled=!1,h.renderOrder=t.art.core;let p=[],g=[];for(let f=0;f<=150;f++)p.push(f/150,-1,f/150,1);for(let f=0;f<150;f++)g.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2);let v=new pt;v.setAttribute("position",new it(new Float32Array(p.length/2*3),3)),v.setAttribute("aC",new it(p,2)),v.setIndex(g);let d=new Me(v,new we({...Cu,side:et,uniforms:{...U,uW:{value:3}},vertexShader:Hr+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
attribute vec2 aC; uniform float uW; varying vec3 vC; varying vec3 vP; void main(){ vec3 P,T,U,S; float R; spine(aC.x,P,T,U,S,R); vec3 V = normalize(cameraPosition-P); vec3 sd = normalize(cross(T,V)+1e-4); float w = R*uW+.55; vec3 q = P+sd*aC.y*w-V*R*.9; float end=abs(dot(T,V)); vC=vec3(aC.x,aC.y,1.-sst(.72,.93,end)); vP=q; gl_Position = projectionMatrix*viewMatrix*vec4(q,1.); }`,fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec3 vC; varying vec3 vP; uniform float uTime; void main(){ float d = abs(vC.y); vec3 n = ink(vP.xy*.055+vec2(uTime*.004,0.)).rgb; vec3 n2 = ink(vP.xy*.021+.3).rgb;
      float f = exp(-d*d*4.6)*sst(1.,.55,d); float side = .55+.75*sst(.30,.75,n2.r); f *= vC.z*side*(.55+.7*n.g)*sst(0.,.05,vC.x)*sst(1.,.93,vC.x);
      gl_FragColor = vec4(f*.92,0.,0.,0.); }`}));return d.frustumCulled=!1,d.renderOrder=t.art.halo,{mesh:a,core:h,halo:d,tris:a.geometry.index.count/3}}var If,$f,Ms,Sf=ft(()=>{Qe();xs();Mt();If=n=>{let e=Math.min(.9999,Math.max(0,n))*(je-1),t=e|0;return si[t]+(si[t+1]-si[t])*(e-t)},$f=11,Ms=()=>($f=$f*16807%2147483647)/2147483647});var Ff,Tf=ft(()=>{Ff={upper:{p:[0,39680],n:[79360,39680],u:[119040,19840],i:[158720,45e3]},horns:{p:[248720,9724],n:[268168,9724],u:[277892,4862],i:[287616,10800]},teethU:{p:[309216,5904],n:[321024,5904],u:[326928,2952],i:[332832,5100]},jaw:{p:[343032,11504],n:[366040,11504],u:[377544,5752],i:[389048,13800]},teethL:{p:[416648,4500],n:[425648,4500],u:[430148,2250],i:[434648,3900]},tongue:{p:[442448,1268],n:[444984,1268],u:[446252,634],i:[447520,1380]}}});function gx(n,e,t){let i=new Int16Array(t,e.p[0],e.p[1]),U=new Float32Array(i.length/4*3);for(let r=0;r<i.length/4;r++)for(let c=0;c<3;c++)U[r*3+c]=i[r*4+c]/32767*2;n.setAttribute("position",new yt(U,3));let s=new Int8Array(t,e.n[0],e.n[1]),a=new Float32Array(s.length/4*3);for(let r=0;r<s.length/4;r++)for(let c=0;c<3;c++)a[r*3+c]=s[r*4+c]/127;n.setAttribute("normal",new yt(a,3)),n.setAttribute("uv",new yt(new Uint16Array(t,e.u[0],e.u[1]),2,!0)),n.setIndex(new yt(new Uint16Array(t,e.i[0],e.i[1]),1))}function Of(n,e,t){let i=new Kt,U=new Kt;i.add(U);let s={},a=(m,x,w=i)=>{let M=new Me(new pt,bf(x,e,n,t));return s[m]=M.geometry,M.frustumCulled=!1,M.renderOrder=e.art.head,w.add(M),M};a("upper",0);let r=a("horns",1);a("teethU",2);let c=new Kt;U.position.set(...Gr),c.position.set(-Gr[0],-Gr[1],-Gr[2]),U.add(c),a("jaw",0,c),a("teethL",2,c),a("tongue",3,c);let o=[];for(let m of[-1,1]){let x=new Me(new ss(ws[3],24,18),new we({transparent:!0,blending:on,uniforms:{uOpen:e.uOpen,uS:{value:m},uLook:e.uLook},vertexShader:"varying vec3 vO,vN,vV; void main(){ vO=normalize(position); vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-mv.xyz; gl_Position=projectionMatrix*mv; }",fragmentShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec3 vO,vN,vV; uniform float uS; uniform vec2 uLook; void main(){ vec3 g = normalize(vec3(uS*.55+uLook.x,uLook.y,.74)); float a = acos(clamp(dot(normalize(vO),g),-1.,1.)); float fe=fwidth(a);
        float pupil = 1.-sst(.20-fe,.20+fe,a); float ring = sst(.47-fe,.47,a)*(1.-sst(.50,.50+fe,a))*.8; float iris = 1.-sst(.46,.49,a); float nv = dot(normalize(vN),normalize(vV)); float top = sst(.10,.62,vO.y);
        gl_FragColor = vec4(.03+sst(.75,.25,nv)*.55+iris*.26+top*.75, max(max(pupil,ring*.95),sst(.36,.16,nv)), iris*.18*(1.-pupil), .14+iris*(1.-pupil)*.62); }`}));x.position.set(m*ws[0],ws[1],ws[2]),x.renderOrder=e.art.head,i.add(x);let w=new Me(new ss(ws[3]*1.07,24,10,0,Math.PI*2,0,Math.PI*.5),bf(4,e,n,t));w.material.side=et,w.position.copy(x.position),w.renderOrder=e.art.head,w.rotation.order="YXZ",w.rotation.y=m*.72,w.tilt=m*.42,i.add(w),o.push(w)}let l=[],u=[],h=5,p=()=>(h=h*16807%2147483647)/2147483647,g=[];for(let m of[-1,1]){for(let w=0;w<30;w++){let M=w/5|0,$=Math.min(1,(M+.5)/6+(w%5-2)*.022),_=.52-$*.72,I=-.42-.22*p()+.12*Math.sin($*3),R=(.18+.3*Math.sin($*2.4))*m;g.push({p:[R,_,I],d:[m*(.34+.28*(M*.618%1)+.05*p()),.46-$*.82+.05*p(),-.95],len:(w%5===2?1.95:1.15+.5*p())*(1.05-.3*$),w:.1+.04*p(),wave:.3,bend:[0,.16,0],stiff:1.7,kind:0,seed:p()})}for(let w=0;w<6;w++)g.push({p:[m*(.3+.052*w),.43+.045*w,.24-.085*w],d:[m*.45,.62,-.6],len:.5+.22*p(),w:.046,wave:.12,bend:[0,0,0],stiff:2,kind:0,seed:p()});for(let w=0;w<9;w++)g.push({p:[m*(.43-.012*w),-.03-.028*w,-.22+.085*w],d:[m*.5,-.4,-.78],len:.62+.34*p(),w:.05,wave:.16,bend:[0,-.1,0],stiff:1.5,kind:0,seed:p()});let x=(w,M,$,_,I,R,b,N)=>{for(let A=0;A<M;A++){let T=(A+.15+.7*p())/M*(w.length-1),O=Math.min(w.length-2,T|0),H=T-O,P=[0,1,2].map(G=>w[O][G]+(w[O+1][G]-w[O][G])*H),k=Math.sin(Math.PI*Math.min(1,.25+.75*A/M));N.push({p:[P[0]*m,P[1],P[2]],d:[m*($+.3*p()),_+.5*(p()-.5),I+.3*(p()-.5)],len:R*(.6+.6*p())*(.55+.6*k),w:b*(.8+.5*p()),wave:.04,bend:[0,.25*(p()-.3),-.2],stiff:14,kind:3,seed:p()})}};x([[.33,.1,.46],[.45,.09,.2],[.52,.06,-.06],[.52,.03,-.3]],11,.75,.1,-.75,.34,.03,g),x([[.4,-.05,.36],[.46,-.03,.14],[.5,-.1,-.1],[.5,-.13,-.26]],9,.75,-.25,-.75,.3,.028,g),x([[.44,.52,.02],[.36,.47,.24],[.24,.4,.4],[.14,.35,.5]],8,.3,.85,-.4,.2,.026,g),x([[.21,-.31,.8],[.31,-.33,.42],[.41,-.28,.1],[.44,-.18,-.12]],13,.62,-.45,-.65,.34,.03,l),u.push({p:[m*.3,.092,1.165],d:[m*.95,.34,.22],len:2.45,w:.024,wave:.75,bend:[m*-.12,-.75,-1.2],stiff:.8,kind:1,seed:.3+.4*(m>0)})}for(let m=0;m<9;m++){let x=m/8*2-1;l.push({p:[x*.14,-.32,1.04-.16*Math.abs(x)-.08*p()],d:[x*.35,-.95,-.3],len:.52+.3*(1-Math.abs(x))+.1*p(),w:.04,wave:.22,bend:[0,0,-.35],stiff:1.1,kind:0,seed:p()})}let v=new Dn(n,g,e),d=new Dn(n,l,e),f=new Dn(n,u,e);return f.mesh.renderOrder=e.art.whisker,{g:i,jaw:U,lids:o,horns:r,hair:v,hairJ:d,hairW:f,inner:c,fill:m=>Object.entries(s).forEach(([x,w])=>gx(w,Ff[x],m))}}var ws,Gr,_f,vx,bf,qf=ft(()=>{Qe();Tf();Mt();br();ws=[.292,.232,.302,.146],Gr=[0,-.04,-.16],_f=1.72;vx="varying vec2 vT; varying vec3 vN,vV,vO; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vT=uv; vO=position; vN=normalMatrix*normal; vV=-mv.xyz; gl_Position=projectionMatrix*mv; }",bf=(n,e,t,i)=>new we({transparent:!0,blending:on,uniforms:{uInk:{value:t.ink},uHead:{value:t.head},uKind:{value:n},uTime:e.uTime,uNightK:e.uNightK,...i},vertexShader:vx,fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif

    varying vec2 vT; varying vec3 vN,vV,vO; uniform float uKind,uNightK,uRed,uDark,uGild; uniform sampler2D uHead;
    void main(){
      vec3 n = normalize(vN), v = normalize(vV); float nv = max(dot(n,v),0.);
      vec3 p = uKind>3.5 ? vec3(.30,0.,.10) : texture2D(uHead, vT).rgb;
      vec3 nz = ink(vec2(vO.z*.55+vO.y*.2, vO.y*.6+abs(vO.x)*.35)).rgb;
      float lit = clamp(dot(n, normalize(vec3(-.40,.75,.52)))*.5+.5,0.,1.);
      float fw = clamp(length(vec2(dFdx(nv),dFdy(nv)))*1.6, .02, .5);
      float rim = sst(.16+.16*nz.g+fw,.06, nv);            // \u8F6E\u5ED3\u7EBF\uFF1A\u7C97\u7EC6\u968F\u7B14
      float line = max(p.g, rim*(.8+.3*nz.b));
      float wash = p.r + sst(.66,.12,lit)*(.50+.45*nz.b) + sst(.60,.15,nv)*(.22+.34*nz.g);
      float red = p.b;
      if(uKind>3.5){ float e=length(vO.xz)/.155; float ey=vO.y/.155; line = max(rim, sst(.10,.0,abs(ey-.05))+sst(.05,.0,abs(ey-.52-.1*vO.x/.155))*.6*nz.g*1.6); wash=.62*(1.-.7*ey)+.22*sst(.45,.75,nz.b); line=max(line, sst(.70,.86,nz.g)*.22); red=.12; }
      float hide = uKind<1.5||uKind>3.5 ? 1. : 0.;             // \u7259\u548C\u820C\u4E0D\u8DDF\u7740\u6362\u8272
      wash += hide*uDark*(.30+.60*(1.-lit)); red *= mix(1.,uRed,hide); float gilt = hide*uGild*sst(.45,.9,lit)*(.5+.5*nz.g)*.5;
      gl_FragColor = vec4(clamp(wash,0.,1.), clamp(line,0.,1.), red*.9, uKind>1.5&&uKind<2.5 ? mix(.12,.85,uNightK)*(.45+.55*lit) : .10+gilt);
    }`})});function Nf(n,{horns:e,mane:t,whisker:i,spike:U,tuft:s,fin:a,girth:r,red:c,dark:o,gild:l},{spine:u,head:h,tail:p}){n.uRed.value=c,n.uDark.value=o,n.uGild.value=l,n.uFin.value=a,u.girth=r,h.horns.visible=e>0,h.horns.scale.setScalar(e||1),h.horns.position.set(...yx).multiplyScalar(1-(e||1));for(let g of[h.hair,h.hairJ,h.hairW,p])g.grow=[t,i,s,U]}var kf,yx,Af=ft(()=>{kf=()=>Object.fromEntries(["uRed","uDark","uGild","uFin"].map(n=>[n,{value:n==="uRed"||n==="uFin"?1:0}])),yx=[0,.43,-.1]});var Gf,Hf=ft(()=>{Gf="./a/head-2BQLBFOB.jpg"});var Vf,zf=ft(()=>{Vf="./a/head-SHVIBO7M.bin"});function Lf(){let n=Array.from({length:je},(d,f)=>Pf.getPointAt(Math.min(1,f*27/(je-1)/Pf.getLength()))),e=gn.map((d,f)=>gn[Math.max(0,f-1)].clone().sub(gn[Math.min(je-1,f+1)]).normalize()),t=[],i=Fe(),U=new pn,s=new EU,a={live:!1,turn:U,jaw:0,down:0,roll:0,start:u,tick:h,at:p,calm:g,clear:v,names:Object.keys(Bo)},r=-1,c=!1,o=0;function l({rise:d,hang:f},y){if(y<=0)return 0;if(y<d)return Math.sin(y/d*Math.PI*.5);let m=y-d-f;return m<=0?1:Math.exp(-m*4.6)*Math.cos(m*10.5)}function u(d,{side:f,force:y,at:m}){let x=Bo[d];if(c=!1,a.live=!0,x.roll&&(o||(o=.001)),x.down)return r=0,x.rise;let w=e[Math.round(m*(je-1))],M=-w.y*f+w.x*.9<0?-1:1;return t.push({style:x,side:f,force:y,s:m,flip:M,age:0}),t.length>4&&t.shift(),x.rise}function h(d){if(!a.live)return;for(let y=t.length;y--;)(t[y].age+=d)>1.6&&t.splice(y,1);if(c)a.down=Math.max(0,a.down-d/.8);else if(r>=0){r+=d;let y=r/Bo.fall.rise;a.down=y<1?y*y:1-.055*Math.exp(-(y-1)*2.4)*Math.abs(Math.sin((y-1)*4.6))}o&&(o=c?Math.max(0,o-d/.8):Math.min(1,o+d/.5)),a.roll=oe(0,1,o),a.jaw=0,s.set(0,0,0);for(let{style:y,side:m,force:x,age:w}of t){let M=l(y,w)*x;a.jaw+=y.jaw*Math.max(0,M),s.x+=y.turn[0]*M,s.y+=y.turn[1]*M,s.z+=y.turn[2]*M}let f=oe(0,1,a.down);s.x+=.3*f,s.y-=.35*f,s.z+=.85*f,U.setFromEuler(s),!t.length&&!a.down&&!o&&v()}function p(d,f,y){i.set(0,0,0);for(let{style:m,side:x,force:w,s:M,flip:$,age:_}of t){let{back:I,whip:R,speed:b,rise:N}=m,A=1-oe(0,.52,d),T=l(m,_-d*.16)*w*A;i.x+=I[0]*x*T,i.y+=I[1]*T,i.z+=I[2]*T;let O=Math.max(0,_-N)*b,H=q=>Math.exp(-((q/.085)**2))*Math.cos(q*15),P=Math.min(1,_/N),k=(O<.02?P*H(d-M):.5*(H(d-M-O)+H(d-M+O)))*R*w*Math.exp(-O*.9)*$*(.62+.75*d)*oe(.05,.26,d),G=e[f];i.x-=G.y*k,i.y+=G.x*k}if(a.down){let m=Math.min(1,a.down*(1.12-.12*Math.cos(d*9))),x=gn[f],w=n[f];i.x+=(w.x-x.x-y.x)*m,i.y+=(w.y-x.y-y.y)*m,i.z+=(w.z-x.z-y.z)*m}return i}function g(){c=!0,r=-1}function v(){t.length=0,r=-1,a.live=!1,a.jaw=a.down=a.roll=o=0,U.identity()}return a}var Bo,Pf,Zf=ft(()=>{Qe();St();xs();Bo={reel:{rise:.05,hang:.05,back:[.85,1.9,-2.9],turn:[-.92,.3,.34],jaw:.82,whip:1.15,speed:1.9},shove:{rise:.05,hang:.03,back:[.8,.75,-1.1],turn:[-.34,.26,.3],jaw:.42,whip:1.5,speed:1.7,roll:!0},snap:{rise:.05,hang:.27,back:[.75,1.75,-2.7],turn:[-1,.3,.3],jaw:.9,whip:1.35,speed:1.5,roll:!0},fall:{rise:.42,down:!0,roll:!0}},Pf=new xi([[-.95,-.1,4.2],[.35,.75,3.9],[1.95,1.35,2.7],[3.2,1,.9],[3.1,.1,-.7],[1.6,-.1,-1.4],[-.4,.75,-1.5],[-2.3,.65,-1.3],[-3.45,-.65,-1.1],[-2.6,-1.9,-.8],[-.6,-2.35,-.7],[1.4,-2.3,-.6],[3.2,-2.1,-.7],[4.6,-1.6,-.9],[6.2,-1.2,-1]].map(n=>Fe(...n)),!1,"centripetal")});function Rx(n,e){let t=new xi([gn[n].clone(),...e.map(h=>Fe(...h))],!1,"centripetal");t.arcLengthDivisions=400;let i=je-1-n,U=t.getLength()/Nr,s=0;for(let h=1;h<=i;h++)s+=Df(h/i);let a=(U-i)/s,r=gn[n].clone(),c=Fe(),o=[],l=[],u=0;for(let h=1;h<=i;h++){u+=1+a*Df(h/i),t.getPointAt(Math.min(1,u/U),c);let p=c.clone().sub(r);l.push(p.length()),o.push(p.normalize()),r.copy(c)}return{dirs:o,lens:l}}function Jf(){let n=Fe(),e=Fe(),t={side:1,up:0,swing:0,back:0,sway:0,live:!1,root:je,steer:r,girth:c,near:0,tick:i};function i(){t.live=t.up>.001,t.live&&(t.root=Kf[t.side].root),t.near=s(1)}let U=o=>(o-t.root)/(je-1-t.root),s=o=>oe(o*.22,.72+o*.28,t.up);function a(o,l,u,h){let p=Math.min(.9999,Math.max(-.9999,l.dot(u))),g=Math.acos(p),v=Math.sin(g),d=Math.sin((1-h)*g)/v,f=Math.sin(h*g)/v;return o.set(l.x*d+u.x*f,l.y*d+u.y*f,l.z*d+u.z*f)}function r(o,l){let u=U(o),h=o-t.root-1,{raise:p,through:g,hit:v,past:d}=Kf[t.side],f=s(u),y=l.length(),m=t.swing;m>0&&m<1&&(m=m**(3.2+1.6*u)),m+=t.sway*u;let x;return m<=1?(g&&m>0?(a(e,p.dirs[h],g.dirs[h],m),a(n,g.dirs[h],v.dirs[h],m),a(n,e,n,m)):a(n,p.dirs[h],v.dirs[h],m),x=Se(p.lens[h],v.lens[h],m)):(a(n,v.dirs[h],d.dirs[h],m-1),x=Se(v.lens[h],d.lens[h],m-1)),t.back&&!g&&a(n,n,p.dirs[h],t.back),l.normalize(),a(l,l,n,f).normalize(),Se(y,x,f)}function c(o){if(!t.live||o<=t.root)return 1;let l=U(o),u=Cf+(si[t.root]-Cf)*(1-l)**.8*(1+.35*oe(0,.5,l));return Se(1,u/si[o],s(l))}return t}var wx,Cf,Df,Kf,Yf=ft(()=>{Qe();St();xs();wx={"-1":{root:30,raise:[[-2.7,1.3,-.7],[-3.3,-.1,1.8],[-2.9,-1.1,4.4],[-1.6,-1.4,6.4],[-.3,-.8,7.6],[.1,.3,8.3],[-.2,1.3,8.7]],hit:[[-2.8,1.2,-.7],[-3.6,-.6,1.8],[-3.4,-2,4.6],[-2.6,-2.9,7.3],[-.8,-3,9.8]],past:[[-2.7,1.2,-.7],[-3.5,-.8,2],[-3.2,-2.6,5.2],[-2.2,-3.8,8],[-.8,-4.2,9.4]]},1:{root:26,raise:[[-1.5,2.1,-1],[-2.7,.4,.4],[-1.9,-1.1,2.6],[0,-1.6,5],[1.8,-1.3,6.8],[2.7,-.2,7.7],[2.4,.9,8.3]],through:[[-1.5,2.1,-1],[-2.7,.5,.4],[-1.8,-.8,2.6],[.2,-1.1,5],[1.7,-1.3,7.2],[2.3,-1.7,9.6],[2.4,-2.1,12]],hit:[[-1.5,2.1,-1],[-2.6,.6,.4],[-1.7,-.6,2.6],[.3,-.7,5],[2.1,-1,6.9],[2.7,-2.1,8.3],[1.2,-3,9.9]],past:[[-1.5,2.1,-1],[-2.6,.5,.4],[-1.7,-.8,2.6],[.3,-1,5],[2.1,-1.5,6.9],[2.8,-2.8,8.2],[1.7,-4.2,9.6]]}},Cf=.17,Df=n=>oe(0,.55,n);Kf=Object.fromEntries(Object.entries(wx).map(([n,{root:e,...t}])=>[n,{root:e,...Object.fromEntries(Object.entries(t).map(([i,U])=>[i,Rx(e,U)]))}]))});function Wf({t:n,hit:e,e0:t,side:i,man:U,window:s,caught:a,trick:r},c,o,l){let{off:u,aimTo:h}=c,p=oe(.42,1,t),g=n-e,v=a!==void 0,d=v?n-a:0,f=oe(0,s.gap,Math.min(a!=null?a:n,n)-e)*(1-oe(0,r.swing,d)),y=v?0:oe(s.counter,s.release,g),m=oe(r.react,r.rush,d),x=oe(r.rush,r.hit,d),w=m*(1-x),M=U.x+i*(1.08+.36*f+.4*w-.82*x),$=.76-1.38*f+1.26*w-1.46*x,_=11.7+1.2*f-2.4*w+3.2*x;u.x=Se(u.x,M-o.x,p)*(1-y),u.y=Se(u.y,$-o.y,p)*(1-y),u.z=Se(u.z,_-o.z,p)*(1-y),c.roll=Se(c.roll,i*(.26+.68*f-.34*m),p)*(1-y),l.set(U.x-i*(2.6+9*f-2.6*m),-4.8+4.5*f,22),h.lerp(l,p).lerp(c.IDLE_AIM,y),c.headRate=9+15*p,c.jawTo=-.02+.98*m+.12*y}var Qf=ft(()=>{St()});function Xf(n){let{cam:e,head:t,spine:i,N:U,HEAD_SCALE:s,tail:a,tailM:r,shared:c}=n,o=Fe(-1,5.1,4.6),l=Fe(10.5,-1.2,19),u={x:0,y:0,z:0},h=[],p=Fe(),g=Fe(),v=new pn,d=new Rt,f=Fe(),y=Fe(),m=Fe(),x=Fe(),w=Fe(10.5,-1.2,19),M=Fe(),$=Fe(),_=Fe(),I=Fe(),R=Fe(),b=Fe(),N=Fe(),A=Fe(),T=Lf(),O=Jf(),H=Fe(0,1,0),P=new pn,k={off:u,jolt:N,dentV:b,joltV:A,aimTo:M,IDLE_AIM:l,dentS:.3,jawA:.16,jawTo:.16,lidTo:0,headRate:6,roll:0,time:0},G=0,q=0,V=0,K=.42,Z=S=>{u.x=S.x,u.y=S.y,u.z=S.z};function W(){T.calm(),k.from={...u},k.fromSwing=O.swing}function ee(){T.clear(),O.up=O.swing=O.back=O.sway=0,H.set(0,1,0)}function ae(S){O.up*=Math.exp(-S*6),b.addScaledVector(R,-230*S).multiplyScalar(Math.exp(-S*11)),R.addScaledVector(b,S),A.addScaledVector(N,-190*S).multiplyScalar(Math.exp(-S*13)),N.addScaledVector(A,S),T.tick(S)}function J(S,E){return T.live||P.copy(t.g.quaternion),T.start(S,E)}let Ue={lunge:z,sweep:se,bluff:Ie},le=z;function Q(S,E){le=Ue[S],$.set(...E.at).sub(o),k.pose=E}function se({side:S,reach:E,t:C,R:ne,a:te,e0:ie,hit:ve,man:ce}){let me=oe(ne*.5,ne*.8,C)*(1-oe(.35,.85,ie));O.side=S,O.up=oe(ne*.03,ne*.66,C),O.back=0,O.sway=me*(.07*Math.sin(C*7)-.16*oe(ne-.24,ne+.2,C));let Te=Math.min(1,Math.max(0,C-ve)/jf);O.swing=ie<1?ie*E:1+Te*(2-Te),_.set(-1*S,1,-2.2).multiplyScalar(te),Z(_),k.roll=.25*S*te,M.copy(l).lerp(I.set(ce.x,-3,20),te*.7),k.jawTo=-.02,k.headRate=6}function z(S){let{t:E,R:C,a:ne,e0:te,reach:ie}=S;fe(S,ie*te*te*te*(.4+.6*te),.06+.42*ne+.28*oe(C-.2,C+.2,E))}function Ie(S){fe(S,S.reach*(1-(1-S.e0)**2.2),-.02),Wf(S,k,o,I)}function fe({side:S,t:E,R:C,a:ne,hit:te,contact:ie},ve,ce){let me=k.pose;_.set(...me.back).multiplyScalar(ne*(.72+.28*oe(C-.28,C,E))).lerp($,ve),_.x+=me.bow*Math.sin(Math.PI*ve)+(ie.x-me.offset)*ve,Z(_),k.roll=Se(0,me.roll,ne),M.copy(l).lerp(I.set(1.6*S,-1.2,32),oe(C*.3,te-.1,E)),k.jawTo=ce,k.headRate=9}function ye(S){if(le!==se)return;let E=Math.min(1,S/jf);O.sway=0,O.swing=Se(k.fromSwing,2,E*(2-E)),O.back=.9*oe(.14,.4,S),O.up=1-oe(.16,.66,S)}function ge(S,E,C){let ne=1-Math.exp(-S*6.5),te=1-oe(E*.2,E,S),ie=-C;_.set(1.5+.6*(ie>0),2.3,-3.4).multiplyScalar(te),_.x+=Math.sin(S*9)*.55*Math.exp(-S*2.2),_.y+=Math.sin(S*7+1)*.4*Math.exp(-S*2),u.x=Se(k.from.x,_.x,ne)+N.x,u.y=Se(k.from.y,_.y,ne)+N.y,u.z=Se(k.from.z,_.z,ne)+N.z}function Je(S,E){let C=1-oe(0,.62,S),ne=k.time-S*K;for(;V<h.length-1&&h[V].t>ne;)V++;let te=h[V]||u,ie=h[Math.max(0,V-1)]||te,ve=ie.t>te.t?Math.min(1,Math.max(0,(ne-te.t)/(ie.t-te.t))):0,ce=Math.exp(-(((S-k.dentS)/.12)**2));return p.set(Se(te.x,ie.x,ve)*C+R.x*ce,Se(te.y,ie.y,ve)*C+R.y*ce,Se(te.z,ie.z,ve)*C+R.z*ce),T.live?p.add(T.at(S,E,p)):p}function Ee(S,E,{time:C,tilt:ne,delay:te}){for(K=te,k.time=C,h.unshift({t:C,x:u.x,y:u.y,z:u.z});h.length>2&&h[h.length-2].t<C-.6;)h.pop();V=0,O.tick(),i.update(C,Je,1-.75*T.down,T.live?T.roll:void 0,O),x.copy(i.p[0]),w.lerp(M,1-Math.exp(-S*k.headRate)),k.jawA=Se(k.jawA,k.jawTo,1-Math.exp(-S*16));let ie=Math.max(k.lidTo,T.down);q=Se(q,ie,1-Math.exp(-E*(ie>.5?60:7))),g.copy(w).sub(x).normalize(),m.copy(i.t[0]).multiplyScalar(.18).addScaledVector(g,1).normalize(),G=Se(G,ne?k.roll:0,1-Math.exp(-S*6)),y.set(.16+.06*Math.sin(C*.7)+G,1,0),f.crossVectors(y,m).normalize(),y.crossVectors(m,f),d.makeBasis(f,y,m),v.setFromRotationMatrix(d);let ve=1-Math.exp(-S*k.headRate*2.2);T.live?t.g.quaternion.copy(P.slerp(v,ve)).multiply(T.turn):t.g.quaternion.slerp(v,ve),C<.05&&t.g.quaternion.copy(v),t.g.position.copy(x).addScaledVector(m,.25),t.g.scale.setScalar(s),t.jaw.rotation.x=Math.min(1.05,k.jawA*(1-T.down)+T.jaw)+.02*Math.sin(C*1.3);for(let Ne of t.lids)Ne.rotation.x=.02+q*.95,Ne.rotation.z=Ne.tilt*(1-Math.max(0,q));t.g.updateMatrixWorld(!0),t.hair.update(S,C,t.g.matrixWorld,e.position,s);let ce=i.t[U-1];y.set(ce.y,-ce.x,0),H.multiplyScalar(.3).addScaledVector(y,y.dot(H)<0?-1:1).normalize(),y.copy(H),f.crossVectors(y,ce).normalize(),r.makeBasis(f,y.crossVectors(ce,f),ce).setPosition(i.p[U-1]);let{lash:me,hair:Te}=c.art;a.mesh.renderOrder=O.near>Ix?me:Te,a.update(S,C,r,e.position,1+.75*O.near),t.hairW.update(S,C,t.g.matrixWorld,e.position,s),t.hairJ.update(S,C,t.inner.matrixWorld,e.position,s)}return Object.assign(k,{motions:Object.keys(Ue),hurts:T.names,flinch:J,rest:ee,remember:W,prepare:Q,attack:S=>le(S),spring:ae,recede:ye,setOff:Z,thrown:ge,update:Ee})}var jf,Ix,Bf=ft(()=>{Qe();St();Zf();Yf();Qf();jf=.17,Ix=.3});var ed={};At(ed,{assemble:()=>$x,makeMotion:()=>Xf,mesh:()=>Vf,skin:()=>Gf});function $x(n,e){let t=new Ar,i=kf(),U=Ef(t,n,e,i),s=Of(n,e,i),a=[];for(let o=0;o<9;o++){let l=o/8*2-1;a.push({p:[.02*l,.05*l,.25],d:[.25*l,.62*l,-1],len:1.9-.9*Math.abs(l),w:.105-.03*Math.abs(l),wave:.5,bend:[0,.25*l,0],stiff:.8,kind:2,seed:o*.618%1})}let r=new Dn(n,a,e);return{spine:t,body:U,head:s,eye:o=>o.set(.285,.235,.42).applyMatrix4(s.g.matrixWorld),tail:r,tailM:new Rt,N:je,HEAD_SCALE:_f,wear:o=>Nf(i,o,{spine:t,head:s,tail:r})}}var td=ft(()=>{Qe();br();xs();Sf();qf();Af();Hf();zf();Bf()});var nd=rt((Z8,Ex)=>{Ex.exports="./a/swordsman-SINIJVU2.jpg"});var id=rt((K8,Sx)=>{Sx.exports={parts:{headA:{box:[582,500,831,709],uv:[.7526,.69264,.8431,.81926],grid:[4,4]},torsoA:{box:[631,625,995,957],uv:[.68424,.38528,.81706,.58658],grid:[6,6]},skirtA:{box:[323,868,1120,1438],uv:[.5638,.00649,.85417,.35173],grid:[9,8]},legL:{box:[486,1236,695,1572],uv:[.60417,.38528,.68034,.58874],grid:[2,5]},legR:{box:[924,1236,1105,1573],uv:[.53451,.38528,.60026,.58983],grid:[2,5]},armRA1:{box:[856,597,1084,788],uv:[.91276,.69264,.99609,.80844],grid:[3,5]},armRA2:{box:[1006,566,1127,673],uv:[.32422,.87987,.36849,.94481],grid:[2,3]},handRA:{box:[1090,540,1156,607],uv:[.52995,.87987,.55404,.921],grid:[1,1]},armLA1:{box:[565,718,795,957],uv:[.45768,.69264,.54167,.83766],grid:[3,5]},armLA2:{box:[543,864,665,1008],uv:[.09505,.87987,.13932,.96753],grid:[2,3]},handLA:{box:[541,978,603,1059],uv:[.4388,.87987,.46159,.92857],grid:[1,1]},headD:{box:[698,697,937,885],uv:[.00391,.87987,.09115,.99351],grid:[4,4]},torsoD:{box:[546,811,996,1109],uv:[.00391,.69264,.16797,.87338],grid:[6,6]},skirtD:{box:[430,1076,1099,1573],uv:[.00391,.38528,.24805,.68615],grid:[6,6]},armRD1:{box:[824,864,1089,1119],uv:[.35742,.69264,.45378,.8474],grid:[3,5]},armRD2:{box:[1021,906,1163,1031],uv:[.18424,.87987,.23633,.95563],grid:[2,3]},handRD:{box:[1122,866,1210,951],uv:[.40299,.87987,.4349,.93182],grid:[1,1]},armLD1:{box:[407,896,627,1334],uv:[.25195,.38528,.33203,.65043],grid:[3,6]},armLD2:{box:[415,1236,515,1507],uv:[.23307,.69264,.26953,.85714],grid:[2,4]},headH:{box:[577,410,873,645],uv:[.54557,.69264,.65365,.8355],grid:[4,4]},torsoH:{box:[662,560,995,881],uv:[.82096,.38528,.94206,.58009],grid:[6,6]},skirtH:{box:[272,830,1081,1425],uv:[.26497,.00649,.5599,.36688],grid:[9,8]},armRH1:{box:[876,482,1095,745],uv:[.27344,.69264,.35352,.85173],grid:[3,5]},armRH2:{box:[960,427,1055,550],uv:[.24023,.87987,.27474,.95455],grid:[2,3]},handRH:{box:[953,380,1023,461],uv:[.46549,.87987,.49089,.92857],grid:[1,1]},armLH1:{box:[756,442,926,635],uv:[.84701,.69264,.90885,.80952],grid:[3,5]},armLH2:{box:[848,395,962,515],uv:[.27865,.87987,.32031,.95238],grid:[2,3]},handLH:{box:[892,348,978,417],uv:[.49479,.87987,.52604,.92208],grid:[1,1]},headI:{box:[597,328,847,557],uv:[.65755,.69264,.7487,.83117],grid:[4,4]},torsoI:{box:[591,505,964,849],uv:[.39453,.38528,.5306,.59416],grid:[6,6]},skirtI:{box:[297,801,1003,1415],uv:[.00391,.00649,.26107,.37879],grid:[9,8]},armRI1:{box:[846,606,1003,903],uv:[.17188,.69264,.22917,.87229],grid:[3,6]},armRI2:{box:[914,821,1016,957],uv:[.14323,.87987,.18034,.96212],grid:[2,3]},handRI:{box:[960,918,1033,1022],uv:[.3724,.87987,.39909,.94264],grid:[1,1]},armLI:{box:[575,616,725,1e3],uv:[.33594,.38528,.39062,.61797],grid:[2,5]}},bodies:{after:{tag:"A",hip:[868,890],neck:[790,672],armR:[925,705],armL:[735,770]},hit:{tag:"H",hip:[862,850],neck:[822,600],armR:[940,640],armL:[815,575]},idle:{tag:"I",hip:[778,818],neck:[782,528],armR:[892,650],armL:[660,660]},down:{tag:"D",kneel:!0,hip:[712,1078],neck:[828,842],armR:[880,930],armL:[590,960]}},arms:{up:{parts:["armRA1","armRA2","handRA"],held:58,at:[925,705],elbow:[1048,634],wrist:[1108,583],grip:[1130,572]},long:{parts:["armRI1","armRI2","handRI"],held:-52,at:[892,650],elbow:[952,858],wrist:[990,944],grip:[998,978]},over:{parts:["armRH1","armRH2","handRH"],held:159,at:[945,640],elbow:[1016,506],wrist:[992,438],grip:[988,412]},prop:{parts:["armRD1","armRD2","handRD"],held:-90,at:[885,935],elbow:[1062,984],wrist:[1146,928],grip:[1170,908]},low:{parts:["armLA1","armLA2","handLA"],held:0,at:[735,770],elbow:[618,922],wrist:[572,998],grip:[570,1030]},lift:{parts:["armLH1","armLH2","handLH"],held:159,at:[815,575],elbow:[888,474],wrist:[930,404],grip:[935,378]},hang:{parts:["armLD1","armLD2",null],held:0,at:[590,960],elbow:[478,1275],wrist:[455,1385],grip:[450,1440]},tuck:{parts:["armLI",null,null],held:0,at:[660,660],elbow:[620,900],wrist:[615,960],grip:[615,985]}},foot:{L:[558,1568],R:[985,1568],kneeL:[600,1380],kneeR:[1008,1380]}}});var Ud=rt((W8,Tx)=>{Tx.exports="./a/jian-ORTI6VK7.jpg"});var sd=rt((X8,Fx)=>{Fx.exports={size:[740,130],grip:[68,62]}});var rd=rt((t$,bx)=>{bx.exports="./a/glyph-7IWYHVJZ.png"});var ad=rt((n$,_x)=>{_x.exports="./a/glyph-T3HCOXS7.png"});var od=rt((i$,Ox)=>{Ox.exports="./a/glyph-GQQHZCWB.png"});var cd=rt((r$,qx)=>{qx.exports={w:2048,h:1956,g:{"\u80FD@150":[8,8,168,183],"\u5999@150":[182,8,168,183],"\u795E@150":[356,8,168,183],"\u9038@150":[530,8,168,183],"\u6B98@150":[704,8,168,183],"\u4E00@150":[878,8,168,183],"\u528D@150":[1052,8,168,183],"\u65B7@150":[1226,8,168,183],"\u96F2@150":[1400,8,168,183],"\u758A@150":[1574,8,168,183],"\u6D6A@150":[1748,8,168,183],"\u4E09@150":[8,197,168,183],"\u91CD@150":[182,197,168,183],"\u958B@150":[356,197,168,183],"\u5929@150":[530,197,168,183],"\u3007@110":[704,197,126,134],"\u4E00@110":[836,197,126,134],"\u4E8C@110":[968,197,126,134],"\u4E09@110":[1100,197,126,134],"\u56DB@110":[1232,197,126,134],"\u4E94@110":[1364,197,126,134],"\u516D@110":[1496,197,126,134],"\u4E03@110":[1628,197,126,134],"\u516B@110":[1760,197,126,134],"\u4E5D@110":[1892,197,126,134],"\u5341@110":[8,386,126,134],"\u767E@110":[140,386,126,134],"\u5206@110":[272,386,126,134],"\u86C7\u53E3\u596A\u8EAB@92":[404,386,394,112],"\u8179\u4E2D\u898B\u5149@92":[804,386,394,112],"\u7576\u5589\u800C\u7ACB@92":[1204,386,394,112],"\u6478\u9ED1\u7576\u5589@92":[1604,386,394,112],"\u8CBC\u9C57\u800C\u904E@92":[8,526,394,112],"\u807D\u9C57\u8FA8\u5C3E@92":[408,526,394,112],"\u8131\u8EAB\u534A\u6B65@92":[808,526,394,112],"\u6697\u88CF\u8131\u8EAB@92":[1208,526,394,112],"\u7B49\u5B83\u9589\u53E3@92":[1608,526,394,112],"\u591C\u88CF\u8B58\u4F6F@92":[8,644,394,112],"\u5F8C\u624B\u70BA\u5148@92":[408,644,394,112],"\u975C\u5019\u5176\u8A50@92":[808,644,394,112],"\u4E00\u528D\u65B7\u96F2@92":[1208,644,394,112],"\u758A\u6D6A\u4E09\u91CD@92":[1608,644,394,112],"\u4E00\u528D\u958B\u5929@92":[8,762,394,112],"\u6B65\u6B65\u70BA\u71DF@92":[408,762,394,112],"\u521D\u6703\u5DF4\u86C7@92":[808,762,394,112],"\u6557\u800C\u672A\u670D@92":[1208,762,394,112],"\u6557\u5728\u53E3\u524D@92":[1608,762,394,112],"\u8EAB\u9677\u86C7\u8179@92":[8,880,394,112],"\u53EA\u5DEE\u4E00\u528D@92":[408,880,394,112],"\u7259\u5DF2\u53CA\u8863 \u528D\u65B9\u51FA\u9798@50":[808,880,449,61],"\u9ED1\u5230\u76E1\u8655 \u4E00\u528D\u4FBF\u4EAE@50":[1263,880,449,61],"\u8C61\u4E5F\u541E\u5F97 \u504F\u541E\u4E0D\u4E0B\u541B@50":[8,998,501,61],"\u770B\u4E0D\u898B\u7259 \u4E5F\u4E0D\u8B93@50":[515,998,397,61],"\u5C3E\u6372\u7A7A\u8655 \u4EBA\u5728\u528D\u4E0A@50":[918,998,449,61],"\u9C57\u8072\u4E00\u8FD1 \u4EBA\u5DF2\u5728\u5916@50":[1373,998,449,61],"\u5B83\u6372\u4E00\u5708 \u9084\u5B83\u4E00\u528D@50":[8,1065,449,61],"\u9ED1\u4E2D\u4E00\u8F49 \u6070\u597D\u4E0D\u4E2D@50":[463,1065,449,61],"\u53E3\u4E00\u5408\u4E0A \u528D\u5C31\u5230\u4E86@50":[918,1065,449,61],"\u771F\u541E\u6709\u98A8 \u5047\u541E\u7121\u8072@50":[1373,1065,449,61],"\u8B93\u5B83\u5148\u5F35 \u518D\u53EB\u5B83\u5408@50":[8,1132,449,61],"\u9ED1\u4E2D\u4E0D\u52D5 \u4E00\u52D5\u4FBF\u4E2D@50":[463,1132,449,61],"\u4E09\u528D\u9023\u4E2D \u96F2\u958B\u4E00\u7DDA@50":[918,1132,449,61],"\u56DB\u528D\u4E0D\u65B7 \u6D6A\u758A\u4E09\u91CD@50":[1373,1132,449,61],"\u4E94\u528D\u9F4A\u843D \u5929\u958B\u4E00\u7DDA@50":[8,1199,449,61],"\u7A69\u5247\u7A69\u77E3 \u672A\u898B\u5176\u96AA@50":[463,1199,449,61],"\u5B83\u7576\u541B\u662F\u4E00\u982D\u5C0F\u8C61@50":[918,1199,428,61],"\u5B83\u9084\u5728\u90A3\u88CF \u518D\u4F86@50":[1352,1199,397,61],"\u5B83\u624D\u5F35\u4E86\u4E00\u56DE\u53E3 \u518D\u4F86@50":[8,1266,501,61],"\u4E09\u6B73\u624D\u51FA\u9AA8 \u83AB\u7B49\u4E09\u6B73@50":[515,1266,501,61],"\u9752\u9996\u5DF2\u4F4E \u518D\u88DC\u4E00\u528D@50":[1022,1266,449,61],"\u9023\u7D76\u56DB\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[1477,1266,449,61],"\u9023\u7D76\u4E94\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[8,1333,449,61],"\u9023\u7D76\u516D\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[463,1333,449,61],"\u9023\u7D76\u4E03\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[918,1333,449,61],"\u9023\u7D76\u516B\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[1373,1333,449,61],"\u9023\u7D76\u4E5D\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[8,1400,449,61],"\u9023\u7D76\u5341\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[463,1400,449,61],"\u9023\u7D76\u5341\u4E00\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[918,1400,501,61],"\u9023\u7D76\u5341\u4E8C\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[1425,1400,501,61],"\u9023\u7D76\u5341\u4E09\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[8,1467,501,61],"\u9023\u7D76\u5341\u56DB\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[515,1467,501,61],"\u5341\u4E94\u62DB \u62DB\u62DB\u7D76\u8655@50":[1022,1467,397,61],"\u8179\u4E2D\u8D70\u4E00\u906D \u8863\u89D2\u672A\u6FD5@50":[1425,1467,501,61],"\u4E09\u5F0F\u4FF1\u6210 \u86C7\u9AA8\u76E1\u958B@50":[8,1534,449,61],"\u5931\u65BC\u541E\u8C61@50":[463,1534,220,61],"\u5931\u65BC\u6372\u5C3E@50":[689,1534,220,61],"\u5931\u65BC\u4F6F\u541E@50":[915,1534,220,61],"\u65B7\u96F2@50":[1141,1534,116,61],"\u96F2\u958B\u4E00\u7DDA@50":[1263,1534,220,61],"\u758A\u6D6A@50":[1489,1534,116,61],"\u6D6A\u758A\u4E09\u91CD@50":[1611,1534,220,61],"\u958B\u5929@50":[1837,1534,116,61],"\u5929\u958B\u4E00\u7DDA@50":[8,1601,220,61],"\u5DF4\u86C7\u98DF\u8C61 \u4E09\u6B73\u800C\u51FA\u5176\u9AA8@50":[234,1601,553,61],"\u5C71\u6D77\u7D93\u5716\u9451@50":[793,1601,272,61],"\u9918\u4E00\u7532@50":[1071,1601,168,61],"\u9918\u4E8C\u7532@50":[1245,1601,168,61],"\u9918\u4E09\u7532@50":[1419,1601,168,61],"\u9918\u56DB\u7532@50":[1593,1601,168,61],"\u9918\u4E94\u7532@50":[1767,1601,168,61],"\u9918\u516D\u7532@50":[8,1668,168,61],"\u7532\u7834@50":[182,1668,116,61],"\u63A5\u62DB@50":[304,1668,116,61],"\u9023\u62DB@50":[426,1668,116,61],"\u7834\u7532@50":[548,1668,116,61],"\u300A\u6D77\u5185\u5357\u7D93\u300B@50":[670,1668,324,61],"\u80FD@50":[1e3,1668,64,61],"\u5999@50":[1070,1668,64,61],"\u795E@50":[1140,1668,64,61],"\u9038@50":[1210,1668,64,61],"\u6B98@50":[1280,1668,64,61],"\u54C1@50":[1350,1668,64,61],"\u3007@50":[1420,1668,64,61],"\u4E00@50":[1490,1668,64,61],"\u4E8C@50":[1560,1668,64,61],"\u4E09@50":[1630,1668,64,61],"\u56DB@50":[1700,1668,64,61],"\u4E94@50":[1770,1668,64,61],"\u516D@50":[1840,1668,64,61],"\u4E03@50":[1910,1668,64,61],"\u516B@50":[8,1735,64,61],"\u4E5D@50":[78,1735,64,61],"\u5341@50":[148,1735,64,61],"\u767E@50":[218,1735,64,61],"\u5206@50":[288,1735,64,61],"\u518D\u5F97@50":[358,1735,116,61],"\u5165@50":[480,1735,64,61],"\u6EFF\u767E@50":[550,1735,116,61],"\u7121\u53EF\u5FA9\u52A0@50":[672,1735,220,61],"\u4E00\u62DB\u4E0D\u5931 \u4FBF\u5165\u9038\u54C1@50":[898,1735,449,61],"\u9084\u5DEE@50":[1353,1735,116,61],"\u62DB@50":[1475,1735,64,61],"\u518D\u4F86\u4E00\u5C40@50":[1545,1735,220,61],"\u4E0B\u4E00\u96BB@50":[1771,1735,168,61],"\u5716\u9451@50":[8,1802,116,61],"\u65B0\u5165\u5716\u9451@50":[130,1802,220,61],"\u5DF4\u86C7@50":[356,1802,116,61],"\u6D77\u5185\u5357\u7D93@50":[478,1802,220,61],"\u7D76@58":[704,1802,72,70],"\u96AA@58":[782,1802,72,70],"\u5E73@58":[860,1802,72,70],"\u5931@58":[938,1802,72,70],"\u672A\u6210@58":[1016,1802,132,70],"\u9EDE\u65E9\u4E86@58":[1154,1802,192,70],"\u9EDE\u9072\u4E86@58":[1352,1802,192,70],"\u9EDE\u504F@58":[1550,1802,132,70],"\u5283\u932F@56":[1688,1802,128,68],"\u592A\u6162@56":[1822,1802,128,68],"\u9EDE\u504F@56":[8,1878,128,68]}}});var ld=rt((a$,kx)=>{kx.exports={w:2048,h:1892,g:{"\u80FD@150":[8,8,168,183],"\u5999@150":[182,8,168,183],"\u795E@150":[356,8,168,183],"\u9038@150":[530,8,168,183],"\u6B98@150":[704,8,168,183],"\u4E00@150":[878,8,168,183],"\u528D@150":[1052,8,168,183],"\u65B7@150":[1226,8,168,183],"\u96F2@150":[1400,8,168,183],"\u758A@150":[1574,8,168,183],"\u6D6A@150":[1748,8,168,183],"\u4E09@150":[8,197,168,183],"\u91CD@150":[182,197,168,183],"\u958B@150":[356,197,168,183],"\u5929@150":[530,197,168,183],"\u3007@110":[704,197,126,134],"\u4E00@110":[836,197,126,134],"\u4E8C@110":[968,197,126,134],"\u4E09@110":[1100,197,126,134],"\u56DB@110":[1232,197,126,134],"\u4E94@110":[1364,197,126,134],"\u516D@110":[1496,197,126,134],"\u4E03@110":[1628,197,126,134],"\u516B@110":[1760,197,126,134],"\u4E5D@110":[1892,197,126,134],"\u5341@110":[8,386,126,134],"\u767E@110":[140,386,126,134],"\u5206@110":[272,386,126,134],"\u96F2\u904E\u7121\u75D5@92":[404,386,394,112],"\u805E\u96E8\u800C\u52D5@92":[804,386,394,112],"\u5074\u8EAB\u8B93\u96F2@92":[1204,386,394,112],"\u96E8\u4E2D\u63DB\u6B65@92":[1604,386,394,112],"\u96E8\u524D\u4E00\u528D@92":[8,526,394,112],"\u807D\u96F7\u51FA\u528D@92":[408,526,394,112],"\u8FCE\u98A8\u800C\u7ACB@92":[808,526,394,112],"\u6697\u96E8\u8FCE\u9F8D@92":[1208,526,394,112],"\u7B49\u5F97\u96E8\u4F86@92":[1608,526,394,112],"\u591C\u96F7\u4E0D\u9A5A@92":[8,644,394,112],"\u4E0D\u70BA\u96F7\u52D5@92":[408,644,394,112],"\u96F7\u904E\u51FA\u528D@92":[808,644,394,112],"\u4E00\u528D\u65B7\u96F2@92":[1208,644,394,112],"\u758A\u6D6A\u4E09\u91CD@92":[1608,644,394,112],"\u4E00\u528D\u958B\u5929@92":[8,762,394,112],"\u6B65\u6B65\u70BA\u71DF@92":[408,762,394,112],"\u521D\u6703\u61C9\u9F8D@92":[808,762,394,112],"\u6557\u800C\u672A\u670D@92":[1208,762,394,112],"\u6557\u5728\u96E8\u524D@92":[1608,762,394,112],"\u6557\u5728\u98A8\u88CF@92":[8,880,394,112],"\u672A\u898B\u5927\u96E8@92":[408,880,394,112],"\u5C3E\u6372\u5343\u5C64\u96F2 \u4E0D\u6CBE\u4E00\u7247\u8863@50":[808,880,553,61],"\u96E8\u8072\u4E00\u504F \u4EBA\u5DF2\u5728\u5916@50":[1367,880,449,61],"\u8B93\u5B83\u4E00\u7247\u96F2 \u9084\u5B83\u4E00\u7DDA\u5149@50":[8,998,553,61],"\u9ED1\u96E8\u4E00\u6B65 \u6070\u5230\u597D\u8655@50":[567,998,449,61],"\u96E8\u9EDE\u672A\u843D \u528D\u5DF2\u5148\u5230@50":[1022,998,449,61],"\u96F7\u8072\u672A\u76E1 \u528D\u8072\u5DF2\u8D77@50":[1477,998,449,61],"\u4E0D\u907F\u5176\u92D2 \u53EA\u7B49\u5176\u8FD1@50":[8,1065,449,61],"\u96E8\u5927\u4E0D\u898B\u4EBA \u53EA\u898B\u528D@50":[463,1065,449,61],"\u96F7\u662F\u5047\u7684 \u528D\u662F\u771F\u7684@50":[918,1065,449,61],"\u96F7\u5728\u8033\u908A \u624B\u5728\u528D\u4E0A@50":[1373,1065,449,61],"\u5B83\u4F5C\u52E2 \u528D\u4F5C\u96E8@50":[8,1132,345,61],"\u4E00\u8072\u7A7A\u96F7 \u63DB\u4E00\u528D@50":[359,1132,397,61],"\u4E09\u528D\u9023\u4E2D \u96F2\u958B\u4E00\u7DDA@50":[762,1132,449,61],"\u56DB\u528D\u4E0D\u65B7 \u6D6A\u758A\u4E09\u91CD@50":[1217,1132,449,61],"\u4E94\u528D\u9F4A\u843D \u5929\u958B\u4E00\u7DDA@50":[8,1199,449,61],"\u7A69\u5247\u7A69\u77E3 \u672A\u898B\u5176\u96AA@50":[463,1199,449,61],"\u5B83\u9084\u672A\u66FE\u4F4E\u982D@50":[918,1199,324,61],"\u5B83\u9084\u5728\u90A3\u88CF \u518D\u4F86@50":[1248,1199,397,61],"\u96E8\u9084\u6C92\u843D \u518D\u4F86\u7B49\u5B83@50":[8,1266,449,61],"\u98A8\u904E\u9084\u6709\u6674 \u518D\u4F86@50":[463,1266,397,61],"\u96F2\u5DF2\u58D3\u9802 \u53EA\u5DEE\u4E00\u528D@50":[866,1266,449,61],"\u9023\u7D76\u56DB\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[1321,1266,449,61],"\u9023\u7D76\u4E94\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[8,1333,449,61],"\u9023\u7D76\u516D\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[463,1333,449,61],"\u9023\u7D76\u4E03\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[918,1333,449,61],"\u9023\u7D76\u516B\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[1373,1333,449,61],"\u9023\u7D76\u4E5D\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[8,1400,449,61],"\u9023\u7D76\u5341\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[463,1400,449,61],"\u9023\u7D76\u5341\u4E00\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[918,1400,501,61],"\u5341\u4E8C\u62DB \u62DB\u62DB\u7D76\u8655@50":[1425,1400,397,61],"\u591C\u96E8\u4E4B\u4E2D \u5B83\u518D\u6C92\u5F97\u624B@50":[8,1467,501,61],"\u4E09\u5F0F\u4FF1\u6210 \u5927\u96E8\u5982\u6CE8@50":[515,1467,449,61],"\u5931\u65BC\u6372\u96F2@50":[970,1467,220,61],"\u5931\u65BC\u4FEF\u885D@50":[1196,1467,220,61],"\u5931\u65BC\u65F1\u96F7@50":[1422,1467,220,61],"\u65B7\u96F2@50":[1648,1467,116,61],"\u96F2\u958B\u4E00\u7DDA@50":[1770,1467,220,61],"\u758A\u6D6A@50":[8,1534,116,61],"\u6D6A\u758A\u4E09\u91CD@50":[130,1534,220,61],"\u958B\u5929@50":[356,1534,116,61],"\u5929\u958B\u4E00\u7DDA@50":[478,1534,220,61],"\u65F1\u800C\u70BA\u61C9\u9F8D\u4E4B\u72C0 \u4E43\u5F97\u5927\u96E8@50":[704,1534,605,61],"\u5C71\u6D77\u7D93\u5716\u9451@50":[1315,1534,272,61],"\u9918\u4E00\u7532@50":[1593,1534,168,61],"\u9918\u4E8C\u7532@50":[1767,1534,168,61],"\u9918\u4E09\u7532@50":[8,1601,168,61],"\u9918\u56DB\u7532@50":[182,1601,168,61],"\u9918\u4E94\u7532@50":[356,1601,168,61],"\u7532\u7834@50":[530,1601,116,61],"\u63A5\u62DB@50":[652,1601,116,61],"\u9023\u62DB@50":[774,1601,116,61],"\u7834\u7532@50":[896,1601,116,61],"\u300A\u5927\u8352\u6771\u7D93\u300B@50":[1018,1601,324,61],"\u80FD@50":[1348,1601,64,61],"\u5999@50":[1418,1601,64,61],"\u795E@50":[1488,1601,64,61],"\u9038@50":[1558,1601,64,61],"\u6B98@50":[1628,1601,64,61],"\u54C1@50":[1698,1601,64,61],"\u3007@50":[1768,1601,64,61],"\u4E00@50":[1838,1601,64,61],"\u4E8C@50":[1908,1601,64,61],"\u4E09@50":[8,1668,64,61],"\u56DB@50":[78,1668,64,61],"\u4E94@50":[148,1668,64,61],"\u516D@50":[218,1668,64,61],"\u4E03@50":[288,1668,64,61],"\u516B@50":[358,1668,64,61],"\u4E5D@50":[428,1668,64,61],"\u5341@50":[498,1668,64,61],"\u767E@50":[568,1668,64,61],"\u5206@50":[638,1668,64,61],"\u518D\u5F97@50":[708,1668,116,61],"\u5165@50":[830,1668,64,61],"\u6EFF\u767E@50":[900,1668,116,61],"\u7121\u53EF\u5FA9\u52A0@50":[1022,1668,220,61],"\u4E00\u62DB\u4E0D\u5931 \u4FBF\u5165\u9038\u54C1@50":[1248,1668,449,61],"\u9084\u5DEE@50":[1703,1668,116,61],"\u62DB@50":[1825,1668,64,61],"\u518D\u4F86\u4E00\u5C40@50":[8,1735,220,61],"\u4E0B\u4E00\u96BB@50":[234,1735,168,61],"\u5716\u9451@50":[408,1735,116,61],"\u65B0\u5165\u5716\u9451@50":[530,1735,220,61],"\u61C9\u9F8D@50":[756,1735,116,61],"\u5927\u8352\u6771\u7D93@50":[878,1735,220,61],"\u7D76@58":[1104,1735,72,70],"\u96AA@58":[1182,1735,72,70],"\u5E73@58":[1260,1735,72,70],"\u5931@58":[1338,1735,72,70],"\u672A\u6210@58":[1416,1735,132,70],"\u9EDE\u65E9\u4E86@58":[1554,1735,192,70],"\u9EDE\u9072\u4E86@58":[1752,1735,192,70],"\u9EDE\u504F@58":[8,1811,132,70],"\u5283\u932F@56":[146,1811,128,68],"\u592A\u6162@56":[280,1811,128,68],"\u9EDE\u504F@56":[414,1811,128,68]}}});var ud=rt((o$,Nx)=>{Nx.exports={w:2048,h:1816,g:{"\u80FD@150":[8,8,168,183],"\u5999@150":[182,8,168,183],"\u795E@150":[356,8,168,183],"\u9038@150":[530,8,168,183],"\u6B98@150":[704,8,168,183],"\u4E00@150":[878,8,168,183],"\u528D@150":[1052,8,168,183],"\u65B7@150":[1226,8,168,183],"\u96F2@150":[1400,8,168,183],"\u758A@150":[1574,8,168,183],"\u6D6A@150":[1748,8,168,183],"\u4E09@150":[8,197,168,183],"\u91CD@150":[182,197,168,183],"\u958B@150":[356,197,168,183],"\u5929@150":[530,197,168,183],"\u3007@110":[704,197,126,134],"\u4E00@110":[836,197,126,134],"\u4E8C@110":[968,197,126,134],"\u4E09@110":[1100,197,126,134],"\u56DB@110":[1232,197,126,134],"\u4E94@110":[1364,197,126,134],"\u516D@110":[1496,197,126,134],"\u4E03@110":[1628,197,126,134],"\u516B@110":[1760,197,126,134],"\u4E5D@110":[1892,197,126,134],"\u5341@110":[8,386,126,134],"\u767E@110":[140,386,126,134],"\u5206@110":[272,386,126,134],"\u9593\u4E0D\u5BB9\u9AEE@92":[404,386,394,112],"\u9589\u76EE\u807D\u92D2@92":[804,386,394,112],"\u8FCE\u92D2\u800C\u4E0A@92":[1204,386,394,112],"\u6697\u4E2D\u8FCE\u92D2@92":[1604,386,394,112],"\u64E6\u9C57\u800C\u904E@92":[8,526,394,112],"\u805E\u98A8\u800C\u52D5@92":[408,526,394,112],"\u8B93\u5176\u92D2\u8292@92":[808,526,394,112],"\u98A8\u4F86\u8EAB\u53BB@92":[1208,526,394,112],"\u8B58\u8A50\u53CD\u624B@92":[1608,526,394,112],"\u6697\u88CF\u9084\u528D@92":[8,644,394,112],"\u5F8C\u767C\u5236\u4EBA@92":[408,644,394,112],"\u591C\u534A\u9084\u64CA@92":[808,644,394,112],"\u4E00\u528D\u65B7\u96F2@92":[1208,644,394,112],"\u758A\u6D6A\u4E09\u91CD@92":[1608,644,394,112],"\u4E00\u528D\u958B\u5929@92":[8,762,394,112],"\u6B65\u6B65\u70BA\u71DF@92":[408,762,394,112],"\u521D\u6703\u71ED\u9F8D@92":[808,762,394,112],"\u6557\u800C\u672A\u670D@92":[1208,762,394,112],"\u6557\u5728\u96F2\u524D@92":[1608,762,394,112],"\u6557\u5728\u6D6A\u88CF@92":[8,880,394,112],"\u672A\u53CA\u5929\u660E@92":[408,880,394,112],"\u92D2\u5230\u7709\u524D \u65B9\u624D\u51FA\u528D@50":[808,880,449,61],"\u5929\u9ED1\u4E86 \u528D\u9084\u9192@50":[1263,880,345,61],"\u4E0D\u9000\u534A\u6B65@50":[1614,880,220,61],"\u770B\u4E0D\u898B \u4E5F\u4E0D\u9000@50":[8,998,345,61],"\u5C3E\u904E\u8863\u52D5 \u4EBA\u672A\u4E82@50":[359,998,397,61],"\u672A\u898B\u5176\u5C3E \u5148\u805E\u5176\u98A8@50":[762,998,449,61],"\u8B93\u5B83\u4E00\u5C3E \u9084\u5B83\u4E00\u528D@50":[1217,998,449,61],"\u9ED1\u4E2D\u4E00\u6B65 \u6070\u5230\u597D\u8655@50":[8,1065,449,61],"\u4EE5\u8A50\u4F86 \u9084\u4EE5\u4E00\u528D@50":[463,1065,397,61],"\u9ED1\u4E2D\u8B58\u8A50 \u4E00\u528D\u9084\u5B83@50":[866,1065,449,61],"\u5B83\u4E00\u6536 \u528D\u4FBF\u5230@50":[1321,1065,345,61],"\u9ED1\u4E2D\u7B49\u5B83\u6536 \u518D\u51FA\u624B@50":[8,1132,449,61],"\u4E09\u528D\u9023\u4E2D \u96F2\u958B\u4E00\u7DDA@50":[463,1132,449,61],"\u56DB\u528D\u4E0D\u65B7 \u6D6A\u758A\u4E09\u91CD@50":[918,1132,449,61],"\u4E94\u528D\u9F4A\u843D \u5929\u958B\u4E00\u7DDA@50":[1373,1132,449,61],"\u7A69\u5247\u7A69\u77E3 \u672A\u898B\u5176\u96AA@50":[8,1199,449,61],"\u5B83\u5C1A\u672A\u6B63\u773C\u770B\u541B@50":[463,1199,376,61],"\u5B83\u9084\u5728\u90A3\u88CF \u518D\u4F86@50":[845,1199,397,61],"\u96F2\u5F8C\u9084\u6709\u6708 \u518D\u4F86\u770B@50":[1248,1199,449,61],"\u6D6A\u9084\u5DEE\u5169\u91CD \u518D\u758A@50":[8,1266,397,61],"\u5929\u908A\u5DF2\u767D \u518D\u4F86\u4E00\u528D@50":[411,1266,449,61],"\u9023\u7D76\u56DB\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[866,1266,449,61],"\u9023\u7D76\u4E94\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[1321,1266,449,61],"\u9023\u7D76\u516D\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[8,1333,449,61],"\u9023\u7D76\u4E03\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[463,1333,449,61],"\u9023\u7D76\u516B\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[918,1333,449,61],"\u9023\u7D76\u4E5D\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[1373,1333,449,61],"\u9023\u7D76\u5341\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[8,1400,449,61],"\u9023\u7D76\u5341\u4E00\u62DB \u8D8A\u6253\u8D8A\u96AA@50":[463,1400,501,61],"\u5341\u4E8C\u62DB \u62DB\u62DB\u7D76\u8655@50":[970,1400,397,61],"\u5929\u9ED1\u4E4B\u5F8C \u5B83\u518D\u6C92\u5F97\u624B@50":[1373,1400,501,61],"\u4E09\u5F0F\u4FF1\u6210 \u4E00\u528D\u672A\u65B7@50":[8,1467,449,61],"\u5931\u65BC\u64B2\u54AC@50":[463,1467,220,61],"\u5931\u65BC\u6383\u5C3E@50":[689,1467,220,61],"\u5931\u65BC\u4F7F\u8A50@50":[915,1467,220,61],"\u65B7\u96F2@50":[1141,1467,116,61],"\u96F2\u958B\u4E00\u7DDA@50":[1263,1467,220,61],"\u758A\u6D6A@50":[1489,1467,116,61],"\u6D6A\u758A\u4E09\u91CD@50":[1611,1467,220,61],"\u958B\u5929@50":[1837,1467,116,61],"\u5929\u958B\u4E00\u7DDA@50":[8,1534,220,61],"\u5176\u7791\u4E43\u6666 \u5176\u8996\u4E43\u660E@50":[234,1534,449,61],"\u5C71\u6D77\u7D93\u5716\u9451@50":[689,1534,272,61],"\u9918\u4E00\u7532@50":[967,1534,168,61],"\u9918\u4E8C\u7532@50":[1141,1534,168,61],"\u9918\u4E09\u7532@50":[1315,1534,168,61],"\u9918\u56DB\u7532@50":[1489,1534,168,61],"\u9918\u4E94\u7532@50":[1663,1534,168,61],"\u7532\u7834@50":[1837,1534,116,61],"\u63A5\u62DB@50":[8,1601,116,61],"\u9023\u62DB@50":[130,1601,116,61],"\u7834\u7532@50":[252,1601,116,61],"\u300A\u5927\u8352\u5317\u7D93\u300B@50":[374,1601,324,61],"\u80FD@50":[704,1601,64,61],"\u5999@50":[774,1601,64,61],"\u795E@50":[844,1601,64,61],"\u9038@50":[914,1601,64,61],"\u6B98@50":[984,1601,64,61],"\u54C1@50":[1054,1601,64,61],"\u3007@50":[1124,1601,64,61],"\u4E00@50":[1194,1601,64,61],"\u4E8C@50":[1264,1601,64,61],"\u4E09@50":[1334,1601,64,61],"\u56DB@50":[1404,1601,64,61],"\u4E94@50":[1474,1601,64,61],"\u516D@50":[1544,1601,64,61],"\u4E03@50":[1614,1601,64,61],"\u516B@50":[1684,1601,64,61],"\u4E5D@50":[1754,1601,64,61],"\u5341@50":[1824,1601,64,61],"\u767E@50":[1894,1601,64,61],"\u5206@50":[1964,1601,64,61],"\u518D\u5F97@50":[8,1668,116,61],"\u5165@50":[130,1668,64,61],"\u6EFF\u767E@50":[200,1668,116,61],"\u7121\u53EF\u5FA9\u52A0@50":[322,1668,220,61],"\u4E00\u62DB\u4E0D\u5931 \u4FBF\u5165\u9038\u54C1@50":[548,1668,449,61],"\u9084\u5DEE@50":[1003,1668,116,61],"\u62DB@50":[1125,1668,64,61],"\u518D\u4F86\u4E00\u5C40@50":[1195,1668,220,61],"\u4E0B\u4E00\u96BB@50":[1421,1668,168,61],"\u5716\u9451@50":[1595,1668,116,61],"\u65B0\u5165\u5716\u9451@50":[1717,1668,220,61],"\u71ED\u9F8D@50":[8,1735,116,61],"\u5927\u8352\u5317\u7D93@50":[130,1735,220,61],"\u7D76@58":[356,1735,72,70],"\u96AA@58":[434,1735,72,70],"\u5E73@58":[512,1735,72,70],"\u5931@58":[590,1735,72,70],"\u672A\u6210@58":[668,1735,132,70],"\u9EDE\u65E9\u4E86@58":[806,1735,192,70],"\u9EDE\u9072\u4E86@58":[1004,1735,192,70],"\u9EDE\u504F@58":[1202,1735,132,70],"\u5283\u932F@56":[1340,1735,128,68],"\u592A\u6162@56":[1474,1735,128,68],"\u9EDE\u504F@56":[1608,1735,128,68]}}});var mc="shanhai",gc=[],Ss=new URLSearchParams(location.search).has("feed")?"feed":"detail",vc=n=>gc.forEach(e=>e({type:n,visible:!document.hidden,scene:Ss}));document.addEventListener("visibilitychange",()=>vc(document.hidden?"hide":"show"));if(Ss==="feed"){let n=document.createElement("button");n.textContent="\u8FDB\u5165\u8BE6\u60C5",n.onclick=()=>{Ss="detail",n.remove(),vc("scene")},document.body.append(n)}globalThis.dy={deferFeedReady:()=>()=>document.querySelector("canvas").classList.add("on"),onLifecycleChange(n){gc.push(n),n({type:"init",visible:!document.hidden,scene:Ss})},watchSafeArea:n=>n({safeArea:{left:0,top:0,right:innerWidth,bottom:innerHeight}}),async loadArchive(){let n=localStorage.getItem(mc);return{ok:!0,exist:n!==null,archive:n}},async saveArchive(n){return localStorage.setItem(mc,n),{ok:!0}}};var Tn={beasts:["zhulong","yinglong","bashe"],weapon:"jian"};var AU={swordsman:{name:"\u7121\u540D\u528D\u5BA2",lore:["\u8CA0\u528D\u5165\u5C71 \u904D\u5C0B\u7D93\u4E2D\u7570\u7378","\u4E0D\u554F\u540D\u59D3 \u53EA\u554F\u528D\u92D2","\u7D05\u5DFE\u4E09\u689D \u5931\u624B\u4E00\u56DE \u4FBF\u65B7\u4E00\u689D"]}};var Ji={jian:{name:"\u9752\u92D2",lore:["\u528D\u9577\u4E09\u5C3A \u96D9\u5203\u76F4\u810A","\u76F8\u64CA\u5176\u8072\u5982\u78EC \u7834\u7532\u5176\u5149\u5982\u96EA","\u4E00\u528D\u5728\u624B \u4E09\u5F0F\u7686\u901A"],actor:"swordsman",item:"jian",acts:"jian",sound:"parry",chime:"gold",combos:["short","medium","long"]}};var HU={short:{cuts:3,limit:1.4,direction:[0,1,4,6],weight:7,ult:"ult0",feed:{cuts:1,limit:1.5}},medium:{cuts:4,limit:1.25,direction:[0,1,4,6],weight:9,ult:"ult1",feed:{cuts:1,limit:1.5}},long:{cuts:5,limit:1.1,direction:[0,1,4,6],weight:11,ult:"ult2",feed:{cuts:1,limit:1.5}}},ri={swipe:[.5,.72],tap:[.06,.15],angle:.82,firstLimit:3,broken:.3},Yi={wrong:"\u5283\u932F",late:"\u592A\u6162",missed:"\u9EDE\u504F"};var Wi={ult0:{name:"\u4E00\u528D\u65B7\u96F2",lore:["\u96F2\u5F9E\u9838\u8D77 \u4E00\u528D\u6A6B\u65B7","\u96F2\u958B\u8655 \u6708\u8272\u81EA\u898B"],seal:"\u65B7\u96F2",say:"\u4E09\u528D\u9023\u4E2D \u96F2\u958B\u4E00\u7DDA",feedSay:"\u96F2\u958B\u4E00\u7DDA",wind:.5,peak:.54,end:1.4,crop:.2,lift:1.72,haze:1,open:1,timeline:[{t:0,do:"act",name:"sever",face:-1},{from:0,to:1.94,track:"charge",head:.55},{from:0,to:1.75,track:"clouds"},{t:.5,do:"stroke",x:.05,y:3.05,angle:2.66,size:8.2,thin:.12,run:.06},{t:.54,do:"strike",x:-.1,y:3.05,at:.42,force:.85,hold:.15},{from:0,to:1.94,track:"inscription"},{t:.6,do:"portrait"},{t:1,do:"return"}]},ult1:{name:"\u758A\u6D6A\u4E09\u91CD",lore:["\u4E00\u6D6A\u672A\u5E73 \u4E00\u6D6A\u53C8\u8D77","\u4E09\u91CD\u758A\u7F77 \u7532\u788E\u5982\u6C99"],seal:"\u758A\u6D6A",say:"\u56DB\u528D\u4E0D\u65B7 \u6D6A\u758A\u4E09\u91CD",feedSay:"\u6D6A\u758A\u4E09\u91CD",wind:.32,peak:1.12,end:1.05,crop:.259,lift:2.58,haze:1,open:1,timeline:[{t:0,do:"act",name:"surge"},{from:0,to:2.17,track:"charge",head:.5},{from:.01,to:2,track:"waves",hit:.32,height:4.3,side:1,keep:.72},{t:.32,do:"strike",x:-.8,y:-1.7,at:.93,hurt:"shove",force:.75,hold:.05,wet:1},{from:.42,to:2.05,track:"waves",hit:.7,height:7,side:-1,keep:.8},{t:.7,do:"strike",x:1.6,y:.4,at:.6,hurt:"shove",force:1,hold:.07,wet:-1},{from:.82,to:2.1,track:"waves",hit:1.12,height:9.4,side:1,keep:.68,x:-.25},{t:1.12,do:"strike",x:-1.1,y:2.15,at:.12,force:1,hold:.14,wet:1},{from:0,to:2.17,track:"inscription"},{t:1.172,do:"portrait"},{t:1.45,do:"return"}]},ult2:{name:"\u4E00\u528D\u958B\u5929",lore:["\u5929\u9ED1\u4E4B\u5F8C \u8209\u528D\u5411\u4E0A","\u4E00\u528D\u843D\u4E0B \u9577\u591C\u5F9E\u4E2D\u88C2\u958B"],seal:"\u958B\u5929",say:"\u4E94\u528D\u9F4A\u843D \u5929\u958B\u4E00\u7DDA",feedSay:"\u5929\u958B\u4E00\u7DDA",wind:.5,peak:1,end:1.3,crop:.258,lift:2.58,haze:0,open:1.13,timeline:[{t:0,do:"act",name:"dawn",face:-1},{from:0,to:2.3,track:"charge",head:.4},{from:.45,to:.94,track:"hush"},{t:.94,do:"stroke",x:-.12,y:1.1,angle:-1.7,size:12.4,thin:.115,run:.1},{t:1,do:"strike",x:-.1,y:1.38,at:.5,hurt:"snap",force:1,hold:.15},{from:1.04,to:1.36,track:"rift"},{from:0,to:2.3,track:"inscription"},{t:1.22,do:"portrait"},{t:1.32,do:"hurt",name:"fall",quake:.3},{t:1.56,do:"return"}]}};var Qn={swing:.07,react:.23,rush:.45,hit:.68,thrust:.12,ink:.25},yn={block:[{t:0,do:"block",freeze:{\u5E73:.03,\u96AA:.06,\u7D76:.11}},{t:.0055,do:"portrait"},{from:0,to:1,track:"rebound"}],evade:[{t:0,do:"evade",freeze:{\u5E73:.02,\u96AA:.05,\u7D76:.1}},{t:.026,do:"portrait"},{from:0,to:1,track:"withdraw"}],reply:[{t:0,do:"reply",freeze:{\u96AA:.06,\u7D76:.1}},{t:.065,do:"portrait"},{from:0,to:1,track:"rebound"}],miss:[{t:0,do:"lost"},{from:0,to:1.1,track:"stagger"}],break:[{t:0,do:"shatter",freeze:.1},{from:0,to:90,track:"expose"}],dawn:[{from:0,to:1.16,track:"brighten"}],dusk:[{from:0,to:1.8,track:"darken"}]},Ts={front:{stay:!0},high:{},near:{near:!0}};var Ht=n=>typeof n!="string"||!n.trim()?"\u8981\u5199\u5B57":n.includes("\u5F85\u5BEB")?"\u8FD8\u6CA1\u5199":"",tn=n=>e=>Ht(e)||([...e].length>n?"\u6700\u591A "+n+" \u4E2A\u5B57\uFF0C\u518D\u957F\u753B\u91CC\u653E\u4E0D\u4E0B":""),Fs=n=>n===void 0||typeof n=="boolean"?"":"\u53EA\u80FD\u5199 true \u6216\u4E0D\u5199",Be=(n,e)=>t=>Number.isFinite(t)&&t>=n&&t<=e?"":"\u8981\u5199 "+n+" \u5230 "+e+" \u4E4B\u95F4\u7684\u6570",Fn=n=>Number.isFinite(n)?"":"\u8981\u5199\u6570",Tt=Be(.01,20),Qt=n=>e=>Array.isArray(e)&&e.length===n&&e.every(Number.isFinite)?"":"\u8981\u5199 "+n+" \u4E2A\u6570",un=n=>e=>n.includes(e)?"":"\u53EA\u6709 "+n.join("\u3001")+" \u53EF\u9009",xn=n=>e=>e===void 0?"":n(e),GU=n=>Array.isArray(n)&&n.length===2?tn(4)(n[0])||tn(14)(n[1]):"\u8981\u5199\u4E00\u4E2A\u62DB\u540D\u548C\u4E00\u53E5\u8BC4\u8BED",jt=n=>Array.isArray(n)&&n.length?"":"\u8981\u5199\u6210\u4E00\u5217\uFF0C\u81F3\u5C11\u4E00\u9879",Qi=n=>jt(n)||(n.length>5?"\u6700\u591A\u4E94\u884C":"")||n.map(tn(14)).find(Boolean)||"",nn=n=>n&&typeof n=="object"&&!Array.isArray(n)?"":"\u8981\u5199\u6210\u4E00\u5F20\u5C0F\u8868";function Kr(){let n=[],e=(U,s)=>n.push(U+"\uFF1A"+s);function t(U,s,a){if(nn(s))return e(U,nn(s));for(let[r,c]of Object.entries(a)){let o=c(s[r]);o&&e(U+"."+r,(r in s?"\u5199\u7684\u662F "+JSON.stringify(s[r]):"\u6F0F\u4E86")+"\uFF0C"+o)}for(let r of Object.keys(s))r in a||e(U+"."+r,"\u6CA1\u6709\u8FD9\u4E00\u680F\uFF0C\u53EF\u5199\u7684\u6709 "+Object.keys(a).join("\u3001"))}function i(U,s,a){for(let r=1;r<a.length;r++)(s==null?void 0:s[a[r]])<(s==null?void 0:s[a[r-1]])&&e(U+"."+a[r],"\u4E0D\u80FD\u6BD4 "+a[r-1]+" \u5C0F")}return{errors:n,say:e,row:t,rising:i}}var Bd=["idle","ready","brace","shift","block","evade","whiff","reply","fall","draw"],ep=["line","in","out","soft","snap","back"],yc={at:Qt(2),hip:Qt(2),lean:Fn,head:Fn,hand:Qt(2),sword:Fn,len:Be(.1,3),plane:Qt(2),off:Qt(2),feet:Qt(4),toe:Qt(2),twist:Qt(2),veil:Be(0,1),glow:Be(0,3),size:Be(.3,4),body:Ht,arm:Ht,rest:n=>typeof n=="string"?"":"\u5199\u5DE6\u81C2\u7684\u540D\u5B57\uFF0C\u770B\u4E0D\u89C1\u5C31\u5199\u7A7A\u5B57",hold:Fn,flex:Be(-1,1),over:n=>typeof n=="boolean"?"":"\u53EA\u80FD\u5199 true \u6216 false",face:un([1,-1])};function xc({say:n,row:e},t,i,U){var a;if(nn(i))return n(t,nn(i));e(t+" base",(a=i.base)!=null?a:{},yc);for(let r of[...Bd,...U])r in i||n(t,"\u6F0F\u4E86\u52A8\u4F5C "+r);let s=Object.fromEntries(Object.entries(yc).map(([r,c])=>[r,xn(c)]));for(let[r,c]of Object.entries(i)){if(r==="base")continue;let o=t+" "+r;e(o,c,{keys:jt,beat:xn(Tt),trail:xn(jt),then:xn(un(Object.keys(i)))}),!jt(c.keys)&&(c.keys.forEach((l,u)=>{e(o+" \u7B2C "+(u+1)+" \u683C",l,{...s,t:Be(.01,20),e:xn(un(ep))}),u&&l.t<=c.keys[u-1].t&&n(o+" \u7B2C "+(u+1)+" \u683C.t","\u8981\u6BD4\u524D\u4E00\u683C\u665A")}),c.beat&&!c.keys.some(l=>l.t>=c.beat)&&n(o+".beat","\u843D\u5728\u6574\u4E2A\u52A8\u4F5C\u540E\u5934\u4E86"))}}var Jr=["x","y","z"],Mc=["\u5E73","\u96AA","\u7D76"],tp=Be(0,2),np={...Object.fromEntries(["horns","mane","whisker","spike","tuft","fin","red"].map(n=>[n,tp])),girth:Be(.6,1.4),dark:Be(0,1),gild:Be(0,1)};function ip({say:n,row:e},t,i,U,s){var c,o;let r=((o=(c=i.phases)==null?void 0:c.some)==null?void 0:o.call(c,l=>l.night))?l=>l:xn;e(t,i,{name:Ht,aliases:xn(jt),source:Ht,quote:Ht,lore:Qi,body:Ht,look:nn,lives:Be(1,3),phases:jt,poses:jt,nightSpeed:r(Tt),nightWeight:r(Tt),nightPraise:r(tn(14)),nightNeed:r(Be(1,99)),noHit:GU,allHits:tn(14),allCombos:tn(14)}),nn(i.look)||e(t+" look",i.look,np),!(jt(i.phases)||jt(i.poses))&&(i.phases.length>Jr.length&&n(t+" phases","\u5199\u4E86 "+i.phases.length+" \u6BB5\uFF0C\u8EAB\u4F53\u7740\u8272\u5668\u53EA\u6709 "+Jr.length+" \u4E2A\u7834\u7532\u533A\uFF0C\u6700\u591A\u4E09\u6BB5"),i.phases.forEach((l,u)=>{let h=t+" \u7B2C "+(u+1)+" \u6BB5";l.change!==void 0&&n(h+".change","\u4E0D\u7528\u5199\uFF0C\u5929\u4EAE\u5929\u9ED1\u53EA\u770B\u4E0B\u4E00\u6BB5\u7684 night");let{change:p,...g}=l;e(h,g,{id:Ht,armor:un(Jr),deck:jt,pace:Tt,defeat:xn(GU),guided:Fs,fixed:Fs,night:Fs,storm:Fn,bed:Be(0,2)});for(let v of["id","armor"])i.phases.findIndex(d=>d[v]===l[v])<u&&n(h+"."+v,l[v]+" \u524D\u9762\u7684\u6BB5\u7528\u8FC7\u4E86");if(!jt(l.deck))for(let v of new Set(l.deck))v in U||n(h+".deck","\u6CA1\u6709\u300C"+v+"\u300D\u8FD9\u4E00\u62DB\uFF0C\u62DB\u5F0F\u8868\u91CC\u6709 "+Object.keys(U).join("\u3001"))}),i.poses.forEach((l,u)=>e(t+" poses \u7B2C "+(u+1)+" \u4E2A",l,{at:Qt(3),back:Qt(3),roll:Fn,bow:Fn,offset:Fn})),Array.isArray(s==null?void 0:s.combos)&&s.combos.length<i.phases.length&&n("data/weapons.js combos","\u53EA\u6709 "+s.combos.length+" \u5957\uFF0C"+i.name+"\u6709 "+i.phases.length+" \u6BB5"))}function Up({say:n,row:e,rising:t},i,U,s,a,r,c){var y,m,x;let o=i+" "+U,l=s.answer==="counter",u=Object.keys(r).filter(w=>r[w].some(M=>M.do==="portrait"));e(o,s,{name:Ht,how:Qi,answer:un(["center","opposite","counter"]),fake:w=>l===(w===!0)?"":l?"answer \u662F counter \u5C31\u662F\u5047\u62DB\uFF0C\u8981\u5199 true":"\u53EA\u6709 answer \u662F counter \u624D\u80FD\u5199",weight:Tt,window:nn,rear:Be(.8,5),teachRear:Be(.8,5),run:Be(.15,5),teachRun:Be(.15,5),recover:Tt,motion:Ht,reach:Be(.1,1),show:un(u),still:un(Object.keys(c)),cue:Tt,rush:Qt(2),swim:xn(Qt(3)),fail:tn(6),praise:nn});let h=o+".window",p=l?["gap","sharp","counter","release"]:["edge","risk","open"],g=l?["risk"]:["over","late","warp"];nn(s.window)||(e(h,s.window,{...Object.fromEntries([...p,...g].map(w=>[w,Be(.001,5)])),zone:Qt(2)}),t(h,s.window,p),s.window.open<.12&&n(h+".open","\u4E0D\u80FD\u5C0F\u4E8E 0.12\uFF0C\u6559\u7684\u65F6\u5019\u4F1A\u6162\u5728\u76F8\u63A5\u524D 0.1 \u79D2\u7B49\u4EBA\u70B9"),l||t(h,s.window,["over","late"]));let v=a.filter(w=>{var M,$;return($=(M=w.deck)==null?void 0:M.includes)==null?void 0:$.call(M,U)}),d=w=>v.some(M=>!!M.night===w)?GU:xn(GU);nn(s.praise)||e(o+".praise",s.praise,{\u7D76:d(!1),\u96AA:d(!1),\u7D76\u591C:d(!0),\u96AA\u591C:d(!0)});let f=(x=(m=(y=r[s.show])==null?void 0:y.find(w=>w.freeze))==null?void 0:m.freeze)!=null?x:{};for(let w of l?Mc.slice(1):Mc)u.includes(s.show)&&Fn(f[w])&&n("data/shows.js "+s.show+".freeze","\u6F0F\u4E86 "+w)}function sp({row:n},e,t,i){let U=a=>Array.isArray(a)&&new Set(a).size>1&&a.every(r=>Number.isInteger(r)&&r>=0&&r<8)?"":"\u5199\u4E00\u5217 0 \u5230 7\uFF0C\u81F3\u5C11\u4E24\u4E2A\u4E0D\u540C\u7684\uFF0C\u624D\u80FD\u4E0D\u91CD\u590D";n(e,t,{cuts:Be(1,9),limit:Tt,direction:U,weight:Tt,ult:un(Object.keys(i)),feed:nn});let s=a=>a===1?"":"\u63A8\u8350\u6D41\u53EA\u8BB8\u4E00\u5904\u5355\u51FB\uFF0C\u8981\u5199 1";nn(t.feed)||n(e+".feed",t.feed,{cuts:s,limit:Tt})}function rp({say:n,row:e,rising:t},i,U){e(i,U,{name:tn(4),lore:Qi,seal:tn(2),say:tn(14),feedSay:tn(14),wind:Tt,peak:Tt,end:Tt,crop:Be(0,1),lift:Be(.1,9),haze:Be(0,1),open:Be(1,1.4),timeline:jt}),t(i,U,["wind","peak"]),!jt(U.timeline)&&(U.timeline.some(s=>s.do==="portrait")||n(i+".timeline","\u6F0F\u4E86 portrait\uFF0C\u7ED3\u7B97\u753B\u62CD\u4E0D\u5230\u8FD9\u4E00\u5F0F"),U.timeline.some(s=>s.do&&s.t===U.peak)||n(i+".peak","\u8FD9\u4E00\u523B\u6CA1\u6709\u51FA\u62DB\uFF0C\u8981\u7B49\u4E8E\u6700\u540E\u4E00\u51FB\u7684 t"))}function wc({id:n,selection:e,beast:t,moves:i,people:U,weapons:s,acts:a,combos:r,ults:c,shows:o,stills:l,trick:u}){let h=Kr(),p="data/shows.js trick";h.row(p,u,{swing:Tt,react:Tt,rush:Tt,hit:Tt,thrust:Tt,ink:Be(.01,.61)}),h.rising(p,u,["swing","react","rush","hit"]);let g=s[e.weapon];g||h.say("data/selection.js weapon","\u6CA1\u6709\u300C"+e.weapon+"\u300D\u8FD9\u4EF6\u5175\u5668\uFF0C\u6709 "+Object.keys(s).join("\u3001")),ip(h,"data/beasts/"+n+".js",t,i,g);let v=Array.isArray(t.phases)?t.phases:[];for(let[m,x]of Object.entries(i))Up(h,"data/moves/"+n+".js",m,x,v,o,l);for(let[m,x]of Object.entries(U))h.row("data/people.js "+m,x,{name:tn(4),lore:Qi});for(let[m,x]of Object.entries(s)){let w=M=>{if(!Array.isArray(M))return"\u8981\u6309\u6BB5\u7684\u5148\u540E\u5199\u6210\u4E00\u5217\u8FDE\u62DB\u540D\uFF0C\u4E0D\u8BA4\u6BB5\u540D";let $=M.filter(_=>!(_ in r));return $.length?"\u6CA1\u6709 "+$.join("\u3001")+" \u8FD9\u5957\u8FDE\u62DB\uFF0C\u8FDE\u62DB\u8868\u91CC\u6709 "+Object.keys(r).join("\u3001"):""};h.row("data/weapons.js "+m,x,{name:tn(4),lore:Qi,actor:un(Object.keys(U)),item:Ht,acts:Ht,sound:Ht,chime:Ht,combos:w})}let d=Array.isArray(g==null?void 0:g.combos)?g.combos.map(m=>r[m]).filter(Boolean):[],f=d.flatMap(m=>Array.isArray(m.direction)?m.direction:[]).map(m=>"cut"+m),y=d.flatMap(m=>{var x,w;return(w=(x=c[m.ult])==null?void 0:x.timeline)!=null?w:[]}).filter(m=>m.do==="act").map(m=>m.name);g&&xc(h,"data/acts/"+g.acts+".js",a,new Set([...f,...y]));for(let[m,x]of Object.entries(r))sp(h,"data/combos.js "+m,x,c);for(let[m,x]of Object.entries(c))rp(h,"data/ults.js "+m,x);return h.errors}function Rc({id:n,selection:e,moves:t,weapons:i,acts:U,ults:s,shows:a},{motions:r,hurts:c,sounds:o,figure:l,cues:u}){var f,y;let{errors:h,say:p,row:g}=Kr(),v=(m,x,w)=>un(w)(x)&&p(m,"\u5199\u7684\u662F "+JSON.stringify(x)+"\uFF0C"+un(w)(x));for(let[m,x]of Object.entries(t))v("data/moves/"+n+".js "+m+".motion",x.motion,r);for(let[m,x]of Object.entries(i))v("data/weapons.js "+m+".sound",x.sound,o),v("data/weapons.js "+m+".chime",x.chime,o);for(let[m,x]of Object.entries(U))for(let w of(f=x.keys)!=null?f:[x])for(let[M,$]of Object.entries({body:l.bodies,arm:l.arms,rest:["",...l.arms]}))w[M]!==void 0&&v("data/acts/"+((y=i[e.weapon])==null?void 0:y.acts)+".js "+m+"."+M,w[M],$);let d=[...Object.entries(a).map(([m,x])=>["data/shows.js "+m,x]),...Object.entries(s).map(([m,x])=>["data/ults.js "+m+".timeline",x.timeline])];for(let[m,x]of d)x.forEach((w,M)=>{let $=m+" \u7B2C "+(M+1)+" \u884C",_=w.track===void 0?"do":"track",I=Object.keys(u).filter(A=>u[A][1]===_);if(!I.includes(w[_]))return v($+"."+_,w[_],I);let R=_==="do"?{t:Be(0,99),do:Ht}:{from:Be(0,99),to:Be(w.from||0,99),track:Ht};for(let A of u[w[_]][2].split(" ").filter(Boolean))R[A.replace("?","")]=T=>T===void 0&&!A.endsWith("?")?"\u8FD9\u4E2A\u6F14\u51FA\u8981\u5B83":"";g($,w,R);let[b,N]=w.do==="hurt"?["name",w.name]:["hurt",w.hurt];N!==void 0&&v($+"."+b,N,c)});return h}function ji(n){if(n.length)throw Error("\u6570\u636E\u8868\u6709 "+n.length+` \u5904\u8981\u6539
`+n.join(`
`))}var dp=ht({"../data/beasts/bashe.js":()=>Promise.resolve().then(()=>(Wr(),Yr)),"../data/beasts/yinglong.js":()=>Promise.resolve().then(()=>(jr(),Qr)),"../data/beasts/zhulong.js":()=>Promise.resolve().then(()=>(Br(),Xr))});var pp=ht({"../data/moves/bashe.js":()=>Promise.resolve().then(()=>(ta(),ea)),"../data/moves/yinglong.js":()=>Promise.resolve().then(()=>(ia(),na)),"../data/moves/zhulong.js":()=>Promise.resolve().then(()=>(sa(),Ua))});var mp=ht({"../data/acts/jian.js":()=>Promise.resolve().then(()=>($c(),Ic))});var Xi=Ji[Tn.weapon];Xi||ji(["data/selection.js weapon\uFF1A\u6CA1\u6709\u300C"+Tn.weapon+"\u300D\u8FD9\u4EF6\u5175\u5668\uFF0C\u6709 "+Object.keys(Ji).join("\u3001")]);var Lt,$i,Ei,zt,zU,VU;async function PU(n){let e=a=>r=>ji(["data/selection.js beasts\uFF1A\u8BFB\u4E0D\u5230 "+a+"\uFF0C"+r.message]),{default:t}=await dp(`../data/beasts/${n}.js`).catch(e("data/beasts/"+n+".js")),{default:i}=await pp(`../data/moves/${n}.js`).catch(e("data/moves/"+n+".js")),{default:U}=await mp(`../data/acts/${Xi.acts}.js`).catch(e("data/acts/"+Xi.acts+".js")),s={id:n,selection:Tn,beast:t,moves:i,people:AU,weapons:Ji,acts:U,combos:HU,ults:Wi,shows:yn,stills:Ts,trick:Qn};return ji(wc(s)),Ei=s,Lt=t,$i=i,zt=Lt.phases.map((a,r)=>{let c=HU[Xi.combos[r]];return{...a,combo:c,ultimate:Wi[c.ult],need:a.deck.length}}),zU=zt.reduce((a,r)=>a+r.need,0),VU=[...new Set(zt.flatMap(a=>a.deck))],{id:n,beast:Lt,phases:zt}}var ra={\u5E73:.35,\u96AA:.7,\u7D76:1},Si=[{name:"\u80FD",need:0},{name:"\u5999",need:48},{name:"\u795E",need:68},{name:"\u9038",need:92,clean:!0}],Ec=["\u6B65\u6B65\u70BA\u71DF","\u7A69\u5247\u7A69\u77E3 \u672A\u898B\u5176\u96AA"],Sc=["\u6557\u800C\u672A\u670D","\u5B83\u9084\u5728\u90A3\u88CF \u518D\u4F86"],bs="\u672A\u6210",_s={start:4,prefix:"\u9023\u7D76",suffix:"\u62DB \u8D8A\u6253\u8D8A\u96AA"},Ti={early:"\u9EDE\u65E9\u4E86",late:"\u9EDE\u9072\u4E86",perfect:"\u6EFF\u767E"};var Tc=n=>n.move.weight*(n.night?Lt.nightWeight:1),aa=(n,e)=>e==="\u5931"?0:Tc(n)*ra[e],oa=(n,e)=>n.combo.weight*ra[e],ca=(n,e)=>!(n.move.answer==="counter"&&e==="\u5E73"),gp=(n,e)=>n.reduce((t,i)=>t+Tc(i),0)+e.reduce((t,i)=>t+$i[i].weight*1.2,0)+zt.reduce((t,i)=>t+i.combo.weight,0),vp=(n,e)=>e.tier?oa(n,e.tier):n.combo.weight*ri.broken*e.hit/e.n,yp=(n,e)=>e+(n.night?"\u591C":""),xp=n=>_s.prefix+Mn(n)+_s.suffix;function Mn(n){let e="\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D";if(n===100)return"\u4E00\u767E";if(n<10)return e[n];let t=n/10|0,i=n%10;return(t>1?e[t]:"")+"\u5341"+(i?e[i]:"")}function Mp(n,e,t,i,U,s){var r,c;if(!n)return["lose",i.length,(c=(r=U[s.length-1])==null?void 0:r.type)!=null?c:VU[0]];if(e===100)return["full"];let a=Si[t+1];return a?e>=a.need&&a.clean?["clean"]:["more",a.need-e,a.name]:["more",100-e,Ti.perfect]}function wp(n,e,t,i,U,s){let a=0,r=0;for(let o of e)a=o==="\u7D76"?a+1:0,r=Math.max(r,a);if(r===zU)return Lt.allHits;if(r>=_s.start)return xp(r);if(U.i<-1&&zt.every((o,l)=>{var u;return(u=t[l])==null?void 0:u.tier}))return Lt.allCombos;let c=n.map((o,l)=>o.night&&e[l]).filter(Boolean);return i&&!c.includes("\u5931")&&c.filter(o=>o!=="\u5E73").length>=Lt.nightNeed?Lt.nightPraise:s}function Fc(n,e,t,i,U=[],s=!1){var y,m,x;let a=gp(n,U),r=0,c=0,o={d:0,key:"none",i:-1},l=Lt.noHit;for(let[w,M]of n.entries()){let $=e[w];if($&&$!=="\u5931"){let N=aa(M,$);if(r+=N,ca(M,$)&&N>=o.d){let A=yp(M,$);o={d:N,key:$==="\u5E73"?"safe":M.type+A,i:w},l=$==="\u5E73"?Ec:M.move.praise[A]}}if(((y=n[w+1])==null?void 0:y.group)===M.group)continue;let _=t[M.group];if(!_)continue;let{combo:I,ultimate:R}=M.phase,b=vp(M.phase,_);r+=b,c+=b,_.tier&&b>=o.d&&(o={d:b,key:I.ult,i:-2-M.group},l=[R.name,s?R.feedSay:R.say])}let u=Math.round(100*r/a),h=i>0&&!U.length,p=!e.includes("\u5931"),g=h?Si.filter(w=>u>=w.need&&(!w.clean||p)).length-1:-1,v=Mp(h,u,g,U,n,e);h||(l=(x=(m=n[e.length-1])==null?void 0:m.phase.defeat)!=null?x:Sc);let d=s||!h?l[1]:wp(n,e,t,h,o,l[1]),f=Math.round(100*c/a);return{score:u,bonus:f,guard:u-f,rank:g,won:h,clean:p,best:o,next:v,name:l[0],say:d,feed:s}}function bc(n,e,t){let i=[];return zt.forEach(({need:U},s)=>{let a=0;for(n.forEach((c,o)=>{c.group!==s||!e[o]||(i.push({t:e[o],i:o,g:s}),a+=e[o]!=="\u5931")});a<U;a++)i.push({g:s});let r=t[s];i.push({ult:!0,name:zt[s].ultimate.seal,g:s,i:-2-s,t:r?r.tier||bs:null,broken:!!r&&!r.tier})}),i}var _c=[{id:"people",name:"\u4EBA\u7269\u8B5C"},{id:"beasts",name:"\u795E\u7378\u8B5C"},{id:"weapons",name:"\u5175\u5668\u5EAB"},{id:"arts",name:"\u529F\u6CD5\u5EAB"}],Oc={beast:"\u964D\u670D\u4E4B\u5F8C \u65B9\u53EF\u5165\u8B5C",move:"\u63A5\u4F4F\u4E00\u56DE \u65B9\u53EF\u5165\u8B5C",art:"\u5283\u6210\u4E00\u56DE \u65B9\u53EF\u5165\u8B5C"},ai={beast:"\u964D\u670D",times:"\u56DE",best:"\u6700\u597D",open:"\u5716\u9451",fight:"\u61C9\u6230",again:"\u518D\u4F86\u4E00\u5C40",next:"\u4E0B\u4E00\u96BB",fresh:"\u65B0\u5165\u5716\u9451",back:"\u8FD4\u56DE",of:"\u4E4B"};var qc=["\u5931","\u5E73","\u96AA","\u7D76"],kc=()=>({learned:new Set,beasts:{},moves:{},arts:{}}),Nc=n=>JSON.stringify({...n,learned:[...n.learned]}),LU=(n,e)=>{var t;for(let[i,U]of Object.entries(e))n[i]=Math.max((t=n[i])!=null?t:U,U)};function Ac(n,e){var t,i;for(let U of e.learned)n.learned.add(U);LU(n.moves,e.moves),LU(n.arts,e.arts);for(let[U,s]of Object.entries(e.beasts))LU((i=(t=n.beasts)[U])!=null?i:t[U]={},s)}var la={beast:(n,e)=>{var t;return((t=n.beasts[e])==null?void 0:t.won)>0},move:(n,e)=>e in n.moves,art:(n,e)=>e in n.arts},ZU=(n,e)=>{var t;return(t=e.find(i=>!la.beast(n,i)))!=null?t:e.at(-1)},Hc=(n,e,t)=>e.indexOf(t)<=e.indexOf(ZU(n,e)),ua=n=>qc[n];function Gc(n,e,{beats:t,marks:i,combos:U},{won:s,score:a,rank:r}){var u,h;let c=[],o=(h=(u=n.beasts)[e])!=null?h:u[e]={won:0,score:0,rank:-1};s&&!o.won&&c.push(e),o.won+=s,LU(o,{score:a,rank:r});let l=(p,g,v)=>{let d=qc.indexOf(v);d<1||(g in p||c.push(g),LU(p,{[g]:d}))};return t.forEach((p,g)=>l(n.moves,e+"-"+p.type,i[g])),t.forEach(({group:p,phase:g})=>{var v;return l(n.arts,g.combo.ult,(v=U[p])==null?void 0:v.tier)}),c}var Rp=ht({"../data/beasts/bashe.js":()=>Promise.resolve().then(()=>(Wr(),Yr)),"../data/beasts/yinglong.js":()=>Promise.resolve().then(()=>(jr(),Qr)),"../data/beasts/zhulong.js":()=>Promise.resolve().then(()=>(Br(),Xr))});var Ip=ht({"../data/moves/bashe.js":()=>Promise.resolve().then(()=>(ta(),ea)),"../data/moves/yinglong.js":()=>Promise.resolve().then(()=>(ia(),na)),"../data/moves/zhulong.js":()=>Promise.resolve().then(()=>(sa(),Ua))});var $p=()=>!0,CU=(n,e,t,i,U,s="")=>({key:e,name:t,from:s,lines:i,closed:Oc[n],known:a=>{var r;return((r=la[n])!=null?r:$p)(a,e)},record:U!=null?U:(()=>"")});async function Ep(n){let{default:e}=await Rp(`../data/beasts/${n}.js`),{default:t}=await Ip(`../data/moves/${n}.js`),i=s=>{let{won:a,score:r,rank:c}=s.beasts[n];return[ai.beast+Mn(Math.min(a,99))+ai.times,ai.best,Si[c].name+"\u54C1",Mn(r)+"\u5206"].join(" ")},U=Object.keys(t).filter(s=>e.phases.some(a=>a.deck.includes(s)));return[{...CU("beast",n,e.name,e.lore,i,e.source),fight:s=>Hc(s,Tn.beasts,n)},...U.map(s=>CU("move",n+"-"+s,t[s].name,t[s].how,a=>ai.best+" "+ua(a.moves[n+"-"+s])))]}function Sp(n){return n.combos.map((e,t)=>{let{cuts:i,ult:U}=HU[e],s="\u7834\u7B2C"+Mn(t+1)+"\u91CD\u7532 \u9023\u5283"+Mn(i)+"\u528D";return CU("art",U,Wi[U].name,[s,...Wi[U].lore],a=>ai.best+" "+ua(a.arts[U]))})}async function zc(){let n=Ji[Tn.weapon],e={people:[CU("person",n.actor,AU[n.actor].name,AU[n.actor].lore)],beasts:(await Promise.all(Tn.beasts.map(Ep))).flat(),weapons:[CU("weapon",n.item,n.name,n.lore)],arts:Sp(n)};return _c.map(({id:t,name:i})=>({name:i,pages:e[t]}))}var Tp=n=>new Promise(e=>setTimeout(e,n));function Vc(n){let e=!1,t=!1,i=!1;async function U(){let r=await dy.loadArchive();if(!r.ok)return console.warn("\u5B58\u6863\u6CA1\u8BFB\u5230",r.code,r.logid);r.exist&&Ac(n,JSON.parse(r.archive)),e=!0}async function s(){if(t=!0,!i){for(i=!0,await a,e||await U();e&&t;){t=!1;let r=await dy.saveArchive(Nc(n));if(!r.ok){t=!0,console.warn("\u5B58\u6863\u6CA1\u5B58\u4E0A",r.code,r.logid);break}await Tp(3e3)}i=!1}}let a=U();return s}function ha(n,e,t){let i=zt[n],U=i.deck.slice();if(e&&i.fixed)return U;for(let s=U.length-1;s>0;s--){let a=Math.floor(t()*(s+1));[U[s],U[a]]=[U[a],U[s]]}return U}function Pc(n,e,t){n.splice(n.length?1+Math.floor(t()*n.length):0,0,e)}function Lc(n,e,t){let i=zt[e];return{type:n,group:e,side:t,phase:i,move:$i[n],night:!!i.night}}function Zc({move:n},e){let[t,i]=n.window.zone;return n.answer==="center"?e>t&&e<i?0:e<.5?-1:1:e<t?-1:e>i?1:0}function Cc({move:n,side:e},t,i){let U=n.window;return n.answer==="counter"?t>-U.gap?"\u5931":t>-U.sharp?"\u7D76":t>-U.counter?"\u96AA":null:t>U.open||t<-U.late||i!==(n.answer==="center"?0:-e)?"\u5931":t<-U.over?"\u5E73":t<=U.edge?"\u7D76":t<=U.risk?"\u96AA":"\u5E73"}function Dc({move:n},e){return n.fake?null:e>n.window.open?Ti.early:e<-n.window.late?Ti.late:Yi.missed}function Kc({cuts:n,direction:e},t){let i=[];for(let U=0;U<n;U++){let s=e.filter(a=>a!==i[U-1]);i.push(s[Math.floor((t*7+(U+1)**2*.618)%1*s.length)])}return i.map(U=>U*Math.PI/4)}function fa(n,e){let t=Math.abs(n-e)%(Math.PI*2);return t>Math.PI&&(t=Math.PI*2-t),t<ri.angle}function Fp(n,e=!1){let[t,i]=e?ri.tap:ri.swipe,U=e?Math.abs(n):n;return U<=t?"\u7D76":U<=i?"\u96AA":"\u5E73"}function da(n,e,t,i){let U=n===e?Fp(i?t:t/e,i):void 0;return{hit:n,n:e,tier:U}}var Bi={};At(Bi,{enter:()=>_p,exit:()=>qp,update:()=>Op});function bp(n,e){let{S:t,stage:i,timing:U,now:s,left:a}=n;if(n.act||n.bad||t.t<Math.max(.25,U.hit-U.ring-.1))return;let r=s(),{answer:c,window:o}=r.move,l=Zc(r,e),u=Cc(r,a(),l);if(u===null)return;if(u==="\u5931"){n.bad={message:Dc(r,a())},c==="counter"&&(U.caught=Math.max(t.t,U.hit),i.hit.whiff(U.caught-t.t+Qn.swing)),c==="center"&&a()>0&&i.hit.parry(a()),c==="opposite"&&i.hit.hop(l,a());return}if(n.act=u,c==="counter")return U.thrust=t.t,i.hit.thrust();n.warp=Math.max(1,a()/o.warp);let h=a()/n.warp;c==="center"?i.hit.parry(h):i.hit.hop(-r.side,h)}function pa(n,e){let{S:t,stage:i,now:U,best:s}=n,a=U();t.marks[t.i]=e,t.crack=(a.phase.need-t.deck.length)/a.phase.need;let r=aa(a,e);n.keep=ca(a,e)&&r>=s.score,n.keep&&(s.score=r),i.attack.grade(a,e),n.act&&n.go("recoil")}function _p(n,e){let{S:t,stage:i,now:U,learned:s}=n,a=U(),{move:r,phase:c}=a;t.t=-e,t.slow=1,n.act=n.bad=null,n.warp=1,a.teach=!s.has(a.type),s.add(a.type);let o=Lt.poses[(t.i*7+a.group)%Lt.poses.length],l=(a.teach?r.teachRear:r.rear)*c.pace,u=(a.teach?r.teachRun:r.run)*(a.night?Lt.nightSpeed:1);return n.timing={rear:l,hit:l+u,run:u,ring:.8*c.pace+.1,trick:Qn},i.attack.prepare(a,o,!t.i&&!t.round),{tap:h=>bp(n,h),rate:()=>t.slow}}function Op(n,e){let{S:t,now:i,act:U,bad:s,timing:a,left:r,stage:c,go:o,next:l}=n,u=i(),h=u.move.window,p=u.move.answer==="counter",g=n.warp;if(t.slow=1,u.teach&&!U&&!s){if(p)!t.marks[t.i]&&r()<-h.gap-.01&&(g=.22);else{let d=r()-.1;d<.12&&(g=Math.max(.012,d/.12*.5))}g<.6&&(t.slow=.2)}let v=t.t;t.t+=e*g,c.attack.advance(u,a,t.t,v,e,U,s),p?s?t.t>=a.caught+Qn.hit&&o("miss"):U?t.t>=a.thrust+Qn.thrust&&pa(n,U):!t.marks[t.i]&&t.t>=a.hit+h.counter?pa(n,"\u5E73"):t.marks[t.i]&&t.t>a.hit+h.release&&l():U&&t.t>=a.hit?pa(n,U):!U&&t.t>a.hit+(s?0:h.late)&&o("miss")}function qp(n){n.warp=1}var os={};At(os,{enter:()=>qy,exit:()=>Ny,update:()=>ky});St();function qy(n){let{S:e,stage:t,act:i,best:U}=n,{move:s,night:a,phase:r,side:c}=n.now();t.remember();let o=i==="\u7D76"&&!a,l=o&&!e.deck.length,u=l?.46:s.recover*r.pace,h={side:c,tier:i,night:a,hot:o,flow:l,end:u,portrait(){n.keep&&(U.snap={...t.take(),...Ts[s.still]})}};return n.reaction=h,n.show=t.play(yn[s.show],h),{rate:()=>Se(.7,1,oe(.1,.4,e.h))}}function ky({show:n,S:e,stage:t,reaction:i,next:U},s){n.update(s),t.guard.flash(i,e.h),e.h>i.end&&U()}function Ny(n){n.show.cancel(),!n.reaction.night&&!n.reaction.flow&&n.stage.guard.clearFlash(),n.reaction=null}var wr={};At(wr,{enter:()=>Ay,exit:()=>Gy,update:()=>Hy});function Ay(n){let{S:e,stage:t}=n,{teach:i,type:U,side:s,night:a,move:r}=n.now(),c;i||(e.marks[e.i]="\u5931",c=--e.lives,Pc(e.deck,U,Math.random)),t.remember(),n.show=t.play(yn.miss,{side:s,night:a,life:c,ink:r.fake?Qn.ink:0,message:n.bad?n.bad.message:Ti.late})}function Hy({S:n,show:e,go:t,next:i},U){e.update(U),n.h>1.05&&(n.marks[n.i]?i():t("play",.1))}function Gy(n){n.show.cancel()}var cs={};At(cs,{enter:()=>zy,exit:()=>Py,update:()=>Vy});function zo({S:n,stage:e,chain:t,feed:i}){let U=n.cut;n.cut=null,t.index++,t.hit++,t.sum+=i?U.t-U.dur/1.2:U.t,t.wait=.13,t.early=!1,e.chain.slash(U,++n.cuts,i?null:Mn(t.hit))}function Vo(n,e){let{S:t,stage:i,chain:U,feed:s}=n;t.cut=null,i.text.reset(),i.chain.fail(bs),i.audio.play("cue",0,.5,.6),t.combos[n.now().group]=da(U.hit,U.plan.cuts,U.sum,s),U.reason=e,U.wait=.63}function zy(n){let{S:e,stage:t,feed:i}=n,{side:U,night:s,phase:a,group:r}=n.now(),{combo:c,armor:o}=a,l=i?c.feed:c;e.crack=0,e.cut=null;let u=Kc({...c,...l},e.seed+r*.37),h=n.chain={index:0,sum:0,hit:0,wait:.8,plan:l,early:!1};t.chain.begin(u,i),t.remember(),n.show=t.play(yn.break,{side:U,night:s,armor:o});let p=()=>h.index>0&&h.index<l.cuts&&!h.reason;return{canSwipe:()=>!!e.cut||p(),tap(g,v){!i||!e.cut||(t.chain.near(g,v)?zo(n):e.cut.t>.15&&Vo(n,Yi.missed))},swipe(g){i||(e.cut?fa(g,e.cut.ang)?zo(n):Vo(n,Yi.wrong):p()&&fa(g,u[h.index])&&(h.early=!0))}}}function Vy(n,e){let{S:t,stage:i,feed:U,learned:s,chain:a,show:r}=n,{phase:c,group:o}=n.now(),{plan:l,index:u}=a;if(r.update(e),a.reason){i.chain.draw(null,!1,e),i.chain.tell(a.reason,e,.62),a.wait-=e,a.wait<=0&&n.leave(!0);return}if(t.cut){let h=t.cut;h.t+=e,i.chain.draw(h,h.teach,e),h.t>h.dur&&Vo(n,Yi.late);return}if(t.h>.35&&i.chain.draw(null,!1,e),a.wait-=e,!(a.wait>0))if(u<l.cuts){let h=!U&&!s.has("cut");h&&s.add("cut"),t.cut=i.chain.point(u,h?ri.firstLimit:l.limit,h),i.hit.coil(t.cut.ang),a.early&&zo(n)}else if(u===l.cuts){a.index++,a.wait=.5;let h=da(a.hit,l.cuts,a.sum,U);t.combos[o]=h,h.tier&&n.go("ult",h.tier)}else n.leave()}function Py(n){n.show.cancel(),n.stage.chain.hide(),n.S.cut=null,n.chain=null}var Rr={};At(Rr,{enter:()=>Ly,exit:()=>Cy,update:()=>Zy});function Ly(n,e){let{stage:t,S:i,best:U}=n,{side:s,phase:a}=n.now(),r={...a.ultimate,side:s,tier:e,sd:Math.random()<.5?1:-1,k:e==="\u7D76"?1.2:e==="\u96AA"?1:.8,portrait(){let c=oa(a,e);c<U.score||(U.score=c,U.snap={...t.take(),crop:r.crop,lift:r.lift,haze:r.haze,open:r.open})}};return n.special=r,t.special.start(r),n.show=t.play(r.timeline,r),{rate:()=>i.h<r.wind?.22:r.still?.03:1}}function Zy({S:n,stage:e,show:t,special:i,leave:U},s){t.update(s),n.h-i.peak>i.end&&U()}function Cy(n){n.show.cancel(),n.stage.special.close(),n.stage.audio.hush(n.now().phase.bed,.3),n.special=null}var Po={};At(Po,{enter:()=>Dy,exit:()=>Jy,update:()=>Ky});function Dy(n){n.stage.remember(),n.show=n.stage.play(yn.dawn,{})}function Ky({broken:n,show:e,regroup:t},i){e.update(i*(n?4:1)),e.time>1.12&&t()}function Jy({show:n,stage:e}){n.cancel(),e.sky.dawnEnd()}var Lo={};At(Lo,{enter:()=>Yy,exit:()=>Qy,update:()=>Wy});function Yy(n){n.stage.remember(),n.show=n.stage.play(yn.dusk,{})}function Wy({broken:n,show:e,S:t,regroup:i},U){t.night=!0,e.update(U*(n?6:1)),e.time>1.75&&i()}function Qy({show:n}){n.cancel()}var Ir={};At(Ir,{enter:()=>jy,exit:()=>By,update:()=>Xy});function Nu({stage:n,progress:e,books:t,face:i},[U],s){let a=Math.max(0,t.findIndex(l=>l.pages.some(u=>u.key===U))),r=Math.max(0,t[a].pages.findIndex(l=>l.key===U)),c=()=>n.album.show({books:t,book:a,page:r,progress:e}),o=l=>{let u=t[a].pages.length;r=(r+l+u)%u,c()};return c(),{tap(l,u){let h=n.album.at(l,u);if(h){if(h.back)return s();if(h.turn)return o(h.turn);if(h.fight)return i(h.fight);a=h.book,r=0,c()}},swipe(l){Math.abs(Math.cos(l))>.7&&o(Math.cos(l)<0?1:-1)}}}function jy(n){var d;let{S:e,stage:t,best:i,begin:U,face:s,progress:a,save:r,line:c}=n,o=e.lives?[]:n.rest(),l=Fc(e.beats,e.marks,e.combos,e.lives,o,n.feed),u=Gc(a,Ei.id,e,l);r();let h=l.won&&ZU(a,c),p=h&&h!==Ei.id?()=>s(h):U,g={r:l,total:zU,snap:i.snap,items:bc(e.beats,e.marks,e.combos),fail:(d=$i[l.next[2]])==null?void 0:d.fail,fresh:u.length,ahead:p!==U,done:99};n.page=g,e.res=l,e.round++,t.audio.hush(0,.5),t.text.fade();let v=()=>{g.leaf=null,t.album.hide()};return{tap(f,y){if(g.leaf)return g.leaf.tap(f,y);!t.ready()||e.h<=g.done+.5?e.h>1.2&&(e.h=Math.max(e.h,9)):t.card.asks(f,y)?g.leaf=Nu(n,u,v):p()},swipe:f=>{var y;return(y=g.leaf)==null?void 0:y.swipe(f)},canSwipe:()=>!!g.leaf}}function Xy({S:n,stage:e,page:t}){!t.leaf&&e.card.show(t,n.h)&&(t.done=n.h)}function By(n){n.stage.album.hide(),n.stage.card.hide(),n.stage.audio.hush(1.6,1.5),n.page=null}var e2={play:Bi,recoil:os,miss:wr,break:cs,ult:Rr,dawn:Po,dusk:Lo,card:Ir};function Au(n,{progress:e,save:t,line:i,books:U}){let{learned:s}=e,a={round:0,slow:1},r=()=>a.beats[a.i],c=()=>w.timing.hit-a.t,o,l;function u(M,$){o==null||o.exit(w),w.show=null,a.mode=M,a.h=0,o=e2[M],l=o.enter(w,$)}function h(M,$=0){a.night=!!zt[M].night,a.side=a.first&&zt[M].fixed?-a.side:Math.random()<.5?-1:1,a.beats.push(Lc(a.deck.shift(),M,a.side)),a.i=a.beats.length-1,u("play",$)}function p(M=w.feed){w.feed=M,o==null||o.exit(w),o=null;let $=!VU.every(_=>s.has(_));Object.assign(a,{seed:$?.2:Math.random(),first:$,side:1,beats:[],deck:ha(0,$,Math.random),marks:[],combos:[],cuts:0,crack:0,lives:Lt.lives,res:null,cut:null}),w.best={score:-1,snap:null},n.reset(),h(0,$?.5:.15)}async function g(M){w.facing||(w.facing=!0,await n.turn(await PU(M)),w.facing=!1,p())}function v(){if(!a.lives)return u("card");if(a.marks[a.i]!=="\u5931"&&!a.deck.length)return u("break");h(r().group)}function d(M=!1){w.broken=M;let $=zt[r().group+1];u($?$.night?"dusk":"dawn":"card")}function f(){let M=r().group+1;a.deck=ha(M,a.first,Math.random),n.regroup(),h(M)}function y(){return[...a.deck,...zt.slice(r().group+1).flatMap(M=>M.deck)]}function m(){return o===Bi||o===os||o===wr}function x(M){var R,b;let $=n.card.staged,_=n.start(M,{phase:r().phase,active:m(),breaking:o===cs,h:a.h,crack:a.crack,remaining:a.crack===1?"\u7532\u7834":"\u9918"+Mn(Math.round((1-a.crack)*r().phase.need))+"\u7532",night:a.night});o!==Bi&&(a.h+=_),o.update(w,_);let I=o===cs||o===os;n.end(M,_,{frozen:$,card:o===Ir,night:a.night,tilt:o===Bi,rate:(b=(R=l==null?void 0:l.rate)==null?void 0:R.call(l))!=null?b:1,reacting:I||o===Rr,follow:I,h:a.h})}let w={S:a,stage:n,feed:!1,learned:s,progress:e,save:t,line:i,books:U,now:r,left:c,rest:y,go:u,next:v,leave:d,regroup:f,begin:p,face:g};return{S:a,step:x,now:r,left:c,begin:p,face:g,feed:()=>w.feed,key:()=>w.timing,tap(M=.5,$=.3){var _;n.audio.unlock(),(_=l==null?void 0:l.tap)==null||_.call(l,M,$)},swipe(M){var $;w.feed||($=l==null?void 0:l.swipe)==null||$.call(l,M)},canSwipe:()=>{var M;return!!((M=l==null?void 0:l.canSwipe)!=null&&M.call(l))}}}var Hu="./a/surf-AG3QI66F.png";Qe();Mt();St();var Du=.856;function Ku(n,e,t){let i={value:Array.from({length:3},()=>new De(0,0,1,0))},U=new Me(Rn,new we({transparent:!0,depthTest:!1,depthWrite:!1,blending:bt,blendSrc:xt,blendDst:ot,blendSrcAlpha:_t,blendDstAlpha:ot,uniforms:{uSurf:{value:n},uInk:{value:e.ink},uWave:i,uAsp:t.uAsp,uTime:t.uTime,uNightK:t.uNightK},vertexShader:"varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform sampler2D uSurf; uniform vec4 uWave[3]; uniform float uAsp,uTime,uNightK;
        // x \u6A2A\u79FB\uFF0Cy \u6D6A\u9876\u5728\u753B\u91CC\u591A\u9AD8\uFF0Cz \u671D\u54EA\u8FB9\uFF0Cw \u521A\u62CD\u5230\u65F6\u6700\u4EAE\uFF0C\u9000\u4E0B\u53BB\u5C31\u6697
        vec4 wave(vec2 P,vec4 w,float depth){
          float h=1.-(w.y-P.y)/${Du};
          float lean=(h-.45)*(h-.45)*step(.45,h);
          float u=.5+w.z*((P.x/max(1.,uAsp/.54))-w.x)/${Du}-lean*(.16-.30*w.w);
          h+=.006*sin(u*17.+uTime*3.+depth*2.);
          if(h>.998) return vec4(0.);
          vec2 at=vec2(clamp(u,.002,.998),max(h,.004));
          vec3 c=texture2D(uSurf,at).rgb;
          float a=sst(.12,.62,c.b), lit=.50+.50*w.w;
          float line=sst(.26,.58,c.g), foam=sst(.93,.86,c.b)*sst(.70,.80,c.b);
          float n=ink(at*1.7+depth*.3).b;
          // \u4EBA\u7AD9\u7740\u7684\u90A3\u4E00\u5757\u7EBF\u653E\u8F7B\uFF0C\u514D\u5F97\u548C\u8863\u7EB9\u6405\u5728\u4E00\u8D77
          vec2 near=(P-vec2(.01,.19))*vec2(1.5,1.); float calm=mix(.10,1.,sst(.07,.19,length(near)));
          float gold=line*(.36+.62*lit)+foam*.12+(.16+.15*n)*(1.-c.r*1.2)*sst(.2,.95,h);
          gold*=calm;
          vec2 rg=mix(vec2(c.r*.95,line*1.15),vec2(.18+.4*foam,gold),uNightK);
          return vec4(rg,0.,1.)*a;
        }
        void main(){
          vec2 P=vec2((v.x-.5)*uAsp,v.y); vec4 sum=vec4(0.);
          for(int i=2;i>=0;i--){ vec4 w=uWave[i]; if(w.y<=.12) continue; vec4 c=wave(P,w,float(i)); sum=c+sum*(1.-c.a); }
          if(sum.a<=.002) discard;
          gl_FragColor=sum;
        }`}));U.frustumCulled=!1,U.renderOrder=t.art.surf,U.visible=!1;function s({timeline:r},c,o){let{from:l,to:u,hit:h,height:p,side:g,keep:v=0,x:d=0}=c,f=r.filter($=>$.track===c.track).indexOf(c)%3,y=oe(l,h,o),m=oe(h+.1,Math.min(u,h+.46),o)*(1-v),x=y*(1-m)*(1-oe(u-(v?.42:.01),u,o)),w=y*(1-.85*oe(h+.2,h+.55,o)),M=(2.03+p*x)/13.43;i.value[f].set(d+g*(.05-.16*(1-y)+.03*m),x>.001?M:0,g,w),U.visible=i.value.some($=>$.y>.12)}function a(){U.visible=!1,i.value.forEach(r=>r.set(0,0,1,0))}return{sheet:U,rise:s,ebb:a,uWave:i}}var Ju="./a/ink-LG7H5XPC.jpg";var Yu="./a/silk-GMH4LQA4.png";var Wu="./a/far-P2DLLNPR.jpg";var Qu="./a/cliff-l-F66MRJQ7.jpg";var ju="./a/cliff-r-YL2BQPYU.jpg";var Xu="./a/rock-JJJZH64B.jpg";Qe();Mt();var Bu=`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif

 uniform vec2 uHit; uniform float uNight,uDawn,uRift;
 float nightAt(vec2 v,float aspect){
   vec2 d=(v-uHit)*vec2(aspect,1.);
   float n=texture2D(uInk,v*vec2(.5,1.)*.9).r*.5+texture2D(uInk,v*vec2(1.,2.)*1.7).g*.22;
   float r=length(d)+n*.42-.30;
   float k=sst(-.055,.055,uNight*1.95-.40-r);
   if(uDawn>0.) k=sst(-.10,.10,r-(uDawn*1.9-.25));
   if(uRift>0.){
     float tilt=.28*(v.y-.49), torn=sst(.0,.13,uRift), late=(1.-v.y)*.10*(1.-sst(.0,.30,uRift));
     float wide=max(0.,uRift-late), rag=(texture2D(uInk,vec2(.18,v.y*.77)).g-.5)*.09*torn;
     k*=sst(-.009,.009,abs(v.x-.48-tilt-rag)-wide*(.88+v.y*.37+.18*rag));
   }
   return k;
 }
`;var eh=[768,1568],mn=Math.PI/180,th={neck:[0,0],hand:[0,0],bone:[0,0]},$n=(n,e,t)=>Math.min(t,Math.max(e,n)),Er=n=>(n=$n(n,0,1))*n*(3-2*n),Ci=([n,e])=>[n-eh[0],eh[1]-e],Di=([n,e],[t,i],U)=>{let s=Math.cos(U),a=Math.sin(U);return[t+(n-t)*s-(e-i)*a,i+(n-t)*a+(e-i)*s]},In=(n,e)=>Math.atan2(e[1]-n[1],e[0]-n[0]),ls=(n,e)=>Math.hypot(e[0]-n[0],e[1]-n[1]),us=n=>Math.atan2(Math.sin(n),Math.cos(n)),o2=140,c2=72;function nh(n,e,t){let i=e*mn;return n*Math.cos(i)-Math.sin(i)*c2*t*Math.max(0,1-(n/o2)**2)}function ih(n,[e,t]){let i=(n-e)*mn,U=Math.cos(e*mn),s=Math.sin(e*mn),a=Math.cos(i),r=Math.sin(i)*t;return[a*U-r*s,a*s+r*U]}function Uh(n){var c;let e={};for(let[o,l]of Object.entries(n.bodies)){let u=Ci(l.hip),h=Ci(l.neck);e[o]={...l,hip:u,neck:h,armR:Ci(l.armR),armL:Ci(l.armL),lean:(In(u,h)-Math.PI/2)/mn,tall:h[1]-u[1]}}let t={};for(let[o,l]of Object.entries(n.arms)){let[u,h,p,g]=[l.at,l.elbow,l.wrist,l.grip].map(Ci),v=Math.sign(us(In(u,h)-In(u,g)))||1;t[o]={parts:l.parts,right:(c=l.parts[2])==null?void 0:c.startsWith("handR"),held:l.held*mn,at:u,elbow:h,wrist:p,grip:g,bend:v,a:ls(u,h),b:ls(h,g),fore:In(h,g)}}let i=["L","R"].map(o=>({part:"leg"+o,foot:Ci(n.foot[o]),knee:Ci(n.foot["knee"+o])})),U={neck:[0,0],tip:[0,0],root:[0,0],grip:[0,0],shoulder:[0,0],elbow:[0,0]};function s(o,l,u,h){let p=In(o,l),g=In(u,h),v=ls(u,h)/ls(o,l),d=$n(1/Math.sqrt(v),.86,1.12),f=Math.cos(p),y=Math.sin(p),m=Math.cos(g),x=Math.sin(g);return(w,M)=>{let $=((w-o[0])*f+(M-o[1])*y)*v,_=(-(w-o[0])*y+(M-o[1])*f)*d;return[u[0]+$*m-_*x,u[1]+$*x+_*m]}}function a(o,l,u,h,p,g,v=th.bone){let{parts:d,at:f,elbow:y,grip:m,bend:x,fore:w}=l,M=l.a+v[0],$=l.b+v[1],_=Math.max(ls(u,h),Math.abs(M-$)+4),I=Math.max(1,_/((M+$)*.992));M*=I,$*=I;let R=In(u,h),b=Math.acos($n((M*M+_*_-$*$)/(2*M*_),-1,1)),N=M*Math.cos(b),A=M*Math.sin(b)*x*g,T=[u[0]+N*Math.cos(R)-A*Math.sin(R),u[1]+N*Math.sin(R)+A*Math.cos(R)],O=s(y,m,T,h);if(d[2]){let H=us(In(T,h)-w),P=p===null?0:$n(us(p-l.held-H),-.75,.75)*.55;p!==null&&l.right&&(U.fist=P),o(d[2],(k,G)=>Di(Di([k+h[0]-m[0],G+h[1]-m[1]],h,H),h,P))}return d[1]&&o(d[1],O),o(d[0],s(f,y,u,T)),T}function r(o,l,u,h,p,g=th){var le;let v=e[o.body],d=e[(le=o.legs)!=null?le:o.body],[f,y]=o.at,m=[o.hip[0]+f,o.hip[1]+y],x=(o.lean-v.lean)*mn,[w,M]=o.twist,$=(Q,se)=>{let z=(se-v.hip[1])/v.tall,Ie=Er(z+20/v.tall),fe=$n(z,0,1),ye=(v.neck[0]-v.hip[0])*fe,ge=ye+nh(Q-v.hip[0]-ye,w+(M-w)*fe,1-fe**4),[Je,Ee]=Di([ge,se-v.hip[1]],[0,0],x*(.12+.88*Ie));return[Je+m[0]+g.neck[0]*fe,Ee+m[1]+g.neck[1]*fe]},_=$(...v.armR),I=$(...v.armL),R=ih(o.hand[0],o.plane),b=[0,1].map(Q=>_[Q]+R[Q]*o.hand[1]+g.hand[Q]),N=ih(o.sword,o.plane),A=Math.hypot(...N),T=Math.atan2(N[1],N[0]),O=Math.max(.2,A)*o.len;U.grip=b,U.tip=[b[0]+Math.cos(T)*p.tip*O,b[1]+Math.sin(T)*p.tip*O],U.root=[b[0]+Math.cos(T)*p.edge*O,b[1]+Math.sin(T)*p.edge*O],Object.assign(U,{way:T,shoulder:_,hip:m});let H=()=>{let Q=Math.cos(T),se=Math.sin(T);h(null,(z,Ie)=>[b[0]+z*O*Q-Ie*se,b[1]+z*O*se+Ie*Q])},P=()=>U.elbow=a(h,t[o.arm],_,b,T,o.flex,g.bone),k=()=>{let Q=o.hold?[b[0]-Math.cos(T)*p.butt*O,b[1]-Math.sin(T)*p.butt*O]:[I[0]+Math.cos(o.off[0]*mn)*o.off[1],I[1]+Math.sin(o.off[0]*mn)*o.off[1]];a(h,t[o.rest],I,Q,o.hold?T:null,1)};o.over||H(),o.rest&&k(),o.over||P();let{kneel:G}=d;G||i.forEach((Q,se)=>{let z=[Q.foot[0]+o.feet[se*2]+f,Q.foot[1]+o.feet[se*2+1]+y],Ie=[m[0]+(se?46:-46)*Math.cos(w*mn),m[1]-60],fe=In(Q.foot,Q.knee),ye=In(z,Ie),ge=$n(us(ye-fe)*.92,-.8,.8)+o.toe[se]*mn;h(Q.part,(Je,Ee)=>{let S=Er((Ee-30)/170),[E,C]=Di([z[0]+Je-Q.foot[0],z[1]+Ee-Q.foot[1]],z,ge*S+o.toe[se]*mn*(1-S)),ne=Er((Ee-185)/120);return[E+(Ie[0]-E)*ne*.72,C-ne*26]})});let{hip:q}=d,V=f+(o.feet[0]+o.feet[2])/2,K=y+Math.min(o.feet[1],o.feet[3])*.8,Z=m[1]-y-q[1],W=x*.16;h("skirt"+d.tag,(Q,se)=>{let z=$n((q[1]-se)/(q[1]-150),0,1.12),Ie=z**1.35,fe=(Q-q[0])/420,ye=$n(Math.abs(fe),0,1),[ge,Je]=Di([nh(Q-q[0],w*$n(1-Ie,0,1),1),se-q[1]],[0,0],W*(1-Ie)),Ee=G?1:1-$n(Z/900,-.2,.2)*Ie,S=Ie*(.35+.65*ye),E=Math.sin(u*2.3-Q*.011+z*2)*9*Ie*ye+Math.sin(u*3.7-Q*.021+se*.01)*4*Ie*ye,C=o.feet[fe>0?2:0]-(o.feet[0]+o.feet[2])/2,ne=ge*Ee+m[0]+(V+q[0]-m[0])*Ie*(G?0:.75)+C*Ie*ye*.9+l.x*S,te=Je+m[1]+((K-y)*Ie-Z*Ie*(G?1:.86))+l.y*S*(.4+.6*ye)+E;return G||(te=Math.max(te,K+8+60*z*0)),[ne,te]});let ee=$(...v.neck);U.neck=ee;let ae=o.head*mn;h("head"+v.tag,(Q,se)=>{let z=$n((v.neck[0]-50-Q)/160,0,1),[Ie,fe]=Di([Q-v.neck[0],se-v.neck[1]],[0,0],ae);return[ee[0]+Ie-l.x*z*.1,ee[1]+fe+Math.sin(u*5-Q*.03)*7*z-l.y*z*.1]});let J=t[o.arm],Ue=$n(us(In(_,b)-In(J.at,J.grip)),-.9,.9)*.22;return h("torso"+v.tag,(Q,se)=>{let z=Math.hypot(Q-v.armR[0]-20,se-v.armR[1]+10),Ie=Er(1-z/120),[fe,ye]=$(Q,se);return Ie>0?Di([fe,ye],[_[0]-60,_[1]-20],Ue*Ie):[fe,ye]}),o.over&&(H(),P()),U}return{solve:r,out:U,bodies:e,arms:t}}var Sr=1500,hs=2.52/1400,l2=22,sh=`attribute vec2 aux; varying vec2 v; varying vec2 k; varying vec2 w; invariant gl_Position;
void main(){ v=uv; k=aux; w=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position.z-=aux.y*.0004*gl_Position.w; }`,rh="varying vec2 v,k,w; uniform sampler2D t,uItem; vec3 pick(){ return k.x<.5?texture2D(t,v).rgb:texture2D(uItem,v).rgb; }";function ah({map:n,item:e,atlas:t,thing:i,tex:U,art:s,u:a}){var P,k;let r=Uh(t),c=new Float32Array(Sr*3),o=new Float32Array(Sr*2),l=new Float32Array(Sr*2),u=new Uint16Array(Sr*6),h=new pt,p=(G,q)=>new yt(G,q).setUsage(Li);h.setAttribute("position",p(c,3)),h.setAttribute("uv",p(o,2)),h.setAttribute("aux",p(l,2)),h.setIndex(p(u,1));let g={t:{value:n},uItem:{value:e},uInk:{value:U.ink},uLine:{value:2},uGlow:{value:1},uRes:a.uRes,uHit:a.uHit,uNight:a.uNight,uDawn:a.uDawn,uRift:a.uRift},v={side:et,transparent:!0,blending:bt,blendSrc:xt,blendDst:ot,blendSrcAlpha:_t,blendDstAlpha:ot,uniforms:g,vertexShader:sh},d=new Me(h,new we({...v,depthFunc:Oo,fragmentShader:rh+`uniform float uLine; void main(){ vec3 c=pick(); float a=c.b; if(a<.02) discard; vec3 q=c/max(a,.02);
        gl_FragColor=vec4(q.r,q.g*uLine,0.,1.)*a; }`})),f=new Me(h,new we({side:et,transparent:!0,depthWrite:!1,depthFunc:wU,blending:bt,blendSrc:_t,blendDst:xt,blendSrcAlpha:xt,blendDstAlpha:xt,uniforms:g,vertexShader:sh,fragmentShader:Ke+Bu+rh+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
uniform float uGlow,uLine; uniform vec2 uRes;
        void main(){ if(uNight<=0.) discard; vec3 c=pick(); float a=c.b; if(a<.02) discard; vec3 q=c/max(a,.02);
          float n=ink(v*vec2(3.1,2.2)).b, m=ink(w*.23).g;
          float line=sst(.22,.75,q.g*uLine);
          // \u5E03\u53D7\u5149\u6577\u8584\u91D1\uFF0C\u7532\u7247\u53EA\u5728\u68F1\u4E0A\u70B9\u91D1\uFF0C\u5251\u8EAB\u6700\u4EAE
          float cloth=sst(.62,.08,q.r)*(.30+.16*n)*(.72+.5*m);
          float steel=k.x>.5?.55+.5*sst(.5,.1,q.r):0.;
          float g=max(max(cloth,line*(.62+.34*n)),steel)*uGlow;
          gl_FragColor=vec4(0.,0.,0.,a*g*nightAt(gl_FragCoord.xy/uRes,uRes.x/uRes.y)); }`}));d.renderOrder=s.man,f.renderOrder=s.man+s.gildOffset,d.frustumCulled=f.frustumCulled=!1,d.add(f);let y=0,m=0,x=0;function w(G,q,[V,K],Z,W){let[ee,ae,J,Ue]=G,le=y;x++;for(let Q=0;Q<=K;Q++)for(let se=0;se<=V;se++){let z=se/V,Ie=Q/K,[fe,ye]=Z(ee+(J-ee)*z,ae+(Ue-ae)*Ie);c[y*3]=fe*hs,c[y*3+1]=(ye+l2)*hs,c[y*3+2]=0,o[y*2]=q[0]+(q[2]-q[0])*z,o[y*2+1]=1-(q[1]+(q[3]-q[1])*Ie),l[y*2]=W,l[y*2+1]=x,y++}for(let Q=0;Q<K;Q++)for(let se=0;se<V;se++){let z=le+Q*(V+1)+se,Ie=z+V+1;u[m++]=z,u[m++]=Ie,u[m++]=z+1,u[m++]=z+1,u[m++]=Ie,u[m++]=Ie+1}}let[M,$]=i.size,[_,I]=i.grip,R=[-_,I,M-_,I-$],b={tip:M-_-8,edge:(P=i.edge)!=null?P:96,butt:(k=i.butt)!=null?k:44},N={};for(let[G,q]of Object.entries(t.parts)){let[V,K,Z,W]=q.box;N[G]=[V-768,1568-K,Z-768,1568-W]}let A=(G,q)=>{if(G===null)return w(R,[0,0,1,1],[6,1],q,1);let V=t.parts[G];w(N[G],V.uv,V.grid,q,0)};function T(G,q,V,K){y=m=x=0;let Z=r.solve(G,q,V,A,b,K);return O(m),Z}function O(G){for(let q of Object.values(h.attributes))q.needsUpdate=!0;h.index.needsUpdate=!0,h.setDrawRange(0,G)}return{man:d,uniforms:g,shape:T,show:O,joints:(G,q,V,K)=>r.solve(G,q,V,()=>{},b,K),arms:r.arms,geometry:h,pos:c,uv:o,aux:l,index:u,count:()=>[y,m]}}var u2={at:2,hip:2,lean:1,twist:2,head:1,hand:2,sword:1,len:1,plane:2,off:2,feet:4,toe:2,flex:1,veil:1,glow:1,size:1},h2=["body","arm","rest","hold","over","face"],Yo={line:n=>n,in:n=>n*n*n,out:n=>1-(1-n)**3,soft:n=>n*n*(3-2*n),snap:n=>1-(1-n)**5,back:n=>1+2.4*(n-1)**3+1.4*(n-1)**2},f2={lean:"chest",hand:"arm",plane:"arm",off:"arm",flex:"arm",sword:"sword",len:"sword",head:"head"},d2={hip:[0,.85],chest:[.03,.92],arm:[.06,.97],sword:[.11,1],head:[0,1]},p2={hip:[0,.9],chest:[.03,.95],arm:[.06,1],sword:[.09,1],head:[0,1]},ch=(n,[e,t])=>Math.min(1,Math.max(0,(n-e)/(t-e)));function m2(n,e){return Object.fromEntries(Object.entries(n==="snap"?p2:d2).map(([i,U])=>[i,Yo[i==="head"?"soft":n](ch(e,U))]))}var Ko=(n,e)=>n+Math.round((e-n)/360)*360;function g2(n,e){let t=r=>Ko(r.sword-r.hand[0],0),i=t(e)-t(n),[U,s]=[-360,0,360].map(r=>{let c=Ko(n.hand[0],e.hand[0])+r;return[c,e.sword-(e.hand[0]-c)-i]}).sort((r,c)=>a(r)-a(c))[0];function a([r,c]){return Math.abs(e.sword-c)+Math.abs(e.hand[0]-r)/2}n.hand[0]=U,n.sword=s}var Tr=n=>Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Array.isArray(t)?t.slice():t]));function Jo(n){let{feet:e,toe:t}=n;return Object.assign(Tr(n),{at:[-n.at[0],n.at[1]],hip:[-n.hip[0],n.hip[1]],lean:-n.lean,twist:[-n.twist[0],-n.twist[1]],head:-n.head,hand:[180-n.hand[0],n.hand[1]],sword:180-n.sword,plane:[-n.plane[0],n.plane[1]],off:[180-n.off[0],n.off[1]],feet:[-e[2],e[3],-e[0],e[1]],toe:[-t[1],-t[0]],flex:Math.cos((180-n.hand[0]-195)*Math.PI/180)>.5?-1:1,face:-n.face})}function v2(n){var i;let e={},{base:t}=n;for(let[U,s]of Object.entries(n)){if(U==="base")continue;let a=t,r=s.keys.map(o=>a={...a,e:"soft",...o}),c=typeof((i=s.trail)==null?void 0:i[0])=="number"?[s.trail]:s.trail;e[U]={...s,trail:c,keys:r},r.forEach((o,l,u)=>o.prev=l&&u[l-1].face!==o.face?Jo(u[l-1]):u[l-1])}return{base:{...t},acts:e}}var y2=.16,Co=[46,-60],Do=[-210,217];function x2(n,e,t,i,U){let s=(l,u)=>[l.at[0]+l.hip[0]+(u?Co[0]:-Co[0]),l.at[1]+l.hip[1]+Co[1]],a=(l,u)=>l.at[0]+l.feet[u*2]+Do[u],r=[0,1].map(l=>a(t,l)-a(e,l)),c=Math.abs(r[0])>=Math.abs(r[1])?0:1,o=Math.abs(r[1-c])>6;r.forEach((l,u)=>{let h=Yo.soft(ch(i,U<y2?u===c?[0,.9]:[.1,1]:o?u===c?[.06,.58]:[.46,1]:[.08,.94]));if(Math.abs(l)<1)return void(n.feet[u*2]=a(e,u)+l*h-n.at[0]-Do[u]);let p=s(e,u),g=s(t,u),v=s(n,u),d=[[a(e,u)-p[0],-p[1]],[a(t,u)-g[0],-g[1]]],[f,y]=d.map(([A,T])=>Math.atan2(A,-T)),[m,x]=d.map(A=>Math.hypot(...A)),w=f+(y-f)*h,M=Math.sin(Math.PI*h)*Math.min(44,Math.abs(l)*.32),$=m+(x-m)*h-M,_=[0,1].map(A=>(p[A]-v[A])*(1-h)+(g[A]-v[A])*h),I=Math.min(1,Math.abs(l)/120),R=a(e,u)+l*h,b=R+(v[0]+_[0]+Math.sin(w)*$-R)*I,N=M+(v[1]+_[1]-Math.cos(w)*$-M)*I;n.feet[u*2]=b-n.at[0]-Do[u],n.feet[u*2+1]=h>0&&h<1?Math.max(M*.5,N):0,n.toe[u]+=Math.sin(Math.PI*h)*Math.min(12,Math.abs(l)*.1)*(u?1:-1)})}var oh=({at:n,feet:e})=>!n[1]&&!e[1]&&!e[3];function lh(n,e=[]){let{base:t,acts:i}=v2(n),U=Tr({...t,body:t.body}),s=Tr(U),a=null,r=0,c=1,o=null,l=0;function u(v,{lead:d,then:f,coil:y=0}={}){let m=i[v];if(!m)throw Error("\u52A8\u4F5C\u8868\u91CC\u6CA1\u6709 "+v);if(l&&a===m&&!y)return void(l=0);a=m,g.name=v,r=0,o=f,l=y,c=d===void 0?1:m.beat/Math.max(.017,d);let[x]=m.keys;s=U.face===x.face?Tr(U):Jo(U),g2(s,x),s.off[0]=Ko(s.off[0],x.off[0])}function h(){var b,N;let{keys:v}=a,d=v.findIndex(A=>A.t>=r);d<0&&(d=v.length-1);let f=v[d],y=d?f.prev:s,m=d?v[d-1].t:0,x=f.t>m?Math.min(1,(r-m)/(f.t-m)):1,w=Yo[f.e](x),M=m2(f.e,x);for(let[A,T]of Object.entries(u2)){let O=M[(b=f2[A])!=null?b:"hip"];if(T===1)U[A]=y[A]+(f[A]-y[A])*O;else for(let H=0;H<T;H++)U[A][H]=y[A][H]+(f[A][H]-y[A][H])*(A==="twist"&&H?M.chest:O)}oh(y)&&oh(f)&&x2(U,y,f,x,(f.t-m)/(l?a.keys[0].t/l:r<a.beat?c:1));let $=e.includes(f.body),_=(N=y.legs)!=null?N:y.body,I=(A,T,O)=>e.includes(A)===$?.5:$?T:O,R=($||e.includes(y.body)?w:M.arm)>=I(y.body,.3,.68)?f:y;for(let A of h2)U[A]=R[A];U.legs=w>=I(_,.85,.22)?f.body:_}function p(v){if(a){if(l){let[d]=a.keys;return r=Math.min(d.t,r+v*d.t/l),h()}r+=v*(a.beat&&r<a.beat?c:1),h(),r>=a.keys[a.keys.length-1].t&&(o!=null?o:a.then)&&u(o!=null?o:a.then)}}let g={name:null,now:U,play:u,step:p,has:v=>!!i[v],flip:()=>Object.assign(U,Jo(U)),get time(){return r},get edge(){var d,f;let v=l?null:(d=a==null?void 0:a.trail)==null?void 0:d.find(([y,m])=>r>=y&&r<=m);return v?(f=v[2])!=null?f:1:0}};return g}Qe();Mt();var fs=56,M2=.12,w2=8;function uh(n,e,t){let i=new Float32Array(fs*6),U=new Float32Array(fs*8),s=new pt;s.setAttribute("position",new yt(i,3).setUsage(Li)),s.setAttribute("aux",new yt(U,4).setUsage(Li));let a=[];for(let h=0;h<fs-1;h++)a.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2);s.setIndex(a);let r=new Me(s,new we({...mt,side:et,depthTest:!1,uniforms:{uInk:{value:n.ink},uNight:t},vertexShader:"attribute vec4 aux; varying vec4 v; void main(){ v=aux; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec4 v; uniform float uNight; void main(){ float x=v.x, age=v.y, s=v.w;
        // \u8D77\u7B14\u5C16\uFF0C\u8D8A\u8FD1\u5251\u8D8A\u5BBD\uFF1B\u8FC7\u540E\u4ECE\u5251\u6839\u90A3\u8FB9\u5148\u5E72
        float w=mix(.94,.10,sst(0.,1.,s*s*.55+age*.75))*sst(1.02,.90,s);
        float hair=ink(vec2(s*.21+.1,x*1.3)).b*.55+ink(vec2(s*.34+.4,x*3.1)).g*.45;
        float dry=.26+.50*sst(.10,.95,x/max(w,.02))+.16*s+.55*age;
        float wet=sst(dry-.10,dry+.10,hair+.30*(1.-x));
        float body=sst(0.,.02,x)*sst(w,w*.86,x)*wet;
        float core=sst(.10,.015,abs(x-.035))*sst(1.,.55,s)*(1.-sst(.1,.6,age));
        float a=(body*(1.-.45*x)+core*.9)*(1.-sst(.55,1.,age))*v.z;
        // \u591C\u91CC\u91D1\u5728\u6697\u7EB8\u4E0A\u672C\u6765\u5C31\u4EAE\uFF0C\u538B\u4E00\u70B9\u624D\u4E0D\u53D1\u767D\uFF1B\u767D\u5929\u5728\u7EE2\u4E0A\u8981\u6577\u591F
        gl_FragColor=vec4(0.,a*mix(.86,.45,uNight),0.,a*mix(1.35,.74+.36*core,uNight)); }`}));r.renderOrder=e.arc,r.frustumCulled=!1,r.visible=!1;let c=[];function o(h,p,g){let v=c[1];v&&Math.hypot(h[0]-v.tip[0],h[1]-v.tip[1])<M2&&c.shift(),c.unshift({tip:h,root:p,gain:g,age:0}),c.length>fs&&(c.length=fs)}function l(h,p){for(let d of c)d.age+=h/p;for(;c.length&&c[c.length-1].age>=1;)c.pop();if(r.visible=c.length>1,!r.visible)return;let g=0,v=c.map((d,f)=>g+=f?Math.hypot(d.tip[0]-c[f-1].tip[0],d.tip[1]-c[f-1].tip[1]):0);for(let d=0;d<c.length;d++){let f=c[d],y=d*6,m=d*8;i[y]=f.tip[0],i[y+1]=f.tip[1],i[y+3]=f.root[0],i[y+4]=f.root[1],U[m]=0,U[m+4]=1,U[m+1]=U[m+5]=f.age,U[m+2]=U[m+6]=f.gain,U[m+3]=U[m+7]=v[d]/Math.max(g,.5)}for(let d=0;d<w2;d++)for(let f of[0,1,3,4]){let y=i[f];for(let m=6+f;m<(c.length-1)*6;m+=6){let x=i[m];i[m]=(y+2*x+i[m+6])/4,y=x}}s.attributes.position.needsUpdate=s.attributes.aux.needsUpdate=!0,s.setDrawRange(0,(c.length-1)*6)}function u(){c.length=0,r.visible=!1}return{mesh:r,add:o,update:l,clear:u,path:c}}var hh=n=>JSON.parse(JSON.stringify(n)),R2=1/960,I2=.16;function fh({g:n,maps:e,tex:t,art:i,u:U,weapon:s,acts:a,atlas:r,thing:c}){let o=ah({map:e.fig,item:e.item,atlas:r,thing:c,tex:t,art:i,u:U}),{man:l}=o,u=uh(t,i,U.uNight),h=Object.keys(r.bodies).filter(k=>r.bodies[k].kneel),p=lh(a,h);n.add(l,u.mesh),l.position.set(.35,-4.4,11),u.mesh.position.z=11;let g={x:0,y:0,vx:0,vy:0},v={neck:[0,0],hand:[0,0],bone:[0,0]},d=hh(v),f=0,y=null,m=0,x=null,w=0,M=1,$=([k,G])=>[l.position.x+k*hs*l.scale.x,l.position.y+(G+22)*hs*l.scale.y];function _(k){k!==M&&p.flip(),M=k}function I(){let k=M*p.now.face;k*l.scale.x<0&&(g.x*=-1,g.vx*=-1,x=null),l.scale.set(k*p.now.size,p.now.size,1)}function R(k){let{at:G,hip:q,feet:V}=p.now,K=G[0]+q[0]+(V[0]+V[2])*.2,Z=G[1]+q[1];if(x&&k>0){let W=Math.max(-90,Math.min(90,K-x[0])),ee=Math.max(-70,Math.min(70,Z-x[1]));g.vx-=W*9,g.vy-=ee*6,g.vx+=(-g.x*120-g.vx*9)*k,g.vy+=(-g.y*150-g.vy*11)*k,g.x=Math.max(-190,Math.min(190,g.x+g.vx*k)),g.y=Math.max(-90,Math.min(150,g.y+g.vy*k))}x=[K,Z]}function b(k){f=Math.max(0,f-k/I2);let G=f*f*(3-2*f);for(let q in v)d[q].forEach((V,K)=>d[q][K]=v[q][K]*G)}function N(k){let G={body:p.now.body,arm:p.now.arm,face:p.now.face};p.step(k),b(k);let{now:q}=p;if(G.face!==q.face)return f=0,void b(0);if(G.body===q.body&&G.arm===q.arm)return;let V=J=>hh(o.joints(J,g,m,d)),K=V({...q,...G}),Z=V(q),[W,ee]=[o.arms[G.arm],o.arms[q.arm]];f=1;for(let J of[0,1]){v.neck[J]=d.neck[J]+K.neck[J]-Z.neck[J];let[Ue,le]=J?[ee.b,W.b]:[ee.a,W.a];v.bone[J]=Math.min(Ue*.1,d.bone[J]+le-Ue)}b(0);let ae=V(q);for(let J of[0,1])v.hand[J]=d.hand[J]+K.grip[J]-ae.grip[J];b(0)}function A(){I(),o.uniforms.uGlow.value=p.now.glow,y=o.shape(p.now,g,m,d)}function T(k){let G=k;for(;G>1e-6;){let q=p.edge?Math.min(R2,G):G;G-=q,m+=q,N(q),R(q),p.edge&&!w&&u.clear(),w=p.edge,p.edge&&(I(),y=o.joints(p.now,g,m,d),u.add($(y.tip),$(y.root),p.edge)),u.update(q,.2)}A()}function O(){u.clear(),Object.assign(g,{x:0,y:0,vx:0,vy:0}),x=null,p.play("ready"),p.step(9),f=0,b(0),A()}O();function H(){let{pos:k,uv:G,aux:q,index:V,count:K}=o,[Z,W]=K();return{pos:k.slice(0,Z*3),uv:G.slice(0,Z*2),aux:q.slice(0,Z*2),index:V.slice(0,W),path:u.path.map(ee=>({...ee}))}}function P(k){for(let G of["pos","uv","aux","index"])o[G].set(k[G]);o.show(k.index.length),u.path.splice(0,99,...k.path),u.update(0,1)}return{names:{bodies:Object.keys(r.bodies),arms:Object.keys(r.arms)},take:H,put:P,man:l,figure:o,trail:u,film:p,carry:d,face:_,tick:T,act:p.play,rest:O,get facing(){return Math.sign(l.scale.x)},tip:k=>k.set(...$(y.tip),l.position.z+.2),grip:k=>k.set(...$(y.grip),l.position.z+.2),neck:k=>k.set(...$(y.neck),l.position.z)}}Qe();Mt();var dh="varying vec2 v; varying vec2 q; uniform vec4 uCrop; uniform float uTime,uSway; void main(){ q=uv; v=uCrop.xy+uv*uCrop.zw; vec3 p=position; p.x+=uSway*sin(uTime*1.3+position.y*3.)*uv.y*uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",$2=(n,e,t,i,U,s)=>{let a=new Me(s!=null?s:new Jt(t,i).translate(0,i/2,0),new we({side:et,transparent:!0,depthWrite:!1,depthTest:!!U.solid,blending:bt,blendSrc:_t,blendDst:xt,blendSrcAlpha:xt,blendDstAlpha:xt,uniforms:{t:{value:n},uInk:{value:e.ink},uCrop:{value:new De(...U.crop||[0,0,1,1])},uTime:U.time||{value:0},uSway:{value:0},uG:{value:U.gold},uNightK:U.night,uMist:{value:U.mist||0}},vertexShader:dh,fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v,q; uniform sampler2D t; uniform float uG,uMist,uNightK; void main(){ if(uNightK<=0.) discard; vec3 c=texture2D(t,v).rgb; float n=ink(q*1.7).b; float a=c.b*sst(uMist*.6,uMist*1.6+.01,q.y); gl_FragColor=vec4(0.,0.,0.,a*uG*min(1.,uNightK*3.)*sst(.85,.15,c.r/max(c.b,.05))*(.55+.6*n)); }`}));return a.renderOrder=U.ro+U.gildOffset,a.frustumCulled=!1,a};function Fr(n,e,t,i,U,s,a,r={}){var o,l;let c=new Me(new Jt(t,i).translate(0,i/2,0),new we({side:et,transparent:!0,depthWrite:!1,depthTest:!!r.solid,blending:bt,blendSrc:xt,blendDst:ot,blendSrcAlpha:_t,blendDstAlpha:ot,uniforms:{t:{value:n},uInk:{value:e.ink},uCrop:{value:new De(...r.crop||[0,0,1,1])},uK:{value:(o=r.k)!=null?o:1},uL:{value:(l=r.line)!=null?l:1},uTime:r.time||{value:0},uSway:{value:r.sway||0},uMist:{value:r.mist||0},uG:{value:r.gold||0}},vertexShader:dh,fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v,q; uniform sampler2D t; uniform float uK,uL,uMist,uTime,uG; void main(){ vec3 c=texture2D(t,v).rgb; float a=c.b;
      if(uMist>0.){ float n=ink(q*vec2(.5,.3)+vec2(uTime*.004,.2)).r; a*=sst(uMist*(.2+n*1.1)-.12,uMist*(.2+n*1.1)+.22,q.y); }
      gl_FragColor=vec4(c.r*uK, c.g*uL, 0., 1.)*vec4(vec3(a/max(c.b,.02)),a); }`}));return r.gold&&c.add($2(n,e,t,i,r,r.shareGeometry?c.geometry:null)),c.position.set(U,s,a),c.frustumCulled=!1,c.renderOrder=r.ro,c.matrixAutoUpdate=!0,c}function ph(n,e,t,i){let{art:U}=t,s=new Kt,a=t.uTime,r=t.uNightK;s.add(Fr(n.far,e,14.5,4.6,0,-8.2,-10,{ro:U.far,gildOffset:U.gildOffset,k:.95,line:.9,mist:.35,gold:.13,time:a,night:r}),Fr(n.cliffR,e,5.2,6.3,3.35,-10,-4,{ro:U.cliffR,gildOffset:U.gildOffset,k:.95,line:1.2,mist:.4,gold:.16,time:a,night:r}),Fr(n.cliffL,e,2.25,6.85,-3.05,-8.1,4,{ro:U.cliffL,solid:!0,gildOffset:U.gildOffset,k:1.05,line:1.4,mist:.3,gold:.2,time:a,night:r}),Fr(n.rock,e,7.6,1.92,.1,-5.8,11,{ro:U.rock,gildOffset:U.gildOffset,k:1,line:1.3,gold:.22,night:r}));let[c,o,l,u]=s.children,h=(g,v=0)=>{let d=Math.max(0,g-.462)*.3443,f=v*.6887;c.position.x=40*f,l.position.x=-3.05-26*d+26*f,o.position.x=3.35+34*d+34*f,u.position.x=.1+19*f,c.scale.x=Math.max(1,g/.48),u.scale.x=Math.max(1,g/.555)},p=i(s);return Object.assign(p,{g:s,fit:h})}var Qo={};At(Qo,{hush:()=>z2,names:()=>A2,play:()=>G2,prepare:()=>Wo,sleep:()=>V2,unlock:()=>H2});var mh="./a/amb-MSRUSPBW.mp3";var gh="./a/swim-2PIJUIC6.mp3";var vh="./a/cue-NPODYENQ.mp3";var yh="./a/lunge-6OGBTDO6.mp3";var xh="./a/parry-SZOJK7IN.mp3";var Mh="./a/gold-IRSSX7RK.mp3";var wh="./a/night-3O3Q6RGN.mp3";var Rh="./a/dawn-TOPJ46OC.mp3";var Ih="./a/miss-EWZWVIET.mp3";var Eh={amb:mh,swim:gh,cue:vh,lunge:yh,parry:xh,gold:Mh,night:wh,dawn:Rh,miss:Ih},N2={swim:1.3,cue:1.1,lunge:1.25,parry:1,gold:1.6,night:1.5,dawn:1.9,miss:1.1},A2=Object.keys(Eh),Zn,gt,ps={},ds={},Gn,$h;function Sh(){let n=window.AudioContext||window.webkitAudioContext;return n?new n({latencyHint:"interactive"}):null}async function Wo(){try{Zn=Sh(),(Zn==null?void 0:Zn.state)==="running"&&Zn.suspend()}catch{}await Promise.all(Object.entries(Eh).map(async([n,e])=>{ds[n]=await(await fetch(e)).arrayBuffer(),await Th(n)}))}async function Th(n){let e=gt!=null?gt:Zn;if(!e||!ds[n])return;let t=ds[n];ds[n]=null,ps[n]=await e.decodeAudioData(t),n==="amb"&&Fh()}function Fh(){if(!gt||!Gn||!ps.amb||$h)return;$h=!0;let n=gt.createBufferSource();n.buffer=ps.amb,n.loop=!0,n.connect(Gn),n.start(),Gn.gain.linearRampToValueAtTime(1.6,gt.currentTime+1.5)}function H2(){if(gt){gt.state==="suspended"&&gt.resume();return}gt=Zn!=null?Zn:Sh(),gt&&(Zn=null,gt.resume(),Gn=gt.createGain(),Gn.gain.value=0,Gn.connect(gt.destination),Fh(),Object.keys(ds).forEach(Th))}function G2(n,e=0,t=1,i=1){if(!gt||!ps[n])return;let U=gt.createBufferSource(),s=gt.createGain();U.buffer=ps[n],s.gain.value=(N2[n]||1)*t,U.playbackRate.value=i,U.connect(s),s.connect(gt.destination),U.start(gt.currentTime+e)}function z2(n,e){Gn&&(Gn.gain.cancelScheduledValues(gt.currentTime),Gn.gain.setValueAtTime(Gn.gain.value,gt.currentTime),Gn.gain.linearRampToValueAtTime(n,gt.currentTime+e))}function V2(n){gt&&(n?gt.suspend():gt.resume())}Qe();Mt();function bh(n,e){let t=new Me(Rn,new we({depthTest:!1,depthWrite:!1,uniforms:{uInk:{value:n.ink},uTime:e.uTime,uAsp:e.uAsp,uSun:e.uSun,uStorm:e.uStorm,uBanks:e.uBanks,uNightK:e.uNightK},vertexShader:"varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,.9999,1.); }",fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uTime,uAsp,uStorm,uNightK; uniform vec2 uSun; uniform vec4 uBanks; void main(){
      vec2 p = vec2(v.x*uAsp, v.y); float t = uTime;
      vec2 w = ink(p*.42+vec2(t*.0022,.0)).rg-.5; vec2 w2 = ink(p*.9-vec2(t*.0035,t*.001)).gr-.5;
      // \u6C14\u662F\u7ED5\u7740\u65E5\u8F6E\u65CB\u7684\uFF1A\u628A\u6781\u5750\u6807\u62E7\u6210\u87BA\u7EBF\u518D\u53D6\u58A8\uFF0C\u5F97\u5230\u4E00\u7F15\u7F15\u62D6\u957F\u7684\u7B14\u52BF
      vec2 c = (v-uSun)*vec2(uAsp,1.); float lr = log(length(c)+.05), an = atan(c.y,c.x)/6.28318;
      vec2 sp = vec2(an + lr*.34 - t*.0045, lr*.42 + an*.0);
      float seam = sst(.5,.40,abs(an));                       // \u63A5\u7F1D\u5904\u6362\u53E6\u4E00\u5957\u53D6\u6837
      float s1 = mix(ink(vec2(fract(an+.5)+lr*.34-t*.0045+.5, lr*.42)+w*.05).r, ink(sp+w*.05).r, seam);
      float s2 = mix(ink(vec2((fract(an+.5)+lr*.34-t*.0045+.5)*2., lr*1.7)+w2*.05).g, ink(vec2(sp.x*2.,lr*1.7)+w2*.05).g, seam);
      float a = ink(p*vec2(.50,.66)+w*.16+vec2(t*.0030,-t*.0012)).r;
      float b = ink(p*vec2(1.05,1.5)+w2*.10-vec2(t*.0052,0.)).g;
      float m = a*.42+s1*.42+s2*.22;
      float band = sst(.47,.68,v.y+(a-.5)*.10);
      float d = sst(.34,.98,m+ (uStorm-.5)*.26); float dq = (d-.20)/.055; d += .16*exp(-dq*dq)*sst(.35,.7,b); d = d*band*1.04;
      float r = length((v-uSun)*vec2(uAsp,1.));
      vec2 h = (v-vec2(.56,.755))*vec2(uAsp,1.)/vec2(.155,.115); float nest = exp(-dot(h,h));   // \u76D8\u66F2\u5F53\u4E2D\u6700\u6D53\uFF1A\u58A8\u8D34\u7740\u9F99\uFF0C\u8138\u624D\u4EAE\u5F97\u51FA\u6765
      d = max(d, nest*(.50+.75*(m-.15))*(.72+.5*uStorm));
      float disc = sst(.0775,.0745,r+ (b-.5)*.004);
      float ringInk = exp(-pow(max(r-.075,0.)/.085,1.2))*.42*(.5+.8*b);
      d = max(d, ringInk*band)*(1.-disc);
      vec4 sky = vec4(clamp(d,0.,1.)*.93, sst(.0030,.0,abs(r-.0755))*.55*b, 0., disc*.09);
      if(uBanks.x>0.){
        // \u4E91\u5F00\u89C1\u6708\uFF1A\u6708\u9762\u6709\u6DF1\u6D45\u7684\u6591\uFF0C\u8FB9\u4E0A\u4E00\u5708\u4EAE\uFF0C\u5916\u9762\u6655\u5F00\u4E24\u91CD
        float lit = uBanks.x*uNightK, sea = sst(.36,.66,ink(c*2.1+.42).r*.6+ink(c*5.2+.1).g*.4);
        float limb = sst(.030,.0745,r);
        float face = disc*(.20+.17*limb+.16*sea+.05*(b-.5));
        float ring = exp(-max(r-.075,0.)/.030)*.115+sst(.012,.0,abs(r-.128))*.028;
        sky.a = mix(sky.a, face+ring*(1.-disc), lit);
        sky.r = mix(sky.r, sky.r*.35, lit);
      }
      gl_FragColor = sky;
    }`}));return t.frustumCulled=!1,t.renderOrder=e.art.sky,t}function _h(n,e,t){let i=new Kt;for(let U of t){let s=(a,r,c)=>{let o=new Me(new Jt(U.w,U.h),new we({...a,uniforms:{uInk:{value:n.ink},uTime:e.uTime,uK:{value:U.k},uS:{value:U.seed},uV:{value:U.v}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uTime,uK,uS,uV; void main(){ vec2 p=v*vec2(1.,${(U.h/U.w).toFixed(3)}); vec2 w=ink(p*.6+uS+uTime*.002).rg-.5; float n=ink(p*.8+w*.22+vec2(uTime*uV,uS)).r*.7+ink(p*1.9-w*.1+vec2(uTime*uV*1.7,uS)).g*.32; vec2 vv=v+(w*.42+(ink(p*2.6+uS).gr-.5)*.16)*vec2(1.,1.6); vec2 c=abs(vv-.5)*2.; float e=1.-sst(.15,1.,length(c)); float m=sst(.30,.62,n*.42+e*.62)*sst(0.,.18,e)*sst(1.,.8,abs(v.x-.5)*2.)*sst(1.,.8,abs(v.y-.5)*2.); ${r} }`}));return o.position.set(U.x,U.y,U.z),o.renderOrder=c,o.frustumCulled=!1,o};i.add(s(Zi,"m*=uK; gl_FragColor=vec4(m*.96,m,m,m*.9);",U.ro))}return i}Qe();Mt();br();var P2=n=>{let e=new cn;return e.wrapS=e.wrapT=n,e.minFilter=Gi,e.anisotropy=4,e},En=(n,e)=>new Promise((t,i)=>{let U=new Image;U.onload=async()=>{var s;await((s=U.decode)==null?void 0:s.call(U).catch(i)),n.image&&n.dispose(),n.image=U,n.needsUpdate=!0,t()},U.onerror=()=>i(Error("\u56FE\u6CA1\u4E0B\u5230\uFF1A"+e)),U.src=e});function Oh(n,e,t){let i=new Us({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"});i.outputColorSpace=kn,i.autoClear=!1;let U=(u,h)=>Object.fromEntries(u.map(p=>[p,P2(h)])),s=U(["ink","silk","head","glyph"],es),a=U(["far","cliffL","cliffR","rock","fig","water","item"],dn),r={art:e,text:t,uTime:{value:0},uBurst:{value:new D},uCrack:{value:new D},uHurt:{value:0},uHurtS:{value:.3},uScar:{value:new Array(9).fill(-1)},uRegrow:{value:0},uCore:{value:0},uOpen:{value:1},uLook:{value:new We(0,-.12)},uAsp:{value:.46},uSun:{value:new We(.235,.845)},uBanks:{value:new De},uBlade:{value:new D(.5,.5,0)},uStorm:{value:.5},uNightK:{value:0},uHud:{value:new De(.124,.944,1,.944)}},c=new yi,o=new en(38,.46,1,120),l=new $r(i,s);return{renderer:i,tex:s,maps:a,shared:r,scene:c,cam:o,paint:l,u:l.u}}function qh(n,e,t){let i=new Dn(n,[.2,.7,.45].map((s,a)=>({p:[0,-.02*a,0],d:[-1,.34-.24*a,.1],len:1.45-.22*a,w:.062,wave:.55,bend:[0,.22,0],stiff:1.6,kind:4,seed:s})),e);i.mesh.renderOrder=e.art.scarf,i.mesh.material.depthTest=!1,t.add(i.mesh);let U=new Rt;return{scarf:i,scarfM:U}}Qe();Mt();function _r(n,e,t){let i={value:new De},U={value:0},s={value:0},a={value:0},r=new Me(new Jt(1,1),new we({...mt,depthTest:!1,uniforms:{t:{value:n.glyph},uR:i,uA:U,uRed:s,uGold:a},vertexShader:"varying vec2 v; uniform vec4 uR; void main(){ v=uR.xy+uv*uR.zw; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform sampler2D t; uniform float uA,uRed,uGold; void main(){ if(uA<=0.) discard; float a=texture2D(t,v).a*uA; gl_FragColor=vec4(0.,a*(1.-max(uRed,uGold)*.9),a*uRed*1.4,a*uGold*1.3); }"}));r.renderOrder=t,r.frustumCulled=!1;let c="";return{m:r,uA:U,uRed:s,uGold:a,get text(){return c},forget:()=>c="",set(o,l=.5){if(o===c)return;c=o;let u=e.g[o];if(!u){console.error("\u5B57\u56FE\u7F3A "+o+"\uFF0C\u5148\u8DD1 uv run tools/bake_glyph.py"),i.value.set(0,0,0,0);return}let[h,p,g,v]=u;i.value.set(h/e.w,1-(p+v)/e.h,g/e.w,v/e.h),r.scale.set(l*g/v,l,1)}}}Qe();function Or(){let n=document.createElement("canvas"),e=n.getContext("2d"),t=new vr(n);t.generateMipmaps=!1,t.minFilter=sn,t.colorSpace=rn,t.premultiplyAlpha=!0;let i=new yi,U={value:0},s=new Me(new Jt(2,2),new we({transparent:!0,depthTest:!1,depthWrite:!1,blending:bt,blendSrc:xt,blendDst:ot,uniforms:{t:{value:t},uA:U},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"varying vec2 v; uniform sampler2D t; uniform float uA; void main(){ gl_FragColor=texture2D(t,v)*uA; }"}));s.frustumCulled=!1,i.add(s);let a={scene:i,uA:U,g:e,W:390,H:844,size(r,c,o){a.W=r,a.H=c,n.width=o,n.height=Math.round(o*c/r),t.dispose()},draw(r,{x:c,y:o,k:l}={x:0,y:0,k:1}){let u=n.width/a.W;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,n.width,n.height),e.setTransform(u*l,0,0,u*l,u*c,u*o),r(e,a.W,a.H),t.needsUpdate=!0}};return a}function qr(n,e,t){let i=document.createElement("canvas"),U=i.getContext("2d"),s=new Set,a=(l,u,h,p,g,v=1)=>{let d=e.g[l];if(s.add(l),!d)return 0;let[f,y,m,x]=d,w=p*m/x;return i.width=m,i.height=x,U.globalCompositeOperation="source-over",U.drawImage(n.image,f,y,m,x,0,0,m,x),U.globalCompositeOperation="source-in",U.fillStyle=g,U.fillRect(0,0,m,x),t.globalAlpha=v,t.drawImage(i,u,h,w,p),t.globalAlpha=1,w};return{word:a,row:(l,u,h,p,g,v=1,d=-.12)=>{for(let f of l)u+=f===" "?p*.5:a(f,u,h,p,g,v)+p*d;return u},wide:(l,u,h=-.12)=>l.reduce((p,g)=>p+(g===" "?u*.5:0)+(g===" "?0:1)*u*(e.g[g]||[0,0,0,1])[2]/(e.g[g]||[0,0,0,1])[3]+(g===" "?0:u*h),0),seal:(l,u,h,p,g,v)=>{let d=Math.round(l*13+u*7)%97+3,f=()=>(d=d*16807%2147483647)/2147483647;t.beginPath();let y=[],m=h*.035;for(let x=0;x<7;x++)y.push([l+h*x/7,u+m*f()]);for(let x=0;x<7;x++)y.push([l+h-m*f(),u+p*x/7]);for(let x=0;x<7;x++)y.push([l+h-h*x/7,u+p-m*f()]);for(let x=0;x<7;x++)y.push([l+m*f(),u+p-p*x/7]);y.forEach((x,w)=>w?t.lineTo(...x):t.moveTo(...x)),t.closePath(),g&&(t.fillStyle=g,t.fill()),v&&(t.strokeStyle=v,t.lineWidth=Math.max(1,Math.min(h,p)*.056),t.stroke())},printed:s,has:l=>!!e.g[l]}}function kh(n,e,{beast:t,ranks:i,han:U,groups:s,words:a},{r,step:c,stamped:o,list:l,failure:u,fresh:h,ahead:p},g,v,d){let{word:f,seal:y,row:m,wide:x}=e,w=Math.min(g/390,v/844),M=g*d.x,$=v*(1-d.y),_=g*d.w,I=r.rank!==0,R=I?"#faedcc":"#20180f",b=r.rank>=2?"#edd18a":I?"#fff0bf":"#681d10",N="#9b3223",A=ee=>[...U(ee)].map(ae=>ae+"@50"),T=(ee,ae,J,Ue,le=R,Q=1)=>{Ue*=w,m(ee,ae-(x(ee,Ue)+.12*Ue)/2,$+J*w,Ue,le,Q)},O=(ee,ae,J,Ue,le,Q)=>T([ee+"@50"],ae,J,Ue,le,Q),H=r.name+"@92";if(c>=13){let ee=67*w;y(M,$-13*w,ee,ee,r.rank===3?"#a27a31":r.rank<0?"#62574a":N),f((r.rank<0?"\u6B98":i[r.rank])+"@150",M+2*w,$-17*w,ee*1.1,"#fff2cd"),T([...A(r.score),"\u5206@50"],M+_*.815,10,29,b)}if(c>=14){let ee=e.has(H)?[H]:[...r.name].map(ae=>ae+"@150");T(ee,M+_*.42,5,36),O(r.say,M+_*.5,58,24,R,.94)}let P=_/s;for(let ee=0;ee<s;ee++){let ae=M+(ee+.5)*P,J=l.filter(Q=>Q.g===ee),Ue=Math.min(19*w,P/J.length),le=0;for(let Q of J){let z=l.indexOf(Q)<o&&Q.t,Ie=z==="\u7D76",fe=Ie||z==="\u96AA",ye=Ie?"#d5ac58":fe?N:null,ge=Ie?"#261707":fe?"#fff2d1":R,Je=z?z==="\u5931"||Q.broken?.7:1:.35;if(Q.ult){let Ee=w*28;n.globalAlpha=Je,y(ae-43*w,$+116*w,86*w,Ee,ye,ye?null:R),n.globalAlpha=1;let S=(z==null?void 0:z.length)>1;O(Q.name,ae-(S?20:13)*w,S?120:118,S?20:24,ge,Je),z&&T([z+"@58"],ae+(S?21:26)*w,S?121:117,S?17:25,ge,Je)}else{let Ee=ae+(le++-(J.length-2)*.5)*Ue;n.globalAlpha=Je,y(Ee-Ue*.44,$+89*w,Ue*.88,Ue*.88,ye,ye?null:R),n.globalAlpha=1,z&&T([z+"@58"],Ee,88,Ue/w,ge,Je)}}}if(c>=13&&(T(["\u63A5\u62DB@50"," ",...A(r.guard),"\u5206@50"],M+_*.25,150,22),T([r.feed?"\u7834\u7532@50":"\u9023\u62DB@50"," ",...A(r.bonus),"\u5206@50"],M+_*.75,150,22)),c<15)return null;let[k,G,q]=r.next,V;k==="more"?V=["\u518D\u5F97@50",...A(G),"\u5206@50",...q==="\u6EFF\u767E"?["\u6EFF\u767E@50"]:["\u5165@50",q+"@50","\u54C1@50"]]:k==="clean"?V=["\u4E00\u62DB\u4E0D\u5931 \u4FBF\u5165\u9038\u54C1@50"]:k==="full"?V=["\u7121\u53EF\u5FA9\u52A0@50"]:V=[u+"@50",...G?[" ","\u9084\u5DEE@50",...A(G),"\u62DB@50"]:[]],T(V,g/2,179,25,b);let K=(ee,ae,J,Ue)=>{y(ae-67*w,$+211*w,134*w,36*w,J,J?null:R),O(ee,ae,214,29,Ue)},Z=r.rank===3?"#966c24":N,W=p?a.next:a.again;return r.feed?(K(W,g/2,Z,"#fff1ce"),null):(K(W,g/2-77*w,Z,"#fff1ce"),h?K(a.fresh,g/2+77*w,"#d5ac58","#261707"):K(a.open,g/2+77*w,null,R),T(["\u5C71\u6D77\u7D93\u5716\u9451@50"," ",t.name+"@50","\u300A"+t.source+"\u300B@50"],g/2,257,19,R,.95),O(t.quote,g/2,279,19,R,.91),[g/2+10*w,$+211*w,134*w,36*w])}var Sn={x:.075,y:.375,w:.85,h:.565};function Nh(n,e,t){let i,U=Or(),s=qr(n,e,U.g),a=null,r=[],c={top:0,bottom:0,left:0,right:0},o={x:0,y:0,k:1},l=-1,u=0,h={},p=null,g=(f,y,m)=>{U.size(f,y,m),v()};function v(){let{top:f,bottom:y,left:m,right:x,cramped:w}=c,{W:M,H:$}=U,_=M*(1-m-x),I=$*(1-f-y),R=$*.04,b=$*(1-Sn.y)+(w?254:300)*Math.min(M/390,$/844);o.k=Math.min(1,I/(b-R),_/(M*.9)),o.x=M*m+(_-o.k*M)/2,o.y=Math.max(0,$*f-o.k*R),l>=0&&d()}function d(){s.printed.clear(),U.draw((f,y,m)=>{p=kh(f,s,t,{r:a,step:l,stamped:u,list:r,failure:i,...h},y,m,Sn)},o)}return{scene:U.scene,fit(f){c=f,v()},pic:()=>[o.x/U.W+o.k*Sn.x,1-o.y/U.H-o.k*(1-Sn.y),o.k*Sn.w,o.k*Sn.h],asks(f,y){let[m,x,w,M]=p!=null?p:[0,0,-99,0],$=(f*U.W-o.x)/o.k-m,_=((1-y)*U.H-o.y)/o.k-x;return $>-3&&$<w+20&&_>-14&&_<M+14},printed:s.printed,uA:U.uA,size:g,show(f,y,m,x){h=x,a=f,r=y,i=m,u=0,l=0,d()},to(f,y){f===l&&y===u||(l=f,u=y,d())},get list(){return r},get n(){return r.length},get k(){return u},get step(){return l},hide(){l=-1,U.uA.value=0}}}var Ah="./a/glyph-4W3V62GS.png";var Hh={w:2048,h:936,g:{"\u3007@64":[8,8,78,78],"\u4E00@64":[92,8,78,78],"\u4E03@64":[176,8,78,78],"\u4E09@64":[260,8,78,78],"\u4E0A@64":[344,8,78,78],"\u4E0B@64":[428,8,78,78],"\u4E0D@64":[512,8,78,78],"\u4E18@64":[596,8,78,78],"\u4E2D@64":[680,8,78,78],"\u4E43@64":[764,8,78,78],"\u4E4B@64":[848,8,78,78],"\u4E58@64":[932,8,78,78],"\u4E5D@64":[1016,8,78,78],"\u4E86@64":[1100,8,78,78],"\u4E8C@64":[1184,8,78,78],"\u4E94@64":[1268,8,78,78],"\u4EBA@64":[1352,8,78,78],"\u4F4F@64":[1436,8,78,78],"\u4F6F@64":[1520,8,78,78],"\u4F7F@64":[1604,8,78,78],"\u4F86@64":[1688,8,78,78],"\u4FBF@64":[1772,8,78,78],"\u4FEF@64":[1856,8,78,78],"\u5074@64":[1940,8,78,78],"\u5148@64":[8,92,78,78],"\u5149@64":[92,92,78,78],"\u5165@64":[176,92,78,78],"\u516B@64":[260,92,78,78],"\u516D@64":[344,92,78,78],"\u5175@64":[428,92,78,78],"\u5176@64":[512,92,78,78],"\u5185@64":[596,92,78,78],"\u518D@64":[680,92,78,78],"\u51F6@64":[764,92,78,78],"\u51FA@64":[848,92,78,78],"\u5203@64":[932,92,78,78],"\u5206@64":[1016,92,78,78],"\u5230@64":[1100,92,78,78],"\u524D@64":[1184,92,78,78],"\u5283@64":[1268,92,78,78],"\u528D@64":[1352,92,78,78],"\u529F@64":[1436,92,78,78],"\u52D5@64":[1520,92,78,78],"\u5317@64":[1604,92,78,78],"\u5341@64":[1688,92,78,78],"\u534A@64":[1772,92,78,78],"\u5357@64":[1856,92,78,78],"\u53C8@64":[1940,92,78,78],"\u53E3@64":[8,176,78,78],"\u53EA@64":[92,176,78,78],"\u53EF@64":[176,176,78,78],"\u5408@64":[260,176,78,78],"\u540D@64":[344,176,78,78],"\u5411@64":[428,176,78,78],"\u541B@64":[512,176,78,78],"\u541E@64":[596,176,78,78],"\u54AC@64":[680,176,78,78],"\u54C1@64":[764,176,78,78],"\u554F@64":[848,176,78,78],"\u5668@64":[932,176,78,78],"\u56DB@64":[1016,176,78,78],"\u56DE@64":[1100,176,78,78],"\u5708@64":[1184,176,78,78],"\u5716@64":[1268,176,78,78],"\u571F@64":[1352,176,78,78],"\u5728@64":[1436,176,78,78],"\u5916@64":[1520,176,78,78],"\u591C@64":[1604,176,78,78],"\u5927@64":[1688,176,78,78],"\u5929@64":[1772,176,78,78],"\u5931@64":[1856,176,78,78],"\u5938@64":[1940,176,78,78],"\u597D@64":[8,260,78,78],"\u5982@64":[92,260,78,78],"\u5999@64":[176,260,78,78],"\u59D3@64":[260,260,78,78],"\u5B50@64":[344,260,78,78],"\u5B83@64":[428,260,78,78],"\u5BA2@64":[512,260,78,78],"\u5BE2@64":[596,260,78,78],"\u5C0B@64":[680,260,78,78],"\u5C24@64":[764,260,78,78],"\u5C3A@64":[848,260,78,78],"\u5C3E@64":[932,260,78,78],"\u5C40@64":[1016,260,78,78],"\u5C71@64":[1100,260,78,78],"\u5DF4@64":[1184,260,78,78],"\u5DFE@64":[1268,260,78,78],"\u5E73@64":[1352,260,78,78],"\u5EAB@64":[1436,260,78,78],"\u5F0F@64":[1520,260,78,78],"\u5F35@64":[1604,260,78,78],"\u5F8C@64":[1688,260,78,78],"\u5F97@64":[1772,260,78,78],"\u5F9E@64":[1856,260,78,78],"\u5FA9@64":[1940,260,78,78],"\u5FC3@64":[8,344,78,78],"\u5FFD@64":[92,344,78,78],"\u606F@64":[176,344,78,78],"\u61C9@64":[260,344,78,78],"\u6210@64":[344,344,78,78],"\u6230@64":[428,344,78,78],"\u624B@64":[512,344,78,78],"\u6372@64":[596,344,78,78],"\u6383@64":[680,344,78,78],"\u63A5@64":[764,344,78,78],"\u64B2@64":[848,344,78,78],"\u64CA@64":[932,344,78,78],"\u6536@64":[1016,344,78,78],"\u6545@64":[1100,344,78,78],"\u6578@64":[1184,344,78,78],"\u65B0@64":[1268,344,78,78],"\u65B7@64":[1352,344,78,78],"\u65B9@64":[1436,344,78,78],"\u65F1@64":[1520,344,78,78],"\u660E@64":[1604,344,78,78],"\u662F@64":[1688,344,78,78],"\u6642@64":[1772,344,78,78],"\u6666@64":[1856,344,78,78],"\u6674@64":[1940,344,78,78],"\u66F0@64":[8,428,78,78],"\u6700@64":[92,428,78,78],"\u6708@64":[176,428,78,78],"\u6709@64":[260,428,78,78],"\u670D@64":[344,428,78,78],"\u672A@64":[428,428,78,78],"\u6771@64":[512,428,78,78],"\u689D@64":[596,428,78,78],"\u6975@64":[680,428,78,78],"\u6A6B@64":[764,428,78,78],"\u6B63@64":[848,428,78,78],"\u6B73@64":[932,428,78,78],"\u6BBA@64":[1016,428,78,78],"\u6C34@64":[1100,428,78,78],"\u6C99@64":[1184,428,78,78],"\u6CD5@64":[1268,428,78,78],"\u6D6A@64":[1352,428,78,78],"\u6D77@64":[1436,428,78,78],"\u70BA@64":[1520,428,78,78],"\u7121@64":[1604,428,78,78],"\u7136@64":[1688,428,78,78],"\u71ED@64":[1772,428,78,78],"\u7236@64":[1856,428,78,78],"\u725B@64":[1940,428,78,78],"\u7269@64":[8,512,78,78],"\u7280@64":[92,512,78,78],"\u7281@64":[176,512,78,78],"\u72C0@64":[260,512,78,78],"\u7378@64":[344,512,78,78],"\u7532@64":[428,512,78,78],"\u7559@64":[512,512,78,78],"\u7570@64":[596,512,78,78],"\u758A@64":[680,512,78,78],"\u75BE@64":[764,512,78,78],"\u767E@64":[848,512,78,78],"\u7686@64":[932,512,78,78],"\u76EE@64":[1016,512,78,78],"\u76F4@64":[1100,512,78,78],"\u76F8@64":[1184,512,78,78],"\u7709@64":[1268,512,78,78],"\u7791@64":[1352,512,78,78],"\u7834@64":[1436,512,78,78],"\u788E@64":[1520,512,78,78],"\u78EC@64":[1604,512,78,78],"\u795E@64":[1688,512,78,78],"\u7A7A@64":[1772,512,78,78],"\u7AE0@64":[1856,512,78,78],"\u7B2C@64":[1940,512,78,78],"\u7B49@64":[8,596,78,78],"\u7D05@64":[92,596,78,78],"\u7D76@64":[176,596,78,78],"\u7D93@64":[260,596,78,78],"\u7F77@64":[344,596,78,78],"\u800C@64":[428,596,78,78],"\u8072@64":[512,596,78,78],"\u80FD@64":[596,596,78,78],"\u810A@64":[680,596,78,78],"\u8179@64":[764,596,78,78],"\u81EA@64":[848,596,78,78],"\u8207@64":[932,596,78,78],"\u8209@64":[1016,596,78,78],"\u8272@64":[1100,596,78,78],"\u8352@64":[1184,596,78,78],"\u843D@64":[1268,596,78,78],"\u8655@64":[1352,596,78,78],"\u86A9@64":[1436,596,78,78],"\u86C7@64":[1520,596,78,78],"\u885D@64":[1604,596,78,78],"\u88C2@64":[1688,596,78,78],"\u897F@64":[1772,596,78,78],"\u898B@64":[1856,596,78,78],"\u8996@64":[1940,596,78,78],"\u8A08@64":[8,680,78,78],"\u8A50@64":[92,680,78,78],"\u8B01@64":[176,680,78,78],"\u8B02@64":[260,680,78,78],"\u8B5C@64":[344,680,78,78],"\u8B93@64":[428,680,78,78],"\u8C61@64":[512,680,78,78],"\u8CA0@64":[596,680,78,78],"\u8D64@64":[680,680,78,78],"\u8D77@64":[764,680,78,78],"\u8D8A@64":[848,680,78,78],"\u8EAB@64":[932,680,78,78],"\u8FD4@64":[1016,680,78,78],"\u901A@64":[1100,680,78,78],"\u9023@64":[1184,680,78,78],"\u9038@64":[1268,680,78,78],"\u904D@64":[1352,680,78,78],"\u904E@64":[1436,680,78,78],"\u9072@64":[1520,680,78,78],"\u9084@64":[1604,680,78,78],"\u90A3@64":[1688,680,78,78],"\u91CD@64":[1772,680,78,78],"\u92D2@64":[1856,680,78,78],"\u9451@64":[1940,680,78,78],"\u9577@64":[8,764,78,78],"\u9589@64":[92,764,78,78],"\u958B@64":[176,764,78,78],"\u964D@64":[260,764,78,78],"\u9670@64":[344,764,78,78],"\u9685@64":[428,764,78,78],"\u96AA@64":[512,764,78,78],"\u96BB@64":[596,764,78,78],"\u96D9@64":[680,764,78,78],"\u96E8@64":[764,764,78,78],"\u96EA@64":[848,764,78,78],"\u96F2@64":[932,764,78,78],"\u96F7@64":[1016,764,78,78],"\u9752@64":[1100,764,78,78],"\u9762@64":[1184,764,78,78],"\u97FF@64":[1268,764,78,78],"\u9838@64":[1352,764,78,78],"\u98A8@64":[1436,764,78,78],"\u98DF@64":[1520,764,78,78],"\u9996@64":[1604,764,78,78],"\u9AA8@64":[1688,764,78,78],"\u9EC3@64":[1772,764,78,78],"\u9ED1@64":[1856,764,78,78],"\u9EDE@64":[1940,764,78,78],"\u9F8D@64":[8,848,78,78]}};var ax=ht({"../../assets/book/bashe-bite.jpg":()=>Promise.resolve().then(()=>at(Gh())),"../../assets/book/bashe-feint.jpg":()=>Promise.resolve().then(()=>at(zh())),"../../assets/book/bashe-tail.jpg":()=>Promise.resolve().then(()=>at(Vh())),"../../assets/book/bashe.jpg":()=>Promise.resolve().then(()=>at(Ph())),"../../assets/book/jian.jpg":()=>Promise.resolve().then(()=>at(Lh())),"../../assets/book/swordsman.jpg":()=>Promise.resolve().then(()=>at(Zh())),"../../assets/book/ult0.jpg":()=>Promise.resolve().then(()=>at(Ch())),"../../assets/book/ult1.jpg":()=>Promise.resolve().then(()=>at(Dh())),"../../assets/book/ult2.jpg":()=>Promise.resolve().then(()=>at(Kh())),"../../assets/book/yinglong-bite.jpg":()=>Promise.resolve().then(()=>at(Jh())),"../../assets/book/yinglong-feint.jpg":()=>Promise.resolve().then(()=>at(Yh())),"../../assets/book/yinglong-tail.jpg":()=>Promise.resolve().then(()=>at(Wh())),"../../assets/book/yinglong.jpg":()=>Promise.resolve().then(()=>at(Qh())),"../../assets/book/zhulong-bite.jpg":()=>Promise.resolve().then(()=>at(jh())),"../../assets/book/zhulong-feint.jpg":()=>Promise.resolve().then(()=>at(Xh())),"../../assets/book/zhulong-tail.jpg":()=>Promise.resolve().then(()=>at(Bh())),"../../assets/book/zhulong.jpg":()=>Promise.resolve().then(()=>at(ef()))});var kr=350,tf=690,ox={x:6,y:56,w:258,h:371},Kn="#faedcc",nf="#edd18a",jo="#9b3223",Uf=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>t(Error("\u56FE\u6CA1\u4E0B\u5230\uFF1A"+n)),i.src=n});function sf(n,e){let t=Or(),i={},U=qr(i,Hh,t.g),s={},a={top:0,bottom:0,left:0,right:0},r={x:0,y:0,k:1},c=null,o=[],l=M=>[...M].map($=>$===" "?$:$+"@64"),u=(M,$)=>U.wide(l(M),$)+.12*$,h=(M,$,_,I,R,b)=>U.row(l(M),$,_,I,R,b),p=(M,$,_,I,R,b)=>h(M,$-u(M,I)/2,_,I,R,b),g=(M,$,_,I,R,b)=>[...M].forEach((N,A)=>p(N,$,_+A*I*.98,I,R,b));function v(M,$,_,I){U.seal(...M,_,I),o.push([M,$])}function d(M,$,_,I){M.beginPath(),M.moveTo($-6*I,_-9),M.lineTo($+7*I,_),M.lineTo($-6*I,_+9),M.lineWidth=3,M.strokeStyle=Kn,M.stroke()}async function f(M){s[M]=null;let{default:$}=await ax(`../../assets/book/${M}.jpg`);s[M]=await Uf($),c&&x()}function y(M,$,_){let{x:I,y:R,w:b,h:N}=ox;M.fillStyle="#0d1518",M.fillRect(I,R,b,N),$.key in s||f($.key),M.globalAlpha=_?1:.1,s[$.key]&&M.drawImage(s[$.key],I,R,b,N),M.globalAlpha=1,M.lineWidth=1.5,M.strokeStyle=_?"#b9934a":"#5d6a69",M.strokeRect(I-5,R-5,b+10,N+10)}function m(M){var O;let{books:$,book:_,page:I,progress:R}=c,{pages:b}=$[_],N=b[I],A=N.known(R);$.forEach(({name:H},P)=>{let k=[P*89,0,83,34];v(k,{book:P},P===_?jo:null,P===_?null:Kn),p(H,k[0]+41,3,23,Kn,P===_?1:.75)}),y(M,N,A),g(N.name,310,54,47,A?nf:Kn,A?1:.5),g(N.from,310,74+N.name.length*46,22,Kn,.8);let T=A?N.lines:[N.closed];if(T.forEach((H,P)=>p(H,kr/2,448+P*29,23.5,Kn,A?1:.7)),A&&p(N.record(R),kr/2,455+T.length*29,23.5,nf),(O=N.fight)!=null&&O.call(N,R)&&(v([274,384,76,45],{fight:N.key},jo),p(n.fight,312,390,27,Kn)),v([0,650,96,38],{back:!0},jo),p(n.back,48,653,26,Kn),!(b.length<2)){p(e(I+1)+n.of+e(b.length),164,655,23,Kn,.85);for(let H of[-1,1]){let P=H<0?226:292;v([P,650,58,38],{turn:H},null,Kn),d(t.g,P+29,669,H)}}}function x(){o=[],U.printed.clear(),i.image&&t.draw(m,r)}function w(){let{W:M,H:$}=t,{top:_,bottom:I,left:R,right:b}=a,N=M*(1-R-b),A=$*(1-_-I);r.k=Math.min(N*.94/kr,A*.97/tf),r.x=M*R+(N-r.k*kr)/2,r.y=$*_+(A-r.k*tf)/2,c&&x()}return{scene:t.scene,uA:t.uA,printed:U.printed,get open(){return!!c},get now(){var $;let M=c.books[c.book].pages[c.page];return{page:M,open:M.known(c.progress),fight:!!(($=M.fight)!=null&&$.call(M,c.progress)),ready:!!s[M.key]}},size(M,$,_){t.size(M,$,_),w()},fit(M){a=M,w()},async prepare(){var M;(M=i.image)!=null||(i.image=await Uf(Ah)),c&&x()},show(M){c=M,t.uA.value=1,x()},hide(){c=null,t.uA.value=0},at(M,$){var R;let _=(M*t.W-r.x)/r.k,I=((1-$)*t.H-r.y)/r.k;return(R=o.find(([[b,N,A,T]])=>_>b-3&&_<b+A+3&&I>N-8&&I<N+T+8))==null?void 0:R[1]}}}Qe();Mt();var rf=77,ms=()=>(rf=rf*16807%2147483647)/2147483647;function af(n,e,t,i){let s=[],a=[],r=[];for(let l=0;l<150;l++){let u=ms()*Math.PI*2,h=ms(),p=(4+17*ms()*ms())*(l<26?1.7:1),g=[Math.cos(u)*p,(Math.sin(u)*.8+.35)*p,(h-.35)*p*.6];for(let d=0;d<4;d++)s.push(...g,ms()*0+l*.618%1),a.push(d&1?1:-1,d>>1,l<26?1.7:1);let v=l*4;r.push(v,v+1,v+2,v+1,v+3,v+2)}let c=new pt;c.setAttribute("position",new it(new Float32Array(1800),3)),c.setAttribute("aV",new it(s,4)),c.setAttribute("aC",new it(a,3)),c.setIndex(r);let o=new Me(c,new we({...mt,depthTest:!1,side:et,uniforms:{uAt:t,uT:i},vertexShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
attribute vec4 aV; attribute vec3 aC; uniform vec3 uAt; uniform float uT; varying float vA; varying float vX; vec3 path(float t){ float k=2.6; return uAt+aV.xyz*(1.-exp(-t*k))/k+vec3(0.,-3.2*t*t,0.); }
      void main(){ float life=.35+.95*aV.w; float t=max(uT,0.); vec3 p=path(t), q=path(max(0.,t-.055-.04*aV.w)); vec4 c=viewMatrix*vec4(mix(q,p,aC.y),1.); vec4 c2=viewMatrix*vec4(p-q,0.); vec2 d=normalize(c2.xy+1e-5); c.xy+=vec2(-d.y,d.x)*aC.x*.017*aC.z*(1.-aC.y*.75); c.xy+=d*(aC.y-.5)*.12; vA=uT<0.?0.:1.-sst(life*.5,life,t); vX=aC.y; gl_Position=projectionMatrix*c; if(vA<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:"varying float vA,vX; void main(){ float a=vA*vX; gl_FragColor=vec4(0.,a*.6,0.,a*1.1); }"}));return o.renderOrder=e.art.sparks,o.frustumCulled=!1,n.add(o),{sparks:o}}Qe();Mt();function of(n,e,t,i,U,s){let a=new Me(e,new we({...mt,depthTest:!1,uniforms:{uT:U,uShow:s,uInk:{value:t.ink}},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uT,uShow; void main(){ float t=max(uT,0.); float k=exp(-t*9.)*step(0.,uT)*uShow; vec2 p=mat2(.80,.60,-.60,.80)*v; float n=ink(vec2(atan(v.y,v.x)*.9,.3)).g; float r=length(v);
      float l=sst(.016,.0,abs(p.y)*(1.+abs(p.x)*2.))*sst(1.,.1,abs(p.x)); float m=sst(.010,.0,abs(p.x)*(1.+abs(p.y)*3.))*sst(.62,.05,abs(p.y));
      float ray=sst(.62,.95,n)*sst(.62,.04,r)*.45; float star=ink(vec2(atan(v.y,v.x)*.45+.1,.7)).b*.6+n*.4; float core=sst(.02,-.012,r-.018-.085*star*star*star*2.2)*1.6; float arc=sst(.011,.0,abs(r-.20-t*2.4))*sst(.9,.3,t*2.)*.55*sst(.35,.75,ink(vec2(atan(v.y,v.x)*.45+.2,.6)).g);
      float a=(l*1.5+m+ray+core)*k+arc*exp(-t*5.)*step(0.,uT); gl_FragColor=vec4(0.,a*.8,0.,a*1.3); }`}));return a.scale.setScalar(11),a.renderOrder=i.art.flash,a.frustumCulled=!1,n.add(a),{flash:a}}Qe();Mt();function cf(n,e,t,i){let U={value:0},s={value:0},a={value:0},r=new Me(e,new we({...mt,depthTest:!1,uniforms:{uR:U,uNow:s,uA:a,uInk:{value:t.ink}},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uR,uNow,uA; void main(){ float r=length(v), an=atan(v.y,v.x)/6.2832+.5; float n=ink(vec2(an*.7,r*.5)).b, n2=ink(vec2(an*.6,.2)).r; float fw=fwidth(r);
      float w=(.018+.020*n2+.012*sin(an*6.28))*(1.+.7*uNow); float d=abs(r-uR-(n2-.5)*.02); float l=sst(w+fw,w-fw,d)*sst(.18,.5,n+.35*sst(w,.0,d)); float w0=.008; float in0=sst(w0*1.5+fw,w0*1.5,abs(r-.235))*1.;
      gl_FragColor=vec4(0.,l*uA*(1.-uNow*.55),(l*1.5+in0*.6)*uA*uNow,0.)+vec4(0.,in0*.55*uA,0.,0.); }`}));return r.scale.setScalar(5.2),r.renderOrder=i.art.ring,r.frustumCulled=!1,n.add(r),{ring:r,uR:U,uNow:s,uA:a}}Qe();Mt();function lf(n,e,t,i){let U={value:0},s=new Me(Rn,new we({...mt,blendSrcAlpha:_t,blendDstAlpha:ot,depthTest:!1,uniforms:{uSp:U,uAsp:i.uAsp,uInk:{value:t.ink}},vertexShader:"varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uSp,uAsp; void main(){ if(uSp<=0.) discard; vec2 p=(v-vec2(.47,.27))*vec2(uAsp,1.); float r=length(p); vec2 d=p/(r+1e-4);
      float n=ink(p*.55+.3).r*.62+ink(p*1.7+.1).g*.38; float lobe=ink(d*.11+.5).r*.7+ink(d*.31+.2).g*.3;                  // \u4E00\u74E3\u74E3\u7529\u51FA\u53BB
      float R=1.35*(1.-exp(-uSp*15.)); float e=R*(.35+1.15*lobe)-r+(n-.5)*.16; float body=sst(0.,.018,e);
      vec2 q=vec2(atan(p.y,p.x)*3.2, log(r+.02)*3.4-R*1.2); vec2 id=floor(q); vec2 h=fract(sin(vec2(dot(id,vec2(127.1,311.7)),dot(id,vec2(269.5,183.3))))*43758.5); vec2 o=fract(q)-.35-.3*h; float sz=.05+.24*h.x*h.x; float dots=sst(sz,sz-.05,length(o*vec2(1.,.62)))*step(.52,h.y)*step(r,R*1.5+.08);
      float out_=sst(.40,1.,uSp); float hole=sst(out_*1.35-.10,out_*1.35+.06,n*.55+r*.62+.02); float a=max(body,dots)*(uSp<.40?1.:hole);
      gl_FragColor=vec4(a*(.86+.14*n),a*sst(.30,.62,n+.3*sst(.10,.0,e))*.9,0.,min(1.,a)); }`}));return s.renderOrder=i.art.splash,s.frustumCulled=!1,n.add(s),{splash:s,uSp:U}}Qe();Mt();var gs=.07,uf=5;function hf(n,e,t,i){let U=Array.from({length:uf},()=>{let c={value:-1},o={value:0},l={value:0},u={value:.055},h=new Me(e,new we({...mt,depthTest:!1,uniforms:{uC:c,uH:o,uB:l,uN:u,uInk:{value:t.ink}},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uC,uH,uB,uN; void main(){ if(uC<0.) discard; float t=uC, x=v.x, bow=1.-x*x; float tip=-1.+2.2*min(1.,t/uN); float w=pow(max(bow,0.),.75)*(.20+.12*uH)*exp(-t*(5.5-1.5*uH))*(.65+.35*x)*sst(-.02,.55,tip-x+.02*step(1.1,tip)); float y=(v.y-.22*bow+.1)*1.; float fw=fwidth(y);
        if(uB>1.5){
          // \u5927\u62DB\u7684\u4E00\u7B14\uFF1A\u8D77\u7B14\u91CD\u987F\uFF0C\u884C\u5230\u4E2D\u6BB5\u94FA\u5F00\uFF0C\u6536\u950B\u51FA\u5C16\uFF1B\u7B14\u91CC\u62C9\u51FA\u4E00\u4E1D\u4E1D\u98DE\u767D
          float u=x*.5+.5, on=min(1.,t/uN);
          float yy=v.y+.16*(1.-x*x)-.09+.05*sin(u*9.);
          float dip=(u-.035)/.045, press=exp(-dip*dip)*.07, belly=.36*sst(.02,.46,u)*sst(1.02,.50,u);
          // \u7B14\u662F\u659C\u7740\u843D\u4E0B\u53BB\u7684\uFF0C\u8D77\u7B14\u662F\u4E00\u9053\u659C\u53E3\uFF1B\u8FD8\u5728\u8D70\u7684\u65F6\u5019\u524D\u5934\u662F\u5C16\u7684
          float nose=on<1.?sst(-.02+1.05*on,-.30+1.05*on,u):1.;
          float wide=(press+.17+belly)*sst(1.,.80,u)*nose*(1.-.75*sst(.10,.42,t));
          float hairs=ink(vec2(u*.10+.1,yy*1.1+uH*.3)).b*.55+ink(vec2(u*.17+.4,yy*2.7)).g*.45;
          float rag=(ink(vec2(u*1.6,.3+step(0.,yy)*.4)).r-.5)*.07;
          float ff=fwidth(yy)*1.2, q=abs(yy)/max(wide+rag*wide*3.,.002);
          float body_=sst(1.+ff/max(wide,.01),1.-ff/max(wide,.01),q);
          float thirst=.30+.34*sst(.30,.95,u)+.16*sst(.35,1.,q)-.25*sst(.16,.04,u)+1.0*sst(.10,.42,t);
          float wet=sst(thirst-.05,thirst+.07,hairs+.10*(1.-q));
          float ends=step(u,-.02+1.05*on)*sst(.0,.012,u-.02-.10*(yy+.2))*(1.-sst(.24,.44,t));
          float core_=sst(.30,.0,q)*sst(thirst-.30,thirst-.05,hairs)*(1.-sst(.06,.30,t))*sst(.98,.80,u);
          float lay=body_*wet*ends, hot=core_*ends;
          gl_FragColor=vec4(0.,.55*lay*sst(.45,.95,q),0.,lay*.86+hot*.95);
          return;
        }
        float b=sst(w+fw,w*.55-fw,abs(y))*step(x,tip); float dry=sst(.22+t*1.1,.50+t*1.1,ink(vec2(x*.16+uH*.4,y*1.3)).b*.6+ink(vec2(x*.5,y*3.)).g*.4+.25*(1.-sst(0.,w+.001,abs(y))));
        float core=sst(w*.38+fw,0.,abs(y))*step(x,tip)*exp(-t*9.); float a=b*dry*(1.-sst(.26,.5,t))+core; gl_FragColor=mix(vec4(0.,a*.9,0.,a*1.5),vec4(0.,0.,a*1.5,0.),uB); }`}));return h.renderOrder=i.art.cut,h.frustumCulled=!1,n.add(h),{m:h,uC:c,uH:o,uB:l,uN:u}}),s=0,a=(c,o,l,u=l?6.6:4.6,h=null,p=0,g=.52,v=.055)=>{let d=U[s++%uf];d.uN.value=v,d.uB.value=p,d.thin=g,d.wait=h?gs:0,d.uC.value=0,d.uH.value=l?1:0,d.m.rotation.z=o,d.size=u,d.to=c.clone(),d.from=h,d.ang=o,r(d)},r=c=>{if(c.wait>0){let o=c.from(),l=1-c.wait/gs,u=c.to.x-o.x,h=c.to.y-o.y;c.m.position.lerpVectors(o,c.to,l),c.m.rotation.z=Math.atan2(h,u),c.m.scale.set(c.size*.55,c.size*.22,1)}else c.m.position.copy(c.to),c.m.rotation.z=c.ang,c.m.scale.set(c.size,c.size*c.thin,1)};return{cuts:U,cut:a,place:r}}Qe();Mt();var cx=`varying vec2 v; uniform vec4 uBox; uniform float uAsp,uTurn;
  void main(){ v=uv*2.-1.; vec2 p=v*uBox.zw; float c=cos(uTurn),s=sin(uTurn); p=vec2(p.x*c-p.y*s,p.x*s+p.y*c);
    gl_Position=vec4((uBox.xy+vec2(p.x/uAsp,p.y))*2.-1.,0.,1.); }`,lx=`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uM,uHot,uGo,uSeed; void main(){
  if(uM<=0.) discard;
  float x=v.x, y=v.y+.05*sin(v.x*2.6+.4);
  float n1=ink(vec2(x*.20+uSeed,y*1.2)).b, n2=ink(vec2(x*.6+.3,y*2.8+uSeed)).g, e=(n1-.5)*.05;
  float w=mix(.035,.115,sst(-.95,.5,x)), fw=fwidth(v.y)*1.5;
  float shaft=sst(w+fw,w-fw-.012,abs(y)+e)*sst(-.92,-.80,x+e)*step(x,.74);
  // \u7BAD\u5934\uFF1A\u5C16\u8981\u5229\uFF0C\u4E24\u6487\u5F80\u540E\u63A0\uFF0C\u540E\u9762\u6536\u8FDB\u4E00\u4E2A\u7F3A\u53E3
  float d=.98-x-e*.6, h=abs(v.y+.03*sin(x*5.)), out1=.60*d+.55*d*d, in1=(d-.31)*1.9;
  float barb=sst(-fw,fw+.012,out1-h+e*.4)*sst(-fw,fw+.012,h-in1+e*.5)*step(0.,d)*step(d,.80);
  float a=max(shaft,barb)*sst(.24,.50,n1*.5+n2*.5+.30*sst(-.7,.5,x)-.14*sst(.40,.62,h)*barb);
  // \u5934\u4E00\u56DE\u5212\uFF0C\u6709\u4E2A\u6307\u5934\u4F3C\u7684\u5149\u70B9\u9886\u7740\u8D70
  float far=uGo<0.?9.:length(vec2(x-mix(-.86,.80,uGo),v.y));
  float tip=(sst(.20,.16,far)+sst(.04,.015,abs(far-.32))*.8)*sst(1.2,1.,uGo)*sst(-.1,.05,uGo);
  gl_FragColor=vec4(0.,a*.4*(1.-uHot)+tip*.5,a*uHot*1.5,a*mix(1.05,.12,uHot)+tip*1.4)*uM; }`,ux=`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uM,uP,uTap; void main(){
  if(uM<=0.) discard;
  float r=length(v), fw=fwidth(r)*1.5, a=atan(v.x,v.y)/6.28318; a-=floor(a);
  if(uTap>.5){
    float rr=.26+.62*(1.-min(1.,uP*1.2));
    float w=.022+.055*ink(vec2(a*.6,.2)).r+.02*sin(a*6.28);
    float b=sst(w+fw,w-fw,abs(r-rr))*sst(.16,.5,ink(vec2(a*.7,r*.3)).b+.3)+sst(.20,.12,r)*1.1;
    gl_FragColor=vec4(0.,b*.35,0.,b*.95)*uM;
    return;
  }
  float n=ink(vec2(a*.8,r*.22)).b, w=.028+.05*ink(vec2(a*.45+.1,.37)).r+.018*sin(a*6.28+.6);
  float line=sst(w+fw,w-fw,abs(r-.86+(n-.5)*.03)), dry=sst(.20,.46,n+.25*sst(w,0.,abs(r-.86)));
  float left=sst(uP-.004,uP+.012,a), fire=exp(-abs(a-uP)*60.)*step(.01,uP)*line, late=sst(.62,.86,uP);
  float b=line*dry*left;
  gl_FragColor=(vec4(0.,b*.35,b*late*1.3,b*mix(.85,.3,late))+vec4(0.,.2,0.,.12)*line*(1.-left)+vec4(0.,0.,1.4,.5)*fire)*uM; }`,ff=`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uM,uWipe; void main(){
  if(uM<=0.) discard;
  float x=v.x, y=v.y+.10*sin(x*2.1+.6), n=ink(vec2(x*.10+.2,y*.42)).g*.55+ink(vec2(x*.22,y*1.1+.3)).b*.45;
  float side=abs(y)+(ink(vec2(x*.22,.61)).r-.5)*.34;
  float ends=sst(-1.,-.90,x+(n-.5)*.25)*(1.-sst(.45,1.,x+(n-.5)*.7));
  // \u7B14\u809A\u5300\uFF0C\u8FB9\u4E0A\u548C\u6536\u7B14\u5904\u624D\u9732\u98DE\u767D
  float dry=sst(.30,.52,n+.34*(1.-sst(.2,.95,side))*(1.-sst(-.2,1.,x)*.7));
  float a=(1.-sst(.74,.90,side))*dry*ends*step(x,-1.+2.2*uM), rim=sst(.52,.80,side)*a;
  gl_FragColor=(uWipe>.5?vec4(.8*a):vec4(.35*a,0.,0.,.15*a+.34*rim))*min(1.,uM*1.5); }`;function df(n,e,t,i){function U(h,p={},g=mt){let v={uBox:{value:new De},uTurn:{value:0},uAsp:i.uAsp,uM:{value:0},uInk:{value:t.ink},...p},d=new Me(e,new we({...g,depthTest:!1,uniforms:v,vertexShader:cx,fragmentShader:Ke+h}));return d.renderOrder=g===Zi?i.art.dim:i.art.bar,d.frustumCulled=!1,d.visible=!1,n.add(d),{m:d,u:v}}let s=U(ff,{uWipe:{value:1}},Zi),a=U(ff,{uWipe:{value:0}}),r=[0,1,2,3].map(h=>U(lx,{uHot:{value:0},uGo:{value:-1},uSeed:{value:h*.31}})),c=U(ux,{uP:{value:0},uTap:{value:0}}),o=[s,a,...r,c];function l(h,p,g,v,d,f){h.u.uM.value=p,h.m.visible=p>.002,d&&h.u.uBox.value.set(g,v,d,f)}function u(){for(let h of o)l(h,0)}return{bar:{wipe:s,under:a,arrows:r,time:c,show:l,hide:u,at:[.5,.5]}}}Qe();Mt();function pf(n,e,t){let i={value:-1},U=new Me(e,new we({...mt,depthTest:!1,uniforms:{uG:i},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uG; void main(){ if(uG<0.) discard; float k=sst(0.,.05,uG)*(1.-sst(.10,.30,uG)); float s=.4+.6*k; vec2 p=mat2(.94,.34,-.34,.94)*v; float l=sst(.05,.0,abs(p.y)*(1.+abs(p.x)*3.))*sst(s,.0,abs(p.x)), m=sst(.05,.0,abs(p.x)*(1.+abs(p.y)*4.))*sst(s*.6,.0,abs(p.y)); float a=(l+m+exp(-dot(v,v)*60.)*1.2)*k; gl_FragColor=vec4(0.,a*.7,0.,a*1.4); }`}));return U.scale.setScalar(2.6),U.renderOrder=t.art.glint,U.frustumCulled=!1,n.add(U),{glint:(a,r=0)=>{i.value=r,U.position.copy(a).setZ(11.5)},uG:i}}Qe();Mt();function mf(n,e){let t={value:-1},i={value:new D},U={value:1},s=new qU;s.setAttribute("position",Rn.attributes.position),s.instanceCount=64;let a=new Me(s,new we({...mt,depthTest:!1,side:et,uniforms:{age:t,origin:i,power:U},vertexShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
uniform float age,power; uniform vec3 origin;
   varying vec2 v; varying float shade;
   void main(){
    float i=float(gl_InstanceID)+.5;
    float a=i*2.39996+sin(i*33.54)*.84;
    shade=fract(sin(i*7.18)*857.613);
    float t=max(age,0.);
    vec3 vel=vec3(cos(a)*1.3,sin(a)+.43,sin(i*3.7)*.4)*(3.+17.*fract(sin(i*1.81)*325.17));
    vec3 center=origin+vel*power*t/(1.+t*1.6)-vec3(0.,10.*t*t,0.);
    vec2 p=position.xy+1.;
    v=p-1.;
    float r=a+t*(8.+shade*15.);
    vec2 d=mat2(cos(r),sin(r),-sin(r),cos(r))*vec2(v.x*cos(r*1.47),v.y*.46);
    center.xy+=d*(.030+.150*shade*shade)*sst(0.,.02,t)*(1.-sst(.22,.60,t));
    gl_Position=projectionMatrix*viewMatrix*vec4(center,1.);
   }`,fragmentShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v;varying float shade;
   void main(){
    float d=length(vec2(v.x,v.y+.45*v.x*v.x))+.32*sin(9.*v.x+shade*12.)*shade;
    if(d>1.||v.y<-.7)discard;
    float edge=sst(.64,.87,d);
    gl_FragColor=vec4(.72,edge+.19,.08,.05+.48*edge+.24*shade);
   }`}));return a.renderOrder=e.art.shards,a.frustumCulled=!1,a.visible=!1,n.add(a),{debris:a,age:t,origin:i,power:U}}Qe();Mt();function gf(n,e,t,i){let U={uAsp:i.uAsp,uHud:i.uHud,uNn:{value:3},uK:{value:0},uA:{value:0},uInk:{value:t.ink}},s=new Me(e,new we({...mt,depthTest:!1,uniforms:U,vertexShader:`varying vec2 v; uniform float uAsp,uNn; uniform vec4 uHud;
      void main(){
        v=uv;
        vec2 at=vec2(.045+(uHud.x+.044*uHud.z*uv.x*uNn)/uAsp,uHud.y+.050*uHud.z*(uv.y-.5));
        gl_Position=vec4(at*2.-1.,0.,1.);
      }`,fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uNn,uK,uA; void main(){ if(uA<=0.) discard; float i=floor(v.x*uNn); vec2 q=vec2(fract(v.x*uNn)*2.-1., v.y*2.-1.); float k=clamp(uK-i,0.,1.); float side=sign(q.x+.12*sin(q.y*7.)); q.x-=side*k*.16; q.y+=k*.10*side;
      float qy=(q.y+.05)/.80, wd=.62*(q.y>-.05?1.:sqrt(max(0.,1.-qy*qy))); float n=ink(q*.21+i*.3).b; float in_=sst(wd,wd-.10,abs(q.x))*step(q.y,.78)*step(-.86,q.y), ed=in_*(1.-sst(wd-.16,wd-.26,abs(q.x))*step(q.y,.62)*step(-.66,q.y)); float crack=sst(.10,.02,abs(q.x+.12*sin(q.y*7.)))*step(.01,k);
      float live=in_*(1.-k);
      float chip=in_*k*(1.-crack);
      float rim=ed*(1.-crack*k);
      gl_FragColor=vec4(.6*in_,rim+live*.13,chip*1.6,live*(.57+.28*n)+rim*.27+sin(k*3.1416)*in_)*uA; }`}));return s.renderOrder=i.text.pips,s.frustumCulled=!1,n.add(s),{pips:s,pu:U}}Qe();Mt();var hx=`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif

 uniform vec4 uBanks; uniform vec3 uBlade;
 float seedOf(float n){ return fract(sin(n*12.9898)*43758.5453); }
 // \u4E00\u6392\u4E91\u5934\u3002\u8FD4\u56DE\u79BB\u4E91\u8FB9\u591A\u6DF1\uFF08\u6B63\u6570\u5728\u4E91\u91CC\uFF09\uFF0C\u548C\u4E91\u5934\u91CC\u90A3\u4E00\u5377\u6E38\u4E1D
 vec2 bank(vec2 p,float row,float rough){
   float w=.150+.045*seedOf(row+3.1), deep=-1., curl=0.;
   float at=floor(p.x/w);
   for(int j=-1;j<=1;j++){
     float id=at+float(j), h=seedOf(id*1.7+row*9.3), h2=seedOf(id*2.3+row*5.1);
     float r=w*(.46+.36*h);
     vec2 q=(p-vec2((id+.5+.34*(h2-.5))*w, .055*h-.03))/vec2(1.12,.74);
     float len=length(q), d=r-len;
     // \u4E91\u5934\u5377\u8FDB\u53BB\u7684\u4E00\u5708\u534A\uFF0C\u8D8A\u5F80\u91CC\u8D8A\u7EC6
     float an=atan(q.y,q.x*(h2>.5?1.:-1.))/6.28318, k=len/r;
     float roll=abs(fract(k*1.75-an+h)-.5);
     float hair=sst(.050,.012,roll*(1.+.9*k))*sst(.16,.30,k)*sst(.93,.74,k)*step(-.10,q.y/r)*sst(.28,.55,h);
     if(d>deep){ deep=d; curl=hair; }
   }
   float body=.012+.02*rough-p.y;
   if(body>deep){ deep=body; curl*=sst(.05,.0,body-deep+.05); }
   return vec2(deep,curl);
 }
 // \u8FD4\u56DE \u6DE1\u58A8\u3001\u7EBF\u3001\u6731\u3001\u906E\u76D6
 vec4 clouds(vec2 v,float aspect,float night,float time,float first){
   vec2 P=vec2((v.x-.5)*aspect,v.y);
   vec2 along=vec2(cos(uBlade.z),sin(uBlade.z)), up=vec2(-along.y,along.x);
   if(up.y<0.) up=-up, along=-along;
   vec2 c=vec2((uBlade.x-.5)*aspect,uBlade.y);
   float open=uBanks.y, dist=dot(P-c,up), side=dist<0.?-1.:1.;
   // \u5200\u53E3\u662F\u9F50\u7684\uFF0C\u8981\u6563\u7684\u65F6\u5019\u624D\u8D77\u6BDB
   float torn=(texture2D(uInk,vec2(dot(P-c,along)*.40,.31+.1*side),5.).g-.5)*.22*uBanks.z;
   vec2 q=P-side*(up*(side>0.?.150:.105)+along*.105)*open;
   float rim=side*dot(q-c,up)+torn*min(1.,open*5.);
   vec4 sum=vec4(0.);
   vec3 n=ink(q*.62).rgb; vec2 warp=(texture2D(uInk,q*.42+.2,3.).rg-.5)*.062+(texture2D(uInk,q*1.9+.5,3.).gr-.5)*.010;
   float gone=uBanks.z*1.45;
   for(int i=0;i<ROWS;i++){
     float row=float(i)+first, base=TOP-float(i)*STEP-(1.-uBanks.x)*(.62+.07*float(i));
     float drift=(mod(row,2.)<.5?1.:-1.)*(time*.012+uBanks.z*.10);
     vec2 p=vec2(q.x+drift+row*.37, q.y-base+warp.y*1.2+.026*sin(q.x*7.+row*2.4));
     p.x+=warp.x;
     vec2 b=bank(p,row,n.g);
     float fw=fwidth(b.x)+.0004;
     float here=sst(0.,fw*1.6,b.x);
     if(here<=0.) continue;
     float pen=.0007+.0017*sst(.35,.7,n.g);
     float line=sst(pen+fw,pen,abs(b.x-pen))*(.45+.75*sst(.25,.6,ink(q*vec2(.8,1.1)+row*.3).g));
     // \u591C\u91CC\u7528\u91D1\u5206\u67D3\uFF0C\u767D\u5929\u4E91\u5934\u7559\u767D\u3001\u4E91\u811A\u79EF\u58A8
     float near=max(b.x,0.);
     vec4 gold=vec4(.62+.34*exp(-near/.050), max(line,b.y*.66)+.40*exp(-near/.013)+(.12+.16*n.r)*exp(-near/.045)+.07+.15*n.r, 0., 1.);
     vec4 wash=vec4(.10+.52*sst(.0,.13,b.x)*(.55+.8*n.r), max(line,b.y*.42)*.9, 0., 1.);
     sum=mix(sum,mix(wash,gold,night),here);
   }
   // \u5200\u53E3\uFF1A\u65AD\u9762\u4E0A\u4E00\u9053\u4EAE\u8FB9\uFF0C\u4E91\u7D6E\u5F80\u4E24\u8FB9\u626F
   float fwr=fwidth(rim)+.0005;
   float keep=open>0.?sst(-fwr,fwr*2.,rim):1.;
   // \u4EAE\u8FB9\u6709\u6D53\u6709\u6DE1\uFF0C\u5F80\u4E91\u91CC\u6D07\u8FDB\u53BB\u6709\u6DF1\u6709\u6D45\uFF0C\u4E0D\u662F\u4E00\u6839\u5300\u7C97\u7684\u7EBF
   float lip=dot(P-c,along), wash=sst(.25,.75,texture2D(uInk,vec2(lip*.17,.37+.22*side),4.).r), bite=texture2D(uInk,vec2(lip*.5,.61+.17*side),2.5).b;
   float cut=open>0.?(sst(.0055,.0,abs(rim-.002))*(.55+.7*bite)+(.18+.42*wash)*exp(-max(rim,0.)/(.007+.026*wash)))*(1.-sst(.2,.7,uBanks.z))*sum.a:0.;
   sum.g=max(sum.g,cut*night+cut*.8*(1.-night));
   // \u6563\u662F\u6574\u7247\u53D8\u8584\uFF0C\u4E0D\u662F\u788E\u6210\u6E23\uFF1A\u7528\u7CCA\u5F00\u7684\u5927\u5757\u58A8\u6C14\u6765\u63A8
   float haze=texture2D(uInk,q*.55+.3,3.5).r*.8+texture2D(uInk,q*1.3+.6,3.).g*.2;
   float rot=gone>0.?sst(gone-.62,gone,haze+.22*abs(dist)):1.;
   sum*=sst(0.,.25,uBanks.x)*keep*rot;
   return sum;
 }
`;function vf(n,e){let t=new Me(Rn,new we({transparent:!0,depthTest:!1,depthWrite:!1,blending:bt,blendSrc:xt,blendDst:ot,blendSrcAlpha:_t,blendDstAlpha:ot,defines:{ROWS:8,TOP:"1.03",STEP:".096"},uniforms:{uInk:{value:n.ink},uBanks:e.uBanks,uBlade:e.uBlade,uAsp:e.uAsp,uTime:e.uTime,uNightK:e.uNightK},vertexShader:"varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Ke+hx+`varying vec2 v; uniform float uAsp,uTime,uNightK;
        void main(){ if(uBanks.x<=0.) discard; gl_FragColor=clouds(v,uAsp,uNightK,uTime,0.); }`}));return t.frustumCulled=!1,t.visible=!1,t.renderOrder=e.art.sea,t}Qe();Mt();function yf(n,e,t,i){let U={value:0},s={value:0},a=new Me(e,new we({transparent:!0,depthTest:!1,depthWrite:!1,blending:bt,blendSrc:xt,blendDst:ot,blendSrcAlpha:_t,blendDstAlpha:ot,uniforms:{uOpen:U,uSplash:s,uNightK:i.uNightK,uInk:{value:t.ink}},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uOpen,uSplash,uNightK; void main(){ if(uOpen<=0.) discard;
      float r=length(v); vec2 d=v/(r+1e-4); vec3 n=ink(v*.31+.4).rgb, f=ink(v*.9+.15).rgb;
      // \u8C41\u53E3\uFF1A\u4E24\u5934\u5C16\uFF0C\u8FB9\u4E0A\u53C2\u5DEE
      float slit=.15*uOpen*pow(max(0.,1.-v.x*v.x*2.2),.8)*(.55+.9*n.g)-abs(v.y+.07*sin(v.x*3.+.6)+.05*(f.r-.5));
      // \u6E85\u58A8\uFF1A\u4E00\u74E3\u74E3\u7529\u51FA\u53BB\uFF0C\u5916\u5708\u662F\u6563\u70B9
      float lobe=ink(d*.17+.27).r*.62+ink(d*.47+.6).g*.38;
      float blot=uSplash*(.04+1.5*lobe*lobe*lobe*lobe)-r*(.95+.30*abs(d.y))+(f.g-.5)*.12;
      vec2 q=vec2(atan(v.y,v.x)*3.1,log(r+.03)*3.3-uSplash*1.4), id=floor(q);
      vec2 h=fract(sin(vec2(dot(id,vec2(127.1,311.7)),dot(id,vec2(269.5,183.3))))*43758.5), o=fract(q)-.35-.3*h;
      float sz=.05+.20*h.x*h.x, dots=sst(sz,sz-.05,length(o*vec2(1.,.6)))*step(.48,h.y)*step(r,uSplash*.98)*step(.12,r);
      float fw=fwidth(slit)*1.4, fb=fwidth(blot)*1.4;
      float hole=sst(-fw,fw,slit), stain=max(sst(-fb,fb,blot),dots)*sst(1.,.86,r);
      float ink_=max(hole,stain*(.62+.5*n.b));
      float edge=sst(.030+fw,.004,abs(slit))*(.55+.6*f.b), rim=sst(.018+fb,.0,abs(blot-.006))*.55*f.g;
      float ember=sst(.035,.11,slit)*(.45+.7*sst(.42,.66,f.r));
      float a=clamp(ink_,0.,1.)*min(1.,uOpen*3.);
      // \u767D\u5929\u662F\u58A8\uFF0C\u591C\u91CC\u662F\u78C1\u9752\u7EB8\u4E0A\u6316\u7A7A\u7684\u4E00\u5757\uFF0C\u53EA\u52FE\u91D1\u8FB9
      gl_FragColor=vec4(mix(.92,.10,uNightK),mix(edge*.4,max(edge,rim),uNightK),ember*mix(.75,1.05,uNightK),1.)*vec4(vec3(a),a); }`}));return a.renderOrder=i.art.gash,a.frustumCulled=!1,a.visible=!1,n.add(a),{wound:a,uOpen:U,uSplash:s}}Qe();Mt();function xf(n,e){let t={value:new De(0,0,0,-1)},i={value:1},U=new qU;U.setAttribute("position",Rn.attributes.position),U.instanceCount=150;let s=new Me(U,new we({...mt,depthTest:!1,side:et,uniforms:{uSpray:t,uSwash:i,uNightK:e.uNightK},vertexShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
uniform vec4 uSpray; uniform float uSwash; varying vec2 v; varying float vK,vA;
      float h(float n){ return fract(sin(n)*43758.5453); }
      void main(){
        float i=float(gl_InstanceID)+.5, t=max(uSpray.w,0.), a=.25+2.6*h(i*3.7);
        float s=h(i*1.9), far=h(i*7.3); vK=h(i*5.1);
        vec3 vel=vec3(cos(a)*uSwash*(1.+.6*far),sin(a)*1.25,.3*(far-.5))*(2.+10.*far*far+3.*s);
        vec3 c=uSpray.xyz+vel*(1.-exp(-(t+.035)*5.2))/5.2*1.7-vec3(0.,5.2*t*t,0.);
        vec2 p=position.xy+1.; v=p-1.;
        float r=vK>.62?a*2.+t*(3.+5.*s)*uSwash:atan(vel.y-10.*t,vel.x), z=(.035+.15*s*s*s+(vK>.62?.05:0.))*sst(0.,.03,t)*(1.-sst(.30,.75,t+.2*vK));
        c.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*v*z;
        vA=uSpray.w<0.?0.:1.; gl_Position=vA>0.?projectionMatrix*viewMatrix*vec4(c,1.):vec4(2.);
      }`,fragmentShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; varying float vK,vA; uniform float uNightK; void main(){
        float r=length(v); if(r>1.) discard; float a;
        if(vK>.62){ float an=atan(v.y,v.x)/6.28318+.5, w=.15*(1.-an)+.02; a=sst(w,w-.09,abs(r-.22-.60*an))*sst(.0,.10,an); }
        else { float w=.34*sst(-1.,.55,v.x)*sst(1.,.55,v.x); a=sst(w,w*.5,abs(v.y)); }
        gl_FragColor=vec4(0.,a*mix(.75,.55,uNightK),0.,a*mix(0.,.95,uNightK)); }`}));return s.renderOrder=e.art.spray,s.frustumCulled=!1,s.visible=!1,n.add(s),{foam:s,uSpray:t,uSwash:i}}Qe();function Mf(n,e){let t=new Kt,i={value:new D},U={value:-1},s={value:1};af(t,e,i,U);let a=new Jt(1,1),r=[t,a,n,e],{flash:c}=of(...r,U,s),o=cf(...r),l=lf(...r),u=hf(...r),{cuts:h,place:p}=u,{bar:g}=df(...r),v=pf(t,a,e),{uG:d}=v,f=mf(t,e),y=gf(...r),m=vf(n,e);t.add(m);let x=yf(...r),w=xf(t,e);return{g:t,at:i,uT:U,uShow:s,flash:c,tick:$=>{d.value>=0&&(d.value+=$)>.3&&(d.value=-1);for(let _ of h)_.uC.value>=0&&(_.wait>0?(_.wait-=$,_.uC.value=_.wait>0?.05:0):(_.uC.value+=$,_.uC.value>.5&&(_.uC.value=-1)),p(_))},...o,...l,...u,...v,...f,...y,...x,...w,sea:m,bar:g}}Qe();Mt();function wf(n,e,t){let i=new Me(new Jt(6.4,5.2),new we({...Zi,depthTest:!1,uniforms:{uInk:{value:n},uK:{value:1}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Ke+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uK; void main(){ vec2 p=v*2.-1.; float r=length(p*vec2(1.,1.05))+(ink(v*vec2(.55,.45)+.2).r-.5)*.75; gl_FragColor=vec4(sst(.86,.30,r)*.94*uK); }`}));return i.renderOrder=t.veil,i.frustumCulled=!1,i.visible=!1,e.add(i),i}St();var zn={sky:0,far:1,cliffR:4,mist:6,core:9,body:10,head:11,hair:12,halo:20,gash:21,whisker:23,sea:24,cliffL:25,lash:26,haze:39,rock:40,surf:38,shards:41,spray:41.5,veil:42,near:42.5,ring:42,dim:43,arc:44,man:45,scarf:46,sparks:60,flash:61,cut:62,bar:63,glint:64,splash:70,gildOffset:.5},vs={pips:72,tip:80,pop:81,title:83};function Rf({paint:n,cam:e,fx:t,big:i,pop:U,tip:s}){let{overlay:a}=n;a.clear(),t.splash.visible=t.uSp.value>0,t.pips.visible=t.pu.uA.value>.002;for(let r of i)r.m.visible=!1,r.uA.value>.001&&a.add(r,e,r.anchor);for(let r of[U,s])r.m.visible=!r.anchor,r.anchor&&r.uA.value>.001&&a.add(r,e,r.anchor,n.u.uLift.value)}var Ax=ht({"../parts/beasts/zhulong/index.js":()=>Promise.resolve().then(()=>(td(),ed))});var Hx=ht({"../../assets/actors/swordsman.jpg":()=>Promise.resolve().then(()=>at(nd()))});var Gx=ht({"../../assets/actors/swordsman.json":()=>Promise.resolve().then(()=>at(id()))});var zx=ht({"../../assets/weapons/jian.jpg":()=>Promise.resolve().then(()=>at(Ud()))});var Vx=ht({"../../assets/weapons/jian.json":()=>Promise.resolve().then(()=>at(sd()))});var Px=ht({"../../assets/beasts/bashe/glyph.png":()=>Promise.resolve().then(()=>at(rd())),"../../assets/beasts/yinglong/glyph.png":()=>Promise.resolve().then(()=>at(ad())),"../../assets/beasts/zhulong/glyph.png":()=>Promise.resolve().then(()=>at(od()))});var Lx=ht({"../../assets/beasts/bashe/glyph.json":()=>Promise.resolve().then(()=>at(cd())),"../../assets/beasts/yinglong/glyph.json":()=>Promise.resolve().then(()=>at(ld())),"../../assets/beasts/zhulong/glyph.json":()=>Promise.resolve().then(()=>at(ud()))});var hd={swordsman:fh};async function fd(n,e,t,{weapon:i,acts:U},s){let a=hd[i.actor];if(!a)throw Error("data/weapons.js actor\uFF1A\u6CA1\u6709\u300C"+i.actor+"\u300D\uFF0C\u53EF\u5199 "+Object.keys(hd).join("\u3001"));let r=await Ax(`../parts/beasts/${t}/index.js`),c={g:{},w:1,h:1},{default:o}=await Hx(`../../assets/actors/${i.actor}.jpg`),{default:l}=await Gx(`../../assets/actors/${i.actor}.json`),{default:u}=await zx(`../../assets/weapons/${i.item}.jpg`),{default:h}=await Vx(`../../assets/weapons/${i.item}.json`),p=Oh(n,zn,vs),{renderer:g,tex:v,maps:d,shared:f,scene:y,cam:m,paint:x,u:w}=p,M=r.assemble(v,f),{body:$,head:_}=M;y.add(bh(v,f),$.core,$.mesh,$.halo,_.g,_.hair.mesh,_.hairJ.mesh,_.hairW.mesh);let I=ph(d,v,f,Q=>a({g:Q,maps:d,tex:v,art:zn,u:w,weapon:i,acts:U,atlas:l,thing:h})),R=Ku(d.water,v,f);y.add(I.g,R.sheet),y.add(_h(v,f,[{x:.5,y:-6.6,z:0,w:16,h:3,k:.8,seed:.21,v:.006,ro:zn.mist}]));let b=qh(v,f,y);y.add(M.tail.mesh);let N=Mf(v,f),A=_r(v,c,vs.tip),T=_r(v,c,vs.pop);y.add(N.g,A.m,T.m);let O=[0,1,2,3].map(()=>_r(v,c,vs.title));O.forEach(Q=>y.add(Q.m));let H=Nh(v.glyph,c,s),P=sf(s.words,s.han),k=wf(v.ink,y,zn),G=Fe(),q=Q=>(G.copy(Q).project(m),[G.x*.5+.5,G.y*.5+.5]);function V(){let Q=innerWidth,se=innerHeight,z=+(e.get("dpr")||Math.min(devicePixelRatio||1,2)),Ie=Math.min(1,1700/(se*z));g.setPixelRatio(1),g.setSize(Math.round(Q*z*Ie),Math.round(se*z*Ie),!1),m.aspect=Q/se,m.fov=38,m.position.set(0,1,30),m.lookAt(0,1,0),m.updateProjectionMatrix(),m.updateMatrixWorld(),I.fit(Q/se),f.uAsp.value=Q/se,x.size(n.width,n.height,Math.max(1,n.width/560)),H.size(Q,se,n.width),P.size(Q,se,n.width)}addEventListener("resize",V),V();function K(Q,se){w.uTime.value=Q,se||(f.uNightK.value=w.uNight.value*(1-oe(.1,.7,w.uDawn.value))),Rf(le),P.open?x.render(null,m,P.scene):x.render(y,m,H.uA.value>0?H.scene:null)}for(let Q of[y,x.scene,H.scene,P.scene])g.compile(Q,m);let Z=[En(v.ink,Ju),En(v.silk,Yu),En(v.head,r.skin),En(d.far,Wu),En(d.cliffL,Qu),En(d.cliffR,ju),En(d.rock,Xu),En(d.fig,o),En(d.item,u),fetch(r.mesh).then(async Q=>_.fill(await Q.arrayBuffer()))],W=()=>Promise.all([J(),En(d.water,Hu),Wo(),P.prepare()]),ee;async function ae({id:Q,beast:se,phases:z}){if(se.body!==t)throw Error("data/beasts/"+Q+".js body\uFF1A\u4E00\u6B21\u5F00\u673A\u53EA\u88C5\u5F97\u4E0B\u4E00\u526F\u8EAB\u5B50\uFF0C\u73B0\u5728\u662F "+t);let[{default:Ie},{default:fe}]=await Promise.all([Px(`../../assets/beasts/${Q}/glyph.png`),Lx(`../../assets/beasts/${Q}/glyph.json`)]);ee=Ie,Object.assign(c,fe),Object.assign(s,{beast:se,groups:z.length});for(let ye of[A,T,...O])ye.forget();M.wear(se.look)}let J=()=>En(v.glyph,ee);function Ue(Q){{let se=[];y.traverse(z=>{z.visible||(se.push(z),z.visible=!0),z.isMesh&&z.frustumCulled&&(z.frustumCulled=!1,se.push([z]))}),Q();for(let z of se)Array.isArray(z)?z[0].frustumCulled=!0:z.visible=!1}}let le={...p,...M,...b,land:I,water:R,fx:N,tip:A,pop:T,big:O,card:H,album:P,veil:k,atlas:c,sc:q,audio:Qo,weapon:i,draw:K,warmup:Ue,rest:W,dress:ae,letters:J,caption:s};return le.motion=r.makeMotion(le),await Promise.all(Z),le}function dd(n,e,t){let i=0,U=!1,s=[],a=n.map(c=>{var l;let o=(l=c.do)!=null?l:c.track;if(typeof e[o]!="function")throw new Error("\u672A\u767B\u8BB0\u6F14\u51FA "+o);return{row:c,run:e[o],done:!1}});function r(c,o=!1){if(!(U||!o&&c<=0)){i+=c;for(let l of a){if(U)break;if(l.done)continue;let{row:u,run:h}=l;if(u.track){if(o||i<u.from)continue;l.done=i>=u.to,h(t,u,Math.min(i,u.to),c)}else if(i>=u.t){l.done=!0;let p=h(t,u,i,c);typeof p=="function"&&s.push(p)}}}}return r(0,!0),{get time(){return i},update:r,cancel(){if(!U){U=!0,a.length=0;for(let c of s.reverse())c();s.length=0}}}}var ec={block:["hit","do","freeze"],evade:["hit","do","freeze"],reply:["hit","do","freeze"],portrait:["shutter","do",""],rebound:["guard","track",""],withdraw:["guard","track",""],lost:["guard","do",""],stagger:["guard","track",""],shatter:["guard","do","freeze"],expose:["guard","track",""],brighten:["light","track",""],darken:["light","track",""],act:["special","do","name face?"],charge:["special","track","head"],stroke:["special","do","x y angle size thin run"],strike:["special","do","x y force hold at? hurt? wet? angle? size? thin?"],hurt:["special","do","name quake?"],hush:["special","track",""],clouds:["special","track",""],waves:["special","track","hit height side keep? x?"],rift:["special","track",""],inscription:["special","track",""],return:["special","do",""]};function pd(n){let e={...n,shutter:{portrait:i=>i.portrait()}},t=Object.fromEntries(Object.entries(ec).map(([i,[U]])=>[i,e[U][i]]));return(i,U)=>dd(i,t,U)}St();St();var Zx={center:"brace",counter:"brace",opposite:"shift"},Cx=Math.PI/4,md=n=>(Math.round(n/Cx)%8+8)%8;function gd(n){let{land:e,fx:t,shared:i,spine:U,N:s,sc:a,u:r,head:c,audio:o,weapon:l,kick:u,man:h,motion:p}=n,{MAN:g,dodge:v}=h,{dentV:d,joltV:f}=p,y=Fe(-.15,-2,11.4),m=Fe(),x=-1,w=-1,M=[],$={MAN:g,CONTACT:y,freeze:0},_=(J,Ue)=>e.act(Zx[J],{lead:Ue}),I=J=>e.act("block",{lead:J}),R=J=>e.act("whiff",{lead:J}),b=J=>e.act("reply",{coil:J}),N=()=>e.act("reply");function A(J){let{x:Ue,y:le}=c.g.position;return m.set(Ue+J*.15,le-.78,11.5)}function T(J,Ue){J&&(v.to=J*1.55,e.act("evade",{lead:Ue}))}function O(J){e.face(1),e.act("cut"+md(J),{coil:.24})}let H=J=>{t.at.value.copy(y),t.flash.position.copy(y),t.uT.value=0;let Ue=a(y);r.uHit.value.set(...Ue),r.uFlash.value=J?1:.55,t.uShow.value=.02};function P({tier:J,side:Ue},le){let Q=J==="\u7D76";$.freeze=le.freeze[J],H(Q),u.set(.1*Ue,Q?.36:.2,0),x=-1,o.play(l.sound,0,Q?1:J==="\u96AA"?.8:.55,Q?1:1.12),J!=="\u5E73"&&o.play(l.chime,.2,Q?1:.5)}function k({tier:J,side:Ue},le){m.set(g.x+v.x+.62*Ue,-2.75,11.2),t.at.value.copy(m),t.flash.position.set(0,99,0),t.uT.value=.02,t.uShow.value=1,$.freeze=le.freeze[J],r.uHit.value.set(...a(m)),r.uFlash.value=J==="\u7D76"?.6:.2,u.set(-.2*Ue,.06,0),o.play("lunge",0,.9,.8),J!=="\u5E73"&&o.play(l.chime,.1,J==="\u7D76"?.9:.4)}function G({tier:J,side:Ue},le){let Q=J==="\u7D76",se=e.tip(m),z=Math.PI/2-Ue*.31;t.cut(se,z,Q,Q?4:3),r.uHit.value.set(...a(se)),r.uFlash.value=Q?.78:.42,x=-1,t.at.value.copy(se),t.flash.position.copy(se),t.uShow.value=1,t.uT.value=0,i.uHurt.value=Q?1.5:1,i.uHurtS.value=p.dentS=1/(s-1),d.set(Ue*12,Q?44:30,-32),f.set(-Ue*8,12,-9),u.set(0,Q?.36:.19,0),p.jawA=Q?.75:.5,$.freeze=le.freeze[J],q(Q,0)}function q(J,Ue){let le=w=(w+1)%1e3;o.play(l.sound,Ue,J?.95:.45,J?.78:1.2+.1*(le%3)),J&&o.play(l.chime,.08,.7)}function V(J,Ue,le,Q,se){t.cut(J,le,Q,se,()=>e.tip(m)),q(Q,gs*.6),M.push({t:gs,p:J,k:Ue,dir:Math.cos(le)>=0?1:-1,heavy:Q})}function K(J,Ue,le,Q,se){e.face(1),e.act("cut"+md(le)),V(J,Ue,le,Q,se)}function Z(J){x=J.k,t.at.value.copy(J.p),t.uShow.value=1,t.uT.value=J.heavy?0:.04,t.flash.position.copy(J.heavy?J.p:m.set(0,99,0)),i.uHurt.value=J.heavy?1.5:1,i.uHurtS.value=J.k/(s-1),$.freeze=J.heavy?.1:.035,u.set(J.dir*(J.heavy?.34:.14),J.heavy?.26:.08,0),p.dentS=J.k/(s-1),d.set(J.dir*(J.heavy?62:42),J.heavy?50:34,J.heavy?-40:-22),f.set(J.dir*(J.heavy?20:11),J.heavy?14:8,J.heavy?-20:-9),p.jawA=J.heavy?.75:.5}function W(J){i.uHurt.value*=Math.exp(-J*22);for(let Ue=M.length;Ue--;)(M[Ue].t-=J)<=0&&Z(M.splice(Ue,1)[0])}function ee(J){J?x>=0&&t.uT.value>=0&&(t.at.value.copy(U.p[x]),t.at.value.z+=2.5,t.flash.position.y<50&&t.flash.position.copy(t.at.value)):x=-1}function ae(){M.length=0,x=-1,$.freeze=0}return Object.assign($,{wait:_,parry:I,whiff:R,poise:b,thrust:N,opening:A,hop:T,coil:O,block:P,evade:k,reply:G,spark:H,cutAt:K,advance:W,follow:ee,stop:ae})}St();function vd(n){let{head:e,land:t,fx:i,cam:U,u:s,shared:a,tail:r,scarf:c,spine:o,veil:l}=n,u=()=>[e.g,t.man,i.wound,i.flash,...i.cuts.map(m=>m.m),U],h=()=>[s.uRift,a.uBanks,a.uBlade,n.water.uWave,i.uSpray,i.uSwash,i.uOpen,i.uSplash,i.age,i.origin,i.power,a.uCrack,a.uScar,a.uBurst,a.uHurt,a.uHurtS,i.at,i.uT,s.uHit,a.uStorm,...i.cuts.flatMap(m=>[m.uC,m.uH,m.uB,m.uN])],p=[e.hair,e.hairJ,e.hairW,r,c],g=m=>m!=null&&m.clone?m.clone():Array.isArray(m)?m.map(g):m,v=()=>({P:o.P.map(m=>m.clone()),U:o.U.map(m=>m.clone()),man:t.take(),H:p.map(m=>m.attr.array.slice()),M:u().map(m=>[m.position.clone(),m.quaternion.clone(),m.scale.clone()]),V:h().map(m=>g(m.value)),water:n.water.sheet.visible,jaw:e.jaw.rotation.x,time:a.uTime.value});function d(m){m.P.forEach((x,w)=>o.P[w].copy(x)),m.U.forEach((x,w)=>o.U[w].copy(x)),t.put(m.man),p.forEach((x,w)=>{x.attr.array.set(m.H[w]),x.attr.needsUpdate=!0}),u().forEach((x,w)=>{x.position.copy(m.M[w][0]),x.quaternion.copy(m.M[w][1]),x.scale.copy(m.M[w][2]),x.updateMatrixWorld()}),h().forEach((x,w)=>{var $;let M=m.V[w];($=x.value)!=null&&$.copy?x.value.copy(M):Array.isArray(x.value)?M.forEach((_,I)=>{var R;return(R=x.value[I])!=null&&R.copy?x.value[I].copy(_):x.value[I]=_}):x.value=M}),n.water.sheet.visible=m.water,i.debris.visible=i.age.value>=0,i.wound.visible=i.uOpen.value>0,i.foam.visible=i.uSpray.value.w>=0,i.sea.visible=a.uBanks.value.x>0,e.jaw.rotation.x=m.jaw,e.lids.forEach(x=>{x.rotation.x=-.16,x.rotation.z=x.tilt}),e.g.updateMatrixWorld(!0),a.uTime.value=m.time}let f=(m,x)=>{let w=m.attr.array;for(let M=1;M<w.length;M+=3)w[M]+=x;m.attr.needsUpdate=!0};function y(m,x,w=1){if(t.g.position.y=m,l.visible=m>0,l.material.depthTest=!!x,!m)return;let M=x?8.4:10.5,$=(30-M)/19.5;if(l.position.set(t.man.position.x*$,1+(t.man.position.y+m+.5)*$,M),x&&(r.mesh.renderOrder=zn.near),l.material.uniforms.uK.value=w,s.uHit.value.y+=m/13.08,f(c,m),x){i.flash.position.y+=m,i.at.value.y+=m;let{P:_}=o;_.forEach((I,R)=>I.y+=m*oe(.55,.85,R/_.length)),f(r,m)}}return{take:v,put:d,raise:y}}St();function yd(n){let e=Fe();function t(i,U){e.multiplyScalar(Math.exp(-U*7)),n.position.set(Math.sin(i*.23)*.22+e.x,1+Math.sin(i*.19)*.12+e.y,30),n.lookAt(e.x*.6,1+e.y*.6,0),n.updateMatrixWorld()}return{kick:e,update:t}}St();function xd({land:n,scarf:e,scarfM:t,cam:i,veil:U}){let s=Fe(.35,-4.38,11),a={x:0,to:0},r=Fe(),c={MAN:s,dodge:a,spring:o,update:l,lose:u,reset:h};function o(p){a.x=Se(a.x,a.to,1-Math.exp(-p*(a.to?26:7)))}function l(p,g,v){n.man.position.x=s.x+a.x;for(let f of e.roots)f.gone&&(f.gone+=g,f.p[0]-=g*9,f.p[1]+=g*(3.2-f.gone*1.5));for(let f of e.roots)f.d[0]=-n.facing;t.setPosition(n.neck(r));let{now:d}=n.film;U.visible=d.veil>.01,U.visible&&(U.position.set(r.x,r.y-.9*d.size,10.5),U.scale.set(.4*d.size,.46*d.size,1),U.material.uniforms.uK.value=d.veil),e.update(p,v,t,i.position,1)}function u(p){let g=e.roots[p];g&&(g.gone=.001)}function h(){e.roots.forEach((p,g)=>{p.p=[0,-.02*g,0],p.gone=0})}return c}St();var tc=[1.05,1.3];function Md({pop:n,tip:e,u:t}){let i=!1,U=9,s=!1,a=!1,r=.5,c=.35;function o(v,d,f,y,m,x,w,M=!1){n.set(v,d),n.uRed.value=+f,n.uGold.value=y?1:f&&a?.6:0,n.anchor=null,n.seal=0,r=.5,c=.35,n.m.position.set(m,x,w),U=0,s=M}function l(v,d,f,{seal:y=0,stay:m=.5}={}){o(v,d,!1,!0,0,0,11.6),n.anchor=f,n.seal=y,r=m}function u(v,d,f,y){i=!0,e.set(v+"@56",f),e.m.position.z=11.6,e.uA.value=Se(e.uA.value,1,1-Math.exp(-d*9)),e.anchor=y,e.uGold.value=+(t.uRift.value<.5)}function h(){U>(s?tc[0]:r)||(s=!1,r=U,c=.12)}function p(v,d){a=d,i=!1,U+=v,n.uA.value=U<.06?U/.06:1-oe(...s?tc:[r,r+c],U)}function g(v,d){t.uMiss.value=s&&U<tc[1]?1:0,!i&&!d&&(e.uA.value*=Math.exp(-v*14))}return{stamp:o,pin:l,caption:u,fade:h,start:p,end:g,reset(){s=!1,n.uA.value=0,U=9,e.uA.value=0}}}St();function wd(n,e,t){let{motion:i,man:U,shared:s,fx:a,audio:r,land:c}=n,{MAN:o,CONTACT:l}=e,u=Fe(),h=Fe(),p=!1;function g(f,y,m){p=!1,l.x=o.x-.26*f.side,i.prepare(f.move.motion,y),U.dodge.to=0,c.face(1),c.act(m?"idle":"ready")}function v(f,y,m,x,w,M,$){var Z;let{side:_,move:I,phase:R,night:b}=f,{window:N,cue:A,rush:T,swim:O}=I,H=W=>x<W&&m>=W,P=y.rear,k=y.hit-m,G=oe(0,P-.05,m),q=Math.min(1,Math.max(0,(m-P)/y.run));if(H(y.hit-y.ring)&&(r.play("cue",0,b?1.3:1,A),!M&&!$&&e.wait(I.answer,y.ring)),H(P)&&r.play("lunge",0,T[0],T[1]),O&&H(O[0])&&r.play("swim",0,O[1],O[2]),I.fake){let{caught:W,trick:ee}=y;if($)H(W+ee.swing)&&r.play("lunge",0,.5,1.55),H(W+ee.rush)&&r.play("lunge",0,1,.85);else if(!M){if(H(y.hit)&&e.poise(N.gap),-k>=N.gap&&-k<N.counter){let ae=(-k-N.gap)/(N.counter-N.gap);a.glint(e.opening(_),.045+.255*ae)}H(y.hit+N.counter)&&c.act("ready")}}i.attack({side:_,t:(Z=y.thrust)!=null?Z:m,R:P,a:G,e0:q,reach:I.reach,hit:y.hit,man:o,contact:l,window:N,trick:y.trick,caught:y.caught}),i.lidTo=b?1:m<.4?0:-.22*G,b||(s.uStorm.value=.5+.22*G+R.storm);let V=(m-(y.hit-y.ring))/y.ring,K=I.answer==="opposite";a.ring.position.set(K?_>0?-1.6:2.12:l.x,K?-3:l.y,11.4),a.uR.value=.235+.62*Math.pow(Math.max(0,1-V),1.15),a.uA.value=!b&&V>0&&!M&&!$?oe(0,.12,V)*(1-oe(1,1.1,V)):a.uA.value*Math.exp(-w*30),a.uNow.value=R.guided&&k<N.risk?1:0,b&&!p&&k<.3&&(p=!0,a.glint(c.tip(u).lerp(c.grip(h),.4)))}function d(f,y){let m=f.move.answer==="opposite";t.stamp(y+"@58",.95,y==="\u96AA",y==="\u7D76",m||f.move.fake?o.x-f.side*2:l.x+1.35*f.side,m?-1.08:-1.36,11.6)}return{prepare:g,advance:v,grade:d}}St();function Rd(n,e,t){let{u:i,shared:U,fx:s,audio:a,weapon:r,kick:c,man:o,land:l,motion:u}=n,{dodge:h}=o,{aimTo:p,IDLE_AIM:g,off:v,setOff:d,thrown:f}=u,{MAN:y,CONTACT:m,spark:x}=e,w=Fe();function M({side:T,night:O},H,P){u.recede(P),d(w.set(u.from.x,u.from.y,u.from.z).multiplyScalar(1-oe(.1,.7,P))),u.lidTo=+O,P>.3&&(h.to=0)}function $({side:T,end:O,night:H},P,k){u.recede(k),u.lidTo=H?1:k>.1&&k<.45?.7:0,f(k,O*1.05,T),p.set(8,6,16).lerp(g,oe(.3,.8,k)),u.jawTo=k<.4?.72:.1,u.headRate=k<.5?14:7}function _({night:T,hot:O,flow:H,tier:P},k){s.uA.value=0,O&&(i.uNight.value=.37*Math.min(1,k/.08)*(H?1:1-oe(.22,.5,k)),U.uCore.value=i.uNight.value),T&&P==="\u7D76"&&(i.uDim.value=Math.min(i.uDim.value,oe(.05,.6,k)))}function I(){i.uNight.value=U.uCore.value=0}function R({side:T,night:O,message:H,life:P,ink:k}){return o.lose(P),a.play("miss"),k?(c.set(0,-.35,0),e.freeze=.06):c.set(-.25,-.55,0),l.act("fall"),O&&s.cut(Fe(y.x,-2.6,11.4),-.9*T+Math.PI/2,!0,7,null,1),H&&t.stamp(H+"@58",.76,!0,!1,1,.3,11.6,!0),()=>{s.uSp.value=i.uFade.value=0}}function b({night:T,ink:O},H,P,k){let G=oe(.18,.95,P);w.set(u.from.x,u.from.y,u.from.z).multiplyScalar(1-G),d(w),u.recede(P),T?i.uFade.value=.8*oe(O,O+.05,P)*(1-oe(.62,1,P)):s.uSp.value=Math.max(0,Math.min(1,(P-O)/(1.05-O))),s.uA.value=0,h.to=0,u.jawTo=O?.1:Se(.6,.1,G),p.copy(g),u.headRate=7,u.lidTo=T?1:0}function N(T,O){T.n0=T.night?1:i.uNight.value,U.uBurst.value[T.armor]=.001,m.y=-2,x(!0),e.freeze=O.freeze,c.set(0,.4,0),a.play(r.sound,0,1.1,.7),a.play(r.chime,.1,1.2),T.night||(a.hush(.25,.2),a.play("night",.05,.8)),l.act("draw")}function A({side:T,n0:O},H,P,k){let G=oe(0,.56,P);v.x=Se(u.from.x,.52,G)+u.jolt.x,v.y=Se(u.from.y,-.84,G)+u.jolt.y,v.z=Se(u.from.z,-.4,G)+u.jolt.z,h.to=0,p.set(7,2,18),u.jawTo=.5,u.headRate=P<.6?12:5,u.lidTo=P>.12?1:0,s.uA.value=0,i.uNight.value=Se(O,1,Math.min(1,P/.2)),U.uCore.value=Math.max(U.uCore.value,oe(.05,.5,P)),P>.3&&(i.uDim.value*=Math.exp(-k*8))}return{withdraw:M,rebound:$,flash:_,clearFlash:I,lost:R,stagger:b,shatter:N,expose:A}}St();var wi=.452,Id=.05,Ki=[{x:-.056,size:.042,k:1},{x:.037,size:.031,k:.72},{x:.114,size:.025,k:.5},{x:.16,size:.012,k:0}],$d=.07,Dx=.176,nc={x:.04,w:.166,h:.064},Kx=[.52,.302];function Ed({sc:n,spine:e,N:t,fx:i,shared:U},s,a){let{bar:r}=i,c=R=>.5+R/U.uAsp.value,o=[],l=!1,u=0,h=0,p=0,g=null,v=!1,d=-9;function f(R,b){o=R,l=b,u=h=p=0,g=null,v=!1,d=-9,r.hide(),r.at=[l?.55:c(Ki[0].x),wi]}function y(R){let b=Math.cos(R),N=Math.sin(R),A=-9,T=12;for(let O=6;O<t-12;O++){let[H,P]=n(e.p[O]);if(H<.12||H>.88||P<.53)continue;let k=n(e.p[O-1]),G=n(e.p[O+1]),q=(G[0]-k[0])*U.uAsp.value,V=G[1]-k[1],K=Math.abs(q*N-V*b)/Math.hypot(q,V),Z=Math.max(0,1-Math.abs(O-d)/6);for(let ee of U.uScar.value)ee>=0&&(Z+=Math.max(0,1-Math.abs(ee*(t-1)-O)/3));let W=K-Z-.5*Math.abs(H-.5)-.6*Math.abs(P-.64);W>A&&(A=W,T=O)}return d=T}function m(R,b,N){return p=R,{k:y(o[R]),ang:o[R],t:0,dur:b,teach:N}}function x(R){let b=Math.max(0,Math.min(Ki.length-2,Math.floor(R))),N=Math.min(1,Math.max(0,R-b)),A=Ki[b],T=Ki[b+1];return{x:Se(A.x,T.x,N),size:Se(A.size,T.size,N),k:Se(A.k,T.k,N)}}function w(R,b,N){if(u=Math.min(1,Math.max(0,u+(v||p>=o.length?-N/.12:N/.3))),l){R&&(r.time.u.uP.value=R.t/R.dur),r.time.u.uTap.value=1;let A=R?Math.min(1,R.t/.1)*(1-oe(R.dur-.1,R.dur,R.t)):0;return r.show(r.time,A,r.at[0],wi,.074,.074)}g&&(g.t+=N),(!g||g.t>=$d)&&(h=Math.min(p,h+N/.08));for(let A of[r.wipe,r.under])r.show(A,u,c(nc.x),wi,nc.w,nc.h);for(let A=0;A<4;A++){let T=p+A,O=r.arrows[T%4];if(v||A>2||T>=o.length){r.show(O,0);continue}let H=x(T-h),P=!A;O.u.uTurn.value=o[T],O.u.uHot.value=0,O.u.uGo.value=P&&b&&R&&R.t<R.dur*.55?Se(-.1,1.25,R.t/.82%1):-1;let k=H.k*oe(.25+.2*A,.6+.2*A,u);r.show(O,P&&!R?k*.8:k,c(H.x),wi,H.size,H.size)}g&&g.t<g.life&&M(),r.time.u.uTap.value=0,R&&(r.time.u.uP.value=R.t/R.dur),r.show(r.time,R?Math.min(1,R.t/.08):0,c(Ki[0].x),wi,Id/.86,Id/.86)}function M(){let{i:R,ang:b,t:N,life:A,bad:T}=g,O=N/A,H=T?0:.02*O,P=r.arrows[R],{size:k}=Ki[0];P.u.uTurn.value=b,P.u.uGo.value=-1,P.u.uHot.value=+T,r.show(P,(1-O)*1.5,c(Ki[0].x+Math.cos(b)*H),wi+Math.sin(b)*H,k,k)}function $(R,b,N){let A=e.p[R.k].clone();A.z+=2.5,U.uScar.value[(b-1)%9]=R.k/(t-1),s.cutAt(A,R.k,R.ang,!1,6),g={i:p%4,ang:R.ang,t:0,life:$d,bad:!1},p++,N&&a.pin(N+"@110",.74,[c(Dx),wi],{stay:3})}function _(R,b){return Math.hypot((R-r.at[0])*innerWidth,(b-r.at[1])*innerHeight)<Math.max(64,innerWidth*.19)}function I(R){r.hide(),v=!0,l||(g={i:p%4,ang:o[p],t:0,life:.4,bad:!0}),a.pin(R+"@58",.95,[l?.55:.67,wi],{stay:.7})}return{begin:f,point:m,draw:w,near:_,slash:$,fail:I,hide:r.hide,tell:(R,b,N)=>a.caption(R,b,N,Kx)}}St();function Sd({shared:n,u:e,audio:t,sc:i,eye:U,motion:s}){let{setOff:a,aimTo:r,IDLE_AIM:c}=s,o=Fe();function l(g,v,d){a(o.set(s.from.x,s.from.y,s.from.z).multiplyScalar(1-oe(0,1,d))),r.copy(c),s.jawTo=.1,s.lidTo=d>.15?0:1,s.headRate=5,e.uDawn.value===0&&(e.uHit.value.set(...i(U(o))),t.hush(1.6,1.5)),e.uDawn.value=Math.max(1e-4,oe(.1,1.1,d)),n.uCore.value=1-oe(.1,.9,d)}function u(g,v,d){a(o.set(s.from.x,s.from.y,s.from.z).multiplyScalar(1-oe(0,1.1,d))),r.copy(c),s.jawTo=.02,s.lidTo=1,s.headRate=4,e.uNight.value=1,e.uDim.value=oe(.3,1.3,d),n.uCore.value=1-.5*oe(.3,1.3,d)}function h(){e.uDawn.value=e.uNight.value=n.uCore.value=0}function p(g){e.uDim.value=Se(e.uDim.value,1,1-Math.exp(-g*4)),n.uCore.value=Se(n.uCore.value,.5,1-Math.exp(-g*4)),e.uNight.value=1}return{brighten:l,darken:u,dawnEnd:h,night:p}}St();function Td(n,e,t){let{u:i,shared:U,land:s,fx:a,big:r,spine:c,N:o,motion:l,man:u,kick:h,audio:p,weapon:g,water:v,sc:d}=n,{off:f,aimTo:y}=l,m=Fe(),x=new Set(["stroke","strike"]);function w(q){q.last=-1,q.beats=q.timeline.filter(V=>x.has(V.do)).map(V=>V.t),q.from={...f},q.dark=0,t.reset(),a.slow=!0,a.uT.value=-1,i.uFlash.value=0;for(let V of a.cuts)V.uC.value=-1;r.forEach((V,K)=>{V.uA.value=0,q.name[K]&&(V.set(q.name[K]+"@150",.99),V.uGold.value=.92,V.m.position.z=11.6,V.anchor=[.875,.845-K*.074])}),p.hush(.1,.15),p.play("swim",0,1.2,.7),p.play("lunge",Math.max(0,q.wind-.24),1.1,.62)}function M(q,{name:V,face:K}){K&&s.face(K),s.act(V)}function $(q,V,K){let{peak:Z,wind:W}=q,ee=K-q.last,ae=oe(0,W,K),J=oe(V.to-.62,V.to-.12,K);q.stop&&K>=q.stop.t-.004&&(e.freeze=q.stop.hold,p.play("lunge",q.stop.hold,1.1,.5),q.stop=null),q.quake&&K>=q.quake.t&&(h.set(0,-q.quake.k,0),p.play("miss",0,.7,.7),q.quake=null),i.uNight.value=U.uCore.value=1;let Ue=q.last<0?0:q.dark*(1-.62*oe(.02,.05,ee))*(1-oe(.08,.26,ee));i.uDim.value=Math.max(.47*ae*(1-oe(q.beats[0],q.beats[0]+.14,K)),Ue,q.still||0),f.x=Se(q.from.x,V.head,ae),f.y=Se(q.from.y,-1.34,ae),f.z=Se(q.from.z,.16,ae),y.set(7,1,18),l.jawTo=.3,l.headRate=11,l.lidTo=1-oe(Z,Z+.06,K),u.dodge.to=0,_(q,K,J),a.uSpray.value.w=q.wet&&ee<.9?ee:-1,a.foam.visible=a.uSpray.value.w>=0,a.age.value=q.force&&ee<.62?ee:-1,a.debris.visible=a.age.value>=0}function _(q,V,K){if(a.wound.visible=!!q.gash,!q.gash)return;let Z=V-q.gash.t,W=q.fell?oe(q.fell,q.fell+.16,V):0;a.uSplash.value=1-Math.exp(-Z*34),a.uOpen.value=Math.min(1,Z/.045+.02)*(1-.35*oe(.1,.5,Z))*(1-Math.max(K,W)),a.wound.position.copy(c.p[q.gash.k]),a.wound.position.z+=1.5}function I(q,V,K,Z,W){return U.uHurtS.value=V,l.flinch(W,{side:K,force:Z,at:V})}function R(q,{t:V,x:K,y:Z,angle:W,size:ee,thin:ae,run:J}){q.last=V,q.angle=W,q.dark=1,a.cut(m.set(K,Z,11),W,!0,ee,null,2,ae,J),U.uBlade.value.set(...d(m),W),p.play(g.sound,0,.8,1.25)}function b(q,V){var Ie;let{x:K,y:Z,angle:W,size:ee,thin:ae,hold:J,at:Ue=.43,hurt:le="reel"}=V;q.last=V.t,q.dark=1;let Q=K===0?q.sd:K<0?1:-1,se=q.force=V.force*q.k;ee&&a.cut(m.set(K,Z,11),W,!0,ee,null,2,ae);let z=Math.round(Ue*(o-1));a.origin.value.copy(c.p[z]),a.origin.value.z+=2.5,a.power.value=se,a.age.value=0,a.debris.visible=!0,q.wet=!!V.wet,q.wet?(a.uSpray.value.copy(a.origin.value).setW(0),a.uSwash.value=V.wet):q.gash={k:z,t:V.t},a.wound.rotation.z=((Ie=W!=null?W:q.angle)!=null?Ie:.9)+.12,a.wound.scale.setScalar(2.3*se),i.uHit.value.set(...d(a.origin.value)),U.uHurt.value=1.4,q.stop={t:V.t+I(q,Ue,Q,se,le),hold:J},h.set(Q*.26,.34,0).multiplyScalar(se),p.play(g.sound,0,1.1,.86/V.force),p.play(g.chime,.05,V.force,.85),V.t===q.peak&&p.play("night",.02,1.1,.6)}function N(q,{t:V,name:K,quake:Z}){let W=l.flinch(K,{side:q.sd,force:q.k,at:.43});Z&&(q.fell=V),Z&&(q.quake={t:V+W,k:Z})}function A(q,V,K){q.still||p.hush(0,.12),q.still=K>=V.to?0:.001+.94*oe(V.from,V.from+.1,K)}function T(q,V,K){let Z=K-q.peak+.02,W=Z>0?.82*(1-Math.exp(-Z*15))+.18*oe(.05,.9,Z):0,ee=oe(0,q.wind*.8,K);U.uBanks.value.set(ee,W,oe(.5,1.15,Z),0),a.sea.visible=ee>0&&K<V.to}function O(q,V,K){i.uRift.value=.001+.86*oe(V.from,V.to,K)}function H(q,V,K){r.forEach((Z,W)=>{q.name[W]&&(Z.uA.value=oe(.01+W*.042,.085+W*.042,K)*(1-oe(V.to-.23,V.to-.03,K)))})}function P(q){var K;let V=(K={\u7D76:1,\u96AA:.5}[q.tier])!=null?K:.2;t.pin(q.tier+"@58",.72,[.875,.545],{seal:V,stay:1.15}),p.play("cue",0,.5,.8)}function k(){r.forEach(q=>q.uA.value=0),(s.facing<0||s.film.now.size!==1)&&(s.face(1),s.act("ready")),v.ebb(),a.slow=!1,a.age.value=-1,a.debris.visible=!1,i.uRift.value>0&&(i.uNight.value=0),U.uBanks.value.set(0,0,0,0),a.sea.visible=a.wound.visible=a.foam.visible=!1,a.uOpen.value=0,a.uSpray.value.w=-1,i.uRift.value=0}let{rise:G}=v;return{start:w,act:M,charge:$,stroke:R,strike:b,hurt:N,hush:A,clouds:T,waves:G,rift:O,inscription:H,return:P,close:k}}St();Qe();var Fd=7,bd=12,zr=[];for(let n=0;n<=Fd;n++)for(let e=0;e<bd;e++){let t=n/Fd*Math.PI,i=e/bd*Math.PI*2;zr.push([Math.sin(t)*Math.cos(i),Math.cos(t),Math.sin(t)*Math.sin(i)])}function _d(n){let e=[];return n.traverse(t=>{if(!t.isMesh)return;let{array:i,count:U}=t.geometry.attributes.position,s=zr.map(()=>[-1/0,0]);for(let r=0;r<U;r++){let c=i[r*3],o=i[r*3+1],l=i[r*3+2];for(let u=0;u<zr.length;u++){let[h,p,g]=zr[u],v=c*h+o*p+l*g;v>s[u][0]&&(s[u]=[v,r])}}let a=[...new Set(s.map(r=>r[1]))];e.push([t,a.map(r=>new D().fromArray(i,r*3))])}),e}St();var ic=Sn.h/Sn.w,Jx=13.08,Uc=.079,Yx=.105,Wx=.25,Qx=.2,Od={won:{rim:.025,foot:.037,open:1},lost:{rim:.1,foot:.1,open:1.16}};function qd({cam:n,head:e,land:t,spine:i,N:U,shared:s}){let a,r=Fe(),c=null,o=0;function l(f,y,m){y.updateWorldMatrix(!0,!1);for(let x of m){r.copy(x).applyMatrix4(y.matrixWorld).project(n);let w=r.x*.5*n.aspect,M=r.y*.5+.5;f.left=Math.min(f.left,w),f.right=Math.max(f.right,w),f.low=Math.min(f.low,M),f.top=Math.max(f.top,M)}return f}let u=()=>({left:9,right:-9,low:9,top:-9});function h(f){let{pos:y,count:m}=t.figure,x=Array.from({length:m()[0]},(w,M)=>Fe().fromArray(y,M*3));return l(f,t.man,x)}function p(f){let y=i.P.slice(U>>1).flatMap(({x:m,y:x,z:w,w:M})=>[Fe(m-M,x,w),Fe(m+M,x,w)]);return l({...f,low:9,top:-9},t.g.parent,y)}function g(){c&&(c=null,n.clearViewOffset(),t.fit(s.uAsp.value))}function v(f,y,m){if(g(),n.updateMatrixWorld(),f.crop!==void 0){m(f.lift,f.near,f.haze);let{crop:N,open:A}=f;return c={left:0,right:0,low:N-(A-1)*ic*.7,top:0,open:A,sky:N},d()}let{rim:x,foot:w,open:M}=y?Od.lost:Od.won,$=u();a!=null||(a=_d(e.g));for(let[N,A]of a)l($,N,A);let _=$.top+x,I=f.stay?Uc-w:Math.min(Qx+Uc-w,Math.max(Yx,_-ic*M));m(f.stay?0:(I+w-Uc)*Jx,f.near);let{left:R,right:b}=f.near?p(h($)):h($);return c={left:R-x*.5,right:b+x*.5,low:I,top:_,open:M,sky:Math.max(I,Wx)},d()}function d(){o=s.uAsp.value;let{left:f,right:y,low:m,top:x,open:w,sky:M}=c,$=Math.max(w,(y-f)/o,(x-m)/ic),_=Math.max(y/o-$/2,Math.min(f/o+$/2,0));return n.setViewOffset(o,1,(.5+_-$/2)*o,1-m+(M-1)*$,$*o,$),t.fit(o*$,o*_),M}return{set:v,clear:g,settle:d,stale:()=>!!c&&o!==s.uAsp.value}}function kd(n,e){let{u:t,fx:i,head:U,big:s,audio:a,weapon:r,tip:c,pop:o,card:l,shared:u,sc:h}=n,{put:p,take:g,raise:v}=e,d=qd(n),f=[0,0,1,1],y=R=>(R=Math.min(1,Math.max(0,R)),R<.5?4*R*R*R:1-(2-2*R)**3/2),m=!1,x,w;function M(){if(m=!1,l.step>=0){i.age.value=-1,i.debris.visible=!1,n.water.ebb(),u.uBanks.value.set(0,0,0,0),i.sea.visible=i.wound.visible=i.foam.visible=!1,i.uOpen.value=0,i.uSpray.value.w=-1,t.uRift.value=0,i.uT.value=-1;for(let R of i.cuts)R.uC.value=-1}l.hide(),v(0),n.veil.renderOrder=zn.veil,d.clear();for(let R of["uCard","uTint","uFade"])t[R].value=0;t.uFill.value=1,t.uRank.value=-2}function $({r:R,snap:b,items:N,fail:A,fresh:T,ahead:O}){m=!0;let H=b||g();p(H);let P=!!H.lift;n.veil.renderOrder=P?zn.haze:zn.veil,n.veil.scale.set(P?.68:1,P?.83:1,1),w=d.set(H,!R.won,v),s.forEach(k=>k.uA.value=0),i.pu.uA.value=i.uA.value=i.uSp.value=c.uA.value=o.uA.value=t.uFlash.value=t.uDim.value=t.uDawn.value=0,i.bar.hide(),R.won||t.uHit.value.set(...h(U.g.position)),t.uRank.value=x=R.rank,t.uNight.value=R.rank===3?1:0,u.uNightK.value=R.rank===3?1:0,u.uCore.value=R.rank===3?1:0,l.show(R,N,A,{fresh:T,ahead:O}),a.play("dawn",0,R.rank>0?1:.5)}function _(R,b){let{r:N,total:A}=R,T=.55;if(b<T){t.uFill.value=1.25*(1-y(b/T));return}m||$(R),d.stale()&&(w=d.settle());let O=y((b-T)/1.15);t.uCard.value=O,l.pic().forEach((Z,W)=>t.uRect.value.setComponent(W,Se(f[W],Z,O)));let H=Sn.h/Sn.w;t.uCrop.value.set(w,Se(1,H,O));let P=N.won?1.35:.78+.16*(1-N.next[1]/A);t.uFill.value=P*oe(T,T+1.7,b),t.uTint.value=N.rank===3||N.rank<1?1:Math.max(1e-4,oe(T+.7,T+2.1,b)),l.uA.value=oe(T+.8,T+1.3,b);let k=T+1.35,G=l.n,q=b<k?0:Math.min(G,1+Math.floor((b-k)/.07)),V=k+G*.07+.35,K=b>V+.95?15:b>V+.4?14:b>V?13:1;if(K>l.step||q>l.k){if(K<13&&q){let Z=l.list[q-1];a.play(Z.ult?r.sound:"cue",0,Z.ult?.5:.35,Z.t==="\u7D76"?1.7:Z.t==="\u96AA"?1.35:1)}else K===13&&(a.play(r.sound,0,.9,.6),a.play(r.chime,.05,N.rank>=2?1.3:.5));if(l.to(K,q),K===15)return!0}}function I(R){t.uRank.value=R?2:x,R&&t.uRect.value.set(9,9,1,1)}return{show:_,hide:M,aside:I,asks:l.asks,get staged(){return m}}}function Nd(n){let{fx:e,u:t,shared:i,land:U,motion:s,cam:a}=n,r=yd(a),c=xd(n),o={...n,man:c,kick:r.kick},l=gd(o),u=Md(o),h=Rd(o,l,u),p=Sd(o),g=Td(o,l,u),v=vd(o),d=kd(o,v),f={at:o.album.at,show(I){o.album.open||d.aside(!0),o.album.show(I)},hide(){o.album.open&&(o.album.hide(),d.aside(!1))}},y=0;function m(){l.stop(),g.close(),u.reset(),d.hide(),i.uBurst.value.set(0,0,0),i.uCrack.value.set(0,0,0),e.pu.uK.value=0,i.uScar.value.fill(-1);for(let I of["uRegrow","uCore","uHurt"])i[I].value=0;for(let I of["uNight","uDawn","uMiss","uDim","uFlash"])t[I].value=0;c.reset(),o.land.rest(),s.rest()}function x(I,{phase:R,active:b,breaking:N,h:A,crack:T,remaining:O}){let{armor:H,need:P}=R,k=i.uCrack.value;b?k[H]=Se(k[H],T,1-Math.exp(-I*9)):N&&A>.1&&(k[H]=0);let{pu:G}=e;G.uNn.value=P,G.uK.value=b?Se(G.uK.value,T*P,1-Math.exp(-I*8)):N?P:0,G.uA.value=Se(G.uA.value,b?1:0,1-Math.exp(-I*(b?7:14)));let q=o.big[0];if(b){q.anchor=null,q.set(O+"@50",.44);let V=i.uHud.value.w;q.m.position.set(-.455*12.67*a.aspect+.69,6.61+(V-.944)*12.67,11.6),q.uGold.value=+(!!R.night||e.uSp.value>0),q.uA.value=G.uA.value}else q.text.endsWith("@50")&&(q.uA.value=N?0:G.uA.value)}function w(I,R){let b=I;l.freeze>0&&(l.freeze-=I,b=I*.06),d.staged?b=I:(e.tick(e.slow?b:I),U.tick(b),e.uShow.value=Math.min(1,e.uShow.value+I*(e.uShow.value<.25?6:30)));let N=i.uBurst.value;for(let A of"xyz")N[A]>0&&(N[A]+=b);return l.advance(b),s.spring(b),c.spring(b),t.uFlash.value*=Math.exp(-b*9),u.start(b,R.night),i.uStorm.value=.5,x(b,R),b}function M(I,R,b){let{frozen:N,card:A,night:T,tilt:O,rate:H,follow:P}=b;if(T&&O&&p.night(R),u.end(R,A),e.uT.value>=0&&!A&&(e.uT.value+=R,e.uT.value>2&&(e.uT.value=-1)),d.staged){N&&(i.uTime.value+=I*.3);return}R*=H,y+=R,i.uTime.value=y,b.time=y,b.delay=b.reacting?.42*oe(.3,1,b.h)+.05:.42,r.update(y,I),s.update(R,I,b),c.update(R,I,y),l.follow(P)}function $(){o.draw(d.staged?i.uTime.value:y,d.staged)}function _({top:I,bottom:R,left:b,right:N,cramped:A}){t.uLift.value=A?Math.max(0,R-.11):0;let T=Math.min(.944,.965-I),[O,H,P]=T===.944?[.124,0,1]:[.006,.04,.62];i.uHud.value.set(O,T-H-t.uLift.value,P,T),o.card.fit({top:I,bottom:R,left:b,right:N,cramped:A}),o.album.fit({top:I,bottom:R,left:b,right:N})}return{reset:m,fit:_,lift:()=>t.uLift.value,start:w,end:M,draw:$,man:c,hit:l,text:u,guard:h,sky:p,special:g,card:d,album:f,attack:wd(o,l,u),chain:Ed(o,l,u),audio:o.audio,remember:s.remember,take:v.take,play:pd({hit:l,guard:h,light:p,special:g}),ready:()=>o.card.step>=15,async turn(I){await o.dress(I),await o.letters()},regroup(){e.pu.uK.value=0}}}var sc={};At(sc,{edge:()=>Bx,enter:()=>Xx});var jx=n=>[n.clientX/innerWidth,1-n.clientY/innerHeight];function Ad(n,e){let t=i=>{i.preventDefault(),e(...jx(i))};return n.addEventListener("pointerdown",t),()=>n.removeEventListener("pointerdown",t)}function Xx({canvas:n,game:e,stage:t}){return e.begin(!0),Ad(n,(i,U)=>e.tap(i,U-t.lift()))}var Bx=n=>({...n,bottom:Math.max(.2,n.bottom),right:Math.max(.17,n.right),cramped:!0});function Hd(n,e,t){let{fx:i,shared:U,paint:s,spine:a,head:r,card:c,album:o,sc:l,land:u}=n;window.__={...e,fx:i,shared:U,paint:s,spine:a,head:r,card:c,album:o,land:u,man:t.man,signs:[n.tip,n.pop,...n.big],sc:l,get FEED(){return e.feed()},who:()=>n.caption.beast.name,draw:t.draw,fit:t.fit}}var eM=dy.deferFeedReady(),Vr=new URLSearchParams(location.search),Gd=document.querySelector("canvas"),tM={feed:async()=>sc,detail:()=>import("./scenes/detail.js")},ac,rc,Yn,Rs,Is,oc=!1;async function Vd(){!Yn||ac===rc||(rc=ac,Rs==null||Rs(),Rs=null,Is=await tM[rc](),Yn.stage.fit(Is.edge(cc)),Rs=Is.enter(Yn))}var cc;dy.watchSafeArea(n=>{var s;let{left:e,top:t,right:i,bottom:U}=(s=n==null?void 0:n.safeArea)!=null?s:{left:innerWidth*.08,top:innerHeight*.126,right:innerWidth*.8,bottom:innerHeight*.75};cc={left:e/innerWidth,top:t/innerHeight,right:1-i/innerWidth,bottom:1-U/innerHeight},Is&&Yn.stage.fit(Is.edge(cc))});dy.onLifecycleChange(n=>{var e;oc=!n.visible,Yn==null||Yn.stage.audio.sleep(oc),ac=(e=n.scene)!=null?e:"feed",Vd()});async function nM(){let n=kc(),e=Vc(n),t=await PU(Tn.beasts[0]),i=await fd(Gd,Vr,t.beast.body,{weapon:Xi,acts:Ei.acts},{ranks:Si.map(u=>u.name),han:Mn,words:ai}),U=Vr.has("beast")?[Vr.get("beast")]:Tn.beasts,s=ZU(n,U);await i.dress(s===t.id?t:await PU(s));let{motions:a,hurts:r}=i.motion;ji(Rc(Ei,{motions:a,hurts:r,sounds:i.audio.names,figure:i.land.names,cues:ec}));let c=Nd(i),o=Au(c,{progress:n,save:e,line:U,books:await zc()});Hd(i,o,c),Yn={canvas:Gd,game:o,stage:c},addEventListener("pointerup",c.audio.unlock),await Vd(),i.warmup(c.draw),eM();let l=i.rest();Vr.has("still")?(await l,c.draw(),window.__ready=!0):requestAnimationFrame(Pd)}var zd=0;function Pd(n){requestAnimationFrame(Pd);let e=Math.min(.04,(n-zd)/1e3||.016);zd=n,!oc&&(Yn.game.step(e),Yn.stage.draw(),window.__ready=!0)}nM();
