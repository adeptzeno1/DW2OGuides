
const L=i=>String.fromCharCode(65+i);
const P=(p,s)=>s.split(',').map((x,i)=>{const a=x.split(' ');return{n:a[0],g:a[1],c:p+L(i)}});
const RK=[...P('A',"Agumon,Biyomon,ClearAgumon,Gomamon,Penguinmon,SnowAgumon,Tapirmon,Tentomon,ToyAgumon,Veemon"),
...P('D',"Candlemon,Crabmon,Elecmon,Floramon,Gabumon,Gotsumon,Palmon,Patamon"),
...P('I',"Betamon,DemiDevimon,Dokunemon,Gazimon,Gizamon,Goburimon,Hagurumon,Kunemon,Mushroomon,Otamamon,SnowGoburimon,Syakomon,Tsukaimon")];
const CH=[...P('A',"Airdramon B,Angemon C,Apemon E,Birdramon B,Dolphmon D,Flamedramon B,Frigimon E,Garurumon E,Gatomon C,Greymon A,Gururumon E,Ikkakumon D,Kabuterimon F,Leomon C,Mojyamon E,Piddomon C,Saberdramon B,ShimaUnimon E,Tortomon D,Unimon E,Veedramon B"),
...P('D',"Akatorimon H,Centarumon K,Clockmon M,Coelamon J,Drimogemon K,Flarerizamon G,Icemon K,J-Mojyamon K,Kiwimon H,Kokatorimon H,Meramon M,Monochromon G,MoriShellmon J,MudFrigimon K,Ninjamon I,N-Drimogemon K,SandYanmamon L,Seadramon J,Shellmon J,Starmon I,Tankmon M,Togemon N,Tyrannomon G,Wizardmon I,Yanmamon L,Kyubimon K"),
...P('I',"Bakemon P,Cyclonemon O,Darkrizamon O,D-Tyrannomon O,Deltamon O,Devidramon O,Devimon P,Flymon S,Gekomon Q,Gesomon Q,Guardromon T,Hyogamon R,IceDevimon P,Kuwagamon S,Nanimon P,Numemon T,Octomon Q,Ogremon R,P-Sukamon T,Raremon T,RedVegiemon U,Soulmon P,Sukamon T,Tuskmon O,Vegiemon U,Woodmon U,BlackGatomon P")];
const UL=[...P('A',"AeroVeedramon A,Andromon B,Angewomon B,Garudamon A,Giromon B,MagnaAngemon B,Mammothmon C,M-Tyrannomon D,M-Kabuterimon E,MetalGreymon D,Monzaemon C,Panjyamon B,Raidramon A,WereGarurumon C,Whamon F,Zudomon F"),
...P('D',"Blossomon G,BlueMeramon H,Deramon I,Digitamamon J,Lillymon G,Mamemon J,MegaSeadramon K,MetalMamemon J,Meteormon L,Piximon I,Pumpkinmon G,Scorpiomon K,SkullMeramon H,Tinmon H,Triceramon M,Vermillimon M,Taomon J"),
...P('I',"Cherrymon N,Datamon O,Dragmon P,Etemon Q,Extyrannomon R,Garbagemon O,Gigadramon R,MarineDevimon P,Megadramon R,MetalTyrannomon U,Myotismon S,Okuwamon T,Phantomon S,ShogunGekomon P,SkullGreymon R,Tekkamon S,Vademon O,WaruMonzaemon Q,WaruSeadramon P,LadyDevimon S")];
const ME=P('',"H-Kabuterimon A,I-dramon B,Jijimon C,Magnadramon D,MarineAngemon E,Omnimon F,Phoenixmon B,Seraphimon D,S-Mammothmon C,WarGreymon F,Baihumon G,Boltmon H,Gryphonmon I,M-Garurumon G,M-Seadramon J,Preciomon J,P-Mamemon K,Rosemon L,SaberLeomon K,Diaboromon M,GranKuwagamon M,Machinedramon N,MetalEtemon O,Pierrotmon P,VenomMyotismon P,Pukumon Q,Puppetmon R,Beelzemon P,BeelStarmon P,Sakuyamon K");
// Renamon line (DW2 Online 2026-11-26): Kyubimon, Taomon and Sakuyamon use the same DNA group as other Data Digimon (checked against the game's DNA table).
// Sakuyamon MM has its own DNA group (S, the 19th Mega group, Data type), added as the last row and column of MM.
ME.push({n:'Sakuyamon MM',g:'S',c:'S'});
// Gundramon (DW2 Online 2026-12, released): Machinedramon's DNA group (N, Virus), checked against the game. Gigadramon digivolves into it at any DP.
ME.push({n:'Gundramon',g:'N',c:'N'});
// Megidramon (DW2 Online 2026-12-05): Mega, Virus, Dark; DNA group 6 like Machinedramon. Megadramon digivolves into it at DP 10+.
ME.push({n:'Megidramon',g:'N',c:'N'});
// RustTyrannomon (DW2 Online 2026-12-11): Mega, Virus, Machine. Its DNA results come from OWNDNA (its own group 0, game code
// 2026-12-14); the letter N here is only used for its stage and type, never for its DNA results.
// MetalTyrannomon digivolves into it at any DP. The game spells it RustTyranomon in one place; both names work.
ME.push({n:'RustTyrannomon',g:'N',c:'N'});
// Ebemon (DW2 Online 2.1.2, 2026-12-19, released): Mega, Virus, Machine, made from MetalEtemon's record but moved to his own DNA
// group 0 like RustTyrannomon (datamine 2026-12-19), so his DNA results also come from OWNDNA. Vademon digivolves into him at any DP.
ME.push({n:'Ebemon',g:'N',c:'N'});
// Lilithmon (DW2 Online 2.2.6; datamine 2026-12-29, client 2.3.0): Mega, Virus, Darkness, DNA group 4 like Beelzemon. In DNA she counts as
// part of the BlackGatomon line. LadyDevimon digivolves into her at DP 20+.
ME.push({n:'Lilithmon',g:'P',c:'P'});
// Mastemon (DW2 Online 2.4.0; datamine 2027-01-02): Mega, Vaccine, Light, DNA group 4 like Seraphimon. Made by Jogress (JOG below), never by
// digivolving or DNA, and she can't be caught. Two Mastemon make Angewomon (same-line rule).
ME.push({n:'Mastemon',g:'D',c:'JMA'});
// Timed releases: a Digimon line that an in-game event opens. Before its time the line isn't on the page at all
// (lists, level-ups, moves, DNA rules); after it, it's like any other line. Checked when the page loads.
// Guilmon line: Guilmon Hunt event, 2026-12-17 5:00 AM PST (owner) = 13:00 UTC.
// Terriermon line: Terriermon Hunt event. 2027-01-08 15:00 UTC (client 2.3.0; the 2.1.1 patch notes said 7 January).
const RELT={guilmon:Date.UTC(2026,11,17,13,0,0),terriermon:Date.UTC(2027,0,8,15,0,0)};
const REL=k=>Date.now()>=RELT[k];
// Guilmon line (DW2 Online 2026-12-11 files): all Virus, DNA group 6. Growlmon uses D-Tyrannomon's DNA group (O),
// WarGrowlmon MetalTyrannomon's (U), Gallantmon Machinedramon's (N): every pair checked against the game.
// Gallantmon CM (2.0.3; WarGrowlmon DP 30+): DNAs exactly like Gallantmon (all 176 partners, dna_rules_2026-12-14) and is in the Guilmon line.
if(REL('guilmon')){CH.push({n:'Growlmon',g:'O',c:'IGR'});UL.push({n:'WarGrowlmon',g:'U',c:'IWG'});ME.push({n:'Gallantmon',g:'N',c:'IGA'});ME.push({n:'Gallantmon CM',g:'N',c:'IGC'})}
// Terriermon line (datamine 2026-12-29, client 2.3.0): all Vaccine. Gargomon uses Leomon's DNA group (C),
// Rapidmon Andromon's (B), MegaGargomon WarGreymon's (F).
if(REL('terriermon')){CH.push({n:'Gargomon',g:'C',c:'AGR'});UL.push({n:'Rapidmon',g:'B',c:'ARP'});ME.push({n:'MegaGargomon',g:'F',c:'AMG'})}
// Fusion Digimon (the Digivolver's Fuse; datamine fusion_2026-12-12): a Lv 31+ Digimon + items becomes another Mega and keeps
// its Level, Max level, DP, Quality and moves. For DNA the game uses the base Digimon (type, DNA group, line), so each one copies
// its base's DNA group here. They level up with the base's growth grades one step better (GROWRAW). DNA never makes them and
// they can't be caught, so the DNA Chain only uses ones you own.
// Chaos ones (c:1) carry the Chaos mark: +10 Quality (shown and in growth, up to 110), passed on to every DNA child.
const FUS={'C-WarGreymon':{f:'WarGreymon',g:'F',i:'5 Chaos Shards',c:1},'C-Pierrotmon':{f:'Pierrotmon',g:'P',i:'5 Chaos Shards',c:1},
 'C-Seadramon':{f:'M-Seadramon',g:'J',i:'5 Chaos Shards',c:1},'Chaosdramon':{f:'Machinedramon',g:'N',i:'2 Chaos Cannon Muzzles',c:1},
 'Omnimon Zwart':{f:'Omnimon',g:'F',i:'1 Zwart Blade (+10 Attack and Defense)'},'Armageddemon':{f:'Diaboromon',g:'M',i:'1 Armageddon Shard (+20 Attack and Defense)'}};
// 2.1.0: C-Gallantmon, the Chaos fusion of Gallantmon (DNA as Gallantmon, group N; datamine update_2026-12-17)
if(REL('guilmon'))FUS['C-Gallantmon']={f:'Gallantmon',g:'N',i:'5 Chaos Shards',c:1};
// a Digimon whose line already has Chaos DNA needs fewer (fusion data: line_count)
Object.keys(FUS).forEach(n=>{if(FUS[n].c)FUS[n].i+=n==='Chaosdramon'?' (1 if it already has Chaos DNA)':' (2 if it already has Chaos DNA)'});
Object.keys(FUS).forEach((n,i)=>ME.push({n,g:FUS[n].g,c:'FU'+i}));
const FUSK=new Set(Object.keys(FUS).map(n=>n.toLowerCase())),
 // Digimon the chain never asks you to catch: fusion Digimon (patch 2.0.3: Gallantmon CM is a rare wild Mega, so he can be caught)
 NOWILD=new Set([...FUSK,'mastemon']),CHAOSK=new Set(Object.keys(FUS).filter(n=>FUS[n].c).map(n=>n.toLowerCase()));
// Chaos: a Chaos form by name, or any Quality above 100 (only the Chaos +10 goes past 100). The stored part is what tiers and DNA use.
window.isChaos=(n,q)=>(q!=null&&+q>100)||CHAOSK.has(String(n||'').toLowerCase().replace(/^c-metalseadramon$/,'c-seadramon'));
// Jogress (2.4.0): two fixed Digimon, both Lv 31+, become one Mega in the DNA tab, used instead of their normal DNA
// (datamine 2027-01-02, the game's own code). JOG: child -> parents, type, and the level both need.
const JOG={Mastemon:{a:'Angewomon',b:'LadyDevimon',t:0,lv:31}};
const JOGK=new Set(Object.keys(JOG).map(n=>n.toLowerCase())),jogOf=(x,y)=>{const k=n=>String(n||'').toLowerCase(),p=k(x),q=k(y);return Object.keys(JOG).find(n=>{const A=k(JOG[n].a),B=k(JOG[n].b);return p===A&&q===B||p===B&&q===A})||null},
 jogsWith=n=>{const k=String(n||'').toLowerCase();return Object.keys(JOG).filter(j=>[JOG[j].a,JOG[j].b].some(x=>x.toLowerCase()===k)).map(j=>({n:j,o:JOG[j].a.toLowerCase()===k?JOG[j].b:JOG[j].a,lv:JOG[j].lv}))};
const jogLine=j=>`<div class="dpsw"><span class="dpb">Lv ${JOG[j].lv}+</span> If both are Lv ${JOG[j].lv} or higher you get <span class="dg t${JOG[j].t}" data-dg="${j}"><b>${j}</b></span> instead <small>(Mega, Jogress).</small></div>`;
// moves that DNA never passes on
const NOPASS=new Set(['Crimson Overdrive','Burst Shot','Chaos Degradation','X-Aura']),JOGMV=new Set(['Chaos Degradation','X-Aura']);
// Work-in-progress Digimon: shown with a note that their data isn't confirmed yet
const WIP=new Set([]);
// Rookies that are never a DNA result (so they aren't in RK), but are real Digimon: they still get a stage, a tree and a Digipedia page
const XRK=[{n:'Renamon'}];if(REL('guilmon'))XRK.push({n:'Guilmon'});if(REL('terriermon'))XRK.push({n:'Terriermon'});
const MAP=a=>Object.fromEntries(a.map(d=>[d.c,d.n]));
const MUT={MA:'Vademon',MB:'SandYanmamon',MC:'Yanmamon'};
const CC="AAAJAIAAAFAHDCDDDHDCDEDDDCDBAAAIAAAFAHAAAE AJABABABABAHDDDDDDDDDDDDDDDGAJABABABAHABAH AIABACADAIAHDHDDDHDBDHDDDFDGAIACADAIAHAFAH AAABADADAGADDCDDDBDBDFDBDBDBAAADADAGADAEAE AFABAIAGAGAHDEDDDHDFDEDDDFDEAFAIAGAGAHAFAG AHAHAHADAHAHDDDDDDDBDDDDDADDAHAHADAHAHAHAH DCDDDHDCDEDDDCDDDHDCDEDDDCDBIAIMIEIFIHIEIJ DDDDDDDDDDDDDDDDDDDDDDDDDDDGICICICICIHICII DHDDDHDBDHDDDHDDDHDBDHDDDFDGIMIBIJIDIHIKII DCDDDBDBDFDBDCDDDBDBDFDBDBDBIEIJILIKILILIJ DEDDDHDFDEDDDEDDDHDFDEDDDFDEIFIDIKIFIHIKIF DDDDDDDBDDDDDDDDDDDBDDDDDADDIHIHILIHIHIGIH DCDDDFDBDFDADCDDDFDBDFDADADAIEIKILIKIGIGIG DBDGDGDBDEDDDBDGDGDBDEDDDADGIJIIIJIFIHIGII AAAJAIAAAFAHIAICIMIEIFIHIEIJIAIMIEIFIHIEIJ AIABACADAIAHIMICIBIJIDIHIKIIIMIBIJIDIHIKII AAABADADAGADIEICIJILIKILILIJIEIJILIKILILIJ AFABAIAGAGAHIFICIDIKIFIHIKIFIFIDIKIFIHIKIF AHAHAHADAHAHIHIHIHILIHIHIGIHIHIHILIHIHIGIH AAABAFAEAFAHIEICIKILIKIGIGIGIEIKILIKIGIGIG AEAHAHAEAGAHIJIIIIIJIFIHIGIIIJIIIJIFIHIGII".split(' ');
const UU="ADAUAQAUAMAADVDIDJDIDADJDAAMAAAAAQAUAUAMAU AUABANAIAMALDVDBDIDTDRDODXAMAGALANAIABAMAI AQANAHARAMAODHDNDJDODPDGDEATACAOAHARANAMAR AUAIARAJAMAJDMDLDADXDFDEDWMAAJAJARAJAIAMAJ AMAMAMAMAMAEDYDUDYDQDSDQDQAMAMAEAMAMAMAMAM AAALAOAJAEALDMDSDADRDRDPDFMAAEALAOAJALAEAJ DVDVDHDMDYDMDVDCDVDVDMDHDMIZITIJIRIJIUINIJ DIDBDNDLDUDSDCDKDIDBDSDNDLITIKIQILIBILISIB DJDIDJDADYDADVDIDJDIDADJDAIYIHIHIHIHIHINIH DIDTDODXDQDRDVDBDIDTDRDODXIUILIIIAIMIGINIM DADRDPDFDSDRDMDSDADRDRDPDFIJIQIQILICIIIIIC DJDODGDEDQDPDHDNDJDODPDGDEIRILILIRIRIAINIR DADXDEDWDQDFDMDLDADXDFDEDWIJIBICIRIDIMINID AMAMATMAAMMAIZITIYIUIJIRIJIZITIJIRIJIUINIJ AAAGACAJAMAEITIKIHILIQILIBITIKIQILIBILISIB AAALAOAJAEALIJIQIHIIIQILICIJIQIQILICIIIIIC AQANAHARAMAOIRILIHIAILIRIRIRILILIRIRIAINIR AUAIARAJAMAJIJIBIHIMICIRIDIJIBICIRIDIMINID AUABANAIAMALIUILIHIGIIIAIMIUILIIIAIMIGINIM AMAMAMAMAMAEINISININIIINININISIIINININININ AUAIARAJAMAJIJIBIHIMICIRIDIJIBICIRIDIMINID".split(' ');
// H-Kabuterimon + Data Mega: the original game gave Yanmamon/SandYanmamon (a bug). DW2 Online 11/21 made it M-Kabuterimon,
// and 11/29 changed it again: Rosemon/Gryphonmon -> MegaSeadramon (DG), Baihumon/P-Mamemon/M-Garurumon/SaberLeomon/Sakuyamon/Sakuyamon MM -> MetalMamemon (DH).
const MM="AIAIAIAIAOAIDHDMDGDGDHDGAIAIAIAIAOAIDH AIADAAADAAAADCDJDCDCDJDAAIAAAAADAAAIDJ AIAAANALAGANDIDIDCDIDFDIAIANANALAGAKDI AIADALAFAPABDFDIDJDGDHDKAIABALAFAPAIDD AOAAAGAPAOAHDIDLDCDGDGDLAOAHAGAPAOAPDP AIAAANABAHAJDIDODJDPDDDLAIAJANABAHAPDP DHDCDIDFDIDIDIDIDCDIDFDIILIDIDIMIRIDDI DMDJDIDIDLDODIDNDJDLDIDBIQIEIRIRISIFDO DGDCDCDJDCDJDCDJDCDCDJDAILILILILILIADJ DGDCDIDGDGDPDIDLDCDGDGDLINIOIRINICIHDP DHDJDFDHDGDDDFDIDJDGDHDKILIPIMIKINIADD DGDADIDKDLDLDIDBDADLDKDEILIHIDIAIHIADL AIAIAIAIAOAIILIQILINILILILILILILINILIL AIAAANABAHAJIDIEILIOIPIHILIIIDIPIOIHII AIAAANALAGANIDIRILIRIMIDILIDIDIMIRIDID AIADALAFAPABIMIRILINIKIAILIPIMIKINIAIP AOAAAGAPAOAHIRISILICINIHINIOIRINICIHIO AIAIAKAIAPAPIDIFIAIHIAIAILIHIDIAIHIAIH DHDJDIDDDPDPDIDODJDPDDDLILIIIDIPIOIHDP".split(' ');
const LV=[
 {t:'Champion + Champion = Rookie',m:CC,res:{...MAP(RK)},ins:CH,cut:[6,14]},
 {t:'Ultimate + Ultimate = Champion',m:UU,res:{...MAP(CH),...MUT},ins:UL,cut:[6,13]},
 {t:'Mega + Mega = Ultimate',m:MM,res:{...MAP(UL),...MUT},ins:ME,cut:[6,12],ty:{18:1}}];
