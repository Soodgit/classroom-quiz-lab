(function(root){
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const rect=(x,y,w,h,fill='#dceee7',stroke='#b5d3c9',r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
 const t=(x,y,s,size=12,fill='#183c3a')=>`<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-size="${size}" font-weight="650" text-anchor="middle" fill="${fill}">${esc(s)}</text>`;
 const circle=(x,y,r,fill='#087d72')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
 const line=(x,y,x2,y2,color='#087d72',arrow=false)=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="3" stroke-linecap="round" ${arrow?'marker-end="url(#arr)"':''}/>`;
 function render(v){let b='';const row=(total,filled,y,x=24,w=312)=>{const step=w/total;return Array.from({length:total},(_,i)=>rect(x+i*step,y,Math.max(2,step-2),30,i<filled?'#087d72':'#e3ece8',i<filled?'#087d72':'#bfd4cc',3)).join('');};
 switch(v.type){
 case 'flow':v.nodes.forEach((n,i)=>{let y=12+i*66;b+=rect(44,y,272,42,i===1?'#b9ead5':'#e3efea')+t(180,y+26,n,14);if(i<2)b+=line(180,y+43,180,y+61,'#087d72',true);});break;
 case 'compare': [v.left,v.right].forEach((items,i)=>{const x=12+i*176;b+=rect(x,18,160,172,i?'#dbf3e5':'#f7e5e4',i?'#addcc6':'#e2c0bd')+t(x+80,42,items[0],13);items.slice(1).forEach((n,j)=>{b+=rect(x+12,52+j*32,136,26,'#fff','none',5)+t(x+80,70+j*32,n,11);});});break;
 case 'echo': b+=rect(144,13,72,36,'#087d72','none')+t(180,36,'Probe',13,'white')+rect(22,94,316,38,'#f4d4bd','#dfbda3')+t(180,118,'Tissue boundary',13)+rect(22,144,316,38,'#d8e8ed','#bad4d9')+t(180,169,'Deeper tissue',13)+line(148,51,148,87,'#087d72',true)+line(211,89,211,53,'#087d72',true)+t(91,75,'Sound',11)+t(270,75,'Echo',11);break;
 case 'particles':b+=rect(22,42,125,134,'#d7e9f8','#99c6da')+rect(213,42,125,134,'#fff4da','#e9d3a0')+t(84,28,'Liquid',14)+t(275,28,'Gas',14)+line(153,108,207,108,'#087d72',true)+t(180,91,'Heat',10);for(let i=0;i<15;i++)b+=circle(44+(i%5)*20,115+Math.floor(i/5)*20,6,'#3283b7');[[228,59],[270,55],[317,62],[252,92],[302,110],[229,132],[280,145],[322,159],[255,165],[293,79],[319,94],[275,115],[235,83],[306,141],[246,150]].forEach(p=>b+=circle(...p,5,'#bd7929'));break;
 case 'circuit':b+=`<path d="M75 145 V45 H285 V145 H75" stroke="#087d72" stroke-width="4" fill="none" stroke-linejoin="round"/>`+circle(180,45,20,'#ffda77')+t(180,49,'×',22)+rect(145,134,70,23,'#fff','#b5d3c9',3)+line(167,127,167,163)+line(188,136,188,154)+t(180,183,'Battery',13)+t(180,15,'Bulb ON',13)+t(285,120,'Closed',12);break;
 case 'forces':b+=rect(20,137,320,25,'#c0a686','#a88a6c',3)+rect(126,75,108,61,'#e6d7f5','#b4a1cf',4)+t(180,111,'Book',15)+line(235,92,318,92,'#087d72',true)+t(275,73,'Motion',12)+line(125,114,42,114,'#a34b36',true)+t(79,99,'Friction',12);break;
 case 'fraction':b+=t(180,51,`${v.filled} of ${v.total} equal parts`,16)+row(v.total,v.filled,80)+t(180,144,`${v.filled}/${v.total} = ${Math.round(v.filled/v.total*1000)/10}%`,19);break;
 case 'area':for(let y=0;y<v.h;y++)for(let x=0;x<v.w;x++)b+=rect(96+x*28,47+y*28,27,27,'#c1ead9','#83bca8',1);b+=t(180,34,`${v.w} cm`,14)+t(65,107,`${v.h} cm`,12)+t(180,184,`${v.w} × ${v.h} = ${v.w*v.h} cm²`,17);break;
 case 'equivalent':b+=t(180,28,'1 / 2',15)+row(2,1,40)+t(180,108,'3 / 6',15)+row(6,3,120)+t(180,181,'Same shaded area',15);break;
 case 'mean':{const bars=(nums,base,offset)=>nums.map((n,i)=>Array.from({length:n},(_,j)=>rect(offset+i*39,base-j*15,31,13,'#087d72','none',2)).join('')+t(offset+i*39+15,base+32,n,12)).join('');b+=t(78,26,'2, 4, 6',15)+t(275,26,'4, 4, 4',15)+bars([2,4,6],150,25)+bars([4,4,4],150,224)+line(145,106,213,106,'#087d72',true);break;}
 case 'angle':b+=line(89,154,89,39)+line(89,154,278,154)+`<path d="M89 122 H121 V154" fill="none" stroke="#087d72" stroke-width="3"/><path d="M89 86 A68 68 0 0 1 157 154" fill="none" stroke="#c18734" stroke-width="2" stroke-dasharray="5 4"/>`+t(162,110,'90°',23)+t(180,187,'One quarter turn',13);break;
 default:b+=t(180,105,v.caption,12);
 }return `<figure class="diagram"><svg role="img" aria-label="${esc(v.caption)}" viewBox="0 0 360 202" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#087d72"/></marker></defs>${b}</svg><figcaption>${esc(v.caption)}</figcaption></figure>`;}
 root.QuizVisuals={render,esc};
})(globalThis);
