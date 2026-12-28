var Dd=Object.create;var Gr=Object.defineProperty;var Vd=Object.getOwnPropertyDescriptor;var zd=Object.getOwnPropertyNames;var Zd=Object.getPrototypeOf,Kd=Object.prototype.hasOwnProperty;var ut=n=>e=>{var t=n[e];if(t)return t();throw new Error("Module not found in bundle: "+e)};var je=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var cn=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Rt=(n,e)=>{for(var t in e)Gr(n,t,{get:e[t],enumerable:!0})},Jd=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let U of zd(e))!Kd.call(n,U)&&U!==t&&Gr(n,U,{get:()=>e[U],enumerable:!(i=Vd(e,U))||i.enumerable});return n};var ln=(n,e,t)=>(t=n!=null?Dd(Zd(n)):{},Jd(e||!n||!n.__esModule?Gr(t,"default",{value:n,enumerable:!0}):t,n));var Jr={};Rt(Jr,{default:()=>rp});var rp,Wr=je(()=>{rp={name:"\u5DF4\u86C7",aliases:["\u4FEE\u86C7"],source:"\u6D77\u5185\u5357\u7D93",quote:"\u5DF4\u86C7\u98DF\u8C61 \u4E09\u6B73\u800C\u51FA\u5176\u9AA8",traits:[["\u5F62","\u9752\u9EC3\u8D64\u9ED1 \u4E00\u8AAC\u9ED1\u8EAB\u9752\u9996"],["\u5C45","\u6D77\u5185\u5357\u5883 \u7280\u725B\u4E4B\u897F"],["\u80FD","\u4E00\u53E3\u541E\u8C61 \u4E09\u5E74\u624D\u5410\u51FA\u9AA8"],["\u7528","\u541B\u5B50\u670D\u98DF \u5FC3\u8179\u7121\u75C5"]],lore:["\u5DF4\u86C7\u98DF\u8C61 \u4E09\u6B73\u800C\u51FA\u5176\u9AA8","\u541B\u5B50\u670D\u4E4B \u7121\u5FC3\u8179\u4E4B\u75BE","\u5176\u70BA\u86C7 \u9752\u9EC3\u8D64\u9ED1","\u4E00\u66F0\u9ED1\u86C7\u9752\u9996 \u5728\u7280\u725B\u897F"],body:"zhulong",head:"dragon",look:{horns:0,mane:0,whisker:0,spike:0,tuft:.35,fin:0,girth:1.35,red:.6,dark:.65,gild:0},lives:3,phases:[{id:"cloud",armor:"x",deck:["bite","bite","tail","bite"],pace:.92,guided:!0,fixed:!0,storm:0,bed:.25},{id:"wave",armor:"y",deck:["feint","tail","bite","feint","tail"],pace:.83,fixed:!0,night:!0,storm:.05,bed:.1},{id:"sky",armor:"z",deck:["bite","feint","bite","tail","feint","bite"],pace:.73,storm:.25,bed:.1}],poses:[{at:[.43,.78,13.6],back:[-.1,1.7,-4.6],roll:0,bow:0,offset:.09},{at:[.03,1.22,15.2],back:[2.5,1.3,-4.8],roll:-.42,bow:1.3,offset:.61},{at:[.88,1.22,16.6],back:[.9,2.2,-7],roll:.3,bow:-2,offset:.09}],nightSpeed:.92,nightWeight:1.5}});var Br={};Rt(Br,{default:()=>ap});var ap,Yr=je(()=>{ap={name:"\u61C9\u9F8D",aliases:["\u5E94\u9F99"],source:"\u5927\u8352\u6771\u7D93",quote:"\u65F1\u800C\u70BA\u61C9\u9F8D\u4E4B\u72C0 \u4E43\u5F97\u5927\u96E8",traits:[["\u5F62","\u9F8D\u8EAB\u6709\u7FFC \u898B\u90ED\u749E\u6CE8"],["\u5C45","\u5927\u8352\u6771\u5317 \u5F8C\u53BB\u5357\u65B9"],["\u80FD","\u84C4\u6C34\u884C\u96E8 \u6240\u5230\u4E4B\u8655\u591A\u96E8"],["\u4E8B","\u52A9\u9EC3\u5E1D\u6BBA\u86A9\u5C24 \u53C8\u6BBA\u5938\u7236"]],lore:["\u5927\u8352\u6771\u5317\u9685\u4E2D","\u6709\u5C71\u540D\u66F0\u51F6\u7281\u571F\u4E18 \u61C9\u9F8D\u8655\u5357\u6975","\u6BBA\u86A9\u5C24\u8207\u5938\u7236 \u4E0D\u5F97\u5FA9\u4E0A","\u6545\u4E0B\u6578\u65F1 \u65F1\u800C\u70BA\u61C9\u9F8D\u4E4B\u72C0","\u4E43\u5F97\u5927\u96E8"],body:"zhulong",head:"dragon",look:{horns:1.25,mane:.6,whisker:1.2,spike:1,tuft:1.3,fin:1.8,girth:.95,red:.15,dark:0,gild:.9},lives:3,phases:[{id:"cloud",armor:"x",deck:["tail","bite","tail"],pace:.95,night:!0,guided:!0,fixed:!0,storm:.3,bed:.25},{id:"wave",armor:"y",deck:["bite","feint","tail","bite"],pace:.86,fixed:!0,storm:0,bed:.1},{id:"sky",armor:"z",deck:["tail","feint","bite","tail","feint"],pace:.76,night:!0,storm:.35,bed:.1}],poses:[{at:[.43,.78,13.6],back:[-.1,1.7,-4.6],roll:0,bow:0,offset:.09},{at:[.03,1.22,15.2],back:[2.5,1.3,-4.8],roll:-.42,bow:1.3,offset:.61},{at:[.88,1.22,16.6],back:[.9,2.2,-7],roll:.3,bow:-2,offset:.09}],nightSpeed:.92,nightWeight:1.5}});var Qr={};Rt(Qr,{default:()=>op});var op,Xr=je(()=>{op={name:"\u71ED\u9F8D",aliases:["\u70DB\u9F99"],source:"\u5927\u8352\u5317\u7D93",quote:"\u5176\u7791\u4E43\u6666 \u5176\u8996\u4E43\u660E",traits:[["\u5F62","\u4EBA\u9762\u86C7\u8EAB \u901A\u9AD4\u8D64\u7D05"],["\u5C45","\u897F\u5317\u6D77\u5916 \u8D64\u6C34\u4EE5\u5317 \u7AE0\u5C3E\u5C71"],["\u6027","\u4E0D\u98DF\u4E0D\u5BE2\u4E0D\u606F \u80FD\u62DB\u98A8\u96E8"]],power:{name:"\u7791\u76EE",does:"\u958B\u773C\u5929\u4EAE \u9589\u773C\u5929\u9ED1",quote:"\u5176\u7791\u4E43\u6666 \u5176\u8996\u4E43\u660E",show:"shut"},verses:{\u6B98:[["\u773C\u4F5C\u660F\u660E","\u90ED\u749E\u300A\u71ED\u9F8D\u8B9A\u300B"],["\u9748\u602A\u4EBA\u83AB\u6E2C","\u8607\u6E19\u300A\u8B8A\u5F8B\u300B"],["\u65E5\u5B89\u4E0D\u5230 \u71ED\u9F8D\u4F55\u7167","\u5C48\u539F\u300A\u5929\u554F\u300B"],["\u71ED\u9F8D\u9C57\u7532\u5F35","\u6BB5\u6210\u5F0F\u300A\u89C0\u5C71\u71C8\u300B"],["\u78E8\u7259\u792A\u722A\u8D77\u5716\u5357","\u5F35\u61B2\u300A\u71ED\u9F8D\u884C\u300B"],["\u5149\u66DC\u7336\u65E6\u958B","\u674E\u767D\u300A\u5317\u98A8\u884C\u300B"],["\u71ED\u9F8D\u7A69\u81E5\u6991\u6851\u6D32","\u937E\u5927\u6E90\u300A\u4E2D\u79CB\u73A9\u6708\u61B6\u820A\u6E38\u300B"]],\u80FD:[["\u71ED\u9F8D\u672A\u80AF\u5FD9","\u9673\u8207\u7FA9\u300A\u590F\u65E5\u300B"],["\u71ED\u9F8D\u5BE1\u8272","\u9867\u6CC1\u300A\u6211\u884C\u81EA\u6771\u300B"],["\u71ED\u9F8D\u68F2\u5BD2\u9580","\u674E\u767D\u300A\u5317\u98A8\u884C\u300B"],["\u71ED\u9F8D\u4E2D\u5929\u9032\u7121\u529B","\u738B\u5B89\u77F3\u300A\u6B21\u97FB\u4FE1\u90FD\u516C\u300B"],["\u71ED\u9F8D\u4F46\u6068\u5929\u96E3\u591C","\u675C\u6FEC\u300A\u521D\u805E\u9419\u8239\u9F13\u5439\u6B4C\u300B"],["\u570D\u8457\u4E00\u689D\u71ED\u9F8D","\u5B54\u5C1A\u4EFB\u300A\u6843\u82B1\u6247\u300B"]],\u5999:[["\u71ED\u9F8D\u4F4E\u9996\u7109\u80FD\u70BA","\u5B6B\u5143\u8861\u300A\u65E5\u5165\u884C\u300B"],["\u71ED\u9F8D\u5782\u982D\u706B\u9F20\u6F5B","\u694A\u5B97\u6FC2\u300A\u5929\u5C71\u96EA\u6B4C\u300B"],["\u71ED\u9F8D\u929C\u65E5\u6D77\u98A8\u98C4","\u6731\u5F5D\u5C0A\u300A\u5922\u6E38\u5929\u53F0\u6B4C\u300B"],["\u7591\u662F\u71ED\u9F8D\u7136","\u5B5F\u6D69\u7136\u300A\u540C\u5F35\u5C07\u858A\u9580\u89C0\u71C8\u300B"],["\u721B\u516E\u82E5\u71ED\u9F8D","\u8B1D\u60E0\u9023\u300A\u96EA\u8CE6\u300B"],["\u71ED\u9F8D\u929C\u5149\u4EE5\u7167\u7269","\u674E\u767D\u300A\u5927\u9D6C\u8CE6\u300B"]],\u795E:[["\u543E\u5C07\u65AC\u9F8D\u8DB3","\u674E\u8CC0\u300A\u82E6\u665D\u77ED\u300B"],["\u71ED\u9F8D\u5B89\u5728\u54C9","\u738B\u9022\u300A\u79CB\u591C\u5606\u300B"],["\u71ED\u9F8D\u5954\u5929\u8862","\u795D\u5141\u660E\u300A\u6C88\u61A4\u300B"],["\u71ED\u9F8D\u6EC5\u7130\u65BC\u937E\u5C71\u4E4B\u4E0A","\u674E\u5B50\u537F\u300A\u8208\u5510\u5BFA\u8056\u5BB9\u745E\u5149\u8CE6\u300B"],["\u71ED\u9F8D\u97DC\u666F","\u738B\u52C3\u300A\u6DE8\u6167\u5BFA\u7891\u300B"],["\u6B61\u8072\u88CF \u71ED\u9F8D\u929C\u8000","\u8D99\u4F76\u300A\u6EFF\u5EAD\u82B3\u300B"]],\u9038:[["\u56BC\u9F8D\u8089","\u674E\u8CC0\u300A\u82E6\u665D\u77ED\u300B"],["\u901F\u71ED\u9F8D\u4EE4\u57F7\u70AC\u516E","\u5F35\u8861\u300A\u601D\u7384\u8CE6\u300B"],["\u8AB0\u508D\u660F\u8862\u99D5\u71ED\u9F8D","\u8B5A\u7528\u4E4B\u300A\u611F\u61F7\u5448\u6240\u77E5\u300B"],["\u61F8\u4EE5\u5169\u76EE\u4EE3\u71ED\u9F8D","\u5F90\u5BF6\u5584\u300A\u916C\u6E6F\u6D77\u79CB\u5100\u90E8\u300B"],["\u4F7F\u71ED\u9F8D\u4EE5\u8F1D\u6F84","\u9B4F\u5B5D\u6587\u5E1D\u300A\u5F14\u6BB7\u6BD4\u5E72\u6587\u300B"],["\u91CD\u5149\u91CD\u8F2A\u958B\u842C\u570B","\u5F35\u61B2\u300A\u71ED\u9F8D\u884C\u300B"]]},know:[["\u71ED\u9F8D\u958B\u773C\u662F\u767D\u5929 \u9589\u773C\u662F\u9ED1\u591C","\u8996\u70BA\u665D \u7791\u70BA\u591C","\u300A\u6D77\u5916\u5317\u7D93\u300B"],["\u71ED\u9F8D\u5439\u6C23\u662F\u51AC\u5929 \u547C\u6C23\u662F\u590F\u5929","\u5439\u70BA\u51AC \u547C\u70BA\u590F","\u300A\u6D77\u5916\u5317\u7D93\u300B"],["\u71ED\u9F8D\u5F9E\u4E0D\u5598\u6C23 \u4E00\u5598\u6C23\u5C31\u8D77\u98A8","\u4E0D\u606F \u606F\u70BA\u98A8","\u300A\u6D77\u5916\u5317\u7D93\u300B"],["\u71ED\u9F8D\u4EBA\u81C9\u86C7\u8EAB \u8EAB\u9577\u4E00\u5343\u91CC","\u8EAB\u9577\u5343\u91CC \u4EBA\u9762\u86C7\u8EAB","\u300A\u6D77\u5916\u5317\u7D93\u300B"],["\u71ED\u9F8D\u53C8\u53EB\u71ED\u9670 \u662F\u937E\u5C71\u7684\u5C71\u795E","\u937E\u5C71\u4E4B\u795E \u540D\u66F0\u71ED\u9670","\u300A\u6D77\u5916\u5317\u7D93\u300B"],["\u71ED\u9F8D\u7684\u5169\u96BB\u773C\u775B \u662F\u8C4E\u8457\u9577\u7684","\u76F4\u76EE \u76EE\u5F9E\u4E5F","\u90ED\u749E\u6CE8\u300A\u5927\u8352\u5317\u7D93\u300B"],["\u71ED\u9F8D\u80FD\u628A\u98A8\u96E8\u53EB\u4F86","\u4E0D\u98DF\u4E0D\u5BE2\u4E0D\u606F \u98A8\u96E8\u662F\u8B01","\u300A\u5927\u8352\u5317\u7D93\u300B"],["\u71ED\u9F8D\u7167\u4EAE\u4E5D\u91CD\u5E7D\u6697 \u56E0\u6B64\u5F97\u540D","\u662F\u71ED\u4E5D\u9670 \u662F\u8B02\u71ED\u9F8D","\u300A\u5927\u8352\u5317\u7D93\u300B"],["\u71ED\u9F8D\u4F4F\u7684\u5730\u65B9 \u592A\u967D\u7167\u4E0D\u5230","\u853D\u65BC\u59D4\u7FBD\u4E4B\u5C71 \u4E0D\u898B\u65E5","\u300A\u6DEE\u5357\u5B50\u300B"],["\u71ED\u9F8D\u96D6\u7136\u53EB\u9F8D \u537B\u6C92\u6709\u811A","\u5176\u795E\u4EBA\u9762\u9F8D\u8EAB\u800C\u7121\u8DB3","\u300A\u6DEE\u5357\u5B50\u300B"],["\u6709\u6E05\u4EE3\u5B78\u8005\u8AAC \u71ED\u9F8D\u5C31\u662F\u592A\u967D","\u71ED\u9F8D\u5373\u65E5\u4E4B\u540D","\u300A\u7678\u5DF3\u5B58\u7A3F\u300B"],["\u6709\u73FE\u4EE3\u5B78\u8005\u8AAC \u71ED\u9F8D\u5C31\u662F\u6975\u5149","\u4E00\u5BB6\u4E4B\u8A00","\u5F35\u660E\u83EF\u300A\u71ED\u9F8D\u548C\u5317\u6975\u5149\u300B"]],lore:["\u897F\u5317\u6D77\u4E4B\u5916 \u8D64\u6C34\u4E4B\u5317","\u6709\u7AE0\u5C3E\u5C71 \u6709\u795E \u4EBA\u9762\u86C7\u8EAB\u800C\u8D64","\u76F4\u76EE\u6B63\u4E58 \u5176\u7791\u4E43\u6666 \u5176\u8996\u4E43\u660E","\u4E0D\u98DF\u4E0D\u5BE2\u4E0D\u606F \u98A8\u96E8\u662F\u8B01","\u662F\u71ED\u4E5D\u9670 \u662F\u8B02\u71ED\u9F8D"],body:"zhulong",head:"face",look:{horns:1,mane:1,whisker:1,spike:1,tuft:1,fin:1,girth:1,red:2,dark:0,gild:0},lives:3,phases:[{id:"cloud",armor:"x",deck:["bite","tail","bite"],pace:1,guided:!0,fixed:!0,storm:0,bed:.25},{id:"wave",armor:"y",deck:["feint","bite","tail","bite"],pace:.9,fixed:!0,storm:.05,bed:.1},{id:"sky",armor:"z",deck:["bite","feint","tail","feint","bite"],pace:.8,night:!0,storm:.1,bed:.1}],poses:[{at:[.43,.78,13.6],back:[-.1,1.7,-4.6],roll:0,bow:0,offset:.09},{at:[.03,1.22,15.2],back:[2.5,1.3,-4.8],roll:-.42,bow:1.3,offset:.61},{at:[.88,1.22,16.6],back:[.9,2.2,-7],roll:.3,bow:-2,offset:.09}],nightSpeed:.92,nightWeight:1.5}});var wc={};Rt(wc,{default:()=>cp});var cp,$c=je(()=>{cp={bite:{name:"\u541E\u8C61",answer:"center",weight:6,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.2,.8],warp:.07},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"lunge",reach:1,show:"block",still:"front",cue:1,rush:[1,1],fail:"\u5931\u65BC\u541E\u8C61"},tail:{name:"\u6372\u5C3E",answer:"opposite",weight:7,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.42,.58],warp:.12},rear:.95,teachRear:1.35,run:.46,teachRun:.46,recover:.72,motion:"sweep",reach:1,show:"evade",still:"near",cue:.72,rush:[1,.85],swim:[.12,.8,1.3],fail:"\u5931\u65BC\u6372\u5C3E"},feint:{name:"\u4F6F\u541E",answer:"counter",fake:!0,weight:7,window:{gap:.11,sharp:.27,counter:.46,release:.75,risk:.15,zone:[.42,.58]},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"bluff",reach:.8,show:"reply",still:"high",cue:1.45,rush:[.6,1],fail:"\u5931\u65BC\u4F6F\u541E"}}});var Ec={};Rt(Ec,{default:()=>lp});var lp,Sc=je(()=>{lp={bite:{name:"\u4FEF\u885D",answer:"center",weight:6,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.2,.8],warp:.07},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"lunge",reach:1,show:"block",still:"front",cue:1,rush:[1,1],fail:"\u5931\u65BC\u4FEF\u885D"},tail:{name:"\u6372\u96F2",answer:"opposite",weight:7,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.42,.58],warp:.12},rear:.95,teachRear:1.35,run:.46,teachRun:.46,recover:.72,motion:"sweep",reach:1,show:"evade",still:"near",cue:.72,rush:[1,.85],swim:[.12,.8,1.3],fail:"\u5931\u65BC\u6372\u96F2"},feint:{name:"\u65F1\u96F7",answer:"counter",fake:!0,weight:7,window:{gap:.11,sharp:.27,counter:.46,release:.75,risk:.15,zone:[.42,.58]},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"bluff",reach:.8,show:"reply",still:"high",cue:1.45,rush:[.6,1],fail:"\u5931\u65BC\u65F1\u96F7"}}});var _c={};Rt(_c,{default:()=>up});var up,Rc=je(()=>{up={bite:{name:"\u64B2\u54AC",answer:"center",weight:6,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.2,.8],warp:.07},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"lunge",reach:1,show:"block",still:"front",cue:1,rush:[1,1],fail:"\u5931\u65BC\u64B2\u54AC"},tail:{name:"\u6383\u5C3E",answer:"opposite",weight:7,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.42,.58],warp:.12},rear:.95,teachRear:1.35,run:.46,teachRun:.46,recover:.72,motion:"sweep",reach:1,show:"evade",still:"near",cue:.72,rush:[1,.85],swim:[.12,.8,1.3],fail:"\u5931\u65BC\u6383\u5C3E"},feint:{name:"\u4F7F\u8A50",answer:"counter",fake:!0,weight:7,window:{gap:.11,sharp:.27,counter:.46,release:.75,risk:.15,zone:[.42,.58]},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"bluff",reach:.8,show:"reply",still:"high",cue:1.45,rush:[.6,1],fail:"\u5931\u65BC\u4F7F\u8A50"}}});var Tc={};Rt(Tc,{default:()=>hp});var hp,Ic=je(()=>{hp={base:{at:[0,0],hip:[10,738],lean:-2,twist:[0,0],head:0,hand:[-50,296],sword:28,len:.86,plane:[0,1],off:[-100,325],feet:[28,0,-28,0],toe:[0,0],veil:0,glow:1,size:1,body:"idle",arm:"long",rest:"tuck",hold:0,flex:1,over:!1,face:1},idle:{then:"idle",keys:[{t:.35,body:"idle",arm:"long",rest:"tuck",hip:[10,750],lean:-.8,hand:[-72,343],sword:-52,len:.86,off:[-98,328]},{t:1.7,hip:[10,744],lean:-1.6,twist:[1,-2],hand:[-71,340],sword:-50},{t:3.1,hip:[10,750],lean:-.8,twist:[0,0],hand:[-72,343],sword:-52}]},ready:{then:"ready",keys:[{t:.3},{t:1.1,hip:[10,730],lean:-1,twist:[1,-3],hand:[-48,292],sword:31},{t:1.9,hip:[10,738],lean:-2,twist:[0,0],hand:[-50,296],sword:28}]},brace:{beat:.7,keys:[{t:.7,e:"soft",hip:[2,722],lean:-4,twist:[-4,-14],hand:[-58,300],sword:-14,feet:[28,0,-22,0]},{t:.95,e:"out",hip:[0,714],twist:[-5,-17],hand:[-60,304],sword:-20}]},shift:{beat:.7,keys:[{t:.7,hip:[30,722],lean:-5,twist:[5,-8],hand:[-59,292],sword:14,feet:[28,0,-16,0],toe:[-14,0]}]},block:{beat:.1,then:"ready",trail:[.02,.12],keys:[{t:.03,e:"line",hip:[0,726],hand:[-58,284],sword:14,lean:-3,twist:[-3,-12],len:.86},{t:.1,e:"out",body:"hit",arm:"over",rest:"lift",hold:-56,hip:[96,712],lean:8,twist:[6,12],hand:[78,236],sword:159,len:.92},{t:.19,e:"out",at:[-34,0],hip:[76,646],lean:13,twist:[8,2],head:-3,hand:[92,205],sword:170,feet:[-30,0,6,0]},{t:.42,e:"soft",at:[-20,0],hip:[98,706],lean:5,twist:[2,10],head:0,hand:[74,244],sword:146,feet:[-44,0,-8,0]},{t:.56,e:"soft",at:[0,0],hip:[52,742],lean:1,twist:[0,4],hand:[12,246],sword:82,feet:[28,0,-28,0]},{t:.561,e:"line",body:"idle",arm:"long",rest:"tuck",hold:0,hip:[52,722],hand:[22,254],len:.86,off:[-100,325]},{t:.8,e:"out",at:[0,0],hip:[10,738],lean:-2,twist:[0,0],hand:[-50,296],sword:28,len:.86,off:[-100,325],feet:[28,0,-28,0]}]},evade:{beat:.1,then:"ready",trail:[.1,.26],keys:[{t:.1,e:"line",body:"idle",arm:"long",rest:"low",flex:-1,hip:[26,536],lean:-18,twist:[-10,-36],head:2,hand:[204,340],sword:186,len:.95,plane:[0,.9],off:[-140,295],feet:[-150,0,0,0]},{t:.26,e:"snap",flex:1,hip:[62,524],lean:-20,twist:[14,28],head:1,hand:[322,390],sword:350,len:1.02,plane:[0,.34],off:[-160,300]},{t:.5,e:"soft",hip:[40,630],lean:-12,twist:[6,16],head:0,hand:[334,334],sword:366,off:[-140,298],feet:[-150,0,0,0]},{t:.88,e:"soft",rest:"tuck",hip:[10,738],lean:-2,twist:[0,0],hand:[310,296],sword:388,len:.86,plane:[0,1],off:[-100,325],feet:[28,0,-28,0]}]},whiff:{beat:.07,trail:[.065,.225,.85],keys:[{t:.07,e:"soft",hip:[2,700],lean:-4,twist:[-3,-12],hand:[-54,280],sword:6},{t:.15,e:"out",body:"hit",arm:"over",rest:"lift",hold:-56,hip:[96,716],lean:7,twist:[6,12],hand:[78,244],sword:154,len:.92},{t:.29,e:"out",body:"idle",arm:"long",rest:"low",hold:0,flex:-1,hip:[54,600],lean:-20,twist:[-10,-34],head:4,hand:[206,338],sword:194,off:[-150,292],feet:[-60,0,30,0]},{t:.52,e:"soft",hip:[84,566],lean:-26,head:8,hand:[208,340],sword:199,toe:[-20,0]},{t:.72,e:"soft",hip:[66,610],lean:-20,head:6,hand:[210,334],sword:194,toe:[-8,0]}]},reply:{then:"ready",trail:[.11,.245,.8],keys:[{t:.11,e:"soft",body:"idle",arm:"long",rest:"low",hip:[-12,690],lean:5,twist:[6,28],hand:[-42,250],sword:60,len:.97,off:[-130,298],glow:1.55},{t:.23,e:"out",body:"after",at:[148,0],hip:[140,590],lean:4,twist:[-10,-24],head:-4,hand:[54,338],sword:70,len:1.1,off:[-150,290],feet:[-70,0,84,0],toe:[-14,0]},{t:.4,e:"out",at:[154,0],hip:[136,580],twist:[-10,-28],hand:[52,334],sword:72,feet:[-76,0,78,0],glow:1},{t:.6,e:"soft",at:[40,0],hip:[66,730],lean:6,twist:[0,-6],head:0,hand:[14,300],sword:42,len:.96,feet:[-12,0,-38,0],toe:[0,0]},{t:.601,e:"line",body:"idle",rest:"tuck",hip:[66,701],lean:2,hand:[17,306],off:[-100,325]},{t:.84,e:"out",at:[0,0],hip:[10,738],lean:-2,twist:[0,0],hand:[-50,296],sword:28,len:.86,feet:[28,0,-28,0]}]},fall:{keys:[{t:.09,e:"out",body:"idle",arm:"long",rest:"low",off:[-140,295],at:[-70,30],hip:[-10,640],lean:17,twist:[6,24],head:14,hand:[-29,260],sword:20,feet:[0,40,60,10]},{t:.26,e:"in",body:"down",arm:"prop",rest:"hang",at:[-40,0],hip:[-56,470],lean:-14,twist:[0,0],head:7,hand:[0,298],sword:-90,len:1,off:[-106,500],feet:[-30,0,0,0],toe:[-30,0]},{t:.5,e:"out",at:[-34,0],hip:[-56,490],lean:-10,head:13,hand:[-2,300]}]},draw:{trail:[.02,.2],keys:[{t:.2,e:"out",body:"idle",arm:"long",rest:"low",hip:[26,748],lean:3,twist:[-6,-24],hand:[44,278],sword:72,len:.95,off:[-134,298],feet:[28,0,-28,0]},{t:.7,e:"soft",hip:[10,735],lean:-1,twist:[2,6],hand:[-48,298],sword:6,len:.88,off:[-112,300]}]},cut0:{then:"ready",trail:[.1,.24],keys:[{t:.1,e:"soft",arm:"long",flex:-1,rest:"low",hip:[-10,722],lean:2,twist:[-12,-40],hand:[218,330],sword:198,len:.96,off:[-150,292],feet:[26,0,-34,0]},{t:.2,e:"snap",flex:1,twist:[18,32],hip:[36,722],lean:3,hand:[362,338],sword:-8,len:1,plane:[0,.35],off:[-158,296],toe:[-16,0]},{t:.5,e:"out",hip:[40,716],lean:2,twist:[20,38],hand:[354,334],sword:-20,off:[-150,298]}]},cut1:{then:"ready",trail:[.1,.24],keys:[{t:.1,e:"soft",arm:"long",over:!0,flex:-1,rest:"low",hip:[-12,705],lean:-3,twist:[-10,-36],hand:[-99,330],sword:222,len:.98,plane:[30,1],off:[-112,300],feet:[26,0,-34,0]},{t:.2,e:"snap",over:!1,flex:1,hip:[34,742],lean:4,twist:[14,24],head:2,hand:[50,338],sword:412,len:1,plane:[30,.75],off:[-138,298],toe:[-16,0]},{t:.5,e:"out",hip:[32,748],lean:6,twist:[16,30],head:3,hand:[56,334],sword:424,off:[-146,296]}]},cut4:{then:"ready",trail:[.1,.24],keys:[{t:.1,e:"soft",arm:"long",rest:"low",hip:[36,730],lean:-2,twist:[12,40],hand:[8,336],sword:12,len:.95,plane:[0,.35],off:[-128,300],feet:[26,0,-34,0]},{t:.2,e:"snap",flex:-1,hip:[-18,712],lean:1,twist:[-16,-32],hand:[200,345],sword:180,len:1.08,plane:[0,.8],off:[-86,300],toe:[0,16]},{t:.5,e:"out",hip:[-20,704],lean:2,twist:[-18,-38],hand:[202,340],sword:186}]},cut6:{then:"ready",trail:[.1,.24],keys:[{t:.1,e:"soft",body:"hit",arm:"over",rest:"lift",hold:1,hip:[46,744],lean:7,twist:[6,28],hand:[92,250],sword:166,len:.95,plane:[90,.7],feet:[26,0,-34,0],toe:[-10,-10]},{t:.2,e:"snap",body:"idle",arm:"long",rest:"low",hold:0,hip:[18,690],lean:-8,twist:[-8,-24],hand:[-54,340],sword:-56,len:1,off:[-148,296],toe:[-18,0]},{t:.5,e:"out",hip:[18,698],lean:-6,twist:[-8,-28],sword:-60}]},sever:{then:"ready",trail:[.46,.6],keys:[{t:.22,e:"soft",body:"idle",arm:"long",rest:"low",flex:-1,hold:0,at:[-190,0],size:1.45,hip:[-30,600],lean:-10,twist:[-8,-32],hand:[206,335],sword:188,len:.95,plane:[0,1],off:[-140,295],feet:[-80,0,50,0]},{t:.46,e:"out",at:[-280,0],size:1.7,hip:[-46,560],lean:-13,twist:[-12,-42],hand:[204,342],sword:192,feet:[-104,0,64,0]},{t:.55,e:"snap",body:"after",arm:"long",rest:"low",flex:1,at:[-230,0],hip:[90,640],lean:14,twist:[14,26],head:-6,hand:[391,338],sword:388,len:1.05,plane:[28,.5],off:[-148,300],feet:[-154,0,14,0]},{t:.95,e:"out",size:1.74,hip:[100,622],lean:11,twist:[16,34],sword:384,hand:[389,338]},{t:1.12,e:"back",hip:[80,640],hand:[336,320],sword:340,lean:8,twist:[10,20],head:0},{t:1.5,e:"soft",at:[-150,0],size:1.45,twist:[4,8],sword:338,feet:[-90,0,30,0]},{t:1.85,e:"soft",at:[0,0],size:1,body:"idle",arm:"long",rest:"tuck",plane:[0,1],hip:[10,738],lean:-2,twist:[0,0],hand:[310,296],sword:388,len:.86,off:[-100,325],feet:[28,0,-28,0]}]},surge:{then:"ready",trail:[[.2,.36],[.5,.72],[1,1.18]],keys:[{t:.2,e:"soft",body:"idle",arm:"long",rest:"low",flex:-1,at:[-120,0],size:1.34,hip:[-36,590],lean:-10,twist:[-12,-40],hand:[206,340],sword:190,len:.95,plane:[0,1],off:[-140,295],feet:[-60,0,30,0]},{t:.32,e:"snap",flex:1,at:[-60,0],size:1.42,hip:[40,536],lean:-17,twist:[14,28],off:[-160,300],hand:[325,360],sword:342,len:1.08,plane:[-8,.4],feet:[-120,0,120,0]},{t:.5,e:"soft",hip:[50,556],lean:-14,twist:[10,36],hand:[346,332],sword:366,plane:[0,.6]},{t:.7,e:"snap",face:-1,body:"after",arm:"long",rest:"low",at:[-40,0],size:1.52,hip:[130,640],lean:12,twist:[12,26],head:-4,hand:[22,338],sword:18,plane:[18,.6],len:1.08,off:[-148,290],feet:[-20,0,220,0]},{t:.9,e:"soft",body:"after",arm:"long",rest:"low",hip:[40,560],lean:8,twist:[4,10],head:0,hand:[70,334],sword:92,plane:[0,1],feet:[-60,0,60,0]},{t:1,e:"in",face:1,body:"idle",arm:"long",rest:"low",flex:-1,at:[-90,0],size:1.5,hip:[-20,560],lean:-12,twist:[-10,-34],hand:[214,345],sword:214,plane:[0,1],off:[-140,295],feet:[-60,0,60,0]},{t:1.12,e:"snap",body:"after",arm:"long",rest:"low",flex:1,at:[-20,190],size:1.7,hip:[60,762],lean:4,twist:[8,20],head:3,hand:[432,326],sword:436,len:1.1,off:[-104,306],feet:[60,-30,-70,30],toe:[-30,-34]},{t:1.4,e:"out",at:[-10,210],sword:442,hip:[56,760]},{t:1.62,e:"in",at:[0,0],hip:[40,540],lean:4,twist:[0,6],head:0,size:1.5,feet:[-60,0,60,0],toe:[0,0],sword:400,hand:[400,310]},{t:2,e:"soft",size:1,body:"idle",arm:"long",rest:"tuck",at:[0,0],plane:[0,1],hip:[10,738],lean:-2,twist:[0,0],hand:[310,296],sword:388,len:.86,off:[-100,325],feet:[28,0,-28,0]}]},dawn:{then:"ready",trail:[.95,1.08,.7],keys:[{t:.14,e:"soft",body:"idle",arm:"long",rest:"low",at:[-120,0],size:1.25,hip:[0,650],lean:-6,twist:[-4,-14],hand:[-62,300],sword:-30,len:.95,off:[-140,295],feet:[-20,0,20,0]},{t:.4,e:"soft",body:"after",arm:"up",rest:"low",at:[-220,0],size:1.5,hip:[70,730],lean:12,twist:[4,14],head:5,hand:[78,243],sword:92,len:1.08,off:[-112,300],feet:[-30,0,20,0],glow:1.3},{t:.54,e:"soft",body:"hit",arm:"over",rest:"lift",hold:1,size:1.56,hip:[40,560],lean:6,twist:[6,20],head:3,hand:[86,246],sword:108,plane:[90,.6],feet:[-60,0,60,0],glow:1.7},{t:.8,e:"out",at:[-245,1150],size:1.66,hip:[30,790],lean:12,twist:[8,26],head:6,hand:[92,248],sword:104,feet:[70,40,-90,130],toe:[-40,-46],veil:1},{t:.93,e:"line",at:[-245,1210],lean:14,head:8,sword:112},{t:1.03,e:"in",body:"idle",arm:"long",rest:"low",hold:0,at:[-340,0],size:1.72,hip:[70,526],lean:-22,twist:[-8,-26],head:0,off:[-160,300],hand:[-50,400],sword:-56,plane:[90,.4],len:1.1,feet:[-160,0,130,0],toe:[0,0],veil:0},{t:1.5,e:"out",hip:[74,514],lean:-23,twist:[-8,-30],sword:-58,glow:1},{t:1.86,e:"soft",body:"after",arm:"long",rest:"low",at:[-200,0],size:1.35,hip:[90,660],lean:14,twist:[0,-8],head:3,hand:[-30,330],sword:-22,plane:[0,1],feet:[-60,0,40,0]},{t:2.2,e:"soft",at:[0,0],size:1,body:"idle",arm:"long",rest:"tuck",hip:[10,738],lean:-2,twist:[0,0],head:0,hand:[-50,296],sword:28,len:.86,off:[-100,325],feet:[28,0,-28,0]}]}}});function ts(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]).toLowerCase()}function Kt(n,e,t){return Math.max(e,Math.min(t,n))}function $0(n,e){return(n%e+e)%e}function ma(n,e,t){return(1-t)*n+t*e}function bl(n){return(n&n-1)===0&&n!==0}function Ja(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function HU(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function _u(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function rr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function E0(){let n=rr("canvas");return n.style.display="block",n}function zU(n){n in Fl||(Fl[n]=!0,console.warn(n))}function gU(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function va(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ya(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?ar.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ma(n,e,t,i,U){for(let s=0,a=n.length-3;s<=a;s+=3){bi.fromArray(n,s);let r=U.x*Math.abs(bi.x)+U.y*Math.abs(bi.y)+U.z*Math.abs(bi.z),c=e.dot(bi),o=t.dot(bi),l=i.dot(bi);if(Math.max(-Math.max(c,o,l),Math.min(c,o,l))>r)return!1}return!0}function ba(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function q0(n,e,t,i,U,s,a,r){let c;if(e.side===sn?c=i.intersectTriangle(a,s,U,!0,r):c=i.intersectTriangle(U,s,a,e.side===yi,r),c===null)return null;Js.copy(r),Js.applyMatrix4(n.matrixWorld);let o=t.ray.origin.distanceTo(Js);return o<t.near||o>t.far?null:{distance:o,point:Js.clone(),object:n}}function Ws(n,e,t,i,U,s,a,r,c,o){n.getVertexPosition(r,aU),n.getVertexPosition(c,oU),n.getVertexPosition(o,cU);let l=q0(n,e,t,i,aU,oU,cU,Ks);if(l){U&&(Vs.fromBufferAttribute(U,r),zs.fromBufferAttribute(U,c),Zs.fromBufferAttribute(U,o),l.uv=fU.getInterpolation(Ks,aU,oU,cU,Vs,zs,Zs,new Ke)),s&&(Vs.fromBufferAttribute(s,r),zs.fromBufferAttribute(s,c),Zs.fromBufferAttribute(s,o),l.uv1=fU.getInterpolation(Ks,aU,oU,cU,Vs,zs,Zs,new Ke),l.uv2=l.uv1),a&&(zl.fromBufferAttribute(a,r),Zl.fromBufferAttribute(a,c),Kl.fromBufferAttribute(a,o),l.normal=fU.getInterpolation(Ks,aU,oU,cU,zl,Zl,Kl,new K),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let u={a:r,b:c,c:o,normal:new K,materialIndex:0};fU.getNormal(aU,oU,cU,u.normal),l.face=u}return l}function RU(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let U=n[t][i];U&&(U.isColor||U.isMatrix3||U.isMatrix4||U.isVector2||U.isVector3||U.isVector4||U.isTexture||U.isQuaternion)?U.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=U.clone():Array.isArray(U)?e[t][i]=U.slice():e[t][i]=U}}return e}function Xt(n){let e={};for(let t=0;t<n.length;t++){let i=RU(n[t]);for(let U in i)e[U]=i[U]}return e}function H0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Tu(n){return n.getRenderTarget()===null?n.outputColorSpace:rt.workingColorSpace}function Iu(){let n=null,e=!1,t=null,i=null;function U(s,a){t(s,a),i=n.requestAnimationFrame(U)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(U),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Z0(n,e){let t=e.isWebGL2,i=new WeakMap;function U(o,l){let u=o.array,h=o.usage,d=u.byteLength,g=n.createBuffer();n.bindBuffer(l,g),n.bufferData(l,u,h),o.onUploadCallback();let v;if(u instanceof Float32Array)v=n.FLOAT;else if(u instanceof Uint16Array)if(o.isFloat16BufferAttribute)if(t)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=n.SHORT;else if(u instanceof Uint32Array)v=n.UNSIGNED_INT;else if(u instanceof Int32Array)v=n.INT;else if(u instanceof Int8Array)v=n.BYTE;else if(u instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function s(o,l,u){let h=l.array,d=l._updateRange,g=l.updateRanges;if(n.bindBuffer(u,o),d.count===-1&&g.length===0&&n.bufferSubData(u,0,h),g.length!==0){for(let v=0,p=g.length;v<p;v++){let f=g[v];t?n.bufferSubData(u,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count):n.bufferSubData(u,f.start*h.BYTES_PER_ELEMENT,h.subarray(f.start,f.start+f.count))}l.clearUpdateRanges()}d.count!==-1&&(t?n.bufferSubData(u,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):n.bufferSubData(u,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),i.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=i.get(o);l&&(n.deleteBuffer(l.buffer),i.delete(o))}function c(o,l){if(o.isGLBufferAttribute){let h=i.get(o);(!h||h.version<o.version)&&i.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}o.isInterleavedBufferAttribute&&(o=o.data);let u=i.get(o);if(u===void 0)i.set(o,U(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(u.buffer,o,l),u.version=o.version}}return{get:a,remove:r,update:c}}function Sg(n,e,t,i,U,s,a){let r=new nt(0),c=s===!0?0:1,o,l,u=null,h=0,d=null;function g(p,f){let y=!1,m=f.isScene===!0?f.background:null;m&&m.isTexture&&(m=(f.backgroundBlurriness>0?t:e).get(m)),m===null?v(r,c):m&&m.isColor&&(v(m,1),y=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),m&&(m.isCubeTexture||m.mapping===gr)?(l===void 0&&(l=new we(new QU(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:RU(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,$,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),U.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=rt.getTransfer(m.colorSpace)!==ht,(u!==m||h!==m.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,d=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new we(new Jt(2,2),new $e({name:"BackgroundMaterial",uniforms:RU(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),U.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,o.material.toneMapped=rt.getTransfer(m.colorSpace)!==ht,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||d!==n.toneMapping)&&(o.material.needsUpdate=!0,u=m,h=m.version,d=n.toneMapping),o.layers.enableAll(),p.unshift(o,o.geometry,o.material,0,0,null))}function v(p,f){p.getRGB(Ys,Tu(n)),i.buffers.color.setClear(Ys.r,Ys.g,Ys.b,f,a)}return{getClearColor:function(){return r},setClearColor:function(p,f=1){r.set(p),c=f,v(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,v(r,c)},render:g}}function _g(n,e,t,i){let U=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,r={},c=p(null),o=c,l=!1;function u(R,N,L,C,q){let H=!1;if(a){let A=v(C,L,N);o!==A&&(o=A,d(o.object)),H=f(R,C,L,q),H&&y(R,C,L,q)}else{let A=N.wireframe===!0;(o.geometry!==C.id||o.program!==L.id||o.wireframe!==A)&&(o.geometry=C.id,o.program=L.id,o.wireframe=A,H=!0)}q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(H||l)&&(l=!1,I(R,N,L,C),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function h(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function d(R){return i.isWebGL2?n.bindVertexArray(R):s.bindVertexArrayOES(R)}function g(R){return i.isWebGL2?n.deleteVertexArray(R):s.deleteVertexArrayOES(R)}function v(R,N,L){let C=L.wireframe===!0,q=r[R.id];q===void 0&&(q={},r[R.id]=q);let H=q[N.id];H===void 0&&(H={},q[N.id]=H);let A=H[C];return A===void 0&&(A=p(h()),H[C]=A),A}function p(R){let N=[],L=[],C=[];for(let q=0;q<U;q++)N[q]=0,L[q]=0,C[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:C,object:R,attributes:{},index:null}}function f(R,N,L,C){let q=o.attributes,H=N.attributes,A=0,G=L.getAttributes();for(let W in G)if(G[W].location>=0){let z=q[W],ee=H[W];if(ee===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(ee=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(ee=R.instanceColor)),z===void 0||z.attribute!==ee||ee&&z.data!==ee.data)return!0;A++}return o.attributesNum!==A||o.index!==C}function y(R,N,L,C){let q={},H=N.attributes,A=0,G=L.getAttributes();for(let W in G)if(G[W].location>=0){let z=H[W];z===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(z=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(z=R.instanceColor));let ee={};ee.attribute=z,z&&z.data&&(ee.data=z.data),q[W]=ee,A++}o.attributes=q,o.attributesNum=A,o.index=C}function m(){let R=o.newAttributes;for(let N=0,L=R.length;N<L;N++)R[N]=0}function x(R){E(R,0)}function E(R,N){let L=o.newAttributes,C=o.enabledAttributes,q=o.attributeDivisors;L[R]=1,C[R]===0&&(n.enableVertexAttribArray(R),C[R]=1),q[R]!==N&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,N),q[R]=N)}function $(){let R=o.newAttributes,N=o.enabledAttributes;for(let L=0,C=N.length;L<C;L++)N[L]!==R[L]&&(n.disableVertexAttribArray(L),N[L]=0)}function S(R,N,L,C,q,H,A){A===!0?n.vertexAttribIPointer(R,N,L,q,H):n.vertexAttribPointer(R,N,L,C,q,H)}function I(R,N,L,C){if(i.isWebGL2===!1&&(R.isInstancedMesh||C.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let q=C.attributes,H=L.getAttributes(),A=N.defaultAttributeValues;for(let G in H){let W=H[G];if(W.location>=0){let V=q[G];if(V===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),V!==void 0){let z=V.normalized,ee=V.itemSize,oe=t.get(V);if(oe===void 0)continue;let Z=oe.buffer,re=oe.type,le=oe.bytesPerElement,X=i.isWebGL2===!0&&(re===n.INT||re===n.UNSIGNED_INT||V.gpuType===gu);if(V.isInterleavedBufferAttribute){let Ue=V.data,P=Ue.stride,Se=V.offset;if(Ue.isInstancedInterleavedBuffer){for(let de=0;de<W.locationSize;de++)E(W.location+de,Ue.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let de=0;de<W.locationSize;de++)x(W.location+de);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let de=0;de<W.locationSize;de++)S(W.location+de,ee/W.locationSize,re,z,P*le,(Se+ee/W.locationSize*de)*le,X)}else{if(V.isInstancedBufferAttribute){for(let Ue=0;Ue<W.locationSize;Ue++)E(W.location+Ue,V.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Ue=0;Ue<W.locationSize;Ue++)x(W.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ue=0;Ue<W.locationSize;Ue++)S(W.location+Ue,ee/W.locationSize,re,z,ee*le,ee/W.locationSize*Ue*le,X)}}else if(A!==void 0){let z=A[G];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(W.location,z);break;case 3:n.vertexAttrib3fv(W.location,z);break;case 4:n.vertexAttrib4fv(W.location,z);break;default:n.vertexAttrib1fv(W.location,z)}}}}$()}function M(){O();for(let R in r){let N=r[R];for(let L in N){let C=N[L];for(let q in C)g(C[q].object),delete C[q];delete N[L]}delete r[R]}}function w(R){if(r[R.id]===void 0)return;let N=r[R.id];for(let L in N){let C=N[L];for(let q in C)g(C[q].object),delete C[q];delete N[L]}delete r[R.id]}function T(R){for(let N in r){let L=r[N];if(L[R.id]===void 0)continue;let C=L[R.id];for(let q in C)g(C[q].object),delete C[q];delete L[R.id]}}function O(){k(),l=!0,o!==c&&(o=c,d(o.object))}function k(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:O,resetDefaultState:k,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:m,enableAttribute:x,disableUnusedAttributes:$}}function Rg(n,e,t,i){let U=i.isWebGL2,s;function a(l){s=l}function r(l,u){n.drawArrays(s,l,u),t.update(u,s,1)}function c(l,u,h){if(h===0)return;let d,g;if(U)d=n,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](s,l,u,h),t.update(u,s,h)}function o(l,u,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<h;g++)this.render(l[g],u[g]);else{d.multiDrawArraysWEBGL(s,l,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v];t.update(g,s,1)}}this.setMode=a,this.render=r,this.renderInstances=c,this.renderMultiDraw=o}function Tg(n,e,t){let i;function U(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",r=t.precision!==void 0?t.precision:"highp",c=s(r);c!==r&&(console.warn("THREE.WebGLRenderer:",r,"not supported, using",c,"instead."),r=c);let o=a||e.has("WEBGL_draw_buffers"),l=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),f=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),m=h>0,x=a||e.has("OES_texture_float"),E=m&&x,$=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:o,getMaxAnisotropy:U,getMaxPrecision:s,precision:r,logarithmicDepthBuffer:l,maxTextures:u,maxVertexTextures:h,maxTextureSize:d,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:m,floatFragmentTextures:x,floatVertexTextures:E,maxSamples:$}}function Ig(n){let e=this,t=null,i=0,U=!1,s=!1,a=new Ui,r=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||U;return U=h,i=u.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=l(u,h,0)},this.setState=function(u,h,d){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,f=n.get(u);if(!U||g===null||g.length===0||s&&!p)s?l(null):o();else{let y=s?0:i,m=y*4,x=f.clippingState||null;c.value=x,x=l(g,h,m,d);for(let E=0;E!==m;++E)x[E]=t[E];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(u,h,d,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let f=d+v*4,y=h.matrixWorldInverse;r.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let m=0,x=d;m!==v;++m,x+=4)a.copy(u[m]).applyMatrix4(y,r),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function bg(n){let e=new WeakMap;function t(a,r){return r===Da?a.mapping=xU:r===Va&&(a.mapping=MU),a}function i(a){if(a&&a.isTexture){let r=a.mapping;if(r===Da||r===Va)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let o=new Xa(c.height/2);return o.fromEquirectangularTexture(n,a),e.set(a,o),a.addEventListener("dispose",U),t(o.texture,a.mapping)}else return null}}return a}function U(a){let r=a.target;r.removeEventListener("dispose",U);let c=e.get(r);c!==void 0&&(e.delete(r),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function Fg(n){let e=[],t=[],i=[],U=n,s=n-dU+1+Jl.length;for(let a=0;a<s;a++){let r=Math.pow(2,U);t.push(r);let c=1/r;a>n-dU?c=Jl[a-n+dU-1]:a===0&&(c=0),i.push(c);let o=1/(r-2),l=-o,u=1+o,h=[l,l,u,l,u,u,l,l,u,u,l,u],d=6,g=6,v=3,p=2,f=1,y=new Float32Array(v*g*d),m=new Float32Array(p*g*d),x=new Float32Array(f*g*d);for(let $=0;$<d;$++){let S=$%3*2/3-1,I=$>2?0:-1,M=[S,I,0,S+2/3,I,0,S+2/3,I+1,0,S,I,0,S+2/3,I+1,0,S,I+1,0];y.set(M,v*g*$),m.set(h,p*g*$);let w=[$,$,$,$,$,$];x.set(w,f*g*$)}let E=new ft;E.setAttribute("position",new gt(y,v)),E.setAttribute("uv",new gt(m,p)),E.setAttribute("faceIndex",new gt(x,f)),e.push(E),U>dU&&U--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Yl(n,e,t){let i=new Nn(n,e,t);return i.texture.mapping=gr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qs(n,e,t,i,U){n.viewport.set(e,t,i,U),n.scissor.set(e,t,i,U)}function Ag(n,e,t){let i=new Float32Array(Ni),U=new K(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:U}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:rn,depthTest:!1,depthWrite:!1})}function Ql(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:rn,depthTest:!1,depthWrite:!1})}function Xl(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ro(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rn,depthTest:!1,depthWrite:!1})}function Ro(){return`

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
	`}function kg(n){let e=new WeakMap,t=null;function i(r){if(r&&r.isTexture){let c=r.mapping,o=c===Da||c===Va,l=c===xU||c===MU;if(o||l)if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let u=e.get(r);return t===null&&(t=new dr(n)),u=o?t.fromEquirectangular(r,u):t.fromCubemap(r,u),e.set(r,u),u.texture}else{if(e.has(r))return e.get(r).texture;{let u=r.image;if(o&&u&&u.height>0||l&&u&&U(u)){t===null&&(t=new dr(n));let h=o?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,h),r.addEventListener("dispose",s),h.texture}else return null}}}return r}function U(r){let c=0,o=6;for(let l=0;l<o;l++)r[l]!==void 0&&c++;return c===o}function s(r){let c=r.target;c.removeEventListener("dispose",s);let o=e.get(c);o!==void 0&&(e.delete(c),o.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Ng(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let U;switch(i){case"WEBGL_depth_texture":U=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":U=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":U=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":U=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:U=n.getExtension(i)}return e[i]=U,U}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let U=t(i);return U===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),U}}}function Og(n,e,t,i){let U={},s=new WeakMap;function a(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);for(let g in h.morphAttributes){let v=h.morphAttributes[g];for(let p=0,f=v.length;p<f;p++)e.remove(v[p])}h.removeEventListener("dispose",a),delete U[h.id];let d=s.get(h);d&&(e.remove(d),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function r(u,h){return U[h.id]===!0||(h.addEventListener("dispose",a),U[h.id]=!0,t.memory.geometries++),h}function c(u){let h=u.attributes;for(let g in h)e.update(h[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let v=d[g];for(let p=0,f=v.length;p<f;p++)e.update(v[p],n.ARRAY_BUFFER)}}function o(u){let h=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let m=0,x=y.length;m<x;m+=3){let E=y[m+0],$=y[m+1],S=y[m+2];h.push(E,$,$,S,S,E)}}else if(g!==void 0){let y=g.array;v=g.version;for(let m=0,x=y.length/3-1;m<x;m+=3){let E=m+0,$=m+1,S=m+2;h.push(E,$,$,S,S,E)}}else return;let p=new(_u(h)?_U:SU)(h,1);p.version=v;let f=s.get(u);f&&e.remove(f),s.set(u,p)}function l(u){let h=s.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&o(u)}else o(u);return s.get(u)}return{get:r,update:c,getWireframeAttribute:l}}function Cg(n,e,t,i){let U=i.isWebGL2,s;function a(d){s=d}let r,c;function o(d){r=d.type,c=d.bytesPerElement}function l(d,g){n.drawElements(s,g,r,d*c),t.update(g,s,1)}function u(d,g,v){if(v===0)return;let p,f;if(U)p=n,f="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](s,g,r,d*c,v),t.update(g,s,v)}function h(d,g,v){if(v===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<v;f++)this.render(d[f]/c,g[f]);else{p.multiDrawElementsWEBGL(s,g,0,r,d,0,v);let f=0;for(let y=0;y<v;y++)f+=g[y];t.update(f,s,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function Lg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,r){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=r*(s/3);break;case n.LINES:t.lines+=r*(s/2);break;case n.LINE_STRIP:t.lines+=r*(s-1);break;case n.LINE_LOOP:t.lines+=r*s;break;case n.POINTS:t.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function U(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:U,update:i}}function qg(n,e){return n[0]-e[0]}function Hg(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Gg(n,e,t){let i={},U=new Float32Array(8),s=new WeakMap,a=new Ze,r=[];for(let o=0;o<8;o++)r[o]=[o,0];function c(o,l,u){let h=o.morphTargetInfluences;if(e.isWebGL2===!0){let d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=d!==void 0?d.length:0,v=s.get(l);if(v===void 0||v.count!==g){let R=function(){O.dispose(),s.delete(l),l.removeEventListener("dispose",R)};v!==void 0&&v.texture.dispose();let y=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,E=l.morphAttributes.position||[],$=l.morphAttributes.normal||[],S=l.morphAttributes.color||[],I=0;y===!0&&(I=1),m===!0&&(I=2),x===!0&&(I=3);let M=l.attributes.position.count*I,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*w*4*g),O=new cr(T,M,w,g);O.type=mi,O.needsUpdate=!0;let k=I*4;for(let N=0;N<g;N++){let L=E[N],C=$[N],q=S[N],H=M*w*4*N;for(let A=0;A<L.count;A++){let G=A*k;y===!0&&(a.fromBufferAttribute(L,A),T[H+G+0]=a.x,T[H+G+1]=a.y,T[H+G+2]=a.z,T[H+G+3]=0),m===!0&&(a.fromBufferAttribute(C,A),T[H+G+4]=a.x,T[H+G+5]=a.y,T[H+G+6]=a.z,T[H+G+7]=0),x===!0&&(a.fromBufferAttribute(q,A),T[H+G+8]=a.x,T[H+G+9]=a.y,T[H+G+10]=a.z,T[H+G+11]=q.itemSize===4?a.w:1)}}v={count:g,texture:O,size:new Ke(M,w)},s.set(l,v),l.addEventListener("dispose",R)}let p=0;for(let y=0;y<h.length;y++)p+=h[y];let f=l.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",f),u.getUniforms().setValue(n,"morphTargetInfluences",h),u.getUniforms().setValue(n,"morphTargetsTexture",v.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let d=h===void 0?0:h.length,g=i[l.id];if(g===void 0||g.length!==d){g=[];for(let m=0;m<d;m++)g[m]=[m,0];i[l.id]=g}for(let m=0;m<d;m++){let x=g[m];x[0]=m,x[1]=h[m]}g.sort(Hg);for(let m=0;m<8;m++)m<d&&g[m][1]?(r[m][0]=g[m][0],r[m][1]=g[m][1]):(r[m][0]=Number.MAX_SAFE_INTEGER,r[m][1]=0);r.sort(qg);let v=l.morphAttributes.position,p=l.morphAttributes.normal,f=0;for(let m=0;m<8;m++){let x=r[m],E=x[0],$=x[1];E!==Number.MAX_SAFE_INTEGER&&$?(v&&l.getAttribute("morphTarget"+m)!==v[E]&&l.setAttribute("morphTarget"+m,v[E]),p&&l.getAttribute("morphNormal"+m)!==p[E]&&l.setAttribute("morphNormal"+m,p[E]),U[m]=$,f+=$):(v&&l.hasAttribute("morphTarget"+m)===!0&&l.deleteAttribute("morphTarget"+m),p&&l.hasAttribute("morphNormal"+m)===!0&&l.deleteAttribute("morphNormal"+m),U[m]=0)}let y=l.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",U)}}return{update:c}}function Pg(n,e,t,i){let U=new WeakMap;function s(c){let o=i.render.frame,l=c.geometry,u=e.get(c,l);if(U.get(u)!==o&&(e.update(u),U.set(u,o)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),U.get(c)!==o&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),U.set(c,o))),c.isSkinnedMesh){let h=c.skeleton;U.get(h)!==o&&(h.update(),U.set(h,o))}return u}function a(){U=new WeakMap}function r(c){let o=c.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:s,dispose:a}}function FU(n,e,t){let i=n[0];if(i<=0||i>0)return n;let U=e*t,s=jl[U];if(s===void 0&&(s=new Float32Array(U),jl[U]=s),e!==0){i.toArray(s,0);for(let a=1,r=0;a!==e;++a)r+=t,n[a].toArray(s,r)}return s}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yr(n,e){let t=eu[e];t===void 0&&(t=new Int32Array(e),eu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Dg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Vg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function zg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function Zg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function Kg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(kt(t,i))return;iu.set(i),n.uniformMatrix2fv(this.addr,!1,iu),Nt(t,i)}}function Jg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(kt(t,i))return;nu.set(i),n.uniformMatrix3fv(this.addr,!1,nu),Nt(t,i)}}function Wg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(kt(t,i))return;tu.set(i),n.uniformMatrix4fv(this.addr,!1,tu),Nt(t,i)}}function Bg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Yg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function Qg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function Xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function jg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function iv(n,e,t){let i=this.cache,U=t.allocateTextureUnit();i[0]!==U&&(n.uniform1i(this.addr,U),i[0]=U);let s=this.type===n.SAMPLER_2D_SHADOW?Fu:bu;t.setTexture2D(e||s,U)}function Uv(n,e,t){let i=this.cache,U=t.allocateTextureUnit();i[0]!==U&&(n.uniform1i(this.addr,U),i[0]=U),t.setTexture3D(e||ku,U)}function sv(n,e,t){let i=this.cache,U=t.allocateTextureUnit();i[0]!==U&&(n.uniform1i(this.addr,U),i[0]=U),t.setTextureCube(e||Nu,U)}function rv(n,e,t){let i=this.cache,U=t.allocateTextureUnit();i[0]!==U&&(n.uniform1i(this.addr,U),i[0]=U),t.setTexture2DArray(e||Au,U)}function av(n){switch(n){case 5126:return Dg;case 35664:return Vg;case 35665:return zg;case 35666:return Zg;case 35674:return Kg;case 35675:return Jg;case 35676:return Wg;case 5124:case 35670:return Bg;case 35667:case 35671:return Yg;case 35668:case 35672:return Qg;case 35669:case 35673:return Xg;case 5125:return jg;case 36294:return ev;case 36295:return tv;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}function ov(n,e){n.uniform1fv(this.addr,e)}function cv(n,e){let t=FU(e,this.size,2);n.uniform2fv(this.addr,t)}function lv(n,e){let t=FU(e,this.size,3);n.uniform3fv(this.addr,t)}function uv(n,e){let t=FU(e,this.size,4);n.uniform4fv(this.addr,t)}function hv(n,e){let t=FU(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fv(n,e){let t=FU(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dv(n,e){let t=FU(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function pv(n,e){n.uniform1iv(this.addr,e)}function mv(n,e){n.uniform2iv(this.addr,e)}function gv(n,e){n.uniform3iv(this.addr,e)}function vv(n,e){n.uniform4iv(this.addr,e)}function yv(n,e){n.uniform1uiv(this.addr,e)}function xv(n,e){n.uniform2uiv(this.addr,e)}function Mv(n,e){n.uniform3uiv(this.addr,e)}function wv(n,e){n.uniform4uiv(this.addr,e)}function $v(n,e,t){let i=this.cache,U=e.length,s=yr(t,U);kt(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==U;++a)t.setTexture2D(e[a]||bu,s[a])}function Ev(n,e,t){let i=this.cache,U=e.length,s=yr(t,U);kt(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==U;++a)t.setTexture3D(e[a]||ku,s[a])}function Sv(n,e,t){let i=this.cache,U=e.length,s=yr(t,U);kt(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==U;++a)t.setTextureCube(e[a]||Nu,s[a])}function _v(n,e,t){let i=this.cache,U=e.length,s=yr(t,U);kt(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==U;++a)t.setTexture2DArray(e[a]||Au,s[a])}function Rv(n){switch(n){case 5126:return ov;case 35664:return cv;case 35665:return lv;case 35666:return uv;case 35674:return hv;case 35675:return fv;case 35676:return dv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return vv;case 5125:return yv;case 36294:return xv;case 36295:return Mv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return _v}}function Uu(n,e){n.seq.push(e),n.map[e.id]=e}function Tv(n,e,t){let i=n.name,U=i.length;for(qa.lastIndex=0;;){let s=qa.exec(i),a=qa.lastIndex,r=s[1],c=s[2]==="]",o=s[3];if(c&&(r=r|0),o===void 0||o==="["&&a+2===U){Uu(t,o===void 0?new eo(r,n,e):new to(r,n,e));break}else{let u=t.map[r];u===void 0&&(u=new no(r),Uu(t,u)),t=u}}}function su(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function Fv(n,e){let t=n.split(`
`),i=[],U=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=U;a<s;a++){let r=a+1;i.push(`${r===e?">":" "} ${r}: ${t[a]}`)}return i.join(`
`)}function Av(n){let e=rt.getPrimaries(rt.workingColorSpace),t=rt.getPrimaries(n),i;switch(e===t?i="":e===Ur&&t===ir?i="LinearDisplayP3ToLinearSRGB":e===ir&&t===Ur&&(i="LinearSRGBToLinearDisplayP3"),n){case kn:case vr:return[i,"LinearTransferOETF"];case Gt:case _o:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function ru(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),U=n.getShaderInfoLog(e).trim();if(i&&U==="")return"";let s=/ERROR: 0:(\d+)/.exec(U);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+U+`

`+Fv(n.getShaderSource(e),a)}else return U}function kv(n,e){let t=Av(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Nv(n,e){let t;switch(e){case Qp:t="Linear";break;case Xp:t="Reinhard";break;case jp:t="OptimizedCineon";break;case e0:t="ACESFilmic";break;case n0:t="AgX";break;case t0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Ov(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(pU).join(`
`)}function Cv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(pU).join(`
`)}function Lv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let U=0;U<i;U++){let s=n.getActiveAttrib(e,U),a=s.name,r=1;s.type===n.FLOAT_MAT2&&(r=2),s.type===n.FLOAT_MAT3&&(r=3),s.type===n.FLOAT_MAT4&&(r=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:r}}return t}function pU(n){return n!==""}function au(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ou(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function io(n){return n.replace(Hv,Pv)}function Pv(n,e){let t=He[e];if(t===void 0){let i=Gv.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return io(t)}function cu(n){return n.replace(Dv,Vv)}function Vv(n,e,t,i){let U="";for(let s=parseInt(e);s<parseInt(t);s++)U+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return U}function lu(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function zv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===du?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===bp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function Zv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xU:case MU:e="ENVMAP_TYPE_CUBE";break;case gr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Kv(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===MU&&(e="ENVMAP_MODE_REFRACTION"),e}function Jv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case pu:e="ENVMAP_BLENDING_MULTIPLY";break;case Bp:e="ENVMAP_BLENDING_MIX";break;case Yp:e="ENVMAP_BLENDING_ADD";break}return e}function Wv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Bv(n,e,t,i){let U=n.getContext(),s=t.defines,a=t.vertexShader,r=t.fragmentShader,c=zv(t),o=Zv(t),l=Kv(t),u=Jv(t),h=Wv(t),d=t.isWebGL2?"":Ov(t),g=Cv(t),v=Lv(s),p=U.createProgram(),f,y,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(pU).join(`
`),f.length>0&&(f+=`
`),y=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(pU).join(`
`),y.length>0&&(y+=`
`)):(f=[lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pU).join(`
`),y=[d,lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?He.tonemapping_pars_fragment:"",t.toneMapping!==gi?Nv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,kv("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pU).join(`
`)),a=io(a),a=au(a,t),a=ou(a,t),r=io(r),r=au(r,t),r=ou(r,t),a=cu(a),r=cu(r),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let x=m+f+a,E=m+y+r,$=su(U,U.VERTEX_SHADER,x),S=su(U,U.FRAGMENT_SHADER,E);U.attachShader(p,$),U.attachShader(p,S),t.index0AttributeName!==void 0?U.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&U.bindAttribLocation(p,0,"position"),U.linkProgram(p);function I(O){if(n.debug.checkShaderErrors){let k=U.getProgramInfoLog(p).trim(),R=U.getShaderInfoLog($).trim(),N=U.getShaderInfoLog(S).trim(),L=!0,C=!0;if(U.getProgramParameter(p,U.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(U,p,$,S);else{let q=ru(U,$,"vertex"),H=ru(U,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+U.getError()+" - VALIDATE_STATUS "+U.getProgramParameter(p,U.VALIDATE_STATUS)+`

Program Info Log: `+k+`
`+q+`
`+H)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(R===""||N==="")&&(C=!1);C&&(O.diagnostics={runnable:L,programLog:k,vertexShader:{log:R,prefix:f},fragmentShader:{log:N,prefix:y}})}U.deleteShader($),U.deleteShader(S),M=new vU(U,p),w=qv(U,p)}let M;this.getUniforms=function(){return M===void 0&&I(this),M};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=U.getProgramParameter(p,Iv)),T},this.destroy=function(){i.releaseStatesOfProgram(this),U.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=$,this.fragmentShader=S,this}function Qv(n,e,t,i,U,s,a){let r=new lr,c=new Uo,o=[],l=U.isWebGL2,u=U.logarithmicDepthBuffer,h=U.vertexTextures,d=U.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return M===0?"uv":`uv${M}`}function p(M,w,T,O,k){let R=O.fog,N=k.geometry,L=M.isMeshStandardMaterial?O.environment:null,C=(M.isMeshStandardMaterial?t:e).get(M.envMap||L),q=C&&C.mapping===gr?C.image.height:null,H=g[M.type];M.precision!==null&&(d=U.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let A=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,G=A!==void 0?A.length:0,W=0;N.morphAttributes.position!==void 0&&(W=1),N.morphAttributes.normal!==void 0&&(W=2),N.morphAttributes.color!==void 0&&(W=3);let V,z,ee,oe;if(H){let Wt=Pn[H];V=Wt.vertexShader,z=Wt.fragmentShader}else V=M.vertexShader,z=M.fragmentShader,c.update(M),ee=c.getVertexShaderID(M),oe=c.getFragmentShaderID(M);let Z=n.getRenderTarget(),re=k.isInstancedMesh===!0,le=k.isBatchedMesh===!0,X=!!M.map,Ue=!!M.matcap,P=!!C,Se=!!M.aoMap,de=!!M.lightMap,xe=!!M.bumpMap,ge=!!M.normalMap,Qe=!!M.displacementMap,ie=!!M.emissiveMap,b=!!M.metalnessMap,_=!!M.roughnessMap,J=M.anisotropy>0,te=M.clearcoat>0,ne=M.iridescence>0,se=M.sheen>0,ve=M.transmission>0,ue=J&&!!M.anisotropyMap,Me=te&&!!M.clearcoatMap,be=te&&!!M.clearcoatNormalMap,Ge=te&&!!M.clearcoatRoughnessMap,ce=ne&&!!M.iridescenceMap,st=ne&&!!M.iridescenceThicknessMap,We=se&&!!M.sheenColorMap,Oe=se&&!!M.sheenRoughnessMap,Ie=!!M.specularMap,Ee=!!M.specularColorMap,qe=!!M.specularIntensityMap,it=ve&&!!M.transmissionMap,wt=ve&&!!M.thicknessMap,De=!!M.gradientMap,he=!!M.alphaMap,D=M.alphaTest>0,pe=!!M.alphaHash,me=!!M.extensions,ke=!!N.attributes.uv1,Fe=!!N.attributes.uv2,ot=!!N.attributes.uv3,ct=gi;return M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ct=n.toneMapping),{isWebGL2:l,shaderID:H,shaderType:M.type,shaderName:M.name,vertexShader:V,fragmentShader:z,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:oe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:le,instancing:re,instancingColor:re&&k.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:kn,map:X,matcap:Ue,envMap:P,envMapMode:P&&C.mapping,envMapCubeUVHeight:q,aoMap:Se,lightMap:de,bumpMap:xe,normalMap:ge,displacementMap:h&&Qe,emissiveMap:ie,normalMapObjectSpace:ge&&M.normalMapType===p0,normalMapTangentSpace:ge&&M.normalMapType===d0,metalnessMap:b,roughnessMap:_,anisotropy:J,anisotropyMap:ue,clearcoat:te,clearcoatMap:Me,clearcoatNormalMap:be,clearcoatRoughnessMap:Ge,iridescence:ne,iridescenceMap:ce,iridescenceThicknessMap:st,sheen:se,sheenColorMap:We,sheenRoughnessMap:Oe,specularMap:Ie,specularColorMap:Ee,specularIntensityMap:qe,transmission:ve,transmissionMap:it,thicknessMap:wt,gradientMap:De,opaque:M.transparent===!1&&M.blending===mU,alphaMap:he,alphaTest:D,alphaHash:pe,combine:M.combine,mapUv:X&&v(M.map.channel),aoMapUv:Se&&v(M.aoMap.channel),lightMapUv:de&&v(M.lightMap.channel),bumpMapUv:xe&&v(M.bumpMap.channel),normalMapUv:ge&&v(M.normalMap.channel),displacementMapUv:Qe&&v(M.displacementMap.channel),emissiveMapUv:ie&&v(M.emissiveMap.channel),metalnessMapUv:b&&v(M.metalnessMap.channel),roughnessMapUv:_&&v(M.roughnessMap.channel),anisotropyMapUv:ue&&v(M.anisotropyMap.channel),clearcoatMapUv:Me&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:be&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:st&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:We&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&v(M.sheenRoughnessMap.channel),specularMapUv:Ie&&v(M.specularMap.channel),specularColorMapUv:Ee&&v(M.specularColorMap.channel),specularIntensityMapUv:qe&&v(M.specularIntensityMap.channel),transmissionMapUv:it&&v(M.transmissionMap.channel),thicknessMapUv:wt&&v(M.thicknessMap.channel),alphaMapUv:he&&v(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ge||J),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:ke,vertexUv2s:Fe,vertexUv3s:ot,pointsUvs:k.isPoints===!0&&!!N.attributes.uv&&(X||he),fog:!!R,useFog:M.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:k.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:W,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,useLegacyLights:n._useLegacyLights,decodeVideoTexture:X&&M.map.isVideoTexture===!0&&rt.getTransfer(M.map.colorSpace)===ht,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===et,flipSided:M.side===sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:me&&M.extensions.derivatives===!0,extensionFragDepth:me&&M.extensions.fragDepth===!0,extensionDrawBuffers:me&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:me&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:me&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:l||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function f(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)w.push(T),w.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(y(w,M),m(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function y(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function m(M,w){r.disableAll(),w.isWebGL2&&r.enable(0),w.supportsVertexTextures&&r.enable(1),w.instancing&&r.enable(2),w.instancingColor&&r.enable(3),w.matcap&&r.enable(4),w.envMap&&r.enable(5),w.normalMapObjectSpace&&r.enable(6),w.normalMapTangentSpace&&r.enable(7),w.clearcoat&&r.enable(8),w.iridescence&&r.enable(9),w.alphaTest&&r.enable(10),w.vertexColors&&r.enable(11),w.vertexAlphas&&r.enable(12),w.vertexUv1s&&r.enable(13),w.vertexUv2s&&r.enable(14),w.vertexUv3s&&r.enable(15),w.vertexTangents&&r.enable(16),w.anisotropy&&r.enable(17),w.alphaHash&&r.enable(18),w.batching&&r.enable(19),M.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.skinning&&r.enable(4),w.morphTargets&&r.enable(5),w.morphNormals&&r.enable(6),w.morphColors&&r.enable(7),w.premultipliedAlpha&&r.enable(8),w.shadowMapEnabled&&r.enable(9),w.useLegacyLights&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),M.push(r.mask)}function x(M){let w=g[M.type],T;if(w){let O=Pn[w];T=G0.clone(O.uniforms)}else T=M.uniforms;return T}function E(M,w){let T;for(let O=0,k=o.length;O<k;O++){let R=o[O];if(R.cacheKey===w){T=R,++T.usedTimes;break}}return T===void 0&&(T=new Bv(n,w,M,s),o.push(T)),T}function $(M){if(--M.usedTimes===0){let w=o.indexOf(M);o[w]=o[o.length-1],o.pop(),M.destroy()}}function S(M){c.remove(M)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:x,acquireProgram:E,releaseProgram:$,releaseShaderCache:S,programs:o,dispose:I}}function Xv(){let n=new WeakMap;function e(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function t(s){n.delete(s)}function i(s,a,r){n.get(s)[a]=r}function U(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:U}}function jv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function uu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hu(){let n=[],e=0,t=[],i=[],U=[];function s(){e=0,t.length=0,i.length=0,U.length=0}function a(u,h,d,g,v,p){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:h,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},n[e]=f):(f.id=u.id,f.object=u,f.geometry=h,f.material=d,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=p),e++,f}function r(u,h,d,g,v,p){let f=a(u,h,d,g,v,p);d.transmission>0?i.push(f):d.transparent===!0?U.push(f):t.push(f)}function c(u,h,d,g,v,p){let f=a(u,h,d,g,v,p);d.transmission>0?i.unshift(f):d.transparent===!0?U.unshift(f):t.unshift(f)}function o(u,h){t.length>1&&t.sort(u||jv),i.length>1&&i.sort(h||uu),U.length>1&&U.sort(h||uu)}function l(){for(let u=e,h=n.length;u<h;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:U,init:s,push:r,unshift:c,finish:l,sort:o}}function ey(){let n=new WeakMap;function e(i,U){let s=n.get(i),a;return s===void 0?(a=new hu,n.set(i,[a])):U>=s.length?(a=new hu,s.push(a)):a=s[U],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ty(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new nt};break;case"SpotLight":t={position:new K,direction:new K,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function ny(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function Uy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function sy(n,e){let t=new ty,i=ny(),U={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)U.probe.push(new K);let s=new K,a=new Mt,r=new Mt;function c(l,u){let h=0,d=0,g=0;for(let O=0;O<9;O++)U.probe[O].set(0,0,0);let v=0,p=0,f=0,y=0,m=0,x=0,E=0,$=0,S=0,I=0,M=0;l.sort(Uy);let w=u===!0?Math.PI:1;for(let O=0,k=l.length;O<k;O++){let R=l[O],N=R.color,L=R.intensity,C=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*L*w,d+=N.g*L*w,g+=N.b*L*w;else if(R.isLightProbe){for(let H=0;H<9;H++)U.probe[H].addScaledVector(R.sh.coefficients[H],L);M++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity*w),R.castShadow){let A=R.shadow,G=i.get(R);G.shadowBias=A.bias,G.shadowNormalBias=A.normalBias,G.shadowRadius=A.radius,G.shadowMapSize=A.mapSize,U.directionalShadow[v]=G,U.directionalShadowMap[v]=q,U.directionalShadowMatrix[v]=R.shadow.matrix,x++}U.directional[v]=H,v++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(N).multiplyScalar(L*w),H.distance=C,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,U.spot[f]=H;let A=R.shadow;if(R.map&&(U.spotLightMap[S]=R.map,S++,A.updateMatrices(R),R.castShadow&&I++),U.spotLightMatrix[f]=A.matrix,R.castShadow){let G=i.get(R);G.shadowBias=A.bias,G.shadowNormalBias=A.normalBias,G.shadowRadius=A.radius,G.shadowMapSize=A.mapSize,U.spotShadow[f]=G,U.spotShadowMap[f]=q,$++}f++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(N).multiplyScalar(L),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),U.rectArea[y]=H,y++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity*w),H.distance=R.distance,H.decay=R.decay,R.castShadow){let A=R.shadow,G=i.get(R);G.shadowBias=A.bias,G.shadowNormalBias=A.normalBias,G.shadowRadius=A.radius,G.shadowMapSize=A.mapSize,G.shadowCameraNear=A.camera.near,G.shadowCameraFar=A.camera.far,U.pointShadow[p]=G,U.pointShadowMap[p]=q,U.pointShadowMatrix[p]=R.shadow.matrix,E++}U.point[p]=H,p++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(L*w),H.groundColor.copy(R.groundColor).multiplyScalar(L*w),U.hemi[m]=H,m++}}y>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(U.rectAreaLTC1=fe.LTC_FLOAT_1,U.rectAreaLTC2=fe.LTC_FLOAT_2):(U.rectAreaLTC1=fe.LTC_HALF_1,U.rectAreaLTC2=fe.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(U.rectAreaLTC1=fe.LTC_FLOAT_1,U.rectAreaLTC2=fe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(U.rectAreaLTC1=fe.LTC_HALF_1,U.rectAreaLTC2=fe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),U.ambient[0]=h,U.ambient[1]=d,U.ambient[2]=g;let T=U.hash;(T.directionalLength!==v||T.pointLength!==p||T.spotLength!==f||T.rectAreaLength!==y||T.hemiLength!==m||T.numDirectionalShadows!==x||T.numPointShadows!==E||T.numSpotShadows!==$||T.numSpotMaps!==S||T.numLightProbes!==M)&&(U.directional.length=v,U.spot.length=f,U.rectArea.length=y,U.point.length=p,U.hemi.length=m,U.directionalShadow.length=x,U.directionalShadowMap.length=x,U.pointShadow.length=E,U.pointShadowMap.length=E,U.spotShadow.length=$,U.spotShadowMap.length=$,U.directionalShadowMatrix.length=x,U.pointShadowMatrix.length=E,U.spotLightMatrix.length=$+S-I,U.spotLightMap.length=S,U.numSpotLightShadowsWithMaps=I,U.numLightProbes=M,T.directionalLength=v,T.pointLength=p,T.spotLength=f,T.rectAreaLength=y,T.hemiLength=m,T.numDirectionalShadows=x,T.numPointShadows=E,T.numSpotShadows=$,T.numSpotMaps=S,T.numLightProbes=M,U.version=iy++)}function o(l,u){let h=0,d=0,g=0,v=0,p=0,f=u.matrixWorldInverse;for(let y=0,m=l.length;y<m;y++){let x=l[y];if(x.isDirectionalLight){let E=U.directional[h];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),h++}else if(x.isSpotLight){let E=U.spot[g];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),g++}else if(x.isRectAreaLight){let E=U.rectArea[v];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(f),r.identity(),a.copy(x.matrixWorld),a.premultiply(f),r.extractRotation(a),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),v++}else if(x.isPointLight){let E=U.point[d];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(f),d++}else if(x.isHemisphereLight){let E=U.hemi[p];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(f),p++}}}return{setup:c,setupView:o,state:U}}function fu(n,e){let t=new sy(n,e),i=[],U=[];function s(){i.length=0,U.length=0}function a(u){i.push(u)}function r(u){U.push(u)}function c(u){t.setup(i,u)}function o(u){t.setupView(i,u)}return{init:s,state:{lightsArray:i,shadowsArray:U,lights:t},setupLights:c,setupLightsView:o,pushLight:a,pushShadow:r}}function ry(n,e){let t=new WeakMap;function i(s,a=0){let r=t.get(s),c;return r===void 0?(c=new fu(n,e),t.set(s,[c])):a>=r.length?(c=new fu(n,e),r.push(c)):c=r[a],c}function U(){t=new WeakMap}return{get:i,dispose:U}}function cy(n,e,t){let i=new fr,U=new Ke,s=new Ke,a=new Ze,r=new ro({depthPacking:f0}),c=new ao,o={},l=t.maxTextureSize,u={[yi]:sn,[sn]:yi,[et]:et},h=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:ay,fragmentShader:oy}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new ft;g.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new we(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let f=this.type;this.render=function($,S,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||$.length===0)return;let M=n.getRenderTarget(),w=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),O=n.state;O.setBlending(rn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=f!==ii&&this.type===ii,R=f===ii&&this.type!==ii;for(let N=0,L=$.length;N<L;N++){let C=$[N],q=C.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;U.copy(q.mapSize);let H=q.getFrameExtents();if(U.multiply(H),s.copy(q.mapSize),(U.x>l||U.y>l)&&(U.x>l&&(s.x=Math.floor(l/H.x),U.x=s.x*H.x,q.mapSize.x=s.x),U.y>l&&(s.y=Math.floor(l/H.y),U.y=s.y*H.y,q.mapSize.y=s.y)),q.map===null||k===!0||R===!0){let G=this.type!==ii?{minFilter:jt,magFilter:jt}:{};q.map!==null&&q.map.dispose(),q.map=new Nn(U.x,U.y,G),q.map.texture.name=C.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let A=q.getViewportCount();for(let G=0;G<A;G++){let W=q.getViewport(G);a.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),O.viewport(a),q.updateMatrices(C,G),i=q.getFrustum(),x(S,I,q.camera,C,this.type)}q.isPointLightShadow!==!0&&this.type===ii&&y(q,I),q.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(M,w,T)};function y($,S){let I=e.update(v);h.defines.VSM_SAMPLES!==$.blurSamples&&(h.defines.VSM_SAMPLES=$.blurSamples,d.defines.VSM_SAMPLES=$.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),$.mapPass===null&&($.mapPass=new Nn(U.x,U.y)),h.uniforms.shadow_pass.value=$.map.texture,h.uniforms.resolution.value=$.mapSize,h.uniforms.radius.value=$.radius,n.setRenderTarget($.mapPass),n.clear(),n.renderBufferDirect(S,null,I,h,v,null),d.uniforms.shadow_pass.value=$.mapPass.texture,d.uniforms.resolution.value=$.mapSize,d.uniforms.radius.value=$.radius,n.setRenderTarget($.map),n.clear(),n.renderBufferDirect(S,null,I,d,v,null)}function m($,S,I,M){let w=null,T=I.isPointLight===!0?$.customDistanceMaterial:$.customDepthMaterial;if(T!==void 0)w=T;else if(w=I.isPointLight===!0?c:r,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let O=w.uuid,k=S.uuid,R=o[O];R===void 0&&(R={},o[O]=R);let N=R[k];N===void 0&&(N=w.clone(),R[k]=N,S.addEventListener("dispose",E)),w=N}if(w.visible=S.visible,w.wireframe=S.wireframe,M===ii?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:u[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=n.properties.get(w);O.light=I}return w}function x($,S,I,M,w){if($.visible===!1)return;if($.layers.test(S.layers)&&($.isMesh||$.isLine||$.isPoints)&&($.castShadow||$.receiveShadow&&w===ii)&&(!$.frustumCulled||i.intersectsObject($))){$.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,$.matrixWorld);let k=e.update($),R=$.material;if(Array.isArray(R)){let N=k.groups;for(let L=0,C=N.length;L<C;L++){let q=N[L],H=R[q.materialIndex];if(H&&H.visible){let A=m($,H,M,w);$.onBeforeShadow(n,$,S,I,k,A,q),n.renderBufferDirect(I,null,k,A,$,q),$.onAfterShadow(n,$,S,I,k,A,q)}}}else if(R.visible){let N=m($,R,M,w);$.onBeforeShadow(n,$,S,I,k,N,null),n.renderBufferDirect(I,null,k,N,$,null),$.onAfterShadow(n,$,S,I,k,N,null)}}let O=$.children;for(let k=0,R=O.length;k<R;k++)x(O[k],S,I,M,w)}function E($){$.target.removeEventListener("dispose",E);for(let I in o){let M=o[I],w=$.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}function ly(n,e,t){let i=t.isWebGL2;function U(){let D=!1,pe=new Ze,me=null,ke=new Ze(0,0,0,0);return{setMask:function(Fe){me!==Fe&&!D&&(n.colorMask(Fe,Fe,Fe,Fe),me=Fe)},setLocked:function(Fe){D=Fe},setClear:function(Fe,ot,ct,Ot,Wt){Wt===!0&&(Fe*=Ot,ot*=Ot,ct*=Ot),pe.set(Fe,ot,ct,Ot),ke.equals(pe)===!1&&(n.clearColor(Fe,ot,ct,Ot),ke.copy(pe))},reset:function(){D=!1,me=null,ke.set(-1,0,0,0)}}}function s(){let D=!1,pe=null,me=null,ke=null;return{setTest:function(Fe){Fe?le(n.DEPTH_TEST):X(n.DEPTH_TEST)},setMask:function(Fe){pe!==Fe&&!D&&(n.depthMask(Fe),pe=Fe)},setFunc:function(Fe){if(me!==Fe){switch(Fe){case Vp:n.depthFunc(n.NEVER);break;case Eo:n.depthFunc(n.ALWAYS);break;case zp:n.depthFunc(n.LESS);break;case yU:n.depthFunc(n.LEQUAL);break;case Zp:n.depthFunc(n.EQUAL);break;case Kp:n.depthFunc(n.GEQUAL);break;case Jp:n.depthFunc(n.GREATER);break;case Wp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Fe}},setLocked:function(Fe){D=Fe},setClear:function(Fe){ke!==Fe&&(n.clearDepth(Fe),ke=Fe)},reset:function(){D=!1,pe=null,me=null,ke=null}}}function a(){let D=!1,pe=null,me=null,ke=null,Fe=null,ot=null,ct=null,Ot=null,Wt=null;return{setTest:function(lt){D||(lt?le(n.STENCIL_TEST):X(n.STENCIL_TEST))},setMask:function(lt){pe!==lt&&!D&&(n.stencilMask(lt),pe=lt)},setFunc:function(lt,Bt,Hn){(me!==lt||ke!==Bt||Fe!==Hn)&&(n.stencilFunc(lt,Bt,Hn),me=lt,ke=Bt,Fe=Hn)},setOp:function(lt,Bt,Hn){(ot!==lt||ct!==Bt||Ot!==Hn)&&(n.stencilOp(lt,Bt,Hn),ot=lt,ct=Bt,Ot=Hn)},setLocked:function(lt){D=lt},setClear:function(lt){Wt!==lt&&(n.clearStencil(lt),Wt=lt)},reset:function(){D=!1,pe=null,me=null,ke=null,Fe=null,ot=null,ct=null,Ot=null,Wt=null}}}let r=new U,c=new s,o=new a,l=new WeakMap,u=new WeakMap,h={},d={},g=new WeakMap,v=[],p=null,f=!1,y=null,m=null,x=null,E=null,$=null,S=null,I=null,M=new nt(0,0,0),w=0,T=!1,O=null,k=null,R=null,N=null,L=null,C=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,H=0,A=n.getParameter(n.VERSION);A.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(A)[1]),q=H>=1):A.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),q=H>=2);let G=null,W={},V=n.getParameter(n.SCISSOR_BOX),z=n.getParameter(n.VIEWPORT),ee=new Ze().fromArray(V),oe=new Ze().fromArray(z);function Z(D,pe,me,ke){let Fe=new Uint8Array(4),ot=n.createTexture();n.bindTexture(D,ot),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ct=0;ct<me;ct++)i&&(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)?n.texImage3D(pe,0,n.RGBA,1,1,ke,0,n.RGBA,n.UNSIGNED_BYTE,Fe):n.texImage2D(pe+ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Fe);return ot}let re={};re[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(re[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),c.setClear(1),o.setClear(0),le(n.DEPTH_TEST),c.setFunc(yU),ie(!1),b(Jc),le(n.CULL_FACE),ge(rn);function le(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function X(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Ue(D,pe){return d[D]!==pe?(n.bindFramebuffer(D,pe),d[D]=pe,i&&(D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=pe),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=pe)),!0):!1}function P(D,pe){let me=v,ke=!1;if(D)if(me=g.get(pe),me===void 0&&(me=[],g.set(pe,me)),D.isWebGLMultipleRenderTargets){let Fe=D.texture;if(me.length!==Fe.length||me[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,ct=Fe.length;ot<ct;ot++)me[ot]=n.COLOR_ATTACHMENT0+ot;me.length=Fe.length,ke=!0}}else me[0]!==n.COLOR_ATTACHMENT0&&(me[0]=n.COLOR_ATTACHMENT0,ke=!0);else me[0]!==n.BACK&&(me[0]=n.BACK,ke=!0);ke&&(t.isWebGL2?n.drawBuffers(me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(me))}function Se(D){return p!==D?(n.useProgram(D),p=D,!0):!1}let de={[Dn]:n.FUNC_ADD,[Fp]:n.FUNC_SUBTRACT,[Ap]:n.FUNC_REVERSE_SUBTRACT};if(i)de[Qc]=n.MIN,de[KU]=n.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(de[Qc]=D.MIN_EXT,de[KU]=D.MAX_EXT)}let xe={[At]:n.ZERO,[vt]:n.ONE,[kp]:n.SRC_COLOR,[JU]:n.SRC_ALPHA,[qp]:n.SRC_ALPHA_SATURATE,[Cp]:n.DST_COLOR,[Np]:n.DST_ALPHA,[$o]:n.ONE_MINUS_SRC_COLOR,[at]:n.ONE_MINUS_SRC_ALPHA,[Lp]:n.ONE_MINUS_DST_COLOR,[Op]:n.ONE_MINUS_DST_ALPHA,[Hp]:n.CONSTANT_COLOR,[Gp]:n.ONE_MINUS_CONSTANT_COLOR,[Pp]:n.CONSTANT_ALPHA,[Dp]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(D,pe,me,ke,Fe,ot,ct,Ot,Wt,lt){if(D===rn){f===!0&&(X(n.BLEND),f=!1);return}if(f===!1&&(le(n.BLEND),f=!0),D!==Ft){if(D!==y||lt!==T){if((m!==Dn||$!==Dn)&&(n.blendEquation(n.FUNC_ADD),m=Dn,$=Dn),lt)switch(D){case mU:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wc:n.blendFunc(n.ONE,n.ONE);break;case Bc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case mU:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Bc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,E=null,S=null,I=null,M.set(0,0,0),w=0,y=D,T=lt}return}Fe=Fe||pe,ot=ot||me,ct=ct||ke,(pe!==m||Fe!==$)&&(n.blendEquationSeparate(de[pe],de[Fe]),m=pe,$=Fe),(me!==x||ke!==E||ot!==S||ct!==I)&&(n.blendFuncSeparate(xe[me],xe[ke],xe[ot],xe[ct]),x=me,E=ke,S=ot,I=ct),(Ot.equals(M)===!1||Wt!==w)&&(n.blendColor(Ot.r,Ot.g,Ot.b,Wt),M.copy(Ot),w=Wt),y=D,T=!1}function Qe(D,pe){D.side===et?X(n.CULL_FACE):le(n.CULL_FACE);let me=D.side===sn;pe&&(me=!me),ie(me),D.blending===mU&&D.transparent===!1?ge(rn):ge(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),c.setFunc(D.depthFunc),c.setTest(D.depthTest),c.setMask(D.depthWrite),r.setMask(D.colorWrite);let ke=D.stencilWrite;o.setTest(ke),ke&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),J(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):X(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(D){O!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),O=D)}function b(D){D!==Tp?(le(n.CULL_FACE),D!==k&&(D===Jc?n.cullFace(n.BACK):D===Ip?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):X(n.CULL_FACE),k=D}function _(D){D!==R&&(q&&n.lineWidth(D),R=D)}function J(D,pe,me){D?(le(n.POLYGON_OFFSET_FILL),(N!==pe||L!==me)&&(n.polygonOffset(pe,me),N=pe,L=me)):X(n.POLYGON_OFFSET_FILL)}function te(D){D?le(n.SCISSOR_TEST):X(n.SCISSOR_TEST)}function ne(D){D===void 0&&(D=n.TEXTURE0+C-1),G!==D&&(n.activeTexture(D),G=D)}function se(D,pe,me){me===void 0&&(G===null?me=n.TEXTURE0+C-1:me=G);let ke=W[me];ke===void 0&&(ke={type:void 0,texture:void 0},W[me]=ke),(ke.type!==D||ke.texture!==pe)&&(G!==me&&(n.activeTexture(me),G=me),n.bindTexture(D,pe||re[D]),ke.type=D,ke.texture=pe)}function ve(){let D=W[G];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ue(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ge(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function We(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qe(D){ee.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ee.copy(D))}function it(D){oe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),oe.copy(D))}function wt(D,pe){let me=u.get(pe);me===void 0&&(me=new WeakMap,u.set(pe,me));let ke=me.get(D);ke===void 0&&(ke=n.getUniformBlockIndex(pe,D.name),me.set(D,ke))}function De(D,pe){let ke=u.get(pe).get(D);l.get(pe)!==ke&&(n.uniformBlockBinding(pe,ke,D.__bindingPointIndex),l.set(pe,ke))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},G=null,W={},d={},g=new WeakMap,v=[],p=null,f=!1,y=null,m=null,x=null,E=null,$=null,S=null,I=null,M=new nt(0,0,0),w=0,T=!1,O=null,k=null,R=null,N=null,L=null,ee.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),c.reset(),o.reset()}return{buffers:{color:r,depth:c,stencil:o},enable:le,disable:X,bindFramebuffer:Ue,drawBuffers:P,useProgram:Se,setBlending:ge,setMaterial:Qe,setFlipSided:ie,setCullFace:b,setLineWidth:_,setPolygonOffset:J,setScissorTest:te,activeTexture:ne,bindTexture:se,unbindTexture:ve,compressedTexImage2D:ue,compressedTexImage3D:Me,texImage2D:Ie,texImage3D:Ee,updateUBOMapping:wt,uniformBlockBinding:De,texStorage2D:We,texStorage3D:Oe,texSubImage2D:be,texSubImage3D:Ge,compressedTexSubImage2D:ce,compressedTexSubImage3D:st,scissor:qe,viewport:it,reset:he}}function uy(n,e,t,i,U,s,a){let r=U.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new WeakMap,u,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,_){return d?new OffscreenCanvas(b,_):rr("canvas")}function v(b,_,J,te){let ne=1;if((b.width>te||b.height>te)&&(ne=te/Math.max(b.width,b.height)),ne<1||_===!0)if(typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&b instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&b instanceof ImageBitmap){let se=_?Ja:Math.floor,ve=se(ne*b.width),ue=se(ne*b.height);u===void 0&&(u=g(ve,ue));let Me=J?g(ve,ue):u;return Me.width=ve,Me.height=ue,Me.getContext("2d").drawImage(b,0,0,ve,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+ve+"x"+ue+")."),Me}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function p(b){return bl(b.width)&&bl(b.height)}function f(b){return r?!1:b.wrapS!==mn||b.wrapT!==mn||b.minFilter!==jt&&b.minFilter!==nn}function y(b,_){return b.generateMipmaps&&_&&b.minFilter!==jt&&b.minFilter!==nn}function m(b){n.generateMipmap(b)}function x(b,_,J,te,ne=!1){if(r===!1)return _;if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let se=_;if(_===n.RED&&(J===n.FLOAT&&(se=n.R32F),J===n.HALF_FLOAT&&(se=n.R16F),J===n.UNSIGNED_BYTE&&(se=n.R8)),_===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.R8UI),J===n.UNSIGNED_SHORT&&(se=n.R16UI),J===n.UNSIGNED_INT&&(se=n.R32UI),J===n.BYTE&&(se=n.R8I),J===n.SHORT&&(se=n.R16I),J===n.INT&&(se=n.R32I)),_===n.RG&&(J===n.FLOAT&&(se=n.RG32F),J===n.HALF_FLOAT&&(se=n.RG16F),J===n.UNSIGNED_BYTE&&(se=n.RG8)),_===n.RGBA){let ve=ne?nr:rt.getTransfer(te);J===n.FLOAT&&(se=n.RGBA32F),J===n.HALF_FLOAT&&(se=n.RGBA16F),J===n.UNSIGNED_BYTE&&(se=ve===ht?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function E(b,_,J){return y(b,J)===!0||b.isFramebufferTexture&&b.minFilter!==jt&&b.minFilter!==nn?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function $(b){return b===jt||b===Xc||b===oa?n.NEAREST:n.LINEAR}function S(b){let _=b.target;_.removeEventListener("dispose",S),M(_),_.isVideoTexture&&l.delete(_)}function I(b){let _=b.target;_.removeEventListener("dispose",I),T(_)}function M(b){let _=i.get(b);if(_.__webglInit===void 0)return;let J=b.source,te=h.get(J);if(te){let ne=te[_.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&w(b),Object.keys(te).length===0&&h.delete(J)}i.remove(b)}function w(b){let _=i.get(b);n.deleteTexture(_.__webglTexture);let J=b.source,te=h.get(J);delete te[_.__cacheKey],a.memory.textures--}function T(b){let _=b.texture,J=i.get(b),te=i.get(_);if(te.__webglTexture!==void 0&&(n.deleteTexture(te.__webglTexture),a.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(J.__webglFramebuffer[ne]))for(let se=0;se<J.__webglFramebuffer[ne].length;se++)n.deleteFramebuffer(J.__webglFramebuffer[ne][se]);else n.deleteFramebuffer(J.__webglFramebuffer[ne]);J.__webglDepthbuffer&&n.deleteRenderbuffer(J.__webglDepthbuffer[ne])}else{if(Array.isArray(J.__webglFramebuffer))for(let ne=0;ne<J.__webglFramebuffer.length;ne++)n.deleteFramebuffer(J.__webglFramebuffer[ne]);else n.deleteFramebuffer(J.__webglFramebuffer);if(J.__webglDepthbuffer&&n.deleteRenderbuffer(J.__webglDepthbuffer),J.__webglMultisampledFramebuffer&&n.deleteFramebuffer(J.__webglMultisampledFramebuffer),J.__webglColorRenderbuffer)for(let ne=0;ne<J.__webglColorRenderbuffer.length;ne++)J.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(J.__webglColorRenderbuffer[ne]);J.__webglDepthRenderbuffer&&n.deleteRenderbuffer(J.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let ne=0,se=_.length;ne<se;ne++){let ve=i.get(_[ne]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),a.memory.textures--),i.remove(_[ne])}i.remove(_),i.remove(b)}let O=0;function k(){O=0}function R(){let b=O;return b>=U.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+U.maxTextures),O+=1,b}function N(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function L(b,_){let J=i.get(b);if(b.isVideoTexture&&Qe(b),b.isRenderTargetTexture===!1&&b.version>0&&J.__version!==b.version){let te=b.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(J,b,_);return}}t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+_)}function C(b,_){let J=i.get(b);if(b.version>0&&J.__version!==b.version){ee(J,b,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+_)}function q(b,_){let J=i.get(b);if(b.version>0&&J.__version!==b.version){ee(J,b,_);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+_)}function H(b,_){let J=i.get(b);if(b.version>0&&J.__version!==b.version){oe(J,b,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+_)}let A={[WU]:n.REPEAT,[mn]:n.CLAMP_TO_EDGE,[za]:n.MIRRORED_REPEAT},G={[jt]:n.NEAREST,[Xc]:n.NEAREST_MIPMAP_NEAREST,[oa]:n.NEAREST_MIPMAP_LINEAR,[nn]:n.LINEAR,[i0]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},W={[m0]:n.NEVER,[w0]:n.ALWAYS,[g0]:n.LESS,[Su]:n.LEQUAL,[v0]:n.EQUAL,[M0]:n.GEQUAL,[y0]:n.GREATER,[x0]:n.NOTEQUAL};function V(b,_,J){if(J?(n.texParameteri(b,n.TEXTURE_WRAP_S,A[_.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,A[_.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,A[_.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,G[_.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,G[_.minFilter])):(n.texParameteri(b,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(b,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(_.wrapS!==mn||_.wrapT!==mn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(b,n.TEXTURE_MAG_FILTER,$(_.magFilter)),n.texParameteri(b,n.TEXTURE_MIN_FILTER,$(_.minFilter)),_.minFilter!==jt&&_.minFilter!==nn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,W[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let te=e.get("EXT_texture_filter_anisotropic");if(_.magFilter===jt||_.minFilter!==oa&&_.minFilter!==qi||_.type===mi&&e.has("OES_texture_float_linear")===!1||r===!1&&_.type===BU&&e.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||i.get(_).__currentAnisotropy)&&(n.texParameterf(b,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,U.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy)}}function z(b,_){let J=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",S));let te=_.source,ne=h.get(te);ne===void 0&&(ne={},h.set(te,ne));let se=N(_);if(se!==b.__cacheKey){ne[se]===void 0&&(ne[se]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ne[se].usedTimes++;let ve=ne[b.__cacheKey];ve!==void 0&&(ne[b.__cacheKey].usedTimes--,ve.usedTimes===0&&w(_)),b.__cacheKey=se,b.__webglTexture=ne[se].texture}return J}function ee(b,_,J){let te=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(te=n.TEXTURE_3D);let ne=z(b,_),se=_.source;t.bindTexture(te,b.__webglTexture,n.TEXTURE0+J);let ve=i.get(se);if(se.version!==ve.__version||ne===!0){t.activeTexture(n.TEXTURE0+J);let ue=rt.getPrimaries(rt.workingColorSpace),Me=_.colorSpace===Un?null:rt.getPrimaries(_.colorSpace),be=_.colorSpace===Un||ue===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ge=f(_)&&p(_.image)===!1,ce=v(_.image,Ge,!1,U.maxTextureSize);ce=ie(_,ce);let st=p(ce)||r,We=s.convert(_.format,_.colorSpace),Oe=s.convert(_.type),Ie=x(_.internalFormat,We,Oe,_.colorSpace,_.isVideoTexture);V(te,_,st);let Ee,qe=_.mipmaps,it=r&&_.isVideoTexture!==!0&&Ie!==$u,wt=ve.__version===void 0||ne===!0,De=E(_,ce,st);if(_.isDepthTexture)Ie=n.DEPTH_COMPONENT,r?_.type===mi?Ie=n.DEPTH_COMPONENT32F:_.type===pi?Ie=n.DEPTH_COMPONENT24:_.type===Oi?Ie=n.DEPTH24_STENCIL8:Ie=n.DEPTH_COMPONENT16:_.type===mi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===Ci&&Ie===n.DEPTH_COMPONENT&&_.type!==So&&_.type!==pi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=pi,Oe=s.convert(_.type)),_.format===wU&&Ie===n.DEPTH_COMPONENT&&(Ie=n.DEPTH_STENCIL,_.type!==Oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=Oi,Oe=s.convert(_.type))),wt&&(it?t.texStorage2D(n.TEXTURE_2D,1,Ie,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,Ie,ce.width,ce.height,0,We,Oe,null));else if(_.isDataTexture)if(qe.length>0&&st){it&&wt&&t.texStorage2D(n.TEXTURE_2D,De,Ie,qe[0].width,qe[0].height);for(let he=0,D=qe.length;he<D;he++)Ee=qe[he],it?t.texSubImage2D(n.TEXTURE_2D,he,0,0,Ee.width,Ee.height,We,Oe,Ee.data):t.texImage2D(n.TEXTURE_2D,he,Ie,Ee.width,Ee.height,0,We,Oe,Ee.data);_.generateMipmaps=!1}else it?(wt&&t.texStorage2D(n.TEXTURE_2D,De,Ie,ce.width,ce.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce.width,ce.height,We,Oe,ce.data)):t.texImage2D(n.TEXTURE_2D,0,Ie,ce.width,ce.height,0,We,Oe,ce.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){it&&wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Ie,qe[0].width,qe[0].height,ce.depth);for(let he=0,D=qe.length;he<D;he++)Ee=qe[he],_.format!==An?We!==null?it?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Ee.width,Ee.height,ce.depth,We,Ee.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,Ie,Ee.width,Ee.height,ce.depth,0,Ee.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Ee.width,Ee.height,ce.depth,We,Oe,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,Ie,Ee.width,Ee.height,ce.depth,0,We,Oe,Ee.data)}else{it&&wt&&t.texStorage2D(n.TEXTURE_2D,De,Ie,qe[0].width,qe[0].height);for(let he=0,D=qe.length;he<D;he++)Ee=qe[he],_.format!==An?We!==null?it?t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,Ee.width,Ee.height,We,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,he,Ie,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?t.texSubImage2D(n.TEXTURE_2D,he,0,0,Ee.width,Ee.height,We,Oe,Ee.data):t.texImage2D(n.TEXTURE_2D,he,Ie,Ee.width,Ee.height,0,We,Oe,Ee.data)}else if(_.isDataArrayTexture)it?(wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Ie,ce.width,ce.height,ce.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,We,Oe,ce.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,ce.width,ce.height,ce.depth,0,We,Oe,ce.data);else if(_.isData3DTexture)it?(wt&&t.texStorage3D(n.TEXTURE_3D,De,Ie,ce.width,ce.height,ce.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,We,Oe,ce.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,ce.width,ce.height,ce.depth,0,We,Oe,ce.data);else if(_.isFramebufferTexture){if(wt)if(it)t.texStorage2D(n.TEXTURE_2D,De,Ie,ce.width,ce.height);else{let he=ce.width,D=ce.height;for(let pe=0;pe<De;pe++)t.texImage2D(n.TEXTURE_2D,pe,Ie,he,D,0,We,Oe,null),he>>=1,D>>=1}}else if(qe.length>0&&st){it&&wt&&t.texStorage2D(n.TEXTURE_2D,De,Ie,qe[0].width,qe[0].height);for(let he=0,D=qe.length;he<D;he++)Ee=qe[he],it?t.texSubImage2D(n.TEXTURE_2D,he,0,0,We,Oe,Ee):t.texImage2D(n.TEXTURE_2D,he,Ie,We,Oe,Ee);_.generateMipmaps=!1}else it?(wt&&t.texStorage2D(n.TEXTURE_2D,De,Ie,ce.width,ce.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,We,Oe,ce)):t.texImage2D(n.TEXTURE_2D,0,Ie,We,Oe,ce);y(_,st)&&m(te),ve.__version=se.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function oe(b,_,J){if(_.image.length!==6)return;let te=z(b,_),ne=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+J);let se=i.get(ne);if(ne.version!==se.__version||te===!0){t.activeTexture(n.TEXTURE0+J);let ve=rt.getPrimaries(rt.workingColorSpace),ue=_.colorSpace===Un?null:rt.getPrimaries(_.colorSpace),Me=_.colorSpace===Un||ve===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let be=_.isCompressedTexture||_.image[0].isCompressedTexture,Ge=_.image[0]&&_.image[0].isDataTexture,ce=[];for(let he=0;he<6;he++)!be&&!Ge?ce[he]=v(_.image[he],!1,!0,U.maxCubemapSize):ce[he]=Ge?_.image[he].image:_.image[he],ce[he]=ie(_,ce[he]);let st=ce[0],We=p(st)||r,Oe=s.convert(_.format,_.colorSpace),Ie=s.convert(_.type),Ee=x(_.internalFormat,Oe,Ie,_.colorSpace),qe=r&&_.isVideoTexture!==!0,it=se.__version===void 0||te===!0,wt=E(_,st,We);V(n.TEXTURE_CUBE_MAP,_,We);let De;if(be){qe&&it&&t.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Ee,st.width,st.height);for(let he=0;he<6;he++){De=ce[he].mipmaps;for(let D=0;D<De.length;D++){let pe=De[D];_.format!==An?Oe!==null?qe?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D,0,0,pe.width,pe.height,Oe,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D,Ee,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D,0,0,pe.width,pe.height,Oe,Ie,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D,Ee,pe.width,pe.height,0,Oe,Ie,pe.data)}}}else{De=_.mipmaps,qe&&it&&(De.length>0&&wt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Ee,ce[0].width,ce[0].height));for(let he=0;he<6;he++)if(Ge){qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ce[he].width,ce[he].height,Oe,Ie,ce[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ee,ce[he].width,ce[he].height,0,Oe,Ie,ce[he].data);for(let D=0;D<De.length;D++){let me=De[D].image[he].image;qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D+1,0,0,me.width,me.height,Oe,Ie,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D+1,Ee,me.width,me.height,0,Oe,Ie,me.data)}}else{qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Oe,Ie,ce[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ee,Oe,Ie,ce[he]);for(let D=0;D<De.length;D++){let pe=De[D];qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D+1,0,0,Oe,Ie,pe.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D+1,Ee,Oe,Ie,pe.image[he])}}}y(_,We)&&m(n.TEXTURE_CUBE_MAP),se.__version=ne.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function Z(b,_,J,te,ne,se){let ve=s.convert(J.format,J.colorSpace),ue=s.convert(J.type),Me=x(J.internalFormat,ve,ue,J.colorSpace);if(!i.get(_).__hasExternalTextures){let Ge=Math.max(1,_.width>>se),ce=Math.max(1,_.height>>se);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,se,Me,Ge,ce,_.depth,0,ve,ue,null):t.texImage2D(ne,se,Me,Ge,ce,0,ve,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),ge(_)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,ne,i.get(J).__webglTexture,0,xe(_)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,ne,i.get(J).__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(b,_,J){if(n.bindRenderbuffer(n.RENDERBUFFER,b),_.depthBuffer&&!_.stencilBuffer){let te=r===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(J||ge(_)){let ne=_.depthTexture;ne&&ne.isDepthTexture&&(ne.type===mi?te=n.DEPTH_COMPONENT32F:ne.type===pi&&(te=n.DEPTH_COMPONENT24));let se=xe(_);ge(_)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,te,_.width,_.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,se,te,_.width,_.height)}else n.renderbufferStorage(n.RENDERBUFFER,te,_.width,_.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,b)}else if(_.depthBuffer&&_.stencilBuffer){let te=xe(_);J&&ge(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,n.DEPTH24_STENCIL8,_.width,_.height):ge(_)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,n.DEPTH24_STENCIL8,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,b)}else{let te=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let ne=0;ne<te.length;ne++){let se=te[ne],ve=s.convert(se.format,se.colorSpace),ue=s.convert(se.type),Me=x(se.internalFormat,ve,ue,se.colorSpace),be=xe(_);J&&ge(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,Me,_.width,_.height):ge(_)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,Me,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Me,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function le(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),L(_.depthTexture,0);let te=i.get(_.depthTexture).__webglTexture,ne=xe(_);if(_.depthTexture.format===Ci)ge(_)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(_.depthTexture.format===wU)ge(_)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function X(b){let _=i.get(b),J=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");le(_.__webglFramebuffer,b)}else if(J){_.__webglDepthbuffer=[];for(let te=0;te<6;te++)t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[te]),_.__webglDepthbuffer[te]=n.createRenderbuffer(),re(_.__webglDepthbuffer[te],b,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=n.createRenderbuffer(),re(_.__webglDepthbuffer,b,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(b,_,J){let te=i.get(b);_!==void 0&&Z(te.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&X(b)}function P(b){let _=b.texture,J=i.get(b),te=i.get(_);b.addEventListener("dispose",I),b.isWebGLMultipleRenderTargets!==!0&&(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=_.version,a.memory.textures++);let ne=b.isWebGLCubeRenderTarget===!0,se=b.isWebGLMultipleRenderTargets===!0,ve=p(b)||r;if(ne){J.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(r&&_.mipmaps&&_.mipmaps.length>0){J.__webglFramebuffer[ue]=[];for(let Me=0;Me<_.mipmaps.length;Me++)J.__webglFramebuffer[ue][Me]=n.createFramebuffer()}else J.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(r&&_.mipmaps&&_.mipmaps.length>0){J.__webglFramebuffer=[];for(let ue=0;ue<_.mipmaps.length;ue++)J.__webglFramebuffer[ue]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(se)if(U.drawBuffers){let ue=b.texture;for(let Me=0,be=ue.length;Me<be;Me++){let Ge=i.get(ue[Me]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(r&&b.samples>0&&ge(b)===!1){let ue=se?_:[_];J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Me=0;Me<ue.length;Me++){let be=ue[Me];J.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[Me]);let Ge=s.convert(be.format,be.colorSpace),ce=s.convert(be.type),st=x(be.internalFormat,Ge,ce,be.colorSpace,b.isXRRenderTarget===!0),We=xe(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,st,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,J.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),re(J.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),V(n.TEXTURE_CUBE_MAP,_,ve);for(let ue=0;ue<6;ue++)if(r&&_.mipmaps&&_.mipmaps.length>0)for(let Me=0;Me<_.mipmaps.length;Me++)Z(J.__webglFramebuffer[ue][Me],b,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Me);else Z(J.__webglFramebuffer[ue],b,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);y(_,ve)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){let ue=b.texture;for(let Me=0,be=ue.length;Me<be;Me++){let Ge=ue[Me],ce=i.get(Ge);t.bindTexture(n.TEXTURE_2D,ce.__webglTexture),V(n.TEXTURE_2D,Ge,ve),Z(J.__webglFramebuffer,b,Ge,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,0),y(Ge,ve)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(r?ue=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ue,te.__webglTexture),V(ue,_,ve),r&&_.mipmaps&&_.mipmaps.length>0)for(let Me=0;Me<_.mipmaps.length;Me++)Z(J.__webglFramebuffer[Me],b,_,n.COLOR_ATTACHMENT0,ue,Me);else Z(J.__webglFramebuffer,b,_,n.COLOR_ATTACHMENT0,ue,0);y(_,ve)&&m(ue),t.unbindTexture()}b.depthBuffer&&X(b)}function Se(b){let _=p(b)||r,J=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let te=0,ne=J.length;te<ne;te++){let se=J[te];if(y(se,_)){let ve=b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ue=i.get(se).__webglTexture;t.bindTexture(ve,ue),m(ve),t.unbindTexture()}}}function de(b){if(r&&b.samples>0&&ge(b)===!1){let _=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],J=b.width,te=b.height,ne=n.COLOR_BUFFER_BIT,se=[],ve=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(b),Me=b.isWebGLMultipleRenderTargets===!0;if(Me)for(let be=0;be<_.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let be=0;be<_.length;be++){se.push(n.COLOR_ATTACHMENT0+be),b.depthBuffer&&se.push(ve);let Ge=ue.__ignoreDepthValues!==void 0?ue.__ignoreDepthValues:!1;if(Ge===!1&&(b.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),Me&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[be]),Ge===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[ve]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[ve])),Me){let ce=i.get(_[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,J,te,0,0,J,te,ne,n.NEAREST),o&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let be=0;be<_.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,ue.__webglColorRenderbuffer[be]);let Ge=i.get(_[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}}function xe(b){return Math.min(U.maxSamples,b.samples)}function ge(b){let _=i.get(b);return r&&b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Qe(b){let _=a.render.frame;l.get(b)!==_&&(l.set(b,_),b.update())}function ie(b,_){let J=b.colorSpace,te=b.format,ne=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Za||J!==kn&&J!==Un&&(rt.getTransfer(J)===ht?r===!1?e.has("EXT_sRGB")===!0&&te===An?(b.format=Za,b.minFilter=nn,b.generateMipmaps=!1):_=ar.sRGBToLinear(_):(te!==An||ne!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),_}this.allocateTextureUnit=R,this.resetTextureUnits=k,this.setTexture2D=L,this.setTexture2DArray=C,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=Ue,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=ge}function hy(n,e,t){let i=t.isWebGL2;function U(s,a=Un){let r,c=rt.getTransfer(a);if(s===vi)return n.UNSIGNED_BYTE;if(s===vu)return n.UNSIGNED_SHORT_4_4_4_4;if(s===yu)return n.UNSIGNED_SHORT_5_5_5_1;if(s===U0)return n.BYTE;if(s===s0)return n.SHORT;if(s===So)return n.UNSIGNED_SHORT;if(s===gu)return n.INT;if(s===pi)return n.UNSIGNED_INT;if(s===mi)return n.FLOAT;if(s===BU)return i?n.HALF_FLOAT:(r=e.get("OES_texture_half_float"),r!==null?r.HALF_FLOAT_OES:null);if(s===r0)return n.ALPHA;if(s===An)return n.RGBA;if(s===a0)return n.LUMINANCE;if(s===o0)return n.LUMINANCE_ALPHA;if(s===Ci)return n.DEPTH_COMPONENT;if(s===wU)return n.DEPTH_STENCIL;if(s===Za)return r=e.get("EXT_sRGB"),r!==null?r.SRGB_ALPHA_EXT:null;if(s===c0)return n.RED;if(s===xu)return n.RED_INTEGER;if(s===l0)return n.RG;if(s===Mu)return n.RG_INTEGER;if(s===wu)return n.RGBA_INTEGER;if(s===ca||s===la||s===ua||s===ha)if(c===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(s===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(s===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===jc||s===el||s===tl||s===nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(s===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===$u)return r=e.get("WEBGL_compressed_texture_etc1"),r!==null?r.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===il||s===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(s===il)return c===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(s===Ul)return c===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===sl||s===rl||s===al||s===ol||s===cl||s===ll||s===ul||s===hl||s===fl||s===dl||s===pl||s===ml||s===gl||s===vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(s===sl)return c===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===rl)return c===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===al)return c===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===ol)return c===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===cl)return c===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ll)return c===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ul)return c===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===hl)return c===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===fl)return c===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===dl)return c===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===pl)return c===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ml)return c===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===gl)return c===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===vl)return c===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===fa||s===yl||s===xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(s===fa)return c===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===u0||s===Ml||s===wl||s===$l)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(s===fa)return r.COMPRESSED_RED_RGTC1_EXT;if(s===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Oi?i?n.UNSIGNED_INT_24_8:(r=e.get("WEBGL_depth_texture"),r!==null?r.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:U}}function py(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Tu(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function U(p,f,y,m,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(p,f):f.isMeshToonMaterial?(s(p,f),u(p,f)):f.isMeshPhongMaterial?(s(p,f),l(p,f)):f.isMeshStandardMaterial?(s(p,f),h(p,f),f.isMeshPhysicalMaterial&&d(p,f,x)):f.isMeshMatcapMaterial?(s(p,f),g(p,f)):f.isMeshDepthMaterial?s(p,f):f.isMeshDistanceMaterial?(s(p,f),v(p,f)):f.isMeshNormalMaterial?s(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&r(p,f)):f.isPointsMaterial?c(p,f,y,m):f.isSpriteMaterial?o(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===sn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===sn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=e.get(f).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let m=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*m,t(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function r(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,y,m){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=m*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function h(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),e.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,y){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===sn&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){let y=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:U}}function my(n,e,t,i){let U={},s={},a=[],r=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,m){let x=m.program;i.uniformBlockBinding(y,x)}function o(y,m){let x=U[y.id];x===void 0&&(g(y),x=l(y),U[y.id]=x,y.addEventListener("dispose",p));let E=m.program;i.updateUBOMapping(y,E);let $=e.render.frame;s[y.id]!==$&&(h(y),s[y.id]=$)}function l(y){let m=u();y.__bindingPointIndex=m;let x=n.createBuffer(),E=y.__size,$=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,E,$),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,m,x),x}function u(){for(let y=0;y<r;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let m=U[y.id],x=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,m);for(let $=0,S=x.length;$<S;$++){let I=Array.isArray(x[$])?x[$]:[x[$]];for(let M=0,w=I.length;M<w;M++){let T=I[M];if(d(T,$,M,E)===!0){let O=T.__offset,k=Array.isArray(T.value)?T.value:[T.value],R=0;for(let N=0;N<k.length;N++){let L=k[N],C=v(L);typeof L=="number"||typeof L=="boolean"?(T.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,O+R,T.__data)):L.isMatrix3?(T.__data[0]=L.elements[0],T.__data[1]=L.elements[1],T.__data[2]=L.elements[2],T.__data[3]=0,T.__data[4]=L.elements[3],T.__data[5]=L.elements[4],T.__data[6]=L.elements[5],T.__data[7]=0,T.__data[8]=L.elements[6],T.__data[9]=L.elements[7],T.__data[10]=L.elements[8],T.__data[11]=0):(L.toArray(T.__data,R),R+=C.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,m,x,E){let $=y.value,S=m+"_"+x;if(E[S]===void 0)return typeof $=="number"||typeof $=="boolean"?E[S]=$:E[S]=$.clone(),!0;{let I=E[S];if(typeof $=="number"||typeof $=="boolean"){if(I!==$)return E[S]=$,!0}else if(I.equals($)===!1)return I.copy($),!0}return!1}function g(y){let m=y.uniforms,x=0,E=16;for(let S=0,I=m.length;S<I;S++){let M=Array.isArray(m[S])?m[S]:[m[S]];for(let w=0,T=M.length;w<T;w++){let O=M[w],k=Array.isArray(O.value)?O.value:[O.value];for(let R=0,N=k.length;R<N;R++){let L=k[R],C=v(L),q=x%E;q!==0&&E-q<C.boundary&&(x+=E-q),O.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=C.storage}}}let $=x%E;return $>0&&(x+=E-$),y.__size=x,y.__cache={},this}function v(y){let m={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(m.boundary=4,m.storage=4):y.isVector2?(m.boundary=8,m.storage=8):y.isVector3||y.isColor?(m.boundary=16,m.storage=12):y.isVector4?(m.boundary=16,m.storage=16):y.isMatrix3?(m.boundary=48,m.storage=48):y.isMatrix4?(m.boundary=64,m.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),m}function p(y){let m=y.target;m.removeEventListener("dispose",p);let x=a.indexOf(m.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(U[m.id]),delete U[m.id],delete s[m.id]}function f(){for(let y in U)n.deleteBuffer(U[y]);a=[],U={},s={}}return{bind:c,update:o,dispose:f}}function To(){let n=0,e=0,t=0,i=0;function U(s,a,r,c){n=s,e=r,t=-3*s+3*a-2*r-c,i=2*s-2*a+r+c}return{initCatmullRom:function(s,a,r,c,o){U(a,r,o*(r-s),o*(c-a))},initNonuniformCatmullRom:function(s,a,r,c,o,l,u){let h=(a-s)/o-(r-s)/(o+l)+(r-a)/l,d=(r-a)/l-(c-a)/(l+u)+(c-r)/u;h*=l,d*=l,U(a,r,h,d)},calc:function(s){let a=s*s,r=a*s;return n+e*s+t*a+i*r}}}function js(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function gy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Tp,Jc,Ip,du,bp,ii,yi,sn,et,rn,mU,Wc,Bc,Yc,Ft,Dn,Fp,Ap,Qc,KU,At,vt,kp,$o,JU,at,Np,Op,Cp,Lp,qp,Hp,Gp,Pp,Dp,Vp,Eo,zp,yU,Zp,Kp,Jp,Wp,pu,Bp,Yp,gi,Qp,Xp,jp,e0,t0,n0,mu,xU,MU,Da,Va,gr,WU,mn,za,jt,Xc,oa,nn,i0,qi,vi,U0,s0,So,gu,pi,mi,BU,vu,yu,Oi,r0,An,a0,o0,Ci,wU,c0,xu,l0,Mu,wu,ca,la,ua,ha,jc,el,tl,nl,$u,il,Ul,sl,rl,al,ol,cl,ll,ul,hl,fl,dl,pl,ml,gl,vl,fa,yl,xl,u0,Ml,wl,$l,er,tr,da,El,Sl,_l,Eu,Li,h0,f0,d0,p0,Un,Gt,kn,_o,vr,nr,ht,ir,Ur,Qi,Rl,m0,g0,v0,Su,y0,x0,M0,w0,Tl,Di,Il,Za,si,sr,xi,zt,pa,Ka,Ke,ze,ga,Fl,Al,kl,bs,S0,rt,Xi,ar,_0,or,R0,an,Ze,Wa,Nn,cr,Ba,gn,K,xa,Nl,Hi,Xn,In,Fs,ji,eU,tU,li,ui,Ii,GU,As,ks,bi,T0,PU,wa,YU,jn,$a,Ns,hi,Ea,Os,Sa,Ya,Mt,nU,bn,I0,b0,fi,Cs,dn,Ol,Cl,$U,lr,F0,Ll,iU,ei,Ls,DU,A0,k0,ql,Hl,Gl,N0,O0,On,Fn,ti,_a,ni,UU,sU,Pl,Ra,Ta,Ia,qs,fU,Ru,di,Hs,nt,Zt,C0,EU,ur,bt,Gs,gt,SU,_U,Ut,L0,wn,Fa,rU,pn,VU,Lt,ft,Dl,Fi,Ps,Vl,aU,oU,cU,Aa,Ds,Vs,zs,Zs,zl,Zl,Kl,Ks,Js,we,QU,G0,P0,D0,$e,TU,en,lU,uU,Qa,hr,Xa,ka,V0,z0,Ui,Ai,Bs,fr,Jt,K0,J0,W0,B0,Y0,Q0,X0,j0,em,tm,nm,im,Um,sm,rm,am,om,cm,lm,um,hm,fm,dm,pm,mm,gm,vm,ym,xm,Mm,wm,$m,Em,Sm,_m,Rm,Tm,Im,bm,Fm,Am,km,Nm,Om,Cm,Lm,qm,Hm,Gm,Pm,Dm,Vm,zm,Zm,Km,Jm,Wm,Bm,Ym,Qm,Xm,jm,e1,t1,n1,i1,U1,s1,r1,a1,o1,c1,l1,u1,h1,f1,d1,p1,m1,g1,v1,y1,x1,M1,w1,$1,E1,S1,_1,R1,T1,I1,b1,F1,A1,k1,N1,O1,C1,L1,q1,H1,G1,P1,D1,V1,z1,Z1,K1,J1,W1,B1,Y1,Q1,X1,j1,eg,tg,ng,ig,Ug,sg,rg,ag,og,cg,lg,ug,hg,fg,dg,pg,mg,gg,vg,yg,xg,Mg,wg,$g,Eg,He,fe,Pn,Ys,ja,dU,Jl,Ni,Na,Wl,Oa,Ca,La,ki,hU,Bl,dr,pr,bu,Fu,Au,ku,Nu,jl,eu,tu,nu,iu,eo,to,no,qa,vU,Iv,bv,Hv,Gv,Dv,Yv,Uo,so,iy,ro,ao,ay,oy,oo,qt,fy,ZU,co,XU,lo,Mi,mr,uo,Xs,Ha,Ga,Pa,wi,jU,IU,ho,fo,po,Cn,Gi,mo,go,vo,es,Pi,yo,xo,vy,Mo,bU,Io,yy,bo,xy,My,wy,$y,Ey,Sy,_y,wo,mt,hM,Be=je(()=>{Tp=0,Jc=1,Ip=2,du=1,bp=2,ii=3,yi=0,sn=1,et=2,rn=0,mU=1,Wc=2,Bc=3,Yc=4,Ft=5,Dn=100,Fp=101,Ap=102,Qc=103,KU=104,At=200,vt=201,kp=202,$o=203,JU=204,at=205,Np=206,Op=207,Cp=208,Lp=209,qp=210,Hp=211,Gp=212,Pp=213,Dp=214,Vp=0,Eo=1,zp=2,yU=3,Zp=4,Kp=5,Jp=6,Wp=7,pu=0,Bp=1,Yp=2,gi=0,Qp=1,Xp=2,jp=3,e0=4,t0=5,n0=6,mu=300,xU=301,MU=302,Da=303,Va=304,gr=306,WU=1e3,mn=1001,za=1002,jt=1003,Xc=1004,oa=1005,nn=1006,i0=1007,qi=1008,vi=1009,U0=1010,s0=1011,So=1012,gu=1013,pi=1014,mi=1015,BU=1016,vu=1017,yu=1018,Oi=1020,r0=1021,An=1023,a0=1024,o0=1025,Ci=1026,wU=1027,c0=1028,xu=1029,l0=1030,Mu=1031,wu=1033,ca=33776,la=33777,ua=33778,ha=33779,jc=35840,el=35841,tl=35842,nl=35843,$u=36196,il=37492,Ul=37496,sl=37808,rl=37809,al=37810,ol=37811,cl=37812,ll=37813,ul=37814,hl=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,vl=37821,fa=36492,yl=36494,xl=36495,u0=36283,Ml=36284,wl=36285,$l=36286,er=2300,tr=2301,da=2302,El=2400,Sl=2401,_l=2402,Eu=3e3,Li=3001,h0=3200,f0=3201,d0=0,p0=1,Un="",Gt="srgb",kn="srgb-linear",_o="display-p3",vr="display-p3-linear",nr="linear",ht="srgb",ir="rec709",Ur="p3",Qi=7680,Rl=519,m0=512,g0=513,v0=514,Su=515,y0=516,x0=517,M0=518,w0=519,Tl=35044,Di=35048,Il="300 es",Za=1035,si=2e3,sr=2001,xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let U=this._listeners[e];if(U!==void 0){let s=U.indexOf(t);s!==-1&&U.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let U=i.slice(0);for(let s=0,a=U.length;s<a;s++)U[s].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pa=Math.PI/180,Ka=180/Math.PI;Ke=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,U=e.elements;return this.x=U[0]*t+U[3]*i+U[6],this.y=U[1]*t+U[4]*i+U[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),U=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*U+e.x,this.y=s*U+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class n{constructor(e,t,i,U,s,a,r,c,o){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,U,s,a,r,c,o)}set(e,t,i,U,s,a,r,c,o){let l=this.elements;return l[0]=e,l[1]=U,l[2]=r,l[3]=t,l[4]=s,l[5]=c,l[6]=i,l[7]=a,l[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,U=t.elements,s=this.elements,a=i[0],r=i[3],c=i[6],o=i[1],l=i[4],u=i[7],h=i[2],d=i[5],g=i[8],v=U[0],p=U[3],f=U[6],y=U[1],m=U[4],x=U[7],E=U[2],$=U[5],S=U[8];return s[0]=a*v+r*y+c*E,s[3]=a*p+r*m+c*$,s[6]=a*f+r*x+c*S,s[1]=o*v+l*y+u*E,s[4]=o*p+l*m+u*$,s[7]=o*f+l*x+u*S,s[2]=h*v+d*y+g*E,s[5]=h*p+d*m+g*$,s[8]=h*f+d*x+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],U=e[2],s=e[3],a=e[4],r=e[5],c=e[6],o=e[7],l=e[8];return t*a*l-t*r*o-i*s*l+i*r*c+U*s*o-U*a*c}invert(){let e=this.elements,t=e[0],i=e[1],U=e[2],s=e[3],a=e[4],r=e[5],c=e[6],o=e[7],l=e[8],u=l*a-r*o,h=r*c-l*s,d=o*s-a*c,g=t*u+i*h+U*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(U*o-l*i)*v,e[2]=(r*i-U*a)*v,e[3]=h*v,e[4]=(l*t-U*c)*v,e[5]=(U*s-r*t)*v,e[6]=d*v,e[7]=(i*c-o*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,U,s,a,r){let c=Math.cos(s),o=Math.sin(s);return this.set(i*c,i*o,-i*(c*a+o*r)+a+e,-U*o,U*c,-U*(-o*a+c*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(ga.makeScale(e,t)),this}rotate(e){return this.premultiply(ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let U=0;U<9;U++)if(t[U]!==i[U])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ga=new ze;Fl={};Al=new ze().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),kl=new ze().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),bs={[kn]:{transfer:nr,primaries:ir,toReference:n=>n,fromReference:n=>n},[Gt]:{transfer:ht,primaries:ir,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[vr]:{transfer:nr,primaries:Ur,toReference:n=>n.applyMatrix3(kl),fromReference:n=>n.applyMatrix3(Al)},[_o]:{transfer:ht,primaries:Ur,toReference:n=>n.convertSRGBToLinear().applyMatrix3(kl),fromReference:n=>n.applyMatrix3(Al).convertLinearToSRGB()}},S0=new Set([kn,vr]),rt={enabled:!0,_workingColorSpace:kn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!S0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=bs[e].toReference,U=bs[t].fromReference;return U(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return bs[n].primaries},getTransfer:function(n){return n===Un?nr:bs[n].transfer}};ar=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xi===void 0&&(Xi=rr("canvas")),Xi.width=e.width,Xi.height=e.height;let i=Xi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Xi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let U=i.getImageData(0,0,e.width,e.height),s=U.data;for(let a=0;a<s.length;a++)s[a]=gU(s[a]/255)*255;return i.putImageData(U,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gU(t[i]/255)*255):t[i]=gU(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_0=0,or=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=ts(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},U=this.data;if(U!==null){let s;if(Array.isArray(U)){s=[];for(let a=0,r=U.length;a<r;a++)U[a].isDataTexture?s.push(ya(U[a].image)):s.push(ya(U[a]))}else s=ya(U);i.url=s}return t||(e.images[this.uuid]=i),i}};R0=0,an=class n extends xi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=mn,U=mn,s=nn,a=qi,r=An,c=vi,o=n.DEFAULT_ANISOTROPY,l=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=ts(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=U,this.magFilter=s,this.minFilter=a,this.anisotropy=o,this.format=r,this.internalFormat=null,this.type=c,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof l=="string"?this.colorSpace=l:(zU("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=l===Li?Gt:Un),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case WU:e.x=e.x-Math.floor(e.x);break;case mn:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case WU:e.y=e.y-Math.floor(e.y);break;case mn:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return zU("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Gt?Li:Eu}set encoding(e){zU("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Li?Gt:Un}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=mu;an.DEFAULT_ANISOTROPY=1;Ze=class n{constructor(e=0,t=0,i=0,U=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=U}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,U){return this.x=e,this.y=t,this.z=i,this.w=U,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,U=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*U+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*U+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*U+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*U+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,U,s,c=e.elements,o=c[0],l=c[4],u=c[8],h=c[1],d=c[5],g=c[9],v=c[2],p=c[6],f=c[10];if(Math.abs(l-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(l+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(o+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(o+1)/2,x=(d+1)/2,E=(f+1)/2,$=(l+h)/4,S=(u+v)/4,I=(g+p)/4;return m>x&&m>E?m<.01?(i=0,U=.707106781,s=.707106781):(i=Math.sqrt(m),U=$/i,s=S/i):x>E?x<.01?(i=.707106781,U=0,s=.707106781):(U=Math.sqrt(x),i=$/U,s=I/U):E<.01?(i=.707106781,U=.707106781,s=0):(s=Math.sqrt(E),i=S/s,U=I/s),this.set(i,U,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(h-l)*(h-l));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-v)/y,this.z=(h-l)/y,this.w=Math.acos((o+d+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wa=class extends xi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let U={width:e,height:t,depth:1};i.encoding!==void 0&&(zU("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Li?Gt:Un),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new an(U,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new or(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Wa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},cr=class extends an{constructor(e=null,t=1,i=1,U=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:U},this.magFilter=jt,this.minFilter=jt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ba=class extends an{constructor(e=null,t=1,i=1,U=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:U},this.magFilter=jt,this.minFilter=jt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gn=class{constructor(e=0,t=0,i=0,U=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=U}static slerpFlat(e,t,i,U,s,a,r){let c=i[U+0],o=i[U+1],l=i[U+2],u=i[U+3],h=s[a+0],d=s[a+1],g=s[a+2],v=s[a+3];if(r===0){e[t+0]=c,e[t+1]=o,e[t+2]=l,e[t+3]=u;return}if(r===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==h||o!==d||l!==g){let p=1-r,f=c*h+o*d+l*g+u*v,y=f>=0?1:-1,m=1-f*f;if(m>Number.EPSILON){let E=Math.sqrt(m),$=Math.atan2(E,f*y);p=Math.sin(p*$)/E,r=Math.sin(r*$)/E}let x=r*y;if(c=c*p+h*x,o=o*p+d*x,l=l*p+g*x,u=u*p+v*x,p===1-r){let E=1/Math.sqrt(c*c+o*o+l*l+u*u);c*=E,o*=E,l*=E,u*=E}}e[t]=c,e[t+1]=o,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,U,s,a){let r=i[U],c=i[U+1],o=i[U+2],l=i[U+3],u=s[a],h=s[a+1],d=s[a+2],g=s[a+3];return e[t]=r*g+l*u+c*d-o*h,e[t+1]=c*g+l*h+o*u-r*d,e[t+2]=o*g+l*d+r*h-c*u,e[t+3]=l*g-r*u-c*h-o*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,U){return this._x=e,this._y=t,this._z=i,this._w=U,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,U=e._y,s=e._z,a=e._order,r=Math.cos,c=Math.sin,o=r(i/2),l=r(U/2),u=r(s/2),h=c(i/2),d=c(U/2),g=c(s/2);switch(a){case"XYZ":this._x=h*l*u+o*d*g,this._y=o*d*u-h*l*g,this._z=o*l*g+h*d*u,this._w=o*l*u-h*d*g;break;case"YXZ":this._x=h*l*u+o*d*g,this._y=o*d*u-h*l*g,this._z=o*l*g-h*d*u,this._w=o*l*u+h*d*g;break;case"ZXY":this._x=h*l*u-o*d*g,this._y=o*d*u+h*l*g,this._z=o*l*g+h*d*u,this._w=o*l*u-h*d*g;break;case"ZYX":this._x=h*l*u-o*d*g,this._y=o*d*u+h*l*g,this._z=o*l*g-h*d*u,this._w=o*l*u+h*d*g;break;case"YZX":this._x=h*l*u+o*d*g,this._y=o*d*u+h*l*g,this._z=o*l*g-h*d*u,this._w=o*l*u-h*d*g;break;case"XZY":this._x=h*l*u-o*d*g,this._y=o*d*u-h*l*g,this._z=o*l*g+h*d*u,this._w=o*l*u+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,U=Math.sin(i);return this._x=e.x*U,this._y=e.y*U,this._z=e.z*U,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],U=t[4],s=t[8],a=t[1],r=t[5],c=t[9],o=t[2],l=t[6],u=t[10],h=i+r+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(l-c)*d,this._y=(s-o)*d,this._z=(a-U)*d}else if(i>r&&i>u){let d=2*Math.sqrt(1+i-r-u);this._w=(l-c)/d,this._x=.25*d,this._y=(U+a)/d,this._z=(s+o)/d}else if(r>u){let d=2*Math.sqrt(1+r-i-u);this._w=(s-o)/d,this._x=(U+a)/d,this._y=.25*d,this._z=(c+l)/d}else{let d=2*Math.sqrt(1+u-i-r);this._w=(a-U)/d,this._x=(s+o)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let U=Math.min(1,t/i);return this.slerp(e,U),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,U=e._y,s=e._z,a=e._w,r=t._x,c=t._y,o=t._z,l=t._w;return this._x=i*l+a*r+U*o-s*c,this._y=U*l+a*c+s*r-i*o,this._z=s*l+a*o+i*c-U*r,this._w=a*l-i*r-U*c-s*o,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,U=this._y,s=this._z,a=this._w,r=a*e._w+i*e._x+U*e._y+s*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=a,this._x=i,this._y=U,this._z=s,this;let c=1-r*r;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*U+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let o=Math.sqrt(c),l=Math.atan2(o,r),u=Math.sin((1-t)*l)/o,h=Math.sin(t*l)/o;return this._w=a*u+this._w*h,this._x=i*u+this._x*h,this._y=U*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),U=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(U),i*Math.sin(s),i*Math.cos(s),t*Math.sin(U))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,U=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*U,this.y=s[1]*t+s[4]*i+s[7]*U,this.z=s[2]*t+s[5]*i+s[8]*U,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,U=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*U+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*U+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*U+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*U+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,U=this.z,s=e.x,a=e.y,r=e.z,c=e.w,o=2*(a*U-r*i),l=2*(r*t-s*U),u=2*(s*i-a*t);return this.x=t+c*o+a*u-r*l,this.y=i+c*l+r*o-s*u,this.z=U+c*u+s*l-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,U=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*U,this.y=s[1]*t+s[5]*i+s[9]*U,this.z=s[2]*t+s[6]*i+s[10]*U,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,U=e.y,s=e.z,a=t.x,r=t.y,c=t.z;return this.x=U*c-s*r,this.y=s*a-i*c,this.z=i*r-U*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xa.copy(this).projectOnVector(e),this.sub(xa)}reflect(e){return this.sub(xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,U=this.z-e.z;return t*t+i*i+U*U}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let U=Math.sin(t)*e;return this.x=U*Math.sin(i),this.y=Math.cos(t)*e,this.z=U*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),U=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=U,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xa=new K,Nl=new gn,Hi=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,r=s.count;a<r;a++)e.isMesh===!0?e.getVertexPosition(a,In):In.fromBufferAttribute(s,a),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fs.copy(i.boundingBox)),Fs.applyMatrix4(e.matrixWorld),this.union(Fs)}let U=e.children;for(let s=0,a=U.length;s<a;s++)this.expandByObject(U[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(GU),As.subVectors(this.max,GU),ji.subVectors(e.a,GU),eU.subVectors(e.b,GU),tU.subVectors(e.c,GU),li.subVectors(eU,ji),ui.subVectors(tU,eU),Ii.subVectors(ji,tU);let t=[0,-li.z,li.y,0,-ui.z,ui.y,0,-Ii.z,Ii.y,li.z,0,-li.x,ui.z,0,-ui.x,Ii.z,0,-Ii.x,-li.y,li.x,0,-ui.y,ui.x,0,-Ii.y,Ii.x,0];return!Ma(t,ji,eU,tU,As)||(t=[1,0,0,0,1,0,0,0,1],!Ma(t,ji,eU,tU,As))?!1:(ks.crossVectors(li,ui),t=[ks.x,ks.y,ks.z],Ma(t,ji,eU,tU,As))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xn=[new K,new K,new K,new K,new K,new K,new K,new K],In=new K,Fs=new Hi,ji=new K,eU=new K,tU=new K,li=new K,ui=new K,Ii=new K,GU=new K,As=new K,ks=new K,bi=new K;T0=new Hi,PU=new K,wa=new K,YU=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):T0.setFromPoints(e).getCenter(i);let U=0;for(let s=0,a=e.length;s<a;s++)U=Math.max(U,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(U),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;PU.subVectors(e,this.center);let t=PU.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),U=(i-this.radius)*.5;this.center.addScaledVector(PU,U/i),this.radius+=U}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(PU.copy(e.center).add(wa)),this.expandByPoint(PU.copy(e.center).sub(wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},jn=new K,$a=new K,Ns=new K,hi=new K,Ea=new K,Os=new K,Sa=new K,Ya=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,U){$a.copy(e).add(t).multiplyScalar(.5),Ns.copy(t).sub(e).normalize(),hi.copy(this.origin).sub($a);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ns),r=hi.dot(this.direction),c=-hi.dot(Ns),o=hi.lengthSq(),l=Math.abs(1-a*a),u,h,d,g;if(l>0)if(u=a*c-r,h=a*r-c,g=s*l,u>=0)if(h>=-g)if(h<=g){let v=1/l;u*=v,h*=v,d=u*(u+a*h+2*r)+h*(a*u+h+2*c)+o}else h=s,u=Math.max(0,-(a*h+r)),d=-u*u+h*(h+2*c)+o;else h=-s,u=Math.max(0,-(a*h+r)),d=-u*u+h*(h+2*c)+o;else h<=-g?(u=Math.max(0,-(-a*s+r)),h=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+h*(h+2*c)+o):h<=g?(u=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+o):(u=Math.max(0,-(a*s+r)),h=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+h*(h+2*c)+o);else h=a>0?-s:s,u=Math.max(0,-(a*h+r)),d=-u*u+h*(h+2*c)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,u),U&&U.copy($a).addScaledVector(Ns,h),d}intersectSphere(e,t){jn.subVectors(e.center,this.origin);let i=jn.dot(this.direction),U=jn.dot(jn)-i*i,s=e.radius*e.radius;if(U>s)return null;let a=Math.sqrt(s-U),r=i-a,c=i+a;return c<0?null:r<0?this.at(c,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,U,s,a,r,c,o=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,h=this.origin;return o>=0?(i=(e.min.x-h.x)*o,U=(e.max.x-h.x)*o):(i=(e.max.x-h.x)*o,U=(e.min.x-h.x)*o),l>=0?(s=(e.min.y-h.y)*l,a=(e.max.y-h.y)*l):(s=(e.max.y-h.y)*l,a=(e.min.y-h.y)*l),i>a||s>U||((s>i||isNaN(i))&&(i=s),(a<U||isNaN(U))&&(U=a),u>=0?(r=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(r=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),i>c||r>U)||((r>i||i!==i)&&(i=r),(c<U||U!==U)&&(U=c),U<0)?null:this.at(i>=0?i:U,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,i,U,s){Ea.subVectors(t,e),Os.subVectors(i,e),Sa.crossVectors(Ea,Os);let a=this.direction.dot(Sa),r;if(a>0){if(U)return null;r=1}else if(a<0)r=-1,a=-a;else return null;hi.subVectors(this.origin,e);let c=r*this.direction.dot(Os.crossVectors(hi,Os));if(c<0)return null;let o=r*this.direction.dot(Ea.cross(hi));if(o<0||c+o>a)return null;let l=-r*hi.dot(Sa);return l<0?null:this.at(l/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class n{constructor(e,t,i,U,s,a,r,c,o,l,u,h,d,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,U,s,a,r,c,o,l,u,h,d,g,v,p)}set(e,t,i,U,s,a,r,c,o,l,u,h,d,g,v,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=U,f[1]=s,f[5]=a,f[9]=r,f[13]=c,f[2]=o,f[6]=l,f[10]=u,f[14]=h,f[3]=d,f[7]=g,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,U=1/nU.setFromMatrixColumn(e,0).length(),s=1/nU.setFromMatrixColumn(e,1).length(),a=1/nU.setFromMatrixColumn(e,2).length();return t[0]=i[0]*U,t[1]=i[1]*U,t[2]=i[2]*U,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,U=e.y,s=e.z,a=Math.cos(i),r=Math.sin(i),c=Math.cos(U),o=Math.sin(U),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=a*l,d=a*u,g=r*l,v=r*u;t[0]=c*l,t[4]=-c*u,t[8]=o,t[1]=d+g*o,t[5]=h-v*o,t[9]=-r*c,t[2]=v-h*o,t[6]=g+d*o,t[10]=a*c}else if(e.order==="YXZ"){let h=c*l,d=c*u,g=o*l,v=o*u;t[0]=h+v*r,t[4]=g*r-d,t[8]=a*o,t[1]=a*u,t[5]=a*l,t[9]=-r,t[2]=d*r-g,t[6]=v+h*r,t[10]=a*c}else if(e.order==="ZXY"){let h=c*l,d=c*u,g=o*l,v=o*u;t[0]=h-v*r,t[4]=-a*u,t[8]=g+d*r,t[1]=d+g*r,t[5]=a*l,t[9]=v-h*r,t[2]=-a*o,t[6]=r,t[10]=a*c}else if(e.order==="ZYX"){let h=a*l,d=a*u,g=r*l,v=r*u;t[0]=c*l,t[4]=g*o-d,t[8]=h*o+v,t[1]=c*u,t[5]=v*o+h,t[9]=d*o-g,t[2]=-o,t[6]=r*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,d=a*o,g=r*c,v=r*o;t[0]=c*l,t[4]=v-h*u,t[8]=g*u+d,t[1]=u,t[5]=a*l,t[9]=-r*l,t[2]=-o*l,t[6]=d*u+g,t[10]=h-v*u}else if(e.order==="XZY"){let h=a*c,d=a*o,g=r*c,v=r*o;t[0]=c*l,t[4]=-u,t[8]=o*l,t[1]=h*u+v,t[5]=a*l,t[9]=d*u-g,t[2]=g*u-d,t[6]=r*l,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I0,e,b0)}lookAt(e,t,i){let U=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),fi.crossVectors(i,dn),fi.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),fi.crossVectors(i,dn)),fi.normalize(),Cs.crossVectors(dn,fi),U[0]=fi.x,U[4]=Cs.x,U[8]=dn.x,U[1]=fi.y,U[5]=Cs.y,U[9]=dn.y,U[2]=fi.z,U[6]=Cs.z,U[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,U=t.elements,s=this.elements,a=i[0],r=i[4],c=i[8],o=i[12],l=i[1],u=i[5],h=i[9],d=i[13],g=i[2],v=i[6],p=i[10],f=i[14],y=i[3],m=i[7],x=i[11],E=i[15],$=U[0],S=U[4],I=U[8],M=U[12],w=U[1],T=U[5],O=U[9],k=U[13],R=U[2],N=U[6],L=U[10],C=U[14],q=U[3],H=U[7],A=U[11],G=U[15];return s[0]=a*$+r*w+c*R+o*q,s[4]=a*S+r*T+c*N+o*H,s[8]=a*I+r*O+c*L+o*A,s[12]=a*M+r*k+c*C+o*G,s[1]=l*$+u*w+h*R+d*q,s[5]=l*S+u*T+h*N+d*H,s[9]=l*I+u*O+h*L+d*A,s[13]=l*M+u*k+h*C+d*G,s[2]=g*$+v*w+p*R+f*q,s[6]=g*S+v*T+p*N+f*H,s[10]=g*I+v*O+p*L+f*A,s[14]=g*M+v*k+p*C+f*G,s[3]=y*$+m*w+x*R+E*q,s[7]=y*S+m*T+x*N+E*H,s[11]=y*I+m*O+x*L+E*A,s[15]=y*M+m*k+x*C+E*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],U=e[8],s=e[12],a=e[1],r=e[5],c=e[9],o=e[13],l=e[2],u=e[6],h=e[10],d=e[14],g=e[3],v=e[7],p=e[11],f=e[15];return g*(+s*c*u-U*o*u-s*r*h+i*o*h+U*r*d-i*c*d)+v*(+t*c*d-t*o*h+s*a*h-U*a*d+U*o*l-s*c*l)+p*(+t*o*u-t*r*d-s*a*u+i*a*d+s*r*l-i*o*l)+f*(-U*r*l-t*c*u+t*r*h+U*a*u-i*a*h+i*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let U=this.elements;return e.isVector3?(U[12]=e.x,U[13]=e.y,U[14]=e.z):(U[12]=e,U[13]=t,U[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],U=e[2],s=e[3],a=e[4],r=e[5],c=e[6],o=e[7],l=e[8],u=e[9],h=e[10],d=e[11],g=e[12],v=e[13],p=e[14],f=e[15],y=u*p*o-v*h*o+v*c*d-r*p*d-u*c*f+r*h*f,m=g*h*o-l*p*o-g*c*d+a*p*d+l*c*f-a*h*f,x=l*v*o-g*u*o+g*r*d-a*v*d-l*r*f+a*u*f,E=g*u*c-l*v*c-g*r*h+a*v*h+l*r*p-a*u*p,$=t*y+i*m+U*x+s*E;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/$;return e[0]=y*S,e[1]=(v*h*s-u*p*s-v*U*d+i*p*d+u*U*f-i*h*f)*S,e[2]=(r*p*s-v*c*s+v*U*o-i*p*o-r*U*f+i*c*f)*S,e[3]=(u*c*s-r*h*s-u*U*o+i*h*o+r*U*d-i*c*d)*S,e[4]=m*S,e[5]=(l*p*s-g*h*s+g*U*d-t*p*d-l*U*f+t*h*f)*S,e[6]=(g*c*s-a*p*s-g*U*o+t*p*o+a*U*f-t*c*f)*S,e[7]=(a*h*s-l*c*s+l*U*o-t*h*o-a*U*d+t*c*d)*S,e[8]=x*S,e[9]=(g*u*s-l*v*s-g*i*d+t*v*d+l*i*f-t*u*f)*S,e[10]=(a*v*s-g*r*s+g*i*o-t*v*o-a*i*f+t*r*f)*S,e[11]=(l*r*s-a*u*s-l*i*o+t*u*o+a*i*d-t*r*d)*S,e[12]=E*S,e[13]=(l*v*U-g*u*U+g*i*h-t*v*h-l*i*p+t*u*p)*S,e[14]=(g*r*U-a*v*U-g*i*c+t*v*c+a*i*p-t*r*p)*S,e[15]=(a*u*U-l*r*U+l*i*c-t*u*c-a*i*h+t*r*h)*S,this}scale(e){let t=this.elements,i=e.x,U=e.y,s=e.z;return t[0]*=i,t[4]*=U,t[8]*=s,t[1]*=i,t[5]*=U,t[9]*=s,t[2]*=i,t[6]*=U,t[10]*=s,t[3]*=i,t[7]*=U,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],U=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,U))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),U=Math.sin(t),s=1-i,a=e.x,r=e.y,c=e.z,o=s*a,l=s*r;return this.set(o*a+i,o*r-U*c,o*c+U*r,0,o*r+U*c,l*r+i,l*c-U*a,0,o*c-U*r,l*c+U*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,U,s,a){return this.set(1,i,s,0,e,1,a,0,t,U,1,0,0,0,0,1),this}compose(e,t,i){let U=this.elements,s=t._x,a=t._y,r=t._z,c=t._w,o=s+s,l=a+a,u=r+r,h=s*o,d=s*l,g=s*u,v=a*l,p=a*u,f=r*u,y=c*o,m=c*l,x=c*u,E=i.x,$=i.y,S=i.z;return U[0]=(1-(v+f))*E,U[1]=(d+x)*E,U[2]=(g-m)*E,U[3]=0,U[4]=(d-x)*$,U[5]=(1-(h+f))*$,U[6]=(p+y)*$,U[7]=0,U[8]=(g+m)*S,U[9]=(p-y)*S,U[10]=(1-(h+v))*S,U[11]=0,U[12]=e.x,U[13]=e.y,U[14]=e.z,U[15]=1,this}decompose(e,t,i){let U=this.elements,s=nU.set(U[0],U[1],U[2]).length(),a=nU.set(U[4],U[5],U[6]).length(),r=nU.set(U[8],U[9],U[10]).length();this.determinant()<0&&(s=-s),e.x=U[12],e.y=U[13],e.z=U[14],bn.copy(this);let o=1/s,l=1/a,u=1/r;return bn.elements[0]*=o,bn.elements[1]*=o,bn.elements[2]*=o,bn.elements[4]*=l,bn.elements[5]*=l,bn.elements[6]*=l,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,t.setFromRotationMatrix(bn),i.x=s,i.y=a,i.z=r,this}makePerspective(e,t,i,U,s,a,r=si){let c=this.elements,o=2*s/(t-e),l=2*s/(i-U),u=(t+e)/(t-e),h=(i+U)/(i-U),d,g;if(r===si)d=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(r===sr)d=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=o,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,U,s,a,r=si){let c=this.elements,o=1/(t-e),l=1/(i-U),u=1/(a-s),h=(t+e)*o,d=(i+U)*l,g,v;if(r===si)g=(a+s)*u,v=-2*u;else if(r===sr)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=2*o,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let U=0;U<16;U++)if(t[U]!==i[U])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},nU=new K,bn=new Mt,I0=new K(0,0,0),b0=new K(1,1,1),fi=new K,Cs=new K,dn=new K,Ol=new Mt,Cl=new gn,$U=class n{constructor(e=0,t=0,i=0,U=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=U}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,U=this._order){return this._x=e,this._y=t,this._z=i,this._order=U,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let U=e.elements,s=U[0],a=U[4],r=U[8],c=U[1],o=U[5],l=U[9],u=U[2],h=U[6],d=U[10];switch(t){case"XYZ":this._y=Math.asin(Kt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(r,d),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,o),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(r,d));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,o),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ol.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ol,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$U.DEFAULT_ORDER="XYZ";lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},F0=0,Ll=new K,iU=new gn,ei=new Mt,Ls=new K,DU=new K,A0=new K,k0=new gn,ql=new K(1,0,0),Hl=new K(0,1,0),Gl=new K(0,0,1),N0={type:"added"},O0={type:"removed"},On=class n extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new K,t=new $U,i=new gn,U=new K(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:U},modelViewMatrix:{value:new Mt},normalMatrix:{value:new ze}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return iU.setFromAxisAngle(e,t),this.quaternion.multiply(iU),this}rotateOnWorldAxis(e,t){return iU.setFromAxisAngle(e,t),this.quaternion.premultiply(iU),this}rotateX(e){return this.rotateOnAxis(ql,e)}rotateY(e){return this.rotateOnAxis(Hl,e)}rotateZ(e){return this.rotateOnAxis(Gl,e)}translateOnAxis(e,t){return Ll.copy(e).applyQuaternion(this.quaternion),this.position.add(Ll.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ql,e)}translateY(e){return this.translateOnAxis(Hl,e)}translateZ(e){return this.translateOnAxis(Gl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ls.copy(e):Ls.set(e,t,i);let U=this.parent;this.updateWorldMatrix(!0,!1),DU.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(DU,Ls,this.up):ei.lookAt(Ls,DU,this.up),this.quaternion.setFromRotationMatrix(ei),U&&(ei.extractRotation(U.matrixWorld),iU.setFromRotationMatrix(ei),this.quaternion.premultiply(iU.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(N0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,U=this.children.length;i<U;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let U=this.children;for(let s=0,a=U.length;s<a;s++)U[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(DU,e,A0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(DU,k0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,U=t.length;i<U;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,U=t.length;i<U;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,U=t.length;i<U;i++){let s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let U=this.children;for(let s=0,a=U.length;s<a;s++){let r=U[s];r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let U={};U.uuid=this.uuid,U.type=this.type,this.name!==""&&(U.name=this.name),this.castShadow===!0&&(U.castShadow=!0),this.receiveShadow===!0&&(U.receiveShadow=!0),this.visible===!1&&(U.visible=!1),this.frustumCulled===!1&&(U.frustumCulled=!1),this.renderOrder!==0&&(U.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(U.userData=this.userData),U.layers=this.layers.mask,U.matrix=this.matrix.toArray(),U.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(U.matrixAutoUpdate=!1),this.isInstancedMesh&&(U.type="InstancedMesh",U.count=this.count,U.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(U.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(U.type="BatchedMesh",U.perObjectFrustumCulled=this.perObjectFrustumCulled,U.sortObjects=this.sortObjects,U.drawRanges=this._drawRanges,U.reservedRanges=this._reservedRanges,U.visibility=this._visibility,U.active=this._active,U.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),U.maxGeometryCount=this._maxGeometryCount,U.maxVertexCount=this._maxVertexCount,U.maxIndexCount=this._maxIndexCount,U.geometryInitialized=this._geometryInitialized,U.geometryCount=this._geometryCount,U.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(U.boundingSphere={center:U.boundingSphere.center.toArray(),radius:U.boundingSphere.radius}),this.boundingBox!==null&&(U.boundingBox={min:U.boundingBox.min.toArray(),max:U.boundingBox.max.toArray()}));function s(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?U.background=this.background.toJSON():this.background.isTexture&&(U.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(U.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){U.geometry=s(e.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let c=r.shapes;if(Array.isArray(c))for(let o=0,l=c.length;o<l;o++){let u=c[o];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(U.bindMode=this.bindMode,U.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),U.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let c=0,o=this.material.length;c<o;c++)r.push(s(e.materials,this.material[c]));U.material=r}else U.material=s(e.materials,this.material);if(this.children.length>0){U.children=[];for(let r=0;r<this.children.length;r++)U.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){U.animations=[];for(let r=0;r<this.animations.length;r++){let c=this.animations[r];U.animations.push(s(e.animations,c))}}if(t){let r=a(e.geometries),c=a(e.materials),o=a(e.textures),l=a(e.images),u=a(e.shapes),h=a(e.skeletons),d=a(e.animations),g=a(e.nodes);r.length>0&&(i.geometries=r),c.length>0&&(i.materials=c),o.length>0&&(i.textures=o),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=U,i;function a(r){let c=[];for(let o in r){let l=r[o];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let U=e.children[i];this.add(U.clone())}return this}};On.DEFAULT_UP=new K(0,1,0);On.DEFAULT_MATRIX_AUTO_UPDATE=!0;On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Fn=new K,ti=new K,_a=new K,ni=new K,UU=new K,sU=new K,Pl=new K,Ra=new K,Ta=new K,Ia=new K,qs=!1,fU=class n{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,U){U.subVectors(i,t),Fn.subVectors(e,t),U.cross(Fn);let s=U.lengthSq();return s>0?U.multiplyScalar(1/Math.sqrt(s)):U.set(0,0,0)}static getBarycoord(e,t,i,U,s){Fn.subVectors(U,t),ti.subVectors(i,t),_a.subVectors(e,t);let a=Fn.dot(Fn),r=Fn.dot(ti),c=Fn.dot(_a),o=ti.dot(ti),l=ti.dot(_a),u=a*o-r*r;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(o*c-r*l)*h,g=(a*l-r*c)*h;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,U){return this.getBarycoord(e,t,i,U,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getUV(e,t,i,U,s,a,r,c){return qs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),qs=!0),this.getInterpolation(e,t,i,U,s,a,r,c)}static getInterpolation(e,t,i,U,s,a,r,c){return this.getBarycoord(e,t,i,U,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ni.x),c.addScaledVector(a,ni.y),c.addScaledVector(r,ni.z),c)}static isFrontFacing(e,t,i,U){return Fn.subVectors(i,t),ti.subVectors(e,t),Fn.cross(ti).dot(U)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,U){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[U]),this}setFromAttributeAndIndices(e,t,i,U){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,U),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Fn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,U,s){return qs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),qs=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,U,s)}getInterpolation(e,t,i,U,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,U,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,U=this.b,s=this.c,a,r;UU.subVectors(U,i),sU.subVectors(s,i),Ra.subVectors(e,i);let c=UU.dot(Ra),o=sU.dot(Ra);if(c<=0&&o<=0)return t.copy(i);Ta.subVectors(e,U);let l=UU.dot(Ta),u=sU.dot(Ta);if(l>=0&&u<=l)return t.copy(U);let h=c*u-l*o;if(h<=0&&c>=0&&l<=0)return a=c/(c-l),t.copy(i).addScaledVector(UU,a);Ia.subVectors(e,s);let d=UU.dot(Ia),g=sU.dot(Ia);if(g>=0&&d<=g)return t.copy(s);let v=d*o-c*g;if(v<=0&&o>=0&&g<=0)return r=o/(o-g),t.copy(i).addScaledVector(sU,r);let p=l*g-d*u;if(p<=0&&u-l>=0&&d-g>=0)return Pl.subVectors(s,U),r=(u-l)/(u-l+(d-g)),t.copy(U).addScaledVector(Pl,r);let f=1/(p+v+h);return a=v*f,r=h*f,t.copy(i).addScaledVector(UU,a).addScaledVector(sU,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Hs={h:0,s:0,l:0};nt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let U=e;U&&U.isColor?this.copy(U):typeof U=="number"?this.setHex(U):typeof U=="string"&&this.setStyle(U)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,U=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.toWorkingColorSpace(this,U),this}setHSL(e,t,i,U=rt.workingColorSpace){if(e=$0(e,1),t=Kt(t,0,1),i=Kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ba(a,s,e+1/3),this.g=ba(a,s,e),this.b=ba(a,s,e-1/3)}return rt.toWorkingColorSpace(this,U),this}setStyle(e,t=Gt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let U;if(U=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=U[1],r=U[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(U=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=U[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let i=Ru[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gU(e.r),this.g=gU(e.g),this.b=gU(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return rt.fromWorkingColorSpace(Zt.copy(this),e),Math.round(Kt(Zt.r*255,0,255))*65536+Math.round(Kt(Zt.g*255,0,255))*256+Math.round(Kt(Zt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Zt.copy(this),t);let i=Zt.r,U=Zt.g,s=Zt.b,a=Math.max(i,U,s),r=Math.min(i,U,s),c,o,l=(r+a)/2;if(r===a)c=0,o=0;else{let u=a-r;switch(o=l<=.5?u/(a+r):u/(2-a-r),a){case i:c=(U-s)/u+(U<s?6:0);break;case U:c=(s-i)/u+2;break;case s:c=(i-U)/u+4;break}c/=6}return e.h=c,e.s=o,e.l=l,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Gt){rt.fromWorkingColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,U=Zt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${U.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(U*255)})`}offsetHSL(e,t,i){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Hs);let i=ma(di.h,Hs.h,t),U=ma(di.s,Hs.s,t),s=ma(di.l,Hs.l,t);return this.setHSL(i,U,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,U=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*U,this.g=s[1]*t+s[4]*i+s[7]*U,this.b=s[2]*t+s[5]*i+s[8]*U,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new nt;nt.NAMES=Ru;C0=0,EU=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=mU,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=JU,this.blendDst=at,this.blendEquation=Dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=yU,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let U=this[t];if(U===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}U&&U.isColor?U.set(i):U&&U.isVector3&&i&&i.isVector3?U.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mU&&(i.blending=this.blending),this.side!==yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==JU&&(i.blendSrc=this.blendSrc),this.blendDst!==at&&(i.blendDst=this.blendDst),this.blendEquation!==Dn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yU&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function U(s){let a=[];for(let r in s){let c=s[r];delete c.metadata,a.push(c)}return a}if(t){let s=U(e.textures),a=U(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let U=t.length;i=new Array(U);for(let s=0;s!==U;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ur=class extends EU{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bt=new K,Gs=new Ke,gt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let U=0,s=this.itemSize;U<s;U++)this.array[e+U]=t.array[i+U];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Gs.fromBufferAttribute(this,t),Gs.applyMatrix3(e),this.setXY(t,Gs.x,Gs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=HU(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=HU(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=HU(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=HU(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=HU(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,U){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),U=tn(U,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=U,this}setXYZW(e,t,i,U,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),U=tn(U,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=U,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tl&&(e.usage=this.usage),e}},SU=class extends gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},_U=class extends gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ut=class extends gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},L0=0,wn=new Mt,Fa=new On,rU=new K,pn=new Hi,VU=new Hi,Lt=new K,ft=class n extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_u(e)?_U:SU)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let U=this.attributes.tangent;return U!==void 0&&(U.transformDirection(e),U.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return Fa.lookAt(e),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rU).negate(),this.translate(rU.x,rU.y,rU.z),this}setFromPoints(e){let t=[];for(let i=0,U=e.length;i<U;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ut(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,U=t.length;i<U;i++){let s=t[i];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new YU);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new K,1/0);return}if(e){let i=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let r=t[s];VU.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(pn.min,VU.min),pn.expandByPoint(Lt),Lt.addVectors(pn.max,VU.max),pn.expandByPoint(Lt)):(pn.expandByPoint(VU.min),pn.expandByPoint(VU.max))}pn.getCenter(i);let U=0;for(let s=0,a=e.count;s<a;s++)Lt.fromBufferAttribute(e,s),U=Math.max(U,i.distanceToSquared(Lt));if(t)for(let s=0,a=t.length;s<a;s++){let r=t[s],c=this.morphTargetsRelative;for(let o=0,l=r.count;o<l;o++)Lt.fromBufferAttribute(r,o),c&&(rU.fromBufferAttribute(e,o),Lt.add(rU)),U=Math.max(U,i.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(U),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,U=t.position.array,s=t.normal.array,a=t.uv.array,r=U.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*r),4));let c=this.getAttribute("tangent").array,o=[],l=[];for(let w=0;w<r;w++)o[w]=new K,l[w]=new K;let u=new K,h=new K,d=new K,g=new Ke,v=new Ke,p=new Ke,f=new K,y=new K;function m(w,T,O){u.fromArray(U,w*3),h.fromArray(U,T*3),d.fromArray(U,O*3),g.fromArray(a,w*2),v.fromArray(a,T*2),p.fromArray(a,O*2),h.sub(u),d.sub(u),v.sub(g),p.sub(g);let k=1/(v.x*p.y-p.x*v.y);isFinite(k)&&(f.copy(h).multiplyScalar(p.y).addScaledVector(d,-v.y).multiplyScalar(k),y.copy(d).multiplyScalar(v.x).addScaledVector(h,-p.x).multiplyScalar(k),o[w].add(f),o[T].add(f),o[O].add(f),l[w].add(y),l[T].add(y),l[O].add(y))}let x=this.groups;x.length===0&&(x=[{start:0,count:i.length}]);for(let w=0,T=x.length;w<T;++w){let O=x[w],k=O.start,R=O.count;for(let N=k,L=k+R;N<L;N+=3)m(i[N+0],i[N+1],i[N+2])}let E=new K,$=new K,S=new K,I=new K;function M(w){S.fromArray(s,w*3),I.copy(S);let T=o[w];E.copy(T),E.sub(S.multiplyScalar(S.dot(T))).normalize(),$.crossVectors(I,T);let k=$.dot(l[w])<0?-1:1;c[w*4]=E.x,c[w*4+1]=E.y,c[w*4+2]=E.z,c[w*4+3]=k}for(let w=0,T=x.length;w<T;++w){let O=x[w],k=O.start,R=O.count;for(let N=k,L=k+R;N<L;N+=3)M(i[N+0]),M(i[N+1]),M(i[N+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let U=new K,s=new K,a=new K,r=new K,c=new K,o=new K,l=new K,u=new K;if(e)for(let h=0,d=e.count;h<d;h+=3){let g=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);U.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),l.subVectors(a,s),u.subVectors(U,s),l.cross(u),r.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),o.fromBufferAttribute(i,p),r.add(l),c.add(l),o.add(l),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,o.x,o.y,o.z)}else for(let h=0,d=t.count;h<d;h+=3)U.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),l.subVectors(a,s),u.subVectors(U,s),l.cross(u),i.setXYZ(h+0,l.x,l.y,l.z),i.setXYZ(h+1,l.x,l.y,l.z),i.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(r,c){let o=r.array,l=r.itemSize,u=r.normalized,h=new o.constructor(c.length*l),d=0,g=0;for(let v=0,p=c.length;v<p;v++){r.isInterleavedBufferAttribute?d=c[v]*r.data.stride+r.offset:d=c[v]*l;for(let f=0;f<l;f++)h[g++]=o[d++]}return new gt(h,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,U=this.attributes;for(let r in U){let c=U[r],o=e(c,i);t.setAttribute(r,o)}let s=this.morphAttributes;for(let r in s){let c=[],o=s[r];for(let l=0,u=o.length;l<u;l++){let h=o[l],d=e(h,i);c.push(d)}t.morphAttributes[r]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let r=0,c=a.length;r<c;r++){let o=a[r];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let o=i[c];e.data.attributes[c]=o.toJSON(e.data)}let U={},s=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],l=[];for(let u=0,h=o.length;u<h;u++){let d=o[u];l.push(d.toJSON(e.data))}l.length>0&&(U[c]=l,s=!0)}s&&(e.data.morphAttributes=U,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let U=e.attributes;for(let o in U){let l=U[o];this.setAttribute(o,l.clone(t))}let s=e.morphAttributes;for(let o in s){let l=[],u=s[o];for(let h=0,d=u.length;h<d;h++)l.push(u[h].clone(t));this.morphAttributes[o]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}let r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dl=new Mt,Fi=new Ya,Ps=new YU,Vl=new K,aU=new K,oU=new K,cU=new K,Aa=new K,Ds=new K,Vs=new Ke,zs=new Ke,Zs=new Ke,zl=new K,Zl=new K,Kl=new K,Ks=new K,Js=new K,we=class extends On{constructor(e=new ft,t=new ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let U=t[i[0]];if(U!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=U.length;s<a;s++){let r=U[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(e,t){let i=this.geometry,U=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(U,e);let r=this.morphTargetInfluences;if(s&&r){Ds.set(0,0,0);for(let c=0,o=s.length;c<o;c++){let l=r[c],u=s[c];l!==0&&(Aa.fromBufferAttribute(u,e),a?Ds.addScaledVector(Aa,l):Ds.addScaledVector(Aa.sub(t),l))}t.add(Ds)}return t}raycast(e,t){let i=this.geometry,U=this.material,s=this.matrixWorld;U!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere),Ps.applyMatrix4(s),Fi.copy(e.ray).recast(e.near),!(Ps.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Ps,Vl)===null||Fi.origin.distanceToSquared(Vl)>(e.far-e.near)**2))&&(Dl.copy(s).invert(),Fi.copy(e.ray).applyMatrix4(Dl),!(i.boundingBox!==null&&Fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,i){let U,s=this.geometry,a=this.material,r=s.index,c=s.attributes.position,o=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let p=h[g],f=a[p.materialIndex],y=Math.max(p.start,d.start),m=Math.min(r.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,E=m;x<E;x+=3){let $=r.getX(x),S=r.getX(x+1),I=r.getX(x+2);U=Ws(this,f,e,i,o,l,u,$,S,I),U&&(U.faceIndex=Math.floor(x/3),U.face.materialIndex=p.materialIndex,t.push(U))}}else{let g=Math.max(0,d.start),v=Math.min(r.count,d.start+d.count);for(let p=g,f=v;p<f;p+=3){let y=r.getX(p),m=r.getX(p+1),x=r.getX(p+2);U=Ws(this,a,e,i,o,l,u,y,m,x),U&&(U.faceIndex=Math.floor(p/3),t.push(U))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let p=h[g],f=a[p.materialIndex],y=Math.max(p.start,d.start),m=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,E=m;x<E;x+=3){let $=x,S=x+1,I=x+2;U=Ws(this,f,e,i,o,l,u,$,S,I),U&&(U.faceIndex=Math.floor(x/3),U.face.materialIndex=p.materialIndex,t.push(U))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=g,f=v;p<f;p+=3){let y=p,m=p+1,x=p+2;U=Ws(this,a,e,i,o,l,u,y,m,x),U&&(U.faceIndex=Math.floor(p/3),t.push(U))}}}};QU=class n extends ft{constructor(e=1,t=1,i=1,U=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:U,heightSegments:s,depthSegments:a};let r=this;U=Math.floor(U),s=Math.floor(s),a=Math.floor(a);let c=[],o=[],l=[],u=[],h=0,d=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,U,a,2),g("x","z","y",1,-1,e,i,-t,U,a,3),g("x","y","z",1,-1,e,t,i,U,s,4),g("x","y","z",-1,-1,e,t,-i,U,s,5),this.setIndex(c),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(u,2));function g(v,p,f,y,m,x,E,$,S,I,M){let w=x/S,T=E/I,O=x/2,k=E/2,R=$/2,N=S+1,L=I+1,C=0,q=0,H=new K;for(let A=0;A<L;A++){let G=A*T-k;for(let W=0;W<N;W++){let V=W*w-O;H[v]=V*y,H[p]=G*m,H[f]=R,o.push(H.x,H.y,H.z),H[v]=0,H[p]=0,H[f]=$>0?1:-1,l.push(H.x,H.y,H.z),u.push(W/S),u.push(1-A/I),C+=1}}for(let A=0;A<I;A++)for(let G=0;G<S;G++){let W=h+G+N*A,V=h+G+N*(A+1),z=h+(G+1)+N*(A+1),ee=h+(G+1)+N*A;c.push(W,V,ee),c.push(V,z,ee),q+=6}r.addGroup(d,q,M),d+=q,h+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};G0={clone:RU,merge:Xt},P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends EU{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=RU(e.uniforms),this.uniformsGroups=H0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let U in this.uniforms){let a=this.uniforms[U].value;a&&a.isTexture?t.uniforms[U]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[U]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[U]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[U]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[U]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[U]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[U]={type:"m4",value:a.toArray()}:t.uniforms[U]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let U in this.extensions)this.extensions[U]===!0&&(i[U]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},TU=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},en=class extends TU{constructor(e=50,t=1,i=.1,U=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=U,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,U,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=U,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pa*.5*this.fov)/this.zoom,i=2*t,U=this.aspect*i,s=-.5*U,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;s+=a.offsetX*U/c,t-=a.offsetY*i/o,U*=a.width/c,i*=a.height/o}let r=this.filmOffset;r!==0&&(s+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+U,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lU=-90,uU=1,Qa=class extends On{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let U=new en(lU,uU,e,t);U.layers=this.layers,this.add(U);let s=new en(lU,uU,e,t);s.layers=this.layers,this.add(s);let a=new en(lU,uU,e,t);a.layers=this.layers,this.add(a);let r=new en(lU,uU,e,t);r.layers=this.layers,this.add(r);let c=new en(lU,uU,e,t);c.layers=this.layers,this.add(c);let o=new en(lU,uU,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,U,s,a,r,c]=t;for(let o of t)this.remove(o);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),U.up.set(0,1,0),U.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),U.up.set(0,-1,0),U.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:U}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,r,c,o,l]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,U),e.render(t,s),e.setRenderTarget(i,1,U),e.render(t,a),e.setRenderTarget(i,2,U),e.render(t,r),e.setRenderTarget(i,3,U),e.render(t,c),e.setRenderTarget(i,4,U),e.render(t,o),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,U),e.render(t,l),e.setRenderTarget(u,h,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},hr=class extends an{constructor(e,t,i,U,s,a,r,c,o,l){e=e!==void 0?e:[],t=t!==void 0?t:xU,super(e,t,i,U,s,a,r,c,o,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xa=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},U=[i,i,i,i,i,i];t.encoding!==void 0&&(zU("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Li?Gt:Un),this.texture=new hr(U,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},U=new QU(5,5,5),s=new $e({name:"CubemapFromEquirect",uniforms:RU(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:rn});s.uniforms.tEquirect.value=t;let a=new we(U,s),r=t.minFilter;return t.minFilter===qi&&(t.minFilter=nn),new Qa(1,10,this).update(e,a),t.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,U){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,U);e.setRenderTarget(s)}},ka=new K,V0=new K,z0=new ze,Ui=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,U){return this.normal.set(e,t,i),this.constant=U,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let U=ka.subVectors(i,t).cross(V0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(U,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ka),U=this.normal.dot(i);if(U===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/U;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||z0.getNormalMatrix(e),U=this.coplanarPoint(ka).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-U.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new YU,Bs=new K,fr=class{constructor(e=new Ui,t=new Ui,i=new Ui,U=new Ui,s=new Ui,a=new Ui){this.planes=[e,t,i,U,s,a]}set(e,t,i,U,s,a){let r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(i),r[3].copy(U),r[4].copy(s),r[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si){let i=this.planes,U=e.elements,s=U[0],a=U[1],r=U[2],c=U[3],o=U[4],l=U[5],u=U[6],h=U[7],d=U[8],g=U[9],v=U[10],p=U[11],f=U[12],y=U[13],m=U[14],x=U[15];if(i[0].setComponents(c-s,h-o,p-d,x-f).normalize(),i[1].setComponents(c+s,h+o,p+d,x+f).normalize(),i[2].setComponents(c+a,h+l,p+g,x+y).normalize(),i[3].setComponents(c-a,h-l,p-g,x-y).normalize(),i[4].setComponents(c-r,h-u,p-v,x-m).normalize(),t===si)i[5].setComponents(c+r,h+u,p+v,x+m).normalize();else if(t===sr)i[5].setComponents(r,u,v,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){let t=this.planes,i=e.center,U=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<U)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let U=t[i];if(Bs.x=U.normal.x>0?e.max.x:e.min.x,Bs.y=U.normal.y>0?e.max.y:e.min.y,Bs.z=U.normal.z>0?e.max.z:e.min.z,U.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Jt=class n extends ft{constructor(e=1,t=1,i=1,U=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:U};let s=e/2,a=t/2,r=Math.floor(i),c=Math.floor(U),o=r+1,l=c+1,u=e/r,h=t/c,d=[],g=[],v=[],p=[];for(let f=0;f<l;f++){let y=f*h-a;for(let m=0;m<o;m++){let x=m*u-s;g.push(x,-y,0),v.push(0,0,1),p.push(m/r),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<r;y++){let m=y+o*f,x=y+o*(f+1),E=y+1+o*(f+1),$=y+1+o*f;d.push(m,x,$),d.push(x,E,$)}this.setIndex(d),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},K0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J0=`#ifdef USE_ALPHAHASH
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
#endif`,W0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X0=`#ifdef USE_AOMAP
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
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,em=`#ifdef USE_BATCHING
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
#endif`,tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sm=`#ifdef USE_IRIDESCENCE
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
#endif`,rm=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,pm=`#define PI 3.141592653589793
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
} // validated`,mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gm=`vec3 transformedNormal = objectNormal;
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
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",$m=`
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
}`,Em=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,km=`#ifdef USE_GRADIENTMAP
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
}`,Nm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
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
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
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
#endif`,Zm=`struct PhysicalMaterial {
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
}`,Km=`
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ym=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Xm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n1=`#if defined( USE_POINTS_UV )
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
#endif`,i1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r1=`#ifdef USE_MORPHNORMALS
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
#endif`,a1=`#ifdef USE_MORPHTARGETS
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
#endif`,o1=`#ifdef USE_MORPHTARGETS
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
#endif`,c1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d1=`#ifdef USE_NORMALMAP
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
#endif`,p1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b1=`float getShadowMask() {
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
}`,F1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,k1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K1=`uniform sampler2D t2D;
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`#include <common>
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
}`,X1=`#if DEPTH_PACKING == 3200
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
}`,j1=`#define DISTANCE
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
}`,eg=`#define DISTANCE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,og=`#define LAMBERT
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
}`,cg=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,fg=`#define PHONG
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
}`,dg=`#define PHONG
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
}`,pg=`#define STANDARD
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
}`,mg=`#define STANDARD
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
}`,gg=`#define TOON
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
}`,vg=`#define TOON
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
}`,yg=`uniform float size;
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
}`,xg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,wg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:K0,alphahash_pars_fragment:J0,alphamap_fragment:W0,alphamap_pars_fragment:B0,alphatest_fragment:Y0,alphatest_pars_fragment:Q0,aomap_fragment:X0,aomap_pars_fragment:j0,batching_pars_vertex:em,batching_vertex:tm,begin_vertex:nm,beginnormal_vertex:im,bsdfs:Um,iridescence_fragment:sm,bumpmap_pars_fragment:rm,clipping_planes_fragment:am,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:cm,clipping_planes_vertex:lm,color_fragment:um,color_pars_fragment:hm,color_pars_vertex:fm,color_vertex:dm,common:pm,cube_uv_reflection_fragment:mm,defaultnormal_vertex:gm,displacementmap_pars_vertex:vm,displacementmap_vertex:ym,emissivemap_fragment:xm,emissivemap_pars_fragment:Mm,colorspace_fragment:wm,colorspace_pars_fragment:$m,envmap_fragment:Em,envmap_common_pars_fragment:Sm,envmap_pars_fragment:_m,envmap_pars_vertex:Rm,envmap_physical_pars_fragment:Hm,envmap_vertex:Tm,fog_vertex:Im,fog_pars_vertex:bm,fog_fragment:Fm,fog_pars_fragment:Am,gradientmap_pars_fragment:km,lightmap_fragment:Nm,lightmap_pars_fragment:Om,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Lm,lights_pars_begin:qm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Pm,lights_phong_fragment:Dm,lights_phong_pars_fragment:Vm,lights_physical_fragment:zm,lights_physical_pars_fragment:Zm,lights_fragment_begin:Km,lights_fragment_maps:Jm,lights_fragment_end:Wm,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:Ym,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:Xm,map_fragment:jm,map_pars_fragment:e1,map_particle_fragment:t1,map_particle_pars_fragment:n1,metalnessmap_fragment:i1,metalnessmap_pars_fragment:U1,morphcolor_vertex:s1,morphnormal_vertex:r1,morphtarget_pars_vertex:a1,morphtarget_vertex:o1,normal_fragment_begin:c1,normal_fragment_maps:l1,normal_pars_fragment:u1,normal_pars_vertex:h1,normal_vertex:f1,normalmap_pars_fragment:d1,clearcoat_normal_fragment_begin:p1,clearcoat_normal_fragment_maps:m1,clearcoat_pars_fragment:g1,iridescence_pars_fragment:v1,opaque_fragment:y1,packing:x1,premultiplied_alpha_fragment:M1,project_vertex:w1,dithering_fragment:$1,dithering_pars_fragment:E1,roughnessmap_fragment:S1,roughnessmap_pars_fragment:_1,shadowmap_pars_fragment:R1,shadowmap_pars_vertex:T1,shadowmap_vertex:I1,shadowmask_pars_fragment:b1,skinbase_vertex:F1,skinning_pars_vertex:A1,skinning_vertex:k1,skinnormal_vertex:N1,specularmap_fragment:O1,specularmap_pars_fragment:C1,tonemapping_fragment:L1,tonemapping_pars_fragment:q1,transmission_fragment:H1,transmission_pars_fragment:G1,uv_pars_fragment:P1,uv_pars_vertex:D1,uv_vertex:V1,worldpos_vertex:z1,background_vert:Z1,background_frag:K1,backgroundCube_vert:J1,backgroundCube_frag:W1,cube_vert:B1,cube_frag:Y1,depth_vert:Q1,depth_frag:X1,distanceRGBA_vert:j1,distanceRGBA_frag:eg,equirect_vert:tg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:Ug,meshbasic_vert:sg,meshbasic_frag:rg,meshlambert_vert:ag,meshlambert_frag:og,meshmatcap_vert:cg,meshmatcap_frag:lg,meshnormal_vert:ug,meshnormal_frag:hg,meshphong_vert:fg,meshphong_frag:dg,meshphysical_vert:pg,meshphysical_frag:mg,meshtoon_vert:gg,meshtoon_frag:vg,points_vert:yg,points_frag:xg,shadow_vert:Mg,shadow_frag:wg,sprite_vert:$g,sprite_frag:Eg},fe={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Pn={basic:{uniforms:Xt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Xt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new nt(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Xt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Xt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Xt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new nt(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Xt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Xt([fe.points,fe.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Xt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Xt([fe.common,fe.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Xt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Xt([fe.sprite,fe.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Xt([fe.common,fe.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Xt([fe.lights,fe.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Pn.physical={uniforms:Xt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};Ys={r:0,b:0,g:0};ja=class extends TU{constructor(e=-1,t=1,i=1,U=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=U,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,U,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=U,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,U=(this.top+this.bottom)/2,s=i-e,a=i+e,r=U+t,c=U-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=o*this.view.offsetX,a=s+o*this.view.width,r-=l*this.view.offsetY,c=r-l*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dU=4,Jl=[.125,.215,.35,.446,.526,.582],Ni=20,Na=new ja,Wl=new nt,Oa=null,Ca=0,La=0,ki=(1+Math.sqrt(5))/2,hU=1/ki,Bl=[new K(1,1,1),new K(-1,1,1),new K(1,1,-1),new K(-1,1,-1),new K(0,ki,hU),new K(0,ki,-hU),new K(hU,0,ki),new K(-hU,0,ki),new K(ki,hU,0),new K(-ki,hU,0)],dr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,U=100){Oa=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,U,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Oa,Ca,La),e.scissorTest=!1,Qs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xU||e.mapping===MU?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oa=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:BU,format:An,colorSpace:kn,depthBuffer:!1},U=Yl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yl(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fg(s)),this._blurMaterial=Ag(s,e,t)}return U}_compileMaterial(e){let t=new we(this._lodPlanes[0],e);this._renderer.compile(t,Na)}_sceneToCubeUV(e,t,i,U){let r=new en(90,1,t,i),c=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,h=l.toneMapping;l.getClearColor(Wl),l.toneMapping=gi,l.autoClear=!1;let d=new ur({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new we(new QU,d),v=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,v=!0):(d.color.copy(Wl),v=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(r.up.set(0,c[f],0),r.lookAt(o[f],0,0)):y===1?(r.up.set(0,0,c[f]),r.lookAt(0,o[f],0)):(r.up.set(0,c[f],0),r.lookAt(0,0,o[f]));let m=this._cubeSize;Qs(U,y*m,f>2?m:0,m,m),l.setRenderTarget(U),v&&l.render(g,r),l.render(e,r)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=h,l.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,U=e.mapping===xU||e.mapping===MU;U?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ql());let s=U?this._cubemapMaterial:this._equirectMaterial,a=new we(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=e;let c=this._cubeSize;Qs(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Na)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let U=1;U<this._lodPlanes.length;U++){let s=Math.sqrt(this._sigmas[U]*this._sigmas[U]-this._sigmas[U-1]*this._sigmas[U-1]),a=Bl[(U-1)%Bl.length];this._blur(e,U-1,U,s,a)}t.autoClear=i}_blur(e,t,i,U,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,U,"latitudinal",s),this._halfBlur(a,e,i,i,U,"longitudinal",s)}_halfBlur(e,t,i,U,s,a,r){let c=this._renderer,o=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new we(this._lodPlanes[U],o),h=o.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ni-1),v=s/g,p=isFinite(s)?1+Math.floor(l*v):Ni;p>Ni&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ni}`);let f=[],y=0;for(let S=0;S<Ni;++S){let I=S/v,M=Math.exp(-I*I/2);f.push(M),S===0?y+=M:S<p&&(y+=2*M)}for(let S=0;S<f.length;S++)f[S]=f[S]/y;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=f,h.latitudinal.value=a==="latitudinal",r&&(h.poleAxis.value=r);let{_lodMax:m}=this;h.dTheta.value=g,h.mipInt.value=m-i;let x=this._sizeLods[U],E=3*x*(U>m-dU?U-m+dU:0),$=4*(this._cubeSize-x);Qs(t,E,$,3*x,2*x),c.setRenderTarget(t),c.render(u,Na)}};pr=class extends an{constructor(e,t,i,U,s,a,r,c,o,l){if(l=l!==void 0?l:Ci,l!==Ci&&l!==wU)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===Ci&&(i=pi),i===void 0&&l===wU&&(i=Oi),super(null,U,s,a,r,c,l,i,o),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:jt,this.minFilter=c!==void 0?c:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bu=new an,Fu=new pr(1,1);Fu.compareFunction=Su;Au=new cr,ku=new Ba,Nu=new hr,jl=[],eu=[],tu=new Float32Array(16),nu=new Float32Array(9),iu=new Float32Array(4);eo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=av(t.type)}},to=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rv(t.type)}},no=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let U=this.seq;for(let s=0,a=U.length;s!==a;++s){let r=U[s];r.setValue(e,t[r.id],i)}}},qa=/(\w+)(\])?(\[|\.)?/g;vU=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let U=0;U<i;++U){let s=e.getActiveUniform(t,U),a=e.getUniformLocation(t,s.name);Tv(s,a,this)}}setValue(e,t,i,U){let s=this.map[t];s!==void 0&&s.setValue(e,i,U)}setOptional(e,t,i){let U=t[i];U!==void 0&&this.setValue(e,i,U)}static upload(e,t,i,U){for(let s=0,a=t.length;s!==a;++s){let r=t[s],c=i[r.id];c.needsUpdate!==!1&&r.setValue(e,c.value,U)}}static seqWithValue(e,t){let i=[];for(let U=0,s=e.length;U!==s;++U){let a=e[U];a.id in t&&i.push(a)}return i}};Iv=37297,bv=0;Hv=/^[ \t]*#include +<([\w\d./]+)>/gm;Gv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);Dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Yv=0,Uo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,U=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(U)===!1&&(a.add(U),U.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new so(e),t.set(e,i)),i}},so=class{constructor(e){this.id=Yv++,this.code=e,this.usedTimes=0}};iy=0;ro=class extends EU{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ao=class extends EU{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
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
}`;oo=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},qt=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},fy={type:"move"},ZU=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let U=null,s=null,a=null,r=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),f=this._getHandJoint(o,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let l=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],h=l.position.distanceTo(u.position),d=.02,g=.005;o.inputState.pinching&&h>d+g?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&h<=d-g&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(U=t.getPose(e.targetRaySpace,i),U===null&&s!==null&&(U=s),U!==null&&(r.matrix.fromArray(U.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,U.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(U.linearVelocity)):r.hasLinearVelocity=!1,U.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(U.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(fy)))}return r!==null&&(r.visible=U!==null),c!==null&&(c.visible=s!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},co=class extends xi{constructor(e,t){super();let i=this,U=null,s=1,a=null,r="local-floor",c=1,o=null,l=null,u=null,h=null,d=null,g=null,v=t.getContextAttributes(),p=null,f=null,y=[],m=[],x=new Ke,E=null,$=new en;$.layers.enable(1),$.viewport=new Ze;let S=new en;S.layers.enable(2),S.viewport=new Ze;let I=[$,S],M=new oo;M.layers.enable(1),M.layers.enable(2);let w=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let z=y[V];return z===void 0&&(z=new ZU,y[V]=z),z.getTargetRaySpace()},this.getControllerGrip=function(V){let z=y[V];return z===void 0&&(z=new ZU,y[V]=z),z.getGripSpace()},this.getHand=function(V){let z=y[V];return z===void 0&&(z=new ZU,y[V]=z),z.getHandSpace()};function O(V){let z=m.indexOf(V.inputSource);if(z===-1)return;let ee=y[z];ee!==void 0&&(ee.update(V.inputSource,V.frame,o||a),ee.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){U.removeEventListener("select",O),U.removeEventListener("selectstart",O),U.removeEventListener("selectend",O),U.removeEventListener("squeeze",O),U.removeEventListener("squeezestart",O),U.removeEventListener("squeezeend",O),U.removeEventListener("end",k),U.removeEventListener("inputsourceschange",R);for(let V=0;V<y.length;V++){let z=m[V];z!==null&&(m[V]=null,y[V].disconnect(z))}w=null,T=null,e.setRenderTarget(p),d=null,h=null,u=null,U=null,f=null,W.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(V){o=V},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return U},this.setSession=async function(V){if(U=V,U!==null){if(p=e.getRenderTarget(),U.addEventListener("select",O),U.addEventListener("selectstart",O),U.addEventListener("selectend",O),U.addEventListener("squeeze",O),U.addEventListener("squeezestart",O),U.addEventListener("squeezeend",O),U.addEventListener("end",k),U.addEventListener("inputsourceschange",R),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),U.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let z={antialias:U.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(U,t,z),U.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),f=new Nn(d.framebufferWidth,d.framebufferHeight,{format:An,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let z=null,ee=null,oe=null;v.depth&&(oe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=v.stencil?wU:Ci,ee=v.stencil?Oi:pi);let Z={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};u=new XRWebGLBinding(U,t),h=u.createProjectionLayer(Z),U.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),f=new Nn(h.textureWidth,h.textureHeight,{format:An,type:vi,depthTexture:new pr(h.textureWidth,h.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let re=e.properties.get(f);re.__ignoreDepthValues=h.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await U.requestReferenceSpace(r),W.setContext(U),W.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(U!==null)return U.environmentBlendMode};function R(V){for(let z=0;z<V.removed.length;z++){let ee=V.removed[z],oe=m.indexOf(ee);oe>=0&&(m[oe]=null,y[oe].disconnect(ee))}for(let z=0;z<V.added.length;z++){let ee=V.added[z],oe=m.indexOf(ee);if(oe===-1){for(let re=0;re<y.length;re++)if(re>=m.length){m.push(ee),oe=re;break}else if(m[re]===null){m[re]=ee,oe=re;break}if(oe===-1)break}let Z=y[oe];Z&&Z.connect(ee)}}let N=new K,L=new K;function C(V,z,ee){N.setFromMatrixPosition(z.matrixWorld),L.setFromMatrixPosition(ee.matrixWorld);let oe=N.distanceTo(L),Z=z.projectionMatrix.elements,re=ee.projectionMatrix.elements,le=Z[14]/(Z[10]-1),X=Z[14]/(Z[10]+1),Ue=(Z[9]+1)/Z[5],P=(Z[9]-1)/Z[5],Se=(Z[8]-1)/Z[0],de=(re[8]+1)/re[0],xe=le*Se,ge=le*de,Qe=oe/(-Se+de),ie=Qe*-Se;z.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ie),V.translateZ(Qe),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let b=le+Qe,_=X+Qe,J=xe-ie,te=ge+(oe-ie),ne=Ue*X/_*b,se=P*X/_*b;V.projectionMatrix.makePerspective(J,te,ne,se,b,_),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function q(V,z){z===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(z.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(U===null)return;M.near=S.near=$.near=V.near,M.far=S.far=$.far=V.far,(w!==M.near||T!==M.far)&&(U.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,T=M.far);let z=V.parent,ee=M.cameras;q(M,z);for(let oe=0;oe<ee.length;oe++)q(ee[oe],z);ee.length===2?C(M,$,S):M.projectionMatrix.copy($.projectionMatrix),H(V,M,z)};function H(V,z,ee){ee===null?V.matrix.copy(z.matrixWorld):(V.matrix.copy(ee.matrixWorld),V.matrix.invert(),V.matrix.multiply(z.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(z.projectionMatrix),V.projectionMatrixInverse.copy(z.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ka*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(V){c=V,h!==null&&(h.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)};let A=null;function G(V,z){if(l=z.getViewerPose(o||a),g=z,l!==null){let ee=l.views;d!==null&&(e.setRenderTargetFramebuffer(f,d.framebuffer),e.setRenderTarget(f));let oe=!1;ee.length!==M.cameras.length&&(M.cameras.length=0,oe=!0);for(let Z=0;Z<ee.length;Z++){let re=ee[Z],le=null;if(d!==null)le=d.getViewport(re);else{let Ue=u.getViewSubImage(h,re);le=Ue.viewport,Z===0&&(e.setRenderTargetTextures(f,Ue.colorTexture,h.ignoreDepthValues?void 0:Ue.depthStencilTexture),e.setRenderTarget(f))}let X=I[Z];X===void 0&&(X=new en,X.layers.enable(Z),X.viewport=new Ze,I[Z]=X),X.matrix.fromArray(re.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(re.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(le.x,le.y,le.width,le.height),Z===0&&(M.matrix.copy(X.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),oe===!0&&M.cameras.push(X)}}for(let ee=0;ee<y.length;ee++){let oe=m[ee],Z=y[ee];oe!==null&&Z!==void 0&&Z.update(oe,z,o||a)}A&&A(V,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),g=null}let W=new Iu;W.setAnimationLoop(G),this.setAnimationLoop=function(V){A=V},this.dispose=function(){}}};XU=class{constructor(e={}){let{canvas:t=E0(),context:i=null,depth:U=!0,stencil:s=!0,alpha:a=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let h;i!==null?h=i.getContextAttributes().alpha:h=a;let d=new Uint32Array(4),g=new Int32Array(4),v=null,p=null,f=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this._useLegacyLights=!1,this.toneMapping=gi,this.toneMappingExposure=1;let m=this,x=!1,E=0,$=0,S=null,I=-1,M=null,w=new Ze,T=new Ze,O=null,k=new nt(0),R=0,N=t.width,L=t.height,C=1,q=null,H=null,A=new Ze(0,0,N,L),G=new Ze(0,0,N,L),W=!1,V=new fr,z=!1,ee=!1,oe=null,Z=new Mt,re=new Ke,le=new K,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ue(){return S===null?C:1}let P=i;function Se(F,B){for(let Q=0;Q<F.length;Q++){let j=F[Q],Y=t.getContext(j,B);if(Y!==null)return Y}return null}try{let F={alpha:!0,depth:U,stencil:s,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",pe,!1),P===null){let B=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&B.shift(),P=Se(B,F),P===null)throw Se(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let de,xe,ge,Qe,ie,b,_,J,te,ne,se,ve,ue,Me,be,Ge,ce,st,We,Oe,Ie,Ee,qe,it;function wt(){de=new Ng(P),xe=new Tg(P,de,e),de.init(xe),Ee=new hy(P,de,xe),ge=new ly(P,de,xe),Qe=new Lg(P),ie=new Xv,b=new uy(P,de,ge,ie,xe,Ee,Qe),_=new bg(m),J=new kg(m),te=new Z0(P,xe),qe=new _g(P,de,te,xe),ne=new Og(P,te,Qe,qe),se=new Pg(P,ne,te,Qe),We=new Gg(P,xe,b),Ge=new Ig(ie),ve=new Qv(m,_,J,de,xe,qe,Ge),ue=new py(m,ie),Me=new ey,be=new ry(de,xe),st=new Sg(m,_,J,ge,se,h,c),ce=new cy(m,se,xe),it=new my(P,Qe,xe,ge),Oe=new Rg(P,de,Qe,xe),Ie=new Cg(P,de,Qe,xe),Qe.programs=ve.programs,m.capabilities=xe,m.extensions=de,m.properties=ie,m.renderLists=Me,m.shadowMap=ce,m.state=ge,m.info=Qe}wt();let De=new co(m,P);this.xr=De,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let F=de.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=de.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(F){F!==void 0&&(C=F,this.setSize(N,L,!1))},this.getSize=function(F){return F.set(N,L)},this.setSize=function(F,B,Q=!0){if(De.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=F,L=B,t.width=Math.floor(F*C),t.height=Math.floor(B*C),Q===!0&&(t.style.width=F+"px",t.style.height=B+"px"),this.setViewport(0,0,F,B)},this.getDrawingBufferSize=function(F){return F.set(N*C,L*C).floor()},this.setDrawingBufferSize=function(F,B,Q){N=F,L=B,C=Q,t.width=Math.floor(F*Q),t.height=Math.floor(B*Q),this.setViewport(0,0,F,B)},this.getCurrentViewport=function(F){return F.copy(w)},this.getViewport=function(F){return F.copy(A)},this.setViewport=function(F,B,Q,j){F.isVector4?A.set(F.x,F.y,F.z,F.w):A.set(F,B,Q,j),ge.viewport(w.copy(A).multiplyScalar(C).floor())},this.getScissor=function(F){return F.copy(G)},this.setScissor=function(F,B,Q,j){F.isVector4?G.set(F.x,F.y,F.z,F.w):G.set(F,B,Q,j),ge.scissor(T.copy(G).multiplyScalar(C).floor())},this.getScissorTest=function(){return W},this.setScissorTest=function(F){ge.setScissorTest(W=F)},this.setOpaqueSort=function(F){q=F},this.setTransparentSort=function(F){H=F},this.getClearColor=function(F){return F.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor.apply(st,arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha.apply(st,arguments)},this.clear=function(F=!0,B=!0,Q=!0){let j=0;if(F){let Y=!1;if(S!==null){let ye=S.texture.format;Y=ye===wu||ye===Mu||ye===xu}if(Y){let ye=S.texture.type,_e=ye===vi||ye===pi||ye===So||ye===Oi||ye===vu||ye===yu,Ae=st.getClearColor(),Ne=st.getClearAlpha(),Pe=Ae.r,Ce=Ae.g,Le=Ae.b;_e?(d[0]=Pe,d[1]=Ce,d[2]=Le,d[3]=Ne,P.clearBufferuiv(P.COLOR,0,d)):(g[0]=Pe,g[1]=Ce,g[2]=Le,g[3]=Ne,P.clearBufferiv(P.COLOR,0,g))}else j|=P.COLOR_BUFFER_BIT}B&&(j|=P.DEPTH_BUFFER_BIT),Q&&(j|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Me.dispose(),be.dispose(),ie.dispose(),_.dispose(),J.dispose(),se.dispose(),qe.dispose(),it.dispose(),ve.dispose(),De.dispose(),De.removeEventListener("sessionstart",Wt),De.removeEventListener("sessionend",lt),oe&&(oe.dispose(),oe=null),Bt.stop()};function he(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let F=Qe.autoReset,B=ce.enabled,Q=ce.autoUpdate,j=ce.needsUpdate,Y=ce.type;wt(),Qe.autoReset=F,ce.enabled=B,ce.autoUpdate=Q,ce.needsUpdate=j,ce.type=Y}function pe(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function me(F){let B=F.target;B.removeEventListener("dispose",me),ke(B)}function ke(F){Fe(F),ie.remove(F)}function Fe(F){let B=ie.get(F).programs;B!==void 0&&(B.forEach(function(Q){ve.releaseProgram(Q)}),F.isShaderMaterial&&ve.releaseShaderCache(F))}this.renderBufferDirect=function(F,B,Q,j,Y,ye){B===null&&(B=X);let _e=Y.isMesh&&Y.matrixWorld.determinant()<0,Ae=qd(F,B,Q,j,Y);ge.setMaterial(j,_e);let Ne=Q.index,Pe=1;if(j.wireframe===!0){if(Ne=ne.getWireframeAttribute(Q),Ne===void 0)return;Pe=2}let Ce=Q.drawRange,Le=Q.attributes.position,Et=Ce.start*Pe,on=(Ce.start+Ce.count)*Pe;ye!==null&&(Et=Math.max(Et,ye.start*Pe),on=Math.min(on,(ye.start+ye.count)*Pe)),Ne!==null?(Et=Math.max(Et,0),on=Math.min(on,Ne.count)):Le!=null&&(Et=Math.max(Et,0),on=Math.min(on,Le.count));let Ct=on-Et;if(Ct<0||Ct===1/0)return;qe.setup(Y,j,Ae,Q,Ne);let Wn,xt=Oe;if(Ne!==null&&(Wn=te.get(Ne),xt=Ie,xt.setIndex(Wn)),Y.isMesh)j.wireframe===!0?(ge.setLineWidth(j.wireframeLinewidth*Ue()),xt.setMode(P.LINES)):xt.setMode(P.TRIANGLES);else if(Y.isLine){let Ve=j.linewidth;Ve===void 0&&(Ve=1),ge.setLineWidth(Ve*Ue()),Y.isLineSegments?xt.setMode(P.LINES):Y.isLineLoop?xt.setMode(P.LINE_LOOP):xt.setMode(P.LINE_STRIP)}else Y.isPoints?xt.setMode(P.POINTS):Y.isSprite&&xt.setMode(P.TRIANGLES);if(Y.isBatchedMesh)xt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)xt.renderInstances(Et,Ct,Y.count);else if(Q.isInstancedBufferGeometry){let Ve=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Cr=Math.min(Q.instanceCount,Ve);xt.renderInstances(Et,Ct,Cr)}else xt.render(Et,Ct)};function ot(F,B,Q){F.transparent===!0&&F.side===et&&F.forceSinglePass===!1?(F.side=sn,F.needsUpdate=!0,ws(F,B,Q),F.side=yi,F.needsUpdate=!0,ws(F,B,Q),F.side=et):ws(F,B,Q)}this.compile=function(F,B,Q=null){Q===null&&(Q=F),p=be.get(Q),p.init(),y.push(p),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),F!==Q&&F.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights(m._useLegacyLights);let j=new Set;return F.traverse(function(Y){let ye=Y.material;if(ye)if(Array.isArray(ye))for(let _e=0;_e<ye.length;_e++){let Ae=ye[_e];ot(Ae,Q,Y),j.add(Ae)}else ot(ye,Q,Y),j.add(ye)}),y.pop(),p=null,j},this.compileAsync=function(F,B,Q=null){let j=this.compile(F,B,Q);return new Promise(Y=>{function ye(){if(j.forEach(function(_e){ie.get(_e).currentProgram.isReady()&&j.delete(_e)}),j.size===0){Y(F);return}setTimeout(ye,10)}de.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ct=null;function Ot(F){ct&&ct(F)}function Wt(){Bt.stop()}function lt(){Bt.start()}let Bt=new Iu;Bt.setAnimationLoop(Ot),typeof self!="undefined"&&Bt.setContext(self),this.setAnimationLoop=function(F){ct=F,De.setAnimationLoop(F),F===null?Bt.stop():Bt.start()},De.addEventListener("sessionstart",Wt),De.addEventListener("sessionend",lt),this.render=function(F,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(De.cameraAutoUpdate===!0&&De.updateCamera(B),B=De.getCamera()),F.isScene===!0&&F.onBeforeRender(m,F,B,S),p=be.get(F,y.length),p.init(),y.push(p),Z.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),V.setFromProjectionMatrix(Z),ee=this.localClippingEnabled,z=Ge.init(this.clippingPlanes,ee),v=Me.get(F,f.length),v.init(),f.push(v),Hn(F,B,0,m.sortObjects),v.finish(),m.sortObjects===!0&&v.sort(q,H),this.info.render.frame++,z===!0&&Ge.beginShadows();let Q=p.state.shadowsArray;if(ce.render(Q,F,B),z===!0&&Ge.endShadows(),this.info.autoReset===!0&&this.info.reset(),st.render(v,F),p.setupLights(m._useLegacyLights),B.isArrayCamera){let j=B.cameras;for(let Y=0,ye=j.length;Y<ye;Y++){let _e=j[Y];ic(v,F,_e,_e.viewport)}}else ic(v,F,B);S!==null&&(b.updateMultisampleRenderTarget(S),b.updateRenderTargetMipmap(S)),F.isScene===!0&&F.onAfterRender(m,F,B),qe.resetDefaultState(),I=-1,M=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function Hn(F,B,Q,j){if(F.visible===!1)return;if(F.layers.test(B.layers)){if(F.isGroup)Q=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(B);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||V.intersectsSprite(F)){j&&le.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Z);let _e=se.update(F),Ae=F.material;Ae.visible&&v.push(F,_e,Ae,Q,le.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||V.intersectsObject(F))){let _e=se.update(F),Ae=F.material;if(j&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),le.copy(F.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),le.copy(_e.boundingSphere.center)),le.applyMatrix4(F.matrixWorld).applyMatrix4(Z)),Array.isArray(Ae)){let Ne=_e.groups;for(let Pe=0,Ce=Ne.length;Pe<Ce;Pe++){let Le=Ne[Pe],Et=Ae[Le.materialIndex];Et&&Et.visible&&v.push(F,_e,Et,Q,le.z,Le)}}else Ae.visible&&v.push(F,_e,Ae,Q,le.z,null)}}let ye=F.children;for(let _e=0,Ae=ye.length;_e<Ae;_e++)Hn(ye[_e],B,Q,j)}function ic(F,B,Q,j){let Y=F.opaque,ye=F.transmissive,_e=F.transparent;p.setupLightsView(Q),z===!0&&Ge.setGlobalState(m.clippingPlanes,Q),ye.length>0&&Ld(Y,ye,B,Q),j&&ge.viewport(w.copy(j)),Y.length>0&&Ms(Y,B,Q),ye.length>0&&Ms(ye,B,Q),_e.length>0&&Ms(_e,B,Q),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Ld(F,B,Q,j){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;let ye=xe.isWebGL2;oe===null&&(oe=new Nn(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")?BU:vi,minFilter:qi,samples:ye?4:0})),m.getDrawingBufferSize(re),ye?oe.setSize(re.x,re.y):oe.setSize(Ja(re.x),Ja(re.y));let _e=m.getRenderTarget();m.setRenderTarget(oe),m.getClearColor(k),R=m.getClearAlpha(),R<1&&m.setClearColor(16777215,.5),m.clear();let Ae=m.toneMapping;m.toneMapping=gi,Ms(F,Q,j),b.updateMultisampleRenderTarget(oe),b.updateRenderTargetMipmap(oe);let Ne=!1;for(let Pe=0,Ce=B.length;Pe<Ce;Pe++){let Le=B[Pe],Et=Le.object,on=Le.geometry,Ct=Le.material,Wn=Le.group;if(Ct.side===et&&Et.layers.test(j.layers)){let xt=Ct.side;Ct.side=sn,Ct.needsUpdate=!0,Uc(Et,Q,j,on,Ct,Wn),Ct.side=xt,Ct.needsUpdate=!0,Ne=!0}}Ne===!0&&(b.updateMultisampleRenderTarget(oe),b.updateRenderTargetMipmap(oe)),m.setRenderTarget(_e),m.setClearColor(k,R),m.toneMapping=Ae}function Ms(F,B,Q){let j=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,ye=F.length;Y<ye;Y++){let _e=F[Y],Ae=_e.object,Ne=_e.geometry,Pe=j===null?_e.material:j,Ce=_e.group;Ae.layers.test(Q.layers)&&Uc(Ae,B,Q,Ne,Pe,Ce)}}function Uc(F,B,Q,j,Y,ye){F.onBeforeRender(m,B,Q,j,Y,ye),F.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Y.onBeforeRender(m,B,Q,j,F,ye),Y.transparent===!0&&Y.side===et&&Y.forceSinglePass===!1?(Y.side=sn,Y.needsUpdate=!0,m.renderBufferDirect(Q,B,j,Y,F,ye),Y.side=yi,Y.needsUpdate=!0,m.renderBufferDirect(Q,B,j,Y,F,ye),Y.side=et):m.renderBufferDirect(Q,B,j,Y,F,ye),F.onAfterRender(m,B,Q,j,Y,ye)}function ws(F,B,Q){B.isScene!==!0&&(B=X);let j=ie.get(F),Y=p.state.lights,ye=p.state.shadowsArray,_e=Y.state.version,Ae=ve.getParameters(F,Y.state,ye,B,Q),Ne=ve.getProgramCacheKey(Ae),Pe=j.programs;j.environment=F.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(F.isMeshStandardMaterial?J:_).get(F.envMap||j.environment),Pe===void 0&&(F.addEventListener("dispose",me),Pe=new Map,j.programs=Pe);let Ce=Pe.get(Ne);if(Ce!==void 0){if(j.currentProgram===Ce&&j.lightsStateVersion===_e)return rc(F,Ae),Ce}else Ae.uniforms=ve.getUniforms(F),F.onBuild(Q,Ae,m),F.onBeforeCompile(Ae,m),Ce=ve.acquireProgram(Ae,Ne),Pe.set(Ne,Ce),j.uniforms=Ae.uniforms;let Le=j.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Le.clippingPlanes=Ge.uniform),rc(F,Ae),j.needsLights=Gd(F),j.lightsStateVersion=_e,j.needsLights&&(Le.ambientLightColor.value=Y.state.ambient,Le.lightProbe.value=Y.state.probe,Le.directionalLights.value=Y.state.directional,Le.directionalLightShadows.value=Y.state.directionalShadow,Le.spotLights.value=Y.state.spot,Le.spotLightShadows.value=Y.state.spotShadow,Le.rectAreaLights.value=Y.state.rectArea,Le.ltc_1.value=Y.state.rectAreaLTC1,Le.ltc_2.value=Y.state.rectAreaLTC2,Le.pointLights.value=Y.state.point,Le.pointLightShadows.value=Y.state.pointShadow,Le.hemisphereLights.value=Y.state.hemi,Le.directionalShadowMap.value=Y.state.directionalShadowMap,Le.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Le.spotShadowMap.value=Y.state.spotShadowMap,Le.spotLightMatrix.value=Y.state.spotLightMatrix,Le.spotLightMap.value=Y.state.spotLightMap,Le.pointShadowMap.value=Y.state.pointShadowMap,Le.pointShadowMatrix.value=Y.state.pointShadowMatrix),j.currentProgram=Ce,j.uniformsList=null,Ce}function sc(F){if(F.uniformsList===null){let B=F.currentProgram.getUniforms();F.uniformsList=vU.seqWithValue(B.seq,F.uniforms)}return F.uniformsList}function rc(F,B){let Q=ie.get(F);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function qd(F,B,Q,j,Y){B.isScene!==!0&&(B=X),b.resetTextureUnits();let ye=B.fog,_e=j.isMeshStandardMaterial?B.environment:null,Ae=S===null?m.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:kn,Ne=(j.isMeshStandardMaterial?J:_).get(j.envMap||_e),Pe=j.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ce=!!Q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Le=!!Q.morphAttributes.position,Et=!!Q.morphAttributes.normal,on=!!Q.morphAttributes.color,Ct=gi;j.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Ct=m.toneMapping);let Wn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,xt=Wn!==void 0?Wn.length:0,Ve=ie.get(j),Cr=p.state.lights;if(z===!0&&(ee===!0||F!==M)){let xn=F===M&&j.id===I;Ge.setState(j,F,xn)}let $t=!1;j.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Cr.state.version||Ve.outputColorSpace!==Ae||Y.isBatchedMesh&&Ve.batching===!1||!Y.isBatchedMesh&&Ve.batching===!0||Y.isInstancedMesh&&Ve.instancing===!1||!Y.isInstancedMesh&&Ve.instancing===!0||Y.isSkinnedMesh&&Ve.skinning===!1||!Y.isSkinnedMesh&&Ve.skinning===!0||Y.isInstancedMesh&&Ve.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ve.instancingColor===!1&&Y.instanceColor!==null||Ve.envMap!==Ne||j.fog===!0&&Ve.fog!==ye||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Ge.numPlanes||Ve.numIntersection!==Ge.numIntersection)||Ve.vertexAlphas!==Pe||Ve.vertexTangents!==Ce||Ve.morphTargets!==Le||Ve.morphNormals!==Et||Ve.morphColors!==on||Ve.toneMapping!==Ct||xe.isWebGL2===!0&&Ve.morphTargetsCount!==xt)&&($t=!0):($t=!0,Ve.__version=j.version);let Si=Ve.currentProgram;$t===!0&&(Si=ws(j,B,Y));let ac=!1,NU=!1,Lr=!1,Pt=Si.getUniforms(),_i=Ve.uniforms;if(ge.useProgram(Si.program)&&(ac=!0,NU=!0,Lr=!0),j.id!==I&&(I=j.id,NU=!0),ac||M!==F){Pt.setValue(P,"projectionMatrix",F.projectionMatrix),Pt.setValue(P,"viewMatrix",F.matrixWorldInverse);let xn=Pt.map.cameraPosition;xn!==void 0&&xn.setValue(P,le.setFromMatrixPosition(F.matrixWorld)),xe.logarithmicDepthBuffer&&Pt.setValue(P,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Pt.setValue(P,"isOrthographic",F.isOrthographicCamera===!0),M!==F&&(M=F,NU=!0,Lr=!0)}if(Y.isSkinnedMesh){Pt.setOptional(P,Y,"bindMatrix"),Pt.setOptional(P,Y,"bindMatrixInverse");let xn=Y.skeleton;xn&&(xe.floatVertexTextures?(xn.boneTexture===null&&xn.computeBoneTexture(),Pt.setValue(P,"boneTexture",xn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(Pt.setOptional(P,Y,"batchingTexture"),Pt.setValue(P,"batchingTexture",Y._matricesTexture,b));let qr=Q.morphAttributes;if((qr.position!==void 0||qr.normal!==void 0||qr.color!==void 0&&xe.isWebGL2===!0)&&We.update(Y,Q,Si),(NU||Ve.receiveShadow!==Y.receiveShadow)&&(Ve.receiveShadow=Y.receiveShadow,Pt.setValue(P,"receiveShadow",Y.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(_i.envMap.value=Ne,_i.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),NU&&(Pt.setValue(P,"toneMappingExposure",m.toneMappingExposure),Ve.needsLights&&Hd(_i,Lr),ye&&j.fog===!0&&ue.refreshFogUniforms(_i,ye),ue.refreshMaterialUniforms(_i,j,C,L,oe),vU.upload(P,sc(Ve),_i,b)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(vU.upload(P,sc(Ve),_i,b),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Pt.setValue(P,"center",Y.center),Pt.setValue(P,"modelViewMatrix",Y.modelViewMatrix),Pt.setValue(P,"normalMatrix",Y.normalMatrix),Pt.setValue(P,"modelMatrix",Y.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let xn=j.uniformsGroups;for(let Hr=0,Pd=xn.length;Hr<Pd;Hr++)if(xe.isWebGL2){let oc=xn[Hr];it.update(oc,Si),it.bind(oc,Si)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Si}function Hd(F,B){F.ambientLightColor.needsUpdate=B,F.lightProbe.needsUpdate=B,F.directionalLights.needsUpdate=B,F.directionalLightShadows.needsUpdate=B,F.pointLights.needsUpdate=B,F.pointLightShadows.needsUpdate=B,F.spotLights.needsUpdate=B,F.spotLightShadows.needsUpdate=B,F.rectAreaLights.needsUpdate=B,F.hemisphereLights.needsUpdate=B}function Gd(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(F,B,Q){ie.get(F.texture).__webglTexture=B,ie.get(F.depthTexture).__webglTexture=Q;let j=ie.get(F);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=Q===void 0,j.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(F,B){let Q=ie.get(F);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(F,B=0,Q=0){S=F,E=B,$=Q;let j=!0,Y=null,ye=!1,_e=!1;if(F){let Ne=ie.get(F);Ne.__useDefaultFramebuffer!==void 0?(ge.bindFramebuffer(P.FRAMEBUFFER,null),j=!1):Ne.__webglFramebuffer===void 0?b.setupRenderTarget(F):Ne.__hasExternalTextures&&b.rebindTextures(F,ie.get(F.texture).__webglTexture,ie.get(F.depthTexture).__webglTexture);let Pe=F.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(_e=!0);let Ce=ie.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Ce[B])?Y=Ce[B][Q]:Y=Ce[B],ye=!0):xe.isWebGL2&&F.samples>0&&b.useMultisampledRTT(F)===!1?Y=ie.get(F).__webglMultisampledFramebuffer:Array.isArray(Ce)?Y=Ce[Q]:Y=Ce,w.copy(F.viewport),T.copy(F.scissor),O=F.scissorTest}else w.copy(A).multiplyScalar(C).floor(),T.copy(G).multiplyScalar(C).floor(),O=W;if(ge.bindFramebuffer(P.FRAMEBUFFER,Y)&&xe.drawBuffers&&j&&ge.drawBuffers(F,Y),ge.viewport(w),ge.scissor(T),ge.setScissorTest(O),ye){let Ne=ie.get(F.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ne.__webglTexture,Q)}else if(_e){let Ne=ie.get(F.texture),Pe=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ne.__webglTexture,Q||0,Pe)}I=-1},this.readRenderTargetPixels=function(F,B,Q,j,Y,ye,_e){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ie.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Ae){ge.bindFramebuffer(P.FRAMEBUFFER,Ae);try{let Ne=F.texture,Pe=Ne.format,Ce=Ne.type;if(Pe!==An&&Ee.convert(Pe)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Le=Ce===BU&&(de.has("EXT_color_buffer_half_float")||xe.isWebGL2&&de.has("EXT_color_buffer_float"));if(Ce!==vi&&Ee.convert(Ce)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ce===mi&&(xe.isWebGL2||de.has("OES_texture_float")||de.has("WEBGL_color_buffer_float")))&&!Le){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=F.width-j&&Q>=0&&Q<=F.height-Y&&P.readPixels(B,Q,j,Y,Ee.convert(Pe),Ee.convert(Ce),ye)}finally{let Ne=S!==null?ie.get(S).__webglFramebuffer:null;ge.bindFramebuffer(P.FRAMEBUFFER,Ne)}}},this.copyFramebufferToTexture=function(F,B,Q=0){let j=Math.pow(2,-Q),Y=Math.floor(B.image.width*j),ye=Math.floor(B.image.height*j);b.setTexture2D(B,0),P.copyTexSubImage2D(P.TEXTURE_2D,Q,0,0,F.x,F.y,Y,ye),ge.unbindTexture()},this.copyTextureToTexture=function(F,B,Q,j=0){let Y=B.image.width,ye=B.image.height,_e=Ee.convert(Q.format),Ae=Ee.convert(Q.type);b.setTexture2D(Q,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Q.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Q.unpackAlignment),B.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,j,F.x,F.y,Y,ye,_e,Ae,B.image.data):B.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,j,F.x,F.y,B.mipmaps[0].width,B.mipmaps[0].height,_e,B.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,j,F.x,F.y,_e,Ae,B.image),j===0&&Q.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),ge.unbindTexture()},this.copyTextureToTexture3D=function(F,B,Q,j,Y=0){if(m.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ye=F.max.x-F.min.x+1,_e=F.max.y-F.min.y+1,Ae=F.max.z-F.min.z+1,Ne=Ee.convert(j.format),Pe=Ee.convert(j.type),Ce;if(j.isData3DTexture)b.setTexture3D(j,0),Ce=P.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)b.setTexture2DArray(j,0),Ce=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,j.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,j.unpackAlignment);let Le=P.getParameter(P.UNPACK_ROW_LENGTH),Et=P.getParameter(P.UNPACK_IMAGE_HEIGHT),on=P.getParameter(P.UNPACK_SKIP_PIXELS),Ct=P.getParameter(P.UNPACK_SKIP_ROWS),Wn=P.getParameter(P.UNPACK_SKIP_IMAGES),xt=Q.isCompressedTexture?Q.mipmaps[Y]:Q.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,xt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,F.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,F.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,F.min.z),Q.isDataTexture||Q.isData3DTexture?P.texSubImage3D(Ce,Y,B.x,B.y,B.z,ye,_e,Ae,Ne,Pe,xt.data):Q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),P.compressedTexSubImage3D(Ce,Y,B.x,B.y,B.z,ye,_e,Ae,Ne,xt.data)):P.texSubImage3D(Ce,Y,B.x,B.y,B.z,ye,_e,Ae,Ne,Pe,xt),P.pixelStorei(P.UNPACK_ROW_LENGTH,Le),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Et),P.pixelStorei(P.UNPACK_SKIP_PIXELS,on),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ct),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Wn),Y===0&&j.generateMipmaps&&P.generateMipmap(Ce),ge.unbindTexture()},this.initTexture=function(F){F.isCubeTexture?b.setTextureCube(F,0):F.isData3DTexture?b.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?b.setTexture2DArray(F,0):b.setTexture2D(F,0),ge.unbindTexture()},this.resetState=function(){E=0,$=0,S=null,ge.reset(),qe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===_o?"display-p3":"srgb",t.unpackColorSpace=rt.workingColorSpace===vr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Gt?Li:Eu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Li?Gt:kn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},lo=class extends XU{};lo.prototype.isWebGL1Renderer=!0;Mi=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},mr=class extends an{constructor(e,t,i,U,s,a,r,c,o){super(e,t,i,U,s,a,r,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}},uo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,U=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(U),t.push(s),U=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),U=0,s=i.length,a;t?a=t:a=e*i[s-1];let r=0,c=s-1,o;for(;r<=c;)if(U=Math.floor(r+(c-r)/2),o=i[U]-a,o<0)r=U+1;else if(o>0)c=U-1;else{c=U;break}if(U=c,i[U]===a)return U/(s-1);let l=i[U],h=i[U+1]-l,d=(a-l)/h;return(U+d)/(s-1)}getTangent(e,t){let U=e-1e-4,s=e+1e-4;U<0&&(U=0),s>1&&(s=1);let a=this.getPoint(U),r=this.getPoint(s),c=t||(a.isVector2?new Ke:new K);return c.copy(r).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new K,U=[],s=[],a=[],r=new K,c=new Mt;for(let d=0;d<=e;d++){let g=d/e;U[d]=this.getTangentAt(g,new K)}s[0]=new K,a[0]=new K;let o=Number.MAX_VALUE,l=Math.abs(U[0].x),u=Math.abs(U[0].y),h=Math.abs(U[0].z);l<=o&&(o=l,i.set(1,0,0)),u<=o&&(o=u,i.set(0,1,0)),h<=o&&i.set(0,0,1),r.crossVectors(U[0],i).normalize(),s[0].crossVectors(U[0],r),a[0].crossVectors(U[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),r.crossVectors(U[d-1],U[d]),r.length()>Number.EPSILON){r.normalize();let g=Math.acos(Kt(U[d-1].dot(U[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(r,g))}a[d].crossVectors(U[d],s[d])}if(t===!0){let d=Math.acos(Kt(s[0].dot(s[e]),-1,1));d/=e,U[0].dot(r.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(U[g],d*g)),a[g].crossVectors(U[g],s[g])}return{tangents:U,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};Xs=new K,Ha=new To,Ga=new To,Pa=new To,wi=class extends uo{constructor(e=[],t=!1,i="centripetal",U=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=U}getPoint(e,t=new K){let i=t,U=this.points,s=U.length,a=(s-(this.closed?0:1))*e,r=Math.floor(a),c=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:c===0&&r===s-1&&(r=s-2,c=1);let o,l;this.closed||r>0?o=U[(r-1)%s]:(Xs.subVectors(U[0],U[1]).add(U[0]),o=Xs);let u=U[r%s],h=U[(r+1)%s];if(this.closed||r+2<s?l=U[(r+2)%s]:(Xs.subVectors(U[s-1],U[s-2]).add(U[s-1]),l=Xs),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(l),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Ha.initNonuniformCatmullRom(o.x,u.x,h.x,l.x,g,v,p),Ga.initNonuniformCatmullRom(o.y,u.y,h.y,l.y,g,v,p),Pa.initNonuniformCatmullRom(o.z,u.z,h.z,l.z,g,v,p)}else this.curveType==="catmullrom"&&(Ha.initCatmullRom(o.x,u.x,h.x,l.x,this.tension),Ga.initCatmullRom(o.y,u.y,h.y,l.y,this.tension),Pa.initCatmullRom(o.z,u.z,h.z,l.z,this.tension));return i.set(Ha.calc(c),Ga.calc(c),Pa.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let U=e.points[t];this.points.push(U.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let U=this.points[t];e.points.push(U.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let U=e.points[t];this.points.push(new K().fromArray(U))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},jU=class n extends ft{constructor(e=1,t=32,i=16,U=0,s=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:U,phiLength:s,thetaStart:a,thetaLength:r},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+r,Math.PI),o=0,l=[],u=new K,h=new K,d=[],g=[],v=[],p=[];for(let f=0;f<=i;f++){let y=[],m=f/i,x=0;f===0&&a===0?x=.5/t:f===i&&c===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let $=E/t;u.x=-e*Math.cos(U+$*s)*Math.sin(a+m*r),u.y=e*Math.cos(a+m*r),u.z=e*Math.sin(U+$*s)*Math.sin(a+m*r),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),p.push($+x,1-m),y.push(o++)}l.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){let m=l[f][y+1],x=l[f][y],E=l[f+1][y],$=l[f+1][y+1];(f!==0||a>0)&&d.push(m,x,$),(f!==i-1||c<Math.PI)&&d.push(x,E,$)}this.setIndex(d),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};IU=class{constructor(e,t,i,U){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=U!==void 0?U:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,U=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<U)){for(let r=i+2;;){if(U===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===r)break;if(s=U,U=t[++i],e<U)break e}a=t.length;break t}if(!(e>=s)){let r=t[1];e<r&&(i=2,s=r);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(U=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let r=i+a>>>1;e<t[r]?a=r:i=r+1}if(U=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(U===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,U)}return this.interpolate_(i,s,e,U)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,U=this.valueSize,s=e*U;for(let a=0;a!==U;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ho=class extends IU{constructor(e,t,i,U){super(e,t,i,U),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(e,t,i){let U=this.parameterPositions,s=e-2,a=e+1,r=U[s],c=U[a];if(r===void 0)switch(this.getSettings_().endingStart){case Sl:s=e,r=2*t-i;break;case _l:s=U.length-2,r=t+U[s]-U[s+1];break;default:s=e,r=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Sl:a=e,c=2*i-t;break;case _l:a=1,c=i+U[1]-U[0];break;default:a=e-1,c=t}let o=(i-t)*.5,l=this.valueSize;this._weightPrev=o/(t-r),this._weightNext=o/(c-i),this._offsetPrev=s*l,this._offsetNext=a*l}interpolate_(e,t,i,U){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=e*r,o=c-r,l=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(i-t)/(U-t),v=g*g,p=v*g,f=-h*p+2*h*v-h*g,y=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,m=(-1-d)*p+(1.5+d)*v+.5*g,x=d*p-d*v;for(let E=0;E!==r;++E)s[E]=f*a[l+E]+y*a[o+E]+m*a[c+E]+x*a[u+E];return s}},fo=class extends IU{constructor(e,t,i,U){super(e,t,i,U)}interpolate_(e,t,i,U){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=e*r,o=c-r,l=(i-t)/(U-t),u=1-l;for(let h=0;h!==r;++h)s[h]=a[o+h]*u+a[c+h]*l;return s}},po=class extends IU{constructor(e,t,i,U){super(e,t,i,U)}interpolate_(e){return this.copySampleValue_(e-1)}},Cn=class{constructor(e,t,i,U){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(i,this.ValueBufferType),this.setInterpolation(U||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let U=e.getInterpolation();U!==e.DefaultInterpolation&&(i.interpolation=U)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ho(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case tr:t=this.InterpolantFactoryMethodLinear;break;case da:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return tr;case this.InterpolantFactoryMethodSmooth:return da}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,U=t.length;i!==U;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,U=t.length;i!==U;++i)t[i]*=e}return this}trim(e,t){let i=this.times,U=i.length,s=0,a=U-1;for(;s!==U&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==U){s>=a&&(a=Math.max(a,1),s=a-1);let r=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*r,a*r)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,U=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let r=0;r!==s;r++){let c=i[r];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,c,a),e=!1;break}a=c}if(U!==void 0&&gy(U))for(let r=0,c=U.length;r!==c;++r){let o=U[r];if(isNaN(o)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),U=this.getInterpolation()===da,s=e.length-1,a=1;for(let r=1;r<s;++r){let c=!1,o=e[r],l=e[r+1];if(o!==l&&(r!==1||o!==e[0]))if(U)c=!0;else{let u=r*i,h=u-i,d=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[h+g]||v!==t[d+g]){c=!0;break}}}if(c){if(r!==a){e[a]=e[r];let u=r*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let r=s*i,c=a*i,o=0;o!==i;++o)t[c+o]=t[r+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,U=new i(this.name,e,t);return U.createInterpolant=this.createInterpolant,U}};Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=tr;Gi=class extends Cn{};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=er;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;mo=class extends Cn{};mo.prototype.ValueTypeName="color";go=class extends Cn{};go.prototype.ValueTypeName="number";vo=class extends IU{constructor(e,t,i,U){super(e,t,i,U)}interpolate_(e,t,i,U){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=(i-t)/(U-t),o=e*r;for(let l=o+r;o!==l;o+=4)gn.slerpFlat(s,0,a,o-r,a,o,c);return s}},es=class extends Cn{InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}};es.prototype.ValueTypeName="quaternion";es.prototype.DefaultInterpolation=tr;es.prototype.InterpolantFactoryMethodSmooth=void 0;Pi=class extends Cn{};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=er;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;yo=class extends Cn{};yo.prototype.ValueTypeName="vector";xo=class{constructor(e,t,i){let U=this,s=!1,a=0,r=0,c,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(l){r++,s===!1&&U.onStart!==void 0&&U.onStart(l,a,r),s=!0},this.itemEnd=function(l){a++,U.onProgress!==void 0&&U.onProgress(l,a,r),a===r&&(s=!1,U.onLoad!==void 0&&U.onLoad())},this.itemError=function(l){U.onError!==void 0&&U.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return o.push(l,u),this},this.removeHandler=function(l){let u=o.indexOf(l);return u!==-1&&o.splice(u,2),this},this.getHandler=function(l){for(let u=0,h=o.length;u<h;u+=2){let d=o[u],g=o[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return g}return null}}},vy=new xo,Mo=class{constructor(e){this.manager=e!==void 0?e:vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(U,s){i.load(e,U,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";bU=class extends ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Io="\\[\\]\\.:\\/",yy=new RegExp("["+Io+"]","g"),bo="[^"+Io+"]",xy="[^"+Io.replace("\\.","")+"]",My=/((?:WC+[\/:])*)/.source.replace("WC",bo),wy=/(WCOD+)?/.source.replace("WCOD",xy),$y=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bo),Ey=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bo),Sy=new RegExp("^"+My+wy+$y+Ey+"$"),_y=["material","materials","bones","map"],wo=class{constructor(e,t,i){let U=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,U)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,U=this._bindings[i];U!==void 0&&U.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let U=this._targetGroup.nCachedObjects_,s=i.length;U!==s;++U)i[U].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yy,"")}static parseTrackName(e){let t=Sy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},U=i.nodeName&&i.nodeName.lastIndexOf(".");if(U!==void 0&&U!==-1){let s=i.nodeName.substring(U+1);_y.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,U),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let r=s[a];if(r.name===t||r.uuid===t)return r;let c=i(r.children);if(c)return c}return null},U=i(e.children);if(U)return U}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)e[t++]=i[U]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)i[U]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)i[U]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)i[U]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,U=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let o=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===o){o=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(o!==void 0){if(e[o]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[U];if(a===void 0){let o=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+o+"."+U+" but it wasn't found.",e);return}let r=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?r=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(U==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=U;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=wo;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];hM=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});function ae(n,e,t){return t=Math.min(1,Math.max(0,(t-n)/(e-n))),t*t*(3-2*t)}var Re,Te,_t=je(()=>{Be();Re=(n=0,e=0,t=0)=>new K(n,e,t),Te=(n,e,t)=>n+(e-n)*t});var qu,Hu=je(()=>{qu=`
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
`});function Du(n){let e=()=>({value:Array.from({length:6},()=>new Ze)}),t={uLetters:{value:n},uCount:{value:0},uBox:e(),uGlyph:e(),uColor:e()};function i(){t.uCount.value=0}function U(s,a,r,c=0){let{m:o,uA:l,uGold:u,seal:h=0}=s,d=t.uCount.value++,g=2*(30-o.position.z)*Math.tan(a.fov*Math.PI/360),v=g*a.aspect,p=(h?o.scale.y*1.12:o.scale.x)/v,f=(h?o.scale.y*1.12:o.scale.y)/g,[y,m]=r!=null?r:[.5+o.position.x/v,.5+(o.position.y-1)/g],x=Math.max(0,Math.min(1-p,y-p/2)),E=m-f/2+c;t.uBox.value[d].set(x,E,p,f),t.uGlyph.value[d].copy(o.material.uniforms.uR.value),t.uColor.value[d].set(l.value,h,u.value,+!r)}return{uniforms:t,clear:i,add:U}}var Gu,Pu,Vu=je(()=>{Be();Gu=`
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
`});var Je,Oo,$n,wr,dt,zu,Vi,yt=je(()=>{Hu();Vu();Be();Je=`
  uniform sampler2D uInk;
  vec4 ink(vec2 p){ return texture2D(uInk, p); }
`,Oo=new ft;Oo.setAttribute("position",new Ut([-1,-1,0,3,-1,0,-1,3,0],3));$n=Oo,wr=class{constructor(e,t){this.r=e,this.rt=new Nn(4,4,{samples:4,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),this.overlay=Du(t.glyph),this.u={...this.overlay.uniforms,uTex:{value:this.rt.texture},uInk:{value:t.ink},uSilk:{value:t.silk},uRes:{value:new Ke},uNight:{value:0},uHit:{value:new Ke(.5,.4)},uFlash:{value:0},uTime:{value:0},uDawn:{value:0},uPx:{value:1},uFade:{value:0},uMiss:{value:0},uRift:{value:0},uDim:{value:0},uCard:{value:0},uRect:{value:new Ze(0,0,1,1)},uCrop:{value:new Ke(0,1)},uRank:{value:-2},uTint:{value:0},uFill:{value:1},uLift:{value:0}};let i=new $e({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:this.u,vertexShader:"varying vec2 vv; void main(){ vv = position.xy*.5+.5; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif

        precision highp float;
        varying vec2 vv; uniform float uRift, uMiss, uDim, uCard, uRank, uTint, uFill, uLift; uniform vec4 uRect; uniform vec2 uCrop; uniform sampler2D uTex, uInk, uSilk; uniform vec2 uRes, uHit; uniform float uNight, uFlash, uTime, uDawn, uPx, uFade;
        ${Gu}
        // \u88F1\uFF1A\u753B\u5916\u7684\u7EEB\u8FB9\u3002\u54C1\u8D8A\u9AD8\uFF0C\u6599\u8D8A\u8D35
        vec3 mount(vec2 px, vec2 v){
          vec3 s = texture2D(uSilk, px/256.).rgb; float g = texture2D(uInk, px/210.).b, age = texture2D(uSilk, v*vec2(.55,.9)+.13).g;
          vec2 q = px/26.; q.x += .5*mod(floor(q.y),2.); vec2 f = abs(fract(q)-.5); float dia = f.x+f.y; float knot = sst(.05,.0,abs(dia-.40))+sst(.05,.0,abs(dia-.17))*.8;  // \u7EC7\u51FA\u6765\u7684\u83F1\u683C
          vec3 b = vec3(.70,.615,.465), k = vec3(.64,.55,.405);
          if(uRank<-.5){ b = vec3(.215,.198,.178); k = b*1.16; } else if(uRank<.5){ b = vec3(.755,.68,.54); k = b*.965; } else if(uRank<1.5){ b = vec3(.545,.335,.235); k = vec3(.60,.40,.285); } else if(uRank<2.5){ b = vec3(.135,.285,.335); k = vec3(.24,.40,.43); } else { b = vec3(.036,.060,.125); k = vec3(.62,.46,.20); }
          vec3 c = mix(b,k,knot*(.35+.65*g)*(uRank>2.5?.75:.8)); c *= .90+.10*s.r+.10*(s.b-.5)-.08*age; vec2 z=v-.5; return c*(1.-.30*dot(z,z)); }
        void main(){
          vec2 v = vv; vec2 q0 = (vv-uRect.xy)/uRect.zw; float inside = 1.;
          if(uCard>0.){ v = vec2(q0.x, uCrop.x+q0.y*uCrop.y); vec2 e = min(q0,1.-q0)*uRect.zw*uRes/min(uPx,max(1.,uRes.y/1212.)); float m = min(e.x,e.y); inside = sst(-.6,.6,m);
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
          ${qu}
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
        }`});this.scene=new Mi,this.cam=new TU;let U=new we(Oo,i);U.frustumCulled=!1,this.scene.add(U)}size(e,t,i){this.rt.setSize(e,t),this.u.uRes.value.set(e,t),this.u.uPx.value=i}render(e,t,i){let U=this.r;e&&(U.setRenderTarget(this.rt),U.setClearColor(0,0),U.clear(),U.render(e,t),U.setRenderTarget(null)),U.render(this.scene,this.cam),i&&U.render(i,this.cam)}},dt={transparent:!0,depthWrite:!1,blending:Ft,blendEquation:Dn,blendSrc:vt,blendDst:vt,blendSrcAlpha:vt,blendDstAlpha:vt},zu={...dt,blendEquation:KU,blendEquationAlpha:KU},Vi={transparent:!0,depthWrite:!1,blending:Ft,blendEquation:Dn,blendSrc:At,blendDst:$o,blendSrcAlpha:At,blendDstAlpha:at}});var zn,Zn,Rr=je(()=>{Be();yt();zn=9,Zn=class{constructor(e,t,i){this.g=new ft,this.grow=[1,1,1,1,1],this.plant(t),this.mesh=new we(this.g,new $e({side:et,transparent:!0,depthWrite:!1,blending:Ft,blendSrc:JU,blendDst:at,blendSrcAlpha:At,blendDstAlpha:at,uniforms:{uInk:{value:e.ink}},vertexShader:"attribute vec2 aux; varying vec2 vU,vX; void main(){ vU=uv; vX=aux; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:Je+`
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
        } }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i.art.hair,this.a=new K,this.b=new K,this.c=new K,this.d=new K}plant(e){let t=e.length;this.roots=e,this.n=t,this.x=new Float32Array(t*(zn+1)*3),this.ok=!1;let i=0,U=[],s=[],a=[];for(let o of e){o.sub=o.kind===1?5:o.kind===3?1:o.kind===4?3:2,o.row=i;let l=zn*o.sub;for(let u=0;u<=l;u++)for(let h=0;h<2;h++)if(U.push(h*2-1,u/l),s.push(o.kind,o.seed),u<l&&h===0){let d=(i+u)*2;a.push(d,d+1,d+2,d+1,d+3,d+2)}i+=l+1}let r=new Float32Array(i*6),{g:c}=this;c.dispose(),c.setAttribute("position",this.attr=new gt(r,3).setUsage(Di)),c.setAttribute("uv",new Ut(U,2)),c.setAttribute("aux",new Ut(s,2)),c.setIndex(a)}update(e,t,i,U,s){var u;let{a,b:r,c,d:o}=this,l=this.x;for(let h=0;h<this.n;h++){let d=this.roots[h],g=(u=this.grow[d.kind])!=null?u:1,v=d.len*s*g/zn,p=h*(zn+1)*3;a.set(...d.p).applyMatrix4(i),r.set(...d.d).transformDirection(i),l[p]=a.x,l[p+1]=a.y,l[p+2]=a.z;for(let m=1;m<=zn;m++){let x=p+m*3,E=m/zn,$=Math.sin(t*(1.5+d.seed*.7)-E*5.2+d.seed*9)*d.wave*E,S=Math.cos(t*1.17-E*4.1+d.seed*7)*d.wave*E;if(c.set(l[x-3],l[x-2],l[x-1]),o.copy(r).multiplyScalar(1),o.x+=$*.8+d.bend[0]*E,o.y+=S*.8+d.bend[1]*E,o.z+=d.bend[2]*E,o.normalize().multiplyScalar(v).add(c),!this.ok)l[x]=o.x,l[x+1]=o.y,l[x+2]=o.z;else{let I=1-Math.exp(-e*(16-11*E)*d.stiff);a.set(l[x],l[x+1],l[x+2]).lerp(o,I).sub(c).normalize();let M=this.pd||(this.pd=new K);m===1&&M.copy(r);let w=a.dot(M),T=d.kind===1?.955:.84;if(w<T&&(a.addScaledVector(M,-w),a.lengthSq()<1e-4&&a.set(0,.1,0),a.normalize().multiplyScalar(Math.sqrt(1-T*T)).addScaledVector(M,T)),d.kind===0||d.kind===2){let O=a.dot(r),k=d.kind?.9:.8-.16*E;O<k&&(a.addScaledVector(r,-O),a.lengthSq()<1e-4&&a.set(0,.1,0),a.normalize().multiplyScalar(Math.sqrt(1-k*k)).addScaledVector(r,k))}M.copy(a),a.multiplyScalar(v).add(c),l[x]=a.x,l[x+1]=a.y,l[x+2]=a.z}}if(d.kind===1)for(let m=1;m<zn;m++){let x=p+m*3;for(let E=0;E<3;E++)l[x+E]=l[x+E]*.84+(l[x+E-3]+l[x+E+3])*.08}let f=this.attr.array,y=zn*d.sub;for(let m=0;m<=y;m++){let x=m/y,E=m/d.sub,$=Math.min(zn-1,E|0),S=E-$,I=p+Math.max(0,$-1)*3,M=p+$*3,w=M+3,T=p+Math.min(zn,$+2)*3,O=S*S,k=O*S,R=(-k+2*O-S)/2,N=(3*k-5*O+2)/2,L=(-3*k+4*O+S)/2,C=(k-O)/2,q=(-3*O+4*S-1)/2,H=(9*O-10*S)/2,A=(-9*O+8*S+1)/2,G=(3*O-2*S)/2;o.set(l[I]*R+l[M]*N+l[w]*L+l[T]*C,l[I+1]*R+l[M+1]*N+l[w+1]*L+l[T+1]*C,l[I+2]*R+l[M+2]*N+l[w+2]*L+l[T+2]*C),a.set(l[I]*q+l[M]*H+l[w]*A+l[T]*G,l[I+1]*q+l[M+1]*H+l[w+1]*A+l[T+1]*G,l[I+2]*q+l[M+2]*H+l[w+2]*A+l[T+2]*G),r.copy(U).sub(o),c.crossVectors(a,r).normalize();let W=d.w*s*Math.min(1,g*1.6)*(d.kind===0?(.55+.9*Math.sin(Math.PI*Math.min(1,x*.8+.12)))*(1-.55*x):d.kind===1?1-x*.82:d.kind===4?(.45+.75*x)*Math.min(1,(1-x)*9+.12)*(.62+.38*Math.sin(x*9-t*4.2+d.seed*9)):d.kind===3?Math.pow(1-x,.8)*(.75+.5*Math.sin(Math.PI*Math.min(1,x*1.6+.1))):Math.sin(Math.PI*Math.pow(Math.min(1,x*.93+.07),.6))*(1-.2*x)*(1+.25*Math.sin(x*17+d.seed*9))),V=(d.row+m)*6;f[V]=o.x-c.x*W,f[V+1]=o.y-c.y*W,f[V+2]=o.z-c.z*W,f[V+3]=o.x+c.x*W,f[V+4]=o.y+c.y*W,f[V+5]=o.z+c.z*W}}this.ok=!0,this.attr.needsUpdate=!0}}});var qh=cn((X3,q2)=>{q2.exports="./a/bashe-FENF7SHD.jpg"});var Hh=cn((j3,H2)=>{H2.exports="./a/yinglong-UTSZAMNQ.jpg"});var Gh=cn((ew,G2)=>{G2.exports="./a/zhulong-EJTLN2ZO.jpg"});function ms(n,e,t){return t=Math.min(1,Math.max(0,(t-n)/(e-n))),t*t*(3-2*t)}var Ye,$i,Fr,Kn,K2,Vo,J2,yn,ri,Ar,kr,gs=je(()=>{Be();Ye=54,$i=27,Fr=$i/(Ye-1),Kn=(n,e,t)=>new K(n,e,t),K2=[[-1,5.1,4.6],[-.35,6.75,3.9],[1.15,8.15,2.6],[2.85,7.75,1.2],[3.55,5.9,0],[2.75,4,-.9],[.75,2.95,-1.3],[-1.55,2.25,-1.3],[-3.15,.85,-1.1],[-3.05,-.95,-.9],[-1.35,-2,-.7],[.85,-2.15,-.6],[2.75,-2.05,-.6],[3.75,-1.55,-.8],[4.5,-.9,-1]].map(n=>Kn(...n)),Vo=new wi(K2,!1,"centripetal");Vo.arcLengthDivisions=600;J2=Vo.getLength(),yn=Array.from({length:Ye},(n,e)=>Vo.getPointAt(Math.min(1,e/(Ye-1)*Math.min(1,$i/J2)))),ri=Float32Array.from({length:Ye},(n,e)=>{let t=e/(Ye-1),i=.5+.26*ms(0,.22,t);return Math.max(.035,i*Math.pow(1-ms(.4,1.02,t),.85)+.02)});Ar=class{constructor(){this.p=yn.map(e=>e.clone()),this.t=yn.map(()=>Kn(0,0,1)),this.up=yn.map(()=>Kn(0,1,0)),this.side=yn.map(()=>Kn(1,0,0)),this.P=Array.from({length:Ye},(e,t)=>new Ze(0,0,0,ri[t])),this.U=Array.from({length:Ye},()=>new Ze(0,1,0,0)),this.girth=1,this.tmp=Kn(0,0,0),this.dir=Kn(0,0,0),this.ax=Kn(0,0,0),this.raw=Kn(0,0,0),this.step=Kn(0,0,0)}update(e,t,i,U,s){var y;let{p:a,t:r,up:c,side:o,tmp:l,dir:u,ax:h,raw:d,step:g}=this,v=m=>s.live&&m>s.root;for(let m=0;m<Ye;m++){let x=m/(Ye-1),E=yn[m],$=i*(.1+.42*ms(.02,.5,x)),S=e*1.05-m*.235;l.set(E.x+$*.75*Math.sin(S),E.y+$*.62*Math.sin(S*.83+1.3)+.16*Math.sin(e*.62),E.z+$*.9*Math.cos(S*.9+.5));let I=t(x,m);if(l.add(I),g.copy(l).sub(d),d.copy(l),m===0)a[0].copy(l);else{let M=v(m),w=M&&s.steer(m,g);M?l.copy(g):l.sub(a[m-1]);let T=M?w:Math.min(Fr*1.06,Math.max(Fr*.8,l.length()));if(l.normalize(),m>1){let O=l.dot(u),k=M?.5:.3;O<Math.cos(k)&&(h.copy(l).addScaledVector(u,-O).normalize(),l.copy(u).multiplyScalar(Math.cos(k)).addScaledVector(h,Math.sin(k)))}u.copy(l),a[m].copy(a[m-1]).addScaledVector(l,T)}}for(let m=0;m<Ye;m++)r[m].copy(a[Math.max(0,m-1)]).sub(a[Math.min(Ye-1,m+1)]).normalize();let p=this.want||(this.want=Kn(0,1,0)),f=Math.min(.05,Math.max(0,e-((y=this.last)!=null?y:e)));if(this.last=e,this.rest)for(let m=0;m<Ye;m++){c[m].addScaledVector(r[m],-c[m].dot(r[m])).normalize();let x=v(m);x?p.set(0,.8,.7).lerp(this.rest[m],1-s.near):p.copy(this.rest[m]),p.addScaledVector(r[m],-p.dot(r[m]));let E=p.length();if(E>.15){if(p.multiplyScalar(1/E),U>0){let S=m/(Ye-1),I=U*Math.PI*.9*ms(.16,.36,S)*(1-ms(.6,.84,S));l.crossVectors(r[m],p),p.multiplyScalar(Math.cos(I)).addScaledVector(l,Math.sin(I))}let $=p.dot(c[m]);$<-.95&&p.addScaledVector(o[m],.5),c[m].addScaledVector(p,f*E*Math.max(x?14:3,3-60*$)).addScaledVector(r[m],-c[m].dot(r[m])).normalize()}}else{for(let m=0;m<Ye;m++){p.set(a[m].x*.16,1,.35),p.addScaledVector(r[m],-p.dot(r[m]));let x=p.length();p.multiplyScalar(1/(x+1e-6)),m===0?c[m].copy(p):(c[m].copy(c[m-1]).addScaledVector(p,.22*x),c[m].addScaledVector(r[m],-c[m].dot(r[m])).normalize())}this.rest=c.map(m=>m.clone())}for(let m=0;m<2;m++)for(let x=1;x<Ye-1;x++)p.copy(c[x-1]).add(c[x+1]).multiplyScalar(.25).addScaledVector(c[x],.5),p.addScaledVector(r[x],-p.dot(r[x])),p.lengthSq()>.05&&c[x].copy(p).normalize();for(let m=0;m<Ye;m++)o[m].crossVectors(c[m],r[m]).normalize(),this.P[m].set(a[m].x,a[m].y,a[m].z,ri[m]*s.girth(m)*this.girth),this.U[m].set(c[m].x,c[m].y,c[m].z,0)}},kr=`
  uniform vec4 uP[${Ye}]; uniform vec4 uU[${Ye}];
  void spine(float s, out vec3 P, out vec3 T, out vec3 U, out vec3 S, out float R){
    float f = clamp(s,0.,1.)*${(Ye-1).toFixed(1)}; float i = min(floor(f), ${(Ye-2).toFixed(1)}); float t = f-i; int k = int(i);
    vec4 a = uP[max(k-1,0)], b = uP[k], c = uP[k+1], d = uP[min(k+2,${Ye-1})];
    vec4 m0 = (c-a)*.5, m1 = (d-b)*.5; float t2=t*t, t3=t2*t;
    vec4 q = (2.*t3-3.*t2+1.)*b+(t3-2.*t2+t)*m0+(-2.*t3+3.*t2)*c+(t3-t2)*m1;
    vec4 dq = (6.*t2-6.*t)*b+(3.*t2-4.*t+1.)*m0+(-6.*t2+6.*t)*c+(3.*t2-2.*t)*m1;
    P = q.xyz; R = max(q.w,.02); T = -normalize(dq.xyz);
    U = normalize(mix(uU[k].xyz, uU[k+1].xyz, t)); U = normalize(U-T*dot(U,T)); S = cross(U,T);
  }`});function W2(){let n=[],e=[],t=[],i=0,U=(u,h,d,g,v,p,f,y)=>{let m=vs()*.98;for(let x=0;x<v;x++)for(let E=0;E<p;E++){let[$,S,I]=y(E/(p-1)*2-1,x/(v-1));n.push(u,h,$,S),e.push(d,g,I,f+m)}for(let x=0;x<v-1;x++)for(let E=0;E<p-1;E++){let $=i+x*p+E;t.push($,$+1,$+p,$+1,$+p+1,$+p)}i+=v*p},s=(u,h)=>{let d=h<.42?1:Math.sqrt(Math.max(0,1-((h-.42)/.58)**2));return[u*Math.max(d,.02),h,Math.max(Math.abs(u),h>.97?1:0,(h>.42,Math.abs(u)))]},a=(u,h)=>[u,h*(1-.3*u*u),Math.max(h>.98?1:0,Math.abs(u)>.98?.8:0)],r=.006,c=0;for(;r<.985;){let u=lf(r),h=u>.3?15:u>.16?11:8,d=Math.PI*2*.735,g=d/h,v=Math.max(.085,g*u*.8),p=c%2?.5:0;for(let f=0;f<h+(p?0:1);f++){let y=-d/2+(f+p)*g;U(r,y,g*.56*(.95+.1*vs()),v*1.75/$i*(.94+.12*vs()),5,3,0,s)}c%2===0&&U(r,Math.PI,.92,v*2.5/$i,3,7,2,a),r+=v/$i,c++}let o=0;for(let u=.012;u<.965;o++){let h=lf(u),d=o%3===0?1:o%3===1?.62:.78,g=(h*.95+.1)*d*(.85+.3*vs());U(u,(vs()-.5)*.16,g,(h*.95+.06)/$i,3,7,1,(v,p)=>[v,p,Math.max(p>.98||p<.02?1:0,v>.98?1:0)]),u+=(h*.3+.022)/$i}let l=new ft;return l.setAttribute("position",new Ut(new Float32Array(i*3),3)),l.setAttribute("aA",new Ut(n,4)),l.setAttribute("aB",new Ut(e,4)),l.setIndex(i>65535?new _U(t,1):new SU(t,1)),l}function hf(n,e,t,i){let U={...i,uP:{value:n.P},uU:{value:n.U},uInk:{value:e.ink},uBurst:t.uBurst,uCrack:t.uCrack,uTime:t.uTime,uRegrow:t.uRegrow},s=new $e({side:et,transparent:!0,blending:rn,uniforms:U,vertexShader:kr+`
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
      }`,fragmentShader:Je+`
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
      }`}),a=new we(W2(),s);a.frustumCulled=!1,a.renderOrder=t.art.body;let r=520,c=14,o=[],l=[];for(let f=0;f<=r;f++)for(let y=0;y<=c;y++)o.push(f/r,y/c*Math.PI*2);for(let f=0;f<r;f++)for(let y=0;y<c;y++){let m=f*(c+1)+y;l.push(m,m+1,m+c+1,m+1,m+c+2,m+c+1)}let u=new ft;u.setAttribute("position",new Ut(new Float32Array(o.length/2*3),3)),u.setAttribute("aC",new Ut(o,2)),u.setIndex(l);let h=new we(u,new $e({side:et,transparent:!0,blending:rn,uniforms:{...U,uCore:t.uCore,uHurt:t.uHurt,uHurtS:t.uHurtS,uScar:t.uScar},vertexShader:kr+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
attribute vec2 aC; uniform vec3 uBurst; uniform float uRegrow; varying vec2 vC; varying vec3 vN,vV; void main(){ vec3 P,T,U,S; float R; spine(aC.x,P,T,U,S,R); vec3 n = cos(aC.y)*U+sin(aC.y)*S; float s0=aC.x<.27?0.:aC.x<.55?.27:.55, sT=aC.x<.27?uBurst.x:aC.x<.55?uBurst.y:uBurst.z; float bare=sst(0.,.3,sT-(aC.x-s0))*(1.-sst(0.,.16,uRegrow*1.25-aC.x)); float a2=abs(fract(aC.x*96.)-.5)*2.; float upv=cos(aC.y); float bump=mix(.93, .74+.13*sst(.45,1.,abs(fract(aC.x*96.+(1.-upv)*.55)-.5)*2.)+.42*pow(max(upv,0.),22.)*sst(.25,.95,a2), bare); vec4 mv = viewMatrix*vec4(P+n*R*bump-T*R*.30*bare*pow(max(upv,0.),22.)*a2,1.); vC=aC; vN=mat3(viewMatrix)*n; vV=-mv.xyz; gl_Position = projectionMatrix*mv; }`,fragmentShader:Je+`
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
      gl_FragColor = vec4(mix(.95,.35,uCore)-day*(.52*pow(nv,1.6)*(.55+.9*n)*(.45+.55*sst(.0,.6,rib))+.15*fire), ribs*uCore*(.45+.55*nv), .22*(1.-bare)+day*(.18+.95*fire)+uCore*fire*.45+cut_*uCore*.95, .06+uCore*glow*.40+hurt*uCore*(ribs*(.55+.5*n)+fire*.5)+cut_*uCore*.10+day*ribs*(.40+.75*nv)*(.72+.45*n)*(.75+.35*hr)); }`}));h.frustumCulled=!1,h.renderOrder=t.art.core;let d=[],g=[];for(let f=0;f<=150;f++)d.push(f/150,-1,f/150,1);for(let f=0;f<150;f++)g.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2);let v=new ft;v.setAttribute("position",new Ut(new Float32Array(d.length/2*3),3)),v.setAttribute("aC",new Ut(d,2)),v.setIndex(g);let p=new we(v,new $e({...zu,side:et,uniforms:{...U,uW:{value:3}},vertexShader:kr+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
attribute vec2 aC; uniform float uW; varying vec3 vC; varying vec3 vP; void main(){ vec3 P,T,U,S; float R; spine(aC.x,P,T,U,S,R); vec3 V = normalize(cameraPosition-P); vec3 sd = normalize(cross(T,V)+1e-4); float w = R*uW+.55; vec3 q = P+sd*aC.y*w-V*R*.9; float end=abs(dot(T,V)); vC=vec3(aC.x,aC.y,1.-sst(.72,.93,end)); vP=q; gl_Position = projectionMatrix*viewMatrix*vec4(q,1.); }`,fragmentShader:Je+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec3 vC; varying vec3 vP; uniform float uTime; void main(){ float d = abs(vC.y); vec3 n = ink(vP.xy*.055+vec2(uTime*.004,0.)).rgb; vec3 n2 = ink(vP.xy*.021+.3).rgb;
      float f = exp(-d*d*4.6)*sst(1.,.55,d); float side = .55+.75*sst(.30,.75,n2.r); f *= vC.z*side*(.55+.7*n.g)*sst(0.,.05,vC.x)*sst(1.,.93,vC.x);
      gl_FragColor = vec4(f*.92,0.,0.,0.); }`}));return p.frustumCulled=!1,p.renderOrder=t.art.halo,{mesh:a,core:h,halo:p,tris:a.geometry.index.count/3}}var lf,uf,vs,ff=je(()=>{Be();gs();yt();lf=n=>{let e=Math.min(.9999,Math.max(0,n))*(Ye-1),t=e|0;return ri[t]+(ri[t+1]-ri[t])*(e-t)},uf=11,vs=()=>(uf=uf*16807%2147483647)/2147483647});function B2(n,e,t){let i=new Int16Array(t,e.p[0],e.p[1]),U=new Float32Array(i.length/4*3);for(let r=0;r<i.length/4;r++)for(let c=0;c<3;c++)U[r*3+c]=i[r*4+c]/32767*2;n.setAttribute("position",new gt(U,3));let s=new Int8Array(t,e.n[0],e.n[1]),a=new Float32Array(s.length/4*3);for(let r=0;r<s.length/4;r++)for(let c=0;c<3;c++)a[r*3+c]=s[r*4+c]/127;n.setAttribute("normal",new gt(a,3)),n.setAttribute("uv",new gt(new Uint16Array(t,e.u[0],e.u[1]),2,!0)),n.setIndex(new gt(new Uint16Array(t,e.i[0],e.i[1]),1))}function pf(n,e,t){let i=new qt,U=new qt;i.add(U);let s={},a=(y,m,x=i)=>{let E=new we(new ft,df(m,e,n,t));return s[y]=[E,x],E.frustumCulled=!1,E.renderOrder=e.art.head,x.add(E),E};a("upper",0);let r=a("horns",1);a("teethU",2);let c=new qt;U.add(c),a("jaw",0,c),a("teethL",2,c),a("tongue",3,c);let o={value:0},l={value:new Ke},u=[-1,1].map(y=>{let m=new qt,x=new qt,E=new we(new jU(zo,24,18),new $e({transparent:!0,blending:rn,uniforms:{uOpen:e.uOpen,uS:{value:y},uLook:e.uLook,uSlit:o,uGaze:l},vertexShader:"varying vec3 vO,vN,vV; void main(){ vO=normalize(position); vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-mv.xyz; gl_Position=projectionMatrix*mv; }",fragmentShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec3 vO,vN,vV; uniform float uS,uSlit; uniform vec2 uLook,uGaze; void main(){ vec3 g = normalize(vec3(uS*uGaze.x+uLook.x,uLook.y,uGaze.y)); float a = acos(clamp(dot(normalize(vO),g),-1.,1.)); float fe=fwidth(a);
        float pupil = 1.-sst(.20-fe,.20+fe,a); float ring = sst(.47-fe,.47,a)*(1.-sst(.50,.50+fe,a))*.8; float iris = 1.-sst(.46,.49,a);
        if(uSlit>.5){ vec3 o=normalize(vO); float sl=length(vec2((o.x-g.x)*3.6,(o.y-g.y)*.5)); fe=fwidth(sl); pupil=1.-sst(.26-fe,.26+fe,sl); ring=0.; iris=1.-sst(1.05,1.2,a); } // \u7AD6\u77B3\uFF0C\u91D1\u775B\u586B\u6EE1\u773C\u7F1D
        float nv = dot(normalize(vN),normalize(vV)); float top = sst(.10,.62,vO.y);
        gl_FragColor = vec4(.03+sst(.75,.25,nv)*.55+iris*.26+top*.75, max(max(pupil,ring*.95),sst(.36,.16,nv)), iris*.18*(1.-pupil), .14+iris*(1.-pupil)*.62); }`})),$=new we(new jU(zo*1.07,24,10,0,Math.PI*2,0,Math.PI*.5),df(4,e,n,t));return $.material.side=et,$.rotation.order="YXZ",E.renderOrder=$.renderOrder=e.art.head,x.add($),m.add(E,x),i.add(m),{s:y,socket:m,fold:x,lid:$}}),h=new Zn(n,[],e),d=new Zn(n,[],e),g=new Zn(n,[],e);g.mesh.renderOrder=e.art.whisker;let v={g:i,jaw:U,horns:r,hair:h,hairJ:d,hairW:g,inner:c,put:p,blink:f,spec:null};function p(y,m){v.spec=y;for(let[T,[O,k]]of Object.entries(s))O.geometry.dispose(),O.removeFromParent(),y.meta[T]&&(B2(O.geometry,y.meta[T],m),k.add(O));U.position.set(...y.hinge),c.position.copy(U.position).negate();let[x,E,$,S]=y.eye;o.value=y.slit,l.value.set(...y.gaze);for(let{s:T,socket:O,fold:k,lid:R}of u)O.position.set(T*x,E,$),k.rotation.z=-T*y.lid.side*Math.PI/2,O.scale.setScalar(S/zo),R.rotation.y=T*y.lid.yaw,R.material.uniforms.uKind.value=y.lid.kind;let{roots:I,beard:M,whisk:w}=y.strands();h.plant(I),d.plant(M),g.plant(w),f(0)}function f(y){let{open:m,shut:x,tilt:E}=v.spec.lid;for(let{s:$,lid:S}of u)S.rotation.x=m+y*(x-m),S.rotation.z=$*E*(1-Math.max(0,y))}return v}var zo,Y2,df,mf=je(()=>{Be();yt();Rr();zo=.146;Y2="varying vec2 vT; varying vec3 vN,vV,vO; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vT=uv; vO=position; vN=normalMatrix*normal; vV=-mv.xyz; gl_Position=projectionMatrix*mv; }",df=(n,e,t,i)=>new $e({transparent:!0,blending:rn,uniforms:{uInk:{value:t.ink},uHead:{value:t.head},uKind:{value:n},uTime:e.uTime,uNightK:e.uNightK,...i},vertexShader:Y2,fragmentShader:Je+`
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
      if(uKind>3.5){ float e=length(vO.xz)/.155; float ey=vO.y/.155; line = max(rim, sst(.10,.0,abs(ey-.05))+sst(.05,.0,abs(ey-.52-.1*vO.x/.155))*.6*nz.g*1.6); wash=.62*(1.-.7*ey)+.22*sst(.45,.75,nz.b); line=max(line, sst(.70,.86,nz.g)*.22); red=.12; if(uKind>4.5){ line=max(rim*.6, sst(.030,.012,abs(vO.z))); wash=.25+.35*nz.g*sst(.12,.02,abs(vO.z)); red=.62; } }
      float hide = uKind<1.5||uKind>3.5 ? 1. : 0.;             // \u7259\u548C\u820C\u4E0D\u8DDF\u7740\u6362\u8272
      wash += hide*uDark*(.30+.60*(1.-lit)); red *= mix(1.,uRed,hide); float gilt = hide*uGild*sst(.45,.9,lit)*(.5+.5*nz.g)*.5;
      gl_FragColor = vec4(clamp(wash,0.,1.), clamp(line,0.,1.), red*.9, uKind>1.5&&uKind<2.5 ? mix(.12,.85,uNightK)*(.45+.55*lit) : .10+gilt);
    }`})});function vf(n,{horns:e,mane:t,whisker:i,spike:U,tuft:s,fin:a,girth:r,red:c,dark:o,gild:l},{spine:u,head:h,tail:d}){n.uRed.value=c,n.uDark.value=o,n.uGild.value=l,n.uFin.value=a,u.girth=r,h.horns.visible=e>0,h.horns.scale.setScalar(e||1),h.horns.position.set(...Q2).multiplyScalar(1-(e||1));for(let g of[h.hair,h.hairJ,h.hairW,d])g.grow=[t,i,s,U]}var gf,Q2,yf=je(()=>{gf=()=>Object.fromEntries(["uRed","uDark","uGild","uFin"].map(n=>[n,{value:n==="uRed"||n==="uFin"?1:0}])),Q2=[0,.43,-.1]});function Mf(){let n=Array.from({length:Ye},(p,f)=>xf.getPointAt(Math.min(1,f*27/(Ye-1)/xf.getLength()))),e=yn.map((p,f)=>yn[Math.max(0,f-1)].clone().sub(yn[Math.min(Ye-1,f+1)]).normalize()),t=[],i=Re(),U=new gn,s=new $U,a={live:!1,turn:U,jaw:0,down:0,roll:0,start:u,tick:h,at:d,calm:g,clear:v,names:Object.keys(Zo)},r=-1,c=!1,o=0;function l({rise:p,hang:f},y){if(y<=0)return 0;if(y<p)return Math.sin(y/p*Math.PI*.5);let m=y-p-f;return m<=0?1:Math.exp(-m*4.6)*Math.cos(m*10.5)}function u(p,{side:f,force:y,at:m}){let x=Zo[p];if(c=!1,a.live=!0,x.roll&&(o||(o=.001)),x.down)return r=0,x.rise;let E=e[Math.round(m*(Ye-1))],$=-E.y*f+E.x*.9<0?-1:1;return t.push({style:x,side:f,force:y,s:m,flip:$,age:0}),t.length>4&&t.shift(),x.rise}function h(p){if(!a.live)return;for(let y=t.length;y--;)(t[y].age+=p)>1.6&&t.splice(y,1);if(c)a.down=Math.max(0,a.down-p/.8);else if(r>=0){r+=p;let y=r/Zo.fall.rise;a.down=y<1?y*y:1-.055*Math.exp(-(y-1)*2.4)*Math.abs(Math.sin((y-1)*4.6))}o&&(o=c?Math.max(0,o-p/.8):Math.min(1,o+p/.5)),a.roll=ae(0,1,o),a.jaw=0,s.set(0,0,0);for(let{style:y,side:m,force:x,age:E}of t){let $=l(y,E)*x;a.jaw+=y.jaw*Math.max(0,$),s.x+=y.turn[0]*$,s.y+=y.turn[1]*$,s.z+=y.turn[2]*$}let f=ae(0,1,a.down);s.x+=.3*f,s.y-=.35*f,s.z+=.85*f,U.setFromEuler(s),!t.length&&!a.down&&!o&&v()}function d(p,f,y){i.set(0,0,0);for(let{style:m,side:x,force:E,s:$,flip:S,age:I}of t){let{back:M,whip:w,speed:T,rise:O}=m,k=1-ae(0,.52,p),R=l(m,I-p*.16)*E*k;i.x+=M[0]*x*R,i.y+=M[1]*R,i.z+=M[2]*R;let N=Math.max(0,I-O)*T,L=A=>Math.exp(-((A/.085)**2))*Math.cos(A*15),C=Math.min(1,I/O),q=(N<.02?C*L(p-$):.5*(L(p-$-N)+L(p-$+N)))*w*E*Math.exp(-N*.9)*S*(.62+.75*p)*ae(.05,.26,p),H=e[f];i.x-=H.y*q,i.y+=H.x*q}if(a.down){let m=Math.min(1,a.down*(1.12-.12*Math.cos(p*9))),x=yn[f],E=n[f];i.x+=(E.x-x.x-y.x)*m,i.y+=(E.y-x.y-y.y)*m,i.z+=(E.z-x.z-y.z)*m}return i}function g(){c=!0,r=-1}function v(){t.length=0,r=-1,a.live=!1,a.jaw=a.down=a.roll=o=0,U.identity()}return a}var Zo,xf,wf=je(()=>{Be();_t();gs();Zo={reel:{rise:.05,hang:.05,back:[.85,1.9,-2.9],turn:[-.92,.3,.34],jaw:.82,whip:1.15,speed:1.9},shove:{rise:.05,hang:.03,back:[.8,.75,-1.1],turn:[-.34,.26,.3],jaw:.42,whip:1.5,speed:1.7,roll:!0},snap:{rise:.05,hang:.27,back:[.75,1.75,-2.7],turn:[-1,.3,.3],jaw:.9,whip:1.35,speed:1.5,roll:!0},fall:{rise:.42,down:!0,roll:!0}},xf=new wi([[-.95,-.1,4.2],[.35,.75,3.9],[1.95,1.35,2.7],[3.2,1,.9],[3.1,.1,-.7],[1.6,-.1,-1.4],[-.4,.75,-1.5],[-2.3,.65,-1.3],[-3.45,-.65,-1.1],[-2.6,-1.9,-.8],[-.6,-2.35,-.7],[1.4,-2.3,-.6],[3.2,-2.1,-.7],[4.6,-1.6,-.9],[6.2,-1.2,-1]].map(n=>Re(...n)),!1,"centripetal")});function j2(n,e){let t=new wi([yn[n].clone(),...e.map(h=>Re(...h))],!1,"centripetal");t.arcLengthDivisions=400;let i=Ye-1-n,U=t.getLength()/Fr,s=0;for(let h=1;h<=i;h++)s+=Ef(h/i);let a=(U-i)/s,r=yn[n].clone(),c=Re(),o=[],l=[],u=0;for(let h=1;h<=i;h++){u+=1+a*Ef(h/i),t.getPointAt(Math.min(1,u/U),c);let d=c.clone().sub(r);l.push(d.length()),o.push(d.normalize()),r.copy(c)}return{dirs:o,lens:l}}function _f(){let n=Re(),e=Re(),t={side:1,up:0,swing:0,back:0,sway:0,live:!1,root:Ye,steer:r,girth:c,near:0,tick:i};function i(){t.live=t.up>.001,t.live&&(t.root=Sf[t.side].root),t.near=s(1)}let U=o=>(o-t.root)/(Ye-1-t.root),s=o=>ae(o*.22,.72+o*.28,t.up);function a(o,l,u,h){let d=Math.min(.9999,Math.max(-.9999,l.dot(u))),g=Math.acos(d),v=Math.sin(g),p=Math.sin((1-h)*g)/v,f=Math.sin(h*g)/v;return o.set(l.x*p+u.x*f,l.y*p+u.y*f,l.z*p+u.z*f)}function r(o,l){let u=U(o),h=o-t.root-1,{raise:d,through:g,hit:v,past:p}=Sf[t.side],f=s(u),y=l.length(),m=t.swing;m>0&&m<1&&(m=m**(3.2+1.6*u)),m+=t.sway*u;let x;return m<=1?(g&&m>0?(a(e,d.dirs[h],g.dirs[h],m),a(n,g.dirs[h],v.dirs[h],m),a(n,e,n,m)):a(n,d.dirs[h],v.dirs[h],m),x=Te(d.lens[h],v.lens[h],m)):(a(n,v.dirs[h],p.dirs[h],m-1),x=Te(v.lens[h],p.lens[h],m-1)),t.back&&!g&&a(n,n,d.dirs[h],t.back),l.normalize(),a(l,l,n,f).normalize(),Te(y,x,f)}function c(o){if(!t.live||o<=t.root)return 1;let l=U(o),u=$f+(ri[t.root]-$f)*(1-l)**.8*(1+.35*ae(0,.5,l));return Te(1,u/ri[o],s(l))}return t}var X2,$f,Ef,Sf,Rf=je(()=>{Be();_t();gs();X2={"-1":{root:30,raise:[[-2.7,1.3,-.7],[-3.3,-.1,1.8],[-2.9,-1.1,4.4],[-1.6,-1.4,6.4],[-.3,-.8,7.6],[.1,.3,8.3],[-.2,1.3,8.7]],hit:[[-2.8,1.2,-.7],[-3.6,-.6,1.8],[-3.4,-2,4.6],[-2.6,-2.9,7.3],[-.8,-3,9.8]],past:[[-2.7,1.2,-.7],[-3.5,-.8,2],[-3.2,-2.6,5.2],[-2.2,-3.8,8],[-.8,-4.2,9.4]]},1:{root:26,raise:[[-1.5,2.1,-1],[-2.7,.4,.4],[-1.9,-1.1,2.6],[0,-1.6,5],[1.8,-1.3,6.8],[2.7,-.2,7.7],[2.4,.9,8.3]],through:[[-1.5,2.1,-1],[-2.7,.5,.4],[-1.8,-.8,2.6],[.2,-1.1,5],[1.7,-1.3,7.2],[2.3,-1.7,9.6],[2.4,-2.1,12]],hit:[[-1.5,2.1,-1],[-2.6,.6,.4],[-1.7,-.6,2.6],[.3,-.7,5],[2.1,-1,6.9],[2.7,-2.1,8.3],[1.2,-3,9.9]],past:[[-1.5,2.1,-1],[-2.6,.5,.4],[-1.7,-.8,2.6],[.3,-1,5],[2.1,-1.5,6.9],[2.8,-2.8,8.2],[1.7,-4.2,9.6]]}},$f=.17,Ef=n=>ae(0,.55,n);Sf=Object.fromEntries(Object.entries(X2).map(([n,{root:e,...t}])=>[n,{root:e,...Object.fromEntries(Object.entries(t).map(([i,U])=>[i,j2(e,U)]))}]))});function Tf({t:n,hit:e,e0:t,side:i,man:U,window:s,caught:a,trick:r},c,o,l){let{off:u,aimTo:h}=c,d=ae(.42,1,t),g=n-e,v=a!==void 0,p=v?n-a:0,f=ae(0,s.gap,Math.min(a!=null?a:n,n)-e)*(1-ae(0,r.swing,p)),y=v?0:ae(s.counter,s.release,g),m=ae(r.react,r.rush,p),x=ae(r.rush,r.hit,p),E=m*(1-x),$=U.x+i*(1.08+.36*f+.4*E-.82*x),S=.76-1.38*f+1.26*E-1.46*x,I=11.7+1.2*f-2.4*E+3.2*x;u.x=Te(u.x,$-o.x,d)*(1-y),u.y=Te(u.y,S-o.y,d)*(1-y),u.z=Te(u.z,I-o.z,d)*(1-y),c.roll=Te(c.roll,i*(.26+.68*f-.34*m),d)*(1-y),l.set(U.x-i*(2.6+9*f-2.6*m),-4.8+4.5*f,22),h.lerp(l,d).lerp(c.IDLE_AIM,y),c.headRate=9+15*d,c.jawTo=-.02+.98*m+.12*y}var If=je(()=>{_t()});function Ff(n){let{cam:e,head:t,spine:i,N:U,tail:s,tailM:a,shared:r}=n,c=Re(-1,5.1,4.6),o=Re(10.5,-1.2,19),l={x:0,y:0,z:0},u=[],h=Re(),d=Re(),g=new gn,v=new Mt,p=Re(),f=Re(),y=Re(),m=Re(),x=Re(10.5,-1.2,19),E=Re(),$=Re(),S=Re(),I=Re(),M=Re(),w=Re(),T=Re(),O=Re(),k=Mf(),R=_f(),N=Re(0,1,0),L=new gn,C={off:l,jolt:T,dentV:w,joltV:O,aimTo:E,IDLE_AIM:o,dentS:.3,jawA:.16,jawTo:.16,lidTo:0,headRate:6,roll:0,time:0},q=0,H=0,A=0,G=.42,W=ie=>{l.x=ie.x,l.y=ie.y,l.z=ie.z};function V(){k.calm(),C.from={...l},C.fromSwing=R.swing}function z(){k.clear(),R.up=R.swing=R.back=R.sway=0,N.set(0,1,0)}function ee(ie){R.up*=Math.exp(-ie*6),w.addScaledVector(M,-230*ie).multiplyScalar(Math.exp(-ie*11)),M.addScaledVector(w,ie),O.addScaledVector(T,-190*ie).multiplyScalar(Math.exp(-ie*13)),T.addScaledVector(O,ie),k.tick(ie)}function oe(ie,b){return k.live||L.copy(t.g.quaternion),k.start(ie,b)}let Z={lunge:Ue,sweep:X,bluff:P},re=Ue;function le(ie,b){re=Z[ie],$.set(...b.at).sub(c),C.pose=b}function X({side:ie,reach:b,t:_,R:J,a:te,e0:ne,hit:se,man:ve}){let ue=ae(J*.5,J*.8,_)*(1-ae(.35,.85,ne));R.side=ie,R.up=ae(J*.03,J*.66,_),R.back=0,R.sway=ue*(.07*Math.sin(_*7)-.16*ae(J-.24,J+.2,_));let Me=Math.min(1,Math.max(0,_-se)/bf);R.swing=ne<1?ne*b:1+Me*(2-Me),S.set(-1*ie,1,-2.2).multiplyScalar(te),W(S),C.roll=.25*ie*te,E.copy(o).lerp(I.set(ve.x,-3,20),te*.7),C.jawTo=-.02,C.headRate=6}function Ue(ie){let{t:b,R:_,a:J,e0:te,reach:ne}=ie;Se(ie,ne*te*te*te*(.4+.6*te),.06+.42*J+.28*ae(_-.2,_+.2,b))}function P(ie){Se(ie,ie.reach*(1-(1-ie.e0)**2.2),-.02),Tf(ie,C,c,I)}function Se({side:ie,t:b,R:_,a:J,hit:te,contact:ne},se,ve){let ue=C.pose;S.set(...ue.back).multiplyScalar(J*(.72+.28*ae(_-.28,_,b))).lerp($,se),S.x+=ue.bow*Math.sin(Math.PI*se)+(ne.x-ue.offset)*se,W(S),C.roll=Te(0,ue.roll,J),E.copy(o).lerp(I.set(1.6*ie,-1.2,32),ae(_*.3,te-.1,b)),C.jawTo=ve,C.headRate=9}function de(ie){if(re!==X)return;let b=Math.min(1,ie/bf);R.sway=0,R.swing=Te(C.fromSwing,2,b*(2-b)),R.back=.9*ae(.14,.4,ie),R.up=1-ae(.16,.66,ie)}function xe(ie,b,_){let J=1-Math.exp(-ie*6.5),te=1-ae(b*.2,b,ie),ne=-_;S.set(1.5+.6*(ne>0),2.3,-3.4).multiplyScalar(te),S.x+=Math.sin(ie*9)*.55*Math.exp(-ie*2.2),S.y+=Math.sin(ie*7+1)*.4*Math.exp(-ie*2),l.x=Te(C.from.x,S.x,J)+T.x,l.y=Te(C.from.y,S.y,J)+T.y,l.z=Te(C.from.z,S.z,J)+T.z}function ge(ie,b){let _=1-ae(0,.62,ie),J=C.time-ie*G;for(;A<u.length-1&&u[A].t>J;)A++;let te=u[A]||l,ne=u[Math.max(0,A-1)]||te,se=ne.t>te.t?Math.min(1,Math.max(0,(J-te.t)/(ne.t-te.t))):0,ve=Math.exp(-(((ie-C.dentS)/.12)**2));return h.set(Te(te.x,ne.x,se)*_+M.x*ve,Te(te.y,ne.y,se)*_+M.y*ve,Te(te.z,ne.z,se)*_+M.z*ve),k.live?h.add(k.at(ie,b,h)):h}function Qe(ie,b,{time:_,tilt:J,delay:te}){for(G=te,C.time=_,u.unshift({t:_,x:l.x,y:l.y,z:l.z});u.length>2&&u[u.length-2].t<_-.6;)u.pop();A=0,R.tick(),i.update(_,ge,1-.75*k.down,k.live?k.roll:void 0,R),m.copy(i.p[0]),x.lerp(E,1-Math.exp(-ie*C.headRate)),C.jawA=Te(C.jawA,C.jawTo,1-Math.exp(-ie*16));let ne=Math.max(C.lidTo,k.down);H=Te(H,ne,1-Math.exp(-b*(ne>Math.max(0,H)?60:7))),d.copy(x).sub(m).normalize(),y.copy(i.t[0]).multiplyScalar(.18).addScaledVector(d,1).normalize(),q=Te(q,J?C.roll:0,1-Math.exp(-ie*6)),f.set(.16+.06*Math.sin(_*.7)+q,1,0),p.crossVectors(f,y).normalize(),f.crossVectors(y,p),v.makeBasis(p,f,y),g.setFromRotationMatrix(v);let se=1-Math.exp(-ie*C.headRate*2.2);k.live?t.g.quaternion.copy(L.slerp(g,se)).multiply(k.turn):t.g.quaternion.slerp(g,se),_<.05&&t.g.quaternion.copy(g),t.g.position.copy(m).addScaledVector(y,t.spec.seat);let{scale:ve}=t.spec;t.g.scale.setScalar(ve),t.jaw.rotation.x=Math.min(1.05,C.jawA*(1-k.down)+k.jaw)+.02*Math.sin(_*1.3),t.blink(H),t.g.updateMatrixWorld(!0),t.hair.update(ie,_,t.g.matrixWorld,e.position,ve);let ue=i.t[U-1];f.set(ue.y,-ue.x,0),N.multiplyScalar(.3).addScaledVector(f,f.dot(N)<0?-1:1).normalize(),f.copy(N),p.crossVectors(f,ue).normalize(),a.makeBasis(p,f.crossVectors(ue,p),ue).setPosition(i.p[U-1]);let{lash:Me,hair:be}=r.art;s.mesh.renderOrder=R.near>ex?Me:be,s.update(ie,_,a,e.position,1+.75*R.near),t.hairW.update(ie,_,t.g.matrixWorld,e.position,ve),t.hairJ.update(ie,_,t.inner.matrixWorld,e.position,ve)}return Object.assign(C,{motions:Object.keys(Z),hurts:k.names,flinch:oe,rest:z,remember:V,prepare:le,attack:ie=>re(ie),spring:ee,recede:de,setOff:W,thrown:xe,update:Qe})}var bf,ex,Af=je(()=>{Be();_t();wf();Rf();If();bf=.17,ex=.3});var Nf,kf=je(()=>{Nf="./a/dragon-2BQLBFOB.jpg"});var Cf,Of=je(()=>{Cf="./a/dragon-SHVIBO7M.bin"});var qf,Lf=je(()=>{qf={upper:{p:[0,39680],n:[79360,39680],u:[119040,19840],i:[158720,45e3]},horns:{p:[248720,9724],n:[268168,9724],u:[277892,4862],i:[287616,10800]},teethU:{p:[309216,5904],n:[321024,5904],u:[326928,2952],i:[332832,5100]},jaw:{p:[343032,11504],n:[366040,11504],u:[377544,5752],i:[389048,13800]},teethL:{p:[416648,4500],n:[425648,4500],u:[430148,2250],i:[434648,3900]},tongue:{p:[442448,1268],n:[444984,1268],u:[446252,634],i:[447520,1380]}}});var Hf={};Rt(Hf,{eye:()=>Ux,gaze:()=>sx,glow:()=>ax,hinge:()=>ox,lid:()=>ux,mesh:()=>Cf,meta:()=>qf,scale:()=>cx,seat:()=>lx,skin:()=>Nf,slit:()=>rx,strands:()=>hx});function hx(){let n=[],e=[],t=[],i=5,U=()=>(i=i*16807%2147483647)/2147483647;for(let s of[-1,1]){for(let r=0;r<30;r++){let c=r/5|0,o=Math.min(1,(c+.5)/6+(r%5-2)*.022),l=.52-o*.72,u=-.42-.22*U()+.12*Math.sin(o*3),h=(.18+.3*Math.sin(o*2.4))*s;n.push({p:[h,l,u],d:[s*(.34+.28*(c*.618%1)+.05*U()),.46-o*.82+.05*U(),-.95],len:(r%5===2?1.95:1.15+.5*U())*(1.05-.3*o),w:.1+.04*U(),wave:.3,bend:[0,.16,0],stiff:1.7,kind:0,seed:U()})}for(let r=0;r<6;r++)n.push({p:[s*(.3+.052*r),.43+.045*r,.24-.085*r],d:[s*.45,.62,-.6],len:.5+.22*U(),w:.046,wave:.12,bend:[0,0,0],stiff:2,kind:0,seed:U()});for(let r=0;r<9;r++)n.push({p:[s*(.43-.012*r),-.03-.028*r,-.22+.085*r],d:[s*.5,-.4,-.78],len:.62+.34*U(),w:.05,wave:.16,bend:[0,-.1,0],stiff:1.5,kind:0,seed:U()});let a=(r,c,o,l,u,h,d,g)=>{for(let v=0;v<c;v++){let p=(v+.15+.7*U())/c*(r.length-1),f=Math.min(r.length-2,p|0),y=p-f,m=[0,1,2].map(E=>r[f][E]+(r[f+1][E]-r[f][E])*y),x=Math.sin(Math.PI*Math.min(1,.25+.75*v/c));g.push({p:[m[0]*s,m[1],m[2]],d:[s*(o+.3*U()),l+.5*(U()-.5),u+.3*(U()-.5)],len:h*(.6+.6*U())*(.55+.6*x),w:d*(.8+.5*U()),wave:.04,bend:[0,.25*(U()-.3),-.2],stiff:14,kind:3,seed:U()})}};a([[.33,.1,.46],[.45,.09,.2],[.52,.06,-.06],[.52,.03,-.3]],11,.75,.1,-.75,.34,.03,n),a([[.4,-.05,.36],[.46,-.03,.14],[.5,-.1,-.1],[.5,-.13,-.26]],9,.75,-.25,-.75,.3,.028,n),a([[.44,.52,.02],[.36,.47,.24],[.24,.4,.4],[.14,.35,.5]],8,.3,.85,-.4,.2,.026,n),a([[.21,-.31,.8],[.31,-.33,.42],[.41,-.28,.1],[.44,-.18,-.12]],13,.62,-.45,-.65,.34,.03,e),t.push({p:[s*.3,.092,1.165],d:[s*.95,.34,.22],len:2.45,w:.024,wave:.75,bend:[s*-.12,-.75,-1.2],stiff:.8,kind:1,seed:.3+.4*(s>0)})}for(let s=0;s<9;s++){let a=s/8*2-1;e.push({p:[a*.14,-.32,1.04-.16*Math.abs(a)-.08*U()],d:[a*.35,-.95,-.3],len:.52+.3*(1-Math.abs(a))+.1*U(),w:.04,wave:.22,bend:[0,0,-.35],stiff:1.1,kind:0,seed:U()})}return{roots:n,beard:e,whisk:t}}var Ux,sx,rx,ax,ox,cx,lx,ux,Gf=je(()=>{kf();Of();Lf();Ux=[.292,.232,.302,.146],sx=[.55,.74],rx=0,ax=[.285,.235,.42],ox=[0,-.04,-.16],cx=1.72,lx=.25,ux={open:.02,shut:.97,yaw:.72,tilt:.42,side:0,kind:4}});var Df,Pf=je(()=>{Df="./a/face-QGNGBHUQ.jpg"});var zf,Vf=je(()=>{zf="./a/face-NQAJYFLJ.bin"});var Kf,Zf=je(()=>{Kf={upper:{p:[0,40580],n:[81160,40580],u:[121740,20290],i:[162320,48e3]},teethU:{p:[258320,5844],n:[270008,5844],u:[275852,2922],i:[281696,5100]},jaw:{p:[291896,12592],n:[317080,12592],u:[329672,6296],i:[342264,13800]},teethL:{p:[369864,4288],n:[378440,4288],u:[382728,2144],i:[387016,3900]},tongue:{p:[394816,1144],n:[397104,1144],u:[398248,572],i:[399392,1380]}}});var Jf={};Rt(Jf,{eye:()=>mx,gaze:()=>gx,glow:()=>yx,hinge:()=>xx,lid:()=>$x,mesh:()=>zf,meta:()=>Kf,scale:()=>Mx,seat:()=>wx,skin:()=>Df,slit:()=>vx,strands:()=>Ex});function Ex(){let n=[],e=[],t=5,i=()=>(t=t*16807%2147483647)/2147483647;for(let U of[-1,1])for(let s=0;s<40;s++){let a=Math.min(1,((s/5|0)+.5)/8+(s%5-2)*.02),r=a*1.9;n.push({p:[U*.4*Math.sin(r),.33+.47*Math.cos(r),.16-.38*a-.1*i()],d:[U*(.3+.55*Math.sin(r)+.08*i()),.75*Math.cos(r)+.1,-.95],len:(s%5===2?2.1:1.3+.5*i())*(1.05-.2*a),w:.11+.04*i(),wave:.3,bend:[0,.1,0],stiff:1.6,kind:0,seed:i()})}for(let U=0;U<11;U++){let s=U/5-1;e.push({p:[s*.15,-.66+.05*s*s,.44-.12*Math.abs(s)-.05*i()],d:[s*.25,-1,-.12],len:1+.6*(1-Math.abs(s))+.15*i(),w:.07,wave:.22,bend:[0,0,-.3],stiff:1.1,kind:0,seed:i()})}return{roots:n,beard:e,whisk:[]}}var mx,gx,vx,yx,xx,Mx,wx,$x,Wf=je(()=>{Pf();Vf();Zf();mx=[.18,.155,.35,.165],gx=[.1,.99],vx=1,yx=[.18,.155,.52],xx=[0,-.06,-.06],Mx=2.02,wx=.6,$x={open:-1,shut:1.57,yaw:0,tilt:0,side:1,kind:5}});var Sx,Ko=je(()=>{Sx=ut({"./heads/dragon.js":()=>Promise.resolve().then(()=>(Gf(),Hf)),"./heads/face.js":()=>Promise.resolve().then(()=>(Wf(),Jf))})});var Bf={};Rt(Bf,{assemble:()=>Rx,headOf:()=>_x,makeMotion:()=>Ff});function Rx(n,e){let t=new Ar,i=gf(),U=hf(t,n,e,i),s=pf(n,e,i),a=[];for(let o=0;o<9;o++){let l=o/8*2-1;a.push({p:[.02*l,.05*l,.25],d:[.25*l,.62*l,-1],len:1.9-.9*Math.abs(l),w:.105-.03*Math.abs(l),wave:.5,bend:[0,.25*l,0],stiff:.8,kind:2,seed:o*.618%1})}let r=new Zn(n,a,e);return{spine:t,body:U,head:s,eye:o=>o.set(...s.spec.glow).applyMatrix4(s.g.matrixWorld),tail:r,tailM:new Mt,N:Ye,wear:o=>vf(i,o,{spine:t,head:s,tail:r})}}var _x,Yf=je(()=>{Be();Rr();gs();ff();mf();yf();Af();Ko();_x=n=>Sx(`./heads/${n}.js`)});var Qf=cn((G$,Tx)=>{Tx.exports="./a/swordsman-SINIJVU2.jpg"});var Xf=cn((V$,Ix)=>{Ix.exports={parts:{headA:{box:[582,500,831,709],uv:[.7526,.69264,.8431,.81926],grid:[4,4]},torsoA:{box:[631,625,995,957],uv:[.68424,.38528,.81706,.58658],grid:[6,6]},skirtA:{box:[323,868,1120,1438],uv:[.5638,.00649,.85417,.35173],grid:[9,8]},legL:{box:[486,1236,695,1572],uv:[.60417,.38528,.68034,.58874],grid:[2,5]},legR:{box:[924,1236,1105,1573],uv:[.53451,.38528,.60026,.58983],grid:[2,5]},armRA1:{box:[856,597,1084,788],uv:[.91276,.69264,.99609,.80844],grid:[3,5]},armRA2:{box:[1006,566,1127,673],uv:[.32422,.87987,.36849,.94481],grid:[2,3]},handRA:{box:[1090,540,1156,607],uv:[.52995,.87987,.55404,.921],grid:[1,1]},armLA1:{box:[565,718,795,957],uv:[.45768,.69264,.54167,.83766],grid:[3,5]},armLA2:{box:[543,864,665,1008],uv:[.09505,.87987,.13932,.96753],grid:[2,3]},handLA:{box:[541,978,603,1059],uv:[.4388,.87987,.46159,.92857],grid:[1,1]},headD:{box:[698,697,937,885],uv:[.00391,.87987,.09115,.99351],grid:[4,4]},torsoD:{box:[546,811,996,1109],uv:[.00391,.69264,.16797,.87338],grid:[6,6]},skirtD:{box:[430,1076,1099,1573],uv:[.00391,.38528,.24805,.68615],grid:[6,6]},armRD1:{box:[824,864,1089,1119],uv:[.35742,.69264,.45378,.8474],grid:[3,5]},armRD2:{box:[1021,906,1163,1031],uv:[.18424,.87987,.23633,.95563],grid:[2,3]},handRD:{box:[1122,866,1210,951],uv:[.40299,.87987,.4349,.93182],grid:[1,1]},armLD1:{box:[407,896,627,1334],uv:[.25195,.38528,.33203,.65043],grid:[3,6]},armLD2:{box:[415,1236,515,1507],uv:[.23307,.69264,.26953,.85714],grid:[2,4]},headH:{box:[577,410,873,645],uv:[.54557,.69264,.65365,.8355],grid:[4,4]},torsoH:{box:[662,560,995,881],uv:[.82096,.38528,.94206,.58009],grid:[6,6]},skirtH:{box:[272,830,1081,1425],uv:[.26497,.00649,.5599,.36688],grid:[9,8]},armRH1:{box:[876,482,1095,745],uv:[.27344,.69264,.35352,.85173],grid:[3,5]},armRH2:{box:[960,427,1055,550],uv:[.24023,.87987,.27474,.95455],grid:[2,3]},handRH:{box:[953,380,1023,461],uv:[.46549,.87987,.49089,.92857],grid:[1,1]},armLH1:{box:[756,442,926,635],uv:[.84701,.69264,.90885,.80952],grid:[3,5]},armLH2:{box:[848,395,962,515],uv:[.27865,.87987,.32031,.95238],grid:[2,3]},handLH:{box:[892,348,978,417],uv:[.49479,.87987,.52604,.92208],grid:[1,1]},headI:{box:[597,328,847,557],uv:[.65755,.69264,.7487,.83117],grid:[4,4]},torsoI:{box:[591,505,964,849],uv:[.39453,.38528,.5306,.59416],grid:[6,6]},skirtI:{box:[297,801,1003,1415],uv:[.00391,.00649,.26107,.37879],grid:[9,8]},armRI1:{box:[846,606,1003,903],uv:[.17188,.69264,.22917,.87229],grid:[3,6]},armRI2:{box:[914,821,1016,957],uv:[.14323,.87987,.18034,.96212],grid:[2,3]},handRI:{box:[960,918,1033,1022],uv:[.3724,.87987,.39909,.94264],grid:[1,1]},armLI:{box:[575,616,725,1e3],uv:[.33594,.38528,.39062,.61797],grid:[2,5]}},bodies:{after:{tag:"A",hip:[868,890],neck:[790,672],armR:[925,705],armL:[735,770]},hit:{tag:"H",hip:[862,850],neck:[822,600],armR:[940,640],armL:[815,575]},idle:{tag:"I",hip:[778,818],neck:[782,528],armR:[892,650],armL:[660,660]},down:{tag:"D",kneel:!0,hip:[712,1078],neck:[828,842],armR:[880,930],armL:[590,960]}},arms:{up:{parts:["armRA1","armRA2","handRA"],held:58,at:[925,705],elbow:[1048,634],wrist:[1108,583],grip:[1130,572]},long:{parts:["armRI1","armRI2","handRI"],held:-52,at:[892,650],elbow:[952,858],wrist:[990,944],grip:[998,978]},over:{parts:["armRH1","armRH2","handRH"],held:159,at:[945,640],elbow:[1016,506],wrist:[992,438],grip:[988,412]},prop:{parts:["armRD1","armRD2","handRD"],held:-90,at:[885,935],elbow:[1062,984],wrist:[1146,928],grip:[1170,908]},low:{parts:["armLA1","armLA2","handLA"],held:0,at:[735,770],elbow:[618,922],wrist:[572,998],grip:[570,1030]},lift:{parts:["armLH1","armLH2","handLH"],held:159,at:[815,575],elbow:[888,474],wrist:[930,404],grip:[935,378]},hang:{parts:["armLD1","armLD2",null],held:0,at:[590,960],elbow:[478,1275],wrist:[455,1385],grip:[450,1440]},tuck:{parts:["armLI",null,null],held:0,at:[660,660],elbow:[620,900],wrist:[615,960],grip:[615,985]}},foot:{L:[558,1568],R:[985,1568],kneeL:[600,1380],kneeR:[1008,1380]}}});var jf=cn((K$,bx)=>{bx.exports="./a/jian-ORTI6VK7.jpg"});var ed=cn((B$,Fx)=>{Fx.exports={size:[740,130],grip:[68,62]}});var td=cn((X$,Ax)=>{Ax.exports="./a/glyph-7JL2ISNX.png"});var nd=cn((j$,kx)=>{kx.exports="./a/glyph-Q3XEFFDX.png"});var id=cn((eE,Nx)=>{Nx.exports="./a/glyph-SFEN44SM.png"});var Ud=cn((iE,Ox)=>{Ox.exports={w:2048,h:1640,g:{"\u80FD@150":[8,8,168,183],"\u5999@150":[182,8,168,183],"\u795E@150":[356,8,168,183],"\u9038@150":[530,8,168,183],"\u6B98@150":[704,8,168,183],"\u4E00@150":[878,8,168,183],"\u528D@150":[1052,8,168,183],"\u65B7@150":[1226,8,168,183],"\u96F2@150":[1400,8,168,183],"\u758A@150":[1574,8,168,183],"\u6D6A@150":[1748,8,168,183],"\u4E09@150":[8,197,168,183],"\u91CD@150":[182,197,168,183],"\u958B@150":[356,197,168,183],"\u5929@150":[530,197,168,183],"\u3007@110":[704,197,126,134],"\u4E00@110":[836,197,126,134],"\u4E8C@110":[968,197,126,134],"\u4E09@110":[1100,197,126,134],"\u56DB@110":[1232,197,126,134],"\u4E94@110":[1364,197,126,134],"\u516D@110":[1496,197,126,134],"\u4E03@110":[1628,197,126,134],"\u516B@110":[1760,197,126,134],"\u4E5D@110":[1892,197,126,134],"\u5341@110":[8,386,126,134],"\u767E@110":[140,386,126,134],"\u53E4@90":[272,386,105,109],"\u4F86@90":[383,386,105,109],"\u5F81@90":[494,386,105,109],"\u6230@90":[605,386,105,109],"\u5E7E@90":[716,386,105,109],"\u4EBA@90":[827,386,105,109],"\u56DE@90":[938,386,105,109],"\u51FA@90":[1049,386,105,109],"\u5E2B@90":[1160,386,105,109],"\u672A@90":[1271,386,105,109],"\u6377@90":[1382,386,105,109],"\u8EAB@90":[1493,386,105,109],"\u5148@90":[1604,386,105,109],"\u6B7B@90":[1715,386,105,109],"\u731B@90":[1826,386,105,109],"\u5FD7@90":[8,526,105,109],"\u56FA@90":[119,526,105,109],"\u5E38@90":[230,526,105,109],"\u5728@90":[341,526,105,109],"\u6372@90":[452,526,105,109],"\u571F@90":[563,526,105,109],"\u91CD@90":[674,526,105,109],"\u53EF@90":[785,526,105,109],"\u77E5@90":[896,526,105,109],"\u9189@90":[1007,526,105,109],"\u81E5@90":[1118,526,105,109],"\u6C99@90":[1229,526,105,109],"\u5834@90":[1340,526,105,109],"\u541B@90":[1451,526,105,109],"\u83AB@90":[1562,526,105,109],"\u7B11@90":[1673,526,105,109],"\u9577@90":[1784,526,105,109],"\u98A8@90":[1895,526,105,109],"\u7834@90":[8,641,105,109],"\u6D6A@90":[119,641,105,109],"\u6703@90":[230,641,105,109],"\u6709@90":[341,641,105,109],"\u6642@90":[452,641,105,109],"\u8F15@90":[563,641,105,109],"\u821F@90":[674,641,105,109],"\u5DF2@90":[785,641,105,109],"\u904E@90":[896,641,105,109],"\u842C@90":[1007,641,105,109],"\u5C71@90":[1118,641,105,109],"\u67F3@90":[1229,641,105,109],"\u6697@90":[1340,641,105,109],"\u82B1@90":[1451,641,105,109],"\u660E@90":[1562,641,105,109],"\u53C8@90":[1673,641,105,109],"\u4E00@90":[1784,641,105,109],"\u6751@90":[1895,641,105,109],"\u76F4@90":[8,756,105,109],"\u6302@90":[119,756,105,109],"\u96F2@90":[230,756,105,109],"\u5E06@90":[341,756,105,109],"\u6FDF@90":[452,756,105,109],"\u6EC4@90":[563,756,105,109],"\u6D77@90":[674,756,105,109],"\u6625@90":[785,756,105,109],"\u5F97@90":[896,756,105,109],"\u610F@90":[1007,756,105,109],"\u99AC@90":[1118,756,105,109],"\u8E44@90":[1229,756,105,109],"\u75BE@90":[1340,756,105,109],"\u88CF@90":[1451,756,105,109],"\u6311@90":[1562,756,105,109],"\u71C8@90":[1673,756,105,109],"\u770B@90":[1784,756,105,109],"\u528D@90":[1895,756,105,109],"\u4E8B@90":[8,871,105,109],"\u4E86@90":[119,871,105,109],"\u62C2@90":[230,871,105,109],"\u8863@90":[341,871,105,109],"\u53BB@90":[452,871,105,109],"\u9EC3@90":[563,871,105,109],"\u767E@90":[674,871,105,109],"\u7A7F@90":[785,871,105,109],"\u91D1@90":[896,871,105,109],"\u7532@90":[1007,871,105,109],"\u98AF@90":[1118,871,105,109],"\u6C93@90":[1229,871,105,109],"\u5982@90":[1340,871,105,109],"\u6D41@90":[1451,871,105,109],"\u661F@90":[1562,871,105,109],"\u6C23@90":[1673,871,105,109],"\u541E@90":[1784,871,105,109],"\u91CC@90":[1895,871,105,109],"\u864E@90":[8,986,105,109],"\u971C@90":[119,986,105,109],"\u5BD2@90":[230,986,105,109],"\u5341@90":[341,986,105,109],"\u56DB@90":[452,986,105,109],"\u5DDE@90":[563,986,105,109],"\u7576@90":[674,986,105,109],"\u51CC@90":[785,986,105,109],"\u7D76@90":[896,986,105,109],"\u9802@90":[1007,986,105,109],"\u89BD@90":[1118,986,105,109],"\u8846@90":[1229,986,105,109],"\u5C0F@90":[1340,986,105,109],"\u738B@36":[1451,986,49,43],"\u7FF0@36":[1506,986,49,43],"\u300A@36":[1561,986,49,43],"\u6DBC@36":[1616,986,49,43],"\u5DDE@36":[1671,986,49,43],"\u8A5E@36":[1726,986,49,43],"\u300B@36":[1781,986,49,43],"\u675C@36":[1836,986,49,43],"\u752B@36":[1891,986,49,43],"\u8700@36":[1946,986,49,43],"\u76F8@36":[8,1101,49,43],"\u9676@36":[63,1101,49,43],"\u6DF5@36":[118,1101,49,43],"\u660E@36":[173,1101,49,43],"\u8B80@36":[228,1101,49,43],"\u5C71@36":[283,1101,49,43],"\u6D77@36":[338,1101,49,43],"\u7D93@36":[393,1101,49,43],"\u7267@36":[448,1101,49,43],"\u984C@36":[503,1101,49,43],"\u70CF@36":[558,1101,49,43],"\u6C5F@36":[613,1101,49,43],"\u4EAD@36":[668,1101,49,43],"\u674E@36":[723,1101,49,43],"\u767D@36":[778,1101,49,43],"\u884C@36":[833,1101,49,43],"\u8DEF@36":[888,1101,49,43],"\u96E3@36":[943,1101,49,43],"\u65E9@36":[998,1101,49,43],"\u767C@36":[1053,1101,49,43],"\u5E1D@36":[1108,1101,49,43],"\u57CE@36":[1163,1101,49,43],"\u9678@36":[1218,1101,49,43],"\u6E38@36":[1273,1101,49,43],"\u904A@36":[1328,1101,49,43],"\u897F@36":[1383,1101,49,43],"\u6751@36":[1438,1101,49,43],"\u5B5F@36":[1493,1101,49,43],"\u90CA@36":[1548,1101,49,43],"\u767B@36":[1603,1101,49,43],"\u79D1@36":[1658,1101,49,43],"\u5F8C@36":[1713,1101,49,43],"\u8F9B@36":[1768,1101,49,43],"\u68C4@36":[1823,1101,49,43],"\u75BE@36":[1878,1101,49,43],"\u7834@36":[1933,1101,49,43],"\u9663@36":[1988,1101,49,43],"\u5B50@36":[8,1150,49,43],"\u4FE0@36":[63,1150,49,43],"\u5BA2@36":[118,1150,49,43],"\u660C@36":[173,1150,49,43],"\u9F61@36":[228,1150,49,43],"\u5F9E@36":[283,1150,49,43],"\u8ECD@36":[338,1150,49,43],"\u6C38@36":[393,1150,49,43],"\u9047@36":[448,1150,49,43],"\u6A02@36":[503,1150,49,43],"\u8CAB@36":[558,1150,49,43],"\u4F11@36":[613,1150,49,43],"\u737B@36":[668,1150,49,43],"\u9322@36":[723,1150,49,43],"\u5C1A@36":[778,1150,49,43],"\u7236@36":[833,1150,49,43],"\u671B@36":[888,1150,49,43],"\u5DBD@36":[943,1150,49,43],"\u5931\u65BC\u541E\u8C61@50":[998,1150,220,61],"\u5931\u65BC\u6372\u5C3E@50":[1224,1150,220,61],"\u5931\u65BC\u4F6F\u541E@50":[1450,1150,220,61],"\u5DF4@50":[1676,1150,64,61],"\u86C7@50":[1746,1150,64,61],"\u9752@50":[1816,1150,64,61],"\u9EC3@50":[1886,1150,64,61],"\u8D64@50":[1956,1150,64,61],"\u9ED1@50":[8,1217,64,61],"\u4E00@50":[78,1217,64,61],"\u8AAC@50":[148,1217,64,61],"\u8EAB@50":[218,1217,64,61],"\u9996@50":[288,1217,64,61],"\u6D77@50":[358,1217,64,61],"\u5185@50":[428,1217,64,61],"\u5357@50":[498,1217,64,61],"\u5883@50":[568,1217,64,61],"\u7280@50":[638,1217,64,61],"\u725B@50":[708,1217,64,61],"\u4E4B@50":[778,1217,64,61],"\u897F@50":[848,1217,64,61],"\u53E3@50":[918,1217,64,61],"\u541E@50":[988,1217,64,61],"\u8C61@50":[1058,1217,64,61],"\u4E09@50":[1128,1217,64,61],"\u5E74@50":[1198,1217,64,61],"\u624D@50":[1268,1217,64,61],"\u5410@50":[1338,1217,64,61],"\u51FA@50":[1408,1217,64,61],"\u9AA8@50":[1478,1217,64,61],"\u541B@50":[1548,1217,64,61],"\u5B50@50":[1618,1217,64,61],"\u670D@50":[1688,1217,64,61],"\u98DF@50":[1758,1217,64,61],"\u5FC3@50":[1828,1217,64,61],"\u8179@50":[1898,1217,64,61],"\u7121@50":[1968,1217,64,61],"\u75C5@50":[8,1284,64,61],"\u751F\u6B7B\u4E4B\u9593 \u53EA\u9694@50":[78,1284,345,61],"\u6B64\u6230 \u53EA\u7528@50":[429,1284,241,61],"\u8207\u5B83\u76F8\u6301@50":[676,1284,220,61],"\u96E2\u52DD \u53EA\u5DEE@50":[902,1284,241,61],"\u79D2@50":[1149,1284,64,61],"\u62DB@50":[1219,1284,64,61],"\u5169@50":[1289,1284,64,61],"0@50":[1359,1284,53,61],"1@50":[1418,1284,53,61],"2@50":[1477,1284,53,61],"3@50":[1536,1284,53,61],"4@50":[1595,1284,53,61],"5@50":[1654,1284,53,61],"6@50":[1713,1284,53,61],"7@50":[1772,1284,53,61],"8@50":[1831,1284,53,61],"9@50":[1890,1284,53,61],".@50":[1949,1284,33,61],"\u5C71\u6D77\u7D93\u5716\u9451@50":[8,1351,272,61],"\u9918\u4E00\u7532@50":[286,1351,168,61],"\u9918\u4E8C\u7532@50":[460,1351,168,61],"\u9918\u4E09\u7532@50":[634,1351,168,61],"\u9918\u56DB\u7532@50":[808,1351,168,61],"\u9918\u4E94\u7532@50":[982,1351,168,61],"\u9918\u516D\u7532@50":[1156,1351,168,61],"\u7532\u7834@50":[1330,1351,116,61],"\u80FD@50":[1452,1351,64,61],"\u5999@50":[1522,1351,64,61],"\u795E@50":[1592,1351,64,61],"\u9038@50":[1662,1351,64,61],"\u6B98@50":[1732,1351,64,61],"\u54C1@50":[1802,1351,64,61],"\u3007@50":[1872,1351,64,61],"\u4E8C@50":[1942,1351,64,61],"\u56DB@50":[8,1418,64,61],"\u4E94@50":[78,1418,64,61],"\u516D@50":[148,1418,64,61],"\u4E03@50":[218,1418,64,61],"\u516B@50":[288,1418,64,61],"\u4E5D@50":[358,1418,64,61],"\u5341@50":[428,1418,64,61],"\u767E@50":[498,1418,64,61],"\u5206@50":[568,1418,64,61],"\u518D\u5F97@50":[638,1418,116,61],"\u5165@50":[760,1418,64,61],"\u6EFF\u767E@50":[830,1418,116,61],"\u7121\u53EF\u5FA9\u52A0@50":[952,1418,220,61],"\u4E00\u62DB\u4E0D\u5931 \u4FBF\u5165\u9038\u54C1@50":[1178,1418,449,61],"\u518D\u4F86\u4E00\u5C40@50":[1633,1418,220,61],"\u4E0B\u4E00\u96BB@50":[1859,1418,168,61],"\u5716\u9451@50":[8,1485,116,61],"\u65B0\u5165\u5716\u9451@50":[130,1485,220,61],"\u5DF4\u86C7@50":[356,1485,116,61],"\u6D77\u5185\u5357\u7D93@50":[478,1485,220,61],"\u7D76@58":[704,1485,72,70],"\u96AA@58":[782,1485,72,70],"\u5E73@58":[860,1485,72,70],"\u5931@58":[938,1485,72,70],"\u672A\u6210@58":[1016,1485,132,70],"\u9EDE\u65E9\u4E86@58":[1154,1485,192,70],"\u9EDE\u9072\u4E86@58":[1352,1485,192,70],"\u9EDE\u504F@58":[1550,1485,132,70],"\u5283\u932F@56":[1688,1485,128,68],"\u592A\u6162@56":[1822,1485,128,68],"\u9EDE\u504F@56":[8,1561,128,68]}}});var sd=cn((UE,Cx)=>{Cx.exports={w:2048,h:1640,g:{"\u80FD@150":[8,8,168,183],"\u5999@150":[182,8,168,183],"\u795E@150":[356,8,168,183],"\u9038@150":[530,8,168,183],"\u6B98@150":[704,8,168,183],"\u4E00@150":[878,8,168,183],"\u528D@150":[1052,8,168,183],"\u65B7@150":[1226,8,168,183],"\u96F2@150":[1400,8,168,183],"\u758A@150":[1574,8,168,183],"\u6D6A@150":[1748,8,168,183],"\u4E09@150":[8,197,168,183],"\u91CD@150":[182,197,168,183],"\u958B@150":[356,197,168,183],"\u5929@150":[530,197,168,183],"\u3007@110":[704,197,126,134],"\u4E00@110":[836,197,126,134],"\u4E8C@110":[968,197,126,134],"\u4E09@110":[1100,197,126,134],"\u56DB@110":[1232,197,126,134],"\u4E94@110":[1364,197,126,134],"\u516D@110":[1496,197,126,134],"\u4E03@110":[1628,197,126,134],"\u516B@110":[1760,197,126,134],"\u4E5D@110":[1892,197,126,134],"\u5341@110":[8,386,126,134],"\u767E@110":[140,386,126,134],"\u53E4@90":[272,386,105,109],"\u4F86@90":[383,386,105,109],"\u5F81@90":[494,386,105,109],"\u6230@90":[605,386,105,109],"\u5E7E@90":[716,386,105,109],"\u4EBA@90":[827,386,105,109],"\u56DE@90":[938,386,105,109],"\u51FA@90":[1049,386,105,109],"\u5E2B@90":[1160,386,105,109],"\u672A@90":[1271,386,105,109],"\u6377@90":[1382,386,105,109],"\u8EAB@90":[1493,386,105,109],"\u5148@90":[1604,386,105,109],"\u6B7B@90":[1715,386,105,109],"\u731B@90":[1826,386,105,109],"\u5FD7@90":[8,526,105,109],"\u56FA@90":[119,526,105,109],"\u5E38@90":[230,526,105,109],"\u5728@90":[341,526,105,109],"\u6372@90":[452,526,105,109],"\u571F@90":[563,526,105,109],"\u91CD@90":[674,526,105,109],"\u53EF@90":[785,526,105,109],"\u77E5@90":[896,526,105,109],"\u9189@90":[1007,526,105,109],"\u81E5@90":[1118,526,105,109],"\u6C99@90":[1229,526,105,109],"\u5834@90":[1340,526,105,109],"\u541B@90":[1451,526,105,109],"\u83AB@90":[1562,526,105,109],"\u7B11@90":[1673,526,105,109],"\u9577@90":[1784,526,105,109],"\u98A8@90":[1895,526,105,109],"\u7834@90":[8,641,105,109],"\u6D6A@90":[119,641,105,109],"\u6703@90":[230,641,105,109],"\u6709@90":[341,641,105,109],"\u6642@90":[452,641,105,109],"\u8F15@90":[563,641,105,109],"\u821F@90":[674,641,105,109],"\u5DF2@90":[785,641,105,109],"\u904E@90":[896,641,105,109],"\u842C@90":[1007,641,105,109],"\u5C71@90":[1118,641,105,109],"\u67F3@90":[1229,641,105,109],"\u6697@90":[1340,641,105,109],"\u82B1@90":[1451,641,105,109],"\u660E@90":[1562,641,105,109],"\u53C8@90":[1673,641,105,109],"\u4E00@90":[1784,641,105,109],"\u6751@90":[1895,641,105,109],"\u76F4@90":[8,756,105,109],"\u6302@90":[119,756,105,109],"\u96F2@90":[230,756,105,109],"\u5E06@90":[341,756,105,109],"\u6FDF@90":[452,756,105,109],"\u6EC4@90":[563,756,105,109],"\u6D77@90":[674,756,105,109],"\u6625@90":[785,756,105,109],"\u5F97@90":[896,756,105,109],"\u610F@90":[1007,756,105,109],"\u99AC@90":[1118,756,105,109],"\u8E44@90":[1229,756,105,109],"\u75BE@90":[1340,756,105,109],"\u88CF@90":[1451,756,105,109],"\u6311@90":[1562,756,105,109],"\u71C8@90":[1673,756,105,109],"\u770B@90":[1784,756,105,109],"\u528D@90":[1895,756,105,109],"\u4E8B@90":[8,871,105,109],"\u4E86@90":[119,871,105,109],"\u62C2@90":[230,871,105,109],"\u8863@90":[341,871,105,109],"\u53BB@90":[452,871,105,109],"\u9EC3@90":[563,871,105,109],"\u767E@90":[674,871,105,109],"\u7A7F@90":[785,871,105,109],"\u91D1@90":[896,871,105,109],"\u7532@90":[1007,871,105,109],"\u98AF@90":[1118,871,105,109],"\u6C93@90":[1229,871,105,109],"\u5982@90":[1340,871,105,109],"\u6D41@90":[1451,871,105,109],"\u661F@90":[1562,871,105,109],"\u6C23@90":[1673,871,105,109],"\u541E@90":[1784,871,105,109],"\u91CC@90":[1895,871,105,109],"\u864E@90":[8,986,105,109],"\u971C@90":[119,986,105,109],"\u5BD2@90":[230,986,105,109],"\u5341@90":[341,986,105,109],"\u56DB@90":[452,986,105,109],"\u5DDE@90":[563,986,105,109],"\u7576@90":[674,986,105,109],"\u51CC@90":[785,986,105,109],"\u7D76@90":[896,986,105,109],"\u9802@90":[1007,986,105,109],"\u89BD@90":[1118,986,105,109],"\u8846@90":[1229,986,105,109],"\u5C0F@90":[1340,986,105,109],"\u738B@36":[1451,986,49,43],"\u7FF0@36":[1506,986,49,43],"\u300A@36":[1561,986,49,43],"\u6DBC@36":[1616,986,49,43],"\u5DDE@36":[1671,986,49,43],"\u8A5E@36":[1726,986,49,43],"\u300B@36":[1781,986,49,43],"\u675C@36":[1836,986,49,43],"\u752B@36":[1891,986,49,43],"\u8700@36":[1946,986,49,43],"\u76F8@36":[8,1101,49,43],"\u9676@36":[63,1101,49,43],"\u6DF5@36":[118,1101,49,43],"\u660E@36":[173,1101,49,43],"\u8B80@36":[228,1101,49,43],"\u5C71@36":[283,1101,49,43],"\u6D77@36":[338,1101,49,43],"\u7D93@36":[393,1101,49,43],"\u7267@36":[448,1101,49,43],"\u984C@36":[503,1101,49,43],"\u70CF@36":[558,1101,49,43],"\u6C5F@36":[613,1101,49,43],"\u4EAD@36":[668,1101,49,43],"\u674E@36":[723,1101,49,43],"\u767D@36":[778,1101,49,43],"\u884C@36":[833,1101,49,43],"\u8DEF@36":[888,1101,49,43],"\u96E3@36":[943,1101,49,43],"\u65E9@36":[998,1101,49,43],"\u767C@36":[1053,1101,49,43],"\u5E1D@36":[1108,1101,49,43],"\u57CE@36":[1163,1101,49,43],"\u9678@36":[1218,1101,49,43],"\u6E38@36":[1273,1101,49,43],"\u904A@36":[1328,1101,49,43],"\u897F@36":[1383,1101,49,43],"\u6751@36":[1438,1101,49,43],"\u5B5F@36":[1493,1101,49,43],"\u90CA@36":[1548,1101,49,43],"\u767B@36":[1603,1101,49,43],"\u79D1@36":[1658,1101,49,43],"\u5F8C@36":[1713,1101,49,43],"\u8F9B@36":[1768,1101,49,43],"\u68C4@36":[1823,1101,49,43],"\u75BE@36":[1878,1101,49,43],"\u7834@36":[1933,1101,49,43],"\u9663@36":[1988,1101,49,43],"\u5B50@36":[8,1150,49,43],"\u4FE0@36":[63,1150,49,43],"\u5BA2@36":[118,1150,49,43],"\u660C@36":[173,1150,49,43],"\u9F61@36":[228,1150,49,43],"\u5F9E@36":[283,1150,49,43],"\u8ECD@36":[338,1150,49,43],"\u6C38@36":[393,1150,49,43],"\u9047@36":[448,1150,49,43],"\u6A02@36":[503,1150,49,43],"\u8CAB@36":[558,1150,49,43],"\u4F11@36":[613,1150,49,43],"\u737B@36":[668,1150,49,43],"\u9322@36":[723,1150,49,43],"\u5C1A@36":[778,1150,49,43],"\u7236@36":[833,1150,49,43],"\u671B@36":[888,1150,49,43],"\u5DBD@36":[943,1150,49,43],"\u5931\u65BC\u6372\u96F2@50":[998,1150,220,61],"\u5931\u65BC\u4FEF\u885D@50":[1224,1150,220,61],"\u5931\u65BC\u65F1\u96F7@50":[1450,1150,220,61],"\u61C9@50":[1676,1150,64,61],"\u9F8D@50":[1746,1150,64,61],"\u8EAB@50":[1816,1150,64,61],"\u6709@50":[1886,1150,64,61],"\u7FFC@50":[1956,1150,64,61],"\u898B@50":[8,1217,64,61],"\u90ED@50":[78,1217,64,61],"\u749E@50":[148,1217,64,61],"\u6CE8@50":[218,1217,64,61],"\u5927@50":[288,1217,64,61],"\u8352@50":[358,1217,64,61],"\u6771@50":[428,1217,64,61],"\u5317@50":[498,1217,64,61],"\u5F8C@50":[568,1217,64,61],"\u53BB@50":[638,1217,64,61],"\u5357@50":[708,1217,64,61],"\u65B9@50":[778,1217,64,61],"\u84C4@50":[848,1217,64,61],"\u6C34@50":[918,1217,64,61],"\u884C@50":[988,1217,64,61],"\u96E8@50":[1058,1217,64,61],"\u6240@50":[1128,1217,64,61],"\u5230@50":[1198,1217,64,61],"\u4E4B@50":[1268,1217,64,61],"\u8655@50":[1338,1217,64,61],"\u591A@50":[1408,1217,64,61],"\u52A9@50":[1478,1217,64,61],"\u9EC3@50":[1548,1217,64,61],"\u5E1D@50":[1618,1217,64,61],"\u6BBA@50":[1688,1217,64,61],"\u86A9@50":[1758,1217,64,61],"\u5C24@50":[1828,1217,64,61],"\u53C8@50":[1898,1217,64,61],"\u5938@50":[1968,1217,64,61],"\u7236@50":[8,1284,64,61],"\u751F\u6B7B\u4E4B\u9593 \u53EA\u9694@50":[78,1284,345,61],"\u6B64\u6230 \u53EA\u7528@50":[429,1284,241,61],"\u8207\u5B83\u76F8\u6301@50":[676,1284,220,61],"\u96E2\u52DD \u53EA\u5DEE@50":[902,1284,241,61],"\u79D2@50":[1149,1284,64,61],"\u62DB@50":[1219,1284,64,61],"\u5169@50":[1289,1284,64,61],"0@50":[1359,1284,53,61],"1@50":[1418,1284,53,61],"2@50":[1477,1284,53,61],"3@50":[1536,1284,53,61],"4@50":[1595,1284,53,61],"5@50":[1654,1284,53,61],"6@50":[1713,1284,53,61],"7@50":[1772,1284,53,61],"8@50":[1831,1284,53,61],"9@50":[1890,1284,53,61],".@50":[1949,1284,33,61],"\u5C71\u6D77\u7D93\u5716\u9451@50":[8,1351,272,61],"\u9918\u4E00\u7532@50":[286,1351,168,61],"\u9918\u4E8C\u7532@50":[460,1351,168,61],"\u9918\u4E09\u7532@50":[634,1351,168,61],"\u9918\u56DB\u7532@50":[808,1351,168,61],"\u9918\u4E94\u7532@50":[982,1351,168,61],"\u7532\u7834@50":[1156,1351,116,61],"\u80FD@50":[1278,1351,64,61],"\u5999@50":[1348,1351,64,61],"\u795E@50":[1418,1351,64,61],"\u9038@50":[1488,1351,64,61],"\u6B98@50":[1558,1351,64,61],"\u54C1@50":[1628,1351,64,61],"\u3007@50":[1698,1351,64,61],"\u4E00@50":[1768,1351,64,61],"\u4E8C@50":[1838,1351,64,61],"\u4E09@50":[1908,1351,64,61],"\u56DB@50":[8,1418,64,61],"\u4E94@50":[78,1418,64,61],"\u516D@50":[148,1418,64,61],"\u4E03@50":[218,1418,64,61],"\u516B@50":[288,1418,64,61],"\u4E5D@50":[358,1418,64,61],"\u5341@50":[428,1418,64,61],"\u767E@50":[498,1418,64,61],"\u5206@50":[568,1418,64,61],"\u518D\u5F97@50":[638,1418,116,61],"\u5165@50":[760,1418,64,61],"\u6EFF\u767E@50":[830,1418,116,61],"\u7121\u53EF\u5FA9\u52A0@50":[952,1418,220,61],"\u4E00\u62DB\u4E0D\u5931 \u4FBF\u5165\u9038\u54C1@50":[1178,1418,449,61],"\u518D\u4F86\u4E00\u5C40@50":[1633,1418,220,61],"\u4E0B\u4E00\u96BB@50":[1859,1418,168,61],"\u5716\u9451@50":[8,1485,116,61],"\u65B0\u5165\u5716\u9451@50":[130,1485,220,61],"\u61C9\u9F8D@50":[356,1485,116,61],"\u5927\u8352\u6771\u7D93@50":[478,1485,220,61],"\u7D76@58":[704,1485,72,70],"\u96AA@58":[782,1485,72,70],"\u5E73@58":[860,1485,72,70],"\u5931@58":[938,1485,72,70],"\u672A\u6210@58":[1016,1485,132,70],"\u9EDE\u65E9\u4E86@58":[1154,1485,192,70],"\u9EDE\u9072\u4E86@58":[1352,1485,192,70],"\u9EDE\u504F@58":[1550,1485,132,70],"\u5283\u932F@56":[1688,1485,128,68],"\u592A\u6162@56":[1822,1485,128,68],"\u9EDE\u504F@56":[8,1561,128,68]}}});var rd=cn((sE,Lx)=>{Lx.exports={w:2048,h:2240,g:{"\u80FD@150":[8,8,168,183],"\u5999@150":[182,8,168,183],"\u795E@150":[356,8,168,183],"\u9038@150":[530,8,168,183],"\u6B98@150":[704,8,168,183],"\u4E00@150":[878,8,168,183],"\u528D@150":[1052,8,168,183],"\u65B7@150":[1226,8,168,183],"\u96F2@150":[1400,8,168,183],"\u758A@150":[1574,8,168,183],"\u6D6A@150":[1748,8,168,183],"\u4E09@150":[8,197,168,183],"\u91CD@150":[182,197,168,183],"\u958B@150":[356,197,168,183],"\u5929@150":[530,197,168,183],"\u7791@150":[704,197,168,183],"\u76EE@150":[878,197,168,183],"\u3007@110":[1052,197,126,134],"\u4E00@110":[1184,197,126,134],"\u4E8C@110":[1316,197,126,134],"\u4E09@110":[1448,197,126,134],"\u56DB@110":[1580,197,126,134],"\u4E94@110":[1712,197,126,134],"\u516D@110":[1844,197,126,134],"\u4E03@110":[8,386,126,134],"\u516B@110":[140,386,126,134],"\u4E5D@110":[272,386,126,134],"\u5341@110":[404,386,126,134],"\u767E@110":[536,386,126,134],"\u773C@90":[668,386,105,109],"\u4F5C@90":[779,386,105,109],"\u660F@90":[890,386,105,109],"\u660E@90":[1001,386,105,109],"\u9748@90":[1112,386,105,109],"\u602A@90":[1223,386,105,109],"\u4EBA@90":[1334,386,105,109],"\u83AB@90":[1445,386,105,109],"\u6E2C@90":[1556,386,105,109],"\u65E5@90":[1667,386,105,109],"\u5B89@90":[1778,386,105,109],"\u4E0D@90":[1889,386,105,109],"\u5230@90":[8,526,105,109],"\u71ED@90":[119,526,105,109],"\u9F8D@90":[230,526,105,109],"\u4F55@90":[341,526,105,109],"\u7167@90":[452,526,105,109],"\u9C57@90":[563,526,105,109],"\u7532@90":[674,526,105,109],"\u5F35@90":[785,526,105,109],"\u78E8@90":[896,526,105,109],"\u7259@90":[1007,526,105,109],"\u792A@90":[1118,526,105,109],"\u722A@90":[1229,526,105,109],"\u8D77@90":[1340,526,105,109],"\u5716@90":[1451,526,105,109],"\u5357@90":[1562,526,105,109],"\u5149@90":[1673,526,105,109],"\u66DC@90":[1784,526,105,109],"\u7336@90":[1895,526,105,109],"\u65E6@90":[8,641,105,109],"\u958B@90":[119,641,105,109],"\u7A69@90":[230,641,105,109],"\u81E5@90":[341,641,105,109],"\u6991@90":[452,641,105,109],"\u6851@90":[563,641,105,109],"\u6D32@90":[674,641,105,109],"\u53E4@90":[785,641,105,109],"\u4F86@90":[896,641,105,109],"\u5F81@90":[1007,641,105,109],"\u6230@90":[1118,641,105,109],"\u5E7E@90":[1229,641,105,109],"\u56DE@90":[1340,641,105,109],"\u51FA@90":[1451,641,105,109],"\u5E2B@90":[1562,641,105,109],"\u672A@90":[1673,641,105,109],"\u6377@90":[1784,641,105,109],"\u8EAB@90":[1895,641,105,109],"\u5148@90":[8,756,105,109],"\u6B7B@90":[119,756,105,109],"\u731B@90":[230,756,105,109],"\u5FD7@90":[341,756,105,109],"\u56FA@90":[452,756,105,109],"\u5E38@90":[563,756,105,109],"\u5728@90":[674,756,105,109],"\u6372@90":[785,756,105,109],"\u571F@90":[896,756,105,109],"\u91CD@90":[1007,756,105,109],"\u53EF@90":[1118,756,105,109],"\u77E5@90":[1229,756,105,109],"\u9189@90":[1340,756,105,109],"\u6C99@90":[1451,756,105,109],"\u5834@90":[1562,756,105,109],"\u541B@90":[1673,756,105,109],"\u7B11@90":[1784,756,105,109],"\u9577@90":[1895,756,105,109],"\u98A8@90":[8,871,105,109],"\u7834@90":[119,871,105,109],"\u6D6A@90":[230,871,105,109],"\u6703@90":[341,871,105,109],"\u6709@90":[452,871,105,109],"\u6642@90":[563,871,105,109],"\u80AF@90":[674,871,105,109],"\u5FD9@90":[785,871,105,109],"\u5BE1@90":[896,871,105,109],"\u8272@90":[1007,871,105,109],"\u68F2@90":[1118,871,105,109],"\u5BD2@90":[1229,871,105,109],"\u9580@90":[1340,871,105,109],"\u4E2D@90":[1451,871,105,109],"\u5929@90":[1562,871,105,109],"\u9032@90":[1673,871,105,109],"\u7121@90":[1784,871,105,109],"\u529B@90":[1895,871,105,109],"\u4F46@90":[8,986,105,109],"\u6068@90":[119,986,105,109],"\u96E3@90":[230,986,105,109],"\u591C@90":[341,986,105,109],"\u570D@90":[452,986,105,109],"\u8457@90":[563,986,105,109],"\u4E00@90":[674,986,105,109],"\u689D@90":[785,986,105,109],"\u4F4E@90":[896,986,105,109],"\u9996@90":[1007,986,105,109],"\u7109@90":[1118,986,105,109],"\u80FD@90":[1229,986,105,109],"\u70BA@90":[1340,986,105,109],"\u5782@90":[1451,986,105,109],"\u982D@90":[1562,986,105,109],"\u706B@90":[1673,986,105,109],"\u9F20@90":[1784,986,105,109],"\u6F5B@90":[1895,986,105,109],"\u929C@90":[8,1101,105,109],"\u6D77@90":[119,1101,105,109],"\u98C4@90":[230,1101,105,109],"\u7591@90":[341,1101,105,109],"\u662F@90":[452,1101,105,109],"\u7136@90":[563,1101,105,109],"\u721B@90":[674,1101,105,109],"\u516E@90":[785,1101,105,109],"\u82E5@90":[896,1101,105,109],"\u4EE5@90":[1007,1101,105,109],"\u7269@90":[1118,1101,105,109],"\u543E@90":[1229,1101,105,109],"\u5C07@90":[1340,1101,105,109],"\u65AC@90":[1451,1101,105,109],"\u8DB3@90":[1562,1101,105,109],"\u54C9@90":[1673,1101,105,109],"\u5954@90":[1784,1101,105,109],"\u8862@90":[1895,1101,105,109],"\u6EC5@90":[8,1216,105,109],"\u7130@90":[119,1216,105,109],"\u65BC@90":[230,1216,105,109],"\u937E@90":[341,1216,105,109],"\u5C71@90":[452,1216,105,109],"\u4E4B@90":[563,1216,105,109],"\u4E0A@90":[674,1216,105,109],"\u97DC@90":[785,1216,105,109],"\u666F@90":[896,1216,105,109],"\u6B61@90":[1007,1216,105,109],"\u8072@90":[1118,1216,105,109],"\u88CF@90":[1229,1216,105,109],"\u8000@90":[1340,1216,105,109],"\u56BC@90":[1451,1216,105,109],"\u8089@90":[1562,1216,105,109],"\u901F@90":[1673,1216,105,109],"\u4EE4@90":[1784,1216,105,109],"\u57F7@90":[1895,1216,105,109],"\u70AC@90":[8,1331,105,109],"\u8AB0@90":[119,1331,105,109],"\u508D@90":[230,1331,105,109],"\u99D5@90":[341,1331,105,109],"\u61F8@90":[452,1331,105,109],"\u5169@90":[563,1331,105,109],"\u76EE@90":[674,1331,105,109],"\u4EE3@90":[785,1331,105,109],"\u4F7F@90":[896,1331,105,109],"\u8F1D@90":[1007,1331,105,109],"\u6F84@90":[1118,1331,105,109],"\u8F2A@90":[1229,1331,105,109],"\u842C@90":[1340,1331,105,109],"\u570B@90":[1451,1331,105,109],"\u90ED@36":[1562,1331,49,43],"\u749E@36":[1617,1331,49,43],"\u300A@36":[1672,1331,49,43],"\u71ED@36":[1727,1331,49,43],"\u9F8D@36":[1782,1331,49,43],"\u8B9A@36":[1837,1331,49,43],"\u300B@36":[1892,1331,49,43],"\u8607@36":[1947,1331,49,43],"\u6E19@36":[8,1446,49,43],"\u8B8A@36":[63,1446,49,43],"\u5F8B@36":[118,1446,49,43],"\u5C48@36":[173,1446,49,43],"\u539F@36":[228,1446,49,43],"\u5929@36":[283,1446,49,43],"\u554F@36":[338,1446,49,43],"\u6BB5@36":[393,1446,49,43],"\u6210@36":[448,1446,49,43],"\u5F0F@36":[503,1446,49,43],"\u89C0@36":[558,1446,49,43],"\u5C71@36":[613,1446,49,43],"\u71C8@36":[668,1446,49,43],"\u5F35@36":[723,1446,49,43],"\u61B2@36":[778,1446,49,43],"\u884C@36":[833,1446,49,43],"\u674E@36":[888,1446,49,43],"\u767D@36":[943,1446,49,43],"\u5317@36":[998,1446,49,43],"\u98A8@36":[1053,1446,49,43],"\u937E@36":[1108,1446,49,43],"\u5927@36":[1163,1446,49,43],"\u6E90@36":[1218,1446,49,43],"\u4E2D@36":[1273,1446,49,43],"\u79CB@36":[1328,1446,49,43],"\u73A9@36":[1383,1446,49,43],"\u6708@36":[1438,1446,49,43],"\u61B6@36":[1493,1446,49,43],"\u820A@36":[1548,1446,49,43],"\u6E38@36":[1603,1446,49,43],"\u738B@36":[1658,1446,49,43],"\u7FF0@36":[1713,1446,49,43],"\u6DBC@36":[1768,1446,49,43],"\u5DDE@36":[1823,1446,49,43],"\u8A5E@36":[1878,1446,49,43],"\u675C@36":[1933,1446,49,43],"\u752B@36":[1988,1446,49,43],"\u8700@36":[8,1495,49,43],"\u76F8@36":[63,1495,49,43],"\u9676@36":[118,1495,49,43],"\u6DF5@36":[173,1495,49,43],"\u660E@36":[228,1495,49,43],"\u8B80@36":[283,1495,49,43],"\u6D77@36":[338,1495,49,43],"\u7D93@36":[393,1495,49,43],"\u7267@36":[448,1495,49,43],"\u984C@36":[503,1495,49,43],"\u70CF@36":[558,1495,49,43],"\u6C5F@36":[613,1495,49,43],"\u4EAD@36":[668,1495,49,43],"\u8DEF@36":[723,1495,49,43],"\u96E3@36":[778,1495,49,43],"\u9673@36":[833,1495,49,43],"\u8207@36":[888,1495,49,43],"\u7FA9@36":[943,1495,49,43],"\u590F@36":[998,1495,49,43],"\u65E5@36":[1053,1495,49,43],"\u9867@36":[1108,1495,49,43],"\u6CC1@36":[1163,1495,49,43],"\u6211@36":[1218,1495,49,43],"\u81EA@36":[1273,1495,49,43],"\u6771@36":[1328,1495,49,43],"\u5B89@36":[1383,1495,49,43],"\u77F3@36":[1438,1495,49,43],"\u6B21@36":[1493,1495,49,43],"\u97FB@36":[1548,1495,49,43],"\u4FE1@36":[1603,1495,49,43],"\u90FD@36":[1658,1495,49,43],"\u516C@36":[1713,1495,49,43],"\u6FEC@36":[1768,1495,49,43],"\u521D@36":[1823,1495,49,43],"\u805E@36":[1878,1495,49,43],"\u9419@36":[1933,1495,49,43],"\u8239@36":[1988,1495,49,43],"\u9F13@36":[8,1544,49,43],"\u5439@36":[63,1544,49,43],"\u6B4C@36":[118,1544,49,43],"\u5B54@36":[173,1544,49,43],"\u5C1A@36":[228,1544,49,43],"\u4EFB@36":[283,1544,49,43],"\u6843@36":[338,1544,49,43],"\u82B1@36":[393,1544,49,43],"\u6247@36":[448,1544,49,43],"\u5B6B@36":[503,1544,49,43],"\u5143@36":[558,1544,49,43],"\u8861@36":[613,1544,49,43],"\u5165@36":[668,1544,49,43],"\u694A@36":[723,1544,49,43],"\u5B97@36":[778,1544,49,43],"\u6FC2@36":[833,1544,49,43],"\u96EA@36":[888,1544,49,43],"\u6731@36":[943,1544,49,43],"\u5F5D@36":[998,1544,49,43],"\u5C0A@36":[1053,1544,49,43],"\u5922@36":[1108,1544,49,43],"\u53F0@36":[1163,1544,49,43],"\u5B5F@36":[1218,1544,49,43],"\u6D69@36":[1273,1544,49,43],"\u7136@36":[1328,1544,49,43],"\u540C@36":[1383,1544,49,43],"\u5C07@36":[1438,1544,49,43],"\u858A@36":[1493,1544,49,43],"\u9580@36":[1548,1544,49,43],"\u8B1D@36":[1603,1544,49,43],"\u60E0@36":[1658,1544,49,43],"\u9023@36":[1713,1544,49,43],"\u8CE6@36":[1768,1544,49,43],"\u9D6C@36":[1823,1544,49,43],"\u8CC0@36":[1878,1544,49,43],"\u82E6@36":[1933,1544,49,43],"\u665D@36":[1988,1544,49,43],"\u77ED@36":[8,1593,49,43],"\u9022@36":[63,1593,49,43],"\u591C@36":[118,1593,49,43],"\u5606@36":[173,1593,49,43],"\u795D@36":[228,1593,49,43],"\u5141@36":[283,1593,49,43],"\u6C88@36":[338,1593,49,43],"\u61A4@36":[393,1593,49,43],"\u5B50@36":[448,1593,49,43],"\u537F@36":[503,1593,49,43],"\u8208@36":[558,1593,49,43],"\u5510@36":[613,1593,49,43],"\u5BFA@36":[668,1593,49,43],"\u8056@36":[723,1593,49,43],"\u5BB9@36":[778,1593,49,43],"\u745E@36":[833,1593,49,43],"\u5149@36":[888,1593,49,43],"\u52C3@36":[943,1593,49,43],"\u6DE8@36":[998,1593,49,43],"\u6167@36":[1053,1593,49,43],"\u7891@36":[1108,1593,49,43],"\u8D99@36":[1163,1593,49,43],"\u4F76@36":[1218,1593,49,43],"\u6EFF@36":[1273,1593,49,43],"\u5EAD@36":[1328,1593,49,43],"\u82B3@36":[1383,1593,49,43],"\u601D@36":[1438,1593,49,43],"\u7384@36":[1493,1593,49,43],"\u8B5A@36":[1548,1593,49,43],"\u7528@36":[1603,1593,49,43],"\u4E4B@36":[1658,1593,49,43],"\u611F@36":[1713,1593,49,43],"\u61F7@36":[1768,1593,49,43],"\u5448@36":[1823,1593,49,43],"\u6240@36":[1878,1593,49,43],"\u77E5@36":[1933,1593,49,43],"\u5F90@36":[1988,1593,49,43],"\u5BF6@36":[8,1642,49,43],"\u5584@36":[63,1642,49,43],"\u916C@36":[118,1642,49,43],"\u6E6F@36":[173,1642,49,43],"\u5100@36":[228,1642,49,43],"\u90E8@36":[283,1642,49,43],"\u9B4F@36":[338,1642,49,43],"\u5B5D@36":[393,1642,49,43],"\u6587@36":[448,1642,49,43],"\u5E1D@36":[503,1642,49,43],"\u5F14@36":[558,1642,49,43],"\u6BB7@36":[613,1642,49,43],"\u6BD4@36":[668,1642,49,43],"\u5E72@36":[723,1642,49,43],"\u8996@36":[778,1642,49,43],"\u70BA@36":[833,1642,49,43],"\u7791@36":[888,1642,49,43],"\u5916@36":[943,1642,49,43],"\u51AC@36":[998,1642,49,43],"\u547C@36":[1053,1642,49,43],"\u4E0D@36":[1108,1642,49,43],"\u606F@36":[1163,1642,49,43],"\u8EAB@36":[1218,1642,49,43],"\u9577@36":[1273,1642,49,43],"\u5343@36":[1328,1642,49,43],"\u91CC@36":[1383,1642,49,43],"\u4EBA@36":[1438,1642,49,43],"\u9762@36":[1493,1642,49,43],"\u86C7@36":[1548,1642,49,43],"\u795E@36":[1603,1642,49,43],"\u540D@36":[1658,1642,49,43],"\u66F0@36":[1713,1642,49,43],"\u9670@36":[1768,1642,49,43],"\u76F4@36":[1823,1642,49,43],"\u76EE@36":[1878,1642,49,43],"\u5F9E@36":[1933,1642,49,43],"\u4E5F@36":[1988,1642,49,43],"\u6CE8@36":[8,1691,49,43],"\u8352@36":[63,1691,49,43],"\u98DF@36":[118,1691,49,43],"\u5BE2@36":[173,1691,49,43],"\u96E8@36":[228,1691,49,43],"\u662F@36":[283,1691,49,43],"\u8B01@36":[338,1691,49,43],"\u4E5D@36":[393,1691,49,43],"\u8B02@36":[448,1691,49,43],"\u853D@36":[503,1691,49,43],"\u65BC@36":[558,1691,49,43],"\u59D4@36":[613,1691,49,43],"\u7FBD@36":[668,1691,49,43],"\u898B@36":[723,1691,49,43],"\u6DEE@36":[778,1691,49,43],"\u5357@36":[833,1691,49,43],"\u5176@36":[888,1691,49,43],"\u800C@36":[943,1691,49,43],"\u7121@36":[998,1691,49,43],"\u8DB3@36":[1053,1691,49,43],"\u5373@36":[1108,1691,49,43],"\u7678@36":[1163,1691,49,43],"\u5DF3@36":[1218,1691,49,43],"\u5B58@36":[1273,1691,49,43],"\u7A3F@36":[1328,1691,49,43],"\u4E00@36":[1383,1691,49,43],"\u5BB6@36":[1438,1691,49,43],"\u8A00@36":[1493,1691,49,43],"\u83EF@36":[1548,1691,49,43],"\u548C@36":[1603,1691,49,43],"\u6975@36":[1658,1691,49,43],"\u5931\u65BC\u64B2\u54AC@50":[1713,1691,220,61],"\u5931\u65BC\u6383\u5C3E@50":[8,1758,220,61],"\u5931\u65BC\u4F7F\u8A50@50":[234,1758,220,61],"\u71ED@50":[460,1758,64,61],"\u9F8D@50":[530,1758,64,61],"\u958B@50":[600,1758,64,61],"\u773C@50":[670,1758,64,61],"\u662F@50":[740,1758,64,61],"\u767D@50":[810,1758,64,61],"\u5929@50":[880,1758,64,61],"\u9589@50":[950,1758,64,61],"\u9ED1@50":[1020,1758,64,61],"\u591C@50":[1090,1758,64,61],"\u5439@50":[1160,1758,64,61],"\u6C23@50":[1230,1758,64,61],"\u51AC@50":[1300,1758,64,61],"\u547C@50":[1370,1758,64,61],"\u590F@50":[1440,1758,64,61],"\u5F9E@50":[1510,1758,64,61],"\u4E0D@50":[1580,1758,64,61],"\u5598@50":[1650,1758,64,61],"\u4E00@50":[1720,1758,64,61],"\u5C31@50":[1790,1758,64,61],"\u8D77@50":[1860,1758,64,61],"\u98A8@50":[1930,1758,64,61],"\u4EBA@50":[8,1825,64,61],"\u81C9@50":[78,1825,64,61],"\u86C7@50":[148,1825,64,61],"\u8EAB@50":[218,1825,64,61],"\u9577@50":[288,1825,64,61],"\u5343@50":[358,1825,64,61],"\u91CC@50":[428,1825,64,61],"\u53C8@50":[498,1825,64,61],"\u53EB@50":[568,1825,64,61],"\u9670@50":[638,1825,64,61],"\u937E@50":[708,1825,64,61],"\u5C71@50":[778,1825,64,61],"\u7684@50":[848,1825,64,61],"\u795E@50":[918,1825,64,61],"\u5169@50":[988,1825,64,61],"\u96BB@50":[1058,1825,64,61],"\u775B@50":[1128,1825,64,61],"\u8C4E@50":[1198,1825,64,61],"\u8457@50":[1268,1825,64,61],"\u80FD@50":[1338,1825,64,61],"\u628A@50":[1408,1825,64,61],"\u96E8@50":[1478,1825,64,61],"\u4F86@50":[1548,1825,64,61],"\u7167@50":[1618,1825,64,61],"\u4EAE@50":[1688,1825,64,61],"\u4E5D@50":[1758,1825,64,61],"\u91CD@50":[1828,1825,64,61],"\u5E7D@50":[1898,1825,64,61],"\u6697@50":[1968,1825,64,61],"\u56E0@50":[8,1892,64,61],"\u6B64@50":[78,1892,64,61],"\u5F97@50":[148,1892,64,61],"\u540D@50":[218,1892,64,61],"\u4F4F@50":[288,1892,64,61],"\u5730@50":[358,1892,64,61],"\u65B9@50":[428,1892,64,61],"\u592A@50":[498,1892,64,61],"\u967D@50":[568,1892,64,61],"\u5230@50":[638,1892,64,61],"\u96D6@50":[708,1892,64,61],"\u7136@50":[778,1892,64,61],"\u537B@50":[848,1892,64,61],"\u6C92@50":[918,1892,64,61],"\u6709@50":[988,1892,64,61],"\u811A@50":[1058,1892,64,61],"\u6E05@50":[1128,1892,64,61],"\u4EE3@50":[1198,1892,64,61],"\u5B78@50":[1268,1892,64,61],"\u8005@50":[1338,1892,64,61],"\u8AAC@50":[1408,1892,64,61],"\u73FE@50":[1478,1892,64,61],"\u6975@50":[1548,1892,64,61],"\u5149@50":[1618,1892,64,61],"\u751F\u6B7B\u4E4B\u9593 \u53EA\u9694@50":[1688,1892,345,61],"\u6B64\u6230 \u53EA\u7528@50":[8,1959,241,61],"\u8207\u5B83\u76F8\u6301@50":[255,1959,220,61],"\u96E2\u52DD \u53EA\u5DEE@50":[481,1959,241,61],"\u79D2@50":[728,1959,64,61],"\u62DB@50":[798,1959,64,61],"0@50":[868,1959,53,61],"1@50":[927,1959,53,61],"2@50":[986,1959,53,61],"3@50":[1045,1959,53,61],"4@50":[1104,1959,53,61],"5@50":[1163,1959,53,61],"6@50":[1222,1959,53,61],"7@50":[1281,1959,53,61],"8@50":[1340,1959,53,61],"9@50":[1399,1959,53,61],".@50":[1458,1959,33,61],"\u5C71\u6D77\u7D93\u5716\u9451@50":[1497,1959,272,61],"\u9918\u4E00\u7532@50":[1775,1959,168,61],"\u9918\u4E8C\u7532@50":[8,2026,168,61],"\u9918\u4E09\u7532@50":[182,2026,168,61],"\u9918\u56DB\u7532@50":[356,2026,168,61],"\u9918\u4E94\u7532@50":[530,2026,168,61],"\u7532\u7834@50":[704,2026,116,61],"\u5999@50":[826,2026,64,61],"\u9038@50":[896,2026,64,61],"\u6B98@50":[966,2026,64,61],"\u54C1@50":[1036,2026,64,61],"\u3007@50":[1106,2026,64,61],"\u4E8C@50":[1176,2026,64,61],"\u4E09@50":[1246,2026,64,61],"\u56DB@50":[1316,2026,64,61],"\u4E94@50":[1386,2026,64,61],"\u516D@50":[1456,2026,64,61],"\u4E03@50":[1526,2026,64,61],"\u516B@50":[1596,2026,64,61],"\u5341@50":[1666,2026,64,61],"\u767E@50":[1736,2026,64,61],"\u5206@50":[1806,2026,64,61],"\u518D\u5F97@50":[1876,2026,116,61],"\u5165@50":[8,2093,64,61],"\u6EFF\u767E@50":[78,2093,116,61],"\u7121\u53EF\u5FA9\u52A0@50":[200,2093,220,61],"\u4E00\u62DB\u4E0D\u5931 \u4FBF\u5165\u9038\u54C1@50":[426,2093,449,61],"\u518D\u4F86\u4E00\u5C40@50":[881,2093,220,61],"\u4E0B\u4E00\u96BB@50":[1107,2093,168,61],"\u5716\u9451@50":[1281,2093,116,61],"\u65B0\u5165\u5716\u9451@50":[1403,2093,220,61],"\u71ED\u9F8D@50":[1629,2093,116,61],"\u5927\u8352\u5317\u7D93@50":[1751,2093,220,61],"\u7D76@58":[8,2160,72,70],"\u96AA@58":[86,2160,72,70],"\u5E73@58":[164,2160,72,70],"\u5931@58":[242,2160,72,70],"\u672A\u6210@58":[320,2160,132,70],"\u9EDE\u65E9\u4E86@58":[458,2160,192,70],"\u9EDE\u9072\u4E86@58":[656,2160,192,70],"\u9EDE\u504F@58":[854,2160,132,70],"\u5283\u932F@56":[992,2160,128,68],"\u592A\u6162@56":[1126,2160,128,68],"\u9EDE\u504F@56":[1260,2160,128,68],"\u5176\u7791\u4E43\u6666 \u5176\u8996\u4E43\u660E@56":[1394,2160,501,68]}}});var cc="shanhai",lc=[],$s=new URLSearchParams(location.search).has("feed")?"feed":"detail",uc=n=>lc.forEach(e=>e({type:n,visible:!document.hidden,scene:$s}));document.addEventListener("visibilitychange",()=>uc(document.hidden?"hide":"show"));if($s==="feed"){let n=document.createElement("button");n.textContent="\u8FDB\u5165\u8BE6\u60C5",n.onclick=()=>{$s="detail",n.remove(),uc("scene")},document.body.append(n)}globalThis.dy={deferFeedReady:()=>()=>document.querySelector("canvas").classList.add("on"),onLifecycleChange(n){lc.push(n),n({type:"init",visible:!document.hidden,scene:$s})},watchSafeArea:n=>n({safeArea:{left:0,top:0,right:innerWidth,bottom:innerHeight}}),async loadArchive(){let n=localStorage.getItem(cc);return{ok:!0,exist:n!==null,archive:n}},async saveArchive(n){return localStorage.setItem(cc,n),{ok:!0}}};var Gn={beasts:["zhulong","yinglong","bashe"],weapon:"jian"};var Es={jian:{actor:"swordsman",item:"jian",acts:"jian",sound:"parry",chime:"gold",combos:["short","medium","long"]}};var Pr={short:{cuts:3,limit:1.4,direction:[0,1,4,6],weight:7,ult:"ult0",feed:{cuts:1,limit:1.5}},medium:{cuts:4,limit:1.25,direction:[0,1,4,6],weight:9,ult:"ult1",feed:{cuts:1,limit:1.5}},long:{cuts:5,limit:1.1,direction:[0,1,4,6],weight:11,ult:"ult2",feed:{cuts:1,limit:1.5}}},ai={swipe:[.5,.72],tap:[.06,.15],angle:.82,firstLimit:3,broken:.3},Ji={wrong:"\u5283\u932F",late:"\u592A\u6162",missed:"\u9EDE\u504F"};var Dr={ult0:{name:"\u4E00\u528D\u65B7\u96F2",wind:.5,peak:.54,end:1.4,crop:.2,lift:1.72,haze:1,open:1,timeline:[{t:0,do:"act",name:"sever",face:-1},{from:0,to:1.94,track:"charge",head:.55},{from:0,to:1.75,track:"clouds"},{t:.5,do:"stroke",x:.05,y:3.05,angle:2.66,size:8.2,thin:.12,run:.06},{t:.54,do:"strike",x:-.1,y:3.05,at:.42,force:.85,hold:.15},{from:0,to:1.94,track:"inscription"},{t:.6,do:"portrait"},{t:1,do:"return"}]},ult1:{name:"\u758A\u6D6A\u4E09\u91CD",wind:.32,peak:1.12,end:1.05,crop:.259,lift:2.58,haze:1,open:1,timeline:[{t:0,do:"act",name:"surge"},{from:0,to:2.17,track:"charge",head:.5},{from:.01,to:2,track:"waves",hit:.32,height:4.3,side:1,keep:.72},{t:.32,do:"strike",x:-.8,y:-1.7,at:.93,hurt:"shove",force:.75,hold:.05,wet:1},{from:.42,to:2.05,track:"waves",hit:.7,height:7,side:-1,keep:.8},{t:.7,do:"strike",x:1.6,y:.4,at:.6,hurt:"shove",force:1,hold:.07,wet:-1},{from:.82,to:2.1,track:"waves",hit:1.12,height:9.4,side:1,keep:.68,x:-.25},{t:1.12,do:"strike",x:-1.1,y:2.15,at:.12,force:1,hold:.14,wet:1},{from:0,to:2.17,track:"inscription"},{t:1.172,do:"portrait"},{t:1.45,do:"return"}]},ult2:{name:"\u4E00\u528D\u958B\u5929",wind:.5,peak:1,end:1.3,crop:.258,lift:2.58,haze:0,open:1.13,timeline:[{t:0,do:"act",name:"dawn",face:-1},{from:0,to:2.3,track:"charge",head:.4},{from:.45,to:.94,track:"hush"},{t:.94,do:"stroke",x:-.12,y:1.1,angle:-1.7,size:12.4,thin:.115,run:.1},{t:1,do:"strike",x:-.1,y:1.38,at:.5,hurt:"snap",force:1,hold:.15},{from:1.04,to:1.36,track:"rift"},{from:0,to:2.3,track:"inscription"},{t:1.22,do:"portrait"},{t:1.32,do:"hurt",name:"fall",quake:.3},{t:1.56,do:"return"}]}};var Bn={swing:.07,react:.23,rush:.45,hit:.68,thrust:.12,ink:.25},Mn={block:[{t:0,do:"block",freeze:{\u5E73:.03,\u96AA:.06,\u7D76:.11}},{t:.0055,do:"portrait"},{from:0,to:1,track:"rebound"}],evade:[{t:0,do:"evade",freeze:{\u5E73:.02,\u96AA:.05,\u7D76:.1}},{t:.026,do:"portrait"},{from:0,to:1,track:"withdraw"}],reply:[{t:0,do:"reply",freeze:{\u96AA:.06,\u7D76:.1}},{t:.065,do:"portrait"},{from:0,to:1,track:"rebound"}],miss:[{t:0,do:"lost"},{from:0,to:1.1,track:"stagger"}],break:[{t:0,do:"shatter",freeze:.1},{from:0,to:90,track:"expose"}],dawn:[{from:0,to:1.16,track:"brighten"}],dusk:[{from:0,to:1.8,track:"darken"}],shut:[{from:0,to:2.6,track:"shut"}]},Ss={front:{stay:!0},high:{},near:{near:!0}};var OU={\u6B98:[["\u53E4\u4F86\u5F81\u6230\u5E7E\u4EBA\u56DE","\u738B\u7FF0\u300A\u6DBC\u5DDE\u8A5E\u300B"],["\u51FA\u5E2B\u672A\u6377\u8EAB\u5148\u6B7B","\u675C\u752B\u300A\u8700\u76F8\u300B"],["\u731B\u5FD7\u56FA\u5E38\u5728","\u9676\u6DF5\u660E\u300A\u8B80\u5C71\u6D77\u7D93\u300B"],["\u6372\u571F\u91CD\u4F86\u672A\u53EF\u77E5","\u675C\u7267\u300A\u984C\u70CF\u6C5F\u4EAD\u300B"],["\u9189\u81E5\u6C99\u5834\u541B\u83AB\u7B11","\u738B\u7FF0\u300A\u6DBC\u5DDE\u8A5E\u300B"],["\u9577\u98A8\u7834\u6D6A\u6703\u6709\u6642","\u674E\u767D\u300A\u884C\u8DEF\u96E3\u300B"]],\u80FD:[["\u8F15\u821F\u5DF2\u904E\u842C\u91CD\u5C71","\u674E\u767D\u300A\u65E9\u767C\u767D\u5E1D\u57CE\u300B"],["\u67F3\u6697\u82B1\u660E\u53C8\u4E00\u6751","\u9678\u6E38\u300A\u904A\u5C71\u897F\u6751\u300B"],["\u76F4\u6302\u96F2\u5E06\u6FDF\u6EC4\u6D77","\u674E\u767D\u300A\u884C\u8DEF\u96E3\u300B"]],\u5999:[["\u6625\u98A8\u5F97\u610F\u99AC\u8E44\u75BE","\u5B5F\u90CA\u300A\u767B\u79D1\u5F8C\u300B"],["\u9189\u88CF\u6311\u71C8\u770B\u528D","\u8F9B\u68C4\u75BE\u300A\u7834\u9663\u5B50\u300B"],["\u4E8B\u4E86\u62C2\u8863\u53BB","\u674E\u767D\u300A\u4FE0\u5BA2\u884C\u300B"]],\u795E:[["\u9EC3\u6C99\u767E\u6230\u7A7F\u91D1\u7532","\u738B\u660C\u9F61\u300A\u5F9E\u8ECD\u884C\u300B"],["\u98AF\u6C93\u5982\u6D41\u661F","\u674E\u767D\u300A\u4FE0\u5BA2\u884C\u300B"],["\u6C23\u541E\u842C\u91CC\u5982\u864E","\u8F9B\u68C4\u75BE\u300A\u6C38\u9047\u6A02\u300B"]],\u9038:[["\u4E00\u528D\u971C\u5BD2\u5341\u56DB\u5DDE","\u8CAB\u4F11\u300A\u737B\u9322\u5C1A\u7236\u300B"],["\u6703\u7576\u51CC\u7D76\u9802","\u675C\u752B\u300A\u671B\u5DBD\u300B"],["\u4E00\u89BD\u8846\u5C71\u5C0F","\u675C\u752B\u300A\u671B\u5DBD\u300B"]]},oi={closest:"\u751F\u6B7B\u4E4B\u9593 \u53EA\u9694",took:"\u6B64\u6230 \u53EA\u7528",held:"\u8207\u5B83\u76F8\u6301",short:"\u96E2\u52DD \u53EA\u5DEE",second:"\u79D2",move:"\u62DB",two:"\u5169"};var St=n=>typeof n!="string"||!n.trim()?"\u8981\u5199\u5B57":n.includes("\u5F85\u5BEB")?"\u8FD8\u6CA1\u5199":"",un=n=>e=>St(e)||([...e].length>n?"\u6700\u591A "+n+" \u4E2A\u5B57\uFF0C\u518D\u957F\u753B\u91CC\u653E\u4E0D\u4E0B":""),_s=n=>n===void 0||typeof n=="boolean"?"":"\u53EA\u80FD\u5199 true \u6216\u4E0D\u5199",tt=(n,e)=>t=>Number.isFinite(t)&&t>=n&&t<=e?"":"\u8981\u5199 "+n+" \u5230 "+e+" \u4E4B\u95F4\u7684\u6570",Tn=n=>Number.isFinite(n)?"":"\u8981\u5199\u6570",Tt=tt(.01,20),Yt=n=>e=>Array.isArray(e)&&e.length===n&&e.every(Number.isFinite)?"":"\u8981\u5199 "+n+" \u4E2A\u6570",hn=n=>e=>n.includes(e)?"":"\u53EA\u6709 "+n.join("\u3001")+" \u53EF\u9009",fn=n=>e=>e===void 0?"":n(e),It=n=>Array.isArray(n)&&n.length?"":"\u8981\u5199\u6210\u4E00\u5217\uFF0C\u81F3\u5C11\u4E00\u9879",Wd=n=>Array.isArray(n)&&n.length===2?un(1)(n[0])||un(13)(n[1]):"\u8981\u5199\u4E00\u4E2A\u5B57\u7684\u540D\u76EE\u548C\u4E00\u884C\u8BDD",hc=n=>It(n)||(n.length>4?"\u6700\u591A\u56DB\u6761":"")||n.map(Wd).find(Boolean)||"",fc=n=>It(n)||(n.length>5?"\u6700\u591A\u4E94\u884C":"")||n.map(un(14)).find(Boolean)||"",Dt=n=>n&&typeof n=="object"&&!Array.isArray(n)?"":"\u8981\u5199\u6210\u4E00\u5F20\u5C0F\u8868";function Vr(){let n=[],e=(U,s)=>n.push(U+"\uFF1A"+s);function t(U,s,a){if(Dt(s))return e(U,Dt(s));for(let[r,c]of Object.entries(a)){let o=c(s[r]);o&&e(U+"."+r,(r in s?"\u5199\u7684\u662F "+JSON.stringify(s[r]):"\u6F0F\u4E86")+"\uFF0C"+o)}for(let r of Object.keys(s))r in a||e(U+"."+r,"\u6CA1\u6709\u8FD9\u4E00\u680F\uFF0C\u53EF\u5199\u7684\u6709 "+Object.keys(a).join("\u3001"))}function i(U,s,a){for(let r=1;r<a.length;r++)(s==null?void 0:s[a[r]])<(s==null?void 0:s[a[r-1]])&&e(U+"."+a[r],"\u4E0D\u80FD\u6BD4 "+a[r-1]+" \u5C0F")}return{errors:n,say:e,row:t,rising:i}}var Bd=["idle","ready","brace","shift","block","evade","whiff","reply","fall","draw"],Yd=["line","in","out","soft","snap","back"],dc={at:Yt(2),hip:Yt(2),lean:Tn,head:Tn,hand:Yt(2),sword:Tn,len:tt(.1,3),plane:Yt(2),off:Yt(2),feet:Yt(4),toe:Yt(2),twist:Yt(2),veil:tt(0,1),glow:tt(0,3),size:tt(.3,4),body:St,arm:St,rest:n=>typeof n=="string"?"":"\u5199\u5DE6\u81C2\u7684\u540D\u5B57\uFF0C\u770B\u4E0D\u89C1\u5C31\u5199\u7A7A\u5B57",hold:Tn,flex:tt(-1,1),over:n=>typeof n=="boolean"?"":"\u53EA\u80FD\u5199 true \u6216 false",face:hn([1,-1])};function pc({say:n,row:e},t,i,U){var a;if(Dt(i))return n(t,Dt(i));e(t+" base",(a=i.base)!=null?a:{},dc);for(let r of[...Bd,...U])r in i||n(t,"\u6F0F\u4E86\u52A8\u4F5C "+r);let s=Object.fromEntries(Object.entries(dc).map(([r,c])=>[r,fn(c)]));for(let[r,c]of Object.entries(i)){if(r==="base")continue;let o=t+" "+r;e(o,c,{keys:It,beat:fn(Tt),trail:fn(It),then:fn(hn(Object.keys(i)))}),!It(c.keys)&&(c.keys.forEach((l,u)=>{e(o+" \u7B2C "+(u+1)+" \u683C",l,{...s,t:tt(.01,20),e:fn(hn(Yd))}),u&&l.t<=c.keys[u-1].t&&n(o+" \u7B2C "+(u+1)+" \u683C.t","\u8981\u6BD4\u524D\u4E00\u683C\u665A")}),c.beat&&!c.keys.some(l=>l.t>=c.beat)&&n(o+".beat","\u843D\u5728\u6574\u4E2A\u52A8\u4F5C\u540E\u5934\u4E86"))}}var zr={\u5E73:.35,\u96AA:.7,\u7D76:1},Yn=[{name:"\u80FD",need:0},{name:"\u5999",need:48},{name:"\u795E",need:68},{name:"\u9038",need:92,clean:!0}],Rs="\u672A\u6210",Ri={early:"\u9EDE\u65E9\u4E86",late:"\u9EDE\u9072\u4E86",perfect:"\u6EFF\u767E"};var Ts=["\u6B98",...Yn.map(n=>n.name)],Qd=(n,e)=>{var t;return n==="\u6B98"?[...(t=e==null?void 0:e.\u6B98)!=null?t:[],...OU.\u6B98]:(e!=null?e:OU)[n]};function mc(n,e,t){let i=e.filter(s=>n.some(([a])=>a===s)).slice(1-n.length),U=n.filter(([s])=>!i.includes(s));return U[Math.floor(t()*U.length)]}var Zr=(n,e)=>[" ",...n.toFixed(e)," ",oi.second];function Xd(n,e){return n.won?n.closest&&!n.feed?[oi.closest,...Zr(Math.max(.01,n.closest),2)]:[oi.took,...Zr(n.seconds,0)]:n.final?[oi.short,...n.left===2?oi.two:e(n.left),oi.move]:[oi.held,...Zr(n.seconds,0)]}var jd=({know:n,name:e,traits:t})=>n!=null?n:t.map(([,i])=>[e+" "+i,"","\u300A\u5C71\u6D77\u7D93\u300B"]);function gc(n,e,t,i,U){let[s,a]=mc(Qd(Ts[n.rank+1],t.verses),i,U);return{line:s,by:a,fact:Xd(n,e),know:mc(jd(t),i,U)}}var Kr=["x","y","z"],vc=["\u5E73","\u96AA","\u7D76"],ep=tt(0,2),tp={...Object.fromEntries(["horns","mane","whisker","spike","tuft","fin","red"].map(n=>[n,ep])),girth:tt(.6,1.4),dark:tt(0,1),gild:tt(0,1)};function np({say:n,row:e},t,i,U,s,a){var o,l;let c=((l=(o=i.phases)==null?void 0:o.some)==null?void 0:l.call(o,u=>u.night))?u=>u:fn;if(e(t,i,{name:St,aliases:fn(It),source:St,quote:St,traits:hc,power:fn(Dt),verses:fn(Dt),know:fn(It),lore:fc,body:St,head:St,look:Dt,lives:tt(1,3),phases:It,poses:It,nightSpeed:c(Tt),nightWeight:c(Tt)}),Dt(i.look)||e(t+" look",i.look,tp),i.power&&!Dt(i.power)){let u=h=>{var d,g;return St(h)||((g=(d=i.lore)==null?void 0:d.some)!=null&&g.call(d,v=>v.includes(h))?"":"\u539F\u6587 lore \u91CC\u6CA1\u6709\u8FD9\u4E00\u53E5")};e(t+" power",i.power,{name:un(2),does:un(11),quote:u,show:hn(Object.keys(a))})}It(i.phases)||It(i.poses)||(i.phases.length>Kr.length&&n(t+" phases","\u5199\u4E86 "+i.phases.length+" \u6BB5\uFF0C\u8EAB\u4F53\u7740\u8272\u5668\u53EA\u6709 "+Kr.length+" \u4E2A\u7834\u7532\u533A\uFF0C\u6700\u591A\u4E09\u6BB5"),i.phases.forEach((u,h)=>{let d=t+" \u7B2C "+(h+1)+" \u6BB5";u.change!==void 0&&n(d+".change","\u4E0D\u7528\u5199\uFF0C\u5929\u4EAE\u5929\u9ED1\u53EA\u770B\u4E0B\u4E00\u6BB5\u7684 night");let{change:g,...v}=u;e(d,v,{id:St,armor:hn(Kr),deck:It,pace:Tt,guided:_s,fixed:_s,night:_s,storm:Tn,bed:tt(0,2)});for(let p of["id","armor"])i.phases.findIndex(f=>f[p]===u[p])<h&&n(d+"."+p,u[p]+" \u524D\u9762\u7684\u6BB5\u7528\u8FC7\u4E86");if(!It(u.deck))for(let p of new Set(u.deck))p in U||n(d+".deck","\u6CA1\u6709\u300C"+p+"\u300D\u8FD9\u4E00\u62DB\uFF0C\u62DB\u5F0F\u8868\u91CC\u6709 "+Object.keys(U).join("\u3001"))}),i.poses.forEach((u,h)=>e(t+" poses \u7B2C "+(h+1)+" \u4E2A",u,{at:Yt(3),back:Yt(3),roll:Tn,bow:Tn,offset:Tn})),Array.isArray(s==null?void 0:s.combos)&&s.combos.length<i.phases.length&&n("data/weapons.js combos","\u53EA\u6709 "+s.combos.length+" \u5957\uFF0C"+i.name+"\u6709 "+i.phases.length+" \u6BB5"))}function ip({say:n,row:e,rising:t},i,U,s,a,r,c){var p,f,y;let o=i+" "+U,l=s.answer==="counter",u=Object.keys(r).filter(m=>r[m].some(x=>x.do==="portrait"));e(o,s,{name:St,answer:hn(["center","opposite","counter"]),fake:m=>l===(m===!0)?"":l?"answer \u662F counter \u5C31\u662F\u5047\u62DB\uFF0C\u8981\u5199 true":"\u53EA\u6709 answer \u662F counter \u624D\u80FD\u5199",weight:Tt,window:Dt,rear:tt(.8,5),teachRear:tt(.8,5),run:tt(.15,5),teachRun:tt(.15,5),recover:Tt,motion:St,reach:tt(.1,1),show:hn(u),still:hn(Object.keys(c)),cue:Tt,rush:Yt(2),swim:fn(Yt(3)),fail:un(6)});let h=o+".window",d=l?["gap","sharp","counter","release"]:["edge","risk","open"],g=l?["risk"]:["over","late","warp"];Dt(s.window)||(e(h,s.window,{...Object.fromEntries([...d,...g].map(m=>[m,tt(.001,5)])),zone:Yt(2)}),t(h,s.window,d),s.window.open<.12&&n(h+".open","\u4E0D\u80FD\u5C0F\u4E8E 0.12\uFF0C\u6559\u7684\u65F6\u5019\u4F1A\u6162\u5728\u76F8\u63A5\u524D 0.1 \u79D2\u7B49\u4EBA\u70B9"),l||t(h,s.window,["over","late"]));let v=(y=(f=(p=r[s.show])==null?void 0:p.find(m=>m.freeze))==null?void 0:f.freeze)!=null?y:{};for(let m of l?vc.slice(1):vc)u.includes(s.show)&&Tn(v[m])&&n("data/shows.js "+s.show+".freeze","\u6F0F\u4E86 "+m)}function Up({row:n},e,t,i){let U=a=>Array.isArray(a)&&new Set(a).size>1&&a.every(r=>Number.isInteger(r)&&r>=0&&r<8)?"":"\u5199\u4E00\u5217 0 \u5230 7\uFF0C\u81F3\u5C11\u4E24\u4E2A\u4E0D\u540C\u7684\uFF0C\u624D\u80FD\u4E0D\u91CD\u590D";n(e,t,{cuts:tt(1,9),limit:Tt,direction:U,weight:Tt,ult:hn(Object.keys(i)),feed:Dt});let s=a=>a===1?"":"\u63A8\u8350\u6D41\u53EA\u8BB8\u4E00\u5904\u5355\u51FB\uFF0C\u8981\u5199 1";Dt(t.feed)||n(e+".feed",t.feed,{cuts:s,limit:Tt})}function sp({say:n,row:e,rising:t},i,U){e(i,U,{name:un(4),wind:Tt,peak:Tt,end:Tt,crop:tt(0,1),lift:tt(.1,9),haze:tt(0,1),open:tt(1,1.4),timeline:It}),t(i,U,["wind","peak"]),!It(U.timeline)&&(U.timeline.some(s=>s.do==="portrait")||n(i+".timeline","\u6F0F\u4E86 portrait\uFF0C\u7ED3\u7B97\u753B\u62CD\u4E0D\u5230\u8FD9\u4E00\u5F0F"),U.timeline.some(s=>s.do&&s.t===U.peak)||n(i+".peak","\u8FD9\u4E00\u523B\u6CA1\u6709\u51FA\u62DB\uFF0C\u8981\u7B49\u4E8E\u6700\u540E\u4E00\u51FB\u7684 t"))}function yc({say:n,row:e},t,i){e(t,i,Object.fromEntries(Ts.map(U=>[U,It])));for(let U of Ts){let s=It(i[U])?[]:i[U];s.length<3&&n(t+"."+U,"\u81F3\u5C11\u4E09\u53E5"),s.forEach((a,r)=>e(t+"."+U+" \u7B2C "+(r+1)+" \u53E5",{...a},{0:un(9),1:un(16)}))}}function xc({id:n,selection:e,beast:t,moves:i,weapons:U,acts:s,combos:a,ults:r,shows:c,stills:o,trick:l,verses:u}){let h=Vr();yc(h,"data/verses.js",u),t.verses&&!Dt(t.verses)&&yc(h,"data/beasts/"+n+".js verses",t.verses),t.know&&!It(t.know)&&t.know.forEach((m,x)=>h.row("data/beasts/"+n+".js know \u7B2C "+(x+1)+" \u6761",{...m},{0:un(15),1:un(12),2:un(12)}));let d="data/shows.js trick";h.row(d,l,{swing:Tt,react:Tt,rush:Tt,hit:Tt,thrust:Tt,ink:tt(.01,.61)}),h.rising(d,l,["swing","react","rush","hit"]);let g=U[e.weapon];g||h.say("data/selection.js weapon","\u6CA1\u6709\u300C"+e.weapon+"\u300D\u8FD9\u4EF6\u5175\u5668\uFF0C\u6709 "+Object.keys(U).join("\u3001")),np(h,"data/beasts/"+n+".js",t,i,g,c);let v=Array.isArray(t.phases)?t.phases:[];for(let[m,x]of Object.entries(i))ip(h,"data/moves/"+n+".js",m,x,v,c,o);for(let[m,x]of Object.entries(U)){let E=$=>{if(!Array.isArray($))return"\u8981\u6309\u6BB5\u7684\u5148\u540E\u5199\u6210\u4E00\u5217\u8FDE\u62DB\u540D\uFF0C\u4E0D\u8BA4\u6BB5\u540D";let S=$.filter(I=>!(I in a));return S.length?"\u6CA1\u6709 "+S.join("\u3001")+" \u8FD9\u5957\u8FDE\u62DB\uFF0C\u8FDE\u62DB\u8868\u91CC\u6709 "+Object.keys(a).join("\u3001"):""};h.row("data/weapons.js "+m,x,{actor:St,item:St,acts:St,sound:St,chime:St,combos:E})}let p=Array.isArray(g==null?void 0:g.combos)?g.combos.map(m=>a[m]).filter(Boolean):[],f=p.flatMap(m=>Array.isArray(m.direction)?m.direction:[]).map(m=>"cut"+m),y=p.flatMap(m=>{var x,E;return(E=(x=r[m.ult])==null?void 0:x.timeline)!=null?E:[]}).filter(m=>m.do==="act").map(m=>m.name);g&&pc(h,"data/acts/"+g.acts+".js",s,new Set([...f,...y]));for(let[m,x]of Object.entries(a))Up(h,"data/combos.js "+m,x,r);for(let[m,x]of Object.entries(r))sp(h,"data/ults.js "+m,x);return h.errors}function Mc({id:n,selection:e,moves:t,weapons:i,acts:U,ults:s,shows:a},{motions:r,hurts:c,sounds:o,figure:l,cues:u}){var f,y;let{errors:h,say:d,row:g}=Vr(),v=(m,x,E)=>hn(E)(x)&&d(m,"\u5199\u7684\u662F "+JSON.stringify(x)+"\uFF0C"+hn(E)(x));for(let[m,x]of Object.entries(t))v("data/moves/"+n+".js "+m+".motion",x.motion,r);for(let[m,x]of Object.entries(i))v("data/weapons.js "+m+".sound",x.sound,o),v("data/weapons.js "+m+".chime",x.chime,o);for(let[m,x]of Object.entries(U))for(let E of(f=x.keys)!=null?f:[x])for(let[$,S]of Object.entries({body:l.bodies,arm:l.arms,rest:["",...l.arms]}))E[$]!==void 0&&v("data/acts/"+((y=i[e.weapon])==null?void 0:y.acts)+".js "+m+"."+$,E[$],S);let p=[...Object.entries(a).map(([m,x])=>["data/shows.js "+m,x]),...Object.entries(s).map(([m,x])=>["data/ults.js "+m+".timeline",x.timeline])];for(let[m,x]of p)x.forEach((E,$)=>{let S=m+" \u7B2C "+($+1)+" \u884C",I=E.track===void 0?"do":"track",M=Object.keys(u).filter(k=>u[k][1]===I);if(!M.includes(E[I]))return v(S+"."+I,E[I],M);let w=I==="do"?{t:tt(0,99),do:St}:{from:tt(0,99),to:tt(E.from||0,99),track:St};for(let k of u[E[I]][2].split(" ").filter(Boolean))w[k.replace("?","")]=R=>R===void 0&&!k.endsWith("?")?"\u8FD9\u4E2A\u6F14\u51FA\u8981\u5B83":"";g(S,E,w);let[T,O]=E.do==="hurt"?["name",E.name]:["hurt",E.hurt];O!==void 0&&v(S+"."+T,O,c)});return h}function Wi(n){if(n.length)throw Error("\u6570\u636E\u8868\u6709 "+n.length+` \u5904\u8981\u6539
`+n.join(`
`))}var fp=ut({"../data/beasts/bashe.js":()=>Promise.resolve().then(()=>(Wr(),Jr)),"../data/beasts/yinglong.js":()=>Promise.resolve().then(()=>(Yr(),Br)),"../data/beasts/zhulong.js":()=>Promise.resolve().then(()=>(Xr(),Qr))});var dp=ut({"../data/moves/bashe.js":()=>Promise.resolve().then(()=>($c(),wc)),"../data/moves/yinglong.js":()=>Promise.resolve().then(()=>(Sc(),Ec)),"../data/moves/zhulong.js":()=>Promise.resolve().then(()=>(Rc(),_c))});var pp=ut({"../data/acts/jian.js":()=>Promise.resolve().then(()=>(Ic(),Tc))});var Bi=Es[Gn.weapon];Bi||Wi(["data/selection.js weapon\uFF1A\u6CA1\u6709\u300C"+Gn.weapon+"\u300D\u8FD9\u4EF6\u5175\u5668\uFF0C\u6709 "+Object.keys(Es).join("\u3001")]);var Qt,Ti,ci,Vt,jr,CU;async function LU(n){let e=a=>r=>Wi(["data/selection.js beasts\uFF1A\u8BFB\u4E0D\u5230 "+a+"\uFF0C"+r.message]),{default:t}=await fp(`../data/beasts/${n}.js`).catch(e("data/beasts/"+n+".js")),{default:i}=await dp(`../data/moves/${n}.js`).catch(e("data/moves/"+n+".js")),{default:U}=await pp(`../data/acts/${Bi.acts}.js`).catch(e("data/acts/"+Bi.acts+".js")),s={id:n,selection:Gn,beast:t,moves:i,weapons:Es,acts:U,combos:Pr,ults:Dr,shows:Mn,stills:Ss,trick:Bn,verses:OU};return Wi(xc(s)),ci=s,Qt=t,Ti=i,Vt=Qt.phases.map((a,r)=>{let c=Pr[Bi.combos[r]];return{...a,combo:c,ultimate:Dr[c.ult],need:a.deck.length}}),jr=Vt.reduce((a,r)=>a+r.need,0),CU=[...new Set(Vt.flatMap(a=>a.deck))],{id:n,beast:Qt,phases:Vt}}var bc=n=>n.move.weight*(n.night?Qt.nightWeight:1),ea=(n,e)=>e==="\u5931"?0:bc(n)*zr[e],ta=(n,e)=>n.combo.weight*zr[e],na=(n,e)=>!(n.move.answer==="counter"&&e==="\u5E73"),mp=(n,e)=>n.reduce((t,i)=>t+bc(i),0)+e.reduce((t,i)=>t+Ti[i].weight*1.2,0)+Vt.reduce((t,i)=>t+i.combo.weight,0),gp=(n,e)=>e.tier?ta(n,e.tier):n.combo.weight*ai.broken*e.hit/e.n;function Qn(n){let e="\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D";if(n===100)return"\u4E00\u767E";if(n<10)return e[n];let t=n/10|0,i=n%10;return(t>1?e[t]:"")+"\u5341"+(i?e[i]:"")}function vp(n,e,t,i,U,s){var r,c;if(!n)return["lose",i.length,(c=(r=U[s.length-1])==null?void 0:r.type)!=null?c:CU[0]];if(e===100)return["full"];let a=Yn[t+1];return a?e>=a.need&&a.clean?["clean"]:["more",a.need-e,a.name]:["more",100-e,Ri.perfect]}function yp(n,e,t){let i=e.filter((U,s)=>U>0&&"\u96AA\u7D76".includes(n[s])&&(t.i<0||t.i===s));return i.length?Math.min(...i):null}function Fc(n,e,t,i,U=[],s=!1,{leads:a=[],seconds:r=0,said:c=[]}={},o=()=>0){var $;let l=mp(n,U),u=0,h=0,d={d:0,key:"none",i:-1};for(let[S,I]of n.entries()){let M=e[S];if(M&&M!=="\u5931"){let k=ea(I,M);u+=k,na(I,M)&&k>=d.d&&(d={d:k,key:M==="\u5E73"?"safe":I.type+M+(I.night?"\u591C":""),i:S})}if((($=n[S+1])==null?void 0:$.group)===I.group)continue;let w=t[I.group];if(!w)continue;let{combo:T}=I.phase,O=gp(I.phase,w);u+=O,h+=O,w.tier&&O>=d.d&&(d={d:O,key:T.ult,i:-2-I.group})}let g=Math.round(100*u/l),v=i>0&&!U.length,p=!e.includes("\u5931"),f=v?Yn.filter(S=>g>=S.need&&(!S.clean||p)).length-1:-1,y=vp(v,g,f,U,n,e),m=Math.round(100*h/l),x=n.at(-1).group===Vt.length-1,E={won:v,rank:f,feed:s,seconds:r,left:U.length,final:x,closest:yp(e,a,d)};return{score:g,bonus:m,guard:g-m,rank:f,won:v,clean:p,best:d,next:y,feed:s,...gc(E,Qn,Qt,c,o)}}function Ac(n,e,t){let i=[];return Vt.forEach(({need:U},s)=>{let a=0;for(n.forEach((c,o)=>{c.group!==s||!e[o]||(i.push({t:e[o],i:o,g:s}),a+=e[o]!=="\u5931")});a<U;a++)i.push({g:s});let r=t[s];i.push({ult:!0,g:s,i:-2-s,t:r?r.tier||Rs:null,broken:!!r&&!r.tier})}),i}var Is={title:"\u795E\u7378\u8B5C",all:"\u5171",won:"\u7378 \u5DF2\u964D",shut:"\u672A\u964D\u670D",closed:"\u964D\u670D\u4E4B\u5F8C \u65B9\u53EF\u5165\u8B5C",best:"\u6700\u597D",power:"\u795E\u901A",fight:"\u61C9\u6230",back:"\u8FD4\u56DE",of:"\u4E4B",open:"\u5716\u9451",fresh:"\u65B0\u5165\u5716\u9451",again:"\u518D\u4F86\u4E00\u5C40",next:"\u4E0B\u4E00\u96BB"};var kc=()=>({learned:new Set,beasts:{}}),Nc=n=>JSON.stringify({...n,learned:[...n.learned]}),Oc=(n,e)=>{var t;for(let[i,U]of Object.entries(e))n[i]=Math.max((t=n[i])!=null?t:U,U)};function Cc(n,e){var t,i;for(let U of e.learned)n.learned.add(U);for(let[U,s]of Object.entries(e.beasts))Oc((i=(t=n.beasts)[U])!=null?i:t[U]={},s)}var ia=(n,e)=>{var t;return((t=n.beasts[e])==null?void 0:t.won)>0},qU=(n,e)=>{var t;return(t=e.find(i=>!ia(n,i)))!=null?t:e.at(-1)},Lc=(n,e,t)=>e.indexOf(t)<=e.indexOf(qU(n,e));function qc(n,e,{won:t,score:i,rank:U}){var r,c;let s=(c=(r=n.beasts)[e])!=null?c:r[e]={won:0,score:0,rank:-1},a=t&&!s.won;return s.won+=t,Oc(s,{score:i,rank:U}),a}var xp=ut({"../data/beasts/bashe.js":()=>Promise.resolve().then(()=>(Wr(),Jr)),"../data/beasts/yinglong.js":()=>Promise.resolve().then(()=>(Yr(),Br)),"../data/beasts/zhulong.js":()=>Promise.resolve().then(()=>(Xr(),Qr))});async function Mp(n){let{default:e}=await xp(`../data/beasts/${n}.js`),{name:t,source:i,traits:U,power:s,lore:a}=e;return{id:n,name:t,source:i,traits:U,power:s,lore:a,known:r=>ia(r,n),fight:r=>Lc(r,Gn.beasts,n),best:r=>[Is.best,Yn[r.beasts[n].rank].name+"\u54C1",Qn(r.beasts[n].score)+"\u5206"].join(" ")}}var Hc=()=>Promise.all(Gn.beasts.map(Mp));var wp=n=>new Promise(e=>setTimeout(e,n));function Gc(n){let e=!1,t=!1,i=!1;async function U(){let r=await dy.loadArchive();if(!r.ok)return console.warn("\u5B58\u6863\u6CA1\u8BFB\u5230",r.code,r.logid);r.exist&&Cc(n,JSON.parse(r.archive)),e=!0}async function s(){if(t=!0,!i){for(i=!0,await a,e||await U();e&&t;){t=!1;let r=await dy.saveArchive(Nc(n));if(!r.ok){t=!0,console.warn("\u5B58\u6863\u6CA1\u5B58\u4E0A",r.code,r.logid);break}await wp(3e3)}i=!1}}let a=U();return s}function Ua(n,e,t){let i=Vt[n],U=i.deck.slice();if(e&&i.fixed)return U;for(let s=U.length-1;s>0;s--){let a=Math.floor(t()*(s+1));[U[s],U[a]]=[U[a],U[s]]}return U}function Pc(n,e,t){n.splice(n.length?1+Math.floor(t()*n.length):0,0,e)}function Dc(n,e,t){let i=Vt[e];return{type:n,group:e,side:t,phase:i,move:Ti[n],night:!!i.night}}function Vc({move:n},e){let[t,i]=n.window.zone;return n.answer==="center"?e>t&&e<i?0:e<.5?-1:1:e<t?-1:e>i?1:0}function zc({move:n,side:e},t,i){let U=n.window;return n.answer==="counter"?t>-U.gap?"\u5931":t>-U.sharp?"\u7D76":t>-U.counter?"\u96AA":null:t>U.open||t<-U.late||i!==(n.answer==="center"?0:-e)?"\u5931":t<-U.over?"\u5E73":t<=U.edge?"\u7D76":t<=U.risk?"\u96AA":"\u5E73"}function Zc({move:n},e){return n.fake?null:e>n.window.open?Ri.early:e<-n.window.late?Ri.late:Ji.missed}function Kc({cuts:n,direction:e},t){let i=[];for(let U=0;U<n;U++){let s=e.filter(a=>a!==i[U-1]);i.push(s[Math.floor((t*7+(U+1)**2*.618)%1*s.length)])}return i.map(U=>U*Math.PI/4)}function sa(n,e){let t=Math.abs(n-e)%(Math.PI*2);return t>Math.PI&&(t=Math.PI*2-t),t<ai.angle}function $p(n,e=!1){let[t,i]=e?ai.tap:ai.swipe,U=e?Math.abs(n):n;return U<=t?"\u7D76":U<=i?"\u96AA":"\u5E73"}function ra(n,e,t,i){let U=n===e?$p(i?t:t/e,i):void 0;return{hit:n,n:e,tier:U}}var Yi={};Rt(Yi,{enter:()=>Sp,exit:()=>Rp,update:()=>_p});function Ep(n,e){let{S:t,stage:i,timing:U,now:s,left:a}=n;if(n.act||n.bad||t.t<Math.max(.25,U.hit-U.ring-.1))return;let r=s(),{answer:c,window:o}=r.move,l=Vc(r,e),u=zc(r,a(),l);if(u===null)return;if(u==="\u5931"){n.bad={message:Zc(r,a())},c==="counter"&&(U.caught=Math.max(t.t,U.hit),i.hit.whiff(U.caught-t.t+Bn.swing)),c==="center"&&a()>0&&i.hit.parry(a()),c==="opposite"&&i.hit.hop(l,a());return}if(n.act=u,r.teach||(t.leads[t.i]=a()),c==="counter")return U.thrust=t.t,i.hit.thrust();n.warp=Math.max(1,a()/o.warp);let h=a()/n.warp;c==="center"?i.hit.parry(h):i.hit.hop(-r.side,h)}function aa(n,e){let{S:t,stage:i,now:U,best:s}=n,a=U();t.marks[t.i]=e,t.crack=(a.phase.need-t.deck.length)/a.phase.need;let r=ea(a,e);n.keep=na(a,e)&&r>=s.score,n.keep&&(s.score=r),i.attack.grade(a,e),n.act&&n.go("recoil")}function Sp(n,e){let{S:t,stage:i,now:U,learned:s}=n,a=U(),{move:r,phase:c}=a;t.t=-e,t.slow=1,n.act=n.bad=null,n.warp=1,a.teach=!s.has(a.type),s.add(a.type);let o=Qt.poses[(t.i*7+a.group)%Qt.poses.length],l=(a.teach?r.teachRear:r.rear)*c.pace,u=(a.teach?r.teachRun:r.run)*(a.night?Qt.nightSpeed:1);return n.timing={rear:l,hit:l+u,run:u,ring:.8*c.pace+.1,trick:Bn},i.attack.prepare(a,o,!t.i&&!t.round),{tap:h=>Ep(n,h),rate:()=>t.slow}}function _p(n,e){let{S:t,now:i,act:U,bad:s,timing:a,left:r,stage:c,go:o,next:l}=n,u=i(),h=u.move.window,d=u.move.answer==="counter",g=n.warp;if(t.slow=1,u.teach&&!U&&!s){if(d)!t.marks[t.i]&&r()<-h.gap-.01&&(g=.22);else{let p=r()-.1;p<.12&&(g=Math.max(.012,p/.12*.5))}g<.6&&(t.slow=.2)}let v=t.t;t.t+=e*g,c.attack.advance(u,a,t.t,v,e,U,s),d?s?t.t>=a.caught+Bn.hit&&o("miss"):U?t.t>=a.thrust+Bn.thrust&&aa(n,U):!t.marks[t.i]&&t.t>=a.hit+h.counter?aa(n,"\u5E73"):t.marks[t.i]&&t.t>a.hit+h.release&&l():U&&t.t>=a.hit?aa(n,U):!U&&t.t>a.hit+(s?0:h.late)&&o("miss")}function Rp(n){n.warp=1}var ns={};Rt(ns,{enter:()=>Ry,exit:()=>Iy,update:()=>Ty});_t();function Ry(n){let{S:e,stage:t,act:i,best:U}=n,{move:s,night:a,phase:r,side:c}=n.now();t.remember();let o=i==="\u7D76"&&!a,l=o&&!e.deck.length,u=l?.46:s.recover*r.pace,h={side:c,tier:i,night:a,hot:o,flow:l,end:u,portrait(){n.keep&&(U.snap={...t.take(),...Ss[s.still]})}};return n.reaction=h,n.show=t.play(Mn[s.show],h),{rate:()=>Te(.7,1,ae(.1,.4,e.h))}}function Ty({show:n,S:e,stage:t,reaction:i,next:U},s){n.update(s),t.guard.flash(i,e.h),e.h>i.end&&U()}function Iy(n){n.show.cancel(),!n.reaction.night&&!n.reaction.flow&&n.stage.guard.clearFlash(),n.reaction=null}var xr={};Rt(xr,{enter:()=>by,exit:()=>Ay,update:()=>Fy});function by(n){let{S:e,stage:t}=n,{teach:i,type:U,side:s,night:a,move:r}=n.now(),c;i||(e.marks[e.i]="\u5931",c=--e.lives,Pc(e.deck,U,Math.random)),t.remember(),n.show=t.play(Mn.miss,{side:s,night:a,life:c,ink:r.fake?Bn.ink:0,message:n.bad?n.bad.message:Ri.late})}function Fy({S:n,show:e,go:t,next:i},U){e.update(U),n.h>1.05&&(n.marks[n.i]?i():t("play",.1))}function Ay(n){n.show.cancel()}var is={};Rt(is,{enter:()=>ky,exit:()=>Oy,update:()=>Ny});function Fo({S:n,stage:e,chain:t,feed:i}){let U=n.cut;n.cut=null,t.index++,t.hit++,t.sum+=i?U.t-U.dur/1.2:U.t,t.wait=.13,t.early=!1,e.chain.slash(U,++n.cuts,i?null:Qn(t.hit))}function Ao(n,e){let{S:t,stage:i,chain:U,feed:s}=n;t.cut=null,i.text.reset(),i.chain.fail(Rs),i.audio.play("cue",0,.5,.6),t.combos[n.now().group]=ra(U.hit,U.plan.cuts,U.sum,s),U.reason=e,U.wait=.63}function ky(n){let{S:e,stage:t,feed:i}=n,{side:U,night:s,phase:a,group:r}=n.now(),{combo:c,armor:o}=a,l=i?c.feed:c;e.crack=0,e.cut=null;let u=Kc({...c,...l},e.seed+r*.37),h=n.chain={index:0,sum:0,hit:0,wait:.8,plan:l,early:!1};t.chain.begin(u,i),t.remember(),n.show=t.play(Mn.break,{side:U,night:s,armor:o});let d=()=>h.index>0&&h.index<l.cuts&&!h.reason;return{canSwipe:()=>!!e.cut||d(),tap(g,v){!i||!e.cut||(t.chain.near(g,v)?Fo(n):e.cut.t>.15&&Ao(n,Ji.missed))},swipe(g){i||(e.cut?sa(g,e.cut.ang)?Fo(n):Ao(n,Ji.wrong):d()&&sa(g,u[h.index])&&(h.early=!0))}}}function Ny(n,e){let{S:t,stage:i,feed:U,learned:s,chain:a,show:r}=n,{phase:c,group:o}=n.now(),{plan:l,index:u}=a;if(r.update(e),a.reason){i.chain.draw(null,!1,e),i.chain.tell(a.reason,e,.62),a.wait-=e,a.wait<=0&&n.leave(!0);return}if(t.cut){let h=t.cut;h.t+=e,i.chain.draw(h,h.teach,e),h.t>h.dur&&Ao(n,Ji.late);return}if(t.h>.35&&i.chain.draw(null,!1,e),a.wait-=e,!(a.wait>0))if(u<l.cuts){let h=!U&&!s.has("cut");h&&s.add("cut"),t.cut=i.chain.point(u,h?ai.firstLimit:l.limit,h),i.hit.coil(t.cut.ang),a.early&&Fo(n)}else if(u===l.cuts){a.index++,a.wait=.5;let h=ra(a.hit,l.cuts,a.sum,U);t.combos[o]=h,h.tier&&n.go("ult",h.tier)}else n.leave()}function Oy(n){n.show.cancel(),n.stage.chain.hide(),n.S.cut=null,n.chain=null}var Mr={};Rt(Mr,{enter:()=>Cy,exit:()=>qy,update:()=>Ly});function Cy(n,e){let{stage:t,S:i,best:U}=n,{side:s,phase:a}=n.now(),r={...a.ultimate,side:s,tier:e,sd:Math.random()<.5?1:-1,k:e==="\u7D76"?1.2:e==="\u96AA"?1:.8,portrait(){let c=ta(a,e);c<U.score||(U.score=c,U.snap={...t.take(),crop:r.crop,lift:r.lift,haze:r.haze,open:r.open})}};return n.special=r,t.special.start(r),n.show=t.play(r.timeline,r),{rate:()=>i.h<r.wind?.22:r.still?.03:1}}function Ly({S:n,stage:e,show:t,special:i,leave:U},s){t.update(s),n.h-i.peak>i.end&&U()}function qy(n){n.show.cancel(),n.stage.special.close(),n.stage.audio.hush(n.now().phase.bed,.3),n.special=null}var ko={};Rt(ko,{enter:()=>Hy,exit:()=>Py,update:()=>Gy});function Hy(n){n.stage.remember(),n.show=n.stage.play(Mn.dawn,{})}function Gy({broken:n,show:e,regroup:t},i){e.update(i*(n?4:1)),e.time>1.12&&t()}function Py({show:n,stage:e}){n.cancel(),e.sky.dawnEnd()}var No={};Rt(No,{enter:()=>Dy,exit:()=>zy,update:()=>Vy});function Dy(n){var i;let{power:e}=Qt,t=Mn[(i=e==null?void 0:e.show)!=null?i:"dusk"];n.stage.remember(),n.show=n.stage.play(t,{power:e}),n.until=Math.max(...t.map(U=>U.to))-.05}function Vy({broken:n,show:e,until:t,S:i,regroup:U},s){i.night=!0,e.update(s*(n&&!Qt.power?6:1)),e.time>t&&U()}function zy({show:n}){n.cancel()}var ss={};Rt(ss,{enter:()=>Zy,exit:()=>Jy,update:()=>Ky});function Ou({stage:n,progress:e,shelf:t,face:i},U,s){let a=Math.ceil(t.length/4),r=t.findIndex(u=>u.id===U),c=0;function o(){if(r>=0)return n.album.show({progress:e,beast:t[r],page:r,pages:t.length});let u=t.slice(c*4,c*4+4);n.album.show({progress:e,cards:u,page:c,pages:a,total:t.length,won:t.filter(h=>h.known(e)).length})}function l(u){r<0?c=(c+u+a)%a:r=(r+u+t.length)%t.length,o()}return o(),{tap(u,h){let d=n.album.at(u,h);if(d){if(d.fight)return i(d.fight);if(d.turn)return l(d.turn);if(d.back&&r<0)return s();d.back&&(c=Math.floor(r/4)),r=t.findIndex(g=>g.id===d.look),o()}},swipe(u){Math.abs(Math.cos(u))>.7&&l(Math.cos(u)<0?1:-1)}}}function Zy(n){var p;let{S:e,stage:t,best:i,begin:U,face:s,progress:a,save:r,line:c}=n,o=e.lives?[]:n.rest(),l=Fc(e.beats,e.marks,e.combos,e.lives,o,n.feed,e,Math.random);e.said.push(l.line,l.know[0]);let u=qc(a,ci.id,l);r();let h=l.won&&qU(a,c),d=h&&h!==ci.id?()=>s(h):U,g={r:l,total:jr,snap:i.snap,items:Ac(e.beats,e.marks,e.combos),fail:(p=Ti[l.next[2]])==null?void 0:p.fail,fresh:u,ahead:d!==U,done:99};n.page=g,e.res=l,e.round++,t.audio.hush(0,.5),t.text.fade();let v=()=>{g.leaf=null,t.album.hide()};return{tap(f,y){if(g.leaf)return g.leaf.tap(f,y);!t.ready()||e.h<=g.done+.5?e.h>1.2&&(e.h=Math.max(e.h,9)):t.card.asks(f,y)?g.leaf=Ou(n,u&&ci.id,v):d()},swipe:f=>{var y;return(y=g.leaf)==null?void 0:y.swipe(f)},canSwipe:()=>!!g.leaf}}function Ky({S:n,stage:e,page:t}){!t.leaf&&e.card.show(t,n.h)&&(t.done=n.h)}function Jy(n){n.stage.album.hide(),n.stage.card.hide(),n.stage.audio.hush(1.6,1.5),n.page=null}var Wy={play:Yi,recoil:ns,miss:xr,break:is,ult:Mr,dawn:ko,dusk:No,card:ss};function Cu(n,{progress:e,save:t,line:i,shelf:U}){let{learned:s}=e,a={round:0,slow:1,said:[]},r=()=>a.beats[a.i],c=()=>E.timing.hit-a.t,o,l;function u($,S){o==null||o.exit(E),E.show=null,a.mode=$,a.h=0,o=Wy[$],l=o.enter(E,S)}function h($,S=0){a.night=!!Vt[$].night,a.side=a.first&&Vt[$].fixed?-a.side:Math.random()<.5?-1:1,a.beats.push(Dc(a.deck.shift(),$,a.side)),a.i=a.beats.length-1,u("play",S)}function d($=E.feed){E.feed=$,o==null||o.exit(E),o=null;let S=!CU.every(I=>s.has(I));Object.assign(a,{seed:S?.2:Math.random(),first:S,side:1,beats:[],deck:Ua(0,S,Math.random),marks:[],leads:[],seconds:0,combos:[],cuts:0,crack:0,lives:Qt.lives,res:null,cut:null}),E.best={score:-1,snap:null},n.reset(),h(0,S?.5:.15)}async function g($){E.facing||(E.facing=!0,await n.turn(await LU($)),E.facing=!1,d())}function v(){if(!a.lives)return u("card");if(a.marks[a.i]!=="\u5931"&&!a.deck.length)return u("break");h(r().group)}function p($=!1){E.broken=$;let S=Vt[r().group+1];u(S?S.night?"dusk":"dawn":"card")}function f(){let $=r().group+1;a.deck=Ua($,a.first,Math.random),n.regroup(),h($)}function y(){return[...a.deck,...Vt.slice(r().group+1).flatMap($=>$.deck)]}function m(){return o===Yi||o===ns||o===xr}function x($){var w,T;let S=n.card.staged,I=n.start($,{phase:r().phase,active:m(),breaking:o===is,h:a.h,crack:a.crack,remaining:a.crack===1?"\u7532\u7834":"\u9918"+Qn(Math.round((1-a.crack)*r().phase.need))+"\u7532",night:a.night});o!==Yi&&(a.h+=I),o!==ss&&(a.seconds+=$),o.update(E,I);let M=o===is||o===ns;n.end($,I,{frozen:S,card:o===ss,night:a.night,tilt:o===Yi,rate:(T=(w=l==null?void 0:l.rate)==null?void 0:w.call(l))!=null?T:1,reacting:M||o===Mr,follow:M,h:a.h})}let E={S:a,stage:n,feed:!1,learned:s,progress:e,save:t,line:i,shelf:U,now:r,left:c,rest:y,go:u,next:v,leave:p,regroup:f,begin:d,face:g};return{S:a,step:x,now:r,left:c,begin:d,face:g,feed:()=>E.feed,key:()=>E.timing,tap($=.5,S=.3){var I;n.audio.unlock(),(I=l==null?void 0:l.tap)==null||I.call(l,$,S)},swipe($){var S;E.feed||(S=l==null?void 0:l.swipe)==null||S.call(l,$)},canSwipe:()=>{var $;return!!(($=l==null?void 0:l.canSwipe)!=null&&$.call(l))}}}var Lu="./a/surf-AG3QI66F.png";Be();yt();_t();var Zu=.856;function Ku(n,e,t){let i={value:Array.from({length:3},()=>new Ze(0,0,1,0))},U=new we($n,new $e({transparent:!0,depthTest:!1,depthWrite:!1,blending:Ft,blendSrc:vt,blendDst:at,blendSrcAlpha:At,blendDstAlpha:at,uniforms:{uSurf:{value:n},uInk:{value:e.ink},uWave:i,uAsp:t.uAsp,uTime:t.uTime,uNightK:t.uNightK},vertexShader:"varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Je+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform sampler2D uSurf; uniform vec4 uWave[3]; uniform float uAsp,uTime,uNightK;
        // x \u6A2A\u79FB\uFF0Cy \u6D6A\u9876\u5728\u753B\u91CC\u591A\u9AD8\uFF0Cz \u671D\u54EA\u8FB9\uFF0Cw \u521A\u62CD\u5230\u65F6\u6700\u4EAE\uFF0C\u9000\u4E0B\u53BB\u5C31\u6697
        vec4 wave(vec2 P,vec4 w,float depth){
          float h=1.-(w.y-P.y)/${Zu};
          float lean=(h-.45)*(h-.45)*step(.45,h);
          float u=.5+w.z*((P.x/max(1.,uAsp/.54))-w.x)/${Zu}-lean*(.16-.30*w.w);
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
        }`}));U.frustumCulled=!1,U.renderOrder=t.art.surf,U.visible=!1;function s({timeline:r},c,o){let{from:l,to:u,hit:h,height:d,side:g,keep:v=0,x:p=0}=c,f=r.filter(S=>S.track===c.track).indexOf(c)%3,y=ae(l,h,o),m=ae(h+.1,Math.min(u,h+.46),o)*(1-v),x=y*(1-m)*(1-ae(u-(v?.42:.01),u,o)),E=y*(1-.85*ae(h+.2,h+.55,o)),$=(2.03+d*x)/13.43;i.value[f].set(p+g*(.05-.16*(1-y)+.03*m),x>.001?$:0,g,E),U.visible=i.value.some(S=>S.y>.12)}function a(){U.visible=!1,i.value.forEach(r=>r.set(0,0,1,0))}return{sheet:U,rise:s,ebb:a,uWave:i}}var Ju="./a/ink-LG7H5XPC.jpg";var Wu="./a/silk-GMH4LQA4.png";var Bu="./a/far-P2DLLNPR.jpg";var Yu="./a/cliff-l-F66MRJQ7.jpg";var Qu="./a/cliff-r-YL2BQPYU.jpg";var Xu="./a/rock-JJJZH64B.jpg";Be();yt();var ju=`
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
`;var eh=[768,1568],vn=Math.PI/180,th={neck:[0,0],hand:[0,0],bone:[0,0]},Sn=(n,e,t)=>Math.min(t,Math.max(e,n)),$r=n=>(n=Sn(n,0,1))*n*(3-2*n),zi=([n,e])=>[n-eh[0],eh[1]-e],Zi=([n,e],[t,i],U)=>{let s=Math.cos(U),a=Math.sin(U);return[t+(n-t)*s-(e-i)*a,i+(n-t)*a+(e-i)*s]},En=(n,e)=>Math.atan2(e[1]-n[1],e[0]-n[0]),rs=(n,e)=>Math.hypot(e[0]-n[0],e[1]-n[1]),as=n=>Math.atan2(Math.sin(n),Math.cos(n)),n2=140,i2=72;function nh(n,e,t){let i=e*vn;return n*Math.cos(i)-Math.sin(i)*i2*t*Math.max(0,1-(n/n2)**2)}function ih(n,[e,t]){let i=(n-e)*vn,U=Math.cos(e*vn),s=Math.sin(e*vn),a=Math.cos(i),r=Math.sin(i)*t;return[a*U-r*s,a*s+r*U]}function Uh(n){var c;let e={};for(let[o,l]of Object.entries(n.bodies)){let u=zi(l.hip),h=zi(l.neck);e[o]={...l,hip:u,neck:h,armR:zi(l.armR),armL:zi(l.armL),lean:(En(u,h)-Math.PI/2)/vn,tall:h[1]-u[1]}}let t={};for(let[o,l]of Object.entries(n.arms)){let[u,h,d,g]=[l.at,l.elbow,l.wrist,l.grip].map(zi),v=Math.sign(as(En(u,h)-En(u,g)))||1;t[o]={parts:l.parts,right:(c=l.parts[2])==null?void 0:c.startsWith("handR"),held:l.held*vn,at:u,elbow:h,wrist:d,grip:g,bend:v,a:rs(u,h),b:rs(h,g),fore:En(h,g)}}let i=["L","R"].map(o=>({part:"leg"+o,foot:zi(n.foot[o]),knee:zi(n.foot["knee"+o])})),U={neck:[0,0],tip:[0,0],root:[0,0],grip:[0,0],shoulder:[0,0],elbow:[0,0]};function s(o,l,u,h){let d=En(o,l),g=En(u,h),v=rs(u,h)/rs(o,l),p=Sn(1/Math.sqrt(v),.86,1.12),f=Math.cos(d),y=Math.sin(d),m=Math.cos(g),x=Math.sin(g);return(E,$)=>{let S=((E-o[0])*f+($-o[1])*y)*v,I=(-(E-o[0])*y+($-o[1])*f)*p;return[u[0]+S*m-I*x,u[1]+S*x+I*m]}}function a(o,l,u,h,d,g,v=th.bone){let{parts:p,at:f,elbow:y,grip:m,bend:x,fore:E}=l,$=l.a+v[0],S=l.b+v[1],I=Math.max(rs(u,h),Math.abs($-S)+4),M=Math.max(1,I/(($+S)*.992));$*=M,S*=M;let w=En(u,h),T=Math.acos(Sn(($*$+I*I-S*S)/(2*$*I),-1,1)),O=$*Math.cos(T),k=$*Math.sin(T)*x*g,R=[u[0]+O*Math.cos(w)-k*Math.sin(w),u[1]+O*Math.sin(w)+k*Math.cos(w)],N=s(y,m,R,h);if(p[2]){let L=as(En(R,h)-E),C=d===null?0:Sn(as(d-l.held-L),-.75,.75)*.55;d!==null&&l.right&&(U.fist=C),o(p[2],(q,H)=>Zi(Zi([q+h[0]-m[0],H+h[1]-m[1]],h,L),h,C))}return p[1]&&o(p[1],N),o(p[0],s(f,y,u,R)),R}function r(o,l,u,h,d,g=th){var le;let v=e[o.body],p=e[(le=o.legs)!=null?le:o.body],[f,y]=o.at,m=[o.hip[0]+f,o.hip[1]+y],x=(o.lean-v.lean)*vn,[E,$]=o.twist,S=(X,Ue)=>{let P=(Ue-v.hip[1])/v.tall,Se=$r(P+20/v.tall),de=Sn(P,0,1),xe=(v.neck[0]-v.hip[0])*de,ge=xe+nh(X-v.hip[0]-xe,E+($-E)*de,1-de**4),[Qe,ie]=Zi([ge,Ue-v.hip[1]],[0,0],x*(.12+.88*Se));return[Qe+m[0]+g.neck[0]*de,ie+m[1]+g.neck[1]*de]},I=S(...v.armR),M=S(...v.armL),w=ih(o.hand[0],o.plane),T=[0,1].map(X=>I[X]+w[X]*o.hand[1]+g.hand[X]),O=ih(o.sword,o.plane),k=Math.hypot(...O),R=Math.atan2(O[1],O[0]),N=Math.max(.2,k)*o.len;U.grip=T,U.tip=[T[0]+Math.cos(R)*d.tip*N,T[1]+Math.sin(R)*d.tip*N],U.root=[T[0]+Math.cos(R)*d.edge*N,T[1]+Math.sin(R)*d.edge*N],Object.assign(U,{way:R,shoulder:I,hip:m});let L=()=>{let X=Math.cos(R),Ue=Math.sin(R);h(null,(P,Se)=>[T[0]+P*N*X-Se*Ue,T[1]+P*N*Ue+Se*X])},C=()=>U.elbow=a(h,t[o.arm],I,T,R,o.flex,g.bone),q=()=>{let X=o.hold?[T[0]-Math.cos(R)*d.butt*N,T[1]-Math.sin(R)*d.butt*N]:[M[0]+Math.cos(o.off[0]*vn)*o.off[1],M[1]+Math.sin(o.off[0]*vn)*o.off[1]];a(h,t[o.rest],M,X,o.hold?R:null,1)};o.over||L(),o.rest&&q(),o.over||C();let{kneel:H}=p;H||i.forEach((X,Ue)=>{let P=[X.foot[0]+o.feet[Ue*2]+f,X.foot[1]+o.feet[Ue*2+1]+y],Se=[m[0]+(Ue?46:-46)*Math.cos(E*vn),m[1]-60],de=En(X.foot,X.knee),xe=En(P,Se),ge=Sn(as(xe-de)*.92,-.8,.8)+o.toe[Ue]*vn;h(X.part,(Qe,ie)=>{let b=$r((ie-30)/170),[_,J]=Zi([P[0]+Qe-X.foot[0],P[1]+ie-X.foot[1]],P,ge*b+o.toe[Ue]*vn*(1-b)),te=$r((ie-185)/120);return[_+(Se[0]-_)*te*.72,J-te*26]})});let{hip:A}=p,G=f+(o.feet[0]+o.feet[2])/2,W=y+Math.min(o.feet[1],o.feet[3])*.8,V=m[1]-y-A[1],z=x*.16;h("skirt"+p.tag,(X,Ue)=>{let P=Sn((A[1]-Ue)/(A[1]-150),0,1.12),Se=P**1.35,de=(X-A[0])/420,xe=Sn(Math.abs(de),0,1),[ge,Qe]=Zi([nh(X-A[0],E*Sn(1-Se,0,1),1),Ue-A[1]],[0,0],z*(1-Se)),ie=H?1:1-Sn(V/900,-.2,.2)*Se,b=Se*(.35+.65*xe),_=Math.sin(u*2.3-X*.011+P*2)*9*Se*xe+Math.sin(u*3.7-X*.021+Ue*.01)*4*Se*xe,J=o.feet[de>0?2:0]-(o.feet[0]+o.feet[2])/2,te=ge*ie+m[0]+(G+A[0]-m[0])*Se*(H?0:.75)+J*Se*xe*.9+l.x*b,ne=Qe+m[1]+((W-y)*Se-V*Se*(H?1:.86))+l.y*b*(.4+.6*xe)+_;return H||(ne=Math.max(ne,W+8+60*P*0)),[te,ne]});let ee=S(...v.neck);U.neck=ee;let oe=o.head*vn;h("head"+v.tag,(X,Ue)=>{let P=Sn((v.neck[0]-50-X)/160,0,1),[Se,de]=Zi([X-v.neck[0],Ue-v.neck[1]],[0,0],oe);return[ee[0]+Se-l.x*P*.1,ee[1]+de+Math.sin(u*5-X*.03)*7*P-l.y*P*.1]});let Z=t[o.arm],re=Sn(as(En(I,T)-En(Z.at,Z.grip)),-.9,.9)*.22;return h("torso"+v.tag,(X,Ue)=>{let P=Math.hypot(X-v.armR[0]-20,Ue-v.armR[1]+10),Se=$r(1-P/120),[de,xe]=S(X,Ue);return Se>0?Zi([de,xe],[I[0]-60,I[1]-20],re*Se):[de,xe]}),o.over&&(L(),C()),U}return{solve:r,out:U,bodies:e,arms:t}}var Er=1500,os=2.52/1400,U2=22,sh=`attribute vec2 aux; varying vec2 v; varying vec2 k; varying vec2 w; invariant gl_Position;
void main(){ v=uv; k=aux; w=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position.z-=aux.y*.0004*gl_Position.w; }`,rh="varying vec2 v,k,w; uniform sampler2D t,uItem; vec3 pick(){ return k.x<.5?texture2D(t,v).rgb:texture2D(uItem,v).rgb; }";function ah({map:n,item:e,atlas:t,thing:i,tex:U,art:s,u:a}){var C,q;let r=Uh(t),c=new Float32Array(Er*3),o=new Float32Array(Er*2),l=new Float32Array(Er*2),u=new Uint16Array(Er*6),h=new ft,d=(H,A)=>new gt(H,A).setUsage(Di);h.setAttribute("position",d(c,3)),h.setAttribute("uv",d(o,2)),h.setAttribute("aux",d(l,2)),h.setIndex(d(u,1));let g={t:{value:n},uItem:{value:e},uInk:{value:U.ink},uLine:{value:2},uGlow:{value:1},uRes:a.uRes,uHit:a.uHit,uNight:a.uNight,uDawn:a.uDawn,uRift:a.uRift},v={side:et,transparent:!0,blending:Ft,blendSrc:vt,blendDst:at,blendSrcAlpha:At,blendDstAlpha:at,uniforms:g,vertexShader:sh},p=new we(h,new $e({...v,depthFunc:Eo,fragmentShader:rh+`uniform float uLine; void main(){ vec3 c=pick(); float a=c.b; if(a<.02) discard; vec3 q=c/max(a,.02);
        gl_FragColor=vec4(q.r,q.g*uLine,0.,1.)*a; }`})),f=new we(h,new $e({side:et,transparent:!0,depthWrite:!1,depthFunc:yU,blending:Ft,blendSrc:At,blendDst:vt,blendSrcAlpha:vt,blendDstAlpha:vt,uniforms:g,vertexShader:sh,fragmentShader:Je+ju+rh+`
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
          gl_FragColor=vec4(0.,0.,0.,a*g*nightAt(gl_FragCoord.xy/uRes,uRes.x/uRes.y)); }`}));p.renderOrder=s.man,f.renderOrder=s.man+s.gildOffset,p.frustumCulled=f.frustumCulled=!1,p.add(f);let y=0,m=0,x=0;function E(H,A,[G,W],V,z){let[ee,oe,Z,re]=H,le=y;x++;for(let X=0;X<=W;X++)for(let Ue=0;Ue<=G;Ue++){let P=Ue/G,Se=X/W,[de,xe]=V(ee+(Z-ee)*P,oe+(re-oe)*Se);c[y*3]=de*os,c[y*3+1]=(xe+U2)*os,c[y*3+2]=0,o[y*2]=A[0]+(A[2]-A[0])*P,o[y*2+1]=1-(A[1]+(A[3]-A[1])*Se),l[y*2]=z,l[y*2+1]=x,y++}for(let X=0;X<W;X++)for(let Ue=0;Ue<G;Ue++){let P=le+X*(G+1)+Ue,Se=P+G+1;u[m++]=P,u[m++]=Se,u[m++]=P+1,u[m++]=P+1,u[m++]=Se,u[m++]=Se+1}}let[$,S]=i.size,[I,M]=i.grip,w=[-I,M,$-I,M-S],T={tip:$-I-8,edge:(C=i.edge)!=null?C:96,butt:(q=i.butt)!=null?q:44},O={};for(let[H,A]of Object.entries(t.parts)){let[G,W,V,z]=A.box;O[H]=[G-768,1568-W,V-768,1568-z]}let k=(H,A)=>{if(H===null)return E(w,[0,0,1,1],[6,1],A,1);let G=t.parts[H];E(O[H],G.uv,G.grid,A,0)};function R(H,A,G,W){y=m=x=0;let V=r.solve(H,A,G,k,T,W);return N(m),V}function N(H){for(let A of Object.values(h.attributes))A.needsUpdate=!0;h.index.needsUpdate=!0,h.setDrawRange(0,H)}return{man:p,uniforms:g,shape:R,show:N,joints:(H,A,G,W)=>r.solve(H,A,G,()=>{},T,W),arms:r.arms,geometry:h,pos:c,uv:o,aux:l,index:u,count:()=>[y,m]}}var s2={at:2,hip:2,lean:1,twist:2,head:1,hand:2,sword:1,len:1,plane:2,off:2,feet:4,toe:2,flex:1,veil:1,glow:1,size:1},r2=["body","arm","rest","hold","over","face"],Go={line:n=>n,in:n=>n*n*n,out:n=>1-(1-n)**3,soft:n=>n*n*(3-2*n),snap:n=>1-(1-n)**5,back:n=>1+2.4*(n-1)**3+1.4*(n-1)**2},a2={lean:"chest",hand:"arm",plane:"arm",off:"arm",flex:"arm",sword:"sword",len:"sword",head:"head"},o2={hip:[0,.85],chest:[.03,.92],arm:[.06,.97],sword:[.11,1],head:[0,1]},c2={hip:[0,.9],chest:[.03,.95],arm:[.06,1],sword:[.09,1],head:[0,1]},ch=(n,[e,t])=>Math.min(1,Math.max(0,(n-e)/(t-e)));function l2(n,e){return Object.fromEntries(Object.entries(n==="snap"?c2:o2).map(([i,U])=>[i,Go[i==="head"?"soft":n](ch(e,U))]))}var qo=(n,e)=>n+Math.round((e-n)/360)*360;function u2(n,e){let t=r=>qo(r.sword-r.hand[0],0),i=t(e)-t(n),[U,s]=[-360,0,360].map(r=>{let c=qo(n.hand[0],e.hand[0])+r;return[c,e.sword-(e.hand[0]-c)-i]}).sort((r,c)=>a(r)-a(c))[0];function a([r,c]){return Math.abs(e.sword-c)+Math.abs(e.hand[0]-r)/2}n.hand[0]=U,n.sword=s}var Sr=n=>Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Array.isArray(t)?t.slice():t]));function Ho(n){let{feet:e,toe:t}=n;return Object.assign(Sr(n),{at:[-n.at[0],n.at[1]],hip:[-n.hip[0],n.hip[1]],lean:-n.lean,twist:[-n.twist[0],-n.twist[1]],head:-n.head,hand:[180-n.hand[0],n.hand[1]],sword:180-n.sword,plane:[-n.plane[0],n.plane[1]],off:[180-n.off[0],n.off[1]],feet:[-e[2],e[3],-e[0],e[1]],toe:[-t[1],-t[0]],flex:Math.cos((180-n.hand[0]-195)*Math.PI/180)>.5?-1:1,face:-n.face})}function h2(n){var i;let e={},{base:t}=n;for(let[U,s]of Object.entries(n)){if(U==="base")continue;let a=t,r=s.keys.map(o=>a={...a,e:"soft",...o}),c=typeof((i=s.trail)==null?void 0:i[0])=="number"?[s.trail]:s.trail;e[U]={...s,trail:c,keys:r},r.forEach((o,l,u)=>o.prev=l&&u[l-1].face!==o.face?Ho(u[l-1]):u[l-1])}return{base:{...t},acts:e}}var f2=.16,Co=[46,-60],Lo=[-210,217];function d2(n,e,t,i,U){let s=(l,u)=>[l.at[0]+l.hip[0]+(u?Co[0]:-Co[0]),l.at[1]+l.hip[1]+Co[1]],a=(l,u)=>l.at[0]+l.feet[u*2]+Lo[u],r=[0,1].map(l=>a(t,l)-a(e,l)),c=Math.abs(r[0])>=Math.abs(r[1])?0:1,o=Math.abs(r[1-c])>6;r.forEach((l,u)=>{let h=Go.soft(ch(i,U<f2?u===c?[0,.9]:[.1,1]:o?u===c?[.06,.58]:[.46,1]:[.08,.94]));if(Math.abs(l)<1)return void(n.feet[u*2]=a(e,u)+l*h-n.at[0]-Lo[u]);let d=s(e,u),g=s(t,u),v=s(n,u),p=[[a(e,u)-d[0],-d[1]],[a(t,u)-g[0],-g[1]]],[f,y]=p.map(([k,R])=>Math.atan2(k,-R)),[m,x]=p.map(k=>Math.hypot(...k)),E=f+(y-f)*h,$=Math.sin(Math.PI*h)*Math.min(44,Math.abs(l)*.32),S=m+(x-m)*h-$,I=[0,1].map(k=>(d[k]-v[k])*(1-h)+(g[k]-v[k])*h),M=Math.min(1,Math.abs(l)/120),w=a(e,u)+l*h,T=w+(v[0]+I[0]+Math.sin(E)*S-w)*M,O=$+(v[1]+I[1]-Math.cos(E)*S-$)*M;n.feet[u*2]=T-n.at[0]-Lo[u],n.feet[u*2+1]=h>0&&h<1?Math.max($*.5,O):0,n.toe[u]+=Math.sin(Math.PI*h)*Math.min(12,Math.abs(l)*.1)*(u?1:-1)})}var oh=({at:n,feet:e})=>!n[1]&&!e[1]&&!e[3];function lh(n,e=[]){let{base:t,acts:i}=h2(n),U=Sr({...t,body:t.body}),s=Sr(U),a=null,r=0,c=1,o=null,l=0;function u(v,{lead:p,then:f,coil:y=0}={}){let m=i[v];if(!m)throw Error("\u52A8\u4F5C\u8868\u91CC\u6CA1\u6709 "+v);if(l&&a===m&&!y)return void(l=0);a=m,g.name=v,r=0,o=f,l=y,c=p===void 0?1:m.beat/Math.max(.017,p);let[x]=m.keys;s=U.face===x.face?Sr(U):Ho(U),u2(s,x),s.off[0]=qo(s.off[0],x.off[0])}function h(){var T,O;let{keys:v}=a,p=v.findIndex(k=>k.t>=r);p<0&&(p=v.length-1);let f=v[p],y=p?f.prev:s,m=p?v[p-1].t:0,x=f.t>m?Math.min(1,(r-m)/(f.t-m)):1,E=Go[f.e](x),$=l2(f.e,x);for(let[k,R]of Object.entries(s2)){let N=$[(T=a2[k])!=null?T:"hip"];if(R===1)U[k]=y[k]+(f[k]-y[k])*N;else for(let L=0;L<R;L++)U[k][L]=y[k][L]+(f[k][L]-y[k][L])*(k==="twist"&&L?$.chest:N)}oh(y)&&oh(f)&&d2(U,y,f,x,(f.t-m)/(l?a.keys[0].t/l:r<a.beat?c:1));let S=e.includes(f.body),I=(O=y.legs)!=null?O:y.body,M=(k,R,N)=>e.includes(k)===S?.5:S?R:N,w=(S||e.includes(y.body)?E:$.arm)>=M(y.body,.3,.68)?f:y;for(let k of r2)U[k]=w[k];U.legs=E>=M(I,.85,.22)?f.body:I}function d(v){if(a){if(l){let[p]=a.keys;return r=Math.min(p.t,r+v*p.t/l),h()}r+=v*(a.beat&&r<a.beat?c:1),h(),r>=a.keys[a.keys.length-1].t&&(o!=null?o:a.then)&&u(o!=null?o:a.then)}}let g={name:null,now:U,play:u,step:d,has:v=>!!i[v],flip:()=>Object.assign(U,Ho(U)),get time(){return r},get edge(){var p,f;let v=l?null:(p=a==null?void 0:a.trail)==null?void 0:p.find(([y,m])=>r>=y&&r<=m);return v?(f=v[2])!=null?f:1:0}};return g}Be();yt();var cs=56,p2=.12,m2=8;function uh(n,e,t){let i=new Float32Array(cs*6),U=new Float32Array(cs*8),s=new ft;s.setAttribute("position",new gt(i,3).setUsage(Di)),s.setAttribute("aux",new gt(U,4).setUsage(Di));let a=[];for(let h=0;h<cs-1;h++)a.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2);s.setIndex(a);let r=new we(s,new $e({...dt,side:et,depthTest:!1,uniforms:{uInk:{value:n.ink},uNight:t},vertexShader:"attribute vec4 aux; varying vec4 v; void main(){ v=aux; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Je+`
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
        gl_FragColor=vec4(0.,a*mix(.86,.45,uNight),0.,a*mix(1.35,.74+.36*core,uNight)); }`}));r.renderOrder=e.arc,r.frustumCulled=!1,r.visible=!1;let c=[];function o(h,d,g){let v=c[1];v&&Math.hypot(h[0]-v.tip[0],h[1]-v.tip[1])<p2&&c.shift(),c.unshift({tip:h,root:d,gain:g,age:0}),c.length>cs&&(c.length=cs)}function l(h,d){for(let p of c)p.age+=h/d;for(;c.length&&c[c.length-1].age>=1;)c.pop();if(r.visible=c.length>1,!r.visible)return;let g=0,v=c.map((p,f)=>g+=f?Math.hypot(p.tip[0]-c[f-1].tip[0],p.tip[1]-c[f-1].tip[1]):0);for(let p=0;p<c.length;p++){let f=c[p],y=p*6,m=p*8;i[y]=f.tip[0],i[y+1]=f.tip[1],i[y+3]=f.root[0],i[y+4]=f.root[1],U[m]=0,U[m+4]=1,U[m+1]=U[m+5]=f.age,U[m+2]=U[m+6]=f.gain,U[m+3]=U[m+7]=v[p]/Math.max(g,.5)}for(let p=0;p<m2;p++)for(let f of[0,1,3,4]){let y=i[f];for(let m=6+f;m<(c.length-1)*6;m+=6){let x=i[m];i[m]=(y+2*x+i[m+6])/4,y=x}}s.attributes.position.needsUpdate=s.attributes.aux.needsUpdate=!0,s.setDrawRange(0,(c.length-1)*6)}function u(){c.length=0,r.visible=!1}return{mesh:r,add:o,update:l,clear:u,path:c}}var hh=n=>JSON.parse(JSON.stringify(n)),g2=1/960,v2=.16;function fh({g:n,maps:e,tex:t,art:i,u:U,weapon:s,acts:a,atlas:r,thing:c}){let o=ah({map:e.fig,item:e.item,atlas:r,thing:c,tex:t,art:i,u:U}),{man:l}=o,u=uh(t,i,U.uNight),h=Object.keys(r.bodies).filter(q=>r.bodies[q].kneel),d=lh(a,h);n.add(l,u.mesh),l.position.set(.35,-4.4,11),u.mesh.position.z=11;let g={x:0,y:0,vx:0,vy:0},v={neck:[0,0],hand:[0,0],bone:[0,0]},p=hh(v),f=0,y=null,m=0,x=null,E=0,$=1,S=([q,H])=>[l.position.x+q*os*l.scale.x,l.position.y+(H+22)*os*l.scale.y];function I(q){q!==$&&d.flip(),$=q}function M(){let q=$*d.now.face;q*l.scale.x<0&&(g.x*=-1,g.vx*=-1,x=null),l.scale.set(q*d.now.size,d.now.size,1)}function w(q){let{at:H,hip:A,feet:G}=d.now,W=H[0]+A[0]+(G[0]+G[2])*.2,V=H[1]+A[1];if(x&&q>0){let z=Math.max(-90,Math.min(90,W-x[0])),ee=Math.max(-70,Math.min(70,V-x[1]));g.vx-=z*9,g.vy-=ee*6,g.vx+=(-g.x*120-g.vx*9)*q,g.vy+=(-g.y*150-g.vy*11)*q,g.x=Math.max(-190,Math.min(190,g.x+g.vx*q)),g.y=Math.max(-90,Math.min(150,g.y+g.vy*q))}x=[W,V]}function T(q){f=Math.max(0,f-q/v2);let H=f*f*(3-2*f);for(let A in v)p[A].forEach((G,W)=>p[A][W]=v[A][W]*H)}function O(q){let H={body:d.now.body,arm:d.now.arm,face:d.now.face};d.step(q),T(q);let{now:A}=d;if(H.face!==A.face)return f=0,void T(0);if(H.body===A.body&&H.arm===A.arm)return;let G=Z=>hh(o.joints(Z,g,m,p)),W=G({...A,...H}),V=G(A),[z,ee]=[o.arms[H.arm],o.arms[A.arm]];f=1;for(let Z of[0,1]){v.neck[Z]=p.neck[Z]+W.neck[Z]-V.neck[Z];let[re,le]=Z?[ee.b,z.b]:[ee.a,z.a];v.bone[Z]=Math.min(re*.1,p.bone[Z]+le-re)}T(0);let oe=G(A);for(let Z of[0,1])v.hand[Z]=p.hand[Z]+W.grip[Z]-oe.grip[Z];T(0)}function k(){M(),o.uniforms.uGlow.value=d.now.glow,y=o.shape(d.now,g,m,p)}function R(q){let H=q;for(;H>1e-6;){let A=d.edge?Math.min(g2,H):H;H-=A,m+=A,O(A),w(A),d.edge&&!E&&u.clear(),E=d.edge,d.edge&&(M(),y=o.joints(d.now,g,m,p),u.add(S(y.tip),S(y.root),d.edge)),u.update(A,.2)}k()}function N(){u.clear(),Object.assign(g,{x:0,y:0,vx:0,vy:0}),x=null,d.play("ready"),d.step(9),f=0,T(0),k()}N();function L(){let{pos:q,uv:H,aux:A,index:G,count:W}=o,[V,z]=W();return{pos:q.slice(0,V*3),uv:H.slice(0,V*2),aux:A.slice(0,V*2),index:G.slice(0,z),path:u.path.map(ee=>({...ee}))}}function C(q){for(let H of["pos","uv","aux","index"])o[H].set(q[H]);o.show(q.index.length),u.path.splice(0,99,...q.path),u.update(0,1)}return{names:{bodies:Object.keys(r.bodies),arms:Object.keys(r.arms)},take:L,put:C,man:l,figure:o,trail:u,film:d,carry:p,face:I,tick:R,act:d.play,rest:N,get facing(){return Math.sign(l.scale.x)},tip:q=>q.set(...S(y.tip),l.position.z+.2),grip:q=>q.set(...S(y.grip),l.position.z+.2),neck:q=>q.set(...S(y.neck),l.position.z)}}Be();yt();var dh="varying vec2 v; varying vec2 q; uniform vec4 uCrop; uniform float uTime,uSway; void main(){ q=uv; v=uCrop.xy+uv*uCrop.zw; vec3 p=position; p.x+=uSway*sin(uTime*1.3+position.y*3.)*uv.y*uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",y2=(n,e,t,i,U,s)=>{let a=new we(s!=null?s:new Jt(t,i).translate(0,i/2,0),new $e({side:et,transparent:!0,depthWrite:!1,depthTest:!!U.solid,blending:Ft,blendSrc:At,blendDst:vt,blendSrcAlpha:vt,blendDstAlpha:vt,uniforms:{t:{value:n},uInk:{value:e.ink},uCrop:{value:new Ze(...U.crop||[0,0,1,1])},uTime:U.time||{value:0},uSway:{value:0},uG:{value:U.gold},uNightK:U.night,uMist:{value:U.mist||0}},vertexShader:dh,fragmentShader:Je+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v,q; uniform sampler2D t; uniform float uG,uMist,uNightK; void main(){ if(uNightK<=0.) discard; vec3 c=texture2D(t,v).rgb; float n=ink(q*1.7).b; float a=c.b*sst(uMist*.6,uMist*1.6+.01,q.y); gl_FragColor=vec4(0.,0.,0.,a*uG*min(1.,uNightK*3.)*sst(.85,.15,c.r/max(c.b,.05))*(.55+.6*n)); }`}));return a.renderOrder=U.ro+U.gildOffset,a.frustumCulled=!1,a};function _r(n,e,t,i,U,s,a,r={}){var o,l;let c=new we(new Jt(t,i).translate(0,i/2,0),new $e({side:et,transparent:!0,depthWrite:!1,depthTest:!!r.solid,blending:Ft,blendSrc:vt,blendDst:at,blendSrcAlpha:At,blendDstAlpha:at,uniforms:{t:{value:n},uInk:{value:e.ink},uCrop:{value:new Ze(...r.crop||[0,0,1,1])},uK:{value:(o=r.k)!=null?o:1},uL:{value:(l=r.line)!=null?l:1},uTime:r.time||{value:0},uSway:{value:r.sway||0},uMist:{value:r.mist||0},uG:{value:r.gold||0}},vertexShader:dh,fragmentShader:Je+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v,q; uniform sampler2D t; uniform float uK,uL,uMist,uTime,uG; void main(){ vec3 c=texture2D(t,v).rgb; float a=c.b;
      if(uMist>0.){ float n=ink(q*vec2(.5,.3)+vec2(uTime*.004,.2)).r; a*=sst(uMist*(.2+n*1.1)-.12,uMist*(.2+n*1.1)+.22,q.y); }
      gl_FragColor=vec4(c.r*uK, c.g*uL, 0., 1.)*vec4(vec3(a/max(c.b,.02)),a); }`}));return r.gold&&c.add(y2(n,e,t,i,r,r.shareGeometry?c.geometry:null)),c.position.set(U,s,a),c.frustumCulled=!1,c.renderOrder=r.ro,c.matrixAutoUpdate=!0,c}function ph(n,e,t,i){let{art:U}=t,s=new qt,a=t.uTime,r=t.uNightK;s.add(_r(n.far,e,14.5,4.6,0,-8.2,-10,{ro:U.far,gildOffset:U.gildOffset,k:.95,line:.9,mist:.35,gold:.13,time:a,night:r}),_r(n.cliffR,e,5.2,6.3,3.35,-10,-4,{ro:U.cliffR,gildOffset:U.gildOffset,k:.95,line:1.2,mist:.4,gold:.16,time:a,night:r}),_r(n.cliffL,e,2.25,6.85,-3.05,-8.1,4,{ro:U.cliffL,solid:!0,gildOffset:U.gildOffset,k:1.05,line:1.4,mist:.3,gold:.2,time:a,night:r}),_r(n.rock,e,7.6,1.92,.1,-5.8,11,{ro:U.rock,gildOffset:U.gildOffset,k:1,line:1.3,gold:.22,night:r}));let[c,o,l,u]=s.children,h=(g,v=0)=>{let p=Math.max(0,g-.462)*.3443,f=v*.6887;c.position.x=40*f,l.position.x=-3.05-26*p+26*f,o.position.x=3.35+34*p+34*f,u.position.x=.1+19*f,c.scale.x=Math.max(1,g/.48),u.scale.x=Math.max(1,g/.555)},d=i(s);return Object.assign(d,{g:s,fit:h})}var Do={};Rt(Do,{hush:()=>k2,names:()=>b2,play:()=>A2,prepare:()=>Po,sleep:()=>N2,unlock:()=>F2});var mh="./a/amb-MSRUSPBW.mp3";var gh="./a/swim-2PIJUIC6.mp3";var vh="./a/cue-NPODYENQ.mp3";var yh="./a/lunge-6OGBTDO6.mp3";var xh="./a/parry-SZOJK7IN.mp3";var Mh="./a/gold-IRSSX7RK.mp3";var wh="./a/night-3O3Q6RGN.mp3";var $h="./a/dawn-TOPJ46OC.mp3";var Eh="./a/miss-EWZWVIET.mp3";var _h={amb:mh,swim:gh,cue:vh,lunge:yh,parry:xh,gold:Mh,night:wh,dawn:$h,miss:Eh},I2={swim:1.3,cue:1.1,lunge:1.25,parry:1,gold:1.6,night:1.5,dawn:1.9,miss:1.1},b2=Object.keys(_h),Vn,pt,us={},ls={},Ln,Sh;function Rh(){let n=window.AudioContext||window.webkitAudioContext;return n?new n({latencyHint:"interactive"}):null}async function Po(){try{Vn=Rh(),(Vn==null?void 0:Vn.state)==="running"&&Vn.suspend()}catch{}await Promise.all(Object.entries(_h).map(async([n,e])=>{ls[n]=await(await fetch(e)).arrayBuffer(),await Th(n)}))}async function Th(n){let e=pt!=null?pt:Vn;if(!e||!ls[n])return;let t=ls[n];ls[n]=null,us[n]=await e.decodeAudioData(t),n==="amb"&&Ih()}function Ih(){if(!pt||!Ln||!us.amb||Sh)return;Sh=!0;let n=pt.createBufferSource();n.buffer=us.amb,n.loop=!0,n.connect(Ln),n.start(),Ln.gain.linearRampToValueAtTime(1.6,pt.currentTime+1.5)}function F2(){if(pt){pt.state==="suspended"&&pt.resume();return}pt=Vn!=null?Vn:Rh(),pt&&(Vn=null,pt.resume(),Ln=pt.createGain(),Ln.gain.value=0,Ln.connect(pt.destination),Ih(),Object.keys(ls).forEach(Th))}function A2(n,e=0,t=1,i=1){if(!pt||!us[n])return;let U=pt.createBufferSource(),s=pt.createGain();U.buffer=us[n],s.gain.value=(I2[n]||1)*t,U.playbackRate.value=i,U.connect(s),s.connect(pt.destination),U.start(pt.currentTime+e)}function k2(n,e){Ln&&(Ln.gain.cancelScheduledValues(pt.currentTime),Ln.gain.setValueAtTime(Ln.gain.value,pt.currentTime),Ln.gain.linearRampToValueAtTime(n,pt.currentTime+e))}function N2(n){pt&&(n?pt.suspend():pt.resume())}Be();yt();function bh(n,e){let t=new we($n,new $e({depthTest:!1,depthWrite:!1,uniforms:{uInk:{value:n.ink},uTime:e.uTime,uAsp:e.uAsp,uSun:e.uSun,uStorm:e.uStorm,uBanks:e.uBanks,uNightK:e.uNightK},vertexShader:"varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,.9999,1.); }",fragmentShader:Je+`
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
    }`}));return t.frustumCulled=!1,t.renderOrder=e.art.sky,t}function Fh(n,e,t){let i=new qt;for(let U of t){let s=(a,r,c)=>{let o=new we(new Jt(U.w,U.h),new $e({...a,uniforms:{uInk:{value:n.ink},uTime:e.uTime,uK:{value:U.k},uS:{value:U.seed},uV:{value:U.v}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Je+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uTime,uK,uS,uV; void main(){ vec2 p=v*vec2(1.,${(U.h/U.w).toFixed(3)}); vec2 w=ink(p*.6+uS+uTime*.002).rg-.5; float n=ink(p*.8+w*.22+vec2(uTime*uV,uS)).r*.7+ink(p*1.9-w*.1+vec2(uTime*uV*1.7,uS)).g*.32; vec2 vv=v+(w*.42+(ink(p*2.6+uS).gr-.5)*.16)*vec2(1.,1.6); vec2 c=abs(vv-.5)*2.; float e=1.-sst(.15,1.,length(c)); float m=sst(.30,.62,n*.42+e*.62)*sst(0.,.18,e)*sst(1.,.8,abs(v.x-.5)*2.)*sst(1.,.8,abs(v.y-.5)*2.); ${r} }`}));return o.position.set(U.x,U.y,U.z),o.renderOrder=c,o.frustumCulled=!1,o};i.add(s(Vi,"m*=uK; gl_FragColor=vec4(m*.96,m,m,m*.9);",U.ro))}return i}Be();yt();Rr();var O2=n=>{let e=new an;return e.wrapS=e.wrapT=n,e.minFilter=qi,e.anisotropy=4,e},_n=(n,e)=>new Promise((t,i)=>{let U=new Image;U.onload=async()=>{var s;await((s=U.decode)==null?void 0:s.call(U).catch(i)),n.image&&n.dispose(),n.image=U,n.needsUpdate=!0,t()},U.onerror=()=>i(Error("\u56FE\u6CA1\u4E0B\u5230\uFF1A"+e)),U.src=e});function Ah(n,e,t){let i=new XU({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"});i.outputColorSpace=kn,i.autoClear=!1;let U=(u,h)=>Object.fromEntries(u.map(d=>[d,O2(h)])),s=U(["ink","silk","head","glyph"],WU),a=U(["far","cliffL","cliffR","rock","fig","water","item"],mn),r={art:e,text:t,uTime:{value:0},uBurst:{value:new K},uCrack:{value:new K},uHurt:{value:0},uHurtS:{value:.3},uScar:{value:new Array(9).fill(-1)},uRegrow:{value:0},uCore:{value:0},uOpen:{value:1},uLook:{value:new Ke(0,-.12)},uAsp:{value:.46},uSun:{value:new Ke(.235,.845)},uBanks:{value:new Ze},uBlade:{value:new K(.5,.5,0)},uStorm:{value:.5},uNightK:{value:0},uHud:{value:new Ze(.124,.944,1,.944)}},c=new Mi,o=new en(38,.46,1,120),l=new wr(i,s);return{renderer:i,tex:s,maps:a,shared:r,scene:c,cam:o,paint:l,u:l.u}}function kh(n,e,t){let i=new Zn(n,[.2,.7,.45].map((s,a)=>({p:[0,-.02*a,0],d:[-1,.34-.24*a,.1],len:1.45-.22*a,w:.062,wave:.55,bend:[0,.22,0],stiff:1.6,kind:4,seed:s})),e);i.mesh.renderOrder=e.art.scarf,i.mesh.material.depthTest=!1,t.add(i.mesh);let U=new Mt;return{scarf:i,scarfM:U}}Be();yt();function Tr(n,e,t){let i={value:new Ze},U={value:0},s={value:0},a={value:0},r=new we(new Jt(1,1),new $e({...dt,depthTest:!1,uniforms:{t:{value:n.glyph},uR:i,uA:U,uRed:s,uGold:a},vertexShader:"varying vec2 v; uniform vec4 uR; void main(){ v=uR.xy+uv*uR.zw; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform sampler2D t; uniform float uA,uRed,uGold; void main(){ if(uA<=0.) discard; float a=texture2D(t,v).a*uA; gl_FragColor=vec4(0.,a*(1.-max(uRed,uGold)*.9),a*uRed*1.4,a*uGold*1.3); }"}));r.renderOrder=t,r.frustumCulled=!1;let c="";return{m:r,uA:U,uRed:s,uGold:a,get text(){return c},forget:()=>c="",set(o,l=.5){if(o===c)return;c=o;let u=e.g[o];if(!u){console.error("\u5B57\u56FE\u7F3A "+o+"\uFF0C\u5148\u8DD1 uv run tools/bake_glyph.py"),i.value.set(0,0,0,0);return}let[h,d,g,v]=u;i.value.set(h/e.w,1-(d+v)/e.h,g/e.w,v/e.h),r.scale.set(l*g/v,l,1)}}}Be();function Ir(){let n=document.createElement("canvas"),e=n.getContext("2d"),t=new mr(n);t.generateMipmaps=!1,t.minFilter=nn,t.colorSpace=Un,t.premultiplyAlpha=!0;let i=new Mi,U={value:0},s=new we(new Jt(2,2),new $e({transparent:!0,depthTest:!1,depthWrite:!1,blending:Ft,blendSrc:vt,blendDst:at,uniforms:{t:{value:t},uA:U},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"varying vec2 v; uniform sampler2D t; uniform float uA; void main(){ gl_FragColor=texture2D(t,v)*uA; }"}));s.frustumCulled=!1,i.add(s);let a={scene:i,uA:U,g:e,W:390,H:844,size(r,c,o){a.W=r,a.H=c,n.width=o,n.height=Math.round(o*c/r),t.dispose()},draw(r,{x:c,y:o,k:l}={x:0,y:0,k:1}){let u=n.width/a.W;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,n.width,n.height),e.setTransform(u*l,0,0,u*l,u*c,u*o),r(e,a.W,a.H),t.needsUpdate=!0}};return a}function br(n,e,t){let i=document.createElement("canvas"),U=i.getContext("2d"),s=new Set,a=(l,u,h,d,g,v=1)=>{let p=e.g[l];if(s.add(l),!p)return 0;let[f,y,m,x]=p,E=d*m/x;return i.width=m,i.height=x,U.globalCompositeOperation="source-over",U.drawImage(n.image,f,y,m,x,0,0,m,x),U.globalCompositeOperation="source-in",U.fillStyle=g,U.fillRect(0,0,m,x),t.globalAlpha=v,t.drawImage(i,u,h,E,d),t.globalAlpha=1,E};return{word:a,row:(l,u,h,d,g,v=1,p=-.12)=>{for(let f of l)u+=f===" "?d*.5:a(f,u,h,d,g,v)+d*p;return u},wide:(l,u,h=-.12)=>l.reduce((d,g)=>d+(g===" "?u*.5:0)+(g===" "?0:1)*u*(e.g[g]||[0,0,0,1])[2]/(e.g[g]||[0,0,0,1])[3]+(g===" "?0:u*h),0),seal:(l,u,h,d,g,v)=>{let p=Math.round(l*13+u*7)%97+3,f=()=>(p=p*16807%2147483647)/2147483647;t.beginPath();let y=[],m=h*.035;for(let x=0;x<7;x++)y.push([l+h*x/7,u+m*f()]);for(let x=0;x<7;x++)y.push([l+h-m*f(),u+d*x/7]);for(let x=0;x<7;x++)y.push([l+h-h*x/7,u+d-m*f()]);for(let x=0;x<7;x++)y.push([l+m*f(),u+d-d*x/7]);y.forEach((x,E)=>E?t.lineTo(...x):t.moveTo(...x)),t.closePath(),g&&(t.fillStyle=g,t.fill()),v&&(t.strokeStyle=v,t.lineWidth=Math.max(1,Math.min(h,d)*.056),t.stroke())},printed:s,has:l=>!!e.g[l]}}function Nh(n,e,{ranks:t,han:i,groups:U,words:s},{r:a,step:r,stamped:c,list:o,failure:l,fresh:u,ahead:h},d,g,v){let{word:p,seal:f,row:y,wide:m}=e,x=Math.min(d/390,g/844),E=d*v.x,$=g*(1-v.y),S=d*v.w,I=a.rank!==0,M=I?"#faedcc":"#20180f",w=a.rank>=2?"#edd18a":I?"#fff0bf":"#681d10",T="#9b3223",O=z=>[...i(z)].map(ee=>ee+"@50"),k=(z,ee)=>[...z].map(oe=>oe===" "?oe:oe+ee),R=(z,ee,oe,Z,re=M,le=1)=>{Z*=x,y(z,ee-(m(z,Z)+.12*Z)/2,$+oe*x,Z,re,le)},N=(z,ee,oe,Z,re,le)=>R([z+"@50"],ee,oe,Z,re,le);if(r>=13){let z=64*x,ee=$-z-9*x;f(E+9*x,ee,z,z,a.rank===3?"#a27a31":a.rank<0?"#62574a":T),p((a.rank<0?"\u6B98":t[a.rank])+"@150",E+10*x,ee-4*x,z*1.1,"#fff2cd")}if(r>=14){let z=k(a.line,"@90"),ee=Math.min(68,68*S/(m(z,68*x)+8*x));R(z,E+S*.5,40-ee/2,ee,a.won?w:M),R(k(a.by,"@36"),E+S*.5,72,21,M,.75);let[oe,Z,re]=a.know;R(k(oe,"@50"),E+S*.5,101,27,w),R(k(Z&&Z+" ","@36").concat(k(re,"@36")),E+S*.5,127,20,M,.75),R(a.fact.map(le=>le===" "?le:le+"@50"),E+S*.5,156,22)}let L=S/U;for(let z=0;z<U;z++){let ee=o.filter(le=>le.g===z),oe=1.8,Z=Math.min(19*x,L/(ee.length+oe)),re=E+(z+.5)*L-(ee.length-1+oe)*Z/2;for(let le of ee){let Ue=o.indexOf(le)<c&&le.t,P=Ue==="\u7D76",Se=P||Ue==="\u96AA",de=P?"#d5ac58":Se?T:null,xe=P?"#261707":Se?"#fff2d1":M,ge=le.ult?oe*Z:Z;n.globalAlpha=Ue?Ue==="\u5931"||le.broken?.7:1:.35,f(re+Z*.06,$+183*x,ge-Z*.12,Z*.88,de,de?null:M),Ue&&R([Ue+"@58"],re+ge/2,182,Z/x,xe,n.globalAlpha),n.globalAlpha=1,re+=ge}}if(r<15)return null;let[C,q,H]=a.next,A;C==="more"?A=["\u518D\u5F97@50",...O(q),"\u5206@50",...H==="\u6EFF\u767E"?["\u6EFF\u767E@50"]:["\u5165@50",H+"@50","\u54C1@50"]]:C==="clean"?A=["\u4E00\u62DB\u4E0D\u5931 \u4FBF\u5165\u9038\u54C1@50"]:C==="full"?A=["\u7121\u53EF\u5FA9\u52A0@50"]:A=[l+"@50"],a.won&&(A=[...O(a.score),"\u5206@50"," ",...A]),R(A,d/2,205,23,M,.9);let G=(z,ee,oe,Z)=>{f(ee-67*x,$+233*x,134*x,36*x,oe,oe?null:M),N(z,ee,236,29,Z)},W=a.rank===3?"#966c24":T,V=h?s.next:s.again;return a.feed?(G(V,d/2,W,"#fff1ce"),null):(G(V,d/2-77*x,W,"#fff1ce"),u?G(s.fresh,d/2+77*x,"#d5ac58","#261707"):G(s.open,d/2+77*x,null,M),N("\u5C71\u6D77\u7D93\u5716\u9451",d/2,276,21,M,.9),[d/2+10*x,$+233*x,134*x,36*x])}var Rn={x:.075,y:.375,w:.85,h:.565};function Oh(n,e,t){let i,U=Ir(),s=br(n,e,U.g),a=null,r=[],c={top:0,bottom:0,left:0,right:0},o={x:0,y:0,k:1},l=-1,u=0,h={},d=null,g=(f,y,m)=>{U.size(f,y,m),v()};function v(){let{top:f,bottom:y,left:m,right:x,cramped:E}=c,{W:$,H:S}=U,I=$*(1-m-x),M=S*(1-f-y),w=S*.04,T=S*(1-Rn.y)+(E?258:302)*Math.min($/390,S/844);o.k=Math.min(1,M/(T-w),I/($*.9)),o.x=$*m+(I-o.k*$)/2,o.y=Math.max(0,S*f-o.k*w),l>=0&&p()}function p(){s.printed.clear(),U.draw((f,y,m)=>{d=Nh(f,s,t,{r:a,step:l,stamped:u,list:r,failure:i,...h},y,m,Rn)},o)}return{scene:U.scene,fit(f){c=f,v()},pic:()=>[o.x/U.W+o.k*Rn.x,1-o.y/U.H-o.k*(1-Rn.y),o.k*Rn.w,o.k*Rn.h],asks(f,y){let[m,x,E,$]=d!=null?d:[0,0,-99,0],S=(f*U.W-o.x)/o.k-m,I=((1-y)*U.H-o.y)/o.k-x;return S>-3&&S<E+20&&I>-14&&I<$+14},printed:s.printed,uA:U.uA,size:g,show(f,y,m,x){h=x,a=f,r=y,i=m,u=0,l=0,p()},to(f,y){f===l&&y===u||(l=f,u=y,p())},get list(){return r},get n(){return r.length},get k(){return u},get step(){return l},hide(){l=-1,U.uA.value=0}}}var Ch="./a/glyph-LIPSSBBL.png";var Lh={w:2048,h:600,g:{"\u3007@64":[8,8,78,78],"\u4E00@64":[92,8,78,78],"\u4E03@64":[176,8,78,78],"\u4E09@64":[260,8,78,78],"\u4E0A@64":[344,8,78,78],"\u4E0B@64":[428,8,78,78],"\u4E0D@64":[512,8,78,78],"\u4E18@64":[596,8,78,78],"\u4E2D@64":[680,8,78,78],"\u4E43@64":[764,8,78,78],"\u4E4B@64":[848,8,78,78],"\u4E58@64":[932,8,78,78],"\u4E5D@64":[1016,8,78,78],"\u4E8B@64":[1100,8,78,78],"\u4E8C@64":[1184,8,78,78],"\u4E94@64":[1268,8,78,78],"\u4EAE@64":[1352,8,78,78],"\u4EBA@64":[1436,8,78,78],"\u4EE5@64":[1520,8,78,78],"\u4F86@64":[1604,8,78,78],"\u5165@64":[1688,8,78,78],"\u516B@64":[1772,8,78,78],"\u516D@64":[1856,8,78,78],"\u5171@64":[1940,8,78,78],"\u5176@64":[8,92,78,78],"\u5185@64":[92,92,78,78],"\u518D@64":[176,92,78,78],"\u51F6@64":[260,92,78,78],"\u51FA@64":[344,92,78,78],"\u5206@64":[428,92,78,78],"\u5230@64":[512,92,78,78],"\u52A9@64":[596,92,78,78],"\u5317@64":[680,92,78,78],"\u5341@64":[764,92,78,78],"\u5357@64":[848,92,78,78],"\u53BB@64":[932,92,78,78],"\u53C8@64":[1016,92,78,78],"\u53E3@64":[1100,92,78,78],"\u53EF@64":[1184,92,78,78],"\u540D@64":[1268,92,78,78],"\u5410@64":[1352,92,78,78],"\u541B@64":[1436,92,78,78],"\u541E@64":[1520,92,78,78],"\u54C1@64":[1604,92,78,78],"\u56DB@64":[1688,92,78,78],"\u56DE@64":[1772,92,78,78],"\u5716@64":[1856,92,78,78],"\u571F@64":[1940,92,78,78],"\u5728@64":[8,176,78,78],"\u5883@64":[92,176,78,78],"\u5916@64":[176,176,78,78],"\u591A@64":[260,176,78,78],"\u5927@64":[344,176,78,78],"\u5929@64":[428,176,78,78],"\u5938@64":[512,176,78,78],"\u597D@64":[596,176,78,78],"\u5999@64":[680,176,78,78],"\u5B50@64":[764,176,78,78],"\u5BE2@64":[848,176,78,78],"\u5C24@64":[932,176,78,78],"\u5C3E@64":[1016,176,78,78],"\u5C40@64":[1100,176,78,78],"\u5C45@64":[1184,176,78,78],"\u5C71@64":[1268,176,78,78],"\u5DF2@64":[1352,176,78,78],"\u5DF4@64":[1436,176,78,78],"\u5E1D@64":[1520,176,78,78],"\u5E74@64":[1604,176,78,78],"\u5F62@64":[1688,176,78,78],"\u5F8C@64":[1772,176,78,78],"\u5F97@64":[1856,176,78,78],"\u5FA9@64":[1940,176,78,78],"\u5FC3@64":[8,260,78,78],"\u6027@64":[92,260,78,78],"\u606F@64":[176,260,78,78],"\u61C9@64":[260,260,78,78],"\u6230@64":[344,260,78,78],"\u6240@64":[428,260,78,78],"\u624D@64":[512,260,78,78],"\u62DB@64":[596,260,78,78],"\u6545@64":[680,260,78,78],"\u6578@64":[764,260,78,78],"\u65B0@64":[848,260,78,78],"\u65B9@64":[932,260,78,78],"\u65F1@64":[1016,260,78,78],"\u660E@64":[1100,260,78,78],"\u662F@64":[1184,260,78,78],"\u6666@64":[1268,260,78,78],"\u66F0@64":[1352,260,78,78],"\u6700@64":[1436,260,78,78],"\u6709@64":[1520,260,78,78],"\u670D@64":[1604,260,78,78],"\u672A@64":[1688,260,78,78],"\u6771@64":[1772,260,78,78],"\u6975@64":[1856,260,78,78],"\u6B63@64":[1940,260,78,78],"\u6B73@64":[8,344,78,78],"\u6BBA@64":[92,344,78,78],"\u6C34@64":[176,344,78,78],"\u6CE8@64":[260,344,78,78],"\u6D77@64":[344,344,78,78],"\u70BA@64":[428,344,78,78],"\u7121@64":[512,344,78,78],"\u71ED@64":[596,344,78,78],"\u7236@64":[680,344,78,78],"\u725B@64":[764,344,78,78],"\u7280@64":[848,344,78,78],"\u7281@64":[932,344,78,78],"\u72C0@64":[1016,344,78,78],"\u7378@64":[1100,344,78,78],"\u749E@64":[1184,344,78,78],"\u7528@64":[1268,344,78,78],"\u75BE@64":[1352,344,78,78],"\u75C5@64":[1436,344,78,78],"\u767E@64":[1520,344,78,78],"\u76EE@64":[1604,344,78,78],"\u76F4@64":[1688,344,78,78],"\u773C@64":[1772,344,78,78],"\u7791@64":[1856,344,78,78],"\u795E@64":[1940,344,78,78],"\u7AE0@64":[8,428,78,78],"\u7D05@64":[92,428,78,78],"\u7D93@64":[176,428,78,78],"\u7FFC@64":[260,428,78,78],"\u800C@64":[344,428,78,78],"\u80FD@64":[428,428,78,78],"\u8179@64":[512,428,78,78],"\u8207@64":[596,428,78,78],"\u8352@64":[680,428,78,78],"\u84C4@64":[764,428,78,78],"\u8655@64":[848,428,78,78],"\u86A9@64":[932,428,78,78],"\u86C7@64":[1016,428,78,78],"\u884C@64":[1100,428,78,78],"\u897F@64":[1184,428,78,78],"\u898B@64":[1268,428,78,78],"\u8996@64":[1352,428,78,78],"\u8AAC@64":[1436,428,78,78],"\u8B01@64":[1520,428,78,78],"\u8B02@64":[1604,428,78,78],"\u8B5C@64":[1688,428,78,78],"\u8C61@64":[1772,428,78,78],"\u8D64@64":[1856,428,78,78],"\u8EAB@64":[1940,428,78,78],"\u8FD4@64":[8,512,78,78],"\u901A@64":[92,512,78,78],"\u9038@64":[176,512,78,78],"\u90ED@64":[260,512,78,78],"\u9451@64":[344,512,78,78],"\u9589@64":[428,512,78,78],"\u958B@64":[512,512,78,78],"\u964D@64":[596,512,78,78],"\u9670@64":[680,512,78,78],"\u9685@64":[764,512,78,78],"\u96BB@64":[848,512,78,78],"\u96E8@64":[932,512,78,78],"\u9752@64":[1016,512,78,78],"\u9762@64":[1100,512,78,78],"\u98A8@64":[1184,512,78,78],"\u98DF@64":[1268,512,78,78],"\u9996@64":[1352,512,78,78],"\u9AA8@64":[1436,512,78,78],"\u9AD4@64":[1520,512,78,78],"\u9EC3@64":[1604,512,78,78],"\u9ED1@64":[1688,512,78,78],"\u9F8D@64":[1772,512,78,78]}};var P2=ut({"../../assets/book/bashe.jpg":()=>Promise.resolve().then(()=>ln(qh())),"../../assets/book/yinglong.jpg":()=>Promise.resolve().then(()=>ln(Hh())),"../../assets/book/zhulong.jpg":()=>Promise.resolve().then(()=>ln(Gh()))});var AU=350,Ph=690,Dh=371/258,Ht="#faedcc",kU="#edd18a",hs="#9b3223",Vh=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>t(Error("\u56FE\u6CA1\u4E0B\u5230\uFF1A"+n)),i.src=n});function zh(n,e){let t=Ir(),i={},U=br(i,Lh,t.g),s={},a={top:0,bottom:0,left:0,right:0},r={x:0,y:0,k:1},c=null,o=[],l=I=>[...I].map(M=>M===" "?M:M+"@64"),u=(I,M)=>U.wide(l(I),M)+.12*M,h=(I,M,w,T,O,k)=>U.row(l(I),M,w,T,O,k),d=(I,M,w,T,O,k)=>h(I,M-u(I,T)/2,w,T,O,k),g=(I,M,w,T,O,k)=>[...I].forEach((R,N)=>d(R,M,w+N*T*.98,T,O,k));function v(I,M,w,T){U.seal(...I,w,T),o.push([I,M])}function p(I,M,w,T){I.beginPath(),I.moveTo(M-6*T,w-9),I.lineTo(M+7*T,w),I.lineTo(M-6*T,w+9),I.lineWidth=3,I.strokeStyle=Ht,I.stroke()}async function f(I){s[I]=null;let{default:M}=await P2(`../../assets/book/${I}.jpg`);s[I]=await Vh(M),c&&$()}function y(I,M,w,T,O,k){let R=k*Dh;I.fillStyle="#0d1518",I.fillRect(T,O,k,R),M in s||f(M),I.globalAlpha=w?1:.13,s[M]&&I.drawImage(s[M],T,O,k,R),I.globalAlpha=1,I.lineWidth=1.5,I.strokeStyle=w?"#b9934a":"#5d6a69",I.strokeRect(T-4,O-4,k+8,R+8)}function m(I,{progress:M,cards:w,total:T,won:O}){d(n.title,AU/2,-2,42,kU),d(n.all+e(T)+n.won+e(O),AU/2,44,20,Ht,.8),w.forEach((k,R)=>{let N=8+R%2*176,L=80+(R>>1)*284,C=k.known(M);y(I,k.id,C,N,L,158),h(k.name,N,L+235,31,C?kU:Ht,C?1:.6),h(k.source,N+u(k.name,31)+6,L+243,19,Ht,C?.8:.5),!C&&k.fight(M)?(v([N+38,L+92,82,45],{fight:k.id},hs),d(n.fight,N+79,L+97,28,Ht)):C||d(n.shut,N+79,L+101,24,Ht,.75),o.push([[N,L,158,262],{look:k.id}])})}function x(I,{progress:M,beast:w}){let T=w.known(M);if(y(I,w.id,T,6,6,236),g(w.name,306,4,50,T?kU:Ht,T?1:.6),g(w.source,306,24+w.name.length*49,23,Ht,.8),w.fight(M)&&(v([270,318,76,45],{fight:w.id},hs),d(n.fight,308,324,27,Ht)),!T)return d(n.closed,AU/2,440,25,Ht,.8);w.traits.forEach(([R,N],L)=>{let C=368+L*31;U.seal(4,C,27,27,hs),d(R,17.5,C+1,21,Ht),h(N,42,C,24,Ht)});let O=368+w.traits.length*31+7,{power:k}=w;k&&(U.seal(4,O,342,42,null,kU),U.seal(10,O+7,54,28,hs),d(n.power,37,O+8,23,Ht),h(k.name,74,O+4,32,kU),h(k.does,144,O+8,24,Ht),O+=53),w.lore.forEach((R,N)=>d(R,AU/2,O+N*23,19,kU,k?R.includes(k.quote)?1:.6:.85)),I.fillStyle="rgba(13,21,24,.72)",I.fillRect(6,317,236,6+236*Dh-317),d(w.best(M),124,320,20,Ht)}function E(I){let{beast:M,page:w,pages:T}=c;if(M?x(I,c):m(I,c),v([0,650,88,38],{back:!0},hs),d(n.back,44,653,26,Ht),!(T<2)){d(e(w+1)+n.of+e(T),164,655,23,Ht,.85);for(let O of[-1,1]){let k=O<0?226:292;v([k,650,58,38],{turn:O},null,Ht),p(I,k+29,669,O)}}}function $(){o=[],U.printed.clear(),i.image&&t.draw(E,r)}function S(){let{W:I,H:M}=t,{top:w,bottom:T,left:O,right:k}=a,R=I*(1-O-k),N=M*(1-w-T);r.k=Math.min(R*.94/AU,N*.97/Ph),r.x=I*O+(R-r.k*AU)/2,r.y=M*w+(N-r.k*Ph)/2,c&&$()}return{scene:t.scene,uA:t.uA,printed:U.printed,get open(){return!!c},get now(){let{beast:I,cards:M=[I],progress:w}=c;return{id:I==null?void 0:I.id,cards:M.map(T=>({id:T.id,open:T.known(w),fight:T.fight(w)})),ready:M.every(T=>s[T.id])}},size(I,M,w){t.size(I,M,w),S()},fit(I){a=I,S()},async prepare(){var I;(I=i.image)!=null||(i.image=await Vh(Ch)),c&&$()},show(I){c=I,t.uA.value=1,$()},hide(){c=null,t.uA.value=0},at(I,M){var O;let w=(I*t.W-r.x)/r.k,T=((1-M)*t.H-r.y)/r.k;return(O=o.find(([[k,R,N,L]])=>w>k-3&&w<k+N+3&&T>R-8&&T<R+L+8))==null?void 0:O[1]}}}Be();yt();var Zh=77,fs=()=>(Zh=Zh*16807%2147483647)/2147483647;function Kh(n,e,t,i){let s=[],a=[],r=[];for(let l=0;l<150;l++){let u=fs()*Math.PI*2,h=fs(),d=(4+17*fs()*fs())*(l<26?1.7:1),g=[Math.cos(u)*d,(Math.sin(u)*.8+.35)*d,(h-.35)*d*.6];for(let p=0;p<4;p++)s.push(...g,fs()*0+l*.618%1),a.push(p&1?1:-1,p>>1,l<26?1.7:1);let v=l*4;r.push(v,v+1,v+2,v+1,v+3,v+2)}let c=new ft;c.setAttribute("position",new Ut(new Float32Array(1800),3)),c.setAttribute("aV",new Ut(s,4)),c.setAttribute("aC",new Ut(a,3)),c.setIndex(r);let o=new we(c,new $e({...dt,depthTest:!1,side:et,uniforms:{uAt:t,uT:i},vertexShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
attribute vec4 aV; attribute vec3 aC; uniform vec3 uAt; uniform float uT; varying float vA; varying float vX; vec3 path(float t){ float k=2.6; return uAt+aV.xyz*(1.-exp(-t*k))/k+vec3(0.,-3.2*t*t,0.); }
      void main(){ float life=.35+.95*aV.w; float t=max(uT,0.); vec3 p=path(t), q=path(max(0.,t-.055-.04*aV.w)); vec4 c=viewMatrix*vec4(mix(q,p,aC.y),1.); vec4 c2=viewMatrix*vec4(p-q,0.); vec2 d=normalize(c2.xy+1e-5); c.xy+=vec2(-d.y,d.x)*aC.x*.017*aC.z*(1.-aC.y*.75); c.xy+=d*(aC.y-.5)*.12; vA=uT<0.?0.:1.-sst(life*.5,life,t); vX=aC.y; gl_Position=projectionMatrix*c; if(vA<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:"varying float vA,vX; void main(){ float a=vA*vX; gl_FragColor=vec4(0.,a*.6,0.,a*1.1); }"}));return o.renderOrder=e.art.sparks,o.frustumCulled=!1,n.add(o),{sparks:o}}Be();yt();function Jh(n,e,t,i,U,s){let a=new we(e,new $e({...dt,depthTest:!1,uniforms:{uT:U,uShow:s,uInk:{value:t.ink}},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Je+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uT,uShow; void main(){ float t=max(uT,0.); float k=exp(-t*9.)*step(0.,uT)*uShow; vec2 p=mat2(.80,.60,-.60,.80)*v; float n=ink(vec2(atan(v.y,v.x)*.9,.3)).g; float r=length(v);
      float l=sst(.016,.0,abs(p.y)*(1.+abs(p.x)*2.))*sst(1.,.1,abs(p.x)); float m=sst(.010,.0,abs(p.x)*(1.+abs(p.y)*3.))*sst(.62,.05,abs(p.y));
      float ray=sst(.62,.95,n)*sst(.62,.04,r)*.45; float star=ink(vec2(atan(v.y,v.x)*.45+.1,.7)).b*.6+n*.4; float core=sst(.02,-.012,r-.018-.085*star*star*star*2.2)*1.6; float arc=sst(.011,.0,abs(r-.20-t*2.4))*sst(.9,.3,t*2.)*.55*sst(.35,.75,ink(vec2(atan(v.y,v.x)*.45+.2,.6)).g);
      float a=(l*1.5+m+ray+core)*k+arc*exp(-t*5.)*step(0.,uT); gl_FragColor=vec4(0.,a*.8,0.,a*1.3); }`}));return a.scale.setScalar(11),a.renderOrder=i.art.flash,a.frustumCulled=!1,n.add(a),{flash:a}}Be();yt();function Wh(n,e,t,i){let U={value:0},s={value:0},a={value:0},r=new we(e,new $e({...dt,depthTest:!1,uniforms:{uR:U,uNow:s,uA:a,uInk:{value:t.ink}},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Je+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uR,uNow,uA; void main(){ float r=length(v), an=atan(v.y,v.x)/6.2832+.5; float n=ink(vec2(an*.7,r*.5)).b, n2=ink(vec2(an*.6,.2)).r; float fw=fwidth(r);
      float w=(.018+.020*n2+.012*sin(an*6.28))*(1.+.7*uNow); float d=abs(r-uR-(n2-.5)*.02); float l=sst(w+fw,w-fw,d)*sst(.18,.5,n+.35*sst(w,.0,d)); float w0=.008; float in0=sst(w0*1.5+fw,w0*1.5,abs(r-.235))*1.;
      gl_FragColor=vec4(0.,l*uA*(1.-uNow*.55),(l*1.5+in0*.6)*uA*uNow,0.)+vec4(0.,in0*.55*uA,0.,0.); }`}));return r.scale.setScalar(5.2),r.renderOrder=i.art.ring,r.frustumCulled=!1,n.add(r),{ring:r,uR:U,uNow:s,uA:a}}Be();yt();function Bh(n,e,t,i){let U={value:0},s=new we($n,new $e({...dt,blendSrcAlpha:At,blendDstAlpha:at,depthTest:!1,uniforms:{uSp:U,uAsp:i.uAsp,uInk:{value:t.ink}},vertexShader:"varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Je+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uSp,uAsp; void main(){ if(uSp<=0.) discard; vec2 p=(v-vec2(.47,.27))*vec2(uAsp,1.); float r=length(p); vec2 d=p/(r+1e-4);
      float n=ink(p*.55+.3).r*.62+ink(p*1.7+.1).g*.38; float lobe=ink(d*.11+.5).r*.7+ink(d*.31+.2).g*.3;                  // \u4E00\u74E3\u74E3\u7529\u51FA\u53BB
      float R=1.35*(1.-exp(-uSp*15.)); float e=R*(.35+1.15*lobe)-r+(n-.5)*.16; float body=sst(0.,.018,e);
      vec2 q=vec2(atan(p.y,p.x)*3.2, log(r+.02)*3.4-R*1.2); vec2 id=floor(q); vec2 h=fract(sin(vec2(dot(id,vec2(127.1,311.7)),dot(id,vec2(269.5,183.3))))*43758.5); vec2 o=fract(q)-.35-.3*h; float sz=.05+.24*h.x*h.x; float dots=sst(sz,sz-.05,length(o*vec2(1.,.62)))*step(.52,h.y)*step(r,R*1.5+.08);
      float out_=sst(.40,1.,uSp); float hole=sst(out_*1.35-.10,out_*1.35+.06,n*.55+r*.62+.02); float a=max(body,dots)*(uSp<.40?1.:hole);
      gl_FragColor=vec4(a*(.86+.14*n),a*sst(.30,.62,n+.3*sst(.10,.0,e))*.9,0.,min(1.,a)); }`}));return s.renderOrder=i.art.splash,s.frustumCulled=!1,n.add(s),{splash:s,uSp:U}}Be();yt();var ds=.07,Yh=5;function Qh(n,e,t,i){let U=Array.from({length:Yh},()=>{let c={value:-1},o={value:0},l={value:0},u={value:.055},h=new we(e,new $e({...dt,depthTest:!1,uniforms:{uC:c,uH:o,uB:l,uN:u,uInk:{value:t.ink}},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Je+`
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
        float core=sst(w*.38+fw,0.,abs(y))*step(x,tip)*exp(-t*9.); float a=b*dry*(1.-sst(.26,.5,t))+core; gl_FragColor=mix(vec4(0.,a*.9,0.,a*1.5),vec4(0.,0.,a*1.5,0.),uB); }`}));return h.renderOrder=i.art.cut,h.frustumCulled=!1,n.add(h),{m:h,uC:c,uH:o,uB:l,uN:u}}),s=0,a=(c,o,l,u=l?6.6:4.6,h=null,d=0,g=.52,v=.055)=>{let p=U[s++%Yh];p.uN.value=v,p.uB.value=d,p.thin=g,p.wait=h?ds:0,p.uC.value=0,p.uH.value=l?1:0,p.m.rotation.z=o,p.size=u,p.to=c.clone(),p.from=h,p.ang=o,r(p)},r=c=>{if(c.wait>0){let o=c.from(),l=1-c.wait/ds,u=c.to.x-o.x,h=c.to.y-o.y;c.m.position.lerpVectors(o,c.to,l),c.m.rotation.z=Math.atan2(h,u),c.m.scale.set(c.size*.55,c.size*.22,1)}else c.m.position.copy(c.to),c.m.rotation.z=c.ang,c.m.scale.set(c.size,c.size*c.thin,1)};return{cuts:U,cut:a,place:r}}Be();yt();var D2=`varying vec2 v; uniform vec4 uBox; uniform float uAsp,uTurn;
  void main(){ v=uv*2.-1.; vec2 p=v*uBox.zw; float c=cos(uTurn),s=sin(uTurn); p=vec2(p.x*c-p.y*s,p.x*s+p.y*c);
    gl_Position=vec4((uBox.xy+vec2(p.x/uAsp,p.y))*2.-1.,0.,1.); }`,V2=`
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
  gl_FragColor=vec4(0.,a*.4*(1.-uHot)+tip*.5,a*uHot*1.5,a*mix(1.05,.12,uHot)+tip*1.4)*uM; }`,z2=`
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
  gl_FragColor=(vec4(0.,b*.35,b*late*1.3,b*mix(.85,.3,late))+vec4(0.,.2,0.,.12)*line*(1.-left)+vec4(0.,0.,1.4,.5)*fire)*uM; }`,Xh=`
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
  gl_FragColor=(uWipe>.5?vec4(.8*a):vec4(.35*a,0.,0.,.15*a+.34*rim))*min(1.,uM*1.5); }`;function jh(n,e,t,i){function U(h,d={},g=dt){let v={uBox:{value:new Ze},uTurn:{value:0},uAsp:i.uAsp,uM:{value:0},uInk:{value:t.ink},...d},p=new we(e,new $e({...g,depthTest:!1,uniforms:v,vertexShader:D2,fragmentShader:Je+h}));return p.renderOrder=g===Vi?i.art.dim:i.art.bar,p.frustumCulled=!1,p.visible=!1,n.add(p),{m:p,u:v}}let s=U(Xh,{uWipe:{value:1}},Vi),a=U(Xh,{uWipe:{value:0}}),r=[0,1,2,3].map(h=>U(V2,{uHot:{value:0},uGo:{value:-1},uSeed:{value:h*.31}})),c=U(z2,{uP:{value:0},uTap:{value:0}}),o=[s,a,...r,c];function l(h,d,g,v,p,f){h.u.uM.value=d,h.m.visible=d>.002,p&&h.u.uBox.value.set(g,v,p,f)}function u(){for(let h of o)l(h,0)}return{bar:{wipe:s,under:a,arrows:r,time:c,show:l,hide:u,at:[.5,.5]}}}Be();yt();function ef(n,e,t){let i={value:-1},U=new we(e,new $e({...dt,depthTest:!1,uniforms:{uG:i},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uG; void main(){ if(uG<0.) discard; float k=sst(0.,.05,uG)*(1.-sst(.10,.30,uG)); float s=.4+.6*k; vec2 p=mat2(.94,.34,-.34,.94)*v; float l=sst(.05,.0,abs(p.y)*(1.+abs(p.x)*3.))*sst(s,.0,abs(p.x)), m=sst(.05,.0,abs(p.x)*(1.+abs(p.y)*4.))*sst(s*.6,.0,abs(p.y)); float a=(l+m+exp(-dot(v,v)*60.)*1.2)*k; gl_FragColor=vec4(0.,a*.7,0.,a*1.4); }`}));return U.scale.setScalar(2.6),U.renderOrder=t.art.glint,U.frustumCulled=!1,n.add(U),{glint:(a,r=0)=>{i.value=r,U.position.copy(a).setZ(11.5)},uG:i}}Be();yt();function tf(n,e){let t={value:-1},i={value:new K},U={value:1},s=new bU;s.setAttribute("position",$n.attributes.position),s.instanceCount=64;let a=new we(s,new $e({...dt,depthTest:!1,side:et,uniforms:{age:t,origin:i,power:U},vertexShader:`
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
   }`}));return a.renderOrder=e.art.shards,a.frustumCulled=!1,a.visible=!1,n.add(a),{debris:a,age:t,origin:i,power:U}}Be();yt();function nf(n,e,t,i){let U={uAsp:i.uAsp,uHud:i.uHud,uNn:{value:3},uK:{value:0},uA:{value:0},uInk:{value:t.ink}},s=new we(e,new $e({...dt,depthTest:!1,uniforms:U,vertexShader:`varying vec2 v; uniform float uAsp,uNn; uniform vec4 uHud;
      void main(){
        v=uv;
        vec2 at=vec2(.045+(uHud.x+.044*uHud.z*uv.x*uNn)/uAsp,uHud.y+.050*uHud.z*(uv.y-.5));
        gl_Position=vec4(at*2.-1.,0.,1.);
      }`,fragmentShader:Je+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uNn,uK,uA; void main(){ if(uA<=0.) discard; float i=floor(v.x*uNn); vec2 q=vec2(fract(v.x*uNn)*2.-1., v.y*2.-1.); float k=clamp(uK-i,0.,1.); float side=sign(q.x+.12*sin(q.y*7.)); q.x-=side*k*.16; q.y+=k*.10*side;
      float qy=(q.y+.05)/.80, wd=.62*(q.y>-.05?1.:sqrt(max(0.,1.-qy*qy))); float n=ink(q*.21+i*.3).b; float in_=sst(wd,wd-.10,abs(q.x))*step(q.y,.78)*step(-.86,q.y), ed=in_*(1.-sst(wd-.16,wd-.26,abs(q.x))*step(q.y,.62)*step(-.66,q.y)); float crack=sst(.10,.02,abs(q.x+.12*sin(q.y*7.)))*step(.01,k);
      float live=in_*(1.-k);
      float chip=in_*k*(1.-crack);
      float rim=ed*(1.-crack*k);
      gl_FragColor=vec4(.6*in_,rim+live*.13,chip*1.6,live*(.57+.28*n)+rim*.27+sin(k*3.1416)*in_)*uA; }`}));return s.renderOrder=i.text.pips,s.frustumCulled=!1,n.add(s),{pips:s,pu:U}}Be();yt();var Z2=`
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
`;function Uf(n,e){let t=new we($n,new $e({transparent:!0,depthTest:!1,depthWrite:!1,blending:Ft,blendSrc:vt,blendDst:at,blendSrcAlpha:At,blendDstAlpha:at,defines:{ROWS:8,TOP:"1.03",STEP:".096"},uniforms:{uInk:{value:n.ink},uBanks:e.uBanks,uBlade:e.uBlade,uAsp:e.uAsp,uTime:e.uTime,uNightK:e.uNightK},vertexShader:"varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Je+Z2+`varying vec2 v; uniform float uAsp,uTime,uNightK;
        void main(){ if(uBanks.x<=0.) discard; gl_FragColor=clouds(v,uAsp,uNightK,uTime,0.); }`}));return t.frustumCulled=!1,t.visible=!1,t.renderOrder=e.art.sea,t}Be();yt();function sf(n,e,t,i){let U={value:0},s={value:0},a=new we(e,new $e({transparent:!0,depthTest:!1,depthWrite:!1,blending:Ft,blendSrc:vt,blendDst:at,blendSrcAlpha:At,blendDstAlpha:at,uniforms:{uOpen:U,uSplash:s,uNightK:i.uNightK,uInk:{value:t.ink}},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Je+`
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
      gl_FragColor=vec4(mix(.92,.10,uNightK),mix(edge*.4,max(edge,rim),uNightK),ember*mix(.75,1.05,uNightK),1.)*vec4(vec3(a),a); }`}));return a.renderOrder=i.art.gash,a.frustumCulled=!1,a.visible=!1,n.add(a),{wound:a,uOpen:U,uSplash:s}}Be();yt();function rf(n,e){let t={value:new Ze(0,0,0,-1)},i={value:1},U=new bU;U.setAttribute("position",$n.attributes.position),U.instanceCount=150;let s=new we(U,new $e({...dt,depthTest:!1,side:et,uniforms:{uSpray:t,uSwash:i,uNightK:e.uNightK},vertexShader:`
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
        gl_FragColor=vec4(0.,a*mix(.75,.55,uNightK),0.,a*mix(0.,.95,uNightK)); }`}));return s.renderOrder=e.art.spray,s.frustumCulled=!1,s.visible=!1,n.add(s),{foam:s,uSpray:t,uSwash:i}}Be();function af(n,e){let t=new qt,i={value:new K},U={value:-1},s={value:1};Kh(t,e,i,U);let a=new Jt(1,1),r=[t,a,n,e],{flash:c}=Jh(...r,U,s),o=Wh(...r),l=Bh(...r),u=Qh(...r),{cuts:h,place:d}=u,{bar:g}=jh(...r),v=ef(t,a,e),{uG:p}=v,f=tf(t,e),y=nf(...r),m=Uf(n,e);t.add(m);let x=sf(...r),E=rf(t,e);return{g:t,at:i,uT:U,uShow:s,flash:c,tick:S=>{p.value>=0&&(p.value+=S)>.3&&(p.value=-1);for(let I of h)I.uC.value>=0&&(I.wait>0?(I.wait-=S,I.uC.value=I.wait>0?.05:0):(I.uC.value+=S,I.uC.value>.5&&(I.uC.value=-1)),d(I))},...o,...l,...u,...v,...f,...y,...x,...E,sea:m,bar:g}}Be();yt();function of(n,e,t){let i=new we(new Jt(6.4,5.2),new $e({...Vi,depthTest:!1,uniforms:{uInk:{value:n},uK:{value:1}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Je+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uK; void main(){ vec2 p=v*2.-1.; float r=length(p*vec2(1.,1.05))+(ink(v*vec2(.55,.45)+.2).r-.5)*.75; gl_FragColor=vec4(sst(.86,.30,r)*.94*uK); }`}));return i.renderOrder=t.veil,i.frustumCulled=!1,i.visible=!1,e.add(i),i}_t();var qn={sky:0,far:1,cliffR:4,mist:6,core:9,body:10,head:11,hair:12,halo:20,gash:21,whisker:23,sea:24,cliffL:25,lash:26,haze:39,rock:40,surf:38,shards:41,spray:41.5,veil:42,near:42.5,ring:42,dim:43,arc:44,man:45,scarf:46,sparks:60,flash:61,cut:62,bar:63,glint:64,splash:70,gildOffset:.5},ps={pips:72,tip:80,pop:81,title:83};function cf({paint:n,cam:e,fx:t,big:i,pop:U,tip:s}){let{overlay:a}=n;a.clear(),t.splash.visible=t.uSp.value>0,t.pips.visible=t.pu.uA.value>.002;for(let r of i)r.m.visible=!1,r.uA.value>.001&&a.add(r,e,r.anchor);for(let r of[U,s])r.m.visible=!r.anchor,r.anchor&&r.uA.value>.001&&a.add(r,e,r.anchor,n.u.uLift.value)}var qx=ut({"../parts/beasts/zhulong/index.js":()=>Promise.resolve().then(()=>(Yf(),Bf))});var Hx=ut({"../../assets/actors/swordsman.jpg":()=>Promise.resolve().then(()=>ln(Qf()))});var Gx=ut({"../../assets/actors/swordsman.json":()=>Promise.resolve().then(()=>ln(Xf()))});var Px=ut({"../../assets/weapons/jian.jpg":()=>Promise.resolve().then(()=>ln(jf()))});var Dx=ut({"../../assets/weapons/jian.json":()=>Promise.resolve().then(()=>ln(ed()))});var Vx=ut({"../../assets/beasts/bashe/glyph.png":()=>Promise.resolve().then(()=>ln(td())),"../../assets/beasts/yinglong/glyph.png":()=>Promise.resolve().then(()=>ln(nd())),"../../assets/beasts/zhulong/glyph.png":()=>Promise.resolve().then(()=>ln(id()))});var zx=ut({"../../assets/beasts/bashe/glyph.json":()=>Promise.resolve().then(()=>ln(Ud())),"../../assets/beasts/yinglong/glyph.json":()=>Promise.resolve().then(()=>ln(sd())),"../../assets/beasts/zhulong/glyph.json":()=>Promise.resolve().then(()=>ln(rd()))});var ad={swordsman:fh};async function od(n,e,t,{weapon:i,acts:U},s){let a=ad[i.actor];if(!a)throw Error("data/weapons.js actor\uFF1A\u6CA1\u6709\u300C"+i.actor+"\u300D\uFF0C\u53EF\u5199 "+Object.keys(ad).join("\u3001"));let r=await qx(`../parts/beasts/${t}/index.js`),c={g:{},w:1,h:1},{default:o}=await Hx(`../../assets/actors/${i.actor}.jpg`),{default:l}=await Gx(`../../assets/actors/${i.actor}.json`),{default:u}=await Px(`../../assets/weapons/${i.item}.jpg`),{default:h}=await Dx(`../../assets/weapons/${i.item}.json`),d=Ah(n,qn,ps),{renderer:g,tex:v,maps:p,shared:f,scene:y,cam:m,paint:x,u:E}=d,$=r.assemble(v,f),{body:S,head:I}=$;y.add(bh(v,f),S.core,S.mesh,S.halo,I.g,I.hair.mesh,I.hairJ.mesh,I.hairW.mesh);let M=ph(p,v,f,X=>a({g:X,maps:p,tex:v,art:qn,u:E,weapon:i,acts:U,atlas:l,thing:h})),w=Ku(p.water,v,f);y.add(M.g,w.sheet),y.add(Fh(v,f,[{x:.5,y:-6.6,z:0,w:16,h:3,k:.8,seed:.21,v:.006,ro:qn.mist}]));let T=kh(v,f,y);y.add($.tail.mesh);let O=af(v,f),k=Tr(v,c,ps.tip),R=Tr(v,c,ps.pop);y.add(O.g,k.m,R.m);let N=[0,1,2,3].map(()=>Tr(v,c,ps.title));N.forEach(X=>y.add(X.m));let L=Oh(v.glyph,c,s),C=zh(s.words,s.han),q=of(v.ink,y,qn),H=Re(),A=X=>(H.copy(X).project(m),[H.x*.5+.5,H.y*.5+.5]);function G(){let X=innerWidth,Ue=innerHeight,P=+(e.get("dpr")||Math.min(devicePixelRatio||1,2)),Se=Math.min(1,1700/(Ue*P));g.setPixelRatio(1),g.setSize(Math.round(X*P*Se),Math.round(Ue*P*Se),!1),m.aspect=X/Ue,m.fov=38,m.position.set(0,1,30),m.lookAt(0,1,0),m.updateProjectionMatrix(),m.updateMatrixWorld(),M.fit(X/Ue),f.uAsp.value=X/Ue,x.size(n.width,n.height,Math.max(1,n.width/560)),L.size(X,Ue,n.width),C.size(X,Ue,n.width)}addEventListener("resize",G),G();function W(X,Ue){E.uTime.value=X,Ue||(f.uNightK.value=E.uNight.value*(1-ae(.1,.7,E.uDawn.value))),cf(le),C.open?x.render(null,m,C.scene):x.render(y,m,L.uA.value>0?L.scene:null)}for(let X of[y,x.scene,L.scene,C.scene])g.compile(X,m);let V=[_n(v.ink,Ju),_n(v.silk,Wu),_n(p.far,Bu),_n(p.cliffL,Yu),_n(p.cliffR,Qu),_n(p.rock,Xu),_n(p.fig,o),_n(p.item,u)],z=()=>Promise.all([Z(),_n(p.water,Lu),Po(),C.prepare()]),ee;async function oe({id:X,beast:Ue,phases:P},Se){if(Ue.body!==t)throw Error("data/beasts/"+X+".js body\uFF1A\u4E00\u6B21\u5F00\u673A\u53EA\u88C5\u5F97\u4E0B\u4E00\u526F\u8EAB\u5B50\uFF0C\u73B0\u5728\u662F "+t);let de=await r.headOf(Ue.head),xe=de!==I.spec,[{default:ge},{default:Qe},ie]=await Promise.all([Vx(`../../assets/beasts/${X}/glyph.png`),zx(`../../assets/beasts/${X}/glyph.json`),xe&&fetch(de.mesh).then(b=>b.arrayBuffer())]);ee=ge,Se&&await Z(),xe&&await _n(v.head,de.skin),xe&&I.put(de,ie),Object.assign(c,Qe),Object.assign(s,{beast:Ue,groups:P.length});for(let b of[k,R,...N])b.forget();$.wear(Ue.look)}let Z=()=>_n(v.glyph,ee);function re(X){{let Ue=[];y.traverse(P=>{P.visible||(Ue.push(P),P.visible=!0),P.isMesh&&P.frustumCulled&&(P.frustumCulled=!1,Ue.push([P]))}),X();for(let P of Ue)Array.isArray(P)?P[0].frustumCulled=!0:P.visible=!1}}let le={...d,...$,...T,land:M,water:w,fx:O,tip:k,pop:R,big:N,card:L,album:C,veil:q,atlas:c,sc:A,audio:Do,weapon:i,draw:W,warmup:re,rest:z,dress:oe,letters:Z,caption:s};return le.motion=r.makeMotion(le),await Promise.all(V),le}function cd(n,e,t){let i=0,U=!1,s=[],a=n.map(c=>{var l;let o=(l=c.do)!=null?l:c.track;if(typeof e[o]!="function")throw new Error("\u672A\u767B\u8BB0\u6F14\u51FA "+o);return{row:c,run:e[o],done:!1}});function r(c,o=!1){if(!(U||!o&&c<=0)){i+=c;for(let l of a){if(U)break;if(l.done)continue;let{row:u,run:h}=l;if(u.track){if(o||i<u.from)continue;l.done=i>=u.to,h(t,u,Math.min(i,u.to),c)}else if(i>=u.t){l.done=!0;let d=h(t,u,i,c);typeof d=="function"&&s.push(d)}}}}return r(0,!0),{get time(){return i},update:r,cancel(){if(!U){U=!0,a.length=0;for(let c of s.reverse())c();s.length=0}}}}var Jo={block:["hit","do","freeze"],evade:["hit","do","freeze"],reply:["hit","do","freeze"],portrait:["shutter","do",""],rebound:["guard","track",""],withdraw:["guard","track",""],lost:["guard","do",""],stagger:["guard","track",""],shatter:["guard","do","freeze"],expose:["guard","track",""],brighten:["light","track",""],darken:["light","track",""],shut:["light","track",""],act:["special","do","name face?"],charge:["special","track","head"],stroke:["special","do","x y angle size thin run"],strike:["special","do","x y force hold at? hurt? wet? angle? size? thin?"],hurt:["special","do","name quake?"],hush:["special","track",""],clouds:["special","track",""],waves:["special","track","hit height side keep? x?"],rift:["special","track",""],inscription:["special","track",""],return:["special","do",""]};function ld(n){let e={...n,shutter:{portrait:i=>i.portrait()}},t=Object.fromEntries(Object.entries(Jo).map(([i,[U]])=>[i,e[U][i]]));return(i,U)=>cd(i,t,U)}_t();_t();var Zx={center:"brace",counter:"brace",opposite:"shift"},Kx=Math.PI/4,ud=n=>(Math.round(n/Kx)%8+8)%8;function hd(n){let{land:e,fx:t,shared:i,spine:U,N:s,sc:a,u:r,head:c,audio:o,weapon:l,kick:u,man:h,motion:d}=n,{MAN:g,dodge:v}=h,{dentV:p,joltV:f}=d,y=Re(-.15,-2,11.4),m=Re(),x=-1,E=-1,$=[],S={MAN:g,CONTACT:y,freeze:0},I=(Z,re)=>e.act(Zx[Z],{lead:re}),M=Z=>e.act("block",{lead:Z}),w=Z=>e.act("whiff",{lead:Z}),T=Z=>e.act("reply",{coil:Z}),O=()=>e.act("reply");function k(Z){let{x:re,y:le}=c.g.position;return m.set(re+Z*.15,le-.78,11.5)}function R(Z,re){Z&&(v.to=Z*1.55,e.act("evade",{lead:re}))}function N(Z){e.face(1),e.act("cut"+ud(Z),{coil:.24})}let L=Z=>{t.at.value.copy(y),t.flash.position.copy(y),t.uT.value=0;let re=a(y);r.uHit.value.set(...re),r.uFlash.value=Z?1:.55,t.uShow.value=.02};function C({tier:Z,side:re},le){let X=Z==="\u7D76";S.freeze=le.freeze[Z],L(X),u.set(.1*re,X?.36:.2,0),x=-1,o.play(l.sound,0,X?1:Z==="\u96AA"?.8:.55,X?1:1.12),Z!=="\u5E73"&&o.play(l.chime,.2,X?1:.5)}function q({tier:Z,side:re},le){m.set(g.x+v.x+.62*re,-2.75,11.2),t.at.value.copy(m),t.flash.position.set(0,99,0),t.uT.value=.02,t.uShow.value=1,S.freeze=le.freeze[Z],r.uHit.value.set(...a(m)),r.uFlash.value=Z==="\u7D76"?.6:.2,u.set(-.2*re,.06,0),o.play("lunge",0,.9,.8),Z!=="\u5E73"&&o.play(l.chime,.1,Z==="\u7D76"?.9:.4)}function H({tier:Z,side:re},le){let X=Z==="\u7D76",Ue=e.tip(m),P=Math.PI/2-re*.31;t.cut(Ue,P,X,X?4:3),r.uHit.value.set(...a(Ue)),r.uFlash.value=X?.78:.42,x=-1,t.at.value.copy(Ue),t.flash.position.copy(Ue),t.uShow.value=1,t.uT.value=0,i.uHurt.value=X?1.5:1,i.uHurtS.value=d.dentS=1/(s-1),p.set(re*12,X?44:30,-32),f.set(-re*8,12,-9),u.set(0,X?.36:.19,0),d.jawA=X?.75:.5,S.freeze=le.freeze[Z],A(X,0)}function A(Z,re){let le=E=(E+1)%1e3;o.play(l.sound,re,Z?.95:.45,Z?.78:1.2+.1*(le%3)),Z&&o.play(l.chime,.08,.7)}function G(Z,re,le,X,Ue){t.cut(Z,le,X,Ue,()=>e.tip(m)),A(X,ds*.6),$.push({t:ds,p:Z,k:re,dir:Math.cos(le)>=0?1:-1,heavy:X})}function W(Z,re,le,X,Ue){e.face(1),e.act("cut"+ud(le)),G(Z,re,le,X,Ue)}function V(Z){x=Z.k,t.at.value.copy(Z.p),t.uShow.value=1,t.uT.value=Z.heavy?0:.04,t.flash.position.copy(Z.heavy?Z.p:m.set(0,99,0)),i.uHurt.value=Z.heavy?1.5:1,i.uHurtS.value=Z.k/(s-1),S.freeze=Z.heavy?.1:.035,u.set(Z.dir*(Z.heavy?.34:.14),Z.heavy?.26:.08,0),d.dentS=Z.k/(s-1),p.set(Z.dir*(Z.heavy?62:42),Z.heavy?50:34,Z.heavy?-40:-22),f.set(Z.dir*(Z.heavy?20:11),Z.heavy?14:8,Z.heavy?-20:-9),d.jawA=Z.heavy?.75:.5}function z(Z){i.uHurt.value*=Math.exp(-Z*22);for(let re=$.length;re--;)($[re].t-=Z)<=0&&V($.splice(re,1)[0])}function ee(Z){Z?x>=0&&t.uT.value>=0&&(t.at.value.copy(U.p[x]),t.at.value.z+=2.5,t.flash.position.y<50&&t.flash.position.copy(t.at.value)):x=-1}function oe(){$.length=0,x=-1,S.freeze=0}return Object.assign(S,{wait:I,parry:M,whiff:w,poise:T,thrust:O,opening:k,hop:R,coil:N,block:C,evade:q,reply:H,spark:L,cutAt:W,advance:z,follow:ee,stop:oe})}_t();function fd(n){let{head:e,land:t,fx:i,cam:U,u:s,shared:a,tail:r,scarf:c,spine:o,veil:l}=n,u=()=>[e.g,t.man,i.wound,i.flash,...i.cuts.map(m=>m.m),U],h=()=>[s.uRift,a.uBanks,a.uBlade,n.water.uWave,i.uSpray,i.uSwash,i.uOpen,i.uSplash,i.age,i.origin,i.power,a.uCrack,a.uScar,a.uBurst,a.uHurt,a.uHurtS,i.at,i.uT,s.uHit,a.uStorm,...i.cuts.flatMap(m=>[m.uC,m.uH,m.uB,m.uN])],d=[e.hair,e.hairJ,e.hairW,r,c],g=m=>m!=null&&m.clone?m.clone():Array.isArray(m)?m.map(g):m,v=()=>({P:o.P.map(m=>m.clone()),U:o.U.map(m=>m.clone()),man:t.take(),H:d.map(m=>m.attr.array.slice()),M:u().map(m=>[m.position.clone(),m.quaternion.clone(),m.scale.clone()]),V:h().map(m=>g(m.value)),water:n.water.sheet.visible,jaw:e.jaw.rotation.x,time:a.uTime.value});function p(m){m.P.forEach((x,E)=>o.P[E].copy(x)),m.U.forEach((x,E)=>o.U[E].copy(x)),t.put(m.man),d.forEach((x,E)=>{x.attr.array.set(m.H[E]),x.attr.needsUpdate=!0}),u().forEach((x,E)=>{x.position.copy(m.M[E][0]),x.quaternion.copy(m.M[E][1]),x.scale.copy(m.M[E][2]),x.updateMatrixWorld()}),h().forEach((x,E)=>{var S;let $=m.V[E];(S=x.value)!=null&&S.copy?x.value.copy($):Array.isArray(x.value)?$.forEach((I,M)=>{var w;return(w=x.value[M])!=null&&w.copy?x.value[M].copy(I):x.value[M]=I}):x.value=$}),n.water.sheet.visible=m.water,i.debris.visible=i.age.value>=0,i.wound.visible=i.uOpen.value>0,i.foam.visible=i.uSpray.value.w>=0,i.sea.visible=a.uBanks.value.x>0,e.jaw.rotation.x=m.jaw,e.blink(-.19),e.g.updateMatrixWorld(!0),a.uTime.value=m.time}let f=(m,x)=>{let E=m.attr.array;for(let $=1;$<E.length;$+=3)E[$]+=x;m.attr.needsUpdate=!0};function y(m,x,E=1){if(t.g.position.y=m,l.visible=m>0,l.material.depthTest=!!x,!m)return;let $=x?8.4:10.5,S=(30-$)/19.5;if(l.position.set(t.man.position.x*S,1+(t.man.position.y+m+.5)*S,$),x&&(r.mesh.renderOrder=qn.near),l.material.uniforms.uK.value=E,s.uHit.value.y+=m/13.08,f(c,m),x){i.flash.position.y+=m,i.at.value.y+=m;let{P:I}=o;I.forEach((M,w)=>M.y+=m*ae(.55,.85,w/I.length)),f(r,m)}}return{take:v,put:p,raise:y}}_t();function dd(n){let e=Re();function t(i,U){e.multiplyScalar(Math.exp(-U*7)),n.position.set(Math.sin(i*.23)*.22+e.x,1+Math.sin(i*.19)*.12+e.y,30),n.lookAt(e.x*.6,1+e.y*.6,0),n.updateMatrixWorld()}return{kick:e,update:t}}_t();function pd({land:n,scarf:e,scarfM:t,cam:i,veil:U}){let s=Re(.35,-4.38,11),a={x:0,to:0},r=Re(),c={MAN:s,dodge:a,spring:o,update:l,lose:u,reset:h};function o(d){a.x=Te(a.x,a.to,1-Math.exp(-d*(a.to?26:7)))}function l(d,g,v){n.man.position.x=s.x+a.x;for(let f of e.roots)f.gone&&(f.gone+=g,f.p[0]-=g*9,f.p[1]+=g*(3.2-f.gone*1.5));for(let f of e.roots)f.d[0]=-n.facing;t.setPosition(n.neck(r));let{now:p}=n.film;U.visible=p.veil>.01,U.visible&&(U.position.set(r.x,r.y-.9*p.size,10.5),U.scale.set(.4*p.size,.46*p.size,1),U.material.uniforms.uK.value=p.veil),e.update(d,v,t,i.position,1)}function u(d){let g=e.roots[d];g&&(g.gone=.001)}function h(){e.roots.forEach((d,g)=>{d.p=[0,-.02*g,0],d.gone=0})}return c}_t();var Wo=[1.05,1.3];function md({pop:n,tip:e,u:t}){let i=!1,U=9,s=!1,a=!1,r=.5,c=.35;function o(v,p,f,y,m,x,E,$=!1){n.set(v,p),n.uRed.value=+f,n.uGold.value=y?1:f&&a?.6:0,n.anchor=null,n.seal=0,r=.5,c=.35,n.m.position.set(m,x,E),U=0,s=$}function l(v,p,f,{seal:y=0,stay:m=.5}={}){o(v,p,!1,!0,0,0,11.6),n.anchor=f,n.seal=y,r=m}function u(v,p,f,y,m=+(t.uRift.value<.5)){i=!0,e.set(v+"@56",f),e.m.position.z=11.6,e.uA.value=Te(e.uA.value,1,1-Math.exp(-p*9)),e.anchor=y,e.uGold.value=m}function h(){U>(s?Wo[0]:r)||(s=!1,r=U,c=.12)}function d(v,p){a=p,i=!1,U+=v,n.uA.value=U<.06?U/.06:1-ae(...s?Wo:[r,r+c],U)}function g(v,p){t.uMiss.value=s&&U<Wo[1]?1:0,!i&&!p&&(e.uA.value*=Math.exp(-v*14))}return{stamp:o,pin:l,caption:u,fade:h,start:d,end:g,reset(){s=!1,n.uA.value=0,U=9,e.uA.value=0}}}_t();function gd(n,e,t){let{motion:i,man:U,shared:s,fx:a,audio:r,land:c}=n,{MAN:o,CONTACT:l}=e,u=Re(),h=Re(),d=!1;function g(f,y,m){d=!1,l.x=o.x-.26*f.side,i.prepare(f.move.motion,y),U.dodge.to=0,c.face(1),c.act(m?"idle":"ready")}function v(f,y,m,x,E,$,S){var V;let{side:I,move:M,phase:w,night:T}=f,{window:O,cue:k,rush:R,swim:N}=M,L=z=>x<z&&m>=z,C=y.rear,q=y.hit-m,H=ae(0,C-.05,m),A=Math.min(1,Math.max(0,(m-C)/y.run));if(L(y.hit-y.ring)&&(r.play("cue",0,T?1.3:1,k),!$&&!S&&e.wait(M.answer,y.ring)),L(C)&&r.play("lunge",0,R[0],R[1]),N&&L(N[0])&&r.play("swim",0,N[1],N[2]),M.fake){let{caught:z,trick:ee}=y;if(S)L(z+ee.swing)&&r.play("lunge",0,.5,1.55),L(z+ee.rush)&&r.play("lunge",0,1,.85);else if(!$){if(L(y.hit)&&e.poise(O.gap),-q>=O.gap&&-q<O.counter){let oe=(-q-O.gap)/(O.counter-O.gap);a.glint(e.opening(I),.045+.255*oe)}L(y.hit+O.counter)&&c.act("ready")}}i.attack({side:I,t:(V=y.thrust)!=null?V:m,R:C,a:H,e0:A,reach:M.reach,hit:y.hit,man:o,contact:l,window:O,trick:y.trick,caught:y.caught}),i.lidTo=T?1:m<.4?0:-.22*H,T||(s.uStorm.value=.5+.22*H+w.storm);let G=(m-(y.hit-y.ring))/y.ring,W=M.answer==="opposite";a.ring.position.set(W?I>0?-1.6:2.12:l.x,W?-3:l.y,11.4),a.uR.value=.235+.62*Math.pow(Math.max(0,1-G),1.15),a.uA.value=!T&&G>0&&!$&&!S?ae(0,.12,G)*(1-ae(1,1.1,G)):a.uA.value*Math.exp(-E*30),a.uNow.value=w.guided&&q<O.risk?1:0,T&&!d&&q<.3&&(d=!0,a.glint(c.tip(u).lerp(c.grip(h),.4)))}function p(f,y){let m=f.move.answer==="opposite";t.stamp(y+"@58",.95,y==="\u96AA",y==="\u7D76",m||f.move.fake?o.x-f.side*2:l.x+1.35*f.side,m?-1.08:-1.36,11.6)}return{prepare:g,advance:v,grade:p}}_t();function vd(n,e,t){let{u:i,shared:U,fx:s,audio:a,weapon:r,kick:c,man:o,land:l,motion:u}=n,{dodge:h}=o,{aimTo:d,IDLE_AIM:g,off:v,setOff:p,thrown:f}=u,{MAN:y,CONTACT:m,spark:x}=e,E=Re();function $({side:R,night:N},L,C){u.recede(C),p(E.set(u.from.x,u.from.y,u.from.z).multiplyScalar(1-ae(.1,.7,C))),u.lidTo=+N,C>.3&&(h.to=0)}function S({side:R,end:N,night:L},C,q){u.recede(q),u.lidTo=L?1:q>.1&&q<.45?.7:0,f(q,N*1.05,R),d.set(8,6,16).lerp(g,ae(.3,.8,q)),u.jawTo=q<.4?.72:.1,u.headRate=q<.5?14:7}function I({night:R,hot:N,flow:L,tier:C},q){s.uA.value=0,N&&(i.uNight.value=.37*Math.min(1,q/.08)*(L?1:1-ae(.22,.5,q)),U.uCore.value=i.uNight.value),R&&C==="\u7D76"&&(i.uDim.value=Math.min(i.uDim.value,ae(.05,.6,q)))}function M(){i.uNight.value=U.uCore.value=0}function w({side:R,night:N,message:L,life:C,ink:q}){return o.lose(C),a.play("miss"),q?(c.set(0,-.35,0),e.freeze=.06):c.set(-.25,-.55,0),l.act("fall"),N&&s.cut(Re(y.x,-2.6,11.4),-.9*R+Math.PI/2,!0,7,null,1),L&&t.stamp(L+"@58",.76,!0,!1,1,.3,11.6,!0),()=>{s.uSp.value=i.uFade.value=0}}function T({night:R,ink:N},L,C,q){let H=ae(.18,.95,C);E.set(u.from.x,u.from.y,u.from.z).multiplyScalar(1-H),p(E),u.recede(C),R?i.uFade.value=.8*ae(N,N+.05,C)*(1-ae(.62,1,C)):s.uSp.value=Math.max(0,Math.min(1,(C-N)/(1.05-N))),s.uA.value=0,h.to=0,u.jawTo=N?.1:Te(.6,.1,H),d.copy(g),u.headRate=7,u.lidTo=R?1:0}function O(R,N){R.n0=R.night?1:i.uNight.value,U.uBurst.value[R.armor]=.001,m.y=-2,x(!0),e.freeze=N.freeze,c.set(0,.4,0),a.play(r.sound,0,1.1,.7),a.play(r.chime,.1,1.2),R.night||(a.hush(.25,.2),a.play("night",.05,.8)),l.act("draw")}function k({side:R,n0:N},L,C,q){let H=ae(0,.56,C);v.x=Te(u.from.x,.52,H)+u.jolt.x,v.y=Te(u.from.y,-.84,H)+u.jolt.y,v.z=Te(u.from.z,-.4,H)+u.jolt.z,h.to=0,d.set(7,2,18),u.jawTo=.5,u.headRate=C<.6?12:5,u.lidTo=C>.12?1:0,s.uA.value=0,i.uNight.value=Te(N,1,Math.min(1,C/.2)),U.uCore.value=Math.max(U.uCore.value,ae(.05,.5,C)),C>.3&&(i.uDim.value*=Math.exp(-q*8))}return{withdraw:$,rebound:S,flash:I,clearFlash:M,lost:w,stagger:T,shatter:O,expose:k}}_t();var Ei=.452,yd=.05,Ki=[{x:-.056,size:.042,k:1},{x:.037,size:.031,k:.72},{x:.114,size:.025,k:.5},{x:.16,size:.012,k:0}],xd=.07,Jx=.176,Bo={x:.04,w:.166,h:.064},Wx=[.52,.302];function Md({sc:n,spine:e,N:t,fx:i,shared:U},s,a){let{bar:r}=i,c=w=>.5+w/U.uAsp.value,o=[],l=!1,u=0,h=0,d=0,g=null,v=!1,p=-9;function f(w,T){o=w,l=T,u=h=d=0,g=null,v=!1,p=-9,r.hide(),r.at=[l?.55:c(Ki[0].x),Ei]}function y(w){let T=Math.cos(w),O=Math.sin(w),k=-9,R=12;for(let N=6;N<t-12;N++){let[L,C]=n(e.p[N]);if(L<.12||L>.88||C<.53)continue;let q=n(e.p[N-1]),H=n(e.p[N+1]),A=(H[0]-q[0])*U.uAsp.value,G=H[1]-q[1],W=Math.abs(A*O-G*T)/Math.hypot(A,G),V=Math.max(0,1-Math.abs(N-p)/6);for(let ee of U.uScar.value)ee>=0&&(V+=Math.max(0,1-Math.abs(ee*(t-1)-N)/3));let z=W-V-.5*Math.abs(L-.5)-.6*Math.abs(C-.64);z>k&&(k=z,R=N)}return p=R}function m(w,T,O){return d=w,{k:y(o[w]),ang:o[w],t:0,dur:T,teach:O}}function x(w){let T=Math.max(0,Math.min(Ki.length-2,Math.floor(w))),O=Math.min(1,Math.max(0,w-T)),k=Ki[T],R=Ki[T+1];return{x:Te(k.x,R.x,O),size:Te(k.size,R.size,O),k:Te(k.k,R.k,O)}}function E(w,T,O){if(u=Math.min(1,Math.max(0,u+(v||d>=o.length?-O/.12:O/.3))),l){w&&(r.time.u.uP.value=w.t/w.dur),r.time.u.uTap.value=1;let k=w?Math.min(1,w.t/.1)*(1-ae(w.dur-.1,w.dur,w.t)):0;return r.show(r.time,k,r.at[0],Ei,.074,.074)}g&&(g.t+=O),(!g||g.t>=xd)&&(h=Math.min(d,h+O/.08));for(let k of[r.wipe,r.under])r.show(k,u,c(Bo.x),Ei,Bo.w,Bo.h);for(let k=0;k<4;k++){let R=d+k,N=r.arrows[R%4];if(v||k>2||R>=o.length){r.show(N,0);continue}let L=x(R-h),C=!k;N.u.uTurn.value=o[R],N.u.uHot.value=0,N.u.uGo.value=C&&T&&w&&w.t<w.dur*.55?Te(-.1,1.25,w.t/.82%1):-1;let q=L.k*ae(.25+.2*k,.6+.2*k,u);r.show(N,C&&!w?q*.8:q,c(L.x),Ei,L.size,L.size)}g&&g.t<g.life&&$(),r.time.u.uTap.value=0,w&&(r.time.u.uP.value=w.t/w.dur),r.show(r.time,w?Math.min(1,w.t/.08):0,c(Ki[0].x),Ei,yd/.86,yd/.86)}function $(){let{i:w,ang:T,t:O,life:k,bad:R}=g,N=O/k,L=R?0:.02*N,C=r.arrows[w],{size:q}=Ki[0];C.u.uTurn.value=T,C.u.uGo.value=-1,C.u.uHot.value=+R,r.show(C,(1-N)*1.5,c(Ki[0].x+Math.cos(T)*L),Ei+Math.sin(T)*L,q,q)}function S(w,T,O){let k=e.p[w.k].clone();k.z+=2.5,U.uScar.value[(T-1)%9]=w.k/(t-1),s.cutAt(k,w.k,w.ang,!1,6),g={i:d%4,ang:w.ang,t:0,life:xd,bad:!1},d++,O&&a.pin(O+"@110",.74,[c(Jx),Ei],{stay:3})}function I(w,T){return Math.hypot((w-r.at[0])*innerWidth,(T-r.at[1])*innerHeight)<Math.max(64,innerWidth*.19)}function M(w){r.hide(),v=!0,l||(g={i:d%4,ang:o[d],t:0,life:.4,bad:!0}),a.pin(w+"@58",.95,[l?.55:.67,Ei],{stay:.7})}return{begin:f,point:m,draw:E,near:I,slash:S,fail:M,hide:r.hide,tell:(w,T,O)=>a.caption(w,T,O,Wx)}}_t();function wd({shared:n,u:e,big:t,audio:i,sc:U,eye:s,motion:a},r){let{setOff:c,aimTo:o,IDLE_AIM:l}=a,u=Re(),h=Re(1.2,-2.7,9.6),d=Re(0,1.2,32),g=1.05;function v(x,E,$){c(u.set(a.from.x,a.from.y,a.from.z).multiplyScalar(1-ae(0,1,$))),o.copy(l),a.jawTo=.1,a.lidTo=$>.15?0:1,a.headRate=5,e.uDawn.value===0&&(e.uHit.value.set(...U(s(u))),i.hush(1.6,1.5)),e.uDawn.value=Math.max(1e-4,ae(.1,1.1,$)),n.uCore.value=1-ae(.1,.9,$)}function p(x,E,$){c(u.set(a.from.x,a.from.y,a.from.z).multiplyScalar(1-ae(0,1.1,$))),o.copy(l),a.jawTo=.02,a.lidTo=1,a.headRate=4,e.uNight.value=1,e.uDim.value=ae(.3,1.3,$),n.uCore.value=1-.5*ae(.3,1.3,$)}function f({power:x},E,$,S){let I=ae(0,.7,$)*(1-ae(1.75,E.to,$));c(u.copy(h).multiplyScalar(I).addScaledVector(a.from,1-ae(0,.7,$))),o.copy(l).lerp(d,I),a.jawTo=.02,a.headRate=8,a.lidTo=$<g?-.2*I:ae(g,g+.16,$),$<1.9&&e.uHit.value.set(...U(s(u)));let M=ae(.05,.75,$);$<g?(e.uDawn.value===0&&i.hush(1,.8),e.uDawn.value=Math.max(1e-4,M),n.uCore.value=1-M):(e.uDawn.value>0&&(y(),i.play("night",.08,1.1,.6)),e.uNight.value=ae(g+.1,g+.85,$),n.uCore.value=.5*e.uNight.value,e.uDim.value=ae(g+.6,E.to,$));let w=ae(g,g+.12,$)*(1-ae(E.to-.4,E.to-.1,$));t.forEach((T,O)=>{let k=x.name[O];if(!k)return T.forget();T.set(k+"@150",.99),T.anchor=[.875,.845-O*.074],T.m.position.z=11.6,T.uGold.value=.92*e.uNight.value,T.uA.value=w}),w>0&&r.caption(x.quote,S,.62,[.5,.3],e.uNight.value)}function y(){e.uDawn.value=e.uNight.value=n.uCore.value=0}function m(x){e.uDim.value=Te(e.uDim.value,1,1-Math.exp(-x*4)),n.uCore.value=Te(n.uCore.value,.5,1-Math.exp(-x*4)),e.uNight.value=1}return{brighten:v,darken:p,shut:f,dawnEnd:y,night:m}}_t();function $d(n,e,t){let{u:i,shared:U,land:s,fx:a,big:r,spine:c,N:o,motion:l,man:u,kick:h,audio:d,weapon:g,water:v,sc:p}=n,{off:f,aimTo:y}=l,m=Re(),x=new Set(["stroke","strike"]);function E(A){A.last=-1,A.beats=A.timeline.filter(G=>x.has(G.do)).map(G=>G.t),A.from={...f},A.dark=0,t.reset(),a.slow=!0,a.uT.value=-1,i.uFlash.value=0;for(let G of a.cuts)G.uC.value=-1;r.forEach((G,W)=>{G.uA.value=0,A.name[W]&&(G.set(A.name[W]+"@150",.99),G.uGold.value=.92,G.m.position.z=11.6,G.anchor=[.875,.845-W*.074])}),d.hush(.1,.15),d.play("swim",0,1.2,.7),d.play("lunge",Math.max(0,A.wind-.24),1.1,.62)}function $(A,{name:G,face:W}){W&&s.face(W),s.act(G)}function S(A,G,W){let{peak:V,wind:z}=A,ee=W-A.last,oe=ae(0,z,W),Z=ae(G.to-.62,G.to-.12,W);A.stop&&W>=A.stop.t-.004&&(e.freeze=A.stop.hold,d.play("lunge",A.stop.hold,1.1,.5),A.stop=null),A.quake&&W>=A.quake.t&&(h.set(0,-A.quake.k,0),d.play("miss",0,.7,.7),A.quake=null),i.uNight.value=U.uCore.value=1;let re=A.last<0?0:A.dark*(1-.62*ae(.02,.05,ee))*(1-ae(.08,.26,ee));i.uDim.value=Math.max(.47*oe*(1-ae(A.beats[0],A.beats[0]+.14,W)),re,A.still||0),f.x=Te(A.from.x,G.head,oe),f.y=Te(A.from.y,-1.34,oe),f.z=Te(A.from.z,.16,oe),y.set(7,1,18),l.jawTo=.3,l.headRate=11,l.lidTo=1-ae(V,V+.06,W),u.dodge.to=0,I(A,W,Z),a.uSpray.value.w=A.wet&&ee<.9?ee:-1,a.foam.visible=a.uSpray.value.w>=0,a.age.value=A.force&&ee<.62?ee:-1,a.debris.visible=a.age.value>=0}function I(A,G,W){if(a.wound.visible=!!A.gash,!A.gash)return;let V=G-A.gash.t,z=A.fell?ae(A.fell,A.fell+.16,G):0;a.uSplash.value=1-Math.exp(-V*34),a.uOpen.value=Math.min(1,V/.045+.02)*(1-.35*ae(.1,.5,V))*(1-Math.max(W,z)),a.wound.position.copy(c.p[A.gash.k]),a.wound.position.z+=1.5}function M(A,G,W,V,z){return U.uHurtS.value=G,l.flinch(z,{side:W,force:V,at:G})}function w(A,{t:G,x:W,y:V,angle:z,size:ee,thin:oe,run:Z}){A.last=G,A.angle=z,A.dark=1,a.cut(m.set(W,V,11),z,!0,ee,null,2,oe,Z),U.uBlade.value.set(...p(m),z),d.play(g.sound,0,.8,1.25)}function T(A,G){var Se;let{x:W,y:V,angle:z,size:ee,thin:oe,hold:Z,at:re=.43,hurt:le="reel"}=G;A.last=G.t,A.dark=1;let X=W===0?A.sd:W<0?1:-1,Ue=A.force=G.force*A.k;ee&&a.cut(m.set(W,V,11),z,!0,ee,null,2,oe);let P=Math.round(re*(o-1));a.origin.value.copy(c.p[P]),a.origin.value.z+=2.5,a.power.value=Ue,a.age.value=0,a.debris.visible=!0,A.wet=!!G.wet,A.wet?(a.uSpray.value.copy(a.origin.value).setW(0),a.uSwash.value=G.wet):A.gash={k:P,t:G.t},a.wound.rotation.z=((Se=z!=null?z:A.angle)!=null?Se:.9)+.12,a.wound.scale.setScalar(2.3*Ue),i.uHit.value.set(...p(a.origin.value)),U.uHurt.value=1.4,A.stop={t:G.t+M(A,re,X,Ue,le),hold:Z},h.set(X*.26,.34,0).multiplyScalar(Ue),d.play(g.sound,0,1.1,.86/G.force),d.play(g.chime,.05,G.force,.85),G.t===A.peak&&d.play("night",.02,1.1,.6)}function O(A,{t:G,name:W,quake:V}){let z=l.flinch(W,{side:A.sd,force:A.k,at:.43});V&&(A.fell=G),V&&(A.quake={t:G+z,k:V})}function k(A,G,W){A.still||d.hush(0,.12),A.still=W>=G.to?0:.001+.94*ae(G.from,G.from+.1,W)}function R(A,G,W){let V=W-A.peak+.02,z=V>0?.82*(1-Math.exp(-V*15))+.18*ae(.05,.9,V):0,ee=ae(0,A.wind*.8,W);U.uBanks.value.set(ee,z,ae(.5,1.15,V),0),a.sea.visible=ee>0&&W<G.to}function N(A,G,W){i.uRift.value=.001+.86*ae(G.from,G.to,W)}function L(A,G,W){r.forEach((V,z)=>{A.name[z]&&(V.uA.value=ae(.01+z*.042,.085+z*.042,W)*(1-ae(G.to-.23,G.to-.03,W)))})}function C(A){var W;let G=(W={\u7D76:1,\u96AA:.5}[A.tier])!=null?W:.2;t.pin(A.tier+"@58",.72,[.875,.545],{seal:G,stay:1.15}),d.play("cue",0,.5,.8)}function q(){r.forEach(A=>A.uA.value=0),(s.facing<0||s.film.now.size!==1)&&(s.face(1),s.act("ready")),v.ebb(),a.slow=!1,a.age.value=-1,a.debris.visible=!1,i.uRift.value>0&&(i.uNight.value=0),U.uBanks.value.set(0,0,0,0),a.sea.visible=a.wound.visible=a.foam.visible=!1,a.uOpen.value=0,a.uSpray.value.w=-1,i.uRift.value=0}let{rise:H}=v;return{start:E,act:$,charge:S,stroke:w,strike:T,hurt:O,hush:k,clouds:R,waves:H,rift:N,inscription:L,return:C,close:q}}_t();Be();var Ed=7,Sd=12,Nr=[];for(let n=0;n<=Ed;n++)for(let e=0;e<Sd;e++){let t=n/Ed*Math.PI,i=e/Sd*Math.PI*2;Nr.push([Math.sin(t)*Math.cos(i),Math.cos(t),Math.sin(t)*Math.sin(i)])}function _d(n){let e=[];return n.traverse(t=>{if(!t.isMesh)return;let{array:i,count:U}=t.geometry.attributes.position,s=Nr.map(()=>[-1/0,0]);for(let r=0;r<U;r++){let c=i[r*3],o=i[r*3+1],l=i[r*3+2];for(let u=0;u<Nr.length;u++){let[h,d,g]=Nr[u],v=c*h+o*d+l*g;v>s[u][0]&&(s[u]=[v,r])}}let a=[...new Set(s.map(r=>r[1]))];e.push([t,a.map(r=>new K().fromArray(i,r*3))])}),e}_t();var Yo=Rn.h/Rn.w,Bx=13.08,Qo=.079,Yx=.105,Qx=.25,Xx=.2,Rd={won:{rim:.025,foot:.037,open:1},lost:{rim:.1,foot:.1,open:1.16}};function Td({cam:n,head:e,land:t,spine:i,N:U,shared:s}){let a,r,c=Re(),o=null,l=0;function u(y,m,x){m.updateWorldMatrix(!0,!1);for(let E of x){c.copy(E).applyMatrix4(m.matrixWorld).project(n);let $=c.x*.5*n.aspect,S=c.y*.5+.5;y.left=Math.min(y.left,$),y.right=Math.max(y.right,$),y.low=Math.min(y.low,S),y.top=Math.max(y.top,S)}return y}let h=()=>({left:9,right:-9,low:9,top:-9});function d(y){let{pos:m,count:x}=t.figure,E=Array.from({length:x()[0]},($,S)=>Re().fromArray(m,S*3));return u(y,t.man,E)}function g(y){let m=i.P.slice(U>>1).flatMap(({x,y:E,z:$,w:S})=>[Re(x-S,E,$),Re(x+S,E,$)]);return u({...y,low:9,top:-9},t.g.parent,m)}function v(){o&&(o=null,n.clearViewOffset(),t.fit(s.uAsp.value))}function p(y,m,x){if(v(),n.updateMatrixWorld(),y.crop!==void 0){x(y.lift,y.near,y.haze);let{crop:k,open:R}=y;return o={left:0,right:0,low:k-(R-1)*Yo*.7,top:0,open:R,sky:k},f()}let{rim:E,foot:$,open:S}=m?Rd.lost:Rd.won,I=h();r!==e.spec&&(a=_d(e.g)),r=e.spec;for(let[k,R]of a)u(I,k,R);let M=I.top+E,w=y.stay?Qo-$:Math.min(Xx+Qo-$,Math.max(Yx,M-Yo*S));x(y.stay?0:(w+$-Qo)*Bx,y.near);let{left:T,right:O}=y.near?g(d(I)):d(I);return o={left:T-E*.5,right:O+E*.5,low:w,top:M,open:S,sky:Math.max(w,Qx)},f()}function f(){l=s.uAsp.value;let{left:y,right:m,low:x,top:E,open:$,sky:S}=o,I=Math.max($,(m-y)/l,(E-x)/Yo),M=Math.max(m/l-I/2,Math.min(y/l+I/2,0));return n.setViewOffset(l,1,(.5+M-I/2)*l,1-x+(S-1)*I,I*l,I),t.fit(l*I,l*M),S}return{set:p,clear:v,settle:f,stale:()=>!!o&&l!==s.uAsp.value}}function Id(n,e){let{u:t,fx:i,head:U,big:s,audio:a,weapon:r,tip:c,pop:o,card:l,shared:u,sc:h}=n,{put:d,take:g,raise:v}=e,p=Td(n),f=[0,0,1,1],y=w=>(w=Math.min(1,Math.max(0,w)),w<.5?4*w*w*w:1-(2-2*w)**3/2),m=!1,x,E;function $(){if(m=!1,l.step>=0){i.age.value=-1,i.debris.visible=!1,n.water.ebb(),u.uBanks.value.set(0,0,0,0),i.sea.visible=i.wound.visible=i.foam.visible=!1,i.uOpen.value=0,i.uSpray.value.w=-1,t.uRift.value=0,i.uT.value=-1;for(let w of i.cuts)w.uC.value=-1}l.hide(),v(0),n.veil.renderOrder=qn.veil,p.clear();for(let w of["uCard","uTint","uFade"])t[w].value=0;t.uFill.value=1,t.uRank.value=-2}function S({r:w,snap:T,items:O,fail:k,fresh:R,ahead:N}){m=!0;let L=T||g();d(L);let C=!!L.lift;n.veil.renderOrder=C?qn.haze:qn.veil,n.veil.scale.set(C?.68:1,C?.83:1,1),E=p.set(L,!w.won,v),s.forEach(q=>q.uA.value=0),i.pu.uA.value=i.uA.value=i.uSp.value=c.uA.value=o.uA.value=t.uFlash.value=t.uDim.value=t.uDawn.value=0,i.bar.hide(),w.won||t.uHit.value.set(...h(U.g.position)),t.uRank.value=x=w.rank,t.uNight.value=w.rank===3?1:0,u.uNightK.value=w.rank===3?1:0,u.uCore.value=w.rank===3?1:0,l.show(w,O,k,{fresh:R,ahead:N}),a.play("dawn",0,w.rank>0?1:.5)}function I(w,T){let{r:O,total:k}=w,R=.55;if(T<R){t.uFill.value=1.25*(1-y(T/R));return}m||S(w),p.stale()&&(E=p.settle());let N=y((T-R)/1.15);t.uCard.value=N,l.pic().forEach((V,z)=>t.uRect.value.setComponent(z,Te(f[z],V,N)));let L=Rn.h/Rn.w;t.uCrop.value.set(E,Te(1,L,N));let C=O.won?1.35:.78+.16*(1-O.next[1]/k);t.uFill.value=C*ae(R,R+1.7,T),t.uTint.value=O.rank===3||O.rank<1?1:Math.max(1e-4,ae(R+.7,R+2.1,T)),l.uA.value=ae(R+.8,R+1.3,T);let q=R+1.35,H=l.n,A=T<q?0:Math.min(H,1+Math.floor((T-q)/.07)),G=q+H*.07+.35,W=T>G+.95?15:T>G+.4?14:T>G?13:1;if(W>l.step||A>l.k){if(W<13&&A){let V=l.list[A-1];a.play(V.ult?r.sound:"cue",0,V.ult?.5:.35,V.t==="\u7D76"?1.7:V.t==="\u96AA"?1.35:1)}else W===13&&(a.play(r.sound,0,.9,.6),a.play(r.chime,.05,O.rank>=2?1.3:.5));if(l.to(W,A),W===15)return!0}}function M(w){t.uRank.value=w?2:x,w&&t.uRect.value.set(9,9,1,1)}return{show:I,hide:$,aside:M,asks:l.asks,get staged(){return m}}}function bd(n){let{fx:e,u:t,shared:i,land:U,motion:s,cam:a}=n,r=dd(a),c=pd(n),o={...n,man:c,kick:r.kick},l=hd(o),u=md(o),h=vd(o,l,u),d=wd(o,u),g=$d(o,l,u),v=fd(o),p=Id(o,v),f={at:o.album.at,show(M){o.album.open||p.aside(!0),o.album.show(M)},hide(){o.album.open&&(o.album.hide(),p.aside(!1))}},y=0;function m(){l.stop(),g.close(),u.reset(),p.hide(),i.uBurst.value.set(0,0,0),i.uCrack.value.set(0,0,0),e.pu.uK.value=0,i.uScar.value.fill(-1);for(let M of["uRegrow","uCore","uHurt"])i[M].value=0;for(let M of["uNight","uDawn","uMiss","uDim","uFlash"])t[M].value=0;c.reset(),o.land.rest(),s.rest()}function x(M,{phase:w,active:T,breaking:O,h:k,crack:R,remaining:N}){let{armor:L,need:C}=w,q=i.uCrack.value;T?q[L]=Te(q[L],R,1-Math.exp(-M*9)):O&&k>.1&&(q[L]=0);let{pu:H}=e;H.uNn.value=C,H.uK.value=T?Te(H.uK.value,R*C,1-Math.exp(-M*8)):O?C:0,H.uA.value=Te(H.uA.value,T?1:0,1-Math.exp(-M*(T?7:14)));let A=o.big[0];if(T){A.anchor=null,A.set(N+"@50",.44);let G=i.uHud.value.w;A.m.position.set(-.455*12.67*a.aspect+.69,6.61+(G-.944)*12.67,11.6),A.uGold.value=+(!!w.night||e.uSp.value>0),A.uA.value=H.uA.value}else A.text.endsWith("@50")&&(A.uA.value=O?0:H.uA.value)}function E(M,w){let T=M;l.freeze>0&&(l.freeze-=M,T=M*.06),p.staged?T=M:(e.tick(e.slow?T:M),U.tick(T),e.uShow.value=Math.min(1,e.uShow.value+M*(e.uShow.value<.25?6:30)));let O=i.uBurst.value;for(let k of"xyz")O[k]>0&&(O[k]+=T);return l.advance(T),s.spring(T),c.spring(T),t.uFlash.value*=Math.exp(-T*9),u.start(T,w.night),i.uStorm.value=.5,x(T,w),T}function $(M,w,T){let{frozen:O,card:k,night:R,tilt:N,rate:L,follow:C}=T;if(R&&N&&d.night(w),u.end(w,k),e.uT.value>=0&&!k&&(e.uT.value+=w,e.uT.value>2&&(e.uT.value=-1)),p.staged){O&&(i.uTime.value+=M*.3);return}w*=L,y+=w,i.uTime.value=y,T.time=y,T.delay=T.reacting?.42*ae(.3,1,T.h)+.05:.42,r.update(y,M),s.update(w,M,T),c.update(w,M,y),l.follow(C)}function S(){o.draw(p.staged?i.uTime.value:y,p.staged)}function I({top:M,bottom:w,left:T,right:O,cramped:k}){t.uLift.value=k?Math.max(0,w-.11):0;let R=Math.min(.944,.965-M),[N,L,C]=R===.944?[.124,0,1]:[.006,.04,.62];i.uHud.value.set(N,R-L-t.uLift.value,C,R),o.card.fit({top:M,bottom:w,left:T,right:O,cramped:k}),o.album.fit({top:M,bottom:w,left:T,right:O})}return{reset:m,fit:I,lift:()=>t.uLift.value,start:E,end:$,draw:S,man:c,hit:l,text:u,guard:h,sky:d,special:g,card:p,album:f,attack:gd(o,l,u),chain:Md(o,l,u),audio:o.audio,remember:s.remember,take:v.take,play:ld({hit:l,guard:h,light:d,special:g}),ready:()=>o.card.step>=15,turn:M=>o.dress(M,!0),regroup(){e.pu.uK.value=0}}}var Xo={};Rt(Xo,{edge:()=>t4,enter:()=>e4});var jx=n=>[n.clientX/innerWidth,1-n.clientY/innerHeight];function Fd(n,e){let t=i=>{i.preventDefault(),e(...jx(i))};return n.addEventListener("pointerdown",t),()=>n.removeEventListener("pointerdown",t)}function e4({canvas:n,game:e,stage:t}){return e.begin(!0),Fd(n,(i,U)=>e.tap(i,U-t.lift()))}var t4=n=>({...n,bottom:Math.max(.2,n.bottom),right:Math.max(.17,n.right),cramped:!0});function Ad(n,e,t){let{fx:i,shared:U,paint:s,spine:a,head:r,card:c,album:o,sc:l,land:u}=n;window.__={...e,fx:i,shared:U,paint:s,spine:a,head:r,card:c,album:o,land:u,man:t.man,signs:[n.tip,n.pop,...n.big],sc:l,get FEED(){return e.feed()},who:()=>n.caption.beast.name,draw:t.draw,fit:t.fit}}var n4=dy.deferFeedReady(),Or=new URLSearchParams(location.search),kd=document.querySelector("canvas"),i4={feed:async()=>Xo,detail:()=>import("./scenes/detail.js")},ec,jo,Jn,ys,xs,tc=!1;async function Od(){!Jn||ec===jo||(jo=ec,ys==null||ys(),ys=null,xs=await i4[jo](),Jn.stage.fit(xs.edge(nc)),ys=xs.enter(Jn))}var nc;dy.watchSafeArea(n=>{var s;let{left:e,top:t,right:i,bottom:U}=(s=n==null?void 0:n.safeArea)!=null?s:{left:innerWidth*.08,top:innerHeight*.126,right:innerWidth*.8,bottom:innerHeight*.75};nc={left:e/innerWidth,top:t/innerHeight,right:1-i/innerWidth,bottom:1-U/innerHeight},xs&&Jn.stage.fit(xs.edge(nc))});dy.onLifecycleChange(n=>{var e;tc=!n.visible,Jn==null||Jn.stage.audio.sleep(tc),ec=(e=n.scene)!=null?e:"feed",Od()});async function U4(){let n=kc(),e=Gc(n),t=await LU(Gn.beasts[0]),i=await od(kd,Or,t.beast.body,{weapon:Bi,acts:ci.acts},{ranks:Yn.map(u=>u.name),han:Qn,words:Is}),U=Or.has("beast")?[Or.get("beast")]:Gn.beasts,s=qU(n,U);await i.dress(s===t.id?t:await LU(s));let{motions:a,hurts:r}=i.motion;Wi(Mc(ci,{motions:a,hurts:r,sounds:i.audio.names,figure:i.land.names,cues:Jo}));let c=bd(i),o=Cu(c,{progress:n,save:e,line:U,shelf:await Hc()});Ad(i,o,c),Jn={canvas:kd,game:o,stage:c},addEventListener("pointerup",c.audio.unlock),await Od(),i.warmup(c.draw),n4();let l=i.rest();Or.has("still")?(await l,c.draw(),window.__ready=!0):requestAnimationFrame(Cd)}var Nd=0;function Cd(n){requestAnimationFrame(Cd);let e=Math.min(.04,(n-Nd)/1e3||.016);Nd=n,!tc&&(Jn.game.step(e),Jn.stage.draw(),window.__ready=!0)}U4();