const IC=['','',''];
const rt=c=>c[0]=='A'?0:c[0]=='D'?1:c[0]=='I'?2:(c=='MA'?2:1);


function show(){setTop('dna')}
const LN=['Champion','Ultimate','Mega'],RL=['Rookie','Champion','Ultimate'],MX=[CC,UU,MM];
const ALL=[...CH.map(d=>({n:d.n,lv:0,g:d.g})),...UL.map(d=>({n:d.n,lv:1,g:d.g})),...ME.map(d=>({n:d.n,lv:2,g:d.g}))];
const tyOf=d=>{const i=d.g.charCodeAt(0)-65,v=LV[d.lv],c=v.cut;return v.ty&&v.ty[i]!=null?v.ty[i]:i<c[0]?0:i<c[1]?1:2};
const CHC=Object.fromEntries(CH.map(d=>[d.c,d])),ULC=Object.fromEntries(UL.map(d=>[d.c,d]));
const MUTE={MA:{n:'Vademon',lv:1,g:'O'},MB:{n:'SandYanmamon',lv:0,g:'L'},MC:{n:'Yanmamon',lv:0,g:'L'}};
const fa=document.getElementById('fa'),fb=document.getElementById('fb'),fr=document.getElementById('fr');
// Same-line DNA (DW2 Online 2026-11-27): two parents from the same special line make that line's own Digimon,
// picked by the weaker parent's stage (Champion / Ultimate / Mega). Pairs with an outside Digimon use the normal table.
// A line can be given a start time with from: (ms); without one it always applies.
const SLINES=[{id:'darkness',m:['BlackGatomon','LadyDevimon','Beelzemon','BeelStarmon','Lilithmon'],r:['Gazimon','BlackGatomon','LadyDevimon']},
 {id:'renamon',m:['Kyubimon','Taomon','Sakuyamon','Sakuyamon MM'],r:['Renamon','Kyubimon','Taomon']},
 {id:'rusttyranno',m:['RustTyrannomon'],r:[null,null,'MetalTyrannomon']},
 {id:'ebemon',m:['Ebemon'],r:[null,null,'Vademon']},
 {id:'mastemon',m:['Mastemon'],r:[null,null,'Angewomon']},
 {id:'guilmon',m:['Growlmon','WarGrowlmon','Gallantmon','Gallantmon CM'],r:['Guilmon','Growlmon','WarGrowlmon'],from:RELT.guilmon},
 {id:'terriermon',m:['Gargomon','Rapidmon','MegaGargomon'],r:['Terriermon','Gargomon','Rapidmon'],from:RELT.terriermon}];
// Digimon with their own DNA results. RustTyrannomon is made from Machinedramon's record, but its record moves it to
// DNA group 0 (game code; datamine 2026-12-14), a group and type no original Mega has, so no DNA letter fits it.
// Its results come straight from the game's DNA table (partner -> child). Checked in game: + Machinedramon = ExTyrannomon.
// Two RustTyrannomon still follow the same-line rule above (checked first).
const OWNDNA={rusttyrannomon:{"Greymon":"Agumon","Devimon":"SnowGoburimon","Airdramon":"Biyomon","Tyrannomon":"Gizamon","Meramon":"Hagurumon","Seadramon":"Syakomon","Numemon":"Hagurumon","MetalGreymon":"Greymon","Mamemon":"Hyogamon","Monzaemon":"Apemon","Kabuterimon":"Tentomon","Angemon":"SnowAgumon","Birdramon":"Biyomon","Garurumon":"SnowAgumon","Frigimon":"SnowAgumon","Whamon":"Dolphmon","Vegiemon":"Hagurumon","SkullGreymon":"Cyclonemon","MetalMamemon":"Hyogamon","Vademon":"Guardromon","Unimon":"SnowAgumon","Ogremon":"SnowGoburimon","Shellmon":"Syakomon","Centarumon":"SnowGoburimon","Bakemon":"SnowGoburimon","Drimogemon":"SnowGoburimon","Sukamon":"Hagurumon","Andromon":"Frigimon","Giromon":"Frigimon","Etemon":"Hyogamon","Monochromon":"Gizamon","Leomon":"SnowAgumon","Coelamon":"Syakomon","Kokatorimon":"Dokunemon","Kuwagamon":"Hagurumon","Mojyamon":"SnowAgumon","Nanimon":"SnowGoburimon","Megadramon":"Cyclonemon","Piximon":"Flymon","Digitamamon":"Hyogamon","Ninjamon":"SnowGoburimon","Phoenixmon":"Garudamon","H-Kabuterimon":"M-Kabuterimon","MegaSeadramon":"Octomon","Panjyamon":"Frigimon","Gigadramon":"Cyclonemon","MetalEtemon":"WaruMonzaemon","Myotismon":"Hyogamon","Yanmamon":"Hagurumon","Flarerizamon":"Gizamon","WaruMonzaemon":"Hyogamon","Hyogamon":"SnowGoburimon","P-Sukamon":"Hagurumon","ShimaUnimon":"SnowAgumon","Tankmon":"Hagurumon","RedVegiemon":"Hagurumon","J-Mojyamon":"SnowGoburimon","N-Drimogemon":"SnowGoburimon","MudFrigimon":"SnowGoburimon","Piddomon":"SnowAgumon","Vermillimon":"Cyclonemon","Tekkamon":"Hyogamon","MoriShellmon":"Syakomon","Guardromon":"Hagurumon","Icemon":"SnowGoburimon","Akatorimon":"Dokunemon","IceDevimon":"SnowGoburimon","Darkrizamon":"Gizamon","SandYanmamon":"Hagurumon","BlueMeramon":"Guardromon","Gururumon":"SnowAgumon","Saberdramon":"Biyomon","Soulmon":"SnowGoburimon","Gekomon":"Syakomon","WaruSeadramon":"Octomon","Meteormon":"Hyogamon","Machinedramon":"Extyrannomon","Jijimon":"Mammothmon","ShogunGekomon":"Octomon","Cherrymon":"Raremon","Tinmon":"Guardromon","M-Tyrannomon":"Greymon","Veedramon":"Biyomon","D-Tyrannomon":"Gizamon","Cyclonemon":"Gizamon","Devidramon":"Gizamon","Tuskmon":"Gizamon","Flymon":"Hagurumon","Deltamon":"Gizamon","Raremon":"Hagurumon","MetalTyrannomon":"Cyclonemon","Datamon":"Guardromon","Extyrannomon":"Cyclonemon","Clockmon":"Hagurumon","Rosemon":"Garbagemon","Flamedramon":"Biyomon","Raidramon":"Airdramon","I-dramon":"Garudamon","Baihumon":"WaruMonzaemon","Omnimon":"MetalGreymon","Diaboromon":"Vademon","AeroVeedramon":"Airdramon","M-Kabuterimon":"Kabuterimon","WereGarurumon":"Apemon","Togemon":"Hagurumon","Zudomon":"Dolphmon","Lillymon":"Raremon","Garudamon":"Airdramon","SkullMeramon":"Guardromon","Boltmon":"Datamon","Deramon":"Flymon","Gryphonmon":"Okuwamon","Wizardmon":"SnowGoburimon","P-Mamemon":"WaruMonzaemon","M-Garurumon":"WaruMonzaemon","Kiwimon":"Dokunemon","Starmon":"SnowGoburimon","Blossomon":"Raremon","Pumpkinmon":"Raremon","Scorpiomon":"Octomon","Triceramon":"Cyclonemon","M-Seadramon":"WaruSeadramon","SaberLeomon":"WaruMonzaemon","Apemon":"SnowAgumon","Tortomon":"Penguinmon","Ikkakumon":"Penguinmon","Dolphmon":"Penguinmon","MagnaAngemon":"Frigimon","Mammothmon":"Apemon","WarGreymon":"MetalGreymon","Seraphimon":"Monzaemon","S-Mammothmon":"Mammothmon","MarineAngemon":"Whamon","Gesomon":"Syakomon","Octomon":"Syakomon","Woodmon":"Hagurumon","Phantomon":"Hyogamon","MarineDevimon":"Octomon","Dragmon":"Octomon","Okuwamon":"P-Sukamon","Garbagemon":"Guardromon","Pierrotmon":"WaruMonzaemon","Pukumon":"WaruSeadramon","GranKuwagamon":"Vademon","Puppetmon":"Garbagemon","Preciomon":"WaruSeadramon","Gatomon":"SnowAgumon","Angewomon":"Frigimon","Magnadramon":"Monzaemon","VenomMyotismon":"WaruMonzaemon","BlackGatomon":"SnowGoburimon","LadyDevimon":"Hyogamon","Beelzemon":"WaruMonzaemon","BeelStarmon":"WaruMonzaemon","Lilithmon":"WaruMonzaemon","Kyubimon":"SnowGoburimon","Taomon":"Hyogamon","Sakuyamon":"WaruMonzaemon","Sakuyamon MM":"Extyrannomon","Gundramon":"Extyrannomon","Megidramon":"Extyrannomon","Growlmon":"Gizamon","WarGrowlmon":"Cyclonemon","Gallantmon":"Extyrannomon","Gallantmon CM":"Extyrannomon","Armageddemon":"Vademon","Omnimon Zwart":"MetalGreymon"}};
// Ebemon has the same group 0 as RustTyrannomon (record +0x256, read once at start-up). Checked against the game's own DNA code run in an
// emulator (ebemon_dna_code_check, 2026-12-19): all partners, both orders, every child DP: same child as Rust's table, order and DP never matter,
// and Ebemon + RustTyrannomon = Datamon. Two Ebemon follow the same-line rule (Vademon).
if(REL('terriermon'))Object.assign(OWNDNA.rusttyrannomon,{Gargomon:'SnowAgumon',Rapidmon:'Frigimon',MegaGargomon:'MetalGreymon'});
OWNDNA.rusttyrannomon.Mastemon='Monzaemon';
OWNDNA.ebemon=Object.assign({},OWNDNA.rusttyrannomon,{RustTyrannomon:'Datamon'});OWNDNA.rusttyrannomon.Ebemon='Datamon';
const ownDNA=(a,b)=>{if(!a||!b)return null;const fu=x=>{const f=Object.keys(FUS).find(y=>y.toLowerCase()===String(x).toLowerCase());return f&&!OWNDNA[String(x).toLowerCase().replace(/[^a-z0-9]/g,'')]?FUS[f].f:x},an=fu(a.n),bn=fu(b.n);const k=n=>String(n).toLowerCase().replace(/[^a-z0-9]/g,''),A=OWNDNA[k(an)],B=OWNDNA[k(bn)],nm=A?(A[b.n]||A[bn]):B?(B[a.n]||B[an]):null;if(!nm)return null;
 const lv=[RK,CH,UL].findIndex(l=>l.some(d=>d.n===nm)),L=lv<0&&XRK.some(d=>d.n===nm)?0:lv;return L<0?null:{nm,lv:L,code:slCode(nm,L)}};
// a fusion Digimon DNAs as the Digimon it was fused from (fusion remap in the game), so C-Gallantmon is in the Guilmon line
const slOf=n=>{const fk=typeof FUS!=='undefined'&&Object.keys(FUS).find(x=>x.toLowerCase()===String(n).toLowerCase());if(fk)n=FUS[fk].f;const k=String(n).toLowerCase().replace(/[^a-z0-9]/g,'');return SLINES.find(L=>(L.from==null||Date.now()>=L.from)&&L.m.some(x=>x.toLowerCase().replace(/[^a-z0-9]/g,'')===k))||null};
// -> {nm, lv: result stage (0 Rookie..2 Ultimate), line} or null
function sameLine(a,b){const A=slOf(a.n),B=slOf(b.n);if(!A||A!==B)return null;const w=Math.min(a.lv,b.lv);return {nm:A.r[w],lv:w,line:A}}
// DP swap (DW2 Online 2026-11-29): after the normal result, a high enough DP on the new Digimon (= higher parent DP + 1) changes it.
// The Renamon line swaps went live with the Renamon Hunt event (Dec 4, 2026); the BlackGatomon line ones were already live.
const DPSW=[{f:'Gabumon',dp:5,t:'Renamon',lv:0},{f:'Wizardmon',dp:10,t:'Kyubimon',lv:1},{f:'Piximon',dp:15,t:'Taomon',lv:2},
 {f:'Devimon',dp:10,t:'BlackGatomon',lv:1},{f:'Myotismon',dp:15,t:'LadyDevimon',lv:2},
 // Guilmon line swaps: from the Guilmon Hunt event
 {f:'Goburimon',dp:5,t:'Guilmon',lv:0,from:RELT.guilmon},{f:'D-Tyrannomon',dp:10,t:'Growlmon',lv:1,from:RELT.guilmon},{f:'SkullGreymon',dp:15,t:'WarGrowlmon',lv:2,from:RELT.guilmon},
 // Terriermon line swaps: from the Terriermon Hunt event
 {f:'ToyAgumon',dp:5,t:'Terriermon',lv:0,from:RELT.terriermon},{f:'Leomon',dp:10,t:'Gargomon',lv:1,from:RELT.terriermon},{f:'Andromon',dp:15,t:'Rapidmon',lv:2,from:RELT.terriermon}];
const swOf=nm=>DPSW.find(s=>(s.from==null||Date.now()>=s.from)&&s.f.toLowerCase()===String(nm).toLowerCase())||null;
const swInto=nm=>DPSW.filter(s=>(s.from==null||Date.now()>=s.from)&&s.t.toLowerCase()===String(nm).toLowerCase());
// a short line under a result that a high DP changes
const swLine=nm=>{const s=swOf(nm);return s?`<div class="dpsw"><span class="dpb">DP ${s.dp}+</span> You can choose <span class="dg" data-dg="${s.t}"><b>${s.t}</b></span> or <span class="dg" data-dg="${s.f}"><b>${s.f}</b></span> <small>when the higher parent has DP ${s.dp-1} or more. The game asks which one you want.</small></div>`:''};
const slCode=(nm,lv)=>{const l=[RK,CH,UL][lv]||[];const d=l.find(x=>x.n.toLowerCase()===String(nm).toLowerCase());return d?d.c:'DZ'};
function down(d,st){const i=d.g.charCodeAt(0)-65,code=MX[d.lv][i].substr(i*2,2),e=(d.lv==2?ULC:CHC)[code],r=e?{n:e.n,lv:d.lv-1,g:e.g}:MUTE[code];st.push(`${d.n} (${LN[d.lv]}) + itself = <span class="t${rt(code)}">${r.n}</span> (${LN[r.lv]})`);return r}
const pick=v=>{const q=v.trim().toLowerCase();if(!q)return [];let m=ALL.filter(d=>d.n.toLowerCase()==q);
  // other names for the same Digimon (MasterTyrannomon, Piedmon, PrinceMamemon, V-Myotismon...): the same name list the DNA Chain uses
  if(!m.length&&typeof NRMK!=='undefined'){const n=NRMK[NRM(q)];if(n){const k=KEY(n);m=ALL.filter(d=>KEY(d.n)===k)}}
  if(!m.length)m=ALL.filter(d=>d.n.toLowerCase().startsWith(q));return m};
function calc(){document.getElementById('qc').innerHTML='';const ma=pick(fa.value),mb=pick(fb.value),st=[];
 const hint=(m,v,w)=>!v.trim()?'':m.length==0?`No Digimon starts with "${v}". Only Champion, Ultimate and Mega Digimon can be parents.`:m.length>1?`"${v}" matches ${m.slice(0,6).map(d=>d.n).join(', ')}${m.length>6?'...':''}. Keep typing the ${w} name.`:'';
 const h=hint(ma,fa.value,'first')||hint(mb,fb.value,'second');if(h){fr.innerHTML='<small>'+h+'</small>';return}if(!ma.length||!mb.length){fr.innerHTML='';return}
 const a=ma[0],b=mb[0];{const S=sameLine(a,b);if(S){const c=slCode(S.nm,S.lv);fr.innerHTML=`<div style="font-size:16px;margin-top:4px"><b>${a.n} + ${b.n} &rarr; <span class="t${rt(c)}">${S.nm}</span></b> <small>(${RL[S.lv]}, same-line DNA)</small></div><div class="dr"><small>${S.line.id==='mastemon'?'Two Mastemon make Angewomon (a special rule in the game).':S.line.id==='rusttyranno'||S.line.id==='ebemon'?`Two ${S.line.m[0]} make the Digimon ${S.line.id==='ebemon'?'he':'it'} digivolves from (a special rule in the game) instead of the usual result.`:`Both parents are from the ${S.line.id==='guilmon'?'Guilmon':S.line.id==='terriermon'?'Terriermon':S.nm==='Renamon'||S.line.id==='renamon'?'Renamon':'BlackGatomon'} line, so they make that line&rsquo;s own Digimon instead of the usual result.`}</small></div>`;return}}
 {const O=ownDNA(a,b);if(O){fr.innerHTML=`<div style="font-size:16px;margin-top:4px"><b>${a.n} + ${b.n} &rarr; <span class="t${rt(O.code)}">${O.nm==='Extyrannomon'?'ExTyrannomon':O.nm}</span></b> <small>(${RL[O.lv]})</small></div><div class="dr"><small>${[a.n,b.n].includes('Ebemon')?'Ebemon has his own DNA results in DW2 Online, the same as RustTyrannomon&rsquo;s.':'RustTyrannomon has its own DNA results in DW2 Online, not Machinedramon&rsquo;s.'}</small></div>`+swLine(O.nm);return}}let x=a,y=b;while(x.lv>y.lv)x=down(x,st);while(y.lv>x.lv)y=down(y,st);
 const i=x.g.charCodeAt(0)-65,j=y.g.charCodeAt(0)-65,code=MX[x.lv][i].substr(j*2,2),nm=LV[x.lv].res[code]||code;
 // a higher-stage parent is reduced by combining it with itself first; only the result is shown
 fr.innerHTML=`<div style="font-size:16px;margin-top:4px"><b>${a.n} + ${b.n} &rarr; <span class="t${rt(code)}">${nm}</span></b> <small>${code[0]=='M'?'(mutation)':'('+RL[x.lv]+')'}</small></div>`+(jogOf(a.n,b.n)?jogLine(jogOf(a.n,b.n)):'')+swLine(nm)}
