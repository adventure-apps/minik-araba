import sharp from 'sharp';
const K='/Users/ermanunal/Desktop/reporthub/.claude/worktrees/clever-payne-d43d88/oyunlar/minik_araba/gorseller/kumanda', O='/private/tmp/claude-501/-Users-ermanunal-Desktop-reporthub--claude-worktrees-clever-payne-d43d88/c9b332c1-c36e-43cd-a133-5fde143acf1b/scratchpad/ch/oyun/yaris/kumanda/';
const p=sharp(K+'/panel_b.png'); const m=await p.metadata(); console.log(m.width,m.height);
// gövde satırları (anten hariç)
const y0=220, y1=1135, h=y1-y0, H=232;
const kes=async(x0,x1,ad,flop=false)=>{let s=sharp(K+'/panel_b.png').extract({left:x0,top:y0,width:x1-x0,height:h}).resize({height:H});await s.webp({quality:88,alphaQuality:90}).toFile(O+ad)};
await kes(0,890,'panel_sol.webp'); await kes(940,1000,'panel_orta.webp'); await kes(1798,2688,'panel_sag.webp');
for (const [g,a] of [['ok_b','ok'],['ok_basili_b','ok_basili']]) { await sharp(K+'/'+g+'.png').resize(192,192).webp({quality:88,alphaQuality:90}).toFile(O+a+'_sol.webp'); await sharp(K+'/'+g+'.png').flop().resize(192,192).webp({quality:88,alphaQuality:90}).toFile(O+a+'_sag.webp'); }
