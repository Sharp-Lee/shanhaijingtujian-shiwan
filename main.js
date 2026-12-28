var Pd=Object.create;var Pr=Object.defineProperty;var Vd=Object.getOwnPropertyDescriptor;var zd=Object.getOwnPropertyNames;var Zd=Object.getPrototypeOf,Kd=Object.prototype.hasOwnProperty;var ue=n=>t=>{var e=n[t];if(e)return e();throw new Error("Module not found in bundle: "+t)};var jt=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var cn=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Re=(n,t)=>{for(var e in t)Pr(n,e,{get:t[e],enumerable:!0})},Jd=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let U of zd(t))!Kd.call(n,U)&&U!==e&&Pr(n,U,{get:()=>t[U],enumerable:!(i=Vd(t,U))||i.enumerable});return n};var ln=(n,t,e)=>(e=n!=null?Pd(Zd(n)):{},Jd(t||!n||!n.__esModule?Pr(e,"default",{value:n,enumerable:!0}):e,n));var Yr={};Re(Yr,{default:()=>rp});var rp,Qr=jt(()=>{rp={name:"\u5DF4\u86C7",aliases:["\u4FEE\u86C7"],source:"\u6D77\u5185\u5357\u7D93",quote:"\u5DF4\u86C7\u98DF\u8C61 \u4E09\u6B73\u800C\u51FA\u5176\u9AA8",traits:[["\u5F62","\u9752\u9EC3\u8D64\u9ED1 \u4E00\u8AAC\u9ED1\u8EAB\u9752\u9996"],["\u5C45","\u6D77\u5185\u5357\u5883 \u7280\u725B\u4E4B\u897F"],["\u80FD","\u4E00\u53E3\u541E\u8C61 \u4E09\u5E74\u624D\u5410\u51FA\u9AA8"],["\u7528","\u541B\u5B50\u670D\u98DF \u5FC3\u8179\u7121\u75C5"]],lore:["\u5DF4\u86C7\u98DF\u8C61 \u4E09\u6B73\u800C\u51FA\u5176\u9AA8","\u541B\u5B50\u670D\u4E4B \u7121\u5FC3\u8179\u4E4B\u75BE","\u5176\u70BA\u86C7 \u9752\u9EC3\u8D64\u9ED1","\u4E00\u66F0\u9ED1\u86C7\u9752\u9996 \u5728\u7280\u725B\u897F"],body:"zhulong",head:"dragon",look:{horns:0,mane:0,whisker:0,spike:0,tuft:.35,fin:0,girth:1.35,red:.6,dark:.65,gild:0},lives:3,phases:[{id:"cloud",armor:"x",deck:["bite","bite","tail","bite"],pace:.92,guided:!0,fixed:!0,storm:0,bed:.25},{id:"wave",armor:"y",deck:["feint","tail","bite","feint","tail"],pace:.83,fixed:!0,night:!0,storm:.05,bed:.1},{id:"sky",armor:"z",deck:["bite","feint","bite","tail","feint","bite"],pace:.73,storm:.25,bed:.1}],poses:[{at:[.43,.78,13.6],back:[-.1,1.7,-4.6],roll:0,bow:0,offset:.09},{at:[.03,1.22,15.2],back:[2.5,1.3,-4.8],roll:-.42,bow:1.3,offset:.61},{at:[.88,1.22,16.6],back:[.9,2.2,-7],roll:.3,bow:-2,offset:.09}],nightSpeed:.92,nightWeight:1.5}});var Wr={};Re(Wr,{default:()=>ap});var ap,Xr=jt(()=>{ap={name:"\u61C9\u9F8D",aliases:["\u5E94\u9F99"],source:"\u5927\u8352\u6771\u7D93",quote:"\u65F1\u800C\u70BA\u61C9\u9F8D\u4E4B\u72C0 \u4E43\u5F97\u5927\u96E8",traits:[["\u5F62","\u9F8D\u8EAB\u6709\u7FFC \u898B\u90ED\u749E\u6CE8"],["\u5C45","\u5927\u8352\u6771\u5317 \u5F8C\u53BB\u5357\u65B9"],["\u80FD","\u84C4\u6C34\u884C\u96E8 \u6240\u5230\u4E4B\u8655\u591A\u96E8"],["\u4E8B","\u52A9\u9EC3\u5E1D\u6BBA\u86A9\u5C24 \u53C8\u6BBA\u5938\u7236"]],lore:["\u5927\u8352\u6771\u5317\u9685\u4E2D","\u6709\u5C71\u540D\u66F0\u51F6\u7281\u571F\u4E18 \u61C9\u9F8D\u8655\u5357\u6975","\u6BBA\u86A9\u5C24\u8207\u5938\u7236 \u4E0D\u5F97\u5FA9\u4E0A","\u6545\u4E0B\u6578\u65F1 \u65F1\u800C\u70BA\u61C9\u9F8D\u4E4B\u72C0","\u4E43\u5F97\u5927\u96E8"],body:"zhulong",head:"dragon",look:{horns:1.25,mane:.6,whisker:1.2,spike:1,tuft:1.3,fin:1.8,girth:.95,red:.15,dark:0,gild:.9},lives:3,phases:[{id:"cloud",armor:"x",deck:["tail","bite","tail"],pace:.95,night:!0,guided:!0,fixed:!0,storm:.3,bed:.25},{id:"wave",armor:"y",deck:["bite","feint","tail","bite"],pace:.86,fixed:!0,storm:0,bed:.1},{id:"sky",armor:"z",deck:["tail","feint","bite","tail","feint"],pace:.76,night:!0,storm:.35,bed:.1}],poses:[{at:[.43,.78,13.6],back:[-.1,1.7,-4.6],roll:0,bow:0,offset:.09},{at:[.03,1.22,15.2],back:[2.5,1.3,-4.8],roll:-.42,bow:1.3,offset:.61},{at:[.88,1.22,16.6],back:[.9,2.2,-7],roll:.3,bow:-2,offset:.09}],nightSpeed:.92,nightWeight:1.5}});var jr={};Re(jr,{default:()=>op});var op,ta=jt(()=>{op={name:"\u71ED\u9F8D",aliases:["\u70DB\u9F99"],source:"\u5927\u8352\u5317\u7D93",quote:"\u5176\u7791\u4E43\u6666 \u5176\u8996\u4E43\u660E",traits:[["\u540D","\u53C8\u53EB\u71ED\u9670 \u7167\u4EAE\u5E7D\u6697 \u56E0\u6B64\u5F97\u540D"],["\u5F62","\u4EBA\u81C9\u8C4E\u76EE \u86C7\u8EAB\u8D64\u7D05 \u9577\u4E00\u5343\u91CC"],["\u5C45","\u897F\u5317\u6D77\u5916 \u8D64\u6C34\u4EE5\u5317 \u7AE0\u5C3E\u5C71"],["\u6C23","\u5439\u6C23\u6210\u51AC \u547C\u6C23\u6210\u590F \u5598\u6C23\u6210\u98A8"],["\u6027","\u4E0D\u5403\u4E0D\u559D\u4E0D\u7761 \u80FD\u62DB\u4F86\u98A8\u96E8"],["\u8AAC","\u6709\u4EBA\u8AAC\u662F\u592A\u967D \u6709\u4EBA\u8AAC\u662F\u6975\u5149"]],power:{name:"\u7791\u76EE",does:"\u958B\u773C\u5929\u4EAE \u9589\u773C\u5929\u9ED1",quote:"\u5176\u7791\u4E43\u6666 \u5176\u8996\u4E43\u660E",show:"shut"},verses:{\u6B98:[["\u773C\u4F5C\u660F\u660E","\u90ED\u749E\u300A\u71ED\u9F8D\u8B9A\u300B"],["\u9748\u602A\u4EBA\u83AB\u6E2C","\u8607\u6E19\u300A\u8B8A\u5F8B\u300B"],["\u65E5\u5B89\u4E0D\u5230 \u71ED\u9F8D\u4F55\u7167","\u5C48\u539F\u300A\u5929\u554F\u300B"],["\u71ED\u9F8D\u9C57\u7532\u5F35","\u6BB5\u6210\u5F0F\u300A\u89C0\u5C71\u71C8\u300B"],["\u78E8\u7259\u792A\u722A\u8D77\u5716\u5357","\u5F35\u61B2\u300A\u71ED\u9F8D\u884C\u300B"],["\u5149\u66DC\u7336\u65E6\u958B","\u674E\u767D\u300A\u5317\u98A8\u884C\u300B"],["\u71ED\u9F8D\u7A69\u81E5\u6991\u6851\u6D32","\u937E\u5927\u6E90\u300A\u4E2D\u79CB\u73A9\u6708\u61B6\u820A\u6E38\u300B"]],\u80FD:[["\u71ED\u9F8D\u672A\u80AF\u5FD9","\u9673\u8207\u7FA9\u300A\u590F\u65E5\u300B"],["\u71ED\u9F8D\u5BE1\u8272","\u9867\u6CC1\u300A\u6211\u884C\u81EA\u6771\u300B"],["\u71ED\u9F8D\u68F2\u5BD2\u9580","\u674E\u767D\u300A\u5317\u98A8\u884C\u300B"],["\u71ED\u9F8D\u4E2D\u5929\u9032\u7121\u529B","\u738B\u5B89\u77F3\u300A\u6B21\u97FB\u4FE1\u90FD\u516C\u300B"],["\u71ED\u9F8D\u4F46\u6068\u5929\u96E3\u591C","\u675C\u6FEC\u300A\u521D\u805E\u9419\u8239\u9F13\u5439\u6B4C\u300B"],["\u570D\u8457\u4E00\u689D\u71ED\u9F8D","\u5B54\u5C1A\u4EFB\u300A\u6843\u82B1\u6247\u300B"]],\u5999:[["\u71ED\u9F8D\u4F4E\u9996\u7109\u80FD\u70BA","\u5B6B\u5143\u8861\u300A\u65E5\u5165\u884C\u300B"],["\u71ED\u9F8D\u5782\u982D\u706B\u9F20\u6F5B","\u694A\u5B97\u6FC2\u300A\u5929\u5C71\u96EA\u6B4C\u300B"],["\u71ED\u9F8D\u929C\u65E5\u6D77\u98A8\u98C4","\u6731\u5F5D\u5C0A\u300A\u5922\u6E38\u5929\u53F0\u6B4C\u300B"],["\u7591\u662F\u71ED\u9F8D\u7136","\u5B5F\u6D69\u7136\u300A\u540C\u5F35\u5C07\u858A\u9580\u89C0\u71C8\u300B"],["\u721B\u516E\u82E5\u71ED\u9F8D","\u8B1D\u60E0\u9023\u300A\u96EA\u8CE6\u300B"],["\u71ED\u9F8D\u929C\u5149\u4EE5\u7167\u7269","\u674E\u767D\u300A\u5927\u9D6C\u8CE6\u300B"]],\u795E:[["\u543E\u5C07\u65AC\u9F8D\u8DB3","\u674E\u8CC0\u300A\u82E6\u665D\u77ED\u300B"],["\u71ED\u9F8D\u5B89\u5728\u54C9","\u738B\u9022\u300A\u79CB\u591C\u5606\u300B"],["\u71ED\u9F8D\u5954\u5929\u8862","\u795D\u5141\u660E\u300A\u6C88\u61A4\u300B"],["\u71ED\u9F8D\u6EC5\u7130\u65BC\u937E\u5C71\u4E4B\u4E0A","\u674E\u5B50\u537F\u300A\u8208\u5510\u5BFA\u8056\u5BB9\u745E\u5149\u8CE6\u300B"],["\u71ED\u9F8D\u97DC\u666F","\u738B\u52C3\u300A\u6DE8\u6167\u5BFA\u7891\u300B"],["\u6B61\u8072\u88CF \u71ED\u9F8D\u929C\u8000","\u8D99\u4F76\u300A\u6EFF\u5EAD\u82B3\u300B"]],\u9038:[["\u56BC\u9F8D\u8089","\u674E\u8CC0\u300A\u82E6\u665D\u77ED\u300B"],["\u901F\u71ED\u9F8D\u4EE4\u57F7\u70AC\u516E","\u5F35\u8861\u300A\u601D\u7384\u8CE6\u300B"],["\u8AB0\u508D\u660F\u8862\u99D5\u71ED\u9F8D","\u8B5A\u7528\u4E4B\u300A\u611F\u61F7\u5448\u6240\u77E5\u300B"],["\u61F8\u4EE5\u5169\u76EE\u4EE3\u71ED\u9F8D","\u5F90\u5BF6\u5584\u300A\u916C\u6E6F\u6D77\u79CB\u5100\u90E8\u300B"],["\u4F7F\u71ED\u9F8D\u4EE5\u8F1D\u6F84","\u9B4F\u5B5D\u6587\u5E1D\u300A\u5F14\u6BB7\u6BD4\u5E72\u6587\u300B"],["\u91CD\u5149\u91CD\u8F2A\u958B\u842C\u570B","\u5F35\u61B2\u300A\u71ED\u9F8D\u884C\u300B"]]},lore:["\u897F\u5317\u6D77\u4E4B\u5916 \u8D64\u6C34\u4E4B\u5317","\u6709\u7AE0\u5C3E\u5C71 \u6709\u795E \u4EBA\u9762\u86C7\u8EAB\u800C\u8D64","\u76F4\u76EE\u6B63\u4E58 \u5176\u7791\u4E43\u6666 \u5176\u8996\u4E43\u660E","\u4E0D\u98DF\u4E0D\u5BE2\u4E0D\u606F \u98A8\u96E8\u662F\u8B01","\u662F\u71ED\u4E5D\u9670 \u662F\u8B02\u71ED\u9F8D"],body:"zhulong",head:"face",look:{horns:1,mane:1,whisker:1,spike:1,tuft:1,fin:1,girth:1,red:2,dark:0,gild:0},lives:3,phases:[{id:"cloud",armor:"x",deck:["bite","tail","bite"],pace:1,guided:!0,fixed:!0,storm:0,bed:.25},{id:"wave",armor:"y",deck:["feint","bite","tail","bite"],pace:.9,fixed:!0,storm:.05,bed:.1},{id:"sky",armor:"z",deck:["bite","feint","tail","feint","bite"],pace:.8,night:!0,storm:.1,bed:.1}],poses:[{at:[.43,.78,13.6],back:[-.1,1.7,-4.6],roll:0,bow:0,offset:.09},{at:[.03,1.22,15.2],back:[2.5,1.3,-4.8],roll:-.42,bow:1.3,offset:.61},{at:[.88,1.22,16.6],back:[.9,2.2,-7],roll:.3,bow:-2,offset:.09}],nightSpeed:.92,nightWeight:1.5}});var Ec={};Re(Ec,{default:()=>cp});var cp,wc=jt(()=>{cp={bite:{name:"\u541E\u8C61",answer:"center",weight:6,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.2,.8],warp:.07},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"lunge",reach:1,show:"block",still:"front",cue:1,rush:[1,1],fail:"\u5931\u65BC\u541E\u8C61"},tail:{name:"\u6372\u5C3E",answer:"opposite",weight:7,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.42,.58],warp:.12},rear:.95,teachRear:1.35,run:.46,teachRun:.46,recover:.72,motion:"sweep",reach:1,show:"evade",still:"near",cue:.72,rush:[1,.85],swim:[.12,.8,1.3],fail:"\u5931\u65BC\u6372\u5C3E"},feint:{name:"\u4F6F\u541E",answer:"counter",fake:!0,weight:7,window:{gap:.11,sharp:.27,counter:.46,release:.75,risk:.15,zone:[.42,.58]},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"bluff",reach:.8,show:"reply",still:"high",cue:1.45,rush:[.6,1],fail:"\u5931\u65BC\u4F6F\u541E"}}});var $c={};Re($c,{default:()=>lp});var lp,_c=jt(()=>{lp={bite:{name:"\u4FEF\u885D",answer:"center",weight:6,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.2,.8],warp:.07},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"lunge",reach:1,show:"block",still:"front",cue:1,rush:[1,1],fail:"\u5931\u65BC\u4FEF\u885D"},tail:{name:"\u6372\u96F2",answer:"opposite",weight:7,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.42,.58],warp:.12},rear:.95,teachRear:1.35,run:.46,teachRun:.46,recover:.72,motion:"sweep",reach:1,show:"evade",still:"near",cue:.72,rush:[1,.85],swim:[.12,.8,1.3],fail:"\u5931\u65BC\u6372\u96F2"},feint:{name:"\u65F1\u96F7",answer:"counter",fake:!0,weight:7,window:{gap:.11,sharp:.27,counter:.46,release:.75,risk:.15,zone:[.42,.58]},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"bluff",reach:.8,show:"reply",still:"high",cue:1.45,rush:[.6,1],fail:"\u5931\u65BC\u65F1\u96F7"}}});var Sc={};Re(Sc,{default:()=>up});var up,Rc=jt(()=>{up={bite:{name:"\u64B2\u54AC",answer:"center",weight:6,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.2,.8],warp:.07},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"lunge",reach:1,show:"block",still:"front",cue:1,rush:[1,1],fail:"\u5931\u65BC\u64B2\u54AC"},tail:{name:"\u6383\u5C3E",answer:"opposite",weight:7,window:{open:.3,risk:.15,edge:.05,over:.03,late:.07,zone:[.42,.58],warp:.12},rear:.95,teachRear:1.35,run:.46,teachRun:.46,recover:.72,motion:"sweep",reach:1,show:"evade",still:"near",cue:.72,rush:[1,.85],swim:[.12,.8,1.3],fail:"\u5931\u65BC\u6383\u5C3E"},feint:{name:"\u4F7F\u8A50",answer:"counter",fake:!0,weight:7,window:{gap:.11,sharp:.27,counter:.46,release:.75,risk:.15,zone:[.42,.58]},rear:.85,teachRear:1.35,run:.46,teachRun:.6,recover:.85,motion:"bluff",reach:.8,show:"reply",still:"high",cue:1.45,rush:[.6,1],fail:"\u5931\u65BC\u4F7F\u8A50"}}});var Tc={};Re(Tc,{default:()=>hp});var hp,bc=jt(()=>{hp={base:{at:[0,0],hip:[10,738],lean:-2,twist:[0,0],head:0,hand:[-50,296],sword:28,len:.86,plane:[0,1],off:[-100,325],feet:[28,0,-28,0],toe:[0,0],veil:0,glow:1,size:1,body:"idle",arm:"long",rest:"tuck",hold:0,flex:1,over:!1,face:1},idle:{then:"idle",keys:[{t:.35,body:"idle",arm:"long",rest:"tuck",hip:[10,750],lean:-.8,hand:[-72,343],sword:-52,len:.86,off:[-98,328]},{t:1.7,hip:[10,744],lean:-1.6,twist:[1,-2],hand:[-71,340],sword:-50},{t:3.1,hip:[10,750],lean:-.8,twist:[0,0],hand:[-72,343],sword:-52}]},ready:{then:"ready",keys:[{t:.3},{t:1.1,hip:[10,730],lean:-1,twist:[1,-3],hand:[-48,292],sword:31},{t:1.9,hip:[10,738],lean:-2,twist:[0,0],hand:[-50,296],sword:28}]},brace:{beat:.7,keys:[{t:.7,e:"soft",hip:[2,722],lean:-4,twist:[-4,-14],hand:[-58,300],sword:-14,feet:[28,0,-22,0]},{t:.95,e:"out",hip:[0,714],twist:[-5,-17],hand:[-60,304],sword:-20}]},shift:{beat:.7,keys:[{t:.7,hip:[30,722],lean:-5,twist:[5,-8],hand:[-59,292],sword:14,feet:[28,0,-16,0],toe:[-14,0]}]},block:{beat:.1,then:"ready",trail:[.02,.12],keys:[{t:.03,e:"line",hip:[0,726],hand:[-58,284],sword:14,lean:-3,twist:[-3,-12],len:.86},{t:.1,e:"out",body:"hit",arm:"over",rest:"lift",hold:-56,hip:[96,712],lean:8,twist:[6,12],hand:[78,236],sword:159,len:.92},{t:.19,e:"out",at:[-34,0],hip:[76,646],lean:13,twist:[8,2],head:-3,hand:[92,205],sword:170,feet:[-30,0,6,0]},{t:.42,e:"soft",at:[-20,0],hip:[98,706],lean:5,twist:[2,10],head:0,hand:[74,244],sword:146,feet:[-44,0,-8,0]},{t:.56,e:"soft",at:[0,0],hip:[52,742],lean:1,twist:[0,4],hand:[12,246],sword:82,feet:[28,0,-28,0]},{t:.561,e:"line",body:"idle",arm:"long",rest:"tuck",hold:0,hip:[52,722],hand:[22,254],len:.86,off:[-100,325]},{t:.8,e:"out",at:[0,0],hip:[10,738],lean:-2,twist:[0,0],hand:[-50,296],sword:28,len:.86,off:[-100,325],feet:[28,0,-28,0]}]},evade:{beat:.1,then:"ready",trail:[.1,.26],keys:[{t:.1,e:"line",body:"idle",arm:"long",rest:"low",flex:-1,hip:[26,536],lean:-18,twist:[-10,-36],head:2,hand:[204,340],sword:186,len:.95,plane:[0,.9],off:[-140,295],feet:[-150,0,0,0]},{t:.26,e:"snap",flex:1,hip:[62,524],lean:-20,twist:[14,28],head:1,hand:[322,390],sword:350,len:1.02,plane:[0,.34],off:[-160,300]},{t:.5,e:"soft",hip:[40,630],lean:-12,twist:[6,16],head:0,hand:[334,334],sword:366,off:[-140,298],feet:[-150,0,0,0]},{t:.88,e:"soft",rest:"tuck",hip:[10,738],lean:-2,twist:[0,0],hand:[310,296],sword:388,len:.86,plane:[0,1],off:[-100,325],feet:[28,0,-28,0]}]},whiff:{beat:.07,trail:[.065,.225,.85],keys:[{t:.07,e:"soft",hip:[2,700],lean:-4,twist:[-3,-12],hand:[-54,280],sword:6},{t:.15,e:"out",body:"hit",arm:"over",rest:"lift",hold:-56,hip:[96,716],lean:7,twist:[6,12],hand:[78,244],sword:154,len:.92},{t:.29,e:"out",body:"idle",arm:"long",rest:"low",hold:0,flex:-1,hip:[54,600],lean:-20,twist:[-10,-34],head:4,hand:[206,338],sword:194,off:[-150,292],feet:[-60,0,30,0]},{t:.52,e:"soft",hip:[84,566],lean:-26,head:8,hand:[208,340],sword:199,toe:[-20,0]},{t:.72,e:"soft",hip:[66,610],lean:-20,head:6,hand:[210,334],sword:194,toe:[-8,0]}]},reply:{then:"ready",trail:[.11,.245,.8],keys:[{t:.11,e:"soft",body:"idle",arm:"long",rest:"low",hip:[-12,690],lean:5,twist:[6,28],hand:[-42,250],sword:60,len:.97,off:[-130,298],glow:1.55},{t:.23,e:"out",body:"after",at:[148,0],hip:[140,590],lean:4,twist:[-10,-24],head:-4,hand:[54,338],sword:70,len:1.1,off:[-150,290],feet:[-70,0,84,0],toe:[-14,0]},{t:.4,e:"out",at:[154,0],hip:[136,580],twist:[-10,-28],hand:[52,334],sword:72,feet:[-76,0,78,0],glow:1},{t:.6,e:"soft",at:[40,0],hip:[66,730],lean:6,twist:[0,-6],head:0,hand:[14,300],sword:42,len:.96,feet:[-12,0,-38,0],toe:[0,0]},{t:.601,e:"line",body:"idle",rest:"tuck",hip:[66,701],lean:2,hand:[17,306],off:[-100,325]},{t:.84,e:"out",at:[0,0],hip:[10,738],lean:-2,twist:[0,0],hand:[-50,296],sword:28,len:.86,feet:[28,0,-28,0]}]},fall:{keys:[{t:.09,e:"out",body:"idle",arm:"long",rest:"low",off:[-140,295],at:[-70,30],hip:[-10,640],lean:17,twist:[6,24],head:14,hand:[-29,260],sword:20,feet:[0,40,60,10]},{t:.26,e:"in",body:"down",arm:"prop",rest:"hang",at:[-40,0],hip:[-56,470],lean:-14,twist:[0,0],head:7,hand:[0,298],sword:-90,len:1,off:[-106,500],feet:[-30,0,0,0],toe:[-30,0]},{t:.5,e:"out",at:[-34,0],hip:[-56,490],lean:-10,head:13,hand:[-2,300]}]},draw:{trail:[.02,.2],keys:[{t:.2,e:"out",body:"idle",arm:"long",rest:"low",hip:[26,748],lean:3,twist:[-6,-24],hand:[44,278],sword:72,len:.95,off:[-134,298],feet:[28,0,-28,0]},{t:.7,e:"soft",hip:[10,735],lean:-1,twist:[2,6],hand:[-48,298],sword:6,len:.88,off:[-112,300]}]},cut0:{then:"ready",trail:[.1,.24],keys:[{t:.1,e:"soft",arm:"long",flex:-1,rest:"low",hip:[-10,722],lean:2,twist:[-12,-40],hand:[218,330],sword:198,len:.96,off:[-150,292],feet:[26,0,-34,0]},{t:.2,e:"snap",flex:1,twist:[18,32],hip:[36,722],lean:3,hand:[362,338],sword:-8,len:1,plane:[0,.35],off:[-158,296],toe:[-16,0]},{t:.5,e:"out",hip:[40,716],lean:2,twist:[20,38],hand:[354,334],sword:-20,off:[-150,298]}]},cut1:{then:"ready",trail:[.1,.24],keys:[{t:.1,e:"soft",arm:"long",over:!0,flex:-1,rest:"low",hip:[-12,705],lean:-3,twist:[-10,-36],hand:[-99,330],sword:222,len:.98,plane:[30,1],off:[-112,300],feet:[26,0,-34,0]},{t:.2,e:"snap",over:!1,flex:1,hip:[34,742],lean:4,twist:[14,24],head:2,hand:[50,338],sword:412,len:1,plane:[30,.75],off:[-138,298],toe:[-16,0]},{t:.5,e:"out",hip:[32,748],lean:6,twist:[16,30],head:3,hand:[56,334],sword:424,off:[-146,296]}]},cut4:{then:"ready",trail:[.1,.24],keys:[{t:.1,e:"soft",arm:"long",rest:"low",hip:[36,730],lean:-2,twist:[12,40],hand:[8,336],sword:12,len:.95,plane:[0,.35],off:[-128,300],feet:[26,0,-34,0]},{t:.2,e:"snap",flex:-1,hip:[-18,712],lean:1,twist:[-16,-32],hand:[200,345],sword:180,len:1.08,plane:[0,.8],off:[-86,300],toe:[0,16]},{t:.5,e:"out",hip:[-20,704],lean:2,twist:[-18,-38],hand:[202,340],sword:186}]},cut6:{then:"ready",trail:[.1,.24],keys:[{t:.1,e:"soft",body:"hit",arm:"over",rest:"lift",hold:1,hip:[46,744],lean:7,twist:[6,28],hand:[92,250],sword:166,len:.95,plane:[90,.7],feet:[26,0,-34,0],toe:[-10,-10]},{t:.2,e:"snap",body:"idle",arm:"long",rest:"low",hold:0,hip:[18,690],lean:-8,twist:[-8,-24],hand:[-54,340],sword:-56,len:1,off:[-148,296],toe:[-18,0]},{t:.5,e:"out",hip:[18,698],lean:-6,twist:[-8,-28],sword:-60}]},sever:{then:"ready",trail:[.46,.6],keys:[{t:.22,e:"soft",body:"idle",arm:"long",rest:"low",flex:-1,hold:0,at:[-190,0],size:1.45,hip:[-30,600],lean:-10,twist:[-8,-32],hand:[206,335],sword:188,len:.95,plane:[0,1],off:[-140,295],feet:[-80,0,50,0]},{t:.46,e:"out",at:[-280,0],size:1.7,hip:[-46,560],lean:-13,twist:[-12,-42],hand:[204,342],sword:192,feet:[-104,0,64,0]},{t:.55,e:"snap",body:"after",arm:"long",rest:"low",flex:1,at:[-230,0],hip:[90,640],lean:14,twist:[14,26],head:-6,hand:[391,338],sword:388,len:1.05,plane:[28,.5],off:[-148,300],feet:[-154,0,14,0]},{t:.95,e:"out",size:1.74,hip:[100,622],lean:11,twist:[16,34],sword:384,hand:[389,338]},{t:1.12,e:"back",hip:[80,640],hand:[336,320],sword:340,lean:8,twist:[10,20],head:0},{t:1.5,e:"soft",at:[-150,0],size:1.45,twist:[4,8],sword:338,feet:[-90,0,30,0]},{t:1.85,e:"soft",at:[0,0],size:1,body:"idle",arm:"long",rest:"tuck",plane:[0,1],hip:[10,738],lean:-2,twist:[0,0],hand:[310,296],sword:388,len:.86,off:[-100,325],feet:[28,0,-28,0]}]},surge:{then:"ready",trail:[[.2,.36],[.5,.72],[1,1.18]],keys:[{t:.2,e:"soft",body:"idle",arm:"long",rest:"low",flex:-1,at:[-120,0],size:1.34,hip:[-36,590],lean:-10,twist:[-12,-40],hand:[206,340],sword:190,len:.95,plane:[0,1],off:[-140,295],feet:[-60,0,30,0]},{t:.32,e:"snap",flex:1,at:[-60,0],size:1.42,hip:[40,536],lean:-17,twist:[14,28],off:[-160,300],hand:[325,360],sword:342,len:1.08,plane:[-8,.4],feet:[-120,0,120,0]},{t:.5,e:"soft",hip:[50,556],lean:-14,twist:[10,36],hand:[346,332],sword:366,plane:[0,.6]},{t:.7,e:"snap",face:-1,body:"after",arm:"long",rest:"low",at:[-40,0],size:1.52,hip:[130,640],lean:12,twist:[12,26],head:-4,hand:[22,338],sword:18,plane:[18,.6],len:1.08,off:[-148,290],feet:[-20,0,220,0]},{t:.9,e:"soft",body:"after",arm:"long",rest:"low",hip:[40,560],lean:8,twist:[4,10],head:0,hand:[70,334],sword:92,plane:[0,1],feet:[-60,0,60,0]},{t:1,e:"in",face:1,body:"idle",arm:"long",rest:"low",flex:-1,at:[-90,0],size:1.5,hip:[-20,560],lean:-12,twist:[-10,-34],hand:[214,345],sword:214,plane:[0,1],off:[-140,295],feet:[-60,0,60,0]},{t:1.12,e:"snap",body:"after",arm:"long",rest:"low",flex:1,at:[-20,190],size:1.7,hip:[60,762],lean:4,twist:[8,20],head:3,hand:[432,326],sword:436,len:1.1,off:[-104,306],feet:[60,-30,-70,30],toe:[-30,-34]},{t:1.4,e:"out",at:[-10,210],sword:442,hip:[56,760]},{t:1.62,e:"in",at:[0,0],hip:[40,540],lean:4,twist:[0,6],head:0,size:1.5,feet:[-60,0,60,0],toe:[0,0],sword:400,hand:[400,310]},{t:2,e:"soft",size:1,body:"idle",arm:"long",rest:"tuck",at:[0,0],plane:[0,1],hip:[10,738],lean:-2,twist:[0,0],hand:[310,296],sword:388,len:.86,off:[-100,325],feet:[28,0,-28,0]}]},dawn:{then:"ready",trail:[.95,1.08,.7],keys:[{t:.14,e:"soft",body:"idle",arm:"long",rest:"low",at:[-120,0],size:1.25,hip:[0,650],lean:-6,twist:[-4,-14],hand:[-62,300],sword:-30,len:.95,off:[-140,295],feet:[-20,0,20,0]},{t:.4,e:"soft",body:"after",arm:"up",rest:"low",at:[-220,0],size:1.5,hip:[70,730],lean:12,twist:[4,14],head:5,hand:[78,243],sword:92,len:1.08,off:[-112,300],feet:[-30,0,20,0],glow:1.3},{t:.54,e:"soft",body:"hit",arm:"over",rest:"lift",hold:1,size:1.56,hip:[40,560],lean:6,twist:[6,20],head:3,hand:[86,246],sword:108,plane:[90,.6],feet:[-60,0,60,0],glow:1.7},{t:.8,e:"out",at:[-245,1150],size:1.66,hip:[30,790],lean:12,twist:[8,26],head:6,hand:[92,248],sword:104,feet:[70,40,-90,130],toe:[-40,-46],veil:1},{t:.93,e:"line",at:[-245,1210],lean:14,head:8,sword:112},{t:1.03,e:"in",body:"idle",arm:"long",rest:"low",hold:0,at:[-340,0],size:1.72,hip:[70,526],lean:-22,twist:[-8,-26],head:0,off:[-160,300],hand:[-50,400],sword:-56,plane:[90,.4],len:1.1,feet:[-160,0,130,0],toe:[0,0],veil:0},{t:1.5,e:"out",hip:[74,514],lean:-23,twist:[-8,-30],sword:-58,glow:1},{t:1.86,e:"soft",body:"after",arm:"long",rest:"low",at:[-200,0],size:1.35,hip:[90,660],lean:14,twist:[0,-8],head:3,hand:[-30,330],sword:-22,plane:[0,1],feet:[-60,0,40,0]},{t:2.2,e:"soft",at:[0,0],size:1,body:"idle",arm:"long",rest:"tuck",hip:[10,738],lean:-2,twist:[0,0],head:0,hand:[-50,296],sword:28,len:.86,off:[-100,325],feet:[28,0,-28,0]}]}}});function es(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]).toLowerCase()}function Ke(n,t,e){return Math.max(t,Math.min(e,n))}function w0(n,t){return(n%t+t)%t}function va(n,t,e){return(1-e)*n+e*t}function Il(n){return(n&n-1)===0&&n!==0}function Ya(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function GU(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function en(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Su(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function rr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $0(){let n=rr("canvas");return n.style.display="block",n}function zU(n){n in Fl||(Fl[n]=!0,console.warn(n))}function gU(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ma(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function xa(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?ar.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function wa(n,t,e,i,U){for(let s=0,a=n.length-3;s<=a;s+=3){Ii.fromArray(n,s);let r=U.x*Math.abs(Ii.x)+U.y*Math.abs(Ii.y)+U.z*Math.abs(Ii.z),c=t.dot(Ii),o=e.dot(Ii),l=i.dot(Ii);if(Math.max(-Math.max(c,o,l),Math.min(c,o,l))>r)return!1}return!0}function Aa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function C0(n,t,e,i,U,s,a,r){let c;if(t.side===sn?c=i.intersectTriangle(a,s,U,!0,r):c=i.intersectTriangle(U,s,a,t.side===yi,r),c===null)return null;Js.copy(r),Js.applyMatrix4(n.matrixWorld);let o=e.ray.origin.distanceTo(Js);return o<e.near||o>e.far?null:{distance:o,point:Js.clone(),object:n}}function Bs(n,t,e,i,U,s,a,r,c,o){n.getVertexPosition(r,aU),n.getVertexPosition(c,oU),n.getVertexPosition(o,cU);let l=C0(n,t,e,i,aU,oU,cU,Ks);if(l){U&&(Vs.fromBufferAttribute(U,r),zs.fromBufferAttribute(U,c),Zs.fromBufferAttribute(U,o),l.uv=fU.getInterpolation(Ks,aU,oU,cU,Vs,zs,Zs,new Kt)),s&&(Vs.fromBufferAttribute(s,r),zs.fromBufferAttribute(s,c),Zs.fromBufferAttribute(s,o),l.uv1=fU.getInterpolation(Ks,aU,oU,cU,Vs,zs,Zs,new Kt),l.uv2=l.uv1),a&&(zl.fromBufferAttribute(a,r),Zl.fromBufferAttribute(a,c),Kl.fromBufferAttribute(a,o),l.normal=fU.getInterpolation(Ks,aU,oU,cU,zl,Zl,Kl,new z),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let u={a:r,b:c,c:o,normal:new z,materialIndex:0};fU.getNormal(aU,oU,cU,u.normal),l.face=u}return l}function RU(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let U=n[e][i];U&&(U.isColor||U.isMatrix3||U.isMatrix4||U.isVector2||U.isVector3||U.isVector4||U.isTexture||U.isQuaternion)?U.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=U.clone():Array.isArray(U)?t[e][i]=U.slice():t[e][i]=U}}return t}function Xe(n){let t={};for(let e=0;e<n.length;e++){let i=RU(n[e]);for(let U in i)t[U]=i[U]}return t}function G0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Tu(n){return n.getRenderTarget()===null?n.outputColorSpace:re.workingColorSpace}function bu(){let n=null,t=!1,e=null,i=null;function U(s,a){e(s,a),i=n.requestAnimationFrame(U)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(U),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Z0(n,t){let e=t.isWebGL2,i=new WeakMap;function U(o,l){let u=o.array,h=o.usage,p=u.byteLength,g=n.createBuffer();n.bindBuffer(l,g),n.bufferData(l,u,h),o.onUploadCallback();let v;if(u instanceof Float32Array)v=n.FLOAT;else if(u instanceof Uint16Array)if(o.isFloat16BufferAttribute)if(e)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=n.SHORT;else if(u instanceof Uint32Array)v=n.UNSIGNED_INT;else if(u instanceof Int32Array)v=n.INT;else if(u instanceof Int8Array)v=n.BYTE;else if(u instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function s(o,l,u){let h=l.array,p=l._updateRange,g=l.updateRanges;if(n.bindBuffer(u,o),p.count===-1&&g.length===0&&n.bufferSubData(u,0,h),g.length!==0){for(let v=0,d=g.length;v<d;v++){let f=g[v];e?n.bufferSubData(u,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count):n.bufferSubData(u,f.start*h.BYTES_PER_ELEMENT,h.subarray(f.start,f.start+f.count))}l.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(u,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):n.bufferSubData(u,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),i.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=i.get(o);l&&(n.deleteBuffer(l.buffer),i.delete(o))}function c(o,l){if(o.isGLBufferAttribute){let h=i.get(o);(!h||h.version<o.version)&&i.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}o.isInterleavedBufferAttribute&&(o=o.data);let u=i.get(o);if(u===void 0)i.set(o,U(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(u.buffer,o,l),u.version=o.version}}return{get:a,remove:r,update:c}}function _g(n,t,e,i,U,s,a){let r=new ne(0),c=s===!0?0:1,o,l,u=null,h=0,p=null;function g(d,f){let y=!1,m=f.isScene===!0?f.background:null;m&&m.isTexture&&(m=(f.backgroundBlurriness>0?e:t).get(m)),m===null?v(r,c):m&&m.isColor&&(v(m,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),m&&(m.isCubeTexture||m.mapping===gr)?(l===void 0&&(l=new wt(new WU(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:RU(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,$,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),U.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=re.getTransfer(m.colorSpace)!==he,(u!==m||h!==m.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,p=n.toneMapping),l.layers.enableAll(),d.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new wt(new Je(2,2),new $t({name:"BackgroundMaterial",uniforms:RU(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),U.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,o.material.toneMapped=re.getTransfer(m.colorSpace)!==he,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||p!==n.toneMapping)&&(o.material.needsUpdate=!0,u=m,h=m.version,p=n.toneMapping),o.layers.enableAll(),d.unshift(o,o.geometry,o.material,0,0,null))}function v(d,f){d.getRGB(Qs,Tu(n)),i.buffers.color.setClear(Qs.r,Qs.g,Qs.b,f,a)}return{getClearColor:function(){return r},setClearColor:function(d,f=1){r.set(d),c=f,v(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(d){c=d,v(r,c)},render:g}}function Sg(n,t,e,i){let U=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,r={},c=d(null),o=c,l=!1;function u(R,A,q,O,C){let H=!1;if(a){let k=v(O,q,A);o!==k&&(o=k,p(o.object)),H=f(R,O,q,C),H&&y(R,O,q,C)}else{let k=A.wireframe===!0;(o.geometry!==O.id||o.program!==q.id||o.wireframe!==k)&&(o.geometry=O.id,o.program=q.id,o.wireframe=k,H=!0)}C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(H||l)&&(l=!1,b(R,A,q,O),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function h(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function p(R){return i.isWebGL2?n.bindVertexArray(R):s.bindVertexArrayOES(R)}function g(R){return i.isWebGL2?n.deleteVertexArray(R):s.deleteVertexArrayOES(R)}function v(R,A,q){let O=q.wireframe===!0,C=r[R.id];C===void 0&&(C={},r[R.id]=C);let H=C[A.id];H===void 0&&(H={},C[A.id]=H);let k=H[O];return k===void 0&&(k=d(h()),H[O]=k),k}function d(R){let A=[],q=[],O=[];for(let C=0;C<U;C++)A[C]=0,q[C]=0,O[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:q,attributeDivisors:O,object:R,attributes:{},index:null}}function f(R,A,q,O){let C=o.attributes,H=A.attributes,k=0,D=q.getAttributes();for(let Z in D)if(D[Z].location>=0){let Q=C[Z],Ut=H[Z];if(Ut===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(Ut=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(Ut=R.instanceColor)),Q===void 0||Q.attribute!==Ut||Ut&&Q.data!==Ut.data)return!0;k++}return o.attributesNum!==k||o.index!==O}function y(R,A,q,O){let C={},H=A.attributes,k=0,D=q.getAttributes();for(let Z in D)if(D[Z].location>=0){let Q=H[Z];Q===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor));let Ut={};Ut.attribute=Q,Q&&Q.data&&(Ut.data=Q.data),C[Z]=Ut,k++}o.attributes=C,o.attributesNum=k,o.index=O}function m(){let R=o.newAttributes;for(let A=0,q=R.length;A<q;A++)R[A]=0}function M(R){w(R,0)}function w(R,A){let q=o.newAttributes,O=o.enabledAttributes,C=o.attributeDivisors;q[R]=1,O[R]===0&&(n.enableVertexAttribArray(R),O[R]=1),C[R]!==A&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,A),C[R]=A)}function $(){let R=o.newAttributes,A=o.enabledAttributes;for(let q=0,O=A.length;q<O;q++)A[q]!==R[q]&&(n.disableVertexAttribArray(q),A[q]=0)}function _(R,A,q,O,C,H,k){k===!0?n.vertexAttribIPointer(R,A,q,C,H):n.vertexAttribPointer(R,A,q,O,C,H)}function b(R,A,q,O){if(i.isWebGL2===!1&&(R.isInstancedMesh||O.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;m();let C=O.attributes,H=q.getAttributes(),k=A.defaultAttributeValues;for(let D in H){let Z=H[D];if(Z.location>=0){let V=C[D];if(V===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),V!==void 0){let Q=V.normalized,Ut=V.itemSize,ut=e.get(V);if(ut===void 0)continue;let Y=ut.buffer,et=ut.type,at=ut.bytesPerElement,B=i.isWebGL2===!0&&(et===n.INT||et===n.UNSIGNED_INT||V.gpuType===gu);if(V.isInterleavedBufferAttribute){let tt=V.data,G=tt.stride,dt=V.offset;if(tt.isInstancedInterleavedBuffer){for(let pt=0;pt<Z.locationSize;pt++)w(Z.location+pt,tt.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let pt=0;pt<Z.locationSize;pt++)M(Z.location+pt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let pt=0;pt<Z.locationSize;pt++)_(Z.location+pt,Ut/Z.locationSize,et,Q,G*at,(dt+Ut/Z.locationSize*pt)*at,B)}else{if(V.isInstancedBufferAttribute){for(let tt=0;tt<Z.locationSize;tt++)w(Z.location+tt,V.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let tt=0;tt<Z.locationSize;tt++)M(Z.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let tt=0;tt<Z.locationSize;tt++)_(Z.location+tt,Ut/Z.locationSize,et,Q,Ut*at,Ut/Z.locationSize*tt*at,B)}}else if(k!==void 0){let Q=k[D];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(Z.location,Q);break;case 3:n.vertexAttrib3fv(Z.location,Q);break;case 4:n.vertexAttrib4fv(Z.location,Q);break;default:n.vertexAttrib1fv(Z.location,Q)}}}}$()}function E(){L();for(let R in r){let A=r[R];for(let q in A){let O=A[q];for(let C in O)g(O[C].object),delete O[C];delete A[q]}delete r[R]}}function x(R){if(r[R.id]===void 0)return;let A=r[R.id];for(let q in A){let O=A[q];for(let C in O)g(O[C].object),delete O[C];delete A[q]}delete r[R.id]}function T(R){for(let A in r){let q=r[A];if(q[R.id]===void 0)continue;let O=q[R.id];for(let C in O)g(O[C].object),delete O[C];delete q[R.id]}}function L(){N(),l=!0,o!==c&&(o=c,p(o.object))}function N(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:L,resetDefaultState:N,dispose:E,releaseStatesOfGeometry:x,releaseStatesOfProgram:T,initAttributes:m,enableAttribute:M,disableUnusedAttributes:$}}function Rg(n,t,e,i){let U=i.isWebGL2,s;function a(l){s=l}function r(l,u){n.drawArrays(s,l,u),e.update(u,s,1)}function c(l,u,h){if(h===0)return;let p,g;if(U)p=n,g="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](s,l,u,h),e.update(u,s,h)}function o(l,u,h){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h;g++)this.render(l[g],u[g]);else{p.multiDrawArraysWEBGL(s,l,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v];e.update(g,s,1)}}this.setMode=a,this.render=r,this.renderInstances=c,this.renderMultiDraw=o}function Tg(n,t,e){let i;function U(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",r=e.precision!==void 0?e.precision:"highp",c=s(r);c!==r&&(console.warn("THREE.WebGLRenderer:",r,"not supported, using",c,"instead."),r=c);let o=a||t.has("WEBGL_draw_buffers"),l=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),d=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),f=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),m=h>0,M=a||t.has("OES_texture_float"),w=m&&M,$=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:o,getMaxAnisotropy:U,getMaxPrecision:s,precision:r,logarithmicDepthBuffer:l,maxTextures:u,maxVertexTextures:h,maxTextureSize:p,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:d,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:m,floatFragmentTextures:M,floatVertexTextures:w,maxSamples:$}}function bg(n){let t=this,e=null,i=0,U=!1,s=!1,a=new Ui,r=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||i!==0||U;return U=h,i=u.length,p},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){e=l(u,h,0)},this.setState=function(u,h,p){let g=u.clippingPlanes,v=u.clipIntersection,d=u.clipShadows,f=n.get(u);if(!U||g===null||g.length===0||s&&!d)s?l(null):o();else{let y=s?0:i,m=y*4,M=f.clippingState||null;c.value=M,M=l(g,h,m,p);for(let w=0;w!==m;++w)M[w]=e[w];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function o(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(u,h,p,g){let v=u!==null?u.length:0,d=null;if(v!==0){if(d=c.value,g!==!0||d===null){let f=p+v*4,y=h.matrixWorldInverse;r.getNormalMatrix(y),(d===null||d.length<f)&&(d=new Float32Array(f));for(let m=0,M=p;m!==v;++m,M+=4)a.copy(u[m]).applyMatrix4(y,r),a.normal.toArray(d,M),d[M+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}function Ig(n){let t=new WeakMap;function e(a,r){return r===za?a.mapping=MU:r===Za&&(a.mapping=xU),a}function i(a){if(a&&a.isTexture){let r=a.mapping;if(r===za||r===Za)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let o=new to(c.height/2);return o.fromEquirectangularTexture(n,a),t.set(a,o),a.addEventListener("dispose",U),e(o.texture,a.mapping)}else return null}}return a}function U(a){let r=a.target;r.removeEventListener("dispose",U);let c=t.get(r);c!==void 0&&(t.delete(r),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}function Fg(n){let t=[],e=[],i=[],U=n,s=n-dU+1+Jl.length;for(let a=0;a<s;a++){let r=Math.pow(2,U);e.push(r);let c=1/r;a>n-dU?c=Jl[a-n+dU-1]:a===0&&(c=0),i.push(c);let o=1/(r-2),l=-o,u=1+o,h=[l,l,u,l,u,u,l,l,u,u,l,u],p=6,g=6,v=3,d=2,f=1,y=new Float32Array(v*g*p),m=new Float32Array(d*g*p),M=new Float32Array(f*g*p);for(let $=0;$<p;$++){let _=$%3*2/3-1,b=$>2?0:-1,E=[_,b,0,_+2/3,b,0,_+2/3,b+1,0,_,b,0,_+2/3,b+1,0,_,b+1,0];y.set(E,v*g*$),m.set(h,d*g*$);let x=[$,$,$,$,$,$];M.set(x,f*g*$)}let w=new fe;w.setAttribute("position",new ge(y,v)),w.setAttribute("uv",new ge(m,d)),w.setAttribute("faceIndex",new ge(M,f)),t.push(w),U>dU&&U--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ql(n,t,e){let i=new kn(n,t,e);return i.texture.mapping=gr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ws(n,t,e,i,U){n.viewport.set(t,e,i,U),n.scissor.set(t,e,i,U)}function Ag(n,t,e){let i=new Float32Array(Ni),U=new z(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:U}},vertexShader:bo(),fragmentShader:`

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
		`,blending:rn,depthTest:!1,depthWrite:!1})}function Wl(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bo(),fragmentShader:`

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
		`,blending:rn,depthTest:!1,depthWrite:!1})}function Xl(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rn,depthTest:!1,depthWrite:!1})}function bo(){return`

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
	`}function kg(n){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){let c=r.mapping,o=c===za||c===Za,l=c===MU||c===xU;if(o||l)if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let u=t.get(r);return e===null&&(e=new dr(n)),u=o?e.fromEquirectangular(r,u):e.fromCubemap(r,u),t.set(r,u),u.texture}else{if(t.has(r))return t.get(r).texture;{let u=r.image;if(o&&u&&u.height>0||l&&u&&U(u)){e===null&&(e=new dr(n));let h=o?e.fromEquirectangular(r):e.fromCubemap(r);return t.set(r,h),r.addEventListener("dispose",s),h.texture}else return null}}}return r}function U(r){let c=0,o=6;for(let l=0;l<o;l++)r[l]!==void 0&&c++;return c===o}function s(r){let c=r.target;c.removeEventListener("dispose",s);let o=t.get(c);o!==void 0&&(t.delete(c),o.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Ng(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let U;switch(i){case"WEBGL_depth_texture":U=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":U=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":U=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":U=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:U=n.getExtension(i)}return t[i]=U,U}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let U=e(i);return U===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),U}}}function Lg(n,t,e,i){let U={},s=new WeakMap;function a(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);for(let g in h.morphAttributes){let v=h.morphAttributes[g];for(let d=0,f=v.length;d<f;d++)t.remove(v[d])}h.removeEventListener("dispose",a),delete U[h.id];let p=s.get(h);p&&(t.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function r(u,h){return U[h.id]===!0||(h.addEventListener("dispose",a),U[h.id]=!0,e.memory.geometries++),h}function c(u){let h=u.attributes;for(let g in h)t.update(h[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let d=0,f=v.length;d<f;d++)t.update(v[d],n.ARRAY_BUFFER)}}function o(u){let h=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let y=p.array;v=p.version;for(let m=0,M=y.length;m<M;m+=3){let w=y[m+0],$=y[m+1],_=y[m+2];h.push(w,$,$,_,_,w)}}else if(g!==void 0){let y=g.array;v=g.version;for(let m=0,M=y.length/3-1;m<M;m+=3){let w=m+0,$=m+1,_=m+2;h.push(w,$,$,_,_,w)}}else return;let d=new(Su(h)?SU:_U)(h,1);d.version=v;let f=s.get(u);f&&t.remove(f),s.set(u,d)}function l(u){let h=s.get(u);if(h){let p=u.index;p!==null&&h.version<p.version&&o(u)}else o(u);return s.get(u)}return{get:r,update:c,getWireframeAttribute:l}}function Og(n,t,e,i){let U=i.isWebGL2,s;function a(p){s=p}let r,c;function o(p){r=p.type,c=p.bytesPerElement}function l(p,g){n.drawElements(s,g,r,p*c),e.update(g,s,1)}function u(p,g,v){if(v===0)return;let d,f;if(U)d=n,f="drawElementsInstanced";else if(d=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[f](s,g,r,p*c,v),e.update(g,s,v)}function h(p,g,v){if(v===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<v;f++)this.render(p[f]/c,g[f]);else{d.multiDrawElementsWEBGL(s,g,0,r,p,0,v);let f=0;for(let y=0;y<v;y++)f+=g[y];e.update(f,s,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function qg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,r){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=r*(s/3);break;case n.LINES:e.lines+=r*(s/2);break;case n.LINE_STRIP:e.lines+=r*(s-1);break;case n.LINE_LOOP:e.lines+=r*s;break;case n.POINTS:e.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function U(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:U,update:i}}function Cg(n,t){return n[0]-t[0]}function Gg(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Hg(n,t,e){let i={},U=new Float32Array(8),s=new WeakMap,a=new Zt,r=[];for(let o=0;o<8;o++)r[o]=[o,0];function c(o,l,u){let h=o.morphTargetInfluences;if(t.isWebGL2===!0){let p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=p!==void 0?p.length:0,v=s.get(l);if(v===void 0||v.count!==g){let R=function(){L.dispose(),s.delete(l),l.removeEventListener("dispose",R)};v!==void 0&&v.texture.dispose();let y=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,w=l.morphAttributes.position||[],$=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],b=0;y===!0&&(b=1),m===!0&&(b=2),M===!0&&(b=3);let E=l.attributes.position.count*b,x=1;E>t.maxTextureSize&&(x=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let T=new Float32Array(E*x*4*g),L=new cr(T,E,x,g);L.type=mi,L.needsUpdate=!0;let N=b*4;for(let A=0;A<g;A++){let q=w[A],O=$[A],C=_[A],H=E*x*4*A;for(let k=0;k<q.count;k++){let D=k*N;y===!0&&(a.fromBufferAttribute(q,k),T[H+D+0]=a.x,T[H+D+1]=a.y,T[H+D+2]=a.z,T[H+D+3]=0),m===!0&&(a.fromBufferAttribute(O,k),T[H+D+4]=a.x,T[H+D+5]=a.y,T[H+D+6]=a.z,T[H+D+7]=0),M===!0&&(a.fromBufferAttribute(C,k),T[H+D+8]=a.x,T[H+D+9]=a.y,T[H+D+10]=a.z,T[H+D+11]=C.itemSize===4?a.w:1)}}v={count:g,texture:L,size:new Kt(E,x)},s.set(l,v),l.addEventListener("dispose",R)}let d=0;for(let y=0;y<h.length;y++)d+=h[y];let f=l.morphTargetsRelative?1:1-d;u.getUniforms().setValue(n,"morphTargetBaseInfluence",f),u.getUniforms().setValue(n,"morphTargetInfluences",h),u.getUniforms().setValue(n,"morphTargetsTexture",v.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let p=h===void 0?0:h.length,g=i[l.id];if(g===void 0||g.length!==p){g=[];for(let m=0;m<p;m++)g[m]=[m,0];i[l.id]=g}for(let m=0;m<p;m++){let M=g[m];M[0]=m,M[1]=h[m]}g.sort(Gg);for(let m=0;m<8;m++)m<p&&g[m][1]?(r[m][0]=g[m][0],r[m][1]=g[m][1]):(r[m][0]=Number.MAX_SAFE_INTEGER,r[m][1]=0);r.sort(Cg);let v=l.morphAttributes.position,d=l.morphAttributes.normal,f=0;for(let m=0;m<8;m++){let M=r[m],w=M[0],$=M[1];w!==Number.MAX_SAFE_INTEGER&&$?(v&&l.getAttribute("morphTarget"+m)!==v[w]&&l.setAttribute("morphTarget"+m,v[w]),d&&l.getAttribute("morphNormal"+m)!==d[w]&&l.setAttribute("morphNormal"+m,d[w]),U[m]=$,f+=$):(v&&l.hasAttribute("morphTarget"+m)===!0&&l.deleteAttribute("morphTarget"+m),d&&l.hasAttribute("morphNormal"+m)===!0&&l.deleteAttribute("morphNormal"+m),U[m]=0)}let y=l.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",U)}}return{update:c}}function Dg(n,t,e,i){let U=new WeakMap;function s(c){let o=i.render.frame,l=c.geometry,u=t.get(c,l);if(U.get(u)!==o&&(t.update(u),U.set(u,o)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),U.get(c)!==o&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),U.set(c,o))),c.isSkinnedMesh){let h=c.skeleton;U.get(h)!==o&&(h.update(),U.set(h,o))}return u}function a(){U=new WeakMap}function r(c){let o=c.target;o.removeEventListener("dispose",r),e.remove(o.instanceMatrix),o.instanceColor!==null&&e.remove(o.instanceColor)}return{update:s,dispose:a}}function FU(n,t,e){let i=n[0];if(i<=0||i>0)return n;let U=t*e,s=jl[U];if(s===void 0&&(s=new Float32Array(U),jl[U]=s),t!==0){i.toArray(s,0);for(let a=1,r=0;a!==t;++a)r+=e,n[a].toArray(s,r)}return s}function Ae(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yr(n,t){let e=tu[t];e===void 0&&(e=new Int32Array(t),tu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Pg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Vg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2fv(this.addr,t),ke(e,t)}}function zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;n.uniform3fv(this.addr,t),ke(e,t)}}function Zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4fv(this.addr,t),ke(e,t)}}function Kg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Ae(e,i))return;iu.set(i),n.uniformMatrix2fv(this.addr,!1,iu),ke(e,i)}}function Jg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Ae(e,i))return;nu.set(i),n.uniformMatrix3fv(this.addr,!1,nu),ke(e,i)}}function Bg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Ae(e,i))return;eu.set(i),n.uniformMatrix4fv(this.addr,!1,eu),ke(e,i)}}function Yg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2iv(this.addr,t),ke(e,t)}}function Wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3iv(this.addr,t),ke(e,t)}}function Xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4iv(this.addr,t),ke(e,t)}}function jg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2uiv(this.addr,t),ke(e,t)}}function ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3uiv(this.addr,t),ke(e,t)}}function nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4uiv(this.addr,t),ke(e,t)}}function iv(n,t,e){let i=this.cache,U=e.allocateTextureUnit();i[0]!==U&&(n.uniform1i(this.addr,U),i[0]=U);let s=this.type===n.SAMPLER_2D_SHADOW?Fu:Iu;e.setTexture2D(t||s,U)}function Uv(n,t,e){let i=this.cache,U=e.allocateTextureUnit();i[0]!==U&&(n.uniform1i(this.addr,U),i[0]=U),e.setTexture3D(t||ku,U)}function sv(n,t,e){let i=this.cache,U=e.allocateTextureUnit();i[0]!==U&&(n.uniform1i(this.addr,U),i[0]=U),e.setTextureCube(t||Nu,U)}function rv(n,t,e){let i=this.cache,U=e.allocateTextureUnit();i[0]!==U&&(n.uniform1i(this.addr,U),i[0]=U),e.setTexture2DArray(t||Au,U)}function av(n){switch(n){case 5126:return Pg;case 35664:return Vg;case 35665:return zg;case 35666:return Zg;case 35674:return Kg;case 35675:return Jg;case 35676:return Bg;case 5124:case 35670:return Yg;case 35667:case 35671:return Qg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return jg;case 36294:return tv;case 36295:return ev;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}function ov(n,t){n.uniform1fv(this.addr,t)}function cv(n,t){let e=FU(t,this.size,2);n.uniform2fv(this.addr,e)}function lv(n,t){let e=FU(t,this.size,3);n.uniform3fv(this.addr,e)}function uv(n,t){let e=FU(t,this.size,4);n.uniform4fv(this.addr,e)}function hv(n,t){let e=FU(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function fv(n,t){let e=FU(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function dv(n,t){let e=FU(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function pv(n,t){n.uniform1iv(this.addr,t)}function mv(n,t){n.uniform2iv(this.addr,t)}function gv(n,t){n.uniform3iv(this.addr,t)}function vv(n,t){n.uniform4iv(this.addr,t)}function yv(n,t){n.uniform1uiv(this.addr,t)}function Mv(n,t){n.uniform2uiv(this.addr,t)}function xv(n,t){n.uniform3uiv(this.addr,t)}function Ev(n,t){n.uniform4uiv(this.addr,t)}function wv(n,t,e){let i=this.cache,U=t.length,s=yr(e,U);Ae(i,s)||(n.uniform1iv(this.addr,s),ke(i,s));for(let a=0;a!==U;++a)e.setTexture2D(t[a]||Iu,s[a])}function $v(n,t,e){let i=this.cache,U=t.length,s=yr(e,U);Ae(i,s)||(n.uniform1iv(this.addr,s),ke(i,s));for(let a=0;a!==U;++a)e.setTexture3D(t[a]||ku,s[a])}function _v(n,t,e){let i=this.cache,U=t.length,s=yr(e,U);Ae(i,s)||(n.uniform1iv(this.addr,s),ke(i,s));for(let a=0;a!==U;++a)e.setTextureCube(t[a]||Nu,s[a])}function Sv(n,t,e){let i=this.cache,U=t.length,s=yr(e,U);Ae(i,s)||(n.uniform1iv(this.addr,s),ke(i,s));for(let a=0;a!==U;++a)e.setTexture2DArray(t[a]||Au,s[a])}function Rv(n){switch(n){case 5126:return ov;case 35664:return cv;case 35665:return lv;case 35666:return uv;case 35674:return hv;case 35675:return fv;case 35676:return dv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return vv;case 5125:return yv;case 36294:return Mv;case 36295:return xv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return Sv}}function Uu(n,t){n.seq.push(t),n.map[t.id]=t}function Tv(n,t,e){let i=n.name,U=i.length;for(Ha.lastIndex=0;;){let s=Ha.exec(i),a=Ha.lastIndex,r=s[1],c=s[2]==="]",o=s[3];if(c&&(r=r|0),o===void 0||o==="["&&a+2===U){Uu(e,o===void 0?new no(r,n,t):new io(r,n,t));break}else{let u=e.map[r];u===void 0&&(u=new Uo(r),Uu(e,u)),e=u}}}function su(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function Fv(n,t){let e=n.split(`
`),i=[],U=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=U;a<s;a++){let r=a+1;i.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return i.join(`
`)}function Av(n){let t=re.getPrimaries(re.workingColorSpace),e=re.getPrimaries(n),i;switch(t===e?i="":t===Ur&&e===ir?i="LinearDisplayP3ToLinearSRGB":t===ir&&e===Ur&&(i="LinearSRGBToLinearDisplayP3"),n){case An:case vr:return[i,"LinearTransferOETF"];case He:case To:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function ru(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),U=n.getShaderInfoLog(t).trim();if(i&&U==="")return"";let s=/ERROR: 0:(\d+)/.exec(U);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+U+`

`+Fv(n.getShaderSource(t),a)}else return U}function kv(n,t){let e=Av(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Nv(n,t){let e;switch(t){case Wp:e="Linear";break;case Xp:e="Reinhard";break;case jp:e="OptimizedCineon";break;case t0:e="ACESFilmic";break;case n0:e="AgX";break;case e0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Lv(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(pU).join(`
`)}function Ov(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(pU).join(`
`)}function qv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Cv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let U=0;U<i;U++){let s=n.getActiveAttrib(t,U),a=s.name,r=1;s.type===n.FLOAT_MAT2&&(r=2),s.type===n.FLOAT_MAT3&&(r=3),s.type===n.FLOAT_MAT4&&(r=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:r}}return e}function pU(n){return n!==""}function au(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ou(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function so(n){return n.replace(Gv,Dv)}function Dv(n,t){let e=Gt[t];if(e===void 0){let i=Hv.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return so(e)}function cu(n){return n.replace(Pv,Vv)}function Vv(n,t,e,i){let U="";for(let s=parseInt(t);s<parseInt(e);s++)U+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return U}function lu(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function zv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===du?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ip?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function Zv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case MU:case xU:t="ENVMAP_TYPE_CUBE";break;case gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Kv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===xU&&(t="ENVMAP_MODE_REFRACTION"),t}function Jv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case pu:t="ENVMAP_BLENDING_MULTIPLY";break;case Yp:t="ENVMAP_BLENDING_MIX";break;case Qp:t="ENVMAP_BLENDING_ADD";break}return t}function Bv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Yv(n,t,e,i){let U=n.getContext(),s=e.defines,a=e.vertexShader,r=e.fragmentShader,c=zv(e),o=Zv(e),l=Kv(e),u=Jv(e),h=Bv(e),p=e.isWebGL2?"":Lv(e),g=Ov(e),v=qv(s),d=U.createProgram(),f,y,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(pU).join(`
`),f.length>0&&(f+=`
`),y=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(pU).join(`
`),y.length>0&&(y+=`
`)):(f=[lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pU).join(`
`),y=[p,lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?Gt.tonemapping_pars_fragment:"",e.toneMapping!==gi?Nv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,kv("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pU).join(`
`)),a=so(a),a=au(a,e),a=ou(a,e),r=so(r),r=au(r,e),r=ou(r,e),a=cu(a),r=cu(r),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let M=m+f+a,w=m+y+r,$=su(U,U.VERTEX_SHADER,M),_=su(U,U.FRAGMENT_SHADER,w);U.attachShader(d,$),U.attachShader(d,_),e.index0AttributeName!==void 0?U.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&U.bindAttribLocation(d,0,"position"),U.linkProgram(d);function b(L){if(n.debug.checkShaderErrors){let N=U.getProgramInfoLog(d).trim(),R=U.getShaderInfoLog($).trim(),A=U.getShaderInfoLog(_).trim(),q=!0,O=!0;if(U.getProgramParameter(d,U.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(U,d,$,_);else{let C=ru(U,$,"vertex"),H=ru(U,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+U.getError()+" - VALIDATE_STATUS "+U.getProgramParameter(d,U.VALIDATE_STATUS)+`

Program Info Log: `+N+`
`+C+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(R===""||A==="")&&(O=!1);O&&(L.diagnostics={runnable:q,programLog:N,vertexShader:{log:R,prefix:f},fragmentShader:{log:A,prefix:y}})}U.deleteShader($),U.deleteShader(_),E=new vU(U,d),x=Cv(U,d)}let E;this.getUniforms=function(){return E===void 0&&b(this),E};let x;this.getAttributes=function(){return x===void 0&&b(this),x};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=U.getProgramParameter(d,bv)),T},this.destroy=function(){i.releaseStatesOfProgram(this),U.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Iv++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=$,this.fragmentShader=_,this}function Wv(n,t,e,i,U,s,a){let r=new lr,c=new ro,o=[],l=U.isWebGL2,u=U.logarithmicDepthBuffer,h=U.vertexTextures,p=U.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return E===0?"uv":`uv${E}`}function d(E,x,T,L,N){let R=L.fog,A=N.geometry,q=E.isMeshStandardMaterial?L.environment:null,O=(E.isMeshStandardMaterial?e:t).get(E.envMap||q),C=O&&O.mapping===gr?O.image.height:null,H=g[E.type];E.precision!==null&&(p=U.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let k=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,D=k!==void 0?k.length:0,Z=0;A.morphAttributes.position!==void 0&&(Z=1),A.morphAttributes.normal!==void 0&&(Z=2),A.morphAttributes.color!==void 0&&(Z=3);let V,Q,Ut,ut;if(H){let Be=Dn[H];V=Be.vertexShader,Q=Be.fragmentShader}else V=E.vertexShader,Q=E.fragmentShader,c.update(E),Ut=c.getVertexShaderID(E),ut=c.getFragmentShaderID(E);let Y=n.getRenderTarget(),et=N.isInstancedMesh===!0,at=N.isBatchedMesh===!0,B=!!E.map,tt=!!E.matcap,G=!!O,dt=!!E.aoMap,pt=!!E.lightMap,mt=!!E.bumpMap,yt=!!E.normalMap,Yt=!!E.displacementMap,st=!!E.emissiveMap,I=!!E.metalnessMap,S=!!E.roughnessMap,K=E.anisotropy>0,nt=E.clearcoat>0,it=E.iridescence>0,rt=E.sheen>0,Mt=E.transmission>0,lt=K&&!!E.anisotropyMap,Et=nt&&!!E.clearcoatMap,It=nt&&!!E.clearcoatNormalMap,Ht=nt&&!!E.clearcoatRoughnessMap,ct=it&&!!E.iridescenceMap,se=it&&!!E.iridescenceThicknessMap,Bt=rt&&!!E.sheenColorMap,Lt=rt&&!!E.sheenRoughnessMap,bt=!!E.specularMap,_t=!!E.specularColorMap,Ct=!!E.specularIntensityMap,ie=Mt&&!!E.transmissionMap,Ee=Mt&&!!E.thicknessMap,Pt=!!E.gradientMap,ht=!!E.alphaMap,P=E.alphaTest>0,gt=!!E.alphaHash,vt=!!E.extensions,kt=!!A.attributes.uv1,Ft=!!A.attributes.uv2,oe=!!A.attributes.uv3,ce=gi;return E.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ce=n.toneMapping),{isWebGL2:l,shaderID:H,shaderType:E.type,shaderName:E.name,vertexShader:V,fragmentShader:Q,defines:E.defines,customVertexShaderID:Ut,customFragmentShaderID:ut,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:at,instancing:et,instancingColor:et&&N.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:An,map:B,matcap:tt,envMap:G,envMapMode:G&&O.mapping,envMapCubeUVHeight:C,aoMap:dt,lightMap:pt,bumpMap:mt,normalMap:yt,displacementMap:h&&Yt,emissiveMap:st,normalMapObjectSpace:yt&&E.normalMapType===p0,normalMapTangentSpace:yt&&E.normalMapType===d0,metalnessMap:I,roughnessMap:S,anisotropy:K,anisotropyMap:lt,clearcoat:nt,clearcoatMap:Et,clearcoatNormalMap:It,clearcoatRoughnessMap:Ht,iridescence:it,iridescenceMap:ct,iridescenceThicknessMap:se,sheen:rt,sheenColorMap:Bt,sheenRoughnessMap:Lt,specularMap:bt,specularColorMap:_t,specularIntensityMap:Ct,transmission:Mt,transmissionMap:ie,thicknessMap:Ee,gradientMap:Pt,opaque:E.transparent===!1&&E.blending===mU,alphaMap:ht,alphaTest:P,alphaHash:gt,combine:E.combine,mapUv:B&&v(E.map.channel),aoMapUv:dt&&v(E.aoMap.channel),lightMapUv:pt&&v(E.lightMap.channel),bumpMapUv:mt&&v(E.bumpMap.channel),normalMapUv:yt&&v(E.normalMap.channel),displacementMapUv:Yt&&v(E.displacementMap.channel),emissiveMapUv:st&&v(E.emissiveMap.channel),metalnessMapUv:I&&v(E.metalnessMap.channel),roughnessMapUv:S&&v(E.roughnessMap.channel),anisotropyMapUv:lt&&v(E.anisotropyMap.channel),clearcoatMapUv:Et&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:It&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ht&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:se&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&v(E.sheenRoughnessMap.channel),specularMapUv:bt&&v(E.specularMap.channel),specularColorMapUv:_t&&v(E.specularColorMap.channel),specularIntensityMapUv:Ct&&v(E.specularIntensityMap.channel),transmissionMapUv:ie&&v(E.transmissionMap.channel),thicknessMapUv:Ee&&v(E.thicknessMap.channel),alphaMapUv:ht&&v(E.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(yt||K),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,vertexUv1s:kt,vertexUv2s:Ft,vertexUv3s:oe,pointsUvs:N.isPoints===!0&&!!A.attributes.uv&&(B||ht),fog:!!R,useFog:E.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:N.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:Z,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,useLegacyLights:n._useLegacyLights,decodeVideoTexture:B&&E.map.isVideoTexture===!0&&re.getTransfer(E.map.colorSpace)===he,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===te,flipSided:E.side===sn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:vt&&E.extensions.derivatives===!0,extensionFragDepth:vt&&E.extensions.fragDepth===!0,extensionDrawBuffers:vt&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:vt&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:vt&&E.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:l||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function f(E){let x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(let T in E.defines)x.push(T),x.push(E.defines[T]);return E.isRawShaderMaterial===!1&&(y(x,E),m(x,E),x.push(n.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function y(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function m(E,x){r.disableAll(),x.isWebGL2&&r.enable(0),x.supportsVertexTextures&&r.enable(1),x.instancing&&r.enable(2),x.instancingColor&&r.enable(3),x.matcap&&r.enable(4),x.envMap&&r.enable(5),x.normalMapObjectSpace&&r.enable(6),x.normalMapTangentSpace&&r.enable(7),x.clearcoat&&r.enable(8),x.iridescence&&r.enable(9),x.alphaTest&&r.enable(10),x.vertexColors&&r.enable(11),x.vertexAlphas&&r.enable(12),x.vertexUv1s&&r.enable(13),x.vertexUv2s&&r.enable(14),x.vertexUv3s&&r.enable(15),x.vertexTangents&&r.enable(16),x.anisotropy&&r.enable(17),x.alphaHash&&r.enable(18),x.batching&&r.enable(19),E.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.skinning&&r.enable(4),x.morphTargets&&r.enable(5),x.morphNormals&&r.enable(6),x.morphColors&&r.enable(7),x.premultipliedAlpha&&r.enable(8),x.shadowMapEnabled&&r.enable(9),x.useLegacyLights&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),E.push(r.mask)}function M(E){let x=g[E.type],T;if(x){let L=Dn[x];T=H0.clone(L.uniforms)}else T=E.uniforms;return T}function w(E,x){let T;for(let L=0,N=o.length;L<N;L++){let R=o[L];if(R.cacheKey===x){T=R,++T.usedTimes;break}}return T===void 0&&(T=new Yv(n,x,E,s),o.push(T)),T}function $(E){if(--E.usedTimes===0){let x=o.indexOf(E);o[x]=o[o.length-1],o.pop(),E.destroy()}}function _(E){c.remove(E)}function b(){c.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:M,acquireProgram:w,releaseProgram:$,releaseShaderCache:_,programs:o,dispose:b}}function Xv(){let n=new WeakMap;function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function e(s){n.delete(s)}function i(s,a,r){n.get(s)[a]=r}function U(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:U}}function jv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function uu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hu(){let n=[],t=0,e=[],i=[],U=[];function s(){t=0,e.length=0,i.length=0,U.length=0}function a(u,h,p,g,v,d){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:h,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:d},n[t]=f):(f.id=u.id,f.object=u,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=d),t++,f}function r(u,h,p,g,v,d){let f=a(u,h,p,g,v,d);p.transmission>0?i.push(f):p.transparent===!0?U.push(f):e.push(f)}function c(u,h,p,g,v,d){let f=a(u,h,p,g,v,d);p.transmission>0?i.unshift(f):p.transparent===!0?U.unshift(f):e.unshift(f)}function o(u,h){e.length>1&&e.sort(u||jv),i.length>1&&i.sort(h||uu),U.length>1&&U.sort(h||uu)}function l(){for(let u=t,h=n.length;u<h;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:U,init:s,push:r,unshift:c,finish:l,sort:o}}function ty(){let n=new WeakMap;function t(i,U){let s=n.get(i),a;return s===void 0?(a=new hu,n.set(i,[a])):U>=s.length?(a=new hu,s.push(a)):a=s[U],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function ey(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new ne};break;case"SpotLight":e={position:new z,direction:new z,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function ny(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function Uy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function sy(n,t){let e=new ey,i=ny(),U={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)U.probe.push(new z);let s=new z,a=new xe,r=new xe;function c(l,u){let h=0,p=0,g=0;for(let L=0;L<9;L++)U.probe[L].set(0,0,0);let v=0,d=0,f=0,y=0,m=0,M=0,w=0,$=0,_=0,b=0,E=0;l.sort(Uy);let x=u===!0?Math.PI:1;for(let L=0,N=l.length;L<N;L++){let R=l[L],A=R.color,q=R.intensity,O=R.distance,C=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=A.r*q*x,p+=A.g*q*x,g+=A.b*q*x;else if(R.isLightProbe){for(let H=0;H<9;H++)U.probe[H].addScaledVector(R.sh.coefficients[H],q);E++}else if(R.isDirectionalLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity*x),R.castShadow){let k=R.shadow,D=i.get(R);D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,U.directionalShadow[v]=D,U.directionalShadowMap[v]=C,U.directionalShadowMatrix[v]=R.shadow.matrix,M++}U.directional[v]=H,v++}else if(R.isSpotLight){let H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(A).multiplyScalar(q*x),H.distance=O,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,U.spot[f]=H;let k=R.shadow;if(R.map&&(U.spotLightMap[_]=R.map,_++,k.updateMatrices(R),R.castShadow&&b++),U.spotLightMatrix[f]=k.matrix,R.castShadow){let D=i.get(R);D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,U.spotShadow[f]=D,U.spotShadowMap[f]=C,$++}f++}else if(R.isRectAreaLight){let H=e.get(R);H.color.copy(A).multiplyScalar(q),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),U.rectArea[y]=H,y++}else if(R.isPointLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity*x),H.distance=R.distance,H.decay=R.decay,R.castShadow){let k=R.shadow,D=i.get(R);D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,D.shadowCameraNear=k.camera.near,D.shadowCameraFar=k.camera.far,U.pointShadow[d]=D,U.pointShadowMap[d]=C,U.pointShadowMatrix[d]=R.shadow.matrix,w++}U.point[d]=H,d++}else if(R.isHemisphereLight){let H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(q*x),H.groundColor.copy(R.groundColor).multiplyScalar(q*x),U.hemi[m]=H,m++}}y>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(U.rectAreaLTC1=ft.LTC_FLOAT_1,U.rectAreaLTC2=ft.LTC_FLOAT_2):(U.rectAreaLTC1=ft.LTC_HALF_1,U.rectAreaLTC2=ft.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(U.rectAreaLTC1=ft.LTC_FLOAT_1,U.rectAreaLTC2=ft.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(U.rectAreaLTC1=ft.LTC_HALF_1,U.rectAreaLTC2=ft.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),U.ambient[0]=h,U.ambient[1]=p,U.ambient[2]=g;let T=U.hash;(T.directionalLength!==v||T.pointLength!==d||T.spotLength!==f||T.rectAreaLength!==y||T.hemiLength!==m||T.numDirectionalShadows!==M||T.numPointShadows!==w||T.numSpotShadows!==$||T.numSpotMaps!==_||T.numLightProbes!==E)&&(U.directional.length=v,U.spot.length=f,U.rectArea.length=y,U.point.length=d,U.hemi.length=m,U.directionalShadow.length=M,U.directionalShadowMap.length=M,U.pointShadow.length=w,U.pointShadowMap.length=w,U.spotShadow.length=$,U.spotShadowMap.length=$,U.directionalShadowMatrix.length=M,U.pointShadowMatrix.length=w,U.spotLightMatrix.length=$+_-b,U.spotLightMap.length=_,U.numSpotLightShadowsWithMaps=b,U.numLightProbes=E,T.directionalLength=v,T.pointLength=d,T.spotLength=f,T.rectAreaLength=y,T.hemiLength=m,T.numDirectionalShadows=M,T.numPointShadows=w,T.numSpotShadows=$,T.numSpotMaps=_,T.numLightProbes=E,U.version=iy++)}function o(l,u){let h=0,p=0,g=0,v=0,d=0,f=u.matrixWorldInverse;for(let y=0,m=l.length;y<m;y++){let M=l[y];if(M.isDirectionalLight){let w=U.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),h++}else if(M.isSpotLight){let w=U.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),g++}else if(M.isRectAreaLight){let w=U.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),r.identity(),a.copy(M.matrixWorld),a.premultiply(f),r.extractRotation(a),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){let w=U.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let w=U.hemi[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(f),d++}}}return{setup:c,setupView:o,state:U}}function fu(n,t){let e=new sy(n,t),i=[],U=[];function s(){i.length=0,U.length=0}function a(u){i.push(u)}function r(u){U.push(u)}function c(u){e.setup(i,u)}function o(u){e.setupView(i,u)}return{init:s,state:{lightsArray:i,shadowsArray:U,lights:e},setupLights:c,setupLightsView:o,pushLight:a,pushShadow:r}}function ry(n,t){let e=new WeakMap;function i(s,a=0){let r=e.get(s),c;return r===void 0?(c=new fu(n,t),e.set(s,[c])):a>=r.length?(c=new fu(n,t),r.push(c)):c=r[a],c}function U(){e=new WeakMap}return{get:i,dispose:U}}function cy(n,t,e){let i=new fr,U=new Kt,s=new Kt,a=new Zt,r=new oo({depthPacking:f0}),c=new co,o={},l=e.maxTextureSize,u={[yi]:sn,[sn]:yi,[te]:te},h=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:ay,fragmentShader:oy}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new fe;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new wt(g,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let f=this.type;this.render=function($,_,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||$.length===0)return;let E=n.getRenderTarget(),x=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),L=n.state;L.setBlending(rn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=f!==ii&&this.type===ii,R=f===ii&&this.type!==ii;for(let A=0,q=$.length;A<q;A++){let O=$[A],C=O.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;U.copy(C.mapSize);let H=C.getFrameExtents();if(U.multiply(H),s.copy(C.mapSize),(U.x>l||U.y>l)&&(U.x>l&&(s.x=Math.floor(l/H.x),U.x=s.x*H.x,C.mapSize.x=s.x),U.y>l&&(s.y=Math.floor(l/H.y),U.y=s.y*H.y,C.mapSize.y=s.y)),C.map===null||N===!0||R===!0){let D=this.type!==ii?{minFilter:je,magFilter:je}:{};C.map!==null&&C.map.dispose(),C.map=new kn(U.x,U.y,D),C.map.texture.name=O.name+".shadowMap",C.camera.updateProjectionMatrix()}n.setRenderTarget(C.map),n.clear();let k=C.getViewportCount();for(let D=0;D<k;D++){let Z=C.getViewport(D);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),L.viewport(a),C.updateMatrices(O,D),i=C.getFrustum(),M(_,b,C.camera,O,this.type)}C.isPointLightShadow!==!0&&this.type===ii&&y(C,b),C.needsUpdate=!1}f=this.type,d.needsUpdate=!1,n.setRenderTarget(E,x,T)};function y($,_){let b=t.update(v);h.defines.VSM_SAMPLES!==$.blurSamples&&(h.defines.VSM_SAMPLES=$.blurSamples,p.defines.VSM_SAMPLES=$.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),$.mapPass===null&&($.mapPass=new kn(U.x,U.y)),h.uniforms.shadow_pass.value=$.map.texture,h.uniforms.resolution.value=$.mapSize,h.uniforms.radius.value=$.radius,n.setRenderTarget($.mapPass),n.clear(),n.renderBufferDirect(_,null,b,h,v,null),p.uniforms.shadow_pass.value=$.mapPass.texture,p.uniforms.resolution.value=$.mapSize,p.uniforms.radius.value=$.radius,n.setRenderTarget($.map),n.clear(),n.renderBufferDirect(_,null,b,p,v,null)}function m($,_,b,E){let x=null,T=b.isPointLight===!0?$.customDistanceMaterial:$.customDepthMaterial;if(T!==void 0)x=T;else if(x=b.isPointLight===!0?c:r,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){let L=x.uuid,N=_.uuid,R=o[L];R===void 0&&(R={},o[L]=R);let A=R[N];A===void 0&&(A=x.clone(),R[N]=A,_.addEventListener("dispose",w)),x=A}if(x.visible=_.visible,x.wireframe=_.wireframe,E===ii?x.side=_.shadowSide!==null?_.shadowSide:_.side:x.side=_.shadowSide!==null?_.shadowSide:u[_.side],x.alphaMap=_.alphaMap,x.alphaTest=_.alphaTest,x.map=_.map,x.clipShadows=_.clipShadows,x.clippingPlanes=_.clippingPlanes,x.clipIntersection=_.clipIntersection,x.displacementMap=_.displacementMap,x.displacementScale=_.displacementScale,x.displacementBias=_.displacementBias,x.wireframeLinewidth=_.wireframeLinewidth,x.linewidth=_.linewidth,b.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let L=n.properties.get(x);L.light=b}return x}function M($,_,b,E,x){if($.visible===!1)return;if($.layers.test(_.layers)&&($.isMesh||$.isLine||$.isPoints)&&($.castShadow||$.receiveShadow&&x===ii)&&(!$.frustumCulled||i.intersectsObject($))){$.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,$.matrixWorld);let N=t.update($),R=$.material;if(Array.isArray(R)){let A=N.groups;for(let q=0,O=A.length;q<O;q++){let C=A[q],H=R[C.materialIndex];if(H&&H.visible){let k=m($,H,E,x);$.onBeforeShadow(n,$,_,b,N,k,C),n.renderBufferDirect(b,null,N,k,$,C),$.onAfterShadow(n,$,_,b,N,k,C)}}}else if(R.visible){let A=m($,R,E,x);$.onBeforeShadow(n,$,_,b,N,A,null),n.renderBufferDirect(b,null,N,A,$,null),$.onAfterShadow(n,$,_,b,N,A,null)}}let L=$.children;for(let N=0,R=L.length;N<R;N++)M(L[N],_,b,E,x)}function w($){$.target.removeEventListener("dispose",w);for(let b in o){let E=o[b],x=$.target.uuid;x in E&&(E[x].dispose(),delete E[x])}}}function ly(n,t,e){let i=e.isWebGL2;function U(){let P=!1,gt=new Zt,vt=null,kt=new Zt(0,0,0,0);return{setMask:function(Ft){vt!==Ft&&!P&&(n.colorMask(Ft,Ft,Ft,Ft),vt=Ft)},setLocked:function(Ft){P=Ft},setClear:function(Ft,oe,ce,Ne,Be){Be===!0&&(Ft*=Ne,oe*=Ne,ce*=Ne),gt.set(Ft,oe,ce,Ne),kt.equals(gt)===!1&&(n.clearColor(Ft,oe,ce,Ne),kt.copy(gt))},reset:function(){P=!1,vt=null,kt.set(-1,0,0,0)}}}function s(){let P=!1,gt=null,vt=null,kt=null;return{setTest:function(Ft){Ft?at(n.DEPTH_TEST):B(n.DEPTH_TEST)},setMask:function(Ft){gt!==Ft&&!P&&(n.depthMask(Ft),gt=Ft)},setFunc:function(Ft){if(vt!==Ft){switch(Ft){case Vp:n.depthFunc(n.NEVER);break;case So:n.depthFunc(n.ALWAYS);break;case zp:n.depthFunc(n.LESS);break;case yU:n.depthFunc(n.LEQUAL);break;case Zp:n.depthFunc(n.EQUAL);break;case Kp:n.depthFunc(n.GEQUAL);break;case Jp:n.depthFunc(n.GREATER);break;case Bp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}vt=Ft}},setLocked:function(Ft){P=Ft},setClear:function(Ft){kt!==Ft&&(n.clearDepth(Ft),kt=Ft)},reset:function(){P=!1,gt=null,vt=null,kt=null}}}function a(){let P=!1,gt=null,vt=null,kt=null,Ft=null,oe=null,ce=null,Ne=null,Be=null;return{setTest:function(le){P||(le?at(n.STENCIL_TEST):B(n.STENCIL_TEST))},setMask:function(le){gt!==le&&!P&&(n.stencilMask(le),gt=le)},setFunc:function(le,Ye,Cn){(vt!==le||kt!==Ye||Ft!==Cn)&&(n.stencilFunc(le,Ye,Cn),vt=le,kt=Ye,Ft=Cn)},setOp:function(le,Ye,Cn){(oe!==le||ce!==Ye||Ne!==Cn)&&(n.stencilOp(le,Ye,Cn),oe=le,ce=Ye,Ne=Cn)},setLocked:function(le){P=le},setClear:function(le){Be!==le&&(n.clearStencil(le),Be=le)},reset:function(){P=!1,gt=null,vt=null,kt=null,Ft=null,oe=null,ce=null,Ne=null,Be=null}}}let r=new U,c=new s,o=new a,l=new WeakMap,u=new WeakMap,h={},p={},g=new WeakMap,v=[],d=null,f=!1,y=null,m=null,M=null,w=null,$=null,_=null,b=null,E=new ne(0,0,0),x=0,T=!1,L=null,N=null,R=null,A=null,q=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,H=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),C=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),C=H>=2);let D=null,Z={},V=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),Ut=new Zt().fromArray(V),ut=new Zt().fromArray(Q);function Y(P,gt,vt,kt){let Ft=new Uint8Array(4),oe=n.createTexture();n.bindTexture(P,oe),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<vt;ce++)i&&(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)?n.texImage3D(gt,0,n.RGBA,1,1,kt,0,n.RGBA,n.UNSIGNED_BYTE,Ft):n.texImage2D(gt+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ft);return oe}let et={};et[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),et[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(et[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),et[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),c.setClear(1),o.setClear(0),at(n.DEPTH_TEST),c.setFunc(yU),st(!1),I(Jc),at(n.CULL_FACE),yt(rn);function at(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function B(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function tt(P,gt){return p[P]!==gt?(n.bindFramebuffer(P,gt),p[P]=gt,i&&(P===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=gt),P===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=gt)),!0):!1}function G(P,gt){let vt=v,kt=!1;if(P)if(vt=g.get(gt),vt===void 0&&(vt=[],g.set(gt,vt)),P.isWebGLMultipleRenderTargets){let Ft=P.texture;if(vt.length!==Ft.length||vt[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,ce=Ft.length;oe<ce;oe++)vt[oe]=n.COLOR_ATTACHMENT0+oe;vt.length=Ft.length,kt=!0}}else vt[0]!==n.COLOR_ATTACHMENT0&&(vt[0]=n.COLOR_ATTACHMENT0,kt=!0);else vt[0]!==n.BACK&&(vt[0]=n.BACK,kt=!0);kt&&(e.isWebGL2?n.drawBuffers(vt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(vt))}function dt(P){return d!==P?(n.useProgram(P),d=P,!0):!1}let pt={[Pn]:n.FUNC_ADD,[Fp]:n.FUNC_SUBTRACT,[Ap]:n.FUNC_REVERSE_SUBTRACT};if(i)pt[Wc]=n.MIN,pt[KU]=n.MAX;else{let P=t.get("EXT_blend_minmax");P!==null&&(pt[Wc]=P.MIN_EXT,pt[KU]=P.MAX_EXT)}let mt={[Fe]:n.ZERO,[ve]:n.ONE,[kp]:n.SRC_COLOR,[JU]:n.SRC_ALPHA,[Cp]:n.SRC_ALPHA_SATURATE,[Op]:n.DST_COLOR,[Np]:n.DST_ALPHA,[_o]:n.ONE_MINUS_SRC_COLOR,[ae]:n.ONE_MINUS_SRC_ALPHA,[qp]:n.ONE_MINUS_DST_COLOR,[Lp]:n.ONE_MINUS_DST_ALPHA,[Gp]:n.CONSTANT_COLOR,[Hp]:n.ONE_MINUS_CONSTANT_COLOR,[Dp]:n.CONSTANT_ALPHA,[Pp]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(P,gt,vt,kt,Ft,oe,ce,Ne,Be,le){if(P===rn){f===!0&&(B(n.BLEND),f=!1);return}if(f===!1&&(at(n.BLEND),f=!0),P!==Ie){if(P!==y||le!==T){if((m!==Pn||$!==Pn)&&(n.blendEquation(n.FUNC_ADD),m=Pn,$=Pn),le)switch(P){case mU:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bc:n.blendFunc(n.ONE,n.ONE);break;case Yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case mU:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}M=null,w=null,_=null,b=null,E.set(0,0,0),x=0,y=P,T=le}return}Ft=Ft||gt,oe=oe||vt,ce=ce||kt,(gt!==m||Ft!==$)&&(n.blendEquationSeparate(pt[gt],pt[Ft]),m=gt,$=Ft),(vt!==M||kt!==w||oe!==_||ce!==b)&&(n.blendFuncSeparate(mt[vt],mt[kt],mt[oe],mt[ce]),M=vt,w=kt,_=oe,b=ce),(Ne.equals(E)===!1||Be!==x)&&(n.blendColor(Ne.r,Ne.g,Ne.b,Be),E.copy(Ne),x=Be),y=P,T=!1}function Yt(P,gt){P.side===te?B(n.CULL_FACE):at(n.CULL_FACE);let vt=P.side===sn;gt&&(vt=!vt),st(vt),P.blending===mU&&P.transparent===!1?yt(rn):yt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),c.setFunc(P.depthFunc),c.setTest(P.depthTest),c.setMask(P.depthWrite),r.setMask(P.colorWrite);let kt=P.stencilWrite;o.setTest(kt),kt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),K(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):B(n.SAMPLE_ALPHA_TO_COVERAGE)}function st(P){L!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),L=P)}function I(P){P!==Tp?(at(n.CULL_FACE),P!==N&&(P===Jc?n.cullFace(n.BACK):P===bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):B(n.CULL_FACE),N=P}function S(P){P!==R&&(C&&n.lineWidth(P),R=P)}function K(P,gt,vt){P?(at(n.POLYGON_OFFSET_FILL),(A!==gt||q!==vt)&&(n.polygonOffset(gt,vt),A=gt,q=vt)):B(n.POLYGON_OFFSET_FILL)}function nt(P){P?at(n.SCISSOR_TEST):B(n.SCISSOR_TEST)}function it(P){P===void 0&&(P=n.TEXTURE0+O-1),D!==P&&(n.activeTexture(P),D=P)}function rt(P,gt,vt){vt===void 0&&(D===null?vt=n.TEXTURE0+O-1:vt=D);let kt=Z[vt];kt===void 0&&(kt={type:void 0,texture:void 0},Z[vt]=kt),(kt.type!==P||kt.texture!==gt)&&(D!==vt&&(n.activeTexture(vt),D=vt),n.bindTexture(P,gt||et[P]),kt.type=P,kt.texture=gt)}function Mt(){let P=Z[D];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function lt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function It(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ht(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function se(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Bt(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Lt(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function bt(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _t(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ct(P){Ut.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Ut.copy(P))}function ie(P){ut.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),ut.copy(P))}function Ee(P,gt){let vt=u.get(gt);vt===void 0&&(vt=new WeakMap,u.set(gt,vt));let kt=vt.get(P);kt===void 0&&(kt=n.getUniformBlockIndex(gt,P.name),vt.set(P,kt))}function Pt(P,gt){let kt=u.get(gt).get(P);l.get(gt)!==kt&&(n.uniformBlockBinding(gt,kt,P.__bindingPointIndex),l.set(gt,kt))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},D=null,Z={},p={},g=new WeakMap,v=[],d=null,f=!1,y=null,m=null,M=null,w=null,$=null,_=null,b=null,E=new ne(0,0,0),x=0,T=!1,L=null,N=null,R=null,A=null,q=null,Ut.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),r.reset(),c.reset(),o.reset()}return{buffers:{color:r,depth:c,stencil:o},enable:at,disable:B,bindFramebuffer:tt,drawBuffers:G,useProgram:dt,setBlending:yt,setMaterial:Yt,setFlipSided:st,setCullFace:I,setLineWidth:S,setPolygonOffset:K,setScissorTest:nt,activeTexture:it,bindTexture:rt,unbindTexture:Mt,compressedTexImage2D:lt,compressedTexImage3D:Et,texImage2D:bt,texImage3D:_t,updateUBOMapping:Ee,uniformBlockBinding:Pt,texStorage2D:Bt,texStorage3D:Lt,texSubImage2D:It,texSubImage3D:Ht,compressedTexSubImage2D:ct,compressedTexSubImage3D:se,scissor:Ct,viewport:ie,reset:ht}}function uy(n,t,e,i,U,s,a){let r=U.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new WeakMap,u,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return p?new OffscreenCanvas(I,S):rr("canvas")}function v(I,S,K,nt){let it=1;if((I.width>nt||I.height>nt)&&(it=nt/Math.max(I.width,I.height)),it<1||S===!0)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap){let rt=S?Ya:Math.floor,Mt=rt(it*I.width),lt=rt(it*I.height);u===void 0&&(u=g(Mt,lt));let Et=K?g(Mt,lt):u;return Et.width=Mt,Et.height=lt,Et.getContext("2d").drawImage(I,0,0,Mt,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+Mt+"x"+lt+")."),Et}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I;return I}function d(I){return Il(I.width)&&Il(I.height)}function f(I){return r?!1:I.wrapS!==dn||I.wrapT!==dn||I.minFilter!==je&&I.minFilter!==nn}function y(I,S){return I.generateMipmaps&&S&&I.minFilter!==je&&I.minFilter!==nn}function m(I){n.generateMipmap(I)}function M(I,S,K,nt,it=!1){if(r===!1)return S;if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let rt=S;if(S===n.RED&&(K===n.FLOAT&&(rt=n.R32F),K===n.HALF_FLOAT&&(rt=n.R16F),K===n.UNSIGNED_BYTE&&(rt=n.R8)),S===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(rt=n.R8UI),K===n.UNSIGNED_SHORT&&(rt=n.R16UI),K===n.UNSIGNED_INT&&(rt=n.R32UI),K===n.BYTE&&(rt=n.R8I),K===n.SHORT&&(rt=n.R16I),K===n.INT&&(rt=n.R32I)),S===n.RG&&(K===n.FLOAT&&(rt=n.RG32F),K===n.HALF_FLOAT&&(rt=n.RG16F),K===n.UNSIGNED_BYTE&&(rt=n.RG8)),S===n.RGBA){let Mt=it?nr:re.getTransfer(nt);K===n.FLOAT&&(rt=n.RGBA32F),K===n.HALF_FLOAT&&(rt=n.RGBA16F),K===n.UNSIGNED_BYTE&&(rt=Mt===he?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function w(I,S,K){return y(I,K)===!0||I.isFramebufferTexture&&I.minFilter!==je&&I.minFilter!==nn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function $(I){return I===je||I===Xc||I===la?n.NEAREST:n.LINEAR}function _(I){let S=I.target;S.removeEventListener("dispose",_),E(S),S.isVideoTexture&&l.delete(S)}function b(I){let S=I.target;S.removeEventListener("dispose",b),T(S)}function E(I){let S=i.get(I);if(S.__webglInit===void 0)return;let K=I.source,nt=h.get(K);if(nt){let it=nt[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&x(I),Object.keys(nt).length===0&&h.delete(K)}i.remove(I)}function x(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let K=I.source,nt=h.get(K);delete nt[S.__cacheKey],a.memory.textures--}function T(I){let S=I.texture,K=i.get(I),nt=i.get(S);if(nt.__webglTexture!==void 0&&(n.deleteTexture(nt.__webglTexture),a.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(K.__webglFramebuffer[it]))for(let rt=0;rt<K.__webglFramebuffer[it].length;rt++)n.deleteFramebuffer(K.__webglFramebuffer[it][rt]);else n.deleteFramebuffer(K.__webglFramebuffer[it]);K.__webglDepthbuffer&&n.deleteRenderbuffer(K.__webglDepthbuffer[it])}else{if(Array.isArray(K.__webglFramebuffer))for(let it=0;it<K.__webglFramebuffer.length;it++)n.deleteFramebuffer(K.__webglFramebuffer[it]);else n.deleteFramebuffer(K.__webglFramebuffer);if(K.__webglDepthbuffer&&n.deleteRenderbuffer(K.__webglDepthbuffer),K.__webglMultisampledFramebuffer&&n.deleteFramebuffer(K.__webglMultisampledFramebuffer),K.__webglColorRenderbuffer)for(let it=0;it<K.__webglColorRenderbuffer.length;it++)K.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(K.__webglColorRenderbuffer[it]);K.__webglDepthRenderbuffer&&n.deleteRenderbuffer(K.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let it=0,rt=S.length;it<rt;it++){let Mt=i.get(S[it]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),a.memory.textures--),i.remove(S[it])}i.remove(S),i.remove(I)}let L=0;function N(){L=0}function R(){let I=L;return I>=U.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+U.maxTextures),L+=1,I}function A(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function q(I,S){let K=i.get(I);if(I.isVideoTexture&&Yt(I),I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){let nt=I.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(K,I,S);return}}e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+S)}function O(I,S){let K=i.get(I);if(I.version>0&&K.__version!==I.version){Ut(K,I,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+S)}function C(I,S){let K=i.get(I);if(I.version>0&&K.__version!==I.version){Ut(K,I,S);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+S)}function H(I,S){let K=i.get(I);if(I.version>0&&K.__version!==I.version){ut(K,I,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+S)}let k={[BU]:n.REPEAT,[dn]:n.CLAMP_TO_EDGE,[Ka]:n.MIRRORED_REPEAT},D={[je]:n.NEAREST,[Xc]:n.NEAREST_MIPMAP_NEAREST,[la]:n.NEAREST_MIPMAP_LINEAR,[nn]:n.LINEAR,[i0]:n.LINEAR_MIPMAP_NEAREST,[Ci]:n.LINEAR_MIPMAP_LINEAR},Z={[m0]:n.NEVER,[E0]:n.ALWAYS,[g0]:n.LESS,[_u]:n.LEQUAL,[v0]:n.EQUAL,[x0]:n.GEQUAL,[y0]:n.GREATER,[M0]:n.NOTEQUAL};function V(I,S,K){if(K?(n.texParameteri(I,n.TEXTURE_WRAP_S,k[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,k[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,k[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,D[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,D[S.minFilter])):(n.texParameteri(I,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(I,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(S.wrapS!==dn||S.wrapT!==dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(I,n.TEXTURE_MAG_FILTER,$(S.magFilter)),n.texParameteri(I,n.TEXTURE_MIN_FILTER,$(S.minFilter)),S.minFilter!==je&&S.minFilter!==nn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Z[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let nt=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===je||S.minFilter!==la&&S.minFilter!==Ci||S.type===mi&&t.has("OES_texture_float_linear")===!1||r===!1&&S.type===YU&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(n.texParameterf(I,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,U.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function Q(I,S){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",_));let nt=S.source,it=h.get(nt);it===void 0&&(it={},h.set(nt,it));let rt=A(S);if(rt!==I.__cacheKey){it[rt]===void 0&&(it[rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),it[rt].usedTimes++;let Mt=it[I.__cacheKey];Mt!==void 0&&(it[I.__cacheKey].usedTimes--,Mt.usedTimes===0&&x(S)),I.__cacheKey=rt,I.__webglTexture=it[rt].texture}return K}function Ut(I,S,K){let nt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=n.TEXTURE_3D);let it=Q(I,S),rt=S.source;e.bindTexture(nt,I.__webglTexture,n.TEXTURE0+K);let Mt=i.get(rt);if(rt.version!==Mt.__version||it===!0){e.activeTexture(n.TEXTURE0+K);let lt=re.getPrimaries(re.workingColorSpace),Et=S.colorSpace===Un?null:re.getPrimaries(S.colorSpace),It=S.colorSpace===Un||lt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Ht=f(S)&&d(S.image)===!1,ct=v(S.image,Ht,!1,U.maxTextureSize);ct=st(S,ct);let se=d(ct)||r,Bt=s.convert(S.format,S.colorSpace),Lt=s.convert(S.type),bt=M(S.internalFormat,Bt,Lt,S.colorSpace,S.isVideoTexture);V(nt,S,se);let _t,Ct=S.mipmaps,ie=r&&S.isVideoTexture!==!0&&bt!==wu,Ee=Mt.__version===void 0||it===!0,Pt=w(S,ct,se);if(S.isDepthTexture)bt=n.DEPTH_COMPONENT,r?S.type===mi?bt=n.DEPTH_COMPONENT32F:S.type===pi?bt=n.DEPTH_COMPONENT24:S.type===Li?bt=n.DEPTH24_STENCIL8:bt=n.DEPTH_COMPONENT16:S.type===mi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Oi&&bt===n.DEPTH_COMPONENT&&S.type!==Ro&&S.type!==pi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=pi,Lt=s.convert(S.type)),S.format===EU&&bt===n.DEPTH_COMPONENT&&(bt=n.DEPTH_STENCIL,S.type!==Li&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Li,Lt=s.convert(S.type))),Ee&&(ie?e.texStorage2D(n.TEXTURE_2D,1,bt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,bt,ct.width,ct.height,0,Bt,Lt,null));else if(S.isDataTexture)if(Ct.length>0&&se){ie&&Ee&&e.texStorage2D(n.TEXTURE_2D,Pt,bt,Ct[0].width,Ct[0].height);for(let ht=0,P=Ct.length;ht<P;ht++)_t=Ct[ht],ie?e.texSubImage2D(n.TEXTURE_2D,ht,0,0,_t.width,_t.height,Bt,Lt,_t.data):e.texImage2D(n.TEXTURE_2D,ht,bt,_t.width,_t.height,0,Bt,Lt,_t.data);S.generateMipmaps=!1}else ie?(Ee&&e.texStorage2D(n.TEXTURE_2D,Pt,bt,ct.width,ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,Bt,Lt,ct.data)):e.texImage2D(n.TEXTURE_2D,0,bt,ct.width,ct.height,0,Bt,Lt,ct.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ie&&Ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,bt,Ct[0].width,Ct[0].height,ct.depth);for(let ht=0,P=Ct.length;ht<P;ht++)_t=Ct[ht],S.format!==Fn?Bt!==null?ie?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,_t.width,_t.height,ct.depth,Bt,_t.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,bt,_t.width,_t.height,ct.depth,0,_t.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,_t.width,_t.height,ct.depth,Bt,Lt,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,bt,_t.width,_t.height,ct.depth,0,Bt,Lt,_t.data)}else{ie&&Ee&&e.texStorage2D(n.TEXTURE_2D,Pt,bt,Ct[0].width,Ct[0].height);for(let ht=0,P=Ct.length;ht<P;ht++)_t=Ct[ht],S.format!==Fn?Bt!==null?ie?e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,_t.width,_t.height,Bt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,bt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?e.texSubImage2D(n.TEXTURE_2D,ht,0,0,_t.width,_t.height,Bt,Lt,_t.data):e.texImage2D(n.TEXTURE_2D,ht,bt,_t.width,_t.height,0,Bt,Lt,_t.data)}else if(S.isDataArrayTexture)ie?(Ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,bt,ct.width,ct.height,ct.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Bt,Lt,ct.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,bt,ct.width,ct.height,ct.depth,0,Bt,Lt,ct.data);else if(S.isData3DTexture)ie?(Ee&&e.texStorage3D(n.TEXTURE_3D,Pt,bt,ct.width,ct.height,ct.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Bt,Lt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,bt,ct.width,ct.height,ct.depth,0,Bt,Lt,ct.data);else if(S.isFramebufferTexture){if(Ee)if(ie)e.texStorage2D(n.TEXTURE_2D,Pt,bt,ct.width,ct.height);else{let ht=ct.width,P=ct.height;for(let gt=0;gt<Pt;gt++)e.texImage2D(n.TEXTURE_2D,gt,bt,ht,P,0,Bt,Lt,null),ht>>=1,P>>=1}}else if(Ct.length>0&&se){ie&&Ee&&e.texStorage2D(n.TEXTURE_2D,Pt,bt,Ct[0].width,Ct[0].height);for(let ht=0,P=Ct.length;ht<P;ht++)_t=Ct[ht],ie?e.texSubImage2D(n.TEXTURE_2D,ht,0,0,Bt,Lt,_t):e.texImage2D(n.TEXTURE_2D,ht,bt,Bt,Lt,_t);S.generateMipmaps=!1}else ie?(Ee&&e.texStorage2D(n.TEXTURE_2D,Pt,bt,ct.width,ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Bt,Lt,ct)):e.texImage2D(n.TEXTURE_2D,0,bt,Bt,Lt,ct);y(S,se)&&m(nt),Mt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ut(I,S,K){if(S.image.length!==6)return;let nt=Q(I,S),it=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+K);let rt=i.get(it);if(it.version!==rt.__version||nt===!0){e.activeTexture(n.TEXTURE0+K);let Mt=re.getPrimaries(re.workingColorSpace),lt=S.colorSpace===Un?null:re.getPrimaries(S.colorSpace),Et=S.colorSpace===Un||Mt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let It=S.isCompressedTexture||S.image[0].isCompressedTexture,Ht=S.image[0]&&S.image[0].isDataTexture,ct=[];for(let ht=0;ht<6;ht++)!It&&!Ht?ct[ht]=v(S.image[ht],!1,!0,U.maxCubemapSize):ct[ht]=Ht?S.image[ht].image:S.image[ht],ct[ht]=st(S,ct[ht]);let se=ct[0],Bt=d(se)||r,Lt=s.convert(S.format,S.colorSpace),bt=s.convert(S.type),_t=M(S.internalFormat,Lt,bt,S.colorSpace),Ct=r&&S.isVideoTexture!==!0,ie=rt.__version===void 0||nt===!0,Ee=w(S,se,Bt);V(n.TEXTURE_CUBE_MAP,S,Bt);let Pt;if(It){Ct&&ie&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,_t,se.width,se.height);for(let ht=0;ht<6;ht++){Pt=ct[ht].mipmaps;for(let P=0;P<Pt.length;P++){let gt=Pt[P];S.format!==Fn?Lt!==null?Ct?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,P,0,0,gt.width,gt.height,Lt,gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,P,_t,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,P,0,0,gt.width,gt.height,Lt,bt,gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,P,_t,gt.width,gt.height,0,Lt,bt,gt.data)}}}else{Pt=S.mipmaps,Ct&&ie&&(Pt.length>0&&Ee++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,_t,ct[0].width,ct[0].height));for(let ht=0;ht<6;ht++)if(Ht){Ct?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,ct[ht].width,ct[ht].height,Lt,bt,ct[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,_t,ct[ht].width,ct[ht].height,0,Lt,bt,ct[ht].data);for(let P=0;P<Pt.length;P++){let vt=Pt[P].image[ht].image;Ct?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,P+1,0,0,vt.width,vt.height,Lt,bt,vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,P+1,_t,vt.width,vt.height,0,Lt,bt,vt.data)}}else{Ct?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Lt,bt,ct[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,_t,Lt,bt,ct[ht]);for(let P=0;P<Pt.length;P++){let gt=Pt[P];Ct?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,P+1,0,0,Lt,bt,gt.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,P+1,_t,Lt,bt,gt.image[ht])}}}y(S,Bt)&&m(n.TEXTURE_CUBE_MAP),rt.__version=it.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Y(I,S,K,nt,it,rt){let Mt=s.convert(K.format,K.colorSpace),lt=s.convert(K.type),Et=M(K.internalFormat,Mt,lt,K.colorSpace);if(!i.get(S).__hasExternalTextures){let Ht=Math.max(1,S.width>>rt),ct=Math.max(1,S.height>>rt);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,rt,Et,Ht,ct,S.depth,0,Mt,lt,null):e.texImage2D(it,rt,Et,Ht,ct,0,Mt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),yt(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,it,i.get(K).__webglTexture,0,mt(S)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,it,i.get(K).__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function et(I,S,K){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer&&!S.stencilBuffer){let nt=r===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(K||yt(S)){let it=S.depthTexture;it&&it.isDepthTexture&&(it.type===mi?nt=n.DEPTH_COMPONENT32F:it.type===pi&&(nt=n.DEPTH_COMPONENT24));let rt=mt(S);yt(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,nt,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,nt,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,nt,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,I)}else if(S.depthBuffer&&S.stencilBuffer){let nt=mt(S);K&&yt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,S.width,S.height):yt(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,I)}else{let nt=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let it=0;it<nt.length;it++){let rt=nt[it],Mt=s.convert(rt.format,rt.colorSpace),lt=s.convert(rt.type),Et=M(rt.internalFormat,Mt,lt,rt.colorSpace),It=mt(S);K&&yt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,It,Et,S.width,S.height):yt(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It,Et,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Et,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);let nt=i.get(S.depthTexture).__webglTexture,it=mt(S);if(S.depthTexture.format===Oi)yt(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(S.depthTexture.format===EU)yt(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function B(I){let S=i.get(I),K=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");at(S.__webglFramebuffer,I)}else if(K){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]=n.createRenderbuffer(),et(S.__webglDepthbuffer[nt],I,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),et(S.__webglDepthbuffer,I,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(I,S,K){let nt=i.get(I);S!==void 0&&Y(nt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&B(I)}function G(I){let S=I.texture,K=i.get(I),nt=i.get(S);I.addEventListener("dispose",b),I.isWebGLMultipleRenderTargets!==!0&&(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=S.version,a.memory.textures++);let it=I.isWebGLCubeRenderTarget===!0,rt=I.isWebGLMultipleRenderTargets===!0,Mt=d(I)||r;if(it){K.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(r&&S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer[lt]=[];for(let Et=0;Et<S.mipmaps.length;Et++)K.__webglFramebuffer[lt][Et]=n.createFramebuffer()}else K.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(r&&S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer=[];for(let lt=0;lt<S.mipmaps.length;lt++)K.__webglFramebuffer[lt]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(rt)if(U.drawBuffers){let lt=I.texture;for(let Et=0,It=lt.length;Et<It;Et++){let Ht=i.get(lt[Et]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(r&&I.samples>0&&yt(I)===!1){let lt=rt?S:[S];K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Et=0;Et<lt.length;Et++){let It=lt[Et];K.__webglColorRenderbuffer[Et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[Et]);let Ht=s.convert(It.format,It.colorSpace),ct=s.convert(It.type),se=M(It.internalFormat,Ht,ct,It.colorSpace,I.isXRRenderTarget===!0),Bt=mt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,se,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,K.__webglColorRenderbuffer[Et])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),et(K.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),V(n.TEXTURE_CUBE_MAP,S,Mt);for(let lt=0;lt<6;lt++)if(r&&S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)Y(K.__webglFramebuffer[lt][Et],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Et);else Y(K.__webglFramebuffer[lt],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);y(S,Mt)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(rt){let lt=I.texture;for(let Et=0,It=lt.length;Et<It;Et++){let Ht=lt[Et],ct=i.get(Ht);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),V(n.TEXTURE_2D,Ht,Mt),Y(K.__webglFramebuffer,I,Ht,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,0),y(Ht,Mt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(r?lt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(lt,nt.__webglTexture),V(lt,S,Mt),r&&S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)Y(K.__webglFramebuffer[Et],I,S,n.COLOR_ATTACHMENT0,lt,Et);else Y(K.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,lt,0);y(S,Mt)&&m(lt),e.unbindTexture()}I.depthBuffer&&B(I)}function dt(I){let S=d(I)||r,K=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let nt=0,it=K.length;nt<it;nt++){let rt=K[nt];if(y(rt,S)){let Mt=I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,lt=i.get(rt).__webglTexture;e.bindTexture(Mt,lt),m(Mt),e.unbindTexture()}}}function pt(I){if(r&&I.samples>0&&yt(I)===!1){let S=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],K=I.width,nt=I.height,it=n.COLOR_BUFFER_BIT,rt=[],Mt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=i.get(I),Et=I.isWebGLMultipleRenderTargets===!0;if(Et)for(let It=0;It<S.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let It=0;It<S.length;It++){rt.push(n.COLOR_ATTACHMENT0+It),I.depthBuffer&&rt.push(Mt);let Ht=lt.__ignoreDepthValues!==void 0?lt.__ignoreDepthValues:!1;if(Ht===!1&&(I.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),Et&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,lt.__webglColorRenderbuffer[It]),Ht===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Mt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Mt])),Et){let ct=i.get(S[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,K,nt,0,0,K,nt,it,n.NEAREST),o&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Et)for(let It=0;It<S.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,lt.__webglColorRenderbuffer[It]);let Ht=i.get(S[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,Ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}}function mt(I){return Math.min(U.maxSamples,I.samples)}function yt(I){let S=i.get(I);return r&&I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Yt(I){let S=a.render.frame;l.get(I)!==S&&(l.set(I,S),I.update())}function st(I,S){let K=I.colorSpace,nt=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===Ja||K!==An&&K!==Un&&(re.getTransfer(K)===he?r===!1?t.has("EXT_sRGB")===!0&&nt===Fn?(I.format=Ja,I.minFilter=nn,I.generateMipmaps=!1):S=ar.sRGBToLinear(S):(nt!==Fn||it!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),S}this.allocateTextureUnit=R,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=O,this.setTexture3D=C,this.setTextureCube=H,this.rebindTextures=tt,this.setupRenderTarget=G,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=yt}function hy(n,t,e){let i=e.isWebGL2;function U(s,a=Un){let r,c=re.getTransfer(a);if(s===vi)return n.UNSIGNED_BYTE;if(s===vu)return n.UNSIGNED_SHORT_4_4_4_4;if(s===yu)return n.UNSIGNED_SHORT_5_5_5_1;if(s===U0)return n.BYTE;if(s===s0)return n.SHORT;if(s===Ro)return n.UNSIGNED_SHORT;if(s===gu)return n.INT;if(s===pi)return n.UNSIGNED_INT;if(s===mi)return n.FLOAT;if(s===YU)return i?n.HALF_FLOAT:(r=t.get("OES_texture_half_float"),r!==null?r.HALF_FLOAT_OES:null);if(s===r0)return n.ALPHA;if(s===Fn)return n.RGBA;if(s===a0)return n.LUMINANCE;if(s===o0)return n.LUMINANCE_ALPHA;if(s===Oi)return n.DEPTH_COMPONENT;if(s===EU)return n.DEPTH_STENCIL;if(s===Ja)return r=t.get("EXT_sRGB"),r!==null?r.SRGB_ALPHA_EXT:null;if(s===c0)return n.RED;if(s===Mu)return n.RED_INTEGER;if(s===l0)return n.RG;if(s===xu)return n.RG_INTEGER;if(s===Eu)return n.RGBA_INTEGER;if(s===ua||s===ha||s===fa||s===da)if(c===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(s===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(s===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===jc||s===tl||s===el||s===nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(s===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===wu)return r=t.get("WEBGL_compressed_texture_etc1"),r!==null?r.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===il||s===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(s===il)return c===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(s===Ul)return c===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===sl||s===rl||s===al||s===ol||s===cl||s===ll||s===ul||s===hl||s===fl||s===dl||s===pl||s===ml||s===gl||s===vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(s===sl)return c===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===rl)return c===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===al)return c===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===ol)return c===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===cl)return c===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ll)return c===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ul)return c===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===hl)return c===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===fl)return c===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===dl)return c===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===pl)return c===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ml)return c===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===gl)return c===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===vl)return c===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===pa||s===yl||s===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(s===pa)return c===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===u0||s===xl||s===El||s===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(s===pa)return r.COMPRESSED_RED_RGTC1_EXT;if(s===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Li?i?n.UNSIGNED_INT_24_8:(r=t.get("WEBGL_depth_texture"),r!==null?r.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:U}}function py(n,t){function e(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function i(d,f){f.color.getRGB(d.fogColor.value,Tu(n)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function U(d,f,y,m,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(d,f):f.isMeshToonMaterial?(s(d,f),u(d,f)):f.isMeshPhongMaterial?(s(d,f),l(d,f)):f.isMeshStandardMaterial?(s(d,f),h(d,f),f.isMeshPhysicalMaterial&&p(d,f,M)):f.isMeshMatcapMaterial?(s(d,f),g(d,f)):f.isMeshDepthMaterial?s(d,f):f.isMeshDistanceMaterial?(s(d,f),v(d,f)):f.isMeshNormalMaterial?s(d,f):f.isLineBasicMaterial?(a(d,f),f.isLineDashedMaterial&&r(d,f)):f.isPointsMaterial?c(d,f,y,m):f.isSpriteMaterial?o(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,e(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,e(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===sn&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,e(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===sn&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,e(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,e(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let y=t.get(f).envMap;if(y&&(d.envMap.value=y,d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap){d.lightMap.value=f.lightMap;let m=n._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=f.lightMapIntensity*m,e(f.lightMap,d.lightMapTransform)}f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,d.aoMapTransform))}function a(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,e(f.map,d.mapTransform))}function r(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function c(d,f,y,m){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*y,d.scale.value=m*.5,f.map&&(d.map.value=f.map,e(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,e(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function l(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function u(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function h(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,d.roughnessMapTransform)),t.get(f).envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function p(d,f,y){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===sn&&d.clearcoatNormalScale.value.negate())),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,f){f.matcap&&(d.matcap.value=f.matcap)}function v(d,f){let y=t.get(f).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:U}}function my(n,t,e,i){let U={},s={},a=[],r=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,m){let M=m.program;i.uniformBlockBinding(y,M)}function o(y,m){let M=U[y.id];M===void 0&&(g(y),M=l(y),U[y.id]=M,y.addEventListener("dispose",d));let w=m.program;i.updateUBOMapping(y,w);let $=t.render.frame;s[y.id]!==$&&(h(y),s[y.id]=$)}function l(y){let m=u();y.__bindingPointIndex=m;let M=n.createBuffer(),w=y.__size,$=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,w,$),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,m,M),M}function u(){for(let y=0;y<r;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let m=U[y.id],M=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,m);for(let $=0,_=M.length;$<_;$++){let b=Array.isArray(M[$])?M[$]:[M[$]];for(let E=0,x=b.length;E<x;E++){let T=b[E];if(p(T,$,E,w)===!0){let L=T.__offset,N=Array.isArray(T.value)?T.value:[T.value],R=0;for(let A=0;A<N.length;A++){let q=N[A],O=v(q);typeof q=="number"||typeof q=="boolean"?(T.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,L+R,T.__data)):q.isMatrix3?(T.__data[0]=q.elements[0],T.__data[1]=q.elements[1],T.__data[2]=q.elements[2],T.__data[3]=0,T.__data[4]=q.elements[3],T.__data[5]=q.elements[4],T.__data[6]=q.elements[5],T.__data[7]=0,T.__data[8]=q.elements[6],T.__data[9]=q.elements[7],T.__data[10]=q.elements[8],T.__data[11]=0):(q.toArray(T.__data,R),R+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,m,M,w){let $=y.value,_=m+"_"+M;if(w[_]===void 0)return typeof $=="number"||typeof $=="boolean"?w[_]=$:w[_]=$.clone(),!0;{let b=w[_];if(typeof $=="number"||typeof $=="boolean"){if(b!==$)return w[_]=$,!0}else if(b.equals($)===!1)return b.copy($),!0}return!1}function g(y){let m=y.uniforms,M=0,w=16;for(let _=0,b=m.length;_<b;_++){let E=Array.isArray(m[_])?m[_]:[m[_]];for(let x=0,T=E.length;x<T;x++){let L=E[x],N=Array.isArray(L.value)?L.value:[L.value];for(let R=0,A=N.length;R<A;R++){let q=N[R],O=v(q),C=M%w;C!==0&&w-C<O.boundary&&(M+=w-C),L.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=O.storage}}}let $=M%w;return $>0&&(M+=w-$),y.__size=M,y.__cache={},this}function v(y){let m={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(m.boundary=4,m.storage=4):y.isVector2?(m.boundary=8,m.storage=8):y.isVector3||y.isColor?(m.boundary=16,m.storage=12):y.isVector4?(m.boundary=16,m.storage=16):y.isMatrix3?(m.boundary=48,m.storage=48):y.isMatrix4?(m.boundary=64,m.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),m}function d(y){let m=y.target;m.removeEventListener("dispose",d);let M=a.indexOf(m.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(U[m.id]),delete U[m.id],delete s[m.id]}function f(){for(let y in U)n.deleteBuffer(U[y]);a=[],U={},s={}}return{bind:c,update:o,dispose:f}}function Io(){let n=0,t=0,e=0,i=0;function U(s,a,r,c){n=s,t=r,e=-3*s+3*a-2*r-c,i=2*s-2*a+r+c}return{initCatmullRom:function(s,a,r,c,o){U(a,r,o*(r-s),o*(c-a))},initNonuniformCatmullRom:function(s,a,r,c,o,l,u){let h=(a-s)/o-(r-s)/(o+l)+(r-a)/l,p=(r-a)/l-(c-a)/(l+u)+(c-r)/u;h*=l,p*=l,U(a,r,h,p)},calc:function(s){let a=s*s,r=a*s;return n+t*s+e*a+i*r}}}function js(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function gy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Tp,Jc,bp,du,Ip,ii,yi,sn,te,rn,mU,Bc,Yc,Qc,Ie,Pn,Fp,Ap,Wc,KU,Fe,ve,kp,_o,JU,ae,Np,Lp,Op,qp,Cp,Gp,Hp,Dp,Pp,Vp,So,zp,yU,Zp,Kp,Jp,Bp,pu,Yp,Qp,gi,Wp,Xp,jp,t0,e0,n0,mu,MU,xU,za,Za,gr,BU,dn,Ka,je,Xc,la,nn,i0,Ci,vi,U0,s0,Ro,gu,pi,mi,YU,vu,yu,Li,r0,Fn,a0,o0,Oi,EU,c0,Mu,l0,xu,Eu,ua,ha,fa,da,jc,tl,el,nl,wu,il,Ul,sl,rl,al,ol,cl,ll,ul,hl,fl,dl,pl,ml,gl,vl,pa,yl,Ml,u0,xl,El,wl,tr,er,ma,$l,_l,Sl,$u,qi,h0,f0,d0,p0,Un,He,An,To,vr,nr,he,ir,Ur,Wi,Rl,m0,g0,v0,_u,y0,M0,x0,E0,Tl,Pi,bl,Ja,si,sr,Mi,ze,ga,Ba,Kt,zt,ya,Fl,Al,kl,Is,_0,re,Xi,ar,S0,or,R0,an,Zt,Qa,kn,cr,Wa,pn,z,Ea,Nl,Gi,Xn,Tn,Fs,ji,tU,eU,li,ui,bi,HU,As,ks,Ii,T0,DU,$a,QU,jn,_a,Ns,hi,Sa,Ls,Ra,Xa,xe,nU,bn,b0,I0,fi,Os,hn,Ll,Ol,wU,lr,F0,ql,iU,ti,qs,PU,A0,k0,Cl,Gl,Hl,N0,L0,Nn,In,ei,Ta,ni,UU,sU,Dl,ba,Ia,Fa,Cs,fU,Ru,di,Gs,ne,Ze,O0,$U,ur,be,Hs,ge,_U,SU,Ue,q0,xn,ka,rU,fn,VU,qe,fe,Pl,Fi,Ds,Vl,aU,oU,cU,Na,Ps,Vs,zs,Zs,zl,Zl,Kl,Ks,Js,wt,WU,H0,D0,P0,$t,TU,tn,lU,uU,ja,hr,to,La,V0,z0,Ui,Ai,Ys,fr,Je,K0,J0,B0,Y0,Q0,W0,X0,j0,tm,em,nm,im,Um,sm,rm,am,om,cm,lm,um,hm,fm,dm,pm,mm,gm,vm,ym,Mm,xm,Em,wm,$m,_m,Sm,Rm,Tm,bm,Im,Fm,Am,km,Nm,Lm,Om,qm,Cm,Gm,Hm,Dm,Pm,Vm,zm,Zm,Km,Jm,Bm,Ym,Qm,Wm,Xm,jm,t1,e1,n1,i1,U1,s1,r1,a1,o1,c1,l1,u1,h1,f1,d1,p1,m1,g1,v1,y1,M1,x1,E1,w1,$1,_1,S1,R1,T1,b1,I1,F1,A1,k1,N1,L1,O1,q1,C1,G1,H1,D1,P1,V1,z1,Z1,K1,J1,B1,Y1,Q1,W1,X1,j1,tg,eg,ng,ig,Ug,sg,rg,ag,og,cg,lg,ug,hg,fg,dg,pg,mg,gg,vg,yg,Mg,xg,Eg,wg,$g,Gt,ft,Dn,Qs,eo,dU,Jl,Ni,Oa,Bl,qa,Ca,Ga,ki,hU,Yl,dr,pr,Iu,Fu,Au,ku,Nu,jl,tu,eu,nu,iu,no,io,Uo,Ha,vU,bv,Iv,Gv,Hv,Pv,Qv,ro,ao,iy,oo,co,ay,oy,lo,Ce,fy,ZU,uo,XU,ho,xi,mr,fo,Xs,Da,Pa,Va,Ei,jU,bU,po,mo,go,Ln,Hi,vo,yo,Mo,ts,Di,xo,Eo,vy,wo,IU,Fo,yy,Ao,My,xy,Ey,wy,$y,_y,Sy,$o,me,h3,Qt=jt(()=>{Tp=0,Jc=1,bp=2,du=1,Ip=2,ii=3,yi=0,sn=1,te=2,rn=0,mU=1,Bc=2,Yc=3,Qc=4,Ie=5,Pn=100,Fp=101,Ap=102,Wc=103,KU=104,Fe=200,ve=201,kp=202,_o=203,JU=204,ae=205,Np=206,Lp=207,Op=208,qp=209,Cp=210,Gp=211,Hp=212,Dp=213,Pp=214,Vp=0,So=1,zp=2,yU=3,Zp=4,Kp=5,Jp=6,Bp=7,pu=0,Yp=1,Qp=2,gi=0,Wp=1,Xp=2,jp=3,t0=4,e0=5,n0=6,mu=300,MU=301,xU=302,za=303,Za=304,gr=306,BU=1e3,dn=1001,Ka=1002,je=1003,Xc=1004,la=1005,nn=1006,i0=1007,Ci=1008,vi=1009,U0=1010,s0=1011,Ro=1012,gu=1013,pi=1014,mi=1015,YU=1016,vu=1017,yu=1018,Li=1020,r0=1021,Fn=1023,a0=1024,o0=1025,Oi=1026,EU=1027,c0=1028,Mu=1029,l0=1030,xu=1031,Eu=1033,ua=33776,ha=33777,fa=33778,da=33779,jc=35840,tl=35841,el=35842,nl=35843,wu=36196,il=37492,Ul=37496,sl=37808,rl=37809,al=37810,ol=37811,cl=37812,ll=37813,ul=37814,hl=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,vl=37821,pa=36492,yl=36494,Ml=36495,u0=36283,xl=36284,El=36285,wl=36286,tr=2300,er=2301,ma=2302,$l=2400,_l=2401,Sl=2402,$u=3e3,qi=3001,h0=3200,f0=3201,d0=0,p0=1,Un="",He="srgb",An="srgb-linear",To="display-p3",vr="display-p3-linear",nr="linear",he="srgb",ir="rec709",Ur="p3",Wi=7680,Rl=519,m0=512,g0=513,v0=514,_u=515,y0=516,M0=517,x0=518,E0=519,Tl=35044,Pi=35048,bl="300 es",Ja=1035,si=2e3,sr=2001,Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let U=this._listeners[t];if(U!==void 0){let s=U.indexOf(e);s!==-1&&U.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let U=i.slice(0);for(let s=0,a=U.length;s<a;s++)U[s].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ga=Math.PI/180,Ba=180/Math.PI;Kt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,U=t.elements;return this.x=U[0]*e+U[3]*i+U[6],this.y=U[1]*e+U[4]*i+U[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),U=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*U+t.x,this.y=s*U+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class n{constructor(t,e,i,U,s,a,r,c,o){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,U,s,a,r,c,o)}set(t,e,i,U,s,a,r,c,o){let l=this.elements;return l[0]=t,l[1]=U,l[2]=r,l[3]=e,l[4]=s,l[5]=c,l[6]=i,l[7]=a,l[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,U=e.elements,s=this.elements,a=i[0],r=i[3],c=i[6],o=i[1],l=i[4],u=i[7],h=i[2],p=i[5],g=i[8],v=U[0],d=U[3],f=U[6],y=U[1],m=U[4],M=U[7],w=U[2],$=U[5],_=U[8];return s[0]=a*v+r*y+c*w,s[3]=a*d+r*m+c*$,s[6]=a*f+r*M+c*_,s[1]=o*v+l*y+u*w,s[4]=o*d+l*m+u*$,s[7]=o*f+l*M+u*_,s[2]=h*v+p*y+g*w,s[5]=h*d+p*m+g*$,s[8]=h*f+p*M+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],U=t[2],s=t[3],a=t[4],r=t[5],c=t[6],o=t[7],l=t[8];return e*a*l-e*r*o-i*s*l+i*r*c+U*s*o-U*a*c}invert(){let t=this.elements,e=t[0],i=t[1],U=t[2],s=t[3],a=t[4],r=t[5],c=t[6],o=t[7],l=t[8],u=l*a-r*o,h=r*c-l*s,p=o*s-a*c,g=e*u+i*h+U*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(U*o-l*i)*v,t[2]=(r*i-U*a)*v,t[3]=h*v,t[4]=(l*e-U*c)*v,t[5]=(U*s-r*e)*v,t[6]=p*v,t[7]=(i*c-o*e)*v,t[8]=(a*e-i*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,U,s,a,r){let c=Math.cos(s),o=Math.sin(s);return this.set(i*c,i*o,-i*(c*a+o*r)+a+t,-U*o,U*c,-U*(-o*a+c*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(ya.makeScale(t,e)),this}rotate(t){return this.premultiply(ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let U=0;U<9;U++)if(e[U]!==i[U])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ya=new zt;Fl={};Al=new zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),kl=new zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Is={[An]:{transfer:nr,primaries:ir,toReference:n=>n,fromReference:n=>n},[He]:{transfer:he,primaries:ir,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[vr]:{transfer:nr,primaries:Ur,toReference:n=>n.applyMatrix3(kl),fromReference:n=>n.applyMatrix3(Al)},[To]:{transfer:he,primaries:Ur,toReference:n=>n.convertSRGBToLinear().applyMatrix3(kl),fromReference:n=>n.applyMatrix3(Al).convertLinearToSRGB()}},_0=new Set([An,vr]),re={enabled:!0,_workingColorSpace:An,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!_0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Is[t].toReference,U=Is[e].fromReference;return U(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Is[n].primaries},getTransfer:function(n){return n===Un?nr:Is[n].transfer}};ar=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xi===void 0&&(Xi=rr("canvas")),Xi.width=t.width,Xi.height=t.height;let i=Xi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=rr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let U=i.getImageData(0,0,t.width,t.height),s=U.data;for(let a=0;a<s.length;a++)s[a]=gU(s[a]/255)*255;return i.putImageData(U,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gU(e[i]/255)*255):e[i]=gU(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},S0=0,or=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=es(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},U=this.data;if(U!==null){let s;if(Array.isArray(U)){s=[];for(let a=0,r=U.length;a<r;a++)U[a].isDataTexture?s.push(xa(U[a].image)):s.push(xa(U[a]))}else s=xa(U);i.url=s}return e||(t.images[this.uuid]=i),i}};R0=0,an=class n extends Mi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=dn,U=dn,s=nn,a=Ci,r=Fn,c=vi,o=n.DEFAULT_ANISOTROPY,l=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=es(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=U,this.magFilter=s,this.minFilter=a,this.anisotropy=o,this.format=r,this.internalFormat=null,this.type=c,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof l=="string"?this.colorSpace=l:(zU("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=l===qi?He:Un),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case BU:t.x=t.x-Math.floor(t.x);break;case dn:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case BU:t.y=t.y-Math.floor(t.y);break;case dn:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return zU("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===He?qi:$u}set encoding(t){zU("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===qi?He:Un}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=mu;an.DEFAULT_ANISOTROPY=1;Zt=class n{constructor(t=0,e=0,i=0,U=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=U}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,U){return this.x=t,this.y=e,this.z=i,this.w=U,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,U=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*U+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*U+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*U+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*U+a[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,U,s,c=t.elements,o=c[0],l=c[4],u=c[8],h=c[1],p=c[5],g=c[9],v=c[2],d=c[6],f=c[10];if(Math.abs(l-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(l+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+d)<.1&&Math.abs(o+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(o+1)/2,M=(p+1)/2,w=(f+1)/2,$=(l+h)/4,_=(u+v)/4,b=(g+d)/4;return m>M&&m>w?m<.01?(i=0,U=.707106781,s=.707106781):(i=Math.sqrt(m),U=$/i,s=_/i):M>w?M<.01?(i=.707106781,U=0,s=.707106781):(U=Math.sqrt(M),i=$/U,s=b/U):w<.01?(i=.707106781,U=.707106781,s=0):(s=Math.sqrt(w),i=_/s,U=b/s),this.set(i,U,s,e),this}let y=Math.sqrt((d-g)*(d-g)+(u-v)*(u-v)+(h-l)*(h-l));return Math.abs(y)<.001&&(y=1),this.x=(d-g)/y,this.y=(u-v)/y,this.z=(h-l)/y,this.w=Math.acos((o+p+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends Mi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Zt(0,0,t,e),this.scissorTest=!1,this.viewport=new Zt(0,0,t,e);let U={width:t,height:e,depth:1};i.encoding!==void 0&&(zU("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===qi?He:Un),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new an(U,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new or(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Qa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},cr=class extends an{constructor(t=null,e=1,i=1,U=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:U},this.magFilter=je,this.minFilter=je,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wa=class extends an{constructor(t=null,e=1,i=1,U=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:U},this.magFilter=je,this.minFilter=je,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pn=class{constructor(t=0,e=0,i=0,U=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=U}static slerpFlat(t,e,i,U,s,a,r){let c=i[U+0],o=i[U+1],l=i[U+2],u=i[U+3],h=s[a+0],p=s[a+1],g=s[a+2],v=s[a+3];if(r===0){t[e+0]=c,t[e+1]=o,t[e+2]=l,t[e+3]=u;return}if(r===1){t[e+0]=h,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==h||o!==p||l!==g){let d=1-r,f=c*h+o*p+l*g+u*v,y=f>=0?1:-1,m=1-f*f;if(m>Number.EPSILON){let w=Math.sqrt(m),$=Math.atan2(w,f*y);d=Math.sin(d*$)/w,r=Math.sin(r*$)/w}let M=r*y;if(c=c*d+h*M,o=o*d+p*M,l=l*d+g*M,u=u*d+v*M,d===1-r){let w=1/Math.sqrt(c*c+o*o+l*l+u*u);c*=w,o*=w,l*=w,u*=w}}t[e]=c,t[e+1]=o,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,U,s,a){let r=i[U],c=i[U+1],o=i[U+2],l=i[U+3],u=s[a],h=s[a+1],p=s[a+2],g=s[a+3];return t[e]=r*g+l*u+c*p-o*h,t[e+1]=c*g+l*h+o*u-r*p,t[e+2]=o*g+l*p+r*h-c*u,t[e+3]=l*g-r*u-c*h-o*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,U){return this._x=t,this._y=e,this._z=i,this._w=U,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,U=t._y,s=t._z,a=t._order,r=Math.cos,c=Math.sin,o=r(i/2),l=r(U/2),u=r(s/2),h=c(i/2),p=c(U/2),g=c(s/2);switch(a){case"XYZ":this._x=h*l*u+o*p*g,this._y=o*p*u-h*l*g,this._z=o*l*g+h*p*u,this._w=o*l*u-h*p*g;break;case"YXZ":this._x=h*l*u+o*p*g,this._y=o*p*u-h*l*g,this._z=o*l*g-h*p*u,this._w=o*l*u+h*p*g;break;case"ZXY":this._x=h*l*u-o*p*g,this._y=o*p*u+h*l*g,this._z=o*l*g+h*p*u,this._w=o*l*u-h*p*g;break;case"ZYX":this._x=h*l*u-o*p*g,this._y=o*p*u+h*l*g,this._z=o*l*g-h*p*u,this._w=o*l*u+h*p*g;break;case"YZX":this._x=h*l*u+o*p*g,this._y=o*p*u+h*l*g,this._z=o*l*g-h*p*u,this._w=o*l*u-h*p*g;break;case"XZY":this._x=h*l*u-o*p*g,this._y=o*p*u-h*l*g,this._z=o*l*g+h*p*u,this._w=o*l*u+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,U=Math.sin(i);return this._x=t.x*U,this._y=t.y*U,this._z=t.z*U,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],U=e[4],s=e[8],a=e[1],r=e[5],c=e[9],o=e[2],l=e[6],u=e[10],h=i+r+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(l-c)*p,this._y=(s-o)*p,this._z=(a-U)*p}else if(i>r&&i>u){let p=2*Math.sqrt(1+i-r-u);this._w=(l-c)/p,this._x=.25*p,this._y=(U+a)/p,this._z=(s+o)/p}else if(r>u){let p=2*Math.sqrt(1+r-i-u);this._w=(s-o)/p,this._x=(U+a)/p,this._y=.25*p,this._z=(c+l)/p}else{let p=2*Math.sqrt(1+u-i-r);this._w=(a-U)/p,this._x=(s+o)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let U=Math.min(1,e/i);return this.slerp(t,U),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,U=t._y,s=t._z,a=t._w,r=e._x,c=e._y,o=e._z,l=e._w;return this._x=i*l+a*r+U*o-s*c,this._y=U*l+a*c+s*r-i*o,this._z=s*l+a*o+i*c-U*r,this._w=a*l-i*r-U*c-s*o,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,U=this._y,s=this._z,a=this._w,r=a*t._w+i*t._x+U*t._y+s*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=i,this._y=U,this._z=s,this;let c=1-r*r;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*U+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let o=Math.sqrt(c),l=Math.atan2(o,r),u=Math.sin((1-e)*l)/o,h=Math.sin(e*l)/o;return this._w=a*u+this._w*h,this._x=i*u+this._x*h,this._y=U*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),U=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(e*Math.cos(U),i*Math.sin(s),i*Math.cos(s),e*Math.sin(U))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,U=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*U,this.y=s[1]*e+s[4]*i+s[7]*U,this.z=s[2]*e+s[5]*i+s[8]*U,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,U=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*U+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*U+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*U+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*U+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,U=this.z,s=t.x,a=t.y,r=t.z,c=t.w,o=2*(a*U-r*i),l=2*(r*e-s*U),u=2*(s*i-a*e);return this.x=e+c*o+a*u-r*l,this.y=i+c*l+r*o-s*u,this.z=U+c*u+s*l-a*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,U=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*U,this.y=s[1]*e+s[5]*i+s[9]*U,this.z=s[2]*e+s[6]*i+s[10]*U,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,U=t.y,s=t.z,a=e.x,r=e.y,c=e.z;return this.x=U*c-s*r,this.y=s*a-i*c,this.z=i*r-U*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ea.copy(this).projectOnVector(t),this.sub(Ea)}reflect(t){return this.sub(Ea.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,U=this.z-t.z;return e*e+i*i+U*U}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let U=Math.sin(e)*t;return this.x=U*Math.sin(i),this.y=Math.cos(e)*t,this.z=U*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),U=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=U,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ea=new z,Nl=new pn,Gi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=s.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(s,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fs.copy(i.boundingBox)),Fs.applyMatrix4(t.matrixWorld),this.union(Fs)}let U=t.children;for(let s=0,a=U.length;s<a;s++)this.expandByObject(U[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(HU),As.subVectors(this.max,HU),ji.subVectors(t.a,HU),tU.subVectors(t.b,HU),eU.subVectors(t.c,HU),li.subVectors(tU,ji),ui.subVectors(eU,tU),bi.subVectors(ji,eU);let e=[0,-li.z,li.y,0,-ui.z,ui.y,0,-bi.z,bi.y,li.z,0,-li.x,ui.z,0,-ui.x,bi.z,0,-bi.x,-li.y,li.x,0,-ui.y,ui.x,0,-bi.y,bi.x,0];return!wa(e,ji,tU,eU,As)||(e=[1,0,0,0,1,0,0,0,1],!wa(e,ji,tU,eU,As))?!1:(ks.crossVectors(li,ui),e=[ks.x,ks.y,ks.z],wa(e,ji,tU,eU,As))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xn=[new z,new z,new z,new z,new z,new z,new z,new z],Tn=new z,Fs=new Gi,ji=new z,tU=new z,eU=new z,li=new z,ui=new z,bi=new z,HU=new z,As=new z,ks=new z,Ii=new z;T0=new Gi,DU=new z,$a=new z,QU=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):T0.setFromPoints(t).getCenter(i);let U=0;for(let s=0,a=t.length;s<a;s++)U=Math.max(U,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(U),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;DU.subVectors(t,this.center);let e=DU.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),U=(i-this.radius)*.5;this.center.addScaledVector(DU,U/i),this.radius+=U}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(DU.copy(t.center).add($a)),this.expandByPoint(DU.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},jn=new z,_a=new z,Ns=new z,hi=new z,Sa=new z,Ls=new z,Ra=new z,Xa=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,U){_a.copy(t).add(e).multiplyScalar(.5),Ns.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(_a);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Ns),r=hi.dot(this.direction),c=-hi.dot(Ns),o=hi.lengthSq(),l=Math.abs(1-a*a),u,h,p,g;if(l>0)if(u=a*c-r,h=a*r-c,g=s*l,u>=0)if(h>=-g)if(h<=g){let v=1/l;u*=v,h*=v,p=u*(u+a*h+2*r)+h*(a*u+h+2*c)+o}else h=s,u=Math.max(0,-(a*h+r)),p=-u*u+h*(h+2*c)+o;else h=-s,u=Math.max(0,-(a*h+r)),p=-u*u+h*(h+2*c)+o;else h<=-g?(u=Math.max(0,-(-a*s+r)),h=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+h*(h+2*c)+o):h<=g?(u=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+o):(u=Math.max(0,-(a*s+r)),h=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+h*(h+2*c)+o);else h=a>0?-s:s,u=Math.max(0,-(a*h+r)),p=-u*u+h*(h+2*c)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,u),U&&U.copy(_a).addScaledVector(Ns,h),p}intersectSphere(t,e){jn.subVectors(t.center,this.origin);let i=jn.dot(this.direction),U=jn.dot(jn)-i*i,s=t.radius*t.radius;if(U>s)return null;let a=Math.sqrt(s-U),r=i-a,c=i+a;return c<0?null:r<0?this.at(c,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,U,s,a,r,c,o=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,h=this.origin;return o>=0?(i=(t.min.x-h.x)*o,U=(t.max.x-h.x)*o):(i=(t.max.x-h.x)*o,U=(t.min.x-h.x)*o),l>=0?(s=(t.min.y-h.y)*l,a=(t.max.y-h.y)*l):(s=(t.max.y-h.y)*l,a=(t.min.y-h.y)*l),i>a||s>U||((s>i||isNaN(i))&&(i=s),(a<U||isNaN(U))&&(U=a),u>=0?(r=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(r=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),i>c||r>U)||((r>i||i!==i)&&(i=r),(c<U||U!==U)&&(U=c),U<0)?null:this.at(i>=0?i:U,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,i,U,s){Sa.subVectors(e,t),Ls.subVectors(i,t),Ra.crossVectors(Sa,Ls);let a=this.direction.dot(Ra),r;if(a>0){if(U)return null;r=1}else if(a<0)r=-1,a=-a;else return null;hi.subVectors(this.origin,t);let c=r*this.direction.dot(Ls.crossVectors(hi,Ls));if(c<0)return null;let o=r*this.direction.dot(Sa.cross(hi));if(o<0||c+o>a)return null;let l=-r*hi.dot(Ra);return l<0?null:this.at(l/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class n{constructor(t,e,i,U,s,a,r,c,o,l,u,h,p,g,v,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,U,s,a,r,c,o,l,u,h,p,g,v,d)}set(t,e,i,U,s,a,r,c,o,l,u,h,p,g,v,d){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=U,f[1]=s,f[5]=a,f[9]=r,f[13]=c,f[2]=o,f[6]=l,f[10]=u,f[14]=h,f[3]=p,f[7]=g,f[11]=v,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,U=1/nU.setFromMatrixColumn(t,0).length(),s=1/nU.setFromMatrixColumn(t,1).length(),a=1/nU.setFromMatrixColumn(t,2).length();return e[0]=i[0]*U,e[1]=i[1]*U,e[2]=i[2]*U,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,U=t.y,s=t.z,a=Math.cos(i),r=Math.sin(i),c=Math.cos(U),o=Math.sin(U),l=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let h=a*l,p=a*u,g=r*l,v=r*u;e[0]=c*l,e[4]=-c*u,e[8]=o,e[1]=p+g*o,e[5]=h-v*o,e[9]=-r*c,e[2]=v-h*o,e[6]=g+p*o,e[10]=a*c}else if(t.order==="YXZ"){let h=c*l,p=c*u,g=o*l,v=o*u;e[0]=h+v*r,e[4]=g*r-p,e[8]=a*o,e[1]=a*u,e[5]=a*l,e[9]=-r,e[2]=p*r-g,e[6]=v+h*r,e[10]=a*c}else if(t.order==="ZXY"){let h=c*l,p=c*u,g=o*l,v=o*u;e[0]=h-v*r,e[4]=-a*u,e[8]=g+p*r,e[1]=p+g*r,e[5]=a*l,e[9]=v-h*r,e[2]=-a*o,e[6]=r,e[10]=a*c}else if(t.order==="ZYX"){let h=a*l,p=a*u,g=r*l,v=r*u;e[0]=c*l,e[4]=g*o-p,e[8]=h*o+v,e[1]=c*u,e[5]=v*o+h,e[9]=p*o-g,e[2]=-o,e[6]=r*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,p=a*o,g=r*c,v=r*o;e[0]=c*l,e[4]=v-h*u,e[8]=g*u+p,e[1]=u,e[5]=a*l,e[9]=-r*l,e[2]=-o*l,e[6]=p*u+g,e[10]=h-v*u}else if(t.order==="XZY"){let h=a*c,p=a*o,g=r*c,v=r*o;e[0]=c*l,e[4]=-u,e[8]=o*l,e[1]=h*u+v,e[5]=a*l,e[9]=p*u-g,e[2]=g*u-p,e[6]=r*l,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b0,t,I0)}lookAt(t,e,i){let U=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),fi.crossVectors(i,hn),fi.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),fi.crossVectors(i,hn)),fi.normalize(),Os.crossVectors(hn,fi),U[0]=fi.x,U[4]=Os.x,U[8]=hn.x,U[1]=fi.y,U[5]=Os.y,U[9]=hn.y,U[2]=fi.z,U[6]=Os.z,U[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,U=e.elements,s=this.elements,a=i[0],r=i[4],c=i[8],o=i[12],l=i[1],u=i[5],h=i[9],p=i[13],g=i[2],v=i[6],d=i[10],f=i[14],y=i[3],m=i[7],M=i[11],w=i[15],$=U[0],_=U[4],b=U[8],E=U[12],x=U[1],T=U[5],L=U[9],N=U[13],R=U[2],A=U[6],q=U[10],O=U[14],C=U[3],H=U[7],k=U[11],D=U[15];return s[0]=a*$+r*x+c*R+o*C,s[4]=a*_+r*T+c*A+o*H,s[8]=a*b+r*L+c*q+o*k,s[12]=a*E+r*N+c*O+o*D,s[1]=l*$+u*x+h*R+p*C,s[5]=l*_+u*T+h*A+p*H,s[9]=l*b+u*L+h*q+p*k,s[13]=l*E+u*N+h*O+p*D,s[2]=g*$+v*x+d*R+f*C,s[6]=g*_+v*T+d*A+f*H,s[10]=g*b+v*L+d*q+f*k,s[14]=g*E+v*N+d*O+f*D,s[3]=y*$+m*x+M*R+w*C,s[7]=y*_+m*T+M*A+w*H,s[11]=y*b+m*L+M*q+w*k,s[15]=y*E+m*N+M*O+w*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],U=t[8],s=t[12],a=t[1],r=t[5],c=t[9],o=t[13],l=t[2],u=t[6],h=t[10],p=t[14],g=t[3],v=t[7],d=t[11],f=t[15];return g*(+s*c*u-U*o*u-s*r*h+i*o*h+U*r*p-i*c*p)+v*(+e*c*p-e*o*h+s*a*h-U*a*p+U*o*l-s*c*l)+d*(+e*o*u-e*r*p-s*a*u+i*a*p+s*r*l-i*o*l)+f*(-U*r*l-e*c*u+e*r*h+U*a*u-i*a*h+i*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let U=this.elements;return t.isVector3?(U[12]=t.x,U[13]=t.y,U[14]=t.z):(U[12]=t,U[13]=e,U[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],U=t[2],s=t[3],a=t[4],r=t[5],c=t[6],o=t[7],l=t[8],u=t[9],h=t[10],p=t[11],g=t[12],v=t[13],d=t[14],f=t[15],y=u*d*o-v*h*o+v*c*p-r*d*p-u*c*f+r*h*f,m=g*h*o-l*d*o-g*c*p+a*d*p+l*c*f-a*h*f,M=l*v*o-g*u*o+g*r*p-a*v*p-l*r*f+a*u*f,w=g*u*c-l*v*c-g*r*h+a*v*h+l*r*d-a*u*d,$=e*y+i*m+U*M+s*w;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/$;return t[0]=y*_,t[1]=(v*h*s-u*d*s-v*U*p+i*d*p+u*U*f-i*h*f)*_,t[2]=(r*d*s-v*c*s+v*U*o-i*d*o-r*U*f+i*c*f)*_,t[3]=(u*c*s-r*h*s-u*U*o+i*h*o+r*U*p-i*c*p)*_,t[4]=m*_,t[5]=(l*d*s-g*h*s+g*U*p-e*d*p-l*U*f+e*h*f)*_,t[6]=(g*c*s-a*d*s-g*U*o+e*d*o+a*U*f-e*c*f)*_,t[7]=(a*h*s-l*c*s+l*U*o-e*h*o-a*U*p+e*c*p)*_,t[8]=M*_,t[9]=(g*u*s-l*v*s-g*i*p+e*v*p+l*i*f-e*u*f)*_,t[10]=(a*v*s-g*r*s+g*i*o-e*v*o-a*i*f+e*r*f)*_,t[11]=(l*r*s-a*u*s-l*i*o+e*u*o+a*i*p-e*r*p)*_,t[12]=w*_,t[13]=(l*v*U-g*u*U+g*i*h-e*v*h-l*i*d+e*u*d)*_,t[14]=(g*r*U-a*v*U-g*i*c+e*v*c+a*i*d-e*r*d)*_,t[15]=(a*u*U-l*r*U+l*i*c-e*u*c-a*i*h+e*r*h)*_,this}scale(t){let e=this.elements,i=t.x,U=t.y,s=t.z;return e[0]*=i,e[4]*=U,e[8]*=s,e[1]*=i,e[5]*=U,e[9]*=s,e[2]*=i,e[6]*=U,e[10]*=s,e[3]*=i,e[7]*=U,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],U=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,U))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),U=Math.sin(e),s=1-i,a=t.x,r=t.y,c=t.z,o=s*a,l=s*r;return this.set(o*a+i,o*r-U*c,o*c+U*r,0,o*r+U*c,l*r+i,l*c-U*a,0,o*c-U*r,l*c+U*a,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,U,s,a){return this.set(1,i,s,0,t,1,a,0,e,U,1,0,0,0,0,1),this}compose(t,e,i){let U=this.elements,s=e._x,a=e._y,r=e._z,c=e._w,o=s+s,l=a+a,u=r+r,h=s*o,p=s*l,g=s*u,v=a*l,d=a*u,f=r*u,y=c*o,m=c*l,M=c*u,w=i.x,$=i.y,_=i.z;return U[0]=(1-(v+f))*w,U[1]=(p+M)*w,U[2]=(g-m)*w,U[3]=0,U[4]=(p-M)*$,U[5]=(1-(h+f))*$,U[6]=(d+y)*$,U[7]=0,U[8]=(g+m)*_,U[9]=(d-y)*_,U[10]=(1-(h+v))*_,U[11]=0,U[12]=t.x,U[13]=t.y,U[14]=t.z,U[15]=1,this}decompose(t,e,i){let U=this.elements,s=nU.set(U[0],U[1],U[2]).length(),a=nU.set(U[4],U[5],U[6]).length(),r=nU.set(U[8],U[9],U[10]).length();this.determinant()<0&&(s=-s),t.x=U[12],t.y=U[13],t.z=U[14],bn.copy(this);let o=1/s,l=1/a,u=1/r;return bn.elements[0]*=o,bn.elements[1]*=o,bn.elements[2]*=o,bn.elements[4]*=l,bn.elements[5]*=l,bn.elements[6]*=l,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),i.x=s,i.y=a,i.z=r,this}makePerspective(t,e,i,U,s,a,r=si){let c=this.elements,o=2*s/(e-t),l=2*s/(i-U),u=(e+t)/(e-t),h=(i+U)/(i-U),p,g;if(r===si)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(r===sr)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=o,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,U,s,a,r=si){let c=this.elements,o=1/(e-t),l=1/(i-U),u=1/(a-s),h=(e+t)*o,p=(i+U)*l,g,v;if(r===si)g=(a+s)*u,v=-2*u;else if(r===sr)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=2*o,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let U=0;U<16;U++)if(e[U]!==i[U])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},nU=new z,bn=new xe,b0=new z(0,0,0),I0=new z(1,1,1),fi=new z,Os=new z,hn=new z,Ll=new xe,Ol=new pn,wU=class n{constructor(t=0,e=0,i=0,U=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=U}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,U=this._order){return this._x=t,this._y=e,this._z=i,this._order=U,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let U=t.elements,s=U[0],a=U[4],r=U[8],c=U[1],o=U[5],l=U[9],u=U[2],h=U[6],p=U[10];switch(e){case"XYZ":this._y=Math.asin(Ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,o),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,o),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ll,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wU.DEFAULT_ORDER="XYZ";lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},F0=0,ql=new z,iU=new pn,ti=new xe,qs=new z,PU=new z,A0=new z,k0=new pn,Cl=new z(1,0,0),Gl=new z(0,1,0),Hl=new z(0,0,1),N0={type:"added"},L0={type:"removed"},Nn=class n extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new wU,i=new pn,U=new z(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:U},modelViewMatrix:{value:new xe},normalMatrix:{value:new zt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return iU.setFromAxisAngle(t,e),this.quaternion.multiply(iU),this}rotateOnWorldAxis(t,e){return iU.setFromAxisAngle(t,e),this.quaternion.premultiply(iU),this}rotateX(t){return this.rotateOnAxis(Cl,t)}rotateY(t){return this.rotateOnAxis(Gl,t)}rotateZ(t){return this.rotateOnAxis(Hl,t)}translateOnAxis(t,e){return ql.copy(t).applyQuaternion(this.quaternion),this.position.add(ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cl,t)}translateY(t){return this.translateOnAxis(Gl,t)}translateZ(t){return this.translateOnAxis(Hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qs.copy(t):qs.set(t,e,i);let U=this.parent;this.updateWorldMatrix(!0,!1),PU.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(PU,qs,this.up):ti.lookAt(qs,PU,this.up),this.quaternion.setFromRotationMatrix(ti),U&&(ti.extractRotation(U.matrixWorld),iU.setFromRotationMatrix(ti),this.quaternion.premultiply(iU.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(N0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(L0)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,U=this.children.length;i<U;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let U=this.children;for(let s=0,a=U.length;s<a;s++)U[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(PU,t,A0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(PU,k0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,U=e.length;i<U;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,U=e.length;i<U;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,U=e.length;i<U;i++){let s=e[i];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let U=this.children;for(let s=0,a=U.length;s<a;s++){let r=U[s];r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let U={};U.uuid=this.uuid,U.type=this.type,this.name!==""&&(U.name=this.name),this.castShadow===!0&&(U.castShadow=!0),this.receiveShadow===!0&&(U.receiveShadow=!0),this.visible===!1&&(U.visible=!1),this.frustumCulled===!1&&(U.frustumCulled=!1),this.renderOrder!==0&&(U.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(U.userData=this.userData),U.layers=this.layers.mask,U.matrix=this.matrix.toArray(),U.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(U.matrixAutoUpdate=!1),this.isInstancedMesh&&(U.type="InstancedMesh",U.count=this.count,U.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(U.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(U.type="BatchedMesh",U.perObjectFrustumCulled=this.perObjectFrustumCulled,U.sortObjects=this.sortObjects,U.drawRanges=this._drawRanges,U.reservedRanges=this._reservedRanges,U.visibility=this._visibility,U.active=this._active,U.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),U.maxGeometryCount=this._maxGeometryCount,U.maxVertexCount=this._maxVertexCount,U.maxIndexCount=this._maxIndexCount,U.geometryInitialized=this._geometryInitialized,U.geometryCount=this._geometryCount,U.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(U.boundingSphere={center:U.boundingSphere.center.toArray(),radius:U.boundingSphere.radius}),this.boundingBox!==null&&(U.boundingBox={min:U.boundingBox.min.toArray(),max:U.boundingBox.max.toArray()}));function s(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?U.background=this.background.toJSON():this.background.isTexture&&(U.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(U.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){U.geometry=s(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let c=r.shapes;if(Array.isArray(c))for(let o=0,l=c.length;o<l;o++){let u=c[o];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(U.bindMode=this.bindMode,U.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),U.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let c=0,o=this.material.length;c<o;c++)r.push(s(t.materials,this.material[c]));U.material=r}else U.material=s(t.materials,this.material);if(this.children.length>0){U.children=[];for(let r=0;r<this.children.length;r++)U.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){U.animations=[];for(let r=0;r<this.animations.length;r++){let c=this.animations[r];U.animations.push(s(t.animations,c))}}if(e){let r=a(t.geometries),c=a(t.materials),o=a(t.textures),l=a(t.images),u=a(t.shapes),h=a(t.skeletons),p=a(t.animations),g=a(t.nodes);r.length>0&&(i.geometries=r),c.length>0&&(i.materials=c),o.length>0&&(i.textures=o),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=U,i;function a(r){let c=[];for(let o in r){let l=r[o];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let U=t.children[i];this.add(U.clone())}return this}};Nn.DEFAULT_UP=new z(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;In=new z,ei=new z,Ta=new z,ni=new z,UU=new z,sU=new z,Dl=new z,ba=new z,Ia=new z,Fa=new z,Cs=!1,fU=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,U){U.subVectors(i,e),In.subVectors(t,e),U.cross(In);let s=U.lengthSq();return s>0?U.multiplyScalar(1/Math.sqrt(s)):U.set(0,0,0)}static getBarycoord(t,e,i,U,s){In.subVectors(U,e),ei.subVectors(i,e),Ta.subVectors(t,e);let a=In.dot(In),r=In.dot(ei),c=In.dot(Ta),o=ei.dot(ei),l=ei.dot(Ta),u=a*o-r*r;if(u===0)return s.set(0,0,0),null;let h=1/u,p=(o*c-r*l)*h,g=(a*l-r*c)*h;return s.set(1-p-g,g,p)}static containsPoint(t,e,i,U){return this.getBarycoord(t,e,i,U,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getUV(t,e,i,U,s,a,r,c){return Cs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cs=!0),this.getInterpolation(t,e,i,U,s,a,r,c)}static getInterpolation(t,e,i,U,s,a,r,c){return this.getBarycoord(t,e,i,U,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ni.x),c.addScaledVector(a,ni.y),c.addScaledVector(r,ni.z),c)}static isFrontFacing(t,e,i,U){return In.subVectors(i,e),ei.subVectors(t,e),In.cross(ei).dot(U)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,U){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[U]),this}setFromAttributeAndIndices(t,e,i,U){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,U),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),In.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,U,s){return Cs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cs=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,U,s)}getInterpolation(t,e,i,U,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,U,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,U=this.b,s=this.c,a,r;UU.subVectors(U,i),sU.subVectors(s,i),ba.subVectors(t,i);let c=UU.dot(ba),o=sU.dot(ba);if(c<=0&&o<=0)return e.copy(i);Ia.subVectors(t,U);let l=UU.dot(Ia),u=sU.dot(Ia);if(l>=0&&u<=l)return e.copy(U);let h=c*u-l*o;if(h<=0&&c>=0&&l<=0)return a=c/(c-l),e.copy(i).addScaledVector(UU,a);Fa.subVectors(t,s);let p=UU.dot(Fa),g=sU.dot(Fa);if(g>=0&&p<=g)return e.copy(s);let v=p*o-c*g;if(v<=0&&o>=0&&g<=0)return r=o/(o-g),e.copy(i).addScaledVector(sU,r);let d=l*g-p*u;if(d<=0&&u-l>=0&&p-g>=0)return Dl.subVectors(s,U),r=(u-l)/(u-l+(p-g)),e.copy(U).addScaledVector(Dl,r);let f=1/(d+v+h);return a=v*f,r=h*f,e.copy(i).addScaledVector(UU,a).addScaledVector(sU,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Gs={h:0,s:0,l:0};ne=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let U=t;U&&U.isColor?this.copy(U):typeof U=="number"?this.setHex(U):typeof U=="string"&&this.setStyle(U)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,i,U=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.toWorkingColorSpace(this,U),this}setHSL(t,e,i,U=re.workingColorSpace){if(t=w0(t,1),e=Ke(e,0,1),i=Ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Aa(a,s,t+1/3),this.g=Aa(a,s,t),this.b=Aa(a,s,t-1/3)}return re.toWorkingColorSpace(this,U),this}setStyle(t,e=He){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let U;if(U=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=U[1],r=U[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(U=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=U[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=Ru[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gU(t.r),this.g=gU(t.g),this.b=gU(t.b),this}copyLinearToSRGB(t){return this.r=Ma(t.r),this.g=Ma(t.g),this.b=Ma(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return re.fromWorkingColorSpace(Ze.copy(this),t),Math.round(Ke(Ze.r*255,0,255))*65536+Math.round(Ke(Ze.g*255,0,255))*256+Math.round(Ke(Ze.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Ze.copy(this),e);let i=Ze.r,U=Ze.g,s=Ze.b,a=Math.max(i,U,s),r=Math.min(i,U,s),c,o,l=(r+a)/2;if(r===a)c=0,o=0;else{let u=a-r;switch(o=l<=.5?u/(a+r):u/(2-a-r),a){case i:c=(U-s)/u+(U<s?6:0);break;case U:c=(s-i)/u+2;break;case s:c=(i-U)/u+4;break}c/=6}return t.h=c,t.s=o,t.l=l,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=He){re.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,i=Ze.g,U=Ze.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${U.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(U*255)})`}offsetHSL(t,e,i){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Gs);let i=va(di.h,Gs.h,e),U=va(di.s,Gs.s,e),s=va(di.l,Gs.l,e);return this.setHSL(i,U,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,U=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*U,this.g=s[1]*e+s[4]*i+s[7]*U,this.b=s[2]*e+s[5]*i+s[8]*U,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new ne;ne.NAMES=Ru;O0=0,$U=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=es(),this.name="",this.type="Material",this.blending=mU,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=JU,this.blendDst=ae,this.blendEquation=Pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=yU,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let U=this[e];if(U===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}U&&U.isColor?U.set(i):U&&U.isVector3&&i&&i.isVector3?U.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mU&&(i.blending=this.blending),this.side!==yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==JU&&(i.blendSrc=this.blendSrc),this.blendDst!==ae&&(i.blendDst=this.blendDst),this.blendEquation!==Pn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yU&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function U(s){let a=[];for(let r in s){let c=s[r];delete c.metadata,a.push(c)}return a}if(e){let s=U(t.textures),a=U(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let U=e.length;i=new Array(U);for(let s=0;s!==U;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ur=class extends $U{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},be=new z,Hs=new Kt,ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Tl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let U=0,s=this.itemSize;U<s;U++)this.array[t+U]=e.array[i+U];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Hs.fromBufferAttribute(this,e),Hs.applyMatrix3(t),this.setXY(e,Hs.x,Hs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=GU(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=en(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=GU(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=GU(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=GU(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=GU(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,U){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),U=en(U,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=U,this}setXYZW(t,e,i,U,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),U=en(U,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=U,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Tl&&(t.usage=this.usage),t}},_U=class extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}},SU=class extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Ue=class extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},q0=0,xn=new xe,ka=new Nn,rU=new z,fn=new Gi,VU=new Gi,qe=new z,fe=class n extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Su(t)?SU:_U)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new zt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let U=this.attributes.tangent;return U!==void 0&&(U.transformDirection(t),U.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return ka.lookAt(t),ka.updateMatrix(),this.applyMatrix4(ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rU).negate(),this.translate(rU.x,rU.y,rU.z),this}setFromPoints(t){let e=[];for(let i=0,U=t.length;i<U;i++){let s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ue(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,U=e.length;i<U;i++){let s=e[i];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new QU);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let r=e[s];VU.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(fn.min,VU.min),fn.expandByPoint(qe),qe.addVectors(fn.max,VU.max),fn.expandByPoint(qe)):(fn.expandByPoint(VU.min),fn.expandByPoint(VU.max))}fn.getCenter(i);let U=0;for(let s=0,a=t.count;s<a;s++)qe.fromBufferAttribute(t,s),U=Math.max(U,i.distanceToSquared(qe));if(e)for(let s=0,a=e.length;s<a;s++){let r=e[s],c=this.morphTargetsRelative;for(let o=0,l=r.count;o<l;o++)qe.fromBufferAttribute(r,o),c&&(rU.fromBufferAttribute(t,o),qe.add(rU)),U=Math.max(U,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(U),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,U=e.position.array,s=e.normal.array,a=e.uv.array,r=U.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*r),4));let c=this.getAttribute("tangent").array,o=[],l=[];for(let x=0;x<r;x++)o[x]=new z,l[x]=new z;let u=new z,h=new z,p=new z,g=new Kt,v=new Kt,d=new Kt,f=new z,y=new z;function m(x,T,L){u.fromArray(U,x*3),h.fromArray(U,T*3),p.fromArray(U,L*3),g.fromArray(a,x*2),v.fromArray(a,T*2),d.fromArray(a,L*2),h.sub(u),p.sub(u),v.sub(g),d.sub(g);let N=1/(v.x*d.y-d.x*v.y);isFinite(N)&&(f.copy(h).multiplyScalar(d.y).addScaledVector(p,-v.y).multiplyScalar(N),y.copy(p).multiplyScalar(v.x).addScaledVector(h,-d.x).multiplyScalar(N),o[x].add(f),o[T].add(f),o[L].add(f),l[x].add(y),l[T].add(y),l[L].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let x=0,T=M.length;x<T;++x){let L=M[x],N=L.start,R=L.count;for(let A=N,q=N+R;A<q;A+=3)m(i[A+0],i[A+1],i[A+2])}let w=new z,$=new z,_=new z,b=new z;function E(x){_.fromArray(s,x*3),b.copy(_);let T=o[x];w.copy(T),w.sub(_.multiplyScalar(_.dot(T))).normalize(),$.crossVectors(b,T);let N=$.dot(l[x])<0?-1:1;c[x*4]=w.x,c[x*4+1]=w.y,c[x*4+2]=w.z,c[x*4+3]=N}for(let x=0,T=M.length;x<T;++x){let L=M[x],N=L.start,R=L.count;for(let A=N,q=N+R;A<q;A+=3)E(i[A+0]),E(i[A+1]),E(i[A+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let U=new z,s=new z,a=new z,r=new z,c=new z,o=new z,l=new z,u=new z;if(t)for(let h=0,p=t.count;h<p;h+=3){let g=t.getX(h+0),v=t.getX(h+1),d=t.getX(h+2);U.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),l.subVectors(a,s),u.subVectors(U,s),l.cross(u),r.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),o.fromBufferAttribute(i,d),r.add(l),c.add(l),o.add(l),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(d,o.x,o.y,o.z)}else for(let h=0,p=e.count;h<p;h+=3)U.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),l.subVectors(a,s),u.subVectors(U,s),l.cross(u),i.setXYZ(h+0,l.x,l.y,l.z),i.setXYZ(h+1,l.x,l.y,l.z),i.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(r,c){let o=r.array,l=r.itemSize,u=r.normalized,h=new o.constructor(c.length*l),p=0,g=0;for(let v=0,d=c.length;v<d;v++){r.isInterleavedBufferAttribute?p=c[v]*r.data.stride+r.offset:p=c[v]*l;for(let f=0;f<l;f++)h[g++]=o[p++]}return new ge(h,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,U=this.attributes;for(let r in U){let c=U[r],o=t(c,i);e.setAttribute(r,o)}let s=this.morphAttributes;for(let r in s){let c=[],o=s[r];for(let l=0,u=o.length;l<u;l++){let h=o[l],p=t(h,i);c.push(p)}e.morphAttributes[r]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let r=0,c=a.length;r<c;r++){let o=a[r];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(t[o]=c[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let o=i[c];t.data.attributes[c]=o.toJSON(t.data)}let U={},s=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],l=[];for(let u=0,h=o.length;u<h;u++){let p=o[u];l.push(p.toJSON(t.data))}l.length>0&&(U[c]=l,s=!0)}s&&(t.data.morphAttributes=U,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let U=t.attributes;for(let o in U){let l=U[o];this.setAttribute(o,l.clone(e))}let s=t.morphAttributes;for(let o in s){let l=[],u=s[o];for(let h=0,p=u.length;h<p;h++)l.push(u[h].clone(e));this.morphAttributes[o]=l}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}let r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=new xe,Fi=new Xa,Ds=new QU,Vl=new z,aU=new z,oU=new z,cU=new z,Na=new z,Ps=new z,Vs=new Kt,zs=new Kt,Zs=new Kt,zl=new z,Zl=new z,Kl=new z,Ks=new z,Js=new z,wt=class extends Nn{constructor(t=new fe,e=new ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let U=e[i[0]];if(U!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=U.length;s<a;s++){let r=U[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){let i=this.geometry,U=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(U,t);let r=this.morphTargetInfluences;if(s&&r){Ps.set(0,0,0);for(let c=0,o=s.length;c<o;c++){let l=r[c],u=s[c];l!==0&&(Na.fromBufferAttribute(u,t),a?Ps.addScaledVector(Na,l):Ps.addScaledVector(Na.sub(e),l))}e.add(Ps)}return e}raycast(t,e){let i=this.geometry,U=this.material,s=this.matrixWorld;U!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ds.copy(i.boundingSphere),Ds.applyMatrix4(s),Fi.copy(t.ray).recast(t.near),!(Ds.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Ds,Vl)===null||Fi.origin.distanceToSquared(Vl)>(t.far-t.near)**2))&&(Pl.copy(s).invert(),Fi.copy(t.ray).applyMatrix4(Pl),!(i.boundingBox!==null&&Fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,i){let U,s=this.geometry,a=this.material,r=s.index,c=s.attributes.position,o=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,h=s.groups,p=s.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let d=h[g],f=a[d.materialIndex],y=Math.max(d.start,p.start),m=Math.min(r.count,Math.min(d.start+d.count,p.start+p.count));for(let M=y,w=m;M<w;M+=3){let $=r.getX(M),_=r.getX(M+1),b=r.getX(M+2);U=Bs(this,f,t,i,o,l,u,$,_,b),U&&(U.faceIndex=Math.floor(M/3),U.face.materialIndex=d.materialIndex,e.push(U))}}else{let g=Math.max(0,p.start),v=Math.min(r.count,p.start+p.count);for(let d=g,f=v;d<f;d+=3){let y=r.getX(d),m=r.getX(d+1),M=r.getX(d+2);U=Bs(this,a,t,i,o,l,u,y,m,M),U&&(U.faceIndex=Math.floor(d/3),e.push(U))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let d=h[g],f=a[d.materialIndex],y=Math.max(d.start,p.start),m=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let M=y,w=m;M<w;M+=3){let $=M,_=M+1,b=M+2;U=Bs(this,f,t,i,o,l,u,$,_,b),U&&(U.faceIndex=Math.floor(M/3),U.face.materialIndex=d.materialIndex,e.push(U))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let d=g,f=v;d<f;d+=3){let y=d,m=d+1,M=d+2;U=Bs(this,a,t,i,o,l,u,y,m,M),U&&(U.faceIndex=Math.floor(d/3),e.push(U))}}}};WU=class n extends fe{constructor(t=1,e=1,i=1,U=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:U,heightSegments:s,depthSegments:a};let r=this;U=Math.floor(U),s=Math.floor(s),a=Math.floor(a);let c=[],o=[],l=[],u=[],h=0,p=0;g("z","y","x",-1,-1,i,e,t,a,s,0),g("z","y","x",1,-1,i,e,-t,a,s,1),g("x","z","y",1,1,t,i,e,U,a,2),g("x","z","y",1,-1,t,i,-e,U,a,3),g("x","y","z",1,-1,t,e,i,U,s,4),g("x","y","z",-1,-1,t,e,-i,U,s,5),this.setIndex(c),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(u,2));function g(v,d,f,y,m,M,w,$,_,b,E){let x=M/_,T=w/b,L=M/2,N=w/2,R=$/2,A=_+1,q=b+1,O=0,C=0,H=new z;for(let k=0;k<q;k++){let D=k*T-N;for(let Z=0;Z<A;Z++){let V=Z*x-L;H[v]=V*y,H[d]=D*m,H[f]=R,o.push(H.x,H.y,H.z),H[v]=0,H[d]=0,H[f]=$>0?1:-1,l.push(H.x,H.y,H.z),u.push(Z/_),u.push(1-k/b),O+=1}}for(let k=0;k<b;k++)for(let D=0;D<_;D++){let Z=h+D+A*k,V=h+D+A*(k+1),Q=h+(D+1)+A*(k+1),Ut=h+(D+1)+A*k;c.push(Z,V,Ut),c.push(V,Q,Ut),C+=6}r.addGroup(p,C,E),p+=C,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};H0={clone:RU,merge:Xe},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends $U{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=RU(t.uniforms),this.uniformsGroups=G0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let U in this.uniforms){let a=this.uniforms[U].value;a&&a.isTexture?e.uniforms[U]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[U]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[U]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[U]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[U]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[U]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[U]={type:"m4",value:a.toArray()}:e.uniforms[U]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let U in this.extensions)this.extensions[U]===!0&&(i[U]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},TU=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},tn=class extends TU{constructor(t=50,e=1,i=.1,U=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=U,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,U,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=U,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ga*.5*this.fov)/this.zoom,i=2*e,U=this.aspect*i,s=-.5*U,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;s+=a.offsetX*U/c,e-=a.offsetY*i/o,U*=a.width/c,i*=a.height/o}let r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+U,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},lU=-90,uU=1,ja=class extends Nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let U=new tn(lU,uU,t,e);U.layers=this.layers,this.add(U);let s=new tn(lU,uU,t,e);s.layers=this.layers,this.add(s);let a=new tn(lU,uU,t,e);a.layers=this.layers,this.add(a);let r=new tn(lU,uU,t,e);r.layers=this.layers,this.add(r);let c=new tn(lU,uU,t,e);c.layers=this.layers,this.add(c);let o=new tn(lU,uU,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,U,s,a,r,c]=e;for(let o of e)this.remove(o);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),U.up.set(0,1,0),U.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),U.up.set(0,-1,0),U.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:U}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,r,c,o,l]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,U),t.render(e,s),t.setRenderTarget(i,1,U),t.render(e,a),t.setRenderTarget(i,2,U),t.render(e,r),t.setRenderTarget(i,3,U),t.render(e,c),t.setRenderTarget(i,4,U),t.render(e,o),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,U),t.render(e,l),t.setRenderTarget(u,h,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},hr=class extends an{constructor(t,e,i,U,s,a,r,c,o,l){t=t!==void 0?t:[],e=e!==void 0?e:MU,super(t,e,i,U,s,a,r,c,o,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},to=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},U=[i,i,i,i,i,i];e.encoding!==void 0&&(zU("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===qi?He:Un),this.texture=new hr(U,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},U=new WU(5,5,5),s=new $t({name:"CubemapFromEquirect",uniforms:RU(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:rn});s.uniforms.tEquirect.value=e;let a=new wt(U,s),r=e.minFilter;return e.minFilter===Ci&&(e.minFilter=nn),new ja(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,U){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,U);t.setRenderTarget(s)}},La=new z,V0=new z,z0=new zt,Ui=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,U){return this.normal.set(t,e,i),this.constant=U,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let U=La.subVectors(i,e).cross(V0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(U,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(La),U=this.normal.dot(i);if(U===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/U;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||z0.getNormalMatrix(t),U=this.coplanarPoint(La).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-U.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new QU,Ys=new z,fr=class{constructor(t=new Ui,e=new Ui,i=new Ui,U=new Ui,s=new Ui,a=new Ui){this.planes=[t,e,i,U,s,a]}set(t,e,i,U,s,a){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(U),r[4].copy(s),r[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si){let i=this.planes,U=t.elements,s=U[0],a=U[1],r=U[2],c=U[3],o=U[4],l=U[5],u=U[6],h=U[7],p=U[8],g=U[9],v=U[10],d=U[11],f=U[12],y=U[13],m=U[14],M=U[15];if(i[0].setComponents(c-s,h-o,d-p,M-f).normalize(),i[1].setComponents(c+s,h+o,d+p,M+f).normalize(),i[2].setComponents(c+a,h+l,d+g,M+y).normalize(),i[3].setComponents(c-a,h-l,d-g,M-y).normalize(),i[4].setComponents(c-r,h-u,d-v,M-m).normalize(),e===si)i[5].setComponents(c+r,h+u,d+v,M+m).normalize();else if(e===sr)i[5].setComponents(r,u,v,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,i=t.center,U=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<U)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let U=e[i];if(Ys.x=U.normal.x>0?t.max.x:t.min.x,Ys.y=U.normal.y>0?t.max.y:t.min.y,Ys.z=U.normal.z>0?t.max.z:t.min.z,U.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Je=class n extends fe{constructor(t=1,e=1,i=1,U=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:U};let s=t/2,a=e/2,r=Math.floor(i),c=Math.floor(U),o=r+1,l=c+1,u=t/r,h=e/c,p=[],g=[],v=[],d=[];for(let f=0;f<l;f++){let y=f*h-a;for(let m=0;m<o;m++){let M=m*u-s;g.push(M,-y,0),v.push(0,0,1),d.push(m/r),d.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<r;y++){let m=y+o*f,M=y+o*(f+1),w=y+1+o*(f+1),$=y+1+o*f;p.push(m,M,$),p.push(M,w,$)}this.setIndex(p),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},K0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,W0=`#ifdef USE_ALPHATEST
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
#endif`,tm=`#ifdef USE_BATCHING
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
#endif`,em=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",wm=`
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
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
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
#endif`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ym=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGDEPTHBUF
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
#endif`,t1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$1=`#ifdef DITHERING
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
#endif`,S1=`#ifdef USE_ROUGHNESSMAP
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
#endif`,b1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I1=`float getShadowMask() {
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
#endif`,L1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q1=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,B1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`#include <common>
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
}`,tg=`#define DISTANCE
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
}`,eg=`varying vec3 vWorldDirection;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,Eg=`uniform vec3 color;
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
}`,wg=`uniform float rotation;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:K0,alphahash_pars_fragment:J0,alphamap_fragment:B0,alphamap_pars_fragment:Y0,alphatest_fragment:Q0,alphatest_pars_fragment:W0,aomap_fragment:X0,aomap_pars_fragment:j0,batching_pars_vertex:tm,batching_vertex:em,begin_vertex:nm,beginnormal_vertex:im,bsdfs:Um,iridescence_fragment:sm,bumpmap_pars_fragment:rm,clipping_planes_fragment:am,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:cm,clipping_planes_vertex:lm,color_fragment:um,color_pars_fragment:hm,color_pars_vertex:fm,color_vertex:dm,common:pm,cube_uv_reflection_fragment:mm,defaultnormal_vertex:gm,displacementmap_pars_vertex:vm,displacementmap_vertex:ym,emissivemap_fragment:Mm,emissivemap_pars_fragment:xm,colorspace_fragment:Em,colorspace_pars_fragment:wm,envmap_fragment:$m,envmap_common_pars_fragment:_m,envmap_pars_fragment:Sm,envmap_pars_vertex:Rm,envmap_physical_pars_fragment:Gm,envmap_vertex:Tm,fog_vertex:bm,fog_pars_vertex:Im,fog_fragment:Fm,fog_pars_fragment:Am,gradientmap_pars_fragment:km,lightmap_fragment:Nm,lightmap_pars_fragment:Lm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:qm,lights_pars_begin:Cm,lights_toon_fragment:Hm,lights_toon_pars_fragment:Dm,lights_phong_fragment:Pm,lights_phong_pars_fragment:Vm,lights_physical_fragment:zm,lights_physical_pars_fragment:Zm,lights_fragment_begin:Km,lights_fragment_maps:Jm,lights_fragment_end:Bm,logdepthbuf_fragment:Ym,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:Wm,logdepthbuf_vertex:Xm,map_fragment:jm,map_pars_fragment:t1,map_particle_fragment:e1,map_particle_pars_fragment:n1,metalnessmap_fragment:i1,metalnessmap_pars_fragment:U1,morphcolor_vertex:s1,morphnormal_vertex:r1,morphtarget_pars_vertex:a1,morphtarget_vertex:o1,normal_fragment_begin:c1,normal_fragment_maps:l1,normal_pars_fragment:u1,normal_pars_vertex:h1,normal_vertex:f1,normalmap_pars_fragment:d1,clearcoat_normal_fragment_begin:p1,clearcoat_normal_fragment_maps:m1,clearcoat_pars_fragment:g1,iridescence_pars_fragment:v1,opaque_fragment:y1,packing:M1,premultiplied_alpha_fragment:x1,project_vertex:E1,dithering_fragment:w1,dithering_pars_fragment:$1,roughnessmap_fragment:_1,roughnessmap_pars_fragment:S1,shadowmap_pars_fragment:R1,shadowmap_pars_vertex:T1,shadowmap_vertex:b1,shadowmask_pars_fragment:I1,skinbase_vertex:F1,skinning_pars_vertex:A1,skinning_vertex:k1,skinnormal_vertex:N1,specularmap_fragment:L1,specularmap_pars_fragment:O1,tonemapping_fragment:q1,tonemapping_pars_fragment:C1,transmission_fragment:G1,transmission_pars_fragment:H1,uv_pars_fragment:D1,uv_pars_vertex:P1,uv_vertex:V1,worldpos_vertex:z1,background_vert:Z1,background_frag:K1,backgroundCube_vert:J1,backgroundCube_frag:B1,cube_vert:Y1,cube_frag:Q1,depth_vert:W1,depth_frag:X1,distanceRGBA_vert:j1,distanceRGBA_frag:tg,equirect_vert:eg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:Ug,meshbasic_vert:sg,meshbasic_frag:rg,meshlambert_vert:ag,meshlambert_frag:og,meshmatcap_vert:cg,meshmatcap_frag:lg,meshnormal_vert:ug,meshnormal_frag:hg,meshphong_vert:fg,meshphong_frag:dg,meshphysical_vert:pg,meshphysical_frag:mg,meshtoon_vert:gg,meshtoon_frag:vg,points_vert:yg,points_frag:Mg,shadow_vert:xg,shadow_frag:Eg,sprite_vert:wg,sprite_frag:$g},ft={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Dn={basic:{uniforms:Xe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Xe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ne(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Xe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Xe([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Xe([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new ne(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Xe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Xe([ft.points,ft.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Xe([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Xe([ft.common,ft.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Xe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Xe([ft.sprite,ft.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Xe([ft.common,ft.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Xe([ft.lights,ft.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Dn.physical={uniforms:Xe([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};Qs={r:0,b:0,g:0};eo=class extends TU{constructor(t=-1,e=1,i=1,U=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=U,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,U,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=U,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,U=(this.top+this.bottom)/2,s=i-t,a=i+t,r=U+e,c=U-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=o*this.view.offsetX,a=s+o*this.view.width,r-=l*this.view.offsetY,c=r-l*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dU=4,Jl=[.125,.215,.35,.446,.526,.582],Ni=20,Oa=new eo,Bl=new ne,qa=null,Ca=0,Ga=0,ki=(1+Math.sqrt(5))/2,hU=1/ki,Yl=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,ki,hU),new z(0,ki,-hU),new z(hU,0,ki),new z(-hU,0,ki),new z(ki,hU,0),new z(-ki,hU,0)],dr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,U=100){qa=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,U,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qa,Ca,Ga),t.scissorTest=!1,Ws(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===MU||t.mapping===xU?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qa=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:YU,format:Fn,colorSpace:An,depthBuffer:!1},U=Ql(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ql(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fg(s)),this._blurMaterial=Ag(s,t,e)}return U}_compileMaterial(t){let e=new wt(this._lodPlanes[0],t);this._renderer.compile(e,Oa)}_sceneToCubeUV(t,e,i,U){let r=new tn(90,1,e,i),c=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,h=l.toneMapping;l.getClearColor(Bl),l.toneMapping=gi,l.autoClear=!1;let p=new ur({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new wt(new WU,p),v=!1,d=t.background;d?d.isColor&&(p.color.copy(d),t.background=null,v=!0):(p.color.copy(Bl),v=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(r.up.set(0,c[f],0),r.lookAt(o[f],0,0)):y===1?(r.up.set(0,0,c[f]),r.lookAt(0,o[f],0)):(r.up.set(0,c[f],0),r.lookAt(0,0,o[f]));let m=this._cubeSize;Ws(U,y*m,f>2?m:0,m,m),l.setRenderTarget(U),v&&l.render(g,r),l.render(t,r)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=h,l.autoClear=u,t.background=d}_textureToCubeUV(t,e){let i=this._renderer,U=t.mapping===MU||t.mapping===xU;U?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wl());let s=U?this._cubemapMaterial:this._equirectMaterial,a=new wt(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=t;let c=this._cubeSize;Ws(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Oa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let U=1;U<this._lodPlanes.length;U++){let s=Math.sqrt(this._sigmas[U]*this._sigmas[U]-this._sigmas[U-1]*this._sigmas[U-1]),a=Yl[(U-1)%Yl.length];this._blur(t,U-1,U,s,a)}e.autoClear=i}_blur(t,e,i,U,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,U,"latitudinal",s),this._halfBlur(a,t,i,i,U,"longitudinal",s)}_halfBlur(t,e,i,U,s,a,r){let c=this._renderer,o=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new wt(this._lodPlanes[U],o),h=o.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ni-1),v=s/g,d=isFinite(s)?1+Math.floor(l*v):Ni;d>Ni&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Ni}`);let f=[],y=0;for(let _=0;_<Ni;++_){let b=_/v,E=Math.exp(-b*b/2);f.push(E),_===0?y+=E:_<d&&(y+=2*E)}for(let _=0;_<f.length;_++)f[_]=f[_]/y;h.envMap.value=t.texture,h.samples.value=d,h.weights.value=f,h.latitudinal.value=a==="latitudinal",r&&(h.poleAxis.value=r);let{_lodMax:m}=this;h.dTheta.value=g,h.mipInt.value=m-i;let M=this._sizeLods[U],w=3*M*(U>m-dU?U-m+dU:0),$=4*(this._cubeSize-M);Ws(e,w,$,3*M,2*M),c.setRenderTarget(e),c.render(u,Oa)}};pr=class extends an{constructor(t,e,i,U,s,a,r,c,o,l){if(l=l!==void 0?l:Oi,l!==Oi&&l!==EU)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===Oi&&(i=pi),i===void 0&&l===EU&&(i=Li),super(null,U,s,a,r,c,l,i,o),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:je,this.minFilter=c!==void 0?c:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Iu=new an,Fu=new pr(1,1);Fu.compareFunction=_u;Au=new cr,ku=new Wa,Nu=new hr,jl=[],tu=[],eu=new Float32Array(16),nu=new Float32Array(9),iu=new Float32Array(4);no=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=av(e.type)}},io=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rv(e.type)}},Uo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let U=this.seq;for(let s=0,a=U.length;s!==a;++s){let r=U[s];r.setValue(t,e[r.id],i)}}},Ha=/(\w+)(\])?(\[|\.)?/g;vU=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let U=0;U<i;++U){let s=t.getActiveUniform(e,U),a=t.getUniformLocation(e,s.name);Tv(s,a,this)}}setValue(t,e,i,U){let s=this.map[e];s!==void 0&&s.setValue(t,i,U)}setOptional(t,e,i){let U=e[i];U!==void 0&&this.setValue(t,i,U)}static upload(t,e,i,U){for(let s=0,a=e.length;s!==a;++s){let r=e[s],c=i[r.id];c.needsUpdate!==!1&&r.setValue(t,c.value,U)}}static seqWithValue(t,e){let i=[];for(let U=0,s=t.length;U!==s;++U){let a=t[U];a.id in e&&i.push(a)}return i}};bv=37297,Iv=0;Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;Hv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);Pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Qv=0,ro=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,U=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(U)===!1&&(a.add(U),U.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ao(t),e.set(t,i)),i}},ao=class{constructor(t){this.id=Qv++,this.code=t,this.usedTimes=0}};iy=0;oo=class extends $U{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},co=class extends $U{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ay=`void main() {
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
}`;lo=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ce=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fy={type:"move"},ZU=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let U=null,s=null,a=null,r=this._targetRay,c=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){a=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,i),f=this._getHandJoint(o,v);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let l=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],h=l.position.distanceTo(u.position),p=.02,g=.005;o.inputState.pinching&&h>p+g?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&h<=p-g&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(U=e.getPose(t.targetRaySpace,i),U===null&&s!==null&&(U=s),U!==null&&(r.matrix.fromArray(U.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,U.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(U.linearVelocity)):r.hasLinearVelocity=!1,U.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(U.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(fy)))}return r!==null&&(r.visible=U!==null),c!==null&&(c.visible=s!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},uo=class extends Mi{constructor(t,e){super();let i=this,U=null,s=1,a=null,r="local-floor",c=1,o=null,l=null,u=null,h=null,p=null,g=null,v=e.getContextAttributes(),d=null,f=null,y=[],m=[],M=new Kt,w=null,$=new tn;$.layers.enable(1),$.viewport=new Zt;let _=new tn;_.layers.enable(2),_.viewport=new Zt;let b=[$,_],E=new lo;E.layers.enable(1),E.layers.enable(2);let x=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Q=y[V];return Q===void 0&&(Q=new ZU,y[V]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(V){let Q=y[V];return Q===void 0&&(Q=new ZU,y[V]=Q),Q.getGripSpace()},this.getHand=function(V){let Q=y[V];return Q===void 0&&(Q=new ZU,y[V]=Q),Q.getHandSpace()};function L(V){let Q=m.indexOf(V.inputSource);if(Q===-1)return;let Ut=y[Q];Ut!==void 0&&(Ut.update(V.inputSource,V.frame,o||a),Ut.dispatchEvent({type:V.type,data:V.inputSource}))}function N(){U.removeEventListener("select",L),U.removeEventListener("selectstart",L),U.removeEventListener("selectend",L),U.removeEventListener("squeeze",L),U.removeEventListener("squeezestart",L),U.removeEventListener("squeezeend",L),U.removeEventListener("end",N),U.removeEventListener("inputsourceschange",R);for(let V=0;V<y.length;V++){let Q=m[V];Q!==null&&(m[V]=null,y[V].disconnect(Q))}x=null,T=null,t.setRenderTarget(d),p=null,h=null,u=null,U=null,f=null,Z.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(V){o=V},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return U},this.setSession=async function(V){if(U=V,U!==null){if(d=t.getRenderTarget(),U.addEventListener("select",L),U.addEventListener("selectstart",L),U.addEventListener("selectend",L),U.addEventListener("squeeze",L),U.addEventListener("squeezestart",L),U.addEventListener("squeezeend",L),U.addEventListener("end",N),U.addEventListener("inputsourceschange",R),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(M),U.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let Q={antialias:U.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(U,e,Q),U.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new kn(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let Q=null,Ut=null,ut=null;v.depth&&(ut=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=v.stencil?EU:Oi,Ut=v.stencil?Li:pi);let Y={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};u=new XRWebGLBinding(U,e),h=u.createProjectionLayer(Y),U.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),f=new kn(h.textureWidth,h.textureHeight,{format:Fn,type:vi,depthTexture:new pr(h.textureWidth,h.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});let et=t.properties.get(f);et.__ignoreDepthValues=h.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await U.requestReferenceSpace(r),Z.setContext(U),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(U!==null)return U.environmentBlendMode};function R(V){for(let Q=0;Q<V.removed.length;Q++){let Ut=V.removed[Q],ut=m.indexOf(Ut);ut>=0&&(m[ut]=null,y[ut].disconnect(Ut))}for(let Q=0;Q<V.added.length;Q++){let Ut=V.added[Q],ut=m.indexOf(Ut);if(ut===-1){for(let et=0;et<y.length;et++)if(et>=m.length){m.push(Ut),ut=et;break}else if(m[et]===null){m[et]=Ut,ut=et;break}if(ut===-1)break}let Y=y[ut];Y&&Y.connect(Ut)}}let A=new z,q=new z;function O(V,Q,Ut){A.setFromMatrixPosition(Q.matrixWorld),q.setFromMatrixPosition(Ut.matrixWorld);let ut=A.distanceTo(q),Y=Q.projectionMatrix.elements,et=Ut.projectionMatrix.elements,at=Y[14]/(Y[10]-1),B=Y[14]/(Y[10]+1),tt=(Y[9]+1)/Y[5],G=(Y[9]-1)/Y[5],dt=(Y[8]-1)/Y[0],pt=(et[8]+1)/et[0],mt=at*dt,yt=at*pt,Yt=ut/(-dt+pt),st=Yt*-dt;Q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(st),V.translateZ(Yt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let I=at+Yt,S=B+Yt,K=mt-st,nt=yt+(ut-st),it=tt*B/S*I,rt=G*B/S*I;V.projectionMatrix.makePerspective(K,nt,it,rt,I,S),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function C(V,Q){Q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(U===null)return;E.near=_.near=$.near=V.near,E.far=_.far=$.far=V.far,(x!==E.near||T!==E.far)&&(U.updateRenderState({depthNear:E.near,depthFar:E.far}),x=E.near,T=E.far);let Q=V.parent,Ut=E.cameras;C(E,Q);for(let ut=0;ut<Ut.length;ut++)C(Ut[ut],Q);Ut.length===2?O(E,$,_):E.projectionMatrix.copy($.projectionMatrix),H(V,E,Q)};function H(V,Q,Ut){Ut===null?V.matrix.copy(Q.matrixWorld):(V.matrix.copy(Ut.matrixWorld),V.matrix.invert(),V.matrix.multiply(Q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ba*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(V){c=V,h!==null&&(h.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)};let k=null;function D(V,Q){if(l=Q.getViewerPose(o||a),g=Q,l!==null){let Ut=l.views;p!==null&&(t.setRenderTargetFramebuffer(f,p.framebuffer),t.setRenderTarget(f));let ut=!1;Ut.length!==E.cameras.length&&(E.cameras.length=0,ut=!0);for(let Y=0;Y<Ut.length;Y++){let et=Ut[Y],at=null;if(p!==null)at=p.getViewport(et);else{let tt=u.getViewSubImage(h,et);at=tt.viewport,Y===0&&(t.setRenderTargetTextures(f,tt.colorTexture,h.ignoreDepthValues?void 0:tt.depthStencilTexture),t.setRenderTarget(f))}let B=b[Y];B===void 0&&(B=new tn,B.layers.enable(Y),B.viewport=new Zt,b[Y]=B),B.matrix.fromArray(et.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(et.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(at.x,at.y,at.width,at.height),Y===0&&(E.matrix.copy(B.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ut===!0&&E.cameras.push(B)}}for(let Ut=0;Ut<y.length;Ut++){let ut=m[Ut],Y=y[Ut];ut!==null&&Y!==void 0&&Y.update(ut,Q,o||a)}k&&k(V,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Z=new bu;Z.setAnimationLoop(D),this.setAnimationLoop=function(V){k=V},this.dispose=function(){}}};XU=class{constructor(t={}){let{canvas:e=$0(),context:i=null,depth:U=!0,stencil:s=!0,alpha:a=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let h;i!==null?h=i.getContextAttributes().alpha:h=a;let p=new Uint32Array(4),g=new Int32Array(4),v=null,d=null,f=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=He,this._useLegacyLights=!1,this.toneMapping=gi,this.toneMappingExposure=1;let m=this,M=!1,w=0,$=0,_=null,b=-1,E=null,x=new Zt,T=new Zt,L=null,N=new ne(0),R=0,A=e.width,q=e.height,O=1,C=null,H=null,k=new Zt(0,0,A,q),D=new Zt(0,0,A,q),Z=!1,V=new fr,Q=!1,Ut=!1,ut=null,Y=new xe,et=new Kt,at=new z,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function tt(){return _===null?O:1}let G=i;function dt(F,J){for(let X=0;X<F.length;X++){let j=F[X],W=e.getContext(j,J);if(W!==null)return W}return null}try{let F={alpha:!0,depth:U,stencil:s,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",P,!1),e.addEventListener("webglcontextcreationerror",gt,!1),G===null){let J=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&J.shift(),G=dt(J,F),G===null)throw dt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let pt,mt,yt,Yt,st,I,S,K,nt,it,rt,Mt,lt,Et,It,Ht,ct,se,Bt,Lt,bt,_t,Ct,ie;function Ee(){pt=new Ng(G),mt=new Tg(G,pt,t),pt.init(mt),_t=new hy(G,pt,mt),yt=new ly(G,pt,mt),Yt=new qg(G),st=new Xv,I=new uy(G,pt,yt,st,mt,_t,Yt),S=new Ig(m),K=new kg(m),nt=new Z0(G,mt),Ct=new Sg(G,pt,nt,mt),it=new Lg(G,nt,Yt,Ct),rt=new Dg(G,it,nt,Yt),Bt=new Hg(G,mt,I),Ht=new bg(st),Mt=new Wv(m,S,K,pt,mt,Ct,Ht),lt=new py(m,st),Et=new ty,It=new ry(pt,mt),se=new _g(m,S,K,yt,rt,h,c),ct=new cy(m,rt,mt),ie=new my(G,Yt,mt,yt),Lt=new Rg(G,pt,Yt,mt),bt=new Og(G,pt,Yt,mt),Yt.programs=Mt.programs,m.capabilities=mt,m.extensions=pt,m.properties=st,m.renderLists=Et,m.shadowMap=ct,m.state=yt,m.info=Yt}Ee();let Pt=new uo(m,G);this.xr=Pt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let F=pt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=pt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(F){F!==void 0&&(O=F,this.setSize(A,q,!1))},this.getSize=function(F){return F.set(A,q)},this.setSize=function(F,J,X=!0){if(Pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=F,q=J,e.width=Math.floor(F*O),e.height=Math.floor(J*O),X===!0&&(e.style.width=F+"px",e.style.height=J+"px"),this.setViewport(0,0,F,J)},this.getDrawingBufferSize=function(F){return F.set(A*O,q*O).floor()},this.setDrawingBufferSize=function(F,J,X){A=F,q=J,O=X,e.width=Math.floor(F*X),e.height=Math.floor(J*X),this.setViewport(0,0,F,J)},this.getCurrentViewport=function(F){return F.copy(x)},this.getViewport=function(F){return F.copy(k)},this.setViewport=function(F,J,X,j){F.isVector4?k.set(F.x,F.y,F.z,F.w):k.set(F,J,X,j),yt.viewport(x.copy(k).multiplyScalar(O).floor())},this.getScissor=function(F){return F.copy(D)},this.setScissor=function(F,J,X,j){F.isVector4?D.set(F.x,F.y,F.z,F.w):D.set(F,J,X,j),yt.scissor(T.copy(D).multiplyScalar(O).floor())},this.getScissorTest=function(){return Z},this.setScissorTest=function(F){yt.setScissorTest(Z=F)},this.setOpaqueSort=function(F){C=F},this.setTransparentSort=function(F){H=F},this.getClearColor=function(F){return F.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor.apply(se,arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha.apply(se,arguments)},this.clear=function(F=!0,J=!0,X=!0){let j=0;if(F){let W=!1;if(_!==null){let xt=_.texture.format;W=xt===Eu||xt===xu||xt===Mu}if(W){let xt=_.texture.type,St=xt===vi||xt===pi||xt===Ro||xt===Li||xt===vu||xt===yu,At=se.getClearColor(),Nt=se.getClearAlpha(),Dt=At.r,Ot=At.g,qt=At.b;St?(p[0]=Dt,p[1]=Ot,p[2]=qt,p[3]=Nt,G.clearBufferuiv(G.COLOR,0,p)):(g[0]=Dt,g[1]=Ot,g[2]=qt,g[3]=Nt,G.clearBufferiv(G.COLOR,0,g))}else j|=G.COLOR_BUFFER_BIT}J&&(j|=G.DEPTH_BUFFER_BIT),X&&(j|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",P,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Et.dispose(),It.dispose(),st.dispose(),S.dispose(),K.dispose(),rt.dispose(),Ct.dispose(),ie.dispose(),Mt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",Be),Pt.removeEventListener("sessionend",le),ut&&(ut.dispose(),ut=null),Ye.stop()};function ht(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function P(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let F=Yt.autoReset,J=ct.enabled,X=ct.autoUpdate,j=ct.needsUpdate,W=ct.type;Ee(),Yt.autoReset=F,ct.enabled=J,ct.autoUpdate=X,ct.needsUpdate=j,ct.type=W}function gt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function vt(F){let J=F.target;J.removeEventListener("dispose",vt),kt(J)}function kt(F){Ft(F),st.remove(F)}function Ft(F){let J=st.get(F).programs;J!==void 0&&(J.forEach(function(X){Mt.releaseProgram(X)}),F.isShaderMaterial&&Mt.releaseShaderCache(F))}this.renderBufferDirect=function(F,J,X,j,W,xt){J===null&&(J=B);let St=W.isMesh&&W.matrixWorld.determinant()<0,At=Cd(F,J,X,j,W);yt.setMaterial(j,St);let Nt=X.index,Dt=1;if(j.wireframe===!0){if(Nt=it.getWireframeAttribute(X),Nt===void 0)return;Dt=2}let Ot=X.drawRange,qt=X.attributes.position,$e=Ot.start*Dt,on=(Ot.start+Ot.count)*Dt;xt!==null&&($e=Math.max($e,xt.start*Dt),on=Math.min(on,(xt.start+xt.count)*Dt)),Nt!==null?($e=Math.max($e,0),on=Math.min(on,Nt.count)):qt!=null&&($e=Math.max($e,0),on=Math.min(on,qt.count));let Le=on-$e;if(Le<0||Le===1/0)return;Ct.setup(W,j,At,X,Nt);let Bn,Me=Lt;if(Nt!==null&&(Bn=nt.get(Nt),Me=bt,Me.setIndex(Bn)),W.isMesh)j.wireframe===!0?(yt.setLineWidth(j.wireframeLinewidth*tt()),Me.setMode(G.LINES)):Me.setMode(G.TRIANGLES);else if(W.isLine){let Vt=j.linewidth;Vt===void 0&&(Vt=1),yt.setLineWidth(Vt*tt()),W.isLineSegments?Me.setMode(G.LINES):W.isLineLoop?Me.setMode(G.LINE_LOOP):Me.setMode(G.LINE_STRIP)}else W.isPoints?Me.setMode(G.POINTS):W.isSprite&&Me.setMode(G.TRIANGLES);if(W.isBatchedMesh)Me.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)Me.renderInstances($e,Le,W.count);else if(X.isInstancedBufferGeometry){let Vt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Cr=Math.min(X.instanceCount,Vt);Me.renderInstances($e,Le,Cr)}else Me.render($e,Le)};function oe(F,J,X){F.transparent===!0&&F.side===te&&F.forceSinglePass===!1?(F.side=sn,F.needsUpdate=!0,Es(F,J,X),F.side=yi,F.needsUpdate=!0,Es(F,J,X),F.side=te):Es(F,J,X)}this.compile=function(F,J,X=null){X===null&&(X=F),d=It.get(X),d.init(),y.push(d),X.traverseVisible(function(W){W.isLight&&W.layers.test(J.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),F!==X&&F.traverseVisible(function(W){W.isLight&&W.layers.test(J.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights(m._useLegacyLights);let j=new Set;return F.traverse(function(W){let xt=W.material;if(xt)if(Array.isArray(xt))for(let St=0;St<xt.length;St++){let At=xt[St];oe(At,X,W),j.add(At)}else oe(xt,X,W),j.add(xt)}),y.pop(),d=null,j},this.compileAsync=function(F,J,X=null){let j=this.compile(F,J,X);return new Promise(W=>{function xt(){if(j.forEach(function(St){st.get(St).currentProgram.isReady()&&j.delete(St)}),j.size===0){W(F);return}setTimeout(xt,10)}pt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let ce=null;function Ne(F){ce&&ce(F)}function Be(){Ye.stop()}function le(){Ye.start()}let Ye=new bu;Ye.setAnimationLoop(Ne),typeof self!="undefined"&&Ye.setContext(self),this.setAnimationLoop=function(F){ce=F,Pt.setAnimationLoop(F),F===null?Ye.stop():Ye.start()},Pt.addEventListener("sessionstart",Be),Pt.addEventListener("sessionend",le),this.render=function(F,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(J),J=Pt.getCamera()),F.isScene===!0&&F.onBeforeRender(m,F,J,_),d=It.get(F,y.length),d.init(),y.push(d),Y.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V.setFromProjectionMatrix(Y),Ut=this.localClippingEnabled,Q=Ht.init(this.clippingPlanes,Ut),v=Et.get(F,f.length),v.init(),f.push(v),Cn(F,J,0,m.sortObjects),v.finish(),m.sortObjects===!0&&v.sort(C,H),this.info.render.frame++,Q===!0&&Ht.beginShadows();let X=d.state.shadowsArray;if(ct.render(X,F,J),Q===!0&&Ht.endShadows(),this.info.autoReset===!0&&this.info.reset(),se.render(v,F),d.setupLights(m._useLegacyLights),J.isArrayCamera){let j=J.cameras;for(let W=0,xt=j.length;W<xt;W++){let St=j[W];Uc(v,F,St,St.viewport)}}else Uc(v,F,J);_!==null&&(I.updateMultisampleRenderTarget(_),I.updateRenderTargetMipmap(_)),F.isScene===!0&&F.onAfterRender(m,F,J),Ct.resetDefaultState(),b=-1,E=null,y.pop(),y.length>0?d=y[y.length-1]:d=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function Cn(F,J,X,j){if(F.visible===!1)return;if(F.layers.test(J.layers)){if(F.isGroup)X=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(J);else if(F.isLight)d.pushLight(F),F.castShadow&&d.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||V.intersectsSprite(F)){j&&at.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Y);let St=rt.update(F),At=F.material;At.visible&&v.push(F,St,At,X,at.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||V.intersectsObject(F))){let St=rt.update(F),At=F.material;if(j&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),at.copy(F.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),at.copy(St.boundingSphere.center)),at.applyMatrix4(F.matrixWorld).applyMatrix4(Y)),Array.isArray(At)){let Nt=St.groups;for(let Dt=0,Ot=Nt.length;Dt<Ot;Dt++){let qt=Nt[Dt],$e=At[qt.materialIndex];$e&&$e.visible&&v.push(F,St,$e,X,at.z,qt)}}else At.visible&&v.push(F,St,At,X,at.z,null)}}let xt=F.children;for(let St=0,At=xt.length;St<At;St++)Cn(xt[St],J,X,j)}function Uc(F,J,X,j){let W=F.opaque,xt=F.transmissive,St=F.transparent;d.setupLightsView(X),Q===!0&&Ht.setGlobalState(m.clippingPlanes,X),xt.length>0&&qd(W,xt,J,X),j&&yt.viewport(x.copy(j)),W.length>0&&xs(W,J,X),xt.length>0&&xs(xt,J,X),St.length>0&&xs(St,J,X),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function qd(F,J,X,j){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;let xt=mt.isWebGL2;ut===null&&(ut=new kn(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")?YU:vi,minFilter:Ci,samples:xt?4:0})),m.getDrawingBufferSize(et),xt?ut.setSize(et.x,et.y):ut.setSize(Ya(et.x),Ya(et.y));let St=m.getRenderTarget();m.setRenderTarget(ut),m.getClearColor(N),R=m.getClearAlpha(),R<1&&m.setClearColor(16777215,.5),m.clear();let At=m.toneMapping;m.toneMapping=gi,xs(F,X,j),I.updateMultisampleRenderTarget(ut),I.updateRenderTargetMipmap(ut);let Nt=!1;for(let Dt=0,Ot=J.length;Dt<Ot;Dt++){let qt=J[Dt],$e=qt.object,on=qt.geometry,Le=qt.material,Bn=qt.group;if(Le.side===te&&$e.layers.test(j.layers)){let Me=Le.side;Le.side=sn,Le.needsUpdate=!0,sc($e,X,j,on,Le,Bn),Le.side=Me,Le.needsUpdate=!0,Nt=!0}}Nt===!0&&(I.updateMultisampleRenderTarget(ut),I.updateRenderTargetMipmap(ut)),m.setRenderTarget(St),m.setClearColor(N,R),m.toneMapping=At}function xs(F,J,X){let j=J.isScene===!0?J.overrideMaterial:null;for(let W=0,xt=F.length;W<xt;W++){let St=F[W],At=St.object,Nt=St.geometry,Dt=j===null?St.material:j,Ot=St.group;At.layers.test(X.layers)&&sc(At,J,X,Nt,Dt,Ot)}}function sc(F,J,X,j,W,xt){F.onBeforeRender(m,J,X,j,W,xt),F.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),W.onBeforeRender(m,J,X,j,F,xt),W.transparent===!0&&W.side===te&&W.forceSinglePass===!1?(W.side=sn,W.needsUpdate=!0,m.renderBufferDirect(X,J,j,W,F,xt),W.side=yi,W.needsUpdate=!0,m.renderBufferDirect(X,J,j,W,F,xt),W.side=te):m.renderBufferDirect(X,J,j,W,F,xt),F.onAfterRender(m,J,X,j,W,xt)}function Es(F,J,X){J.isScene!==!0&&(J=B);let j=st.get(F),W=d.state.lights,xt=d.state.shadowsArray,St=W.state.version,At=Mt.getParameters(F,W.state,xt,J,X),Nt=Mt.getProgramCacheKey(At),Dt=j.programs;j.environment=F.isMeshStandardMaterial?J.environment:null,j.fog=J.fog,j.envMap=(F.isMeshStandardMaterial?K:S).get(F.envMap||j.environment),Dt===void 0&&(F.addEventListener("dispose",vt),Dt=new Map,j.programs=Dt);let Ot=Dt.get(Nt);if(Ot!==void 0){if(j.currentProgram===Ot&&j.lightsStateVersion===St)return ac(F,At),Ot}else At.uniforms=Mt.getUniforms(F),F.onBuild(X,At,m),F.onBeforeCompile(At,m),Ot=Mt.acquireProgram(At,Nt),Dt.set(Nt,Ot),j.uniforms=At.uniforms;let qt=j.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(qt.clippingPlanes=Ht.uniform),ac(F,At),j.needsLights=Hd(F),j.lightsStateVersion=St,j.needsLights&&(qt.ambientLightColor.value=W.state.ambient,qt.lightProbe.value=W.state.probe,qt.directionalLights.value=W.state.directional,qt.directionalLightShadows.value=W.state.directionalShadow,qt.spotLights.value=W.state.spot,qt.spotLightShadows.value=W.state.spotShadow,qt.rectAreaLights.value=W.state.rectArea,qt.ltc_1.value=W.state.rectAreaLTC1,qt.ltc_2.value=W.state.rectAreaLTC2,qt.pointLights.value=W.state.point,qt.pointLightShadows.value=W.state.pointShadow,qt.hemisphereLights.value=W.state.hemi,qt.directionalShadowMap.value=W.state.directionalShadowMap,qt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,qt.spotShadowMap.value=W.state.spotShadowMap,qt.spotLightMatrix.value=W.state.spotLightMatrix,qt.spotLightMap.value=W.state.spotLightMap,qt.pointShadowMap.value=W.state.pointShadowMap,qt.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=Ot,j.uniformsList=null,Ot}function rc(F){if(F.uniformsList===null){let J=F.currentProgram.getUniforms();F.uniformsList=vU.seqWithValue(J.seq,F.uniforms)}return F.uniformsList}function ac(F,J){let X=st.get(F);X.outputColorSpace=J.outputColorSpace,X.batching=J.batching,X.instancing=J.instancing,X.instancingColor=J.instancingColor,X.skinning=J.skinning,X.morphTargets=J.morphTargets,X.morphNormals=J.morphNormals,X.morphColors=J.morphColors,X.morphTargetsCount=J.morphTargetsCount,X.numClippingPlanes=J.numClippingPlanes,X.numIntersection=J.numClipIntersection,X.vertexAlphas=J.vertexAlphas,X.vertexTangents=J.vertexTangents,X.toneMapping=J.toneMapping}function Cd(F,J,X,j,W){J.isScene!==!0&&(J=B),I.resetTextureUnits();let xt=J.fog,St=j.isMeshStandardMaterial?J.environment:null,At=_===null?m.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:An,Nt=(j.isMeshStandardMaterial?K:S).get(j.envMap||St),Dt=j.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ot=!!X.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),qt=!!X.morphAttributes.position,$e=!!X.morphAttributes.normal,on=!!X.morphAttributes.color,Le=gi;j.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(Le=m.toneMapping);let Bn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Me=Bn!==void 0?Bn.length:0,Vt=st.get(j),Cr=d.state.lights;if(Q===!0&&(Ut===!0||F!==E)){let vn=F===E&&j.id===b;Ht.setState(j,F,vn)}let we=!1;j.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Cr.state.version||Vt.outputColorSpace!==At||W.isBatchedMesh&&Vt.batching===!1||!W.isBatchedMesh&&Vt.batching===!0||W.isInstancedMesh&&Vt.instancing===!1||!W.isInstancedMesh&&Vt.instancing===!0||W.isSkinnedMesh&&Vt.skinning===!1||!W.isSkinnedMesh&&Vt.skinning===!0||W.isInstancedMesh&&Vt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Vt.instancingColor===!1&&W.instanceColor!==null||Vt.envMap!==Nt||j.fog===!0&&Vt.fog!==xt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==Ht.numPlanes||Vt.numIntersection!==Ht.numIntersection)||Vt.vertexAlphas!==Dt||Vt.vertexTangents!==Ot||Vt.morphTargets!==qt||Vt.morphNormals!==$e||Vt.morphColors!==on||Vt.toneMapping!==Le||mt.isWebGL2===!0&&Vt.morphTargetsCount!==Me)&&(we=!0):(we=!0,Vt.__version=j.version);let _i=Vt.currentProgram;we===!0&&(_i=Es(j,J,W));let oc=!1,NU=!1,Gr=!1,De=_i.getUniforms(),Si=Vt.uniforms;if(yt.useProgram(_i.program)&&(oc=!0,NU=!0,Gr=!0),j.id!==b&&(b=j.id,NU=!0),oc||E!==F){De.setValue(G,"projectionMatrix",F.projectionMatrix),De.setValue(G,"viewMatrix",F.matrixWorldInverse);let vn=De.map.cameraPosition;vn!==void 0&&vn.setValue(G,at.setFromMatrixPosition(F.matrixWorld)),mt.logarithmicDepthBuffer&&De.setValue(G,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&De.setValue(G,"isOrthographic",F.isOrthographicCamera===!0),E!==F&&(E=F,NU=!0,Gr=!0)}if(W.isSkinnedMesh){De.setOptional(G,W,"bindMatrix"),De.setOptional(G,W,"bindMatrixInverse");let vn=W.skeleton;vn&&(mt.floatVertexTextures?(vn.boneTexture===null&&vn.computeBoneTexture(),De.setValue(G,"boneTexture",vn.boneTexture,I)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(De.setOptional(G,W,"batchingTexture"),De.setValue(G,"batchingTexture",W._matricesTexture,I));let Hr=X.morphAttributes;if((Hr.position!==void 0||Hr.normal!==void 0||Hr.color!==void 0&&mt.isWebGL2===!0)&&Bt.update(W,X,_i),(NU||Vt.receiveShadow!==W.receiveShadow)&&(Vt.receiveShadow=W.receiveShadow,De.setValue(G,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Si.envMap.value=Nt,Si.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),NU&&(De.setValue(G,"toneMappingExposure",m.toneMappingExposure),Vt.needsLights&&Gd(Si,Gr),xt&&j.fog===!0&&lt.refreshFogUniforms(Si,xt),lt.refreshMaterialUniforms(Si,j,O,q,ut),vU.upload(G,rc(Vt),Si,I)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(vU.upload(G,rc(Vt),Si,I),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&De.setValue(G,"center",W.center),De.setValue(G,"modelViewMatrix",W.modelViewMatrix),De.setValue(G,"normalMatrix",W.normalMatrix),De.setValue(G,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let vn=j.uniformsGroups;for(let Dr=0,Dd=vn.length;Dr<Dd;Dr++)if(mt.isWebGL2){let cc=vn[Dr];ie.update(cc,_i),ie.bind(cc,_i)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return _i}function Gd(F,J){F.ambientLightColor.needsUpdate=J,F.lightProbe.needsUpdate=J,F.directionalLights.needsUpdate=J,F.directionalLightShadows.needsUpdate=J,F.pointLights.needsUpdate=J,F.pointLightShadows.needsUpdate=J,F.spotLights.needsUpdate=J,F.spotLightShadows.needsUpdate=J,F.rectAreaLights.needsUpdate=J,F.hemisphereLights.needsUpdate=J}function Hd(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(F,J,X){st.get(F.texture).__webglTexture=J,st.get(F.depthTexture).__webglTexture=X;let j=st.get(F);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=X===void 0,j.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(F,J){let X=st.get(F);X.__webglFramebuffer=J,X.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(F,J=0,X=0){_=F,w=J,$=X;let j=!0,W=null,xt=!1,St=!1;if(F){let Nt=st.get(F);Nt.__useDefaultFramebuffer!==void 0?(yt.bindFramebuffer(G.FRAMEBUFFER,null),j=!1):Nt.__webglFramebuffer===void 0?I.setupRenderTarget(F):Nt.__hasExternalTextures&&I.rebindTextures(F,st.get(F.texture).__webglTexture,st.get(F.depthTexture).__webglTexture);let Dt=F.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(St=!0);let Ot=st.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Ot[J])?W=Ot[J][X]:W=Ot[J],xt=!0):mt.isWebGL2&&F.samples>0&&I.useMultisampledRTT(F)===!1?W=st.get(F).__webglMultisampledFramebuffer:Array.isArray(Ot)?W=Ot[X]:W=Ot,x.copy(F.viewport),T.copy(F.scissor),L=F.scissorTest}else x.copy(k).multiplyScalar(O).floor(),T.copy(D).multiplyScalar(O).floor(),L=Z;if(yt.bindFramebuffer(G.FRAMEBUFFER,W)&&mt.drawBuffers&&j&&yt.drawBuffers(F,W),yt.viewport(x),yt.scissor(T),yt.setScissorTest(L),xt){let Nt=st.get(F.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+J,Nt.__webglTexture,X)}else if(St){let Nt=st.get(F.texture),Dt=J||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Nt.__webglTexture,X||0,Dt)}b=-1},this.readRenderTargetPixels=function(F,J,X,j,W,xt,St){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=st.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),At){yt.bindFramebuffer(G.FRAMEBUFFER,At);try{let Nt=F.texture,Dt=Nt.format,Ot=Nt.type;if(Dt!==Fn&&_t.convert(Dt)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let qt=Ot===YU&&(pt.has("EXT_color_buffer_half_float")||mt.isWebGL2&&pt.has("EXT_color_buffer_float"));if(Ot!==vi&&_t.convert(Ot)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ot===mi&&(mt.isWebGL2||pt.has("OES_texture_float")||pt.has("WEBGL_color_buffer_float")))&&!qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=F.width-j&&X>=0&&X<=F.height-W&&G.readPixels(J,X,j,W,_t.convert(Dt),_t.convert(Ot),xt)}finally{let Nt=_!==null?st.get(_).__webglFramebuffer:null;yt.bindFramebuffer(G.FRAMEBUFFER,Nt)}}},this.copyFramebufferToTexture=function(F,J,X=0){let j=Math.pow(2,-X),W=Math.floor(J.image.width*j),xt=Math.floor(J.image.height*j);I.setTexture2D(J,0),G.copyTexSubImage2D(G.TEXTURE_2D,X,0,0,F.x,F.y,W,xt),yt.unbindTexture()},this.copyTextureToTexture=function(F,J,X,j=0){let W=J.image.width,xt=J.image.height,St=_t.convert(X.format),At=_t.convert(X.type);I.setTexture2D(X,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment),J.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,j,F.x,F.y,W,xt,St,At,J.image.data):J.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,j,F.x,F.y,J.mipmaps[0].width,J.mipmaps[0].height,St,J.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,j,F.x,F.y,St,At,J.image),j===0&&X.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),yt.unbindTexture()},this.copyTextureToTexture3D=function(F,J,X,j,W=0){if(m.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let xt=F.max.x-F.min.x+1,St=F.max.y-F.min.y+1,At=F.max.z-F.min.z+1,Nt=_t.convert(j.format),Dt=_t.convert(j.type),Ot;if(j.isData3DTexture)I.setTexture3D(j,0),Ot=G.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)I.setTexture2DArray(j,0),Ot=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,j.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,j.unpackAlignment);let qt=G.getParameter(G.UNPACK_ROW_LENGTH),$e=G.getParameter(G.UNPACK_IMAGE_HEIGHT),on=G.getParameter(G.UNPACK_SKIP_PIXELS),Le=G.getParameter(G.UNPACK_SKIP_ROWS),Bn=G.getParameter(G.UNPACK_SKIP_IMAGES),Me=X.isCompressedTexture?X.mipmaps[W]:X.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,Me.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Me.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,F.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,F.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,F.min.z),X.isDataTexture||X.isData3DTexture?G.texSubImage3D(Ot,W,J.x,J.y,J.z,xt,St,At,Nt,Dt,Me.data):X.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),G.compressedTexSubImage3D(Ot,W,J.x,J.y,J.z,xt,St,At,Nt,Me.data)):G.texSubImage3D(Ot,W,J.x,J.y,J.z,xt,St,At,Nt,Dt,Me),G.pixelStorei(G.UNPACK_ROW_LENGTH,qt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,$e),G.pixelStorei(G.UNPACK_SKIP_PIXELS,on),G.pixelStorei(G.UNPACK_SKIP_ROWS,Le),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Bn),W===0&&j.generateMipmaps&&G.generateMipmap(Ot),yt.unbindTexture()},this.initTexture=function(F){F.isCubeTexture?I.setTextureCube(F,0):F.isData3DTexture?I.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?I.setTexture2DArray(F,0):I.setTexture2D(F,0),yt.unbindTexture()},this.resetState=function(){w=0,$=0,_=null,yt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===To?"display-p3":"srgb",e.unpackColorSpace=re.workingColorSpace===vr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===He?qi:$u}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===qi?He:An}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},ho=class extends XU{};ho.prototype.isWebGL1Renderer=!0;xi=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},mr=class extends an{constructor(t,e,i,U,s,a,r,c,o){super(t,e,i,U,s,a,r,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}},fo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,U=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(U),e.push(s),U=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),U=0,s=i.length,a;e?a=e:a=t*i[s-1];let r=0,c=s-1,o;for(;r<=c;)if(U=Math.floor(r+(c-r)/2),o=i[U]-a,o<0)r=U+1;else if(o>0)c=U-1;else{c=U;break}if(U=c,i[U]===a)return U/(s-1);let l=i[U],h=i[U+1]-l,p=(a-l)/h;return(U+p)/(s-1)}getTangent(t,e){let U=t-1e-4,s=t+1e-4;U<0&&(U=0),s>1&&(s=1);let a=this.getPoint(U),r=this.getPoint(s),c=e||(a.isVector2?new Kt:new z);return c.copy(r).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new z,U=[],s=[],a=[],r=new z,c=new xe;for(let p=0;p<=t;p++){let g=p/t;U[p]=this.getTangentAt(g,new z)}s[0]=new z,a[0]=new z;let o=Number.MAX_VALUE,l=Math.abs(U[0].x),u=Math.abs(U[0].y),h=Math.abs(U[0].z);l<=o&&(o=l,i.set(1,0,0)),u<=o&&(o=u,i.set(0,1,0)),h<=o&&i.set(0,0,1),r.crossVectors(U[0],i).normalize(),s[0].crossVectors(U[0],r),a[0].crossVectors(U[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),r.crossVectors(U[p-1],U[p]),r.length()>Number.EPSILON){r.normalize();let g=Math.acos(Ke(U[p-1].dot(U[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(r,g))}a[p].crossVectors(U[p],s[p])}if(e===!0){let p=Math.acos(Ke(s[0].dot(s[t]),-1,1));p/=t,U[0].dot(r.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(U[g],p*g)),a[g].crossVectors(U[g],s[g])}return{tangents:U,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};Xs=new z,Da=new Io,Pa=new Io,Va=new Io,Ei=class extends fo{constructor(t=[],e=!1,i="centripetal",U=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=U}getPoint(t,e=new z){let i=e,U=this.points,s=U.length,a=(s-(this.closed?0:1))*t,r=Math.floor(a),c=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:c===0&&r===s-1&&(r=s-2,c=1);let o,l;this.closed||r>0?o=U[(r-1)%s]:(Xs.subVectors(U[0],U[1]).add(U[0]),o=Xs);let u=U[r%s],h=U[(r+1)%s];if(this.closed||r+2<s?l=U[(r+2)%s]:(Xs.subVectors(U[s-1],U[s-2]).add(U[s-1]),l=Xs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(h),p),d=Math.pow(h.distanceToSquared(l),p);v<1e-4&&(v=1),g<1e-4&&(g=v),d<1e-4&&(d=v),Da.initNonuniformCatmullRom(o.x,u.x,h.x,l.x,g,v,d),Pa.initNonuniformCatmullRom(o.y,u.y,h.y,l.y,g,v,d),Va.initNonuniformCatmullRom(o.z,u.z,h.z,l.z,g,v,d)}else this.curveType==="catmullrom"&&(Da.initCatmullRom(o.x,u.x,h.x,l.x,this.tension),Pa.initCatmullRom(o.y,u.y,h.y,l.y,this.tension),Va.initCatmullRom(o.z,u.z,h.z,l.z,this.tension));return i.set(Da.calc(c),Pa.calc(c),Va.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let U=t.points[e];this.points.push(U.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let U=this.points[e];t.points.push(U.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let U=t.points[e];this.points.push(new z().fromArray(U))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}},jU=class n extends fe{constructor(t=1,e=32,i=16,U=0,s=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:U,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+r,Math.PI),o=0,l=[],u=new z,h=new z,p=[],g=[],v=[],d=[];for(let f=0;f<=i;f++){let y=[],m=f/i,M=0;f===0&&a===0?M=.5/e:f===i&&c===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){let $=w/e;u.x=-t*Math.cos(U+$*s)*Math.sin(a+m*r),u.y=t*Math.cos(a+m*r),u.z=t*Math.sin(U+$*s)*Math.sin(a+m*r),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),d.push($+M,1-m),y.push(o++)}l.push(y)}for(let f=0;f<i;f++)for(let y=0;y<e;y++){let m=l[f][y+1],M=l[f][y],w=l[f+1][y],$=l[f+1][y+1];(f!==0||a>0)&&p.push(m,M,$),(f!==i-1||c<Math.PI)&&p.push(M,w,$)}this.setIndex(p),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};bU=class{constructor(t,e,i,U){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=U!==void 0?U:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,U=e[i],s=e[i-1];n:{t:{let a;e:{i:if(!(t<U)){for(let r=i+2;;){if(U===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===r)break;if(s=U,U=e[++i],t<U)break t}a=e.length;break e}if(!(t>=s)){let r=e[1];t<r&&(i=2,s=r);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(U=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break n}for(;i<a;){let r=i+a>>>1;t<e[r]?a=r:i=r+1}if(U=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(U===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,U)}return this.interpolate_(i,s,t,U)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,U=this.valueSize,s=t*U;for(let a=0;a!==U;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},po=class extends bU{constructor(t,e,i,U){super(t,e,i,U),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(t,e,i){let U=this.parameterPositions,s=t-2,a=t+1,r=U[s],c=U[a];if(r===void 0)switch(this.getSettings_().endingStart){case _l:s=t,r=2*e-i;break;case Sl:s=U.length-2,r=e+U[s]-U[s+1];break;default:s=t,r=i}if(c===void 0)switch(this.getSettings_().endingEnd){case _l:a=t,c=2*i-e;break;case Sl:a=1,c=i+U[1]-U[0];break;default:a=t-1,c=e}let o=(i-e)*.5,l=this.valueSize;this._weightPrev=o/(e-r),this._weightNext=o/(c-i),this._offsetPrev=s*l,this._offsetNext=a*l}interpolate_(t,e,i,U){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=t*r,o=c-r,l=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-e)/(U-e),v=g*g,d=v*g,f=-h*d+2*h*v-h*g,y=(1+h)*d+(-1.5-2*h)*v+(-.5+h)*g+1,m=(-1-p)*d+(1.5+p)*v+.5*g,M=p*d-p*v;for(let w=0;w!==r;++w)s[w]=f*a[l+w]+y*a[o+w]+m*a[c+w]+M*a[u+w];return s}},mo=class extends bU{constructor(t,e,i,U){super(t,e,i,U)}interpolate_(t,e,i,U){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=t*r,o=c-r,l=(i-e)/(U-e),u=1-l;for(let h=0;h!==r;++h)s[h]=a[o+h]*u+a[c+h]*l;return s}},go=class extends bU{constructor(t,e,i,U){super(t,e,i,U)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,i,U){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(i,this.ValueBufferType),this.setInterpolation(U||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let U=t.getInterpolation();U!==t.DefaultInterpolation&&(i.interpolation=U)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new po(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case tr:e=this.InterpolantFactoryMethodDiscrete;break;case er:e=this.InterpolantFactoryMethodLinear;break;case ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,U=e.length;i!==U;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,U=e.length;i!==U;++i)e[i]*=t}return this}trim(t,e){let i=this.times,U=i.length,s=0,a=U-1;for(;s!==U&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==U){s>=a&&(a=Math.max(a,1),s=a-1);let r=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*r,a*r)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,U=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let r=0;r!==s;r++){let c=i[r];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,c,a),t=!1;break}a=c}if(U!==void 0&&gy(U))for(let r=0,c=U.length;r!==c;++r){let o=U[r];if(isNaN(o)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),U=this.getInterpolation()===ma,s=t.length-1,a=1;for(let r=1;r<s;++r){let c=!1,o=t[r],l=t[r+1];if(o!==l&&(r!==1||o!==t[0]))if(U)c=!0;else{let u=r*i,h=u-i,p=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[h+g]||v!==e[p+g]){c=!0;break}}}if(c){if(r!==a){t[a]=t[r];let u=r*i,h=a*i;for(let p=0;p!==i;++p)e[h+p]=e[u+p]}++a}}if(s>0){t[a]=t[s];for(let r=s*i,c=a*i,o=0;o!==i;++o)e[c+o]=e[r+o];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,U=new i(this.name,t,e);return U.createInterpolant=this.createInterpolant,U}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=er;Hi=class extends Ln{};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=tr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;vo=class extends Ln{};vo.prototype.ValueTypeName="color";yo=class extends Ln{};yo.prototype.ValueTypeName="number";Mo=class extends bU{constructor(t,e,i,U){super(t,e,i,U)}interpolate_(t,e,i,U){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=(i-e)/(U-e),o=t*r;for(let l=o+r;o!==l;o+=4)pn.slerpFlat(s,0,a,o-r,a,o,c);return s}},ts=class extends Ln{InterpolantFactoryMethodLinear(t){return new Mo(this.times,this.values,this.getValueSize(),t)}};ts.prototype.ValueTypeName="quaternion";ts.prototype.DefaultInterpolation=er;ts.prototype.InterpolantFactoryMethodSmooth=void 0;Di=class extends Ln{};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=tr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;xo=class extends Ln{};xo.prototype.ValueTypeName="vector";Eo=class{constructor(t,e,i){let U=this,s=!1,a=0,r=0,c,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(l){r++,s===!1&&U.onStart!==void 0&&U.onStart(l,a,r),s=!0},this.itemEnd=function(l){a++,U.onProgress!==void 0&&U.onProgress(l,a,r),a===r&&(s=!1,U.onLoad!==void 0&&U.onLoad())},this.itemError=function(l){U.onError!==void 0&&U.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return o.push(l,u),this},this.removeHandler=function(l){let u=o.indexOf(l);return u!==-1&&o.splice(u,2),this},this.getHandler=function(l){for(let u=0,h=o.length;u<h;u+=2){let p=o[u],g=o[u+1];if(p.global&&(p.lastIndex=0),p.test(l))return g}return null}}},vy=new Eo,wo=class{constructor(t){this.manager=t!==void 0?t:vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(U,s){i.load(t,U,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";IU=class extends fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Fo="\\[\\]\\.:\\/",yy=new RegExp("["+Fo+"]","g"),Ao="[^"+Fo+"]",My="[^"+Fo.replace("\\.","")+"]",xy=/((?:WC+[\/:])*)/.source.replace("WC",Ao),Ey=/(WCOD+)?/.source.replace("WCOD",My),wy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ao),$y=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ao),_y=new RegExp("^"+xy+Ey+wy+$y+"$"),Sy=["material","materials","bones","map"],$o=class{constructor(t,e,i){let U=i||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,U)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,U=this._bindings[i];U!==void 0&&U.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let U=this._targetGroup.nCachedObjects_,s=i.length;U!==s;++U)i[U].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yy,"")}static parseTrackName(t){let e=_y.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},U=i.nodeName&&i.nodeName.lastIndexOf(".");if(U!==void 0&&U!==-1){let s=i.nodeName.substring(U+1);Sy.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,U),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let r=s[a];if(r.name===e||r.uuid===e)return r;let c=i(r.children);if(c)return c}return null},U=i(t.children);if(U)return U}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)t[e++]=i[U]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)i[U]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)i[U]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let U=0,s=i.length;U!==s;++U)i[U]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,U=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let o=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===o){o=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(o!==void 0){if(t[o]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let a=t[U];if(a===void 0){let o=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+o+"."+U+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?r=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(U==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=U;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=$o;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];h3=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});function ot(n,t,e){return e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e)}var Rt,Tt,Se=jt(()=>{Qt();Rt=(n=0,t=0,e=0)=>new z(n,t,e),Tt=(n,t,e)=>n+(t-n)*e});var Cu,Gu=jt(()=>{Cu=`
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
`});function Pu(n){let t=()=>({value:Array.from({length:6},()=>new Zt)}),e={uLetters:{value:n},uCount:{value:0},uBox:t(),uGlyph:t(),uColor:t()};function i(){e.uCount.value=0}function U(s,a,r,c=0){let{m:o,uA:l,uGold:u,seal:h=0}=s,p=e.uCount.value++,g=2*(30-o.position.z)*Math.tan(a.fov*Math.PI/360),v=g*a.aspect,d=(h?o.scale.y*1.12:o.scale.x)/v,f=(h?o.scale.y*1.12:o.scale.y)/g,[y,m]=r!=null?r:[.5+o.position.x/v,.5+(o.position.y-1)/g],M=Math.max(0,Math.min(1-d,y-d/2)),w=m-f/2+c;e.uBox.value[p].set(M,w,d,f),e.uGlyph.value[p].copy(o.material.uniforms.uR.value),e.uColor.value[p].set(l.value,h,u.value,+!r)}return{uniforms:e,clear:i,add:U}}var Hu,Du,Vu=jt(()=>{Qt();Hu=`
  uniform sampler2D uLetters;
  uniform int uCount;
  uniform vec4 uBox[6], uGlyph[6], uColor[6];
`,Du=`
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
`});var Jt,qo,En,Er,de,zu,Vi,ye=jt(()=>{Gu();Vu();Qt();Jt=`
  uniform sampler2D uInk;
  vec4 ink(vec2 p){ return texture2D(uInk, p); }
`,qo=new fe;qo.setAttribute("position",new Ue([-1,-1,0,3,-1,0,-1,3,0],3));En=qo,Er=class{constructor(t,e){this.r=t,this.rt=new kn(4,4,{samples:4,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),this.overlay=Pu(e.glyph),this.u={...this.overlay.uniforms,uTex:{value:this.rt.texture},uInk:{value:e.ink},uSilk:{value:e.silk},uRes:{value:new Kt},uNight:{value:0},uHit:{value:new Kt(.5,.4)},uFlash:{value:0},uTime:{value:0},uDawn:{value:0},uPx:{value:1},uFade:{value:0},uMiss:{value:0},uRift:{value:0},uDim:{value:0},uCard:{value:0},uRect:{value:new Zt(0,0,1,1)},uCrop:{value:new Kt(0,1)},uRank:{value:-2},uTint:{value:0},uFill:{value:1},uLift:{value:0}};let i=new $t({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:this.u,vertexShader:"varying vec2 vv; void main(){ vv = position.xy*.5+.5; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif

        precision highp float;
        varying vec2 vv; uniform float uRift, uMiss, uDim, uCard, uRank, uTint, uFill, uLift; uniform vec4 uRect; uniform vec2 uCrop; uniform sampler2D uTex, uInk, uSilk; uniform vec2 uRes, uHit; uniform float uNight, uFlash, uTime, uDawn, uPx, uFade;
        ${Hu}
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
          ${Cu}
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
          ${Du}
          gl_FragColor = vec4(pow(clamp(col,0.,1.), vec3(1.)), 1.);
        }`});this.scene=new xi,this.cam=new TU;let U=new wt(qo,i);U.frustumCulled=!1,this.scene.add(U)}size(t,e,i){this.rt.setSize(t,e),this.u.uRes.value.set(t,e),this.u.uPx.value=i}render(t,e,i){let U=this.r;t&&(U.setRenderTarget(this.rt),U.setClearColor(0,0),U.clear(),U.render(t,e),U.setRenderTarget(null)),U.render(this.scene,this.cam),i&&U.render(i,this.cam)}},de={transparent:!0,depthWrite:!1,blending:Ie,blendEquation:Pn,blendSrc:ve,blendDst:ve,blendSrcAlpha:ve,blendDstAlpha:ve},zu={...de,blendEquation:KU,blendEquationAlpha:KU},Vi={transparent:!0,depthWrite:!1,blending:Ie,blendEquation:Pn,blendSrc:Fe,blendDst:_o,blendSrcAlpha:Fe,blendDstAlpha:ae}});var zn,Zn,Rr=jt(()=>{Qt();ye();zn=9,Zn=class{constructor(t,e,i){this.g=new fe,this.grow=[1,1,1,1,1],this.plant(e),this.mesh=new wt(this.g,new $t({side:te,transparent:!0,depthWrite:!1,blending:Ie,blendSrc:JU,blendDst:ae,blendSrcAlpha:Fe,blendDstAlpha:ae,uniforms:{uInk:{value:t.ink}},vertexShader:"attribute vec2 aux; varying vec2 vU,vX; void main(){ vU=uv; vX=aux; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:Jt+`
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
        } }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i.art.hair,this.a=new z,this.b=new z,this.c=new z,this.d=new z}plant(t){let e=t.length;this.roots=t,this.n=e,this.x=new Float32Array(e*(zn+1)*3),this.ok=!1;let i=0,U=[],s=[],a=[];for(let o of t){o.sub=o.kind===1?5:o.kind===3?1:o.kind===4?3:2,o.row=i;let l=zn*o.sub;for(let u=0;u<=l;u++)for(let h=0;h<2;h++)if(U.push(h*2-1,u/l),s.push(o.kind,o.seed),u<l&&h===0){let p=(i+u)*2;a.push(p,p+1,p+2,p+1,p+3,p+2)}i+=l+1}let r=new Float32Array(i*6),{g:c}=this;c.dispose(),c.setAttribute("position",this.attr=new ge(r,3).setUsage(Pi)),c.setAttribute("uv",new Ue(U,2)),c.setAttribute("aux",new Ue(s,2)),c.setIndex(a)}update(t,e,i,U,s){var u;let{a,b:r,c,d:o}=this,l=this.x;for(let h=0;h<this.n;h++){let p=this.roots[h],g=(u=this.grow[p.kind])!=null?u:1,v=p.len*s*g/zn,d=h*(zn+1)*3;a.set(...p.p).applyMatrix4(i),r.set(...p.d).transformDirection(i),l[d]=a.x,l[d+1]=a.y,l[d+2]=a.z;for(let m=1;m<=zn;m++){let M=d+m*3,w=m/zn,$=Math.sin(e*(1.5+p.seed*.7)-w*5.2+p.seed*9)*p.wave*w,_=Math.cos(e*1.17-w*4.1+p.seed*7)*p.wave*w;if(c.set(l[M-3],l[M-2],l[M-1]),o.copy(r).multiplyScalar(1),o.x+=$*.8+p.bend[0]*w,o.y+=_*.8+p.bend[1]*w,o.z+=p.bend[2]*w,o.normalize().multiplyScalar(v).add(c),!this.ok)l[M]=o.x,l[M+1]=o.y,l[M+2]=o.z;else{let b=1-Math.exp(-t*(16-11*w)*p.stiff);a.set(l[M],l[M+1],l[M+2]).lerp(o,b).sub(c).normalize();let E=this.pd||(this.pd=new z);m===1&&E.copy(r);let x=a.dot(E),T=p.kind===1?.955:.84;if(x<T&&(a.addScaledVector(E,-x),a.lengthSq()<1e-4&&a.set(0,.1,0),a.normalize().multiplyScalar(Math.sqrt(1-T*T)).addScaledVector(E,T)),p.kind===0||p.kind===2){let L=a.dot(r),N=p.kind?.9:.8-.16*w;L<N&&(a.addScaledVector(r,-L),a.lengthSq()<1e-4&&a.set(0,.1,0),a.normalize().multiplyScalar(Math.sqrt(1-N*N)).addScaledVector(r,N))}E.copy(a),a.multiplyScalar(v).add(c),l[M]=a.x,l[M+1]=a.y,l[M+2]=a.z}}if(p.kind===1)for(let m=1;m<zn;m++){let M=d+m*3;for(let w=0;w<3;w++)l[M+w]=l[M+w]*.84+(l[M+w-3]+l[M+w+3])*.08}let f=this.attr.array,y=zn*p.sub;for(let m=0;m<=y;m++){let M=m/y,w=m/p.sub,$=Math.min(zn-1,w|0),_=w-$,b=d+Math.max(0,$-1)*3,E=d+$*3,x=E+3,T=d+Math.min(zn,$+2)*3,L=_*_,N=L*_,R=(-N+2*L-_)/2,A=(3*N-5*L+2)/2,q=(-3*N+4*L+_)/2,O=(N-L)/2,C=(-3*L+4*_-1)/2,H=(9*L-10*_)/2,k=(-9*L+8*_+1)/2,D=(3*L-2*_)/2;o.set(l[b]*R+l[E]*A+l[x]*q+l[T]*O,l[b+1]*R+l[E+1]*A+l[x+1]*q+l[T+1]*O,l[b+2]*R+l[E+2]*A+l[x+2]*q+l[T+2]*O),a.set(l[b]*C+l[E]*H+l[x]*k+l[T]*D,l[b+1]*C+l[E+1]*H+l[x+1]*k+l[T+1]*D,l[b+2]*C+l[E+2]*H+l[x+2]*k+l[T+2]*D),r.copy(U).sub(o),c.crossVectors(a,r).normalize();let Z=p.w*s*Math.min(1,g*1.6)*(p.kind===0?(.55+.9*Math.sin(Math.PI*Math.min(1,M*.8+.12)))*(1-.55*M):p.kind===1?1-M*.82:p.kind===4?(.45+.75*M)*Math.min(1,(1-M)*9+.12)*(.62+.38*Math.sin(M*9-e*4.2+p.seed*9)):p.kind===3?Math.pow(1-M,.8)*(.75+.5*Math.sin(Math.PI*Math.min(1,M*1.6+.1))):Math.sin(Math.PI*Math.pow(Math.min(1,M*.93+.07),.6))*(1-.2*M)*(1+.25*Math.sin(M*17+p.seed*9))),V=(p.row+m)*6;f[V]=o.x-c.x*Z,f[V+1]=o.y-c.y*Z,f[V+2]=o.z-c.z*Z,f[V+3]=o.x+c.x*Z,f[V+4]=o.y+c.y*Z,f[V+5]=o.z+c.z*Z}}this.ok=!0,this.attr.needsUpdate=!0}}});var Ch=cn((Xx,C2)=>{C2.exports="./a/bashe-FENF7SHD.jpg"});var Gh=cn((jx,G2)=>{G2.exports="./a/yinglong-UTSZAMNQ.jpg"});var Hh=cn((tE,H2)=>{H2.exports="./a/zhulong-EJTLN2ZO.jpg"});function ms(n,t,e){return e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e)}var Wt,wi,Ar,Kn,K2,Zo,J2,gn,ri,kr,Nr,gs=jt(()=>{Qt();Wt=54,wi=27,Ar=wi/(Wt-1),Kn=(n,t,e)=>new z(n,t,e),K2=[[-1,5.1,4.6],[-.35,6.75,3.9],[1.15,8.15,2.6],[2.85,7.75,1.2],[3.55,5.9,0],[2.75,4,-.9],[.75,2.95,-1.3],[-1.55,2.25,-1.3],[-3.15,.85,-1.1],[-3.05,-.95,-.9],[-1.35,-2,-.7],[.85,-2.15,-.6],[2.75,-2.05,-.6],[3.75,-1.55,-.8],[4.5,-.9,-1]].map(n=>Kn(...n)),Zo=new Ei(K2,!1,"centripetal");Zo.arcLengthDivisions=600;J2=Zo.getLength(),gn=Array.from({length:Wt},(n,t)=>Zo.getPointAt(Math.min(1,t/(Wt-1)*Math.min(1,wi/J2)))),ri=Float32Array.from({length:Wt},(n,t)=>{let e=t/(Wt-1),i=.5+.26*ms(0,.22,e);return Math.max(.035,i*Math.pow(1-ms(.4,1.02,e),.85)+.02)});kr=class{constructor(){this.p=gn.map(t=>t.clone()),this.t=gn.map(()=>Kn(0,0,1)),this.up=gn.map(()=>Kn(0,1,0)),this.side=gn.map(()=>Kn(1,0,0)),this.P=Array.from({length:Wt},(t,e)=>new Zt(0,0,0,ri[e])),this.U=Array.from({length:Wt},()=>new Zt(0,1,0,0)),this.girth=1,this.tmp=Kn(0,0,0),this.dir=Kn(0,0,0),this.ax=Kn(0,0,0),this.raw=Kn(0,0,0),this.step=Kn(0,0,0)}update(t,e,i,U,s){var y;let{p:a,t:r,up:c,side:o,tmp:l,dir:u,ax:h,raw:p,step:g}=this,v=m=>s.live&&m>s.root;for(let m=0;m<Wt;m++){let M=m/(Wt-1),w=gn[m],$=i*(.1+.42*ms(.02,.5,M)),_=t*1.05-m*.235;l.set(w.x+$*.75*Math.sin(_),w.y+$*.62*Math.sin(_*.83+1.3)+.16*Math.sin(t*.62),w.z+$*.9*Math.cos(_*.9+.5));let b=e(M,m);if(l.add(b),g.copy(l).sub(p),p.copy(l),m===0)a[0].copy(l);else{let E=v(m),x=E&&s.steer(m,g);E?l.copy(g):l.sub(a[m-1]);let T=E?x:Math.min(Ar*1.06,Math.max(Ar*.8,l.length()));if(l.normalize(),m>1){let L=l.dot(u),N=E?.5:.3;L<Math.cos(N)&&(h.copy(l).addScaledVector(u,-L).normalize(),l.copy(u).multiplyScalar(Math.cos(N)).addScaledVector(h,Math.sin(N)))}u.copy(l),a[m].copy(a[m-1]).addScaledVector(l,T)}}for(let m=0;m<Wt;m++)r[m].copy(a[Math.max(0,m-1)]).sub(a[Math.min(Wt-1,m+1)]).normalize();let d=this.want||(this.want=Kn(0,1,0)),f=Math.min(.05,Math.max(0,t-((y=this.last)!=null?y:t)));if(this.last=t,this.rest)for(let m=0;m<Wt;m++){c[m].addScaledVector(r[m],-c[m].dot(r[m])).normalize();let M=v(m);M?d.set(0,.8,.7).lerp(this.rest[m],1-s.near):d.copy(this.rest[m]),d.addScaledVector(r[m],-d.dot(r[m]));let w=d.length();if(w>.15){if(d.multiplyScalar(1/w),U>0){let _=m/(Wt-1),b=U*Math.PI*.9*ms(.16,.36,_)*(1-ms(.6,.84,_));l.crossVectors(r[m],d),d.multiplyScalar(Math.cos(b)).addScaledVector(l,Math.sin(b))}let $=d.dot(c[m]);$<-.95&&d.addScaledVector(o[m],.5),c[m].addScaledVector(d,f*w*Math.max(M?14:3,3-60*$)).addScaledVector(r[m],-c[m].dot(r[m])).normalize()}}else{for(let m=0;m<Wt;m++){d.set(a[m].x*.16,1,.35),d.addScaledVector(r[m],-d.dot(r[m]));let M=d.length();d.multiplyScalar(1/(M+1e-6)),m===0?c[m].copy(d):(c[m].copy(c[m-1]).addScaledVector(d,.22*M),c[m].addScaledVector(r[m],-c[m].dot(r[m])).normalize())}this.rest=c.map(m=>m.clone())}for(let m=0;m<2;m++)for(let M=1;M<Wt-1;M++)d.copy(c[M-1]).add(c[M+1]).multiplyScalar(.25).addScaledVector(c[M],.5),d.addScaledVector(r[M],-d.dot(r[M])),d.lengthSq()>.05&&c[M].copy(d).normalize();for(let m=0;m<Wt;m++)o[m].crossVectors(c[m],r[m]).normalize(),this.P[m].set(a[m].x,a[m].y,a[m].z,ri[m]*s.girth(m)*this.girth),this.U[m].set(c[m].x,c[m].y,c[m].z,0)}},Nr=`
  uniform vec4 uP[${Wt}]; uniform vec4 uU[${Wt}];
  void spine(float s, out vec3 P, out vec3 T, out vec3 U, out vec3 S, out float R){
    float f = clamp(s,0.,1.)*${(Wt-1).toFixed(1)}; float i = min(floor(f), ${(Wt-2).toFixed(1)}); float t = f-i; int k = int(i);
    vec4 a = uP[max(k-1,0)], b = uP[k], c = uP[k+1], d = uP[min(k+2,${Wt-1})];
    vec4 m0 = (c-a)*.5, m1 = (d-b)*.5; float t2=t*t, t3=t2*t;
    vec4 q = (2.*t3-3.*t2+1.)*b+(t3-2.*t2+t)*m0+(-2.*t3+3.*t2)*c+(t3-t2)*m1;
    vec4 dq = (6.*t2-6.*t)*b+(3.*t2-4.*t+1.)*m0+(-6.*t2+6.*t)*c+(3.*t2-2.*t)*m1;
    P = q.xyz; R = max(q.w,.02); T = -normalize(dq.xyz);
    U = normalize(mix(uU[k].xyz, uU[k+1].xyz, t)); U = normalize(U-T*dot(U,T)); S = cross(U,T);
  }`});function B2(){let n=[],t=[],e=[],i=0,U=(u,h,p,g,v,d,f,y)=>{let m=vs()*.98;for(let M=0;M<v;M++)for(let w=0;w<d;w++){let[$,_,b]=y(w/(d-1)*2-1,M/(v-1));n.push(u,h,$,_),t.push(p,g,b,f+m)}for(let M=0;M<v-1;M++)for(let w=0;w<d-1;w++){let $=i+M*d+w;e.push($,$+1,$+d,$+1,$+d+1,$+d)}i+=v*d},s=(u,h)=>{let p=h<.42?1:Math.sqrt(Math.max(0,1-((h-.42)/.58)**2));return[u*Math.max(p,.02),h,Math.max(Math.abs(u),h>.97?1:0,(h>.42,Math.abs(u)))]},a=(u,h)=>[u,h*(1-.3*u*u),Math.max(h>.98?1:0,Math.abs(u)>.98?.8:0)],r=.006,c=0;for(;r<.985;){let u=lf(r),h=u>.3?15:u>.16?11:8,p=Math.PI*2*.735,g=p/h,v=Math.max(.085,g*u*.8),d=c%2?.5:0;for(let f=0;f<h+(d?0:1);f++){let y=-p/2+(f+d)*g;U(r,y,g*.56*(.95+.1*vs()),v*1.75/wi*(.94+.12*vs()),5,3,0,s)}c%2===0&&U(r,Math.PI,.92,v*2.5/wi,3,7,2,a),r+=v/wi,c++}let o=0;for(let u=.012;u<.965;o++){let h=lf(u),p=o%3===0?1:o%3===1?.62:.78,g=(h*.95+.1)*p*(.85+.3*vs());U(u,(vs()-.5)*.16,g,(h*.95+.06)/wi,3,7,1,(v,d)=>[v,d,Math.max(d>.98||d<.02?1:0,v>.98?1:0)]),u+=(h*.3+.022)/wi}let l=new fe;return l.setAttribute("position",new Ue(new Float32Array(i*3),3)),l.setAttribute("aA",new Ue(n,4)),l.setAttribute("aB",new Ue(t,4)),l.setIndex(i>65535?new SU(e,1):new _U(e,1)),l}function hf(n,t,e,i){let U={...i,uP:{value:n.P},uU:{value:n.U},uInk:{value:t.ink},uBurst:e.uBurst,uCrack:e.uCrack,uTime:e.uTime,uRegrow:e.uRegrow},s=new $t({side:te,transparent:!0,blending:rn,uniforms:U,vertexShader:Nr+`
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
      }`,fragmentShader:Jt+`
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
      }`}),a=new wt(B2(),s);a.frustumCulled=!1,a.renderOrder=e.art.body;let r=520,c=14,o=[],l=[];for(let f=0;f<=r;f++)for(let y=0;y<=c;y++)o.push(f/r,y/c*Math.PI*2);for(let f=0;f<r;f++)for(let y=0;y<c;y++){let m=f*(c+1)+y;l.push(m,m+1,m+c+1,m+1,m+c+2,m+c+1)}let u=new fe;u.setAttribute("position",new Ue(new Float32Array(o.length/2*3),3)),u.setAttribute("aC",new Ue(o,2)),u.setIndex(l);let h=new wt(u,new $t({side:te,transparent:!0,blending:rn,uniforms:{...U,uCore:e.uCore,uHurt:e.uHurt,uHurtS:e.uHurtS,uScar:e.uScar},vertexShader:Nr+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
attribute vec2 aC; uniform vec3 uBurst; uniform float uRegrow; varying vec2 vC; varying vec3 vN,vV; void main(){ vec3 P,T,U,S; float R; spine(aC.x,P,T,U,S,R); vec3 n = cos(aC.y)*U+sin(aC.y)*S; float s0=aC.x<.27?0.:aC.x<.55?.27:.55, sT=aC.x<.27?uBurst.x:aC.x<.55?uBurst.y:uBurst.z; float bare=sst(0.,.3,sT-(aC.x-s0))*(1.-sst(0.,.16,uRegrow*1.25-aC.x)); float a2=abs(fract(aC.x*96.)-.5)*2.; float upv=cos(aC.y); float bump=mix(.93, .74+.13*sst(.45,1.,abs(fract(aC.x*96.+(1.-upv)*.55)-.5)*2.)+.42*pow(max(upv,0.),22.)*sst(.25,.95,a2), bare); vec4 mv = viewMatrix*vec4(P+n*R*bump-T*R*.30*bare*pow(max(upv,0.),22.)*a2,1.); vC=aC; vN=mat3(viewMatrix)*n; vV=-mv.xyz; gl_Position = projectionMatrix*mv; }`,fragmentShader:Jt+`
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
      gl_FragColor = vec4(mix(.95,.35,uCore)-day*(.52*pow(nv,1.6)*(.55+.9*n)*(.45+.55*sst(.0,.6,rib))+.15*fire), ribs*uCore*(.45+.55*nv), .22*(1.-bare)+day*(.18+.95*fire)+uCore*fire*.45+cut_*uCore*.95, .06+uCore*glow*.40+hurt*uCore*(ribs*(.55+.5*n)+fire*.5)+cut_*uCore*.10+day*ribs*(.40+.75*nv)*(.72+.45*n)*(.75+.35*hr)); }`}));h.frustumCulled=!1,h.renderOrder=e.art.core;let p=[],g=[];for(let f=0;f<=150;f++)p.push(f/150,-1,f/150,1);for(let f=0;f<150;f++)g.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2);let v=new fe;v.setAttribute("position",new Ue(new Float32Array(p.length/2*3),3)),v.setAttribute("aC",new Ue(p,2)),v.setIndex(g);let d=new wt(v,new $t({...zu,side:te,uniforms:{...U,uW:{value:3}},vertexShader:Nr+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
attribute vec2 aC; uniform float uW; varying vec3 vC; varying vec3 vP; void main(){ vec3 P,T,U,S; float R; spine(aC.x,P,T,U,S,R); vec3 V = normalize(cameraPosition-P); vec3 sd = normalize(cross(T,V)+1e-4); float w = R*uW+.55; vec3 q = P+sd*aC.y*w-V*R*.9; float end=abs(dot(T,V)); vC=vec3(aC.x,aC.y,1.-sst(.72,.93,end)); vP=q; gl_Position = projectionMatrix*viewMatrix*vec4(q,1.); }`,fragmentShader:Jt+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec3 vC; varying vec3 vP; uniform float uTime; void main(){ float d = abs(vC.y); vec3 n = ink(vP.xy*.055+vec2(uTime*.004,0.)).rgb; vec3 n2 = ink(vP.xy*.021+.3).rgb;
      float f = exp(-d*d*4.6)*sst(1.,.55,d); float side = .55+.75*sst(.30,.75,n2.r); f *= vC.z*side*(.55+.7*n.g)*sst(0.,.05,vC.x)*sst(1.,.93,vC.x);
      gl_FragColor = vec4(f*.92,0.,0.,0.); }`}));return d.frustumCulled=!1,d.renderOrder=e.art.halo,{mesh:a,core:h,halo:d,tris:a.geometry.index.count/3}}var lf,uf,vs,ff=jt(()=>{Qt();gs();ye();lf=n=>{let t=Math.min(.9999,Math.max(0,n))*(Wt-1),e=t|0;return ri[e]+(ri[e+1]-ri[e])*(t-e)},uf=11,vs=()=>(uf=uf*16807%2147483647)/2147483647});function Y2(n,t,e){let i=new Int16Array(e,t.p[0],t.p[1]),U=new Float32Array(i.length/4*3);for(let r=0;r<i.length/4;r++)for(let c=0;c<3;c++)U[r*3+c]=i[r*4+c]/32767*2;n.setAttribute("position",new ge(U,3));let s=new Int8Array(e,t.n[0],t.n[1]),a=new Float32Array(s.length/4*3);for(let r=0;r<s.length/4;r++)for(let c=0;c<3;c++)a[r*3+c]=s[r*4+c]/127;n.setAttribute("normal",new ge(a,3)),n.setAttribute("uv",new ge(new Uint16Array(e,t.u[0],t.u[1]),2,!0)),n.setIndex(new ge(new Uint16Array(e,t.i[0],t.i[1]),1))}function pf(n,t,e){let i=new Ce,U=new Ce;i.add(U);let s={},a=(y,m,M=i)=>{let w=new wt(new fe,df(m,t,n,e));return s[y]=[w,M],w.frustumCulled=!1,w.renderOrder=t.art.head,M.add(w),w};a("upper",0);let r=a("horns",1);a("teethU",2);let c=new Ce;U.add(c),a("jaw",0,c),a("teethL",2,c),a("tongue",3,c);let o={value:0},l={value:new Kt},u=[-1,1].map(y=>{let m=new Ce,M=new Ce,w=new wt(new jU(Ko,24,18),new $t({transparent:!0,blending:rn,uniforms:{uOpen:t.uOpen,uS:{value:y},uLook:t.uLook,uSlit:o,uGaze:l},vertexShader:"varying vec3 vO,vN,vV; void main(){ vO=normalize(position); vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-mv.xyz; gl_Position=projectionMatrix*mv; }",fragmentShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec3 vO,vN,vV; uniform float uS,uSlit; uniform vec2 uLook,uGaze; void main(){ vec3 g = normalize(vec3(uS*uGaze.x+uLook.x,uLook.y,uGaze.y)); float a = acos(clamp(dot(normalize(vO),g),-1.,1.)); float fe=fwidth(a);
        float pupil = 1.-sst(.20-fe,.20+fe,a); float ring = sst(.47-fe,.47,a)*(1.-sst(.50,.50+fe,a))*.8; float iris = 1.-sst(.46,.49,a);
        if(uSlit>.5){ vec3 o=normalize(vO); float sl=length(vec2((o.x-g.x)*3.6,(o.y-g.y)*.5)); fe=fwidth(sl); pupil=1.-sst(.26-fe,.26+fe,sl); ring=0.; iris=1.-sst(1.05,1.2,a); } // \u7AD6\u77B3\uFF0C\u91D1\u775B\u586B\u6EE1\u773C\u7F1D
        float nv = dot(normalize(vN),normalize(vV)); float top = sst(.10,.62,vO.y);
        gl_FragColor = vec4(.03+sst(.75,.25,nv)*.55+iris*.26+top*.75, max(max(pupil,ring*.95),sst(.36,.16,nv)), iris*.18*(1.-pupil), .14+iris*(1.-pupil)*.62); }`})),$=new wt(new jU(Ko*1.07,24,10,0,Math.PI*2,0,Math.PI*.5),df(4,t,n,e));return $.material.side=te,$.rotation.order="YXZ",w.renderOrder=$.renderOrder=t.art.head,M.add($),m.add(w,M),i.add(m),{s:y,socket:m,fold:M,lid:$}}),h=new Zn(n,[],t),p=new Zn(n,[],t),g=new Zn(n,[],t);g.mesh.renderOrder=t.art.whisker;let v={g:i,jaw:U,horns:r,hair:h,hairJ:p,hairW:g,inner:c,put:d,blink:f,spec:null};function d(y,m){v.spec=y;for(let[T,[L,N]]of Object.entries(s))L.geometry.dispose(),L.removeFromParent(),y.meta[T]&&(Y2(L.geometry,y.meta[T],m),N.add(L));U.position.set(...y.hinge),c.position.copy(U.position).negate();let[M,w,$,_]=y.eye;o.value=y.slit,l.value.set(...y.gaze);for(let{s:T,socket:L,fold:N,lid:R}of u)L.position.set(T*M,w,$),N.rotation.z=-T*y.lid.side*Math.PI/2,L.scale.setScalar(_/Ko),R.rotation.y=T*y.lid.yaw,R.material.uniforms.uKind.value=y.lid.kind;let{roots:b,beard:E,whisk:x}=y.strands();h.plant(b),p.plant(E),g.plant(x),f(0)}function f(y){let{open:m,shut:M,tilt:w}=v.spec.lid;for(let{s:$,lid:_}of u)_.rotation.x=m+y*(M-m),_.rotation.z=$*w*(1-Math.max(0,y))}return v}var Ko,Q2,df,mf=jt(()=>{Qt();ye();Rr();Ko=.146;Q2="varying vec2 vT; varying vec3 vN,vV,vO; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vT=uv; vO=position; vN=normalMatrix*normal; vV=-mv.xyz; gl_Position=projectionMatrix*mv; }",df=(n,t,e,i)=>new $t({transparent:!0,blending:rn,uniforms:{uInk:{value:e.ink},uHead:{value:e.head},uKind:{value:n},uTime:t.uTime,uNightK:t.uNightK,...i},vertexShader:Q2,fragmentShader:Jt+`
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
    }`})});function vf(n,{horns:t,mane:e,whisker:i,spike:U,tuft:s,fin:a,girth:r,red:c,dark:o,gild:l},{spine:u,head:h,tail:p}){n.uRed.value=c,n.uDark.value=o,n.uGild.value=l,n.uFin.value=a,u.girth=r,h.horns.visible=t>0,h.horns.scale.setScalar(t||1),h.horns.position.set(...W2).multiplyScalar(1-(t||1));for(let g of[h.hair,h.hairJ,h.hairW,p])g.grow=[e,i,s,U]}var gf,W2,yf=jt(()=>{gf=()=>Object.fromEntries(["uRed","uDark","uGild","uFin"].map(n=>[n,{value:n==="uRed"||n==="uFin"?1:0}])),W2=[0,.43,-.1]});function xf(){let n=Array.from({length:Wt},(d,f)=>Mf.getPointAt(Math.min(1,f*27/(Wt-1)/Mf.getLength()))),t=gn.map((d,f)=>gn[Math.max(0,f-1)].clone().sub(gn[Math.min(Wt-1,f+1)]).normalize()),e=[],i=Rt(),U=new pn,s=new wU,a={live:!1,turn:U,jaw:0,down:0,roll:0,start:u,tick:h,at:p,calm:g,clear:v,names:Object.keys(Jo)},r=-1,c=!1,o=0;function l({rise:d,hang:f},y){if(y<=0)return 0;if(y<d)return Math.sin(y/d*Math.PI*.5);let m=y-d-f;return m<=0?1:Math.exp(-m*4.6)*Math.cos(m*10.5)}function u(d,{side:f,force:y,at:m}){let M=Jo[d];if(c=!1,a.live=!0,M.roll&&(o||(o=.001)),M.down)return r=0,M.rise;let w=t[Math.round(m*(Wt-1))],$=-w.y*f+w.x*.9<0?-1:1;return e.push({style:M,side:f,force:y,s:m,flip:$,age:0}),e.length>4&&e.shift(),M.rise}function h(d){if(!a.live)return;for(let y=e.length;y--;)(e[y].age+=d)>1.6&&e.splice(y,1);if(c)a.down=Math.max(0,a.down-d/.8);else if(r>=0){r+=d;let y=r/Jo.fall.rise;a.down=y<1?y*y:1-.055*Math.exp(-(y-1)*2.4)*Math.abs(Math.sin((y-1)*4.6))}o&&(o=c?Math.max(0,o-d/.8):Math.min(1,o+d/.5)),a.roll=ot(0,1,o),a.jaw=0,s.set(0,0,0);for(let{style:y,side:m,force:M,age:w}of e){let $=l(y,w)*M;a.jaw+=y.jaw*Math.max(0,$),s.x+=y.turn[0]*$,s.y+=y.turn[1]*$,s.z+=y.turn[2]*$}let f=ot(0,1,a.down);s.x+=.3*f,s.y-=.35*f,s.z+=.85*f,U.setFromEuler(s),!e.length&&!a.down&&!o&&v()}function p(d,f,y){i.set(0,0,0);for(let{style:m,side:M,force:w,s:$,flip:_,age:b}of e){let{back:E,whip:x,speed:T,rise:L}=m,N=1-ot(0,.52,d),R=l(m,b-d*.16)*w*N;i.x+=E[0]*M*R,i.y+=E[1]*R,i.z+=E[2]*R;let A=Math.max(0,b-L)*T,q=k=>Math.exp(-((k/.085)**2))*Math.cos(k*15),O=Math.min(1,b/L),C=(A<.02?O*q(d-$):.5*(q(d-$-A)+q(d-$+A)))*x*w*Math.exp(-A*.9)*_*(.62+.75*d)*ot(.05,.26,d),H=t[f];i.x-=H.y*C,i.y+=H.x*C}if(a.down){let m=Math.min(1,a.down*(1.12-.12*Math.cos(d*9))),M=gn[f],w=n[f];i.x+=(w.x-M.x-y.x)*m,i.y+=(w.y-M.y-y.y)*m,i.z+=(w.z-M.z-y.z)*m}return i}function g(){c=!0,r=-1}function v(){e.length=0,r=-1,a.live=!1,a.jaw=a.down=a.roll=o=0,U.identity()}return a}var Jo,Mf,Ef=jt(()=>{Qt();Se();gs();Jo={reel:{rise:.05,hang:.05,back:[.85,1.9,-2.9],turn:[-.92,.3,.34],jaw:.82,whip:1.15,speed:1.9},shove:{rise:.05,hang:.03,back:[.8,.75,-1.1],turn:[-.34,.26,.3],jaw:.42,whip:1.5,speed:1.7,roll:!0},snap:{rise:.05,hang:.27,back:[.75,1.75,-2.7],turn:[-1,.3,.3],jaw:.9,whip:1.35,speed:1.5,roll:!0},fall:{rise:.42,down:!0,roll:!0}},Mf=new Ei([[-.95,-.1,4.2],[.35,.75,3.9],[1.95,1.35,2.7],[3.2,1,.9],[3.1,.1,-.7],[1.6,-.1,-1.4],[-.4,.75,-1.5],[-2.3,.65,-1.3],[-3.45,-.65,-1.1],[-2.6,-1.9,-.8],[-.6,-2.35,-.7],[1.4,-2.3,-.6],[3.2,-2.1,-.7],[4.6,-1.6,-.9],[6.2,-1.2,-1]].map(n=>Rt(...n)),!1,"centripetal")});function j2(n,t){let e=new Ei([gn[n].clone(),...t.map(h=>Rt(...h))],!1,"centripetal");e.arcLengthDivisions=400;let i=Wt-1-n,U=e.getLength()/Ar,s=0;for(let h=1;h<=i;h++)s+=$f(h/i);let a=(U-i)/s,r=gn[n].clone(),c=Rt(),o=[],l=[],u=0;for(let h=1;h<=i;h++){u+=1+a*$f(h/i),e.getPointAt(Math.min(1,u/U),c);let p=c.clone().sub(r);l.push(p.length()),o.push(p.normalize()),r.copy(c)}return{dirs:o,lens:l}}function Sf(){let n=Rt(),t=Rt(),e={side:1,up:0,swing:0,back:0,sway:0,live:!1,root:Wt,steer:r,girth:c,near:0,tick:i};function i(){e.live=e.up>.001,e.live&&(e.root=_f[e.side].root),e.near=s(1)}let U=o=>(o-e.root)/(Wt-1-e.root),s=o=>ot(o*.22,.72+o*.28,e.up);function a(o,l,u,h){let p=Math.min(.9999,Math.max(-.9999,l.dot(u))),g=Math.acos(p),v=Math.sin(g),d=Math.sin((1-h)*g)/v,f=Math.sin(h*g)/v;return o.set(l.x*d+u.x*f,l.y*d+u.y*f,l.z*d+u.z*f)}function r(o,l){let u=U(o),h=o-e.root-1,{raise:p,through:g,hit:v,past:d}=_f[e.side],f=s(u),y=l.length(),m=e.swing;m>0&&m<1&&(m=m**(3.2+1.6*u)),m+=e.sway*u;let M;return m<=1?(g&&m>0?(a(t,p.dirs[h],g.dirs[h],m),a(n,g.dirs[h],v.dirs[h],m),a(n,t,n,m)):a(n,p.dirs[h],v.dirs[h],m),M=Tt(p.lens[h],v.lens[h],m)):(a(n,v.dirs[h],d.dirs[h],m-1),M=Tt(v.lens[h],d.lens[h],m-1)),e.back&&!g&&a(n,n,p.dirs[h],e.back),l.normalize(),a(l,l,n,f).normalize(),Tt(y,M,f)}function c(o){if(!e.live||o<=e.root)return 1;let l=U(o),u=wf+(ri[e.root]-wf)*(1-l)**.8*(1+.35*ot(0,.5,l));return Tt(1,u/ri[o],s(l))}return e}var X2,wf,$f,_f,Rf=jt(()=>{Qt();Se();gs();X2={"-1":{root:30,raise:[[-2.7,1.3,-.7],[-3.3,-.1,1.8],[-2.9,-1.1,4.4],[-1.6,-1.4,6.4],[-.3,-.8,7.6],[.1,.3,8.3],[-.2,1.3,8.7]],hit:[[-2.8,1.2,-.7],[-3.6,-.6,1.8],[-3.4,-2,4.6],[-2.6,-2.9,7.3],[-.8,-3,9.8]],past:[[-2.7,1.2,-.7],[-3.5,-.8,2],[-3.2,-2.6,5.2],[-2.2,-3.8,8],[-.8,-4.2,9.4]]},1:{root:26,raise:[[-1.5,2.1,-1],[-2.7,.4,.4],[-1.9,-1.1,2.6],[0,-1.6,5],[1.8,-1.3,6.8],[2.7,-.2,7.7],[2.4,.9,8.3]],through:[[-1.5,2.1,-1],[-2.7,.5,.4],[-1.8,-.8,2.6],[.2,-1.1,5],[1.7,-1.3,7.2],[2.3,-1.7,9.6],[2.4,-2.1,12]],hit:[[-1.5,2.1,-1],[-2.6,.6,.4],[-1.7,-.6,2.6],[.3,-.7,5],[2.1,-1,6.9],[2.7,-2.1,8.3],[1.2,-3,9.9]],past:[[-1.5,2.1,-1],[-2.6,.5,.4],[-1.7,-.8,2.6],[.3,-1,5],[2.1,-1.5,6.9],[2.8,-2.8,8.2],[1.7,-4.2,9.6]]}},wf=.17,$f=n=>ot(0,.55,n);_f=Object.fromEntries(Object.entries(X2).map(([n,{root:t,...e}])=>[n,{root:t,...Object.fromEntries(Object.entries(e).map(([i,U])=>[i,j2(t,U)]))}]))});function Tf({t:n,hit:t,e0:e,side:i,man:U,window:s,caught:a,trick:r},c,o,l){let{off:u,aimTo:h}=c,p=ot(.42,1,e),g=n-t,v=a!==void 0,d=v?n-a:0,f=ot(0,s.gap,Math.min(a!=null?a:n,n)-t)*(1-ot(0,r.swing,d)),y=v?0:ot(s.counter,s.release,g),m=ot(r.react,r.rush,d),M=ot(r.rush,r.hit,d),w=m*(1-M),$=U.x+i*(1.08+.36*f+.4*w-.82*M),_=.76-1.38*f+1.26*w-1.46*M,b=11.7+1.2*f-2.4*w+3.2*M;u.x=Tt(u.x,$-o.x,p)*(1-y),u.y=Tt(u.y,_-o.y,p)*(1-y),u.z=Tt(u.z,b-o.z,p)*(1-y),c.roll=Tt(c.roll,i*(.26+.68*f-.34*m),p)*(1-y),l.set(U.x-i*(2.6+9*f-2.6*m),-4.8+4.5*f,22),h.lerp(l,p).lerp(c.IDLE_AIM,y),c.headRate=9+15*p,c.jawTo=-.02+.98*m+.12*y}var bf=jt(()=>{Se()});function Ff(n){let{cam:t,head:e,spine:i,N:U,tail:s,tailM:a,shared:r}=n,c=Rt(-1,5.1,4.6),o=Rt(10.5,-1.2,19),l={x:0,y:0,z:0},u=[],h=Rt(),p=Rt(),g=new pn,v=new xe,d=Rt(),f=Rt(),y=Rt(),m=Rt(),M=Rt(10.5,-1.2,19),w=Rt(),$=Rt(),_=Rt(),b=Rt(),E=Rt(),x=Rt(),T=Rt(),L=Rt(),N=xf(),R=Sf(),A=Rt(0,1,0),q=new pn,O={off:l,jolt:T,dentV:x,joltV:L,aimTo:w,IDLE_AIM:o,dentS:.3,jawA:.16,jawTo:.16,lidTo:0,headRate:6,roll:0,time:0},C=0,H=0,k=0,D=.42,Z=st=>{l.x=st.x,l.y=st.y,l.z=st.z};function V(){N.calm(),O.from={...l},O.fromSwing=R.swing}function Q(){N.clear(),R.up=R.swing=R.back=R.sway=0,A.set(0,1,0)}function Ut(st){R.up*=Math.exp(-st*6),x.addScaledVector(E,-230*st).multiplyScalar(Math.exp(-st*11)),E.addScaledVector(x,st),L.addScaledVector(T,-190*st).multiplyScalar(Math.exp(-st*13)),T.addScaledVector(L,st),N.tick(st)}function ut(st,I){return N.live||q.copy(e.g.quaternion),N.start(st,I)}let Y={lunge:tt,sweep:B,bluff:G},et=tt;function at(st,I){et=Y[st],$.set(...I.at).sub(c),O.pose=I}function B({side:st,reach:I,t:S,R:K,a:nt,e0:it,hit:rt,man:Mt}){let lt=ot(K*.5,K*.8,S)*(1-ot(.35,.85,it));R.side=st,R.up=ot(K*.03,K*.66,S),R.back=0,R.sway=lt*(.07*Math.sin(S*7)-.16*ot(K-.24,K+.2,S));let Et=Math.min(1,Math.max(0,S-rt)/If);R.swing=it<1?it*I:1+Et*(2-Et),_.set(-1*st,1,-2.2).multiplyScalar(nt),Z(_),O.roll=.25*st*nt,w.copy(o).lerp(b.set(Mt.x,-3,20),nt*.7),O.jawTo=-.02,O.headRate=6}function tt(st){let{t:I,R:S,a:K,e0:nt,reach:it}=st;dt(st,it*nt*nt*nt*(.4+.6*nt),.06+.42*K+.28*ot(S-.2,S+.2,I))}function G(st){dt(st,st.reach*(1-(1-st.e0)**2.2),-.02),Tf(st,O,c,b)}function dt({side:st,t:I,R:S,a:K,hit:nt,contact:it},rt,Mt){let lt=O.pose;_.set(...lt.back).multiplyScalar(K*(.72+.28*ot(S-.28,S,I))).lerp($,rt),_.x+=lt.bow*Math.sin(Math.PI*rt)+(it.x-lt.offset)*rt,Z(_),O.roll=Tt(0,lt.roll,K),w.copy(o).lerp(b.set(1.6*st,-1.2,32),ot(S*.3,nt-.1,I)),O.jawTo=Mt,O.headRate=9}function pt(st){if(et!==B)return;let I=Math.min(1,st/If);R.sway=0,R.swing=Tt(O.fromSwing,2,I*(2-I)),R.back=.9*ot(.14,.4,st),R.up=1-ot(.16,.66,st)}function mt(st,I,S){let K=1-Math.exp(-st*6.5),nt=1-ot(I*.2,I,st),it=-S;_.set(1.5+.6*(it>0),2.3,-3.4).multiplyScalar(nt),_.x+=Math.sin(st*9)*.55*Math.exp(-st*2.2),_.y+=Math.sin(st*7+1)*.4*Math.exp(-st*2),l.x=Tt(O.from.x,_.x,K)+T.x,l.y=Tt(O.from.y,_.y,K)+T.y,l.z=Tt(O.from.z,_.z,K)+T.z}function yt(st,I){let S=1-ot(0,.62,st),K=O.time-st*D;for(;k<u.length-1&&u[k].t>K;)k++;let nt=u[k]||l,it=u[Math.max(0,k-1)]||nt,rt=it.t>nt.t?Math.min(1,Math.max(0,(K-nt.t)/(it.t-nt.t))):0,Mt=Math.exp(-(((st-O.dentS)/.12)**2));return h.set(Tt(nt.x,it.x,rt)*S+E.x*Mt,Tt(nt.y,it.y,rt)*S+E.y*Mt,Tt(nt.z,it.z,rt)*S+E.z*Mt),N.live?h.add(N.at(st,I,h)):h}function Yt(st,I,{time:S,tilt:K,delay:nt}){for(D=nt,O.time=S,u.unshift({t:S,x:l.x,y:l.y,z:l.z});u.length>2&&u[u.length-2].t<S-.6;)u.pop();k=0,R.tick(),i.update(S,yt,1-.75*N.down,N.live?N.roll:void 0,R),m.copy(i.p[0]),M.lerp(w,1-Math.exp(-st*O.headRate)),O.jawA=Tt(O.jawA,O.jawTo,1-Math.exp(-st*16));let it=Math.max(O.lidTo,N.down);H=Tt(H,it,1-Math.exp(-I*(it>Math.max(0,H)?60:7))),p.copy(M).sub(m).normalize(),y.copy(i.t[0]).multiplyScalar(.18).addScaledVector(p,1).normalize(),C=Tt(C,K?O.roll:0,1-Math.exp(-st*6)),f.set(.16+.06*Math.sin(S*.7)+C,1,0),d.crossVectors(f,y).normalize(),f.crossVectors(y,d),v.makeBasis(d,f,y),g.setFromRotationMatrix(v);let rt=1-Math.exp(-st*O.headRate*2.2);N.live?e.g.quaternion.copy(q.slerp(g,rt)).multiply(N.turn):e.g.quaternion.slerp(g,rt),S<.05&&e.g.quaternion.copy(g),e.g.position.copy(m).addScaledVector(y,e.spec.seat);let{scale:Mt}=e.spec;e.g.scale.setScalar(Mt),e.jaw.rotation.x=Math.min(1.05,O.jawA*(1-N.down)+N.jaw)+.02*Math.sin(S*1.3),e.blink(H),e.g.updateMatrixWorld(!0),e.hair.update(st,S,e.g.matrixWorld,t.position,Mt);let lt=i.t[U-1];f.set(lt.y,-lt.x,0),A.multiplyScalar(.3).addScaledVector(f,f.dot(A)<0?-1:1).normalize(),f.copy(A),d.crossVectors(f,lt).normalize(),a.makeBasis(d,f.crossVectors(lt,d),lt).setPosition(i.p[U-1]);let{lash:Et,hair:It}=r.art;s.mesh.renderOrder=R.near>t4?Et:It,s.update(st,S,a,t.position,1+.75*R.near),e.hairW.update(st,S,e.g.matrixWorld,t.position,Mt),e.hairJ.update(st,S,e.inner.matrixWorld,t.position,Mt)}return Object.assign(O,{motions:Object.keys(Y),hurts:N.names,flinch:ut,rest:Q,remember:V,prepare:at,attack:st=>et(st),spring:Ut,recede:pt,setOff:Z,thrown:mt,update:Yt})}var If,t4,Af=jt(()=>{Qt();Se();Ef();Rf();bf();If=.17,t4=.3});var Nf,kf=jt(()=>{Nf="./a/dragon-2BQLBFOB.jpg"});var Of,Lf=jt(()=>{Of="./a/dragon-SHVIBO7M.bin"});var Cf,qf=jt(()=>{Cf={upper:{p:[0,39680],n:[79360,39680],u:[119040,19840],i:[158720,45e3]},horns:{p:[248720,9724],n:[268168,9724],u:[277892,4862],i:[287616,10800]},teethU:{p:[309216,5904],n:[321024,5904],u:[326928,2952],i:[332832,5100]},jaw:{p:[343032,11504],n:[366040,11504],u:[377544,5752],i:[389048,13800]},teethL:{p:[416648,4500],n:[425648,4500],u:[430148,2250],i:[434648,3900]},tongue:{p:[442448,1268],n:[444984,1268],u:[446252,634],i:[447520,1380]}}});var Gf={};Re(Gf,{eye:()=>U4,gaze:()=>s4,glow:()=>a4,hinge:()=>o4,lid:()=>u4,mesh:()=>Of,meta:()=>Cf,scale:()=>c4,seat:()=>l4,skin:()=>Nf,slit:()=>r4,strands:()=>h4});function h4(){let n=[],t=[],e=[],i=5,U=()=>(i=i*16807%2147483647)/2147483647;for(let s of[-1,1]){for(let r=0;r<30;r++){let c=r/5|0,o=Math.min(1,(c+.5)/6+(r%5-2)*.022),l=.52-o*.72,u=-.42-.22*U()+.12*Math.sin(o*3),h=(.18+.3*Math.sin(o*2.4))*s;n.push({p:[h,l,u],d:[s*(.34+.28*(c*.618%1)+.05*U()),.46-o*.82+.05*U(),-.95],len:(r%5===2?1.95:1.15+.5*U())*(1.05-.3*o),w:.1+.04*U(),wave:.3,bend:[0,.16,0],stiff:1.7,kind:0,seed:U()})}for(let r=0;r<6;r++)n.push({p:[s*(.3+.052*r),.43+.045*r,.24-.085*r],d:[s*.45,.62,-.6],len:.5+.22*U(),w:.046,wave:.12,bend:[0,0,0],stiff:2,kind:0,seed:U()});for(let r=0;r<9;r++)n.push({p:[s*(.43-.012*r),-.03-.028*r,-.22+.085*r],d:[s*.5,-.4,-.78],len:.62+.34*U(),w:.05,wave:.16,bend:[0,-.1,0],stiff:1.5,kind:0,seed:U()});let a=(r,c,o,l,u,h,p,g)=>{for(let v=0;v<c;v++){let d=(v+.15+.7*U())/c*(r.length-1),f=Math.min(r.length-2,d|0),y=d-f,m=[0,1,2].map(w=>r[f][w]+(r[f+1][w]-r[f][w])*y),M=Math.sin(Math.PI*Math.min(1,.25+.75*v/c));g.push({p:[m[0]*s,m[1],m[2]],d:[s*(o+.3*U()),l+.5*(U()-.5),u+.3*(U()-.5)],len:h*(.6+.6*U())*(.55+.6*M),w:p*(.8+.5*U()),wave:.04,bend:[0,.25*(U()-.3),-.2],stiff:14,kind:3,seed:U()})}};a([[.33,.1,.46],[.45,.09,.2],[.52,.06,-.06],[.52,.03,-.3]],11,.75,.1,-.75,.34,.03,n),a([[.4,-.05,.36],[.46,-.03,.14],[.5,-.1,-.1],[.5,-.13,-.26]],9,.75,-.25,-.75,.3,.028,n),a([[.44,.52,.02],[.36,.47,.24],[.24,.4,.4],[.14,.35,.5]],8,.3,.85,-.4,.2,.026,n),a([[.21,-.31,.8],[.31,-.33,.42],[.41,-.28,.1],[.44,-.18,-.12]],13,.62,-.45,-.65,.34,.03,t),e.push({p:[s*.3,.092,1.165],d:[s*.95,.34,.22],len:2.45,w:.024,wave:.75,bend:[s*-.12,-.75,-1.2],stiff:.8,kind:1,seed:.3+.4*(s>0)})}for(let s=0;s<9;s++){let a=s/8*2-1;t.push({p:[a*.14,-.32,1.04-.16*Math.abs(a)-.08*U()],d:[a*.35,-.95,-.3],len:.52+.3*(1-Math.abs(a))+.1*U(),w:.04,wave:.22,bend:[0,0,-.35],stiff:1.1,kind:0,seed:U()})}return{roots:n,beard:t,whisk:e}}var U4,s4,r4,a4,o4,c4,l4,u4,Hf=jt(()=>{kf();Lf();qf();U4=[.292,.232,.302,.146],s4=[.55,.74],r4=0,a4=[.285,.235,.42],o4=[0,-.04,-.16],c4=1.72,l4=.25,u4={open:.02,shut:.97,yaw:.72,tilt:.42,side:0,kind:4}});var Pf,Df=jt(()=>{Pf="./a/face-QGNGBHUQ.jpg"});var zf,Vf=jt(()=>{zf="./a/face-NQAJYFLJ.bin"});var Kf,Zf=jt(()=>{Kf={upper:{p:[0,40580],n:[81160,40580],u:[121740,20290],i:[162320,48e3]},teethU:{p:[258320,5844],n:[270008,5844],u:[275852,2922],i:[281696,5100]},jaw:{p:[291896,12592],n:[317080,12592],u:[329672,6296],i:[342264,13800]},teethL:{p:[369864,4288],n:[378440,4288],u:[382728,2144],i:[387016,3900]},tongue:{p:[394816,1144],n:[397104,1144],u:[398248,572],i:[399392,1380]}}});var Jf={};Re(Jf,{eye:()=>m4,gaze:()=>g4,glow:()=>y4,hinge:()=>M4,lid:()=>w4,mesh:()=>zf,meta:()=>Kf,scale:()=>x4,seat:()=>E4,skin:()=>Pf,slit:()=>v4,strands:()=>$4});function $4(){let n=[],t=[],e=5,i=()=>(e=e*16807%2147483647)/2147483647;for(let U of[-1,1])for(let s=0;s<40;s++){let a=Math.min(1,((s/5|0)+.5)/8+(s%5-2)*.02),r=a*1.9;n.push({p:[U*.4*Math.sin(r),.33+.47*Math.cos(r),.16-.38*a-.1*i()],d:[U*(.3+.55*Math.sin(r)+.08*i()),.75*Math.cos(r)+.1,-.95],len:(s%5===2?2.1:1.3+.5*i())*(1.05-.2*a),w:.11+.04*i(),wave:.3,bend:[0,.1,0],stiff:1.6,kind:0,seed:i()})}for(let U=0;U<11;U++){let s=U/5-1;t.push({p:[s*.15,-.66+.05*s*s,.44-.12*Math.abs(s)-.05*i()],d:[s*.25,-1,-.12],len:1+.6*(1-Math.abs(s))+.15*i(),w:.07,wave:.22,bend:[0,0,-.3],stiff:1.1,kind:0,seed:i()})}return{roots:n,beard:t,whisk:[]}}var m4,g4,v4,y4,M4,x4,E4,w4,Bf=jt(()=>{Df();Vf();Zf();m4=[.18,.155,.35,.165],g4=[.1,.99],v4=1,y4=[.18,.155,.52],M4=[0,-.06,-.06],x4=2.02,E4=.6,w4={open:-1,shut:1.57,yaw:0,tilt:0,side:1,kind:5}});var _4,Bo=jt(()=>{_4=ue({"./heads/dragon.js":()=>Promise.resolve().then(()=>(Hf(),Gf)),"./heads/face.js":()=>Promise.resolve().then(()=>(Bf(),Jf))})});var Yf={};Re(Yf,{assemble:()=>R4,headOf:()=>S4,makeMotion:()=>Ff});function R4(n,t){let e=new kr,i=gf(),U=hf(e,n,t,i),s=pf(n,t,i),a=[];for(let o=0;o<9;o++){let l=o/8*2-1;a.push({p:[.02*l,.05*l,.25],d:[.25*l,.62*l,-1],len:1.9-.9*Math.abs(l),w:.105-.03*Math.abs(l),wave:.5,bend:[0,.25*l,0],stiff:.8,kind:2,seed:o*.618%1})}let r=new Zn(n,a,t);return{spine:e,body:U,head:s,eye:o=>o.set(...s.spec.glow).applyMatrix4(s.g.matrixWorld),tail:r,tailM:new xe,N:Wt,wear:o=>vf(i,o,{spine:e,head:s,tail:r})}}var S4,Qf=jt(()=>{Qt();Rr();gs();ff();mf();yf();Af();Bo();S4=n=>_4(`./heads/${n}.js`)});var Wf=cn((Hw,T4)=>{T4.exports="./a/swordsman-SINIJVU2.jpg"});var Xf=cn((Vw,b4)=>{b4.exports={parts:{headA:{box:[582,500,831,709],uv:[.7526,.69264,.8431,.81926],grid:[4,4]},torsoA:{box:[631,625,995,957],uv:[.68424,.38528,.81706,.58658],grid:[6,6]},skirtA:{box:[323,868,1120,1438],uv:[.5638,.00649,.85417,.35173],grid:[9,8]},legL:{box:[486,1236,695,1572],uv:[.60417,.38528,.68034,.58874],grid:[2,5]},legR:{box:[924,1236,1105,1573],uv:[.53451,.38528,.60026,.58983],grid:[2,5]},armRA1:{box:[856,597,1084,788],uv:[.91276,.69264,.99609,.80844],grid:[3,5]},armRA2:{box:[1006,566,1127,673],uv:[.32422,.87987,.36849,.94481],grid:[2,3]},handRA:{box:[1090,540,1156,607],uv:[.52995,.87987,.55404,.921],grid:[1,1]},armLA1:{box:[565,718,795,957],uv:[.45768,.69264,.54167,.83766],grid:[3,5]},armLA2:{box:[543,864,665,1008],uv:[.09505,.87987,.13932,.96753],grid:[2,3]},handLA:{box:[541,978,603,1059],uv:[.4388,.87987,.46159,.92857],grid:[1,1]},headD:{box:[698,697,937,885],uv:[.00391,.87987,.09115,.99351],grid:[4,4]},torsoD:{box:[546,811,996,1109],uv:[.00391,.69264,.16797,.87338],grid:[6,6]},skirtD:{box:[430,1076,1099,1573],uv:[.00391,.38528,.24805,.68615],grid:[6,6]},armRD1:{box:[824,864,1089,1119],uv:[.35742,.69264,.45378,.8474],grid:[3,5]},armRD2:{box:[1021,906,1163,1031],uv:[.18424,.87987,.23633,.95563],grid:[2,3]},handRD:{box:[1122,866,1210,951],uv:[.40299,.87987,.4349,.93182],grid:[1,1]},armLD1:{box:[407,896,627,1334],uv:[.25195,.38528,.33203,.65043],grid:[3,6]},armLD2:{box:[415,1236,515,1507],uv:[.23307,.69264,.26953,.85714],grid:[2,4]},headH:{box:[577,410,873,645],uv:[.54557,.69264,.65365,.8355],grid:[4,4]},torsoH:{box:[662,560,995,881],uv:[.82096,.38528,.94206,.58009],grid:[6,6]},skirtH:{box:[272,830,1081,1425],uv:[.26497,.00649,.5599,.36688],grid:[9,8]},armRH1:{box:[876,482,1095,745],uv:[.27344,.69264,.35352,.85173],grid:[3,5]},armRH2:{box:[960,427,1055,550],uv:[.24023,.87987,.27474,.95455],grid:[2,3]},handRH:{box:[953,380,1023,461],uv:[.46549,.87987,.49089,.92857],grid:[1,1]},armLH1:{box:[756,442,926,635],uv:[.84701,.69264,.90885,.80952],grid:[3,5]},armLH2:{box:[848,395,962,515],uv:[.27865,.87987,.32031,.95238],grid:[2,3]},handLH:{box:[892,348,978,417],uv:[.49479,.87987,.52604,.92208],grid:[1,1]},headI:{box:[597,328,847,557],uv:[.65755,.69264,.7487,.83117],grid:[4,4]},torsoI:{box:[591,505,964,849],uv:[.39453,.38528,.5306,.59416],grid:[6,6]},skirtI:{box:[297,801,1003,1415],uv:[.00391,.00649,.26107,.37879],grid:[9,8]},armRI1:{box:[846,606,1003,903],uv:[.17188,.69264,.22917,.87229],grid:[3,6]},armRI2:{box:[914,821,1016,957],uv:[.14323,.87987,.18034,.96212],grid:[2,3]},handRI:{box:[960,918,1033,1022],uv:[.3724,.87987,.39909,.94264],grid:[1,1]},armLI:{box:[575,616,725,1e3],uv:[.33594,.38528,.39062,.61797],grid:[2,5]}},bodies:{after:{tag:"A",hip:[868,890],neck:[790,672],armR:[925,705],armL:[735,770]},hit:{tag:"H",hip:[862,850],neck:[822,600],armR:[940,640],armL:[815,575]},idle:{tag:"I",hip:[778,818],neck:[782,528],armR:[892,650],armL:[660,660]},down:{tag:"D",kneel:!0,hip:[712,1078],neck:[828,842],armR:[880,930],armL:[590,960]}},arms:{up:{parts:["armRA1","armRA2","handRA"],held:58,at:[925,705],elbow:[1048,634],wrist:[1108,583],grip:[1130,572]},long:{parts:["armRI1","armRI2","handRI"],held:-52,at:[892,650],elbow:[952,858],wrist:[990,944],grip:[998,978]},over:{parts:["armRH1","armRH2","handRH"],held:159,at:[945,640],elbow:[1016,506],wrist:[992,438],grip:[988,412]},prop:{parts:["armRD1","armRD2","handRD"],held:-90,at:[885,935],elbow:[1062,984],wrist:[1146,928],grip:[1170,908]},low:{parts:["armLA1","armLA2","handLA"],held:0,at:[735,770],elbow:[618,922],wrist:[572,998],grip:[570,1030]},lift:{parts:["armLH1","armLH2","handLH"],held:159,at:[815,575],elbow:[888,474],wrist:[930,404],grip:[935,378]},hang:{parts:["armLD1","armLD2",null],held:0,at:[590,960],elbow:[478,1275],wrist:[455,1385],grip:[450,1440]},tuck:{parts:["armLI",null,null],held:0,at:[660,660],elbow:[620,900],wrist:[615,960],grip:[615,985]}},foot:{L:[558,1568],R:[985,1568],kneeL:[600,1380],kneeR:[1008,1380]}}});var jf=cn((Kw,I4)=>{I4.exports="./a/jian-ORTI6VK7.jpg"});var td=cn((Yw,F4)=>{F4.exports={size:[740,130],grip:[68,62]}});var ed=cn((Xw,A4)=>{A4.exports="./a/glyph-MBMU3P6S.png"});var nd=cn((jw,k4)=>{k4.exports="./a/glyph-RC5YDF7U.png"});var id=cn((t$,N4)=>{N4.exports="./a/glyph-7FGRH4YE.png"});var Ud=cn((i$,L4)=>{L4.exports={w:2048,h:1620,g:{"\u80FD@150":[8,8,168,183],"\u5999@150":[182,8,168,183],"\u795E@150":[356,8,168,183],"\u9038@150":[530,8,168,183],"\u6B98@150":[704,8,168,183],"\u4E00@150":[878,8,168,183],"\u528D@150":[1052,8,168,183],"\u65B7@150":[1226,8,168,183],"\u96F2@150":[1400,8,168,183],"\u758A@150":[1574,8,168,183],"\u6D6A@150":[1748,8,168,183],"\u4E09@150":[8,197,168,183],"\u91CD@150":[182,197,168,183],"\u958B@150":[356,197,168,183],"\u5929@150":[530,197,168,183],"\u3007@110":[704,197,126,134],"\u4E00@110":[836,197,126,134],"\u4E8C@110":[968,197,126,134],"\u4E09@110":[1100,197,126,134],"\u56DB@110":[1232,197,126,134],"\u4E94@110":[1364,197,126,134],"\u516D@110":[1496,197,126,134],"\u4E03@110":[1628,197,126,134],"\u516B@110":[1760,197,126,134],"\u4E5D@110":[1892,197,126,134],"\u5341@110":[8,386,126,134],"\u767E@110":[140,386,126,134],"\u53E4@90":[272,386,105,109],"\u4F86@90":[383,386,105,109],"\u5F81@90":[494,386,105,109],"\u6230@90":[605,386,105,109],"\u5E7E@90":[716,386,105,109],"\u4EBA@90":[827,386,105,109],"\u56DE@90":[938,386,105,109],"\u51FA@90":[1049,386,105,109],"\u5E2B@90":[1160,386,105,109],"\u672A@90":[1271,386,105,109],"\u6377@90":[1382,386,105,109],"\u8EAB@90":[1493,386,105,109],"\u5148@90":[1604,386,105,109],"\u6B7B@90":[1715,386,105,109],"\u731B@90":[1826,386,105,109],"\u5FD7@90":[8,526,105,109],"\u56FA@90":[119,526,105,109],"\u5E38@90":[230,526,105,109],"\u5728@90":[341,526,105,109],"\u6372@90":[452,526,105,109],"\u571F@90":[563,526,105,109],"\u91CD@90":[674,526,105,109],"\u53EF@90":[785,526,105,109],"\u77E5@90":[896,526,105,109],"\u9189@90":[1007,526,105,109],"\u81E5@90":[1118,526,105,109],"\u6C99@90":[1229,526,105,109],"\u5834@90":[1340,526,105,109],"\u541B@90":[1451,526,105,109],"\u83AB@90":[1562,526,105,109],"\u7B11@90":[1673,526,105,109],"\u9577@90":[1784,526,105,109],"\u98A8@90":[1895,526,105,109],"\u7834@90":[8,641,105,109],"\u6D6A@90":[119,641,105,109],"\u6703@90":[230,641,105,109],"\u6709@90":[341,641,105,109],"\u6642@90":[452,641,105,109],"\u8F15@90":[563,641,105,109],"\u821F@90":[674,641,105,109],"\u5DF2@90":[785,641,105,109],"\u904E@90":[896,641,105,109],"\u842C@90":[1007,641,105,109],"\u5C71@90":[1118,641,105,109],"\u67F3@90":[1229,641,105,109],"\u6697@90":[1340,641,105,109],"\u82B1@90":[1451,641,105,109],"\u660E@90":[1562,641,105,109],"\u53C8@90":[1673,641,105,109],"\u4E00@90":[1784,641,105,109],"\u6751@90":[1895,641,105,109],"\u76F4@90":[8,756,105,109],"\u6302@90":[119,756,105,109],"\u96F2@90":[230,756,105,109],"\u5E06@90":[341,756,105,109],"\u6FDF@90":[452,756,105,109],"\u6EC4@90":[563,756,105,109],"\u6D77@90":[674,756,105,109],"\u6625@90":[785,756,105,109],"\u5F97@90":[896,756,105,109],"\u610F@90":[1007,756,105,109],"\u99AC@90":[1118,756,105,109],"\u8E44@90":[1229,756,105,109],"\u75BE@90":[1340,756,105,109],"\u88CF@90":[1451,756,105,109],"\u6311@90":[1562,756,105,109],"\u71C8@90":[1673,756,105,109],"\u770B@90":[1784,756,105,109],"\u528D@90":[1895,756,105,109],"\u4E8B@90":[8,871,105,109],"\u4E86@90":[119,871,105,109],"\u62C2@90":[230,871,105,109],"\u8863@90":[341,871,105,109],"\u53BB@90":[452,871,105,109],"\u9EC3@90":[563,871,105,109],"\u767E@90":[674,871,105,109],"\u7A7F@90":[785,871,105,109],"\u91D1@90":[896,871,105,109],"\u7532@90":[1007,871,105,109],"\u98AF@90":[1118,871,105,109],"\u6C93@90":[1229,871,105,109],"\u5982@90":[1340,871,105,109],"\u6D41@90":[1451,871,105,109],"\u661F@90":[1562,871,105,109],"\u6C23@90":[1673,871,105,109],"\u541E@90":[1784,871,105,109],"\u91CC@90":[1895,871,105,109],"\u864E@90":[8,986,105,109],"\u971C@90":[119,986,105,109],"\u5BD2@90":[230,986,105,109],"\u5341@90":[341,986,105,109],"\u56DB@90":[452,986,105,109],"\u5DDE@90":[563,986,105,109],"\u7576@90":[674,986,105,109],"\u51CC@90":[785,986,105,109],"\u7D76@90":[896,986,105,109],"\u9802@90":[1007,986,105,109],"\u89BD@90":[1118,986,105,109],"\u8846@90":[1229,986,105,109],"\u5C0F@90":[1340,986,105,109],"\u738B@36":[1451,986,49,43],"\u7FF0@36":[1506,986,49,43],"\u300A@36":[1561,986,49,43],"\u6DBC@36":[1616,986,49,43],"\u5DDE@36":[1671,986,49,43],"\u8A5E@36":[1726,986,49,43],"\u300B@36":[1781,986,49,43],"\u675C@36":[1836,986,49,43],"\u752B@36":[1891,986,49,43],"\u8700@36":[1946,986,49,43],"\u76F8@36":[8,1101,49,43],"\u9676@36":[63,1101,49,43],"\u6DF5@36":[118,1101,49,43],"\u660E@36":[173,1101,49,43],"\u8B80@36":[228,1101,49,43],"\u5C71@36":[283,1101,49,43],"\u6D77@36":[338,1101,49,43],"\u7D93@36":[393,1101,49,43],"\u7267@36":[448,1101,49,43],"\u984C@36":[503,1101,49,43],"\u70CF@36":[558,1101,49,43],"\u6C5F@36":[613,1101,49,43],"\u4EAD@36":[668,1101,49,43],"\u674E@36":[723,1101,49,43],"\u767D@36":[778,1101,49,43],"\u884C@36":[833,1101,49,43],"\u8DEF@36":[888,1101,49,43],"\u96E3@36":[943,1101,49,43],"\u65E9@36":[998,1101,49,43],"\u767C@36":[1053,1101,49,43],"\u5E1D@36":[1108,1101,49,43],"\u57CE@36":[1163,1101,49,43],"\u9678@36":[1218,1101,49,43],"\u6E38@36":[1273,1101,49,43],"\u904A@36":[1328,1101,49,43],"\u897F@36":[1383,1101,49,43],"\u6751@36":[1438,1101,49,43],"\u5B5F@36":[1493,1101,49,43],"\u90CA@36":[1548,1101,49,43],"\u767B@36":[1603,1101,49,43],"\u79D1@36":[1658,1101,49,43],"\u5F8C@36":[1713,1101,49,43],"\u8F9B@36":[1768,1101,49,43],"\u68C4@36":[1823,1101,49,43],"\u75BE@36":[1878,1101,49,43],"\u7834@36":[1933,1101,49,43],"\u9663@36":[1988,1101,49,43],"\u5B50@36":[8,1150,49,43],"\u4FE0@36":[63,1150,49,43],"\u5BA2@36":[118,1150,49,43],"\u660C@36":[173,1150,49,43],"\u9F61@36":[228,1150,49,43],"\u5F9E@36":[283,1150,49,43],"\u8ECD@36":[338,1150,49,43],"\u6C38@36":[393,1150,49,43],"\u9047@36":[448,1150,49,43],"\u6A02@36":[503,1150,49,43],"\u8CAB@36":[558,1150,49,43],"\u4F11@36":[613,1150,49,43],"\u737B@36":[668,1150,49,43],"\u9322@36":[723,1150,49,43],"\u5C1A@36":[778,1150,49,43],"\u7236@36":[833,1150,49,43],"\u671B@36":[888,1150,49,43],"\u5DBD@36":[943,1150,49,43],"\u5F62@36":[998,1150,49,43],"\u9752@36":[1053,1150,49,43],"\u9EC3@36":[1108,1150,49,43],"\u8D64@36":[1163,1150,49,43],"\u9ED1@36":[1218,1150,49,43],"\u4E00@36":[1273,1150,49,43],"\u8AAC@36":[1328,1150,49,43],"\u8EAB@36":[1383,1150,49,43],"\u9996@36":[1438,1150,49,43],"\u5C45@36":[1493,1150,49,43],"\u5185@36":[1548,1150,49,43],"\u5357@36":[1603,1150,49,43],"\u5883@36":[1658,1150,49,43],"\u7280@36":[1713,1150,49,43],"\u725B@36":[1768,1150,49,43],"\u4E4B@36":[1823,1150,49,43],"\u80FD@36":[1878,1150,49,43],"\u53E3@36":[1933,1150,49,43],"\u541E@36":[1988,1150,49,43],"\u8C61@36":[8,1199,49,43],"\u4E09@36":[63,1199,49,43],"\u5E74@36":[118,1199,49,43],"\u624D@36":[173,1199,49,43],"\u5410@36":[228,1199,49,43],"\u51FA@36":[283,1199,49,43],"\u9AA8@36":[338,1199,49,43],"\u7528@36":[393,1199,49,43],"\u541B@36":[448,1199,49,43],"\u670D@36":[503,1199,49,43],"\u98DF@36":[558,1199,49,43],"\u5FC3@36":[613,1199,49,43],"\u8179@36":[668,1199,49,43],"\u7121@36":[723,1199,49,43],"\u75C5@36":[778,1199,49,43],"\u5931\u65BC\u541E\u8C61@50":[833,1199,220,61],"\u5931\u65BC\u6372\u5C3E@50":[1059,1199,220,61],"\u5931\u65BC\u4F6F\u541E@50":[1285,1199,220,61],"\u5DF4@50":[1511,1199,64,61],"\u86C7@50":[1581,1199,64,61],"\u300A@50":[1651,1199,64,61],"\u6D77@50":[1721,1199,64,61],"\u5185@50":[1791,1199,64,61],"\u5357@50":[1861,1199,64,61],"\u7D93@50":[1931,1199,64,61],"\u300B@50":[8,1266,64,61],"\u751F\u6B7B\u53EA\u9694@50":[78,1266,220,61],"\u6B64\u6230\u53EA\u7528@50":[304,1266,220,61],"\u8207\u5B83\u76F8\u6301@50":[530,1266,220,61],"\u96E2\u52DD\u53EA\u5DEE@50":[756,1266,220,61],"\u79D2@50":[982,1266,64,61],"\u62DB@50":[1052,1266,64,61],"\u5169@50":[1122,1266,64,61],"0@50":[1192,1266,53,61],"1@50":[1251,1266,53,61],"2@50":[1310,1266,53,61],"3@50":[1369,1266,53,61],"4@50":[1428,1266,53,61],"5@50":[1487,1266,53,61],"6@50":[1546,1266,53,61],"7@50":[1605,1266,53,61],"8@50":[1664,1266,53,61],"9@50":[1723,1266,53,61],".@50":[1782,1266,33,61],"\u5C71\u6D77\u7D93\u5716\u9451@50":[8,1333,272,61],"\u9918\u4E00\u7532@50":[286,1333,168,61],"\u9918\u4E8C\u7532@50":[460,1333,168,61],"\u9918\u4E09\u7532@50":[634,1333,168,61],"\u9918\u56DB\u7532@50":[808,1333,168,61],"\u9918\u4E94\u7532@50":[982,1333,168,61],"\u9918\u516D\u7532@50":[1156,1333,168,61],"\u7532\u7834@50":[1330,1333,116,61],"\u80FD@50":[1452,1333,64,61],"\u5999@50":[1522,1333,64,61],"\u795E@50":[1592,1333,64,61],"\u9038@50":[1662,1333,64,61],"\u6B98@50":[1732,1333,64,61],"\u54C1@50":[1802,1333,64,61],"\u3007@50":[1872,1333,64,61],"\u4E00@50":[1942,1333,64,61],"\u4E8C@50":[8,1400,64,61],"\u4E09@50":[78,1400,64,61],"\u56DB@50":[148,1400,64,61],"\u4E94@50":[218,1400,64,61],"\u516D@50":[288,1400,64,61],"\u4E03@50":[358,1400,64,61],"\u516B@50":[428,1400,64,61],"\u4E5D@50":[498,1400,64,61],"\u5341@50":[568,1400,64,61],"\u767E@50":[638,1400,64,61],"\u5206@50":[708,1400,64,61],"\u518D\u5F97@50":[778,1400,116,61],"\u5165@50":[900,1400,64,61],"\u6EFF\u767E@50":[970,1400,116,61],"\u7121\u53EF\u5FA9\u52A0@50":[1092,1400,220,61],"\u4E00\u62DB\u4E0D\u5931 \u4FBF\u5165\u9038\u54C1@50":[1318,1400,449,61],"\u518D\u4F86\u4E00\u5C40@50":[1773,1400,220,61],"\u4E0B\u4E00\u96BB@50":[8,1467,168,61],"\u5716\u9451@50":[182,1467,116,61],"\u65B0\u5165\u5716\u9451@50":[304,1467,220,61],"\u5DF4\u86C7@50":[530,1467,116,61],"\u6D77\u5185\u5357\u7D93@50":[652,1467,220,61],"\u7D76@58":[878,1467,72,70],"\u96AA@58":[956,1467,72,70],"\u5E73@58":[1034,1467,72,70],"\u5931@58":[1112,1467,72,70],"\u672A\u6210@58":[1190,1467,132,70],"\u9EDE\u65E9\u4E86@58":[1328,1467,192,70],"\u9EDE\u9072\u4E86@58":[1526,1467,192,70],"\u9EDE\u504F@58":[1724,1467,132,70],"\u5283\u932F@56":[1862,1467,128,68],"\u592A\u6162@56":[8,1543,128,68],"\u9EDE\u504F@56":[142,1543,128,68]}}});var sd=cn((U$,O4)=>{O4.exports={w:2048,h:1620,g:{"\u80FD@150":[8,8,168,183],"\u5999@150":[182,8,168,183],"\u795E@150":[356,8,168,183],"\u9038@150":[530,8,168,183],"\u6B98@150":[704,8,168,183],"\u4E00@150":[878,8,168,183],"\u528D@150":[1052,8,168,183],"\u65B7@150":[1226,8,168,183],"\u96F2@150":[1400,8,168,183],"\u758A@150":[1574,8,168,183],"\u6D6A@150":[1748,8,168,183],"\u4E09@150":[8,197,168,183],"\u91CD@150":[182,197,168,183],"\u958B@150":[356,197,168,183],"\u5929@150":[530,197,168,183],"\u3007@110":[704,197,126,134],"\u4E00@110":[836,197,126,134],"\u4E8C@110":[968,197,126,134],"\u4E09@110":[1100,197,126,134],"\u56DB@110":[1232,197,126,134],"\u4E94@110":[1364,197,126,134],"\u516D@110":[1496,197,126,134],"\u4E03@110":[1628,197,126,134],"\u516B@110":[1760,197,126,134],"\u4E5D@110":[1892,197,126,134],"\u5341@110":[8,386,126,134],"\u767E@110":[140,386,126,134],"\u53E4@90":[272,386,105,109],"\u4F86@90":[383,386,105,109],"\u5F81@90":[494,386,105,109],"\u6230@90":[605,386,105,109],"\u5E7E@90":[716,386,105,109],"\u4EBA@90":[827,386,105,109],"\u56DE@90":[938,386,105,109],"\u51FA@90":[1049,386,105,109],"\u5E2B@90":[1160,386,105,109],"\u672A@90":[1271,386,105,109],"\u6377@90":[1382,386,105,109],"\u8EAB@90":[1493,386,105,109],"\u5148@90":[1604,386,105,109],"\u6B7B@90":[1715,386,105,109],"\u731B@90":[1826,386,105,109],"\u5FD7@90":[8,526,105,109],"\u56FA@90":[119,526,105,109],"\u5E38@90":[230,526,105,109],"\u5728@90":[341,526,105,109],"\u6372@90":[452,526,105,109],"\u571F@90":[563,526,105,109],"\u91CD@90":[674,526,105,109],"\u53EF@90":[785,526,105,109],"\u77E5@90":[896,526,105,109],"\u9189@90":[1007,526,105,109],"\u81E5@90":[1118,526,105,109],"\u6C99@90":[1229,526,105,109],"\u5834@90":[1340,526,105,109],"\u541B@90":[1451,526,105,109],"\u83AB@90":[1562,526,105,109],"\u7B11@90":[1673,526,105,109],"\u9577@90":[1784,526,105,109],"\u98A8@90":[1895,526,105,109],"\u7834@90":[8,641,105,109],"\u6D6A@90":[119,641,105,109],"\u6703@90":[230,641,105,109],"\u6709@90":[341,641,105,109],"\u6642@90":[452,641,105,109],"\u8F15@90":[563,641,105,109],"\u821F@90":[674,641,105,109],"\u5DF2@90":[785,641,105,109],"\u904E@90":[896,641,105,109],"\u842C@90":[1007,641,105,109],"\u5C71@90":[1118,641,105,109],"\u67F3@90":[1229,641,105,109],"\u6697@90":[1340,641,105,109],"\u82B1@90":[1451,641,105,109],"\u660E@90":[1562,641,105,109],"\u53C8@90":[1673,641,105,109],"\u4E00@90":[1784,641,105,109],"\u6751@90":[1895,641,105,109],"\u76F4@90":[8,756,105,109],"\u6302@90":[119,756,105,109],"\u96F2@90":[230,756,105,109],"\u5E06@90":[341,756,105,109],"\u6FDF@90":[452,756,105,109],"\u6EC4@90":[563,756,105,109],"\u6D77@90":[674,756,105,109],"\u6625@90":[785,756,105,109],"\u5F97@90":[896,756,105,109],"\u610F@90":[1007,756,105,109],"\u99AC@90":[1118,756,105,109],"\u8E44@90":[1229,756,105,109],"\u75BE@90":[1340,756,105,109],"\u88CF@90":[1451,756,105,109],"\u6311@90":[1562,756,105,109],"\u71C8@90":[1673,756,105,109],"\u770B@90":[1784,756,105,109],"\u528D@90":[1895,756,105,109],"\u4E8B@90":[8,871,105,109],"\u4E86@90":[119,871,105,109],"\u62C2@90":[230,871,105,109],"\u8863@90":[341,871,105,109],"\u53BB@90":[452,871,105,109],"\u9EC3@90":[563,871,105,109],"\u767E@90":[674,871,105,109],"\u7A7F@90":[785,871,105,109],"\u91D1@90":[896,871,105,109],"\u7532@90":[1007,871,105,109],"\u98AF@90":[1118,871,105,109],"\u6C93@90":[1229,871,105,109],"\u5982@90":[1340,871,105,109],"\u6D41@90":[1451,871,105,109],"\u661F@90":[1562,871,105,109],"\u6C23@90":[1673,871,105,109],"\u541E@90":[1784,871,105,109],"\u91CC@90":[1895,871,105,109],"\u864E@90":[8,986,105,109],"\u971C@90":[119,986,105,109],"\u5BD2@90":[230,986,105,109],"\u5341@90":[341,986,105,109],"\u56DB@90":[452,986,105,109],"\u5DDE@90":[563,986,105,109],"\u7576@90":[674,986,105,109],"\u51CC@90":[785,986,105,109],"\u7D76@90":[896,986,105,109],"\u9802@90":[1007,986,105,109],"\u89BD@90":[1118,986,105,109],"\u8846@90":[1229,986,105,109],"\u5C0F@90":[1340,986,105,109],"\u738B@36":[1451,986,49,43],"\u7FF0@36":[1506,986,49,43],"\u300A@36":[1561,986,49,43],"\u6DBC@36":[1616,986,49,43],"\u5DDE@36":[1671,986,49,43],"\u8A5E@36":[1726,986,49,43],"\u300B@36":[1781,986,49,43],"\u675C@36":[1836,986,49,43],"\u752B@36":[1891,986,49,43],"\u8700@36":[1946,986,49,43],"\u76F8@36":[8,1101,49,43],"\u9676@36":[63,1101,49,43],"\u6DF5@36":[118,1101,49,43],"\u660E@36":[173,1101,49,43],"\u8B80@36":[228,1101,49,43],"\u5C71@36":[283,1101,49,43],"\u6D77@36":[338,1101,49,43],"\u7D93@36":[393,1101,49,43],"\u7267@36":[448,1101,49,43],"\u984C@36":[503,1101,49,43],"\u70CF@36":[558,1101,49,43],"\u6C5F@36":[613,1101,49,43],"\u4EAD@36":[668,1101,49,43],"\u674E@36":[723,1101,49,43],"\u767D@36":[778,1101,49,43],"\u884C@36":[833,1101,49,43],"\u8DEF@36":[888,1101,49,43],"\u96E3@36":[943,1101,49,43],"\u65E9@36":[998,1101,49,43],"\u767C@36":[1053,1101,49,43],"\u5E1D@36":[1108,1101,49,43],"\u57CE@36":[1163,1101,49,43],"\u9678@36":[1218,1101,49,43],"\u6E38@36":[1273,1101,49,43],"\u904A@36":[1328,1101,49,43],"\u897F@36":[1383,1101,49,43],"\u6751@36":[1438,1101,49,43],"\u5B5F@36":[1493,1101,49,43],"\u90CA@36":[1548,1101,49,43],"\u767B@36":[1603,1101,49,43],"\u79D1@36":[1658,1101,49,43],"\u5F8C@36":[1713,1101,49,43],"\u8F9B@36":[1768,1101,49,43],"\u68C4@36":[1823,1101,49,43],"\u75BE@36":[1878,1101,49,43],"\u7834@36":[1933,1101,49,43],"\u9663@36":[1988,1101,49,43],"\u5B50@36":[8,1150,49,43],"\u4FE0@36":[63,1150,49,43],"\u5BA2@36":[118,1150,49,43],"\u660C@36":[173,1150,49,43],"\u9F61@36":[228,1150,49,43],"\u5F9E@36":[283,1150,49,43],"\u8ECD@36":[338,1150,49,43],"\u6C38@36":[393,1150,49,43],"\u9047@36":[448,1150,49,43],"\u6A02@36":[503,1150,49,43],"\u8CAB@36":[558,1150,49,43],"\u4F11@36":[613,1150,49,43],"\u737B@36":[668,1150,49,43],"\u9322@36":[723,1150,49,43],"\u5C1A@36":[778,1150,49,43],"\u7236@36":[833,1150,49,43],"\u671B@36":[888,1150,49,43],"\u5DBD@36":[943,1150,49,43],"\u5F62@36":[998,1150,49,43],"\u9F8D@36":[1053,1150,49,43],"\u8EAB@36":[1108,1150,49,43],"\u6709@36":[1163,1150,49,43],"\u7FFC@36":[1218,1150,49,43],"\u898B@36":[1273,1150,49,43],"\u90ED@36":[1328,1150,49,43],"\u749E@36":[1383,1150,49,43],"\u6CE8@36":[1438,1150,49,43],"\u5C45@36":[1493,1150,49,43],"\u5927@36":[1548,1150,49,43],"\u8352@36":[1603,1150,49,43],"\u6771@36":[1658,1150,49,43],"\u5317@36":[1713,1150,49,43],"\u53BB@36":[1768,1150,49,43],"\u5357@36":[1823,1150,49,43],"\u65B9@36":[1878,1150,49,43],"\u80FD@36":[1933,1150,49,43],"\u84C4@36":[1988,1150,49,43],"\u6C34@36":[8,1199,49,43],"\u96E8@36":[63,1199,49,43],"\u6240@36":[118,1199,49,43],"\u5230@36":[173,1199,49,43],"\u4E4B@36":[228,1199,49,43],"\u8655@36":[283,1199,49,43],"\u591A@36":[338,1199,49,43],"\u4E8B@36":[393,1199,49,43],"\u52A9@36":[448,1199,49,43],"\u9EC3@36":[503,1199,49,43],"\u6BBA@36":[558,1199,49,43],"\u86A9@36":[613,1199,49,43],"\u5C24@36":[668,1199,49,43],"\u53C8@36":[723,1199,49,43],"\u5938@36":[778,1199,49,43],"\u5931\u65BC\u6372\u96F2@50":[833,1199,220,61],"\u5931\u65BC\u4FEF\u885D@50":[1059,1199,220,61],"\u5931\u65BC\u65F1\u96F7@50":[1285,1199,220,61],"\u61C9@50":[1511,1199,64,61],"\u9F8D@50":[1581,1199,64,61],"\u300A@50":[1651,1199,64,61],"\u5927@50":[1721,1199,64,61],"\u8352@50":[1791,1199,64,61],"\u6771@50":[1861,1199,64,61],"\u7D93@50":[1931,1199,64,61],"\u300B@50":[8,1266,64,61],"\u751F\u6B7B\u53EA\u9694@50":[78,1266,220,61],"\u6B64\u6230\u53EA\u7528@50":[304,1266,220,61],"\u8207\u5B83\u76F8\u6301@50":[530,1266,220,61],"\u96E2\u52DD\u53EA\u5DEE@50":[756,1266,220,61],"\u79D2@50":[982,1266,64,61],"\u62DB@50":[1052,1266,64,61],"\u5169@50":[1122,1266,64,61],"0@50":[1192,1266,53,61],"1@50":[1251,1266,53,61],"2@50":[1310,1266,53,61],"3@50":[1369,1266,53,61],"4@50":[1428,1266,53,61],"5@50":[1487,1266,53,61],"6@50":[1546,1266,53,61],"7@50":[1605,1266,53,61],"8@50":[1664,1266,53,61],"9@50":[1723,1266,53,61],".@50":[1782,1266,33,61],"\u5C71\u6D77\u7D93\u5716\u9451@50":[8,1333,272,61],"\u9918\u4E00\u7532@50":[286,1333,168,61],"\u9918\u4E8C\u7532@50":[460,1333,168,61],"\u9918\u4E09\u7532@50":[634,1333,168,61],"\u9918\u56DB\u7532@50":[808,1333,168,61],"\u9918\u4E94\u7532@50":[982,1333,168,61],"\u7532\u7834@50":[1156,1333,116,61],"\u80FD@50":[1278,1333,64,61],"\u5999@50":[1348,1333,64,61],"\u795E@50":[1418,1333,64,61],"\u9038@50":[1488,1333,64,61],"\u6B98@50":[1558,1333,64,61],"\u54C1@50":[1628,1333,64,61],"\u3007@50":[1698,1333,64,61],"\u4E00@50":[1768,1333,64,61],"\u4E8C@50":[1838,1333,64,61],"\u4E09@50":[1908,1333,64,61],"\u56DB@50":[8,1400,64,61],"\u4E94@50":[78,1400,64,61],"\u516D@50":[148,1400,64,61],"\u4E03@50":[218,1400,64,61],"\u516B@50":[288,1400,64,61],"\u4E5D@50":[358,1400,64,61],"\u5341@50":[428,1400,64,61],"\u767E@50":[498,1400,64,61],"\u5206@50":[568,1400,64,61],"\u518D\u5F97@50":[638,1400,116,61],"\u5165@50":[760,1400,64,61],"\u6EFF\u767E@50":[830,1400,116,61],"\u7121\u53EF\u5FA9\u52A0@50":[952,1400,220,61],"\u4E00\u62DB\u4E0D\u5931 \u4FBF\u5165\u9038\u54C1@50":[1178,1400,449,61],"\u518D\u4F86\u4E00\u5C40@50":[1633,1400,220,61],"\u4E0B\u4E00\u96BB@50":[1859,1400,168,61],"\u5716\u9451@50":[8,1467,116,61],"\u65B0\u5165\u5716\u9451@50":[130,1467,220,61],"\u61C9\u9F8D@50":[356,1467,116,61],"\u5927\u8352\u6771\u7D93@50":[478,1467,220,61],"\u7D76@58":[704,1467,72,70],"\u96AA@58":[782,1467,72,70],"\u5E73@58":[860,1467,72,70],"\u5931@58":[938,1467,72,70],"\u672A\u6210@58":[1016,1467,132,70],"\u9EDE\u65E9\u4E86@58":[1154,1467,192,70],"\u9EDE\u9072\u4E86@58":[1352,1467,192,70],"\u9EDE\u504F@58":[1550,1467,132,70],"\u5283\u932F@56":[1688,1467,128,68],"\u592A\u6162@56":[1822,1467,128,68],"\u9EDE\u504F@56":[8,1543,128,68]}}});var rd=cn((s$,q4)=>{q4.exports={w:2048,h:2116,g:{"\u80FD@150":[8,8,168,183],"\u5999@150":[182,8,168,183],"\u795E@150":[356,8,168,183],"\u9038@150":[530,8,168,183],"\u6B98@150":[704,8,168,183],"\u4E00@150":[878,8,168,183],"\u528D@150":[1052,8,168,183],"\u65B7@150":[1226,8,168,183],"\u96F2@150":[1400,8,168,183],"\u758A@150":[1574,8,168,183],"\u6D6A@150":[1748,8,168,183],"\u4E09@150":[8,197,168,183],"\u91CD@150":[182,197,168,183],"\u958B@150":[356,197,168,183],"\u5929@150":[530,197,168,183],"\u7791@150":[704,197,168,183],"\u76EE@150":[878,197,168,183],"\u3007@110":[1052,197,126,134],"\u4E00@110":[1184,197,126,134],"\u4E8C@110":[1316,197,126,134],"\u4E09@110":[1448,197,126,134],"\u56DB@110":[1580,197,126,134],"\u4E94@110":[1712,197,126,134],"\u516D@110":[1844,197,126,134],"\u4E03@110":[8,386,126,134],"\u516B@110":[140,386,126,134],"\u4E5D@110":[272,386,126,134],"\u5341@110":[404,386,126,134],"\u767E@110":[536,386,126,134],"\u773C@90":[668,386,105,109],"\u4F5C@90":[779,386,105,109],"\u660F@90":[890,386,105,109],"\u660E@90":[1001,386,105,109],"\u9748@90":[1112,386,105,109],"\u602A@90":[1223,386,105,109],"\u4EBA@90":[1334,386,105,109],"\u83AB@90":[1445,386,105,109],"\u6E2C@90":[1556,386,105,109],"\u65E5@90":[1667,386,105,109],"\u5B89@90":[1778,386,105,109],"\u4E0D@90":[1889,386,105,109],"\u5230@90":[8,526,105,109],"\u71ED@90":[119,526,105,109],"\u9F8D@90":[230,526,105,109],"\u4F55@90":[341,526,105,109],"\u7167@90":[452,526,105,109],"\u9C57@90":[563,526,105,109],"\u7532@90":[674,526,105,109],"\u5F35@90":[785,526,105,109],"\u78E8@90":[896,526,105,109],"\u7259@90":[1007,526,105,109],"\u792A@90":[1118,526,105,109],"\u722A@90":[1229,526,105,109],"\u8D77@90":[1340,526,105,109],"\u5716@90":[1451,526,105,109],"\u5357@90":[1562,526,105,109],"\u5149@90":[1673,526,105,109],"\u66DC@90":[1784,526,105,109],"\u7336@90":[1895,526,105,109],"\u65E6@90":[8,641,105,109],"\u958B@90":[119,641,105,109],"\u7A69@90":[230,641,105,109],"\u81E5@90":[341,641,105,109],"\u6991@90":[452,641,105,109],"\u6851@90":[563,641,105,109],"\u6D32@90":[674,641,105,109],"\u53E4@90":[785,641,105,109],"\u4F86@90":[896,641,105,109],"\u5F81@90":[1007,641,105,109],"\u6230@90":[1118,641,105,109],"\u5E7E@90":[1229,641,105,109],"\u56DE@90":[1340,641,105,109],"\u51FA@90":[1451,641,105,109],"\u5E2B@90":[1562,641,105,109],"\u672A@90":[1673,641,105,109],"\u6377@90":[1784,641,105,109],"\u8EAB@90":[1895,641,105,109],"\u5148@90":[8,756,105,109],"\u6B7B@90":[119,756,105,109],"\u731B@90":[230,756,105,109],"\u5FD7@90":[341,756,105,109],"\u56FA@90":[452,756,105,109],"\u5E38@90":[563,756,105,109],"\u5728@90":[674,756,105,109],"\u6372@90":[785,756,105,109],"\u571F@90":[896,756,105,109],"\u91CD@90":[1007,756,105,109],"\u53EF@90":[1118,756,105,109],"\u77E5@90":[1229,756,105,109],"\u9189@90":[1340,756,105,109],"\u6C99@90":[1451,756,105,109],"\u5834@90":[1562,756,105,109],"\u541B@90":[1673,756,105,109],"\u7B11@90":[1784,756,105,109],"\u9577@90":[1895,756,105,109],"\u98A8@90":[8,871,105,109],"\u7834@90":[119,871,105,109],"\u6D6A@90":[230,871,105,109],"\u6703@90":[341,871,105,109],"\u6709@90":[452,871,105,109],"\u6642@90":[563,871,105,109],"\u80AF@90":[674,871,105,109],"\u5FD9@90":[785,871,105,109],"\u5BE1@90":[896,871,105,109],"\u8272@90":[1007,871,105,109],"\u68F2@90":[1118,871,105,109],"\u5BD2@90":[1229,871,105,109],"\u9580@90":[1340,871,105,109],"\u4E2D@90":[1451,871,105,109],"\u5929@90":[1562,871,105,109],"\u9032@90":[1673,871,105,109],"\u7121@90":[1784,871,105,109],"\u529B@90":[1895,871,105,109],"\u4F46@90":[8,986,105,109],"\u6068@90":[119,986,105,109],"\u96E3@90":[230,986,105,109],"\u591C@90":[341,986,105,109],"\u570D@90":[452,986,105,109],"\u8457@90":[563,986,105,109],"\u4E00@90":[674,986,105,109],"\u689D@90":[785,986,105,109],"\u4F4E@90":[896,986,105,109],"\u9996@90":[1007,986,105,109],"\u7109@90":[1118,986,105,109],"\u80FD@90":[1229,986,105,109],"\u70BA@90":[1340,986,105,109],"\u5782@90":[1451,986,105,109],"\u982D@90":[1562,986,105,109],"\u706B@90":[1673,986,105,109],"\u9F20@90":[1784,986,105,109],"\u6F5B@90":[1895,986,105,109],"\u929C@90":[8,1101,105,109],"\u6D77@90":[119,1101,105,109],"\u98C4@90":[230,1101,105,109],"\u7591@90":[341,1101,105,109],"\u662F@90":[452,1101,105,109],"\u7136@90":[563,1101,105,109],"\u721B@90":[674,1101,105,109],"\u516E@90":[785,1101,105,109],"\u82E5@90":[896,1101,105,109],"\u4EE5@90":[1007,1101,105,109],"\u7269@90":[1118,1101,105,109],"\u543E@90":[1229,1101,105,109],"\u5C07@90":[1340,1101,105,109],"\u65AC@90":[1451,1101,105,109],"\u8DB3@90":[1562,1101,105,109],"\u54C9@90":[1673,1101,105,109],"\u5954@90":[1784,1101,105,109],"\u8862@90":[1895,1101,105,109],"\u6EC5@90":[8,1216,105,109],"\u7130@90":[119,1216,105,109],"\u65BC@90":[230,1216,105,109],"\u937E@90":[341,1216,105,109],"\u5C71@90":[452,1216,105,109],"\u4E4B@90":[563,1216,105,109],"\u4E0A@90":[674,1216,105,109],"\u97DC@90":[785,1216,105,109],"\u666F@90":[896,1216,105,109],"\u6B61@90":[1007,1216,105,109],"\u8072@90":[1118,1216,105,109],"\u88CF@90":[1229,1216,105,109],"\u8000@90":[1340,1216,105,109],"\u56BC@90":[1451,1216,105,109],"\u8089@90":[1562,1216,105,109],"\u901F@90":[1673,1216,105,109],"\u4EE4@90":[1784,1216,105,109],"\u57F7@90":[1895,1216,105,109],"\u70AC@90":[8,1331,105,109],"\u8AB0@90":[119,1331,105,109],"\u508D@90":[230,1331,105,109],"\u99D5@90":[341,1331,105,109],"\u61F8@90":[452,1331,105,109],"\u5169@90":[563,1331,105,109],"\u76EE@90":[674,1331,105,109],"\u4EE3@90":[785,1331,105,109],"\u4F7F@90":[896,1331,105,109],"\u8F1D@90":[1007,1331,105,109],"\u6F84@90":[1118,1331,105,109],"\u8F2A@90":[1229,1331,105,109],"\u842C@90":[1340,1331,105,109],"\u570B@90":[1451,1331,105,109],"\u90ED@36":[1562,1331,49,43],"\u749E@36":[1617,1331,49,43],"\u300A@36":[1672,1331,49,43],"\u71ED@36":[1727,1331,49,43],"\u9F8D@36":[1782,1331,49,43],"\u8B9A@36":[1837,1331,49,43],"\u300B@36":[1892,1331,49,43],"\u8607@36":[1947,1331,49,43],"\u6E19@36":[8,1446,49,43],"\u8B8A@36":[63,1446,49,43],"\u5F8B@36":[118,1446,49,43],"\u5C48@36":[173,1446,49,43],"\u539F@36":[228,1446,49,43],"\u5929@36":[283,1446,49,43],"\u554F@36":[338,1446,49,43],"\u6BB5@36":[393,1446,49,43],"\u6210@36":[448,1446,49,43],"\u5F0F@36":[503,1446,49,43],"\u89C0@36":[558,1446,49,43],"\u5C71@36":[613,1446,49,43],"\u71C8@36":[668,1446,49,43],"\u5F35@36":[723,1446,49,43],"\u61B2@36":[778,1446,49,43],"\u884C@36":[833,1446,49,43],"\u674E@36":[888,1446,49,43],"\u767D@36":[943,1446,49,43],"\u5317@36":[998,1446,49,43],"\u98A8@36":[1053,1446,49,43],"\u937E@36":[1108,1446,49,43],"\u5927@36":[1163,1446,49,43],"\u6E90@36":[1218,1446,49,43],"\u4E2D@36":[1273,1446,49,43],"\u79CB@36":[1328,1446,49,43],"\u73A9@36":[1383,1446,49,43],"\u6708@36":[1438,1446,49,43],"\u61B6@36":[1493,1446,49,43],"\u820A@36":[1548,1446,49,43],"\u6E38@36":[1603,1446,49,43],"\u738B@36":[1658,1446,49,43],"\u7FF0@36":[1713,1446,49,43],"\u6DBC@36":[1768,1446,49,43],"\u5DDE@36":[1823,1446,49,43],"\u8A5E@36":[1878,1446,49,43],"\u675C@36":[1933,1446,49,43],"\u752B@36":[1988,1446,49,43],"\u8700@36":[8,1495,49,43],"\u76F8@36":[63,1495,49,43],"\u9676@36":[118,1495,49,43],"\u6DF5@36":[173,1495,49,43],"\u660E@36":[228,1495,49,43],"\u8B80@36":[283,1495,49,43],"\u6D77@36":[338,1495,49,43],"\u7D93@36":[393,1495,49,43],"\u7267@36":[448,1495,49,43],"\u984C@36":[503,1495,49,43],"\u70CF@36":[558,1495,49,43],"\u6C5F@36":[613,1495,49,43],"\u4EAD@36":[668,1495,49,43],"\u8DEF@36":[723,1495,49,43],"\u96E3@36":[778,1495,49,43],"\u9673@36":[833,1495,49,43],"\u8207@36":[888,1495,49,43],"\u7FA9@36":[943,1495,49,43],"\u590F@36":[998,1495,49,43],"\u65E5@36":[1053,1495,49,43],"\u9867@36":[1108,1495,49,43],"\u6CC1@36":[1163,1495,49,43],"\u6211@36":[1218,1495,49,43],"\u81EA@36":[1273,1495,49,43],"\u6771@36":[1328,1495,49,43],"\u5B89@36":[1383,1495,49,43],"\u77F3@36":[1438,1495,49,43],"\u6B21@36":[1493,1495,49,43],"\u97FB@36":[1548,1495,49,43],"\u4FE1@36":[1603,1495,49,43],"\u90FD@36":[1658,1495,49,43],"\u516C@36":[1713,1495,49,43],"\u6FEC@36":[1768,1495,49,43],"\u521D@36":[1823,1495,49,43],"\u805E@36":[1878,1495,49,43],"\u9419@36":[1933,1495,49,43],"\u8239@36":[1988,1495,49,43],"\u9F13@36":[8,1544,49,43],"\u5439@36":[63,1544,49,43],"\u6B4C@36":[118,1544,49,43],"\u5B54@36":[173,1544,49,43],"\u5C1A@36":[228,1544,49,43],"\u4EFB@36":[283,1544,49,43],"\u6843@36":[338,1544,49,43],"\u82B1@36":[393,1544,49,43],"\u6247@36":[448,1544,49,43],"\u5B6B@36":[503,1544,49,43],"\u5143@36":[558,1544,49,43],"\u8861@36":[613,1544,49,43],"\u5165@36":[668,1544,49,43],"\u694A@36":[723,1544,49,43],"\u5B97@36":[778,1544,49,43],"\u6FC2@36":[833,1544,49,43],"\u96EA@36":[888,1544,49,43],"\u6731@36":[943,1544,49,43],"\u5F5D@36":[998,1544,49,43],"\u5C0A@36":[1053,1544,49,43],"\u5922@36":[1108,1544,49,43],"\u53F0@36":[1163,1544,49,43],"\u5B5F@36":[1218,1544,49,43],"\u6D69@36":[1273,1544,49,43],"\u7136@36":[1328,1544,49,43],"\u540C@36":[1383,1544,49,43],"\u5C07@36":[1438,1544,49,43],"\u858A@36":[1493,1544,49,43],"\u9580@36":[1548,1544,49,43],"\u8B1D@36":[1603,1544,49,43],"\u60E0@36":[1658,1544,49,43],"\u9023@36":[1713,1544,49,43],"\u8CE6@36":[1768,1544,49,43],"\u9D6C@36":[1823,1544,49,43],"\u8CC0@36":[1878,1544,49,43],"\u82E6@36":[1933,1544,49,43],"\u665D@36":[1988,1544,49,43],"\u77ED@36":[8,1593,49,43],"\u9022@36":[63,1593,49,43],"\u591C@36":[118,1593,49,43],"\u5606@36":[173,1593,49,43],"\u795D@36":[228,1593,49,43],"\u5141@36":[283,1593,49,43],"\u6C88@36":[338,1593,49,43],"\u61A4@36":[393,1593,49,43],"\u5B50@36":[448,1593,49,43],"\u537F@36":[503,1593,49,43],"\u8208@36":[558,1593,49,43],"\u5510@36":[613,1593,49,43],"\u5BFA@36":[668,1593,49,43],"\u8056@36":[723,1593,49,43],"\u5BB9@36":[778,1593,49,43],"\u745E@36":[833,1593,49,43],"\u5149@36":[888,1593,49,43],"\u52C3@36":[943,1593,49,43],"\u6DE8@36":[998,1593,49,43],"\u6167@36":[1053,1593,49,43],"\u7891@36":[1108,1593,49,43],"\u8D99@36":[1163,1593,49,43],"\u4F76@36":[1218,1593,49,43],"\u6EFF@36":[1273,1593,49,43],"\u5EAD@36":[1328,1593,49,43],"\u82B3@36":[1383,1593,49,43],"\u601D@36":[1438,1593,49,43],"\u7384@36":[1493,1593,49,43],"\u8B5A@36":[1548,1593,49,43],"\u7528@36":[1603,1593,49,43],"\u4E4B@36":[1658,1593,49,43],"\u611F@36":[1713,1593,49,43],"\u61F7@36":[1768,1593,49,43],"\u5448@36":[1823,1593,49,43],"\u6240@36":[1878,1593,49,43],"\u77E5@36":[1933,1593,49,43],"\u5F90@36":[1988,1593,49,43],"\u5BF6@36":[8,1642,49,43],"\u5584@36":[63,1642,49,43],"\u916C@36":[118,1642,49,43],"\u6E6F@36":[173,1642,49,43],"\u5100@36":[228,1642,49,43],"\u90E8@36":[283,1642,49,43],"\u9B4F@36":[338,1642,49,43],"\u5B5D@36":[393,1642,49,43],"\u6587@36":[448,1642,49,43],"\u5E1D@36":[503,1642,49,43],"\u5F14@36":[558,1642,49,43],"\u6BB7@36":[613,1642,49,43],"\u6BD4@36":[668,1642,49,43],"\u5E72@36":[723,1642,49,43],"\u540D@36":[778,1642,49,43],"\u53C8@36":[833,1642,49,43],"\u53EB@36":[888,1642,49,43],"\u9670@36":[943,1642,49,43],"\u7167@36":[998,1642,49,43],"\u4EAE@36":[1053,1642,49,43],"\u5E7D@36":[1108,1642,49,43],"\u6697@36":[1163,1642,49,43],"\u56E0@36":[1218,1642,49,43],"\u6B64@36":[1273,1642,49,43],"\u5F97@36":[1328,1642,49,43],"\u5F62@36":[1383,1642,49,43],"\u4EBA@36":[1438,1642,49,43],"\u81C9@36":[1493,1642,49,43],"\u8C4E@36":[1548,1642,49,43],"\u76EE@36":[1603,1642,49,43],"\u86C7@36":[1658,1642,49,43],"\u8EAB@36":[1713,1642,49,43],"\u8D64@36":[1768,1642,49,43],"\u7D05@36":[1823,1642,49,43],"\u9577@36":[1878,1642,49,43],"\u4E00@36":[1933,1642,49,43],"\u5343@36":[1988,1642,49,43],"\u91CC@36":[8,1691,49,43],"\u5C45@36":[63,1691,49,43],"\u897F@36":[118,1691,49,43],"\u5916@36":[173,1691,49,43],"\u6C34@36":[228,1691,49,43],"\u4EE5@36":[283,1691,49,43],"\u7AE0@36":[338,1691,49,43],"\u5C3E@36":[393,1691,49,43],"\u6C23@36":[448,1691,49,43],"\u51AC@36":[503,1691,49,43],"\u547C@36":[558,1691,49,43],"\u5598@36":[613,1691,49,43],"\u6027@36":[668,1691,49,43],"\u4E0D@36":[723,1691,49,43],"\u5403@36":[778,1691,49,43],"\u559D@36":[833,1691,49,43],"\u7761@36":[888,1691,49,43],"\u80FD@36":[943,1691,49,43],"\u62DB@36":[998,1691,49,43],"\u4F86@36":[1053,1691,49,43],"\u96E8@36":[1108,1691,49,43],"\u8AAC@36":[1163,1691,49,43],"\u6709@36":[1218,1691,49,43],"\u662F@36":[1273,1691,49,43],"\u592A@36":[1328,1691,49,43],"\u967D@36":[1383,1691,49,43],"\u6975@36":[1438,1691,49,43],"\u5931\u65BC\u64B2\u54AC@50":[1493,1691,220,61],"\u5931\u65BC\u6383\u5C3E@50":[1719,1691,220,61],"\u5931\u65BC\u4F7F\u8A50@50":[8,1758,220,61],"\u71ED@50":[234,1758,64,61],"\u9F8D@50":[304,1758,64,61],"\u958B@50":[374,1758,64,61],"\u773C@50":[444,1758,64,61],"\u5929@50":[514,1758,64,61],"\u4EAE@50":[584,1758,64,61],"\u9589@50":[654,1758,64,61],"\u9ED1@50":[724,1758,64,61],"\u300A@50":[794,1758,64,61],"\u5927@50":[864,1758,64,61],"\u8352@50":[934,1758,64,61],"\u5317@50":[1004,1758,64,61],"\u7D93@50":[1074,1758,64,61],"\u300B@50":[1144,1758,64,61],"\u751F\u6B7B\u53EA\u9694@50":[1214,1758,220,61],"\u6B64\u6230\u53EA\u7528@50":[1440,1758,220,61],"\u8207\u5B83\u76F8\u6301@50":[1666,1758,220,61],"\u96E2\u52DD\u53EA\u5DEE@50":[8,1825,220,61],"\u79D2@50":[234,1825,64,61],"\u62DB@50":[304,1825,64,61],"\u5169@50":[374,1825,64,61],"0@50":[444,1825,53,61],"1@50":[503,1825,53,61],"2@50":[562,1825,53,61],"3@50":[621,1825,53,61],"4@50":[680,1825,53,61],"5@50":[739,1825,53,61],"6@50":[798,1825,53,61],"7@50":[857,1825,53,61],"8@50":[916,1825,53,61],"9@50":[975,1825,53,61],".@50":[1034,1825,33,61],"\u5C71\u6D77\u7D93\u5716\u9451@50":[1073,1825,272,61],"\u9918\u4E00\u7532@50":[1351,1825,168,61],"\u9918\u4E8C\u7532@50":[1525,1825,168,61],"\u9918\u4E09\u7532@50":[1699,1825,168,61],"\u9918\u56DB\u7532@50":[8,1892,168,61],"\u9918\u4E94\u7532@50":[182,1892,168,61],"\u7532\u7834@50":[356,1892,116,61],"\u80FD@50":[478,1892,64,61],"\u5999@50":[548,1892,64,61],"\u795E@50":[618,1892,64,61],"\u9038@50":[688,1892,64,61],"\u6B98@50":[758,1892,64,61],"\u54C1@50":[828,1892,64,61],"\u3007@50":[898,1892,64,61],"\u4E00@50":[968,1892,64,61],"\u4E8C@50":[1038,1892,64,61],"\u4E09@50":[1108,1892,64,61],"\u56DB@50":[1178,1892,64,61],"\u4E94@50":[1248,1892,64,61],"\u516D@50":[1318,1892,64,61],"\u4E03@50":[1388,1892,64,61],"\u516B@50":[1458,1892,64,61],"\u4E5D@50":[1528,1892,64,61],"\u5341@50":[1598,1892,64,61],"\u767E@50":[1668,1892,64,61],"\u5206@50":[1738,1892,64,61],"\u518D\u5F97@50":[1808,1892,116,61],"\u5165@50":[1930,1892,64,61],"\u6EFF\u767E@50":[8,1959,116,61],"\u7121\u53EF\u5FA9\u52A0@50":[130,1959,220,61],"\u4E00\u62DB\u4E0D\u5931 \u4FBF\u5165\u9038\u54C1@50":[356,1959,449,61],"\u518D\u4F86\u4E00\u5C40@50":[811,1959,220,61],"\u4E0B\u4E00\u96BB@50":[1037,1959,168,61],"\u5716\u9451@50":[1211,1959,116,61],"\u65B0\u5165\u5716\u9451@50":[1333,1959,220,61],"\u71ED\u9F8D@50":[1559,1959,116,61],"\u5927\u8352\u5317\u7D93@50":[1681,1959,220,61],"\u7D76@58":[1907,1959,72,70],"\u96AA@58":[8,2035,72,70],"\u5E73@58":[86,2035,72,70],"\u5931@58":[164,2035,72,70],"\u672A\u6210@58":[242,2035,132,70],"\u9EDE\u65E9\u4E86@58":[380,2035,192,70],"\u9EDE\u9072\u4E86@58":[578,2035,192,70],"\u9EDE\u504F@58":[776,2035,132,70],"\u5283\u932F@56":[914,2035,128,68],"\u592A\u6162@56":[1048,2035,128,68],"\u9EDE\u504F@56":[1182,2035,128,68],"\u5176\u7791\u4E43\u6666 \u5176\u8996\u4E43\u660E@56":[1316,2035,501,68]}}});var lc="shanhai",uc=[],ws=new URLSearchParams(location.search).has("feed")?"feed":"detail",hc=n=>uc.forEach(t=>t({type:n,visible:!document.hidden,scene:ws}));document.addEventListener("visibilitychange",()=>hc(document.hidden?"hide":"show"));if(ws==="feed"){let n=document.createElement("button");n.textContent="\u8FDB\u5165\u8BE6\u60C5",n.onclick=()=>{ws="detail",n.remove(),hc("scene")},document.body.append(n)}globalThis.dy={deferFeedReady:()=>()=>document.querySelector("canvas").classList.add("on"),onLifecycleChange(n){uc.push(n),n({type:"init",visible:!document.hidden,scene:ws})},watchSafeArea:n=>n({safeArea:{left:0,top:0,right:innerWidth,bottom:innerHeight}}),async loadArchive(){let n=localStorage.getItem(lc);return{ok:!0,exist:n!==null,archive:n}},async saveArchive(n){return localStorage.setItem(lc,n),{ok:!0}}};var Gn={beasts:["zhulong","yinglong","bashe"],weapon:"jian"};var $s={jian:{actor:"swordsman",item:"jian",acts:"jian",sound:"parry",chime:"gold",combos:["short","medium","long"]}};var Vr={short:{cuts:3,limit:1.4,direction:[0,1,4,6],weight:7,ult:"ult0",feed:{cuts:1,limit:1.5}},medium:{cuts:4,limit:1.25,direction:[0,1,4,6],weight:9,ult:"ult1",feed:{cuts:1,limit:1.5}},long:{cuts:5,limit:1.1,direction:[0,1,4,6],weight:11,ult:"ult2",feed:{cuts:1,limit:1.5}}},ai={swipe:[.5,.72],tap:[.06,.15],angle:.82,firstLimit:3,broken:.3},Ji={wrong:"\u5283\u932F",late:"\u592A\u6162",missed:"\u9EDE\u504F"};var zr={ult0:{name:"\u4E00\u528D\u65B7\u96F2",wind:.5,peak:.54,end:1.4,crop:.22,lift:1.72,haze:1,open:1.07,timeline:[{t:0,do:"act",name:"sever",face:-1},{from:0,to:1.94,track:"charge",head:.55},{from:0,to:1.75,track:"clouds"},{t:.5,do:"stroke",x:.05,y:3.05,angle:2.66,size:8.2,thin:.12,run:.06},{t:.54,do:"strike",x:-.1,y:3.05,at:.42,force:.85,hold:.15},{from:0,to:1.94,track:"inscription"},{t:.6,do:"portrait"},{t:1,do:"return"}]},ult1:{name:"\u758A\u6D6A\u4E09\u91CD",wind:.32,peak:1.12,end:1.05,crop:.3,lift:2.58,haze:1,open:1.07,timeline:[{t:0,do:"act",name:"surge"},{from:0,to:2.17,track:"charge",head:.5},{from:.01,to:2,track:"waves",hit:.32,height:4.3,side:1,keep:.72},{t:.32,do:"strike",x:-.8,y:-1.7,at:.93,hurt:"shove",force:.75,hold:.05,wet:1},{from:.42,to:2.05,track:"waves",hit:.7,height:7,side:-1,keep:.8},{t:.7,do:"strike",x:1.6,y:.4,at:.6,hurt:"shove",force:1,hold:.07,wet:-1},{from:.82,to:2.1,track:"waves",hit:1.12,height:9.4,side:1,keep:.68,x:-.25},{t:1.12,do:"strike",x:-1.1,y:2.15,at:.12,force:1,hold:.14,wet:1},{from:0,to:2.17,track:"inscription"},{t:1.172,do:"portrait"},{t:1.45,do:"return"}]},ult2:{name:"\u4E00\u528D\u958B\u5929",wind:.5,peak:1,end:1.3,crop:.297,lift:2.58,haze:0,open:1.22,timeline:[{t:0,do:"act",name:"dawn",face:-1},{from:0,to:2.3,track:"charge",head:.4},{from:.45,to:.94,track:"hush"},{t:.94,do:"stroke",x:-.12,y:1.1,angle:-1.7,size:12.4,thin:.115,run:.1},{t:1,do:"strike",x:-.1,y:1.38,at:.5,hurt:"snap",force:1,hold:.15},{from:1.04,to:1.36,track:"rift"},{from:0,to:2.3,track:"inscription"},{t:1.22,do:"portrait"},{t:1.32,do:"hurt",name:"fall",quake:.3},{t:1.56,do:"return"}]}};var Yn={swing:.07,react:.23,rush:.45,hit:.68,thrust:.12,ink:.25},yn={block:[{t:0,do:"block",freeze:{\u5E73:.03,\u96AA:.06,\u7D76:.11}},{t:.0055,do:"portrait"},{from:0,to:1,track:"rebound"}],evade:[{t:0,do:"evade",freeze:{\u5E73:.02,\u96AA:.05,\u7D76:.1}},{t:.026,do:"portrait"},{from:0,to:1,track:"withdraw"}],reply:[{t:0,do:"reply",freeze:{\u96AA:.06,\u7D76:.1}},{t:.065,do:"portrait"},{from:0,to:1,track:"rebound"}],miss:[{t:0,do:"lost"},{from:0,to:1.1,track:"stagger"}],break:[{t:0,do:"shatter",freeze:.1},{from:0,to:90,track:"expose"}],dawn:[{from:0,to:1.16,track:"brighten"}],dusk:[{from:0,to:1.8,track:"darken"}],shut:[{from:0,to:2.6,track:"shut"}]},_s={front:{stay:!0},high:{},near:{near:!0}};var LU={\u6B98:[["\u53E4\u4F86\u5F81\u6230\u5E7E\u4EBA\u56DE","\u738B\u7FF0\u300A\u6DBC\u5DDE\u8A5E\u300B"],["\u51FA\u5E2B\u672A\u6377\u8EAB\u5148\u6B7B","\u675C\u752B\u300A\u8700\u76F8\u300B"],["\u731B\u5FD7\u56FA\u5E38\u5728","\u9676\u6DF5\u660E\u300A\u8B80\u5C71\u6D77\u7D93\u300B"],["\u6372\u571F\u91CD\u4F86\u672A\u53EF\u77E5","\u675C\u7267\u300A\u984C\u70CF\u6C5F\u4EAD\u300B"],["\u9189\u81E5\u6C99\u5834\u541B\u83AB\u7B11","\u738B\u7FF0\u300A\u6DBC\u5DDE\u8A5E\u300B"],["\u9577\u98A8\u7834\u6D6A\u6703\u6709\u6642","\u674E\u767D\u300A\u884C\u8DEF\u96E3\u300B"]],\u80FD:[["\u8F15\u821F\u5DF2\u904E\u842C\u91CD\u5C71","\u674E\u767D\u300A\u65E9\u767C\u767D\u5E1D\u57CE\u300B"],["\u67F3\u6697\u82B1\u660E\u53C8\u4E00\u6751","\u9678\u6E38\u300A\u904A\u5C71\u897F\u6751\u300B"],["\u76F4\u6302\u96F2\u5E06\u6FDF\u6EC4\u6D77","\u674E\u767D\u300A\u884C\u8DEF\u96E3\u300B"]],\u5999:[["\u6625\u98A8\u5F97\u610F\u99AC\u8E44\u75BE","\u5B5F\u90CA\u300A\u767B\u79D1\u5F8C\u300B"],["\u9189\u88CF\u6311\u71C8\u770B\u528D","\u8F9B\u68C4\u75BE\u300A\u7834\u9663\u5B50\u300B"],["\u4E8B\u4E86\u62C2\u8863\u53BB","\u674E\u767D\u300A\u4FE0\u5BA2\u884C\u300B"]],\u795E:[["\u9EC3\u6C99\u767E\u6230\u7A7F\u91D1\u7532","\u738B\u660C\u9F61\u300A\u5F9E\u8ECD\u884C\u300B"],["\u98AF\u6C93\u5982\u6D41\u661F","\u674E\u767D\u300A\u4FE0\u5BA2\u884C\u300B"],["\u6C23\u541E\u842C\u91CC\u5982\u864E","\u8F9B\u68C4\u75BE\u300A\u6C38\u9047\u6A02\u300B"]],\u9038:[["\u4E00\u528D\u971C\u5BD2\u5341\u56DB\u5DDE","\u8CAB\u4F11\u300A\u737B\u9322\u5C1A\u7236\u300B"],["\u6703\u7576\u51CC\u7D76\u9802","\u675C\u752B\u300A\u671B\u5DBD\u300B"],["\u4E00\u89BD\u8846\u5C71\u5C0F","\u675C\u752B\u300A\u671B\u5DBD\u300B"]]},oi={closest:"\u751F\u6B7B\u53EA\u9694",took:"\u6B64\u6230\u53EA\u7528",held:"\u8207\u5B83\u76F8\u6301",short:"\u96E2\u52DD\u53EA\u5DEE",second:"\u79D2",move:"\u62DB",two:"\u5169"};var _e=n=>typeof n!="string"||!n.trim()?"\u8981\u5199\u5B57":n.includes("\u5F85\u5BEB")?"\u8FD8\u6CA1\u5199":"",Hn=n=>t=>_e(t)||([...t].length>n?"\u6700\u591A "+n+" \u4E2A\u5B57\uFF0C\u518D\u957F\u753B\u91CC\u653E\u4E0D\u4E0B":""),Ss=n=>n===void 0||typeof n=="boolean"?"":"\u53EA\u80FD\u5199 true \u6216\u4E0D\u5199",ee=(n,t)=>e=>Number.isFinite(e)&&e>=n&&e<=t?"":"\u8981\u5199 "+n+" \u5230 "+t+" \u4E4B\u95F4\u7684\u6570",Rn=n=>Number.isFinite(n)?"":"\u8981\u5199\u6570",Te=ee(.01,20),Qe=n=>t=>Array.isArray(t)&&t.length===n&&t.every(Number.isFinite)?"":"\u8981\u5199 "+n+" \u4E2A\u6570",un=n=>t=>n.includes(t)?"":"\u53EA\u6709 "+n.join("\u3001")+" \u53EF\u9009",Mn=n=>t=>t===void 0?"":n(t),Oe=n=>Array.isArray(n)&&n.length?"":"\u8981\u5199\u6210\u4E00\u5217\uFF0C\u81F3\u5C11\u4E00\u9879",Bd=n=>Array.isArray(n)&&n.length===2?Hn(1)(n[0])||Hn(14)(n[1]):"\u8981\u5199\u4E00\u4E2A\u5B57\u7684\u540D\u76EE\u548C\u4E00\u884C\u8BDD",fc=n=>Oe(n)||(n.length>6?"\u6700\u591A\u516D\u6761":"")||n.map(Bd).find(Boolean)||"",dc=n=>Oe(n)||(n.length>5?"\u6700\u591A\u4E94\u884C":"")||n.map(Hn(14)).find(Boolean)||"",Pe=n=>n&&typeof n=="object"&&!Array.isArray(n)?"":"\u8981\u5199\u6210\u4E00\u5F20\u5C0F\u8868";function Zr(){let n=[],t=(U,s)=>n.push(U+"\uFF1A"+s);function e(U,s,a){if(Pe(s))return t(U,Pe(s));for(let[r,c]of Object.entries(a)){let o=c(s[r]);o&&t(U+"."+r,(r in s?"\u5199\u7684\u662F "+JSON.stringify(s[r]):"\u6F0F\u4E86")+"\uFF0C"+o)}for(let r of Object.keys(s))r in a||t(U+"."+r,"\u6CA1\u6709\u8FD9\u4E00\u680F\uFF0C\u53EF\u5199\u7684\u6709 "+Object.keys(a).join("\u3001"))}function i(U,s,a){for(let r=1;r<a.length;r++)(s==null?void 0:s[a[r]])<(s==null?void 0:s[a[r-1]])&&t(U+"."+a[r],"\u4E0D\u80FD\u6BD4 "+a[r-1]+" \u5C0F")}return{errors:n,say:t,row:e,rising:i}}var Yd=["idle","ready","brace","shift","block","evade","whiff","reply","fall","draw"],Qd=["line","in","out","soft","snap","back"],pc={at:Qe(2),hip:Qe(2),lean:Rn,head:Rn,hand:Qe(2),sword:Rn,len:ee(.1,3),plane:Qe(2),off:Qe(2),feet:Qe(4),toe:Qe(2),twist:Qe(2),veil:ee(0,1),glow:ee(0,3),size:ee(.3,4),body:_e,arm:_e,rest:n=>typeof n=="string"?"":"\u5199\u5DE6\u81C2\u7684\u540D\u5B57\uFF0C\u770B\u4E0D\u89C1\u5C31\u5199\u7A7A\u5B57",hold:Rn,flex:ee(-1,1),over:n=>typeof n=="boolean"?"":"\u53EA\u80FD\u5199 true \u6216 false",face:un([1,-1])};function mc({say:n,row:t},e,i,U){var a;if(Pe(i))return n(e,Pe(i));t(e+" base",(a=i.base)!=null?a:{},pc);for(let r of[...Yd,...U])r in i||n(e,"\u6F0F\u4E86\u52A8\u4F5C "+r);let s=Object.fromEntries(Object.entries(pc).map(([r,c])=>[r,Mn(c)]));for(let[r,c]of Object.entries(i)){if(r==="base")continue;let o=e+" "+r;t(o,c,{keys:Oe,beat:Mn(Te),trail:Mn(Oe),then:Mn(un(Object.keys(i)))}),!Oe(c.keys)&&(c.keys.forEach((l,u)=>{t(o+" \u7B2C "+(u+1)+" \u683C",l,{...s,t:ee(.01,20),e:Mn(un(Qd))}),u&&l.t<=c.keys[u-1].t&&n(o+" \u7B2C "+(u+1)+" \u683C.t","\u8981\u6BD4\u524D\u4E00\u683C\u665A")}),c.beat&&!c.keys.some(l=>l.t>=c.beat)&&n(o+".beat","\u843D\u5728\u6574\u4E2A\u52A8\u4F5C\u540E\u5934\u4E86"))}}var Kr={\u5E73:.35,\u96AA:.7,\u7D76:1},Qn=[{name:"\u80FD",need:0},{name:"\u5999",need:48},{name:"\u795E",need:68},{name:"\u9038",need:92,clean:!0}],Rs="\u672A\u6210",Ri={early:"\u9EDE\u65E9\u4E86",late:"\u9EDE\u9072\u4E86",perfect:"\u6EFF\u767E"};var Ts=["\u6B98",...Qn.map(n=>n.name)],Wd=(n,t)=>{var e;return n==="\u6B98"?[...(e=t==null?void 0:t.\u6B98)!=null?e:[],...LU.\u6B98]:(t!=null?t:LU)[n]};function Xd(n,t,e){let i=t.filter(s=>n.some(([a])=>a===s)).slice(1-n.length),U=n.filter(([s])=>!i.includes(s));return U[Math.floor(e()*U.length)]}var Jr=(n,t)=>[" ",...n.toFixed(t)," ",oi.second];function jd(n,t){return n.won?n.closest&&!n.feed?[oi.closest,...Jr(Math.max(.01,n.closest),2)]:[oi.took,...Jr(n.seconds,0)]:n.final?[oi.short,...n.left===2?oi.two:t(n.left),oi.move]:[oi.held,...Jr(n.seconds,0)]}function gc(n,t,e,i,U){let[s,a]=Xd(Wd(Ts[n.rank+1],e),i,U);return{line:s,by:a,fact:jd(n,t)}}var Br=["x","y","z"],vc=["\u5E73","\u96AA","\u7D76"],tp=ee(0,2),ep={...Object.fromEntries(["horns","mane","whisker","spike","tuft","fin","red"].map(n=>[n,tp])),girth:ee(.6,1.4),dark:ee(0,1),gild:ee(0,1)};function np({say:n,row:t},e,i,U,s,a){var o,l;let c=((l=(o=i.phases)==null?void 0:o.some)==null?void 0:l.call(o,u=>u.night))?u=>u:Mn;if(t(e,i,{name:_e,aliases:Mn(Oe),source:_e,quote:_e,traits:fc,power:Mn(Pe),verses:Mn(Pe),lore:dc,body:_e,head:_e,look:Pe,lives:ee(1,3),phases:Oe,poses:Oe,nightSpeed:c(Te),nightWeight:c(Te)}),Pe(i.look)||t(e+" look",i.look,ep),i.power&&!Pe(i.power)){let u=h=>{var p,g;return _e(h)||((g=(p=i.lore)==null?void 0:p.some)!=null&&g.call(p,v=>v.includes(h))?"":"\u539F\u6587 lore \u91CC\u6CA1\u6709\u8FD9\u4E00\u53E5")};t(e+" power",i.power,{name:Hn(2),does:Hn(11),quote:u,show:un(Object.keys(a))})}Oe(i.phases)||Oe(i.poses)||(i.phases.length>Br.length&&n(e+" phases","\u5199\u4E86 "+i.phases.length+" \u6BB5\uFF0C\u8EAB\u4F53\u7740\u8272\u5668\u53EA\u6709 "+Br.length+" \u4E2A\u7834\u7532\u533A\uFF0C\u6700\u591A\u4E09\u6BB5"),i.phases.forEach((u,h)=>{let p=e+" \u7B2C "+(h+1)+" \u6BB5";u.change!==void 0&&n(p+".change","\u4E0D\u7528\u5199\uFF0C\u5929\u4EAE\u5929\u9ED1\u53EA\u770B\u4E0B\u4E00\u6BB5\u7684 night");let{change:g,...v}=u;t(p,v,{id:_e,armor:un(Br),deck:Oe,pace:Te,guided:Ss,fixed:Ss,night:Ss,storm:Rn,bed:ee(0,2)});for(let d of["id","armor"])i.phases.findIndex(f=>f[d]===u[d])<h&&n(p+"."+d,u[d]+" \u524D\u9762\u7684\u6BB5\u7528\u8FC7\u4E86");if(!Oe(u.deck))for(let d of new Set(u.deck))d in U||n(p+".deck","\u6CA1\u6709\u300C"+d+"\u300D\u8FD9\u4E00\u62DB\uFF0C\u62DB\u5F0F\u8868\u91CC\u6709 "+Object.keys(U).join("\u3001"))}),i.poses.forEach((u,h)=>t(e+" poses \u7B2C "+(h+1)+" \u4E2A",u,{at:Qe(3),back:Qe(3),roll:Rn,bow:Rn,offset:Rn})),Array.isArray(s==null?void 0:s.combos)&&s.combos.length<i.phases.length&&n("data/weapons.js combos","\u53EA\u6709 "+s.combos.length+" \u5957\uFF0C"+i.name+"\u6709 "+i.phases.length+" \u6BB5"))}function ip({say:n,row:t,rising:e},i,U,s,a,r,c){var d,f,y;let o=i+" "+U,l=s.answer==="counter",u=Object.keys(r).filter(m=>r[m].some(M=>M.do==="portrait"));t(o,s,{name:_e,answer:un(["center","opposite","counter"]),fake:m=>l===(m===!0)?"":l?"answer \u662F counter \u5C31\u662F\u5047\u62DB\uFF0C\u8981\u5199 true":"\u53EA\u6709 answer \u662F counter \u624D\u80FD\u5199",weight:Te,window:Pe,rear:ee(.8,5),teachRear:ee(.8,5),run:ee(.15,5),teachRun:ee(.15,5),recover:Te,motion:_e,reach:ee(.1,1),show:un(u),still:un(Object.keys(c)),cue:Te,rush:Qe(2),swim:Mn(Qe(3)),fail:Hn(6)});let h=o+".window",p=l?["gap","sharp","counter","release"]:["edge","risk","open"],g=l?["risk"]:["over","late","warp"];Pe(s.window)||(t(h,s.window,{...Object.fromEntries([...p,...g].map(m=>[m,ee(.001,5)])),zone:Qe(2)}),e(h,s.window,p),s.window.open<.12&&n(h+".open","\u4E0D\u80FD\u5C0F\u4E8E 0.12\uFF0C\u6559\u7684\u65F6\u5019\u4F1A\u6162\u5728\u76F8\u63A5\u524D 0.1 \u79D2\u7B49\u4EBA\u70B9"),l||e(h,s.window,["over","late"]));let v=(y=(f=(d=r[s.show])==null?void 0:d.find(m=>m.freeze))==null?void 0:f.freeze)!=null?y:{};for(let m of l?vc.slice(1):vc)u.includes(s.show)&&Rn(v[m])&&n("data/shows.js "+s.show+".freeze","\u6F0F\u4E86 "+m)}function Up({row:n},t,e,i){let U=a=>Array.isArray(a)&&new Set(a).size>1&&a.every(r=>Number.isInteger(r)&&r>=0&&r<8)?"":"\u5199\u4E00\u5217 0 \u5230 7\uFF0C\u81F3\u5C11\u4E24\u4E2A\u4E0D\u540C\u7684\uFF0C\u624D\u80FD\u4E0D\u91CD\u590D";n(t,e,{cuts:ee(1,9),limit:Te,direction:U,weight:Te,ult:un(Object.keys(i)),feed:Pe});let s=a=>a===1?"":"\u63A8\u8350\u6D41\u53EA\u8BB8\u4E00\u5904\u5355\u51FB\uFF0C\u8981\u5199 1";Pe(e.feed)||n(t+".feed",e.feed,{cuts:s,limit:Te})}function sp({say:n,row:t,rising:e},i,U){t(i,U,{name:Hn(4),wind:Te,peak:Te,end:Te,crop:ee(0,1),lift:ee(.1,9),haze:ee(0,1),open:ee(1,1.4),timeline:Oe}),e(i,U,["wind","peak"]),!Oe(U.timeline)&&(U.timeline.some(s=>s.do==="portrait")||n(i+".timeline","\u6F0F\u4E86 portrait\uFF0C\u7ED3\u7B97\u753B\u62CD\u4E0D\u5230\u8FD9\u4E00\u5F0F"),U.timeline.some(s=>s.do&&s.t===U.peak)||n(i+".peak","\u8FD9\u4E00\u523B\u6CA1\u6709\u51FA\u62DB\uFF0C\u8981\u7B49\u4E8E\u6700\u540E\u4E00\u51FB\u7684 t"))}function yc({say:n,row:t},e,i){t(e,i,Object.fromEntries(Ts.map(U=>[U,Oe])));for(let U of Ts){let s=Oe(i[U])?[]:i[U];s.length<3&&n(e+"."+U,"\u81F3\u5C11\u4E09\u53E5"),s.forEach((a,r)=>t(e+"."+U+" \u7B2C "+(r+1)+" \u53E5",{...a},{0:Hn(9),1:Hn(16)}))}}function Mc({id:n,selection:t,beast:e,moves:i,weapons:U,acts:s,combos:a,ults:r,shows:c,stills:o,trick:l,verses:u}){let h=Zr();yc(h,"data/verses.js",u),e.verses&&!Pe(e.verses)&&yc(h,"data/beasts/"+n+".js verses",e.verses);let p="data/shows.js trick";h.row(p,l,{swing:Te,react:Te,rush:Te,hit:Te,thrust:Te,ink:ee(.01,.61)}),h.rising(p,l,["swing","react","rush","hit"]);let g=U[t.weapon];g||h.say("data/selection.js weapon","\u6CA1\u6709\u300C"+t.weapon+"\u300D\u8FD9\u4EF6\u5175\u5668\uFF0C\u6709 "+Object.keys(U).join("\u3001")),np(h,"data/beasts/"+n+".js",e,i,g,c);let v=Array.isArray(e.phases)?e.phases:[];for(let[m,M]of Object.entries(i))ip(h,"data/moves/"+n+".js",m,M,v,c,o);for(let[m,M]of Object.entries(U)){let w=$=>{if(!Array.isArray($))return"\u8981\u6309\u6BB5\u7684\u5148\u540E\u5199\u6210\u4E00\u5217\u8FDE\u62DB\u540D\uFF0C\u4E0D\u8BA4\u6BB5\u540D";let _=$.filter(b=>!(b in a));return _.length?"\u6CA1\u6709 "+_.join("\u3001")+" \u8FD9\u5957\u8FDE\u62DB\uFF0C\u8FDE\u62DB\u8868\u91CC\u6709 "+Object.keys(a).join("\u3001"):""};h.row("data/weapons.js "+m,M,{actor:_e,item:_e,acts:_e,sound:_e,chime:_e,combos:w})}let d=Array.isArray(g==null?void 0:g.combos)?g.combos.map(m=>a[m]).filter(Boolean):[],f=d.flatMap(m=>Array.isArray(m.direction)?m.direction:[]).map(m=>"cut"+m),y=d.flatMap(m=>{var M,w;return(w=(M=r[m.ult])==null?void 0:M.timeline)!=null?w:[]}).filter(m=>m.do==="act").map(m=>m.name);g&&mc(h,"data/acts/"+g.acts+".js",s,new Set([...f,...y]));for(let[m,M]of Object.entries(a))Up(h,"data/combos.js "+m,M,r);for(let[m,M]of Object.entries(r))sp(h,"data/ults.js "+m,M);return h.errors}function xc({id:n,selection:t,moves:e,weapons:i,acts:U,ults:s,shows:a},{motions:r,hurts:c,sounds:o,figure:l,cues:u}){var f,y;let{errors:h,say:p,row:g}=Zr(),v=(m,M,w)=>un(w)(M)&&p(m,"\u5199\u7684\u662F "+JSON.stringify(M)+"\uFF0C"+un(w)(M));for(let[m,M]of Object.entries(e))v("data/moves/"+n+".js "+m+".motion",M.motion,r);for(let[m,M]of Object.entries(i))v("data/weapons.js "+m+".sound",M.sound,o),v("data/weapons.js "+m+".chime",M.chime,o);for(let[m,M]of Object.entries(U))for(let w of(f=M.keys)!=null?f:[M])for(let[$,_]of Object.entries({body:l.bodies,arm:l.arms,rest:["",...l.arms]}))w[$]!==void 0&&v("data/acts/"+((y=i[t.weapon])==null?void 0:y.acts)+".js "+m+"."+$,w[$],_);let d=[...Object.entries(a).map(([m,M])=>["data/shows.js "+m,M]),...Object.entries(s).map(([m,M])=>["data/ults.js "+m+".timeline",M.timeline])];for(let[m,M]of d)M.forEach((w,$)=>{let _=m+" \u7B2C "+($+1)+" \u884C",b=w.track===void 0?"do":"track",E=Object.keys(u).filter(N=>u[N][1]===b);if(!E.includes(w[b]))return v(_+"."+b,w[b],E);let x=b==="do"?{t:ee(0,99),do:_e}:{from:ee(0,99),to:ee(w.from||0,99),track:_e};for(let N of u[w[b]][2].split(" ").filter(Boolean))x[N.replace("?","")]=R=>R===void 0&&!N.endsWith("?")?"\u8FD9\u4E2A\u6F14\u51FA\u8981\u5B83":"";g(_,w,x);let[T,L]=w.do==="hurt"?["name",w.name]:["hurt",w.hurt];L!==void 0&&v(_+"."+T,L,c)});return h}function Bi(n){if(n.length)throw Error("\u6570\u636E\u8868\u6709 "+n.length+` \u5904\u8981\u6539
`+n.join(`
`))}var fp=ue({"../data/beasts/bashe.js":()=>Promise.resolve().then(()=>(Qr(),Yr)),"../data/beasts/yinglong.js":()=>Promise.resolve().then(()=>(Xr(),Wr)),"../data/beasts/zhulong.js":()=>Promise.resolve().then(()=>(ta(),jr))});var dp=ue({"../data/moves/bashe.js":()=>Promise.resolve().then(()=>(wc(),Ec)),"../data/moves/yinglong.js":()=>Promise.resolve().then(()=>(_c(),$c)),"../data/moves/zhulong.js":()=>Promise.resolve().then(()=>(Rc(),Sc))});var pp=ue({"../data/acts/jian.js":()=>Promise.resolve().then(()=>(bc(),Tc))});var Yi=$s[Gn.weapon];Yi||Bi(["data/selection.js weapon\uFF1A\u6CA1\u6709\u300C"+Gn.weapon+"\u300D\u8FD9\u4EF6\u5175\u5668\uFF0C\u6709 "+Object.keys($s).join("\u3001")]);var We,Ti,ci,Ve,ea,OU;async function qU(n){let t=a=>r=>Bi(["data/selection.js beasts\uFF1A\u8BFB\u4E0D\u5230 "+a+"\uFF0C"+r.message]),{default:e}=await fp(`../data/beasts/${n}.js`).catch(t("data/beasts/"+n+".js")),{default:i}=await dp(`../data/moves/${n}.js`).catch(t("data/moves/"+n+".js")),{default:U}=await pp(`../data/acts/${Yi.acts}.js`).catch(t("data/acts/"+Yi.acts+".js")),s={id:n,selection:Gn,beast:e,moves:i,weapons:$s,acts:U,combos:Vr,ults:zr,shows:yn,stills:_s,trick:Yn,verses:LU};return Bi(Mc(s)),ci=s,We=e,Ti=i,Ve=We.phases.map((a,r)=>{let c=Vr[Yi.combos[r]];return{...a,combo:c,ultimate:zr[c.ult],need:a.deck.length}}),ea=Ve.reduce((a,r)=>a+r.need,0),OU=[...new Set(Ve.flatMap(a=>a.deck))],{id:n,beast:We,phases:Ve}}var Ic=n=>n.move.weight*(n.night?We.nightWeight:1),na=(n,t)=>t==="\u5931"?0:Ic(n)*Kr[t],ia=(n,t)=>n.combo.weight*Kr[t],Ua=(n,t)=>!(n.move.answer==="counter"&&t==="\u5E73"),mp=(n,t)=>n.reduce((e,i)=>e+Ic(i),0)+t.reduce((e,i)=>e+Ti[i].weight*1.2,0)+Ve.reduce((e,i)=>e+i.combo.weight,0),gp=(n,t)=>t.tier?ia(n,t.tier):n.combo.weight*ai.broken*t.hit/t.n;function Wn(n){let t="\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D";if(n===100)return"\u4E00\u767E";if(n<10)return t[n];let e=n/10|0,i=n%10;return(e>1?t[e]:"")+"\u5341"+(i?t[i]:"")}function vp(n,t,e,i,U,s){var r,c;if(!n)return["lose",i.length,(c=(r=U[s.length-1])==null?void 0:r.type)!=null?c:OU[0]];if(t===100)return["full"];let a=Qn[e+1];return a?t>=a.need&&a.clean?["clean"]:["more",a.need-t,a.name]:["more",100-t,Ri.perfect]}function yp(n,t,e){let i=t.filter((U,s)=>U>0&&"\u96AA\u7D76".includes(n[s])&&(e.i<0||e.i===s));return i.length?Math.min(...i):null}function Fc(n,t,e,i,U=[],s=!1,{leads:a=[],seconds:r=0,said:c=[]}={},o=()=>0){var $;let l=mp(n,U),u=0,h=0,p={d:0,key:"none",i:-1};for(let[_,b]of n.entries()){let E=t[_];if(E&&E!=="\u5931"){let N=na(b,E);u+=N,Ua(b,E)&&N>=p.d&&(p={d:N,key:E==="\u5E73"?"safe":b.type+E+(b.night?"\u591C":""),i:_})}if((($=n[_+1])==null?void 0:$.group)===b.group)continue;let x=e[b.group];if(!x)continue;let{combo:T}=b.phase,L=gp(b.phase,x);u+=L,h+=L,x.tier&&L>=p.d&&(p={d:L,key:T.ult,i:-2-b.group})}let g=Math.round(100*u/l),v=i>0&&!U.length,d=!t.includes("\u5931"),f=v?Qn.filter(_=>g>=_.need&&(!_.clean||d)).length-1:-1,y=vp(v,g,f,U,n,t),m=Math.round(100*h/l),M=n.at(-1).group===Ve.length-1,w={won:v,rank:f,feed:s,seconds:r,left:U.length,final:M,closest:yp(t,a,p)};return{score:g,bonus:m,guard:g-m,rank:f,won:v,clean:d,best:p,next:y,feed:s,...gc(w,Wn,We.verses,c,o)}}function Ac(n,t,e){let i=[];return Ve.forEach(({need:U},s)=>{let a=0;for(n.forEach((c,o)=>{c.group!==s||!t[o]||(i.push({t:t[o],i:o,g:s}),a+=t[o]!=="\u5931")});a<U;a++)i.push({g:s});let r=e[s];i.push({ult:!0,g:s,i:-2-s,t:r?r.tier||Rs:null,broken:!!r&&!r.tier})}),i}var bs={title:"\u795E\u7378\u8B5C",all:"\u5171",won:"\u7378 \u5DF2\u964D",shut:"\u672A\u964D\u670D",closed:"\u964D\u670D\u4E4B\u5F8C \u65B9\u53EF\u5165\u8B5C",best:"\u6700\u597D",power:"\u795E\u901A",fight:"\u61C9\u6230",back:"\u8FD4\u56DE",of:"\u4E4B",open:"\u5716\u9451",fresh:"\u65B0\u5165\u5716\u9451",again:"\u518D\u4F86\u4E00\u5C40",next:"\u4E0B\u4E00\u96BB"};var kc=()=>({learned:new Set,beasts:{}}),Nc=n=>JSON.stringify({...n,learned:[...n.learned]}),Lc=(n,t)=>{var e;for(let[i,U]of Object.entries(t))n[i]=Math.max((e=n[i])!=null?e:U,U)};function Oc(n,t){var e,i;for(let U of t.learned)n.learned.add(U);for(let[U,s]of Object.entries(t.beasts))Lc((i=(e=n.beasts)[U])!=null?i:e[U]={},s)}var sa=(n,t)=>{var e;return((e=n.beasts[t])==null?void 0:e.won)>0},CU=(n,t)=>{var e;return(e=t.find(i=>!sa(n,i)))!=null?e:t.at(-1)},qc=(n,t,e)=>t.indexOf(e)<=t.indexOf(CU(n,t));function Cc(n,t,{won:e,score:i,rank:U}){var r,c;let s=(c=(r=n.beasts)[t])!=null?c:r[t]={won:0,score:0,rank:-1},a=e&&!s.won;return s.won+=e,Lc(s,{score:i,rank:U}),a}var Mp=ue({"../data/beasts/bashe.js":()=>Promise.resolve().then(()=>(Qr(),Yr)),"../data/beasts/yinglong.js":()=>Promise.resolve().then(()=>(Xr(),Wr)),"../data/beasts/zhulong.js":()=>Promise.resolve().then(()=>(ta(),jr))});async function xp(n){let{default:t}=await Mp(`../data/beasts/${n}.js`),{name:e,source:i,traits:U,power:s,lore:a}=t;return{id:n,name:e,source:i,traits:U,power:s,lore:a,known:r=>sa(r,n),fight:r=>qc(r,Gn.beasts,n),best:r=>[bs.best,Qn[r.beasts[n].rank].name+"\u54C1",Wn(r.beasts[n].score)+"\u5206"].join(" ")}}var Gc=()=>Promise.all(Gn.beasts.map(xp));var Ep=n=>new Promise(t=>setTimeout(t,n));function Hc(n){let t=!1,e=!1,i=!1;async function U(){let r=await dy.loadArchive();if(!r.ok)return console.warn("\u5B58\u6863\u6CA1\u8BFB\u5230",r.code,r.logid);r.exist&&Oc(n,JSON.parse(r.archive)),t=!0}async function s(){if(e=!0,!i){for(i=!0,await a,t||await U();t&&e;){e=!1;let r=await dy.saveArchive(Nc(n));if(!r.ok){e=!0,console.warn("\u5B58\u6863\u6CA1\u5B58\u4E0A",r.code,r.logid);break}await Ep(3e3)}i=!1}}let a=U();return s}function ra(n,t,e){let i=Ve[n],U=i.deck.slice();if(t&&i.fixed)return U;for(let s=U.length-1;s>0;s--){let a=Math.floor(e()*(s+1));[U[s],U[a]]=[U[a],U[s]]}return U}function Dc(n,t,e){n.splice(n.length?1+Math.floor(e()*n.length):0,0,t)}function Pc(n,t,e){let i=Ve[t];return{type:n,group:t,side:e,phase:i,move:Ti[n],night:!!i.night}}function Vc({move:n},t){let[e,i]=n.window.zone;return n.answer==="center"?t>e&&t<i?0:t<.5?-1:1:t<e?-1:t>i?1:0}function zc({move:n,side:t},e,i){let U=n.window;return n.answer==="counter"?e>-U.gap?"\u5931":e>-U.sharp?"\u7D76":e>-U.counter?"\u96AA":null:e>U.open||e<-U.late||i!==(n.answer==="center"?0:-t)?"\u5931":e<-U.over?"\u5E73":e<=U.edge?"\u7D76":e<=U.risk?"\u96AA":"\u5E73"}function Zc({move:n},t){return n.fake?null:t>n.window.open?Ri.early:t<-n.window.late?Ri.late:Ji.missed}function Kc({cuts:n,direction:t},e){let i=[];for(let U=0;U<n;U++){let s=t.filter(a=>a!==i[U-1]);i.push(s[Math.floor((e*7+(U+1)**2*.618)%1*s.length)])}return i.map(U=>U*Math.PI/4)}function aa(n,t){let e=Math.abs(n-t)%(Math.PI*2);return e>Math.PI&&(e=Math.PI*2-e),e<ai.angle}function wp(n,t=!1){let[e,i]=t?ai.tap:ai.swipe,U=t?Math.abs(n):n;return U<=e?"\u7D76":U<=i?"\u96AA":"\u5E73"}function oa(n,t,e,i){let U=n===t?wp(i?e:e/t,i):void 0;return{hit:n,n:t,tier:U}}var Qi={};Re(Qi,{enter:()=>_p,exit:()=>Rp,update:()=>Sp});function $p(n,t){let{S:e,stage:i,timing:U,now:s,left:a}=n;if(n.act||n.bad||e.t<Math.max(.25,U.hit-U.ring-.1))return;let r=s(),{answer:c,window:o}=r.move,l=Vc(r,t),u=zc(r,a(),l);if(u===null)return;if(u==="\u5931"){n.bad={message:Zc(r,a())},c==="counter"&&(U.caught=Math.max(e.t,U.hit),i.hit.whiff(U.caught-e.t+Yn.swing)),c==="center"&&a()>0&&i.hit.parry(a()),c==="opposite"&&i.hit.hop(l,a());return}if(n.act=u,r.teach||(e.leads[e.i]=a()),c==="counter")return U.thrust=e.t,i.hit.thrust();n.warp=Math.max(1,a()/o.warp);let h=a()/n.warp;c==="center"?i.hit.parry(h):i.hit.hop(-r.side,h)}function ca(n,t){let{S:e,stage:i,now:U,best:s}=n,a=U();e.marks[e.i]=t,e.crack=(a.phase.need-e.deck.length)/a.phase.need;let r=na(a,t);n.keep=Ua(a,t)&&r>=s.score,n.keep&&(s.score=r),i.attack.grade(a,t),n.act&&n.go("recoil")}function _p(n,t){let{S:e,stage:i,now:U,learned:s}=n,a=U(),{move:r,phase:c}=a;e.t=-t,e.slow=1,n.act=n.bad=null,n.warp=1,a.teach=!s.has(a.type),s.add(a.type);let o=We.poses[(e.i*7+a.group)%We.poses.length],l=(a.teach?r.teachRear:r.rear)*c.pace,u=(a.teach?r.teachRun:r.run)*(a.night?We.nightSpeed:1);return n.timing={rear:l,hit:l+u,run:u,ring:.8*c.pace+.1,trick:Yn},i.attack.prepare(a,o,!e.i&&!e.round),{tap:h=>$p(n,h),rate:()=>e.slow}}function Sp(n,t){let{S:e,now:i,act:U,bad:s,timing:a,left:r,stage:c,go:o,next:l}=n,u=i(),h=u.move.window,p=u.move.answer==="counter",g=n.warp;if(e.slow=1,u.teach&&!U&&!s){if(p)!e.marks[e.i]&&r()<-h.gap-.01&&(g=.22);else{let d=r()-.1;d<.12&&(g=Math.max(.012,d/.12*.5))}g<.6&&(e.slow=.2)}let v=e.t;e.t+=t*g,c.attack.advance(u,a,e.t,v,t,U,s),p?s?e.t>=a.caught+Yn.hit&&o("miss"):U?e.t>=a.thrust+Yn.thrust&&ca(n,U):!e.marks[e.i]&&e.t>=a.hit+h.counter?ca(n,"\u5E73"):e.marks[e.i]&&e.t>a.hit+h.release&&l():U&&e.t>=a.hit?ca(n,U):!U&&e.t>a.hit+(s?0:h.late)&&o("miss")}function Rp(n){n.warp=1}var ns={};Re(ns,{enter:()=>Ry,exit:()=>by,update:()=>Ty});Se();function Ry(n){let{S:t,stage:e,act:i,best:U}=n,{move:s,night:a,phase:r,side:c}=n.now();e.remember();let o=i==="\u7D76"&&!a,l=o&&!t.deck.length,u=l?.46:s.recover*r.pace,h={side:c,tier:i,night:a,hot:o,flow:l,end:u,portrait(){n.keep&&(U.snap={...e.take(),..._s[s.still]})}};return n.reaction=h,n.show=e.play(yn[s.show],h),{rate:()=>Tt(.7,1,ot(.1,.4,t.h))}}function Ty({show:n,S:t,stage:e,reaction:i,next:U},s){n.update(s),e.guard.flash(i,t.h),t.h>i.end&&U()}function by(n){n.show.cancel(),!n.reaction.night&&!n.reaction.flow&&n.stage.guard.clearFlash(),n.reaction=null}var Mr={};Re(Mr,{enter:()=>Iy,exit:()=>Ay,update:()=>Fy});function Iy(n){let{S:t,stage:e}=n,{teach:i,type:U,side:s,night:a,move:r}=n.now(),c;i||(t.marks[t.i]="\u5931",c=--t.lives,Dc(t.deck,U,Math.random)),e.remember(),n.show=e.play(yn.miss,{side:s,night:a,life:c,ink:r.fake?Yn.ink:0,message:n.bad?n.bad.message:Ri.late})}function Fy({S:n,show:t,go:e,next:i},U){t.update(U),n.h>1.05&&(n.marks[n.i]?i():e("play",.1))}function Ay(n){n.show.cancel()}var is={};Re(is,{enter:()=>ky,exit:()=>Ly,update:()=>Ny});function ko({S:n,stage:t,chain:e,feed:i}){let U=n.cut;n.cut=null,e.index++,e.hit++,e.sum+=i?U.t-U.dur/1.2:U.t,e.wait=.13,e.early=!1,t.chain.slash(U,++n.cuts,i?null:Wn(e.hit))}function No(n,t){let{S:e,stage:i,chain:U,feed:s}=n;e.cut=null,i.text.reset(),i.chain.fail(Rs),i.audio.play("cue",0,.5,.6),e.combos[n.now().group]=oa(U.hit,U.plan.cuts,U.sum,s),U.reason=t,U.wait=.63}function ky(n){let{S:t,stage:e,feed:i}=n,{side:U,night:s,phase:a,group:r}=n.now(),{combo:c,armor:o}=a,l=i?c.feed:c;t.crack=0,t.cut=null;let u=Kc({...c,...l},t.seed+r*.37),h=n.chain={index:0,sum:0,hit:0,wait:.8,plan:l,early:!1};e.chain.begin(u,i),e.remember(),n.show=e.play(yn.break,{side:U,night:s,armor:o});let p=()=>h.index>0&&h.index<l.cuts&&!h.reason;return{canSwipe:()=>!!t.cut||p(),tap(g,v){!i||!t.cut||(e.chain.near(g,v)?ko(n):t.cut.t>.15&&No(n,Ji.missed))},swipe(g){i||(t.cut?aa(g,t.cut.ang)?ko(n):No(n,Ji.wrong):p()&&aa(g,u[h.index])&&(h.early=!0))}}}function Ny(n,t){let{S:e,stage:i,feed:U,learned:s,chain:a,show:r}=n,{phase:c,group:o}=n.now(),{plan:l,index:u}=a;if(r.update(t),a.reason){i.chain.draw(null,!1,t),i.chain.tell(a.reason,t,.62),a.wait-=t,a.wait<=0&&n.leave(!0);return}if(e.cut){let h=e.cut;h.t+=t,i.chain.draw(h,h.teach,t),h.t>h.dur&&No(n,Ji.late);return}if(e.h>.35&&i.chain.draw(null,!1,t),a.wait-=t,!(a.wait>0))if(u<l.cuts){let h=!U&&!s.has("cut");h&&s.add("cut"),e.cut=i.chain.point(u,h?ai.firstLimit:l.limit,h),i.hit.coil(e.cut.ang),a.early&&ko(n)}else if(u===l.cuts){a.index++,a.wait=.5;let h=oa(a.hit,l.cuts,a.sum,U);e.combos[o]=h,h.tier&&n.go("ult",h.tier)}else n.leave()}function Ly(n){n.show.cancel(),n.stage.chain.hide(),n.S.cut=null,n.chain=null}var xr={};Re(xr,{enter:()=>Oy,exit:()=>Cy,update:()=>qy});function Oy(n,t){let{stage:e,S:i,best:U}=n,{side:s,phase:a}=n.now(),r={...a.ultimate,side:s,tier:t,sd:Math.random()<.5?1:-1,k:t==="\u7D76"?1.2:t==="\u96AA"?1:.8,portrait(){let c=ia(a,t);c<U.score||(U.score=c,U.snap={...e.take(),crop:r.crop,lift:r.lift,haze:r.haze,open:r.open})}};return n.special=r,e.special.start(r),n.show=e.play(r.timeline,r),{rate:()=>i.h<r.wind?.22:r.still?.03:1}}function qy({S:n,stage:t,show:e,special:i,leave:U},s){e.update(s),n.h-i.peak>i.end&&U()}function Cy(n){n.show.cancel(),n.stage.special.close(),n.stage.audio.hush(n.now().phase.bed,.3),n.special=null}var Lo={};Re(Lo,{enter:()=>Gy,exit:()=>Dy,update:()=>Hy});function Gy(n){n.stage.remember(),n.show=n.stage.play(yn.dawn,{})}function Hy({broken:n,show:t,regroup:e},i){t.update(i*(n?4:1)),t.time>1.12&&e()}function Dy({show:n,stage:t}){n.cancel(),t.sky.dawnEnd()}var Oo={};Re(Oo,{enter:()=>Py,exit:()=>zy,update:()=>Vy});function Py(n){var i;let{power:t}=We,e=yn[(i=t==null?void 0:t.show)!=null?i:"dusk"];n.stage.remember(),n.show=n.stage.play(e,{power:t}),n.until=Math.max(...e.map(U=>U.to))-.05}function Vy({broken:n,show:t,until:e,S:i,regroup:U},s){i.night=!0,t.update(s*(n&&!We.power?6:1)),t.time>e&&U()}function zy({show:n}){n.cancel()}var ss={};Re(ss,{enter:()=>Zy,exit:()=>Jy,update:()=>Ky});function Lu({stage:n,progress:t,shelf:e,face:i},U,s){let a=Math.ceil(e.length/4),r=e.findIndex(u=>u.id===U),c=0;function o(){if(r>=0)return n.album.show({progress:t,beast:e[r],page:r,pages:e.length});let u=e.slice(c*4,c*4+4);n.album.show({progress:t,cards:u,page:c,pages:a,total:e.length,won:e.filter(h=>h.known(t)).length})}function l(u){r<0?c=(c+u+a)%a:r=(r+u+e.length)%e.length,o()}return o(),{tap(u,h){let p=n.album.at(u,h);if(p){if(p.fight)return i(p.fight);if(p.turn)return l(p.turn);if(p.back&&r<0)return s();p.back&&(c=Math.floor(r/4)),r=e.findIndex(g=>g.id===p.look),o()}},swipe(u){Math.abs(Math.cos(u))>.7&&l(Math.cos(u)<0?1:-1)}}}function Zy(n){var d;let{S:t,stage:e,best:i,begin:U,face:s,progress:a,save:r,line:c}=n,o=t.lives?[]:n.rest(),l=Fc(t.beats,t.marks,t.combos,t.lives,o,n.feed,t,Math.random);t.said.push(l.line);let u=Cc(a,ci.id,l);r();let h=l.won&&CU(a,c),p=h&&h!==ci.id?()=>s(h):U,g={r:l,total:ea,snap:i.snap,items:Ac(t.beats,t.marks,t.combos),fail:(d=Ti[l.next[2]])==null?void 0:d.fail,fresh:u,ahead:p!==U,done:99};n.page=g,t.res=l,t.round++,e.audio.hush(0,.5),e.text.fade();let v=()=>{g.leaf=null,e.album.hide()};return{tap(f,y){if(g.leaf)return g.leaf.tap(f,y);!e.ready()||t.h<=g.done+.5?t.h>1.2&&(t.h=Math.max(t.h,9)):e.card.asks(f,y)?g.leaf=Lu(n,u&&ci.id,v):p()},swipe:f=>{var y;return(y=g.leaf)==null?void 0:y.swipe(f)},canSwipe:()=>!!g.leaf}}function Ky({S:n,stage:t,page:e}){!e.leaf&&t.card.show(e,n.h)&&(e.done=n.h)}function Jy(n){n.stage.album.hide(),n.stage.card.hide(),n.stage.audio.hush(1.6,1.5),n.page=null}var By={play:Qi,recoil:ns,miss:Mr,break:is,ult:xr,dawn:Lo,dusk:Oo,card:ss};function Ou(n,{progress:t,save:e,line:i,shelf:U}){let{learned:s}=t,a={round:0,slow:1,said:[]},r=()=>a.beats[a.i],c=()=>w.timing.hit-a.t,o,l;function u($,_){o==null||o.exit(w),w.show=null,a.mode=$,a.h=0,o=By[$],l=o.enter(w,_)}function h($,_=0){a.night=!!Ve[$].night,a.side=a.first&&Ve[$].fixed?-a.side:Math.random()<.5?-1:1,a.beats.push(Pc(a.deck.shift(),$,a.side)),a.i=a.beats.length-1,u("play",_)}function p($=w.feed){w.feed=$,o==null||o.exit(w),o=null;let _=!OU.every(b=>s.has(b));Object.assign(a,{seed:_?.2:Math.random(),first:_,side:1,beats:[],deck:ra(0,_,Math.random),marks:[],leads:[],seconds:0,combos:[],cuts:0,crack:0,lives:We.lives,res:null,cut:null}),w.best={score:-1,snap:null},n.reset(),h(0,_?.5:.15)}async function g($){w.facing||(w.facing=!0,await n.turn(await qU($)),w.facing=!1,p())}function v(){if(!a.lives)return u("card");if(a.marks[a.i]!=="\u5931"&&!a.deck.length)return u("break");h(r().group)}function d($=!1){w.broken=$;let _=Ve[r().group+1];u(_?_.night?"dusk":"dawn":"card")}function f(){let $=r().group+1;a.deck=ra($,a.first,Math.random),n.regroup(),h($)}function y(){return[...a.deck,...Ve.slice(r().group+1).flatMap($=>$.deck)]}function m(){return o===Qi||o===ns||o===Mr}function M($){var x,T;let _=n.card.staged,b=n.start($,{phase:r().phase,active:m(),breaking:o===is,h:a.h,crack:a.crack,remaining:a.crack===1?"\u7532\u7834":"\u9918"+Wn(Math.round((1-a.crack)*r().phase.need))+"\u7532",night:a.night});o!==Qi&&(a.h+=b),o!==ss&&(a.seconds+=$),o.update(w,b);let E=o===is||o===ns;n.end($,b,{frozen:_,card:o===ss,night:a.night,tilt:o===Qi,rate:(T=(x=l==null?void 0:l.rate)==null?void 0:x.call(l))!=null?T:1,reacting:E||o===xr,follow:E,h:a.h})}let w={S:a,stage:n,feed:!1,learned:s,progress:t,save:e,line:i,shelf:U,now:r,left:c,rest:y,go:u,next:v,leave:d,regroup:f,begin:p,face:g};return{S:a,step:M,now:r,left:c,begin:p,face:g,feed:()=>w.feed,key:()=>w.timing,tap($=.5,_=.3){var b;n.audio.unlock(),(b=l==null?void 0:l.tap)==null||b.call(l,$,_)},swipe($){var _;w.feed||(_=l==null?void 0:l.swipe)==null||_.call(l,$)},canSwipe:()=>{var $;return!!(($=l==null?void 0:l.canSwipe)!=null&&$.call(l))}}}var qu="./a/surf-AG3QI66F.png";Qt();ye();Se();var Zu=.856;function Ku(n,t,e){let i={value:Array.from({length:3},()=>new Zt(0,0,1,0))},U=new wt(En,new $t({transparent:!0,depthTest:!1,depthWrite:!1,blending:Ie,blendSrc:ve,blendDst:ae,blendSrcAlpha:Fe,blendDstAlpha:ae,uniforms:{uSurf:{value:n},uInk:{value:t.ink},uWave:i,uAsp:e.uAsp,uTime:e.uTime,uNightK:e.uNightK},vertexShader:"varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Jt+`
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
        }`}));U.frustumCulled=!1,U.renderOrder=e.art.surf,U.visible=!1;function s({timeline:r},c,o){let{from:l,to:u,hit:h,height:p,side:g,keep:v=0,x:d=0}=c,f=r.filter(_=>_.track===c.track).indexOf(c)%3,y=ot(l,h,o),m=ot(h+.1,Math.min(u,h+.46),o)*(1-v),M=y*(1-m)*(1-ot(u-(v?.42:.01),u,o)),w=y*(1-.85*ot(h+.2,h+.55,o)),$=(2.03+p*M)/13.43;i.value[f].set(d+g*(.05-.16*(1-y)+.03*m),M>.001?$:0,g,w),U.visible=i.value.some(_=>_.y>.12)}function a(){U.visible=!1,i.value.forEach(r=>r.set(0,0,1,0))}return{sheet:U,rise:s,ebb:a,uWave:i}}var Ju="./a/ink-LG7H5XPC.jpg";var Bu="./a/silk-GMH4LQA4.png";var Yu="./a/far-P2DLLNPR.jpg";var Qu="./a/cliff-l-F66MRJQ7.jpg";var Wu="./a/cliff-r-YL2BQPYU.jpg";var Xu="./a/rock-JJJZH64B.jpg";Qt();ye();var ju=`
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
`;var th=[768,1568],mn=Math.PI/180,eh={neck:[0,0],hand:[0,0],bone:[0,0]},$n=(n,t,e)=>Math.min(e,Math.max(t,n)),wr=n=>(n=$n(n,0,1))*n*(3-2*n),zi=([n,t])=>[n-th[0],th[1]-t],Zi=([n,t],[e,i],U)=>{let s=Math.cos(U),a=Math.sin(U);return[e+(n-e)*s-(t-i)*a,i+(n-e)*a+(t-i)*s]},wn=(n,t)=>Math.atan2(t[1]-n[1],t[0]-n[0]),rs=(n,t)=>Math.hypot(t[0]-n[0],t[1]-n[1]),as=n=>Math.atan2(Math.sin(n),Math.cos(n)),n2=140,i2=72;function nh(n,t,e){let i=t*mn;return n*Math.cos(i)-Math.sin(i)*i2*e*Math.max(0,1-(n/n2)**2)}function ih(n,[t,e]){let i=(n-t)*mn,U=Math.cos(t*mn),s=Math.sin(t*mn),a=Math.cos(i),r=Math.sin(i)*e;return[a*U-r*s,a*s+r*U]}function Uh(n){var c;let t={};for(let[o,l]of Object.entries(n.bodies)){let u=zi(l.hip),h=zi(l.neck);t[o]={...l,hip:u,neck:h,armR:zi(l.armR),armL:zi(l.armL),lean:(wn(u,h)-Math.PI/2)/mn,tall:h[1]-u[1]}}let e={};for(let[o,l]of Object.entries(n.arms)){let[u,h,p,g]=[l.at,l.elbow,l.wrist,l.grip].map(zi),v=Math.sign(as(wn(u,h)-wn(u,g)))||1;e[o]={parts:l.parts,right:(c=l.parts[2])==null?void 0:c.startsWith("handR"),held:l.held*mn,at:u,elbow:h,wrist:p,grip:g,bend:v,a:rs(u,h),b:rs(h,g),fore:wn(h,g)}}let i=["L","R"].map(o=>({part:"leg"+o,foot:zi(n.foot[o]),knee:zi(n.foot["knee"+o])})),U={neck:[0,0],tip:[0,0],root:[0,0],grip:[0,0],shoulder:[0,0],elbow:[0,0]};function s(o,l,u,h){let p=wn(o,l),g=wn(u,h),v=rs(u,h)/rs(o,l),d=$n(1/Math.sqrt(v),.86,1.12),f=Math.cos(p),y=Math.sin(p),m=Math.cos(g),M=Math.sin(g);return(w,$)=>{let _=((w-o[0])*f+($-o[1])*y)*v,b=(-(w-o[0])*y+($-o[1])*f)*d;return[u[0]+_*m-b*M,u[1]+_*M+b*m]}}function a(o,l,u,h,p,g,v=eh.bone){let{parts:d,at:f,elbow:y,grip:m,bend:M,fore:w}=l,$=l.a+v[0],_=l.b+v[1],b=Math.max(rs(u,h),Math.abs($-_)+4),E=Math.max(1,b/(($+_)*.992));$*=E,_*=E;let x=wn(u,h),T=Math.acos($n(($*$+b*b-_*_)/(2*$*b),-1,1)),L=$*Math.cos(T),N=$*Math.sin(T)*M*g,R=[u[0]+L*Math.cos(x)-N*Math.sin(x),u[1]+L*Math.sin(x)+N*Math.cos(x)],A=s(y,m,R,h);if(d[2]){let q=as(wn(R,h)-w),O=p===null?0:$n(as(p-l.held-q),-.75,.75)*.55;p!==null&&l.right&&(U.fist=O),o(d[2],(C,H)=>Zi(Zi([C+h[0]-m[0],H+h[1]-m[1]],h,q),h,O))}return d[1]&&o(d[1],A),o(d[0],s(f,y,u,R)),R}function r(o,l,u,h,p,g=eh){var at;let v=t[o.body],d=t[(at=o.legs)!=null?at:o.body],[f,y]=o.at,m=[o.hip[0]+f,o.hip[1]+y],M=(o.lean-v.lean)*mn,[w,$]=o.twist,_=(B,tt)=>{let G=(tt-v.hip[1])/v.tall,dt=wr(G+20/v.tall),pt=$n(G,0,1),mt=(v.neck[0]-v.hip[0])*pt,yt=mt+nh(B-v.hip[0]-mt,w+($-w)*pt,1-pt**4),[Yt,st]=Zi([yt,tt-v.hip[1]],[0,0],M*(.12+.88*dt));return[Yt+m[0]+g.neck[0]*pt,st+m[1]+g.neck[1]*pt]},b=_(...v.armR),E=_(...v.armL),x=ih(o.hand[0],o.plane),T=[0,1].map(B=>b[B]+x[B]*o.hand[1]+g.hand[B]),L=ih(o.sword,o.plane),N=Math.hypot(...L),R=Math.atan2(L[1],L[0]),A=Math.max(.2,N)*o.len;U.grip=T,U.tip=[T[0]+Math.cos(R)*p.tip*A,T[1]+Math.sin(R)*p.tip*A],U.root=[T[0]+Math.cos(R)*p.edge*A,T[1]+Math.sin(R)*p.edge*A],Object.assign(U,{way:R,shoulder:b,hip:m});let q=()=>{let B=Math.cos(R),tt=Math.sin(R);h(null,(G,dt)=>[T[0]+G*A*B-dt*tt,T[1]+G*A*tt+dt*B])},O=()=>U.elbow=a(h,e[o.arm],b,T,R,o.flex,g.bone),C=()=>{let B=o.hold?[T[0]-Math.cos(R)*p.butt*A,T[1]-Math.sin(R)*p.butt*A]:[E[0]+Math.cos(o.off[0]*mn)*o.off[1],E[1]+Math.sin(o.off[0]*mn)*o.off[1]];a(h,e[o.rest],E,B,o.hold?R:null,1)};o.over||q(),o.rest&&C(),o.over||O();let{kneel:H}=d;H||i.forEach((B,tt)=>{let G=[B.foot[0]+o.feet[tt*2]+f,B.foot[1]+o.feet[tt*2+1]+y],dt=[m[0]+(tt?46:-46)*Math.cos(w*mn),m[1]-60],pt=wn(B.foot,B.knee),mt=wn(G,dt),yt=$n(as(mt-pt)*.92,-.8,.8)+o.toe[tt]*mn;h(B.part,(Yt,st)=>{let I=wr((st-30)/170),[S,K]=Zi([G[0]+Yt-B.foot[0],G[1]+st-B.foot[1]],G,yt*I+o.toe[tt]*mn*(1-I)),nt=wr((st-185)/120);return[S+(dt[0]-S)*nt*.72,K-nt*26]})});let{hip:k}=d,D=f+(o.feet[0]+o.feet[2])/2,Z=y+Math.min(o.feet[1],o.feet[3])*.8,V=m[1]-y-k[1],Q=M*.16;h("skirt"+d.tag,(B,tt)=>{let G=$n((k[1]-tt)/(k[1]-150),0,1.12),dt=G**1.35,pt=(B-k[0])/420,mt=$n(Math.abs(pt),0,1),[yt,Yt]=Zi([nh(B-k[0],w*$n(1-dt,0,1),1),tt-k[1]],[0,0],Q*(1-dt)),st=H?1:1-$n(V/900,-.2,.2)*dt,I=dt*(.35+.65*mt),S=Math.sin(u*2.3-B*.011+G*2)*9*dt*mt+Math.sin(u*3.7-B*.021+tt*.01)*4*dt*mt,K=o.feet[pt>0?2:0]-(o.feet[0]+o.feet[2])/2,nt=yt*st+m[0]+(D+k[0]-m[0])*dt*(H?0:.75)+K*dt*mt*.9+l.x*I,it=Yt+m[1]+((Z-y)*dt-V*dt*(H?1:.86))+l.y*I*(.4+.6*mt)+S;return H||(it=Math.max(it,Z+8+60*G*0)),[nt,it]});let Ut=_(...v.neck);U.neck=Ut;let ut=o.head*mn;h("head"+v.tag,(B,tt)=>{let G=$n((v.neck[0]-50-B)/160,0,1),[dt,pt]=Zi([B-v.neck[0],tt-v.neck[1]],[0,0],ut);return[Ut[0]+dt-l.x*G*.1,Ut[1]+pt+Math.sin(u*5-B*.03)*7*G-l.y*G*.1]});let Y=e[o.arm],et=$n(as(wn(b,T)-wn(Y.at,Y.grip)),-.9,.9)*.22;return h("torso"+v.tag,(B,tt)=>{let G=Math.hypot(B-v.armR[0]-20,tt-v.armR[1]+10),dt=wr(1-G/120),[pt,mt]=_(B,tt);return dt>0?Zi([pt,mt],[b[0]-60,b[1]-20],et*dt):[pt,mt]}),o.over&&(q(),O()),U}return{solve:r,out:U,bodies:t,arms:e}}var $r=1500,os=2.52/1400,U2=22,sh=`attribute vec2 aux; varying vec2 v; varying vec2 k; varying vec2 w; invariant gl_Position;
void main(){ v=uv; k=aux; w=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position.z-=aux.y*.0004*gl_Position.w; }`,rh="varying vec2 v,k,w; uniform sampler2D t,uItem; vec3 pick(){ return k.x<.5?texture2D(t,v).rgb:texture2D(uItem,v).rgb; }";function ah({map:n,item:t,atlas:e,thing:i,tex:U,art:s,u:a}){var O,C;let r=Uh(e),c=new Float32Array($r*3),o=new Float32Array($r*2),l=new Float32Array($r*2),u=new Uint16Array($r*6),h=new fe,p=(H,k)=>new ge(H,k).setUsage(Pi);h.setAttribute("position",p(c,3)),h.setAttribute("uv",p(o,2)),h.setAttribute("aux",p(l,2)),h.setIndex(p(u,1));let g={t:{value:n},uItem:{value:t},uInk:{value:U.ink},uLine:{value:2},uGlow:{value:1},uRes:a.uRes,uHit:a.uHit,uNight:a.uNight,uDawn:a.uDawn,uRift:a.uRift},v={side:te,transparent:!0,blending:Ie,blendSrc:ve,blendDst:ae,blendSrcAlpha:Fe,blendDstAlpha:ae,uniforms:g,vertexShader:sh},d=new wt(h,new $t({...v,depthFunc:So,fragmentShader:rh+`uniform float uLine; void main(){ vec3 c=pick(); float a=c.b; if(a<.02) discard; vec3 q=c/max(a,.02);
        gl_FragColor=vec4(q.r,q.g*uLine,0.,1.)*a; }`})),f=new wt(h,new $t({side:te,transparent:!0,depthWrite:!1,depthFunc:yU,blending:Ie,blendSrc:Fe,blendDst:ve,blendSrcAlpha:ve,blendDstAlpha:ve,uniforms:g,vertexShader:sh,fragmentShader:Jt+ju+rh+`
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
          gl_FragColor=vec4(0.,0.,0.,a*g*nightAt(gl_FragCoord.xy/uRes,uRes.x/uRes.y)); }`}));d.renderOrder=s.man,f.renderOrder=s.man+s.gildOffset,d.frustumCulled=f.frustumCulled=!1,d.add(f);let y=0,m=0,M=0;function w(H,k,[D,Z],V,Q){let[Ut,ut,Y,et]=H,at=y;M++;for(let B=0;B<=Z;B++)for(let tt=0;tt<=D;tt++){let G=tt/D,dt=B/Z,[pt,mt]=V(Ut+(Y-Ut)*G,ut+(et-ut)*dt);c[y*3]=pt*os,c[y*3+1]=(mt+U2)*os,c[y*3+2]=0,o[y*2]=k[0]+(k[2]-k[0])*G,o[y*2+1]=1-(k[1]+(k[3]-k[1])*dt),l[y*2]=Q,l[y*2+1]=M,y++}for(let B=0;B<Z;B++)for(let tt=0;tt<D;tt++){let G=at+B*(D+1)+tt,dt=G+D+1;u[m++]=G,u[m++]=dt,u[m++]=G+1,u[m++]=G+1,u[m++]=dt,u[m++]=dt+1}}let[$,_]=i.size,[b,E]=i.grip,x=[-b,E,$-b,E-_],T={tip:$-b-8,edge:(O=i.edge)!=null?O:96,butt:(C=i.butt)!=null?C:44},L={};for(let[H,k]of Object.entries(e.parts)){let[D,Z,V,Q]=k.box;L[H]=[D-768,1568-Z,V-768,1568-Q]}let N=(H,k)=>{if(H===null)return w(x,[0,0,1,1],[6,1],k,1);let D=e.parts[H];w(L[H],D.uv,D.grid,k,0)};function R(H,k,D,Z){y=m=M=0;let V=r.solve(H,k,D,N,T,Z);return A(m),V}function A(H){for(let k of Object.values(h.attributes))k.needsUpdate=!0;h.index.needsUpdate=!0,h.setDrawRange(0,H)}return{man:d,uniforms:g,shape:R,show:A,joints:(H,k,D,Z)=>r.solve(H,k,D,()=>{},T,Z),arms:r.arms,geometry:h,pos:c,uv:o,aux:l,index:u,count:()=>[y,m]}}var s2={at:2,hip:2,lean:1,twist:2,head:1,hand:2,sword:1,len:1,plane:2,off:2,feet:4,toe:2,flex:1,veil:1,glow:1,size:1},r2=["body","arm","rest","hold","over","face"],Po={line:n=>n,in:n=>n*n*n,out:n=>1-(1-n)**3,soft:n=>n*n*(3-2*n),snap:n=>1-(1-n)**5,back:n=>1+2.4*(n-1)**3+1.4*(n-1)**2},a2={lean:"chest",hand:"arm",plane:"arm",off:"arm",flex:"arm",sword:"sword",len:"sword",head:"head"},o2={hip:[0,.85],chest:[.03,.92],arm:[.06,.97],sword:[.11,1],head:[0,1]},c2={hip:[0,.9],chest:[.03,.95],arm:[.06,1],sword:[.09,1],head:[0,1]},ch=(n,[t,e])=>Math.min(1,Math.max(0,(n-t)/(e-t)));function l2(n,t){return Object.fromEntries(Object.entries(n==="snap"?c2:o2).map(([i,U])=>[i,Po[i==="head"?"soft":n](ch(t,U))]))}var Ho=(n,t)=>n+Math.round((t-n)/360)*360;function u2(n,t){let e=r=>Ho(r.sword-r.hand[0],0),i=e(t)-e(n),[U,s]=[-360,0,360].map(r=>{let c=Ho(n.hand[0],t.hand[0])+r;return[c,t.sword-(t.hand[0]-c)-i]}).sort((r,c)=>a(r)-a(c))[0];function a([r,c]){return Math.abs(t.sword-c)+Math.abs(t.hand[0]-r)/2}n.hand[0]=U,n.sword=s}var _r=n=>Object.fromEntries(Object.entries(n).map(([t,e])=>[t,Array.isArray(e)?e.slice():e]));function Do(n){let{feet:t,toe:e}=n;return Object.assign(_r(n),{at:[-n.at[0],n.at[1]],hip:[-n.hip[0],n.hip[1]],lean:-n.lean,twist:[-n.twist[0],-n.twist[1]],head:-n.head,hand:[180-n.hand[0],n.hand[1]],sword:180-n.sword,plane:[-n.plane[0],n.plane[1]],off:[180-n.off[0],n.off[1]],feet:[-t[2],t[3],-t[0],t[1]],toe:[-e[1],-e[0]],flex:Math.cos((180-n.hand[0]-195)*Math.PI/180)>.5?-1:1,face:-n.face})}function h2(n){var i;let t={},{base:e}=n;for(let[U,s]of Object.entries(n)){if(U==="base")continue;let a=e,r=s.keys.map(o=>a={...a,e:"soft",...o}),c=typeof((i=s.trail)==null?void 0:i[0])=="number"?[s.trail]:s.trail;t[U]={...s,trail:c,keys:r},r.forEach((o,l,u)=>o.prev=l&&u[l-1].face!==o.face?Do(u[l-1]):u[l-1])}return{base:{...e},acts:t}}var f2=.16,Co=[46,-60],Go=[-210,217];function d2(n,t,e,i,U){let s=(l,u)=>[l.at[0]+l.hip[0]+(u?Co[0]:-Co[0]),l.at[1]+l.hip[1]+Co[1]],a=(l,u)=>l.at[0]+l.feet[u*2]+Go[u],r=[0,1].map(l=>a(e,l)-a(t,l)),c=Math.abs(r[0])>=Math.abs(r[1])?0:1,o=Math.abs(r[1-c])>6;r.forEach((l,u)=>{let h=Po.soft(ch(i,U<f2?u===c?[0,.9]:[.1,1]:o?u===c?[.06,.58]:[.46,1]:[.08,.94]));if(Math.abs(l)<1)return void(n.feet[u*2]=a(t,u)+l*h-n.at[0]-Go[u]);let p=s(t,u),g=s(e,u),v=s(n,u),d=[[a(t,u)-p[0],-p[1]],[a(e,u)-g[0],-g[1]]],[f,y]=d.map(([N,R])=>Math.atan2(N,-R)),[m,M]=d.map(N=>Math.hypot(...N)),w=f+(y-f)*h,$=Math.sin(Math.PI*h)*Math.min(44,Math.abs(l)*.32),_=m+(M-m)*h-$,b=[0,1].map(N=>(p[N]-v[N])*(1-h)+(g[N]-v[N])*h),E=Math.min(1,Math.abs(l)/120),x=a(t,u)+l*h,T=x+(v[0]+b[0]+Math.sin(w)*_-x)*E,L=$+(v[1]+b[1]-Math.cos(w)*_-$)*E;n.feet[u*2]=T-n.at[0]-Go[u],n.feet[u*2+1]=h>0&&h<1?Math.max($*.5,L):0,n.toe[u]+=Math.sin(Math.PI*h)*Math.min(12,Math.abs(l)*.1)*(u?1:-1)})}var oh=({at:n,feet:t})=>!n[1]&&!t[1]&&!t[3];function lh(n,t=[]){let{base:e,acts:i}=h2(n),U=_r({...e,body:e.body}),s=_r(U),a=null,r=0,c=1,o=null,l=0;function u(v,{lead:d,then:f,coil:y=0}={}){let m=i[v];if(!m)throw Error("\u52A8\u4F5C\u8868\u91CC\u6CA1\u6709 "+v);if(l&&a===m&&!y)return void(l=0);a=m,g.name=v,r=0,o=f,l=y,c=d===void 0?1:m.beat/Math.max(.017,d);let[M]=m.keys;s=U.face===M.face?_r(U):Do(U),u2(s,M),s.off[0]=Ho(s.off[0],M.off[0])}function h(){var T,L;let{keys:v}=a,d=v.findIndex(N=>N.t>=r);d<0&&(d=v.length-1);let f=v[d],y=d?f.prev:s,m=d?v[d-1].t:0,M=f.t>m?Math.min(1,(r-m)/(f.t-m)):1,w=Po[f.e](M),$=l2(f.e,M);for(let[N,R]of Object.entries(s2)){let A=$[(T=a2[N])!=null?T:"hip"];if(R===1)U[N]=y[N]+(f[N]-y[N])*A;else for(let q=0;q<R;q++)U[N][q]=y[N][q]+(f[N][q]-y[N][q])*(N==="twist"&&q?$.chest:A)}oh(y)&&oh(f)&&d2(U,y,f,M,(f.t-m)/(l?a.keys[0].t/l:r<a.beat?c:1));let _=t.includes(f.body),b=(L=y.legs)!=null?L:y.body,E=(N,R,A)=>t.includes(N)===_?.5:_?R:A,x=(_||t.includes(y.body)?w:$.arm)>=E(y.body,.3,.68)?f:y;for(let N of r2)U[N]=x[N];U.legs=w>=E(b,.85,.22)?f.body:b}function p(v){if(a){if(l){let[d]=a.keys;return r=Math.min(d.t,r+v*d.t/l),h()}r+=v*(a.beat&&r<a.beat?c:1),h(),r>=a.keys[a.keys.length-1].t&&(o!=null?o:a.then)&&u(o!=null?o:a.then)}}let g={name:null,now:U,play:u,step:p,has:v=>!!i[v],flip:()=>Object.assign(U,Do(U)),get time(){return r},get edge(){var d,f;let v=l?null:(d=a==null?void 0:a.trail)==null?void 0:d.find(([y,m])=>r>=y&&r<=m);return v?(f=v[2])!=null?f:1:0}};return g}Qt();ye();var cs=56,p2=.12,m2=8;function uh(n,t,e){let i=new Float32Array(cs*6),U=new Float32Array(cs*8),s=new fe;s.setAttribute("position",new ge(i,3).setUsage(Pi)),s.setAttribute("aux",new ge(U,4).setUsage(Pi));let a=[];for(let h=0;h<cs-1;h++)a.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2);s.setIndex(a);let r=new wt(s,new $t({...de,side:te,depthTest:!1,uniforms:{uInk:{value:n.ink},uNight:e},vertexShader:"attribute vec4 aux; varying vec4 v; void main(){ v=aux; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Jt+`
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
        gl_FragColor=vec4(0.,a*mix(.86,.45,uNight),0.,a*mix(1.35,.74+.36*core,uNight)); }`}));r.renderOrder=t.arc,r.frustumCulled=!1,r.visible=!1;let c=[];function o(h,p,g){let v=c[1];v&&Math.hypot(h[0]-v.tip[0],h[1]-v.tip[1])<p2&&c.shift(),c.unshift({tip:h,root:p,gain:g,age:0}),c.length>cs&&(c.length=cs)}function l(h,p){for(let d of c)d.age+=h/p;for(;c.length&&c[c.length-1].age>=1;)c.pop();if(r.visible=c.length>1,!r.visible)return;let g=0,v=c.map((d,f)=>g+=f?Math.hypot(d.tip[0]-c[f-1].tip[0],d.tip[1]-c[f-1].tip[1]):0);for(let d=0;d<c.length;d++){let f=c[d],y=d*6,m=d*8;i[y]=f.tip[0],i[y+1]=f.tip[1],i[y+3]=f.root[0],i[y+4]=f.root[1],U[m]=0,U[m+4]=1,U[m+1]=U[m+5]=f.age,U[m+2]=U[m+6]=f.gain,U[m+3]=U[m+7]=v[d]/Math.max(g,.5)}for(let d=0;d<m2;d++)for(let f of[0,1,3,4]){let y=i[f];for(let m=6+f;m<(c.length-1)*6;m+=6){let M=i[m];i[m]=(y+2*M+i[m+6])/4,y=M}}s.attributes.position.needsUpdate=s.attributes.aux.needsUpdate=!0,s.setDrawRange(0,(c.length-1)*6)}function u(){c.length=0,r.visible=!1}return{mesh:r,add:o,update:l,clear:u,path:c}}var hh=n=>JSON.parse(JSON.stringify(n)),g2=1/960,v2=.16;function fh({g:n,maps:t,tex:e,art:i,u:U,weapon:s,acts:a,atlas:r,thing:c}){let o=ah({map:t.fig,item:t.item,atlas:r,thing:c,tex:e,art:i,u:U}),{man:l}=o,u=uh(e,i,U.uNight),h=Object.keys(r.bodies).filter(C=>r.bodies[C].kneel),p=lh(a,h);n.add(l,u.mesh),l.position.set(.35,-4.4,11),u.mesh.position.z=11;let g={x:0,y:0,vx:0,vy:0},v={neck:[0,0],hand:[0,0],bone:[0,0]},d=hh(v),f=0,y=null,m=0,M=null,w=0,$=1,_=([C,H])=>[l.position.x+C*os*l.scale.x,l.position.y+(H+22)*os*l.scale.y];function b(C){C!==$&&p.flip(),$=C}function E(){let C=$*p.now.face;C*l.scale.x<0&&(g.x*=-1,g.vx*=-1,M=null),l.scale.set(C*p.now.size,p.now.size,1)}function x(C){let{at:H,hip:k,feet:D}=p.now,Z=H[0]+k[0]+(D[0]+D[2])*.2,V=H[1]+k[1];if(M&&C>0){let Q=Math.max(-90,Math.min(90,Z-M[0])),Ut=Math.max(-70,Math.min(70,V-M[1]));g.vx-=Q*9,g.vy-=Ut*6,g.vx+=(-g.x*120-g.vx*9)*C,g.vy+=(-g.y*150-g.vy*11)*C,g.x=Math.max(-190,Math.min(190,g.x+g.vx*C)),g.y=Math.max(-90,Math.min(150,g.y+g.vy*C))}M=[Z,V]}function T(C){f=Math.max(0,f-C/v2);let H=f*f*(3-2*f);for(let k in v)d[k].forEach((D,Z)=>d[k][Z]=v[k][Z]*H)}function L(C){let H={body:p.now.body,arm:p.now.arm,face:p.now.face};p.step(C),T(C);let{now:k}=p;if(H.face!==k.face)return f=0,void T(0);if(H.body===k.body&&H.arm===k.arm)return;let D=Y=>hh(o.joints(Y,g,m,d)),Z=D({...k,...H}),V=D(k),[Q,Ut]=[o.arms[H.arm],o.arms[k.arm]];f=1;for(let Y of[0,1]){v.neck[Y]=d.neck[Y]+Z.neck[Y]-V.neck[Y];let[et,at]=Y?[Ut.b,Q.b]:[Ut.a,Q.a];v.bone[Y]=Math.min(et*.1,d.bone[Y]+at-et)}T(0);let ut=D(k);for(let Y of[0,1])v.hand[Y]=d.hand[Y]+Z.grip[Y]-ut.grip[Y];T(0)}function N(){E(),o.uniforms.uGlow.value=p.now.glow,y=o.shape(p.now,g,m,d)}function R(C){let H=C;for(;H>1e-6;){let k=p.edge?Math.min(g2,H):H;H-=k,m+=k,L(k),x(k),p.edge&&!w&&u.clear(),w=p.edge,p.edge&&(E(),y=o.joints(p.now,g,m,d),u.add(_(y.tip),_(y.root),p.edge)),u.update(k,.2)}N()}function A(){u.clear(),Object.assign(g,{x:0,y:0,vx:0,vy:0}),M=null,p.play("ready"),p.step(9),f=0,T(0),N()}A();function q(){let{pos:C,uv:H,aux:k,index:D,count:Z}=o,[V,Q]=Z();return{pos:C.slice(0,V*3),uv:H.slice(0,V*2),aux:k.slice(0,V*2),index:D.slice(0,Q),path:u.path.map(Ut=>({...Ut}))}}function O(C){for(let H of["pos","uv","aux","index"])o[H].set(C[H]);o.show(C.index.length),u.path.splice(0,99,...C.path),u.update(0,1)}return{names:{bodies:Object.keys(r.bodies),arms:Object.keys(r.arms)},take:q,put:O,man:l,figure:o,trail:u,film:p,carry:d,face:b,tick:R,act:p.play,rest:A,get facing(){return Math.sign(l.scale.x)},tip:C=>C.set(..._(y.tip),l.position.z+.2),grip:C=>C.set(..._(y.grip),l.position.z+.2),neck:C=>C.set(..._(y.neck),l.position.z)}}Qt();ye();var dh="varying vec2 v; varying vec2 q; uniform vec4 uCrop; uniform float uTime,uSway; void main(){ q=uv; v=uCrop.xy+uv*uCrop.zw; vec3 p=position; p.x+=uSway*sin(uTime*1.3+position.y*3.)*uv.y*uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",y2=(n,t,e,i,U,s)=>{let a=new wt(s!=null?s:new Je(e,i).translate(0,i/2,0),new $t({side:te,transparent:!0,depthWrite:!1,depthTest:!!U.solid,blending:Ie,blendSrc:Fe,blendDst:ve,blendSrcAlpha:ve,blendDstAlpha:ve,uniforms:{t:{value:n},uInk:{value:t.ink},uCrop:{value:new Zt(...U.crop||[0,0,1,1])},uTime:U.time||{value:0},uSway:{value:0},uG:{value:U.gold},uNightK:U.night,uMist:{value:U.mist||0}},vertexShader:dh,fragmentShader:Jt+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v,q; uniform sampler2D t; uniform float uG,uMist,uNightK; void main(){ if(uNightK<=0.) discard; vec3 c=texture2D(t,v).rgb; float n=ink(q*1.7).b; float a=c.b*sst(uMist*.6,uMist*1.6+.01,q.y); gl_FragColor=vec4(0.,0.,0.,a*uG*min(1.,uNightK*3.)*sst(.85,.15,c.r/max(c.b,.05))*(.55+.6*n)); }`}));return a.renderOrder=U.ro+U.gildOffset,a.frustumCulled=!1,a};function Sr(n,t,e,i,U,s,a,r={}){var o,l;let c=new wt(new Je(e,i).translate(0,i/2,0),new $t({side:te,transparent:!0,depthWrite:!1,depthTest:!!r.solid,blending:Ie,blendSrc:ve,blendDst:ae,blendSrcAlpha:Fe,blendDstAlpha:ae,uniforms:{t:{value:n},uInk:{value:t.ink},uCrop:{value:new Zt(...r.crop||[0,0,1,1])},uK:{value:(o=r.k)!=null?o:1},uL:{value:(l=r.line)!=null?l:1},uTime:r.time||{value:0},uSway:{value:r.sway||0},uMist:{value:r.mist||0},uG:{value:r.gold||0}},vertexShader:dh,fragmentShader:Jt+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v,q; uniform sampler2D t; uniform float uK,uL,uMist,uTime,uG; void main(){ vec3 c=texture2D(t,v).rgb; float a=c.b;
      if(uMist>0.){ float n=ink(q*vec2(.5,.3)+vec2(uTime*.004,.2)).r; a*=sst(uMist*(.2+n*1.1)-.12,uMist*(.2+n*1.1)+.22,q.y); }
      gl_FragColor=vec4(c.r*uK, c.g*uL, 0., 1.)*vec4(vec3(a/max(c.b,.02)),a); }`}));return r.gold&&c.add(y2(n,t,e,i,r,r.shareGeometry?c.geometry:null)),c.position.set(U,s,a),c.frustumCulled=!1,c.renderOrder=r.ro,c.matrixAutoUpdate=!0,c}function ph(n,t,e,i){let{art:U}=e,s=new Ce,a=e.uTime,r=e.uNightK;s.add(Sr(n.far,t,14.5,4.6,0,-8.2,-10,{ro:U.far,gildOffset:U.gildOffset,k:.95,line:.9,mist:.35,gold:.13,time:a,night:r}),Sr(n.cliffR,t,5.2,6.3,3.35,-10,-4,{ro:U.cliffR,gildOffset:U.gildOffset,k:.95,line:1.2,mist:.4,gold:.16,time:a,night:r}),Sr(n.cliffL,t,2.25,6.85,-3.05,-8.1,4,{ro:U.cliffL,solid:!0,gildOffset:U.gildOffset,k:1.05,line:1.4,mist:.3,gold:.2,time:a,night:r}),Sr(n.rock,t,7.6,1.92,.1,-5.8,11,{ro:U.rock,gildOffset:U.gildOffset,k:1,line:1.3,gold:.22,night:r}));let[c,o,l,u]=s.children,h=(g,v=0)=>{let d=Math.max(0,g-.462)*.3443,f=v*.6887;c.position.x=40*f,l.position.x=-3.05-26*d+26*f,o.position.x=3.35+34*d+34*f,u.position.x=.1+19*f,c.scale.x=Math.max(1,g/.48),u.scale.x=Math.max(1,g/.555)},p=i(s);return Object.assign(p,{g:s,fit:h})}var zo={};Re(zo,{hush:()=>k2,names:()=>I2,play:()=>A2,prepare:()=>Vo,sleep:()=>N2,unlock:()=>F2});var mh="./a/amb-MSRUSPBW.mp3";var gh="./a/swim-2PIJUIC6.mp3";var vh="./a/cue-NPODYENQ.mp3";var yh="./a/lunge-6OGBTDO6.mp3";var Mh="./a/parry-SZOJK7IN.mp3";var xh="./a/gold-IRSSX7RK.mp3";var Eh="./a/night-3O3Q6RGN.mp3";var wh="./a/dawn-TOPJ46OC.mp3";var $h="./a/miss-EWZWVIET.mp3";var Sh={amb:mh,swim:gh,cue:vh,lunge:yh,parry:Mh,gold:xh,night:Eh,dawn:wh,miss:$h},b2={swim:1.3,cue:1.1,lunge:1.25,parry:1,gold:1.6,night:1.5,dawn:1.9,miss:1.1},I2=Object.keys(Sh),Vn,pe,us={},ls={},On,_h;function Rh(){let n=window.AudioContext||window.webkitAudioContext;return n?new n({latencyHint:"interactive"}):null}async function Vo(){try{Vn=Rh(),(Vn==null?void 0:Vn.state)==="running"&&Vn.suspend()}catch{}await Promise.all(Object.entries(Sh).map(async([n,t])=>{ls[n]=await(await fetch(t)).arrayBuffer(),await Th(n)}))}async function Th(n){let t=pe!=null?pe:Vn;if(!t||!ls[n])return;let e=ls[n];ls[n]=null,us[n]=await t.decodeAudioData(e),n==="amb"&&bh()}function bh(){if(!pe||!On||!us.amb||_h)return;_h=!0;let n=pe.createBufferSource();n.buffer=us.amb,n.loop=!0,n.connect(On),n.start(),On.gain.linearRampToValueAtTime(1.6,pe.currentTime+1.5)}function F2(){if(pe){pe.state==="suspended"&&pe.resume();return}pe=Vn!=null?Vn:Rh(),pe&&(Vn=null,pe.resume(),On=pe.createGain(),On.gain.value=0,On.connect(pe.destination),bh(),Object.keys(ls).forEach(Th))}function A2(n,t=0,e=1,i=1){if(!pe||!us[n])return;let U=pe.createBufferSource(),s=pe.createGain();U.buffer=us[n],s.gain.value=(b2[n]||1)*e,U.playbackRate.value=i,U.connect(s),s.connect(pe.destination),U.start(pe.currentTime+t)}function k2(n,t){On&&(On.gain.cancelScheduledValues(pe.currentTime),On.gain.setValueAtTime(On.gain.value,pe.currentTime),On.gain.linearRampToValueAtTime(n,pe.currentTime+t))}function N2(n){pe&&(n?pe.suspend():pe.resume())}Qt();ye();function Ih(n,t){let e=new wt(En,new $t({depthTest:!1,depthWrite:!1,uniforms:{uInk:{value:n.ink},uTime:t.uTime,uAsp:t.uAsp,uSun:t.uSun,uStorm:t.uStorm,uBanks:t.uBanks,uNightK:t.uNightK},vertexShader:"varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,.9999,1.); }",fragmentShader:Jt+`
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
    }`}));return e.frustumCulled=!1,e.renderOrder=t.art.sky,e}function Fh(n,t,e){let i=new Ce;for(let U of e){let s=(a,r,c)=>{let o=new wt(new Je(U.w,U.h),new $t({...a,uniforms:{uInk:{value:n.ink},uTime:t.uTime,uK:{value:U.k},uS:{value:U.seed},uV:{value:U.v}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Jt+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uTime,uK,uS,uV; void main(){ vec2 p=v*vec2(1.,${(U.h/U.w).toFixed(3)}); vec2 w=ink(p*.6+uS+uTime*.002).rg-.5; float n=ink(p*.8+w*.22+vec2(uTime*uV,uS)).r*.7+ink(p*1.9-w*.1+vec2(uTime*uV*1.7,uS)).g*.32; vec2 vv=v+(w*.42+(ink(p*2.6+uS).gr-.5)*.16)*vec2(1.,1.6); vec2 c=abs(vv-.5)*2.; float e=1.-sst(.15,1.,length(c)); float m=sst(.30,.62,n*.42+e*.62)*sst(0.,.18,e)*sst(1.,.8,abs(v.x-.5)*2.)*sst(1.,.8,abs(v.y-.5)*2.); ${r} }`}));return o.position.set(U.x,U.y,U.z),o.renderOrder=c,o.frustumCulled=!1,o};i.add(s(Vi,"m*=uK; gl_FragColor=vec4(m*.96,m,m,m*.9);",U.ro))}return i}Qt();ye();Rr();var L2=n=>{let t=new an;return t.wrapS=t.wrapT=n,t.minFilter=Ci,t.anisotropy=4,t},_n=(n,t)=>new Promise((e,i)=>{let U=new Image;U.onload=async()=>{var s;await((s=U.decode)==null?void 0:s.call(U).catch(i)),n.image&&n.dispose(),n.image=U,n.needsUpdate=!0,e()},U.onerror=()=>i(Error("\u56FE\u6CA1\u4E0B\u5230\uFF1A"+t)),U.src=t});function Ah(n,t,e){let i=new XU({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"});i.outputColorSpace=An,i.autoClear=!1;let U=(u,h)=>Object.fromEntries(u.map(p=>[p,L2(h)])),s=U(["ink","silk","head","glyph"],BU),a=U(["far","cliffL","cliffR","rock","fig","water","item"],dn),r={art:t,text:e,uTime:{value:0},uBurst:{value:new z},uCrack:{value:new z},uHurt:{value:0},uHurtS:{value:.3},uScar:{value:new Array(9).fill(-1)},uRegrow:{value:0},uCore:{value:0},uOpen:{value:1},uLook:{value:new Kt(0,-.12)},uAsp:{value:.46},uSun:{value:new Kt(.235,.845)},uBanks:{value:new Zt},uBlade:{value:new z(.5,.5,0)},uStorm:{value:.5},uNightK:{value:0},uHud:{value:new Zt(.124,.944,1,.944)}},c=new xi,o=new tn(38,.46,1,120),l=new Er(i,s);return{renderer:i,tex:s,maps:a,shared:r,scene:c,cam:o,paint:l,u:l.u}}function kh(n,t,e){let i=new Zn(n,[.2,.7,.45].map((s,a)=>({p:[0,-.02*a,0],d:[-1,.34-.24*a,.1],len:1.45-.22*a,w:.062,wave:.55,bend:[0,.22,0],stiff:1.6,kind:4,seed:s})),t);i.mesh.renderOrder=t.art.scarf,i.mesh.material.depthTest=!1,e.add(i.mesh);let U=new xe;return{scarf:i,scarfM:U}}Qt();ye();function Tr(n,t,e){let i={value:new Zt},U={value:0},s={value:0},a={value:0},r=new wt(new Je(1,1),new $t({...de,depthTest:!1,uniforms:{t:{value:n.glyph},uR:i,uA:U,uRed:s,uGold:a},vertexShader:"varying vec2 v; uniform vec4 uR; void main(){ v=uR.xy+uv*uR.zw; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform sampler2D t; uniform float uA,uRed,uGold; void main(){ if(uA<=0.) discard; float a=texture2D(t,v).a*uA; gl_FragColor=vec4(0.,a*(1.-max(uRed,uGold)*.9),a*uRed*1.4,a*uGold*1.3); }"}));r.renderOrder=e,r.frustumCulled=!1;let c="";return{m:r,uA:U,uRed:s,uGold:a,get text(){return c},forget:()=>c="",set(o,l=.5){if(o===c)return;c=o;let u=t.g[o];if(!u){console.error("\u5B57\u56FE\u7F3A "+o+"\uFF0C\u5148\u8DD1 uv run tools/bake_glyph.py"),i.value.set(0,0,0,0);return}let[h,p,g,v]=u;i.value.set(h/t.w,1-(p+v)/t.h,g/t.w,v/t.h),r.scale.set(l*g/v,l,1)}}}Qt();function br(){let n=document.createElement("canvas"),t=n.getContext("2d"),e=new mr(n);e.generateMipmaps=!1,e.minFilter=nn,e.colorSpace=Un,e.premultiplyAlpha=!0;let i=new xi,U={value:0},s=new wt(new Je(2,2),new $t({transparent:!0,depthTest:!1,depthWrite:!1,blending:Ie,blendSrc:ve,blendDst:ae,uniforms:{t:{value:e},uA:U},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"varying vec2 v; uniform sampler2D t; uniform float uA; void main(){ gl_FragColor=texture2D(t,v)*uA; }"}));s.frustumCulled=!1,i.add(s);let a={scene:i,uA:U,g:t,W:390,H:844,size(r,c,o){a.W=r,a.H=c,n.width=o,n.height=Math.round(o*c/r),e.dispose()},draw(r,{x:c,y:o,k:l}={x:0,y:0,k:1}){let u=n.width/a.W;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height),t.setTransform(u*l,0,0,u*l,u*c,u*o),r(t,a.W,a.H),e.needsUpdate=!0}};return a}function Ir(n,t,e){let i=document.createElement("canvas"),U=i.getContext("2d"),s=new Set,a=(l,u,h,p,g,v=1)=>{let d=t.g[l];if(s.add(l),!d)return 0;let[f,y,m,M]=d,w=p*m/M;return i.width=m,i.height=M,U.globalCompositeOperation="source-over",U.drawImage(n.image,f,y,m,M,0,0,m,M),U.globalCompositeOperation="source-in",U.fillStyle=g,U.fillRect(0,0,m,M),e.globalAlpha=v,e.drawImage(i,u,h,w,p),e.globalAlpha=1,w};return{word:a,row:(l,u,h,p,g,v=1,d=-.12)=>{for(let f of l)u+=f===" "?p*.5:a(f,u,h,p,g,v)+p*d;return u},wide:(l,u,h=-.12)=>l.reduce((p,g)=>p+(g===" "?u*.5:0)+(g===" "?0:1)*u*(t.g[g]||[0,0,0,1])[2]/(t.g[g]||[0,0,0,1])[3]+(g===" "?0:u*h),0),seal:(l,u,h,p,g,v)=>{let d=Math.round(l*13+u*7)%97+3,f=()=>(d=d*16807%2147483647)/2147483647;e.beginPath();let y=[],m=h*.035;for(let M=0;M<7;M++)y.push([l+h*M/7,u+m*f()]);for(let M=0;M<7;M++)y.push([l+h-m*f(),u+p*M/7]);for(let M=0;M<7;M++)y.push([l+h-h*M/7,u+p-m*f()]);for(let M=0;M<7;M++)y.push([l+m*f(),u+p-p*M/7]);y.forEach((M,w)=>w?e.lineTo(...M):e.moveTo(...M)),e.closePath(),g&&(e.fillStyle=g,e.fill()),v&&(e.strokeStyle=v,e.lineWidth=Math.max(1,Math.min(h,p)*.056),e.stroke())},printed:s,has:l=>!!t.g[l]}}function Nh(n,t,{beast:e,ranks:i,han:U,groups:s,words:a},{r,step:c,stamped:o,list:l,failure:u,fresh:h,ahead:p},g,v,d){var ut,Y;let{word:f,seal:y,row:m,wide:M}=t,w=Math.min(g/390,v/844),$=g*d.x,_=v*(1-d.y),b=g*d.w,E=r.rank!==0,x=E?"#faedcc":"#20180f",T=r.rank>=2?"#edd18a":E?"#fff0bf":"#681d10",L="#9b3223",N=et=>[...U(et)].map(at=>at+"@50"),R=(et,at)=>[...et].map(B=>B===" "?B:B+at),A=(et,at,B,tt,G=x,dt=1)=>{tt*=w,m(et,at-(M(et,tt)+.12*tt)/2,_+B*w,tt,G,dt)},q=(et,at,B,tt,G,dt)=>A([et+"@50"],at,B,tt,G,dt),O=(et,at,B,tt,G,dt)=>A(et,at,B,Math.min(tt,tt*(b-6*w)/M(et,tt*w)),G,dt);if(c>=13){let et=64*w,at=_-et-9*w,B=r.rank===3?"#a27a31":r.rank<0?"#62574a":L;if(y($+9*w,at,et,et,B),f((r.rank<0?"\u6B98":i[r.rank])+"@150",$+10*w,at-4*w,et*1.1,"#fff2cd"),r.won){let tt=[...N(r.score),"\u5206@50"];y($+76*w,at,20*w,et,B),tt.forEach((G,dt)=>A([G],$+86*w,-73+(dt+.5)*64/tt.length-9,18,"#fff2cd"))}}if(c>=14){let et=$+b*.5,at=R(r.line,"@90"),B=Math.min(62,62*b/(M(at,62*w)+8*w));A(at,et,37-B/2,B,r.won?T:x),A(R(r.by,"@36"),et,66,20,x,.75),A(R(e.name+" "+((Y=(ut=e.power)==null?void 0:ut.does)!=null?Y:"\u300A"+e.source+"\u300B"),"@50"),et,92,26,T);let tt=e.traits.map(([,dt])=>R(dt,"@36")),G=et-(Math.max(...tt.map(dt=>M(dt,19.5*w)))+26*w)/2;e.traits.forEach(([dt],pt)=>{let mt=_+(121+pt*18.5)*w;f(dt+"@36",G,mt,19.5*w,T),m(tt[pt],G+26*w,mt,19.5*w,x,.92)})}let C=b/s;for(let et=0;et<s;et++){let at=l.filter(dt=>dt.g===et),B=1.8,tt=Math.min(19*w,C/(at.length+B)),G=$+(et+.5)*C-(at.length-1+B)*tt/2;for(let dt of at){let mt=l.indexOf(dt)<o&&dt.t,yt=mt==="\u7D76",Yt=yt||mt==="\u96AA",st=yt?"#d5ac58":Yt?L:null,I=yt?"#261707":Yt?"#fff2d1":x,S=dt.ult?B*tt:tt;n.globalAlpha=mt?mt==="\u5931"||dt.broken?.7:1:.35,y(G+tt*.06,_+259*w,S-tt*.12,tt*.88,st,st?null:x),mt&&A([mt+"@58"],G+S/2,258,tt/w,I,n.globalAlpha),n.globalAlpha=1,G+=S}}if(c<15)return null;let[H,k,D]=r.next,Z;H==="more"?Z=["\u518D\u5F97@50",...N(k),"\u5206@50",...D==="\u6EFF\u767E"?["\u6EFF\u767E@50"]:["\u5165@50",D+"@50","\u54C1@50"]]:H==="clean"?Z=["\u4E00\u62DB\u4E0D\u5931 \u4FBF\u5165\u9038\u54C1@50"]:H==="full"?Z=["\u7121\u53EF\u5FA9\u52A0@50"]:Z=[u+"@50"],O([...r.fact.map(et=>et===" "?et:et+"@50")," "," ",...Z],g/2,236,21,x,.9);let V=(et,at,B,tt)=>{y(at-67*w,_+282*w,134*w,34*w,B,B?null:x),q(et,at,284,28,tt)},Q=r.rank===3?"#966c24":L,Ut=p?a.next:a.again;return r.feed?(V(Ut,g/2,Q,"#fff1ce"),null):(V(Ut,g/2-77*w,Q,"#fff1ce"),h?V(a.fresh,g/2+77*w,"#d5ac58","#261707"):V(a.open,g/2+77*w,null,x),A(["\u5C71\u6D77\u7D93\u5716\u9451@50"," ",...R("\u300A"+e.source+"\u300B","@50")],g/2,319,18,x,.9),[g/2+10*w,_+282*w,134*w,34*w])}var Sn={x:.075,y:.41,w:.85,h:.53};function Lh(n,t,e){let i,U=br(),s=Ir(n,t,U.g),a=null,r=[],c={top:0,bottom:0,left:0,right:0},o={x:0,y:0,k:1},l=-1,u=0,h={},p=null,g=(f,y,m)=>{U.size(f,y,m),v()};function v(){let{top:f,bottom:y,left:m,right:M,cramped:w}=c,{W:$,H:_}=U,b=$*(1-m-M),E=_*(1-f-y),x=_*.04,T=_*(1-Sn.y)+(w?318:338)*Math.min($/390,_/844);o.k=Math.min(1,E/(T-x),b/($*.9)),o.x=$*m+(b-o.k*$)/2,o.y=Math.max(0,_*f-o.k*x),l>=0&&d()}function d(){s.printed.clear(),U.draw((f,y,m)=>{p=Nh(f,s,e,{r:a,step:l,stamped:u,list:r,failure:i,...h},y,m,Sn)},o)}return{scene:U.scene,fit(f){c=f,v()},pic:()=>[o.x/U.W+o.k*Sn.x,1-o.y/U.H-o.k*(1-Sn.y),o.k*Sn.w,o.k*Sn.h],asks(f,y){let[m,M,w,$]=p!=null?p:[0,0,-99,0],_=(f*U.W-o.x)/o.k-m,b=((1-y)*U.H-o.y)/o.k-M;return _>-3&&_<w+20&&b>-14&&b<$+14},printed:s.printed,uA:U.uA,size:g,show(f,y,m,M){h=M,a=f,r=y,i=m,u=0,l=0,d()},to(f,y){f===l&&y===u||(l=f,u=y,d())},get list(){return r},get n(){return r.length},get k(){return u},get step(){return l},hide(){l=-1,U.uA.value=0}}}var Oh="./a/glyph-3XEVW7QB.png";var qh={w:2048,h:684,g:{"\u3007@64":[8,8,78,78],"\u4E00@64":[92,8,78,78],"\u4E03@64":[176,8,78,78],"\u4E09@64":[260,8,78,78],"\u4E0A@64":[344,8,78,78],"\u4E0B@64":[428,8,78,78],"\u4E0D@64":[512,8,78,78],"\u4E18@64":[596,8,78,78],"\u4E2D@64":[680,8,78,78],"\u4E43@64":[764,8,78,78],"\u4E4B@64":[848,8,78,78],"\u4E58@64":[932,8,78,78],"\u4E5D@64":[1016,8,78,78],"\u4E8B@64":[1100,8,78,78],"\u4E8C@64":[1184,8,78,78],"\u4E94@64":[1268,8,78,78],"\u4EAE@64":[1352,8,78,78],"\u4EBA@64":[1436,8,78,78],"\u4EE5@64":[1520,8,78,78],"\u4F86@64":[1604,8,78,78],"\u5149@64":[1688,8,78,78],"\u5165@64":[1772,8,78,78],"\u516B@64":[1856,8,78,78],"\u516D@64":[1940,8,78,78],"\u5171@64":[8,92,78,78],"\u5176@64":[92,92,78,78],"\u5185@64":[176,92,78,78],"\u518D@64":[260,92,78,78],"\u51AC@64":[344,92,78,78],"\u51F6@64":[428,92,78,78],"\u51FA@64":[512,92,78,78],"\u5206@64":[596,92,78,78],"\u5230@64":[680,92,78,78],"\u52A9@64":[764,92,78,78],"\u5317@64":[848,92,78,78],"\u5341@64":[932,92,78,78],"\u5343@64":[1016,92,78,78],"\u5357@64":[1100,92,78,78],"\u53BB@64":[1184,92,78,78],"\u53C8@64":[1268,92,78,78],"\u53E3@64":[1352,92,78,78],"\u53EB@64":[1436,92,78,78],"\u53EF@64":[1520,92,78,78],"\u5403@64":[1604,92,78,78],"\u540D@64":[1688,92,78,78],"\u5410@64":[1772,92,78,78],"\u541B@64":[1856,92,78,78],"\u541E@64":[1940,92,78,78],"\u5439@64":[8,176,78,78],"\u547C@64":[92,176,78,78],"\u54C1@64":[176,176,78,78],"\u5598@64":[260,176,78,78],"\u559D@64":[344,176,78,78],"\u56DB@64":[428,176,78,78],"\u56DE@64":[512,176,78,78],"\u56E0@64":[596,176,78,78],"\u5716@64":[680,176,78,78],"\u571F@64":[764,176,78,78],"\u5728@64":[848,176,78,78],"\u5883@64":[932,176,78,78],"\u590F@64":[1016,176,78,78],"\u5916@64":[1100,176,78,78],"\u591A@64":[1184,176,78,78],"\u5927@64":[1268,176,78,78],"\u5929@64":[1352,176,78,78],"\u592A@64":[1436,176,78,78],"\u5938@64":[1520,176,78,78],"\u597D@64":[1604,176,78,78],"\u5999@64":[1688,176,78,78],"\u5B50@64":[1772,176,78,78],"\u5BE2@64":[1856,176,78,78],"\u5C24@64":[1940,176,78,78],"\u5C3E@64":[8,260,78,78],"\u5C40@64":[92,260,78,78],"\u5C45@64":[176,260,78,78],"\u5C71@64":[260,260,78,78],"\u5DF2@64":[344,260,78,78],"\u5DF4@64":[428,260,78,78],"\u5E1D@64":[512,260,78,78],"\u5E74@64":[596,260,78,78],"\u5E7D@64":[680,260,78,78],"\u5F62@64":[764,260,78,78],"\u5F8C@64":[848,260,78,78],"\u5F97@64":[932,260,78,78],"\u5FA9@64":[1016,260,78,78],"\u5FC3@64":[1100,260,78,78],"\u6027@64":[1184,260,78,78],"\u606F@64":[1268,260,78,78],"\u61C9@64":[1352,260,78,78],"\u6210@64":[1436,260,78,78],"\u6230@64":[1520,260,78,78],"\u6240@64":[1604,260,78,78],"\u624D@64":[1688,260,78,78],"\u62DB@64":[1772,260,78,78],"\u6545@64":[1856,260,78,78],"\u6578@64":[1940,260,78,78],"\u65B0@64":[8,344,78,78],"\u65B9@64":[92,344,78,78],"\u65F1@64":[176,344,78,78],"\u660E@64":[260,344,78,78],"\u662F@64":[344,344,78,78],"\u6666@64":[428,344,78,78],"\u6697@64":[512,344,78,78],"\u66F0@64":[596,344,78,78],"\u6700@64":[680,344,78,78],"\u6709@64":[764,344,78,78],"\u670D@64":[848,344,78,78],"\u672A@64":[932,344,78,78],"\u6771@64":[1016,344,78,78],"\u6975@64":[1100,344,78,78],"\u6B63@64":[1184,344,78,78],"\u6B64@64":[1268,344,78,78],"\u6B73@64":[1352,344,78,78],"\u6BBA@64":[1436,344,78,78],"\u6C23@64":[1520,344,78,78],"\u6C34@64":[1604,344,78,78],"\u6CE8@64":[1688,344,78,78],"\u6D77@64":[1772,344,78,78],"\u70BA@64":[1856,344,78,78],"\u7121@64":[1940,344,78,78],"\u7167@64":[8,428,78,78],"\u71ED@64":[92,428,78,78],"\u7236@64":[176,428,78,78],"\u725B@64":[260,428,78,78],"\u7280@64":[344,428,78,78],"\u7281@64":[428,428,78,78],"\u72C0@64":[512,428,78,78],"\u7378@64":[596,428,78,78],"\u749E@64":[680,428,78,78],"\u7528@64":[764,428,78,78],"\u75BE@64":[848,428,78,78],"\u75C5@64":[932,428,78,78],"\u767E@64":[1016,428,78,78],"\u76EE@64":[1100,428,78,78],"\u76F4@64":[1184,428,78,78],"\u773C@64":[1268,428,78,78],"\u7761@64":[1352,428,78,78],"\u7791@64":[1436,428,78,78],"\u795E@64":[1520,428,78,78],"\u7AE0@64":[1604,428,78,78],"\u7D05@64":[1688,428,78,78],"\u7D93@64":[1772,428,78,78],"\u7FFC@64":[1856,428,78,78],"\u800C@64":[1940,428,78,78],"\u80FD@64":[8,512,78,78],"\u8179@64":[92,512,78,78],"\u81C9@64":[176,512,78,78],"\u8207@64":[260,512,78,78],"\u8352@64":[344,512,78,78],"\u84C4@64":[428,512,78,78],"\u8655@64":[512,512,78,78],"\u86A9@64":[596,512,78,78],"\u86C7@64":[680,512,78,78],"\u884C@64":[764,512,78,78],"\u897F@64":[848,512,78,78],"\u898B@64":[932,512,78,78],"\u8996@64":[1016,512,78,78],"\u8AAC@64":[1100,512,78,78],"\u8B01@64":[1184,512,78,78],"\u8B02@64":[1268,512,78,78],"\u8B5C@64":[1352,512,78,78],"\u8C4E@64":[1436,512,78,78],"\u8C61@64":[1520,512,78,78],"\u8D64@64":[1604,512,78,78],"\u8EAB@64":[1688,512,78,78],"\u8FD4@64":[1772,512,78,78],"\u901A@64":[1856,512,78,78],"\u9038@64":[1940,512,78,78],"\u90ED@64":[8,596,78,78],"\u91CC@64":[92,596,78,78],"\u9451@64":[176,596,78,78],"\u9577@64":[260,596,78,78],"\u9589@64":[344,596,78,78],"\u958B@64":[428,596,78,78],"\u964D@64":[512,596,78,78],"\u9670@64":[596,596,78,78],"\u967D@64":[680,596,78,78],"\u9685@64":[764,596,78,78],"\u96BB@64":[848,596,78,78],"\u96E8@64":[932,596,78,78],"\u9752@64":[1016,596,78,78],"\u9762@64":[1100,596,78,78],"\u98A8@64":[1184,596,78,78],"\u98DF@64":[1268,596,78,78],"\u9996@64":[1352,596,78,78],"\u9AA8@64":[1436,596,78,78],"\u9EC3@64":[1520,596,78,78],"\u9ED1@64":[1604,596,78,78],"\u9F8D@64":[1688,596,78,78]}};var D2=ue({"../../assets/book/bashe.jpg":()=>Promise.resolve().then(()=>ln(Ch())),"../../assets/book/yinglong.jpg":()=>Promise.resolve().then(()=>ln(Gh())),"../../assets/book/zhulong.jpg":()=>Promise.resolve().then(()=>ln(Hh()))});var AU=350,Dh=690,Ph=371/258,Fr=214,Ge="#faedcc",kU="#edd18a",hs="#9b3223",Vh=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(Error("\u56FE\u6CA1\u4E0B\u5230\uFF1A"+n)),i.src=n});function zh(n,t){let e=br(),i={},U=Ir(i,qh,e.g),s={},a={top:0,bottom:0,left:0,right:0},r={x:0,y:0,k:1},c=null,o=[],l=b=>[...b].map(E=>E===" "?E:E+"@64"),u=(b,E)=>U.wide(l(b),E)+.12*E,h=(b,E,x,T,L,N)=>U.row(l(b),E,x,T,L,N),p=(b,E,x,T,L,N)=>h(b,E-u(b,T)/2,x,T,L,N),g=(b,E,x,T,L,N)=>[...b].forEach((R,A)=>p(R,E,x+A*T*.98,T,L,N));function v(b,E,x,T){U.seal(...b,x,T),o.push([b,E])}function d(b,E,x,T){b.beginPath(),b.moveTo(E-6*T,x-9),b.lineTo(E+7*T,x),b.lineTo(E-6*T,x+9),b.lineWidth=3,b.strokeStyle=Ge,b.stroke()}async function f(b){s[b]=null;let{default:E}=await D2(`../../assets/book/${b}.jpg`);s[b]=await Vh(E),c&&$()}function y(b,E,x,T,L,N){let R=N*Ph;b.fillStyle="#0d1518",b.fillRect(T,L,N,R),E in s||f(E),b.globalAlpha=x?1:.13,s[E]&&b.drawImage(s[E],T,L,N,R),b.globalAlpha=1,b.lineWidth=1.5,b.strokeStyle=x?"#b9934a":"#5d6a69",b.strokeRect(T-4,L-4,N+8,R+8)}function m(b,{progress:E,cards:x,total:T,won:L}){p(n.title,AU/2,-2,42,kU),p(n.all+t(T)+n.won+t(L),AU/2,44,20,Ge,.8),x.forEach((N,R)=>{let A=8+R%2*176,q=80+(R>>1)*284,O=N.known(E);y(b,N.id,O,A,q,158),h(N.name,A,q+235,31,O?kU:Ge,O?1:.6),h(N.source,A+u(N.name,31)+6,q+243,19,Ge,O?.8:.5),!O&&N.fight(E)?(v([A+38,q+92,82,45],{fight:N.id},hs),p(n.fight,A+79,q+97,28,Ge)):O||p(n.shut,A+79,q+101,24,Ge,.75),o.push([[A,q,158,262],{look:N.id}])})}function M(b,{progress:E,beast:x}){let T=x.known(E);y(b,x.id,T,6,6,Fr),g(x.name,306,4,50,T?kU:Ge,T?1:.6),g(x.source,306,24+x.name.length*49,23,Ge,.8);let L=6+Fr*Ph;if(x.fight(E)&&(v([268,L-45,76,45],{fight:x.id},hs),p(n.fight,306,L-39,27,Ge)),!T)return p(n.closed,AU/2,440,25,Ge,.8);let N=L+10,R=Math.min(31,144/x.traits.length);x.traits.forEach(([O,C],H)=>{let k=N+H*R;U.seal(4,k,R-4,R-4,hs),p(O,4+(R-4)/2,k+1,R-8,Ge),h(C,42,k,Math.min(24,R-3),Ge)});let A=N+x.traits.length*R+6,{power:q}=x;q&&(U.seal(4,A,342,42,null,kU),U.seal(10,A+7,54,28,hs),p(n.power,37,A+8,23,Ge),h(q.name,74,A+4,32,kU),h(q.does,144,A+8,24,Ge),A+=53),x.lore.forEach((O,C)=>p(O,AU/2,A+C*23,19,kU,q?O.includes(q.quote)?1:.6:.85)),b.fillStyle="rgba(13,21,24,.72)",b.fillRect(6,N-51,Fr,41),p(x.best(E),6+Fr/2,N-48,20,Ge)}function w(b){let{beast:E,page:x,pages:T}=c;if(E?M(b,c):m(b,c),v([0,650,88,38],{back:!0},hs),p(n.back,44,653,26,Ge),!(T<2)){p(t(x+1)+n.of+t(T),164,655,23,Ge,.85);for(let L of[-1,1]){let N=L<0?226:292;v([N,650,58,38],{turn:L},null,Ge),d(b,N+29,669,L)}}}function $(){o=[],U.printed.clear(),i.image&&e.draw(w,r)}function _(){let{W:b,H:E}=e,{top:x,bottom:T,left:L,right:N}=a,R=b*(1-L-N),A=E*(1-x-T);r.k=Math.min(R*.94/AU,A*.97/Dh),r.x=b*L+(R-r.k*AU)/2,r.y=E*x+(A-r.k*Dh)/2,c&&$()}return{scene:e.scene,uA:e.uA,printed:U.printed,get open(){return!!c},get now(){let{beast:b,cards:E=[b],progress:x}=c;return{id:b==null?void 0:b.id,cards:E.map(T=>({id:T.id,open:T.known(x),fight:T.fight(x)})),ready:E.every(T=>s[T.id])}},size(b,E,x){e.size(b,E,x),_()},fit(b){a=b,_()},async prepare(){var b;(b=i.image)!=null||(i.image=await Vh(Oh)),c&&$()},show(b){c=b,e.uA.value=1,$()},hide(){c=null,e.uA.value=0},at(b,E){var L;let x=(b*e.W-r.x)/r.k,T=((1-E)*e.H-r.y)/r.k;return(L=o.find(([[N,R,A,q]])=>x>N-3&&x<N+A+3&&T>R-8&&T<R+q+8))==null?void 0:L[1]}}}Qt();ye();var Zh=77,fs=()=>(Zh=Zh*16807%2147483647)/2147483647;function Kh(n,t,e,i){let s=[],a=[],r=[];for(let l=0;l<150;l++){let u=fs()*Math.PI*2,h=fs(),p=(4+17*fs()*fs())*(l<26?1.7:1),g=[Math.cos(u)*p,(Math.sin(u)*.8+.35)*p,(h-.35)*p*.6];for(let d=0;d<4;d++)s.push(...g,fs()*0+l*.618%1),a.push(d&1?1:-1,d>>1,l<26?1.7:1);let v=l*4;r.push(v,v+1,v+2,v+1,v+3,v+2)}let c=new fe;c.setAttribute("position",new Ue(new Float32Array(1800),3)),c.setAttribute("aV",new Ue(s,4)),c.setAttribute("aC",new Ue(a,3)),c.setIndex(r);let o=new wt(c,new $t({...de,depthTest:!1,side:te,uniforms:{uAt:e,uT:i},vertexShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
attribute vec4 aV; attribute vec3 aC; uniform vec3 uAt; uniform float uT; varying float vA; varying float vX; vec3 path(float t){ float k=2.6; return uAt+aV.xyz*(1.-exp(-t*k))/k+vec3(0.,-3.2*t*t,0.); }
      void main(){ float life=.35+.95*aV.w; float t=max(uT,0.); vec3 p=path(t), q=path(max(0.,t-.055-.04*aV.w)); vec4 c=viewMatrix*vec4(mix(q,p,aC.y),1.); vec4 c2=viewMatrix*vec4(p-q,0.); vec2 d=normalize(c2.xy+1e-5); c.xy+=vec2(-d.y,d.x)*aC.x*.017*aC.z*(1.-aC.y*.75); c.xy+=d*(aC.y-.5)*.12; vA=uT<0.?0.:1.-sst(life*.5,life,t); vX=aC.y; gl_Position=projectionMatrix*c; if(vA<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:"varying float vA,vX; void main(){ float a=vA*vX; gl_FragColor=vec4(0.,a*.6,0.,a*1.1); }"}));return o.renderOrder=t.art.sparks,o.frustumCulled=!1,n.add(o),{sparks:o}}Qt();ye();function Jh(n,t,e,i,U,s){let a=new wt(t,new $t({...de,depthTest:!1,uniforms:{uT:U,uShow:s,uInk:{value:e.ink}},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Jt+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uT,uShow; void main(){ float t=max(uT,0.); float k=exp(-t*9.)*step(0.,uT)*uShow; vec2 p=mat2(.80,.60,-.60,.80)*v; float n=ink(vec2(atan(v.y,v.x)*.9,.3)).g; float r=length(v);
      float l=sst(.016,.0,abs(p.y)*(1.+abs(p.x)*2.))*sst(1.,.1,abs(p.x)); float m=sst(.010,.0,abs(p.x)*(1.+abs(p.y)*3.))*sst(.62,.05,abs(p.y));
      float ray=sst(.62,.95,n)*sst(.62,.04,r)*.45; float star=ink(vec2(atan(v.y,v.x)*.45+.1,.7)).b*.6+n*.4; float core=sst(.02,-.012,r-.018-.085*star*star*star*2.2)*1.6; float arc=sst(.011,.0,abs(r-.20-t*2.4))*sst(.9,.3,t*2.)*.55*sst(.35,.75,ink(vec2(atan(v.y,v.x)*.45+.2,.6)).g);
      float a=(l*1.5+m+ray+core)*k+arc*exp(-t*5.)*step(0.,uT); gl_FragColor=vec4(0.,a*.8,0.,a*1.3); }`}));return a.scale.setScalar(11),a.renderOrder=i.art.flash,a.frustumCulled=!1,n.add(a),{flash:a}}Qt();ye();function Bh(n,t,e,i){let U={value:0},s={value:0},a={value:0},r=new wt(t,new $t({...de,depthTest:!1,uniforms:{uR:U,uNow:s,uA:a,uInk:{value:e.ink}},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Jt+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uR,uNow,uA; void main(){ float r=length(v), an=atan(v.y,v.x)/6.2832+.5; float n=ink(vec2(an*.7,r*.5)).b, n2=ink(vec2(an*.6,.2)).r; float fw=fwidth(r);
      float w=(.018+.020*n2+.012*sin(an*6.28))*(1.+.7*uNow); float d=abs(r-uR-(n2-.5)*.02); float l=sst(w+fw,w-fw,d)*sst(.18,.5,n+.35*sst(w,.0,d)); float w0=.008; float in0=sst(w0*1.5+fw,w0*1.5,abs(r-.235))*1.;
      gl_FragColor=vec4(0.,l*uA*(1.-uNow*.55),(l*1.5+in0*.6)*uA*uNow,0.)+vec4(0.,in0*.55*uA,0.,0.); }`}));return r.scale.setScalar(5.2),r.renderOrder=i.art.ring,r.frustumCulled=!1,n.add(r),{ring:r,uR:U,uNow:s,uA:a}}Qt();ye();function Yh(n,t,e,i){let U={value:0},s=new wt(En,new $t({...de,blendSrcAlpha:Fe,blendDstAlpha:ae,depthTest:!1,uniforms:{uSp:U,uAsp:i.uAsp,uInk:{value:e.ink}},vertexShader:"varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Jt+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uSp,uAsp; void main(){ if(uSp<=0.) discard; vec2 p=(v-vec2(.47,.27))*vec2(uAsp,1.); float r=length(p); vec2 d=p/(r+1e-4);
      float n=ink(p*.55+.3).r*.62+ink(p*1.7+.1).g*.38; float lobe=ink(d*.11+.5).r*.7+ink(d*.31+.2).g*.3;                  // \u4E00\u74E3\u74E3\u7529\u51FA\u53BB
      float R=1.35*(1.-exp(-uSp*15.)); float e=R*(.35+1.15*lobe)-r+(n-.5)*.16; float body=sst(0.,.018,e);
      vec2 q=vec2(atan(p.y,p.x)*3.2, log(r+.02)*3.4-R*1.2); vec2 id=floor(q); vec2 h=fract(sin(vec2(dot(id,vec2(127.1,311.7)),dot(id,vec2(269.5,183.3))))*43758.5); vec2 o=fract(q)-.35-.3*h; float sz=.05+.24*h.x*h.x; float dots=sst(sz,sz-.05,length(o*vec2(1.,.62)))*step(.52,h.y)*step(r,R*1.5+.08);
      float out_=sst(.40,1.,uSp); float hole=sst(out_*1.35-.10,out_*1.35+.06,n*.55+r*.62+.02); float a=max(body,dots)*(uSp<.40?1.:hole);
      gl_FragColor=vec4(a*(.86+.14*n),a*sst(.30,.62,n+.3*sst(.10,.0,e))*.9,0.,min(1.,a)); }`}));return s.renderOrder=i.art.splash,s.frustumCulled=!1,n.add(s),{splash:s,uSp:U}}Qt();ye();var ds=.07,Qh=5;function Wh(n,t,e,i){let U=Array.from({length:Qh},()=>{let c={value:-1},o={value:0},l={value:0},u={value:.055},h=new wt(t,new $t({...de,depthTest:!1,uniforms:{uC:c,uH:o,uB:l,uN:u,uInk:{value:e.ink}},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Jt+`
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
        float core=sst(w*.38+fw,0.,abs(y))*step(x,tip)*exp(-t*9.); float a=b*dry*(1.-sst(.26,.5,t))+core; gl_FragColor=mix(vec4(0.,a*.9,0.,a*1.5),vec4(0.,0.,a*1.5,0.),uB); }`}));return h.renderOrder=i.art.cut,h.frustumCulled=!1,n.add(h),{m:h,uC:c,uH:o,uB:l,uN:u}}),s=0,a=(c,o,l,u=l?6.6:4.6,h=null,p=0,g=.52,v=.055)=>{let d=U[s++%Qh];d.uN.value=v,d.uB.value=p,d.thin=g,d.wait=h?ds:0,d.uC.value=0,d.uH.value=l?1:0,d.m.rotation.z=o,d.size=u,d.to=c.clone(),d.from=h,d.ang=o,r(d)},r=c=>{if(c.wait>0){let o=c.from(),l=1-c.wait/ds,u=c.to.x-o.x,h=c.to.y-o.y;c.m.position.lerpVectors(o,c.to,l),c.m.rotation.z=Math.atan2(h,u),c.m.scale.set(c.size*.55,c.size*.22,1)}else c.m.position.copy(c.to),c.m.rotation.z=c.ang,c.m.scale.set(c.size,c.size*c.thin,1)};return{cuts:U,cut:a,place:r}}Qt();ye();var P2=`varying vec2 v; uniform vec4 uBox; uniform float uAsp,uTurn;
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
  gl_FragColor=(uWipe>.5?vec4(.8*a):vec4(.35*a,0.,0.,.15*a+.34*rim))*min(1.,uM*1.5); }`;function jh(n,t,e,i){function U(h,p={},g=de){let v={uBox:{value:new Zt},uTurn:{value:0},uAsp:i.uAsp,uM:{value:0},uInk:{value:e.ink},...p},d=new wt(t,new $t({...g,depthTest:!1,uniforms:v,vertexShader:P2,fragmentShader:Jt+h}));return d.renderOrder=g===Vi?i.art.dim:i.art.bar,d.frustumCulled=!1,d.visible=!1,n.add(d),{m:d,u:v}}let s=U(Xh,{uWipe:{value:1}},Vi),a=U(Xh,{uWipe:{value:0}}),r=[0,1,2,3].map(h=>U(V2,{uHot:{value:0},uGo:{value:-1},uSeed:{value:h*.31}})),c=U(z2,{uP:{value:0},uTap:{value:0}}),o=[s,a,...r,c];function l(h,p,g,v,d,f){h.u.uM.value=p,h.m.visible=p>.002,d&&h.u.uBox.value.set(g,v,d,f)}function u(){for(let h of o)l(h,0)}return{bar:{wipe:s,under:a,arrows:r,time:c,show:l,hide:u,at:[.5,.5]}}}Qt();ye();function tf(n,t,e){let i={value:-1},U=new wt(t,new $t({...de,depthTest:!1,uniforms:{uG:i},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uG; void main(){ if(uG<0.) discard; float k=sst(0.,.05,uG)*(1.-sst(.10,.30,uG)); float s=.4+.6*k; vec2 p=mat2(.94,.34,-.34,.94)*v; float l=sst(.05,.0,abs(p.y)*(1.+abs(p.x)*3.))*sst(s,.0,abs(p.x)), m=sst(.05,.0,abs(p.x)*(1.+abs(p.y)*4.))*sst(s*.6,.0,abs(p.y)); float a=(l+m+exp(-dot(v,v)*60.)*1.2)*k; gl_FragColor=vec4(0.,a*.7,0.,a*1.4); }`}));return U.scale.setScalar(2.6),U.renderOrder=e.art.glint,U.frustumCulled=!1,n.add(U),{glint:(a,r=0)=>{i.value=r,U.position.copy(a).setZ(11.5)},uG:i}}Qt();ye();function ef(n,t){let e={value:-1},i={value:new z},U={value:1},s=new IU;s.setAttribute("position",En.attributes.position),s.instanceCount=64;let a=new wt(s,new $t({...de,depthTest:!1,side:te,uniforms:{age:e,origin:i,power:U},vertexShader:`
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
   }`}));return a.renderOrder=t.art.shards,a.frustumCulled=!1,a.visible=!1,n.add(a),{debris:a,age:e,origin:i,power:U}}Qt();ye();function nf(n,t,e,i){let U={uAsp:i.uAsp,uHud:i.uHud,uNn:{value:3},uK:{value:0},uA:{value:0},uInk:{value:e.ink}},s=new wt(t,new $t({...de,depthTest:!1,uniforms:U,vertexShader:`varying vec2 v; uniform float uAsp,uNn; uniform vec4 uHud;
      void main(){
        v=uv;
        vec2 at=vec2(.045+(uHud.x+.044*uHud.z*uv.x*uNn)/uAsp,uHud.y+.050*uHud.z*(uv.y-.5));
        gl_Position=vec4(at*2.-1.,0.,1.);
      }`,fragmentShader:Jt+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uNn,uK,uA; void main(){ if(uA<=0.) discard; float i=floor(v.x*uNn); vec2 q=vec2(fract(v.x*uNn)*2.-1., v.y*2.-1.); float k=clamp(uK-i,0.,1.); float side=sign(q.x+.12*sin(q.y*7.)); q.x-=side*k*.16; q.y+=k*.10*side;
      float qy=(q.y+.05)/.80, wd=.62*(q.y>-.05?1.:sqrt(max(0.,1.-qy*qy))); float n=ink(q*.21+i*.3).b; float in_=sst(wd,wd-.10,abs(q.x))*step(q.y,.78)*step(-.86,q.y), ed=in_*(1.-sst(wd-.16,wd-.26,abs(q.x))*step(q.y,.62)*step(-.66,q.y)); float crack=sst(.10,.02,abs(q.x+.12*sin(q.y*7.)))*step(.01,k);
      float live=in_*(1.-k);
      float chip=in_*k*(1.-crack);
      float rim=ed*(1.-crack*k);
      gl_FragColor=vec4(.6*in_,rim+live*.13,chip*1.6,live*(.57+.28*n)+rim*.27+sin(k*3.1416)*in_)*uA; }`}));return s.renderOrder=i.text.pips,s.frustumCulled=!1,n.add(s),{pips:s,pu:U}}Qt();ye();var Z2=`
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
`;function Uf(n,t){let e=new wt(En,new $t({transparent:!0,depthTest:!1,depthWrite:!1,blending:Ie,blendSrc:ve,blendDst:ae,blendSrcAlpha:Fe,blendDstAlpha:ae,defines:{ROWS:8,TOP:"1.03",STEP:".096"},uniforms:{uInk:{value:n.ink},uBanks:t.uBanks,uBlade:t.uBlade,uAsp:t.uAsp,uTime:t.uTime,uNightK:t.uNightK},vertexShader:"varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Jt+Z2+`varying vec2 v; uniform float uAsp,uTime,uNightK;
        void main(){ if(uBanks.x<=0.) discard; gl_FragColor=clouds(v,uAsp,uNightK,uTime,0.); }`}));return e.frustumCulled=!1,e.visible=!1,e.renderOrder=t.art.sea,e}Qt();ye();function sf(n,t,e,i){let U={value:0},s={value:0},a=new wt(t,new $t({transparent:!0,depthTest:!1,depthWrite:!1,blending:Ie,blendSrc:ve,blendDst:ae,blendSrcAlpha:Fe,blendDstAlpha:ae,uniforms:{uOpen:U,uSplash:s,uNightK:i.uNightK,uInk:{value:e.ink}},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Jt+`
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
      gl_FragColor=vec4(mix(.92,.10,uNightK),mix(edge*.4,max(edge,rim),uNightK),ember*mix(.75,1.05,uNightK),1.)*vec4(vec3(a),a); }`}));return a.renderOrder=i.art.gash,a.frustumCulled=!1,a.visible=!1,n.add(a),{wound:a,uOpen:U,uSplash:s}}Qt();ye();function rf(n,t){let e={value:new Zt(0,0,0,-1)},i={value:1},U=new IU;U.setAttribute("position",En.attributes.position),U.instanceCount=150;let s=new wt(U,new $t({...de,depthTest:!1,side:te,uniforms:{uSpray:e,uSwash:i,uNightK:t.uNightK},vertexShader:`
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
        gl_FragColor=vec4(0.,a*mix(.75,.55,uNightK),0.,a*mix(0.,.95,uNightK)); }`}));return s.renderOrder=t.art.spray,s.frustumCulled=!1,s.visible=!1,n.add(s),{foam:s,uSpray:e,uSwash:i}}Qt();function af(n,t){let e=new Ce,i={value:new z},U={value:-1},s={value:1};Kh(e,t,i,U);let a=new Je(1,1),r=[e,a,n,t],{flash:c}=Jh(...r,U,s),o=Bh(...r),l=Yh(...r),u=Wh(...r),{cuts:h,place:p}=u,{bar:g}=jh(...r),v=tf(e,a,t),{uG:d}=v,f=ef(e,t),y=nf(...r),m=Uf(n,t);e.add(m);let M=sf(...r),w=rf(e,t);return{g:e,at:i,uT:U,uShow:s,flash:c,tick:_=>{d.value>=0&&(d.value+=_)>.3&&(d.value=-1);for(let b of h)b.uC.value>=0&&(b.wait>0?(b.wait-=_,b.uC.value=b.wait>0?.05:0):(b.uC.value+=_,b.uC.value>.5&&(b.uC.value=-1)),p(b))},...o,...l,...u,...v,...f,...y,...M,...w,sea:m,bar:g}}Qt();ye();function of(n,t,e){let i=new wt(new Je(6.4,5.2),new $t({...Vi,depthTest:!1,uniforms:{uInk:{value:n},uK:{value:1}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Jt+`
#ifndef SST
#define SST
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
#endif
varying vec2 v; uniform float uK; void main(){ vec2 p=v*2.-1.; float r=length(p*vec2(1.,1.05))+(ink(v*vec2(.55,.45)+.2).r-.5)*.75; gl_FragColor=vec4(sst(.86,.30,r)*.94*uK); }`}));return i.renderOrder=e.veil,i.frustumCulled=!1,i.visible=!1,t.add(i),i}Se();var qn={sky:0,far:1,cliffR:4,mist:6,core:9,body:10,head:11,hair:12,halo:20,gash:21,whisker:23,sea:24,cliffL:25,lash:26,haze:39,rock:40,surf:38,shards:41,spray:41.5,veil:42,near:42.5,ring:42,dim:43,arc:44,man:45,scarf:46,sparks:60,flash:61,cut:62,bar:63,glint:64,splash:70,gildOffset:.5},ps={pips:72,tip:80,pop:81,title:83};function cf({paint:n,cam:t,fx:e,big:i,pop:U,tip:s}){let{overlay:a}=n;a.clear(),e.splash.visible=e.uSp.value>0,e.pips.visible=e.pu.uA.value>.002;for(let r of i)r.m.visible=!1,r.uA.value>.001&&a.add(r,t,r.anchor);for(let r of[U,s])r.m.visible=!r.anchor,r.anchor&&r.uA.value>.001&&a.add(r,t,r.anchor,n.u.uLift.value)}var C4=ue({"../parts/beasts/zhulong/index.js":()=>Promise.resolve().then(()=>(Qf(),Yf))});var G4=ue({"../../assets/actors/swordsman.jpg":()=>Promise.resolve().then(()=>ln(Wf()))});var H4=ue({"../../assets/actors/swordsman.json":()=>Promise.resolve().then(()=>ln(Xf()))});var D4=ue({"../../assets/weapons/jian.jpg":()=>Promise.resolve().then(()=>ln(jf()))});var P4=ue({"../../assets/weapons/jian.json":()=>Promise.resolve().then(()=>ln(td()))});var V4=ue({"../../assets/beasts/bashe/glyph.png":()=>Promise.resolve().then(()=>ln(ed())),"../../assets/beasts/yinglong/glyph.png":()=>Promise.resolve().then(()=>ln(nd())),"../../assets/beasts/zhulong/glyph.png":()=>Promise.resolve().then(()=>ln(id()))});var z4=ue({"../../assets/beasts/bashe/glyph.json":()=>Promise.resolve().then(()=>ln(Ud())),"../../assets/beasts/yinglong/glyph.json":()=>Promise.resolve().then(()=>ln(sd())),"../../assets/beasts/zhulong/glyph.json":()=>Promise.resolve().then(()=>ln(rd()))});var ad={swordsman:fh};async function od(n,t,e,{weapon:i,acts:U},s){let a=ad[i.actor];if(!a)throw Error("data/weapons.js actor\uFF1A\u6CA1\u6709\u300C"+i.actor+"\u300D\uFF0C\u53EF\u5199 "+Object.keys(ad).join("\u3001"));let r=await C4(`../parts/beasts/${e}/index.js`),c={g:{},w:1,h:1},{default:o}=await G4(`../../assets/actors/${i.actor}.jpg`),{default:l}=await H4(`../../assets/actors/${i.actor}.json`),{default:u}=await D4(`../../assets/weapons/${i.item}.jpg`),{default:h}=await P4(`../../assets/weapons/${i.item}.json`),p=Ah(n,qn,ps),{renderer:g,tex:v,maps:d,shared:f,scene:y,cam:m,paint:M,u:w}=p,$=r.assemble(v,f),{body:_,head:b}=$;y.add(Ih(v,f),_.core,_.mesh,_.halo,b.g,b.hair.mesh,b.hairJ.mesh,b.hairW.mesh);let E=ph(d,v,f,B=>a({g:B,maps:d,tex:v,art:qn,u:w,weapon:i,acts:U,atlas:l,thing:h})),x=Ku(d.water,v,f);y.add(E.g,x.sheet),y.add(Fh(v,f,[{x:.5,y:-6.6,z:0,w:16,h:3,k:.8,seed:.21,v:.006,ro:qn.mist}]));let T=kh(v,f,y);y.add($.tail.mesh);let L=af(v,f),N=Tr(v,c,ps.tip),R=Tr(v,c,ps.pop);y.add(L.g,N.m,R.m);let A=[0,1,2,3].map(()=>Tr(v,c,ps.title));A.forEach(B=>y.add(B.m));let q=Lh(v.glyph,c,s),O=zh(s.words,s.han),C=of(v.ink,y,qn),H=Rt(),k=B=>(H.copy(B).project(m),[H.x*.5+.5,H.y*.5+.5]);function D(){let B=innerWidth,tt=innerHeight,G=+(t.get("dpr")||Math.min(devicePixelRatio||1,2)),dt=Math.min(1,1700/(tt*G));g.setPixelRatio(1),g.setSize(Math.round(B*G*dt),Math.round(tt*G*dt),!1),m.aspect=B/tt,m.fov=38,m.position.set(0,1,30),m.lookAt(0,1,0),m.updateProjectionMatrix(),m.updateMatrixWorld(),E.fit(B/tt),f.uAsp.value=B/tt,M.size(n.width,n.height,Math.max(1,n.width/560)),q.size(B,tt,n.width),O.size(B,tt,n.width)}addEventListener("resize",D),D();function Z(B,tt){w.uTime.value=B,tt||(f.uNightK.value=w.uNight.value*(1-ot(.1,.7,w.uDawn.value))),cf(at),O.open?M.render(null,m,O.scene):M.render(y,m,q.uA.value>0?q.scene:null)}for(let B of[y,M.scene,q.scene,O.scene])g.compile(B,m);let V=[_n(v.ink,Ju),_n(v.silk,Bu),_n(d.far,Yu),_n(d.cliffL,Qu),_n(d.cliffR,Wu),_n(d.rock,Xu),_n(d.fig,o),_n(d.item,u)],Q=()=>Promise.all([Y(),_n(d.water,qu),Vo(),O.prepare()]),Ut;async function ut({id:B,beast:tt,phases:G},dt){if(tt.body!==e)throw Error("data/beasts/"+B+".js body\uFF1A\u4E00\u6B21\u5F00\u673A\u53EA\u88C5\u5F97\u4E0B\u4E00\u526F\u8EAB\u5B50\uFF0C\u73B0\u5728\u662F "+e);let pt=await r.headOf(tt.head),mt=pt!==b.spec,[{default:yt},{default:Yt},st]=await Promise.all([V4(`../../assets/beasts/${B}/glyph.png`),z4(`../../assets/beasts/${B}/glyph.json`),mt&&fetch(pt.mesh).then(I=>I.arrayBuffer())]);Ut=yt,dt&&await Y(),mt&&await _n(v.head,pt.skin),mt&&b.put(pt,st),Object.assign(c,Yt),Object.assign(s,{beast:tt,groups:G.length});for(let I of[N,R,...A])I.forget();$.wear(tt.look)}let Y=()=>_n(v.glyph,Ut);function et(B){{let tt=[];y.traverse(G=>{G.visible||(tt.push(G),G.visible=!0),G.isMesh&&G.frustumCulled&&(G.frustumCulled=!1,tt.push([G]))}),B();for(let G of tt)Array.isArray(G)?G[0].frustumCulled=!0:G.visible=!1}}let at={...p,...$,...T,land:E,water:x,fx:L,tip:N,pop:R,big:A,card:q,album:O,veil:C,atlas:c,sc:k,audio:zo,weapon:i,draw:Z,warmup:et,rest:Q,dress:ut,letters:Y,caption:s};return at.motion=r.makeMotion(at),await Promise.all(V),at}function cd(n,t,e){let i=0,U=!1,s=[],a=n.map(c=>{var l;let o=(l=c.do)!=null?l:c.track;if(typeof t[o]!="function")throw new Error("\u672A\u767B\u8BB0\u6F14\u51FA "+o);return{row:c,run:t[o],done:!1}});function r(c,o=!1){if(!(U||!o&&c<=0)){i+=c;for(let l of a){if(U)break;if(l.done)continue;let{row:u,run:h}=l;if(u.track){if(o||i<u.from)continue;l.done=i>=u.to,h(e,u,Math.min(i,u.to),c)}else if(i>=u.t){l.done=!0;let p=h(e,u,i,c);typeof p=="function"&&s.push(p)}}}}return r(0,!0),{get time(){return i},update:r,cancel(){if(!U){U=!0,a.length=0;for(let c of s.reverse())c();s.length=0}}}}var Yo={block:["hit","do","freeze"],evade:["hit","do","freeze"],reply:["hit","do","freeze"],portrait:["shutter","do",""],rebound:["guard","track",""],withdraw:["guard","track",""],lost:["guard","do",""],stagger:["guard","track",""],shatter:["guard","do","freeze"],expose:["guard","track",""],brighten:["light","track",""],darken:["light","track",""],shut:["light","track",""],act:["special","do","name face?"],charge:["special","track","head"],stroke:["special","do","x y angle size thin run"],strike:["special","do","x y force hold at? hurt? wet? angle? size? thin?"],hurt:["special","do","name quake?"],hush:["special","track",""],clouds:["special","track",""],waves:["special","track","hit height side keep? x?"],rift:["special","track",""],inscription:["special","track",""],return:["special","do",""]};function ld(n){let t={...n,shutter:{portrait:i=>i.portrait()}},e=Object.fromEntries(Object.entries(Yo).map(([i,[U]])=>[i,t[U][i]]));return(i,U)=>cd(i,e,U)}Se();Se();var Z4={center:"brace",counter:"brace",opposite:"shift"},K4=Math.PI/4,ud=n=>(Math.round(n/K4)%8+8)%8;function hd(n){let{land:t,fx:e,shared:i,spine:U,N:s,sc:a,u:r,head:c,audio:o,weapon:l,kick:u,man:h,motion:p}=n,{MAN:g,dodge:v}=h,{dentV:d,joltV:f}=p,y=Rt(-.15,-2,11.4),m=Rt(),M=-1,w=-1,$=[],_={MAN:g,CONTACT:y,freeze:0},b=(Y,et)=>t.act(Z4[Y],{lead:et}),E=Y=>t.act("block",{lead:Y}),x=Y=>t.act("whiff",{lead:Y}),T=Y=>t.act("reply",{coil:Y}),L=()=>t.act("reply");function N(Y){let{x:et,y:at}=c.g.position;return m.set(et+Y*.15,at-.78,11.5)}function R(Y,et){Y&&(v.to=Y*1.55,t.act("evade",{lead:et}))}function A(Y){t.face(1),t.act("cut"+ud(Y),{coil:.24})}let q=Y=>{e.at.value.copy(y),e.flash.position.copy(y),e.uT.value=0;let et=a(y);r.uHit.value.set(...et),r.uFlash.value=Y?1:.55,e.uShow.value=.02};function O({tier:Y,side:et},at){let B=Y==="\u7D76";_.freeze=at.freeze[Y],q(B),u.set(.1*et,B?.36:.2,0),M=-1,o.play(l.sound,0,B?1:Y==="\u96AA"?.8:.55,B?1:1.12),Y!=="\u5E73"&&o.play(l.chime,.2,B?1:.5)}function C({tier:Y,side:et},at){m.set(g.x+v.x+.62*et,-2.75,11.2),e.at.value.copy(m),e.flash.position.set(0,99,0),e.uT.value=.02,e.uShow.value=1,_.freeze=at.freeze[Y],r.uHit.value.set(...a(m)),r.uFlash.value=Y==="\u7D76"?.6:.2,u.set(-.2*et,.06,0),o.play("lunge",0,.9,.8),Y!=="\u5E73"&&o.play(l.chime,.1,Y==="\u7D76"?.9:.4)}function H({tier:Y,side:et},at){let B=Y==="\u7D76",tt=t.tip(m),G=Math.PI/2-et*.31;e.cut(tt,G,B,B?4:3),r.uHit.value.set(...a(tt)),r.uFlash.value=B?.78:.42,M=-1,e.at.value.copy(tt),e.flash.position.copy(tt),e.uShow.value=1,e.uT.value=0,i.uHurt.value=B?1.5:1,i.uHurtS.value=p.dentS=1/(s-1),d.set(et*12,B?44:30,-32),f.set(-et*8,12,-9),u.set(0,B?.36:.19,0),p.jawA=B?.75:.5,_.freeze=at.freeze[Y],k(B,0)}function k(Y,et){let at=w=(w+1)%1e3;o.play(l.sound,et,Y?.95:.45,Y?.78:1.2+.1*(at%3)),Y&&o.play(l.chime,.08,.7)}function D(Y,et,at,B,tt){e.cut(Y,at,B,tt,()=>t.tip(m)),k(B,ds*.6),$.push({t:ds,p:Y,k:et,dir:Math.cos(at)>=0?1:-1,heavy:B})}function Z(Y,et,at,B,tt){t.face(1),t.act("cut"+ud(at)),D(Y,et,at,B,tt)}function V(Y){M=Y.k,e.at.value.copy(Y.p),e.uShow.value=1,e.uT.value=Y.heavy?0:.04,e.flash.position.copy(Y.heavy?Y.p:m.set(0,99,0)),i.uHurt.value=Y.heavy?1.5:1,i.uHurtS.value=Y.k/(s-1),_.freeze=Y.heavy?.1:.035,u.set(Y.dir*(Y.heavy?.34:.14),Y.heavy?.26:.08,0),p.dentS=Y.k/(s-1),d.set(Y.dir*(Y.heavy?62:42),Y.heavy?50:34,Y.heavy?-40:-22),f.set(Y.dir*(Y.heavy?20:11),Y.heavy?14:8,Y.heavy?-20:-9),p.jawA=Y.heavy?.75:.5}function Q(Y){i.uHurt.value*=Math.exp(-Y*22);for(let et=$.length;et--;)($[et].t-=Y)<=0&&V($.splice(et,1)[0])}function Ut(Y){Y?M>=0&&e.uT.value>=0&&(e.at.value.copy(U.p[M]),e.at.value.z+=2.5,e.flash.position.y<50&&e.flash.position.copy(e.at.value)):M=-1}function ut(){$.length=0,M=-1,_.freeze=0}return Object.assign(_,{wait:b,parry:E,whiff:x,poise:T,thrust:L,opening:N,hop:R,coil:A,block:O,evade:C,reply:H,spark:q,cutAt:Z,advance:Q,follow:Ut,stop:ut})}Se();function fd(n){let{head:t,land:e,fx:i,cam:U,u:s,shared:a,tail:r,scarf:c,spine:o,veil:l}=n,u=()=>[t.g,e.man,i.wound,i.flash,...i.cuts.map(m=>m.m),U],h=()=>[s.uRift,a.uBanks,a.uBlade,n.water.uWave,i.uSpray,i.uSwash,i.uOpen,i.uSplash,i.age,i.origin,i.power,a.uCrack,a.uScar,a.uBurst,a.uHurt,a.uHurtS,i.at,i.uT,s.uHit,a.uStorm,...i.cuts.flatMap(m=>[m.uC,m.uH,m.uB,m.uN])],p=[t.hair,t.hairJ,t.hairW,r,c],g=m=>m!=null&&m.clone?m.clone():Array.isArray(m)?m.map(g):m,v=()=>({P:o.P.map(m=>m.clone()),U:o.U.map(m=>m.clone()),man:e.take(),H:p.map(m=>m.attr.array.slice()),M:u().map(m=>[m.position.clone(),m.quaternion.clone(),m.scale.clone()]),V:h().map(m=>g(m.value)),water:n.water.sheet.visible,jaw:t.jaw.rotation.x,time:a.uTime.value});function d(m){m.P.forEach((M,w)=>o.P[w].copy(M)),m.U.forEach((M,w)=>o.U[w].copy(M)),e.put(m.man),p.forEach((M,w)=>{M.attr.array.set(m.H[w]),M.attr.needsUpdate=!0}),u().forEach((M,w)=>{M.position.copy(m.M[w][0]),M.quaternion.copy(m.M[w][1]),M.scale.copy(m.M[w][2]),M.updateMatrixWorld()}),h().forEach((M,w)=>{var _;let $=m.V[w];(_=M.value)!=null&&_.copy?M.value.copy($):Array.isArray(M.value)?$.forEach((b,E)=>{var x;return(x=M.value[E])!=null&&x.copy?M.value[E].copy(b):M.value[E]=b}):M.value=$}),n.water.sheet.visible=m.water,i.debris.visible=i.age.value>=0,i.wound.visible=i.uOpen.value>0,i.foam.visible=i.uSpray.value.w>=0,i.sea.visible=a.uBanks.value.x>0,t.jaw.rotation.x=m.jaw,t.blink(-.19),t.g.updateMatrixWorld(!0),a.uTime.value=m.time}let f=(m,M)=>{let w=m.attr.array;for(let $=1;$<w.length;$+=3)w[$]+=M;m.attr.needsUpdate=!0};function y(m,M,w=1){if(e.g.position.y=m,l.visible=m>0,l.material.depthTest=!!M,!m)return;let $=M?8.4:10.5,_=(30-$)/19.5;if(l.position.set(e.man.position.x*_,1+(e.man.position.y+m+.5)*_,$),M&&(r.mesh.renderOrder=qn.near),l.material.uniforms.uK.value=w,s.uHit.value.y+=m/13.08,f(c,m),M){i.flash.position.y+=m,i.at.value.y+=m;let{P:b}=o;b.forEach((E,x)=>E.y+=m*ot(.55,.85,x/b.length)),f(r,m)}}return{take:v,put:d,raise:y}}Se();function dd(n){let t=Rt();function e(i,U){t.multiplyScalar(Math.exp(-U*7)),n.position.set(Math.sin(i*.23)*.22+t.x,1+Math.sin(i*.19)*.12+t.y,30),n.lookAt(t.x*.6,1+t.y*.6,0),n.updateMatrixWorld()}return{kick:t,update:e}}Se();function pd({land:n,scarf:t,scarfM:e,cam:i,veil:U}){let s=Rt(.35,-4.38,11),a={x:0,to:0},r=Rt(),c={MAN:s,dodge:a,spring:o,update:l,lose:u,reset:h};function o(p){a.x=Tt(a.x,a.to,1-Math.exp(-p*(a.to?26:7)))}function l(p,g,v){n.man.position.x=s.x+a.x;for(let f of t.roots)f.gone&&(f.gone+=g,f.p[0]-=g*9,f.p[1]+=g*(3.2-f.gone*1.5));for(let f of t.roots)f.d[0]=-n.facing;e.setPosition(n.neck(r));let{now:d}=n.film;U.visible=d.veil>.01,U.visible&&(U.position.set(r.x,r.y-.9*d.size,10.5),U.scale.set(.4*d.size,.46*d.size,1),U.material.uniforms.uK.value=d.veil),t.update(p,v,e,i.position,1)}function u(p){let g=t.roots[p];g&&(g.gone=.001)}function h(){t.roots.forEach((p,g)=>{p.p=[0,-.02*g,0],p.gone=0})}return c}Se();var Qo=[1.05,1.3];function md({pop:n,tip:t,u:e}){let i=!1,U=9,s=!1,a=!1,r=.5,c=.35;function o(v,d,f,y,m,M,w,$=!1){n.set(v,d),n.uRed.value=+f,n.uGold.value=y?1:f&&a?.6:0,n.anchor=null,n.seal=0,r=.5,c=.35,n.m.position.set(m,M,w),U=0,s=$}function l(v,d,f,{seal:y=0,stay:m=.5}={}){o(v,d,!1,!0,0,0,11.6),n.anchor=f,n.seal=y,r=m}function u(v,d,f,y,m=+(e.uRift.value<.5)){i=!0,t.set(v+"@56",f),t.m.position.z=11.6,t.uA.value=Tt(t.uA.value,1,1-Math.exp(-d*9)),t.anchor=y,t.uGold.value=m}function h(){U>(s?Qo[0]:r)||(s=!1,r=U,c=.12)}function p(v,d){a=d,i=!1,U+=v,n.uA.value=U<.06?U/.06:1-ot(...s?Qo:[r,r+c],U)}function g(v,d){e.uMiss.value=s&&U<Qo[1]?1:0,!i&&!d&&(t.uA.value*=Math.exp(-v*14))}return{stamp:o,pin:l,caption:u,fade:h,start:p,end:g,reset(){s=!1,n.uA.value=0,U=9,t.uA.value=0}}}Se();function gd(n,t,e){let{motion:i,man:U,shared:s,fx:a,audio:r,land:c}=n,{MAN:o,CONTACT:l}=t,u=Rt(),h=Rt(),p=!1;function g(f,y,m){p=!1,l.x=o.x-.26*f.side,i.prepare(f.move.motion,y),U.dodge.to=0,c.face(1),c.act(m?"idle":"ready")}function v(f,y,m,M,w,$,_){var V;let{side:b,move:E,phase:x,night:T}=f,{window:L,cue:N,rush:R,swim:A}=E,q=Q=>M<Q&&m>=Q,O=y.rear,C=y.hit-m,H=ot(0,O-.05,m),k=Math.min(1,Math.max(0,(m-O)/y.run));if(q(y.hit-y.ring)&&(r.play("cue",0,T?1.3:1,N),!$&&!_&&t.wait(E.answer,y.ring)),q(O)&&r.play("lunge",0,R[0],R[1]),A&&q(A[0])&&r.play("swim",0,A[1],A[2]),E.fake){let{caught:Q,trick:Ut}=y;if(_)q(Q+Ut.swing)&&r.play("lunge",0,.5,1.55),q(Q+Ut.rush)&&r.play("lunge",0,1,.85);else if(!$){if(q(y.hit)&&t.poise(L.gap),-C>=L.gap&&-C<L.counter){let ut=(-C-L.gap)/(L.counter-L.gap);a.glint(t.opening(b),.045+.255*ut)}q(y.hit+L.counter)&&c.act("ready")}}i.attack({side:b,t:(V=y.thrust)!=null?V:m,R:O,a:H,e0:k,reach:E.reach,hit:y.hit,man:o,contact:l,window:L,trick:y.trick,caught:y.caught}),i.lidTo=T?1:m<.4?0:-.22*H,T||(s.uStorm.value=.5+.22*H+x.storm);let D=(m-(y.hit-y.ring))/y.ring,Z=E.answer==="opposite";a.ring.position.set(Z?b>0?-1.6:2.12:l.x,Z?-3:l.y,11.4),a.uR.value=.235+.62*Math.pow(Math.max(0,1-D),1.15),a.uA.value=!T&&D>0&&!$&&!_?ot(0,.12,D)*(1-ot(1,1.1,D)):a.uA.value*Math.exp(-w*30),a.uNow.value=x.guided&&C<L.risk?1:0,T&&!p&&C<.3&&(p=!0,a.glint(c.tip(u).lerp(c.grip(h),.4)))}function d(f,y){let m=f.move.answer==="opposite";e.stamp(y+"@58",.95,y==="\u96AA",y==="\u7D76",m||f.move.fake?o.x-f.side*2:l.x+1.35*f.side,m?-1.08:-1.36,11.6)}return{prepare:g,advance:v,grade:d}}Se();function vd(n,t,e){let{u:i,shared:U,fx:s,audio:a,weapon:r,kick:c,man:o,land:l,motion:u}=n,{dodge:h}=o,{aimTo:p,IDLE_AIM:g,off:v,setOff:d,thrown:f}=u,{MAN:y,CONTACT:m,spark:M}=t,w=Rt();function $({side:R,night:A},q,O){u.recede(O),d(w.set(u.from.x,u.from.y,u.from.z).multiplyScalar(1-ot(.1,.7,O))),u.lidTo=+A,O>.3&&(h.to=0)}function _({side:R,end:A,night:q},O,C){u.recede(C),u.lidTo=q?1:C>.1&&C<.45?.7:0,f(C,A*1.05,R),p.set(8,6,16).lerp(g,ot(.3,.8,C)),u.jawTo=C<.4?.72:.1,u.headRate=C<.5?14:7}function b({night:R,hot:A,flow:q,tier:O},C){s.uA.value=0,A&&(i.uNight.value=.37*Math.min(1,C/.08)*(q?1:1-ot(.22,.5,C)),U.uCore.value=i.uNight.value),R&&O==="\u7D76"&&(i.uDim.value=Math.min(i.uDim.value,ot(.05,.6,C)))}function E(){i.uNight.value=U.uCore.value=0}function x({side:R,night:A,message:q,life:O,ink:C}){return o.lose(O),a.play("miss"),C?(c.set(0,-.35,0),t.freeze=.06):c.set(-.25,-.55,0),l.act("fall"),A&&s.cut(Rt(y.x,-2.6,11.4),-.9*R+Math.PI/2,!0,7,null,1),q&&e.stamp(q+"@58",.76,!0,!1,1,.3,11.6,!0),()=>{s.uSp.value=i.uFade.value=0}}function T({night:R,ink:A},q,O,C){let H=ot(.18,.95,O);w.set(u.from.x,u.from.y,u.from.z).multiplyScalar(1-H),d(w),u.recede(O),R?i.uFade.value=.8*ot(A,A+.05,O)*(1-ot(.62,1,O)):s.uSp.value=Math.max(0,Math.min(1,(O-A)/(1.05-A))),s.uA.value=0,h.to=0,u.jawTo=A?.1:Tt(.6,.1,H),p.copy(g),u.headRate=7,u.lidTo=R?1:0}function L(R,A){R.n0=R.night?1:i.uNight.value,U.uBurst.value[R.armor]=.001,m.y=-2,M(!0),t.freeze=A.freeze,c.set(0,.4,0),a.play(r.sound,0,1.1,.7),a.play(r.chime,.1,1.2),R.night||(a.hush(.25,.2),a.play("night",.05,.8)),l.act("draw")}function N({side:R,n0:A},q,O,C){let H=ot(0,.56,O);v.x=Tt(u.from.x,.52,H)+u.jolt.x,v.y=Tt(u.from.y,-.84,H)+u.jolt.y,v.z=Tt(u.from.z,-.4,H)+u.jolt.z,h.to=0,p.set(7,2,18),u.jawTo=.5,u.headRate=O<.6?12:5,u.lidTo=O>.12?1:0,s.uA.value=0,i.uNight.value=Tt(A,1,Math.min(1,O/.2)),U.uCore.value=Math.max(U.uCore.value,ot(.05,.5,O)),O>.3&&(i.uDim.value*=Math.exp(-C*8))}return{withdraw:$,rebound:_,flash:b,clearFlash:E,lost:x,stagger:T,shatter:L,expose:N}}Se();var $i=.452,yd=.05,Ki=[{x:-.056,size:.042,k:1},{x:.037,size:.031,k:.72},{x:.114,size:.025,k:.5},{x:.16,size:.012,k:0}],Md=.07,J4=.176,Wo={x:.04,w:.166,h:.064},B4=[.52,.302];function xd({sc:n,spine:t,N:e,fx:i,shared:U},s,a){let{bar:r}=i,c=x=>.5+x/U.uAsp.value,o=[],l=!1,u=0,h=0,p=0,g=null,v=!1,d=-9;function f(x,T){o=x,l=T,u=h=p=0,g=null,v=!1,d=-9,r.hide(),r.at=[l?.55:c(Ki[0].x),$i]}function y(x){let T=Math.cos(x),L=Math.sin(x),N=-9,R=12;for(let A=6;A<e-12;A++){let[q,O]=n(t.p[A]);if(q<.12||q>.88||O<.53)continue;let C=n(t.p[A-1]),H=n(t.p[A+1]),k=(H[0]-C[0])*U.uAsp.value,D=H[1]-C[1],Z=Math.abs(k*L-D*T)/Math.hypot(k,D),V=Math.max(0,1-Math.abs(A-d)/6);for(let Ut of U.uScar.value)Ut>=0&&(V+=Math.max(0,1-Math.abs(Ut*(e-1)-A)/3));let Q=Z-V-.5*Math.abs(q-.5)-.6*Math.abs(O-.64);Q>N&&(N=Q,R=A)}return d=R}function m(x,T,L){return p=x,{k:y(o[x]),ang:o[x],t:0,dur:T,teach:L}}function M(x){let T=Math.max(0,Math.min(Ki.length-2,Math.floor(x))),L=Math.min(1,Math.max(0,x-T)),N=Ki[T],R=Ki[T+1];return{x:Tt(N.x,R.x,L),size:Tt(N.size,R.size,L),k:Tt(N.k,R.k,L)}}function w(x,T,L){if(u=Math.min(1,Math.max(0,u+(v||p>=o.length?-L/.12:L/.3))),l){x&&(r.time.u.uP.value=x.t/x.dur),r.time.u.uTap.value=1;let N=x?Math.min(1,x.t/.1)*(1-ot(x.dur-.1,x.dur,x.t)):0;return r.show(r.time,N,r.at[0],$i,.074,.074)}g&&(g.t+=L),(!g||g.t>=Md)&&(h=Math.min(p,h+L/.08));for(let N of[r.wipe,r.under])r.show(N,u,c(Wo.x),$i,Wo.w,Wo.h);for(let N=0;N<4;N++){let R=p+N,A=r.arrows[R%4];if(v||N>2||R>=o.length){r.show(A,0);continue}let q=M(R-h),O=!N;A.u.uTurn.value=o[R],A.u.uHot.value=0,A.u.uGo.value=O&&T&&x&&x.t<x.dur*.55?Tt(-.1,1.25,x.t/.82%1):-1;let C=q.k*ot(.25+.2*N,.6+.2*N,u);r.show(A,O&&!x?C*.8:C,c(q.x),$i,q.size,q.size)}g&&g.t<g.life&&$(),r.time.u.uTap.value=0,x&&(r.time.u.uP.value=x.t/x.dur),r.show(r.time,x?Math.min(1,x.t/.08):0,c(Ki[0].x),$i,yd/.86,yd/.86)}function $(){let{i:x,ang:T,t:L,life:N,bad:R}=g,A=L/N,q=R?0:.02*A,O=r.arrows[x],{size:C}=Ki[0];O.u.uTurn.value=T,O.u.uGo.value=-1,O.u.uHot.value=+R,r.show(O,(1-A)*1.5,c(Ki[0].x+Math.cos(T)*q),$i+Math.sin(T)*q,C,C)}function _(x,T,L){let N=t.p[x.k].clone();N.z+=2.5,U.uScar.value[(T-1)%9]=x.k/(e-1),s.cutAt(N,x.k,x.ang,!1,6),g={i:p%4,ang:x.ang,t:0,life:Md,bad:!1},p++,L&&a.pin(L+"@110",.74,[c(J4),$i],{stay:3})}function b(x,T){return Math.hypot((x-r.at[0])*innerWidth,(T-r.at[1])*innerHeight)<Math.max(64,innerWidth*.19)}function E(x){r.hide(),v=!0,l||(g={i:p%4,ang:o[p],t:0,life:.4,bad:!0}),a.pin(x+"@58",.95,[l?.55:.67,$i],{stay:.7})}return{begin:f,point:m,draw:w,near:b,slash:_,fail:E,hide:r.hide,tell:(x,T,L)=>a.caption(x,T,L,B4)}}Se();function Ed({shared:n,u:t,big:e,audio:i,sc:U,eye:s,motion:a},r){let{setOff:c,aimTo:o,IDLE_AIM:l}=a,u=Rt(),h=Rt(1.2,-2.7,9.6),p=Rt(0,1.2,32),g=1.05;function v(M,w,$){c(u.set(a.from.x,a.from.y,a.from.z).multiplyScalar(1-ot(0,1,$))),o.copy(l),a.jawTo=.1,a.lidTo=$>.15?0:1,a.headRate=5,t.uDawn.value===0&&(t.uHit.value.set(...U(s(u))),i.hush(1.6,1.5)),t.uDawn.value=Math.max(1e-4,ot(.1,1.1,$)),n.uCore.value=1-ot(.1,.9,$)}function d(M,w,$){c(u.set(a.from.x,a.from.y,a.from.z).multiplyScalar(1-ot(0,1.1,$))),o.copy(l),a.jawTo=.02,a.lidTo=1,a.headRate=4,t.uNight.value=1,t.uDim.value=ot(.3,1.3,$),n.uCore.value=1-.5*ot(.3,1.3,$)}function f({power:M},w,$,_){let b=ot(0,.7,$)*(1-ot(1.75,w.to,$));c(u.copy(h).multiplyScalar(b).addScaledVector(a.from,1-ot(0,.7,$))),o.copy(l).lerp(p,b),a.jawTo=.02,a.headRate=8,a.lidTo=$<g?-.2*b:ot(g,g+.16,$),$<1.9&&t.uHit.value.set(...U(s(u)));let E=ot(.05,.75,$);$<g?(t.uDawn.value===0&&i.hush(1,.8),t.uDawn.value=Math.max(1e-4,E),n.uCore.value=1-E):(t.uDawn.value>0&&(y(),i.play("night",.08,1.1,.6)),t.uNight.value=ot(g+.1,g+.85,$),n.uCore.value=.5*t.uNight.value,t.uDim.value=ot(g+.6,w.to,$));let x=ot(g,g+.12,$)*(1-ot(w.to-.4,w.to-.1,$));e.forEach((T,L)=>{let N=M.name[L];if(!N)return T.forget();T.set(N+"@150",.99),T.anchor=[.875,.845-L*.074],T.m.position.z=11.6,T.uGold.value=.92*t.uNight.value,T.uA.value=x}),x>0&&r.caption(M.quote,_,.62,[.5,.3],t.uNight.value)}function y(){t.uDawn.value=t.uNight.value=n.uCore.value=0}function m(M){t.uDim.value=Tt(t.uDim.value,1,1-Math.exp(-M*4)),n.uCore.value=Tt(n.uCore.value,.5,1-Math.exp(-M*4)),t.uNight.value=1}return{brighten:v,darken:d,shut:f,dawnEnd:y,night:m}}Se();function wd(n,t,e){let{u:i,shared:U,land:s,fx:a,big:r,spine:c,N:o,motion:l,man:u,kick:h,audio:p,weapon:g,water:v,sc:d}=n,{off:f,aimTo:y}=l,m=Rt(),M=new Set(["stroke","strike"]);function w(k){k.last=-1,k.beats=k.timeline.filter(D=>M.has(D.do)).map(D=>D.t),k.from={...f},k.dark=0,e.reset(),a.slow=!0,a.uT.value=-1,i.uFlash.value=0;for(let D of a.cuts)D.uC.value=-1;r.forEach((D,Z)=>{D.uA.value=0,k.name[Z]&&(D.set(k.name[Z]+"@150",.99),D.uGold.value=.92,D.m.position.z=11.6,D.anchor=[.875,.845-Z*.074])}),p.hush(.1,.15),p.play("swim",0,1.2,.7),p.play("lunge",Math.max(0,k.wind-.24),1.1,.62)}function $(k,{name:D,face:Z}){Z&&s.face(Z),s.act(D)}function _(k,D,Z){let{peak:V,wind:Q}=k,Ut=Z-k.last,ut=ot(0,Q,Z),Y=ot(D.to-.62,D.to-.12,Z);k.stop&&Z>=k.stop.t-.004&&(t.freeze=k.stop.hold,p.play("lunge",k.stop.hold,1.1,.5),k.stop=null),k.quake&&Z>=k.quake.t&&(h.set(0,-k.quake.k,0),p.play("miss",0,.7,.7),k.quake=null),i.uNight.value=U.uCore.value=1;let et=k.last<0?0:k.dark*(1-.62*ot(.02,.05,Ut))*(1-ot(.08,.26,Ut));i.uDim.value=Math.max(.47*ut*(1-ot(k.beats[0],k.beats[0]+.14,Z)),et,k.still||0),f.x=Tt(k.from.x,D.head,ut),f.y=Tt(k.from.y,-1.34,ut),f.z=Tt(k.from.z,.16,ut),y.set(7,1,18),l.jawTo=.3,l.headRate=11,l.lidTo=1-ot(V,V+.06,Z),u.dodge.to=0,b(k,Z,Y),a.uSpray.value.w=k.wet&&Ut<.9?Ut:-1,a.foam.visible=a.uSpray.value.w>=0,a.age.value=k.force&&Ut<.62?Ut:-1,a.debris.visible=a.age.value>=0}function b(k,D,Z){if(a.wound.visible=!!k.gash,!k.gash)return;let V=D-k.gash.t,Q=k.fell?ot(k.fell,k.fell+.16,D):0;a.uSplash.value=1-Math.exp(-V*34),a.uOpen.value=Math.min(1,V/.045+.02)*(1-.35*ot(.1,.5,V))*(1-Math.max(Z,Q)),a.wound.position.copy(c.p[k.gash.k]),a.wound.position.z+=1.5}function E(k,D,Z,V,Q){return U.uHurtS.value=D,l.flinch(Q,{side:Z,force:V,at:D})}function x(k,{t:D,x:Z,y:V,angle:Q,size:Ut,thin:ut,run:Y}){k.last=D,k.angle=Q,k.dark=1,a.cut(m.set(Z,V,11),Q,!0,Ut,null,2,ut,Y),U.uBlade.value.set(...d(m),Q),p.play(g.sound,0,.8,1.25)}function T(k,D){var dt;let{x:Z,y:V,angle:Q,size:Ut,thin:ut,hold:Y,at:et=.43,hurt:at="reel"}=D;k.last=D.t,k.dark=1;let B=Z===0?k.sd:Z<0?1:-1,tt=k.force=D.force*k.k;Ut&&a.cut(m.set(Z,V,11),Q,!0,Ut,null,2,ut);let G=Math.round(et*(o-1));a.origin.value.copy(c.p[G]),a.origin.value.z+=2.5,a.power.value=tt,a.age.value=0,a.debris.visible=!0,k.wet=!!D.wet,k.wet?(a.uSpray.value.copy(a.origin.value).setW(0),a.uSwash.value=D.wet):k.gash={k:G,t:D.t},a.wound.rotation.z=((dt=Q!=null?Q:k.angle)!=null?dt:.9)+.12,a.wound.scale.setScalar(2.3*tt),i.uHit.value.set(...d(a.origin.value)),U.uHurt.value=1.4,k.stop={t:D.t+E(k,et,B,tt,at),hold:Y},h.set(B*.26,.34,0).multiplyScalar(tt),p.play(g.sound,0,1.1,.86/D.force),p.play(g.chime,.05,D.force,.85),D.t===k.peak&&p.play("night",.02,1.1,.6)}function L(k,{t:D,name:Z,quake:V}){let Q=l.flinch(Z,{side:k.sd,force:k.k,at:.43});V&&(k.fell=D),V&&(k.quake={t:D+Q,k:V})}function N(k,D,Z){k.still||p.hush(0,.12),k.still=Z>=D.to?0:.001+.94*ot(D.from,D.from+.1,Z)}function R(k,D,Z){let V=Z-k.peak+.02,Q=V>0?.82*(1-Math.exp(-V*15))+.18*ot(.05,.9,V):0,Ut=ot(0,k.wind*.8,Z);U.uBanks.value.set(Ut,Q,ot(.5,1.15,V),0),a.sea.visible=Ut>0&&Z<D.to}function A(k,D,Z){i.uRift.value=.001+.86*ot(D.from,D.to,Z)}function q(k,D,Z){r.forEach((V,Q)=>{k.name[Q]&&(V.uA.value=ot(.01+Q*.042,.085+Q*.042,Z)*(1-ot(D.to-.23,D.to-.03,Z)))})}function O(k){var Z;let D=(Z={\u7D76:1,\u96AA:.5}[k.tier])!=null?Z:.2;e.pin(k.tier+"@58",.72,[.875,.545],{seal:D,stay:1.15}),p.play("cue",0,.5,.8)}function C(){r.forEach(k=>k.uA.value=0),(s.facing<0||s.film.now.size!==1)&&(s.face(1),s.act("ready")),v.ebb(),a.slow=!1,a.age.value=-1,a.debris.visible=!1,i.uRift.value>0&&(i.uNight.value=0),U.uBanks.value.set(0,0,0,0),a.sea.visible=a.wound.visible=a.foam.visible=!1,a.uOpen.value=0,a.uSpray.value.w=-1,i.uRift.value=0}let{rise:H}=v;return{start:w,act:$,charge:_,stroke:x,strike:T,hurt:L,hush:N,clouds:R,waves:H,rift:A,inscription:q,return:O,close:C}}Se();Qt();var $d=7,_d=12,Lr=[];for(let n=0;n<=$d;n++)for(let t=0;t<_d;t++){let e=n/$d*Math.PI,i=t/_d*Math.PI*2;Lr.push([Math.sin(e)*Math.cos(i),Math.cos(e),Math.sin(e)*Math.sin(i)])}function Sd(n){let t=[];return n.traverse(e=>{if(!e.isMesh)return;let{array:i,count:U}=e.geometry.attributes.position,s=Lr.map(()=>[-1/0,0]);for(let r=0;r<U;r++){let c=i[r*3],o=i[r*3+1],l=i[r*3+2];for(let u=0;u<Lr.length;u++){let[h,p,g]=Lr[u],v=c*h+o*p+l*g;v>s[u][0]&&(s[u]=[v,r])}}let a=[...new Set(s.map(r=>r[1]))];t.push([e,a.map(r=>new z().fromArray(i,r*3))])}),t}Se();var Or=Sn.h/Sn.w,Y4=13.08,Xo=.079,Q4=.105,W4=.915-Or,X4=.2,Rd={won:{rim:.025,foot:.037,open:1},lost:{rim:.1,foot:.1,open:1.16}};function Td({cam:n,head:t,land:e,spine:i,N:U,shared:s}){let a,r,c=Rt(),o=null,l=0;function u(y,m,M){m.updateWorldMatrix(!0,!1);for(let w of M){c.copy(w).applyMatrix4(m.matrixWorld).project(n);let $=c.x*.5*n.aspect,_=c.y*.5+.5;y.left=Math.min(y.left,$),y.right=Math.max(y.right,$),y.low=Math.min(y.low,_),y.top=Math.max(y.top,_)}return y}let h=()=>({left:9,right:-9,low:9,top:-9});function p(y){let{pos:m,count:M}=e.figure,w=Array.from({length:M()[0]},($,_)=>Rt().fromArray(m,_*3));return u(y,e.man,w)}function g(y){let m=i.P.slice(U>>1).flatMap(({x:M,y:w,z:$,w:_})=>[Rt(M-_,w,$),Rt(M+_,w,$)]);return u({...y,low:9,top:-9},e.g.parent,m)}function v(){o&&(o=null,n.clearViewOffset(),e.fit(s.uAsp.value))}function d(y,m,M){if(v(),n.updateMatrixWorld(),y.crop!==void 0){M(y.lift,y.near,y.haze);let{crop:N,open:R}=y;return o={left:0,right:0,low:N-(R-1)*Or*.7,top:0,open:R,sky:N},f()}let{rim:w,foot:$,open:_}=m?Rd.lost:Rd.won,b=h();r!==t.spec&&(a=Sd(t.g)),r=t.spec;for(let[N,R]of a)u(b,N,R);let E=b.top+w,x=y.stay?Xo-$:Math.min(X4+Xo-$,Math.max(Q4,E-Or*_));M(y.stay?0:(x+$-Xo)*Y4,y.near);let{left:T,right:L}=y.near?g(p(b)):p(b);return o={left:T-w*.5,right:L+w*.5,low:x,top:E,open:_,sky:Math.max(x,W4)},f()}function f(){l=s.uAsp.value;let{left:y,right:m,low:M,top:w,open:$,sky:_}=o,b=Math.max($,(m-y)/l,(w-M)/Or),E=Math.max(m/l-b/2,Math.min(y/l+b/2,0));return n.setViewOffset(l,1,(.5+E-b/2)*l,1-M+(_-1)*b,b*l,b),e.fit(l*b,l*E),_}return{set:d,clear:v,settle:f,stale:()=>!!o&&l!==s.uAsp.value}}function bd(n,t){let{u:e,fx:i,head:U,big:s,audio:a,weapon:r,tip:c,pop:o,card:l,shared:u,sc:h}=n,{put:p,take:g,raise:v}=t,d=Td(n),f=[0,0,1,1],y=x=>(x=Math.min(1,Math.max(0,x)),x<.5?4*x*x*x:1-(2-2*x)**3/2),m=!1,M,w;function $(){if(m=!1,l.step>=0){i.age.value=-1,i.debris.visible=!1,n.water.ebb(),u.uBanks.value.set(0,0,0,0),i.sea.visible=i.wound.visible=i.foam.visible=!1,i.uOpen.value=0,i.uSpray.value.w=-1,e.uRift.value=0,i.uT.value=-1;for(let x of i.cuts)x.uC.value=-1}l.hide(),v(0),n.veil.renderOrder=qn.veil,d.clear();for(let x of["uCard","uTint","uFade"])e[x].value=0;e.uFill.value=1,e.uRank.value=-2}function _({r:x,snap:T,items:L,fail:N,fresh:R,ahead:A}){m=!0;let q=T||g();p(q);let O=!!q.lift;n.veil.renderOrder=O?qn.haze:qn.veil,n.veil.scale.set(O?.68:1,O?.83:1,1),w=d.set(q,!x.won,v),s.forEach(C=>C.uA.value=0),i.pu.uA.value=i.uA.value=i.uSp.value=c.uA.value=o.uA.value=e.uFlash.value=e.uDim.value=e.uDawn.value=0,i.bar.hide(),x.won||e.uHit.value.set(...h(U.g.position)),e.uRank.value=M=x.rank,e.uNight.value=x.rank===3?1:0,u.uNightK.value=x.rank===3?1:0,u.uCore.value=x.rank===3?1:0,l.show(x,L,N,{fresh:R,ahead:A}),a.play("dawn",0,x.rank>0?1:.5)}function b(x,T){let{r:L,total:N}=x,R=.55;if(T<R){e.uFill.value=1.25*(1-y(T/R));return}m||_(x),d.stale()&&(w=d.settle());let A=y((T-R)/1.15);e.uCard.value=A,l.pic().forEach((V,Q)=>e.uRect.value.setComponent(Q,Tt(f[Q],V,A)));let q=Sn.h/Sn.w;e.uCrop.value.set(w,Tt(1,q,A));let O=L.won?1.35:.78+.16*(1-L.next[1]/N);e.uFill.value=O*ot(R,R+1.7,T),e.uTint.value=L.rank===3||L.rank<1?1:Math.max(1e-4,ot(R+.7,R+2.1,T)),l.uA.value=ot(R+.8,R+1.3,T);let C=R+1.35,H=l.n,k=T<C?0:Math.min(H,1+Math.floor((T-C)/.07)),D=C+H*.07+.35,Z=T>D+.95?15:T>D+.4?14:T>D?13:1;if(Z>l.step||k>l.k){if(Z<13&&k){let V=l.list[k-1];a.play(V.ult?r.sound:"cue",0,V.ult?.5:.35,V.t==="\u7D76"?1.7:V.t==="\u96AA"?1.35:1)}else Z===13&&(a.play(r.sound,0,.9,.6),a.play(r.chime,.05,L.rank>=2?1.3:.5));if(l.to(Z,k),Z===15)return!0}}function E(x){e.uRank.value=x?2:M,x&&e.uRect.value.set(9,9,1,1)}return{show:b,hide:$,aside:E,asks:l.asks,get staged(){return m}}}function Id(n){let{fx:t,u:e,shared:i,land:U,motion:s,cam:a}=n,r=dd(a),c=pd(n),o={...n,man:c,kick:r.kick},l=hd(o),u=md(o),h=vd(o,l,u),p=Ed(o,u),g=wd(o,l,u),v=fd(o),d=bd(o,v),f={at:o.album.at,show(E){o.album.open||d.aside(!0),o.album.show(E)},hide(){o.album.open&&(o.album.hide(),d.aside(!1))}},y=0;function m(){l.stop(),g.close(),u.reset(),d.hide(),i.uBurst.value.set(0,0,0),i.uCrack.value.set(0,0,0),t.pu.uK.value=0,i.uScar.value.fill(-1);for(let E of["uRegrow","uCore","uHurt"])i[E].value=0;for(let E of["uNight","uDawn","uMiss","uDim","uFlash"])e[E].value=0;c.reset(),o.land.rest(),s.rest()}function M(E,{phase:x,active:T,breaking:L,h:N,crack:R,remaining:A}){let{armor:q,need:O}=x,C=i.uCrack.value;T?C[q]=Tt(C[q],R,1-Math.exp(-E*9)):L&&N>.1&&(C[q]=0);let{pu:H}=t;H.uNn.value=O,H.uK.value=T?Tt(H.uK.value,R*O,1-Math.exp(-E*8)):L?O:0,H.uA.value=Tt(H.uA.value,T?1:0,1-Math.exp(-E*(T?7:14)));let k=o.big[0];if(T){k.anchor=null,k.set(A+"@50",.44);let D=i.uHud.value.w;k.m.position.set(-.455*12.67*a.aspect+.69,6.61+(D-.944)*12.67,11.6),k.uGold.value=+(!!x.night||t.uSp.value>0),k.uA.value=H.uA.value}else k.text.endsWith("@50")&&(k.uA.value=L?0:H.uA.value)}function w(E,x){let T=E;l.freeze>0&&(l.freeze-=E,T=E*.06),d.staged?T=E:(t.tick(t.slow?T:E),U.tick(T),t.uShow.value=Math.min(1,t.uShow.value+E*(t.uShow.value<.25?6:30)));let L=i.uBurst.value;for(let N of"xyz")L[N]>0&&(L[N]+=T);return l.advance(T),s.spring(T),c.spring(T),e.uFlash.value*=Math.exp(-T*9),u.start(T,x.night),i.uStorm.value=.5,M(T,x),T}function $(E,x,T){let{frozen:L,card:N,night:R,tilt:A,rate:q,follow:O}=T;if(R&&A&&p.night(x),u.end(x,N),t.uT.value>=0&&!N&&(t.uT.value+=x,t.uT.value>2&&(t.uT.value=-1)),d.staged){L&&(i.uTime.value+=E*.3);return}x*=q,y+=x,i.uTime.value=y,T.time=y,T.delay=T.reacting?.42*ot(.3,1,T.h)+.05:.42,r.update(y,E),s.update(x,E,T),c.update(x,E,y),l.follow(O)}function _(){o.draw(d.staged?i.uTime.value:y,d.staged)}function b({top:E,bottom:x,left:T,right:L,cramped:N}){e.uLift.value=N?Math.max(0,x-.11):0;let R=Math.min(.944,.965-E),[A,q,O]=R===.944?[.124,0,1]:[.006,.04,.62];i.uHud.value.set(A,R-q-e.uLift.value,O,R),o.card.fit({top:E,bottom:x,left:T,right:L,cramped:N}),o.album.fit({top:E,bottom:x,left:T,right:L})}return{reset:m,fit:b,lift:()=>e.uLift.value,start:w,end:$,draw:_,man:c,hit:l,text:u,guard:h,sky:p,special:g,card:d,album:f,attack:gd(o,l,u),chain:xd(o,l,u),audio:o.audio,remember:s.remember,take:v.take,play:ld({hit:l,guard:h,light:p,special:g}),ready:()=>o.card.step>=15,turn:E=>o.dress(E,!0),regroup(){t.pu.uK.value=0}}}var jo={};Re(jo,{edge:()=>eM,enter:()=>tM});var j4=n=>[n.clientX/innerWidth,1-n.clientY/innerHeight];function Fd(n,t){let e=i=>{i.preventDefault(),t(...j4(i))};return n.addEventListener("pointerdown",e),()=>n.removeEventListener("pointerdown",e)}function tM({canvas:n,game:t,stage:e}){return t.begin(!0),Fd(n,(i,U)=>t.tap(i,U-e.lift()))}var eM=n=>({...n,bottom:Math.max(.2,n.bottom),right:Math.max(.17,n.right),cramped:!0});function Ad(n,t,e){let{fx:i,shared:U,paint:s,spine:a,head:r,card:c,album:o,sc:l,land:u}=n;window.__={...t,fx:i,shared:U,paint:s,spine:a,head:r,card:c,album:o,land:u,man:e.man,signs:[n.tip,n.pop,...n.big],sc:l,get FEED(){return t.feed()},who:()=>n.caption.beast.name,draw:e.draw,fit:e.fit}}var nM=dy.deferFeedReady(),qr=new URLSearchParams(location.search),kd=document.querySelector("canvas"),iM={feed:async()=>jo,detail:()=>import("./scenes/detail.js")},ec,tc,Jn,ys,Ms,nc=!1;async function Ld(){!Jn||ec===tc||(tc=ec,ys==null||ys(),ys=null,Ms=await iM[tc](),Jn.stage.fit(Ms.edge(ic)),ys=Ms.enter(Jn))}var ic;dy.watchSafeArea(n=>{var s;let{left:t,top:e,right:i,bottom:U}=(s=n==null?void 0:n.safeArea)!=null?s:{left:innerWidth*.08,top:innerHeight*.126,right:innerWidth*.8,bottom:innerHeight*.75};ic={left:t/innerWidth,top:e/innerHeight,right:1-i/innerWidth,bottom:1-U/innerHeight},Ms&&Jn.stage.fit(Ms.edge(ic))});dy.onLifecycleChange(n=>{var t;nc=!n.visible,Jn==null||Jn.stage.audio.sleep(nc),ec=(t=n.scene)!=null?t:"feed",Ld()});async function UM(){let n=kc(),t=Hc(n),e=await qU(Gn.beasts[0]),i=await od(kd,qr,e.beast.body,{weapon:Yi,acts:ci.acts},{ranks:Qn.map(u=>u.name),han:Wn,words:bs}),U=qr.has("beast")?[qr.get("beast")]:Gn.beasts,s=CU(n,U);await i.dress(s===e.id?e:await qU(s));let{motions:a,hurts:r}=i.motion;Bi(xc(ci,{motions:a,hurts:r,sounds:i.audio.names,figure:i.land.names,cues:Yo}));let c=Id(i),o=Ou(c,{progress:n,save:t,line:U,shelf:await Gc()});Ad(i,o,c),Jn={canvas:kd,game:o,stage:c},addEventListener("pointerup",c.audio.unlock),await Ld(),i.warmup(c.draw),nM();let l=i.rest();qr.has("still")?(await l,c.draw(),window.__ready=!0):requestAnimationFrame(Od)}var Nd=0;function Od(n){requestAnimationFrame(Od);let t=Math.min(.04,(n-Nd)/1e3||.016);Nd=n,!nc&&(Jn.game.step(t),Jn.stage.draw(),window.__ready=!0)}UM();