fa.oninput=fb.oninput=calc;calc();
const PL=ALL.map(d=>({n:d.n,t:tyOf(d),l:LN[d.lv]}));
const RES=[...RK.map(d=>({n:d.n,lv:0,t:rt(d.c),l:'Rookie'})),...XRK.map(d=>({n:d.n,lv:0,t:null,l:'Rookie'})),...CH.map(d=>({n:d.n,lv:1,t:rt(d.c),l:'Champion'})),...UL.map(d=>({n:d.n,lv:2,t:rt(d.c),l:'Ultimate'}))];
// The game shortens some names (MetalGarurumon is "M-Garurumon"). Searches accept both: ALTS gives a name's other spellings.
// The game shows both MasterTyrannomon and MetalTyrannomon as "M-Tyrannomon", so that one belongs to both.
const ALTS=(()=>{let M=null;return n=>{if(!M){M={};const add=(a,b)=>{(M[NRM(a)]=M[NRM(a)]||[]).push(b)};const A=Object.assign({},typeof AL!=='undefined'?AL:{},{VenomMyotismon:'V-Myotismon'});for(const f in A){add(A[f],f);add(f,A[f])}add('MetalTyrannomon','M-Tyrannomon');add('Sakuyamon MM','Sakuyamon Miko Mode');add('Sakuyamon MM','SakuyamonMM');add('Gallantmon CM','GallantmonCM');add('Gallantmon CM','Gallantmon Crimson Mode');add('Gallantmon CM','Crimson Mode');if(typeof MVREN!=='undefined')for(const o in MVREN){add(o,MVREN[o]);add(MVREN[o],o)}}return M[NRM(n)]||[]}})();
const ALTN=n=>ALTS(n).join(' ');
function ac(inp,list){const w=document.createElement('span');w.className='acw';inp.parentNode.insertBefore(w,inp);w.appendChild(inp);const box=document.createElement('div');box.className='sug';w.appendChild(box);
 const ic=document.createElement('img');ic.className='aci';ic.alt='';ic.hidden=true;w.insertBefore(ic,inp);
 const pic=n=>PIC[KEY(PROP[n.toLowerCase()]||n)];
 const alts=d=>ALTS(d.n).map(NRM);
 // typing the other spelling in full (e.g. MetalGarurumon) switches to the name this list uses, when only one Digimon has it
 inp.addEventListener('input',()=>{const q=NRM(inp.value.trim());if(!q||list.some(d=>NRM(d.n)==q))return;const ds=list.filter(d=>alts(d).includes(q));if(ds.length===1){inp.value=ds[0].n;inp.dispatchEvent(new Event('input',{bubbles:true}))}});
 const sync=()=>{const q=NRM(inp.value.trim()),d=q&&list.find(d=>NRM(d.n)==q),p=d&&pic(d.n);if(p){ic.src=p;ic.hidden=false;w.classList.add('hasic')}else{ic.hidden=true;w.classList.remove('hasic')}};
 inp.addEventListener('input',sync);setTimeout(sync,0);inp._acSync=sync;// for code that sets the value itself
 const render=()=>{const q=NRM(inp.value.trim());const st=d=>NRM(d.n).startsWith(q)||alts(d).some(a=>a.startsWith(q));let m=list.filter(st);if(q)m=m.concat(list.filter(d=>!st(d)&&(NRM(d.q||d.n).includes(q)||alts(d).some(a=>a.includes(q)))));
  if(!m.length&&q.length>=4){m=list.map(d=>[d,EDL(q,NRM(d.n).slice(0,Math.max(q.length,NRM(d.n).length)),2)]).filter(x=>x[1]<=2).sort((a,b)=>a[1]-b[1]).slice(0,6).map(x=>x[0])}
  box.innerHTML=m.map(d=>{const p=pic(d.p||d.n);return `<div data-n="${d.n}">${p?`<img class="sgi" src="${p}" alt="">`:'<span class="sgi"></span>'}<span class="${d.t!=null?'t'+d.t:''}">${d.t!=null?IC[d.t]:''}${d.n}</span> <small>${d.l}</small></div>`}).join('');box.style.display=m.length?'block':'none';pos();if(m.length)live()};
 // float the list over the page so a scrolling list box or card can't clip it; it follows the input while the page scrolls
 const pos=()=>{if(box.style.display!='block')return;if(inp.closest('.bced')){box.style.position='';box.style.left='';box.style.top='';box.style.minWidth='';box.style.zIndex='';return}const r=inp.getBoundingClientRect(),h=box.offsetHeight||220,up=r.bottom+h>innerHeight&&r.top>h;box.style.position='fixed';box.style.left=r.left+'px';box.style.top=(up?r.top-h:r.bottom)+'px';box.style.minWidth=r.width+'px';box.style.zIndex='2000'};
 window.addEventListener('resize',pos);
 // while the list is open, keep it on its input (scrolling can move the input without a scroll event we see)
 let FRM=0;const live=()=>{if(FRM)return;const f=()=>{if(box.style.display!='block'){FRM=0;return}pos();FRM=requestAnimationFrame(f)};FRM=requestAnimationFrame(f)};
 inp.addEventListener('input',render);inp.addEventListener('focus',render);inp.addEventListener('blur',()=>{box.style.display='none'});
 inp.addEventListener('keydown',e=>{if(e.key=='Escape')box.style.display='none'});
 box.addEventListener('mousedown',e=>{e.preventDefault();const r=e.target.closest('div[data-n]');if(!r)return;inp.value=r.dataset.n;inp.dispatchEvent(new Event('input'));inp.dispatchEvent(new Event('acpick'));box.style.display='none'})}
[fa,fb].forEach(i=>ac(i,PL));
const DVT=`#0
Agumon=Greymon 0+
Biyomon=Airdramon 0-2,Veedramon 3-5,Saberdramon 6-7,Birdramon 8+
ClearAgumon=Angemon 0-2,Piddomon 3+
Gomamon=Tortomon 0-2,Ikkakumon 3+
Penguinmon=Ikkakumon 0-2,Dolphmon 3+
SnowAgumon=Frigimon 0-2,Mojyamon 3-5,Gururumon 6+
Tapirmon=Unimon 0-2,ShimaUnimon 3-5,Garurumon 6-7,Apemon 8+
Tentomon=Kabuterimon 0+
ToyAgumon=Leomon 0-2,Gatomon 3+
Veemon=Veedramon 0-3,Flamedramon 4+
Airdramon=AeroVeedramon 0+
Angemon=Andromon 0-5,MagnaAngemon 6+
Apemon=Mammothmon 0+
Birdramon=Garudamon 0+
Dolphmon=Whamon 0+
Flamedramon=AeroVeedramon 0-5,Raidramon 6+
Frigimon=Monzaemon 0+
Garurumon=WereGarurumon 0+
Gatomon=Angewomon 0+
Greymon=MetalGreymon 0-5,MasterTyrannomon 6-8,SkullGreymon 9+
Gururumon=WereGarurumon 0+
Ikkakumon=Whamon 0-5,Zudomon 6+
Kabuterimon=MegaKabuterimon 0+
Leomon=Panjyamon 0+
Mojyamon=Monzaemon 0+
Piddomon=MagnaAngemon 0-5,Giromon 6+
Saberdramon=Garudamon 0+
ShimaUnimon=Mammothmon 0+
Tortomon=Zudomon 0+
Unimon=Mammothmon 0+
Veedramon=AeroVeedramon 0+
AeroVeedramon=Phoenixmon 0+
Andromon=Seraphimon 0+
Angewomon=Magnadramon 0+
Garudamon=Phoenixmon 0+
Giromon=Seraphimon 0+
MagnaAngemon=Seraphimon 0+
Mammothmon=SkullMammothmon 0+
MasterTyrannomon=WarGreymon 0+
MegaKabuterimon=HerculesKabuterimon 0+
MetalGreymon=WarGreymon 0-19,Omnimon 20+
Monzaemon=Jijimon 0+
Panjyamon=SaberLeomon 0-8,Magnadramon 9+
Raidramon=Phoenixmon 0-7,Imperialdramon 8+
WereGarurumon=SkullMammothmon 0-7,MetalGarurumon 8+
Whamon=MarineAngemon 0+
Zudomon=Preciomon 0-8,MarineAngemon 9+
#1
Candlemon=Tankmon 0-2,Meramon 3-5,Clockmon 6+
Crabmon=Coelamon 0-2,MoriShellmon 3-5,Shellmon 6-7,Seadramon 8+
Elecmon=Tyrannomon 0-2,Flarerizamon 3-5,Monochromon 6+
Floramon=Kiwimon 0-2,Kokatorimon 3-5,Akatorimon 6+
Gabumon=Centarumon 0-2,Drimogemon 3-5,NiseDrimogemon 6-7,Garurumon 8+
Gotsumon=Icemon 0-2,MudFrigimon 3-5,J-Mojyamon 6+
Palmon=Togemon 0+
Patamon=Ninjamon 0-2,Starmon 3-5,Wizardmon 6-7,Angemon 8+
Akatorimon=Piximon 0+
Centarumon=Meteormon 0+
Clockmon=Tinmon 0-7,SkullMeramon 8+
Coelamon=MegaSeadramon 0+
Drimogemon=Meteormon 0+
Flarerizamon=Triceramon 0-5,Vermilimon 6+
Icemon=Meteormon 0+
J-Mojyamon=Meteormon 0+
Kiwimon=Deramon 0+
Kokatorimon=Deramon 0-5,Piximon 6+
Meramon=BlueMeramon 0-5,SkullMeramon 6+
Monochromon=Vermilimon 0+
MoriShellmon=Scorpiomon 0+
MudFrigimon=Meteormon 0+
Ninjamon=Mamemon 0+
NiseDrimogemon=Meteormon 0+
Seadramon=MegaSeadramon 0+
Shellmon=Scorpiomon 0+
Starmon=Mamemon 0-5,MetalMamemon 6-7,Digitamamon 8+
Tankmon=Tinmon 0-5,SkullMeramon 6+
Togemon=Pumpkinmon 0-5,Blossomon 6-7,Lillymon 8+
Tyrannomon=Triceramon 0-7,MasterTyrannomon 8+
Wizardmon=Digitamamon 0+
Yanmamon=Pumpkinmon 0+
SandYanmamon=Okuwamon 0+
Blossomon=Rosemon 0+
BlueMeramon=Boltmon 0+
Deramon=Gryphonmon 0+
Digitamamon=SaberLeomon 0+
Lillymon=Rosemon 0+
Mamemon=PrinceMamemon 0+
MegaSeadramon=MetalSeadramon 0+
MetalMamemon=PrinceMamemon 0-8,SaberLeomon 9+
Meteormon=MetalGarurumon 0-19,Baihumon 20+
Piximon=Gryphonmon 0+
Pumpkinmon=Rosemon 0+
Scorpiomon=Preciomon 0+
SkullMeramon=Boltmon 0+
Tinmon=Boltmon 0+
Renamon=Kyubimon 0+
Kyubimon=Taomon 0+
Taomon=Sakuyamon 0-19,SakuyamonMM 20+
#2
Betamon=DarkTyrannomon 0-2,Darkrizamon 3-5,Tuskmon 6+
DemiDevimon=IceDevimon 0-2,Devimon 3+
Dokunemon=Flymon 0+
Gazimon=Nanimon 0-2,BlackGatomon 3+
Gizamon=Cyclonemon 0-2,Deltamon 3-5,Devidramon 6+
Goburimon=Ogremon 0+
Hagurumon=Numemon 0,Sukamon 1,P-Sukamon 2-3,Raremon 4-5,Guardromon 6+
Kunemon=Kuwagamon 0+
Mushroomon=Vegiemon 0,RedVegiemon 1-3,Woodmon 4+
Otamamon=Gekomon 0-2,Octomon 3+
SnowGoburimon=Hyogamon 0+
Syakomon=Octomon 0-2,Gesomon 3+
Tsukaimon=Bakemon 0-2,Soulmon 3+
Bakemon=Phantomon 0+
BlackGatomon=LadyDevimon 0+
Cyclonemon=Megadramon 0+
Darkrizamon=ExTyrannomon 0+
DarkTyrannomon=ExTyrannomon 0-5,MetalTyrannomon 6+
Deltamon=Megadramon 0-5,Gigadramon 6+
Devidramon=Gigadramon 0+
Devimon=Myotismon 0+
Flymon=Okuwamon 0+
Gekomon=ShogunGekomon 0+
Gesomon=MarineDevimon 0-5,WaruSeadramon 6+
Guardromon=Vademon 0-5,Garbagemon 6-8,Datamon 9+
Hyogamon=WaruMonzaemon 0+
IceDevimon=Myotismon 0+
Kuwagamon=Okuwamon 0+
Nanimon=Tekkamon 0+
Numemon=
Octomon=Dragomon 0+
Ogremon=Etemon 0+
P-Sukamon=Vademon 0+
Raremon=Vademon 0-4,Garbagemon 5+
RedVegiemon=Cherrymon 0+
Soulmon=Phantomon 0+
Sukamon=
Tuskmon=MetalTyrannomon 0+
Vegiemon=Cherrymon 0+
Woodmon=Cherrymon 0+
Cherrymon=Puppetmon 0+
Dragomon=Pukumon 0+
Etemon=MetalEtemon 0+
Gigadramon=Gundramon 0+
Megadramon=Machinedramon 0-9,Megidramon 10+
MetalTyrannomon=RustTyrannomon 0+
ExTyrannomon=RustTyrannomon 0+
LadyDevimon=Beelzemon 0-9,BeelStarmon 10-19,Lilithmon 20+
MarineDevimon=Pukumon 0+
Myotismon=VenomMyotismon 0+
Garbagemon=MetalEtemon 0+
Okuwamon=GranKuwagamon 0-19,Diaboromon 20+
Phantomon=Piedmon 0+
ShogunGekomon=Pukumon 0+
SkullGreymon=Machinedramon 0+
Tekkamon=Piedmon 0+
Vademon=Ebemon 0+
WaruMonzaemon=MetalEtemon 0+
WaruSeadramon=Pukumon 0+`;
const DE={},DT={},DC={};let blk=0;
((REL('terriermon')?DVT.replace('ToyAgumon=Leomon 0-2,Gatomon 3+','ToyAgumon=Leomon 0-2,Gatomon 3-8,Gargomon 9+'):DVT)+(REL('guilmon')?'\nGuilmon=Growlmon 0+\nGrowlmon=WarGrowlmon 0+\nWarGrowlmon=Gallantmon 0-14,Megidramon 15-29,GallantmonCM 30+':'')+(REL('terriermon')?'\n#0\nTerriermon=Gargomon 0+\nGargomon=Rapidmon 0+\nRapidmon=MegaGargomon 0+':'')).split('\n').forEach(l=>{if(l[0]=='#'){blk=+l[1];return}const q=l.split('='),p=q[0];DT[p]=blk;DE[p]=(q[1]||'').split(',').filter(Boolean).map(x=>x.split(' '));DE[p].forEach(c=>{if(DC[c[0]]==null)DC[c[0]]=blk})});
const AL={NiseDrimogemon:'N-Drimogemon',DarkTyrannomon:'D-Tyrannomon',ExTyrannomon:'Extyrannomon',MetalSeadramon:'M-Seadramon',PrinceMamemon:'P-Mamemon',Dragomon:'Dragmon',MasterTyrannomon:'M-Tyrannomon',MetalGarurumon:'M-Garurumon',MegaKabuterimon:'M-Kabuterimon',HerculesKabuterimon:'H-Kabuterimon',Imperialdramon:'I-dramon',Vermilimon:'Vermillimon',Piedmon:'Pierrotmon',SkullMammothmon:'S-Mammothmon',SakuyamonMM:'Sakuyamon MM',GallantmonCM:'Gallantmon CM',RustTyranomon:'RustTyrannomon',OmnimonZwart:'Omnimon Zwart','C-MetalSeadramon':'C-Seadramon','ChaosMetalSeadramon':'C-Seadramon','ChaosWarGreymon':'C-WarGreymon','ChaosPierrotmon':'C-Pierrotmon','C-Piedmon':'C-Pierrotmon'};
// names the line data writes without a space (it splits on spaces) but the game shows with one
const NICE=n=>n==='SakuyamonMM'?'Sakuyamon MM':n==='GallantmonCM'?'Gallantmon CM':n;
const TYN=Object.fromEntries(ALL.map(d=>[d.n,tyOf(d)]));
const dty=n=>{const a=AL[n]||n;return TYN[a]!=null?TYN[a]:(DT[n]!=null?DT[n]:DC[n])};
const STG=['Rookie','Champion','Ultimate','Mega'];
const FUSTREE={Piedmon:'Pierrotmon',MetalSeadramon:'M-Seadramon'},fusOf=n=>Object.keys(FUS).filter(x=>FUS[x].f===(FUSTREE[n]||n));
const trF=n=>fusOf(n).map(x=>`<li><span class="dpa">Fusion</span> <span class="nm"><b class="t${dty(FUS[x].f)}" data-n="${x.toLowerCase()}">${IC[dty(FUS[x].f)]}${x}</b><span class="stg s3">Mega</span></span></li>`).join('');
const trJ=n=>jogsWith(n).map(x=>`<li><span class="dpa">Jogress with ${x.o}</span> <span class="nm"><b class="t${JOG[x.n].t}" data-n="${x.n.toLowerCase()}">${IC[JOG[x.n].t]}${x.n}</b><span class="stg s3">Mega</span></span></li>`).join('');
// 2.3.0: a Digimon can take any form whose lowest DP it has reached, so trees show only that lowest DP (the data keeps the old ranges)
const dpl=x=>{const n=parseInt(x)||0;return n?'DP '+n+'+':'any DP'};
const tr=(n,dp,d=0)=>{const k=DE[n]||[],jg=trJ(n),ch=k.length+(jg?1:0)>1,fz=trF(n);return `<li${dp&&dp!='0+'?' class="ch"':''}>${dp?`<span class="${parseInt(dp)?'dpb':'dpa'}">${dpl(dp)}</span> `:''}<span class="nm"><b class="t${dty(n)}" data-n="${n.toLowerCase()}">${IC[dty(n)]}${NICE(n)}</b><span class="stg s${d}">${STG[d]||''}</span></span>${k.length?'<ul'+(ch?' class="fork"':'')+'>'+k.map(c=>tr(c[0],c[1],d+1)).join(ch?'<li class="or"><span>or</span></li>':'')+(jg?'<li class="or"><span>or</span></li>'+jg:'')+'</ul>':fz?'<ul>'+fz+'</ul>':''}</li>`};
document.getElementById('dt').innerHTML=[...RK,...XRK].map(d=>{const t=dty(d.n),ks=(DE[d.n]||[]).map(c=>c[0]);return `<details class="fam fd"><summary><span class="dg t${t}" data-dg="${d.n}"><b>${IC[t]}${d.n}</b></span><span class="stg s0">Rookie</span><span class="fdk" data-nolink>${ks.length?'&rarr; '+ks.join(', '):''}</span></summary><div class="tg"><ul class="tree nr">${tr(d.n,'')}</ul></div></details>`}).join('');
const dq=document.getElementById('dq');
// the search also finds the game's name of a tree name (AL), e.g. "m-garurumon" or "sakuyamon mm"
const ALQ=Object.fromEntries(Object.entries(AL).map(([k,v])=>[k.toLowerCase(),v.toLowerCase()]));
dq.oninput=()=>{const q=dq.value.trim().toLowerCase();let all=0;document.querySelectorAll('#dt .fam').forEach(c=>{let h=0;c.querySelectorAll('b[data-n]').forEach(b=>{const n=b.dataset.n,m=q&&(n.includes(q)||(ALQ[n]||'').includes(q));b.classList.toggle('hit',!!m);if(m)h++});all+=h;c.style.display=(!q||h)?'':'none';c.open=!!(q&&h)});document.getElementById('dqn').hidden=!q||all>0};
ac(dq,[...Object.keys({...DT,...DC}),...Object.keys(FUS),...Object.keys(JOG)].sort().map(n=>({n:n,t:dty(FUS[n]?FUS[n].f:n),l:''})));
function setTop(t){CT=t;document.getElementById('bank').hidden=t!='bank';if(t=='bank'&&window.DWB)DWB.render();document.getElementById('pdna').hidden=t!='dna';document.getElementById('dv').hidden=t!='dv';document.getElementById('qv').hidden=t!='qv';document.getElementById('mv').hidden=t!='mv';document.getElementById('wk').hidden=t!='wk';document.getElementById('bc').hidden=t!='bc';document.getElementById('mp').hidden=t!='mp';if(t=='mp'&&window.mpShow)mpShow();document.getElementById('pn').hidden=t!='pn';document.querySelectorAll('#top button').forEach(b=>b.classList.toggle('on',b.dataset.t==t))}
function showDv(){setTop('dv')}

