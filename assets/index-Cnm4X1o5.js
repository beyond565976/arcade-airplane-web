(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const Mf="/arcade-airplane-web/assets/bay-hd-D5t_6tnd.webp",Sf="/arcade-airplane-web/assets/bg_stage2-ChqJkkmP.webp",_f="/arcade-airplane-web/assets/boss_carrier-DR37SOrZ.png",bf="/arcade-airplane-web/assets/boss_foundry-BVRHvYN9.webp",xf="/arcade-airplane-web/assets/enemy_gunship-DfRp9Wgj.png",wf="/arcade-airplane-web/assets/enemy_laser-CK2S3wRC.png",Tf="/arcade-airplane-web/assets/enemy_mortar-CpLZmcBR.webp",Ef="/arcade-airplane-web/assets/enemy_raptor-BZblZb2T.webp",Af="/arcade-airplane-web/assets/enemy_scout-BD8QzKLN.png",Cf="/arcade-airplane-web/assets/enemy_seeker_mine-C4BhS_rq.webp",Rf="/arcade-airplane-web/assets/enemy_shield_vanguard-BQ8z7nov.webp",Pf="/arcade-airplane-web/assets/enemy_splitter-Dyn3WNft.webp",Df="/arcade-airplane-web/assets/midboss_cruiser-CasdaT7M.png",Lf="/arcade-airplane-web/assets/skylark-jI2gpmrp.svg",If="/arcade-airplane-web/assets/wingman-DzeBK48H.png",Nc=Object.assign({"../assets/bay-hd.webp":Mf,"../assets/bg_stage2.webp":Sf,"../assets/boss_carrier.png":_f,"../assets/boss_foundry.webp":bf,"../assets/enemy_gunship.png":xf,"../assets/enemy_laser.png":wf,"../assets/enemy_mortar.webp":Tf,"../assets/enemy_raptor.webp":Ef,"../assets/enemy_scout.png":Af,"../assets/enemy_seeker_mine.webp":Cf,"../assets/enemy_shield_vanguard.webp":Rf,"../assets/enemy_splitter.webp":Pf,"../assets/midboss_cruiser.png":Df,"../assets/skylark.svg":Lf,"../assets/wingman.png":If}),eo=["bg_stage1","bg_stage2","enemy_raptor","enemy_mortar","boss_foundry","player_jet","wingman","enemy_scout","enemy_gunship","enemy_laser","enemy_shield_vanguard","enemy_splitter","enemy_splitter_child","enemy_seeker_mine","midboss_cruiser","boss_carrier"],kf={bg_stage1:"bay-hd.webp",bg_stage2:"bg_stage2.webp",enemy_raptor:"enemy_raptor.webp",enemy_mortar:"enemy_mortar.webp",boss_foundry:"boss_foundry.webp",player_jet:"skylark.svg",wingman:"wingman.png",enemy_scout:"enemy_scout.png",enemy_gunship:"enemy_gunship.png",enemy_laser:"enemy_laser.png",enemy_shield_vanguard:"enemy_shield_vanguard.webp",enemy_splitter:"enemy_splitter.webp",enemy_splitter_child:"enemy_splitter.webp",enemy_seeker_mine:"enemy_seeker_mine.webp",midboss_cruiser:"midboss_cruiser.png",boss_carrier:"boss_carrier.png"};function Uf(s){const e=kf[s];if(!e)return;const t=`/${e}`;for(const[i,a]of Object.entries(Nc))if(i.endsWith(t))return a;const n=new RegExp(`/${s}\\.(png|jpg|webp)$`,"i");for(const[i,a]of Object.entries(Nc))if(n.test(i))return a}function xn(s,e){const t=document.createElement("canvas");t.width=s,t.height=e;const n=t.getContext("2d");if(!n)throw new Error("Failed to create offscreen 2D canvas context for sprite fallback");return[t,n]}function Nf(s){const e=s instanceof HTMLImageElement?s.naturalWidth:s.width,t=s instanceof HTMLImageElement?s.naturalHeight:s.height;if(e<=0||t<=0)return null;const n=Math.min(.62,240/Math.max(e,t)),i=Math.max(28,Math.round(e*n)),a=Math.max(28,Math.round(t*n)),r=2,[o,l]=xn(i+r*2,a+r*2);return l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high",l.drawImage(s,r,r,i,a),l.globalCompositeOperation="source-in",l.fillStyle="#000000",l.fillRect(0,0,o.width,o.height),l.globalCompositeOperation="source-over",o}function Fc(){const[t,n]=xn(540,960),i=n.createLinearGradient(0,0,0,960);i.addColorStop(0,"#07112b"),i.addColorStop(.32,"#0d1b44"),i.addColorStop(.55,"#191b4c"),i.addColorStop(.78,"#0f1c42"),i.addColorStop(1,"#07112b"),n.fillStyle=i,n.fillRect(0,0,540,960);const a=[[95,190,90,"rgba(56, 232, 255, 0.10)"],[410,310,120,"rgba(255, 68, 204, 0.09)"],[160,580,110,"rgba(79, 141, 255, 0.11)"],[390,760,105,"rgba(56, 232, 255, 0.10)"]];for(const[c,h,d,u]of a){const f=n.createRadialGradient(c,h,4,c,h,d);f.addColorStop(0,u),f.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=f,n.fillRect(c-d,h-d,d*2,d*2)}const r=[[70,110,140,56,"rgba(84, 154, 255, 0.10)"],[430,220,170,66,"rgba(180, 96, 255, 0.09)"],[150,440,185,72,"rgba(66, 205, 255, 0.09)"],[400,640,165,62,"rgba(255, 86, 196, 0.08)"],[120,840,160,60,"rgba(92, 168, 255, 0.10)"]];for(const[c,h,d,u,f]of r)for(const p of[-960,0,960]){n.save(),n.translate(c,h+p),n.scale(1,u/d);const v=n.createRadialGradient(0,0,d*.1,0,0,d);v.addColorStop(0,f),v.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=v,n.beginPath(),n.arc(0,0,d,0,Math.PI*2),n.fill(),n.restore()}let o=1337;const l=()=>(o=o*16807%2147483647,(o-1)/2147483646);for(let c=0;c<85;c++){const h=l()*540,d=l()*960,u=.7+l()*1.6;n.fillStyle=c%5===0?"rgba(120, 240, 255, 0.65)":c%7===0?"rgba(255, 140, 225, 0.55)":"rgba(220, 238, 255, 0.45)",n.beginPath(),n.arc(h,d,u,0,Math.PI*2),n.fill()}return t}function Ff(){const[s,e]=xn(160,180);e.translate(80,90);const t=e.createLinearGradient(-64,0,64,0);t.addColorStop(0,"#5a80b8"),t.addColorStop(.5,"#eaf5ff"),t.addColorStop(1,"#5a80b8"),e.fillStyle=t,e.beginPath(),e.moveTo(0,-76),e.lineTo(18,-22),e.lineTo(66,28),e.lineTo(54,48),e.lineTo(18,34),e.lineTo(24,62),e.lineTo(8,72),e.lineTo(0,56),e.lineTo(-8,72),e.lineTo(-24,62),e.lineTo(-18,34),e.lineTo(-54,48),e.lineTo(-66,28),e.lineTo(-18,-22),e.closePath(),e.fill(),e.strokeStyle="#38e8ff",e.lineWidth=2.5,e.stroke(),e.fillStyle="#ffd15c",e.beginPath(),e.moveTo(-48,26),e.lineTo(-20,6),e.lineTo(-18,16),e.lineTo(-42,34),e.closePath(),e.moveTo(48,26),e.lineTo(20,6),e.lineTo(18,16),e.lineTo(42,34),e.closePath(),e.fill();const n=e.createLinearGradient(0,-74,0,62);n.addColorStop(0,"#ffffff"),n.addColorStop(.5,"#cde4ff"),n.addColorStop(1,"#3b588c"),e.fillStyle=n,e.beginPath(),e.moveTo(0,-76),e.lineTo(15,-18),e.lineTo(13,52),e.lineTo(0,62),e.lineTo(-13,52),e.lineTo(-15,-18),e.closePath(),e.fill();const i=e.createLinearGradient(0,-34,0,8);return i.addColorStop(0,"#a6fbff"),i.addColorStop(.5,"#25cfff"),i.addColorStop(1,"#1c4296"),e.fillStyle=i,e.beginPath(),e.ellipse(0,-14,7.5,22,0,0,Math.PI*2),e.fill(),e.fillStyle="#74f7ff",e.beginPath(),e.arc(-11,58,5,0,Math.PI*2),e.arc(11,58,5,0,Math.PI*2),e.fill(),s}function Bf(){const[s,e]=xn(88,96);return e.translate(44,48),e.fillStyle="#dceeff",e.strokeStyle="#38e8ff",e.lineWidth=2,e.beginPath(),e.moveTo(0,-34),e.lineTo(28,14),e.lineTo(12,28),e.lineTo(0,18),e.lineTo(-12,28),e.lineTo(-28,14),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#ffd15c",e.beginPath(),e.arc(0,-4,7,0,Math.PI*2),e.fill(),e.fillStyle="#38e8ff",e.beginPath(),e.arc(0,-4,3.5,0,Math.PI*2),e.fill(),s}function Bc(){const[s,e]=xn(104,110);e.translate(52,55);const t=e.createLinearGradient(0,-44,0,46);return t.addColorStop(0,"#2a3758"),t.addColorStop(.55,"#475982"),t.addColorStop(1,"#1d2640"),e.fillStyle=t,e.beginPath(),e.moveTo(0,44),e.lineTo(14,10),e.lineTo(44,-20),e.lineTo(36,-34),e.lineTo(12,-18),e.lineTo(0,-40),e.lineTo(-12,-18),e.lineTo(-36,-34),e.lineTo(-44,-20),e.lineTo(-14,10),e.closePath(),e.fill(),e.strokeStyle="#38e8ff",e.lineWidth=2,e.stroke(),e.fillStyle="#ff44cc",e.beginPath(),e.ellipse(0,8,6,13,0,0,Math.PI*2),e.fill(),s}function Oc(){const[s,e]=xn(144,144);e.translate(72,72);const t=e.createLinearGradient(-56,-40,56,54);return t.addColorStop(0,"#2c294f"),t.addColorStop(.5,"#4f4a7f"),t.addColorStop(1,"#221f3d"),e.fillStyle=t,e.beginPath(),e.moveTo(0,56),e.lineTo(28,36),e.lineTo(58,12),e.lineTo(52,-32),e.lineTo(22,-48),e.lineTo(-22,-48),e.lineTo(-52,-32),e.lineTo(-58,12),e.lineTo(-28,36),e.closePath(),e.fill(),e.strokeStyle="#b46cff",e.lineWidth=2.5,e.stroke(),e.fillStyle="#1b1d36",e.fillRect(-34,12,12,36),e.fillRect(22,12,12,36),e.fillStyle="#ff54c8",e.beginPath(),e.arc(0,2,14,0,Math.PI*2),e.fill(),e.fillStyle="#ffe5ff",e.beginPath(),e.arc(0,2,6,0,Math.PI*2),e.fill(),s}function Of(){const[s,e]=xn(124,126);return e.translate(62,63),e.fillStyle="#242347",e.strokeStyle="#ff44cc",e.lineWidth=2.4,e.beginPath(),e.moveTo(0,50),e.lineTo(20,14),e.lineTo(50,-6),e.lineTo(36,-42),e.lineTo(10,-28),e.lineTo(0,-46),e.lineTo(-10,-28),e.lineTo(-36,-42),e.lineTo(-50,-6),e.lineTo(-20,14),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#c86cff",e.beginPath(),e.moveTo(0,38),e.lineTo(12,0),e.lineTo(0,-18),e.lineTo(-12,0),e.closePath(),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(0,4,5,0,Math.PI*2),e.fill(),s}function Gf(){const[s,e]=xn(360,240);e.translate(180,118);const t=e.createLinearGradient(0,-96,0,100);t.addColorStop(0,"#242d4c"),t.addColorStop(.5,"#465884"),t.addColorStop(1,"#1b223b"),e.fillStyle=t,e.beginPath(),e.moveTo(0,96),e.lineTo(34,62),e.lineTo(66,26),e.lineTo(156,4),e.lineTo(166,-34),e.lineTo(118,-76),e.lineTo(44,-64),e.lineTo(24,-92),e.lineTo(-24,-92),e.lineTo(-44,-64),e.lineTo(-118,-76),e.lineTo(-166,-34),e.lineTo(-156,4),e.lineTo(-66,26),e.lineTo(-34,62),e.closePath(),e.fill(),e.strokeStyle="#4adfff",e.lineWidth=3,e.stroke();for(const i of[-98,98])e.fillStyle="#1b2038",e.strokeStyle="#b46cff",e.lineWidth=2.5,e.beginPath(),e.arc(i,-12,24,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#38e8ff",e.beginPath(),e.arc(i,-12,9,0,Math.PI*2),e.fill();const n=e.createRadialGradient(0,10,4,0,10,28);return n.addColorStop(0,"#ffffff"),n.addColorStop(.45,"#52e8ff"),n.addColorStop(1,"rgba(82, 232, 255, 0)"),e.fillStyle=n,e.beginPath(),e.arc(0,10,28,0,Math.PI*2),e.fill(),s}function Gc(){const[s,e]=xn(480,320);e.translate(240,152);const t=e.createLinearGradient(0,-135,0,145);t.addColorStop(0,"#1e213d"),t.addColorStop(.45,"#3b4570"),t.addColorStop(1,"#191b33"),e.fillStyle=t,e.beginPath(),e.moveTo(0,142),e.lineTo(48,104),e.lineTo(86,56),e.lineTo(208,34),e.lineTo(228,-24),e.lineTo(182,-108),e.lineTo(94,-84),e.lineTo(54,-130),e.lineTo(-54,-130),e.lineTo(-94,-84),e.lineTo(-182,-108),e.lineTo(-228,-24),e.lineTo(-208,34),e.lineTo(-86,56),e.lineTo(-48,104),e.closePath(),e.fill(),e.strokeStyle="#ff44cc",e.lineWidth=3.5,e.stroke(),e.strokeStyle="#38e8ff",e.lineWidth=2.5,e.beginPath(),e.moveTo(-170,-14),e.lineTo(-74,24),e.moveTo(170,-14),e.lineTo(74,24),e.stroke();for(const i of[-138,138])e.fillStyle="#171930",e.strokeStyle="#38e8ff",e.lineWidth=2.5,e.beginPath(),e.arc(i,-6,30,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#ff66d4",e.beginPath(),e.arc(i,-6,11,0,Math.PI*2),e.fill();const n=e.createRadialGradient(0,18,6,0,18,46);return n.addColorStop(0,"#ffffff"),n.addColorStop(.35,"#ff52cf"),n.addColorStop(.75,"rgba(255, 68, 204, 0.45)"),n.addColorStop(1,"rgba(255, 68, 204, 0)"),e.fillStyle=n,e.beginPath(),e.arc(0,18,46,0,Math.PI*2),e.fill(),s}function zf(s){let e=s;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}function Oi(s,e){s.beginPath();for(let t=0;t<e.length;t++){const[n,i]=e[t];t===0?s.moveTo(n,i):s.lineTo(n,i)}for(let t=e.length-1;t>=0;t--){const[n,i]=e[t];n===0&&(t===0||t===e.length-1)||s.lineTo(-n,i)}s.closePath()}function Cn(s,e){s.beginPath();for(let t=0;t<e.length;t++){const[n,i]=e[t];t===0?s.moveTo(n,i):s.lineTo(n,i)}s.closePath()}function Wr(s,e,t=1.45){for(let n=0;n<e.length;n++){const[i,a]=e[n];s.fillStyle="rgba(7, 11, 20, 0.78)",s.beginPath(),s.arc(i+.4,a+.5,t,0,Math.PI*2),s.fill(),s.fillStyle="rgba(224, 238, 255, 0.58)",s.beginPath(),s.arc(i-.35,a-.35,t*.58,0,Math.PI*2),s.fill()}}function qd(s,e,t,n,i,a=4){s.fillStyle="#0c111d",s.fillRect(e,t,n,i),s.strokeStyle="rgba(180, 204, 232, 0.34)",s.lineWidth=1,s.strokeRect(e,t,n,i);const r=i/(a+1);for(let o=1;o<=a;o++){const l=t+r*o;s.strokeStyle="rgba(128, 152, 184, 0.52)",s.lineWidth=1.1,s.beginPath(),s.moveTo(e+1.5,l),s.lineTo(e+n-1.5,l),s.stroke()}}function Vr(s,e,t,n,i=120){const a=zf(n);s.save(),s.setTransform(1,0,0,1,0,0),s.globalCompositeOperation="source-atop";for(let o=0;o<i;o++){const l=a()*e,c=a()*t,h=5+a()*14,d=a()>.48;s.strokeStyle=d?`rgba(235, 245, 255, ${(.04+a()*.08).toFixed(3)})`:`rgba(6, 10, 18, ${(.06+a()*.11).toFixed(3)})`,s.lineWidth=.7+a()*.9,s.beginPath(),s.moveTo(l,c),s.lineTo(l+(a()-.5)*2.5,c+h),s.stroke()}for(let o=0;o<Math.floor(i*.25);o++){const l=a()*e,c=a()*t,h=.6+a()*1.1;s.fillStyle=a()>.5?"rgba(240, 248, 255, 0.14)":"rgba(10, 14, 24, 0.18)",s.fillRect(l,c,h,h)}const r=s.createLinearGradient(0,0,e,t);r.addColorStop(0,"rgba(255, 248, 232, 0.14)"),r.addColorStop(.42,"rgba(220, 236, 255, 0.03)"),r.addColorStop(.68,"rgba(12, 20, 38, 0.08)"),r.addColorStop(1,"rgba(6, 10, 22, 0.24)"),s.fillStyle=r,s.fillRect(0,0,e,t),s.restore()}function Hf(){const[t,n]=xn(192,168);n.translate(192*.5,168*.5);for(const u of[-1,1]){const f=u*24,p=n.createLinearGradient(f-12,-74,f+12,-48);p.addColorStop(0,u<0?"#a8bdd4":"#7387a0"),p.addColorStop(.45,"#3b4a62"),p.addColorStop(1,"#121928"),n.fillStyle=p,n.beginPath(),n.moveTo(f-10,-48),n.lineTo(f-8,-73),n.lineTo(f+8,-73),n.lineTo(f+10,-48),n.closePath(),n.fill(),n.strokeStyle="#0c111e",n.lineWidth=1.4,n.stroke();for(const g of[-68,-62,-56])n.strokeStyle=g===-68?"rgba(215, 232, 248, 0.45)":"rgba(12, 18, 30, 0.72)",n.lineWidth=1.4,n.beginPath(),n.moveTo(f-8.5,g),n.lineTo(f+8.5,g),n.stroke();const v=[[u*33,-44],[u*47,-70],[u*55,-62],[u*44,-30]];Cn(n,v);const m=n.createLinearGradient(-55,-70,55,-30);m.addColorStop(0,"#9fb4cb"),m.addColorStop(.5,"#4b5f7a"),m.addColorStop(1,"#1b263a"),n.fillStyle=m,n.fill(),n.strokeStyle="#0e1524",n.lineWidth=1.3,n.stroke()}Oi(n,[[0,-64],[16,-60],[38,-48],[76,-24],[86,4],[82,34],[62,52],[34,62],[0,66]]);const a=n.createLinearGradient(-84,-60,84,64);a.addColorStop(0,"#c0d2e6"),a.addColorStop(.28,"#839ab5"),a.addColorStop(.58,"#465b78"),a.addColorStop(.84,"#24334b"),a.addColorStop(1,"#141e30"),n.fillStyle=a,n.fill(),n.strokeStyle="rgba(13, 20, 34, 0.68)",n.lineWidth=1.2,n.stroke(),n.strokeStyle="rgba(238, 248, 255, 0.62)",n.lineWidth=1.4,n.beginPath(),n.moveTo(-16,-59),n.lineTo(-38,-47),n.lineTo(-75,-23),n.lineTo(-85,4),n.stroke();for(const u of[-1,1]){const f=[[u*28,-36],[u*68,-16],[u*76,12],[u*66,36],[u*34,34],[u*26,2]];n.save(),n.translate(1.8,2.2),Cn(n,f),n.fillStyle="rgba(5, 9, 18, 0.56)",n.fill(),n.restore(),Cn(n,f);const p=n.createLinearGradient(-74,-28,74,38);p.addColorStop(0,"#4f7aa8"),p.addColorStop(.35,"#2d4f7a"),p.addColorStop(.7,"#1c3456"),p.addColorStop(1,"#112038"),n.fillStyle=p,n.fill(),n.strokeStyle="rgba(12, 21, 38, 0.65)",n.lineWidth=1.1,n.stroke(),n.strokeStyle="rgba(9, 15, 28, 0.72)",n.lineWidth=1.2,n.beginPath(),n.moveTo(u*31,-10),n.lineTo(u*72,2),n.moveTo(u*46,-26),n.lineTo(u*52,34),n.stroke(),n.strokeStyle=u<0?"rgba(195, 228, 255, 0.42)":"rgba(150, 195, 238, 0.24)",n.lineWidth=1,n.beginPath(),n.moveTo(u*29,-35),n.lineTo(u*67,-15),n.stroke(),qd(n,u<0?-56:36,-26,20,14,3)}const r=[[0,-58],[22,-46],[26,28],[16,48],[0,52]];n.save(),n.translate(1.5,2),Oi(n,r),n.fillStyle="rgba(5, 9, 18, 0.54)",n.fill(),n.restore(),Oi(n,r);const o=n.createLinearGradient(-26,-54,28,52);o.addColorStop(0,"#cfddec"),o.addColorStop(.4,"#7d94b0"),o.addColorStop(.75,"#3b4e69"),o.addColorStop(1,"#1e2a3f"),n.fillStyle=o,n.fill(),n.strokeStyle="rgba(14, 22, 38, 0.65)",n.lineWidth=1.1,n.stroke(),Oi(n,[[0,-18],[12,-10],[10,14],[0,20]]);const c=n.createLinearGradient(-12,-16,12,18);c.addColorStop(0,"#72b8e8"),c.addColorStop(.35,"#254c78"),c.addColorStop(1,"#0d1a2e"),n.fillStyle=c,n.fill(),n.strokeStyle="#0b1220",n.lineWidth=1.5,n.stroke(),n.strokeStyle="rgba(204, 232, 255, 0.65)",n.lineWidth=1.1,n.beginPath(),n.moveTo(-8,-8),n.lineTo(-4,11),n.stroke(),n.strokeStyle="#182438",n.lineWidth=1.8,n.beginPath(),n.moveTo(-11,2),n.lineTo(11,2),n.stroke();const h=[[0,32],[32,30],[68,22],[76,38],[54,56],[24,65],[0,68]];n.save(),n.translate(1.5,2.2),Oi(n,h),n.fillStyle="rgba(4, 8, 16, 0.62)",n.fill(),n.restore(),Oi(n,h);const d=n.createLinearGradient(-74,24,74,68);d.addColorStop(0,"#c6daf0"),d.addColorStop(.32,"#7390b2"),d.addColorStop(.66,"#334d72"),d.addColorStop(1,"#192842"),n.fillStyle=d,n.fill(),n.strokeStyle="rgba(12, 20, 36, 0.70)",n.lineWidth=1.2,n.stroke(),n.strokeStyle="rgba(8, 14, 26, 0.78)",n.lineWidth=1.5;for(const u of[-36,-14,14,36])n.beginPath(),n.moveTo(u,31),n.lineTo(u*.92,63-Math.abs(u)*.25),n.stroke();for(const u of[-1,1]){const f=u*62,p=42;n.fillStyle="#1b263b",n.strokeStyle="#0a101d",n.lineWidth=1.4,n.beginPath(),n.roundRect(f-9,p-16,18,26,4),n.fill(),n.stroke(),n.fillStyle="#a87d4c",n.fillRect(f-7,p-8,14,4),n.fillRect(f-7,p-1,14,3.5);const v=n.createRadialGradient(f,p+9,1,f,p+9,13);v.addColorStop(0,"#ffffff"),v.addColorStop(.32,"#62f2ff"),v.addColorStop(.68,"rgba(32, 200, 255, 0.42)"),v.addColorStop(1,"rgba(32, 200, 255, 0)"),n.fillStyle=v,n.beginPath(),n.arc(f,p+9,13,0,Math.PI*2),n.fill()}return n.strokeStyle="#3de8ff",n.lineWidth=3.2,n.lineCap="round",n.beginPath(),n.arc(0,12,54,Math.PI*.26,Math.PI*.74),n.stroke(),n.strokeStyle="#e8fdff",n.lineWidth=1.3,n.beginPath(),n.arc(0,12,54,Math.PI*.29,Math.PI*.71),n.stroke(),Wr(n,[[-16,-42],[16,-42],[-18,-24],[18,-24],[-44,-18],[44,-18],[-64,-4],[64,-4],[-64,20],[64,20],[-46,42],[46,42],[-22,48],[22,48],[-10,56],[10,56]]),Vr(n,192,168,3107,150),n.save(),n.strokeStyle="rgba(56, 232, 255, 0.36)",n.lineWidth=7,n.lineCap="round",n.beginPath(),n.arc(0,10,66,Math.PI*.16,Math.PI*.84),n.stroke(),n.strokeStyle="#4cecff",n.lineWidth=2.8,n.beginPath(),n.arc(0,10,66,Math.PI*.18,Math.PI*.82),n.stroke(),n.strokeStyle="#f0feff",n.lineWidth=1.2,n.beginPath(),n.arc(0,10,66,Math.PI*.23,Math.PI*.77),n.stroke(),n.restore(),t}function Wf(){const[t,n]=xn(168,156);n.translate(168*.5,156*.5),n.fillStyle="#141022",n.strokeStyle="#090712",n.lineWidth=1.5;for(const a of[-30,0,26])n.fillRect(-18,a-5,36,10),n.strokeRect(-18,a-5,36,10);for(const a of[-1,1]){const r=a*26,o=n.createLinearGradient(r-9,-68,r+9,-46);o.addColorStop(0,a<0?"#9e8dc0":"#655585"),o.addColorStop(.5,"#352b4a"),o.addColorStop(1,"#141022"),n.fillStyle=o,n.beginPath(),n.moveTo(r-8,-46),n.lineTo(r-6,-67),n.lineTo(r+6,-67),n.lineTo(r+8,-46),n.closePath(),n.fill(),n.strokeStyle="#0b0816",n.lineWidth=1.3,n.stroke();const l=[[a*10,-52],[a*30,-56],[a*50,-34],[a*74,-6],[a*70,18],[a*46,40],[a*28,64],[a*14,58],[a*9,28],[a*13,2],[a*9,-24]];Cn(n,l);const c=n.createLinearGradient(-74,-56,74,64);c.addColorStop(0,"#b09bd4"),c.addColorStop(.32,"#69548f"),c.addColorStop(.65,"#3b2c59"),c.addColorStop(1,"#1a122b"),n.fillStyle=c,n.fill(),n.strokeStyle="rgba(12, 8, 24, 0.68)",n.lineWidth=1.2,n.stroke();const h=[[a*14,-40],[a*38,-32],[a*56,-2],[a*44,28],[a*18,44],[a*13,18],[a*17,2]];n.save(),n.translate(1.6,2),Cn(n,h),n.fillStyle="rgba(7, 4, 16, 0.56)",n.fill(),n.restore(),Cn(n,h);const d=n.createLinearGradient(-56,-40,56,44);d.addColorStop(0,"#9b86c4"),d.addColorStop(.42,"#544178"),d.addColorStop(.8,"#2b1f44"),d.addColorStop(1,"#160f26"),n.fillStyle=d,n.fill(),n.strokeStyle="#0e091b",n.lineWidth=1.4,n.stroke();const u=[[a*18,-46],[a*34,-44],[a*37,-34],[a*18,-36]];Cn(n,u),n.fillStyle=a<0?"#c49664":"#805a36",n.fill(),n.strokeStyle="#140c18",n.lineWidth=1.1,n.stroke(),n.strokeStyle="rgba(10, 6, 20, 0.72)",n.lineWidth=1.2,n.beginPath(),n.moveTo(a*20,-14),n.lineTo(a*66,2),n.moveTo(a*22,18),n.lineTo(a*52,26),n.stroke(),qd(n,a<0?-48:34,-18,14,16,3),a<0&&(n.strokeStyle="rgba(235, 224, 255, 0.55)",n.lineWidth=1.3,n.beginPath(),n.moveTo(-30,-55),n.lineTo(-50,-33),n.lineTo(-73,-6),n.stroke())}Wr(n,[[-22,-26],[22,-26],[-34,-6],[34,-6],[-58,4],[58,4],[-34,24],[34,24],[-22,46],[22,46],[-14,10],[14,10]]),Vr(n,168,156,4219,130);for(const a of[-30,26]){const r=n.createLinearGradient(-16,a,16,a);r.addColorStop(0,"#ff44cc"),r.addColorStop(.5,"#ffffff"),r.addColorStop(1,"#ff44cc"),n.strokeStyle="rgba(255, 64, 208, 0.52)",n.lineWidth=6.5,n.beginPath(),n.moveTo(-14,a),n.lineTo(14,a),n.stroke(),n.strokeStyle=r,n.lineWidth=2.4,n.beginPath(),n.moveTo(-13,a),n.lineTo(13,a),n.stroke()}n.fillStyle="#120c1f",n.strokeStyle="#7c669e",n.lineWidth=2.2,n.beginPath(),n.ellipse(0,0,15,22,0,0,Math.PI*2),n.fill(),n.stroke();const i=n.createRadialGradient(0,0,2,0,0,24);i.addColorStop(0,"#ffffff"),i.addColorStop(.24,"#ffa8f4"),i.addColorStop(.52,"#ff33cc"),i.addColorStop(.8,"rgba(216, 36, 196, 0.35)"),i.addColorStop(1,"rgba(216, 36, 196, 0)"),n.fillStyle=i,n.beginPath(),n.arc(0,0,24,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(26, 18, 42, 0.88)",n.lineWidth=2;for(const a of[-10,0,10])n.beginPath(),n.moveTo(-13,a),n.lineTo(-4.5,a),n.moveTo(4.5,a),n.lineTo(13,a),n.stroke();for(const a of[-1,1])n.fillStyle="#ff6ae2",n.beginPath(),n.arc(a*66,12,2.5,0,Math.PI*2),n.fill();return t}function Vf(){const[t,n]=xn(112,112);n.translate(112*.5,112*.5);const i=n.createLinearGradient(-8,-46,8,-30);i.addColorStop(0,"#9684ba"),i.addColorStop(.5,"#3b2e56"),i.addColorStop(1,"#140f24"),n.fillStyle=i,n.beginPath(),n.moveTo(-7,-30),n.lineTo(-5,-45),n.lineTo(5,-45),n.lineTo(7,-30),n.closePath(),n.fill(),n.strokeStyle="#0c0818",n.lineWidth=1.3,n.stroke(),Oi(n,[[0,-38],[16,-32],[38,-8],[42,12],[22,34],[10,44],[5,22],[0,30]]);const r=n.createLinearGradient(-42,-38,42,44);r.addColorStop(0,"#b69fe0"),r.addColorStop(.35,"#685192"),r.addColorStop(.7,"#342552"),r.addColorStop(1,"#171029"),n.fillStyle=r,n.fill(),n.strokeStyle="rgba(11, 7, 22, 0.68)",n.lineWidth=1.15,n.stroke(),n.fillStyle="#b48758",n.fillRect(-10,-28,20,6),n.strokeStyle="#130c1e",n.lineWidth=1,n.strokeRect(-10,-28,20,6);for(const c of[-1,1])n.strokeStyle="rgba(11, 7, 22, 0.74)",n.lineWidth=1.2,n.beginPath(),n.moveTo(c*8,-20),n.lineTo(c*34,4),n.moveTo(c*12,6),n.lineTo(c*26,22),n.stroke();n.strokeStyle="rgba(240, 230, 255, 0.58)",n.lineWidth=1.2,n.beginPath(),n.moveTo(-16,-31),n.lineTo(-37,-8),n.lineTo(-41,12),n.stroke(),Wr(n,[[-16,-12],[16,-12],[-26,8],[26,8],[-12,24],[12,24]],1.2),Vr(n,112,112,5171,75);const o=n.createRadialGradient(0,2,1,0,2,18);return o.addColorStop(0,"#ffffff"),o.addColorStop(.3,"#ff9bf2"),o.addColorStop(.62,"#f032cc"),o.addColorStop(1,"rgba(240, 50, 204, 0)"),n.fillStyle=o,n.beginPath(),n.arc(0,2,18,0,Math.PI*2),n.fill(),Cn(n,[[0,-16],[6,0],[0,20],[-6,0]]),n.fillStyle="#ff6ce6",n.fill(),n.strokeStyle="#ffffff",n.lineWidth=1.1,n.stroke(),t}function Xf(){const[e,t]=xn(144,144),n=144*.5;t.translate(n,n);for(let c=0;c<4;c++){const h=Math.PI*.25+c*Math.PI*.5;t.save(),t.rotate(h),Cn(t,[[-8,-28],[-5,-48],[0,-61],[5,-48],[8,-28]]);const u=t.createLinearGradient(-8,-60,8,-28);u.addColorStop(0,"#a6b2c4"),u.addColorStop(.38,"#3b414f"),u.addColorStop(1,"#12151d"),t.fillStyle=u,t.fill(),t.strokeStyle="#07080d",t.lineWidth=1.5,t.stroke(),t.strokeStyle="rgba(220, 232, 248, 0.48)",t.lineWidth=1,t.beginPath(),t.moveTo(0,-58),t.lineTo(0,-32),t.stroke(),t.restore()}for(let c=0;c<4;c++){const h=c*Math.PI*.5;t.save(),t.rotate(h),Cn(t,[[-11,-30],[-9,-46],[-4,-55],[0,-67],[4,-55],[9,-46],[11,-30]]);const u=t.createLinearGradient(-10,-66,10,-30);u.addColorStop(0,"#eef4fc"),u.addColorStop(.32,"#8b97a8"),u.addColorStop(.68,"#3a404d"),u.addColorStop(1,"#14171f"),t.fillStyle=u,t.fill(),t.strokeStyle="#080a10",t.lineWidth=1.6,t.stroke(),Cn(t,[[-12,-26],[-9,-44],[0,-49],[9,-44],[12,-26]]);const p=t.createLinearGradient(-11,-48,11,-26);p.addColorStop(0,"#d83858"),p.addColorStop(.5,"#8a162e"),p.addColorStop(1,"#3d0814"),t.fillStyle=p,t.fill(),t.strokeStyle="#0b0910",t.lineWidth=1.4,t.stroke(),t.restore()}const i=[],a=40;for(let c=0;c<8;c++){const h=Math.PI*2*c/8+Math.PI/8;i.push([Math.cos(h)*a,Math.sin(h)*a])}Cn(t,i);const r=t.createLinearGradient(-38,-38,38,38);r.addColorStop(0,"#6a7284"),r.addColorStop(.32,"#343946"),r.addColorStop(.68,"#1b1e28"),r.addColorStop(1,"#0c0e14"),t.fillStyle=r,t.fill(),t.strokeStyle="rgba(6, 7, 12, 0.72)",t.lineWidth=1.25,t.stroke(),t.strokeStyle="rgba(228, 236, 248, 0.5)",t.lineWidth=1.3,t.beginPath(),t.moveTo(i[4][0],i[4][1]),t.lineTo(i[5][0],i[5][1]),t.lineTo(i[6][0],i[6][1]),t.stroke();for(let c=0;c<4;c++){const h=c*Math.PI*.5+.14,d=(c+1)*Math.PI*.5-.14;t.beginPath(),t.arc(0,0,32,h,d),t.arc(0,0,21,d,h,!0),t.closePath();const u=t.createLinearGradient(-32,-32,32,32);u.addColorStop(0,"#c92e4e"),u.addColorStop(.5,"#7c142a"),u.addColorStop(1,"#3b0713"),t.fillStyle=u,t.fill(),t.strokeStyle="#0a0910",t.lineWidth=1.4,t.stroke()}const o=[];for(let c=0;c<8;c++){const h=Math.PI*2*c/8+Math.PI/8;o.push([Math.cos(h)*33.5,Math.sin(h)*33.5])}Wr(t,o,1.5),Vr(t,144,144,6397,95),t.fillStyle="#11131b",t.strokeStyle="#6c7484",t.lineWidth=2,t.beginPath(),t.arc(0,0,19.5,0,Math.PI*2),t.fill(),t.stroke();const l=t.createRadialGradient(0,0,1.5,0,0,18.5);l.addColorStop(0,"#ffffff"),l.addColorStop(.24,"#ff9aa8"),l.addColorStop(.54,"#ff1f4c"),l.addColorStop(.84,"#8c0824"),l.addColorStop(1,"rgba(140, 8, 36, 0)"),t.fillStyle=l,t.beginPath(),t.arc(0,0,18.5,0,Math.PI*2),t.fill(),t.fillStyle="#181b24",t.strokeStyle="#8b94a4",t.lineWidth=.9;for(let c=0;c<4;c++){const h=c*Math.PI*.5+Math.PI*.25;t.save(),t.rotate(h),t.beginPath(),t.moveTo(-3.2,-19),t.lineTo(3.2,-19),t.lineTo(2,-10.5),t.lineTo(-2,-10.5),t.closePath(),t.fill(),t.stroke(),t.restore()}return e}const Yf={bg_stage1:Fc,bg_stage2:Fc,enemy_raptor:Bc,enemy_mortar:Oc,boss_foundry:Gc,player_jet:Ff,wingman:Bf,enemy_scout:Bc,enemy_gunship:Oc,enemy_laser:Of,enemy_shield_vanguard:Hf,enemy_splitter:Wf,enemy_splitter_child:Vf,enemy_seeker_mine:Xf,midboss_cruiser:Gf,boss_carrier:Gc};class qf{sprites=new Map;shadows=new Map;loadedKeys=new Set;realAssetKeys=new Set;loadPromise=null;bakeAndCacheShadow(e,t){if(e==="bg_stage1"||e==="bg_stage2")return null;const n=Nf(t);return n&&this.shadows.set(e,n),n}ensureFallback(e){const t=this.sprites.get(e);if(t instanceof HTMLCanvasElement)return e!=="bg_stage1"&&e!=="bg_stage2"&&!this.shadows.has(e)&&this.bakeAndCacheShadow(e,t),t;const n=Yf[e]();return this.sprites.set(e,n),this.bakeAndCacheShadow(e,n),n}loadAll(e){if(this.loadPromise)return this.loadPromise;for(const n of eo)this.ensureFallback(n);const t=eo.map(n=>{const i=Uf(n);return i?new Promise(a=>{const r=new Image;r.decoding="async",r.onload=()=>{this.sprites.set(n,r),this.bakeAndCacheShadow(n,r),this.realAssetKeys.add(n),this.loadedKeys.add(n),a()},r.onerror=()=>{this.ensureFallback(n),this.loadedKeys.add(n),a()},r.src=i}):(this.loadedKeys.add(n),Promise.resolve())});return this.loadPromise=Promise.all(t.map(n=>n.then(()=>e?.(this.getLoadProgress())))).then(()=>{}),this.loadPromise}get(e){const t=this.sprites.get(e);return t||this.ensureFallback(e)}getShadow(e){if(e==="bg_stage1"||e==="bg_stage2")return null;const t=this.shadows.get(e);if(t)return t;const n=this.get(e);return this.bakeAndCacheShadow(e,n)}isLoaded(e){return this.loadedKeys.has(e)}isUsingRealAsset(e){return this.realAssetKeys.has(e)}getLoadProgress(){return this.loadedKeys.size/eo.length}}const Ms=new qf;function $f(){if(typeof window>"u")return{debug:!1,autostart:!1,seek:null,renderer:null,mode:null};const s=new URLSearchParams(window.location.search),e=s.get("debug")==="1"||s.get("debug")==="true",t=s.get("autostart")==="1"||s.get("autostart")==="true",n=s.get("seek");let i=null;if(n!==null&&n.trim()!==""){const c=Number(n);Number.isFinite(c)&&c>=0&&(i=c)}const a=s.get("renderer"),r=a==="3d"||a==="2d"?a:null,o=s.get("mode");return{debug:e,autostart:t,seek:i,renderer:r,mode:o==="campaign"||o==="endless"||o==="daily"?o:null}}const to=120,Kf=7200;class Zf{windowBuf=new Float64Array(to);windowIdx=0;windowCount=0;samples=[];recordFrame(e){!Number.isFinite(e)||e<=0||e>1e3||(this.windowBuf[this.windowIdx]=e,this.windowIdx=(this.windowIdx+1)%to,this.windowCount<to&&this.windowCount++,this.samples.length>=Kf&&this.samples.shift(),this.samples.push(e))}reset(){this.windowIdx=0,this.windowCount=0,this.samples.length=0}getWindowAvgMs(){if(this.windowCount===0)return 0;let e=0;for(let t=0;t<this.windowCount;t++)e+=this.windowBuf[t];return e/this.windowCount}getSnapshot(){const e=this.getWindowAvgMs(),t=e>0?1e3/e:0,n=this.samples.length;if(n===0)return{sampleCount:0,fps:0,avgFrameMs:0,worst1PctFrameMs:0,maxFrameMs:0,windowAvgMs:0};let i=0,a=0;for(let d=0;d<n;d++){const u=this.samples[d];i+=u,u>a&&(a=u)}const r=i/n,o=this.samples.slice().sort((d,u)=>u-d),l=Math.max(1,Math.ceil(n*.01));let c=0;for(let d=0;d<l;d++)c+=o[d];const h=c/l;return{sampleCount:n,fps:Number(t.toFixed(1)),avgFrameMs:Number(r.toFixed(2)),worst1PctFrameMs:Number(h.toFixed(2)),maxFrameMs:Number(a.toFixed(2)),windowAvgMs:Number(e.toFixed(2))}}}class Jf{el;sources;lastUpdateMs=0;constructor(e,t){this.sources=t;const n=document.createElement("div");n.id="debug-panel",n.setAttribute("aria-hidden","true"),n.style.position="absolute",n.style.top="6px",n.style.left="6px",n.style.zIndex="50",n.style.pointerEvents="none",n.style.padding="5px 8px",n.style.background="rgba(4, 10, 18, 0.78)",n.style.border="1px solid rgba(86, 220, 248, 0.5)",n.style.color="#d8f4ff",n.style.fontFamily='"JetBrains Mono", ui-monospace, monospace',n.style.fontSize="10px",n.style.lineHeight="1.35",n.style.whiteSpace="pre",n.style.letterSpacing="0.02em",e.appendChild(n),this.el=n,this.refresh(performance.now(),!0)}refresh(e,t=!1){if(!t&&e-this.lastUpdateMs<200)return;this.lastUpdateMs=e;const n=this.sources.getContext(),i=this.sources.getPerfTracker().getSnapshot(),a=n.enemies.length+n.playerBullets.length+n.enemyBullets.length+n.pickups.length;let r=0;for(let f=0;f<n.particles.length;f++)n.particles[f].active&&r++;const o=this.sources.getAudioState(),l=this.sources.getQualityLabel(),c=this.sources.getDrawCalls(),h=c===null?"n/a":String(c),d=this.sources.getExposure?this.sources.getExposure():null,u=d===null?"":` | EXP: ${d.toFixed(2)}`;this.el.textContent=[`FPS: ${i.fps.toFixed(1)} | AVG: ${i.windowAvgMs.toFixed(1)}ms`,`ENT: ${a} | PTC: ${r} | DC: ${h}${u}`,`AUD: ${o} | QUAL: ${l}`].join(`
`)}destroy(){this.el.remove()}}const H=540,be=960,Qf=7,jf=36,zc=3,Hc=1,ep=6,tp=1.8,$d=300,ci=100,un=5,Kn=4,dr=270;function np(){return{x:H*.5,y:be*.78,vx:0,vy:0,targetX:H*.5,targetY:be*.78,roll:0,width:66,height:76,hitboxRadius:Qf,grazeRadius:jf,hp:zc,maxHp:zc,shield:Hc,maxShield:Hc,shieldRechargeTimer:0,shieldRechargeDelay:ep,shieldBreakFlash:0,invulnTimer:0,hitFlashTimer:0,weaponType:"plasma",weaponLevel:1,fireCooldown:0,wingmen:0,wingmanUnits:[],energy:100,maxEnergy:$d,skillCooldowns:{emp:0,storm:0,beam:0},skillMaxCooldowns:{emp:4,storm:8,beam:12},perks:{stacks:{},fireRateMult:1,damageMult:1,energyGainMult:1,pickupRadiusMult:1,chainLightningLevel:0,empConvertBonus:1,killsPerShieldCharge:0,killShieldCounter:0,extraSalvoMissiles:0,grazeEnergyBonus:1,bonusPierce:0,cryoSlowFactor:1,droneFireRateMult:1,killsPerHeal:0,killHealCounter:0,synergies:[]},alive:!0}}function no(s=null,e="王牌飞行员"){const t={phase:"title",time:0,dt:0,unscaledDt:0,nextEntityId:1,input:{mode:"pointer",pointerActive:!1,pointerDown:!1,pointerX:H*.5,pointerY:be*.78,isTouch:!1,moveX:0,moveY:0,keys:{},triggerEmp:!1,triggerStorm:!1,triggerBeam:!1,triggerPause:!1},player:np(),visibleTop:0,playerBullets:[],playerLaser:{active:!1,x:H*.5,y:be*.78,endY:0,width:14,color:"#b46cff",intensity:0,damagePerSec:0,overloaded:!1},enemyBullets:[],enemies:[],telegraphs:[],pickups:[],particles:[],lightningArcs:[],floatingTexts:[],skills:{empWaves:[],storm:{active:!1,timer:0,duration:4.2,drones:[]},beam:{active:!1,phase:"charge",timer:0,duration:3.35,x:H*.5,y:be*.78,width:0,maxWidth:168},bulletTime:{active:!1,timer:0,duration:2.2,timeScale:.3,cooldown:0}},boss:{active:!1,enemyId:null,name:"苍穹裁决者",subtitle:"SKY ARBITER // FLAGSHIP CARRIER",phase:1,maxPhases:3,hp:0,maxHp:0,warningActive:!1,warningTimer:0,phaseTransitionTimer:0,turretsRemaining:0,turretsTotal:0,defeated:!1},stage:{mode:"campaign",sector:1,endlessLevel:1,elapsed:0,duration:dr,act:1,actLabel:"ACT I · 破云升空",waveIndex:0,scrollSpeed:120,bgOffset:0,cloudSpeedMult:1,midBossSpawned:!1,midBossDefeated:!1,bossSpawned:!1,upgradeTriggersDone:0,pendingUpgrade:!1,stageCompleted:!1,victorySequenceTimer:0},screen:{shakeTime:0,shakeDuration:.25,shakeIntensity:0,hitStopTimer:0,flashAlpha:0,flashColor:"#ffffff",vignetteAlpha:0,vignetteColor:"#38e8ff",bannerText:"",bannerSubtext:"",bannerTimer:0,bannerColor:"#38e8ff",slowMoScale:1},stats:{score:0,combo:0,maxCombo:0,comboTimer:0,enemiesKilled:0,enemiesSpawned:0,bulletsCleared:0,grazeCount:0,damageTaken:0,noDamage:!0,elapsedTime:0,stageCleared:!1,rank:"B",title:"霓虹新翼",dominantWeapon:"plasma",weaponUseTime:{plasma:0,laser:0,missile:0},chosenUpgrades:[],skillsUsed:0,challengeBeaten:!1},challenge:s,upgradeChoices:[],audioQueue:[],settings:{muted:!1,bgmVolume:.5,sfxVolume:.75,playerName:e},allocId(){return t.nextEntityId++},pushAudio(n,i=1,a=0){t.audioQueue.push({type:n,intensity:i,pan:a})},addShake(n,i=.22){(n>=t.screen.shakeIntensity||t.screen.shakeTime<=0)&&(t.screen.shakeIntensity=n,t.screen.shakeDuration=i,t.screen.shakeTime=i)},triggerHitStop(n){t.screen.hitStopTimer=Math.max(t.screen.hitStopTimer,n)},addFlash(n,i=.35){t.screen.flashColor=n,t.screen.flashAlpha=Math.max(t.screen.flashAlpha,i)},showBanner(n,i="",a=2.6,r="#38e8ff"){t.screen.bannerText=n,t.screen.bannerSubtext=i,t.screen.bannerTimer=a,t.screen.bannerColor=r},spawnText(n,i,a,r="#ffe074",o=16,l=!0){t.floatingTexts.push({id:t.allocId(),x:n,y:i,vy:-48,text:a,color:r,size:o,life:.85,maxLife:.85,bold:l})},requestUpgradeChoice(){t.stage.pendingUpgrade=!0}};return t}const qs=1/60,ip=qs-.0015,sp=.05,ap=3,rp=48,op=180;function lp(s){return typeof s.setHudRenderer=="function"}function Ii(s,e,t){return s<e?e:s>t?t:s}function Wc(s){if(!(s instanceof HTMLElement))return!1;const e=s.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||s.isContentEditable}class cp{canvas;assets;renderer;particles;combat;stage;audio;ui;onFrameSample;onViewportResize;ctx;running=!1;destroyed=!1;rafId=null;resizeDebounceId=null;lastTimestamp=0;accumulator=0;needsInitialRender=!0;lastWheelTriggerMs=0;cleanupListeners=[];constructor(e){if(this.canvas=e.canvas,this.assets=e.assets,this.renderer=e.renderer,this.particles=e.particles,this.combat=e.combat,this.stage=e.stage,this.audio=e.audio,this.ui=e.ui,this.onFrameSample=e.onFrameSample,this.onViewportResize=e.onViewportResize,this.ctx=no(e.challenge??null,e.playerName??"王牌飞行员"),lp(this.renderer)){const t=e.hudRenderer??((n,i)=>{this.ui.renderHud(n,i)});this.renderer.setHudRenderer(t)}e.uiRoot&&this.ui.mount(e.uiRoot,this.getUICallbacks()),this.bindEvents(),this.renderer.resize(),this.ui.sync(this.ctx)}getContext(){return this.ctx}getUICallbacks(){return{onStartGame:()=>this.startNewRun(),onRestartGame:()=>this.startNewRun(),onResumeGame:()=>this.resume(),onPauseGame:()=>this.pause(),onReturnTitle:()=>this.returnToTitle(),onSelectUpgrade:e=>this.selectUpgrade(e),onTriggerSkill:e=>this.triggerSkill(e),onToggleMute:()=>this.toggleMute(),onUpdatePlayerName:e=>this.setPlayerName(e)}}start(){this.destroyed||this.running||(this.running=!0,this.lastTimestamp=0,this.accumulator=0,this.needsInitialRender=!0,this.rafId=requestAnimationFrame(this.frameLoop))}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}destroy(){this.stop(),this.destroyed=!0,this.resizeDebounceId!==null&&(window.clearTimeout(this.resizeDebounceId),this.resizeDebounceId=null),this.audio.stopBgm();for(let e=0;e<this.cleanupListeners.length;e++)this.cleanupListeners[e]();this.cleanupListeners.length=0}startNewRun(){const e={...this.ctx.settings},t=this.ctx.challenge?{...this.ctx.challenge}:null;this.ctx=no(t,e.playerName),this.ctx.settings=e,this.ctx.phase="playing",this.combat.reset(this.ctx),this.stage.reset(this.ctx),this.audio.unlock(),this.audio.setMuted(this.ctx.settings.muted),this.ctx.pushAudio("ui_click",.8),this.ui.sync(this.ctx)}pause(){this.ctx.phase==="playing"&&(this.ctx.phase="paused",this.clearTransientInputs(),this.ui.sync(this.ctx))}resume(){this.ctx.phase==="paused"&&(this.audio.unlock(),this.clearTransientInputs(),this.ctx.phase="playing",this.lastTimestamp=0,this.accumulator=0,this.needsInitialRender=!0,this.ctx.pushAudio("ui_click",.7),this.ui.sync(this.ctx))}returnToTitle(){const e={...this.ctx.settings},t=this.ctx.challenge?{...this.ctx.challenge}:null;this.ctx=no(t,e.playerName),this.ctx.settings=e,this.ctx.phase="title",this.clearTransientInputs(),this.audio.stopBgm(),this.ctx.pushAudio("ui_click",.7),this.ui.sync(this.ctx)}selectUpgrade(e){this.ctx.phase==="upgrade"&&(this.combat.applyUpgradeChoice(this.ctx,e),this.ctx.upgradeChoices=[],this.clearTransientInputs(),this.ctx.phase="playing",this.particles.spawn(this.ctx,{kind:"ring",x:this.ctx.player.x,y:this.ctx.player.y,size:16,endSize:112,color:"#48f5aa",alpha:.95,life:.42,additive:!0}),this.ctx.pushAudio("upgrade_pick",1),this.lastTimestamp=0,this.accumulator=0,this.needsInitialRender=!0,this.ui.sync(this.ctx))}triggerSkill(e){this.ctx.phase==="playing"&&(this.audio.unlock(),e==="emp"?this.ctx.input.triggerEmp=!0:e==="storm"?this.ctx.input.triggerStorm=!0:e==="beam"&&(this.ctx.input.triggerBeam=!0))}toggleMute(){this.audio.unlock(),this.ctx.settings.muted=!this.ctx.settings.muted,this.audio.setMuted(this.ctx.settings.muted),this.ctx.settings.muted||this.ctx.pushAudio("ui_click",.7),this.ui.sync(this.ctx)}setPlayerName(e){const t=e.trim().slice(0,16)||"王牌飞行员";this.ctx.settings.playerName=t,this.ui.sync(this.ctx)}frameLoop=e=>{if(!this.running||this.destroyed)return;if(this.lastTimestamp===0)this.lastTimestamp=e;else{const a=e-this.lastTimestamp;this.onFrameSample&&a>0&&this.onFrameSample(a,e)}const t=Ii((e-this.lastTimestamp)/1e3,0,sp);this.lastTimestamp=e,this.accumulator+=t;let n=0;for(;this.accumulator>=ip&&n<ap;)this.capturePrevPositions(this.ctx),this.stepFixed(qs),this.accumulator=Math.max(0,this.accumulator-qs),n++;this.accumulator>qs*1.5&&(this.accumulator=0);const i=this.ctx.phase==="playing"&&this.ctx.screen.hitStopTimer<=0;this.ctx.renderAlpha=i?Ii(this.accumulator/qs,0,1):1,(n>0||this.needsInitialRender)&&(this.needsInitialRender=!1,this.audio.update(this.ctx),this.ui.sync(this.ctx)),this.renderer.render(this.ctx,this.assets,this.particles),this.rafId=requestAnimationFrame(this.frameLoop)};capturePrevPositions(e){const t=e.player;t.prevX=t.x,t.prevY=t.y;for(let n=0;n<t.wingmanUnits.length;n++){const i=t.wingmanUnits[n];i.prevX=i.x,i.prevY=i.y}for(let n=0;n<e.enemies.length;n++){const i=e.enemies[n];i.prevX=i.x,i.prevY=i.y}for(let n=0;n<e.playerBullets.length;n++){const i=e.playerBullets[n];i.prevX=i.x,i.prevY=i.y}for(let n=0;n<e.enemyBullets.length;n++){const i=e.enemyBullets[n];i.prevX=i.x,i.prevY=i.y}for(let n=0;n<e.pickups.length;n++){const i=e.pickups[n];i.prevX=i.x,i.prevY=i.y}}stepFixed(e){const t=this.ctx;if(t.unscaledDt=e,t.input.triggerPause){if(t.input.triggerPause=!1,t.phase==="playing"){this.pause();return}if(t.phase==="paused"){this.resume();return}}if(t.phase!=="playing"){t.dt=e,t.time+=e,t.phase==="title"?(t.stage.bgOffset+=72*e,t.player.x=H*.5+Math.sin(t.time*1.35)*26,t.player.y=be*.77+Math.cos(t.time*2.1)*7,t.player.roll=Math.cos(t.time*1.35)*.35):(t.phase==="victory"||t.phase==="gameover")&&(t.stage.bgOffset+=52*e,this.particles.update(t,e*.65),this.updateScreenEffects(t,e));return}if(this.updateScreenEffects(t,e),t.screen.hitStopTimer>0){t.screen.hitStopTimer=Math.max(0,t.screen.hitStopTimer-e),t.dt=0,t.time+=e*.25;return}const n=t.skills.bulletTime.active?Ii(t.skills.bulletTime.timeScale,.1,1):1,i=Ii(t.screen.slowMoScale,.1,1),a=n*i,r=e*a;t.dt=r,t.time+=e;const o=t.stage.bgOffset;if(this.combat.update(t,r,this.particles),this.stage.update(t,r,this.particles),t.stage.bgOffset===o&&(t.stage.bgOffset+=t.stage.scrollSpeed*r),this.particles.update(t,Math.max(r,e*.45)),t.input.triggerEmp=!1,t.input.triggerStorm=!1,t.input.triggerBeam=!1,t.stage.pendingUpgrade&&t.phase==="playing"){t.stage.pendingUpgrade=!1;const l=this.combat.rollUpgradeChoices(t,3);if(l.length>0){t.upgradeChoices=l,t.phase="upgrade",this.clearTransientInputs(),t.pushAudio("upgrade_open",1);return}}if(t.phase==="playing"&&(!t.player.alive||t.player.hp<=0)){t.player.alive=!1,t.phase="gameover",this.clearTransientInputs(),t.pushAudio("gameover_jingle",1);return}t.phase==="playing"&&t.stage.stageCompleted&&t.stage.victorySequenceTimer<=0&&(t.stats.stageCleared=!0,t.phase="victory",this.clearTransientInputs(),t.pushAudio("victory_fanfare",1))}updateScreenEffects(e,t){const n=e.screen;n.shakeTime>0&&(n.shakeTime=Math.max(0,n.shakeTime-t),n.shakeTime===0&&(n.shakeIntensity=0)),n.flashAlpha>0&&(n.flashAlpha=Math.max(0,n.flashAlpha-t*2.4)),n.vignetteAlpha>0&&(n.vignetteAlpha=Math.max(0,n.vignetteAlpha-t*1.4)),n.bannerTimer>0&&(n.bannerTimer=Math.max(0,n.bannerTimer-t))}mapClientToGame(e,t){const n=this.canvas.getBoundingClientRect(),i=this.renderer.clientToGame?.(e,t,n);let a,r;if(i)a=i.x,r=i.y;else{const o=this.renderer.getViewportTransform?.();if(o&&o.scale>0)a=(e-n.left-o.offsetX)/o.scale,r=(t-n.top-o.offsetY)/o.scale;else{const l=Math.max(1,n.width),c=Math.max(1,n.height);a=(e-n.left)/l*H,r=(t-n.top)/c*be}}return{x:Ii(a,16,H-16),y:Ii(r,24,be-24)}}updateKeyboardMoveVector(){const e=this.ctx.input.keys;let t=0,n=0;if((e.KeyA||e.ArrowLeft)&&(t-=1),(e.KeyD||e.ArrowRight)&&(t+=1),(e.KeyW||e.ArrowUp)&&(n-=1),(e.KeyS||e.ArrowDown)&&(n+=1),t!==0&&n!==0){const i=Math.SQRT1_2;t*=i,n*=i}this.ctx.input.moveX=t,this.ctx.input.moveY=n,(t!==0||n!==0)&&(this.ctx.input.mode="keyboard")}clearTransientInputs(){const e=this.ctx.input;e.pointerDown=!1,e.moveX=0,e.moveY=0,e.keys={},e.triggerEmp=!1,e.triggerStorm=!1,e.triggerBeam=!1,e.triggerPause=!1}bindEvents(){const e=(l,c,h,d)=>{l.addEventListener(c,h,d),this.cleanupListeners.push(()=>l.removeEventListener(c,h,d))},t=(l,c,h)=>{document.addEventListener(l,c,h),this.cleanupListeners.push(()=>document.removeEventListener(l,c,h))},n=(l,c,h)=>{this.canvas.addEventListener(l,c,h),this.cleanupListeners.push(()=>this.canvas.removeEventListener(l,c,h))},i=()=>{this.resizeDebounceId!==null&&window.clearTimeout(this.resizeDebounceId),this.resizeDebounceId=window.setTimeout(()=>{this.resizeDebounceId=null,this.renderer.resize(),this.onViewportResize?.()},100)};if(e(window,"resize",i),window.visualViewport){const l=window.visualViewport;l.addEventListener("resize",i),this.cleanupListeners.push(()=>l.removeEventListener("resize",i))}const a=()=>{this.ctx.phase==="playing"?this.pause():this.clearTransientInputs()};e(window,"blur",a),t("visibilitychange",()=>{document.hidden&&a()}),n("contextmenu",l=>{l.preventDefault()}),n("dragstart",l=>{l.preventDefault()}),n("selectstart",l=>{l.preventDefault()}),e(window,"mousemove",l=>{const c=this.canvas.getBoundingClientRect();if(!(l.clientX>=c.left&&l.clientX<=c.right&&l.clientY>=c.top&&l.clientY<=c.bottom)&&!this.ctx.input.pointerDown&&this.ctx.phase!=="playing")return;const d=this.mapClientToGame(l.clientX,l.clientY);this.ctx.input.mode="pointer",this.ctx.input.isTouch=!1,this.ctx.input.pointerActive=!0,this.ctx.input.pointerX=d.x,this.ctx.input.pointerY=d.y}),n("mousedown",l=>{this.audio.unlock(),l.button===2&&l.preventDefault();const c=this.mapClientToGame(l.clientX,l.clientY);this.ctx.input.mode="pointer",this.ctx.input.isTouch=!1,this.ctx.input.pointerActive=!0,this.ctx.input.pointerX=c.x,this.ctx.input.pointerY=c.y,l.button===0?(this.ctx.input.pointerDown=!0,this.ctx.phase==="playing"&&(this.ctx.input.triggerEmp=!0)):l.button===2&&this.ctx.phase==="playing"&&(this.ctx.input.triggerStorm=!0)}),e(window,"mouseup",l=>{this.audio.unlock(),l.button===0&&(this.ctx.input.pointerDown=!1)}),n("wheel",l=>{if(this.ctx.phase!=="playing")return;l.preventDefault();const c=performance.now();c-this.lastWheelTriggerMs>=op&&(this.lastWheelTriggerMs=c,this.audio.unlock(),this.ctx.input.triggerBeam=!0)},{passive:!1});const r=l=>{if(l.touches.length===0)return;l.preventDefault(),this.audio.unlock();const c=l.touches[0],h=this.mapClientToGame(c.clientX,c.clientY);this.ctx.input.mode="pointer",this.ctx.input.isTouch=!0,this.ctx.input.pointerActive=!0,this.ctx.input.pointerDown=!0,this.ctx.input.pointerX=h.x,this.ctx.input.pointerY=Ii(h.y-rp,24,be-24)};n("touchstart",r,{passive:!1}),n("touchmove",r,{passive:!1});const o=l=>{this.audio.unlock(),l.touches.length===0&&(this.ctx.input.pointerDown=!1)};n("touchend",o,{passive:!0}),n("touchcancel",o,{passive:!0}),e(window,"keydown",l=>{if(Wc(l.target)||Wc(document.activeElement))return;this.audio.unlock();const c=l.code;if((c==="ArrowUp"||c==="ArrowDown"||c==="ArrowLeft"||c==="ArrowRight"||c==="Space")&&l.preventDefault(),this.ctx.input.keys[c]=!0,c==="KeyW"||c==="KeyS"||c==="KeyA"||c==="KeyD"||c==="ArrowUp"||c==="ArrowDown"||c==="ArrowLeft"||c==="ArrowRight"){this.updateKeyboardMoveVector();return}if(!l.repeat){if(c==="Escape"||c==="KeyP"){this.ctx.input.triggerPause=!0;return}this.ctx.phase==="playing"&&(c==="KeyQ"?this.ctx.input.triggerEmp=!0:c==="KeyE"?this.ctx.input.triggerStorm=!0:(c==="Space"||c==="ShiftLeft"||c==="ShiftRight")&&(this.ctx.input.triggerBeam=!0))}}),e(window,"keyup",l=>{delete this.ctx.input.keys[l.code],this.updateKeyboardMoveVector()})}}const _n={cyan:{r:56,g:232,b:255},purple:{r:180,g:108,b:255},magenta:{r:255,g:68,b:204},gold:{r:255,g:214,b:92},orange:{r:255,g:132,b:56},emerald:{r:52,g:245,b:154},red:{r:255,g:52,b:96},white:{r:240,g:248,b:255}},hp=64;function ct(s,e){const t=document.createElement("canvas");t.width=s,t.height=e;const n=t.getContext("2d");if(!n)throw new Error("Failed to create offscreen 2D canvas for GlowCache");return[t,n]}function io(s){const e=s.trim(),t=e.startsWith("#")?e.slice(1):e;if(t.length===3){const i=parseInt(t[0]+t[0],16),a=parseInt(t[1]+t[1],16),r=parseInt(t[2]+t[2],16);if(!Number.isNaN(i)&&!Number.isNaN(a)&&!Number.isNaN(r))return{r:i,g:a,b:r}}else if(t.length===6){const i=parseInt(t.slice(0,2),16),a=parseInt(t.slice(2,4),16),r=parseInt(t.slice(4,6),16);if(!Number.isNaN(i)&&!Number.isNaN(a)&&!Number.isNaN(r))return{r:i,g:a,b:r}}const n=e.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);return n?{r:Math.min(255,Number(n[1])),g:Math.min(255,Number(n[2])),b:Math.min(255,Number(n[3]))}:_n.cyan}function tt(s,e){return`rgba(${s.r}, ${s.g}, ${s.b}, ${e})`}function Vc(s,e=64){const[t,n]=ct(e,e),i=e*.5,a=n.createRadialGradient(i,i,0,i,i,i);return a.addColorStop(0,"rgba(255, 255, 255, 0.92)"),a.addColorStop(.18,tt(s,.85)),a.addColorStop(.44,tt(s,.34)),a.addColorStop(.74,tt(s,.09)),a.addColorStop(1,tt(s,0)),n.fillStyle=a,n.fillRect(0,0,e,e),t}function so(s){const[n,i]=ct(256,112),a={r:Math.round(s.r*.28+135*.72),g:Math.round(s.g*.28+168*.72),b:Math.round(s.b*.28+206*.72)},r=[[128,56,118,44,.16],[82,50,76,30,.12],[176,62,78,30,.11]];for(const[o,l,c,h,d]of r){i.save(),i.translate(o,l),i.scale(1,h/c);const u=i.createRadialGradient(0,0,c*.08,0,0,c);u.addColorStop(0,tt(a,d)),u.addColorStop(.5,tt(a,d*.44)),u.addColorStop(1,tt(a,0)),i.fillStyle=u,i.beginPath(),i.arc(0,0,c,0,Math.PI*2),i.fill(),i.restore()}return n}function dp(){const[t,n]=ct(340,92),i=[[170,48,160,30,.42,!1],[112,42,102,22,.34,!0],[228,52,96,20,.3,!1],[152,36,84,15,.24,!0]];for(const[a,r,o,l,c,h]of i){n.save(),n.translate(a,r),n.scale(1,l/o);const d=n.createRadialGradient(0,0,o*.06,0,0,o);h?(d.addColorStop(0,`rgba(232, 238, 246, ${c})`),d.addColorStop(.48,`rgba(176, 202, 232, ${c*.42})`),d.addColorStop(1,"rgba(130, 168, 212, 0)")):(d.addColorStop(0,`rgba(176, 204, 234, ${c})`),d.addColorStop(.55,`rgba(112, 150, 196, ${c*.38})`),d.addColorStop(1,"rgba(92, 128, 178, 0)")),n.fillStyle=d,n.beginPath(),n.arc(0,0,o,0,Math.PI*2),n.fill(),n.restore()}return t}function ao(s){const[t,n]=ct(96,96),i=96*.5,a={0:{core:{r:18,g:22,b:30},rim:{r:44,g:50,b:64},highlight:{r:112,g:120,b:136}},1:{core:{r:28,g:32,b:42},rim:{r:62,g:68,b:82},highlight:{r:132,g:138,b:150}},2:{core:{r:22,g:18,b:22},rim:{r:54,g:40,b:38},highlight:{r:126,g:98,b:86}}},r={0:[[0,0,32,.9],[-14,-9,24,.72],[15,-6,22,.68],[-10,13,21,.66],[12,14,23,.7]],1:[[0,2,30,.88],[-16,-4,23,.74],[13,-12,22,.66],[16,10,21,.68],[-7,15,22,.64]],2:[[0,0,31,.92],[-12,-13,22,.72],[16,-3,24,.7],[-14,10,22,.66],[8,15,20,.64]]},o=a[s],l=r[s];for(let h=0;h<l.length;h++){const[d,u,f,p]=l[h],v=i+d,m=i+u,g=n.createRadialGradient(v-f*.22,m-f*.22,f*.08,v,m,f);g.addColorStop(0,tt(o.rim,p*.92)),g.addColorStop(.52,tt(o.core,p*.78)),g.addColorStop(1,tt(o.core,0)),n.fillStyle=g,n.beginPath(),n.arc(v,m,f,0,Math.PI*2),n.fill()}const c=n.createRadialGradient(i-12,i-12,2,i-10,i-10,26);return c.addColorStop(0,tt(o.highlight,.26)),c.addColorStop(.6,tt(o.highlight,.08)),c.addColorStop(1,tt(o.highlight,0)),n.fillStyle=c,n.beginPath(),n.arc(i-10,i-10,26,0,Math.PI*2),n.fill(),t}function up(){const[e,t]=ct(76,76),n=76*.5,i=t.createRadialGradient(n,n,8,n,n,36);i.addColorStop(0,"rgba(6, 7, 12, 0.96)"),i.addColorStop(.46,"rgba(12, 14, 20, 0.86)"),i.addColorStop(.74,"rgba(20, 20, 26, 0.42)"),i.addColorStop(1,"rgba(12, 14, 20, 0)"),t.fillStyle=i,t.fillRect(0,0,76,76);const a=13;t.beginPath();for(let o=0;o<a;o++){const l=Math.PI*2*o/a,c=18.5+Math.sin(o*4.7)*3.8+Math.cos(o*2.3)*2.2,h=n+Math.cos(l)*c,d=n+Math.sin(l)*c;o===0?t.moveTo(h,d):t.lineTo(h,d)}t.closePath(),t.fillStyle="#090b11",t.fill(),t.lineWidth=1.6,t.strokeStyle="rgba(72, 82, 98, 0.65)",t.stroke(),t.beginPath(),t.arc(n+1,n+1,13.5,0,Math.PI*2),t.fillStyle="#05060a",t.fill(),t.strokeStyle="rgba(148, 162, 182, 0.36)",t.lineWidth=1.1,t.beginPath(),t.arc(n,n,15.5,Math.PI*.9,Math.PI*1.55),t.stroke();const r=[[[0,0],[-6,-4],[-11,-8]],[[1,1],[7,-2],[12,3]],[[-1,2],[-3,8],[2,12]]];t.lineCap="round",t.strokeStyle="rgba(210, 74, 26, 0.58)",t.lineWidth=1.3;for(const o of r){t.beginPath(),t.moveTo(n+o[0][0],n+o[0][1]);for(let l=1;l<o.length;l++)t.lineTo(n+o[l][0],n+o[l][1]);t.stroke()}return e}function Xc(s,e=128){const[t,n]=ct(e,e),i=e*.5,a=n.createRadialGradient(i,i,0,i,i,i);return a.addColorStop(0,tt(s,.76)),a.addColorStop(.26,tt(s,.44)),a.addColorStop(.58,tt(s,.14)),a.addColorStop(1,tt(s,0)),n.fillStyle=a,n.fillRect(0,0,e,e),t}function fp(){const[e,t]=ct(128,128);t.save(),t.translate(128*.5,128*.5),t.rotate(-.62);const n=t.createLinearGradient(-22,0,22,0);n.addColorStop(0,"rgba(180, 224, 255, 0)"),n.addColorStop(.28,"rgba(204, 234, 255, 0.34)"),n.addColorStop(.5,"rgba(255, 250, 236, 0.94)"),n.addColorStop(.72,"rgba(204, 234, 255, 0.30)"),n.addColorStop(1,"rgba(180, 224, 255, 0)"),t.fillStyle=n,t.fillRect(-22,-128,44,256);const i=t.createLinearGradient(16,0,30,0);return i.addColorStop(0,"rgba(255, 245, 224, 0)"),i.addColorStop(.5,"rgba(255, 244, 218, 0.46)"),i.addColorStop(1,"rgba(255, 245, 224, 0)"),t.fillStyle=i,t.fillRect(16,-128,14,256),t.restore(),e}function pp(){const[t,n]=ct(180,320),i=n.createRadialGradient(180*.5,320*.48,180*.48,180*.5,320*.5,320*.64);return i.addColorStop(0,"rgba(4, 9, 20, 0)"),i.addColorStop(.68,"rgba(4, 9, 20, 0)"),i.addColorStop(.88,"rgba(4, 9, 20, 0.08)"),i.addColorStop(1,"rgba(4, 9, 20, 0.19)"),n.fillStyle=i,n.fillRect(0,0,180,320),t}function mp(){const[e,t]=ct(160,160),n=t.createRadialGradient(0,0,4,8,8,160);return n.addColorStop(0,"rgba(255, 244, 214, 0.24)"),n.addColorStop(.42,"rgba(255, 232, 190, 0.09)"),n.addColorStop(1,"rgba(255, 224, 175, 0)"),t.fillStyle=n,t.fillRect(0,0,160,160),e}function Yc(s){const[n,i]=ct(4,96),a=s?"176, 226, 255":"196, 214, 245",r=i.createLinearGradient(0,0,0,96);return r.addColorStop(0,`rgba(${a}, 0)`),r.addColorStop(.5,`rgba(${a}, 0.85)`),r.addColorStop(1,`rgba(${a}, 0)`),i.fillStyle=r,i.fillRect(1,0,2,96),n}function gp(){const[t,n]=ct(180,320),i=n.createRadialGradient(180*.5,320*.45,180*.42,180*.5,320*.5,320*.64);return i.addColorStop(0,"rgba(255, 48, 152, 0)"),i.addColorStop(.65,"rgba(255, 48, 152, 0)"),i.addColorStop(1,"rgba(255, 48, 152, 0.30)"),n.fillStyle=i,n.fillRect(0,0,180,320),t}function vp(){const[t,n]=ct(180,320),i=n.createRadialGradient(180*.5,320*.5,180*.34,180*.5,320*.5,320*.64);return i.addColorStop(0,"rgba(18, 140, 225, 0)"),i.addColorStop(.66,"rgba(18, 92, 168, 0.16)"),i.addColorStop(1,"rgba(24, 185, 245, 0.46)"),n.fillStyle=i,n.fillRect(0,0,180,320),t}function yp(){const[e,t]=ct(160,160),n=160*.5,i=n-4,a=t.createRadialGradient(n,n,i*.68,n,n,i);return a.addColorStop(0,"rgba(56, 232, 255, 0)"),a.addColorStop(.76,"rgba(56, 232, 255, 0.22)"),a.addColorStop(.95,"rgba(180, 250, 255, 0.68)"),a.addColorStop(1,"rgba(56, 232, 255, 0)"),t.fillStyle=a,t.beginPath(),t.arc(n,n,i,0,Math.PI*2),t.fill(),t.strokeStyle="#38e8ff",t.lineWidth=3.2,t.beginPath(),t.arc(n,n,i-2,0,Math.PI*2),t.stroke(),t.strokeStyle="#ffffff",t.lineWidth=1.4,t.beginPath(),t.arc(n,n,i-2,0,Math.PI*2),t.stroke(),e}function Mp(){const[t,n]=ct(64,4),i=n.createLinearGradient(0,0,64,0);return i.addColorStop(0,"rgba(180, 108, 255, 0)"),i.addColorStop(.24,"rgba(148, 96, 255, 0.36)"),i.addColorStop(.46,"rgba(232, 132, 255, 0.72)"),i.addColorStop(.5,"rgba(255, 255, 255, 0.96)"),i.addColorStop(.54,"rgba(232, 132, 255, 0.72)"),i.addColorStop(.76,"rgba(148, 96, 255, 0.36)"),i.addColorStop(1,"rgba(180, 108, 255, 0)"),n.fillStyle=i,n.fillRect(0,0,64,4),t}function Sp(){const[t,n]=ct(128,4),i=n.createLinearGradient(0,0,128,0);return i.addColorStop(0,"rgba(36, 208, 255, 0)"),i.addColorStop(.16,"rgba(42, 214, 255, 0.34)"),i.addColorStop(.32,"rgba(138, 92, 255, 0.68)"),i.addColorStop(.41,"rgba(218, 248, 255, 0.92)"),i.addColorStop(.46,"rgba(255, 255, 255, 1)"),i.addColorStop(.54,"rgba(255, 255, 255, 1)"),i.addColorStop(.59,"rgba(218, 248, 255, 0.92)"),i.addColorStop(.68,"rgba(138, 92, 255, 0.68)"),i.addColorStop(.84,"rgba(42, 214, 255, 0.34)"),i.addColorStop(1,"rgba(36, 208, 255, 0)"),n.fillStyle=i,n.fillRect(0,0,128,4),t}function _p(s){const[t,n]=ct(48,48),i=48*.5,a=11.5,r=n.createRadialGradient(i,i,a*.7,i,i,i);return r.addColorStop(0,tt(s,.58)),r.addColorStop(.52,tt(s,.22)),r.addColorStop(1,tt(s,0)),n.fillStyle=r,n.fillRect(0,0,48,48),n.fillStyle="rgba(28, 4, 20, 0.92)",n.beginPath(),n.arc(i,i,a+2.4,0,Math.PI*2),n.fill(),n.fillStyle=tt(s,1),n.beginPath(),n.arc(i,i,a,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(i,i,a*.54,0,Math.PI*2),n.fill(),t}function bp(){const[t,n]=ct(128,128),i=64,a=n.createRadialGradient(i,i,8,i,i,58);return a.addColorStop(0,"rgba(3, 6, 18, 0.92)"),a.addColorStop(.45,"rgba(3, 6, 18, 0.62)"),a.addColorStop(.76,"rgba(3, 6, 18, 0.22)"),a.addColorStop(1,"rgba(3, 6, 18, 0)"),n.fillStyle=a,n.fillRect(0,0,128,128),t}function qc(s){const e=s?30:24,t=s?78:64,[n,i]=ct(e,t),a=e*.5,r=t*.5,o=s?_n.gold:_n.cyan;i.save(),i.translate(a,r),i.scale(.36,1);const l=i.createRadialGradient(0,0,1,0,0,t*.46);l.addColorStop(0,tt(o,.72)),l.addColorStop(.42,tt(_n.cyan,.3)),l.addColorStop(1,tt(_n.cyan,0)),i.fillStyle=l,i.beginPath(),i.arc(0,0,t*.46,0,Math.PI*2),i.fill(),i.restore();const c=i.createLinearGradient(0,5,0,t-5);c.addColorStop(0,"#ffffff"),c.addColorStop(.24,s?"#ffe68c":"#8ef4ff"),c.addColorStop(.68,s?"#38dcff":"#1bb8ff"),c.addColorStop(1,"rgba(27, 184, 255, 0)"),i.fillStyle=c,i.beginPath(),i.moveTo(a,5),i.quadraticCurveTo(a+e*.18,r-6,a+e*.1,t-9),i.lineTo(a,t-3),i.lineTo(a-e*.1,t-9),i.quadraticCurveTo(a-e*.18,r-6,a,5),i.closePath(),i.fill();const h=i.createLinearGradient(0,9,0,t-16);return h.addColorStop(0,"rgba(255, 255, 255, 1)"),h.addColorStop(.65,"rgba(235, 252, 255, 0.85)"),h.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=h,i.beginPath(),i.ellipse(a,r-5,e*.072,t*.28,0,0,Math.PI*2),i.fill(),n}function xp(){const[e,t]=ct(40,40),n=40*.5,i=t.createRadialGradient(n,n,1,n,n,n);return i.addColorStop(0,"rgba(255, 255, 245, 0.96)"),i.addColorStop(.24,"rgba(255, 214, 102, 0.78)"),i.addColorStop(.55,"rgba(255, 108, 42, 0.34)"),i.addColorStop(1,"rgba(255, 72, 24, 0)"),t.fillStyle=i,t.fillRect(0,0,40,40),e}function Kd(){const[e,t]=ct(40,40),n=40*.5,i=14.5,a=5.4;t.fillStyle="rgba(4, 34, 24, 0.45)",t.beginPath(),t.arc(n,n+1.5,11,0,Math.PI*2),t.fill();const r=(l,c)=>{t.beginPath();for(let h=0;h<8;h++){const d=Math.PI*.25*h-Math.PI*.5,u=h%2===0?l:c,f=n+Math.cos(d)*u,p=n+Math.sin(d)*u;h===0?t.moveTo(f,p):t.lineTo(f,p)}t.closePath()};r(i,a),t.lineJoin="round",t.lineWidth=4.2,t.strokeStyle="#065f46",t.stroke();const o=t.createLinearGradient(n-i,n-i,n+i,n+i);return o.addColorStop(0,"#9effcf"),o.addColorStop(.45,"#34f59a"),o.addColorStop(1,"#10b981"),t.fillStyle=o,t.fill(),r(i*.58,a*.58),t.fillStyle="rgba(236, 255, 246, 0.92)",t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.arc(n,n,2.3,0,Math.PI*2),t.fill(),e}function wp(s){if(s==="emerald")return Kd();const e=40,[t,n]=ct(e,e),i=e*.5,a=_n[s],r=n.createRadialGradient(i,i,2,i,i,i*.88);return r.addColorStop(0,tt(a,.45)),r.addColorStop(.55,tt(a,.14)),r.addColorStop(1,tt(a,0)),n.fillStyle=r,n.fillRect(0,0,e,e),n.beginPath(),n.moveTo(i,7),n.lineTo(e-9,i),n.lineTo(i,e-7),n.lineTo(9,i),n.closePath(),n.lineWidth=2.8,n.strokeStyle="rgba(8, 22, 46, 0.9)",n.stroke(),n.fillStyle=tt(a,.95),n.fill(),n.fillStyle="rgba(255, 255, 255, 0.92)",n.beginPath(),n.moveTo(i,10.5),n.lineTo(i+5.5,i-.5),n.lineTo(i,i+3.5),n.lineTo(i-5.5,i-.5),n.closePath(),n.fill(),t}function $c(s){const[t,n]=ct(96,96),i=96*.5,a=_n[s],r=n.createRadialGradient(i,i,i*.56,i,i,i);return r.addColorStop(0,tt(a,0)),r.addColorStop(.55,tt(a,.4)),r.addColorStop(.75,"rgba(255, 255, 255, 0.92)"),r.addColorStop(.86,tt(a,.46)),r.addColorStop(1,tt(a,0)),n.fillStyle=r,n.beginPath(),n.arc(i,i,i,0,Math.PI*2),n.fill(),t}function Tp(){const[t,n]=ct(32,76),i=32*.5,a=n.createLinearGradient(0,4,0,76);a.addColorStop(0,"rgba(255, 255, 255, 0.96)"),a.addColorStop(.22,"rgba(110, 245, 255, 0.90)"),a.addColorStop(.58,"rgba(46, 152, 255, 0.48)"),a.addColorStop(1,"rgba(56, 108, 255, 0)"),n.fillStyle=a,n.beginPath(),n.moveTo(i-8.5,4),n.quadraticCurveTo(i-10,76*.45,i,76),n.quadraticCurveTo(i+10,76*.45,i+8.5,4),n.closePath(),n.fill();const r=n.createLinearGradient(0,4,0,76*.65);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.55,"rgba(186, 252, 255, 0.85)"),r.addColorStop(1,"rgba(120, 232, 255, 0)"),n.fillStyle=r,n.beginPath(),n.moveTo(i-4.2,4),n.quadraticCurveTo(i-4.8,76*.34,i,76*.65),n.quadraticCurveTo(i+4.8,76*.34,i+4.2,4),n.closePath(),n.fill(),t}function Ep(){const[t,n]=ct(28,64),i=28*.5,a=n.createLinearGradient(0,60,0,2);a.addColorStop(0,"rgba(255, 248, 224, 0.96)"),a.addColorStop(.24,"rgba(255, 118, 62, 0.92)"),a.addColorStop(.58,"rgba(255, 46, 132, 0.55)"),a.addColorStop(1,"rgba(220, 24, 110, 0)"),n.fillStyle=a,n.beginPath(),n.moveTo(i-7.5,60),n.quadraticCurveTo(i-9.5,64*.55,i,2),n.quadraticCurveTo(i+9.5,64*.55,i+7.5,60),n.closePath(),n.fill();const r=n.createLinearGradient(0,60,0,64*.34);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.55,"rgba(255, 212, 134, 0.88)"),r.addColorStop(1,"rgba(255, 110, 62, 0)"),n.fillStyle=r,n.beginPath(),n.moveTo(i-3.6,60),n.quadraticCurveTo(i-4.2,64*.65,i,64*.34),n.quadraticCurveTo(i+4.2,64*.65,i+3.6,60),n.closePath(),n.fill(),t}function Ap(){const[e,t]=ct(44,44),n=44*.5,i=t.createRadialGradient(n,n,4,n,n,n);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.32,"rgba(84, 244, 255, 0.88)"),i.addColorStop(.58,"rgba(255, 224, 108, 0.38)"),i.addColorStop(1,"rgba(56, 232, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,44,44),t.strokeStyle="rgba(255, 236, 130, 0.95)",t.lineWidth=1.8,t.beginPath(),t.arc(n,n,7,0,Math.PI*2),t.stroke(),t.fillStyle="#ffffff",t.beginPath(),t.arc(n,n,4.2,0,Math.PI*2),t.fill(),e}function Cp(){const[e,t]=ct(144,144),n=144*.5,i=56,a=t.createRadialGradient(n,n,i*.55,n,n,i+12);a.addColorStop(0,"rgba(56, 232, 255, 0.02)"),a.addColorStop(.7,"rgba(56, 232, 255, 0.14)"),a.addColorStop(.86,"rgba(140, 248, 255, 0.62)"),a.addColorStop(.95,"rgba(56, 232, 255, 0.22)"),a.addColorStop(1,"rgba(56, 232, 255, 0)"),t.fillStyle=a,t.beginPath(),t.arc(n,n,i+12,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(132, 245, 255, 0.78)",t.lineWidth=1.9,t.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r-Math.PI/6,l=n+Math.cos(o)*i,c=n+Math.sin(o)*i;r===0?t.moveTo(l,c):t.lineTo(l,c)}t.closePath(),t.stroke(),t.strokeStyle="rgba(84, 224, 255, 0.30)",t.lineWidth=1.1,t.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r-Math.PI/6,l=n+Math.cos(o)*(i-9),c=n+Math.sin(o)*(i-9);r===0?t.moveTo(l,c):t.lineTo(l,c)}return t.closePath(),t.stroke(),e}class Rp{orbs=new Map;hexOrbs=new Map;dynamicLights=new Map;hexDynamicLights=new Map;enemyOrbBullets=new Map;rings=new Map;gems=new Map;clouds=new Map;smokePuffs;whiteSilhouettes=new WeakMap;wingGlintFrames=new WeakMap;plasmaBolt;plasmaBoltOverloaded;missileFlare;engineFlame;enemyEngineFlame;hitboxCore;hexShield;scoreStarEmblem;aircraftShadow;foregroundWisp;scorchCrater;wingGlint;cinematicVignette;warmSunGrade;speedStreakCyan;speedStreakSlate;bossEdgeGlow;bulletTimeVignette;empWaveRing;playerLaserStrip;orbitalBeamStrip;constructor(){Object.keys(_n).forEach(e=>{this.orbs.set(e,Vc(_n[e],64)),this.dynamicLights.set(e,Xc(_n[e],128))}),["red","cyan","gold","magenta","purple","white"].forEach(e=>{this.rings.set(e,$c(e))}),this.scoreStarEmblem=Kd(),this.gems.set("emerald",this.scoreStarEmblem),["gold","cyan","magenta"].forEach(e=>{this.gems.set(e,wp(e))}),this.clouds.set("cyan",so(_n.cyan)),this.clouds.set("purple",so(_n.purple)),this.clouds.set("magenta",so(_n.magenta)),this.smokePuffs=[ao(0),ao(1),ao(2)],this.plasmaBolt=qc(!1),this.plasmaBoltOverloaded=qc(!0),this.missileFlare=xp(),this.engineFlame=Tp(),this.enemyEngineFlame=Ep(),this.hitboxCore=Ap(),this.hexShield=Cp(),this.aircraftShadow=bp(),this.foregroundWisp=dp(),this.scorchCrater=up(),this.wingGlint=fp(),this.cinematicVignette=pp(),this.warmSunGrade=mp(),this.speedStreakCyan=Yc(!0),this.speedStreakSlate=Yc(!1),this.bossEdgeGlow=gp(),this.bulletTimeVignette=vp(),this.empWaveRing=yp(),this.playerLaserStrip=Mp(),this.orbitalBeamStrip=Sp()}getGlowOrb(e){return this.orbs.get(e)??this.orbs.get("cyan")}getGlowOrbByColor(e){const t=e.trim().toLowerCase(),n=this.hexOrbs.get(t);if(n)return n;if(this.hexOrbs.size>=hp){const a=this.hexOrbs.keys().next().value;a!==void 0&&this.hexOrbs.delete(a)}const i=Vc(io(t),64);return this.hexOrbs.set(t,i),i}getWarningRing(e){const t=this.rings.get(e);if(t)return t;const n=$c(e);return this.rings.set(e,n),n}getEnergyGem(e){return this.gems.get(e)??this.gems.get("cyan")}getScoreStarEmblem(){return this.scoreStarEmblem}getAircraftShadow(){return this.aircraftShadow}getForegroundWisp(){return this.foregroundWisp}getSmokePuff(e){const t=Math.abs(Math.floor(e))%3;return this.smokePuffs[t]}getScorchCrater(){return this.scorchCrater}getWingGlint(){return this.wingGlint}getCinematicVignette(){return this.cinematicVignette}getWarmSunGrade(){return this.warmSunGrade}getSpeedStreak(e){return e?this.speedStreakCyan:this.speedStreakSlate}getBossEdgeGlow(){return this.bossEdgeGlow}getBulletTimeVignette(){return this.bulletTimeVignette}getEmpWaveRing(){return this.empWaveRing}getPlayerLaserStrip(){return this.playerLaserStrip}getOrbitalBeamStrip(){return this.orbitalBeamStrip}getEnemyBulletOrb(e){const t=e.trim().toLowerCase(),n=this.enemyOrbBullets.get(t);if(n)return n;if(this.enemyOrbBullets.size>=24){const a=this.enemyOrbBullets.keys().next().value;a!==void 0&&this.enemyOrbBullets.delete(a)}const i=_p(io(t));return this.enemyOrbBullets.set(t,i),i}getWingGlintFrames(e){const t=this.wingGlintFrames.get(e);if(t)return t;const n=e instanceof HTMLImageElement?e.naturalWidth:e.width,i=e instanceof HTMLImageElement?e.naturalHeight:e.height;if(n<=0||i<=0)return null;const a=7,r=96,o=96,l=[];for(let c=0;c<a;c++){const h=c/(a-1)*2-1,[d,u]=ct(r,o);u.drawImage(e,0,0,r,o),u.globalCompositeOperation="source-in";const f=-h*(r*.3)-r*.04,p=-h*(o*.12);u.drawImage(this.wingGlint,f-r*.22,p-o*.22,r*1.44,o*1.44),u.globalCompositeOperation="source-over",l.push(d)}return this.wingGlintFrames.set(e,l),l}getDynamicLight(e){return this.dynamicLights.get(e)??this.dynamicLights.get("orange")}getDynamicLightByColor(e){const t=e.trim().toLowerCase(),n=this.hexDynamicLights.get(t);if(n)return n;if(this.hexDynamicLights.size>=32){const a=this.hexDynamicLights.keys().next().value;a!==void 0&&this.hexDynamicLights.delete(a)}const i=Xc(io(t),128);return this.hexDynamicLights.set(t,i),i}getCloud(e){return this.clouds.get(e)??this.clouds.get("cyan")}getPlasmaBolt(e=!1){return e?this.plasmaBoltOverloaded:this.plasmaBolt}getMissileFlare(){return this.missileFlare}getEngineFlame(){return this.engineFlame}getEnemyEngineFlame(){return this.enemyEngineFlame}getHitboxCore(){return this.hitboxCore}getHexShield(){return this.hexShield}getWhiteSilhouette(e){const t=this.whiteSilhouettes.get(e);if(t)return t;const n=e instanceof HTMLImageElement?e.naturalWidth:e.width,i=e instanceof HTMLImageElement?e.naturalHeight:e.height;if(n<=0||i<=0)return null;const[a,r]=ct(n,i);return r.drawImage(e,0,0,n,i),r.globalCompositeOperation="source-in",r.fillStyle="#ffffff",r.fillRect(0,0,n,i),r.globalCompositeOperation="source-over",this.whiteSilhouettes.set(e,a),a}}let ro=null;function jo(){return ro||(ro=new Rp),ro}const _s={high:{tier:"high",dprCap:2,maxParticles:260,maxSmoke:44,maxDynamicLights:5,speedLineCount:14,foregroundWisps:!0,shadows:!0,backdropBlur:!0},medium:{tier:"medium",dprCap:1.75,maxParticles:170,maxSmoke:28,maxDynamicLights:3,speedLineCount:10,foregroundWisps:!0,shadows:!0,backdropBlur:!0},low:{tier:"low",dprCap:1.25,maxParticles:100,maxSmoke:16,maxDynamicLights:1,speedLineCount:6,foregroundWisps:!1,shadows:!1,backdropBlur:!1}},Zd="neon_sky_quality_pref_v1",Ta=120,Pp=19,Dp=2,Lp=12,Ip=10,mt=typeof window<"u"&&window.matchMedia?.("(pointer: coarse)").matches===!0;function Jd(s){const e=window.devicePixelRatio||1;return mt?Math.max(1,Math.min(e,3)):Math.max(1,Math.min(e,s.dprCap))}function Kc(){if(typeof window>"u"||typeof navigator>"u")return"high";const s=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||""),e=Math.min(window.innerWidth||1280,window.innerHeight||800)<=560;if(!(mt||s||e))return"high";const n=typeof navigator.hardwareConcurrency=="number"?navigator.hardwareConcurrency:4,i=navigator,a=typeof i.deviceMemory=="number"?i.deviceMemory:null,r=window.devicePixelRatio||1,o=(window.screen?.width||window.innerWidth||390)*(window.screen?.height||window.innerHeight||844)*r*r;return n<=4&&(a===null||a<=4)||a!==null&&a<=3||o>35e5&&n<=6&&a!==null&&a<=4?"low":"medium"}function kp(){if(typeof window>"u")return"auto";try{const s=window.localStorage.getItem(Zd);if(s==="auto"||s==="high"||s==="medium"||s==="low")return s}catch{}return"auto"}function Up(s){if(!(typeof window>"u"))try{window.localStorage.setItem(Zd,s)}catch{}}function Zc(s){switch(s){case"auto":return"自动";case"high":return"高";case"medium":return"中";case"low":return"低"}}class Np{preference;activeTier;listeners=[];frameWindow=new Float64Array(Ta);windowIdx=0;windowCount=0;windowSum=0;overBudgetSec=0;underBudgetSec=0;constructor(e){this.preference=mt?"high":e??kp(),this.activeTier=this.preference==="auto"?Kc():this.preference,this.applyDomAttribute()}getPreference(){return this.preference}getTier(){return this.activeTier}getProfile(){return _s[this.activeTier]}getDebugLabel(e="2d"){const t=this.preference==="auto"?"auto":"fixed";return`${this.activeTier} (${t}/${e})`}setPreference(e){if(mt)return;this.preference=e,Up(e),this.resetAutoCounters();const t=e==="auto"?Kc():e,n=t!==this.activeTier;this.activeTier=t,this.applyDomAttribute(),n?this.emitChange():this.emitChange()}cyclePreference(){const e=["auto","high","medium","low"],t=e.indexOf(this.preference),n=e[(t+1)%e.length];return this.setPreference(n),this.preference}onChange(e){return this.listeners.push(e),()=>{const t=this.listeners.indexOf(e);t>=0&&this.listeners.splice(t,1)}}recordFrame(e){if(this.preference!=="auto"||!Number.isFinite(e)||e<=0||e>250||(this.windowCount===Ta?this.windowSum-=this.frameWindow[this.windowIdx]:this.windowCount++,this.frameWindow[this.windowIdx]=e,this.windowSum+=e,this.windowIdx=(this.windowIdx+1)%Ta,this.windowCount<Ta))return;const t=this.windowSum/this.windowCount,n=e/1e3;t>Pp?(this.overBudgetSec+=n,this.underBudgetSec=0,this.overBudgetSec>=Dp&&this.stepDown()):t<Lp?(this.underBudgetSec+=n,this.overBudgetSec=0,this.underBudgetSec>=Ip&&this.stepUp()):(this.overBudgetSec=Math.max(0,this.overBudgetSec-n*.5),this.underBudgetSec=Math.max(0,this.underBudgetSec-n*.5))}stepDown(){const e=this.activeTier==="high"?"medium":(this.activeTier==="medium","low");this.resetAutoCounters(),e!==this.activeTier&&(this.activeTier=e,this.applyDomAttribute(),this.emitChange())}stepUp(){const e=this.activeTier==="low"?"medium":(this.activeTier==="medium","high");this.resetAutoCounters(),e!==this.activeTier&&(this.activeTier=e,this.applyDomAttribute(),this.emitChange())}resetAutoCounters(){this.windowIdx=0,this.windowCount=0,this.windowSum=0,this.overBudgetSec=0,this.underBudgetSec=0}applyDomAttribute(){typeof document<"u"&&document.documentElement&&(document.documentElement.dataset.quality=this.activeTier)}emitChange(){const e=this.getProfile();for(let t=0;t<this.listeners.length;t++)this.listeners[t](e,this.preference)}}const Fp=24,oo=32,Fs=new Float32Array(20),Bs=new Float32Array(20);function sn(s,e,t){return s<e?e:s>t?t:s}class Bp{glowCache;dynamicLights=[];maxParticles=_s.high.maxParticles;maxSmokeActive=_s.high.maxSmoke;maxDynamicLights=_s.high.maxDynamicLights;constructor(e,t){this.glowCache=e??jo(),t&&this.setQualityProfile(t)}setQualityProfile(e){this.maxParticles=e.maxParticles,this.maxSmokeActive=e.maxSmoke,this.maxDynamicLights=e.maxDynamicLights,this.dynamicLights.length>this.maxDynamicLights&&(this.dynamicLights.length=this.maxDynamicLights)}pushDynamicLight(e,t,n,i,a,r){if(!(this.maxDynamicLights<=0)){if(this.dynamicLights.length>=this.maxDynamicLights){let o=0,l=Number.POSITIVE_INFINITY;for(let c=0;c<this.dynamicLights.length;c++)this.dynamicLights[c].life<l&&(l=this.dynamicLights[c].life,o=c);this.dynamicLights.splice(o,1)}this.dynamicLights.push({x:e,y:t,radius:n,color:i,intensity:a,baseIntensity:a,life:r,maxLife:Math.max(.05,r)})}}getDynamicLights(){return this.dynamicLights}ensureParticleSlot(e,t){const n=e.particles;if(t==="smoke"){let r=0,o=-1,l=Number.POSITIVE_INFINITY;for(let c=0;c<n.length;c++){const h=n[c];if(!h.active||h.kind!=="smoke")continue;r++;const d=h.maxLife>0?h.life/h.maxLife:0;d<l&&(l=d,o=c)}if(r>=this.maxSmokeActive&&o>=0)return n[o]}if(n.length<this.maxParticles){const r={active:!0,kind:"spark",x:0,y:0,vx:0,vy:0,size:4,endSize:0,color:"#38e8ff",alpha:1,life:.4,maxLife:.4,rotation:0,vr:0,additive:!0};return n.push(r),r}let i=0,a=Number.POSITIVE_INFINITY;for(let r=0;r<n.length;r++){const o=n[r];if(!o.active){i=r;break}const l=o.maxLife>0?o.life/o.maxLife:0;l<a&&(a=l,i=r)}return n[i]}spawn(e,t){const n=this.ensureParticleSlot(e,t.kind),i=Math.max(.04,t.life??.32);n.active=!0,n.kind=t.kind,n.x=t.x,n.y=t.y,n.prevX=t.x,n.prevY=t.y,n.vx=t.vx??0,n.vy=t.vy??0,n.size=t.size??8,n.endSize=t.endSize??(t.kind==="ring"?(t.size??10)*3:0),n.color=t.color??"#38e8ff",n.alpha=t.alpha??1,n.life=i,n.maxLife=i,n.rotation=t.rotation??Math.random()*Math.PI*2,n.vr=t.vr??0,n.additive=t.additive??(t.kind!=="smoke"&&t.kind!=="debris")}spawnExplosion(e,t,n,i=1,a="#ff6b4a"){const r=sn(i,.35,3);this.pushDynamicLight(t,n,Math.min(230,82+86*r),a==="#ffffff"?"#ffe8c2":"#ff9848",sn(.28+.22*r,.24,.68),.15+.07*r),this.spawn(e,{kind:"glow",x:t,y:n,size:20*r,endSize:3*r,color:"#fffbe6",alpha:.88,life:.075+.025*r,additive:!0}),this.spawn(e,{kind:"glow",x:t,y:n,size:16*r,endSize:38*r,color:a,alpha:.6,life:.17+.05*r,additive:!0}),this.spawn(e,{kind:"ring",x:t,y:n,size:8*r,endSize:44*r,color:a,alpha:.66,life:.2+.04*r,additive:!0});const o=sn(Math.round(3+2*r),3,8),l=["#181c26","#222836","#2a2024"];for(let u=0;u<o;u++){const f=Math.PI*2*u/o+(Math.random()-.5)*.65,p=(18+Math.random()*48)*r,v=(14+Math.random()*11)*r;this.spawn(e,{kind:"smoke",x:t+Math.cos(f)*6*r,y:n+Math.sin(f)*6*r,vx:Math.cos(f)*p,vy:Math.sin(f)*p+16,size:v,endSize:Math.min(72,v*(1.95+Math.random()*.45)),color:l[u%3],alpha:.72,life:.4+Math.random()*.28,rotation:Math.random()*Math.PI*2,vr:(Math.random()-.5)*3.8,additive:!1})}const c=sn(Math.round(5+4.5*r),5,16);for(let u=0;u<c;u++){const f=Math.PI*2*u/c+(Math.random()-.5)*.48,p=(115+Math.random()*195)*Math.sqrt(r);this.spawn(e,{kind:"spark",x:t+Math.cos(f)*4*r,y:n+Math.sin(f)*4*r,vx:Math.cos(f)*p,vy:Math.sin(f)*p,size:(3+Math.random()*3)*Math.sqrt(r),endSize:.7,color:u%4===0?"#ffe7a6":u%2===0?"#ff6a2b":"#ffa242",alpha:.9,life:.19+Math.random()*.2,rotation:f,additive:!0})}const h=sn(Math.round(3+3*r),3,12),d=["#1d2433","#2d374a","#424f66"];for(let u=0;u<h;u++){const f=Math.random()*Math.PI*2,p=(52+Math.random()*135)*Math.sqrt(r);this.spawn(e,{kind:"debris",x:t+(Math.random()-.5)*12*r,y:n+(Math.random()-.5)*12*r,vx:Math.cos(f)*p,vy:Math.sin(f)*p+24,size:(3.8+Math.random()*4.6)*Math.sqrt(r),endSize:1.5,color:d[u%d.length],alpha:.98,life:.4+Math.random()*.34,rotation:Math.random()*Math.PI*2,vr:(Math.random()<.5?-1:1)*(8+Math.random()*14),additive:!1})}}spawnHitSpark(e,t,n,i="#38e8ff",a=4){const r=sn(Math.round(a),1,8);this.spawn(e,{kind:"glow",x:t,y:n,size:11,endSize:2,color:"#ffffff",alpha:.65,life:.07,additive:!0});for(let o=0;o<r;o++){const l=Math.random()*Math.PI*2,c=65+Math.random()*135;this.spawn(e,{kind:"spark",x:t,y:n,vx:Math.cos(l)*c,vy:Math.sin(l)*c,size:2.6+Math.random()*2.4,endSize:.7,color:o===0?"#ffffff":i,alpha:.82,life:.11+Math.random()*.1,rotation:l,additive:!0})}}spawnBulletClearBurst(e,t,n,i="#38e8ff"){this.spawn(e,{kind:"ring",x:t,y:n,size:5,endSize:20,color:i,alpha:.65,life:.16,additive:!0});for(let a=0;a<2;a++){const r=Math.random()*Math.PI*2,o=40+Math.random()*55;this.spawn(e,{kind:"spark",x:t,y:n,vx:Math.cos(r)*o,vy:Math.sin(r)*o-16,size:2.6+Math.random()*1.8,endSize:.6,color:a===0?"#e6fbff":i,alpha:.78,life:.15+Math.random()*.08,rotation:r,additive:!0})}}spawnThrusterTrail(e,t,n,i="#38e8ff"){this.spawn(e,{kind:"trail",x:t+(Math.random()-.5)*3.5,y:n,vx:(Math.random()-.5)*14,vy:135+Math.random()*70,size:4.2+Math.random()*3,endSize:.8,color:i,alpha:.56,life:.12+Math.random()*.07,additive:!0})}spawnUpgradeRing(e,t,n,i="#34f59a"){this.spawn(e,{kind:"ring",x:t,y:n,size:14,endSize:96,color:i,alpha:.85,life:.38,additive:!0}),this.spawn(e,{kind:"ring",x:t,y:n,size:22,endSize:68,color:"#ffffff",alpha:.72,life:.28,additive:!0});for(let a=0;a<8;a++){const r=Math.PI*2*a/8,o=85+Math.random()*65;this.spawn(e,{kind:"spark",x:t,y:n,vx:Math.cos(r)*o,vy:Math.sin(r)*o,size:4,endSize:.8,color:a%2===0?i:"#d8ffec",alpha:.85,life:.26+Math.random()*.12,rotation:r,additive:!0})}}spawnLightning(e,t,n,i,a,r="#74f5ff",o=2.4,l=.16){e.lightningArcs.length>=Fp&&e.lightningArcs.shift(),e.lightningArcs.push({x1:t,y1:n,x2:i,y2:a,color:r,life:l,maxLife:l,width:o})}spawnFloatingText(e,t,n,i,a="#ffe074",r=16,o=!0){e.floatingTexts.length>=oo&&e.floatingTexts.shift(),e.floatingTexts.push({id:e.allocId(),x:t,y:n,vy:-54,text:i,color:a,size:r,life:.82,maxLife:.82,bold:o})}update(e,t){if(t<=0)return;const n=e.particles;let i=0;for(let h=0;h<n.length;h++){const d=n[h];if(d.active){if(d.life-=t,d.life<=0){d.active=!1;continue}if(d.prevX=d.x,d.prevY=d.y,d.x+=d.vx*t,d.y+=d.vy*t,d.rotation+=d.vr*t,d.kind==="spark"){const u=Math.pow(.14,t);d.vx*=u,d.vy*=u}else if(d.kind==="debris"){const u=Math.pow(.26,t);d.vx*=u,d.vy*=u,d.vy+=125*t}else if(d.kind==="smoke"){const u=Math.pow(.28,t);d.vx*=u,d.vy*=u,d.vy+=18*t}n[i++]=d}}n.length=i;const a=e.lightningArcs;let r=0;for(let h=0;h<a.length;h++){const d=a[h];d.life-=t,d.life>0&&(a[r++]=d)}a.length=r;const o=e.floatingTexts;o.length>oo&&o.splice(0,o.length-oo);let l=0;for(let h=0;h<o.length;h++){const d=o[h];d.life-=t,!(d.life<=0)&&(d.y+=d.vy*t,d.vy*=Math.pow(.28,t),o[l++]=d)}o.length=l;let c=0;for(let h=0;h<this.dynamicLights.length;h++){const d=this.dynamicLights[h];if(d.life-=t,d.life<=0)continue;const u=sn(d.life/d.maxLife,0,1);d.intensity=d.baseIntensity*u*u,this.dynamicLights[c++]=d}this.dynamicLights.length=c}renderEffects(e,t){const n=t.particles,i=t.renderAlpha??1;e.save(),e.globalCompositeOperation="source-over";for(let a=0;a<n.length;a++){const r=n[a];!r.active||r.additive||this.drawSingleParticle(e,r,i)}e.restore(),e.save(),e.globalCompositeOperation="lighter";for(let a=0;a<n.length;a++){const r=n[a];!r.active||!r.additive||this.drawSingleParticle(e,r,i)}t.lightningArcs.length>0&&this.renderLightningArcs(e,t),e.restore()}render(e,t){this.renderEffects(e,t),t.floatingTexts.length>0&&this.renderFloatingTexts(e,t)}drawSingleParticle(e,t,n){const i=1-sn(t.life/Math.max(.001,t.maxLife),0,1),a=t.size+(t.endSize-t.size)*i;if(a<=.3)return;const r=t.kind==="ring"?(1-i)*(1-i):1-i,o=sn(t.alpha*r,0,1);if(o<=.01)return;const l=t.prevX!==void 0?t.prevX+(t.x-t.prevX)*n:t.x,c=t.prevY!==void 0?t.prevY+(t.y-t.prevY)*n:t.y;switch(e.globalAlpha=o,t.kind){case"glow":case"trail":{const h=this.glowCache.getGlowOrbByColor(t.color),d=a*2;e.drawImage(h,l-a,c-a,d,d);break}case"spark":{const h=Math.hypot(t.vx,t.vy),d=h>4?Math.atan2(t.vy,t.vx):t.rotation,u=Math.max(a*2.4,Math.min(30,h*.085+a*1.45)),f=Math.max(1,a*.31);e.save(),e.translate(l,c),e.rotate(d),e.fillStyle=t.color,e.beginPath(),e.moveTo(u*.62,0),e.lineTo(u*.04,f),e.lineTo(-u*.68,0),e.lineTo(u*.04,-f),e.closePath(),e.fill(),e.fillStyle="#fff9e6",e.globalAlpha=o*.88,e.beginPath(),e.ellipse(u*.18,0,u*.24,f*.42,0,0,Math.PI*2),e.fill(),e.restore();break}case"ring":{e.strokeStyle=t.color,e.lineWidth=Math.max(1.1,(1-i)*3.4),e.beginPath(),e.arc(l,c,a,0,Math.PI*2),e.stroke(),e.strokeStyle="#ffffff",e.globalAlpha=o*.45,e.lineWidth=Math.max(.7,(1-i)*1.3),e.beginPath(),e.arc(l,c,Math.max(1,a-1.2),0,Math.PI*2),e.stroke();break}case"smoke":{const h=sn(i/.12,0,1),d=sn(t.alpha*h*(1-i)*(1-i*.3),0,1);if(d<=.01)return;const u=t.color.length>0?t.color.charCodeAt(t.color.length-1):0,f=this.glowCache.getSmokePuff(u),p=a*1.15;e.save(),e.translate(l,c),e.rotate(t.rotation),e.globalAlpha=d,e.drawImage(f,-p*.5,-p*.5,p,p),e.restore();break}case"debris":{e.save(),e.translate(l,c),e.rotate(t.rotation),e.fillStyle=t.color,e.beginPath(),e.moveTo(-a*.78,-a*.34),e.lineTo(a*.84,-a*.16),e.lineTo(a*.32,a*.58),e.lineTo(-a*.22,a*.44),e.lineTo(-a*.64,a*.24),e.closePath(),e.fill();const h=Math.abs(Math.sin(t.rotation*2.1));h>.72&&(e.strokeStyle="#cbd8ec",e.globalAlpha=o*((h-.72)/.28)*.62,e.lineWidth=1,e.beginPath(),e.moveTo(-a*.66,-a*.28),e.lineTo(a*.68,-a*.14),e.stroke()),i<.68&&(e.strokeStyle=i<.32?"#ff9e44":"#d64420",e.globalAlpha=o*(1-i/.68)*.9,e.lineWidth=1.4,e.beginPath(),e.moveTo(-a*.52,a*.22),e.lineTo(a*.32,a*.54),e.stroke()),e.restore();break}}}renderLightningArcs(e,t){const n=t.lightningArcs,i=Math.floor(t.time*42);e.lineCap="round",e.lineJoin="round";for(let a=0;a<n.length;a++){const r=n[a],o=sn(r.life/Math.max(.001,r.maxLife),0,1),l=r.x2-r.x1,c=r.y2-r.y1,h=Math.hypot(l,c);if(h<2)continue;const d=sn(Math.floor(h/24),4,12),u=-c/h,f=l/h,p=Math.min(18,h*.12);Fs[0]=r.x1,Bs[0]=r.y1;for(let g=1;g<d;g++){const M=g/d,b=Math.sin((a+1)*127.1+g*311.7+i*19.3)*43758.5453,_=((b-Math.floor(b))*2-1)*p*Math.sin(M*Math.PI);Fs[g]=r.x1+l*M+u*_,Bs[g]=r.y1+c*M+f*_}Fs[d]=r.x2,Bs[d]=r.y2,e.globalAlpha=o*.58,e.strokeStyle=r.color,e.lineWidth=r.width*2.4,e.beginPath(),e.moveTo(Fs[0],Bs[0]);for(let g=1;g<=d;g++)e.lineTo(Fs[g],Bs[g]);e.stroke(),e.globalAlpha=o*.95,e.strokeStyle="#ffffff",e.lineWidth=Math.max(1,r.width*.8),e.stroke();const v=this.glowCache.getGlowOrbByColor(r.color),m=12+r.width*2.4;e.globalAlpha=o*.62,e.drawImage(v,r.x2-m*.5,r.y2-m*.5,m,m)}}renderFloatingTexts(e,t){e.save(),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round";const n=t.floatingTexts;for(let i=0;i<n.length;i++){const a=n[i],r=1-sn(a.life/Math.max(.001,a.maxLife),0,1);let o=1;r<.16?o=.72+r/.16*.42:r<.3&&(o=1.14-(r-.16)/.14*.14);const l=r>.68?sn((1-r)/.32,0,1):1;e.save(),e.translate(a.x,a.y),e.scale(o,o),e.globalAlpha=l,e.font=`${a.bold?"800":"600"} ${Math.round(a.size)}px "Rajdhani", "Orbitron", "PingFang SC", "Microsoft YaHei", sans-serif`,e.lineWidth=3.5,e.strokeStyle="rgba(5, 10, 26, 0.92)",e.strokeText(a.text,0,0),e.fillStyle=a.color,e.fillText(a.text,0,0),e.restore()}e.restore()}}function Op(s){return new Bp(s)}const Gp=14,zp=22,ki=new Float32Array(32),es=new Float32Array(32);function Be(s,e,t){return s<e?e:s>t?t:s}function _t(s,e,t){return s===void 0||t>=.999?e:s+(e-s)*t}function Hp(s){return s instanceof HTMLImageElement?{w:s.naturalWidth||s.width||1,h:s.naturalHeight||s.height||1}:{w:s.width||1,h:s.height||1}}class Jc{canvas;ctx2d;glowCache;hudRenderer;quality=_s.high;viewport={cssW:H,cssH:be,scale:1,offsetX:0,offsetY:0,renderScale:1};speedLines;cloudPatches;foregroundWisps;frameLights=[];leftContrail=[];rightContrail=[];bgParallaxX=0;bossAtmosphere=0;letterboxAmount=0;bulletTimeTint=0;lastGrazeCount=0;grazePulse=0;lastFireCooldown=0;muzzleFlashTimer=0;lastPhase="title";constructor(e){e instanceof HTMLCanvasElement?(this.canvas=e,this.hudRenderer=null,this.glowCache=jo()):(this.canvas=e.canvas,this.hudRenderer=e.hudRenderer??null,this.glowCache=e.glowCache??jo(),e.quality&&(this.quality=e.quality));const t=this.canvas.getContext("2d",{alpha:!1});if(!t)throw new Error("Failed to acquire 2D rendering context for GameRenderer");this.ctx2d=t,this.speedLines=this.buildSpeedLines(),this.cloudPatches=this.buildCloudPatches(),this.foregroundWisps=this.buildForegroundWisps(),this.resize()}getCanvas(){return this.canvas}getContext2D(){return this.ctx2d}setHudRenderer(e){this.hudRenderer=e}setQualityProfile(e){this.quality=e,this.resize()}getViewportTransform(){return this.viewport}getDrawCalls(){return null}resize(){const e=this.canvas.parentElement,t=e?e.getBoundingClientRect():this.canvas.getBoundingClientRect(),n=t.width>1?t.width:H,i=t.height>1?t.height:be,a=Math.min(n/H,i/be),r=(n-H*a)*.5,o=(i-be*a)*.5,l=Jd(this.quality);this.viewport={cssW:n,cssH:i,scale:a,offsetX:r,offsetY:o,renderScale:l};const c=Math.max(1,Math.round(n*l)),h=Math.max(1,Math.round(i*l));(this.canvas.width!==c||this.canvas.height!==h)&&(this.canvas.width=c,this.canvas.height=h);const d=a*l;this.ctx2d.setTransform(d,0,0,d,r*l,o*l),this.ctx2d.imageSmoothingEnabled=!0,this.ctx2d.imageSmoothingQuality="medium"}buildSpeedLines(){const e=[];let t=4207;const n=()=>(t=t*16807%2147483647,(t-1)/2147483646);for(let i=0;i<14;i++)e.push({x:n()*H,yOffset:n()*(be+240),length:55+n()*125,speedMult:1.7+n()*2,alpha:.06+n()*.1,cyan:i%3!==0});return e}buildCloudPatches(){return[{x:105,yOffset:150,width:320,height:138,speedMult:1.38,alpha:.22,tint:"cyan"},{x:435,yOffset:540,width:340,height:145,speedMult:1.62,alpha:.19,tint:"purple"},{x:245,yOffset:960,width:350,height:148,speedMult:1.92,alpha:.2,tint:"cyan"}]}buildForegroundWisps(){return[{x:110,yOffset:210,width:280,height:78,speedMult:3.15,alpha:.085,driftX:-8},{x:430,yOffset:880,width:300,height:84,speedMult:3.45,alpha:.095,driftX:10}]}render(e,t,n){const i=this.ctx2d,a=this.viewport,r=a.scale*a.renderScale;i.setTransform(r,0,0,r,a.offsetX*a.renderScale,a.offsetY*a.renderScale);const o=Be(e.unscaledDt||1/60,.001,.05),l=Be(e.renderAlpha??1,0,1);e.phase!==this.lastPhase&&((e.phase==="playing"||e.phase==="title")&&(this.leftContrail.length=0,this.rightContrail.length=0,this.muzzleFlashTimer=0),this.lastPhase=e.phase);const h=Be((H*.5-e.player.x)/(H*.5),-1,1)*zp;this.bgParallaxX+=(h-this.bgParallaxX)*Math.min(1,o*5.2);const d=e.boss.active||e.boss.warningActive?1:0;this.bossAtmosphere+=(d-this.bossAtmosphere)*Math.min(1,o*2.8);const u=e.skills.beam.active&&e.skills.beam.phase!=="fade"?1:0;this.letterboxAmount+=(u-this.letterboxAmount)*Math.min(1,o*10);const f=e.skills.bulletTime.active?1:0;this.bulletTimeTint+=(f-this.bulletTimeTint)*Math.min(1,o*9),e.stats.grazeCount>this.lastGrazeCount?(this.grazePulse=1,this.lastGrazeCount=e.stats.grazeCount):e.stats.grazeCount<this.lastGrazeCount&&(this.lastGrazeCount=e.stats.grazeCount),this.grazePulse=Math.max(0,this.grazePulse-o*3.8),e.phase==="playing"&&e.player.alive&&e.player.fireCooldown>this.lastFireCooldown+.025&&(this.muzzleFlashTimer=.055),this.lastFireCooldown=e.player.fireCooldown,this.muzzleFlashTimer=Math.max(0,this.muzzleFlashTimer-o),this.updateWingtipContrails(e,o);let p=0,v=0;if(e.screen.shakeTime>0&&e.screen.shakeIntensity>0){const m=Math.max(.01,e.screen.shakeDuration),g=Be(m-e.screen.shakeTime,0,m),M=Be(e.screen.shakeTime/Math.min(.06,m),0,1),b=Math.exp(-g*7.2)*M,_=e.screen.shakeIntensity*b,w=e.time;p=(Math.sin(w*43.7)*.62+Math.sin(w*89.3+1.3)*.38)*_,v=(Math.cos(w*51.1+.7)*.62+Math.sin(w*73.9+2.1)*.38)*_}this.collectFrameLights(e,n),this.renderBackground(i,e,t,p*.22,v*.22),i.save(),i.translate(p,v),e.visibleTop=-a.offsetY/a.scale,this.quality.shadows&&this.renderAllAircraftShadows(i,e,t,l),e.telegraphs.length>0&&this.renderTelegraphs(i,e),e.pickups.length>0&&this.renderPickups(i,e,l),e.enemies.length>0&&this.renderEnemies(i,e,t,n,l),e.playerBullets.length>0&&this.renderPlayerBullets(i,e,l),e.playerLaser.active&&e.playerLaser.intensity>.01&&this.renderPlayerLaser(i,e),(e.player.alive||e.phase==="title")&&this.renderPlayer(i,e,t,l),this.renderActiveSkills(i,e),this.frameLights.length>0&&this.renderDynamicAircraftLighting(i,e,t,l),n.renderEffects?n.renderEffects(i,e):n.render(i,e),this.quality.foregroundWisps&&this.renderForegroundWisps(i,e),e.enemyBullets.length>0&&this.renderEnemyBullets(i,e,l),i.restore(),this.renderCinematicGrade(i),this.renderScreenPostEffects(i,e),n.renderFloatingTexts&&e.floatingTexts.length>0&&(i.save(),i.translate(p*.45,v*.45),n.renderFloatingTexts(i,e),i.restore()),this.hudRenderer&&(i.save(),this.hudRenderer(i,e),i.restore())}collectFrameLights(e,t){const n=this.frameLights;n.length=0;const i=this.quality.maxDynamicLights;if(i<=0)return;const a=t.getDynamicLights?.();if(a&&a.length>0)for(let l=0;l<a.length&&n.length<i;l++){const c=a[l];c.intensity>.015&&n.push(c)}const r=e.skills.empWaves;for(let l=0;l<r.length&&n.length<i;l++){const c=r[l];!c.active||c.alpha<=.03||n.push({x:c.x,y:c.y,radius:Be(c.radius*.95,110,240),color:"#46e8ff",intensity:c.alpha*.42})}const o=e.skills.beam;if(n.length<i&&o.active&&o.phase!=="charge"){const l=o.phase==="fade"?Be(o.timer/.35,0,1):1;if(l>.03){const c=o.y-28,h=Math.min(230,Math.max(145,o.width*1.7));n.push({x:o.x,y:c*.48,radius:h,color:"#66e8ff",intensity:.32*l})}}}renderBackground(e,t,n,i,a){if(t.stage.sector===2){const C=n.get("bg_stage2"),{cssW:D,cssH:L,scale:F}=this.viewport,I=Math.max(D/F,L/F*9/16)+20,T=I*16/9;e.drawImage(C,(H-I)/2+i,(be-T)/2+a,I,T);return}const r=n.get("bg_stage1"),o=Hp(r),l=this.viewport,c=-l.offsetX/Math.max(.001,l.scale),h=-l.offsetY/Math.max(.001,l.scale),d=l.cssW/Math.max(.001,l.scale),u=l.cssH/Math.max(.001,l.scale),f=h+u,v=Math.max(H,d)+44*2,m=Math.max(be,Math.round(o.h/o.w*v)),g=(t.stage.bgOffset%m+m)%m,M=(H-v)*.5+this.bgParallaxX+i;let b=g-m+a;for(;b>h-24;)b-=m;for(;b<f+24;)e.drawImage(r,M,b,v,m),b+=m;e.save(),e.globalCompositeOperation="lighter";const _=t.stage.bgOffset*(1+(t.stage.cloudSpeedMult-1)*.6),w=u+260,E=this.bgParallaxX*.45,y=Math.min(this.speedLines.length,this.quality.speedLineCount);for(let C=0;C<y;C++){const D=this.speedLines[C],L=h+(D.yOffset+_*D.speedMult)%w-140,F=D.x+E;e.globalAlpha=D.alpha,e.drawImage(this.glowCache.getSpeedStreak(D.cyan),F-1,L,2.6,D.length)}const S=u+380,P=this.bgParallaxX*.68;for(let C=0;C<this.cloudPatches.length;C++){const D=this.cloudPatches[C],L=h+(D.yOffset+t.stage.bgOffset*D.speedMult*t.stage.cloudSpeedMult)%S-180,F=this.glowCache.getCloud(D.tint);e.globalAlpha=D.alpha*.75,e.drawImage(F,D.x+P-D.width*.5,L-D.height*.5,D.width,D.height)}for(let C=0;C<this.frameLights.length;C++){const D=this.frameLights[C],L=this.glowCache.getDynamicLightByColor(D.color),F=D.radius;e.globalAlpha=Be(D.intensity*.34,0,.3),e.drawImage(L,D.x-F,D.y-F,F*2,F*2)}if(e.restore(),this.bossAtmosphere>.02){const C=.5+.5*Math.sin(t.time*4.2);e.save(),e.globalAlpha=(.35+C*.4)*this.bossAtmosphere,e.drawImage(this.glowCache.getBossEdgeGlow(),c,h,d,u),e.restore()}}renderForegroundWisps(e,t){const n=this.glowCache.getForegroundWisp(),i=this.viewport,a=-i.offsetY/Math.max(.001,i.scale),o=i.cssH/Math.max(.001,i.scale)+680,l=this.bgParallaxX*1.32;e.save(),e.globalCompositeOperation="source-over";for(let c=0;c<this.foregroundWisps.length;c++){const h=this.foregroundWisps[c],d=a+(h.yOffset+t.stage.bgOffset*h.speedMult*t.stage.cloudSpeedMult)%o-260,u=h.x+l+Math.sin(t.time*.4+c*2.1)*h.driftX;if(e.globalAlpha=h.alpha,e.drawImage(n,u-h.width*.5,d-h.height*.5,h.width,h.height),this.frameLights.length>0){let f=0;for(let p=0;p<this.frameLights.length;p++){const v=this.frameLights[p],m=Math.hypot(u-v.x,d-v.y),g=v.radius*1.25+h.width*.35;if(m<g){const M=1-m/g;f+=M*M*v.intensity}}f>.03&&(e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=Be(f*.22,0,.24),e.drawImage(n,u-h.width*.5,d-h.height*.5,h.width,h.height),e.restore())}}e.restore()}renderAllAircraftShadows(e,t,n,i){for(let a=0;a<t.enemies.length;a++){const r=t.enemies[a],o=_t(r.prevX,r.x,i),l=_t(r.prevY,r.y,i);let c=18,h=22,d=.86,u=.38;r.isBoss?(c=34,h=42,d=.92,u=.42):r.isMidBoss?(c=28,h=34,d=.9,u=.4):r.kind==="gunship"||r.kind==="shield_vanguard"?(c=22,h=26,d=.88,u=.38):u=.35,this.drawSpriteShadow(e,n,r.spriteKey,o,l,r.width*d,r.height*d,c,h,r.angle,u)}if(t.player.alive||t.phase==="title"){const a=t.player,r=_t(a.prevX,a.x,i),o=_t(a.prevY,a.y,i);for(let h=0;h<a.wingmanUnits.length;h++){const d=a.wingmanUnits[h],u=_t(d.prevX,d.x,i),f=_t(d.prevY,d.y,i);this.drawSpriteShadow(e,n,"wingman",u,f,34*.86,38*.86,15,19,d.angle*.25,.34)}const l=1-Math.min(.2,Math.abs(a.roll)*.16),c=a.roll*.15;this.drawSpriteShadow(e,n,"player_jet",r,o,a.width*l*.88,a.height*.88,18+a.roll*3.5,22,c,.4)}}drawSpriteShadow(e,t,n,i,a,r,o,l,c,h=0,d=.4){const u=t.getShadow?.(n)??this.glowCache.getAircraftShadow();e.save(),e.translate(i+l,a+c),h!==0&&e.rotate(h),e.globalAlpha=d,e.drawImage(u,-r*.5,-o*.5,r,o),e.restore()}renderDynamicAircraftLighting(e,t,n,i){const a=this.frameLights;if(a.length!==0){e.save(),e.globalCompositeOperation="lighter";for(let r=0;r<t.enemies.length;r++){const o=t.enemies[r],l=_t(o.prevX,o.x,i),c=_t(o.prevY,o.y,i);let h=0;for(let u=0;u<a.length;u++){const f=a[u],p=Math.hypot(f.x-l,f.y-c),v=f.radius*1.1+Math.max(o.width,o.height)*.4;if(p<v){const m=1-p/v;h+=m*m*f.intensity}}if(h<=.08)continue;const d=this.glowCache.getWhiteSilhouette(n.get(o.spriteKey));d&&(e.save(),e.translate(l,c),o.angle!==0&&e.rotate(o.angle),e.globalAlpha=Be(h*.24,0,.28),e.drawImage(d,-o.width*.5,-o.height*.5,o.width,o.height),e.restore())}if(t.player.alive){const r=t.player,o=_t(r.prevX,r.x,i),l=_t(r.prevY,r.y,i);let c=0;for(let h=0;h<a.length;h++){const d=a[h],u=Math.hypot(d.x-o,d.y-l),f=d.radius*1.1+r.width*.45;if(u<f){const p=1-u/f;c+=p*p*d.intensity}}if(c>.08){const h=this.glowCache.getWhiteSilhouette(n.get("player_jet"));if(h){const d=1-Math.min(.2,Math.abs(r.roll)*.16),u=r.roll*.15;e.save(),e.translate(o,l),e.rotate(u),e.scale(d,1),e.globalAlpha=Be(c*.24,0,.26),e.drawImage(h,-r.width*.5,-r.height*.5,r.width,r.height),e.restore()}}}e.restore()}}renderCinematicGrade(e){const t=this.viewport,n=-t.offsetX/Math.max(.001,t.scale),i=-t.offsetY/Math.max(.001,t.scale),a=t.cssW/Math.max(.001,t.scale),r=t.cssH/Math.max(.001,t.scale);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.72,e.drawImage(this.glowCache.getWarmSunGrade(),n,i,260,260),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.drawImage(this.glowCache.getCinematicVignette(),n,i,a,r),e.restore()}renderTelegraphs(e,t){e.save();for(let n=0;n<t.telegraphs.length;n++){const i=t.telegraphs[n];if(!i.active||i.timer<=0)continue;const a=1-Be(i.timer/Math.max(.01,i.duration),0,1),r=.65+.35*Math.sin(t.time*(14+a*24)),o=i.color||"#ff3b6b";if(i.kind==="target_ring"){const m=Math.max(12,i.width*.5),g=m*(1.5-a*.5);e.save(),e.translate(i.x1,i.y1),e.globalCompositeOperation="lighter",e.strokeStyle=o,e.globalAlpha=(.35+a*.55)*r,e.lineWidth=2,e.setLineDash([8,6]),e.beginPath(),e.arc(0,0,m,t.time*2,t.time*2+Math.PI*2),e.stroke(),e.setLineDash([]),e.strokeStyle="#ffd0e0",e.globalAlpha=.45+a*.45,e.lineWidth=1.6,e.beginPath(),e.arc(0,0,g,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(-m-8,0),e.lineTo(-m*.45,0),e.moveTo(m*.45,0),e.lineTo(m+8,0),e.moveTo(0,-m-8),e.lineTo(0,-m*.45),e.moveTo(0,m*.45),e.lineTo(0,m+8),e.stroke(),e.restore();continue}const l=i.x2-i.x1,c=i.y2-i.y1,h=Math.hypot(l,c);if(h<2)continue;const d=Math.atan2(c,l),u=Math.max(6,i.width*.5);if(e.save(),e.translate(i.x1,i.y1),e.rotate(d),i.kind==="laser_line"||i.kind==="sweep_laser"){e.globalCompositeOperation="lighter";const m=u*(1.2-a*.22);e.fillStyle=o,e.globalAlpha=(.09+a*.16)*r,e.fillRect(0,-m,h,m*2),e.globalAlpha=(.14+a*.24)*r,e.fillRect(0,-m*.45,h,m*.9);const g=u*(1-a*.72);if(e.strokeStyle=o,e.globalAlpha=(.3+a*.42)*r,e.lineWidth=1.2,e.beginPath(),e.moveTo(0,-g),e.lineTo(h,-g),e.moveTo(0,g),e.lineTo(h,g),e.stroke(),a>.45){const M=Be((a-.45)/.55,0,1)*r,b=2+Math.sin(t.time*48+i.id)*.6;e.lineWidth=1.6,e.strokeStyle="rgba(255, 58, 92, 0.72)",e.globalAlpha=M*.52,e.beginPath(),e.moveTo(0,-b),e.lineTo(h,-b),e.stroke(),e.strokeStyle="rgba(56, 240, 255, 0.72)",e.globalAlpha=M*.44,e.beginPath(),e.moveTo(0,b),e.lineTo(h,b),e.stroke()}if(e.strokeStyle=o,e.globalAlpha=(.5+a*.45)*r,e.lineWidth=2.2+a*2.8,e.beginPath(),e.moveTo(0,0),e.lineTo(h,0),e.stroke(),e.strokeStyle="#fff4f8",e.globalAlpha=(.45+a*.52)*r,e.lineWidth=1+a*1.4,e.beginPath(),e.moveTo(0,0),e.lineTo(h,0),e.stroke(),a>.52){const M=Be((a-.52)/.48,0,1),b=Math.floor(t.time*42);this.drawOrganicElectricArc(e,0,0,h,0,Be(Math.floor(h/52),6,16),3.5+M*6.5,i.id*31+b*7,"#ff9ad8",1.15,M*.72,M>.45)}}else{e.fillStyle=o,e.globalAlpha=(.08+a*.14)*r,e.fillRect(0,-u,h,u*2);const m=u*(1-a*.65);if(e.globalCompositeOperation="lighter",e.strokeStyle=o,e.globalAlpha=(.35+a*.45)*r,e.lineWidth=1.4,e.beginPath(),e.moveTo(0,-m),e.lineTo(h,-m),e.moveTo(0,m),e.lineTo(h,m),e.stroke(),e.strokeStyle=a>.78?"#fff0f6":o,e.globalAlpha=(.55+a*.45)*r,e.lineWidth=a>.78?2.6:1.8,e.setLineDash([12,10]),e.lineDashOffset=-t.time*140,e.beginPath(),e.moveTo(0,0),e.lineTo(h,0),e.stroke(),e.setLineDash([]),i.kind==="dive_lane"){e.strokeStyle="#ff8aa8",e.globalAlpha=.55*r,e.lineWidth=1.8;const g=56,M=t.time*180%g;for(let b=M;b<h-14;b+=g)e.beginPath(),e.moveTo(b-8,-7),e.lineTo(b,0),e.lineTo(b-8,7),e.stroke()}}const p=this.glowCache.getGlowOrbByColor(o),v=18+a*20;e.globalAlpha=.48+a*.42,e.drawImage(p,-v*.5,-v*.5,v,v),e.restore()}e.restore()}renderPickups(e,t,n){for(let i=0;i<t.pickups.length;i++){const a=t.pickups[i];this.drawSinglePickup(e,a,t.time,n)}}drawSinglePickup(e,t,n,i){const a=_t(t.prevX,t.x,i),r=_t(t.prevY,t.y,i),o=1+.08*Math.sin(n*7+t.id);if(t.kind==="score_gem"){e.save(),e.globalCompositeOperation="source-over",e.translate(a,r),e.rotate(n*1.9+t.id);const f=this.glowCache.getScoreStarEmblem(),p=Be(t.radius*2.55,22,34)*o;e.drawImage(f,-p*.5,-p*.5,p,p),e.restore();return}if(t.kind==="energy"){e.save(),e.globalCompositeOperation="source-over",e.translate(a,r),e.rotate(-n*2+t.id);const f=this.glowCache.getEnergyGem("cyan"),p=Be(t.radius*2.4,22,32)*o;e.drawImage(f,-p*.5,-p*.5,p,p),e.restore();return}let l="#38e8ff",c="P";switch(t.kind){case"weapon_plasma":l="#38e8ff",c="P";break;case"weapon_laser":l="#c070ff",c="L";break;case"weapon_missile":l="#ff9244",c="M";break;case"power_up":l="#ffd65c",c="UP";break;case"wingman":l="#62f2ff",c="W";break;case"shield":l="#44d8ff",c="S";break;case"heal":l="#34f59a",c="+";break}e.save(),e.translate(a,r),e.globalCompositeOperation="lighter";const h=this.glowCache.getGlowOrbByColor(l),d=t.radius*3*o;e.globalAlpha=.52,e.drawImage(h,-d*.5,-d*.5,d,d),e.globalCompositeOperation="source-over",e.globalAlpha=1;const u=Math.max(12,t.radius*.92)*o;e.fillStyle="rgba(8, 16, 38, 0.92)",e.strokeStyle=l,e.lineWidth=2.2,e.beginPath(),e.arc(0,0,u,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(255, 255, 255, 0.65)",e.lineWidth=1,e.beginPath(),e.arc(0,0,u-3,0,Math.PI*2),e.stroke(),e.fillStyle="#ffffff",e.font=`800 ${c.length>1?10:13}px "Orbitron", "Rajdhani", sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillText(c,0,.5),e.restore()}renderEnemies(e,t,n,i,a){for(let r=0;r<t.enemies.length;r++){const o=t.enemies[r];this.drawSingleEnemy(e,o,t,n,i,a)}}drawSingleEnemy(e,t,n,i,a,r){const o=i.get(t.spriteKey),l=t.width,c=t.height,h=t.kind==="boss_carrier"?16+c*.074:t.isMidBoss?-8+c*.13:0,d=_t(t.prevX,t.x,r),u=_t(t.prevY,t.y,r);if(e.save(),e.translate(d,u),t.isBoss||t.isMidBoss){const p=t.isBoss?"magenta":"cyan",v=this.glowCache.getGlowOrb(p),m=t.width*1.02,g=t.height*.84;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.18+.05*Math.sin(n.time*3.5),e.drawImage(v,-m*.5,-g*.5,m,g),e.restore()}else if(t.kind==="transport"){e.save(),e.globalCompositeOperation="lighter";const p=this.glowCache.getGlowOrb("gold"),v=Math.max(t.width,t.height)*1.38;e.globalAlpha=.34+.08*Math.sin(n.time*6.5+t.id),e.drawImage(p,-v*.5,-v*.5,v,v),e.restore()}if(e.save(),t.angle!==0&&e.rotate(t.angle),e.translate(0,h),this.drawEnemyThrusters(e,t,n.time),e.drawImage(o,-l*.5,-c*.5,l,c),t.hitFlash>0){const p=this.glowCache.getWhiteSilhouette(o);p&&(e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=Be(t.hitFlash*5,.2,.78),e.drawImage(p,-l*.5,-c*.5,l,c),e.restore())}if(t.kind==="boss_carrier")this.drawBossReactor(e,t,n);else if(t.isMidBoss){const p=.55+.45*Math.sin(n.time*5.5),v=this.glowCache.getGlowOrb("cyan"),m=42+p*14;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.58+p*.22,e.drawImage(v,-m*.5,-t.height*.13-m*.5,m,m),e.restore()}if(e.restore(),t.kind==="shield_vanguard"&&(t.aiData.frontShield??0)>0){const p=.5+.5*Math.sin(n.time*8.5+t.id),v=t.radius+13,m=4;e.save(),e.globalCompositeOperation="lighter",e.strokeStyle="rgba(56, 232, 255, 0.34)",e.lineWidth=9,e.lineCap="round",e.globalAlpha=.72+p*.22,e.beginPath(),e.arc(0,m,v,Math.PI*.12,Math.PI*.88),e.stroke(),e.strokeStyle="#56f0ff",e.lineWidth=3.6,e.globalAlpha=.88+p*.12,e.beginPath(),e.arc(0,m,v,Math.PI*.13,Math.PI*.87),e.stroke(),e.strokeStyle="rgba(210, 252, 255, 0.75)",e.lineWidth=1.6,e.setLineDash([8,6]),e.lineDashOffset=-n.time*26,e.beginPath(),e.arc(0,m,v-3.5,Math.PI*.18,Math.PI*.82),e.stroke(),e.setLineDash([]),e.strokeStyle="#ffffff",e.lineWidth=1.4,e.globalAlpha=.82+p*.16,e.beginPath(),e.arc(0,m,v,Math.PI*.2,Math.PI*.8),e.stroke();const g=this.glowCache.getGlowOrb("cyan"),M=18+p*5,b=t.width*.32,_=t.height*.27;e.globalAlpha=.68+p*.22,e.drawImage(g,-b-M*.5,_-M*.5,M,M),e.drawImage(g,b-M*.5,_-M*.5,M,M),e.restore()}else if(t.kind==="splitter"){const p=(t.aiData.isChild??0)>0,v=.5+.5*Math.sin(n.time*(p?12:8.5)+t.id),m=this.glowCache.getGlowOrb("magenta"),g=p?20+v*7:34+v*10;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=(p?.55:.62)+v*.28,e.drawImage(m,-g*.5,-g*.5,g,g),p||(e.strokeStyle="#ff9ef6",e.lineWidth=1.5,e.globalAlpha=.5+v*.42,e.beginPath(),e.moveTo(-7,-11),e.lineTo(7,-11),e.moveTo(-7,11),e.lineTo(7,11),e.stroke()),e.restore()}else if(t.kind==="seeker_mine"){const p=t.aiData.step??0,v=p>=2?28:p===1?18:11,m=.5+.5*Math.sin(n.time*v+t.id),g=this.glowCache.getGlowOrb("red"),M=this.glowCache.getGlowOrb("white"),b=(p>=2?32:24)+m*12,_=10+m*6;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.52+m*.44,e.drawImage(g,-b*.5,-b*.5,b,b),e.globalAlpha=.45+m*.5,e.drawImage(M,-_*.5,-_*.5,_,_),e.restore()}const f=t.aiData.invuln!==void 0&&t.aiData.invuln>0;if(t.shielded&&t.kind!=="shield_vanguard"||f){e.save(),e.globalCompositeOperation="lighter";const p=Math.max(t.width,t.height)*.54,v=this.glowCache.getWarningRing(f?"magenta":"cyan");e.globalAlpha=.48+.16*Math.sin(n.time*8),e.drawImage(v,-p,-p,p*2,p*2),e.restore()}if(t.turrets.length>0)for(let p=0;p<t.turrets.length;p++)this.drawEnemyTurret(e,t.turrets[p],t,n,a);if(!t.isBoss&&!t.isMidBoss&&t.hp>0&&t.hp<t.maxHp&&t.maxHp>25){const p=Be(t.width*.72,32,68),v=4,m=-t.height*.5-12,g=Be(t.hp/t.maxHp,0,1);e.fillStyle="rgba(8, 14, 32, 0.82)",e.fillRect(-p*.5,m,p,v),e.fillStyle=t.kind==="transport"?"#ffd65c":"#ff3d74",e.fillRect(-p*.5,m,p*g,v)}e.restore()}drawEnemyThrusters(e,t,n){const i=this.glowCache.getEnemyEngineFlame(),a=Math.sin(n*38+t.id*1.9),r=Be(Math.hypot(t.vx,t.vy)/260,0,.6);if(e.save(),e.globalCompositeOperation="lighter",t.kind==="scout"||t.kind==="interceptor"){const o=Math.max(10,t.width*.22),l=22+r*16+a*4,c=-t.height*.42;e.globalAlpha=.88,e.drawImage(i,-o*.5,c-l+4,o,l)}else if(t.kind==="gunship"||t.kind==="shield_vanguard"){const o=Math.max(11,t.width*.17),l=24+r*12+a*4,c=-t.height*.42,h=t.kind==="shield_vanguard"?t.width*.22:t.width*.177;e.globalAlpha=.85,e.drawImage(i,-h-o*.5,c-l+5,o,l),e.drawImage(i,h-o*.5,c-l+5,o,l)}else if(t.kind==="splitter"){const o=(t.aiData.isChild??0)>0,l=-t.height*.42;if(e.globalAlpha=.84,o){const c=Math.max(8,t.width*.22),h=16+a*3;e.drawImage(i,-c*.5,l-h+4,c,h)}else{const c=Math.max(9,t.width*.16),h=20+a*3.5,d=t.width*.16;e.drawImage(i,-d-c*.5,l-h+4,c,h),e.drawImage(i,d-c*.5,l-h+4,c,h)}}else if(t.kind==="laser_drone"){const o=Math.max(10,t.width*.2),l=20+a*3.5,c=-t.height*.43;e.globalAlpha=.86,e.drawImage(i,-o*.5,c-l+4,o,l)}else if(t.kind==="transport"){const o=Math.max(11,t.width*.18),l=20+a*3,c=-t.height*.42,h=t.width*.19;e.globalAlpha=.72,e.drawImage(i,-h-o*.5,c-l+5,o,l),e.drawImage(i,h-o*.5,c-l+5,o,l)}else if(t.isMidBoss||t.isBoss){const o=t.isBoss?26:18,l=(t.isBoss?40:30)+a*5,c=-t.height*.47;e.globalAlpha=.72;for(const h of t.kind==="foundry"?[-.07,.07]:t.isBoss?[-.21,-.07,.07,.21]:[-.125,.125])e.drawImage(i,h*t.width-o*.5,c-l+8,o,l)}e.restore()}drawBossReactor(e,t,n){const i=n.boss.phase,a=i===3?11:i===2?7.5:4.6,r=.5+.5*Math.sin(n.time*a),o=-t.height*.088;e.save(),e.globalCompositeOperation="lighter";const l=this.glowCache.getGlowOrb("magenta"),c=72+i*12+r*26;e.globalAlpha=.5+r*.3,e.drawImage(l,-c*.5,o-c*.5,c,c);const h=this.glowCache.getGlowOrb("white"),d=24+r*12;if(e.globalAlpha=.72+r*.22,e.drawImage(h,-d*.5,o-d*.5,d,d),i>=2){const u=26+i*5+r*4;e.strokeStyle=i===3?"#ff84e0":"#ff44cc",e.globalAlpha=.62+r*.28,e.lineWidth=2.2,e.setLineDash([10,8]),e.beginPath(),e.arc(0,o,u,n.time*2.4,n.time*2.4+Math.PI*2),e.stroke(),e.setLineDash([])}e.restore()}drawEnemyTurret(e,t,n,i,a){const r=i.time;if(e.save(),e.translate(t.offsetX,t.offsetY),t.destroyed){const u=this.glowCache.getScorchCrater(),f=t.radius*2.3;e.save(),e.rotate(t.offsetX*.09),e.drawImage(u,-f*.5,-f*.5,f,f),e.restore();const p=n.x+t.offsetX,v=n.y+t.offsetY;i.phase==="playing"&&i.dt>0&&Math.random()<i.dt*9.5&&a.spawn(i,{kind:"smoke",x:p+(Math.random()-.5)*t.radius*.6,y:v+(Math.random()-.5)*t.radius*.5,vx:(Math.random()-.5)*20,vy:-38-Math.random()*28,size:7+Math.random()*5,endSize:22+Math.random()*12,color:Math.random()<.6?"#141720":"#202430",alpha:.56,life:.52+Math.random()*.36,rotation:Math.random()*Math.PI*2,vr:(Math.random()-.5)*2.6,additive:!1});const m=Math.sin(r*5.8+t.offsetX*.73);if(m>.52){const M=Math.floor(r*36),b=t.radius*.62,_=(M*1.9+t.offsetX)%(Math.PI*2),w=_+2.1+Math.sin(M*3.1)*.9,E=Math.cos(_)*b,y=Math.sin(_)*b,S=Math.cos(w)*b,P=Math.sin(w)*b,C=Be((m-.52)/.48,.25,1);e.save(),e.globalCompositeOperation="lighter",this.drawOrganicElectricArc(e,E,y,S,P,5,4.2,M*17+Math.round(t.offsetX),"#78f0ff",1.3,.9*C,!1);const D=this.glowCache.getGlowOrb("cyan"),L=9+C*7;if(e.globalAlpha=.72*C,e.drawImage(D,S-L*.5,P-L*.5,L,L),e.restore(),i.phase==="playing"&&i.dt>0&&Math.random()<i.dt*12){const F=Math.random()*Math.PI*2,I=48+Math.random()*88;a.spawn(i,{kind:"spark",x:p+S,y:v+P,vx:Math.cos(F)*I,vy:Math.sin(F)*I,size:2+Math.random()*1.4,endSize:.4,color:Math.random()<.5?"#ffffff":"#7cf4ff",alpha:.92,life:.11+Math.random()*.09,rotation:F,additive:!0})}}e.restore();return}const o=Be(t.hp/Math.max(1,t.maxHp),0,1);e.save(),e.rotate(t.angle),e.fillStyle="#18223d",e.strokeStyle=t.hitFlash>0?"#ffffff":"#58dcff",e.lineWidth=2,e.beginPath(),e.arc(0,0,t.radius*.72,0,Math.PI*2),e.fill(),e.stroke(),e.globalCompositeOperation="lighter";const l=this.glowCache.getGlowOrb(t.hitFlash>0?"white":"magenta"),c=t.radius*1.35;e.globalAlpha=.74,e.drawImage(l,-c*.5,-c*.5,c,c),e.restore();const h=t.radius+4;e.lineWidth=3,e.strokeStyle="rgba(8, 14, 30, 0.78)",e.beginPath(),e.arc(0,0,h,0,Math.PI*2),e.stroke();const d=o>.5?"#38e8ff":o>.25?"#ffd65c":"#ff3d74";e.strokeStyle=t.hitFlash>0?"#ffffff":d,e.beginPath(),e.arc(0,0,h,-Math.PI*.5,-Math.PI*.5+Math.PI*2*o),e.stroke(),e.restore()}updateWingtipContrails(e,t){const n=e.player,i=(e.stage.scrollSpeed*1.45+95)*t,a=p=>{let v=0;for(let m=0;m<p.length;m++){const g=p[m];g.y+=i,g.alpha-=t*3.4,g.alpha>.015&&(p[v++]=g)}p.length=v};if(a(this.leftContrail),a(this.rightContrail),!n.alive&&e.phase!=="title")return;const r=Be(Math.max(Math.abs(n.vx)/260,Math.abs(n.roll)/.65)-.22,0,1);if(r<=.04)return;const o=1-Math.min(.2,Math.abs(n.roll)*.16),l=n.roll*.15,c=Math.cos(l),h=Math.sin(l),d=n.width*.44*o,u=n.height*.22,f=(p,v,m)=>{const g=n.x+v*c-m*h,M=n.y+v*h+m*c;p.push({x:g,y:M,alpha:.42*r}),p.length>Gp&&p.shift()};f(this.leftContrail,-d,u),f(this.rightContrail,d,u)}renderWingtipContrails(e){const t=n=>{if(!(n.length<2)){e.save(),e.lineCap="round";for(let i=1;i<n.length;i++){const a=n[i-1],r=n[i],o=i/n.length;e.strokeStyle="rgba(218, 244, 255, 1)",e.globalAlpha=r.alpha*o,e.lineWidth=.8+(1-o)*1.4,e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(r.x,r.y),e.stroke()}e.restore()}};t(this.leftContrail),t(this.rightContrail)}renderPlayer(e,t,n,i){const a=t.player,r=_t(a.prevX,a.x,i),o=_t(a.prevY,a.y,i),l=n.get("wingman"),c=n.get("player_jet"),h=1-Math.min(.2,Math.abs(a.roll)*.16),d=a.roll*.15;this.renderWingtipContrails(e);for(let M=0;M<a.wingmanUnits.length;M++){const b=a.wingmanUnits[M],_=_t(b.prevX,b.x,i),w=_t(b.prevY,b.y,i);e.save(),e.globalCompositeOperation="lighter",e.strokeStyle="rgba(56, 232, 255, 0.14)",e.lineWidth=1,e.beginPath(),e.moveTo(r,o+6),e.lineTo(_,w),e.stroke();const E=this.glowCache.getEngineFlame(),y=16+Math.sin(t.time*28+M)*3.5;e.globalAlpha=.72,e.drawImage(E,_-4.5,w+12,9,y),e.restore(),e.save(),e.translate(_,w),e.rotate(b.angle*.25),e.drawImage(l,-17,-19,34,38),e.restore()}if(t.phase==="playing"){e.save(),e.globalCompositeOperation="lighter",e.translate(r,o);const M=.07+this.grazePulse*.38;e.strokeStyle=this.grazePulse>.1?"#ffe47a":"#38e8ff",e.globalAlpha=M,e.lineWidth=1.1+this.grazePulse*1.3,e.setLineDash([5,7]),e.beginPath(),e.arc(0,0,a.grazeRadius,t.time*1.2,t.time*1.2+Math.PI*2),e.stroke(),e.setLineDash([]),e.restore()}const u=a.invulnTimer>0?.45+.55*Math.abs(Math.sin(t.time*26)):1;e.save(),e.translate(r,o),e.rotate(d),e.scale(h,1),e.globalAlpha=u,e.save(),e.globalCompositeOperation="lighter";const f=this.glowCache.getEngineFlame(),v=32+Be(-a.vy/420,-.15,.35)*22+Math.sin(t.time*42)*4.5,m=13+Math.cos(t.time*36)*1.4,g=a.width*.086;if(e.drawImage(f,-g-m*.5,a.height*.42,m,v),e.drawImage(f,g-m*.5,a.height*.42,m,v),e.restore(),e.drawImage(c,-a.width*.5,-a.height*.5,a.width,a.height),this.drawPlayerWingBankingGlint(e,c,a.width,a.height,a.roll,a.vx),this.muzzleFlashTimer>0){const M=Be(this.muzzleFlashTimer/.055,0,1),b=a.weaponType==="laser"?"purple":a.weaponType==="missile"?"orange":"cyan",_=this.glowCache.getGlowOrb(b),w=18+M*12;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.65*M,e.drawImage(_,-w*.5,-a.height*.48-w*.5,w,w),e.restore()}if(a.hitFlashTimer>0){const M=this.glowCache.getWhiteSilhouette(c);M&&(e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=Be(a.hitFlashTimer*5,.25,.82),e.drawImage(M,-a.width*.5,-a.height*.5,a.width,a.height),e.restore())}if(e.restore(),e.save(),e.translate(r,o),e.globalCompositeOperation="lighter",a.shield>0){const M=this.glowCache.getHexShield(),b=90+Math.sin(t.time*4.5)*2.5;e.save(),e.rotate(t.time*.55),e.globalAlpha=.54+.12*Math.sin(t.time*5.2),e.drawImage(M,-b*.5,-b*.5,b,b),e.restore()}else if(a.shieldRechargeTimer>0&&a.shieldRechargeDelay>0){const M=Be(1-a.shieldRechargeTimer/a.shieldRechargeDelay,0,1);e.strokeStyle="rgba(72, 232, 255, 0.48)",e.lineWidth=2,e.beginPath(),e.arc(0,0,40,-Math.PI*.5,-Math.PI*.5+Math.PI*2*M),e.stroke()}if(a.shieldBreakFlash>0){const M=Be(a.shieldBreakFlash/.45,0,1),b=44+(1-M)*52,_=this.glowCache.getWarningRing("cyan");e.globalAlpha=M*.85,e.drawImage(_,-b,-b,b*2,b*2)}if(t.phase!=="title"){const M=this.glowCache.getHitboxCore(),_=34*(1+.08*Math.sin(t.time*12));e.globalAlpha=.94,e.drawImage(M,-_*.5,-_*.5,_,_)}e.restore()}drawPlayerWingBankingGlint(e,t,n,i,a,r){const o=Be(a*.78+r/400*.44,-1,1),l=Math.abs(o);if(l<.06)return;const c=this.glowCache.getWingGlintFrames(t);if(!c||c.length===0)return;const h=c.length-1,d=Be((o+1)*.5*h,0,h),u=Math.round(d);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha*=Be(.14+l*.42,0,.52),e.drawImage(c[u],-n*.5,-i*.5,n,i),e.restore()}renderPlayerBullets(e,t,n){e.save(),e.fillStyle="#79edff",e.beginPath();for(const i of t.playerBullets){const a=_t(i.prevX,i.x,n),r=_t(i.prevY,i.y,n),o=Math.max(4,i.radius)*.9;e.moveTo(a+o,r),e.arc(a,r,o,0,Math.PI*2)}e.fill(),e.restore()}renderPlayerLaser(e,t){const n=t.playerLaser,i=n.x,a=n.y,r=n.endY,o=a-r;if(o<=4)return;const l=.9+.12*Math.sin(t.time*48),c=n.width*l*(n.overloaded?1.15:.92),h=n.color||"#b46cff",d=Be(n.intensity,0,1);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=d*.68,e.drawImage(this.glowCache.getPlayerLaserStrip(),i-c*1.25,r,c*2.5,o);const u=2+Math.sin(t.time*52)*.5;e.globalAlpha=d*.42,e.fillStyle="#ff4478",e.fillRect(i-c*.44-u,r,Math.max(1.5,c*.18),o),e.fillStyle="#42f2ff",e.fillRect(i+c*.26+u,r,Math.max(1.5,c*.18),o);const f=Math.max(2.4,c*.32);e.globalAlpha=d*.88,e.fillStyle="#ffffff",e.fillRect(i-f*.5,r,f,o);const p=Math.floor(t.time*40),v=n.overloaded?2:1;for(let M=0;M<v;M++)this.drawOrganicElectricArc(e,i,a,i,r,Be(Math.floor(o/34),6,18),c*(M===0?.62:.85),p*13+M*97,M===0?"#78f5ff":"#ff98f0",n.overloaded?1.45:1.15,d*.72,n.overloaded&&M===0);const m=this.glowCache.getGlowOrbByColor(h),g=c*1.9;if(e.globalAlpha=d*.65,e.drawImage(m,i-g*.5,a-g*.5,g,g),r>4){const M=c*(n.overloaded?2.6:2),b=this.glowCache.getGlowOrb("white");e.drawImage(m,i-M*.5,r-M*.5,M,M),e.drawImage(b,i-M*.25,r-M*.25,M*.5,M*.5)}e.restore()}renderActiveSkills(e,t){const n=t.skills.empWaves;if(n.length>0){e.save(),e.globalCompositeOperation="lighter";const a=this.glowCache.getEmpWaveRing();for(let r=0;r<n.length;r++){const o=n[r];if(!o.active||o.alpha<=.01)continue;const l=Math.max(4,o.radius);e.globalAlpha=Be(o.alpha*.96,0,1),e.drawImage(a,o.x-l,o.y-l,l*2,l*2);const c=8,h=Math.floor(t.time*36);e.strokeStyle="#a8f8ff",e.globalAlpha=o.alpha*.72,e.lineWidth=1.5,e.beginPath();for(let d=0;d<c;d++){const u=Math.PI*2*d/c+t.time*2.4,f=.24;for(let p=0;p<=3;p++){const v=u+f*p/3,m=Math.sin(d*37.2+p*91.7+h*13.1)*8,g=o.x+Math.cos(v)*(l+m),M=o.y+Math.sin(v)*(l+m);p===0?e.moveTo(g,M):e.lineTo(g,M)}}e.stroke()}e.restore()}const i=t.skills.storm;if(i.active&&i.drones.length>0){e.save(),e.globalCompositeOperation="lighter";const a=new Map;for(let o=0;o<t.enemies.length;o++)a.set(t.enemies[o].id,t.enemies[o]);const r=Be(i.timer/.35,0,1);for(let o=0;o<i.drones.length;o++){const l=i.drones[o];if(l.targetId!==null){const h=a.get(l.targetId);h&&(e.strokeStyle=o%2===0?"rgba(56, 232, 255, 0.28)":"rgba(192, 112, 255, 0.28)",e.globalAlpha=r,e.lineWidth=1.3,e.beginPath(),e.moveTo(l.x,l.y),e.lineTo(h.x,h.y),e.stroke())}const c=this.glowCache.getGlowOrb(o%2===0?"cyan":"purple");e.globalAlpha=.58*r,e.drawImage(c,l.x-16,l.y-16,32,32),e.save(),e.translate(l.x,l.y),e.rotate(l.angle+Math.PI*.5),e.globalAlpha=.92*r,e.fillStyle=o%2===0?"#74f5ff":"#d294ff",e.beginPath(),e.moveTo(0,-12),e.lineTo(8,2),e.lineTo(0,9),e.lineTo(-8,2),e.closePath(),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.moveTo(0,-7),e.lineTo(3,1),e.lineTo(0,4.5),e.lineTo(-3,1),e.closePath(),e.fill(),e.restore()}e.restore()}t.skills.beam.active&&this.renderOrbitalBeam(e,t)}renderOrbitalBeam(e,t){const n=t.skills.beam,i=n.x,a=n.y-28;if(e.save(),e.globalCompositeOperation="lighter",n.phase==="charge"){const E=Be(1-n.timer/.35,0,1),y=115*(1-E*.78);e.strokeStyle="#aef8ff",e.globalAlpha=.4+E*.55,e.lineWidth=2+E*6,e.beginPath(),e.moveTo(i,a),e.lineTo(i,t.visibleTop-20),e.stroke();const S=this.glowCache.getWarningRing("cyan");e.globalAlpha=.85,e.drawImage(S,i-y,a-y,y*2,y*2);const P=this.glowCache.getGlowOrb("white"),C=26+E*74;e.globalAlpha=.95,e.drawImage(P,i-C*.5,a-C*.5,C,C),e.restore();return}const r=1+.06*Math.sin(t.time*54),o=n.phase==="fade"?Be(n.timer/.35,0,1):1,l=Math.max(8,n.width*r),c=l*.5,h=t.visibleTop-40,d=a-h+20,u=c*1.72;e.globalAlpha=o,e.drawImage(this.glowCache.getOrbitalBeamStrip(),i-u,h,u*2,d);const f=3.6+Math.sin(t.time*68)*1.1,p=Math.max(3,c*.22);e.globalAlpha=.46*o,e.fillStyle="#ff3868",e.fillRect(i-c*.88-f,h,p,d),e.fillStyle="#38f6ff",e.fillRect(i+c*.88-p+f,h,p,d);const v=t.time*18;for(let E=-2;E<=2;E++){if(E===0)continue;const y=i+E*c*.26+Math.sin(v+E*2.1)*3.5;e.globalAlpha=.24*o,e.fillStyle=E%2===0?"#9ef8ff":"#d6b0ff",e.fillRect(y-1.1,h,2.2,d)}const m=Math.floor(t.time*44),g=Be(Math.floor(d/42),10,22);this.drawOrganicElectricArc(e,i-c*.62,a,i-c*.56,h,g,c*.34,m*17+11,"#68f4ff",2,.86*o,!0),this.drawOrganicElectricArc(e,i+c*.62,a,i+c*.56,h,g,c*.34,m*19+47,"#c88aff",2,.84*o,!0),this.drawOrganicElectricArc(e,i,a,i,h,g,c*.44,m*23+83,"#ffffff",1.35,.72*o,!1);const M=this.glowCache.getGlowOrb("cyan"),b=this.glowCache.getGlowOrb("gold"),_=this.glowCache.getGlowOrb("white"),w=l*1.75;e.globalAlpha=.8*o,e.drawImage(M,i-w*.5,a-w*.45,w,w*.9),e.drawImage(b,i-w*.32,a-w*.28,w*.64,w*.56),e.drawImage(_,i-w*.22,a-w*.2,w*.44,w*.4);for(let E=0;E<3;E++){const y=-Math.PI*.5+(E-1)*.95+Math.sin(m*1.7+E*4.3)*.35,S=c*(.9+(m+E*7)%5*.14);this.drawOrganicElectricArc(e,i,a,i+Math.cos(y)*S,a+Math.sin(y)*S,4,8,m*29+E*13,"#8cf8ff",1.2,.74*o,!1)}e.restore()}drawOrganicElectricArc(e,t,n,i,a,r,o,l,c,h,d,u){const f=i-t,p=a-n,v=Math.hypot(f,p);if(v<2||r<2||d<=.01)return;const m=Math.min(r,ki.length-1),g=-p/v,M=f/v,b=_=>{const w=Math.sin(_*127.1+l*311.7)*43758.5453;return(w-Math.floor(w))*2-1};ki[0]=t,es[0]=n;for(let _=1;_<m;_++){const w=_/m,E=Math.sin(w*Math.PI),y=b(_*19.3)*o*(.35+.65*E);ki[_]=t+f*w+g*y,es[_]=n+p*w+M*y}ki[m]=i,es[m]=a,e.save(),e.lineCap="round",e.lineJoin="round",e.strokeStyle=c,e.globalAlpha=d*.62,e.lineWidth=h*2.1,e.beginPath(),e.moveTo(ki[0],es[0]);for(let _=1;_<=m;_++)e.lineTo(ki[_],es[_]);if(e.stroke(),e.strokeStyle="#ffffff",e.globalAlpha=d*.96,e.lineWidth=Math.max(.85,h*.72),e.stroke(),u&&m>=5)for(let _=0;_<2;_++){const w=Be(Math.floor((.25+_*.42+b(_*41+7)*.1)*m),1,m-2),E=ki[w],y=es[w],S=b(_*73+3)>=0?1:-1,P=Math.min(44,Math.max(14,o*1.45)),C=f/v,D=p/v,L=E+(C*.35+g*S*.85)*P*.55,F=y+(D*.35+M*S*.85)*P*.55,I=L+(C*.55+g*S*.72)*P*.55+g*b(_*13)*5,T=F+(D*.55+M*S*.72)*P*.55+M*b(_*17)*5;e.strokeStyle=c,e.globalAlpha=d*.58,e.lineWidth=Math.max(.9,h*.9),e.beginPath(),e.moveTo(E,y),e.lineTo(L,F),e.lineTo(I,T),e.stroke(),e.strokeStyle="#ffffff",e.globalAlpha=d*.75,e.lineWidth=Math.max(.65,h*.45),e.stroke()}e.restore()}renderEnemyBullets(e,t,n){const i=t.enemyBullets;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=1;for(const a of i){const r=_t(a.prevX,a.x,n),o=_t(a.prevY,a.y,n),l=this.glowCache.getEnemyBulletOrb(a.radius>=8?"#ff8a24":"#ff2946"),c=Math.max(26,a.radius*4.18);e.drawImage(l,r-c/2,o-c/2,c,c)}e.restore()}renderScreenPostEffects(e,t){const n=Math.max(this.bulletTimeTint*.72,Be(t.screen.vignetteAlpha,0,.85));if(n>.01&&(e.save(),this.bulletTimeTint>=t.screen.vignetteAlpha?(e.globalAlpha=Be(n,0,1),e.drawImage(this.glowCache.getBulletTimeVignette(),0,0,H,be)):(e.strokeStyle=t.screen.vignetteColor||"rgba(56, 232, 255, 0.4)",e.globalAlpha=Be(n*.65,0,.55),e.lineWidth=10,e.strokeRect(5,5,H-10,be-10)),this.bulletTimeTint>.08&&(e.strokeStyle=`rgba(116, 245, 255, ${.42*this.bulletTimeTint})`,e.globalAlpha=1,e.lineWidth=4,e.strokeRect(2,2,H-4,be-4)),e.restore()),this.letterboxAmount>.01){const i=44*this.letterboxAmount;e.save(),e.fillStyle="#040610",e.fillRect(0,0,H,i),e.fillRect(0,be-i,H,i),e.fillStyle=`rgba(56, 232, 255, ${.55*this.letterboxAmount})`,e.fillRect(0,i-1.5,H,1.5),e.fillRect(0,be-i,H,1.5),e.restore()}t.screen.flashAlpha>.008&&(e.save(),e.globalAlpha=Be(t.screen.flashAlpha,0,.85),e.fillStyle=t.screen.flashColor||"#ffffff",e.fillRect(0,0,H,be),e.restore()),t.boss.warningActive?this.renderWarningBanner(e,t):t.screen.bannerTimer>0&&t.screen.bannerText&&this.renderStageBanner(e,t)}renderWarningBanner(e,t){const n=be*.36,i=128,a=.65+.35*Math.sin(t.time*14);e.save();const r=e.createLinearGradient(0,n-i*.5,0,n+i*.5);r.addColorStop(0,"rgba(32, 4, 24, 0)"),r.addColorStop(.18,"rgba(38, 6, 30, 0.84)"),r.addColorStop(.82,"rgba(38, 6, 30, 0.84)"),r.addColorStop(1,"rgba(32, 4, 24, 0)"),e.fillStyle=r,e.fillRect(0,n-i*.5,H,i);const o=8,l=t.time*90%28;e.fillStyle=`rgba(255, 52, 132, ${.85*a})`;for(const c of[n-i*.5+10,n+i*.5-18]){e.save(),e.beginPath(),e.rect(0,c,H,o),e.clip();for(let h=-40+l;h<H+40;h+=28)e.beginPath(),e.moveTo(h,c+o),e.lineTo(h+12,c),e.lineTo(h+22,c),e.lineTo(h+10,c+o),e.closePath(),e.fill();e.restore()}e.textAlign="center",e.textBaseline="middle",e.font='900 42px "Orbitron", "Rajdhani", sans-serif',e.fillStyle=`rgba(255, 76, 152, ${a})`,e.fillText("WARNING",H*.5,n-12),e.font='700 15px "Orbitron", "PingFang SC", sans-serif',e.fillStyle="#ffe5f3",e.fillText(`高能旗舰接近 · ${t.boss.name}`,H*.5,n+26),e.restore()}renderStageBanner(e,t){const n=t.screen.bannerTimer,i=Be(n/.45,0,1),a=t.screen.bannerColor||"#38e8ff",r=be*.3,o=t.screen.bannerSubtext?88:64;e.save(),e.globalAlpha=i;const l=e.createLinearGradient(0,0,H,0);l.addColorStop(0,"rgba(6, 12, 32, 0)"),l.addColorStop(.18,"rgba(8, 16, 40, 0.78)"),l.addColorStop(.82,"rgba(8, 16, 40, 0.78)"),l.addColorStop(1,"rgba(6, 12, 32, 0)"),e.fillStyle=l,e.fillRect(0,r-o*.5,H,o);const c=e.createLinearGradient(40,0,H-40,0);c.addColorStop(0,"rgba(56, 232, 255, 0)"),c.addColorStop(.5,a),c.addColorStop(1,"rgba(56, 232, 255, 0)"),e.fillStyle=c,e.fillRect(40,r-o*.5,H-80,2),e.fillRect(40,r+o*.5-2,H-80,2),e.textAlign="center",e.textBaseline="middle",e.font='800 24px "Orbitron", "PingFang SC", "Microsoft YaHei", sans-serif',e.fillStyle="#ffffff",e.fillText(t.screen.bannerText,H*.5,t.screen.bannerSubtext?r-11:r),t.screen.bannerSubtext&&(e.font='600 13px "Rajdhani", "PingFang SC", "Microsoft YaHei", sans-serif',e.fillStyle=a,e.fillText(t.screen.bannerSubtext,H*.5,r+18)),e.restore()}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kl="187",Wp=0,Qc=1,Vp=2,ur=1,Xp=2,$s=3,Xi=0,ln=1,kt=2,Vi=0,Js=1,It=2,jc=3,eh=4,Yp=5,Ss=100,qp=101,$p=102,Kp=103,Zp=104,Jp=200,Qp=201,jp=202,e0=203,Qd=204,jd=205,t0=206,n0=207,i0=208,s0=209,a0=210,r0=211,o0=212,l0=213,c0=214,el=0,tl=1,nl=2,oa=3,il=4,sl=5,al=6,rl=7,Zl=0,h0=1,d0=2,ui=0,Jl=1,Ql=2,jl=3,Xr=4,ec=5,tc=6,nc=7,eu=300,ws=301,la=302,lo=303,co=304,Ts=1e3,hi=1001,ca=1002,$t=1003,u0=1004,Ea=1005,Wt=1006,ho=1007,Rn=1008,bn=1009,tu=1010,nu=1011,ha=1012,ic=1013,Zn=1014,Bn=1015,pn=1016,sc=1017,ac=1018,Es=1020,iu=35902,su=35899,au=1021,ru=1022,Pn=1023,Ai=1026,Ei=1027,rc=1028,oc=1029,Yi=1030,lc=1031,cc=1033,fr=33776,pr=33777,mr=33778,gr=33779,ol=35840,ll=35841,cl=35842,hl=35843,dl=36196,ul=37492,fl=37496,pl=37488,ml=37489,xr=37490,gl=37491,vl=37808,yl=37809,Ml=37810,Sl=37811,_l=37812,bl=37813,xl=37814,wl=37815,Tl=37816,El=37817,Al=37818,Cl=37819,Rl=37820,Pl=37821,Dl=36492,Ll=36494,Il=36495,kl=36283,Ul=36284,wr=36285,Nl=36286,f0=3200,Tr=0,p0=1,qn="",gt="srgb",Er="srgb-linear",Ar="linear",it="srgb",uo=7680,m0=519,g0=512,v0=513,y0=514,ou=515,M0=516,S0=517,lu=518,cu=519,_0=35044,th="300 es",On=2e3,da=2001;function b0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function x0(){const s=Cr("canvas");return s.style.display="block",s}const nh={};function ih(...s){const e="THREE."+s.shift();console.log(e,...s)}function hu(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ue(...s){s=hu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function et(...s){s=hu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function vr(...s){const e=s.join(" ");e in nh||(nh[e]=!0,Ue(...s))}function w0(s,e,t){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const T0={[el]:el,[nl]:al,[il]:il,[oa]:sl,[tl]:tl,[al]:nl,[rl]:rl,[sl]:oa};class Ki{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}}const Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sh=1234567;const Qs=Math.PI/180,ua=180/Math.PI;function Ps(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[s&255]+Jt[s>>8&255]+Jt[s>>16&255]+Jt[s>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function Ze(s,e,t){return Math.max(e,Math.min(t,s))}function hc(s,e){return(s%e+e)%e}function E0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function A0(s,e,t){return s!==e?(t-s)/(e-s):0}function js(s,e,t){return(1-t)*s+t*e}function C0(s,e,t,n){return js(s,e,1-Math.exp(-t*n))}function R0(s,e=1){return e-Math.abs(hc(s,e*2)-e)}function P0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function D0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function L0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function I0(s,e){return s+Math.random()*(e-s)}function k0(s){return s*(.5-Math.random())}function U0(s){s!==void 0&&(sh=s);let e=sh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function N0(s){return s*Qs}function F0(s){return s*ua}function B0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function O0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function du(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function G0(s,e,t,n,i){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),h=r((e+n)/2),d=a((e-n)/2),u=r((e-n)/2),f=a((n-e)/2),p=r((n-e)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function dc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uu(s,e){if(e.constructor===Float32Array)return s;const t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function fu(s,e){if(e.constructor===Float32Array)return s;const t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Mn={DEG2RAD:Qs,RAD2DEG:ua,generateUUID:Ps,clamp:Ze,euclideanModulo:hc,mapLinear:E0,inverseLerp:A0,lerp:js,damp:C0,pingpong:R0,smoothstep:P0,smootherstep:D0,randInt:L0,randFloat:I0,randFloatSpread:k0,seededRandom:U0,degToRad:N0,radToDeg:F0,isPowerOfTwo:B0,ceilPowerOfTwo:O0,floorPowerOfTwo:du,setQuaternionFromProperEuler:G0,normalize:fu,denormalize:uu};class Ie{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*i+e.x,this.y=a*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ds{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=a[r+0],f=a[r+1],p=a[r+2],v=a[r+3];if(d!==v||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*v;m<0&&(u=-u,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){const M=Math.acos(m),b=Math.sin(M);g=Math.sin(g*M)/b,o=Math.sin(o*M)/b,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+v*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+v*o;const M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=a[r],u=a[r+1],f=a[r+2],p=a[r+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(a/2),u=l(n/2),f=l(i/2),p=l(a/2);switch(r){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(a+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(a-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(r-i)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ah.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*i-o*n),h=2*(o*t-a*i),d=2*(a*n-r*t);return this.x=t+l*c+r*d-o*h,this.y=n+l*h+o*c-a*d,this.z=i+l*d+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fo.copy(this).projectOnVector(e),this.sub(fo)}reflect(e){return this.sub(fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fo=new z,ah=new Ds;class Ge{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c)}set(e,t,n,i,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=i[0],m=i[3],g=i[6],M=i[1],b=i[4],_=i[7],w=i[2],E=i[5],y=i[8];return a[0]=r*v+o*M+l*w,a[3]=r*m+o*b+l*E,a[6]=r*g+o*_+l*y,a[1]=c*v+h*M+d*w,a[4]=c*m+h*b+d*E,a[7]=c*g+h*_+d*y,a[2]=u*v+f*M+p*w,a[5]=u*m+f*b+p*E,a[8]=u*g+f*_+p*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*r-o*c,u=o*l-h*a,f=c*a-r*l,p=t*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*r)*v,e[3]=u*v,e[4]=(h*t-i*l)*v,e[5]=(i*a-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(r*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-i*c,i*l,-i*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(po.makeScale(e,t)),this}rotate(e){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(po.makeRotation(-e)),this}translate(e,t){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const po=new Ge,rh=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z0(){const s={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===it&&(i.r=fi(i.r),i.g=fi(i.g),i.b=fi(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===it&&(i.r=bs(i.r),i.g=bs(i.g),i.b=bs(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?Ar:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Er]:{primaries:e,whitePoint:n,transfer:Ar,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:it,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),s}const Ke=z0();function fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function bs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ts;class H0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=Cr("canvas")),ts.width=e.width,ts.height=e.height;const i=ts.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Cr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=fi(a[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let W0=0;class uc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(mo(i[r].image)):a.push(mo(i[r]))}else a=mo(i);n.url=a}return t||(e.images[this.uuid]=n),n}}function mo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?H0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}let V0=0;const go=new z;class Ut extends Ki{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,n=hi,i=hi,a=Wt,r=Rn,o=Pn,l=bn,c=Ut.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Ps(),this.name="",this.source=new uc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(go).x}get height(){return this.source.getSize(go).y}get depth(){return this.source.getSize(go).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ts:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ts:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=eu;Ut.DEFAULT_ANISOTROPY=1;class xt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,_=(f+1)/2,w=(g+1)/2,E=(h+u)/4,y=(d+v)/4,S=(p+m)/4;return b>_&&b>w?b<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(b),i=E/n,a=y/n):_>w?_<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(_),n=E/i,a=S/i):w<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(w),n=y/a,i=S/a),this.set(n,i,a,t),this}let M=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-v)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class X0 extends Ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];const i=n.count;for(let a=0;a<i;a++)this.textures[a]=new Ut({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new uc(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mn extends X0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class pu extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Y0 extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class lt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,a,r,o,l,c,h,d,u,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c,h,d,u,f,p,v,m)}set(e,t,n,i,a,r,o,l,c,h,d,u,f,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/ns.setFromMatrixColumn(e,0).length(),a=1/ns.setFromMatrixColumn(e,1).length(),r=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){const u=r*h,f=r*d,p=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=p+f*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,p=c*h,v=c*d;t[0]=u+v*o,t[4]=p*o-f,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=f*o-p,t[6]=v+u*o,t[10]=r*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,p=c*h,v=c*d;t[0]=u-v*o,t[4]=-r*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=r*h,t[9]=v-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const u=r*h,f=r*d,p=o*h,v=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,f=r*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=p*d+f,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-v*d}else if(e.order==="XZY"){const u=r*l,f=r*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=r*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(q0,e,$0)}lookAt(e,t,n){const i=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),yi.crossVectors(n,vn),yi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),yi.crossVectors(n,vn)),yi.normalize(),Aa.crossVectors(vn,yi),i[0]=yi.x,i[4]=Aa.x,i[8]=vn.x,i[1]=yi.y,i[5]=Aa.y,i[9]=vn.y,i[2]=yi.z,i[6]=Aa.z,i[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],M=n[3],b=n[7],_=n[11],w=n[15],E=i[0],y=i[4],S=i[8],P=i[12],C=i[1],D=i[5],L=i[9],F=i[13],I=i[2],T=i[6],N=i[10],U=i[14],K=i[3],O=i[7],Y=i[11],Q=i[15];return a[0]=r*E+o*C+l*I+c*K,a[4]=r*y+o*D+l*T+c*O,a[8]=r*S+o*L+l*N+c*Y,a[12]=r*P+o*F+l*U+c*Q,a[1]=h*E+d*C+u*I+f*K,a[5]=h*y+d*D+u*T+f*O,a[9]=h*S+d*L+u*N+f*Y,a[13]=h*P+d*F+u*U+f*Q,a[2]=p*E+v*C+m*I+g*K,a[6]=p*y+v*D+m*T+g*O,a[10]=p*S+v*L+m*N+g*Y,a[14]=p*P+v*F+m*U+g*Q,a[3]=M*E+b*C+_*I+w*K,a[7]=M*y+b*D+_*T+w*O,a[11]=M*S+b*L+_*N+w*Y,a[15]=M*P+b*F+_*U+w*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],M=l*f-c*u,b=o*f-c*d,_=o*u-l*d,w=r*f-c*h,E=r*u-l*h,y=r*d-o*h;return t*(v*M-m*b+g*_)-n*(p*M-m*w+g*E)+i*(p*b-v*w+g*y)-a*(p*_-v*E+m*y)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-n*(a*h-o*l)+i*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],M=t*o-n*r,b=t*l-i*r,_=t*c-a*r,w=n*l-i*o,E=n*c-a*o,y=i*c-a*l,S=h*v-d*p,P=h*m-u*p,C=h*g-f*p,D=d*m-u*v,L=d*g-f*v,F=u*g-f*m,I=M*F-b*L+_*D+w*C-E*P+y*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/I;return e[0]=(o*F-l*L+c*D)*T,e[1]=(i*L-n*F-a*D)*T,e[2]=(v*y-m*E+g*w)*T,e[3]=(u*E-d*y-f*w)*T,e[4]=(l*C-r*F-c*P)*T,e[5]=(t*F-i*C+a*P)*T,e[6]=(m*_-p*y-g*b)*T,e[7]=(h*y-u*_+f*b)*T,e[8]=(r*L-o*C+c*S)*T,e[9]=(n*C-t*L-a*S)*T,e[10]=(p*E-v*_+g*M)*T,e[11]=(d*_-h*E-f*M)*T,e[12]=(o*P-r*D-l*S)*T,e[13]=(t*D-n*P+i*S)*T,e[14]=(v*b-p*w-m*M)*T,e[15]=(h*w-d*b+u*M)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,r){return this.set(1,n,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,d=o+o,u=a*c,f=a*h,p=a*d,v=r*h,m=r*d,g=o*d,M=l*c,b=l*h,_=l*d,w=n.x,E=n.y,y=n.z;return i[0]=(1-(v+g))*w,i[1]=(f+_)*w,i[2]=(p-b)*w,i[3]=0,i[4]=(f-_)*E,i[5]=(1-(u+g))*E,i[6]=(m+M)*E,i[7]=0,i[8]=(p+b)*y,i[9]=(m-M)*y,i[10]=(1-(u+v))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=ns.set(i[0],i[1],i[2]).length();const o=ns.set(i[4],i[5],i[6]).length(),l=ns.set(i[8],i[9],i[10]).length();a<0&&(r=-r),In.copy(this);const c=1/r,h=1/o,d=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,t.setFromRotationMatrix(In),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,i,a,r,o=On,l=!1){const c=this.elements,h=2*a/(t-e),d=2*a/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let p,v;if(l)p=a/(r-a),v=r*a/(r-a);else if(o===On)p=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===da)p=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,a,r,o=On,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i);let p,v;if(l)p=1/(r-a),v=r/(r-a);else if(o===On)p=-2/(r-a),v=-(r+a)/(r-a);else if(o===da)p=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ns=new z,In=new lt,q0=new z(0,0,0),$0=new z(1,1,1),yi=new z,Aa=new z,vn=new z,lh=new lt,ch=new Ds;class pi{constructor(e=0,t=0,n=0,i=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ch.setFromEuler(this),this.setFromQuaternion(ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class fc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let K0=0;const hh=new z,is=new Ds,jn=new lt,Ca=new z,Os=new z,Z0=new z,J0=new Ds,dh=new z(1,0,0),uh=new z(0,1,0),fh=new z(0,0,1),ph={type:"added"},Q0={type:"removed"},ss={type:"childadded",child:null},vo={type:"childremoved",child:null};class Tt extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new z,t=new pi,n=new Ds,i=new z(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ge}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(dh,e)}rotateY(e){return this.rotateOnAxis(uh,e)}rotateZ(e){return this.rotateOnAxis(fh,e)}translateOnAxis(e,t){return hh.copy(e).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dh,e)}translateY(e){return this.translateOnAxis(uh,e)}translateZ(e){return this.translateOnAxis(fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Os,Ca,this.up):jn.lookAt(Ca,Os,this.up),this.quaternion.setFromRotationMatrix(jn),i&&(jn.extractRotation(i.matrixWorld),is.setFromRotationMatrix(jn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ph),ss.child=e,this.dispatchEvent(ss),ss.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Q0),vo.child=e,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ph),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,Z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,J0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*i,a[13]+=n-a[1]*t-a[5]*n-a[9]*i,a[14]+=i-a[2]*t-a[6]*n-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),f=r(e.animations),p=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new z(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class An extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const j0={type:"move"};class yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new An;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Ra={h:0,s:0,l:0};function Mo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ve{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=hc(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Mo(r,a,e+1/3),this.g=Mo(r,a,e),this.b=Mo(r,a,e-1/3)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t=gt){function n(a){a!==void 0&&parseFloat(a)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){const n=mu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return Ke.workingToColorSpace(Qt.copy(this),e),Math.round(Ze(Qt.r*255,0,255))*65536+Math.round(Ze(Qt.g*255,0,255))*256+Math.round(Ze(Qt.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Qt.copy(this),t);const n=Qt.r,i=Qt.g,a=Qt.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case n:l=(i-a)/d+(i<a?6:0);break;case i:l=(a-n)/d+2;break;case a:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=gt){Ke.workingToColorSpace(Qt.copy(this),e);const t=Qt.r,n=Qt.g,i=Qt.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Ra);const n=js(Mi.h,Ra.h,t),i=js(Mi.s,Ra.s,t),a=js(Mi.l,Ra.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new ve;ve.NAMES=mu;class gu extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const kn=new z,ei=new z,So=new z,ti=new z,as=new z,rs=new z,mh=new z,_o=new z,bo=new z,xo=new z,wo=new xt,To=new xt,Eo=new xt;class Fn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),kn.subVectors(e,t),i.cross(kn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){kn.subVectors(i,t),ei.subVectors(n,t),So.subVectors(e,t);const r=kn.dot(kn),o=kn.dot(ei),l=kn.dot(So),c=ei.dot(ei),h=ei.dot(So),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,p=(r*h-o*l)*u;return a.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,i,a,r,o,l){return this.getBarycoord(e,t,n,i,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ti.x),l.addScaledVector(r,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(e,t,n,i,a,r){return wo.setScalar(0),To.setScalar(0),Eo.setScalar(0),wo.fromBufferAttribute(e,t),To.fromBufferAttribute(e,n),Eo.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(wo,a.x),r.addScaledVector(To,a.y),r.addScaledVector(Eo,a.z),r}static isFrontFacing(e,t,n,i){return kn.subVectors(n,t),ei.subVectors(e,t),kn.cross(ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),kn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return Fn.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return Fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,a=this.c;let r,o;as.subVectors(i,n),rs.subVectors(a,n),_o.subVectors(e,n);const l=as.dot(_o),c=rs.dot(_o);if(l<=0&&c<=0)return t.copy(n);bo.subVectors(e,i);const h=as.dot(bo),d=rs.dot(bo);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(n).addScaledVector(as,r);xo.subVectors(e,a);const f=as.dot(xo),p=rs.dot(xo);if(p>=0&&f<=p)return t.copy(a);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(rs,o);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return mh.subVectors(a,i),o=(d-h)/(d-h+(f-p)),t.copy(i).addScaledVector(mh,o);const g=1/(m+v+u);return r=v*g,o=u*g,t.copy(n).addScaledVector(as,r).addScaledVector(rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zi{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Un):Un.fromBufferAttribute(a,r),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}const i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gs),Da.subVectors(this.max,Gs),os.subVectors(e.a,Gs),ls.subVectors(e.b,Gs),cs.subVectors(e.c,Gs),Si.subVectors(ls,os),_i.subVectors(cs,ls),Ui.subVectors(os,cs);let t=[0,-Si.z,Si.y,0,-_i.z,_i.y,0,-Ui.z,Ui.y,Si.z,0,-Si.x,_i.z,0,-_i.x,Ui.z,0,-Ui.x,-Si.y,Si.x,0,-_i.y,_i.x,0,-Ui.y,Ui.x,0];return!Ao(t,os,ls,cs,Da)||(t=[1,0,0,0,1,0,0,0,1],!Ao(t,os,ls,cs,Da))?!1:(La.crossVectors(Si,_i),t=[La.x,La.y,La.z],Ao(t,os,ls,cs,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ni=[new z,new z,new z,new z,new z,new z,new z,new z],Un=new z,Pa=new Zi,os=new z,ls=new z,cs=new z,Si=new z,_i=new z,Ui=new z,Gs=new z,Da=new z,La=new z,Ni=new z;function Ao(s,e,t,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Ni.fromArray(s,a);const o=i.x*Math.abs(Ni.x)+i.y*Math.abs(Ni.y)+i.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ct=new z,Ia=new Ie;let em=0;class fn extends Ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_0,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):fu(e,this.array)}}class vu extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class yu extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Qe extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const tm=new Zi,zs=new z,Co=new z;class Ls{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):tm.setFromPoints(e).getCenter(n);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);const t=zs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(zs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(Co)),this.expandByPoint(zs.copy(e.center).sub(Co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let nm=0;const wn=new lt,Ro=new Tt,hs=new z,yn=new Zi,Hs=new Zi,zt=new z;class Nt extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(b0(e)?yu:vu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ge().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Ro.lookAt(e),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,a=e.length;i<a;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Qe(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const a=t[n];yn.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(yn.min,Hs.min),yn.expandByPoint(zt),zt.addVectors(yn.max,Hs.max),yn.expandByPoint(zt)):(yn.expandByPoint(Hs.min),yn.expandByPoint(Hs.max))}yn.getCenter(n);let i=0;for(let a=0,r=e.count;a<r;a++)zt.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zt.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(e,c),zt.add(hs)),i=Math.max(i,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new z,l[P]=new z;const h=new z,d=new z,u=new z,f=new Ie,p=new Ie,v=new Ie,m=new z,g=new z;function M(P,C,D){c[P]=c[C]=c[D]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,D),f.fromBufferAttribute(a,P),p.fromBufferAttribute(a,C),v.fromBufferAttribute(a,D),d.sub(h),u.sub(h),p.sub(f),v.sub(f);const L=1/(p.x*v.y-v.x*p.y);isFinite(L)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(L),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(L),o[P].add(m),o[C].add(m),o[D].add(m),l[P].add(g),l[C].add(g),l[D].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,C=b.length;P<C;++P){const D=b[P],L=D.start,F=D.count;for(let I=L,T=L+F;I<T;I+=3)M(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const _=new z,w=new z,E=new z,y=new z;function S(P){E.fromBufferAttribute(i,P),y.copy(E);const C=o[P];_.copy(C),_.sub(E.multiplyScalar(E.dot(C))).normalize(),w.crossVectors(y,C);const L=w.dot(l[P])<0?-1:1;r.setXYZW(P,_.x,_.y,_.z,L)}for(let P=0,C=n.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new z,a=new z,r=new z,o=new z,l=new z,c=new z,h=new z,d=new z;if(e)for(let u=0,f=e.count;u<f;u+=3){const p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new fn(u,h,d)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],d=a[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Po=new z,im=new z,sm=new Ge;class ri{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Po.subVectors(n,t).cross(im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(Po),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||sm.getNormalMatrix(e),i=this.coplanarPoint(Po).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let am=0;class Ji extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=Js,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qd,this.blendDst=jd,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=m0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=i(e.textures),r=i(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ii=new z,Do=new z,ka=new z,Ua=new z;class pc{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Do.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),Ua.copy(this.origin).sub(Do);const a=e.distanceTo(t)*.5,r=-this.direction.dot(ka),o=Ua.dot(this.direction),l=-Ua.dot(ka),c=Ua.lengthSq(),h=Math.abs(1-r*r);let d,u,f,p;if(h>0)if(d=r*l-o,u=r*o-l,p=a*h,d>=0)if(u>=-p)if(u<=p){const v=1/h;d*=v,u*=v,f=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Do).addScaledVector(ka,u),f}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);const n=ii.dot(this.direction),i=ii.dot(ii)-n*n,a=e.radius*e.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,i,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-r.x,u=e.y-r.y,f=e.z-r.z,p=t.x-r.x,v=t.y-r.y,m=t.z-r.z,g=n.x-r.x,M=n.y-r.y,b=n.z-r.z,_=Math.abs(l),w=Math.abs(c),E=Math.abs(h);let y,S,P,C,D,L,F,I,T,N,U,K;if(_>=w&&_>=E?(P=l,L=d,T=p,K=g,l>=0?(y=c,S=h,C=u,D=f,F=v,I=m,N=M,U=b):(y=h,S=c,C=f,D=u,F=m,I=v,N=b,U=M)):w>=E?(P=c,L=u,T=v,K=M,c>=0?(y=h,S=l,C=f,D=d,F=m,I=p,N=b,U=g):(y=l,S=h,C=d,D=f,F=p,I=m,N=g,U=b)):(P=h,L=f,T=m,K=b,h>=0?(y=l,S=c,C=d,D=u,F=p,I=v,N=g,U=M):(y=c,S=l,C=u,D=d,F=v,I=p,N=M,U=g)),P===0)return null;const O=y/P,Y=S/P,Q=1/P,pe=C-O*L,xe=D-Y*L,$=F-O*T,ne=I-Y*T,_e=N-O*K,Ae=U-Y*K,de=_e*ne-Ae*$,Fe=pe*Ae-xe*_e,St=$*xe-ne*pe;if(i){if(de<0||Fe<0||St<0)return null}else if((de<0||Fe<0||St<0)&&(de>0||Fe>0||St>0))return null;const ke=de+Fe+St;if(ke===0)return null;const je=Q*(de*L+Fe*T+St*K);return(ke>0?je<0:je>0)?null:this.at(je/ke,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class st extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gh=new lt,Fi=new pc,Na=new Ls,vh=new z,Fa=new z,Ba=new z,Oa=new z,Lo=new z,Ga=new z,yh=new z,za=new z;class Pe extends Tt{constructor(e=new Nt,t=new st){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(a&&o){Ga.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],d=a[l];h!==0&&(Lo.fromBufferAttribute(d,e),r?Ga.addScaledVector(Lo,h):Ga.addScaledVector(Lo.sub(t),h))}t.add(Ga)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(a),Fi.copy(e.ray).recast(e.near),!(Na.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Na,vh)===null||Fi.origin.distanceToSquared(vh)>(e.far-e.near)**2))&&(gh.copy(a).invert(),Fi.copy(e.ray).applyMatrix4(gh),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=r[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,w=b;_<w;_+=3){const E=o.getX(_),y=o.getX(_+1),S=o.getX(_+2);i=Ha(this,g,e,n,c,h,d,E,y,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const M=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);i=Ha(this,r,e,n,c,h,d,M,b,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=r[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,w=b;_<w;_+=3){const E=_,y=_+1,S=_+2;i=Ha(this,g,e,n,c,h,d,E,y,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const M=m,b=m+1,_=m+2;i=Ha(this,r,e,n,c,h,d,M,b,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function rm(s,e,t,n,i,a,r,o){let l;if(e.side===ln?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,e.side===Xi,o),l===null)return null;za.copy(o),za.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(za);return c<t.near||c>t.far?null:{distance:c,point:za.clone(),object:s}}function Ha(s,e,t,n,i,a,r,o,l,c){s.getVertexPosition(o,Fa),s.getVertexPosition(l,Ba),s.getVertexPosition(c,Oa);const h=rm(s,e,t,n,Fa,Ba,Oa,yh);if(h){const d=new z;Fn.getBarycoord(yh,Fa,Ba,Oa,d),i&&(h.uv=Fn.getInterpolatedAttribute(i,o,l,c,d,new Ie)),a&&(h.uv1=Fn.getInterpolatedAttribute(a,o,l,c,d,new Ie)),r&&(h.normal=Fn.getInterpolatedAttribute(r,o,l,c,d,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new z,materialIndex:0};Fn.getNormal(Fa,Ba,Oa,u.normal),h.face=u,h.barycoord=d}return h}class Rr extends Ut{constructor(e=null,t=1,n=1,i,a,r,o,l,c=$t,h=$t,d,u){super(null,r,o,l,c,h,i,a,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mh extends fn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ds=new lt,Sh=new lt,Wa=[],_h=new Zi,om=new lt,Ws=new Pe,Vs=new Ls;class ea extends Pe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,om)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),_h.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(_h)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Vs.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),e.ray.intersectsSphere(Vs)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,ds),Sh.multiplyMatrices(n,ds),Ws.matrixWorld=Sh,Ws.raycast(e,Wa);for(let r=0,o=Wa.length;r<o;r++){const l=Wa[r];l.instanceId=a,l.object=this,t.push(l)}Wa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Mh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(i*this.count),i,this.count,rc,Bn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Bi=new Ls,lm=new Ie(.5,.5),Va=new z;class fa{constructor(e=new ri,t=new ri,n=new ri,i=new ri,a=new ri,r=new ri){this.planes=[e,t,n,i,a,r]}set(e,t,n,i,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){const i=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],u=a[6],f=a[7],p=a[8],v=a[9],m=a[10],g=a[11],M=a[12],b=a[13],_=a[14],w=a[15];if(i[0].setComponents(c-r,f-h,g-p,w-M).normalize(),i[1].setComponents(c+r,f+h,g+p,w+M).normalize(),i[2].setComponents(c+o,f+d,g+v,w+b).normalize(),i[3].setComponents(c-o,f-d,g-v,w-b).normalize(),n)i[4].setComponents(l,u,m,_).normalize(),i[5].setComponents(c-l,f-u,g-m,w-_).normalize();else if(i[4].setComponents(c-l,f-u,g-m,w-_).normalize(),t===On)i[5].setComponents(c+l,f+u,g+m,w+_).normalize();else if(t===da)i[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){Bi.center.set(0,0,0);const t=lm.distanceTo(e.center);return Bi.radius=.7071067811865476+t,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Va.x=i.normal.x>0?e.max.x:e.min.x,Va.y=i.normal.y>0?e.max.y:e.min.y,Va.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const bh=new lt;class mc{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const a=t[i];bh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[i]===void 0&&(n[i]=new fa),n[i].setFromProjectionMatrix(bh,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new fa),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new mc().copy(this)}}class Mu extends Ji{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Pr=new z,Dr=new z,xh=new lt,Xs=new pc,Xa=new Ls,Io=new z,wh=new z;class cm extends Tt{constructor(e=new Nt,t=new Mu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)Pr.fromBufferAttribute(t,i-1),Dr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Pr.distanceTo(Dr);e.setAttribute("lineDistance",new Qe(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(i),Xa.radius+=a,e.ray.intersectsSphere(Xa)===!1)return;xh.copy(i).invert(),Xs.copy(e.ray).applyMatrix4(xh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=f,m=p-1;v<m;v+=c){const g=h.getX(v),M=h.getX(v+1),b=Ya(this,e,Xs,l,g,M,v);b&&t.push(b)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(f),g=Ya(this,e,Xs,l,v,m,p-1);g&&t.push(g)}}else{const f=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let v=f,m=p-1;v<m;v+=c){const g=Ya(this,e,Xs,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=Ya(this,e,Xs,l,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ya(s,e,t,n,i,a,r){const o=s.geometry.attributes.position;if(Pr.fromBufferAttribute(o,i),Dr.fromBufferAttribute(o,a),t.distanceSqToSegment(Pr,Dr,Io,wh)>n)return;Io.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Io);if(!(c<e.near||c>e.far))return{distance:c,point:wh.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const Th=new z,Eh=new z;class hm extends cm{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)Th.fromBufferAttribute(t,i),Eh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Th.distanceTo(Eh);e.setAttribute("lineDistance",new Qe(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Su extends Ut{constructor(e=[],t=ws,n,i,a,r,o,l,c,h){super(e,t,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ri extends Ut{constructor(e,t,n,i,a,r,o,l,c){super(e,t,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class As extends Ut{constructor(e,t,n=Zn,i,a,r,o=$t,l=$t,c,h=Ai,d=1){if(h!==Ai&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class _u extends As{constructor(e,t=Zn,n=ws,i,a,r=$t,o=$t,l,c=Ai){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,a,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class bu extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Dn extends Nt{constructor(e=1,t=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,n,t,e,r,a,0),p("z","y","x",1,-1,n,t,-e,r,a,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,a,4),p("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(d,2));function p(v,m,g,M,b,_,w,E,y,S,P){const C=_/y,D=w/S,L=_/2,F=w/2,I=E/2,T=y+1,N=S+1;let U=0,K=0;const O=new z;for(let Y=0;Y<N;Y++){const Q=Y*D-F;for(let pe=0;pe<T;pe++){const xe=pe*C-L;O[v]=xe*M,O[m]=Q*b,O[g]=I,c.push(O.x,O.y,O.z),O[v]=0,O[m]=0,O[g]=E>0?1:-1,h.push(O.x,O.y,O.z),d.push(pe/y),d.push(1-Y/S),U+=1}}for(let Y=0;Y<S;Y++)for(let Q=0;Q<y;Q++){const pe=u+Q+T*Y,xe=u+Q+T*(Y+1),$=u+(Q+1)+T*(Y+1),ne=u+(Q+1)+T*Y;l.push(pe,xe,ne),l.push(xe,$,ne),K+=6}o.addGroup(f,K,P),f+=K,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ta extends Nt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new z,h=new Ie;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Sn extends Nt{constructor(e=1,t=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],d=[],u=[],f=[];let p=0;const v=[],m=n/2;let g=0;M(),r===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(f,2));function M(){const _=new z,w=new z;let E=0;const y=(t-e)/n;for(let S=0;S<=a;S++){const P=[],C=S/a,D=C*(t-e)+e;for(let L=0;L<=i;L++){const F=L/i,I=F*l+o,T=Math.sin(I),N=Math.cos(I);w.x=D*T,w.y=-C*n+m,w.z=D*N,d.push(w.x,w.y,w.z),_.set(T,y,N).normalize(),u.push(_.x,_.y,_.z),f.push(F,1-C),P.push(p++)}v.push(P)}for(let S=0;S<i;S++)for(let P=0;P<a;P++){const C=v[P][S],D=v[P+1][S],L=v[P+1][S+1],F=v[P][S+1];(e>0||P!==0)&&(h.push(C,D,F),E+=3),(t>0||P!==a-1)&&(h.push(D,L,F),E+=3)}c.addGroup(g,E,0),g+=E}function b(_){const w=p,E=new Ie,y=new z;let S=0;const P=_===!0?e:t,C=_===!0?1:-1;for(let L=1;L<=i;L++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),p++;const D=p;for(let L=0;L<=i;L++){const I=L/i*l+o,T=Math.cos(I),N=Math.sin(I);y.x=P*N,y.y=m*C,y.z=P*T,d.push(y.x,y.y,y.z),u.push(0,C,0),E.x=T*.5+.5,E.y=N*.5*C+.5,f.push(E.x,E.y),p++}for(let L=0;L<i;L++){const F=w+L,I=D+L;_===!0?h.push(I,I+1,F):h.push(I+1,I,F),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Lr extends Sn{constructor(e=1,t=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Lr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sa extends Nt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const a=[],r=[];o(i),c(n),h(),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(a.slice(),3)),this.setAttribute("uv",new Qe(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const b=new z,_=new z,w=new z;for(let E=0;E<t.length;E+=3)f(t[E+0],b),f(t[E+1],_),f(t[E+2],w),l(b,_,w,M)}function l(M,b,_,w){const E=w+1,y=[];for(let S=0;S<=E;S++){y[S]=[];const P=M.clone().lerp(_,S/E),C=b.clone().lerp(_,S/E),D=E-S;for(let L=0;L<=D;L++)L===0&&S===E?y[S][L]=P:y[S][L]=P.clone().lerp(C,L/D)}for(let S=0;S<E;S++)for(let P=0;P<2*(E-S)-1;P++){const C=Math.floor(P/2);P%2===0?(u(y[S][C+1]),u(y[S+1][C]),u(y[S][C])):(u(y[S][C+1]),u(y[S+1][C+1]),u(y[S+1][C]))}}function c(M){const b=new z;for(let _=0;_<a.length;_+=3)b.x=a[_+0],b.y=a[_+1],b.z=a[_+2],b.normalize().multiplyScalar(M),a[_+0]=b.x,a[_+1]=b.y,a[_+2]=b.z}function h(){const M=new z;for(let b=0;b<a.length;b+=3){M.x=a[b+0],M.y=a[b+1],M.z=a[b+2];const _=m(M)/2/Math.PI+.5,w=g(M)/Math.PI+.5;r.push(_,1-w)}p(),d()}function d(){for(let M=0;M<r.length;M+=6){const b=r[M+0],_=r[M+2],w=r[M+4],E=Math.max(b,_,w),y=Math.min(b,_,w);E>.9&&y<.1&&(b<.2&&(r[M+0]+=1),_<.2&&(r[M+2]+=1),w<.2&&(r[M+4]+=1))}}function u(M){a.push(M.x,M.y,M.z)}function f(M,b){const _=M*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function p(){const M=new z,b=new z,_=new z,w=new z,E=new Ie,y=new Ie,S=new Ie;for(let P=0,C=0;P<a.length;P+=9,C+=6){M.set(a[P+0],a[P+1],a[P+2]),b.set(a[P+3],a[P+4],a[P+5]),_.set(a[P+6],a[P+7],a[P+8]),E.set(r[C+0],r[C+1]),y.set(r[C+2],r[C+3]),S.set(r[C+4],r[C+5]),w.copy(M).add(b).add(_).divideScalar(3);const D=m(w);v(E,C+0,M,D),v(y,C+2,b,D),v(S,C+4,_,D)}}function v(M,b,_,w){w<0&&M.x===1&&(r[b]=M.x-1),_.x===0&&_.z===0&&(r[b]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sa(e.vertices,e.indices,e.radius,e.detail)}}class gc extends Sa{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gc(e.radius,e.detail)}}class Ir extends Sa{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ir(e.radius,e.detail)}}class en extends Nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const M=g*u-r;for(let b=0;b<c;b++){const _=b*d-a;p.push(_,-M,0),v.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){const b=M+c*g,_=M+c*(g+1),w=M+1+c*(g+1),E=M+1+c*g;f.push(b,_,E),f.push(_,w,E)}this.setIndex(f),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.width,e.height,e.widthSegments,e.heightSegments)}}class vc extends Nt{constructor(e=.5,t=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=e;const u=(t-e)/i,f=new z,p=new Ie;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const g=a+m/n*r;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let v=0;v<i;v++){const m=v*(n+1);for(let g=0;g<n;g++){const M=g+m,b=M,_=M+n+1,w=M+n+2,E=M+1;o.push(b,_,E),o.push(_,w,E)}}this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class kr extends Nt{constructor(e=1,t=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new z,u=new z,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const M=[],b=g/n,_=r+b*o,w=e*Math.cos(_),E=Math.sqrt(e*e-w*w);let y=0;g===0&&r===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){const P=S/t,C=i+P*a;d.x=-E*Math.cos(C),d.y=w,d.z=E*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(P+y,1-b),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){const b=h[g][M+1],_=h[g][M],w=h[g+1][M],E=h[g+1][M+1];(g!==0||r>0)&&f.push(b,_,E),(g!==n-1||l<Math.PI)&&f.push(_,w,E)}this.setIndex(f),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class yc extends Sa{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yc(e.radius,e.detail)}}class xs extends Nt{constructor(e=1,t=.4,n=12,i=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],d=[],u=new z,f=new z,p=new z;for(let v=0;v<=n;v++){const m=r+v/n*o;for(let g=0;g<=i;g++){const M=g/i*a;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){const g=(i+1)*v+m-1,M=(i+1)*(v-1)+m-1,b=(i+1)*(v-1)+m,_=(i+1)*v+m;l.push(g,M,_),l.push(M,b,_)}this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Cs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(Ah(i))i.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Ah(i[0])){const a=[];for(let r=0,o=i.length;r<o;r++)a[r]=i[r].clone();e[t][n]=a}else e[t][n]=i.slice();else e[t][n]=i}}return e}function rn(s){const e={};for(let t=0;t<s.length;t++){const n=Cs(s[t]);for(const i in n)e[i]=n[i]}return e}function Ah(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function dm(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function xu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const pa={clone:Cs,merge:rn};var um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vt extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(i.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class wu extends Vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class oi extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tr,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pm extends Ji{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tr,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Zl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mm extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gm extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mc extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class vm extends Mc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ko=new lt,Ch=new z,Rh=new z;class Tu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fa,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ch),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ko,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=i?i.z/a.x:1,o=i?i.w/a.y:1,l=i?i.x/a.x:0,c=i?i.y/a.y:0;e.coordinateSystem===da||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ko)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const qa=new z,$a=new Ds,zn=new z;class Eu extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qa,$a,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,$a,zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(qa,$a,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,$a,zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const bi=new z,Ph=new Ie,Dh=new Ie;class En extends Eu{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Ph,Dh),t.subVectors(Dh,Ph)}setViewOffset(e,t,n,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ym extends Tu{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}}class Mm extends Mc{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ym}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Sc extends Eu{constructor(e=-1,t=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Sm extends Tu{constructor(){super(new Sc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lh extends Mc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Sm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const us=-90,fs=1;class Fl extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new En(us,fs,e,t);i.layers=this.layers,this.add(i);const a=new En(us,fs,e,t);a.layers=this.layers,this.add(a);const r=new En(us,fs,e,t);r.layers=this.layers,this.add(r);const o=new En(us,fs,e,t);o.layers=this.layers,this.add(o);const l=new En(us,fs,e,t);l.layers=this.layers,this.add(l);const c=new En(us,fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class _m extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class bm{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=xm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function xm(){this._document.hidden===!1&&this.reset()}const Ih=new lt;class wm{constructor(e,t,n=0,i=1/0){this.ray=new pc(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new fc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ih.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ih),this}intersectObject(e,t=!0,n=[]){return Bl(e,this,n,t),n.sort(kh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,a=e.length;i<a;i++)Bl(e[i],this,n,t);return n.sort(kh),n}}function kh(s,e){return s.distance-e.distance}function Bl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)Bl(a[r],e,t,!0)}}function Uh(s,e,t,n){const i=Tm(n);switch(t){case au:return s*e;case rc:return s*e/i.components*i.byteLength;case oc:return s*e/i.components*i.byteLength;case Yi:return s*e*2/i.components*i.byteLength;case lc:return s*e*2/i.components*i.byteLength;case ru:return s*e*3/i.components*i.byteLength;case Pn:return s*e*4/i.components*i.byteLength;case cc:return s*e*4/i.components*i.byteLength;case fr:case pr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ll:case hl:return Math.max(s,16)*Math.max(e,8)/4;case ol:case cl:return Math.max(s,8)*Math.max(e,8)/2;case dl:case ul:case pl:case ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fl:case xr:case gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Al:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Dl:case Ll:case Il:return Math.ceil(s/4)*Math.ceil(e/4)*16;case kl:case Ul:return Math.ceil(s/4)*Math.ceil(e/4)*8;case wr:case Nl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tm(s){switch(s){case bn:case tu:return{byteLength:1,components:1};case ha:case nu:case pn:return{byteLength:2,components:1};case sc:case ac:return{byteLength:2,components:4};case Zn:case ic:case Bn:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kl}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Au(){let s=null,e=!1,t=null,n=null;function i(a,r){n=s.requestAnimationFrame(i),t(a,r)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function Em(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const v=d[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}var Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,Rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Um=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fg=`#ifdef USE_GRADIENTMAP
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
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,yg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,wg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tg=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ng=`#if defined( USE_POINTS_UV )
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
#endif`,Fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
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
#endif`,Zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,n1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,c1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,h1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,d1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,u1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f1=`#ifdef USE_SKINNING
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
#endif`,p1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m1=`#ifdef USE_SKINNING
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
#endif`,g1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,S1=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_1=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,T1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const E1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A1=`uniform sampler2D t2D;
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,I1=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,k1=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,U1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,O1=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G1=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,z1=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,H1=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,W1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,V1=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,X1=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Y1=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,q1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$1=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,K1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Z1=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,J1=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Q1=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,j1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,ev=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,tv=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,nv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,iv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,av=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,We={alphahash_fragment:Am,alphahash_pars_fragment:Cm,alphamap_fragment:Rm,alphamap_pars_fragment:Pm,alphatest_fragment:Dm,alphatest_pars_fragment:Lm,aomap_fragment:Im,aomap_pars_fragment:km,batching_pars_vertex:Um,batching_vertex:Nm,begin_vertex:Fm,beginnormal_vertex:Bm,bsdfs:Om,iridescence_fragment:Gm,bumpmap_pars_fragment:zm,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Wm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Xm,color_fragment:Ym,color_pars_fragment:qm,color_pars_vertex:$m,color_vertex:Km,common:Zm,defaultnormal_vertex:Jm,displacementmap_pars_vertex:Qm,displacementmap_vertex:jm,emissivemap_fragment:eg,emissivemap_pars_fragment:tg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:sg,envmap_common_pars_fragment:ag,envmap_pars_fragment:rg,envmap_pars_vertex:og,envmap_physical_pars_fragment:yg,envmap_vertex:lg,fog_vertex:cg,fog_pars_vertex:hg,fog_fragment:dg,fog_pars_fragment:ug,gradientmap_pars_fragment:fg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:vg,lights_toon_fragment:Mg,lights_toon_pars_fragment:Sg,lights_phong_fragment:_g,lights_phong_pars_fragment:bg,lights_physical_fragment:xg,lights_physical_pars_fragment:wg,lights_fragment_begin:Tg,lights_fragment_maps:Eg,lights_fragment_end:Ag,lightprobes_pars_fragment:Cg,logdepthbuf_fragment:Rg,logdepthbuf_pars_fragment:Pg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Lg,map_fragment:Ig,map_pars_fragment:kg,map_particle_fragment:Ug,map_particle_pars_fragment:Ng,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:Bg,morphinstance_vertex:Og,morphcolor_vertex:Gg,morphnormal_vertex:zg,morphtarget_pars_vertex:Hg,morphtarget_vertex:Wg,normal_fragment_begin:Vg,normal_fragment_maps:Xg,normal_pars_fragment:Yg,normal_pars_vertex:qg,normal_vertex:$g,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:Zg,clearcoat_normal_fragment_maps:Jg,clearcoat_pars_fragment:Qg,iridescence_pars_fragment:jg,opaque_fragment:e1,packing:t1,premultiplied_alpha_fragment:n1,project_vertex:i1,dithering_fragment:s1,dithering_pars_fragment:a1,roughnessmap_fragment:r1,roughnessmap_pars_fragment:o1,shadowmap_pars_fragment:l1,shadowmap_pars_vertex:c1,shadowmap_vertex:h1,shadowmask_pars_fragment:d1,skinbase_vertex:u1,skinning_pars_vertex:f1,skinning_vertex:p1,skinnormal_vertex:m1,specularmap_fragment:g1,specularmap_pars_fragment:v1,tonemapping_fragment:y1,tonemapping_pars_fragment:M1,transmission_fragment:S1,transmission_pars_fragment:_1,uv_pars_fragment:b1,uv_pars_vertex:x1,uv_vertex:w1,worldpos_vertex:T1,background_vert:E1,background_frag:A1,backgroundCube_vert:C1,backgroundCube_frag:R1,cube_vert:P1,cube_frag:D1,depth_vert:L1,depth_frag:I1,distance_vert:k1,distance_frag:U1,equirect_vert:N1,equirect_frag:F1,linedashed_vert:B1,linedashed_frag:O1,meshbasic_vert:G1,meshbasic_frag:z1,meshlambert_vert:H1,meshlambert_frag:W1,meshmatcap_vert:V1,meshmatcap_frag:X1,meshnormal_vert:Y1,meshnormal_frag:q1,meshphong_vert:$1,meshphong_frag:K1,meshphysical_vert:Z1,meshphysical_frag:J1,meshtoon_vert:Q1,meshtoon_frag:j1,points_vert:ev,points_frag:tv,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:av},Me={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Xn={basic:{uniforms:rn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:rn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:rn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:rn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:rn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new ve(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:rn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:rn([Me.points,Me.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:rn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:rn([Me.common,Me.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:rn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:rn([Me.sprite,Me.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:rn([Me.common,Me.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:rn([Me.lights,Me.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Xn.physical={uniforms:rn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Ka={r:0,b:0,g:0},rv=new lt,Cu=new Ge;Cu.set(-1,0,0,0,1,0,0,0,1);function ov(s,e,t,n,i,a){const r=new ve(0);let o=i===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){const _=M.backgroundBlurriness>0;b=e.get(b,_)}return b}function p(M){let b=!1;const _=f(M);_===null?m(r,o):_&&_.isColor&&(m(_,1),b=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(M,b){const _=f(b);_&&_.isCubeTexture?(c===void 0&&(c=new Pe(new Dn(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:Cs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cu),c.material.toneMapped=Ke.getTransfer(_.colorSpace)!==it,(h!==_||d!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Pe(new en(2,2),new Vt({name:"BackgroundMaterial",uniforms:Cs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(_.colorSpace)!==it,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,b){M.getRGB(Ka,xu(s)),t.buffers.color.setClear(Ka.r,Ka.g,Ka.b,b,a)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(M,b=1){r.set(M),o=b,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(r,o)},render:p,addToRenderList:v,dispose:g}}function lv(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let a=i,r=!1;function o(D,L,F,I,T){let N=!1;const U=d(D,I,F,L);a!==U&&(a=U,c(a.object)),N=f(D,I,F,T),N&&p(D,I,F,T),T!==null&&e.update(T,s.ELEMENT_ARRAY_BUFFER),(N||r)&&(r=!1,_(D,L,F,I),T!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function d(D,L,F,I){const T=I.wireframe===!0;let N=n[L.id];N===void 0&&(N={},n[L.id]=N);const U=D.isInstancedMesh===!0?D.id:0;let K=N[U];K===void 0&&(K={},N[U]=K);let O=K[F.id];O===void 0&&(O={},K[F.id]=O);let Y=O[T];return Y===void 0&&(Y=u(l()),O[T]=Y),Y}function u(D){const L=[],F=[],I=[];for(let T=0;T<t;T++)L[T]=0,F[T]=0,I[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,L,F,I){const T=a.attributes,N=L.attributes;let U=0;const K=F.getAttributes();for(const O in K)if(K[O].location>=0){const Q=T[O];let pe=N[O];if(pe===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(pe=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(pe=D.instanceColor)),Q===void 0||Q.attribute!==pe||pe&&Q.data!==pe.data)return!0;U++}return a.attributesNum!==U||a.index!==I}function p(D,L,F,I){const T={},N=L.attributes;let U=0;const K=F.getAttributes();for(const O in K)if(K[O].location>=0){let Q=N[O];Q===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor));const pe={};pe.attribute=Q,Q&&Q.data&&(pe.data=Q.data),T[O]=pe,U++}a.attributes=T,a.attributesNum=U,a.index=I}function v(){const D=a.newAttributes;for(let L=0,F=D.length;L<F;L++)D[L]=0}function m(D){g(D,0)}function g(D,L){const F=a.newAttributes,I=a.enabledAttributes,T=a.attributeDivisors;F[D]=1,I[D]===0&&(s.enableVertexAttribArray(D),I[D]=1),T[D]!==L&&(s.vertexAttribDivisor(D,L),T[D]=L)}function M(){const D=a.newAttributes,L=a.enabledAttributes;for(let F=0,I=L.length;F<I;F++)L[F]!==D[F]&&(s.disableVertexAttribArray(F),L[F]=0)}function b(D,L,F,I,T,N,U){U===!0?s.vertexAttribIPointer(D,L,F,T,N):s.vertexAttribPointer(D,L,F,I,T,N)}function _(D,L,F,I){v();const T=I.attributes,N=F.getAttributes(),U=L.defaultAttributeValues;for(const K in N){const O=N[K];if(O.location>=0){let Y=T[K];if(Y===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),Y!==void 0){const Q=Y.normalized,pe=Y.itemSize,xe=e.get(Y);if(xe===void 0)continue;const $=xe.buffer,ne=xe.type,_e=xe.bytesPerElement,Ae=ne===s.INT||ne===s.UNSIGNED_INT||Y.gpuType===ic;if(Y.isInterleavedBufferAttribute){const de=Y.data,Fe=de.isInterleavedBuffer===!0?de.stride:de.itemSize,St=Y.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let ke=0;ke<O.locationSize;ke++)g(O.location+ke,de.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ke=0;ke<O.locationSize;ke++)m(O.location+ke);s.bindBuffer(s.ARRAY_BUFFER,$);for(let ke=0;ke<O.locationSize;ke++)b(O.location+ke,pe/O.locationSize,ne,Q,Fe*_e,(St+pe/O.locationSize*ke)*_e,Ae)}else{if(Y.isInstancedBufferAttribute){for(let de=0;de<O.locationSize;de++)g(O.location+de,Y.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let de=0;de<O.locationSize;de++)m(O.location+de);s.bindBuffer(s.ARRAY_BUFFER,$);for(let de=0;de<O.locationSize;de++)b(O.location+de,pe/O.locationSize,ne,Q,pe*_e,pe/O.locationSize*de*_e,Ae)}}else if(U!==void 0){const Q=U[K];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(O.location,Q);break;case 3:s.vertexAttrib3fv(O.location,Q);break;case 4:s.vertexAttrib4fv(O.location,Q);break;default:s.vertexAttrib1fv(O.location,Q)}}}}M()}function w(){P();for(const D in n){const L=n[D];for(const F in L){const I=L[F];for(const T in I){const N=I[T];for(const U in N)h(N[U].object),delete N[U];delete I[T]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;const L=n[D.id];for(const F in L){const I=L[F];for(const T in I){const N=I[T];for(const U in N)h(N[U].object),delete N[U];delete I[T]}}delete n[D.id]}function y(D){for(const L in n){const F=n[L];for(const I in F){const T=F[I];if(T[D.id]===void 0)continue;const N=T[D.id];for(const U in N)h(N[U].object),delete N[U];delete T[D.id]}}}function S(D){for(const L in n){const F=n[L],I=D.isInstancedMesh===!0?D.id:0,T=F[I];if(T!==void 0){for(const N in T){const U=T[N];for(const K in U)h(U[K].object),delete U[K];delete T[N]}delete F[I],Object.keys(F).length===0&&delete n[L]}}}function P(){C(),r=!0,a!==i&&(a=i,c(a.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function cv(s,e,t){let n;function i(l){n=l}function a(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function hv(s,e,t,n){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(y){return!(y!==Pn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){const S=y===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==bn&&y!==Bn&&!S&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,maxSamples:w,samples:E}}function dv(s){const e=this;let t=null,n=0,i=!1,a=!1;const r=new ri,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||a&&!m)a?h(null):c();else{const M=a?0:n,b=M*4;let _=g.clippingState||null;l.value=_,_=h(p,u,b,f);for(let w=0;w!==b;++w)_[w]=t[w];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=f+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,_=f;b!==v;++b,_+=4)r.copy(d[b]).applyMatrix4(M,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class _c extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Su(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Dn(5,5,5),a=new Vt({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Vi});a.uniforms.tEquirect.value=t;const r=new Pe(i,a),o=t.minFilter;return t.minFilter===Rn&&(t.minFilter=Wt),new Fl(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(a)}}const Nh=256,uv=3,fv=20,Ru=256,Pu=16,pv=3,mv=new z,gv=new ve;class ma{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fl(1,10,null),this._boxMesh=new Pe(new Dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,a={}){const{size:r=256,position:o=mv}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(gv));const m=new Fl(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nh,du(e))}_fromTexture(e,t){e.mapping===ws||e.mapping===la?this._setSize(e.image.length===0?Nh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Fh(e,!1,!1),n=Math.log2(e)-uv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,a=this._cubeCamera;i.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ws||e.mapping===la?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vv(),this._integrationMaterial=yv());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Pu);for(let r=0;r<=n;r++){const o=ma.lodToRoughness(r,n);if(r>n-pv)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Ru*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Mv());const n=this._blurMaterial,i=n.uniforms,a=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=a.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(a,0,n)}}function Fh(s,e,t){return new _c(s,{minFilter:Rn,generateMipmaps:e,type:pn,colorSpace:Er,depthBuffer:t})}function _a(s,e,t){return new Vt({name:s,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:ln,blending:Vi,depthTest:!1,depthWrite:!1})}function vv(){return _a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ru}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yv(){return _a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Mv(){return _a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Bh(){return _a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Oh(){return _a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sv(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===lo||f===co)if(e.has(u)){const p=e.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new _c(p.height);return v.fromEquirectangularTexture(s,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===lo||f===co,v=f===ws||f===la;if(p||v){let m=t.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new ma(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const M=u.image;return p&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new ma(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===lo?u.mapping=ws:f===co&&(u.mapping=la),u}function l(u){let f=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function _v(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&vr("WebGLRenderer: "+n+" extension not supported."),i}}}function bv(s,e,t,n){const i={},a=new WeakMap,r=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],r.unregister(p);const v=a.get(p);v&&(e.remove(v),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)e.update(v[m],s.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const M=v!==null?v.array.length:m.array.length/3-1,b=m.count>=65535?yu:vu,_=new b(Math.ceil(M/3)*6,1),w=_.array;if(v!==null){const y=v.array;g=v.version;for(let S=0,P=0;S<M;S+=3){const C=y[S+0],D=y[S+1],L=y[S+2];w[P++]=C,w[P++]=D,w[P++]=D,w[P++]=L,w[P++]=L,w[P++]=C}}else{g=m.version;for(let y=0,S=0;y<M;y+=3){const P=y+0,C=y+1,D=y+2;w[S++]=P,w[S++]=C,w[S++]=C,w[S++]=D,w[S++]=D,w[S++]=P}}_.version=g;const E=a.get(p);E&&e.remove(E),a.set(p,_)}function u(p){const v=a.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return a.get(p)}function f(){for(const p in i){const v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function xv(s,e,t){let n;function i(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){s.drawElements(n,u,a,d*r),t.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,a,d*r,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wv(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(a/3);break;case s.LINES:t.lines+=o*(a/2);break;case s.LINE_STRIP:t.lines+=o*(a-1);break;case s.LINE_LOOP:t.lines+=o*a;break;case s.POINTS:t.points+=o*a;break;default:et("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Tv(s,e,t){const n=new WeakMap,i=new xt;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let C=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",C)};var f=C;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let _=0;p===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let w=o.attributes.position.count*_,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const y=new Float32Array(w*E*4*d),S=new pu(y,w,E,d);S.type=Bn,S.needsUpdate=!0;const P=_*4;for(let D=0;D<d;D++){const L=g[D],F=M[D],I=b[D],T=w*E*4*D;for(let N=0;N<L.count;N++){const U=N*P;p===!0&&(i.fromBufferAttribute(L,N),y[T+U+0]=i.x,y[T+U+1]=i.y,y[T+U+2]=i.z,y[T+U+3]=0),v===!0&&(i.fromBufferAttribute(F,N),y[T+U+4]=i.x,y[T+U+5]=i.y,y[T+U+6]=i.z,y[T+U+7]=0),m===!0&&(i.fromBufferAttribute(I,N),y[T+U+8]=i.x,y[T+U+9]=i.y,y[T+U+10]=i.z,y[T+U+11]=I.itemSize===4?i.w:1)}}u={count:d,texture:S,size:new Ie(w,E)},n.set(o,u),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function Ev(s,e,t,n,i){let a=new WeakMap;function r(c){const h=i.render.frame,d=c.geometry,u=e.get(c,d);if(a.get(u)!==h&&(e.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return u}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}const Av={[Jl]:"LINEAR_TONE_MAPPING",[Ql]:"REINHARD_TONE_MAPPING",[jl]:"CINEON_TONE_MAPPING",[Xr]:"ACES_FILMIC_TONE_MAPPING",[tc]:"AGX_TONE_MAPPING",[nc]:"NEUTRAL_TONE_MAPPING",[ec]:"CUSTOM_TONE_MAPPING"};function Cv(s,e,t,n,i,a){const r=new mn(e,t,{type:s,depthBuffer:i,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Nt;h.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qe([0,2,0,0,2,0],2));const d=new wu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Pe(h,d),f=new Sc(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,M=null,b=[],_=!1;this.setSize=function(w,E){r.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let y=0;y<b.length;y++){const S=b[y];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){b=w,_=b.length>0&&b[0].isRenderPass===!0;const E=r.width,y=r.height;b.length>0&&o===null&&(o=new mn(E,y,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(E,y,{type:pn,depthBuffer:!1,stencilBuffer:!1}));const S=i===!0&&b.some(P=>P.needsDepthTexture===!0);S!==(r.depthTexture!==null)&&(S===!0&&c===null&&(c=new As(E,y),a===!0&&(c.format=Ei,c.type=Es)),r.dispose(),r.depthTexture=S?c:null,r.resolveDepthBuffer=S,r.storeMultisampledDepthBuffer=S);for(let P=0;P<b.length;P++){const C=b[P];C.setSize&&C.setSize(E,y),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,E){if(m||w.toneMapping===ui&&b.length===0)return!1;if(M=E,E!==null){const y=E.width,S=E.height;(r.width!==y||r.height!==S)&&this.setSize(y,S)}return _===!1&&w.setRenderTarget(r),g=w.toneMapping,w.toneMapping=ui,!0},this.hasRenderPass=function(){return _},this.end=function(w,E){w.toneMapping=g,m=!0;let y=r,S=o;for(let P=0;P<b.length;P++){const C=b[P];C.enabled!==!1&&(C.render(w,S,y,E),C.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,d.defines={},Ke.getTransfer(p)===it&&(d.defines.SRGB_TRANSFER="");const P=Av[v];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(M),w.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const Du=new Ut,Lu=new As(1,1),Iu=new _u(1),ku=new pu,Uu=new Y0,Nu=new Su,Gh=[],zh=[],Hh=new Float32Array(16),Wh=new Float32Array(9),Vh=new Float32Array(4);function Is(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let a=Gh[i];if(a===void 0&&(a=new Float32Array(i),Gh[i]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(a,o)}return a}function Ft(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Bt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Yr(s,e){let t=zh[e];t===void 0&&(t=new Int32Array(e),zh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Rv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Pv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;s.uniform2fv(this.addr,e),Bt(t,e)}}function Dv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;s.uniform3fv(this.addr,e),Bt(t,e)}}function Lv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;s.uniform4fv(this.addr,e),Bt(t,e)}}function Iv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;Vh.set(n),s.uniformMatrix2fv(this.addr,!1,Vh),Bt(t,n)}}function kv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;Wh.set(n),s.uniformMatrix3fv(this.addr,!1,Wh),Bt(t,n)}}function Uv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;Hh.set(n),s.uniformMatrix4fv(this.addr,!1,Hh),Bt(t,n)}}function Nv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Fv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;s.uniform2iv(this.addr,e),Bt(t,e)}}function Bv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;s.uniform3iv(this.addr,e),Bt(t,e)}}function Ov(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;s.uniform4iv(this.addr,e),Bt(t,e)}}function Gv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function zv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;s.uniform2uiv(this.addr,e),Bt(t,e)}}function Hv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;s.uniform3uiv(this.addr,e),Bt(t,e)}}function Wv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;s.uniform4uiv(this.addr,e),Bt(t,e)}}function qr(s){return s.version===0&&(s.compareFunction=cu,s.needsUpdate=!0),s}function Vv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?a=qr(Lu):a=Du,t.setTexture2D(e||a,i)}function Xv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Uu,i)}function Yv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=qr(Iu):a=Nu,t.setTextureCube(e||a,i)}function qv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ku,i)}function $v(s){switch(s){case 5126:return Rv;case 35664:return Pv;case 35665:return Dv;case 35666:return Lv;case 35674:return Iv;case 35675:return kv;case 35676:return Uv;case 5124:case 35670:return Nv;case 35667:case 35671:return Fv;case 35668:case 35672:return Bv;case 35669:case 35673:return Ov;case 5125:return Gv;case 36294:return zv;case 36295:return Hv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return qv}}function Kv(s,e){s.uniform1fv(this.addr,e)}function Zv(s,e){const t=Is(e,this.size,2);s.uniform2fv(this.addr,t)}function Jv(s,e){const t=Is(e,this.size,3);s.uniform3fv(this.addr,t)}function Qv(s,e){const t=Is(e,this.size,4);s.uniform4fv(this.addr,t)}function jv(s,e){const t=Is(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ey(s,e){const t=Is(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ty(s,e){const t=Is(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ny(s,e){s.uniform1iv(this.addr,e)}function iy(s,e){s.uniform2iv(this.addr,e)}function sy(s,e){s.uniform3iv(this.addr,e)}function ay(s,e){s.uniform4iv(this.addr,e)}function ry(s,e){s.uniform1uiv(this.addr,e)}function oy(s,e){s.uniform2uiv(this.addr,e)}function ly(s,e){s.uniform3uiv(this.addr,e)}function cy(s,e){s.uniform4uiv(this.addr,e)}function hy(s,e,t){const n=this.cache,i=e.length,a=Yr(t,i);Ft(n,a)||(s.uniform1iv(this.addr,a),Bt(n,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=qr(Lu):r=Du;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||r,a[o])}function dy(s,e,t){const n=this.cache,i=e.length,a=Yr(t,i);Ft(n,a)||(s.uniform1iv(this.addr,a),Bt(n,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Uu,a[r])}function uy(s,e,t){const n=this.cache,i=e.length,a=Yr(t,i);Ft(n,a)||(s.uniform1iv(this.addr,a),Bt(n,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=qr(Iu):r=Nu;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||r,a[o])}function fy(s,e,t){const n=this.cache,i=e.length,a=Yr(t,i);Ft(n,a)||(s.uniform1iv(this.addr,a),Bt(n,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||ku,a[r])}function py(s){switch(s){case 5126:return Kv;case 35664:return Zv;case 35665:return Jv;case 35666:return Qv;case 35674:return jv;case 35675:return ey;case 35676:return ty;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ay;case 5125:return ry;case 36294:return oy;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return fy}}class my{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$v(t.type)}}class gy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=py(t.type)}}class vy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(e,t[o.id],n)}}}const Uo=/(\w+)(\])?(\[|\.)?/g;function Xh(s,e){s.seq.push(e),s.map[e.id]=e}function yy(s,e,t){const n=s.name,i=n.length;for(Uo.lastIndex=0;;){const a=Uo.exec(n),r=Uo.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){Xh(t,c===void 0?new my(o,s,e):new gy(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new vy(o),Xh(t,d)),t=d}}}class yr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);yy(o,l,this)}const i=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,n,i){const a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,a=e.length;i!==a;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function Yh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const My=37297;let Sy=0;function _y(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const qh=new Ge;function by(s){Ke._getMatrix(qh,Ke.workingColorSpace,s);const e=`mat3( ${qh.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case Ar:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function $h(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+_y(s.getShaderSource(e),o)}else return a}function xy(s,e){const t=by(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const wy={[Jl]:"Linear",[Ql]:"Reinhard",[jl]:"Cineon",[Xr]:"ACESFilmic",[tc]:"AgX",[nc]:"Neutral",[ec]:"Custom"};function Ty(s,e){const t=wy[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Za=new z;function Ey(){Ke.getLuminanceCoefficients(Za);const s=Za.x.toFixed(4),e=Za.y.toFixed(4),t=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ay(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function Cy(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ry(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(e,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function Ks(s){return s!==""}function Kh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(s){return s.replace(Py,Dy)}function Dy(s,e){const t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ol(t)}const Ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jh(s){return s.replace(Ly,Iy)}function Iy(s,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Qh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const ky={[ur]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function Uy(s){return ky[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ny={[la]:"ENVMAP_MODE_REFRACTION"};function Fy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ny[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const By={[Zl]:"ENVMAP_BLENDING_MULTIPLY",[h0]:"ENVMAP_BLENDING_MIX",[d0]:"ENVMAP_BLENDING_ADD"};function Oy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":By[s.combine]||"ENVMAP_BLENDING_NONE"}function Gy(s,e,t,n){const i=s.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=Uy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Fy(t),d=Oy(t),u=Ay(t),f=Cy(a),p=i.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ks).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ks).join(`
`),m.length>0&&(m+=`
`)):(v=[Qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),m=[Qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?We.tonemapping_pars_fragment:"",t.toneMapping!==ui?Ty("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,xy("linearToOutputTexel",t.outputColorSpace),Ey(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ks).join(`
`)),r=Ol(r),r=Kh(r,t),r=Zh(r,t),o=Ol(o),o=Kh(o,t),o=Zh(o,t),r=Jh(r),o=Jh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=g+v+r,b=g+m+o,_=Yh(i,i.VERTEX_SHADER,M),w=Yh(i,i.FRAGMENT_SHADER,b);i.attachShader(p,_),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function E(C){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(p)||"",L=i.getShaderInfoLog(_)||"",F=i.getShaderInfoLog(w)||"",I=D.trim(),T=L.trim(),N=F.trim();let U=!0,K=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,w);else{const O=$h(i,_,"vertex"),Y=$h(i,w,"fragment");et("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+O+`
`+Y)}else I!==""?Ue("WebGLProgram: Program Info Log:",I):(T===""||N==="")&&(K=!1);K&&(C.diagnostics={runnable:U,programLog:I,vertexShader:{log:T,prefix:v},fragmentShader:{log:N,prefix:m}})}i.deleteShader(_),i.deleteShader(w),y=new yr(i,p),S=Ry(i,p)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,My)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}let zy=0;class Hy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Wy(e),t.set(e,n)),n}}class Wy{constructor(e){this.id=zy++,this.code=e,this.usedTimes=0}}function Vy(s){return s===Yi||s===xr||s===wr}function Xy(s,e,t,n,i,a){const r=new fc,o=new Hy,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,P,C,D,L){const F=C.fog,I=D.geometry,T=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=e.get(y.envMap||T,N),K=u[y.type];let O=n.precision;y.precision!==null&&(O=n.getMaxPrecision(y.precision),O!==y.precision&&Ue("WebGLProgram.getParameters:",y.precision,"not supported, using",O,"instead."));const Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=Y!==void 0?Y.length:0;let pe=0;I.morphAttributes.position!==void 0&&(pe=1),I.morphAttributes.normal!==void 0&&(pe=2),I.morphAttributes.color!==void 0&&(pe=3);let xe,$,ne,_e;if(K){const ye=Xn[K];xe=ye.vertexShader,$=ye.fragmentShader}else{xe=y.vertexShader,$=y.fragmentShader;const ye=o.getVertexShaderStage(y),rt=o.getFragmentShaderStage(y);o.update(y,ye,rt),ne=ye.id,_e=rt.id}const Ae=s.getRenderTarget(),de=s.state.buffers.depth.getReversed(),Fe=D.isInstancedMesh===!0,St=D.isBatchedMesh===!0,ke=!!y.map,je=!!y.matcap,at=!!U,Xe=at&&U.isPMREMTexture===!0,Lt=!!y.aoMap,wt=!!y.lightMap,Yt=!!y.bumpMap&&y.wireframe===!1,pt=!!y.normalMap,gn=!!y.displacementMap,Et=!!y.emissiveMap,cn=!!y.metalnessMap,tn=!!y.roughnessMap,hn=y.anisotropy>0,G=y.clearcoat>0,dn=y.diffuseRoughness>0,ut=y.dispersion>0,ot=y.retroreflectivity>0,ue=y.iridescence>0,vt=y.sheen>0,De=y.transmission>0,Ne=hn&&!!y.anisotropyMap,R=G&&!!y.clearcoatMap,x=G&&!!y.clearcoatNormalMap,W=G&&!!y.clearcoatRoughnessMap,ie=dn&&!!y.diffuseRoughnessMap,te=ue&&!!y.iridescenceMap,re=ue&&!!y.iridescenceThicknessMap,ce=vt&&!!y.sheenColorMap,J=vt&&!!y.sheenRoughnessMap,j=!!y.specularMap,oe=!!y.specularColorMap,k=!!y.specularIntensityMap,ee=De&&!!y.transmissionMap,Z=De&&!!y.thicknessMap,he=!!y.gradientMap,ae=!!y.alphaMap,le=y.alphaTest>0,Re=!!y.alphaHash,He=!!y.extensions;let se=ui;y.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(se=s.toneMapping);const Le=Xe?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ze={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:xe,fragmentShader:$,defines:y.defines,customVertexShaderID:ne,customFragmentShaderID:_e,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:O,batching:St,batchingColor:St&&D._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&D.instanceColor!==null,instancingMorph:Fe&&D.morphTexture!==null,outputColorSpace:Ae===null?s.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ke,matcap:je,envMap:at,envMapMode:at&&U.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Le.length-1:null,envMapSize:Xe?Le[0].width:null,aoMap:Lt,lightMap:wt,bumpMap:Yt,normalMap:pt,displacementMap:gn,emissiveMap:Et,normalMapObjectSpace:pt&&y.normalMapType===p0,normalMapTangentSpace:pt&&y.normalMapType===Tr,packedNormalMap:pt&&y.normalMapType===Tr&&Vy(y.normalMap.format),metalnessMap:cn,roughnessMap:tn,anisotropy:hn,anisotropyMap:Ne,clearcoat:G,clearcoatMap:R,clearcoatNormalMap:x,clearcoatRoughnessMap:W,diffuseRoughness:dn,diffuseRoughnessMap:ie,dispersion:ut,retroreflection:ot,iridescence:ue,iridescenceMap:te,iridescenceThicknessMap:re,sheen:vt,sheenColorMap:ce,sheenRoughnessMap:J,specularMap:j,specularColorMap:oe,specularIntensityMap:k,transmission:De,transmissionMap:ee,thicknessMap:Z,gradientMap:he,opaque:y.transparent===!1&&y.blending===Js&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:le,alphaHash:Re,combine:y.combine,mapUv:ke&&f(y.map.channel),aoMapUv:Lt&&f(y.aoMap.channel),lightMapUv:wt&&f(y.lightMap.channel),bumpMapUv:Yt&&f(y.bumpMap.channel),normalMapUv:pt&&f(y.normalMap.channel),displacementMapUv:gn&&f(y.displacementMap.channel),emissiveMapUv:Et&&f(y.emissiveMap.channel),metalnessMapUv:cn&&f(y.metalnessMap.channel),roughnessMapUv:tn&&f(y.roughnessMap.channel),anisotropyMapUv:Ne&&f(y.anisotropyMap.channel),clearcoatMapUv:R&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:oe&&f(y.specularColorMap.channel),specularIntensityMapUv:k&&f(y.specularIntensityMap.channel),transmissionMapUv:ee&&f(y.transmissionMap.channel),thicknessMapUv:Z&&f(y.thicknessMap.channel),alphaMapUv:ae&&f(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(pt||hn),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(ke||ae),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&pt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(ye=>ye.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:ke&&y.map.isVideoTexture===!0&&Ke.getTransfer(y.map.colorSpace)===it,decodeVideoTextureEmissive:Et&&y.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(y.emissiveMap.colorSpace)===it,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===kt,flipSided:y.side===ln,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:He&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&y.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function v(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function M(y){const S=u[y.type];let P;if(S){const C=Xn[S];P=pa.clone(C.uniforms)}else P=y.uniforms;return P}function b(y,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new Gy(s,S,y,i),c.push(P),h.set(S,P)),P}function _(y){if(--y.usedTimes===0){const S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:M,acquireProgram:b,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:E}}function Yy(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:a}}function qy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function jh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ed(){const s=[];let e=0;const t=[],n=[],i=[];function a(){e=0,t.length=0,n.length=0,i.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,m,g){let M=s[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:p,materialVariant:r(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},s[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=p,M.materialVariant=r(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=m,M.group=g),e++,M}function l(u,f,p,v,m,g,M){M.reversedDepth===!0&&(m=-m);const b=o(u,f,p,v,m,g);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):t.push(b)}function c(u,f,p,v,m,g){const M=o(u,f,p,v,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||qy),n.length>1&&n.sort(f||jh),i.length>1&&i.sort(f||jh)}function d(){for(let u=e,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:a,push:l,unshift:c,finish:d,sort:h}}function $y(){let s=new WeakMap;function e(n,i){const a=s.get(n);let r;return a===void 0?(r=new ed,s.set(n,[r])):i>=a.length?(r=new ed,a.push(r)):r=a[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ky(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new ve};break;case"SpotLight":t={position:new z,direction:new z,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function Zy(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Jy=0;function Qy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function jy(s){const e=new Ky,t=Zy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);const i=new z,a=new lt,r=new lt;function o(c){let h=0,d=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,M=0,b=0,_=0,w=0,E=0,y=0,S=0,P=0,C=0;c.sort(Qy);for(let L=0,F=c.length;L<F;L++){const I=c[L],T=I.color,N=I.intensity,U=I.distance;let K=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Yi?K=I.shadow.map.texture:K=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=T.r*N,d+=T.g*N,u+=T.b*N;else if(I.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(I.sh.coefficients[O],N);C++}else if(I.isSunLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Y=I.shadow,Q=t.get(I);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=K;const pe=Y.getViewportCount();for(let xe=0;xe<pe;xe++)n.sunShadowMatrix[v+xe]=Y.getMatrix(xe),n.sunShadowCascade[v+xe]=Y._cascadeData[xe];v+=pe,p++}n.sun[f]=O,f++}else if(I.isDirectionalLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Y=I.shadow,Q=t.get(I);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=O,m++}else if(I.isSpotLight){const O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(T).multiplyScalar(N),O.distance=U,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,n.spot[M]=O;const Y=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,Y.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[M]=Y.matrix,I.castShadow){const Q=t.get(I);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=K,y++}M++}else if(I.isRectAreaLight){const O=e.get(I);O.color.copy(T).multiplyScalar(N),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=O,b++}else if(I.isPointLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){const Y=I.shadow,Q=t.get(I);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=I.shadow.matrix,E++}n.point[g]=O,g++}else if(I.isHemisphereLight){const O=e.get(I);O.skyColor.copy(I.color).multiplyScalar(N),O.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[_]=O,_++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==M||D.rectAreaLength!==b||D.hemiLength!==_||D.numSunShadows!==p||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==y||D.numSpotMaps!==S||D.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=b,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=M,D.rectAreaLength=b,D.hemiLength=_,D.numSunShadows=p,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=y,D.numSpotMaps=S,D.numLightProbes=C,n.version=Jy++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){const _=c[M];if(_.isSunLight){const w=n.sun[d];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),d++}else if(_.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),u++}else if(_.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),r.identity(),a.copy(_.matrixWorld),a.premultiply(g),r.extractRotation(a),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),v++}else if(_.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function td(s){const e=new jy(s),t=[],n=[],i=[];function a(d){h.camera=d,t.length=0,n.length=0,i.length=0}function r(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function eM(s){let e=new WeakMap;function t(i,a=0){const r=e.get(i);let o;return r===void 0?(o=new td(s),e.set(i,[o])):a>=r.length?(o=new td(s),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const tM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,iM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],sM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],nd=new lt,Ys=new z,No=new z;function aM(s,e,t){let n=new fa;const i=new Ie,a=new Ie,r=new xt,o=new mm,l=new gm,c={},h=t.maxTextureSize,d={[Xi]:ln,[ln]:Xi,[kt]:kt},u=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:tM,fragmentShader:nM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new Nt;p.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Pe(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let g=this.type;this.render=function(E,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Xp&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);const P=s.getRenderTarget(),C=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Vi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const F=g!==this.type;F&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(T=>T.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,T=E.length;I<T;I++){const N=E[I],U=N.shadow;if(U===void 0){Ue("WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);const K=U.getFrameExtents();i.multiply(K),a.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/K.x),i.x=a.x*K.x,U.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/K.y),i.y=a.y*K.y,U.mapSize.y=a.y));const O=s.state.buffers.depth.getReversed();if(U.camera._reversedDepth=O,U.map===null||F===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===$s){if(N.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new mn(i.x,i.y,{format:Yi,type:pn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),U.map.texture.name=N.name+".shadowMap",U.map.depthTexture=new As(i.x,i.y,Bn),U.map.depthTexture.name=N.name+".shadowMapDepth",U.map.depthTexture.format=Ai,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=$t,U.map.depthTexture.magFilter=$t}else N.isPointLight?(U.map=new _c(i.x),U.map.depthTexture=new _u(i.x,Zn)):(U.map=new mn(i.x,i.y),U.map.depthTexture=new As(i.x,i.y,Zn)),U.map.depthTexture.name=N.name+".shadowMap",U.map.depthTexture.format=Ai,this.type===ur?(U.map.depthTexture.compareFunction=O?lu:ou,U.map.depthTexture.minFilter=Wt,U.map.depthTexture.magFilter=Wt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=$t,U.map.depthTexture.magFilter=$t);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==i.x||U.map.height!==i.y)&&U.map.setSize(i.x,i.y);const Y=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();N.isPointLight!==!0&&U.updateMatrices(N,S);const Q=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let pe=0;pe<Y;pe++){const xe=U.getCamera(pe);if(N.isPointLight){const $=U.camera,ne=U.matrix,_e=N.distance||$.far;_e!==$.far&&($.far=_e,$.updateProjectionMatrix()),Ys.setFromMatrixPosition(N.matrixWorld),$.position.copy(Ys),No.copy($.position),No.add(iM[pe]),$.up.copy(sM[pe]),$.lookAt(No),$.updateMatrixWorld(),ne.makeTranslation(-Ys.x,-Ys.y,-Ys.z),nd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),U._frustum.setFromProjectionMatrix(nd,$.coordinateSystem,$.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)s.setRenderTarget(U.map,pe),s.clear();else{pe===0&&(s.setRenderTarget(U.map),s.clear());const $=U.getViewport(pe);r.set(a.x*$.x,a.y*$.y,a.x*$.z,a.y*$.w),L.viewport(r)}n=U.getFrustum(pe),_(y,S,xe,N,Q,this.type)}U.isPointLightShadow!==!0&&this.type===$s&&M(U,S),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,C,D)};function M(E,y){const S=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new mn(i.x,i.y,{format:Yi,type:pn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(y,null,S,u,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(y,null,S,f,v,null)}function b(E,y,S,P){let C=null;const D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)C=D;else if(C=S.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const L=C.uuid,F=y.uuid;let I=c[L];I===void 0&&(I={},c[L]=I);let T=I[F];T===void 0&&(T=C.clone(),I[F]=T,y.addEventListener("dispose",w)),C=T}if(C.visible=y.visible,C.wireframe=y.wireframe,P===$s?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:d[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const L=s.properties.get(C);L.light=S}return C}function _(E,y,S,P,C,D){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===$s)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const I=e.update(E),T=E.material;if(Array.isArray(T)){const N=I.groups;for(let U=0,K=N.length;U<K;U++){const O=N[U],Y=T[O.materialIndex];if(Y&&Y.visible){const Q=b(E,Y,P,D);E.onBeforeShadow(s,E,y,S,I,Q,O),s.renderBufferDirect(S,null,I,Q,E,O),E.onAfterShadow(s,E,y,S,I,Q,O)}}}else if(T.visible){const N=b(E,T,P,D);E.onBeforeShadow(s,E,y,S,I,N,null),s.renderBufferDirect(S,null,I,N,E,null),E.onAfterShadow(s,E,y,S,I,N,null)}}const F=E.children;for(let I=0,T=F.length;I<T;I++)_(F[I],y,S,P,C,D)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const P=c[S],C=E.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function rM(s,e){function t(){let k=!1;const ee=new xt;let Z=null;const he=new xt(0,0,0,0);return{setMask:function(ae){Z!==ae&&!k&&(s.colorMask(ae,ae,ae,ae),Z=ae)},setLocked:function(ae){k=ae},setClear:function(ae,le,Re,He,se){se===!0&&(ae*=He,le*=He,Re*=He),ee.set(ae,le,Re,He),he.equals(ee)===!1&&(s.clearColor(ae,le,Re,He),he.copy(ee))},reset:function(){k=!1,Z=null,he.set(-1,0,0,0)}}}function n(){let k=!1,ee=!1,Z=null,he=null,ae=null;return{setReversed:function(le){if(ee!==le){const Re=e.get("EXT_clip_control");le?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ee=le;const He=ae;ae=null,this.setClear(He)}},getReversed:function(){return ee},setTest:function(le){le?de(s.DEPTH_TEST):Fe(s.DEPTH_TEST)},setMask:function(le){Z!==le&&!k&&(s.depthMask(le),Z=le)},setFunc:function(le){if(ee&&(le=T0[le]),he!==le){switch(le){case el:s.depthFunc(s.NEVER);break;case tl:s.depthFunc(s.ALWAYS);break;case nl:s.depthFunc(s.LESS);break;case oa:s.depthFunc(s.LEQUAL);break;case il:s.depthFunc(s.EQUAL);break;case sl:s.depthFunc(s.GEQUAL);break;case al:s.depthFunc(s.GREATER);break;case rl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}he=le}},setLocked:function(le){k=le},setClear:function(le){ae!==le&&(ae=le,ee&&(le=1-le),s.clearDepth(le))},reset:function(){k=!1,Z=null,he=null,ae=null,ee=!1}}}function i(){let k=!1,ee=null,Z=null,he=null,ae=null,le=null,Re=null,He=null,se=null;return{setTest:function(Le){k||(Le?de(s.STENCIL_TEST):Fe(s.STENCIL_TEST))},setMask:function(Le){ee!==Le&&!k&&(s.stencilMask(Le),ee=Le)},setFunc:function(Le,ze,ye){(Z!==Le||he!==ze||ae!==ye)&&(s.stencilFunc(Le,ze,ye),Z=Le,he=ze,ae=ye)},setOp:function(Le,ze,ye){(le!==Le||Re!==ze||He!==ye)&&(s.stencilOp(Le,ze,ye),le=Le,Re=ze,He=ye)},setLocked:function(Le){k=Le},setClear:function(Le){se!==Le&&(s.clearStencil(Le),se=Le)},reset:function(){k=!1,ee=null,Z=null,he=null,ae=null,le=null,Re=null,He=null,se=null}}}const a=new t,r=new n,o=new i;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],v=null,m=!1,g=null,M=null,b=null,_=null,w=null,E=null,y=null,S=new ve(0,0,0),P=0,C=!1,D=null,L=null,F=null,I=null,T=null;const N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,K=0;const O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=K>=1):O.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=K>=2);let Y=null,Q={};const pe=s.getParameter(s.SCISSOR_BOX),xe=s.getParameter(s.VIEWPORT),$=new xt().fromArray(pe),ne=new xt().fromArray(xe);function _e(k,ee,Z,he){const ae=new Uint8Array(4),le=s.createTexture();s.bindTexture(k,le),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Re=0;Re<Z;Re++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,he,0,s.RGBA,s.UNSIGNED_BYTE,ae):s.texImage2D(ee+Re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ae);return le}const Ae={};Ae[s.TEXTURE_2D]=_e(s.TEXTURE_2D,s.TEXTURE_2D,1),Ae[s.TEXTURE_CUBE_MAP]=_e(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[s.TEXTURE_2D_ARRAY]=_e(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ae[s.TEXTURE_3D]=_e(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),de(s.DEPTH_TEST),r.setFunc(oa),Yt(!1),pt(Qc),de(s.CULL_FACE),Lt(Vi);function de(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function Fe(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function St(k,ee){return u[k]!==ee?(s.bindFramebuffer(k,ee),u[k]=ee,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ee),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ee),!0):!1}function ke(k,ee){let Z=p,he=!1;if(k){Z=f.get(ee),Z===void 0&&(Z=[],f.set(ee,Z));const ae=k.textures;if(Z.length!==ae.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let le=0,Re=ae.length;le<Re;le++)Z[le]=s.COLOR_ATTACHMENT0+le;Z.length=ae.length,he=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,he=!0);he&&s.drawBuffers(Z)}function je(k){return v!==k?(s.useProgram(k),v=k,!0):!1}const at={[Ss]:s.FUNC_ADD,[qp]:s.FUNC_SUBTRACT,[$p]:s.FUNC_REVERSE_SUBTRACT};at[Kp]=s.MIN,at[Zp]=s.MAX;const Xe={[Jp]:s.ZERO,[Qp]:s.ONE,[jp]:s.SRC_COLOR,[Qd]:s.SRC_ALPHA,[a0]:s.SRC_ALPHA_SATURATE,[i0]:s.DST_COLOR,[t0]:s.DST_ALPHA,[e0]:s.ONE_MINUS_SRC_COLOR,[jd]:s.ONE_MINUS_SRC_ALPHA,[s0]:s.ONE_MINUS_DST_COLOR,[n0]:s.ONE_MINUS_DST_ALPHA,[r0]:s.CONSTANT_COLOR,[o0]:s.ONE_MINUS_CONSTANT_COLOR,[l0]:s.CONSTANT_ALPHA,[c0]:s.ONE_MINUS_CONSTANT_ALPHA};function Lt(k,ee,Z,he,ae,le,Re,He,se,Le){if(k===Vi){m===!0&&(Fe(s.BLEND),m=!1);return}if(m===!1&&(de(s.BLEND),m=!0),k!==Yp){if(k!==g||Le!==C){if((M!==Ss||w!==Ss)&&(s.blendEquation(s.FUNC_ADD),M=Ss,w=Ss),Le)switch(k){case Js:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case It:s.blendFunc(s.ONE,s.ONE);break;case jc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case eh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:et("WebGLState: Invalid blending: ",k);break}else switch(k){case Js:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case It:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case jc:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",k);break}b=null,_=null,E=null,y=null,S.set(0,0,0),P=0,g=k,C=Le}return}ae=ae||ee,le=le||Z,Re=Re||he,(ee!==M||ae!==w)&&(s.blendEquationSeparate(at[ee],at[ae]),M=ee,w=ae),(Z!==b||he!==_||le!==E||Re!==y)&&(s.blendFuncSeparate(Xe[Z],Xe[he],Xe[le],Xe[Re]),b=Z,_=he,E=le,y=Re),(He.equals(S)===!1||se!==P)&&(s.blendColor(He.r,He.g,He.b,se),S.copy(He),P=se),g=k,C=!1}function wt(k,ee){k.side===kt?Fe(s.CULL_FACE):de(s.CULL_FACE);let Z=k.side===ln;ee&&(Z=!Z),Yt(Z),k.blending===Js&&k.transparent===!1?Lt(Vi):Lt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),a.setMask(k.colorWrite);const he=k.stencilWrite;o.setTest(he),he&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Et(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?de(s.SAMPLE_ALPHA_TO_COVERAGE):Fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(k){D!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),D=k)}function pt(k){k!==Wp?(de(s.CULL_FACE),k!==L&&(k===Qc?s.cullFace(s.BACK):k===Vp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Fe(s.CULL_FACE),L=k}function gn(k){k!==F&&(U&&s.lineWidth(k),F=k)}function Et(k,ee,Z){k?(de(s.POLYGON_OFFSET_FILL),(I!==ee||T!==Z)&&(I=ee,T=Z,r.getReversed()&&(ee=-ee,Z=-Z),s.polygonOffset(ee,Z))):Fe(s.POLYGON_OFFSET_FILL)}function cn(k){k?de(s.SCISSOR_TEST):Fe(s.SCISSOR_TEST)}function tn(k){k===void 0&&(k=s.TEXTURE0+N-1),Y!==k&&(s.activeTexture(k),Y=k)}function hn(k,ee,Z){Z===void 0&&(Y===null?Z=s.TEXTURE0+N-1:Z=Y);let he=Q[Z];he===void 0&&(he={type:void 0,texture:void 0},Q[Z]=he),(he.type!==k||he.texture!==ee)&&(Y!==Z&&(s.activeTexture(Z),Y=Z),s.bindTexture(k,ee||Ae[k]),he.type=k,he.texture=ee)}function G(){const k=Q[Y];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function dn(){try{s.compressedTexImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function ut(){try{s.compressedTexImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function ot(){try{s.texSubImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function ue(){try{s.texSubImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function vt(){try{s.compressedTexSubImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function De(){try{s.compressedTexSubImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function Ne(){try{s.texStorage2D(...arguments)}catch(k){et("WebGLState:",k)}}function R(){try{s.texStorage3D(...arguments)}catch(k){et("WebGLState:",k)}}function x(){try{s.texImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function W(){try{s.texImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function ie(k){return d[k]!==void 0?d[k]:s.getParameter(k)}function te(k,ee){d[k]!==ee&&(s.pixelStorei(k,ee),d[k]=ee)}function re(k){$.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),$.copy(k))}function ce(k){ne.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),ne.copy(k))}function J(k,ee){let Z=c.get(ee);Z===void 0&&(Z=new WeakMap,c.set(ee,Z));let he=Z.get(k);he===void 0&&(he=s.getUniformBlockIndex(ee,k.name),s.uniformBlockBinding(ee,he,he),Z.set(k,he))}function j(k,ee,Z){const ae=c.get(ee).get(k);l[ae]!==Z&&(s.bindBufferBase(s.UNIFORM_BUFFER,ae,Z),l[ae]=Z)}function oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,Q={},u={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,M=null,b=null,_=null,w=null,E=null,y=null,S=new ve(0,0,0),P=0,C=!1,D=null,L=null,F=null,I=null,T=null,$.set(0,0,s.canvas.width,s.canvas.height),ne.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:de,disable:Fe,bindFramebuffer:St,drawBuffers:ke,useProgram:je,setBlending:Lt,setMaterial:wt,setFlipSided:Yt,setCullFace:pt,setLineWidth:gn,setPolygonOffset:Et,setScissorTest:cn,activeTexture:tn,bindTexture:hn,unbindTexture:G,compressedTexImage2D:dn,compressedTexImage3D:ut,texImage2D:x,texImage3D:W,pixelStorei:te,getParameter:ie,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:Ne,texStorage3D:R,texSubImage2D:ot,texSubImage3D:ue,compressedTexSubImage2D:vt,compressedTexSubImage3D:De,scissor:re,viewport:ce,reset:oe}}function oM(s,e,t,n,i,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,x){return m?new OffscreenCanvas(R,x):Cr("canvas")}function M(R,x,W){let ie=1;const te=Ne(R);if((te.width>W||te.height>W)&&(ie=W/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const re=Math.floor(ie*te.width),ce=Math.floor(ie*te.height);u===void 0&&(u=g(re,ce));const J=x?g(re,ce):u;return J.width=re,J.height=ce,J.getContext("2d").drawImage(R,0,0,re,ce),Ue("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+re+"x"+ce+")."),J}else return"data"in R&&Ue("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function b(R){return R.generateMipmaps}function _(R){s.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(R,x,W,ie,te,re=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ce;ie&&(ce=e.get("EXT_texture_norm16"),ce||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===s.RED&&(W===s.FLOAT&&(J=s.R32F),W===s.HALF_FLOAT&&(J=s.R16F),W===s.UNSIGNED_BYTE&&(J=s.R8),W===s.UNSIGNED_SHORT&&ce&&(J=ce.R16_EXT),W===s.SHORT&&ce&&(J=ce.R16_SNORM_EXT)),x===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.R8UI),W===s.UNSIGNED_SHORT&&(J=s.R16UI),W===s.UNSIGNED_INT&&(J=s.R32UI),W===s.BYTE&&(J=s.R8I),W===s.SHORT&&(J=s.R16I),W===s.INT&&(J=s.R32I)),x===s.RG&&(W===s.FLOAT&&(J=s.RG32F),W===s.HALF_FLOAT&&(J=s.RG16F),W===s.UNSIGNED_BYTE&&(J=s.RG8),W===s.UNSIGNED_SHORT&&ce&&(J=ce.RG16_EXT),W===s.SHORT&&ce&&(J=ce.RG16_SNORM_EXT)),x===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RG8UI),W===s.UNSIGNED_SHORT&&(J=s.RG16UI),W===s.UNSIGNED_INT&&(J=s.RG32UI),W===s.BYTE&&(J=s.RG8I),W===s.SHORT&&(J=s.RG16I),W===s.INT&&(J=s.RG32I)),x===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGB8UI),W===s.UNSIGNED_SHORT&&(J=s.RGB16UI),W===s.UNSIGNED_INT&&(J=s.RGB32UI),W===s.BYTE&&(J=s.RGB8I),W===s.SHORT&&(J=s.RGB16I),W===s.INT&&(J=s.RGB32I)),x===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),W===s.UNSIGNED_INT&&(J=s.RGBA32UI),W===s.BYTE&&(J=s.RGBA8I),W===s.SHORT&&(J=s.RGBA16I),W===s.INT&&(J=s.RGBA32I)),x===s.RGB&&(W===s.UNSIGNED_SHORT&&ce&&(J=ce.RGB16_EXT),W===s.SHORT&&ce&&(J=ce.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),x===s.RGBA){const j=re?Ar:Ke.getTransfer(te);W===s.FLOAT&&(J=s.RGBA32F),W===s.HALF_FLOAT&&(J=s.RGBA16F),W===s.UNSIGNED_BYTE&&(J=j===it?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&ce&&(J=ce.RGBA16_EXT),W===s.SHORT&&ce&&(J=ce.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(R,x){let W;return R?x===null||x===Zn||x===Es?W=s.DEPTH24_STENCIL8:x===Bn?W=s.DEPTH32F_STENCIL8:x===ha&&(W=s.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Zn||x===Es?W=s.DEPTH_COMPONENT24:x===Bn?W=s.DEPTH_COMPONENT32F:x===ha&&(W=s.DEPTH_COMPONENT16),W}function S(R,x){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==$t&&R.minFilter!==Wt?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function P(R){const x=new WeakRef(R);n.get(R).__ref=x,p.add(x),v.register(R,x,x)}function C(R){const x=n.get(R).__ref;x!==void 0&&(p.delete(x),v.unregister(x))}function D(R){F(R.target)}function L(R){I(R.target)}function F(R){R.removeEventListener("dispose",D),C(R),N(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function I(R){R.removeEventListener("dispose",L),C(R),K(R)}function T(){for(const R of p){const x=R.deref();x!==void 0&&(x.isRenderTarget===!0?I(x):F(x))}p.clear(),d.clear()}function N(R){const x=n.get(R);if(x.__webglInit===void 0)return;const W=R.source,ie=f.get(W);if(ie){const te=ie[x.__cacheKey];te.usedTimes--,te.usedTimes===0&&U(R),Object.keys(ie).length===0&&f.delete(W)}n.remove(R)}function U(R){const x=n.get(R);s.deleteTexture(x.__webglTexture);const W=R.source,ie=f.get(W);delete ie[x.__cacheKey],r.memory.textures--}function K(R){const x=n.get(R);x.__depthDisposeCallback&&x.__depthDisposeCallback();const W=R.depthTexture;if(W&&W.renderTarget===R&&F(W),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(x.__webglFramebuffer[te]))for(let re=0;re<x.__webglFramebuffer[te].length;re++)s.deleteFramebuffer(x.__webglFramebuffer[te][re]);else s.deleteFramebuffer(x.__webglFramebuffer[te]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[te])}else{if(Array.isArray(x.__webglFramebuffer))for(let te=0;te<x.__webglFramebuffer.length;te++)s.deleteFramebuffer(x.__webglFramebuffer[te]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let te=0;te<x.__webglColorRenderbuffer.length;te++)x.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[te]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const ie=R.textures;for(let te=0,re=ie.length;te<re;te++){const ce=n.get(ie[te]);ce.__webglTexture&&(s.deleteTexture(ce.__webglTexture),r.memory.textures--),n.remove(ie[te])}n.remove(R)}let O=0;function Y(){O=0}function Q(){return O}function pe(R){O=R}function xe(){const R=O;return R>=i.maxTextures&&Ue("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,R}function $(R){const x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.mipmapsAutoUpdate),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function ne(R,x){const W=n.get(R);if(R.isVideoTexture&&vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const ie=R.image;if(ie===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(W,R,x);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+x)}function _e(R,x){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){wt(W,R,x);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+x)}function Ae(R,x){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){wt(W,R,x);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+x)}function de(R,x){const W=n.get(R);if(R.version>0&&W.__version!==R.version){Yt(W,R,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+x)}const Fe={[Ts]:s.REPEAT,[hi]:s.CLAMP_TO_EDGE,[ca]:s.MIRRORED_REPEAT},St={[$t]:s.NEAREST,[u0]:s.NEAREST_MIPMAP_NEAREST,[Ea]:s.NEAREST_MIPMAP_LINEAR,[Wt]:s.LINEAR,[ho]:s.LINEAR_MIPMAP_NEAREST,[Rn]:s.LINEAR_MIPMAP_LINEAR},ke={[g0]:s.NEVER,[cu]:s.ALWAYS,[v0]:s.LESS,[ou]:s.LEQUAL,[y0]:s.EQUAL,[lu]:s.GEQUAL,[M0]:s.GREATER,[S0]:s.NOTEQUAL};function je(R,x){if(x.type===Bn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Wt||x.magFilter===ho||x.magFilter===Ea||x.magFilter===Rn||x.minFilter===Wt||x.minFilter===ho||x.minFilter===Ea||x.minFilter===Rn)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Fe[x.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Fe[x.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Fe[x.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,St[x.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,St[x.minFilter]),x.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ke[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===$t||x.minFilter!==Ea&&x.minFilter!==Rn||x.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function at(R,x){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",D),P(x));const ie=x.source;let te=f.get(ie);te===void 0&&(te={},f.set(ie,te));const re=$(x);if(re!==R.__cacheKey){te[re]===void 0&&(te[re]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,W=!0),te[re].usedTimes++;const ce=te[R.__cacheKey];ce!==void 0&&(te[R.__cacheKey].usedTimes--,ce.usedTimes===0&&U(x)),R.__cacheKey=re,R.__webglTexture=te[re].texture}return W}function Xe(R,x,W){return Math.floor(Math.floor(R/W)/x)}function Lt(R,x,W,ie){const re=R.updateRanges;if(re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,W,ie,x.data);else{re.sort((k,ee)=>k.start-ee.start);let ce=0;for(let k=1;k<re.length;k++){const ee=re[ce],Z=re[k],he=ee.start+ee.count,ae=Xe(Z.start,x.width,4),le=Xe(ee.start,x.width,4);Z.start<=he+1&&ae===le&&Xe(Z.start+Z.count-1,x.width,4)===ae?ee.count=Math.max(ee.count,Z.start+Z.count-ee.start):(++ce,re[ce]=Z)}re.length=ce+1;const J=t.getParameter(s.UNPACK_ROW_LENGTH),j=t.getParameter(s.UNPACK_SKIP_PIXELS),oe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let k=0,ee=re.length;k<ee;k++){const Z=re[k],he=Math.floor(Z.start/4),ae=Math.ceil(Z.count/4),le=he%x.width,Re=Math.floor(he/x.width),He=ae,se=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,le),t.pixelStorei(s.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(s.TEXTURE_2D,0,le,Re,He,se,W,ie,x.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,J),t.pixelStorei(s.UNPACK_SKIP_PIXELS,j),t.pixelStorei(s.UNPACK_SKIP_ROWS,oe)}}function wt(R,x,W){let ie=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ie=s.TEXTURE_3D);const te=at(R,x),re=x.source;t.bindTexture(ie,R.__webglTexture,s.TEXTURE0+W);const ce=n.get(re);if(re.version!==ce.__version||te===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const se=Ke.getPrimaries(Ke.workingColorSpace),Le=x.colorSpace===qn?null:Ke.getPrimaries(x.colorSpace),ze=x.colorSpace===qn||se===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment);let j=M(x.image,!1,i.maxTextureSize);j=De(x,j);const oe=a.convert(x.format,x.colorSpace),k=a.convert(x.type);let ee=E(x.internalFormat,oe,k,x.normalized,x.colorSpace,x.isVideoTexture);je(ie,x);let Z;const he=x.mipmaps,ae=x.isVideoTexture!==!0,le=ce.__version===void 0||te===!0,Re=re.dataReady,He=S(x,j);if(x.isDepthTexture)ee=y(x.format===Ei,x.type),le&&(ae?t.texStorage2D(s.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(s.TEXTURE_2D,0,ee,j.width,j.height,0,oe,k,null));else if(x.isDataTexture)if(he.length>0){ae&&le&&t.texStorage2D(s.TEXTURE_2D,He,ee,he[0].width,he[0].height);for(let se=0,Le=he.length;se<Le;se++)Z=he[se],ae?Re&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,Z.width,Z.height,oe,k,Z.data):t.texImage2D(s.TEXTURE_2D,se,ee,Z.width,Z.height,0,oe,k,Z.data);x.generateMipmaps=!1}else ae?(le&&t.texStorage2D(s.TEXTURE_2D,He,ee,j.width,j.height),Re&&Lt(x,j,oe,k)):t.texImage2D(s.TEXTURE_2D,0,ee,j.width,j.height,0,oe,k,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ae&&le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,ee,he[0].width,he[0].height,j.depth);for(let se=0,Le=he.length;se<Le;se++)if(Z=he[se],x.format!==Pn)if(oe!==null)if(ae){if(Re)if(x.layerUpdates.size>0){const ze=Uh(Z.width,Z.height,x.format,x.type);for(const ye of x.layerUpdates){const rt=Z.data.subarray(ye*ze/Z.data.BYTES_PER_ELEMENT,(ye+1)*ze/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,ye,Z.width,Z.height,1,oe,rt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,oe,Z.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,ee,Z.width,Z.height,j.depth,0,Z.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Re&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,oe,k,Z.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,ee,Z.width,Z.height,j.depth,0,oe,k,Z.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ae&&le&&t.texStorage2D(s.TEXTURE_2D,He,ee,he[0].width,he[0].height);for(let se=0,Le=he.length;se<Le;se++)Z=he[se],x.format!==Pn?oe!==null?ae?Re&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,Z.width,Z.height,oe,Z.data):t.compressedTexImage2D(s.TEXTURE_2D,se,ee,Z.width,Z.height,0,Z.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Re&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,Z.width,Z.height,oe,k,Z.data):t.texImage2D(s.TEXTURE_2D,se,ee,Z.width,Z.height,0,oe,k,Z.data)}else if(x.isDataArrayTexture)if(ae){if(le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,ee,j.width,j.height,j.depth),Re)if(x.layerUpdates.size>0){const se=Uh(j.width,j.height,x.format,x.type);for(const Le of x.layerUpdates){const ze=j.data.subarray(Le*se/j.data.BYTES_PER_ELEMENT,(Le+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Le,j.width,j.height,1,oe,k,ze)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,oe,k,j.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,oe,k,j.data);else if(x.isData3DTexture)ae?(le&&t.texStorage3D(s.TEXTURE_3D,He,ee,j.width,j.height,j.depth),Re&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,oe,k,j.data)):t.texImage3D(s.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,oe,k,j.data);else if(x.isFramebufferTexture){if(le)if(ae)t.texStorage2D(s.TEXTURE_2D,He,ee,j.width,j.height);else{let se=j.width,Le=j.height;for(let ze=0;ze<He;ze++)t.texImage2D(s.TEXTURE_2D,ze,ee,se,Le,0,oe,k,null),se>>=1,Le>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in s){const se=s.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),j.parentNode!==se){se.appendChild(j),d.add(x),se.onpaint=Le=>{const ze=Le.changedElements;for(const ye of d)ze.includes(ye.image)&&(ye.needsUpdate=!0)},se.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,j);else{const ze=s.RGBA,ye=s.RGBA,rt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ze,ye,rt,j)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(he.length>0){if(ae&&le){const se=Ne(he[0]);t.texStorage2D(s.TEXTURE_2D,He,ee,se.width,se.height)}for(let se=0,Le=he.length;se<Le;se++)Z=he[se],ae?Re&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,oe,k,Z):t.texImage2D(s.TEXTURE_2D,se,ee,oe,k,Z);x.generateMipmaps=!1}else if(ae){if(le){const se=Ne(j);t.texStorage2D(s.TEXTURE_2D,He,ee,se.width,se.height)}Re&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,oe,k,j)}else t.texImage2D(s.TEXTURE_2D,0,ee,oe,k,j);b(x)&&x.mipmapsAutoUpdate===!0&&_(ie),ce.__version=re.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function Yt(R,x,W){if(x.image.length!==6)return;const ie=at(R,x),te=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);const re=n.get(te);if(te.version!==re.__version||ie===!0){t.activeTexture(s.TEXTURE0+W);const ce=Ke.getPrimaries(Ke.workingColorSpace),J=x.colorSpace===qn?null:Ke.getPrimaries(x.colorSpace),j=x.colorSpace===qn||ce===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const oe=x.isCompressedTexture||x.image[0].isCompressedTexture,k=x.image[0]&&x.image[0].isDataTexture,ee=[];for(let ye=0;ye<6;ye++)!oe&&!k?ee[ye]=M(x.image[ye],!0,i.maxCubemapSize):ee[ye]=k?x.image[ye].image:x.image[ye],ee[ye]=De(x,ee[ye]);const Z=ee[0],he=a.convert(x.format,x.colorSpace),ae=a.convert(x.type);let le=E(x.internalFormat,he,ae,x.normalized,x.colorSpace);const Re=x.isVideoTexture!==!0,He=re.__version===void 0||ie===!0,se=te.dataReady;let Le=S(x,Z);je(s.TEXTURE_CUBE_MAP,x);let ze;if(x.isDepthTexture){if(le=y(x.format===Ei,x.type),He)if(Re)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,le,Z.width,Z.height);else for(let ye=0;ye<6;ye++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,le,Z.width,Z.height,0,he,ae,null)}else if(oe){Re&&He&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,le,Z.width,Z.height);for(let ye=0;ye<6;ye++){ze=ee[ye].mipmaps;for(let rt=0;rt<ze.length;rt++){const Ot=ze[rt];x.format!==Pn?he!==null?Re?se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,0,0,Ot.width,Ot.height,he,Ot.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,le,Ot.width,Ot.height,0,Ot.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,0,0,Ot.width,Ot.height,he,ae,Ot.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,le,Ot.width,Ot.height,0,he,ae,Ot.data)}}}else{if(ze=x.mipmaps,Re&&He){ze.length>0&&Le++;const ye=Ne(ee[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,le,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(k){Re?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ee[ye].width,ee[ye].height,he,ae,ee[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,le,ee[ye].width,ee[ye].height,0,he,ae,ee[ye].data);for(let rt=0;rt<ze.length;rt++){const gi=ze[rt].image[ye].image;Re?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,0,0,gi.width,gi.height,he,ae,gi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,le,gi.width,gi.height,0,he,ae,gi.data)}}else{Re?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,he,ae,ee[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,le,he,ae,ee[ye]);for(let rt=0;rt<ze.length;rt++){const Ot=ze[rt];Re?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,0,0,he,ae,Ot.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,le,he,ae,Ot.image[ye])}}}b(x)&&x.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),re.__version=te.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function pt(R,x,W,ie,te,re){const ce=a.convert(W.format,W.colorSpace),J=a.convert(W.type),j=E(W.internalFormat,ce,J,W.normalized,W.colorSpace),oe=n.get(x),k=n.get(W);if(k.__renderTarget=x,!oe.__hasExternalTextures){const ee=Math.max(1,x.width>>re),Z=Math.max(1,x.height>>re);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,re,j,ee,Z,x.depth,0,ce,J,null):t.texImage2D(te,re,j,ee,Z,0,ce,J,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),ue(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,te,k.__webglTexture,0,ot(x)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,te,k.__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function gn(R,x,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),x.depthBuffer){const ie=x.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,re=y(x.stencilBuffer,te),ce=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ue(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot(x),re,x.width,x.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot(x),re,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,re,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,R)}else{const ie=x.textures;for(let te=0;te<ie.length;te++){const re=ie[te],ce=a.convert(re.format,re.colorSpace),J=a.convert(re.type),j=E(re.internalFormat,ce,J,re.normalized,re.colorSpace);ue(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot(x),j,x.width,x.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot(x),j,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,j,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Et(R,x,W){const ie=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(x.depthTexture);te.__renderTarget=x;const re=ie?x.depthTexture.image[0]:x.depthTexture.image;(!te.__webglTexture||re.width!==x.width||re.height!==x.height)&&(re.width=x.width,re.height=x.height,x.depthTexture.needsUpdate=!0),ie?de(x.depthTexture,0):ne(x.depthTexture,0);const ce=te.__webglTexture,J=ot(x),j=ie?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,oe=x.depthTexture.format===Ei?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ai)ue(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,j,ce,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,oe,j,ce,0);else if(x.depthTexture.format===Ei)ue(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,j,ce,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,oe,j,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(R){const x=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){const ie=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ie){const te=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),x.__depthDisposeCallback=te}x.__boundDepthTexture=ie}if(R.depthTexture&&!x.__autoAllocateDepthBuffer)if(W)for(let ie=0;ie<6;ie++)Et(x.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?Et(x.__webglFramebuffer[0],R,0):Et(x.__webglFramebuffer,R,0);else if(W){x.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[ie]),x.__webglDepthbuffer[ie]===void 0)x.__webglDepthbuffer[ie]=s.createRenderbuffer(),gn(x.__webglDepthbuffer[ie],R,!1);else{const te=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=x.__webglDepthbuffer[ie];s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,re)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),gn(x.__webglDepthbuffer,R,!1);else{const te=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function tn(R,x,W){const ie=n.get(R);x!==void 0&&pt(ie.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&cn(R)}function hn(R){const x=R.texture,W=n.get(R),ie=n.get(x);R.addEventListener("dispose",L),P(R);const te=R.textures,re=R.isWebGLCubeRenderTarget===!0,ce=te.length>1;if(ce||(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=x.version,r.memory.textures++),re){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let j=0;j<x.mipmaps.length;j++)W.__webglFramebuffer[J][j]=s.createFramebuffer()}else W.__webglFramebuffer[J]=s.createFramebuffer()}else{if(x.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)W.__webglFramebuffer[J]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(ce)for(let J=0,j=te.length;J<j;J++){const oe=n.get(te[J]);oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture(),r.memory.textures++)}if(R.samples>0&&ue(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){const j=te[J];W.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[J]);const oe=a.convert(j.format,j.colorSpace),k=a.convert(j.type),ee=E(j.internalFormat,oe,k,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),Z=ot(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,ee,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,W.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),gn(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(re){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),je(s.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)pt(W.__webglFramebuffer[J][j],R,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else pt(W.__webglFramebuffer[J],R,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(x)?_(s.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let J=0,j=te.length;J<j;J++){const oe=te[J],k=n.get(oe);let ee=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,k.__webglTexture),je(ee,oe),pt(W.__webglFramebuffer,R,oe,s.COLOR_ATTACHMENT0+J,ee,0),b(oe)&&_(ee)}t.unbindTexture()}else{let J=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,ie.__webglTexture),je(J,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)pt(W.__webglFramebuffer[j],R,x,s.COLOR_ATTACHMENT0,J,j);else pt(W.__webglFramebuffer,R,x,s.COLOR_ATTACHMENT0,J,0);b(x)?_(J):x.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&cn(R)}function G(R){const x=R.textures;for(let W=0,ie=x.length;W<ie;W++){const te=x[W];if(b(te)&&te.mipmapsAutoUpdate===!0){const re=w(R),ce=n.get(te).__webglTexture;t.bindTexture(re,ce),_(re),t.unbindTexture()}}}const dn=[];function ut(R){if(R.samples>0){if(ue(R)===!1){const x=R.textures,W=R.width,ie=R.height;let te=s.COLOR_BUFFER_BIT;const re=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=n.get(R),J=x.length>1;if(J)for(let oe=0;oe<x.length;oe++)t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let oe=0;oe<x.length;oe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);const k=n.get(x[oe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,k,0)}s.blitFramebuffer(0,0,W,ie,0,0,W,ie,te,s.NEAREST),l===!0&&(dn.length=0,dn.push(s.COLOR_ATTACHMENT0+oe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&dn.push(re),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,dn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let oe=0;oe<x.length;oe++){t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);const k=n.get(x[oe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.TEXTURE_2D,k,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const x=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function ot(R){return Math.min(i.maxSamples,R.samples)}function ue(R){const x=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function vt(R){const x=r.render.frame;h.get(R)!==x&&(h.set(R,x),R.update())}function De(R,x){const W=R.colorSpace,ie=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Er&&W!==qn&&(Ke.getTransfer(W)===it?(ie!==Pn||te!==bn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",W)),x}function Ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=Y,this.getTextureUnits=Q,this.setTextureUnits=pe,this.setTexture2D=ne,this.setTexture2DArray=_e,this.setTexture3D=Ae,this.setTextureCube=de,this.rebindTextures=tn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ue,this.dispose=T}function lM(s,e){function t(n,i=qn){let a;const r=Ke.getTransfer(i);if(n===bn)return s.UNSIGNED_BYTE;if(n===sc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return s.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===tu)return s.BYTE;if(n===nu)return s.SHORT;if(n===ha)return s.UNSIGNED_SHORT;if(n===ic)return s.INT;if(n===Zn)return s.UNSIGNED_INT;if(n===Bn)return s.FLOAT;if(n===pn)return s.HALF_FLOAT;if(n===au)return s.ALPHA;if(n===ru)return s.RGB;if(n===Pn)return s.RGBA;if(n===Ai)return s.DEPTH_COMPONENT;if(n===Ei)return s.DEPTH_STENCIL;if(n===rc)return s.RED;if(n===oc)return s.RED_INTEGER;if(n===Yi)return s.RG;if(n===lc)return s.RG_INTEGER;if(n===cc)return s.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(r===it)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===fr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===fr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ol)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===ul||n===fl||n===pl||n===ml||n===xr||n===gl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===dl||n===ul)return r===it?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===fl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return a.COMPRESSED_R11_EAC;if(n===ml)return a.COMPRESSED_SIGNED_R11_EAC;if(n===xr)return a.COMPRESSED_RG11_EAC;if(n===gl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vl||n===yl||n===Ml||n===Sl||n===_l||n===bl||n===xl||n===wl||n===Tl||n===El||n===Al||n===Cl||n===Rl||n===Pl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===vl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Ll||n===Il)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Dl)return r===it?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===Ul||n===wr||n===Nl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===kl)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const cM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class dM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new bu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Vt({vertexShader:cM,fragmentShader:hM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uM extends Ki{constructor(e,t){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",m=new dM,g={},M=t.getContextAttributes();let b=null,_=null;const w=[],E=[],y=new Ie;let S=null,P=null;const C=new En;C.viewport=new xt;const D=new En;D.viewport=new xt;const L=[C,D],F=new _m;let I=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ne=w[$];return ne===void 0&&(ne=new yo,w[$]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function($){let ne=w[$];return ne===void 0&&(ne=new yo,w[$]=ne),ne.getGripSpace()},this.getHand=function($){let ne=w[$];return ne===void 0&&(ne=new yo,w[$]=ne),ne.getHandSpace()};function N($){const ne=E.indexOf($.inputSource);if(ne===-1)return;const _e=w[ne];_e!==void 0&&(_e.update($.inputSource,$.frame,c||r),_e.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",K);for(let $=0;$<w.length;$++){const ne=E[$];ne!==null&&(E[$]=null,w[$].disconnect(ne))}I=null,T=null,m.reset();for(const $ in g)delete g[$];if(e.setRenderTarget(b),f=null,u=null,d=null,i=null,_=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),P!==null){const $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){a=$,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",U),i.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ae=null,de=null;M.depth&&(de=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=M.stencil?Ei:Ai,Ae=M.stencil?Es:Zn);const Fe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Fe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new mn(u.textureWidth,u.textureHeight,{format:Pn,type:bn,depthTexture:new As(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const _e={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new mn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),xe.setContext(i),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K($){for(let ne=0;ne<$.removed.length;ne++){const _e=$.removed[ne],Ae=E.indexOf(_e);Ae>=0&&(E[Ae]=null,w[Ae].disconnect(_e))}for(let ne=0;ne<$.added.length;ne++){const _e=$.added[ne];let Ae=E.indexOf(_e);if(Ae===-1){for(let Fe=0;Fe<w.length;Fe++)if(Fe>=E.length){E.push(_e),Ae=Fe;break}else if(E[Fe]===null){E[Fe]=_e,Ae=Fe;break}if(Ae===-1)break}const de=w[Ae];de&&de.connect(_e)}}function O($,ne){ne===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ne.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ne=$.near,_e=$.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),F.near=D.near=C.near=ne,F.far=D.far=C.far=_e,(I!==F.near||T!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,T=F.far),F.layers.mask=$.layers.mask|6,C.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;const Ae=$.parent,de=F.cameras;O(F,Ae);for(let Fe=0;Fe<de.length;Fe++)O(de[Fe],Ae);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),Y($,F,Ae)};function Y($,ne,_e){_e===null?$.matrix.copy(ne.matrixWorld):($.matrix.copy(_e.matrixWorld),$.matrix.invert(),$.matrix.multiply(ne.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ua*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function($){return g[$]};let Q=null;function pe($,ne){if(h=ne.getViewerPose(c||r),p=ne,h!==null){const _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ae=!1;_e.length!==F.cameras.length&&(F.cameras.length=0,Ae=!0);for(let ke=0;ke<_e.length;ke++){const je=_e[ke];let at=null;if(f!==null)at=f.getViewport(je);else{const Lt=d.getViewSubImage(u,je);at=Lt.viewport,ke===0&&(e.setRenderTargetTextures(_,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(_))}let Xe=L[ke];Xe===void 0&&(Xe=new En,Xe.layers.enable(ke),Xe.viewport=new xt,L[ke]=Xe),Xe.matrix.fromArray(je.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(je.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(at.x,at.y,at.width,at.height),ke===0&&(F.matrix.copy(Xe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ae===!0&&F.cameras.push(Xe)}const de=i.enabledFeatures;if(de&&de.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const ke=d.getDepthInformation(_e[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,i.renderState)}if(de&&de.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let ke=0;ke<_e.length;ke++){const je=_e[ke].camera;if(je){let at=g[je];at||(at=new bu,g[je]=at);const Xe=d.getCameraImage(je);at.sourceTexture=Xe}}}}for(let _e=0;_e<w.length;_e++){const Ae=E[_e],de=w[_e];Ae!==null&&de!==void 0&&de.update(Ae,ne,c||r)}Q&&Q($,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}const xe=new Au;xe.setAnimationLoop(pe),this.setAnimationLoop=function($){Q=$},this.dispose=function(){}}}const fM=new lt,Fu=new Ge;Fu.set(-1,0,0,0,1,0,0,0,1);function pM(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,xu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,M,b,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),d(m,g)):g.isMeshPhongMaterial?(a(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(a(m,g),p(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),v(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ln&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ln&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=e.get(g),b=M.envMap,_=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(fM.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fu),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ln&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mM(s,e,t,n){let i={},a={};function r(M,b){const _=b.program;n.uniformBlockBinding(M,_,i[M.id])}function o(M,b){let _=i[M.id];_===void 0&&(p(M),_=l(M),i[M.id]=_,M.addEventListener("dispose",m));const w=b.program;n.updateUBOMapping(M,w);const E=e.render.frame;a[M.id]!==E&&(c(M),a[M.id]=E)}function l(M){const b=s.createBuffer(),_=M.__size,w=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,_,w),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(M){const b=i[M.id],_=M.uniforms,w=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,y=_.length;E<y;E++){const S=_[E];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)h(S[P],E,P,w);else h(S,E,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,b,_,w){if(u(M,b,_,w)===!0){const E=M.__offset,y=M.value;if(Array.isArray(y)){let S=0;for(let P=0;P<y.length;P++){const C=y[P],D=v(C,!0);d(C,M.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,M.__data)}}function d(M,b,_){typeof M=="number"||typeof M=="boolean"?b[_]=M:M.isMatrix3?(b[_]=M.elements[0],b[_+1]=M.elements[1],b[_+2]=M.elements[2],b[_+3]=0,b[_+4]=M.elements[3],b[_+5]=M.elements[4],b[_+6]=M.elements[5],b[_+7]=0,b[_+8]=M.elements[6],b[_+9]=M.elements[7],b[_+10]=M.elements[8],b[_+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-_),_):M.toArray(b,_)}function u(M,b,_,w){const E=M.value,y=b+"_"+_;if(Array.isArray(E)){w[y]===void 0&&(w[y]=[]);const S=w[y];let P=!1;for(let C=0;C<E.length;C++)f(E[C],S,C)===!0&&(P=!0);return P}return f(E,w,y)}function f(M,b,_){if(b[_]===void 0)return typeof M=="number"||typeof M=="boolean"?b[_]=M:ArrayBuffer.isView(M)?b[_]=M.slice():b[_]=M.clone(),!0;{const w=b[_];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return b[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function p(M){const b=M.uniforms;let _=0;const w=16;for(let y=0,S=b.length;y<S;y++){const P=Array.isArray(b[y])?b[y]:[b[y]];for(let C=0,D=P.length;C<D;C++){const L=P[C],F=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(b[y])||Array.isArray(L.value);let T=_;for(let U=0,K=F.length;U<K;U++){const O=F[U],Y=v(O,I),Q=_%w,pe=Q%Y.boundary,xe=Q+pe;_+=pe,xe!==0&&w-xe<Y.storage&&(_+=w-xe),U===0&&(T=_),_+=Y.storage}const N=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new N((_-T)/Float32Array.BYTES_PER_ELEMENT),L.__offset=T}}const E=_%w;return E>0&&(_+=w-E),M.__size=_,M.__cache={},this}function v(M,b){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(M){const b=M.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete a[b.id]}function g(){for(const M in i)s.deleteBuffer(i[M]);i={},a={}}return{bind:r,update:o,dispose:g}}const gM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hn=null;function vM(){return Hn===null&&(Hn=new Rr(gM,16,16,Yi,pn),Hn.name="DFG_LUT",Hn.minFilter=Wt,Hn.magFilter=Wt,Hn.wrapS=hi,Hn.wrapT=hi,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}class yM{constructor(e={}){const{canvas:t=x0(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=bn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const v=f,m=new Set([cc,lc,oc]),g=new Set([bn,Zn,ha,Es,sc,ac]),M=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const y=[],S=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let D=!1,L=null,F=null,I=null,T=null;this._outputColorSpace=gt;let N=0,U=0,K=null,O=-1,Y=null;const Q=new xt,pe=new xt;let xe=null;const $=new ve(0);let ne=0,_e=t.width,Ae=t.height,de=1,Fe=null,St=null;const ke=new xt(0,0,_e,Ae),je=new xt(0,0,_e,Ae);let at=!1;const Xe=new fa,Lt=new mc;let wt=!1,Yt=!1;const pt=new lt,gn=new z,Et=new xt,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tn=!1;function hn(){return K===null?de:1}let G=n;function dn(A,B){return t.getContext(A,B)}let ut,ot,ue,vt,De,Ne,R,x,W,ie,te,re,ce,J,j,oe,k,ee,Z,he,ae,le,Re;try{const A={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Kl}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",ye,!1),G===null){const B="webgl2";if(G=dn(B,A),G===null)throw dn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(A){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),et("WebGLRenderer: "+A.message),A}function He(){ut=new _v(G),ut.init(),ae=new lM(G,ut),ot=new hv(G,ut,e,ae),ue=new rM(G,ut),ot.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),F=G.createFramebuffer(),I=G.createFramebuffer(),T=G.createFramebuffer(),vt=new wv(G),De=new Yy,Ne=new oM(G,ut,ue,De,ot,ae,vt),R=new Sv(C),x=new Em(G),le=new lv(G,x),W=new bv(G,x,vt,le),ie=new Ev(G,W,x,le,vt),ee=new Tv(G,ot,Ne),j=new dv(De),te=new Xy(C,R,ut,ot,le,j),re=new pM(C,De),ce=new $y,J=new eM(ut),k=new ov(C,R,ue,ie,p,l),oe=new aM(C,ie,ot),Re=new mM(G,vt,ot,ue),Z=new cv(G,ut,vt),he=new xv(G,ut,vt),vt.programs=te.programs,C.capabilities=ot,C.extensions=ut,C.properties=De,C.renderLists=ce,C.shadowMap=oe,C.state=ue,C.info=vt}v!==bn&&(P=new Cv(v,t.width,t.height,o,i,a));const se=new uM(C,G);this.xr=se,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const A=ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(A){A!==void 0&&(de=A,this.setSize(_e,Ae,!1))},this.getSize=function(A){return A.set(_e,Ae)},this.setSize=function(A,B,q=!0){if(se.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=A,Ae=B,t.width=Math.floor(A*de),t.height=Math.floor(B*de),q===!0&&(t.style.width=A+"px",t.style.height=B+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(_e*de,Ae*de).floor()},this.setDrawingBufferSize=function(A,B,q){_e=A,Ae=B,de=q,t.width=Math.floor(A*q),t.height=Math.floor(B*q),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(v===bn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(ke)},this.setViewport=function(A,B,q,V){A.isVector4?ke.set(A.x,A.y,A.z,A.w):ke.set(A,B,q,V),ue.viewport(Q.copy(ke).multiplyScalar(hn()).round())},this.getScissor=function(A){return A.copy(je)},this.setScissor=function(A,B,q,V){A.isVector4?je.set(A.x,A.y,A.z,A.w):je.set(A,B,q,V),ue.scissor(pe.copy(je).multiplyScalar(hn()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(A){ue.setScissorTest(at=A)},this.setOpaqueSort=function(A){Fe=A},this.setTransparentSort=function(A){St=A},this.getClearColor=function(A){return A.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,q=!0){let V=0;if(A){let X=!1;if(K!==null){const me=K.texture.format;X=m.has(me)}if(X){const me=K.texture.type,we=g.has(me),fe=k.getClearColor(),Se=k.getClearAlpha(),Ce=fe.r,Oe=fe.g,qe=fe.b;we?(M[0]=Ce,M[1]=Oe,M[2]=qe,M[3]=Se,G.clearBufferuiv(G.COLOR,0,M)):(b[0]=Ce,b[1]=Oe,b[2]=qe,b[3]=Se,G.clearBufferiv(G.COLOR,0,b))}else V|=G.COLOR_BUFFER_BIT}B&&(V|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&G.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),k.dispose(),ce.dispose(),J.dispose(),Ne.dispose(),De.dispose(),R.dispose(),ie.dispose(),W.dispose(),le.dispose(),Re.dispose(),te.dispose(),se.dispose(),se.removeEventListener("sessionstart",Ec),se.removeEventListener("sessionend",Ac),Pi.stop()};function Le(A){A.preventDefault(),ih("WebGLRenderer: Context Lost."),D=!0}function ze(){ih("WebGLRenderer: Context Restored."),D=!1;const A=vt.autoReset,B=oe.enabled,q=oe.autoUpdate,V=oe.needsUpdate,X=oe.type;He(),vt.autoReset=A,oe.enabled=B,oe.autoUpdate=q,oe.needsUpdate=V,oe.type=X}function ye(A){et("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function rt(A){const B=A.target;B.removeEventListener("dispose",rt),Ot(B)}function Ot(A){gi(A),De.remove(A)}function gi(A){const B=De.get(A).programs;B!==void 0&&(B.forEach(function(q){te.releaseProgram(q)}),A.isShaderMaterial&&te.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,q,V,X,me){B===null&&(B=cn);const we=X.isMesh&&X.matrixWorld.determinantAffine()<0,fe=gf(A,B,q,V,X);ue.setMaterial(V,we);let Se=q.index,Ce=1;if(V.wireframe===!0){if(Se=W.getWireframeAttribute(q),Se===void 0)return;Ce=2}const Oe=q.drawRange,qe=q.attributes.position;let Te=Oe.start*Ce,$e=(Oe.start+Oe.count)*Ce;me!==null&&(Te=Math.max(Te,me.start*Ce),$e=Math.min($e,(me.start+me.count)*Ce)),Se!==null?(Te=Math.max(Te,0),$e=Math.min($e,Se.count)):qe!=null&&(Te=Math.max(Te,0),$e=Math.min($e,qe.count));const At=$e-Te;if(At<0||At===1/0)return;le.setup(X,V,fe,q,Se);let ft,ht=Z;if(Se!==null&&(ft=x.get(Se),ht=he,ht.setIndex(ft)),X.isMesh)V.wireframe===!0?(ue.setLineWidth(V.wireframeLinewidth*hn()),ht.setMode(G.LINES)):ht.setMode(G.TRIANGLES);else if(X.isLine){let Kt=V.linewidth;Kt===void 0&&(Kt=1),ue.setLineWidth(Kt*hn()),X.isLineSegments?ht.setMode(G.LINES):X.isLineLoop?ht.setMode(G.LINE_LOOP):ht.setMode(G.LINE_STRIP)}else X.isPoints?ht.setMode(G.POINTS):X.isSprite&&ht.setMode(G.TRIANGLES);if(X.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))ht.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Kt=X._multiDrawStarts,Ee=X._multiDrawCounts,nn=X._multiDrawCount,nt=Se?x.get(Se).bytesPerElement:1,Di=De.get(V).currentProgram.getUniforms();for(let Zt=0;Zt<nn;Zt++)Di.setValue(G,"_gl_DrawID",Zt),ht.render(Kt[Zt]/nt,Ee[Zt])}else if(X.isInstancedMesh)ht.renderInstances(Te,At,X.count);else if(q.isInstancedBufferGeometry){const Kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ee=Math.min(q.instanceCount,Kt);ht.renderInstances(Te,At,Ee)}else ht.render(Te,At)};function Tc(A,B,q,V){L!==null&&A.isNodeMaterial&&L.setObject(V,A),wt===!0&&j.setState(A,q,!1),A.transparent===!0&&A.side===kt&&A.forceSinglePass===!1?(A.side=ln,A.needsUpdate=!0,Ns(A,B,V),A.side=Xi,A.needsUpdate=!0,Ns(A,B,V),A.side=kt):Ns(A,B,V)}this.compile=function(A,B,q=null){q===null&&(q=A),L!==null&&L.renderStart(A,B,q),E=J.get(q),E.init(B),S.push(E),q.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),A!==q&&A.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),Yt=this.localClippingEnabled,wt=j.init(this.clippingPlanes,Yt),wt===!0&&j.setGlobalState(this.clippingPlanes,B),L!==null&&oe.render(E.state.shadowsArray,q,B);const V=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const me=X.material;if(me)if(Array.isArray(me))for(let we=0;we<me.length;we++){const fe=me[we];Tc(fe,q,B,X),V.add(fe)}else Tc(me,q,B,X),V.add(me)}),E=S.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(A,B,q=null){const V=this.compile(A,B,q);return new Promise(X=>{function me(){if(V.forEach(function(we){const Se=De.get(we).currentProgram;(Se===void 0||Se.isReady())&&V.delete(we)}),V.size===0){X(A);return}setTimeout(me,10)}ut.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Qr=null;function pf(A){Qr&&Qr(A)}function Ec(){Pi.stop()}function Ac(){Pi.start()}const Pi=new Au;Pi.setAnimationLoop(pf),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(A){Qr=A,se.setAnimationLoop(A),A===null?Pi.stop():Pi.start()},se.addEventListener("sessionstart",Ec),se.addEventListener("sessionend",Ac),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(A,B);const q=se.enabled===!0&&se.isPresenting===!0,V=P!==null&&(K===null||q)&&P.begin(C,K);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,B,K),E=J.get(A,S.length),E.init(B),E.state.textureUnits=Ne.getTextureUnits(),S.push(E),pt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Lt.setFromArrayCamera(B):Xe.setFromProjectionMatrix(pt,On,B.reversedDepth),Yt=this.localClippingEnabled,wt=j.init(this.clippingPlanes,Yt),w=ce.get(A,y.length),w.init(),y.push(w),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const we=C.xr.getDepthSensingMesh();we!==null&&jr(we,B,-1/0,C.sortObjects)}jr(A,B,0,C.sortObjects),w.finish(),L!==null&&L.updateLights(E.state.lightsArray),C.sortObjects===!0&&w.sort(Fe,St),tn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,tn&&k.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),wt===!0&&j.beginShadows();const X=E.state.shadowsArray;if(oe.render(X,A,B),wt===!0&&j.endShadows(),(V&&P.hasRenderPass())===!1){const we=w.opaque,fe=w.transmissive;if(E.setupLights(),B.isArrayCamera){const Se=B.cameras;if(fe.length>0)for(let Ce=0,Oe=Se.length;Ce<Oe;Ce++){const qe=Se[Ce];Rc(we,fe,A,qe)}tn&&k.render(A);for(let Ce=0,Oe=Se.length;Ce<Oe;Ce++){const qe=Se[Ce];Cc(w,A,qe,qe.viewport)}}else fe.length>0&&Rc(we,fe,A,B),tn&&k.render(A),Cc(w,A,B)}K!==null&&U===0&&(Ne.updateMultisampleRenderTarget(K),Ne.updateRenderTargetMipmap(K)),V&&P.end(C),A.isScene===!0&&A.onAfterRender(C,A,B),le.resetDefaultState(),O=-1,Y=null,S.pop(),S.length>0?(E=S[S.length-1],Ne.setTextureUnits(E.state.textureUnits),wt===!0&&j.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,L!==null&&L.renderEnd()};function jr(A,B,q,V){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const we=B.isArrayCamera?Lt:Xe;if(!A.frustumCulled||A.intersectsFrustum(we)){V&&Et.setFromMatrixPosition(A.matrixWorld).applyMatrix4(pt);const fe=ie.update(A),Se=A.material;Se.visible&&w.push(A,fe,Se,q,Et.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const we=B.isArrayCamera?Lt:Xe;if(!A.frustumCulled||A.intersectsFrustum(we)){const fe=ie.update(A),Se=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Et.copy(A.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Et.copy(fe.boundingSphere.center)),Et.applyMatrix4(A.matrixWorld).applyMatrix4(pt)),Array.isArray(Se)){const Ce=fe.groups;for(let Oe=0,qe=Ce.length;Oe<qe;Oe++){const Te=Ce[Oe],$e=Se[Te.materialIndex];$e&&$e.visible&&w.push(A,fe,$e,q,Et.z,Te,B)}}else Se.visible&&w.push(A,fe,Se,q,Et.z,null,B)}}}const me=A.children;for(let we=0,fe=me.length;we<fe;we++)jr(me[we],B,q,V)}function Cc(A,B,q,V){const{opaque:X,transmissive:me,transparent:we}=A;E.setupLightsView(q),wt===!0&&j.setGlobalState(C.clippingPlanes,q),V&&ue.viewport(Q.copy(V)),X.length>0&&xa(X,B,q),me.length>0&&xa(me,B,q),we.length>0&&xa(we,B,q),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Rc(A,B,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){const Te=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new mn(1,1,{generateMipmaps:!0,type:Te?pn:bn,minFilter:Rn,samples:Math.max(4,ot.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const me=E.state.transmissionRenderTarget[V.id],we=V.viewport||Q;me.setSize(we.z*C.transmissionResolutionScale,we.w*C.transmissionResolutionScale);const fe=C.getRenderTarget(),Se=C.getActiveCubeFace(),Ce=C.getActiveMipmapLevel();C.setRenderTarget(me),C.getClearColor($),ne=C.getClearAlpha(),ne<1&&C.setClearColor(16777215,.5),C.clear(),tn&&k.render(q);const Oe=C.toneMapping;C.toneMapping=ui;const qe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),wt===!0&&j.setGlobalState(C.clippingPlanes,V),xa(A,q,V),Ne.updateMultisampleRenderTarget(me),Ne.updateRenderTargetMipmap(me),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let $e=0,At=B.length;$e<At;$e++){const ft=B[$e],{object:ht,geometry:Kt,material:Ee,group:nn}=ft;if(Ee.side===kt&&ht.layers.test(V.layers)){const nt=Ee.side;Ee.side=ln,Ee.needsUpdate=!0,Pc(ht,q,V,Kt,Ee,nn),Ee.side=nt,Ee.needsUpdate=!0,Te=!0}}Te===!0&&(Ne.updateMultisampleRenderTarget(me),Ne.updateRenderTargetMipmap(me))}C.setRenderTarget(fe,Se,Ce),C.setClearColor($,ne),qe!==void 0&&(V.viewport=qe),C.toneMapping=Oe}function xa(A,B,q){const V=B.isScene===!0?B.overrideMaterial:null;for(let X=0,me=A.length;X<me;X++){const we=A[X],{object:fe,geometry:Se,group:Ce}=we;let Oe=we.material;Oe.allowOverride===!0&&V!==null&&(Oe=V),fe.layers.test(q.layers)&&Pc(fe,B,q,Se,Oe,Ce)}}function Pc(A,B,q,V,X,me){L!==null&&X.isNodeMaterial&&L.setObject(A,X),A.onBeforeRender(C,B,q,V,X,me),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(C,B,q,V,A,me),X.transparent===!0&&X.side===kt&&X.forceSinglePass===!1?(X.side=ln,X.needsUpdate=!0,C.renderBufferDirect(q,B,V,X,A,me),X.side=Xi,X.needsUpdate=!0,C.renderBufferDirect(q,B,V,X,A,me),X.side=kt):C.renderBufferDirect(q,B,V,X,A,me),A.onAfterRender(C,B,q,V,X,me)}function Dc(A){let B=0;for(const q of A)q.texture!==null&&B++;return B}function Ns(A,B,q){B.isScene!==!0&&(B=cn);const V=De.get(A),X=E.state.lights,me=E.state.shadowsArray,we=X.state.version,fe=te.getParameters(A,X.state,me,B,q,E.state.lightProbeGridArray),Se=te.getProgramCacheKey(fe);let Ce=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;const Oe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=R.get(A.envMap||V.environment,Oe),V.envMapRotation=V.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ce===void 0&&(A.addEventListener("dispose",rt),Ce=new Map,V.programs=Ce,V.programVariants=new Map);let qe=Ce.get(Se);if(qe!==void 0){if(V.currentProgram===qe&&V.lightsStateVersion===we)return Ic(A,fe),qe}else fe.uniforms=te.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,q,fe),A.onBeforeCompile(fe,C),qe=te.acquireProgram(fe,Se),Ce.set(Se,qe),V.uniforms=fe.uniforms;const Te=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Te.clippingPlanes=j.uniform),Ic(A,fe),V.needsLights=yf(A),V.lightsStateVersion=we,V.needsLights&&(Te.ambientLightColor.value=X.state.ambient,Te.lightProbe.value=X.state.probe,Te.sunLights.value=X.state.sun,Te.sunLightShadows.value=X.state.sunShadow,Te.directionalLights.value=X.state.directional,Te.directionalLightShadows.value=X.state.directionalShadow,Te.spotLights.value=X.state.spot,Te.spotLightShadows.value=X.state.spotShadow,Te.rectAreaLights.value=X.state.rectArea,Te.ltc_1.value=X.state.rectAreaLTC1,Te.ltc_2.value=X.state.rectAreaLTC2,Te.pointLights.value=X.state.point,Te.pointLightShadows.value=X.state.pointShadow,Te.hemisphereLights.value=X.state.hemi,Te.sunShadowMatrix.value=X.state.sunShadowMatrix,Te.sunShadowCascade.value=X.state.sunShadowCascade,Te.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Te.spotLightMatrix.value=X.state.spotLightMatrix,Te.spotLightMap.value=X.state.spotLightMap,Te.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=Dc(E.state.lightProbeGridArray),V.currentProgram=qe,V.uniformsList=null,qe}function mf(A,B,q,V,X){const me=De.get(A),we=me.currentProgram.id+","+V+","+X;let fe=me.programVariants.get(we);return fe===void 0?(fe=Ns(A,B,q),me.programVariants.set(we,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=V,me.toneMapping=X),fe}function Lc(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=yr.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Ic(A,B){const q=De.get(A);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function gf(A,B,q,V,X){B.isScene!==!0&&(B=cn),Ne.resetTextureUnits();const me=B.fog,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,fe=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ke.workingColorSpace,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ce=R.get(V.envMap||we,Se),Oe=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qe=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Te=!!q.morphAttributes.position,$e=!!q.morphAttributes.normal,At=!!q.morphAttributes.color;let ft=ui;V.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ft=C.toneMapping);const ht=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Kt=ht!==void 0?ht.length:0,Ee=De.get(V),nn=E.state.lights;if(wt===!0&&(Yt===!0||A!==Y)){const yt=A===Y&&V.id===O;j.setState(V,A,yt)}let nt=!1,Di=!1;V.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==nn.state.version||X.isBatchedMesh&&Ee.batching===!1||!X.isBatchedMesh&&Ee.batching===!0||X.isBatchedMesh&&Ee.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ee.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ee.instancing===!1||!X.isInstancedMesh&&Ee.instancing===!0||X.isSkinnedMesh&&Ee.skinning===!1||!X.isSkinnedMesh&&Ee.skinning===!0||X.isInstancedMesh&&Ee.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ee.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ee.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ee.instancingMorph===!1&&X.morphTexture!==null||Ee.envMap!==Ce||V.fog===!0&&Ee.fog!==me||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==j.numPlanes||Ee.numIntersection!==j.numIntersection)||Ee.vertexAlphas!==Oe||Ee.vertexTangents!==qe||Ee.morphTargets!==Te||Ee.morphNormals!==$e||Ee.morphColors!==At||Ee.morphTargetsCount!==Kt||Ee.numLightProbeGrids!==Dc(E.state.lightProbeGridArray)?nt=!0:(Ee.outputColorSpace!==fe||Ee.toneMapping!==ft)&&(Di=!0):(nt=!0,Ee.__version=V.version);let Zt=Ee.currentProgram;(nt===!0||Di===!0)&&(Zt=Di===!0?mf(V,B,X,fe,ft):Ns(V,B,X),L&&V.isNodeMaterial&&L.onUpdateProgram(V,Zt,Ee));let wa=!1,vi=!1,Li=!1;const Je=Zt.getUniforms(),qt=Ee.uniforms;if(ue.useProgram(Zt.program)&&(wa=!0,vi=!0,Li=!0),V.id!==O&&(O=V.id,vi=!0),wa||Y!==A){ue.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Je.setValue(G,"projectionMatrix",A.projectionMatrix),Je.setValue(G,"viewMatrix",A.matrixWorldInverse);const Gt=Je.map.cameraPosition;Gt!==void 0&&Gt.setValue(G,gn.setFromMatrixPosition(A.matrixWorld)),ot.logarithmicDepthBuffer&&Je.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Je.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,vi=!0,Li=!0)}if(Ee.needsLights&&(nn.state.sunShadowMap.length>0&&Je.setValue(G,"sunShadowMap",nn.state.sunShadowMap,Ne),nn.state.directionalShadowMap.length>0&&Je.setValue(G,"directionalShadowMap",nn.state.directionalShadowMap,Ne),nn.state.spotShadowMap.length>0&&Je.setValue(G,"spotShadowMap",nn.state.spotShadowMap,Ne),nn.state.pointShadowMap.length>0&&Je.setValue(G,"pointShadowMap",nn.state.pointShadowMap,Ne)),X.isSkinnedMesh){Je.setOptional(G,X,"bindMatrix"),Je.setOptional(G,X,"bindMatrixInverse");const yt=X.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),Je.setValue(G,"boneTexture",yt.boneTexture,Ne))}X.isBatchedMesh&&(Je.setOptional(G,X,"batchingTexture"),Je.setValue(G,"batchingTexture",X._matricesTexture,Ne),Je.setOptional(G,X,"batchingIdTexture"),Je.setValue(G,"batchingIdTexture",X._indirectTexture,Ne),Je.setOptional(G,X,"batchingColorTexture"),X._colorsTexture!==null&&Je.setValue(G,"batchingColorTexture",X._colorsTexture,Ne));const Ln=q.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ee.update(X,q,Zt),(vi||Ee.receiveShadow!==X.receiveShadow)&&(Ee.receiveShadow=X.receiveShadow,Je.setValue(G,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&(qt.envMapIntensity.value=B.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=vM()),vi){if(Je.setValue(G,"toneMappingExposure",C.toneMappingExposure),Ee.needsLights&&vf(qt,Li),me&&V.fog===!0&&re.refreshFogUniforms(qt,me),re.refreshMaterialUniforms(qt,V,de,Ae,E.state.transmissionRenderTarget[A.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const yt=_;let Gt=0;for(const Qn of E.state.lightProbeGridArray)Qn.texture!==null&&(yt.textures[Gt]=Qn.texture,yt.min[Gt]=Qn.boundingBox.min,yt.max[Gt]=Qn.boundingBox.max,yt.resolution[Gt]=Qn.resolution,Gt++);for(const Qn in yt)yt[Qn].length=Gt;qt.probesSH.value=yt.textures,qt.probesMin.value=yt.min,qt.probesMax.value=yt.max,qt.probesResolution.value=yt.resolution}yr.upload(G,Lc(Ee),qt,Ne)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(yr.upload(G,Lc(Ee),qt,Ne),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Je.setValue(G,"center",X.center),Je.setValue(G,"modelViewMatrix",X.modelViewMatrix),Je.setValue(G,"normalMatrix",X.normalMatrix),Je.setValue(G,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){const yt=V.uniformsGroups;for(let Gt=0,Qn=yt.length;Gt<Qn;Gt++){const Uc=yt[Gt];Re.update(Uc,Zt),Re.bind(Uc,Zt)}}return Zt}function vf(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function yf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,B,q){const V=De.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),De.get(A.texture).__webglTexture=B,De.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const q=De.get(A);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,q=0){K=A,N=B,U=q;let V=null,X=!1,me=!1;if(A){const fe=De.get(A);if(fe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(G.FRAMEBUFFER,fe.__webglFramebuffer),Q.copy(A.viewport),pe.copy(A.scissor),xe=A.scissorTest,ue.viewport(Q),ue.scissor(pe),ue.setScissorTest(xe),O=-1;return}else if(fe.__webglFramebuffer===void 0)Ne.setupRenderTarget(A);else if(fe.__hasExternalTextures)Ne.rebindTextures(A,De.get(A.texture).__webglTexture,De.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Oe=A.depthTexture;if(fe.__boundDepthTexture!==Oe){if(Oe!==null&&De.has(Oe)&&(A.width!==Oe.image.width||A.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(A)}}const Se=A.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(me=!0);const Ce=De.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ce[B])?V=Ce[B][q]:V=Ce[B],X=!0):A.samples>0&&Ne.useMultisampledRTT(A)===!1?V=De.get(A).__webglMultisampledFramebuffer:Array.isArray(Ce)?V=Ce[q]:V=Ce,Q.copy(A.viewport),pe.copy(A.scissor),xe=A.scissorTest}else Q.copy(ke).multiplyScalar(de).floor(),pe.copy(je).multiplyScalar(de).floor(),xe=at;if(q!==0&&(V=F),ue.bindFramebuffer(G.FRAMEBUFFER,V)&&ue.drawBuffers(A,V),ue.viewport(Q),ue.scissor(pe),ue.setScissorTest(xe),X){const fe=De.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,fe.__webglTexture,q)}else if(me){const fe=B;for(let Se=0;Se<A.textures.length;Se++){const Ce=De.get(A.textures[Se]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Se,Ce.__webglTexture,q,fe)}}else if(A!==null&&q!==0){const fe=De.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,fe.__webglTexture,q)}O=-1};function kc(A){const B=De.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=ot.textureFormatReadable(A.format),B.__typeReadable=ot.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,q,V,X,me,we,fe=0){if(!(A&&A.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we],Array.isArray(Se)&&(Se=Se[0])),Se){ue.bindFramebuffer(G.FRAMEBUFFER,Se);try{const Ce=A.textures[fe],Oe=Ce.format,qe=Ce.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+fe);const Te=kc(Ce);if(Te.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-V&&q>=0&&q<=A.height-X&&G.readPixels(B,q,V,X,ae.convert(Oe),ae.convert(qe),me)}finally{const Ce=K!==null?De.get(K).__webglFramebuffer:null;ue.bindFramebuffer(G.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(A,B,q,V,X,me,we,fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we],Array.isArray(Se)&&(Se=Se[0])),Se)if(B>=0&&B<=A.width-V&&q>=0&&q<=A.height-X){ue.bindFramebuffer(G.FRAMEBUFFER,Se);const Ce=A.textures[fe],Oe=Ce.format,qe=Ce.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+fe);const Te=kc(Ce);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,$e),G.bufferData(G.PIXEL_PACK_BUFFER,me.byteLength,G.STREAM_READ),G.readPixels(B,q,V,X,ae.convert(Oe),ae.convert(qe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const At=K!==null?De.get(K).__webglFramebuffer:null;ue.bindFramebuffer(G.FRAMEBUFFER,At);const ft=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await w0(G,ft,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,$e),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,me),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer($e),G.deleteSync(ft),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,q=0){const V=Math.pow(2,-q),X=Math.floor(A.image.width*V),me=Math.floor(A.image.height*V),we=B!==null?B.x:0,fe=B!==null?B.y:0;Ne.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,q,0,0,we,fe,X,me),ue.unbindTexture()},this.copyTextureToTexture=function(A,B,q=null,V=null,X=0,me=0){let we,fe,Se,Ce,Oe,qe,Te,$e,At;const ft=A.isCompressedTexture?A.mipmaps[me]:A.image;if(q!==null)we=q.max.x-q.min.x,fe=q.max.y-q.min.y,Se=q.isBox3?q.max.z-q.min.z:1,Ce=q.min.x,Oe=q.min.y,qe=q.isBox3?q.min.z:0;else{const Je=Math.pow(2,-X);we=Math.floor(ft.width*Je),fe=Math.floor(ft.height*Je),A.isDataArrayTexture?Se=ft.depth:A.isData3DTexture?Se=Math.floor(ft.depth*Je):Se=1,Ce=0,Oe=0,qe=0}V!==null?(Te=V.x,$e=V.y,At=V.z):(Te=0,$e=0,At=0);const ht=ae.convert(B.format),Kt=ae.convert(B.type);let Ee;B.isData3DTexture?(Ne.setTexture3D(B,0),Ee=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ne.setTexture2DArray(B,0),Ee=G.TEXTURE_2D_ARRAY):(Ne.setTexture2D(B,0),Ee=G.TEXTURE_2D),ue.activeTexture(G.TEXTURE0),ue.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),ue.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ue.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);const nn=ue.getParameter(G.UNPACK_ROW_LENGTH),nt=ue.getParameter(G.UNPACK_IMAGE_HEIGHT),Di=ue.getParameter(G.UNPACK_SKIP_PIXELS),Zt=ue.getParameter(G.UNPACK_SKIP_ROWS),wa=ue.getParameter(G.UNPACK_SKIP_IMAGES);ue.pixelStorei(G.UNPACK_ROW_LENGTH,ft.width),ue.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ft.height),ue.pixelStorei(G.UNPACK_SKIP_PIXELS,Ce),ue.pixelStorei(G.UNPACK_SKIP_ROWS,Oe),ue.pixelStorei(G.UNPACK_SKIP_IMAGES,qe);const vi=A.isDataArrayTexture||A.isData3DTexture,Li=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const Je=De.get(A),qt=De.get(B),Ln=De.get(Je.__renderTarget),yt=De.get(qt.__renderTarget);ue.bindFramebuffer(G.READ_FRAMEBUFFER,Ln.__webglFramebuffer),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Gt=0;Gt<Se;Gt++)vi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,De.get(A).__webglTexture,X,qe+Gt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,De.get(B).__webglTexture,me,At+Gt)),G.blitFramebuffer(Ce,Oe,Ce+we,Oe+fe,Te,$e,Te+we,$e+fe,G.DEPTH_BUFFER_BIT,G.NEAREST);ue.bindFramebuffer(G.READ_FRAMEBUFFER,null),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||De.has(A)){const Je=De.get(A),qt=De.get(B);ue.bindFramebuffer(G.READ_FRAMEBUFFER,I),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,T);for(let Ln=0;Ln<Se;Ln++)vi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Je.__webglTexture,X,qe+Ln):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Je.__webglTexture,X),Li?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qt.__webglTexture,me,At+Ln):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,qt.__webglTexture,me),X!==0?G.blitFramebuffer(Ce,Oe,Ce+we,Oe+fe,Te,$e,Te+we,$e+fe,G.COLOR_BUFFER_BIT,G.NEAREST):Li?G.copyTexSubImage3D(Ee,me,Te,$e,At+Ln,Ce,Oe,we,fe):G.copyTexSubImage2D(Ee,me,Te,$e,Ce,Oe,we,fe);ue.bindFramebuffer(G.READ_FRAMEBUFFER,null),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Li?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Ee,me,Te,$e,At,we,fe,Se,ht,Kt,ft.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(Ee,me,Te,$e,At,we,fe,Se,ht,ft.data):G.texSubImage3D(Ee,me,Te,$e,At,we,fe,Se,ht,Kt,ft):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,me,Te,$e,we,fe,ht,Kt,ft.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,me,Te,$e,ft.width,ft.height,ht,ft.data):G.texSubImage2D(G.TEXTURE_2D,me,Te,$e,we,fe,ht,Kt,ft);ue.pixelStorei(G.UNPACK_ROW_LENGTH,nn),ue.pixelStorei(G.UNPACK_IMAGE_HEIGHT,nt),ue.pixelStorei(G.UNPACK_SKIP_PIXELS,Di),ue.pixelStorei(G.UNPACK_SKIP_ROWS,Zt),ue.pixelStorei(G.UNPACK_SKIP_IMAGES,wa),me===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&G.generateMipmap(Ee),ue.unbindTexture()},this.initRenderTarget=function(A){De.get(A).__webglFramebuffer===void 0&&Ne.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ne.setTextureCube(A,0):A.isData3DTexture?Ne.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ne.setTexture2DArray(A,0):Ne.setTexture2D(A,0),ue.unbindTexture()},this.resetState=function(){N=0,U=0,K=null,ue.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}class MM extends gu{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Dn;e.deleteAttribute("uv");const t=new oi({side:ln}),n=new oi,i=new Mm(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const a=new Pe(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new ea(e,n,6),o=new Tt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);const l=new Pe(e,ps(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new Pe(e,ps(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new Pe(e,ps(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const d=new Pe(e,ps(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const u=new Pe(e,ps(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const f=new Pe(e,ps(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ps(s){return new pm({color:0,emissive:16777215,emissiveIntensity:s})}const Mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ks{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const SM=new Sc(-1,1,1,-1,0,1);class _M extends Nt{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}}const bM=new _M;class bc{constructor(e){this._mesh=new Pe(bM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,SM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Bu extends ks{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pa.clone(e.uniforms),this.material=new Vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new bc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class id extends ks{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class xM extends ks{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class wM{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ie);this._width=n.width,this._height=n.height,t=new mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bu(Mr),this.copyPass.material.blending=Vi,this.timer=new bm}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}id!==void 0&&(r instanceof id?n=!0:r instanceof xM&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Ja={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class TM extends ks{constructor(){super(),this.isOutputPass=!0,this.uniforms=pa.clone(Ja.uniforms),this.material=new wu({name:Ja.name,uniforms:this.uniforms,vertexShader:Ja.vertexShader,fragmentShader:Ja.fragmentShader}),this._fsQuad=new bc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ke.getTransfer(this._outputColorSpace)===it&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Jl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ql?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===tc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===nc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ec&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class EM extends ks{constructor(e,t,n=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ve}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}}const AM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ve(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Rs extends ks{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Ie(e.x,e.y):new Ie(256,256),this.clearColor=new ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new mn(a,r,{type:pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new mn(a,r,{type:pn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new mn(a,r,{type:pn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),r=Math.round(r/2)}const o=AM;this.highPassUniforms=pa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Vt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ie(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pa.clone(Mr.uniforms),this.blendMaterial=new Vt({uniforms:this.copyUniforms,vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader,premultipliedAlpha:!0,blending:It,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ve,this._oldClearAlpha=1,this._basic=new st,this._fsQuad=new bc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,i),this.renderTargetsVertical[a].setSize(n,i),this.separableBlurMaterials[a].uniforms.invSize.value=new Ie(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Rs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Rs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);const i=[],a=[];for(let r=1;r<e;r+=2){const o=t[r],l=r+1<e?t[r+1]:0,c=o+l;i.push((r*o+(r+1)*l)/c),a.push(c)}return new Vt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ie(.5,.5)},direction:{value:new Ie(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:a}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Rs.BlurDirectionX=new Ie(1,0);Rs.BlurDirectionY=new Ie(0,1);const CM={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ie(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},Ve=.04,Qa=H*.5*Ve,ja=be*.5*Ve;function Rt(s){return(s-H*.5)*Ve}function bt(s){return(s-be*.5)*Ve}function RM(s){return s/Ve+H*.5}function sd(s){return s/Ve+be*.5}function Pt(s,e,t){return s===void 0||t>=.999?e:s+(e-s)*t}const ad=[new z(-Qa,0,-ja),new z(Qa,0,-ja),new z(-Qa,0,ja),new z(Qa,0,ja)],Fo=new z;function PM(s,e=44,t=70){const n=Mn.degToRad(t),i=Math.cos(n),a=Math.sin(n),r=.65;s.fov=e,s.updateProjectionMatrix();let o=24,l=140;for(let h=0;h<20;h++){const d=(o+l)*.5;s.position.set(0,d*a,r+d*i),s.lookAt(0,0,r),s.updateMatrixWorld(!0);let u=!0;for(let f=0;f<ad.length;f++)if(Fo.copy(ad[f]).project(s),Math.abs(Fo.x)>.985||Math.abs(Fo.y)>.985){u=!1;break}u?l=d:o=d}const c=l;return{camY:c*a,camZ:r+c*i,lookZ:r}}const rd=240,Ou=1.85,od=600,ld=96,cd=280,er=64,hd=72,dd=96,ud=32,fd=12,pd=18,Bo=520;function Gu(s){return Math.max(.36,s.radius*Ve*1.55)}function xi(s,e,t){return s<e?e:s>t?t:s}function DM(){return new Vt({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 vUv;
      varying vec3 vCol;
      void main() {
        vUv = uv;
        #ifdef USE_INSTANCING_COLOR
          vCol = instanceColor;
        #else
          vCol = vec3(1.0, 0.18, 0.39);
        #endif
        vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying vec3 vCol;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;

        vec3 rim = vec3(.009, .002, .016);
        float edge = 1. - smoothstep(.78, .88, r);
        float alpha = max(edge, .24 * (1. - smoothstep(.8, 1., r)));
        vec3 col = mix(vCol * .65, rim, edge);
        col = mix(col, vCol * 1.14, 1. - smoothstep(.54, .63, r));
        col = mix(col, vec3(1.1, 1.07, 1.04), 1. - smoothstep(.22, .35, r));
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function md(s){const e={uTime:{value:0},uAlpha:{value:1},uOverload:{value:0}};return{material:new Vt({uniforms:e,transparent:!0,depthWrite:!1,blending:It,side:kt,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      uniform float uOverload;
      varying vec2 vUv;

      void main() {
        float x = abs(vUv.x * 2.0 - 1.0); // 0=中心轴, 1=外缘
        float y = vUv.y;

        // 高速向上推进的等离子流纹噪声
        float flow1 = sin(y * 34.0 - uTime * 36.0 + sin(x * 8.0) * 1.4) * 0.5 + 0.5;
        float flow2 = sin(y * 62.0 - uTime * 54.0 - x * 12.0) * 0.5 + 0.5;
        float plasma = 0.78 + 0.22 * (flow1 * 0.6 + flow2 * 0.4);

        // 柔和纵向端头淡出，避免硬切边缘
        float endFade = smoothstep(0.0, 0.04, y) * smoothstep(1.0, 0.96, y);

        float outerSheath = exp(-x * x * 4.8);
        float midBeam = exp(-x * x * 19.5);
        float innerCore = exp(-x * x * 82.0);

        // 两侧精致 RGB 紫/青色散折射边沿
        float leftChroma = exp(-pow((vUv.x - 0.26) * 9.0, 2.0));
        float rightChroma = exp(-pow((vUv.x - 0.74) * 9.0, 2.0));

        // 严格校准 HDR 线性亮度：深紫蓝外晕 + 高饱和电青主层 + 锐利纤细白芯，清晰震撼且 Boss 完整可见
        vec3 outerCol = ${s?"vec3(0.42, 0.12, 0.88)":"vec3(0.48, 0.14, 0.84)"};
        vec3 midCol = ${s?"vec3(0.06, 0.68, 1.06)":"vec3(0.45, 0.32, 1.02)"};
        vec3 coreCol = vec3(0.86, 1.00, 1.12);

        vec3 col = outerCol * outerSheath * 0.52 * plasma
                 + midCol * midBeam * (0.64 + uOverload * 0.12) * plasma
                 + coreCol * innerCore * ${s?"0.84":"0.78"};

        col += vec3(0.76, 0.14, 0.56) * leftChroma * 0.38;
        col += vec3(0.08, 0.74, 0.92) * rightChroma * 0.38;

        float alpha = clamp((outerSheath * 0.42 + midBeam * 0.46 + innerCore * 0.62) * endFade * uAlpha, 0.0, 0.78);
        gl_FragColor = vec4(col * uAlpha * endFade, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),uniforms:e}}class LM{group=new An;playerBulletMesh;enemyBulletOrbMesh;pickupMesh;sparkMesh;ringMesh;smokeMesh;debrisMesh;telegraphMesh;stormDroneMesh;playerLaserMesh;playerLaserUniforms;orbitalBeamMesh;orbitalBeamUniforms;beamFlareMesh;beamChargeRing;hitboxOuterMesh;hitboxCoreMesh;leftContrail=[];rightContrail=[];contrailGeo;contrailPosArr;contrailColArr;contrailMesh;lastPhase="title";arcGeo;arcPosArr;arcColArr;arcLines;arcVertexCursor=0;dummy=new Tt;tmpColor=new ve;disposables=[];constructor(e){const t=new ta(1,20).rotateX(-Math.PI*.5),n=new st({color:7990783,toneMapped:!1});this.playerBulletMesh=this.makeInstanced(t,n,rd,6);const i=new en(1,1);i.rotateX(-Math.PI*.5);const a=DM();this.enemyBulletOrbMesh=this.makeInstanced(i,a,od,30),this.enemyBulletOrbMesh.setColorAt(0,new ve("#ff2e63"));const r=new Ir(.48,0),o=new st({color:16777215,toneMapped:!1});this.pickupMesh=this.makeInstanced(r,o,ld,8),this.pickupMesh.setColorAt(0,new ve("#34f59a"));const l=new en(1,1);l.rotateX(-Math.PI*.5);const c=new st({map:e.softGlow,color:16777215,transparent:!0,opacity:.76,blending:It,depthWrite:!1,toneMapped:!1});this.sparkMesh=this.makeInstanced(l,c,cd,12),this.sparkMesh.setColorAt(0,new ve("#ff9244"));const h=new vc(.76,1,28);h.rotateX(-Math.PI*.5);const d=new st({color:16777215,transparent:!0,opacity:.82,blending:It,depthWrite:!1,side:kt,toneMapped:!1});this.ringMesh=this.makeInstanced(h,d,er,13),this.ringMesh.setColorAt(0,new ve("#56dcf8"));const u=new en(1,1);u.rotateX(-Math.PI*.5);const f=new st({map:e.smoke,color:16777215,transparent:!0,opacity:.68,depthWrite:!1});this.smokeMesh=this.makeInstanced(u,f,hd,7);const p=new yc(.42,0),v=new oi({color:new ve(5398644),metalness:.82,roughness:.34,emissive:new ve(8925198),emissiveIntensity:.65});this.debrisMesh=this.makeInstanced(p,v,dd,9);const m=new en(1,1);m.rotateX(-Math.PI*.5);const g=new st({color:new ve(1.45,.24,.42),transparent:!0,opacity:.36,blending:It,depthWrite:!1,toneMapped:!1});this.telegraphMesh=this.makeInstanced(m,g,ud,3);const M=new Ir(.4,0),b=new st({color:new ve(.55,1.48,1.75),toneMapped:!1});this.stormDroneMesh=this.makeInstanced(M,b,fd,10);const _=new en(1,1);_.rotateX(-Math.PI*.5);const w=md(!1);this.playerLaserUniforms=w.uniforms,this.playerLaserMesh=new Pe(_,w.material),this.playerLaserMesh.visible=!1,this.playerLaserMesh.renderOrder=11,this.group.add(this.playerLaserMesh);const E=md(!0);this.orbitalBeamUniforms=E.uniforms,this.orbitalBeamMesh=new Pe(_,E.material),this.orbitalBeamMesh.visible=!1,this.orbitalBeamMesh.renderOrder=15,this.group.add(this.orbitalBeamMesh);const y=new st({map:e.softGlow,color:new ve(.36,.88,1.06),transparent:!0,opacity:.72,blending:It,depthWrite:!1,toneMapped:!1});this.beamFlareMesh=new Pe(_,y),this.beamFlareMesh.visible=!1,this.beamFlareMesh.renderOrder=16,this.group.add(this.beamFlareMesh);const S=new st({color:new ve(.55,1.42,1.65),transparent:!0,opacity:.8,blending:It,depthWrite:!1,side:kt,toneMapped:!1});this.beamChargeRing=new Pe(h,S),this.beamChargeRing.visible=!1,this.beamChargeRing.renderOrder=16,this.group.add(this.beamChargeRing);const P=new ta(.24,16);P.rotateX(-Math.PI*.5);const C=new st({color:new ve(731718),transparent:!0,opacity:.85,depthTest:!1,depthWrite:!1});this.hitboxOuterMesh=new Pe(P,C),this.hitboxOuterMesh.renderOrder=34,this.group.add(this.hitboxOuterMesh);const D=new ta(.14,14);D.rotateX(-Math.PI*.5);const L=new st({color:new ve(.75,1.25,1.38),depthTest:!1,depthWrite:!1,toneMapped:!1});this.hitboxCoreMesh=new Pe(D,L),this.hitboxCoreMesh.renderOrder=35,this.group.add(this.hitboxCoreMesh);const I=(pd-1)*2*6;this.contrailPosArr=new Float32Array(I*3),this.contrailColArr=new Float32Array(I*4),this.contrailGeo=new Nt,this.contrailGeo.setAttribute("position",new fn(this.contrailPosArr,3)),this.contrailGeo.setAttribute("color",new fn(this.contrailColArr,4)),this.contrailGeo.setDrawRange(0,0);const T=new st({vertexColors:!0,transparent:!0,depthWrite:!1,blending:It,side:kt});this.contrailMesh=new Pe(this.contrailGeo,T),this.contrailMesh.frustumCulled=!1,this.contrailMesh.renderOrder=8,this.group.add(this.contrailMesh),this.arcPosArr=new Float32Array(Bo*2*3),this.arcColArr=new Float32Array(Bo*2*3),this.arcGeo=new Nt,this.arcGeo.setAttribute("position",new fn(this.arcPosArr,3)),this.arcGeo.setAttribute("color",new fn(this.arcColArr,3)),this.arcGeo.setDrawRange(0,0);const N=new Mu({vertexColors:!0,transparent:!0,opacity:.92,blending:It,depthWrite:!1,toneMapped:!1});this.arcLines=new hm(this.arcGeo,N),this.arcLines.frustumCulled=!1,this.arcLines.renderOrder=18,this.group.add(this.arcLines),this.disposables.push(_,w.material,E.material,y,S,P,C,D,L,this.contrailGeo,T,this.arcGeo,N)}makeInstanced(e,t,n,i){const a=new ea(e,t,n);return a.count=0,a.frustumCulled=!1,a.renderOrder=i,this.group.add(a),this.disposables.push(e,t),a}pushArcSegment(e,t,n,i,a,r,o,l,c){if(this.arcVertexCursor>>1>=Bo)return;const d=this.arcVertexCursor*3;this.arcPosArr[d]=e,this.arcPosArr[d+1]=t,this.arcPosArr[d+2]=n,this.arcPosArr[d+3]=i,this.arcPosArr[d+4]=a,this.arcPosArr[d+5]=r,this.arcColArr[d]=o,this.arcColArr[d+1]=l,this.arcColArr[d+2]=c,this.arcColArr[d+3]=o,this.arcColArr[d+4]=l,this.arcColArr[d+5]=c,this.arcVertexCursor+=2}addOrganicArc3D(e,t,n,i,a,r,o,l,c,h,d,u,f){const p=i-e,v=r-n,m=Math.hypot(p,v);if(m<.08||o<2)return;const g=-v/m,M=p/m,b=y=>{const S=Math.sin(y*127.1+c*311.7)*43758.5453;return(S-Math.floor(S))*2-1};let _=e,w=t,E=n;for(let y=1;y<=o;y++){const S=y/o,P=Math.sin(S*Math.PI),C=y===o?0:b(y*19.3)*l*(.35+.65*P),D=y===o?0:b(y*37.7)*l*.25*P,L=e+p*S+g*C,F=t+(a-t)*S+D,I=n+v*S+M*C;if(this.pushArcSegment(_,w,E,L,F,I,h,d,u),f&&y>1&&y<o-1&&(y===Math.floor(o*.35)||y===Math.floor(o*.72))){const T=b(y*53.1)>=0?1:-1,N=Math.min(1.6,Math.max(.45,l*1.45)),U=p/m,K=v/m,O=L+(U*.35+g*T*.85)*N*.55,Y=I+(K*.35+M*T*.85)*N*.55,Q=O+(U*.55+g*T*.7)*N*.55,pe=Y+(K*.55+M*T*.7)*N*.55;this.pushArcSegment(L,F,I,O,F+.05,Y,h*.82,d*.82,u*.88),this.pushArcSegment(O,F+.05,Y,Q,F+.08,pe,h*.62,d*.62,u*.72)}_=L,w=F,E=I}}updateWingtipContrails(e,t,n,i,a,r,o){e.phase!==this.lastPhase&&((e.phase==="playing"||e.phase==="title")&&(this.leftContrail.length=0,this.rightContrail.length=0),this.lastPhase=e.phase);const l=(e.stage.scrollSpeed*1.55+105)*Ve*t,c=f=>{let p=0;for(let v=0;v<f.length;v++){const m=f[v];m.z+=l,m.alpha-=t*3.1,m.alpha>.015&&(f[p++]=m)}f.length=p};c(this.leftContrail),c(this.rightContrail);const h=e.player;if(h.alive||e.phase==="title"){const f=xi(Math.max(Math.abs(h.vx)/240,Math.abs(h.roll)/.55)*.88+.14,0,1),p=Math.cos(a),v=Math.sin(a),m=.24,g=(M,b)=>{const _=b*r,w=n+_*p,E=m+_*v,y=i+o;M.push({x:w,y:E,z:y,alpha:.44*f}),M.length>pd&&M.shift()};g(this.leftContrail,-1),g(this.rightContrail,1)}let d=0;const u=f=>{if(!(f.length<2))for(let p=1;p<f.length;p++){const v=f[p-1],m=f[p],g=(p-1)/(f.length-1),M=p/(f.length-1),b=.018+g*.045,_=.018+M*.045,w=v.alpha*g,E=m.alpha*M,y=(S,P,C,D)=>{const L=d*3,F=d*4;this.contrailPosArr[L]=S,this.contrailPosArr[L+1]=P,this.contrailPosArr[L+2]=C,this.contrailColArr[F]=.86,this.contrailColArr[F+1]=.96,this.contrailColArr[F+2]=1,this.contrailColArr[F+3]=D,d++};y(v.x-b,v.y,v.z,w),y(v.x+b,v.y,v.z,w),y(m.x-_,m.y,m.z,E),y(v.x+b,v.y,v.z,w),y(m.x+_,m.y,m.z,E),y(m.x-_,m.y,m.z,E)}};u(this.leftContrail),u(this.rightContrail),this.contrailGeo.setDrawRange(0,d),d>0&&(this.contrailGeo.attributes.position.needsUpdate=!0,this.contrailGeo.attributes.color.needsUpdate=!0)}update(e,t,n,i,a,r,o,l,c){const h=this.dummy,d=this.tmpColor;this.arcVertexCursor=0,this.updateWingtipContrails(e,i,a,r,o,l,c);let u=0;for(let y=0;y<e.playerBullets.length&&u<rd;y++){const S=e.playerBullets[y],P=Rt(Pt(S.prevX,S.x,n)),C=bt(Pt(S.prevY,S.y,n));h.position.set(P,.36,C),h.rotation.set(0,0,0),h.scale.setScalar(Math.max(4,S.radius)*Ve*.9),h.updateMatrix(),this.playerBulletMesh.setMatrixAt(u,h.matrix),u++}this.playerBulletMesh.count=u,u>0&&(this.playerBulletMesh.instanceMatrix.needsUpdate=!0);let f=0;for(let y=0;y<e.enemyBullets.length&&f<od;y++){const S=e.enemyBullets[y],P=Rt(Pt(S.prevX,S.x,n)),C=bt(Pt(S.prevY,S.y,n)),D=Gu(S);h.position.set(P,Ou,C),h.rotation.set(0,0,0),h.scale.setScalar(D*2),h.updateMatrix(),this.enemyBulletOrbMesh.setMatrixAt(f,h.matrix),d.set(S.radius>=8?"#ff8a24":"#ff2946"),this.enemyBulletOrbMesh.setColorAt(f,d),f++}this.enemyBulletOrbMesh.count=f,f>0&&(this.enemyBulletOrbMesh.instanceMatrix.needsUpdate=!0,this.enemyBulletOrbMesh.instanceColor&&(this.enemyBulletOrbMesh.instanceColor.needsUpdate=!0));let p=0;for(let y=0;y<e.pickups.length&&p<ld;y++){const S=e.pickups[y],P=Rt(Pt(S.prevX,S.x,n)),C=bt(Pt(S.prevY,S.y,n)),D=.88+.12*Math.sin(e.time*7+S.id),L=(S.kind==="score_gem"?.72:1)*D;h.position.set(P,.65,C),h.rotation.set(e.time*1.4,e.time*2.4+S.id,0),h.scale.setScalar(L),h.updateMatrix(),this.pickupMesh.setMatrixAt(p,h.matrix),S.kind==="score_gem"?d.setRGB(.22,1.18,.62):S.kind==="energy"?d.setRGB(.25,1.18,1.45):S.kind==="power_up"?d.setRGB(1.45,1.15,.25):S.kind==="heal"?d.setRGB(.26,1.32,.68):S.kind==="weapon_laser"?d.setRGB(1.05,.48,1.52):S.kind==="weapon_missile"?d.setRGB(1.48,.7,.22):d.setRGB(.32,1.25,1.55),this.pickupMesh.setColorAt(p,d),p++}this.pickupMesh.count=p,p>0&&(this.pickupMesh.instanceMatrix.needsUpdate=!0,this.pickupMesh.instanceColor&&(this.pickupMesh.instanceColor.needsUpdate=!0));for(let y=0;y<e.enemies.length;y++){const S=e.enemies[y];if(S.turrets.length===0)continue;const P=Pt(S.prevX,S.x,n),C=Pt(S.prevY,S.y,n),D=S.isBoss?.88:.64;for(let L=0;L<S.turrets.length;L++){const F=S.turrets[L];if(!F.destroyed)continue;const I=P+F.offsetX,T=C+F.offsetY;if(e.phase==="playing"&&e.dt>0&&Math.random()<e.dt*9&&t.spawn(e,{kind:"smoke",x:I+(Math.random()-.5)*F.radius*.55,y:T+(Math.random()-.5)*F.radius*.45,vx:(Math.random()-.5)*20,vy:-36-Math.random()*26,size:7+Math.random()*5,endSize:22+Math.random()*12,color:"#1a1e28",alpha:.62,life:.5+Math.random()*.35,rotation:Math.random()*Math.PI*2,vr:(Math.random()-.5)*2.4,additive:!1}),Math.sin(e.time*5.8+F.offsetX*.73)>.45){const U=Math.floor(e.time*32),K=Rt(I),O=bt(T),Y=F.radius*Ve*.68,Q=(U*1.9+F.offsetX)%(Math.PI*2),pe=Q+2.2+Math.sin(U*3.1)*.85,xe=K+Math.cos(Q)*Y,$=O+Math.sin(Q)*Y,ne=K+Math.cos(pe)*Y,_e=O+Math.sin(pe)*Y;if(this.addOrganicArc3D(xe,D,$,ne,D+.08,_e,5,.22,U*17+Math.round(F.offsetX),.65,1.42,1.65,!1),e.phase==="playing"&&e.dt>0&&Math.random()<e.dt*11){const Ae=Math.random()*Math.PI*2,de=50+Math.random()*82;t.spawn(e,{kind:"spark",x:I+Math.cos(pe)*F.radius*.6,y:T+Math.sin(pe)*F.radius*.6,vx:Math.cos(Ae)*de,vy:Math.sin(Ae)*de,size:2.1+Math.random()*1.3,endSize:.4,color:Math.random()<.5?"#ffffff":"#7cf4ff",alpha:.92,life:.12+Math.random()*.09,rotation:Ae,additive:!0})}}}}let v=0,m=0,g=0,M=0;for(let y=0;y<e.particles.length;y++){const S=e.particles[y];if(!S.active)continue;const P=1-xi(S.life/Math.max(.001,S.maxLife),0,1),C=(S.size+(S.endSize-S.size)*P)*Ve;if(C<=.02)continue;const D=Rt(Pt(S.prevX,S.x,n)),L=bt(Pt(S.prevY,S.y,n)),F=Math.max(0,1-P);if(S.kind==="spark"||S.kind==="glow"||S.kind==="trail"){if(v>=cd)continue;const I=Math.hypot(S.vx,S.vy),T=I>4?-Math.atan2(S.vy,S.vx):S.rotation,N=S.kind==="spark",U=N?Math.max(2.2,Math.min(5.5,I*.018)):1;h.position.set(D,S.kind==="glow"?.95:.85,L),h.rotation.set(0,T,0),N?h.scale.set(C*1.55*U,1,C*.72):h.scale.set(C*1.42,1,C*1.42),h.updateMatrix(),this.sparkMesh.setMatrixAt(v,h.matrix),d.set(S.color||"#ff9244");const K=S.kind==="glow"?.88:N?1.48:.92;d.multiplyScalar(F*K),this.sparkMesh.setColorAt(v,d),v++}else if(S.kind==="ring"){if(m>=er)continue;h.position.set(D,.78,L),h.rotation.set(0,0,0),h.scale.setScalar(Math.max(.14,C)),h.updateMatrix(),this.ringMesh.setMatrixAt(m,h.matrix),d.set(S.color||"#56dcf8"),d.multiplyScalar(F*F*1.55),this.ringMesh.setColorAt(m,d),m++}else if(S.kind==="smoke"){if(g>=hd)continue;h.position.set(D,.42,L),h.rotation.set(0,S.rotation,0),h.scale.setScalar(C*1.65*(.75+.35*F)),h.updateMatrix(),this.smokeMesh.setMatrixAt(g,h.matrix),g++}else if(S.kind==="debris"){if(M>=dd)continue;h.position.set(D,.56,L),h.rotation.set(S.rotation*1.35,S.rotation,S.rotation*.75),h.scale.setScalar(Math.max(.16,C*1.45)),h.updateMatrix(),this.debrisMesh.setMatrixAt(M,h.matrix),M++}}for(let y=0;y<e.skills.empWaves.length&&m<er;y++){const S=e.skills.empWaves[y];!S.active||S.alpha<=.02||(h.position.set(Rt(S.x),.92,bt(S.y)),h.rotation.set(0,0,0),h.scale.setScalar(Math.max(.3,S.radius*Ve)),h.updateMatrix(),this.ringMesh.setMatrixAt(m,h.matrix),d.setRGB(.45*S.alpha*1.75,1.45*S.alpha*1.75,1.85*S.alpha*1.75),this.ringMesh.setColorAt(m,d),m++)}for(let y=0;y<e.lightningArcs.length;y++){const S=e.lightningArcs[y];if(S.life<=0)continue;const P=xi(S.life/Math.max(.01,S.maxLife),0,1);d.set(S.color||"#68f4ff"),this.addOrganicArc3D(Rt(S.x1),.95,bt(S.y1),Rt(S.x2),.95,bt(S.y2),6,.34,Math.floor(e.time*40)+y*19,d.r*1.45*P,d.g*1.45*P,d.b*1.45*P,!0)}let b=0;for(let y=0;y<e.telegraphs.length&&b<ud;y++){const S=e.telegraphs[y];if(!S.active||S.timer<=0)continue;if(S.kind==="target_ring"){m<er&&(h.position.set(Rt(S.x1),.52,bt(S.y1)),h.rotation.set(0,0,0),h.scale.setScalar(Math.max(.5,S.width*.5*Ve)),h.updateMatrix(),this.ringMesh.setMatrixAt(m,h.matrix),d.setRGB(1.65,.28,.45),this.ringMesh.setColorAt(m,d),m++);continue}const P=Rt(S.x1),C=bt(S.y1),D=Rt(S.x2),L=bt(S.y2),F=D-P,I=L-C,T=Math.hypot(F,I);if(T<.1)continue;const N=-Math.atan2(I,F)+Math.PI*.5;h.position.set((P+D)*.5,-.25,(C+L)*.5),h.rotation.set(0,N,0),h.scale.set(Math.max(.24,S.width*Ve*.85),1,T),h.updateMatrix(),this.telegraphMesh.setMatrixAt(b,h.matrix),b++}this.sparkMesh.count=v,v>0&&(this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0)),this.ringMesh.count=m,m>0&&(this.ringMesh.instanceMatrix.needsUpdate=!0,this.ringMesh.instanceColor&&(this.ringMesh.instanceColor.needsUpdate=!0)),this.smokeMesh.count=g,g>0&&(this.smokeMesh.instanceMatrix.needsUpdate=!0),this.debrisMesh.count=M,M>0&&(this.debrisMesh.instanceMatrix.needsUpdate=!0),this.telegraphMesh.count=b,b>0&&(this.telegraphMesh.instanceMatrix.needsUpdate=!0);let _=0;if(e.skills.storm.active){const y=e.skills.storm.drones;for(let S=0;S<y.length&&_<fd;S++){const P=y[S];h.position.set(Rt(P.x),.78,bt(P.y)),h.rotation.set(0,e.time*4+S,0),h.scale.setScalar(1),h.updateMatrix(),this.stormDroneMesh.setMatrixAt(_,h.matrix),_++}}this.stormDroneMesh.count=_,_>0&&(this.stormDroneMesh.instanceMatrix.needsUpdate=!0);const w=e.playerLaser;if(w.active&&w.intensity>.02&&w.y-w.endY>4){const y=Rt(w.x),S=bt(w.y),P=bt(w.endY),C=Math.abs(S-P),D=Math.max(.45,w.width*Ve*(w.overloaded?2.1:1.65));this.playerLaserUniforms.uTime.value=e.time,this.playerLaserUniforms.uAlpha.value=xi(w.intensity,0,1),this.playerLaserUniforms.uOverload.value=w.overloaded?1:0,this.playerLaserMesh.visible=!0,this.playerLaserMesh.position.set(y,.62,(S+P)*.5),this.playerLaserMesh.scale.set(D,1,C);const L=Math.floor(e.time*40);this.addOrganicArc3D(y,.72,S,y,.72,P,xi(Math.floor(C/1.4),6,16),D*.34,L*13+7,.55,1.38,1.65,w.overloaded)}else this.playerLaserMesh.visible=!1;const E=e.skills.beam;if(E.active){const y=Rt(E.x),S=bt(E.y-28),P=bt(e.visibleTop-40);if(E.phase==="charge"){const C=xi(1-E.timer/.35,0,1),D=Math.max(.4,4.4*(1-C*.78));this.orbitalBeamMesh.visible=!1,this.beamChargeRing.visible=!0,this.beamChargeRing.position.set(y,.95,S),this.beamChargeRing.scale.setScalar(D),this.beamFlareMesh.visible=!0;const L=1.4+C*2.8;this.beamFlareMesh.position.set(y,1,S),this.beamFlareMesh.scale.set(L,1,L),this.addOrganicArc3D(y,.95,S,y,.95,P,10,.14,Math.floor(e.time*48),.55,1.35,1.6,!1)}else{const C=Math.abs(S-P),D=1+.05*Math.sin(e.time*54),L=E.phase==="fade"?xi(E.timer/.35,0,1):1,F=Math.max(1.2,E.width*Ve*1.9*D),I=F*.5;this.orbitalBeamUniforms.uTime.value=e.time,this.orbitalBeamUniforms.uAlpha.value=L*.86,this.orbitalBeamUniforms.uOverload.value=1,this.orbitalBeamMesh.visible=!0,this.orbitalBeamMesh.position.set(y,1.05,(S+P)*.5),this.orbitalBeamMesh.scale.set(F,1,C),this.beamChargeRing.visible=!1,this.beamFlareMesh.visible=!0;const T=Math.max(1.8,I*1.75);this.beamFlareMesh.position.set(y,1.12,S),this.beamFlareMesh.scale.set(T,1,T*.82);const N=Math.floor(e.time*42),U=xi(Math.floor(C/1.8),10,20);this.addOrganicArc3D(y-I*.48,1.15,S,y-I*.44,1.15,P,U,I*.28,N*17+11,.42*L,1.38*L,1.62*L,!0),this.addOrganicArc3D(y+I*.48,1.15,S,y+I*.44,1.15,P,U,I*.28,N*19+47,1.12*L,.52*L,1.58*L,!0),this.addOrganicArc3D(y,1.22,S,y,1.22,P,U,I*.22,N*23+83,1.15*L,1.28*L,1.38*L,!1);for(let K=0;K<3;K++){const O=-Math.PI*.5+(K-1)*.92+Math.sin(N*1.7+K*4.3)*.3,Y=I*(.72+(N+K*5)%4*.12);this.addOrganicArc3D(y,1.18,S,y+Math.cos(O)*Y,1.18,S+Math.sin(O)*Y,4,.25,N*29+K*13,.55*L,1.35*L,1.55*L,!1)}}}else this.orbitalBeamMesh.visible=!1,this.beamFlareMesh.visible=!1,this.beamChargeRing.visible=!1;if(this.arcGeo.setDrawRange(0,this.arcVertexCursor),this.arcVertexCursor>0&&(this.arcGeo.attributes.position.needsUpdate=!0,this.arcGeo.attributes.color.needsUpdate=!0),e.phase!=="title"&&e.player.alive){const y=.92+.1*Math.sin(e.time*12);this.hitboxOuterMesh.visible=!0,this.hitboxOuterMesh.position.set(a,1.92,r),this.hitboxOuterMesh.scale.setScalar(y),this.hitboxCoreMesh.visible=!0,this.hitboxCoreMesh.position.set(a,1.94,r),this.hitboxCoreMesh.scale.setScalar(y)}else this.hitboxOuterMesh.visible=!1,this.hitboxCoreMesh.visible=!1}dispose(){for(let e=0;e<this.disposables.length;e++)this.disposables[e].dispose()}}const tr=7,nr=3,gd=2,vd=4,IM=-11.5,Oo=35.5;class kM{group=new An;fogColor=new ve(792874);bayUniforms;cloudMesh;speedLineMesh;wispMesh;clouds=[];speedLines=[];wisps=[];dummy=new Tt;tmpColor=new ve;disposables=[];bayMap;foundryMap;bayHeight;bgParallaxX=0;bulletTimeAmount=0;activeClouds=tr;activeSpeedLines=nr;wispsEnabled=!0;constructor(e,t,n){const i=t.get("bg_stage1"),a=i instanceof HTMLImageElement?i.naturalWidth||720:i.width||720,r=i instanceof HTMLImageElement?i.naturalHeight||1280:i.height||1280,o=Oo*(r/Math.max(1,a)),l=new Ut(i);l.colorSpace=gt,l.wrapS=ca,l.wrapT=Ts,l.anisotropy=Math.min(12,n),l.minFilter=Rn,l.magFilter=Wt,l.needsUpdate=!0,this.bayHeight=o,this.bayMap=l;const c=new Ut(t.get("bg_stage2"));c.colorSpace=gt,c.wrapS=c.wrapT=ca,c.needsUpdate=!0,this.foundryMap=c,this.disposables.push(l,c);const h=[],d=[];for(let w=0;w<vd;w++)h.push(new xt(0,0,1,0)),d.push(new z(0,0,0));this.bayUniforms={uMap:{value:l},uAircraft:{value:new z},uTileSize:{value:new Ie(Oo,o)},uScroll:{value:0},uParallaxX:{value:0},uTime:{value:0},uBossIntensity:{value:0},uBulletTime:{value:0},uLightPos:{value:h},uLightCol:{value:d}};const u=new en(148,210);u.rotateX(-Math.PI*.5);const f=new Vt({uniforms:this.bayUniforms,depthWrite:!1,fog:!1,vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform vec3 uAircraft;
        uniform vec2 uTileSize;
        uniform float uScroll;
        uniform float uParallaxX;
        uniform float uTime;
        uniform float uBossIntensity;
        uniform float uBulletTime;
        uniform vec4 uLightPos[4];
        uniform vec3 uLightCol[4];
        varying vec3 vWorldPos;

        void main() {
          // 保持原图 航拍比例，横向镜像无缝延展覆盖宽屏/倾斜边缘，纵向无缝连续卷轴
          vec2 bayUv = vec2(
            (vWorldPos.x - uParallaxX) / uTileSize.x + 0.5,
            (-vWorldPos.z) / uTileSize.y + 0.5 + uScroll
          );

          vec3 texCol = texture2D(uMap, bayUv).rgb;

          // 轻微电影级压暗与深海对比增强：保持跨海大桥与港湾所有细节锐利清晰，同时凸显金属战机与霓虹弹幕
          vec3 col = pow(max(texCol, vec3(0.0)), vec3(0.96)) * 0.68;

          // 探测海面像素并叠加细腻高频暖阳微浪波光（无规则多频细碎反光，彻底避免低频条纹）
          float luma = dot(texCol, vec3(0.299, 0.587, 0.114));
          float waterMask = smoothstep(0.015, 0.085, texCol.b - texCol.r * 0.88)
            * (1.0 - smoothstep(0.12, 0.32, luma));
          vec2 wp = vec2(vWorldPos.x, vWorldPos.z - uScroll * uTileSize.y);
          float r1 = sin(wp.x * 5.8 + wp.y * 3.1 + uTime * 1.4) * cos(wp.y * 6.4 - wp.x * 2.7 - uTime * 1.1);
          float r2 = sin(wp.x * 11.3 - wp.y * 8.9 - uTime * 2.1) * cos(wp.x * 7.1 + wp.y * 12.6 + uTime * 1.7);
          // 用海面本身的明暗调制波峰，避免规则点阵覆盖水面。
          float sparkle = pow(max(0.0, (r1 * 0.5 + 0.5) * (r2 * 0.5 + 0.5)), 5.5)
            * smoothstep(0.028, 0.12, luma);
          float sunZone = exp(-length((vWorldPos.xz - vec2(-8.0, -14.0)) * vec2(0.048, 0.034)));
          col += vec3(0.26, 0.22, 0.14) * waterMask * sparkle * (0.24 + 0.62 * sunZone);

          // 左上高空柔和暖阳大气光晕（与主光方向物理闭环）
          float upperSun = exp(-length((vWorldPos.xz - vec2(-15.0, -28.0)) * vec2(0.038, 0.026)));
          col += vec3(0.032, 0.025, 0.014) * upperSun;

          // 爆炸 / EMP / 轨道歼星炮对下方海湾与云层的实时动态照亮
          for (int i = 0; i < 4; i++) {
            float inten = uLightPos[i].w;
            if (inten > 0.005) {
              float dist = length(vWorldPos.xz - uLightPos[i].xy);
              float atten = max(0.0, 1.0 - dist / max(0.5, uLightPos[i].z));
              col += uLightCol[i] * (atten * atten * inten * 0.32);
            }
          }

          // 远景高空大气雾深（仅在最上方地平线方向柔和渐变，赋予高空透视纵深而不糊掉战场主体）
          float horizonFog = 1.0 - smoothstep(-48.0, -13.0, vWorldPos.z);
          vec3 aerialHaze = vec3(0.055, 0.115, 0.185);
          col = mix(col, aerialHaze, horizonFog * 0.19);

          // 子弹时间冷青色调微移
          if (uBulletTime > 0.01) {
            vec3 btTone = vec3(col.r * 0.80, col.g * 0.96, col.b * 1.15);
            col = mix(col, btTone, uBulletTime * 0.45);
          }

          // Boss 战克制边缘暗红警戒微晕（仅贴合最外缘，绝不发灰污染中心海湾色彩）
          if (uBossIntensity > 0.01) {
            float edgeX = smoothstep(11.2, 19.5, abs(vWorldPos.x));
            float pulse = 0.55 + 0.45 * sin(uTime * 4.2);
            col = mix(col, vec3(0.28, 0.025, 0.065), edgeX * uBossIntensity * 0.28 * pulse);
          }

          // 柔和四角电影暗角（聚焦中心航道与主体）
          float vig = smoothstep(14.5, 34.0, length(vWorldPos.xz * vec2(1.05, 0.65)));
          col *= (1.0 - vig * 0.22);

          // 严格限制地表线性亮度上限，确保背景永不触发 Bloom 过曝发白
          col = min(col, vec3(0.86));

          // 沿视线求战机所在平面上的距离，减弱浅色港口对机翼轮廓的干扰。
          float t = (cameraPosition.y - uAircraft.y) / (cameraPosition.y - vWorldPos.y);
          vec2 atFlight = mix(cameraPosition.xz, vWorldPos.xz, t);
          float separation = 1.0 - smoothstep(1.25, 3.3, distance(atFlight, uAircraft.xz));
          col *= 1.0 - 0.70 * separation;

          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),p=new Pe(u,f);p.position.set(0,IM,-4),p.renderOrder=-10,this.group.add(p),this.disposables.push(u,f);const v=new en(1,1);v.rotateX(-Math.PI*.5);const m=new st({map:e.cloud,color:16777215,transparent:!0,opacity:.075,depthWrite:!1});this.cloudMesh=new ea(v,m,tr),this.cloudMesh.frustumCulled=!1,this.cloudMesh.renderOrder=-4,this.initClouds(),this.group.add(this.cloudMesh),this.disposables.push(v,m);const g=new en(.048,1);g.rotateX(-Math.PI*.5);const M=new st({color:16777215,transparent:!0,opacity:.085,blending:It,depthWrite:!1});this.speedLineMesh=new ea(g,M,nr),this.speedLineMesh.frustumCulled=!1,this.speedLineMesh.renderOrder=2,this.initSpeedLines(),this.group.add(this.speedLineMesh),this.disposables.push(g,M);const b=new en(1,1);b.rotateX(-Math.PI*.5);const _=new st({map:e.cloud,color:new ve(13427960),transparent:!0,opacity:.034,depthWrite:!1});this.wispMesh=new ea(b,_,gd),this.wispMesh.frustumCulled=!1,this.wispMesh.renderOrder=14,this.initWisps(),this.group.add(this.wispMesh),this.disposables.push(b,_)}createSeededRand(e){let t=e;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}initClouds(){const e=this.createSeededRand(9187),t=[{y:-2.6,count:2,speed:1.55,sizeMin:6.2,sizeMax:10.5,tint:new ve(14215414)},{y:-5.4,count:3,speed:1.12,sizeMin:8,sizeMax:13.5,tint:new ve(12112104)},{y:-8.2,count:2,speed:.78,sizeMin:10.5,sizeMax:16,tint:new ve(9482962)}];let n=0;for(const i of t)for(let a=0;a<i.count&&n<tr;a++){const o=(n%2===0?-1:1)*(7.5+e()*8.5),l=i.sizeMin+e()*(i.sizeMax-i.sizeMin),c=l*(.68+e()*.34);this.clouds.push({x:o,y:i.y+(e()-.5)*.5,zOffset:e()*92,scaleX:l,scaleZ:c,rotY:(e()-.5)*.8,speedMult:i.speed,tint:i.tint}),this.cloudMesh.setColorAt(n,i.tint),n++}this.cloudMesh.instanceColor&&(this.cloudMesh.instanceColor.needsUpdate=!0)}initSpeedLines(){const e=this.createSeededRand(3319),t=new ve(8972031),n=new ve(14218495);for(let i=0;i<nr;i++){const r=(i%2===0?-1:1)*(8.6+e()*6.5),o=i%3===0?n:t;this.speedLines.push({x:r,y:-.6+e()*2.2,zOffset:e()*66,length:2.2+e()*4.4,speedMult:2.5+e()*2,tint:o}),this.speedLineMesh.setColorAt(i,o)}this.speedLineMesh.instanceColor&&(this.speedLineMesh.instanceColor.needsUpdate=!0)}initWisps(){const e=this.createSeededRand(5521);for(let t=0;t<gd;t++)this.wisps.push({x:(t%2===0?-1:1)*(8.2+e()*6.4),y:2.5+e()*.6,zOffset:e()*78,scaleX:5.5+e()*4.2,scaleZ:9+e()*5.8,rotY:(e()-.5)*.3,speedMult:3.1+e()*.8,tint:new ve(14216447)})}applyQuality(e){this.activeClouds=e.tier==="low"?3:tr,this.cloudMesh.count=this.activeClouds,this.activeSpeedLines=Math.min(nr,e.speedLineCount),this.speedLineMesh.count=this.activeSpeedLines,this.wispsEnabled=e.foregroundWisps,this.wispMesh.visible=this.wispsEnabled}update(e,t,n,i,a){const r=e.stage.bgOffset*Ve,l=Math.max(-1,Math.min(1,(270-e.player.x)/270))*1.45;this.bgParallaxX+=(l-this.bgParallaxX)*Math.min(1,n*5.5);const c=e.skills.bulletTime.active?1:0;this.bulletTimeAmount+=(c-this.bulletTimeAmount)*Math.min(1,n*8);const h=e.stage.sector===2;this.bayUniforms.uMap.value=h?this.foundryMap:this.bayMap,this.bayUniforms.uTileSize.value.set(h?24:Oo,h?384/9:this.bayHeight),this.bayUniforms.uAircraft.value.copy(i),this.bayUniforms.uTime.value=e.time,this.bayUniforms.uBossIntensity.value=t,this.bayUniforms.uBulletTime.value=this.bulletTimeAmount,this.bayUniforms.uParallaxX.value=this.bgParallaxX*(h?.25:1),this.bayUniforms.uScroll.value=h?0:r*.92/this.bayUniforms.uTileSize.value.y;const d=this.bayUniforms.uLightPos.value,u=this.bayUniforms.uLightCol.value;for(let g=0;g<vd;g++)if(g<a.length){const M=a[g];d[g].set(Rt(M.x),bt(M.y),Math.max(2.5,M.radius*Ve*1.4),Math.min(1.2,M.intensity)),this.tmpColor.set(M.color||"#ff9244"),u[g].set(this.tmpColor.r,this.tmpColor.g,this.tmpColor.b)}else d[g].w=0;const f=e.stage.cloudSpeedMult,p=this.dummy,v=92;for(let g=0;g<this.activeClouds;g++){const M=this.clouds[g],b=(M.zOffset+r*M.speedMult*f)%v-52;p.position.set(M.x+this.bgParallaxX*.55,M.y,b),p.rotation.set(0,M.rotY,0),p.scale.set(M.scaleX,1,M.scaleZ),p.updateMatrix(),this.cloudMesh.setMatrixAt(g,p.matrix)}this.cloudMesh.instanceMatrix.needsUpdate=!0;const m=66;for(let g=0;g<this.activeSpeedLines;g++){const M=this.speedLines[g],b=(M.zOffset+r*M.speedMult)%m-36;p.position.set(M.x,M.y,b),p.rotation.set(0,0,0),p.scale.set(1,1,M.length),p.updateMatrix(),this.speedLineMesh.setMatrixAt(g,p.matrix)}if(this.speedLineMesh.instanceMatrix.needsUpdate=!0,this.wispsEnabled){for(let M=0;M<this.wisps.length;M++){const b=this.wisps[M],_=(b.zOffset+r*b.speedMult*f)%78-42;p.position.set(b.x+this.bgParallaxX*.9,b.y,_),p.rotation.set(0,b.rotY,0),p.scale.set(b.scaleX,1,b.scaleZ),p.updateMatrix(),this.wispMesh.setMatrixAt(M,p.matrix)}this.wispMesh.instanceMatrix.needsUpdate=!0}}dispose(){for(let e=0;e<this.disposables.length;e++)this.disposables[e].dispose()}}function UM(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,l=new Nt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){const d=s[h];let u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(const h in a){const d=yd(a[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][u]);const p=yd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function yd(s){let e,t,n,i=-1,a=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}const r=new e(a),o=new fn(r,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const d=l/t;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<t;p++){const v=h.getComponent(u,p);o.setComponent(u+d,p,v)}}else r.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function NM(s){return new Vt({uniforms:{uMap:{value:s}},transparent:!0,depthWrite:!0,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      varying vec2 vUv;
      void main() {
        vec4 tex = texture2D(uMap, vUv);
        if (tex.a < 0.08) discard;
        // 线性空间微提亮受击闪光：清晰呈现受击反馈同时 100% 保留 Boss 装甲板纹理与深色缝线细节
        vec3 col = min(tex.rgb * 1.42 + vec3(0.055, 0.075, 0.105), vec3(0.92));
        gl_FragColor = vec4(col, tex.a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function FM(){const s={uRatio:{value:1},uFlash:{value:0}};return{material:new Vt({uniforms:s,transparent:!0,depthWrite:!1,side:kt,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uRatio;
      uniform float uFlash;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float ring = smoothstep(.84, .88, r) * (1.0 - smoothstep(.91, .96, r));
        if (ring < 0.01) discard;

        // 顶部 -Z 顺时针填充
        float ang = atan(p.x, p.y);
        float normAng = fract(ang / 6.2831853);
        float filled = step(normAng, clamp(uRatio, 0.0, 1.0));
        ring *= .35 + .65 * smoothstep(.01, .07, fract(normAng * 12.));

        vec3 hpCol = uRatio > 0.5
          ? vec3(0.14, 0.57, 0.78)
          : uRatio > 0.25
            ? vec3(0.98, 0.78, 0.24)
            : vec3(1.04, 0.22, 0.42);
        hpCol = mix(hpCol, vec3(1.05, 1.08, 1.12), uFlash);

        vec3 bgCol = vec3(0.03, 0.06, 0.14);
        vec3 col = mix(bgCol, hpCol, filled);
        float alpha = mix(0.72, 0.92, filled) * ring;

        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),uniforms:s}}function BM(){const s=[];function e(r,o,l,c,h){const d=new ve(o),u=new fn(new Float32Array(r.attributes.position.count*3),3);for(let f=0;f<u.count;f++)u.setXYZ(f,d.r,d.g,d.b);r.setAttribute("color",u),s.push(r.translate(l,c,h))}const t=2831687,n=12633806,i=14395751;e(new Sn(.73,.79,.16,24),t,0,-.09,0),e(new Sn(.64,.71,.08,24),i,0,.015,0),e(new Sn(.51,.65,.24,12),6714246,0,.16,0),e(new Sn(.43,.52,.08,12),n,0,.31,0),e(new Sn(.32,.38,.07,12),t,0,.38,0),e(new xs(.265,.038,6,20).rotateX(Math.PI/2),i,0,.425,0);for(const r of[-1,1]){const o=r*.26;e(new Sn(.083,.083,.76,12).rotateX(Math.PI/2),n,o,.19,.84),e(new Sn(.115,.115,.23,12).rotateX(Math.PI/2),t,o,.19,1.14),e(new Sn(.118,.118,.055,12).rotateX(Math.PI/2),i,o,.19,1.2),e(new Dn(.25,.22,.48),t,o,.21,.55),e(new Dn(.17,.05,.37),10726842,o,.34,.55),e(new Dn(.14,.09,.42),11153718,r*.46,.29,-.07);for(const l of[-.17,-.03,.11])e(new Dn(.12,.03,.05),n,r*.46,.345,l)}const a=UM(s);for(const r of s)r.dispose();return a}class OM{pbrCache;spriteMats=new Map;disposableGeos=[];disposableMats=[];matMetalDark;matMetalTurret;matGlowCyan;matCapitalLens;matGlowMagenta;matGlowCrimson;matFlamePlayer;matFlameEnemy;matShield;matFrontShield;matCrater;matGoldHalo;matPurpleHalo;geoUnitPlane;geoFlameCone;geoNozzle;geoTurretBase;matTurretArmor;geoTurretEye;geoReactorCore;geoReactorRing;geoShieldPlane;geoFrontArcShield;geoFrontArcRim;geoSpikeCone;geoMineRing;geoGlowOrb;constructor(e,t){this.pbrCache=t,this.matMetalDark=this.trackMat(new oi({color:new ve(1976116),metalness:.85,roughness:.34})),this.matMetalTurret=this.trackMat(new oi({color:new ve(4872558),metalness:.82,roughness:.3})),this.matGlowCyan=this.trackMat(new st({color:new ve(.32,1.32,1.65),toneMapped:!1})),this.matCapitalLens=this.trackMat(new st({color:5411785,toneMapped:!1})),this.matGlowMagenta=this.trackMat(new st({color:new ve(1.58,.28,1.35),toneMapped:!1})),this.matGlowCrimson=this.trackMat(new st({color:new ve(1.68,.24,.42),toneMapped:!1})),this.matFlamePlayer=this.trackMat(new st({map:e.flameNoise,color:new ve(.36,1.28,1.72),transparent:!0,opacity:.92,blending:It,depthWrite:!1,side:kt,toneMapped:!1})),this.matFlameEnemy=this.trackMat(new st({map:e.flameNoise,color:new ve(1.68,.62,.22),transparent:!0,opacity:.88,blending:It,depthWrite:!1,side:kt,toneMapped:!1})),this.matShield=this.trackMat(new st({map:e.hexShield,color:new ve(.45,.98,1.12),transparent:!0,opacity:.56,blending:It,depthWrite:!1,side:kt})),this.matFrontShield=this.trackMat(new st({color:new ve(.28,1.18,1.48),transparent:!0,opacity:.48,blending:It,depthWrite:!1,side:kt,toneMapped:!1})),this.matCrater=this.trackMat(new st({map:e.scorchCrater,transparent:!0,depthWrite:!1})),this.matGoldHalo=this.trackMat(new st({map:e.hexShield,color:new ve(1.05,.82,.28),transparent:!0,opacity:.45,blending:It,depthWrite:!1})),this.matPurpleHalo=this.trackMat(new st({map:e.hexShield,color:new ve(.95,.36,1.12),transparent:!0,opacity:.48,blending:It,depthWrite:!1})),this.geoUnitPlane=this.trackGeo(new en(1,1)),this.geoUnitPlane.rotateX(-Math.PI*.5),this.geoFlameCone=this.trackGeo(new Lr(.17,1.18,10,1,!0)),this.geoFlameCone.rotateX(Math.PI*.5),this.geoFlameCone.translate(0,0,.59),this.geoNozzle=this.trackGeo(new Sn(.14,.19,.4,10)),this.geoNozzle.rotateX(Math.PI*.5),this.geoTurretBase=this.trackGeo(BM()),this.matTurretArmor=this.trackMat(new oi({vertexColors:!0,metalness:.62,roughness:.36})),this.geoTurretEye=this.trackGeo(new kr(.22,10,8)),this.geoReactorCore=this.trackGeo(new gc(.46,1)),this.geoReactorRing=this.trackGeo(new xs(.82,.06,8,24)),this.geoReactorRing.rotateX(Math.PI*.5),this.geoShieldPlane=this.trackGeo(new en(3.7,3.7)),this.geoShieldPlane.rotateX(-Math.PI*.5),this.geoFrontArcShield=this.trackGeo(new Sn(1.95,1.95,.56,20,1,!0,-Math.PI*.38,Math.PI*.76)),this.geoFrontArcRim=this.trackGeo(new xs(1.96,.06,8,24,Math.PI*.76)),this.geoFrontArcRim.rotateX(Math.PI*.5),this.geoFrontArcRim.rotateY(Math.PI*.12),this.geoSpikeCone=this.trackGeo(new Lr(.14,.48,6)),this.geoSpikeCone.rotateX(Math.PI*.5),this.geoMineRing=this.trackGeo(new xs(.95,.055,8,20)),this.geoMineRing.rotateX(Math.PI*.5),this.geoGlowOrb=this.trackGeo(new kr(.24,10,8))}trackGeo(e){return this.disposableGeos.push(e),e}trackMat(e){return this.disposableMats.push(e),e}getSpriteMaterials(e,t=16777215,n=0){const i=`${e}_${t.toString(16)}`,a=this.pbrCache.get(e),r=this.spriteMats.get(i);if(r)return{bundle:a,mats:r};const o=this.trackMat(new oi({map:a.albedoMap,normalMap:a.normalMap,aoMap:a.ormMap,aoMapIntensity:.65,roughnessMap:a.ormMap,metalnessMap:a.ormMap,metalness:Math.min(1,.92+n),roughness:1,color:new ve(t).multiplyScalar(.8),alphaTest:.06,transparent:!0,depthWrite:!0}));o.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <map_fragment>","diffuseColor *= texture2D(map, vMapUv, -0.65);")},e==="player_jet"&&(o.color.setScalar(1.08),o.metalness=.82,o.roughness=.91,o.normalScale.setScalar(.59),o.envMapIntensity=.59);const l=e==="boss_foundry"||e==="boss_carrier"||e==="midboss_cruiser";e==="boss_carrier"&&o.color.setRGB(.54,.6,.68);const c=e.startsWith("enemy_"),h=this.trackMat(new oi({map:l||c?null:a.albedoMap,color:new ve(l?6845058:c?8688808:2899026),emissive:c?3161161:0,metalness:.72,roughness:.44,side:kt,depthWrite:!0})),d=l?this.trackMat(o.clone()):this.trackMat(NM(a.albedoMap));d instanceof oi&&(d.onBeforeCompile=o.onBeforeCompile,d.emissiveMap=a.albedoMap,d.emissive.setRGB(.12,.075,.045));const u=this.trackMat(new st({map:a.shadowMap,transparent:!0,opacity:c?.23:.36,depthWrite:!1})),f={topMat:o,underMat:h,hitFlashMat:d,shadowMat:u};return this.spriteMats.set(i,f),{bundle:a,mats:f}}buildAirframeRig(e,t,n,i=16777215){const{bundle:a,mats:r}=this.getSpriteMaterials(e,i),o=t,l=e==="boss_carrier",c=e==="midboss_cruiser",h=l?346*Ve:c?266*Ve:o/a.aspect,d=l?16*Ve+.074*h:c?-8*Ve+.13*h:0,u=new An,f=new Pe(a.mesh.skin,r.topMat);f.scale.set(o,n,h),f.position.z=d,f.renderOrder=4;const p=new Pe(a.mesh.hull,r.underMat);p.scale.copy(f.scale),p.position.z=d,p.renderOrder=3,u.add(f,p);const v=new Pe(this.geoUnitPlane,r.shadowMat);return v.scale.set(o*.92,1,h*.92),v.renderOrder=-2,{root:u,shadowMesh:v,topMesh:f,hitFlashMat:r.hitFlashMat,origTopMat:r.topMat,w:o,h}}createPlayerRig(){const e=this.buildAirframeRig("player_jet",88*Ve,.47),t=[],n=e.w*.133,i=e.h*.411;for(const l of[-1,1]){const c=new Pe(this.geoNozzle,this.matMetalDark);c.position.set(l*n,-.02,i),c.scale.set(1.02,1.02,.78),e.root.add(c);const h=new Pe(this.geoFlameCone,this.matFlamePlayer);h.position.set(l*n,-.02,i+.12),h.scale.set(.96,.96,1),h.renderOrder=5,e.root.add(h),t.push(h)}const a=this.trackGeo(new Dn(.06,.05,.32));for(const l of[-1,1]){const c=new Pe(a,this.matGlowCyan);c.position.set(l*e.w*.473,.1,e.h*.092),e.root.add(c)}const r=this.trackMat(new st({map:this.pbrCache.get("player_jet").shadowMap,color:new ve(.025,.62,1),transparent:!0,depthWrite:!1,blending:It}));r.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`
        float field = texture2D(map, vMapUv).a;
        float rim = 1.0 - smoothstep(.0, .135, abs(field - .42));
        diffuseColor.a *= .14 * smoothstep(.0, .4, field) + rim;
      `)};const o=new Pe(this.trackGeo(new en(e.w*1.22,e.h*1.22).rotateX(-Math.PI/2)),r);return o.position.y=-.02,o.renderOrder=7,e.root.add(o),{root:e.root,shadowMesh:e.shadowMesh,topMesh:e.topMesh,hitFlashMat:e.hitFlashMat,origTopMat:e.origTopMat,flames:t,shieldMesh:o,baseShadowScaleX:e.w*1.12,baseShadowScaleZ:e.h*1.12,wingSpanWorld:e.w*.47,wingTailZWorld:e.h*.19}}createWingmanRig(){const e=this.buildAirframeRig("wingman",38*Ve,.18),t=new Pe(this.geoFlameCone,this.matFlamePlayer);return t.position.set(0,-.02,e.h*.42),t.scale.set(.55,.55,.85),t.renderOrder=5,e.root.add(t),{root:e.root,shadowMesh:e.shadowMesh,topMesh:e.topMesh,hitFlashMat:e.hitFlashMat,origTopMat:e.origTopMat,flames:[t],baseShadowScaleX:e.w*.88,baseShadowScaleZ:e.h*.88,wingSpanWorld:e.w*.45,wingTailZWorld:e.h*.2}}createEnemyRig(e){switch(e){case"raptor":return this.createStandardEnemy("enemy_raptor",76,.33,[-.1,.1],.85);case"mortar":return this.createStandardEnemy("enemy_mortar",104,.52,[-.11,.11],1.1);case"foundry":return this.createStandardEnemy("boss_foundry",412,.94,[-.07,.07],1.7);case"scout":return this.createStandardEnemy("enemy_scout",64,.32,[0],.95);case"interceptor":return this.createInterceptorRig();case"gunship":return this.createStandardEnemy("enemy_gunship",98,.46,[-.177,.177],1.15);case"laser_drone":return this.createLaserDroneRig();case"transport":return this.createTransportRig();case"shield_vanguard":return this.createShieldVanguardRig();case"splitter":return this.createSplitterRig();case"seeker_mine":return this.createSeekerMineRig();case"midboss_cruiser":return this.createMidBossRig();case"boss_carrier":return this.createFinalBossRig()}}addEnemyFlame(e,t,n,i,a,r){const o=new Pe(this.geoFlameCone,this.matFlameEnemy);return o.position.set(t,n,i),o.rotation.y=Math.PI,o.scale.set(a,a,r),o.renderOrder=5,e.add(o),o}createStandardEnemy(e,t,n,i,a,r=16777215){const o=this.buildAirframeRig(e,t*Ve,n,r),l=[];for(let c=0;c<i.length;c++)l.push(this.addEnemyFlame(o.root,i[c]*o.w,0,-o.h*(e==="enemy_scout"?.48:.42),.78*a,1.05*a));return{root:o.root,shadowMesh:o.shadowMesh,topMesh:o.topMesh,hitFlashMat:o.hitFlashMat,origTopMat:o.origTopMat,flames:l,baseShadowScaleX:o.w*.9,baseShadowScaleZ:o.h*.9,wingSpanWorld:o.w*.45,wingTailZWorld:-o.h*.2}}createInterceptorRig(){const e=this.createStandardEnemy("enemy_scout",72,.26,[0],1.05,15915228),t=this.trackGeo(new Dn(.06,.05,.44));for(const n of[-1,1]){const i=new Pe(t,this.matGlowCrimson);i.position.set(n*1.12,.14,-.12),e.root.add(i)}return e}createLaserDroneRig(){const e=this.createStandardEnemy("enemy_laser",80,.28,[0],1),t=new Pe(this.geoGlowOrb,this.matGlowMagenta);return t.scale.set(.75,.55,1.35),t.position.set(0,.22,-.26),e.root.add(t),e.accentMeshes=[t],e}createTransportRig(){const e=this.createStandardEnemy("enemy_gunship",100,.36,[-.177,.177],1,16768918),t=new Pe(this.geoShieldPlane,this.matGoldHalo);return t.scale.setScalar(1.18),t.position.y=.04,t.renderOrder=2,e.root.add(t),e.shieldMesh=t,e}createShieldVanguardRig(){const e=this.createStandardEnemy("enemy_shield_vanguard",84,.38,[-.22,.22],1.05),t=new Pe(this.geoFrontArcShield,this.matFrontShield);t.position.set(0,.12,.28),t.renderOrder=8;const n=new Pe(this.geoFrontArcRim,this.matGlowCyan);n.position.y=.26,t.add(n),e.root.add(t),e.frontShieldMesh=t;const i=new Pe(this.geoGlowOrb,this.matGlowCyan);return i.scale.set(.9,.55,.9),i.position.set(0,.25,-.19),e.root.add(i),e.accentMeshes=[i],e}createSplitterRig(){const e=this.createStandardEnemy("enemy_splitter",72,.3,[-.22,.22],.92),t=[];for(const i of[-1,1]){const a=new Pe(this.geoGlowOrb,this.matGlowMagenta);a.scale.set(.75,.65,1.12),a.position.set(i*.65,.2,-.36),e.root.add(a),t.push(a)}const n=new Pe(this.geoShieldPlane,this.matPurpleHalo);return n.scale.setScalar(.88),n.position.y=.06,n.renderOrder=2,e.root.add(n),e.shieldMesh=n,e.accentMeshes=t,e}createSeekerMineRig(){const e=this.buildAirframeRig("enemy_seeker_mine",56*Ve,.34),t=new An;t.position.y=.16;const n=new Pe(this.geoMineRing,this.matMetalTurret);t.add(n);for(let a=0;a<6;a++){const r=a/6*Math.PI*2,o=new Pe(this.geoSpikeCone,this.matGlowCrimson);o.position.set(Math.cos(r)*1.12,0,Math.sin(r)*1.12),o.rotation.y=-r+Math.PI*.5,t.add(o)}e.root.add(t);const i=new Pe(this.geoGlowOrb,this.matGlowCrimson);return i.scale.set(1.15,.85,1.15),i.position.set(0,.22,0),e.root.add(i),{root:e.root,shadowMesh:e.shadowMesh,topMesh:e.topMesh,hitFlashMat:e.hitFlashMat,origTopMat:e.origTopMat,flames:[],spinner:t,accentMeshes:[i],baseShadowScaleX:e.w*.9,baseShadowScaleZ:e.h*.9,wingSpanWorld:e.w*.48,wingTailZWorld:0}}create3DTurret(e,t,n,i,a,r,o){const l=new An;l.position.set(t,i+.16,n);const c=new Pe(this.geoTurretBase,this.matTurretArmor);l.scale.setScalar(r);const h=new Pe(this.geoTurretEye,o);h.scale.set(.76,.46,.76),h.position.set(0,.42,0),l.add(c,h),e.add(l);const d=FM();this.trackMat(d.material);const u=new Pe(this.geoUnitPlane,d.material),f=Math.max(a*2.35,2*r);u.scale.set(f,1,f),u.position.set(t,i+.34,n),u.renderOrder=9,e.add(u);const p=new Pe(this.geoUnitPlane,this.matCrater),v=Math.max(a*2.4,2.1*r);return p.scale.set(v,1,v),p.position.set(t,i+.04,n),p.rotation.y=t*.45,p.visible=!1,p.renderOrder=6,e.add(p),{mount:l,hpRingMesh:u,hpUniforms:d.uniforms,craterMesh:p,offsetX:t,offsetZ:n}}createMidBossRig(){const e=this.buildAirframeRig("midboss_cruiser",316*Ve,.72),t=.36,n=[];for(const c of[-1,1])n.push(this.addEnemyFlame(e.root,c*e.w*.125,.04,e.topMesh.position.z-e.h*.47,1.45,2));const i=[this.create3DTurret(e.root,-94*Ve,-8*Ve,t,24*Ve,1.02,this.matCapitalLens),this.create3DTurret(e.root,94*Ve,-8*Ve,t,24*Ve,1.02,this.matCapitalLens)],a=new An;a.position.set(0,t+.14,e.topMesh.position.z-e.h*.13);const r=new Pe(this.geoReactorCore,this.matGlowCyan);r.scale.set(.56,.36,.72),a.add(r);const o=new Pe(this.geoReactorRing,this.matGlowCyan);o.scale.setScalar(.62),a.add(o),e.root.add(a);const l=new Pe(this.geoShieldPlane,this.matShield);return l.scale.setScalar(3.55),l.position.y=t+.22,l.visible=!1,l.renderOrder=8,e.root.add(l),{root:e.root,shadowMesh:e.shadowMesh,topMesh:e.topMesh,hitFlashMat:e.hitFlashMat,origTopMat:e.origTopMat,flames:n,turrets:i,reactor:a,shieldMesh:l,baseShadowScaleX:e.w*.94,baseShadowScaleZ:e.h*.94,wingSpanWorld:e.w*.46,wingTailZWorld:-e.h*.42}}createFinalBossRig(){const e=this.buildAirframeRig("boss_carrier",432*Ve,.96),t=.48,n=[];for(const h of[-1,1])n.push(this.addEnemyFlame(e.root,h*e.w*.07,.06,e.topMesh.position.z-e.h*.47,1.85,2.45)),n.push(this.addEnemyFlame(e.root,h*e.w*.21,.02,e.topMesh.position.z-e.h*.47,1.32,1.85));const i=[this.create3DTurret(e.root,-124*Ve,16*Ve,t,29*Ve,1.28,this.matCapitalLens),this.create3DTurret(e.root,124*Ve,16*Ve,t,29*Ve,1.28,this.matCapitalLens)],a=new An;a.position.set(0,t+.18,e.topMesh.position.z-e.h*.088);const r=new Pe(this.geoReactorCore,this.matCapitalLens);r.scale.set(.55,.42,.55),a.add(r);const o=new Pe(this.geoReactorRing,this.matCapitalLens);o.scale.setScalar(.61),a.add(o);const l=new Pe(this.geoReactorRing,this.matMetalTurret);l.scale.setScalar(1.02),l.position.y=.05,a.add(l),e.root.add(a);const c=new Pe(this.geoShieldPlane,this.matPurpleHalo);return c.scale.setScalar(4.65),c.position.y=t+.26,c.visible=!1,c.renderOrder=8,e.root.add(c),{root:e.root,shadowMesh:e.shadowMesh,topMesh:e.topMesh,hitFlashMat:e.hitFlashMat,origTopMat:e.origTopMat,flames:n,turrets:i,reactor:a,shieldMesh:c,baseShadowScaleX:e.w*.94,baseShadowScaleZ:e.h*.94,wingSpanWorld:e.w*.46,wingTailZWorld:-e.h*.45}}dispose(){for(let e=0;e<this.disposableGeos.length;e++)this.disposableGeos[e].dispose();for(let e=0;e<this.disposableMats.length;e++)this.disposableMats[e].dispose();this.spriteMats.clear()}}function GM(s,e,t){const n=Math.abs(e),i=(o,l)=>Math.max(0,1-((n-o)/l)**2),a=(o,l)=>Math.max(0,1-((t-o)/l)**2),r=.13+.28*(1-2*n);if(s==="player_jet")return r+.55*i(0,.093)*a(-.07,.49)+.66*i(0,.063)*a(-.17,.145)+.52*i(.133,.067)*a(.16,.34)+.74*i(.209,.035)*a(.19,.125)+.12*i(.46,.032)*a(.09,.15);if(s==="wingman")return r+.57*i(0,.09)*a(-.05,.53)+.62*i(0,.047)*a(-.17,.14)+.54*i(.086,.057)*a(.27,.34);if(s==="enemy_scout"||s==="enemy_gunship"){const o=s==="enemy_gunship";return r+.62*i(0,.125)*a(0,.52)+.63*i(0,.056)*a(o?.18:.016,.13)+.56*i(o?.176:0,.084)*a(-.31,.32)}return r+.53*i(0,.16)*a(0,.5)+.32*i(.21,.072)*a(-.16,.43)}function zM(s,e,t,n){const i=s==="boss_foundry"||s==="boss_carrier"||s==="midboss_cruiser"?180:s==="player_jet"?100:64,a=[],r=[],o=[],l=[],c=[];function h(g,M){const b=a.length/3,_=g-.5,w=M-.5,E=GM(s,_,w);return a.push(_,E*.62,w,_,-E*.38,w),r.push(g,1-M,g,1-M),b}for(let g=0;g<=i;g++)for(let M=0;M<=i;M++){const b=M/i,_=g/i,w=h(b,_);c[w]=M===0||g===0||M===i||g===i?-.48:e[Math.round(_*(n-1))*t+Math.round(b*(t-1))]-.48}const d=new Map;function u(g,M){const b=Math.min(g,M)*(2*(i+1)**2)+Math.max(g,M),_=d.get(b);if(_!==void 0)return _;const w=c[g]/(c[g]-c[M]),E=h(Mn.lerp(r[2*g],r[2*M],w),1-Mn.lerp(r[2*g+1],r[2*M+1],w));if(s.startsWith("enemy_")){const y=E*3+1;a[y+3]=Mn.lerp(a[y+3],a[y],.72)}return d.set(b,E),E}function f(g,M,b){const _=[];let w=-1,E=-1,y=b;for(const S of[g,M,b]){if(c[y]>0!=c[S]>0){const P=u(y,S);c[S]>0?w=P:E=P,_.push(P)}c[S]>0&&_.push(S),y=S}for(let S=2;S<_.length;S++)o.push(_[0],_[S-1],_[S]),l.push(_[0]+1,_[S]+1,_[S-1]+1);w>=0&&l.push(w,E,E+1,w,E+1,w+1)}for(let g=0;g<i;g++)for(let M=0;M<i;M++){const b=2*(g*(i+1)+M),_=b+2*(i+1);f(b,_,b+2),f(b+2,_,_+2)}const p=new Qe(a,3),v=new Qe(r,2);function m(g){const M=new Nt;return M.setAttribute("position",p),M.setAttribute("uv",v),M.setIndex(g),M.computeVertexNormals(),M}return{skin:m(o),hull:m(l)}}function HM(s){return s instanceof HTMLImageElement?{w:s.naturalWidth||s.width||128,h:s.naturalHeight||s.height||128}:{w:s.width||128,h:s.height||128}}function Md(s,e){const t=document.createElement("canvas");t.width=s,t.height=e;const n=t.getContext("2d");if(!n)throw new Error("Failed to create offscreen canvas for PBR sprite generation");return[t,n]}function Sd(s,e,t,n,i,a){const o=1/(a*2+1);for(let l=0;l<i;l++){const c=l*n;let h=s[c]*a;for(let d=0;d<=a;d++)h+=s[c+Math.min(n-1,d)];for(let d=0;d<n;d++){t[c+d]=h*o;const u=Math.min(n-1,d+a+1),f=Math.max(0,d-a);h+=s[c+u]-s[c+f]}}for(let l=0;l<n;l++){let c=t[l]*a;for(let h=0;h<=a;h++)c+=t[Math.min(i-1,h)*n+l];for(let h=0;h<i;h++){e[h*n+l]=c*o;const d=Math.min(i-1,h+a+1),u=Math.max(0,h-a);c+=t[d*n+l]-t[u*n+l]}}}function WM(s,e,t){const{w:n,h:i}=HM(e),r=Math.min(1,(s==="boss_foundry"||s==="boss_carrier"||s==="midboss_cruiser"?1024:512)/Math.max(n,i)),o=Math.max(32,Math.round(n*r)),l=Math.max(32,Math.round(i*r)),[,c]=Md(o,l);c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high",c.clearRect(0,0,o,l),c.drawImage(e,0,0,o,l);const h=c.getImageData(0,0,o,l),d=h.data,u=s==="enemy_scout"||s==="enemy_gunship"||s==="enemy_laser",f=o*l,p=new Float32Array(f),v=new Float32Array(f);for(let K=0;K<f;K++){const O=K*4,Y=d[O+3]/255;if(p[K]=Y,Y>.04){if(u){const $=Math.abs(K%o/o-.5),ne=d[O]-d[O+1],_e=Mn.smoothstep(ne,15,75),Ae=d[O]*(.43+d[O+1]/650),de=$>.39&&ne>42;d[O]=de?d[O]:Mn.lerp(d[O]*.76,Ae*.73,_e),d[O+1]=de?43:Mn.lerp(d[O+1]*.8,Ae*.91,_e),d[O+2]=de?40:Mn.lerp(d[O+2]*.87,Ae*1.12,_e)}const Q=d[O]/255,pe=d[O+1]/255,xe=d[O+2]/255;v[K]=.299*Q+.587*pe+.114*xe}}const m=new Float32Array(f),g=new Float32Array(f),M=new Float32Array(f),b=Math.max(4,Math.min(14,Math.round(Math.min(o,l)*.055)));Sd(p,m,M,o,l,b),Sd(m,g,M,o,l,Math.max(3,Math.round(b*.65)));const _=new Uint8Array(f*4),w=new Uint8Array(f*4),E=.48,y=.9;for(let K=0;K<l;K++){const O=Math.max(0,K-1),Y=Math.min(l-1,K+1);for(let Q=0;Q<o;Q++){const pe=Math.max(0,Q-1),xe=Math.min(o-1,Q+1),$=K*o+Q,ne=$*4;if(p[$]<=.02){_[ne]=128,_[ne+1]=128,_[ne+2]=255,_[ne+3]=255,w[ne]=255,w[ne+1]=180,w[ne+2]=0,w[ne+3]=255;continue}if(u&&m[$]<.94){const ee=(1-Mn.smoothstep(m[$],.58,.94))*.46;d[ne]=Mn.lerp(d[ne],244,ee),d[ne+1]=Mn.lerp(d[ne+1],195,ee),d[ne+2]=Mn.lerp(d[ne+2],133,ee)}const Ae=v[O*o+pe],de=v[O*o+Q],Fe=v[O*o+xe],St=v[K*o+pe],ke=v[K*o+xe],je=v[Y*o+pe],at=v[Y*o+Q],Xe=v[Y*o+xe],Lt=-Ae+Fe-2*St+2*ke-je+Xe,wt=-Ae-2*de-Fe+je+2*at+Xe,Yt=g[O*o+pe],pt=g[O*o+Q],gn=g[O*o+xe],Et=g[K*o+pe],cn=g[K*o+xe],tn=g[Y*o+pe],hn=g[Y*o+Q],G=g[Y*o+xe],dn=-Yt+gn-2*Et+2*cn-tn+G,ut=-Yt-2*pt-gn+tn+2*hn+G;let ot=-(Lt*E+dn*y),ue=wt*E+ut*y,vt=1;const De=1/Math.hypot(ot,ue,vt);ot*=De,ue*=De,vt*=De,_[ne]=Math.max(0,Math.min(255,Math.round((ot*.5+.5)*255))),_[ne+1]=Math.max(0,Math.min(255,Math.round((ue*.5+.5)*255))),_[ne+2]=Math.max(0,Math.min(255,Math.round((vt*.5+.5)*255))),_[ne+3]=255;const Ne=v[$],R=d[ne]/255,x=d[ne+1]/255,W=d[ne+2]/255,ie=Math.max(R,x,W),te=Math.min(R,x,W),re=ie>.01?(ie-te)/ie:0,ce=.34+Ne*.52-re*.22,J=Math.max(.22,Math.min(.84,ce)),j=.62-Ne*.34+(1-g[$])*.14,oe=Math.max(.22,Math.min(.82,j)),k=Math.max(.55,Math.min(1,.72+g[$]*.28));w[ne]=Math.round(k*255),w[ne+1]=Math.round(oe*255),w[ne+2]=Math.round(J*255),w[ne+3]=255}}u&&c.putImageData(h,0,0);const S=new Ut(u?c.canvas:e);S.colorSpace=gt,S.anisotropy=Math.min(8,t),S.minFilter=Rn,S.magFilter=Wt,S.needsUpdate=!0;const P=new Rr(_,o,l,Pn);P.colorSpace=qn,P.flipY=!0,P.magFilter=Wt,P.minFilter=Rn,P.generateMipmaps=!0,P.needsUpdate=!0;const C=new Rr(w,o,l,Pn);C.colorSpace=qn,C.flipY=!0,C.magFilter=Wt,C.minFilter=Rn,C.generateMipmaps=!0,C.needsUpdate=!0;const D=28,L=Math.max(48,Math.round(o*.72)),F=Math.max(48,Math.round(l*.72)),[I,T]=Md(L+D*2,F+D*2);T.clearRect(0,0,I.width,I.height),T.filter=`blur(${Math.round(L*.032)}px)`,T.drawImage(e,D,D,L,F),T.filter="none",T.globalCompositeOperation="source-in",T.fillStyle="#040a16",T.fillRect(0,0,I.width,I.height),T.globalCompositeOperation="source-over";const N=new Ri(I);N.colorSpace=gt,N.needsUpdate=!0;const U=zM(s,p,o,l);return{id:s,mesh:U,naturalWidth:n,naturalHeight:i,aspect:n/Math.max(1,i),albedoMap:S,normalMap:P,ormMap:C,shadowMap:N,dispose:()=>{U.skin.dispose(),U.hull.dispose(),S.dispose(),P.dispose(),C.dispose(),N.dispose()}}}class VM{bundles=new Map;assets;maxAnisotropy;constructor(e,t){this.assets=e,this.maxAnisotropy=t}get(e){const t=this.bundles.get(e);if(t)return t;const n=this.assets.get(e),i=WM(e,n,this.maxAnisotropy);return this.bundles.set(e,i),i}prewarmAll(e){const t=["player_jet","wingman","enemy_scout","enemy_gunship","enemy_laser","midboss_cruiser","boss_carrier","boss_foundry","enemy_raptor","enemy_mortar","enemy_shield_vanguard","enemy_splitter","enemy_seeker_mine"];for(let n=0;n<t.length;n++){const i=this.get(t[n]);e.initTexture(i.albedoMap),e.initTexture(i.normalMap),e.initTexture(i.ormMap),e.initTexture(i.shadowMap)}}dispose(){for(const e of this.bundles.values())e.dispose();this.bundles.clear()}}function Qi(s,e){const t=document.createElement("canvas");t.width=s,t.height=e;const n=t.getContext("2d");if(!n)throw new Error("Failed to create 2D canvas for procedural 3D texture");return[t,n]}function XM(){const[s,e]=Qi(256,256);e.clearRect(0,0,256,256);const t=[{x:138,y:142,r:84,a:.24},{x:96,y:146,r:62,a:.2},{x:180,y:148,r:60,a:.18}];for(const a of t){const r=e.createRadialGradient(a.x,a.y,a.r*.08,a.x,a.y,a.r);r.addColorStop(0,`rgba(92, 126, 162, ${a.a})`),r.addColorStop(.55,`rgba(74, 108, 146, ${a.a*.5})`),r.addColorStop(1,"rgba(60, 92, 128, 0)"),e.fillStyle=r,e.beginPath(),e.arc(a.x,a.y,a.r,0,Math.PI*2),e.fill()}const n=[{x:124,y:122,r:82,a:.44},{x:84,y:120,r:60,a:.36},{x:168,y:128,r:62,a:.34},{x:112,y:88,r:54,a:.34},{x:148,y:98,r:48,a:.28},{x:74,y:140,r:42,a:.22},{x:184,y:108,r:40,a:.2}];for(const a of n){const r=e.createRadialGradient(a.x-a.r*.16,a.y-a.r*.16,a.r*.06,a.x,a.y,a.r);r.addColorStop(0,`rgba(248, 250, 255, ${a.a})`),r.addColorStop(.45,`rgba(218, 232, 246, ${a.a*.62})`),r.addColorStop(.78,`rgba(170, 198, 224, ${a.a*.22})`),r.addColorStop(1,"rgba(140, 172, 206, 0)"),e.fillStyle=r,e.beginPath(),e.arc(a.x,a.y,a.r,0,Math.PI*2),e.fill()}const i=new Ri(s);return i.colorSpace=gt,i.needsUpdate=!0,i}function YM(){const[s,e]=Qi(192,192);e.clearRect(0,0,192,192);const t=[{x:96,y:96,r:70,a:.62},{x:72,y:86,r:48,a:.48},{x:122,y:102,r:46,a:.45},{x:94,y:66,r:42,a:.4},{x:104,y:124,r:40,a:.36}];for(const i of t){const a=e.createRadialGradient(i.x,i.y,i.r*.08,i.x,i.y,i.r);a.addColorStop(0,`rgba(42, 46, 56, ${i.a})`),a.addColorStop(.55,`rgba(26, 30, 38, ${i.a*.55})`),a.addColorStop(1,"rgba(16, 18, 24, 0)"),e.fillStyle=a,e.beginPath(),e.arc(i.x,i.y,i.r,0,Math.PI*2),e.fill()}const n=new Ri(s);return n.colorSpace=gt,n.needsUpdate=!0,n}function qM(){const[s,e]=Qi(128,256),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"rgba(255, 255, 255, 1.0)"),t.addColorStop(.28,"rgba(210, 246, 255, 0.90)"),t.addColorStop(.68,"rgba(92, 204, 255, 0.46)"),t.addColorStop(1,"rgba(30, 110, 255, 0.02)"),e.fillStyle=t,e.fillRect(0,0,128,256);let n=1337;const i=()=>(n=n*16807%2147483647,(n-1)/2147483646);for(let r=0;r<44;r++){const o=i()*128,l=i()*256,c=6+i()*16,h=36+i()*88,d=e.createRadialGradient(o,l,1,o,l,h*.5);d.addColorStop(0,"rgba(255, 255, 255, 0.42)"),d.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=d,e.fillRect(o-c*.5,l-h*.5,c,h),e.fillRect(o-c*.5,l-h*.5+256,c,h),e.fillRect(o-c*.5,l-h*.5-256,c,h)}const a=new Ri(s);return a.wrapS=Ts,a.wrapT=Ts,a.colorSpace=gt,a.needsUpdate=!0,a}function $M(){const[s,e]=Qi(256,256);e.clearRect(0,0,256,256);const t=128,n=128,i=e.createRadialGradient(t,n,86,t,n,122);i.addColorStop(0,"rgba(86, 220, 248, 0)"),i.addColorStop(.55,"rgba(86, 220, 248, 0.08)"),i.addColorStop(.84,"rgba(116, 232, 255, 0.55)"),i.addColorStop(.93,"rgba(215, 250, 255, 0.85)"),i.addColorStop(1,"rgba(86, 220, 248, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,122,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(130, 238, 255, 0.78)",e.lineWidth=2,e.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r-Math.PI/6,l=t+Math.cos(o)*108,c=n+Math.sin(o)*108;r===0?e.moveTo(l,c):e.lineTo(l,c)}e.closePath(),e.stroke(),e.strokeStyle="rgba(92, 224, 255, 0.35)",e.lineWidth=1.2,e.setLineDash([8,10]),e.beginPath(),e.arc(t,n,98,0,Math.PI*2),e.stroke(),e.setLineDash([]);const a=new Ri(s);return a.colorSpace=gt,a.needsUpdate=!0,a}function KM(){const[s,e]=Qi(128,128),t=e.createRadialGradient(64,64,2,64,64,62);t.addColorStop(0,"rgba(255, 255, 255, 1)"),t.addColorStop(.24,"rgba(255, 255, 255, 0.72)"),t.addColorStop(.58,"rgba(255, 255, 255, 0.18)"),t.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const n=new Ri(s);return n.colorSpace=gt,n.needsUpdate=!0,n}function ZM(){const[s,e]=Qi(256,64),t=e.createLinearGradient(0,0,256,0);t.addColorStop(0,"rgba(130, 80, 255, 0)"),t.addColorStop(.14,"rgba(138, 86, 255, 0.28)"),t.addColorStop(.28,"rgba(42, 214, 255, 0.62)"),t.addColorStop(.42,"rgba(176, 246, 255, 0.90)"),t.addColorStop(.5,"rgba(255, 255, 255, 1.0)"),t.addColorStop(.58,"rgba(176, 246, 255, 0.90)"),t.addColorStop(.72,"rgba(42, 214, 255, 0.62)"),t.addColorStop(.86,"rgba(138, 86, 255, 0.28)"),t.addColorStop(1,"rgba(130, 80, 255, 0)"),e.fillStyle=t,e.fillRect(0,0,256,64);const n=new Ri(s);return n.colorSpace=gt,n.needsUpdate=!0,n}function JM(){const[s,e]=Qi(160,160);e.clearRect(0,0,160,160);const t=80,n=80,i=e.createRadialGradient(t,n,18,t,n,74);i.addColorStop(0,"rgba(8, 10, 14, 0.96)"),i.addColorStop(.45,"rgba(14, 16, 22, 0.86)"),i.addColorStop(.76,"rgba(22, 24, 30, 0.42)"),i.addColorStop(1,"rgba(18, 20, 26, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,74,0,Math.PI*2),e.fill(),e.fillStyle="#0d1016",e.strokeStyle="#38404d",e.lineWidth=2.2,e.beginPath();const a=14;for(let l=0;l<a;l++){const c=l/a*Math.PI*2,h=l%2===0?44+Math.sin(l*3.7)*5:29+Math.cos(l*5.1)*4,d=t+Math.cos(c)*h,u=n+Math.sin(c)*h;l===0?e.moveTo(d,u):e.lineTo(d,u)}e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(10, 12, 16, 0.9)",e.lineWidth=1.8;for(let l=0;l<8;l++){const c=l*.78+.2;e.beginPath(),e.moveTo(t+Math.cos(c)*16,n+Math.sin(c)*16),e.lineTo(t+Math.cos(c+.08)*42,n+Math.sin(c+.08)*42),e.lineTo(t+Math.cos(c-.05)*62,n+Math.sin(c-.05)*62),e.stroke()}const r=e.createRadialGradient(t,n,2,t,n,22);r.addColorStop(0,"rgba(255, 118, 46, 0.58)"),r.addColorStop(.5,"rgba(140, 38, 16, 0.28)"),r.addColorStop(1,"rgba(20, 10, 8, 0)"),e.fillStyle=r,e.beginPath(),e.arc(t,n,22,0,Math.PI*2),e.fill();const o=new Ri(s);return o.colorSpace=gt,o.needsUpdate=!0,o}function QM(){const s=XM(),e=YM(),t=qM(),n=$M(),i=KM(),a=ZM(),r=JM();return{cloud:s,smoke:e,flameNoise:t,hexShield:n,softGlow:i,beamStrip:a,scorchCrater:r,dispose:()=>{s.dispose(),e.dispose(),t.dispose(),n.dispose(),i.dispose(),a.dispose(),r.dispose()}}}const jM=Mn.degToRad(34),ir=44,eS=50,tS=70,Go=-1.05,zo=.43,Ho=.38;function an(s,e,t){return s<e?e:s>t?t:s}class nS{hudCanvas;hudCtx;webglCanvas;webglRenderer;scene;camera;envRT;shadowGroup=new An;composer;bloomPass;fxaaPass;outputPass;textures;pbrCache;models;env3d;effects3d;playerRig;wingmanRigs=[];enemyPool=new Map;activeEnemies=new Map;hudRenderer;quality;viewport={cssW:H,cssH:be,scale:1,offsetX:0,offsetY:0,renderScale:1};cameraFit={camY:42,camZ:16,lookZ:.65};camFollowX=0;currentFov=ir;bossAtmosphere=0;letterboxAmount=0;lastDrawCalls=0;contextLost=!1;onContextLost=e=>{e.preventDefault(),this.contextLost=!0};onContextRestored=()=>{this.contextLost=!1,this.resize()};frameLights=[];projVec=new z;raycaster=new wm;ndcVec=new Ie;playPlane=new ri(new z(0,1,0),0);intersectPoint=new z;constructor(e){this.hudCanvas=e.hudCanvas,this.hudRenderer=e.hudRenderer??null,this.quality=e.quality??_s.high;const t=e.assets??Ms;this.hudCanvas.style.position="relative",this.hudCanvas.style.zIndex="2",this.hudCanvas.style.background="transparent";const n=this.hudCanvas.getContext("2d",{alpha:!0});if(!n)throw new Error("Failed to create transparent 2D HUD context for Renderer3D");this.hudCtx=n;const i=this.hudCanvas.parentElement??document.body,a=i.querySelector("#game-canvas-3d");a&&a.remove();const r=document.createElement("canvas");r.id="game-canvas-3d",r.style.position="absolute",r.style.inset="0",r.style.width="100%",r.style.height="100%",r.style.display="block",r.style.pointerEvents="none",r.style.zIndex="1",i.insertBefore(r,this.hudCanvas),this.webglCanvas=r,r.addEventListener("webglcontextlost",this.onContextLost,!1),r.addEventListener("webglcontextrestored",this.onContextRestored,!1);const o=new yM({canvas:r,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1});o.outputColorSpace=gt,o.toneMapping=Xr,o.toneMappingExposure=1.04,o.shadowMap.enabled=!1,o.info.autoReset=!1,this.webglRenderer=o;const l=o.capabilities.getMaxAnisotropy(),c=new gu;this.textures=QM(),this.pbrCache=new VM(t,l),this.pbrCache.prewarmAll(o),this.env3d=new kM(this.textures,t,l),c.background=this.env3d.fogColor;const h=new ma(o),d=new MM;this.envRT=h.fromScene(d,.04),c.environment=this.envRT.texture,c.environmentIntensity=.38,d.dispose(),h.dispose();const u=new Lh(16773596,1.52);u.position.set(-16,26,-12),c.add(u);const f=new vm(8965375,1715268,.92);c.add(f);const p=new Lh(5425407,.65);p.position.set(14,12,18),c.add(p);const v=new En(ir,H/be,1,180);this.camera=v,this.scene=c,c.add(this.env3d.group),c.add(this.shadowGroup),this.models=new OM(this.textures,this.pbrCache),this.effects3d=new LM(this.textures),c.add(this.effects3d.group),this.playerRig=this.models.createPlayerRig(),c.add(this.playerRig.root),this.shadowGroup.add(this.playerRig.shadowMesh);for(let w=0;w<4;w++){const E=this.models.createWingmanRig();E.root.visible=!1,E.shadowMesh.visible=!1,c.add(E.root),this.shadowGroup.add(E.shadowMesh),this.wingmanRigs.push(E)}this.prewarmEnemyPool("scout",10),this.prewarmEnemyPool("interceptor",4),this.prewarmEnemyPool("gunship",3),this.prewarmEnemyPool("laser_drone",3),this.prewarmEnemyPool("shield_vanguard",2),this.prewarmEnemyPool("splitter",3),this.prewarmEnemyPool("seeker_mine",4);const m=new wM(o),g=new EM(c,v),M=new Rs(new Ie(270,480),.17,.13,1.15),b=new Bu(CM),_=new TM;m.addPass(g),m.addPass(M),m.addPass(b),m.addPass(_),this.composer=m,this.bloomPass=M,this.fxaaPass=b,this.outputPass=_,this.setQualityProfile(this.quality)}prewarmEnemyPool(e,t){const n=this.enemyPool.get(e)??[];for(let i=0;i<t;i++){const a=this.models.createEnemyRig(e);a.root.visible=!1,a.shadowMesh.visible=!1,this.scene.add(a.root),this.shadowGroup.add(a.shadowMesh),n.push(a)}this.enemyPool.set(e,n)}acquireEnemyRig(e){const t=this.enemyPool.get(e);if(t&&t.length>0){const i=t.pop();return i.root.visible=!0,i.shadowMesh.visible=!0,i}const n=this.models.createEnemyRig(e);return this.scene.add(n.root),this.shadowGroup.add(n.shadowMesh),n}releaseEnemyRig(e,t){t.root.visible=!1,t.shadowMesh.visible=!1,t.topMesh.material=t.origTopMat;const n=this.enemyPool.get(e)??[];n.push(t),this.enemyPool.set(e,n)}setRigHitFlash(e,t){const n=t?e.hitFlashMat:e.origTopMat;e.topMesh.material!==n&&(e.topMesh.material=n)}setHudRenderer(e){this.hudRenderer=e}setExposure(e){this.webglRenderer.toneMappingExposure=an(e,.4,2.2)}getExposure(){return Number(this.webglRenderer.toneMappingExposure.toFixed(2))}getDrawCalls(){return this.lastDrawCalls}getViewportTransform(){return this.viewport}setQualityProfile(e){this.quality=e;const t=e.tier==="high",n=e.tier==="medium";this.shadowGroup.visible=e.shadows,this.bloomPass.enabled=t||n,this.fxaaPass.enabled=t,this.env3d.applyQuality(e),this.resize()}resize(){const e=this.hudCanvas.parentElement,t=e?e.getBoundingClientRect():this.hudCanvas.getBoundingClientRect(),n=t.width>1?t.width:H,i=t.height>1?t.height:be,a=Math.min(n/H,i/be),r=(n-H*a)*.5,o=(i-be*a)*.5,l=Jd(this.quality);this.viewport={cssW:n,cssH:i,scale:a,offsetX:r,offsetY:o,renderScale:l};const c=Math.max(1,Math.round(n*l)),h=Math.max(1,Math.round(i*l));if((this.hudCanvas.width!==c||this.hudCanvas.height!==h)&&(this.hudCanvas.width=c,this.hudCanvas.height=h),this.webglRenderer.setPixelRatio(l),this.webglRenderer.setSize(n,i,!1),this.camera.aspect=n/Math.max(1,i),this.cameraFit=PM(this.camera,ir,tS),this.camera.position.set(this.camFollowX,this.cameraFit.camY,this.cameraFit.camZ),this.camera.lookAt(this.camFollowX*.45,0,this.cameraFit.lookZ),this.camera.updateProjectionMatrix(),!this.bloomPass.enabled&&!this.fxaaPass.enabled)return;this.composer.setPixelRatio(l),this.composer.setSize(n,i);const d=this.quality.tier==="high"?2:4,u=Math.max(64,Math.floor(n*l/d)),f=Math.max(64,Math.floor(i*l/d));this.bloomPass.resolution.set(u,f),this.bloomPass.setSize(u,f);const p=this.fxaaPass.material.uniforms.resolution;p&&p.value.set(1/Math.max(1,n*l),1/Math.max(1,i*l))}clientToGame(e,t,n){const i=Math.max(1,n.width),a=Math.max(1,n.height);this.ndcVec.set((e-n.left)/i*2-1,-((t-n.top)/a*2-1)),this.raycaster.setFromCamera(this.ndcVec,this.camera);const r=this.raycaster.ray.intersectPlane(this.playPlane,this.intersectPoint);return r?{x:RM(r.x),y:sd(r.z)}:null}collectFrameLights(e,t){const n=this.frameLights;n.length=0;const i=Math.min(4,this.quality.maxDynamicLights);if(i<=0)return;const a=t.getDynamicLights?.();if(a&&a.length>0)for(let r=0;r<a.length&&n.length<i;r++){const o=a[r];o.intensity>.02&&n.push(o)}for(let r=0;r<e.skills.empWaves.length&&n.length<i;r++){const o=e.skills.empWaves[r];!o.active||o.alpha<=.03||n.push({x:o.x,y:o.y,radius:Math.max(120,o.radius*1.15),color:"#38e8ff",intensity:o.alpha*.85})}if(e.skills.beam.active&&n.length<i){const r=e.skills.beam,o=r.phase==="charge"?.55:r.phase==="fade"?.45:.95;n.push({x:r.x,y:Math.max(120,r.y-220),radius:260,color:"#4de4ff",intensity:o})}}render(e,t,n){const i=an(e.unscaledDt||.016666666666666666,.001,.05),a=an(e.renderAlpha??1,0,1);this.textures.flameNoise.offset.y=(this.textures.flameNoise.offset.y-i*6.8)%1;const r=e.boss.active||e.boss.warningActive?1:0;this.bossAtmosphere+=(r-this.bossAtmosphere)*Math.min(1,i*2.8);const o=e.skills.beam.active&&e.skills.beam.phase!=="fade"?1:0;this.letterboxAmount+=(o-this.letterboxAmount)*Math.min(1,i*9);const l=Pt(e.player.prevX,e.player.x,a),c=Pt(e.player.prevY,e.player.y,a),h=Rt(l),d=bt(c),u=1-Math.exp(-i*10),f=an(h*.14,-1.55,1.55);this.camFollowX+=(f-this.camFollowX)*u;const v=e.skills.beam.active||e.skills.storm.active||e.skills.bulletTime.active||e.skills.empWaves.length>0?eS:ir,m=this.currentFov+(v-this.currentFov)*Math.min(1,i*7.5);Math.abs(m-this.currentFov)>.02&&(this.currentFov=m,this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());let g=0,M=0,b=0;if(e.screen.shakeTime>0&&e.screen.shakeIntensity>0){const E=Math.max(0,e.screen.shakeDuration-e.screen.shakeTime),y=Math.exp(-E*7.5),S=e.screen.shakeIntensity*.042*y,P=e.time;g=(Math.sin(P*43.7)*.65+Math.sin(P*89.3)*.35)*S,M=(Math.cos(P*51.1)*.65+Math.sin(P*73.9)*.35)*S,b=Math.sin(P*37.9)*S*.018}this.camera.position.set(this.camFollowX+g,this.cameraFit.camY+M,this.cameraFit.camZ),this.camera.lookAt(this.camFollowX*.45,0,this.cameraFit.lookZ),b!==0&&this.camera.rotateZ(b),this.camera.updateMatrixWorld(),this.ndcVec.set(0,1),this.raycaster.setFromCamera(this.ndcVec,this.camera);const _=this.raycaster.ray.intersectPlane(this.playPlane,this.intersectPoint);e.visibleTop=_?Math.min(0,sd(_.z)):0,this.collectFrameLights(e,n);const w=this.syncPlayerAndWingmen(e,h,d,a);this.syncEnemies(e,a),this.env3d.update(e,this.bossAtmosphere,i,this.playerRig.root.position,this.frameLights),this.effects3d.update(e,n,a,i,h,d,w,this.playerRig.wingSpanWorld,this.playerRig.wingTailZWorld),this.contextLost||(this.webglRenderer.info.reset(),!this.bloomPass.enabled&&!this.fxaaPass.enabled?this.webglRenderer.render(this.scene,this.camera):this.composer.render(),this.lastDrawCalls=this.webglRenderer.info.render.calls),this.render2DOverlay(e,n,a)}syncPlayerAndWingmen(e,t,n,i){const a=e.player,r=a.alive||e.phase==="title";this.playerRig.root.visible=r,this.playerRig.shadowMesh.visible=r;const o=-an(a.roll,-1,1)*jM;if(r){this.playerRig.root.position.set(t,.22,n);const l=an(-a.vy/680,-.13,.15);this.playerRig.root.rotation.set(l,0,o);const c=1-Math.abs(Math.sin(o))*.28;this.playerRig.shadowMesh.position.set(t+zo,Go,n+Ho),this.playerRig.shadowMesh.rotation.set(0,0,0),this.playerRig.shadowMesh.scale.set(this.playerRig.baseShadowScaleX*c,1,this.playerRig.baseShadowScaleZ),this.setRigHitFlash(this.playerRig,a.hitFlashTimer>0);const h=this.playerRig.origTopMat;h.opacity=a.invulnTimer>0?.9+.1*Math.abs(Math.sin(e.time*9)):1;const d=.92+an(-a.vy/500,-.15,.35)+Math.sin(e.time*29)*.065;for(let u=0;u<this.playerRig.flames.length;u++)this.playerRig.flames[u].scale.z=d;if(this.playerRig.shieldMesh){const u=this.playerRig.shieldMesh,f=an(a.shieldBreakFlash/.45,0,1);u.visible=a.shield>0||f>0,u.scale.setScalar(f>0?1+(1-f)*.32:1),u.material.opacity=f>0?f:.66+Math.sin(e.time*3.2)*.09}}for(let l=0;l<this.wingmanRigs.length;l++){const c=this.wingmanRigs[l];if(r&&l<a.wingmanUnits.length){const h=a.wingmanUnits[l],d=Rt(Pt(h.prevX,h.x,i)),u=bt(Pt(h.prevY,h.y,i));c.root.visible=!0,c.root.position.set(d,.14,u),c.root.rotation.set(0,-h.angle*.25,-a.roll*.35),c.shadowMesh.visible=!0,c.shadowMesh.position.set(d+zo*.85,Go,u+Ho*.85),c.shadowMesh.rotation.set(0,-h.angle*.25,0)}else c.root.visible=!1,c.shadowMesh.visible=!1}return o}syncEnemies(e,t){const n=new Set;for(let i=0;i<e.enemies.length;i++){const a=e.enemies[i];n.add(a.id);let r=this.activeEnemies.get(a.id);(!r||r.kind!==a.kind)&&(r&&this.releaseEnemyRig(r.kind,r.rig),r={kind:a.kind,rig:this.acquireEnemyRig(a.kind)},this.activeEnemies.set(a.id,r));const o=r.rig,l=Rt(Pt(a.prevX,a.x,t)),c=bt(Pt(a.prevY,a.y,t)),h=a.isBoss?.44:a.isMidBoss?.34:.16;o.root.position.set(l,h,c);let d=1;a.kind==="splitter"&&(a.aiData.isChild??0)>0?d=.62:a.kind==="gunship"&&a.width>100&&(d=1.12),o.root.scale.setScalar(d);const u=a.isBoss||a.isMidBoss?an(-a.vx/480,-.14,.14):an(-a.vx/260,-.38,.38);o.root.rotation.set(0,-a.angle,u);const f=a.isBoss?1.35:a.isMidBoss?1.18:.95;if(o.shadowMesh.position.set(l+zo*f,Go,c+o.topMesh.position.z+Ho*f),o.shadowMesh.rotation.set(0,-a.angle,0),o.shadowMesh.scale.set(o.baseShadowScaleX*d,1,o.baseShadowScaleZ*d),this.setRigHitFlash(o,a.hitFlash>0),o.frontShieldMesh){const v=(a.aiData.frontShield??0)>0;if(o.frontShieldMesh.visible=v,v){const m=1+Math.sin(e.time*9+a.id)*.035;o.frontShieldMesh.scale.set(m,1,m)}}if(o.shieldMesh){const v=a.aiData.invuln!==void 0&&a.aiData.invuln>0,m=a.kind==="transport"||a.kind==="splitter"||v||a.shielded&&a.kind!=="shield_vanguard";o.shieldMesh.visible=m,m&&(o.shieldMesh.rotation.y=-e.time*(a.kind==="transport"?1.1:.85))}if(o.spinner&&(o.spinner.rotation.y=e.time*3.6+a.id),o.accentMeshes){const v=a.kind==="seeker_mine"?14:8.5,m=.88+Math.sin(e.time*v+a.id)*.22;for(let g=0;g<o.accentMeshes.length;g++)o.accentMeshes[g].scale.y=m*.72}if(o.reactor){const v=a.isBoss?4.8+e.boss.phase*2.6:5.5,m=1+Math.sin(e.time*v+a.id)*.14;o.reactor.rotation.y=e.time*(a.isBoss?1.3+e.boss.phase*.45:1.4),o.reactor.scale.set(m,1,m)}if(o.turrets&&a.turrets.length>0)for(let v=0;v<o.turrets.length&&v<a.turrets.length;v++){const m=o.turrets[v],g=a.turrets[v];m.mount.visible=!g.destroyed,m.hpRingMesh.visible=!g.destroyed,m.craterMesh.visible=g.destroyed,g.destroyed||(m.mount.rotation.y=-(g.angle-Math.PI*.5),m.hpUniforms.uRatio.value=an(g.hp/Math.max(1,g.maxHp),0,1),m.hpUniforms.uFlash.value=g.hitFlash>0?1:0)}const p=.9+Math.sin(e.time*36+a.id*1.7)*.18;for(let v=0;v<o.flames.length;v++){const m=a.isBoss?v%2===0?1.35:1.05:a.isMidBoss?1.45:1.02;o.flames[v].scale.z=m*p}}for(const[i,a]of this.activeEnemies.entries())n.has(i)||(this.releaseEnemyRig(a.kind,a.rig),this.activeEnemies.delete(i))}render2DOverlay(e,t,n){const i=this.hudCtx,a=this.viewport;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,this.hudCanvas.width,this.hudCanvas.height);const r=a.scale*a.renderScale;i.setTransform(r,0,0,r,a.offsetX*a.renderScale,a.offsetY*a.renderScale);const o=-a.offsetX/Math.max(.001,a.scale),l=-a.offsetY/Math.max(.001,a.scale),c=a.cssW/Math.max(.001,a.scale),h=a.cssH/Math.max(.001,a.scale);for(let u=0;u<e.enemies.length;u++){const f=e.enemies[u];if(f.isBoss||f.isMidBoss||f.hp<=0||f.hp>=f.maxHp||f.maxHp<=25)continue;const p=Rt(Pt(f.prevX,f.x,n)),v=bt(Pt(f.prevY,f.y,n)-f.height*.55-8);if(this.projVec.set(p,.45,v).project(this.camera),this.projVec.z>1)continue;const m=(this.projVec.x*.5+.5)*a.cssW,g=(-this.projVec.y*.5+.5)*a.cssH,M=(m-a.offsetX)/Math.max(.001,a.scale),b=(g-a.offsetY)/Math.max(.001,a.scale),_=an(f.width*.5,22,54),w=3,E=an(f.hp/f.maxHp,0,1);i.fillStyle="rgba(6, 12, 26, 0.82)",i.fillRect(M-_*.5,b,_,w),i.fillStyle=f.kind==="transport"?"#ffd65c":"#ff3d74",i.fillRect(M-_*.5,b,_*E,w)}if(this.letterboxAmount>.02){const u=20*this.letterboxAmount;i.fillStyle=`rgba(3, 6, 14, ${(.58*this.letterboxAmount).toFixed(3)})`,i.fillRect(o,l,c,u),i.fillRect(o,l+h-u,c,u)}const d=e.screen;if(d.flashAlpha>.01&&(i.save(),i.fillStyle=d.flashColor||"#ffffff",i.globalAlpha=an(d.flashAlpha*.42,0,.42),i.fillRect(o,l,c,h),i.restore()),d.bannerTimer>0&&d.bannerText&&this.renderBanner(i,e),t.renderFloatingTexts&&e.floatingTexts.length>0&&t.renderFloatingTexts(i,e),this.hudRenderer){i.save(),this.hudRenderer(i,e),i.restore(),i.save(),i.globalCompositeOperation="destination-out",i.fillStyle="rgba(0, 0, 0, 0.95)",i.beginPath();const u=.5*h*this.camera.projectionMatrix.elements[5];for(const f of e.enemyBullets){const p=Rt(Pt(f.prevX,f.x,n)),v=bt(Pt(f.prevY,f.y,n));this.projVec.set(p,Ou,v).applyMatrix4(this.camera.matrixWorldInverse);const m=Gu(f)*u/-this.projVec.z;this.projVec.applyMatrix4(this.camera.projectionMatrix);const g=l+(.5-this.projVec.y*.5)*h;if(g-m>110&&g+m<be-140)continue;const M=o+(.5+this.projVec.x*.5)*c;i.moveTo(M+m,g),i.arc(M,g,m,0,Math.PI*2)}i.fill(),i.restore()}}renderBanner(e,t){const n=t.screen,i=an(n.bannerTimer/.35,0,1),a=n.bannerColor||"#38e8ff";if(e.save(),e.globalAlpha=i,e.textAlign="center",e.textBaseline="middle",t.stage.elapsed<3&&n.bannerText===t.stage.actLabel&&n.bannerSubtext){e.font='600 14px "PingFang SC", "Microsoft YaHei", sans-serif';const o=e.measureText(n.bannerSubtext).width+36,l=(H-o)/2;e.fillStyle="rgba(5, 14, 27, 0.68)",e.fillRect(l,74,o,30),e.fillStyle=a,e.fillRect(l,74,2,30),e.fillRect(l+o-2,74,2,30),e.fillText(n.bannerSubtext,H/2,89),e.restore();return}const r=248;e.fillStyle="rgba(5, 10, 22, 0.74)",e.fillRect(0,r-38,H,76),e.fillStyle=a,e.fillRect(0,r-38,H,2),e.fillRect(0,r+36,H,2),e.font='800 22px "PingFang SC", "Microsoft YaHei", sans-serif',e.fillStyle="#f2f9ff",e.fillText(n.bannerText,H*.5,r-9),n.bannerSubtext&&(e.font='600 12px "PingFang SC", "Microsoft YaHei", sans-serif',e.fillStyle=a,e.fillText(n.bannerSubtext,H*.5,r+17)),e.restore()}dispose(){this.webglCanvas.removeEventListener("webglcontextlost",this.onContextLost,!1),this.webglCanvas.removeEventListener("webglcontextrestored",this.onContextRestored,!1),this.bloomPass.dispose(),this.outputPass.dispose(),this.composer.dispose(),this.envRT.dispose(),this.env3d.dispose(),this.effects3d.dispose(),this.models.dispose(),this.pbrCache.dispose(),this.textures.dispose(),this.webglRenderer.dispose(),this.webglCanvas.remove()}}function qi(s){if(!(typeof navigator>"u")&&typeof navigator.vibrate=="function")try{navigator.vibrate(s)}catch{}}const sr=28,_d=58,bd=42,ar=470,xd=3400,wd=3e3,zu=140,Td=44,iS=3.2,Ed={1:[{x:-50,y:14}],2:[{x:-52,y:14},{x:52,y:14}],3:[{x:-56,y:18},{x:56,y:18},{x:0,y:-46}],4:[{x:-48,y:12},{x:48,y:12},{x:-86,y:30},{x:86,y:30}]},Gi=[0,0,0,0];let Sr=0;function sS(){for(let s=0;s<Gi.length;s++)Gi[s]=0;Sr=0}function dt(s){return Math.max(-1,Math.min(1,s/H*2-1))}function Nn(s,e,t){return s<e?e:s>t?t:s}function aS(s){let e=s.input.moveX,t=s.input.moveY;if(e===0&&t===0){const i=s.input.keys;(i.KeyA||i.ArrowLeft||i.a||i.A)&&(e-=1),(i.KeyD||i.ArrowRight||i.d||i.D)&&(e+=1),(i.KeyW||i.ArrowUp||i.w||i.W)&&(t-=1),(i.KeyS||i.ArrowDown||i.s||i.S)&&(t+=1)}const n=Math.hypot(e,t);return n>1&&(e/=n,t/=n),{dx:e,dy:t}}function ba(s){const e=s.player,t=Nn(Math.floor(e.wingmen),0,Kn);for(e.wingmen=t;e.wingmanUnits.length<t;){const i=e.wingmanUnits.length,a=Ed[t]?.[i]??{x:-50,y:14},r={x:e.x+a.x*.5,y:e.y+a.y*.5,targetOffsetX:a.x,targetOffsetY:a.y,fireCooldown:.08*i,angle:0};e.wingmanUnits.push(r),Gi[i]=0}e.wingmanUnits.length>t&&(e.wingmanUnits.length=t);const n=Ed[t];if(n)for(let i=0;i<e.wingmanUnits.length;i++)e.wingmanUnits[i].targetOffsetX=n[i].x,e.wingmanUnits[i].targetOffsetY=n[i].y}function rS(s,e,t){const n=s.player;if(!n.alive)return;n.invulnTimer>0&&(n.invulnTimer=Math.max(0,n.invulnTimer-e)),n.hitFlashTimer>0&&(n.hitFlashTimer=Math.max(0,n.hitFlashTimer-e)),n.shieldBreakFlash>0&&(n.shieldBreakFlash=Math.max(0,n.shieldBreakFlash-e)),n.shield<n.maxShield?(n.shieldRechargeTimer+=e,n.shieldRechargeTimer>=n.shieldRechargeDelay&&(n.shield=n.maxShield,n.shieldRechargeTimer=0,s.pushAudio("shield_recharge",.9,dt(n.x)),s.spawnText(n.x,n.y-40,"护盾充满","#38e8ff",15,!0),t.spawn(s,{kind:"ring",x:n.x,y:n.y,size:16,endSize:64,color:"#38e8ff",alpha:.85,life:.36,additive:!0}))):n.shieldRechargeTimer=0;const i=n.x,a=n.y,{dx:r,dy:o}=aS(s),l=r!==0||o!==0||s.input.mode==="keyboard";if(s.input.mode==="pointer"&&s.input.pointerActive&&r===0&&o===0){const u=Nn(s.input.pointerX,sr,H-sr),f=Nn(s.input.pointerY,_d,be-bd);n.targetX=u,n.targetY=f;const p=1-Math.exp(-24*e);n.x+=(u-n.x)*p,n.y+=(f-n.y)*p,e>1e-4&&(n.vx=(n.x-i)/e,n.vy=(n.y-a)/e)}else if(l){if(r!==0)n.vx+=r*xd*e,n.vx=Nn(n.vx,-ar,ar);else{const u=wd*e;Math.abs(n.vx)<=u?n.vx=0:n.vx-=Math.sign(n.vx)*u}if(o!==0)n.vy+=o*xd*e,n.vy=Nn(n.vy,-ar,ar);else{const u=wd*e;Math.abs(n.vy)<=u?n.vy=0:n.vy-=Math.sign(n.vy)*u}n.x+=n.vx*e,n.y+=n.vy*e,n.targetX=n.x,n.targetY=n.y}else n.vx*=Math.exp(-12*e),n.vy*=Math.exp(-12*e);const c=Nn(n.x,sr,H-sr),h=Nn(n.y,_d,be-bd);c!==n.x&&(n.x=c,n.vx=0),h!==n.y&&(n.y=h,n.vy=0);const d=Nn(n.vx/340,-1,1);if(n.roll+=(d-n.roll)*(1-Math.exp(-15*e)),Sr+=e,Sr>=.045){Sr=0;const u=11-Math.abs(n.roll)*2.5;t.spawn(s,{kind:"trail",x:n.x-u,y:n.y+30,vx:-n.vx*.08+(Math.random()-.5)*18,vy:150+Math.random()*55,size:5,endSize:1,color:"#38e8ff",alpha:.72,life:.16,additive:!0}),t.spawn(s,{kind:"trail",x:n.x+u,y:n.y+30,vx:-n.vx*.08+(Math.random()-.5)*18,vy:150+Math.random()*55,size:5,endSize:1,color:"#38e8ff",alpha:.72,life:.16,additive:!0})}oS(s,e,t)}function oS(s,e,t){const n=s.player;if(ba(s),n.wingmanUnits.length===0)return;const i=1-Math.exp(-13*e);for(let a=0;a<n.wingmanUnits.length;a++){const r=n.wingmanUnits[a],o=s.time*3.4+a*1.57,l=Math.sin(o)*4.5,c=Math.cos(o*1.3)*5,h=Nn(n.x+r.targetOffsetX+l,18,H-18),d=Nn(n.y+r.targetOffsetY+c,36,be-24),u=r.x;if(r.x+=(h-r.x)*i,r.y+=(d-r.y)*i,r.angle=Nn((r.x-u)*.06,-.35,.35),r.fireCooldown>0&&(r.fireCooldown=Math.max(0,r.fireCooldown-e)),Gi[a]=Math.max(0,(Gi[a]??0)-e),Gi[a]<=0&&s.enemyBullets.length>0){let f=-1,p=Td*Td;for(let v=0;v<s.enemyBullets.length;v++){const m=s.enemyBullets[v];if(m.y>n.y+32)continue;const g=m.x-r.x,M=m.y-r.y,b=g*g+M*M;b<=p&&(p=b,f=v)}if(f>=0){const v=s.enemyBullets[f];s.enemyBullets.splice(f,1),Gi[a]=iS,s.stats.bulletsCleared+=1,s.stats.score+=40,s.player.energy=Math.min(s.player.maxEnergy,s.player.energy+3*s.player.perks.energyGainMult),s.lightningArcs.push({x1:r.x,y1:r.y,x2:v.x,y2:v.y,color:"#67f5ff",life:.14,maxLife:.14,width:2.2}),t.spawnBulletClearBurst(s,v.x,v.y,"#67f5ff"),t.spawnHitSpark(s,v.x,v.y,"#ffffff",5),s.pushAudio("graze",.55,dt(r.x))}}}}function lS(s,e,t=zu){const n=s.player.x,i=s.player.y,a=t*t;let r=0;for(let o=s.enemyBullets.length-1;o>=0;o--){const l=s.enemyBullets[o],c=l.x-n,h=l.y-i;c*c+h*h<=a&&(s.enemyBullets.splice(o,1),r++,s.stats.bulletsCleared+=1,e.spawnBulletClearBurst(s,l.x,l.y,"#38e8ff"))}return e.spawn(s,{kind:"ring",x:n,y:i,size:20,endSize:t,color:"#38e8ff",alpha:.85,life:.3,additive:!0}),r}function Hu(s,e,t=1,n="bullet"){const i=s.player;if(!i.alive||i.invulnTimer>0||s.skills.beam.active)return!1;const a=n==="collision";if(i.shieldRechargeTimer=0,i.invulnTimer=tp,i.hitFlashTimer=.28,lS(s,e,zu),i.shield>0){i.shield=Math.max(0,i.shield-1),i.shieldBreakFlash=.45,s.pushAudio("shield_break",1,dt(i.x)),s.addShake(a?12:8,a?.3:.25),s.addFlash(a?"#ff4d6d":"#38e8ff",a?.34:.26),qi([30,20,35]),a?(e.spawnHitSpark(s,i.x,i.y-12,"#ff9b3d",8),s.spawnText(i.x,i.y-40,"机身碰撞!","#ff5c8a",18,!0)):s.spawnText(i.x,i.y-38,"护盾吸收!","#67f5ff",17,!0);const r=s.skills.bulletTime;return i.shield===0&&r.cooldown<=0&&(r.active=!0,r.duration=2,r.timer=2,r.timeScale=.3,r.cooldown=8,s.screen.slowMoScale=.3,s.screen.vignetteColor="#38bdf8",s.screen.vignetteAlpha=.42,s.pushAudio("bullet_time",.95),s.spawnText(i.x,i.y-64,"✦ 星辰凝滞","#a78bfa",18,!0)),!0}return i.hp=Math.max(0,i.hp-t),s.stats.damageTaken+=t,s.stats.noDamage=!1,s.stats.combo=Math.floor(s.stats.combo*.5),s.pushAudio("player_hit",1,dt(i.x)),s.addShake(a?15:13,.36),s.triggerHitStop(a?.07:.055),s.addFlash("#ff3b6b",a?.44:.38),qi([45,25,55]),e.spawnExplosion(s,i.x,i.y,.85,"#ff5c8a"),a?(e.spawnHitSpark(s,i.x,i.y-10,"#ffb74d",10),s.spawnText(i.x,i.y-40,"机身碰撞!","#ff4d6d",19,!0)):s.spawnText(i.x,i.y-38,"护甲受损!","#ff5c8a",18,!0),i.hp<=0&&(i.alive=!1,s.playerLaser.active=!1,e.spawnExplosion(s,i.x,i.y,1.8,"#ff4d7d"),s.addShake(18,.5),s.pushAudio("gameover_jingle",1),s.phase="gameover"),!0}const Dt="#ff2e63",Gn="#ff4d9e",Xt="#ff6b3d";function Wu(s){const e=s/H*2-1;return Math.max(-1,Math.min(1,e))}function Ye(s,e,t){return s<e?e:s>t?t:s}function mi(s,e){const t=Math.hypot(e.vx,e.vy),n=Math.atan2(e.vy,e.vx),i=e.maxLife??8.5,a={id:s.allocId(),x:e.x,y:e.y,vx:e.vx,vy:e.vy,radius:e.radius??6.5,color:e.color??Dt,coreColor:e.coreColor??"#ffffff",angle:n,speed:t,homingTurnRate:e.homingTurnRate??0,grazed:!1,life:i,maxLife:i,damage:e.damage??1};return s.enemyBullets.push(a),a}function Ur(s,e,t,n,i,a,r={}){const o=Math.atan2(i-t,n-e);return mi(s,{x:e,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a,...r})}function on(s,e,t,n,i,a,r,o={}){if(i<=0)return;if(i===1){mi(s,{x:e,y:t,vx:Math.cos(n)*r,vy:Math.sin(n)*r,...o});return}const l=n-a*.5,c=a/(i-1);for(let h=0;h<i;h++){const d=l+c*h;mi(s,{x:e,y:t,vx:Math.cos(d)*r,vy:Math.sin(d)*r,...o})}}function na(s,e,t,n,i,a,r={}){if(n<=0)return;const o=Math.PI*2/n;for(let l=0;l<n;l++){const c=i+o*l;mi(s,{x:e,y:t,vx:Math.cos(c)*a,vy:Math.sin(c)*a,...r})}}function Ci(s,e){const t={id:s.allocId(),kind:e.kind,x1:e.x1,y1:e.y1,x2:e.x2,y2:e.y2,width:e.width??12,timer:e.duration,duration:e.duration,color:e.color??Dt,ownerId:e.ownerId??null,active:!0};return s.telegraphs.push(t),t}function li(s,e,t,n,i={}){const a=e==="score_gem",r={id:s.allocId(),kind:e,x:Ye(t,24,H-24),y:Ye(n,24,be-24),vx:i.vx??(Math.random()-.5)*80,vy:i.vy??-50-Math.random()*45,radius:a?12:16,value:i.value??(a?260:e==="energy"?35:250),age:0,magnetized:!!i.forceMagnet,forceMagnet:!!i.forceMagnet};return s.pickups.push(r),r}function Nr(s,e,t=3){const n=s.enemyBullets.length;if(n===0)return 0;const i=Math.max(1,Math.ceil(n/14));let a=0,r=0;for(let u=0;u<n;u++){const f=s.enemyBullets[u];a+=f.x,r+=f.y,u%i===0&&e.spawnBulletClearBurst(s,f.x,f.y,"#34f59a")}const o=Ye(a/n,70,H-70),l=Ye(r/n,110,be*.65),c=Math.max(1,Math.min(t,Math.ceil(n/8))),h=n*120,d=Math.round(h/c);for(let u=0;u<c;u++){const f=c===1?0:(u/(c-1)-.5)*90;li(s,"score_gem",o+f,l+(Math.random()-.5)*28,{vx:f*1.1,vy:-55-Math.random()*30,value:d,forceMagnet:!0})}return s.enemyBullets.length=0,s.stats.bulletsCleared+=n,s.stats.score+=n*60,n>=4&&s.spawnText(o,l-22,`清弹 x${n} +${h}`,"#34f59a",17,!0),n}function Vu(s,e){for(let t=s.telegraphs.length-1;t>=0;t--)s.telegraphs[t].ownerId===e&&s.telegraphs.splice(t,1)}function Xu(s,e,t,n=1150){return{x2:s+Math.cos(t)*n,y2:e+Math.sin(t)*n}}function Yu(s,e,t,n={}){const i=n.hoverY??118+Math.random()*115,a={id:s.allocId(),kind:"scout",spriteKey:"enemy_scout",x:e,y:t,vx:n.vx??0,vy:n.vy??310,width:62,height:59,radius:24,hp:60,maxHp:60,scoreValue:150,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:.55+Math.random()*.25,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:n.guaranteedDrops?[...n.guaranteedDrops]:[],aiData:{step:0,pattern:n.pattern??0,baseX:Ye(e,56,H-56),hoverY:i,stayDuration:n.stayDuration??3.8+Math.random()*.9,cruiseVx:n.vx??0,waveAmp:n.waveAmp??54,waveFreq:n.waveFreq??2.1,wavePhase:n.wavePhase??Math.random()*Math.PI,canShoot:n.canShoot===!1?0:1,shotsFired:0,maxShots:2}};return s.enemies.push(a),s.stats.enemiesSpawned++,a}function Vn(s,e,t,n={}){const i=n.hoverY??125+Math.random()*95,a={id:s.allocId(),kind:"interceptor",spriteKey:"enemy_scout",x:e,y:t,vx:0,vy:315,width:70,height:66,radius:27,hp:205,maxHp:205,scoreValue:280,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:999,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:n.guaranteedDrops?[...n.guaranteedDrops]:[],aiData:{step:0,hoverY:i,diveSpeed:n.diveSpeed??340,diveAngle:Math.PI*.5,telegraphId:0,sparkTimer:0}};return s.enemies.push(a),s.stats.enemiesSpawned++,a}function si(s,e,t,n={}){const i=!!n.isSquadLeader,a=i?1350:700,r=i?["energy","score_gem","score_gem"]:["score_gem","score_gem"],o={id:s.allocId(),kind:"gunship",spriteKey:"enemy_gunship",x:e,y:t,vx:0,vy:265,width:i?110:94,height:i?97:83,radius:i?42:36,hp:a,maxHp:a,scoreValue:i?1500:520,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:i?.6:.65,firePatternIndex:0,shielded:!0,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:n.guaranteedDrops?[...n.guaranteedDrops]:r,aiData:{step:0,targetY:n.targetY??(i?182:145+Math.random()*85),anchorX:Ye(e,86,H-86),cruiseAmp:n.cruiseAmp??(i?110:68),cruisePhase:Math.random()*Math.PI*2,stayDuration:i?28:16,isSquadLeader:i?1:0}};return s.enemies.push(o),s.stats.enemiesSpawned++,o}function wi(s,e,t,n={}){const i={id:s.allocId(),kind:"laser_drone",spriteKey:"enemy_laser",x:e,y:t,vx:0,vy:290,width:78,height:70,radius:29,hp:580,maxHp:580,scoreValue:420,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:.55,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:n.guaranteedDrops?[...n.guaranteedDrops]:["energy","score_gem","score_gem"],aiData:{step:0,targetX:Ye(n.targetX??e,72,H-72),targetY:n.targetY??140+Math.random()*90,aimAngle:Math.PI*.5,telegraphId:0,burstTimer:0,burstTick:0,cyclesDone:0}};return s.enemies.push(i),s.stats.enemiesSpawned++,i}function ai(s,e={}){const t=e.fromRight??Math.random()>.5,n=t?H+54:-54,i=e.cruiseY??155+Math.random()*105,a=s.player.hp<=1,r=s.player.shield<=0,o=e.guaranteedDrops?[...e.guaranteedDrops]:[a?"heal":"energy",r?"shield":"energy","score_gem","score_gem","score_gem"],l={id:s.allocId(),kind:"transport",spriteKey:"enemy_gunship",x:n,y:i,vx:t?-64:64,vy:0,width:98,height:86,radius:37,hp:950,maxHp:950,scoreValue:800,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:999,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:o,aiData:{baseY:i,sparkleTimer:0,halfDropDone:0}};return s.enemies.push(l),s.stats.enemiesSpawned++,l}function Ad(s){const e=[{id:"cruiser_turret_left",label:"左翼雷霆重炮",offsetX:-82,offsetY:-8,hp:3200,maxHp:3200,radius:27,destroyed:!1,hitFlash:0,fireTimer:1,angle:Math.PI*.5,scoreValue:1600},{id:"cruiser_turret_right",label:"右翼雷霆重炮",offsetX:82,offsetY:-8,hp:3200,maxHp:3200,radius:27,destroyed:!1,hitFlash:0,fireTimer:2.1,angle:Math.PI*.5,scoreValue:1600}],t={id:s.allocId(),kind:"midboss_cruiser",spriteKey:"midboss_cruiser",x:H*.5,y:-125,vx:0,vy:175,width:276,height:Math.round(276*360/332),radius:78,hp:13500,maxHp:13500,scoreValue:6e3,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:1,firePatternIndex:0,shielded:!0,isMidBoss:!0,isBoss:!1,turrets:e,guaranteedDrops:["power_up","wingman","energy","heal"],aiData:{step:0,invuln:1.5,smokeTimer:0,laserTimer:0,laserTick:0,attackCooldown:.9}};return s.enemies.push(t),s.stats.enemiesSpawned++,s.stage.midBossSpawned=!0,s.boss.active=!0,s.boss.enemyId=t.id,s.boss.name="雷霆级空中巡洋舰",s.boss.subtitle="THUNDER-CLASS AIR CRUISER // MID-BOSS",s.boss.phase=1,s.boss.maxPhases=3,s.boss.hp=t.hp,s.boss.maxHp=t.maxHp,s.boss.warningActive=!0,s.boss.warningTimer=2,s.boss.phaseTransitionTimer=0,s.boss.turretsRemaining=2,s.boss.turretsTotal=2,s.boss.defeated=!1,s.pushAudio("warning_siren",.9,0),s.showBanner("WARNING · 中段强敌接近","雷霆级空中巡洋舰 // 优先摧毁双翼重炮塔",2.6,"#ff6b3d"),s.addShake(6,.35),t}function ms(s,e,t,n){const i=e==="raptor",a=H/2+t*(i?228:118),r=i?Vn(s,a,-45):si(s,a,-56);r.kind=e,r.spriteKey=i?"enemy_raptor":"enemy_mortar",r.width=i?76:104,r.height=i?71:102,r.radius=i?28:39;const o=s.stage.mode==="endless"?Math.min(1.55,1+(s.stage.endlessLevel-4)*.04):1;return r.hp=r.maxHp=Math.round((i?175:940)*o),r.shielded=!1,r.aiData={side:t},r.fireTimer=i?.85:1.35,n&&(r.guaranteedDrops=[n,"score_gem"]),r}function cS(s,e,t){const n=e.aiData.side,i=e.age;if(e.fireTimer-=t,e.kind==="raptor")e.vx=-n*Math.min(154,i*86),e.vy=i<.8?248:50,e.angle=n*.35,e.fireTimer<=0&&e.firePatternIndex<3&&(Ur(s,e.x,e.y+24,H/2-n*135,710,254,{radius:6}),e.firePatternIndex++,e.fireTimer=.61);else if(e.vx=n*Math.cos(i*1.55)*62,e.vy=i<1?225:i<7?6:-210,e.fireTimer<=0&&i<7){const a=e.firePatternIndex++%3;for(const r of[-18,18])Ur(s,e.x+r,e.y+46,e.x+r*3-n*a*68,790,203,{radius:9,color:Xt});e.fireTimer=a===2?1.75:.26}e.x+=e.vx*t,e.y+=e.vy*t}function hS(s,e,t){const n=e.aiData.step??0,i=e.aiData.pattern??0;if(n===0){const a=e.aiData.hoverY??150,r=a-e.y,o=Ye(r*4.2,160,335);if(e.vy=o,e.y+=e.vy*t,i===1){const l=(e.aiData.baseX??e.x)+Math.sin(e.age*(e.aiData.waveFreq??2.1)+(e.aiData.wavePhase??0))*(e.aiData.waveAmp??54)*.5;e.vx=(l-e.x)*4,e.x+=e.vx*t}else e.x+=(e.aiData.cruiseVx??0)*.4*t;e.y>=a-6&&(e.y=a,e.aiData.step=1,e.stateTimer=0,e.aiData.baseX=Ye(e.x,54,H-54))}else if(n===1){e.stateTimer+=t;const a=e.aiData.baseX??e.x,r=e.x;i===1?(e.x=Ye(a+Math.sin(e.stateTimer*(e.aiData.waveFreq??2.1)+(e.aiData.wavePhase??0))*(e.aiData.waveAmp??54),44,H-44),e.vy=26,e.y+=e.vy*t):i===2?(e.x=Ye(a+Math.sin(e.stateTimer*1.5+(e.aiData.wavePhase??0))*42,44,H-44),e.vy=32,e.y+=e.vy*t):(e.x=Ye(a+Math.sin(e.stateTimer*1.35+(e.aiData.wavePhase??0))*30,44,H-44),e.vy=28,e.y+=e.vy*t),e.vx=(e.x-r)/Math.max(t,.001),(e.aiData.canShoot??1)>0&&(e.aiData.shotsFired??0)<(e.aiData.maxShots??2)&&(e.fireTimer-=t,e.fireTimer<=0&&e.y>=85&&e.y<be*.56&&(e.aiData.shotsFired=(e.aiData.shotsFired??0)+1,e.fireTimer=1.85+Math.random()*.45,Ur(s,e.x,e.y+24,s.player.x,s.player.y,178,{radius:6,color:Dt,coreColor:"#ffffff"}))),(e.stateTimer>=(e.aiData.stayDuration??4)||e.y>320)&&(e.aiData.step=2,e.vx=e.x<H*.5?-55:55,e.vy=210)}else e.x+=e.vx*t,e.y+=e.vy*t;e.angle=Ye(e.vx*.0022,-.34,.34)}function dS(s,e,t,n){const i=e.aiData.step??0;if(i===0){const a=e.aiData.hoverY??165,r=a-e.y;if(e.vy=Ye(r*4.5,165,340),e.y+=e.vy*t,e.y>=a-5){e.y=a,e.vy=0,e.aiData.step=1,e.stateTimer=0;const o=Math.atan2(s.player.y-e.y,s.player.x-e.x),l=Ye(o,Math.PI*.5-.9,Math.PI*.5+.9);e.aiData.diveAngle=l,e.angle=l-Math.PI*.5;const c=Xu(e.x,e.y,l,1020),h=Ci(s,{kind:"dive_lane",x1:e.x,y1:e.y+16,x2:c.x2,y2:c.y2,width:22,duration:.9,color:Dt,ownerId:e.id});e.aiData.telegraphId=h.id}}else if(i===1){if(e.stateTimer+=t,e.aiData.sparkTimer=(e.aiData.sparkTimer??0)+t,e.aiData.sparkTimer>=.16&&(e.aiData.sparkTimer=0,n.spawn(s,{kind:"spark",x:e.x+(Math.random()-.5)*18,y:e.y-22,vx:(Math.random()-.5)*36,vy:-50-Math.random()*35,size:3.5,endSize:.5,color:Xt,life:.22,additive:!0})),e.stateTimer>=.9){e.aiData.step=2;const a=e.aiData.diveAngle??Math.PI*.5,r=e.aiData.diveSpeed??340;e.vx=Math.cos(a)*r,e.vy=Math.sin(a)*r,e.angle=a-Math.PI*.5,mi(s,{x:e.x,y:e.y+20,vx:Math.cos(a)*195,vy:Math.sin(a)*195,radius:6.5,color:Xt,coreColor:"#ffffff"})}}else e.x+=e.vx*t,e.y+=e.vy*t,e.aiData.sparkTimer=(e.aiData.sparkTimer??0)+t,e.aiData.sparkTimer>=.08&&(e.aiData.sparkTimer=0,n.spawn(s,{kind:"trail",x:e.x,y:e.y-22,vx:-e.vx*.14,vy:-e.vy*.14,size:7.5,endSize:1,color:Xt,alpha:.7,life:.2,additive:!0}))}function uS(s,e,t,n){const i=e.aiData.step??0,a=(e.aiData.isSquadLeader??0)>0;if(e.shielded&&e.hp<e.maxHp*.65&&(e.shielded=!1,n.spawnHitSpark(s,e.x,e.y,"#ff6b3d",10),s.spawnText(e.x,e.y-26,"护盾击破!","#ff9b54",15,!0)),i===0){const r=e.aiData.targetY??175,o=r-e.y;e.vy=Ye(o*3.6,130,275),e.y+=e.vy*t,e.y>=r-4&&(e.y=r,e.vy=0,e.aiData.step=1,e.stateTimer=0)}else if(i===1){e.stateTimer+=t;const r=e.aiData.anchorX??H*.5,o=e.aiData.cruiseAmp??68,l=e.aiData.cruisePhase??0,c=a?.95:.82,h=Ye(r+Math.sin(e.stateTimer*c+l)*o,64,H-64);if(e.vx=(h-e.x)*3.4,e.x+=e.vx*t,e.angle=Ye(e.vx*.0014,-.18,.18),e.fireTimer-=t,e.fireTimer<=0){const d=Ye(Math.atan2(s.player.y-e.y,s.player.x-e.x),Math.PI*.22,Math.PI*.78);if(a){const u=e.firePatternIndex%2===1;on(s,e.x,e.y+34,d,u?5:3,u?.94:.58,u?162:182,{radius:7.5,color:u?Xt:Gn,coreColor:"#ffffff"}),e.firePatternIndex++,e.fireTimer=1.95}else on(s,e.x,e.y+28,d,3,.64,168,{radius:7,color:Gn,coreColor:"#ffffff"}),e.fireTimer=2.15}e.stateTimer>=(e.aiData.stayDuration??16)&&(e.aiData.step=2,e.vy=110)}else e.y+=e.vy*t,e.x+=e.vx*.4*t}function fS(s,e,t,n){const i=e.aiData.step??0;if(i===0){const a=e.aiData.targetX??e.x,r=e.aiData.targetY??175,o=a-e.x,l=r-e.y,c=Math.hypot(o,l);if(c<10)e.x=a,e.y=r,e.vx=0,e.vy=0,e.aiData.step=1,e.stateTimer=0;else{const h=Ye(c*4.2,150,310);e.vx=o/c*h,e.vy=l/c*h,e.x+=e.vx*t,e.y+=e.vy*t}}else if(i===1){if(e.stateTimer+=t,e.y+=Math.sin(e.age*3.2)*10*t,e.stateTimer>=e.fireTimer){e.aiData.step=2,e.stateTimer=0;const a=Math.atan2(s.player.y-e.y,s.player.x-e.x),r=Ye(a,Math.PI*.5-.52,Math.PI*.5+.52);e.aiData.aimAngle=r,e.angle=r-Math.PI*.5;const o=Xu(e.x,e.y+26,r,1040),l=Ci(s,{kind:"laser_line",x1:e.x,y1:e.y+26,x2:o.x2,y2:o.y2,width:12,duration:1,color:Dt,ownerId:e.id});e.aiData.telegraphId=l.id}}else if(i===2)e.stateTimer+=t,Math.random()<t*12&&n.spawn(s,{kind:"glow",x:e.x+(Math.random()-.5)*14,y:e.y+26+(Math.random()-.5)*10,vx:0,vy:0,size:7.5,endSize:2,color:Gn,alpha:.78,life:.2,additive:!0}),e.stateTimer>=1&&(e.aiData.step=3,e.stateTimer=0,e.aiData.burstTimer=.36,e.aiData.burstTick=0,n.spawnHitSpark(s,e.x,e.y+28,Dt,6));else if(i===3){if(e.aiData.burstTimer=(e.aiData.burstTimer??0)-t,e.aiData.burstTick=(e.aiData.burstTick??0)-t,e.aiData.burstTick<=0){e.aiData.burstTick=.048;const a=e.aiData.aimAngle??Math.PI*.5;mi(s,{x:e.x+Math.cos(a)*28,y:e.y+Math.sin(a)*28,vx:Math.cos(a)*470,vy:Math.sin(a)*470,radius:5.5,color:Dt,coreColor:"#ffffff",maxLife:3})}if((e.aiData.burstTimer??0)<=0){const a=(e.aiData.cyclesDone??0)+1;if(e.aiData.cyclesDone=a,a>=3)e.aiData.step=4,e.vy=-140;else{e.aiData.step=0;const r=e.x<H*.5?95:-95;e.aiData.targetX=Ye(e.x+r,78,H-78),e.fireTimer=1.45}}}else e.y+=e.vy*t}function pS(s,e,t,n){e.x+=e.vx*t;const i=e.aiData.baseY??e.y;e.y=i+Math.sin(e.age*2.1)*18,e.angle=Math.sin(e.age*2.1)*.07,e.aiData.sparkleTimer=(e.aiData.sparkleTimer??0)+t,e.aiData.sparkleTimer>=.18&&(e.aiData.sparkleTimer=0,n.spawn(s,{kind:"glow",x:e.x+(Math.random()-.5)*58,y:e.y+(Math.random()-.5)*32,vx:(Math.random()-.5)*20,vy:24+Math.random()*20,size:6,endSize:1.5,color:"#ffd76a",alpha:.72,life:.36,additive:!0})),(e.aiData.halfDropDone??0)===0&&e.hp>0&&e.hp<=e.maxHp*.5&&(e.aiData.halfDropDone=1,li(s,"score_gem",e.x,e.y+12,{vx:(Math.random()-.5)*70,vy:-45,value:450,forceMagnet:!0}))}function mS(s,e,t,n){(e.aiData.invuln??0)>0?(e.aiData.invuln=Math.max(0,(e.aiData.invuln??0)-t),e.shielded=!0,e.hp=e.maxHp):e.shielded=!1,s.boss.warningTimer>0&&(s.boss.warningTimer=Math.max(0,s.boss.warningTimer-t),s.boss.warningTimer<=0&&(s.boss.warningActive=!1));const i=e.aiData.step??0;if(i===0)e.y+=e.vy*t,e.y>=175&&(e.y=175,e.vy=0,e.aiData.step=1,e.stateTimer=0);else{e.stateTimer+=t;const o=H*.5+Math.sin(e.stateTimer*.62)*105,l=175+Math.sin(e.stateTimer*1.24)*18;e.vx=(o-e.x)*3,e.vy=(l-e.y)*3,e.x+=e.vx*t,e.y+=e.vy*t,e.angle=Ye(e.vx*7e-4,-.08,.08)}let a=0;e.aiData.smokeTimer=(e.aiData.smokeTimer??0)+t;const r=e.aiData.smokeTimer>=.18;r&&(e.aiData.smokeTimer=0);for(let o=0;o<e.turrets.length;o++){const l=e.turrets[o];if(l.hitFlash>0&&(l.hitFlash=Math.max(0,l.hitFlash-t)),l.destroyed||l.hp<=0){if(l.destroyed=!0,l.hp=0,r){const d=e.x+l.offsetX,u=e.y+l.offsetY;n.spawn(s,{kind:"smoke",x:d+(Math.random()-.5)*14,y:u+(Math.random()-.5)*10,vx:(Math.random()-.5)*18,vy:-26-Math.random()*18,size:10,endSize:22,color:"#5a637d",alpha:.45,life:.55}),Math.random()<.35&&n.spawn(s,{kind:"spark",x:d+(Math.random()-.5)*12,y:u+(Math.random()-.5)*8,vx:(Math.random()-.5)*65,vy:-25+Math.random()*55,size:3.5,endSize:.5,color:Xt,life:.22,additive:!0})}continue}a++;const c=e.x+l.offsetX,h=e.y+l.offsetY;if(l.angle=Math.atan2(s.player.y-h,s.player.x-c),i>=1&&(e.aiData.invuln??0)<=0&&(l.fireTimer-=t,l.fireTimer<=0)){l.fireTimer=2.55;const d=Ye(l.angle,Math.PI*.25,Math.PI*.75);on(s,c,h+18,d,3,.48,168,{radius:7,color:Xt,coreColor:"#ffffff"})}}if(i===1&&(e.aiData.invuln??0)<=0){if(e.aiData.attackCooldown=(e.aiData.attackCooldown??.9)-t,e.aiData.attackCooldown<=0){const o=e.firePatternIndex%3;if(e.firePatternIndex++,o===0||o===1){const l=Ye(Math.atan2(s.player.y-e.y,s.player.x-e.x),Math.PI*.3,Math.PI*.7);on(s,e.x,e.y+56,l,5,.96,158,{radius:7.5,color:Gn,coreColor:"#ffffff"}),e.aiData.attackCooldown=2.15}else{e.aiData.step=2,e.aiData.laserTimer=1;const l=e.x-88,c=e.x+88;Ci(s,{kind:"laser_line",x1:l,y1:e.y+44,x2:l,y2:be+20,width:14,duration:1,color:Dt,ownerId:e.id}),Ci(s,{kind:"laser_line",x1:c,y1:e.y+44,x2:c,y2:be+20,width:14,duration:1,color:Dt,ownerId:e.id})}}}else if(i===2){e.aiData.laserTimer=(e.aiData.laserTimer??0)-t;let o=0;for(const l of s.telegraphs)if(l.ownerId===e.id&&l.kind==="laser_line"){const c=e.x+(o===0?-88:88);l.x1=c,l.y1=e.y+44,l.x2=c,l.y2=be+20,o++}(e.aiData.laserTimer??0)<=0&&(e.aiData.step=3,e.aiData.laserTimer=.5,e.aiData.laserTick=0)}else if(i===3){if(e.aiData.laserTimer=(e.aiData.laserTimer??0)-t,e.aiData.laserTick=(e.aiData.laserTick??0)-t,e.aiData.laserTick<=0){e.aiData.laserTick=.055;for(const o of[-88,88])mi(s,{x:e.x+o,y:e.y+46,vx:0,vy:465,radius:6,color:Dt,coreColor:"#ffffff",maxLife:2.8})}(e.aiData.laserTimer??0)<=0&&(on(s,e.x,e.y+58,Math.PI*.5,3,.72,145,{radius:7.5,color:Xt,coreColor:"#ffffff"}),e.aiData.step=1,e.aiData.attackCooldown=2)}s.boss.enemyId===e.id&&(s.boss.hp=Math.max(0,e.hp),s.boss.maxHp=e.maxHp,s.boss.turretsRemaining=a,s.boss.turretsTotal=e.turrets.length)}function ia(s,e,t,n={}){const i=Math.round(460*(n.hpScale??1)),a={id:s.allocId(),kind:"shield_vanguard",spriteKey:"enemy_shield_vanguard",x:Ye(e,60,H-60),y:t,vx:0,vy:170,width:84,height:74,radius:30,hp:i,maxHp:i,scoreValue:1350,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:1.5,firePatternIndex:0,shielded:!0,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:n.guaranteedDrops?[...n.guaranteedDrops]:[],aiData:{targetY:n.targetY??195,homeX:Ye(e,76,H-76),frontShield:1,step:0}};return s.enemies.push(a),s.stats.enemiesSpawned++,a}function $n(s,e,t,n={}){const i=!!n.isChild,r=Math.round((i?95:290)*(n.hpScale??1)),o={id:s.allocId(),kind:"splitter",spriteKey:i?"enemy_splitter_child":"enemy_splitter",x:Ye(e,42,H-42),y:t,vx:n.vx??0,vy:i?135:205,width:i?44:70,height:i?44:65,radius:i?16:26,hp:r,maxHp:r,scoreValue:i?420:1100,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:i?1.15:1.4,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:n.guaranteedDrops?[...n.guaranteedDrops]:[],aiData:{targetY:n.targetY??185,isChild:i?1:0,canSplit:i?0:1,homeX:Ye(e,56,H-56),step:i?1:0}};return s.enemies.push(o),s.stats.enemiesSpawned++,o}function Gl(s,e,t,n={}){const i=Math.round(135*(n.hpScale??1)),a={id:s.allocId(),kind:"seeker_mine",spriteKey:"enemy_seeker_mine",x:Ye(e,44,H-44),y:t,vx:0,vy:230,width:54,height:54,radius:20,hp:i,maxHp:i,scoreValue:880,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:0,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:n.guaranteedDrops?[...n.guaranteedDrops]:[],aiData:{step:0,lockTimer:.95,chaseTimer:2.3,telegraphCreated:0}};return s.enemies.push(a),s.stats.enemiesSpawned++,a}function gS(s,e,t){const n=e.aiData.targetY??195,i=e.aiData.homeX??H*.5;if(e.aiData.step===0){e.y+=e.vy*t,e.y>=n&&(e.y=n,e.aiData.step=1,e.stateTimer=0);return}e.stateTimer+=t;const a=e.x;e.x=Ye(i+Math.sin(e.stateTimer*.95)*62,56,H-56),e.vx=(e.x-a)/Math.max(.001,t),e.vy=14,e.y+=e.vy*t,e.fireTimer-=t,e.fireTimer<=0&&e.y<be-160&&(e.fireTimer=2.15,e.aiData.cooling=1.5,on(s,e.x,e.y+30,Math.PI*.5,3,.55,165,{radius:6.5,color:Xt,coreColor:"#ffffff"})),e.aiData.cooling=Math.max(0,(e.aiData.cooling??0)-t),e.aiData.frontShield=e.aiData.cooling>0?0:1}function vS(s,e,t){const n=(e.aiData.isChild??0)>0;if(!n&&e.aiData.step===0){const i=e.aiData.targetY??185;e.y+=e.vy*t,e.y>=i&&(e.y=i,e.aiData.step=1,e.stateTimer=0);return}if(e.stateTimer+=t,n)e.vx*=Math.exp(-1.6*t),e.x=Ye(e.x+e.vx*t,34,H-34),e.y+=(86+e.stateTimer*28)*t,e.angle=Math.sin(e.stateTimer*6+e.id)*.28,e.fireTimer-=t,e.fireTimer<=0&&e.y<be-180&&(e.fireTimer=1.9,Ur(s,e.x,e.y+14,s.player.x,s.player.y,175,{radius:6,color:Gn}));else{const i=e.aiData.homeX??H*.5,a=e.x;e.x=Ye(i+Math.sin(e.stateTimer*1.45+e.id)*74,52,H-52),e.vx=(e.x-a)/Math.max(.001,t),e.y+=28*t,e.angle=Math.sin(e.stateTimer*2.5)*.14,e.fireTimer-=t,e.fireTimer<=0&&e.y<be-170&&(e.fireTimer=2,on(s,e.x,e.y+24,Math.PI*.5,2,.42,160,{radius:6.5,color:Gn}))}}function yS(s,e,t,n){const i=e.aiData.step??0;if(i===0){e.y+=e.vy*t,e.angle+=t*2.2,e.y>=155&&(e.aiData.step=1,e.vx=0,e.vy=0,e.aiData.lockTimer=.9,Ci(s,{kind:"target_ring",x1:e.x,y1:e.y,x2:e.x,y2:e.y,width:82,duration:.9,color:"#ff3b6b",ownerId:e.id}),Ci(s,{kind:"dive_lane",x1:e.x,y1:e.y,x2:s.player.x,y2:s.player.y,width:22,duration:.9,color:"#ff526c",ownerId:e.id}));return}if(i===1){if(e.angle+=t*7.5,e.aiData.lockTimer=(e.aiData.lockTimer??0)-t,(e.aiData.lockTimer??0)<=0){e.aiData.step=2;const r=s.player.x-e.x,o=s.player.y-e.y,l=Math.hypot(r,o)||1;e.vx=r/l*265,e.vy=o/l*265,Vu(s,e.id)}return}if(e.angle+=t*11,e.aiData.chaseTimer=(e.aiData.chaseTimer??0)-t,s.player.alive){const r=Math.atan2(s.player.y-e.y,s.player.x-e.x),o=Math.atan2(e.vy,e.vx);let l=r-o;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;const c=1.65*t,h=o+Ye(l,-c,c),d=Math.min(340,Math.hypot(e.vx,e.vy)+120*t);e.vx=Math.cos(h)*d,e.vy=Math.sin(h)*d}e.x+=e.vx*t,e.y+=e.vy*t;const a=Math.hypot(s.player.x-e.x,s.player.y-e.y);if((e.aiData.chaseTimer??0)<=0||a<58||e.y>be-54){n.spawnExplosion(s,e.x,e.y,1.15,"#ff4d6d"),s.pushAudio("kill_small",.9,Wu(e.x)),s.addShake(4.5,.14),na(s,e.x,e.y,6,e.angle,148,{radius:6.5,color:Dt}),e.hp=0;const r=s.enemies.indexOf(e);r>=0&&s.enemies.splice(r,1)}}function MS(s,e){const t=new Set;for(let n=0;n<s.enemies.length;n++)s.enemies[n].hp>0&&t.add(s.enemies[n].id);for(let n=s.telegraphs.length-1;n>=0;n--){const i=s.telegraphs[n];if(i.ownerId!==null&&!t.has(i.ownerId)){s.telegraphs.splice(n,1);continue}i.timer-=e,(!i.active||i.timer<=0)&&s.telegraphs.splice(n,1)}}function SS(s,e,t){for(let n=s.enemies.length-1;n>=0;n--){const i=s.enemies[n];if(!i.isBoss){switch(i.age+=e,i.hitFlash>0&&(i.hitFlash=Math.max(0,i.hitFlash-e)),i.kind){case"raptor":case"mortar":cS(s,i,e);break;case"scout":hS(s,i,e);break;case"interceptor":dS(s,i,e,t);break;case"gunship":uS(s,i,e,t);break;case"laser_drone":fS(s,i,e,t);break;case"transport":pS(s,i,e,t);break;case"shield_vanguard":gS(s,i,e);break;case"splitter":vS(s,i,e);break;case"seeker_mine":yS(s,i,e,t);break;case"midboss_cruiser":mS(s,i,e,t);break}i.isMidBoss||(i.y>be+125||i.age>3.5&&i.y<-125||i.x<-125||i.x>H+125)&&(Vu(s,i.id),s.enemies.splice(n,1))}}}const _S=165,bS=30,xS=760;let Fr=-20,zl=-20;function wS(){Fr=-20,zl=-20}function qu(s){switch(s){case 1:return{maxWeapon:2,maxWingmen:1};case 2:return{maxWeapon:3,maxWingmen:2};case 3:return{maxWeapon:4,maxWingmen:3};case 4:case 5:return{maxWeapon:un,maxWingmen:Kn}}}const Hl=[{id:"chain_lightning",title:"雷霆连锁电弧",tag:"暴击电链",description:"命中概率迸发青紫闪电链，弹跳至周围敌机造成连锁电伤",icon:"⚡",accent:"#38e8ff",maxStacks:3},{id:"overclock_fire",title:"主炮极限超载",tag:"火力爆发",description:"主武器立刻 +1 级，全武器射速 +16%、伤害 +10%",icon:"🔥",accent:"#ff6b4a",maxStacks:2},{id:"extra_wingmen",title:"浮游护卫扩容",tag:"僚机协同",description:"增援 1 架拦截浮游僚机并提升全武器伤害 +8%（满编转 +16% 伤害）",icon:"🛸",accent:"#60f0ff",maxStacks:2},{id:"emp_nova",title:"EMP 超新星",tag:"消弹暴富",description:"EMP 消弹双倍得分并额外回能，冲击波半径与冷却全面强化",icon:"💠",accent:"#5ce1ff",maxStacks:2},{id:"missile_salvo",title:"微导弹齐射舱",tag:"自动锁敌",description:"全武器定时追加 +2 枚自动追踪微导弹，并提升全武器伤害 +6%",icon:"🚀",accent:"#ff9b3d",maxStacks:2},{id:"energy_boost",title:"超频能量核心",tag:"大招连发",description:"击杀、擦弹与拾取充能效率 +40%，并立刻回复 100 点技能能量",icon:"🔋",accent:"#c084fc",maxStacks:3},{id:"kill_shield",title:"猎杀护盾再生",tag:"续航护航",description:"护盾上限 +1 且脱战充能提速 25%，每击杀 12 敌机瞬间补盾",icon:"🛡️",accent:"#4ade80",maxStacks:2},{id:"magnet_convert",title:"全屏翠绿磁暴",tag:"高分连击",description:"极大幅扩张磁吸半径，星徽与道具额外 +35% 得分收益",icon:"🧲",accent:"#34f59a",maxStacks:2},{id:"armor_repair",title:"纳米装甲重构",tag:"生存托底",description:"护甲上限 +1 并立刻回满护甲与护盾，全武器伤害 +6%",icon:"💚",accent:"#34d399",maxStacks:2},{id:"graze_surge",title:"极光擦弹过载",tag:"技巧回能",description:"擦弹感应圈扩大 30%，擦弹获取 2.0 倍能量与高额连击分数",icon:"✨",accent:"#f472b6",maxStacks:2},{id:"pierce_rounds",title:"穿甲离子弹芯",tag:"破盾穿透",description:"主炮弹道穿透 +1 且伤害 +10%，可直接贯穿重盾先锋正面护盾",icon:"🔱",accent:"#38bdf8",maxStacks:2},{id:"cryo_field",title:"绝对零度力场",tag:"控场减速",description:"周围敌弹减速 18%，护盾恢复加快 15%，大幅拓展躲弹空间",icon:"❄️",accent:"#7dd3fc",maxStacks:2},{id:"drone_overdrive",title:"浮游战术超频",tag:"僚机火力",description:"僚机与浮游炮射速 +28%、伤害 +18%（与微导弹齐射舱可协同进化）",icon:"⚙️",accent:"#a78bfa",maxStacks:2},{id:"vampiric_core",title:"纳米汲取核心",tag:"战损回血",description:"每击杀 28 架敌机修复 1 点护甲，充能效率额外 +15%",icon:"💎",accent:"#34d399",maxStacks:2}],$u=[{id:"storm_thunder",pair:["chain_lightning","emp_nova"],title:"磁暴雷神",description:"EMP 触发全场高压雷暴，连锁闪电跳数 +2、伤害 +35%",accent:"#5ce1ff"},{id:"swarm_arsenal",pair:["missile_salvo","drone_overdrive"],title:"蜂群轨道阵",description:"僚机与浮游炮周期齐射追踪微导弹，导弹伤害 +30%",accent:"#ffb347"}];function TS(s,e){const t=s.player.perks.stacks;for(const n of $u){if(s.player.perks.synergies.includes(n.id))continue;const[i,a]=n.pair;if(e===i&&(t[a]??0)>0||e===a&&(t[i]??0)>0)return n}return null}function ES(s){return Hl.find(e=>e.id===s)}function Ku(s){return 1+Math.min(3.5,s*.04)}function AS(s,e=3){const t=s.player.perks.stacks,n=Hl.filter(r=>(t[r.id]??0)<r.maxStacks),i=n.length>=e?[...n]:[...Hl],a=[];for(;a.length<e&&i.length>0;){let r=0;const o=i.map(d=>{let u=1;return s.player.hp<=1&&(d.id==="armor_repair"||d.id==="kill_shield")&&(u*=2.4),s.player.wingmen<2&&d.id==="extra_wingmen"&&(u*=1.4),s.player.weaponLevel<4&&d.id==="overclock_fire"&&(u*=1.25),r+=u,u});let l=Math.random()*r,c=0;for(let d=0;d<o.length;d++)if(l-=o[d],l<=0){c=d;break}const[h]=i.splice(c,1);a.push(h)}return s.upgradeChoices=a,a}function CS(s,e,t){const n=s.player,i=n.perks,a=(i.stacks[e]??0)+1;i.stacks[e]=a,s.stats.chosenUpgrades.push(e);const r=ES(e);switch(e){case"chain_lightning":i.chainLightningLevel+=1,i.damageMult=Number((i.damageMult*1.05).toFixed(3));break;case"overclock_fire":i.fireRateMult=Number((i.fireRateMult*1.16).toFixed(3)),i.damageMult=Number((i.damageMult*1.1).toFixed(3)),n.weaponLevel<un&&(n.weaponLevel+=1);break;case"extra_wingmen":n.wingmen<Kn?(n.wingmen=Math.min(Kn,n.wingmen+1),ba(s),i.damageMult=Number((i.damageMult*1.08).toFixed(3))):i.damageMult=Number((i.damageMult*1.16).toFixed(3));break;case"emp_nova":i.empConvertBonus+=1,n.skillMaxCooldowns.emp=Math.max(2.2,n.skillMaxCooldowns.emp*.78),n.skillCooldowns.emp=Math.min(n.skillCooldowns.emp,n.skillMaxCooldowns.emp);break;case"missile_salvo":i.extraSalvoMissiles+=2,i.damageMult=Number((i.damageMult*1.06).toFixed(3));break;case"energy_boost":i.energyGainMult=Number((i.energyGainMult*1.4).toFixed(3)),n.energy=Math.min(n.maxEnergy,n.energy+100);break;case"kill_shield":n.maxShield+=1,n.shield=n.maxShield,n.shieldRechargeDelay=Math.max(2.6,n.shieldRechargeDelay*.75),i.killsPerShieldCharge=i.killsPerShieldCharge>0?Math.max(7,i.killsPerShieldCharge-4):12;break;case"magnet_convert":i.pickupRadiusMult=Number((i.pickupRadiusMult*1.9).toFixed(3));break;case"armor_repair":n.maxHp+=1,n.hp=n.maxHp,n.shield=n.maxShield,n.shieldRechargeTimer=0,i.damageMult=Number((i.damageMult*1.06).toFixed(3));break;case"graze_surge":n.grazeRadius=Math.round(n.grazeRadius*1.3),i.grazeEnergyBonus=Number((i.grazeEnergyBonus*2).toFixed(3));break;case"pierce_rounds":i.bonusPierce+=1,i.damageMult=Number((i.damageMult*1.1).toFixed(3));break;case"cryo_field":i.cryoSlowFactor=Number(Math.max(.68,i.cryoSlowFactor*.84).toFixed(3)),n.shieldRechargeDelay=Math.max(2.6,n.shieldRechargeDelay*.85);break;case"drone_overdrive":i.droneFireRateMult=Number((i.droneFireRateMult*1.28).toFixed(3)),i.damageMult=Number((i.damageMult*1.08).toFixed(3));break;case"vampiric_core":i.killsPerHeal=i.killsPerHeal>0?Math.max(18,i.killsPerHeal-8):28,i.energyGainMult=Number((i.energyGainMult*1.15).toFixed(3));break}for(const o of $u){if(i.synergies.includes(o.id))continue;const[l,c]=o.pair;(i.stacks[l]??0)>0&&(i.stacks[c]??0)>0&&(i.synergies.push(o.id),o.id==="storm_thunder"?(i.chainLightningLevel+=2,i.damageMult=Number((i.damageMult*1.12).toFixed(3))):o.id==="swarm_arsenal"&&(i.extraSalvoMissiles+=2,i.droneFireRateMult=Number((i.droneFireRateMult*1.2).toFixed(3))),s.showBanner(`★ 协同进化 · ${o.title}`,o.description,3,o.accent),s.addFlash(o.accent,.32))}s.pushAudio("upgrade_pick",1,dt(n.x)),s.addFlash(r?.accent??"#38e8ff",.24),s.spawnText(n.x,n.y-52,`${r?.icon??"✦"} ${r?.title??"强化生效"}`,r?.accent??"#38e8ff",18,!0),t&&t.spawn(s,{kind:"ring",x:n.x,y:n.y,size:14,endSize:88,color:r?.accent??"#38e8ff",alpha:.85,life:.4,additive:!0})}function jt(s,e,t,n,i){const a=e==="score_gem",r={id:s.allocId(),kind:e,x:Math.max(24,Math.min(H-24,t)),y:Math.max(24,Math.min(be-24,n)),vx:i?.vx??(Math.random()-.5)*70,vy:i?.vy??-(45+Math.random()*45),radius:a?12:17,value:i?.value??(a?220:1),age:0,magnetized:!!i?.forceMagnet,forceMagnet:!!i?.forceMagnet};return s.pickups.push(r),r}const Cd=["plasma","laser","missile"];function Rd(s,e=!1){let t;if(e){const n=Cd.filter(i=>i!==s);t=n[Math.floor(Math.random()*n.length)]}else if(Math.random()<.45)t=s;else{const n=Cd.filter(i=>i!==s);t=n[Math.floor(Math.random()*n.length)]}return t==="plasma"?"weapon_plasma":t==="laser"?"weapon_laser":"weapon_missile"}function Pd(s,e){const t=s.player,n=t.hp<=1,i=t.shield<=0,a=t.energy<100,r=qu(s.stage.act),o=e.kind==="gunship"||e.kind==="mortar"||e.kind==="laser_drone";for(let h=0;h<e.guaranteedDrops.length;h++){const d=e.guaranteedDrops[h],u=h/Math.max(1,e.guaranteedDrops.length)*Math.PI*2;jt(s,d,e.x+Math.cos(u)*18,e.y+Math.sin(u)*14,{vx:Math.cos(u)*65,vy:-65+Math.sin(u)*30})}const l=e.isBoss?6:e.isMidBoss?5:e.kind==="transport"?3:o?2:1,c=e.isBoss?900:e.isMidBoss?650:e.kind==="transport"?480:o?300:220;for(let h=0;h<l;h++){const d=l===1?0:(h/(l-1)-.5)*1.4;jt(s,"score_gem",e.x+d*14,e.y,{value:c,vx:Math.sin(d)*68,vy:-50-Math.random()*35,forceMagnet:e.isBoss||e.isMidBoss||e.kind==="transport"})}if(n&&s.time-Fr>=9.5){const h=e.isMidBoss||e.kind==="transport"?1:o?.5:.14;Math.random()<h&&(Fr=s.time,jt(s,"heal",e.x,e.y,{forceMagnet:!0}))}else if(i&&s.time-zl>=11){const h=e.kind==="gunship"||e.kind==="mortar"||e.kind==="transport"?.35:.08;Math.random()<h&&(zl=s.time,jt(s,"shield",e.x,e.y))}if(e.guaranteedDrops.length===0){const h=a?.2:.09,d=Math.random();o?d<.16&&t.weaponLevel<r.maxWeapon?jt(s,Rd(t.weaponType,!1),e.x,e.y):d<.26&&t.wingmen<r.maxWingmen?jt(s,"wingman",e.x,e.y):d<.36?jt(s,Rd(t.weaponType,!0),e.x,e.y):d<.62&&jt(s,"energy",e.x,e.y):(e.kind==="scout"||e.kind==="interceptor"||e.kind==="raptor")&&d<h&&jt(s,"energy",e.x,e.y)}}function RS(s,e,t){const n=s.player,i=qu(s.stage.act);n.hp<=1?(Fr=s.time,jt(s,"heal",e,t,{forceMagnet:!0})):n.weaponLevel<i.maxWeapon?jt(s,"power_up",e,t,{forceMagnet:!0}):n.wingmen<i.maxWingmen?jt(s,"wingman",e,t,{forceMagnet:!0}):jt(s,"energy",e,t,{forceMagnet:!0});for(let a=0;a<2;a++){const r=a===0?-1:1;jt(s,"score_gem",e+r*14,t,{value:450,vx:r*75,vy:-55,forceMagnet:!0})}}function PS(s,e,t){const n=s.player,i=_S*n.perks.pickupRadiusMult,a=i*i,r=n.alive&&n.y<be*.36,o=s.stats.combo>=15||n.perks.pickupRadiusMult>=1.6||r;for(let l=s.pickups.length-1;l>=0;l--){const c=s.pickups[l];if(c.age+=e,n.alive){const h=n.x-c.x,d=n.y-c.y,u=h*h+d*d;if((c.forceMagnet||c.kind==="score_gem"&&o&&c.age>.16||r||u<=a)&&(c.magnetized=!0),c.magnetized){const p=Math.sqrt(u)||1,v=Math.min(xS,420+c.age*360);c.vx=h/p*v,c.vy=d/p*v}else c.vx*=Math.exp(-3.5*e),c.vy=Math.min(115,c.vy+210*e);c.x+=c.vx*e,c.y+=c.vy*e;const f=bS+c.radius;if(h*h+d*d<=f*f){LS(s,c,t),s.pickups.splice(l,1);continue}}else c.vy=Math.min(110,c.vy+180*e),c.x+=c.vx*e,c.y+=c.vy*e;(c.y>be+50||c.x<-60||c.x>H+60)&&s.pickups.splice(l,1)}}function Dd(s){switch(s){case"plasma":return"散射等离子";case"laser":return"极光穿透激光";case"missile":return"追踪微导弹"}}function DS(s){switch(s){case"plasma":return"#38e8ff";case"laser":return"#c084fc";case"missile":return"#ff9b3d"}}function Wo(s,e,t){const n=s.player,i=DS(e);if(n.weaponType===e)if(n.weaponLevel<un){n.weaponLevel+=1;const a=n.weaponLevel>=un?`${Dd(e)} MAX 超载!`:`火力升级 Lv.${n.weaponLevel}`;s.spawnText(n.x,n.y-44,a,i,17,!0)}else s.stats.score+=1200,n.energy=Math.min(n.maxEnergy,n.energy+25*n.perks.energyGainMult),s.spawnText(n.x,n.y-44,"MAX 超载 +1200","#34f59a",16,!0);else n.weaponType=e,s.spawnText(n.x,n.y-44,`切换 · ${Dd(e)} Lv.${n.weaponLevel}`,i,16,!0);s.pushAudio("pickup_power",.95,dt(n.x)),t.spawn(s,{kind:"ring",x:n.x,y:n.y,size:12,endSize:56,color:i,alpha:.78,life:.26,additive:!0})}function LS(s,e,t){const n=s.player,i=1+(n.perks.stacks.magnet_convert??0)*.35,a=n.perks.energyGainMult,r=dt(n.x);switch(e.kind){case"weapon_plasma":Wo(s,"plasma",t);break;case"weapon_laser":Wo(s,"laser",t);break;case"weapon_missile":Wo(s,"missile",t);break;case"power_up":if(n.weaponLevel<un){n.weaponLevel+=1;const o=n.weaponLevel>=un?"武器 Lv.5 超载解放!":`主炮强化 Lv.${n.weaponLevel}`;s.spawnText(n.x,n.y-44,o,"#ffe074",17,!0)}else s.stats.score+=Math.round(1e3*i),n.energy=Math.min(n.maxEnergy,n.energy+28*a),s.spawnText(n.x,n.y-44,"超载充能 +1000","#34f59a",15,!0);s.pushAudio("pickup_power",.95,r),t.spawn(s,{kind:"ring",x:n.x,y:n.y,size:10,endSize:54,color:"#ffe074",alpha:.8,life:.26,additive:!0});break;case"wingman":n.wingmen<Kn?(n.wingmen+=1,ba(s),s.spawnText(n.x,n.y-44,`僚机上线 (${n.wingmen}/${Kn})`,"#60f0ff",16,!0)):(s.stats.score+=Math.round(1e3*i),n.energy=Math.min(n.maxEnergy,n.energy+30*a),s.spawnText(n.x,n.y-44,"满编僚机 +1000","#60f0ff",15,!0)),s.pushAudio("pickup_power",.9,r);break;case"shield":n.shield<n.maxShield?(n.shield=n.maxShield,n.shieldRechargeTimer=0,s.spawnText(n.x,n.y-42,"护盾充满!","#38e8ff",16,!0)):(n.energy=Math.min(n.maxEnergy,n.energy+32*a),s.stats.score+=Math.round(500*i),s.spawnText(n.x,n.y-42,"护盾溢能 +32⚡","#38e8ff",15,!0)),s.pushAudio("shield_recharge",.9,r);break;case"heal":n.hp<n.maxHp?(n.hp=Math.min(n.maxHp,n.hp+1),s.spawnText(n.x,n.y-42,"护甲修复 +1","#4ade80",17,!0)):(n.shield=n.maxShield,n.energy=Math.min(n.maxEnergy,n.energy+36*a),s.stats.score+=Math.round(800*i),s.spawnText(n.x,n.y-42,"满血溢能 +800","#4ade80",16,!0)),s.pushAudio("pickup_heal",1,r),t.spawn(s,{kind:"ring",x:n.x,y:n.y,size:12,endSize:60,color:"#4ade80",alpha:.8,life:.28,additive:!0});break;case"energy":{const o=Math.round(38*a);n.energy=Math.min(n.maxEnergy,n.energy+o),s.stats.score+=Math.round(200*i),s.pushAudio("pickup_gem",.8,r);break}case"score_gem":{const o=Math.round(e.value*Ku(s.stats.combo)*i);s.stats.score+=o,n.energy=Math.min(n.maxEnergy,n.energy+4.5*a),s.pushAudio("pickup_gem",.48,r),t.spawnHitSpark(s,n.x,n.y,"#34f59a",2);break}}}const IS=4.6,Vo=70,Ld=195,kS=56,US=68;let di=0,zi=0,ga=0;function NS(){di=0,zi=0,ga=0}function $r(s,e=0){return s.hp>0&&s.y>=e+kS&&s.y+s.height*.5>=e+US&&s.y<=be+16}function $i(s,e=0){return $r(s,e)&&(s.aiData.invuln??0)<=0}function Zu(s,e,t=!0){const n=s.enemyBullets.length;if(n===0)return 0;const i=Math.max(1,Math.ceil(n/18));for(let a=0;a<n;a++){const r=s.enemyBullets[a];a%i===0&&e.spawnBulletClearBurst(s,r.x,r.y,t?"#34f59a":"#38e8ff")}if(t){const a=Math.min(3,Math.max(1,Math.ceil(n/8))),r=Math.round(n*120/a);for(let o=0;o<a;o++){const l=s.enemyBullets[Math.floor((o+.5)/a*n)];jt(s,"score_gem",l.x,l.y,{value:r,forceMagnet:!0,vx:(Math.random()-.5)*60,vy:-45})}}return s.enemyBullets.length=0,s.stats.bulletsCleared+=n,n}function Br(s,e,t=1){t>0&&(s.stats.combo+=t,s.stats.comboTimer=IS,s.stats.combo>s.stats.maxCombo&&(s.stats.maxCombo=s.stats.combo));const n=Math.round(e*Ku(s.stats.combo));return s.stats.score+=n,s.challenge&&s.stats.score>s.challenge.score&&(s.stats.challengeBeaten=!0),n}function Or(s,e){const t=e*s.player.perks.energyGainMult;s.player.energy=Math.min(s.player.maxEnergy,s.player.energy+t)}function FS(s,e,t,n,i){const a=s.player.perks.chainLightningLevel;if(a<=0)return;const r=s.player.perks.synergies.includes("storm_thunder"),o=1+a+(r?1:0),l=(18+a*9)*s.player.perks.damageMult*(r?1.35:1),c=new Set([e.id]);let h=t,d=n;for(let u=0;u<o;u++){let f=null,p=Ld*Ld;for(let v=0;v<s.enemies.length;v++){const m=s.enemies[v];if(c.has(m.id)||!$i(m,s.visibleTop))continue;const g=m.x-h,M=m.y-d,b=g*g+M*M;b<p&&(p=b,f=m)}if(!f)break;c.add(f.id),s.lightningArcs.push({x1:h,y1:d,x2:f.x,y2:f.y,color:u%2===0?"#67f5ff":"#c084fc",life:.15,maxLife:.15,width:2.3}),i.spawnHitSpark(s,f.x,f.y,"#67f5ff",3),ji(s,f,l,i,!1),h=f.x,d=f.y}}function xc(s,e,t,n){const i=e.x+t.offsetX,a=e.y+t.offsetY;t.hp=0,t.destroyed=!0,t.hitFlash=0,e.isBoss&&s.boss.enemyId===e.id&&(s.boss.turretsRemaining=e.turrets.filter(l=>!l.destroyed).length);const r=Math.round(e.maxHp*.05);e.hp>1&&(e.hp=Math.max(1,e.hp-r),e.isBoss&&s.boss.enemyId===e.id&&(s.boss.hp=Math.max(0,e.hp)));const o=Br(s,t.scoreValue||1500,5);Or(s,20),RS(s,i,a),s.triggerHitStop(.06),s.addShake(10,.28),s.addFlash("#ffb74d",.2),s.pushAudio("turret_break",1,dt(i)),n.spawnExplosion(s,i,a,1.4,"#ff9b3d"),s.spawnText(i,a-18,`部位破坏! +${o}`,"#ffe074",18,!0)}function BS(s,e,t){if(e.aiData.__combatKillAwarded){e.hp=0;return}if(e.aiData.__combatKillAwarded=1,e.isBoss){e.hp=0,s.boss.enemyId===e.id&&(s.boss.hp=0);const l=Br(s,e.scoreValue||2e4,15);Or(s,100),s.stats.enemiesKilled+=1,Pd(s,e),s.pushAudio("kill_boss",1,dt(e.x)),s.addShake(18,.55),s.triggerHitStop(.1),qi([60,35,90]),s.spawnText(e.x,e.y-30,`BOSS 击破! +${l}`,"#ffe074",22,!0);return}e.kind==="splitter"&&(e.aiData.canSplit??0)>0&&($n(s,e.x-18,e.y,{isChild:!0,vx:-115}),$n(s,e.x+18,e.y,{isChild:!0,vx:115}),s.spawnText(e.x,e.y-16,"裂变分裂!","#e879f9",14,!0));const n=e.isMidBoss?8:e.kind==="mortar"||e.kind==="gunship"||e.kind==="laser_drone"||e.kind==="shield_vanguard"?2:1,i=Br(s,e.scoreValue,n);s.stats.enemiesKilled+=1;const a=e.isMidBoss?75:e.kind==="mortar"||e.kind==="gunship"||e.kind==="laser_drone"||e.kind==="shield_vanguard"?22:e.kind==="transport"?18:11;Or(s,a);const r=s.player.perks;r.killsPerShieldCharge>0&&(r.killShieldCounter+=1,r.killShieldCounter>=r.killsPerShieldCharge&&(r.killShieldCounter=0,s.player.shield<s.player.maxShield&&(s.player.shield+=1,s.player.shieldRechargeTimer=0,s.pushAudio("shield_recharge",.85,dt(s.player.x)),s.spawnText(s.player.x,s.player.y-38,"猎杀充能 +1 护盾","#4ade80",15,!0)))),r.killsPerHeal>0&&(r.killHealCounter+=1,r.killHealCounter>=r.killsPerHeal&&(r.killHealCounter=0,s.player.hp<s.player.maxHp&&(s.player.hp+=1,s.pushAudio("pickup_heal",.85,dt(s.player.x)),s.spawnText(s.player.x,s.player.y-52,"纳米汲取 +1 护甲","#34d399",15,!0)))),Pd(s,e),e.isMidBoss?(s.stage.midBossDefeated=!0,Zu(s,t,!0),t.spawnExplosion(s,e.x,e.y,2,"#ff7b29"),s.addShake(14,.42),s.triggerHitStop(.08),qi([55,30,75]),s.addFlash("#ffe074",.3),s.pushAudio("kill_boss",1,dt(e.x)),s.spawnText(e.x,e.y-24,`巡洋舰击沉! +${i}`,"#ffe074",20,!0)):e.kind==="mortar"||e.kind==="gunship"||e.kind==="laser_drone"||e.kind==="transport"||e.kind==="shield_vanguard"||e.kind==="splitter"&&(e.aiData.isChild??0)===0?(t.spawnExplosion(s,e.x,e.y,1.08,e.kind==="transport"?"#34f59a":"#ff6b9d"),s.addShake(5.5,.17),s.triggerHitStop(.03),s.pushAudio("kill_elite",.85,dt(e.x)),s.spawnText(e.x,e.y-12,`+${i}`,e.kind==="transport"?"#34f59a":"#ffffff",15,!0)):(t.spawnExplosion(s,e.x,e.y,.72,"#ff7b47"),s.addShake(2.2,.08),s.pushAudio("kill_small",.72,dt(e.x)),s.stats.combo>=10&&s.stats.combo%10===0&&s.spawnText(e.x,e.y-12,`${s.stats.combo} COMBO!`,"#ffe074",16,!0));const o=s.enemies.indexOf(e);o>=0&&s.enemies.splice(o,1)}function ji(s,e,t,n,i=!0,a=e.x,r=e.y,o=!1){if(e.hp<=0||!o&&!$r(e,s.visibleTop))return!1;if((e.aiData.invuln??0)>0)return n.spawnHitSpark(s,a,r,"#94a3b8",2),!1;let l=t;if(e.kind==="shield_vanguard"&&(e.aiData.frontShield??0)>0&&s.player.perks.bonusPierce<=0&&r>e.y+8&&Math.abs(a-e.x)<e.radius*.92&&(l=Math.max(1,t*.15),n.spawnHitSpark(s,a,r,"#67f5ff",3),s.time-(e.aiData.lastDeflectText??-10)>1.8&&(e.aiData.lastDeflectText=s.time,s.spawnText(e.x,e.y+34,"护盾偏转·绕射!","#67f5ff",13,!0))),e.hp-=l,e.hitFlash=.11,!e.isBoss&&!e.isMidBoss&&s.time-(e.aiData.lastKnock??-10)>=.09){e.aiData.lastKnock=s.time;const c=e.kind==="mortar"||e.kind==="gunship"||e.kind==="shield_vanguard"?1.8:3.2;e.y=Math.max(58,e.y-c)}if(e.isBoss&&s.boss.enemyId===e.id&&(s.boss.hp=Math.max(0,e.hp)),i&&s.player.perks.chainLightningLevel>0){const c=.16+s.player.perks.chainLightningLevel*.06;Math.random()<c&&FS(s,e,a,r,n)}return e.hp<=0?(BS(s,e,n),!0):!1}function OS(s,e,t,n,i,a,r){if(e.turrets.length===0||!$i(e,s.visibleTop))return!1;for(let o=0;o<e.turrets.length;o++){const l=e.turrets[o];if(l.destroyed||l.hp<=0)continue;const c=e.x+l.offsetX,h=e.y+l.offsetY,d=l.radius+i,u=t-c,f=n-h;if(u*u+f*f<=d*d)return l.hp-=a,l.hitFlash=.13,r.spawnHitSpark(s,t,n,"#ffe074",3),e.hp>1&&(e.hp=Math.max(1,e.hp-a*.25),e.isBoss&&s.boss.enemyId===e.id&&(s.boss.hp=Math.max(0,e.hp))),l.hp<=0?xc(s,e,l,r):di<=0&&(di=.055,s.pushAudio("hit_enemy",.42,dt(c))),!0}return!1}function Ju(s,e,t,n,i,a,r,o=!0){let l=0;const c=s.enemies.slice();for(let h=0;h<c.length;h++){const d=c[h];if(!$r(d,s.visibleTop))continue;const u=typeof i=="function"?i(d):i;let f=!1;if((d.aiData.invuln??0)<=0)for(let p=0;p<d.turrets.length;p++){const v=d.turrets[p];if(v.destroyed||v.hp<=0)continue;const m=d.x+v.offsetX,g=d.y+v.offsetY;g-v.radius<=n&&Math.abs(m-e)<=t+v.radius&&(f=!0,v.hp-=u*.85,v.hitFlash=.11,l++,zi<=0&&a.spawnHitSpark(s,m,g,r,3),v.hp<=0&&xc(s,d,v,a))}if(d.y-d.radius<=n&&Math.abs(d.x-e)<=t+d.radius){l++;const p=Math.max(d.x-d.radius*.6,Math.min(d.x+d.radius*.6,e)),v=Math.min(n,d.y+d.radius*.35);zi<=0&&a.spawnHitSpark(s,p,v,r,3);const m=o&&ga<=0;ji(s,d,f?u*.72:u,a,m,p,v),m&&s.player.perks.chainLightningLevel>0&&(ga=.18)}}return l}function Id(s,e,t,n,i,a){a.spawnExplosion(s,e,t,.48,"#ff9b3d");const r=Vo*Vo,o=s.enemies.slice();for(let l=0;l<o.length;l++){const c=o[l];if(c.id===i||!$i(c,s.visibleTop))continue;for(let f=0;f<c.turrets.length;f++){const p=c.turrets[f];if(p.destroyed||p.hp<=0)continue;const v=c.x+p.offsetX,m=c.y+p.offsetY,g=v-e,M=m-t;g*g+M*M<=r&&(p.hp-=n,p.hitFlash=.1,p.hp<=0&&xc(s,c,p,a))}const h=c.x-e,d=c.y-t,u=Vo+c.radius;h*h+d*d<=u*u&&ji(s,c,n,a,!1,e,t)}}function GS(s,e){const t=s.skills.bulletTime,n=s.player.perks.cryoSlowFactor||1,i=s.stage.mode==="endless"||s.stage.mode==="daily"?Math.min(1.45,1+(s.stage.endlessLevel-1)*.06):1,a=(t.active?e*t.timeScale:e)*n*i;for(let r=s.enemyBullets.length-1;r>=0;r--){const o=s.enemyBullets[r];if(o.life-=a,o.life<=0){s.enemyBullets.splice(r,1);continue}if(o.homingTurnRate>0&&s.player.alive){const l=Math.atan2(o.vy,o.vx);let h=Math.atan2(s.player.y-o.y,s.player.x-o.x)-l;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;const d=o.homingTurnRate*a,u=l+Math.max(-d,Math.min(d,h)),f=o.speed||Math.hypot(o.vx,o.vy);o.vx=Math.cos(u)*f,o.vy=Math.sin(u)*f,o.angle=u+Math.PI*.5}o.x+=o.vx*a,o.y+=o.vy*a,(o.x<-70||o.x>H+70||o.y<-70||o.y>be+70)&&s.enemyBullets.splice(r,1)}}function zS(s,e,t){if(di=Math.max(0,di-e),zi=Math.max(0,zi-e),ga=Math.max(0,ga-e),s.stats.combo>0&&(s.stats.comboTimer-=e,s.stats.comboTimer<=0&&(s.stats.combo=0,s.stats.comboTimer=0)),HS(s,t),s.player.alive&&s.playerLaser.active&&s.playerLaser.damagePerSec>0){const n=s.playerLaser,i=n.damagePerSec*e;Ju(s,n.x,n.width*.55,n.y,i,t,n.overloaded?"#f0abfc":"#c084fc",!0)>0&&(zi<=0&&(zi=n.overloaded?.05:.075),di<=0&&(di=.09,s.pushAudio("hit_enemy",n.overloaded?.45:.34,dt(n.x))))}s.player.alive&&(WS(s,t),VS(s,t))}function HS(s,e){for(let t=s.playerBullets.length-1;t>=0;t--){const n=s.playerBullets[t];let i=!1;const a=s.enemies.slice();for(let r=0;r<a.length;r++){const o=a[r];if(!$r(o,s.visibleTop)||n.hitEnemyIds.includes(o.id))continue;if(OS(s,o,n.x,n.y,n.radius,n.damage,e)){if(n.kind==="missile"&&Id(s,n.x,n.y,n.damage*.5,-1,e),n.hitEnemyIds.push(o.id),n.pierce>0)n.pierce-=1;else{i=!0;break}continue}const c=o.radius+n.radius,h=n.x-o.x,d=n.y-o.y;if(h*h+d*d<=c*c){e.spawnHitSpark(s,n.x,n.y,n.color,2),di<=0&&(di=.05,s.pushAudio("hit_enemy",.34,dt(n.x)));const u=n.kind==="missile",f=n.damage,p=n.x,v=n.y,m=o.id;if(ji(s,o,f,e,!0,p,v),u&&Id(s,p,v,f*.5,m,e),n.hitEnemyIds.push(m),n.pierce>0)n.pierce-=1;else{i=!0;break}}}i&&s.playerBullets.splice(t,1)}}function WS(s,e){const t=s.player,n=t.x,i=t.y,a=t.hitboxRadius,r=t.grazeRadius;for(let o=s.enemyBullets.length-1;o>=0&&!(o>=s.enemyBullets.length&&(o=s.enemyBullets.length-1,o<0));o--){const l=s.enemyBullets[o],c=l.x-n,h=l.y-i,d=c*c+h*h,u=a+l.radius*.75;if(d<=u*u){s.enemyBullets.splice(o,1);const f=Hu(s,e,l.damage||1,"bullet");if(!t.alive||f)return;continue}if(!l.grazed){const f=r+l.radius;if(d<=f*f){l.grazed=!0,s.stats.grazeCount+=1;const p=t.perks.grazeEnergyBonus;Or(s,6.5*p),Br(s,Math.round(90*p),0),s.stats.combo>0&&(s.stats.comboTimer=Math.max(s.stats.comboTimer,3.8)),s.pushAudio("graze",.65,dt(n)),e.spawnHitSpark(s,n+c*.45,i+h*.45,"#67f5ff",3)}}}}function VS(s,e){const t=s.player;if(t.invulnTimer>0||s.skills.beam.active)return;const n=s.enemies.slice();for(let i=0;i<n.length;i++){const a=n[i];if(a.hp<=0||a.y+a.height*.5<12)continue;const r=20+a.radius*.78,o=a.x-t.x,l=a.y-t.y,c=o*o+l*l;if(c<=r*r){const h=Math.sqrt(c)||1,d=o/h,u=l/h,f=t.x+d*20,p=t.y+u*20;if(e.spawnHitSpark(s,f,p,"#ff9b3d",9),Hu(s,e,1,"collision"),!a.isBoss){const v=a.isMidBoss?8:26;a.x=Math.max(28,Math.min(H-28,a.x+d*v)),a.y=Math.max(28,Math.min(be-40,a.y+u*v));const m=a.isMidBoss?90:160;ji(s,a,m,e,!1,f,p,!0)}return}}}const XS=6;let va=0,Zs=0,ya=0,Wl=0;function YS(){va=0,Zs=0,ya=0,Wl=0}function Kr(s,e,t,n=null){if(n!==null)for(let r=0;r<s.enemies.length;r++){const o=s.enemies[r];if(o.id===n&&$i(o,s.visibleTop))return kd(o)}let i=null,a=1/0;for(let r=0;r<s.enemies.length;r++){const o=s.enemies[r];if(!$i(o,s.visibleTop))continue;const l=kd(o),c=l.x-e,h=l.y-t,d=c*c+h*h;d<a&&(a=d,i=l)}return i}function kd(s){for(let e=0;e<s.turrets.length;e++){const t=s.turrets[e];if(!t.destroyed&&t.hp>0)return{id:s.id,x:s.x+t.offsetX,y:s.y+t.offsetY}}return{id:s.id,x:s.x,y:s.y}}function Yn(s,e){const t=e.kind==="plasma"||e.kind==="laser_bolt"?s.player.perks.bonusPierce:0,n=e.kind==="missile"&&s.player.perks.synergies.includes("swarm_arsenal")?1.3:1,i={id:s.allocId(),kind:e.kind,x:e.x,y:e.y,vx:e.vx,vy:e.vy,radius:e.radius??6,width:e.width??7,height:e.height??22,damage:e.damage*n,color:e.color,angle:e.angle??Math.atan2(e.vy,e.vx)+Math.PI*.5,pierce:(e.pierce??0)+t,hitEnemyIds:[],life:e.life??2.2,maxLife:e.maxLife??e.life??2.2,targetId:e.targetId??null,turnRate:e.turnRate??0,trail:[]};return s.playerBullets.push(i),i}function Zr(s,e,t,n,i,a=510,r="#ff9b3d"){const o=-Math.PI*.5+n,l=Kr(s,e,t);return Yn(s,{kind:"missile",x:e,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a,radius:7,width:8,height:18,damage:i,color:r,angle:o+Math.PI*.5,pierce:0,life:2.6,maxLife:2.6,targetId:l?l.id:null,turnRate:6.2})}function qS(s,e){const t=s.player.weaponType;s.stats.weaponUseTime[t]+=e;const n=s.stats.weaponUseTime;let i="plasma";n.laser>n[i]&&(i="laser"),n.missile>n[i]&&(i="missile"),s.stats.dominantWeapon=i}function $S(s,e,t){const n=s.player;if(!n.alive){s.playerLaser.active=!1;return}qS(s,e);const i=Math.max(1,Math.min(un,n.weaponLevel)),a=n.perks.fireRateMult,r=n.perks.damageMult,o=i>=un;if(n.fireCooldown=Math.max(0,n.fireCooldown-e),va=Math.max(0,va-e),Zs=Math.max(0,Zs-e),ya=Math.max(0,ya-e),n.weaponType==="laser"?ZS(s,i,a,r,o):(s.playerLaser.active=!1,s.playerLaser.intensity=Math.max(0,s.playerLaser.intensity-e*6),n.weaponType==="plasma"?KS(s,i,a,r,o,t):JS(s,i,a,r,o)),n.perks.extraSalvoMissiles>0&&Zs<=0){Zs=Math.max(.65,1.35/a);const l=Math.min(4,n.perks.extraSalvoMissiles),c=(16+i*2)*r;for(let h=0;h<l;h++){const d=l===1?0:(h/(l-1)-.5)*.9;Zr(s,n.x+Math.sin(d)*24,n.y-12,d,c,500,"#ffb347")}s.pushAudio("shoot_missile",.4,dt(n.x))}QS(s,i,a,r),jS(s,e,t)}function KS(s,e,t,n,i,a){const r=s.player;if(r.fireCooldown>0)return;const o=[.18,.172,.164,.154,.145][e-1];r.fireCooldown=Math.max(.085,o/t);const l=1050,c=r.x,h=r.y-30;if(e===1)Yn(s,{kind:"plasma",x:c,y:h,vx:0,vy:-l,damage:26*n,color:"#38e8ff",radius:6,width:7,height:24});else if(e===2){const d=15*n;Yn(s,{kind:"plasma",x:c-11,y:h,vx:0,vy:-l,damage:d,color:"#38e8ff",radius:6,width:7,height:24}),Yn(s,{kind:"plasma",x:c+11,y:h,vx:0,vy:-l,damage:d,color:"#38e8ff",radius:6,width:7,height:24})}else if(e===3){const d=13*n,u=[-.045,0,.045];for(const f of u)Yn(s,{kind:"plasma",x:c+Math.sin(f)*16,y:h,vx:Math.sin(f)*l,vy:-Math.cos(f)*l,damage:d,color:"#4cf0ff",radius:6,width:7,height:25})}else if(e===4){const d=11.8*n,u=[-.12,-.032,.032,.12];for(const f of u)Yn(s,{kind:"plasma",x:c+Math.sin(f)*18,y:h,vx:Math.sin(f)*l,vy:-Math.cos(f)*l,damage:d,color:"#5cf5ff",radius:6.5,width:7.5,height:26})}else{const d=11.8*n,u=18*n,f=[-.18,-.041,0,.041,.18];for(const p of f){const v=p===0;Yn(s,{kind:"plasma",x:c+Math.sin(p)*20,y:v?h-5:h,vx:Math.sin(p)*(v?l*1.08:l),vy:-Math.cos(p)*(v?l*1.08:l),damage:v?u:d,color:v?"#b8ffff":"#4cf0ff",radius:v?9:6.5,width:v?11:7.5,height:v?34:26,pierce:v?2:0})}Wl++,Wl%3===0&&i&&a.spawn(s,{kind:"glow",x:c,y:h-6,size:12,endSize:2,color:"#80ffff",alpha:.55,life:.09,additive:!0})}s.pushAudio("shoot_plasma",i?.55:.42,dt(c))}function ZS(s,e,t,n,i){const a=s.player,r=s.skills.beam.active&&s.skills.beam.phase==="firing",o=s.playerLaser;if(o.active=!r,o.x=a.x,o.y=a.y-34,o.endY=s.visibleTop-40,o.width=[9,14,16,20,24][e-1],o.color=i?"#e0aaff":"#c084fc",o.intensity=r?0:1,o.overloaded=i,o.damagePerSec=[144,174,152,180,260][e-1]*n*(.7+.3*t),ya<=0&&!r&&(ya=.25,s.pushAudio("shoot_laser",i?.5:.38,dt(a.x))),a.fireCooldown<=0&&e>=3){const l=[.28,.28,.26,.22,.185][e-1];a.fireCooldown=Math.max(.1,l/t);const c=e===4?[-14,14]:[-20,20],h=[0,0,11.2,13.8,16.8][e-1]*n;for(const d of c)Yn(s,{kind:"laser_bolt",x:a.x+d,y:a.y-26,vx:0,vy:-1200,radius:6,width:i?6.5:5,height:i?38:30,damage:h,color:i?"#f0abfc":"#c084fc",pierce:i?3:2,life:.95,maxLife:.95})}}function JS(s,e,t,n,i){const a=s.player,r=a.x,o=a.y-28;if(a.fireCooldown<=0){const l=[.18,.172,.164,.155,.145][e-1];a.fireCooldown=Math.max(.085,l/t);const c=[18,10,11.8,10.5,13.6][e-1]*n,h=e===1?[0]:e<=3?[-11,11]:[-15,0,15];for(const d of h)Yn(s,{kind:"plasma",x:r+d,y:o,vx:d*1.1,vy:-860,damage:c,color:"#ffb74d",radius:5.5,width:6.5,height:20});s.pushAudio("shoot_plasma",.34,dt(r))}if(va<=0){const l=[.68,.64,.48,.52,.48][e-1];va=Math.max(.24,l/t);const c=[1,2,2,3,4][e-1],h=[30,19.5,22.5,18,20][e-1]*n;for(let d=0;d<c;d++){const f=(c===1?0:d/(c-1)-.5)*(i?1.05:.85),p=r+Math.sin(f)*24;Zr(s,p,o+8,f,h,i?555:510,i?"#ff7b29":"#ff9b3d")}s.pushAudio("shoot_missile",i?.55:.42,dt(r))}}function QS(s,e,t,n){const i=s.player;if(i.wingmanUnits.length===0)return;const a=i.perks.droneFireRateMult||1,r=Math.max(.18,.48/(t*a)),o=(12.5+e*1.8)*n*(a>1?1.18:1),l=i.perks.synergies.includes("swarm_arsenal"),c=i.weaponType==="laser"?"#d8b4fe":i.weaponType==="missile"?"#ffb347":"#67f5ff";for(let h=0;h<i.wingmanUnits.length;h++){const d=i.wingmanUnits[h];if(d.fireCooldown>0)continue;d.fireCooldown=r,l&&(h+Math.floor(s.time*4))%2===0&&Zr(s,d.x,d.y-12,h%2===0?-.22:.22,o*1.35,530,"#ffb347");const u=i.weaponType==="missile"?Kr(s,d.x,d.y):null;Yn(s,{kind:"wingman",x:d.x,y:d.y-14,vx:0,vy:i.weaponType==="laser"?-1020:-860,radius:4.5,width:5,height:i.weaponType==="laser"?24:18,damage:o,color:c,pierce:i.weaponType==="laser"?1:0,targetId:u?u.id:null,turnRate:i.weaponType==="missile"?4:0,life:1.7,maxLife:1.7})}}function jS(s,e,t){for(let n=s.playerBullets.length-1;n>=0;n--){const i=s.playerBullets[n];if(i.turnRate>0){if(i.life-=e,i.life<=0){s.playerBullets.splice(n,1);continue}const a=Kr(s,i.x,i.y,i.targetId);if(a){i.targetId=a.id;const r=Math.hypot(i.vx,i.vy)||510,o=Math.atan2(i.vy,i.vx);let c=Math.atan2(a.y-i.y,a.x-i.x)-o;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;const h=i.turnRate*e,d=o+Math.max(-h,Math.min(h,c));i.vx=Math.cos(d)*r,i.vy=Math.sin(d)*r,i.angle=d+Math.PI*.5}}i.x+=i.vx*e,i.y+=i.vy*e,(i.kind==="missile"||i.kind==="storm_laser")&&(i.trail.push({x:i.x,y:i.y}),i.trail.length>XS&&i.trail.shift(),i.kind==="missile"&&Math.random()<.22&&t.spawn(s,{kind:"trail",x:i.x,y:i.y,vx:-i.vx*.06+(Math.random()-.5)*12,vy:-i.vy*.06+(Math.random()-.5)*12,size:3.8,endSize:1,color:"#ffb74d",alpha:.45,life:.12,additive:!0})),(i.y<s.visibleTop-80||i.y>be+80||i.x<-80||i.x>H+80)&&s.playerBullets.splice(n,1)}}const Qu=ci,ju=ci,ef=$d,e_=940,t_=410,Ud=4.2,n_=8,sa=.35,_r=3,Vl=.25,i_=180,Gr=new Map;let aa=0,Xl=0,ra=0,zr=!1;function s_(){Gr.clear(),aa=0,Xl=0,ra=0,zr=!1}function tf(s,e){const t=s.player;return t.alive?e==="emp"?t.energy>=Qu&&t.skillCooldowns.emp<=0:e==="storm"?t.energy>=ju&&t.skillCooldowns.storm<=0&&!s.skills.storm.active:t.energy>=ef&&t.skillCooldowns.beam<=0&&!s.skills.beam.active:!1}function br(s,e,t){return tf(s,e)?e==="emp"?(a_(s,t),!0):e==="storm"?(r_(s,t),!0):(o_(s,t),!0):!1}function a_(s,e){const t=s.player;t.energy=Math.max(0,t.energy-Qu),t.skillCooldowns.emp=t.skillMaxCooldowns.emp,s.stats.skillsUsed+=1;const n=t.perks.stacks.emp_nova??0,i=s.allocId(),a={id:i,x:t.x,y:t.y,radius:26,maxRadius:t_+n*95,alpha:1,active:!0};if(s.pushAudio("skill_emp",1,dt(t.x)),s.addShake(9,.28),s.addFlash("#38e8ff",.24),qi(28),t.perks.synergies.includes("storm_thunder")){const l=95*t.perks.damageMult;for(let c=s.enemies.length-1;c>=0;c--){const h=s.enemies[c];$i(h,s.visibleTop)&&(s.lightningArcs.push({x1:t.x,y1:t.y,x2:h.x,y2:h.y,color:"#5ce1ff",life:.24,maxLife:.24,width:3.2}),ji(s,h,l,e,!1))}}const r=Math.max(68,t.y-72);s.spawnText(t.x,r,"⚡ EMP 电磁震荡波","#67f5ff",17,!0);const o=s.floatingTexts[s.floatingTexts.length-1]?.id??null;s.skills.empWaves.push(a),Gr.set(i,{hitEnemies:new Set,clearedCount:0,bonusScore:0,lastClearedX:t.x,lastClearedY:t.y-40,summarySpawned:!1,titleTextId:o}),e.spawn(s,{kind:"ring",x:t.x,y:t.y,size:20,endSize:150,color:"#38e8ff",alpha:.85,life:.3,additive:!0})}function r_(s,e){const t=s.player;t.energy=Math.max(0,t.energy-ju),t.skillCooldowns.storm=t.skillMaxCooldowns.storm,s.stats.skillsUsed+=1,qi([20,20,28]);const n=[];for(let i=0;i<n_;i++){const a=i<4?-1:1,r=i%4,o=a*(46+r*26),l=-12+r*20;n.push({x:t.x+o*.25,y:t.y+l*.25,offsetX:o,offsetY:l,angle:0,fireTimer:.05*i,targetId:null})}s.skills.storm={active:!0,timer:Ud,duration:Ud,drones:n},aa=0,s.pushAudio("skill_storm",1,dt(t.x)),s.addShake(6,.2),s.addFlash("#67f5ff",.2),s.spawnText(t.x,t.y-48,"✦ 浮游炮风暴展开","#80ffff",17,!0),e.spawn(s,{kind:"ring",x:t.x,y:t.y,size:18,endSize:110,color:"#80ffff",alpha:.8,life:.32,additive:!0})}function o_(s,e){const t=s.player;t.energy=Math.max(0,t.energy-ef),t.skillCooldowns.beam=t.skillMaxCooldowns.beam,s.stats.skillsUsed+=1,qi([45,25,65]);const n=sa+_r+Vl;s.skills.beam={active:!0,phase:"charge",timer:0,duration:n,x:t.x,y:t.y-28,width:12,maxWidth:i_},zr=!1,ra=0,s.pushAudio("skill_beam_charge",1,dt(t.x)),s.triggerHitStop(.085),s.addShake(7,.35),s.addFlash("#e0aaff",.3),s.showBanner("轨道歼星炮 · 天罚光柱","ORBITAL JUDGMENT BEAM // FULL POWER",1.9,"#ffe074"),e.spawn(s,{kind:"ring",x:t.x,y:t.y-28,size:130,endSize:12,color:"#ffe074",alpha:.88,life:sa,additive:!0})}function l_(s,e,t){const n=s.player;n.skillCooldowns.emp=Math.max(0,n.skillCooldowns.emp-e),n.skillCooldowns.storm=Math.max(0,n.skillCooldowns.storm-e),n.skillCooldowns.beam=Math.max(0,n.skillCooldowns.beam-e),n.alive&&s.enemies.length>0&&!s.skills.beam.active&&(n.energy=Math.min(n.maxEnergy,n.energy+2.2*n.perks.energyGainMult*e)),s.input.triggerBeam&&(s.input.triggerBeam=!1,br(s,"beam",t)),s.input.triggerEmp&&(s.input.triggerEmp=!1,br(s,"emp",t)),s.input.triggerStorm&&(s.input.triggerStorm=!1,br(s,"storm",t)),h_(s,e,t),d_(s,e,t),u_(s,e,t),f_(s,e)}function c_(s,e){if(e.summarySpawned||e.clearedCount<=0)return;e.summarySpawned=!0;const t=Math.min(3,Math.max(1,Math.ceil(e.clearedCount/8))),n=Math.round(e.bonusScore*.4/t),i=e.bonusScore-n*t;i>0&&(s.stats.score+=i,s.challenge&&s.stats.score>s.challenge.score&&(s.stats.challengeBeaten=!0));for(let o=0;o<t;o++){const l=t===1?0:(o/(t-1)-.5)*2;jt(s,"score_gem",e.lastClearedX+l*24,e.lastClearedY,{value:Math.max(120,n),forceMagnet:!0,vx:l*65,vy:-55})}const a=s.player.x;let r=Math.max(106,s.player.y-34);if(e.titleTextId!==null){const o=s.floatingTexts.find(l=>l.id===e.titleTextId);if(o&&Math.abs(a-o.x)<180&&Math.abs(r-o.y)<38){const c=o.y+38;r=c<=be-44?c:Math.max(60,o.y-38)}}s.spawnText(a,r,`EMP 消弹 x${e.clearedCount} +${e.bonusScore}`,"#34f59a",17,!0)}function h_(s,e,t){const n=s.skills.empWaves;if(n.length===0)return;const i=s.player.perks.empConvertBonus,a=s.player.perks.stacks.emp_nova??0,r=130*s.player.perks.damageMult*(1+a*.25);for(let o=n.length-1;o>=0;o--){const l=n[o];l.radius+=e_*e,l.alpha=Math.max(0,1-l.radius/l.maxRadius);const c=Gr.get(l.id),h=l.radius*l.radius;let d=0;for(let u=s.enemyBullets.length-1;u>=0;u--){const f=s.enemyBullets[u],p=f.x-l.x,v=f.y-l.y;if(p*p+v*v<=h){s.enemyBullets.splice(u,1),s.stats.bulletsCleared+=1,d<14&&(t.spawnBulletClearBurst(s,f.x,f.y,"#67f5ff"),d++);const m=Math.round(150*i);c?(c.clearedCount+=1,c.bonusScore+=m,c.lastClearedX=f.x,c.lastClearedY=f.y):s.stats.score+=m,i>1&&(s.player.energy=Math.min(s.player.maxEnergy,s.player.energy+3.2*(i-1)*s.player.perks.energyGainMult))}}if(c){const u=s.enemies.slice();for(let f=0;f<u.length;f++){const p=u[f];if(!$i(p,s.visibleTop)||c.hitEnemies.has(p.id))continue;const v=p.x-l.x,m=p.y-l.y,g=l.radius+p.radius;v*v+m*m<=g*g&&(c.hitEnemies.add(p.id),s.lightningArcs.push({x1:l.x,y1:l.y,x2:p.x,y2:p.y,color:"#67f5ff",life:.16,maxLife:.16,width:2.6}),t.spawnHitSpark(s,p.x,p.y,"#67f5ff",4),ji(s,p,r,t,!1))}}l.radius>=l.maxRadius&&(c&&c_(s,c),l.active=!1,Gr.delete(l.id),n.splice(o,1))}}function d_(s,e,t){const n=s.skills.storm;if(!n.active)return;if(n.timer-=e,n.timer<=0||!s.player.alive){n.active=!1,n.timer=0,n.drones=[];return}const i=s.player,a=i.perks.damageMult,r=1-Math.exp(-15*e);for(let o=0;o<n.drones.length;o++){const l=n.drones[o],c=Math.sin(s.time*7+o*.9)*6,h=i.x+l.offsetX,d=i.y+l.offsetY+c;l.x+=(h-l.x)*r,l.y+=(d-l.y)*r;const u=Kr(s,l.x,l.y,l.targetId);if(u?(l.targetId=u.id,l.angle=Math.atan2(u.y-l.y,u.x-l.x)+Math.PI*.5):(l.targetId=null,l.angle=0),l.fireTimer-=e,l.fireTimer<=0){l.fireTimer=.29,Xl++;const f=u?Math.atan2(u.y-l.y,u.x-l.x):-Math.PI*.5;Xl%4===0?Zr(s,l.x,l.y-6,f+Math.PI*.5,19*a,590,"#67f5ff"):s.playerBullets.push({id:s.allocId(),kind:"storm_laser",x:l.x,y:l.y-6,vx:Math.cos(f)*1100,vy:Math.sin(f)*1100,radius:5.5,width:5.5,height:24,damage:13*a,color:"#67f5ff",angle:f+Math.PI*.5,pierce:1,hitEnemyIds:[],life:1.3,maxLife:1.3,targetId:u?u.id:null,turnRate:2,trail:[]})}}if(aa-=e,aa<=0&&s.enemyBullets.length>0){aa=.18;let o=0;const l=12544;for(let c=s.enemyBullets.length-1;c>=0&&o<2;c--){const h=s.enemyBullets[c],d=h.x-i.x,u=h.y-i.y;d*d+u*u<=l&&(s.enemyBullets.splice(c,1),s.stats.bulletsCleared+=1,s.stats.score+=60,t.spawnBulletClearBurst(s,h.x,h.y,"#80ffff"),o++)}}}function u_(s,e,t){const n=s.skills.beam;if(!n.active)return;const i=s.player;if(!i.alive){n.active=!1;return}if(n.timer+=e,n.x=i.x,n.y=i.y-26,n.timer<sa){n.phase="charge";const l=n.timer/sa;if(n.width=10+l*24,Math.random()<.65){const c=Math.random()*Math.PI*2,h=40+(1-l)*55;t.spawn(s,{kind:"spark",x:n.x+Math.cos(c)*h,y:n.y+Math.sin(c)*h,vx:-Math.cos(c)*190,vy:-Math.sin(c)*190,size:4.5,endSize:1,color:"#ffe074",alpha:.85,life:.16,additive:!0})}return}const a=n.timer-sa;if(a<_r){n.phase="firing";const l=Math.sin(s.time*42)*10,c=Math.min(1,a/.12);if(n.width=n.maxWidth*c+l,!zr)zr=!0,s.pushAudio("skill_beam_fire",1,dt(n.x)),s.addFlash("#ffffff",.42),s.addShake(15,.6);else{const v=Math.max(4,10*(1-a/_r));s.addShake(v,.12)}const h=n.width*.56;for(let v=s.enemyBullets.length-1;v>=0;v--){const m=s.enemyBullets[v];m.y<=n.y+28&&Math.abs(m.x-n.x)<=h&&(s.enemyBullets.splice(v,1),s.stats.bulletsCleared+=1,s.stats.score+=120,t.spawnBulletClearBurst(s,m.x,m.y,"#ffe074"))}const d=i.perks.damageMult,u=Math.min(1.15,d),f=Math.min(1.2,d),p=v=>v.isBoss?2200*u*e:v.isMidBoss?1150*f*e:1200*d*e;Ju(s,n.x,h,n.y+12,p,t,"#ffe074",!0),ra-=e,ra<=0&&(ra=.045,t.spawnHitSpark(s,n.x+(Math.random()-.5)*n.width*.7,n.y-Math.random()*20,"#ffe074",2));return}const r=a-_r;n.phase="fade";const o=Math.max(0,1-r/Vl);n.width=n.maxWidth*o,r>=Vl&&(n.active=!1,n.width=0,n.timer=0,n.phase="charge")}function f_(s,e){const t=s.skills.bulletTime;if(t.cooldown>0&&(t.cooldown=Math.max(0,t.cooldown-e)),!!t.active)if(t.timer-=e,t.timer<=0)t.active=!1,t.timer=0,s.screen.slowMoScale=1,s.screen.vignetteAlpha=0;else{s.screen.slowMoScale=t.timeScale;const n=Math.min(1,t.timer/.45);s.screen.vignetteColor="#38bdf8",s.screen.vignetteAlpha=.4*n}}class p_{lastParticles=null;reset(e){sS(),YS(),wS(),s_(),NS(),e.playerBullets.length=0,e.enemyBullets.length=0,e.pickups.length=0,e.playerLaser.active=!1,e.playerLaser.intensity=0,e.skills.empWaves.length=0,e.skills.storm={active:!1,timer:0,duration:4.2,drones:[]},e.skills.beam={active:!1,phase:"charge",timer:0,duration:3.6,x:e.player.x,y:e.player.y-26,width:0,maxWidth:180},e.skills.bulletTime={active:!1,timer:0,duration:2,timeScale:.3,cooldown:0},e.screen.slowMoScale=1,ba(e)}update(e,t,n){if(this.lastParticles=n,e.phase!=="playing")return;const i=e.unscaledDt>0?e.unscaledDt:t;rS(e,i,n),l_(e,i,n),$S(e,i,n),GS(e,i),zS(e,i,n),PS(e,i,n)}applyUpgradeChoice(e,t){CS(e,t,this.lastParticles??void 0)}rollUpgradeChoices(e,t=3){return AS(e,t)}clearAllEnemyBullets(e,t,n=!0){return Zu(e,t,n)}triggerSkill(e,t,n){return br(e,t,n)}canTriggerSkill(e,t){return tf(e,t)}}const Nd=8,m_=new Set(["ui_click","upgrade_open","upgrade_pick","warning_siren","victory_fanfare","gameover_jingle","skill_emp","skill_storm","skill_beam_charge"]);let rr=null;function g_(){if(rr)return rr;const s=8e3,t=4e3,n=new ArrayBuffer(44+t),i=new DataView(n),a=(l,c)=>{for(let h=0;h<c.length;h++)i.setUint8(l+h,c.charCodeAt(h))};a(0,"RIFF"),i.setUint32(4,36+t,!0),a(8,"WAVE"),a(12,"fmt "),i.setUint32(16,16,!0),i.setUint16(20,1,!0),i.setUint16(22,1,!0),i.setUint32(24,s,!0),i.setUint32(28,s,!0),i.setUint16(32,1,!0),i.setUint16(34,8,!0),a(36,"data"),i.setUint32(40,t,!0),new Uint8Array(n,44).fill(128);const r=new Uint8Array(n);let o="";for(let l=0;l<r.length;l++)o+=String.fromCharCode(r[l]);return rr=`data:audio/wav;base64,${btoa(o)}`,rr}function v_(){return typeof navigator>"u"?null:navigator.audioSession??null}function y_(){if(typeof window>"u")return null;const s=window;return s.AudioContext??s.webkitAudioContext??null}function gs(s,e,t){return Math.max(e,Math.min(t,s))}function or(s){return 440*Math.pow(2,(s-69)/12)}const M_={shoot_plasma:.052,shoot_laser:.095,shoot_missile:.09,hit_enemy:.036,graze:.045,pickup_gem:.04,kill_small:.045},S_=[45,45,45,45,41,41,41,41,48,48,48,48,43,43,43,43],__=[69,72,76,81,76,72,76,79,69,72,76,81,79,76,72,76,65,69,72,77,72,69,72,76,65,69,72,77,76,72,69,72,67,72,76,79,76,72,76,81,67,72,76,79,81,79,76,72,67,71,74,79,74,71,74,76,67,71,74,79,76,74,71,69],b_=[40,40,40,43,36,36,36,38,38,38,38,40,35,35,38,42],x_=[64,67,71,76,71,67,74,71,64,67,71,79,76,71,67,71,60,64,67,72,67,64,71,67,60,64,67,76,72,67,64,67,62,66,69,74,69,66,72,69,62,66,69,78,74,69,66,69,63,66,71,75,71,66,71,75,63,66,71,78,75,71,66,63],w_=[76,null,null,79,null,76,null,74,76,null,null,83,null,81,79,null,72,null,null,76,null,72,null,71,72,null,74,null,76,null,74,null,74,null,null,78,null,74,null,72,74,null,null,81,null,79,78,null,75,null,78,null,83,null,81,null,79,null,78,null,75,null,null,null];class T_{ac=null;masterGain=null;sfxGain=null;sfxFilter=null;bgmGain=null;bgmFilter=null;noiseBuffer=null;muted=!1;bgmVolume=.5;sfxVolume=.75;audioSessionBound=!1;silentAudio=null;keepAliveWanted=!0;pageHidden=!1;pendingUiEvents=[];stateChangeListeners=[];bgmRunning=!1;bgmMode="cruise";nextStepTime=0;stepIndex=0;currentBgmTargetGain=0;currentBulletTime=!1;lastPlayedAt={};gemStreak=0;lastGemAt=0;grazeStreak=0;lastGrazeAt=0;constructor(e=!1){this.muted=e}configureAudioSession(){const e=v_();if(e)try{e.type!=="playback"&&(e.type="playback"),!this.audioSessionBound&&typeof e.addEventListener=="function"&&(this.audioSessionBound=!0,e.addEventListener("statechange",()=>{e.state==="active"&&!this.pageHidden&&this.unlock()}))}catch{}}ensureSilentKeepAlive(){if(typeof document>"u"||typeof Audio>"u")return null;if(!this.silentAudio)try{const e=new Audio;e.src=g_(),e.loop=!0,e.preload="auto",e.volume=1,e.setAttribute("playsinline",""),e.setAttribute("webkit-playsinline",""),this.silentAudio=e}catch{return null}return this.silentAudio}syncSilentKeepAlive(e=!1){if(!(this.keepAliveWanted&&!this.muted&&!this.pageHidden)){if(this.silentAudio&&!this.silentAudio.paused)try{this.silentAudio.pause()}catch{}return}const n=e?this.ensureSilentKeepAlive():this.silentAudio;if(!(!n||!n.paused))try{const i=n.play();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}}notifyStateChange(){for(let e=0;e<this.stateChangeListeners.length;e++)this.stateChangeListeners[e]()}flushPendingUiEvents(){if(!this.ac||this.ac.state!=="running"||this.pendingUiEvents.length===0)return;const e=this.pendingUiEvents.splice(0,this.pendingUiEvents.length);if(!this.muted)for(let t=0;t<e.length;t++)this.playEvent(e[t])}onStateChange(e){this.stateChangeListeners.push(e)}onVisibilityChange(e){this.pageHidden=e,e?this.syncSilentKeepAlive(!1):(this.unlock(),this.syncSilentKeepAlive(!1))}isRunning(){return!!(this.ac&&this.ac.state==="running")}unlock(){this.configureAudioSession(),this.syncSilentKeepAlive(!0);const e=y_();if(e){if(!this.ac)try{const t=new e,n=t.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=18,n.ratio.value=6,n.attack.value=.004,n.release.value=.16;const i=t.createGain();i.gain.value=this.muted?0:.92;const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=18e3,a.Q.value=.8;const r=t.createGain();r.gain.value=this.sfxVolume;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=14e3,o.Q.value=.9;const l=t.createGain();l.gain.value=0,r.connect(a),a.connect(i),l.connect(o),o.connect(i),i.connect(n),n.connect(t.destination),this.ac=t,this.masterGain=i,this.sfxGain=r,this.sfxFilter=a,this.bgmGain=l,this.bgmFilter=o,this.noiseBuffer=this.buildNoiseBuffer(t),t.onstatechange=()=>{t.state==="running"&&this.flushPendingUiEvents(),this.notifyStateChange()}}catch{return}this.ac.state!=="running"&&this.ac.state!=="closed"?this.ac.resume().then(()=>{this.ac&&this.ac.state==="running"&&(this.flushPendingUiEvents(),this.notifyStateChange())}).catch(()=>{}):this.ac.state==="running"&&this.flushPendingUiEvents()}}setMuted(e){if(this.muted=e,this.syncSilentKeepAlive(!1),!this.ac||!this.masterGain)return;const t=this.ac.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(e?0:.92,t,.03)}isMuted(){return this.muted}getState(){return this.ac?this.ac.state:"uninitialized"}setVolumes(e,t){this.bgmVolume=gs(e,0,1),this.sfxVolume=gs(t,0,1),this.ac&&this.sfxGain&&this.sfxGain.gain.setTargetAtTime(this.sfxVolume,this.ac.currentTime,.03)}stopBgm(){if(this.bgmRunning=!1,this.currentBgmTargetGain=0,this.ac&&this.bgmGain){const e=this.ac.currentTime;this.bgmGain.gain.cancelScheduledValues(e),this.bgmGain.gain.setTargetAtTime(0,e,.14)}}update(e){e.settings.muted!==this.muted&&this.setMuted(e.settings.muted),(Math.abs(e.settings.bgmVolume-this.bgmVolume)>.01||Math.abs(e.settings.sfxVolume-this.sfxVolume)>.01)&&this.setVolumes(e.settings.bgmVolume,e.settings.sfxVolume);const t=e.phase!=="paused";t!==this.keepAliveWanted&&(this.keepAliveWanted=t,this.syncSilentKeepAlive(!1));const n=e.audioQueue.length>0?e.audioQueue.splice(0,e.audioQueue.length):[];if(!this.ac||this.ac.state!=="running"){if(n.length>0){for(let a=0;a<n.length;a++)m_.has(n[a].type)&&this.pendingUiEvents.push(n[a]);this.pendingUiEvents.length>Nd&&this.pendingUiEvents.splice(0,this.pendingUiEvents.length-Nd)}return}if(this.flushPendingUiEvents(),!this.muted)for(const a of n)this.playEvent(a);const i=e.phase==="playing"&&e.skills.bulletTime.active;if(i!==this.currentBulletTime){this.currentBulletTime=i;const a=this.ac.currentTime;this.sfxFilter&&(this.sfxFilter.frequency.cancelScheduledValues(a),this.sfxFilter.frequency.setTargetAtTime(i?760:18e3,a,i?.06:.14)),this.bgmFilter&&(this.bgmFilter.frequency.cancelScheduledValues(a),this.bgmFilter.frequency.setTargetAtTime(i?540:14e3,a,i?.06:.16))}this.updateBgm(e)}updateBgm(e){if(!this.ac||!this.bgmGain||!this.bgmFilter)return;if(!(e.phase==="playing"||e.phase==="paused"||e.phase==="upgrade")){this.bgmRunning&&this.stopBgm();return}const n=e.enemies.some(f=>f.isMidBoss||f.isBoss),i=e.boss.active||n?"boss":"cruise";this.bgmMode=i;const a=this.ac.currentTime,r=e.phase==="paused"||e.phase==="upgrade",o=gs(e.enemies.length*.055+e.enemyBullets.length*.012+Math.min(.28,e.stats.combo*.008)+(i==="boss"?.35:0),0,1),l=i==="boss"?.5+o*.14:.38+o*.16,c=this.muted?0:this.bgmVolume*(r?.2:l);if(Math.abs(c-this.currentBgmTargetGain)>.005&&(this.currentBgmTargetGain=c,this.bgmGain.gain.setTargetAtTime(c,a,.12)),!this.currentBulletTime){const f=r?1300:i==="boss"?13500+o*3500:8200+o*5800;this.bgmFilter.frequency.setTargetAtTime(f,a,.15)}this.bgmRunning||(this.bgmRunning=!0,this.nextStepTime=a+.06,this.stepIndex=0),this.nextStepTime<a-.35&&(this.nextStepTime=a+.04);const d=60/(this.bgmMode==="boss"?136:122)/4,u=.13;for(;this.nextStepTime<a+u;)!this.muted&&this.currentBgmTargetGain>.002&&this.scheduleBgmStep(this.stepIndex,this.nextStepTime,d),this.nextStepTime+=d,this.stepIndex=(this.stepIndex+1)%64}scheduleBgmStep(e,t,n){const i=this.bgmMode==="boss",a=e%16,r=Math.floor(e/4)%16;if(i||e%2===0){const u=i?b_[r]:S_[r],f=e%4===2?12:0,p=or(u+f);this.scheduleBassNote(t,p,n*(i?.92:1.7),i?.28:.24)}const o=i?x_[e]:__[e],l=e%2===0?-.22:.22;if(this.scheduleArpNote(t,or(o),n*1.15,i?.11:.105,l),i){const u=w_[e];u!==null&&this.scheduleLeadNote(t,or(u),n*2.4,.125)}(i?a===0||a===4||a===8||a===10||a===12:a===0||a===8||e>=32&&a===10)&&this.scheduleKick(t,i?.34:.25),(a===4||a===12)&&this.scheduleSnare(t,i?.16:.1),(i?e%2===1||a===14:e%4===2)&&this.scheduleHat(t,i?.055:.036)}scheduleBassNote(e,t,n,i){if(!this.ac||!this.bgmGain)return;const a=this.ac.createOscillator(),r=this.ac.createBiquadFilter(),o=this.ac.createGain();a.type="sawtooth",a.frequency.setValueAtTime(t,e),r.type="lowpass",r.frequency.setValueAtTime(t*4.5,e),r.frequency.exponentialRampToValueAtTime(Math.max(180,t*1.6),e+n),r.Q.value=1.6,o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+.012),o.gain.exponentialRampToValueAtTime(8e-4,e+n),a.connect(r),r.connect(o),o.connect(this.bgmGain),a.start(e),a.stop(e+n+.02)}scheduleArpNote(e,t,n,i,a){if(!this.ac||!this.bgmGain)return;const r=this.ac.createOscillator(),o=this.ac.createGain();r.type="triangle",r.frequency.setValueAtTime(t,e),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+.008),o.gain.exponentialRampToValueAtTime(6e-4,e+n),r.connect(o),this.connectWithPan(o,this.bgmGain,a),r.start(e),r.stop(e+n+.02)}scheduleLeadNote(e,t,n,i){if(!this.ac||!this.bgmGain)return;const a=this.ac.createOscillator(),r=this.ac.createBiquadFilter(),o=this.ac.createGain();a.type="square",a.frequency.setValueAtTime(t,e),r.type="lowpass",r.frequency.setValueAtTime(2400,e),r.Q.value=1.2,o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+.016),o.gain.exponentialRampToValueAtTime(8e-4,e+n),a.connect(r),r.connect(o),o.connect(this.bgmGain),a.start(e),a.stop(e+n+.02)}scheduleKick(e,t){if(!this.ac||!this.bgmGain)return;const n=this.ac.createOscillator(),i=this.ac.createGain();n.type="sine",n.frequency.setValueAtTime(132,e),n.frequency.exponentialRampToValueAtTime(42,e+.11),i.gain.setValueAtTime(t,e),i.gain.exponentialRampToValueAtTime(8e-4,e+.15),n.connect(i),i.connect(this.bgmGain),n.start(e),n.stop(e+.16)}scheduleSnare(e,t){if(!this.ac||!this.bgmGain||!this.noiseBuffer)return;const n=this.ac.createBufferSource();n.buffer=this.noiseBuffer;const i=this.ac.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(1950,e),i.Q.value=.9;const a=this.ac.createGain();a.gain.setValueAtTime(t,e),a.gain.exponentialRampToValueAtTime(8e-4,e+.11),n.connect(i),i.connect(a),a.connect(this.bgmGain),n.start(e),n.stop(e+.12)}scheduleHat(e,t){if(!this.ac||!this.bgmGain||!this.noiseBuffer)return;const n=this.ac.createBufferSource();n.buffer=this.noiseBuffer;const i=this.ac.createBiquadFilter();i.type="highpass",i.frequency.setValueAtTime(7200,e);const a=this.ac.createGain();a.gain.setValueAtTime(t,e),a.gain.exponentialRampToValueAtTime(6e-4,e+.045),n.connect(i),i.connect(a),a.connect(this.bgmGain),n.start(e),n.stop(e+.05)}playEvent(e){if(!this.ac||!this.sfxGain)return;const t=this.ac.currentTime,n=M_[e.type];if(n!==void 0){const r=this.lastPlayedAt[e.type]??-10;if(t-r<n)return}this.lastPlayedAt[e.type]=t;const i=gs(e.intensity??1,.2,1.5),a=gs(e.pan??0,-.85,.85);switch(e.type){case"shoot_plasma":this.sfxShootPlasma(t,i,a);break;case"shoot_laser":this.sfxShootLaser(t,i,a);break;case"shoot_missile":this.sfxShootMissile(t,i,a);break;case"hit_enemy":this.sfxHitEnemy(t,i,a);break;case"kill_small":this.sfxKillSmall(t,i,a);break;case"kill_elite":this.sfxKillElite(t,i,a);break;case"kill_boss":this.sfxKillBoss(t,i);break;case"turret_break":this.sfxTurretBreak(t,i,a);break;case"player_hit":this.sfxPlayerHit(t,i);break;case"shield_break":this.sfxShieldBreak(t);break;case"shield_recharge":this.sfxShieldRecharge(t);break;case"graze":this.sfxGraze(t,a);break;case"pickup_gem":this.sfxPickupGem(t,a);break;case"pickup_power":this.sfxPickupPower(t);break;case"pickup_heal":this.sfxPickupHeal(t);break;case"skill_emp":this.sfxSkillEmp(t);break;case"skill_storm":this.sfxSkillStorm(t);break;case"skill_beam_charge":this.sfxSkillBeamCharge(t);break;case"skill_beam_fire":this.sfxSkillBeamFire(t);break;case"bullet_time":this.sfxBulletTime(t);break;case"warning_siren":this.sfxWarningSiren(t);break;case"upgrade_open":this.sfxUpgradeOpen(t);break;case"upgrade_pick":this.sfxUpgradePick(t);break;case"victory_fanfare":this.sfxVictoryFanfare(t);break;case"gameover_jingle":this.sfxGameOverJingle(t);break;case"ui_click":this.sfxUiClick(t);break}}jitter(e=.06){return 1+(Math.random()*2-1)*e}sfxShootPlasma(e,t,n){const i=this.jitter(.07);this.playTone(e,"triangle",940*i,250*i,.065,.14*t,n),this.playTone(e,"square",1420*i,520*i,.04,.055*t,n)}sfxShootLaser(e,t,n){if(!this.ac||!this.sfxGain)return;const i=this.jitter(.035),a=this.ac.createOscillator(),r=this.ac.createOscillator(),o=this.ac.createGain(),l=this.ac.createBiquadFilter(),c=this.ac.createGain();a.type="sawtooth",a.frequency.setValueAtTime(340*i,e),a.frequency.linearRampToValueAtTime(420*i,e+.11),r.type="sine",r.frequency.setValueAtTime(42,e),o.gain.setValueAtTime(28,e),r.connect(o),o.connect(a.frequency),l.type="bandpass",l.frequency.setValueAtTime(1150*i,e),l.Q.value=2.4,c.gain.setValueAtTime(.001,e),c.gain.linearRampToValueAtTime(.14*t,e+.015),c.gain.exponentialRampToValueAtTime(.001,e+.125),a.connect(l),l.connect(c),this.connectWithPan(c,this.sfxGain,n),a.start(e),r.start(e),a.stop(e+.13),r.stop(e+.13)}sfxShootMissile(e,t,n){const i=this.jitter(.06);this.playNoise(e,.14,.12*t,"bandpass",1500*i,1.1,n),this.playTone(e,"sawtooth",220*i,560*i,.12,.09*t,n)}sfxHitEnemy(e,t,n){const i=this.jitter(.1);this.playTone(e,"triangle",1750*i,780*i,.032,.09*t,n),this.playTone(e,"sine",2680*i,1420*i,.022,.045*t,n),this.playNoise(e,.034,.085*t,"bandpass",3600*i,1.4,n)}sfxKillSmall(e,t,n){const i=this.jitter(.08);this.playTone(e,"sine",195*i,42,.19,.27*t,n),this.playNoise(e,.17,.19*t,"bandpass",920*i,.7,n),this.playNoise(e+.015,.11,.09*t,"highpass",2800*i,.9,n)}sfxKillElite(e,t,n){const i=this.jitter(.05);this.playTone(e,"sine",165*i,32,.44,.38*t,n),this.playTone(e+.03,"sawtooth",260*i,52,.3,.17*t,n),this.playNoise(e,.4,.28*t,"lowpass",1850,.9,n),this.playNoise(e+.06,.24,.18*t,"bandpass",2400*i,1.4,n),this.playNoise(e,.14,.11*t,"highpass",4200*i,1.1,n)}sfxKillBoss(e,t){const n=[0,.14,.3,.52];for(let i=0;i<n.length;i++){const a=e+n[i],r=i===n.length-1?1.25:.85;this.playTone(a,"sine",140-i*12,28,.55*r,.38*t,i%2===0?-.25:.25),this.playNoise(a,.52*r,.28*t,"lowpass",1650-i*180,.8,0)}this.playTone(e+.52,"sawtooth",220,40,.85,.18*t,0)}sfxTurretBreak(e,t,n){const i=this.jitter(.06);this.playTone(e,"sine",170*i,38,.34,.32*t,n),this.playTone(e,"square",640*i,130,.16,.12*t,n),this.playNoise(e,.28,.24*t,"bandpass",1350*i,.8,n)}sfxPlayerHit(e,t){this.playTone(e,"sawtooth",280,58,.26,.28*t,0),this.playTone(e,"sine",135,36,.3,.32*t,0),this.playNoise(e,.2,.2*t,"lowpass",1200,1,0)}sfxShieldBreak(e){[1680,2120,1290,2540,940].forEach((n,i)=>{this.playTone(e+i*.022,"triangle",n,n*.42,.13,.12,(i-2)*.22)}),this.playTone(e,"sine",420,72,.32,.24,0),this.playNoise(e,.18,.16,"highpass",2600,1.2,0)}sfxShieldRecharge(e){this.playTone(e,"sine",523.25,659.25,.18,.16,-.15),this.playTone(e+.07,"triangle",783.99,1046.5,.24,.15,.15)}sfxGraze(e,t){e-this.lastGrazeAt<.7?this.grazeStreak=Math.min(8,this.grazeStreak+1):this.grazeStreak=0,this.lastGrazeAt=e;const n=1+this.grazeStreak*.045,i=this.jitter(.03);this.playTone(e,"sine",1860*n*i,2580*n*i,.055,.12,t),this.playTone(e,"triangle",2790*n*i,3420*n*i,.04,.06,t)}sfxPickupGem(e,t){e-this.lastGemAt<.55?this.gemStreak=Math.min(9,this.gemStreak+1):this.gemStreak=0,this.lastGemAt=e;const i=or(72+[0,2,4,7,9,12,14,16,19,21][this.gemStreak]);this.playTone(e,"sine",i,i*1.18,.085,.125,t),this.playTone(e+.015,"triangle",i*2,i*2.04,.06,.045,t),this.playNoise(e,.03,.028,"highpass",6200,1.2,t)}sfxPickupPower(e){[523.25,659.25,783.99,1046.5].forEach((n,i)=>{this.playTone(e+i*.045,"triangle",n,n*1.02,.16,.15,(i-1.5)*.16)}),this.playNoise(e,.18,.055,"bandpass",4800,1.6,0)}sfxPickupHeal(e){[440,554.37,659.25,880].forEach((n,i)=>{this.playTone(e+i*.06,"sine",n,n,.22,.16,0)})}sfxSkillEmp(e){this.playTone(e,"sine",300,34,.65,.44,0),this.playTone(e,"sawtooth",180,42,.48,.19,0),this.playNoise(e,.48,.24,"bandpass",880,1.3,0),this.playNoise(e+.03,.26,.13,"highpass",3800,1,0),this.playTone(e+.08,"triangle",1180,320,.34,.14,-.2),this.playTone(e+.1,"triangle",1240,340,.34,.14,.2)}sfxSkillStorm(e){[480,640,860,1280].forEach((n,i)=>{this.playTone(e+i*.048,"square",n,n*1.12,.11,.11,i%2===0?-.35:.35)}),this.playTone(e+.18,"triangle",960,1440,.22,.14,0)}sfxSkillBeamCharge(e){this.playTone(e,"sawtooth",110,880,.68,.19,-.15),this.playTone(e,"sawtooth",112.5,892,.68,.19,.15),this.playTone(e,"sine",75,440,.68,.26,0),this.playNoise(e+.12,.56,.14,"bandpass",2100,2.2,0)}sfxSkillBeamFire(e){this.playTone(e,"sine",160,44,1.45,.42,0),this.playTone(e,"sawtooth",110,82,1.35,.22,-.22),this.playTone(e,"sawtooth",111.5,83.5,1.35,.22,.22),this.playNoise(e,1.4,.28,"lowpass",2400,.7,0),this.playTone(e,"triangle",960,320,.45,.16,0)}sfxBulletTime(e){this.playTone(e,"sine",420,62,.45,.28,0),this.playTone(e,"triangle",680,120,.38,.14,0)}sfxWarningSiren(e){for(let t=0;t<2;t++){const n=e+t*.42;this.playTone(n,"sawtooth",620,860,.19,.16,-.2),this.playTone(n+.2,"sawtooth",860,560,.19,.15,.2)}}sfxUpgradeOpen(e){this.playTone(e,"sine",392,523.25,.22,.14,-.2),this.playTone(e+.05,"triangle",587.33,783.99,.26,.14,.2)}sfxUpgradePick(e){[523.25,659.25,783.99,1046.5,1318.5].forEach((n,i)=>{this.playTone(e+i*.035,"triangle",n,n*1.01,.24,.14,(i-2)*.15)})}sfxVictoryFanfare(e){const t=[{time:0,freq:523.25,dur:.16},{time:.14,freq:659.25,dur:.16},{time:.28,freq:783.99,dur:.18},{time:.46,freq:1046.5,dur:.56}];for(const n of t)this.playTone(e+n.time,"triangle",n.freq,n.freq,n.dur,.19,-.15),this.playTone(e+n.time,"sawtooth",n.freq*.5,n.freq*.5,n.dur,.1,.15);this.playTone(e+.46,"sine",1318.5,1318.5,.62,.14,.25),this.playTone(e+.46,"sine",1567.98,1567.98,.68,.12,-.25)}sfxGameOverJingle(e){[440,392,349.23,329.63].forEach((n,i)=>{this.playTone(e+i*.17,"triangle",n,n*.96,.28,.16,0),this.playTone(e+i*.17,"sine",n*.5,n*.48,.3,.12,0)})}sfxUiClick(e){this.playTone(e,"triangle",680,960,.042,.11,0)}playTone(e,t,n,i,a,r,o){if(!this.ac||!this.sfxGain)return;const l=this.ac.createOscillator(),c=this.ac.createGain();l.type=t,l.frequency.setValueAtTime(Math.max(20,n),e),Math.abs(i-n)>.5&&l.frequency.exponentialRampToValueAtTime(Math.max(20,i),e+a),c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(r,e+Math.min(.012,a*.25)),c.gain.exponentialRampToValueAtTime(7e-4,e+a),l.connect(c),this.connectWithPan(c,this.sfxGain,o),l.start(e),l.stop(e+a+.02)}playNoise(e,t,n,i,a,r,o){if(!this.ac||!this.sfxGain||!this.noiseBuffer)return;const l=this.ac.createBufferSource();l.buffer=this.noiseBuffer;const c=this.ac.createBiquadFilter();c.type=i,c.frequency.setValueAtTime(a,e),c.Q.value=r;const h=this.ac.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(n,e+Math.min(.01,t*.2)),h.gain.exponentialRampToValueAtTime(7e-4,e+t),l.connect(c),c.connect(h),this.connectWithPan(h,this.sfxGain,o),l.start(e),l.stop(e+t+.02)}connectWithPan(e,t,n){if(!this.ac||Math.abs(n)<.02||typeof this.ac.createStereoPanner!="function"){e.connect(t);return}const i=this.ac.createStereoPanner();i.pan.value=gs(n,-.85,.85),e.connect(i),i.connect(t)}buildNoiseBuffer(e){const t=Math.floor(e.sampleRate*1.5),n=e.createBuffer(1,t,e.sampleRate),i=n.getChannelData(0);for(let a=0;a<t;a++)i[a]=Math.random()*2-1;return n}}const Hi={mute:{x:430,y:10,w:38,h:32},pause:{x:492,y:10,w:38,h:32},skills:{emp:{x:16,y:874,w:62,h:64},storm:{x:88,y:874,w:62,h:64},beam:{x:160,y:874,w:62,h:64}}},ge={slateGlass:"rgba(5, 14, 27, 0.72)",slateGlassStrong:"rgba(6, 12, 24, 0.82)",slateDial:"rgba(6, 11, 20, 0.42)",slateDialReady:"rgba(10, 20, 34, 0.6)",titanium:"#eef5fb",steelText:"#afc8de",mutedText:"#899fb8",hairline:"rgba(130, 184, 224, 0.24)",hairlineCyan:"rgba(86, 220, 248, 0.36)",cyan:"#56dcf8",emerald:"#42e6ad",amber:"#f4b942",amberBright:"#ffe08a",crimson:"#ff526c",violet:"#b48cff"},E_=[{type:"emp",name:"EMP",keyHint:"Q/左键",cost:ci,color:ge.cyan},{type:"storm",name:"浮游炮",keyHint:"E/右键",cost:ci*2,color:ge.violet},{type:"beam",name:"歼星炮",keyHint:"空格",cost:ci*3,color:ge.amber}],A_={plasma:{name:"等离子双束",shortTag:"PLASMA",color:ge.cyan,line:"rgba(86, 220, 248, 0.42)"},laser:{name:"极光激光",shortTag:"AURORA",color:ge.violet,line:"rgba(180, 140, 255, 0.44)"},missile:{name:"蜂群导弹",shortTag:"SWARM",color:ge.amber,line:"rgba(244, 185, 66, 0.46)"}},Ma=52,Hr=Ma*.5,nf=21.5,Xo=22,Fd=132,Yl=166,Yo=(H-Yl)*.5,wc=H-40,lr=(H-wc)*.5+10,Bd=wc-20;function Ht(s,e,t){return Math.max(e,Math.min(t,s))}function C_(s){return Math.max(0,Math.floor(s)).toLocaleString("en-US")}function Tn(s,e,t,n,i,a=7){const r=Math.min(a,n*.45,i*.45);s.beginPath(),s.moveTo(e+r,t),s.lineTo(e+n,t),s.lineTo(e+n,t+i-r),s.lineTo(e+n-r,t+i),s.lineTo(e,t+i),s.lineTo(e,t+r),s.closePath()}function qo(s,e,t,n,i,a,r,o){s.strokeStyle=o,s.lineWidth=1,s.beginPath(),s.moveTo(e,t+a+r*.5),s.lineTo(e,t+a),s.lineTo(e+a,t),s.lineTo(e+a+r*.65,t),s.moveTo(e+n-r,t),s.lineTo(e+n,t),s.lineTo(e+n,t+r),s.moveTo(e,t+i-r),s.lineTo(e,t+i),s.lineTo(e+r,t+i),s.moveTo(e+n,t+i-a-r*.5),s.lineTo(e+n,t+i-a),s.lineTo(e+n-a,t+i),s.lineTo(e+n-a-r*.65,t+i),s.stroke()}function $o(s,e,t,n,i,a,r=0){const l=(r%8+8)%8,c=e+n;s.strokeStyle=a,s.lineWidth=1.5,s.beginPath();for(let h=e+l;h<c+i+8;h+=8){const d=Math.max(e,h-i),u=Math.min(c,h);d<u&&(s.moveTo(d,h+t-d),s.lineTo(u,h+t-u))}s.stroke()}function Od(s){if(typeof document>"u")return null;const e=2,t=document.createElement("canvas");t.width=Ma*e,t.height=Ma*e;const n=t.getContext("2d");if(!n)return null;n.scale(e,e);const i=Hr,a=Hr,r=nf;n.beginPath(),n.arc(i,a,r,0,Math.PI*2),n.fillStyle=s?ge.slateDialReady:ge.slateDial,n.fill(),n.strokeStyle="rgba(130, 184, 224, 0.22)",n.lineWidth=1,n.stroke(),n.strokeStyle=s?"rgba(238, 245, 251, 0.46)":"rgba(130, 184, 224, 0.24)",n.lineWidth=.9,n.beginPath();for(let o=0;o<12;o++){const l=o*Math.PI/6-Math.PI*.5,c=Math.cos(l),h=Math.sin(l),d=o%3===0?r-3.6:r-2.2;n.moveTo(i+c*d,a+h*d),n.lineTo(i+c*(r-.4),a+h*(r-.4))}return n.stroke(),t}class R_{displayScore=0;scorePulse=0;lastScore=0;lastCombo=0;comboPulse=0;lastHp=-1;lastDamagedSeg=-1;hpDamageFlash=0;lastShield=-1;shieldRecoveryFlash=0;bossBarLerp=0;bossHpSmooth=1;challengeSurpassedPulse=0;challengeWasSurpassed=!1;cachedCtx=null;topScrimGrad=null;botScrimGrad=null;shieldGrad=null;stageGrad=null;finalBossGrad=null;midBossGrad=null;dialIdleSprite=null;dialReadySprite=null;dialsInitialized=!1;cachedScoreInt=-1;cachedScoreText="0";cachedComboVal=-1;cachedComboMultW=0;cachedComboTagW=0;cachedChallengeText="";cachedChallengeTextW=0;reset(){this.displayScore=0,this.scorePulse=0,this.lastScore=0,this.lastCombo=0,this.comboPulse=0,this.lastHp=-1,this.lastDamagedSeg=-1,this.hpDamageFlash=0,this.lastShield=-1,this.shieldRecoveryFlash=0,this.bossBarLerp=0,this.bossHpSmooth=1,this.challengeSurpassedPulse=0,this.challengeWasSurpassed=!1,this.cachedScoreInt=-1,this.cachedScoreText="0"}ensureCaches(e){if(this.cachedCtx!==e){this.cachedCtx=e;const t=e.createLinearGradient(0,-30,0,88);t.addColorStop(0,"rgba(4, 8, 16, 0)"),t.addColorStop(.26,"rgba(4, 8, 16, 0.65)"),t.addColorStop(.7,"rgba(4, 8, 16, 0.32)"),t.addColorStop(1,"rgba(4, 8, 16, 0)"),this.topScrimGrad=t;const n=e.createLinearGradient(0,be-68,0,be+24);n.addColorStop(0,"rgba(4, 8, 16, 0)"),n.addColorStop(.5,"rgba(4, 8, 16, 0.08)"),n.addColorStop(.74,"rgba(4, 8, 16, 0.26)"),n.addColorStop(1,"rgba(4, 8, 16, 0)"),this.botScrimGrad=n;const i=e.createLinearGradient(Xo,0,Xo+Fd,0);i.addColorStop(0,"#2abce8"),i.addColorStop(.7,"#64e6ff"),i.addColorStop(1,"#d8f9ff"),this.shieldGrad=i;const a=e.createLinearGradient(Yo,0,Yo+Yl,0);a.addColorStop(0,"#36c7e8"),a.addColorStop(.7,"#7ee8ff"),a.addColorStop(1,ge.amber),this.stageGrad=a;const r=e.createLinearGradient(lr,0,lr+Bd,0);r.addColorStop(0,"#e63956"),r.addColorStop(.6,"#ff5c77"),r.addColorStop(1,"#f4b942"),this.finalBossGrad=r;const o=e.createLinearGradient(lr,0,lr+Bd,0);o.addColorStop(0,"#d9822b"),o.addColorStop(.65,"#f4b942"),o.addColorStop(1,"#ffe494"),this.midBossGrad=o}this.dialsInitialized||(this.dialsInitialized=!0,this.dialIdleSprite=Od(!1),this.dialReadySprite=Od(!0))}render(e,t){if(t.phase==="title")return;const n=Ht(t.unscaledDt||1/60,.001,.05);this.updateAnimations(t,n),this.ensureCaches(e),e.save(),this.topScrimGrad&&(e.fillStyle=this.topScrimGrad,e.fillRect(0,-30,H,118)),this.botScrimGrad&&(e.fillStyle=this.botScrimGrad,e.fillRect(0,be-68,H,92)),this.drawArmorAndShield(e,t),this.drawScoreAndControls(e,t),this.drawTopCenterProgressOrBoss(e,t),this.drawChallengeStrip(e,t),this.drawSkillDeck(e,t),this.drawWeaponAndWingmen(e,t),this.drawBulletTimeRails(e,t),e.restore()}updateAnimations(e,t){e.stats.score<this.lastScore&&this.reset(),e.stats.score>this.lastScore&&(this.scorePulse=Math.min(1,this.scorePulse+.42)),this.lastScore=e.stats.score;const n=e.stats.score-this.displayScore;Math.abs(n)<4?this.displayScore=e.stats.score:this.displayScore+=n*Math.min(1,t*15),this.scorePulse=Math.max(0,this.scorePulse-t*5.2);const i=Math.max(0,Math.floor(this.displayScore));i!==this.cachedScoreInt&&(this.cachedScoreInt=i,this.cachedScoreText=i.toLocaleString("en-US")),e.stats.combo>this.lastCombo&&(this.comboPulse=1),this.lastCombo=e.stats.combo,this.comboPulse=Math.max(0,this.comboPulse-t*5.6);const a=e.player.hp;this.lastHp>=0&&a<this.lastHp&&(this.lastDamagedSeg=Math.max(0,a),this.hpDamageFlash=1),this.lastHp=a,this.hpDamageFlash=Math.max(0,this.hpDamageFlash-t*2.4);const r=e.player.shield;this.lastShield>=0&&r>this.lastShield&&(this.shieldRecoveryFlash=1),this.lastShield=r,this.shieldRecoveryFlash=Math.max(0,this.shieldRecoveryFlash-t*1.8);const o=this.resolveBossBarData(e),l=o?1:0;if(this.bossBarLerp+=(l-this.bossBarLerp)*Math.min(1,t*7.5),o?this.bossHpSmooth+=(o.ratio-this.bossHpSmooth)*Math.min(1,t*8):this.bossHpSmooth=1,e.challenge){const c=e.stats.score>e.challenge.score;c&&!this.challengeWasSurpassed&&(this.challengeSurpassedPulse=1.4),this.challengeWasSurpassed=c}else this.challengeWasSurpassed=!1;this.challengeSurpassedPulse=Math.max(0,this.challengeSurpassedPulse-t*1.15)}drawArmorAndShield(e,t){const n=t.player,i=12,a=10,r=154,o=56,l=7,c=n.hp<=1,h=n.hitFlashTimer>0||this.hpDamageFlash>.35,d=c?.56+.44*Math.sin(t.time*11):1;Tn(e,i,a,r,o,l),e.fillStyle=ge.slateGlass,e.fill(),e.strokeStyle=h?"rgba(255, 82, 108, 0.85)":this.shieldRecoveryFlash>.1?ge.cyan:ge.hairline,e.lineWidth=1,e.stroke();const u=h||c?ge.crimson:this.shieldRecoveryFlash>.1?ge.cyan:"rgba(86, 220, 248, 0.62)";c&&!h&&(e.globalAlpha=d),qo(e,i,a,r,o,l,6,u),e.globalAlpha=1;const f=10,p=Xo,v=Fd;e.font=`700 ${mt?13:11}px "JetBrains Mono", ui-monospace, monospace`,e.textAlign="left",e.textBaseline="top",c?(e.globalAlpha=d,e.fillStyle=ge.crimson):e.fillStyle=ge.steelText,e.fillText("ARM",p,a+5),e.globalAlpha=1,e.textAlign="right",e.fillStyle=c?"#ff7c90":ge.titanium;const m=`${String(Math.max(0,n.hp)).padStart(2,"0")}/${String(n.maxHp).padStart(2,"0")}`;e.fillText(m,i+r-f,a+5);const g=Math.max(1,n.maxHp),M=a+20,b=3,_=(v-b*(g-1))/g,w=5;e.fillStyle="rgba(200, 228, 255, 0.08)",e.beginPath();for(let L=0;L<g;L++)e.rect(p+L*(_+b),M,_,w);e.fill(),e.strokeStyle="rgba(130, 184, 224, 0.22)",e.lineWidth=.75,e.stroke();const E=Ht(n.hp,0,g);if(E>0){e.fillStyle=c?ge.crimson:ge.emerald,e.beginPath();for(let L=0;L<E;L++)e.rect(p+L*(_+b),M,_,w);e.fill(),e.fillStyle="rgba(255, 255, 255, 0.42)",e.beginPath();for(let L=0;L<E;L++)e.rect(p+L*(_+b),M,_,1);e.fill()}if(this.hpDamageFlash>.02&&this.lastDamagedSeg>=E&&this.lastDamagedSeg<g){const L=p+this.lastDamagedSeg*(_+b);e.globalAlpha=this.hpDamageFlash*.78,e.fillStyle="#ff7686",e.fillRect(L,M,_,w),e.globalAlpha=1}const y=a+29,S=n.shield>0,P=S?1:Ht(n.shieldRechargeTimer/Math.max(.01,n.shieldRechargeDelay),0,1);e.textAlign="left",e.fillStyle=S?ge.cyan:ge.mutedText,e.fillText("SHD",p,y),e.textAlign="right",S?(e.fillStyle=this.shieldRecoveryFlash>.15?"#ffffff":"#9eeeff",e.fillText("ONLINE",i+r-f,y)):(e.fillStyle="rgba(128, 212, 238, 0.85)",e.fillText(`${String(Math.floor(P*100)).padStart(2,"0")}%`,i+r-f,y));const C=a+44,D=3.5;if(e.fillStyle="rgba(86, 220, 248, 0.11)",e.fillRect(p,C,v,D),S)if(e.fillStyle=this.shieldGrad||ge.cyan,e.fillRect(p,C,v,D),this.shieldRecoveryFlash>.02){const L=p+(1-this.shieldRecoveryFlash)*(v-18);e.globalAlpha=this.shieldRecoveryFlash*.9,e.fillStyle="#ffffff",e.fillRect(L,C-.5,18,D+1),e.globalAlpha=1}else{const L=t.time*.42%1*(v-14);e.fillStyle="rgba(255, 255, 255, 0.48)",e.fillRect(p+L,C,14,1.2)}else if(P>.01){const L=v*P;e.globalAlpha=.45+.25*Math.sin(t.time*6.5),e.fillStyle=ge.cyan,e.fillRect(p,C,L,D),e.globalAlpha=1,e.fillStyle=ge.titanium,e.fillRect(p+Math.max(0,L-1.5),C-1,1.5,D+2)}e.fillStyle="rgba(130, 184, 224, 0.28)",e.beginPath();for(let L=0;L<=10;L++){const F=Math.round(p+v*L/10);e.rect(F,C+D+1,1,L%5===0?2.5:1.5)}e.fill(),n.shieldBreakFlash>0&&(e.globalAlpha=n.shieldBreakFlash*.28,Tn(e,i,a,r,o,l),e.fillStyle=ge.cyan,e.fill(),e.globalAlpha=1)}drawScoreAndControls(e,t){this.drawMiniControlButton(e,Hi.mute,"mute",t.settings.muted),this.drawMiniControlButton(e,Hi.pause,"pause",t.phase==="paused");const n=H-14,i=Hi.mute.x-10;e.font=`700 ${mt?13:11}px "JetBrains Mono", ui-monospace, monospace`,e.textAlign="right",e.textBaseline="top",e.fillStyle=ge.steelText,e.fillText("SCORE",i,15),e.fillStyle="rgba(86, 220, 248, 0.35)",e.fillRect(i-38,29,38,1);const a=1+this.scorePulse*.055;if(e.save(),e.translate(i,34),a>1.001&&e.scale(a,a),e.font='800 18px "JetBrains Mono", ui-monospace, monospace',e.textAlign="right",e.textBaseline="top",e.fillStyle="rgba(4, 8, 16, 0.72)",e.fillText(this.cachedScoreText,1,1.5,64),e.fillStyle=this.scorePulse>.25?"#ffffff":ge.titanium,e.fillText(this.cachedScoreText,0,0,64),e.restore(),t.stats.combo>=2){const r=1+this.comboPulse*.14,o=this.bossBarLerp>.25?114:72,l=`×${t.stats.combo}`;this.cachedComboTagW===0&&(e.font='700 11px "JetBrains Mono", ui-monospace, monospace',this.cachedComboTagW=e.measureText("COMBO").width),t.stats.combo!==this.cachedComboVal&&(this.cachedComboVal=t.stats.combo,e.font='800 13px "JetBrains Mono", ui-monospace, monospace',this.cachedComboMultW=e.measureText(l).width);const c=7,h=5,d=this.cachedComboMultW+this.cachedComboTagW+h+c*2+3,u=22;e.save(),e.translate(n,o),r>1.001&&e.scale(r,r),Tn(e,-d,0,d,u,5),e.fillStyle="rgba(14, 13, 10, 0.66)",e.fill(),e.strokeStyle="rgba(244, 185, 66, 0.68)",e.lineWidth=1,e.stroke(),e.fillStyle=ge.amber,e.fillRect(-d+1,5,2,u-6),e.textAlign="right",e.textBaseline="middle",e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.fillStyle="rgba(244, 185, 66, 0.82)",e.fillText("COMBO",-c,u*.5+.5),e.font='800 13px "JetBrains Mono", ui-monospace, monospace',e.fillStyle=ge.amberBright,e.fillText(l,-c-this.cachedComboTagW-h,u*.5);const f=Ht(t.stats.comboTimer/3.5,0,1);f>0&&(e.fillStyle=ge.amber,e.fillRect(-d+4,u-2,(d-9)*f,1.5)),e.restore()}}drawMiniControlButton(e,t,n,i){Tn(e,t.x,t.y,t.w,t.h,4),e.fillStyle=i?"rgba(42, 12, 20, 0.64)":ge.slateGlass,e.fill(),e.strokeStyle=i?"rgba(255, 82, 108, 0.78)":ge.hairlineCyan,e.lineWidth=1,e.stroke();const a=t.x+t.w*.5,r=t.y+t.h*.5,o=i?"#ff8498":ge.titanium;e.strokeStyle=o,e.fillStyle=o,e.lineWidth=1.3,e.lineCap="square",e.lineJoin="miter",n==="pause"?(e.fillRect(a-4.4,r-5.5,2.8,11),e.fillRect(a+1.6,r-5.5,2.8,11)):(e.beginPath(),e.moveTo(a-7.5,r-2.6),e.lineTo(a-3.6,r-2.6),e.lineTo(a+.6,r-6.2),e.lineTo(a+.6,r+6.2),e.lineTo(a-3.6,r+2.6),e.lineTo(a-7.5,r+2.6),e.closePath(),e.fill(),e.beginPath(),i?(e.moveTo(a+3.4,r-4),e.lineTo(a+8.6,r+4),e.moveTo(a+8.6,r-4),e.lineTo(a+3.4,r+4)):(e.arc(a+1.8,r,4,-Math.PI*.34,Math.PI*.34),e.moveTo(a+1.8+Math.cos(-Math.PI*.34)*7.2,r+Math.sin(-Math.PI*.34)*7.2),e.arc(a+1.8,r,7.2,-Math.PI*.34,Math.PI*.34)),e.stroke())}resolveBossBarData(e){if(e.boss.active&&!e.boss.defeated&&e.boss.maxHp>0)return{name:e.boss.name||"苍穹裁决者",subtitle:e.boss.subtitle||"FLAGSHIP CARRIER",ratio:Ht(e.boss.hp/e.boss.maxHp,0,1),phase:e.boss.phase,maxPhases:e.boss.maxPhases,turretsRemaining:e.boss.turretsRemaining,turretsTotal:e.boss.turretsTotal,isFinalBoss:!0,phaseTransition:e.boss.phaseTransitionTimer>0};const t=e.enemies.find(n=>n.isMidBoss&&n.hp>0);if(t&&t.maxHp>0){const n=t.turrets.filter(i=>!i.destroyed).length;return{name:"风暴重巡洋舰",subtitle:"HEAVY CRUISER",ratio:Ht(t.hp/t.maxHp,0,1),phase:t.phase||1,maxPhases:2,turretsRemaining:n,turretsTotal:t.turrets.length,isFinalBoss:!1,phaseTransition:!1}}return null}drawTopCenterProgressOrBoss(e,t){const n=this.resolveBossBarData(t);if(this.bossBarLerp<.96){const i=1-this.bossBarLerp,a=H*.5,r=Yo,o=Yl,l=12,c=Ht(t.stage.elapsed/Math.max(1,t.stage.duration),0,1);e.globalAlpha=i,e.font=`700 ${mt?15:11}px "PingFang SC", "Microsoft YaHei", sans-serif`,e.textAlign="center",e.textBaseline="top",e.fillStyle=ge.titanium,e.fillText(t.stage.actLabel||"第 1 关 · 霓虹天穹",a,l);const h=l+17,d=2.5;e.fillStyle="rgba(130, 184, 224, 0.22)",e.fillRect(r,h,o,d),e.fillStyle="rgba(130, 184, 224, 0.45)",e.beginPath();for(let v=0;v<=4;v++){const m=Math.round(r+o*v/4);e.rect(m,h-1.5,1,v===0||v===4?6.5:4)}e.fill();const u=Math.max(2,o*c);e.fillStyle=this.stageGrad||ge.cyan,e.fillRect(r,h,u,d);const f=r+u,p=h+d*.5;e.fillStyle="#ffffff",e.beginPath(),e.moveTo(f,p-3),e.lineTo(f+2.8,p),e.lineTo(f,p+3),e.lineTo(f-2.8,p),e.closePath(),e.fill(),e.font=`600 ${mt?13:11}px "JetBrains Mono", ui-monospace, monospace`,e.fillStyle=mt?ge.titanium:ge.mutedText,e.fillText(`STG-0${t.stage.sector} // ${String(Math.floor(c*100)).padStart(2,"0")}%`,a,h+6),e.globalAlpha=1}if(t.boss.warningActive&&!n){const r=(H-296)*.5,o=66,l=.55+.45*Math.sin(t.time*14);Tn(e,r,o,296,22,6),e.fillStyle="rgba(22, 8, 14, 0.72)",e.fill(),e.globalAlpha=.5+l*.42,e.strokeStyle=ge.crimson,e.lineWidth=1,e.stroke(),$o(e,r+7,o+3,28,16,ge.crimson,t.time*42),$o(e,r+296-35,o+3,28,16,ge.crimson,-t.time*42),e.globalAlpha=.75+l*.25,e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="middle",e.fillStyle="#ffe0e6",e.fillText("ALERT // HOSTILE CAPITAL INBOUND",H*.5,o+22*.5+.5),e.globalAlpha=1}if(n&&this.bossBarLerp>.04){const i=this.bossBarLerp,a=220+(wc-220)*i,r=(H-a)*.5,o=70,l=38,c=7,h=n.isFinalBoss?ge.crimson:ge.amber,d=n.isFinalBoss?"rgba(255, 82, 108, 0.42)":"rgba(244, 185, 66, 0.42)";e.globalAlpha=Ht(i*1.15,0,1),Tn(e,r,o,a,l,c),e.fillStyle=ge.slateGlassStrong,e.fill(),e.strokeStyle=d,e.lineWidth=1,e.stroke(),qo(e,r,o,a,l,c,7,h),$o(e,r+9,o+5,20,11,d,t.time*24),e.font=`800 ${mt?14:11}px "PingFang SC", "Microsoft YaHei", sans-serif`,e.textAlign="left",e.textBaseline="top",e.fillStyle=ge.titanium,e.fillText(n.name,r+35,o+4.5);const u=[`P${n.phase}/${n.maxPhases}`];n.turretsTotal>0&&u.push(`TUR ${n.turretsRemaining}/${n.turretsTotal}`),u.push(`${Math.ceil(n.ratio*100)}%`),e.font=`700 ${mt?13:11}px "JetBrains Mono", ui-monospace, monospace`,e.textAlign="right",e.fillStyle=n.isFinalBoss?"#ff9eb0":ge.amberBright,e.fillText(u.join(" · "),r+a-10,o+4.5);const f=r+10,p=o+23,v=a-20,m=6;e.fillStyle="rgba(255, 255, 255, 0.07)",e.fillRect(f,p,v,m),e.strokeStyle="rgba(130, 184, 224, 0.22)",e.lineWidth=.75,e.strokeRect(f+.5,p+.5,v-1,m-1),this.bossHpSmooth>n.ratio&&(e.fillStyle="rgba(255, 224, 166, 0.45)",e.fillRect(f,p,v*Ht(this.bossHpSmooth,0,1),m));const g=Math.max(0,v*n.ratio);g>.5&&(e.fillStyle=n.isFinalBoss?this.finalBossGrad||ge.crimson:this.midBossGrad||ge.amber,e.fillRect(f,p,g,m),e.fillStyle="rgba(255, 255, 255, 0.35)",e.fillRect(f,p,g,1)),e.fillStyle="rgba(5, 9, 18, 0.65)",e.beginPath();for(let M=1;M<20;M++)e.rect(Math.round(f+v*M/20),p,1,m);if(e.fill(),n.maxPhases>1){e.strokeStyle=ge.titanium,e.lineWidth=1,e.beginPath();for(let M=1;M<n.maxPhases;M++){const b=Math.round(f+v*M/n.maxPhases)+.5;e.moveTo(b,p-2),e.lineTo(b,p+m+2)}e.stroke(),e.fillStyle=ge.amberBright,e.beginPath();for(let M=1;M<n.maxPhases;M++){const b=Math.round(f+v*M/n.maxPhases)+.5;e.moveTo(b,p-1),e.lineTo(b-2.5,p-4),e.lineTo(b+2.5,p-4),e.closePath()}e.fill()}n.phaseTransition&&(e.globalAlpha=.55+.45*Math.sin(t.time*16),e.fillStyle=ge.amber,e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="top",e.fillText("▲ PHASE SHIFT DETECTED ▲",H*.5,o+l+3)),e.globalAlpha=1}}drawChallengeStrip(e,t){const n=t.challenge;if(!n)return;const a=this.bossBarLerp>.35?110:48,r=H*.5,o=n.score-Math.floor(t.stats.score),l=o<0,c=l?`TARGET CLEAR · 已超越 ${n.name}`:`TARGET ${n.name} · 差 ${C_(o+1)}`;e.font='700 11px "JetBrains Mono", "PingFang SC", sans-serif',c!==this.cachedChallengeText&&(this.cachedChallengeText=c,this.cachedChallengeTextW=e.measureText(c).width);const h=Math.min(H-120,this.cachedChallengeTextW+24),d=22,u=r-h*.5,f=1+Math.min(.1,this.challengeSurpassedPulse*.06);if(e.save(),f>1.001&&(e.translate(r,a+d*.5),e.scale(f,f),e.translate(-r,-(a+d*.5))),Tn(e,u,a,h,d,5),e.fillStyle=l?"rgba(8, 30, 24, 0.72)":"rgba(18, 14, 8, 0.68)",e.fill(),e.strokeStyle=l?"rgba(66, 230, 173, 0.72)":"rgba(244, 185, 66, 0.58)",e.lineWidth=1,e.stroke(),!l&&n.score>0){const p=Ht(t.stats.score/n.score,0,1);e.fillStyle="rgba(244, 185, 66, 0.72)",e.fillRect(u+6,a+d-2,(h-12)*p,1.5)}e.textAlign="center",e.textBaseline="middle",e.fillStyle=l?"#7effcc":ge.amberBright,e.fillText(c,r,a+d*.5+.5),e.restore()}drawSkillDeck(e,t){const n=t.player,i=16,a=852,r=206,o=5,l=(r-o*2)/3,c=5;mt&&(Tn(e,8,a-24,r+16,122,9),e.fillStyle="rgba(5, 14, 27, 0.57)",e.fill(),e.strokeStyle=ge.hairline,e.lineWidth=1,e.stroke()),e.font=`700 ${mt?14:11}px "JetBrains Mono", ui-monospace, monospace`,e.textAlign="left",e.textBaseline="bottom",e.fillStyle=ge.steelText,e.fillText("ENG",i,a-3);const h=Math.floor(n.energy/ci);e.textAlign="right",e.fillStyle=h>=3?ge.amberBright:ge.cyan,e.fillText(h>=3?"MAX 3/3":`${h}/3`,i+r,a-3);for(let d=0;d<3;d++){const u=i+d*(l+o),f=Ht((n.energy-d*ci)/ci,0,1),p=f>=1;if(e.fillStyle="rgba(6, 11, 20, 0.56)",e.fillRect(u,a,l,c),e.strokeStyle=p?d===2?"rgba(244, 185, 66, 0.82)":"rgba(86, 220, 248, 0.72)":ge.hairline,e.lineWidth=.85,e.strokeRect(u+.5,a+.5,l-1,c-1),f>.01){const v=(l-2)*f;e.fillStyle=d===2&&p?ge.amber:ge.cyan,e.fillRect(u+1,a+1,v,c-2),p&&(e.fillStyle="rgba(255, 255, 255, 0.45)",e.fillRect(u+1,a+1,v,1))}e.fillStyle="rgba(5, 9, 18, 0.58)",e.fillRect(Math.round(u+l*.5),a+1,1,c-2)}for(const d of E_){const u=Hi.skills[d.type],f=u.x+u.w*.5,p=u.y+24,v=nf,m=n.skillCooldowns[d.type],g=Math.max(.1,n.skillMaxCooldowns[d.type]),M=Ht(n.energy/d.cost,0,1),b=d.type==="storm"&&t.skills.storm.active||d.type==="beam"&&t.skills.beam.active,_=n.energy>=d.cost&&m<=.01&&!b,w=_||b?this.dialReadySprite:this.dialIdleSprite;if(w?e.drawImage(w,f-Hr,p-Hr,Ma,Ma):(e.beginPath(),e.arc(f,p,v,0,Math.PI*2),e.fillStyle=_||b?ge.slateDialReady:ge.slateDial,e.fill(),e.strokeStyle="rgba(130, 184, 224, 0.22)",e.lineWidth=1,e.stroke()),e.fillStyle=_||b?d.color:"rgba(130, 184, 224, 0.5)",e.fillRect(f-1,p-v-2,2,3),M>.01&&(e.beginPath(),e.arc(f,p,v,-Math.PI*.5,-Math.PI*.5+Math.PI*2*M),e.strokeStyle=_||b?d.color:"rgba(130, 184, 224, 0.46)",e.lineWidth=_||b?1.9:1.2,e.stroke()),_||b){const P=.5+.5*Math.sin(t.time*4.8+d.cost);e.beginPath(),e.arc(f,p,v+3.2,0,Math.PI*2),e.strokeStyle=d.color,e.globalAlpha=b?.55:.16+P*.24,e.lineWidth=1,e.stroke(),e.globalAlpha=1}if(b){const P=d.type==="storm"?Ht(t.skills.storm.timer/Math.max(.1,t.skills.storm.duration),0,1):Ht(t.skills.beam.timer/Math.max(.1,t.skills.beam.duration),0,1);e.beginPath(),e.arc(f,p,v-4.5,-Math.PI*.5,-Math.PI*.5+Math.PI*2*P),e.strokeStyle=ge.titanium,e.lineWidth=1.5,e.stroke()}if(this.drawSkillGlyph(e,d.type,f,p,_||b?d.color:ge.mutedText),m>.05){const P=Ht(m/g,0,1),C=-Math.PI*.5+Math.PI*2*P;e.beginPath(),e.moveTo(f,p),e.arc(f,p,v-1,-Math.PI*.5,C),e.closePath(),e.fillStyle="rgba(4, 8, 16, 0.72)",e.fill(),e.beginPath(),e.arc(f,p,v+1.4,-Math.PI*.5,C),e.strokeStyle=ge.amberBright,e.lineWidth=2.2,e.stroke(),e.beginPath(),e.moveTo(f,p),e.lineTo(f+Math.cos(C)*(v-1),p+Math.sin(C)*(v-1)),e.strokeStyle="rgba(238, 245, 251, 0.55)",e.lineWidth=1,e.stroke(),e.font='800 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="middle",e.fillStyle=ge.titanium,e.fillText(m.toFixed(1),f,p+.5)}const E=Math.round(d.cost/ci),y=f+11,S=p-24;Tn(e,y,S,15,14,3),e.fillStyle=_?d.color:"rgba(8, 14, 26, 0.84)",e.fill(),_||(e.strokeStyle="rgba(130, 184, 224, 0.32)",e.lineWidth=.8,e.stroke()),e.font='800 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="middle",e.fillStyle=_?"#050b14":ge.steelText,e.fillText(`${E}`,y+7.5,S+7.2),e.font=`700 ${mt?16:11}px "PingFang SC", "Microsoft YaHei", sans-serif`,e.textAlign="center",e.textBaseline="top",e.fillStyle=_?ge.titanium:ge.mutedText,e.fillText(d.name,f,p+v+4),!mt&&(e.font='600 11px "JetBrains Mono", ui-monospace, monospace',e.fillStyle=_?d.color:"rgba(130, 158, 190, 0.62)",e.fillText(d.keyHint,f,p+v+18))}}drawSkillGlyph(e,t,n,i,a){e.strokeStyle=a,e.fillStyle=a,e.lineWidth=1.5,e.lineCap="square",e.lineJoin="miter",t==="emp"?(e.beginPath(),e.arc(n,i,2.5,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(n,i,7.2,-Math.PI*.72,Math.PI*.22),e.stroke(),e.beginPath(),e.arc(n,i,7.2,Math.PI*.34,Math.PI*1.18),e.stroke(),e.beginPath(),e.arc(n,i,11.4,-Math.PI*.28,Math.PI*.52),e.stroke(),e.beginPath(),e.arc(n,i,11.4,Math.PI*.74,Math.PI*1.52),e.stroke()):t==="storm"?(e.beginPath(),e.arc(n,i+.8,6.8,0,Math.PI*2),e.globalAlpha=.32,e.stroke(),e.globalAlpha=1,e.beginPath(),e.moveTo(n,i-12),e.lineTo(n+3.1,i-5.8),e.lineTo(n-3.1,i-5.8),e.closePath(),e.moveTo(n-7.6,i+1.6),e.lineTo(n-4.5,i+7.8),e.lineTo(n-10.7,i+7.8),e.closePath(),e.moveTo(n+7.6,i+1.6),e.lineTo(n+10.7,i+7.8),e.lineTo(n+4.5,i+7.8),e.closePath(),e.fill()):(e.fillRect(n-2.6,i-11,5.2,22),e.beginPath(),e.moveTo(n-9,i+5.5),e.lineTo(n,i-10.5),e.lineTo(n+9,i+5.5),e.stroke(),e.fillStyle=ge.titanium,e.fillRect(n-1,i-11,2,22))}drawWeaponAndWingmen(e,t){const n=t.player,i=A_[n.weaponType],a=162,r=72,o=H-a-12,l=be-r-12,c=7;Tn(e,o,l,a,r,c),e.fillStyle=ge.slateGlass,e.fill(),e.strokeStyle=ge.hairline,e.lineWidth=1,e.stroke(),qo(e,o,l,a,r,c,6,i.line);const h=o+9,d=l+9,u=30;Tn(e,h,d,u,u,4),e.fillStyle="rgba(8, 16, 28, 0.72)",e.fill(),e.strokeStyle=i.line,e.lineWidth=1,e.stroke(),this.drawWeaponGlyph(e,n.weaponType,h+u*.5,d+u*.5,i.color);const f=n.weaponLevel>=un,p=h+u+8;e.font=`700 ${mt?13:11}px "PingFang SC", "Microsoft YaHei", sans-serif`,e.textAlign="left",e.textBaseline="top",e.fillStyle=ge.titanium,e.fillText(i.name,p,d+.5),e.font=`800 ${mt?13:11}px "JetBrains Mono", ui-monospace, monospace`,e.textAlign="right",e.fillStyle=f?ge.amberBright:i.color,e.fillText(f?"MAX":`LV.${n.weaponLevel}`,o+a-9,d+1);const v=d+20,m=a-(p-o)-9,g=3,M=(m-g*(un-1))/un,b=Ht(n.weaponLevel,0,un);if(b<un){e.fillStyle="rgba(130, 184, 224, 0.14)",e.beginPath();for(let y=b;y<un;y++)e.rect(p+y*(M+g),v,M,4);e.fill()}if(b>0){e.fillStyle=f?ge.amber:i.color,e.beginPath();for(let y=0;y<b;y++)e.rect(p+y*(M+g),v,M,4);e.fill(),e.fillStyle="rgba(255, 255, 255, 0.42)",e.beginPath();for(let y=0;y<b;y++)e.rect(p+y*(M+g),v,M,1);e.fill()}e.fillStyle="rgba(130, 184, 224, 0.16)",e.fillRect(o+9,l+47,a-18,1),e.font=`700 ${mt?13:11}px "JetBrains Mono", ui-monospace, monospace`,e.textAlign="left",e.textBaseline="middle",e.fillStyle=ge.steelText,e.fillText("WINGMAN",o+9,l+60);const _=Ht(n.wingmen,0,Kn),w=o+a-14-(Kn-1)*15,E=l+60;if(_>0){e.fillStyle=ge.emerald,e.beginPath();for(let y=0;y<_;y++){const S=w+y*15;e.moveTo(S,E-5),e.lineTo(S+4.4,E+2.6),e.lineTo(S,E+1.1),e.lineTo(S-4.4,E+2.6),e.closePath()}e.fill()}if(_<Kn){e.fillStyle="rgba(130, 184, 224, 0.08)",e.strokeStyle="rgba(130, 184, 224, 0.34)",e.lineWidth=.9,e.beginPath();for(let y=_;y<Kn;y++){const S=w+y*15;e.moveTo(S,E-5),e.lineTo(S+4.4,E+2.6),e.lineTo(S,E+1.1),e.lineTo(S-4.4,E+2.6),e.closePath()}e.fill(),e.stroke()}}drawWeaponGlyph(e,t,n,i,a){if(e.strokeStyle=a,e.fillStyle=a,e.lineWidth=1.6,e.lineCap="square",t==="plasma")e.beginPath(),e.moveTo(n-4.5,i+7.5),e.lineTo(n-4.5,i-7.5),e.moveTo(n+4.5,i+7.5),e.lineTo(n+4.5,i-7.5),e.stroke(),e.fillStyle=ge.titanium,e.fillRect(n-5.5,i-8.5,2,4),e.fillRect(n+3.5,i-8.5,2,4);else if(t==="laser")e.fillRect(n-2.2,i-9,4.4,18),e.fillStyle=ge.titanium,e.fillRect(n-.7,i-9,1.4,18);else{e.beginPath();for(let r=0;r<3;r++){const o=(r-1)*5.5,l=r===1?-1.8:1.8;e.moveTo(n+o,i+l-6.2),e.lineTo(n+o+2.6,i+l+4.4),e.lineTo(n+o-2.6,i+l+4.4),e.closePath()}e.fill()}}drawBulletTimeRails(e,t){if(!t.skills.bulletTime.active)return;const i=216*Ht(t.skills.bulletTime.timer/Math.max(.1,t.skills.bulletTime.duration),0,1),a=(be-i)*.5;e.fillStyle="rgba(86, 220, 248, 0.78)",e.fillRect(6,a,1.5,i),e.fillRect(H-7.5,a,1.5,i),e.fillStyle="rgba(238, 245, 251, 0.58)",e.beginPath();for(let h=a;h<=a+i;h+=18){const d=Math.round(h);e.rect(8,d,4,1),e.rect(H-12,d,4,1)}e.fill();const r=114,o=22,l=(H-r)*.5,c=136;Tn(e,l,c,r,o,4),e.fillStyle="rgba(6, 14, 24, 0.64)",e.fill(),e.strokeStyle="rgba(86, 220, 248, 0.65)",e.lineWidth=1,e.stroke(),e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="middle",e.fillStyle="#a4f3ff",e.fillText("BULLET TIME",H*.5,c+o*.5+.5)}}const cr=128,P_=[[1.5,"cross",-1,"energy"],[5,"cross",1],[10,"battery",-1,"power_up"],[15,"battery",1],[19,"cross",-1],[24,"escort",-1,"wingman"],[30,"escort",1],[36,"supply",-1],[42,"shield",-1],[46,"cross",1,"energy"],[50,"battery",1],[52,"battery",-1],[56,"cross",-1],[61,"shield",1,"power_up"],[65,"escort",-1],[71,"escort",1,"energy"],[76,"cross",1],[81,"supply",1],[86,"battery",-1],[88,"battery",1],[91,"cross",-1,"wingman"],[96,"shield",1],[99,"cross",1],[102,"escort",-1,"energy"],[108,"escort",1],[111,"cross",-1],[117,"supply",-1]];function Gd(s,e,t,n){const i=t===1?-1:1;switch(e){case"supply":ai(s,{fromRight:t===1,cruiseY:185,guaranteedDrops:[s.player.hp<s.player.maxHp?"heal":"shield",n??"energy","score_gem"]});break;case"battery":ms(s,"mortar",t,n);break;case"escort":ms(s,"mortar",t,n),ms(s,"raptor",i);break;case"shield":ia(s,H/2,-55,{targetY:246}),ms(s,"raptor",t,n);break;case"cross":ms(s,"raptor",t,n),ms(s,"raptor",i).y-=84;break}}const D_=4e4,sf=2.8,hr=["#ff6b3d","#ff4d9e","#ff2e63","#ffd76a","#ffffff"];function vs(){return{lastX:H*.5,lastY:170,explosionTick:0,finalNovaTriggered:!1,victoryStarted:!1}}function Ko(s,e){const t=s.stage.sector===2,n=t?48e3:D_,i=t?[]:[{id:"boss_wing_cannon_left",label:"左舷双联重炮",offsetX:-124,offsetY:16,hp:5e3,maxHp:5e3,radius:29,destroyed:!1,hitFlash:0,fireTimer:1,angle:Math.PI*.5,scoreValue:2500},{id:"boss_wing_cannon_right",label:"右舷双联重炮",offsetX:124,offsetY:16,hp:5e3,maxHp:5e3,radius:29,destroyed:!1,hitFlash:0,fireTimer:2.1,angle:Math.PI*.5,scoreValue:2500}],a={id:s.allocId(),kind:t?"foundry":"boss_carrier",spriteKey:t?"boss_foundry":"boss_carrier",x:H*.5,y:-170,vx:0,vy:165,width:t?412:380,height:t?191:Math.round(380*440/480),radius:96,hp:n,maxHp:n,scoreValue:25e3,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:.8,firePatternIndex:0,shielded:!0,isMidBoss:!1,isBoss:!0,turrets:i,guaranteedDrops:[],aiData:{introDone:0,invuln:2.2,smokeTimer:0,p2Step:0,p2Timer:.85,p2Tick:0,p2CrossMode:0,p2Lx1:0,p2Ly1:0,p2Lx2:0,p2Ly2:0,p2Rx1:0,p2Ry1:0,p2Rx2:0,p2Ry2:0,p3SpiralAngle:0,p3VolleyCount:0,p3RestTimer:0,p3RingCooldown:2}};return s.enemies.push(a),s.stats.enemiesSpawned++,s.stage.bossSpawned=!0,e.lastX=a.x,e.lastY=170,e.explosionTick=0,e.finalNovaTriggered=!1,e.victoryStarted=!1,s.boss.active=!0,s.boss.enemyId=a.id,s.boss.name=t?"熔炉要塞 · 赤焰熔心":"天穹母舰 · 苍穹裁决者",s.boss.subtitle=t?"FOUNDRY // MOLTEN CORE":"SKY ARBITER // FLAGSHIP CARRIER",s.boss.phase=1,s.boss.maxPhases=3,s.boss.hp=a.hp,s.boss.maxHp=a.maxHp,s.boss.warningActive=!0,s.boss.warningTimer=2.4,s.boss.phaseTransitionTimer=0,s.boss.turretsRemaining=i.length,s.boss.turretsTotal=i.length,s.boss.defeated=!1,s.pushAudio("warning_siren",1,0),s.addShake(9,.55),s.addFlash("#ff2e63",.22),s.showBanner("WARNING · 最终威胁",s.boss.name,2.9,"#ff4d9e"),a}function af(s,e){for(let t=s.telegraphs.length-1;t>=0;t--)s.telegraphs[t].ownerId===e&&s.telegraphs.splice(t,1)}function zd(s,e,t,n){if(e.phase=t,s.boss.phase=t,e.stateTimer=0,e.fireTimer=.85,e.firePatternIndex=0,e.aiData.invuln=t===2?1.3:1.45,e.shielded=!0,s.boss.phaseTransitionTimer=e.aiData.invuln,af(s,e.id),Nr(s,n,3),n.spawnExplosion(s,e.x,e.y+18,1.85,t===2?Gn:Xt),s.addShake(12,.42),s.triggerHitStop(.08),s.addFlash(t===2?"#ff4d9e":"#ff6b3d",.32),s.pushAudio("kill_elite",1,0),t===2){for(const i of e.turrets)i.destroyed||(i.destroyed=!0,i.hp=0,n.spawnExplosion(s,e.x+i.offsetX,e.y+i.offsetY,1,"#ff6b3d"));s.boss.turretsRemaining=0,e.aiData.p2Step=0,e.aiData.p2Timer=.85,e.aiData.p2CrossMode=0,e.kind==="foundry"?s.showBanner("PHASE II · 炉门封锁","寻找左右交替的缺口",2.3,"#ff902e"):s.showBanner("PHASE II · 核心展开","交叉裁决光阵启动 — 沿安全光道穿行！",2.5,"#ff4d9e"),li(s,"energy",e.x-38,e.y+42,{vx:-48,vy:-48,value:65}),li(s,s.player.hp<=1?"heal":"shield",e.x+38,e.y+42,{vx:48,vy:-48})}else e.aiData.p3SpiralAngle=0,e.aiData.p3VolleyCount=0,e.aiData.p3RestTimer=0,e.aiData.p3RingCooldown=1.8,e.kind==="foundry"?s.showBanner("FINAL PHASE · 熔心过载","穿过交叉火力与扇形齐射",2.3,"#ff902e"):s.showBanner("FINAL PHASE · 终焉星环","全力开火！倾泻大招击溃苍穹裁决者！",2.7,"#ff6b3d"),li(s,"energy",e.x-42,e.y+42,{vx:-52,vy:-52,value:90}),s.player.hp<s.player.maxHp?li(s,"heal",e.x+42,e.y+42,{vx:52,vy:-52}):li(s,"shield",e.x+42,e.y+42,{vx:52,vy:-52})}function L_(s,e,t){const n=e.phase;if(e.x=H/2+Math.sin(e.stateTimer*.86)*48,e.y=168+Math.sin(e.stateTimer*1.35)*16,e.fireTimer-=t,e.fireTimer>0)return;const i=e.firePatternIndex++,a=152+n*22;if(n===2||n===3&&i%3===2){const r=Math.floor(i/2)%2===0?2:5;for(let o=0;o<9;o++)o===r||o===r+1||mi(s,{x:30+o*60,y:e.y+60,vx:0,vy:a,radius:11,color:Xt});e.fireTimer=n===2&&i%2===0?.34:1.7}else if(i%2===0){for(const r of[-1,1])on(s,e.x+r*89,e.y+78,Math.PI/2+r*.34,n===1?3:5,.51,a,{radius:7});e.fireTimer=n===1?1.65:1.14}else on(s,e.x,e.y+66,Math.PI/2+Math.sin(i)*.13,n===1?7:11,1.48,a*.86,{radius:8}),e.fireTimer=n===1?1.8:1.25}function I_(s,e,t,n){const i=H*.5+Math.sin(e.stateTimer*.55)*86,a=168+Math.sin(e.stateTimer*1.1)*14;e.vx=(i-e.x)*2.8,e.vy=(a-e.y)*2.8,e.x+=e.vx*t,e.y+=e.vy*t;let r=0;e.aiData.smokeTimer=(e.aiData.smokeTimer??0)+t;const o=e.aiData.smokeTimer>=.18;o&&(e.aiData.smokeTimer=0);for(let l=0;l<e.turrets.length;l++){const c=e.turrets[l];if(c.hitFlash>0&&(c.hitFlash=Math.max(0,c.hitFlash-t)),c.destroyed||c.hp<=0){if(c.destroyed=!0,c.hp=0,o){const u=e.x+c.offsetX,f=e.y+c.offsetY;n.spawn(s,{kind:"smoke",x:u+(Math.random()-.5)*16,y:f+(Math.random()-.5)*12,vx:(Math.random()-.5)*20,vy:-28-Math.random()*18,size:12,endSize:24,color:"#5a637d",alpha:.45,life:.55}),Math.random()<.35&&n.spawn(s,{kind:"spark",x:u+(Math.random()-.5)*14,y:f+(Math.random()-.5)*10,vx:(Math.random()-.5)*70,vy:-30+Math.random()*60,size:3.8,endSize:.5,color:Xt,life:.24,additive:!0})}continue}r++;const h=e.x+c.offsetX,d=e.y+c.offsetY;if(c.angle=Math.atan2(s.player.y-d,s.player.x-h),c.fireTimer-=t,c.fireTimer<=0){c.fireTimer=2.45;const u=Ye(c.angle,Math.PI*.25,Math.PI*.75);on(s,h,d+20,u,3,.46,162,{radius:7,color:Xt,coreColor:"#ffffff"})}}if(s.boss.turretsRemaining=r,e.fireTimer-=t,e.fireTimer<=0){const l=e.firePatternIndex%3;e.firePatternIndex++;const c=Ye(Math.atan2(s.player.y-e.y,s.player.x-e.x),Math.PI*.34,Math.PI*.66);l===0?(on(s,e.x,e.y+74,c,5,1.05,152,{radius:7.5,color:Gn,coreColor:"#ffffff"}),e.fireTimer=1.85):l===1?(on(s,e.x,e.y+74,Math.PI*.5,7,1.55,142,{radius:7.5,color:Dt,coreColor:"#ffffff"}),e.fireTimer=2.05):(on(s,e.x-56,e.y+56,Math.PI*.5+.12,3,.5,148,{radius:7,color:Xt,coreColor:"#ffffff"}),on(s,e.x+56,e.y+56,Math.PI*.5-.12,3,.5,148,{radius:7,color:Xt,coreColor:"#ffffff"}),e.fireTimer=2.1)}}function k_(s,e,t,n){const i=e.aiData.p2Step??0,a=i===0?.52:.14,r=H*.5+Math.sin(e.stateTimer*a)*62,o=162+Math.sin(e.stateTimer*.9)*10;if(e.vx=(r-e.x)*2.5,e.vy=(o-e.y)*2.5,e.x+=e.vx*t,e.y+=e.vy*t,e.aiData.p2Timer=(e.aiData.p2Timer??.9)-t,i===0){if((e.aiData.p2Timer??0)<=0){e.aiData.p2Step=1,e.aiData.p2Timer=1.1;const l=e.aiData.p2CrossMode??0;e.aiData.p2CrossMode=l===0?1:0;const c=e.x-132,h=e.y+44,d=e.x+132,u=e.y+44;let f,p;l===0?(f=e.x+125,p=e.x-125):(f=e.x-95,p=e.x+95);const v=be+30,m=be+30;e.aiData.p2Lx1=c,e.aiData.p2Ly1=h,e.aiData.p2Lx2=f,e.aiData.p2Ly2=v,e.aiData.p2Rx1=d,e.aiData.p2Ry1=u,e.aiData.p2Rx2=p,e.aiData.p2Ry2=m,Ci(s,{kind:"laser_line",x1:c,y1:h,x2:f,y2:v,width:16,duration:1.1,color:Dt,ownerId:e.id}),Ci(s,{kind:"laser_line",x1:d,y1:u,x2:p,y2:m,width:16,duration:1.1,color:Dt,ownerId:e.id}),na(s,e.x,e.y+52,8,e.stateTimer*.5,130,{radius:7.5,color:Xt,coreColor:"#ffffff"})}}else if(i===1){if(Math.random()<t*14)for(const l of[-132,132])n.spawn(s,{kind:"glow",x:e.x+l+(Math.random()-.5)*12,y:e.y+44+(Math.random()-.5)*10,vx:0,vy:0,size:9,endSize:2,color:Gn,alpha:.8,life:.22,additive:!0});(e.aiData.p2Timer??0)<=0&&(e.aiData.p2Step=2,e.aiData.p2Timer=.62,e.aiData.p2Tick=0,s.addShake(5,.25),n.spawnHitSpark(s,e.aiData.p2Lx1??e.x-132,e.aiData.p2Ly1??e.y+44,Dt,6),n.spawnHitSpark(s,e.aiData.p2Rx1??e.x+132,e.aiData.p2Ry1??e.y+44,Dt,6))}else{if(e.aiData.p2Tick=(e.aiData.p2Tick??0)-t,(e.aiData.p2Tick??0)<=0){e.aiData.p2Tick=.048;const l=[[e.aiData.p2Lx1??e.x-132,e.aiData.p2Ly1??e.y+44,e.aiData.p2Lx2??e.x+125,e.aiData.p2Ly2??be+30],[e.aiData.p2Rx1??e.x+132,e.aiData.p2Ry1??e.y+44,e.aiData.p2Rx2??e.x-125,e.aiData.p2Ry2??be+30]];for(const[c,h,d,u]of l){const f=Math.atan2(u-h,d-c);mi(s,{x:c,y:h,vx:Math.cos(f)*505,vy:Math.sin(f)*505,radius:6.5,color:Dt,coreColor:"#ffffff",maxLife:2.6})}}(e.aiData.p2Timer??0)<=0&&(on(s,e.x,e.y+66,Math.PI*.5,5,1.25,138,{radius:7.5,color:Gn,coreColor:"#ffffff"}),e.aiData.p2Step=0,e.aiData.p2Timer=1.55)}}function U_(s,e,t,n){const i=H*.5+Math.sin(e.stateTimer*.48)*58,a=166+Math.cos(e.stateTimer*.96)*14;if(e.vx=(i-e.x)*2.6,e.vy=(a-e.y)*2.6,e.x+=e.vx*t,e.y+=e.vy*t,Math.random()<t*10&&n.spawn(s,{kind:"glow",x:e.x+(Math.random()-.5)*44,y:e.y+26+(Math.random()-.5)*24,vx:(Math.random()-.5)*35,vy:(Math.random()-.5)*35,size:9,endSize:2,color:Math.random()>.5?Dt:Xt,alpha:.78,life:.28,additive:!0}),(e.aiData.p3RestTimer??0)>0)e.aiData.p3RestTimer=Math.max(0,(e.aiData.p3RestTimer??0)-t);else if(e.fireTimer-=t,e.fireTimer<=0){e.fireTimer=.36;const r=e.aiData.p3SpiralAngle??0,o=(e.aiData.p3VolleyCount??0)+1;e.aiData.p3VolleyCount=o,e.aiData.p3SpiralAngle=r+.31;const l=o%2===0;na(s,e.x,e.y+42,4,r,138,{radius:7,color:l?Gn:Dt,coreColor:"#ffffff"}),o%2===1&&na(s,e.x,e.y+42,4,-r*.85+.4,126,{radius:7,color:Xt,coreColor:"#ffffff"}),o>=6&&(e.aiData.p3VolleyCount=0,e.aiData.p3RestTimer=1.15)}e.aiData.p3RingCooldown=(e.aiData.p3RingCooldown??2)-t,(e.aiData.p3RingCooldown??0)<=0&&(e.aiData.p3RingCooldown=3.1,na(s,e.x,e.y+44,10,e.stateTimer*.7,124,{radius:7.5,color:Dt,coreColor:"#ffffff"}))}function N_(s,e,t,n){e.victoryStarted||(e.victoryStarted=!0,e.explosionTick=0,e.finalNovaTriggered=!1,t&&(e.lastX=t.x,e.lastY=t.y,t.hp=0,t.vx=0,t.vy=0,af(s,t.id)),s.boss.hp=0,s.boss.defeated=!0,s.boss.warningActive=!1,s.boss.phaseTransitionTimer=0,s.boss.turretsRemaining=0,Nr(s,n,3),s.stage.victorySequenceTimer=sf,s.screen.slowMoScale=.28,n.spawnExplosion(s,e.lastX,e.lastY,2.2,"#ff6b3d"),s.addShake(15,.7),s.addFlash("#ffffff",.48),t?.aiData.__combatKillAwarded||s.pushAudio("kill_boss",1,0),s.showBanner(s.stage.sector===2?"熔炉要塞击破！":"天穹母舰击破！",s.boss.subtitle,2.7,"#ffd76a"))}function F_(s,e,t,n,i){s.stage.victorySequenceTimer=Math.max(0,s.stage.victorySequenceTimer-n),e.explosionTick-=n;const a=s.stage.victorySequenceTimer;if(s.screen.slowMoScale=a>.5?.28:.45,t&&(t.x=e.lastX+(Math.random()-.5)*9,t.y=e.lastY+(sf-a)*12,t.hitFlash=.1),e.explosionTick<=0&&a>.35){e.explosionTick=.18;const r=(Math.random()-.5)*250,o=(Math.random()-.5)*145,l=Ye(e.lastX+r,40,H-40),c=Ye(e.lastY+o,40,be*.55),h=hr[Math.floor(Math.random()*hr.length)],d=1.15+Math.random()*.85;i.spawnExplosion(s,l,c,d,h),s.addShake(6.5,.16),s.pushAudio("kill_elite",.7,Wu(l))}if(!e.finalNovaTriggered&&a<=.35){e.finalNovaTriggered=!0;const r=e.lastX,o=e.lastY;i.spawnExplosion(s,r,o,2.8,"#ffffff");for(let l=0;l<4;l++){const c=l/4*Math.PI*2+.4;i.spawnExplosion(s,r+Math.cos(c)*86,o+Math.sin(c)*56,1.65,hr[l%hr.length])}for(let l=0;l<3;l++)li(s,"score_gem",r+(l-1)*56,o,{vx:(l-1)*95,vy:-75,value:2e3,forceMagnet:!0});if(s.addFlash("#ffffff",.65),s.addShake(16,.48),s.pushAudio("kill_boss",1,0),t){const l=s.enemies.indexOf(t);l!==-1&&s.enemies.splice(l,1)}}a<=0&&(s.screen.slowMoScale=1,s.boss.active=!1,s.boss.enemyId=null,s.stage.stageCompleted=!0)}function B_(s,e,t,n){if(!s.stage.bossSpawned||s.stage.stageCompleted)return;const i=s.enemies.find(l=>l.isBoss)??null;if(e.victoryStarted){const l=s.unscaledDt>0?s.unscaledDt:t;F_(s,e,i,l,n);return}if(!i||i.hp<=0){N_(s,e,i,n);return}i.age+=t,e.lastX=i.x,e.lastY=i.y,i.hitFlash>0&&(i.hitFlash=Math.max(0,i.hitFlash-t)),s.boss.warningTimer>0&&(s.boss.warningTimer=Math.max(0,s.boss.warningTimer-t),s.boss.warningTimer<=0&&(s.boss.warningActive=!1)),s.boss.phaseTransitionTimer>0&&(s.boss.phaseTransitionTimer=Math.max(0,s.boss.phaseTransitionTimer-t));const a=Math.round(i.maxHp*.65),r=Math.round(i.maxHp*.3),o=i.aiData.invuln??0;if(o>0){i.aiData.invuln=Math.max(0,o-t),i.shielded=!0;const l=i.phase===1?i.maxHp:i.phase===2?a:r;i.hp<l&&(i.hp=l)}else i.shielded=!1;if((i.aiData.introDone??0)===0){i.y+=i.vy*t,i.y>=168&&(i.y=168,i.vy=0,i.aiData.introDone=1,i.stateTimer=0),s.boss.hp=Math.max(0,i.hp),s.boss.maxHp=i.maxHp;return}if(i.phase===1&&i.hp<=a){i.hp=a,zd(s,i,2,n),s.boss.hp=i.hp;return}if(i.phase===2&&i.hp<=r){i.hp=r,zd(s,i,3,n),s.boss.hp=i.hp;return}if((i.aiData.invuln??0)>0){s.boss.hp=Math.max(0,i.hp);return}i.stateTimer+=t,i.kind==="foundry"?L_(s,i,t):i.phase===1?I_(s,i,t,n):i.phase===2?k_(s,i,t,n):U_(s,i,t,n),s.boss.hp=Math.max(0,i.hp),s.boss.maxHp=i.maxHp}function rf(){const s=new Date,e=s.getFullYear(),t=String(s.getMonth()+1).padStart(2,"0"),n=String(s.getDate()).padStart(2,"0");return`${e}-${t}-${n}`}function O_(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Hd(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Wi=[{act:1,startSec:0,label:"ACT I · 云海突防",scrollSpeed:125,cloudSpeedMult:1},{act:2,startSec:45,label:"ACT II · 编队突击",scrollSpeed:148,cloudSpeedMult:1.18},{act:3,startSec:100,label:"ACT III · 雷霆巡洋舰",scrollSpeed:108,cloudSpeedMult:.92},{act:4,startSec:150,label:"ACT IV · 黄金补给狂欢",scrollSpeed:168,cloudSpeedMult:1.35},{act:5,startSec:185,label:"ACT V · 苍穹裁决者",scrollSpeed:96,cloudSpeedMult:.85}];function Wn(s,e,t,n,i,a,r=!0,o=185){const l=Math.floor(t/2);for(let c=0;c<t;c++){const h=c-l,d=Math.abs(h),u=Math.max(54,Math.min(H-54,e+h*n)),f=-36-d*i,p=Math.max(106,o-d*30),v=h===0;Yu(s,u,f,{pattern:0,vx:h*5,vy:315,hoverY:p,stayDuration:4.1,wavePhase:c*.6,canShoot:r&&(v||d%2===1),guaranteedDrops:v&&a?[a]:[]})}}function ys(s,e,t,n,i,a=!0,r=128){for(let o=0;o<t;o++){const l=o===t-1;Yu(s,e,-32-o*48,{pattern:1,vy:305,hoverY:Math.min(238,r+o*24),stayDuration:3.9,waveAmp:n,waveFreq:2,wavePhase:o*.55,canShoot:a&&o%2===0,guaranteedDrops:l&&i?[i]:[]})}}function G_(s){let e=Wi[0];for(let t=0;t<Wi.length;t++)s>=Wi[t].startSec&&(e=Wi[t]);return e}class z_{skyEvents=this.buildTimeline();foundryEvents=[...P_.map(([e,t,n,i])=>({time:e,tag:t,run:a=>Gd(a,t,n,i)})),{time:123,tag:"foundry_warning",run:e=>e.showBanner("熔炉核心升温","双管重炮正在充能",2.5,"#ff902e")},{time:cr,tag:"foundry_boss",run:(e,t)=>Ko(e,t.bossCtrl)}];events=this.skyEvents;nextEventIndex=0;bossCtrl=vs();squadLeaderId=null;squadLeaderHandled=!1;midBossId=null;midBossRewardHandled=!1;midBossFightTimer=0;midBossMercyTransportSent=!1;upgradeDelayTimer=0;queuedUpgradeSlot=0;rng=Math.random;endlessWaveTimer=1.6;endlessUpgradeTimer=42;endlessLastBossLevel=0;endlessBossEnemyId=null;endlessWaveCount=0;reset(e){e.stage.sector=1,this.events=this.skyEvents,this.nextEventIndex=0,this.bossCtrl=vs(),this.squadLeaderId=null,this.squadLeaderHandled=!1,this.midBossId=null,this.midBossRewardHandled=!1,this.midBossFightTimer=0,this.midBossMercyTransportSent=!1,this.upgradeDelayTimer=0,this.queuedUpgradeSlot=0;const t=e.settings.gameMode??"campaign",n=rf();t==="daily"?this.rng=Hd(O_(`neon-sky-daily-${n}`)):this.rng=Hd((Date.now()^Math.random()*4294967295)>>>0),this.endlessWaveTimer=1.6,this.endlessUpgradeTimer=42,this.endlessLastBossLevel=0,this.endlessBossEnemyId=null,this.endlessWaveCount=0,e.enemies.length=0,e.enemyBullets.length=0,e.telegraphs.length=0,e.stage.mode=t,e.stage.dailySeedDate=t==="daily"?n:void 0,e.stage.endlessLevel=1,e.stage.elapsed=0,e.stage.duration=t==="endless"?120:t==="campaign"?185:dr,e.stage.act=1,e.stage.actLabel=t==="daily"?`每日挑战 · ${n}`:t==="endless"?"无尽突防 · LV.1":Wi[0].label,e.stage.waveIndex=0,e.stage.scrollSpeed=Wi[0].scrollSpeed,e.stage.cloudSpeedMult=Wi[0].cloudSpeedMult,e.stage.midBossSpawned=!1,e.stage.midBossDefeated=!1,e.stage.bossSpawned=!1,e.stage.upgradeTriggersDone=0,e.stage.pendingUpgrade=!1,e.stage.stageCompleted=!1,e.stage.victorySequenceTimer=0,t==="daily"?e.showBanner(`每日挑战 · ${n}`,"全球同种子波次 · 刷新今日最高纪录！",2.6,"#f4b942"):t==="endless"&&e.showBanner("无尽突防模式","云海与熔炉交替 · 每次突防迎战旗舰",2.6,"#56dcf8"),e.boss.active=!1,e.boss.enemyId=null,e.boss.name="天穹母舰 · 苍穹裁决者",e.boss.subtitle="SKY ARBITER // FLAGSHIP CARRIER",e.boss.phase=1,e.boss.maxPhases=3,e.boss.hp=0,e.boss.maxHp=0,e.boss.warningActive=!1,e.boss.warningTimer=0,e.boss.phaseTransitionTimer=0,e.boss.turretsRemaining=0,e.boss.turretsTotal=0,e.boss.defeated=!1}update(e,t,n){if(e.phase!=="playing"||e.stage.stageCompleted)return;if(this.upgradeDelayTimer>0&&(this.upgradeDelayTimer-=t,this.upgradeDelayTimer<=0&&this.queuedUpgradeSlot>0&&(e.stage.upgradeTriggersDone<this.queuedUpgradeSlot&&(e.stage.upgradeTriggersDone=this.queuedUpgradeSlot,e.requestUpgradeChoice()),this.queuedUpgradeSlot=0)),SS(e,t,n),MS(e,t),B_(e,this.bossCtrl,t,n),e.stage.stageCompleted){if(e.stage.mode==="campaign"&&e.stage.sector===2)return;if(e.stage.stageCompleted=!1,e.stage.mode!=="daily"){this.advanceSector(e);return}}else if(this.bossCtrl.victoryStarted)return;if(e.stage.mode==="endless"||e.stage.mode==="daily"){this.updateEndlessOrDaily(e,t,n);return}if(this.checkSquadLeaderDefeat(e),this.checkMidBossState(e,t,n),!this.isTimelinePaused(e)){let a=t;const r=this.events[this.nextEventIndex];if(r&&e.enemies.length===0&&r.time-e.stage.elapsed>1){const o=t*2.25,l=r.time-.65-e.stage.elapsed;l>0&&(a=Math.max(t,Math.min(o,l)))}e.stage.elapsed=Math.min(dr,e.stage.elapsed+a),this.syncActState(e),this.dispatchDueEvents(e)}}jumpToStageTime(e,t){if(e.stage.mode==="endless"){e.stage.elapsed=Math.max(0,Math.min(120,t));return}const n=Math.max(0,Math.min(dr,t));for(e.enemies.length=0,e.enemyBullets.length=0,e.telegraphs.length=0,this.squadLeaderId=null,this.squadLeaderHandled=n>=100,this.midBossId=null,this.midBossRewardHandled=n>=150,this.midBossFightTimer=0,this.midBossMercyTransportSent=!1,this.upgradeDelayTimer=0,this.queuedUpgradeSlot=0,this.bossCtrl=vs(),e.stage.elapsed=n,e.stage.midBossSpawned=e.stage.sector===1&&n>=150,e.stage.midBossDefeated=e.stage.midBossSpawned,e.stage.bossSpawned=!1,e.stage.stageCompleted=!1,e.stage.victorySequenceTimer=0,e.stage.sector===1&&(e.stage.upgradeTriggersDone=n>=150?2:n>=100?1:0),e.boss.active=!1,e.boss.enemyId=null,e.boss.warningActive=!1,e.boss.defeated=!1,this.nextEventIndex=0;this.nextEventIndex<this.events.length&&this.events[this.nextEventIndex].time<n-.001;)this.nextEventIndex++;e.stage.waveIndex=this.nextEventIndex,this.syncActState(e),this.dispatchDueEvents(e)}spawnMidBossNow(e){this.jumpToStageTime(e,100)}spawnBossNow(e){this.jumpToStageTime(e,e.stage.sector===2?cr:185)}getDebugState(e){return{sector:e.stage.sector,endlessLevel:e.stage.endlessLevel,victorySequenceTimer:e.stage.victorySequenceTimer,elapsed:Number(e.stage.elapsed.toFixed(2)),act:e.stage.act,actLabel:e.stage.actLabel,nextEventIndex:this.nextEventIndex,totalEvents:this.events.length,timelinePaused:this.isTimelinePaused(e),midBossSpawned:e.stage.midBossSpawned,midBossDefeated:e.stage.midBossDefeated,bossSpawned:e.stage.bossSpawned,upgradeTriggersDone:e.stage.upgradeTriggersDone,squadLeaderActive:this.squadLeaderId!==null&&e.enemies.some(t=>t.id===this.squadLeaderId)}}isTimelinePaused(e){return!!(e.stage.midBossSpawned&&!e.stage.midBossDefeated||e.stage.bossSpawned)}advanceSector(e){const t=e.stage,n=t.mode==="endless";t.sector=t.sector===1?2:1,this.events=t.sector===2?this.foundryEvents:this.skyEvents,this.nextEventIndex=0,this.bossCtrl=vs(),e.enemies.length=e.enemyBullets.length=e.telegraphs.length=0,e.playerBullets.length=0,t.elapsed=t.bgOffset=t.waveIndex=0,t.duration=n?120:cr,t.bossSpawned=t.midBossSpawned=t.midBossDefeated=!1,e.boss.defeated=!1,n?(this.endlessBossEnemyId=null,this.endlessWaveTimer=2.6,this.endlessUpgradeTimer=48,t.endlessLevel=this.endlessLastBossLevel+1,t.upgradeTriggersDone++,e.requestUpgradeChoice(),t.actLabel=`无尽突防 · LV.${t.endlessLevel}`):this.syncActState(e),e.showBanner(t.sector===2?"STG 02 · 熔岩工业基地":"STG 01 · 云海突防",t.sector===2?"注意两翼交叉火力":"新一轮突防 · 敌军强化",2.6,"#ffae52")}syncActState(e){if(e.stage.sector===2){const n=e.stage.elapsed;e.stage.act=n>=cr?5:n>=117?4:n>=86?3:n>=42?2:1,e.stage.actLabel=["熔岩工业基地","炉区封锁","钢铁防线","最后补给","赤焰熔心"][e.stage.act-1],e.stage.scrollSpeed=0,e.stage.cloudSpeedMult=.32;return}const t=G_(e.stage.elapsed);e.stage.act=t.act,e.stage.actLabel=t.label,e.stage.scrollSpeed=t.scrollSpeed,e.stage.cloudSpeedMult=t.cloudSpeedMult}dispatchDueEvents(e){for(;this.nextEventIndex<this.events.length;){const t=this.events[this.nextEventIndex];if(t.time>e.stage.elapsed||(this.nextEventIndex++,e.stage.waveIndex=this.nextEventIndex,t.run(e,this),this.isTimelinePaused(e)))break}}checkSquadLeaderDefeat(e){if(this.squadLeaderHandled||this.squadLeaderId===null)return;e.enemies.some(n=>n.id===this.squadLeaderId&&n.hp>0)||(this.squadLeaderHandled=!0,this.squadLeaderId=null,e.spawnText(H*.5,220,"精英小队长击破 · 解锁战术强化!","#34f59a",19,!0),e.stage.upgradeTriggersDone<2&&(this.queuedUpgradeSlot=2,this.upgradeDelayTimer=.65))}checkMidBossState(e,t,n){if(!e.stage.midBossSpawned||this.midBossRewardHandled)return;if(this.midBossId!==null&&e.enemies.some(r=>r.id===this.midBossId&&r.hp>0)&&!e.stage.midBossDefeated){this.midBossFightTimer+=t,!this.midBossMercyTransportSent&&this.midBossFightTimer>=16&&e.player.hp<=1&&(this.midBossMercyTransportSent=!0,ai(e,{fromRight:e.player.x<H*.5,cruiseY:265,guaranteedDrops:["heal","shield","energy","score_gem","score_gem","score_gem"]}),e.spawnText(H*.5,255,"友军支援补给舰切入战场!","#ffd76a",15,!0));return}this.midBossRewardHandled=!0,this.midBossId=null,e.stage.midBossDefeated=!0,e.stage.bossSpawned||(e.boss.active=!1,e.boss.enemyId=null,e.boss.warningActive=!1,e.boss.turretsRemaining=0),Nr(e,n,3);const a=160;e.player.energy=Math.min(e.player.maxEnergy,e.player.energy+a),e.addShake(11,.38),e.addFlash("#34f59a",.25),e.showBanner("雷霆级巡洋舰击破！","能量大幅充能 · 即将开启第 2 次战术三选一",2.4,"#34f59a"),e.spawnText(e.player.x,e.player.y-44,`能量 +${a}!`,"#38e8ff",18,!0);for(let r=0;r<3;r++)li(e,"score_gem",H*.5+(r-1)*58,185,{vx:(r-1)*85,vy:-60,value:900,forceMagnet:!0});if(e.stage.upgradeTriggersDone<3&&(this.queuedUpgradeSlot=3,this.upgradeDelayTimer=.95),e.stage.elapsed<150)for(e.stage.elapsed=150,this.syncActState(e);this.nextEventIndex<this.events.length&&this.events[this.nextEventIndex].time<150;)this.nextEventIndex++}buildTimeline(){return[{time:.4,tag:"act1_intro",run:e=>{e.showBanner("ACT I · 云海突防","敌方先遣拦截编队切入空域 — 准备迎敌！",2.4,"#38e8ff")}},{time:1.5,tag:"act1_v_warmup",run:e=>{Wn(e,H*.5,5,68,32,void 0,!0,195)}},{time:9,tag:"act1_wave_left_powerup",run:e=>{ys(e,165,5,56,"power_up",!0,120)}},{time:16.5,tag:"act1_first_gunship_wingman",run:e=>{si(e,H*.5,-55,{targetY:162,cruiseAmp:78,guaranteedDrops:["wingman","score_gem","score_gem"]}),Wn(e,130,3,52,28,void 0,!0,215),Wn(e,H-130,3,52,28,void 0,!0,215)}},{time:26,tag:"act1_wave_right_laser_swap",run:e=>{ys(e,H-165,5,-56,"weapon_laser",!0,125),Wn(e,155,3,56,30,"energy",!0,185)}},{time:34,tag:"act1_twin_gunships",run:e=>{si(e,148,-55,{targetY:170,cruiseAmp:46,guaranteedDrops:["energy","score_gem","score_gem"]}),si(e,H-148,-55,{targetY:170,cruiseAmp:46,guaranteedDrops:["score_gem","score_gem"]}),Wn(e,H*.5,3,62,28,void 0,!0,225)}},{time:40.5,tag:"act1_interceptor_preview",run:e=>{Vn(e,145,-45,{hoverY:148}),Vn(e,H-145,-45,{hoverY:148}),Wn(e,H*.5,3,60,28,"energy",!0,200)}},{time:43.5,tag:"act1_early_upgrade_choice",run:e=>{e.stage.upgradeTriggersDone<1&&(e.stage.upgradeTriggersDone=1,e.requestUpgradeChoice())}},{time:45,tag:"act2_banner",run:e=>{e.showBanner("ACT II · 编队突击","注意红虚线预警 — 激光无人机与俯冲机切入战区！",2.5,"#ff4d9e")}},{time:47,tag:"act2_laser_intro",run:e=>{wi(e,130,-55,{targetX:130,targetY:168,guaranteedDrops:["energy","score_gem","score_gem"]}),wi(e,H-130,-55,{targetX:H-130,targetY:168,guaranteedDrops:["score_gem","score_gem"]}),ys(e,H*.5,5,62,void 0,!0,128)}},{time:55.5,tag:"act2_dive_and_gunship_lv3",run:e=>{si(e,H*.5,-60,{targetY:158,cruiseAmp:92,guaranteedDrops:["power_up","score_gem","score_gem"]}),Vn(e,96,-45,{hoverY:142}),Vn(e,H*.5,-80,{hoverY:196}),Vn(e,H-96,-45,{hoverY:142})}},{time:64,tag:"act2_mid_supply_missile",run:e=>{ai(e,{fromRight:!1,cruiseY:198,guaranteedDrops:["weapon_missile",e.player.hp<=1?"heal":"energy","score_gem","score_gem","score_gem"]}),ys(e,135,4,48,void 0,!0,120),ys(e,H-135,4,-48,"energy",!0,120)}},{time:73,tag:"act2_combined_assault_wingman2",run:e=>{si(e,152,-60,{targetY:182,cruiseAmp:42,guaranteedDrops:["energy","score_gem","score_gem"]}),si(e,H-152,-60,{targetY:182,cruiseAmp:42,guaranteedDrops:["wingman","score_gem","score_gem"]}),wi(e,84,-80,{targetX:84,targetY:132}),wi(e,H-84,-80,{targetX:H-84,targetY:132})}},{time:81.5,tag:"act2_rush_wave",run:e=>{Wn(e,H*.5,5,62,30,"weapon_plasma",!0,195),ia(e,H*.5,-62,{targetY:176,guaranteedDrops:["energy","score_gem"]}),Vn(e,118,-55,{hoverY:158}),Vn(e,H-118,-55,{hoverY:158})}},{time:89,tag:"act2_squad_leader",run:(e,t)=>{const n=si(e,H*.5,-68,{targetY:175,cruiseAmp:108,isSquadLeader:!0,guaranteedDrops:["energy","score_gem","score_gem"]});t.squadLeaderId=n.id,t.squadLeaderHandled=!1,wi(e,102,-55,{targetX:102,targetY:142}),wi(e,H-102,-55,{targetX:H-102,targetY:142}),e.showBanner("精英小队长来袭","击破中央重装旗舰解锁「战术三选一」！",2.4,"#ff6b3d")}},{time:100,tag:"act3_midboss_cruiser",run:(e,t)=>{e.stage.upgradeTriggersDone<2&&t.queuedUpgradeSlot===0&&(e.stage.upgradeTriggersDone=2,e.requestUpgradeChoice());const n=Ad(e);t.midBossId=n.id,t.midBossRewardHandled=!1,t.midBossFightTimer=0,t.midBossMercyTransportSent=!1}},{time:150,tag:"act4_bonus_banner",run:e=>{e.showBanner("ACT IV · 黄金补给狂欢","拦截金色运输编队 — 武装升满迎战终极母舰！",2.6,"#34f59a")}},{time:151.5,tag:"act4_gold_pair_lv5",run:e=>{ai(e,{fromRight:!1,cruiseY:170,guaranteedDrops:["power_up","energy","score_gem","score_gem","score_gem"]}),ai(e,{fromRight:!0,cruiseY:245,guaranteedDrops:["heal","shield","score_gem","score_gem","score_gem"]})}},{time:159,tag:"act4_combo_scouts_wingman4",run:e=>{Wn(e,160,4,52,26,void 0,!1,185),Wn(e,H-160,4,52,26,void 0,!1,185),ai(e,{fromRight:!1,cruiseY:200,guaranteedDrops:["wingman","energy","score_gem","score_gem","score_gem"]})}},{time:167,tag:"act4_gold_pair_2",run:e=>{ai(e,{fromRight:!0,cruiseY:168,guaranteedDrops:["energy","score_gem","score_gem","score_gem"]}),$n(e,148,-52,{targetY:175,guaranteedDrops:["energy"]}),$n(e,H-148,-52,{targetY:175}),Gl(e,H*.5,-48)}},{time:173.5,tag:"act4_preboss_care_package",run:e=>{ai(e,{fromRight:e.player.x<H*.5,cruiseY:205,guaranteedDrops:["heal","shield","energy","energy","score_gem","score_gem","score_gem"]})}},{time:178.5,tag:"act4_preboss_final_upgrade",run:e=>{e.stage.upgradeTriggersDone<4&&(e.stage.upgradeTriggersDone=4,e.requestUpgradeChoice())}},{time:180.5,tag:"act4_calm_before_storm",run:e=>{e.showBanner("高能反应逼近","检测到超巨型母舰信号正在突破云层…",2.6,"#ff4d9e")}},{time:185,tag:"act5_final_boss",run:(e,t)=>{Ko(e,t.bossCtrl)}}]}updateEndlessOrDaily(e,t,n){const i=e.stage.mode==="endless";if(i&&this.endlessBossEnemyId!==null)return;e.stage.elapsed+=t;const a=i?this.endlessLastBossLevel+1+Math.min(2,Math.floor(e.stage.elapsed/60)):1+Math.floor(e.stage.elapsed/60);a>e.stage.endlessLevel&&(e.stage.endlessLevel=a,e.showBanner(`THREAT LV.${a} · 敌军强化`,e.stage.mode==="daily"?`每日挑战 ${e.stage.dailySeedDate??""} · 强度温和提升`:"无尽突防 · 火力与密集度小幅升级",2.3,"#f4b942"));const r=e.stage.endlessLevel;if(e.stage.act=Math.min(5,Math.max(1,(r-1)%5+1)),e.stage.actLabel=e.stage.mode==="daily"?`每日挑战 · LV.${r}`:`无尽突防 · LV.${r}`,e.stage.scrollSpeed=128+Math.min(60,(r-1)*8),e.stage.cloudSpeedMult=1+Math.min(.45,(r-1)*.06),e.stage.sector===2&&(e.stage.scrollSpeed=0,e.stage.cloudSpeedMult=.32),this.endlessBossEnemyId!==null){e.enemies.some(c=>c.id===this.endlessBossEnemyId&&c.hp>0)||(this.bossCtrl=vs(),this.endlessBossEnemyId=null,e.boss.active=!1,e.boss.enemyId=null,e.boss.defeated=!1,e.stage.bossSpawned=!1,e.stage.midBossSpawned=!1,e.stage.midBossDefeated=!1,Nr(e,n,4),e.showBanner(`LV.${r} BOSS 击破！`,"进入新一轮战术三选一强化",2.4,"#34f59a"),e.stage.upgradeTriggersDone+=1,e.requestUpgradeChoice(),this.endlessWaveTimer=2.6);return}if(this.endlessUpgradeTimer-=t,this.endlessUpgradeTimer<=0&&e.enemies.length<=8){this.endlessUpgradeTimer=48,e.stage.upgradeTriggersDone+=1,e.requestUpgradeChoice();return}if(r>=3&&r%3===0&&this.endlessLastBossLevel<r){this.endlessLastBossLevel=r;const l=i?Math.min(1.65,1+(r-3)*.045):1+(r-3)*.14;if(i||this.rng()<.45){this.bossCtrl=vs();const h=Ko(e,this.bossCtrl);h.maxHp=Math.round(h.maxHp*.78*l),h.hp=h.maxHp,e.boss.maxHp=h.maxHp,e.boss.hp=h.hp,i||(e.boss.name=`无尽旗舰 · 裁决者 Mk.${Math.floor(r/3)}`),this.endlessBossEnemyId=h.id}else{const h=Ad(e);h.maxHp=Math.round(h.maxHp*l),h.hp=h.maxHp,e.boss.maxHp=h.maxHp,e.boss.hp=h.hp,e.boss.name=`雷霆巡洋舰 · 强化型 Mk.${Math.floor(r/3)}`,this.endlessBossEnemyId=h.id}return}const o=e.enemies.length===0?2.2:1;if(this.endlessWaveTimer-=t*o,this.endlessWaveTimer<=0){this.spawnEndlessWave(e,r);const l=Math.max(3.6,6.2-(r-1)*.35);this.endlessWaveTimer=l+this.rng()*1.4}}spawnEndlessWave(e,t){this.endlessWaveCount+=1,e.stage.waveIndex=this.endlessWaveCount;const n=e.stage.mode==="endless"?Math.min(1.55,1+(t-1)*.05):1+(t-1)*.15,i=this.rng(),a=this.endlessWaveCount%4===1?"power_up":this.endlessWaveCount%4===3?"wingman":"energy";if(e.stage.sector===2){const r=this.rng()<.5?-1:1,o=i<.24?"cross":i<.5?"escort":i<.7?"battery":i<.9?"shield":"supply";Gd(e,o,r,a);return}if(i<.2){const r=130+this.rng()*(H-260);Wn(e,r,5,62,28,a,!0,188),Vn(e,110+this.rng()*120,-52,{hoverY:145}),Vn(e,H-110-this.rng()*120,-52,{hoverY:145})}else if(i<.4)ia(e,H*.5,-58,{targetY:182,hpScale:n,guaranteedDrops:[a,"score_gem"]}),wi(e,110,-64,{targetX:110,targetY:145}),wi(e,H-110,-64,{targetX:H-110,targetY:145});else if(i<.6)$n(e,145,-52,{targetY:175,hpScale:n,guaranteedDrops:[a]}),$n(e,H-145,-52,{targetY:175,hpScale:n}),ys(e,H*.5,4,65,"energy",!0,125);else if(i<.8){si(e,135+this.rng()*(H-270),-58,{targetY:165,cruiseAmp:70,guaranteedDrops:[a,"score_gem"]});const r=Math.min(4,2+Math.floor(t/2));for(let o=0;o<r;o++)Gl(e,88+o/Math.max(1,r-1)*(H-176),-45-o*36,{hpScale:n})}else ai(e,{fromRight:this.rng()<.5,cruiseY:185,guaranteedDrops:[e.player.hp<e.player.maxHp?"heal":a??"energy","shield","score_gem","score_gem"]}),ia(e,140,-56,{targetY:170,hpScale:n}),$n(e,H-140,-56,{targetY:170,hpScale:n})}}const Jn={playerName:"neon_sky_player_name_v1",leaderboard:"neon_sky_leaderboard_v1",muted:"neon_sky_muted_v1",soundHintSeen:"neon_sky_sound_hint_seen_v1",tutorialDone:"neon_sky_tutorial_done_v1"},of={plasma:"等离子双束",laser:"极光穿透激光",missile:"追踪蜂群导弹"},H_={chain_lightning:{name:"连锁电弧",color:"#38e8ff"},magnet_convert:{name:"磁力转晶",color:"#4dffb8"},kill_shield:{name:"击杀充盾",color:"#61d4ff"},energy_boost:{name:"高能回充",color:"#ffd15c"},extra_wingmen:{name:"双翼僚机",color:"#56ffa8"},overclock_fire:{name:"超频射速",color:"#ff70c8"},emp_nova:{name:"超载 EMP",color:"#38e8ff"},armor_repair:{name:"装甲抢修",color:"#74ff9e"},graze_surge:{name:"擦弹狂潮",color:"#ffcf5c"},missile_salvo:{name:"导弹齐射",color:"#ff9650"},pierce_rounds:{name:"穿甲光弹",color:"#38bdf8"},cryo_field:{name:"寒霜力场",color:"#7dd3fc"},drone_overdrive:{name:"浮游超频",color:"#a78bfa"},vampiric_core:{name:"纳米汲取",color:"#34d399"}},lf=new Set(["B","A","S","SS","SSS"]);function Us(s){return s.replace(/[\u0000-\u001F\u007F<>]/g,"").trim().slice(0,14)||"王牌飞行员"}function W_(s){let e="";for(let t=0;t<s.length;t++)e+=String.fromCharCode(s[t]);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function V_(s){if(!s||s.length>512||!/^[A-Za-z0-9\-_+/=]+$/.test(s))return null;const e=s.replace(/-/g,"+").replace(/_/g,"/").replace(/=+$/g,""),t=e+"=".repeat((4-e.length%4)%4);try{const n=atob(t),i=new Uint8Array(n.length);for(let a=0;a<n.length;a++)i[a]=n.charCodeAt(a);return i}catch{return null}}function X_(s){const e=Us(s.name),t=Math.max(0,Math.min(99999999,Math.floor(Number(s.score)||0))),n={n:e,s:t};s.rank&&lf.has(s.rank)&&(n.r=s.rank),s.title&&(n.t=s.title.replace(/[\u0000-\u001F\u007F<>]/g,"").trim().slice(0,16)),s.mode&&(s.mode==="campaign"||s.mode==="endless"||s.mode==="daily")&&(n.m=s.mode),s.dailyDate&&(n.d=s.dailyDate.slice(0,12));const i=JSON.stringify(n),a=new TextEncoder().encode(i);return W_(a)}function Zo(s){try{const e=V_(s.trim());if(!e)return null;const t=new TextDecoder().decode(e),n=JSON.parse(t);if(!n||typeof n!="object")return null;const i=n,a=i.n??i.name,r=i.s??i.score,o=i.r??i.rank,l=i.t??i.title,c=typeof a=="string"?a:"",h=typeof r=="number"?r:Number(r);if(!Number.isFinite(h)||h<0||h>99999999)return null;const d={name:Us(c),score:Math.floor(h)};typeof o=="string"&&lf.has(o)&&(d.rank=o),typeof l=="string"&&l.trim()&&(d.title=l.replace(/[\u0000-\u001F\u007F<>]/g,"").trim().slice(0,16));const u=i.m??i.mode;(u==="campaign"||u==="endless"||u==="daily")&&(d.mode=u);const f=i.d??i.dailyDate;return typeof f=="string"&&f.trim()&&(d.dailyDate=f.trim().slice(0,12)),d}catch{return null}}function Wd(){if(typeof window>"u")return null;try{const s=window.location.hash.replace(/^#/,"");if(s){const i=new URLSearchParams(s).get("challenge");if(i){const a=Zo(i);if(a)return a}if(s.startsWith("challenge=")){const a=Zo(decodeURIComponent(s.slice(10)));if(a)return a}}const t=new URLSearchParams(window.location.search).get("challenge");if(t)return Zo(t)}catch{return null}return null}function Y_(s){const e=X_(s);return typeof window>"u"?`#challenge=${e}`:`${window.location.href.split("#")[0]}#challenge=${e}`}async function q_(s){if(typeof navigator<"u"&&navigator.clipboard?.writeText)try{return await navigator.clipboard.writeText(s),!0}catch{}if(typeof document>"u")return!1;try{const e=document.createElement("textarea");e.value=s,e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none",document.body.appendChild(e),e.select();const t=document.execCommand("copy");return document.body.removeChild(e),t}catch{return!1}}async function $_(s){const e=Y_(s),t=`【霓虹天穹 · 午休挑战】我打出了 ${Math.floor(s.score).toLocaleString("en-US")} 分${s.rank?`（${s.rank} 级）`:""}，不服来战！👉 ${e}`,n=await q_(t);return{ok:n,url:e,message:n?"挑战链接已复制，发给同事约战吧！":"复制受限，已生成挑战链接"}}function Jr(s,e){const t=Math.max(0,Math.floor(s.score)),n=s.stageCleared,i=s.noDamage&&s.damageTaken===0,a=s.bulletsCleared,r=s.maxCombo;let o=0;n&&(o+=46),o+=Math.min(34,t/18e4*34),o+=Math.min(12,a/260*12),o+=Math.min(10,r/90*10),i&&n?o+=18:s.damageTaken<=1&&n&&(o+=6);let l="B";n&&(i||o>=88||t>=185e3)?l="SSS":n&&(o>=72||t>=125e3)?l="SS":n||o>=52||t>=85e3?l="S":o>=30||t>=4e4?l="A":l="B";const c=!!(e&&t>e.score);let h="天穹突防新星",d="手感已热，再来一局冲上 SSS！";return n&&i?(h="零伤云端幽灵",d="弹幕如雨，片叶不沾身！"):c&&(l==="SSS"||l==="SS")?(h="午休晒分终结者",d=`正面超越 ${e?.name??"好友"}，今天工位你最稳！`):a>=260&&s.skillsUsed>=5?(h="轨道光柱之神",d="一炮清屏，弹幕在光柱面前不值一提！"):a>=180?(h="弹幕粉碎机",d="把漫天敌弹全炼成高分水晶！"):n&&l==="SSS"?(h="午休摸鱼王牌",d="两大战区全线突破，拿下 SSS！"):r>=85?(h="连击永动机",d="火力不停，倍率狂飙！"):n&&s.dominantWeapon==="laser"?(h="极光切割大师",d="笔直光束洞穿苍穹防线！"):n&&s.dominantWeapon==="missile"?(h="饱和火力狂魔",d="锁定即正义，追踪蜂群全屏洗地！"):n?(h="午休摸鱼王牌",d="双关突破，熔炉要塞已摧毁！"):t>=7e4?(h="天穹突防新星",d="差一点就能掀翻旗舰，换套强化再冲！"):t>=3e4?(h="咖啡因过载机师",d="热身完毕，善用 EMP 消弹就能反杀！"):(h="霓虹试飞员",d="单手微操+擦弹攒能量，下一局起飞！"),{rank:l,title:h,tagline:d}}function cf(s){const e=Math.max(0,Math.floor(s)),t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function ql(){if(typeof window>"u")return"王牌飞行员";try{const s=window.localStorage.getItem(Jn.playerName);return s?Us(s):"王牌飞行员"}catch{return"王牌飞行员"}}function Jo(s){const e=Us(s);if(typeof window<"u")try{window.localStorage.setItem(Jn.playerName,e)}catch{}return e}function K_(){if(typeof window>"u")return!1;try{return window.localStorage.getItem(Jn.muted)==="1"}catch{return!1}}function hf(s){if(!(typeof window>"u"))try{window.localStorage.setItem(Jn.muted,s?"1":"0")}catch{}}function Z_(){if(typeof window>"u")return!0;try{return window.localStorage.getItem(Jn.soundHintSeen)==="1"}catch{return!0}}function J_(s){if(!(typeof window>"u"))try{window.localStorage.setItem(Jn.soundHintSeen,s?"1":"0")}catch{}}function Q_(){if(typeof window>"u")return!0;try{return window.localStorage.getItem(Jn.tutorialDone)==="1"}catch{return!0}}function j_(s){if(!(typeof window>"u"))try{window.localStorage.setItem(Jn.tutorialDone,s?"1":"0")}catch{}}function e2(s,e,t){const n=Math.max(0,Math.floor(s)),i=t>0&&n>t;let a;if(t<=0)a=`首局个人纪录确立：${n.toLocaleString("en-US")} PTS`;else if(i)a=`★ 刷新个人最好成绩！超越旧纪录 +${(n-t).toLocaleString("en-US")} PTS`;else{const h=Math.max(1,t-n+1);a=`距个人最好成绩 (${t.toLocaleString("en-US")}) 还差 ${h.toLocaleString("en-US")} 分`}const r=[{rank:"A",target:4e4},{rank:"S",target:85e3},{rank:"SS",target:125e3},{rank:"SSS",target:185e3}],o=["B","A","S","SS","SSS"],l=o.indexOf(e);let c;if(e==="SSS")c="★ 已登顶最高王牌评级 SSS！";else{const h=r.find(d=>o.indexOf(d.rank)>l);if(!h)c="★ 已登顶最高王牌评级 SSS！";else{const d=Math.max(1,h.target-n);c=n>=h.target?`通关战役或维持连击即可晋升 ${h.rank} 评级`:`距下一档 ${h.rank} 评级还差 ${d.toLocaleString("en-US")} 分`}}return{pbText:a,pbBroken:i,nextRankText:c}}function $l(){if(typeof window>"u")return[];try{const s=window.localStorage.getItem(Jn.leaderboard);if(!s)return[];const e=JSON.parse(s);return Array.isArray(e)?e.filter(t=>{if(!t||typeof t!="object")return!1;const n=t;return typeof n.name=="string"&&typeof n.score=="number"&&Number.isFinite(n.score)}).sort((t,n)=>n.score-t.score).slice(0,5):[]}catch{return[]}}function t2(s){const e=new Date,t=`${e.getMonth()+1}/${e.getDate()} ${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`,n={...s,name:Us(s.name),score:Math.max(0,Math.floor(s.score)),id:`${Date.now()}_${Math.random().toString(36).slice(2,7)}`,date:t},i=[...$l(),n].sort((a,r)=>r.score-a.score).slice(0,5);if(typeof window<"u")try{window.localStorage.setItem(Jn.leaderboard,JSON.stringify(i))}catch{}return i}const n2={SSS:{primary:"#ffe08a",secondary:"#f4b942",soft:"rgba(244, 185, 66, 0.14)",line:"rgba(244, 185, 66, 0.72)"},SS:{primary:"#d4beff",secondary:"#968cff",soft:"rgba(180, 140, 255, 0.14)",line:"rgba(180, 140, 255, 0.68)"},S:{primary:"#86e8ff",secondary:"#56dcf8",soft:"rgba(86, 220, 248, 0.14)",line:"rgba(86, 220, 248, 0.68)"},A:{primary:"#9ad8ff",secondary:"#42e6ad",soft:"rgba(74, 155, 232, 0.13)",line:"rgba(130, 184, 224, 0.6)"},B:{primary:"#86f2ca",secondary:"#56dcf8",soft:"rgba(66, 230, 173, 0.12)",line:"rgba(66, 230, 173, 0.54)"}};function Ti(s,e,t,n,i,a){const r=Math.min(a,n*.45,i*.45);s.beginPath(),s.moveTo(e+r,t),s.lineTo(e+n,t),s.lineTo(e+n,t+i-r),s.lineTo(e+n-r,t+i),s.lineTo(e,t+i),s.lineTo(e,t+r),s.closePath()}function Vd(s,e,t,n){const i=n*.4142;s.beginPath(),s.moveTo(e-i,t-n),s.lineTo(e+i,t-n),s.lineTo(e+n,t-i),s.lineTo(e+n,t+i),s.lineTo(e+i,t+n),s.lineTo(e-i,t+n),s.lineTo(e-n,t+i),s.lineTo(e-n,t-i),s.closePath()}function Xd(s,e,t,n,i,a,r,o){s.save(),s.strokeStyle=o,s.lineWidth=1.5,s.beginPath(),s.moveTo(e,t+a+r*.5),s.lineTo(e,t+a),s.lineTo(e+a,t),s.lineTo(e+a+r*.6,t),s.moveTo(e+n-r,t),s.lineTo(e+n,t),s.lineTo(e+n,t+r),s.moveTo(e,t+i-r),s.lineTo(e,t+i),s.lineTo(e+r,t+i),s.moveTo(e+n,t+i-a-r*.5),s.lineTo(e+n,t+i-a),s.lineTo(e+n-a,t+i),s.lineTo(e+n-a-r*.6,t+i),s.stroke(),s.restore()}function i2(s){const n=document.createElement("canvas");n.width=640,n.height=860;const i=n.getContext("2d");if(!i)return n;const a=Jr(s.stats,s.challenge),r=s.stats.rank||a.rank,o=s.stats.title||a.title,l=n2[r],c=Us(s.playerName),h=Math.max(0,Math.floor(s.stats.score)).toLocaleString("en-US"),d=i.createLinearGradient(0,0,640,860);d.addColorStop(0,"#040810"),d.addColorStop(.5,"#091321"),d.addColorStop(1,"#050912"),i.fillStyle=d,i.fillRect(0,0,640,860);const u=i.createRadialGradient(640*.5,224,16,640*.5,224,260);u.addColorStop(0,l.soft),u.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=u,i.fillRect(0,0,640,860);const f=i.createRadialGradient(640*.18,760,10,640*.18,760,220);f.addColorStop(0,"rgba(86, 220, 248, 0.08)"),f.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=f,i.fillRect(0,0,640,860),i.strokeStyle="rgba(130, 184, 224, 0.045)",i.lineWidth=1;for(let O=0;O<=640;O+=32)i.beginPath(),i.moveTo(O+.5,0),i.lineTo(O+.5,860),i.stroke();for(let O=0;O<=860;O+=32)i.beginPath(),i.moveTo(0,O+.5),i.lineTo(640,O+.5),i.stroke();Ti(i,22,22,596,816,18),i.strokeStyle="rgba(130, 184, 224, 0.34)",i.lineWidth=1,i.stroke(),Xd(i,22,22,596,816,18,20,l.line),i.fillStyle="rgba(130, 184, 224, 0.28)";for(let O=80;O<=560;O+=16){const Y=O%64===0?5:2.5;i.fillRect(O,22,1,Y),i.fillRect(O,838-Y,1,Y)}i.fillStyle="#56dcf8",i.fillRect(48,49,6,6),i.font='700 12px "JetBrains Mono", ui-monospace, monospace',i.textAlign="left",i.textBaseline="top",i.fillStyle="#56dcf8",i.fillText("NEON SKY // TACTICAL FLIGHT DEBRIEF",62,46);const p=s.stats.stageCleared?"STAGE CLEAR":"MISSION REPORT";i.font='800 11px "JetBrains Mono", ui-monospace, monospace';const v=i.measureText(p).width+20;Ti(i,592-v,41,v,23,5),i.fillStyle=s.stats.stageCleared?"rgba(66, 230, 173, 0.14)":"rgba(255, 82, 108, 0.14)",i.fill(),i.strokeStyle=s.stats.stageCleared?"rgba(66, 230, 173, 0.72)":"rgba(255, 82, 108, 0.72)",i.lineWidth=1,i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle=s.stats.stageCleared?"#8efad0":"#ff9eb0",i.fillText(p,592-v*.5,53);const m=i.createLinearGradient(48,72,440,108);m.addColorStop(0,"#f8fbff"),m.addColorStop(.65,"#d5e8f7"),m.addColorStop(1,"#7cdcf5"),i.font='900 31px "PingFang SC", "Microsoft YaHei", sans-serif',i.textAlign="left",i.textBaseline="top",i.fillStyle=m,i.fillText("霓虹天穹 · 苍穹截击",48,70),i.fillStyle="rgba(130, 184, 224, 0.2)",i.fillRect(48,114,544,1);const g=640*.5,M=216;i.save(),i.strokeStyle="rgba(130, 184, 224, 0.22)",i.lineWidth=1,i.beginPath(),i.arc(g,M,84,0,Math.PI*2),i.stroke(),i.strokeStyle=l.line,i.lineWidth=1;for(let O=0;O<24;O++){const Y=O*Math.PI/12,Q=O%6===0?75:O%3===0?78:80.5;i.beginPath(),i.moveTo(g+Math.cos(Y)*Q,M+Math.sin(Y)*Q),i.lineTo(g+Math.cos(Y)*84,M+Math.sin(Y)*84),i.stroke()}i.strokeStyle="rgba(130, 184, 224, 0.2)",i.beginPath(),i.moveTo(g-142,M),i.lineTo(g-94,M),i.moveTo(g+94,M),i.lineTo(g+142,M),i.stroke(),i.restore(),Vd(i,g,M,64);const b=i.createLinearGradient(g-60,M-60,g+60,M+60);b.addColorStop(0,"rgba(16, 26, 44, 0.96)"),b.addColorStop(1,"rgba(6, 11, 20, 0.98)"),i.fillStyle=b,i.fill(),i.lineWidth=1.5,i.strokeStyle=l.primary,i.stroke(),Vd(i,g,M,56),i.lineWidth=1,i.strokeStyle="rgba(238, 245, 251, 0.16)",i.stroke();const _=i.createLinearGradient(g-44,M-34,g+44,M+34);_.addColorStop(0,"#ffffff"),_.addColorStop(.55,l.primary),_.addColorStop(1,l.secondary),i.font=r.length>=3?'900 48px "JetBrains Mono", ui-monospace, monospace':'900 60px "JetBrains Mono", ui-monospace, monospace',i.textAlign="center",i.textBaseline="middle",i.fillStyle=_,i.fillText(r,g,M+2),i.font='800 20px "PingFang SC", "Microsoft YaHei", sans-serif';const w=Math.max(220,i.measureText(`「${o}」`).width+44);Ti(i,g-w*.5,310,w,36,8),i.fillStyle=l.soft,i.fill(),i.strokeStyle=l.line,i.lineWidth=1,i.stroke(),i.fillStyle="#eef5fb",i.textAlign="center",i.textBaseline="middle",i.fillText(`「${o}」`,g,328.5),i.font='700 14.5px "JetBrains Mono", "PingFang SC", sans-serif',i.fillStyle="#9bb8d6";const E=s.stats.noDamage&&s.stats.stageCleared?`CALLSIGN · ${c}   //   ★ NO DAMAGE`:`CALLSIGN · ${c}`;i.fillText(E,g,368),Ti(i,48,392,544,88,12),i.fillStyle="rgba(6, 12, 22, 0.88)",i.fill(),i.strokeStyle="rgba(86, 220, 248, 0.38)",i.lineWidth=1,i.stroke(),Xd(i,48,392,544,88,12,12,"rgba(86, 220, 248, 0.72)"),i.font='700 11px "JetBrains Mono", ui-monospace, monospace',i.fillStyle="#56dcf8",i.textAlign="center",i.textBaseline="top",i.fillText("FINAL SCORE // TOTAL TELEMETRY",g,404),i.font='900 44px "JetBrains Mono", ui-monospace, monospace',i.fillStyle="#f2f7fc",i.fillText(h,g,422);let y=494;if(s.challenge){const O=Math.floor(s.stats.score)-s.challenge.score,Y=O>0,Q=Y?`★ TARGET CLEAR · 已击败 ${s.challenge.name}（领先 +${O.toLocaleString("en-US")}）`:`◆ TARGET · ${s.challenge.name}（还差 ${(Math.abs(O)+1).toLocaleString("en-US")} 反超）`;Ti(i,48,y,544,34,8),i.fillStyle=Y?"rgba(12, 42, 32, 0.84)":"rgba(34, 24, 10, 0.82)",i.fill(),i.strokeStyle=Y?"rgba(66, 230, 173, 0.72)":"rgba(244, 185, 66, 0.68)",i.lineWidth=1,i.stroke(),i.font='700 13.5px "JetBrains Mono", "PingFang SC", sans-serif',i.fillStyle=Y?"#9cffd8":"#ffe6a8",i.textAlign="center",i.textBaseline="middle",i.fillText(Q,g,y+17.5),y+=44}const S=[{label:"MAX COMBO // 最高连击",value:`×${s.stats.maxCombo}`,color:"#f4b942"},{label:"CLEARED // 弹幕消除",value:`${s.stats.bulletsCleared.toLocaleString("en-US")}`,color:"#56dcf8"},{label:"SORTIE TIME // 用时",value:cf(s.stats.elapsedTime),color:"#eef5fb"},{label:"ARMAMENT // 主力武装",value:of[s.stats.dominantWeapon],color:"#c9b2ff"}],P=12,C=(544-P)/2,D=62;S.forEach((O,Y)=>{const Q=Y%2,pe=Math.floor(Y/2),xe=48+Q*(C+P),$=y+pe*(D+10);Ti(i,xe,$,C,D,8),i.fillStyle="rgba(7, 13, 24, 0.86)",i.fill(),i.strokeStyle="rgba(130, 184, 224, 0.24)",i.lineWidth=1,i.stroke(),i.fillStyle=O.color,i.fillRect(xe+1,$+9,2,D-12),i.font='700 10.5px "JetBrains Mono", "PingFang SC", sans-serif',i.textAlign="left",i.textBaseline="top",i.fillStyle="#718da8",i.fillText(O.label,xe+14,$+10),i.font='800 20px "JetBrains Mono", "PingFang SC", sans-serif',i.fillStyle=O.color,i.fillText(O.value,xe+14,$+30)}),y+=D*2+22;const L=800;i.font='700 11px "JetBrains Mono", "PingFang SC", sans-serif',i.textAlign="left",i.textBaseline="top",i.fillStyle="#7d98b5",i.fillText("TACTICAL LOADOUT // 本局强力构筑",48,y);const F=[];for(const O of s.stats.chosenUpgrades)F.includes(O)||F.push(O);const I=F.slice(0,6);let T=48,N=y+22;if(I.length===0)Ti(i,T,N,184,26,5),i.fillStyle="rgba(86, 220, 248, 0.1)",i.fill(),i.strokeStyle="rgba(86, 220, 248, 0.42)",i.lineWidth=1,i.stroke(),i.font='700 12.5px "PingFang SC", "Microsoft YaHei", sans-serif',i.fillStyle="#c4ecfa",i.textBaseline="middle",i.fillText("◆ 纯粹街机裸装突防",T+12,N+13.5);else{i.font='700 12.5px "PingFang SC", "Microsoft YaHei", sans-serif',i.textBaseline="middle";for(const O of I){const Y=H_[O]??{name:O,color:"#56dcf8"},Q=s.stats.chosenUpgrades.filter($=>$===O).length,pe=Q>1?`◆ ${Y.name} ×${Q}`:`◆ ${Y.name}`,xe=i.measureText(pe).width+22;if(T+xe>592&&(T=48,N+=32),N+26>L-14)break;Ti(i,T,N,xe,26,5),i.fillStyle="rgba(8, 16, 28, 0.92)",i.fill(),i.strokeStyle=Y.color,i.lineWidth=1,i.stroke(),i.fillStyle="#eef5fb",i.fillText(pe,T+11,N+13.5),T+=xe+9}}i.fillStyle="rgba(130, 184, 224, 0.2)",i.fillRect(48,L-12,544,1);const U=new Date,K=s.dateText??`${U.getFullYear()}.${String(U.getMonth()+1).padStart(2,"0")}.${String(U.getDate()).padStart(2,"0")}`;return i.font='600 12.5px "PingFang SC", "Microsoft YaHei", sans-serif',i.textAlign="left",i.textBaseline="middle",i.fillStyle="#85a2c2",i.fillText("午休 3 分钟高燃空战 · 发给同事来接招",48,L+11),i.font='700 11.5px "JetBrains Mono", ui-monospace, monospace',i.textAlign="right",i.fillStyle="#5c7896",i.fillText(`DATE ${K} // AEROSPACE`,592,L+11),n}function df(s){const e=i2(s);return new Promise((t,n)=>{e.toBlob(i=>{i?t(i):n(new Error("无法导出战报 PNG"))},"image/png")})}function uf(s,e){const t=URL.createObjectURL(s),n=document.createElement("a");n.href=t,n.download=e,n.style.display="none",document.body.appendChild(n),n.click(),document.body.removeChild(n),window.setTimeout(()=>URL.revokeObjectURL(t),1500)}async function s2(s){const e=await df(s),t=s.stats.rank||Jr(s.stats,s.challenge).rank,n=Math.max(0,Math.floor(s.stats.score));uf(e,`neon-sky-${t}-${n}.png`)}async function a2(s){const e=await df(s);if(typeof navigator<"u"&&navigator.clipboard?.write&&typeof window<"u"&&"ClipboardItem"in window)try{const i=new ClipboardItem({"image/png":e});return await navigator.clipboard.write([i]),{ok:!0,fallbackDownloaded:!1,message:"战报已复制，去群里晒分吧！"}}catch{}const t=s.stats.rank||Jr(s.stats,s.challenge).rank,n=Math.max(0,Math.floor(s.stats.score));return uf(e,`neon-sky-${t}-${n}.png`),{ok:!1,fallbackDownloaded:!0,message:"剪贴板暂不支持直接复制图片，已为你下载战报 PNG！"}}const Yd="neon-sky-experience-styles",r2=`
.exp-hud-hotspots {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 6;
}
.exp-hotspot-btn {
  position: absolute;
  pointer-events: auto;
  background: transparent;
  border: none;
  padding: 0;
  min-width: 44px;
  min-height: 44px;
  transform: translate(-50%, -50%);
  cursor: pointer;
  border-radius: 4px;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}
.exp-hotspot-btn--circle {
  border-radius: 50%;
}
.exp-hotspot-btn:focus-visible {
  box-shadow: 0 0 0 1px rgba(86, 220, 248, 0.88);
}
.exp-modal-host {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 10;
}
.exp-modal-host > * {
  pointer-events: auto;
}
.exp-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(130, 184, 224, 0.16);
}
.exp-mute-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 32px;
  padding: 5px 11px;
  font-family: var(--font-mono), var(--font-ui);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #cfe4f5;
  background: rgba(8, 16, 28, 0.88);
  border: 1px solid rgba(86, 220, 248, 0.48);
  clip-path: polygon(
    5px 0,
    100% 0,
    100% calc(100% - 5px),
    calc(100% - 5px) 100%,
    0 100%,
    0 5px
  );
  cursor: pointer;
  transition: border-color 0.14s ease, color 0.14s ease, background-color 0.14s ease;
}
.exp-mute-pill--on {
  color: #aefee0;
  border-color: rgba(66, 230, 173, 0.65);
  background: rgba(10, 38, 34, 0.85);
}
.exp-mute-pill--muted {
  color: #ffb0be;
  border-color: rgba(255, 82, 108, 0.78);
  background: rgba(52, 14, 24, 0.88);
}
.exp-mute-pill:hover {
  border-color: var(--neon-cyan);
  color: #ffffff;
  background: rgba(14, 28, 46, 0.94);
}
.exp-section {
  margin-top: 12px;
}
.exp-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--font-mono), var(--font-ui);
  font-size: 10.5px;
  font-weight: 700;
  color: var(--text-secondary);
  margin-bottom: 5px;
  letter-spacing: 0.06em;
}
.exp-controls-strip {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 8px;
  margin-top: 12px;
  padding: 9px 10px;
  background: rgba(5, 10, 18, 0.72);
  border: 1px solid rgba(130, 184, 224, 0.18);
  border-left: 2px solid rgba(86, 220, 248, 0.42);
  font-size: 11px;
  color: var(--text-secondary);
  clip-path: polygon(
    0 0,
    100% 0,
    100% calc(100% - 6px),
    calc(100% - 6px) 100%,
    0 100%
  );
}
.exp-controls-item {
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.exp-kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1px 5px;
  font-family: var(--font-mono);
  font-size: 9.5px;
  font-weight: 700;
  color: var(--neon-cyan);
  background: rgba(86, 220, 248, 0.1);
  border: 1px solid rgba(86, 220, 248, 0.34);
  flex-shrink: 0;
}
.exp-lb-empty {
  padding: 9px 10px;
  text-align: center;
  font-size: 11.5px;
  color: var(--text-muted);
  background: rgba(6, 11, 20, 0.62);
  border: 1px dashed rgba(130, 184, 224, 0.22);
  margin-top: 6px;
}
.exp-lb-rank {
  font-family: var(--font-mono);
  font-weight: 800;
  color: var(--neon-gold);
  text-align: center;
}
.exp-lb-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--text-primary);
  font-weight: 600;
}
.exp-lb-grade {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 800;
  padding: 1px 5px;
  color: #ffe6a8;
  background: rgba(244, 185, 66, 0.14);
  border: 1px solid rgba(244, 185, 66, 0.38);
}
.exp-lb-score {
  font-family: var(--font-mono);
  font-weight: 700;
  color: var(--neon-cyan);
}
.exp-upgrade-key {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 800;
  color: var(--text-primary);
  background: rgba(86, 220, 248, 0.1);
  border: 1px solid rgba(86, 220, 248, 0.42);
  clip-path: polygon(
    4px 0,
    100% 0,
    100% calc(100% - 4px),
    calc(100% - 4px) 100%,
    0 100%,
    0 4px
  );
}
.exp-upgrade-stack {
  display: inline-block;
  margin-left: 6px;
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--neon-gold);
}
.exp-result-hero {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid rgba(130, 184, 224, 0.16);
}
.exp-result-meta {
  flex: 1;
  min-width: 0;
}
.exp-result-title {
  font-size: 14.5px;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: #ffe6a8;
  line-height: 1.3;
}
.exp-result-score {
  margin-top: 2px;
  font-family: var(--font-mono);
  font-size: 27px;
  font-weight: 900;
  letter-spacing: 0.02em;
  color: var(--text-primary);
}
.exp-result-tagline {
  margin-top: 3px;
  font-size: 11.5px;
  color: var(--text-secondary);
}
.exp-stack-btns {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 12px;
}
.exp-btn-sm {
  padding: 9px 12px;
  font-size: 12.5px;
}
.exp-mode-tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
  margin-top: 8px;
}
.exp-mode-btn {
  padding: 8px 6px;
  font-family: var(--font-ui);
  font-size: 12px;
  font-weight: 700;
  color: var(--text-secondary);
  background: rgba(6, 12, 22, 0.85);
  border: 1px solid rgba(130, 184, 224, 0.28);
  cursor: pointer;
  transition: border-color 0.14s ease, color 0.14s ease, background-color 0.14s ease;
}
.exp-mode-btn.is-active {
  color: #ffffff;
  border-color: var(--neon-cyan);
  background: rgba(18, 62, 92, 0.72);
}
.exp-mode-btn--daily.is-active {
  color: #ffe8a6;
  border-color: var(--neon-gold);
  background: rgba(78, 52, 14, 0.72);
}
.exp-synergy-badge {
  display: inline-block;
  margin-left: 6px;
  padding: 1px 6px;
  font-family: var(--font-mono), var(--font-ui);
  font-size: 10px;
  font-weight: 800;
  color: #0b0e14;
  background: linear-gradient(90deg, #ffe08a, #f4b942);
  border-radius: 2px;
}
.exp-goal-box {
  margin-top: 10px;
  padding: 8px 11px;
  background: rgba(8, 16, 28, 0.76);
  border: 1px solid rgba(86, 220, 248, 0.32);
  border-left: 2px solid var(--neon-cyan);
  font-size: 11.5px;
  line-height: 1.55;
  color: #cfe8f8;
}
.exp-goal-box__pb--new {
  color: #7effcc;
  font-weight: 700;
}
`;function Mt(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function o2(s){const e=((s.x+s.w*.5)/H*100).toFixed(3),t=((s.y+s.h*.5)/be*100).toFixed(3),n=(s.w/H*100).toFixed(3),i=(s.h/be*100).toFixed(3);return`left:${e}%;top:${t}%;width:${n}%;height:${i}%;`}class l2{hud=new R_;uiRoot=null;hotspotsEl=null;modalHostEl=null;toastEl=null;callbacks=null;lastCtx=null;renderedPhase=null;renderedUpgradeSig="";renderedMuted=null;renderedQualitySig="";renderedMode=null;renderedChallengeSig="";lastViewport=null;resultRecordedForPhase=!1;scoreAnimRaf=null;toastTimer=null;tutorialStep=0;tutorialDisabled=!1;handleKeyDown=e=>{if(!this.callbacks||!this.lastCtx)return;const t=e.target,n=t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||!!t?.isContentEditable,i=this.lastCtx.phase;if(i==="upgrade"){const a=e.code==="Digit1"||e.code==="Numpad1"?0:e.code==="Digit2"||e.code==="Numpad2"?1:e.code==="Digit3"||e.code==="Numpad3"?2:-1;if(a>=0&&a<this.lastCtx.upgradeChoices.length){e.preventDefault();const r=this.lastCtx.upgradeChoices[a];this.callbacks.onSelectUpgrade(r.id);return}}if(n){i==="title"&&e.key==="Enter"&&(e.preventDefault(),t.blur(),this.callbacks.onStartGame());return}if(e.code==="KeyM"){e.preventDefault(),this.callbacks.onToggleMute();return}if(i==="paused"&&(e.code==="Escape"||e.code==="KeyP")){e.preventDefault(),this.callbacks.onResumeGame();return}i==="title"&&e.key==="Enter"&&(e.preventDefault(),this.callbacks.onStartGame())};handleAutoPause=()=>{!this.callbacks||!this.lastCtx||this.lastCtx.phase==="playing"&&this.callbacks.onPauseGame()};handleVisibilityChange=()=>{typeof document<"u"&&document.hidden&&this.handleAutoPause()};mount(e,t){this.unmountListeners(),this.uiRoot=e,this.callbacks=t,this.ensureScopedStyles(),e.innerHTML="";const n=document.createElement("div");n.className="exp-hud-hotspots",n.style.display="none",this.buildHudHotspots(n);const i=document.createElement("div");i.className="exp-modal-host",i.style.display="none",e.appendChild(n),e.appendChild(i),this.hotspotsEl=n,this.modalHostEl=i,this.renderedPhase=null,this.renderedUpgradeSig="",this.renderedMuted=null,this.renderedChallengeSig="",typeof window<"u"&&(window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("blur",this.handleAutoPause)),typeof document<"u"&&document.addEventListener("visibilitychange",this.handleVisibilityChange)}syncViewport(e){this.lastViewport=e,this.hotspotsEl&&(this.hotspotsEl.style.left=`${e.offsetX.toFixed(2)}px`,this.hotspotsEl.style.top=`${e.offsetY.toFixed(2)}px`,this.hotspotsEl.style.right="auto",this.hotspotsEl.style.bottom="auto",this.hotspotsEl.style.width=`${(H*e.scale).toFixed(2)}px`,this.hotspotsEl.style.height=`${(be*e.scale).toFixed(2)}px`)}sync(e){if(this.lastCtx=e,!this.modalHostEl||!this.hotspotsEl)return;this.lastViewport&&this.syncViewport(this.lastViewport);const t=e.phase==="playing";this.hotspotsEl.style.display=t?"block":"none",this.modalHostEl.style.display=t?"none":"block",(e.phase==="playing"||e.phase==="title")&&(this.resultRecordedForPhase=!1);const n=e.phase==="upgrade"?e.upgradeChoices.map(f=>f.id).join("|"):"",i=e.challenge?`${e.challenge.name}:${e.challenge.score}`:"",a=`${e.settings.qualityPreference??"auto"}:${e.settings.qualityTier??"high"}`,r=e.settings.gameMode??"campaign",o=e.phase!==this.renderedPhase,l=e.phase==="upgrade"&&n!==this.renderedUpgradeSig,c=e.settings.muted!==this.renderedMuted,h=a!==this.renderedQualitySig,d=e.phase==="title"&&r!==this.renderedMode,u=e.phase==="title"&&i!==this.renderedChallengeSig;if(o||l||u||d){this.stopScoreAnim();const f=this.renderedPhase;this.renderedPhase=e.phase,this.renderedUpgradeSig=n,this.renderedMuted=e.settings.muted,this.renderedQualitySig=a,this.renderedMode=r,this.renderedChallengeSig=i,this.renderCurrentPhase(e),e.phase==="playing"&&f!=="playing"&&(this.tutorialDisabled=Q_(),!e.settings.muted&&!Z_()&&(J_(!0),this.showToast("可点右上角关闭声音")));return}if(e.phase==="playing"&&!this.tutorialDisabled&&this.tutorialStep<3){const f=e.stats.elapsedTime;this.tutorialStep===0&&f>=3.2?(this.tutorialStep=1,this.showToast("① 拖动屏幕操控战机，主炮自动持续开火")):this.tutorialStep===1&&(f>=9||e.stats.skillsUsed>0)?(this.tutorialStep=2,this.showToast("② 点击左下角技能环可释放 EMP 清屏消弹")):this.tutorialStep===2&&(f>=16||e.stats.grazeCount>0)&&(this.tutorialStep=3,this.tutorialDisabled=!0,j_(!0),this.showToast("③ 贴近敌弹擦弹可快速充能并叠高连击倍率"))}c&&(this.renderedMuted=e.settings.muted,hf(e.settings.muted),this.updateMuteButtonsText(e.settings.muted)),h&&(this.renderedQualitySig=a,this.updateQualityButtonsText(e.settings.qualityPreference??"auto",e.settings.qualityTier??"high"))}renderHud(e,t){this.hud.render(e,t)}showToast(e){if(!this.uiRoot)return;this.toastEl&&(this.toastEl.remove(),this.toastEl=null),this.toastTimer!==null&&(window.clearTimeout(this.toastTimer),this.toastTimer=null);const t=document.createElement("div");t.className="toast-pill",t.setAttribute("role","status"),t.textContent=e,this.uiRoot.appendChild(t),this.toastEl=t,this.toastTimer=window.setTimeout(()=>{this.toastEl===t&&(t.remove(),this.toastEl=null),this.toastTimer=null},2600)}dispose(){this.stopScoreAnim(),this.unmountListeners(),this.toastTimer!==null&&(window.clearTimeout(this.toastTimer),this.toastTimer=null)}buildHudHotspots(e){const t=(i,a,r,o)=>{const l=document.createElement("button");l.type="button",l.className=r?"exp-hotspot-btn exp-hotspot-btn--circle":"exp-hotspot-btn",l.setAttribute("aria-label",a),l.setAttribute("style",o2(i));const c=h=>{h.stopPropagation()};l.addEventListener("pointerdown",h=>{h.stopPropagation(),h.preventDefault(),o()}),l.addEventListener("touchstart",c,{passive:!0}),l.addEventListener("click",h=>{h.stopPropagation()}),e.appendChild(l)};t(Hi.mute,"切换静音",!1,()=>{this.callbacks?.onToggleMute()}),t(Hi.pause,"暂停游戏",!1,()=>{this.callbacks?.onPauseGame()});const n=[{id:"emp",label:"释放 EMP 电磁脉冲"},{id:"storm",label:"释放浮游炮风暴"},{id:"beam",label:"释放轨道歼星炮"}];for(const i of n)t(Hi.skills[i.id],i.label,!0,()=>{this.callbacks?.onTriggerSkill(i.id)})}renderCurrentPhase(e){if(this.modalHostEl)switch(this.modalHostEl.innerHTML="",e.phase){case"playing":break;case"title":this.renderTitleScreen(e);break;case"paused":this.renderPauseOverlay(e);break;case"upgrade":this.renderUpgradeOverlay(e);break;case"victory":case"gameover":this.renderResultOverlay(e);break}}renderTitleScreen(e){if(!this.modalHostEl)return;const t=e.settings.playerName||ql(),n=$l(),i=e.challenge?`
        <div class="challenge-banner exp-section">
          <span>◆ <strong>${Mt(e.challenge.name)}</strong> 发起战绩挑战</span>
          <strong style="font-family:var(--font-mono)">${e.challenge.score.toLocaleString("en-US")} PTS</strong>
        </div>
      `:"",a=n.length===0?'<div class="exp-lb-empty">今日榜首虚位以待，来打一局刷新纪录！</div>':`<div class="leaderboard-list">${n.map((l,c)=>`
              <div class="leaderboard-row">
                <span class="exp-lb-rank">#${c+1}</span>
                <span class="exp-lb-name" title="${Mt(l.title)}">${Mt(l.name)}</span>
                <span class="exp-lb-grade">${Mt(l.rank)}</span>
                <span class="exp-lb-score">${l.score.toLocaleString("en-US")}</span>
              </div>
            `).join("")}</div>`,r=document.createElement("div");r.className="overlay-backdrop",r.innerHTML=`
      <section class="glass-panel flight-deck" aria-label="游戏主界面">
        <div class="exp-top-bar">
          <div class="panel-eyebrow" style="margin-bottom:0">NEON SKY</div>
          <button
            type="button"
            class="exp-mute-pill ${e.settings.muted?"exp-mute-pill--muted":"exp-mute-pill--on"}"
            data-action="toggle-mute"
            aria-pressed="${e.settings.muted?"true":"false"}"
          >
            ${e.settings.muted?"🔇 声音：已静音":"🔊 声音：已开启"}
          </button>
        </div>

        <h1 class="sortie-title"><span>霓虹天穹</span>苍穹截击</h1>

        ${i}

        <div class="exp-section">
          <label class="exp-label" for="exp-player-name">
            <span>机师呼号 CALLSIGN</span>
            <span>战报 / 榜单</span>
          </label>
          <input
            id="exp-player-name"
            class="input-cyber"
            type="text"
            maxlength="14"
            placeholder="输入你的昵称，如：午休王牌"
            value="${Mt(t)}"
          />
        </div>

        <div class="exp-section">
          <div class="exp-label">
            <span>出击模式 SORTIE MODE</span>
            <span style="color:var(--text-muted);font-weight:600">${Mt(rf())}</span>
          </div>
          <div class="exp-mode-tabs" role="radiogroup" aria-label="选择游戏模式">
            <button type="button" class="exp-mode-btn ${(e.settings.gameMode??"campaign")==="campaign"?"is-active":""}" data-mode="campaign">
              战役 · 2关
            </button>
            <button type="button" class="exp-mode-btn ${e.settings.gameMode==="endless"?"is-active":""}" data-mode="endless">
              无尽模式
            </button>
            <button type="button" class="exp-mode-btn exp-mode-btn--daily ${e.settings.gameMode==="daily"?"is-active":""}" data-mode="daily">
              ★ 每日挑战
            </button>
          </div>
        </div>

        <div class="exp-section">
          <button type="button" class="btn-neon" data-action="start-game">
            ${e.settings.gameMode==="daily"?"开始每日挑战":e.settings.gameMode==="endless"?"开始无尽突防":"立即出击"}
          </button>
        </div>

        <div class="exp-controls-strip" aria-label="操作说明">
          <div class="exp-controls-item"><span class="exp-kbd">${mt?"拖动":"鼠标/触屏"}</span><span>移动 · 自动开火</span></div>
          <div class="exp-controls-item"><span class="exp-kbd">${mt?"EMP":"Q / 左键"}</span><span>${mt?"清弹转分":"EMP 清弹转分"}</span></div>
          <div class="exp-controls-item"><span class="exp-kbd">${mt?"浮游炮":"E / 右键"}</span><span>${mt?"火力风暴":"浮游炮火力风暴"}</span></div>
          <div class="exp-controls-item"><span class="exp-kbd">${mt?"歼星炮":"空格"}</span><span>轨道光柱</span></div>
        </div>

        <div class="exp-section">
          <div class="exp-label">
            <span>本地王牌榜 TOP 5</span>
            <span style="color:var(--text-muted);font-weight:600">LOCAL RANK</span>
          </div>
          ${a}
        </div>
      </section>
    `;const o=r.querySelector("#exp-player-name");if(o){const l=()=>{const c=Jo(o.value);this.callbacks?.onUpdatePlayerName(c)};o.addEventListener("input",()=>{const c=o.value.replace(/[\u0000-\u001F\u007F<>]/g,"").slice(0,14);c.trim()&&(Jo(c),this.callbacks?.onUpdatePlayerName(c.trim()))}),o.addEventListener("blur",l)}r.querySelector('[data-action="start-game"]')?.addEventListener("click",()=>{if(o){const l=Jo(o.value);this.callbacks?.onUpdatePlayerName(l)}this.callbacks?.onStartGame()}),r.querySelectorAll("[data-mode]").forEach(l=>{l.addEventListener("click",()=>{const c=l.getAttribute("data-mode");c&&this.callbacks?.onSelectMode?.(c)})}),r.querySelector('[data-action="toggle-mute"]')?.addEventListener("click",()=>{this.callbacks?.onToggleMute()}),this.modalHostEl.appendChild(r)}renderPauseOverlay(e){if(!this.modalHostEl)return;const t=e.settings.qualityPreference??"auto",n=e.settings.qualityTier??"high",i=this.formatQualityButtonText(t,n),a=e.settings.rendererMode==="3d"?"渲染：3D 立体":"渲染：2D 经典",r=document.createElement("div");r.className="overlay-backdrop",r.innerHTML=`
      <section class="glass-panel" aria-label="暂停菜单">
        <div class="panel-eyebrow">SYSTEM PAUSED</div>
        <h2 class="panel-title">作战暂停</h2>
        <p class="panel-subtitle">
          当前幕次：${Mt(e.stage.actLabel)} · 得分
          <strong style="font-family:var(--font-mono);color:var(--neon-cyan)">
            ${Math.floor(e.stats.score).toLocaleString("en-US")}
          </strong>
        </p>

        <div class="exp-stack-btns">
          <button type="button" class="btn-neon" data-action="resume">▸ 继续作战</button>
          <div class="btn-row">
            <button type="button" class="btn-neon btn-neon--secondary exp-btn-sm" data-action="toggle-mute">
              ${e.settings.muted?"🔇 声音：已静音":"🔊 声音：已开启"}
            </button>
            ${mt?"":`<button type="button" class="btn-neon btn-neon--secondary exp-btn-sm" data-action="cycle-quality">
              ${Mt(i)}
            </button>`}
          </div>
          <button type="button" class="btn-neon btn-neon--secondary exp-btn-sm" data-action="toggle-renderer">
            ◈ ${Mt(a)}（切换重载）
          </button>
          <div class="btn-row">
            <button type="button" class="btn-neon btn-neon--secondary exp-btn-sm" data-action="restart">
              ↻ 重新开始
            </button>
            <button type="button" class="btn-neon btn-neon--secondary exp-btn-sm" data-action="title">
              ⌂ 返回标题
            </button>
          </div>
        </div>
      </section>
    `,r.querySelector('[data-action="resume"]')?.addEventListener("click",()=>{this.callbacks?.onResumeGame()}),r.querySelector('[data-action="restart"]')?.addEventListener("click",()=>{this.callbacks?.onRestartGame()}),r.querySelectorAll("[data-mode]").forEach(o=>{o.addEventListener("click",()=>{const l=o.getAttribute("data-mode");l&&this.callbacks?.onSelectMode?.(l)})}),r.querySelector('[data-action="toggle-mute"]')?.addEventListener("click",()=>{this.callbacks?.onToggleMute()}),r.querySelector('[data-action="cycle-quality"]')?.addEventListener("click",()=>{this.callbacks?.onCycleQuality?.()}),r.querySelector('[data-action="toggle-renderer"]')?.addEventListener("click",()=>{this.callbacks?.onToggleRenderer?.()}),r.querySelector('[data-action="title"]')?.addEventListener("click",()=>{this.callbacks?.onReturnTitle()}),this.modalHostEl.appendChild(r)}renderUpgradeOverlay(e){if(!this.modalHostEl)return;const t=e.upgradeChoices.slice(0,3),n=document.createElement("div");n.className="overlay-backdrop",n.innerHTML=`
      <section class="glass-panel" style="max-width:460px" aria-label="战术三选一强化">
        <div class="panel-eyebrow">TACTICAL OVERDRIVE</div>
        <h2 class="panel-title">战术强化三选一</h2>
        <p class="panel-subtitle">点击卡牌或按数字键 <strong>1 / 2 / 3</strong> 秒选，立即武装升格</p>
        <div class="upgrade-grid"></div>
      </section>
    `;const i=n.querySelector(".upgrade-grid");i&&t.forEach((a,r)=>{const o=a.accent||"#38e8ff",l=e.player.perks.stacks[a.id]??0,c=a.maxStacks>1?`<span class="exp-upgrade-stack">Lv.${l}/${a.maxStacks}</span>`:"",h=TS(e,a.id),d=h?`<span class="exp-synergy-badge">★ 协同进化 · ${Mt(h.title)}</span>`:"",u=document.createElement("button");u.type="button",u.className="upgrade-card",u.style.setProperty("--card-accent",`${h?"#f4b942":o}99`),u.innerHTML=`
          <div class="upgrade-card__icon" style="border-color:${o}70;color:${o}">
            ${Mt(a.icon||"⚡")}
          </div>
          <div>
            <div>
              <span class="upgrade-card__tag" style="color:${o};border-color:${o}55;background:${o}1a">
                ${Mt(a.tag)}
              </span>
              ${c}
              ${d}
            </div>
            <div class="upgrade-card__title">${Mt(a.title)}</div>
            <div class="upgrade-card__desc">${Mt(a.description)}</div>
          </div>
          <span class="exp-upgrade-key" style="color:${o};border-color:${o}77">${r+1}</span>
        `,u.addEventListener("click",()=>{this.callbacks?.onSelectUpgrade(a.id)}),i.appendChild(u)}),this.modalHostEl.appendChild(n)}renderResultOverlay(e){if(!this.modalHostEl)return;const t=e.phase==="victory";e.stats.stageCleared=t||e.stats.stageCleared;const n=Jr(e.stats,e.challenge);e.stats.rank=n.rank,e.stats.title=n.title,e.stats.challengeBeaten=!!(e.challenge&&e.stats.score>e.challenge.score);const i=e.settings.playerName||ql(),a=$l(),r=a.length>0?a[0].score:0,o=e2(e.stats.score,n.rank,r);this.resultRecordedForPhase||(this.resultRecordedForPhase=!0,t2({name:i,score:Math.floor(e.stats.score),rank:n.rank,title:n.title,weapon:e.stats.dominantWeapon,cleared:e.stats.stageCleared,mode:e.stage.mode}));const l=e.challenge?(()=>{const p=Math.floor(e.stats.score)-e.challenge.score;return p>0?`
              <div class="challenge-banner exp-section" style="border-color:rgba(66,230,173,0.62);border-left-color:#42e6ad;background:rgba(12,44,34,0.52);color:#aefee0">
                <span>★ TARGET CLEAR · 已超越 <strong>${Mt(e.challenge.name)}</strong></span>
                <strong style="font-family:var(--font-mono)">+${p.toLocaleString("en-US")}</strong>
              </div>
            `:`
            <div class="challenge-banner exp-section">
              <span>◆ 距离超越 <strong>${Mt(e.challenge.name)}</strong> 还差</span>
              <strong style="font-family:var(--font-mono)">${(Math.abs(p)+1).toLocaleString("en-US")} PTS</strong>
            </div>
          `})():"",c=e.stats.noDamage&&e.stats.stageCleared?" · ★ 全程无伤":"",h=document.createElement("div");h.className="overlay-backdrop",h.innerHTML=`
      <section class="glass-panel ${t?"glass-panel--gold":""}" aria-label="战绩结算">
        <div class="panel-eyebrow">${t?"MISSION ACCOMPLISHED":"SIGNAL LOST // DEBRIEF"}</div>
        <h2 class="panel-title">${t?"苍穹净空 · 作战胜利":"突防中止 · 战绩结算"}</h2>

        <div class="exp-result-hero">
          <div class="rank-badge">${Mt(n.rank)}</div>
          <div class="exp-result-meta">
            <div class="exp-result-title">「${Mt(n.title)}」</div>
            <div class="exp-result-score" data-role="animated-score">0</div>
            <div class="exp-result-tagline">${Mt(i)}${c} · ${Mt(n.tagline)}</div>
          </div>
        </div>

        ${l}

        <div class="exp-goal-box">
          <div class="${o.pbBroken?"exp-goal-box__pb--new":""}">◆ ${Mt(o.pbText)}</div>
          <div>▸ ${Mt(o.nextRankText)}</div>
        </div>

        <div class="stat-grid">
          <div class="stat-box">
            <div class="stat-box__label">MAX COMBO // 最高连击</div>
            <div class="stat-box__value" style="color:var(--neon-gold)">×${e.stats.maxCombo}</div>
          </div>
          <div class="stat-box">
            <div class="stat-box__label">CLEARED // 弹幕消除</div>
            <div class="stat-box__value" style="color:var(--neon-cyan)">${e.stats.bulletsCleared.toLocaleString("en-US")}</div>
          </div>
          <div class="stat-box">
            <div class="stat-box__label">SORTIE TIME // 用时</div>
            <div class="stat-box__value">${cf(e.stats.elapsedTime)}</div>
          </div>
          <div class="stat-box">
            <div class="stat-box__label">ARMAMENT // 主力武装</div>
            <div class="stat-box__value" style="font-size:13.5px;color:#c9b2ff">${Mt(of[e.stats.dominantWeapon])}</div>
          </div>
        </div>

        <div class="exp-stack-btns">
          <div class="btn-row">
            <button type="button" class="btn-neon btn-neon--gold exp-btn-sm" data-action="copy-card">
              ◈ 复制战报卡
            </button>
            <button type="button" class="btn-neon btn-neon--secondary exp-btn-sm" data-action="download-card">
              ⬇ 下载 PNG
            </button>
          </div>
          <button type="button" class="btn-neon btn-neon--secondary exp-btn-sm" data-action="copy-challenge">
            ⎘ 复制同事挑战链接
          </button>
          <div class="btn-row">
            <button type="button" class="btn-neon exp-btn-sm" data-action="restart">
              ▸ 再来一局
            </button>
            <button type="button" class="btn-neon btn-neon--secondary exp-btn-sm" data-action="title">
              ⌂ 返回标题
            </button>
          </div>
        </div>
      </section>
    `;const d={playerName:i,stats:{...e.stats,chosenUpgrades:[...e.stats.chosenUpgrades]},challenge:e.challenge?{...e.challenge}:null},u=h.querySelector('[data-action="copy-card"]');u?.addEventListener("click",()=>{u.disabled||(u.disabled=!0,a2(d).then(p=>{this.showToast(p.message)}).catch(()=>{this.showToast("战报生成失败，请重试下载 PNG")}).finally(()=>{u.disabled=!1}))}),h.querySelector('[data-action="download-card"]')?.addEventListener("click",()=>{s2(d).then(()=>{this.showToast("战报 PNG 已开始下载！")}).catch(()=>{this.showToast("下载战报失败，请稍后重试")})}),h.querySelector('[data-action="copy-challenge"]')?.addEventListener("click",()=>{$_({name:i,score:Math.floor(e.stats.score),rank:n.rank,title:n.title,mode:e.stage.mode,dailyDate:e.stage.dailySeedDate}).then(p=>{this.showToast(p.message)})}),h.querySelector('[data-action="restart"]')?.addEventListener("click",()=>{this.callbacks?.onRestartGame()}),h.querySelector('[data-action="title"]')?.addEventListener("click",()=>{this.callbacks?.onReturnTitle()}),this.modalHostEl.appendChild(h);const f=h.querySelector('[data-role="animated-score"]');f&&this.startScoreAnim(f,Math.max(0,Math.floor(e.stats.score)))}startScoreAnim(e,t){if(this.stopScoreAnim(),t<=0){e.textContent="0";return}const n=performance.now(),i=880,a=r=>{const o=Math.min(1,(r-n)/i),l=o>=1?1:1-Math.pow(2,-10*o);e.textContent=Math.floor(t*l).toLocaleString("en-US"),o<1?this.scoreAnimRaf=window.requestAnimationFrame(a):(e.textContent=t.toLocaleString("en-US"),this.scoreAnimRaf=null)};this.scoreAnimRaf=window.requestAnimationFrame(a)}stopScoreAnim(){this.scoreAnimRaf!==null&&typeof window<"u"&&(window.cancelAnimationFrame(this.scoreAnimRaf),this.scoreAnimRaf=null)}formatQualityButtonText(e,t){const n=Zc(e);return e==="auto"?`画质：${n} (${Zc(t)})`:`画质：${n}`}updateQualityButtonsText(e,t){if(!this.modalHostEl)return;const n=this.formatQualityButtonText(e,t);this.modalHostEl.querySelectorAll('[data-action="cycle-quality"]').forEach(a=>{a.textContent=n})}updateMuteButtonsText(e){if(!this.modalHostEl)return;this.modalHostEl.querySelectorAll('[data-action="toggle-mute"]').forEach(n=>{n.setAttribute("aria-pressed",e?"true":"false"),n.classList.contains("exp-mute-pill")&&(n.classList.toggle("exp-mute-pill--muted",e),n.classList.toggle("exp-mute-pill--on",!e)),n.textContent=e?"🔇 声音：已静音":"🔊 声音：已开启"})}ensureScopedStyles(){if(typeof document>"u"||document.getElementById(Yd))return;const e=document.createElement("style");e.id=Yd,e.textContent=r2,document.head.appendChild(e)}unmountListeners(){typeof window<"u"&&(window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("blur",this.handleAutoPause)),typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange)}}const Qo=["bg_stage1","bg_stage2","enemy_raptor","enemy_mortar","boss_foundry","player_jet","wingman","enemy_scout","enemy_gunship","enemy_laser","enemy_shield_vanguard","enemy_splitter","enemy_splitter_child","enemy_seeker_mine","midboss_cruiser","boss_carrier"],ff="neon_sky_renderer_mode_v1",c2="3d";function h2(s){if(s)return s;try{const e=window.localStorage.getItem(ff);if(e==="2d"||e==="3d")return e}catch{}return c2}function d2(s){try{window.localStorage.setItem(ff,s)}catch{}}async function u2(){const s=document.getElementById("game-canvas"),e=document.getElementById("ui-layer");if(!s||!e)throw new Error("Missing required DOM containers (#game-canvas or #ui-layer)");const t=window.__GAME_LOADING__;await Ms.loadAll(T=>{t?.setProgress?.(Math.round(T*Qo.length),Qo.length)});const n=$f(),i=Wd(),a=ql(),r=K_(),o=new Np,l=new Zf;let c=null;const h=Op();h.setQualityProfile(o.getProfile());let d=h2(n.renderer),u;if(d==="3d")try{u=new nS({hudCanvas:s,assets:Ms,quality:o.getProfile()})}catch(T){console.warn("[NeonSky] WebGL 3D renderer unavailable, falling back to 2D:",T),d="2d",u=new Jc({canvas:s,quality:o.getProfile()})}else u=new Jc({canvas:s,quality:o.getProfile()});const f=new p_,p=new z_,v=new T_(r),m=new l2;let g=n.autostart,M=!1;const b={reset(T){f.reset(T)},update(T,N,U){if(T.phase==="playing"){const K=T.unscaledDt>0?T.unscaledDt:N;T.stats.elapsedTime+=K,g&&(T.player.invulnTimer=Math.max(T.player.invulnTimer,.5)),n.autostart&&!M&&(T.input.isTouch||T.input.pointerDown||T.input.moveX!==0||T.input.moveY!==0?M=!0:(T.input.mode="pointer",T.input.isTouch=!1,T.input.pointerActive=!0,T.input.pointerX=270+Math.sin(T.time*1.45)*165,T.input.pointerY=740+Math.cos(T.time*.85)*36))}f.update(T,N,U)},applyUpgradeChoice(T,N){f.applyUpgradeChoice(T,N)},rollUpgradeChoices(T,N){return f.rollUpgradeChoices(T,N)},clearAllEnemyBullets(T,N,U){return f.clearAllEnemyBullets(T,N,U)}},_=new cp({canvas:s,assets:Ms,renderer:u,particles:h,combat:b,stage:p,audio:v,ui:m,challenge:i,playerName:a,onFrameSample:(T,N)=>{if(l.recordFrame(T),o.recordFrame(T),c?.refresh(N),n.autostart){const U=_.getContext();U.phase==="upgrade"&&U.upgradeChoices.length>0&&_.selectUpgrade(U.upgradeChoices[0].id)}},onViewportResize:()=>{m.syncViewport(u.getViewportTransform())}}),w=()=>{const T=_.getContext();T.settings.qualityPreference=o.getPreference(),T.settings.qualityTier=o.getTier(),T.settings.rendererMode=d};if(o.onChange(T=>{h.setQualityProfile(T),u.setQualityProfile(T),m.syncViewport(u.getViewportTransform()),w(),m.sync(_.getContext())}),n.debug){const T=s.parentElement??document.body;c=new Jf(T,{getContext:()=>_.getContext(),getAudioState:()=>v.getState(),getQualityLabel:()=>o.getDebugLabel(d),getDrawCalls:()=>u.getDrawCalls(),getExposure:()=>u.getExposure?u.getExposure():null,getPerfTracker:()=>l}),window.addEventListener("keydown",N=>{!u.getExposure||!u.setExposure||(N.code==="BracketLeft"?(u.setExposure(u.getExposure()-.1),c?.refresh(performance.now(),!0)):N.code==="BracketRight"&&(u.setExposure(u.getExposure()+.1),c?.refresh(performance.now(),!0)))})}_.getContext().settings.muted=r,_.getContext().settings.gameMode=n.mode??i?.mode??"campaign",w(),v.setMuted(r);const E=_.getUICallbacks();m.mount(e,{...E,onToggleMute:()=>{E.onToggleMute(),hf(_.getContext().settings.muted)},onCycleQuality:()=>{o.cyclePreference()},onSetQuality:T=>{o.setPreference(T)},onToggleRenderer:()=>{const T=d==="3d"?"2d":"3d";d2(T);const N=new URL(window.location.href);N.searchParams.set("renderer",T),window.location.href=N.toString()},onSelectMode:T=>{const N=_.getContext();N.settings.gameMode=T,N.stage.mode=T,m.sync(N)}}),m.syncViewport(u.getViewportTransform()),m.sync(_.getContext());const y=["pointerup","touchend","click","keydown"];let S=!1;const P=()=>{if(S){S=!1;for(const T of y)window.removeEventListener(T,C,!0)}},C=()=>{v.unlock(),v.isRunning()&&P()},D=()=>{if(!(S||v.isRunning())){S=!0;for(const T of y)window.addEventListener(T,C,{capture:!0,passive:!0})}};D(),v.onStateChange(()=>{v.isRunning()?P():D()});const L=()=>{const T=document.hidden;v.onVisibilityChange(T),!T&&!v.isRunning()&&D()};document.addEventListener("visibilitychange",L),window.addEventListener("pageshow",()=>{v.onVisibilityChange(!1),v.isRunning()||D()}),window.addEventListener("focus",()=>{document.hidden||(v.unlock(),v.isRunning()||D())}),window.addEventListener("hashchange",()=>{const T=Wd(),N=_.getContext();N.challenge=T,m.sync(N)});const F=()=>(_.getContext().phase!=="playing"&&_.startNewRun(),_.getContext()),I=()=>{const T=_.getContext(),N={};for(const U of Qo)N[U]=Ms.isUsingRealAsset(U);return{phase:T.phase,time:Number(T.time.toFixed(2)),player:{x:Math.round(T.player.x),y:Math.round(T.player.y),hp:T.player.hp,maxHp:T.player.maxHp,shield:T.player.shield,maxShield:T.player.maxShield,energy:Math.round(T.player.energy),maxEnergy:T.player.maxEnergy,weaponType:T.player.weaponType,weaponLevel:T.player.weaponLevel,wingmen:T.player.wingmen,alive:T.player.alive,invulnTimer:Number(T.player.invulnTimer.toFixed(2)),skillCooldowns:{...T.player.skillCooldowns},perks:{...T.player.perks.stacks}},stage:p.getDebugState(T),boss:{...T.boss},stats:{...T.stats,chosenUpgrades:[...T.stats.chosenUpgrades]},challenge:T.challenge?{...T.challenge}:null,upgradeChoices:T.upgradeChoices.map(U=>({...U})),leadingBulletY:T.playerBullets.length?Math.min(...T.playerBullets.map(U=>U.y)):null,counts:{enemies:T.enemies.length,playerBullets:T.playerBullets.length,enemyBullets:T.enemyBullets.length,pickups:T.pickups.length,particles:T.particles.filter(U=>U.active).length,telegraphs:T.telegraphs.length},assets:{progress:Ms.getLoadProgress(),realLoaded:N}}};if(window.__NEON_SKY_DEBUG__={getState:I,startGame:()=>_.startNewRun(),restartGame:()=>_.startNewRun(),pause:()=>_.pause(),resume:()=>_.resume(),returnToTitle:()=>_.returnToTitle(),jumpToStageTime:T=>{const N=F();return p.jumpToStageTime(N,T),N.stats.elapsedTime=Math.max(N.stats.elapsedTime,Math.max(0,T)),m.sync(N),I()},spawnMidBoss:()=>{const T=F();return p.spawnMidBossNow(T),T.stats.elapsedTime=Math.max(T.stats.elapsedTime,100),m.sync(T),I()},spawnBoss:()=>{const T=F();return p.spawnBossNow(T),T.stats.elapsedTime=Math.max(T.stats.elapsedTime,185),m.sync(T),I()},setBossPhase:T=>{const N=F();let U=N.enemies.find(K=>K.isBoss);return U||(p.spawnBossNow(N),N.stats.elapsedTime=Math.max(N.stats.elapsedTime,185),U=N.enemies.find(K=>K.isBoss)),U&&(U.aiData.introDone=1,U.aiData.invuln=0,U.y=Math.max(U.y,166),T===1?(U.phase=1,N.boss.phase=1,U.hp=U.maxHp):T===2?(U.phase=1,U.hp=Math.floor(U.maxHp*.64)):(U.phase=2,U.hp=Math.floor(U.maxHp*.29)),N.boss.hp=U.hp),I()},grantFullEnergy:()=>{const T=_.getContext();return T.player.energy=T.player.maxEnergy,T.player.skillCooldowns.emp=0,T.player.skillCooldowns.storm=0,T.player.skillCooldowns.beam=0,T.player.energy},setWeapon:(T,N=5,U)=>{const K=F();K.player.weaponType=T,K.player.weaponLevel=Math.max(1,Math.min(5,Math.floor(N))),typeof U=="number"&&(K.player.wingmen=Math.max(0,Math.min(4,Math.floor(U))),ba(K))},triggerUpgrade:()=>{const T=F(),N=f.rollUpgradeChoices(T,3);return N.length>0&&(T.upgradeChoices=N,T.stage.pendingUpgrade=!1,T.phase="upgrade",T.pushAudio("upgrade_open",1),m.sync(T)),T.upgradeChoices.map(U=>({...U}))},selectUpgrade:T=>{const N=_.getContext();if(N.phase==="upgrade")if(typeof T=="number"){const U=N.upgradeChoices[T];U&&_.selectUpgrade(U.id)}else _.selectUpgrade(T)},triggerSkill:T=>{F(),_.triggerSkill(T)},finishBoss:()=>{const T=F();let N=T.enemies.find(U=>U.isBoss);if(N||(p.spawnBossNow(T),T.stats.elapsedTime=Math.max(T.stats.elapsedTime,185),N=T.enemies.find(U=>U.isBoss)),N){N.aiData.introDone=1,N.aiData.invuln=0,N.y=Math.max(N.y,166),N.phase=3,T.boss.phase=3;for(const U of N.turrets)U.destroyed=!0,U.hp=0;T.boss.turretsRemaining=0,N.hp>0&&(T.stats.score+=N.scoreValue,T.stats.enemiesKilled+=1),N.hp=0,T.boss.hp=0}return I()},triggerGameOver:()=>{const T=F();return T.player.shield=0,T.player.hp=0,T.player.alive=!1,T.phase="gameover",T.pushAudio("gameover_jingle",1),m.sync(T),I()},setInvincible:T=>{g=T},getPerfStats:()=>l.getSnapshot(),resetPerfStats:()=>l.reset(),getAudioState:()=>v.getState(),getQualityLabel:()=>o.getDebugLabel(d),setQualityPreference:T=>o.setPreference(T),getViewportTransform:()=>u.getViewportTransform(),getDrawCalls:()=>u.getDrawCalls(),getRendererMode:()=>d,setExposure:T=>u.setExposure?.(T),getExposure:()=>u.getExposure?u.getExposure():null,clientToGame:(T,N)=>u.clientToGame?u.clientToGame(T,N,s.getBoundingClientRect()):null,setMode:T=>{const N=_.getContext();N.settings.gameMode=T,N.stage.mode=T,m.sync(N)},spawnNewEnemiesShowcase:()=>{const T=F();T.enemies.length=0,T.enemyBullets.length=0,T.telegraphs.length=0,T.playerBullets.length=0,T.screen.bannerTimer=0,T.screen.bannerText="",T.screen.bannerSubtext="";const N=ia(T,108,265,{targetY:265,hpScale:6});N.aiData.step=1,N.aiData.homeX=108,N.fireTimer=9;const U=$n(T,272,255,{targetY:255,hpScale:6});U.aiData.step=1,U.aiData.homeX=272,U.fireTimer=9;const K=$n(T,218,378,{isChild:!0,vx:-10,hpScale:4});K.fireTimer=9;const O=$n(T,326,378,{isChild:!0,vx:10,hpScale:4});O.fireTimer=9;const Y=Gl(T,434,270,{hpScale:6});return Y.aiData.step=1,Y.aiData.lockTimer=6,Y.vy=0,I()}},u.resize(),m.syncViewport(u.getViewportTransform()),_.start(),t?.ready?.(),(n.autostart||n.seek!==null)&&(_.startNewRun(),n.seek!==null)){const T=_.getContext();p.jumpToStageTime(T,n.seek),T.stats.elapsedTime=Math.max(T.stats.elapsedTime,n.seek),m.sync(T)}}u2();