function showQv(){setTop('qv')}


// dp = the new Digimon's DP (higher parent DP + 1), when known: a high DP can swap the result (DPSW)
function combine(a,b,dp){const r=combine0(a,b);if(dp==null)return r;const s=swOf(r.nm);return s&&dp>=s.dp?{nm:s.t,code:slCode(s.t,s.lv),lv:s.lv,swap:1}:r}
function combine0(a,b){const S=sameLine(a,b);if(S)return{nm:S.nm,code:slCode(S.nm,S.lv),lv:S.lv,same:1};const O=ownDNA(a,b);if(O)return{nm:O.nm,code:O.code,lv:O.lv,own:1};let x=a,y=b,st=[];while(x.lv>y.lv)x=down(x,st);while(y.lv>x.lv)y=down(y,st);const i=x.g.charCodeAt(0)-65,j=y.g.charCodeAt(0)-65,code=MX[x.lv][i].substr(j*2,2);return{nm:LV[x.lv].res[code]||code,code:code,lv:x.lv}}
function combos(){const out=document.getElementById('qc'),A=fa.value.trim(),B=fb.value.trim(),msg=t=>{out.innerHTML='<div class="rec"><small>'+t+'</small></div>'};
 if(A&&B){msg('Leave one box empty to see every possible combo for a single parent.');return}
 if(!A&&!B){msg('Type one parent Digimon first, then press Possible combos.');return}
 const q=A||B,m=pick(q);if(m.length!=1){msg(m.length?'Keep typing to pick one Digimon: '+m.slice(0,6).map(d=>d.n).join(', ')+(m.length>6?'...':''):'No Digimon starts with "'+q+'". Only Champion, Ultimate and Mega Digimon can be parents.');return}
 const p=m[0],g={};ALL.forEach(o=>{const r=combine(p,o);(g[r.nm]=g[r.nm]||{code:r.code,lv:r.lv,list:[]}).list.push(o)});
 const keys=Object.keys(g).sort((a,b)=>rt(g[a].code)-rt(g[b].code)||a.localeCompare(b));
 const ico=n=>{const p=PIC[KEY(PROP[n.toLowerCase()]||n)];return p?`<img class="pci" src="${p}" alt="">`:''};
 const tile=d=>`<span class="pct t${tyOf(d)}"><span class="dg" data-dg="${d.n}"><b>${d.n}</b></span></span>`;
 // the result's own stage (a mutation like Vademon is not one stage below its parents)
 const stOf=k=>{const s=ST[KEY(k)];return s!=null?s:g[k].lv},sts=[0,1,2].filter(s=>keys.some(k=>stOf(k)===s));
 const jgn=jogsWith(p.n).map(x=>`<div class="dpsw"><span class="dpb">Jogress</span> ${p.n} + <span class="dg" data-dg="${x.o}"><b>${x.o}</b></span>, both Lv ${x.lv}+, makes <span class="dg" data-dg="${x.n}"><b>${x.n}</b></span> (Mega) instead of the result below.</div>`).join('');
 out.innerHTML=jgn+`<div class="pch"><span><span class="dg t${tyOf(p)}" data-dg="${p.n}"><b>${p.n}</b></span> <small>(${LN[p.lv]})</small> can make <b>${keys.length}</b> results<span class="pcsh"></span>. Open one to see its partners.</span><button class="qbtn" type="button" id="pcall">Open all</button></div>`+
  (sts.length>1?`<div class="grtf" style="margin:0 0 8px"><span class="grtfl">Stage</span><span id="pcst"><button type="button" class="pill on" data-v="" aria-pressed="true">All</button>${sts.map(s=>`<button type="button" class="pill" data-v="${s}" aria-pressed="false">${STN[s]}</button>`).join('')}</span></div>`:'')+
  `<div class="pcs">`+keys.map(k=>{const r=g[k],mut=r.code[0]=='M',by=[0,1,2].map(l=>r.list.filter(o=>o.lv==l)).map((l,i)=>[i,l]).filter(x=>x[1].length),s=stOf(k);
   return `<details class="pcr" data-st="${s}"${keys.length<=3?' open':''}><summary><span class="pcrn"><span class="dg t${rt(r.code)}" data-dg="${k}"><b>${k}</b></span><span class="stg s${s}">${STN[s]}</span>${mut?'<span class="pcmu">Mutation</span>':''}</span>`+
    `<span class="pcrc">${r.list.length} partner${r.list.length==1?'':'s'}</span><span class="pcpv">${r.list.slice(0,8).map(o=>ico(o.n)).join('')}${r.list.length>8?'<span class="pcmore">+'+(r.list.length-8)+'</span>':''}</span></summary>`+
    `<div class="pcb">${by.map(([l,lst])=>`<div class="pcgl">${LN[l]} partners <small>${lst.length}</small></div><div class="pctl">${lst.map(tile).join('')}</div>`).join('')}</div></details>`}).join('')+`</div>`+
  `<p class="bcl" style="margin-top:6px">Combining ${p.n} with a ${p.lv?'lower':'higher'}-level partner works too: the higher one is brought down to the lower one&rsquo;s level first.</p>`;
 const ab=document.getElementById('pcall'),vis=()=>[...out.querySelectorAll('details.pcr')].filter(d=>!d.hidden);ab.onclick=()=>{const ds=vis(),o=ds.some(d=>!d.open);ds.forEach(d=>d.open=o);ab.textContent=o?'Close all':'Open all'};
 const sb=document.getElementById('pcst');if(sb)sb.onclick=e=>{const bt=e.target.closest('button');if(!bt)return;const v=bt.dataset.v;out.querySelectorAll('details.pcr').forEach(d=>d.hidden=v!==''&&d.dataset.st!==v);
  sb.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===bt);x.setAttribute('aria-pressed',x===bt)});const ds=vis();out.querySelector('.pcsh').textContent=v===''?'':` (${ds.length} ${STN[+v]} shown)`;ab.textContent=ds.some(d=>!d.open)?'Open all':'Close all'}}
const MVD=[["Planet Destroyer","Mega","Nature","Attack","One Enemy",36,90.0,["Ebemon"],"+20% Power for each of Ebemon&rsquo;s ATK, DEF and SPD that is raised, at most +60% (the skill window shows 90+). Counted after the element bonus and before the floor bonus. It always acts last in the round. The damage calculator doesn&rsquo;t add the bonus.",""],["Brain Rupture","Mega","Machine","Attack","One Enemy",24,40.0,["Ebemon"],"Ebemon's second move. After the hit it takes every raised ATK, DEF and SPD off the foe and puts it on Ebemon, who keeps the longer duration; a stolen up first clears the same stat's down on him. An Amethyst Mandala ward blocks it.","debuff"],["Rust Breath", "Mega", "Fire", "Attack", "All Enemies", 66, 55.0, ["RustTyrannomon"], "Lowers each target's defense by 30% before the hit lands, so the same hit already does more.", "debuff"],["Megiddo Flame", "Mega", "Fire", "Attack", "All Enemies", 90, 95.0, ["Megidramon"], "x1.25 damage against Nature foes, on top of the usual Fire-beats-Nature bonus.", ""],["Der Blitz", "Mega", "Machine", "Attack", "One Enemy", 30, 90.0, ["Gundramon"], "Deals 30% more damage when the target's Defense is raised (more than one raise is still 30%; Guard doesn't count).", ""],["Diamond Storm", "Rookie", "None", "Attack", "All Enemies", 8, 15.0, ["Renamon"], "", ""],["Fox Tail Inferno", "Champion", "Fire", "Attack", "One Enemy", 12, 55.0, ["Kyubimon"], "", ""],["Talisman of Light", "Ultimate", "Darkness", "Attack", "One Enemy", 20, 75.0, ["Taomon"], "Removes one of the enemy's stat ups.", ""],["Amethyst Wind", "Mega", "None", "Attack", "All Enemies", 70, 85.0, ["Sakuyamon"], "", ""],["Amethyst Mandala", "Mega", "None", "Assist", "All Allies", 100, null, ["Sakuyamon MM"], "Cures your team's stat drops and status problems, then wards them: a ward blocks the next one.", "cure"],["Air Attack","Champion","Nature","Attack","One Enemy",8,40.0,["Unimon"],"",""],["Alias Fake","Mega","None","Assist","Self",26,null,["Diaboromon"],"Single-target attacks can&rsquo;t hit the user until it wears off: it wears off 1 time in 3 each round (never in the round it was cast), or at once when the user picks an interrupt. Can&rsquo;t be used again while active. Attacks on all foes still hit.","buff"],["Alien Ray","Ultimate","Machine","Attack","One Enemy",20,75.0,["Vademon"],"",""],["Anti-Confusion","Champion","None","Assist","One Ally",12,null,["Saberdramon"],"Removes confusion from one ally.","cure"],["Anti-Dote","Champion","None","Assist","One Ally",10,null,["Gururumon"],"Removes poison from one ally.","cure"],["Anti-Freeze","Champion","None","Assist","One Ally",12,null,["ShimaUnimon"],"Removes paralysis from one ally.","cure"],["Armor Aid","Mega","None","Assist","Self",20,null,[],"Raises the user&rsquo;s Defense by 50% for 5 rounds (this one and the next 4).","buff"],["Armor Coating","Champion","None","Assist","One Ally",10,null,["MudFrigimon"],"Raises one ally&rsquo;s Attack by 50% for 5 rounds (this one and the next 4).","buff"],["Banana Slip","Mega","None","Assist","All Enemies",60,null,["MetalEtemon"],"Removes the waiting Counter or Interrupt of every enemy. It can&rsquo;t be interrupted itself.",""],["Beast King Fist","Champion","None","Counter","One Enemy",12,30.0,["Leomon"],"Counter that sends back 1.5x the damage taken (rounded down). In the Darkweb 1x, against Blood Knights 0.75x, and 70% less against the charged attack of an endgame boss.",""],["Big Bang Boom","Ultimate","Machine","Attack","All Enemies",40,60.0,["Giromon"],"",""],["Black Pearl Shot","Rookie","None","Attack","One Enemy",4,40.0,["Syakomon"],"Normal damage, but the user&rsquo;s own Defense is halved for the rest of the round.",""],["Blaze Blast","Champion","Fire","Attack","One Enemy",10,50.0,["Tyrannomon"],"",""],["Blaze Buster","Champion","None","Assist","One Ally",10,null,["Flarerizamon"],"All of an ally&rsquo;s attacks become Fire until it wears off: it wears off 1 time in 3 each round (never in the round it was cast).","buff"],["Blind Attack","Mega","None","Assist","All",30,120.0,[],"Hits one random Digimon, ally or enemy.",""],["Pyro Blaster","Rookie","Fire","Attack","One Enemy",4,20.0,["Gabumon"],"",""],["Bolt Strike","Rookie","Water","Attack","One Enemy",6,20.0,["SnowGoburimon"],"",""],["Boom Bubble","Rookie","Nature","Attack","One Enemy",6,25.0,["Patamon"],"",""],["Brown Stinger","Champion","Nature","Attack","One Enemy",12,40.0,["Flymon","C-Seadramon"],"Poisons the target 2 times in 3. The poison lands first, so this same hit already gets the +10.","poison"],["Buffalo Breath","Champion","Darkness","Counter","One Enemy",10,45.0,["Raremon"],"Counter that always confuses the attacker (except enemies in boss battles).","confuse"],["Chaos Cannon","Mega","Machine","Attack","Random Enemy",40,50.0,[],"1 to 3 shots, each at a random enemy; every extra shot costs another 40 MP. Can&rsquo;t be countered or interrupted.",""],["Chrono Breaker","Champion","Machine","Interrupt","One Enemy",14,40.0,["Clockmon"],"Pushes the enemy's attack to the end of the turn.",""],["Concert Crush","Ultimate","None","Attack","One Enemy",18,55.0,["Etemon","MetalEtemon"],"Always seals the target&rsquo;s strongest techniques; the seal wears off 1 time in 3 each round.","seal"],["Coral Crusher","Champion","Water","Attack","One Enemy",12,40.0,["Gesomon"],"Lowers the target&rsquo;s Speed by 30% for 4 rounds (this one and the next 3). Always lands if the hit lands.","debuff"],["Crimson Claw","Champion","Darkness","Attack","One Enemy",18,70.0,["Devidramon"],"Passes your own confusion, poison or stun on to the enemy.","poison,confuse,stun"],["Crimson Flame","Mega","None","Assist","One Ally",100,null,["Phoenixmon"],"Brings one ally back at full HP, even if knocked out.","heal"],["Critical Blow","Mega","None","Attack","One Enemy",26,1.0,[],"Knocks out a foe that has 59 HP or less; otherwise it does nothing.",""],["Dark Shot","Ultimate","Machine","Attack","Random Enemy",20,80.0,["SkullGreymon"],"",""],["Darkness Aura","Mega","None","Assist","All Allies",24,null,["BeelStarmon"],"All of your team&rsquo;s attacks become Darkness until it wears off: it wears off 1 time in 3 each round (never in the round it was cast).","buff"],["Darkness Gear","Rookie","Machine","Attack","One Enemy",8,35.0,["Hagurumon"],"",""],["Darkness Ray","Champion","None","Assist","One Ally",10,null,["Darkrizamon"],"All of an ally&rsquo;s attacks become Darkness until it wears off: it wears off 1 time in 3 each round (never in the round it was cast).","buff"],["Darkness Wave","Ultimate","Darkness","Attack","One Enemy",30,60.0,["LadyDevimon"],"Poisons the target 1 time in 3. Up to +50% damage when the target&rsquo;s Attack is higher than the user&rsquo;s (as many % as it is higher).","poison"],["Darkside Attack","Ultimate","Machine","Attack","One Enemy",20,65.0,["Megadramon"],"The target can&rsquo;t recover HP for the rest of the round.",""],["Defensive Ray","Champion","None","Assist","One Ally",10,null,["Icemon"],"Raises one ally&rsquo;s Defense by 50% for 5 rounds (this one and the next 4).","buff"],["Demi Dart","Rookie","Darkness","Attack","One Enemy",8,30.0,["DemiDevimon"],"The target loses 4&ndash;7 MP.",""],["Destablizer Ray","Mega","None","Assist","All Enemies",54,null,[],"Lowers all enemies&rsquo; Defense by 30% for 4 rounds (this one and the next 3).","debuff"],["Digital Bomb","Ultimate","Machine","Attack","All Enemies",30,45.0,["Datamon"],"",""],["Double Impact","Mega","Machine","Attack","Random Enemy",60,90.0,["Beelzemon"],"Hits 2 random enemies.",""],["Duo ScissorClaw","Ultimate","None","Attack","All Enemies",60,40.0,["Okuwamon"],"Lowers each target's defense by 30% before the hit lands, so the same hit already does more.","debuff"],["Electric Shock","Rookie","Nature","Attack","One Enemy",8,35.0,["Betamon"],"",""],["Electro Thread","Rookie","Nature","Attack","One Enemy",8,35.0,["Kunemon"],"",""],["Electro-Shocker","Champion","Nature","Interrupt","One Enemy",12,45.0,["Kabuterimon"],"Interrupt: hits the foe right before it acts and cuts that attack to 60% of its ATK (its ATK stat isn&rsquo;t lowered). Against a big endgame boss it cuts the hit by 20%.",""],["Energetic Bomb","Ultimate","Machine","Counter","All Enemies",20,60.0,["MetalMamemon"],"Counter that hits every enemy instead of one.",""],["Energy Blast","Mega","Machine","Attack","All Enemies",60,75.0,["M-Seadramon"],"",""],["Energy Blast (Boss)","Mega","None","Attack","One Enemy",40,120.0,[],"",""],["E-Stun Blast","Rookie","Darkness","Attack","One Enemy",8,30.0,["Gazimon"],"Paralyzes the target 1 time in 3.","paralyze"],["Evil Charm","Champion","Darkness","Attack","One Enemy",12,40.0,["Bakemon"],"Confuses the target 2 times in 3 (enemies in boss battles can't be confused).","confuse"],["Evil Touch","Champion","Darkness","Attack","One Enemy",12,45.0,["Devimon"],"The target loses 13&ndash;20 MP.",""],["Evil Wind","Ultimate","Water","Attack","All Enemies",54,40.0,["MarineDevimon"],"Lowers all enemies&rsquo; Speed by 30% for 4 rounds (this one and the next 3). Always lands if the hit lands.","debuff"],["Fantasmic Bomb","Mega","Fire","Attack","All Enemies",84,85.0,[],"The element is random on every use.",""],["Fantasmic Ray","Mega","Machine","Attack","All Enemies",90,90.0,[],"The element is random on every use.",""],["Fire Blast","Champion","Fire","Attack","All Enemies",22,35.0,["D-Tyrannomon"],"",""],["Fire Blast II","Ultimate","Machine","Attack","One Enemy",20,75.0,["MetalTyrannomon"],"",""],["Fire Tornado","Mega","Light","Attack","All Enemies",80,90.0,["Magnadramon"],"",""],["Fireball","Champion","Fire","Attack","One Enemy",12,60.0,["Meramon"],"",""],["Fist of Fate","Champion","Light","Attack","One Enemy",10,55.0,["Angemon"],"",""],["Flame Bomber","Rookie","Fire","Attack","One Enemy",6,30.0,["Candlemon"],"",""],["Flaming Rocket","Champion","Fire","Attack","One Enemy",12,60.0,["Flamedramon"],"",""],["Flower Cannon","Ultimate","Nature","Attack","One Enemy",16,70.0,["Lillymon"],"",""],["Fly Bullet","Mega","Darkness","Attack","One Enemy",30,90.0,["BeelStarmon"],"1 hit in 10 does double damage.",""],["Fossil Bite","Champion","None","Attack","One Enemy",8,40.0,["Coelamon"],"",""],["Freeze Breath","Mega","Water","Attack","All Enemies",60,75.0,["M-Garurumon"],"",""],["Friendly Fire","Rookie","Fire","Attack","One Ally",4,35.0,["Tsukaimon"],"Attacks one of your own Digimon: it takes the damage and its confusion is cured.",""],["Full HP Cure","Mega","None","Assist","All Allies",130,null,["Seraphimon"],"Fully heals every ally in battle. Can't be used in PvP.","heal"],["Full Recovery","Ultimate","None","Assist","One Ally",55,null,["Panjyamon"],"Fully heals one ally (does not revive). Can't be used in PvP.","heal"],["Fungus Cruncher","Rookie","None","Assist","Self",8,null,["Mushroomon"],"Whoever hits the user gets poisoned; it wears off 1 time in 4 each round.","poison"],["GAIA Gear","Mega","None","Counter","One Enemy",48,136.0,[],"Counter only. Misses automatically if no counter is triggered.",""],["Garuru Cannon","Mega","Machine","Attack","All Enemies",80,90.0,["Omnimon"],"Missile barrage on all enemies.",""],["Giga Blaster","Ultimate","Machine","Attack","One Enemy",18,75.0,["MetalGreymon","C-WarGreymon"],"",""],["Giga Byte Wing","Ultimate","Machine","Attack","One Enemy",20,65.0,["Gigadramon"],"The target&rsquo;s ailments can&rsquo;t be cured for the rest of the round.",""],["Giga Cannon","Mega","Machine","Attack","Random Enemy",60,60.0,["Machinedramon"],"Spends all its MP on 1 hit at a random foe: 1 Power per MP spent, never below 60. Enemies (and everyone in PvP) spend at most 180 MP. Half Power against the boss in the Abyss, Miasma, Sanctum, Trinity, Zwart and Armageddon boss fights (2.1.0).",""],["GigaScissorClaw","Mega","Nature","Interrupt","One Enemy",40,60.0,["H-Kabuterimon"],"Interrupt: hits the foe right before it acts and cancels its action. In boss battles and PvP it blinds instead: that attack hits only 1 time in 4.",""],["Grisly Wing","Ultimate","Darkness","Attack","All Enemies",40,60.0,["Myotismon","V-Myotismon"],"",""],["Hail Storm","Rookie","Water","Attack","One Enemy",8,35.0,["SnowAgumon"],"",""],["Harpoon Torpedo","Champion","Machine","Attack","One Enemy",10,50.0,["Ikkakumon"],"",""],["Heart Break Hit","Ultimate","None","Assist","All",54,null,["WaruMonzaemon"],"Lowers Attack and Defense by 30% for 4 rounds on every Data Digimon in the battle, on both sides (your own too).","debuff"],["Heaven's Arrow","Ultimate","Light","Attack","One Enemy",16,70.0,["Angewomon"],"",""],["Horn Buster","Ultimate","None","Interrupt","One Enemy",20,65.0,["M-Kabuterimon"],"Interrupt: hits the foe right before it acts and cuts that attack to 30% of its ATK (its ATK stat isn&rsquo;t lowered). Against a big endgame boss it cuts the hit by 50%.",""],["Howling Blaster","Champion","Fire","Attack","One Enemy",12,55.0,["Garurumon"],"",""],["Howling Crusher","Mega","None","Attack","One Enemy",30,90.0,["SaberLeomon"],"Claw strike that cannot be countered.",""],["HP Recovery","Ultimate","None","Assist","All Allies",65,null,["MagnaAngemon"],"Heals every ally for 150 HP.","heal"],["HP Zapper","Mega","Machine","Attack","One Enemy",36,1.0,[],"Deals damage equal to half the target's remaining HP (rounded down).",""],["Hung on Death","Mega","None","Assist","One Ally",100,null,["Jijimon"],"Revives a fallen ally at full HP; it then takes no damage for the rest of the round (except from triggered Counters).","cure"],["Hydro Blaster","Champion","Water","Attack","One Enemy",10,50.0,["Shellmon"],"",""],["Hyper Cannon","Champion","Machine","Attack","One Enemy",10,50.0,["Tankmon"],"",""],["Hyper Flashing","Ultimate","None","Assist","All",54,null,["Digitamamon"],"Lowers Attack and Defense by 30% for 4 rounds on every Vaccine Digimon in the battle, on both sides (your own too).","debuff"],["Hyper Heat","Champion","Fire","Attack","One Enemy",10,45.0,["Cyclonemon"],"",""],["Ice Blast","Champion","Water","Attack","All Enemies",18,30.0,["Seadramon"],"",""],["Icicle Shot","Champion","Water","Attack","One Enemy",10,50.0,["Mojyamon","Jijimon"],"",""],["Inferno Missile","Mega","Machine","Attack","All Enemies",80,90.0,["Diaboromon"],"",""],["Invincibility","Ultimate","None","Assist","One Ally",20,null,["Meteormon"],"The ally takes no damage for the rest of the round, except from triggered Counters.","buff"],["Invisibility","Rookie","None","Assist","Self",8,null,["Dokunemon"],"Single-target attacks can&rsquo;t hit the user until it wears off: it wears off 1 time in 3 each round (never in the round it was cast), or at once when the user picks an interrupt. Can&rsquo;t be used again while active. Attacks on all foes still hit.","buff"],["Iron Drill Spin","Champion","Machine","Attack","One Enemy",10,50.0,["Drimogemon"],"",""],["Junk Chunker","Ultimate","Darkness","Attack","One Enemy",12,60.0,["Garbagemon"],"",""],["Karate Sweep","Mega","None","Attack","All Enemies",80,90.0,[],"",""],["Kongou","Mega","None","Assist","Self",16,null,["Baihumon"],"The user takes no damage for the rest of the round, except from triggered Counters.","buff"],["Left Hand","Mega","None","Attack","One Enemy",36,110.0,[],"",""],["Legendary Blade","Mega","None","Attack","All Enemies",70,80.0,["Gryphonmon"],"",""],["Life Shield","Rookie","None","Interrupt","One Enemy",6,null,["Goburimon"],"Interrupt: cuts the foe&rsquo;s attack to 60% of its ATK. The game text says it defends an ally; that part isn&rsquo;t confirmed. Against a big endgame boss it cuts the hit by 20%.",""],["Light Gun","Mega","None","Attack","One Enemy",60,140.0,[],"",""],["Lightning Blade","Ultimate","None","Attack","All Enemies",24,40.0,["Andromon","Seraphimon"],"",""],["Lightning Blast","Ultimate","Nature","Attack","One Enemy",20,80.0,["Raidramon"],"",""],["Lightning Paw","Champion","Light","Attack","One Enemy",10,50.0,["Gatomon","BlackGatomon"],"",""],["Lightning Spear","Ultimate","Nature","Attack","One Enemy",16,70.0,["MegaSeadramon"],"",""],["Magical Tail","Ultimate","None","Attack","One Enemy",18,75.0,["Piximon"],"",""],["Marching Fishes","Rookie","Water","Attack","One Enemy",6,30.0,["Gomamon"],"",""],["Mech Ray","Champion","None","Assist","One Ally",10,null,["N-Drimogemon"],"All of an ally&rsquo;s attacks become Machine until it wears off: it wears off 1 time in 3 each round (never in the round it was cast).","buff"],["Mega Bone Stick","Champion","None","Attack","All Enemies",14,25.0,["Apemon"],"",""],["Mega Fire","Mega","None","Attack","All Enemies",84,85.0,["I-dramon"],"",""],["Mega Heal","Champion","None","Assist","One Ally",30,null,["Piddomon"],"Heals one ally for 150 HP.","heal"],["Metal Fireball","Ultimate","Machine","Attack","All Enemies",32,50.0,["SkullMeramon"],"",""],["Meteor Stream","Champion","Fire","Counter","All Enemies",12,40.0,["Starmon"],"Counter that hits all enemies.",""],["Meteor Wing","Champion","Fire","Attack","All Enemies",18,30.0,["Birdramon"],"",""],["MP Destroyer","Ultimate","None","Interrupt","One Enemy",12,null,["Tekkamon"],"Interrupt: cuts the foe&rsquo;s attack to 30% of its ATK, and the user gains that move&rsquo;s MP cost. Against a big endgame boss it cuts the hit by 50%.","debuff"],["MP Magic","Ultimate","None","Interrupt","One Enemy",4,null,["BlueMeramon"],"Absorbs the MP the enemy spent on its move.",""],["Musical Fist","Ultimate","None","Attack","Random Enemy",12,75.0,["ShogunGekomon"],"Hits a random enemy. If that enemy&rsquo;s type beats the user&rsquo;s type (Data beats Vaccine, Vaccine beats Virus, Virus beats Data), the damage heals the enemy instead.",""],["Nature Hit Ray","Champion","None","Assist","One Ally",10,null,["MoriShellmon"],"All of an ally&rsquo;s attacks become Nature until it wears off: it wears off 1 time in 3 each round (never in the round it was cast).","buff"],["Necro Magic","Champion","None","Assist","Random Enemy",0,null,["Soulmon"],"Takes up to 100 MP from a knocked-out Digimon (the one with the most MP left). Needs a fallen Digimon.",""],["Needle Spray","Champion","Nature","Counter","One Enemy",10,45.0,["Togemon"],"Counter that always poisons the attacker.","poison"],["Needle Squall","Mega","Machine","Attack","All Enemies",80,85.0,["Pukumon"],"",""],["Ninja Flower","Ultimate","Nature","Attack","All Enemies",30,50.0,["Blossomon"],"",""],["NinjaKnifeThrow","Champion","None","Counter","One Enemy",10,45.0,["Ninjamon"],"Counter that deals 1.5x total damage.",""],["Nova Blast","Champion","Fire","Attack","One Enemy",12,55.0,["Greymon"],"",""],["Ocean Love","Mega","None","Attack","Random Enemy",30,70.0,["MarineAngemon"],"Hits a random enemy and seals its strongest techniques; the seal wears off 1 time in 3 each round.","seal"],["Panic Wave","Champion","None","Assist","One Ally",10,null,["P-Sukamon"],"Adds confusion to one ally's attacks. The buff is used up after the action in which it confuses a foe: a one-foe skill confuses that foe, a skill on several foes splits the chance between the foes it can still confuse (a foe it knocks out, one already confused or one that can't be confused doesn't count).","confuse"],["Parameter Patch","Champion","None","Assist","One Ally",12,null,["J-Mojyamon"],"Removes the lowered stats of one ally (it keeps its raised ones).","cure"],["Party Time","Champion","Darkness","Attack","One Enemy",10,40.0,["Nanimon","Numemon","Sukamon","Vegiemon"],"Attack power is 1.5x while you are poisoned.",""],["Pepper Breath","Rookie","Fire","Attack","One Enemy",8,35.0,["Agumon"],"",""],["Pit Pelter","Ultimate","Nature","Attack","All Enemies",40,55.0,["Cherrymon"],"",""],["Poison Ivy","Rookie","Nature","Attack","One Enemy",8,30.0,["Palmon"],"Poisons the target 1 time in 3.","poison"],["Poison Wave","Ultimate","None","Assist","One Ally",26,null,["WaruSeadramon"],"The ally&rsquo;s hits poison, and whoever hits the ally gets poisoned, until it wears off (it wears off 1 time in 3 each round (never in the round it was cast)). 2 times in 3 the ally is poisoned too.","poison"],["Poison Wing","Mega","Fire","Attack","One Enemy",40,120.0,["Kimeramon"],"",""],["Pretty Attack","Ultimate","None","Attack","One Enemy",20,60.0,["ExTyrannomon"],"Always seals the target&rsquo;s strongest techniques; the seal wears off 1 time in 3 each round.","seal"],["Protect Grenade","Champion","Machine","Attack","One Enemy",12,40.0,["Guardromon"],"Almost never misses.",""],["Pulse Blast","Champion","None","Attack","One Enemy",12,40.0,["Dolphmon","Chaosdramon"],"Lowers the target&rsquo;s Attack by 30% for 4 rounds (this one and the next 3). Always lands if the hit lands.","debuff"],["Pummel Peck","Champion","Machine","Attack","One Enemy",10,50.0,["Kiwimon"],"",""],["Pummel Whack","Champion","None","Counter","One Enemy",20,60.0,["Ogremon"],"Counter. When it&rsquo;s triggered, the attacking enemy pays its move&rsquo;s MP cost.",""],["Puppet Pummel","Mega","Machine","Attack","One Enemy",32,100.0,["Puppetmon"],"",""],["Rail Cannon","Mega","Machine","Attack","One Enemy",40,135.0,[],"Always strikes last in the turn.",""],["Rain of Pollen","Rookie","Nature","Attack","One Enemy",6,30.0,["Floramon"],"",""],["Recovery Power","Ultimate","None","Assist","All Allies",36,null,["Tinmon"],"Cures confusion, poison and stun on all allies.","cure"],["Reduction Ray","Mega","None","Assist","One Enemy",12,null,[],"Lowers one enemy&rsquo;s Attack by 30% for 4 rounds (this one and the next 3).","debuff"],["Re-Format","Ultimate","None","Assist","All Enemies",40,null,["Vermilimon"],"Removes every raised stat of all enemies.",""],["Re-Initilize","Champion","None","Assist","One Enemy",12,null,["Hyogamon"],"Removes every raised stat of one enemy.",""],["Reset Status","Mega","None","Assist","Self",32,null,[],"Cures the user&rsquo;s poison, paralysis, confusion and seal, and resets its raised and lowered stats.",""],["Right Hand","Mega","None","Attack","One Enemy",30,95.0,[],"",""],["Rock Fist","Rookie","None","Attack","One Enemy",8,40.0,["Gotsumon"],"",""],["Rose Spear","Mega","Nature","Attack","All Enemies",60,70.0,["Rosemon"],"",""],["RottenRainballs","Champion","None","Assist","One Ally",8,null,["RedVegiemon"],"Every hit of the ally poisons until it wears off: it wears off 1 time in 3 each round (never in the round it was cast).","poison"],["Royal Smasher","Ultimate","Nature","Attack","One Enemy",14,65.0,["Deramon"],"",""],["Sad Water Blast","Mega","Water","Attack","All Enemies",80,90.0,["Preciomon"],"",""],["Safety Spell","Mega","None","Assist","Self",18,null,[],"Raises the user&rsquo;s Defense by 50% for 5 rounds (this one and the next 4). The game text also says it hides the user; that part does nothing.","buff"],["S-Bone Crusher","Mega","None","Attack","All Enemies",70,80.0,["S-Mammothmon"],"",""],["Scissor Claw","Champion","None","Attack","One Enemy",12,40.0,["Kuwagamon"],"Lowers the target's defense by 30% before the hit lands, so the same hit already does more.","debuff"],["Scissor Magic","Rookie","None","Attack","One Enemy",6,30.0,["Crabmon"],"",""],["Shadow Scythe","Ultimate","Darkness","Attack","One Enemy",20,75.0,["Phantomon"],"If it knocks the target out, it strikes another random enemy for free (power 75), and again after every knock-out.",""],["Slamming Tusk","Champion","None","Attack","One Enemy",12,45.0,["Tuskmon"],"The user&rsquo;s Speed counts double for the turn order.",""],["Small HP Cure","Rookie","None","Assist","One Ally",12,null,["ClearAgumon"],"Heals one ally for 50 HP.","heal"],["Smiley Bomb","Ultimate","Machine","Counter","One Enemy",16,65.0,["Mamemon"],"Counter that deals 1.5x damage, minus 1.",""],["Smiley Warhead","Mega","Machine","Counter","All Enemies",40,80.0,["P-Mamemon"],"Counter that hits all enemies with power 120.",""],["Solar Ray","Champion","Machine","Attack","One Enemy",8,40.0,["Centarumon"],"",""],["Sonic Crusher","Champion","None","Attack","One Enemy",12,40.0,["Gekomon"],"Confuses the target 2 times in 3 (enemies in boss battles can't be confused).","confuse"],["Spinning Needle","Champion","Nature","Attack","One Enemy",10,45.0,["Airdramon"],"1.5x damage against an enemy waiting with an Interrupt.",""],["Spiral Saw","Rookie","None","Attack","One Enemy",8,35.0,["Gizamon"],"",""],["Spiral Twister","Rookie","Fire","Attack","One Enemy",6,25.0,["Biyomon"],"",""],["Spurting Ink","Champion","Water","Attack","One Enemy",10,50.0,["Octomon"],"",""],["S-Thunder Smack","Rookie","Nature","Attack","Random Enemy",6,35.0,["Elecmon"],"",""],["Strong Carapace","Champion","None","Attack","All Enemies",12,20.0,["Tortomon"],"",""],["Stun Bubble","Rookie","Water","Attack","One Enemy",8,30.0,["Otamamon"],"Confuses the target 1 time in 3 (enemies in boss battles can't be confused).","confuse"],["Stun Flame Shot","Champion","Fire","Attack","One Enemy",12,40.0,["Kokatorimon"],"Stuns the target 2 times in 3.","stun"],["Stun Punch","Mega","None","Counter","One Enemy",44,115.0,[],"Counter that always stuns the attacker.","stun"],["Stun Ray","Champion","None","Assist","One Ally",10,null,["SandYanmamon"],"Every hit of the ally paralyzes until it wears off: it wears off 1 time in 3 each round (never in the round it was cast).","stun"],["SubzeroIcePunch","Champion","Water","Attack","One Enemy",10,45.0,["Frigimon"],"Gains +5 power for each successive use.",""],["Super Shocker","Rookie","Nature","Attack","Random Enemy",6,25.0,["Tentomon","H-Kabuterimon"],"",""],["Super Slap","Rookie","None","Attack","One Enemy",6,30.0,["Penguinmon"],"",""],["Tail Blade","Ultimate","None","Counter","One Enemy",18,60.0,["Scorpiomon"],"Counter. While the user waits, single-target attacks on it miss half of the time.",""],["Tentacle Claw","Ultimate","None","Attack","One Enemy",16,70.0,["Dragomon"],"",""],["Terra Force","Mega","None","Attack","One Enemy",40,120.0,["WarGreymon"],"",""],["Thunder Ball","Champion","Nature","Counter","One Enemy",10,45.0,["Wizardmon"],"Counter that hits and stuns the Digimon that attacked.","stun"],["Thunder Ray","Champion","Nature","Attack","One Enemy",10,50.0,["Yanmamon"],"",""],["Tidal Wave","Ultimate","Water","Attack","All Enemies",60,40.0,["Whamon","MarineAngemon"],"Lowers all enemies&rsquo; Attack by 30% for 4 rounds (this one and the next 3). Always lands if the hit lands.","debuff"],["Titan Laser","Mega","Machine","Attack","All Enemies",90,96.0,[],"Laser on every enemy.",""],["Tomahawk Crunch","Mega","Machine","Attack","All Enemies",60,75.0,["Boltmon"],"",""],["Toy Flame","Rookie","None","Attack","One Enemy",6,30.0,["ToyAgumon"],"",""],["Transcend Sword","Mega","None","Attack","One Enemy",38,100.0,["Omnimon"],"Paralyzes the target 2 times in 3. 1.5x damage (150) against an enemy waiting with a Counter or an Interrupt.","paralyze"],["Trick or Treat","Ultimate","Nature","Attack","All Enemies",30,60.0,["Pumpkinmon"],"Hits all enemies with normal damage (the in-game text about defense is misleading), but the user&rsquo;s own Defense is halved for the rest of the round.",""],["Tri-Horn Attack","Ultimate","None","Attack","One Enemy",16,70.0,["Triceramon"],"",""],["Triple Forces","Champion","Darkness","Attack","All Enemies",18,30.0,["Deltamon"],"",""],["Trump Sword","Mega","None","Attack","One Enemy",30,90.0,["Pierrotmon"],"Can&rsquo;t be interrupted.",""],["Tubular Attack","Mega","None","Counter","All Enemies",56,95.0,[],"Counter that hits all enemies.",""],["Tusk Crusher","Ultimate","None","Attack","One Enemy",18,65.0,["Mammothmon"],"1.5x damage if the user was just hit by an enemy&rsquo;s Interrupt.",""],["Twig Tap","Champion","Nature","Attack","One Enemy",12,40.0,["Woodmon"],"Drains the target's HP.",""],["Vee Head Butt","Rookie","None","Attack","One Enemy",8,40.0,["Veemon"],"",""],["Venom Infusion","Mega","None","Interrupt","One Enemy",40,null,["V-Myotismon"],"Interrupt: 7 times in 8 it cancels the enemy&rsquo;s action. No effect when you use it in a boss battle.","stun"],["Virus Attack","Ultimate","None","Assist","All",54,null,["Monzaemon"],"Lowers Attack and Defense by 30% for 4 rounds on every Virus Digimon in the battle, on both sides (your own too).","debuff"],["V-Nova Blast","Champion","None","Attack","One Enemy",10,45.0,["Veedramon"],"1.5x damage against an enemy waiting with a Counter.",""],["Volcanic Strike","Champion","Fire","Attack","One Enemy",12,60.0,["Monochromon"],"",""],["Vulcan's Hammer","Ultimate","None","Attack","All Enemies",28,55.0,["Zudomon"],"",""],["V-Wing Blade","Ultimate","None","Attack","One Enemy",16,65.0,["AeroVeedramon","Phoenixmon"],"1.5x damage against an enemy waiting with a Counter or an Interrupt.",""],["Waking Dream","Rookie","Darkness","Attack","One Enemy",4,20.0,["Tapirmon"],"",""],["Water Ray","Champion","None","Assist","One Ally",10,null,["IceDevimon"],"All of an ally&rsquo;s attacks become Water until it wears off: it wears off 1 time in 3 each round (never in the round it was cast).","buff"],["Wing Blade","Ultimate","Nature","Interrupt","One Enemy",20,70.0,["Garudamon"],"Interrupts the enemy with a vacuum blade.",""],["Wolf Claw","Ultimate","None","Attack","One Enemy",16,70.0,["WereGarurumon"],"",""],["X-Scissor Claw","Mega","None","Attack","One Enemy",40,110.0,["GranKuwagamon"],"",""],["Zen Recovery","Ultimate","None","Assist","All Allies",40,null,["MasterTyrannomon"],"Removes the lowered stats of all allies.","cure"],["Zip Boom","Champion","None","Assist","One Ally",12,null,["Akatorimon"],"Raises one ally&rsquo;s Speed by 50% for 5 rounds (this one and the next 4).","buff"]];
if(REL('guilmon'))MVD.push(["Rock Breaker","Rookie","None","Attack","One Enemy",8,40.0,["Guilmon"],"",""],
 ["Plasma Blade","Champion","Nature","Attack","One Enemy",16,65.0,["Growlmon"],"",""],
 ["Radiation Blade","Ultimate","Machine","Attack","All Enemies",32,55.0,["WarGrowlmon"],"",""],
 ["Royal Saber","Mega","Light","Attack","One Enemy",40,120.0,["Gallantmon"],"",""],
 ["Quo Vadis","Mega","Light","Attack","One Enemy",40,120.0,["Gallantmon CM"],"Finisher: x2 damage on a foe under 15% HP (under 5% for bosses).",""],
 ["Crimson Overdrive","Mega","Fire","Assist","Self",40,null,["Gallantmon CM"],"Once per battle: its next 3 damaging hits do +20% damage, and it takes 20% less damage for 3 rounds. Gallantmon CM&rsquo;s own skill: only he can use it, DNA children don&rsquo;t inherit it and the Skill Teacher can&rsquo;t teach it.","buff"]);
// Lilithmon's moves (datamine 2026-12-29)
MVD.push(["Phantom Pain","Mega","Darkness","Attack","All Enemies",66,50.0,["Lilithmon"],"Each foe it hits gets 1 stack of Rot (3 at most): at the end of each round it loses 4% of its max HP per stack (bosses 1%, at most 10 HP per stack). Guarding, items that cure poison, paralysis or confusion, and Amethyst Mandala remove it.",""],
 ["Nazar Nail","Mega","Darkness","Counter","One Enemy",40,90.0,["Lilithmon"],"+15% Power for each stack of Rot the target already has. It adds 1 stack of Rot, but only when it answers a hit.",""]);
// Mastemon's moves (2.4.0 patch notes and dw2o.cc/drops/mastemon)
MVD.push(["Chaos Degradation","Mega","Light","Attack","All Enemies",76,85.0,["Mastemon"],"Hits each foe with Light or Darkness, whichever hurts it more. Only Mastemon can use it: DNA doesn&rsquo;t pass it on and the Skill Teacher can&rsquo;t teach it.",""],
 ["X-Aura","Mega","None","Assist","All Allies",60,null,["Mastemon"],"For 3 rounds your team deals 20% more damage and heals 8% of max HP at the end of each round. Only Mastemon can use it: DNA doesn&rsquo;t pass it on and the Skill Teacher can&rsquo;t teach it.","buff,heal"]);
// Terriermon line's own moves (moves_full datamine 2026-12-20)
if(REL('terriermon'))MVD.push(["Terrier Tornado","Rookie","Nature","Attack","All Enemies",8,20.0,["Terriermon"],"",""],
 ["Dumdum Uppercut","Champion","Machine","Attack","One Enemy",14,50.0,["Gargomon"],"Lowers the target&rsquo;s ATK by 30% for this round and the next 3.","debuff"],
 ["Golden Triangle","Ultimate","Nature","Attack","One Enemy",22,70.0,["Rapidmon"],"1.25x damage on Machine Digimon. Half of the time the target can&rsquo;t recover HP for 2 rounds.",""],
 ["Burst Shot","Mega","Fire","Attack","One Enemy",40,70.0,["MegaGargomon"],"Hits twice for the same damage (the Power shown is for one hit). Always acts last in the round, and the user loses its next turn. Only MegaGargomon can use it.",""],
 ["Giant Missile","Mega","Fire","Attack","All Enemies",90,90.0,["MegaGargomon"],"",""]);
// fusion Digimon's own moves (fusion_2026-12-12): Chaosdramon and Armageddemon get a new one, the others keep their base's
MVD.push(["Ultimate Flare","Mega","Darkness","Attack","All Enemies",60,90.0,["Armageddemon"],"",""]);
// the wild-form moves of Baihumon, Omnimon and Diaboromon (renamed in 2.1.2; moves_full datamine): learned at once when the Digimon digivolves into that Mega
MVD.push(["Bronze Cannon","Mega","Machine","Attack","All Enemies",80,90.0,["Baihumon"],"Called Shitenouken before 2.1.2.",""],["Iron Claws","Mega","Machine","Attack","One Enemy",40,120.0,["Baihumon"],"Called Tiger Claw before 2.1.2.",""],["Omega Heal","Mega","None","Assist","One Ally",40,null,["Omnimon"],"Heals one ally for 200 HP. Called Royal Heal before 2.1.2.","heal"],["Paradise Lost","Mega","Darkness","Attack","One Enemy",40,120.0,["Diaboromon"],"Called Web Wrecker before 2.1.2.",""]);
[['Royal Saber','C-Gallantmon'],['Terra Force','C-WarGreymon'],['Trump Sword','C-Pierrotmon'],['Energy Blast','C-Seadramon'],['Chaos Cannon','Chaosdramon'],['Transcend Sword','Omnimon Zwart']].forEach(([m,n])=>{const r=MVD.find(r=>r[0]===m);if(r&&!r[7].includes(n))r[7].push(n)});
{const r=MVD.find(r=>r[0]==='Chaos Cannon');if(r)r[8]='1 to 3 shots at random enemies; after a knockout the next shot picks another enemy.'}
// moves renamed to the game's own spelling; saved data with the old names is translated on load
const MVREN={'BlackPearl Shot':'Black Pearl Shot','Blue Blaster':'Pyro Blaster','Safety Sphere':'Safety Spell','Destabilizer Ray':'Destablizer Ray','Re-Initialize':'Re-Initilize'},MVFIX=m=>MVREN[m]||m;

/* ---- Growth grades (HP, MP, Attack, Defense, Speed) per species. A grows best, C least.
   Source: growth_grades.csv (guide; BlackGatomon, LadyDevimon, Beelzemon, BeelStarmon from the developer). Rookies from the second growth table (High = A, Normal = B, Low = C). ---- */
const GROWRAW={'C-WarGreymon':'ABAAA','C-Pierrotmon':'BAAAA','C-Seadramon':'AABAA','Chaosdramon':'BBAAA','Omnimon Zwart':'ABAAA','Armageddemon':'BAABA','Mastemon':'BABCB',...(REL('guilmon')?{'C-Gallantmon':'ABAAA','Guilmon':'BCBAB','Growlmon':'BCBAB','WarGrowlmon':'BCBAB','Gallantmon':'BCBAB','Gallantmon CM':'AAAAA'}:{}),...(REL('terriermon')?{'Terriermon':'BCBAB','Gargomon':'ABCBB','Rapidmon':'ABCBB','MegaGargomon':'BCAAC'}:{}),'Greymon':'BCBAB','Devimon':'CBABB','Airdramon':'BCBBA','Tyrannomon':'BBBBB','Meramon':'BBABC','Seadramon':'BACBB','Numemon':'CBACB','MetalGreymon':'BCBAB','Mamemon':'ACBBB','Monzaemon':'ABBBC','Kabuterimon':'CBABB','Angemon':'ABCBB','Birdramon':'BCBBA','Garurumon':'ABBBC','Frigimon':'ABBBC','Whamon':'ABCBB','Vegiemon':'CAABC','SkullGreymon':'CCABB','MetalMamemon':'ACBBB','Vademon':'CBACB','Unimon':'ABBBC','Ogremon':'CBABB','Shellmon':'BACBB','Centarumon':'BBBAC','Bakemon':'CBABB','Drimogemon':'BBBAC','Sukamon':'CBACB','Andromon':'ABCBB','Giromon':'ABCBB','Etemon':'CBABB','Monochromon':'BBBBB','Leomon':'ABCBB','Coelamon':'BACBB','Kokatorimon':'BBBCA','Kuwagamon':'CBACA','Mojyamon':'ABBBC','Nanimon':'CBABB','Megadramon':'CCABB','Piximon':'BBBCA','Digitamamon':'ACBBB','Ninjamon':'ACBBB','Phoenixmon':'BCBBA','HerculesKabuterimon':'CBABB','MegaSeadramon':'BACBB','Panjyamon':'ABCBB','Gigadramon':'CCABB','MetalEtemon':'CBABB','Myotismon':'CBABB','Yanmamon':'CBBBA','Flarerizamon':'BBBBB','WaruMonzaemon':'CBABB','Hyogamon':'CBABB','P-Sukamon':'CBACB','ShimaUnimon':'ABBBC','Tankmon':'BBABC','RedVegiemon':'CAABC','J-Mojyamon':'BBBAC','NiseDrimogemon':'BBBAC','MudFrigimon':'BBBAC','Piddomon':'ABCBB','Vermilimon':'BBBBB','Tekkamon':'CBABB','MoriShellmon':'BACBB','Guardromon':'CBACB','Icemon':'BBBAC','Akatorimon':'BBBCA','IceDevimon':'CBABB','Darkrizamon':'CCABB','SandYanmamon':'BBAAA','BlueMeramon':'BBABC','Gururumon':'ABBBC','Saberdramon':'BCBBA','Soulmon':'CCABB','Gekomon':'CAACB','WaruSeadramon':'CAACB','Meteormon':'BBBAC','Machinedramon':'CCABB','Jijimon':'ABBBC','ShogunGekomon':'CAACB','Cherrymon':'CAABC','Tinmon':'BBABC','MasterTyrannomon':'BCBAB','Veedramon':'BCBBA','DarkTyrannomon':'CCABB','Cyclonemon':'CCABB','Devidramon':'CCABB','Tuskmon':'CCABB','Flymon':'CBACA','Deltamon':'CCABB','Raremon':'CBACB','MetalTyrannomon':'CCABB','Datamon':'CBACB','ExTyrannomon':'CCABB','Clockmon':'BBABC','Rosemon':'CABBB','Flamedramon':'BCBBA','Raidramon':'BCBBA','Imperialdramon':'BCBBA','Baihumon':'BBBAC','Omnimon':'BCBAB','Diaboromon':'CBACA','AeroVeedramon':'BCBBA','MegaKabuterimon':'CBABB','WereGarurumon':'ABBBC','Togemon':'CABBB','Zudomon':'ABCBB','Lillymon':'CABBB','Garudamon':'BCBBA','SkullMeramon':'BBABC','Boltmon':'BBABC','Deramon':'BBBCA','Gryphonmon':'BBBCA','Wizardmon':'ACBBB','PrinceMamemon':'ACBBB','MetalGarurumon':'BBBAC','Kiwimon':'BBBCA','Starmon':'ACBBB','Blossomon':'CABBB','Pumpkinmon':'CABBB','Scorpiomon':'BACBB','Triceramon':'BBBBB','MetalSeadramon':'BACBB','SaberLeomon':'ACBBB','Apemon':'ABBBC','Tortomon':'ABCBB','Ikkakumon':'ABCBB','Dolphmon':'ABCBB','MagnaAngemon':'ABCBB','Mammothmon':'ABBBC','WarGreymon':'BCBAB','Seraphimon':'ABCBB','SkullMammothmon':'ABBBC','MarineAngemon':'ABCBB','Gesomon':'CAACB','Octomon':'CAACB','Woodmon':'CAABC','Phantomon':'CBABB','MarineDevimon':'CAACB','Dragomon':'CAACB','Okuwamon':'CBACA','Garbagemon':'CBACB','Piedmon':'CBABB','Pukumon':'CAACB','GranKuwagamon':'CBACA','Puppetmon':'CAABC','Preciomon':'BACBB','Gatomon':'ABCBB','Angewomon':'ABCBB','Magnadramon':'ABCBB','VenomMyotismon':'CBABB','Kimeramon':'AAAAA','BlackGatomon':'CABCA','LadyDevimon':'CBABB','Beelzemon':'CBACA','BeelStarmon':'BAACC','Lilithmon':'CAACB','Renamon':'CAACB','Kyubimon':'CAACB','Taomon':'CABBB','Sakuyamon':'CAACB','Sakuyamon MM':'BABBA','Gundramon':'CCABB','Megidramon':'CCABB','RustTyrannomon':'ACACC','Ebemon':'BABBC','Agumon':'BCBAB','Betamon':'CCABB','Biyomon':'BCBBA','Candlemon':'BBABC','ClearAgumon':'ABCBB','Crabmon':'BACBB','DemiDevimon':'CBABB','Dokunemon':'CBACA','Elecmon':'BBBBB','Floramon':'BBBCA','Gabumon':'BBBAC','Gazimon':'CBABB','Gizamon':'CCABB','Goburimon':'CBABB','Gomamon':'ABCBB','Gotsumon':'BBBAC','Hagurumon':'CBACB','Kunemon':'CBACA','Mushroomon':'CAABC','Otamamon':'CAACB','Palmon':'CABBB','Patamon':'ACBBB','Penguinmon':'ABCBB','SnowAgumon':'ABBBC','SnowGoburimon':'CBABB','Syakomon':'CAACB','Tapirmon':'ABBBC','Tentomon':'CBABB','ToyAgumon':'ABCBB','Tsukaimon':'CBABB','Veemon':'BCBBA'};
let GROWK=null;
// growth grades for a Digimon (any spelling) -> 'BCBAB' or null
function growOf(n){if(!GROWK){GROWK={};for(const k in GROWRAW)GROWK[KEY(PROP[k.toLowerCase()]||k)]=GROWRAW[k]}return GROWK[KEY(PROP[String(n).toLowerCase()]||n)]||null}
const GRSTAT=['HP','MP','Attack','Defense','Speed'],GRSH=['HP','MP','ATK','DEF','SPD'];
const grScore=g=>[...g].reduce((s,c)=>s+(c=='A'?2:c=='B'?1:0),0);

const MR=['Rookie','Champion','Ultimate','Mega'],MA={'V-Myotismon':'VenomMyotismon'};
const isBoss=r=>!r[7].length||r[7].every(n=>n=='Kimeramon'),MVP=MVD.filter(r=>!isBoss(r)),MVB=MVD.filter(isBoss);
const mvt=n=>{const a=MA[n]||n,v=dty(a);return v==null?'':'t'+v};
const MS={r:new Set(),k:new Set(),e:new Set(),q:'',s:'',d:'',sort:'r',dir:1};
// filters and sort are remembered in this browser
try{const o=JSON.parse(localStorage.getItem('dw2-mvf')||'null');if(o){['r','k','e'].forEach(k=>(o[k]||[]).forEach(v=>MS[k].add(v)));['q','s','d','sort'].forEach(k=>{if(typeof o[k]=='string')MS[k]=o[k]});if(o.dir===1||o.dir===-1)MS.dir=o.dir}}catch(e){}
const mvSave=()=>{try{localStorage.setItem('dw2-mvf',JSON.stringify({r:[...MS.r],k:[...MS.k],e:[...MS.e],q:MS.q,s:MS.s,d:MS.d,sort:MS.sort,dir:MS.dir}))}catch(e){}};
const EL=[['poison','Poison'],['confuse','Confusion'],['stun','Stun'],['paralyze','Paralysis'],['seal','Seal'],['debuff','Debuff'],['buff','Buff'],['heal','Heal'],['cure','Cure status']];
function mvBtns(id,arr,set){const b=document.getElementById(id);b.innerHTML=arr.map(a=>`<button class="pill${set.has(a[0])?' on':''}" data-v="${a[0]}">${a[1]}</button>`).join('');b.onclick=e=>{const v=e.target.dataset&&e.target.dataset.v;if(!v)return;set.has(v)?set.delete(v):set.add(v);mvRender()}}
function mvRender(){
 mvBtns('mvst',MR.map(x=>[x,x]),MS.r);mvBtns('mvk',['Attack','Counter','Interrupt','Assist'].map(x=>[x,x]),MS.k);mvBtns('mve',EL,MS.e);
 const q=MS.q.toLowerCase();
 let rows=MVD.filter(r=>!isBoss(r)&&(!MS.r.size||MS.r.has(r[1]))&&(!MS.k.size||MS.k.has(r[3]))&&(!MS.s||r[2]==MS.s)&&(!MS.d||r[7].includes(MS.d))&&(!MS.e.size||[...MS.e].some(t=>r[9].split(',').includes(t)))&&(!q||[r[0],r[2],r[3],r[4],r[8]||'',...r[7],...r[7].map(ALTN),ALTN(r[0]),...r[9].split(',').map(t=>(EL.find(x=>x[0]==t)||[0,''])[1])].some(x=>x&&String(x).toLowerCase().includes(q))));
 const KO=['Attack','Counter','Interrupt','Assist'],SO=['Fire','Water','Nature','Machine','Darkness','Light','None'];
 const key={r:r=>MR.indexOf(r[1]),m:r=>r[0].toLowerCase(),p:r=>r[6]==null?-1:r[6],c:r=>r[5],k:r=>KO.indexOf(r[3]),s:r=>SO.indexOf(r[2]),t:r=>r[4],l:r=>(r[7][0]||'~').toLowerCase(),e:r=>(r[8]||'~~').toLowerCase()};
 const f=key[MS.sort];rows=rows.slice().sort((a,b)=>{const x=f(a),y=f(b);return (x<y?-1:x>y?1:(MR.indexOf(a[1])-MR.indexOf(b[1])||a[0].localeCompare(b[0])))*MS.dir});
 const H=[['m','Move'],['r','Stage'],['k','Kind'],['s','Specialty'],['t','Target'],['c','MP'],['p','Power'],['l','Learned by'],['e','Special effect']];
 const ar=k=>`<span class="sar">${MS.sort==k?(MS.dir>0?'\u25B2':'\u25BC'):'\u21C5'}</span>`;
 const tg={poison:'Poison',confuse:'Confusion',stun:'Stun',paralyze:'Paralysis',seal:'Seal'};
 document.getElementById('mvt').innerHTML='<thead><tr>'+H.map(h=>`<th data-s="${h[0]}" class="${MS.sort==h[0]?'on':''}" title="Sort by ${h[1]}">${h[1]}${ar(h[0])}</th>`).join('')+'</tr></thead><tbody>'+rows.map(r=>{
  const lr=r[7].length?r[7].map(n=>`<span class="${mvt(n)}" data-d="${n}">${n}</span>`).join(', '):'<small>Unknown (boss/wild only)</small>';
  const tags=r[9].split(',').filter(t=>tg[t]).map(t=>`<span class="tag">${tg[t]}</span>`).join('');
  const spc=r[2]&&r[2]!='None'?`<span class="spc" style="--c:${EC[r[2]]}">${r[2]}</span>`:'<span class="mnone">None</span>';
  return `<tr><td class="n" data-l="Move">${r[0]}</td><td class="c" data-l="Stage"><span class="stg s${MR.indexOf(r[1])}">${r[1]}</span></td><td class="c" data-l="Kind"><span class="kd k${KO.indexOf(r[3])}">${r[3]}</span></td><td class="c" data-l="Specialty">${spc}</td><td class="c" data-l="Target">${r[4]}</td><td class="c" data-l="MP">${r[5]}</td><td class="c" data-l="Power">${r[6]==null?'&ndash;':'<b>'+r[6]+'</b>'}</td><td class="ln" data-l="Learned by">${lr}</td><td class="fx" data-l="Effect">${r[8]||'<small>Plain damage</small>'}${tags}</td></tr>`}).join('')+'</tbody>';
 const act=[...[...MS.r].map(v=>['r',v,v]),...[...MS.k].map(v=>['k',v,v]),...[...MS.e].map(v=>['e',v,(EL.find(x=>x[0]==v)||[0,v])[1]]),...(MS.s?[['s',MS.s,MS.s+' moves']]:[]),...(MS.q?[['q',MS.q,'“'+MS.q+'”']]:[]),...(MS.d?[['d',MS.d,'Learned by '+MS.d]]:[])];
 document.getElementById('mvc').innerHTML=`<span class="mvn"><b>${rows.length}</b> of ${MVP.length} moves</span>`+(act.length?act.map(a=>`<button type="button" class="mvx" data-x="${a[0]}" data-v="${a[1].replace(/"/g,'&quot;')}" aria-label="Remove filter ${a[2].replace(/"/g,'&quot;')}">${a[2]} <span aria-hidden="true">✕</span></button>`).join('')+'<button type="button" class="mvx clr" data-x="all">Clear all</button>':'');
 mvSave();
 document.getElementById('mvbt').textContent='Boss and wild-only moves ('+MVB.length+')';
 document.getElementById('mvbl').innerHTML=MVB.slice().sort((a,b)=>MR.indexOf(a[1])-MR.indexOf(b[1])||a[0].localeCompare(b[0])).map(r=>`<div class="mvbr"><b>${r[0]}</b> <span class="dp">${r[1]}</span> <span class="dp">${r[3]}</span> ${r[2]!='None'?'<span class="dp">'+r[2]+'</span> ':''}<span class="m">${r[5]} MP &middot; ${r[6]==null?'no listed power':r[6]+' power'} &middot; ${r[4]}</span>${r[8]?'<br><small>'+r[8]+'</small>':''}</div>`).join('');
}
document.getElementById('mvt').onclick=e=>{const t=e.target.closest('th[data-s]')||e.target;if(t.dataset&&t.dataset.s){if(MS.sort==t.dataset.s)MS.dir=-MS.dir;else{MS.sort=t.dataset.s;MS.dir=['r','m','k','s','t','l','e'].includes(t.dataset.s)?1:-1}mvRender()}else if(t.dataset&&t.dataset.d){MS.d=t.dataset.d;mvRender()}};
document.getElementById('mvc').onclick=e=>{const b=e.target.closest('button[data-x]');if(!b)return;const x=b.dataset.x,v=b.dataset.v;
 if(x=='all'){mvReset();return}if(x=='r'||x=='k'||x=='e')MS[x].delete(v);if(x=='s'){MS.s='';document.getElementById('mvs').value=''}if(x=='q'){MS.q='';mvq.value=''}if(x=='d')MS.d='';mvRender()};
const mvq=document.getElementById('mvq');mvq.value=MS.q;mvq.oninput=()=>{MS.q=mvq.value.trim();mvRender()};setTimeout(()=>{document.getElementById('mvs').value=MS.s},0);
document.getElementById('mvs').onchange=e=>{MS.s=e.target.value;mvRender()};
/* ---- Damage Formula tab: tables and calculator (runs once the specialty data below has loaded) ---- */
setTimeout(()=>{try{const T=['Vaccine','Data','Virus'],tc=t=>`<span class="tchip t${t}">${T[t]}</span>`;
 const BEAT=[2,0,1],LOSE=[1,2,0];// type t beats BEAT[t] and loses to LOSE[t]
 document.getElementById('dtyp').innerHTML=[0,1,2].map(t=>`<tr><td>${tc(t)}</td><td>${tc(BEAT[t])}</td><td>${tc(LOSE[t])}</td></tr>`).join('');
 const sp=n=>`<span class="spc" style="--c:${EC[n]}">${n}</span>`;
 document.getElementById('dspc').innerHTML=SPC.map(n=>`<tr><td>${sp(n)}</td><td>${SWK[n].map(sp).join(' ')} moves</td><td>${SRS[n].map(sp).join(' ')} moves</td></tr>`).join('')+'<tr><td><span class="spc" style="--c:var(--mut)">None</span></td><td colspan="2">Takes &times;1.0 from every element</td></tr>';
 const g=id=>document.getElementById(id),num=(id,d)=>{const v=parseFloat(g(id).value);return isFinite(v)&&v>=0?v:d};
 const f2=m=>`<b class="${m>1.0001?'up':m<0.9999?'dn':'nt'}">&times;${(Math.round(m*100)/100).toFixed(2)}</b>`;
 // the game's own rule (DW2 Online 1.4.1), rounding down at every step:
 // Attack' = Attack x Type, Power' = Power x Specialty x Floor (move's element), Defense' = Defense x Guard x Floor (target's specialty)
 // Der Blitz on a raised Defense: Power x1.3 first, rounded down (90 -> 117), before Specialty (datamine 2026-12-29)
 // damage = Attack' x Power' / (2 x Defense'), +10 if the target is poisoned. Floors only ever give x1.2.
 const calc=()=>{const P=num('dcp',0),A=num('dca',0),D=Math.max(1,num('dcd',1)),yt=+g('dcyt').value,tt=+g('dctt').value,me=g('dcme').value,ts=g('dcts').value,fl=g('dcfl').value,gd=g('dcgd')&&g('dcgd').checked,po=g('dcpo')&&g('dcpo').checked,db=g('dcdb')&&g('dcdb').checked,dbm=db?1.3:1;
  const ty=BEAT[yt]===tt?1.2:BEAT[tt]===yt?0.8:1,sv=eMul(me,ts),fm=fl&&me!='None'&&fl===me?1.2:1,ft=fl&&ts!='None'&&fl===ts?1.2:1,gm=gd?1.5:1;
  const A1=Math.floor(A*ty),P0=db?Math.floor(P*130/100):P,P1=Math.floor(Math.floor(P0*sv)*fm),D1=Math.max(1,Math.floor(Math.floor(D*gm)*ft));
  const dmg=Math.floor(A1*P1/(2*D1))+(po?10:0),base=Math.floor(Math.floor(A)*Math.floor(P)/(2*Math.max(1,Math.floor(D))))+(po?10:0),m=ty*sv*fm*dbm/(gm*ft);
  g('dcr').innerHTML=`<span><span class="big">${dmg.toLocaleString()}</span> damage</span><small>${base?`With no bonuses it would be ${base.toLocaleString()}, so this is ${f2(m)}`:'Enter a Power and Attack to see the result'}</small><div class="dbr"><span>Attack&prime; ${A1} (type ${f2(ty)})</span><span>Power&prime; ${P1} (${db?`Der Blitz ${f2(1.3)}, `:''}specialty ${f2(sv)}, floor ${f2(fm)})</span><span>Defense&prime; ${D1} (guard ${f2(gm)}, floor ${f2(ft)})</span>${po?'<span>Poisoned +10</span>':''}</div>`};
 document.querySelectorAll('#dmgbox .dcalc input,#dmgbox .dcalc select').forEach(e=>{e.addEventListener('input',calc);e.addEventListener('change',calc)});calc();
}catch(e){console.error('damage formula',e)}},0);
function mvReset(){MS.r.clear();MS.k.clear();MS.e.clear();MS.q='';MS.s='';MS.d='';MS.sort='r';MS.dir=1;mvq.value='';document.getElementById('mvs').value='';mvRender()}
function showMv(){setTop('mv');mvRender()}
const SPC=['Fire','Water','Nature','Machine','Darkness','Light'],EC={"Fire": "#e8643a", "Water": "#3b8fe0", "Nature": "#3fa55b", "Machine": "#8a94a6", "Darkness": "#8e5bd0", "Light": "#d9a521"};
// target's specialty -> move elements that hit it x1.2 (SWK) / x0.8 (SRS). Game rule (2.1.0 exe): the 5-way cycle, plus Light and Darkness
// hit each other x1.2, and Light vs Light and Darkness vs Darkness are x0.8 (Darkness vs Darkness was x1.0 before 2.1.0)
const SWK={Darkness:['Machine','Light'],Fire:['Water'],Nature:['Fire'],Machine:['Nature'],Water:['Darkness'],Light:['Darkness']},SRS={Fire:['Darkness'],Machine:['Fire'],Water:['Machine'],Darkness:['Nature','Darkness'],Nature:['Water'],Light:['Light']};
const eMul=(me,ts)=>!me||!ts||me=='None'||ts=='None'?1:(SWK[ts]||[]).includes(me)?1.2:(SRS[ts]||[]).includes(me)?0.8:1;
const PWMAX=Math.max(1,...MVD.map(r=>r[6]||0));
const SPD={Light:"Patamon,Angemon,Piddomon,MagnaAngemon,Seraphimon,Gatomon,Angewomon,Magnadramon".split(","),None:"MasterTyrannomon,AeroVeedramon,Airdramon,Baihumon,Centarumon,C-WarGreymon,Elecmon,Gabumon,Gizamon,Greymon,Guardian-Vaccine,Gururumon,Jijimon,Left Hand,Agumon,Apemon,Betamon,ClearAgumon,Cyclonemon,Etemon,Garurumon,Gazimon,Goburimon,Guardian-Data,Guardian-Virus,I-dramon,J-Mojyamon,Leomon,Mammothmon,Monochromon,MudFrigimon,Omnimon,Overlord GAIA (2),Piximon,Right Hand,SaberLeomon,ShimaUnimon,ToyAgumon,Tuskmon,Unimon,Veedramon,Vermilimon,WereGarurumon,Mojyamon,Monzaemon,Nanimon,Ogremon,Overlord GAIA,Panjyamon,Raidramon,Saberdramon,Starmon,Triceramon,Tyrannomon,Vademon,Veemon,WarGreymon,Renamon,Sakuyamon,Sakuyamon MM".split(","),Water:"Coelamon,C-Seadramon,Dragomon,Gekomon,Gomamon,IceDevimon,Ikkakumon,MarineDevimon,Octomon,Penguinmon,Pukumon,Seadramon,ShogunGekomon,SnowGoburimon,Tortomon,Whamon,Crabmon,Dolphmon,Frigimon,Gesomon,Hyogamon,Icemon,MarineAngemon,MegaSeadramon,Otamamon,Preciomon,Scorpiomon,Shellmon,SnowAgumon,Syakomon,WaruSeadramon,Zudomon".split(","),Nature:"Akatorimon,Blossomon,Deramon,Floramon,Garudamon,Gryphonmon,Kabuterimon,Kokatorimon,Kuwagamon,M-Kabuterimon,Mushroomon,Okuwamon,Phoenixmon,RedVegiemon,SandYanmamon,Togemon,Woodmon,Biyomon,Cherrymon,Dokunemon,Flymon,GranKuwagamon,H-Kabuterimon,Kiwimon,Kunemon,Lillymon,MoriShellmon,Ninjamon,Palmon,Puppetmon,Rosemon,Tentomon,Vegiemon,Yanmamon".split(","),Machine:"P-Sukamon,Gundramon,RustTyrannomon,Ebemon,Andromon,Clockmon,Drimogemon,Giromon,Guardromon,Mamemon,Megadramon,MetalGreymon,MetalTyrannomon,M-Garurumon,N-Drimogemon,Tankmon,Tinmon,Boltmon,Datamon,Gigadramon,Gotsumon,Hagurumon,MetalEtemon,MetalMamemon,Meteormon,M-Seadramon,P-Mamemon,Tekkamon".split(","),Fire:"Birdramon,Candlemon,Flarerizamon,SkullMeramon,BlueMeramon,Flamedramon,Meramon,Kyubimon".split(","),Darkness:"Megidramon,Bakemon,C-Pierrotmon,Deltamon,Devidramon,Diaboromon,D-Tyrannomon,Garbagemon,Machinedramon,NeoCrimson,Phantomon,Raremon,S-Mammothmon,Sukamon,Tsukaimon,WaruMonzaemon,ChaosLord,Darkrizamon,DemiDevimon,Devimon,Digitamamon,ExTyrannomon,Kimeramon,Myotismon,Numemon,Pierrotmon,Pumpkinmon,SkullGreymon,Soulmon,Tapirmon,V-Myotismon,Wizardmon,BlackGatomon,LadyDevimon,Beelzemon,BeelStarmon,Lilithmon,Taomon".split(',')};
if(REL('guilmon')){SPD.Fire.push('Guilmon','Growlmon');SPD.Light.push('Gallantmon','Gallantmon CM');SPD.Machine.push('WarGrowlmon');SPD.Darkness.push('C-Gallantmon')}
if(REL('terriermon')){SPD.None.push('Terriermon','Gargomon');SPD.Machine.push('Rapidmon','MegaGargomon')}
SPD.Light.push(...Object.keys(JOG));SPD.Darkness.push('Chaosdramon','Armageddemon');SPD.None.push('Omnimon Zwart');
const SPO={};Object.keys(SPD).forEach(s=>SPD[s].forEach(n=>SPO[n.toLowerCase()]=[n,s]));
const WS={r:new Set(),aoe:false,open:new Set()};
const wkn=n=>`<span class="${mvt(n)}"><b>${n}</b></span>`,chip=e=>`<span class="chip" style="background:${EC[e]}">${e}</span>`;
const WTAG={poison:'Poison',confuse:'Confusion',stun:'Stun',paralyze:'Paralysis',seal:'Seal',debuff:'Debuff'};
function wkLook(){const q=document.getElementById('wkq').value.trim().toLowerCase(),o=document.getElementById('wkr');if(!q){o.innerHTML='';return}
 let m=SPO[q]?[SPO[q]]:Object.keys(SPO).filter(k=>k.startsWith(q)).map(k=>SPO[k]);
 if(!m.length){o.innerHTML='<small>Not in any list yet.</small>';return}
 o.innerHTML=m.slice(0,8).map(x=>x[1]=='None'?`<div class="res" style="border-color:var(--bd)">${wkn(x[0])}: <b>no specialty</b>, so every element does x1.0.</div>`:`<div class="res" style="border-color:${EC[x[1]]}">${wkn(x[0])}: ${chip(x[1])} Weak to ${SWK[x[1]].map(chip).join(' ')} <span class="up">x1.2</span> &middot; resists ${SRS[x[1]].map(chip).join(' ')} <span class="dn">x0.8</span></div>`).join('')+(m.length>8?'<small>Keep typing to narrow it down.</small>':'')}
function wkRender(){
 document.getElementById('wkm').innerHTML='<thead><tr><th>Attacker \u2193 / Target \u2192</th>'+SPC.map(d=>`<th>${d}</th>`).join('')+'</tr></thead><tbody>'+SPC.map(a=>'<tr><th>'+a+'</th>'+SPC.map(d=>{const m=eMul(a,d);return m>1?'<td class="gd">x1.2</td>':m<1?'<td class="bd">x0.8</td>':'<td>&nbsp;</td>'}).join('')+'</tr>').join('')+'</tbody>';
 mvBtns('wks',MR.map(x=>[x,x]),WS.r);
 document.getElementById('wks').onclick=e=>{const v=e.target.dataset&&e.target.dataset.v;if(!v)return;WS.r.has(v)?WS.r.delete(v):WS.r.add(v);wkRender()};
 const ba=document.getElementById('wka');ba.classList.toggle('on',WS.aoe);ba.onclick=()=>{WS.aoe=!WS.aoe;wkRender()};
 const dl=l=>(l||[]).slice().sort((a,b)=>a.localeCompare(b)).map(wkn).join(', ');
 const cards=SPC.map(d=>{const w=SWK[d],rs=SRS[d];
  const mv=MVD.filter(r=>!isBoss(r)&&w.includes(r[2])&&r[6]!=null&&(r[3]=='Attack'||r[3]=='Counter')&&(!WS.r.size||WS.r.has(r[1]))&&(!WS.aoe||r[4]=='All Enemies')).sort((a,b)=>b[6]-a[6]||a[5]-b[5]);
  const op=WS.open.has(d),shown=op?mv:mv.slice(0,5);
  return `<div class="wcard" style="--ec:${EC[d]}"><h3>${d}<small>${(SPD[d]||[]).length} Digimon</small></h3>
  <div class="wrow"><span>Weak to</span>${w.map(chip).join(' ')}<span class="up">x1.2</span></div><div class="wrow"><span>Resists</span>${rs.map(chip).join(' ')}<span class="dn">x0.8</span></div>
  <div style="margin-top:8px"><b>Best moves</b> <small style="color:var(--mut)">${w.join(' and ')} attacks</small></div>`+
  (shown.length?shown.map(r=>{const tg=r[9].split(',').filter(t=>WTAG[t]).map(t=>WTAG[t]).join(', ');return `<div class="wmv"><div class="t"><b>${r[0]}</b><span>${r[6]} power</span></div><div class="m">${r[1]} &middot; ${r[5]} MP &middot; ${r[4]}${tg?' &middot; '+tg:''}</div><div class="wbar" style="width:${Math.round(r[6]/PWMAX*100)}%"></div></div>`}).join(''):'<div class="wmv"><small>No moves match the filters.</small></div>')+
  (mv.length>5?`<button class="wmore" data-o="${d}">${op?'Show top 5 only':'Show all '+mv.length+' moves'}</button>`:'')+
  `<details><summary>Digimon (${(SPD[d]||[]).length})</summary><div>${(SPD[d]||[]).length?dl(SPD[d]):'<small>None listed.</small>'}</div></details></div>`}).join('');
 const nl=SPD.None||[];
 document.getElementById('wkd').innerHTML=cards+`<div class="wcard" style="--ec:var(--bd)"><h3>No specialty<small>${nl.length} Digimon</small></h3><div style="margin:6px 0">Every element does <b>x1.0</b> to these. No weakness and no resistance.</div><details><summary>Digimon (${nl.length})</summary><div>${dl(nl)}</div></details></div>`;
 document.getElementById('wkd').querySelectorAll('.wmore').forEach(b=>b.onclick=()=>{const k=b.dataset.o;WS.open.has(k)?WS.open.delete(k):WS.open.add(k);wkRender()});
}
document.getElementById('wkq').oninput=wkLook;ac(document.getElementById('wkq'),Object.values(SPO).map(x=>({n:x[0],t:dty(x[0]),l:x[1]})).sort((a,b)=>a.n.localeCompare(b.n)));
function showWk(){setTop('wk');wkRender()}
/* ---- Digimon info cards + clickable names ---- */
let CT='dna';
const TYPN=['Vaccine','Data','Virus'],STN=['Rookie','Champion','Ultimate','Mega'],TABN={dna:'DNA Digivolve',dv:'Digipedia',qv:'DNA Stats',mv:'Digimon Moves',wk:'Damage Formula',bc:'DNA Chain',pn:'DW2Notes'};
const NAMES=new Set(),PROP0={},NRMK={},FZC=new Map();
// names are found even with different spaces, hyphens or capitals, or one small typo
const NRM=x=>String(x).toLowerCase().replace(/[\s\-_.'’:]/g,'');
const EDL=(a,b,mx)=>{if(Math.abs(a.length-b.length)>mx)return mx+1;let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const c=[i];let lo=i;for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(c[j]<lo)lo=c[j]}if(lo>mx)return mx+1;p=c}return p[b.length]};
const FZ=k=>{const n=NRM(k);if(n.length<5)return undefined;if(FZC.has(n))return FZC.get(n);const mx=n.length>=10?2:1;let best=null,bd=mx+1,tie=false;for(const z in NRMK){const d=EDL(n,z,mx);if(d<bd){bd=d;best=NRMK[z];tie=false}else if(d===bd&&NRMK[z]!==best)tie=true}const r=bd<=mx&&!tie?best:undefined;FZC.set(n,r);return r};
const PROP=new Proxy(PROP0,{get(t,k){if(typeof k!=='string'||k in t)return t[k];const z=NRMK[NRM(k)];return z!==undefined?z:FZ(k)}});
[...Object.keys(DT),...Object.keys(DC),...ALL.map(d=>d.n),...RK.map(d=>d.n),...XRK.map(d=>d.n),...Object.keys(AL),...Object.keys(MA)].forEach(n=>NAMES.add(n));
Object.values(SPD).forEach(l=>l.forEach(n=>NAMES.add(n)));MVD.forEach(r=>r[7].forEach(n=>NAMES.add(n)));
NAMES.forEach(n=>{PROP[n.toLowerCase()]=n;const z=NRM(n);if(!(z in NRMK))NRMK[z]=n});
const CAN=n=>{const c=MA[n]||n;return AL[c]||c},KEY=n=>CAN(n).toLowerCase();
const TNAME={},CNAME={},ST={},PAR={},MVBY={},SPK={};
[...Object.keys(DT),...Object.keys(DC)].forEach(n=>{TNAME[KEY(n)]=n});
[[...RK,...XRK],CH,UL,ME].forEach((l,i)=>l.forEach(d=>{CNAME[KEY(d.n)]=d.n;ST[KEY(d.n)]=i}));
Object.keys(DE).forEach(p=>DE[p].forEach(c=>{const k=KEY(c[0]);(PAR[k]=PAR[k]||[]).push({p:p,dp:c[1]})}));
MVD.forEach(r=>r[7].forEach(n=>{const k=KEY(n);(MVBY[k]=MVBY[k]||[]).push(r)}));
// Work-in-progress Digimon: only their own Digipedia card shows them (no DNA, lines, moves list or other tools yet)
Object.keys(SPD).forEach(s=>SPD[s].forEach(n=>{SPK[KEY(n)]=s}));
const TW=[1,2,0],TR=[2,0,1];
const tch=t=>`<span class="tchip t${t}">${IC[t]}${TYPN[t]}</span>`;
function dgType(key,raw){const g={'guardian-vaccine':0,'guardian-data':1,'guardian-virus':2}[key];if(g!=null)return g;for(const n of [TNAME[key],CNAME[key],raw]){if(n){const v=dty(n);if(v!=null)return v}}return null}
const dmv=r=>`<div class="wmv" style="--ec:${EC[r[2]]||'var(--mut)'}"><div class="t"><b>${r[0]}</b><span>${r[6]==null?'no listed power':r[6]+' power'}</span></div><div class="m">${r[3]}${r[2]!='None'?' &middot; '+r[2]:''} &middot; ${r[5]} MP &middot; ${r[4]}</div>${r[6]!=null?`<div class="wbar" style="width:${Math.round(r[6]/PWMAX*100)}%"></div>`:''}${r[8]?'<div class="m" style="margin-top:2px">'+r[8]+'</div>':''}</div>`;
const DG={stack:[],cur:null};
function dgBackLabel(){const v=DG.stack[DG.stack.length-1];if(!v)return '';return '← Back to '+(v.t=='dv'&&v.n?v.n:TABN[v.t])}
// Digimon with their own DNA results (OWNDNA) don't follow their letter's group, so the combo lists leave them out of the groups and list them by name
const isOwn=d=>!!OWNDNA[String(d.n).toLowerCase().replace(/[^a-z0-9]/g,'')],GRPM=(v,i)=>v.ins.filter(d=>d.g==L(i)&&!isOwn(d));
let PAIRS=null;
const tyG=(v,i)=>v.ty&&v.ty[i]!=null?v.ty[i]:i<v.cut[0]?0:i<v.cut[1]?1:2;
function buildPairs(){PAIRS={};LV.forEach((v,k)=>{const n=v.m.length,seen={};
  v.m.forEach((row,r)=>{for(let c=0;c<n;c++){const code=row.substr(c*2,2),nm=v.res[code]||code,key=KEY(nm),a=Math.min(r,c),b=Math.max(r,c),kk=k+'-'+key+'-'+a+'-'+b;if(seen[kk])continue;seen[kk]=1;
   const o=PAIRS[key]||(PAIRS[key]={nm:nm,k:k,code:code,list:[]});o.list.push({k:k,a:a,b:b})}})});
 // same-line pairs: listed by name under their own result (the weaker parent's stage picks it)
 SLINES.forEach(L=>{if(L.from!=null&&Date.now()<L.from)return;const ms=ALL.filter(d=>slOf(d.n)===L);// with the line's fusion Digimon
  L.r.forEach((nm,w)=>{const left=ms.filter(d=>d.lv===w),right=ms.filter(d=>d.lv>=w);if(!left.length)return;const key=KEY(nm);
   const o=PAIRS[key]||(PAIRS[key]={nm:nm,k:w,code:slCode(nm,w),list:[]});o.list.push({k:w,x:{L:left.map(d=>d.n),R:right.map(d=>d.n),line:L}})})});
 Object.keys(JOG).forEach(n=>{PAIRS[KEY(n)]={nm:n,k:1,code:'AJ',list:[{k:1,x:{L:[JOG[n].a],R:[JOG[n].b],jog:n}}]}});
 // RustTyrannomon and Ebemon: every partner, from the same lookup as the DNA calculator. Partners with the same result and stage share a row, and so do the two when their partners are the same
 const own={};ALL.filter(isOwn).forEach(d=>ALL.forEach(b=>{const r=ownDNA(d,b);if(!r||sameLine(d,b))return;const w=b.lv,c=KEY(r.nm)+'|'+w,o=own[c]||(own[c]={r,w,by:{}});if(!isOwn(b))(o.by[d.n]=o.by[d.n]||[]).push(b.n);else if(d.n<b.n)o.two=[d.n,b.n]}));// the pair of the two is listed once
 Object.values(own).forEach(({r,w,by,two})=>{const g={};Object.keys(by).forEach(n=>{const j=by[n].join('|');(g[j]=g[j]||{L:[],R:by[n]}).L.push(n)});
  const key=KEY(r.nm),o=PAIRS[key]||(PAIRS[key]={nm:r.nm,k:w,code:r.code,list:[]});
  Object.values(g).forEach(x=>o.list.push({k:w,x:{L:x.L,R:x.R,own:1}}));if(two)o.list.push({k:w,x:{L:[two[0]],R:[two[1]],own:1}})})}
// groups on both sides of a normal row that hold members of the same line: those member pairs make the line's Digimon instead
const slExcept=(v,p)=>{if(p.x||p.via)return null;const A=GRPM(v,p.a),B=GRPM(v,p.b);for(const Ln of SLINES){if(Ln.from!=null&&Date.now()<Ln.from)continue;const a=A.filter(d=>slOf(d.n)===Ln),b=B.filter(d=>slOf(d.n)===Ln);if(a.length&&b.length)return {a:a.map(d=>d.n),b:b.map(d=>d.n)}}return null};
const GL=(v,i)=>GRPM(v,i).map(d=>d.n.toLowerCase()).join('|');
// Mixed-stage parents: a higher-stage Digimon is brought down (combined with itself) to the other parent's stage first.
const INCD=inc=>{const m=inc?ALL.filter(d=>d.n.toLowerCase()==inc):[];return m.length==1?m[0]:null};
const DOWNC={};function downTo(d,k){const ck=d.n+'>'+k;if(DOWNC[ck])return DOWNC[ck];let x=d;const st=[];while(x&&x.g&&x.lv>k)x=down(x,st);return DOWNC[ck]=x}
function pairsOf(key,f){if(!PAIRS)buildPairs();const o=PAIRS[key];if(!o)return[];f=f||{};
 const ptok=(v,p)=>!(f.pt!=null&&f.pt.size&&!(f.pt.has(tyG(v,p.a))||f.pt.has(tyG(v,p.b))));
 const out=o.list.filter(p=>{const v=LV[p.k];if(p.x)return !f.inc||[...p.x.L,...p.x.R].some(n=>n.toLowerCase().includes(f.inc));if(!ptok(v,p))return false;
  if(f.inc&&!(GL(v,p.a).includes(f.inc)||GL(v,p.b).includes(f.inc)))return false;return true});
 const D=INCD(f.inc);
 if(D&&!isOwn(D))o.list.forEach(p=>{if(p.x||D.lv<=p.k)return;const x=downTo(D,p.k);if(!x||!x.g||x.lv!=p.k)return;const gi=x.g.charCodeAt(0)-65;
  if(gi!=p.a&&gi!=p.b)return;const v=LV[p.k];if(!ptok(v,p))return;
  out.push({k:p.k,a:gi,b:gi==p.a?p.b:p.a,via:{n:D.n,lv:D.lv,as:x.n}})});
 return out}
// DP swaps into this Digimon, with the source Digimon's key and how many of its combos pass the filters
const swSrc=(nm,f)=>swInto(nm).map(s=>{const k=KEY(s.f);return {s,k,c:PAIRS&&PAIRS[k]?pairsOf(k,f).length:0}}).filter(x=>x.c>0);
function dnaData(key,f){
 let out='',total=0;const ps=pairsOf(key,f);
 LV.forEach((v,k)=>{const gt=i=>GRPM(v,i).map(d=>`<span class="pct t${tyG(v,i)}"><span class="dg" data-dg="${d.n}"><b>${d.n}</b></span></span>`).join(''),nl=ns=>ns.map(n=>`<span class="pct t${dgType(KEY(n),n)}"><span class="dg" data-dg="${n}"><b>${n}</b></span></span>`).join(''),rows=ps.filter(p=>p.k==k&&!p.via&&!p.x).map(p=>{const ex=slExcept(v,p);return `<div class="pcpair"><div class="pctl">${gt(p.a)}</div><span class="pcplus">+</span><div class="pctl">${gt(p.b)}</div></div>`+(ex?`<div class="dr pcex"><small>Except ${ex.a.join(' / ')} + ${ex.b.join(' / ')}: same-line pairs make that line&rsquo;s own Digimon.</small></div>`:'')+Object.keys(JOG).filter(j=>{const A=GRPM(v,p.a).map(d=>d.n),B=GRPM(v,p.b).map(d=>d.n);return A.includes(JOG[j].a)&&B.includes(JOG[j].b)||B.includes(JOG[j].a)&&A.includes(JOG[j].b)}).map(j=>`<div class="dr pcex"><small>${JOG[j].a} + ${JOG[j].b}: only if one is under Lv ${JOG[j].lv}. Both Lv ${JOG[j].lv}+ make ${j}.</small></div>`).join('')});
  if(rows.length){total+=rows.length;out+=`<div class="pcgl">${v.t} <small>${rows.length} combo${rows.length==1?'':'s'}</small></div>`+rows.join('')}
  const or=ps.filter(p=>p.k==k&&p.x&&p.x.own);
  if(or.length){total+=or.length;const who=[...new Set(or.flatMap(p=>p.x.L))];out+=`<div class="pcgl">${who.join(' / ')} <small>${or.length} combo${or.length==1?'':'s'}</small></div><div class="dr"><small>${who.length>1?'These have their':who[0]+' has '+(who[0]==='Ebemon'?'his':'its')} own DNA results, different from other Megas.</small></div>`+or.map(p=>`<div class="pcpair"><div class="pctl">${nl(p.x.L)}</div><span class="pcplus">+</span><div class="pctl">${nl(p.x.R)}</div></div>`).join('')}
  const jr=ps.filter(p=>p.k==k&&p.x&&p.x.jog);
  if(jr.length){total+=jr.length;out+=`<div class="pcgl">Jogress</div><div class="dr"><small>A fixed pair, both Lv ${JOG[jr[0].x.jog].lv} or higher. It goes up to a Mega instead of down a stage.</small></div>`+jr.map(p=>`<div class="pcpair"><div class="pctl">${nl(p.x.L)}</div><span class="pcplus">+</span><div class="pctl">${nl(p.x.R)}</div></div>`).join('')}
  const xr=ps.filter(p=>p.k==k&&p.x&&!p.x.own&&!p.x.jog);
  if(xr.length){total+=xr.length;out+=`<div class="pcgl">Same-line DNA <small>${xr.length} combo${xr.length==1?'':'s'}</small></div><div class="dr"><small>Both parents from the same line make its own Digimon. The weaker parent (left) decides which one.</small></div>`+xr.map(p=>`<div class="pcpair"><div class="pctl">${nl(p.x.L)}</div><span class="pcplus">+</span><div class="pctl">${nl(p.x.R)}</div></div>`).join('')}
  const vr=ps.filter(p=>p.k==k&&p.via);
  if(vr.length){const w=vr[0].via;total+=vr.length;out+=`<div class="pcgl">${LN[w.lv]} + ${LN[k]} = ${RL[k]} <small>${vr.length} combo${vr.length==1?'':'s'}</small></div><div class="dr"><small>${w.n} is brought down to <span class="dg" data-dg="${w.as}">${w.as}</span> first (${w.n} + itself), then paired with a ${LN[k]}.</small></div>`+
   vr.map(p=>`<div class="pcpair"><div class="pctl"><span class="pct t${tyG(v,p.a)}"><span class="dg" data-dg="${p.via.n}"><b>${p.via.n}</b></span></span><small class="pcvia">as ${p.via.as}</small></div><span class="pcplus">+</span><div class="pctl">${gt(p.b)}</div></div>`+(()=>{const Ln=slOf(p.via.n);if(!Ln||(Ln.from!=null&&Date.now()<Ln.from))return '';const ex=v.ins.filter(d=>d.g==L(p.b)&&slOf(d.n)===Ln).map(d=>d.n);return ex.length?`<div class="dr pcex"><small>Except ${p.via.n} + ${ex.join(' / ')}: same-line pairs make that line&rsquo;s own Digimon.</small></div>`:''})()).join('')}});
 // DP swap: results that a high DP turns into something else, and the Digimon they turn into
 if(!(f&&f.noSw)){const nm=(PAIRS&&PAIRS[key]&&PAIRS[key].nm)||CNAME[key]||TNAME[key]||'',sw=swOf(nm),into=swSrc(nm,f);
  if(sw&&out)out=`<div class="dpsw"><span class="dpb">DP ${sw.dp}+</span> With any of these you can choose <span class="dg" data-dg="${sw.t}"><b>${sw.t}</b></span> instead when the higher parent has DP ${sw.dp-1} or more.</div>`+out;
  // each DP swap lists the combos of the Digimon it replaces (they make this one when the higher parent has enough DP)
  if(into.length){const n=into.reduce((s,x)=>s+x.c,0);total+=n;out+=`<div class="pcgl">DP swap <small>${n} combo${n==1?'':'s'}</small></div>`+into.map(x=>{const sub=dnaData(x.k,Object.assign({},f||{},{noSw:true}));
   return `<div class="dpsw"><span class="dpb">DP ${x.s.dp}+</span> Any combo that makes <span class="dg" data-dg="${x.s.f}"><b>${x.s.f}</b></span> can make this one instead when the higher parent has DP ${x.s.dp-1} or more. You choose which one you get.</div><details class="dpsub"><summary>The ${x.c} combo${x.c==1?'':'s'} that make ${x.s.f}</summary><div class="dnl">${sub.out}</div></details>`}).join('')}}
 return {out:out,total:total}}
function dnaSec(key,st,name){
 const {out,total}=dnaData(key);
 if(!total)return `<div class="dsec"><div class="dsh"><h4>DNA combos</h4></div><div class="dr"><small>${FUSK.has(String(name).toLowerCase())?'Made by a Fusion at the Digivolver, not by DNA Digivolving. As a DNA parent it counts as '+FUS[Object.keys(FUS).find(n=>n.toLowerCase()===String(name).toLowerCase())].f+'.':st===3?'Mega Digimon can only be reached by digivolving, not by DNA Digivolving.':'No DNA combo makes this Digimon.'}</small></div></div>`;
 if(JOGK.has(String(name).toLowerCase()))return `<details class="dsec" open><summary><b>How to make ${name}</b></summary><div class="dnl">${out}</div><div class="dr"><small>The <b>main parent</b> is the one with the higher sum of max HP, max MP, Attack, Defense and Speed. <b>Level:</b> the main parent&rsquo;s. <b>Max level:</b> the main parent&rsquo;s + the other one&rsquo;s Level &divide; 5, rounded down (99 at most). <b>Stats:</b> the higher of each, +30 max HP and MP. <b>DP and Quality:</b> the better of both. <b>Moves:</b> those of both parents, and Chaos Degradation goes on her waiting list. Only the best of each stat counts, so parents with different strong stats work best. Both parents are used up. Favourites and Digimon on the Market can&rsquo;t be used.</small></div><div class="dr"><small>She can appear as a rare domain boss, but never joins you.</small></div></details>`;
 return `<details class="dsec" open><summary><b>DNA combos that make ${name}</b> <small style="color:var(--mut)">${total} in total</small></summary><div class="dr"><small>Each combo has a group of Digimon on each side of the +. Any one from the left plus any one from the right makes this Digimon. Parents at different levels work too: the higher one is brought down to the lower one&rsquo;s level first.</small></div><div class="dnl">${out}</div></details>`}
